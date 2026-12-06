"""Chapter 1 Applications of Matrices and Determinants: Worked Examples 1.1–1.40 (2025 TN edition)."""
from content import block as b, pair as p

INV = {
    1: (3, 3), 2: (5, 5), 3: (5, 5), 4: (9, 9), 5: (9, 9),
    6: (9, 10), 7: (10, 10), 8: (10, 10), 9: (11, 11), 10: (11, 11),
    11: (13, 13), 12: (13, 13), 13: (19, 20), 14: (19, 20), 15: (20, 21),
    16: (21, 22), 17: (22, 23), 18: (22, 24), 19: (25, 27), 20: (26, 28),
    21: (26, 29), 22: (31, 34), 23: (31, 34), 24: (32, 35), 25: (34, 37),
    26: (34, 38), 27: (36, 40), 28: (36, 40), 29: (38, 42), 30: (39, 43),
    31: (40, 44), 32: (40, 45), 33: (41, 46), 34: (41, 46), 35: (44, 49),
    36: (44, 49), 37: (45, 50), 38: (45, 50), 39: (46, 51), 40: (47, 52),
}


def ex(n, prompt, quick, deep, answer, **extra):
    en_p, ta_p = INV[n]
    return dict(
        id=f"g12-ch1-example-1.{n}",
        chapter=1,
        exercise="1.examples",
        kind="textbook-example",
        key=f"1.{n}",
        pages=p(en_p, ta_p),
        prompt=prompt,
        quick=quick,
        deep=deep,
        answer=answer,
        **extra,
    )


