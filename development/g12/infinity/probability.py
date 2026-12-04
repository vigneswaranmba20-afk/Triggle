"""Probability distributions and discrete mathematics."""

from . import item, lesson


MASS = lesson(
    11, "random-variables-and-mass", "11.2 11.3", "11.2",
    ("Turn outcomes into a mass function", "விளைவுகளை நிகழ்தகவு நிறைச் சார்பாக மாற்றுதல்"),
    ("A random variable assigns a number to each outcome. To find the probability of a number, group all the outcomes that give that number and add their probabilities.",
     "சமவாய்ப்பு மாறி ஒவ்வொரு விளைவுக்கும் ஓர் எண்ணை ஒதுக்குகிறது. ஓர் எண்ணின் நிகழ்தகவை அறிய அந்த எண்ணைத் தரும் எல்லா விளைவுகளின் நிகழ்தகவுகளையும் கூட்டுக."),
    [r"p(x)=P(X=x),\quad p(x)\ge0,\quad \sum_xp(x)=1",
     r"F(t)=P(X\le t)=\sum_{x\le t}p(x)"],
    ("The grouped events are mutually exclusive and exhaust the sample space. That is why their probabilities sum to one. The cumulative distribution is a right-continuous step function. Each jump equals the mass at that value.",
     "தொகுக்கப்பட்ட நிகழ்ச்சிகள் ஒன்றையொன்று விலக்குகின்றன. அவை கூறுவெளி முழுவதையும் உள்ளடக்குகின்றன. அதனால் அவற்றின் நிகழ்தகவுகளின் கூடுதல் ஒன்று. திரள் பரவல் வலப்புறத் தொடர்ச்சியுள்ள படிச் சார்பு. ஒவ்வொரு தாவலின் உயரமும் அப்புள்ளியின் நிறை."),
    ("For two independent fair tosses, the number of heads gives masses «1/4,1/2,1/4» at «0,1,2». Thus «F(1)=3/4» since it includes both 0 and 1.",
     "ஒன்றையொன்று சாராத இரு சமவாய்ப்பு நாணயச் சுண்டல்களில் தலைகளின் எண்ணிக்கை «0,1,2»-க்கு நிறைகள் «1/4,1/2,1/4». எனவே 0, 1 இரண்டும் சேர்ந்து «F(1)=3/4»."),
    ("Several outcomes can give the same number. In the two-toss case, HT and TH both contribute to mass at 1 and must both be counted.",
     "பல விளைவுகள் ஒரே எண்ணைத் தரலாம். இரு சுண்டல்களில் தலை–பூ, பூ–தலை இரண்டுமே 1 என்ற எண்ணுக்குப் பங்களிக்கின்றன. இரண்டையும் எண்ணுக."),
)

DENSITY = lesson(
    11, "density-and-cumulative-probability", "11.4", "11.3",
    ("Read probability as area under a density", "அடர்த்திக்குக் கீழுள்ள பரப்பாக நிகழ்தகவைக் காணுதல்"),
    ("A probability density distributes probability across intervals. Its height describes local concentration. The area under that height over an interval is the probability.",
     "நிகழ்தகவு அடர்த்தி இடைவெளிகளில் நிகழ்தகவைப் பரப்புகிறது. அதன் உயரம் அந்த இடத்திலுள்ள செறிவைக் குறிக்கும். இடைவெளியில் அதற்குக் கீழுள்ள பரப்பு நிகழ்தகவு."),
    [r"f(x)\ge0,\quad\int_{-\infty}^{\infty}f(x)\,dx=1",
     r"F(t)=\int_{-\infty}^t f(x)\,dx",
     r"P(a<X\le b)=F(b)-F(a)"],
    ("A density yields a continuous cumulative distribution and assigns zero probability to any single point. The fundamental theorem gives «F'(t)=f(t)» at points where the density is continuous.",
     "அடர்த்தியால் தொடர்ச்சியான திரள் பரவல் கிடைக்கிறது. தனிப் புள்ளியின் நிகழ்தகவு பூச்சியம். அடர்த்தி தொடர்ச்சியாக உள்ள புள்ளிகளில் அடிப்படைத் தேற்றப்படி «F'(t)=f(t)»."),
    (r"If «f(x)=2» for «0<x<1/2» and zero otherwise, its total area is 1. The event «0<X<1/4» has probability «2\cdot(1/4)=1/2».",
     r"«0<x<1/2»-இல் «f(x)=2» என்றும் மற்ற இடங்களில் பூச்சியம் என்றும் இருந்தால் முழுப் பரப்பு 1. «0<X<1/4» நிகழ்ச்சியின் நிகழ்தகவு «2\cdot(1/4)=1/2»."),
    ("A density may exceed 1. It is the integrated probability of an interval, not the density height, that must be at most 1.",
     "அடர்த்தி 1-ஐவிட அதிகமாக இருக்கலாம். ஓர் இடைவெளியில் தொகையால் கிடைக்கும் நிகழ்தகவுதான் அதிகபட்சம் 1. அடர்த்தியின் உயரத்திற்கு அந்த வரம்பில்லை."),
)

