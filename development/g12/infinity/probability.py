"""Probability distributions and discrete mathematics."""

from . import item, lesson


MASS = lesson(
    11, "random-variables-and-mass", "11.2 11.3", "11.2",
    ("Turn outcomes into a mass function", "விளைவுகளை நிகழ்தகவு நிறைச் சார்பாக மாற்றுதல்"),
    ("A random variable assigns a number to each outcome. To find the probability of a number, group all the outcomes that give that number and add their probabilities.",
     "சமவாய்ப்பு மாறி ஒவ்வொரு விளைவுக்கும் ஓர் எண்ணை ஒதுக்குகிறது. ஓர் எண்ணின் நிகழ்தகவை அறிய அந்த எண்ணைத் தரும் எல்லா விளைவுகளின் நிகழ்தகவுகளையும் கூட்டுக."),
    [r"p(x)=P(X=x),\quad p(x)\ge 0,\quad \sum_x p(x)=1",
     r"F(t)=P(X\le t)=\sum_{x\le t}p(x)"],
    ("The grouped events are mutually exclusive and exhaust the sample space. That is why their probabilities sum to one. The cumulative distribution is a right-continuous step function. Each jump equals the mass at that value."
     r" A discrete random variable has a finite or countably infinite set of possible values. For example, the number of heads in two tosses can only be «0,1,2». A continuous random variable with a density assigns probabilities to intervals by integrating the density.",
     "தொகுக்கப்பட்ட நிகழ்ச்சிகள் ஒன்றையொன்று விலக்குகின்றன. அவை கூறுவெளி முழுவதையும் உள்ளடக்குகின்றன. அதனால் அவற்றின் நிகழ்தகவுகளின் கூடுதல் ஒன்று. திரள் பரவல் வலப்புறத் தொடர்ச்சியுள்ள படிச் சார்பு. ஒவ்வொரு தாவலின் உயரமும் அப்புள்ளியின் நிறை."
     r" தனிநிலை சமவாய்ப்பு மாறியின் சாத்தியமான மதிப்புகள் முடிவுறு அல்லது எண்ணத்தக்க முடிவிலி கணமாக அமையும். எடுத்துக்காட்டாக, இரு சுண்டல்களில் தலைகளின் எண்ணிக்கை «0,1,2» ஆகிய மதிப்புகளில் ஒன்றாக மட்டுமே இருக்கும். அடர்த்திச் சார்பு கொண்ட தொடர் சமவாய்ப்பு மாறியில் இடைவெளிகளின் நிகழ்தகவு அடர்த்தியைத் தொகையிடுவதால் கிடைக்கும்."),
    (r"For two independent fair tosses, the number of heads gives masses «\tfrac{1}{4},\tfrac{1}{2},\tfrac{1}{4}» at «0,1,2». Thus «F(1)=\tfrac{3}{4}» since it includes both 0 and 1.",
     r"ஒன்றையொன்று சாராத இரு சமவாய்ப்பு நாணயச் சுண்டல்களில் தலைகளின் எண்ணிக்கை «0,1,2»-க்கு நிறைகள் «\tfrac{1}{4},\tfrac{1}{2},\tfrac{1}{4}». எனவே 0, 1 இரண்டும் சேர்ந்து «F(1)=\tfrac{3}{4}»."),
    ("Several outcomes can give the same number. In the two-toss case, HT and TH both contribute to mass at 1 and must both be counted.",
     "பல விளைவுகள் ஒரே எண்ணைத் தரலாம். இரு சுண்டல்களில் தலை–பூ, பூ–தலை இரண்டுமே 1 என்ற எண்ணுக்குப் பங்களிக்கின்றன. இரண்டையும் எண்ணுக."),
    scene="massExperiment",
)

