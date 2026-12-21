"""RASIPURAM / GOLD: Rajeswaran's Class 12 Chapter 2 Exercise 2.8 Detailed Mode review.

Scope: Class 12, Chapter 2 (Complex Numbers), Exercise 2.8, Questions 1–9
(15 terminal items) in Detailed Mode only.

Source verification against both official 2025 Tamil Nadu Class 12 Mathematics
Volume I textbooks (EN printed p. 92 / PDF p. 100; TA printed p. 98 / PDF p. 106)
confirms Exercise 2.8 ends at Question 9. Handoff Q10 (fourth roots of -1) is
absent from the 2025 textbook and canonical repository and is therefore not added.

All changes here are confined to Detailed Mode fields and derivations. Exam Mode
steps (`socrates-ch6-data.js`), quick solutions, answers, marking allocations,
stable question IDs, assessment holds, and all other exercises remain unchanged.
"""
from copy import deepcopy
from content import block, pair

PREFIX = 'g12-ch2-ex2.8-q'
TARGET = frozenset({
    '1', '2', '3',
    '4-i', '4-ii', '4-iii', '4-iv',
    '5', '6', '7',
    '8-i', '8-ii',
    '9-i', '9-ii', '9-iii',
})
TARGET_IDS = frozenset(PREFIX + k for k in TARGET)
assert len(TARGET_IDS) == 15


def _note(en, ta, *math, at=0, replace=0):
    entry = block(en, ta, *math)
    if at:
        entry['at'] = at
    if replace:
        entry['replaceCount'] = replace
    return entry