EXPECTATION = lesson(
    11, "expectation-and-variance", "11.5", "11.4",
    ("Weighted centre and spread", "எடையிட்ட மையமும் சிதறலும்"),
    ("Expectation is the probability-weighted centre. Variance measures the average squared distance from that centre. Standard deviation puts the spread back into the original units.",
     "எதிர்பார்ப்பு என்பது நிகழ்தகவை எடையாகக் கொண்ட மையம். பரவற்படி அந்த மையத்திலிருந்து உள்ள தொலைவுகளின் வர்க்கச் சராசரி. திட்ட விலக்கம் அதே தொடக்க அலகில் சிதறலைக் கொடுக்கும்."),
    [r"\mu=E[X]=\sum_x x p(x)", r"\operatorname{Var}(X)=E[X^2]-\mu^2",
     r"\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)"],
    (r"Expanding «(X-\mu)^2» and taking expectations gives the variance formula when the second moment is finite. Adding a constant moves both the values and their centre equally. Scaling by a scales the deviations by a and their squares by «a^2». For a density, replace the weighted sums with integrals.",
     r"இரண்டாம் திருப்புத்திறன் முடிவுடையபோது «(X-\mu)^2»-ஐ விரித்து எதிர்பார்ப்பை எடுத்தால் பரவற்படிச் சூத்திரம் கிடைக்கும். மாறிலியைக் கூட்டினால் மதிப்புகளும் மையமும் சமமாக நகரும். a-ஆல் பெருக்கினால் விலக்கங்கள் a மடங்காகவும் அவற்றின் வர்க்கங்கள் «a^2» மடங்காகவும் மாறும். அடர்த்திக்கு எடையிட்ட கூடுதல்களுக்குப் பதில் தொகைகளைப் பயன்படுத்துக."),
    ("If X takes 0 and 4 with probability one half each, then «E[X]=2», «E[X^2]=8», and the variance is 4. Its standard deviation is 2.",
     "X ஆனது 0, 4 மதிப்புகளைத் தலா பாதி நிகழ்தகவுடன் பெற்றால் «E[X]=2», «E[X^2]=8». பரவற்படி 4. திட்ட விலக்கம் 2."),
    ("An expected value need not be a possible observation. Here X never equals its mean of 2.",
     "எதிர்பார்ப்பு ஒரு சாத்தியமான விளைவாகவே இருக்க வேண்டியதில்லை. இங்கு X அதன் சராசரி 2-ஐ எப்போதும் பெறாது."),
)