DENSITY = lesson(
    11, "density-and-cumulative-probability", "11.4", "11.3",
    ("Density, piecewise CDF conversion and interval probability", "அடர்த்தி, துண்டுவாரித் திரள் பரவல் மாற்றம், இடைவெளி நிகழ்தகவு"),
    ("A probability density spreads total area 1 over intervals. Integrating piecewise from −∞ to x turns a PDF into a continuous CDF, and differentiating each smooth piece recovers the PDF.",
     "நிகழ்தகவு அடர்த்தி மொத்தப் பரப்பு 1-ஐ இடைவெளிகளில் பரப்புகிறது. −∞ முதல் x வரை துண்டுவாரியாகத் தொகையிட்டால் அடர்த்திச் சார்பு தொடர்ச்சியான திரள் பரவல் சார்பாக மாறும்; ஒவ்வொரு துண்டையும் வகையிட்டால் மீண்டும் அடர்த்திச் சார்பு கிடைக்கும்."),
    [r"f(x)\ge 0,\qquad \int_{-\infty}^{\infty}f(x)\,dx=1", r"P(a<X\le b)=F(b)-F(a)",
     r"F(x)=\int_{-\infty}^x f(t)\,dt,\qquad f(x)=F'(x)"],
    (r"For a continuous variable, «P(X=c)=0» at every single point, so strict («<») and non-strict («\le») interval inequalities give the same probability. To convert PDF → CDF across piecewise boundaries «a<b<c», accumulate prior areas: for «x<a», «F(x)=0»; for «x\in[a,b]», «F(x)=\int_a^x f(t)\,dt»; for «x\in[b,c]», «F(x)=F(b)+\int_b^x f(t)\,dt»; for «x\ge c», «F(x)=1». Check continuity at every boundary («F(b^-)=F(b^+)»). Conversely, to convert CDF → PDF, differentiate each open piece to obtain «F'(x)».",
     r"தொடர் சமவாய்ப்பு மாறிக்கு ஒவ்வொரு தனிப் புள்ளியிலும் «P(X=c)=0» என்பதால் «<» மற்றும் «\le» இடைவெளிகள் ஒரே நிகழ்தகவைத் தரும். PDF → CDF மாற்றத்திற்கு துண்டு எல்லைகள் «a<b<c» வழியே முந்தைய பரப்புகளைத் திரட்டுக: «x<a»-க்கு «F(x)=0», «x\in[a,b]»-க்கு «F(x)=\int_a^x f(t)\,dt», «x\in[b,c]»-க்கு «F(x)=F(b)+\int_b^x f(t)\,dt», «x\ge c»-க்கு «F(x)=1». ஒவ்வொரு எல்லையிலும் «F(b^-)=F(b^+)» தொடர்ச்சியைச் சரிபார்க்கவும். மாறாக CDF → PDF மாற்றத்திற்கு ஒவ்வொரு திறந்த துண்டிலும் «F'(x)» காண்க."),
    (r"PDF → CDF: if «f(x)=x» on «[0,1]», «f(x)=2-x» on «(1,2]», and 0 elsewhere, then «F(x)=\dfrac{x^2}{2}» on «[0,1]» (so «F(1)=\dfrac{1}{2}») and «F(x)=\dfrac{1}{2}+\int_1^x(2-t)\,dt=2x-\dfrac{x^2}{2}-1» on «(1,2]» (giving «F(2)=1»). CDF → PDF: differentiating «F(x)=1-e^{-2x}» for «x\ge 0» yields «f(x)=2e^{-2x}» on «(0,\infty)» and 0 for «x<0».",
     r"PDF → CDF: «[0,1]»-இல் «f(x)=x», «(1,2]»-இல் «f(x)=2-x», பிற இடங்களில் 0 எனில் «[0,1]»-இல் «F(x)=\dfrac{x^2}{2}» («F(1)=\dfrac{1}{2}») மற்றும் «(1,2]»-இல் «F(x)=\dfrac{1}{2}+\int_1^x(2-t)\,dt=2x-\dfrac{x^2}{2}-1» («F(2)=1»). CDF → PDF: «x\ge 0»-க்கு «F(x)=1-e^{-2x}»-ஐ வகையிட்டால் «(0,\infty)»-இல் «f(x)=2e^{-2x}» மற்றும் «x<0»-இல் 0 கிடைக்கும்."),
    (r"A density value «f(x)» may exceed 1 (for instance «f(x)=2» on «[0,\tfrac{1}{2}]»). When building a piecewise CDF, never forget to add the accumulated constant «F(b)» from earlier pieces.",
     r"அடர்த்தி மதிப்பு «f(x)» 1-ஐவிட அதிகமாக இருக்கலாம் (எ.கா. «[0,\tfrac{1}{2}]»-இல் «f(x)=2»). துண்டுவாரித் திரள் பரவல் அமைக்கும்போது முந்தைய துண்டுகளின் திரண்ட மதிப்பு «F(b)»-ஐக் கூட்ட மறக்க வேண்டாம்."),
    scene="densityInterval",
)

