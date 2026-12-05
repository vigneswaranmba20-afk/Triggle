"""Bilingual examination methods and links to validated existing solutions."""

import json

from . import REPO, bilingual

# Each entry gives a recognition cue and an independent check for the
# modern lesson. Conditions and examples come from the maintained lesson.
METHODS = {
    "determinant-area": ("Use the two column vectors as sides and take the determinant.", "இரு நிரல் வெக்டர்களையும் பக்கங்களாகக் கொண்டு அணிக்கோவையைக் காண்க.",
                         "Check the orientation separately from area. Collinear columns give zero.", "பரப்பிலிருந்து திசையமைப்பைத் தனியே சரிபார்க்கவும். ஒரே கோட்டிலுள்ள நிரல்கள் பூச்சியம் தரும்."),
    "complex-rotation": ("For a product, multiply the moduli and add the arguments.", "பெருக்கலுக்கு மட்டு மதிப்புகளைப் பெருக்கி வீச்சுகளைக் கூட்டுக.",
                         "Check the quadrant and convert the angle to the principal range when asked.", "காற்பகுதியைச் சரிபார்த்து, கேட்டால் கோணத்தை முதன்மை வீச்சிற்கு மாற்றுக."),
    "polynomial-roots": ("Recognize factors or conjugate pairs before counting roots.", "மூலங்களை எண்ணும் முன் காரணிகளையோ இணைச் சோடிகளையோ அடையாளம் காண்க.",
                         "Substitute each proposed root. Include its multiplicity in the degree count.", "ஒவ்வொரு மூலத்தையும் பிரதியிடுக. படியை எண்ணும்போது மடங்கையும் சேர்க்கவும்."),
    "vieta-transformations": ("Use the elementary symmetric sums to relate the roots and coefficients.", "மூலங்களையும் கெழுக்களையும் இணைக்க அடிப்படைச் சமச்சீர் கூடுதல்களைப் பயன்படுத்துக.",
                             "Check every sign against the expansion of the monic factors.", "முதன்மைக் கெழு ஒன்றான காரணிகளை விரித்து ஒவ்வொரு குறியையும் சரிபார்க்கவும்."),
    "polynomial-intersections": ("Equate the two expressions for the same ordinate and solve for x.", "ஒரே y-ஆயத்தொலைவுக்கான இரு கோவைகளையும் சமப்படுத்தி x-ஐக் காண்க.",
                                 "Substitute into both original equations to recover and verify y.", "y-ஐப் பெற இரு தொடக்கச் சமன்பாடுகளிலும் பிரதியிட்டுச் சரிபார்க்கவும்."),
    "higher-degree-equations": ("Try the factor theorem and check the coefficient pattern before reducing the degree.", "படியைக் குறைக்கும் முன் காரணித் தேற்றத்தையும் கெழுக்களின் அமைப்பையும் பயன்படுத்துக.",
                                "Multiply the factors back and account for the full degree.", "காரணிகளை மீண்டும் பெருக்கி முழுப் படியும் கணக்கில் வந்ததா எனச் சரிபார்க்கவும்."),
    "principal-inverse-branches": ("Identify the forward function and its restricted branch before taking its inverse.", "நேர்மாற்றைக் காணும் முன் சார்பையும் அதன் கட்டுப்படுத்தப்பட்ட கிளையையும் அடையாளம் காண்க.",
                                   "Apply the forward function and verify the returned angle is in range.", "மூலச் சார்பைப் பயன்படுத்தி கிடைத்த கோணம் வீச்சிற்குள் உள்ளதா எனச் சரிபார்க்கவும்."),
    "reciprocal-trig-inverses": ("Check the domain before rewriting a reciprocal trig inverse.", "பரஸ்பர முக்கோணவியல் நேர்மாற்றை மாற்றி எழுதும்முன் சார்பகத்தைச் சரிபார்க்கவும்.",
                                 "Check the required principal quadrant and exclude undefined reciprocal values.", "தேவையான முதன்மைக் காற்பகுதியைச் சரிபார்த்து வரையறுக்கப்படாத தலைகீழ் மதிப்புகளை விலக்குக."),
    "inverse-trig-identities": ("Check the domain and branch before simplifying a sum or composition.", "கூடுதல் அல்லது தொகுப்பை எளிதாக்கும்முன் சார்பகத்தையும் கிளையையும் சரிபார்க்கவும்.",
                               "Test a boundary value where the principal branch can change.", "முதன்மைக் கிளை மாறக்கூடிய ஓர் எல்லை மதிப்பைச் சரிபார்க்கவும்."),
    "circle-tangent-normal": ("Complete squares for the centre and radius. At contact, use the radius as the tangent line's normal.", "மையத்தையும் ஆரத்தையும் காண வர்க்கத்தை நிறைவு செய்க. தொடுபுள்ளியில் ஆரத்தைத் தொடுகோட்டின் செங்குத்தாகப் பயன்படுத்துக.",
                               "Substitute the contact point into the circle and line, and check perpendicular directions.", "தொடுபுள்ளியை வட்டத்திலும் கோட்டிலும் பிரதியிட்டு திசைகள் செங்குத்தா எனச் சரிபார்க்கவும்."),
    "focus-and-directrix": ("Translate to the vertex and identify the axis before reading the focal parameter.", "குவிய அளபுருவைப் படிக்கும்முன் உச்சிக்கு இடமாற்றி அச்சை அடையாளம் காண்க.",
                            "Check a point has equal distances to focus and directrix in the parabola case.", "பரவளையத்தில் ஒரு புள்ளியிலிருந்து குவியம், இயக்குவரைக்கான தொலைவுகள் சமமா எனச் சரிபார்க்கவும்."),
    "ellipse-hyperbola-parameters": ("Put the equation in standard form and identify the principal axis.", "சமன்பாட்டைத் திட்ட வடிவத்திற்குக் கொண்டு வந்து முதன்மை அச்சைக் காண்க.",
                                     "Check that ellipse eccentricity is below one and hyperbola eccentricity is above one.", "நீள்வட்ட மையப்பிறழ்ச்சி ஒன்றைவிடக் குறைவு, அதிபரவளைய மையப்பிறழ்ச்சி ஒன்றைவிட அதிகம் எனச் சரிபார்க்கவும்."),
    "vector-projection": ("Choose the vector that supplies the direction and use its squared length in the denominator.", "திசை தரும் வெக்டரைத் தேர்ந்து அதன் நீளத்தின் வர்க்கத்தைப் பகுதியில் பயன்படுத்துக.",
                          "Dot the residual with the direction vector. The result should be zero.", "மீத வெக்டரையும் திசை வெக்டரையும் புள்ளிப் பெருக்குக. முடிவு பூச்சியமாக வேண்டும்."),
    "cross-and-triple-products": ("Identify the base edges and the height direction. Form the cross product before the scalar triple product.", "அடித்தள விளிம்புகளையும் உயரத் திசையையும் காண்க. திசையிலி முப்பெருக்கலுக்கு முன் குறுக்குப் பெருக்கலைக் காண்க.",
                                  "Check the cross product is perpendicular to both base edges and use the absolute triple product for volume.", "குறுக்குப் பெருக்கல் இரு அடித்தள விளிம்புகளுக்கும் செங்குத்தா எனச் சரிபார்த்து, கனஅளவுக்கு முப்பெருக்கலின் தனிமதிப்பைப் பயன்படுத்துக."),
    "lines-planes-and-reflection": ("Write points and directions for lines, and normals and offsets for planes.", "கோடுகளுக்குப் புள்ளி, திசையையும் தளங்களுக்குச் செங்குத்து, இடப்பெயர்ச்சியையும் எழுதுக.",
                                    "Insert an intersection into each equation. For a reflection, check the midpoint lies on the plane.", "வெட்டுப்புள்ளியை ஒவ்வொரு சமன்பாட்டிலும் பிரதியிடுக. எதிரொளிப்பில் நடுப்புள்ளி தளத்தில் உள்ளதா எனச் சரிபார்க்கவும்."),
    "secant-to-tangent": ("Use the difference quotient for an interval, and take its limit for the instantaneous rate.", "இடைவெளிக்கு வேறுபாட்டு ஈவைப் பயன்படுத்தி, கணநேர வீதத்திற்கு அதன் எல்லையைக் காண்க.",
                          "Compare with the derivative and retain units of output per input.", "வகைக்கெழுவுடன் ஒப்பிட்டு உள்ளீட்டு அலகுக்கான வெளியீட்டு அலகைப் பேணுக."),
    "mean-value-theorem": ("State continuity on the closed interval and differentiability inside it before equating slopes.", "சாய்வுகளைச் சமப்படுத்தும்முன் மூடிய இடைவெளியில் தொடர்ச்சியையும் உட்பகுதியில் வகையிடத்தக்க தன்மையையும் குறிப்பிடுக.",
                           "Verify the solution c is strictly inside the interval.", "தீர்வு c இடைவெளியின் உட்பகுதியில் உள்ளதா எனச் சரிபார்க்கவும்."),
    "series-and-indeterminate-forms": ("Identify the expansion centre and first surviving power, or check the conditions for the chosen limit rule.", "விரிவின் மையத்தையும் நீங்காமல் உள்ள முதல் அடுக்கையும் காண்க. அல்லது தேர்ந்த எல்லை விதியின் நிபந்தனைகளைச் சரிபார்க்கவும்.",
                                      "Verify which terms cancel before taking the limit.", "எல்லையைக் காணும்முன் எந்த உறுப்புகள் நீங்குகின்றன எனச் சரிபார்க்கவும்."),
    "extrema-and-curve-sketching": ("Locate domain breaks and stationary points, then inspect derivative signs.", "சார்பக இடைவெளிகளையும் நிலைப்புள்ளிகளையும் கண்டு வகைக்கெழுவின் குறிகளை ஆராய்க.",
                                  "On a closed interval compare endpoints and interior candidates.", "மூடிய இடைவெளியில் முனைப்புள்ளிகளையும் உட்புள்ளிகளையும் ஒப்பிடுக."),
    "differentials-and-linearization": ("Choose a nearby base point with an exact function value before computing the differential.", "வகையீட்டைக் கணக்கிடும்முன் துல்லிய சார்பு மதிப்புள்ள அருகிலுள்ள அடிப்புள்ளியைத் தேர்க.",
                                        "Compare with the base value and interpret the result as an approximation.", "அடிப்புள்ளி மதிப்புடன் ஒப்பிட்டு விடையைத் தோராயமாகப் புரிந்துகொள்க."),
    "partial-derivative-slices": ("Hold the other variable fixed when differentiating one slice.", "ஒரு குறுக்குவெட்டை வகையிடும்போது மற்ற மாறியை மாறிலியாக வைத்துக்கொள்க.",
                                  "Check by taking the single-variable derivative of that slice.", "அந்தக் குறுக்குவெட்டின் ஒருமாறி வகைக்கெழுவைக் கொண்டு சரிபார்க்கவும்."),
    "two-variable-limits": ("Compare paths to disprove existence. Use a bound valid in all directions to prove a limit.", "எல்லை இல்லை என நிறுவப் பாதைகளை ஒப்பிடுக. எல்லை உள்ளது என நிறுவ எல்லாத் திசைகளிலும் பொருந்தும் வரம்பைப் பயன்படுத்துக.",
                            "Verify the bound tends to the claimed limit at the point.", "அந்த வரம்பு புள்ளியில் கூறிய எல்லையை அணுகுகிறதா எனச் சரிபார்க்கவும்."),
    "signed-area-and-definite-integral": ("Locate zeros and decide whether the question asks for signed accumulation or geometric area.", "பூச்சியங்களைக் கண்டு வினா குறியுடனான திரட்சியைக் கேட்கிறதா அல்லது வடிவியல் பரப்பைக் கேட்கிறதா எனத் தீர்மானிக்கவும்.",
                                          "For geometric area each piece must contribute a nonnegative value.", "வடிவியல் பரப்பிற்கு ஒவ்வொரு பகுதியின் மதிப்பும் எதிர்மறையற்றதாக இருக்க வேண்டும்."),
    "improper-reduction-gamma-integrals": ("Replace an infinite endpoint or singularity with a cutoff and take the appropriate limit.", "முடிவிலி முனையையோ தனித்தன்மைப் புள்ளியையோ முடிவுறும் எல்லையால் மாற்றிப் பொருத்தமான எல்லையைக் காண்க.",
                                            "Split at interior singularities and check each part converges separately.", "உட்புறத் தனித்தன்மைப் புள்ளிகளில் பிரித்து ஒவ்வொரு பகுதியும் தனித்தனியாகக் குவிகிறதா எனச் சரிபார்க்கவும்."),
    "area-between-curves-and-volume": ("Draw the boundaries and choose top minus bottom, right minus left, or squared radii.", "எல்லைகளை வரைந்து மேல் கழித்துக் கீழ், வலது கழித்து இடது அல்லது ஆரங்களின் வர்க்கங்களைத் தேர்ந்தெடுக்கவும்.",
                                        "Check the integrand is nonnegative on each piece and use square or cubic units as appropriate.", "ஒவ்வொரு பகுதியிலும் தொகையீட்டு உரு எதிர்மறையற்றதா எனச் சரிபார்த்து பொருத்தமான சதுர அல்லது கன அலகைப் பயன்படுத்துக."),
    "rectangles-to-integral": ("Write the interval width and the sampling rule before summing rectangle heights.", "செவ்வக உயரங்களைக் கூட்டும்முன் இடைவெளி அகலத்தையும் மாதிரி விதியையும் எழுதுக.",
                              "Check the widths add to the interval length and compare with the exact integral.", "அகலங்களின் கூடுதல் இடைவெளி நீளமா எனச் சரிபார்த்து துல்லியத் தொகையீட்டுடன் ஒப்பிடுக."),
    "differential-equation-families": ("Find the general family and use the initial condition to determine the constant.", "பொதுத் தீர்வுக் குடும்பத்தைக் கண்டு தொடக்க நிபந்தனையால் மாறிலியைக் காண்க.",
                                       "Substitute the derivative back into the equation and check the initial value.", "வகைக்கெழுவைச் சமன்பாட்டில் பிரதியிட்டுத் தொடக்க மதிப்பைச் சரிபார்க்கவும்."),
    "first-order-ode-methods": ("Classify the equation before choosing separation or an integrating factor.", "மாறிகளைப் பிரிக்கவோ தொகையீட்டுக் காரணியைத் தேர்வுசெய்யவோ முன் சமன்பாட்டை வகைப்படுத்துக.",
                                "Check constant solutions before division, then verify the solution on its domain.", "வகுக்கும் முன் மாறிலித் தீர்வுகளைச் சரிபார்த்து பின்னர் சார்பகத்தில் தீர்வைச் சரிபார்க்கவும்."),
    "random-variables-and-mass": ("List outcomes, apply the random-variable mapping and combine outcomes with the same value.", "விளைவுகளைப் பட்டியலிட்டு சமவாய்ப்பு மாறியின் தொடர்பைப் பயன்படுத்தி ஒரே மதிப்புடையவற்றைச் சேர்க்கவும்.",
                                  "Sum the masses to check they equal one.", "நிகழ்தகவு நிறைகளின் கூடுதல் ஒன்றா எனச் சரிபார்க்கவும்."),
    "density-and-cumulative-probability": ("Read the support and integrate the density over the requested interval.", "சார்பு பூச்சியமற்ற இடத்தை அறிந்து கேட்ட இடைவெளியில் அடர்த்தியைத் தொகையிடுக.",
                                            "Check unit total area, a nondecreasing CDF and a probability between zero and one.", "மொத்தப் பரப்பு ஒன்று, திரள் சார்பு குறையாதது, நிகழ்தகவு பூச்சியத்திற்கும் ஒன்றிற்கும் இடையில் உள்ளது எனச் சரிபார்க்கவும்."),
    "expectation-and-variance": ("Compute the weighted mean before using squared deviations or the second moment.", "வர்க்க விலகல்களையோ இரண்டாம் திருப்புத்திறனையோ பயன்படுத்தும்முன் நிறையிட்ட சராசரியைக் காண்க.",
                                 "Check the variance is nonnegative and standard deviation has the original units.", "மாறுபாடு எதிர்மறையற்றது, திட்டவிலக்கத்திற்கு தொடக்க அலகே உள்ளது எனச் சரிபார்க்கவும்."),
    "bernoulli-and-binomial": ("Count fixed, independent trials with the same success probability.", "ஒரே வெற்றி நிகழ்தகவு கொண்ட சார்பற்ற மாறாத எண்ணிக்கையிலான சோதனைகளை எண்ணுக.",
                              "Check 0 ≤ k ≤ n and that the distribution sums to one.", "0 ≤ k ≤ n என்றும் பரவலின் கூடுதல் ஒன்று என்றும் சரிபார்க்கவும்."),
    "binary-operations-and-modular-arithmetic": ("First check closure, then find the identity and test inverse pairs in the same operation.", "முதலில் அடைவுப் பண்பைச் சரிபார்த்து, பின்னர் அதே செயலியில் சமனியையும் நேர்மாறுச் சோடிகளையும் காண்க.",
                                                 "Check identity and inverse on both sides of the operation.", "செயலியின் இரு பக்கங்களிலும் சமனியையும் நேர்மாறையும் சரிபார்க்கவும்."),
    "truth-tables-and-equivalence": ("Evaluate both statements in every truth assignment.", "ஒவ்வொரு மெய்மை ஒதுக்கீட்டிலும் இரு கூற்றுகளையும் மதிப்பிடுக.",
                                    "Equal columns establish equivalence. One different row is a counterexample.", "சமமான நிரல்கள் சமானத்தை நிறுவும். வேறுபடும் ஒரு நிரையே எதிர் எடுத்துக்காட்டு.")
}