def refine_rows(rows):
    """Attach Detailed Mode titles, plans, common derivations, and rationales for Ex 2.8."""
    by = {r['id']: r for r in rows if r['id'] in TARGET_IDS}
    if not by:
        return
    assert set(by) == TARGET_IDS, sorted(TARGET_IDS - set(by))

    for r in by.values():
        if 'detailedSteps' in r:
            r['detailedSteps'] = deepcopy(r['detailedSteps'])

    # --- Q1: Visible fraction multipliers ω/ω and ω²/ω² before cancelling ---
    by[PREFIX + '1'].update(
        detailPlan=block(
            "Use the cube-root-of-unity relations to match each denominator to the common numerator by multiplying the two fractions by «\\dfrac{\\omega}{\\omega}» and «\\dfrac{\\omega^2}{\\omega^2}».",
            "ஒன்றின் முப்படி மூல உறவுகளைக் கொண்டு இரு பின்னங்களையும் முறையே «\\dfrac{\\omega}{\\omega}», «\\dfrac{\\omega^2}{\\omega^2}» ஆகியவற்றால் பெருக்கிப் பகுதிகளைப் பொதுத் தொகுதிக்குச் சமமாக்குக."),
        detailedSteps={
            1: pair(
                "State the cube-root-of-unity relations and nonzero-denominator condition.",
                "ஒன்றின் முப்படி மூல உறவுகளையும் பகுதி பூச்சியமற்ற நிபந்தனையையும் எழுதுக."),
            2: pair(
                "Start from LHS and multiply the fractions by «\\dfrac{\\omega}{\\omega}» and «\\dfrac{\\omega^2}{\\omega^2}».",
                "இடப்பக்கத்திலிருந்து தொடங்கி இரு பின்னங்களையும் «\\dfrac{\\omega}{\\omega}», «\\dfrac{\\omega^2}{\\omega^2}» ஆகியவற்றால் பெருக்குக."),
            3: pair(
                "Cancel the common nonzero factor and finish to RHS.",
                "பூச்சியமற்ற பொதுக் காரணியை நீக்கி வலப்பக்கத்தைப் பெறுக."),
        },
        detailCheck=block(
            "When «a=b=c=1», «a+b\\omega+c\\omega^2=1+\\omega+\\omega^2=0», so both original denominators vanish and the fractions are undefined. Wherever both denominators are nonzero, the two simplified fractions are «\\omega» and «\\omega^2», whose sum is «-1».",
            "«a=b=c=1» எனில் «a+b\\omega+c\\omega^2=1+\\omega+\\omega^2=0»; இரு அசல் பகுதிகளும் பூச்சியமாகி பின்னங்கள் வரையறுக்கப்படாமல் போகும். இரு பகுதிகளும் பூச்சியமற்றபோது சுருக்கிய பின்னங்கள் «\\omega», «\\omega^2» ஆகும்; அவற்றின் கூடுதல் «-1»."),
    )

    # --- Q2: Modulus, reference angle, quadrant, De Moivre, conjugate, reduction ---
    by[PREFIX + '2'].update(
        detailPlan=block(
            "Convert «z=\\dfrac{\\sqrt3}{2}+\\dfrac{i}{2}» to polar form by finding its modulus, reference angle, and quadrant; apply De Moivre’s theorem to «z^5» and its conjugate «\\bar z^5», then add and reduce «\\cos\\dfrac{5\\pi}{6}».",
            "«z=\\dfrac{\\sqrt3}{2}+\\dfrac{i}{2}» என்பதன் மட்டு, ஆதாரக் கோணம், காற்பகுதி ஆகியவற்றைக் கண்டு துருவ வடிவில் எழுதுக; «z^5» மற்றும் அதன் இணை «\\bar z^5» ஆகியவற்றிற்கு டி மாய்வரின் தேற்றத்தைப் பயன்படுத்தி, கூட்டி «\\cos\\dfrac{5\\pi}{6}» மதிப்பைச் சுருக்குக."),
        detailedSteps={
            1: pair(
                "Find the modulus, reference angle, quadrant, and polar form of «z».",
                "«z»-ன் மட்டு, ஆதாரக் கோணம், காற்பகுதி மற்றும் துருவ வடிவத்தைக் காண்க."),
            2: pair(
                "Apply De Moivre’s theorem to the fifth power and its conjugate.",
                "ஐந்தாம் அடுக்கிற்கும் அதன் இணைக்கும் டி மாய்வரின் தேற்றத்தைப் பயன்படுத்துக."),
            3: pair(
                "Add visibly from LHS and reduce «2\\cos\\dfrac{5\\pi}{6}» to RHS.",
                "இடப்பக்கத்தில் வெளிப்படையாகக் கூட்டி «2\\cos\\dfrac{5\\pi}{6}»-ஐ வலப்பக்கமாகச் சுருக்குக."),
        },
        detailCheck=block(
            "In degrees, «\\dfrac{5\\pi}{6}=150^\\circ», and «\\cos 150^\\circ=\\cos(180^\\circ-30^\\circ)=-\\cos 30^\\circ=-\\dfrac{\\sqrt3}{2}». Doubling gives «-\\sqrt3».",
            "பாகை அளவில் «\\dfrac{5\\pi}{6}=150^\\circ»; «\\cos 150^\\circ=\\cos(180^\\circ-30^\\circ)=-\\cos 30^\\circ=-\\dfrac{\\sqrt3}{2}». இதனை இரட்டிப்பாக்கினால் «-\\sqrt3» கிடைக்கும்."),
    )

    # --- Q3: Book's unit-modulus / conjugate substitution method ---
    by[PREFIX + '3'].update(
        detailPlan=block(
            "Preserve the printed sine-then-cosine order by setting «z=\\sin\\dfrac{\\pi}{10}+i\\cos\\dfrac{\\pi}{10}». Use «|z|=1» and «\\bar z=\\dfrac{1}{z}» to reduce the fraction to «z», then convert to «\\operatorname{cis}» form and apply De Moivre’s theorem.",
            "அச்சிடப்பட்ட சைன்-கோசைன் வரிசையை மாற்றாமல் «z=\\sin\\dfrac{\\pi}{10}+i\\cos\\dfrac{\\pi}{10}» என்க. «|z|=1», «\\bar z=\\dfrac{1}{z}» ஆகியவற்றால் பின்னத்தை «z» எனச் சுருக்கி, «\\operatorname{cis}» வடிவிற்கு மாற்றி டி மாய்வரின் தேற்றத்தைப் பயன்படுத்துக."),
        detailedSteps={
            1: pair(
                "Set «z=\\sin\\dfrac{\\pi}{10}+i\\cos\\dfrac{\\pi}{10}» and establish «|z|=1» and «\\bar z=\\dfrac{1}{z}».",
                "«z=\\sin\\dfrac{\\pi}{10}+i\\cos\\dfrac{\\pi}{10}» எனக் கொண்டு «|z|=1», «\\bar z=\\dfrac{1}{z}» என நிறுவுக."),
            2: pair(
                "Transform the fraction to «z^{10}» and verify valid cancellation.",
                "பின்னத்தை «z^{10}» ஆக மாற்றிச் சுருக்கத்தின் செல்லுபடியை உறுதி செய்க."),
            3: pair(
                "Convert «z» to «\\operatorname{cis}» form and evaluate «z^{10}».",
                "«z»-ஐ «\\operatorname{cis}» வடிவிற்கு மாற்றி «z^{10}» மதிப்பைக் காண்க."),
        },
        detailCheck=block(
            "Because «z=\\operatorname{cis}\\dfrac{4\\pi}{10}=\\operatorname{cis}\\dfrac{2\\pi}{5}» lies in the first quadrant, «z\\ne0» and «z\\ne-1», so cancelling «1+z» is valid. Multiplying the angle by 10 gives «4\\pi», two full turns, hence «1».",
            "«z=\\operatorname{cis}\\dfrac{4\\pi}{10}=\\operatorname{cis}\\dfrac{2\\pi}{5}» முதல் காற்பகுதியில் அமைவதால் «z\\ne0» மற்றும் «z\\ne-1»; எனவே «1+z»-ஐ நீக்குவது செல்லுபடியாகும். கோணத்தை 10-ஆல் பெருக்கினால் «4\\pi» என்ற இரு முழுச் சுற்றுகள் கிடைப்பதால் மதிப்பு «1»."),
    )

    # --- Q4(i)–(iv): Common quadratic derivation ONCE + visible root-choice qualification ---
    by[PREFIX + '4-i'].update(
        detailCommonTitle=pair(
            "Common preliminary derivation for (i)–(iv)",
            "(i)–(iv) ஆகியவற்றிற்கான பொதுவான தொடக்க வருவிப்பு"),
        detailCommon=[
            block(
                "Given «x+\\dfrac{1}{x}=2\\cos\\alpha» and «y+\\dfrac{1}{y}=2\\cos\\beta» (so «x\\ne0» and «y\\ne0»). Clear the denominator in the first equation to form a quadratic equation in «x».",
                "«x+\\dfrac{1}{x}=2\\cos\\alpha» மற்றும் «y+\\dfrac{1}{y}=2\\cos\\beta» கொடுக்கப்பட்டுள்ளன (எனவே «x\\ne0», «y\\ne0»). முதல் சமன்பாட்டின் பகுதியை நீக்கி «x»-ல் இருபடிச் சமன்பாட்டை உருவாக்குக.",
                r"\frac{x^2+1}{x}=2\cos\alpha",
                r"x^2-(2\cos\alpha)x+1=0"),
            block(
                "Identify the quadratic coefficients «a=1», «b=-2\\cos\\alpha», «c=1» and write the quadratic formula before substituting. The two solutions form the two-root set «x=\\cos\\alpha\\pm i\\sin\\alpha» (both «+i\\sin\\alpha» and «-i\\sin\\alpha» square to «-\\sin^2\\alpha»). Similarly, the second equation gives the two-root set «y=\\cos\\beta\\pm i\\sin\\beta».",
                "இருபடிச் சமன்பாட்டின் கெழுக்கள் «a=1», «b=-2\\cos\\alpha», «c=1» என அடையாளம் கண்டு, பிரதியிடும் முன் இருபடிச் சூத்திரத்தை எழுதுக. இதன் இரு தீர்வுகளும் «x=\\cos\\alpha\\pm i\\sin\\alpha» என்ற இரு-மூலக் கணத்தைத் தருகின்றன («+i\\sin\\alpha», «-i\\sin\\alpha» இரண்டின் வர்க்கமும் «-\\sin^2\\alpha»). இதேபோல் இரண்டாம் சமன்பாட்டிலிருந்து «y=\\cos\\beta\\pm i\\sin\\beta» என்ற இரு-மூலக் கணம் கிடைக்கும்.",
                r"x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}",
                r"\begin{aligned}b^2-4ac&=(-2\cos\alpha)^2-4(1)(1)\\&=4\cos^2\alpha-4=-4(1-\cos^2\alpha)\end{aligned}",
                r"b^2-4ac=-4\sin^2\alpha",
                r"\begin{aligned}x&=\frac{2\cos\alpha\pm\sqrt{-4\sin^2\alpha}}{2(1)}\\&=\frac{2\cos\alpha\pm 2i\sin\alpha}{2}\\&=\cos\alpha\pm i\sin\alpha\end{aligned}",
                r"y=\cos\beta\pm i\sin\beta"),
            block(
                "Root-choice qualification: The following identities use the positive-sign roots shown above; the reciprocal equations alone allow the other roots as well.",
                "மூலத் தேர்வு நிபந்தனை: கீழ்க்காணும் முற்றொருமைகள் மேலே காட்டப்பட்ட மிகைக்குறி மூலங்களைப் பயன்படுத்துகின்றன; கொடுத்த தலைகீழிச் சமன்பாடுகள் மட்டும் மற்ற மூலங்களையும் அனுமதிக்கின்றன.",
                r"x=\cos\alpha+i\sin\alpha",
                r"y=\cos\beta+i\sin\beta"),
            block(
                "Unit-modulus reciprocal relation: For any unit-modulus complex number «u=\\cos\\theta+i\\sin\\theta», «|u|^2=\\cos^2\\theta+\\sin^2\\theta=1», so its reciprocal equals its conjugate.",
                "அலகு-மட்டு தலைகீழி உறவு: எந்த அலகு-மட்டு கலப்பெண் «u=\\cos\\theta+i\\sin\\theta»-க்கும் «|u|^2=\\cos^2\\theta+\\sin^2\\theta=1» என்பதால் அதன் தலைகீழி அதன் இணைக் கலப்பெண்ணிற்குச் சமம்.",
                r"\begin{aligned}\frac{1}{\cos\theta+i\sin\theta}&=\frac{\cos\theta-i\sin\theta}{\cos^2\theta+\sin^2\theta}\\&=\cos\theta-i\sin\theta\end{aligned}"),
        ],
    )

    # --- Q5: ALL THREE METHODS under one question with separate headings ---
    by[PREFIX + '5'].update(
        detailPlan=block(
            "Solve «z^3+27=0» by all three complete methods — De Moivre’s theorem, algebraic factorisation, and cube roots of unity — and verify that every method yields the exact same three roots.",
            "«z^3+27=0» என்ற சமன்பாட்டை டி மாய்வரின் தேற்றம், இயற்கணிதக் காரணிப்படுத்தல், ஒன்றின் முப்படி மூலங்கள் ஆகிய மூன்று முழுமையான முறைகளிலும் தீர்த்து, மூன்றும் ஒரே மூன்று மூலங்களைத் தருவதை உறுதி செய்க."),
        detailedSteps={
            1: pair(
                "Method 1 — De Moivre’s theorem",
                "முறை 1 — டி மாய்வரின் தேற்றம்"),
            2: pair(
                "Method 2 — Algebraic factorisation",
                "முறை 2 — இயற்கணிதக் காரணிப்படுத்தல்"),
            3: pair(
                "Method 3 — Cube roots of unity",
                "முறை 3 — ஒன்றின் முப்படி மூலங்கள்"),
        },
        detailCheck=block(
            "All three methods produce the same three distinct roots: «-3», «\\dfrac{3}{2}(1+i\\sqrt3)=3\\operatorname{cis}\\dfrac{\\pi}{3}», and «\\dfrac{3}{2}(1-i\\sqrt3)=3\\operatorname{cis}\\dfrac{5\\pi}{3}». Cubing each root gives «-27».",
            "மூன்று முறைகளும் «-3», «\\dfrac{3}{2}(1+i\\sqrt3)=3\\operatorname{cis}\\dfrac{\\pi}{3}», «\\dfrac{3}{2}(1-i\\sqrt3)=3\\operatorname{cis}\\dfrac{5\\pi}{3}» என்ற அதே மூன்று வெவ்வேறு மூலங்களைத் தருகின்றன. ஒவ்வொரு மூலத்தையும் கனப்படுத்தினால் «-27» கிடைக்கும்."),
    )

    # --- Q6: Direct cube-roots-of-unity method without unnecessary trigonometry ---
    by[PREFIX + '6'].update(
        detailPlan=block(
            "Rewrite «(z-1)^3+8=0» as «(z-1)^3=(-2)^3», normalize to «\\left(\\dfrac{z-1}{-2}\\right)^3=1» to avoid ambiguous complex fractional powers, and solve the three cube-root-of-unity cases directly.",
            "«(z-1)^3+8=0»-ஐ «(z-1)^3=(-2)^3» என எழுதி, குழப்பமான கலப்பெண் பின்ன அடுக்குகளைத் தவிர்க்க «\\left(\\dfrac{z-1}{-2}\\right)^3=1» என இயல்பாக்கி, ஒன்றின் மூன்று முப்படி மூல நிலைகளையும் நேரடியாகத் தீர்க்க."),
        detailedSteps={
            1: pair(
                "Rewrite the equation as a cube equal to «(-2)^3».",
                "சமன்பாட்டை «(-2)^3»-க்குச் சமமான கனமாக எழுதுக."),
            2: pair(
                "Normalize to a cube-root-of-unity equation.",
                "ஒன்றின் முப்படி மூலச் சமன்பாடாக இயல்பாக்குக."),
            3: pair(
                "Identify the three cube roots of unity «1,\\,\\omega,\\,\\omega^2».",
                "ஒன்றின் மூன்று முப்படி மூலங்கள் «1,\\,\\omega,\\,\\omega^2» என எழுதுக."),
            4: pair(
                "Solve the three separate cases for «z» and verify.",
                "மூன்று தனித்தனி நிலைகளையும் «z»-க்காகத் தீர்த்துச் சரிபார்க்க."),
        },
        detailCheck=block(
            "No trigonometric conversion is needed. Each root satisfies «(z-1)^3=(-2u)^3=-8u^3=-8» for «u\\in\\{1,\\omega,\\omega^2\\}», so «(z-1)^3+8=0» holds in all three cases.",
            "முக்கோணவியல் மாற்றம் தேவையில்லை. «u\\in\\{1,\\omega,\\omega^2\\}» ஆகிய ஒவ்வொன்றிற்கும் «(z-1)^3=(-2u)^3=-8u^3=-8» என்பதால் மூன்று நிலைகளிலும் «(z-1)^3+8=0» நிறைவு பெறுகிறது."),
    )

    # --- Q7: Sum of ninth roots of unity, separating k=0 explicitly ---
    by[PREFIX + '7'].update(
        detailPlan=block(
            "Use the sum of all nine ninth roots of unity («k=0,1,\\ldots,8»), which equals «0». Separate the «k=0» term explicitly so the requested sum over «k=1,\\ldots,8» is not confused with the full nine-root sum.",
            "ஒன்றின் ஒன்பது ஒன்பதாம் படி மூலங்களின் («k=0,1,\\ldots,8») கூடுதல் «0» என்ற பண்பைப் பயன்படுத்துக. «k=0» உறுப்பைத் தனியாகப் பிரித்து, கேட்கப்பட்ட «k=1,\\ldots,8» கூடுதலை முழு ஒன்பது மூலங்களின் கூடுதலுடன் குழப்பாமல் கணக்கிடுக."),
        detailedSteps={
            1: pair(
                "Identify the full set of ninth roots of unity and their sum.",
                "ஒன்றின் ஒன்பதாம் படி மூலங்களின் முழுக் கணத்தையும் அவற்றின் கூடுதலையும் எழுதுக."),
            2: pair(
                "Separate and evaluate the «k=0» term explicitly.",
                "«k=0» உறுப்பைத் தனியாகப் பிரித்து மதிப்பிடுக."),
            3: pair(
                "Subtract «1» to find the requested sum for «k=1,\\ldots,8».",
                "«k=1,\\ldots,8»-க்கான கூடுதலைக் காண «1»-ஐக் கழிக்க."),
        },
        detailCheck=block(
            "Do not confuse the sum of all 9 ninth roots («k=0,\\ldots,8», sum «0») with the requested sum of the 8 nontrivial roots («k=1,\\ldots,8», sum «-1»). Also never add angles when adding «\\operatorname{cis}» terms: angle addition applies to multiplication, not addition.",
            "அனைத்து 9 ஒன்பதாம் படி மூலங்களின் கூடுதலை («k=0,\\ldots,8», கூடுதல் «0») கேட்கப்பட்ட 8 அல்லாத மூலங்களின் கூடுதலுடன் («k=1,\\ldots,8», கூடுதல் «-1») குழப்பக் கூடாது. மேலும் «\\operatorname{cis}» உறுப்புகளைக் கூட்டும்போது கோணங்களைக் கூட்டக் கூடாது; கோணக் கூட்டல் விதி பெருக்கலுக்கு மட்டுமே."),
    )

    # --- Q8(i)–(ii): Shared identities once + both subdivisions together ---
    by[PREFIX + '8-i'].update(
        detailCommonTitle=pair(
            "Common cube-root-of-unity identities for (i) and (ii)",
            "(i) மற்றும் (ii) ஆகியவற்றிற்கான பொதுவான ஒன்றின் முப்படி மூல முற்றொருமைகள்"),
        detailCommon=[
            block(
                "Because «\\omega\\ne1» is a cube root of unity, both identities below hold throughout (i) and (ii), together with the two rearrangements used inside the brackets.",
                "«\\omega\\ne1» என்பது ஒன்றின் முப்படி மூலம் என்பதால் கீழுள்ள இரு முற்றொருமைகளும் அடைப்புக்குறிகளில் பயன்படும் இரு மாற்று அமைப்புகளும் (i), (ii) இரண்டிற்கும் பொருந்தும்.",
                r"\omega^3=1,\qquad 1+\omega+\omega^2=0",
                r"1+\omega^2=-\omega,\qquad 1+\omega=-\omega^2"),
        ],
        detailPlan=block(
            "Rearrange each bracket to isolate «1+\\omega^2» and «1+\\omega», substitute «-\\omega» and «-\\omega^2», then raise to the sixth power and simplify «\\omega^6» and «\\omega^{12}» explicitly.",
            "ஒவ்வொரு அடைப்புக்குறியிலும் «1+\\omega^2», «1+\\omega» ஆகியவற்றைத் தொகுத்து «-\\omega», «-\\omega^2» எனப் பிரதியிட்டு, ஆறாம் அடுக்கிற்கு உயர்த்தி «\\omega^6», «\\omega^{12}» மதிப்புகளை வெளிப்படையாகச் சுருக்குக."),
        detailedSteps={
            1: pair(
                "Rearrange and simplify the first bracket using «1+\\omega^2=-\\omega».",
                "«1+\\omega^2=-\\omega» கொண்டு முதல் அடைப்புக்குறியை மாற்றியமைத்துச் சுருக்குக."),
            2: pair(
                "Rearrange and simplify the second bracket using «1+\\omega=-\\omega^2».",
                "«1+\\omega=-\\omega^2» கொண்டு இரண்டாம் அடைப்புக்குறியை மாற்றியமைத்துச் சுருக்குக."),
            3: pair(
                "Substitute into LHS, evaluate «\\omega^6» and «\\omega^{12}», and finish to RHS.",
                "இடப்பக்கத்தில் பிரதியிட்டு «\\omega^6», «\\omega^{12}» மதிப்புகளைக் கணக்கிட்டு வலப்பக்கத்தைப் பெறுக."),
        },
    )
    by[PREFIX + '8-ii'].update(
        detailPlan=block(
            "Reduce the first four powers «\\omega^1,\\omega^2,\\omega^4,\\omega^8» using «\\omega^3=1» to show the alternation, count all 12 factors from «2^0» through «2^{11}» to form 6 pairs, and expand each pair.",
            "«\\omega^3=1» கொண்டு «\\omega^1,\\omega^2,\\omega^4,\\omega^8» ஆகிய முதல் நான்கு அடுக்குகளையும் சுருக்கி மாறி மாறி வரும் அமைப்பைக் காட்டுக; «2^0» முதல் «2^{11}» வரையுள்ள 12 காரணிகளை 6 சோடிகளாகப் பிரித்து ஒவ்வொரு சோடியையும் விரித்துச் சுருக்குக."),
        detailedSteps={
            1: pair(
                "Reduce the powers of «\\omega» and show their alternation.",
                "«\\omega»-ன் அடுக்குகளைச் சுருக்கி மாறி மாறி வரும் அமைப்பைக் காட்டுக."),
            2: pair(
                "Count the 12 factors and group them into 6 identical pairs.",
                "12 காரணிகளை எண்ணி 6 சமமான சோடிகளாகத் தொகுக்க."),
            3: pair(
                "Expand «(1+\\omega)(1+\\omega^2)» explicitly and finish to RHS.",
                "«(1+\\omega)(1+\\omega^2)»-ஐ வெளிப்படையாக விரித்து வலப்பக்கத்தைப் பெறுக."),
        },
        detailCheck=block(
            "The exponents of 2 run from «0» to «11», giving «11-0+1=12» factors (not 11), which pair into exactly 6 copies of «(1+\\omega)(1+\\omega^2)=1». Hence «1^6=1».",
            "2-ன் அடுக்குகள் «0» முதல் «11» வரை செல்வதால் «11-0+1=12» காரணிகள் (11 அல்ல) கிடைக்கின்றன; இவை «(1+\\omega)(1+\\omega^2)=1» என்ற 6 சோடிகளாக அமைவதால் «1^6=1»."),
    )

    # --- Q9(i)–(iii): Common modulus/argument/exponential form ONCE + three rotations ---
    by[PREFIX + '9-i'].update(
        detailCommonTitle=pair(
            "Common polar and exponential form of «z=2-2i» for (i)–(iii)",
            "(i)–(iii) ஆகியவற்றிற்கான «z=2-2i»-ன் பொதுவான துருவ மற்றும் அடுக்குக்குறி வடிவம்"),
        detailCommon=[
            block(
                "Start from «z=2-2i» (so «x=2>0» and «y=-2<0»). Compute its modulus «|z|» and reference angle «\\alpha» once for all three subdivisions.",
                "«z=2-2i»-லிருந்து தொடங்குக («x=2>0», «y=-2<0»). மூன்று உட்பிரிவுகளுக்கும் பொதுவாக இதன் மட்டு «|z|» மற்றும் ஆதாரக் கோணம் «\\alpha» ஆகியவற்றை ஒருமுறை காண்க.",
                r"\begin{aligned}|z|&=\sqrt{2^2+(-2)^2}\\&=\sqrt{4+4}=\sqrt{8}=2\sqrt{2}\end{aligned}",
                r"\alpha=\tan^{-1}\left|\frac{-2}{2}\right|=\tan^{-1}(1)=\frac{\pi}{4}"),
            block(
                "Since «x>0» and «y<0», «z» lies in the fourth quadrant, so its argument is «\\theta=-\\alpha=-\\dfrac{\\pi}{4}». Using Euler’s formula «e^{i\\theta}=\\cos\\theta+i\\sin\\theta», write «z» in polar and exponential forms.",
                "«x>0», «y<0» என்பதால் «z» நான்காம் காற்பகுதியில் உள்ளது; எனவே இதன் வீச்சு «\\theta=-\\alpha=-\\dfrac{\\pi}{4}». ஆய்லர் சூத்திரம் «e^{i\\theta}=\\cos\\theta+i\\sin\\theta» கொண்டு «z»-ஐத் துருவ மற்றும் அடுக்குக்குறி வடிவங்களில் எழுதுக.",
                r"\begin{aligned}z&=2\sqrt{2}\left[\cos\left(-\frac{\pi}{4}\right)+i\sin\left(-\frac{\pi}{4}\right)\right]\\&=2\sqrt{2}\,e^{-i\pi/4}\end{aligned}"),
            block(
                "Denote each anticlockwise rotation angle by «\\phi» (distinct from the initial argument «\\theta=-\\dfrac{\\pi}{4}»). Rotating «z» anticlockwise about the origin through angle «\\phi» multiplies «z» by «e^{i\\phi}=\\cos\\phi+i\\sin\\phi», which adds «\\phi» to the angle while keeping the modulus «2\\sqrt{2}» unchanged.",
                "ஒவ்வொரு கடிகார எதிர்த்திசைச் சுழற்சிக் கோணத்தையும் «\\phi» எனக் குறிப்போம் (தொடக்க வீச்சு «\\theta=-\\dfrac{\\pi}{4}»-லிருந்து வேறுபடுத்த). ஆதியைப் பொறுத்து «z»-ஐ «\\phi» கோணம் கடிகார எதிர்த்திசையில் சுழற்றினால் «z»-ஐ «e^{i\\phi}=\\cos\\phi+i\\sin\\phi»-ஆல் பெருக்க வேண்டும்; இதனால் மட்டு «2\\sqrt{2}» மாறாமல் கோணத்துடன் «\\phi» கூடும்.",
                r"\begin{aligned}z'&=z\,e^{i\phi}=2\sqrt{2}\,e^{-i\pi/4}\,e^{i\phi}\\&=2\sqrt{2}\,e^{i(-\pi/4+\phi)}\end{aligned}"),
        ],
    )
    for part, phi_tex in (('i', r'\dfrac{\pi}{3}'), ('ii', r'\dfrac{2\pi}{3}'), ('iii', r'\dfrac{3\pi}{2}')):
        by[PREFIX + '9-' + part].update(
            detailPlan=block(
                f"Use the common exponential form «z=2\\sqrt{{2}}\\,e^{{-i\\pi/4}}» and multiply by «e^{{i\\phi}}» for «\\phi={phi_tex}», combining the exponents over a common denominator.",
                f"பொதுவான அடுக்குக்குறி வடிவம் «z=2\\sqrt{{2}}\\,e^{{-i\\pi/4}}»-ஐ «\\phi={phi_tex}»-க்கான «e^{{i\\phi}}»-ஆல் பெருக்கி, பொதுப் பகுதியுடன் அடுக்குகளைக் கூட்டுக."),
            detailedSteps={
                1: pair(
                    f"Set the rotation factor for «\\phi={phi_tex}».",
                    f"«\\phi={phi_tex}»-க்கான சுழற்சிக் காரணியை அமைக்க."),
                2: pair(
                    "Multiply the exponentials and combine exponents with a common denominator.",
                    "அடுக்குக்குறிகளைப் பெருக்கிப் பொதுப் பகுதியுடன் அடுக்குகளைக் கூட்டுக."),
                3: pair(
                    "State the rotated complex number.",
                    "சுழற்றப்பட்ட கலப்பெண்ணை எழுதுக."),
            },
        )
    by[PREFIX + '9-iii']['detailCheck'] = block(
        "The angle «\\dfrac{5\\pi}{4}» is valid: «\\dfrac{5\\pi}{4}-2\\pi=-\\dfrac{3\\pi}{4}», so «\\dfrac{5\\pi}{4}» and «-\\dfrac{3\\pi}{4}» represent the exact same direction in quadrant III. Also «e^{i3\\pi/2}=-i», giving «(2-2i)(-i)=-2-2i», whose modulus is still «2\\sqrt{2}».",
        "«\\dfrac{5\\pi}{4}» என்ற கோணம் சரியானது: «\\dfrac{5\\pi}{4}-2\\pi=-\\dfrac{3\\pi}{4}» என்பதால் «\\dfrac{5\\pi}{4}», «-\\dfrac{3\\pi}{4}» ஆகிய இரண்டும் மூன்றாம் காற்பகுதியில் ஒரே திசையைக் குறிக்கின்றன. மேலும் «e^{i3\\pi/2}=-i» என்பதால் «(2-2i)(-i)=-2-2i»; இதன் மட்டளவும் «2\\sqrt{2}» ஆக மாறாமல் உள்ளது.")