EXPECTATION = lesson(
    11, "expectation-and-variance", "11.5", "11.4",
    ("Weighted centre and spread", "எடையிட்ட மையமும் சிதறலும்"),
    ("Expectation is the probability-weighted centre. Variance measures the average squared distance from that centre. Standard deviation puts the spread back into the original units.",
     "எதிர்பார்ப்பு என்பது நிகழ்தகவை எடையாகக் கொண்ட மையம். பரவற்படி அந்த மையத்திலிருந்து உள்ள தொலைவுகளின் வர்க்கச் சராசரி. திட்ட விலக்கம் அதே தொடக்க அலகில் சிதறலைக் கொடுக்கும்."),
    [r"\mu=E[X]=\sum_x x\,p(x)", r"\operatorname{Var}(X)=E[X^2]-\mu^2",
     r"\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)"],
    (r"Expanding «(X-\mu)^2» and taking expectations gives the variance formula when the second moment is finite. Adding a constant moves both the values and their centre equally. Scaling by a scales the deviations by a and their squares by «a^2». For a density, replace the weighted sums with integrals.",
     r"இரண்டாம் திருப்புத்திறன் முடிவுடையபோது «(X-\mu)^2»-ஐ விரித்து எதிர்பார்ப்பை எடுத்தால் பரவற்படிச் சூத்திரம் கிடைக்கும். மாறிலியைக் கூட்டினால் மதிப்புகளும் மையமும் சமமாக நகரும். a-ஆல் பெருக்கினால் விலக்கங்கள் a மடங்காகவும் அவற்றின் வர்க்கங்கள் «a^2» மடங்காகவும் மாறும். அடர்த்திக்கு எடையிட்ட கூடுதல்களுக்குப் பதில் தொகைகளைப் பயன்படுத்துக."),
    ("If X takes 0 and 4 with probability one half each, then «E[X]=2», «E[X^2]=8», and the variance is 4. Its standard deviation is 2.",
     "X ஆனது 0, 4 மதிப்புகளைத் தலா பாதி நிகழ்தகவுடன் பெற்றால் «E[X]=2», «E[X^2]=8». பரவற்படி 4. திட்ட விலக்கம் 2."),
    ("An expected value need not be a possible observation. Here X never equals its mean of 2.",
     "எதிர்பார்ப்பு ஒரு சாத்தியமான விளைவாகவே இருக்க வேண்டியதில்லை. இங்கு X அதன் சராசரி 2-ஐ எப்போதும் பெறாது."),
    scene="probabilitySpread",
)

