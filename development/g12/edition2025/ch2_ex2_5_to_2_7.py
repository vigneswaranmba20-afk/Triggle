"""Chapter 2 Complex Numbers: Exercises 2.5 to 2.7 (2025 Tamil Nadu edition)."""
from content import block as b, ch2_item as q, pair as p


def records():
    return [
        # --- Exercise 2.5 (EN p.72, TA p.78) ---
        q(5, "1-i", 72, 78,
          [b("Find the modulus of «\\dfrac{2i}{3 + 4i}».", "கலப்பெண்ணின் மட்டு மதிப்பினைக் காண்க: «\\dfrac{2i}{3 + 4i}».")],
          [
              b("The denominator «3+4i» is nonzero. Divide the modulus of the numerator by the modulus of the denominator.",
                "பகுதி «3+4i» பூச்சியமற்றது. தொகுதியின் மட்டு மதிப்பைப் பகுதியின் மட்டு மதிப்பால் வகுக்கவும்.",
                r"\left|\frac{2i}{3 + 4i}\right| = \frac{|2i|}{|3 + 4i|} = \frac{2}{\sqrt{3^2 + 4^2}} = \frac{2}{5}")
          ],
          [
              b("Computing the quotient's modulus directly avoids rationalizing the denominator.",
                "பகுதியை மெய்யாக்காமலேயே தொகுதி மற்றும் பகுதியின் மட்டு மதிப்புகளைப் பிரித்துக் கணக்கிடலாம்."),
              b("Verification: «\\dfrac{2i(3-4i)}{25} = \\dfrac{8+6i}{25}», whose modulus is «\\dfrac{\\sqrt{64+36}}{25} = \\dfrac{10}{25} = \\dfrac{2}{5}».",
                "சரிபார்ப்பு: «\\dfrac{8+6i}{25}»-ன் மட்டு «\\dfrac{10}{25} = \\dfrac{2}{5}».")
          ],
          b("The modulus is", "மட்டு மதிப்பு", r"\frac{2}{5}")),

        q(5, "1-ii", 72, 78,
          [b("Find the modulus of «\\dfrac{2 - i}{1 + i} + \\dfrac{1 - 2i}{1 - i}».",
             "கலப்பெண்ணின் மட்டு மதிப்பினைக் காண்க: «\\dfrac{2 - i}{1 + i} + \\dfrac{1 - 2i}{1 - i}».")],
          [
              b("Combine into a single fraction over «(1 + i)(1 - i) = 2».",
                "«(1 + i)(1 - i) = 2» என்ற பொதுப் பகுதியில் கூட்டவும்.",
                r"\begin{aligned} \frac{2-i}{1+i} + \frac{1-2i}{1-i} &= \frac{(2-i)(1-i) + (1-2i)(1+i)}{1^2 + 1^2} \\ &= \frac{(1 - 3i) + (3 - i)}{2} = \frac{4 - 4i}{2} = 2 - 2i \end{aligned}"),
              b("Take the modulus of «2 - 2i».", "«2 - 2i»-ன் மட்டு மதிப்பைக் காண்க.",
                r"|2 - 2i| = \sqrt{2^2 + (-2)^2} = \sqrt{8} = 2\sqrt{2}")
          ],
          [
              b("Note that «|z_1 + z_2| \\neq |z_1| + |z_2|» in general; you must add the complex numbers before taking the modulus.",
                "பொதுவாக «|z_1 + z_2| \\neq |z_1| + |z_2|»; முதலில் கலப்பெண்களைக் கூட்டிய பிறகே மட்டு காண வேண்டும்."),
              b("Common mistake: adding «\\left|\\frac{2-i}{1+i}\\right| + \\left|\\frac{1-2i}{1-i}\\right| = \\sqrt{\\frac{5}{2}} + \\sqrt{\\frac{5}{2}} = \\sqrt{10}».",
                "பொதுவான தவறு: தனித்தனியே மட்டு கண்டு கூட்டுவது.")
          ],
          b("The modulus is", "மட்டு மதிப்பு", r"2\sqrt{2}")),

        q(5, "1-iii", 72, 78,
          [b("Find the modulus of «(1 - i)^{10}».", "கலப்பெண்ணின் மட்டு மதிப்பினைக் காண்க: «(1 - i)^{10}».")],
          [
              b("Use «|z^n| = |z|^n».", "«|z^n| = |z|^n» என்ற பண்பைப் பயன்படுத்துக.",
                r"|(1 - i)^{10}| = |1 - i|^{10} = \left(\sqrt{1^2 + (-1)^2}\right)^{10} = (\sqrt{2})^{10} = 2^5 = 32")
          ],
          [
              b("Pulling the exponent outside the modulus saves expanding the 10th power.",
                "அடுக்கை மட்டுக்கு வெளியே எடுப்பதால் 10-ஆம் அடுக்கை விரிக்கத் தேவையில்லை."),
              b("Verification: «(1-i)^2 = -2i», so «(1-i)^{10} = (-2i)^5 = -32i», whose modulus is «32».",
                "சரிபார்ப்பு: «(1-i)^{10} = -32i», இதன் மட்டு «32».")
          ],
          b("The modulus is", "மட்டு மதிப்பு", r"32")),

        q(5, "1-iv", 72, 78,
          [b("Find the modulus of «2i(3 - 4i)(4 - 3i)».", "கலப்பெண்ணின் மட்டு மதிப்பினைக் காண்க: «2i(3 - 4i)(4 - 3i)».")],
          [
              b("Use «|z_1 z_2 z_3| = |z_1||z_2||z_3|».", "«|z_1 z_2 z_3| = |z_1||z_2||z_3|» என்ற பண்பைப் பயன்படுத்துக.",
                r"|2i(3 - 4i)(4 - 3i)| = |2i| \cdot |3 - 4i| \cdot |4 - 3i| = 2 \cdot \sqrt{3^2+(-4)^2} \cdot \sqrt{4^2+(-3)^2} = 2 \cdot 5 \cdot 5 = 50")
          ],
          [
              b("Verification: «2i(3-4i)(4-3i) = 2i(12 - 9i - 16i - 12) = 2i(-25i) = 50», whose modulus is «50».",
                "சரிபார்ப்பு: «2i(3-4i)(4-3i) = 50», இதன் மட்டு «50».")
          ],
          b("The modulus is", "மட்டு மதிப்பு", r"50")),

        q(5, "2", 72, 78,
          [b("For any two complex numbers «z_1» and «z_2», such that «|z_1| = |z_2| = 1» and «z_1 z_2 \\neq -1», then show that «\\dfrac{z_1 + z_2}{1 + z_1 z_2}» is a real number.",
             "«z_1» மற்றும் «z_2» என்ற ஏதேனும் இரு கலப்பெண்களுக்கு «|z_1| = |z_2| = 1» மற்றும் «z_1 z_2 \\neq -1» எனில் «\\dfrac{z_1 + z_2}{1 + z_1 z_2}» ஓர் மெய் எண் எனக்காட்டுக.")],
          [
              b("Call the given quotient «w». It is defined because «z_1 z_2\\ne-1». Each «z_j» has modulus 1, so «z_j\\bar z_j=1» and «\\bar z_j=1/z_j» for «j=1,2».",
                "கொடுக்கப்பட்ட ஈவை «w» என்க. «z_1 z_2\\ne-1» என்பதால் ஈவு வரையறுக்கப்பட்டுள்ளது. ஒவ்வொரு «z_j»-ன் மட்டு 1 என்பதால் «j=1,2» எனும் இரு மதிப்புகளுக்கும் «z_j\\bar z_j=1», «\\bar z_j=1/z_j».",
                r"w=\frac{z_1+z_2}{1+z_1z_2}"),
              b("Take the conjugate and multiply the numerator and denominator by the nonzero product «z_1z_2».",
                "இணைக் கலப்பெண்ணைக் கண்டு, தொகுதியையும் பகுதியையும் பூச்சியமற்ற பெருக்கற்பலன் «z_1z_2»-ஆல் பெருக்கவும்.",
                r"\begin{aligned}\bar w&=\frac{\bar z_1+\bar z_2}{1+\bar z_1\bar z_2}\\ &=\frac{1/z_1+1/z_2}{1+1/(z_1z_2)}\\ &=\frac{z_1+z_2}{1+z_1z_2}=w.\end{aligned}"),
              b("Since the expression equals its own conjugate, it is a real number.",
                "இக்கோவை அதன் இணைக் கலப்பெண்ணிற்குச் சமமாக உள்ளதால் இது ஒரு மெய் எண் ஆகும்.")
          ],
          [
              b("The condition «z_1 z_2 \\neq -1» ensures the denominator «1 + z_1 z_2» is nonzero (no division by zero).",
                "«z_1 z_2 \\neq -1» என்ற நிபந்தனை பகுதி «1 + z_1 z_2» பூச்சியமாகாமல் இருப்பதை உறுதி செய்கிறது."),
              b("Verification with «z_1 = i, z_2 = 1»: «\\dfrac{i+1}{1+i} = 1 \\in \\mathbb{R}».",
                "சரிபார்ப்பு: «z_1 = i, z_2 = 1» எனில் «\\dfrac{i+1}{1+i} = 1 \\in \\mathbb{R}».")
          ],
          b("Shown: equals its conjugate, hence real", "நிறுவப்பட்டது: இணைக்குச் சமம், எனவே மெய் எண்", r"\overline{w} = w")),

        q(5, "3", 72, 78,
          [b("Which one of the points «10 - 8i», «11 + 6i» is closest to «1 + i».",
             "«10 - 8i», «11 + 6i» ஆகிய புள்ளிகளில் எப்புள்ளி «1 + i»-க்கு மிக அருகாமையில் இருக்கும்?")],
          [
              b("Compute the distance «|z - (1 + i)|» for both points.",
                "இரு புள்ளிகளுக்கும் «1 + i»-க்கும் இடைப்பட்ட தொலைவு «|z - (1 + i)|»-ஐக் காண்க.",
                r"\begin{aligned} |(10 - 8i) - (1 + i)| &= |9 - 9i| = \sqrt{9^2 + (-9)^2} = \sqrt{162} \\ |(11 + 6i) - (1 + i)| &= |10 + 5i| = \sqrt{10^2 + 5^2} = \sqrt{125} \end{aligned}"),
              b("Since «\\sqrt{125} < \\sqrt{162}», «11 + 6i» is closest to «1 + i».",
                "«\\sqrt{125} < \\sqrt{162}» என்பதால் «11 + 6i» மிக அருகாமையில் உள்ளது.")
          ],
          [
              b("The distance between two complex numbers «z_1» and «z_2» on the Argand plane is «|z_1 - z_2|».",
                "ஆர்கண்ட் தளத்தில் «z_1» மற்றும் «z_2» புள்ளிகளுக்கு இடைப்பட்ட தொலைவு «|z_1 - z_2|» ஆகும்."),
              b("Common mistake: computing «|z_1 + z_2|» instead of «|z_1 - z_2|».",
                "பொதுவான தவறு: «|z_1 - z_2|»-க்குப் பதிலாக «|z_1 + z_2|» எனக் கணக்கிடுவது.")
          ],
          b("Closest point", "மிக அருகாமையில் உள்ள புள்ளி", r"11 + 6i")),

        q(5, "4", 72, 78,
          [b("If «|z| = 3», show that «7 \\le |z + 6 - 8i| \\le 13».",
             "«|z| = 3» எனில் «7 \\le |z + 6 - 8i| \\le 13» எனக்காட்டுக.")],
          [
              b("Apply the triangle inequality «\\bigl||z_1| - |z_2|\\bigr| \\le |z_1 + z_2| \\le |z_1| + |z_2|» with «z_1 = z» and «z_2 = 6 - 8i».",
                "«z_1 = z», «z_2 = 6 - 8i» எனக் கொண்டு முக்கோண சமனிலியைப் பயன்படுத்துக.",
                r"\begin{aligned} |6 - 8i| &= \sqrt{6^2 + (-8)^2} = 10 \\ \bigl||z| - |6 - 8i|\bigr| &\le |z + 6 - 8i| \le |z| + |6 - 8i| \\ |3 - 10| &\le |z + 6 - 8i| \le 3 + 10 \\ 7 &\le |z + 6 - 8i| \le 13 \end{aligned}")
          ],
          [
              b("Geometrically, «z» lies on the circle of radius 3 centred at the origin, so its distance to «-6 + 8i» (which is 10 units from the origin) ranges from «10 - 3 = 7» to «10 + 3 = 13».",
                "வடிவியலாக, ஆதியை மையமாகவும் 3 அலகு ஆரமும் கொண்ட வட்டத்தின் மேல் உள்ள «z»-க்கும் «-6 + 8i»-க்கும் இடைப்பட்ட தொலைவு «10 - 3 = 7» முதல் «10 + 3 = 13» வரை அமையும்.")
          ],
          b("Shown: «7 \\le |z + 6 - 8i| \\le 13»", "நிறுவப்பட்டது: «7 \\le |z + 6 - 8i| \\le 13»", r"7 \le |z + 6 - 8i| \le 13")),

        q(5, "5", 72, 78,
          [b("If «|z| = 1», show that «2 \\le |z^2 - 3| \\le 4».",
             "«|z| = 1» எனில், «2 \\le |z^2 - 3| \\le 4» எனக்காட்டுக.")],
          [
              b("Note «|z^2| = |z|^2 = 1» and apply the triangle inequality to «z^2 - 3 = z^2 + (-3)».",
                "«|z^2| = |z|^2 = 1» எனக் கொண்டு முக்கோண சமனிலியைப் பயன்படுத்துக.",
                r"\begin{aligned} \bigl||z^2| - |-3|\bigr| &\le |z^2 - 3| \le |z^2| + |-3| \\ |1 - 3| &\le |z^2 - 3| \le 1 + 3 \\ 2 &\le |z^2 - 3| \le 4 \end{aligned}")
          ],
          [
              b("Equality «|z^2 - 3| = 2» occurs when «z = \\pm 1» («z^2 = 1»), and «|z^2 - 3| = 4» occurs when «z = \\pm i» («z^2 = -1»).",
                "«z = \\pm 1» எனில் «|z^2 - 3| = 2» எனவும், «z = \\pm i» எனில் «|z^2 - 3| = 4» எனவும் சமநிலை அடையும்.")
          ],
          b("Shown: «2 \\le |z^2 - 3| \\le 4»", "நிறுவப்பட்டது: «2 \\le |z^2 - 3| \\le 4»", r"2 \le |z^2 - 3| \le 4")),

        q(5, "6", 72, 78,
          [b("If «|z| = 2», show that «8 \\le |z + 6 + 8i| \\le 12».",
             "«|z| = 2» எனில், «8 \\le |z + 6 + 8i| \\le 12» எனக்காட்டுக.")],
          [
              b("Compute «|6 + 8i| = 10» and apply the triangle inequality.",
                "«|6 + 8i| = 10» எனக் கண்டு முக்கோண சமனிலியைப் பயன்படுத்துக.",
                r"\begin{aligned} \bigl||z| - |6 + 8i|\bigr| &\le |z + 6 + 8i| \le |z| + |6 + 8i| \\ |2 - 10| &\le |z + 6 + 8i| \le 2 + 10 \\ 8 &\le |z + 6 + 8i| \le 12 \end{aligned}")
          ],
          [
              b("Verification: the minimum «8» and maximum «12» are achieved along the line joining the origin to «-6 - 8i».",
                "சரிபார்ப்பு: ஆதியையும் «-6 - 8i»-ஐயும் இணைக்கும் கோட்டில் சிறுமம் «8» மற்றும் பெருமம் «12» கிடைக்கும்.")
          ],
          b("Shown: «8 \\le |z + 6 + 8i| \\le 12»", "நிறுவப்பட்டது: «8 \\le |z + 6 + 8i| \\le 12»", r"8 \le |z + 6 + 8i| \le 12")),

        q(5, "7", 72, 78,
          [b("If «z_1, z_2,» and «z_3» are three complex numbers such that «|z_1| = 1, |z_2| = 2, |z_3| = 3» and «|z_1 + z_2 + z_3| = 1», show that «|9z_1 z_2 + 4z_1 z_3 + z_2 z_3| = 6».",
             "«z_1, z_2,» மற்றும் «z_3» என்ற மூன்று கலப்பெண்கள் «|z_1| = 1, |z_2| = 2, |z_3| = 3», மற்றும் «|z_1 + z_2 + z_3| = 1» என்றவாறு உள்ளது எனில் «|9z_1 z_2 + 4z_1 z_3 + z_2 z_3| = 6» என நிறுவுக.")],
          [
              b("Use «|z_k|^2 = z_k \\bar{z}_k» to rewrite «1, 4, 9».",
                "«|z_k|^2 = z_k \\bar{z}_k» என்பதைப் பயன்படுத்தி «1, 4, 9»-ஐ மாற்றி எழுதுக.",
                r"z_1 \bar{z}_1 = 1,\quad z_2 \bar{z}_2 = 4,\quad z_3 \bar{z}_3 = 9"),
              b("Factor out «z_1 z_2 z_3» inside the modulus.", "மட்டுக்கு உள்ளே «z_1 z_2 z_3»-ஐப் பொதுவாக எடுக்கவும்.",
                r"\begin{aligned} |9z_1 z_2 + 4z_1 z_3 + z_2 z_3| &= |z_3 \bar{z}_3 z_1 z_2 + z_2 \bar{z}_2 z_1 z_3 + z_1 \bar{z}_1 z_2 z_3| \\ &= |z_1 z_2 z_3| \cdot |\bar{z}_3 + \bar{z}_2 + \bar{z}_1| \\ &= |z_1||z_2||z_3| \cdot |\overline{z_1 + z_2 + z_3}| \\ &= (1)(2)(3) \cdot |z_1 + z_2 + z_3| = 6 \times 1 = 6 \end{aligned}")
          ],
          [
              b("The key trick is recognizing that «9 = |z_3|^2», «4 = |z_2|^2», and «1 = |z_1|^2», and using «|\\bar{w}| = |w|».",
                "«9 = |z_3|^2», «4 = |z_2|^2», «1 = |z_1|^2» என உணர்ந்து «|\\bar{w}| = |w|»-ஐப் பயன்படுத்துவதே இதன் முக்கிய நுட்பம்.")
          ],
          b("Shown: «|9z_1 z_2 + 4z_1 z_3 + z_2 z_3| = 6»", "நிறுவப்பட்டது: «|9z_1 z_2 + 4z_1 z_3 + z_2 z_3| = 6»", r"|9z_1 z_2 + 4z_1 z_3 + z_2 z_3| = 6")),

        q(5, "8", 72, 78,
          [b("If the area of the triangle formed by the vertices «z, iz,» and «z + iz» is «50» square units, find the value of «|z|».",
             "«z, iz,» மற்றும் «z + iz» ஆகியவற்றை முனைப்புள்ளிகளாகக் கொண்டு அமைக்கப்படும் முக்கோணத்தின் பரப்பு «50» சதுர அலகுகள் எனில், «|z|»-ன் மதிப்பினைக் காண்க.")],
          [
              b("The area is positive, so «z\\ne0». The vectors from «z+iz» to «z» and «iz» are «-iz» and «-z». Multiplication by «i» rotates through 90°, so these sides are perpendicular and have length «|z|».",
                "பரப்பு மிகை என்பதால் «z\\ne0». «z+iz»-இலிருந்து «z», «iz» ஆகிய முனைகளுக்குச் செல்லும் வெக்டர்கள் முறையே «-iz», «-z». «i»-ஆல் பெருக்குவது 90° சுழற்சி என்பதால் இப்பக்கங்கள் ஒன்றுக்கொன்று செங்குத்தாகவும் «|z|» என்ற சம நீளத்துடனும் உள்ளன.",
                r"\text{Area} = \frac{1}{2} |z| \cdot |iz| = \frac{1}{2} |z|^2"),
              b("Set the area equal to 50 and solve for «|z| \\ge 0».",
                "பரப்பை 50-க்குச் சமப்படுத்தி «|z| \\ge 0» காண்க.",
                r"\frac{1}{2}|z|^2 = 50 \implies |z|^2 = 100 \implies |z| = 10")
          ],
          [
              b("The side lengths of the triangle with vertices «z, iz, z+iz» are «|(z+iz)-z| = |iz| = |z|», «|(z+iz)-iz| = |z|», and hypotenuse «|z - iz| = \\sqrt{2}|z|», forming an isosceles right triangle.",
                "«z, iz, z+iz» முனைகள் ஒரு இருசமபக்கச் செங்கோண முக்கோணத்தை அமைக்கின்றன; அதன் செங்குத்துப் பக்கங்கள் ஒவ்வொன்றும் «|z|» ஆகும்.")
          ],
          b("The modulus is", "மட்டு மதிப்பு", r"|z| = 10"),
          figure={
              "src": "argand-area-triangle.svg",
              "placement": "quick",
              "alt": p("Example at z=1. The right angle is at z+iz between the segments to z and iz.",
                       "z=1 என்ற எடுத்துக்காட்டு. z+iz முனையில் z மற்றும் iz நோக்கிச் செல்லும் பக்கங்களுக்கு இடையே செங்கோணம் உள்ளது."),
              "caption": b("The diagram shows the shape at «z=1». For the given triangle each perpendicular side has length «|z|».",
                           "படத்தில் «z=1» எனக் கொண்டு வடிவம் காட்டப்பட்டுள்ளது. கொடுக்கப்பட்ட முக்கோணத்தில் செங்குத்தாக அமையும் இரு பக்கங்களின் நீளமும் «|z|» ஆகும்."),
          }),

        q(5, "9", 72, 78,
          [b("Show that the equation «z^3 + 2\\bar{z} = 0» has five solutions.",
             "«z^3 + 2\\bar{z} = 0» என்ற சமன்பாட்டிற்கு ஐந்து தீர்வுகள் இருக்கும் என நிறுவுக.")],
          [
              b("Rewrite as «z^3 = -2\\bar{z}» and take moduli on both sides.",
                "«z^3 = -2\\bar{z}» என எழுதி இருபுறமும் மட்டு எடுக்கவும்.",
                r"|z|^3 = 2|\bar{z}| = 2|z| \implies |z|(|z|^2 - 2) = 0 \implies |z| = 0 \text{ or } |z| = \sqrt{2}"),
              b("Case 1: «|z| = 0 \\implies z = 0» (1 solution). Case 2: «|z| = \\sqrt{2}» gives «z\\bar{z} = 2», so multiply «z^3 = -2\\bar{z}» by «z».",
                "நிலை 1: «|z| = 0 \\implies z = 0» (1 தீர்வு). நிலை 2: «|z| = \\sqrt{2}» எனில் «z\\bar{z} = 2»; சமன்பாட்டை «z»-ஆல் பெருக்கவும்.",
                r"z^4 = -2z\bar{z} = -4"),
              b("Each of the four distinct roots of «z^4=-4» has modulus «\\sqrt{2}». Then «z^4=-2z\\bar z» and dividing by nonzero «z» recovers the original equation. With «z=0», there are five solutions.",
                "«z^4=-4»-ன் நான்கு வெவ்வேறு மூலங்களின் மட்டு «\\sqrt{2}». எனவே «z^4=-2z\\bar z». பூச்சியமற்ற «z»-ஆல் வகுத்தால் அசல் சமன்பாடு கிடைக்கும். «z=0»-ஐயும் சேர்த்து ஐந்து தீர்வுகள் உள்ளன.")
          ],
          [
              b("Explicitly, the 5 solutions are «0» and «\\pm 1 \\pm i» (all four sign combinations, since «(1+i)^4 = -4»).",
                "வெளிப்படையாக 5 தீர்வுகள் «0» மற்றும் «\\pm 1 \\pm i» ஆகும்."),
              b("Common mistake: dividing by «z» or «|z|» without considering the «z = 0» case.",
                "பொதுவான தவறு: «z = 0» நிலையைக் கருதாமல் «|z|»-ஆல் வகுப்பது.")
          ],
          b("Shown: 1 zero solution + 4 nonzero solutions = 5 solutions", "நிறுவப்பட்டது: 1 பூச்சியத் தீர்வு + 4 பூச்சியமற்ற தீர்வுகள் = 5 தீர்வுகள்", r"1 + 4 = 5")),

        q(5, "10-i", 72, 78,
          [b("Find the square roots of «4 + 3i».", "«4 + 3i»-ன் வர்க்கமூலம் காண்க.")],
          [
              b("For the root «w=x+iy» with «x>0», squaring gives «x^2-y^2=4» and «2xy=3», so «y>0». The modulus also gives «x^2+y^2=5». Solve for both components, then include the opposite root.",
                "«x>0» கொண்ட மூலம் «w=x+iy»-ஐ வர்க்கப்படுத்தினால் «x^2-y^2=4», «2xy=3» என்பவை கிடைக்கும். எனவே «y>0». மட்டிலிருந்து «x^2+y^2=5». இரு பகுதிகளையும் கண்டு, எதிர்க்குறி கொண்ட மூலத்தையும் சேர்க்கவும்.",
                r"w^2=4+3i,\quad |4+3i|=5",
                r"w=\pm\left(\sqrt{\dfrac{5+4}{2}}+i\sqrt{\dfrac{5-4}{2}}\right)",
                r"w=\pm\left(\dfrac3{\sqrt2}+\dfrac i{\sqrt2}\right)")
          ],
          [
              b("Verification: «\\left(\\frac{3+i}{\\sqrt{2}}\\right)^2 = \\frac{9 + 6i - 1}{2} = \\frac{8 + 6i}{2} = 4 + 3i».",
                "சரிபார்ப்பு: «\\left(\\frac{3+i}{\\sqrt{2}}\\right)^2 = \\frac{8 + 6i}{2} = 4 + 3i»."),
              b("Common mistake: forgetting the «\\pm» sign—every nonzero complex number has two square roots.",
                "பொதுவான தவறு: «\\pm» குறியை மறப்பது.")
          ],
          b("The square roots are", "வர்க்கமூலங்கள்", r"\pm\left(\frac{3}{\sqrt{2}} + i\frac{1}{\sqrt{2}}\right)")),

        q(5, "10-ii", 72, 78,
          [b("Find the square roots of «-6 + 8i».", "«-6 + 8i»-ன் வர்க்கமூலம் காண்க.")],
          [
              b("For a root «w=x+iy», use «x^2+y^2=|-6+8i|=10» and «x^2-y^2=-6». For «x>0», the equation «2xy=8» gives «y>0». The other root is «-w».",
                "மூலம் «w=x+iy» எனில் «x^2+y^2=|-6+8i|=10», «x^2-y^2=-6». «x>0» எனக் கொண்டால் «2xy=8» என்பதால் «y>0». மற்றொரு மூலம் «-w».",
                r"w^2=-6+8i",
                r"w = \pm\left(\sqrt{\frac{10 + (-6)}{2}} + i\sqrt{\frac{10 - (-6)}{2}}\right) = \pm\left(\sqrt{2} + i\sqrt{8}\right) = \pm\left(\sqrt{2} + i\,2\sqrt{2}\right)")
          ],
          [
              b("Verification: «(\\sqrt{2} + i2\\sqrt{2})^2 = 2 + 8i - 8 = -6 + 8i».",
                "சரிபார்ப்பு: «(\\sqrt{2} + i2\\sqrt{2})^2 = 2 + 8i - 8 = -6 + 8i».")
          ],
          b("The square roots are", "வர்க்கமூலங்கள்", r"\pm\left(\sqrt{2} + i\,2\sqrt{2}\right)")),

        q(5, "10-iii", 72, 78,
          [b("Find the square roots of «-5 - 12i».", "«-5 - 12i»-ன் வர்க்கமூலம் காண்க.")],
          [
              b("For a root «w=x+iy», use «x^2+y^2=|-5-12i|=13» and «x^2-y^2=-5». For «x>0», the equation «2xy=-12» gives «y<0». The other root is «-w».",
                "மூலம் «w=x+iy» எனில் «x^2+y^2=|-5-12i|=13», «x^2-y^2=-5». «x>0» எனக் கொண்டால் «2xy=-12» என்பதால் «y<0». மற்றொரு மூலம் «-w».",
                r"w^2=-5-12i",
                r"w = \pm\left(\sqrt{\frac{13 + (-5)}{2}} - i\sqrt{\frac{13 - (-5)}{2}}\right) = \pm(\sqrt{4} - i\sqrt{9}) = \pm(2 - 3i)")
          ],
          [
              b("Verification: «(2 - 3i)^2 = 4 - 12i - 9 = -5 - 12i».",
                "சரிபார்ப்பு: «(2 - 3i)^2 = 4 - 12i - 9 = -5 - 12i»."),
              b("Common mistake: writing «\\pm(2 + 3i)» when «b < 0», which squares to «-5 + 12i».",
                "பொதுவான தவறு: «b < 0» இருக்கும்போது «\\pm(2 + 3i)» என எழுதுவது.")
          ],
          b("The square roots are", "வர்க்கமூலங்கள்", r"\pm(2 - 3i)")),

        # --- Exercise 2.6 (EN p.75, TA p.81) ---
        q(6, "1", 75, 81,
          [b("If «z = x + iy» is a complex number such that «\\left|\\dfrac{z - 4i}{z + 4i}\\right| = 1», show that the locus of «z» is real axis.",
             "«z = x + iy» என்ற ஏதேனும் ஒரு கலப்பெண் «\\left|\\dfrac{z - 4i}{z + 4i}\\right| = 1» எனுமாறு அமைந்தால் «z»-ன் நியமப்பாதை மெய் அச்சு எனக் காட்டுக.")],
          [
              b("The quotient is defined when «z\\ne -4i». Multiply by «|z+4i|>0» and substitute «z=x+iy». Both moduli are nonnegative, so squaring is reversible.",
                "«z\\ne-4i» எனில் ஈவு வரையறுக்கப்பட்டுள்ளது. «|z+4i|>0»-ஆல் பெருக்கி «z=x+iy» எனப் பிரதியிடவும். இரு மட்டு மதிப்புகளும் குறையற்றவை என்பதால் வர்க்கப்படுத்திய சமன்பாட்டிலிருந்து முந்தைய சமன்பாட்டைப் பெறலாம்.",
                r"\begin{aligned} |x + i(y - 4)| &= |x + i(y + 4)| \\ x^2 + (y - 4)^2 &= x^2 + (y + 4)^2 \\ y^2 - 8y + 16 &= y^2 + 8y + 16 \implies 16y = 0 \implies y = 0 \end{aligned}"),
              b("Every point on «y=0» has a nonzero denominator and satisfies the original condition.",
                "«y=0» என்ற மெய் அச்சின் ஒவ்வொரு புள்ளிக்கும் பகுதி பூச்சியமற்றது. அவை கொடுக்கப்பட்ட நிபந்தனையை நிறைவு செய்கின்றன.")
          ],
          [
              b("Geometrically, «|z - 4i| = |z - (-4i)|» is the perpendicular bisector of the segment joining «(0, 4)» and «(0, -4)», which is the real axis «y = 0».",
                "வடிவியலாக, «(0, 4)» மற்றும் «(0, -4)» புள்ளிகளை இணைக்கும் கோட்டுத்துண்டின் செங்குத்து இருசமவெட்டி மெய் அச்சு «y = 0» ஆகும்.")
          ],
          b("Locus is «y = 0» (real axis)", "நியமப்பாதை «y = 0» (மெய் அச்சு)", r"y = 0")),

        q(6, "2", 75, 81,
          [b("If «z = x + iy» is a complex number such that «\\operatorname{Im}\\left(\\dfrac{2z + 1}{iz + 1}\\right) = 0», show that the locus of «z» is «2x^2 + 2y^2 + x - 2y = 0».",
             "«z = x + iy» என்ற ஏதேனும் ஒரு கலப்பெண் «\\operatorname{Im}\\left(\\dfrac{2z + 1}{iz + 1}\\right) = 0» எனுமாறு அமைந்தால் «z»-ன் நியமப்பாதை «2x^2 + 2y^2 + x - 2y = 0» எனக்காட்டுக.")],
          [
              b("Substitute «z=x+iy». The denominator is zero at «(x,y)=(0,1)», so exclude that point.",
                "«z=x+iy» எனப் பிரதியிடவும். «(x,y)=(0,1)» என்ற புள்ளியில் பகுதி பூச்சியமாகும். எனவே அந்தப் புள்ளியை நீக்கவும்.",
                r"\frac{2(x + iy) + 1}{i(x + iy) + 1} = \frac{(2x + 1) + i(2y)}{(1 - y) + ix}"),
              b("Multiply numerator and denominator by «(1-y)-ix». The new denominator «(1-y)^2+x^2» is positive on the domain, so set the imaginary part of the numerator to zero.",
                "தொகுதியையும் பகுதியையும் «(1-y)-ix»-ஆல் பெருக்கவும். வரையறைப் பகுதியில் புதிய பகுதி «(1-y)^2+x^2» மிகையானது. எனவே தொகுதியின் கற்பனைப் பகுதியைப் பூச்சியத்திற்குச் சமப்படுத்தவும்.",
                r"2y(1 - y) - x(2x + 1) = 0 \implies 2y - 2y^2 - 2x^2 - x = 0 \implies 2x^2 + 2y^2 + x - 2y = 0")
          ],
          [
              b("Both printed questions give the circle equation. The point «(0,1)» satisfies that equation. The original quotient is undefined there.",
                "இரு பாடநூல் வினாக்களிலும் வட்டச் சமன்பாடு கொடுக்கப்பட்டுள்ளது. «(0,1)» அச்சமன்பாட்டை நிறைவு செய்கிறது. அப்புள்ளியில் அசல் ஈவு வரையறுக்கப்படவில்லை.")
          ],
          b("The locus is the stated circle with «(0,1)» excluded.", "நியமப்பாதை என்பது «(0,1)» நீக்கப்பட்ட கொடுக்கப்பட்ட வட்டம்.",
            r"2x^2+2y^2+x-2y=0", r"(x,y)\ne(0,1)")),

        q(6, "3-i", 75, 81,
          [b("Obtain the Cartesian form of the locus of «z = x + iy» for «[\\operatorname{Re}(iz)]^2 = 3».",
             "«[\\operatorname{Re}(iz)]^2 = 3» சமன்பாட்டில் «z = x + iy»-ன் நியமப்பாதையை கார்ட்டீசியன் வடிவில் காண்க.")],
          [
              b("Compute «iz = i(x + iy) = -y + ix», so «\\operatorname{Re}(iz) = -y».",
                "«iz = -y + ix» என்பதால் «\\operatorname{Re}(iz) = -y».",
                r"(-y)^2 = 3 \implies y^2 = 3")
          ],
          [
              b("This represents a pair of horizontal lines «y = \\sqrt{3}» and «y = -\\sqrt{3}».",
                "இது «y = \\sqrt{3}» மற்றும் «y = -\\sqrt{3}» என்ற இரு கிடைமட்டக் கோடுகளைக் குறிக்கும்.")
          ],
          b("Cartesian locus", "கார்ட்டீசியன் வடிவம்", r"y^2 = 3")),

        q(6, "3-ii", 75, 81,
          [b("Obtain the Cartesian form of the locus of «z = x + iy» for «\\operatorname{Im}[(1 - i)z + 1] = 0».",
             "«\\operatorname{Im}[(1 - i)z + 1] = 0» சமன்பாட்டில் «z = x + iy»-ன் நியமப்பாதையை கார்ட்டீசியன் வடிவில் காண்க.")],
          [
              b("Expand «(1 - i)(x + iy) + 1».", "«(1 - i)(x + iy) + 1»-ஐ விரித்து எழுதுக.",
                r"(1 - i)(x + iy) + 1 = (x + y + 1) + i(y - x)"),
              b("Set the imaginary part to 0.", "கற்பனைப் பகுதியை 0 ஆக்குக.",
                r"y - x = 0 \implies x - y = 0")
          ],
          [
              b("The locus is the straight line «y = x» passing through the origin at «45^\\circ».",
                "இதன் நியமப்பாதை ஆதி வழிச் செல்லும் «y = x» என்ற நேர்க்கோடு ஆகும்.")
          ],
          b("Cartesian locus", "கார்ட்டீசியன் வடிவம்", r"x - y = 0")),

        q(6, "3-iii", 75, 81,
          [b("Obtain the Cartesian form of the locus of «z = x + iy» for «|z + i| = |z - 1|».",
             "«|z + i| = |z - 1|» சமன்பாட்டில் «z = x + iy»-ன் நியமப்பாதையை கார்ட்டீசியன் வடிவில் காண்க.")],
          [
              b("Substitute «z = x + iy» and square both sides.", "«z = x + iy» எனப் பிரதியிட்டு இருபுறமும் வர்க்கப்படுத்துக.",
                r"x^2 + (y + 1)^2 = (x - 1)^2 + y^2 \implies 2y + 1 = -2x + 1 \implies x + y = 0")
          ],
          [
              b("Geometrically, this is the perpendicular bisector of the segment joining «(0, -1)» and «(1, 0)».",
                "வடிவியலாக இது «(0, -1)» மற்றும் «(1, 0)» புள்ளிகளை இணைக்கும் கோட்டுத்துண்டின் செங்குத்து இருசமவெட்டி ஆகும்.")
          ],
          b("Cartesian locus", "கார்ட்டீசியன் வடிவம்", r"x + y = 0")),

        q(6, "3-iv", 75, 81,
          [b("Obtain the Cartesian form of the locus of «z = x + iy» for «\\bar{z} = z^{-1}».",
             "«\\bar{z} = z^{-1}» சமன்பாட்டில் «z = x + iy»-ன் நியமப்பாதையை கார்ட்டீசியன் வடிவில் காண்க.")],
          [
              b("Multiply both sides by «z» (with «z \\neq 0»).", "இருபுறமும் «z»-ஆல் பெருக்குக («z \\neq 0»).",
                r"z\bar{z} = 1 \implies x^2 + y^2 = 1")
          ],
          [
              b("The locus is the unit circle centred at the origin with radius 1.",
                "இதன் நியமப்பாதை ஆதியை மையமாகவும் அலகு ஆரமும் கொண்ட வட்டம் ஆகும்.")
          ],
          b("Cartesian locus", "கார்ட்டீசியன் வடிவம்", r"x^2 + y^2 = 1")),

        q(6, "4-i", 75, 81,
          [b("Show that «|z - 2 - i| = 3» represents a circle, and find its centre and radius.",
             "«|z - 2 - i| = 3» என்பது வட்டத்தைக் குறிக்கிறது என காட்டுக. மேலும் இதன் மையம் மற்றும் ஆரத்தைக் காண்க.")],
          [
              b("Rewrite in standard circle form «|z - z_0| = r».", "«|z - z_0| = r» என்ற திட்ட வடிவில் எழுதுக.",
                r"|z - (2 + i)| = 3"),
              b("In Cartesian form: «(x - 2)^2 + (y - 1)^2 = 3^2», a circle with centre «2 + i» (point «(2, 1)») and radius «3».",
                "கார்ட்டீசியன் வடிவம் «(x - 2)^2 + (y - 1)^2 = 3^2»; மையம் «2 + i» மற்றும் ஆரம் «3».")
          ],
          [
              b("The equation «|z - z_0| = r» means the distance from «z» to «z_0» is constant «r».",
                "«|z - z_0| = r» என்பது «z»-க்கும் «z_0»-க்கும் இடைப்பட்ட தொலைவு மாறிலி «r» என்பதைக் குறிக்கிறது.")
          ],
          b("Centre «2 + i», radius «3»", "மையம் «2 + i», ஆரம் «3»", r"2 + i,\; 3")),

        q(6, "4-ii", 75, 81,
          [b("Show that «|2z + 2 - 4i| = 2» represents a circle, and find its centre and radius.",
             "«|2z + 2 - 4i| = 2» என்பது வட்டத்தைக் குறிக்கிறது என காட்டுக. மேலும் இதன் மையம் மற்றும் ஆரத்தைக் காண்க.")],
          [
              b("Divide both sides by the coefficient «2» of «z».", "«z»-ன் கெழு «2»-ஆல் இருபுறமும் வகுக்கவும்.",
                r"2|z + 1 - 2i| = 2 \implies |z - (-1 + 2i)| = 1"),
              b("Hence it is a circle with centre «-1 + 2i» and radius «1».",
                "எனவே மையம் «-1 + 2i» மற்றும் ஆரம் «1» கொண்ட வட்டமாகும்.")
          ],
          [
              b("Common mistake: forgetting to divide the right-hand side by «2» before reading off the radius.",
                "பொதுவான தவறு: வலப்பக்கத்தை «2»-ஆல் வகுக்காமல் ஆரத்தை «2» என எழுதுவது.")
          ],
          b("Centre «-1 + 2i», radius «1»", "மையம் «-1 + 2i», ஆரம் «1»", r"-1 + 2i,\; 1")),

        q(6, "4-iii", 75, 81,
          [b("Show that «|3z - 6 + 12i| = 8» represents a circle, and find its centre and radius.",
             "«|3z - 6 + 12i| = 8» என்பது வட்டத்தைக் குறிக்கிறது என காட்டுக. மேலும் இதன் மையம் மற்றும் ஆரத்தைக் காண்க.")],
          [
              b("Divide both sides by «3».", "இருபுறமும் «3»-ஆல் வகுக்கவும்.",
                r"3|z - 2 + 4i| = 8 \implies |z - (2 - 4i)| = \frac{8}{3}"),
              b("Hence it is a circle with centre «2 - 4i» and radius «\\dfrac{8}{3}».",
                "எனவே மையம் «2 - 4i» மற்றும் ஆரம் «\\dfrac{8}{3}» கொண்ட வட்டமாகும்.")
          ],
          [
              b("Verification: «(x-2)^2 + (y+4)^2 = \\left(\\frac{8}{3}\\right)^2».",
                "சரிபார்ப்பு: «(x-2)^2 + (y+4)^2 = \\left(\\frac{8}{3}\\right)^2».")
          ],
          b("Centre «2 - 4i», radius «8/3»", "மையம் «2 - 4i», ஆரம் «8/3»", r"2 - 4i,\; \frac{8}{3}")),

        q(6, "5-i", 75, 81,
          [b("Obtain the Cartesian equation for the locus of «z = x + iy» for «|z - 4| = 16».",
             "«|z - 4| = 16» சமன்பாட்டில் «z = x + iy»-ன் நியமப்பாதையை கார்ட்டீசியன் வடிவில் காண்க.")],
          [
              b("Substitute «z = x + iy» and square both sides.", "«z = x + iy» எனப் பிரதியிட்டு இருபுறமும் வர்க்கப்படுத்துக.",
                r"(x - 4)^2 + y^2 = 16^2 \implies x^2 - 8x + 16 + y^2 = 256 \implies x^2 + y^2 - 8x - 240 = 0")
          ],
          [
              b("Common mistake: using «16» instead of «16^2 = 256» on the right-hand side.",
                "பொதுவான தவறு: வலப்பக்கத்தில் «16^2 = 256»-க்குப் பதிலாக «16» என எழுதுவது.")
          ],
          b("Cartesian locus", "கார்ட்டீசியன் சமன்பாடு", r"x^2 + y^2 - 8x - 240 = 0")),

        q(6, "5-ii", 75, 81,
          [b("Obtain the Cartesian equation for the locus of «z = x + iy» for «|z - 4|^2 - |z - 1|^2 = 16».",
             "«|z - 4|^2 - |z - 1|^2 = 16» சமன்பாட்டில் «z = x + iy»-ன் நியமப்பாதையை கார்ட்டீசியன் வடிவில் காண்க.")],
          [
              b("Substitute «z = x + iy» and expand.", "«z = x + iy» எனப் பிரதியிட்டு விரித்தெழுதுக.",
                r"\begin{aligned} \bigl((x - 4)^2 + y^2\bigr) - \bigl((x - 1)^2 + y^2\bigr) &= 16 \\ (x^2 - 8x + 16) - (x^2 - 2x + 1) &= 16 \\ -6x + 15 = 16 &\implies 6x + 1 = 0 \end{aligned}")
          ],
          [
              b("The quadratic terms «x^2» and «y^2» cancel out, leaving the vertical straight line «x = -\\frac{1}{6}».",
                "«x^2» மற்றும் «y^2» உறுப்புகள் நீங்கி «x = -\\frac{1}{6}» என்ற செங்குத்துக் கோடு கிடைக்கிறது.")
          ],
          b("Cartesian locus", "கார்ட்டீசியன் சமன்பாடு", r"6x + 1 = 0")),

        # --- Exercise 2.7 (EN p.83, TA p.89) ---
        q(7, "1-i", 83, 89,
          [b("Write in polar form: «2 + i2\\sqrt{3}».", "துருவ வடிவினைக் காண்க: «2 + i2\\sqrt{3}».")],
          [
              b("Find modulus «r» and principal argument «\\theta» (Quadrant I: «x > 0, y > 0»).",
                "மட்டு «r» மற்றும் முதன்மை வீச்சு «\\theta» காண்க (முதல் கால்பகுதி: «x > 0, y > 0»).",
                r"\begin{aligned} r &= \sqrt{2^2 + (2\sqrt{3})^2} = \sqrt{4 + 12} = 4 \\ \alpha &= \tan^{-1}\left|\frac{2\sqrt{3}}{2}\right| = \tan^{-1}(\sqrt{3}) = \frac{\pi}{3},\quad \theta = \frac{\pi}{3} \end{aligned}"),
              b("Write the general polar form with «2k\\pi, k \\in \\mathbb{Z}».",
                "«2k\\pi, k \\in \\mathbb{Z}» சேர்த்துப் பொது துருவ வடிவில் எழுதுக.",
                r"2 + i2\sqrt{3} = 4\left(\cos\left(2k\pi + \frac{\pi}{3}\right) + i\sin\left(2k\pi + \frac{\pi}{3}\right)\right),\quad k \in \mathbb{Z}")
          ],
          [
              b("Verification: «4(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}) = 4(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}) = 2 + i2\\sqrt{3}».",
                "சரிபார்ப்பு: «4(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}) = 2 + i2\\sqrt{3}».")
          ],
          b("Polar form", "துருவ வடிவம்", r"4\left(\cos\left(2k\pi + \frac{\pi}{3}\right) + i\sin\left(2k\pi + \frac{\pi}{3}\right)\right),\; k \in \mathbb{Z}")),

        q(7, "1-ii", 83, 89,
          [b("Write in polar form: «3 - i\\sqrt{3}».", "துருவ வடிவினைக் காண்க: «3 - i\\sqrt{3}».")],
          [
              b("Compute «r» and «\\theta» (Quadrant IV: «x > 0, y < 0», so «\\theta = -\\alpha»).",
                "«r» மற்றும் «\\theta» காண்க (நான்காம் கால்பகுதி: «x > 0, y < 0», எனவே «\\theta = -\\alpha»).",
                r"\begin{aligned} r &= \sqrt{3^2 + (-\sqrt{3})^2} = \sqrt{12} = 2\sqrt{3} \\ \alpha &= \tan^{-1}\left|\frac{-\sqrt{3}}{3}\right| = \tan^{-1}\left(\frac{1}{\sqrt{3}}\right) = \frac{\pi}{6} \implies \theta = -\frac{\pi}{6} \end{aligned}"),
              b("Write in polar form.", "துருவ வடிவில் எழுதுக.",
                r"3 - i\sqrt{3} = 2\sqrt{3}\left(\cos\left(2k\pi - \frac{\pi}{6}\right) + i\sin\left(2k\pi - \frac{\pi}{6}\right)\right),\quad k \in \mathbb{Z}")
          ],
          [
              b("Verification: «2\\sqrt{3}(\\frac{\\sqrt{3}}{2} - i\\frac{1}{2}) = 3 - i\\sqrt{3}».",
                "சரிபார்ப்பு: «2\\sqrt{3}(\\frac{\\sqrt{3}}{2} - i\\frac{1}{2}) = 3 - i\\sqrt{3}».")
          ],
          b("Polar form", "துருவ வடிவம்", r"2\sqrt{3}\left(\cos\left(2k\pi - \frac{\pi}{6}\right) + i\sin\left(2k\pi - \frac{\pi}{6}\right)\right),\; k \in \mathbb{Z}")),

        q(7, "1-iii", 83, 89,
          [b("Write in polar form: «-2 - i2».", "துருவ வடிவினைக் காண்க: «-2 - i2».")],
          [
              b("Compute «r» and «\\theta» (Quadrant III: «x < 0, y < 0», so «\\theta = -(\\pi - \\alpha)»).",
                "«r» மற்றும் «\\theta» காண்க (மூன்றாம் கால்பகுதி: «x < 0, y < 0», எனவே «\\theta = -(\\pi - \\alpha)»).",
                r"\begin{aligned} r &= \sqrt{(-2)^2 + (-2)^2} = 2\sqrt{2} \\ \alpha &= \tan^{-1}\left|\frac{-2}{-2}\right| = \frac{\pi}{4} \implies \theta = -\left(\pi - \frac{\pi}{4}\right) = -\frac{3\pi}{4} \end{aligned}"),
              b("Write in polar form.", "துருவ வடிவில் எழுதுக.",
                r"-2 - i2 = 2\sqrt{2}\left(\cos\left(2k\pi - \frac{3\pi}{4}\right) + i\sin\left(2k\pi - \frac{3\pi}{4}\right)\right),\quad k \in \mathbb{Z}")
          ],
          [
              b("Common mistake: using «\\theta = \\frac{\\pi}{4}» because «\\frac{-2}{-2} = 1» without checking that «(-2, -2)» lies in Quadrant III.",
                "பொதுவான தவறு: «(-2, -2)» மூன்றாம் கால்பகுதியில் உள்ளதைக் கவனிக்காமல் «\\theta = \\frac{\\pi}{4}» என எழுதுவது.")
          ],
          b("Polar form", "துருவ வடிவம்", r"2\sqrt{2}\left(\cos\left(2k\pi - \frac{3\pi}{4}\right) + i\sin\left(2k\pi - \frac{3\pi}{4}\right)\right),\; k \in \mathbb{Z}")),

        q(7, "1-iv", 83, 89,
          [b("Write in polar form: «\\dfrac{i - 1}{\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}}».",
             "துருவ வடிவினைக் காண்க: «\\dfrac{i - 1}{\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}}».")],
          [
              b("Convert the numerator «-1 + i» (Quadrant II) to polar form.",
                "தொகுதி «-1 + i»-ஐத் துருவ வடிவிற்கு மாற்றுக (இரண்டாம் கால்பகுதி).",
                r"-1 + i = \sqrt{2}\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right)"),
              b("Write «\\operatorname{cis}\\theta=\\cos\\theta+i\\sin\\theta». The divisor has modulus 1, so the quotient keeps the numerator's modulus and subtracts the angles.",
                "«\\operatorname{cis}\\theta=\\cos\\theta+i\\sin\\theta» என்க. பகுதியின் மட்டு 1; எனவே ஈவின் மட்டு தொகுதியின் மட்டுக்குச் சமம். கோணங்களைக் கழிக்கவும்.",
                r"\frac{\sqrt{2}\operatorname{cis}\frac{3\pi}{4}}{\operatorname{cis}\frac{\pi}{3}} = \sqrt{2}\operatorname{cis}\left(\frac{3\pi}{4} - \frac{\pi}{3}\right) = \sqrt{2}\operatorname{cis}\frac{5\pi}{12}"),
              b("Write the general polar form.", "பொது துருவ வடிவில் எழுதுக.",
                r"\sqrt{2}\left(\cos\left(2k\pi + \frac{5\pi}{12}\right) + i\sin\left(2k\pi + \frac{5\pi}{12}\right)\right),\quad k \in \mathbb{Z}")
          ],
          [
              b("For a divisor of modulus «r_2>0», divide the moduli and subtract the arguments.",
                "பகுதியின் மட்டு «r_2>0» எனில் மட்டுக்களை வகுத்து வீச்சுகளைக் கழிக்கவும்.",
                r"\begin{aligned}\frac{r_1\operatorname{cis}\theta_1}{r_2\operatorname{cis}\theta_2}&=\frac{r_1}{r_2}\operatorname{cis}(\theta_1-\theta_2)\end{aligned}")
          ],
          b("Polar form", "துருவ வடிவம்", r"\sqrt{2}\left(\cos\left(2k\pi + \frac{5\pi}{12}\right) + i\sin\left(2k\pi + \frac{5\pi}{12}\right)\right),\; k \in \mathbb{Z}")),

        q(7, "2-i", 83, 89,
          [b("Find the rectangular form of «\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right)\\left(\\cos\\frac{\\pi}{12} + i\\sin\\frac{\\pi}{12}\\right)».",
             "செவ்வக வடிவில் எழுதுக: «\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right)\\left(\\cos\\frac{\\pi}{12} + i\\sin\\frac{\\pi}{12}\\right)».")],
          [
              b("Add the arguments when multiplying polar forms.", "பெருக்கலில் வீச்சுகளைக் கூட்டவும்.",
                r"\cos\left(\frac{\pi}{6} + \frac{\pi}{12}\right) + i\sin\left(\frac{\pi}{6} + \frac{\pi}{12}\right) = \cos\frac{\pi}{4} + i\sin\frac{\pi}{4} = \frac{1}{\sqrt{2}}(1 + i)")
          ],
          [
              b("Verification: «\\frac{\\pi}{6} + \\frac{\\pi}{12} = \\frac{3\\pi}{12} = \\frac{\\pi}{4}».",
                "சரிபார்ப்பு: «\\frac{\\pi}{6} + \\frac{\\pi}{12} = \\frac{\\pi}{4}».")
          ],
          b("Rectangular form", "செவ்வக வடிவம்", r"\frac{1}{\sqrt{2}}(1 + i)")),

        q(7, "2-ii", 83, 89,
          [b("Find the rectangular form of «\\dfrac{\\cos\\frac{\\pi}{6} - i\\sin\\frac{\\pi}{6}}{2\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)}».",
             "செவ்வக வடிவில் எழுதுக: «\\dfrac{\\cos\\frac{\\pi}{6} - i\\sin\\frac{\\pi}{6}}{2\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)}».")],
          [
              b("Rewrite «\\cos\\frac{\\pi}{6} - i\\sin\\frac{\\pi}{6} = \\cos\\left(-\\frac{\\pi}{6}\\right) + i\\sin\\left(-\\frac{\\pi}{6}\\right)» and subtract the denominator's argument.",
                "தொகுதியை «\\operatorname{cis}\\left(-\\frac{\\pi}{6}\\right)» என எழுதிப் பகுதியின் வீச்சைக் கழிக்கவும்.",
                r"\frac{1}{2}\operatorname{cis}\left(-\frac{\pi}{6} - \frac{\pi}{3}\right) = \frac{1}{2}\operatorname{cis}\left(-\frac{\pi}{2}\right) = \frac{1}{2}(0 - i) = \frac{-i}{2}")
          ],
          [
              b("Common mistake: subtracting «\\frac{\\pi}{6} - \\frac{\\pi}{3} = -\\frac{\\pi}{6}» instead of «-\\frac{\\pi}{6} - \\frac{\\pi}{3} = -\\frac{\\pi}{2}».",
                "பொதுவான தவறு: தொகுதியிலுள்ள கழித்தல் குறியைக் கோணத்தின் குறியாக மாற்றாமல் «\\frac{\\pi}{6} - \\frac{\\pi}{3}» எனக் கணக்கிடுவது.")
          ],
          b("Rectangular form", "செவ்வக வடிவம்", r"\frac{-i}{2}")),

        q(7, "3-i", 83, 89,
          [b("If «(x_1 + iy_1)(x_2 + iy_2)\\cdots(x_n + iy_n) = a + ib», show that «(x_1^2 + y_1^2)(x_2^2 + y_2^2)\\cdots(x_n^2 + y_n^2) = a^2 + b^2».",
             "«(x_1 + iy_1)(x_2 + iy_2)\\cdots(x_n + iy_n) = a + ib» எனில் «(x_1^2 + y_1^2)(x_2^2 + y_2^2)\\cdots(x_n^2 + y_n^2) = a^2 + b^2» எனக்காட்டுக.")],
          [
              b("Take modulus on both sides and square.", "இருபுறமும் மட்டு எடுத்து வர்க்கப்படுத்தவும்.",
                r"\begin{aligned} |x_1+iy_1|\cdot|x_2+iy_2|\cdots|x_n+iy_n| &= |a+ib| \\ \sqrt{x_1^2+y_1^2}\cdots\sqrt{x_n^2+y_n^2} &= \sqrt{a^2+b^2} \\ (x_1^2+y_1^2)(x_2^2+y_2^2)\cdots(x_n^2+y_n^2) &= a^2+b^2 \end{aligned}")
          ],
          [
              b("This is the repeated application of «|z_1 z_2| = |z_1||z_2|».",
                "இது «|z_1 z_2| = |z_1||z_2|» என்ற பண்பின் தொடர்ச்சியான பயன்பாடாகும்.")
          ],
          b("Shown: product of squared moduli equals «a^2 + b^2»", "நிறுவப்பட்டது", r"(x_1^2+y_1^2)\cdots(x_n^2+y_n^2) = a^2+b^2")),

        q(7, "3-ii", 83, 89,
          [b("If «(x_1 + iy_1)(x_2 + iy_2)\\cdots(x_n + iy_n) = a + ib», show that «\\sum_{r=1}^{n} \\tan^{-1}\\left(\\dfrac{y_r}{x_r}\\right) = \\tan^{-1}\\left(\\dfrac{b}{a}\\right) + 2k\\pi,\\; k \\in \\mathbb{Z}».",
             "«(x_1 + iy_1)(x_2 + iy_2)\\cdots(x_n + iy_n) = a + ib» எனில் «\\sum_{r=1}^{n} \\tan^{-1}\\left(\\dfrac{y_r}{x_r}\\right) = \\tan^{-1}\\left(\\dfrac{b}{a}\\right) + 2k\\pi,\\; k \\in \\mathbb{Z}» எனக்காட்டுக.")],
          [
              b(r"The printed formula needs a quadrant condition. It holds, for example, if every «x_r>0» and «a>0». Then the principal inverse tangent gives the argument of each factor and of the product.",
                r"அச்சிடப்பட்ட சூத்திரத்திற்குக் கால்பகுதி நிபந்தனை தேவை. எடுத்துக்காட்டாக எல்லா «x_r>0» மற்றும் «a>0» எனில், முதன்மை நேர்மாறு டேன் மதிப்பு ஒவ்வொரு காரணியின் வீச்சையும் பெருக்கற்பலனின் வீச்சையும் தரும்.",
                r"\theta_r=\tan^{-1}\left(\dfrac{y_r}{x_r}\right)",
                r"\phi=\tan^{-1}\left(\dfrac ba\right)"),
              b(r"Multiplication adds arguments up to an integer multiple of «2\pi».",
                r"கலப்பெண்களைப் பெருக்கும்போது வீச்சுகளின் கூடுதலுக்கும் பெருக்கற்பலனின் வீச்சுக்கும் இடையிலான வேறுபாடு «2\pi»-ன் முழு மடங்கு.",
                r"\sum_{r=1}^n\theta_r=\phi+2k\pi"),
          ],
          [
              b(r"For a negative real part, the principal inverse tangent can differ from the argument by «\pi». For example, take three factors equal to «1+i». Their product is «-2+2i».",
                r"மெய்ப்பகுதி எதிர்மமாக இருந்தால், முதன்மை நேர்மாறு டேன் மதிப்புக்கும் வீச்சுக்கும் «\pi» வேறுபாடு இருக்கலாம். எடுத்துக்காட்டாக, «1+i» என்ற மூன்று காரணிகளை எடுத்துக்கொள்க. அவற்றின் பெருக்கற்பலன் «-2+2i».",
                r"\sum_{r=1}^3\tan^{-1}(1)=\dfrac{3\pi}{4}",
                r"\tan^{-1}\left(\dfrac{2}{-2}\right)=-\dfrac{\pi}{4}"),
              b(r"The difference is «\pi», so the formula as printed fails here. If a real part in a denominator is zero, its displayed quotient is undefined.",
                r"வேறுபாடு «\pi». எனவே அச்சிட்ட சூத்திரம் இங்கு பொருந்தாது. பகுதியிலுள்ள மெய்ப்பகுதி பூச்சியமெனில், அந்தப் பின்னம் வரையறுக்கப்படாது."),
              b(r"Whenever the printed ratios are defined, each inverse tangent differs from the corresponding argument by a multiple of «\pi». The arguments add up to the product's argument modulo «2\pi», so the inverse tangents satisfy the same relation modulo «\pi».",
                r"அச்சிட்ட பின்னங்கள் வரையறுக்கப்படும்போது, ஒவ்வொரு நேர்மாறு டேன் மதிப்புக்கும் அதற்குரிய வீச்சுக்கும் உள்ள வேறுபாடு «\pi»-ன் முழு மடங்கு. வீச்சுகளின் கூடுதலுக்கும் பெருக்கற்பலனின் வீச்சுக்கும் உள்ள வேறுபாடு «2\pi»-ன் முழு மடங்கு. எனவே நேர்மாறு டேன் மதிப்புகளின் உறவில் வேறுபாடு «\pi»-ன் முழு மடங்கு."),
          ],
          b(r"With principal inverse tangents and all printed quotients defined, the general relation is modulo π.",
            r"அச்சிட்ட எல்லாப் பின்னங்களும் வரையறுக்கப்படும்போது, முதன்மை நேர்மாறு டேன் மதிப்புகளுக்கிடையிலான பொது உறவு பின்வருமாறு. வேறுபாடு π-ன் முழு மடங்கு.",
            r"\sum_{r=1}^n\tan^{-1}\left(\dfrac{y_r}{x_r}\right)",
            r"=\tan^{-1}\left(\dfrac ba\right)+m\pi,\quad m\in\mathbb Z")),

        q(7, "4", 83, 89,
          [b("If «\\dfrac{1 + z}{1 - z} = \\cos 2\\theta + i\\sin 2\\theta», show that «z = i\\tan\\theta».",
             "«\\dfrac{1 + z}{1 - z} = \\cos 2\\theta + i\\sin 2\\theta» எனில், «z = i\\tan\\theta» என நிறுவுக.")],
          [
              b("The given quotient requires «z\\ne1». Apply Euler’s formula to the right-hand side, cross-multiply and collect the terms containing «z».",
                "கொடுக்கப்பட்ட ஈவு வரையறுக்கப்பட «z\\ne1» தேவை. வலப்பக்கத்தில் ஆய்லரின் சூத்திரத்தைப் பயன்படுத்திக் குறுக்குப் பெருக்கி «z» உள்ள உறுப்புகளைச் சேர்க்கவும்.",
                r"\begin{aligned}1+z&=(1-z)e^{2i\theta}\\z(1+e^{2i\theta})&=e^{2i\theta}-1.\end{aligned}"),
              b("If «e^{2i\\theta}=-1», the last equation gives «0=-2». Thus division by «1+e^{2i\\theta}» is valid and «\\cos\\theta\\ne0».",
                "«e^{2i\\theta}=-1» எனில் கடைசிச் சமன்பாட்டிலிருந்து «0=-2» கிடைக்கும். எனவே «1+e^{2i\\theta}»-ஆல் வகுக்கலாம்; «\\cos\\theta\\ne0».",
                r"\begin{aligned}z&=\frac{e^{2i\theta}-1}{e^{2i\theta}+1}\\&=\frac{e^{i\theta}-e^{-i\theta}}{e^{i\theta}+e^{-i\theta}}\\&=\frac{2i\sin\theta}{2\cos\theta}=i\tan\theta.\end{aligned}")
          ],
          [
              b(r"For real «\theta» with «\cos\theta\ne0», substitute «z=i\tan\theta» into the original quotient. Multiplying the numerator and denominator by «\cos\theta» gives «e^{i\theta}/e^{-i\theta}=e^{2i\theta}».",
                r"மெய்க் கோணம் «\theta»-க்கு «\cos\theta\ne0» எனில், «z=i\tan\theta» என்பதை அசல் ஈவில் பிரதியிடவும். தொகுதியையும் பகுதியையும் «\cos\theta»-ஆல் பெருக்கினால் «e^{i\theta}/e^{-i\theta}=e^{2i\theta}» கிடைக்கும்."),
          ],
          b("Shown: «z = i\\tan\\theta»", "நிறுவப்பட்டது: «z = i\\tan\\theta»", r"z = i\tan\theta")),

        q(7, "5-i", 83, 89,
          [b("If «\\cos\\alpha + \\cos\\beta + \\cos\\gamma = \\sin\\alpha + \\sin\\beta + \\sin\\gamma = 0», show that «\\cos 3\\alpha + \\cos 3\\beta + \\cos 3\\gamma = 3\\cos(\\alpha + \\beta + \\gamma)».",
             "«\\cos\\alpha + \\cos\\beta + \\cos\\gamma = \\sin\\alpha + \\sin\\beta + \\sin\\gamma = 0» எனில், «\\cos 3\\alpha + \\cos 3\\beta + \\cos 3\\gamma = 3\\cos(\\alpha + \\beta + \\gamma)» என நிறுவுக.")],
          [
              b("Let «a = \\operatorname{cis}\\alpha», «b = \\operatorname{cis}\\beta», «c = \\operatorname{cis}\\gamma». Then «a + b + c = 0».",
                "«a = \\operatorname{cis}\\alpha», «b = \\operatorname{cis}\\beta», «c = \\operatorname{cis}\\gamma» என்க. கொடுக்கப்பட்டதிலிருந்து «a + b + c = 0».",
                r"a + b + c = 0 \implies a^3 + b^3 + c^3 = 3abc"),
              b("Apply De Moivre's theorem and equate real parts.",
                "டி மாய்வரின் தேற்றத்தைப் பயன்படுத்தி மெய்ப்பகுதிகளைச் சமப்படுத்தவும்.",
                r"\operatorname{cis}3\alpha + \operatorname{cis}3\beta + \operatorname{cis}3\gamma = 3\operatorname{cis}(\alpha+\beta+\gamma) \implies \cos 3\alpha + \cos 3\beta + \cos 3\gamma = 3\cos(\alpha+\beta+\gamma)")
          ],
          [
              b("To see the cubic identity, substitute «c=-a-b» and expand.",
                "மூன்றாம் படி முற்றொருமையைப் பெற «c=-a-b» எனப் பிரதியிட்டு விரிக்கவும்.",
                r"\begin{aligned}a^3+b^3+c^3&=a^3+b^3-(a+b)^3\\&=-3ab(a+b)=3abc.\end{aligned}")
          ],
          b("Shown: «\\cos 3\\alpha + \\cos 3\\beta + \\cos 3\\gamma = 3\\cos(\\alpha+\\beta+\\gamma)»",
            "நிறுவப்பட்டது", r"\cos 3\alpha + \cos 3\beta + \cos 3\gamma = 3\cos(\alpha+\beta+\gamma)")),

        q(7, "5-ii", 83, 89,
          [b("If «\\cos\\alpha + \\cos\\beta + \\cos\\gamma = \\sin\\alpha + \\sin\\beta + \\sin\\gamma = 0», show that «\\sin 3\\alpha + \\sin 3\\beta + \\sin 3\\gamma = 3\\sin(\\alpha + \\beta + \\gamma)».",
             "«\\cos\\alpha + \\cos\\beta + \\cos\\gamma = \\sin\\alpha + \\sin\\beta + \\sin\\gamma = 0» எனில், «\\sin 3\\alpha + \\sin 3\\beta + \\sin 3\\gamma = 3\\sin(\\alpha + \\beta + \\gamma)» என நிறுவுக.")],
          [
              b("Let «a=\\operatorname{cis}\\alpha», «b=\\operatorname{cis}\\beta» and «c=\\operatorname{cis}\\gamma». The two given sums make «a+b+c=0», so «a^3+b^3+c^3=3abc». Apply De Moivre’s theorem and equate imaginary parts.",
                "«a=\\operatorname{cis}\\alpha», «b=\\operatorname{cis}\\beta», «c=\\operatorname{cis}\\gamma» என்க. கொடுக்கப்பட்ட இரு கூட்டல்களிலிருந்து «a+b+c=0»; எனவே «a^3+b^3+c^3=3abc». டி மாய்வரின் தேற்றத்தைப் பயன்படுத்திக் கற்பனைப் பகுதிகளைச் சமப்படுத்தவும்.",
                r"\sin 3\alpha + \sin 3\beta + \sin 3\gamma = 3\sin(\alpha + \beta + \gamma)")
          ],
          [
              b("Expanding «c^3=-(a+b)^3» gives the cubic identity. The product «abc» has angle «\\alpha+\\beta+\\gamma» and modulus 1.",
                "«c^3=-(a+b)^3»-ஐ விரித்தால் மூன்றாம் படி முற்றொருமை கிடைக்கும். «abc»-ன் வீச்சு «\\alpha+\\beta+\\gamma», மட்டு 1.")
          ],
          b("Shown: «\\sin 3\\alpha + \\sin 3\\beta + \\sin 3\\gamma = 3\\sin(\\alpha+\\beta+\\gamma)»",
            "நிறுவப்பட்டது", r"\sin 3\alpha + \sin 3\beta + \sin 3\gamma = 3\sin(\alpha+\beta+\gamma)")),

        q(7, "6", 83, 89,
          [b("If «z = x + iy» and «\\arg\\left(\\dfrac{z - i}{z + 2}\\right) = \\dfrac{\\pi}{4}», show that «x^2 + y^2 + 3x - 3y + 2 = 0».",
             "«z = x + iy» மற்றும் «\\arg\\left(\\dfrac{z - i}{z + 2}\\right) = \\dfrac{\\pi}{4}» எனில், «x^2 + y^2 + 3x - 3y + 2 = 0» எனக்காட்டுக.")],
          [
              b("The given argument requires a defined, nonzero quotient. Hence «z\\ne-2» and «z\\ne i». Substitute «z=x+iy» and rationalize the denominator.",
                "கொடுக்கப்பட்ட வீச்சுக்கு ஈவு வரையறுக்கப்பட்டதாகவும் பூச்சியமற்றதாகவும் இருக்க வேண்டும். எனவே «z\\ne-2», «z\\ne i». «z=x+iy» எனப் பிரதியிட்டுப் பகுதியை மெய்யாக்கவும்.",
                r"\frac{x + i(y-1)}{(x+2) + iy} = \frac{\bigl(x(x+2) + y(y-1)\bigr) + i\bigl((x+2)(y-1) - xy\bigr)}{(x+2)^2 + y^2}"),
              b("Since the argument is «\\dfrac{\\pi}{4}», the real and imaginary parts are equal and positive, so «\\tan\\frac{\\pi}{4} = 1» gives:",
                "வீச்சு «\\dfrac{\\pi}{4}» என்பதால் மெய் மற்றும் கற்பனைப் பகுதிகள் சமமாகவும் நேர்மமாகவும் இருக்கும். எனவே:",
                r"\begin{aligned} (x+2)(y-1) - xy &= x(x+2) + y(y-1) \\ 2y - x - 2 &= x^2 + 2x + y^2 - y \\ x^2 + y^2 + 3x - 3y + 2 &= 0 \end{aligned}")
          ],
          [
              b("Only the arc satisfying the positivity condition also has the given argument. At the endpoints the quotient is zero or undefined, so neither endpoint has the specified argument.",
                "நேர்ம நிபந்தனையை நிறைவேற்றும் வில்லில் மட்டுமே கொடுத்த வீச்சு கிடைக்கும். வில்லின் முனைப்புள்ளிகளில் பின்னம் பூச்சியமாகவோ வரையறுக்கப்படாமலோ இருப்பதால் கொடுத்த வீச்சு கிடைக்காது.",
                r"2y-x-2>0", r"(x,y)\ne(-2,0),\quad (x,y)\ne(0,1)"),
          ],
          b("Shown: «x^2 + y^2 + 3x - 3y + 2 = 0»", "நிறுவப்பட்டது: «x^2 + y^2 + 3x - 3y + 2 = 0»", r"x^2 + y^2 + 3x - 3y + 2 = 0")),
    ]