def records():
    return [
        # Example 1.1
        ex(1,
           [b("If «A = \\begin{bmatrix} 8 & -6 & 2 \\\\ -6 & 7 & -4 \\\\ 2 & -4 & 3 \\end{bmatrix}», verify that «A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I_3».",
              "«A = \\begin{bmatrix} 8 & -6 & 2 \\\\ -6 & 7 & -4 \\\\ 2 & -4 & 3 \\end{bmatrix}» எனில் «A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I_3» என்பதைச் சரிபார்க்க.")],
           [
               b("First compute the determinant «|A|» by expanding along the first row.",
                 "முதலில் முதல் நிரையின் வழியே விரித்து அணிக்கோவை «|A|»-ஐக் காண்க.",
                 r"|A| = \begin{vmatrix} 8 & -6 & 2 \\ -6 & 7 & -4 \\ 2 & -4 & 3 \end{vmatrix} = 8(21-16) + 6(-18+8) + 2(24-14) = 40 - 60 + 20 = 0"),
               b("Find the cofactor matrix and take its transpose to obtain «\\operatorname{adj} A».",
                 "இணைக்காரணி அணியின் நிரை நிரல் மாற்று அணி «\\operatorname{adj} A»-ஐக் காண்க.",
                 r"\operatorname{adj} A = \begin{bmatrix} (21-16) & -(-18+8) & (24-14) \\ -(-18+8) & (24-4) & -(-32+12) \\ (24-14) & -(-32+12) & (56-36) \end{bmatrix}^T = \begin{bmatrix} 5 & 10 & 10 \\ 10 & 20 & 20 \\ 10 & 20 & 20 \end{bmatrix}"),
               b("The columns of the adjoint are «5v,10v,10v», where «v=(1,2,2)^T». Multiply «A» by this one vector.",
                 "«v=(1,2,2)^T» எனில் சேர்ப்பு அணியின் நிரல்கள் «5v,10v,10v». எனவே «Av»-ஐ மட்டும் கணக்கிடலாம்.",
                 r"Av=\begin{bmatrix}8-12+4\\-6+14-8\\2-8+6\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}"),
               b("Every column of the product is zero. Both matrices are symmetric, so transposing gives the reverse product.",
                 "பெருக்கல் அணியின் எல்லா நிரல்களும் பூச்சியம். இரண்டு அணிகளும் சமச்சீர் அணிகள் என்பதால் நிரைநிரல் மாற்றினால் எதிர்வரிசைப் பெருக்கல் கிடைக்கும்.",
                 r"A(\operatorname{adj} A)=O_3,",
                 r"(\operatorname{adj} A)A=(A\operatorname{adj} A)^T=O_3=|A|I_3")
           ],
           [
               b("Because «|A| = 0», «A» is a singular matrix, so «A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = O_3». Even when «A» is singular, the fundamental identity «A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I_n» always holds.",
                 "«|A| = 0» என்பதால் «A» ஒரு பூச்சியக்கோவை அணியாகும்; எனவே «A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = O_3» எனக் கிடைக்கிறது. பூச்சியக்கோவை அணியாக இருந்தாலும் இவ்விதி எப்போதும் பொருந்தும்.")
           ],
           b("Verified: «A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I_3 = O_3».",
             "சரிபார்க்கப்பட்டது: «A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I_3 = O_3».")),

        # Example 1.2
        ex(2,
           [b("If «A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}» is non-singular, find «A^{-1}».",
              "«A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}» என்ற பூச்சியமற்றக் கோவை அணிக்கு «A^{-1}» காண்க.")],
           [
               b("Compute «\\operatorname{adj} A» by taking the transpose of the cofactor matrix of «A».",
                 "«A»-ன் இணைக்காரணி அணியின் நிரை நிரல் மாற்று அணி «\\operatorname{adj} A»-ஐக் காண்க.",
                 r"\operatorname{adj} A = \begin{bmatrix} +M_{11} & -M_{12} \\ -M_{21} & +M_{22} \end{bmatrix}^T = \begin{bmatrix} d & -c \\ -b & a \end{bmatrix}^T = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}"),
               b("Since «A» is non-singular, «|A| = ad - bc \\neq 0». Apply «A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj} A».",
                 "«A» பூச்சியமற்ற கோவை அணி என்பதால் «|A| = ad - bc \\neq 0». எனவே «A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj} A».",
                 r"A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}")
           ],
           [
               b("For any «2 \\times 2» non-singular matrix, swapping the main diagonal entries and negating the off-diagonal entries gives «\\operatorname{adj} A». Verification: «A A^{-1} = \\frac{1}{ad-bc}\\begin{bmatrix} ad-bc & 0 \\\\ 0 & ad-bc \\end{bmatrix} = I_2».",
                 "எந்தவொரு «2 \\times 2» அணிக்கும் முதன்மை மூலைவிட்ட உறுப்புகளை இடமாற்றி, மற்ற உறுப்புகளின் குறிகளை மாற்றினால் «\\operatorname{adj} A» கிடைக்கும். சரிபார்ப்பு: «A A^{-1} = I_2».")
           ],
           b("The inverse is", "நேர்மாறு அணி", r"A^{-1} = \frac{1}{ad-bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}")),

        # Example 1.3
        ex(3,
           [b("Find the inverse of the matrix «\\begin{bmatrix} 2 & -1 & 3 \\\\ -5 & 3 & 1 \\\\ -3 & 2 & 3 \\end{bmatrix}».",
              "«\\begin{bmatrix} 2 & -1 & 3 \\\\ -5 & 3 & 1 \\\\ -3 & 2 & 3 \\end{bmatrix}» என்ற அணியின் நேர்மாறு காண்க.")],
           [
               b("Let «A» be the given matrix and evaluate «|A|» to confirm «A^{-1}» exists.",
                 "கொடுக்கப்பட்ட அணியை «A» என்க. «|A|» மதிப்பைக் கண்டு நேர்மாறு உள்ளதா எனச் சரிபார்க்க.",
                 r"|A| = \begin{vmatrix} 2 & -1 & 3 \\ -5 & 3 & 1 \\ -3 & 2 & 3 \end{vmatrix} = 2(9-2) + 1(-15+3) + 3(-10+9) = 14 - 12 - 3 = -1 \neq 0"),
               b("Compute the cofactor matrix and transpose it to get «\\operatorname{adj} A».",
                 "இணைக்காரணி அணியைக் கண்டு அதன் நிரை நிரல் மாற்று «\\operatorname{adj} A» காண்க.",
                 r"\operatorname{adj} A = \begin{bmatrix} 7 & 12 & -1 \\ 9 & 15 & -1 \\ -10 & -17 & 1 \end{bmatrix}^T = \begin{bmatrix} 7 & 9 & -10 \\ 12 & 15 & -17 \\ -1 & -1 & 1 \end{bmatrix}"),
               b("Divide «\\operatorname{adj} A» by «|A| = -1».",
                 "«\\operatorname{adj} A»-ஐ «|A| = -1»-ஆல் வகுக்க.",
                 r"A^{-1} = \frac{1}{-1}\begin{bmatrix} 7 & 9 & -10 \\ 12 & 15 & -17 \\ -1 & -1 & 1 \end{bmatrix} = \begin{bmatrix} -7 & -9 & 10 \\ -12 & -15 & 17 \\ 1 & 1 & -1 \end{bmatrix}")
           ],
           [
               b("Check by multiplying the first row of «A» with the first column of «A^{-1}»: «2(-7) + (-1)(-12) + 3(1) = -14 + 12 + 3 = 1».",
                 "சரிபார்ப்பு: «A»-ன் முதல் நிரையை «A^{-1}»-ன் முதல் நிரலுடன் பெருக்க «2(-7) + (-1)(-12) + 3(1) = 1».")
           ],
           b("The inverse matrix is", "நேர்மாறு அணி", r"A^{-1} = \begin{bmatrix} -7 & -9 & 10 \\ -12 & -15 & 17 \\ 1 & 1 & -1 \end{bmatrix}")),

        # Example 1.4
        ex(4,
           [b("If «A» is a non-singular matrix of odd order, prove that «|\\operatorname{adj} A|» is positive.",
              "«A» என்பது ஒற்றை வரிசையுடைய பூச்சியமற்றக் கோவை அணி எனில் «|\\operatorname{adj} A|» என்பது மிகை என நிறுவுக.")],
           [
               b("Let «A» have odd order «n = 2m + 1» where «m \\in \\{0, 1, 2, \\dots\\}». Since «A» is non-singular, «|A| \\neq 0».",
                 "«A»-ன் வரிசை ஒற்றை எண் «n = 2m + 1» («m = 0, 1, 2, \\dots») என்க. «A» பூச்சியமற்ற கோவை அணி என்பதால் «|A| \\neq 0»."),
               b("Use the determinant identity «|\\operatorname{adj} A| = |A|^{n-1}».",
                 "«|\\operatorname{adj} A| = |A|^{n-1}» என்ற பண்பைப் பயன்படுத்துக.",
                 r"|\operatorname{adj} A| = |A|^{(2m+1)-1} = |A|^{2m} = (|A|^m)^2 > 0")
           ],
           [
               b("Because «|A| \\neq 0» is a non-zero real number and «2m» is an even non-negative integer, «|A|^{2m}» is strictly positive regardless of whether «|A|» is positive or negative.",
                 "«|A| \\neq 0» மற்றும் «2m» இரட்டை முழு எண் என்பதால் «|A|» மிகையாகவோ குறையாகவோ இருந்தாலும் «|A|^{2m}» எப்போதும் மிகையாகும்.")
           ],
           b("Hence «|\\operatorname{adj} A| = |A|^{2m} > 0», so «|\\operatorname{adj} A|» is positive.",
             "எனவே «|\\operatorname{adj} A| = |A|^{2m} > 0», அதாவது «|\\operatorname{adj} A|» மிகை ஆகும்.")),

        # Example 1.5
        ex(5,
           [b("Find a matrix «A» if «\\operatorname{adj}(A) = \\begin{bmatrix} 7 & 7 & -7 \\\\ -1 & 11 & 7 \\\\ 11 & 5 & 7 \\end{bmatrix}».",
              "«\\operatorname{adj}(A) = \\begin{bmatrix} 7 & 7 & -7 \\\\ -1 & 11 & 7 \\\\ 11 & 5 & 7 \\end{bmatrix}» எனில், «A»-ஐக் காண்க.")],
           [
               b("Compute «|\\operatorname{adj}(A)|» first.",
                 "முதலில் «|\\operatorname{adj}(A)|» மதிப்பைக் காண்க.",
                 r"|\operatorname{adj}(A)| = \begin{vmatrix} 7 & 7 & -7 \\ -1 & 11 & 7 \\ 11 & 5 & 7 \end{vmatrix} = 7(77-35) - 7(-7-77) - 7(-5-121) = 294 + 588 + 882 = 1764 > 0"),
               b("Compute «\\operatorname{adj}(\\operatorname{adj} A)» and apply «A = \\pm \\dfrac{1}{\\sqrt{|\\operatorname{adj} A|}}\\operatorname{adj}(\\operatorname{adj} A)» with «\\sqrt{1764} = 42».",
                 "«\\operatorname{adj}(\\operatorname{adj} A)»-ஐக் கண்டு «A = \\pm \\dfrac{1}{\\sqrt{|\\operatorname{adj} A|}}\\operatorname{adj}(\\operatorname{adj} A)» சூத்திரத்தைப் பயன்படுத்துக.",
                 r"A = \pm\frac{1}{\sqrt{1764}}\begin{bmatrix} 42 & 84 & -126 \\ -84 & 126 & 42 \\ 126 & -42 & 84 \end{bmatrix}^T = \pm\frac{1}{42}\begin{bmatrix} 42 & -84 & 126 \\ 84 & 126 & -42 \\ -126 & 42 & 84 \end{bmatrix} = \pm\begin{bmatrix} 1 & -2 & 3 \\ 2 & 3 & -1 \\ -3 & 1 & 2 \end{bmatrix}")
           ],
           [
               b("The «\\pm» sign appears because «|\\operatorname{adj} A| = |A|^2» for a «3 \\times 3» matrix, so «|A| = \\pm\\sqrt{|\\operatorname{adj} A|}» and both «A» and «-A» share the same adjoint.",
                 "«3 \\times 3» அணிக்கு «|\\operatorname{adj} A| = |A|^2» என்பதால் «|A| = \\pm\\sqrt{|\\operatorname{adj} A|}». «A» மற்றும் «-A» ஆகிய இரண்டிற்கும் ஒரே சேர்ப்பு அணி அமையும்.")
           ],
           b("The matrix is", "அணி «A»", r"A = \pm\begin{bmatrix} 1 & -2 & 3 \\ 2 & 3 & -1 \\ -3 & 1 & 2 \end{bmatrix}")),

        # Example 1.6
        ex(6,
           [b("If «\\operatorname{adj} A = \\begin{bmatrix} -1 & 2 & 2 \\\\ 1 & 1 & 2 \\\\ 2 & 2 & 1 \\end{bmatrix}», find «A^{-1}».",
              "«\\operatorname{adj} A = \\begin{bmatrix} -1 & 2 & 2 \\\\ 1 & 1 & 2 \\\\ 2 & 2 & 1 \\end{bmatrix}», எனில் «A^{-1}»-ஐக் காண்க.")],
           [
               b("Compute «|\\operatorname{adj} A|».",
                 "«|\\operatorname{adj} A|» மதிப்பைக் காண்க.",
                 r"|\operatorname{adj} A| = \begin{vmatrix} -1 & 2 & 2 \\ 1 & 1 & 2 \\ 2 & 2 & 1 \end{vmatrix} = -1(1-4) - 2(1-4) + 2(2-2) = 3 + 6 + 0 = 9"),
               b("Use the «3 \\times 3» identity «A^{-1} = \\pm \\dfrac{1}{\\sqrt{|\\operatorname{adj} A|}}\\operatorname{adj} A».",
                 "«A^{-1} = \\pm \\dfrac{1}{\\sqrt{|\\operatorname{adj} A|}}\\operatorname{adj} A» என்ற சூத்திரத்தைப் பயன்படுத்துக.",
                 r"A^{-1} = \pm\frac{1}{\sqrt{9}}\begin{bmatrix} -1 & 2 & 2 \\ 1 & 1 & 2 \\ 2 & 2 & 1 \end{bmatrix} = \pm\frac{1}{3}\begin{bmatrix} -1 & 2 & 2 \\ 1 & 1 & 2 \\ 2 & 2 & 1 \end{bmatrix}")
           ],
           [
               b("Since «A^{-1} = \\frac{1}{|A|}\\operatorname{adj} A» and «|A| = \\pm\\sqrt{|\\operatorname{adj} A|} = \\pm 3», we do not need to find «A» first.",
                 "«A^{-1} = \\frac{1}{|A|}\\operatorname{adj} A» மற்றும் «|A| = \\pm 3» என்பதால் முதலில் «A» காணாமலேயே «A^{-1}»-ஐ நேராகப் பெறலாம்.")
           ],
           b("The inverse is", "நேர்மாறு அணி", r"A^{-1} = \pm\frac{1}{3}\begin{bmatrix} -1 & 2 & 2 \\ 1 & 1 & 2 \\ 2 & 2 & 1 \end{bmatrix}")),

        # Example 1.7
        ex(7,
           [b("If «A» is symmetric, prove that «\\operatorname{adj} A» is also symmetric.",
              "«A» என்பது சமச்சீர் அணி எனில் «\\operatorname{adj} A» சமச்சீர் அணி என நிறுவுக.")],
           [
               b("Since «A» is symmetric, «A^T = A».",
                 "«A» சமச்சீர் அணி என்பதால் «A^T = A» ஆகும்."),
               b("Apply the property «\\operatorname{adj}(A^T) = (\\operatorname{adj} A)^T».",
                 "«\\operatorname{adj}(A^T) = (\\operatorname{adj} A)^T» என்ற பண்பைப் பயன்படுத்துக.",
                 r"\operatorname{adj}(A^T) = (\operatorname{adj} A)^T \implies \operatorname{adj} A = (\operatorname{adj} A)^T"),
               b("Since «(\\operatorname{adj} A)^T = \\operatorname{adj} A», «\\operatorname{adj} A» is symmetric.",
                 "«(\\operatorname{adj} A)^T = \\operatorname{adj} A» என்பதால் «\\operatorname{adj} A» சமச்சீர் அணி ஆகும்.")
           ],
           [
               b("Symmetry means a matrix equals its own transpose. Because cofactor formation and transposition commute («\\operatorname{adj}(A^T) = (\\operatorname{adj} A)^T»), symmetry is preserved under the adjoint operation.",
                 "ஒரு அணியின் நிரை நிரல் மாற்று அதே அணியாக இருந்தால் அது சமச்சீர் அணி. சேர்ப்பு அணியும் நிரை நிரல் மாற்றும் பரிமாற்றுப் பண்பு கொண்டதால் சமச்சீர்தன்மை மாறாது.")
           ],
           b("Proved: «(\\operatorname{adj} A)^T = \\operatorname{adj} A», so «\\operatorname{adj} A» is symmetric.",
             "நிறுவப்பட்டது: «(\\operatorname{adj} A)^T = \\operatorname{adj} A», எனவே «\\operatorname{adj} A» சமச்சீர் அணி.")),

        # Example 1.8
        ex(8,
           [b("Verify the property «(A^T)^{-1} = (A^{-1})^T» with «A = \\begin{bmatrix} 2 & 9 \\\\ 1 & 7 \\end{bmatrix}».",
              "«A = \\begin{bmatrix} 2 & 9 \\\\ 1 & 7 \\end{bmatrix}» எனில் «(A^T)^{-1} = (A^{-1})^T» என்ற பண்பை சரிபார்க்க.")],
           [
               b("Find «|A|» and «A^{-1}», then take its transpose «(A^{-1})^T».",
                 "«|A|» மற்றும் «A^{-1}» ஆகியவற்றைக் கண்டு, அதன் நிரை நிரல் மாற்று «(A^{-1})^T»-ஐப் பெறுக.",
                 r"|A| = 14 - 9 = 5, \quad A^{-1} = \frac{1}{5}\begin{bmatrix} 7 & -9 \\ -1 & 2 \end{bmatrix}, \quad (A^{-1})^T = \frac{1}{5}\begin{bmatrix} 7 & -1 \\ -9 & 2 \end{bmatrix}"),
               b("Next find «A^T» and compute «(A^T)^{-1}».",
                 "அடுத்து «A^T» எழுதி அதன் நேர்மாறு «(A^T)^{-1}»-ஐக் காண்க.",
                 r"A^T = \begin{bmatrix} 2 & 1 \\ 9 & 7 \end{bmatrix}, \quad |A^T| = 5, \quad (A^T)^{-1} = \frac{1}{5}\begin{bmatrix} 7 & -1 \\ -9 & 2 \end{bmatrix}"),
               b("Both expressions yield the exact same matrix.",
                 "இரு வழிகளிலும் ஒரே அணி கிடைக்கிறது.")
           ],
           [
               b("The inverse of the transpose equals the transpose of the inverse for every non-singular square matrix because «(A^T)(A^{-1})^T = (A^{-1}A)^T = I^T = I».",
                 "எந்தவொரு பூச்சியமற்ற கோவை அணிக்கும் «(A^T)(A^{-1})^T = (A^{-1}A)^T = I» என்பதால் இப்பண்பு எப்போதும் உண்மையாகும்.")
           ],
           b("Verified:", "சரிபார்க்கப்பட்டது:", r"(A^T)^{-1} = (A^{-1})^T = \frac{1}{5}\begin{bmatrix} 7 & -1 \\ -9 & 2 \end{bmatrix}")),

        # Example 1.9
        ex(9,
           [b("Verify «(AB)^{-1} = B^{-1}A^{-1}» with «A = \\begin{bmatrix} 0 & -3 \\\\ 1 & 4 \\end{bmatrix}», «B = \\begin{bmatrix} -2 & -3 \\\\ 0 & -1 \\end{bmatrix}».",
              "«A = \\begin{bmatrix} 0 & -3 \\\\ 1 & 4 \\end{bmatrix}», «B = \\begin{bmatrix} -2 & -3 \\\\ 0 & -1 \\end{bmatrix}» எனக்கொண்டு «(AB)^{-1} = B^{-1}A^{-1}» என்பதைச் சரிபார்க்க.")],
           [
               b("Compute the product «AB» and then find «(AB)^{-1}».",
                 "«AB» பெருக்கலைக் கண்டு «(AB)^{-1}» காண்க.",
                 r"AB = \begin{bmatrix} 0 & -3 \\ 1 & 4 \end{bmatrix}\begin{bmatrix} -2 & -3 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 0 & 3 \\ -2 & -7 \end{bmatrix}, \quad (AB)^{-1} = \frac{1}{6}\begin{bmatrix} -7 & -3 \\ 2 & 0 \end{bmatrix}"),
               b("Find «A^{-1}» and «B^{-1}» separately, then multiply «B^{-1}A^{-1}».",
                 "«A^{-1}» மற்றும் «B^{-1}» தனித்தனியே கண்டு «B^{-1}A^{-1}»-ஐப் பெருக்குக.",
                 r"A^{-1} = \frac{1}{3}\begin{bmatrix} 4 & 3 \\ -1 & 0 \end{bmatrix}, \quad B^{-1} = \frac{1}{2}\begin{bmatrix} -1 & 3 \\ 0 & -2 \end{bmatrix}, \quad B^{-1}A^{-1} = \frac{1}{6}\begin{bmatrix} -7 & -3 \\ 2 & 0 \end{bmatrix}")
           ],
           [
               b("The reversal law «(AB)^{-1} = B^{-1}A^{-1}» reverses the order because «(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I».",
                 "வரிசை மாற்று விதி «(AB)^{-1} = B^{-1}A^{-1}»-இல் பெருக்கல் வரிசை மாறுவது «(AB)(B^{-1}A^{-1}) = I» ஆவதற்காகவே.")
           ],
           b("Verified:", "சரிபார்க்கப்பட்டது:", r"(AB)^{-1} = B^{-1}A^{-1} = \frac{1}{6}\begin{bmatrix} -7 & -3 \\ 2 & 0 \end{bmatrix}")),

        # Example 1.10
        ex(10,
           [b("If «A = \\begin{bmatrix} 4 & 3 \\\\ 2 & 5 \\end{bmatrix}», find «x» and «y» such that «A^2 + xA + yI_2 = O_2». Hence, find «A^{-1}».",
              "«A = \\begin{bmatrix} 4 & 3 \\\\ 2 & 5 \\end{bmatrix}» எனில், «A^2 + xA + yI_2 = O_2» எனுமாறு «x» மற்றும் «y»-ஐ காண்க. இதிலிருந்து «A^{-1}» காண்க.")],
           [
               b("Compute «A^2» and substitute into «A^2 + xA + yI_2 = O_2».",
                 "«A^2»-ஐக் கண்டு «A^2 + xA + yI_2 = O_2» சமன்பாட்டில் பிரதியிடுக.",
                 r"A^2 = \begin{bmatrix} 22 & 27 \\ 18 & 31 \end{bmatrix}, \quad \begin{bmatrix} 22+4x+y & 27+3x \\ 18+2x & 31+5x+y \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}"),
               b("Equate entries to zero: «27 + 3x = 0 \\implies x = -9», and «22 + 4(-9) + y = 0 \\implies y = 14».",
                 "ஒத்த உறுப்புகளைப் பூச்சியத்திற்குச் சமப்படுத்த «x = -9» மற்றும் «y = 14» எனக் கிடைக்கும்.",
                 r"A^2 - 9A + 14I_2 = O_2"),
               b("Post-multiply by «A^{-1}» to get «A - 9I_2 + 14A^{-1} = O_2», and solve for «A^{-1}».",
                 "«A^{-1}»-ஆல் பின்-பெருக்க «A - 9I_2 + 14A^{-1} = O_2» கிடைக்கும்; இதிலிருந்து «A^{-1}» காண்க.",
                 r"A^{-1} = \frac{1}{14}(9I_2 - A) = \frac{1}{14}\begin{bmatrix} 5 & -3 \\ -2 & 4 \end{bmatrix}")
           ],
           [
               b("By Cayley-Hamilton theorem, every «2 \\times 2» matrix satisfies «A^2 - \\operatorname{tr}(A)A + |A|I_2 = O_2». Here «\\operatorname{tr}(A) = 4+5 = 9» and «|A| = 20-6 = 14», matching «x = -9, y = 14».",
                 "கெய்லி-ஹாமில்டன் தேற்றப்படி «A^2 - \\operatorname{tr}(A)A + |A|I_2 = O_2». இங்கு «\\operatorname{tr}(A) = 9», «|A| = 14» என்பதுடன் ஒத்துப்போகிறது.")
           ],
           b("Values and inverse:", "மதிப்புகளும் நேர்மாறும்:", r"x = -9,\; y = 14,\quad A^{-1} = \frac{1}{14}\begin{bmatrix} 5 & -3 \\ -2 & 4 \end{bmatrix}")),

        # Example 1.11
        ex(11,
           [b("Prove that «\\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}» is orthogonal.",
              "«\\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}» என்பது செங்குத்து அணி என நிறுவுக.")],
           [
               b("Let «A = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}». Write its transpose «A^T».",
                 "«A»-ன் நிரை நிரல் மாற்று அணி «A^T»-ஐ எழுதுக.",
                 r"A^T = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}"),
               b("Compute «AA^T» using «\\cos^2\\theta + \\sin^2\\theta = 1».",
                 "«\\cos^2\\theta + \\sin^2\\theta = 1» பயன்படுத்தி «AA^T» காண்க.",
                 r"AA^T = \begin{bmatrix} \cos^2\theta + \sin^2\theta & \cos\theta\sin\theta - \sin\theta\cos\theta \\ \sin\theta\cos\theta - \cos\theta\sin\theta & \sin^2\theta + \cos^2\theta \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2"),
               b("Similarly «A^TA = I_2», so «AA^T = A^TA = I_2».",
                 "இதேபோல் «A^TA = I_2» ஆகும்; எனவே «A» ஒரு செங்குத்து அணி.")
           ],
           [
               b("This matrix represents a rotation by angle «\\theta» in the plane; its inverse is rotation by «-\\theta», which equals «A^T».",
                 "இந்த அணி தளத்தில் «\\theta» கோணச் சுழற்சியைக் குறிக்கிறது; அதன் நேர்மாறு «-\\theta» சுழற்சி ஆகும், இதுவே «A^T» ஆகும்.")
           ],
           b("Proved: «AA^T = A^TA = I_2», hence «A» is orthogonal.",
             "நிறுவப்பட்டது: «AA^T = A^TA = I_2», எனவே «A» செங்குத்து அணி.")),

        # Example 1.12
        ex(12,
           [b("If «A = \\frac{1}{7}\\begin{bmatrix} 6 & -3 & a \\\\ b & -2 & 6 \\\\ 2 & c & 3 \\end{bmatrix}» is orthogonal, find «a, b» and «c», and hence «A^{-1}».",
              "«A = \\frac{1}{7}\\begin{bmatrix} 6 & -3 & a \\\\ b & -2 & 6 \\\\ 2 & c & 3 \\end{bmatrix}» என்பது செங்குத்து அணி எனில் «a, b» மற்றும் «c» களின் மதிப்பைக் காண்க. இதிலிருந்து «A^{-1}»-ஐக் காண்க.")],
           [
               b("Since «A» is orthogonal, «AA^T = I_3», so «(7A)(7A)^T = 49I_3».",
                 "«A» செங்குத்து அணி என்பதால் «AA^T = I_3», எனவே «(7A)(7A)^T = 49I_3».",
                 r"\begin{bmatrix} 45+a^2 & 6b+6+6a & 12-3c+3a \\ 6b+6+6a & b^2+40 & 2b-2c+18 \\ 12-3c+3a & 2b-2c+18 & c^2+13 \end{bmatrix} = \begin{bmatrix} 49 & 0 & 0 \\ 0 & 49 & 0 \\ 0 & 0 & 49 \end{bmatrix}"),
               b("From the diagonal entries, «a^2 = 4, b^2 = 9, c^2 = 36». From the off-diagonal entries, «a + b = -1, a - c = -4, b - c = -9».",
                 "மூலைவிட்ட உறுப்புகளிலிருந்து «a^2 = 4, b^2 = 9, c^2 = 36» மற்றும் பிற உறுப்புகளிலிருந்து «a + b = -1, a - c = -4, b - c = -9» கிடைக்கின்றன.",
                 r"a = 2, \quad b = -3, \quad c = 6"),
               b("For an orthogonal matrix, «A^{-1} = A^T».",
                 "செங்குத்து அணிக்கு «A^{-1} = A^T» ஆகும்.",
                 r"A^{-1} = A^T = \frac{1}{7}\begin{bmatrix} 6 & -3 & 2 \\ -3 & -2 & 6 \\ 2 & 6 & 3 \end{bmatrix}")
           ],
           [
               b("Notice that «A» happens to be symmetric as well («A = A^T»), so «A^{-1} = A» here. Always check both norm conditions (diagonal = 49) and dot-product conditions (off-diagonal = 0) to fix signs uniquely.",
                 "இங்கு «A» சமச்சீராகவும் உள்ளதால் «A^{-1} = A^T = A». குறிகளைத் துல்லியமாகத் தீர்மானிக்க மூலைவிட்டம் மற்றும் பிற உறுப்புகள் இரண்டையும் சரிபார்க்க வேண்டும்.")
           ],
           b("Values and inverse:", "மதிப்புகளும் நேர்மாறும்:", r"a = 2,\; b = -3,\; c = 6,\quad A^{-1} = \frac{1}{7}\begin{bmatrix} 6 & -3 & 2 \\ -3 & -2 & 6 \\ 2 & 6 & 3 \end{bmatrix}")),

        # Example 1.13
        ex(13,
           [b("Reduce the matrix «\\begin{bmatrix} 3 & -1 & 2 \\\\ -6 & 2 & 4 \\\\ -3 & 1 & 2 \\end{bmatrix}» to a row-echelon form.",
              "«\\begin{bmatrix} 3 & -1 & 2 \\\\ -6 & 2 & 4 \\\\ -3 & 1 & 2 \\end{bmatrix}» என்ற அணியை நிரை ஏறுபடி வடிவத்திற்கு மாற்றுக.")],
           [
               b("Eliminate the entries below the first pivot «3» using «R_2 \\to R_2 + 2R_1» and «R_3 \\to R_3 + R_1».",
                 "முதல் முதன்மை உறுப்பு «3»-க்குக் கீழே உள்ள உறுப்புகளைப் பூச்சியமாக்க «R_2 \\to R_2 + 2R_1» மற்றும் «R_3 \\to R_3 + R_1» செய்க.",
                 r"\begin{bmatrix} 3 & -1 & 2 \\ -6 & 2 & 4 \\ -3 & 1 & 2 \end{bmatrix} \xrightarrow{\substack{R_2 \to R_2 + 2R_1 \\ R_3 \to R_3 + R_1}} \begin{bmatrix} 3 & -1 & 2 \\ 0 & 0 & 8 \\ 0 & 0 & 4 \end{bmatrix}"),
               b("Eliminate the entry below «8» using «R_3 \\to R_3 - \\frac{1}{2}R_2».",
                 "«8»-க்குக் கீழே உள்ள «4»-ஐப் பூச்சியமாக்க «R_3 \\to R_3 - \\frac{1}{2}R_2» செய்க.",
                 r"\xrightarrow{R_3 \to R_3 - \frac{1}{2}R_2} \begin{bmatrix} 3 & -1 & 2 \\ 0 & 0 & 8 \\ 0 & 0 & 0 \end{bmatrix}")
           ],
           [
               b("A row-echelon form is not unique (for example, scaling «R_2 \\to R_2/8» gives another valid row-echelon form), but the number of non-zero rows (here 2) is always invariant.",
                 "நிரை-ஏறுபடி வடிவம் தனித்துவமானதல்ல; ஆனால் பூச்சியமற்ற நிரைகளின் எண்ணிக்கை (இங்கு 2) எப்போதும் மாறாது.")
           ],
           b("A row-echelon form is", "நிரை-ஏறுபடி வடிவம்", r"\begin{bmatrix} 3 & -1 & 2 \\ 0 & 0 & 8 \\ 0 & 0 & 0 \end{bmatrix}")),

        # Example 1.14
        ex(14,
           [b("Reduce the matrix «\\begin{bmatrix} 0 & 3 & 1 & 6 \\\\ -1 & 0 & 2 & 5 \\\\ 4 & 2 & 0 & 0 \\end{bmatrix}» to a row-echelon form.",
              "«\\begin{bmatrix} 0 & 3 & 1 & 6 \\\\ -1 & 0 & 2 & 5 \\\\ 4 & 2 & 0 & 0 \\end{bmatrix}» என்ற அணியை நிரை-ஏறுபடி வடிவத்திற்கு மாற்றுக.")],
           [
               b("Interchange «R_1 \\leftrightarrow R_2» to place a non-zero pivot in position «(1,1)», then apply «R_3 \\to R_3 + 4R_1».",
                 "«(1,1)» இடத்தில் பூச்சியமற்ற உறுப்பைப் பெற «R_1 \\leftrightarrow R_2» செய்து, பின்னர் «R_3 \\to R_3 + 4R_1» செய்க.",
                 r"\begin{bmatrix} 0 & 3 & 1 & 6 \\ -1 & 0 & 2 & 5 \\ 4 & 2 & 0 & 0 \end{bmatrix} \xrightarrow{R_1 \leftrightarrow R_2} \begin{bmatrix} -1 & 0 & 2 & 5 \\ 0 & 3 & 1 & 6 \\ 4 & 2 & 0 & 0 \end{bmatrix} \xrightarrow{R_3 \to R_3 + 4R_1} \begin{bmatrix} -1 & 0 & 2 & 5 \\ 0 & 3 & 1 & 6 \\ 0 & 2 & 8 & 20 \end{bmatrix}"),
               b("Apply «R_3 \\to R_3 - \\frac{2}{3}R_2» and scale «R_3 \\to 3R_3» to clear fractions.",
                 "«R_3 \\to R_3 - \\frac{2}{3}R_2» செய்து பின்னங்களை நீக்க «R_3 \\to 3R_3» செய்க.",
                 r"\xrightarrow{R_3 \to R_3 - \frac{2}{3}R_2} \begin{bmatrix} -1 & 0 & 2 & 5 \\ 0 & 3 & 1 & 6 \\ 0 & 0 & \frac{22}{3} & 16 \end{bmatrix} \xrightarrow{R_3 \to 3R_3} \begin{bmatrix} -1 & 0 & 2 & 5 \\ 0 & 3 & 1 & 6 \\ 0 & 0 & 22 & 48 \end{bmatrix}")
           ],
           [
               b("Pivoting avoids division by zero when the top-left entry is 0. All three rows are non-zero in the final echelon form, so the rank is 3.",
                 "முதல் உறுப்பு 0 ஆக இருக்கும்போது நிரை இடமாற்றம் அவசியம். இறுதி வடிவத்தில் மூன்று பூச்சியமற்ற நிரைகள் உள்ளதால் அணியின் தரம் 3 ஆகும்.")
           ],
           b("A row-echelon form is", "நிரை-ஏறுபடி வடிவம்", r"\begin{bmatrix} -1 & 0 & 2 & 5 \\ 0 & 3 & 1 & 6 \\ 0 & 0 & 22 & 48 \end{bmatrix}")),

        # Example 1.15
        ex(15,
           [b("Find the rank of each of the following matrices: (i) «\\begin{bmatrix} 3 & 2 & 5 \\\\ 1 & 1 & 2 \\\\ 3 & 3 & 6 \\end{bmatrix}» (ii) «\\begin{bmatrix} 4 & 3 & 1 & -2 \\\\ -3 & -1 & -2 & 4 \\\\ 6 & 7 & -1 & 2 \\end{bmatrix}».",
              "பின்வரும் அணிகளுக்கு அணித்தரம் காண்க: (i) «\\begin{bmatrix} 3 & 2 & 5 \\\\ 1 & 1 & 2 \\\\ 3 & 3 & 6 \\end{bmatrix}» (ii) «\\begin{bmatrix} 4 & 3 & 1 & -2 \\\\ -3 & -1 & -2 & 4 \\\\ 6 & 7 & -1 & 2 \\end{bmatrix}».")],
           [
               b("(i) Check the single third-order minor «|A|» first, then a second-order minor.",
                 "(i) முதலில் மூன்றாம் வரிசைச் சிற்றணிக்கோவை «|A|»-ஐயும், பின்னர் இரண்டாம் வரிசைச் சிற்றணிக்கோவையையும் சோதிக்க.",
                 r"|A| = 3(6-6) - 2(6-6) + 5(3-3) = 0 \implies \rho(A) < 3; \quad \begin{vmatrix} 3 & 2 \\ 1 & 1 \end{vmatrix} = 1 \neq 0 \implies \rho(A) = 2"),
               b("(ii) The matrix has order «3 \\times 4», so «\\rho(A) \\le 3». All four third-order minors vanish, while the leading «2 \\times 2» minor is non-zero.",
                 "(ii) «3 \\times 4» அணி என்பதால் «\\rho(A) \\le 3». நான்கு மூன்றாம் வரிசைச் சிற்றணிக்கோவைகளும் 0 ஆகும்; ஆனால் ஒரு இரண்டாம் வரிசைச் சிற்றணிக்கோவை பூச்சியமற்றது.",
                 r"\begin{vmatrix} 4 & 3 \\ -3 & -1 \end{vmatrix} = -4 + 9 = 5 \neq 0 \implies \rho(A) = 2")
           ],
           [
               b("By the minor method, «\\rho(A) = r» if there is at least one non-zero minor of order «r» and every minor of order «r+1» vanishes.",
                 "சிற்றணிக்கோவை முறையில் «r» வரிசையில் குறைந்தபட்சம் ஒரு பூச்சியமற்ற சிற்றணிக்கோவையும், «r+1» வரிசையில் அனைத்தும் பூச்சியமாகவும் இருந்தால் தரம் «r» ஆகும்.")
           ],
           b("The ranks are (i) «\\rho(A) = 2» and (ii) «\\rho(A) = 2».",
             "அணிகளின் தரங்கள்: (i) «\\rho(A) = 2» மற்றும் (ii) «\\rho(A) = 2».")),

        # Example 1.16
        ex(16,
           [b("Find the rank of the following matrices which are in row-echelon form: (i) «\\begin{bmatrix} 2 & 0 & -7 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{bmatrix}» (ii) «\\begin{bmatrix} -2 & 2 & -1 \\\\ 0 & 5 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}» (iii) «\\begin{bmatrix} 6 & 0 & -9 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}».",
              "பின்வரும் ஏறுபடி வடிவத்திலுள்ள அணிகளுக்கு அணித்தரம் காண்க: (i) «\\begin{bmatrix} 2 & 0 & -7 \\\\ 0 & 3 & 1 \\\\ 0 & 0 & 1 \\end{bmatrix}» (ii) «\\begin{bmatrix} -2 & 2 & -1 \\\\ 0 & 5 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}» (iii) «\\begin{bmatrix} 6 & 0 & -9 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}».")],
           [
               b("(i) All 3 rows are non-zero (and «|A| = 2 \\times 3 \\times 1 = 6 \\neq 0»), so «\\rho(A) = 3».",
                 "(i) மூன்று நிரைகளும் பூச்சியமற்றவை («|A| = 6 \\neq 0»), எனவே «\\rho(A) = 3»."),
               b("(ii) There are 2 non-zero rows and 1 zero row («\\begin{vmatrix} -2 & 2 \\\\ 0 & 5 \\end{vmatrix} = -10 \\neq 0»), so «\\rho(A) = 2».",
                 "(ii) 2 பூச்சியமற்ற நிரைகள் மட்டுமே உள்ளன («-10 \\neq 0»), எனவே «\\rho(A) = 2»."),
               b("(iii) There are 2 non-zero rows and 2 zero rows («\\begin{vmatrix} 6 & 0 \\\\ 0 & 2 \\end{vmatrix} = 12 \\neq 0»), so «\\rho(A) = 2».",
                 "(iii) 2 பூச்சியமற்ற நிரைகள் மட்டுமே உள்ளன («12 \\neq 0»), எனவே «\\rho(A) = 2».")
           ],
           [
               b("In row-echelon form, the rank is simply the number of non-zero rows because the pivots form a non-vanishing upper-triangular minor.",
                 "நிரை-ஏறுபடி வடிவத்தில் உள்ள பூச்சியமற்ற நிரைகளின் எண்ணிக்கையே அணியின் தரமாகும்.")
           ],
           b("Ranks: (i) 3, (ii) 2, (iii) 2.",
             "அணித்தரங்கள்: (i) 3, (ii) 2, (iii) 2.")),

        # Example 1.17
        ex(17,
           [b("Find the rank of the matrix «\\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 1 & 4 \\\\ 3 & 0 & 5 \\end{bmatrix}» by reducing it to a row-echelon form.",
              "«\\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 1 & 4 \\\\ 3 & 0 & 5 \\end{bmatrix}» என்ற அணியை ஏறுபடி வடிவத்திற்கு மாற்றி அணித்தரம் காண்க.")],
           [
               b("Apply «R_2 \\to R_2 - 2R_1» and «R_3 \\to R_3 - 3R_1», then «R_3 \\to R_3 - 2R_2».",
                 "«R_2 \\to R_2 - 2R_1», «R_3 \\to R_3 - 3R_1» மற்றும் «R_3 \\to R_3 - 2R_2» நிரைச் செயலிகளைப் பயன்படுத்துக.",
                 r"\begin{bmatrix} 1 & 2 & 3 \\ 2 & 1 & 4 \\ 3 & 0 & 5 \end{bmatrix} \xrightarrow{\substack{R_2 \to R_2 - 2R_1 \\ R_3 \to R_3 - 3R_1}} \begin{bmatrix} 1 & 2 & 3 \\ 0 & -3 & -2 \\ 0 & -6 & -4 \end{bmatrix} \xrightarrow{R_3 \to R_3 - 2R_2} \begin{bmatrix} 1 & 2 & 3 \\ 0 & -3 & -2 \\ 0 & 0 & 0 \end{bmatrix}"),
               b("Count the non-zero rows in the row-echelon form: there are 2 non-zero rows.",
                 "நிரை-ஏறுபடி வடிவில் 2 பூச்சியமற்ற நிரைகள் உள்ளன.")
           ],
           [
               b("Notice that «R_3 = 2R_2 - R_1» in the original matrix, which confirms linear dependence of the three rows and rank 2.",
                 "மூல அணியில் «R_3 = 2R_2 - R_1» என்பதால் நிரைகள் நேரியல் சார்ந்தவை; ஆகவே தரம் 2.")
           ],
           b("The rank is", "அணித்தரம்", r"\rho(A) = 2")),

        # Example 1.18
        ex(18,
           [b("Find the rank of the matrix «\\begin{bmatrix} 2 & -2 & 4 & 3 \\\\ -3 & 4 & -2 & -1 \\\\ 6 & 2 & -1 & 7 \\end{bmatrix}» by reducing it to an echelon form.",
              "«\\begin{bmatrix} 2 & -2 & 4 & 3 \\\\ -3 & 4 & -2 & -1 \\\\ 6 & 2 & -1 & 7 \\end{bmatrix}» என்ற அணியை ஏறுபடி வடிவில் மாற்றி அணித்தரம் காண்க.")],
           [
               b("Scale «R_2 \\to 2R_2» to avoid fractions, then eliminate the first-column entries below «2».",
                 "பின்னங்களைத் தவிர்க்க «R_2 \\to 2R_2» செய்து முதல் நிரலின் கீழுள்ள உறுப்புகளைப் பூச்சியமாக்குக.",
                 r"\begin{bmatrix} 2 & -2 & 4 & 3 \\ -3 & 4 & -2 & -1 \\ 6 & 2 & -1 & 7 \end{bmatrix} \xrightarrow{R_2 \to 2R_2} \begin{bmatrix} 2 & -2 & 4 & 3 \\ -6 & 8 & -4 & -2 \\ 6 & 2 & -1 & 7 \end{bmatrix} \xrightarrow{\substack{R_2 \to R_2 + 3R_1 \\ R_3 \to R_3 - 3R_1}} \begin{bmatrix} 2 & -2 & 4 & 3 \\ 0 & 2 & 8 & 7 \\ 0 & 8 & -13 & -2 \end{bmatrix}"),
               b("Eliminate «8» in «R_3» using «R_3 \\to R_3 - 4R_2», and simplify «R_3 \\to R_3 \\div (-15)».",
                 "«R_3 \\to R_3 - 4R_2» மற்றும் «R_3 \\to R_3 \\div (-15)» செய்க.",
                 r"\xrightarrow{R_3 \to R_3 - 4R_2} \begin{bmatrix} 2 & -2 & 4 & 3 \\ 0 & 2 & 8 & 7 \\ 0 & 0 & -45 & -30 \end{bmatrix} \xrightarrow{R_3 \to R_3 \div (-15)} \begin{bmatrix} 2 & -2 & 4 & 3 \\ 0 & 2 & 8 & 7 \\ 0 & 0 & 3 & 2 \end{bmatrix}")
           ],
           [
               b("There are 3 non-zero rows in the echelon form, so «\\rho(A) = 3», the maximum possible rank for a «3 \\times 4» matrix.",
                 "ஏறுபடி வடிவில் 3 பூச்சியமற்ற நிரைகள் உள்ளதால் «\\rho(A) = 3» ஆகும்.")
           ],
           b("The rank is", "அணித்தரம்", r"\rho(A) = 3")),

        # Example 1.19
        ex(19,
           [b("Show that the matrix «\\begin{bmatrix} 3 & 1 & 4 \\\\ 2 & 0 & -1 \\\\ 5 & 2 & 1 \\end{bmatrix}» is non-singular and reduce it to the identity matrix by elementary row transformations.",
              "«\\begin{bmatrix} 3 & 1 & 4 \\\\ 2 & 0 & -1 \\\\ 5 & 2 & 1 \\end{bmatrix}» என்பது பூச்சியமற்ற அணிக்கோவை அணி எனக்காட்டுக மற்றும் இவ்வணியை தொடக்க நிலை உருமாற்றங்கள் மூலம் அலகு அணியாக மாற்றுக.")],
           [
               b("Evaluate «|A|» to show «A» is non-singular.",
                 "«|A|» மதிப்பைக் கண்டு அணி பூச்சியமற்ற கோவை அணி எனக் காட்டுக.",
                 r"|A| = 3(0+2) - 1(2+5) + 4(4-0) = 6 - 7 + 16 = 15 \neq 0"),
               b("Reduce column 1, then column 2, then column 3 using elementary row operations to obtain «I_3».",
                 "தொடக்கநிலை நிரை உருமாற்றங்கள் மூலம் படிப்படியாக «I_3»-ஆக மாற்றுக.",
                 r"\begin{aligned} \begin{bmatrix} 3 & 1 & 4 \\ 2 & 0 & -1 \\ 5 & 2 & 1 \end{bmatrix} &\xrightarrow{R_1 \to \frac{1}{3}R_1} \begin{bmatrix} 1 & \frac{1}{3} & \frac{4}{3} \\ 2 & 0 & -1 \\ 5 & 2 & 1 \end{bmatrix} \xrightarrow{\substack{R_2 \to R_2 - 2R_1 \\ R_3 \to R_3 - 5R_1}} \begin{bmatrix} 1 & \frac{1}{3} & \frac{4}{3} \\ 0 & -\frac{2}{3} & -\frac{11}{3} \\ 0 & \frac{1}{3} & -\frac{17}{3} \end{bmatrix} \\ &\xrightarrow{R_2 \to -\frac{3}{2}R_2} \begin{bmatrix} 1 & \frac{1}{3} & \frac{4}{3} \\ 0 & 1 & \frac{11}{2} \\ 0 & \frac{1}{3} & -\frac{17}{3} \end{bmatrix} \xrightarrow{\substack{R_1 \to R_1 - \frac{1}{3}R_2 \\ R_3 \to R_3 - \frac{1}{3}R_2}} \begin{bmatrix} 1 & 0 & -\frac{1}{2} \\ 0 & 1 & \frac{11}{2} \\ 0 & 0 & -\frac{15}{2} \end{bmatrix} \\ &\xrightarrow{R_3 \to -\frac{2}{15}R_3} \begin{bmatrix} 1 & 0 & -\frac{1}{2} \\ 0 & 1 & \frac{11}{2} \\ 0 & 0 & 1 \end{bmatrix} \xrightarrow{\substack{R_1 \to R_1 + \frac{1}{2}R_3 \\ R_2 \to R_2 - \frac{11}{2}R_3}} \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \end{aligned}")
           ],
           [
               b("Every non-singular square matrix is row-equivalent to the identity matrix «I_n» (Theorem 1.13).",
                 "எந்தவொரு பூச்சியமற்ற கோவை சதுர அணியையும் தொடக்கநிலை நிரைச் செயலிகள் மூலம் அலகு அணி «I_n»-ஆக மாற்றலாம்.")
           ],
           b("Since «|A| = 15 \\neq 0», «A» is non-singular and reduces to «I_3».",
             "«|A| = 15 \\neq 0» என்பதால் «A» பூச்சியமற்ற கோவை அணியாகும்; இது «I_3»-ஆக மாற்றப்பட்டது.")),

        # Example 1.20
        ex(20,
           [b("Find the inverse of the non-singular matrix «A = \\begin{bmatrix} 0 & 5 \\\\ -1 & 6 \\end{bmatrix}», by Gauss-Jordan method.",
              "«A = \\begin{bmatrix} 0 & 5 \\\\ -1 & 6 \\end{bmatrix}» என்ற பூச்சியமற்றக் கோவை அணிக்கு காஸ்-ஜோர்டன் நீக்கல் முறை மூலம் நேர்மாறு காண்க.")],
           [
               b("Form «[A \\mid I_2]» and swap «R_1 \\leftrightarrow R_2», then negate «R_1».",
                 "«[A \\mid I_2]» அமைத்து «R_1 \\leftrightarrow R_2» மற்றும் «R_1 \\to -R_1» செய்க.",
                 r"\left[\begin{array}{rr|rr} 0 & 5 & 1 & 0 \\ -1 & 6 & 0 & 1 \end{array}\right] \xrightarrow{R_1 \leftrightarrow R_2} \left[\begin{array}{rr|rr} -1 & 6 & 0 & 1 \\ 0 & 5 & 1 & 0 \end{array}\right] \xrightarrow{R_1 \to -R_1} \left[\begin{array}{rr|rr} 1 & -6 & 0 & -1 \\ 0 & 5 & 1 & 0 \end{array}\right]"),
               b("Scale «R_2 \\to \\frac{1}{5}R_2» and eliminate «-6» with «R_1 \\to R_1 + 6R_2».",
                 "«R_2 \\to \\frac{1}{5}R_2» மற்றும் «R_1 \\to R_1 + 6R_2» செய்க.",
                 r"\xrightarrow{R_2 \to \frac{1}{5}R_2} \left[\begin{array}{rr|rr} 1 & -6 & 0 & -1 \\ 0 & 1 & \frac{1}{5} & 0 \end{array}\right] \xrightarrow{R_1 \to R_1 + 6R_2} \left[\begin{array}{rr|rr} 1 & 0 & \frac{6}{5} & -1 \\ 0 & 1 & \frac{1}{5} & 0 \end{array}\right]")
           ],
           [
               b("Once the left block becomes «I_2», the right block is «A^{-1} = \\frac{1}{5}\\begin{bmatrix} 6 & -5 \\\\ 1 & 0 \\end{bmatrix}». Check: «\\frac{1}{5}\\begin{bmatrix} 0 & 5 \\\\ -1 & 6 \\end{bmatrix}\\begin{bmatrix} 6 & -5 \\\\ 1 & 0 \\end{bmatrix} = I_2».",
                 "இடது பக்கம் «I_2» ஆக மாறியதும் வலது பக்கம் «A^{-1}» ஆகும். பெருக்கிச் சரிபார்த்தால் «AA^{-1} = I_2» கிடைக்கும்.")
           ],
           b("The inverse is", "நேர்மாறு அணி", r"A^{-1} = \frac{1}{5}\begin{bmatrix} 6 & -5 \\ 1 & 0 \end{bmatrix}")),

        # Example 1.21
        ex(21,
           [b("Find the inverse of «A = \\begin{bmatrix} 2 & 1 & 1 \\\\ 3 & 2 & 1 \\\\ 2 & 1 & 2 \\end{bmatrix}» by Gauss-Jordan method.",
              "«A = \\begin{bmatrix} 2 & 1 & 1 \\\\ 3 & 2 & 1 \\\\ 2 & 1 & 2 \\end{bmatrix}» என்ற அணிக்கு காஸ்-ஜோர்டன் நீக்கல் முறையை பயன்படுத்தி நேர்மாறு காண்க.")],
           [
               b("Augment «A» with «I_3» and reduce column 1.",
                 "«[A \\mid I_3]» அமைத்து முதல் நிரலைச் சுருக்குக.",
                 r"\left[\begin{array}{rrr|rrr} 2 & 1 & 1 & 1 & 0 & 0 \\ 3 & 2 & 1 & 0 & 1 & 0 \\ 2 & 1 & 2 & 0 & 0 & 1 \end{array}\right] \xrightarrow{R_1 \to \frac{1}{2}R_1} \left[\begin{array}{rrr|rrr} 1 & \frac{1}{2} & \frac{1}{2} & \frac{1}{2} & 0 & 0 \\ 3 & 2 & 1 & 0 & 1 & 0 \\ 2 & 1 & 2 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - 3R_1 \\ R_3 \to R_3 - 2R_1}} \left[\begin{array}{rrr|rrr} 1 & \frac{1}{2} & \frac{1}{2} & \frac{1}{2} & 0 & 0 \\ 0 & \frac{1}{2} & -\frac{1}{2} & -\frac{3}{2} & 1 & 0 \\ 0 & 0 & 1 & -1 & 0 & 1 \end{array}\right]"),
               b("Complete the reduction of columns 2 and 3 to reach «[I_3 \\mid A^{-1}]».",
                 "இரண்டாம் மற்றும் மூன்றாம் நிரல்களைச் சுருக்கி «[I_3 \\mid A^{-1}]» பெறுக.",
                 r"\xrightarrow{R_2 \to 2R_2} \left[\begin{array}{rrr|rrr} 1 & \frac{1}{2} & \frac{1}{2} & \frac{1}{2} & 0 & 0 \\ 0 & 1 & -1 & -3 & 2 & 0 \\ 0 & 0 & 1 & -1 & 0 & 1 \end{array}\right] \xrightarrow{R_1 \to R_1 - \frac{1}{2}R_2} \left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 2 & -1 & 0 \\ 0 & 1 & -1 & -3 & 2 & 0 \\ 0 & 0 & 1 & -1 & 0 & 1 \end{array}\right] \xrightarrow{\substack{R_1 \to R_1 - R_3 \\ R_2 \to R_2 + R_3}} \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & 3 & -1 & -1 \\ 0 & 1 & 0 & -4 & 2 & 1 \\ 0 & 0 & 1 & -1 & 0 & 1 \end{array}\right]")
           ],
           [
               b("Check: «\\begin{bmatrix} 2 & 1 & 1 \\\\ 3 & 2 & 1 \\\\ 2 & 1 & 2 \\end{bmatrix}\\begin{bmatrix} 3 & -1 & -1 \\\\ -4 & 2 & 1 \\\\ -1 & 0 & 1 \\end{bmatrix} = I_3».",
                 "சரிபார்ப்பு: «AA^{-1} = I_3» எனப் பெருக்கி உறுதிசெய்யலாம்.")
           ],
           b("The inverse matrix is", "நேர்மாறு அணி", r"A^{-1} = \begin{bmatrix} 3 & -1 & -1 \\ -4 & 2 & 1 \\ -1 & 0 & 1 \end{bmatrix}")),

        # Example 1.22
        ex(22,
           [b("Solve the following system of linear equations, using matrix inversion method: «5x + 2y = 3», «3x + 2y = 5».",
              "பின்வரும் நேரியச் சமன்பாட்டுத் தொகுப்பை நேர்மாறு அணி காணல் முறையை பயன்படுத்தி தீர்க்க: «5x + 2y = 3», «3x + 2y = 5».")],
           [
               b("Write the system as «AX = B» and check «|A| \\neq 0».",
                 "சமன்பாடுகளை «AX = B» வடிவில் எழுதி «|A| \\neq 0» எனச் சரிபார்க்க.",
                 r"A = \begin{bmatrix} 5 & 2 \\ 3 & 2 \end{bmatrix}, \; X = \begin{bmatrix} x \\ y \end{bmatrix}, \; B = \begin{bmatrix} 3 \\ 5 \end{bmatrix}, \quad |A| = 10 - 6 = 4 \neq 0"),
               b("Find «A^{-1}» and compute «X = A^{-1}B».",
                 "«A^{-1}» கண்டு «X = A^{-1}B» கணக்கிடுக.",
                 r"\begin{bmatrix} x \\ y \end{bmatrix} = \frac{1}{4}\begin{bmatrix} 2 & -2 \\ -3 & 5 \end{bmatrix}\begin{bmatrix} 3 \\ 5 \end{bmatrix} = \frac{1}{4}\begin{bmatrix} 6 - 10 \\ -9 + 25 \end{bmatrix} = \frac{1}{4}\begin{bmatrix} -4 \\ 16 \end{bmatrix} = \begin{bmatrix} -1 \\ 4 \end{bmatrix}")
           ],
           [
               b("Check by substitution: «5(-1) + 2(4) = 3» and «3(-1) + 2(4) = 5».",
                 "சரிபார்ப்பு: «5(-1) + 2(4) = 3» மற்றும் «3(-1) + 2(4) = 5».")
           ],
           b("The solution is", "தீர்வு", r"(x = -1,\; y = 4)")),

        # Example 1.23
        ex(23,
           [b("Solve the following system of equations, using matrix inversion method: «2x_1 + 3x_2 + 3x_3 = 5», «x_1 - 2x_2 + x_3 = -4», «3x_1 - x_2 - 2x_3 = 3».",
              "பின்வரும் நேரியச் சமன்பாட்டுத் தொகுப்பை நேர்மாறு அணி காணல் முறையை பயன்படுத்தி தீர்க்க: «2x_1 + 3x_2 + 3x_3 = 5», «x_1 - 2x_2 + x_3 = -4», «3x_1 - x_2 - 2x_3 = 3».")],
           [
               b("Write «AX = B» and compute «|A|».",
                 "«AX = B» வடிவில் எழுதி «|A|» காண்க.",
                 r"A = \begin{bmatrix} 2 & 3 & 3 \\ 1 & -2 & 1 \\ 3 & -1 & -2 \end{bmatrix}, \; B = \begin{bmatrix} 5 \\ -4 \\ 3 \end{bmatrix}, \quad |A| = 2(4+1) - 3(-2-3) + 3(-1+6) = 40 \neq 0"),
               b("Find «A^{-1} = \\frac{1}{|A|}\\operatorname{adj} A» and compute «X = A^{-1}B».",
                 "«A^{-1}»-ஐக் கண்டு «X = A^{-1}B» கணக்கிடுக.",
                 r"A^{-1} = \frac{1}{40}\begin{bmatrix} 5 & 3 & 9 \\ 5 & -13 & 1 \\ 5 & 11 & -7 \end{bmatrix}, \quad \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \frac{1}{40}\begin{bmatrix} 5 & 3 & 9 \\ 5 & -13 & 1 \\ 5 & 11 & -7 \end{bmatrix}\begin{bmatrix} 5 \\ -4 \\ 3 \end{bmatrix} = \frac{1}{40}\begin{bmatrix} 40 \\ 80 \\ -40 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix}")
           ],
           [
               b("Check by substitution: «2(1)+3(2)+3(-1)=5», «1-2(2)+(-1)=-4», «3(1)-2-2(-1)=3».",
                 "சரிபார்ப்பு: «(1, 2, -1)» மூன்று சமன்பாடுகளையும் நிறைவு செய்கிறது.")
           ],
           b("The solution is", "தீர்வு", r"(x_1 = 1,\; x_2 = 2,\; x_3 = -1)")),

        # Example 1.24
        ex(24,
           [b("If «A = \\begin{bmatrix} -4 & 4 & 4 \\\\ -7 & 1 & 3 \\\\ 5 & -3 & -1 \\end{bmatrix}» and «B = \\begin{bmatrix} 1 & -1 & 1 \\\\ 1 & -2 & -2 \\\\ 2 & 1 & 3 \\end{bmatrix}», find the products «AB» and «BA» and hence solve the system of equations «x - y + z = 4», «x - 2y - 2z = 9», «2x + y + 3z = 1».",
              "«A = \\begin{bmatrix} -4 & 4 & 4 \\\\ -7 & 1 & 3 \\\\ 5 & -3 & -1 \\end{bmatrix}» மற்றும் «B = \\begin{bmatrix} 1 & -1 & 1 \\\\ 1 & -2 & -2 \\\\ 2 & 1 & 3 \\end{bmatrix}» எனில் பெருக்கற்பலன் «AB» மற்றும் «BA» காண்க. இதன் மூலம் «x - y + z = 4», «x - 2y - 2z = 9», «2x + y + 3z = 1» என்ற நேரியச் சமன்பாட்டுத் தொகுப்பைத் தீர்க்கவும்.")],
           [
               b("Multiply «AB» and «BA» to find the scalar multiple of «I_3».",
                 "«AB» மற்றும் «BA» ஆகிய பெருக்கல்களைக் காண்க.",
                 r"AB = \begin{bmatrix} 8 & 0 & 0 \\ 0 & 8 & 0 \\ 0 & 0 & 8 \end{bmatrix} = 8I_3, \quad BA = \begin{bmatrix} 8 & 0 & 0 \\ 0 & 8 & 0 \\ 0 & 0 & 8 \end{bmatrix} = 8I_3"),
               b("Thus «B^{-1} = \\frac{1}{8}A». The given system is «BX = C» with «C = [4, 9, 1]^T».",
                 "எனவே «B^{-1} = \\frac{1}{8}A». கொடுக்கப்பட்ட தொகுப்பு «BX = C» ஆகும்.",
                 r"\begin{bmatrix} x \\ y \\ z \end{bmatrix} = B^{-1}\begin{bmatrix} 4 \\ 9 \\ 1 \end{bmatrix} = \frac{1}{8}\begin{bmatrix} -4 & 4 & 4 \\ -7 & 1 & 3 \\ 5 & -3 & -1 \end{bmatrix}\begin{bmatrix} 4 \\ 9 \\ 1 \end{bmatrix} = \frac{1}{8}\begin{bmatrix} 24 \\ -16 \\ -8 \end{bmatrix} = \begin{bmatrix} 3 \\ -2 \\ -1 \end{bmatrix}")
           ],
           [
               b("Check: «3 - (-2) + (-1) = 4», «3 - 2(-2) - 2(-1) = 9», «2(3) + (-2) + 3(-1) = 1».",
                 "சரிபார்ப்பு: «(3, -2, -1)» மூன்று சமன்பாடுகளையும் நிறைவு செய்கிறது.")
           ],
           b("Products and solution:", "பெருக்கல்களும் தீர்வும்:", r"AB = BA = 8I_3,\quad (x = 3,\; y = -2,\; z = -1)")),

        # Example 1.25
        ex(25,
           [b("Solve, by Cramer's rule, the system of equations «x_1 - x_2 = 3», «2x_1 + 3x_2 + 4x_3 = 17», «x_2 + 2x_3 = 7».",
              "«x_1 - x_2 = 3», «2x_1 + 3x_2 + 4x_3 = 17», «x_2 + 2x_3 = 7» என்ற நேரியச் சமன்பாடுகளின் தொகுப்பைத் தீர்க்கவும்.")],
           [
               b("Evaluate the coefficient determinant «\\Delta» and the three column-replaced determinants «\\Delta_1, \\Delta_2, \\Delta_3».",
                 "«\\Delta, \\Delta_1, \\Delta_2, \\Delta_3» ஆகிய அணிக்கோவைகளைக் காண்க.",
                 r"\Delta = \begin{vmatrix} 1 & -1 & 0 \\ 2 & 3 & 4 \\ 0 & 1 & 2 \end{vmatrix} = 6 \neq 0, \quad \Delta_1 = \begin{vmatrix} 3 & -1 & 0 \\ 17 & 3 & 4 \\ 7 & 1 & 2 \end{vmatrix} = 12, \quad \Delta_2 = \begin{vmatrix} 1 & 3 & 0 \\ 2 & 17 & 4 \\ 0 & 7 & 2 \end{vmatrix} = -6, \quad \Delta_3 = \begin{vmatrix} 1 & -1 & 3 \\ 2 & 3 & 17 \\ 0 & 1 & 7 \end{vmatrix} = 24"),
               b("Apply Cramer's rule «x_i = \\Delta_i / \\Delta».",
                 "கிராமரின் விதிப்படி «x_i = \\Delta_i / \\Delta» காண்க.",
                 r"x_1 = \frac{12}{6} = 2, \quad x_2 = \frac{-6}{6} = -1, \quad x_3 = \frac{24}{6} = 4")
           ],
           [
               b("Check: «2 - (-1) = 3», «2(2)+3(-1)+4(4) = 17», «-1+2(4) = 7».",
                 "சரிபார்ப்பு: «(2, -1, 4)» அனைத்துச் சமன்பாடுகளையும் நிறைவு செய்கிறது.")
           ],
           b("The solution is", "தீர்வு", r"(x_1 = 2,\; x_2 = -1,\; x_3 = 4)")),

        # Example 1.26
        ex(26,
           [b("In a T20 match, a team needed just 6 runs to win with 1 ball left to go in the last over. The last ball was bowled and the batsman at the crease hit it high up. The ball traversed along a path in a vertical plane and the equation of the path is «y = ax^2 + bx + c» with respect to a «xy»-coordinate system in the vertical plane and the ball traversed through the points «(10, 8), (20, 16), (40, 22)», can you conclude that the team won the match? Justify your answer. (All distances are measured in metres and the meeting point of the plane of the path with the farthest boundary line is «(70, 0)».)",
              "T20 ஆட்டமொன்றில் கடைசி ஓவரில் 1 பந்து மட்டும் வீசப்பட வேண்டிய நிலையில் ஓர் அணியானது 6 ரன்கள் (ஓட்டங்கள்) பெற்றால் மட்டுமே வெற்றி பெறும் நிலையில் இருந்தது. கடைசி பந்து மட்டையருக்கு வீசப்பட்டது. அவர் அதனை மிக உயரம் செல்லுமாறு அடிக்கிறார். பந்தானது செங்குத்து தளத்தில் சென்ற பாதை அத்தளத்தில் «y = ax^2 + bx + c» என்ற சமன்பாட்டின்படி உள்ளது. பந்தானது «(10, 8), (20, 16), (40, 22)» என்ற புள்ளிகள் வழியாகச் செல்கிறது எனில் அவ்வணியானது ஆட்டத்தை வென்றதா என்பதை முடிவு செய்யலாமா? உனது விடையினை கிராமர் விதியைக் கொண்டு நியாயப்படுத்துக. (எல்லா தொலைவுகளும் மீட்டர் அளவில் உள்ளன. பந்து சென்ற பாதையின் தளமானது மிகத்தொலைவில் உள்ள எல்லைக் கோட்டினை «(70, 0)» என்ற புள்ளியில் சந்திக்கும்)")],
           [
               b("Substitute the three points into «y = ax^2 + bx + c» to form a linear system in «a, b, c».",
                 "மூன்று புள்ளிகளையும் «y = ax^2 + bx + c»-ல் பிரதியிட்டு «a, b, c»-க்கான சமன்பாடுகளைப் பெறுக.",
                 r"100a + 10b + c = 8, \quad 400a + 20b + c = 16, \quad 1600a + 40b + c = 22"),
               b("Compute «\\Delta, \\Delta_1, \\Delta_2, \\Delta_3» using Cramer's rule.",
                 "கிராமரின் விதிப்படி «\\Delta, \\Delta_1, \\Delta_2, \\Delta_3» கணக்கிடுக.",
                 r"\begin{aligned} \Delta &= \begin{vmatrix} 100 & 10 & 1 \\ 400 & 20 & 1 \\ 1600 & 40 & 1 \end{vmatrix} = -6000, \quad \Delta_1 = \begin{vmatrix} 8 & 10 & 1 \\ 16 & 20 & 1 \\ 22 & 40 & 1 \end{vmatrix} = 100 \\ \Delta_2 &= \begin{vmatrix} 100 & 8 & 1 \\ 400 & 16 & 1 \\ 1600 & 22 & 1 \end{vmatrix} = -7800, \quad \Delta_3 = \begin{vmatrix} 100 & 10 & 8 \\ 400 & 20 & 16 \\ 1600 & 40 & 22 \end{vmatrix} = 20000 \end{aligned}"),
               b("Solve for «a, b, c» and evaluate «y» at «x = 70».",
                 "«a, b, c» மதிப்புகளைக் கண்டு «x = 70»-ல் «y» மதிப்பைக் கணக்கிடுக.",
                 r"a = -\frac{1}{60},\; b = \frac{13}{10},\; c = -\frac{10}{3} \implies y(70) = -\frac{1}{60}(4900) + \frac{13}{10}(70) - \frac{10}{3} = 6\text{ m}")
           ],
           [
               b("At the boundary «x = 70», the ball is 6 metres high, well above a fielder's reach, so it clears the boundary for a six and the team wins.",
                 "எல்லைக் கோட்டில் («x = 70») பந்து 6 மீட்டர் உயரத்தில் செல்வதால் தடுக்க இயலாது; எனவே சிக்ஸர் சென்று அணி வெற்றி பெற்றது.")
           ],
           b("Yes, the team won the match («y(70) = 6» m above the boundary).",
             "ஆம், அணி வெற்றி பெற்றது (எல்லைக் கோட்டில் பந்தின் உயரம் «y(70) = 6» மீ).")),

        # Example 1.27
        ex(27,
           [b("Solve the following system of linear equations, by Gaussian elimination method: «4x + 3y + 6z = 25», «x + 5y + 7z = 13», «2x + 9y + z = 1».",
              "பின்வரும் நேரியச் சமன்பாட்டுத் தொகுப்பை காஸ்ஸியன் நீக்கல் முறையில் தீர்க்க: «4x + 3y + 6z = 25», «x + 5y + 7z = 13», «2x + 9y + z = 1».")],
           [
               b("Write the augmented matrix «[A \\mid B]», swap «R_1 \\leftrightarrow R_2», and reduce to row-echelon form.",
                 "விரிவுபடுத்தப்பட்ட அணி «[A \\mid B]»-ஐ ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 4 & 3 & 6 & 25 \\ 1 & 5 & 7 & 13 \\ 2 & 9 & 1 & 1 \end{array}\right] \xrightarrow{R_1 \leftrightarrow R_2} \left[\begin{array}{rrr|r} 1 & 5 & 7 & 13 \\ 4 & 3 & 6 & 25 \\ 2 & 9 & 1 & 1 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - 4R_1 \\ R_3 \to R_3 - 2R_1}} \left[\begin{array}{rrr|r} 1 & 5 & 7 & 13 \\ 0 & -17 & -22 & -27 \\ 0 & -1 & -13 & -25 \end{array}\right] \xrightarrow{\substack{R_2 \to -R_2 \\ R_3 \to -R_3}} \left[\begin{array}{rrr|r} 1 & 5 & 7 & 13 \\ 0 & 17 & 22 & 27 \\ 0 & 1 & 13 & 25 \end{array}\right] \xrightarrow{R_3 \to 17R_3 - R_2} \left[\begin{array}{rrr|r} 1 & 5 & 7 & 13 \\ 0 & 17 & 22 & 27 \\ 0 & 0 & 199 & 398 \end{array}\right]"),
               b("Apply back substitution from «199z = 398».",
                 "பின்-பிரதியிடல் மூலம் «z, y, x» மதிப்புகளைக் காண்க.",
                 r"z = \frac{398}{199} = 2, \quad y = \frac{27 - 22(2)}{17} = -1, \quad x = 13 - 5(-1) - 7(2) = 4")
           ],
           [
               b("Check: «4(4)+3(-1)+6(2) = 25», «4+5(-1)+7(2) = 13», «2(4)+9(-1)+2 = 1».",
                 "சரிபார்ப்பு: «(4, -1, 2)» மூன்று சமன்பாடுகளையும் நிறைவு செய்கிறது.")
           ],
           b("The solution is", "தீர்வு", r"(x = 4,\; y = -1,\; z = 2)")),

        # Example 1.28
        ex(28,
           [b("The upward speed «v(t)» of a rocket at time «t» is approximated by «v(t) = at^2 + bt + c», «0 \\le t \\le 100» where «a, b», and «c» are constants. It has been found that the speed at times «t = 3, t = 6», and «t = 9» seconds are respectively, 64, 133, and 208 miles per second respectively. Find the speed at time «t = 15» seconds. (Use Gaussian elimination method.)",
              "«t» நேரத்தில் ஒரு ராக்கெட்டின் மேல் நோக்கிய வேகம் «v(t)» ஆனது, தோராயமாக «v(t) = at^2 + bt + c» என கொடுக்கப்பட்டுள்ளது. இங்கு «0 \\le t \\le 100» மற்றும் «a, b», «c» என்பன மாறிலிகள். ராக்கெட்டின் வேகம் «t = 3, t = 6», மற்றும் «t = 9» வினாடிகளில் முறையே 64, 133, மற்றும் 208 மைல்கள்/வினாடி எனில் «t = 15» வினாடியில் அதன் வேகத்தைக் காண்க. (காஸ்ஸியன் நீக்கல் முறையை பயன்படுத்துக).")],
           [
               b("Form the three linear equations from «v(3)=64, v(6)=133, v(9)=208».",
                 "«v(3)=64, v(6)=133, v(9)=208» என்பதிலிருந்து சமன்பாட்டுத் தொகுப்பை அமைக்க.",
                 r"9a + 3b + c = 64, \quad 36a + 6b + c = 133, \quad 81a + 9b + c = 208"),
               b("Reduce the augmented matrix to row-echelon form.",
                 "விரிவுபடுத்தப்பட்ட அணியை ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 9 & 3 & 1 & 64 \\ 36 & 6 & 1 & 133 \\ 81 & 9 & 1 & 208 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - 4R_1 \\ R_3 \to R_3 - 9R_1}} \left[\begin{array}{rrr|r} 9 & 3 & 1 & 64 \\ 0 & -6 & -3 & -123 \\ 0 & -18 & -8 & -368 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 \div (-3) \\ R_3 \to R_3 \div (-2)}} \left[\begin{array}{rrr|r} 9 & 3 & 1 & 64 \\ 0 & 2 & 1 & 41 \\ 0 & 9 & 4 & 184 \end{array}\right] \xrightarrow{R_3 \to 2R_3 - 9R_2} \left[\begin{array}{rrr|r} 9 & 3 & 1 & 64 \\ 0 & 2 & 1 & 41 \\ 0 & 0 & -1 & -1 \end{array}\right]"),
               b("Back-substitute to find «c = 1, b = 20, a = \\frac{1}{3}», then evaluate «v(15)».",
                 "பின்-பிரதியிடலால் «c = 1, b = 20, a = \\frac{1}{3}» பெற்று «v(15)» காண்க.",
                 r"v(t) = \frac{1}{3}t^2 + 20t + 1 \implies v(15) = \frac{1}{3}(225) + 20(15) + 1 = 376")
           ],
           [
               b("Notice that «t = 15» lies within the model's domain «0 \\le t \\le 100».",
                 "«t = 15» என்பது கொடுக்கப்பட்ட வரம்பு «0 \\le t \\le 100»-க்குள் உள்ளது.")
           ],
           b("The speed at «t = 15» seconds is 376 miles per second.",
             "«t = 15» வினாடியில் வேகம் 376 மைல்கள்/வினாடி.")),

        # Example 1.29
        ex(29,
           [b("Test for consistency of the following system of linear equations and if possible solve: «x + 2y - z = 3», «3x - y + 2z = 1», «x - 2y + 3z = 3», «x - y + z + 1 = 0».",
              "பின்வரும் நேரியச் சமன்பாடுகளின் தொகுப்பானது ஒருங்கமைவு உடையதா என ஆராய்க. ஒருங்கமைவு உடையதாயின் அவற்றைத் தீர்க்க: «x + 2y - z = 3», «3x - y + 2z = 1», «x - 2y + 3z = 3», «x - y + z + 1 = 0».")],
           [
               b("Write «[A \\mid B]» (with «x - y + z = -1») and reduce to row-echelon form.",
                 "«[A \\mid B]» எழுதி நிரை-ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 1 & 2 & -1 & 3 \\ 3 & -1 & 2 & 1 \\ 1 & -2 & 3 & 3 \\ 1 & -1 & 1 & -1 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - 3R_1 \\ R_3 \to R_3 - R_1 \\ R_4 \to R_4 - R_1}} \left[\begin{array}{rrr|r} 1 & 2 & -1 & 3 \\ 0 & -7 & 5 & -8 \\ 0 & -4 & 4 & 0 \\ 0 & -3 & 2 & -4 \end{array}\right] \sim \left[\begin{array}{rrr|r} 1 & 2 & -1 & 3 \\ 0 & 7 & -5 & 8 \\ 0 & 0 & 1 & 4 \\ 0 & 0 & 0 & 0 \end{array}\right]"),
               b("Compare ranks: «\\rho(A) = \\rho([A \\mid B]) = 3» (equal to the number of unknowns), so the system is consistent with a unique solution.",
                 "«\\rho(A) = \\rho([A \\mid B]) = 3» (மாறிகளின் எண்ணிக்கைக்குச் சமம்); எனவே தொகுப்பு ஒருங்கமைவு உடையது மற்றும் ஒரேயொரு தீர்வு உண்டு."),
               b("Back-substitute: «z = 4», «7y - 20 = 8 \\implies y = 4», «x = 3 - 8 + 4 = -1».",
                 "பின்-பிரதியிடலால் «z = 4, y = 4, x = -1» கிடைக்கும்.")
           ],
           [
               b("Even though there are 4 equations in 3 unknowns, the fourth row reduces to «0 = 0», so all four planes intersect at «(-1, 4, 4)».",
                 "3 மாறிகளுக்கு 4 சமன்பாடுகள் இருந்தாலும், கடைசி நிரை «0 = 0» ஆவதால் தனித்த தீர்வு «(-1, 4, 4)» கிடைக்கிறது.")
           ],
           b("Consistent with unique solution:", "ஒருங்கமைவு உடையது; தனித்த தீர்வு:", r"(x = -1,\; y = 4,\; z = 4)")),

        # Example 1.30
        ex(30,
           [b("Test for consistency of the following system of linear equations and if possible solve: «4x - 2y + 6z = 8», «x + y - 3z = -1», «15x - 3y + 9z = 21».",
              "பின்வரும் நேரியச் சமன்பாடுகளின் தொகுப்பானது ஒருங்கமைவு உடையதா என ஆராய்க. ஒருங்கமைவு உடையதாயின் அவற்றைத் தீர்க்க: «4x - 2y + 6z = 8», «x + y - 3z = -1», «15x - 3y + 9z = 21».")],
           [
               b("Reduce «[A \\mid B]» to row-echelon form after swapping «R_1 \\leftrightarrow R_2».",
                 "«R_1 \\leftrightarrow R_2» செய்து «[A \\mid B]»-ஐ ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 4 & -2 & 6 & 8 \\ 1 & 1 & -3 & -1 \\ 15 & -3 & 9 & 21 \end{array}\right] \xrightarrow{R_1 \leftrightarrow R_2} \left[\begin{array}{rrr|r} 1 & 1 & -3 & -1 \\ 4 & -2 & 6 & 8 \\ 15 & -3 & 9 & 21 \end{array}\right] \sim \left[\begin{array}{rrr|r} 1 & 1 & -3 & -1 \\ 0 & 1 & -3 & -2 \\ 0 & 0 & 0 & 0 \end{array}\right]"),
               b("Since «\\rho(A) = \\rho([A \\mid B]) = 2 < 3», the system is consistent with infinitely many solutions (1-parameter family). Set «z = t \\in \\mathbb{R}».",
                 "«\\rho(A) = \\rho([A \\mid B]) = 2 < 3» என்பதால் எண்ணற்ற தீர்வுகள் உள்ளன. «z = t \\in \\mathbb{R}» என்க.",
                 r"y = 3t - 2, \quad x = -1 - (3t - 2) + 3t = 1")
           ],
           [
               b("Notice «x = 1» is constant for every «t», while «y» and «z» vary along the line of intersection.",
                 "எல்லா «t» மதிப்புகளுக்கும் «x = 1» மாறிலியாக இருக்கும்; «y, z» ஒரு நேர்க்கோட்டில் மாறும்.")
           ],
           b("Consistent with infinitely many solutions:", "ஒருங்கமைவு உடையது; எண்ணற்ற தீர்வுகள்:", r"(x = 1,\; y = 3t - 2,\; z = t),\; t \in \mathbb{R}")),

        # Example 1.31
        ex(31,
           [b("Test for consistency of the following system of linear equations and if possible solve: «x - y + z = -9», «2x - 2y + 2z = -18», «3x - 3y + 3z + 27 = 0».",
              "பின்வரும் நேரியச் சமன்பாடுகளின் தொகுதியின் ஒருங்கமைவினைச் சோதிக்கவும், மற்றும் இயலுமாயின் தீர்க்கவும். «x - y + z = -9», «2x - 2y + 2z = -18», «3x - 3y + 3z + 27 = 0».")],
           [
               b("Reduce «[A \\mid B]» using «R_2 \\to R_2 - 2R_1» and «R_3 \\to R_3 - 3R_1».",
                 "«R_2 \\to R_2 - 2R_1» மற்றும் «R_3 \\to R_3 - 3R_1» மூலம் «[A \\mid B]»-ஐச் சுருக்குக.",
                 r"\left[\begin{array}{rrr|r} 1 & -1 & 1 & -9 \\ 2 & -2 & 2 & -18 \\ 3 & -3 & 3 & -27 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - 2R_1 \\ R_3 \to R_3 - 3R_1}} \left[\begin{array}{rrr|r} 1 & -1 & 1 & -9 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]"),
               b("Here «\\rho(A) = \\rho([A \\mid B]) = 1 < 3». Let «y = s, z = t» («s, t \\in \\mathbb{R}») to get a 2-parameter family.",
                 "«\\rho(A) = \\rho([A \\mid B]) = 1 < 3». «y = s, z = t» («s, t \\in \\mathbb{R}») என எடுத்து இரு-அளபுருத் தீர்வு பெறுக.",
                 r"x = -9 + s - t")
           ],
           [
               b("All three equations represent the exact same plane «x - y + z = -9», so two free parameters are needed.",
                 "மூன்று சமன்பாடுகளும் ஒரே தளத்தைக் குறிப்பதால் இரண்டு கட்டற்ற அளபுருக்கள் தேவைப்படுகின்றன.")
           ],
           b("Consistent with a two-parameter family of solutions:", "ஒருங்கமைவு உடையது; இரு-அளபுருத் தீர்வு:", r"(x = -9 + s - t,\; y = s,\; z = t),\; s, t \in \mathbb{R}")),

        # Example 1.32
        ex(32,
           [b("Test the consistency of the following system of linear equations: «x - y + z = -9», «2x - y + z = 4», «3x - y + z = 6», «4x - y + 2z = 7».",
              "பின்வரும் நேரியச் சமன்பாட்டுத் தொகுப்பானது ஒருங்கமைவு உடையதா என ஆராய்க. «x - y + z = -9», «2x - y + z = 4», «3x - y + z = 6», «4x - y + 2z = 7».")],
           [
               b("Reduce the «4 \\times 4» augmented matrix «[A \\mid B]» to row-echelon form.",
                 "«[A \\mid B]»-ஐ நிரை-ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 1 & -1 & 1 & -9 \\ 2 & -1 & 1 & 4 \\ 3 & -1 & 1 & 6 \\ 4 & -1 & 2 & 7 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - 2R_1 \\ R_3 \to R_3 - 3R_1 \\ R_4 \to R_4 - 4R_1}} \left[\begin{array}{rrr|r} 1 & -1 & 1 & -9 \\ 0 & 1 & -1 & 22 \\ 0 & 2 & -2 & 33 \\ 0 & 3 & -2 & 43 \end{array}\right] \xrightarrow{\substack{R_3 \to R_3 - 2R_2 \\ R_4 \to R_4 - 3R_2}} \left[\begin{array}{rrr|r} 1 & -1 & 1 & -9 \\ 0 & 1 & -1 & 22 \\ 0 & 0 & 0 & -11 \\ 0 & 0 & 1 & -23 \end{array}\right] \xrightarrow{R_3 \leftrightarrow R_4} \left[\begin{array}{rrr|r} 1 & -1 & 1 & -9 \\ 0 & 1 & -1 & 22 \\ 0 & 0 & 1 & -23 \\ 0 & 0 & 0 & -11 \end{array}\right]"),
               b("Compare ranks: «\\rho(A) = 3» while «\\rho([A \\mid B]) = 4».",
                 "«\\rho(A) = 3», ஆனால் «\\rho([A \\mid B]) = 4».")
           ],
           [
               b("The last row gives the contradiction «0 = -11». By Rouché-Capelli theorem, since «\\rho(A) \\neq \\rho([A \\mid B])», the system is inconsistent.",
                 "கடைசி நிரை «0 = -11» என்ற முரண்பாட்டைத் தருகிறது. எனவே தொகுப்பு ஒருங்கமைவு அற்றது.")
           ],
           b("The system is inconsistent and has no solution («\\rho(A) = 3 \\neq 4 = \\rho([A \\mid B])»).",
             "தொகுப்பு ஒருங்கமைவு அற்றது; தீர்வு இல்லை («\\rho(A) = 3 \\neq 4 = \\rho([A \\mid B])»).")),

        # Example 1.33
        ex(33,
           [b("Find the condition on «a, b» and «c» so that the following system of linear equations has one parameter family of solutions: «x + y + z = a», «x + 2y + 3z = b», «3x + 5y + 7z = c».",
              "«x + y + z = a», «x + 2y + 3z = b», «3x + 5y + 7z = c» என்ற நேரியச் சமன்பாடுகளின் தொகுப்பின் தீர்வுகள் ஒரு சாராமாறிக் குடும்பமாக இருப்பதற்கு «a, b» மற்றும் «c»-ல் உருவாகும் நிபந்தனையைக் காண்க.")],
           [
               b("Reduce «[A \\mid B]» to row-echelon form.",
                 "«[A \\mid B]»-ஐ ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 1 & 1 & 1 & a \\ 1 & 2 & 3 & b \\ 3 & 5 & 7 & c \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - R_1 \\ R_3 \to R_3 - 3R_1}} \left[\begin{array}{rrr|r} 1 & 1 & 1 & a \\ 0 & 1 & 2 & b - a \\ 0 & 2 & 4 & c - 3a \end{array}\right] \xrightarrow{R_3 \to R_3 - 2R_2} \left[\begin{array}{rrr|r} 1 & 1 & 1 & a \\ 0 & 1 & 2 & b - a \\ 0 & 0 & 0 & c - 2b - a \end{array}\right]"),
               b("For a one-parameter family, we need «\\rho(A) = \\rho([A \\mid B]) = 2», so the last entry must be zero.",
                 "ஒரு-அளபுருத் தீர்வுக்கு «\\rho(A) = \\rho([A \\mid B]) = 2» ஆக இருக்க வேண்டும்; எனவே கடைசி உறுப்பு 0 ஆகும்.",
                 r"c - 2b - a = 0 \implies c = a + 2b")
           ],
           [
               b("Notice that «R_3 = R_1 + 2R_2» in the coefficient matrix, so consistency forces the same relation «c = a + 2b» on the right-hand side.",
                 "குணக அணியில் «R_3 = R_1 + 2R_2» என்பதால் வலப்பக்கத்திலும் «c = a + 2b» இருக்க வேண்டும்.")
           ],
           b("The required condition is", "தேவையான நிபந்தனை", r"c = a + 2b")),

        # Example 1.34
        ex(34,
           [b("Investigate for what values of «\\lambda» and «\\mu» the system of linear equations «x + 2y + z = 7», «x + y + \\lambda z = \\mu», «x + 3y - 5z = 5» has (i) no solution (ii) a unique solution (iii) an infinite number of solutions.",
              "«\\lambda», «\\mu»-இன் எம்மதிப்புகளுக்கு «x + 2y + z = 7», «x + y + \\lambda z = \\mu», «x + 3y - 5z = 5» என்ற சமன்பாடுகள் (i) யாதொரு தீர்வும் பெற்றிராது (ii) ஒரே ஒரு தீர்வைப் பெற்றிருக்கும் (iii) எண்ணிக்கையற்ற தீர்வுகளைப் பெற்றிருக்கும் என்பதனை ஆராய்க.")],
           [
               b("Swap «R_2 \\leftrightarrow R_3» and reduce «[A \\mid B]» to row-echelon form.",
                 "«R_2 \\leftrightarrow R_3» செய்து «[A \\mid B]»-ஐ ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 1 & 2 & 1 & 7 \\ 1 & 1 & \lambda & \mu \\ 1 & 3 & -5 & 5 \end{array}\right] \xrightarrow{R_2 \leftrightarrow R_3} \left[\begin{array}{rrr|r} 1 & 2 & 1 & 7 \\ 1 & 3 & -5 & 5 \\ 1 & 1 & \lambda & \mu \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - R_1 \\ R_3 \to R_3 - R_1}} \left[\begin{array}{rrr|r} 1 & 2 & 1 & 7 \\ 0 & 1 & -6 & -2 \\ 0 & -1 & \lambda - 1 & \mu - 7 \end{array}\right] \xrightarrow{R_3 \to R_3 + R_2} \left[\begin{array}{rrr|r} 1 & 2 & 1 & 7 \\ 0 & 1 & -6 & -2 \\ 0 & 0 & \lambda - 7 & \mu - 9 \end{array}\right]"),
               b("Classify the three cases by comparing «\\rho(A)» and «\\rho([A \\mid B])».",
                 "«\\rho(A)» மற்றும் «\\rho([A \\mid B])» மதிப்புகளை ஒப்பிட்டு மூன்று நிலைகளையும் கூறுக.",
                 r"\begin{aligned} \text{(i) } &\lambda = 7,\; \mu \neq 9 \implies \rho(A) = 2 \neq 3 = \rho([A \mid B]) \text{ (no solution)} \\ \text{(ii) } &\lambda \neq 7,\; \mu \in \mathbb{R} \implies \rho(A) = \rho([A \mid B]) = 3 \text{ (unique solution)} \\ \text{(iii) } &\lambda = 7,\; \mu = 9 \implies \rho(A) = \rho([A \mid B]) = 2 < 3 \text{ (infinitely many solutions)} \end{aligned}")
           ],
           [
               b("When «\\lambda \\neq 7», «\\mu» can be any real number because the pivot «\\lambda - 7» is non-zero.",
                 "«\\lambda \\neq 7» எனில் «\\mu» எந்த மெய்யெண்ணாக இருந்தாலும் தனித்த தீர்வு கிடைக்கும்.")
           ],
           b("(i) «\\lambda = 7, \\mu \\neq 9»; (ii) «\\lambda \\neq 7, \\mu \\in \\mathbb{R}»; (iii) «\\lambda = 7, \\mu = 9».",
             "(i) «\\lambda = 7, \\mu \\neq 9»; (ii) «\\lambda \\neq 7, \\mu \\in \\mathbb{R}»; (iii) «\\lambda = 7, \\mu = 9».")),

        # Example 1.35
        ex(35,
           [b("Solve the following system: «x + 2y + 3z = 0», «3x + 4y + 4z = 0», «7x + 10y + 12z = 0».",
              "பின்வரும் சமன்பாட்டுத் தொகுப்பைத் தீர்க்கவும்: «x + 2y + 3z = 0», «3x + 4y + 4z = 0», «7x + 10y + 12z = 0».")],
           [
               b("Reduce the homogeneous augmented matrix «[A \\mid O]» to row-echelon form.",
                 "சமப்படித்தான அணி «[A \\mid O]»-ஐ ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 1 & 2 & 3 & 0 \\ 3 & 4 & 4 & 0 \\ 7 & 10 & 12 & 0 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - 3R_1 \\ R_3 \to R_3 - 7R_1}} \left[\begin{array}{rrr|r} 1 & 2 & 3 & 0 \\ 0 & -2 & -5 & 0 \\ 0 & -4 & -9 & 0 \end{array}\right] \sim \left[\begin{array}{rrr|r} 1 & 2 & 3 & 0 \\ 0 & 2 & 5 & 0 \\ 0 & 0 & 1 & 0 \end{array}\right]"),
               b("Since «\\rho(A) = \\rho([A \\mid O]) = 3» equals the number of unknowns, only the trivial solution exists.",
                 "«\\rho(A) = \\rho([A \\mid O]) = 3» என்பதால் வெளிப்படைத் தீர்வு மட்டுமே உள்ளது.")
           ],
           [
               b("Alternatively, «|A| = -2 \\neq 0», confirming that «x = 0, y = 0, z = 0» is the unique solution.",
                 "மேலும் «|A| = -2 \\neq 0» என்பதால் «x = 0, y = 0, z = 0» என்பதே ஒரே தீர்வு.")
           ],
           b("Only the trivial solution:", "வெளிப்படைத் தீர்வு மட்டுமே:", r"x = 0,\; y = 0,\; z = 0")),

        # Example 1.36
        ex(36,
           [b("Solve the system: «x + 3y - 2z = 0», «2x - y + 4z = 0», «x - 11y + 14z = 0».",
              "«x + 3y - 2z = 0», «2x - y + 4z = 0», «x - 11y + 14z = 0» என்ற சமன்பாட்டுத் தொகுப்பைத் தீர்க்கவும்.")],
           [
               b("Reduce «[A \\mid O]» to row-echelon form.",
                 "«[A \\mid O]»-ஐ ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 1 & 3 & -2 & 0 \\ 2 & -1 & 4 & 0 \\ 1 & -11 & 14 & 0 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - 2R_1 \\ R_3 \to R_3 - R_1}} \left[\begin{array}{rrr|r} 1 & 3 & -2 & 0 \\ 0 & -7 & 8 & 0 \\ 0 & -14 & 16 & 0 \end{array}\right] \sim \left[\begin{array}{rrr|r} 1 & 3 & -2 & 0 \\ 0 & 7 & -8 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]"),
               b("Here «\\rho(A) = \\rho([A \\mid O]) = 2 < 3». Set «z = t \\in \\mathbb{R}» and back-substitute.",
                 "«\\rho(A) = 2 < 3». «z = t \\in \\mathbb{R}» எனக் கொண்டு பின்-பிரதியிடுக.",
                 r"7y - 8t = 0 \implies y = \frac{8t}{7}, \quad x + 3\left(\frac{8t}{7}\right) - 2t = 0 \implies x = -\frac{10t}{7}")
           ],
           [
               b("For any «t \\neq 0» we obtain a non-trivial solution; «t = 0» gives the trivial solution.",
                 "«t \\neq 0» எனும்போது வெளிப்படையற்ற தீர்வுகளும், «t = 0» எனும்போது வெளிப்படைத் தீர்வும் கிடைக்கும்.")
           ],
           b("The solution is", "தீர்வு", r"\left(x = -\frac{10t}{7},\; y = \frac{8t}{7},\; z = t\right),\; t \in \mathbb{R}")),

        # Example 1.37
        ex(37,
           [b("Solve the system: «x + y - 2z = 0», «2x - 3y + z = 0», «3x - 7y + 10z = 0», «6x - 9y + 10z = 0».",
              "பின்வரும் தொகுப்பைத் தீர்க்கவும்: «x + y - 2z = 0», «2x - 3y + z = 0», «3x - 7y + 10z = 0», «6x - 9y + 10z = 0».")],
           [
               b("Reduce the «4 \\times 4» matrix «[A \\mid O]» to row-echelon form.",
                 "«[A \\mid O]»-ஐ ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrr|r} 1 & 1 & -2 & 0 \\ 2 & -3 & 1 & 0 \\ 3 & -7 & 10 & 0 \\ 6 & -9 & 10 & 0 \end{array}\right] \xrightarrow{\substack{R_2 \to R_2 - 2R_1 \\ R_3 \to R_3 - 3R_1 \\ R_4 \to R_4 - 6R_1}} \left[\begin{array}{rrr|r} 1 & 1 & -2 & 0 \\ 0 & -5 & 5 & 0 \\ 0 & -10 & 16 & 0 \\ 0 & -15 & 22 & 0 \end{array}\right] \sim \left[\begin{array}{rrr|r} 1 & 1 & -2 & 0 \\ 0 & 1 & -1 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]"),
               b("Since «\\rho(A) = \\rho([A \\mid O]) = 3» equals the number of unknowns, the system has only the trivial solution.",
                 "«\\rho(A) = 3» (மாறிகளின் எண்ணிக்கைக்குச் சமம்) என்பதால் வெளிப்படைத் தீர்வு மட்டுமே உள்ளது.")
           ],
           [
               b("Back-substitution gives «z = 0», then «y = z = 0», then «x = 0».",
                 "பின்-பிரதியிடலால் «z = 0, y = 0, x = 0» என நேராகக் கிடைக்கிறது.")
           ],
           b("Only the trivial solution:", "வெளிப்படைத் தீர்வு மட்டுமே:", r"x = 0,\; y = 0,\; z = 0")),

        # Example 1.38
        ex(38,
           [b("Determine the values of «\\lambda» for which the following system of equations «(3\\lambda - 8)x + 3y + 3z = 0», «3x + (3\\lambda - 8)y + 3z = 0», «3x + 3y + (3\\lambda - 8)z = 0» has a non-trivial solution.",
              "பின்வரும் தொகுப்பானது வெளிப்படையற்ற தீர்வு பெற்றிருக்குமாயின் «\\lambda»-ன் மதிப்பு காண்க. «(3\\lambda - 8)x + 3y + 3z = 0», «3x + (3\\lambda - 8)y + 3z = 0», «3x + 3y + (3\\lambda - 8)z = 0».")],
           [
               b("For a non-trivial solution, the determinant of the coefficient matrix must be zero.",
                 "வெளிப்படையற்ற தீர்வுக்குக் குணக அணியின் அணிக்கோவை பூச்சியமாக இருக்க வேண்டும்.",
                 r"\begin{vmatrix} 3\lambda - 8 & 3 & 3 \\ 3 & 3\lambda - 8 & 3 \\ 3 & 3 & 3\lambda - 8 \end{vmatrix} = 0"),
               b("Apply «R_1 \\to R_1 + R_2 + R_3», factor out «(3\\lambda - 2)», then apply «R_2 \\to R_2 - 3R_1, R_3 \\to R_3 - 3R_1».",
                 "«R_1 \\to R_1 + R_2 + R_3» செய்து «(3\\lambda - 2)»-ஐ வெளியே எடுத்து, பின்னர் «R_2 \\to R_2 - 3R_1, R_3 \\to R_3 - 3R_1» செய்க.",
                 r"(3\lambda - 2)\begin{vmatrix} 1 & 1 & 1 \\ 3 & 3\lambda - 8 & 3 \\ 3 & 3 & 3\lambda - 8 \end{vmatrix} = (3\lambda - 2)\begin{vmatrix} 1 & 1 & 1 \\ 0 & 3\lambda - 11 & 0 \\ 0 & 0 & 3\lambda - 11 \end{vmatrix} = (3\lambda - 2)(3\lambda - 11)^2 = 0")
           ],
           [
               b("Setting each factor to zero gives «\\lambda = \\frac{2}{3}» or «\\lambda = \\frac{11}{3}» (repeated root).",
                 "ஒவ்வொரு காரணியையும் பூச்சியத்திற்குச் சமப்படுத்த «\\lambda = \\frac{2}{3}» மற்றும் «\\lambda = \\frac{11}{3}» கிடைக்கின்றன.")
           ],
           b("The values of «\\lambda» are", "«\\lambda»-ன் மதிப்புகள்", r"\lambda = \frac{2}{3},\; \lambda = \frac{11}{3}")),

        # Example 1.39
        ex(39,
           [b("By using Gaussian elimination method, balance the chemical reaction equation: «C_5H_8 + O_2 \\to CO_2 + H_2O». (The above is the reaction that is taking place in the burning of organic compound called isoprene.)",
              "காஸ்ஸியன் நீக்கல் முறையைப் பயன்படுத்தி பின்வரும் வேதியியல் எதிர்வினைச் சமன்பாட்டை சமநிலைப்படுத்துக: «C_5H_8 + O_2 \\to CO_2 + H_2O». (மேற்காணும் எதிர்வினையானது, ஐசோபிரீன் (Isoprene) என்ற கரிம வேதியியல் கூட்டுப் பொருளை எரிப்பதால் நிகழ்வதாகும்).")],
           [
               b("Let «x_1 C_5H_8 + x_2 O_2 = x_3 CO_2 + x_4 H_2O» with positive integers «x_1, x_2, x_3, x_4». Equate C, H, and O atoms.",
                 "«x_1 C_5H_8 + x_2 O_2 = x_3 CO_2 + x_4 H_2O» எனக் கொண்டு C, H, O அணுக்களைச் சமப்படுத்துக.",
                 r"5x_1 - x_3 = 0, \quad 4x_1 - x_4 = 0, \quad 2x_2 - 2x_3 - x_4 = 0"),
               b("Reduce the augmented matrix «[A \\mid O]» to row-echelon form.",
                 "விரிவுபடுத்தப்பட்ட அணி «[A \\mid O]»-ஐ ஏறுபடி வடிவத்திற்கு மாற்றுக.",
                 r"\left[\begin{array}{rrrr|r} 5 & 0 & -1 & 0 & 0 \\ 4 & 0 & 0 & -1 & 0 \\ 0 & 2 & -2 & -1 & 0 \end{array}\right] \xrightarrow{\substack{R_1 \leftrightarrow R_2 \\ R_2 \leftrightarrow R_3}} \left[\begin{array}{rrrr|r} 4 & 0 & 0 & -1 & 0 \\ 0 & 2 & -2 & -1 & 0 \\ 5 & 0 & -1 & 0 & 0 \end{array}\right] \xrightarrow{R_3 \to 4R_3 - 5R_1} \left[\begin{array}{rrrr|r} 4 & 0 & 0 & -1 & 0 \\ 0 & 2 & -2 & -1 & 0 \\ 0 & 0 & -4 & 5 & 0 \end{array}\right]"),
               b("Set «x_4 = t \\neq 0» to get «x_3 = \\frac{5t}{4}, x_2 = \\frac{7t}{4}, x_1 = \\frac{t}{4}». Choosing «t = 4» gives the smallest positive integers.",
                 "«x_4 = t \\neq 0» எனில் «x_3 = \\frac{5t}{4}, x_2 = \\frac{7t}{4}, x_1 = \\frac{t}{4}». «t = 4» எனில் மிகச்சிறிய மிகை முழு எண்கள் கிடைக்கும்.",
                 r"x_1 = 1,\; x_2 = 7,\; x_3 = 5,\; x_4 = 4")
           ],
           [
               b("Check atom counts: C: «5 = 5», H: «8 = 4(2)», O: «7(2) = 14 = 5(2) + 4(1)».",
                 "சரிபார்ப்பு: C = 5, H = 8, O = 14 இரு பக்கமும் சமமாக உள்ளன.")
           ],
           b("The balanced equation is", "சமப்படுத்தப்பட்ட சமன்பாடு", r"C_5H_8 + 7O_2 \to 5CO_2 + 4H_2O")),

        # Example 1.40
        ex(40,
           [b("If the system of equations «px + by + cz = 0», «ax + qy + cz = 0», «ax + by + rz = 0» has a non-trivial solution and «p \\neq a, q \\neq b, r \\neq c», prove that «\\dfrac{p}{p-a} + \\dfrac{q}{q-b} + \\dfrac{r}{r-c} = 2».",
              "«px + by + cz = 0», «ax + qy + cz = 0», «ax + by + rz = 0» என்ற சமன்பாடுகளின் தொகுப்பு வெளிப்படையற்றத் தீர்வு பெற்றுள்ளது மற்றும் «p \\neq a, q \\neq b, r \\neq c», எனில் «\\dfrac{p}{p-a} + \\dfrac{q}{q-b} + \\dfrac{r}{r-c} = 2» என நிறுவுக.")],
           [
               b("Since the homogeneous system has a non-trivial solution, its coefficient determinant is zero. Apply «R_2 \\to R_2 - R_1» and «R_3 \\to R_3 - R_1».",
                 "வெளிப்படையற்ற தீர்வு உள்ளதால் அணிக்கோவை 0 ஆகும். «R_2 \\to R_2 - R_1» மற்றும் «R_3 \\to R_3 - R_1» செய்க.",
                 r"\begin{vmatrix} p & b & c \\ a & q & c \\ a & b & r \end{vmatrix} = 0 \implies \begin{vmatrix} p & b & c \\ -(p-a) & q-b & 0 \\ -(p-a) & 0 & r-c \end{vmatrix} = 0"),
               b("Factor out «(p-a)(q-b)(r-c) \\neq 0» from the columns and expand along the first row.",
                 "நிரல்களிலிருந்து «(p-a)(q-b)(r-c) \\neq 0»-ஐ வெளியே எடுத்து முதல் நிரை வழியே விரிக்க.",
                 r"\begin{vmatrix} \frac{p}{p-a} & \frac{b}{q-b} & \frac{c}{r-c} \\ -1 & 1 & 0 \\ -1 & 0 & 1 \end{vmatrix} = 0 \implies \frac{p}{p-a} + \frac{b}{q-b} + \frac{c}{r-c} = 0"),
               b("Rewrite «b = q - (q-b)» and «c = r - (r-c)».",
                 "«b = q - (q-b)» மற்றும் «c = r - (r-c)» என மாற்றி எழுதுக.",
                 r"\frac{p}{p-a} + \frac{q-(q-b)}{q-b} + \frac{r-(r-c)}{r-c} = 0 \implies \frac{p}{p-a} + \frac{q}{q-b} + \frac{r}{r-c} = 2")
           ],
           [
               b("The condition «p \\neq a, q \\neq b, r \\neq c» guarantees that «(p-a)(q-b)(r-c) \\neq 0» so dividing by it is valid.",
                 "«p \\neq a, q \\neq b, r \\neq c» என்பதால் «(p-a)(q-b)(r-c) \\neq 0» என வகுக்க முடிகிறது.")
           ],
           b("Proved:", "நிறுவப்பட்டது:", r"\frac{p}{p-a} + \frac{q}{q-b} + \frac{r}{r-c} = 2")),
    ]