BINOMIAL = lesson(
    11, "bernoulli-and-binomial", "11.6", "11.5",
    ("Bernoulli trials, binomial distribution and observed frequencies", "பெர்னூலி முயற்சிகள், ஈருறுப்புப் பரவல், உற்றுநோக்கிய நிகழ்வெண்கள்"),
    ("A Bernoulli variable is 1 on success and 0 on failure. Repeating n independent trials with fixed probability p gives a binomial distribution whose theoretical probabilities closely track observed frequencies over many repeated experiments.",
     "பெர்னூலி மாறி வெற்றியில் 1, தோல்வியில் 0. ஒரே வெற்றி நிகழ்தகவு p கொண்ட n சார்பற்ற முயற்சிகள் ஈருறுப்புப் பரவலைத் தரும்; பலமுறை சோதனை செய்யும்போது உற்றுநோக்கிய நிகழ்வெண்கள் கோட்பாட்டு நிகழ்தகவுகளை நெருங்கும்."),
    [r"P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}", r"E[X]=np,\qquad \operatorname{Var}(X)=np(1-p)"],
    ("A fixed arrangement with k successes has probability «p^k(1-p)^{n-k}». Choose which k trial positions are successes. Adding the resulting probabilities gives one by the binomial theorem. Means add, and for independent trials variances add. A one-point distribution has zero variance; a two-point distribution rescales a Bernoulli outcome. In the interactive lab, compare the exact theoretical probability «P(X=k)» with the seeded observed relative frequency across 100 simulated experiments.",
     "k வெற்றிகளுள்ள ஒரு குறிப்பிட்ட வரிசையின் நிகழ்தகவு «p^k(1-p)^{n-k}». வெற்றி பெறும் k முயற்சி இடங்களைத் தேர்ந்தெடுக்கவும். ஈருறுப்புத் தேற்றப்படி இந்நிகழ்தகவுகளின் கூடுதல் ஒன்று. சராசரிகள் கூடும்; சார்பற்ற முயற்சிகளின் பரவற்படிகளும் கூடும். ஒரு புள்ளிப் பரவலின் பரவற்படி பூச்சியம்; பெர்னூலி விளைவின் அளவை மாற்றி இரு புள்ளிப் பரவலைப் பெறலாம். ஊடாடும் ஆய்வகத்தில் துல்லியமான கோட்பாட்டு நிகழ்தகவு «P(X=k)»-ஐ 100 உருவகப்படுத்திய சோதனைகளின் உற்றுநோக்கிய ஒப்பு நிகழ்வெண்ணுடன் ஒப்பிடுக."),
    (r"In three independent fair trials («p=\tfrac{1}{2}»), two successes occur as SSF, SFS or FSS, giving exact probability «\tfrac{3}{8}=0.375»—close to the observed proportion in 100 repeated experiments.",
     r"ஒன்றையொன்று சாராத மூன்று சமவாய்ப்பு முயற்சிகளில் («p=\tfrac{1}{2}») இரண்டு வெற்றிகள் வெ–வெ–தோ, வெ–தோ–வெ, தோ–வெ–வெ என மூன்று வழிகளில் வந்து துல்லிய நிகழ்தகவு «\tfrac{3}{8}=0.375»-ஐத் தரும்; இது 100 சோதனைகளின் உற்றுநோக்கிய விகிதத்திற்கு மிக அருகில் இருக்கும்."),
    ("Dependent trials or varying success probabilities generally do not give this binomial formula. Also, finite-sample observed frequencies naturally fluctuate slightly around theoretical probabilities.",
     "முயற்சிகள் சார்புடையவையாகவோ வெற்றி நிகழ்தகவு மாறுபடுவதாகவோ இருந்தால் பொதுவாக இச்சூத்திரம் பொருந்தாது. மேலும் முடிவுறு எண்ணிக்கைச் சோதனைகளில் உற்றுநோக்கிய நிகழ்வெண்கள் கோட்பாட்டு நிகழ்தகவுகளைச் சுற்றிச் சிறிது மாறுபடும்."),
    scene="binomial",
)