# Formula, applicable exercise, use cue, common mistake and check for the
# pre-Infinity lessons. Keep the original concept body and route unchanged.
LEGACY = {
    "lab-0": ("1.1", r"C_{ij}=(-1)^{i+j}M_{ij}", "Delete row i and column j to form the minor.", "சிற்றணிக்கோவைக்கு i-ஆம் நிரையையும் j-ஆம் நிரலையும் நீக்குக.", "Apply the checkerboard sign, then check by expanding a determinant.", "மாறும் குறியைப் பயன்படுத்தி அணிக்கோவையை விரித்துச் சரிபார்க்கவும்."),
    "lab-1": ("1.1", r"A^{-1}=\dfrac{\operatorname{adj}A}{\det A},\quad \det A\ne0", "Check det A before constructing the inverse.", "நேர்மாறு காணும்முன் det A-ஐச் சரிபார்க்கவும்.", "A zero determinant prevents inversion. When invertible, check both products give I.", "அணிக்கோவை பூச்சியமெனில் நேர்மாறு இல்லை. இருந்தால் இரு பெருக்கல்களும் I தருகின்றனவா எனச் சரிபார்க்கவும்."),
    "lab-2": ("1.1", r"(AB)_{ij}=\sum_k A_{ik}B_{kj}", "Check that the inner dimensions agree, then use row i and column j.", "உள் பரிமாணங்கள் சமமா எனச் சரிபார்த்து i-ஆம் நிரையையும் j-ஆம் நிரலையும் பயன்படுத்துக.", "Changing the order changes the pairing. Check the outer dimensions of the result.", "வரிசையை மாற்றினால் உறுப்புகளின் இணைப்பு மாறும். விடையின் வெளிப்புறப் பரிமாணங்களைச் சரிபார்க்கவும்."),
    "lab-3": ("1.1", r"R_\theta=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}", "Choose rotation of the point or rotation of the axes before setting the sign.", "குறியைத் தீர்மானிக்கும்முன் புள்ளியைச் சுழற்றுகிறோமா, அச்சுகளைச் சுழற்றுகிறோமா எனத் தேர்க.", "Check a unit basis vector. A point rotation preserves length.", "அலகு அடிப்படை வெக்டரைச் சரிபார்க்கவும். புள்ளிச் சுழற்சி நீளத்தைப் பேணும்."),
    "lab-4": ("1.1", r"Av=w\quad\Rightarrow\quad v=A^{-1}w\qquad(\det A\ne0)", "Represent the input as a column and check the encoding matrix is invertible.", "உள்ளீட்டை நிரலாக எழுதி குறியாக்க அணி நேர்மாறுடையதா எனச் சரிபார்க்கவும்.", "Re-encode the recovered column to check the original output.", "மீட்ட நிரலை மீண்டும் குறியாக்கி தொடக்க வெளியீட்டைச் சரிபார்க்கவும்."),
    "lab-5": ("1.2", r"R_i\leftarrow R_i+kR_j\quad(i\ne j)", "Apply each elementary operation across the entire row, including augmented entries.", "ஒவ்வொரு தொடக்கநிலைச் செயலியையும் இணைக்கப்பட்ட உறுப்புகள் உட்பட முழு நிரையிலும் செய்க.", "Keep the row operations reversible and substitute the final solution in the original system.", "நிரைச் செயலிகளைத் தலைகீழாகச் செய்யக்கூடியவையாகப் பேணி, இறுதித் தீர்வைத் தொடக்கத் தொகுப்பில் பிரதியிடுக."),
    "lab-6": ("1.2", r"\operatorname{rank}A=\text{number of pivots}", "Count pivot rows after reducing to echelon form.", "படிநிலை வடிவத்திற்குக் குறைத்த பிறகு முதன்மை உறுப்புள்ள நிரைகளை எண்ணுக.", "Count independent rows, not every nonzero row before reduction.", "குறைக்கும் முன் பூச்சியமற்ற எல்லா நிரைகளையும் எண்ணாமல் சார்பற்ற நிரைகளை எண்ணுக."),
    "lab-7": ("1.5", r"\operatorname{rank}A=\operatorname{rank}[A\mid b]", "Compare coefficient and augmented ranks to decide consistency.", "ஒருங்கமைவைத் தீர்மானிக்க கெழு அணியினதும் இணைப்பு அணியினதும் தரங்களை ஒப்பிடுக.", "If the ranks agree, compare the common rank with the number of unknowns.", "தரங்கள் சமமெனில் பொதுத் தரத்தைத் தெரியாத மாறிகளின் எண்ணிக்கையுடன் ஒப்பிடுக."),
    "lab-8": ("1.5", r"\det A(\lambda)=0", "For a square coefficient matrix, split parameter cases where the determinant vanishes.", "சதுரக் கெழு அணிக்கு அணிக்கோவை பூச்சியமாகும் அளபுரு நிலைகளைப் பிரிக்கவும்.", "At singular values check both ranks. Zero determinant alone cannot decide consistency.", "ஒருமை மதிப்புகளில் இரு தரங்களையும் சரிபார்க்கவும். அணிக்கோவை பூச்சியம் மட்டும் ஒருங்கமைவைத் தீர்மானிக்காது."),
    "lab-9": ("1.1", r"A=(a_{ij})_{m\times n}", "Read the first subscript as row, the second as column.", "முதல் கீழெழுத்தை நிரையாகவும் இரண்டாவதை நிரலாகவும் படிக்கவும்.", "Verify m rows, n columns and the stated entry's position.", "m நிரைகள், n நிரல்கள் மற்றும் குறிப்பிட்ட உறுப்பின் இடத்தைச் சரிபார்க்கவும்."),
    "complex-lab-0": ("2.1", r"i^2=-1,\quad i^{4k+r}=i^r", "Reduce a nonnegative integer exponent modulo four.", "எதிர்மறையற்ற முழு அடுக்கை மட்டு நான்காகக் குறைக்கவும்.", "Check one four-step cycle before using the remainder.", "மீதியைப் பயன்படுத்தும்முன் நான்கு படிச் சுழற்சியைச் சரிபார்க்கவும்."),
    "complex-lab-1": ("2.2", r"(a+ib)+(c+id)=(a+c)+i(b+d)", "Add real parts together and imaginary coefficients together.", "மெய்ப் பகுதிகளையும் கற்பனைக் கெழுக்களையும் தனித்தனியாகக் கூட்டுக.", "Check the result by adding the coordinates on the Argand plane.", "ஆர்கண்ட் தளத்தில் ஆயத்தொலைவுகளைக் கூட்டிச் சரிபார்க்கவும்."),
    "complex-lab-2": ("2.3", r"z^{-1}=\dfrac{\overline z}{|z|^2}\qquad(z\ne0)", "Multiply numerator and denominator by the conjugate.", "தொகுதியையும் பகுதியையும் இணைக் கலப்பெண்ணால் பெருக்குக.", "Exclude zero, then multiply by z to verify the product is one.", "பூச்சியத்தை விலக்கி z-ஆல் பெருக்கிப் பலன் ஒன்றா எனச் சரிபார்க்கவும்."),
    "complex-lab-3": ("2.4", r"\overline{a+ib}=a-ib", "Reflect in the real axis by changing the sign of the imaginary coefficient.", "கற்பனைக் கெழுவின் குறியை மாற்றி மெய் அச்சில் பிரதிபலிக்கவும்.", "Conjugating twice returns the original number. The modulus stays the same.", "இருமுறை இணை எடுத்தால் தொடக்க எண் கிடைக்கும். மட்டு மதிப்பு மாறாது."),
    "complex-lab-4": ("2.5", r"|a+ib|=\sqrt{a^2+b^2},\quad |z+w|\le|z|+|w|", "Use the distance from the origin and apply the triangle inequality.", "ஆதியிலிருந்து தொலைவைக் கொண்டு முக்கோண சமனிலியைப் பயன்படுத்துக.", "Check that each modulus is nonnegative.", "ஒவ்வொரு மட்டு மதிப்பும் எதிர்மறையற்றது எனச் சரிபார்க்கவும்."),
    "complex-lab-5": ("2.6", r"|z-z_0|=r\qquad(r>0)", "Translate modulus into distance from the fixed point z₀.", "மட்டு மதிப்பை நிலைப்புள்ளி z₀-இலிருந்து தொலைவாக மாற்றுக.", "Test a point at distance r and check the centre and radius.", "r தொலைவிலுள்ள ஒரு புள்ளியைச் சோதித்து மையத்தையும் ஆரத்தையும் சரிபார்க்கவும்."),
    "complex-lab-6": ("2.7", r"z=r(\cos\theta+i\sin\theta),\quad r=|z|", "Determine the quadrant first and choose the requested argument convention.", "முதலில் காற்பகுதியைக் கண்டு கேட்ட வீச்சு மரபைத் தேர்ந்தெடுக்கவும்.", "Reconstruct the real and imaginary parts. Zero has no argument.", "மெய், கற்பனைப் பகுதிகளை மீட்டெடுக்கவும். பூச்சியத்திற்கு வீச்சு இல்லை."),
    "complex-lab-7": ("2.8", r"|zw|=|z||w|,\quad \arg(zw)\equiv\arg z+\arg w\pmod{2\pi}", "Multiply moduli and add arguments of nonzero factors.", "பூச்சியமற்ற காரணிகளின் மட்டு மதிப்புகளைப் பெருக்கி வீச்சுகளைக் கூட்டுக.", "Reduce to the requested argument interval and check the quadrant.", "கேட்ட வீச்சு இடைவெளிக்குக் குறைத்துக் காற்பகுதியைச் சரிபார்க்கவும்."),
    "complex-lab-8": ("2.8", r"w_k=r^{1/n}\left(\cos\dfrac{\theta+2\pi k}{n}+i\sin\dfrac{\theta+2\pi k}{n}\right)", "For a nonzero number and positive integer n, take k from 0 through n − 1.", "பூச்சியமற்ற எண்ணுக்கும் நேர் முழு எண் n-க்கும் k-ஐ 0 முதல் n − 1 வரை எடுக்கவும்.", "Raise each distinct root to the nth power and compare with the radicand.", "ஒவ்வொரு வெவ்வேறு மூலத்தையும் n-ஆம் அடுக்கிற்கு உயர்த்தி மூலத்தின் உட்பகுதியுடன் ஒப்பிடுக.")
}