def refine_work(out):
    """Replace Exercise 2.8 Detailed Mode derivations with Rajeswaran's sequences."""
    def replace_route(key, steps):
        rid = PREFIX + key
        assert rid in TARGET_IDS
        out[rid] = steps

    # --- Q1 ---
    replace_route('1', {
        1: [_note(
            "Since «\\omega\\ne1» is a cube root of unity, use the standard identities below. For the original fractions to be defined, both original denominators must be nonzero.",
            "«\\omega\\ne1» என்பது ஒன்றின் முப்படி மூலம் என்பதால் கீழுள்ள முற்றொருமைகள் பொருந்தும். அசல் பின்னங்கள் வரையறுக்கப்பட இரு அசல் பகுதிகளும் பூச்சியமற்றவையாக இருக்க வேண்டும்.",
            r"\omega^3=1,\qquad \omega^4=\omega^3\cdot\omega=\omega",
            r"1+\omega+\omega^2=0\;\Longrightarrow\;\omega+\omega^2=-1",
            r"b+c\omega+a\omega^2\ne0,\quad c+a\omega+b\omega^2\ne0",
            replace=2)],
        2: [_note(
            "Start from LHS. Multiply the first fraction by «\\dfrac{\\omega}{\\omega}» and the second fraction by «\\dfrac{\\omega^2}{\\omega^2}», keeping the original numerator «a+b\\omega+c\\omega^2» unchanged in both fractions.",
            "இடப்பக்கத்திலிருந்து (LHS) தொடங்குக. முதல் பின்னத்தை «\\dfrac{\\omega}{\\omega}»-ஆலும் இரண்டாம் பின்னத்தை «\\dfrac{\\omega^2}{\\omega^2}»-ஆலும் பெருக்குக; இரு பின்னங்களிலும் அசல் தொகுதி «a+b\\omega+c\\omega^2» மாறாமல் இருக்கட்டும்.",
            r"\begin{aligned}\text{LHS}&=\frac{a+b\omega+c\omega^2}{b+c\omega+a\omega^2}\cdot\frac{\omega}{\omega}\\&\quad+\frac{a+b\omega+c\omega^2}{c+a\omega+b\omega^2}\cdot\frac{\omega^2}{\omega^2}\end{aligned}",
            r"\begin{aligned}\text{LHS}&=\frac{\omega(a+b\omega+c\omega^2)}{b\omega+c\omega^2+a\omega^3}\\&\quad+\frac{\omega^2(a+b\omega+c\omega^2)}{c\omega^2+a\omega^3+b\omega^4}\end{aligned}",
            replace=2),
            _note(
                "Reduce both denominators using «\\omega^3=1» and «\\omega^4=\\omega» so each matches the original numerator.",
                "«\\omega^3=1» மற்றும் «\\omega^4=\\omega» ஆகியவற்றைப் பிரதியிட்டு இரு பகுதிகளும் அசல் தொகுதிக்குச் சமமாகின்றன எனக் காட்டுக.",
                r"b\omega+c\omega^2+a\omega^3=a+b\omega+c\omega^2",
                r"c\omega^2+a\omega^3+b\omega^4=a+b\omega+c\omega^2",
                at=2)],
        3: [_note(
            "Because the original denominators are nonzero, the common factor «a+b\\omega+c\\omega^2» is nonzero and cancels from both fractions. Finish using «1+\\omega+\\omega^2=0».",
            "அசல் பகுதிகள் பூச்சியமற்றவை என்பதால் பொதுக் காரணி «a+b\\omega+c\\omega^2» பூச்சியமற்றது; அதனை இரு பின்னங்களிலிருந்தும் நீக்கி «1+\\omega+\\omega^2=0» கொண்டு முடிக்க.",
            r"\begin{aligned}\text{LHS}&=\frac{\omega(a+b\omega+c\omega^2)}{a+b\omega+c\omega^2}\\&\quad+\frac{\omega^2(a+b\omega+c\omega^2)}{a+b\omega+c\omega^2}\end{aligned}",
            r"\text{LHS}=\omega+\omega^2=-1=\text{RHS}",
            replace=1)],
    })

    # --- Q2 ---
    replace_route('2', {
        1: [_note(
            "Let «z=\\dfrac{\\sqrt3}{2}+\\dfrac{i}{2}», where «x=\\dfrac{\\sqrt3}{2}>0» and «y=\\dfrac{1}{2}>0». Compute the modulus «r» and reference angle «\\alpha».",
            "«z=\\dfrac{\\sqrt3}{2}+\\dfrac{i}{2}» என்க; இங்கு «x=\\dfrac{\\sqrt3}{2}>0», «y=\\dfrac{1}{2}>0». மட்டு «r» மற்றும் ஆதாரக் கோணம் «\\alpha» ஆகியவற்றைக் கணக்கிடுக.",
            r"\begin{aligned}r&=\sqrt{\left(\frac{\sqrt3}{2}\right)^2+\left(\frac{1}{2}\right)^2}\\&=\sqrt{\frac{3}{4}+\frac{1}{4}}=1\end{aligned}",
            r"\begin{aligned}\alpha&=\tan^{-1}\left|\frac{y}{x}\right|=\tan^{-1}\left|\frac{1/2}{\sqrt3/2}\right|\\&=\tan^{-1}\frac{1}{\sqrt3}=\frac{\pi}{6}\end{aligned}",
            replace=1),
            _note(
                "Since «x>0» and «y>0», «z» lies in the first quadrant, so «\\theta=\\alpha=\\dfrac{\\pi}{6}». Write the polar form of «z».",
                "«x>0», «y>0» என்பதால் «z» முதல் காற்பகுதியில் உள்ளது; எனவே «\\theta=\\alpha=\\dfrac{\\pi}{6}». «z»-ன் துருவ வடிவத்தை எழுதுக.",
                r"z=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}",
                at=1)],
        2: [_note(
            "Raise «z» to the fifth power and apply De Moivre’s theorem, «(\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta» for integer «n».",
            "«z»-ஐ ஐந்தாம் அடுக்கிற்கு உயர்த்தி முழு எண் «n»-க்கான டி மாய்வரின் தேற்றம் «(\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta»-ஐப் பயன்படுத்துக.",
            r"\begin{aligned}z^5&=\left(\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}\right)^5\\&=\cos\frac{5\pi}{6}+i\sin\frac{5\pi}{6}\end{aligned}",
            replace=1),
            _note(
                "The second base «\\dfrac{\\sqrt3}{2}-\\dfrac{i}{2}» is the conjugate «\\bar z=\\cos\\dfrac{\\pi}{6}-i\\sin\\dfrac{\\pi}{6}», so its fifth power is the conjugate of «z^5».",
                "இரண்டாம் அடி «\\dfrac{\\sqrt3}{2}-\\dfrac{i}{2}» என்பது இணைக் கலப்பெண் «\\bar z=\\cos\\dfrac{\\pi}{6}-i\\sin\\dfrac{\\pi}{6}»; எனவே அதன் ஐந்தாம் அடுக்கு «z^5»-ன் இணையாகும்.",
                r"\begin{aligned}\bar z^5&=\left(\cos\frac{\pi}{6}-i\sin\frac{\pi}{6}\right)^5\\&=\cos\frac{5\pi}{6}-i\sin\frac{5\pi}{6}\end{aligned}",
                at=1)],
        3: [_note(
            "Start from LHS and add both fifth powers visibly so the imaginary terms cancel.",
            "இடப்பக்கத்திலிருந்து (LHS) தொடங்கி இரு ஐந்தாம் அடுக்குகளையும் வெளிப்படையாகக் கூட்டுக; கற்பனை உறுப்புகள் நீங்கும்.",
            r"\begin{aligned}\text{LHS}&=\left(\cos\frac{5\pi}{6}+i\sin\frac{5\pi}{6}\right)\\&\quad+\left(\cos\frac{5\pi}{6}-i\sin\frac{5\pi}{6}\right)\\&=2\cos\frac{5\pi}{6}\end{aligned}",
            replace=1),
            _note(
                "Reduce «\\cos\\dfrac{5\\pi}{6}» in the second quadrant using «\\cos(\\pi-\\theta)=-\\cos\\theta» (equivalently «\\cos 150^\\circ=\\cos(180^\\circ-30^\\circ)=-\\cos 30^\\circ»).",
                "இரண்டாம் காற்பகுதியில் «\\cos(\\pi-\\theta)=-\\cos\\theta» கொண்டு «\\cos\\dfrac{5\\pi}{6}»-ஐச் சுருக்குக (பாகை வடிவில் «\\cos 150^\\circ=\\cos(180^\\circ-30^\\circ)=-\\cos 30^\\circ»).",
                r"\begin{aligned}2\cos\frac{5\pi}{6}&=2\cos\left(\pi-\frac{\pi}{6}\right)\\&=2\left(-\cos\frac{\pi}{6}\right)\\&=2\left(-\frac{\sqrt3}{2}\right)=-\sqrt3=\text{RHS}\end{aligned}",
                at=1)],
    })

    # --- Q3 ---
    replace_route('3', {
        1: [_note(
            "Keep the printed order and set «z=\\sin\\dfrac{\\pi}{10}+i\\cos\\dfrac{\\pi}{10}», so its conjugate is «\\bar z=\\sin\\dfrac{\\pi}{10}-i\\cos\\dfrac{\\pi}{10}». Show that «z» has unit modulus, hence «\\bar z=\\dfrac{1}{z}».",
            "அச்சிடப்பட்ட வரிசையை மாற்றாமல் «z=\\sin\\dfrac{\\pi}{10}+i\\cos\\dfrac{\\pi}{10}» என்க; இதன் இணை «\\bar z=\\sin\\dfrac{\\pi}{10}-i\\cos\\dfrac{\\pi}{10}». «z»-ன் மட்டு ஒன்று எனக் காட்டி «\\bar z=\\dfrac{1}{z}» எனப் பெறுக.",
            r"\begin{aligned}z&=\sin\frac{\pi}{10}+i\cos\frac{\pi}{10}\\\bar z&=\sin\frac{\pi}{10}-i\cos\frac{\pi}{10}\end{aligned}",
            r"|z|=\sqrt{\sin^2\frac{\pi}{10}+\cos^2\frac{\pi}{10}}=1",
            r"z\bar z=|z|^2=1\;\Longrightarrow\;\bar z=\frac{1}{z}\quad(z\ne0)",
            replace=2)],
        2: [_note(
            "Substitute «\\bar z=\\dfrac{1}{z}» into the given expression and simplify the denominator explicitly. Since «z\\ne0» and «z\\ne-1», the common factor «1+z» cancels validly.",
            "கொடுத்த கோவையில் «\\bar z=\\dfrac{1}{z}» எனப் பிரதியிட்டுப் பகுதியை வெளிப்படையாகச் சுருக்குக. «z\\ne0» மற்றும் «z\\ne-1» என்பதால் பொதுக் காரணி «1+z»-ஐ நீக்குவது செல்லுபடியாகும்.",
            r"\begin{aligned}\left(\frac{1+z}{1+\bar z}\right)^{10}&=\left(\frac{1+z}{1+\dfrac{1}{z}}\right)^{10}\\&=\left(\frac{1+z}{\dfrac{z+1}{z}}\right)^{10}=z^{10}\end{aligned}",
            replace=1)],
        3: [_note(
            "Define «\\operatorname{cis}\\theta=\\cos\\theta+i\\sin\\theta». Convert «\\sin\\theta+i\\cos\\theta» to standard polar form using complementary angles, then apply De Moivre’s theorem.",
            "«\\operatorname{cis}\\theta=\\cos\\theta+i\\sin\\theta» என வரையறுக்க. நிரப்புக் கோண முற்றொருமை கொண்டு «\\sin\\theta+i\\cos\\theta»-ஐ நிலையான துருவ வடிவிற்கு மாற்றி டி மாய்வரின் தேற்றத்தைப் பயன்படுத்துக.",
            r"\operatorname{cis}\theta=\cos\theta+i\sin\theta",
            r"\begin{aligned}\sin\theta+i\cos\theta&=\cos\left(\frac{\pi}{2}-\theta\right)\\&\quad+i\sin\left(\frac{\pi}{2}-\theta\right)\end{aligned}",
            r"\begin{aligned}z&=\operatorname{cis}\left(\frac{\pi}{2}-\frac{\pi}{10}\right)\\&=\operatorname{cis}\left(\frac{5\pi-\pi}{10}\right)=\operatorname{cis}\frac{4\pi}{10}\end{aligned}",
            r"\begin{aligned}z^{10}&=\operatorname{cis}\left(10\cdot\frac{4\pi}{10}\right)=\operatorname{cis}(4\pi)\\&=\cos 4\pi+i\sin 4\pi=\boxed{1}\end{aligned}",
            replace=1)],
    })

    # --- Q4(i)–(iv): Subdivision proofs under the stated positive-sign convention ---
    replace_route('4-i', {
        1: [_note(
            "Using the positive-sign roots «x=\\cos\\alpha+i\\sin\\alpha» and «y=\\cos\\beta+i\\sin\\beta» stated above, find «\\dfrac{x}{y}» by subtracting angles, write its reciprocal «\\dfrac{y}{x}» with the opposite imaginary sign, and add visibly.",
            "மேலே குறிப்பிட்ட மிகைக்குறி மூலங்கள் «x=\\cos\\alpha+i\\sin\\alpha», «y=\\cos\\beta+i\\sin\\beta» ஆகியவற்றைக் கொண்டு கோணங்களைக் கழித்து «\\dfrac{x}{y}» காண்க; அதன் தலைகீழி «\\dfrac{y}{x}»-ஐ எதிர்க்குறி கற்பனைப் பகுதியுடன் எழுதி வெளிப்படையாகக் கூட்டுக.",
            r"\frac{x}{y}=\cos(\alpha-\beta)+i\sin(\alpha-\beta)",
            r"\frac{y}{x}=\cos(\alpha-\beta)-i\sin(\alpha-\beta)",
            r"\begin{aligned}\text{LHS}&=\frac{x}{y}+\frac{y}{x}\\&=\bigl(\cos(\alpha-\beta)+i\sin(\alpha-\beta)\bigr)\\&\quad+\bigl(\cos(\alpha-\beta)-i\sin(\alpha-\beta)\bigr)\\&=2\cos(\alpha-\beta)=\text{RHS}\end{aligned}")],
    })
    replace_route('4-ii', {
        1: [_note(
            "Using «x=\\cos\\alpha+i\\sin\\alpha» and «y=\\cos\\beta+i\\sin\\beta», find «xy» by adding angles and write the reciprocal «\\dfrac{1}{xy}». Subtract using parentheses and distribute the minus sign before simplifying.",
            "«x=\\cos\\alpha+i\\sin\\alpha», «y=\\cos\\beta+i\\sin\\beta» கொண்டு கோணங்களைக் கூட்டி «xy» காண்க; அதன் தலைகீழி «\\dfrac{1}{xy}»-ஐ எழுதுக. அடைப்புக்குறிகளுடன் கழித்து எதிர்மக் குறியைப் பகிர்ந்த பின் சுருக்குக.",
            r"xy=\cos(\alpha+\beta)+i\sin(\alpha+\beta)",
            r"\frac{1}{xy}=\cos(\alpha+\beta)-i\sin(\alpha+\beta)",
            r"\begin{aligned}\text{LHS}&=xy-\frac{1}{xy}\\&=\bigl(\cos(\alpha+\beta)+i\sin(\alpha+\beta)\bigr)\\&\quad-\bigl(\cos(\alpha+\beta)-i\sin(\alpha+\beta)\bigr)\\&=\cos(\alpha+\beta)+i\sin(\alpha+\beta)\\&\quad-\cos(\alpha+\beta)+i\sin(\alpha+\beta)\\&=2i\sin(\alpha+\beta)=\text{RHS}\end{aligned}")],
    })
    replace_route('4-iii', {
        1: [_note(
            "For integers «m,n\\in\\mathbb{Z}», apply De Moivre’s theorem to «x^m» and «y^n» (note «n\\beta» for «y^n»), divide by subtracting angles, then subtract the reciprocal using parentheses.",
            "முழு எண்கள் «m,n\\in\\mathbb{Z}»-க்கு «x^m» மற்றும் «y^n» («y^n»-க்கு «n\\beta» என்பதைக் கவனிக்க) ஆகியவற்றிற்கு டி மாய்வரின் தேற்றத்தைப் பயன்படுத்தி வகுத்து, அடைப்புக்குறிகளுடன் தலைகீழியைக் கழிக்க.",
            r"\begin{aligned}x^m&=\cos m\alpha+i\sin m\alpha\\y^n&=\cos n\beta+i\sin n\beta\end{aligned}",
            r"\frac{x^m}{y^n}=\cos(m\alpha-n\beta)+i\sin(m\alpha-n\beta)",
            r"\frac{y^n}{x^m}=\cos(m\alpha-n\beta)-i\sin(m\alpha-n\beta)",
            r"\begin{aligned}\text{LHS}&=\frac{x^m}{y^n}-\frac{y^n}{x^m}\\&=\bigl(\cos(m\alpha-n\beta)+i\sin(m\alpha-n\beta)\bigr)\\&\quad-\bigl(\cos(m\alpha-n\beta)-i\sin(m\alpha-n\beta)\bigr)\\&=2i\sin(m\alpha-n\beta)=\text{RHS}\end{aligned}")],
    })
    replace_route('4-iv', {
        1: [_note(
            "For integers «m,n\\in\\mathbb{Z}», apply De Moivre’s theorem to «x^m» and «y^n» (with «n\\beta»), multiply by adding angles, write the reciprocal «\\dfrac{1}{x^m y^n}», and add visibly.",
            "முழு எண்கள் «m,n\\in\\mathbb{Z}»-க்கு «x^m» மற்றும் «y^n» («n\\beta» உடன்) ஆகியவற்றிற்கு டி மாய்வரின் தேற்றத்தைப் பயன்படுத்திப் பெருக்கி, தலைகீழி «\\dfrac{1}{x^m y^n}»-ஐ எழுதி வெளிப்படையாகக் கூட்டுக.",
            r"\begin{aligned}x^m&=\cos m\alpha+i\sin m\alpha\\y^n&=\cos n\beta+i\sin n\beta\end{aligned}",
            r"x^my^n=\cos(m\alpha+n\beta)+i\sin(m\alpha+n\beta)",
            r"\frac{1}{x^my^n}=\cos(m\alpha+n\beta)-i\sin(m\alpha+n\beta)",
            r"\begin{aligned}\text{LHS}&=x^my^n+\frac{1}{x^my^n}\\&=\bigl(\cos(m\alpha+n\beta)+i\sin(m\alpha+n\beta)\bigr)\\&\quad+\bigl(\cos(m\alpha+n\beta)-i\sin(m\alpha+n\beta)\bigr)\\&=2\cos(m\alpha+n\beta)=\text{RHS}\end{aligned}")],
    })

    # --- Q5: ALL THREE METHODS ---
    replace_route('5', {
        1: [_note(
            "Write «-27» in general polar form by adding multiples of «2\\pi», then apply De Moivre’s root formula for «k=0,1,2» (here «\\operatorname{cis}\\theta=\\cos\\theta+i\\sin\\theta»).",
            "«-27»-ஐ «2\\pi»-ன் மடங்குகளுடன் பொதுத் துருவ வடிவில் எழுதி, «k=0,1,2»-க்கு டி மாய்வரின் மூலச் சூத்திரத்தைப் பயன்படுத்துக (இங்கு «\\operatorname{cis}\\theta=\\cos\\theta+i\\sin\\theta»).",
            r"\begin{aligned}z^3&=-27\\&=27[\cos(\pi+2k\pi)+i\sin(\pi+2k\pi)]\end{aligned}",
            r"\begin{aligned}z_k&=3\left[\cos\frac{\pi+2k\pi}{3}+i\sin\frac{\pi+2k\pi}{3}\right]\\k&=0,1,2\end{aligned}",
            replace=1),
            _note(
                "Substitute «k=0», «k=1», and «k=2» separately, showing each angle, sine/cosine value, and the reduction «\\dfrac{5\\pi}{3}=2\\pi-\\dfrac{\\pi}{3}».",
                "«k=0», «k=1», «k=2» ஆகியவற்றைத் தனித்தனியே பிரதியிட்டு, ஒவ்வொரு கோணம், சைன்/கோசைன் மதிப்பு மற்றும் «\\dfrac{5\\pi}{3}=2\\pi-\\dfrac{\\pi}{3}» சுருக்கத்தையும் காட்டுக.",
                r"\begin{aligned}k=0:\;z_0&=3\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right)\\&=3\left(\frac{1}{2}+i\frac{\sqrt3}{2}\right)=\frac{3}{2}(1+i\sqrt3)\end{aligned}",
                r"\begin{aligned}k=1:\;z_1&=3(\cos\pi+i\sin\pi)\\&=3(-1+0i)=-3\end{aligned}",
                r"\begin{aligned}k=2:\;z_2&=3\left(\cos\frac{5\pi}{3}+i\sin\frac{5\pi}{3}\right)\\&=3\biggl[\cos\left(2\pi-\frac{\pi}{3}\right)\\&\qquad+i\sin\left(2\pi-\frac{\pi}{3}\right)\biggr]\\&=3\left(\cos\frac{\pi}{3}-i\sin\frac{\pi}{3}\right)\\&=3\left(\frac{1}{2}-i\frac{\sqrt3}{2}\right)\\&=\frac{3}{2}(1-i\sqrt3)\end{aligned}",
                r"z\in\left\{\frac{3}{2}(1+i\sqrt3),\;-3,\;\frac{3}{2}(1-i\sqrt3)\right\}",
                at=1)],
        2: [_note(
            "Apply the sum-of-cubes identity «a^3+b^3=(a+b)(a^2-ab+b^2)» to «z^3+27=z^3+3^3» and split the linear and quadratic factors.",
            "«z^3+27=z^3+3^3»-க்கு கனங்களின் கூடுதல் முற்றொருமை «a^3+b^3=(a+b)(a^2-ab+b^2)»-ஐப் பயன்படுத்தி நேரியல் மற்றும் இருபடிக் காரணிகளாகப் பிரிக்க.",
            r"a^3+b^3=(a+b)(a^2-ab+b^2)",
            r"\begin{aligned}z^3+27&=z^3+3^3\\&=(z+3)(z^2-3z+9)=0\end{aligned}",
            r"z+3=0\;\Longrightarrow\;z=-3",
            replace=1),
            _note(
                "Solve the quadratic factor «z^2-3z+9=0» using the quadratic formula, then combine with «z=-3».",
                "இருபடிக் காரணி «z^2-3z+9=0»-ஐ இருபடிச் சூத்திரத்தால் தீர்த்து, «z=-3»-உடன் சேர்த்து எழுதுக.",
                r"\begin{aligned}z&=\frac{3\pm\sqrt{9-36}}{2}=\frac{3\pm\sqrt{-27}}{2}\\&=\frac{3\pm 3i\sqrt3}{2}=\frac{3}{2}(1\pm i\sqrt3)\end{aligned}",
                r"z\in\left\{-3,\;\frac{3}{2}(1+i\sqrt3),\;\frac{3}{2}(1-i\sqrt3)\right\}",
                at=1)],
        3: [_note(
            "Use the cube-roots-of-unity factorisation «a^3+b^3=(a+b)(a+b\\omega)(a+b\\omega^2)», where «\\omega\\ne1» and «\\omega^3=1».",
            "«\\omega\\ne1» மற்றும் «\\omega^3=1» எனும்போது பொருந்தும் «a^3+b^3=(a+b)(a+b\\omega)(a+b\\omega^2)» என்ற காரணிப்படுத்தலைப் பயன்படுத்துக.",
            r"a^3+b^3=(a+b)(a+b\omega)(a+b\omega^2)",
            r"\begin{aligned}&(z+3)(z+3\omega)(z+3\omega^2)=0\\&\Longrightarrow\;z=-3,\;-3\omega,\;-3\omega^2\end{aligned}",
            replace=1),
            _note(
                "Choose «\\omega=\\dfrac{-1+i\\sqrt3}{2}», so «\\omega^2=\\dfrac{-1-i\\sqrt3}{2}». Substitute both explicitly to recover the exact same Cartesian root set.",
                "«\\omega=\\dfrac{-1+i\\sqrt3}{2}» எனத் தேர்ந்தெடுக்க; ஆகவே «\\omega^2=\\dfrac{-1-i\\sqrt3}{2}». இரண்டையும் வெளிப்படையாகப் பிரதியிட்டு அதே செவ்வக வடிவ மூலக் கணத்தைப் பெறுக.",
                r"\omega=\frac{-1+i\sqrt3}{2},\qquad \omega^2=\frac{-1-i\sqrt3}{2}",
                r"-3\omega=-3\left(\frac{-1+i\sqrt3}{2}\right)=\frac{3}{2}(1-i\sqrt3)",
                r"-3\omega^2=-3\left(\frac{-1-i\sqrt3}{2}\right)=\frac{3}{2}(1+i\sqrt3)",
                r"z\in\left\{-3,\;\frac{3}{2}(1+i\sqrt3),\;\frac{3}{2}(1-i\sqrt3)\right\}",
                at=1)],
    })

    # --- Q6 ---
    replace_route('6', {
        1: [_note(
            "Move the constant «8» to the right-hand side and write «-8» as «(-2)^3».",
            "மாறிலி «8»-ஐ வலப்பக்கத்திற்கு மாற்றி «-8»-ஐ «(-2)^3» என எழுதுக.",
            r"(z-1)^3=-8=(-2)^3",
            replace=1)],
        2: [_note(
            "Divide both sides by «(-2)^3=-8\\ne0» to normalize the equation to a cube equal to «1» (this avoids ambiguous complex fractional-power multiplication).",
            "இருபுறமும் «(-2)^3=-8\\ne0»-ஆல் வகுத்து சமன்பாட்டை «1»-க்குச் சமமான கனமாக இயல்பாக்குக (இதனால் குழப்பமான கலப்பெண் பின்ன அடுக்குப் பெருக்கல் தவிர்க்கப்படுகிறது).",
            r"\left(\frac{z-1}{-2}\right)^3=1",
            replace=1)],
        3: [_note(
            "Since «\\omega\\ne1» is a cube root of unity, the three cube roots of unity satisfying «u^3=1» are «1,\\,\\omega,\\,\\omega^2».",
            "«\\omega\\ne1» என்பது ஒன்றின் முப்படி மூலம் என்பதால் «u^3=1»-ஐ நிறைவு செய்யும் ஒன்றின் மூன்று முப்படி மூலங்கள் «1,\\,\\omega,\\,\\omega^2» ஆகும்.",
            r"\frac{z-1}{-2}\in\{1,\;\omega,\;\omega^2\}",
            replace=1)],
        4: [_note(
            "Solve each of the three cases separately for «z», then check that every root satisfies «(z-1)^3+8=0».",
            "மூன்று நிலைகளையும் தனித்தனியே «z»-க்காகத் தீர்த்து, ஒவ்வொரு மூலமும் «(z-1)^3+8=0»-ஐ நிறைவு செய்கிறதா எனச் சரிபார்க்க.",
            r"z-1=(-2)(1)=-2\;\Longrightarrow\;z=-1",
            r"z-1=(-2)\omega\;\Longrightarrow\;z=1-2\omega",
            r"z-1=(-2)\omega^2\;\Longrightarrow\;z=1-2\omega^2",
            r"\begin{aligned}(-2)^3+8&=0\\(-2\omega)^3+8&=-8\omega^3+8=0\\(-2\omega^2)^3+8&=-8(\omega^3)^2+8=0\end{aligned}",
            replace=1)],
    })

    # --- Q7 ---
    replace_route('7', {
        1: [_note(
            "Identify all nine ninth roots of unity: «\\cos\\dfrac{2k\\pi}{9}+i\\sin\\dfrac{2k\\pi}{9}» for «k=0,1,2,\\ldots,8». Because the sum of all «n»th roots of unity is «0» for every integer «n\\ge2», the full nine-root sum is «0».",
            "«k=0,1,2,\\ldots,8»-க்கு «\\cos\\dfrac{2k\\pi}{9}+i\\sin\\dfrac{2k\\pi}{9}» ஆகிய ஒன்பது எண்களும் ஒன்றின் ஒன்பதாம் படி மூலங்கள் ஆகும். «n\\ge2» என்ற எந்த முழு எண்ணுக்கும் ஒன்றின் அனைத்து «n»-ஆம் படி மூலங்களின் கூடுதல் «0» என்பதால் ஒன்பது மூலங்களின் முழுக் கூடுதல் «0».",
            r"\sum_{k=0}^{8}\left(\cos\frac{2k\pi}{9}+i\sin\frac{2k\pi}{9}\right)=0",
            replace=1)],
        2: [_note(
            "Separate the «k=0» term explicitly from the sum over «k=1» to «8», and evaluate «\\cos 0+i\\sin 0».",
            "«k=0» உறுப்பை «k=1» முதல் «8» வரையுள்ள கூடுதலிலிருந்து வெளிப்படையாகப் பிரித்து «\\cos 0+i\\sin 0» மதிப்பைக் கணக்கிடுக.",
            r"\begin{aligned}&(\cos 0+i\sin 0)\\&\quad+\sum_{k=1}^{8}\left(\cos\frac{2k\pi}{9}+i\sin\frac{2k\pi}{9}\right)=0\end{aligned}",
            r"\cos 0+i\sin 0=1+0i=1",
            replace=1)],
        3: [_note(
            "Substitute «1» for the «k=0» term and subtract «1» from both sides to obtain the requested sum of the eight nontrivial ninth roots.",
            "«k=0» உறுப்பிற்கு «1» எனப் பிரதியிட்டு இருபுறமும் «1»-ஐக் கழித்தால், கேட்கப்பட்ட எட்டு மூலங்களின் கூடுதல் கிடைக்கும்.",
            r"1+\sum_{k=1}^{8}\left(\cos\frac{2k\pi}{9}+i\sin\frac{2k\pi}{9}\right)=0",
            r"\sum_{k=1}^{8}\left(\cos\frac{2k\pi}{9}+i\sin\frac{2k\pi}{9}\right)=-1",
            replace=1)],
    })

    # --- Q8(i) ---
    replace_route('8-i', {
        1: [_note(
            "Rearrange the first bracket to group «1+\\omega^2», then substitute «1+\\omega^2=-\\omega».",
            "முதல் அடைப்புக்குறியில் «1+\\omega^2»-ஐத் தொகுத்து, «1+\\omega^2=-\\omega» எனப் பிரதியிடுக.",
            r"\begin{aligned}1-\omega+\omega^2&=(1+\omega^2)-\omega\\&=-\omega-\omega=-2\omega\end{aligned}",
            replace=2)],
        2: [_note(
            "Rearrange the second bracket to group «1+\\omega», then substitute «1+\\omega=-\\omega^2».",
            "இரண்டாம் அடைப்புக்குறியில் «1+\\omega»-ஐத் தொகுத்து, «1+\\omega=-\\omega^2» எனப் பிரதியிடுக.",
            r"\begin{aligned}1+\omega-\omega^2&=(1+\omega)-\omega^2\\&=-\omega^2-\omega^2=-2\omega^2\end{aligned}",
            replace=1)],
        3: [_note(
            "Substitute both simplified bases into LHS, evaluate «\\omega^6=(\\omega^3)^2=1» and «\\omega^{12}=(\\omega^3)^4=1» explicitly, and simplify to RHS.",
            "சுருக்கிய இரு அடிகளையும் இடப்பக்கத்தில் (LHS) பிரதியிட்டு, «\\omega^6=(\\omega^3)^2=1» மற்றும் «\\omega^{12}=(\\omega^3)^4=1» ஆகியவற்றை வெளிப்படையாகக் கணக்கிட்டு வலப்பக்கத்தைப் பெறுக.",
            r"\omega^6=(\omega^3)^2=1^2=1",
            r"\omega^{12}=(\omega^3)^4=1^4=1",
            r"\begin{aligned}\text{LHS}&=(-\omega-\omega)^6+(-\omega^2-\omega^2)^6\\&=(-2\omega)^6+(-2\omega^2)^6\\&=64(\omega^6+\omega^{12})\\&=64(1+1)=128=\text{RHS}\end{aligned}",
            replace=2)],
    })

    # --- Q8(ii) ---
    replace_route('8-ii', {
        1: [_note(
            "Reduce the first four powers of «\\omega» using «\\omega^3=1». Because squaring sends «\\omega\\mapsto\\omega^2» and «\\omega^2\\mapsto\\omega^4=\\omega», the factors alternate between «(1+\\omega)» and «(1+\\omega^2)».",
            "«\\omega^3=1» கொண்டு «\\omega»-ன் முதல் நான்கு அடுக்குகளையும் சுருக்குக. வர்க்கப்படுத்தும்போது «\\omega\\mapsto\\omega^2» மற்றும் «\\omega^2\\mapsto\\omega^4=\\omega» ஆவதால் காரணிகள் «(1+\\omega)», «(1+\\omega^2)» என மாறி மாறி அமைகின்றன.",
            r"\omega^1=\omega,\qquad \omega^2=\omega^2",
            r"\omega^4=\omega^3\cdot\omega=\omega,\qquad \omega^8=(\omega^3)^2\omega^2=\omega^2",
            replace=1)],
        2: [_note(
            "Count the factors carefully: the exponents run through «2^0, 2^1, 2^2, \\ldots, 2^{11}», giving 12 factors (not 11), which form exactly 6 alternating pairs of «(1+\\omega)(1+\\omega^2)».",
            "காரணிகளைக் கவனமாக எண்ணுக: அடுக்குகள் «2^0, 2^1, 2^2, \\ldots, 2^{11}» எனச் செல்வதால் 12 காரணிகள் (11 அல்ல) உள்ளன; இவை «(1+\\omega)(1+\\omega^2)» என்ற 6 மாறி மாறி வரும் சோடிகளை உருவாக்குகின்றன.",
            r"11-0+1=12=6\times 2",
            r"\text{LHS}=\bigl[(1+\omega)(1+\omega^2)\bigr]^6",
            replace=1)],
        3: [_note(
            "Expand one pair explicitly and apply «1+\\omega+\\omega^2=0» and «\\omega^3=1» to obtain RHS.",
            "ஒரு சோடியை வெளிப்படையாக விரித்து «1+\\omega+\\omega^2=0» மற்றும் «\\omega^3=1» ஆகியவற்றைப் பிரதியிட்டு வலப்பக்கத்தைப் பெறுக.",
            r"\begin{aligned}\text{LHS}&=\bigl[(1+\omega)(1+\omega^2)\bigr]^6\\&=\bigl[1+\omega^2+\omega+\omega^3\bigr]^6\\&=\bigl[(1+\omega+\omega^2)+\omega^3\bigr]^6\\&=[0+1]^6=1=\text{RHS}\end{aligned}",
            replace=1)],
    })

    # --- Q9(i)–(iii) ---
    for part, phi_tex, num_tex, den, final_ang in (
        ('i', r'\frac{\pi}{3}', r'-3\pi+4\pi', '12', r'\frac{\pi}{12}'),
        ('ii', r'\frac{2\pi}{3}', r'-3\pi+8\pi', '12', r'\frac{5\pi}{12}'),
        ('iii', r'\frac{3\pi}{2}', r'-\pi+6\pi', '4', r'\frac{5\pi}{4}'),
    ):
        extra_note = (
            "The angle «\\dfrac{5\\pi}{4}» is valid; «\\dfrac{5\\pi}{4}» and «-\\dfrac{3\\pi}{4}» represent the same direction, and the modulus stays «2\\sqrt{2}».",
            "«\\dfrac{5\\pi}{4}» என்ற கோணம் சரியானது; «\\dfrac{5\\pi}{4}» மற்றும் «-\\dfrac{3\\pi}{4}» ஆகியவை ஒரே திசையைக் குறிக்கின்றன; மேலும் மட்டு «2\\sqrt{2}» மாறாது.",
        ) if part == 'iii' else (
            "The modulus «2\\sqrt{2}» is unchanged by rotation about the origin.",
            "ஆதியைப் பொறுத்த சுழற்சியில் மட்டு «2\\sqrt{2}» மாறாது.",
        )
        replace_route('9-' + part, {
            1: [_note(
                f"From the common exponential form above, «z=2\\sqrt{{2}}\\,e^{{-i\\pi/4}}». For an anticlockwise rotation through «\\phi={phi_tex}», multiply by «e^{{i\\phi}}».",
                f"மேலுள்ள பொதுவான அடுக்குக்குறி வடிவிலிருந்து «z=2\\sqrt{{2}}\\,e^{{-i\\pi/4}}». «\\phi={phi_tex}» கோணம் கடிகார எதிர்த்திசையில் சுழற்ற «e^{{i\\phi}}»-ஆல் பெருக்குக.",
                rf"z=2\sqrt{{2}}\,e^{{-i\pi/4}},\qquad \phi={phi_tex}",
                replace=1)],
            2: [_note(
                "Multiply the two exponentials, add the exponents, and combine the angles over a common denominator.",
                "இரு அடுக்குக்குறிகளையும் பெருக்கி, அடுக்குகளைக் கூட்டிப் பொதுப் பகுதியுடன் சுருக்குக.",
                rf"z\,e^{{i{phi_tex}}}=2\sqrt{{2}}\,e^{{-i\pi/4}}\cdot e^{{i{phi_tex}}}",
                rf"\begin{{aligned}}z\,e^{{i{phi_tex}}}&=2\sqrt{{2}}\,e^{{i\left(-\frac{{\pi}}{{4}}+{phi_tex}\right)}}\\&=2\sqrt{{2}}\,e^{{i({num_tex})/{den}}}\end{{aligned}}",
                replace=2)],
            3: [_note(
                extra_note[0],
                extra_note[1],
                rf"z\,e^{{i{phi_tex}}}=\boxed{{2\sqrt{{2}}\,e^{{i{final_ang}}}}}",
                replace=1)],
        })