OPERATIONS = lesson(
    12, "binary-operations-and-modular-arithmetic", "12.2", "12.1",
    ("Binary operations, Cayley tables and Boolean matrices", "ஈருறுப்புச் செயலிகள், செயல் அட்டவணைகள், பூலியன் அணிகள்"),
    ("A binary operation returns an element of the same set for every ordered pair. On a finite set, its Cayley operation table lets you verify closure, commutativity, identity, and inverses directly, alongside modular arithmetic and Boolean matrices.",
     "ஒரு கணத்தின் ஒவ்வொரு வரிசைச் சோடிக்கும் அதே கணத்தின் ஓர் உறுப்பை ஈருறுப்புச் செயலி தருகிறது. முடிவுறு கணத்தின் செயல் அட்டவணையில் அடைவு, பரிமாற்று, சமனி, எதிருறுப்புப் பண்புகளை நேரடியாகச் சரிபார்க்கலாம்; மட்டு எண்கணிதமும் பூலியன் அணிகளும் முக்கியச் சான்றுகள்."),
    [r"*:S\times S\to S,\qquad (a*b)*c=a*(b*c)", r"a*e=e*a=a,\qquad a*a^{-1}=a^{-1}*a=e",
     r"(A\vee B)_{ij}=\max(a_{ij},b_{ij})", r"(A\wedge B)_{ij}=\min(a_{ij},b_{ij})"],
    (r"From a finite Cayley table on «S»: (1) closure holds iff every entry in the body belongs to «S»; (2) commutativity holds iff the table is symmetric across the main diagonal; (3) an element «e» is the identity iff its row copies the top header and its column copies the left header; (4) an element «a» has inverse «b» iff «a*b=e=b*a»; (5) associativity cannot be read by visual symmetry and must be verified on triples (or proved algebraically). For Boolean matrices of fixed order, entrywise join «A\vee B» and meet «A\wedge B» are closed, commutative, and associative.",
     r"முடிவுறு கணம் «S»-ன் செயல் அட்டவணையில்: (1) உள்ளீடுகள் அனைத்தும் «S»-இல் அமைந்தால் மட்டுமே அடைவுப் பண்பு உண்டு; (2) முதன்மை மூலைவிட்டத்தைப் பொறுத்து அட்டவணை சமச்சீராக இருந்தால் பரிமாற்றுப் பண்பு உண்டு; (3) «e»-ன் நிரை மேல் தலைப்பையும் நிரல் இடது தலைப்பையும் ஒத்திருந்தால் அது சமனி; (4) «a*b=e=b*a» எனில் «b» என்பது «a»-ன் எதிருறுப்பு; (5) சேர்ப்புப் பண்பைச் சமச்சீரால் அறிய முடியாது—மும்மைகளில் சரிபார்க்கவோ இயற்கணிதமாக நிரூபிக்கவோ வேண்டும். ஒரே வரிசை பூலியன் அணிகளில் உறுப்புவாரி «A\vee B», «A\wedge B» ஆகியவை அடைவு, பரிமாற்று, சேர்ப்புப் பண்புகளை நிறைவு செய்கின்றன."),
    (r"In addition modulo 5 on «\mathbb Z_5», «3+4\equiv 2\pmod 5», the identity is 0 (row 0 and column 0 repeat «0,1,2,3,4»), and 2 is inverse to 3 since «3+2\equiv 0». Under multiplication modulo 5 on «\mathbb Z_5\setminus\{0\}», the identity is 1 and «2\cdot 3\equiv 1», so 2 and 3 are multiplicative inverses.",
     r"«\mathbb Z_5»-இல் மட்டு 5 கூட்டலில் «3+4\equiv 2\pmod 5»; 0 சமனி (0-ஆம் நிரையும் நிரலும் «0,1,2,3,4»-ஐத் தரும்); «3+2\equiv 0» என்பதால் 3-ன் எதிருறுப்பு 2. «\mathbb Z_5\setminus\{0\}»-இல் மட்டு 5 பெருக்கலில் 1 சமனி; «2\cdot 3\equiv 1» என்பதால் 2, 3 ஒன்றிற்கொன்று பெருக்கல் எதிருறுப்புகள்."),
    (r"A symmetric table checks commutativity only—never associativity. Under multiplication modulo «m», zero never has a multiplicative inverse, and nonzero divisors of «m» lack inverses when «m» is composite.",
     r"சமச்சீர் அட்டவணை பரிமாற்றுப் பண்பை மட்டுமே காட்டும்—சேர்ப்புப் பண்பை அன்று. மட்டு «m» பெருக்கலில் பூச்சியத்திற்கு எதிருறுப்பு இல்லை; «m» பகு எண்ணாக இருந்தால் «m»-ன் காரணிகளுக்கும் பெருக்கல் எதிருறுப்பு இல்லை."),
    scene="cayley",
    extra_scene="booleanProduct",
)