LEGACY_ERRORS = {
    "lab-0": bilingual("Keep the signed cofactor separate from the unsigned minor.", "குறியுள்ள இணைக்காரணியையும் சிற்றணிக்கோவையையும் வேறுபடுத்துக."),
    "lab-1": bilingual("Do not divide by a zero determinant.", "பூச்சிய அணிக்கோவையால் வகுக்க வேண்டாம்."),
    "lab-2": bilingual("Switching the factors generally changes the product.", "காரணிகளின் வரிசையை மாற்றினால் பொதுவாகப் பெருக்கற்பலன் மாறும்."),
    "lab-3": bilingual("The signs for rotating the axes reverse those for rotating a point.", "அச்சுகளைச் சுழற்றுவதற்கான குறிகள் புள்ளிச் சுழற்சியின் குறிகளுக்கு எதிரானவை."),
    "lab-4": bilingual("Keep the input and output column order. The inverse acts on the encoded column.", "உள்ளீடு, வெளியீட்டு நிரல் வரிசையைப் பேணுக. நேர்மாறு குறியாக்கிய நிரல் மீது செயல்படும்."),
    "lab-5": bilingual("Apply an augmented row operation to both sides.", "இணைப்பு நிரைச் செயலியை இரு பக்கங்களிலும் செய்க."),
    "lab-6": bilingual("Nonzero rows can be linearly dependent before reduction.", "குறைக்கும் முன் பூச்சியமற்ற நிரைகள் நேரியல் சார்புடையனவாக இருக்கலாம்."),
    "lab-7": bilingual("Equal ranks establish consistency. They give uniqueness only when equal to the number of unknowns.", "சமமான தரங்கள் ஒருங்கமைவை நிறுவும். அவை தெரியாத மாறிகளின் எண்ணிக்கைக்குச் சமமெனில் மட்டுமே ஒரே தீர்வு கிடைக்கும்."),
    "lab-8": bilingual("Test the singular parameter values separately.", "ஒருமை அளபுரு மதிப்புகளைத் தனித்தனியாகச் சோதிக்கவும்."),
    "lab-9": bilingual("Do not interchange row and column subscripts.", "நிரை, நிரல் கீழெழுத்துகளின் இடங்களை மாற்ற வேண்டாம்."),
    "complex-lab-0": bilingual("Keep i² equal to −1 in each cycle.", "ஒவ்வொரு சுழற்சியிலும் i² = −1 என்பதைப் பேணுக."),
    "complex-lab-1": bilingual("Combine like parts only.", "ஒரே வகைப் பகுதிகளை மட்டும் சேர்க்கவும்."),
    "complex-lab-2": bilingual("The denominator is the squared modulus, and must be nonzero.", "பகுதி மட்டு மதிப்பின் வர்க்கம். அது பூச்சியமாக இருக்கக் கூடாது."),
    "complex-lab-3": bilingual("Conjugation changes the imaginary coefficient only.", "இணைக் கலப்பெண் கற்பனைக் கெழுவை மட்டும் மாற்றும்."),
    "complex-lab-4": bilingual("The triangle inequality can be strict.", "முக்கோண சமனிலியில் கண்டிப்பான சமனிலியும் அமையலாம்."),
    "complex-lab-5": bilingual("The fixed point z₀ supplies the centre.", "நிலைப்புள்ளி z₀ மையத்தைத் தருகிறது."),
    "complex-lab-6": bilingual("An inverse tangent of the slope alone cannot distinguish opposite quadrants.", "சாய்வின் நேர்மாறு டேன்ஜன்ட் மட்டும் எதிரெதிர்க் காற்பகுதிகளை வேறுபடுத்தாது."),
    "complex-lab-7": bilingual("A sum of principal arguments may need an adjustment by a full turn.", "முதன்மை வீச்சுகளின் கூடுதலுக்கு ஒரு முழுச் சுற்றுச் சரிசெய்தல் தேவைப்படலாம்."),
    "complex-lab-8": bilingual("Include every distinct angle modulo a full turn.", "ஒரு முழுச் சுற்றை மடுவாகக் கொண்டு ஒவ்வொரு வெவ்வேறு கோணத்தையும் சேர்க்கவும்."),
}

