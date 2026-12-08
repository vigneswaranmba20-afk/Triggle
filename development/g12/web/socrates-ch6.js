/* Individually authored SOCRATES mark-stage data. Scope: Ex 6.1–6.3. */
window.SocratesCh6 = {
  "6.1-q1": {
    "diagram": "chord",
    "planEn": "Position vectors measure from the same origin. A midpoint is the average of its endpoints; a vector between two points is destination minus starting point. To prove perpendicularity we need a zero dot product, not equal lengths.",
    "planTa": "நிலை வெக்டர்கள் ஒரே ஆதியிலிருந்து அளவிடப்படுகின்றன. நடுப்புள்ளியின் நிலை வெக்டர் இரு முனைகளின் சராசரி; இரு புள்ளிகளுக்கு இடையிலான வெக்டர் இறுதி நிலையிலிருந்து தொடக்க நிலையைக் கழிப்பதாகும். செங்குத்தை நிறுவ திசையிலிப் பெருக்கல் பூச்சியம் எனக் காட்ட வேண்டும்.",
    "checkEn": "The equal squared radii cancel. If AB is a diameter, M=O, so the line OM is not defined; the proof concerns a non-diameter chord.",
    "checkTa": "இரு ஆரங்களின் வர்க்கங்களும் சமம். AB விட்டமாக இருந்தால் M=O என்பதால் OM கோடு தனித்ததாக அமையாது; விட்டமல்லாத நாணிற்கான நிரூபணம் இது.",
    "steps": [
      {
        "m": 1,
        "en": "Draw a circle, chord AB and midpoint M. Take O as origin.",
        "ta": "வட்டம், நாண் AB, நடுப்புள்ளி M ஆகியவற்றை வரைந்து O-வை ஆதியாகக் கொள்க.",
        "math": [
          "\\overrightarrow{OA}=\\mathbf a,\\quad\\overrightarrow{OB}=\\mathbf b"
        ]
      },
      {
        "m": 1,
        "en": "Find the midpoint and chord vectors.",
        "ta": "நடுப்புள்ளி மற்றும் நாண் வெக்டர்களைக் காண்க.",
        "math": [
          "\\overrightarrow{OM}=\\dfrac{\\mathbf a+\\mathbf b}{2}",
          "\\overrightarrow{AB}=\\mathbf b-\\mathbf a"
        ]
      },
      {
        "m": 2,
        "en": "Expand the dot product. The mixed terms cancel since the dot product is commutative.",
        "ta": "திசையிலிப் பெருக்கலை விரிக்க. பரிமாற்றுப் பண்பால் கலப்பு உறுப்புகள் நீங்கும்.",
        "math": [
          "\\begin{aligned}2\\overrightarrow{OM}\\cdot\\overrightarrow{AB}&=(\\mathbf a+\\mathbf b)\\cdot(\\mathbf b-\\mathbf a)\\\\&=|\\mathbf b|^2-|\\mathbf a|^2\\\\&=0\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Both radii have equal length. The nonzero chord and midpoint vectors are perpendicular.",
        "ta": "இரு ஆரங்களின் நீளமும் சமம். பூச்சியமற்ற நாண் மற்றும் நடுப்புள்ளி வெக்டர்கள் செங்குத்தானவை.",
        "math": [
          "OM\\perp AB"
        ]
      }
    ]
  },
  "6.1-q2": {
    "diagram": "isosceles",
    "planEn": "A median ends at the midpoint of the opposite side. Choose A as the origin because both equal sides start there. Averaging their vectors finds the median; subtracting them finds the base.",
    "planTa": "நடுக்கோடு எதிர்ப்பக்கத்தின் நடுப்புள்ளியில் முடியும். இரு சம பக்கங்களும் A-வில் தொடங்குவதால் A-வை ஆதியாகக் கொள்க. சராசரி நடுக்கோட்டையும் வித்தியாசம் அடிப்பக்கத்தையும் தரும்.",
    "checkEn": "The base vector can point either way; reversing it still gives dot product zero.",
    "checkTa": "அடிப்பக்க வெக்டரின் திசையை மாற்றினாலும் திசையிலிப் பெருக்கல் பூச்சியமே.",
    "steps": [
      {
        "m": 1,
        "en": "Draw the isosceles triangle ABC, with AB=AC and M the midpoint of BC.",
        "ta": "AB=AC கொண்ட இருசமப்பக்க முக்கோணம் ABC-யும் BC-ன் நடுப்புள்ளி M-யும் வரைக.",
        "math": [
          "\\overrightarrow{AB}=\\mathbf u,\\quad\\overrightarrow{AC}=\\mathbf v"
        ]
      },
      {
        "m": 1,
        "en": "Write the median and base vectors.",
        "ta": "நடுக்கோடு மற்றும் அடிப்பக்க வெக்டர்களை எழுதுக.",
        "math": [
          "\\overrightarrow{AM}=\\dfrac{\\mathbf u+\\mathbf v}{2}",
          "\\overrightarrow{BC}=\\mathbf v-\\mathbf u"
        ]
      },
      {
        "m": 2,
        "en": "Expand their dot product and use AB=AC.",
        "ta": "திசையிலிப் பெருக்கலை விரித்து AB=AC-ஐப் பயன்படுத்துக.",
        "math": [
          "\\begin{aligned}2\\overrightarrow{AM}\\cdot\\overrightarrow{BC}&=(\\mathbf u+\\mathbf v)\\cdot(\\mathbf v-\\mathbf u)\\\\&=|\\mathbf v|^2-|\\mathbf u|^2=0\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Conclude that the median is perpendicular to the base.",
        "ta": "நடுக்கோடு அடிப்பக்கத்திற்கு செங்குத்து என நிறுவுக.",
        "math": [
          "AM\\perp BC"
        ]
      }
    ]
  },
  "6.1-q3": {
    "diagram": "semicircle",
    "planEn": "The angle to prove is at P, so both vectors must start at P. Opposite endpoints of a diameter have opposite position vectors. All three points are the same distance from the centre.",
    "planTa": "நிறுவ வேண்டிய கோணம் P-இல் உள்ளது; இரு வெக்டர்களும் P-இல் தொடங்க வேண்டும். விட்டத்தின் எதிரெதிர் முனைகளின் நிலை வெக்டர்கள் எதிர்த்திசையுடையவை. மூன்று புள்ளிகளும் மையத்திலிருந்து சம தொலைவில் உள்ளன.",
    "checkEn": "P must differ from the diameter endpoints. Then both vectors are nonzero, and a zero dot product implies a right angle.",
    "checkTa": "P விட்டத்தின் முனைகளிலிருந்து வேறுபட்டது. எனவே இரு வெக்டர்களும் பூச்சியமற்றவை; திசையிலிப் பெருக்கல் பூச்சியம் எனில் செங்கோணம்.",
    "steps": [
      {
        "m": 1,
        "en": "Draw diameter AB and point P on its semicircle, with centre O.",
        "ta": "மையம் O, விட்டம் AB, அரைவட்டப் புள்ளி P ஆகியவற்றை வரைக.",
        "math": [
          "\\overrightarrow{OA}=\\mathbf a,\\quad\\overrightarrow{OB}=-\\mathbf a",
          "\\overrightarrow{OP}=\\mathbf p,\\quad|\\mathbf p|=|\\mathbf a|"
        ]
      },
      {
        "m": 1,
        "en": "Subtract P's position vector to get the two rays of the angle.",
        "ta": "P-ன் நிலை வெக்டரைக் கழித்து கோணத்தின் இரு கதிர்களைக் காண்க.",
        "math": [
          "\\overrightarrow{PA}=\\mathbf a-\\mathbf p",
          "\\overrightarrow{PB}=-\\mathbf a-\\mathbf p"
        ]
      },
      {
        "m": 2,
        "en": "Multiply and cancel the opposite mixed terms.",
        "ta": "பெருக்கி எதிர்க்குறி கொண்ட கலப்பு உறுப்புகளை நீக்குக.",
        "math": [
          "\\begin{aligned}\\overrightarrow{PA}\\cdot\\overrightarrow{PB}&=(\\mathbf a-\\mathbf p)\\cdot(-\\mathbf a-\\mathbf p)\\\\&=|\\mathbf p|^2-|\\mathbf a|^2=0\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "A zero dot product of these nonzero vectors proves the angle is 90°.",
        "ta": "பூச்சியமற்ற இவ்வெக்டர்களின் திசையிலிப் பெருக்கல் பூச்சியம்; எனவே கோணம் 90°.",
        "math": [
          "\\angle APB=90^\\circ"
        ]
      }
    ]
  },
  "6.1-q4": {
    "diagram": "rhombus",
    "planEn": "A rhombus is a parallelogram with equal sides. Two separate facts must be proved: the diagonals have a common midpoint, and they meet at 90°. Do not stop after showing the dot product is zero.",
    "planTa": "சாய்சதுரம் சமபக்க இணைகரம். மூலைவிட்டங்களின் நடுப்புள்ளி ஒன்றே என்பதையும் அவை செங்குத்து என்பதையும் தனித்தனியே நிறுவ வேண்டும்.",
    "checkEn": "Both midpoint expressions are identical; the dot product vanishes because the adjacent side lengths agree.",
    "checkTa": "இரு நடுப்புள்ளிக் கோவைகளும் ஒன்றே; அடுத்தடுத்த பக்கங்களின் நீளம் சமமாதலால் திசையிலிப் பெருக்கல் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Take A as origin, AB=u and AD=v in the rhombus.",
        "ta": "சாய்சதுரத்தில் A-வை ஆதியாகக் கொண்டு AB=u, AD=v என்க.",
        "math": [
          "\\overrightarrow{AC}=\\mathbf u+\\mathbf v",
          "\\overrightarrow{BD}=\\mathbf v-\\mathbf u"
        ]
      },
      {
        "m": 1,
        "en": "The position vectors of B, D and C are u, v and u+v; compute both midpoints.",
        "ta": "B, D, C-ன் நிலை வெக்டர்கள் u, v, u+v; இரு நடுப்புள்ளிகளையும் காண்க.",
        "math": [
          "M_{AC}=\\dfrac{\\mathbf 0+\\mathbf u+\\mathbf v}{2}",
          "M_{BD}=\\dfrac{\\mathbf u+\\mathbf v}{2}"
        ]
      },
      {
        "m": 2,
        "en": "Use the equal side lengths to show perpendicularity.",
        "ta": "சம பக்க நீளங்களைப் பயன்படுத்தி செங்குத்தை நிறுவுக.",
        "math": [
          "\\begin{aligned}\\overrightarrow{AC}\\cdot\\overrightarrow{BD}&=(\\mathbf u+\\mathbf v)\\cdot(\\mathbf v-\\mathbf u)\\\\&=|\\mathbf v|^2-|\\mathbf u|^2=0\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "The diagonals share their midpoint and are perpendicular.",
        "ta": "மூலைவிட்டங்கள் ஒரே நடுப்புள்ளியைக் கொண்டவை; அவை செங்குத்தானவை.",
        "math": []
      }
    ]
  },
  "6.1-q5": {
    "diagram": "parallelogram",
    "planEn": "The diagonal lengths are given equal, not the sides. Squaring the lengths removes square roots and reveals the dot product of adjacent sides. One right angle is enough for a parallelogram to be a rectangle.",
    "planTa": "மூலைவிட்டங்களின் நீளமே சமம்; பக்கங்கள் அல்ல. நீளங்களை வர்க்கப்படுத்தினால் அடுத்தடுத்த பக்கங்களின் திசையிலிப் பெருக்கல் கிடைக்கும். இணைகரத்தில் ஒரு செங்கோணம் இருந்தாலே அது செவ்வகம்.",
    "checkEn": "The equality of squared diagonals forces u·v=0, so the adjacent sides meet at 90°.",
    "checkTa": "மூலைவிட்ட வர்க்கங்களின் சமத்துவம் u·v=0 எனத் தருவதால் அடுத்தடுத்த பக்கங்கள் செங்குத்து.",
    "steps": [
      {
        "m": 1,
        "en": "Take adjacent side vectors u and v; write the equal diagonal lengths.",
        "ta": "அடுத்தடுத்த பக்க வெக்டர்கள் u, v; சம மூலைவிட்ட நீளங்களை எழுதுக.",
        "math": [
          "|\\mathbf u+\\mathbf v|^2=|\\mathbf u-\\mathbf v|^2"
        ]
      },
      {
        "m": 1,
        "en": "Expand both squares.",
        "ta": "இரு வர்க்கங்களையும் விரிக்க.",
        "math": [
          "\\begin{aligned}|\\mathbf u|^2+2\\mathbf u\\cdot\\mathbf v+|\\mathbf v|^2&=|\\mathbf u|^2\\\\&\\quad-2\\mathbf u\\cdot\\mathbf v+|\\mathbf v|^2\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Cancel common terms. The adjacent sides are perpendicular; therefore the parallelogram is a rectangle.",
        "ta": "பொது உறுப்புகளை நீக்குக. அடுத்தடுத்த பக்கங்கள் செங்குத்து; எனவே இணைகரம் செவ்வகம்.",
        "math": [
          "4\\mathbf u\\cdot\\mathbf v=0",
          "\\mathbf u\\cdot\\mathbf v=0"
        ]
      }
    ]
  },
  "6.1-q6": {
    "diagram": "quadrilateral",
    "planEn": "The cross product of two side vectors gives an oriented area: its magnitude is the parallelogram area, so a triangle contributes half. Split along AC and add the oriented triangle areas before taking the magnitude.",
    "planTa": "இரு பக்க வெக்டர்களின் வெக்டர் பெருக்கலின் எண்ணளவு இணைகரப் பரப்பாகும். முக்கோணம் அதன் பாதி. AC வழியாகப் பிரித்து திசையுள்ள பரப்புகளை முதலில் கூட்டி பின்னர் எண்ணளவு காண்க.",
    "checkEn": "Taking magnitude last handles concave simple quadrilaterals as well; orientation reversals change the sign but not the area.",
    "checkTa": "எண்ணளவை இறுதியில் எடுத்தால் குழிவான தன்னைத்தானே வெட்டாத நாற்கரங்களுக்கும் பொருந்தும்; திசை மாறினாலும் பரப்பு மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Draw ABCD and its diagonals. Take A as origin.",
        "ta": "ABCD மற்றும் மூலைவிட்டங்களை வரைக. A-வை ஆதியாகக் கொள்க.",
        "math": [
          "\\overrightarrow{AB}=\\mathbf b,\\quad\\overrightarrow{AC}=\\mathbf c",
          "\\overrightarrow{AD}=\\mathbf d"
        ]
      },
      {
        "m": 1,
        "en": "Add the oriented triangle area vectors.",
        "ta": "முக்கோணங்களின் திசையுள்ள பரப்பு வெக்டர்களைக் கூட்டுக.",
        "math": [
          "2\\mathbf S=\\mathbf b\\times\\mathbf c+\\mathbf c\\times\\mathbf d"
        ]
      },
      {
        "m": 2,
        "en": "Use the sign change when a cross product is reversed, and factor.",
        "ta": "வெக்டர் பெருக்கலின் வரிசை மாறும்போது குறி மாறும்; பொதுக் காரணியை எடுக்க.",
        "math": [
          "\\begin{aligned}2\\mathbf S&=-\\mathbf c\\times\\mathbf b+\\mathbf c\\times\\mathbf d\\\\&=\\mathbf c\\times(\\mathbf d-\\mathbf b)\\end{aligned}",
          "\\mathbf d-\\mathbf b=\\overrightarrow{BD}"
        ]
      },
      {
        "m": 1,
        "en": "Take the magnitude to obtain the area.",
        "ta": "எண்ணளவைக் கொண்டு பரப்பைக் காண்க.",
        "math": [
          "|\\mathbf S|=\\dfrac12|\\overrightarrow{AC}\\times\\overrightarrow{BD}|"
        ]
      }
    ]
  },
  "6.1-q7": {
    "diagram": "parallel",
    "planEn": "A cross product measures the part of the side perpendicular to the base. Sliding a vertex along a line parallel to the base changes only the parallel part, so the height does not change.",
    "planTa": "வெக்டர் பெருக்கல் அடிப்பக்கத்திற்குச் செங்குத்தான கூறை அளவிடுகிறது. அடிப்பக்கத்திற்கு இணையான கோட்டில் முனையை நகர்த்தினால் இணைக் கூறு மட்டும் மாறும்; உயரம் மாறாது.",
    "checkEn": "Adding any multiple of u to a side does not change u×v because u×u=0.",
    "checkTa": "பக்க வெக்டருடன் u-ன் எந்த மடங்கைக் கூட்டினாலும் u×u=0 என்பதால் u×v மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Let u be the common base, and v and w the side vectors to the parallel line.",
        "ta": "பொது அடிப்பக்க வெக்டர் u; இணைக்கோட்டிலுள்ள பக்க வெக்டர்கள் v,w என்க.",
        "math": [
          "\\mathbf w=\\mathbf v+\\lambda\\mathbf u"
        ]
      },
      {
        "m": 1,
        "en": "Use distributivity and the self cross product.",
        "ta": "பங்கீட்டுப் பண்பையும் தன்னுடனான வெக்டர் பெருக்கலையும் பயன்படுத்துக.",
        "math": [
          "\\begin{aligned}\\mathbf u\\times\\mathbf w&=\\mathbf u\\times\\mathbf v+\\lambda(\\mathbf u\\times\\mathbf u)\\\\&=\\mathbf u\\times\\mathbf v\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Take magnitudes. The parallelogram areas are equal.",
        "ta": "எண்ணளவுகளை எடுக்க. இணைகரங்களின் பரப்புகள் சமம்.",
        "math": [
          "|\\mathbf u\\times\\mathbf w|=|\\mathbf u\\times\\mathbf v|"
        ]
      }
    ]
  },
  "6.1-q8": {
    "diagram": "centroid",
    "planEn": "The centroid G is the average of the three vertex positions. Choosing A as origin makes its position zero. To compare areas, use the same base AB in both triangles.",
    "planTa": "நடுக்கோட்டு மையம் G என்பது மூன்று முனைகளின் நிலை வெக்டர்களின் சராசரி. A ஆதியானால் அதன் நிலை பூச்சியம். பரப்புகளை ஒப்பிட இரு முக்கோணங்களுக்கும் AB-ஐப் பொதுவாக எடுக்க.",
    "checkEn": "The three smaller triangles partition ABC; three equal thirds add up to its full area.",
    "checkTa": "மூன்று சிறிய முக்கோணங்களும் ABC-யைப் பிரிக்கின்றன; மூன்று சம மூன்றில் ஒரு பகுதிகள் முழுப் பரப்பைத் தரும்.",
    "steps": [
      {
        "m": 1,
        "en": "Draw triangle ABC and centroid G; use A as origin.",
        "ta": "முக்கோணம் ABC, நடுக்கோட்டு மையம் G ஆகியவற்றை வரைந்து A-வை ஆதியாகக் கொள்க.",
        "math": [
          "\\overrightarrow{AB}=\\mathbf b,\\quad\\overrightarrow{AC}=\\mathbf c",
          "\\overrightarrow{AG}=\\dfrac{\\mathbf b+\\mathbf c}{3}"
        ]
      },
      {
        "m": 1,
        "en": "Find the cross product for GAB.",
        "ta": "GAB-க்கான வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf b\\times\\overrightarrow{AG}=\\dfrac13(\\mathbf b\\times\\mathbf c)"
        ]
      },
      {
        "m": 2,
        "en": "Use half the magnitude of each cross product to compare triangle areas.",
        "ta": "வெக்டர் பெருக்கலின் எண்ணளவில் பாதியை எடுத்து முக்கோணப் பரப்புகளை ஒப்பிடுக.",
        "math": [
          "[GAB]=\\dfrac12|\\mathbf b\\times\\overrightarrow{AG}|",
          "[GAB]=\\dfrac13[ABC]"
        ]
      },
      {
        "m": 1,
        "en": "Repeat cyclically with B and C as origin.",
        "ta": "B மற்றும் C-வை முறையே ஆதியாகக் கொண்டு இதே முறையைப் பயன்படுத்துக.",
        "math": [
          "[GAB]=[GBC]=[GCA]=\\dfrac13[ABC]"
        ]
      }
    ]
  },
  "6.1-q10": {
    "diagram": "sinesum",
    "planEn": "For a sine identity use a cross product rather than a dot product. The order is from direction −β to direction α, giving a signed turn of α+β. A unit vector at angle t has components (cos t, sin t).",
    "planTa": "சைன் முற்றொருமைக்கு திசையிலிப் பெருக்கலுக்குப் பதிலாக வெக்டர் பெருக்கலைப் பயன்படுத்துக. −β திசையிலிருந்து α திசைக்கு சுழற்சி α+β. t கோண அலகு வெக்டரின் கூறுகள் (cos t, sin t).",
    "checkEn": "At β=0 the identity reduces to sin α=sin α. The signed cross-product component proves it generally, not just for the illustrated angles.",
    "checkTa": "β=0 எனில் sin α=sin α எனக் கிடைக்கும். குறியுடன் கூடிய வெக்டர் பெருக்கல் கூறு எல்லாக் கோணங்களுக்கும் நிரூபிக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Draw unit vectors at −β and α measured from the positive x-axis.",
        "ta": "நேர்ம x அச்சிலிருந்து −β, α கோணங்களில் அலகு வெக்டர்களை வரைக.",
        "math": []
      },
      {
        "m": 1,
        "en": "Use cos(−β)=cos β and sin(−β)=−sin β.",
        "ta": "cos(−β)=cos β, sin(−β)=−sin β பயன்படுத்துக.",
        "math": [
          "\\mathbf v=(\\cos\\beta,-\\sin\\beta,0)",
          "\\mathbf u=(\\cos\\alpha,\\sin\\alpha,0)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the signed cross product in the plane by its angle.",
        "ta": "தளத்தில் கோணத்தைக் கொண்டு குறியுள்ள வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "(\\mathbf v\\times\\mathbf u)_z=\\sin(\\alpha+\\beta)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the z-component using the two-by-two determinant.",
        "ta": "இரண்டுக்கு இரண்டு அணிக்கோவையைக் கொண்டு z கூறைக் காண்க.",
        "math": [
          "\\begin{aligned}(\\mathbf v\\times\\mathbf u)_z&=\\cos\\beta\\sin\\alpha\\\\&\\quad-(-\\sin\\beta)\\cos\\alpha\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Equate both results.",
        "ta": "இரு முடிவுகளையும் சமப்படுத்துக.",
        "math": [
          "\\begin{aligned}\\sin(\\alpha+\\beta)&=\\sin\\alpha\\cos\\beta\\\\&\\quad+\\cos\\alpha\\sin\\beta\\end{aligned}"
        ]
      }
    ]
  },
  "6.1-q11": {
    "diagram": null,
    "planEn": "Work is force multiplied by displacement in the force direction. The dot product does exactly that. Displacement is final point minus initial point; add the two forces component by component before multiplying.",
    "planTa": "வேலை என்பது விசையின் திசையிலுள்ள இடப்பெயர்ச்சியுடன் விசையின் பெருக்கல். திசையிலிப் பெருக்கல் இதைக் கணக்கிடுகிறது. இறுதிப் புள்ளியிலிருந்து தொடக்கப் புள்ளியைக் கழித்து இரு விசைகளின் கூறுகளைக் கூட்டுக.",
    "checkEn": "The two forces separately do 48 and 32 units of work; their sum is 80.",
    "checkTa": "இரு விசைகளும் தனித்தனியாக 48, 32 அலகுகள் வேலை செய்கின்றன; கூட்டுத்தொகை 80.",
    "steps": [
      {
        "m": 1,
        "en": "Subtract the initial position and add the two forces.",
        "ta": "தொடக்க நிலையைக் கழித்து இரு விசைகளைக் கூட்டுக.",
        "math": [
          "\\mathbf s=(5-1,4-2,1-3)=(4,2,-2)",
          "\\mathbf F=(8+6,2+2,-6-2)=(14,4,-8)"
        ]
      },
      {
        "m": 1,
        "en": "Apply the work formula.",
        "ta": "வேலைக்கான சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "W=\\mathbf F\\cdot\\mathbf s",
          "W=14(4)+4(2)+(-8)(-2)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate each product and add.",
        "ta": "ஒவ்வொரு பெருக்கற்பலனையும் கண்டறிந்து கூட்டுக.",
        "math": [
          "W=56+8+16=80"
        ]
      }
    ]
  },
  "6.1-q12": {
    "diagram": null,
    "planEn": "A direction vector is not automatically the force. In general use F=magnitude × direction/length. Here both direction lengths happen to equal the stated magnitudes, so the force vectors are exactly the given direction vectors.",
    "planTa": "திசை வெக்டர் எப்போதும் விசை அல்ல. பொதுவாக விசை = எண்ணளவு × திசை வெக்டர் / நீளம். இங்கு திசை வெக்டர்களின் நீளங்களும் கொடுத்த எண்ணளவுகளும் சமம்; ஆகவே அவையே விசைகள்.",
    "checkEn": "The displacement is (2,4,−1). The separate work values are 13 and 56, which sum to 69.",
    "checkTa": "இடப்பெயர்ச்சி (2,4,−1). தனித்தனி வேலை மதிப்புகள் 13, 56; கூட்டுத்தொகை 69.",
    "steps": [
      {
        "m": 1,
        "en": "Find the first direction length and scale the vector.",
        "ta": "முதல் திசை வெக்டரின் நீளத்தைக் கண்டு விசை வெக்டராக்குக.",
        "math": [
          "|\\mathbf d_1|=\\sqrt{9+16+25}=5\\sqrt2",
          "\\mathbf F_1=\\dfrac{5\\sqrt2}{5\\sqrt2}(3,4,5)"
        ]
      },
      {
        "m": 1,
        "en": "Do the same for the second force.",
        "ta": "இரண்டாம் விசைக்கும் இதே முறையைப் பயன்படுத்துக.",
        "math": [
          "|\\mathbf d_2|=\\sqrt{100+36+64}=10\\sqrt2",
          "\\mathbf F_2=(10,6,-8)"
        ]
      },
      {
        "m": 1,
        "en": "Add the forces and find displacement.",
        "ta": "விசைகளைக் கூட்டி இடப்பெயர்ச்சியைக் காண்க.",
        "math": [
          "\\mathbf F=(13,10,-3)",
          "\\mathbf s=(6-4,1+3,-3+2)=(2,4,-1)"
        ]
      },
      {
        "m": 2,
        "en": "Use the dot product to obtain work.",
        "ta": "திசையிலிப் பெருக்கலால் வேலையைக் காண்க.",
        "math": [
          "W=\\mathbf F\\cdot\\mathbf s",
          "W=26+40+3=69"
        ]
      }
    ]
  },
  "6.1-q13": {
    "diagram": null,
    "planEn": "Torque measures the turning effect of a force about a reference point. The position difference r must point from that reference to the force's point of action. Torque is r×F, not F×r. Direction cosines are the components of the unit torque vector.",
    "planTa": "திருப்புவிசை என்பது குறிப்புப் புள்ளியைப் பொறுத்த விசையின் சுழற்றும் விளைவு. r குறிப்புப் புள்ளியிலிருந்து விசை செயல்படும் புள்ளியை நோக்க வேண்டும். திருப்புவிசை r×F; F×r அல்ல. திசைக்கொசைன்கள் அலகு திருப்புவிசை வெக்டரின் கூறுகள்.",
    "checkEn": "The squared direction cosines sum to (9+121+49)/179=1, a useful check.",
    "checkTa": "திசைக்கொசைன்களின் வர்க்கக் கூட்டுத்தொகை (9+121+49)/179=1; இது சரிபார்ப்பு.",
    "steps": [
      {
        "m": 1,
        "en": "Subtract reference position from the point of action.",
        "ta": "செயல்படும் புள்ளியின் நிலையிலிருந்து குறிப்புப் புள்ளியின் நிலையைக் கழிக்க.",
        "math": [
          "\\mathbf r=(4-2,2+3,-3-4)=(2,5,-7)"
        ]
      },
      {
        "m": 1,
        "en": "Write the torque cross-product formula.",
        "ta": "திருப்புவிசைக்கான வெக்டர் பெருக்கல் சூத்திரத்தை எழுதுக.",
        "math": [
          "\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F",
          "\\boldsymbol\\tau=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\2&5&-7\\\\3&4&-5\\end{vmatrix}"
        ]
      },
      {
        "m": 1,
        "en": "Expand the determinant in cyclic component order.",
        "ta": "அணிக்கோவையைச் சுழற்சி கூறு வரிசையில் விரிக்க.",
        "math": [
          "\\boldsymbol\\tau=(-25+28,-21+10,8-15)",
          "\\boldsymbol\\tau=(3,-11,-7)"
        ]
      },
      {
        "m": 1,
        "en": "Find the magnitude.",
        "ta": "எண்ணளவைக் காண்க.",
        "math": [
          "|\\boldsymbol\\tau|=\\sqrt{9+121+49}=\\sqrt{179}"
        ]
      },
      {
        "m": 1,
        "en": "Divide each component by the magnitude.",
        "ta": "ஒவ்வொரு கூறையும் எண்ணளவால் வகுக்க.",
        "math": [
          "(l,m,n)=\\dfrac{(3,-11,-7)}{\\sqrt{179}}"
        ]
      }
    ]
  },
  "6.1-q14": {
    "diagram": null,
    "planEn": "Forces at one point share the same position difference. Cross product distributes over addition, so first add the three forces, then calculate a single torque. Keep the middle component's sign correct.",
    "planTa": "ஒரே புள்ளியில் செயல்படும் விசைகளுக்கு ஒரே நிலை வித்தியாசம். வெக்டர் பெருக்கல் பங்கீட்டுப் பண்புடையது; முதலில் மூன்று விசைகளைக் கூட்டி பின்னர் ஒரே திருப்புவிசையைக் காண்க. நடுக் கூறின் குறியைக் கவனிக்க.",
    "checkEn": "The resultant torque is perpendicular to both r and F; their dot products with (−96,115,15) are zero.",
    "checkTa": "தொகுபயன் திருப்புவிசை r, F இரண்டிற்கும் செங்குத்து; (−96,115,15) உடனான அவற்றின் திசையிலிப் பெருக்கல்கள் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Add the forces.",
        "ta": "விசைகளைக் கூட்டுக.",
        "math": [
          "\\mathbf F=(-3+4+4,6-10+7,-3+12)=(5,3,9)"
        ]
      },
      {
        "m": 1,
        "en": "Find the position difference.",
        "ta": "நிலை வித்தியாசத்தைக் காண்க.",
        "math": [
          "\\mathbf r=(8-18,-6-3,-4+9)=(-10,-9,5)"
        ]
      },
      {
        "m": 2,
        "en": "Calculate the cross product.",
        "ta": "வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F",
          "\\begin{aligned}\\tau_x&=(-9)9-5(3)=-96\\\\\\tau_y&=5(5)-(-10)9=115\\\\\\tau_z&=(-10)3-(-9)5=15\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Write the resultant torque as a vector.",
        "ta": "தொகுபயன் திருப்புவிசையை வெக்டராக எழுதுக.",
        "math": [
          "\\boldsymbol\\tau=-96\\hat i+115\\hat j+15\\hat k"
        ]
      }
    ]
  }
};