LOGIC = lesson(
    12, "truth-tables-and-equivalence", "12.3", "12.2",
    ("Connectives, truth tables, equivalence and duality", "தர்க்க இணைப்புகள், மெய்மை அட்டவணைகள், சமானம், இருமை"),
    ("Every compound proposition combines atomic truth values using five standard connectives: negation, conjunction, disjunction, conditional, and biconditional. Equal truth-table columns establish logical equivalence, and duality pairs laws automatically.",
     "ஒவ்வொரு கூட்டுக் கூற்றும் மறுப்பு, இணைப்பு, பிரிப்பு, நிபந்தனை, இரு நிபந்தனை ஆகிய ஐந்து தர்க்க இணைப்புகளால் மெய்மை மதிப்புகளை இணைக்கிறது. சமமான மெய்மை நிரல்கள் தர்க்கச் சமானத்தை உறுதிசெய்கின்றன; இருமைக் கொள்கை விதிகளை இணையாகத் தருகிறது."),
    [r"(p\to q)\equiv(\neg p\lor q)", r"(p\leftrightarrow q)\equiv((p\to q)\land(q\to p))",
     r"\neg(p\land q)\equiv(\neg p\lor\neg q)", r"\neg(p\lor q)\equiv(\neg p\land\neg q)"],
    (r"Review all five connectives: «\neg p» flips truth value; «p\land q» is true iff both hold; «p\lor q» is false iff both fail; the conditional «p\to q» is false ONLY when «p» is true and «q» is false; the biconditional «p\leftrightarrow q» is true iff both statements share the same truth value. A statement true in every row is a tautology, false in every row a contradiction, and mixed a contingency. For «p\to q», its converse is «q\to p», its inverse is «\neg p\to\neg q», and its contrapositive is «\neg q\to\neg p» (which is logically equivalent to «p\to q»). By the duality principle, replacing «\land\leftrightarrow\lor» and «\mathsf T\leftrightarrow\mathsf F» in a valid equivalence using only «\neg,\land,\lor,\mathsf T,\mathsf F» produces another valid equivalence.",
     r"ஐந்து இணைப்புகளும்: «\neg p» மெய்மையை மாற்றும்; «p\land q» இரண்டும் மெய்யானால் மட்டுமே மெய்; «p\lor q» இரண்டும் பொய்யானால் மட்டுமே பொய்; நிபந்தனைக் கூற்று «p\to q» என்பது «p» மெய், «q» பொய் என்ற ஒரே நிலையில் பொய்; இரு நிபந்தனைக் கூற்று «p\leftrightarrow q» இரு கூற்றுகளும் ஒரே மெய்மை மதிப்பு கொண்டால் மெய். எல்லா நிரைகளிலும் மெய் எனில் மெய்மம், எல்லாவற்றிலும் பொய் எனில் முரண்பாடு, மற்றவை நிச்சயமின்மை. «p\to q»-க்கு மறுதலை «q\to p», எதிர்மறை «\neg p\to\neg q», நேர்மாறு «\neg q\to\neg p» (இது «p\to q»-க்குத் தர்க்கச் சமானம்). இருமைக் கொள்கைப்படி «\neg,\land,\lor,\mathsf T,\mathsf F» மட்டும் உள்ள சமானத்தில் «\land\leftrightarrow\lor», «\mathsf T\leftrightarrow\mathsf F» மாற்றினால் மற்றொரு சரியான சமானம் கிடைக்கும்."),
    (r"If «p» is “n is divisible by 4” and «q» is “n is even”, then «p\to q» and its contrapositive «\neg q\to\neg p» hold for all integers, while the converse «q\to p» fails at «n=6». Duality turns «p\lor(p\land q)\equiv p» directly into «p\land(p\lor q)\equiv p».",
     r"«p» என்பது “n ஆனது 4-ஆல் வகுபடும்”, «q» என்பது “n இரட்டை எண்” எனில் அனைத்து முழுக்களுக்கும் «p\to q» மற்றும் அதன் நேர்மாறு «\neg q\to\neg p» மெய்; ஆனால் மறுதலை «q\to p» என்பது «n=6»-க்குத் தவறும். இருமைக் கொள்கை «p\lor(p\land q)\equiv p»-ஐ உடனே «p\land(p\lor q)\equiv p» ஆக மாற்றும்."),
    (r"Do not apply duality directly to «\to» or «\leftrightarrow» before rewriting them with «\neg,\land,\lor». The contrapositive «\neg q\to\neg p» matches «p\to q», whereas the converse «q\to p» and inverse «\neg p\to\neg q» are equivalent to each other, not to «p\to q».",
     r"«\to» அல்லது «\leftrightarrow» ஆகியவற்றை «\neg,\land,\lor» வடிவில் மாற்றாமல் இருமைக் கொள்கையை நேரடியாகப் பயன்படுத்த வேண்டாம். நேர்மாறு «\neg q\to\neg p» ஆனது «p\to q»-க்குச் சமானம்; மறுதலை «q\to p» மற்றும் எதிர்மறை «\neg p\to\neg q» ஒன்றிற்கொன்று சமானமே தவிர «p\to q»-க்குச் சமானமன்று."),
    scene="logic",
)

