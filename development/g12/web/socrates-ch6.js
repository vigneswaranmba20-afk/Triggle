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
    "diagram": null,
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
          "\\begin{aligned}|\\mathbf u+\\mathbf v|^2&=|\\mathbf u|^2+|\\mathbf v|^2\\\\&\\quad+2\\mathbf u\\cdot\\mathbf v\\end{aligned}",
          "\\begin{aligned}|\\mathbf u-\\mathbf v|^2&=|\\mathbf u|^2+|\\mathbf v|^2\\\\&\\quad-2\\mathbf u\\cdot\\mathbf v\\end{aligned}"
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
    ],
    "historical": {
      "session": "June 2025",
      "question": "43A",
      "marks": 5
    }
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
    "checkEn": "The displacement is (2,4,−1). The two forces do 17 and 52 units of work respectively; together they do 69.",
    "checkTa": "இடப்பெயர்ச்சி (2,4,−1). தனித்தனி வேலை மதிப்புகள் 17, 52; கூட்டுத்தொகை 69.",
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
          "\\begin{aligned}\\mathbf F&=(-3+4+4,6-10+7,-3+12)\\\\&=(5,3,9)\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Find the position difference.",
        "ta": "நிலை வித்தியாசத்தைக் காண்க.",
        "math": [
          "\\begin{aligned}\\mathbf r&=(8-18,-6-3,-4+9)\\\\&=(-10,-9,5)\\end{aligned}"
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
  },
  "6.2-q1": {
    "diagram": null,
    "planEn": "A scalar triple product first produces a vector from a cross product, then a number from the dot product. Multiply the second and third vectors in the written order; then multiply corresponding coordinates with the first vector.",
    "planTa": "திசையிலி முப்பெருக்கலில் முதலில் வெக்டர் பெருக்கலால் வெக்டரும் பின்னர் திசையிலிப் பெருக்கலால் எண்ணும் கிடைக்கும். இரண்டாம், மூன்றாம் வெக்டர்களை கொடுத்த வரிசையில் பெருக்கி முதலாம் வெக்டரின் ஒத்த கூறுகளுடன் பெருக்குக.",
    "checkEn": "The dot product of (1,−2,3) and (5,−8,1) is 5+16+3=24. The two negative signs in the middle product cancel.",
    "checkTa": "(1,−2,3), (5,−8,1) ஆகியவற்றின் திசையிலிப் பெருக்கல் 5+16+3=24. நடுப்பெருக்கலில் இரு எதிர்க்குறிகள் நீங்குகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Find the inner cross product.",
        "ta": "உள் வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf b\\times\\mathbf c=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\2&1&-2\\\\3&2&1\\end{vmatrix}",
          "=(5,-8,1)"
        ]
      },
      {
        "m": 1,
        "en": "Take the dot product with a.",
        "ta": "a உடன் திசையிலிப் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf a\\cdot(\\mathbf b\\times\\mathbf c)=5+16+3=24"
        ]
      }
    ]
  },
  "6.2-q2": {
    "diagram": "solid",
    "planEn": "A parallelepiped is a solid with parallelogram faces. The cross product of two edges is perpendicular to their face; dotting with the remaining edge multiplies base area by signed height. Physical volume is nonnegative.",
    "planTa": "இணைகரத் திண்மத்தின் முகங்கள் இணைகரங்கள். இரு விளிம்புகளின் வெக்டர் பெருக்கல் அவற்றின் முகத்திற்குச் செங்குத்து. மீதமுள்ள விளிம்புடன் திசையிலிப் பெருக்கல் அடிப்பரப்பையும் குறியுள்ள உயரத்தையும் பெருக்குகிறது. கன அளவு எதிர்மமல்ல.",
    "checkEn": "The same determinant with the order of two edges reversed gives −720, but the volume stays 720.",
    "checkTa": "இரு விளிம்புகளின் வரிசையை மாற்றினால் அணிக்கோவை −720; கன அளவு 720-ஆகவே இருக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Use the magnitude of the scalar triple product as volume.",
        "ta": "திசையிலி முப்பெருக்கலின் எண்ணளவை கன அளவாக எடுக்க.",
        "math": [
          "V=|\\mathbf a\\cdot(\\mathbf b\\times\\mathbf c)|"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the base-edge cross product.",
        "ta": "அடிப்பக்க விளிம்புகளின் வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf b\\times\\mathbf c=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\14&-10&-6\\\\2&4&-2\\end{vmatrix}",
          "=(44,16,76)"
        ]
      },
      {
        "m": 1,
        "en": "Take the dot product and magnitude.",
        "ta": "திசையிலிப் பெருக்கலின் எண்ணளவைக் காண்க.",
        "math": [
          "V=|-264+224+760|=720"
        ]
      }
    ]
  },
  "6.2-q3": {
    "diagram": "solid",
    "planEn": "The number λ changes the second component of the first edge. The volume condition is an absolute-value equation, not a signed equation. First compute the cross product of the other two edges, then solve both signs.",
    "planTa": "λ முதல் விளிம்பின் இரண்டாம் கூறை மாற்றுகிறது. கன அளவுக்கான நிபந்தனை தனிமதிப்புச் சமன்பாடு; குறியுள்ள சமன்பாடு அல்ல. மற்ற இரு விளிம்புகளின் வெக்டர் பெருக்கலைக் கண்டு இரு குறிகளுக்கும் தீர்க்க.",
    "checkEn": "Substitution gives 80−2(−5)=90 and 80−2(85)=−90; both absolute values are 90.",
    "checkTa": "பிரதியிட்டால் 80−2(−5)=90, 80−2(85)=−90; இரண்டின் தனிமதிப்பும் 90.",
    "steps": [
      {
        "m": 1,
        "en": "Use the triple product volume formula and substitute.",
        "ta": "முப்பெருக்கல் கன அளவுச் சூத்திரத்தில் பிரதியிடுக.",
        "math": [
          "\\mathbf b\\times\\mathbf c=(17,-2,13)",
          "V=|7(17)-2\\lambda-3(13)|",
          "|80-2\\lambda|=90"
        ]
      },
      {
        "m": 1,
        "en": "Solve both sign cases, since both give positive volume 90.",
        "ta": "இரு குறிகளுக்கும் தீர்க்க; இரண்டும் 90 கன அளவைத் தரும்.",
        "math": [
          "80-2\\lambda=90\\Rightarrow\\lambda=-5",
          "80-2\\lambda=-90\\Rightarrow\\lambda=85"
        ]
      }
    ],
    "historical": {
      "session": "July 2024",
      "question": "30",
      "marks": 2
    }
  },
  "6.2-q4": {
    "diagram": "solid",
    "planEn": "Let D be the signed scalar triple product. Cyclic reordering preserves D, while a term with the same vector twice vanishes. The stated volume fixes |D|, not necessarily D itself.",
    "planTa": "D குறியுள்ள திசையிலி முப்பெருக்கல் என்க. சுழற்சி வரிசைமாற்றம் D-ஐ மாற்றாது; ஒரே வெக்டர் இருமுறை வந்த உறுப்பு பூச்சியம். கொடுத்த கன அளவு |D|-ஐ மட்டும் நிர்ணயிக்கிறது.",
    "checkEn": "Both D=4 and D=−4 are consistent with the given volume. Do not discard the negative orientation without an extra assumption.",
    "checkTa": "D=4, D=−4 இரண்டும் கொடுத்த கன அளவுக்கு பொருந்தும். கூடுதல் நிபந்தனையின்றி எதிர்த்திசையைத் தவிர்க்கக் கூடாது.",
    "steps": [
      {
        "m": 1,
        "en": "Set D=[a,b,c]; expand the first term using distributivity.",
        "ta": "D=[a,b,c] என்க; முதல் உறுப்பைப் பங்கீட்டுப் பண்பால் விரிக்க.",
        "math": [
          "(\\mathbf a+\\mathbf b)\\cdot(\\mathbf b\\times\\mathbf c)",
          "=D+0=D"
        ]
      },
      {
        "m": 1,
        "en": "Cyclically reorder the other two terms; each also equals D.",
        "ta": "மற்ற இரு உறுப்புகளின் சுழற்சி வரிசையைப் பயன்படுத்துக; ஒவ்வொன்றும் D.",
        "math": [
          "(\\mathbf b+\\mathbf c)\\cdot(\\mathbf c\\times\\mathbf a)=D",
          "(\\mathbf c+\\mathbf a)\\cdot(\\mathbf a\\times\\mathbf b)=D"
        ]
      },
      {
        "m": 1,
        "en": "Sum the terms and use the stated volume.",
        "ta": "உறுப்புகளைக் கூட்டி கொடுத்த கன அளவைப் பயன்படுத்துக.",
        "math": [
          "|D|=4",
          "D+D+D=3D=\\pm12"
        ]
      }
    ]
  },
  "6.2-q5": {
    "diagram": "solid",
    "planEn": "Think of the solid as base area times perpendicular height. The cross product b×c gives the base area after taking its length; dotting it with a gives the signed volume. Divide positive volume by base area to isolate height.",
    "planTa": "திண்மத்தின் கன அளவு அடிப்பரப்பு × செங்குத்து உயரம். b×c-ன் எண்ணளவு அடிப்பரப்பு; அதனுடன் a-ன் திசையிலிப் பெருக்கல் குறியுள்ள கன அளவு. மிகை கன அளவை அடிப்பரப்பால் வகுத்து உயரத்தைக் காண்க.",
    "checkEn": "The result multiplied by 10√3 gives 12 cubic units, as expected.",
    "checkTa": "முடிவை 10√3-ஆல் பெருக்கினால் 12 கன அலகுகள் கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Find the cross product of the two base edges.",
        "ta": "அடிப்பக்க இரு விளிம்புகளின் வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf b\\times\\mathbf c=(14,2,10)"
        ]
      },
      {
        "m": 1,
        "en": "Find its magnitude (base area).",
        "ta": "அதன் எண்ணளவைக் காண்க (அடிப்பரப்பு).",
        "math": [
          "A=\\sqrt{196+4+100}=10\\sqrt3"
        ]
      },
      {
        "m": 1,
        "en": "Find the volume and divide by the area.",
        "ta": "கன அளவைக் கண்டு அடிப்பரப்பால் வகுக்க.",
        "math": [
          "V=|-28+10+30|=12",
          "h=\\dfrac{12}{10\\sqrt3}=\\dfrac{2\\sqrt3}{5}"
        ]
      }
    ]
  },
  "6.2-q6": {
    "diagram": null,
    "planEn": "Coplanar vectors can all lie in one plane through their common origin. If the third is a linear combination of the first two, it cannot leave that plane; no determinant calculation is necessary.",
    "planTa": "ஒரு தள வெக்டர்கள் பொதுவான ஆதியின் வழியாகச் செல்லும் ஒரே தளத்தில் அமையலாம். மூன்றாவது வெக்டர் முதல் இரண்டின் நேரியல் சேர்ப்பாக இருந்தால் அந்தத் தளத்தை விட்டு விலகாது; அணிக்கோவை கணக்கீடு தேவையில்லை.",
    "checkEn": "Alternatively the determinant with the third row equal to the sum of the first two is zero.",
    "checkTa": "மாற்றாக மூன்றாம் நிரை முதல் இரு நிரைகளின் கூட்டுத்தொகையாக உள்ள அணிக்கோவையின் மதிப்பு பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Add the first two vectors.",
        "ta": "முதல் இரு வெக்டர்களைக் கூட்டுக.",
        "math": [
          "(2,3,1)+(1,-2,2)=(3,1,3)"
        ]
      },
      {
        "m": 1,
        "en": "The third is their sum, so all three are coplanar.",
        "ta": "மூன்றாவது அவற்றின் கூட்டுத்தொகை; எனவே மூன்றும் ஒரு தள வெக்டர்கள்.",
        "math": []
      }
    ]
  },
  "6.2-q7": {
    "diagram": null,
    "planEn": "Only the third component is unknown. Three vectors are coplanar when their scalar triple product is zero. Use the given first and second components of c, leaving c₃ as a variable.",
    "planTa": "மூன்றாம் கூறு மட்டுமே தெரியாதது. மூன்று வெக்டர்களின் திசையிலி முப்பெருக்கல் பூச்சியம் எனில் அவை ஒரு தள வெக்டர்கள். c-ன் முதல் இரு கூறுகளைப் பிரதியிட்டு c₃-ஐ மாறியாக வைக்க.",
    "checkEn": "With c₃=2, c=(1,2,2)=2a−b, so it really lies in the plane of a and b.",
    "checkTa": "c₃=2 எனில் c=(1,2,2)=2a−b; ஆகவே அது a,b அமைக்கும் தளத்தில் உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Substitute c=(1,2,c₃) and compute the triple product.",
        "ta": "c=(1,2,c₃) எனப் பிரதியிட்டு முப்பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf b\\times\\mathbf c=(0,-c_3,2)",
          "[\\mathbf a,\\mathbf b,\\mathbf c]=2-c_3"
        ]
      },
      {
        "m": 1,
        "en": "Set it to zero and solve.",
        "ta": "பூச்சியத்திற்குச் சமப்படுத்தித் தீர்க்க.",
        "math": [
          "2-c_3=0\\Rightarrow c_3=2"
        ]
      }
    ]
  },
  "6.2-q8": {
    "diagram": null,
    "planEn": "The statement says the result does not depend on x or y. This means we must simplify symbolically and show all variable terms cancel; testing one pair alone is not a proof.",
    "planTa": "முடிவு x,y-ஐச் சாராது என்பது கூற்று. எனவே குறியீடுகளுடன் எளிமைப்படுத்தி மாறி உறுப்புகள் அனைத்தும் நீங்குவதைக் காட்ட வேண்டும்; ஒரு மதிப்பைச் சோதிப்பது நிரூபணம் அல்ல.",
    "checkEn": "As a numerical check, choose x=0,y=0: the triple product is still 1. The algebra established the result for all real pairs.",
    "checkTa": "எண் சரிபார்ப்பிற்கு x=0,y=0 என்க: முப்பெருக்கல் 1. இயற்கணிதம் எல்லா மெய் மதிப்புகளுக்கும் நிறுவுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the cyclic form of the triple product.",
        "ta": "முப்பெருக்கலின் சுழற்சி வடிவத்தைப் பயன்படுத்துக.",
        "math": [
          "[\\mathbf a,\\mathbf b,\\mathbf c]=(\\mathbf a\\times\\mathbf b)\\cdot\\mathbf c"
        ]
      },
      {
        "m": 1,
        "en": "Compute the first cross product.",
        "ta": "முதல் வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf a\\times\\mathbf b=(1,-x-(1-x),1)",
          "=(1,-1,1)"
        ]
      },
      {
        "m": 1,
        "en": "Dot with c and cancel the variables.",
        "ta": "c உடன் திசையிலிப் பெருக்கல் செய்து மாறிகளை நீக்குக.",
        "math": [
          "[\\mathbf a,\\mathbf b,\\mathbf c]=y-x+1+x-y=1"
        ]
      }
    ]
  },
  "6.2-q9": {
    "diagram": null,
    "planEn": "Coplanarity requires a zero determinant. Expanding the determinant proves c²=ab. For a geometric mean we usually take nonnegative quantities and the nonnegative square root; that assumption matters.",
    "planTa": "ஒரு தளத்தில் அமைவதற்கு அணிக்கோவை பூச்சியமாக வேண்டும். விரிவாக்கத்தால் c²=ab கிடைக்கும். பெருக்குச் சராசரிக்கு பொதுவாக எதிர்மமற்ற மதிப்புகளையும் எதிர்மமற்ற வர்க்கமூலத்தையும் எடுக்க வேண்டும்; இந்நிபந்தனை முக்கியம்.",
    "checkEn": "For a=b=1, both c=1 and c=−1 satisfy c²=ab. Thus positivity is needed to identify the usual geometric mean uniquely.",
    "checkTa": "a=b=1 எனில் c=1, c=−1 இரண்டும் c²=ab-ஐ நிறைவு செய்கின்றன. வழக்கமான பெருக்குச் சராசரியைத் தனித்ததாகக் காண எதிர்மமற்ற நிபந்தனை தேவை.",
    "steps": [
      {
        "m": 1,
        "en": "Write the coplanarity determinant.",
        "ta": "ஒரு தள நிபந்தனைக்கான அணிக்கோவையை எழுதுக.",
        "math": [
          "\\begin{vmatrix}a&a&c\\\\1&0&1\\\\c&c&b\\end{vmatrix}=0"
        ]
      },
      {
        "m": 1,
        "en": "Expand along the first row and simplify.",
        "ta": "முதல் நிரையின் வழியாக விரித்து எளிமைப்படுத்துக.",
        "math": [
          "-ac-a(b-c)+c^2=0",
          "c^2-ab=0"
        ]
      },
      {
        "m": 1,
        "en": "State the geometric-mean result under the usual nonnegative assumptions.",
        "ta": "வழக்கமான எதிர்மமற்ற நிபந்தனைகளுடன் பெருக்குச் சராசரியை எழுதுக.",
        "math": [
          "c^2=ab",
          "c=\\sqrt{ab}\\quad(a,b,c\\ge0)"
        ]
      }
    ]
  },
  "6.2-q10": {
    "diagram": "normal",
    "planEn": "The cross product a×b is perpendicular to the plane containing a and b. Since c is a unit normal, their dot product has magnitude equal to the cross-product length. The sine of 30° is 1/2; squaring removes the possible sign.",
    "planTa": "a×b என்பது a,b அமைக்கும் தளத்திற்குச் செங்குத்து. c அலகு செங்குத்து வெக்டரானதால் திசையிலிப் பெருக்கலின் எண்ணளவு வெக்டர் பெருக்கலின் நீளமே. 30°-ன் சைன் 1/2; வர்க்கப்படுத்தினால் குறி நீங்கும்.",
    "checkEn": "If c points in the opposite normal direction the triple product changes sign, but its square stays unchanged.",
    "checkTa": "c எதிர் செங்குத்துத் திசையில் இருந்தால் முப்பெருக்கலின் குறி மாறும்; அதன் வர்க்கம் மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Use cyclic order and the unit normal.",
        "ta": "சுழற்சி வரிசையையும் அலகு செங்குத்து வெக்டரையும் பயன்படுத்துக.",
        "math": [
          "[\\mathbf a,\\mathbf b,\\mathbf c]=(\\mathbf a\\times\\mathbf b)\\cdot\\mathbf c",
          "|[\\mathbf a,\\mathbf b,\\mathbf c]|=|\\mathbf a\\times\\mathbf b|"
        ]
      },
      {
        "m": 1,
        "en": "Use the given angle to find the cross-product magnitude.",
        "ta": "கொடுத்த கோணத்தைப் பயன்படுத்தி வெக்டர் பெருக்கலின் எண்ணளவைக் காண்க.",
        "math": [
          "|\\mathbf a\\times\\mathbf b|=|\\mathbf a||\\mathbf b|\\sin\\dfrac\\pi6",
          "=\\dfrac12|\\mathbf a||\\mathbf b|"
        ]
      },
      {
        "m": 1,
        "en": "Square both sides to prove the required identity.",
        "ta": "இரு பக்கங்களையும் வர்க்கப்படுத்தி முற்றொருமையை நிறுவுக.",
        "math": [
          "[\\mathbf a,\\mathbf b,\\mathbf c]^2=\\dfrac14|\\mathbf a|^2|\\mathbf b|^2"
        ]
      }
    ]
  },
  "6.3-q1-i": {
    "diagram": null,
    "planEn": "Read the brackets first: (a×b)×c requires finding a×b before crossing with c. The inner result is a new vector, not a scalar. Use the determinant rule for both crosses.",
    "planTa": "அடைப்புக்குறிகளை முதலில் படிக்க. (a×b)×c-க்கு a×b-ஐ முதலில் காண வேண்டும். உள் முடிவு புதிய வெக்டர்; திசையிலி அல்ல. இரு பெருக்கல்களுக்கும் அணிக்கோவை விதியைப் பயன்படுத்துக.",
    "checkEn": "The resulting vector is perpendicular to both (1,8,5) and (3,2,1); dot products are zero.",
    "checkTa": "முடிவு (1,8,5), (3,2,1) இரண்டிற்கும் செங்குத்து; திசையிலிப் பெருக்கல்கள் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Evaluate a×b.",
        "ta": "a×b-ஐக் காண்க.",
        "math": [
          "\\mathbf a\\times\\mathbf b=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\1&-2&3\\\\2&1&-2\\end{vmatrix}",
          "=(4-3,6+2,1+4)=(1,8,5)"
        ]
      },
      {
        "m": 1,
        "en": "Cross that result with c, in that order.",
        "ta": "அம்முடிவை c உடன் அதே வரிசையில் வெக்டர் பெருக்கல் செய்க.",
        "math": [
          "(1,8,5)\\times(3,2,1)",
          "=(8-10,15-1,2-24)",
          "=(-2,14,-22)"
        ]
      }
    ]
  },
  "6.3-q1-ii": {
    "diagram": null,
    "planEn": "Here the brackets enclose b×c, so compute those two first. Place their result on the right of the outer cross product. Cross products are not associative: changing brackets can change the answer.",
    "planTa": "இங்கு b×c அடைப்புக்குறிக்குள் உள்ளது; அவற்றை முதலில் பெருக்குக. அதன் முடிவை வெளிப் பெருக்கலின் வலப்பக்கம் வைக்க. வெக்டர் பெருக்கல் சேர்ப்புப் பண்புடையதல்ல; அடைப்புக்குறி மாறினால் விடை மாறலாம்.",
    "checkEn": "Compare with part (i): (22,14,2) differs from (−2,14,−22), demonstrating the importance of brackets.",
    "checkTa": "(i)-உடன் ஒப்பிடுக: (22,14,2), (−2,14,−22) வேறுபடுகின்றன; அடைப்புக்குறிகள் முக்கியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Evaluate b×c first.",
        "ta": "முதலில் b×c-ஐக் காண்க.",
        "math": [
          "\\mathbf b\\times\\mathbf c=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\2&1&-2\\\\3&2&1\\end{vmatrix}",
          "=(5,-8,1)"
        ]
      },
      {
        "m": 1,
        "en": "Cross a with this result.",
        "ta": "a-வை இந்த முடிவுடன் வெக்டர் பெருக்கல் செய்க.",
        "math": [
          "(1,-2,3)\\times(5,-8,1)",
          "=(-2+24,15-1,-8+10)",
          "=(22,14,2)"
        ]
      }
    ]
  },
  "6.3-q2": {
    "diagram": null,
    "planEn": "The vector triple product expansion changes a nested cross product into ordinary dot products and vector multiples. Apply it once using each coordinate unit vector. Their three projections together make the original vector.",
    "planTa": "வெக்டர் முப்பெருக்கல் விரிவாக்கம் அடுக்கப்பட்ட வெக்டர் பெருக்கலை திசையிலிப் பெருக்கல்களாகவும் வெக்டர் மடங்குகளாகவும் மாற்றும். ஒவ்வொரு ஆய அலகு வெக்டருக்கும் பயன்படுத்துக. மூன்று வீழல்களின் கூட்டுத்தொகை மூல வெக்டர்.",
    "checkEn": "For a=(1,2,3), the three terms are (0,2,3), (1,0,3), (1,2,0); their sum is (2,4,6)=2a.",
    "checkTa": "a=(1,2,3) எனில் மூன்று உறுப்புகள் (0,2,3),(1,0,3),(1,2,0); கூட்டுத்தொகை (2,4,6)=2a.",
    "steps": [
      {
        "m": 1,
        "en": "Use the triple product expansion with a coordinate unit vector e.",
        "ta": "ஆய அலகு வெக்டர் e-க்கு முப்பெருக்கல் விரிவாக்கத்தைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf e\\times(\\mathbf a\\times\\mathbf e)",
          "=(\\mathbf e\\cdot\\mathbf e)\\mathbf a-(\\mathbf e\\cdot\\mathbf a)\\mathbf e",
          "=\\mathbf a-(\\mathbf a\\cdot\\mathbf e)\\mathbf e"
        ]
      },
      {
        "m": 2,
        "en": "Write the three terms for i, j and k.",
        "ta": "i,j,k-க்கான மூன்று உறுப்புகளை எழுதுக.",
        "math": [
          "\\hat i\\times(\\mathbf a\\times\\hat i)=\\mathbf a-a_x\\hat i",
          "\\hat j\\times(\\mathbf a\\times\\hat j)=\\mathbf a-a_y\\hat j",
          "\\hat k\\times(\\mathbf a\\times\\hat k)=\\mathbf a-a_z\\hat k"
        ]
      },
      {
        "m": 1,
        "en": "Add the three expressions.",
        "ta": "மூன்று கோவைகளையும் கூட்டுக.",
        "math": [
          "3\\mathbf a-(a_x\\hat i+a_y\\hat j+a_z\\hat k)"
        ]
      },
      {
        "m": 1,
        "en": "The expression in brackets is a itself.",
        "ta": "அடைப்பிலுள்ள கோவை a-வே ஆகும்.",
        "math": [
          "3\\mathbf a-\\mathbf a=2\\mathbf a"
        ]
      }
    ]
  },
  "6.3-q3": {
    "diagram": null,
    "planEn": "A scalar triple product is the determinant of three vector rows. If one row is a linear combination of the others, the determinant is zero. Notice the difference vectors form a closed triangle when placed head to tail. In the determinant approach, the coefficient rows show how the new vectors are assembled from a,b,c. Each column sums to zero, so the determinant vanishes.",
    "planTa": "திசையிலி முப்பெருக்கல் மூன்று வெக்டர் நிரைகளின் அணிக்கோவை. ஒரு நிரை மற்றவற்றின் நேரியல் சேர்ப்பு எனில் அணிக்கோவை பூச்சியம். வித்தியாச வெக்டர்களைத் தலை-வால் முறையில் வைத்தால் மூடிய முக்கோணம் உருவாகும். அணிக்கோவை முறையில் புதிய வெக்டர்கள் a,b,c-லிருந்து அமைவதை கெழு நிரைகள் காட்டுகின்றன. ஒவ்வொரு நிரல் கூட்டுத்தொகையும் பூச்சியம்; எனவே அணிக்கோவை பூச்சியம்.",
    "checkEn": "The cancellation holds for any vectors a,b,c, not just particular coordinates.",
    "checkTa": "இந்த நீக்கம் எந்த a,b,c வெக்டர்களுக்கும் பொருந்தும்; குறிப்பிட்ட ஆயங்களுக்கு மட்டும் அல்ல.",
    "steps": [
      {
        "m": 2,
        "en": "Use the determinant property for linear combinations of three vectors.",
        "ta": "மூன்று வெக்டர்களின் நேரியல் சேர்ப்பிற்கான அணிக்கோவைப் பண்பைப் பயன்படுத்துக.",
        "math": [
          "\\begin{aligned}&[\\mathbf a-\\mathbf b,\\mathbf b-\\mathbf c,\\mathbf c-\\mathbf a]\\\\&=\\begin{vmatrix}1&-1&0\\\\0&1&-1\\\\-1&0&1\\end{vmatrix}[\\mathbf a,\\mathbf b,\\mathbf c]\\end{aligned}",
          "\\begin{vmatrix}1&-1&0\\\\0&1&-1\\\\-1&0&1\\end{vmatrix}=1-1=0"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the determinant value; hence the identity holds.",
        "ta": "அணிக்கோவை மதிப்பைப் பிரதியிடுக; முற்றொருமை நிறுவப்பட்டது.",
        "math": [
          "[\\mathbf a-\\mathbf b,\\mathbf b-\\mathbf c,\\mathbf c-\\mathbf a]=0"
        ]
      }
    ],
    "key": {
      "session": "March 2024",
      "question": "33",
      "page": 4,
      "url": "https://padasalai.info/wp-content/uploads/2024/04/12th-Maths-Public-Exam-March-2024-Official-Answer-key-English-Medium-PDF-Download.pdf#page=4"
    }
  },
  "6.3-q4-i": {
    "diagram": null,
    "planEn": "Verification means evaluate the two sides separately and show that all three components match. Use the cross product for the left, and the two scalar products to scale the vectors on the right.",
    "planTa": "சரிபார்த்தல் என்பது இரு பக்கங்களையும் தனித்தனியே கணக்கிட்டு மூன்று கூறுகளும் சமம் எனக் காட்டுவது. இடப்பக்கத்திற்கு வெக்டர் பெருக்கல்; வலப்பக்கத்தில் இரு திசையிலிப் பெருக்கல்கள் வெக்டர்களின் மடங்குகளாகும்.",
    "checkEn": "Both sides equal (−19,−34,−29). Equality in all three coordinates is required, not just equal lengths.",
    "checkTa": "இரு பக்கங்களும் (−19,−34,−29). நீளம் மட்டும் சமமாக இல்லாமல் மூன்று ஆயங்களும் சமமாக வேண்டும்.",
    "steps": [
      {
        "m": 1,
        "en": "Calculate the left-hand side.",
        "ta": "இடப்பக்கத்தைக் கணக்கிடுக.",
        "math": [
          "\\mathbf a\\times\\mathbf b=(11,-7,1)",
          "(11,-7,1)\\times(-1,-2,3)",
          "=(-19,-34,-29)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the scalar products for the right-hand side.",
        "ta": "வலப்பக்கத்திற்கான திசையிலிப் பெருக்கல்களைக் காண்க.",
        "math": [
          "\\mathbf a\\cdot\\mathbf c=-2-6-3=-11",
          "\\mathbf b\\cdot\\mathbf c=-3-10+6=-7"
        ]
      },
      {
        "m": 1,
        "en": "Substitute and compare the two vectors.",
        "ta": "பிரதியிட்டு இரு வெக்டர்களையும் ஒப்பிடுக.",
        "math": [
          "-11(3,5,2)+7(2,3,-1)",
          "=(-19,-34,-29)"
        ]
      }
    ]
  },
  "6.3-q4-ii": {
    "diagram": null,
    "planEn": "The outer cross product is now a×(b×c). To verify, compute b×c first and cross a with the result. In the expansion the scalar a·b multiplies c with a minus sign.",
    "planTa": "இப்போது வெளி வெக்டர் பெருக்கல் a×(b×c). சரிபார்க்க b×c-ஐ முதலில் கண்டு a-வை அம்முடிவுடன் பெருக்குக. விரிவாக்கத்தில் a·b, c-ஐ எதிர்க்குறியுடன் பெருக்குகிறது.",
    "checkEn": "Both computations give (−14,−17,−79). Compare with part (i) to see how the different brackets affect the result.",
    "checkTa": "இரு கணக்கீடுகளும் (−14,−17,−79). அடைப்புக்குறியின் விளைவைக் காண (i)-உடன் ஒப்பிடுக.",
    "steps": [
      {
        "m": 1,
        "en": "Calculate the left side in bracket order.",
        "ta": "அடைப்புக்குறி வரிசையில் இடப்பக்கத்தைக் கணக்கிடுக.",
        "math": [
          "\\mathbf b\\times\\mathbf c=(19,-11,-1)",
          "(2,3,-1)\\times(19,-11,-1)",
          "=(-14,-17,-79)"
        ]
      },
      {
        "m": 1,
        "en": "Find both scalar products.",
        "ta": "இரு திசையிலிப் பெருக்கல்களைக் காண்க.",
        "math": [
          "\\mathbf a\\cdot\\mathbf c=-11",
          "\\mathbf a\\cdot\\mathbf b=6+15-2=19"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the right side; it matches the left.",
        "ta": "வலப்பக்கத்தைக் கணக்கிடுக; அது இடப்பக்கத்துடன் சமம்.",
        "math": [
          "-11(3,5,2)-19(-1,-2,3)",
          "=(-14,-17,-79)"
        ]
      }
    ]
  },
  "6.3-q5": {
    "diagram": null,
    "planEn": "The parentheses tell us to find two cross products. The outer dot product produces a scalar, not a vector. Each coordinate product carries its own sign, and a negative scalar is allowed.",
    "planTa": "அடைப்புக்குறிகள் இரு வெக்டர் பெருக்கல்களைக் காணச் சொல்கின்றன. வெளித் திசையிலிப் பெருக்கலால் எண்ணே கிடைக்கும்; வெக்டர் அல்ல. ஒவ்வொரு கூறுப் பெருக்கலுக்கும் குறி உண்டு; எதிர்ம எண்ணும் வரலாம்.",
    "checkEn": "Lagrange's identity gives the same scalar: |a|²(b·c)−(a·b)(a·c)=14(−3)−8(4)=−74.",
    "checkTa": "லாக்ராஞ்சியின் முற்றொருமையும் அதே மதிப்பைத் தரும்: |a|²(b·c)−(a·b)(a·c)=14(−3)−8(4)=−74.",
    "steps": [
      {
        "m": 1,
        "en": "Compute a×b.",
        "ta": "a×b-ஐக் காண்க.",
        "math": [
          "\\mathbf a\\times\\mathbf b=(-12+2,1+8,4+3)",
          "=(-10,9,7)"
        ]
      },
      {
        "m": 1,
        "en": "Compute a×c.",
        "ta": "a×c-ஐக் காண்க.",
        "math": [
          "\\mathbf a\\times\\mathbf c=(3+1,-1-2,2-3)",
          "=(4,-3,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Multiply corresponding components and add.",
        "ta": "ஒத்த கூறுகளைப் பெருக்கிக் கூட்டுக.",
        "math": [
          "(-10)(4)+9(-3)+7(-1)=-74"
        ]
      }
    ]
  },
  "6.3-q6": {
    "diagram": "normals",
    "planEn": "Both pairs of vectors lie in the same plane. A nonzero cross product points perpendicular to the plane, so both cross products must point along the same normal line. A cross product of parallel or antiparallel vectors is zero.",
    "planTa": "இரு சோடி வெக்டர்களும் ஒரே தளத்தில் உள்ளன. பூச்சியமற்ற வெக்டர் பெருக்கல் தளத்திற்குச் செங்குத்தாக அமையும். எனவே இரு வெக்டர் பெருக்கல்களும் ஒரே செங்குத்துக் கோட்டில் அமையும். இணை அல்லது எதிர் இணை வெக்டர்களின் பெருக்கல் பூச்சியம்.",
    "checkEn": "If either inner cross product is already zero, the outer cross product is zero too. The proof covers that case.",
    "checkTa": "உள் வெக்டர் பெருக்கல்களில் ஒன்று ஏற்கனவே பூச்சியம் எனில் வெளிப் பெருக்கலும் பூச்சியம். அந்த நிலையையும் நிரூபணம் உள்ளடக்குகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Choose a unit normal n to the plane.",
        "ta": "தளத்திற்கு அலகு செங்குத்து வெக்டர் n-ஐ எடுக்க.",
        "math": [
          "\\mathbf a\\times\\mathbf b=\\lambda\\mathbf n",
          "\\mathbf c\\times\\mathbf d=\\mu\\mathbf n"
        ]
      },
      {
        "m": 1,
        "en": "Cross these multiples of the same vector.",
        "ta": "ஒரே வெக்டரின் இம்மடங்குகளை வெக்டர் பெருக்கல் செய்க.",
        "math": [
          "(\\mathbf a\\times\\mathbf b)\\times(\\mathbf c\\times\\mathbf d)",
          "=\\lambda\\mu(\\mathbf n\\times\\mathbf n)"
        ]
      },
      {
        "m": 1,
        "en": "The cross product of a vector with itself is zero.",
        "ta": "ஒரு வெக்டரின் தன்னுடனான வெக்டர் பெருக்கல் பூச்சியம்.",
        "math": [
          "=\\mathbf0"
        ]
      }
    ]
  },
  "6.3-q7": {
    "diagram": null,
    "planEn": "The right side asks for coefficients of a linear combination. The triple product identity already expresses the result as multiples of b and c. Since the three given vectors are independent, these coefficients are unique.",
    "planTa": "வலப்பக்கம் நேரியல் சேர்ப்பின் கெழுக்களைக் கேட்கிறது. முப்பெருக்கல் முற்றொருமை முடிவை b,c-ன் மடங்குகளாகத் தருகிறது. மூன்று வெக்டர்களும் நேரியல் சார்பற்றவை என்பதால் கெழுக்கள் தனித்தவை.",
    "checkEn": "The determinant of the three component rows is 20, so coefficient comparison is justified.",
    "checkTa": "மூன்று கூறு நிரைகளின் அணிக்கோவை 20; எனவே கெழுக்களை ஒப்பிடுவது செல்லும்.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the vector triple product formula.",
        "ta": "வெக்டர் முப்பெருக்கல் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf a\\times(\\mathbf b\\times\\mathbf c)",
          "=(\\mathbf a\\cdot\\mathbf c)\\mathbf b-(\\mathbf a\\cdot\\mathbf b)\\mathbf c"
        ]
      },
      {
        "m": 1,
        "en": "Calculate both dot products.",
        "ta": "இரு திசையிலிப் பெருக்கல்களைக் காண்க.",
        "math": [
          "\\mathbf a\\cdot\\mathbf c=3+4+3=10",
          "\\mathbf a\\cdot\\mathbf b=2-2+3=3"
        ]
      },
      {
        "m": 1,
        "en": "Compare independent vector coefficients.",
        "ta": "சார்பற்ற வெக்டர்களின் கெழுக்களை ஒப்பிடுக.",
        "math": [
          "0\\mathbf a+10\\mathbf b-3\\mathbf c",
          "l=0,\\quad m=10,\\quad n=-3"
        ]
      }
    ]
  },
  "6.3-q8": {
    "diagram": null,
    "planEn": "The triple product expansion produces coefficients of b and c. The two directions are nonparallel, so if a linear combination of them is zero each coefficient must be zero. The dot product of unit vectors equals the cosine of their included angle.",
    "planTa": "முப்பெருக்கல் விரிவாக்கம் b,c-ன் கெழுக்களைத் தருகிறது. அவை இணை அல்லாததால் அவற்றின் நேரியல் சேர்ப்பு பூச்சியம் எனில் ஒவ்வொரு கெழுவும் பூச்சியம். அலகு வெக்டர்களின் திசையிலிப் பெருக்கல் அவற்றுக்கிடைப்பட்ட கோணத்தின் கொசைன்.",
    "checkEn": "An included angle lies between 0 and π. In that interval cosine equals 1/2 only at π/3 (60°).",
    "checkTa": "இடைப்பட்ட கோணம் 0 முதல் π வரை இருக்கும். இந்த இடைவெளியில் π/3 (60°)-இல் மட்டுமே கொசைன் 1/2.",
    "steps": [
      {
        "m": 1,
        "en": "Expand the given vector triple product.",
        "ta": "கொடுத்த வெக்டர் முப்பெருக்கலை விரிக்க.",
        "math": [
          "\\begin{aligned}\\hat a\\times(\\hat b\\times\\hat c)&=(\\hat a\\cdot\\hat c)\\hat b\\\\&\\quad-(\\hat a\\cdot\\hat b)\\hat c\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the given right-hand side; use independence of b and c.",
        "ta": "கொடுத்த வலப்பக்கத்தைக் கழிக்க; b,c-ன் சார்பற்ற தன்மையைப் பயன்படுத்துக.",
        "math": [
          "\\begin{aligned}&(\\hat a\\cdot\\hat c-\\dfrac12)\\hat b\\\\&\\quad-(\\hat a\\cdot\\hat b)\\hat c=\\mathbf0\\end{aligned}",
          "\\hat a\\cdot\\hat c=\\dfrac12,\\quad\\hat a\\cdot\\hat b=0"
        ]
      },
      {
        "m": 1,
        "en": "Both vectors are unit vectors, so solve for their included angle.",
        "ta": "இரண்டும் அலகு வெக்டர்கள்; இடைப்பட்ட கோணத்தைத் தீர்க்க.",
        "math": [
          "\\cos\\theta=\\dfrac12",
          "\\theta=\\dfrac\\pi3=60^\\circ"
        ]
      }
    ]
  }
};