BINOMIAL = lesson(
    11, "bernoulli-and-binomial", "11.6", "11.5",
    ("From one Bernoulli trial to a count of successes", "ஒரு பெர்னூலி முயற்சியிலிருந்து வெற்றிகளின் எண்ணிக்கைக்கு"),
    ("A Bernoulli variable is 1 on success and 0 on failure. A binomial variable counts the successes in a fixed number of independent trials with the same success probability.",
     "பெர்னூலி மாறி வெற்றியில் 1, தோல்வியில் 0. ஒரே வெற்றி நிகழ்தகவுள்ள, ஒன்றையொன்று சாராத குறிப்பிட்ட எண்ணிக்கை முயற்சிகளில் வெற்றிகளை ஈருறுப்பு மாறி எண்ணுகிறது."),
    [r"P(X=k)=\binom nk p^k(1-p)^{n-k}", r"E[X]=np,\quad \operatorname{Var}(X)=np(1-p)"],
    ("A fixed arrangement with k successes has probability «p^k(1-p)^{n-k}». Choose which k trial positions are successes. Adding the resulting probabilities gives one by the binomial theorem. Means add, and for independent trials variances add. A one-point distribution has zero variance; a two-point distribution can be made by rescaling a Bernoulli outcome.",
     "k வெற்றிகளுள்ள ஒரு குறிப்பிட்ட வரிசையின் நிகழ்தகவு «p^k(1-p)^{n-k}». வெற்றி பெறும் k முயற்சி இடங்களைத் தேர்ந்தெடுக்கவும். ஈருறுப்புத் தேற்றப்படி இந்நிகழ்தகவுகளின் கூடுதல் ஒன்று. சராசரிகள் கூடும். சார்பற்ற முயற்சிகளின் பரவற்படிகளும் கூடும். ஒரு புள்ளிப் பரவலின் பரவற்படி பூச்சியம். பெர்னூலி விளைவின் அளவை மாற்றி இரு புள்ளிப் பரவலைப் பெறலாம்."),
    ("In three independent fair trials, two successes can occur as SSF, SFS or FSS. Each is one eighth, so the probability is three eighths.",
     "ஒன்றையொன்று சாராத மூன்று சமவாய்ப்பு முயற்சிகளில் இரண்டு வெற்றிகள் வெ–வெ–தோ, வெ–தோ–வெ, தோ–வெ–வெ என வரலாம். ஒவ்வொன்றின் நிகழ்தகவும் எட்டில் ஒன்று. கூடுதல் எட்டில் மூன்று."),
    ("Dependent trials or varying success probabilities generally do not give this binomial formula. When p is 0 or 1 the distribution concentrates at one point.",
     "முயற்சிகள் சார்புடையவையாகவோ வெற்றி நிகழ்தகவு மாறுபடுவதாகவோ இருந்தால் பொதுவாக இச்சூத்திரம் பொருந்தாது. p என்பது 0 அல்லது 1 எனில் பரவல் ஒரு புள்ளியில் குவியும்."),
    scene="binomial",
)