# Mappings independently checked against the actual topic in the authorised
# exam record. Exercise numbers alone do not establish the concept mapping.
REVIEWED_EXAM = {
    "tn-dge-g12-2026-mar-maths-q31": "lab-6",
    "tn-dge-g12-2026-mar-maths-q02": "lab-7",
    "tn-dge-g12-2026-mar-maths-q41-a": "lab-7",
    "tn-dge-g12-2025-mar-maths-q31": "lab-1",
    "tn-dge-g12-2026-mar-maths-q04": "complex-lab-8",
    "tn-dge-g12-2026-mar-maths-q41-b": "complex-lab-3",
    "tn-dge-g12-2025-mar-maths-q22": "complex-lab-6",
    "tn-dge-g12-2025-mar-maths-q42-a": "complex-lab-8",
    "tn-dge-g12-2026-mar-maths-q23": "g12-ch3-polynomial-roots",
    "tn-dge-g12-2025-mar-maths-q29": "g12-ch3-polynomial-roots",
    "tn-dge-g12-2025-mar-maths-q43-a": "g12-ch3-higher-degree-equations",
    "tn-dge-g12-2026-mar-maths-q24": "g12-ch4-inverse-trig-identities",
    "tn-dge-g12-2026-mar-maths-q33": "g12-ch4-inverse-trig-identities",
    "tn-dge-g12-2025-mar-maths-q08": "g12-ch4-principal-inverse-branches",
    "tn-dge-g12-2025-mar-maths-q23": "g12-ch4-principal-inverse-branches",
    "tn-dge-g12-2025-mar-maths-q34": "g12-ch4-inverse-trig-identities",
    "tn-dge-g12-2026-mar-maths-q34": "g12-ch6-lines-planes-and-reflection",
    "tn-dge-g12-2026-mar-maths-q47-b": "g12-ch6-lines-planes-and-reflection",
    "tn-dge-g12-2023-mar-maths-q26": "g12-ch6-lines-planes-and-reflection",
    "tn-dge-g12-2026-mar-maths-q09": "g12-ch6-lines-planes-and-reflection",
    "tn-dge-g12-2025-mar-maths-q19": "g12-ch6-cross-and-triple-products",
    "tn-dge-g12-2026-mar-maths-q25": "g12-ch5-circle-tangent-normal",
    "tn-dge-g12-2026-mar-maths-q44-a": "g12-ch5-ellipse-hyperbola-parameters",
    "tn-dge-g12-2026-mar-maths-q46-b": "g12-ch5-focus-and-directrix",
    "tn-dge-g12-2025-mar-maths-q44-a": "g12-ch5-focus-and-directrix",
    "tn-dge-g12-2024-mar-maths-q44-a": "g12-ch5-focus-and-directrix",
    "tn-dge-g12-2026-mar-maths-q11": "g12-ch7-mean-value-theorem",
    "tn-dge-g12-2026-mar-maths-q47-a": "g12-ch7-secant-to-tangent",
    "tn-dge-g12-2026-mar-maths-q26": "g12-ch7-extrema-and-curve-sketching",
    "tn-dge-g12-2026-mar-maths-q43-b": "g12-ch7-extrema-and-curve-sketching",
    "tn-dge-g12-2025-mar-maths-q39": "g12-ch7-series-and-indeterminate-forms",
    "tn-dge-g12-2026-mar-maths-q36": "g12-ch8-differentials-and-linearization",
    "tn-dge-g12-2022-may-maths-q25": "g12-ch8-partial-derivative-slices",
    "tn-dge-g12-2025-mar-maths-q36": "g12-ch8-partial-derivative-slices",
    "tn-dge-g12-2025-mar-maths-q42-b": "g12-ch9-area-between-curves-and-volume",
    "tn-dge-g12-2026-mar-maths-q17": "g12-ch10-differential-equation-families",
    "tn-dge-g12-2025-mar-maths-q46-b": "g12-ch10-differential-equation-families",
    "tn-dge-g12-2025-mar-maths-q43-b": "g12-ch10-first-order-ode-methods",
    "tn-dge-g12-2026-mar-maths-q46-a": "g12-ch11-random-variables-and-mass",
    "tn-dge-g12-2025-mar-maths-q28": "g12-ch11-density-and-cumulative-probability",
    "tn-dge-g12-2026-mar-maths-q30": "g12-ch11-expectation-and-variance",
    "tn-dge-g12-2026-mar-maths-q39": "g12-ch12-binary-operations-and-modular-arithmetic",
    "tn-dge-g12-2026-mar-maths-q42-a": "g12-ch12-truth-tables-and-equivalence",
}