function socratesCh6Diagram(kind){
  if(!kind)return null;
  const figure=el('figure','','vp-figure sc6-figure');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 320 220');svg.setAttribute('role','img');figure.append(svg);
  const ink='#3D4546',gold='#936324',jade='#166353',wine='#792D40';
  const node=(tag,attrs={},value='')=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(value)n.textContent=value;svg.append(n);return n;};
  const line=(a,b,color=ink,dash=false,width=1.8)=>node('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:color,'stroke-width':width,...(dash?{'stroke-dasharray':'5 4'}:{})});
  const poly=(ps,color=ink,fill='none')=>node('polygon',{points:ps.map(p=>p.join(',')).join(' '),stroke:color,'stroke-width':1.7,fill});
  const text=(p,s,color=ink)=>node('text',{x:p[0],y:p[1],fill:color,'font-size':15,'font-weight':650,'text-anchor':'middle'},s);
  const point=(p,name,offset=[0,-10])=>{node('circle',{cx:p[0],cy:p[1],r:2.7,fill:ink});if(name)text([p[0]+offset[0],p[1]+offset[1]],name);};
  const vector=(a,b,c=gold)=>{line(a,b,c,false,2.6);const d=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/d,(b[1]-a[1])/d];poly([b,[b[0]-10*u[0]+4*u[1],b[1]-10*u[1]-4*u[0]],[b[0]-10*u[0]-4*u[1],b[1]-10*u[1]+4*u[0]]],c,c);};
  const right=(p)=>node('path',{d:`M ${p[0]-9} ${p[1]} v -9 h 9`,stroke:jade,'stroke-width':1.5,fill:'none'});
  let capEn='',capTa='';
  if(kind==='chord'){
    const O=[160,100],A=[88,154],B=[232,154],M=[160,154];
    node('circle',{cx:160,cy:100,r:90,stroke:ink,fill:'none','stroke-width':1.6});
    vector(O,A,gold);vector(O,B,gold);line(A,B,ink);line(O,M,jade,true,2.2);right(M);
    point(O,'O',[0,-11]);point(A,'A',[-13,15]);point(B,'B',[13,15]);point(M,'M',[0,19]);
    capEn='Equal radii OA and OB; M is the midpoint of the non-diameter chord AB.';
    capTa='OA, OB சம ஆரங்கள்; M விட்டமல்லாத நாண் AB-ன் நடுப்புள்ளி.';
  }else if(kind==='isosceles'){
    const A=[160,30],B=[55,172],C=[265,172],M=[160,172];poly([A,B,C]);vector(A,B,gold);vector(A,C,gold);line(A,M,jade,true,2.1);right(M);
    point(A,'A',[0,-10]);point(B,'B',[-12,17]);point(C,'C',[12,17]);point(M,'M',[0,20]);line([99,94],[110,103],ink);line([210,103],[221,94],ink);
    capEn='AB = AC; M is the midpoint of BC.';capTa='AB = AC; M என்பது BC-ன் நடுப்புள்ளி.';
  }else if(kind==='semicircle'){
    const A=[65,137],B=[255,137],O=[160,137],P=[160,42];node('path',{d:'M 65 137 A 95 95 0 0 1 255 137',stroke:ink,fill:'none','stroke-width':1.8});line(A,B);line(O,P,jade,true);vector(P,A,gold);vector(P,B,gold);
    node('path',{d:'M 151 51 L 160 60 L 169 51',stroke:jade,fill:'none','stroke-width':1.5});point(A,'A',[-11,20]);point(B,'B',[11,20]);point(O,'O',[0,20]);point(P,'P',[0,-11]);
    capEn='AB is a diameter and P lies on the semicircle.';capTa='AB விட்டம்; P அரைவட்டத்தில் உள்ளது.';
  }else if(kind==='rhombus'){
    const A=[40,110],B=[160,35],C=[280,110],D=[160,185],M=[160,110];poly([A,B,C,D]);vector(A,B,gold);vector(A,D,gold);line(A,C,jade);line(B,D,wine);right(M);
    for(const [p,n,o] of [[A,'A',[-13,0]],[B,'B',[0,-11]],[C,'C',[13,0]],[D,'D',[0,20]],[M,'M',[13,18]]])point(p,n,o);
    capEn='The diagonals AC and BD meet at the common midpoint M.';capTa='மூலைவிட்டங்கள் AC, BD பொது நடுப்புள்ளி M-இல் சந்திக்கின்றன.';
  }else if(kind==='quadrilateral'){
    const A=[40,171],B=[95,39],C=[247,55],D=[280,176];poly([A,B,C],gold,'#EFE4CE');poly([A,C,D],jade,'#E4F0E9');line(A,C,gold,false,2.4);line(B,D,wine,false,2.4);
    for(const [p,n,o] of [[A,'A',[-12,16]],[B,'B',[0,-11]],[C,'C',[9,-12]],[D,'D',[10,18]]])point(p,n,o);
    capEn='AC divides the illustrated convex quadrilateral into two triangles. BD is the other diagonal.';capTa='AC காட்டப்பட்ட குவிவான நாற்கரத்தை இரு முக்கோணங்களாகப் பிரிக்கிறது. BD மற்ற மூலைவிட்டம்.';
  }else if(kind==='parallel'){
    const O=[40,166],B=[190,166],V=[82,55],W=[140,55],D=[232,55],E=[290,55];line([25,55],[305,55],ink,true);line([25,166],[305,166],ink,true);poly([O,B,D,V],gold,'#F5ECDC');poly([O,B,E,W],jade,'none');vector(O,B,ink);vector(O,V,gold);vector(O,W,jade);
    point(O,'O',[-9,18]);point(B,'B',[0,18]);point(V,'V',[0,-12]);point(W,'W',[0,-12]);text([114,184],'u');text([51,107],'v',gold);text([103,116],'w',jade);
    capEn='Both parallelograms have the same base and the same perpendicular height.';capTa='இரு இணைகரங்களுக்கும் ஒரே அடிப்பக்கமும் ஒரே செங்குத்து உயரமும் உள்ளன.';
  }else if(kind==='centroid'){
    const A=[40,175],B=[280,175],C=[145,35],G=[155,128.333];poly([A,B,G],gold,'#F2E8D6');poly([B,C,G],jade,'#E5F1E9');poly([C,A,G],wine,'#F4E8E8');point(A,'A',[-11,19]);point(B,'B',[11,19]);point(C,'C',[0,-12]);point(G,'G',[0,-11]);capEn='G is the centroid; the three shaded triangles fill ABC.';capTa='G நடுக்கோட்டு மையம்; மூன்று நிறமிட்ட முக்கோணங்களும் ABC-யை நிரப்புகின்றன.';
  }else if(kind==='sinesum'){
    const O=[78,110],u=[180,110-102*Math.tan(Math.PI/4)],v=[218,110+140*Math.tan(Math.PI/6)];
    // Use equal-length projected rays: one at 45°, the other at -30°.
    const a=[78+115*Math.cos(Math.PI/4),110-115*Math.sin(Math.PI/4)],b=[78+115*Math.cos(Math.PI/6),110+115*Math.sin(Math.PI/6)];
    line([25,110],[300,110]);line([78,205],[78,12]);vector(O,a,gold);vector(O,b,jade);
    node('path',{d:'M 113 110 A 35 35 0 0 0 102.75 85.25',fill:'none',stroke:gold,'stroke-width':1.5});node('path',{d:'M 113 110 A 35 35 0 0 1 108.31 127.5',fill:'none',stroke:jade,'stroke-width':1.5});
    node('path',{d:'M 155.94 155 A 90 90 0 0 0 141.64 46.36',fill:'none',stroke:wine,'stroke-width':1.5});
    text([119,88],'α',gold);text([125,140],'β',jade);text([207,93],'α + β',wine);point(O,'O',[-13,17]);point(a,'u',[10,-10]);point(b,'v',[10,17]);text([305,105],'x');text([65,15],'y');
    capEn='Unit vectors at angles α and −β. The directed turn from v to u is α + β.';capTa='α, −β கோணங்களில் அலகு வெக்டர்கள். v-இலிருந்து u-விற்கான திசையுள்ள சுழற்சி α + β.';
  }else if(kind==='solid'){
    const O=[45,174],B=[180,174],C=[95,125],BC=[230,125],A=[79,78],AB=[214,78],AC=[129,29],ABC=[264,29];poly([O,B,BC,C],jade,'#E4F0E9');poly([A,AB,ABC,AC],ink,'#F3EFE7');for(const [p,q] of [[O,A],[B,AB],[C,AC],[BC,ABC]])line(p,q,ink,true);vector(O,A,gold);vector(O,B,jade);vector(O,C,wine);text([56,120],'a',gold);text([112,193],'b',jade);text([59,143],'c',wine);point(O,'O',[-10,18]);capEn='Schematic parallelepiped: a, b and c meet at O. The shaded face is the base spanned by b and c.';capTa='இணைகரத் திண்ம வரைபடம்: a,b,c ஆகியவை O-வில் சந்திக்கின்றன. நிறமிட்ட முகம் b,c உருவாக்கும் அடிப்பரப்பு.';
  }else if(kind==='normal'||kind==='normals'){
    poly([[38,155],[222,155],[282,93],[98,93]],ink,'#E4F0E9');
    const O=[155,132];vector(O,[240,128],gold);vector(O,[205,101],wine);vector(O,[155,30],jade);
    point(O,'O',[-12,17]);text([251,134],'a',gold);text([217,96],'b',wine);
    if(kind==='normals'){vector(O,[97,146],gold);vector(O,[112,102],wine);vector(O,[155,194],jade);text([83,152],'c',gold);text([103,97],'d',wine);text([175,34],'n',jade);text([182,194],'−n',jade);capEn='Both inner cross products lie on the same normal line; they are parallel, antiparallel or zero.';capTa='இரு உள் வெக்டர் பெருக்கல்களும் ஒரே செங்குத்துக் கோட்டில் அமையும்; இணை, எதிர் இணை அல்லது பூச்சியம்.';}else{text([172,32],'c',jade);capEn='The unit normal c is perpendicular to the plane spanned by a and b. Schematic, not to scale.';capTa='அலகு செங்குத்து வெக்டர் c, a,b அமைக்கும் தளத்திற்குச் செங்குத்து. அளவுகோலுக்கான படம் அல்ல.';}
  }else return null;
  svg.setAttribute('aria-label',T(capEn,capTa));figure.append(el('figcaption',T(capEn,capTa)));return figure;
}
function renderSocratesCh6(q,prompt){
  const item=window.SocratesCh6[q.id.replace(/^g12-ch6-ex/,'')];
  if(!item)return false;
  const wrap=el('div','','vp-pilot sc6-pilot'),toggle=el('div','','vp-toggle'),panel=el('section','','card quick vp-panel');
  toggle.setAttribute('role','group');toggle.setAttribute('aria-label',T('Solution mode','தீர்வு முறை'));panel.id='vp-solution';
  const total=item.steps.reduce((sum,s)=>sum+s.m,0);
  const controls=['exam','detailed'].map(mode=>{const b=el('button',mode==='exam'?T('Exam Mode','தேர்வு முறை'):T('Detailed Mode','விரிவான முறை'));b.type='button';b.dataset.mode=mode;b.setAttribute('aria-controls',panel.id);b.onclick=()=>{vectorProofMode=mode;show();};toggle.append(b);return b;});
  const originalFigure=()=>{const f=el('figure','','question-figure');const img=el('img');img.src=releaseAsset(q.figure.src);img.alt=q.figure.alt[lang];const cap=el('figcaption');cap.append(paragraph(q.figure.caption));f.append(img,cap);return f;};
  if(q.figure?.placement==='prompt')prompt.append(originalFigure());
  const para=(en,ta)=>paragraph({en,ta,math:[]});
  function stage(name,step,number,exam,figure){
    const block=el('section','','vp-stage');const head=el('div','','vp-stage-heading');const title=el('h3',number+'. '+name);head.append(title);
    if(exam){const mark=el('span',T(step.m+' '+(step.m===1?'mark':'marks'),step.m+' '+(step.m===1?'மதிப்பெண்':'மதிப்பெண்கள்')),'vp-mark');mark.dataset.marks=String(step.m);head.append(mark);}
    block.append(head);if(figure)block.append(figure);for(const tex of step.math)block.append(math(tex));panel.append(block);
  }
  function show(){
    controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===vectorProofMode)));
    panel.replaceChildren();panel.dataset.mode=vectorProofMode;panel.dataset.total=String(total);
    const exam=vectorProofMode==='exam';
    const heading=el('div','','vp-exam-heading');heading.append(el('h2',exam?T('Exam-ready solution','தேர்வுக்கான தீர்வு'):T('Understand the solution','தீர்வைப் புரிந்துகொள்க')));
    if(exam)heading.append(el('span',T((item.key||item.historical?'':'Suggested: ')+total+' marks',(item.key||item.historical?'':'பரிந்துரை: ')+total+' மதிப்பெண்கள்'),'vp-total'));
    panel.append(heading);
    if(!exam){
      const plan=el('section','','vp-stage');plan.append(el('h3',T('Understand and plan','புரிந்து திட்டமிடுக')),para(item.planEn,item.planTa));const fig=socratesCh6Diagram(item.diagram);if(fig)plan.append(fig);panel.append(plan);
      const carry=el('h3',T('Work through the solution','தீர்வைச் செயல்படுத்துக'));carry.className='sc6-work-heading';panel.append(carry);
    }
    item.steps.forEach((s,i)=>stage(s[lang]||s.en,s,i+1,exam,exam&&i===0&&q.exercise==='6.1'?socratesCh6Diagram(item.diagram):null));
    if(q.figure&&q.figure.placement!=='prompt'&&(!exam||q.figure.placement==='quick'))panel.append(originalFigure());
    if(!exam){
      const reason=el('section','','vp-stage');reason.append(el('h3',T('Why this works','இம்முறை ஏன் பொருந்தும்?')),...q.deep.map(paragraph));panel.append(reason);
      const check=el('section','','vp-stage');check.append(el('h3',T('Look back and verify','மீண்டும் பார்த்துச் சரிபார்க்க')),para(item.checkEn,item.checkTa));panel.append(check);
    }else{
      const note=el('aside','','vp-key-note');
      if(item.key){
        note.append(el('p',T('Published March 2024 marking scheme · Q33 · page 4. Equivalent rigorous solutions may receive full credit.','வெளியிடப்பட்ட மார்ச் 2024 மதிப்பீட்டு வழிகாட்டி · வினா 33 · பக்கம் 4. சமமான சரியான முறைகளுக்கும் முழு மதிப்பெண் வழங்கலாம்.')));
        const a=el('a',T('View published marking key','வெளியிடப்பட்ட விடைக்குறிப்பு'));a.href=item.key.url;a.target='_blank';a.rel='noopener noreferrer';note.append(a);
      }else if(item.historical){
        note.append(el('p',T(item.historical.session+' · '+item.historical.question+' · '+total+' marks in the exam. Step allocation is a suggested study guide, not a verified official key.','முந்தைய தேர்வில் '+total+' மதிப்பெண்கள். மேலுள்ள படிநிலை ஒதுக்கீடு பரிந்துரைக்கப்பட்ட கற்றல் வழிகாட்டி; சரிபார்க்கப்பட்ட அதிகாரப்பூர்வ விடைக்குறிப்பு அல்ல.')));
      }else{
        note.append(el('p',T('Suggested practice marks and step allocation, not an official marking scheme or prediction.','பரிந்துரைக்கப்பட்ட பயிற்சி மதிப்பெண்களும் படிநிலை ஒதுக்கீடும்; அதிகாரப்பூர்வ மதிப்பீட்டு வழிகாட்டியோ கணிப்போ அல்ல.')));
      }
      if(/-q(?:1|4)-(?:i|ii)$/.test(q.id)&&q.exercise==='6.3')note.append(el('p',T('Practice allocation for this subpart only; the combined printed question may have different total marks.','இந்த உட்பிரிவுக்கான பயிற்சி ஒதுக்கீடு மட்டும்; முழு அச்சு வினாவிற்கு வேறு மொத்த மதிப்பெண்கள் இருக்கலாம்.')));
      panel.append(note);
    }
    queueFormulaLayout();
  }
  wrap.append(toggle,panel);root.append(wrap,answerSection(q.answer));show();return true;
}