OPERATIONS = lesson(
    12, "binary-operations-and-modular-arithmetic", "12.2", "12.1",
    ("Test a binary operation one property at a time", "ஈருறுப்புச் செயலியின் பண்புகளை ஒவ்வொன்றாகச் சோதித்தல்"),
    ("A binary operation returns an element of the same set for every ordered pair in that set. An operation table gives all its results when the set is finite.",
     "ஒரு கணத்தின் ஒவ்வொரு வரிசைச் சோடிக்கும் அதே கணத்தின் ஓர் உறுப்பை ஈருறுப்புச் செயல் தருகிறது. முடிவுறு கணத்தில் செயல் அட்டவணை அனைத்து விடைகளையும் காட்டும்."),
    [r"*:S\times S\to S", r"(a*b)*c=a*(b*c)", r"a*e=e*a=a"],
    ("Closure means every output lies in S. Commutativity swaps inputs, but associativity compares grouping among three inputs. An identity acts on both sides. With an identity e, an inverse for a must produce e in both orders. For modular addition, reducing each sum modulo m keeps it in the residue set; subtraction from zero yields its inverse.",
     "அடைவு என்பது ஒவ்வொரு விடையும் S-இல் அமைதல். பரிமாற்றுப் பண்பு உள்ளீடுகளை இடமாற்றுகிறது. சேர்ப்புப் பண்பு மூன்று உள்ளீடுகளின் அடைப்புகளை ஒப்பிடுகிறது. சமனி இரு புறமும் செயல்படும். சமனி e எனில் a-ன் நேர்மாறு இரு வரிசைகளிலும் e-ஐத் தர வேண்டும். மட்டுக் கூட்டலில் ஒவ்வொரு கூடுதலையும் m-ஆல் மீதியாக்கினால் மீதிக் கணத்திலேயே அமையும். பூச்சியத்திலிருந்து கழித்தால் எதிருறுப்பு கிடைக்கும்."),
    (r"In addition modulo 5, «3+4\equiv2». The identity is 0, and 2 is inverse to 3. Boolean matrices of a fixed size can instead be combined entry by entry using OR or AND; the resulting entries remain 0 or 1.",
     r"மட்டு 5 கூட்டலில் «3+4\equiv2». சமனி 0. 3-ன் எதிருறுப்பு 2. ஒரே அளவுள்ள பூலியன் அணிகளை ஒவ்வொரு உறுப்பாக OR அல்லது AND மூலம் இணைக்கலாம். கிடைக்கும் உறுப்புகள் 0 அல்லது 1."),
    ("A symmetric table checks commutativity only. Associativity needs all triples on a finite set or a general proof. A single counterexample refutes a universal property.",
     "சமச்சீர் அட்டவணை பரிமாற்றுப் பண்பை மட்டும் சரிபார்க்கும். சேர்ப்புப் பண்புக்கு முடிவுறு கணத்தின் எல்லா மும்மைகளையும் சோதிக்கவோ பொதுவாக நிரூபிக்கவோ வேண்டும். ஒரு மறுப்புச் சான்றே பொதுப் பண்பை மறுக்கப் போதும்."),
)

LOGIC = lesson(
    12, "truth-tables-and-equivalence", "12.3", "12.2",
    ("Read implication with a truth table", "மெய்மை அட்டவணையால் உட்குறிப்பைப் புரிதல்"),
    ("A proposition has a truth value. A connective combines propositions by a fixed rule. An implication promises that whenever its premise holds, its conclusion holds too.",
     "கூற்றுக்கு மெய் அல்லது பொய் மதிப்பு உண்டு. தர்க்க இணைப்பு ஒரு விதிப்படி கூற்றுகளை இணைக்கிறது. முன்கூற்று மெய்யாக இருக்கும்போதெல்லாம் முடிவும் மெய்யாக இருக்கும் என உட்குறிப்பு கூறுகிறது."),
    [r"(p\Rightarrow q)\equiv(\neg p\lor q)",
     r"\neg(p\land q)\equiv(\neg p\lor\neg q)"],
    (r"Implication fails exactly when p is true and q false. The expression «\neg p\lor q» has the same truth values in all four rows. Equal output columns establish logical equivalence. A formula true in every row is a tautology, false in every row a contradiction, and otherwise a contingency.",
     r"p மெய், q பொய் என்ற ஒரே நிலையில் உட்குறிப்பு பொய்யாகும். «\neg p\lor q»-க்கும் நான்கு நிரைகளிலும் அதே மெய்மை மதிப்புகள். வெளியீட்டு நிரல்கள் ஒன்றாயிருந்தால் தர்க்கச் சமானம் உறுதியாகும். எல்லா நிரைகளிலும் மெய் மிகை மெய்மை, எல்லாவற்றிலும் பொய் முரண்பாடு, மற்றவை மெய்மாறி."),
    (r"If «p» means a number is divisible by 4 and «q» means it is even, «p\Rightarrow q» holds for all integers. The converse fails at 6. Boolean duality interchanges AND with OR and the constants true with false, as in the pair of De Morgan laws.",
     r"«p» என்பது எண் 4-ஆல் வகுபடுகிறது, «q» என்பது இரட்டை எண் எனில் அனைத்து முழுக்களுக்கும் «p\Rightarrow q» பொருந்தும். தலைகீழ்க் கூற்று 6-க்கு தவறும். பூலியன் இருமையில் AND, OR ஆகியவையும் மெய், பொய் மாறிலிகளும் இடமாறும். டி மார்கன் விதிகளின் சோடி ஒரு சான்று."),
    (r"The contrapositive «\neg q\Rightarrow\neg p» is equivalent to the implication. The converse «q\Rightarrow p» is not generally equivalent.",
     r"எதிர்மறை மறுதலை «\neg q\Rightarrow\neg p» உட்குறிப்புக்குச் சமானம். மறுதலை «q\Rightarrow p» பொதுவாகச் சமானமன்று."),
    scene="logic",
)