LESSONS = [MASS, DENSITY, EXPECTATION, BINOMIAL, OPERATIONS, LOGIC]

ITEMS = [
    item(BINOMIAL, "two-successful-trials", "standard",
         (r"In four independent trials «p=\tfrac{1}{2}». What is the probability of exactly two successes?",
          r"ஒன்றையொன்று சாராத நான்கு முயற்சிகளில் «p=\tfrac{1}{2}». சரியாக இரண்டு வெற்றிகள் கிடைக்கும் நிகழ்தகவு என்ன?"),
         ("Count the ways to choose the two successful positions.", "வெற்றிக்கான இரண்டு இடங்களைத் தேர்ந்தெடுக்கும் வழிகளை எண்ணுக."),
         (r"There are «\binom{4}{2}=6» arrangements, each with probability «\tfrac{1}{16}». The total is «\tfrac{6}{16}=\tfrac{3}{8}».",
          r"«\binom{4}{2}=6» வரிசைகள். ஒவ்வொன்றின் நிகழ்தகவும் «\tfrac{1}{16}». மொத்தம் «\tfrac{6}{16}=\tfrac{3}{8}»."),
         2, [
             (r"\dfrac{1}{16}", "This is the probability of one order only.", "இது ஒரே வரிசையின் நிகழ்தகவு."),
             (r"\dfrac{3}{8}", "This counts all six ways to place the two successes.", "இது இரு வெற்றிகளை அமைக்கும் ஆறு வழிகளையும் எண்ணுகிறது."),
             (r"\dfrac{1}{4}", "This fixes two particular positions as successes and leaves the others unrestricted.", "இது குறிப்பிட்ட இரு இடங்களில் வெற்றியை மட்டும் கோருகிறது. மற்ற இடங்களைக் கட்டுப்படுத்துவதில்லை."),
             (r"\dfrac{1}{2}", "Symmetry pairs X = k with X = 4 − k. It does not give probability one half at the centre.", "சமச்சீர் X = k, X = 4 − k ஆகியவற்றை இணைக்கிறது. நடு மதிப்பின் நிகழ்தகவு பாதி ஆகாது."),
         ]),
    item(LOGIC, "only-false-row", "foundation",
         (r"For which ordered truth values «(p,q)» is «p\to q» false? Use 1 for true and 0 for false.",
          r"எந்த வரிசை மெய்மை மதிப்புகள் «(p,q)»-க்கு «p\to q» பொய்? மெய்க்கு 1, பொய்க்கு 0 பயன்படுத்துக."),
         ("Look for the row where the premise holds but its conclusion fails.", "முன்கூற்று மெய்யாகியும் அதன் முடிவு தவறும் நிரையைக் கண்டறிக."),
         ("The conditional fails only with a true premise and a false conclusion, «(1,0)».",
          "முன்கூற்று மெய், முடிவு பொய் என்ற «(1,0)» நிலையில் மட்டுமே நிபந்தனைக் கூற்று பொய்."),
         3, [
             ("(0,0)", "A false premise does not violate the conditional.", "முன்கூற்று பொய்யெனில் நிபந்தனைக் கூற்று மீறப்படாது."),
             ("(0,1)", "The premise is false; the conclusion being true does not change that.", "முன்கூற்று பொய். முடிவு மெய்யாக இருப்பதால் அது மாறாது."),
             ("(1,0)", "The premise holds and the required conclusion does not.", "முன்கூற்று மெய். தேவைப்படும் முடிவு பொய்."),
             ("(1,1)", "The conclusion is true when the premise is true.", "முன்கூற்று மெய்யாகவும் முடிவு மெய்யாகவும் உள்ளது."),
         ]),
]
