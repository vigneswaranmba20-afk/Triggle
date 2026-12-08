window.SocratesGrade12 = {
  "g12-ch6-ex6.1-q1": {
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
  "g12-ch6-ex6.1-q2": {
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
  "g12-ch6-ex6.1-q3": {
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
  "g12-ch6-ex6.1-q4": {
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
  "g12-ch6-ex6.1-q5": {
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
  "g12-ch6-ex6.1-q6": {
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
  "g12-ch6-ex6.1-q7": {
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
  "g12-ch6-ex6.1-q8": {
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
  "g12-ch6-ex6.1-q10": {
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
  "g12-ch6-ex6.1-q11": {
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
  "g12-ch6-ex6.1-q12": {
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
  "g12-ch6-ex6.1-q13": {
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
  "g12-ch6-ex6.1-q14": {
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
  "g12-ch6-ex6.2-q1": {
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
  "g12-ch6-ex6.2-q2": {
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
  "g12-ch6-ex6.2-q3": {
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
  "g12-ch6-ex6.2-q4": {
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
  "g12-ch6-ex6.2-q5": {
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
  "g12-ch6-ex6.2-q6": {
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
  "g12-ch6-ex6.2-q7": {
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
  "g12-ch6-ex6.2-q8": {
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
  "g12-ch6-ex6.2-q9": {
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
  "g12-ch6-ex6.2-q10": {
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
  "g12-ch6-ex6.3-q1-i": {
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
  "g12-ch6-ex6.3-q1-ii": {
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
  "g12-ch6-ex6.3-q2": {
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
  "g12-ch6-ex6.3-q3": {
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
  "g12-ch6-ex6.3-q4-i": {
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
  "g12-ch6-ex6.3-q4-ii": {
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
  "g12-ch6-ex6.3-q5": {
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
  "g12-ch6-ex6.3-q6": {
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
  "g12-ch6-ex6.3-q7": {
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
  "g12-ch6-ex6.3-q8": {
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
  },
  "g12-ch6-ex6.4-q1": {
    "diagram": null,
    "planEn": "A straight line is determined by one fixed point and one nonzero direction. The position vector r represents any point on the line. Subtract the fixed position p from r to get the displacement. Its cross product with the given direction is zero exactly when the displacement is parallel to that direction. This removes the parameter and gives the non-parametric equation.",
    "planTa": "ஒரு நிலைப்புள்ளியும் பூச்சியமற்ற திசை வெக்டரும் ஒரு நேர்க்கோட்டை நிர்ணயிக்கின்றன. r என்பது கோட்டின் ஏதேனும் புள்ளியின் நிலை வெக்டர். அதிலிருந்து நிலைப்புள்ளியின் வெக்டர் p-ஐக் கழித்தால் இடப்பெயர்ச்சி கிடைக்கும். அது கொடுத்த திசைக்கு இணை எனில் அவற்றின் வெக்டர் பெருக்கல் பூச்சியம். இதனால் துணையலகற்ற சமன்பாடு கிடைக்கும்.",
    "checkEn": "At x=4, y=3, z=−7 all three ratios are zero. Increasing the parameter by one gives (6,−3,0), whose displacement from the fixed point is (2,−6,7).",
    "checkTa": "x=4, y=3, z=−7 எனில் மூன்று விகிதங்களும் பூச்சியம். துணையலகை ஒன்று அதிகரித்தால் (6,−3,0) கிடைக்கும்; அதன் இடப்பெயர்ச்சி (2,−6,7).",
    "steps": [
      {
        "m": 1,
        "en": "Identify the fixed position vector and direction vector.",
        "ta": "நிலை வெக்டரையும் திசை வெக்டரையும் எழுதுக.",
        "math": [
          "\\mathbf p=(4,3,-7)",
          "\\mathbf d=(2,-6,7)"
        ]
      },
      {
        "m": 1,
        "en": "Use the non-parametric vector equation.",
        "ta": "துணையலகற்ற வெக்டர் சமன்பாட்டைப் பயன்படுத்துக.",
        "math": [
          "(\\mathbf r-\\mathbf p)\\times\\mathbf d=\\mathbf0",
          "(\\mathbf r-(4,3,-7))\\times(2,-6,7)=\\mathbf0"
        ]
      },
      {
        "m": 1,
        "en": "Divide the coordinate differences by the respective direction components.",
        "ta": "ஆய வித்தியாசங்களை அந்தந்த திசைக் கூறுகளால் வகுக்க.",
        "math": [
          "\\dfrac{x-4}{2}=\\dfrac{y-3}{-6}=\\dfrac{z+7}{7}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.4-q2": {
    "diagram": null,
    "planEn": "Parallel lines share a direction, but need not pass through the same point. Set the three ratios of the original line equal to t, then isolate x, y and z. Notice that 8−z=6t means z=8−6t; the direction's third component is negative. Keep that direction and replace the point by (−2,3,4).",
    "planTa": "இணைகோடுகள் ஒரே திசையைக் கொண்டிருக்கும்; ஒரே புள்ளி வழியாகச் செல்ல வேண்டியதில்லை. கொடுத்த கோட்டின் மூன்று விகிதங்களையும் t-க்கு சமமாக்கி x,y,z-ஐ தனிமைப்படுத்துக. 8−z=6t என்பதால் z=8−6t; மூன்றாம் திசைக் கூறு எதிர்மம். அதே திசையை வைத்துக்கொண்டு (−2,3,4) என்ற புள்ளியைப் பயன்படுத்துக.",
    "checkEn": "With s=0 the new line passes through (−2,3,4). Its direction vector is identical to that of the given line. Reversing all three direction signs together also gives the same line.",
    "checkTa": "s=0 எனில் புதிய கோடு (−2,3,4) வழியாகச் செல்கிறது. அதன் திசை கொடுத்த கோட்டின் திசையே. மூன்று திசைக் குறிகளையும் ஒன்றாக மாற்றினாலும் அதே கோடு கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Set the given ratios equal to t and read the direction.",
        "ta": "கொடுத்த விகிதங்களை t-க்கு சமமாக்கித் திசையைக் காண்க.",
        "math": [
          "x=1-4t,\\quad y=-3+5t",
          "z=8-6t",
          "\\mathbf d=(-4,5,-6)"
        ]
      },
      {
        "m": 1,
        "en": "Use the new fixed point in the parametric equation.",
        "ta": "புதிய நிலைப்புள்ளியைக் கொண்டு துணையலகு சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf r=(-2,3,4)+s(-4,5,-6)"
        ]
      },
      {
        "m": 1,
        "en": "Eliminate the parameter to get Cartesian equations.",
        "ta": "துணையலகை நீக்கி கார்டீசியன் சமன்பாடுகளைப் பெறுக.",
        "math": [
          "\\dfrac{x+2}{-4}=\\dfrac{y-3}{5}=\\dfrac{z-4}{-6}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.4-q3": {
    "diagram": null,
    "planEn": "The line goes through two known points, so subtract the first from the second to find its direction. A point on the line has coordinates depending on one parameter t. On the xz plane the missing coordinate y is zero; on the yz plane the missing coordinate x is zero. Solve each condition separately, then put the resulting parameter into all three coordinates.",
    "planTa": "இரு புள்ளிகள் வழியாகக் கோடு செல்கிறது. இரண்டாம் புள்ளியிலிருந்து முதலாம் புள்ளியைக் கழித்துத் திசையைக் காண்க. கோட்டின் ஒரு புள்ளியின் ஆயங்கள் t என்ற ஒரே துணையலகைப் பொறுத்தவை. xz தளத்தில் y=0; yz தளத்தில் x=0. ஒவ்வொரு நிபந்தனையையும் தனித்தனியே தீர்த்து கிடைக்கும் துணையலகை மூன்று ஆயங்களிலும் பிரதியிடுக.",
    "checkEn": "The first intersection has y=0 and the second has x=0. Substituting their coordinates into (x−6)/2=(y−7)/(−3)=(z−4)/5 gives 7/3 and −3 respectively.",
    "checkTa": "முதல் சந்திப்பில் y=0; இரண்டாம் சந்திப்பில் x=0. அவற்றின் ஆயங்களை (x−6)/2=(y−7)/(−3)=(z−4)/5-ல் பிரதியிட்டால் முறையே 7/3, −3 கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Find the direction and write the line equation.",
        "ta": "திசையைக் கண்டு கோட்டின் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf d=(8-6,4-7,9-4)=(2,-3,5)",
          "x=6+2t,\\quad y=7-3t",
          "z=4+5t"
        ]
      },
      {
        "m": 1,
        "en": "For the xz plane, set y=0 and substitute.",
        "ta": "xz தளத்திற்கு y=0 என வைத்து பிரதியிடுக.",
        "math": [
          "7-3t=0\\Rightarrow t=\\dfrac73",
          "x=6+\\dfrac{14}{3}=\\dfrac{32}{3}",
          "z=4+\\dfrac{35}{3}=\\dfrac{47}{3}",
          "P=\\left(\\dfrac{32}{3},0,\\dfrac{47}{3}\\right)"
        ]
      },
      {
        "m": 1,
        "en": "For the yz plane, set x=0 and substitute.",
        "ta": "yz தளத்திற்கு x=0 என வைத்து பிரதியிடுக.",
        "math": [
          "6+2t=0\\Rightarrow t=-3",
          "y=7+9=16,\\quad z=4-15=-11",
          "Q=(0,16,-11)"
        ]
      }
    ],
    "historical": {
      "session": "March 2026",
      "question": "34",
      "marks": 3
    }
  },
  "g12-ch6-ex6.4-q4": {
    "diagram": null,
    "planEn": "Direction cosines are the cosines of the angles a line's chosen direction makes with the positive coordinate axes. First find the displacement vector from the first point to the second. Its length is the square root of the sum of squared components. Dividing every component by this length produces a unit vector; its components are the three direction cosines. Use the unscaled direction for the equations of the line.",
    "planTa": "திசைக்கொசைன்கள் என்பது கோட்டின் தேர்ந்த திசை நேர்ம ஆய அச்சுகளுடன் அமைக்கும் கோணங்களின் கொசைன்கள். முதற்புள்ளியிலிருந்து இரண்டாம் புள்ளிக்கான இடப்பெயர்ச்சியைக் காண்க. கூறுகளின் வர்க்கக் கூட்டுத்தொகையின் வர்க்கமூலம் அதன் நீளம். ஒவ்வொரு கூறையும் நீளத்தால் வகுத்தால் அலகு வெக்டர் கிடைக்கும்; அதன் மூன்று கூறுகளே திசைக்கொசைன்கள். கோட்டுச் சமன்பாட்டிற்கு தொடக்கத் திசை வெக்டரைப் பயன்படுத்துக.",
    "checkEn": "The squared direction cosines sum to (4+9+36)/49=1. The vector equation gives the two stated points at t=0 and t=1. The opposite direction has all three cosines negated.",
    "checkTa": "திசைக்கொசைன்களின் வர்க்கக் கூட்டுத்தொகை (4+9+36)/49=1. t=0, t=1 எனில் கொடுத்த இரு புள்ளிகளும் கிடைக்கும். எதிர்த்திசையில் மூன்று திசைக்கொசைன்களின் குறிகளும் மாறும்.",
    "steps": [
      {
        "m": 1,
        "en": "Subtract the first point from the second.",
        "ta": "இரண்டாம் புள்ளியிலிருந்து முதற்புள்ளியைக் கழிக்க.",
        "math": [
          "\\mathbf d=(7-5,9-6,13-7)=(2,3,6)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the magnitude.",
        "ta": "எண்ணளவைக் காண்க.",
        "math": [
          "|\\mathbf d|=\\sqrt{2^2+3^2+6^2}=7"
        ]
      },
      {
        "m": 1,
        "en": "Normalize to obtain direction cosines.",
        "ta": "அலகு வெக்டராக்கித் திசைக்கொசைன்களைக் காண்க.",
        "math": [
          "(l,m,n)=\\left(\\dfrac27,\\dfrac37,\\dfrac67\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Write the parametric vector equation.",
        "ta": "துணையலகு வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf r=(5,6,7)+t(2,3,6)"
        ]
      },
      {
        "m": 1,
        "en": "Write the equivalent Cartesian equations.",
        "ta": "சமமான கார்டீசியன் சமன்பாடுகளை எழுதுக.",
        "math": [
          "\\dfrac{x-5}{2}=\\dfrac{y-6}{3}=\\dfrac{z-7}{6}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.4-q5-i": {
    "diagram": null,
    "planEn": "Only the two direction vectors affect the angle between lines. A line can be traced in either direction, so we use the absolute dot product to obtain the smaller angle, from 0° to 90°. If one direction is the negative of the other, the lines are parallel. There is no strictly acute angle in that case. The suggested marks apply only to this subpart.",
    "planTa": "கோடுகளுக்கு இடையிலான கோணத்தை அவற்றின் திசை வெக்டர்கள் மட்டுமே நிர்ணயிக்கின்றன. ஒரு கோட்டில் இரு திசைகளிலும் செல்லலாம்; 0° முதல் 90° வரையிலான சிறிய கோணத்திற்கு திசையிலிப் பெருக்கலின் தனிமதிப்பைப் பயன்படுத்துக. ஒரு திசை மற்றொன்றின் எதிர்மம் எனில் கோடுகள் இணையானவை; இங்கு குறுங்கோணம் இல்லை. பரிந்துரைத்த மதிப்பெண்கள் இந்த உட்பிரிவிற்கு மட்டும்.",
    "checkEn": "The directions are opposite, not perpendicular. Their dot product is −9; their lengths are both 3. The absolute cosine is 1.",
    "checkTa": "திசைகள் எதிர்த்திசையானவை; செங்குத்தானவை அல்ல. திசையிலிப் பெருக்கல் −9; இரு நீளங்களும் 3. கொசைனின் தனிமதிப்பு 1.",
    "steps": [
      {
        "m": 1,
        "en": "Read the parameter coefficients as the directions.",
        "ta": "துணையலகுக் கெழுக்களிலிருந்து திசைகளைப் பெறுக.",
        "math": [
          "\\mathbf u=(1,2,-2)",
          "\\mathbf v=(-1,-2,2)=-\\mathbf u"
        ]
      },
      {
        "m": 1,
        "en": "Use the smaller angle between unoriented lines.",
        "ta": "கோடுகளுக்கு இடையிலான சிறிய கோணத்தைக் காண்க.",
        "math": [
          "\\cos\\theta=\\dfrac{|{-9}|}{3\\cdot3}=1",
          "\\theta=0^\\circ"
        ]
      }
    ]
  },
  "g12-ch6-ex6.4-q5-ii": {
    "diagram": null,
    "planEn": "The denominators of the first line's coordinate ratios are its direction components. The coefficients of t in the second line provide its direction. To calculate the smaller angle between the two lines, use the absolute dot product divided by both vector lengths. Position vectors do not affect this angle. The suggested marks apply only to this subpart.",
    "planTa": "முதலாம் கோட்டின் ஆய விகிதப் பகுதிகள் அதன் திசைக் கூறுகள். இரண்டாம் கோட்டின் t-ன் கெழுக்கள் அதன் திசையைக் கொடுக்கின்றன. சிறிய கோணத்திற்கு திசையிலிப் பெருக்கலின் தனிமதிப்பை இரு வெக்டர் நீளங்களின் பெருக்கலால் வகுக்க. நிலை வெக்டர்கள் கோணத்தை மாற்றாது. பரிந்துரைத்த மதிப்பெண்கள் இந்த உட்பிரிவிற்கு மட்டும்.",
    "checkEn": "The computed cosine √3/2 is between zero and one and corresponds to 30°. The result remains 30° if either direction is reversed.",
    "checkTa": "கிடைத்த கொசைன் √3/2 என்பது பூச்சியத்திற்கும் ஒன்றிற்கும் இடையில் உள்ளது; அது 30°-க்கு உரியது. ஒரு திசையை மாற்றினாலும் முடிவு 30°.",
    "steps": [
      {
        "m": 1,
        "en": "Identify the two direction vectors.",
        "ta": "இரு திசை வெக்டர்களைக் காண்க.",
        "math": [
          "\\mathbf u=(3,4,5)",
          "\\mathbf v=(2,1,1)"
        ]
      },
      {
        "m": 1,
        "en": "Find the dot product and both lengths.",
        "ta": "திசையிலிப் பெருக்கலையும் இரு நீளங்களையும் காண்க.",
        "math": [
          "\\mathbf u\\cdot\\mathbf v=6+4+5=15",
          "|\\mathbf u|=\\sqrt{50},\\quad|\\mathbf v|=\\sqrt6"
        ]
      },
      {
        "m": 1,
        "en": "Substitute into the angle formula.",
        "ta": "கோணச் சூத்திரத்தில் பிரதியிடுக.",
        "math": [
          "\\cos\\theta=\\dfrac{15}{\\sqrt{50}\\sqrt6}=\\dfrac{\\sqrt3}{2}",
          "\\theta=\\dfrac\\pi6=30^\\circ"
        ]
      }
    ]
  },
  "g12-ch6-ex6.4-q5-iii": {
    "diagram": null,
    "planEn": "The coefficients multiplying x, y and z are not the direction ratios themselves. If 2x=3y=−z=t, then x=t/2, y=t/3 and z=−t. Scale the resulting fractions by a common nonzero factor. Do the same for the other line, then test the dot product. The question says acute angle, but the actual angle is a right angle. The suggested marks apply only to this subpart.",
    "planTa": "x,y,z-ஐப் பெருக்கும் கெழுக்கள் நேரடியாகத் திசை விகிதங்கள் அல்ல. 2x=3y=−z=t எனில் x=t/2, y=t/3, z=−t. பின்னக் கூறுகளைப் பொதுவான பூச்சியமற்ற எண்ணால் பெருக்குக. மற்ற கோட்டிற்கும் அவ்வாறே செய்து திசையிலிப் பெருக்கலைக் காண்க. வினாவில் குறுங்கோணம் கேட்டாலும் உண்மையில் செங்கோணம் கிடைக்கும். பரிந்துரைத்த மதிப்பெண்கள் இந்த உட்பிரிவிற்கு மட்டும்.",
    "checkEn": "Both equations include the origin, and the nonzero directions have dot product zero. Thus the lines really intersect at a right angle.",
    "checkTa": "இரு கோடுகளும் ஆதி வழியாகச் செல்கின்றன. பூச்சியமற்ற திசைகளின் திசையிலிப் பெருக்கல் பூச்சியம்; எனவே அவை செங்கோணத்தில் சந்திக்கின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Read and scale the direction ratios from both equalities.",
        "ta": "இரு சமனிகளிலிருந்து திசை விகிதங்களைக் கண்டு அளவுமாற்றுக.",
        "math": [
          "\\mathbf u\\propto\\left(\\dfrac12,\\dfrac13,-1\\right)",
          "\\mathbf u=(3,2,-6)",
          "\\mathbf v\\propto\\left(\\dfrac16,-1,-\\dfrac14\\right)",
          "\\mathbf v=(2,-12,-3)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the dot product and conclude.",
        "ta": "திசையிலிப் பெருக்கலைக் கண்டு முடிவை எழுதுக.",
        "math": [
          "\\mathbf u\\cdot\\mathbf v=6-24+18=0",
          "\\theta=\\dfrac\\pi2=90^\\circ"
        ]
      }
    ]
  },
  "g12-ch6-ex6.4-q6": {
    "diagram": null,
    "planEn": "The middle letter in ∠ABC is B, the vertex. Both vectors must begin at B, so use BA and BC. Subtract the coordinates of B from A and from C. Their dot product equals the product of the lengths times the cosine of the included angle. A zero dot product of nonzero vectors proves a right angle.",
    "planTa": "∠ABC-ல் நடு எழுத்து B என்பது கோணத்தின் முனை. இரு வெக்டர்களும் B-இல் தொடங்க வேண்டும்; BA, BC பயன்படுத்துக. A மற்றும் C-ன் ஆயங்களிலிருந்து B-ன் ஆயங்களைக் கழிக்க. அவற்றின் திசையிலிப் பெருக்கல் நீளங்களின் பெருக்கல் × இடைப்பட்ட கோணத்தின் கொசைன். பூச்சியமற்ற வெக்டர்களின் திசையிலிப் பெருக்கல் பூச்சியம் எனில் செங்கோணம்.",
    "checkEn": "BA and BC each have length 3. Their dot product is zero, so cos θ=0 and θ=90°.",
    "checkTa": "BA, BC இரண்டின் நீளமும் 3. அவற்றின் திசையிலிப் பெருக்கல் பூச்சியம்; எனவே cos θ=0, θ=90°.",
    "steps": [
      {
        "m": 1,
        "en": "Form both vectors from vertex B.",
        "ta": "B என்ற முனையிலிருந்து இரு வெக்டர்களைக் காண்க.",
        "math": [
          "\\overrightarrow{BA}=(1,2,-2)",
          "\\overrightarrow{BC}=(-2,2,1)"
        ]
      },
      {
        "m": 1,
        "en": "Take the dot product and obtain the angle.",
        "ta": "திசையிலிப் பெருக்கலால் கோணத்தைக் காண்க.",
        "math": [
          "\\overrightarrow{BA}\\cdot\\overrightarrow{BC}=-2+4-2=0",
          "\\angle ABC=90^\\circ"
        ]
      }
    ]
  },
  "g12-ch6-ex6.4-q7": {
    "diagram": null,
    "planEn": "Two lines are parallel if their nonzero direction vectors are proportional. Subtract the endpoints of each line to get those directions. The same scalar multiplier must work for all three components. The y components are 3 and 1, so we know the multiplier without dividing by unknown components. Use the x and z components to solve the two unknowns.",
    "planTa": "பூச்சியமற்ற திசை வெக்டர்கள் விகிதத்தில் இருந்தால் இரு கோடுகளும் இணையானவை. ஒவ்வொரு கோட்டின் முனைப்புள்ளிகளின் ஆயங்களைக் கழித்துத் திசைகளைக் காண்க. மூன்று கூறுகளுக்கும் ஒரே மடங்கு பொருந்த வேண்டும். y கூறுகள் 3 மற்றும் 1 என்பதால் தெரியாத கூறுகளால் வகுக்காமல் மடங்கைக் காணலாம். x,z கூறுகளிலிருந்து இரு தெரியாத மதிப்புகளைக் காண்க.",
    "checkEn": "At a=18, b=2/3, the first direction is (15,3,−5) and the second is (5,1,−5/3); the first is exactly three times the second.",
    "checkTa": "a=18, b=2/3 எனில் முதல் திசை (15,3,−5), இரண்டாவது (5,1,−5/3); முதலாவது இரண்டாமதன் மூன்று மடங்கு.",
    "steps": [
      {
        "m": 1,
        "en": "Subtract endpoints to obtain direction vectors.",
        "ta": "முனைப்புள்ளிகளைக் கழித்துத் திசை வெக்டர்களைக் காண்க.",
        "math": [
          "\\mathbf u=(a-3,3,-5)",
          "\\mathbf v=(5,1,-b-1)"
        ]
      },
      {
        "m": 1,
        "en": "Use the second components to find the common factor.",
        "ta": "இரண்டாம் கூறுகளிலிருந்து பொது மடங்கைக் காண்க.",
        "math": [
          "\\mathbf u=k\\mathbf v,\\quad 3=k(1)",
          "k=3"
        ]
      },
      {
        "m": 1,
        "en": "Equate the first and third components and solve.",
        "ta": "முதல் மற்றும் மூன்றாம் கூறுகளைச் சமப்படுத்தித் தீர்க்க.",
        "math": [
          "a-3=3(5)\\Rightarrow a=18",
          "-5=3(-b-1)\\Rightarrow b=\\dfrac23"
        ]
      }
    ]
  },
  "g12-ch6-ex6.4-q8": {
    "diagram": null,
    "planEn": "Set the ratios in each line to a separate parameter. The first equation gives y=2−5t and z=1+t. The second gives y=2ms−1/2 and z=1+3s. For perpendicular directions, the dot product must be zero. In three dimensions, perpendicular directions alone do not guarantee that two lines intersect: they may be skew. We retain this mathematical distinction.",
    "planTa": "ஒவ்வொரு கோட்டின் விகிதங்களையும் தனித்துணையலகிற்குச் சமமாக்குக. முதலில் y=2−5t, z=1+t கிடைக்கும். இரண்டாவதில் y=2ms−1/2, z=1+3s. திசைகள் செங்குத்து எனில் திசையிலிப் பெருக்கல் பூச்சியம். முப்பரிமாண வெளியில் திசைகள் செங்குத்தாக இருந்தாலும் கோடுகள் சந்திக்காமல் இருக்கலாம்; அவை ஒரு தளம் அமையாத கோடுகளாக இருக்கலாம்.",
    "checkEn": "At m=1 the x and z coordinates agree only at t=−3/4 and s=−1/4. The y coordinates are 23/4 and −1, so the lines do not meet. The expected direction-orthogonality answer is m=1; intersecting perpendicular lines are impossible here.",
    "checkTa": "m=1 எனில் x,z ஆயங்கள் t=−3/4, s=−1/4-இல் மட்டுமே சமம். y ஆயங்கள் 23/4, −1 என்பதால் கோடுகள் சந்திக்காது. திசைகளின் செங்குத்து நிபந்தனைக்கான விடை m=1; சந்தித்துச் செங்குத்தாகும் கோடுகள் இங்கு இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Convert both ratios to parametric coordinates.",
        "ta": "இரு விகிதங்களையும் துணையலகு ஆயங்களாக மாற்றுக.",
        "math": [
          "x=5+(5m+2)t,\\quad y=2-5t",
          "z=1+t",
          "x=s,\\quad y=2ms-\\dfrac12",
          "z=1+3s"
        ]
      },
      {
        "m": 1,
        "en": "Read directions and set their dot product equal to zero.",
        "ta": "திசைகளைக் கண்டு திசையிலிப் பெருக்கலை பூச்சியமாக்குக.",
        "math": [
          "\\mathbf u=(5m+2,-5,1)",
          "\\mathbf v=(1,2m,3)",
          "\\mathbf u\\cdot\\mathbf v=5m+2-10m+3"
        ]
      },
      {
        "m": 1,
        "en": "Solve for orthogonal directions.",
        "ta": "செங்குத்துத் திசைகளுக்குத் தீர்க்க.",
        "math": [
          "5-5m=0\\Rightarrow m=1"
        ]
      }
    ]
  },
  "g12-ch6-ex6.4-q9": {
    "diagram": null,
    "planEn": "Collinear points lie on one straight line. Choose A as the common starting point and calculate AB and AC by subtracting coordinates. If one nonzero vector is a scalar multiple of the other, both point along the same line, even if their directions are opposite. The sign of the multiplier tells us on which side of A the points lie.",
    "planTa": "ஒரு கோட்டமைப் புள்ளிகள் ஒரே நேர்க்கோட்டில் அமையும். A-வை பொதுத் தொடக்கப்புள்ளியாகக் கொண்டு ஆயங்களைக் கழித்து AB, AC வெக்டர்களைக் காண்க. ஒரு பூச்சியமற்ற வெக்டர் மற்றொன்றின் மடங்கு எனில் எதிர்த்திசையாக இருந்தாலும் இரண்டும் ஒரே கோட்டில் அமையும். மடங்கின் குறி A-வின் எந்தப் பக்கத்தில் புள்ளி உள்ளது என்பதைக் காட்டுகிறது.",
    "checkEn": "AC=−2AB means C lies on the opposite side of A from B and is twice as far away. All three coordinate ratios give the same factor −2.",
    "checkTa": "AC=−2AB என்பதால் C, B-க்கு எதிர்ப்பக்கத்தில் A-இலிருந்து இரு மடங்கு தொலைவில் உள்ளது. மூன்று ஆய விகிதங்களும் ஒரே மடங்கு −2-ஐத் தருகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Find AB by subtracting the coordinates of A from B.",
        "ta": "B-ன் ஆயங்களிலிருந்து A-ன் ஆயங்களைக் கழித்து AB-ஐக் காண்க.",
        "math": [
          "\\overrightarrow{AB}=(-1-2,4-3,5-4)",
          "\\overrightarrow{AB}=(-3,1,1)"
        ]
      },
      {
        "m": 1,
        "en": "Find AC using the same starting point.",
        "ta": "அதே தொடக்கப்புள்ளியிலிருந்து AC-ஐக் காண்க.",
        "math": [
          "\\overrightarrow{AC}=(8-2,1-3,2-4)",
          "\\overrightarrow{AC}=(6,-2,-2)"
        ]
      },
      {
        "m": 1,
        "en": "Compare the vectors and conclude collinearity.",
        "ta": "வெக்டர்களை ஒப்பிட்டு ஒரே கோட்டில் அமைவதை நிறுவுக.",
        "math": [
          "\\overrightarrow{AC}=-2\\overrightarrow{AB}"
        ]
      }
    ],
    "historical": {
      "session": "June 2025",
      "question": "36",
      "marks": 3
    }
  },
  "g12-ch6-ex6.5-q1": {
    "diagram": null,
    "planEn": "We need a direction perpendicular to two given directions, and a line through (5,2,8). The cross product of two nonparallel vectors gives a vector perpendicular to both. Scaling it by any nonzero number does not change its line direction. Use that direction and the required point. In 3D orthogonal directions do not automatically imply that the lines meet.",
    "planTa": "கொடுத்த இரு திசைகளுக்கும் செங்குத்தான திசையும் (5,2,8) வழியாகச் செல்லும் கோடும் தேவை. இணை அல்லாத இரு வெக்டர்களின் வெக்டர் பெருக்கல் இரண்டிற்கும் செங்குத்தானது. பூச்சியமற்ற எண்ணால் அளவுமாற்றினாலும் கோட்டின் திசை மாறாது. அந்தத் திசையையும் கேட்கப்பட்ட புள்ளியையும் பயன்படுத்துக. வெளியில் செங்குத்துத் திசைகள் கோடுகள் சந்திப்பதை உறுதி செய்யாது.",
    "checkEn": "The direction (2,1,−2) has dot products 4−2−2=0 and 2+2−4=0 with the given directions. It passes through the required point. The canonical solution also checks that it intersects neither given line; orthogonality is directional here.",
    "checkTa": "(2,1,−2) என்ற திசையின் கொடுத்த திசைகளுடனான திசையிலிப் பெருக்கல்கள் 4−2−2=0, 2+2−4=0. கோடு கேட்ட புள்ளி வழியாகச் செல்கிறது. கொடுத்த இரு கோடுகளையும் இது சந்திக்காது; இங்கு செங்குத்து என்பது திசை சார்ந்தது.",
    "steps": [
      {
        "m": 1,
        "en": "Extract the two given direction vectors.",
        "ta": "கொடுத்த இரு திசை வெக்டர்களைக் காண்க.",
        "math": [
          "\\mathbf u=(2,-2,1)",
          "\\mathbf v=(1,2,2)"
        ]
      },
      {
        "m": 1,
        "en": "Compute their cross product and simplify the direction.",
        "ta": "வெக்டர் பெருக்கலைக் கண்டு திசையை எளிமைப்படுத்துக.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(-4-2,1-4,4+2)",
          "=(-6,-3,6)",
          "\\mathbf d=(2,1,-2)"
        ]
      },
      {
        "m": 1,
        "en": "Write the parametric vector equation through the point.",
        "ta": "கொடுத்த புள்ளி வழியான துணையலகு வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf r=(5,2,8)+t(2,1,-2)"
        ]
      },
      {
        "m": 1,
        "en": "Obtain the Cartesian equations.",
        "ta": "கார்டீசியன் சமன்பாடுகளைப் பெறுக.",
        "math": [
          "\\dfrac{x-5}{2}=y-2=\\dfrac{z-8}{-2}"
        ]
      },
      {
        "m": 1,
        "en": "Check the new direction is orthogonal to both directions.",
        "ta": "புதிய திசை இரு திசைகளுக்கும் செங்குத்து எனச் சரிபார்க்க.",
        "math": [
          "\\mathbf d\\cdot\\mathbf u=4-2-2=0",
          "\\mathbf d\\cdot\\mathbf v=2+2-4=0"
        ]
      }
    ]
  },
  "g12-ch6-ex6.5-q2": {
    "diagram": null,
    "planEn": "Skew lines are nonparallel lines that do not intersect. Pick a point on each line, p and q, and call their directions u and v. The cross product n=u×v is perpendicular to both directions. If (q−p)·n is nonzero, the connector cannot lie in the plane spanned by the two directions; the lines are skew. The shortest distance is the magnitude of the connector's projection onto the unit normal.",
    "planTa": "ஒரு தளம் அமையாத கோடுகள் இணையாகவும் இருக்காது, சந்திக்கவும் செய்யாது. இரு கோடுகளிலும் p,q என்ற புள்ளிகளைத் தேர்ந்து அவற்றின் திசைகளை u,v என்க. n=u×v இரு திசைகளுக்கும் செங்குத்தானது. (q−p)·n பூச்சியமல்ல எனில் இணைப்பு வெக்டர் இரு திசைகள் அமைக்கும் தளத்தில் இல்லை; கோடுகள் ஒரு தளம் அமையாதவை. அலகு செங்குத்து வெக்டரின் திசையில் இணைப்பு வெக்டரின் வீழலின் எண்ணளவே மீச்சிறு தொலைவு.",
    "checkEn": "The numerator is |−7|=7 and the normal length is √5. Changing the order of the lines reverses the signed projection but leaves the distance unchanged.",
    "checkTa": "தொகுதி |−7|=7; செங்குத்து வெக்டரின் நீளம் √5. கோடுகளின் வரிசையை மாற்றினால் வீழலின் குறி மாறும்; தொலைவு மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Read the points and directions; find the normal.",
        "ta": "புள்ளிகளையும் திசைகளையும் கண்டு செங்குத்து வெக்டரைக் காண்க.",
        "math": [
          "\\mathbf p=(6,1,2),\\quad\\mathbf q=(3,2,-2)",
          "\\mathbf u=(1,2,-3),\\quad\\mathbf v=(2,4,-5)",
          "\\mathbf n=\\mathbf u\\times\\mathbf v=(2,-1,0)"
        ]
      },
      {
        "m": 1,
        "en": "Test the connector's scalar product with the normal.",
        "ta": "இணைப்பு வெக்டரின் செங்குத்து வெக்டருடனான திசையிலிப் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf w=\\mathbf q-\\mathbf p=(-3,1,-4)",
          "\\mathbf w\\cdot\\mathbf n=-6-1=-7\\ne0"
        ]
      },
      {
        "m": 1,
        "en": "The lines are skew; calculate their shortest distance.",
        "ta": "கோடுகள் ஒரு தளம் அமையாதவை; மீச்சிறு தொலைவைக் காண்க.",
        "math": [
          "D=\\dfrac{|\\mathbf w\\cdot\\mathbf n|}{|\\mathbf n|}",
          "D=\\dfrac7{\\sqrt{2^2+(-1)^2}}=\\dfrac7{\\sqrt5}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.5-q3": {
    "diagram": null,
    "planEn": "Intersecting lines share a point, so all three coordinates must agree for some pair of parameters. Use s for the first line and t for the second. The x and z equations contain no m, so solve them first. Then use the y equality to determine m. A solution of just two equations is not enough to prove a 3D intersection.",
    "planTa": "சந்திக்கும் கோடுகளுக்கு ஒரு பொதுப்புள்ளி உண்டு. எனவே ஏதேனும் இரு துணையலகு மதிப்புகளில் மூன்று ஆயங்களும் சமமாக வேண்டும். முதல் கோட்டிற்கு s, இரண்டாவதற்கு t என்க. x,z சமன்பாடுகளில் m இல்லை; முதலில் அவற்றைத் தீர்க்க. பின்னர் y சமத்துவத்தால் m-ஐக் காண்க. இரு சமன்பாடுகள் மட்டும் முப்பரிமாணச் சந்திப்பை நிரூபிக்காது.",
    "checkEn": "With s=−3/2, t=−5 and m=9/2, both lines give the same point (−2,−11/2,−5). Thus all three coordinates agree.",
    "checkTa": "s=−3/2, t=−5, m=9/2 எனில் இரு கோடுகளும் (−2,−11/2,−5) என்ற ஒரே புள்ளியைக் கொடுக்கின்றன. எனவே மூன்று ஆயங்களும் சமம்.",
    "steps": [
      {
        "m": 1,
        "en": "Write independent parametric coordinates.",
        "ta": "தனித்தனி துணையலகு ஆயங்களை எழுதுக.",
        "math": [
          "L_1:(1+2s,-1+3s,1+4s)",
          "L_2:(3+t,m+2t,t)"
        ]
      },
      {
        "m": 1,
        "en": "Equate x and z and solve for s and t.",
        "ta": "x,z ஆயங்களைச் சமப்படுத்தி s,t-ஐத் தீர்க்க.",
        "math": [
          "1+2s=3+t,\\quad t=1+4s",
          "1+2s=4+4s",
          "s=-\\dfrac32,\\quad t=-5"
        ]
      },
      {
        "m": 1,
        "en": "Equate y coordinates to determine m.",
        "ta": "y ஆயங்களைச் சமப்படுத்தி m-ஐக் காண்க.",
        "math": [
          "-1+3s=m+2t",
          "-\\dfrac{11}{2}=m-10",
          "m=\\dfrac92"
        ]
      }
    ]
  },
  "g12-ch6-ex6.5-q4": {
    "diagram": null,
    "planEn": "Some Cartesian line equations specify a fixed coordinate separately because the direction component is zero. The first line has z=1 and the second has y=2. Write each line using its own parameter. Equate the fixed-coordinate equations first, then verify the remaining x coordinates; that final check proves intersection rather than merely suggesting it.",
    "planTa": "சில கார்டீசியன் கோட்டுச் சமன்பாடுகளில் ஒரு திசைக் கூறு பூச்சியமாக இருப்பதால் அந்த ஆயம் தனியே நிலையாகக் கொடுக்கப்படும். முதலாம் கோட்டில் z=1; இரண்டாம் கோட்டில் y=2. ஒவ்வொரு கோட்டையும் தனித்துணையலகில் எழுதுக. நிலையான ஆயங்களின் சமன்பாடுகளை முதலில் சமப்படுத்தி, பின்னர் x ஆயங்களைச் சரிபார்க்க. அச்சரிபார்ப்பு சந்திப்பை உறுதி செய்கிறது.",
    "checkEn": "The values s=1 and t=0 give x=6, y=2, z=1 on both lines. This point satisfies both original sets of equations.",
    "checkTa": "s=1, t=0 எனில் இரு கோடுகளிலும் x=6, y=2, z=1. இப்புள்ளி கொடுத்த இரு சமன்பாட்டுத் தொகுப்புகளையும் நிறைவு செய்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Convert each line to parametric coordinates.",
        "ta": "ஒவ்வொரு கோட்டையும் துணையலகு ஆயங்களாக மாற்றுக.",
        "math": [
          "L_1:(3+3s,3-s,1)",
          "L_2:(6+2t,2,1+3t)"
        ]
      },
      {
        "m": 1,
        "en": "Equate z and y to find both parameters.",
        "ta": "z,y ஆயங்களைச் சமப்படுத்தி இரு துணையலகுகளையும் காண்க.",
        "math": [
          "1=1+3t\\Rightarrow t=0",
          "3-s=2\\Rightarrow s=1"
        ]
      },
      {
        "m": 1,
        "en": "Verify the x coordinates and state the intersection.",
        "ta": "x ஆயங்களைச் சரிபார்த்து சந்திப்புப் புள்ளியை எழுதுக.",
        "math": [
          "3+3(1)=6+2(0)=6",
          "P=(6,2,1)"
        ]
      }
    ]
  },
  "g12-ch6-ex6.5-q5": {
    "diagram": null,
    "planEn": "The lines are given as chains of equalities. Set each chain equal to its own parameter, isolate the coordinates and read the fixed point and direction. Multiply fractional direction components by a common factor to simplify arithmetic. Use the cross product and the connector's scalar projection to establish skewness and find the distance.",
    "planTa": "கோடுகள் தொடர் சமனிகளாகக் கொடுக்கப்பட்டுள்ளன. ஒவ்வொரு தொடரையும் தனித்துணையலகிற்கு சமப்படுத்தி ஆயங்களைத் தனிமைப்படுத்துக. நிலைப்புள்ளியையும் திசையையும் காண்க. பின்னத் திசைக் கூறுகளைப் பொதுக் காரணியால் பெருக்கி எளிமைப்படுத்துக. வெக்டர் பெருக்கலையும் இணைப்பு வெக்டரின் திசையிலி வீழலையும் கொண்டு கோடுகள் ஒரு தளம் அமையாதவை என நிறுவித் தொலைவைக் காண்க.",
    "checkEn": "The vector (2,−3,6) is perpendicular to both directions and has length 7. Its dot product with (1,−2,1) is 14. The projection length is therefore 2, independent of the scale used for the normal.",
    "checkTa": "(2,−3,6) இரு திசைகளுக்கும் செங்குத்தானது; நீளம் 7. (1,−2,1) உடனான திசையிலிப் பெருக்கல் 14. எனவே வீழல் நீளம் 2; செங்குத்து வெக்டரின் அளவுமாற்றத்தைப் பொறுத்ததல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Obtain base points and integer direction vectors.",
        "ta": "அடிப்புள்ளிகளையும் முழுஎண் கூறுகள் கொண்ட திசை வெக்டர்களையும் காண்க.",
        "math": [
          "L_1:\\left(-1+s,\\dfrac{s}{2},-\\dfrac{s}{12}\\right)",
          "L_2:\\left(t,t-2,1+\\dfrac{t}{6}\\right)",
          "\\mathbf p=(-1,0,0),\\quad\\mathbf q=(0,-2,1)",
          "\\mathbf u=(12,6,-1),\\quad\\mathbf v=(6,6,1)"
        ]
      },
      {
        "m": 1,
        "en": "Compute and simplify the cross product.",
        "ta": "வெக்டர் பெருக்கலைக் கண்டு எளிமைப்படுத்துக.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(12,-18,36)",
          "\\mathbf n=(2,-3,6)"
        ]
      },
      {
        "m": 1,
        "en": "Check skewness using the triple product.",
        "ta": "திசையிலி முப்பெருக்கலால் கோடுகள் ஒரு தளம் அமையாதவை என நிறுவுக.",
        "math": [
          "\\mathbf w=\\mathbf q-\\mathbf p=(1,-2,1)",
          "\\mathbf w\\cdot\\mathbf n=2+6+6=14\\ne0"
        ]
      },
      {
        "m": 2,
        "en": "Find the normal length and the shortest distance.",
        "ta": "செங்குத்து வெக்டரின் நீளத்தையும் மீச்சிறு தொலைவையும் காண்க.",
        "math": [
          "|\\mathbf n|=\\sqrt{4+9+36}=7",
          "D=\\dfrac{|\\mathbf w\\cdot\\mathbf n|}{|\\mathbf n|}=\\dfrac{14}{7}=2"
        ]
      }
    ]
  },
  "g12-ch6-ex6.5-q6": {
    "diagram": null,
    "planEn": "A parallel line through a new point has the same direction vector as the original line. To find the shortest distance, draw a connector from the new point to any point on the original line. Together with the common direction it forms a parallelogram. The cross-product magnitude is its area, equal to base length times perpendicular height. Dividing by the direction length gives the required height.",
    "planTa": "புதிய புள்ளி வழியாகச் செல்லும் இணைகோட்டின் திசை வெக்டர் கொடுத்த கோட்டின் திசையே. மீச்சிறு தொலைவிற்கு புதிய புள்ளியிலிருந்து கொடுத்த கோட்டின் ஒரு புள்ளியை இணைக்க. இணைப்பு வெக்டரும் பொது திசையும் இணைகரத்தை உருவாக்குகின்றன. வெக்டர் பெருக்கலின் எண்ணளவு அதன் பரப்பு, அதாவது அடிப்பக்க நீளம் × செங்குத்து உயரம். திசை நீளத்தால் வகுத்தால் உயரம் கிடைக்கும்.",
    "checkEn": "The cross product (−3,−5,−7) has magnitude √83. Its dot product with the common direction (1,−2,1) is −3+10−7=0, confirming perpendicularity. The distance is √83/√6.",
    "checkTa": "(−3,−5,−7) என்ற வெக்டர் பெருக்கலின் எண்ணளவு √83. பொதுத் திசை (1,−2,1) உடனான திசையிலிப் பெருக்கல் −3+10−7=0; செங்குத்து உறுதியாகிறது. தொலைவு √83/√6.",
    "steps": [
      {
        "m": 1,
        "en": "Read the original point and common direction.",
        "ta": "தொடக்கப் புள்ளியையும் பொது திசையையும் காண்க.",
        "math": [
          "\\mathbf p=(2,3,-1),\\quad\\mathbf d=(1,-2,1)"
        ]
      },
      {
        "m": 1,
        "en": "Write the parallel line through the new point.",
        "ta": "புதிய புள்ளி வழியான இணைகோட்டுச் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf q=(-1,2,1)",
          "\\mathbf r=(-1,2,1)+s(1,-2,1)"
        ]
      },
      {
        "m": 1,
        "en": "Find a connector and cross it with the common direction.",
        "ta": "இணைப்பு வெக்டரைக் கண்டு பொதுத் திசையுடன் வெக்டர் பெருக்கல் செய்க.",
        "math": [
          "\\mathbf w=\\mathbf p-\\mathbf q=(3,1,-2)",
          "\\mathbf w\\times\\mathbf d=(-3,-5,-7)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the cross-product and direction lengths.",
        "ta": "வெக்டர் பெருக்கல் மற்றும் திசை வெக்டரின் நீளங்களைக் காண்க.",
        "math": [
          "|\\mathbf w\\times\\mathbf d|=\\sqrt{9+25+49}=\\sqrt{83}",
          "|\\mathbf d|=\\sqrt{1+4+1}=\\sqrt6"
        ]
      },
      {
        "m": 1,
        "en": "Divide the area by the base length.",
        "ta": "பரப்பை அடிப்பக்க நீளத்தால் வகுக்க.",
        "math": [
          "D=\\dfrac{|\\mathbf w\\times\\mathbf d|}{|\\mathbf d|}=\\dfrac{\\sqrt{83}}{\\sqrt6}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.5-q7": {
    "diagram": null,
    "planEn": "The foot H is an unknown point on the given line. Therefore write its coordinates using a parameter t rather than treating three coordinates as independent unknowns. The segment PH is perpendicular to the given line, so its dot product with that line's direction is zero. Solving this one equation gives H. Then the perpendicular line passes through P and H, so use PH as its direction.",
    "planTa": "செங்குத்தின் அடி H கொடுத்த கோட்டின் மீது உள்ள தெரியாத புள்ளி. எனவே மூன்று ஆயங்களைத் தனித்தனி தெரியாத மதிப்புகளாகக் கொள்ளாமல் t என்ற துணையலகில் எழுதுக. PH கோட்டுத்துண்டு கொடுத்த கோட்டிற்குச் செங்குத்து; அதன் திசை வெக்டருடனான திசையிலிப் பெருக்கல் பூச்சியம். இந்த ஒரு சமன்பாட்டைத் தீர்த்தால் H கிடைக்கும். செங்குத்துக் கோடு P,H வழியாகச் செல்வதால் PH-ஐத் திசையாகப் பயன்படுத்துக.",
    "checkEn": "Substituting H=(1,6,0) into the given ratios gives 1 in every case. Also PH=(−4,2,−2), and PH·(2,3,−1)=−8+6+2=0. Both the incidence and perpendicularity conditions hold.",
    "checkTa": "H=(1,6,0)-ஐக் கொடுத்த விகிதங்களில் பிரதியிட்டால் மூன்றிலும் 1 கிடைக்கும். மேலும் PH=(−4,2,−2), PH·(2,3,−1)=−8+6+2=0. கோட்டில் அமைதலும் செங்குத்து நிபந்தனையும் நிறைவேறுகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Write a general point H on the given line.",
        "ta": "கொடுத்த கோட்டில் பொதுப்புள்ளி H-ஐ எழுதுக.",
        "math": [
          "P=(5,4,2),\\quad\\mathbf d=(2,3,-1)",
          "H=(-1+2t,3+3t,1-t)"
        ]
      },
      {
        "m": 1,
        "en": "Subtract P from H to obtain PH.",
        "ta": "H-இலிருந்து P-ஐக் கழித்து PH-ஐக் காண்க.",
        "math": [
          "\\overrightarrow{PH}=(2t-6,3t-1,-t-1)"
        ]
      },
      {
        "m": 1,
        "en": "Use the perpendicularity condition.",
        "ta": "செங்குத்து நிபந்தனையைப் பயன்படுத்துக.",
        "math": [
          "\\overrightarrow{PH}\\cdot\\mathbf d=0",
          "2(2t-6)+3(3t-1)+(-1)(-t-1)=0",
          "14t-14=0\\Rightarrow t=1"
        ]
      },
      {
        "m": 1,
        "en": "Substitute to find the foot and perpendicular direction.",
        "ta": "பிரதியிட்டு செங்குத்தின் அடியையும் திசையையும் காண்க.",
        "math": [
          "H=(1,6,0)",
          "\\overrightarrow{PH}=(-4,2,-2)"
        ]
      },
      {
        "m": 1,
        "en": "Write the equation of the perpendicular through P.",
        "ta": "P வழியான செங்குத்துக் கோட்டுச் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\dfrac{x-5}{-4}=\\dfrac{y-4}{2}=\\dfrac{z-2}{-2}"
        ]
      }
    ]
  }
};
