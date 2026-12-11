"""Exercise 1.8. Option order is fixed to the 2025 English and Tamil editions."""
from .mcq_checks import CHECKS
from content import block, matrix as M, textbook_item, textbook_source

EX18 = textbook_source("g12-ch1-ex1-8-euclid-2025.json")

def records():
    bank = []

    def add(correct, quick, deep, math, *, note=None, answer=None):
        key = str(len(bank) + 1)
        source = EX18["questions"][key]
        winners = correct if isinstance(correct, list) else [correct]
        if answer is None:
            if len(winners) == 1:
                answer = block(f"Option {winners[0]}", f"விடை {winners[0]}")
            else:
                answer = block(
                    "Options " + " and ".join(map(str, winners)),
                    "விடைகள் " + " மற்றும் ".join(map(str, winners)),
                )
        bank.append(textbook_item(
            EX18, key, [block(*quick, *math)], [block(*deep), block(*CHECKS[int(key) - 1])],
            answer, options=source["options"], correct=winners, editionNote=note,
        ))

    adj = r'\operatorname{adj}'

    add(2,
        ("For the intended identity in A, apply the adjoint determinant law twice and match the exponents.","A-க்கு இது ஒரு முற்றொருமை எனக் கொண்டு, சேர்ப்பு அணியின் அணிக்கோவை விதியை இருமுறை பயன்படுத்தி அடுக்குகளை ஒப்பிடுக."),
        ("An identity matrix of any of the listed orders has determinant 1 and satisfies the equality. Its order cannot be determined from the equality alone.","கொடுக்கப்பட்ட எந்த வரிசையிலும் அலகு அணியின் அணிக்கோவை 1. அது சமன்பாட்டை நிறைவு செய்வதால் ஒரு தனி அணிக்கு இச்சமன்பாட்டிலிருந்து மட்டும் வரிசையைத் தீர்மானிக்க முடியாது."),
        [r'|\operatorname{adj}(\operatorname{adj} A)|=|A|^{(n-1)^2}',r'(n-1)^2=9,\quad n=4'],
        answer=block("Option 2 if the equality is an identity in A.", "A-க்கு இது முற்றொருமை எனில் விடை 2.", r'n=4'))
    add(3,
        ("Transpose the product, then use the given commutation to cancel inverse pairs.","பெருக்கலின் நிரல்நிரை மாற்றை எடுத்து, கேள்வியில் தரப்பட்ட பரிமாற்ற விதியால் நேர்மாறு இணைகளைச் சுருக்குக."),
        ("Transposing reverses the order of the factors. The condition lets you exchange only A and its transpose here. The product must act as the identity on all three coordinates.","பெருக்கலின் நிரல்நிரை மாற்றில் காரணிகளின் வரிசை மாறும். இங்கே A, அதன் நிரல்நிரை மாற்று இரண்டையும் இடமாற்ற அனுமதிப்பது கொடுக்கப்பட்ட நிபந்தனை. முடிவில் மூன்று ஆயங்களும் மாறாமல் இருக்கின்றன."),[r'BB^T=A^{-1}(A^TA)(A^T)^{-1}=I_3'])
    add(2,
        ("A has determinant one. Scaling both rows of a 2 by 2 matrix by three multiplies its determinant by nine.","A இன் அணிக்கோவை 1. இரு நிரைகளையும் 3 ஆல் பெருக்குவதால் அணிக்கோவை 9 மடங்கு ஆகிறது."),
        ("For a matrix of order two the adjoint has the same determinant as the original. The numerator is therefore one, even after two adjoints.","இரண்டாம் வரிசை அணிக்கும் அதன் சேர்ப்பு அணிக்கும் ஒரே அணிக்கோவை. எனவே இருமுறை சேர்ப்பு அணி எடுத்த பின்னரும் தொகுதி 1."),[r'|A|=6-5=1,\quad |C|=3^2|A|=9'])
    add(3,
        ("Multiply on the right by the inverse of the known matrix.","தெரிந்த அணியின் நேர்மாறால் இருபுறமும் வலப்பக்கத்தில் பெருக்குக."),("Its determinant is 6. The factor six cancels the denominator in the inverse. Multiply the selected option by the given matrix to recover 6I.","அணிக்கோவை 6. நேர்மாற்றின் பகுதியில் உள்ள 6 சுருங்கும். தேர்ந்த அணியைக் கொடுக்கப்பட்ட அணியால் பெருக்கினால் 6I கிடைக்கும்."),['A='+M([[4,2],[-1,1]])])
    add(4,
        ("Subtract entries and compare with the inverse formula.","உறுப்புகளைக் கழித்து நேர்மாறு வாய்பாட்டுடன் ஒப்பிடுக."),("The adjoint interchanges the diagonal entries and changes the signs of the other two. The determinant is 14−12=2. Only the last multiplier gives the adjoint.","சேர்ப்பு அணியில் முதன்மை மூலைவிட்ட உறுப்புகள் இடம் மாறும். மற்ற இரண்டின் குறி மாறும். அணிக்கோவை 14−12=2. எனவே நேர்மாற்றை 2 ஆல் பெருக்க வேண்டும்."),['9I_2-A='+M([[2,-3],[-4,7]])+r'=2A^{-1}'])
    add(2,
        ("Multiply the two determinants.","இரு அணிக்கோவைகளையும் பெருக்குக."),("The order is two, so taking the adjoint preserves the determinant. In B the off-diagonal product is subtracted, which explains the negative sign.","வரிசை 2 என்பதால் சேர்ப்பு அணியின் அணிக்கோவை மாறாது. B இல் எதிர் மூலைவிட்டப் பெருக்கற்பலனைக் கழிப்பதால் எதிர்மக் குறி கிடைக்கிறது."),[r'|A|=10,\quad |B|=-8,\quad |\operatorname{adj}(AB)|=-80'])
    add(4,
        ("Expand along the last column and equate to the square of det(A).","கடைசி நிரலைப் பொறுத்து விரித்து, A இன் அணிக்கோவையின் வர்க்கத்திற்குச் சமன்செய்க."),("Two entries in that column are zero. Its remaining cofactor has positive sign. The 2 by 2 minor is 3−x; substituting 11 gives 16 as required.","அந்நிரலில் இரு உறுப்புகள் பூச்சியம். மீதி உறுப்பின் இணைக்காரணியின் குறி நேர்மம். அதன் சிற்றணிக்கோவை 3−x. x=11 எனில் தேவையான 16 கிடைக்கிறது."),[r'-2(3-x)=4^2,\quad x=11'])
    add(4,
        ("Transpose the cofactor indices. Entry (2,3) uses cofactor (3,2).","இணைக்காரணியின் குறியீடுகளை இடமாற்றுக. (2,3) ஆம் உறுப்புக்கு (3,2) ஆம் இணைக்காரணி தேவை."),("Delete row 3 and column 2. The remaining 2 by 2 determinant is 2. Its cofactor sign is negative. Divide by the full determinant 2.","மூன்றாம் நிரையையும் இரண்டாம் நிரலையும் நீக்கினால் எஞ்சும் சிற்றணிக்கோவை 2. இணைக்காரணியின் குறி எதிர்மம். முழு அணிக்கோவை 2 ஆல் வகுக்க."),[r'a_{23}=\frac{C_{32}}{|A|}=\frac{-2}{2}=-1'])
    add(2,
        ("The adjoint of a product reverses the factors.","பெருக்கலின் சேர்ப்பு அணியில் காரணிகளின் வரிசை நேர்மாறாகும்."),("The first identity comes from multiplying by the inverse. Taking determinants in AA⁻¹=I gives the third. The fourth cancels adjacent inverse pairs in reverse order.","நேர்மாற்றால் பெருக்கினால் முதல் முற்றொருமை கிடைக்கிறது. AA⁻¹=I இன் அணிக்கோவைகளை எடுத்தால் மூன்றாவது கிடைக்கிறது. நான்காவதில் அடுத்தடுத்த நேர்மாறு இணைகள் சுருங்கும்."),[rf'{adj}(AB)=({adj} B)({adj} A)'])
    add(1,
        ("Recover A by inverting the second given matrix, then multiply on the right.","கொடுக்கப்பட்ட இரண்டாம் அணியின் நேர்மாற்றால் A ஐப் பெற்று வலப்புறத்தில் பெருக்குக."),("Since (AB)⁻¹=B⁻¹A⁻¹, multiplying on the right by A removes the final A⁻¹. Multiplication on the left need not undo it.","(AB)⁻¹=B⁻¹A⁻¹ என்பதால் வலப்புறம் A ஆல் பெருக்கும்போதுதான் இறுதி A⁻¹ நீங்கும்."),['A='+M([[3,1],[2,1]]),'B^{-1}=(AB)^{-1}A='+M([[2,-5],[-3,8]])])
    add(2,
        ("Transpose the product, then multiply on the left by Aᵀ and on the right by A.","பெருக்கலின் நிரல்நிரை மாற்றை எடுத்து, இடப்புறம் Aᵀ ஆலும் வலப்புறம் A ஆலும் பெருக்குக."),("A symmetric matrix equals its transpose. Keeping the side of multiplication fixed leaves two transposes on one side and two original matrices on the other.","சமச்சீர் அணி அதன் நிரல்நிரை மாற்றுக்குச் சமம். எந்தப் புறத்தில் பெருக்குகிறோம் என்பதைக் கவனித்தால் ஒரு புறம் இரண்டு Aᵀ களும் மறுபுறம் இரண்டு A களும் எஞ்சும்."),[r'A^TA^{-1}=(A^T)^{-1}A',r'(A^T)^2=A^2'])
    add(4,
        ("Transpose the given inverse.","கொடுக்கப்பட்ட நேர்மாறு அணியின் நிரல்நிரை மாற்றை எடுக்க."),("Rows become columns. The diagonal stays fixed while 3 and −2 exchange positions. No signs change.","நிரைகள் நிரல்களாகின்றன. மூலைவிட்டம் மாறாது. 3, −2 இடம் மாறுகின்றன. குறிகள் மாறாது."),['(A^T)^{-1}=(A^{-1})^T='+M([[5,-2],[3,-1]])])
    add(1,
        ("The dot product of the two rows is zero.","இரு நிரைகளின் புள்ளிப் பெருக்கற்பலன் பூச்சியம்."),("AAᵀ is the identity, so its off-diagonal entries vanish. Checking only row lengths loses the sign.","AAᵀ அலகு அணி என்பதால் மூலைவிட்டத்திற்கு வெளியிலுள்ள உறுப்புகள் பூச்சியம். நீளத்தை மட்டும் பார்த்தால் குறியைத் தீர்மானிக்க முடியாது."),[r'\tfrac35 x+\tfrac45\cdot\tfrac35=0,\quad x=-\tfrac45'])
    add(2,
        ("Compute the adjoint and divide by the determinant.","சேர்ப்பு அணியை அணிக்கோவையால் வகுக்க."),("The off-diagonal signs exchange, giving Aᵀ. Here the tangent must be defined. The reciprocal of sec² is cos² at the same half-angle.","மூலைவிட்டத்திற்கு வெளியிலுள்ள குறிகள் மாறுவதால் Aᵀ கிடைக்கிறது. இங்கு டேன்ஜென்ட் வரையறுக்கப்பட்டிருக்க வேண்டும். அதே அரைக்கோணத்தில் sec² இன் தலைகீழி cos²."),[r'|A|=1+\tan^2(\theta/2)=\sec^2(\theta/2)',r'B=\cos^2(\theta/2)A^T'])
    add(4,
        ("The scalar multiplying the identity is the determinant.","அலகு அணியைப் பெருக்கும் காரணி அணிக்கோவையாகும்."),("The minus sign on the lower left makes the two squares add in the determinant. Their sum is identically one.","கீழ் இடது உறுப்பின் எதிர்மக் குறியால் அணிக்கோவையில் இரு வர்க்கங்களும் கூடுகின்றன. அவற்றின் கூடுதல் எப்போதும் ஒன்று."),[r'k=\cos^2\theta+\sin^2\theta=1'])
    add(3,
        ("Multiply by A to get λI=A².","A ஆல் பெருக்கினால் λI=A² கிடைக்கிறது."),("The top-left entry of A² is 2×2+3×5. Both off-diagonal entries vanish, so the same scalar appears on both diagonal entries.","A² இன் மேல் இடது உறுப்பு 2×2+3×5. மற்ற மூலைவிட்டத்தில் இரு உறுப்புகளும் பூச்சியம். முதன்மை மூலைவிட்ட உறுப்புகள் இரண்டும் சமம்."),['A^2='+M([[19,0],[0,19]])])
    add(2,
        ("Multiply adj(B) by adj(A), in that order.","முதலில் B இன் சேர்ப்பு அணியையும் அடுத்து A இன் சேர்ப்பு அணியையும் வைத்து பெருக்குக."),("Check the first row: 1×2−2×4=−6 and 1×3+(−2)(−1)=5. This rules out a reversed product.","முதல் நிரையில் 1×2−2×4=−6, 1×3+(−2)(−1)=5. வரிசையை மாற்றிப் பெருக்கினால் இந்த நிரை கிடைக்காது."),[adj+'(AB)='+M([[-6,5],[-2,-10]])])
    add(1,
        ("Exactly one row is independent.","ஒரே ஒரு நிரை மட்டுமே சார்பற்றது."),("The first row is nonzero, so the rank is at least one. Both other rows are multiples of it, so no second pivot can occur.","முதல் நிரை பூச்சியமற்றது. எனவே தரம் குறைந்தது 1. பிற இரு நிரைகளும் அதன் மடங்குகள். இரண்டாவது முதன்மை உறுப்பு கிடைக்காது."),[r'R_2=2R_1,\quad R_3=-R_1'])
    add(4,
        ("For positive real bases, take natural logarithms. Apply Cramer's rule when the coefficient determinant is nonzero.","நேர்ம மெய் அடிகளுக்கு இயல் மடக்கை எடுக்கவும். குணக அணிக்கோவை பூச்சியமற்றபோது கிராமரின் விதியைப் பயன்படுத்தவும்."),("The unknowns after taking logarithms are ln x and ln y. Exponentiate to recover x and y. The common denominator is the coefficient determinant Δ₃.","மடக்கை எடுத்தபின் மாறிகள் ln x, ln y. x, y ஐ மீட்க அடுக்கு வடிவிற்கு மாற்றுக. பொதுப் பகுதி குணக அணிக்கோவை Δ₃."),[r'a\ln x+b\ln y=m,\quad c\ln x+d\ln y=n',r'\ln x=\Delta_1/\Delta_3,\quad\ln y=\Delta_2/\Delta_3'])
    add(4,
        ("Statement (iii) uses the wrong exponent.","கூற்று (iii) இல் அடுக்கு தவறு."),("A cofactor uses n−1 entries in each product, giving exponent n−1. Transposing commutes with forming the adjoint, proving (i). Off-diagonal cofactors of a diagonal matrix vanish, proving (ii). Cofactor expansion gives (iv).","ஒவ்வோர் இணைக்காரணியின் பெருக்கற்பதத்திலும் n−1 உறுப்புகள் மட்டுமே உள்ளன. நிரல்நிரை மாற்றும் சேர்ப்பு அணி எடுத்தலும் இடம்மாறக்கூடும். இதனால் (i) சரி. மூலைவிட்ட அணியில் மூலைவிட்டத்திற்கு வெளியிலுள்ள இணைக்காரணிகள் பூச்சியம் என்பதால் (ii) சரி. இணைக்காரணி விரிவால் (iv) கிடைக்கிறது."),[rf'{adj}(\lambda A)=\lambda^{{n-1}}{adj}(A)'])
    add(2,
        ("Equal ranks guarantee that a solution exists.","தரங்கள் சமம் எனில் குறைந்தது ஒரு தீர்வு உண்டு."),("Uniqueness requires the common rank to equal the number of unknowns. A smaller common rank leaves a free variable. The question gives neither comparison.","ஒரே தீர்வு கிடைக்கப் பொதுத் தரம் மாறிகளின் எண்ணிக்கைக்குச் சமமாக வேண்டும். தரம் குறைந்தால் கட்டற்ற மாறி அமையும். கேள்வியில் இந்த ஒப்பீடு தரப்படவில்லை."),[r'\rho(A)=\rho([A\mid B])\Longleftrightarrow B\in\operatorname{col}(A)'])
    add([2,4],
        ("A nonzero solution requires zero determinant. Both options 2 and 4 satisfy it.","பூச்சியமற்ற தீர்வுக்கு அணிக்கோவை பூச்சியமாக வேண்டும். விடைகள் 2, 4 இரண்டும் இதை நிறைவு செய்கின்றன."),
        ("Write s=sin θ and c=cos θ. Expanding gives (s−c)(s+c)=0. Dividing by s+c would discard the second-quadrant angle. The printed key lists only option 4.","s=sin θ, c=cos θ என்க. விரித்தால் (s−c)(s+c)=0. s+c ஆல் வகுத்தால் இரண்டாம் கால்பகுதியின் கோணம் தவறிவிடும். நூலின் விடைக்குறிப்பில் 4 மட்டும் உள்ளது."),[r'\det A=\sin^2\theta-\cos^2\theta=-\cos(2\theta)',r'\theta\in\{\pi/4,3\pi/4\}'],note="Printed key lists only option 4; both 2 and 4 are accepted.")
    add(4,
        ("The first two rows already have pivots. The last row must reduce to 0=0.","முதல் இரு நிரைகளில் முதன்மை உறுப்புகள் உள்ளன. இறுதி நிரை 0=0 என அமைய வேண்டும்."),("A nonzero last coefficient fixes z. A zero coefficient with nonzero right side creates a contradiction. Only two zeros leave z free.","இறுதிக் குணகம் பூச்சியமற்றது எனில் z நிர்ணயமாகும். குணகம் பூச்சியமாகி வலப்பக்கம் பூச்சியமற்றதாக இருந்தால் முரண்பாடு. இரண்டும் பூச்சியமானால் z கட்டற்றது."),[r'(\lambda-7)z=\mu+5',r'\lambda-7=0,\quad\mu+5=0'])
    add(4,
        ("Entry (1,3) of A(4B) must be zero.","A(4B) இன் (1,3) ஆம் உறுப்பு பூச்சியமாக இருக்க வேண்டும்."),("Use the first row of A and the last column of 4B. The target product is 4I, whose off-diagonal entries are zero.","A இன் முதல் நிரையையும் 4B இன் கடைசி நிரலையும் பெருக்குக. வேண்டிய பெருக்கற்பலன் 4I. அதில் மூலைவிட்டத்திற்கு வெளியிலுள்ள உறுப்புகள் பூச்சியம்."),[r'2(-1)-x+3=0,\quad x=1'])
    add(1,
        ("For order three the double adjoint is det(A) times A.","மூன்றாம் வரிசையில் இருமுறை சேர்ப்பு அணி எடுத்தால் A ஐ அதன் அணிக்கோவையால் பெருக்கிய அணி கிடைக்கும்."),("Subtract row two from row one to get (1,0,0). Expanding along it gives −3+4=1. The original matrix is therefore recovered.","முதல் நிரையிலிருந்து இரண்டாம் நிரையைக் கழித்தால் (1,0,0). அதன்படி விரித்தால் −3+4=1. எனவே தொடக்க அணியே மீண்டும் கிடைக்கிறது."),[rf'|A|=1,\quad {adj}({adj} A)=|A|A=A'])
    return bank
