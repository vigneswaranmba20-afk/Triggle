"""Chapter 2 Complex Numbers: Exercises 2.1 to 2.4 (2025 Tamil Nadu edition)."""
from content import block as b, ch2_item as q, pair as p, textbook_item, textbook_source


EX22 = textbook_source('g12-ch2-ex2-2-2025.json')


def ex22(key, quick, deep, answer, **extra):
    return textbook_item(EX22, key, quick, deep, answer, **extra)


def records():
    return [
        # --- Exercise 2.1 (EN p.54, TA p.60) ---
        q(1, "1", 54, 60,
          [b("Simplify: «i^{1947} + i^{1950}»", "சுருக்குக: «i^{1947} + i^{1950}»")],
          [
              b("Use the remainder of each exponent on division by 4, since «i^4=1».",
                "«i^4=1» என்பதால் ஒவ்வொரு அடுக்கையும் 4-ஆல் வகுக்கும்போது கிடைக்கும் மீதியைப் பயன்படுத்துக.",
                r"\begin{aligned} 1947 &= 4(486) + 3 \implies i^{1947} = i^3 = -i \\ 1950 &= 4(487) + 2 \implies i^{1950} = i^2 = -1 \end{aligned}"),
              b("Add the two simplified values.", "இரு மதிப்புகளையும் கூட்டவும்.",
                r"i^{1947} + i^{1950} = -i + (-1) = -1 - i")
          ],
          [
              b("Powers of the imaginary unit «i» repeat in a cycle of 4: «i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1».",
                "கற்பனை அலகு «i»-ன் அடுக்குகள் 4 என்ற சுழற்சியில் அமையும்: «i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1»."),
              b("Verification: «i^{1947}(1 + i^3) = (-i)(1 - i) = -i + i^2 = -1 - i». Common mistake: forgetting that «i^3 = -i» and writing «+i» instead.",
                "சரிபார்ப்பு: «i^{1947}(1 + i^3) = (-i)(1 - i) = -i + i^2 = -1 - i». பொதுவான தவறு: «i^3 = -i» என்பதை மறந்து «+i» என எழுதுவது.")
          ],
          b("The simplified value is", "சுருக்கிய மதிப்பு", r"-1 - i")),

        q(1, "2", 54, 60,
          [b("Simplify: «i^{1948} - i^{-1869}»", "சுருக்குக: «i^{1948} - i^{-1869}»")],
          [
              b("Write each exponent as a multiple of 4 plus a remainder from 0 to 3.",
                "ஒவ்வொரு அடுக்கையும் 4-ன் ஒரு மடங்குடன் 0 முதல் 3 வரையிலான மீதியைக் கூட்டி எழுதவும்.",
                r"\begin{aligned} 1948 &= 4(487) + 0 \implies i^{1948} = i^0 = 1 \\ -1869 &= 4(-468) + 3 \implies i^{-1869} = i^3 = -i \end{aligned}"),
              b("Subtract the second term from the first.", "முதல் உறுப்பிலிருந்து இரண்டாவது உறுப்பைக் கழிக்கவும்.",
                r"i^{1948} - i^{-1869} = 1 - (-i) = 1 + i")
          ],
          [
              b("For negative exponents, «i^{-n} = \\dfrac{1}{i^n}». Since «1869 = 4(467)+1», we have «i^{-1869} = \\dfrac{1}{i} = \\dfrac{i}{i^2} = -i».",
                "குறை அடுக்கிற்கு «i^{-n} = \\dfrac{1}{i^n}». «1869 = 4(467)+1» என்பதால் «i^{-1869} = \\dfrac{1}{i} = -i»."),
              b("Common mistake: dropping the double minus sign in «1 - (-i)» and writing «1 - i».",
                "பொதுவான தவறு: «1 - (-i)» என்பதில் இரட்டைக் குறைக் குறியைத் தவறவிட்டு «1 - i» என எழுதுவது.")
          ],
          b("The simplified value is", "சுருக்கிய மதிப்பு", r"1 + i")),

        q(1, "3", 54, 60,
          [b("Simplify: «\\sum_{n=1}^{12} i^n»", "சுருக்குக: «\\sum_{n=1}^{12} i^n»")],
          [
              b("Group the 12 consecutive powers into three blocks of 4 consecutive powers.",
                "12 தொடர்ச்சியான அடுக்குகளை 4-ன் மூன்று தொகுதிகளாகப் பிரிக்கவும்.",
                r"\sum_{n=1}^{12} i^n = (i^1+i^2+i^3+i^4) + (i^5+i^6+i^7+i^8) + (i^9+i^{10}+i^{11}+i^{12})"),
              b("Since the sum of any four consecutive powers of «i» is 0, each block vanishes.",
                "«i»-ன் எந்த நான்கு தொடர்ச்சியான அடுக்குகளின் கூடுதலும் 0 ஆகும்.",
                r"= 0 + 0 + 0 = 0")
          ],
          [
              b("Identity: «i^k + i^{k+1} + i^{k+2} + i^{k+3} = i^k(1 + i - 1 - i) = 0» for every integer «k».",
                "முற்றொருமை: எந்த முழு எண் «k»-க்கும் «i^k + i^{k+1} + i^{k+2} + i^{k+3} = 0»."),
              b("Verification: «(i - 1 - i + 1) = 0» repeated 3 times gives «0».",
                "சரிபார்ப்பு: «(i - 1 - i + 1) = 0» என்பது 3 முறை வருவதால் கூடுதல் «0».")
          ],
          b("The sum is", "கூடுதல்", r"0")),

        q(1, "4", 54, 60,
          [b("Simplify: «i^{59} + \\dfrac{1}{i^{59}}»", "சுருக்குக: «i^{59} + \\dfrac{1}{i^{59}}»")],
          [
              b("Reduce «i^{59}» using «59 = 4(14) + 3».", "«59 = 4(14) + 3» எனப் பிரித்து «i^{59}»-ஐக் காண்க.",
                r"i^{59} = i^3 = -i"),
              b("Compute its reciprocal and add.", "அதன் தலைகீழியைக் கண்டு கூட்டவும்.",
                r"i^{59} + \frac{1}{i^{59}} = -i + \frac{1}{-i} = -i + i = 0")
          ],
          [
              b("Notice «\\dfrac{1}{-i} = \\dfrac{i}{-i^2} = \\dfrac{i}{1} = i» because «-i \\cdot i = -i^2 = 1».",
                "«-i \\cdot i = -i^2 = 1» என்பதால் «\\dfrac{1}{-i} = i» ஆகும்."),
              b("Common mistake: assuming «\\dfrac{1}{-i} = -i» instead of multiplying numerator and denominator by «i».",
                "பொதுவான தவறு: தொகுதியையும் பகுதியையும் «i»-ஆல் பெருக்காமல் «\\dfrac{1}{-i} = -i» எனத் தவறாக எழுதுவது.")
          ],
          b("The simplified value is", "சுருக்கிய மதிப்பு", r"0")),

        q(1, "5", 54, 60,
          [b("Simplify: «i \\, i^2 \\, i^3 \\cdots i^{2000}»", "சுருக்குக: «i \\, i^2 \\, i^3 \\cdots i^{2000}»")],
          [
              b("Add the exponents using «1 + 2 + \\cdots + n = \\dfrac{n(n+1)}{2}».",
                "அடுக்குகளைக் கூட்டவும்: «1 + 2 + \\cdots + n = \\dfrac{n(n+1)}{2}».",
                r"i^{1+2+3+\cdots+2000} = i^{\frac{2000 \times 2001}{2}} = i^{1000 \times 2001}"),
              b("Since «1000 = 4 \\times 250», the exponent is divisible by 4.",
                "«1000 = 4 \\times 250» என்பதால் அடுக்கு 4-ஆல் வகுபடும்.",
                r"i^{4(250 \times 2001)} = (i^4)^{500250} = 1")
          ],
          [
              b("When multiplying powers with the same base «i», we add exponents. Because 1000 is a multiple of 4, we do not even need to multiply «1000 \\times 2001».",
                "ஒரே அடிமானம் «i» கொண்ட அடுக்குகளைப் பெருக்கும்போது அடுக்குகளைக் கூட்ட வேண்டும். 1000 என்பது 4-ன் மடங்காதலால் பெருக்கல் மதிப்பைக் காண வேண்டியதில்லை."),
              b("Verification: «2001000 = 4 \\times 500250 + 0», so remainder is 0 and «i^0 = 1».",
                "சரிபார்ப்பு: «2001000 = 4 \\times 500250 + 0», மீதி 0 என்பதால் «i^0 = 1».")
          ],
          b("The product is", "பெருக்கற்பலன்", r"1")),

        q(1, "6", 54, 60,
          [b("Simplify: «\\sum_{n=1}^{10} i^{n+50}»", "சுருக்குக: «\\sum_{n=1}^{10} i^{n+50}»")],
          [
              b("Factor out «i^{50}» and group the first 8 terms into two blocks of 4.",
                "«i^{50}»-ஐப் பொதுவாக எடுத்து, முதல் 8 உறுப்புகளை 4-ன் இரு தொகுதிகளாகப் பிரிக்கவும்.",
                r"\sum_{n=1}^{10} i^{n+50} = i^{50}\left(\sum_{n=1}^{8} i^n + i^9 + i^{10}\right)"),
              b("Use «i^{50} = i^2 = -1», «\\sum_{n=1}^{8} i^n = 0», «i^9 = i», and «i^{10} = -1».",
                "«i^{50} = -1», «\\sum_{n=1}^{8} i^n = 0», «i^9 = i», «i^{10} = -1» எனப் பிரதியிடவும்.",
                r"= (-1)(0 + i - 1) = 1 - i")
          ],
          [
              b("Any 8 consecutive powers of «i» sum to 0, leaving only the last two terms «i^{59} + i^{60} = -i + 1 = 1 - i».",
                "எந்த 8 தொடர்ச்சியான அடுக்குகளின் கூடுதலும் 0 ஆகும்; எனவே இறுதி இரு உறுப்புகள் «i^{59} + i^{60} = -i + 1 = 1 - i» மட்டுமே எஞ்சும்."),
              b("Common mistake: forgetting to multiply the remaining terms by «i^{50} = -1».",
                "பொதுவான தவறு: எஞ்சிய உறுப்புகளை «i^{50} = -1»-ஆல் பெருக்க மறப்பது.")
          ],
          b("The sum is", "கூடுதல்", r"1 - i")),

        # --- Exercise 2.2 (EN p.58, TA p.64) ---
        ex22("1-i",
          [
              b("Add real parts together and imaginary parts together.", "மெய்ப்பகுதிகளையும் கற்பனைப் பகுதிகளையும் தனித்தனியே கூட்டவும்.",
                r"z + w = (5 - 2i) + (-1 + 3i) = (5 - 1) + (-2 + 3)i = 4 + i")
          ],
          [
              b("Complex addition works component-wise just like 2D vectors: «(a+ib)+(c+id) = (a+c)+i(b+d)».",
                "கலப்பெண் கூட்டல் 2D வெக்டர்களைப் போலவே உறுப்பு வாரியாக அமையும்: «(a+ib)+(c+id) = (a+c)+i(b+d)»."),
              b("Verification: real part «5 + (-1) = 4», imaginary part «-2 + 3 = 1».",
                "சரிபார்ப்பு: மெய்ப்பகுதி «5 + (-1) = 4», கற்பனைப் பகுதி «-2 + 3 = 1».")
          ],
          b("The value is", "மதிப்பு", r"4 + i")),

        ex22("1-ii",
          [
              b("First compute «iw», then subtract from «z».", "முதலில் «iw» மதிப்பைக் கண்டு, பின் «z»-லிருந்து கழிக்கவும்.",
                r"\begin{aligned} iw &= i(-1 + 3i) = -i + 3i^2 = -3 - i \\ z - iw &= (5 - 2i) - (-3 - i) = (5 + 3) + (-2 + 1)i = 8 - i \end{aligned}")
          ],
          [
              b("Remember «i^2 = -1», so multiplying «3i» by «i» gives «-3» (a real number).",
                "«i^2 = -1» என்பதால் «3i»-ஐ «i»-ஆல் பெருக்கினால் «-3» என்ற மெய்யெண் கிடைக்கும்."),
              b("Common mistake: forgetting to distribute the minus sign to both parts of «-3 - i».",
                "பொதுவான தவறு: «-(-3 - i)»-ல் கழித்தல் குறியை இரு உறுப்புகளுக்கும் பகிர்ந்து அளிக்க மறப்பது.")
          ],
          b("The value is", "மதிப்பு", r"8 - i")),

        ex22("1-iii",
          [
              b("Multiply each complex number by its scalar, then add.", "ஒவ்வொரு கலப்பெண்ணையும் அதன் திசையிலியால் பெருக்கிக் கூட்டவும்.",
                r"\begin{aligned} 2z + 3w &= 2(5 - 2i) + 3(-1 + 3i) \\ &= (10 - 4i) + (-3 + 9i) = 7 + 5i \end{aligned}")
          ],
          [
              b("Scalar multiplication scales both the real and imaginary parts equally.",
                "திசையிலிப் பெருக்கல் மெய் மற்றும் கற்பனைப் பகுதிகளை ஒரே அளவில் பெருக்கும்."),
              b("Verification: «10 - 3 = 7» and «-4 + 9 = 5».",
                "சரிபார்ப்பு: «10 - 3 = 7» மற்றும் «-4 + 9 = 5».")
          ],
          b("The value is", "மதிப்பு", r"7 + 5i")),

        ex22("1-iv",
          [
              b("Expand using the distributive law and substitute «i^2 = -1».", "பங்கீட்டு விதியைப் பயன்படுத்தி விரித்து «i^2 = -1» எனப் பிரதியிடவும்.",
                r"\begin{aligned} zw &= (5 - 2i)(-1 + 3i) \\ &= -5 + 15i + 2i - 6i^2 \\ &= -5 + 17i + 6 = 1 + 17i \end{aligned}")
          ],
          [
              b("General formula: «(a+ib)(c+id) = (ac - bd) + i(ad + bc)».",
                "பொதுச் சூத்திரம்: «(a+ib)(c+id) = (ac - bd) + i(ad + bc)»."),
              b("Verification: «ac - bd = (5)(-1) - (-2)(3) = -5 + 6 = 1», «ad + bc = 15 + 2 = 17».",
                "சரிபார்ப்பு: «ac - bd = -5 + 6 = 1», «ad + bc = 15 + 2 = 17».")
          ],
          b("The value is", "மதிப்பு", r"1 + 17i")),

        ex22("1-v",
          [
              b("Compute each term or use the algebraic identity «z^2 + 2zw + w^2 = (z + w)^2».",
                "ஒவ்வொரு உறுப்பையும் கணக்கிடலாம் அல்லது «z^2 + 2zw + w^2 = (z + w)^2» முற்றொருமையைப் பயன்படுத்தலாம்.",
                r"\begin{aligned} z^2 &= (5-2i)^2 = 25 - 20i - 4 = 21 - 20i \\ 2zw &= 2(1 + 17i) = 2 + 34i \\ w^2 &= (-1+3i)^2 = 1 - 6i - 9 = -8 - 6i \\ z^2 + 2zw + w^2 &= (21+2-8) + (-20+34-6)i = 15 + 8i \end{aligned}")
          ],
          [
              b("Since complex numbers obey the distributive, commutative, and associative laws, «(z+w)^2 = z^2 + 2zw + w^2» holds identically.",
                "கலப்பெண்கள் பங்கீட்டு, பரிமாற்று, சேர்ப்பு விதிகளை நிறைவு செய்வதால் «(z+w)^2 = z^2 + 2zw + w^2» எப்போதும் பொருந்தும்."),
              b("Verification: «(z+w)^2 = (4+i)^2 = 16 + 8i - 1 = 15 + 8i».",
                "சரிபார்ப்பு: «(z+w)^2 = (4+i)^2 = 16 + 8i - 1 = 15 + 8i».")
          ],
          b("The value is", "மதிப்பு", r"15 + 8i")),

        ex22("1-vi",
          [
              b("Substitute «z + w = 4 + i» and square it.", "«z + w = 4 + i» எனப் பிரதியிட்டு வர்க்கப்படுத்தவும்.",
                r"(z + w)^2 = (4 + i)^2 = 16 + 8i + i^2 = 15 + 8i")
          ],
          [
              b("Notice that parts (v) and (vi) give the same result «15 + 8i». This checks the calculation using the binomial identity.",
                "பகுதி (v) மற்றும் (vi) இரண்டிலும் ஒரே விடை «15 + 8i» கிடைக்கிறது. ஈருறுப்பு முற்றொருமையைப் பயன்படுத்திக் கணக்கைச் சரிபார்க்கலாம்."),
              b("Common mistake: writing «(4+i)^2 = 16 + 1 = 17» and omitting the cross term «8i» or using «i^2 = +1».",
                "பொதுவான தவறு: «8i» உறுப்பைத் தவிர்ப்பது அல்லது «i^2 = +1» எனத் தவறாகப் பிரதியிடுவது.")
          ],
          b("The value is", "மதிப்பு", r"15 + 8i")),

        ex22("2-i",
          [
              b("Compute the rectangular coordinates of each point.", "ஒவ்வொரு புள்ளியின் செவ்வக ஆயத்தொலைவுகளையும் காண்க.",
                r"\begin{aligned}z&=2+3i\longleftrightarrow(2,3)\\ iz&=i(2+3i)=-3+2i\\ &\longleftrightarrow(-3,2)\\ z+iz&=(2-3)+(3+2)i\\ &=-1+5i\longleftrightarrow(-1,5)\end{aligned}"),
              b("Plot «A(2, 3)», «B(-3, 2)», and «C(-1, 5)» on the Argand plane (horizontal real axis, vertical imaginary axis).",
                "ஆர்கண்ட் தளத்தில் (கிடைமட்ட மெய் அச்சு, செங்குத்து கற்பனை அச்சு) «A(2, 3)», «B(-3, 2)», «C(-1, 5)» ஆகியவற்றைக் குறிக்கவும்.")
          ],
          [
              b("Multiplying «z» by «i» rotates the vector «OA» by «90^\\circ» counterclockwise to «OB», so «OA \\perp OB» and «|OA| = |OB| = \\sqrt{13}».",
                "«z»-ஐ «i»-ஆல் பெருக்கும்போது «OA» வெக்டர் கடிகார எதிர்த்திசையில் «90^\\circ» சுழன்று «OB» ஆகிறது; எனவே «OA \\perp OB» மற்றும் «|OA| = |OB| = \\sqrt{13}»."),
              b("The points «O, A, C, B» form a square in the Argand plane, and «C = z + iz» is the fourth vertex via vector addition.",
                "ஆர்கண்ட் தளத்தில் «O, A, C, B» ஒரு சதுரத்தை அமைக்கின்றன; வெக்டர் கூட்டல் மூலம் «C = z + iz» நான்காவது முனையாகும்.")
          ],
          b("Argand points", "ஆர்கண்ட் தளப் புள்ளிகள்",
            r"\begin{aligned}z&\longleftrightarrow (2,3)\\ iz&\longleftrightarrow (-3,2)\\ z+iz&\longleftrightarrow (-1,5)\end{aligned}"),
          figure={
              "src": "argand-z-plus-iz.svg",
              "placement": "quick",
              "alt": p("Argand plane showing O at (0, 0), A at (2, 3), B at (−3, 2) and C at (−1, 5). O, A, C and B form a square.",
                       "ஆர்கண்ட் தளத்தில் O (0, 0), A (2, 3), B (−3, 2), C (−1, 5) ஆகிய புள்ளிகள் உள்ளன. O, A, C, B ஒரு சதுரத்தை அமைக்கின்றன."),
              "caption": b("The real axis is horizontal. The imaginary axis is vertical. The dashed sides meet at C.",
                           "மெய் அச்சு கிடைமட்டமாகவும் கற்பனை அச்சு செங்குத்தாகவும் உள்ளது. கோடிட்ட பக்கங்கள் C-இல் சந்திக்கின்றன.",
                           r"A:z,\quad B:iz,\quad C:z+iz"),
          }),

        ex22("2-ii",
          [
              b("Compute the rectangular coordinates of each point.", "ஒவ்வொரு புள்ளியின் செவ்வக ஆயத்தொலைவுகளையும் காண்க.",
                r"\begin{aligned}z&=2+3i\longleftrightarrow(2,3)\\ -iz&=-i(2+3i)=3-2i\\ &\longleftrightarrow(3,-2)\\ z-iz&=(2+3)+(3-2)i\\ &=5+i\longleftrightarrow(5,1)\end{aligned}"),
              b("Plot «A(2, 3)», «D(3, -2)», and «E(5, 1)» on the Argand plane.",
                "ஆர்கண்ட் தளத்தில் «A(2, 3)», «D(3, -2)», மற்றும் «E(5, 1)» ஆகியவற்றைக் குறிக்கவும்.")
          ],
          [
              b("Multiplying «z» by «-i» rotates the vector «OA» by «90^\\circ» clockwise to «OD».",
                "«z»-ஐ «-i»-ஆல் பெருக்கும்போது «OA» வெக்டர் கடிகாரத் திசையில் «90^\\circ» சுழன்று «OD» ஆகிறது."),
              b("Again «O, A, E, D» form a square of side «\\sqrt{13}».",
                "இங்கும் «O, A, E, D» என்பன «\\sqrt{13}» பக்க அளவு கொண்ட சதுரத்தை அமைக்கின்றன.")
          ],
          b("Argand points", "ஆர்கண்ட் தளப் புள்ளிகள்",
            r"\begin{aligned}z&\longleftrightarrow (2,3)\\ -iz&\longleftrightarrow (3,-2)\\ z-iz&\longleftrightarrow (5,1)\end{aligned}"),
          figure={
              "src": "argand-z-minus-iz.svg",
              "placement": "quick",
              "alt": p("Argand plane showing O at (0, 0), A at (2, 3), D at (3, −2) and E at (5, 1). O, A, E and D form a square.",
                       "ஆர்கண்ட் தளத்தில் O (0, 0), A (2, 3), D (3, −2), E (5, 1) ஆகிய புள்ளிகள் உள்ளன. O, A, E, D ஒரு சதுரத்தை அமைக்கின்றன."),
              "caption": b("The real axis is horizontal. The imaginary axis is vertical. The dashed sides meet at E.",
                           "மெய் அச்சு கிடைமட்டமாகவும் கற்பனை அச்சு செங்குத்தாகவும் உள்ளது. கோடிட்ட பக்கங்கள் E-இல் சந்திக்கின்றன.",
                           r"A:z,\quad D:-iz,\quad E:z-iz"),
          }),

        ex22("3",
          [
              b("Since «x» and «y» are real, group the real and imaginary parts of each expression.", "«x», «y» ஆகியவை மெய்யெண்கள் எனக் கொண்டு, இரு கோவைகளிலும் மெய்ப்பகுதியையும் கற்பனைப் பகுதியையும் தனித்தனியே பிரிக்கவும்.",
                r"\begin{aligned} z_1 &= (3x - 2y + 5) + i(-x + y + 2) \\ z_2 &= (2x - y + 3) + i(2y + 2) \end{aligned}"),
              b("Equate corresponding real and imaginary parts and solve the linear system.",
                "மெய் மற்றும் கற்பனைப் பகுதிகளைச் சமப்படுத்தி நேரிய சமன்பாட்டுத் தொகுப்பைத் தீர்க்கவும்.",
                r"\begin{aligned} 3x - 2y + 5 = 2x - y + 3 &\implies x - y = -2 \\ -x + y + 2 = 2y + 2 &\implies -x - y = 0 \implies y = -x \end{aligned}"),
              b("Substitute «y = -x» into «x - y = -2».", "«y = -x» என்பதை «x - y = -2»-ல் பிரதியிடவும்.",
                r"2x = -2 \implies x = -1,\quad y = 1")
          ],
          [
              b("Two complex numbers are equal if and only if their real parts are equal AND their imaginary parts are equal (because «1» and «i» are linearly independent over «\\mathbb{R}»).",
                "இரு கலப்பெண்கள் சமமாக இருக்க அவற்றின் மெய்ப்பகுதிகள் சமமாகவும் கற்பனைப் பகுதிகள் சமமாகவும் இருக்க வேண்டும்."),
              b("Verification: at «x=-1, y=1», «z_1 = ( -3-2+5) + i(1+1+2) = 4i» and «z_2 = (-2-1+3) + i(2+2) = 4i».",
                "சரிபார்ப்பு: «x=-1, y=1» எனில் «z_1 = 4i» மற்றும் «z_2 = 4i».")
          ],
          b("The real values are", "மெய் மதிப்புகள்", r"x = -1,\quad y = 1")),

        # --- Exercise 2.3 (EN p.60, TA p.66) ---
        q(3, "1-i", 60, 66,
          [b("If «z_1 = 1 - 3i», «z_2 = -4i», and «z_3 = 5», show that «(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3)».",
             "«z_1 = 1 - 3i», «z_2 = -4i», மற்றும் «z_3 = 5» எனில் «(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3)» என நிறுவுக.")],
          [
              b("Evaluate the left-hand side (LHS) and right-hand side (RHS) separately.",
                "இடப்பக்கம் (LHS) மற்றும் வலப்பக்கம் (RHS) ஆகியவற்றைத் தனித்தனியே கணக்கிடுக.",
                r"\begin{aligned} \text{LHS} &= \bigl((1 - 3i) + (-4i)\bigr) + 5 = (1 - 7i) + 5 = 6 - 7i \\ \text{RHS} &= (1 - 3i) + (-4i + 5) = (1 - 3i) + (5 - 4i) = 6 - 7i \end{aligned}"),
              b("Since «\\text{LHS} = \\text{RHS} = 6 - 7i», the associative property of addition holds.",
                "«\\text{LHS} = \\text{RHS} = 6 - 7i» என்பதால் கூட்டலின் சேர்ப்புப் பண்பு நிறுவப்பட்டது.")
          ],
          [
              b("Associativity lets us regroup the same terms in the same order. Both groupings give the same sum.",
                "உறுப்புகளின் வரிசையைப் பேணியபடி அவற்றை வேறு விதமாகத் தொகுத்தாலும் கூடுதல் மாறாது. இதுவே கூட்டலின் சேர்ப்புப் பண்பு."),
              b("Verification: both sides have real part «1 + 0 + 5 = 6» and imaginary part «-3 - 4 + 0 = -7».",
                "சரிபார்ப்பு: இரு பக்கங்களிலும் மெய்ப்பகுதி «6», கற்பனைப் பகுதி «-7».")
          ],
          b("Verified: both sides equal «6 - 7i»", "நிறுவப்பட்டது: இரு பக்கங்களும் «6 - 7i»-க்குச் சமம்", r"(z_1+z_2)+z_3 = z_1+(z_2+z_3) = 6 - 7i")),

        q(3, "1-ii", 60, 66,
          [b("If «z_1 = 1 - 3i», «z_2 = -4i», and «z_3 = 5», show that «(z_1 z_2) z_3 = z_1 (z_2 z_3)».",
             "«z_1 = 1 - 3i», «z_2 = -4i», மற்றும் «z_3 = 5» எனில் «(z_1 z_2) z_3 = z_1 (z_2 z_3)» என நிறுவுக.")],
          [
              b("Evaluate LHS and RHS separately.", "இடப்பக்கம் மற்றும் வலப்பக்கத்தைத் தனித்தனியே கணக்கிடுக.",
                r"\begin{aligned} z_1 z_2 &= (1 - 3i)(-4i) = -4i + 12i^2 = -12 - 4i \\ (z_1 z_2) z_3 &= (-12 - 4i)(5) = -60 - 20i \end{aligned}"),
              b("Now compute RHS.", "இப்போது வலப்பக்கத்தைக் கணக்கிடுக.",
                r"\begin{aligned} z_2 z_3 &= (-4i)(5) = -20i \\ z_1(z_2 z_3) &= (1 - 3i)(-20i) = -20i + 60i^2 = -60 - 20i \end{aligned}")
          ],
          [
              b("This verifies the associative property of complex multiplication.",
                "இது கலப்பெண் பெருக்கலின் சேர்ப்புப் பண்பை உறுதிப்படுத்துகிறது."),
              b("Common mistake: sign error in «(-3i)(-4i) = +12i^2 = -12».",
                "பொதுவான தவறு: «(-3i)(-4i) = +12i^2 = -12» என்பதில் குறித் தவறு செய்வது.")
          ],
          b("Verified: both sides equal «-60 - 20i»", "நிறுவப்பட்டது: இரு பக்கங்களும் «-60 - 20i»-க்குச் சமம்", r"(z_1 z_2)z_3 = z_1(z_2 z_3) = -60 - 20i")),

        q(3, "2-i", 60, 66,
          [b("If «z_1 = 3», «z_2 = -7i», and «z_3 = 5 + 4i», show that «z_1(z_2 + z_3) = z_1 z_2 + z_1 z_3».",
             "«z_1 = 3», «z_2 = -7i», மற்றும் «z_3 = 5 + 4i» எனில் «z_1(z_2 + z_3) = z_1 z_2 + z_1 z_3» என நிறுவுக.")],
          [
              b("Compute LHS and RHS.", "இடப்பக்கம் மற்றும் வலப்பக்கத்தைக் கணக்கிடுக.",
                r"\begin{aligned} \text{LHS} &= 3\bigl(-7i + (5 + 4i)\bigr) = 3(5 - 3i) = 15 - 9i \\ \text{RHS} &= 3(-7i) + 3(5 + 4i) = -21i + 15 + 12i = 15 - 9i \end{aligned}")
          ],
          [
              b("This checks the left distributive property for the three given numbers.",
                "கொடுக்கப்பட்ட மூன்று எண்களுக்கும் இடது பங்கீட்டுப் பண்பு பொருந்துவதை இக்கணக்கீடு சரிபார்க்கிறது."),
              b("Verification: both sides simplify to «15 - 9i».",
                "சரிபார்ப்பு: இரு பக்கங்களும் «15 - 9i» எனச் சுருங்குகின்றன.")
          ],
          b("Verified: both sides equal «15 - 9i»", "நிறுவப்பட்டது: இரு பக்கங்களும் «15 - 9i»-க்குச் சமம்", r"z_1(z_2+z_3) = z_1 z_2 + z_1 z_3 = 15 - 9i")),

        q(3, "2-ii", 60, 66,
          [b("If «z_1 = 3», «z_2 = -7i», and «z_3 = 5 + 4i», show that «(z_1 + z_2)z_3 = z_1 z_3 + z_2 z_3».",
             "«z_1 = 3», «z_2 = -7i», மற்றும் «z_3 = 5 + 4i» எனில் «(z_1 + z_2)z_3 = z_1 z_3 + z_2 z_3» என நிறுவுக.")],
          [
              b("Compute LHS.", "இடப்பக்கத்தைக் கணக்கிடுக.",
                r"\begin{aligned} \text{LHS} &= (3 - 7i)(5 + 4i) \\ &= 15 + 12i - 35i - 28i^2 = (15 + 28) - 23i = 43 - 23i \end{aligned}"),
              b("Compute RHS.", "வலப்பக்கத்தைக் கணக்கிடுக.",
                r"\begin{aligned} \text{RHS} &= 3(5 + 4i) + (-7i)(5 + 4i) \\ &= (15 + 12i) + (-35i + 28) = 43 - 23i \end{aligned}")
          ],
          [
              b("This checks the right distributive property for the three given numbers.",
                "கொடுக்கப்பட்ட மூன்று எண்களுக்கும் வலது பங்கீட்டுப் பண்பு பொருந்துவதை இக்கணக்கீடு சரிபார்க்கிறது."),
              b("Verification: «15 + 28 = 43» and «12 - 35 = -23» on both sides.",
                "சரிபார்ப்பு: இரு பக்கங்களிலும் «15 + 28 = 43» மற்றும் «12 - 35 = -23».")
          ],
          b("Verified: both sides equal «43 - 23i»", "நிறுவப்பட்டது: இரு பக்கங்களும் «43 - 23i»-க்குச் சமம்", r"(z_1+z_2)z_3 = z_1 z_3 + z_2 z_3 = 43 - 23i")),

        q(3, "3", 60, 66,
          [b("If «z_1 = 2 + 5i», «z_2 = -3 - 4i», and «z_3 = 1 + i», find the additive and multiplicative inverse of «z_1, z_2,» and «z_3».",
             "«z_1 = 2 + 5i», «z_2 = -3 - 4i», மற்றும் «z_3 = 1 + i» எனில் «z_1, z_2,» மற்றும் «z_3» ஆகியவற்றின் கூட்டல் மற்றும் பெருக்கல் நேர்மாறுகளைக் காண்க.")],
          [
              b("The additive inverse of «z» is «-z», and for «z = x + iy \\neq 0» the multiplicative inverse is «z^{-1} = \\dfrac{x - iy}{x^2 + y^2}».",
                "«z»-ன் கூட்டல் நேர்மாறு «-z»; மேலும் «z = x + iy \\neq 0»-ன் பெருக்கல் நேர்மாறு «z^{-1} = \\dfrac{x - iy}{x^2 + y^2}» ஆகும்.",
                r"\begin{aligned}-z_1&=-2-5i\\z_1^{-1}&=\frac{2-5i}{2^2+5^2}=\frac{1}{29}(2-5i)\end{aligned}",
                r"\begin{aligned}-z_2&=3+4i\\z_2^{-1}&=\frac{-3+4i}{(-3)^2+(-4)^2}=\frac{1}{25}(-3+4i)\end{aligned}",
                r"\begin{aligned}-z_3&=-1-i\\z_3^{-1}&=\frac{1-i}{1^2+1^2}=\frac12(1-i)\end{aligned}")
          ],
          [
              b("Verification: «z_1 + (-z_1) = 0» and «z_1 \\cdot z_1^{-1} = \\dfrac{(2+5i)(2-5i)}{29} = \\dfrac{4+25}{29} = 1».",
                "சரிபார்ப்பு: «z_1 + (-z_1) = 0» மற்றும் «z_1 \\cdot z_1^{-1} = \\dfrac{4+25}{29} = 1»."),
              b("Common mistake: using «x^2 - y^2» instead of «x^2 + y^2» in the denominator, or forgetting to negate the imaginary part.",
                "பொதுவான தவறு: பகுதியில் «x^2 + y^2»-க்குப் பதிலாக «x^2 - y^2» என எழுதுவது அல்லது கற்பனைப் பகுதியின் குறியை மாற்ற மறப்பது.")
          ],
          b("Additive and multiplicative inverses", "கூட்டல் மற்றும் பெருக்கல் நேர்மாறுகள்",
            r"-z_1=-2-5i,\quad z_1^{-1}=\frac{1}{29}(2-5i)",
            r"-z_2=3+4i,\quad z_2^{-1}=\frac{1}{25}(-3+4i)",
            r"-z_3=-1-i,\quad z_3^{-1}=\frac{1}{2}(1-i)")),

        # --- Exercise 2.4 (EN p.65, TA p.71) ---
        q(4, "1-i", 65, 71,
          [b("Write in the rectangular form: «\\overline{(5 + 9i) + (2 - 4i)}»",
             "செவ்வக வடிவில் எழுதுக: «\\overline{(5 + 9i) + (2 - 4i)}»")],
          [
              b("First add inside the conjugate bar, then take the conjugate.",
                "முதலில் கூட்டலைச் செய்து, பின்னர் இணைக் கலப்பெண்ணைக் காண்க.",
                r"\overline{(5 + 9i) + (2 - 4i)} = \overline{7 + 5i} = 7 - 5i")
          ],
          [
              b("Alternatively, «\\overline{z_1 + z_2} = \\overline{z_1} + \\overline{z_2} = (5-9i) + (2+4i) = 7 - 5i».",
                "மாற்றாக, «\\overline{z_1 + z_2} = \\overline{z_1} + \\overline{z_2} = (5-9i) + (2+4i) = 7 - 5i»."),
              b("Common mistake: changing the sign of the real part «7» as well.",
                "பொதுவான தவறு: மெய்ப்பகுதி «7»-ன் குறியையும் மாற்றுவது.")
          ],
          b("Rectangular form", "செவ்வக வடிவம்", r"7 - 5i")),

        q(4, "1-ii", 65, 71,
          [b("Write in the rectangular form: «\\dfrac{10 - 5i}{6 + 2i}»",
             "செவ்வக வடிவில் எழுதுக: «\\dfrac{10 - 5i}{6 + 2i}»")],
          [
              b("Multiply numerator and denominator by the conjugate of the denominator, «6 - 2i».",
                "தொகுதி மற்றும் பகுதியைப் பகுதியின் இணைக் கலப்பெண் «6 - 2i»-ஆல் பெருக்கவும்.",
                r"\frac{10 - 5i}{6 + 2i} = \frac{(10 - 5i)(6 - 2i)}{(6 + 2i)(6 - 2i)} = \frac{60 - 20i - 30i + 10i^2}{36 + 4} = \frac{50 - 50i}{40} = \frac{5}{4}(1 - i)")
          ],
          [
              b("For a nonzero denominator «a+ib», its product with its conjugate is «a^2 + b^2 > 0». Here that product is «6^2+2^2=40».",
                "பூச்சியமற்ற பகுதி «a+ib»-ஐ அதன் இணைக் கலப்பெண்ணால் பெருக்கினால் «a^2 + b^2 > 0». இங்கு அப்பெருக்கற்பலன் «6^2+2^2=40»."),
              b("Verification: «(6+2i)\\cdot\\frac{5}{4}(1-i) = \\frac{5}{4}(6 - 6i + 2i + 2) = \\frac{5}{4}(8 - 4i) = 10 - 5i».",
                "சரிபார்ப்பு: «(6+2i)\\cdot\\frac{5}{4}(1-i) = 10 - 5i».")
          ],
          b("Rectangular form", "செவ்வக வடிவம்", r"\frac{5}{4}(1 - i)")),

        q(4, "1-iii", 65, 71,
          [b("Write in the rectangular form: «\\overline{3i} + \\dfrac{1}{2 - i}»",
             "செவ்வக வடிவில் எழுதுக: «\\overline{3i} + \\dfrac{1}{2 - i}»")],
          [
              b("Take «\\overline{3i} = -3i» and rationalize «\\dfrac{1}{2-i}» using «2+i».",
                "«\\overline{3i} = -3i» எனக் கொண்டு, «\\dfrac{1}{2-i}»-ன் தொகுதியையும் பகுதியையும் «2+i»-ஆல் பெருக்கவும்.",
                r"\overline{3i} + \frac{1}{2 - i} = -3i + \frac{2 + i}{2^2 + 1^2} = -3i + \frac{2}{5} + \frac{i}{5} = \frac{2}{5} - \frac{14i}{5}")
          ],
          [
              b("Since «3i = 0 + 3i», its conjugate is «0 - 3i = -3i».",
                "«3i = 0 + 3i» என்பதால் அதன் இணைக் கலப்பெண் «-3i» ஆகும்."),
              b("Verification: «-3 + \\dfrac{1}{5} = \\dfrac{-14}{5}».",
                "சரிபார்ப்பு: «-3 + \\dfrac{1}{5} = \\dfrac{-14}{5}».")
          ],
          b("Rectangular form", "செவ்வக வடிவம்", r"\frac{2}{5} - \frac{14i}{5}")),

        q(4, "2-i", 65, 71,
          [b("If «z = x + iy», find «\\operatorname{Re}\\left(\\dfrac{1}{z}\\right)» in rectangular form.",
             "«z = x + iy» எனில், «\\operatorname{Re}\\left(\\dfrac{1}{z}\\right)»-ன் செவ்வக வடிவினைக் காண்க.")],
          [
              b("Write «\\dfrac{1}{z}» in rectangular form (assuming «z \\neq 0»).",
                "«z \\neq 0» எனக் கொண்டு «\\dfrac{1}{z}»-ஐச் செவ்வக வடிவில் எழுதுக.",
                r"\frac{1}{z} = \frac{1}{x + iy} = \frac{x - iy}{x^2 + y^2} = \frac{x}{x^2 + y^2} - i\frac{y}{x^2 + y^2}"),
              b("Read off the real part.", "மெய்ப்பகுதியைத் தனியே எடுக்கவும்.",
                r"\operatorname{Re}\left(\frac{1}{z}\right) = \frac{x}{x^2 + y^2}")
          ],
          [
              b("The two expressions can have different domains. At «z=3i», «\\operatorname{Re}(1/z)=0» but «1/\\operatorname{Re}(z)» is undefined.",
                "இரு கோவைகளின் வரையறைப் பகுதிகள் வேறுபடலாம். «z=3i» எனில் «\\operatorname{Re}(1/z)=0»; ஆனால் «1/\\operatorname{Re}(z)» வரையறுக்கப்படவில்லை."),
              b("Common mistake: writing «\\dfrac{1}{x}» without rationalizing.",
                "பொதுவான தவறு: பகுதியை மெய்யாக்காமல் «\\dfrac{1}{x}» என எழுதுவது.")
          ],
          b("The real part for «z \\neq 0» is", "«z \\neq 0» எனில் மெய்ப்பகுதி", r"\frac{x}{x^2 + y^2}")),

        q(4, "2-ii", 65, 71,
          [b("If «z = x + iy», find «\\operatorname{Re}(i\\bar{z})» in rectangular form.",
             "«z = x + iy» எனில், «\\operatorname{Re}(i\\bar{z})»-ன் செவ்வக வடிவினைக் காண்க.")],
          [
              b("Substitute «\\bar{z} = x - iy» and multiply by «i».",
                "«\\bar{z} = x - iy» எனப் பிரதியிட்டு «i»-ஆல் பெருக்கவும்.",
                r"i\bar{z} = i(x - iy) = ix - i^2 y = y + ix"),
              b("Take the real part.", "மெய்ப்பகுதியை எடுக்கவும்.",
                r"\operatorname{Re}(i\bar{z}) = y")
          ],
          [
              b(r"Multiplication by «i» sends «a+ib» to «-b+ia». The input here is the conjugate, so «a=x» and «b=-y». Its product with «i» has real part «y».",
                r"«i»-ஆல் பெருக்கும்போது «a+ib» என்பது «-b+ia» ஆகிறது. இங்கு உள்ளீடு இணைக் கலப்பெண் என்பதால் «a=x» மற்றும் «b=-y». அதை «i»-ஆல் பெருக்கினால் மெய்ப்பகுதி «y»."),
              b("Verification: for «z = 3 + 4i», «\\bar{z} = 3 - 4i», «i\\bar{z} = 4 + 3i», so «\\operatorname{Re}(i\\bar{z}) = 4 = y».",
                "சரிபார்ப்பு: «z = 3 + 4i» எனில் «i\\bar{z} = 4 + 3i», எனவே «\\operatorname{Re}(i\\bar{z}) = 4 = y».")
          ],
          b("The real part is", "மெய்ப்பகுதி", r"y")),

        q(4, "2-iii", 65, 71,
          [b("If «z = x + iy», find «\\operatorname{Im}(3z + 4\\bar{z} - 4i)» in rectangular form.",
             "«z = x + iy» எனில், «\\operatorname{Im}(3z + 4\\bar{z} - 4i)»-ன் செவ்வக வடிவினைக் காண்க.")],
          [
              b("Substitute «z = x + iy» and «\\bar{z} = x - iy».",
                "«z = x + iy» மற்றும் «\\bar{z} = x - iy» எனப் பிரதியிடவும்.",
                r"3z + 4\bar{z} - 4i = 3(x + iy) + 4(x - iy) - 4i = 7x + i(-y - 4)"),
              b("Extract the imaginary part (without «i»).", "«i» இல்லாமல் கற்பனைப் பகுதியை மட்டும் எழுதவும்.",
                r"\operatorname{Im}(3z + 4\bar{z} - 4i) = -y - 4")
          ],
          [
              b("Remember «\\operatorname{Im}(a + ib) = b» is always a real number—never include «i» in «\\operatorname{Im}(\\cdot)».",
                "«\\operatorname{Im}(a + ib) = b» என்பது எப்போதும் ஒரு மெய்யெண்; இதில் «i»-ஐச் சேர்க்கக் கூடாது."),
              b("Common mistake: writing «(-y-4)i» instead of «-y-4».",
                "பொதுவான தவறு: «-y-4» என்பதற்குப் பதிலாக «(-y-4)i» என எழுதுவது.")
          ],
          b("The imaginary part is", "கற்பனைப் பகுதி", r"-y - 4")),

        q(4, "3", 65, 71,
          [b("If «z_1 = 2 - i» and «z_2 = -4 + 3i», find the inverse of «z_1 z_2» and «\\dfrac{z_1}{z_2}».",
             "«z_1 = 2 - i» மற்றும் «z_2 = -4 + 3i» எனில் «z_1 z_2» மற்றும் «\\dfrac{z_1}{z_2}»-ன் நேர்மாறைக் காண்க.")],
          [
              b("First compute «z_1 z_2» and find its multiplicative inverse.",
                "முதலில் «z_1 z_2»-ஐக் கண்டு, அதன் பெருக்கல் நேர்மாறைக் காண்க.",
                r"\begin{aligned} z_1 z_2 &= (2 - i)(-4 + 3i) = -8 + 6i + 4i - 3i^2 = -5 + 10i \\ (z_1 z_2)^{-1} &= \frac{-5 - 10i}{(-5)^2 + 10^2} = \frac{-5 - 10i}{125} = \frac{1}{25}(-1 - 2i) \end{aligned}"),
              b("The inverse of «\\dfrac{z_1}{z_2}» is «\\dfrac{z_2}{z_1}».",
                "«\\dfrac{z_1}{z_2}»-ன் நேர்மாறு «\\dfrac{z_2}{z_1}» ஆகும்.",
                r"\left(\frac{z_1}{z_2}\right)^{-1} = \frac{z_2}{z_1} = \frac{-4 + 3i}{2 - i} = \frac{(-4 + 3i)(2 + i)}{2^2 + 1^2} = \frac{-11 + 2i}{5} = \frac{1}{5}(-11 + 2i)")
          ],
          [
              b("Verification: «(-5 + 10i) \\cdot \\frac{1}{25}(-1 - 2i) = \\frac{1}{25}(5 + 10i - 10i + 20) = 1».",
                "சரிபார்ப்பு: «(-5 + 10i) \\cdot \\frac{1}{25}(-1 - 2i) = 1»."),
              b("Also «\\frac{z_1}{z_2} \\cdot \\frac{z_2}{z_1} = 1».",
                "மேலும் «\\frac{z_1}{z_2} \\cdot \\frac{z_2}{z_1} = 1».")
          ],
          b("The inverses are", "நேர்மாறுகள்", r"\frac{1}{25}(-1 - 2i),\quad \frac{1}{5}(-11 + 2i)")),

        q(4, "4", 65, 71,
          [b("The complex numbers «u, v,» and «w» are related by «\\dfrac{1}{u} = \\dfrac{1}{v} + \\dfrac{1}{w}». If «v = 3 - 4i» and «w = 4 + 3i», find «u» in rectangular form.",
             "கலப்பெண்கள் «u, v,» மற்றும் «w» ஆகியவை «\\dfrac{1}{u} = \\dfrac{1}{v} + \\dfrac{1}{w}» என்றவாறு தொடர்புபடுத்தப்பட்டுள்ளது. «v = 3 - 4i» மற்றும் «w = 4 + 3i» எனில் «u»-ஐ செவ்வக வடிவில் எழுதுக.")],
          [
              b("Compute «\\dfrac{1}{v}» and «\\dfrac{1}{w}» separately.",
                "«\\dfrac{1}{v}» மற்றும் «\\dfrac{1}{w}»-ஐத் தனித்தனியே காண்க.",
                r"\begin{aligned} \frac{1}{v} &= \frac{3 + 4i}{3^2 + (-4)^2} = \frac{3 + 4i}{25}, \qquad \frac{1}{w} = \frac{4 - 3i}{4^2 + 3^2} = \frac{4 - 3i}{25} \\ \frac{1}{u} &= \frac{3 + 4i + 4 - 3i}{25} = \frac{7 + i}{25} \end{aligned}"),
              b("Invert «\\dfrac{1}{u}» and rationalize.", "«\\dfrac{1}{u}»-ஐத் தலைகீழாக்கி மெய்யாக்கவும்.",
                r"u = \frac{25}{7 + i} = \frac{25(7 - i)}{49 + 1} = \frac{25(7 - i)}{50} = \frac{1}{2}(7 - i)")
          ],
          [
              b("Notice both denominators are «25» because «(3, 4, 5)» is a Pythagorean triple!",
                "«(3, 4, 5)» என்பது பிதாகரஸ் மூன்றன் தொகுதி என்பதால் இரு பகுதிகளும் «25» ஆக அமைகின்றன."),
              b("Verification: «u = \\dfrac{vw}{v+w} = \\dfrac{(3-4i)(4+3i)}{7-i} = \\dfrac{24-7i}{7-i} = \\dfrac{(24-7i)(7+i)}{50} = \\dfrac{175-25i}{50} = \\dfrac{1}{2}(7-i)».",
                "சரிபார்ப்பு: «u = \\dfrac{vw}{v+w} = \\dfrac{1}{2}(7 - i)».")
          ],
          b("Rectangular form", "செவ்வக வடிவம்", r"\frac{1}{2}(7 - i)")),

        q(4, "5-i", 65, 71,
          [b("Prove that «z» is real if and only if «z = \\bar{z}».",
             "நிறுவுக: «z» ஒரு மெய் எண் என இருந்தால், இருந்தால் மட்டுமே «z = \\bar{z}».")],
          [
              b("Let «z = x + iy» with «x, y \\in \\mathbb{R}», so «\\bar{z} = x - iy».",
                "«z = x + iy» («x, y \\in \\mathbb{R}») எனில் «\\bar{z} = x - iy» ஆகும்.",
                r"\begin{aligned} z = \bar{z} &\iff x + iy = x - iy \\ &\iff 2iy = 0 \\ &\iff y = 0 \iff z = x \in \mathbb{R} \end{aligned}")
          ],
          [
              b("Geometrically, «\\bar{z}» is the reflection of «z» across the real axis; a point equals its own reflection if and only if it lies on the mirror (the real axis).",
                "வடிவியலாக, «\\bar{z}» என்பது மெய் அச்சைப் பொறுத்த «z»-ன் பிரதிபலிப்பு; ஒரு புள்ளி மெய் அச்சில் இருந்தால் மட்டுமே அதன் பிரதிபலிப்பிற்குச் சமமாக இருக்கும்."),
              b("Notice «\\iff» proves both directions («only if» and «if»).",
                "«\\iff» குறியீடு இரு திசைகளையும் («இருந்தால், இருந்தால் மட்டுமே») நிறுவுகிறது.")
          ],
          b("Proved: «z \\in \\mathbb{R} \\iff z = \\bar{z}»", "நிறுவப்பட்டது: «z \\in \\mathbb{R} \\iff z = \\bar{z}»", r"z \in \mathbb{R} \iff z = \bar{z}")),

        q(4, "5-ii", 65, 71,
          [b("Prove that «\\operatorname{Re}(z) = \\dfrac{z + \\bar{z}}{2}» and «\\operatorname{Im}(z) = \\dfrac{z - \\bar{z}}{2i}».",
             "நிறுவுக: «\\operatorname{Re}(z) = \\dfrac{z + \\bar{z}}{2}» மற்றும் «\\operatorname{Im}(z) = \\dfrac{z - \\bar{z}}{2i}».")],
          [
              b("Let «z = x + iy» and «\\bar{z} = x - iy».", "«z = x + iy» மற்றும் «\\bar{z} = x - iy» என்க.",
                r"\begin{aligned} \frac{z + \bar{z}}{2} &= \frac{(x + iy) + (x - iy)}{2} = \frac{2x}{2} = x = \operatorname{Re}(z) \\ \frac{z - \bar{z}}{2i} &= \frac{(x + iy) - (x - iy)}{2i} = \frac{2iy}{2i} = y = \operatorname{Im}(z) \end{aligned}")
          ],
          [
              b("These identities let us extract real and imaginary parts algebraically without splitting «z» into «x + iy».",
                "இச்சூத்திரங்கள் «z»-ஐ «x + iy» எனப் பிரிக்காமலேயே மெய் மற்றும் கற்பனைப் பகுதிகளைக் காண உதவுகின்றன."),
              b("Common mistake: dividing «z - \\bar{z}» by «2» instead of «2i», which leaves an extra «i».",
                "பொதுவான தவறு: «2i»-க்குப் பதிலாக «2»-ஆல் வகுப்பது.")
          ],
          b("Proved both identities", "இரு பண்புகளும் நிறுவப்பட்டன", r"\operatorname{Re}(z)=\frac{z+\bar{z}}{2},\quad \operatorname{Im}(z)=\frac{z-\bar{z}}{2i}")),

        q(4, "6-i", 65, 71,
          [b("Find the least value of the positive integer «n» for which «(\\sqrt{3} + i)^n» is real.",
             "«(\\sqrt{3} + i)^n» ஆனது «n»-ன் எந்த மீச்சிறு மிகை முழு எண் மதிப்புகளுக்கு மெய் எண்ணாக இருக்கும்?")],
          [
              b("Write «\\sqrt{3} + i» in polar form and apply De Moivre's theorem.",
                "«\\sqrt{3} + i»-ஐத் துருவ வடிவில் எழுதி டி மாய்வரின் தேற்றத்தைப் பயன்படுத்துக.",
                r"\begin{aligned} \sqrt{3} + i &= 2\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right) \\ (\sqrt{3} + i)^n &= 2^n\left(\cos\frac{n\pi}{6} + i\sin\frac{n\pi}{6}\right) \end{aligned}"),
              b("For this to be real, the imaginary part must vanish: «\\sin\\frac{n\\pi}{6} = 0».",
                "இது மெய் எண்ணாக இருக்க «\\sin\\frac{n\\pi}{6} = 0» ஆக வேண்டும்.",
                r"\frac{n\pi}{6} = k\pi \implies n = 6k,\quad k\in\mathbb{Z}"),
              b("Since «n>0», the least allowed integer «k» is 1, giving «n=6».",
                "«n>0» என்பதால் அனுமதிக்கப்படும் மீச்சிறு முழு எண் «k=1». எனவே «n=6».")
          ],
          [
              b("Verification by direct powers: «(\\sqrt{3}+i)^2 = 2+2i\\sqrt{3}», «(\\sqrt{3}+i)^3 = 8i», so «(\\sqrt{3}+i)^6 = (8i)^2 = -64 \\in \\mathbb{R}».",
                "சரிபார்ப்பு: «(\\sqrt{3}+i)^3 = 8i», எனவே «(\\sqrt{3}+i)^6 = (8i)^2 = -64 \\in \\mathbb{R}»."),
              b("Notice at «n=6», the value is negative real («-64»); it is still a real number!",
                "«n=6»-ல் மதிப்பு குறை மெய்யெண் («-64») ஆனாலும் அது ஒரு மெய்யெண்ணே.")
          ],
          b("The least positive integer is", "மீச்சிறு மிகை முழு எண்", r"n = 6")),

        q(4, "6-ii", 65, 71,
          [b("Find the least value of the positive integer «n» for which «(\\sqrt{3} + i)^n» is purely imaginary.",
             "«(\\sqrt{3} + i)^n» ஆனது «n»-ன் எந்த மீச்சிறு மிகை முழு எண் மதிப்புகளுக்கு முழுவதும் கற்பனை எண்ணாக இருக்கும்?")],
          [
              b("From «(\\sqrt{3} + i)^n = 2^n\\left(\\cos\\frac{n\\pi}{6} + i\\sin\\frac{n\\pi}{6}\\right)», set the real part to 0.",
                "«(\\sqrt{3} + i)^n = 2^n\\left(\\cos\\frac{n\\pi}{6} + i\\sin\\frac{n\\pi}{6}\\right)»-ல் மெய்ப்பகுதியை 0 ஆக்குக.",
                r"\begin{aligned}\cos\frac{n\pi}{6} = 0&\implies \frac{n\pi}{6} = (2k+1)\frac{\pi}{2} \\ &\implies n = 3(2k+1),\quad k\in\mathbb{Z}\end{aligned}"),
              b("For «n>0», the least allowed integer «k» is 0, giving «n=3». The modulus «2^n>0» ensures the resulting imaginary number is nonzero.",
                "«n>0» என்பதால் அனுமதிக்கப்படும் மீச்சிறு முழு எண் «k=0». எனவே «n=3». மட்டு «2^n>0» என்பதால் கிடைக்கும் கற்பனை எண் பூச்சியமற்றது.")
          ],
          [
              b("Verification: «(\\sqrt{3}+i)^3 = 3\\sqrt{3} + 9i + 3\\sqrt{3}i^2 + i^3 = 8i», which is purely imaginary.",
                "சரிபார்ப்பு: «(\\sqrt{3}+i)^3 = 8i», இது முழுவதும் கற்பனை எண் ஆகும்."),
              b("Each increase of «n» by 1 rotates the complex number by «30^\\circ»; 3 steps reach «90^\\circ» (imaginary axis), 6 steps reach «180^\\circ» (real axis).",
                "«n»-ஐ 1 அதிகரிக்கும்போது கோணம் «30^\\circ» சுழலும்; 3 படிகளில் «90^\\circ» (கற்பனை அச்சு), 6 படிகளில் «180^\\circ» (மெய் அச்சு).")
          ],
          b("The least positive integer is", "மீச்சிறு மிகை முழு எண்", r"n = 3")),

        q(4, "7-i", 65, 71,
          [b("Show that «(2 + i\\sqrt{3})^{10} - (2 - i\\sqrt{3})^{10}» is purely imaginary.",
             "நிறுவுக: «(2 + i\\sqrt{3})^{10} - (2 - i\\sqrt{3})^{10}» என்பது முழுவதும் கற்பனை.")],
          [
              b("Let «z = (2 + i\\sqrt{3})^{10} - (2 - i\\sqrt{3})^{10}» and take its conjugate using «\\overline{w^n} = (\\overline{w})^n».",
                "«z = (2 + i\\sqrt{3})^{10} - (2 - i\\sqrt{3})^{10}» என்க. «\\overline{w^n} = (\\overline{w})^n» பண்பைப் பயன்படுத்தி «\\bar{z}» காண்க.",
                r"\begin{aligned} \bar{z} &= \overline{(2 + i\sqrt{3})^{10} - (2 - i\sqrt{3})^{10}} \\ &= (\overline{2 + i\sqrt{3}})^{10} - (\overline{2 - i\sqrt{3}})^{10} \\ &= (2 - i\sqrt{3})^{10} - (2 + i\sqrt{3})^{10} = -z \end{aligned}"),
              b("Since «\\bar{z} = -z», «z» is purely imaginary.", "«\\bar{z} = -z» என்பதால் «z» முழுவதும் கற்பனை எண் ஆகும்.")
          ],
          [
              b("Using conjugate properties avoids expanding 10th powers completely!",
                "இணைக் கலப்பெண் பண்புகளைப் பயன்படுத்துவதால் 10-ஆம் அடுக்கை விரிக்க வேண்டிய அவசியம் இல்லை."),
              b("To verify that the imaginary part is nonzero, square the first base and expand its fifth power. The even powers of the imaginary term are real. The odd powers give the stated imaginary part. Subtracting the conjugate doubles it.",
                "கற்பனைப் பகுதி பூச்சியமற்றது என்பதைச் சரிபார்க்க, முதல் அடிமானத்தை வர்க்கப்படுத்தி அதன் ஐந்தாம் அடுக்கை விரிவுபடுத்துக. கற்பனை உறுப்பின் இரட்டைப்படை அடுக்குகள் மெய்ப்பகுதியைத் தரும். ஒற்றைப்படை அடுக்குகள் கீழுள்ள கற்பனைப் பகுதியைத் தரும். இணைக் கலப்பெண்ணைக் கழிக்கும்போது அது இரட்டிப்பாகிறது.",
                r"(2+i\sqrt3)^2=1+4i\sqrt3",
                r"\operatorname{Im}\bigl((1+4i\sqrt3)^5\bigr)=7316\sqrt3",
                r"z=14632i\sqrt3")
          ],
          b("Shown: «\\bar{z} = -z», hence purely imaginary", "நிறுவப்பட்டது: «\\bar{z} = -z», எனவே முழுவதும் கற்பனை", r"\bar{z} = -z")),

        q(4, "7-ii", 65, 71,
          [b("Show that «\\left(\\dfrac{19 - 7i}{9 + i}\\right)^{12} + \\left(\\dfrac{20 - 5i}{7 - 6i}\\right)^{12}» is real.",
             "நிறுவுக: «\\left(\\dfrac{19 - 7i}{9 + i}\\right)^{12} + \\left(\\dfrac{20 - 5i}{7 - 6i}\\right)^{12}» என்பது மெய் எண்.")],
          [
              b("Simplify each fraction inside the parentheses first.",
                "முதலில் அடைப்புக்குறிக்குள் உள்ள இரு பின்னங்களையும் சுருக்கவும்.",
                r"\begin{aligned} \frac{19 - 7i}{9 + i} &= \frac{(19 - 7i)(9 - i)}{81 + 1} = \frac{164 - 82i}{82} = 2 - i \\ \frac{20 - 5i}{7 - 6i} &= \frac{(20 - 5i)(7 + 6i)}{49 + 36} = \frac{170 + 85i}{85} = 2 + i \end{aligned}"),
              b("Let «z = (2 - i)^{12} + (2 + i)^{12}» and take its conjugate.",
                "«z = (2 - i)^{12} + (2 + i)^{12}» எனக் கொண்டு அதன் இணைக் கலப்பெண் காண்க.",
                r"\bar{z} = (\overline{2-i})^{12} + (\overline{2+i})^{12} = (2+i)^{12} + (2-i)^{12} = z"),
              b("Since «\\bar{z} = z», «z» is a real number.", "«\\bar{z} = z» என்பதால் «z» ஒரு மெய் எண் ஆகும்.")
          ],
          [
              b("Verification: «(9+i)(2-i) = 18 - 9i + 2i + 1 = 19 - 7i» and «(7-6i)(2+i) = 14 + 7i - 12i + 6 = 20 - 5i».",
                "சரிபார்ப்பு: «(9+i)(2-i) = 19 - 7i» மற்றும் «(7-6i)(2+i) = 20 - 5i»."),
              b("Simplifying the two fractions first makes it easier to see that one base is the conjugate of the other.",
                "இரு பின்னங்களையும் முதலில் சுருக்கினால் ஓர் அடிமானம் மற்றதன் இணைக் கலப்பெண் என்பதை எளிதில் காணலாம்.")
          ],
          b("Shown: «\\bar{z} = z», hence real", "நிறுவப்பட்டது: «\\bar{z} = z», எனவே மெய் எண்", r"\bar{z} = z")),
    ]