LESSONS = [MASS, DENSITY, EXPECTATION, BINOMIAL, OPERATIONS, LOGIC]

ITEMS = [
    item(BINOMIAL, "two-successful-trials", "standard",
         ("In four independent trials «p=1/2». What is the probability of exactly two successes?",
          "ஒன்றையொன்று சாராத நான்கு முயற்சிகளில் «p=1/2». சரியாக இரண்டு வெற்றிகள் கிடைக்கும் நிகழ்தகவு என்ன?"),
         ("Count the ways to choose the two successful positions.", "வெற்றிக்கான இரண்டு இடங்களைத் தேர்ந்தெடுக்கும் வழிகளை எண்ணுக."),
         (r"There are «\binom42=6» arrangements, each with probability «1/16». The total is «6/16=3/8».",
          r"«\binom42=6» வரிசைகள். ஒவ்வொன்றின் நிகழ்தகவும் «1/16». மொத்தம் «6/16=3/8»."),
         2, [
             (r"\dfrac1{16}", "This is the probability of one order only.", "இது ஒரே வரிசையின் நிகழ்தகவு."),
             (r"\dfrac38", "This counts all six ways to place the two successes.", "இது இரு வெற்றிகளை அமைக்கும் ஆறு வழிகளையும் எண்ணுகிறது."),
             (r"\dfrac14", "This fixes two particular positions as successes and leaves the others unrestricted.", "இது குறிப்பிட்ட இரு இடங்களில் வெற்றியை மட்டும் கோருகிறது. மற்ற இடங்களைக் கட்டுப்படுத்துவதில்லை."),
             (r"\dfrac12", "Symmetry pairs X = k with X = 4 − k. It does not give probability one half at the centre.", "சமச்சீர் X = k, X = 4 − k ஆகியவற்றை இணைக்கிறது. நடு மதிப்பின் நிகழ்தகவு பாதி ஆகாது."),
         ]),
    item(LOGIC, "only-false-row", "foundation",
         (r"For which ordered truth values «(p,q)» is «p\Rightarrow q» false? Use 1 for true and 0 for false.",
          r"எந்த வரிசை மெய்மை மதிப்புகள் «(p,q)»-க்கு «p\Rightarrow q» பொய்? மெய்க்கு 1, பொய்க்கு 0 பயன்படுத்துக."),
         ("Look for the row where the premise holds but its promise fails.", "முன்கூற்று மெய்யாகியும் அதன் முடிவு தவறும் நிரையைக் கண்டறிக."),
         ("The promise fails only with a true premise and a false conclusion, «(1,0)».",
          "முன்கூற்று மெய், முடிவு பொய் என்ற «(1,0)» நிலையில் மட்டுமே உட்குறிப்பு பொய்."),
         3, [
             ("(0,0)", "A false premise does not violate the implication.", "முன்கூற்று பொய்யெனில் உட்குறிப்பு மீறப்படாது."),
             ("(0,1)", "The premise is false; the conclusion being true does not change that.", "முன்கூற்று பொய். முடிவு மெய்யாக இருப்பதால் அது மாறாது."),
             ("(1,0)", "The premise holds and the required conclusion does not.", "முன்கூற்று மெய். தேவைப்படும் முடிவு பொய்."),
             ("(1,1)", "The conclusion is true when the premise is true.", "முன்கூற்று மெய்யாகவும் முடிவு மெய்யாகவும் உள்ளது."),
         ]),
]
