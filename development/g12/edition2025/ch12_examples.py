"""Chapter 12 Discrete Mathematics: Worked Examples 12.1–12.19 (2025 TN edition, Vol. 2)."""
from content import block as b, pair as p

INV = {
    1: (227, 240), 2: (229, 242), 3: (229, 243), 4: (229, 243), 5: (230, 244),
    6: (230, 244), 7: (231, 244), 8: (232, 246), 9: (234, 248), 10: (234, 249),
    11: (238, 252), 12: (240, 255), 13: (240, 255), 14: (240, 256), 15: (241, 256),
    16: (242, 257), 17: (247, 263), 18: (247, 264), 19: (248, 264),
}


def ex(n, prompt, quick, deep, answer, **extra):
    en_p, ta_p = INV[n]
    return dict(
        id=f"g12-ch12-example-12.{n}",
        chapter=12,
        exercise="12.examples",
        kind="textbook-example",
        key=f"12.{n}",
        pages=p(en_p, ta_p),
        volume=2,
        pdfOffset=4,
        prompt=prompt,
        quick=quick,
        deep=deep,
        answer=answer,
        **(dict(assessmentHold=["en", "ta"]) if n in (11,) else {}),
        **extra,
    )


def records():
    return [
        # Example 12.1
        ex(1,
           [b("Examine the binary operation (closure property) of the following operations on the respective sets (if it is not, make it binary): «a * b = a + 3ab - 5b^2;\\; \\forall a, b \\in \\mathbb{Z}»",
              "கீழ்க்காணும் ஈருறுப்புச் செயலிகள், அதற்குரிய கணங்களில் அடைவுப் பண்பைப் பெற்றுள்ளதா என்பதைச் சோதிக்க. அவ்வாறில்லாதவற்றிற்கு ஈருறுப்புச் செயலியின் நிபந்தனையை நிறைவேற்றும் முறையைக் காண்க. «a * b = a + 3ab - 5b^2;\\; \\forall a, b \\in \\mathbb{Z}»")],
           [
               b("Since multiplication «\\times» is closed on «\\mathbb{Z}», for any «a, b \\in \\mathbb{Z}» both «ab» and «b^2» are integers.",
                 "«\\mathbb{Z}»-இல் பெருக்கல் «\\times» அடைவுப் பண்புடையது என்பதால், «a, b \\in \\mathbb{Z}» எனில் «ab» மற்றும் «b^2» முழு எண்களாகும்.",
                 r"a, b \in \mathbb{Z} \implies ab \in \mathbb{Z} \text{ and } b^2 \in \mathbb{Z}"),
               b("Since addition «+» and subtraction «-» are closed on «\\mathbb{Z}», «3ab = ab+ab+ab», «5b^2», and hence «a + 3ab - 5b^2» belong to «\\mathbb{Z}».",
                 "«\\mathbb{Z}»-இல் கூட்டல் «+» மற்றும் கழித்தல் «-» ஆகியவை அடைவுப் பண்புடையவை என்பதால், «3ab», «5b^2» மற்றும் «a + 3ab - 5b^2» ஆகியவையும் «\\mathbb{Z}»-இல் அமையும்.",
                 r"a * b = a + 3ab - 5b^2 \in \mathbb{Z}\quad \forall a, b \in \mathbb{Z}")
           ],
           [
               b("Every polynomial in «a» and «b» with integer coefficients maps «\\mathbb{Z} \\times \\mathbb{Z}» into «\\mathbb{Z}» and produces a unique integer output, so «*» is already a binary operation on «\\mathbb{Z}».",
                 "முழு எண் கெழுக்களைக் கொண்ட «a, b» பல்லுறுப்புக்கோவை «\\mathbb{Z} \\times \\mathbb{Z}»-இல் இருந்து «\\mathbb{Z}»-க்கு ஒரு தனித்த முழு எண்ணைத் தருவதால் «*» ஏற்கனவே «\\mathbb{Z}»-இன் மீது ஓர் ஈருறுப்புச் செயலியாகும்.")
           ],
           b("«*» is a binary operation on «\\mathbb{Z}».", "«*» என்பது «\\mathbb{Z}»-இன் மீது ஓர் ஈருறுப்புச் செயலி ஆகும்.")),

        # Example 12.2
        ex(2,
           [b("Verify the (i) closure property, (ii) commutative property, (iii) associative property (iv) existence of identity and (v) existence of inverse for the arithmetic operation «+» on «\\mathbb{Z}».",
              "«\\mathbb{Z}» என்ற கணத்தில் ‘«+»’ என்ற ஈருறுப்புச் செயலி கொண்டு (i) அடைவுப் பண்பு (ii) பரிமாற்றுப் பண்பு (iii) சேர்ப்புப் பண்பு (iv) சமனிப் பண்பு மற்றும் (v) எதிர்மறைப் பண்பு ஆகியவைகளைப் பெற்றுள்ளதா எனச் சரிபார்க்க.")],
           [
               b("Check closure, commutativity, and associativity for arbitrary «m, n, p \\in \\mathbb{Z}».",
                 "ஏதேனும் «m, n, p \\in \\mathbb{Z}»-க்கு அடைவு, பரிமாற்று மற்றும் சேர்ப்புப் பண்புகளைச் சரிபார்க்க.",
                 r"\begin{aligned} \text{(i) Closure: } & m + n \in \mathbb{Z} \implies + \text{ is binary on } \mathbb{Z}. \\ \text{(ii) Commutative: } & m + n = n + m \implies + \text{ is commutative.} \\ \text{(iii) Associative: } & m + (n + p) = (m + n) + p \implies + \text{ is associative.} \end{aligned}"),
               b("Check existence of identity «e \\in \\mathbb{Z}» and inverse «m^{\\prime} \\in \\mathbb{Z}».",
                 "சமனி உறுப்பு «e \\in \\mathbb{Z}» மற்றும் நேர்மாறு உறுப்பு «m^{\\prime} \\in \\mathbb{Z}» ஆகியவற்றின் இருப்பைச் சரிபார்க்க.",
                 r"\begin{aligned} \text{(iv) Identity: } & m + e = e + m = m \implies e = 0 \in \mathbb{Z}. \\ \text{(v) Inverse: } & m + m^{\prime} = m^{\prime} + m = 0 \implies m^{\prime} = -m \in \mathbb{Z}. \end{aligned}")
           ],
           [
               b("All five requested properties hold under usual addition on «\\mathbb{Z}», so «(\\mathbb{Z}, +)» is an abelian group with additive identity «0» and additive inverse «-m» for each «m \\in \\mathbb{Z}».",
                 "சாதாரணக் கூட்டலின் கீழ் «\\mathbb{Z}» ஐந்து பண்புகளையும் நிறைவு செய்வதால் «(\\mathbb{Z}, +)» ஓர் ஏபல் குலமாகும்; சமனி «0», «m»-இன் நேர்மாறு «-m».")
           ],
           b("All five properties hold; identity is «0» and the inverse of «m» is «-m».",
             "ஐந்து பண்புகளும் நிறைவுறுகின்றன; சமனி உறுப்பு «0» மற்றும் «m»-இன் நேர்மாறு «-m».",
             r"e = 0,\qquad m^{\prime} = -m")),

        # Example 12.3
        ex(3,
           [b("Verify the (i) closure property, (ii) commutative property, (iii) associative property (iv) existence of identity and (v) existence of inverse for the arithmetic operation «-» on «\\mathbb{Z}».",
              "«\\mathbb{Z}»-ன் மீது இயற்கணித செயலி ‘«-»’ ஆனது (i) அடைவுப் பண்பு (ii) பரிமாற்றுப் பண்பு (iii) சேர்ப்புப் பண்பு (iv) சமனிப் பண்பு மற்றும் (v) எதிர்மறைப் பண்பு ஆகியவைகளை கொண்டுள்ளதா எனச் சரிபார்க்க.")],
           [
               b("Check closure, and disprove commutativity and associativity using counterexamples.",
                 "அடைவுப் பண்பைச் சரிபார்த்து, எதிர் எடுத்துக்காட்டுகள் மூலம் பரிமாற்று மற்றும் சேர்ப்புப் பண்புகள் இல்லையெனக் காட்டுக.",
                 r"\begin{aligned} \text{(i) Closure: } & m - n \in \mathbb{Z}\;\forall m, n \in \mathbb{Z} \implies - \text{ is binary on } \mathbb{Z}. \\ \text{(ii) Not commutative: } & 4 - 5 = -1 \neq 1 = 5 - 4. \\ \text{(iii) Not associative: } & (4 - 5) - 7 = -8 \neq 6 = 4 - (5 - 7). \end{aligned}"),
               b("Examine identity «e» and inverse.",
                 "சமனி உறுப்பு «e» மற்றும் நேர்மாறு உறுப்பு உள்ளதா என ஆராய்க.",
                 r"\begin{aligned} \text{(iv) Identity: } & m - e = m \implies e = 0,\text{ but } 0 - m = -m \neq m \text{ for } m \neq 0. \\ \text{(v) Inverse: } & \text{Since no identity exists, no inverse exists.} \end{aligned}")
           ],
           [
               b("Even though «0» acts as a right identity («m - 0 = m»), it is not a two-sided identity because «0 - m = -m \\neq m» for «m \\neq 0». Without an identity element, inverses cannot be defined.",
                 "«0» என்பது வலது சமனியாக («m - 0 = m») செயல்பட்டாலும், «m \\neq 0» எனில் «0 - m = -m \\neq m» என்பதால் இருபக்கச் சமனி இல்லை; சமனி இல்லாததால் நேர்மாறும் இல்லை.")
           ],
           b("Closed on «\\mathbb{Z}»; not commutative, not associative, no identity, and no inverse.",
             "«\\mathbb{Z}»-இன் மீது அடைவு பெறும்; பரிமாற்று, சேர்ப்பு, சமனி மற்றும் நேர்மாறுப் பண்புகள் இல்லை.")),

        # Example 12.4
        ex(4,
           [b("Verify the (i) closure property, (ii) commutative property, (iii) associative property (iv) existence of identity and (v) existence of inverse for the arithmetic operation «+» on «\\mathbb{Z}_e» = the set of all even integers.",
              "«\\mathbb{Z}_e»-ன் மீது «+» என்ற ஈருறுப்புச் செயலி (i) அடைவுப் பண்பு (ii) பரிமாற்றுப் பண்பு (iii) சேர்ப்புப் பண்பு (iv) சமனிப் பண்பு மற்றும் (v) எதிர்மறைப் பண்பு ஆகியவைகளை பெற்றுள்ளதா எனச் சரிபார்க்க. இங்கு «\\mathbb{Z}_e» = அனைத்து இரட்டை முழுக்களின் கணம்.")],
           [
               b("Represent «\\mathbb{Z}_e = \\{2k \\mid k \\in \\mathbb{Z}\\}». Let «x = 2m, y = 2n, z = 2p» with «m, n, p \\in \\mathbb{Z}».",
                 "«\\mathbb{Z}_e = \\{2k \\mid k \\in \\mathbb{Z}\\}» என்க. «x = 2m, y = 2n, z = 2p» («m, n, p \\in \\mathbb{Z}») எனக் கொள்க.",
                 r"\begin{aligned} \text{(i) Closure: } & x + y = 2(m + n) \in \mathbb{Z}_e. \\ \text{(ii) Commutative: } & x + y = 2(m+n) = 2(n+m) = y + x. \\ \text{(iii) Associative: } & (x + y) + z = x + (y + z). \end{aligned}"),
               b("Find the identity and inverse in «\\mathbb{Z}_e».",
                 "«\\mathbb{Z}_e»-இல் சமனி மற்றும் நேர்மாறு உறுப்புகளைக் காண்க.",
                 r"\begin{aligned} \text{(iv) Identity: } & 2k + 0 = 0 + 2k = 2k,\text{ and } 0 = 2(0) \in \mathbb{Z}_e \implies e = 0. \\ \text{(v) Inverse: } & 2k + (-2k) = 0,\text{ and } -2k = 2(-k) \in \mathbb{Z}_e \implies x^{\prime} = -x. \end{aligned}")
           ],
           [
               b("Since «0» is an even integer and the negative of any even integer is even, «(\\mathbb{Z}_e, +)» satisfies all five properties.",
                 "«0» ஓர் இரட்டை முழு எண் என்பதாலும், எந்தவொரு இரட்டை முழு எண்ணின் எதிர்மமும் இரட்டை எண் என்பதாலும் «(\\mathbb{Z}_e, +)» ஐந்து பண்புகளையும் நிறைவு செய்கிறது.")
           ],
           b("All five properties hold on «\\mathbb{Z}_e»; identity is «0» and the inverse of «x» is «-x».",
             "«\\mathbb{Z}_e»-இன் மீது ஐந்து பண்புகளும் நிறைவுறுகின்றன; சமனி «0», «x»-இன் நேர்மாறு «-x».",
             r"e = 0,\qquad x^{\prime} = -x")),

        # Example 12.5
        ex(5,
           [b("Verify the (i) closure property, (ii) commutative property, (iii) associative property (iv) existence of identity and (v) existence of inverse for the arithmetic operation «+» on «\\mathbb{Z}_o» = the set of all odd integers.",
              "«\\mathbb{Z}_o» = அனைத்து ஒற்றை முழுக்களின் கணம் எனில் «\\mathbb{Z}_o»-ன் மீது இயற்கணித செயலி «+» ஆனது (i) அடைவுப் பண்பு (ii) பரிமாற்றுப் பண்பு (iii) சேர்ப்புப் பண்பு (iv) சமனிப் பண்பு மற்றும் (v) எதிர்மறைப் பண்பு ஆகியவற்றைப் பெற்றுள்ளதா எனச் சரிபார்க்க.")],
           [
               b("Let «x = 2m+1, y = 2n+1 \\in \\mathbb{Z}_o». Their sum is even, so it is not in «\\mathbb{Z}_o».",
                 "«x = 2m+1, y = 2n+1 \\in \\mathbb{Z}_o» எனில் அவற்றின் கூடுதல் இரட்டை எண்ணாகும்; எனவே «\\mathbb{Z}_o»-இல் இல்லை.",
                 r"x + y = (2m+1) + (2n+1) = 2(m + n + 1) \notin \mathbb{Z}_o"),
               b("For example, «3, 7 \\in \\mathbb{Z}_o» gives «3 + 7 = 10 \\notin \\mathbb{Z}_o». Because «+» is not a binary operation on «\\mathbb{Z}_o», the remaining properties do not apply.",
                 "எடுத்துக்காட்டாக, «3, 7 \\in \\mathbb{Z}_o» ஆனால் «3 + 7 = 10 \\notin \\mathbb{Z}_o». «+» என்பது «\\mathbb{Z}_o»-இன் மீது ஈருறுப்புச் செயலி அல்ல என்பதால் பிற பண்புகளைச் சரிபார்க்கத் தேவையில்லை.")
           ],
           [
               b("Closure is a prerequisite for a binary operation on a set; once closure fails on «\\mathbb{Z}_o», commutativity, associativity, identity, and inverse on «(\\mathbb{Z}_o, +)» do not arise.",
                 "அடைவுப் பண்பே ஈருறுப்புச் செயலிக்கான அடிப்படை; «\\mathbb{Z}_o»-இல் அடைவுப் பண்பு தோல்வியடைவதால் மற்ற பண்புகள் எழாது.")
           ],
           b("«+» is not a binary operation on «\\mathbb{Z}_o» (closure fails), so other properties need not be checked.",
             "«+» என்பது «\\mathbb{Z}_o»-இன் மீது ஈருறுப்புச் செயலி அல்ல (அடைவுப் பண்பு இல்லை); எனவே பிற பண்புகளைச் சரிபார்க்கத் தேவையில்லை.")),

        # Example 12.6
        ex(6,
           [b("Verify (i) closure property (ii) commutative property, and (iii) associative property of the following operation on the given set. «(a*b)=a^b;\\;\\forall a,b\\in\\mathbb{N}» (exponentiation property)",
              "கொடுக்கப்பட்ட கணத்தின்மீது பின்வரும் செயலியானது (i) அடைவுப் பண்பு (ii) பரிமாற்றுப் பண்பு மற்றும் (iii) சேர்ப்புப் பண்பு ஆகியவைகளைக் கொண்டுள்ளதா எனச் சரிபார்க்க. «(a*b)=a^b;\\;\\forall a,b\\in\\mathbb{N}» (அடுக்குக்குறி பண்பு)")],
           [
               b("Check closure on «\\mathbb{N} = \\{1, 2, 3, \\dots\\}» and test commutativity with «a = 2, b = 3».",
                 "«\\mathbb{N}»-இல் அடைவுப் பண்பைச் சரிபார்த்து, «a = 2, b = 3» கொண்டு பரிமாற்றுப் பண்பைச் சோதிக்க.",
                 r"\begin{aligned} \text{(i) Closure: } & a, b \in \mathbb{N} \implies a^b \in \mathbb{N} \implies * \text{ is binary on } \mathbb{N}. \\ \text{(ii) Commutative: } & 2 * 3 = 2^3 = 8 \neq 9 = 3^2 = 3 * 2 \implies \text{not commutative.} \end{aligned}"),
               b("Test associativity with «a = 2, b = 3, c = 4».",
                 "«a = 2, b = 3, c = 4» கொண்டு சேர்ப்புப் பண்பைச் சோதிக்க.",
                 r"\begin{aligned} 2 * (3 * 4) &= 2 * (3^4) = 2^{81} \\ (2 * 3) * 4 &= (2^3)^4 = 2^{12} \\ 2^{81} &\neq 2^{12} \implies \text{not associative.} \end{aligned}")
           ],
           [
               b("Exponentiation on «\\mathbb{N}» also has no two-sided identity: «a * 1 = a» makes «1» a right identity, but «1 * a = 1 \\neq a» for «a \\neq 1».",
                 "«\\mathbb{N}»-இல் அடுக்கேற்றத்திற்கு இருபக்கச் சமனியும் இல்லை: «a * 1 = a» ஆனாலும் «a \\neq 1»-க்கு «1 * a = 1 \\neq a».")
           ],
           b("Closed on «\\mathbb{N}»; neither commutative nor associative.",
             "«\\mathbb{N}»-இன் மீது அடைவு பெறும்; பரிமாற்றுப் பண்பும் சேர்ப்புப் பண்பும் இல்லை.")),

        # Example 12.7
        ex(7,
           [b("Verify (i) closure property, (ii) commutative property, (iii) associative property, (iv) existence of identity, and (v) existence of inverse for following operation on the given set. «m * n = m + n - mn;\\; m, n \\in \\mathbb{Z}»",
              "கொடுக்கப்பட்ட கணத்தின்மீது பின்வரும் செயலானது (i) அடைவுப் பண்பு (ii) பரிமாற்றுப் பண்பு (iii) சேர்ப்புப் பண்பு (iv) சமனிப் பண்பு மற்றும் (v) எதிர்மறைப் பண்பு ஆகியவைகளைப் பெற்றிருக்குமா எனச் சரிபார்க்க. «m * n = m + n - mn;\\; m, n \\in \\mathbb{Z}»")],
           [
               b("Check closure, commutativity, and associativity for «m, n, p \\in \\mathbb{Z}».",
                 "«m, n, p \\in \\mathbb{Z}»-க்கு அடைவு, பரிமாற்று மற்றும் சேர்ப்புப் பண்புகளைச் சரிபார்க்க.",
                 r"\begin{aligned} \text{(i) } & m + n - mn \in \mathbb{Z} \implies * \text{ is binary on } \mathbb{Z}. \\ \text{(ii) } & m * n = m + n - mn = n + m - nm = n * m. \\ \text{(iii) } & (m * n) * p = (m+n-mn) + p - (m+n-mn)p = m+n+p-mn-mp-np+mnp, \\ & m * (n * p) = m + (n+p-np) - m(n+p-np) = m+n+p-mn-mp-np+mnp. \end{aligned}"),
               b("Find the identity «e \\in \\mathbb{Z}» and test for an inverse «m^{\\prime} \\in \\mathbb{Z}».",
                 "சமனி «e \\in \\mathbb{Z}» மற்றும் நேர்மாறு «m^{\\prime} \\in \\mathbb{Z}» உள்ளதா என ஆராய்க.",
                 r"\begin{aligned} \text{(iv) } & m + e - me = m \implies e(1-m) = 0 \implies e = 0 \in \mathbb{Z}\;(\text{since } m * 0 = 0 * m = m). \\ \text{(v) } & m + m^{\prime} - mm^{\prime} = 0 \implies m^{\prime} = \dfrac{m}{m - 1}. \end{aligned}"),
               b("For «m = 1», «m^{\\prime}» is undefined; for «m = 3», «m^{\\prime} = \\frac{3}{2} \\notin \\mathbb{Z}». Thus the inverse property fails for the whole set.",
                 "«m = 1» எனில் «m^{\\prime}» வரையறுக்கப்படவில்லை; «m = 3» எனில் «m^{\\prime} = \\frac{3}{2} \\notin \\mathbb{Z}». எனவே எல்லா முழு எண்களுக்கும் நேர்மாறு இருக்க வேண்டும் என்ற பண்பு நிறைவேறவில்லை.")
           ],
           [
               b("Notice «m * n = 1 - (1 - m)(1 - n)», which makes associativity immediate. Only «m = 0» (inverse «0») and «m = 2» (inverse «2») have inverses in «\\mathbb{Z}».",
                 "«m * n = 1 - (1 - m)(1 - n)» என எழுதினால் சேர்ப்புப் பண்பு உடனடியாகத் தெரியும். «\\mathbb{Z}»-இல் «m = 0» (நேர்மாறு «0») மற்றும் «m = 2» (நேர்மாறு «2») ஆகியவற்றிற்கு மட்டுமே நேர்மாறு உண்டு.")
           ],
           b("Closed, commutative, associative, identity «e = 0». Only «0» and «2» have inverses; each is its own inverse.",
             "அடைவு, பரிமாற்று, சேர்ப்புப் பண்புகள் உண்டு; சமனி «e = 0». «0» மற்றும் «2» ஆகியவற்றிற்கு மட்டுமே நேர்மாறு உண்டு; ஒவ்வொன்றும் தனக்குத்தானே நேர்மாறு.")),

        # Example 12.8
        ex(8,
           [b("Let «A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 1 \\end{bmatrix}», «B = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}» be any two boolean matrices of the same type. Find «A \\vee B» and «A \\wedge B».",
              "«A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 1 \\end{bmatrix}», «B = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}» ஆகிய இரண்டும் ஒரே வகையான பூலியன் அணிகள் எனில், «A \\vee B» மற்றும் «A \\wedge B» ஆகியவற்றைக் காண்க.")],
           [
               b("Apply entrywise join «a_{ij} \\vee b_{ij} = \\max\\{a_{ij}, b_{ij}\\}».",
                 "உறுப்புவாரியான சேர்ப்பு «a_{ij} \\vee b_{ij} = \\max\\{a_{ij}, b_{ij}\\}»-ஐப் பயன்படுத்துக.",
                 r"A \vee B = \begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix} \vee \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 \vee 1 & 1 \vee 1 \\ 1 \vee 0 & 1 \vee 1 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}"),
               b("Apply entrywise meet «a_{ij} \\wedge b_{ij} = \\min\\{a_{ij}, b_{ij}\\}».",
                 "உறுப்புவாரியான வெட்டு «a_{ij} \\wedge b_{ij} = \\min\\{a_{ij}, b_{ij}\\}»-ஐப் பயன்படுத்துக.",
                 r"A \wedge B = \begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix} \wedge \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 \wedge 1 & 1 \wedge 1 \\ 1 \wedge 0 & 1 \wedge 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix}")
           ],
           [
               b("Boolean join and meet operate component-wise using «1 \\vee 0 = 1», «1 \\wedge 0 = 0», unlike ordinary matrix multiplication.",
                 "சாதாரண அணிப் பெருக்கலைப் போலல்லாமல் பூலியன் சேர்ப்பு மற்றும் வெட்டு உறுப்புவாரியாகச் செயல்படுகின்றன.")
           ],
           b("Join and meet matrices:", "சேர்ப்பு மற்றும் வெட்டு அணிகள்:",
             r"A \vee B = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix},\qquad A \wedge B = \begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix}")),

        # Example 12.9
        ex(9,
           [b("Verify (i) closure property, (ii) commutative property, (iii) associative property, (iv) existence of identity, and (v) existence of inverse for the operation «+_5» on «\\mathbb{Z}_5» using table corresponding to addition modulo 5.",
              "கூட்டல் மட்டு 5 செயலி அட்டவணையைப் பயன்படுத்தி கணம் «\\mathbb{Z}_5»-ன் மீது «+_5» என்ற செயலிக்கு (i) அடைவுப் பண்பு (ii) பரிமாற்றுப் பண்பு (iii) சேர்ப்புப் பண்பு (iv) சமனிப் பண்பு மற்றும் (v) எதிர்மறைப் பண்பு ஆகியவைகளைச் சரிபார்க்க.")],
           [
               b("Construct the Cayley table for «+_5» on «\\mathbb{Z}_5 = \\{0, 1, 2, 3, 4\\}».",
                 "«\\mathbb{Z}_5 = \\{0, 1, 2, 3, 4\\}» மீது «+_5»-க்கான அட்டவணையை அமைக்க.",
                 r"\begin{array}{c|ccccc} +_5 & 0 & 1 & 2 & 3 & 4 \\\hline 0 & 0 & 1 & 2 & 3 & 4 \\ 1 & 1 & 2 & 3 & 4 & 0 \\ 2 & 2 & 3 & 4 & 0 & 1 \\ 3 & 3 & 4 & 0 & 1 & 2 \\ 4 & 4 & 0 & 1 & 2 & 3 \end{array}"),
               b("Read closure, commutativity, identity, and inverses from the table, and check associativity.",
                 "அட்டவணையிலிருந்து அடைவு, பரிமாற்று, சமனி, நேர்மாறுப் பண்புகளைப் படித்து, சேர்ப்புப் பண்பைச் சரிபார்க்க.",
                 r"\begin{aligned} \text{(i) Closure: } & \text{Every entry belongs to } \mathbb{Z}_5. \\ \text{(ii) Commutative: } & \text{Table is symmetric about the main diagonal.} \\ \text{(iii) Associative: } & (a +_5 b) +_5 c \equiv a + b + c \equiv a +_5 (b +_5 c) \pmod{5}. \\ \text{(iv) Identity: } & \text{Row and column of } 0 \text{ match the headers} \implies e = 0. \\ \text{(v) Inverses: } & 0+_5 0=0,\; 1+_5 4=0,\; 2+_5 3=0. \end{aligned}")
           ],
           [
               b("For example, «(2 +_5 3) +_5 4 = 0 +_5 4 = 4» and «2 +_5 (3 +_5 4) = 2 +_5 2 = 4». Modular addition inherits associativity from integer addition.",
                 "எடுத்துக்காட்டாக, «(2 +_5 3) +_5 4 = 0 +_5 4 = 4» மற்றும் «2 +_5 (3 +_5 4) = 2 +_5 2 = 4». மட்டு கூட்டல் முழு எண் கூட்டலிலிருந்து சேர்ப்புப் பண்பைப் பெறுகிறது.")
           ],
           b("All five properties hold; identity is «0» and inverses of «0, 1, 2, 3, 4» are «0, 4, 3, 2, 1».",
             "ஐந்து பண்புகளும் நிறைவுறுகின்றன; சமனி «0», மற்றும் «0, 1, 2, 3, 4»-இன் நேர்மாறுகள் «0, 4, 3, 2, 1».")),

        # Example 12.10
        ex(10,
           [b("Verify (i) closure property, (ii) commutative property, (iii) associative property, (iv) existence of identity, and (v) existence of inverse for the operation «\\times_{11}» on a subset «A = \\{1, 3, 4, 5, 9\\}» of the set of remainders «\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}».",
              "மட்டு 11 ஐப் பொருத்து எச்சத் தொகுதிகளின் கணம் «\\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}»-இன் உட்கணம் «A = \\{1, 3, 4, 5, 9\\}»-ன் மீது «\\times_{11}» என்ற செயலிக்கு (i) அடைவுப் பண்பு (ii) பரிமாற்றுப் பண்பு (iii) சேர்ப்புப் பண்பு (iv) சமனிப் பண்பு மற்றும் (v) எதிர்மறைப் பண்பு ஆகியவைகளைச் சரிபார்க்க.")],
           [
               b("Construct the multiplication modulo 11 table on «A = \\{1, 3, 4, 5, 9\\}».",
                 "«A = \\{1, 3, 4, 5, 9\\}»-இன் மீது மட்டு 11 பெருக்கல் அட்டவணையை அமைக்க.",
                 r"\begin{array}{c|ccccc} \times_{11} & 1 & 3 & 4 & 5 & 9 \\\hline 1 & 1 & 3 & 4 & 5 & 9 \\ 3 & 3 & 9 & 1 & 4 & 5 \\ 4 & 4 & 1 & 5 & 9 & 3 \\ 5 & 5 & 4 & 9 & 3 & 1 \\ 9 & 9 & 5 & 3 & 1 & 4 \end{array}"),
               b("Verify all five properties from the table and modular arithmetic.",
                 "அட்டவணை மற்றும் மட்டு எண்கணிதம் மூலம் ஐந்து பண்புகளையும் சரிபார்க்க.",
                 r"\begin{aligned} \text{(i) Closure: } & \text{Every entry belongs to } A. \\ \text{(ii) Commutative: } & \text{Table is symmetric about the main diagonal.} \\ \text{(iii) Associative: } & (a \times_{11} b) \times_{11} c \equiv abc \equiv a \times_{11} (b \times_{11} c) \pmod{11}. \\ \text{(iv) Identity: } & \text{Row and column of } 1 \text{ match the headers} \implies e = 1. \\ \text{(v) Inverses: } & 1^{-1}=1,\; 3^{-1}=4,\; 4^{-1}=3,\; 5^{-1}=9,\; 9^{-1}=5. \end{aligned}")
           ],
           [
               b("«A» is the subgroup of quadratic residues modulo 11 («1^2, 2^2, 3^2, 4^2, 5^2 \\bmod 11»), which explains why «A» is closed under «\\times_{11}».",
                 "«A» என்பது மட்டு 11-இன் கீழ் இருபடி மீதிகளின் குலமாகும் («1^2, 2^2, 3^2, 4^2, 5^2 \\bmod 11»); எனவே இது «\\times_{11}»-இன் கீழ் அடைவு பெறுகிறது.")
           ],
           b("All five properties hold on «A»; identity is «1» and inverses of «1, 3, 4, 5, 9» are «1, 4, 3, 9, 5».",
             "«A»-இன் மீது ஐந்து பண்புகளும் நிறைவுறுகின்றன; சமனி «1», மற்றும் «1, 3, 4, 5, 9»-இன் நேர்மாறுகள் «1, 4, 3, 9, 5».")),

        # Example 12.11
        ex(11,
           [b("Identify the valid statements from the following sentences. (1) Mount Everest is the highest mountain of the world. (2) «3 + 4 = 8». (3) «7 + 5 > 10». (4) Give me that book. (5) «(10 - x) = 7». (6) How beautiful this flower is! (7) Where are you going? (8) Wish you all success. (9) This is the beginning of the end.",
              "பின்வரும் வாக்கியங்களிலிருந்து சரியான கூற்றுகளை அடையாளம் காணவும். (1) உலகத்தில் மிக உயரமான சிகரம் எவரெஸ்ட் சிகரமாகும். (2) «3 + 4 = 8». (3) «7 + 5 > 10». (4) அந்தப் புத்தகத்தை எனக்கு கொடு. (5) «x=3» என்றிருக்கும் போது «(10-x)=7». (6) இந்த மலர் எவ்வளவு அழகாக இருக்கிறது! (7) நீ எங்கே செல்கின்றாய்? (8) நீ வெற்றி பெற வாழ்த்துக்கள். (9) இது முடிவின் ஆரம்பம்.")],
           [
               b("A statement has a definite truth value. (1) and (3) are true, and (2) is false. All three are statements.",
                 "கூற்றுக்கு உறுதியான மெய்மதிப்பு உண்டு. (1), (3) உண்மை. (2) பொய். எனவே இம்மூன்றும் கூற்றுகள்."),
               b(r"In (5), «10-x=7» is true for «x=3» and false for «x=0». The English question leaves «x» free, so this is an open sentence.",
                 r"(5)-ல் «x=3» என்ற நிபந்தனை கொடுக்கப்பட்டுள்ளது. «10-3=7» உண்மை என்பதால் இதுவும் ஒரு கூற்று."),
               b("(4) is a command, (6) an exclamation, (7) a question and (8) a wish. In (9), the beginning and end have no specified referent, so the sentence has no determinate truth value here.",
                 "(4) கட்டளை, (6) வியப்பு, (7) வினா, (8) வாழ்த்து. (9)-ல் எதன் ஆரம்பம், எதன் முடிவு என்பது குறிப்பிடப்படாததால் இங்கு உறுதியான மெய்மதிப்பைத் தீர்மானிக்க முடியாது.")
           ],
           [b(r"The printed English solution also counts (5), although its question omits the condition «x=3» that appears in the Tamil question.",
              r"ஆங்கிலப் பாடநூலின் வினாவில் «x=3» என்ற நிபந்தனை இல்லை. அங்கு (5) திறந்த வாக்கியம். தமிழ் வினாவில் இந்த நிபந்தனை இருப்பதால் விடை மாறுகிறது.")],
           b("Statements as written: (1), (2) and (3).",
             "கூற்றுகள்: (1), (2), (3), (5).")),

        # Example 12.12
        ex(12,
           [b("Write the statements in words corresponding to «\\neg p», «p \\wedge q», «p \\vee q» and «q \\vee \\neg p», where «p» is ‘It is cold’ and «q» is ‘It is raining.’",
              "«p» : ‘குளிராக இருக்கிறது’, «q» : ‘மழை பெய்கிறது’ என்ற கூற்றுகளுக்கு «\\neg p», «p \\wedge q», «p \\vee q» மற்றும் «q \\vee \\neg p» ஆகிய வார்த்தைகளுடன் கூடிய வாக்கியங்களை அமைக்க (எழுதுக).")],
           [
               b("«\\neg p» negates “It is cold”, giving “It is not cold.”",
                 "«\\neg p» என்பது “குளிராக இருக்கிறது” என்பதன் மறுப்பு. எனவே “குளிராக இல்லை.”"),
               b("«p \\wedge q» requires both statements. It is cold and raining.",
                 "«p \\wedge q» எனில் இரு கூற்றுகளும் மெய். குளிராக இருக்கிறது மற்றும் மழை பெய்கிறது."),
               b("«p \\vee q» allows either statement or both. It is cold or raining.",
                 "«p \\vee q» எனில் இரண்டில் ஒன்றோ இரண்டுமோ மெய். குளிராக இருக்கிறது அல்லது மழை பெய்கிறது."),
               b("«q \\vee \\neg p» means “It is raining or it is not cold.”",
                 "«q \\vee \\neg p» என்பதன் பொருள் “மழை பெய்கிறது அல்லது குளிராக இல்லை.”")
           ],
           [
               b("In «q \\vee \\neg p», the negation «\\neg» binds only to «p», not to «q».",
                 "«q \\vee \\neg p» என்பதில் மறுப்புக் குறி «\\neg» என்பது «p»-க்கு மட்டுமே பொருந்தும்; «q»-க்கு அல்ல.")
           ],
           b("(1) It is not cold. (2) It is cold and raining. (3) It is cold or raining. (4) It is raining or it is not cold.",
             "(1) குளிராக இல்லை. (2) குளிராக இருக்கிறது மற்றும் மழை பெய்கிறது. (3) குளிராக இருக்கிறது அல்லது மழை பெய்கிறது. (4) மழை பெய்கிறது அல்லது குளிராக இல்லை.")),

        # Example 12.13
        ex(13,
           [b("How many rows are needed for following statement formulae? (i) «p \\vee \\neg t \\wedge (p \\vee \\neg s)» (ii) «((p \\wedge q) \\vee (\\neg r \\vee \\neg s)) \\wedge (\\neg t \\wedge v)»",
              "பின்வரும் கூற்றின் வாய்ப்பாடுகளுக்கு எத்தனை நிரைகள் தேவைப்படும்? (i) «p \\vee \\neg t \\wedge (p \\vee \\neg s)» (ii) «((p \\wedge q) \\vee (\\neg r \\vee \\neg s)) \\wedge (\\neg t \\wedge v)»")],
           [
               b("A statement formula with «n» distinct propositional variables requires «2^n» rows in its truth table.",
                 "«n» வெவ்வேறான தனிக் கூற்று மாறிகளைக் கொண்ட கூற்று அமைப்பின் மெய்மை அட்டவணையில் «2^n» நிரைகள் இருக்கும்.",
                 r"\begin{aligned} \text{(i) } & 3\text{ variables } (p, s, t) \implies 2^3 = 8\text{ rows.} \\ \text{(ii) } & 6\text{ variables } (p, q, r, s, t, v) \implies 2^6 = 64\text{ rows.} \end{aligned}")
           ],
           [
               b("Count distinct variables only: «p» appears twice in (i), so there are 3 distinct variables, not 4.",
                 "வெவ்வேறான மாறிகளை மட்டுமே எண்ண வேண்டும்: (i)-இல் «p» இருமுறை வந்தாலும் வெவ்வேறான மாறிகள் 3 மட்டுமே.")
           ],
           b("(i) 8 rows; (ii) 64 rows.", "(i) 8 நிரைகள்; (ii) 64 நிரைகள்.")),

        # Example 12.14
        ex(14,
           [b("Consider «p \\to q»: If today is Monday, then «4 + 4 = 8».",
              "இன்று திங்கள் எனில், பிறகு «4 + 4 = 8», என்பதனை «p \\to q»-ஆகக் கருதுக.")],
           [
               b("Identify the component statements «p»: Today is Monday, and «q»: «4 + 4 = 8».",
                 "உள்கூற்றுகளைக் குறிக்க: «p»: இன்று திங்கள் கிழமை; «q»: «4 + 4 = 8».",
                 r"q \text{ is } T \implies (p \to q) \text{ is } T"),
               b("In a conditional «p \\to q», whenever the conclusion «q» is true («T»), the implication «p \\to q» is true («T») regardless of the truth value of «p».",
                 "«p \\to q» என்ற நிபந்தனைக் கூற்றில் முடிவு «q»-இன் மெய்மதிப்பு «T» எனில், «p»-இன் மெய்மதிப்பு எதுவாக இருப்பினும் «p \\to q»-இன் மெய்மதிப்பு «T» ஆகும்.")
           ],
           [
               b("Mathematical implication depends solely on the truth values of «p» and «q», not on whether «p» and «q» are causally related in everyday language.",
                 "தர்க்கவியலில் «p \\to q» என்பது «p, q» ஆகியவற்றின் மெய்மதிப்புகளை மட்டுமே சார்ந்தது; வாக்கியங்களுக்கு இடையே நேரடிப் பொருள் தொடர்பு இருக்க வேண்டியதில்லை.")
           ],
           b("The truth value of «p \\to q» is «T» (True).", "«p \\to q»-இன் மெய்மதிப்பு «T» (மெய்).")),

        # Example 12.15
        ex(15,
           [b("Write down the (i) conditional statement (ii) converse statement (iii) inverse statement, and (iv) contrapositive statement for the two statements «p» and «q» given below. «p»: The number of primes is infinite. «q»: Ooty is in Kerala.",
              "கீழே கொடுக்கப்பட்டிருக்கும் இரண்டு கூற்றுகள் «p» மற்றும் «q»-க்கு பின்வருபவைகளை எழுதுக. (i) நிபந்தனைக் கூற்று (ii) மறுதலைக் கூற்று (iii) எதிர்மறைக் கூற்று (iv) நேர்மாறுக் கூற்று «p» : பகா எண்களின் எண்ணிக்கை முடிவில்லாதது «q»: ஊட்டி கேரளாவில் உள்ளது")],
           [
               b("Form the four conditional statements from «p» and «q».",
                 "«p» மற்றும் «q»-இலிருந்து நான்கு நிபந்தனைக் கூற்றுகளையும் அமைக்க.",
                 r"\begin{aligned} \text{(i) Conditional: } & p \to q \\ \text{(ii) Converse: } & q \to p \\ \text{(iii) Inverse: } & \neg p \to \neg q \\ \text{(iv) Contrapositive: } & \neg q \to \neg p \end{aligned}"),
               b("Write each in words: (i) If the number of primes is infinite then Ooty is in Kerala. (ii) If Ooty is in Kerala then the number of primes is infinite. (iii) If the number of primes is not infinite then Ooty is not in Kerala. (iv) If Ooty is not in Kerala then the number of primes is not infinite.",
                 "வாக்கிய வடிவில்: (i) பகா எண்களின் எண்ணிக்கை முடிவில்லாதது எனில் ஊட்டி கேரளாவில் உள்ளது. (ii) ஊட்டி கேரளாவில் உள்ளது எனில் பகா எண்களின் எண்ணிக்கை முடிவில்லாதது. (iii) பகா எண்களின் எண்ணிக்கை முடிவில்லாதது அல்ல எனில் ஊட்டி கேரளாவில் இல்லை. (iv) ஊட்டி கேரளாவில் இல்லை எனில் பகா எண்களின் எண்ணிக்கை முடிவில்லாதது அல்ல.")
           ],
           [
               b("Here «p» is «T» and «q» is «F», so «p \\to q» and its contrapositive «\\neg q \\to \\neg p» are both «F», while the converse «q \\to p» and inverse «\\neg p \\to \\neg q» are both «T».",
                 "இங்கு «p» என்பது «T» மற்றும் «q» என்பது «F» என்பதால் நிபந்தனைக் கூற்றும் அதன் நேர்மாறுக் கூற்றும் «F» ஆகும்; மறுதலையும் எதிர்மறையும் «T» ஆகும்.")
           ],
           b("(i) «p \\to q», (ii) «q \\to p», (iii) «\\neg p \\to \\neg q», (iv) «\\neg q \\to \\neg p» (as written above).",
             "(i) «p \\to q», (ii) «q \\to p», (iii) «\\neg p \\to \\neg q», (iv) «\\neg q \\to \\neg p» (மேலே உள்ளவாறு).")),

        # Example 12.16
        ex(16,
           [b("Construct the truth table for «(p \\bar{\\vee} q) \\wedge (p \\bar{\\vee} \\neg q)».",
              "«(p \\bar{\\vee} q) \\wedge (p \\bar{\\vee} \\neg q)»-ன் மெய்மை அட்டவணையைத் தருக.")],
           [
               b("Recall that exclusive OR «a \\bar{\\vee} b» is «T» when «a» and «b» have opposite truth values, and «F» when they agree. Let «r : (p \\bar{\\vee} q)» and «s : (p \\bar{\\vee} \\neg q)».",
                 "தனித்த அல்லது «a \\bar{\\vee} b» என்பது «a, b» வெவ்வேறு மெய்மதிப்புகளைப் பெறும்போது «T» எனவும், ஒரே மெய்மதிப்பைப் பெறும்போது «F» எனவும் அமையும். «r : (p \\bar{\\vee} q)», «s : (p \\bar{\\vee} \\neg q)» என்க.",
                 r"\begin{array}{cccccc} p & q & \neg q & r:(p \bar{\vee} q) & s:(p \bar{\vee} \neg q) & r \wedge s \\\hline T & T & F & F & T & F \\ T & F & T & T & F & F \\ F & T & F & T & F & F \\ F & F & T & F & T & F \end{array}")
           ],
           [
               b("Because «q» and «\\neg q» always have opposite truth values, «p \\bar{\\vee} q» and «p \\bar{\\vee} \\neg q» are always opposites, so their conjunction is a contradiction («\\mathbb{F}») across all four rows.",
                 "«q» மற்றும் «\\neg q» எப்போதும் எதிர் மெய்மதிப்புகளைக் கொண்டிருப்பதால் «p \\bar{\\vee} q» மற்றும் «p \\bar{\\vee} \\neg q» எப்போதும் எதிர்மறையாக இருக்கும்; எனவே அவற்றின் இணையல் அனைத்து நிரைகளிலும் «F» (முரண்பாடு) ஆகும்.")
           ],
           b("Truth table constructed above; the compound statement is «F» in all 4 rows (a contradiction).",
             "மெய்மை அட்டவணை மேலே அமைக்கப்பட்டுள்ளது; இக்கூட்டுக் கூற்று அனைத்து 4 நிரைகளிலும் «F» (முரண்பாடு) ஆகும்.")),

        # Example 12.17
        ex(17,
           [b("Establish the equivalence property: «p \\to q \\equiv \\neg p \\vee q»",
              "«p \\to q \\equiv \\neg p \\vee q»-க்கு சமானமானவை பண்பை நிறுவுக.")],
           [
               b("Construct the truth table for «p \\to q» and «\\neg p \\vee q» and compare their columns.",
                 "«p \\to q» மற்றும் «\\neg p \\vee q» ஆகியவற்றிற்கான மெய்மை அட்டவணையை அமைத்து அவற்றின் நிரல்களை ஒப்பிடுக.",
                 r"\begin{array}{ccccc} p & q & \neg p & p \to q & \neg p \vee q \\\hline T & T & F & T & T \\ T & F & F & F & F \\ F & T & T & T & T \\ F & F & T & T & T \end{array}"),
               b("Since the entries in the columns for «p \\to q» and «\\neg p \\vee q» are identical in every row, the two statements are logically equivalent.",
                 "«p \\to q» மற்றும் «\\neg p \\vee q» ஆகிய நிரல்களின் மெய்மதிப்புகள் அனைத்து நிரைகளிலும் சமமாக உள்ளதால் இவ்விரு கூற்றுகளும் தர்க்க சமானமானவை.")
           ],
           [
               b("This conditional-disjunction equivalence is the key identity used to simplify implications into «\\neg, \\vee, \\wedge» expressions.",
                 "நிபந்தனைக் கூற்றை «\\neg, \\vee, \\wedge» வடிவத்திற்கு மாற்ற இந்த அடிப்படைச் சமான விதி பயன்படுகிறது.")
           ],
           b("Verified: «p \\to q \\equiv \\neg p \\vee q».", "நிரூபிக்கப்பட்டது: «p \\to q \\equiv \\neg p \\vee q».")),

        # Example 12.18
        ex(18,
           [b("Establish the equivalence property connecting the bi-conditional with conditional: «p \\leftrightarrow q \\equiv (p \\to q) \\wedge (q \\to p)»",
              "இரு நிபந்தனைக் கூற்றை நிபந்தனைக் கூற்றுடன் இணைத்து «p \\leftrightarrow q \\equiv (p \\to q) \\wedge (q \\to p)» என்ற சமானமானவை பண்பை நிறுவிக்க.")],
           [
               b("Construct the truth table for «p \\leftrightarrow q» and «(p \\to q) \\wedge (q \\to p)».",
                 "«p \\leftrightarrow q» மற்றும் «(p \\to q) \\wedge (q \\to p)» ஆகியவற்றிற்கான மெய்மை அட்டவணையை அமைக்க.",
                 r"\begin{array}{cccccc} p & q & p \to q & q \to p & p \leftrightarrow q & (p \to q) \wedge (q \to p) \\\hline T & T & T & T & T & T \\ T & F & F & T & F & F \\ F & T & T & F & F & F \\ F & F & T & T & T & T \end{array}"),
               b("Since the last two columns are identical across all four rows, «p \\leftrightarrow q \\equiv (p \\to q) \\wedge (q \\to p)».",
                 "கடைசி இரு நிரல்களும் அனைத்து நான்கு நிரைகளிலும் சமமாக உள்ளதால் «p \\leftrightarrow q \\equiv (p \\to q) \\wedge (q \\to p)».")
           ],
           [
               b("To prove an “if and only if” theorem, one proves both the forward implication «p \\to q» and its converse «q \\to p».",
                 "“எனில், எனில் மட்டுமே” தேற்றத்தை நிறுவ «p \\to q» மற்றும் அதன் மறுதலை «q \\to p» இரண்டையும் தனித்தனியே நிறுவ வேண்டும்.")
           ],
           b("Verified: «p \\leftrightarrow q \\equiv (p \\to q) \\wedge (q \\to p)».",
             "நிரூபிக்கப்பட்டது: «p \\leftrightarrow q \\equiv (p \\to q) \\wedge (q \\to p)».")),

        # Example 12.19
        ex(19,
           [b("Using the equivalence property, show that «p \\leftrightarrow q \\equiv (p \\wedge q) \\vee (\\neg p \\wedge \\neg q)».",
              "சமானமானவை பண்புகளைப் பயன்படுத்தி «p \\leftrightarrow q \\equiv (p \\wedge q) \\vee (\\neg p \\wedge \\neg q)» எனக் காட்டுக.")],
           [
               b("Substitute «p \\to q \\equiv \\neg p \\vee q» and «q \\to p \\equiv \\neg q \\vee p» into «p \\leftrightarrow q \\equiv (p \\to q) \\wedge (q \\to p)».",
                 "«p \\leftrightarrow q \\equiv (p \\to q) \\wedge (q \\to p)» என்பதில் «p \\to q \\equiv \\neg p \\vee q» மற்றும் «q \\to p \\equiv \\neg q \\vee p» எனப் பிரதியிடுக.",
                 r"\begin{aligned} p \leftrightarrow q &\equiv (\neg p \vee q) \wedge (\neg q \vee p) \\ &\equiv (\neg p \vee q) \wedge (p \vee \neg q) \quad \text{(Commutative Law)} \end{aligned}"),
               b("Apply the Distributive, Complement, Identity, and Commutative Laws.",
                 "பங்கீட்டு விதி, நிரப்பு விதி, சமனி விதி மற்றும் பரிமாற்று விதிகளைப் பயன்படுத்துக.",
                 r"\begin{aligned} &\equiv (\neg p \wedge (p \vee \neg q)) \vee (q \wedge (p \vee \neg q)) && \text{(Distributive Law)} \\ &\equiv (\neg p \wedge p) \vee (\neg p \wedge \neg q) \vee (q \wedge p) \vee (q \wedge \neg q) && \text{(Distributive Law)} \\ &\equiv \mathbb{F} \vee (\neg p \wedge \neg q) \vee (q \wedge p) \vee \mathbb{F} && \text{(Complement Law)} \\ &\equiv (\neg p \wedge \neg q) \vee (q \wedge p) && \text{(Identity Law)} \\ &\equiv (p \wedge q) \vee (\neg p \wedge \neg q) && \text{(Commutative Law)} \end{aligned}")
           ],
           [
               b("This algebraic derivation confirms that «p \\leftrightarrow q» is true precisely when «p» and «q» are both true or both false.",
                 "«p» மற்றும் «q» இரண்டும் மெய் அல்லது இரண்டும் பொய் ஆக இருக்கும்போது மட்டுமே «p \\leftrightarrow q» மெய்யாகும் என்பதை இவ்விதிகள் உறுதிப்படுத்துகின்றன.")
           ],
           b("Shown algebraically: «p \\leftrightarrow q \\equiv (p \\wedge q) \\vee (\\neg p \\wedge \\neg q)».",
             "சமான விதிகள் மூலம் நிறுவப்பட்டது: «p \\leftrightarrow q \\equiv (p \\wedge q) \\vee (\\neg p \\wedge \\neg q)».")),
    ]