def revision_index(data, rows, textbook_meta):
    by_id = {row["id"]: row for row in rows}
    sections = {row["exercise"] for row in rows}
    revision = {}
    for lesson in data["lessons"]:
        id_ = lesson["id"]
        focus, tamil, verify, verify_tamil = METHODS[id_.split("-", 2)[2]]
        revision[id_] = {
            "method": bilingual(focus, tamil), "verify": bilingual(verify, verify_tamil),
            "exercise": lesson["exercise"], "history": [],
        }
    for id_, (exercise, formula, method, tamil, check, check_tamil) in LEGACY.items():
        revision[id_] = {
            "formulas": [formula], "method": bilingual(method, tamil),
            "verify": bilingual(check, check_tamil), "caution": LEGACY_ERRORS[id_],
            "exercise": exercise, "history": [],
        }
    assert set(revision) == {item["id"] for item in data["lessons"] + data["legacyConcepts"]}
    assert all(entry["exercise"] in sections for entry in revision.values())
    for chapter in range(1, 13):
        part = json.loads((REPO / f"site/exam-papers/g12/ch{chapter}.json").read_text(encoding="utf-8"))["index"]
        for exam in part["questions"]:
            if exam["answerStatus"] != "published_ai_validated" or not part["solutions"].get(exam["id"]):
                continue
            textbook = exam.get("textbook")
            mapping = textbook_meta.get(textbook, {})
            if mapping.get("held"):
                continue
            concept = REVIEWED_EXAM.get(exam["id"]) or (mapping.get("concept") if textbook in by_id else None)
            if concept in revision:
                revision[concept]["history"].append({
                    key: exam[key] for key in ("id", "year", "marks", "number", "exercise", "pdfPage", "textbook")
                    if key in exam
                })
    return revision
