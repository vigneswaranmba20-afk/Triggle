"""Chapter 11 Probability Distributions: Worked Examples 11.1–11.22 (2025 TN edition, Vol. 2)."""
from content import block as b, pair as p

INV = {
    1: (180, 192), 2: (181, 192), 3: (182, 193), 4: (183, 194), 5: (185, 197),
    6: (186, 198), 7: (188, 200), 8: (189, 201), 9: (192, 203), 10: (193, 204),
    11: (196, 208), 12: (198, 209), 13: (199, 211), 14: (200, 212), 15: (201, 213),
    16: (207, 218), 17: (208, 220), 18: (209, 221), 19: (215, 227), 20: (215, 228),
    21: (216, 228), 22: (217, 229),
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
        id=f"g12-ch11-example-11.{n}",
        chapter=11,
        exercise="11.examples",
        kind="textbook-example",
        key=f"11.{n}",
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
        # Example 11.1
        ex(1,
           [b("Suppose two coins are tossed once. If «X» denotes the number of tails, (i) write down the sample space (ii) find the inverse image of 1 (iii) the values of the random variable and number of elements in its inverse images.",
              "இரு நாணயங்கள் ஒரு முறை சுண்டப்படுகின்றன. «X» என்பது பூக்களின் எண்ணிக்கையைக் குறித்தால், (i) கூறுவெளியை எழுதுக (ii) 1-ன் நேர்மாறு பிம்பத்தைக் காண்க (iii) சமவாய்ப்பு மாறியின் மதிப்புகள், மற்றும் நேர்மாறு பிம்பங்களில் உள்ள உறுப்புகளின் எண்ணிக்கையைக் காண்க.")],
           [
               b("List the sample space «S» and evaluate «X(\\omega)» (number of tails) for each outcome.",
                 "கூறுவெளி «S»-ஐ எழுதி, ஒவ்வொரு விளைவிற்கும் «X(\\omega)» (பூக்களின் எண்ணிக்கை) மதிப்பைக் காண்க.",
                 r"\begin{aligned} S &= \{HH, HT, TH, TT\} \\ X(HH) &= 0,\quad X(HT) = 1,\quad X(TH) = 1,\quad X(TT) = 2 \end{aligned}"),
               b("Find the inverse image «X^{-1}(\\{1\\})» and tabulate the counts.",
                 "«X^{-1}(\\{1\\})» நேர்மாறு பிம்பத்தைக் கண்டு அட்டவணைப்படுத்துக.",
                 r"\begin{array}{c|ccc|c} x & 0 & 1 & 2 & \text{Total} \\\hline |X^{-1}(x)| & 1 & 2 & 1 & 4 \end{array}")
           ],
           [
               b("The inverse image of «1» is «\\{HT, TH\\}», and the sum of inverse-image sizes «1 + 2 + 1 = 4» equals «|S|».",
                 "«1»-இன் நேர்மாறு பிம்பம் «\\{HT, TH\\}» ஆகும்; நேர்மாறு பிம்பங்களின் உறுப்புகளின் கூடுதல் «1 + 2 + 1 = 4 = |S|».")
           ],
           b("«S = \\{HH, HT, TH, TT\\}»; «X^{-1}(1) = \\{HT, TH\\}»; «X \\in \\{0, 1, 2\\}» with counts «1, 2, 1».",
             "«S = \\{HH, HT, TH, TT\\}»; «X^{-1}(1) = \\{HT, TH\\}»; «X \\in \\{0, 1, 2\\}», எண்ணிக்கைகள் «1, 2, 1»."),
           figure=fig(
               "ex11-1-mapping.svg",
               "Mapping diagram from sample space S = {HH, HT, TH, TT} to real values {0, 1, 2} under X.",
               "கூறுவெளி S = {HH, HT, TH, TT}-இலிருந்து மெய்யெண் மதிப்புகள் {0, 1, 2}-க்கு X வழியான சார்பு படம்.",
               "Random variable «X» maps «S» onto «\\{0, 1, 2\\}».",
               "சமவாய்ப்பு மாறி «X» கூறுவெளி «S»-ஐ «\\{0, 1, 2\\}»-க்கு இணைக்கிறது."
           )),

        # Example 11.2
        ex(2,
           [b("Suppose a pair of unbiased dice is rolled once. If «X» denotes the total score of two dice, write down (i) the sample space, (ii) the values taken by the random variable «X», (iii) the inverse image of 10, and (iv) the number of elements in inverse image of «X».",
              "சீரான இரு பகடைகள் உருட்டப்படுவதாகக் கொள்வோம். «X» என்பது இரு பகடையில் கிடைக்கும் எண்களின் மொத்தக் கூட்டுத் தொகை எனில், (i) கூறுவெளி (ii) «X» எனும் சமவாய்ப்பு மாறி எடுக்கும் மதிப்புகள், (iii) 10-இன் நேர்மாறு பிம்பம், மற்றும் (iv) «X»-ன் நேர்மாறு பிம்பத்தில் உள்ள உறுப்புகளின் எண்ணிக்கை ஆகியவற்றைக் காண்க.")],
           [
               b("The sample space has «36» ordered pairs «(\\alpha, \\beta)» with «\\alpha, \\beta \\in \\{1, 2, 3, 4, 5, 6\\}», and «X(\\alpha, \\beta) = \\alpha + \\beta» ranges from «2» to «12».",
                 "கூறுவெளி «S = \\{1,\\dots,6\\} \\times \\{1,\\dots,6\\}» என்பது «36» வரிசை இணைகளைக் கொண்டுள்ளது; «X(\\alpha, \\beta) = \\alpha + \\beta» மதிப்புகள் «2» முதல் «12» வரை அமையும்.",
                 r"\begin{aligned} X(1,1) &= 2,\quad X(4,6)=X(5,5)=X(6,4)=10,\quad X(6,6)=12 \\ X^{-1}(10) &= \{(4,6), (5,5), (6,4)\} \end{aligned}"),
               b("Tabulate the number of elements in «X^{-1}(x)» for each «x \\in \\{2, 3, \\dots, 12\\}».",
                 "ஒவ்வொரு «x \\in \\{2, 3, \\dots, 12\\}»-க்கும் «X^{-1}(x)»-இல் உள்ள உறுப்புகளின் எண்ணிக்கையை அட்டவணைப்படுத்துக.",
                 r"\begin{array}{c|ccccccccccc|c} x & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 & 11 & 12 & \text{Total} \\\hline |X^{-1}(x)| & 1 & 2 & 3 & 4 & 5 & 6 & 5 & 4 & 3 & 2 & 1 & 36 \end{array}")
           ],
           [
               b("The counts increase linearly from 1 to 6 up to «x = 7» and decrease symmetrically back to 1 at «x = 12», summing to «36».",
                 "எண்ணிக்கைகள் «x = 7» வரை 1 முதல் 6 ஆக உயர்ந்து, பின்னர் சமச்சீராகக் குறைந்து மொத்தம் «36» ஆகின்றன.")
           ],
           b("«|S| = 36»; «X \\in \\{2,3,\\dots,12\\}»; «X^{-1}(10) = \\{(4,6),(5,5),(6,4)\\}»; counts «1,2,3,4,5,6,5,4,3,2,1».",
             "«|S| = 36»; «X \\in \\{2,3,\\dots,12\\}»; «X^{-1}(10) = \\{(4,6),(5,5),(6,4)\\}»; எண்ணிக்கைகள் «1,2,3,4,5,6,5,4,3,2,1».")),

        # Example 11.3
        ex(3,
           [b("An urn contains 2 white balls and 3 red balls. A sample of 3 balls are chosen at random from the urn. If «X» denotes the number of red balls chosen, find the values taken by the random variable «X» and its number of inverse images.",
              "ஒரு ஜாடியில் 2 வெள்ளை பந்துகள் மற்றும் 3 சிவப்பு பந்துகள் உள்ளன. சமவாய்ப்பு முறையில் 3 பந்துகள் ஜாடியிலிருந்து தேர்ந்தெடுக்கப்படுகின்றன. «X» என்பது தேர்ந்தெடுக்கும் சிவப்பு பந்துகளின் எண்ணிக்கையைக் குறிப்பிட்டால், சமவாய்ப்பு மாறி «X»-இன் மதிப்புகளையும் அதன் நேர்மாறு பிம்பங்களில் எண்ணிக்கையையும் காண்க.")],
           [
               b("Total ways to choose 3 balls from 5 is «\\binom{5}{3} = 10». Since only 2 white balls exist, at least 1 red ball must be chosen, so «X \\in \\{1, 2, 3\\}».",
                 "5 பந்துகளில் 3 பந்துகளைத் தேர்ந்தெடுக்கும் மொத்த வழிகள் «\\binom{5}{3} = 10». 2 வெள்ளைப் பந்துகள் மட்டுமே உள்ளதால் குறைந்தது 1 சிவப்புப் பந்து இருக்கும்; எனவே «X \\in \\{1, 2, 3\\}».",
                 r"\begin{aligned} |X^{-1}(1)| &= \binom{3}{1}\binom{2}{2} = 3 \\ |X^{-1}(2)| &= \binom{3}{2}\binom{2}{1} = 6 \\ |X^{-1}(3)| &= \binom{3}{3}\binom{2}{0} = 1 \end{aligned}")
           ],
           [
               b("The three counts sum to «3 + 6 + 1 = 10 = \\binom{5}{3}», confirming every sample of size 3 is accounted for.",
                 "எண்ணிக்கைகளின் கூடுதல் «3 + 6 + 1 = 10 = \\binom{5}{3}» என்பதால் அனைத்துத் தேர்வுகளும் கணக்கிடப்பட்டுள்ளன.")
           ],
           b("Values of «X»: «1, 2, 3» with inverse-image counts «3, 6, 1» (total «10»).",
             "«X»-இன் மதிப்புகள்: «1, 2, 3»; நேர்மாறு பிம்பங்களின் எண்ணிக்கைகள் «3, 6, 1» (மொத்தம் «10»)."),
           figure=fig(
               "ex11-3-mapping.svg",
               "Mapping of 10 three-ball samples from the urn to red-ball counts 1, 2, and 3.",
               "சாடியிலிருந்து எடுக்கப்படும் 10 மூன்று-பந்து தேர்வுகளை சிவப்புப் பந்து எண்ணிக்கைகள் 1, 2, 3-க்கு இணைக்கும் படம்.",
               "Mapping from the «10» samples to «X \\in \\{1, 2, 3\\}».",
               "«10» தேர்வுகளிலிருந்து «X \\in \\{1, 2, 3\\}»-க்கு இணைப்பு."
           )),

        # Example 11.4
        ex(4,
           [b("Two balls are chosen randomly from an urn containing 6 white and 4 black balls. Suppose that we win ₹30 for each black ball selected and we lose ₹20 for each white ball selected. If «X» denotes the winning amount, find the values of «X» and number of points in its inverse images.",
              "6 வெள்ளை மற்றும் 4 கருப்பு பந்துகள் கொண்ட ஒரு ஜாடியிலிருந்து இரு பந்துகள் சமவாய்ப்பு முறையில் தேர்ந்தெடுக்கப்படுகின்றன. தேர்ந்தெடுக்கப்படும் ஒவ்வொரு கருப்பு பந்திற்கும் ₹30 வெல்வதாகவும் தேர்ந்தெடுக்கப்படும் ஒவ்வொரு வெள்ளை பந்திற்கும் ₹20 தோற்பதாகவும் கொள்க. வெல்லும் தொகையை «X» குறிப்பதாகக் கொண்டால், «X»-இன் மதிப்புகளையும் மற்றும் அதன் நேர்மாறு பிம்பங்களில் புள்ளிகளின் எண்ணிக்கையும் காண்க.")],
           [
               b("Determine «X» for each of the three possible compositions (2 black, 1 black & 1 white, 2 white) out of «\\binom{10}{2} = 45» pairs.",
                 "மொத்த «\\binom{10}{2} = 45» இணைகளில் மூன்று சாத்தியமான நிலைகளுக்கும் «X» மதிப்பைக் காண்க.",
                 r"\begin{aligned} X(2\text{ black}) &= 2(30) = 60, & |X^{-1}(60)| &= \binom{4}{2} = 6 \\ X(1\text{ black}, 1\text{ white}) &= 30 - 20 = 10, & |X^{-1}(10)| &= \binom{4}{1}\binom{6}{1} = 24 \\ X(2\text{ white}) &= 2(-20) = -40, & |X^{-1}(-40)| &= \binom{6}{2} = 15 \end{aligned}")
           ],
           [
               b("Check total outcomes: «6 + 24 + 15 = 45 = \\binom{10}{2}».",
                 "மொத்த விளைவுகள்: «6 + 24 + 15 = 45 = \\binom{10}{2}».")
           ],
           b("«X \\in \\{60, 10, -40\\}» with inverse-image counts «6, 24, 15» (total «45»).",
             "«X \\in \\{60, 10, -40\\}»; நேர்மாறு பிம்ப எண்ணிக்கைகள் «6, 24, 15» (மொத்தம் «45»).")),

        # Example 11.5
        ex(5,
           [b("Two fair coins are tossed simultaneously (equivalent to a fair coin is tossed twice). Find the probability mass function for number of heads occurred.",
              "இரு சீரான நாணயங்கள் ஒரே சமயத்தில் சுண்டி விடப்படுகின்றன. (ஒரு சீரான நாணயம் இரு முறை சுண்டி விடப்படுவதற்கு சமமானதாகும்). கிடைத்த தலைகளின் எண்ணிக்கைக்கு நிகழ்தகவு நிறைச் சார்பு காண்க.")],
           [
               b("The sample space «S = \\{TT, TH, HT, HH\\}» has 4 equally likely outcomes. Let «X» be the number of heads, so «X \\in \\{0, 1, 2\\}».",
                 "கூறுவெளி «S = \\{TT, TH, HT, HH\\}» 4 சமவாய்ப்பு விளைவுகளைக் கொண்டுள்ளது. தலைகளின் எண்ணிக்கை «X \\in \\{0, 1, 2\\}» என்க.",
                 r"f(0) = P(X=0) = \dfrac{1}{4},\quad f(1) = P(X=1) = \dfrac{2}{4} = \dfrac{1}{2},\quad f(2) = P(X=2) = \dfrac{1}{4}")
           ],
           [
               b("All probabilities are nonnegative and «f(0) + f(1) + f(2) = \\frac{1}{4} + \\frac{1}{2} + \\frac{1}{4} = 1».",
                 "அனைத்து நிகழ்தகவுகளும் குறையற்றவை மற்றும் «f(0) + f(1) + f(2) = 1».")
           ],
           b("PMF:", "நிகழ்தகவு நிறைச் சார்பு:",
             r"\begin{array}{c|ccc} x & 0 & 1 & 2 \\\hline f(x) & \dfrac{1}{4} & \dfrac{1}{2} & \dfrac{1}{4} \end{array}"),
           figure=fig(
               "ex11-5-pmf.svg",
               "Bar chart of probability mass function f(0)=1/4, f(1)=1/2, f(2)=1/4.",
               "நிகழ்தகவு நிறைச் சார்பு f(0)=1/4, f(1)=1/2, f(2)=1/4 பட்டை விளக்கப்படம்.",
               "Probability mass function of number of heads in two coin tosses.",
               "இரு நாணயச் சுண்டல்களில் தலைகளின் எண்ணிக்கைக்குரிய நிகழ்தகவு நிறைச் சார்பு."
           )),

        # Example 11.6
        ex(6,
           [b("A pair of fair dice is rolled once. Find the probability mass function to get the number of fours.",
              "இரு சீரான பகடைகள் ஒரு முறை உருட்டப்படுகின்றன. கிடைத்த நான்குகளின் எண்ணிக்கைக்கான நிகழ்தகவு நிறைச் சார்பு காண்க.")],
           [
               b("Out of 36 outcomes «(i, j)», let «X» be the number of fours, taking values «0, 1, 2».",
                 "36 விளைவுகளில் நான்குகளின் எண்ணிக்கை «X» மதிப்புகள் «0, 1, 2» ஆகும்.",
                 r"\begin{aligned} |X^{-1}(0)| &= 5 \times 5 = 25 \implies f(0) = \dfrac{25}{36} \\ |X^{-1}(1)| &= 5 + 5 = 10 \implies f(1) = \dfrac{10}{36} \\ |X^{-1}(2)| &= 1 \implies f(2) = \dfrac{1}{36} \end{aligned}")
           ],
           [
               b("Check normalization: «\\frac{25}{36} + \\frac{10}{36} + \\frac{1}{36} = 1».",
                 "கூடுதல் சரிபார்ப்பு: «\\frac{25}{36} + \\frac{10}{36} + \\frac{1}{36} = 1».")
           ],
           b("PMF:", "நிகழ்தகவு நிறைச் சார்பு:",
             r"\begin{array}{c|ccc} x & 0 & 1 & 2 \\\hline f(x) & \dfrac{25}{36} & \dfrac{10}{36} & \dfrac{1}{36} \end{array}"),
           figure=fig(
               "ex11-6-pmf.svg",
               "PMF bar chart for number of fours in two dice: 25/36 at 0, 10/36 at 1, 1/36 at 2.",
               "இரு பகடைகளில் நான்குகளின் எண்ணிக்கைக்கான நிகழ்தகவு நிறைச் சார்பு படம்.",
               "PMF of the number of fours when rolling a pair of fair dice.",
               "இரு சீரான பகடைகளில் நான்குகளின் எண்ணிக்கைக்கான நிகழ்தகவு நிறைச் சார்பு."
           )),

        # Example 11.7
        ex(7,
           [b("If the probability mass function «f(x)» of a random variable «X» is «\\begin{array}{c|cccc}x & 1 & 2 & 3 & 4 \\\\ \\hline f(x) & \\frac{1}{12} & \\frac{5}{12} & \\frac{5}{12} & \\frac{1}{12}\\end{array}» find (i) its cumulative distribution function, hence find (ii) «P(X \\le 3)» and, (iii) «P(X \\ge 2)».",
              "சமவாய்ப்பு மாறி «X»-இன் நிகழ்தகவு நிறை சார்பு «f(x)» என்பது «\\begin{array}{c|cccc}x & 1 & 2 & 3 & 4 \\\\ \\hline f(x) & \\frac{1}{12} & \\frac{5}{12} & \\frac{5}{12} & \\frac{1}{12}\\end{array}» எனில், (i) அதன் குவிவு பரவல் சார்பு காண்க. அதன் மூலமாக (ii) «P(X \\le 3)» மற்றும், (iii) «P(X \\ge 2)» ஆகியவற்றைக் காண்க.")],
           [
               b("Compute cumulative sums «F(x) = \\sum_{x_i \\le x} f(x_i)».",
                 "குவிவுக் கூட்டுத்தொகை «F(x) = \\sum_{x_i \\le x} f(x_i)»-ஐக் கணக்கிடுக.",
                 r"\begin{aligned} F(1) &= \dfrac{1}{12},\quad F(2) = \dfrac{1}{12}+\dfrac{5}{12} = \dfrac{1}{2} \\ F(3) &= \dfrac{1}{2}+\dfrac{5}{12} = \dfrac{11}{12},\quad F(4) = \dfrac{11}{12}+\dfrac{1}{12} = 1 \end{aligned}"),
               b("Write the piecewise CDF «F(x)» and evaluate (ii) and (iii).",
                 "துண்டுவாரிப் பரவல் சார்பு «F(x)»-ஐ எழுதி (ii) மற்றும் (iii)-ஐக் காண்க.",
                 r"F(x) = \begin{cases} 0, & -\infty < x < 1 \\ \dfrac{1}{12}, & 1 \le x < 2 \\ \dfrac{1}{2}, & 2 \le x < 3 \\ \dfrac{11}{12}, & 3 \le x < 4 \\ 1, & 4 \le x < \infty \end{cases},\qquad \begin{aligned} P(X \le 3) &= F(3) = \dfrac{11}{12} \\ P(X \ge 2) &= 1 - F(1) = 1 - \dfrac{1}{12} = \dfrac{11}{12} \end{aligned}")
           ],
           [
               b("For discrete «X» on integers, «P(X \\ge 2) = 1 - P(X < 2) = 1 - P(X \\le 1) = 1 - F(1)».",
                 "தனித்த «X»-க்கு «P(X \\ge 2) = 1 - P(X \\le 1) = 1 - F(1)» எனக் கணக்கிடப்படுகிறது.")
           ],
           b("(i) Piecewise «F(x)» above; (ii) «\\frac{11}{12}»; (iii) «\\frac{11}{12}».",
             "(i) மேலே உள்ள துண்டுவாரி «F(x)»; (ii) «\\frac{11}{12}»; (iii) «\\frac{11}{12}»."),
           figure=fig(
               "ex11-7-cdf.svg",
               "Step function graph of the cumulative distribution function F(x) with jumps at x = 1, 2, 3, 4.",
               "x = 1, 2, 3, 4-இல் பாய்ச்சல்கள் கொண்ட குவிவுப் பரவல் சார்பு F(x)-இன் படிநிலை வரைபடம்.",
               "Step-function CDF «F(x)» for Example 11.7.",
               "எடுத்துக்காட்டு 11.7-க்கான படிநிலை குவிவுப் பரவல் சார்பு «F(x)»."
           )),

        # Example 11.8
        ex(8,
           [b("A six sided die is marked ‘1’ on one face, ‘2’ on two of its faces, and ‘3’ on remaining three faces. The die is rolled twice. If «X» denotes the total score in two throws. (i) Find the probability mass function. (ii) Find the cumulative distribution function. (iii) Find «P(3 \\le X < 6)». (iv) Find «P(X \\ge 4)».",
              "ஓர் ஆறு பக்க பகடையின் ஒரு பக்கத்தில் ‘1’ என குறிக்கப்படுகிறது. அதன் இரு பக்கங்களில் ‘2’ எனவும் மீதமுள்ள மூன்று பக்கங்களில் ‘3’ எனவும் குறிக்கப்படுகிறது. இரு முறை பகடை உருட்டப்படுகிறது. இருமுறை எறிதலின் மொத்தத் தொகையை «X» குறிக்கிறது எனில் (i) நிகழ்தகவு நிறை சார்பு காண்க. (ii) குவிவு பரவல் சார்பு காண்க. (iii) «P(3 \\le X < 6)» காண்க (iv) «P(X \\ge 4)» காண்க.")],
           [
               b("Count the 36 equally likely face pairs «(a, b)» with face multiplicities «(1:1,\\; 2:2,\\; 3:3)» to obtain the PMF for «X \\in \\{2, 3, 4, 5, 6\\}».",
                 "முக எண்ணிக்கைகள் «(1:1,\\; 2:2,\\; 3:3)» கொண்டு 36 சமவாய்ப்பு இணைகளில் «X \\in \\{2, 3, 4, 5, 6\\}»-க்கான நிகழ்தகவு நிறைச் சார்பைக் காண்க.",
                 r"\begin{array}{c|ccccc} x & 2 & 3 & 4 & 5 & 6 \\\hline f(x) & \dfrac{1}{36} & \dfrac{4}{36} & \dfrac{10}{36} & \dfrac{12}{36} & \dfrac{9}{36} \end{array}"),
               b("Accumulate the PMF into the CDF «F(x)», and compute (iii) and (iv).",
                 "நிகழ்தகவு நிறைச் சார்பிலிருந்து குவிவுப் பரவல் சார்பு «F(x)»-ஐக் கண்டு (iii), (iv)-ஐக் கணக்கிடுக.",
                 r"F(x) = \begin{cases} 0, & -\infty < x < 2 \\ \dfrac{1}{36}, & 2 \le x < 3 \\ \dfrac{5}{36}, & 3 \le x < 4 \\ \dfrac{15}{36}, & 4 \le x < 5 \\ \dfrac{27}{36}, & 5 \le x < 6 \\ 1, & 6 \le x < \infty \end{cases},\qquad \begin{aligned} P(3 \le X < 6) &= f(3)+f(4)+f(5) = \dfrac{26}{36} = \dfrac{13}{18} \\ P(X \ge 4) &= f(4)+f(5)+f(6) = \dfrac{31}{36} \end{aligned}")
           ],
           [
               b("Check: «1+4+10+12+9 = 36», and «P(3 \\le X < 6) = F(5) - F(2) = \\frac{27}{36} - \\frac{1}{36} = \\frac{26}{36}».",
                 "சரிபார்ப்பு: «1+4+10+12+9 = 36», மேலும் «P(3 \\le X < 6) = F(5) - F(2) = \\frac{26}{36}».")
           ],
           b("(i) PMF «1/36, 4/36, 10/36, 12/36, 9/36»; (ii) «F(x)» above; (iii) «\\frac{26}{36}» («\\frac{13}{18}»); (iv) «\\frac{31}{36}».",
             "(i) நிறைச் சார்பு «1/36, 4/36, 10/36, 12/36, 9/36»; (ii) மேலே உள்ள «F(x)»; (iii) «\\frac{26}{36}» («\\frac{13}{18}»); (iv) «\\frac{31}{36}»."),
           figure=fig("ex11-8-pmf.svg",
                      "The marked die, probability masses and their cumulative sums for two throws.",
                      "குறியிட்ட பகடை, இரு உருட்டல்களின் கூட்டுத்தொகைக்கான நிகழ்தகவு நிறைகள் மற்றும் அவற்றின் திரண்ட தொகைகள்.",
                      "Fig. 11.7–11.9. The marked die, probability masses and their cumulative sums for two throws.",
                      "படம் 11.7–11.9. குறியிட்ட பகடை, இரு உருட்டல்களின் கூட்டுத்தொகைக்கான நிகழ்தகவு நிறைகள் மற்றும் அவற்றின் திரண்ட தொகைகள்.")),

        # Example 11.9
        ex(9,
           [b("Find the probability mass function «f(x)» of the discrete random variable «X» whose cumulative distribution function «F(x)» is given by «F(x)=\\begin{cases}0&-\\infty<x<-2 \\\\ 0.25&-2\\le x<-1 \\\\ 0.60&-1\\le x<0 \\\\ 0.90&0\\le x<1 \\\\ 1&1\\le x<\\infty\\end{cases}». Also find (i) «P(X < 0)» and (ii) «P(X \\ge -1)».",
              "கீழே கொடுக்கப்பட்டுள்ள குவிவு பரவல் சார்பு «F(x)»-இன் தனிநிலை சமவாய்ப்பு மாறி «X»-யின் நிகழ்தகவு நிறைசார்பினைக் காண்க. «F(x)=\\begin{cases}0&-\\infty<x<-2 \\\\ 0.25&-2\\le x<-1 \\\\ 0.60&-1\\le x<0 \\\\ 0.90&0\\le x<1 \\\\ 1&1\\le x<\\infty\\end{cases}» மேலும் (i) «P(X < 0)» மற்றும் (ii) «P(X \\ge -1)» காண்க.")],
           [
               b("Compute the jump «f(x_i) = F(x_i) - F(x_i^-)» at each jump point «x \\in \\{-2, -1, 0, 1\\}».",
                 "ஒவ்வொரு பாய்ச்சல் புள்ளி «x \\in \\{-2, -1, 0, 1\\}»-லும் «f(x_i) = F(x_i) - F(x_i^-)» எனக் காண்க.",
                 r"\begin{aligned} f(-2) &= 0.25 - 0 = 0.25,\qquad f(-1) = 0.60 - 0.25 = 0.35 \\ f(0) &= 0.90 - 0.60 = 0.30,\qquad f(1) = 1 - 0.90 = 0.10 \end{aligned}"),
               b("Evaluate (i) «P(X < 0)» and (ii) «P(X \\ge -1)».",
                 "(i) «P(X < 0)» மற்றும் (ii) «P(X \\ge -1)» ஆகியவற்றைக் கணக்கிடுக.",
                 r"\begin{aligned} \text{(i) } P(X < 0) &= f(-2) + f(-1) = 0.25 + 0.35 = 0.60 \\ \text{(ii) } P(X \ge -1) &= 1 - P(X < -1) = 1 - 0.25 = 0.75 \end{aligned}")
           ],
           [
               b("Check: «0.25 + 0.35 + 0.30 + 0.10 = 1.00». Also «P(X < 0) = F(0^-) = 0.60».",
                 "சரிபார்ப்பு: «0.25 + 0.35 + 0.30 + 0.10 = 1.00».")
           ],
           b("PMF: «f(-2)=0.25, f(-1)=0.35, f(0)=0.30, f(1)=0.10»; (i) «0.60»; (ii) «0.75».",
             "நிகழ்தகவு நிறைச் சார்பு: «f(-2)=0.25, f(-1)=0.35, f(0)=0.30, f(1)=0.10»; (i) «0.60»; (ii) «0.75»."),
           figure=fig("ex11-9-cdf.svg",
                      "Each probability mass is the size of the jump in the cumulative distribution at that value.",
                      "ஒவ்வொரு மதிப்பிலும் திரண்ட பரவல் சார்பின் தாவல் அளவே அங்குள்ள நிகழ்தகவு நிறை.",
                      "Fig. 11.10. Each probability mass is the size of the jump in the cumulative distribution at that value.",
                      "படம் 11.10. ஒவ்வொரு மதிப்பிலும் திரண்ட பரவல் சார்பின் தாவல் அளவே அங்குள்ள நிகழ்தகவு நிறை.")),

        # Example 11.10
        ex(10,
           [b("A random variable «X» has the following probability mass function. «\\begin{array}{c|cccccc}x & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline f(x) & k & 2k & 6k & 5k & 6k & 10k\\end{array}» Find (i) «P(2 < X < 6)» (ii) «P(2 \\le X < 5)» (iii) «P(X \\le 4)» (iv) «P(3 < X)».",
              "ஒரு தனிநிலை சார்பு «X»-ன் நிகழ்தகவு நிறை சார்பானது «\\begin{array}{c|cccccc}x & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline f(x) & k & 2k & 6k & 5k & 6k & 10k\\end{array}» எனில், (i) «P(2 < X < 6)» (ii) «P(2 \\le X < 5)» (iii) «P(X \\le 4)» (iv) «P(3 < X)» என்பவற்றைக் காண்க.")],
           [
               b("Normalize «\\sum f(x) = 1» to determine «k».",
                 "«\\sum f(x) = 1» எனக் கொண்டு «k» மதிப்பைக் காண்க.",
                 r"k + 2k + 6k + 5k + 6k + 10k = 1 \implies 30k = 1 \implies k = \dfrac{1}{30}"),
               b("Sum the probabilities matching each event inequality.",
                 "ஒவ்வொரு நிகழ்வின் சமனிலிக்கும் பொருந்தும் நிகழ்தகவுகளைக் கூட்டுக.",
                 r"\begin{aligned} \text{(i) } P(2 < X < 6) &= f(3)+f(4)+f(5) = \dfrac{6+5+6}{30} = \dfrac{17}{30} \\ \text{(ii) } P(2 \le X < 5) &= f(2)+f(3)+f(4) = \dfrac{2+6+5}{30} = \dfrac{13}{30} \\ \text{(iii) } P(X \le 4) &= f(1)+f(2)+f(3)+f(4) = \dfrac{1+2+6+5}{30} = \dfrac{14}{30} = \dfrac{7}{15} \\ \text{(iv) } P(3 < X) &= f(4)+f(5)+f(6) = \dfrac{5+6+10}{30} = \dfrac{21}{30} = \dfrac{7}{10} \end{aligned}")
           ],
           [
               b("Pay close attention to strict («<») versus inclusive («\\le») bounds in discrete distributions: «X = 2» is excluded in (i) but included in (ii).",
                 "தனித்த பரவல்களில் கண்டிப்பான («<») மற்றும் உள்ளடக்கிய («\\le») வரம்புகளைக் கவனிக்கவும்: (i)-இல் «X = 2» நீக்கப்படுகிறது, (ii)-இல் சேர்க்கப்படுகிறது.")
           ],
           b("(i) «\\frac{17}{30}», (ii) «\\frac{13}{30}», (iii) «\\frac{14}{30}» («\\frac{7}{15}»), (iv) «\\frac{21}{30}» («\\frac{7}{10}»).",
             "(i) «\\frac{17}{30}», (ii) «\\frac{13}{30}», (iii) «\\frac{14}{30}» («\\frac{7}{15}»), (iv) «\\frac{21}{30}» («\\frac{7}{10}»).")),

        # Example 11.11
        ex(11,
           [b("Find the constant «C» such that the function «f(x)=\\begin{cases}Cx^2&1<x<4 \\\\ 0&\\text{otherwise}\\end{cases}» is a density function, and compute (i) «P(1.5 < X < 3.5)» (ii) «P(X \\le 2)» (iii) «P(3 < X)».",
              "«f(x)=\\begin{cases}Cx^2&1<x<4 \\\\ 0&\\text{பிற மதிப்புகளுக்கு}\\end{cases}» எனும் சார்பு ஒரு அடர்த்தி சார்பு எனில் மாறிலி «C»-இன் மதிப்பு காண்க. மேலும் (i) «P(1.5 < X < 3.5)» (ii) «P(X \\le 2)» (iii) «P(3 < X)» ஆகியவற்றைக் காண்க.")],
           [
               b("Normalize «\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1» to find «C».",
                 "«\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1» எனக் கொண்டு «C»-ஐக் காண்க.",
                 r"\int_1^4 C x^2\,dx = C\left[\dfrac{x^3}{3}\right]_1^4 = C\left(\dfrac{64-1}{3}\right) = 21C = 1 \implies C = \dfrac{1}{21}"),
               b("Integrate «f(x) = \\frac{1}{21}x^2» over each requested interval.",
                 "கேட்கப்பட்ட இடைவெளிகளில் «f(x) = \\frac{1}{21}x^2»-ஐத் தொகையிடுக.",
                 r"\begin{aligned} \text{(i) } P(1.5 < X < 3.5) &= \dfrac{1}{21}\int_{1.5}^{3.5} x^2\,dx = \dfrac{3.5^3 - 1.5^3}{63} = \dfrac{42.875 - 3.375}{63} = \dfrac{39.5}{63} = \dfrac{79}{126} \\ \text{(ii) } P(X \le 2) &= \dfrac{1}{21}\int_1^2 x^2\,dx = \dfrac{2^3 - 1^3}{63} = \dfrac{7}{63} = \dfrac{1}{9} \\ \text{(iii) } P(3 < X) &= \dfrac{1}{21}\int_3^4 x^2\,dx = \dfrac{4^3 - 3^3}{63} = \dfrac{37}{63} \end{aligned}")
           ],
           [
               b("Since «X» is continuous, «P(X = a) = 0» for every single point «a», so «<» and «\\le» yield identical probabilities.",
                 "«X» தொடர்ச்சியான மாறி என்பதால் எந்தவொரு புள்ளியிலும் «P(X = a) = 0»; எனவே «<» மற்றும் «\\le» ஒரே நிகழ்தகவைத் தரும்.")
           ],
           b("«C = \\frac{1}{21}»; (i) «\\frac{79}{126}»; (ii) «\\frac{7}{63}» («\\frac{1}{9}»); (iii) «\\frac{37}{63}».",
             "«C = \\frac{1}{21}»; (i) «\\frac{79}{126}»; (ii) «\\frac{7}{63}» («\\frac{1}{9}»); (iii) «\\frac{37}{63}»."),
           figure=fig("ex11-11-pdf.svg",
                      "The density integrates to one. The shaded intervals give the three requested probabilities.",
                      "அடர்த்திச் சார்பின் மொத்தத் தொகையீடு ஒன்று. நிழலிட்ட இடைவெளிகள் கேட்கப்பட்ட மூன்று நிகழ்தகவுகளைக் காட்டுகின்றன.",
                      "Fig. 11.12–11.15. The density integrates to one. The shaded intervals give the three requested probabilities.",
                      "படம் 11.12–11.15. அடர்த்திச் சார்பின் மொத்தத் தொகையீடு ஒன்று. நிழலிட்ட இடைவெளிகள் கேட்கப்பட்ட மூன்று நிகழ்தகவுகளைக் காட்டுகின்றன.")),

        # Example 11.12
        ex(12,
           [b("If «X» is the random variable with probability density function «f(x)» given by, «f(x)=\\begin{cases}x-1&1\\le x<2 \\\\ -x+3&2\\le x<3 \\\\ 0&\\text{otherwise}\\end{cases}» find (i) the distribution function «F(x)» (ii) «P(1.5 \\le X \\le 2.5)».",
              "«f(x)=\\begin{cases}x-1&1\\le x<2 \\\\ -x+3&2\\le x<3 \\\\ 0&\\text{பிற மதிப்புகளுக்கு}\\end{cases}» என்பது சமவாய்ப்பு மாறி «X»-இன் நிகழ்தகவு அடர்த்தி சார்பு «f(x)» எனில் (i) பரவல் சார்பு «F(x)» (ii) «P(1.5 \\le X \\le 2.5)» ஆகியவற்றைக் காண்க.")],
           [
               b("Integrate «F(x) = \\int_{-\\infty}^x f(u)\\,du» over the four regions «x < 1», «1 \\le x < 2», «2 \\le x < 3», and «x \\ge 3».",
                 "«F(x) = \\int_{-\\infty}^x f(u)\\,du»-ஐ «x < 1», «1 \\le x < 2», «2 \\le x < 3», «x \\ge 3» ஆகிய நான்கு பகுதிகளில் தொகையிடுக.",
                 r"F(x) = \begin{cases} 0, & -\infty < x < 1 \\ \dfrac{(x-1)^2}{2}, & 1 \le x < 2 \\ 1 - \dfrac{(3-x)^2}{2}, & 2 \le x < 3 \\ 1, & 3 \le x < \infty \end{cases}"),
               b("Compute «P(1.5 \\le X \\le 2.5) = F(2.5) - F(1.5)».",
                 "«P(1.5 \\le X \\le 2.5) = F(2.5) - F(1.5)»-ஐக் கணக்கிடுக.",
                 r"P(1.5 \le X \le 2.5) = \left(1 - \dfrac{(3-2.5)^2}{2}\right) - \dfrac{(1.5-1)^2}{2} = \dfrac{1.75 - 0.25}{2} = 0.75")
           ],
           [
               b("The triangular PDF has base «2» and height «1», so total area is «\\frac{1}{2}(2)(1) = 1», and «F(x)» is continuous at «x = 1, 2, 3».",
                 "முக்கோண வடிவ அடர்த்திச் சார்பின் அடிப்பக்கம் «2», உயரம் «1» என்பதால் மொத்தப் பரப்பு «1»; «F(x)» என்பது «x = 1, 2, 3»-இல் தொடர்ச்சியானது.")
           ],
           b("(i) Piecewise «F(x)» above; (ii) «0.75».", "(i) மேலே உள்ள «F(x)»; (ii) «0.75»."),
           figure=fig("ex11-12-pdf-cdf.svg",
                      "The triangular density and its cumulative distribution. The cumulative probability rises from zero at 1 to one at 3.",
                      "முக்கோண அடர்த்திச் சார்பும் அதன் திரண்ட பரவல் சார்பும். திரண்ட நிகழ்தகவு 1-இல் பூச்சியத்திலிருந்து 3-இல் ஒன்று வரை உயர்கிறது.",
                      "Fig. 11.16–11.17. The triangular density and its cumulative distribution. The cumulative probability rises from zero at 1 to one at 3.",
                      "படம் 11.16–11.17. முக்கோண அடர்த்திச் சார்பும் அதன் திரண்ட பரவல் சார்பும். திரண்ட நிகழ்தகவு 1-இல் பூச்சியத்திலிருந்து 3-இல் ஒன்று வரை உயர்கிறது.")),

        # Example 11.13
        ex(13,
           [b("If «X» is the random variable with distribution function «F(x)» given by, «F(x)=\\begin{cases}0&x<0 \\\\ x&0\\le x<1 \\\\ 1&1\\le x\\end{cases}» then find (i) the probability density function «f(x)» (ii) «P(0.2 \\le X \\le 0.7)».",
              "ஒரு சமவாய்ப்பு மாறி «X»-இன் பரவல் சார்பு, «F(x)=\\begin{cases}0&x<0 \\\\ x&0\\le x<1 \\\\ 1&1\\le x\\end{cases}» எனில் (i) நிகழ்தகவு அடர்த்தி சார்பு «f(x)» (ii) «P(0.2 \\le X \\le 0.7)» ஆகியவற்றைக் காண்க.")],
           [
               b("Between the two corners, the slope of «F» is 1. Outside this interval the slope is 0. At the corners choose the endpoint values shown below.",
                 "இரு மூலைப் புள்ளிகளுக்கு இடையில் «F»-இன் சாய்வு 1. வெளியே சாய்வு 0. மூலைப் புள்ளிகளில் கீழே காட்டியபடி அடர்த்தியின் மதிப்புகளைத் தேர்ந்தெடுக்கலாம்.",
                 r"f(x) = \begin{cases} 1, & 0 \le x < 1 \\ 0, & \text{otherwise} \end{cases}"),
               b("Compute «P(0.2 \\le X \\le 0.7)» using either «F» or «f».",
                 "«F» அல்லது «f»-ஐப் பயன்படுத்தி «P(0.2 \\le X \\le 0.7)»-ஐக் காண்க.",
                 r"P(0.2 \le X \le 0.7) = F(0.7) - F(0.2) = 0.7 - 0.2 = 0.5")
           ],
           [
               b("This is the uniform distribution on «[0, 1]». Assigning «f(0)» and «f(1)» at the two boundary points does not affect any integral.",
                 "இது «[0, 1]»-இன் மீது சீரான பரவலாகும்; எல்லைப் புள்ளிகள் «0, 1»-இல் மதிப்பு எதுவாயினும் தொகையீடு மாறாது.")
           ],
           b("(i) «f(x) = 1» for «0 \\le x < 1» (0 otherwise); (ii) «0.5».",
             "(i) «0 \\le x < 1»-க்கு «f(x) = 1» (பிற இடங்களில் 0); (ii) «0.5».")),

        # Example 11.14
        ex(14,
           [b("The probability density function of random variable «X» is given by «f(x)=\\begin{cases}k&1\\le x\\le5 \\\\ 0&\\text{otherwise}\\end{cases}». Find (i) Distribution function (ii) «P(X < 3)» (iii) «P(2 < X < 4)» (iv) «P(3 \\le X)».",
              "சமவாய்ப்பு மாறி «X»-ன் நிகழ்தகவு அடர்த்தி சார்பு «f(x)=\\begin{cases}k&1\\le x\\le5 \\\\ 0&\\text{பிற மதிப்புகளுக்கு}\\end{cases}» எனில் (i) பரவல் சார்பு (ii) «P(X < 3)» (iii) «P(2 < X < 4)» (iv) «P(3 \\le X)».")],
           [
               b("Find «k» from «\\int_1^5 k\\,dx = 1», then integrate to obtain «F(x)».",
                 "«\\int_1^5 k\\,dx = 1» மூலம் «k»-ஐக் கண்டு, தொகையிட்டு «F(x)»-ஐப் பெறுக.",
                 r"4k = 1 \implies k = \dfrac{1}{4},\qquad F(x) = \begin{cases} 0, & x < 1 \\ \dfrac{x-1}{4}, & 1 \le x < 5 \\ 1, & x \ge 5 \end{cases}"),
               b("Evaluate (ii), (iii), and (iv).",
                 "(ii), (iii) மற்றும் (iv) மதிப்புகளைக் கணக்கிடுக.",
                 r"\begin{aligned} \text{(ii) } P(X < 3) &= F(3) = \dfrac{3-1}{4} = \dfrac{1}{2} \\ \text{(iii) } P(2 < X < 4) &= F(4) - F(2) = \dfrac{3}{4} - \dfrac{1}{4} = \dfrac{1}{2} \\ \text{(iv) } P(3 \le X) &= 1 - F(3) = 1 - \dfrac{1}{2} = \dfrac{1}{2} \end{aligned}")
           ],
           [
               b("«X» is uniformly distributed on «[1, 5]», so every subinterval of length «2» inside «[1, 5]» has probability «\\frac{2}{4} = \\frac{1}{2}».",
                 "«X» என்பது «[1, 5]»-இல் சீரான பரவல் கொண்டது; எனவே நீளம் «2» கொண்ட எந்த உட்பகுதி இடைவெளிக்கும் நிகழ்தகவு «\\frac{2}{4} = \\frac{1}{2}».")
           ],
           b("«k = \\frac{1}{4}»; (i) «F(x) = \\frac{x-1}{4}» on «[1, 5)»; (ii) «\\frac{1}{2}»; (iii) «\\frac{1}{2}»; (iv) «\\frac{1}{2}».",
             "«k = \\frac{1}{4}»; (i) «[1, 5)»-இல் «F(x) = \\frac{x-1}{4}»; (ii) «\\frac{1}{2}»; (iii) «\\frac{1}{2}»; (iv) «\\frac{1}{2}».")),

        # Example 11.15
        ex(15,
           [b("Let «X» be a random variable denoting the life time of an electrical equipment having probability density function «f(x)=\\begin{cases}ke^{-2x}&x>0 \\\\ 0&x\\le0\\end{cases}». Find (i) the value of «k» (ii) Distribution function (iii) «P(X < 2)» (iv) calculate the probability that «X» is at least for four unit of time (v) «P(X = 3)».",
              "ஒரு மின்சாதனத்தின் ஆயுட்காலத்தைக் குறிக்கும் சமவாய்ப்பு மாறி «X»-ன் நிகழ்தகவு அடர்த்தி சார்பு «f(x)=\\begin{cases}ke^{-2x}&x>0 \\\\ 0&x\\le0\\end{cases}» ஆகும். (i) «k»-ன் மதிப்பு காண்க (ii) பரவல் சார்பு (iii) «P(X < 2)» (iv) «X»-ன் குறைந்தபட்சம் நான்கு நேர அலகுகளுக்கான நிகழ்தகவு காண்க (v) «P(X = 3)».")],
           [
               b("Normalize «\\int_0^{\\infty} k e^{-2x}\\,dx = 1» to get «k», then find «F(x)».",
                 "«\\int_0^{\\infty} k e^{-2x}\\,dx = 1» மூலம் «k»-ஐக் கண்டு «F(x)»-ஐப் பெறுக.",
                 r"\begin{aligned} k\left[\dfrac{e^{-2x}}{-2}\right]_0^{\infty} &= \dfrac{k}{2} = 1 \implies k = 2 \\ F(x) &= \begin{cases} 0, & x \le 0 \\ 1 - e^{-2x}, & x > 0 \end{cases} \end{aligned}"),
               b("Evaluate (iii), (iv), and (v).",
                 "(iii), (iv) மற்றும் (v)-ஐக் கணக்கிடுக.",
                 r"\begin{aligned} \text{(iii) } P(X < 2) &= F(2) = 1 - e^{-4} \\ \text{(iv) } P(X \ge 4) &= 1 - F(4) = e^{-8} \\ \text{(v) } P(X = 3) &= 0 \quad (\text{continuous random variable}) \end{aligned}")
           ],
           [
               b("For any continuous distribution, the probability at a single point «X = 3» is always «0», even though «f(3) = 2e^{-6} > 0».",
                 "எந்தவொரு தொடர்ச்சியான பரவலிலும் «f(3) > 0» ஆக இருந்தாலும் ஒரு தனிப் புள்ளியில் நிகழ்தகவு «P(X = 3) = 0» ஆகும்.")
           ],
           b("(i) «k = 2»; (ii) «F(x) = 1 - e^{-2x}» («x > 0»); (iii) «1 - e^{-4}»; (iv) «e^{-8}»; (v) «0».",
             "(i) «k = 2»; (ii) «F(x) = 1 - e^{-2x}» («x > 0»); (iii) «1 - e^{-4}»; (iv) «e^{-8}»; (v) «0».")),

        # Example 11.16
        ex(16,
           [b("Suppose that «f(x)» given below represents a probability mass function, «\\begin{array}{c|cccccc}x & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline f(x) & c^2 & 2c^2 & 3c^2 & 4c^2 & c & 2c\\end{array}». Find (i) the value of «c» (ii) Mean and variance.",
              "கீழ்க்காணும் சார்பு ஒரு நிகழ்தகவு நிறை சார்பினைக் குறிக்கிறது என்க. «\\begin{array}{c|cccccc}x & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline f(x) & c^2 & 2c^2 & 3c^2 & 4c^2 & c & 2c\\end{array}» (i) «c»-ன் மதிப்பு (ii) சராசரி மற்றும் பரவற்படி காண்க.")],
           [
               b("Set «\\sum f(x) = 1» and solve the quadratic for «c > 0».",
                 "«\\sum f(x) = 1» எனக் கொண்டு «c > 0» மதிப்பைக் காண்க.",
                 r"10c^2 + 3c - 1 = 0 \implies (5c - 1)(2c + 1) = 0 \implies c = \dfrac{1}{5}\quad (\text{since } f(x) \ge 0)"),
               b("Compute «E(X) = \\sum x f(x)» and «\\text{Var}(X) = E(X^2) - (E(X))^2».",
                 "«E(X) = \\sum x f(x)» மற்றும் «\\text{Var}(X) = E(X^2) - (E(X))^2» ஆகியவற்றைக் கணக்கிடுக.",
                 r"\begin{aligned} E(X) &= 1\left(\dfrac{1}{25}\right) + 2\left(\dfrac{2}{25}\right) + 3\left(\dfrac{3}{25}\right) + 4\left(\dfrac{4}{25}\right) + 5\left(\dfrac{5}{25}\right) + 6\left(\dfrac{10}{25}\right) = \dfrac{115}{25} = 4.6 \\ E(X^2) &= \dfrac{1 + 8 + 27 + 64 + 125 + 360}{25} = \dfrac{585}{25} = 23.4 \\ \text{Var}(X) &= 23.4 - (4.6)^2 = 23.4 - 21.16 = 2.24 \end{aligned}")
           ],
           [
               b("The negative root «c = -\\frac{1}{2}» is rejected because «f(5) = c» must be nonnegative.",
                 "«f(5) = c \\ge 0» ஆக இருக்க வேண்டியதால் எதிர்ம மூலம் «c = -\\frac{1}{2}» நிராகரிக்கப்படுகிறது.")
           ],
           b("(i) «c = \\frac{1}{5}»; (ii) Mean «= 4.6», Variance «= 2.24».",
             "(i) «c = \\frac{1}{5}»; (ii) சராசரி «= 4.6», மாறுபாட்டு அளவை «= 2.24».")),

        # Example 11.17
        ex(17,
           [b("Two balls are chosen randomly from an urn containing 8 white and 4 black balls. Suppose that we win ₹20 for each black ball selected and we lose ₹10 for each white ball selected. Find the expected winning amount and variance.",
              "8 வெள்ளை மற்றும் 4 கருப்பு பந்துகள் கொண்ட ஒரு கூடையிலிருந்து இரு பந்துகள் சமவாய்ப்பு முறையில் தேர்ந்தெடுக்கப்படுகின்றன. தேர்ந்தெடுக்கப்படும் ஒவ்வொரு கருப்பு பந்துக்கும் ₹20 வெல்லும் தொகையாகவும் தேர்ந்தெடுக்கப்படும் ஒவ்வொரு வெள்ளை பந்துக்கும் ₹10 தோற்கும் தொகையாகவும் கருதுக. எதிர்பார்க்கப்படும் வெல்லும் தொகை மற்றும் பரவற்படி காண்க.")],
           [
               b("Find the PMF of winning amount «X \\in \\{40, 10, -20\\}» out of «\\binom{12}{2} = 66» pairs.",
                 "மொத்த «\\binom{12}{2} = 66» இணைகளில் «X \\in \\{40, 10, -20\\}»-க்கான நிகழ்தகவு நிறைச் சார்பைக் காண்க.",
                 r"f(40) = \dfrac{\binom{4}{2}}{66} = \dfrac{6}{66},\qquad f(10) = \dfrac{\binom{4}{1}\binom{8}{1}}{66} = \dfrac{32}{66},\qquad f(-20) = \dfrac{\binom{8}{2}}{66} = \dfrac{28}{66}"),
               b("Compute «E(X)» and «\\text{Var}(X) = E(X^2) - (E(X))^2».",
                 "«E(X)» மற்றும் «\\text{Var}(X) = E(X^2) - (E(X))^2»-ஐக் கணக்கிடுக.",
                 r"\begin{aligned} E(X) &= 40\left(\dfrac{6}{66}\right) + 10\left(\dfrac{32}{66}\right) - 20\left(\dfrac{28}{66}\right) = \dfrac{240 + 320 - 560}{66} = 0 \\ E(X^2) &= 1600\left(\dfrac{6}{66}\right) + 100\left(\dfrac{32}{66}\right) + 400\left(\dfrac{28}{66}\right) = \dfrac{24000}{66} = \dfrac{4000}{11} \\ \text{Var}(X) &= \dfrac{4000}{11} - 0^2 = \dfrac{4000}{11} \end{aligned}")
           ],
           [
               b("Because «E(X) = 0», the game is fair in expectation, while the variance «\\frac{4000}{11} \\approx 363.64» measures the spread of payouts.",
                 "«E(X) = 0» என்பதால் எதிர்பார்ப்பு அடிப்படையில் இது சமமான விளையாட்டு; மாறுபாட்டு அளவை «\\frac{4000}{11}» சிதறலைக் குறிக்கிறது.")
           ],
           b("«E(X) = 0», «\\text{Var}(X) = \\frac{4000}{11}».",
             "«E(X) = 0», «\\text{Var}(X) = \\frac{4000}{11}».")),

        # Example 11.18
        ex(18,
           [b("Find the mean and variance of a random variable «X», whose probability density function is «f(x)=\\begin{cases}\\lambda e^{-\\lambda x}&x\\ge0 \\\\ 0&\\text{otherwise}\\end{cases}».",
              "«f(x)=\\begin{cases}\\lambda e^{-\\lambda x}&x\\ge0 \\\\ 0&\\text{பிற மதிப்புகளுக்கு}\\end{cases}» எனும் நிகழ்தகவு அடர்த்தி சார்பு உள்ள ஒரு சமவாய்ப்பு மாறி «X»-க்கு சராசரி மற்றும் பரவற்படி காண்க.")],
           [
               b("A probability density of this form requires «\\lambda>0». Compute «E(X) = \\int_0^{\\infty} x \\lambda e^{-\\lambda x}\\,dx» using the Gamma integral «\\int_0^{\\infty} x^n e^{-a x}\\,dx = \\frac{n!}{a^{n+1}}».",
                 "இச்சார்பு நிகழ்தகவு அடர்த்தியாக அமைய «\\lambda>0» தேவை. காமாத் தொகையிடல் «\\int_0^{\\infty} x^n e^{-a x}\\,dx = \\frac{n!}{a^{n+1}}» பயன்படுத்தி «E(X)»-ஐக் காண்க.",
                 r"E(X) = \lambda \int_0^{\infty} x e^{-\lambda x}\,dx = \lambda \cdot \dfrac{1!}{\lambda^2} = \dfrac{1}{\lambda}"),
               b("Compute «E(X^2)» and «\\text{Var}(X) = E(X^2) - (E(X))^2».",
                 "«E(X^2)» மற்றும் «\\text{Var}(X) = E(X^2) - (E(X))^2»-ஐக் கணக்கிடுக.",
                 r"\begin{aligned} E(X^2) &= \lambda \int_0^{\infty} x^2 e^{-\lambda x}\,dx = \lambda \cdot \dfrac{2!}{\lambda^3} = \dfrac{2}{\lambda^2} \\ \text{Var}(X) &= \dfrac{2}{\lambda^2} - \left(\dfrac{1}{\lambda}\right)^2 = \dfrac{1}{\lambda^2} \end{aligned}")
           ],
           [
               b("This is the exponential distribution with rate «\\lambda > 0», where mean and standard deviation are both equal to «\\frac{1}{\\lambda}».",
                 "இது «\\lambda > 0» வீதம் கொண்ட அடுக்குப் பரவலாகும்; இதன் சராசரியும் திட்ட விலக்கமும் «\\frac{1}{\\lambda}» எனச் சமமாக இருக்கும்.")
           ],
           b("Mean «= \\frac{1}{\\lambda}», Variance «= \\frac{1}{\\lambda^2}».",
             "சராசரி «= \\frac{1}{\\lambda}», மாறுபாட்டு அளவை «= \\frac{1}{\\lambda^2}».")),

        # Example 11.19
        ex(19,
           [b("Find the binomial distribution for each of the following: (i) Five fair coins are tossed once and «X» denotes the number of heads. (ii) A fair die is rolled 10 times and «X» denotes the number of times 4 appeared.",
              "பின்வருவனவற்றிற்கு ஈருறுப்பு பரவல் காணவும். (i) ஐந்து சீரான நாணயங்கள் ஒரு முறை சுண்டப்படுகின்றன மற்றும் தலைகளின் எண்ணிக்கையை «X» குறிக்கிறது என்க. (ii) ஒரு சீரான பகடை 10 முறை உருட்டப்படுகிறது மற்றும் எண் 4 தோன்றுவதின் எண்ணிக்கையை «X» குறிக்கிறது என்க.")],
           [
               b("For (i), «n = 5» independent fair-coin tosses have «p = \\frac{1}{2}» and «q = 1 - p = \\frac{1}{2}».",
                 "(i)-இல் «n = 5» சார்பற்ற சுண்டல்களில் «p = \\frac{1}{2}», «q = \\frac{1}{2}».",
                 r"X \sim B\left(5, \dfrac{1}{2}\right),\qquad f(x) = \binom{5}{x}\left(\dfrac{1}{2}\right)^5,\quad x = 0, 1, 2, 3, 4, 5"),
               b("For (ii), «n = 10» independent die rolls have «p = \\frac{1}{6}» and «q = \\frac{5}{6}».",
                 "(ii)-இல் «n = 10» சார்பற்ற உருட்டல்களில் «p = \\frac{1}{6}», «q = \\frac{5}{6}».",
                 r"X \sim B\left(10, \dfrac{1}{6}\right),\qquad f(x) = \binom{10}{x}\left(\dfrac{1}{6}\right)^x\left(\dfrac{5}{6}\right)^{10-x},\quad x = 0, 1, \dots, 10")
           ],
           [
               b("Each case satisfies the binomial conditions: fixed «n» independent Bernoulli trials with constant success probability «p».",
                 "இரு நிகழ்வுகளிலும் மாறாத «n» சார்பற்ற முயற்சிகளும் மாறாத வெற்றி நிகழ்தகவு «p»-உம் உள்ளதால் ஈருறுப்புப் பரவல் பொருந்தும்.")
           ],
           b("(i) «f(x) = \\binom{5}{x}\\left(\\frac{1}{2}\\right)^5» («x=0,\\dots,5»); (ii) «f(x) = \\binom{10}{x}\\left(\\frac{1}{6}\\right)^x\\left(\\frac{5}{6}\\right)^{10-x}» («x=0,\\dots,10»).",
             "(i) «f(x) = \\binom{5}{x}\\left(\\frac{1}{2}\\right)^5» («x=0,\\dots,5»); (ii) «f(x) = \\binom{10}{x}\\left(\\frac{1}{6}\\right)^x\\left(\\frac{5}{6}\\right)^{10-x}» («x=0,\\dots,10»).")),

        # Example 11.20
        ex(20,
           [b("A multiple choice examination has ten questions, each question has four distractors with exactly one correct answer. Suppose a student answers by guessing and if «X» denotes the number of correct answers, find (i) binomial distribution, (ii) probability that the student will get seven correct answers, (iii) the probability of getting at least one correct answer.",
              "பத்து வினாக்கள் கொண்ட ஒரு பலவாய்ப்புத் தேர்வில், ஒவ்வொரு வினாவிற்கும் நான்கு கவனச் சிதறல் விடைகளில் ஒன்று சரியான விடையாகும். ஊகத்தின் அடிப்படையில் ஒரு மாணவர் விடையளிக்கிறார் என்க. சரியான விடைகளின் எண்ணிக்கையை «X» குறிக்கிறது எனில், (i) ஈருறுப்பு பரவல் (ii) மாணவர் ஏழு சரியான விடைகள் அளிப்பதற்கான நிகழ்தகவு (iii) குறைந்தபட்சம் ஒரு விடை சரியானதாக இருக்க நிகழ்தகவு ஆகியவற்றைக் காண்க.")],
           [
               b("The printed solution counts four choices in total, one correct. With «n = 10» independent uniform guesses, «p = \\frac{1}{4}» and «q = \\frac{3}{4}», write the binomial PMF.",
                 "«n = 10» சார்பற்ற ஊகிப்புகளில் «p = \\frac{1}{4}», «q = \\frac{3}{4}» எனக் கொண்டு ஈருறுப்புப் பரவலை எழுதுக.",
                 r"X \sim B\left(10, \dfrac{1}{4}\right),\qquad f(x) = \binom{10}{x}\left(\dfrac{1}{4}\right)^x\left(\dfrac{3}{4}\right)^{10-x},\quad x = 0, 1, \dots, 10"),
               b("Evaluate (ii) «P(X = 7)» and (iii) «P(X \\ge 1) = 1 - P(X = 0)».",
                 "(ii) «P(X = 7)» மற்றும் (iii) «P(X \\ge 1) = 1 - P(X = 0)» ஆகியவற்றைக் கணக்கிடுக.",
                 r"\begin{aligned} \text{(ii) } P(X = 7) &= \binom{10}{7}\left(\dfrac{1}{4}\right)^7\left(\dfrac{3}{4}\right)^3 = 120\left(\dfrac{3^3}{4^{10}}\right) \\ \text{(iii) } P(X \ge 1) &= 1 - \binom{10}{0}\left(\dfrac{1}{4}\right)^0\left(\dfrac{3}{4}\right)^{10} = 1 - \left(\dfrac{3}{4}\right)^{10} \end{aligned}")
           ],
           [
               b("In standard assessment terminology, four distractors plus one correct answer would make five choices. Under that reading use «p=1/5» in the same binomial formula: «P(X=7)=120(1/5)^7(4/5)^3» and «P(X\\ge1)=1-(4/5)^{10}».",
                 "பாடநூலின் கணக்கில் நான்கு விடைகளில் ஒன்று சரி. நான்கு தவறான விடைகளுடன் மேலும் ஒரு சரியான விடை எனக் கொண்டால் «p=1/5». அப்போது «P(X=7)=120(1/5)^7(4/5)^3» மற்றும் «P(X\\ge1)=1-(4/5)^{10}».")
           ],
           b("(i) «f(x) = \\binom{10}{x}\\left(\\frac{1}{4}\\right)^x\\left(\\frac{3}{4}\\right)^{10-x}»; (ii) «120\\left(\\frac{3^3}{4^{10}}\\right)»; (iii) «1 - \\left(\\frac{3}{4}\\right)^{10}».",
             "(i) «f(x) = \\binom{10}{x}\\left(\\frac{1}{4}\\right)^x\\left(\\frac{3}{4}\\right)^{10-x}»; (ii) «120\\left(\\frac{3^3}{4^{10}}\\right)»; (iii) «1 - \\left(\\frac{3}{4}\\right)^{10}»."),
           assessmentHold=["en"], assessmentOverlay=True),

        # Example 11.21
        ex(21,
           [b("The mean and variance of a binomial variate «X» are respectively 2 and 1.5. Find (i) «P(X = 0)», (ii) «P(X = 1)», (iii) «P(X \\ge 1)».",
              "ஓர் ஈருறுப்பு மாறி «X» யின் சராசரி மற்றும் பரவற்படி முறையே 2 மற்றும் 1.5 ஆகும். காண்க (i) «P(X = 0)» (ii) «P(X = 1)» (iii) «P(X \\ge 1)» ஆகியவற்றைக் காண்க.")],
           [
               b("Recover «q, p, n» from «np = 2» and «npq = 1.5».",
                 "«np = 2» மற்றும் «npq = 1.5» ஆகியவற்றிலிருந்து «q, p, n» மதிப்புகளைக் காண்க.",
                 r"q = \dfrac{npq}{np} = \dfrac{1.5}{2} = \dfrac{3}{4} \implies p = 1 - \dfrac{3}{4} = \dfrac{1}{4},\qquad n = \dfrac{2}{1/4} = 8"),
               b("Evaluate (i), (ii), and (iii) using «X \\sim B(8, \\frac{1}{4})».",
                 "«X \\sim B(8, \\frac{1}{4})» கொண்டு (i), (ii), (iii)-ஐக் கணக்கிடுக.",
                 r"\begin{aligned} \text{(i) } P(X = 0) &= \binom{8}{0}\left(\dfrac{1}{4}\right)^0\left(\dfrac{3}{4}\right)^8 = \left(\dfrac{3}{4}\right)^8 \\ \text{(ii) } P(X = 1) &= \binom{8}{1}\left(\dfrac{1}{4}\right)^1\left(\dfrac{3}{4}\right)^7 = 2\left(\dfrac{3}{4}\right)^7 \\ \text{(iii) } P(X \ge 1) &= 1 - P(X = 0) = 1 - \left(\dfrac{3}{4}\right)^8 \end{aligned}")
           ],
           [
               b("Since «q = \\frac{\\text{Var}(X)}{\\text{Mean}} = \\frac{3}{4} \\in (0, 1)» and «n = 8» is a positive integer, the parameters define a valid binomial distribution.",
                 "«q = \\frac{3}{4} \\in (0, 1)» மற்றும் «n = 8» ஒரு மிகை முழு எண் என்பதால் இவை முறையான ஈருறுப்புப் பரவலைத் தருகின்றன.")
           ],
           b("(i) «\\left(\\frac{3}{4}\\right)^8», (ii) «2\\left(\\frac{3}{4}\\right)^7», (iii) «1 - \\left(\\frac{3}{4}\\right)^8».",
             "(i) «\\left(\\frac{3}{4}\\right)^8», (ii) «2\\left(\\frac{3}{4}\\right)^7», (iii) «1 - \\left(\\frac{3}{4}\\right)^8».")),

        # Example 11.22
        ex(22,
           [b("On the average, 20% of the products manufactured by ABC Company are found to be defective. If we select 6 of these products at random and «X» denotes the number of defective products, find the probability that (i) two products are defective, (ii) at most one product is defective, (iii) at least two products are defective.",
              "ABC குழுமம் தயாரிக்கும் பொருட்களில் சராசரியாக, 20% பொருட்கள் குறைபாடுள்ளவை எனக் கண்டறியப்பட்டது. சமவாய்ப்பு முறையில் இதிலிருந்து 6 பொருட்கள் தேர்ந்தெடுக்கப்படுகிறது. மேலும் குறைபாடுள்ள பொருட்களின் எண்ணிக்கையை «X» குறித்தால் (i) இரு பொருட்கள் குறைபாடுள்ளவை (ii) அதிகபட்சம் ஒரு பொருள் குறைபாடுள்ளது (iii) குறைந்தபட்சம் இரு பொருட்கள் குறைபாடுள்ளவை. ஆகியவற்றிற்கான நிகழ்தகவு காண்க.")],
           [
               b("With «n = 6», «p = \\frac{20}{100} = \\frac{1}{5}», and «q = \\frac{4}{5}», we have «X \\sim B(6, \\frac{1}{5})».",
                 "«n = 6», «p = \\frac{20}{100} = \\frac{1}{5}», «q = \\frac{4}{5}» எனில் «X \\sim B(6, \\frac{1}{5})».",
                 r"f(x) = \binom{6}{x}\left(\dfrac{1}{5}\right)^x\left(\dfrac{4}{5}\right)^{6-x},\quad x = 0, 1, \dots, 6"),
               b("Compute (i) «P(X = 2)», (ii) «P(X \\le 1) = P(X=0)+P(X=1)», and (iii) «P(X \\ge 2) = 1 - P(X \\le 1)».",
                 "(i) «P(X = 2)», (ii) «P(X \\le 1)», (iii) «P(X \\ge 2)» ஆகியவற்றைக் கணக்கிடுக.",
                 r"\begin{aligned} \text{(i) } P(X = 2) &= \binom{6}{2}\left(\dfrac{1}{5}\right)^2\left(\dfrac{4}{5}\right)^4 = 15\left(\dfrac{4^4}{5^6}\right) \\ \text{(ii) } P(X \le 1) &= \left(\dfrac{4}{5}\right)^6 + 6\left(\dfrac{1}{5}\right)\left(\dfrac{4}{5}\right)^5 = \left(\dfrac{4}{5}\right)^5\left(\dfrac{4}{5} + \dfrac{6}{5}\right) = 2\left(\dfrac{4}{5}\right)^5 \\ \text{(iii) } P(X \ge 2) &= 1 - P(X \le 1) = 1 - 2\left(\dfrac{4}{5}\right)^5 \end{aligned}")
           ],
           [
               b("The printed solution assumes independent selections. For example, if a batch has ten products, two of them defective, selecting six without replacement gives a different probability for selecting both defective products.",
                 "அச்சிட்ட தீர்வு தேர்வுகள் சார்பற்றவை எனக் கருதுகிறது. எடுத்துக்காட்டாக, பத்துப் பொருட்களில் இரண்டு குறைபாடுள்ளவை எனில், மீண்டும் சேர்க்காமல் ஆறு பொருட்களைத் தேர்ந்தெடுக்கும்போது குறைபாடுள்ள இரண்டும் தேர்வாகும் நிகழ்தகவு வேறுபடும்.",
                 r"\dfrac{\binom{2}{2}\binom{8}{4}}{\binom{10}{6}}=\dfrac13\ne\dfrac{3840}{15625}"),
               b("Notice how factoring out «\\left(\\frac{4}{5}\\right)^5» in (ii) simplifies «\\frac{4}{5} + \\frac{6}{5} = 2» cleanly.",
                 "(ii)-இல் «\\left(\\frac{4}{5}\\right)^5»-ஐப் பொதுவாக எடுப்பதால் «\\frac{4}{5} + \\frac{6}{5} = 2» என எளிதாகச் சுருங்குகிறது."),
           ],
           b("(i) «15\\left(\\frac{4^4}{5^6}\\right)», (ii) «2\\left(\\frac{4}{5}\\right)^5», (iii) «1 - 2\\left(\\frac{4}{5}\\right)^5».",
             "(i) «15\\left(\\frac{4^4}{5^6}\\right)», (ii) «2\\left(\\frac{4}{5}\\right)^5», (iii) «1 - 2\\left(\\frac{4}{5}\\right)^5»."), assessmentHold=["en", "ta"]),
    ]
