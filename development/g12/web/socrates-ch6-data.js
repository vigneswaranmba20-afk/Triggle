window.SocratesGrade12 = {
  "g12-ch6-ex6.1-q1": {
    "diagram": "chord",
    "planEn": "Position vectors measure from the same origin. A midpoint is the average of its endpoints; a vector between two points is destination minus starting point. To prove perpendicularity we need a zero dot product, not equal lengths.",
    "planTa": "நிலை வெக்டர்கள் ஒரே ஆதியிலிருந்து அளவிடப்படுகின்றன. நடுப்புள்ளியின் நிலை வெக்டர் இரு முனைகளின் சராசரி; இரு புள்ளிகளுக்கு இடையிலான வெக்டர் இறுதி நிலையிலிருந்து தொடக்க நிலையைக் கழிப்பதாகும். செங்குத்தை நிறுவ திசையிலிப் பெருக்கல் பூச்சியம் எனக் காட்ட வேண்டும்.",
    "checkEn": "The equal squared radii cancel. If AB is a diameter, «M=O», so the line OM is not defined; the proof concerns a non-diameter chord.",
    "checkTa": "இரு ஆரங்களின் வர்க்கங்களும் சமம். AB விட்டமாக இருந்தால் «M=O» என்பதால் OM கோடு தனித்ததாக அமையாது; விட்டமல்லாத நாணிற்கான நிரூபணம் இது.",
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
    "planEn": "A rhombus is a parallelogram with equal sides. Two separate facts must be proved: the diagonals have a common midpoint, and they meet at «90^\\circ». Do not stop after showing the dot product is zero.",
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
    "checkEn": "The equality of squared diagonals forces «\\mathbf u\\cdot\\mathbf v=0», so the adjacent sides meet at «90^\\circ».",
    "checkTa": "மூலைவிட்ட வர்க்கங்களின் சமத்துவம் «\\mathbf u\\cdot\\mathbf v=0» எனத் தருவதால் அடுத்தடுத்த பக்கங்கள் செங்குத்து.",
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
    "checkEn": "Adding any multiple of u to a side does not change «\\mathbf u\\times\\mathbf v» because «\\mathbf u\\times\\mathbf u=0».",
    "checkTa": "பக்க வெக்டருடன் u-ன் எந்த மடங்கைக் கூட்டினாலும் «\\mathbf u\\times\\mathbf u=0» என்பதால் «\\mathbf u\\times\\mathbf v» மாறாது.",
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
    "planEn": "For a sine identity use a cross product rather than a dot product. The order is from direction «-\\beta» to direction «\\alpha», giving a signed turn of «\\alpha+\\beta». A unit vector at angle t has components «(\\cos t,\\sin t)».",
    "planTa": "சைன் முற்றொருமைக்கு திசையிலிப் பெருக்கலுக்குப் பதிலாக வெக்டர் பெருக்கலைப் பயன்படுத்துக. «-\\beta» திசையிலிருந்து «\\alpha» திசைக்கு சுழற்சி «\\alpha+\\beta». t கோண அலகு வெக்டரின் கூறுகள் «(\\cos t,\\sin t)».",
    "checkEn": "At «\\beta=0» the identity reduces to «\\sin\\alpha=\\sin\\alpha». The signed cross-product component proves it generally, not just for the illustrated angles.",
    "checkTa": "«\\beta=0» எனில் «\\sin\\alpha=\\sin\\alpha» எனக் கிடைக்கும். குறியுடன் கூடிய வெக்டர் பெருக்கல் கூறு எல்லாக் கோணங்களுக்கும் நிரூபிக்கிறது.",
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
    "planEn": "A direction vector is not automatically the force. In general, multiply the direction vector by the force magnitude and divide by the direction vector's length. Here both direction lengths happen to equal the stated magnitudes, so the force vectors are exactly the given direction vectors.",
    "planTa": "திசை வெக்டர் எப்போதும் விசை அல்ல. பொதுவாக திசை வெக்டரை விசையின் எண்ணளவால் பெருக்கி, திசை வெக்டரின் நீளத்தால் வகுக்க வேண்டும். இங்கு திசை வெக்டர்களின் நீளங்களும் கொடுத்த எண்ணளவுகளும் சமம்; ஆகவே அவையே விசைகள்.",
    "checkEn": "The displacement is «(2,4,-1)». The two forces do 17 and 52 units of work respectively; together they do 69.",
    "checkTa": "இடப்பெயர்ச்சி «(2,4,-1)». தனித்தனி வேலை மதிப்புகள் 17, 52; கூட்டுத்தொகை 69.",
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
    "planEn": "Torque measures the turning effect of a force about a reference point. The position difference r must point from that reference to the force's point of action. Torque is «\\mathbf r\\times\\mathbf F», not «\\mathbf F\\times\\mathbf r». Direction cosines are the components of the unit torque vector.",
    "planTa": "திருப்புவிசை என்பது குறிப்புப் புள்ளியைப் பொறுத்த விசையின் சுழற்றும் விளைவு. r குறிப்புப் புள்ளியிலிருந்து விசை செயல்படும் புள்ளியை நோக்க வேண்டும். திருப்புவிசை «\\mathbf r\\times\\mathbf F»; «\\mathbf F\\times\\mathbf r» அல்ல. திசைக்கொசைன்கள் அலகு திருப்புவிசை வெக்டரின் கூறுகள்.",
    "checkEn": "The squared direction cosines sum to «\\dfrac{9+121+49}{179}=1», a useful check.",
    "checkTa": "திசைக்கொசைன்களின் வர்க்கக் கூட்டுத்தொகை «\\dfrac{9+121+49}{179}=1»; இது சரிபார்ப்பு.",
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
    "checkEn": "The resultant torque is perpendicular to both r and F; their dot products with «(-96,115,15)» are zero.",
    "checkTa": "தொகுபயன் திருப்புவிசை r, F இரண்டிற்கும் செங்குத்து; «(-96,115,15)» உடனான அவற்றின் திசையிலிப் பெருக்கல்கள் பூச்சியம்.",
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
    "checkEn": "The dot product of «(1,-2,3)» and «(5,-8,1)» is «5+16+3=24». The two negative signs in the middle product cancel.",
    "checkTa": "«(1,-2,3)», «(5,-8,1)» ஆகியவற்றின் திசையிலிப் பெருக்கல் «5+16+3=24». நடுப்பெருக்கலில் இரு எதிர்க்குறிகள் நீங்குகின்றன.",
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
    "checkEn": "The same determinant with the order of two edges reversed gives «-720», but the volume stays 720.",
    "checkTa": "இரு விளிம்புகளின் வரிசையை மாற்றினால் அணிக்கோவை «-720»; கன அளவு 720-ஆகவே இருக்கும்.",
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
    "checkEn": "Substitution gives «80-2(-5)=90» and «80-2(85)=-90»; both absolute values are 90.",
    "checkTa": "பிரதியிட்டால் «80-2(-5)=90», «80-2(85)=-90»; இரண்டின் தனிமதிப்பும் 90.",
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
    "planEn": "Let D be the signed scalar triple product. Cyclic reordering preserves D, while a term with the same vector twice vanishes. The stated volume fixes «|D|», not necessarily D itself.",
    "planTa": "D குறியுள்ள திசையிலி முப்பெருக்கல் என்க. சுழற்சி வரிசைமாற்றம் D-ஐ மாற்றாது; ஒரே வெக்டர் இருமுறை வந்த உறுப்பு பூச்சியம். கொடுத்த கன அளவு «|D|»-ஐ மட்டும் நிர்ணயிக்கிறது.",
    "checkEn": "Both «D=4» and «D=-4» are consistent with the given volume. Do not discard the negative orientation without an extra assumption.",
    "checkTa": "«D=4», «D=-4» இரண்டும் கொடுத்த கன அளவுக்கு பொருந்தும். கூடுதல் நிபந்தனையின்றி எதிர்த்திசையைத் தவிர்க்கக் கூடாது.",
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
    "planEn": "Think of the solid as base area times perpendicular height. The cross product «\\mathbf b\\times\\mathbf c» gives the base area after taking its length; dotting it with a gives the signed volume. Divide positive volume by base area to isolate height.",
    "planTa": "திண்மத்தின் கன அளவு அடிப்பரப்பையும் செங்குத்து உயரத்தையும் பெருக்கிய மதிப்பு. «\\mathbf b\\times\\mathbf c»-ன் எண்ணளவு அடிப்பரப்பு; அதனுடன் a-ன் திசையிலிப் பெருக்கல் குறியுள்ள கன அளவு. மிகை கன அளவை அடிப்பரப்பால் வகுத்து உயரத்தைக் காண்க.",
    "checkEn": "The result multiplied by «10\\sqrt3» gives 12 cubic units, as expected.",
    "checkTa": "முடிவை «10\\sqrt3»-ஆல் பெருக்கினால் 12 கன அலகுகள் கிடைக்கும்.",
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
    "planEn": "Only the third component is unknown. Three vectors are coplanar when their scalar triple product is zero. Use the given first and second components of c, leaving «c_3» as a variable.",
    "planTa": "மூன்றாம் கூறு மட்டுமே தெரியாதது. மூன்று வெக்டர்களின் திசையிலி முப்பெருக்கல் பூச்சியம் எனில் அவை ஒரு தள வெக்டர்கள். c-ன் முதல் இரு கூறுகளைப் பிரதியிட்டு «c_3»-ஐ மாறியாக வைக்க.",
    "checkEn": "With «c_3=2», «\\mathbf c=(1,2,2)=2\\mathbf a-\\mathbf b», so it really lies in the plane of a and b.",
    "checkTa": "«c_3=2» எனில் «\\mathbf c=(1,2,2)=2\\mathbf a-\\mathbf b»; ஆகவே அது a,b அமைக்கும் தளத்தில் உள்ளது.",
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
    "checkEn": "As a numerical check, choose «x=0»,«y=0»: the triple product is still 1. The algebra established the result for all real pairs.",
    "checkTa": "எண் சரிபார்ப்பிற்கு «x=0»,«y=0» என்க: முப்பெருக்கல் 1. இயற்கணிதம் எல்லா மெய் மதிப்புகளுக்கும் நிறுவுகிறது.",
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
    "planEn": "Coplanarity requires a zero determinant. Expanding the determinant proves «c^2=ab». For a geometric mean we usually take nonnegative quantities and the nonnegative square root; that assumption matters.",
    "planTa": "ஒரு தளத்தில் அமைவதற்கு அணிக்கோவை பூச்சியமாக வேண்டும். விரிவாக்கத்தால் «c^2=ab» கிடைக்கும். பெருக்குச் சராசரிக்கு பொதுவாக எதிர்மமற்ற மதிப்புகளையும் எதிர்மமற்ற வர்க்கமூலத்தையும் எடுக்க வேண்டும்; இந்நிபந்தனை முக்கியம்.",
    "checkEn": "For «a=b=1», both «c=1» and «c=-1» satisfy «c^2=ab». Thus positivity is needed to identify the usual geometric mean uniquely.",
    "checkTa": "«a=b=1» எனில் «c=1», «c=-1» இரண்டும் «c^2=ab»-ஐ நிறைவு செய்கின்றன. வழக்கமான பெருக்குச் சராசரியைத் தனித்ததாகக் காண எதிர்மமற்ற நிபந்தனை தேவை.",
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
    "planEn": "The cross product «\\mathbf a\\times\\mathbf b» is perpendicular to the plane containing a and b. Since c is a unit normal, their dot product has magnitude equal to the cross-product length. The sine of «30^\\circ» is «\\dfrac12»; squaring removes the possible sign.",
    "planTa": "«\\mathbf a\\times\\mathbf b» என்பது a,b அமைக்கும் தளத்திற்குச் செங்குத்து. c அலகு செங்குத்து வெக்டரானதால் திசையிலிப் பெருக்கலின் எண்ணளவு வெக்டர் பெருக்கலின் நீளமே. «30^\\circ»-ன் சைன் «\\dfrac12»; வர்க்கப்படுத்தினால் குறி நீங்கும்.",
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
    "planEn": "Read the brackets first: «(\\mathbf a\\times\\mathbf b)\\times\\mathbf c» requires finding «\\mathbf a\\times\\mathbf b» before crossing with c. The inner result is a new vector, not a scalar. Use the determinant rule for both crosses.",
    "planTa": "அடைப்புக்குறிகளை முதலில் படிக்க. «(\\mathbf a\\times\\mathbf b)\\times\\mathbf c»-க்கு «\\mathbf a\\times\\mathbf b»-ஐ முதலில் காண வேண்டும். உள் முடிவு புதிய வெக்டர்; திசையிலி அல்ல. இரு பெருக்கல்களுக்கும் அணிக்கோவை விதியைப் பயன்படுத்துக.",
    "checkEn": "The resulting vector is perpendicular to both «(1,8,5)» and «(3,2,1)»; dot products are zero.",
    "checkTa": "முடிவு «(1,8,5)», «(3,2,1)» இரண்டிற்கும் செங்குத்து; திசையிலிப் பெருக்கல்கள் பூச்சியம்.",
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
    "planEn": "Here the brackets enclose «\\mathbf b\\times\\mathbf c», so compute those two first. Place their result on the right of the outer cross product. Cross products are not associative: changing brackets can change the answer.",
    "planTa": "இங்கு «\\mathbf b\\times\\mathbf c» அடைப்புக்குறிக்குள் உள்ளது; அவற்றை முதலில் பெருக்குக. அதன் முடிவை வெளிப் பெருக்கலின் வலப்பக்கம் வைக்க. வெக்டர் பெருக்கல் சேர்ப்புப் பண்புடையதல்ல; அடைப்புக்குறி மாறினால் விடை மாறலாம்.",
    "checkEn": "Compare with part (i): «(22,14,2)» differs from «(-2,14,-22)», demonstrating the importance of brackets.",
    "checkTa": "(i)-உடன் ஒப்பிடுக: «(22,14,2)», «(-2,14,-22)» வேறுபடுகின்றன; அடைப்புக்குறிகள் முக்கியம்.",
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
    "checkEn": "For «\\mathbf a=(1,2,3)», the three terms are «(0,2,3)», «(1,0,3)», «(1,2,0)»; their sum is «(2,4,6)=2\\mathbf a».",
    "checkTa": "«\\mathbf a=(1,2,3)» எனில் மூன்று உறுப்புகள் «(0,2,3)»,«(1,0,3)»,«(1,2,0)»; கூட்டுத்தொகை «(2,4,6)=2\\mathbf a».",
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
    "checkEn": "Both sides equal «(-19,-34,-29)». Equality in all three coordinates is required, not just equal lengths.",
    "checkTa": "இரு பக்கங்களும் «(-19,-34,-29)». நீளம் மட்டும் சமமாக இல்லாமல் மூன்று ஆயங்களும் சமமாக வேண்டும்.",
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
    "planEn": "The outer cross product is now «\\mathbf a\\times(\\mathbf b\\times\\mathbf c)». To verify, compute «\\mathbf b\\times\\mathbf c» first and cross a with the result. In the expansion the scalar «\\mathbf a\\cdot\\mathbf b» multiplies c with a minus sign.",
    "planTa": "இப்போது வெளி வெக்டர் பெருக்கல் «\\mathbf a\\times(\\mathbf b\\times\\mathbf c)». சரிபார்க்க «\\mathbf b\\times\\mathbf c»-ஐ முதலில் கண்டு a-வை அம்முடிவுடன் பெருக்குக. விரிவாக்கத்தில் «\\mathbf a\\cdot\\mathbf b», c-ஐ எதிர்க்குறியுடன் பெருக்குகிறது.",
    "checkEn": "Both computations give «(-14,-17,-79)». Compare with part (i) to see how the different brackets affect the result.",
    "checkTa": "இரு கணக்கீடுகளும் «(-14,-17,-79)». அடைப்புக்குறியின் விளைவைக் காண (i)-உடன் ஒப்பிடுக.",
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
    "checkEn": "Lagrange's identity gives the same scalar: «\\begin{aligned}&|\\mathbf a|^2(\\mathbf b\\cdot\\mathbf c)\\\\&\\quad-(\\mathbf a\\cdot\\mathbf b)(\\mathbf a\\cdot\\mathbf c)\\\\&=14(-3)-8(4)=-74\\end{aligned}».",
    "checkTa": "லாக்ராஞ்சியின் முற்றொருமையும் அதே மதிப்பைத் தரும்: «\\begin{aligned}&|\\mathbf a|^2(\\mathbf b\\cdot\\mathbf c)\\\\&\\quad-(\\mathbf a\\cdot\\mathbf b)(\\mathbf a\\cdot\\mathbf c)\\\\&=14(-3)-8(4)=-74\\end{aligned}».",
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
    "checkEn": "An included angle lies between 0 and «\\pi». In that interval cosine equals «\\dfrac12» only at «\\dfrac{\\pi}{3}» («60^\\circ»).",
    "checkTa": "இடைப்பட்ட கோணம் 0 முதல் «\\pi» வரை இருக்கும். இந்த இடைவெளியில் «\\dfrac{\\pi}{3}» («60^\\circ»)-இல் மட்டுமே கொசைன் «\\dfrac12».",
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
    "checkEn": "At «x=4», «y=3», «z=-7» all three ratios are zero. Increasing the parameter by one gives «(6,-3,0)», whose displacement from the fixed point is «(2,-6,7)».",
    "checkTa": "«x=4», «y=3», «z=-7» எனில் மூன்று விகிதங்களும் பூச்சியம். துணையலகை ஒன்று அதிகரித்தால் «(6,-3,0)» கிடைக்கும்; அதன் இடப்பெயர்ச்சி «(2,-6,7)».",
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
    "planEn": "Parallel lines share a direction, but need not pass through the same point. Set the three ratios of the original line equal to t, then isolate x, y and z. Notice that «8-z=6t» means «z=8-6t»; the direction's third component is negative. Keep that direction and replace the point by «(-2,3,4)».",
    "planTa": "இணைகோடுகள் ஒரே திசையைக் கொண்டிருக்கும்; ஒரே புள்ளி வழியாகச் செல்ல வேண்டியதில்லை. கொடுத்த கோட்டின் மூன்று விகிதங்களையும் t-க்கு சமமாக்கி x,y,z-ஐ தனிமைப்படுத்துக. «8-z=6t» என்பதால் «z=8-6t»; மூன்றாம் திசைக் கூறு எதிர்மம். அதே திசையை வைத்துக்கொண்டு «(-2,3,4)» என்ற புள்ளியைப் பயன்படுத்துக.",
    "checkEn": "With «s=0» the new line passes through «(-2,3,4)». Its direction vector is identical to that of the given line. Reversing all three direction signs together also gives the same line.",
    "checkTa": "«s=0» எனில் புதிய கோடு «(-2,3,4)» வழியாகச் செல்கிறது. அதன் திசை கொடுத்த கோட்டின் திசையே. மூன்று திசைக் குறிகளையும் ஒன்றாக மாற்றினாலும் அதே கோடு கிடைக்கும்.",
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
    "planTa": "இரு புள்ளிகள் வழியாகக் கோடு செல்கிறது. இரண்டாம் புள்ளியிலிருந்து முதலாம் புள்ளியைக் கழித்துத் திசையைக் காண்க. கோட்டின் ஒரு புள்ளியின் ஆயங்கள் t என்ற ஒரே துணையலகைப் பொறுத்தவை. xz தளத்தில் «y=0»; yz தளத்தில் «x=0». ஒவ்வொரு நிபந்தனையையும் தனித்தனியே தீர்த்து கிடைக்கும் துணையலகை மூன்று ஆயங்களிலும் பிரதியிடுக.",
    "checkEn": "The first intersection has «y=0» and the second has «x=0». Substituting their coordinates into «\\begin{gathered}\\dfrac{x-6}{2}=\\dfrac{y-7}{-3}\\\\=\\dfrac{z-4}{5}\\end{gathered}» gives «\\dfrac73» and «-3» respectively.",
    "checkTa": "முதல் சந்திப்பில் «y=0»; இரண்டாம் சந்திப்பில் «x=0». அவற்றின் ஆயங்களை «\\begin{gathered}\\dfrac{x-6}{2}=\\dfrac{y-7}{-3}\\\\=\\dfrac{z-4}{5}\\end{gathered}»-ல் பிரதியிட்டால் முறையே «\\dfrac73», «-3» கிடைக்கும்.",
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
    "checkEn": "The squared direction cosines sum to «\\dfrac{4+9+36}{49}=1». The vector equation gives the two stated points at «t=0» and «t=1». The opposite direction has all three cosines negated.",
    "checkTa": "திசைக்கொசைன்களின் வர்க்கக் கூட்டுத்தொகை «\\dfrac{4+9+36}{49}=1». «t=0», «t=1» எனில் கொடுத்த இரு புள்ளிகளும் கிடைக்கும். எதிர்த்திசையில் மூன்று திசைக்கொசைன்களின் குறிகளும் மாறும்.",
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
    "planEn": "Only the two direction vectors affect the angle between lines. A line can be traced in either direction, so we use the absolute dot product to obtain the smaller angle, from «0^\\circ» to «90^\\circ». If one direction is the negative of the other, the lines are parallel. There is no strictly acute angle in that case. The suggested marks apply only to this subpart.",
    "planTa": "கோடுகளுக்கு இடையிலான கோணத்தை அவற்றின் திசை வெக்டர்கள் மட்டுமே நிர்ணயிக்கின்றன. ஒரு கோட்டில் இரு திசைகளிலும் செல்லலாம்; «0^\\circ» முதல் «90^\\circ» வரையிலான சிறிய கோணத்திற்கு திசையிலிப் பெருக்கலின் தனிமதிப்பைப் பயன்படுத்துக. ஒரு திசை மற்றொன்றின் எதிர்மம் எனில் கோடுகள் இணையானவை; இங்கு குறுங்கோணம் இல்லை. பரிந்துரைத்த மதிப்பெண்கள் இந்த உட்பிரிவிற்கு மட்டும்.",
    "checkEn": "The directions are opposite, not perpendicular. Their dot product is «-9»; their lengths are both 3. The absolute cosine is 1.",
    "checkTa": "திசைகள் எதிர்த்திசையானவை; செங்குத்தானவை அல்ல. திசையிலிப் பெருக்கல் «-9»; இரு நீளங்களும் 3. கொசைனின் தனிமதிப்பு 1.",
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
    "checkEn": "The computed cosine «\\dfrac{\\sqrt3}{2}» is between zero and one and corresponds to «30^\\circ». The result remains «30^\\circ» if either direction is reversed.",
    "checkTa": "கிடைத்த கொசைன் «\\dfrac{\\sqrt3}{2}» என்பது பூச்சியத்திற்கும் ஒன்றிற்கும் இடையில் உள்ளது; அது «30^\\circ»-க்கு உரியது. ஒரு திசையை மாற்றினாலும் முடிவு «30^\\circ».",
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
    "planEn": "The coefficients multiplying x, y and z are not the direction ratios themselves. If «2x=3y=-z=t», then «x=\\dfrac t2», «y=\\dfrac t3» and «z=-t». Scale the resulting fractions by a common nonzero factor. Do the same for the other line, then test the dot product. The question says acute angle, but the actual angle is a right angle. The suggested marks apply only to this subpart.",
    "planTa": "x,y,z-ஐப் பெருக்கும் கெழுக்கள் நேரடியாகத் திசை விகிதங்கள் அல்ல. «2x=3y=-z=t» எனில் «x=\\dfrac t2», «y=\\dfrac t3», «z=-t». பின்னக் கூறுகளைப் பொதுவான பூச்சியமற்ற எண்ணால் பெருக்குக. மற்ற கோட்டிற்கும் அவ்வாறே செய்து திசையிலிப் பெருக்கலைக் காண்க. வினாவில் குறுங்கோணம் கேட்டாலும் உண்மையில் செங்கோணம் கிடைக்கும். பரிந்துரைத்த மதிப்பெண்கள் இந்த உட்பிரிவிற்கு மட்டும்.",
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
    "planEn": "The middle letter in «\\angle ABC» is B, the vertex. Both vectors must begin at B, so use BA and BC. Subtract the coordinates of B from A and from C. Their dot product equals the product of the lengths times the cosine of the included angle. A zero dot product of nonzero vectors proves a right angle.",
    "planTa": "«\\angle ABC»-ல் நடு எழுத்து B என்பது கோணத்தின் முனை. இரு வெக்டர்களும் B-இல் தொடங்க வேண்டும்; BA, BC பயன்படுத்துக. A மற்றும் C-ன் ஆயங்களிலிருந்து B-ன் ஆயங்களைக் கழிக்க. அவற்றின் திசையிலிப் பெருக்கல் நீளங்களின் பெருக்கற்பலனையும் இடைப்பட்ட கோணத்தின் கொசைனையும் பெருக்கிய மதிப்பு. பூச்சியமற்ற வெக்டர்களின் திசையிலிப் பெருக்கல் பூச்சியம் எனில் செங்கோணம்.",
    "checkEn": "BA and BC each have length 3. Their dot product is zero, so «\\cos\\theta=0» and «\\theta=90^\\circ».",
    "checkTa": "BA, BC இரண்டின் நீளமும் 3. அவற்றின் திசையிலிப் பெருக்கல் பூச்சியம்; எனவே «\\cos\\theta=0», «\\theta=90^\\circ».",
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
    "checkEn": "At «a=18», «b=\\dfrac23», the first direction is «(15,3,-5)» and the second is «\\left(5,1,-\\dfrac53\\right)»; the first is exactly three times the second.",
    "checkTa": "«a=18», «b=\\dfrac23» எனில் முதல் திசை «(15,3,-5)», இரண்டாவது «\\left(5,1,-\\dfrac53\\right)»; முதலாவது இரண்டாமதன் மூன்று மடங்கு.",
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
    "planEn": "Set the ratios in each line to a separate parameter. The first equation gives «y=2-5t» and «z=1+t». The second gives «y=2ms-\\dfrac12» and «z=1+3s». For perpendicular directions, the dot product must be zero. In three dimensions, perpendicular directions alone do not guarantee that two lines intersect: they may be skew. We retain this mathematical distinction.",
    "planTa": "ஒவ்வொரு கோட்டின் விகிதங்களையும் தனித்துணையலகிற்குச் சமமாக்குக. முதலில் «y=2-5t», «z=1+t» கிடைக்கும். இரண்டாவதில் «y=2ms-\\dfrac12», «z=1+3s». திசைகள் செங்குத்து எனில் திசையிலிப் பெருக்கல் பூச்சியம். முப்பரிமாண வெளியில் திசைகள் செங்குத்தாக இருந்தாலும் கோடுகள் சந்திக்காமல் இருக்கலாம்; அவை ஒரு தளம் அமையாத கோடுகளாக இருக்கலாம்.",
    "checkEn": "At «m=1» the x and z coordinates agree only at «t=-\\dfrac34» and «s=-\\dfrac14». The y coordinates are «\\dfrac{23}{4}» and «-1», so the lines do not meet. The expected direction-orthogonality answer is «m=1»; intersecting perpendicular lines are impossible here.",
    "checkTa": "«m=1» எனில் x,z ஆயங்கள் «t=-\\dfrac34», «s=-\\dfrac14»-இல் மட்டுமே சமம். y ஆயங்கள் «\\dfrac{23}{4}», «-1» என்பதால் கோடுகள் சந்திக்காது. திசைகளின் செங்குத்து நிபந்தனைக்கான விடை «m=1»; சந்தித்துச் செங்குத்தாகும் கோடுகள் இங்கு இல்லை.",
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
    "checkEn": "«\\overrightarrow{AC}=-2\\overrightarrow{AB}» means C lies on the opposite side of A from B and is twice as far away. All three coordinate ratios give the same factor «-2».",
    "checkTa": "«\\overrightarrow{AC}=-2\\overrightarrow{AB}» என்பதால் C, B-க்கு எதிர்ப்பக்கத்தில் A-இலிருந்து இரு மடங்கு தொலைவில் உள்ளது. மூன்று ஆய விகிதங்களும் ஒரே மடங்கு «-2»-ஐத் தருகின்றன.",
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
    "planEn": "We need a direction perpendicular to two given directions, and a line through «(5,2,8)». The cross product of two nonparallel vectors gives a vector perpendicular to both. Scaling it by any nonzero number does not change its line direction. Use that direction and the required point. In 3D orthogonal directions do not automatically imply that the lines meet.",
    "planTa": "கொடுத்த இரு திசைகளுக்கும் செங்குத்தான திசையும் «(5,2,8)» வழியாகச் செல்லும் கோடும் தேவை. இணை அல்லாத இரு வெக்டர்களின் வெக்டர் பெருக்கல் இரண்டிற்கும் செங்குத்தானது. பூச்சியமற்ற எண்ணால் அளவுமாற்றினாலும் கோட்டின் திசை மாறாது. அந்தத் திசையையும் கேட்கப்பட்ட புள்ளியையும் பயன்படுத்துக. வெளியில் செங்குத்துத் திசைகள் கோடுகள் சந்திப்பதை உறுதி செய்யாது.",
    "checkEn": "The direction «(2,1,-2)» has dot products «4-2-2=0» and «2+2-4=0» with the given directions. It passes through the required point. The canonical solution also checks that it intersects neither given line; orthogonality is directional here.",
    "checkTa": "«(2,1,-2)» என்ற திசையின் கொடுத்த திசைகளுடனான திசையிலிப் பெருக்கல்கள் «4-2-2=0», «2+2-4=0». கோடு கேட்ட புள்ளி வழியாகச் செல்கிறது. கொடுத்த இரு கோடுகளையும் இது சந்திக்காது; இங்கு செங்குத்து என்பது திசை சார்ந்தது.",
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
    "planEn": "Skew lines are nonparallel lines that do not intersect. Pick a point on each line, p and q, and call their directions u and v. The cross product «\\mathbf n=\\mathbf u\\times\\mathbf v» is perpendicular to both directions. If «(\\mathbf q-\\mathbf p)\\cdot\\mathbf n» is nonzero, the connector cannot lie in the plane spanned by the two directions; the lines are skew. The shortest distance is the magnitude of the connector's projection onto the unit normal.",
    "planTa": "ஒரு தளம் அமையாத கோடுகள் இணையாகவும் இருக்காது, சந்திக்கவும் செய்யாது. இரு கோடுகளிலும் p,q என்ற புள்ளிகளைத் தேர்ந்து அவற்றின் திசைகளை u,v என்க. «\\mathbf n=\\mathbf u\\times\\mathbf v» இரு திசைகளுக்கும் செங்குத்தானது. «(\\mathbf q-\\mathbf p)\\cdot\\mathbf n» பூச்சியமல்ல எனில் இணைப்பு வெக்டர் இரு திசைகள் அமைக்கும் தளத்தில் இல்லை; கோடுகள் ஒரு தளம் அமையாதவை. அலகு செங்குத்து வெக்டரின் திசையில் இணைப்பு வெக்டரின் வீழலின் எண்ணளவே மீச்சிறு தொலைவு.",
    "checkEn": "The numerator is «|-7|=7» and the normal length is «\\sqrt5». Changing the order of the lines reverses the signed projection but leaves the distance unchanged.",
    "checkTa": "தொகுதி «|-7|=7»; செங்குத்து வெக்டரின் நீளம் «\\sqrt5». கோடுகளின் வரிசையை மாற்றினால் வீழலின் குறி மாறும்; தொலைவு மாறாது.",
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
    "checkEn": "With «s=-\\dfrac32», «t=-5» and «m=\\dfrac92», both lines give the same point «\\left(-2,-\\dfrac{11}{2},-5\\right)». Thus all three coordinates agree.",
    "checkTa": "«s=-\\dfrac32», «t=-5», «m=\\dfrac92» எனில் இரு கோடுகளும் «\\left(-2,-\\dfrac{11}{2},-5\\right)» என்ற ஒரே புள்ளியைக் கொடுக்கின்றன. எனவே மூன்று ஆயங்களும் சமம்.",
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
    "planEn": "Some Cartesian line equations specify a fixed coordinate separately because the direction component is zero. The first line has «z=1» and the second has «y=2». Write each line using its own parameter. Equate the fixed-coordinate equations first, then verify the remaining x coordinates; that final check proves intersection rather than merely suggesting it.",
    "planTa": "சில கார்டீசியன் கோட்டுச் சமன்பாடுகளில் ஒரு திசைக் கூறு பூச்சியமாக இருப்பதால் அந்த ஆயம் தனியே நிலையாகக் கொடுக்கப்படும். முதலாம் கோட்டில் «z=1»; இரண்டாம் கோட்டில் «y=2». ஒவ்வொரு கோட்டையும் தனித்துணையலகில் எழுதுக. நிலையான ஆயங்களின் சமன்பாடுகளை முதலில் சமப்படுத்தி, பின்னர் x ஆயங்களைச் சரிபார்க்க. அச்சரிபார்ப்பு சந்திப்பை உறுதி செய்கிறது.",
    "checkEn": "The values «s=1» and «t=0» give «x=6», «y=2», «z=1» on both lines. This point satisfies both original sets of equations.",
    "checkTa": "«s=1», «t=0» எனில் இரு கோடுகளிலும் «x=6», «y=2», «z=1». இப்புள்ளி கொடுத்த இரு சமன்பாட்டுத் தொகுப்புகளையும் நிறைவு செய்கிறது.",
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
    "checkEn": "The vector «(2,-3,6)» is perpendicular to both directions and has length 7. Its dot product with «(1,-2,1)» is 14. The projection length is therefore 2, independent of the scale used for the normal.",
    "checkTa": "«(2,-3,6)» இரு திசைகளுக்கும் செங்குத்தானது; நீளம் 7. «(1,-2,1)» உடனான திசையிலிப் பெருக்கல் 14. எனவே வீழல் நீளம் 2; செங்குத்து வெக்டரின் அளவுமாற்றத்தைப் பொறுத்ததல்ல.",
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
    "planTa": "புதிய புள்ளி வழியாகச் செல்லும் இணைகோட்டின் திசை வெக்டர் கொடுத்த கோட்டின் திசையே. மீச்சிறு தொலைவிற்கு புதிய புள்ளியிலிருந்து கொடுத்த கோட்டின் ஒரு புள்ளியை இணைக்க. இணைப்பு வெக்டரும் பொது திசையும் இணைகரத்தை உருவாக்குகின்றன. வெக்டர் பெருக்கலின் எண்ணளவு அதன் பரப்பு, அதாவது அடிப்பக்க நீளத்தையும் செங்குத்து உயரத்தையும் பெருக்கிய மதிப்பு. திசை நீளத்தால் வகுத்தால் உயரம் கிடைக்கும்.",
    "checkEn": "The cross product «(-3,-5,-7)» has magnitude «\\sqrt{83}». Its dot product with the common direction «(1,-2,1)» is «-3+10-7=0», confirming perpendicularity. The distance is «\\dfrac{\\sqrt{83}}{\\sqrt6}».",
    "checkTa": "«(-3,-5,-7)» என்ற வெக்டர் பெருக்கலின் எண்ணளவு «\\sqrt{83}». பொதுத் திசை «(1,-2,1)» உடனான திசையிலிப் பெருக்கல் «-3+10-7=0»; செங்குத்து உறுதியாகிறது. தொலைவு «\\dfrac{\\sqrt{83}}{\\sqrt6}».",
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
    "checkEn": "Substituting «H=(1,6,0)» into the given ratios gives 1 in every case. Also «\\overrightarrow{PH}=(-4,2,-2)», and «\\begin{aligned}\\overrightarrow{PH}\\cdot(2,3,-1)&=-8+6+2\\\\&=0\\end{aligned}». Both the incidence and perpendicularity conditions hold.",
    "checkTa": "«H=(1,6,0)»-ஐக் கொடுத்த விகிதங்களில் பிரதியிட்டால் மூன்றிலும் 1 கிடைக்கும். மேலும் «\\overrightarrow{PH}=(-4,2,-2)», «\\begin{aligned}\\overrightarrow{PH}\\cdot(2,3,-1)&=-8+6+2\\\\&=0\\end{aligned}». கோட்டில் அமைதலும் செங்குத்து நிபந்தனையும் நிறைவேறுகின்றன.",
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
  },
  "g12-ch6-ex6.6-q1": {
    "diagram": null,
    "planEn": "Direction ratios 3, «-4», 5 tell us the direction of a normal to the plane, but not its length. Divide this normal by its magnitude to get a unit normal. The dot product of a position vector with a unit normal is its signed projection along that normal. Every point on the plane has the same projection. The textbook takes the normal to point from the origin towards the plane.",
    "planTa": "3, «-4», 5 என்ற திசை விகிதங்கள் தளத்தின் செங்குத்துத் திசையைக் குறிக்கின்றன; அதன் நீளத்தைக் குறிக்கவில்லை. செங்குத்து வெக்டரை அதன் எண்ணளவால் வகுத்து அலகு செங்குத்து வெக்டரைப் பெறுக. நிலை வெக்டருக்கும் அலகு செங்குத்து வெக்டருக்கும் இடையிலான திசையிலிப் பெருக்கல் அந்தத் திசையில் குறியுடன் கூடிய வீழலைத் தரும். தளத்தின் எல்லாப் புள்ளிகளுக்கும் இவ்வீழல் ஒன்றே. பாடநூலில் செங்குத்துத் திசை ஆதியிலிருந்து தளத்தை நோக்கியதாகக் கொள்ளப்படுகிறது.",
    "checkEn": "The unit normal has squared length «\\dfrac{9+16+25}{50}=1». The perpendicular foot is 7 times the unit normal, so its distance from the origin is 7. If the direction is merely a normal and the side is not fixed, the opposite signed projection «-7» gives another plane at the same distance.",
    "checkTa": "அலகு செங்குத்து வெக்டரின் நீள வர்க்கம் «\\dfrac{9+16+25}{50}=1». செங்குத்தின் அடியின் நிலை வெக்டர் அலகு செங்குத்து வெக்டரின் 7 மடங்கு; அதன் தொலைவு 7. தளம் எந்தப் பக்கத்தில் உள்ளது என்று குறிப்பிடாமல் ஒரு செங்குத்துத் திசையை மட்டும் கொடுத்தால் «-7» என்ற வீழலும் அதே தொலைவிலுள்ள மற்றொரு தளத்தைத் தரும்.",
    "steps": [
      {
        "m": 1,
        "en": "Find the magnitude and unit normal.",
        "ta": "செங்குத்து வெக்டரின் எண்ணளவையும் அலகு வெக்டரையும் காண்க.",
        "math": [
          "\\mathbf n=(3,-4,5)",
          "|\\mathbf n|=\\sqrt{9+16+25}=5\\sqrt2",
          "\\hat{\\mathbf n}=\\dfrac{(3,-4,5)}{5\\sqrt2}"
        ]
      },
      {
        "m": 1,
        "en": "Use the normal form of the plane at distance 7.",
        "ta": "7 அலகுகள் தொலைவிலுள்ள தளத்தின் செங்குத்து வடிவத்தைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf r\\cdot\\hat{\\mathbf n}=7",
          "\\mathbf r\\cdot\\dfrac{(3,-4,5)}{5\\sqrt2}=7"
        ]
      }
    ],
    "historical": {
      "session": "March 2023",
      "question": "26",
      "marks": 2
    }
  },
  "g12-ch6-ex6.6-q2": {
    "diagram": null,
    "planEn": "The coefficients of x, y and z in a Cartesian plane equation form a normal vector. Its magnitude is the square root of the sum of their squares. Dividing the vector by this magnitude produces a unit normal; its components are the direction cosines. Divide both sides of the original plane equation by the same magnitude. The right-hand side of this unit-normal equation is the signed projection of every point on the plane, and its absolute value is the perpendicular distance from the origin.",
    "planTa": "தளத்தின் கார்டீசியன் சமன்பாட்டில் x,y,z-ன் கெழுக்கள் செங்குத்து வெக்டரின் கூறுகளாகும். அவற்றின் வர்க்கக் கூட்டுத்தொகையின் வர்க்கமூலமே எண்ணளவு. வெக்டரை இந்த எண்ணளவால் வகுத்தால் அலகு செங்குத்து வெக்டர் கிடைக்கும்; அதன் கூறுகளே திசைக்கொசைன்கள். கொடுத்த சமன்பாட்டின் இரு பக்கங்களையும் அதே எண்ணளவால் வகுக்க. அலகுச் செங்குத்து வடிவத்தின் வலப்பக்கம் தளத்தின் ஒவ்வொரு புள்ளியின் குறியுள்ள வீழலாகும்; அதன் தனிமதிப்பே ஆதியிலிருந்து செங்குத்துத் தொலைவு.",
    "checkEn": "The squared direction cosines add to «\\dfrac{144+9+16}{169}=1». The point 5 times the unit normal satisfies the original equation, and its distance from the origin is 5.",
    "checkTa": "திசைக்கொசைன்களின் வர்க்கக் கூட்டுத்தொகை «\\dfrac{144+9+16}{169}=1». அலகு செங்குத்து வெக்டரின் 5 மடங்காகிய புள்ளி கொடுத்த சமன்பாட்டை நிறைவு செய்கிறது; ஆதியிலிருந்து அதன் தொலைவு 5.",
    "steps": [
      {
        "m": 1,
        "en": "Read the normal from the coefficients.",
        "ta": "கெழுக்களிலிருந்து செங்குத்து வெக்டரைப் பெறுக.",
        "math": [
          "\\mathbf n=(12,3,-4)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate its magnitude.",
        "ta": "அதன் எண்ணளவைக் காண்க.",
        "math": [
          "|\\mathbf n|=\\sqrt{12^2+3^2+(-4)^2}=13"
        ]
      },
      {
        "m": 1,
        "en": "Find the direction cosines.",
        "ta": "திசைக்கொசைன்களைக் காண்க.",
        "math": [
          "(l,m,n)=\\left(\\dfrac{12}{13},\\dfrac3{13},-\\dfrac4{13}\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Write the non-parametric vector equation in unit-normal form.",
        "ta": "துணையலகற்ற வெக்டர் சமன்பாட்டை அலகு செங்குத்து வடிவில் எழுதுக.",
        "math": [
          "\\mathbf r\\cdot\\dfrac{(12,3,-4)}{13}=\\dfrac{65}{13}=5"
        ]
      },
      {
        "m": 1,
        "en": "Take the absolute value to obtain the distance.",
        "ta": "தனிமதிப்பைக் கொண்டு தொலைவைக் காண்க.",
        "math": [
          "d=\\dfrac{|65|}{13}=5"
        ]
      }
    ]
  },
  "g12-ch6-ex6.6-q3": {
    "diagram": null,
    "planEn": "The plane contains a fixed point P with position vector p. If r is any position vector on the plane, the displacement «\\mathbf r-\\mathbf p» lies within the plane and is perpendicular to the given normal n. Their dot product is therefore zero. Rearranging gives a constant on the right; expand the dot product in coordinates to obtain the Cartesian equation.",
    "planTa": "தளத்தில் p என்ற நிலை வெக்டரைக் கொண்ட நிலைப்புள்ளி P உள்ளது. தளத்தின் ஏதேனும் புள்ளியின் நிலை வெக்டர் r எனில் «\\mathbf r-\\mathbf p» என்ற இடப்பெயர்ச்சி தளத்தில் அமைந்து கொடுத்த செங்குத்து வெக்டர் n-க்குச் செங்குத்தாகும். எனவே அவற்றின் திசையிலிப் பெருக்கல் பூச்சியம். சமன்பாட்டை மாற்றி மாறிலியை வலப்பக்கத்தில் பெறுக; திசையிலிப் பெருக்கலை ஆய வடிவில் விரித்தால் கார்டீசியன் சமன்பாடு கிடைக்கும்.",
    "checkEn": "Substitute «P=(2,6,3)»: «2+18+15=35». The plane passes through the required point and its coefficient vector «(1,3,5)» is the required normal.",
    "checkTa": "«P=(2,6,3)»-ஐப் பிரதியிட்டால் «2+18+15=35». தளம் கொடுத்த புள்ளி வழியாகச் செல்கிறது; அதன் கெழு வெக்டர் «(1,3,5)» கொடுத்த செங்குத்து வெக்டரே.",
    "steps": [
      {
        "m": 1,
        "en": "Identify the point and the given normal.",
        "ta": "கொடுத்த புள்ளியின் நிலை வெக்டரையும் செங்குத்து வெக்டரையும் எழுதுக.",
        "math": [
          "\\mathbf p=(2,6,3),\\quad\\mathbf n=(1,3,5)"
        ]
      },
      {
        "m": 1,
        "en": "Use the point-normal equation and find the constant.",
        "ta": "புள்ளி–செங்குத்து வடிவைப் பயன்படுத்தி மாறிலியைக் காண்க.",
        "math": [
          "(\\mathbf r-\\mathbf p)\\cdot\\mathbf n=0",
          "\\mathbf p\\cdot\\mathbf n=2+18+15=35"
        ]
      },
      {
        "m": 1,
        "en": "Write both forms of the equation.",
        "ta": "இரு வடிவச் சமன்பாடுகளையும் எழுதுக.",
        "math": [
          "\\mathbf r\\cdot(1,3,5)=35",
          "x+3y+5z=35"
        ]
      }
    ],
    "historical": {
      "session": "July 2024",
      "question": "36",
      "marks": 3
    }
  },
  "g12-ch6-ex6.6-q4": {
    "diagram": null,
    "planEn": "Equal angles with the positive coordinate axes mean equal direction cosines, so all three components of the normal are equal. Call the common component k. Its magnitude is given as «3\\sqrt3», and the English question specifies acute angles, making k positive. Any nonzero multiple of a normal gives the same plane direction. Use the simpler normal «(1,1,1)» with the given point.",
    "planTa": "நேர்ம ஆய அச்சுகளுடன் சம கோணங்கள் ஏற்படுவதால் திசைக்கொசைன்கள் சமம்; செங்குத்து வெக்டரின் மூன்று கூறுகளும் சமம். பொதுக் கூறு k என்க. எண்ணளவு «3\\sqrt3» எனக் கொடுக்கப்பட்டுள்ளது; ஆங்கில வினாவில் குறுங்கோணங்கள் என்பதால் k நேர்மம். செங்குத்து வெக்டரின் பூச்சியமற்ற எந்த மடங்கும் அதே தளத் திசையைத் தரும். எளிய செங்குத்து வெக்டர் «(1,1,1)»-ஐயும் கொடுத்த புள்ளியையும் பயன்படுத்துக.",
    "checkEn": "The vector «(3,3,3)» has magnitude «3\\sqrt3» and its direction cosines are all «\\dfrac{1}{\\sqrt3}». The point «(-1,1,2)» gives «-1+1+2=2». The Tamil prompt also allows the opposite normal; it produces the same plane equation.",
    "checkTa": "«(3,3,3)» என்ற வெக்டரின் எண்ணளவு «3\\sqrt3»; அதன் மூன்று திசைக்கொசைன்களும் «\\dfrac{1}{\\sqrt3}». «(-1,1,2)»-ஐப் பிரதியிட்டால் «-1+1+2=2». தமிழ் வினாவின்படி எதிர்த்திசைச் செங்குத்தையும் கொள்ளலாம்; அதுவும் அதே தளச் சமன்பாட்டைத் தரும்.",
    "steps": [
      {
        "m": 1,
        "en": "Represent the equal components and use the given magnitude.",
        "ta": "சம கூறுகளை எழுதிக் கொடுத்த எண்ணளவைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf n=(k,k,k)",
          "|\\mathbf n|=\\sqrt{3k^2}=3\\sqrt3",
          "|k|=3"
        ]
      },
      {
        "m": 1,
        "en": "Take the positive normal and simplify its direction.",
        "ta": "நேர்ம செங்குத்தை எடுத்து அதன் திசையை எளிமைப்படுத்துக.",
        "math": [
          "\\mathbf n=(3,3,3)\\parallel(1,1,1)",
          "(-1,1,2)\\cdot(1,1,1)=2"
        ]
      },
      {
        "m": 1,
        "en": "Write the vector and Cartesian equations.",
        "ta": "வெக்டர் மற்றும் கார்டீசியன் சமன்பாடுகளை எழுதுக.",
        "math": [
          "\\mathbf r\\cdot(1,1,1)=2",
          "x+y+z=2"
        ]
      }
    ]
  },
  "g12-ch6-ex6.6-q5": {
    "diagram": null,
    "planEn": "An intercept is the signed coordinate where the plane meets an axis. A point on the x-axis has «y=z=0»; similarly, a point on the y-axis has «x=z=0», and a point on the z-axis has «x=y=0». Set the other two coordinates to zero one at a time and solve the remaining equation. A negative intercept lies on the negative side of that axis and must not be made positive.",
    "planTa": "வெட்டுத்துண்டு என்பது தளம் ஓர் அச்சை வெட்டும் புள்ளியின் குறியுடன் கூடிய ஆயமாகும். x அச்சில் «y=z=0»; y அச்சில் «x=z=0»; z அச்சில் «x=y=0». ஒவ்வோர் அச்சுக்கும் மற்ற இரு ஆயங்களைப் பூச்சியமாக்கி மீதமுள்ள சமன்பாட்டைத் தீர்க்க. எதிர்ம வெட்டுத்துண்டு அந்த அச்சின் எதிர்மப் பகுதியில் அமைவதால் அதன் குறியை மாற்ற வேண்டாம்.",
    "checkEn": "Substitute the intercept points «(2,0,0)», «(0,3,0)» and «(0,0,-4)». Each gives 12 on the left of the plane equation. The intercept form is «\\dfrac{x}{2}+\\dfrac{y}{3}-\\dfrac{z}{4}=1».",
    "checkTa": "வெட்டுப்புள்ளிகள் «(2,0,0)», «(0,3,0)», «(0,0,-4)» ஆகியவற்றைப் பிரதியிடுக. ஒவ்வொன்றும் தளச் சமன்பாட்டின் இடப்பக்கத்தில் 12-ஐத் தருகிறது. வெட்டுத்துண்டு வடிவம் «\\dfrac{x}{2}+\\dfrac{y}{3}-\\dfrac{z}{4}=1».",
    "steps": [
      {
        "m": 1,
        "en": "Expand the vector equation and set y=z=0.",
        "ta": "வெக்டர் சமன்பாட்டை விரித்து y=z=0 என்க.",
        "math": [
          "6x+4y-3z=12",
          "6x=12\\Rightarrow x=2"
        ]
      },
      {
        "m": 1,
        "en": "Set x=z=0 to find the y-intercept.",
        "ta": "x=z=0 என வைத்து y வெட்டுத்துண்டைக் காண்க.",
        "math": [
          "4y=12\\Rightarrow y=3"
        ]
      },
      {
        "m": 1,
        "en": "Set x=y=0 and keep the negative z-intercept.",
        "ta": "x=y=0 என வைத்து எதிர்ம z வெட்டுத்துண்டைக் காண்க.",
        "math": [
          "-3z=12\\Rightarrow z=-4",
          "(a,b,c)=(2,3,-4)"
        ]
      }
    ]
  },
  "g12-ch6-ex6.6-q6": {
    "diagram": null,
    "planEn": "The plane meets the three coordinate axes at A, B and C. Name their signed intercepts a, b and c. Because each point lies on an axis, two of its coordinates are zero. The centroid of a triangle is the average of its three vertex position vectors; hence its coordinates are «\\dfrac a3», «\\dfrac b3» and «\\dfrac c3». Compare this with the given centroid, then use the plane's intercept equation. The intercepts are nonzero for a genuine triangle with three distinct axis intersections.",
    "planTa": "தளம் மூன்று ஆய அச்சுகளையும் A,B,C என்ற புள்ளிகளில் வெட்டுகிறது. அவற்றின் குறியுள்ள வெட்டுத்துண்டுகள் a,b,c என்க. ஒவ்வொரு புள்ளியும் ஓர் அச்சில் அமைவதால் அதன் மற்ற இரு ஆயங்கள் பூச்சியம். முக்கோணத்தின் நடுக்கோட்டு மையம் மூன்று முனைகளின் நிலை வெக்டர்களின் சராசரி; அதன் ஆயங்கள் «\\dfrac a3»,«\\dfrac b3»,«\\dfrac c3». கொடுத்த மைய ஆயங்களுடன் ஒப்பிட்டுத் தளத்தின் வெட்டுத்துண்டு வடிவைப் பயன்படுத்துக. மூன்று தனித்த அச்சுச் சந்திப்புகளால் அமையும் முக்கோணத்திற்கு வெட்டுத்துண்டுகள் பூச்சியமற்றவை.",
    "checkEn": "The three vertices are «(3u,0,0)», «(0,3v,0)», «(0,0,3w)». Substituting any one into «\\dfrac{x}{u}+\\dfrac{y}{v}+\\dfrac{z}{w}» gives 3. Their centroid is exactly «(u,v,w)».",
    "checkTa": "மூன்று முனைகள் «(3u,0,0)», «(0,3v,0)», «(0,0,3w)». ஏதேனும் ஒன்றை «\\dfrac{x}{u}+\\dfrac{y}{v}+\\dfrac{z}{w}»-ல் பிரதியிட்டால் 3 கிடைக்கும். அவற்றின் நடுக்கோட்டு மையம் «(u,v,w)» ஆகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Name the axis intercepts and write the triangle vertices.",
        "ta": "அச்சு வெட்டுத்துண்டுகளுக்குப் பெயரிட்டு முக்கோண முனைகளை எழுதுக.",
        "math": [
          "A=(a,0,0),\\quad B=(0,b,0)",
          "C=(0,0,c)"
        ]
      },
      {
        "m": 1,
        "en": "Apply the centroid formula.",
        "ta": "நடுக்கோட்டு மையச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "(u,v,w)=\\left(\\dfrac a3,\\dfrac b3,\\dfrac c3\\right)",
          "a=3u,\\quad b=3v,\\quad c=3w"
        ]
      },
      {
        "m": 1,
        "en": "Substitute into the intercept form and simplify.",
        "ta": "வெட்டுத்துண்டு வடிவில் பிரதியிட்டு எளிமைப்படுத்துக.",
        "math": [
          "\\dfrac xa+\\dfrac yb+\\dfrac zc=1",
          "\\dfrac{x}{3u}+\\dfrac{y}{3v}+\\dfrac{z}{3w}=1",
          "\\dfrac xu+\\dfrac yv+\\dfrac zw=3"
        ]
      }
    ]
  },
  "g12-ch6-ex6.7-q1": {
    "diagram": null,
    "planEn": "The required plane is parallel to two lines. Read the direction ratios of both lines from their Cartesian denominators. These directions are independent, so their cross product is a nonzero vector perpendicular to both and is a normal to the required plane. Simplify its components by a common nonzero factor. Finally, use the point through which the plane passes to find the equation's constant.",
    "planTa": "தேவையான தளம் இரு கோடுகளுக்கு இணையாக உள்ளது. அவற்றின் கார்டீசியன் விகிதங்களின் பகுதிகளிலிருந்து திசை விகிதங்களைப் பெறுக. இரு திசைகளும் சார்பற்றவை என்பதால் அவற்றின் வெக்டர் பெருக்கல் பூச்சியமற்றதாகவும் இரண்டிற்கும் செங்குத்தாகவும் அமையும்; அதுவே தேவையான தளத்தின் செங்குத்து வெக்டர். பொதுவான பூச்சியமற்ற காரணியால் கூறுகளை எளிமைப்படுத்துக. தளம் செல்லும் புள்ளியைக் கொண்டு சமன்பாட்டின் மாறிலியைக் காண்க.",
    "checkEn": "The normal «(1,-2,4)» gives dot products «2-6+4=0» and «2+10-12=0» with the line directions. At «(2,3,6)», the Cartesian left side equals «2-6+24=20». Both requirements hold.",
    "checkTa": "«(1,-2,4)» என்ற செங்குத்து வெக்டரின் இரு கோட்டுத் திசைகளுடனான திசையிலிப் பெருக்கல்கள் «2-6+4=0» மற்றும் «2+10-12=0». «(2,3,6)»-ல் கார்டீசியன் இடப்பக்கம் «2-6+24=20». இரு நிபந்தனைகளும் நிறைவேறுகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Extract both direction vectors and the given point.",
        "ta": "இரு திசை வெக்டர்களையும் கொடுத்த புள்ளியையும் எழுதுக.",
        "math": [
          "\\mathbf u=(2,3,1),\\quad\\mathbf v=(2,-5,-3)",
          "\\mathbf p=(2,3,6)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the cross product.",
        "ta": "வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(-9+5,2+6,-10-6)",
          "=(-4,8,-16)"
        ]
      },
      {
        "m": 1,
        "en": "Choose the simplified normal.",
        "ta": "எளிமையான செங்குத்து வெக்டரைத் தேர்வு செய்க.",
        "math": [
          "\\mathbf n=(1,-2,4)"
        ]
      },
      {
        "m": 1,
        "en": "Use the point-normal equation to find the constant.",
        "ta": "புள்ளி–செங்குத்து வடிவில் மாறிலியைக் காண்க.",
        "math": [
          "\\mathbf r\\cdot\\mathbf n=\\mathbf p\\cdot\\mathbf n",
          "\\mathbf p\\cdot\\mathbf n=2-6+24=20"
        ]
      },
      {
        "m": 1,
        "en": "Write the non-parametric vector and Cartesian equations.",
        "ta": "துணையலகற்ற வெக்டர் மற்றும் கார்டீசியன் சமன்பாடுகளை எழுதுக.",
        "math": [
          "\\mathbf r\\cdot(1,-2,4)=20",
          "x-2y+4z=20"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "47A",
      "marks": 5
    }
  },
  "g12-ch6-ex6.7-q2": {
    "diagram": null,
    "planEn": "Because the plane contains two given points P and Q, their connecting vector lies in the required plane. Two planes are perpendicular when their normal vectors are perpendicular. The given plane has normal «(2,6,6)». The required normal must be perpendicular both to PQ and to this given normal. The cross product enforces both conditions at once. Use either point to fix the constant.",
    "planTa": "தேவையான தளம் கொடுத்த P,Q என்ற இரு புள்ளிகளைக் கொண்டிருப்பதால் அவற்றை இணைக்கும் வெக்டர் தளத்தில் அமைந்துள்ளது. இரு தளங்கள் செங்குத்தாக இருந்தால் அவற்றின் செங்குத்து வெக்டர்கள் ஒன்றுக்கொன்று செங்குத்தாகும். கொடுத்த தளத்தின் செங்குத்து வெக்டர் «(2,6,6)». தேவையான செங்குத்து வெக்டர் PQ-க்கும் கொடுத்த செங்குத்து வெக்டருக்கும் செங்குத்தாக வேண்டும். வெக்டர் பெருக்கல் இவ்விரு நிபந்தனைகளையும் நிறைவு செய்கிறது. ஏதேனும் ஒரு புள்ளியைக் கொண்டு மாறிலியைக் காண்க.",
    "checkEn": "At P the left side is «6+8-5=9», and at Q it is «27+12-30=9». The dot product of the normals is «6+24-30=0», so the planes are perpendicular.",
    "checkTa": "P-ல் இடப்பக்கம் «6+8-5=9»; Q-ல் «27+12-30=9». செங்குத்து வெக்டர்களின் திசையிலிப் பெருக்கல் «6+24-30=0»; எனவே தளங்கள் ஒன்றுக்கொன்று செங்குத்தானவை.",
    "steps": [
      {
        "m": 1,
        "en": "Form the connecting direction and read the given normal.",
        "ta": "இணைப்பு வெக்டரையும் கொடுத்த செங்குத்து வெக்டரையும் காண்க.",
        "math": [
          "\\mathbf u=(9-2,3-2,6-1)=(7,1,5)",
          "\\mathbf v=(2,6,6)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the cross product and simplify.",
        "ta": "வெக்டர் பெருக்கலைக் கண்டு எளிமைப்படுத்துக.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(-24,-32,40)",
          "\\mathbf n=(3,4,-5)"
        ]
      },
      {
        "m": 1,
        "en": "Find the constant using either given point and write both equations.",
        "ta": "கொடுத்த புள்ளிகளில் ஒன்றைக் கொண்டு மாறிலியைக் கண்டு இரு சமன்பாடுகளையும் எழுதுக.",
        "math": [
          "\\mathbf n\\cdot(2,2,1)=6+8-5=9",
          "\\mathbf r\\cdot(3,4,-5)=9",
          "3x+4y-5z=9"
        ]
      }
    ]
  },
  "g12-ch6-ex6.7-q3": {
    "diagram": null,
    "planEn": "Use «P=(2,2,1)» as the base point. The vector from P to the other point lies within the plane. A direction parallel to the given line lies in the plane's direction space too. Moving independently along both vectors with parameters s and t describes every point of the plane because the vectors are not parallel. Their cross product gives the normal needed for the Cartesian equation. Either direction can be reversed without changing the plane.",
    "planTa": "«P=(2,2,1)»-ஐ அடிப்புள்ளியாகக் கொள்க. P-லிருந்து மற்ற புள்ளிக்கான வெக்டர் தளத்தில் அமைகிறது. கொடுத்த கோட்டிற்கு இணையான திசையும் தளத் திசையாகும். இவ்விரு வெக்டர்களும் இணை அல்லாததால் s,t என்ற தனித்துணையலகுகள் வழியாக நகர்ந்து தளத்தின் எல்லாப் புள்ளிகளையும் பெறலாம். கார்டீசியன் சமன்பாட்டிற்கான செங்குத்து வெக்டரை அவற்றின் வெக்டர் பெருக்கலால் காண்க. எந்தத் திசையைத் திருப்பினாலும் தளம் மாறாது.",
    "checkEn": "The parametric form gives the two required points when «(s,t)=(0,0)» and «(1,0)». Its normal gives zero dot product with both directions. Substituting the base point into «12x-11y-16z» gives «-14».",
    "checkTa": "«(s,t)=(0,0)», «(1,0)» எனில் துணையலகு வடிவம் கொடுத்த இரு புள்ளிகளையும் தருகிறது. செங்குத்து வெக்டருடன் இரு திசைகளின் திசையிலிப் பெருக்கல்களும் பூச்சியம். அடிப்புள்ளியை «12x-11y-16z»-ல் பிரதியிட்டால் «-14» கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Choose the base point and the first in-plane direction.",
        "ta": "அடிப்புள்ளியையும் முதல் தளத் திசையையும் காண்க.",
        "math": [
          "\\mathbf p=(2,2,1)",
          "\\mathbf u=(1-2,-2-2,3-1)=(-1,-4,2)"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the given line's points in a convenient order.",
        "ta": "கொடுத்த கோட்டின் புள்ளிகளை வசதியான வரிசையில் கழிக்க.",
        "math": [
          "\\mathbf v=(2-(-1),1-5,-3-(-8))",
          "=(3,-4,5)"
        ]
      },
      {
        "m": 1,
        "en": "Write the two-parameter vector equation.",
        "ta": "இரு துணையலகு வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\begin{aligned}\\mathbf r&=(2,2,1)+s(-1,-4,2)\\\\&\\quad+t(3,-4,5)\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the normal from the cross product.",
        "ta": "வெக்டர் பெருக்கலால் செங்குத்து வெக்டரைக் காண்க.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(-12,11,16)",
          "\\mathbf n=(12,-11,-16)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the constant and obtain the Cartesian equation.",
        "ta": "மாறிலியைக் கண்டு கார்டீசியன் சமன்பாட்டைப் பெறுக.",
        "math": [
          "\\mathbf n\\cdot\\mathbf p=24-22-16=-14",
          "12x-11y-16z=-14"
        ]
      }
    ]
  },
  "g12-ch6-ex6.7-q4": {
    "diagram": null,
    "planEn": "This question combines two geometric conditions. Since the required plane is perpendicular to the given plane, their normals have zero dot product. Since it is parallel to the given line, the new normal is also perpendicular to that line's direction. Take the cross product of the given plane's normal and the line direction to satisfy both conditions. Use the required point to find the constant.",
    "planTa": "இவ்வினா இரு வடிவியல் நிபந்தனைகளை இணைக்கிறது. தேவையான தளம் கொடுத்த தளத்திற்குச் செங்குத்தாக இருப்பதால் அவற்றின் செங்குத்து வெக்டர்களின் திசையிலிப் பெருக்கல் பூச்சியம். அது கொடுத்த கோட்டிற்கு இணையாக இருப்பதால் புதிய செங்குத்து வெக்டர் அக்கோட்டின் திசைக்கும் செங்குத்து. கொடுத்த தளத்தின் செங்குத்து வெக்டரையும் கோட்டின் திசையையும் வெக்டர் பெருக்கல் செய்து இரு நிபந்தனைகளையும் நிறைவு செய்க. கொடுத்த புள்ளியால் மாறிலியைக் காண்க.",
    "checkEn": "«(1,10,7)» dotted with «(1,2,-3)» gives «1+20-21=0»; dotted with «(3,-1,1)» gives «3-10+7=0». The given point satisfies «1-20+28=9».",
    "checkTa": "«(1,10,7)» மற்றும் «(1,2,-3)» ஆகியவற்றின் திசையிலிப் பெருக்கல் «1+20-21=0»; «(3,-1,1)» உடன் «3-10+7=0». கொடுத்த புள்ளி «1-20+28=9» என்பதை நிறைவு செய்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Read the normal of the given plane.",
        "ta": "கொடுத்த தளத்தின் செங்குத்து வெக்டரைப் பெறுக.",
        "math": [
          "\\mathbf u=(1,2,-3)"
        ]
      },
      {
        "m": 1,
        "en": "Read the line direction from the denominators.",
        "ta": "பகுதிகளிலிருந்து கோட்டுத் திசையைப் பெறுக.",
        "math": [
          "\\mathbf v=(3,-1,1)"
        ]
      },
      {
        "m": 1,
        "en": "Take their cross product and choose a simplified normal.",
        "ta": "இவற்றின் வெக்டர் பெருக்கலைக் கண்டு எளிய செங்குத்தைத் தேர்வு செய்க.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(-1,-10,-7)",
          "\\mathbf n=(1,10,7)"
        ]
      },
      {
        "m": 1,
        "en": "Use the point (1,−2,4) to calculate the constant.",
        "ta": "(1,−2,4) என்ற புள்ளியால் மாறிலியைக் காண்க.",
        "math": [
          "\\mathbf p\\cdot\\mathbf n=1-20+28=9"
        ]
      },
      {
        "m": 1,
        "en": "Write both required equations.",
        "ta": "தேவையான இரு சமன்பாடுகளையும் எழுதுக.",
        "math": [
          "\\mathbf r\\cdot(1,10,7)=9",
          "x+10y+7z=9"
        ]
      }
    ],
    "historical": {
      "session": "March 2026",
      "question": "47B",
      "marks": 5
    }
  },
  "g12-ch6-ex6.7-q5": {
    "diagram": null,
    "planEn": "A plane that contains a line must contain its base point and allow motion along its direction. The required plane is perpendicular to the given plane, so the given plane's normal can serve as a second direction within the required plane. These two independent directions and the line's base point give the parametric form. Take their cross product for the new normal, and dot the base point with it to obtain the constant.",
    "planTa": "ஒரு கோட்டை உள்ளடக்கிய தளம் அக்கோட்டின் அடிப்புள்ளியைக் கொண்டிருந்து அதன் திசையில் நகர்வதை அனுமதிக்க வேண்டும். தேவையான தளம் கொடுத்த தளத்திற்குச் செங்குத்தாக இருப்பதால் கொடுத்த தளத்தின் செங்குத்து வெக்டரைத் தேவையான தளத்தின் இரண்டாம் திசையாகப் பயன்படுத்தலாம். இவ்விரு சார்பற்ற திசைகளும் கோட்டின் அடிப்புள்ளியும் துணையலகு வடிவைத் தருகின்றன. வெக்டர் பெருக்கலால் புதிய செங்குத்தைக் கண்டு அடிப்புள்ளியுடன் திசையிலிப் பெருக்கல் செய்து மாறிலியைப் பெறுக.",
    "checkEn": "Setting the second parameter t to zero gives exactly the original line, so the entire line is contained in the plane. The new normal dotted with the original plane's normal is «9-4-5=0». Substitution of «(1,-1,3)» gives «9+2-15=-4».",
    "checkTa": "இரண்டாம் துணையலகு «t=0» எனில் கொடுத்த கோடு முழுமையாகக் கிடைக்கும்; எனவே கோடு தளத்தில் உள்ளது. புதிய செங்குத்து வெக்டருக்கும் கொடுத்த தளத்தின் செங்குத்து வெக்டருக்கும் இடையிலான திசையிலிப் பெருக்கல் «9-4-5=0». «(1,-1,3)»-ஐப் பிரதியிட்டால் «9+2-15=-4» கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Read the base point and direction of the contained line.",
        "ta": "உள்ளடங்கிய கோட்டின் அடிப்புள்ளியையும் திசையையும் எழுதுக.",
        "math": [
          "\\mathbf p=(1,-1,3),\\quad\\mathbf u=(2,-1,4)"
        ]
      },
      {
        "m": 1,
        "en": "Use the given plane's normal as the second direction.",
        "ta": "கொடுத்த தளத்தின் செங்குத்தை இரண்டாம் திசையாகப் பயன்படுத்துக.",
        "math": [
          "\\mathbf v=(1,2,1)"
        ]
      },
      {
        "m": 1,
        "en": "Write the parametric vector equation of the plane.",
        "ta": "தளத்தின் துணையலகு வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\begin{aligned}\\mathbf r&=(1,-1,3)+s(2,-1,4)\\\\&\\quad+t(1,2,1)\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Compute and simplify the new normal.",
        "ta": "புதிய செங்குத்து வெக்டரைக் கண்டு எளிமைப்படுத்துக.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(-9,2,5)",
          "\\mathbf n=(9,-2,-5)"
        ]
      },
      {
        "m": 1,
        "en": "Find the constant and write the Cartesian equation.",
        "ta": "மாறிலியைக் கண்டு கார்டீசியன் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf p\\cdot\\mathbf n=9+2-15=-4",
          "9x-2y-5z=-4"
        ]
      }
    ],
    "historical": {
      "session": "March 2023",
      "question": "45A",
      "marks": 5
    }
  },
  "g12-ch6-ex6.7-q6": {
    "diagram": null,
    "planEn": "Three noncollinear points determine a unique plane. Choose the first as base point P; subtract its position vector from the other two to get two nonparallel in-plane directions. Any point of the plane is reached by independent multiples of these directions. Their cross product is perpendicular to the whole plane. Scale the cross product to simpler integer components, use the base point for the constant, and write the vector and Cartesian forms.",
    "planTa": "ஒரே கோட்டில் அமையாத மூன்று புள்ளிகள் ஒரே ஒரு தளத்தை நிர்ணயிக்கின்றன. முதற்புள்ளியை P என்ற அடிப்புள்ளியாகக் கொண்டு மற்ற இரு புள்ளிகளின் நிலை வெக்டர்களிலிருந்து அதைக் கழிக்க; இரு இணை அல்லாத தளத் திசைகள் கிடைக்கும். அவற்றின் தனித்தனி மடங்குகள் மூலம் தளத்தின் எந்தப் புள்ளியையும் அடையலாம். அவற்றின் வெக்டர் பெருக்கல் முழுத் தளத்திற்கும் செங்குத்து. எளிய முழு எண் கூறுகள் அமைய அளவுமாற்றி அடிப்புள்ளியால் மாறிலியைக் கண்டு வெக்டர், கார்டீசியன் வடிவங்களை எழுதுக.",
    "checkEn": "All three given points give 16 in «2x+3y+4z»: «6+18-8=16»; «-2-6+24=16»; «12+12-8=16». The nonzero cross product confirms that the directions are independent and the plane is unique.",
    "checkTa": "கொடுத்த மூன்று புள்ளிகளும் «2x+3y+4z»-ல் 16-ஐத் தருகின்றன: «6+18-8=16»; «-2-6+24=16»; «12+12-8=16». பூச்சியமற்ற வெக்டர் பெருக்கல் திசைகள் சார்பற்றவை என்பதையும் தளம் தனித்தது என்பதையும் உறுதி செய்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find two directions from the first point.",
        "ta": "முதற்புள்ளியிலிருந்து இரு திசைகளைக் காண்க.",
        "math": [
          "\\mathbf p=(3,6,-2)",
          "\\mathbf u=(-4,-8,8),\\quad\\mathbf v=(3,-2,0)"
        ]
      },
      {
        "m": 1,
        "en": "Write the parametric equation using both directions.",
        "ta": "இரு திசைகளையும் கொண்டு துணையலகு சமன்பாட்டை எழுதுக.",
        "math": [
          "\\begin{aligned}\\mathbf r&=(3,6,-2)+s(-4,-8,8)\\\\&\\quad+t(3,-2,0)\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Compute and simplify the cross product.",
        "ta": "வெக்டர் பெருக்கலைக் கண்டு எளிமைப்படுத்துக.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(16,24,32)",
          "\\mathbf n=(2,3,4)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the normal dot product and write the non-parametric vector equation.",
        "ta": "செங்குத்துடன் திசையிலிப் பெருக்கலைக் கண்டு துணையலகற்ற வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf p\\cdot\\mathbf n=6+18-8=16",
          "\\mathbf r\\cdot(2,3,4)=16"
        ]
      },
      {
        "m": 1,
        "en": "Expand into Cartesian form.",
        "ta": "கார்டீசியன் வடிவில் விரித்தெழுதுக.",
        "math": [
          "2x+3y+4z=16"
        ]
      }
    ]
  },
  "g12-ch6-ex6.7-q7": {
    "diagram": null,
    "planEn": "In the parametric plane equation, the constant vector gives a base point and the coefficients of s and t are two in-plane directions. Cross those two directions to get a nonzero normal. Taking the dot product of the entire parametric expression with that normal makes both parameter terms vanish. The remaining constant is the dot product of the base point and normal.",
    "planTa": "துணையலகுத் தளச் சமன்பாட்டின் மாறாத வெக்டர் அடிப்புள்ளியைக் கொடுக்கிறது; s,t-ன் கெழுக்கள் இரு தளத் திசைகள். அவற்றை வெக்டர் பெருக்கல் செய்து பூச்சியமற்ற செங்குத்தைப் பெறுக. முழு துணையலகு வெக்டரையும் அந்தச் செங்குத்துடன் திசையிலிப் பெருக்கல் செய்தால் இரு துணையலகு உறுப்புகளும் பூச்சியமாகும். மீதமுள்ள மாறிலி அடிப்புள்ளிக்கும் செங்குத்திற்கும் இடையிலான திசையிலிப் பெருக்கல்.",
    "checkEn": "The dot products of «(3,5,-7)» with «(-1,2,1)» and «(-5,-4,-5)» are «-3+10-7=0» and «-15-20+35=0». The base point «(6,-1,1)» gives «18-5-7=6».",
    "checkTa": "«(3,5,-7)» உடன் «(-1,2,1)», «(-5,-4,-5)» ஆகியவற்றின் திசையிலிப் பெருக்கல்கள் «-3+10-7=0» மற்றும் «-15-20+35=0». அடிப்புள்ளி «(6,-1,1)» «18-5-7=6»-ஐத் தருகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Read the base point and both in-plane directions.",
        "ta": "அடிப்புள்ளியையும் இரு தளத் திசைகளையும் பெறுக.",
        "math": [
          "\\mathbf p=(6,-1,1)",
          "\\mathbf u=(-1,2,1),\\quad\\mathbf v=(-5,-4,-5)"
        ]
      },
      {
        "m": 1,
        "en": "Cross the directions and simplify the normal.",
        "ta": "திசைகளை வெக்டர் பெருக்கல் செய்து செங்குத்தை எளிமைப்படுத்துக.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(-6,-10,14)",
          "\\mathbf n=(3,5,-7)"
        ]
      },
      {
        "m": 1,
        "en": "Find the constant and write both required equations.",
        "ta": "மாறிலியைக் கண்டு தேவையான இரு சமன்பாடுகளையும் எழுதுக.",
        "math": [
          "\\mathbf p\\cdot\\mathbf n=18-5-7=6",
          "\\mathbf r\\cdot(3,5,-7)=6",
          "3x+5y-7z=6"
        ]
      }
    ]
  },
  "g12-ch6-ex6.8-q1": {
    "diagram": null,
    "planEn": "Two nonparallel lines lie in a common plane if the displacement between their base points lies in the span of their direction vectors. Call the directions «\\mathbf u,\\mathbf v» and the displacement «\\mathbf w». Their scalar triple product must be zero. The cross product of the directions gives a normal to the plane; use either base point to determine its constant.",
    "planTa": "இணை அல்லாத இரு கோடுகளின் அடிப்புள்ளிகளுக்கு இடையிலான இடப்பெயர்ச்சி அவற்றின் திசை வெக்டர்களின் நேரியல் சேர்ப்பில் அமைந்தால் அவை ஒரே தளத்தில் அமையும். திசைகளை «\\mathbf u,\\mathbf v» எனவும் இடப்பெயர்ச்சியை «\\mathbf w» எனவும் கொள்க. அவற்றின் திசையிலி முப்பெருக்கல் பூச்சியமாக வேண்டும். திசைகளின் வெக்டர் பெருக்கல் தளத்தின் செங்குத்தைக் கொடுக்கும்; ஏதேனும் ஓர் அடிப்புள்ளியால் மாறிலியைக் காண்க.",
    "checkEn": "The second base point «(8,4,5)» also gives «136-188-120=-172». The normal has zero dot product with each direction, so every point on both lines satisfies the plane equation.",
    "checkTa": "இரண்டாம் அடிப்புள்ளி «(8,4,5)»-யும் «136-188-120=-172» என்பதைத் தருகிறது. செங்குத்து வெக்டருடன் இரு திசைகளின் திசையிலிப் பெருக்கலும் பூச்சியம்; எனவே இரு கோடுகளின் எல்லாப் புள்ளிகளும் தளச் சமன்பாட்டை நிறைவு செய்கின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Read the base points and directions.",
        "ta": "அடிப்புள்ளிகளையும் திசைகளையும் எழுதுக.",
        "math": [
          "\\mathbf p=(5,7,-3),\\quad\\mathbf q=(8,4,5)",
          "\\mathbf u=(4,4,-5),\\quad\\mathbf v=(7,1,3)"
        ]
      },
      {
        "m": 1,
        "en": "Find the normal by crossing the directions.",
        "ta": "திசைகளின் வெக்டர் பெருக்கலால் செங்குத்தைக் காண்க.",
        "math": [
          "\\mathbf n=\\mathbf u\\times\\mathbf v",
          "=(12+5,-35-12,4-28)",
          "=(17,-47,-24)"
        ]
      },
      {
        "m": 1,
        "en": "Find the displacement between base points.",
        "ta": "அடிப்புள்ளிகளுக்கு இடையிலான இடப்பெயர்ச்சியைக் காண்க.",
        "math": [
          "\\mathbf w=\\mathbf q-\\mathbf p=(3,-3,8)"
        ]
      },
      {
        "m": 1,
        "en": "Show that the scalar triple product vanishes.",
        "ta": "திசையிலி முப்பெருக்கல் பூச்சியம் என நிறுவுக.",
        "math": [
          "\\mathbf w\\cdot\\mathbf n=51+141-192=0"
        ]
      },
      {
        "m": 1,
        "en": "Find the plane constant and write the vector equation.",
        "ta": "தள மாறிலியைக் கண்டு வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf p\\cdot\\mathbf n=85-329+72=-172",
          "\\mathbf r\\cdot(17,-47,-24)=-172"
        ]
      }
    ]
  },
  "g12-ch6-ex6.8-q2": {
    "diagram": null,
    "planEn": "The denominators of each chain of ratios give a direction vector, and setting the common parameter to zero gives a base point. Find a nonzero normal perpendicular to both directions. If both base points have the same projection onto that normal, both complete lines lie in the same plane.",
    "planTa": "ஒவ்வொரு தொடர் விகிதத்தின் பகுதிகளும் திசை வெக்டரைக் கொடுக்கின்றன; பொதுத் துணையலகை பூச்சியமாக்கினால் அடிப்புள்ளி கிடைக்கும். இரு திசைகளுக்கும் செங்குத்தான பூச்சியமற்ற வெக்டரைக் காண்க. இரு அடிப்புள்ளிகளுக்கும் அச்செங்குத்துத் திசையில் ஒரே வீழல் இருந்தால் இரு முழுக் கோடுகளும் ஒரே தளத்தில் அமையும்.",
    "checkEn": "The dot products of «(1,2,-1)» with the directions are «1+2-3=0» and «-3+4-1=0». Both base points give the same constant, so movement along either line cannot change that constant.",
    "checkTa": "«(1,2,-1)» உடன் இரு திசைகளின் திசையிலிப் பெருக்கல்கள் «1+2-3=0», «-3+4-1=0». இரு அடிப்புள்ளிகளும் ஒரே மாறிலியைத் தருகின்றன; எனவே எந்தக் கோட்டிலும் நகர்ந்தாலும் மாறிலி மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Extract the base points and directions.",
        "ta": "அடிப்புள்ளிகளையும் திசை வெக்டர்களையும் காண்க.",
        "math": [
          "\\mathbf p=(2,3,4),\\quad\\mathbf q=(1,4,5)",
          "\\mathbf u=(1,1,3),\\quad\\mathbf v=(-3,2,1)"
        ]
      },
      {
        "m": 1,
        "en": "Compute and simplify the cross product.",
        "ta": "வெக்டர் பெருக்கலைக் கண்டு எளிமைப்படுத்துக.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(-5,-10,5)",
          "\\mathbf n=(1,2,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Check the constants and state the common plane.",
        "ta": "மாறிலிகளைச் சரிபார்த்துப் பொதுத் தளத்தை எழுதுக.",
        "math": [
          "\\mathbf p\\cdot\\mathbf n=2+6-4=4",
          "\\mathbf q\\cdot\\mathbf n=1+8-5=4",
          "x+2y-z=4"
        ]
      }
    ]
  },
  "g12-ch6-ex6.8-q3": {
    "diagram": null,
    "planEn": "Coplanarity is equivalent to a zero scalar triple product of the two directions and the displacement between base points. This condition also includes parallel lines, so do not divide by the cross product: it may be zero. Expand the triple product, factor it and retain only real values of the parameter.",
    "planTa": "இரு திசைகளையும் அடிப்புள்ளிகளுக்கு இடையிலான இடப்பெயர்ச்சியையும் கொண்ட திசையிலி முப்பெருக்கல் பூச்சியமாக இருந்தால் கோடுகள் ஒரே தளத்தில் அமையும். இந்நிபந்தனை இணைகோடுகளையும் உள்ளடக்கும்; எனவே வெக்டர் பெருக்கலால் வகுக்க வேண்டாம், அது பூச்சியமாக இருக்கலாம். முப்பெருக்கலை விரித்துக் காரணிப்படுத்தி மெய்த் துணையலகு மதிப்புகளை மட்டும் எடுக்கவும்.",
    "checkEn": "For either root, «m^2=2», so both direction vectors are «(1,2,2)». The base-point displacement «(2,0,-2)» is not a multiple of that direction. The lines are distinct and parallel, hence coplanar; all displayed denominators are nonzero.",
    "checkTa": "இரு மூலங்களுக்கும் «m^2=2»; எனவே இரு திசைகளும் «(1,2,2)». அடிப்புள்ளிகளின் இடப்பெயர்ச்சி «(2,0,-2)» அந்தத் திசையின் மடங்கல்ல. கோடுகள் வெவ்வேறான இணைகோடுகள்; ஆகவே ஒரே தளத்தில் அமையும். கொடுக்கப்பட்ட பகுதிகள் அனைத்தும் பூச்சியமற்றவை.",
    "steps": [
      {
        "m": 1,
        "en": "Identify the directions and connector.",
        "ta": "திசைகளையும் இணைப்பு வெக்டரையும் காண்க.",
        "math": [
          "\\mathbf u=(1,2,m^2),\\quad\\mathbf v=(1,m^2,2)",
          "\\mathbf w=(3-1,2-2,1-3)=(2,0,-2)"
        ]
      },
      {
        "m": 1,
        "en": "Set the scalar triple product to zero and factor.",
        "ta": "திசையிலி முப்பெருக்கலைப் பூச்சியமாக்கிக் காரணிப்படுத்துக.",
        "math": [
          "\\begin{aligned}\\mathbf w\\cdot(\\mathbf u\\times\\mathbf v)&=2(4-m^4)-2(m^2-2)\\\\&=-2(m^2-2)(m^2+3)=0\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Retain the real roots.",
        "ta": "மெய் மூலங்களை மட்டும் எடுக்கவும்.",
        "math": [
          "m^2=2\\quad\\text{or}\\quad m^2=-3",
          "\\boxed{m=\\pm\\sqrt2}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.8-q4": {
    "diagram": null,
    "planEn": "Use the scalar triple product to find the permitted values of the parameter. The connector between the base points has only an x-component, so only the x-component of the cross product contributes. For each root, cross the two corresponding directions again to obtain a plane normal and use one base point to determine the constant.",
    "planTa": "அனுமதிக்கப்பட்ட துணையலகு மதிப்புகளைக் காண திசையிலி முப்பெருக்கலைப் பயன்படுத்துக. அடிப்புள்ளிகளுக்கு இடையிலான இணைப்பு வெக்டருக்கு முதல் ஆயக்கூறு மட்டுமே உள்ளது; எனவே வெக்டர் பெருக்கலின் முதல் கூறு மட்டுமே பங்களிக்கிறது. ஒவ்வொரு மூலத்திற்கும் உரிய இரு திசைகளை வெக்டர் பெருக்கல் செய்து தளச் செங்குத்தைக் கண்டு ஓர் அடிப்புள்ளியால் மாறிலியைக் காண்க.",
    "checkEn": "For «\\lambda=-2» the normal is «(0,1,1)»; for «\\lambda=2» it is «(0,1,-1)». Both base points have second coordinate «-1» and third coordinate zero, so the constants are correct. Each pair of directions is perpendicular to its corresponding normal.",
    "checkTa": "«\\lambda=-2» எனில் செங்குத்து «(0,1,1)»; «\\lambda=2» எனில் «(0,1,-1)». இரு அடிப்புள்ளிகளின் இரண்டாம் ஆயம் «-1», மூன்றாம் ஆயம் பூச்சியம்; எனவே மாறிலிகள் சரியானவை. ஒவ்வொரு திசைச் சோடியும் அதற்குரிய செங்குத்து வெக்டருக்குச் செங்குத்தானது.",
    "steps": [
      {
        "m": 1,
        "en": "Write the two directions and the connector.",
        "ta": "இரு திசைகளையும் இணைப்பு வெக்டரையும் எழுதுக.",
        "math": [
          "\\mathbf u=(2,\\lambda,2),\\quad\\mathbf v=(5,2,\\lambda)",
          "\\mathbf w=(-2,0,0)"
        ]
      },
      {
        "m": 1,
        "en": "Apply the zero scalar triple product condition.",
        "ta": "பூச்சியத் திசையிலி முப்பெருக்கல் நிபந்தனையைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf w\\cdot(\\mathbf u\\times\\mathbf v)=-2(\\lambda^2-4)=0"
        ]
      },
      {
        "m": 1,
        "en": "Solve for the two parameter values.",
        "ta": "இரு துணையலகு மதிப்புகளைக் காண்க.",
        "math": [
          "\\lambda^2=4\\Rightarrow\\lambda=\\pm2"
        ]
      },
      {
        "m": 1,
        "en": "Find the normal and plane for the negative root.",
        "ta": "எதிர்ம மூலத்திற்கான செங்குத்தையும் தளத்தையும் காண்க.",
        "math": [
          "\\lambda=-2:\\quad\\mathbf u\\times\\mathbf v=(0,14,14)",
          "\\mathbf n=(0,1,1)",
          "y+z+1=0"
        ]
      },
      {
        "m": 1,
        "en": "Find the normal and plane for the positive root.",
        "ta": "நேர்ம மூலத்திற்கான செங்குத்தையும் தளத்தையும் காண்க.",
        "math": [
          "\\lambda=2:\\quad\\mathbf u\\times\\mathbf v=(0,6,-6)",
          "\\mathbf n=(0,1,-1)",
          "y-z+1=0"
        ]
      }
    ]
  },
  "g12-ch6-ex6.9-q1": {
    "diagram": null,
    "planEn": "Every point on the common line of two intersecting planes satisfies both plane equations. Write them in zero form as «F_1=0» and «F_2=0». Any nontrivial linear combination vanishes on their common line. Substitute the additional point into both expressions to find a combination that also vanishes there.",
    "planTa": "வெட்டும் இரு தளங்களின் பொதுக் கோட்டில் உள்ள ஒவ்வொரு புள்ளியும் இரு தளச் சமன்பாடுகளையும் நிறைவு செய்யும். அவற்றை «F_1=0», «F_2=0» என்ற பூச்சிய வடிவில் எழுதுக. அவற்றின் பூச்சியமற்ற நேரியல் சேர்ப்பு பொதுக் கோட்டில் பூச்சியமாகும். கூடுதலாகக் கொடுத்த புள்ளியை இரு கோவைகளிலும் பிரதியிட்டு அங்கும் பூச்சியமாகும் சேர்ப்பைக் காண்க.",
    "checkEn": "At «(-2,1,3)» the final expression is «-30-47+84-7=0». Every point on the common line makes both original expressions zero, so it also makes their chosen combination zero.",
    "checkTa": "«(-2,1,3)» என்ற புள்ளியில் இறுதிக் கோவை «-30-47+84-7=0». பொதுக் கோட்டிலுள்ள எல்லாப் புள்ளிகளும் தொடக்க இரு கோவைகளையும் பூச்சியமாக்குவதால் தேர்ந்தெடுத்த சேர்ப்பும் பூச்சியமாகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Express both planes in zero form.",
        "ta": "இரு தளங்களையும் பூச்சிய வடிவில் எழுதுக.",
        "math": [
          "F_1=2x-7y+4z-3",
          "F_2=3x-5y+4z+11"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the additional point.",
        "ta": "கூடுதலாகக் கொடுத்த புள்ளியைப் பிரதியிடுக.",
        "math": [
          "F_1(-2,1,3)=-4-7+12-3=-2",
          "F_2(-2,1,3)=-6-5+12+11=12"
        ]
      },
      {
        "m": 1,
        "en": "Choose a vanishing linear combination and expand.",
        "ta": "பூச்சியமாகும் நேரியல் சேர்ப்பைத் தேர்ந்து விரிக்க.",
        "math": [
          "6(-2)+12=0\\Rightarrow 6F_1+F_2=0",
          "15x-47y+28z-7=0"
        ]
      }
    ]
  },
  "g12-ch6-ex6.9-q2": {
    "diagram": null,
    "planEn": "The required plane contains the common line of two given planes. Write their expressions as «F_1,F_2». The family «F_1+\\lambda F_2=0» includes all such planes except the second plane itself. Apply the point-to-plane distance formula to this family. Squaring is valid because both sides are nonnegative; check the excluded second plane separately.",
    "planTa": "தேவையான தளம் கொடுத்த இரு தளங்களின் பொதுக் கோட்டைக் கொண்டுள்ளது. அவற்றின் கோவைகளை «F_1,F_2» என்க. «F_1+\\lambda F_2=0» என்ற தளத் தொகுதியில் இரண்டாம் தளம் தவிர மற்ற அனைத்தும் அடங்கும். இத்தொகுதிக்கு புள்ளி–தளத் தொலைவுச் சூத்திரத்தைப் பயன்படுத்துக. இரு பக்கங்களும் எதிர்மமற்றவை என்பதால் வர்க்கப்படுத்தலாம்; விடுபட்ட இரண்டாம் தளத்தைத் தனியே சரிபார்க்க.",
    "checkEn": "The first result gives a numerator of «14» and a normal length of «7\\sqrt3», so its distance is «\\dfrac{2}{\\sqrt3}». The second plane gives numerator «2» and normal length «\\sqrt3». Both meet the conditions, though the printed answer lists the first result only.",
    "checkTa": "முதலாம் விடைக்கு தொகுதி «14», செங்குத்தின் நீளம் «7\\sqrt3»; எனவே தொலைவு «\\dfrac{2}{\\sqrt3}». இரண்டாம் தளத்திற்குத் தொகுதி «2», செங்குத்தின் நீளம் «\\sqrt3». இரண்டும் நிபந்தனைகளை நிறைவு செய்கின்றன; அச்சிட்ட விடையில் முதலாம் தளம் மட்டுமே உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Write the plane family and evaluate the expressions at the point.",
        "ta": "தளத் தொகுதியை எழுதி புள்ளியில் கோவைகளின் மதிப்புகளைக் காண்க.",
        "math": [
          "F_1=x+2y+3z-2",
          "F_2=x-y+z-3",
          "F_1(3,1,-1)=0",
          "F_2(3,1,-1)=-2",
          "F_1+\\lambda F_2=0"
        ]
      },
      {
        "m": 1,
        "en": "Find the normal and impose the distance condition.",
        "ta": "செங்குத்தைக் கண்டு தொலைவு நிபந்தனையை அமைக்க.",
        "math": [
          "\\mathbf n=(1+\\lambda,2-\\lambda,3+\\lambda)",
          "|\\mathbf n|^2=3\\lambda^2+4\\lambda+14",
          "\\begin{aligned}d&=\\dfrac{|-2\\lambda|}{\\sqrt{3\\lambda^2+4\\lambda+14}}\\\\&=\\dfrac2{\\sqrt3}\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Square and solve the resulting equation.",
        "ta": "வர்க்கப்படுத்திக் கிடைக்கும் சமன்பாட்டைத் தீர்க்க.",
        "math": [
          "\\dfrac{4\\lambda^2}{3\\lambda^2+4\\lambda+14}=\\dfrac43",
          "\\begin{aligned}12\\lambda^2&=12\\lambda^2+16\\lambda+56\\\\0&=16\\lambda+56\\end{aligned}",
          "\\lambda=-\\dfrac72"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the parameter and simplify.",
        "ta": "துணையலகைப் பிரதியிட்டு எளிமைப்படுத்துக.",
        "math": [
          "2F_1-7F_2=0",
          "5x-11y+z-17=0"
        ]
      },
      {
        "m": 1,
        "en": "Check the omitted second plane and include it.",
        "ta": "விடுபட்ட இரண்டாம் தளத்தைச் சரிபார்த்துச் சேர்க்க.",
        "math": [
          "d=\\dfrac{|-2|}{\\sqrt{1+1+1}}=\\dfrac2{\\sqrt3}",
          "x-y+z-3=0"
        ]
      }
    ]
  },
  "g12-ch6-ex6.9-q3": {
    "diagram": null,
    "planEn": "The direction vector of the line and the normal vector of the plane make an angle complementary to the smaller angle between the line and plane. Their absolute normalized dot product gives the cosine of the angle to the normal, which equals the sine of the angle to the plane.",
    "planTa": "கோட்டின் திசை வெக்டரும் தளத்தின் செங்குத்து வெக்டரும் அமைக்கும் சிறிய கோணம், கோட்டிற்கும் தளத்திற்கும் இடைப்பட்ட சிறிய கோணத்தின் நிரப்புக் கோணமாகும். அவற்றின் நீளங்களின் பெருக்கலால் வகுக்கப்பட்ட திசையிலிப் பெருக்கலின் தனிமதிப்பு செங்குத்துடனான கோணத்தின் கொசைன்; அதுவே தளத்துடனான கோணத்தின் சைன்.",
    "checkEn": "The normalized absolute dot product is «\\dfrac8{21}», which lies between zero and one. Neither vector is zero. Using sine, rather than cosine, gives the angle to the plane instead of the normal.",
    "checkTa": "நீளங்களால் வகுக்கப்பட்ட திசையிலிப் பெருக்கலின் தனிமதிப்பு «\\dfrac8{21}»; இது பூச்சியத்திற்கும் ஒன்றிற்கும் இடையில் உள்ளது. இரு வெக்டர்களும் பூச்சியமற்றவை. கொசைனுக்கு பதிலாக சைனைப் பயன்படுத்தினால் செங்குத்துடனான கோணத்திற்குப் பதிலாகத் தளத்துடனான கோணம் கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Read the line direction and plane normal.",
        "ta": "கோட்டுத் திசையையும் தளச் செங்குத்தையும் எழுதுக.",
        "math": [
          "\\mathbf d=(1,2,-2)",
          "\\mathbf n=(6,3,2)"
        ]
      },
      {
        "m": 1,
        "en": "Find their dot product and magnitudes.",
        "ta": "திசையிலிப் பெருக்கலையும் எண்ணளவுகளையும் காண்க.",
        "math": [
          "\\mathbf d\\cdot\\mathbf n=6+6-4=8",
          "|\\mathbf d|=3",
          "|\\mathbf n|=7"
        ]
      },
      {
        "m": 1,
        "en": "Apply the line-to-plane angle formula.",
        "ta": "கோடு–தளக் கோணச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "\\begin{aligned}\\sin\\theta&=\\dfrac{|\\mathbf d\\cdot\\mathbf n|}{|\\mathbf d||\\mathbf n|}\\\\&=\\dfrac8{21}\\end{aligned}",
          "\\theta=\\sin^{-1}\\left(\\dfrac8{21}\\right)"
        ]
      }
    ]
  },
  "g12-ch6-ex6.9-q4": {
    "diagram": null,
    "planEn": "A plane's orientation is determined by its normal direction. To find the smaller angle between two planes, calculate the smaller angle between their normals using the absolute dot product divided by the product of their magnitudes. The constants in the plane equations affect their positions, not this angle.",
    "planTa": "ஒரு தளத்தின் நோக்குநிலை அதன் செங்குத்துத் திசையால் நிர்ணயிக்கப்படுகிறது. இரு தளங்களுக்கு இடையிலான சிறிய கோணத்தைக் காண அவற்றின் செங்குத்து வெக்டர்களின் திசையிலிப் பெருக்கலின் தனிமதிப்பை நீளங்களின் பெருக்கலால் வகுக்க. தளச் சமன்பாடுகளின் மாறிலிகள் தளங்களின் இடத்தை மாற்றும்; கோணத்தை மாற்றாது.",
    "checkEn": "The signed dot product is negative, but its absolute value is «2». Reversing either normal gives the same plane and leaves the computed smaller angle unchanged.",
    "checkTa": "குறியுள்ள திசையிலிப் பெருக்கல் எதிர்மம்; அதன் தனிமதிப்பு «2». ஏதேனும் ஒரு செங்குத்தைத் திருப்பினாலும் தளம் மாறாது; சிறிய கோணமும் மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Read the two normal vectors.",
        "ta": "இரு செங்குத்து வெக்டர்களையும் காண்க.",
        "math": [
          "\\mathbf n_1=(1,1,-2)",
          "\\mathbf n_2=(2,-2,1)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the dot product and magnitudes.",
        "ta": "திசையிலிப் பெருக்கலையும் எண்ணளவுகளையும் காண்க.",
        "math": [
          "\\mathbf n_1\\cdot\\mathbf n_2=2-2-2=-2",
          "|\\mathbf n_1|=\\sqrt6",
          "|\\mathbf n_2|=3"
        ]
      },
      {
        "m": 1,
        "en": "Apply the smaller-angle formula.",
        "ta": "சிறிய கோணச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "\\cos\\theta=\\dfrac{|-2|}{3\\sqrt6}",
          "\\theta=\\cos^{-1}\\left(\\dfrac2{3\\sqrt6}\\right)"
        ]
      }
    ]
  },
  "g12-ch6-ex6.9-q5": {
    "diagram": null,
    "planEn": "Parallel planes have proportional normals. Use exactly the same coordinate coefficients as the given plane, then substitute the required point to determine the new constant. With the normals written identically, the perpendicular distance is the absolute difference of the constants divided by the common normal length.",
    "planTa": "இணைத் தளங்களின் செங்குத்து வெக்டர்கள் விகிதத்தில் அமையும். கொடுத்த தளத்தின் அதே ஆயக்கெழுக்களைப் பயன்படுத்தி, கொடுத்த புள்ளியைப் பிரதியிட்டுப் புதிய மாறிலியைக் காண்க. இரு செங்குத்துகளையும் ஒரே வடிவில் எழுதியபின் மாறிலிகளின் வித்தியாசத்தின் தனிமதிப்பைப் பொதுச் செங்குத்தின் நீளத்தால் வகுத்தால் செங்குத்துத் தொலைவு கிடைக்கும்.",
    "checkEn": "The required point gives «6-12-5+11=0». The normals are identical, and the constants differ by «4», so the planes are distinct and the distance is positive.",
    "checkTa": "கொடுத்த புள்ளியில் «6-12-5+11=0». இரு செங்குத்து வெக்டர்களும் ஒன்றே; மாறிலிகளின் வித்தியாசம் «4». ஆகவே தளங்கள் வெவ்வேறானவை; தொலைவு நேர்மம்.",
    "steps": [
      {
        "m": 1,
        "en": "Keep the common normal and introduce the new constant.",
        "ta": "பொதுச் செங்குத்தை வைத்துப் புதிய மாறிலியை அறிமுகப்படுத்துக.",
        "math": [
          "2x-3y+5z+C=0"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the given point.",
        "ta": "கொடுத்த புள்ளியைப் பிரதியிடுக.",
        "math": [
          "2(3)-3(4)+5(-1)+C=0",
          "C=11",
          "2x-3y+5z+11=0"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the distance between the parallel planes.",
        "ta": "இணைத் தளங்களுக்கு இடையிலான தொலைவைக் காண்க.",
        "math": [
          "d=\\dfrac{|11-7|}{\\sqrt{2^2+(-3)^2+5^2}}",
          "d=\\dfrac4{\\sqrt{38}}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.9-q6": {
    "diagram": null,
    "planEn": "Write the plane in zero form. Its coefficients determine a normal vector. The absolute value of the plane expression evaluated at the point is proportional to the perpendicular displacement. Divide by the length of the normal to convert this value into the actual distance.",
    "planTa": "தளச் சமன்பாட்டைப் பூச்சிய வடிவில் எழுதுக. அதன் கெழுக்கள் செங்குத்து வெக்டரைத் தருகின்றன. புள்ளியைப் பிரதியிட்டுக் கிடைக்கும் கோவையின் தனிமதிப்பு செங்குத்து இடப்பெயர்ச்சிக்கு விகிதமானது. உண்மையான தொலைவைக் காண அதைச் செங்குத்து வெக்டரின் நீளத்தால் வகுக்க.",
    "checkEn": "The point gives a residual of «1» and the normal has magnitude «\\sqrt3». The distance is nonnegative and becomes zero only for a point lying on the plane.",
    "checkTa": "புள்ளியைப் பிரதியிட்டால் மீதம் «1»; செங்குத்து வெக்டரின் எண்ணளவு «\\sqrt3». தொலைவு எதிர்மமற்றது; புள்ளி தளத்தில் அமைந்தால் மட்டுமே பூச்சியமாகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Write the zero-form equation and substitute the point.",
        "ta": "பூச்சிய வடிவில் எழுதிப் புள்ளியைப் பிரதியிடுக.",
        "math": [
          "F=x-y+z-5",
          "F(1,-2,3)=1+2+3-5=1"
        ]
      },
      {
        "m": 1,
        "en": "Divide the absolute residual by the normal length.",
        "ta": "மீதத்தின் தனிமதிப்பைச் செங்குத்து நீளத்தால் வகுக்க.",
        "math": [
          "|\\mathbf n|=\\sqrt{1^2+(-1)^2+1^2}=\\sqrt3",
          "d=\\dfrac1{\\sqrt3}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.9-q7": {
    "diagram": null,
    "planEn": "To find the intersection, express all coordinates of the line using one parameter and substitute them into the plane equation. Solving the resulting equation determines the common point. For the angle, use the line direction and the plane normal; the absolute normalized dot product is the sine of the line-to-plane angle.",
    "planTa": "சந்திப்புப் புள்ளியைக் காண கோட்டின் எல்லா ஆயங்களையும் ஒரே துணையலகில் எழுதி தளச் சமன்பாட்டில் பிரதியிடுக. கிடைக்கும் சமன்பாட்டைத் தீர்த்தால் பொதுப் புள்ளி கிடைக்கும். கோணத்திற்கு கோட்டின் திசையையும் தளத்தின் செங்குத்தையும் பயன்படுத்துக; நீளங்களால் வகுக்கப்பட்ட திசையிலிப் பெருக்கலின் தனிமதிப்பு கோடு–தளக் கோணத்தின் சைன்.",
    "checkEn": "At «(2,2,0)» the three line ratios all equal one, and the plane expression gives «4-2+0=2». The nonzero dot product confirms the line is not parallel to the plane.",
    "checkTa": "«(2,2,0)» என்ற புள்ளியில் மூன்று கோட்டு விகிதங்களும் ஒன்று; தளக் கோவை «4-2+0=2» என்பதைத் தருகிறது. திசையிலிப் பெருக்கல் பூச்சியமல்ல என்பதால் கோடு தளத்திற்கு இணை அல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Write the line in parametric coordinates.",
        "ta": "கோட்டைத் துணையலகு ஆயங்களில் எழுதுக.",
        "math": [
          "x-1=\\dfrac y2=z+1=t",
          "(x,y,z)=(1+t,2t,-1+t)"
        ]
      },
      {
        "m": 1,
        "en": "Substitute into the plane and solve.",
        "ta": "தளச் சமன்பாட்டில் பிரதியிட்டுத் தீர்க்க.",
        "math": [
          "2(1+t)-2t+2(-1+t)=2",
          "2t=2\\Rightarrow t=1"
        ]
      },
      {
        "m": 1,
        "en": "Find the point of intersection.",
        "ta": "சந்திப்புப் புள்ளியைக் காண்க.",
        "math": [
          "P=(2,2,0)"
        ]
      },
      {
        "m": 1,
        "en": "Find the direction, normal and their products.",
        "ta": "திசை, செங்குத்து மற்றும் அவற்றின் பெருக்கல்களைக் காண்க.",
        "math": [
          "\\mathbf d=(1,2,1)",
          "\\mathbf n=(2,-1,2)",
          "\\mathbf d\\cdot\\mathbf n=2-2+2=2",
          "|\\mathbf d|=\\sqrt6",
          "|\\mathbf n|=3"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the angle between the line and plane.",
        "ta": "கோட்டிற்கும் தளத்திற்கும் இடைப்பட்ட கோணத்தைக் காண்க.",
        "math": [
          "\\sin\\theta=\\dfrac2{3\\sqrt6}",
          "\\theta=\\sin^{-1}\\left(\\dfrac2{3\\sqrt6}\\right)"
        ]
      }
    ]
  },
  "g12-ch6-ex6.9-q8": {
    "diagram": null,
    "planEn": "The foot of the perpendicular lies on the plane, and the segment joining it to the original point follows the plane's normal direction. Start from the given point and move along that normal using a parameter. Substitute the resulting coordinates into the plane equation to find the foot. The distance is the magnitude of the displacement; a negative parameter only indicates movement opposite the chosen normal.",
    "planTa": "செங்குத்தின் அடி தளத்தில் அமைகிறது; கொடுத்த புள்ளியையும் அடியையும் இணைக்கும் கோட்டுத்துண்டு தளத்தின் செங்குத்துத் திசையில் அமைகிறது. கொடுத்த புள்ளியிலிருந்து துணையலகைப் பயன்படுத்திச் செங்குத்துத் திசையில் நகர்க. கிடைக்கும் ஆயங்களைத் தளச் சமன்பாட்டில் பிரதியிட்டு அடியைக் காண்க. இடப்பெயர்ச்சியின் எண்ணளவே தொலைவு; எதிர்மத் துணையலகு தேர்ந்தெடுத்த செங்குத்தின் எதிர்த்திசையில் நகர்வதை மட்டும் குறிக்கும்.",
    "checkEn": "The foot «(3,1,-1)» gives «3+2-3=2», so it lies on the plane. The displacement «(-1,-2,-3)» is a negative multiple of the normal «(1,2,3)», confirming perpendicularity. Its magnitude is «\\sqrt{14}».",
    "checkTa": "செங்குத்தின் அடி «(3,1,-1)»-ஐப் பிரதியிட்டால் «3+2-3=2»; ஆகவே அது தளத்தில் உள்ளது. இடப்பெயர்ச்சி «(-1,-2,-3)» என்பது செங்குத்து வெக்டர் «(1,2,3)»-ன் எதிர்ம மடங்கு; இதனால் செங்குத்து உறுதி செய்யப்படுகிறது. அதன் எண்ணளவு «\\sqrt{14}».",
    "steps": [
      {
        "m": 1,
        "en": "Identify the plane normal and original point.",
        "ta": "தளச் செங்குத்தையும் கொடுத்த புள்ளியையும் எழுதுக.",
        "math": [
          "\\mathbf n=(1,2,3)",
          "P=(4,3,2)"
        ]
      },
      {
        "m": 1,
        "en": "Express the perpendicular foot using a parameter.",
        "ta": "செங்குத்தின் அடியைத் துணையலகில் எழுதுக.",
        "math": [
          "H=(4+t,3+2t,2+3t)"
        ]
      },
      {
        "m": 1,
        "en": "Substitute into the plane and solve.",
        "ta": "தளச் சமன்பாட்டில் பிரதியிட்டுத் தீர்க்க.",
        "math": [
          "(4+t)+2(3+2t)+3(2+3t)=2",
          "16+14t=2\\Rightarrow t=-1"
        ]
      },
      {
        "m": 1,
        "en": "Find the perpendicular foot.",
        "ta": "செங்குத்தின் அடியைக் காண்க.",
        "math": [
          "H=(3,1,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the perpendicular length.",
        "ta": "செங்குத்தின் நீளத்தைக் காண்க.",
        "math": [
          "\\overrightarrow{PH}=(-1,-2,-3)",
          "|\\overrightarrow{PH}|=\\sqrt{1+4+9}=\\sqrt{14}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q1": {
    "diagram": null,
    "planEn": "The scalar triple product is a determinant, which measures signed volume. Two parallel vectors cannot span a three-dimensional volume. In a determinant, two proportional rows force the value to vanish. If either vector is zero, the triple product is zero directly.",
    "planTa": "திசையிலி முப்பெருக்கல் என்பது குறியுள்ள கன அளவைக் கொடுக்கும் அணிக்கோவை. இரு இணை வெக்டர்களால் முப்பரிமாணக் கன அளவை உருவாக்க முடியாது. அணிக்கோவையில் இரு நிரைகள் விகிதத்தில் இருந்தால் அதன் மதிப்பு பூச்சியம். இரு வெக்டர்களில் ஒன்று பூச்சியமானாலும் முப்பெருக்கல் நேரடியாகப் பூச்சியமாகும்.",
    "checkEn": "Changing the position of the parallel vectors in the determinant cannot make the volume nonzero. Hence choice 4.",
    "checkTa": "அணிக்கோவையில் இணை வெக்டர்களின் வரிசையை மாற்றினாலும் கன அளவு பூச்சியமாகவே இருக்கும். எனவே தேர்வு 4.",
    "steps": [
      {
        "m": 1,
        "en": "Use proportional determinant rows.",
        "ta": "விகித நிரைகளின் பண்பைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf a\\times\\mathbf b=\\mathbf0",
          "[\\mathbf a,\\mathbf c,\\mathbf b]=0"
        ]
      }
    ],
    "historical": {
      "session": "March 2023",
      "question": "6",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q2": {
    "diagram": null,
    "planEn": "A vector in the plane spanned by two vectors is a linear combination of those vectors. The three vectors therefore cannot form a solid of nonzero volume.",
    "planTa": "இரு வெக்டர்கள் அமைக்கும் தளத்தில் உள்ள வெக்டர் அவற்றின் நேரியல் சேர்ப்பாகும். ஆகவே மூன்று வெக்டர்களும் பூச்சியமற்ற கன அளவுள்ள திண்மத்தை அமைக்க முடியாது.",
    "checkEn": "Expanding the determinant by linearity produces two terms, each with a repeated vector. Both vanish, confirming choice 3.",
    "checkTa": "அணிக்கோவையின் நேரியல் பண்பின்படி விரித்தால் ஒவ்வொன்றிலும் ஒரு வெக்டர் மீண்டும் வரும் இரு உறுப்புகள் கிடைக்கும். இரண்டும் பூச்சியம்; தேர்வு 3 சரி.",
    "steps": [
      {
        "m": 1,
        "en": "Express the dependent vector and use coplanarity.",
        "ta": "சார்புள்ள வெக்டரை எழுதி ஒருதளப் பண்பைப் பயன்படுத்துக.",
        "math": [
          "\\boldsymbol\\alpha=u\\boldsymbol\\beta+v\\boldsymbol\\gamma",
          "[\\boldsymbol\\alpha,\\boldsymbol\\beta,\\boldsymbol\\gamma]=0"
        ]
      }
    ],
    "historical": {
      "session": "March 2026",
      "question": "8",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q3": {
    "diagram": null,
    "planEn": "Zero pairwise dot products mean that nonzero vectors are mutually perpendicular. Their rectangular box has volume equal to the product of their lengths, but the ordered triple product has an orientation sign. The question does not specify that sign.",
    "planTa": "சோடித் திசையிலிப் பெருக்கல்கள் பூச்சியம் எனில் பூச்சியமற்ற வெக்டர்கள் ஒன்றுக்கொன்று செங்குத்தானவை. அவை அமைக்கும் செவ்வகத் திண்மத்தின் கன அளவு நீளங்களின் பெருக்கற்பலன்; ஆனால் வரிசையுள்ள முப்பெருக்கலுக்குத் திசைக் குறியும் உண்டு. வினாவில் அந்தக் குறி குறிப்பிடப்படவில்லை.",
    "checkEn": "For example, «[\\hat i,\\hat j,\\hat k]=1» but «[\\hat i,\\hat k,\\hat j]=-1». Both satisfy the conditions. Printed choice 1 assumes positive orientation; no single choice is guaranteed by the stated conditions.",
    "checkTa": "எடுத்துக்காட்டாக «[\\hat i,\\hat j,\\hat k]=1» ஆனால் «[\\hat i,\\hat k,\\hat j]=-1». இரண்டும் நிபந்தனைகளை நிறைவு செய்கின்றன. அச்சிட்ட தேர்வு 1 நேர்மத் திசை வரிசையைக் கருதுகிறது; கொடுத்த நிபந்தனைகளால் ஒரு தனித் தேர்வை உறுதிசெய்ய முடியாது.",
    "steps": [
      {
        "m": 1,
        "en": "Distinguish signed triple product from volume.",
        "ta": "குறியுள்ள முப்பெருக்கலையும் கன அளவையும் வேறுபடுத்துக.",
        "math": [
          "D=[\\mathbf a,\\mathbf b,\\mathbf c]",
          "|D|=|\\mathbf a||\\mathbf b||\\mathbf c|",
          "D=\\pm|\\mathbf a||\\mathbf b||\\mathbf c|"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q4": {
    "diagram": null,
    "planEn": "Expand the vector triple product using the dot products. Perpendicularity makes one term vanish. Parallel unit vectors can point in the same direction or in opposite directions, so the remaining dot product may have either sign.",
    "planTa": "திசையிலிப் பெருக்கல்களைப் பயன்படுத்தி வெக்டர் முப்பெருக்கலை விரிக்க. செங்குத்து நிபந்தனையால் ஓர் உறுப்பு நீங்கும். இணை அலகு வெக்டர்கள் ஒரே திசையிலோ எதிர்த்திசையிலோ அமையலாம்; மீதமுள்ள திசையிலிப் பெருக்கலுக்கு இரு குறிகளும் சாத்தியம்.",
    "checkEn": "When «\\mathbf c=\\mathbf a», choice 2 follows. When «\\mathbf c=-\\mathbf a», the result is «-\\mathbf b». Both are allowed by the wording, so no single choice is guaranteed.",
    "checkTa": "«\\mathbf c=\\mathbf a» எனில் தேர்வு 2 கிடைக்கும். «\\mathbf c=-\\mathbf a» எனில் விடை «-\\mathbf b». வினாவின் நிபந்தனை இரண்டையும் அனுமதிப்பதால் ஒரு தனித் தேர்வை உறுதிசெய்ய முடியாது.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the vector triple-product identity.",
        "ta": "வெக்டர் முப்பெருக்கல் முற்றொருமையைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf v=\\mathbf a\\times(\\mathbf b\\times\\mathbf c)",
          "\\begin{aligned}\\mathbf v&=(\\mathbf a\\cdot\\mathbf c)\\mathbf b\\\\&\\quad-(\\mathbf a\\cdot\\mathbf b)\\mathbf c\\end{aligned}",
          "\\mathbf a\\cdot\\mathbf b=0",
          "\\mathbf a\\cdot\\mathbf c=\\pm1",
          "\\mathbf v=\\pm\\mathbf b"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q5": {
    "diagram": null,
    "planEn": "Cyclic reordering of three vectors preserves their scalar triple product; interchanging two reverses its sign. Convert each numerator and denominator to that common product before adding.",
    "planTa": "மூன்று வெக்டர்களின் சுழற்சி வரிசை மாற்றம் திசையிலி முப்பெருக்கலின் குறியை மாற்றாது; இரண்டை இடமாற்றினால் குறி மாறும். கூட்டுவதற்கு முன் ஒவ்வொரு தொகுதியையும் பகுதியையும் பொதுவான முப்பெருக்கலாக மாற்றுக.",
    "checkEn": "The first two fractions each equal one. The third equals negative one because its denominator reverses the order. Their sum is one, choice 1.",
    "checkTa": "முதல் இரு பின்னங்களும் ஒன்று. மூன்றாம் பின்னத்தின் பகுதியில் வரிசை மாறுவதால் அதன் மதிப்பு எதிர்ம ஒன்று. கூட்டுத்தொகை ஒன்று; தேர்வு 1.",
    "steps": [
      {
        "m": 1,
        "en": "Use cyclic order and one sign reversal.",
        "ta": "சுழற்சி வரிசையையும் ஒரு குறி மாற்றத்தையும் பயன்படுத்துக.",
        "math": [
          "\\dfrac11+\\dfrac11+\\dfrac1{-1}=1"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q6": {
    "diagram": null,
    "planEn": "Volume equals base area times perpendicular height. The first two edges lie in the horizontal coordinate plane. Their cross product gives the oriented base area, and the dot product with the third edge gives signed volume.",
    "planTa": "கன அளவு என்பது அடிப்பரப்பையும் செங்குத்து உயரத்தையும் பெருக்கிய மதிப்பு. முதல் இரு விளிம்புகள் கிடைமட்ட ஆயத்தளத்தில் உள்ளன. அவற்றின் வெக்டர் பெருக்கல் திசையுள்ள அடிப்பரப்பையும் மூன்றாம் விளிம்புடனான திசையிலிப் பெருக்கல் குறியுள்ள கன அளவையும் தருகிறது.",
    "checkEn": "The base area is one and the height is «\\pi». Thus the volume is «\\pi» cubic units, choice 3.",
    "checkTa": "அடிப்பரப்பு ஒன்று; உயரம் «\\pi». ஆகவே கன அளவு «\\pi» கன அலகுகள்; தேர்வு 3.",
    "steps": [
      {
        "m": 1,
        "en": "Find the base cross product and signed volume.",
        "ta": "அடிப்பக்க வெக்டர் பெருக்கலையும் குறியுள்ள கன அளவையும் காண்க.",
        "math": [
          "(1,1,0)\\times(1,2,0)=(0,0,1)",
          "V=|(0,0,1)\\cdot(1,1,\\pi)|",
          "V=\\pi"
        ]
      }
    ],
    "historical": {
      "session": "March 2025",
      "question": "19",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q7": {
    "diagram": null,
    "planEn": "Use cyclic order to rewrite the given triple product as the dot product of the cross product with itself. For two unit vectors its magnitude is the sine of the included angle.",
    "planTa": "சுழற்சி வரிசையைப் பயன்படுத்தி கொடுத்த முப்பெருக்கலை வெக்டர் பெருக்கலின் தன்னுடனான திசையிலிப் பெருக்கலாக எழுதுக. இரு அலகு வெக்டர்களுக்கு அதன் எண்ணளவு இடைப்பட்ட கோணத்தின் சைன்.",
    "checkEn": "Both «\\theta=\\dfrac{\\pi}{6}» and «\\theta=\\dfrac{5\\pi}{6}» satisfy the equation. Only the first appears in the choices, so select choice 1; the supplementary angle is also mathematically possible.",
    "checkTa": "«\\theta=\\dfrac{\\pi}{6}», «\\theta=\\dfrac{5\\pi}{6}» ஆகிய இரண்டும் சமன்பாட்டை நிறைவு செய்கின்றன. முதலாவது மட்டுமே தேர்வுகளில் உள்ளது; எனவே தேர்வு 1. மிகைநிரப்புக் கோணமும் கணிதப்படி சாத்தியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Convert the triple product to squared sine.",
        "ta": "முப்பெருக்கலை சைன் வர்க்கமாக மாற்றுக.",
        "math": [
          "[\\mathbf a,\\mathbf b,\\mathbf a\\times\\mathbf b]",
          "=|\\mathbf a\\times\\mathbf b|^2",
          "\\sin^2\\theta=\\dfrac14",
          "\\theta=\\dfrac{\\pi}{6},\\ \\dfrac{5\\pi}{6}"
        ]
      }
    ],
    "historical": {
      "session": "June 2025",
      "question": "8",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q8": {
    "diagram": null,
    "planEn": "Expand the left-associated vector triple product, not the right-associated one. Its two scalar coefficients can be calculated directly from the given coordinates. The two vectors on the right are independent, so their coefficients can be compared.",
    "planTa": "இடப்புற அடைப்புக்குறியுடைய வெக்டர் முப்பெருக்கலை விரிக்க; வலப்புற அடைப்புக்குறியுடையதை அல்ல. இரு திசையிலிக் கெழுக்களையும் கொடுத்த ஆயங்களிலிருந்து கணக்கிடலாம். வலப்பக்க இரு வெக்டர்களும் சார்பற்றவை; அவற்றின் கெழுக்களை ஒப்பிடலாம்.",
    "checkEn": "The third component distinguishes the two independent vectors. Comparing coefficients gives opposite unit values, whose sum is zero, choice 1.",
    "checkTa": "மூன்றாம் கூறால் இரு சார்பற்ற வெக்டர்களும் வேறுபடுகின்றன. கெழுக்களை ஒப்பிட்டால் எதிரெதிர் அலகு மதிப்புகள் கிடைக்கின்றன; அவற்றின் கூட்டுத்தொகை பூச்சியம், தேர்வு 1.",
    "steps": [
      {
        "m": 1,
        "en": "Expand and compare coefficients.",
        "ta": "விரித்துக் கெழுக்களை ஒப்பிடுக.",
        "math": [
          "\\mathbf v=(\\mathbf a\\times\\mathbf b)\\times\\mathbf c",
          "\\begin{aligned}\\mathbf v&=(\\mathbf a\\cdot\\mathbf c)\\mathbf b\\\\&\\quad-(\\mathbf b\\cdot\\mathbf c)\\mathbf a\\\\&=\\mathbf b-\\mathbf a\\end{aligned}",
          "\\lambda=-1",
          "\\mu=1",
          "\\lambda+\\mu=0"
        ]
      }
    ],
    "historical": {
      "session": "July 2024",
      "question": "9",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q9": {
    "diagram": null,
    "planEn": "The determinant of the three cyclic cross products is the square of the original scalar triple product. This follows from the determinant of the cofactor matrix of the three component rows; cyclic permutation preserves its sign. The question then squares this new determinant.",
    "planTa": "மூன்று சுழற்சி வெக்டர் பெருக்கல்களின் அணிக்கோவை தொடக்கத் திசையிலி முப்பெருக்கலின் வர்க்கம். இது மூன்று கூறு நிரைகளின் இணைக்காரணி அணியின் அணிக்கோவைப் பண்பிலிருந்து கிடைக்கிறது; சுழற்சி வரிசையால் குறி மாறாது. வினாவில் புதிய அணிக்கோவை மீண்டும் வர்க்கப்படுத்தப்படுகிறது.",
    "checkEn": "Do not stop at nine: the outer square is part of the question. The value is eighty-one, choice 1.",
    "checkTa": "ஒன்பதுடன் நிறுத்த வேண்டாம்; வெளிப்புற வர்க்கமும் வினாவின் பகுதியாகும். மதிப்பு எண்பத்தொன்று; தேர்வு 1.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the cofactor determinant identity twice in effect.",
        "ta": "இணைக்காரணி அணிக்கோவைப் பண்பையும் வெளி வர்க்கத்தையும் பயன்படுத்துக.",
        "math": [
          "D=[\\mathbf a,\\mathbf b,\\mathbf c]=3",
          "\\mathbf u=\\mathbf a\\times\\mathbf b",
          "\\mathbf v=\\mathbf b\\times\\mathbf c",
          "\\mathbf w=\\mathbf c\\times\\mathbf a",
          "[\\mathbf u,\\mathbf v,\\mathbf w]=D^2=9",
          "9^2=81"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q10": {
    "diagram": null,
    "planEn": "Expand the vector triple product into multiples of the second and third vectors. They are independent because the three vectors are noncoplanar. Match their coefficients; the negative sign on the third vector is essential.",
    "planTa": "வெக்டர் முப்பெருக்கலை இரண்டாம், மூன்றாம் வெக்டர்களின் மடங்குகளாக விரிக்க. மூன்று வெக்டர்களும் ஒரே தளத்தில் அமையாததால் அவ்விரண்டும் சார்பற்றவை. கெழுக்களை ஒப்பிடுக; மூன்றாம் வெக்டரின் எதிர்க்குறி முக்கியம்.",
    "checkEn": "The cosine between the first two unit vectors is negative. The included angle is obtuse, not acute, and equals «\\dfrac{3\\pi}{4}». Select choice 2.",
    "checkTa": "முதல் இரு அலகு வெக்டர்களுக்கு இடையிலான கொசைன் எதிர்மம். இடைப்பட்ட கோணம் குறுங்கோணமல்ல, விரிகோணம்; அது «\\dfrac{3\\pi}{4}». தேர்வு 2.",
    "steps": [
      {
        "m": 1,
        "en": "Compare the third-vector coefficient.",
        "ta": "மூன்றாம் வெக்டரின் கெழுவை ஒப்பிடுக.",
        "math": [
          "\\mathbf v=\\mathbf a\\times(\\mathbf b\\times\\mathbf c)",
          "\\begin{aligned}\\mathbf v&=(\\mathbf a\\cdot\\mathbf c)\\mathbf b\\\\&\\quad-(\\mathbf a\\cdot\\mathbf b)\\mathbf c\\end{aligned}",
          "-\\mathbf a\\cdot\\mathbf b=\\dfrac1{\\sqrt2}",
          "\\cos\\theta=-\\dfrac1{\\sqrt2}",
          "\\theta=\\dfrac{3\\pi}{4}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q11": {
    "diagram": null,
    "planEn": "Treat the first three cross products as a new set of edges, named «\\mathbf u,\\mathbf v,\\mathbf w». Their parallelepiped has volume eight. The determinant of the cyclic cross products of these new edges is the square of their original determinant.",
    "planTa": "முதல் மூன்று வெக்டர் பெருக்கல்களை «\\mathbf u,\\mathbf v,\\mathbf w» என்ற புதிய விளிம்புகளாகக் கொள்க. அவை அமைக்கும் இணைகரத் திண்மத்தின் கன அளவு எட்டு. இப்புதிய விளிம்புகளின் சுழற்சி வெக்டர் பெருக்கல்களின் அணிக்கோவை அவற்றின் தொடக்க அணிக்கோவையின் வர்க்கம்.",
    "checkEn": "Volume uses the absolute value of a determinant. Even if the first signed determinant is negative, its square is positive. The new volume is sixty-four cubic units, choice 3.",
    "checkTa": "கன அளவிற்கு அணிக்கோவையின் தனிமதிப்பைப் பயன்படுத்துகிறோம். முதல் குறியுள்ள அணிக்கோவை எதிர்மமாக இருந்தாலும் அதன் வர்க்கம் நேர்மம். புதிய கன அளவு அறுபத்து நான்கு கன அலகுகள்; தேர்வு 3.",
    "steps": [
      {
        "m": 1,
        "en": "Use the cyclic cross-product volume identity.",
        "ta": "சுழற்சி வெக்டர் பெருக்கலின் கன அளவுப் பண்பைப் பயன்படுத்துக.",
        "math": [
          "|[\\mathbf u,\\mathbf v,\\mathbf w]|=8",
          "V_{\\rm new}=|[\\mathbf u,\\mathbf v,\\mathbf w]|^2",
          "V_{\\rm new}=64"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q12": {
    "diagram": null,
    "planEn": "Each plane has a nonzero normal obtained by crossing its two spanning vectors. The given equation says that the cross product of these normals is zero. Hence the normals are parallel, whether they point together or oppositely.",
    "planTa": "ஒவ்வொரு தளத்திற்கும் அதை அமைக்கும் இரு வெக்டர்களின் பெருக்கலால் பூச்சியமற்ற செங்குத்து வெக்டர் கிடைக்கும். கொடுத்த சமன்பாடு அந்தச் செங்குத்துகளின் வெக்டர் பெருக்கல் பூச்சியம் என்கிறது. ஆகவே அவை ஒரே திசையிலோ எதிர்த்திசையிலோ இணையாக உள்ளன.",
    "checkEn": "Opposite normals still describe parallel plane orientations. Their smaller angle is «0^\\circ», not a right angle. Select choice 1.",
    "checkTa": "எதிர்த்திசைச் செங்குத்துகளும் இணைத் தளங்களையே குறிக்கும். தளங்களுக்கு இடையிலான சிறிய கோணம் «0^\\circ»; செங்கோணமல்ல. தேர்வு 1.",
    "steps": [
      {
        "m": 1,
        "en": "Recognize parallel plane normals.",
        "ta": "இணையான தளச் செங்குத்துகளை அடையாளம் காண்க.",
        "math": [
          "\\mathbf n_1=\\mathbf a\\times\\mathbf b",
          "\\mathbf n_2=\\mathbf c\\times\\mathbf d",
          "\\mathbf n_1\\times\\mathbf n_2=\\mathbf0",
          "\\theta=0^\\circ"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q13": {
    "diagram": null,
    "planEn": "Expand both orders of the vector triple product separately. One vector term is common to both expressions and cancels. The remaining equality expresses one vector as a scalar multiple of the other, since the given dot products are nonzero.",
    "planTa": "வெக்டர் முப்பெருக்கலின் இரு வரிசைகளையும் தனித்தனியே விரிக்க. பொதுவான வெக்டர் உறுப்பு இரு பக்கங்களிலும் நீங்கும். கொடுத்த திசையிலிப் பெருக்கல்கள் பூச்சியமற்றவை என்பதால் மீதமுள்ள சமத்துவம் ஒரு வெக்டரை மற்றொன்றின் மடங்காகக் காட்டுகிறது.",
    "checkEn": "A nonzero scalar multiple may reverse direction but still gives parallel vectors. Select choice 2.",
    "checkTa": "பூச்சியமற்ற மடங்கு திசையைத் திருப்பலாம்; இருப்பினும் வெக்டர்கள் இணையானவையே. தேர்வு 2.",
    "steps": [
      {
        "m": 1,
        "en": "Expand both orders and cancel the common term.",
        "ta": "இரு வரிசைகளையும் விரித்துப் பொது உறுப்பை நீக்குக.",
        "math": [
          "(\\mathbf a\\cdot\\mathbf b)\\mathbf c",
          "=(\\mathbf b\\cdot\\mathbf c)\\mathbf a",
          "\\mathbf c=\\dfrac{\\mathbf b\\cdot\\mathbf c}{\\mathbf a\\cdot\\mathbf b}\\mathbf a",
          "\\mathbf a\\parallel\\mathbf c"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q14": {
    "diagram": null,
    "planEn": "The desired vector must lie in the plane of the second and third vectors, so it must be perpendicular to their cross product. It must also be perpendicular to the first vector. Cross the first vector with the plane normal to satisfy both conditions at once.",
    "planTa": "தேவையான வெக்டர் இரண்டாம், மூன்றாம் வெக்டர்கள் அமைக்கும் தளத்தில் இருக்க வேண்டும்; எனவே அவற்றின் வெக்டர் பெருக்கலுக்குச் செங்குத்தாக வேண்டும். அது முதல் வெக்டருக்கும் செங்குத்தாக வேண்டும். இரு நிபந்தனைகளையும் நிறைவு செய்ய முதல் வெக்டரையும் தளச் செங்குத்தையும் வெக்டர் பெருக்கல் செய்க.",
    "checkEn": "The result has dot product «-34-63+97=0» with the first vector, and «-391+294+97=0» with the normal. Hence it lies in the plane and is perpendicular to the required vector. Select choice 4.",
    "checkTa": "முடிவுக்கும் முதல் வெக்டருக்கும் திசையிலிப் பெருக்கல் «-34-63+97=0»; செங்குத்துடன் «-391+294+97=0». எனவே அது தளத்தில் அமைந்து கேட்ட வெக்டருக்குச் செங்குத்தாக உள்ளது. தேர்வு 4.",
    "steps": [
      {
        "m": 1,
        "en": "Find the normal, then the required cross product.",
        "ta": "செங்குத்தையும் தேவையான வெக்டர் பெருக்கலையும் காண்க.",
        "math": [
          "\\mathbf b\\times\\mathbf c=(23,-14,-1)",
          "\\mathbf a\\times(\\mathbf b\\times\\mathbf c)",
          "=(-17,-21,-97)"
        ]
      }
    ],
    "historical": {
      "session": "June 2025",
      "question": "9",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q15": {
    "diagram": null,
    "planEn": "The constant third coordinate of the first line gives zero as its third direction component. In the second line, solve each ratio for its coordinate using a common parameter. The coefficient of that parameter in the middle coordinate is three halves, not three.",
    "planTa": "முதல் கோட்டின் மூன்றாம் ஆயம் மாறாததால் அதன் மூன்றாம் திசைக் கூறு பூச்சியம். இரண்டாம் கோட்டில் ஒவ்வொரு விகிதத்தையும் பொதுத் துணையலகால் தீர்த்து ஆயங்களைத் தனிமைப்படுத்துக. நடு ஆயத்தில் துணையலகின் கெழு மூன்று அரை; மூன்று அல்ல.",
    "checkEn": "The nonzero directions have zero dot product, so the angle between them is «\\dfrac{\\pi}{2}». The fixed coordinate affects the line position, not this angle. Select choice 4.",
    "checkTa": "பூச்சியமற்ற திசைகளின் திசையிலிப் பெருக்கல் பூச்சியம்; எனவே அவற்றுக்கு இடையிலான கோணம் «\\dfrac{\\pi}{2}». மாறாத ஆயம் கோட்டின் இடத்தை மாற்றும்; கோணத்தை மாற்றாது. தேர்வு 4.",
    "steps": [
      {
        "m": 1,
        "en": "Read both directions and compute their dot product.",
        "ta": "இரு திசைகளையும் கண்டு திசையிலிப் பெருக்கல் செய்க.",
        "math": [
          "\\mathbf u=(3,-2,0)",
          "\\mathbf v=\\left(1,\\dfrac32,2\\right)",
          "\\mathbf u\\cdot\\mathbf v=3-3=0",
          "\\theta=\\dfrac{\\pi}{2}"
        ]
      }
    ],
    "historical": {
      "session": "March 2025",
      "question": "14",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q16": {
    "diagram": null,
    "planEn": "A line lies entirely in a plane when two conditions hold: its base point satisfies the plane equation, and its direction is perpendicular to the plane normal. Use the direction condition first because it contains only the first unknown.",
    "planTa": "ஒரு கோடு முழுவதும் தளத்தில் அமைய இரு நிபந்தனைகள் தேவை: அதன் அடிப்புள்ளி தளச் சமன்பாட்டை நிறைவு செய்ய வேண்டும்; அதன் திசை தளச் செங்குத்துக்குச் செங்குத்தாக வேண்டும். முதல் தெரியாத மதிப்பு மட்டும் உள்ள திசை நிபந்தனையை முதலில் பயன்படுத்துக.",
    "checkEn": "With «\\alpha=-6» and «\\beta=7», the normal is «(1,3,6)». Its dot product with the direction is zero, and the base point «(2,1,-2)» gives «2+3-12+7=0». Choice 2.",
    "checkTa": "«\\alpha=-6», «\\beta=7» எனில் செங்குத்து «(1,3,6)». திசையுடனான திசையிலிப் பெருக்கல் பூச்சியம்; அடிப்புள்ளி «(2,1,-2)» என்பது «2+3-12+7=0» என்பதை நிறைவு செய்கிறது. தேர்வு 2.",
    "steps": [
      {
        "m": 1,
        "en": "Use the direction and base-point conditions.",
        "ta": "திசை, அடிப்புள்ளி நிபந்தனைகளைப் பயன்படுத்துக.",
        "math": [
          "(3,-5,2)\\cdot(1,3,-\\alpha)=0",
          "3-15-2\\alpha=0",
          "\\alpha=-6",
          "5+2\\alpha+\\beta=0",
          "\\beta=7"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q17": {
    "diagram": null,
    "planEn": "The plane normal is perpendicular to the plane. The smaller angle between the line and plane is complementary to the smaller angle between the line direction and normal. Therefore use sine, rather than cosine, of the required angle.",
    "planTa": "தளச் செங்குத்து தளத்திற்குச் செங்குத்தானது. கோட்டிற்கும் தளத்திற்கும் இடைப்பட்ட சிறிய கோணம், கோட்டுத் திசைக்கும் செங்குத்திற்கும் இடைப்பட்ட சிறிய கோணத்தின் நிரப்புக் கோணம். எனவே கேட்ட கோணத்தின் கொசைனுக்குப் பதிலாக சைனைப் பயன்படுத்துக.",
    "checkEn": "The absolute normalized dot product is «\\dfrac1{\\sqrt2}», which is the sine of «45^\\circ». Choice 3.",
    "checkTa": "நீளங்களால் வகுக்கப்பட்ட திசையிலிப் பெருக்கலின் தனிமதிப்பு «\\dfrac1{\\sqrt2}»; அது «45^\\circ» கோணத்தின் சைன். தேர்வு 3.",
    "steps": [
      {
        "m": 1,
        "en": "Use the line direction and plane normal.",
        "ta": "கோட்டுத் திசையையும் தளச் செங்குத்தையும் பயன்படுத்துக.",
        "math": [
          "\\mathbf d=(2,1,-2)",
          "\\mathbf n=(1,1,0)",
          "\\sin\\theta=\\dfrac3{3\\sqrt2}",
          "\\theta=45^\\circ"
        ]
      }
    ],
    "historical": {
      "session": "March 2024",
      "question": "14",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q18": {
    "diagram": null,
    "planEn": "At the intersection the line coordinates must satisfy the plane equation. Write the line coordinates in terms of one parameter, substitute them into the plane, and solve the resulting linear equation.",
    "planTa": "சந்திப்புப் புள்ளியில் கோட்டின் ஆயங்கள் தளச் சமன்பாட்டை நிறைவு செய்ய வேண்டும். கோட்டின் ஆயங்களை ஒரே துணையலகில் எழுதி தளத்தில் பிரதியிட்டு கிடைக்கும் நேரியல் சமன்பாட்டைத் தீர்க்க.",
    "checkEn": "The point «(5,-1,1)» gives «5-1-1=3» in the plane equation and corresponds to parameter one on the line. Both conditions hold, choice 4.",
    "checkTa": "«(5,-1,1)» என்ற புள்ளி தளச் சமன்பாட்டில் «5-1-1=3» என்பதைத் தருகிறது; கோட்டின் துணையலகு ஒன்றுக்கும் பொருந்துகிறது. இரு நிபந்தனைகளும் நிறைவு; தேர்வு 4.",
    "steps": [
      {
        "m": 1,
        "en": "Substitute the parametric line into the plane.",
        "ta": "துணையலகுக் கோட்டைத் தளத்தில் பிரதியிடுக.",
        "math": [
          "(x,y,z)=(6-t,-1,-3+4t)",
          "(6-t)-1-(-3+4t)=3",
          "8-5t=3\\Rightarrow t=1",
          "(x,y,z)=(5,-1,1)"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q19": {
    "diagram": null,
    "planEn": "The distance from the origin to a plane in zero form is the absolute constant divided by the magnitude of the normal vector. At the origin every coordinate term vanishes.",
    "planTa": "பூச்சிய வடிவிலுள்ள தளத்திலிருந்து ஆதிக்கான தொலைவு மாறிலியின் தனிமதிப்பைச் செங்குத்து வெக்டரின் எண்ணளவால் வகுத்த மதிப்பு. ஆதியில் அனைத்து ஆய உறுப்புகளும் பூச்சியம்.",
    "checkEn": "The constant has magnitude seven and the normal also has magnitude seven. Their ratio is one unit, choice 2.",
    "checkTa": "மாறிலியின் எண்ணளவும் செங்குத்தின் எண்ணளவும் ஏழு. அவற்றின் விகிதம் ஓர் அலகு; தேர்வு 2.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the origin-to-plane distance formula.",
        "ta": "ஆதி–தளத் தொலைவுச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "d=\\dfrac{|7|}{\\sqrt{3^2+(-6)^2+2^2}}",
          "d=\\dfrac77=1"
        ]
      }
    ],
    "historical": {
      "session": "July 2024",
      "question": "18",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q20": {
    "diagram": null,
    "planEn": "Before subtracting plane constants, make the coordinate coefficients identical. Divide the entire second equation by two, including its constant. Then divide the absolute difference of the constants by the magnitude of the common normal.",
    "planTa": "தள மாறிலிகளைக் கழிப்பதற்கு முன் ஆயக்கெழுக்களை ஒன்றாக்குக. இரண்டாம் சமன்பாட்டின் மாறிலி உட்பட முழுவதையும் இரண்டால் வகுக்க. பின்னர் மாறிலிகளின் வித்தியாசத்தின் தனிமதிப்பைப் பொதுச் செங்குத்தின் எண்ணளவால் வகுக்க.",
    "checkEn": "The constant difference is «\\dfrac72» and the normal length is «\\sqrt{14}». Simplifying the quotient gives the first listed choice; simply subtracting the original constants would be wrong.",
    "checkTa": "மாறிலிகளின் வித்தியாசம் «\\dfrac72»; செங்குத்தின் நீளம் «\\sqrt{14}». வகுத்த மதிப்பை எளிமைப்படுத்தினால் முதல் தேர்வு கிடைக்கும். தொடக்க மாறிலிகளை நேரடியாகக் கழிப்பது தவறு.",
    "steps": [
      {
        "m": 1,
        "en": "Normalize the second equation and compute separation.",
        "ta": "இரண்டாம் சமன்பாட்டை இயல்பாக்கித் தொலைவைக் காண்க.",
        "math": [
          "x+2y+3z+\\dfrac72=0",
          "d=\\dfrac{|7-\\dfrac72|}{\\sqrt{14}}",
          "d=\\dfrac7{2\\sqrt{14}}=\\dfrac{\\sqrt7}{2\\sqrt2}"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q21": {
    "diagram": null,
    "planEn": "Direction cosines are components of a unit vector. The sum of the squares of the three components must be one. Substitute the given identical direction cosines and solve for their common denominator.",
    "planTa": "திசைக்கொசைன்கள் அலகு வெக்டரின் கூறுகள். மூன்று கூறுகளின் வர்க்கக் கூட்டுத்தொகை ஒன்றாக இருக்க வேண்டும். கொடுத்த சம திசைக்கொசைன்களைப் பிரதியிட்டுப் பொதுப் பகுதியைக் காண்க.",
    "checkEn": "Both signs of «c» produce unit direction vectors; the directions are opposite but both are valid. Select choice 2.",
    "checkTa": "«c»-ன் இரு குறிகளும் அலகுத் திசை வெக்டர்களைக் கொடுக்கும்; திசைகள் எதிரெதிரானவை, இரண்டும் பொருந்தும். தேர்வு 2.",
    "steps": [
      {
        "m": 1,
        "en": "Use the unit direction identity.",
        "ta": "அலகுத் திசை முற்றொருமையைப் பயன்படுத்துக.",
        "math": [
          "\\dfrac1{c^2}+\\dfrac1{c^2}+\\dfrac1{c^2}=1",
          "c^2=3",
          "c=\\pm\\sqrt3"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "6",
      "marks": 1
    }
  },
  "g12-ch6-ex6.10-q22": {
    "diagram": null,
    "planEn": "The direction vector has no first component, so every point of the line has the same first coordinate. This immediately eliminates options containing a different first coordinate. Use two simple parameter values to confirm the remaining pair.",
    "planTa": "திசை வெக்டரின் முதல் கூறு பூச்சியம்; எனவே கோட்டின் எல்லாப் புள்ளிகளுக்கும் முதல் ஆயம் ஒன்றே. வேறு முதல் ஆயமுள்ள தேர்வுகளை உடனே நீக்கலாம். மீதமுள்ள புள்ளிச் சோடியை இரு எளிய துணையலகுகளால் உறுதிசெய்க.",
    "checkEn": "Both points have first coordinate one. Their other coordinates correspond to parameter values zero and one, respectively. Choice 3.",
    "checkTa": "இரு புள்ளிகளுக்கும் முதல் ஆயம் ஒன்று. மற்ற ஆயங்கள் முறையே பூச்சியம், ஒன்று என்ற துணையலகுகளுக்குப் பொருந்துகின்றன. தேர்வு 3.",
    "steps": [
      {
        "m": 1,
        "en": "Write the coordinates and test two parameters.",
        "ta": "ஆயங்களை எழுதி இரு துணையலகுகளைப் பிரதியிடுக.",
        "math": [
          "(x,y,z)=(1,-2+6t,-1-t)",
          "t=0:\\ (1,-2,-1)",
          "t=1:\\ (1,4,-2)"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q23": {
    "diagram": null,
    "planEn": "First find the distance of the point from the origin using its three coordinates. The stated distance to the plane is twice that value. Use the point-to-plane formula, then solve both signs of the absolute-value equation.",
    "planTa": "முதலில் மூன்று ஆயங்களைப் பயன்படுத்திப் புள்ளியிலிருந்து ஆதிக்கான தொலைவைக் காண்க. தளத்திற்கான தொலைவு அதன் இரு மடங்கு எனக் கொடுக்கப்பட்டுள்ளது. புள்ளி–தளத் தொலைவுச் சூத்திரத்தைப் பயன்படுத்தி தனிமதிப்புச் சமன்பாட்டின் இரு குறிகளையும் தீர்க்க.",
    "checkEn": "For «k=3» or «k=-9», the numerator has absolute value six. Both therefore give plane distance «2\\sqrt3». Select choice 4.",
    "checkTa": "«k=3» அல்லது «k=-9» எனில் தொகுதியின் தனிமதிப்பு ஆறு. இரண்டிலும் தளத் தொலைவு «2\\sqrt3». தேர்வு 4.",
    "steps": [
      {
        "m": 1,
        "en": "Set the plane distance to twice the origin distance.",
        "ta": "தளத் தொலைவை ஆதி தொலைவின் இரு மடங்காக அமைக்க.",
        "math": [
          "OP=\\sqrt{1+1+1}=\\sqrt3",
          "\\dfrac{|3+k|}{\\sqrt3}=2\\sqrt3",
          "|3+k|=6",
          "k=3,\\ -9"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q24": {
    "diagram": null,
    "planEn": "Parallel planes have proportional normals. The first coordinate tells us that the second normal is twice the first. Compare the second and third coordinates using that multiplier, keeping the negative signs attached to the parameters.",
    "planTa": "இணைத் தளங்களின் செங்குத்து வெக்டர்கள் விகிதத்தில் அமையும். முதல் ஆயத்திலிருந்து இரண்டாம் செங்குத்து முதலாமதன் இரு மடங்கு என அறியலாம். துணையலகுகளின் எதிர்க்குறிகளைப் பாதுகாத்து இரண்டாம், மூன்றாம் ஆயங்களை அந்த மடங்குடன் ஒப்பிடுக.",
    "checkEn": "The normals become «(2,\\dfrac12,1)» and «(4,1,2)», exactly proportional. The constants are not in the same ratio, so the planes are distinct. Choice 3.",
    "checkTa": "செங்குத்துகள் «(2,\\dfrac12,1)», «(4,1,2)» ஆகின்றன; அவை துல்லியமான விகிதத்தில் உள்ளன. மாறிலிகள் அதே விகிதத்தில் இல்லை; எனவே தளங்கள் வெவ்வேறானவை. தேர்வு 3.",
    "steps": [
      {
        "m": 1,
        "en": "Compare proportional normal components.",
        "ta": "விகிதச் செங்குத்துக் கூறுகளை ஒப்பிடுக.",
        "math": [
          "(4,1,-\\mu)=2(2,-\\lambda,1)",
          "1=-2\\lambda",
          "-\\mu=2",
          "\\lambda=-\\dfrac12,\\quad\\mu=-2"
        ]
      }
    ]
  },
  "g12-ch6-ex6.10-q25": {
    "diagram": null,
    "planEn": "Use the origin-to-plane distance formula with the given constant and normal. Both sides of the distance equation are positive, so squaring is valid. The problem explicitly requires the positive parameter, so reject the negative root.",
    "planTa": "கொடுத்த மாறிலியையும் செங்குத்தையும் பயன்படுத்தி ஆதி–தளத் தொலைவுச் சூத்திரத்தை அமைக்க. தொலைவுச் சமன்பாட்டின் இரு பக்கங்களும் நேர்மம்; வர்க்கப்படுத்தலாம். வினாவில் துணையலகு நேர்மம் எனக் குறிப்பிடுவதால் எதிர்ம மூலத்தை நீக்குக.",
    "checkEn": "Substituting «\\lambda=2\\sqrt3» gives squared normal length «4+9+12=25». The distance is therefore «\\dfrac15», as required. Select choice 1.",
    "checkTa": "«\\lambda=2\\sqrt3» எனப் பிரதியிட்டால் செங்குத்து நீள வர்க்கம் «4+9+12=25». எனவே தொலைவு கேட்டபடி «\\dfrac15». தேர்வு 1.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the distance formula and keep the positive root.",
        "ta": "தொலைவுச் சூத்திரத்தைப் பயன்படுத்தி நேர்ம மூலத்தை எடுக்க.",
        "math": [
          "\\dfrac1{\\sqrt{4+9+\\lambda^2}}=\\dfrac15",
          "13+\\lambda^2=25",
          "\\lambda^2=12",
          "\\lambda=2\\sqrt3"
        ]
      }
    ]
  },
  "g12-ch6-example-6.1": {
    "diagram": null,
    "planEn": "Walk around the triangle in order; the three side vectors add to zero. Their lengths are the usual side lengths. Square the isolated side vector using the dot product, then use the supplementary angle between the other two directed sides.",
    "planTa": "முக்கோணத்தைச் சுற்றி வரும்போது மூன்று பக்க வெக்டர்களின் கூட்டுத்தொகை பூச்சியம். அவற்றின் நீளங்கள் வழக்கமான பக்க நீளங்கள். ஒரு பக்க வெக்டரைத் தனிமைப்படுத்தி திசையிலிப் பெருக்கலால் வர்க்கப்படுத்துக; மற்ற இரு திசைப் பக்கங்களின் மிகைநிரப்புக் கோணத்தைப் பயன்படுத்துக.",
    "checkEn": "When «A=90^\\circ», the cosine term vanishes and the first formula becomes Pythagoras' theorem. Relabelling the vertices cyclically gives the other two.",
    "checkTa": "«A=90^\\circ» எனில் கொசைன் உறுப்பு நீங்கி முதல் சூத்திரம் பிதாகரஸ் தேற்றமாகிறது. உச்சிகளின் பெயர்களைச் சுழற்சி முறையில் மாற்றினால் மற்ற இரண்டும் கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Choose cyclic side vectors.",
        "ta": "சுழற்சிப் பக்க வெக்டர்களைத் தேர்க.",
        "math": [
          "\\mathbf a=\\overrightarrow{BC}",
          "\\mathbf b=\\overrightarrow{CA}",
          "\\mathbf c=\\overrightarrow{AB}",
          "\\mathbf a+\\mathbf b+\\mathbf c=\\mathbf0"
        ]
      },
      {
        "m": 1,
        "en": "Square the isolated vector.",
        "ta": "தனிமைப்படுத்திய வெக்டரை வர்க்கப்படுத்துக.",
        "math": [
          "\\mathbf a=-(\\mathbf b+\\mathbf c)",
          "\\begin{aligned}a^2&=b^2+c^2\\\\&\\quad+2\\mathbf b\\cdot\\mathbf c\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Use the exterior angle.",
        "ta": "வெளிக்கோணத்தைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf b\\cdot\\mathbf c=bc\\cos(\\pi-A)",
          "=-bc\\cos A"
        ]
      },
      {
        "m": 1,
        "en": "Obtain the first cosine formula.",
        "ta": "முதல் கொசைன் சூத்திரத்தைக் காண்க.",
        "math": [
          "a^2=b^2+c^2-2bc\\cos A"
        ]
      },
      {
        "m": 1,
        "en": "Relabel cyclically.",
        "ta": "சுழற்சி முறையில் பெயர்களை மாற்றுக.",
        "math": [
          "b^2=c^2+a^2-2ca\\cos B",
          "c^2=a^2+b^2-2ab\\cos C"
        ]
      }
    ]
  },
  "g12-ch6-example-6.2": {
    "diagram": null,
    "planEn": "A projection extracts the component along a chosen direction. Start with the same closed triangle of side vectors, dot its isolated side with itself, and divide by its positive length.",
    "planTa": "வீழல் என்பது தேர்ந்தெடுத்த திசையில் உள்ள கூறு. மூடிய முக்கோணத்தின் பக்க வெக்டர்களில் ஒரு பக்கத்தைத் தனிமைப்படுத்தி தன்னுடன் திசையிலிப் பெருக்கல் செய்து அதன் நேர்ம நீளத்தால் வகுக்க.",
    "checkEn": "The minus signs cancel because «\\cos(\\pi-C)=-\\cos C» and similarly for the other angle. Cyclic relabelling covers all three sides.",
    "checkTa": "«\\cos(\\pi-C)=-\\cos C» என்பதாலும் மற்ற கோணத்திற்கும் அதே பண்பு பொருந்துவதாலும் எதிர்க்குறிகள் நீங்குகின்றன. சுழற்சி மாற்றத்தால் மூன்று பக்கங்களும் கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Write the closed triangle relation.",
        "ta": "மூடிய முக்கோண உறவை எழுதுக.",
        "math": [
          "\\mathbf a+\\mathbf b+\\mathbf c=\\mathbf0",
          "\\mathbf a=-\\mathbf b-\\mathbf c"
        ]
      },
      {
        "m": 1,
        "en": "Take the dot product and use exterior angles.",
        "ta": "திசையிலிப் பெருக்கலையும் வெளிக்கோணங்களையும் பயன்படுத்துக.",
        "math": [
          "a^2=-\\mathbf a\\cdot\\mathbf b-\\mathbf a\\cdot\\mathbf c",
          "\\begin{aligned}a^2&=ab\\cos C\\\\&\\quad+ac\\cos B\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Divide by the side length and relabel.",
        "ta": "பக்க நீளத்தால் வகுத்துச் சுழற்சி மாற்றம் செய்க.",
        "math": [
          "a=b\\cos C+c\\cos B",
          "b=c\\cos A+a\\cos C",
          "c=a\\cos B+b\\cos A"
        ]
      }
    ]
  },
  "g12-ch6-example-6.3": {
    "diagram": null,
    "planEn": "Choose two unit vectors whose signed directions are the negative of the first angle and the positive second angle. Their dot product can be evaluated geometrically and by multiplying corresponding components. Equate the results.",
    "planTa": "முதல் கோணத்தின் எதிர்மத் திசையிலும் இரண்டாம் கோணத்தின் நேர்மத் திசையிலும் இரு அலகு வெக்டர்களைத் தேர்க. அவற்றின் திசையிலிப் பெருக்கலை வடிவியல் முறையிலும் கூறுகளைப் பெருக்கும் முறையிலும் காணலாம். முடிவுகளைச் சமப்படுத்துக.",
    "checkEn": "At «\\beta=0» both sides become «\\cos\\alpha». The cosine of the directed difference is valid even when the signed turn is outside the smaller included angle.",
    "checkTa": "«\\beta=0» எனில் இரு பக்கங்களும் «\\cos\\alpha» ஆகும். குறியுள்ள கோண வேறுபாடு சிறிய இடைப்பட்ட கோணத்திற்கு வெளியே இருந்தாலும் அதன் கொசைன் பொருந்தும்.",
    "steps": [
      {
        "m": 1,
        "en": "Represent the first unit vector.",
        "ta": "முதல் அலகு வெக்டரை எழுதுக.",
        "math": [
          "\\hat a=(\\cos\\alpha,-\\sin\\alpha)"
        ]
      },
      {
        "m": 1,
        "en": "Represent the second unit vector.",
        "ta": "இரண்டாம் அலகு வெக்டரை எழுதுக.",
        "math": [
          "\\hat b=(\\cos\\beta,\\sin\\beta)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the dot product using the angle.",
        "ta": "கோணம் மூலம் திசையிலிப் பெருக்கலைக் காண்க.",
        "math": [
          "\\hat a\\cdot\\hat b=\\cos(\\alpha+\\beta)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate it using components.",
        "ta": "கூறுகள் மூலம் கணக்கிடுக.",
        "math": [
          "\\begin{aligned}\\hat a\\cdot\\hat b&=\\cos\\alpha\\cos\\beta\\\\&\\quad-\\sin\\alpha\\sin\\beta\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Equate the two expressions.",
        "ta": "இரு கோவைகளையும் சமப்படுத்துக.",
        "math": [
          "\\begin{aligned}\\cos(\\alpha+\\beta)&=\\cos\\alpha\\cos\\beta\\\\&\\quad-\\sin\\alpha\\sin\\beta\\end{aligned}"
        ]
      }
    ],
    "historical": {
      "session": "March 2026",
      "question": "45A",
      "marks": 5
    }
  },
  "g12-ch6-example-6.4": {
    "diagram": null,
    "planEn": "The cross product of two triangle sides has magnitude twice its area. The cyclic side vectors form a closed loop. Cross the closure relation with side vectors and compare magnitudes; dividing by the product of the side lengths gives the sine rule.",
    "planTa": "முக்கோணத்தின் இரு பக்க வெக்டர்களின் பெருக்கல் எண்ணளவு அதன் பரப்பின் இரு மடங்கு. சுழற்சிப் பக்க வெக்டர்கள் மூடிய சுற்றை அமைக்கின்றன. மூடல் உறவுடன் பக்க வெக்டர்களை வெக்டர் பெருக்கல் செய்து எண்ணளவுகளை ஒப்பிடுக; பக்க நீளங்களின் பெருக்கலால் வகுத்தால் சைன் விதி கிடைக்கும்.",
    "checkEn": "Each cross-product magnitude equals twice the same triangle area. For a nondegenerate triangle all three sines and side lengths are positive, so reciprocals are allowed.",
    "checkTa": "ஒவ்வொரு வெக்டர் பெருக்கல் எண்ணளவும் அதே முக்கோணப் பரப்பின் இரு மடங்கு. சிதையாத முக்கோணத்தில் மூன்று சைன்களும் பக்க நீளங்களும் நேர்மம்; ஆகவே தலைகீழி எடுக்கலாம்.",
    "steps": [
      {
        "m": 1,
        "en": "Use the closed triangle of vectors.",
        "ta": "மூடிய முக்கோண வெக்டர்களைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf a+\\mathbf b+\\mathbf c=\\mathbf0"
        ]
      },
      {
        "m": 1,
        "en": "Cross with the first two side vectors.",
        "ta": "முதல் இரு பக்கங்களுடன் வெக்டர் பெருக்கல் செய்க.",
        "math": [
          "\\mathbf a\\times\\mathbf b=\\mathbf c\\times\\mathbf a",
          "\\mathbf b\\times\\mathbf c=\\mathbf a\\times\\mathbf b"
        ]
      },
      {
        "m": 1,
        "en": "Compare magnitudes using supplementary angles.",
        "ta": "மிகைநிரப்புக் கோணங்களால் எண்ணளவுகளை ஒப்பிடுக.",
        "math": [
          "ab\\sin C=bc\\sin A",
          "bc\\sin A=ca\\sin B"
        ]
      },
      {
        "m": 2,
        "en": "Divide by the product of lengths and invert.",
        "ta": "நீளங்களின் பெருக்கலால் வகுத்துத் தலைகீழி எடுக்க.",
        "math": [
          "\\dfrac{\\sin A}{a}=\\dfrac{\\sin B}{b}",
          "\\dfrac{\\sin B}{b}=\\dfrac{\\sin C}{c}",
          "\\dfrac a{\\sin A}=\\dfrac b{\\sin B}=\\dfrac c{\\sin C}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.5": {
    "diagram": null,
    "planEn": "Use the cross product because sine measures the oriented area between two unit vectors. Choose the order from the second angle to the first. Reversing that order would reverse the sign of the answer.",
    "planTa": "சைன் இரு அலகு வெக்டர்களுக்கு இடையிலான திசையுள்ள பரப்பைக் குறிப்பதால் வெக்டர் பெருக்கலைப் பயன்படுத்துக. இரண்டாம் கோணத்திலிருந்து முதல் கோணத்திற்கு வரிசையைத் தேர்க. வரிசையை மாற்றினால் விடையின் குறி மாறும்.",
    "checkEn": "When the angles agree, both sides are zero. Interchanging the angles reverses both signs, so the identity is not restricted to one ordering.",
    "checkTa": "இரு கோணங்களும் சமம் எனில் இரு பக்கங்களும் பூச்சியம். கோணங்களின் வரிசையை மாற்றினால் இரு குறிகளும் மாறும்; எனவே முற்றொருமை ஒரு வரிசைக்கு மட்டும் உரியதல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Write the first unit vector.",
        "ta": "முதல் அலகு வெக்டரை எழுதுக.",
        "math": [
          "\\hat a=(\\cos\\alpha,\\sin\\alpha,0)"
        ]
      },
      {
        "m": 1,
        "en": "Write the second unit vector.",
        "ta": "இரண்டாம் அலகு வெக்டரை எழுதுக.",
        "math": [
          "\\hat b=(\\cos\\beta,\\sin\\beta,0)"
        ]
      },
      {
        "m": 1,
        "en": "Use the directed angle.",
        "ta": "திசையுள்ள கோணத்தைப் பயன்படுத்துக.",
        "math": [
          "\\hat b\\times\\hat a=\\sin(\\alpha-\\beta)\\hat k"
        ]
      },
      {
        "m": 1,
        "en": "Find the vertical component by coordinates.",
        "ta": "ஆயங்கள் மூலம் செங்குத்துக் கூறைக் காண்க.",
        "math": [
          "\\begin{aligned}(\\hat b\\times\\hat a)_z&=\\cos\\beta\\sin\\alpha\\\\&\\quad-\\sin\\beta\\cos\\alpha\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Equate the vertical components.",
        "ta": "செங்குத்துக் கூறுகளைச் சமப்படுத்துக.",
        "math": [
          "\\begin{aligned}\\sin(\\alpha-\\beta)&=\\sin\\alpha\\cos\\beta\\\\&\\quad-\\cos\\alpha\\sin\\beta\\end{aligned}"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "46A",
      "marks": 5
    }
  },
  "g12-ch6-example-6.6": {
    "diagram": null,
    "planEn": "Place the origin at the first vertex. The midpoint position vector is the average of the other two vertices. The segment from the second vertex to the midpoint is half their difference. Adding their squared lengths cancels the mixed dot products.",
    "planTa": "முதல் உச்சியை ஆதியாகக் கொள்க. நடுப்புள்ளியின் நிலை வெக்டர் மற்ற இரு உச்சிகளின் சராசரி. இரண்டாம் உச்சியிலிருந்து நடுப்புள்ளிக்கான வெக்டர் அவற்றின் வித்தியாசத்தின் பாதி. அவற்றின் நீள வர்க்கங்களைக் கூட்டினால் கலப்பு திசையிலிப் பெருக்கல்கள் நீங்கும்.",
    "checkEn": "The same cancellation is the parallelogram law. Both sides depend only on lengths, not the choice of coordinate axes.",
    "checkTa": "இதே நீக்கல் இணைகர விதியாகும். இரு பக்கங்களும் நீளங்களை மட்டுமே சார்ந்தவை; ஆய அச்சுகளின் தேர்வைச் சார்ந்தவை அல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Choose position vectors.",
        "ta": "நிலை வெக்டர்களைத் தேர்க.",
        "math": [
          "\\mathbf b=\\overrightarrow{AB}",
          "\\mathbf c=\\overrightarrow{AC}"
        ]
      },
      {
        "m": 1,
        "en": "Write the two midpoint vectors.",
        "ta": "இரு நடுப்புள்ளி வெக்டர்களை எழுதுக.",
        "math": [
          "\\overrightarrow{AD}=\\dfrac{\\mathbf b+\\mathbf c}{2}",
          "\\overrightarrow{BD}=\\dfrac{\\mathbf c-\\mathbf b}{2}"
        ]
      },
      {
        "m": 1,
        "en": "Expand both squared lengths.",
        "ta": "இரு நீள வர்க்கங்களையும் விரிக்க.",
        "math": [
          "4AD^2=|\\mathbf b+\\mathbf c|^2",
          "4BD^2=|\\mathbf c-\\mathbf b|^2",
          "4(AD^2+BD^2)=2(b^2+c^2)"
        ]
      },
      {
        "m": 2,
        "en": "Rearrange to obtain the theorem.",
        "ta": "தேற்றத்தைப் பெற மறுசீரமைக்க.",
        "math": [
          "AB^2+AC^2=2(AD^2+BD^2)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.7": {
    "diagram": null,
    "planEn": "Take the intersection of two altitudes as the origin. Perpendicularity gives two zero dot products. Add these equations and use symmetry of the dot product to prove that the third altitude passes through the same point.",
    "planTa": "இரு குத்துக்கோடுகள் சந்திக்கும் புள்ளியை ஆதியாகக் கொள்க. செங்குத்து நிபந்தனையால் இரு பூச்சியத் திசையிலிப் பெருக்கல்கள் கிடைக்கும். அவற்றைக் கூட்டி திசையிலிப் பெருக்கலின் பரிமாற்றுப் பண்பால் மூன்றாம் குத்துக்கோடும் அதே புள்ளி வழிச் செல்கிறது என நிறுவுக.",
    "checkEn": "If the intersection is a vertex of a right triangle, the three altitudes already pass through it. The vector argument also works for obtuse triangles.",
    "checkTa": "சந்திப்பு செங்கோண முக்கோணத்தின் ஓர் உச்சியாக இருந்தால் மூன்று குத்துக்கோடுகளும் அந்த உச்சி வழிச் செல்லும். விரிகோண முக்கோணத்திற்கும் வெக்டர் நிரூபணம் பொருந்தும்.",
    "steps": [
      {
        "m": 1,
        "en": "Choose the intersection as origin.",
        "ta": "சந்திப்பை ஆதியாகக் கொள்க.",
        "math": [
          "\\mathbf a=\\overrightarrow{OA}",
          "\\mathbf b=\\overrightarrow{OB}",
          "\\mathbf c=\\overrightarrow{OC}"
        ]
      },
      {
        "m": 1,
        "en": "Use perpendicularity of the first altitude.",
        "ta": "முதல் குத்துக்கோட்டின் செங்குத்தைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf a\\cdot(\\mathbf c-\\mathbf b)=0"
        ]
      },
      {
        "m": 1,
        "en": "Use perpendicularity of the second altitude.",
        "ta": "இரண்டாம் குத்துக்கோட்டின் செங்குத்தைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf b\\cdot(\\mathbf a-\\mathbf c)=0"
        ]
      },
      {
        "m": 2,
        "en": "Add and conclude concurrency.",
        "ta": "கூட்டி மூன்று கோடுகளின் சந்திப்பை நிறுவுக.",
        "math": [
          "\\mathbf c\\cdot(\\mathbf a-\\mathbf b)=0",
          "\\overrightarrow{OC}\\cdot\\overrightarrow{BA}=0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.8": {
    "diagram": null,
    "planEn": "Set the first vertex as origin. The midpoint positions are averages. Subtract to obtain two sides of the inner triangle; each is half the corresponding outer side, with reversed direction. The cross product scales by the product of the two factors.",
    "planTa": "முதல் உச்சியை ஆதியாகக் கொள்க. நடுப்புள்ளிகளின் நிலைகள் சராசரிகள். உட்புற முக்கோணத்தின் இரு பக்கங்களை வேறுபாட்டால் காண்க; ஒவ்வொன்றும் வெளிப்புறப் பக்கத்தின் எதிர்த்திசையில் பாதி. வெக்டர் பெருக்கல் இரு அளவுக் காரணிகளின் பெருக்கலுக்கு ஏற்ப மாறும்.",
    "checkEn": "Joining all three midpoints divides the original triangle into four congruent triangles, confirming the one-quarter area ratio.",
    "checkTa": "மூன்று நடுப்புள்ளிகளையும் இணைத்தால் தொடக்க முக்கோணம் நான்கு சர்வசம முக்கோணங்களாகப் பிரிகிறது; இது நான்கில் ஒரு பங்கு பரப்பை உறுதிசெய்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Choose vectors from the first vertex.",
        "ta": "முதல் உச்சியிலிருந்து வெக்டர்களைத் தேர்க.",
        "math": [
          "\\mathbf b=\\overrightarrow{AB}",
          "\\mathbf c=\\overrightarrow{AC}",
          "\\overrightarrow{AD}=\\dfrac{\\mathbf b+\\mathbf c}{2}",
          "\\overrightarrow{AE}=\\dfrac{\\mathbf c}{2}",
          "\\overrightarrow{AF}=\\dfrac{\\mathbf b}{2}"
        ]
      },
      {
        "m": 1,
        "en": "Find the inner sides by subtraction.",
        "ta": "கழித்தலால் உட்புறப் பக்கங்களைக் காண்க.",
        "math": [
          "\\overrightarrow{DE}=-\\dfrac{\\mathbf b}{2}",
          "\\overrightarrow{DF}=-\\dfrac{\\mathbf c}{2}"
        ]
      },
      {
        "m": 1,
        "en": "Compare the cross-product areas.",
        "ta": "வெக்டர் பெருக்கல் பரப்புகளை ஒப்பிடுக.",
        "math": [
          "S_{DEF}=\\dfrac12|\\overrightarrow{DE}\\times\\overrightarrow{DF}|",
          "=\\dfrac18|\\mathbf b\\times\\mathbf c|",
          "=\\dfrac14 S_{ABC}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.9": {
    "diagram": null,
    "planEn": "Work measures force along the displacement. Add the two forces component by component, then subtract the starting position from the ending position. Their dot product is the total work.",
    "planTa": "வேலை என்பது இடப்பெயர்ச்சித் திசையில் விசையின் செயல்பாட்டைக் குறிக்கும். இரு விசைகளையும் கூறுவாரியாகக் கூட்டி இறுதி நிலையிலிருந்து தொடக்க நிலையைக் கழிக்க. அவற்றின் திசையிலிப் பெருக்கல் மொத்த வேலை.",
    "checkEn": "The two separate works are «4+20-6=18» and «-2-8+1=-9». Their sum is nine units.",
    "checkTa": "தனித்தனி வேலைகள் «4+20-6=18», «-2-8+1=-9». அவற்றின் கூட்டுத்தொகை ஒன்பது அலகுகள்.",
    "steps": [
      {
        "m": 1,
        "en": "Add the forces.",
        "ta": "விசைகளைக் கூட்டுக.",
        "math": [
          "\\mathbf F=(1,3,5)"
        ]
      },
      {
        "m": 1,
        "en": "Find the displacement.",
        "ta": "இடப்பெயர்ச்சியைக் காண்க.",
        "math": [
          "\\mathbf d=(6-4,1+3,-3+2)",
          "\\mathbf d=(2,4,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the dot product.",
        "ta": "திசையிலிப் பெருக்கல் செய்க.",
        "math": [
          "W=\\mathbf F\\cdot\\mathbf d",
          "=2+12-5=9"
        ]
      }
    ]
  },
  "g12-ch6-example-6.10": {
    "diagram": null,
    "planEn": "The unknown parameter occurs only in the third coordinate of the final point. Find the total force and displacement, then use the given work to obtain a linear equation in the parameter.",
    "planTa": "தெரியாத துணையலகு இறுதிப் புள்ளியின் மூன்றாம் ஆயத்தில் மட்டும் உள்ளது. தொகுபயன் விசையையும் இடப்பெயர்ச்சியையும் கண்டு கொடுத்த வேலையைப் பயன்படுத்தித் துணையலகிற்கான நேரியல் சமன்பாட்டை அமைக்க.",
    "checkEn": "At «\\lambda=-4», the displacement becomes «(3,-4,-3)». The dot product with the resultant is «15+4-3=16», as required.",
    "checkTa": "«\\lambda=-4» எனில் இடப்பெயர்ச்சி «(3,-4,-3)». தொகுபயன் விசையுடனான திசையிலிப் பெருக்கல் «15+4-3=16»; கொடுத்த மதிப்பு கிடைக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find the resultant force.",
        "ta": "தொகுபயன் விசையைக் காண்க.",
        "math": [
          "\\mathbf F=(5,-1,1)"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the initial position.",
        "ta": "தொடக்க நிலையைக் கழிக்க.",
        "math": [
          "\\mathbf d=(3,-4,\\lambda+1)"
        ]
      },
      {
        "m": 1,
        "en": "Use the work equation and solve.",
        "ta": "வேலைச் சமன்பாட்டைப் பயன்படுத்தித் தீர்க்க.",
        "math": [
          "W=15+4+\\lambda+1",
          "\\lambda+20=16",
          "\\lambda=-4"
        ]
      }
    ]
  },
  "g12-ch6-example-6.11": {
    "diagram": null,
    "planEn": "Torque is the cross product of the lever-arm vector and the force. The lever arm must point from the pivot to a point on the line of action, not in the reverse direction. Normalize the resulting torque to obtain direction cosines.",
    "planTa": "திருப்புவிசை என்பது நெம்புகோல் வெக்டருக்கும் விசைக்கும் இடையிலான வெக்டர் பெருக்கல். நெம்புகோல் வெக்டர் சுழற்சி மையத்திலிருந்து விசை செயல்படும் கோட்டின் புள்ளியை நோக்க வேண்டும்; எதிர்த்திசையில் அல்ல. திருப்புவிசையை அலகு வெக்டராக மாற்றித் திசைக்கொசைன்களைக் காண்க.",
    "checkEn": "The torque is perpendicular to both the lever arm and the force. The direction cosines have squared sum «\\dfrac{1+4}{5}=1».",
    "checkTa": "திருப்புவிசை நெம்புகோல் வெக்டருக்கும் விசைக்கும் செங்குத்தானது. திசைக்கொசைன்களின் வர்க்கக் கூட்டுத்தொகை «\\dfrac{1+4}{5}=1».",
    "steps": [
      {
        "m": 1,
        "en": "Find the lever arm and force.",
        "ta": "நெம்புகோல் வெக்டரையும் விசையையும் காண்க.",
        "math": [
          "\\mathbf r=(-2,0,1)",
          "\\mathbf F=(2,1,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Compute their cross product.",
        "ta": "அவற்றின் வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F",
          "\\boldsymbol\\tau=(-1,0,-2)"
        ]
      },
      {
        "m": 1,
        "en": "Find the magnitude and direction cosines.",
        "ta": "எண்ணளவையும் திசைக்கொசைன்களையும் காண்க.",
        "math": [
          "|\\boldsymbol\\tau|=\\sqrt{1+4}=\\sqrt5",
          "\\left(-\\dfrac1{\\sqrt5},0,-\\dfrac2{\\sqrt5}\\right)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.12": {
    "diagram": null,
    "planEn": "Compute the scalar triple product as a determinant. The row for the third vector starts with zero; include it so the component columns remain aligned. The determinant is signed, unlike physical volume.",
    "planTa": "திசையிலி முப்பெருக்கலை அணிக்கோவையாகக் கணக்கிடுக. மூன்றாம் வெக்டரின் முதல் கூறு பூச்சியம்; ஆய நிரல்கள் சரியாக அமைய அதையும் எழுதுக. கன அளவைப் போலல்லாமல் அணிக்கோவைக்குக் குறி உண்டு.",
    "checkEn": "Alternatively, the cross product of the last two vectors is «(6,5,4)». Dotting it with the first gives «-18-5+20=-3».",
    "checkTa": "மற்றொரு முறையில் இறுதி இரு வெக்டர்களின் வெக்டர் பெருக்கல் «(6,5,4)». முதல் வெக்டருடன் திசையிலிப் பெருக்கினால் «-18-5+20=-3».",
    "steps": [
      {
        "m": 1,
        "en": "Arrange the component determinant.",
        "ta": "கூறுகளின் அணிக்கோவையை அமைக்க.",
        "math": [
          "D=\\begin{vmatrix}-3&-1&5\\\\1&-2&1\\\\0&4&-5\\end{vmatrix}"
        ]
      },
      {
        "m": 1,
        "en": "Expand the determinant.",
        "ta": "அணிக்கோவையை விரிக்க.",
        "math": [
          "D=-3(10-4)-5+5(4)",
          "D=-3"
        ]
      }
    ]
  },
  "g12-ch6-example-6.13": {
    "diagram": null,
    "planEn": "Use the three edges as rows in a scalar triple product. The signed determinant measures oriented volume; the absolute value gives the geometric volume.",
    "planTa": "மூன்று விளிம்புகளையும் திசையிலி முப்பெருக்கலின் நிரைகளாகப் பயன்படுத்துக. குறியுள்ள அணிக்கோவை திசையுள்ள கன அளவைக் குறிக்கும்; அதன் தனிமதிப்பு வடிவியல் கன அளவு.",
    "checkEn": "Swapping two edges changes the determinant from «-7» to «7» but does not change the volume.",
    "checkTa": "இரு விளிம்புகளை இடமாற்றினால் அணிக்கோவை «-7»-லிருந்து «7» ஆக மாறும்; கன அளவு மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Set up the signed determinant.",
        "ta": "குறியுள்ள அணிக்கோவையை அமைக்க.",
        "math": [
          "D=\\begin{vmatrix}2&-3&4\\\\1&2&-1\\\\3&-1&2\\end{vmatrix}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate and take the absolute value.",
        "ta": "கணக்கிட்டுத் தனிமதிப்பு எடுக்க.",
        "math": [
          "D=6+15-28=-7",
          "V=|-7|=7"
        ]
      }
    ]
  },
  "g12-ch6-example-6.14": {
    "diagram": null,
    "planEn": "Three vectors are coplanar when their scalar triple product vanishes. Here there is an even shorter check: add the first two vectors and compare with the third.",
    "planTa": "மூன்று வெக்டர்களின் திசையிலி முப்பெருக்கல் பூச்சியம் எனில் அவை ஒரே தளத்தில் அமையும். இங்கு சுருக்கமான சரிபார்ப்பு உள்ளது: முதல் இரு வெக்டர்களைக் கூட்டி மூன்றாமதுடன் ஒப்பிடுக.",
    "checkEn": "The component sums are «(3,1,-1)», exactly the third vector. Thus it belongs to the span of the first two.",
    "checkTa": "கூறுகளின் கூட்டுத்தொகை «(3,1,-1)» என்பது மூன்றாம் வெக்டரே. ஆகவே அது முதல் இரண்டின் நேரியல் சேர்ப்பில் அமைகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Set up the scalar triple product.",
        "ta": "திசையிலி முப்பெருக்கலை அமைக்க.",
        "math": [
          "D=\\begin{vmatrix}1&2&-3\\\\2&-1&2\\\\3&1&-1\\end{vmatrix}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate and conclude coplanarity.",
        "ta": "கணக்கிட்டு ஒருதளப் பண்பை நிறுவுக.",
        "math": [
          "D=-1+16-15=0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.15": {
    "diagram": null,
    "planEn": "Coplanarity means the determinant of the three component rows equals zero. The unknown occurs in only one entry, so expansion gives a linear equation.",
    "planTa": "ஒருதளப் பண்பு என்பது மூன்று கூறு நிரைகளின் அணிக்கோவை பூச்சியம் எனப் பொருள்படும். தெரியாத மதிப்பு ஒரே உறுப்பில் உள்ளதால் விரிவாக்கம் நேரியல் சமன்பாட்டைத் தரும்.",
    "checkEn": "Substituting «m=-3» gives the determinant expansion «22+11-33=0».",
    "checkTa": "«m=-3» எனப் பிரதியிட்டால் அணிக்கோவை விரிவாக்கம் «22+11-33=0».",
    "steps": [
      {
        "m": 1,
        "en": "Write the determinant condition.",
        "ta": "அணிக்கோவை நிபந்தனையை எழுதுக.",
        "math": [
          "\\begin{vmatrix}2&-1&3\\\\3&2&1\\\\1&m&4\\end{vmatrix}=0"
        ]
      },
      {
        "m": 1,
        "en": "Expand along the first row.",
        "ta": "முதல் நிரை வழியாக விரிக்க.",
        "math": [
          "2(8-m)+11+3(3m-2)=0"
        ]
      },
      {
        "m": 1,
        "en": "Collect terms and solve.",
        "ta": "உறுப்புகளைச் சேர்த்துத் தீர்க்க.",
        "math": [
          "7m+21=0",
          "m=-3"
        ]
      }
    ]
  },
  "g12-ch6-example-6.16": {
    "diagram": null,
    "planEn": "To test four points, take one as a common origin for three connecting vectors. If their signed volume is zero, the three connectors lie in one plane through that point. Do not use the original four position vectors as unrelated determinant rows.",
    "planTa": "நான்கு புள்ளிகளைச் சோதிக்க ஒன்றை மூன்று இணைப்பு வெக்டர்களின் பொது ஆதியாகக் கொள்க. அவற்றின் குறியுள்ள கன அளவு பூச்சியம் எனில் மூன்று இணைப்புகளும் அப்புள்ளி வழியிலான ஒரே தளத்தில் அமையும். தொடக்க நான்கு நிலை வெக்டர்களைத் தொடர்பற்ற நிரைகளாகப் பயன்படுத்த வேண்டாம்.",
    "checkEn": "The three connector vectors are linearly dependent because their determinant is zero. This establishes coplanarity of all four original points.",
    "checkTa": "மூன்று இணைப்பு வெக்டர்களின் அணிக்கோவை பூச்சியமாதலால் அவை நேரியல் சார்புள்ளவை. இதுவே தொடக்க நான்கு புள்ளிகளின் ஒருதளப் பண்பை நிறுவுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Subtract the common starting point.",
        "ta": "பொதுத் தொடக்கப் புள்ளியைக் கழிக்க.",
        "math": [
          "\\overrightarrow{AB}=(10,-12,-4)",
          "\\overrightarrow{AC}=(-6,10,-6)",
          "\\overrightarrow{AD}=(-4,2,10)"
        ]
      },
      {
        "m": 1,
        "en": "Form the determinant.",
        "ta": "அணிக்கோவையை அமைக்க.",
        "math": [
          "D=\\begin{vmatrix}10&-12&-4\\\\-6&10&-6\\\\-4&2&10\\end{vmatrix}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate and conclude.",
        "ta": "கணக்கிட்டு முடிவைக் கூறுக.",
        "math": [
          "D=1120-1008-112=0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.17": {
    "diagram": null,
    "planEn": "The three original vectors lie in one plane through the origin. Adding any two gives another vector in that plane. To express this as a determinant proof, expand the triple product by linearity; every repeated-vector term vanishes.",
    "planTa": "மூன்று தொடக்க வெக்டர்களும் ஆதி வழியிலான ஒரே தளத்தில் உள்ளன. ஏதேனும் இரண்டைக் கூட்டினாலும் அதே தளத்தில் மற்றொரு வெக்டர் கிடைக்கும். அணிக்கோவை நிரூபணத்திற்கு நேரியல் பண்பால் முப்பெருக்கலை விரிக்க; மீண்டும் வரும் வெக்டருள்ள உறுப்பு பூச்சியம்.",
    "checkEn": "Both surviving terms have cyclic order, so they have the same sign. The original determinant is zero by hypothesis.",
    "checkTa": "மீதமுள்ள இரு உறுப்புகளும் சுழற்சி வரிசையில் உள்ளதால் ஒரே குறியைக் கொண்டவை. நிபந்தனையின்படி தொடக்க அணிக்கோவை பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Name the three sums.",
        "ta": "மூன்று கூட்டல் வெக்டர்களைப் பெயரிடுக.",
        "math": [
          "\\mathbf u=\\mathbf a+\\mathbf b",
          "\\mathbf v=\\mathbf b+\\mathbf c",
          "\\mathbf w=\\mathbf c+\\mathbf a"
        ]
      },
      {
        "m": 1,
        "en": "Expand by linearity and discard repeated vectors.",
        "ta": "நேரியல் பண்பால் விரித்துத் திரும்பும் வெக்டர்களை நீக்குக.",
        "math": [
          "D=[\\mathbf u,\\mathbf v,\\mathbf w]",
          "\\begin{aligned}D&=[\\mathbf a,\\mathbf b,\\mathbf c]\\\\&\\quad+[\\mathbf b,\\mathbf c,\\mathbf a]\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Use cyclic order and coplanarity.",
        "ta": "சுழற்சி வரிசையையும் ஒருதளப் பண்பையும் பயன்படுத்துக.",
        "math": [
          "[\\mathbf u,\\mathbf v,\\mathbf w]=2[\\mathbf a,\\mathbf b,\\mathbf c]",
          "=0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.18": {
    "diagram": null,
    "planEn": "Subtract the second vector from the third inside the determinant. Adding or subtracting one determinant row from another preserves its value. The third row becomes the original third vector; then remove the repeated contributions.",
    "planTa": "அணிக்கோவையின் மூன்றாம் வெக்டரிலிருந்து இரண்டாவதைக் கழிக்க. ஒரு நிரையை மற்றொரு நிரையுடன் கூட்டினாலும் கழித்தாலும் அணிக்கோவை மதிப்பு மாறாது. மூன்றாம் நிரை தொடக்க மூன்றாம் வெக்டராகும்; பின்னர் மீண்டும் வரும் பங்களிப்புகளை நீக்குக.",
    "checkEn": "The row operations apply even if the original vectors are dependent, so no division by a determinant is required.",
    "checkTa": "தொடக்க வெக்டர்கள் சார்புள்ளவையாக இருந்தாலும் நிரைச் செயல்பாடுகள் பொருந்தும்; அணிக்கோவையால் வகுக்க வேண்டியதில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Name the rows of the new determinant.",
        "ta": "புதிய அணிக்கோவையின் நிரைகளைப் பெயரிடுக.",
        "math": [
          "\\mathbf u=\\mathbf a+\\mathbf c",
          "\\mathbf v=\\mathbf a+\\mathbf b",
          "\\mathbf w=\\mathbf a+\\mathbf b+\\mathbf c"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the second row from the third.",
        "ta": "மூன்றாம் நிரையிலிருந்து இரண்டாமதைக் கழிக்க.",
        "math": [
          "[\\mathbf u,\\mathbf v,\\mathbf w]",
          "=[\\mathbf u,\\mathbf v,\\mathbf c]",
          "=[\\mathbf a,\\mathbf v,\\mathbf c]"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the first row from the second.",
        "ta": "இரண்டாம் நிரையிலிருந்து முதலாமதைக் கழிக்க.",
        "math": [
          "[\\mathbf a,\\mathbf v,\\mathbf c]",
          "=[\\mathbf a,\\mathbf b,\\mathbf c]"
        ]
      }
    ],
    "historical": {
      "session": "March 2025",
      "question": "35",
      "marks": 3
    }
  },
  "g12-ch6-example-6.19": {
    "diagram": null,
    "planEn": "Name the original scalar triple product and the three cyclic cross products. Expand the cross product of the last two new vectors by the vector triple-product identity. One dot product vanishes by perpendicularity, leaving a multiple of the original third vector.",
    "planTa": "தொடக்கத் திசையிலி முப்பெருக்கலையும் மூன்று சுழற்சி வெக்டர் பெருக்கல்களையும் பெயரிடுக. இறுதி இரு புதிய வெக்டர்களின் பெருக்கலை வெக்டர் முப்பெருக்கல் முற்றொருமையால் விரிக்க. செங்குத்து நிபந்தனையால் ஒரு திசையிலிப் பெருக்கல் நீங்கி தொடக்க மூன்றாம் வெக்டரின் மடங்கு மீளும்.",
    "checkEn": "The cyclic triple products have the same value «D». The final product is «D^2», which remains nonnegative for either orientation and zero for coplanar vectors.",
    "checkTa": "சுழற்சி முப்பெருக்கல்களுக்கு ஒரே மதிப்பு «D». இறுதி மதிப்பு «D^2»; எந்தத் திசை வரிசையிலும் எதிர்மமற்றது, ஒருதள வெக்டர்களுக்கு பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Name the determinant and cyclic products.",
        "ta": "அணிக்கோவையையும் சுழற்சிப் பெருக்கல்களையும் பெயரிடுக.",
        "math": [
          "D=[\\mathbf a,\\mathbf b,\\mathbf c]",
          "\\mathbf u=\\mathbf a\\times\\mathbf b",
          "\\mathbf v=\\mathbf b\\times\\mathbf c",
          "\\mathbf w=\\mathbf c\\times\\mathbf a"
        ]
      },
      {
        "m": 1,
        "en": "Expand the cross product of the last two.",
        "ta": "இறுதி இரண்டின் வெக்டர் பெருக்கலை விரிக்க.",
        "math": [
          "\\mathbf v\\times\\mathbf w=\\mathbf R",
          "\\begin{aligned}\\mathbf R&=(\\mathbf v\\cdot\\mathbf a)\\mathbf c\\\\&\\quad-(\\mathbf v\\cdot\\mathbf c)\\mathbf a\\\\&=D\\mathbf c\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Dot with the first product.",
        "ta": "முதல் பெருக்கலுடன் திசையிலிப் பெருக்கல் செய்க.",
        "math": [
          "[\\mathbf u,\\mathbf v,\\mathbf w]=D(\\mathbf u\\cdot\\mathbf c)",
          "=D^2"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "35",
      "marks": 3
    }
  },
  "g12-ch6-example-6.20": {
    "diagram": null,
    "planEn": "Treat the first cross product as a single vector. Then expand its cross product with the second cross product. It is perpendicular to the original first vector, so the term involving that dot product vanishes.",
    "planTa": "முதல் வெக்டர் பெருக்கலை ஒரே வெக்டராகக் கொள்க. பின்னர் இரண்டாம் வெக்டர் பெருக்கலுடன் அதன் பெருக்கலை விரிக்க. அது தொடக்க முதல் வெக்டருக்குச் செங்குத்தானது; ஆகவே அந்தத் திசையிலிப் பெருக்கல் உள்ள உறுப்பு நீங்கும்.",
    "checkEn": "The surviving coefficient is a cyclic rotation of the original scalar triple product, so its sign is unchanged.",
    "checkTa": "மீதமுள்ள கெழு தொடக்கத் திசையிலி முப்பெருக்கலின் சுழற்சி வரிசை; எனவே அதன் குறி மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Define the intermediate vector.",
        "ta": "இடைநிலை வெக்டரை வரையறுக்க.",
        "math": [
          "\\mathbf u=\\mathbf a\\times\\mathbf b",
          "\\mathbf u\\cdot\\mathbf a=0"
        ]
      },
      {
        "m": 1,
        "en": "Apply the vector triple-product identity.",
        "ta": "வெக்டர் முப்பெருக்கல் முற்றொருமையைப் பயன்படுத்துக.",
        "math": [
          "\\mathbf R=\\mathbf u\\times(\\mathbf a\\times\\mathbf c)",
          "\\begin{aligned}\\mathbf R&=(\\mathbf u\\cdot\\mathbf c)\\mathbf a\\\\&\\quad-(\\mathbf u\\cdot\\mathbf a)\\mathbf c\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Use cyclic order and substitute.",
        "ta": "சுழற்சி வரிசையைப் பயன்படுத்திப் பிரதியிடுக.",
        "math": [
          "\\mathbf u\\cdot\\mathbf c=[\\mathbf a,\\mathbf b,\\mathbf c]",
          "\\mathbf u\\times(\\mathbf a\\times\\mathbf c)",
          "=[\\mathbf a,\\mathbf b,\\mathbf c]\\mathbf a"
        ]
      }
    ]
  },
  "g12-ch6-example-6.21": {
    "diagram": null,
    "planEn": "There are two ways to expand a cross product of two cross products. Name each inner product separately. Treat one as a single vector at a time, and apply the appropriate left- or right-associated identity.",
    "planTa": "இரு வெக்டர் பெருக்கல்களின் பெருக்கலை இரு முறைகளில் விரிக்கலாம். ஒவ்வொரு உள் பெருக்கலையும் தனியாகப் பெயரிடுக. ஒருமுறைக்கு ஒன்றை ஒரே வெக்டராகக் கொண்டு இடப்புற அல்லது வலப்புற அடைப்புக்குறிக்கான முற்றொருமையைப் பயன்படுத்துக.",
    "checkEn": "Both expansions evaluate the same vector. They also remain valid if either normal is zero or if the two normals are parallel.",
    "checkTa": "இரு விரிவாக்கங்களும் ஒரே வெக்டரைக் கணக்கிடுகின்றன. ஏதேனும் செங்குத்து பூச்சியமாக இருந்தாலும் அல்லது இரு செங்குத்துகள் இணையாக இருந்தாலும் பொருந்தும்.",
    "steps": [
      {
        "m": 1,
        "en": "Name the two inner products.",
        "ta": "இரு உள் பெருக்கல்களையும் பெயரிடுக.",
        "math": [
          "\\mathbf p=\\mathbf a\\times\\mathbf b",
          "\\mathbf q=\\mathbf c\\times\\mathbf d",
          "\\mathbf R=\\mathbf p\\times\\mathbf q"
        ]
      },
      {
        "m": 1,
        "en": "Expand using the first intermediate vector.",
        "ta": "முதல் இடைநிலை வெக்டரால் விரிக்க.",
        "math": [
          "\\begin{aligned}\\mathbf R&=(\\mathbf p\\cdot\\mathbf d)\\mathbf c\\\\&\\quad-(\\mathbf p\\cdot\\mathbf c)\\mathbf d\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Convert coefficients to scalar triple products.",
        "ta": "கெழுக்களைத் திசையிலி முப்பெருக்கல்களாக மாற்றுக.",
        "math": [
          "\\begin{aligned}\\mathbf R&=[\\mathbf a,\\mathbf b,\\mathbf d]\\mathbf c\\\\&\\quad-[\\mathbf a,\\mathbf b,\\mathbf c]\\mathbf d\\end{aligned}"
        ]
      },
      {
        "m": 2,
        "en": "Expand using the other intermediate vector.",
        "ta": "மற்ற இடைநிலை வெக்டரால் விரிக்க.",
        "math": [
          "\\begin{aligned}\\mathbf R&=(\\mathbf a\\cdot\\mathbf q)\\mathbf b\\\\&\\quad-(\\mathbf b\\cdot\\mathbf q)\\mathbf a\\end{aligned}",
          "\\begin{aligned}\\mathbf R&=[\\mathbf a,\\mathbf c,\\mathbf d]\\mathbf b\\\\&\\quad-[\\mathbf b,\\mathbf c,\\mathbf d]\\mathbf a\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.22": {
    "diagram": null,
    "planEn": "The brackets specify which two vectors to cross first. A cross product is not associative. Compute the three required dot products once, then apply the two distinct triple-product identities and compare components.",
    "planTa": "எந்த இரு வெக்டர்களை முதலில் பெருக்க வேண்டும் என்பதை அடைப்புக்குறிகள் குறிக்கின்றன. வெக்டர் பெருக்கல் சேர்ப்புப் பண்புடையதல்ல. தேவையான மூன்று திசையிலிப் பெருக்கல்களை ஒருமுறை கண்டு இரு வேறுபட்ட முப்பெருக்கல் முற்றொருமைகளைப் பயன்படுத்திக் கூறுகளை ஒப்பிடுக.",
    "checkEn": "The first components «-35» and «-33» already differ. Thus the two vectors cannot be equal.",
    "checkTa": "முதல் கூறுகள் «-35», «-33» ஆகியவையே வேறுபடுகின்றன. எனவே இரு வெக்டர்களும் சமமல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Compute the scalar products.",
        "ta": "திசையிலிப் பெருக்கல்களைக் காண்க.",
        "math": [
          "\\mathbf a\\cdot\\mathbf c=-21",
          "\\mathbf b\\cdot\\mathbf c=14",
          "\\mathbf a\\cdot\\mathbf b=-15"
        ]
      },
      {
        "m": 1,
        "en": "Expand the left-associated product.",
        "ta": "இடப்புற அடைப்புக்குறிப் பெருக்கலை விரிக்க.",
        "math": [
          "(\\mathbf a\\times\\mathbf b)\\times\\mathbf c",
          "=-21\\mathbf b-14\\mathbf a",
          "=(-35,-21,-35)"
        ]
      },
      {
        "m": 1,
        "en": "Expand the right-associated product and compare.",
        "ta": "வலப்புற அடைப்புக்குறிப் பெருக்கலை விரித்து ஒப்பிடுக.",
        "math": [
          "\\mathbf a\\times(\\mathbf b\\times\\mathbf c)",
          "=-21\\mathbf b+15\\mathbf c",
          "=(-33,-54,-48)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.23": {
    "diagram": null,
    "planEn": "Verification requires computing the left side and each right side independently. First find the two inner cross products, then their cross product. For the right sides, use scalar triple products as coefficients of the given vectors.",
    "planTa": "சரிபார்ப்பிற்கு இடப்பக்கத்தையும் ஒவ்வொரு வலப்பக்கத்தையும் தனித்தனியே கணக்கிட வேண்டும். முதல் இரு உள் வெக்டர் பெருக்கல்களையும் பின்னர் அவற்றின் பெருக்கலையும் காண்க. வலப்பக்கங்களுக்கு திசையிலி முப்பெருக்கல்களைக் கொடுத்த வெக்டர்களின் கெழுக்களாகப் பயன்படுத்துக.",
    "checkEn": "All three results have the same three components «(-24,24,-40)». Equality of vectors requires component equality, not just equal magnitudes.",
    "checkTa": "மூன்று முடிவுகளுக்கும் ஒரே மூன்று கூறுகள் «(-24,24,-40)». வெக்டர்கள் சமமாக அவற்றின் கூறுகள் சமமாக வேண்டும்; எண்ணளவுகள் மட்டும் அல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Find the inner cross products.",
        "ta": "உள் வெக்டர் பெருக்கல்களைக் காண்க.",
        "math": [
          "\\mathbf a\\times\\mathbf b=(4,4,0)",
          "\\mathbf c\\times\\mathbf d=(8,-2,-6)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the left-hand side.",
        "ta": "இடப்பக்கத்தைக் கணக்கிடுக.",
        "math": [
          "\\mathbf L=(4,4,0)\\times(8,-2,-6)",
          "\\mathbf L=(-24,24,-40)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the first right-hand side.",
        "ta": "முதல் வலப்பக்கத்தைக் கணக்கிடுக.",
        "math": [
          "[\\mathbf a,\\mathbf b,\\mathbf d]=28",
          "[\\mathbf a,\\mathbf b,\\mathbf c]=12",
          "28\\mathbf c-12\\mathbf d=(-24,24,-40)"
        ]
      },
      {
        "m": 2,
        "en": "Evaluate the second right-hand side.",
        "ta": "இரண்டாம் வலப்பக்கத்தைக் கணக்கிடுக.",
        "math": [
          "[\\mathbf a,\\mathbf c,\\mathbf d]=10",
          "[\\mathbf b,\\mathbf c,\\mathbf d]=34",
          "10\\mathbf b-34\\mathbf a=(-24,24,-40)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.24": {
    "diagram": null,
    "planEn": "A line is fixed by one point and a nonzero direction vector. Adding arbitrary multiples of the direction gives the parametric form. A zero cross product expresses parallelism without a parameter; solving coordinate equations gives Cartesian ratios.",
    "planTa": "ஒரு புள்ளியும் பூச்சியமற்ற திசை வெக்டரும் கோட்டை நிர்ணயிக்கின்றன. திசையின் எல்லா மடங்குகளையும் கூட்டினால் துணையலகு வடிவம் கிடைக்கும். பூச்சிய வெக்டர் பெருக்கல் துணையலகின்றி இணைத்தன்மையைக் குறிக்கும்; ஆயச் சமன்பாடுகளைத் தீர்த்தால் கார்டீசியன் விகிதங்கள் கிடைக்கும்.",
    "checkEn": "At «t=0» the line contains the required point. Every displacement from that point is a multiple of «(4,5,-7)», so all three forms describe the same line.",
    "checkTa": "«t=0» எனில் கோடு கேட்ட புள்ளி வழிச் செல்கிறது. அப்புள்ளியிலிருந்து ஒவ்வோர் இடப்பெயர்ச்சியும் «(4,5,-7)»-ன் மடங்கு; எனவே மூன்று வடிவங்களும் ஒரே கோட்டைக் குறிக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Identify the base point and direction.",
        "ta": "அடிப்புள்ளியையும் திசையையும் காண்க.",
        "math": [
          "\\mathbf p=(1,2,-3)",
          "\\mathbf d=(4,5,-7)"
        ]
      },
      {
        "m": 1,
        "en": "Write both vector forms.",
        "ta": "இரு வெக்டர் வடிவங்களையும் எழுதுக.",
        "math": [
          "\\mathbf r=\\mathbf p+t\\mathbf d",
          "(\\mathbf r-\\mathbf p)\\times\\mathbf d=\\mathbf0"
        ]
      },
      {
        "m": 1,
        "en": "Eliminate the parameter.",
        "ta": "துணையலகை நீக்குக.",
        "math": [
          "x=1+4t,\\quad y=2+5t",
          "z=-3-7t",
          "\\dfrac{x-1}{4}=\\dfrac{y-2}{5}=\\dfrac{z+3}{-7}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.25": {
    "diagram": null,
    "planEn": "The constant part of the vector equation is a base point. The parameter coefficient is the direction. Normalize the direction for its direction cosines, but use the original direction when writing the other two line forms.",
    "planTa": "வெக்டர் சமன்பாட்டின் மாறாத பகுதி அடிப்புள்ளி. துணையலகின் கெழு திசை. திசைக்கொசைன்களுக்குத் திசையை அலகு வெக்டராக மாற்றுக; மற்ற இரு கோட்டு வடிவங்களுக்கு தொடக்கத் திசையைப் பயன்படுத்துக.",
    "checkEn": "The squared direction cosines sum to «\\dfrac{4+1+9}{14}=1». Substitution of the base point makes all three Cartesian ratios zero.",
    "checkTa": "திசைக்கொசைன்களின் வர்க்கக் கூட்டுத்தொகை «\\dfrac{4+1+9}{14}=1». அடிப்புள்ளியைப் பிரதியிட்டால் மூன்று கார்டீசியன் விகிதங்களும் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Identify and normalize the direction.",
        "ta": "திசையைக் கண்டு அலகு வெக்டராக மாற்றுக.",
        "math": [
          "\\mathbf p=(3,-2,6)",
          "\\mathbf d=(2,-1,3)",
          "|\\mathbf d|=\\sqrt{14}",
          "\\left(\\dfrac2{\\sqrt{14}},-\\dfrac1{\\sqrt{14}},\\dfrac3{\\sqrt{14}}\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Write the non-parametric vector equation.",
        "ta": "துணையலகில்லா வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "(\\mathbf r-\\mathbf p)\\times\\mathbf d=\\mathbf0"
        ]
      },
      {
        "m": 1,
        "en": "Write the Cartesian equation.",
        "ta": "கார்டீசியன் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\dfrac{x-3}{2}=\\dfrac{y+2}{-1}=\\dfrac{z-6}{3}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.26": {
    "diagram": null,
    "planEn": "Set the ratios of the given line equal to one parameter, then solve for the three coordinates. Their parameter coefficients give the actual direction. Rescale to integer components, and keep the new required point.",
    "planTa": "கொடுத்த கோட்டின் விகிதங்களை ஒரே துணையலகிற்குச் சமமாக்கி மூன்று ஆயங்களையும் தீர்க்க. துணையலகின் கெழுக்கள் உண்மையான திசையைத் தரும். முழு எண் கூறுகளாக அளவுமாற்றி கேட்ட புதிய புள்ளியைப் பயன்படுத்துக.",
    "checkEn": "The integer direction is a nonzero multiple of «(-4,-2,\\dfrac32)». All ratios in the new equation are zero at «(-4,2,-3)».",
    "checkTa": "முழு எண் திசை «(-4,-2,\\dfrac32)»-ன் பூச்சியமற்ற மடங்கு. புதிய சமன்பாட்டில் «(-4,2,-3)» எனப் பிரதியிட்டால் எல்லா விகிதங்களும் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Extract the parameter coefficients.",
        "ta": "துணையலகின் கெழுக்களைக் காண்க.",
        "math": [
          "x=-2-4s,\\quad y=-3-2s",
          "z=3+\\dfrac32s",
          "\\mathbf d=(8,4,-3)"
        ]
      },
      {
        "m": 1,
        "en": "Write the line through the required point.",
        "ta": "கேட்ட புள்ளி வழியிலான கோட்டை எழுதுக.",
        "math": [
          "\\mathbf p=(-4,2,-3)",
          "\\mathbf r=\\mathbf p+t\\mathbf d"
        ]
      },
      {
        "m": 1,
        "en": "Eliminate the parameter.",
        "ta": "துணையலகை நீக்குக.",
        "math": [
          "\\dfrac{x+4}{8}=\\dfrac{y-2}{4}=\\dfrac{z+3}{-3}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.27": {
    "diagram": null,
    "planEn": "Subtract the first point from the second to find the line direction. Simplify the direction by a common factor. The coordinate plane in the question has third coordinate zero, so solve for the parameter using that coordinate only.",
    "planTa": "முதல் புள்ளியை இரண்டாமதிலிருந்து கழித்துக் கோட்டின் திசையைக் காண்க. பொதுக் காரணியால் திசையை எளிமைப்படுத்துக. வினாவில் உள்ள ஆயத்தளத்தின் மூன்றாம் ஆயம் பூச்சியம்; அந்த ஆயத்தால் மட்டும் துணையலகைக் காண்க.",
    "checkEn": "The second point corresponds to «t=6». The crossing at «t=4» has third coordinate zero and lies on the line.",
    "checkTa": "இரண்டாம் புள்ளி «t=6»-க்குப் பொருந்துகிறது. «t=4» என்ற சந்திப்பின் மூன்றாம் ஆயம் பூச்சியம்; அது கோட்டிலும் உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Find and simplify the direction.",
        "ta": "திசையைக் கண்டு எளிமைப்படுத்துக.",
        "math": [
          "\\mathbf d=(18,-12,6)",
          "\\mathbf d\\parallel(3,-2,1)"
        ]
      },
      {
        "m": 1,
        "en": "Write the vector and Cartesian equations.",
        "ta": "வெக்டர், கார்டீசியன் சமன்பாடுகளை எழுதுக.",
        "math": [
          "\\mathbf r=(-5,7,-4)+t(3,-2,1)",
          "\\dfrac{x+5}{3}=\\dfrac{y-7}{-2}=\\dfrac{z+4}{1}"
        ]
      },
      {
        "m": 1,
        "en": "Set the third coordinate to zero.",
        "ta": "மூன்றாம் ஆயத்தைப் பூச்சியமாக்குக.",
        "math": [
          "z=-4+t=0",
          "t=4",
          "(x,y,z)=(7,-1,0)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.28": {
    "diagram": null,
    "planEn": "Rewrite the negative third coordinate as a ratio with denominator negative one. The three denominators are the direction ratios. Divide them by their common vector length, then take inverse cosine for each axis.",
    "planTa": "எதிர்ம மூன்றாம் ஆயத்தை எதிர்ம ஒன்று பகுதியாகக் கொண்ட விகிதமாக எழுதுக. மூன்று பகுதிகளும் திசை விகிதங்கள். அவற்றை பொதுவான வெக்டர் நீளத்தால் வகுத்து ஒவ்வோர் அச்சிற்கும் நேர்மாறு கொசைனைக் காண்க.",
    "checkEn": "The direction cosines satisfy «\\dfrac{4+4+1}{9}=1». The negative third cosine gives an obtuse angle with the positive third axis.",
    "checkTa": "திசைக்கொசைன்கள் «\\dfrac{4+4+1}{9}=1» என்பதை நிறைவு செய்கின்றன. எதிர்ம மூன்றாம் கொசைன் நேர்ம மூன்றாம் அச்சுடன் விரிகோணத்தைத் தருகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Read the direction ratios and length.",
        "ta": "திசை விகிதங்களையும் நீளத்தையும் காண்க.",
        "math": [
          "\\mathbf d=(2,2,-1)",
          "|\\mathbf d|=3"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the three direction cosines.",
        "ta": "மூன்று திசைக்கொசைன்களைக் காண்க.",
        "math": [
          "\\cos\\alpha=\\dfrac23",
          "\\cos\\beta=\\dfrac23",
          "\\cos\\gamma=-\\dfrac13"
        ]
      },
      {
        "m": 1,
        "en": "Take inverse cosines.",
        "ta": "நேர்மாறு கொசைன்களை எடுக்க.",
        "math": [
          "\\alpha=\\cos^{-1}\\left(\\dfrac23\\right)",
          "\\beta=\\cos^{-1}\\left(\\dfrac23\\right)",
          "\\gamma=\\cos^{-1}\\left(-\\dfrac13\\right)"
        ]
      }
    ],
    "historical": {
      "session": "March 2023",
      "question": "34",
      "marks": 3
    }
  },
  "g12-ch6-example-6.29": {
    "diagram": null,
    "planEn": "The angle between lines depends on their direction vectors, not their positions. Extract the first direction from its parameter coefficient and obtain the second by subtracting the given points. Divide the absolute dot product by the product of their lengths.",
    "planTa": "கோடுகளுக்கு இடையிலான கோணம் அவற்றின் திசை வெக்டர்களைச் சார்ந்தது; இடங்களைச் சார்ந்ததல்ல. முதல் திசையைத் துணையலகின் கெழுவிலிருந்தும் இரண்டாம் திசையைப் புள்ளிகளின் வேறுபாட்டிலிருந்தும் காண்க. திசையிலிப் பெருக்கலின் தனிமதிப்பை நீளங்களின் பெருக்கலால் வகுக்க.",
    "checkEn": "The cosine «\\dfrac23» is positive and less than one, so the required angle is acute. Reversing either direction changes the dot-product sign but not its absolute value.",
    "checkTa": "கொசைன் «\\dfrac23» நேர்மமாகவும் ஒன்றைவிடக் குறைவாகவும் உள்ளது; எனவே கேட்ட கோணம் குறுங்கோணம். ஏதேனும் ஒரு திசையைத் திருப்பினால் திசையிலிப் பெருக்கலின் குறி மாறும்; தனிமதிப்பு மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Find both direction vectors.",
        "ta": "இரு திசை வெக்டர்களையும் காண்க.",
        "math": [
          "\\mathbf u=(2,2,1)",
          "\\mathbf v=(4,1,8)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the dot product and lengths.",
        "ta": "திசையிலிப் பெருக்கலையும் நீளங்களையும் கணக்கிடுக.",
        "math": [
          "\\mathbf u\\cdot\\mathbf v=8+2+8=18",
          "|\\mathbf u|=3,\\quad|\\mathbf v|=9"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the acute angle.",
        "ta": "குறுங்கோணத்தைக் காண்க.",
        "math": [
          "\\cos\\theta=\\dfrac{18}{3\\cdot9}=\\dfrac23",
          "\\theta=\\cos^{-1}\\left(\\dfrac23\\right)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.30": {
    "diagram": null,
    "planEn": "Read the denominators as direction ratios. A zero dot product gives orthogonal directions. In three dimensions that alone does not prove that the lines meet; also test their coplanarity with the connector and cross product.",
    "planTa": "பகுதிகளைத் திசை விகிதங்களாகப் படிக்க. பூச்சியத் திசையிலிப் பெருக்கல் செங்குத்துத் திசைகளைத் தரும். முப்பரிமாண வெளியில் அது மட்டும் கோடுகள் சந்திப்பதை நிறுவாது; இணைப்பு வெக்டரையும் வெக்டர் பெருக்கலையும் கொண்டு ஒருதளப் பண்பையும் சோதிக்க.",
    "checkEn": "The direction angle is «90^\\circ». The nonzero scalar triple product shows that the lines are skew, not intersecting perpendicular lines. Thus no strictly acute angle exists here.",
    "checkTa": "திசைக் கோணம் «90^\\circ». பூச்சியமற்ற திசையிலி முப்பெருக்கலால் கோடுகள் ஒரே தளத்தில் அமையாதவை; சந்திக்கும் செங்குத்துக் கோடுகள் அல்ல. எனவே இங்கு குறுங்கோணம் இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Extract the two directions.",
        "ta": "இரு திசைகளையும் காண்க.",
        "math": [
          "\\mathbf u=(2,1,-2)",
          "\\mathbf v=(4,-4,2)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate their angle.",
        "ta": "அவற்றின் கோணத்தைக் காண்க.",
        "math": [
          "\\mathbf u\\cdot\\mathbf v=8-4-4=0",
          "\\theta=\\dfrac{\\pi}{2}"
        ]
      },
      {
        "m": 1,
        "en": "Check whether the lines intersect.",
        "ta": "கோடுகள் சந்திக்கின்றனவா எனச் சோதிக்க.",
        "math": [
          "\\mathbf w=(-3,-1,3)",
          "\\mathbf u\\times\\mathbf v=(-6,-12,-12)",
          "\\mathbf w\\cdot(\\mathbf u\\times\\mathbf v)=-6\\ne0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.31": {
    "diagram": null,
    "planEn": "Use the difference of the two endpoints to obtain each direction. Orthogonality is determined by their dot product, but a pair of spatial lines may have orthogonal directions without meeting. Use a scalar triple product to distinguish these cases.",
    "planTa": "ஒவ்வொரு திசைக்கும் இரு முனைப்புள்ளிகளின் வேறுபாட்டைக் காண்க. திசையிலிப் பெருக்கல் செங்குத்துத் தன்மையைத் தீர்மானிக்கிறது; ஆனால் வெளிக் கோடுகள் சந்திக்காமலேயே செங்குத்துத் திசைகளைக் கொண்டிருக்கலாம். இவ்விரு நிலைகளை வேறுபடுத்தத் திசையிலி முப்பெருக்கலைப் பயன்படுத்துக.",
    "checkEn": "The textbook direction-perpendicularity result is correct. The connector triple product is «-52», so the lines themselves are skew.",
    "checkTa": "பாடநூலின் திசைச் செங்குத்து முடிவு சரியானது. இணைப்பு முப்பெருக்கல் «-52» என்பதால் கோடுகள் ஒரே தளத்தில் அமையாதவை.",
    "steps": [
      {
        "m": 1,
        "en": "Find both line directions.",
        "ta": "இரு கோட்டுத் திசைகளையும் காண்க.",
        "math": [
          "\\overrightarrow{AB}=(2,3,1)",
          "\\overrightarrow{CD}=(-2,1,1)"
        ]
      },
      {
        "m": 1,
        "en": "Prove direction orthogonality.",
        "ta": "திசைச் செங்குத்தை நிறுவுக.",
        "math": [
          "\\overrightarrow{AB}\\cdot\\overrightarrow{CD}=-4+3+1=0"
        ]
      },
      {
        "m": 1,
        "en": "Check the spatial intersection condition.",
        "ta": "வெளிச் சந்திப்பு நிபந்தனையைச் சோதிக்க.",
        "math": [
          "\\mathbf w=(4,-5,-10)",
          "\\mathbf n=(2,-4,8)",
          "\\mathbf w\\cdot\\mathbf n=8+20-80",
          "=-52\\ne0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.32": {
    "diagram": null,
    "planEn": "First rewrite each coordinate numerator with positive unit coefficient. When a coordinate has the opposite sign, move that negative sign into its denominator. Compare the resulting direction vectors for proportionality.",
    "planTa": "முதலில் ஒவ்வோர் ஆயத் தொகுதியிலும் ஆயத்தின் கெழு நேர்ம ஒன்றாக இருக்குமாறு எழுதுக. ஓர் ஆயத்தின் குறி எதிராக இருந்தால் அக்குறியைப் பகுதிக்கு மாற்றுக. கிடைத்த திசை வெக்டர்கள் விகிதத்தில் உள்ளனவா என ஒப்பிடுக.",
    "checkEn": "Each component of the first direction is «-2» times the corresponding second component. A negative multiplier reverses direction but preserves parallelism.",
    "checkTa": "முதல் திசையின் ஒவ்வொரு கூறும் இரண்டாம் திசையின் உரிய கூறின் «-2» மடங்கு. எதிர்ம மடங்கு திசையைத் திருப்பினாலும் இணைத்தன்மை மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Normalize the first symmetric equation.",
        "ta": "முதல் சமச்சீர் சமன்பாட்டை இயல்பாக்குக.",
        "math": [
          "\\dfrac{x-1}{4}=\\dfrac{y-2}{-6}=\\dfrac{z-4}{12}",
          "\\mathbf u=(4,-6,12)"
        ]
      },
      {
        "m": 1,
        "en": "Normalize the second symmetric equation.",
        "ta": "இரண்டாம் சமச்சீர் சமன்பாட்டை இயல்பாக்குக.",
        "math": [
          "\\dfrac{x-3}{-2}=\\dfrac{y-3}{3}=\\dfrac{z-5}{-6}",
          "\\mathbf v=(-2,3,-6)"
        ]
      },
      {
        "m": 1,
        "en": "Compare the directions.",
        "ta": "திசைகளை ஒப்பிடுக.",
        "math": [
          "\\mathbf u=-2\\mathbf v",
          "\\mathbf u\\parallel\\mathbf v"
        ]
      }
    ]
  },
  "g12-ch6-example-6.33": {
    "diagram": null,
    "planEn": "Write a point on each line using its own parameter. Equality of all three coordinates is required for an intersection. Solve the first two equations, then substitute the two parameter values into the third before claiming the lines meet.",
    "planTa": "ஒவ்வொரு கோட்டிலும் ஒரு புள்ளியைத் தனித் துணையலகால் எழுதுக. சந்திப்பிற்கு மூன்று ஆயங்களும் சமமாக வேண்டும். முதல் இரு சமன்பாடுகளைத் தீர்த்து, கோடுகள் சந்திக்கின்றன என முடிவு செய்வதற்கு முன் இரு துணையலகு மதிப்புகளையும் மூன்றாம் சமன்பாட்டில் பிரதியிடுக.",
    "checkEn": "Both parameter values are «-1». The third equation gives «4(-1)-(-1)=-3». Both lines therefore give the identical point.",
    "checkTa": "இரு துணையலகு மதிப்புகளும் «-1». மூன்றாம் சமன்பாடு «4(-1)-(-1)=-3» என நிறைவு பெறுகிறது. எனவே இரு கோடுகளும் ஒரே புள்ளியைக் கொடுக்கின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Write the two parametric points.",
        "ta": "இரு துணையலகுப் புள்ளிகளை எழுதுக.",
        "math": [
          "P=(1+2s,2+3s,3+4s)",
          "Q=(4+5t,1+2t,t)"
        ]
      },
      {
        "m": 1,
        "en": "Equate the coordinates and solve.",
        "ta": "ஆயங்களைச் சமப்படுத்தித் தீர்க்க.",
        "math": [
          "2s-5t=3",
          "3s-2t=-1",
          "s=t=-1"
        ]
      },
      {
        "m": 1,
        "en": "Verify the third coordinate and find the point.",
        "ta": "மூன்றாம் ஆயத்தைச் சரிபார்த்துப் புள்ளியைக் காண்க.",
        "math": [
          "4s-t=-3",
          "P=Q=(-1,-1,-1)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.34": {
    "diagram": null,
    "planEn": "Find the common point of the two original lines first. A direction perpendicular to both nonparallel directions is their cross product. Combine that direction with the verified intersection point to obtain the new line.",
    "planTa": "முதலில் தொடக்க இரு கோடுகளின் பொதுப் புள்ளியைக் காண்க. இணை அல்லாத இரு திசைகளுக்கும் செங்குத்தான திசை அவற்றின் வெக்டர் பெருக்கல். சரிபார்க்கப்பட்ட சந்திப்புப் புள்ளியுடன் அந்தத் திசையை இணைத்துப் புதிய கோட்டைப் பெறுக.",
    "checkEn": "At «s=t=1», both original lines pass through «(3,6,1)». The new direction has dot products «16-18+2=0» and «8-12+4=0» with the original directions.",
    "checkTa": "«s=t=1» எனில் தொடக்க இரு கோடுகளும் «(3,6,1)» வழிச் செல்கின்றன. புதிய திசையின் தொடக்கத் திசைகளுடனான திசையிலிப் பெருக்கல்கள் «16-18+2=0», «8-12+4=0».",
    "steps": [
      {
        "m": 1,
        "en": "Write the two parametric points.",
        "ta": "இரு துணையலகுப் புள்ளிகளை எழுதுக.",
        "math": [
          "P=(1+2s,3+3s,-1+2s)",
          "Q=(2+t,4+2t,-3+4t)"
        ]
      },
      {
        "m": 1,
        "en": "Solve for the common point.",
        "ta": "பொதுப் புள்ளிக்காகத் தீர்க்க.",
        "math": [
          "2s-t=1",
          "3s-2t=1",
          "s=t=1"
        ]
      },
      {
        "m": 1,
        "en": "Verify the intersection.",
        "ta": "சந்திப்பைச் சரிபார்க்க.",
        "math": [
          "-1+2s=-3+4t=1",
          "P=Q=(3,6,1)"
        ]
      },
      {
        "m": 1,
        "en": "Find the common perpendicular direction.",
        "ta": "பொதுச் செங்குத்துத் திசையைக் காண்க.",
        "math": [
          "\\mathbf u=(2,3,2)",
          "\\mathbf v=(1,2,4)",
          "\\mathbf u\\times\\mathbf v=(8,-6,1)"
        ]
      },
      {
        "m": 1,
        "en": "Write the required vector equation.",
        "ta": "கேட்ட வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf r=(3,6,1)+m(8,-6,1)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.35": {
    "diagram": null,
    "planEn": "Compare the two line directions first. If their cross product is nonzero, use the magnitude of the connector's projection onto that common normal to obtain the shortest distance. A zero distance in this case means the lines intersect.",
    "planTa": "முதலில் இரு கோட்டுத் திசைகளை ஒப்பிடுக. அவற்றின் வெக்டர் பெருக்கல் பூச்சியமல்ல எனில் பொதுச் செங்குத்தில் இணைப்பு வெக்டரின் வீழலின் எண்ணளவு மீச்சிறு தொலைவு. இந்நிலையில் பூச்சியத் தொலைவு கோடுகள் சந்திப்பதைக் குறிக்கிறது.",
    "checkEn": "The second line reaches «(2,6,3)» when its parameter is two. This is the first line's base point, confirming zero distance.",
    "checkTa": "இரண்டாம் கோட்டின் துணையலகு இரண்டு எனில் «(2,6,3)» கிடைக்கிறது. இது முதல் கோட்டின் அடிப்புள்ளி; பூச்சியத் தொலைவு உறுதியாகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find the directions and cross product.",
        "ta": "திசைகளையும் வெக்டர் பெருக்கலையும் காண்க.",
        "math": [
          "\\mathbf u=(2,3,4)",
          "\\mathbf v=(1,2,3)",
          "\\mathbf n=\\mathbf u\\times\\mathbf v=(1,-2,1)"
        ]
      },
      {
        "m": 1,
        "en": "Find the connector and its projection numerator.",
        "ta": "இணைப்பு வெக்டரையும் வீழல் தொகுதியையும் காண்க.",
        "math": [
          "\\mathbf w=(-2,-4,-6)",
          "\\mathbf w\\cdot\\mathbf n=-2+8-6=0"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the shortest distance.",
        "ta": "மீச்சிறு தொலைவைக் கணக்கிடுக.",
        "math": [
          "d=\\dfrac{|\\mathbf w\\cdot\\mathbf n|}{|\\mathbf n|}",
          "d=\\dfrac0{\\sqrt6}=0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.36": {
    "diagram": null,
    "planEn": "The given directions are opposite, so the lines are parallel. Take a connector between their base points. Its cross-product magnitude with a common direction equals the direction length times perpendicular separation. Divide by the direction length.",
    "planTa": "கொடுத்த திசைகள் எதிரெதிரானவை; எனவே கோடுகள் இணையானவை. அடிப்புள்ளிகளுக்கு இடையே இணைப்பு வெக்டரை எடுக்க. பொதுத் திசையுடன் அதன் வெக்டர் பெருக்கலின் எண்ணளவு திசை நீளத்தையும் செங்குத்துத் தொலைவையும் பெருக்கியது. திசை நீளத்தால் வகுக்க.",
    "checkEn": "The connector cross product is perpendicular to «(-2,1,-2)» since «-24+14+10=0». The skew-line formula would divide by zero here, so the parallel formula is essential.",
    "checkTa": "இணைப்பு வெக்டரின் பெருக்கல் «(-2,1,-2)»-க்குச் செங்குத்து; ஏனெனில் «-24+14+10=0». ஒரே தளத்தில் அமையாத கோடுகளுக்கான சூத்திரத்தில் இங்கு பூச்சியத்தால் வகுக்க நேரிடும்; எனவே இணைகோட்டுச் சூத்திரம் தேவை.",
    "steps": [
      {
        "m": 1,
        "en": "Establish the common direction and connector.",
        "ta": "பொதுத் திசையையும் இணைப்பையும் காண்க.",
        "math": [
          "\\mathbf u=(-2,1,-2)",
          "\\mathbf v=-\\mathbf u",
          "\\mathbf w=(1,-3,-6)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the cross product.",
        "ta": "வெக்டர் பெருக்கலைக் கணக்கிடுக.",
        "math": [
          "\\mathbf w\\times\\mathbf u=(12,14,-5)"
        ]
      },
      {
        "m": 1,
        "en": "Divide the cross-product magnitude by the direction length.",
        "ta": "வெக்டர் பெருக்கல் எண்ணளவைத் திசை நீளத்தால் வகுக்க.",
        "math": [
          "d=\\dfrac{\\sqrt{144+196+25}}{\\sqrt{4+1+4}}",
          "d=\\dfrac{\\sqrt{365}}3"
        ]
      }
    ]
  },
  "g12-ch6-example-6.37": {
    "diagram": null,
    "planEn": "The foot lies on the line, so express it with the line parameter. Its connector from the given point must be perpendicular to the line direction. The zero dot product gives the parameter. Then find the connector length.",
    "planTa": "செங்குத்தின் அடி கோட்டில் இருப்பதால் அதை கோட்டுத் துணையலகால் எழுதுக. கொடுத்த புள்ளியிலிருந்து அடிக்கான இணைப்பு கோட்டுத் திசைக்குச் செங்குத்தாக வேண்டும். பூச்சியத் திசையிலிப் பெருக்கல் துணையலகைக் கொடுக்கும். பின்னர் இணைப்பின் நீளத்தைக் காண்க.",
    "checkEn": "The displacement «(4,-3,1)» is perpendicular to the direction because «8-9+1=0». The foot also satisfies the original line equation.",
    "checkTa": "இடப்பெயர்ச்சி «(4,-3,1)» திசைக்குச் செங்குத்து; ஏனெனில் «8-9+1=0». அடிப்புள்ளி தொடக்கக் கோட்டுச் சமன்பாட்டையும் நிறைவு செய்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Write the unknown foot.",
        "ta": "தெரியாத அடிப்புள்ளியை எழுதுக.",
        "math": [
          "F=(1+2t,-4+3t,3+t)"
        ]
      },
      {
        "m": 1,
        "en": "Write the connector and direction.",
        "ta": "இணைப்பு வெக்டரையும் திசையையும் எழுதுக.",
        "math": [
          "\\overrightarrow{DF}=(2+2t,-6+3t,t)",
          "\\mathbf u=(2,3,1)"
        ]
      },
      {
        "m": 1,
        "en": "Impose perpendicularity.",
        "ta": "செங்குத்து நிபந்தனையை அமைக்க.",
        "math": [
          "2(2+2t)+3(-6+3t)+t=0",
          "14t-14=0",
          "t=1"
        ]
      },
      {
        "m": 2,
        "en": "Find the foot and distance.",
        "ta": "அடியையும் தொலைவையும் காண்க.",
        "math": [
          "F=(3,-1,4)",
          "DF=\\sqrt{16+9+1}=\\sqrt{26}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.38": {
    "diagram": null,
    "planEn": "The given vector is a plane normal, not necessarily a unit normal. Normalize it first. In the normal form the right side is the signed projection along that unit normal. The textbook takes the plane on the indicated side; without a side condition the opposite plane also satisfies the unsigned distance.",
    "planTa": "கொடுத்த வெக்டர் தளச் செங்குத்து; அலகு வெக்டராக இருக்க வேண்டியதில்லை. முதலில் அதை அலகு வெக்டராக மாற்றுக. செங்குத்து வடிவில் வலப்பக்கம் அலகுச் செங்குத்துத் திசையிலான குறியுள்ள வீழல். பாடநூல் சுட்டிய பக்கத்துத் தளத்தை எடுக்கிறது; பக்க நிபந்தனை இல்லையெனில் எதிர்ப்பக்கத் தளமும் குறியற்ற தொலைவை நிறைவு செய்கிறது.",
    "checkEn": "For either plane the origin distance is «\\dfrac{|84|}{7}=12». The positive constant is the textbook choice.",
    "checkTa": "இரு தளங்களுக்கும் ஆதியிலிருந்து தொலைவு «\\dfrac{|84|}{7}=12». நேர்ம மாறிலியே பாடநூலின் தேர்வு.",
    "steps": [
      {
        "m": 1,
        "en": "Find the normal length.",
        "ta": "செங்குத்தின் நீளத்தைக் காண்க.",
        "math": [
          "\\mathbf n=(6,2,-3)",
          "|\\mathbf n|=\\sqrt{36+4+9}=7"
        ]
      },
      {
        "m": 1,
        "en": "Write the unit-normal vector equation.",
        "ta": "அலகுச் செங்குத்து வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf r\\cdot\\dfrac{\\mathbf n}{7}=12",
          "\\mathbf r\\cdot\\mathbf n=84"
        ]
      },
      {
        "m": 1,
        "en": "Write the Cartesian form and note the other side.",
        "ta": "கார்டீசியன் வடிவையும் எதிர்ப்பக்கத்தையும் எழுதுக.",
        "math": [
          "6x+2y-3z=84",
          "\\mathbf r\\cdot\\dfrac{\\mathbf n}{7}=\\pm12",
          "6x+2y-3z=\\pm84"
        ]
      }
    ]
  },
  "g12-ch6-example-6.39": {
    "diagram": null,
    "planEn": "The standard normal form uses a unit normal directed toward the plane and a nonnegative distance. Multiply the whole Cartesian equation by negative one to make its constant positive, then divide by the normal magnitude.",
    "planTa": "செங்குத்தின் நிலையான வடிவில் தளத்தை நோக்கிய அலகுச் செங்குத்தும் எதிர்மமற்ற தொலைவும் பயன்படும். மாறிலியை நேர்மமாக்க முழுக் கார்டீசியன் சமன்பாட்டையும் எதிர்ம ஒன்றால் பெருக்கி பின்னர் செங்குத்தின் எண்ணளவால் வகுக்க.",
    "checkEn": "The squared unit-normal components sum to «\\dfrac{9+16+9}{34}=1». Multiplying the normalized equation by its denominator recovers the original plane up to sign.",
    "checkTa": "அலகுச் செங்குத்துக் கூறுகளின் வர்க்கக் கூட்டுத்தொகை «\\dfrac{9+16+9}{34}=1». இயல்பாக்கிய சமன்பாட்டைப் பகுதியால் பெருக்கினால் குறி மாற்றத்துடன் தொடக்கத் தளம் கிடைக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Make the constant positive.",
        "ta": "மாறிலியை நேர்மமாக்குக.",
        "math": [
          "-3x+4y-3z=8",
          "\\mathbf n=(-3,4,-3)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the normal magnitude.",
        "ta": "செங்குத்தின் எண்ணளவைக் கணக்கிடுக.",
        "math": [
          "|\\mathbf n|=\\sqrt{9+16+9}=\\sqrt{34}"
        ]
      },
      {
        "m": 1,
        "en": "Write the standard vector form.",
        "ta": "நிலையான வெக்டர் வடிவை எழுதுக.",
        "math": [
          "\\mathbf r\\cdot\\dfrac{(-3,4,-3)}{\\sqrt{34}}",
          "=\\dfrac8{\\sqrt{34}}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.40": {
    "diagram": null,
    "planEn": "Read the normal vector from the vector plane equation. Divide both sides by its length. The components of the resulting unit normal are direction cosines, and the positive constant is the perpendicular distance from the origin.",
    "planTa": "வெக்டர் தளச் சமன்பாட்டிலிருந்து செங்குத்து வெக்டரைப் படிக்க. இரு பக்கங்களையும் அதன் நீளத்தால் வகுக்க. கிடைத்த அலகுச் செங்குத்தின் கூறுகள் திசைக்கொசைன்கள்; நேர்ம மாறிலி ஆதியிலிருந்து செங்குத்துத் தொலைவு.",
    "checkEn": "The direction cosines satisfy «\\dfrac{9+16+144}{169}=1». The plane's constant is positive, so the distance is the positive normalized constant.",
    "checkTa": "திசைக்கொசைன்கள் «\\dfrac{9+16+144}{169}=1» என்பதை நிறைவு செய்கின்றன. தள மாறிலி நேர்மம்; எனவே இயல்பாக்கிய நேர்ம மாறிலியே தொலைவு.",
    "steps": [
      {
        "m": 1,
        "en": "Find the normal length.",
        "ta": "செங்குத்தின் நீளத்தைக் காண்க.",
        "math": [
          "\\mathbf n=(3,-4,12)",
          "|\\mathbf n|=13"
        ]
      },
      {
        "m": 1,
        "en": "Normalize the plane and read the values.",
        "ta": "தளத்தை இயல்பாக்கி மதிப்புகளைப் படிக்க.",
        "math": [
          "\\hat n=\\left(\\dfrac3{13},-\\dfrac4{13},\\dfrac{12}{13}\\right)",
          "\\mathbf r\\cdot\\hat n=\\dfrac5{13}",
          "d=\\dfrac5{13}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.41": {
    "diagram": null,
    "planEn": "A plane through a point with a specified normal contains all positions whose displacement from that point is perpendicular to the normal. Set their dot product to zero, expand, and calculate the constant from the given point.",
    "planTa": "கொடுத்த செங்குத்துடன் ஒரு புள்ளி வழிச் செல்லும் தளத்தில் அப்புள்ளியிலிருந்து இடப்பெயர்ச்சி செங்குத்துத் திசைக்குச் செங்குத்தாக இருக்கும். திசையிலிப் பெருக்கலைப் பூச்சியமாக்கி விரித்து கொடுத்த புள்ளியிலிருந்து மாறிலியைக் காண்க.",
    "checkEn": "Substituting «(4,2,-3)» into the Cartesian expression gives «8-2-3=3». The coordinate coefficients reproduce the specified normal.",
    "checkTa": "கார்டீசியன் கோவையில் «(4,2,-3)» எனப் பிரதியிட்டால் «8-2-3=3». ஆயக்கெழுக்கள் கொடுத்த செங்குத்தையே தருகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Write the point and normal.",
        "ta": "புள்ளியையும் செங்குத்தையும் எழுதுக.",
        "math": [
          "\\mathbf p=(4,2,-3)",
          "\\mathbf n=(2,-1,1)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the plane constant.",
        "ta": "தள மாறிலியைக் கணக்கிடுக.",
        "math": [
          "\\mathbf p\\cdot\\mathbf n=8-2-3=3"
        ]
      },
      {
        "m": 1,
        "en": "Write both equations.",
        "ta": "இரு சமன்பாடுகளையும் எழுதுக.",
        "math": [
          "\\mathbf r\\cdot(2,-1,1)=3",
          "2x-y+z=3"
        ]
      }
    ]
  },
  "g12-ch6-example-6.42": {
    "diagram": null,
    "planEn": "Use the intercept form of a plane. The reciprocals of the three intercepts have a fixed sum. If that sum is nonzero, choose a point with three equal coordinates so that its substitution multiplies the reciprocal sum by one common factor.",
    "planTa": "தளத்தின் வெட்டுத்துண்டு வடிவைப் பயன்படுத்துக. மூன்று வெட்டுத்துண்டுகளின் தலைகீழிகளின் கூட்டுத்தொகை மாறிலி. அது பூச்சியமல்ல எனில் மூன்று ஆயங்களும் சமமான புள்ளியைத் தேர்க; அதன் பிரதியீடு தலைகீழிகளின் கூட்டுத்தொகையை ஒரே காரணியால் பெருக்கும்.",
    "checkEn": "The fixed point is independent of the individual intercepts. For «k=0», the conclusion is not guaranteed: «x+y-2z=1» and «2x+2y-4z=1» have reciprocal sums zero but no common point.",
    "checkTa": "நிலையான புள்ளி தனித்தனி வெட்டுத்துண்டுகளைச் சார்ந்ததல்ல. «k=0» எனில் முடிவு உறுதியல்ல: «x+y-2z=1», «2x+2y-4z=1» ஆகிய தளங்களின் தலைகீழிக் கூட்டுத்தொகை பூச்சியம்; பொதுப் புள்ளி இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Write the intercept form.",
        "ta": "வெட்டுத்துண்டு வடிவை எழுதுக.",
        "math": [
          "\\dfrac xa+\\dfrac yb+\\dfrac zc=1"
        ]
      },
      {
        "m": 1,
        "en": "Use the given reciprocal sum.",
        "ta": "கொடுத்த தலைகீழிக் கூட்டுத்தொகையைப் பயன்படுத்துக.",
        "math": [
          "\\dfrac1a+\\dfrac1b+\\dfrac1c=k",
          "k\\ne0"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the common-coordinate point.",
        "ta": "சம ஆயங்கள் கொண்ட புள்ளியைப் பிரதியிடுக.",
        "math": [
          "P=\\left(\\dfrac1k,\\dfrac1k,\\dfrac1k\\right)",
          "\\dfrac1k\\left(\\dfrac1a+\\dfrac1b+\\dfrac1c\\right)=1"
        ]
      }
    ]
  },
  "g12-ch6-example-6.43": {
    "diagram": null,
    "planEn": "The required plane must admit both specified line directions, so its normal must be perpendicular to both. Their cross product gives such a normal. The directions are independent, so this fixes the orientation. The given point then fixes the plane constant.",
    "planTa": "கேட்ட தளம் கொடுத்த இரு கோட்டுத் திசைகளையும் கொண்டிருக்க வேண்டும்; எனவே அதன் செங்குத்து இரண்டிற்கும் செங்குத்தாக வேண்டும். அவற்றின் வெக்டர் பெருக்கல் அத்தகைய செங்குத்தைக் கொடுக்கும். திசைகள் சார்பற்றவை; எனவே தளத் திசை நிர்ணயிக்கப்படுகிறது. கொடுத்த புள்ளி தள மாறிலியை நிர்ணயிக்கிறது.",
    "checkEn": "The normal has dot products «-18+24-6=0» and «-9+8+1=0» with the given directions. The Cartesian equation also gives zero at «(0,1,-5)».",
    "checkTa": "செங்குத்தின் கொடுத்த திசைகளுடனான திசையிலிப் பெருக்கல்கள் «-18+24-6=0», «-9+8+1=0». கார்டீசியன் சமன்பாடும் «(0,1,-5)» இல் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Extract the two directions.",
        "ta": "இரு திசைகளையும் காண்க.",
        "math": [
          "\\mathbf u=(2,3,6)",
          "\\mathbf v=(1,1,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Find their cross product.",
        "ta": "அவற்றின் வெக்டர் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf n=\\mathbf u\\times\\mathbf v",
          "\\mathbf n=(-9,8,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the plane constant.",
        "ta": "தள மாறிலியைக் கணக்கிடுக.",
        "math": [
          "\\mathbf p=(0,1,-5)",
          "\\mathbf p\\cdot\\mathbf n=8+5=13"
        ]
      },
      {
        "m": 1,
        "en": "Write the non-parametric vector equation.",
        "ta": "துணையலகில்லா வெக்டர் சமன்பாட்டை எழுதுக.",
        "math": [
          "\\mathbf r\\cdot(-9,8,-1)=13"
        ]
      },
      {
        "m": 1,
        "en": "Write the Cartesian equation.",
        "ta": "கார்டீசியன் சமன்பாட்டை எழுதுக.",
        "math": [
          "9x-8y+z+13=0"
        ]
      }
    ],
    "historical": {
      "session": "March 2025",
      "question": "46A",
      "marks": 5
    }
  },
  "g12-ch6-example-6.44": {
    "diagram": null,
    "planEn": "Use the displacement between the two given points as one in-plane direction. Obtain the second from the line by solving its ratios for coordinates; the doubled middle numerator must be handled correctly. Cross these independent directions to get the plane normal.",
    "planTa": "கொடுத்த இரு புள்ளிகளுக்கு இடையிலான இடப்பெயர்ச்சியைத் தளத்தின் ஒரு திசையாகக் கொள்க. கோட்டின் விகிதங்களை ஆயங்களுக்கு தீர்த்து இரண்டாம் திசையைக் காண்க; நடுத் தொகுதியில் உள்ள இரு மடங்கைக் கவனிக்க. சார்பற்ற இரு திசைகளின் வெக்டர் பெருக்கலால் தளச் செங்குத்தைக் காண்க.",
    "checkEn": "The two original points give «-1+4=3» and «2+4-3=3». Both in-plane directions have zero dot product with the normal.",
    "checkTa": "தொடக்க இரு புள்ளிகளும் «-1+4=3», «2+4-3=3» எனத் தருகின்றன. இரு தளத் திசைகளும் செங்குத்துடன் பூச்சியத் திசையிலிப் பெருக்கலைக் கொண்டவை.",
    "steps": [
      {
        "m": 1,
        "en": "Find the first in-plane direction.",
        "ta": "முதல் தளத் திசையைக் காண்க.",
        "math": [
          "\\mathbf p=(-1,2,0)",
          "\\mathbf u=(2,2,-1)-\\mathbf p",
          "\\mathbf u=(3,0,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Extract the line direction.",
        "ta": "கோட்டுத் திசையைக் காண்க.",
        "math": [
          "x=1+t",
          "y=t-\\dfrac12",
          "z=-1-t",
          "\\mathbf v=(1,1,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Write the parametric plane.",
        "ta": "துணையலகுத் தள வடிவை எழுதுக.",
        "math": [
          "\\mathbf r=\\mathbf p+s\\mathbf u+t\\mathbf v"
        ]
      },
      {
        "m": 1,
        "en": "Find the plane normal.",
        "ta": "தளச் செங்குத்தைக் காண்க.",
        "math": [
          "\\mathbf n=\\mathbf u\\times\\mathbf v=(1,2,3)"
        ]
      },
      {
        "m": 1,
        "en": "Find the constant and other forms.",
        "ta": "மாறிலியையும் பிற வடிவங்களையும் காண்க.",
        "math": [
          "\\mathbf p\\cdot\\mathbf n=-1+4=3",
          "\\mathbf r\\cdot(1,2,3)=3",
          "x+2y+3z=3"
        ]
      }
    ]
  },
  "g12-ch6-example-6.45": {
    "diagram": null,
    "planEn": "A line is contained in a plane only when its base point lies on the plane and its direction is perpendicular to the plane normal. Test both conditions, rather than concluding from point substitution alone.",
    "planTa": "ஒரு கோடு தளத்தில் முழுவதும் அமைய அதன் அடிப்புள்ளி தளத்தில் இருக்க வேண்டும்; அதன் திசை தளச் செங்குத்துக்குச் செங்குத்தாக வேண்டும். புள்ளிப் பிரதியீட்டால் மட்டும் முடிவு செய்யாமல் இரு நிபந்தனைகளையும் சோதிக்க.",
    "checkEn": "The base point is on the plane, but the nonzero direction dot product makes every nonzero parameter move away from it. Thus the line intersects the plane at just that point.",
    "checkTa": "அடிப்புள்ளி தளத்தில் உள்ளது; ஆனால் பூச்சியமற்ற திசையிலிப் பெருக்கலால் பூச்சியமற்ற ஒவ்வொரு துணையலகிலும் கோடு தளத்தை விட்டு நகரும். எனவே அப்புள்ளியில் மட்டும் கோடு தளத்தைச் சந்திக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Test the base point.",
        "ta": "அடிப்புள்ளியைச் சோதிக்க.",
        "math": [
          "P=(3,4,-3)",
          "5(3)-4-3=8"
        ]
      },
      {
        "m": 1,
        "en": "Test the direction against the normal.",
        "ta": "செங்குத்துடன் திசையைச் சோதிக்க.",
        "math": [
          "\\mathbf d=(-4,-7,12)",
          "\\mathbf n=(5,-1,1)",
          "\\mathbf d\\cdot\\mathbf n=-20+7+12=-1\\ne0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.46": {
    "diagram": null,
    "planEn": "Compute the cross product of the two line directions. For nonparallel lines this is a nonzero common normal. The connector must be perpendicular to that normal for coplanarity. Once verified, use either base point to find the plane equation.",
    "planTa": "இரு கோட்டுத் திசைகளின் வெக்டர் பெருக்கலைக் காண்க. இணை அல்லாத கோடுகளுக்கு இது பூச்சியமற்ற பொதுச் செங்குத்து. ஒருதளப் பண்பிற்கு இணைப்பு அதற்குச் செங்குத்தாக வேண்டும். அதைச் சரிபார்த்த பின் ஏதேனும் ஓர் அடிப்புள்ளியால் தளச் சமன்பாட்டைக் காண்க.",
    "checkEn": "The two base points satisfy «-1+6-5=0» and «2-8+6=0». Both directions are perpendicular to the simplified normal, so every point on both lines belongs to the plane.",
    "checkTa": "இரு அடிப்புள்ளிகளும் «-1+6-5=0», «2-8+6=0» என்பதை நிறைவு செய்கின்றன. இரு திசைகளும் எளிமைப்படுத்திய செங்குத்துக்குச் செங்குத்தாக இருப்பதால் இரு கோடுகளின் எல்லாப் புள்ளிகளும் தளத்தில் உள்ளன.",
    "steps": [
      {
        "m": 1,
        "en": "Find the line directions and connector.",
        "ta": "கோட்டுத் திசைகளையும் இணைப்பையும் காண்க.",
        "math": [
          "\\mathbf u=(3,5,7)",
          "\\mathbf v=(1,4,7)",
          "\\mathbf w=(3,7,11)"
        ]
      },
      {
        "m": 1,
        "en": "Find a simplified normal and prove coplanarity.",
        "ta": "எளிய செங்குத்தைக் கண்டு ஒருதளப் பண்பை நிறுவுக.",
        "math": [
          "\\mathbf u\\times\\mathbf v=(7,-14,7)",
          "\\mathbf n=(1,-2,1)",
          "\\mathbf w\\cdot\\mathbf n=3-14+11=0"
        ]
      },
      {
        "m": 1,
        "en": "Write the containing plane.",
        "ta": "கோடுகளைக் கொண்ட தளத்தை எழுதுக.",
        "math": [
          "\\mathbf p=(-1,-3,-5)",
          "\\mathbf p\\cdot\\mathbf n=0",
          "\\mathbf r\\cdot(1,-2,1)=0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.47": {
    "diagram": null,
    "planEn": "A plane's orientation is determined by its normal. Read both normals, then use the absolute normalized dot product. The constants on the right sides do not change the angle between planes.",
    "planTa": "தளத்தின் திசை அதன் செங்குத்தால் நிர்ணயிக்கப்படுகிறது. இரு செங்குத்துகளையும் படித்து நீளங்களால் வகுக்கப்பட்ட திசையிலிப் பெருக்கலின் தனிமதிப்பைப் பயன்படுத்துக. வலப்பக்க மாறிலிகள் தளங்களுக்கு இடையிலான கோணத்தை மாற்றாது.",
    "checkEn": "The normalized dot product is «\\dfrac{\\sqrt2}{3}», between zero and one. Reversing either normal leaves the smaller angle unchanged.",
    "checkTa": "இயல்பாக்கிய திசையிலிப் பெருக்கல் «\\dfrac{\\sqrt2}{3}» என்பது பூச்சியத்திற்கும் ஒன்றிற்கும் இடையில் உள்ளது. ஏதேனும் ஒரு செங்குத்தைத் திருப்பினாலும் சிறிய கோணம் மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Read the normals.",
        "ta": "செங்குத்துகளைப் படிக்க.",
        "math": [
          "\\mathbf n_1=(2,2,2)",
          "\\mathbf n_2=(4,-2,2)"
        ]
      },
      {
        "m": 1,
        "en": "Find the dot product and magnitudes.",
        "ta": "திசையிலிப் பெருக்கலையும் எண்ணளவுகளையும் காண்க.",
        "math": [
          "\\mathbf n_1\\cdot\\mathbf n_2=8-4+4=8",
          "|\\mathbf n_1|=\\sqrt{12}",
          "|\\mathbf n_2|=\\sqrt{24}"
        ]
      },
      {
        "m": 1,
        "en": "Compute the acute angle.",
        "ta": "குறுங்கோணத்தைக் கணக்கிடுக.",
        "math": [
          "\\cos\\theta=\\dfrac8{\\sqrt{12}\\sqrt{24}}",
          "\\cos\\theta=\\dfrac{\\sqrt2}{3}",
          "\\theta=\\cos^{-1}\\left(\\dfrac{\\sqrt2}{3}\\right)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.48": {
    "diagram": null,
    "planEn": "The line-to-plane angle is complementary to the smaller angle between the line direction and the plane normal. Hence the absolute normalized dot product gives the sine of the requested angle, not its cosine.",
    "planTa": "கோட்டிற்கும் தளத்திற்கும் இடையிலான கோணம் கோட்டுத் திசைக்கும் தளச் செங்குத்திற்கும் இடையிலான சிறிய கோணத்தின் நிரப்புக் கோணம். ஆகவே நீளங்களால் வகுக்கப்பட்ட திசையிலிப் பெருக்கலின் தனிமதிப்பு கேட்ட கோணத்தின் சைன்; கொசைன் அல்ல.",
    "checkEn": "The sine «\\dfrac{2\\sqrt2}{3}» is less than one. Thus the line is neither parallel nor perpendicular to the plane.",
    "checkTa": "சைன் «\\dfrac{2\\sqrt2}{3}» ஒன்றைவிடக் குறைவு. எனவே கோடு தளத்திற்கு இணையாகவும் செங்குத்தாகவும் இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Find the direction and normal.",
        "ta": "திசையையும் செங்குத்தையும் காண்க.",
        "math": [
          "\\mathbf d=(1,-1,1)",
          "\\mathbf n=(2,-1,1)"
        ]
      },
      {
        "m": 1,
        "en": "Compute the dot product and lengths.",
        "ta": "திசையிலிப் பெருக்கலையும் நீளங்களையும் கணக்கிடுக.",
        "math": [
          "\\mathbf d\\cdot\\mathbf n=2+1+1=4",
          "|\\mathbf d|=\\sqrt3",
          "|\\mathbf n|=\\sqrt6"
        ]
      },
      {
        "m": 1,
        "en": "Use the line-to-plane sine formula.",
        "ta": "கோடு–தள சைன் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "\\sin\\theta=\\dfrac4{\\sqrt3\\sqrt6}",
          "\\sin\\theta=\\dfrac{2\\sqrt2}{3}",
          "\\theta=\\sin^{-1}\\left(\\dfrac{2\\sqrt2}{3}\\right)"
        ]
      }
    ]
  },
  "g12-ch6-example-6.49": {
    "diagram": null,
    "planEn": "Substitute the given point into the plane expression after moving the constant to the left. Its absolute residual is proportional to perpendicular displacement. Divide by the length of the normal to obtain the actual distance.",
    "planTa": "மாறிலியை இடப்பக்கம் கொண்டுவந்த பின் கொடுத்த புள்ளியைத் தளக் கோவையில் பிரதியிடுக. மீதத்தின் தனிமதிப்பு செங்குத்து இடப்பெயர்ச்சிக்கு விகிதமானது. உண்மையான தொலைவைக் காண செங்குத்தின் நீளத்தால் வகுக்க.",
    "checkEn": "The signed residual is «-14» and the normal length is seven. Distance uses the absolute value, giving two units.",
    "checkTa": "குறியுள்ள மீதம் «-14»; செங்குத்தின் நீளம் ஏழு. தொலைவிற்கு தனிமதிப்பு எடுத்தால் இரண்டு அலகுகள் கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Evaluate the plane residual.",
        "ta": "தளக் கோவையின் மீதத்தைக் கணக்கிடுக.",
        "math": [
          "F=6x-3y+2z-5",
          "F(2,5,-3)=12-15-6-5=-14"
        ]
      },
      {
        "m": 1,
        "en": "Divide by the normal length.",
        "ta": "செங்குத்து நீளத்தால் வகுக்க.",
        "math": [
          "|\\mathbf n|=\\sqrt{36+9+4}=7",
          "d=\\dfrac{|-14|}{7}=2"
        ]
      }
    ]
  },
  "g12-ch6-example-6.50": {
    "diagram": null,
    "planEn": "The distance requested is between a given point and the intersection of a line with a plane, not the direct point-to-plane distance. Find the line through the two endpoints, solve for its plane intersection, and then use the ordinary three-dimensional distance formula.",
    "planTa": "கேட்ட தொலைவு கொடுத்த புள்ளிக்கும் கோடு–தளச் சந்திப்பிற்கும் இடையிலானது; நேரடிப் புள்ளி–தளத் தொலைவு அல்ல. இரு முனைப்புள்ளிகள் வழியிலான கோட்டைக் கண்டு தளச் சந்திப்பிற்காகத் தீர்த்து பின்னர் முப்பரிமாணத் தொலைவுச் சூத்திரத்தைப் பயன்படுத்துக.",
    "checkEn": "The starting point already satisfies «4-1+2=5». Its displacement from the given point has squared length «1+36+144=181».",
    "checkTa": "தொடக்கப் புள்ளி ஏற்கெனவே «4-1+2=5» என்பதை நிறைவு செய்கிறது. கொடுத்த புள்ளியிலிருந்து அதன் இடப்பெயர்ச்சியின் நீள வர்க்கம் «1+36+144=181».",
    "steps": [
      {
        "m": 1,
        "en": "Find the direction and parametric point.",
        "ta": "திசையையும் துணையலகுப் புள்ளியையும் காண்க.",
        "math": [
          "\\mathbf u=(3,4,2)",
          "P=(4+3t,1+4t,2+2t)"
        ]
      },
      {
        "m": 1,
        "en": "Find the intersection with the plane.",
        "ta": "தளத்துடனான சந்திப்பைக் காண்க.",
        "math": [
          "4+3t-(1+4t)+2+2t=5",
          "t=0",
          "P=(4,1,2)"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the requested point-to-point distance.",
        "ta": "கேட்ட இரு புள்ளித் தொலைவைக் கணக்கிடுக.",
        "math": [
          "\\mathbf w=(-1,6,12)",
          "d=\\sqrt{1+36+144}=\\sqrt{181}"
        ]
      }
    ]
  },
  "g12-ch6-example-6.51": {
    "diagram": null,
    "planEn": "Parallel-plane distance requires identical normal coefficients. Divide the entire second equation by two, including its constant. Then subtract the normalized constants, take the absolute value and divide by the common normal length.",
    "planTa": "இணைத் தளத் தொலைவிற்கு ஒரே செங்குத்துக் கெழுக்கள் தேவை. இரண்டாம் சமன்பாட்டின் மாறிலி உட்பட முழுவதையும் இரண்டால் வகுக்க. பின்னர் இயல்பாக்கிய மாறிலிகளின் வித்தியாசத்தின் தனிமதிப்பைப் பொதுச் செங்குத்து நீளத்தால் வகுக்க.",
    "checkEn": "The common normal length is three and the constant difference is «\\dfrac32». Their quotient is half a unit. Scaling both equations by the same nonzero factor does not alter the distance.",
    "checkTa": "பொதுச் செங்குத்தின் நீளம் மூன்று; மாறிலிகளின் வித்தியாசம் «\\dfrac32». அவற்றின் விகிதம் அரை அலகு. இரு சமன்பாடுகளையும் ஒரே பூச்சியமற்ற காரணியால் பெருக்கினாலும் தொலைவு மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Make the two normals identical.",
        "ta": "இரு செங்குத்துகளையும் ஒன்றாக்குக.",
        "math": [
          "x+2y-2z+1=0",
          "x+2y-2z+\\dfrac52=0"
        ]
      },
      {
        "m": 1,
        "en": "Apply the parallel-plane distance formula.",
        "ta": "இணைத் தளத் தொலைவுச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "|\\mathbf n|=\\sqrt{1+4+4}=3",
          "d=\\dfrac{|1-\\dfrac52|}{3}",
          "d=\\dfrac12"
        ]
      }
    ]
  },
  "g12-ch6-example-6.52": {
    "diagram": null,
    "planEn": "The second normal is three times the first. Divide the entire second equation by three to obtain the same normal. The difference of the right-hand constants, divided by the common normal length, gives the distance.",
    "planTa": "இரண்டாம் செங்குத்து முதலாமதன் மூன்று மடங்கு. ஒரே செங்குத்தைப் பெற இரண்டாம் சமன்பாட்டின் முழுவதையும் மூன்றால் வகுக்க. வலப்பக்க மாறிலிகளின் வித்தியாசத்தைப் பொதுச் செங்குத்தின் நீளத்தால் வகுத்தால் தொலைவு கிடைக்கும்.",
    "checkEn": "The normalized constants are six and nine. Their difference is three, exactly the length of the common normal, so the separation is one unit.",
    "checkTa": "இயல்பாக்கிய மாறிலிகள் ஆறு மற்றும் ஒன்பது. அவற்றின் வித்தியாசம் மூன்று; பொதுச் செங்குத்தின் நீளமும் மூன்று. எனவே தொலைவு ஓர் அலகு.",
    "steps": [
      {
        "m": 1,
        "en": "Normalize both plane equations.",
        "ta": "இரு தளச் சமன்பாடுகளையும் இயல்பாக்குக.",
        "math": [
          "2x-y-2z=6",
          "2x-y-2z=9"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the separation.",
        "ta": "இடைத்தொலைவைக் கணக்கிடுக.",
        "math": [
          "|\\mathbf n|=\\sqrt{4+1+4}=3",
          "d=\\dfrac{|9-6|}{3}=1"
        ]
      }
    ]
  },
  "g12-ch6-example-6.53": {
    "diagram": null,
    "planEn": "Every point of the common intersection line satisfies both zero-form plane equations. Any nontrivial linear combination of them also vanishes there. Evaluate both expressions at the extra point to determine the required combination.",
    "planTa": "பொது வெட்டுக்கோட்டின் ஒவ்வொரு புள்ளியும் இரு பூச்சிய வடிவத் தளச் சமன்பாடுகளையும் நிறைவு செய்யும். அவற்றின் பூச்சியமற்ற நேரியல் சேர்ப்பும் அங்கு பூச்சியமாகும். கூடுதல் புள்ளியில் இரு கோவைகளையும் கணக்கிட்டுத் தேவையான சேர்ப்பைக் காண்க.",
    "checkEn": "At «(-1,2,1)» the final expression is «-11-8+20-1=0». On the original intersection both component expressions vanish, so their linear combination vanishes as well.",
    "checkTa": "«(-1,2,1)» இல் இறுதிக் கோவை «-11-8+20-1=0». தொடக்கச் சந்திப்பில் இரு கோவைகளும் பூச்சியம்; எனவே நேரியல் சேர்ப்பும் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Define the two zero-form expressions.",
        "ta": "இரு பூச்சிய வடிவக் கோவைகளை வரையறுக்க.",
        "math": [
          "F_1=x+y+z+1",
          "F_2=2x-3y+5z-2"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate at the extra point and choose the combination.",
        "ta": "கூடுதல் புள்ளியில் கணக்கிட்டுச் சேர்ப்பைத் தேர்க.",
        "math": [
          "F_1(-1,2,1)=3",
          "F_2(-1,2,1)=-5",
          "3-5\\lambda=0",
          "\\lambda=\\dfrac35"
        ]
      },
      {
        "m": 1,
        "en": "Clear the denominator and expand.",
        "ta": "பகுதியை நீக்கி விரிக்க.",
        "math": [
          "5F_1+3F_2=0",
          "11x-4y+20z-1=0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.54": {
    "diagram": null,
    "planEn": "Use the family of planes through the common intersection line. The required member must have a normal perpendicular to the normal of the third plane. Taking the dot product of these normals gives a linear equation for the parameter.",
    "planTa": "பொது வெட்டுக்கோடு வழிச் செல்லும் தளத் தொகுதியைப் பயன்படுத்துக. கேட்ட உறுப்பின் செங்குத்து மூன்றாம் தளச் செங்குத்திற்குச் செங்குத்தாக வேண்டும். இரு செங்குத்துகளின் திசையிலிப் பெருக்கல் துணையலகிற்கான நேரியல் சமன்பாட்டைக் கொடுக்கும்.",
    "checkEn": "The resulting normal «(1,2,1)» has dot product «1+2-3=0» with «(1,1,-3)». The chosen plane is the difference of the two original zero-form expressions.",
    "checkTa": "கிடைத்த செங்குத்து «(1,2,1)», «(1,1,-3)» உடன் «1+2-3=0» என்ற திசையிலிப் பெருக்கலைக் கொண்டது. தேர்ந்தெடுத்த தளம் தொடக்க இரு பூச்சிய வடிவக் கோவைகளின் வித்தியாசம்.",
    "steps": [
      {
        "m": 1,
        "en": "Define the family and its normal.",
        "ta": "தளத் தொகுதியையும் அதன் செங்குத்தையும் வரையறுக்க.",
        "math": [
          "F_1=2x+3y-z+7",
          "F_2=x+y-2z+5",
          "F_1+\\lambda F_2=0",
          "\\mathbf n=(2+\\lambda,3+\\lambda,-1-2\\lambda)"
        ]
      },
      {
        "m": 1,
        "en": "Make the normals perpendicular.",
        "ta": "செங்குத்துகளை ஒன்றுக்கொன்று செங்குத்தாக்குக.",
        "math": [
          "\\mathbf n\\cdot(1,1,-3)=0",
          "8+8\\lambda=0",
          "\\lambda=-1"
        ]
      },
      {
        "m": 1,
        "en": "Substitute and simplify.",
        "ta": "பிரதியிட்டு எளிமைப்படுத்துக.",
        "math": [
          "F_1-F_2=0",
          "x+2y+z+2=0"
        ]
      }
    ]
  },
  "g12-ch6-example-6.55": {
    "diagram": null,
    "planEn": "A reflected point lies on the perpendicular through the original point. The foot is the midpoint of the original point and its image. Find the signed displacement along the normal that reaches the plane; doubling that displacement reaches the image.",
    "planTa": "பிரதிபலிப்புப் புள்ளி தொடக்கப் புள்ளி வழியிலான செங்குத்தில் உள்ளது. செங்குத்தின் அடி தொடக்கப் புள்ளிக்கும் பிம்பத்திற்கும் நடுப்புள்ளி. தளத்தை அடையச் செங்குத்துத் திசையிலான குறியுள்ள இடப்பெயர்ச்சியைக் காண்க; அதன் இரு மடங்கு பிம்பத்தை அடையும்.",
    "checkEn": "The midpoint «(2,4,7)» satisfies «2+8+28=38». The connector from original to image is twice the normal, so it is perpendicular to the plane.",
    "checkTa": "நடுப்புள்ளி «(2,4,7)», «2+8+28=38» என்பதை நிறைவு செய்கிறது. தொடக்கத்திலிருந்து பிம்பத்திற்கான இணைப்பு செங்குத்தின் இரு மடங்கு; ஆகவே தளத்திற்குச் செங்குத்து.",
    "steps": [
      {
        "m": 1,
        "en": "Write the point and normal.",
        "ta": "புள்ளியையும் செங்குத்தையும் எழுதுக.",
        "math": [
          "\\mathbf p=(1,2,3)",
          "\\mathbf n=(1,2,4)"
        ]
      },
      {
        "m": 1,
        "en": "Find the projection data.",
        "ta": "வீழலுக்கான மதிப்புகளைக் காண்க.",
        "math": [
          "\\mathbf p\\cdot\\mathbf n=17",
          "|\\mathbf n|^2=21"
        ]
      },
      {
        "m": 1,
        "en": "Find the foot using the plane condition.",
        "ta": "தள நிபந்தனையால் அடியைக் காண்க.",
        "math": [
          "H=\\mathbf p+t\\mathbf n",
          "17+21t=38",
          "t=1"
        ]
      },
      {
        "m": 1,
        "en": "Reflect across the midpoint.",
        "ta": "நடுப்புள்ளி வழியாகப் பிரதிபலிக்க.",
        "math": [
          "\\mathbf q=2H-\\mathbf p",
          "\\mathbf q=\\mathbf p+2\\mathbf n"
        ]
      },
      {
        "m": 1,
        "en": "Write the image position vector.",
        "ta": "பிம்பத்தின் நிலை வெக்டரை எழுதுக.",
        "math": [
          "\\mathbf q=(3,6,11)",
          "\\mathbf q=3\\hat i+6\\hat j+11\\hat k"
        ]
      }
    ]
  },
  "g12-ch6-example-6.56": {
    "diagram": null,
    "planEn": "An intersection point must satisfy the parametric line and the plane equation. Substitute the coordinates of the line into the plane equation, solve the parameter and substitute it back into the line.",
    "planTa": "சந்திப்புப் புள்ளி துணையலகுக் கோட்டையும் தளச் சமன்பாட்டையும் நிறைவு செய்ய வேண்டும். கோட்டின் ஆயங்களைத் தளத்தில் பிரதியிட்டு துணையலகைத் தீர்த்து மீண்டும் கோட்டில் பிரதியிடுக.",
    "checkEn": "The point «(2,-1,2)» gives «2+1+2-5=0». The direction has a nonzero dot product with the plane normal, so the intersection is unique.",
    "checkTa": "புள்ளி «(2,-1,2)» என்பது «2+1+2-5=0» என்பதை நிறைவு செய்கிறது. திசையின் தளச் செங்குத்துடனான திசையிலிப் பெருக்கல் பூச்சியமல்ல; ஆகவே சந்திப்பு தனித்தது.",
    "steps": [
      {
        "m": 1,
        "en": "Write the parametric point and substitute.",
        "ta": "துணையலகுப் புள்ளியை எழுதி பிரதியிடுக.",
        "math": [
          "P=(2+3t,-1+4t,2+2t)",
          "2+3t-(-1+4t)+2+2t-5=0"
        ]
      },
      {
        "m": 1,
        "en": "Solve and recover the intersection.",
        "ta": "தீர்த்துச் சந்திப்புப் புள்ளியைக் காண்க.",
        "math": [
          "t=0",
          "P=(2,-1,2)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.1": {
    "diagram": null,
    "planEn": "The average rate measures change across an interval, so divide the change in output by the interval length. The instantaneous rate measures change at one point, so differentiate first. Here the average rate simplifies before any numerical substitution.",
    "planTa": "சராசரி மாறுபாட்டு வீதம் ஓர் இடைவெளியின் இரு முனைகளுக்கிடையே ஏற்படும் மாற்றத்தைக் குறிக்கும். கணப்பொழுது மாறுபாட்டு வீதம் ஒரு புள்ளியில் ஏற்படும் மாற்றத்தைக் குறிக்கும். முதலில் பொதுச் சூத்திரத்தை எளிமைப்படுத்தி, பின்னர் எண்களைப் பிரதியிடுக.",
    "checkEn": "Each average rate equals the instantaneous rate at that interval’s midpoint. The instantaneous rates at the right endpoints are larger by 0.5, consistent with the increasing slope of the parabola.",
    "checkTa": "ஒவ்வொரு சராசரி வீதமும் அந்த இடைவெளியின் நடுப்புள்ளியில் உள்ள கணப்பொழுது வீதத்திற்குச் சமம். வலது முனையில் கணப்பொழுது வீதம் 0.5 அதிகம்; பரவளையத்தின் சாய்வு அதிகரிப்பதுடன் இது பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Write the average-rate formula for an interval with endpoints a and b.",
        "ta": "a, b முனைகளைக் கொண்ட இடைவெளிக்கான சராசரி மாறுபாட்டு வீதச் சூத்திரத்தை எழுதுக.",
        "math": [
          "\\dfrac{f(b)-f(a)}{b-a}=\\dfrac{b^2-a^2}{b-a}"
        ]
      },
      {
        "m": 1,
        "en": "Factor the difference of squares and cancel the nonzero interval length.",
        "ta": "வர்க்கங்களின் வித்தியாசத்தைக் காரணிப்படுத்தி, பூச்சியமற்ற இடைவெளி நீக்குக.",
        "math": [
          "\\dfrac{(b-a)(b+a)}{b-a}=a+b"
        ]
      },
      {
        "m": 1,
        "en": "Apply this result to the four given intervals.",
        "ta": "இந்த முடிவை நான்கு இடைவெளிகளிலும் பயன்படுத்துக.",
        "math": [
          "0+0.5=0.5",
          "0.5+1=1.5",
          "1+1.5=2.5",
          "1.5+2=3.5"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate the function to find the instantaneous rate.",
        "ta": "கணப்பொழுது வீதத்தைக் காண சார்பை வகையிடுக.",
        "math": [
          "f'(x)=\\dfrac{d}{dx}(x^2)=2x"
        ]
      },
      {
        "m": 1,
        "en": "Substitute each of the four specified points.",
        "ta": "கொடுக்கப்பட்ட நான்கு புள்ளிகளின் மதிப்புகளையும் பிரதியிடுக.",
        "math": [
          "f'(0.5)=1,\\quad f'(1)=2",
          "f'(1.5)=3,\\quad f'(2)=4"
        ]
      }
    ]
  },
  "g12-ch7-example-7.2": {
    "diagram": null,
    "planEn": "Temperature is a function of position, not time. Find its derivative with respect to the distance from one end, then evaluate it halfway along the 10-metre rod.",
    "planTa": "வெப்பநிலை இங்கு நேரத்தை அல்ல, கம்பியில் உள்ள இடத்தைப் பொறுத்தது. ஒரு முனையிலிருந்து உள்ள தொலைவைப் பொறுத்து வகையிட்டு, 10 மீட்டர் நீளக் கம்பியின் நடுப்புள்ளியில் மதிப்பிடுக.",
    "checkEn": "The temperature curve is symmetric about «x=5». Its second derivative is «-2», so the midpoint is a maximum with a horizontal tangent; the rate is zero there.",
    "checkTa": "வெப்பநிலை வளைவு «x=5»-ஐப் பொறுத்துச் சமச்சீரானது. இரண்டாம் வகைக்கெழு «-2» என்பதால் நடுப்புள்ளி பெருமப் புள்ளி; அங்கு தொடுகோடு கிடைமட்டமானது, மாறுபாட்டு வீதம் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Expand the product and differentiate with respect to position x.",
        "ta": "பெருக்கலை விரித்து இடம் x-ஐப் பொறுத்து வகையிடுக.",
        "math": [
          "T=x(10-x)=10x-x^2",
          "\\dfrac{dT}{dx}=10-2x"
        ]
      },
      {
        "m": 1,
        "en": "Find the midpoint and substitute it into the derivative.",
        "ta": "நடுப்புள்ளியைக் கண்டு வகைக்கெழுவில் பிரதியிடுக.",
        "math": [
          "x=\\dfrac{10}{2}=5\\ \\text{m}",
          "\\left.\\dfrac{dT}{dx}\\right|_{x=5}=10-2(5)=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.3": {
    "diagram": null,
    "planEn": "The number remembered decreases with time. Differentiate the square using the chain rule; the positive rate of forgetting is the magnitude of the negative derivative.",
    "planTa": "நினைவில் உள்ள சொற்களின் எண்ணிக்கை நேரத்துடன் குறைகிறது. வர்க்கத்தைச் சங்கிலி விதியால் வகையிடுக. எதிர்ம வகைக்கெழுவின் தனிமதிப்பு மறக்கும் வீதம்.",
    "checkEn": "The negative derivative describes the decrease in the remembered count, not a negative number of forgotten words.",
    "checkTa": "எதிர்ம வகைக்கெழு நினைவில் உள்ள சொற்களின் எண்ணிக்கை குறைவதைக் குறிக்கிறது; மறந்த சொற்களின் எண்ணிக்கை எதிர்மமல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the chain rule to the given squared expression.",
        "ta": "கொடுக்கப்பட்ட வர்க்கக் கோவைக்குச் சங்கிலி விதியைப் பயன்படுத்துக.",
        "math": [
          "W(t)=100(1-0.1t)^2",
          "W'(t)=200(1-0.1t)(-0.1)",
          "W'(t)=-20(1-0.1t)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate at two days and report the rate of forgetting.",
        "ta": "இரண்டாம் நாளில் மதிப்பிட்டு மறக்கும் வீதத்தைக் காண்க.",
        "math": [
          "W'(2)=-20(1-0.2)=-16",
          "-W'(2)=16\\ \\text{words/day}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.4": {
    "diagram": null,
    "historical": {
      "session": "July 2024",
      "question": "33",
      "marks": 3
    },
    "planEn": "Velocity is the first time derivative of position; acceleration is the derivative of velocity. Solve their zero equations separately.",
    "planTa": "திசைவேகம் இடச்சார்பின் முதல் வகைக்கெழு; முடுக்கம் திசைவேகத்தின் வகைக்கெழு. இரண்டின் பூச்சியச் சமன்பாடுகளையும் தனித்தனியாகத் தீர்க்க.",
    "checkEn": "Substituting 0 and 2 into velocity gives zero; substituting 1 into acceleration gives zero. There is no time at which both vanish simultaneously.",
    "checkTa": "திசைவேகத்தில் 0, 2 ஆகியவற்றைப் பிரதியிடப் பூச்சியம் கிடைக்கிறது; முடுக்கத்தில் 1-ஐப் பிரதியிடப் பூச்சியம் கிடைக்கிறது. இரண்டும் ஒரே நேரத்தில் பூச்சியமாகாது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the position function once and then again.",
        "ta": "இடச்சார்பை ஒருமுறையும் பின்னர் மறுமுறையும் வகையிடுக.",
        "math": [
          "v(t)=\\dfrac{ds}{dt}=t^2-2t",
          "a(t)=\\dfrac{dv}{dt}=2t-2"
        ]
      },
      {
        "m": 1,
        "en": "Set velocity to zero and factor.",
        "ta": "திசைவேகத்தைப் பூச்சியத்திற்குச் சமப்படுத்திக் காரணிப்படுத்துக.",
        "math": [
          "t^2-2t=t(t-2)=0",
          "t=0,\\ 2"
        ]
      },
      {
        "m": 1,
        "en": "Set acceleration to zero and solve.",
        "ta": "முடுக்கத்தைப் பூச்சியத்திற்குச் சமப்படுத்தித் தீர்க்க.",
        "math": [
          "2t-2=0\\implies t=1"
        ]
      }
    ]
  },
  "g12-ch7-example-7.5": {
    "diagram": null,
    "planEn": "At the top of the trajectory the vertical velocity is zero. To find the impact velocity, first find the positive time when height returns to zero. The initial height is also zero, so do not confuse launch with impact.",
    "planTa": "உச்சியில் செங்குத்துத் திசைவேகம் பூச்சியம். தரையை மீண்டும் தொடும் மிகை நேரத்தைக் கண்ட பின் அந்நேரத் திசைவேகத்தைக் காண்க. தொடக்க நேரமும் உயரம் பூச்சியமாக இருப்பதை நினைவில் கொள்க.",
    "checkEn": "Acceleration is constant and negative, so the stationary point is a maximum. The impact velocity is negative, showing downward motion; its magnitude equals the launch speed.",
    "checkTa": "முடுக்கம் மாறாத எதிர்ம மதிப்பு; எனவே நிலைப்புள்ளி பெருமப் புள்ளி. தரையைத் தொடும் திசைவேகம் எதிர்மம்; அது கீழ்நோக்கிய இயக்கத்தைக் குறிக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find the vertical velocity from height.",
        "ta": "உயரச் சார்பிலிருந்து செங்குத்துத் திசைவேகத்தைக் காண்க.",
        "math": [
          "v(t)=s'(t)=128-32t"
        ]
      },
      {
        "m": 1,
        "en": "Solve for the time at the highest point and check acceleration.",
        "ta": "உச்சியை அடையும் நேரத்தையும் முடுக்கத்தையும் காண்க.",
        "math": [
          "128-32t=0\\implies t=4",
          "s''(t)=-32<0"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the height at this time.",
        "ta": "இந்நேரத்தில் உயரத்தைக் கணக்கிடுக.",
        "math": [
          "s(4)=128(4)-16(4)^2",
          "=512-256=256\\ \\text{ft}"
        ]
      },
      {
        "m": 1,
        "en": "Find the positive time at which the particle returns to the ground.",
        "ta": "துகள் மீண்டும் தரையைத் தொடும் மிகை நேரத்தைக் காண்க.",
        "math": [
          "s(t)=16t(8-t)=0",
          "t=0,\\ 8\\implies t_{\\mathrm{impact}}=8"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the velocity at impact.",
        "ta": "தரையைத் தொடும் நேரத் திசைவேகத்தைக் காண்க.",
        "math": [
          "v(8)=128-32(8)",
          "=-128\\ \\text{ft/s}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.6": {
    "diagram": null,
    "planEn": "At rest means zero velocity, while changing direction requires a sign change in velocity. For total distance, split the time interval at every direction change within it and add the magnitudes of the displacements.",
    "planTa": "ஓய்வு நிலை என்றால் திசைவேகம் பூச்சியம். திசை மாற திசைவேகத்தின் குறி மாற வேண்டும். மொத்தத் தொலைவைக் காண இடைவெளிக்குள் திசை மாறும் நேரங்களில் பிரித்து இடப்பெயர்ச்சிகளின் தனிமதிப்புகளைக் கூட்டுக.",
    "checkEn": "On the first two seconds the particle travels from position 1 to 5 and back to 3. The total distance is 6 m, whereas the net displacement is only 2 m.",
    "checkTa": "முதல் இரு வினாடிகளில் துகள் 1-லிருந்து 5-க்கும் பின்னர் 3-க்கும் செல்கிறது. மொத்தத் தொலைவு 6 மீ; நிகர இடப்பெயர்ச்சி 2 மீ மட்டுமே.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and factor the velocity.",
        "ta": "வகையிட்டு திசைவேகத்தைக் காரணிப்படுத்துக.",
        "math": [
          "v(t)=3t^2-12t+9",
          "=3(t-1)(t-3)"
        ]
      },
      {
        "m": 1,
        "en": "Find the rest times.",
        "ta": "ஓய்வு நிலை நேரங்களைக் காண்க.",
        "math": [
          "v(t)=0\\implies t=1,\\ 3\\ \\text{s}"
        ]
      },
      {
        "m": 1,
        "en": "Test the sign in the three intervals. Both roots are direction changes.",
        "ta": "மூன்று இடைவெளிகளிலும் குறியைச் சோதிக்க. இரு மூலங்களிலும் திசை மாறுகிறது.",
        "math": [
          "\\begin{aligned}0\\le t<1 &: v(t)>0\\\\1<t<3 &: v(t)<0\\\\t>3 &: v(t)>0\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "In the first two seconds only t=1 splits the path. Compute all three positions.",
        "ta": "முதல் இரு வினாடிகளில் t=1 மட்டும் பாதையைப் பிரிக்கிறது. மூன்று இட மதிப்புகளையும் காண்க.",
        "math": [
          "s(0)=1,\\quad s(1)=5",
          "s(2)=3"
        ]
      },
      {
        "m": 1,
        "en": "Add absolute displacements, not signed displacements.",
        "ta": "இடப்பெயர்ச்சிகளின் தனிமதிப்புகளைக் கூட்டுக.",
        "math": [
          "D=|5-1|+|3-5|",
          "=4+2=6\\ \\text{m}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.7": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "The balloon is a sphere. Volume and surface area both depend on the changing radius. Differentiate with respect to time before substituting the radius, so the radius is not mistakenly treated as constant.",
    "planTa": "ஊதுபை ஒரு கோளம். கன அளவும் மேற்பரப்பும் மாறும் ஆரத்தைப் பொறுத்தவை. ஆர மதிப்பைப் பிரதியிடுவதற்கு முன் நேரத்தைப் பொறுத்து வகையிடுக.",
    "checkEn": "Both rates must be positive because air enters the balloon. Dividing the two derivative equations gives «\\dfrac{dS}{dt}=\\dfrac{2}{r}\\dfrac{dV}{dt}», reproducing the surface-area rate.",
    "checkTa": "காற்று ஊதப்படுவதால் இரு வீதங்களும் மிகை மதிப்புகளாக இருக்க வேண்டும். இரு வகைக்கெழுச் சமன்பாடுகளிலிருந்து «\\dfrac{dS}{dt}=\\dfrac{2}{r}\\dfrac{dV}{dt}» கிடைக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Write the volume and differentiate in time using the chain rule.",
        "ta": "கன அளவை எழுதி சங்கிலி விதியால் நேரத்தைப் பொறுத்து வகையிடுக.",
        "math": [
          "V=\\dfrac43\\pi r^3",
          "\\dfrac{dV}{dt}=4\\pi r^2\\dfrac{dr}{dt}"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the given volume rate and radius.",
        "ta": "கொடுக்கப்பட்ட கன அளவு வீதத்தையும் ஆரத்தையும் பிரதியிடுக.",
        "math": [
          "1000=4\\pi(7)^2\\dfrac{dr}{dt}",
          "\\dfrac{dr}{dt}=\\dfrac{250}{49\\pi}\\ \\text{cm/s}"
        ]
      },
      {
        "m": 1,
        "en": "Write the surface area and differentiate with respect to time.",
        "ta": "மேற்பரப்பை எழுதி நேரத்தைப் பொறுத்து வகையிடுக.",
        "math": [
          "S=4\\pi r^2",
          "\\dfrac{dS}{dt}=8\\pi r\\dfrac{dr}{dt}"
        ]
      },
      {
        "m": 2,
        "en": "Use the radius rate from the previous calculation and simplify.",
        "ta": "முன்னர் கண்ட ஆர மாறுபாட்டு வீதத்தைப் பிரதியிட்டுச் சுருக்குக.",
        "math": [
          "\\dfrac{dS}{dt}=8\\pi(7)\\dfrac{250}{49\\pi}",
          "=\\dfrac{2000}{7}\\ \\text{cm}^2/\\text{s}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.8": {
    "diagram": null,
    "planEn": "Price and supply change with time. Isolate price as a function of supply, then use the quotient rule followed by the chain rule. The supply rate is given, so this yields the price rate directly.",
    "planTa": "விலையும் இருப்பும் நேரத்துடன் மாறுகின்றன. விலையை இருப்பின் சார்பாக எழுதி வகுத்தல் விதியையும் சங்கிலி விதியையும் பயன்படுத்துக. கொடுக்கப்பட்ட இருப்பு வீதத்தால் விலை வீதம் கிடைக்கும்.",
    "checkEn": "At «x=90» the price is 18 rupees. Increasing the supply reduces price since the derivative is negative. The exact rate is approximately minus 0.32 rupees per week.",
    "checkTa": "«x=90» எனும்போது விலை 18 ரூபாய். வகைக்கெழு எதிர்மம் என்பதால் இருப்பு அதிகரிக்க விலை குறைகிறது. வீதம் தோராயமாக வாரத்திற்கு «-0.32» ரூபாய்.",
    "steps": [
      {
        "m": 1,
        "en": "Collect terms containing P and isolate price.",
        "ta": "P உள்ள உறுப்புகளைச் சேர்த்து விலையைத் தனிமைப்படுத்துக.",
        "math": [
          "P(x+3)=234+16x",
          "P=\\dfrac{234+16x}{x+3}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate price with respect to supply.",
        "ta": "இருப்பைப் பொறுத்து விலையை வகையிடுக.",
        "math": [
          "\\dfrac{dP}{dx}=\\dfrac{16(x+3)-(234+16x)}{(x+3)^2}",
          "=-\\dfrac{186}{(x+3)^2}"
        ]
      },
      {
        "m": 1,
        "en": "Use the chain rule and substitute the given values.",
        "ta": "சங்கிலி விதியைப் பயன்படுத்திக் கொடுக்கப்பட்ட மதிப்புகளைப் பிரதியிடுக.",
        "math": [
          "\\dfrac{dP}{dt}=\\dfrac{dP}{dx}\\dfrac{dx}{dt}",
          "=-\\dfrac{186}{93^2}(15)",
          "=-\\dfrac{10}{31}\\ \\text{rupees/week}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.9": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "A cone has radius and height related by the condition that the diameter equals the height. Eliminate radius before differentiating volume, leaving one unknown rate.",
    "planTa": "கூம்பின் அடிவிட்டமும் உயரமும் சமம். கன அளவை வகையிடுவதற்கு முன் ஆரத்தை நீக்கினால் உயரத்தின் ஒரே அறியப்படாத வீதம் கிடைக்கும்.",
    "checkEn": "At height 10 m, the base radius is 5 m. The positive height rate is consistent with salt being added.",
    "checkTa": "உயரம் 10 மீ எனில் அடிப்பகுதியின் ஆரம் 5 மீ. உப்பு சேர்வதால் உயரத்தின் வீதம் மிகையாக உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the geometric relation and express the volume in terms of height.",
        "ta": "வடிவியல் தொடர்பைப் பயன்படுத்தி கன அளவை உயரத்தின் சார்பாக எழுதுக.",
        "math": [
          "2r=h\\implies r=\\dfrac h2",
          "V=\\dfrac13\\pi r^2h",
          "=\\dfrac{\\pi}{12}h^3"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate with respect to time.",
        "ta": "நேரத்தைப் பொறுத்து வகையிடுக.",
        "math": [
          "\\dfrac{dV}{dt}=\\dfrac{\\pi}{4}h^2\\dfrac{dh}{dt}"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the rate of salt addition and the current height.",
        "ta": "உப்பு கொட்டப்படும் வீதத்தையும் தற்போதைய உயரத்தையும் பிரதியிடுக.",
        "math": [
          "30=25\\pi\\dfrac{dh}{dt}",
          "\\dfrac{dh}{dt}=\\dfrac6{5\\pi}\\ \\text{m/min}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.10": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "The two roads are perpendicular, forming a right triangle. Its two legs are the distances from P and its hypotenuse is the separation of the cars. Differentiate the Pythagorean relation in time.",
    "planTa": "இரு சாலைகளும் செங்குத்தாகச் சந்திப்பதால் செங்கோண முக்கோணம் உருவாகிறது. P-லிருந்து இரு மகிழுந்துகளின் தொலைவுகள் அதன் பக்கங்கள்; அவற்றுக்கிடையிலான தொலைவு கர்ணம். பிதாகரஸ் தொடர்பை நேரத்தைப் பொறுத்து வகையிடுக.",
    "checkEn": "Both cars are moving away from P, so both leg rates are positive. The separation increases at approximately «127.6\\ \\text{km/h}».",
    "checkTa": "இரு மகிழுந்துகளும் P-லிருந்து விலகிச் செல்வதால் இரு பக்க வீதங்களும் மிகை. இடைத்தொலைவு தோராயமாக மணிக்கு 127.6 கி.மீ வீதத்தில் அதிகரிக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Let a and b be north and east distances and c their separation.",
        "ta": "a, b ஆகியவை வடக்கு மற்றும் கிழக்குத் தொலைவுகள்; c அவற்றின் இடைத்தொலைவு என்க.",
        "math": [
          "c^2=a^2+b^2"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate all distances with respect to time.",
        "ta": "அனைத்துத் தொலைவுகளையும் நேரத்தைப் பொறுத்து வகையிடுக.",
        "math": [
          "2c\\dfrac{dc}{dt}=2a\\dfrac{da}{dt}+2b\\dfrac{db}{dt}"
        ]
      },
      {
        "m": 1,
        "en": "At the specified instant find the separation c.",
        "ta": "குறிப்பிட்ட தருணத்தில் இடைத்தொலைவு c-ஐக் காண்க.",
        "math": [
          "c=\\sqrt{10^2+15^2}",
          "=5\\sqrt{13}\\ \\text{km}"
        ]
      },
      {
        "m": 1,
        "en": "Substitute distances and their positive rates.",
        "ta": "தொலைவுகளையும் அவற்றின் மிகை வீதங்களையும் பிரதியிடுக.",
        "math": [
          "\\dfrac{dc}{dt}=\\dfrac{a\\,a'+b\\,b'}{c}",
          "=\\dfrac{10(80)+15(100)}{5\\sqrt{13}}"
        ]
      },
      {
        "m": 1,
        "en": "Simplify and report the increasing separation with units.",
        "ta": "சுருக்கி அதிகரிக்கும் இடைத்தொலைவு வீதத்தை அலகுடன் எழுதுக.",
        "math": [
          "\\dfrac{dc}{dt}=\\dfrac{460}{\\sqrt{13}}",
          "\\approx127.6\\ \\text{km/h}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.11": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "The derivative gives the tangent slope at the given point. The normal is perpendicular to the tangent, so its slope is the negative reciprocal. Use the same point in both line equations.",
    "planTa": "கொடுக்கப்பட்ட புள்ளியில் வகைக்கெழு தொடுகோட்டின் சாய்வைக் கொடுக்கும். செங்கோடு தொடுகோட்டுக்குச் செங்குத்து; அதன் சாய்வு எதிர்மத் தலைகீழி. இரு கோட்டுச் சமன்பாடுகளிலும் ஒரே புள்ளியைப் பயன்படுத்துக.",
    "checkEn": "The given point lies on the curve because «1^2+3(1)-2=2». It satisfies both final equations; the product of slopes is «-1».",
    "checkTa": "«1^2+3(1)-2=2» என்பதால் புள்ளி வளைவரையில் உள்ளது. இரு கோட்டுச் சமன்பாடுகளையும் நிறைவு செய்கிறது; சாய்வுகளின் பெருக்கல் பலன் «-1».",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the curve and substitute x=1.",
        "ta": "வளைவரையை வகையிட்டு x=1 எனப் பிரதியிடுக.",
        "math": [
          "\\dfrac{dy}{dx}=2x+3",
          "m_T=2(1)+3=5"
        ]
      },
      {
        "m": 1,
        "en": "Write the tangent through the given point.",
        "ta": "கொடுக்கப்பட்ட புள்ளி வழியாகச் செல்லும் தொடுகோட்டை எழுதுக.",
        "math": [
          "y-2=5(x-1)",
          "5x-y-3=0"
        ]
      },
      {
        "m": 1,
        "en": "Find the slope of the perpendicular normal and its equation.",
        "ta": "செங்கோட்டின் சாய்வையும் அதன் சமன்பாட்டையும் காண்க.",
        "math": [
          "m_N=-\\dfrac15",
          "y-2=-\\dfrac15(x-1)",
          "x+5y-11=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.12": {
    "diagram": null,
    "planEn": "A tangent parallel to the given line has the same slope, 1. Find the x-coordinates where the curve's derivative equals 1, then evaluate the curve to obtain the full points.",
    "planTa": "கொடுக்கப்பட்ட கோட்டிற்கு இணையான தொடுகோட்டின் சாய்வு 1. வகைக்கெழு 1 ஆகும் x மதிப்புகளைக் கண்டு, வளைவரையில் பிரதியிட்டுப் புள்ளிகளைக் காண்க.",
    "checkEn": "The derivative is 1 at both «x=0» and «x=2». Each corresponding y-coordinate is calculated from the original curve, not from the parallel line.",
    "checkTa": "«x=0» மற்றும் «x=2» ஆகிய இரண்டிலும் வகைக்கெழு 1. ஒவ்வொரு y ஆயமும் மூல வளைவரையிலிருந்து பெறப்படுகிறது; இணைகோட்டிலிருந்து அல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and equate the slope to that of y=x.",
        "ta": "வகையிட்டு y=x கோட்டின் சாய்விற்குச் சமப்படுத்துக.",
        "math": [
          "\\dfrac{dy}{dx}=3x^2-6x+1",
          "3x^2-6x+1=1"
        ]
      },
      {
        "m": 1,
        "en": "Factor the equation and solve for x.",
        "ta": "சமன்பாட்டைக் காரணிப்படுத்தி x மதிப்புகளைக் காண்க.",
        "math": [
          "3x(x-2)=0\\implies x=0,\\ 2"
        ]
      },
      {
        "m": 1,
        "en": "Use the original curve to recover the two points.",
        "ta": "மூல வளைவரையில் பிரதியிட்டு இரு புள்ளிகளைக் காண்க.",
        "math": [
          "f(0)=-2",
          "f(2)=8-12+2-2=-4",
          "(0,-2),\\quad(2,-4)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.13": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "The curve is given by a parameter, so find its direction vector from the two time derivatives. Use equations of lines through the parameter point. A vector form avoids dividing by zero at vertical or horizontal tangents.",
    "planTa": "வளைவரை துணையலகு வடிவில் உள்ளது. இரு வகைக்கெழுக்களிலிருந்து திசை வெக்டரைக் காண்க. துணையலகுப் புள்ளி வழிச் செல்லும் கோடுகளின் சமன்பாடுகளை எழுதுக. வெக்டர் வடிவம் செங்குத்து அல்லது கிடைமட்டத் தொடுகோடுகளில் பூச்சியத்தால் வகுப்பதைத் தவிர்க்கிறது.",
    "checkEn": "The direction and its perpendicular are never simultaneously zero: «\\sin3t=0» implies «t=k\\pi/3», where «\\cos2t\\ne0». The two line equations therefore also cover vertical and horizontal special cases.",
    "checkTa": "«\\sin3t=0» எனில் «t=k\\pi/3»; அப்போது «\\cos2t\\ne0». ஆகவே திசை வெக்டர் பூச்சியமல்ல. இரு சமன்பாடுகளும் செங்குத்து மற்றும் கிடைமட்டச் சிறப்பு நிலைகளுக்கும் பொருந்தும்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate both coordinates with respect to the parameter.",
        "ta": "இரு ஆயங்களையும் துணையலகைப் பொறுத்து வகையிடுக.",
        "math": [
          "x'=-6\\sin3t,\\quad y'=6\\cos2t"
        ]
      },
      {
        "m": 1,
        "en": "Identify the point and a tangent direction; write its slope when defined.",
        "ta": "புள்ளியையும் தொடுகோட்டுத் திசையையும் கண்டறிந்து சாய்வை எழுதுக.",
        "math": [
          "P=(2\\cos3t,3\\sin2t)",
          "\\mathbf v=(-\\sin3t,\\cos2t)",
          "m_T=-\\dfrac{\\cos2t}{\\sin3t}"
        ]
      },
      {
        "m": 1,
        "en": "Write the tangent using the perpendicular vector as a normal to the line.",
        "ta": "தொடுகோட்டிற்குச் செங்குத்தான வெக்டரைப் பயன்படுத்தி அதன் சமன்பாட்டை எழுதுக.",
        "math": [
          "(x-2\\cos3t)\\cos2t",
          "+(y-3\\sin2t)\\sin3t=0"
        ]
      },
      {
        "m": 1,
        "en": "Rearrange the tangent equation into the requested form.",
        "ta": "தொடுகோட்டுச் சமன்பாட்டைச் சுருக்குக.",
        "math": [
          "\\begin{aligned}x\\cos2t+y\\sin3t&=2\\cos3t\\cos2t\\\\&\\quad+3\\sin2t\\sin3t\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Write the normal line, then use the double-angle identities.",
        "ta": "செங்கோட்டை எழுதி இருமடங்குக் கோணச் சூத்திரங்களைப் பயன்படுத்துக.",
        "math": [
          "(x-2\\cos3t)\\sin3t",
          "-(y-3\\sin2t)\\cos2t=0",
          "\\begin{aligned}x\\sin3t-y\\cos2t&=\\sin6t\\\\&\\quad-\\dfrac32\\sin4t\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.14": {
    "diagram": null,
    "figureRequired": true,
    "historical": {
      "session": "March 2024",
      "question": "41A",
      "marks": 5
    },
    "planEn": "The angle between two curves is the acute angle between their tangents at an intersection. First find their common point, then find the two slopes there and apply the tangent-angle formula.",
    "planTa": "இரு வளைவரைகளின் வெட்டுப்புள்ளியில் அவற்றின் தொடுகோடுகளுக்கிடையிலான குறுங்கோணமே வளைவரைகளுக்கிடையிலான கோணம். முதலில் வெட்டுப்புள்ளி, பின்னர் சாய்வுகள், இறுதியில் கோணச் சூத்திரம்.",
    "checkEn": "The slopes have opposite signs and product «-9». They are not perpendicular because the product is not «-1»; the acute angle has positive tangent «\\dfrac34».",
    "checkTa": "சாய்வுகள் எதிரெதிர்க் குறியுடையவை; பெருக்கல் பலன் «-9». இது «-1» அல்ல என்பதால் செங்குத்தல்ல. குறுங்கோணத்தின் டேன்ஜென்ட் «\\dfrac34».",
    "steps": [
      {
        "m": 1,
        "en": "Equate the curves and solve for the common x-coordinate.",
        "ta": "வளைவரைகளின் சமன்பாடுகளைச் சமப்படுத்தி பொது x ஆயத்தைக் காண்க.",
        "math": [
          "x^2=(x-3)^2",
          "6x=9\\implies x=\\dfrac32"
        ]
      },
      {
        "m": 1,
        "en": "Recover y and identify the intersection.",
        "ta": "y ஆயத்தைக் கண்டு வெட்டுப்புள்ளியை எழுதுக.",
        "math": [
          "y=\\left(\\dfrac32\\right)^2=\\dfrac94",
          "P=\\left(\\dfrac32,\\dfrac94\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate the first curve and evaluate its slope.",
        "ta": "முதல் வளைவரையை வகையிட்டு சாய்வைக் காண்க.",
        "math": [
          "m_1=2x\\big|_{x=3/2}=3"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate the second curve and evaluate its slope.",
        "ta": "இரண்டாம் வளைவரையை வகையிட்டு சாய்வைக் காண்க.",
        "math": [
          "m_2=2(x-3)\\big|_{x=3/2}=-3"
        ]
      },
      {
        "m": 1,
        "en": "Use the acute-angle formula and simplify.",
        "ta": "குறுங்கோணச் சூத்திரத்தைப் பயன்படுத்திச் சுருக்குக.",
        "math": [
          "\\tan\\theta=\\left|\\dfrac{m_1-m_2}{1+m_1m_2}\\right|",
          "=\\left|\\dfrac6{-8}\\right|=\\dfrac34",
          "\\theta=\\tan^{-1}\\left(\\dfrac34\\right)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.15": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "Find tangent directions at each of the two given points. At the origin one tangent is vertical, so use its geometric direction rather than attempting to substitute an undefined slope into the ordinary angle formula.",
    "planTa": "கொடுக்கப்பட்ட இரு புள்ளிகளிலும் தொடுகோட்டுத் திசைகளைக் காண்க. ஆதிப்புள்ளியில் ஒரு தொடுகோடு செங்குத்தானது; வரையறுக்கப்படாத சாய்வைக் கோணச் சூத்திரத்தில் பிரதியிடாமல் வடிவியல் திசையைப் பயன்படுத்துக.",
    "checkEn": "At the origin the axes are perpendicular. At «(1,1)» the two finite positive slopes are 2 and «\\dfrac12»; their product is 1, not «-1», so the second intersection is not orthogonal.",
    "checkTa": "ஆதிப்புள்ளியில் அச்சுகள் செங்குத்தானவை. «(1,1)»-இல் இரு முடிவுற்ற மிகைச் சாய்வுகள் 2 மற்றும் «\\dfrac12»; பெருக்கல் பலன் 1 என்பதால் இரண்டாம் வெட்டு செங்குத்தல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the two relations, using y as parameter for the second when needed.",
        "ta": "இரு தொடர்புகளையும் வகையிடுக; தேவையெனில் இரண்டாவதற்கு y-ஐத் துணையலகாகக் கொள்ளுக.",
        "math": [
          "y=x^2\\implies\\dfrac{dy}{dx}=2x",
          "x=y^2\\implies\\dfrac{dx}{dy}=2y"
        ]
      },
      {
        "m": 1,
        "en": "At the origin the first tangent is horizontal and the second vertical.",
        "ta": "ஆதிப்புள்ளியில் முதல் தொடுகோடு கிடைமட்டம்; இரண்டாவது செங்குத்து.",
        "math": [
          "y=0,\\qquad x=0",
          "\\theta_1=\\dfrac{\\pi}{2}"
        ]
      },
      {
        "m": 1,
        "en": "At (1,1), evaluate both finite slopes.",
        "ta": "(1,1)-இல் இரு முடிவுற்ற சாய்வுகளையும் காண்க.",
        "math": [
          "m_1=2(1)=2",
          "m_2=\\dfrac{1}{2(1)}=\\dfrac12"
        ]
      },
      {
        "m": 1,
        "en": "Apply the angle formula at the second point.",
        "ta": "இரண்டாம் புள்ளியில் கோணச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "\\tan\\theta_2=\\left|\\dfrac{2-1/2}{1+2(1/2)}\\right|",
          "=\\dfrac34"
        ]
      },
      {
        "m": 1,
        "en": "State the two angles with their respective points.",
        "ta": "இரு புள்ளிகளுக்குரிய கோணங்களை எழுதுக.",
        "math": [
          "\\theta_{(0,0)}=\\dfrac{\\pi}{2}",
          "\\theta_{(1,1)}=\\tan^{-1}\\left(\\dfrac34\\right)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.16": {
    "diagram": null,
    "planEn": "The intersections with the positive x-axis occur where sine is zero and x is positive. Differentiate sine to find the tangent slope at each crossing; the axis itself has slope zero.",
    "planTa": "சைன் மதிப்பு பூச்சியமாகவும் x மிகையாகவும் உள்ள இடங்களில் மிகை x அச்சை வெட்டுகிறது. ஒவ்வொரு வெட்டிலும் தொடுகோட்டுச் சாய்வைக் காண சைனை வகையிடுக; அச்சின் சாய்வு பூச்சியம்.",
    "checkEn": "The tangent slopes alternate between «+1» and «-1» at successive crossings, so the acute angle is the same at each one.",
    "checkTa": "அடுத்தடுத்த வெட்டுகளில் தொடுகோட்டுச் சாய்வு «+1», «-1» என மாறுகிறது; ஒவ்வொரு வெட்டிலும் குறுங்கோணம் ஒன்றே.",
    "steps": [
      {
        "m": 1,
        "en": "Find the intersections with the positive x-axis and their tangent slopes.",
        "ta": "மிகை x அச்சுடன் வெட்டும் புள்ளிகளையும் சாய்வுகளையும் காண்க.",
        "math": [
          "\\sin x=0\\implies x=n\\pi,\\ n=1,2,\\ldots",
          "m_1=\\cos(n\\pi)=(-1)^n"
        ]
      },
      {
        "m": 1,
        "en": "Use the slope of the x-axis to calculate the acute angle.",
        "ta": "x அச்சின் சாய்வைப் பயன்படுத்திக் குறுங்கோணத்தைக் காண்க.",
        "math": [
          "m_2=0",
          "\\tan\\theta=|(-1)^n|=1",
          "\\theta=\\dfrac{\\pi}{4}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.17": {
    "diagram": null,
    "planEn": "Assume the curves meet at a common point and the four coefficients are nonzero, as required by the target reciprocals. Subtract the equations and use the perpendicularity of their normals. This avoids dividing by a possibly zero coordinate.",
    "planTa": "இரு வளைவரைகளும் ஒரு பொதுப் புள்ளியில் சந்திப்பதாகவும், தலைகீழி உறுப்புகளுக்காக நான்கு கெழுக்களும் பூச்சியமற்றவை என்றும் கொள்க. சமன்பாடுகளைக் கழித்து செங்குத்து வெக்டர்களின் செங்குத்துத் தன்மையைப் பயன்படுத்துக. இதனால் பூச்சியமாக இருக்கக்கூடிய ஆயத்தால் வகுப்பது தவிர்க்கப்படுகிறது.",
    "checkEn": "The common point cannot be the origin. Thus its squared coordinates form a nonzero solution of two homogeneous equations, and the determinant condition follows without assuming either slope is finite.",
    "checkTa": "பொதுப் புள்ளி ஆதிப்புள்ளியாக முடியாது. ஆகவே அதன் வர்க்க ஆயங்கள் இரு ஒருபடித்தான சமன்பாடுகளின் பூச்சியமற்ற தீர்வாகும்; சாய்வுகள் முடிவுற்றவை என்று கருதாமலே அணிக்கோவை நிபந்தனை கிடைக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Write both equations at their common point and subtract them.",
        "ta": "பொதுப் புள்ளியில் இரு சமன்பாடுகளையும் எழுதிக் கழிக்க.",
        "math": [
          "ax_0^2+by_0^2=1",
          "cx_0^2+dy_0^2=1",
          "(a-c)x_0^2+(b-d)y_0^2=0"
        ]
      },
      {
        "m": 1,
        "en": "Find normals to the two implicit curves.",
        "ta": "இரு உட்படு வளைவரைகளின் செங்குத்து வெக்டர்களைக் காண்க.",
        "math": [
          "\\mathbf n_1=(2ax_0,2by_0)",
          "\\mathbf n_2=(2cx_0,2dy_0)"
        ]
      },
      {
        "m": 1,
        "en": "Orthogonal tangents imply orthogonal normals; take their dot product.",
        "ta": "செங்குத்துத் தொடுகோடுகளின் செங்குத்து வெக்டர்களும் செங்குத்தானவை; திசையிலிப் பெருக்கலைக் காண்க.",
        "math": [
          "\\mathbf n_1\\cdot\\mathbf n_2=0",
          "acx_0^2+bdy_0^2=0"
        ]
      },
      {
        "m": 1,
        "en": "Since the squared coordinates are not both zero, the determinant vanishes.",
        "ta": "வர்க்க ஆயங்கள் இரண்டும் பூச்சியமல்ல என்பதால் அணிக்கோவை பூச்சியம்.",
        "math": [
          "\\begin{vmatrix}a-c&b-d\\\\ac&bd\\end{vmatrix}=0",
          "(a-c)bd=(b-d)ac"
        ]
      },
      {
        "m": 1,
        "en": "Divide by the nonzero product abcd and rearrange.",
        "ta": "பூச்சியமற்ற abcd-ஆல் வகுத்து மாற்றியமைக்க.",
        "math": [
          "\\dfrac1c-\\dfrac1a=\\dfrac1d-\\dfrac1b",
          "\\boxed{\\dfrac1a-\\dfrac1b=\\dfrac1c-\\dfrac1d}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.18": {
    "diagram": null,
    "historical": {
      "session": "March 2023",
      "question": "44B",
      "marks": 5
    },
    "planEn": "Orthogonality requires the tangents to meet at «90^\\circ». Solve for the squared coordinates at any common point, differentiate both curves implicitly, and show that the product of the two slopes is «-1».",
    "planTa": "செங்குத்து வெட்டில் தொடுகோடுகளுக்கிடையிலான கோணம் «90^\\circ». பொதுப் புள்ளியின் வர்க்க ஆயங்களைத் தீர்த்து, இரு வளைவரைகளையும் உட்படு முறையில் வகையிட்டு சாய்வுகளின் பெருக்கல் பலன் «-1» எனக் காட்டுக.",
    "checkEn": "All four intersections have the same squared coordinates; neither y-coordinate is zero. Hence the slope product is defined and is «-1» at every intersection.",
    "checkTa": "நான்கு வெட்டுப்புள்ளிகளிலும் வர்க்க ஆயங்கள் ஒன்றே; y ஆயம் பூச்சியமல்ல. ஆகவே சாய்வுகளின் பெருக்கல் பலன் எல்லா வெட்டுகளிலும் «-1».",
    "steps": [
      {
        "m": 1,
        "en": "Subtract the equations at an arbitrary common point.",
        "ta": "ஏதேனும் ஒரு பொதுப் புள்ளியில் சமன்பாடுகளைக் கழிக்க.",
        "math": [
          "x_0^2+4y_0^2=8",
          "x_0^2-2y_0^2=4",
          "6y_0^2=4\\implies y_0^2=\\dfrac23"
        ]
      },
      {
        "m": 1,
        "en": "Substitute back to obtain the squared x-coordinate.",
        "ta": "மீண்டும் பிரதியிட்டு x ஆயத்தின் வர்க்கத்தைக் காண்க.",
        "math": [
          "x_0^2=4+2\\left(\\dfrac23\\right)=\\dfrac{16}{3}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate the ellipse and evaluate its slope at the intersection.",
        "ta": "நீள்வட்டத்தை வகையிட்டு வெட்டில் சாய்வைக் காண்க.",
        "math": [
          "2x+8y\\dfrac{dy}{dx}=0",
          "m_1=-\\dfrac{x_0}{4y_0}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate the hyperbola and evaluate its slope.",
        "ta": "அதிபரவளையத்தை வகையிட்டு சாய்வைக் காண்க.",
        "math": [
          "2x-4y\\dfrac{dy}{dx}=0",
          "m_2=\\dfrac{x_0}{2y_0}"
        ]
      },
      {
        "m": 1,
        "en": "Multiply and substitute the squared coordinates; conclude orthogonality.",
        "ta": "சாய்வுகளைப் பெருக்கி வர்க்க ஆயங்களைப் பிரதியிட்டுச் செங்குத்துத் தன்மையை நிறுவுக.",
        "math": [
          "m_1m_2=-\\dfrac{x_0^2}{8y_0^2}",
          "=-\\dfrac{16/3}{8(2/3)}=-1"
        ]
      }
    ]
  },
  "g12-ch7-example-7.19": {
    "diagram": null,
    "planEn": "Rolle's theorem guarantees a horizontal tangent inside the interval when continuity, differentiability and equal endpoint values hold. Differentiate the product and reject roots at the endpoints.",
    "planTa": "தொடர்ச்சி, வகையிடத்தக்க தன்மை, முனை மதிப்புகள் சமம் ஆகியவை நிறைவேறினால் உள் இடைவெளியில் கிடைமட்டத் தொடுகோடு இருப்பதை ரோலின் தேற்றம் உறுதி செய்கிறது. பெருக்கலை வகையிட்டு முனைத் தீர்வுகளை நீக்குக.",
    "checkEn": "The derivative is zero at 0, «\\dfrac12» and 1. Only «\\dfrac12» lies strictly between 0 and 1.",
    "checkTa": "வகைக்கெழு 0, «\\dfrac12», 1 ஆகியவற்றில் பூச்சியம். இவற்றில் «\\dfrac12» மட்டுமே 0, 1 இடையே உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "The polynomial is continuous on the closed interval and differentiable on the open interval. Check its equal endpoint values.",
        "ta": "பல்லுறுப்புக் கோவை மூடிய இடைவெளியில் தொடர்ச்சியானது; திறந்த இடைவெளியில் வகையிடத்தக்கது. முனை மதிப்புகள் சமம் எனச் சரிபார்க்க.",
        "math": [
          "f(0)=0=f(1)"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate using the product rule and factor.",
        "ta": "பெருக்கல் விதியால் வகையிட்டுக் காரணிப்படுத்துக.",
        "math": [
          "f'(x)=2x(1-x)^2-2x^2(1-x)",
          "=2x(1-x)(1-2x)"
        ]
      },
      {
        "m": 1,
        "en": "Solve the zero-derivative equation and select the interior root.",
        "ta": "வகைக்கெழு பூச்சியம் என்ற சமன்பாட்டைத் தீர்த்து உள் மூலத்தைத் தேர்க.",
        "math": [
          "f'(c)=0\\implies c=0,\\dfrac12,1",
          "c=\\dfrac12\\in(0,1)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.20": {
    "diagram": null,
    "planEn": "The only singularity of this rational function is at zero, outside the given interval. Verify equal endpoint values before applying Rolle's theorem.",
    "planTa": "இவ்விகிதமுறு சார்பு பூச்சியத்தில் மட்டும் வரையறுக்கப்படவில்லை; அது கொடுக்கப்பட்ட இடைவெளிக்கு வெளியே உள்ளது. ரோலின் தேற்றத்திற்கு முன் முனை மதிப்புகளைச் சரிபார்க்க.",
    "checkEn": "Both «+1» and «-1» solve the derivative equation, but «-1» is outside the specified interval.",
    "checkTa": "«+1», «-1» இரண்டும் வகைக்கெழுச் சமன்பாட்டின் தீர்வுகள்; ஆனால் «-1» கொடுக்கப்பட்ட இடைவெளிக்கு வெளியே உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "The function is continuous and differentiable on the required intervals because x is positive. Check the endpoints.",
        "ta": "x மிகை என்பதால் தேவையான இடைவெளிகளில் சார்பு தொடர்ச்சியும் வகையிடத்தக்க தன்மையும் கொண்டது. முனைகளைச் சரிபார்க்க.",
        "math": [
          "f\\left(\\dfrac12\\right)=\\dfrac12+2=\\dfrac52",
          "f(2)=2+\\dfrac12=\\dfrac52"
        ]
      },
      {
        "m": 1,
        "en": "Use Rolle's theorem and differentiate.",
        "ta": "ரோலின் தேற்றத்தைப் பயன்படுத்தி வகையிடுக.",
        "math": [
          "f'(c)=1-\\dfrac1{c^2}=0",
          "c^2=1"
        ]
      },
      {
        "m": 1,
        "en": "Choose the solution strictly within the open interval.",
        "ta": "திறந்த இடைவெளிக்குள் உள்ள தீர்வைத் தேர்ந்தெடுக்க.",
        "math": [
          "c=\\pm1",
          "c=1\\in\\left(\\dfrac12,2\\right)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.21": {
    "diagram": null,
    "planEn": "The logarithm is defined throughout the positive interval, so the smoothness conditions hold. Use logarithm properties to differentiate and then choose the root in the open interval.",
    "planTa": "மிகை இடைவெளி முழுவதும் மடக்கை வரையறுக்கப்படுகிறது; எனவே தொடர்ச்சியும் வகையிடத்தக்க தன்மையும் உள்ளன. மடக்கைப் பண்புகளால் வகையிட்டு திறந்த இடைவெளிக்குரிய மூலத்தைத் தேர்க.",
    "checkEn": "The positive square root lies strictly between 2 and 3, because «4<6<9». The negative square root is outside.",
    "checkTa": "«4<6<9» என்பதால் மிகை வர்க்கமூலம் 2, 3 இடையே உள்ளது. குறை வர்க்கமூலம் வெளியே உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Verify the endpoint values and the theorem conditions.",
        "ta": "முனை மதிப்புகளையும் தேற்ற நிபந்தனைகளையும் சரிபார்க்க.",
        "math": [
          "f(2)=\\log\\dfrac{10}{10}=0",
          "f(3)=\\log\\dfrac{15}{15}=0"
        ]
      },
      {
        "m": 1,
        "en": "Separate the logarithm and differentiate.",
        "ta": "மடக்கையைப் பிரித்து வகையிடுக.",
        "math": [
          "f(x)=\\log(x^2+6)-\\log(5x)",
          "f'(x)=\\dfrac{2x}{x^2+6}-\\dfrac1x",
          "=\\dfrac{x^2-6}{x(x^2+6)}"
        ]
      },
      {
        "m": 1,
        "en": "Solve the numerator equation for an interior point.",
        "ta": "தொகுதியைப் பூச்சியமாக்கி உள் புள்ளியைத் தீர்க்க.",
        "math": [
          "c^2-6=0\\implies c=\\pm\\sqrt6",
          "c=\\sqrt6\\in(2,3)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.22": {
    "diagram": null,
    "planEn": "Prove two separate claims: existence from the intermediate value theorem and uniqueness from Rolle's theorem. Do not attempt to solve the quartic explicitly.",
    "planTa": "இரு கூற்றுகளை நிறுவுக: இடைமதிப்புத் தேற்றத்தால் மூலம் இருப்பதையும் ரோலின் தேற்றத்தால் அது தனித்தது என்பதையும். நான்காம் படிச் சமன்பாட்டை நேரடியாகத் தீர்க்க வேண்டாம்.",
    "checkEn": "A continuous function with opposite endpoint signs has at least one zero. A strictly positive derivative on the open interval prevents two distinct zeros.",
    "checkTa": "முனைகளில் எதிரெதிர்க் குறியுடைய தொடர்ச்சிச் சார்பிற்கு குறைந்தது ஒரு பூச்சியம் உண்டு. திறந்த இடைவெளியில் மிகை வகைக்கெழு இரு வேறு பூச்சியங்கள் இருப்பதைத் தடுக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Define the polynomial; it is continuous on [0,1] and differentiable on (0,1).",
        "ta": "பல்லுறுப்புக் கோவையை வரையறுக்க; அது [0,1]-இல் தொடர்ச்சியும் (0,1)-இல் வகையிடத்தக்க தன்மையும் கொண்டது.",
        "math": [
          "f(x)=x^4+2x^3-2"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the endpoints and use the intermediate value theorem for existence.",
        "ta": "முனை மதிப்புகளைக் கண்டு மூலம் இருப்பதற்கு இடைமதிப்புத் தேற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "f(0)=-2<0,\\quad f(1)=1>0"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and note the sign throughout the open interval.",
        "ta": "வகையிட்டு திறந்த இடைவெளி முழுவதும் குறியைக் கவனிக்க.",
        "math": [
          "f'(x)=4x^3+6x^2",
          "=2x^2(2x+3)>0,\\quad 0<x<1"
        ]
      },
      {
        "m": 1,
        "en": "If two distinct roots existed, Rolle's theorem would produce a zero derivative between them.",
        "ta": "இரு வேறு மூலங்கள் இருந்தால் அவற்றுக்கிடையே வகைக்கெழு பூச்சியம் என ரோலின் தேற்றம் கூறும்.",
        "math": [
          "f(a)=f(b)=0,\\quad 0<a<b<1",
          "\\exists c\\in(a,b):f'(c)=0"
        ]
      },
      {
        "m": 1,
        "en": "This contradicts the positive derivative. Therefore exactly one real root exists in the interval.",
        "ta": "இது மிகை வகைக்கெழுக்கு முரண்படும். ஆகவே இடைவெளியில் ஒரே ஒரு மெய் மூலம் உள்ளது.",
        "math": []
      }
    ]
  },
  "g12-ch7-example-7.23": {
    "diagram": null,
    "planEn": "Recognize the second polynomial as the derivative of the first. Apply Rolle's theorem to the interval bounded by any two distinct real zeros of the first polynomial.",
    "planTa": "இரண்டாம் பல்லுறுப்புக் கோவை முதலாவதன் வகைக்கெழு என்பதை அறிக. முதல் கோவையின் இரு வேறு மெய் பூச்சியங்களை முனைகளாகக் கொண்டு ரோலின் தேற்றத்தைப் பயன்படுத்துக.",
    "checkEn": "The existence conclusion is for at least one derivative zero strictly between the two original zeros; it need not be their midpoint.",
    "checkTa": "இரு மூலப் பூச்சியங்களுக்கு இடையே குறைந்தது ஒரு வகைக்கெழுப் பூச்சியம் உண்டு. அது அவற்றின் நடுப்புள்ளியாக இருக்க வேண்டியதில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Let P be the first polynomial, and choose any two distinct real zeros.",
        "ta": "முதல் பல்லுறுப்புக் கோவை P என்க; ஏதேனும் இரு வேறு மெய் பூச்சியங்களைத் தேர்ந்தெடுக்க.",
        "math": [
          "P(x)=a_nx^n+\\cdots+a_1x+a_0",
          "\\alpha<\\beta,\\quad P(\\alpha)=P(\\beta)=0"
        ]
      },
      {
        "m": 1,
        "en": "As a polynomial, P satisfies the continuity and differentiability hypotheses. Apply Rolle's theorem.",
        "ta": "பல்லுறுப்புக் கோவை என்பதால் P தொடர்ச்சி மற்றும் வகையிடத்தக்க நிபந்தனைகளை நிறைவேற்றுகிறது. ரோலின் தேற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "\\exists c\\in(\\alpha,\\beta):P'(c)=0"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate the polynomial to identify the required zero.",
        "ta": "பல்லுறுப்புக் கோவையை வகையிட்டு தேவையான பூச்சியமாக்கியை அடையாளம் காண்க.",
        "math": [
          "\\begin{aligned}P'(x)&=na_nx^{n-1}\\\\&\\quad+(n-1)a_{n-1}x^{n-2}\\\\&\\quad+\\cdots+a_1\\end{aligned}",
          "P'(c)=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.24": {
    "diagram": null,
    "planEn": "The given cubic equals one-half of the derivative of the quartic. Because the quartic has equal zero endpoint values, Rolle's theorem supplies a zero of its derivative between 2 and 7.",
    "planTa": "கொடுக்கப்பட்ட முப்படிக் கோவை நான்காம் படிக் கோவையின் வகைக்கெழுவின் பாதி. முனை மதிப்புகள் பூச்சியமாக சமம் என்பதால் 2, 7 இடையே வகைக்கெழுப் பூச்சியம் இருப்பதை ரோலின் தேற்றம் உறுதிப்படுத்துகிறது.",
    "checkEn": "As an independent existence check, the cubic has values «-30» and 180 at 2 and 7. Its continuity also guarantees a zero between them.",
    "checkTa": "தனி சரிபார்ப்பு: முப்படிக் கோவையின் மதிப்புகள் 2-இல் «-30», 7-இல் 180. அதன் தொடர்ச்சியாலும் இடையில் ஒரு பூச்சியம் உறுதி செய்யப்படுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Define P and note its given endpoint zeros. Polynomial smoothness satisfies Rolle's conditions.",
        "ta": "P-ஐ வரையறுத்துக் கொடுக்கப்பட்ட முனைப் பூச்சியங்களைக் கவனிக்க. பல்லுறுப்புக் கோவை ரோலின் நிபந்தனைகளை நிறைவேற்றுகிறது.",
        "math": [
          "P(x)=x^4-6x^3-11x^2+24x+28",
          "P(2)=P(7)=0"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and factor out 2.",
        "ta": "வகையிட்டு 2-ஐப் பொதுக்காரணியாக வெளியே எடுக்க.",
        "math": [
          "P'(x)=4x^3-18x^2-22x+24",
          "=2(2x^3-9x^2-11x+12)"
        ]
      },
      {
        "m": 1,
        "en": "Apply Rolle's theorem and divide by 2 to obtain the required cubic zero.",
        "ta": "ரோலின் தேற்றத்தைப் பயன்படுத்தி 2-ஆல் வகுத்து தேவையான முப்படிப் பூச்சியத்தைப் பெறுக.",
        "math": [
          "\\exists c\\in(2,7):P'(c)=0",
          "2c^3-9c^2-11c+12=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.25": {
    "diagram": null,
    "planEn": "The mean value theorem makes the tangent slope equal the average slope between the endpoints. Since the function is a polynomial, continuity and differentiability are automatic.",
    "planTa": "சராசரி மதிப்புத் தேற்றப்படி தொடுகோட்டின் சாய்வு இரு முனைகளுக்கிடையிலான சராசரி சாய்விற்குச் சமம். பல்லுறுப்புக் கோவை என்பதால் தொடர்ச்சியும் வகையிடத்தக்க தன்மையும் உள்ளன.",
    "checkEn": "Substitution gives «f'\\!\\left(\\dfrac32\\right)=-2», the same as the secant slope. The selected point is strictly inside «(1,2)».",
    "checkTa": "பிரதியிட «f'\\!\\left(\\dfrac32\\right)=-2» கிடைக்கிறது; இது வெட்டுக்கோட்டின் சாய்விற்குச் சமம். புள்ளி «(1,2)» உள்ளே உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Verify the conditions and evaluate the endpoints.",
        "ta": "நிபந்தனைகளைச் சரிபார்த்து முனை மதிப்புகளைக் காண்க.",
        "math": [
          "f(1)=1-1=0",
          "f(2)=2-4=-2"
        ]
      },
      {
        "m": 1,
        "en": "Compute the mean slope and differentiate the function.",
        "ta": "சராசரி சாய்வைக் கணக்கிட்டுச் சார்பை வகையிடுக.",
        "math": [
          "\\dfrac{f(2)-f(1)}{2-1}=-2",
          "f'(x)=1-2x"
        ]
      },
      {
        "m": 1,
        "en": "Equate the derivative to the mean slope and solve.",
        "ta": "வகைக்கெழுவை சராசரி சாய்விற்குச் சமப்படுத்தித் தீர்க்க.",
        "math": [
          "1-2c=-2",
          "c=\\dfrac32\\in(1,2)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.26": {
    "diagram": null,
    "planEn": "Model the distance travelled as a continuous function of time, differentiable during the journey. The mean value theorem guarantees an instant at which the instantaneous speed equals the average speed.",
    "planTa": "பயணத் தொலைவு நேரத்தின் தொடர்ச்சிச் சார்பாகவும் பயணத்தின் உள் நேரங்களில் வகையிடத்தக்கதாகவும் கொள்க. சராசரி மதிப்புத் தேற்றப்படி கணப்பொழுது வேகம் சராசரி வேகத்திற்குச் சமமாகும் ஒரு கணம் உண்டு.",
    "checkEn": "Even without knowing the truck's entire speed history, a differentiable journey with this total distance and time must include a speed above «80\\ \\text{km/h}».",
    "checkTa": "முழு வேக வரலாறு தெரியாவிட்டாலும், இத்தொலைவு மற்றும் நேரத்தைக் கொண்ட வகையிடத்தக்க பயணத்தில் மணிக்கு 80 கி.மீ.க்கு மேல் ஒரு வேகம் கட்டாயம் உண்டு.",
    "steps": [
      {
        "m": 1,
        "en": "Let s(t) be distance in kilometres after t hours; specify its endpoint values.",
        "ta": "t மணி நேரத்தில் கடந்த தொலைவு s(t) கி.மீ. என்க; முனை மதிப்புகளை எழுதுக.",
        "math": [
          "s(0)=0,\\quad s(2)=164"
        ]
      },
      {
        "m": 1,
        "en": "Apply the mean value theorem to find an instantaneous speed.",
        "ta": "கணப்பொழுது வேகத்தைக் காண சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "\\exists c\\in(0,2):s'(c)=\\dfrac{s(2)-s(0)}{2-0}",
          "s'(c)=82\\ \\text{km/h}"
        ]
      },
      {
        "m": 1,
        "en": "Compare the result with the stated limit and justify the notice.",
        "ta": "முடிவைக் கொடுக்கப்பட்ட வேக வரம்புடன் ஒப்பிட்டு அறிவிப்பை நியாயப்படுத்துக.",
        "math": [
          "82>80"
        ]
      }
    ]
  },
  "g12-ch7-example-7.27": {
    "diagram": null,
    "planEn": "The upper bound on the derivative limits the growth of the function between 2 and 7. Apply the mean value theorem to obtain an upper bound and then show that some function actually attains it.",
    "planTa": "வகைக்கெழுவின் மேல்வரம்பு 2 முதல் 7 வரை சார்பின் வளர்ச்சியைக் கட்டுப்படுத்துகிறது. சராசரி மதிப்புத் தேற்றத்தால் மேல்வரம்பைப் பெற்று, ஒரு சார்பு அதை அடைவதை நிறுவுக.",
    "checkEn": "The linear function «f(x)=29x-41» obeys «f(2)=17» and «f'(x)=29» everywhere, and achieves the bound at 7.",
    "checkTa": "«f(x)=29x-41» என்ற நேரியல் சார்பு «f(2)=17», «f'(x)=29» ஆகியவற்றை நிறைவு செய்து 7-இல் மேல்வரம்பை அடைகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the mean value theorem on [2,7]. Differentiability gives the required continuity.",
        "ta": "[2,7]-இல் சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக; வகையிடத்தக்க தன்மையால் தொடர்ச்சியும் உள்ளது.",
        "math": [
          "\\exists c\\in(2,7):\\dfrac{f(7)-f(2)}5=f'(c)"
        ]
      },
      {
        "m": 1,
        "en": "Use the derivative bound and the known value at 2.",
        "ta": "வகைக்கெழு மேல்வரம்பையும் 2-இல் தெரிந்த மதிப்பையும் பயன்படுத்துக.",
        "math": [
          "\\dfrac{f(7)-17}{5}\\le29",
          "f(7)\\le17+145=162"
        ]
      },
      {
        "m": 1,
        "en": "Demonstrate that equality is possible, establishing the maximum.",
        "ta": "சமன் நிலை சாத்தியம் எனக் காட்டி பெரும மதிப்பை நிறுவுக.",
        "math": [
          "f(x)=29x-41",
          "f(7)=203-41=162"
        ]
      }
    ]
  },
  "g12-ch7-example-7.28": {
    "diagram": null,
    "planEn": "If the two arguments are equal the result is immediate. Otherwise order them and apply the mean value theorem to sine on the interval between them. The absolute value of cosine is at most one.",
    "planTa": "இரு கோணங்களும் சமமெனில் முடிவு உடனே கிடைக்கும். இல்லாவிட்டால் அவற்றை வரிசைப்படுத்தி இடைப்பட்ட இடைவெளியில் சைன் சார்பிற்கு சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக. கொசைனின் தனிமதிப்பு அதிகபட்சம் ஒன்று.",
    "checkEn": "The final inequality is symmetric in the two arguments, so reversing their order does not affect it. Equality is automatic when the arguments coincide.",
    "checkTa": "இறுதிச் சமனிலி இரு கோணங்களிலும் சமச்சீரானது. அவற்றின் வரிசையை மாற்றினாலும் முடிவு மாறாது. அவை சமமெனில் சமன் நிலை உடனே கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "If the arguments are equal, both sides are zero; otherwise assume the first is smaller.",
        "ta": "கோணங்கள் சமமெனில் இரு பக்கங்களும் பூச்சியம்; இல்லாவிட்டால் முதல் கோணம் சிறியது என்க.",
        "math": [
          "\\alpha=\\beta\\implies 0\\le0",
          "\\alpha<\\beta"
        ]
      },
      {
        "m": 1,
        "en": "Sine is continuous and differentiable. Apply the mean value theorem.",
        "ta": "சைன் தொடர்ச்சியும் வகையிடத்தக்க தன்மையும் கொண்டது. சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "\\exists c\\in(\\alpha,\\beta):",
          "\\dfrac{\\sin\\beta-\\sin\\alpha}{\\beta-\\alpha}=\\cos c"
        ]
      },
      {
        "m": 1,
        "en": "Take absolute values and use the cosine bound.",
        "ta": "தனிமதிப்புகளை எடுத்து கொசைனின் வரம்பைப் பயன்படுத்துக.",
        "math": [
          "|\\sin\\beta-\\sin\\alpha|",
          "=|\\cos c|\\,|\\beta-\\alpha|",
          "\\le|\\beta-\\alpha|"
        ]
      }
    ]
  },
  "g12-ch7-example-7.29": {
    "diagram": null,
    "planEn": "Treat the measured temperature as continuous throughout the 22 seconds and differentiable between the endpoints. By the mean value theorem, some instantaneous heating rate equals the average heating rate.",
    "planTa": "22 வினாடிகளிலும் அளவிடப்பட்ட வெப்பநிலை தொடர்ச்சியாகவும் உள் இடைவெளியில் வகையிடத்தக்கதாகவும் கொள்க. சராசரி மதிப்புத் தேற்றத்தால் ஒரு கணத்தின் வெப்ப உயர்வு வீதம் சராசரி வீதத்திற்குச் சமம்.",
    "checkEn": "The total increase is 110 degrees over 22 seconds, yielding 5 degrees per second. The theorem guarantees existence of a time, not its exact value.",
    "checkTa": "22 வினாடிகளில் மொத்த உயர்வு 110 பாகை; எனவே வினாடிக்கு 5 பாகை. தேற்றம் ஒரு நேரம் இருப்பதை உறுதி செய்கிறது; அதன் துல்லிய மதிப்பை அல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Let T(t) be the temperature and write the initial and final values.",
        "ta": "வெப்பநிலை T(t) என்க; தொடக்க மற்றும் இறுதி மதிப்புகளை எழுதுக.",
        "math": [
          "T(0)=-10^\\circ\\text{C}",
          "T(22)=100^\\circ\\text{C}"
        ]
      },
      {
        "m": 1,
        "en": "Apply the mean value theorem on the time interval.",
        "ta": "நேர இடைவெளியில் சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "\\exists c\\in(0,22):",
          "T'(c)=\\dfrac{T(22)-T(0)}{22}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate and conclude the required instantaneous rate occurs.",
        "ta": "மதிப்பிட்டு தேவையான கணப்பொழுது வீதம் நிகழ்வதை நிறுவுக.",
        "math": [
          "T'(c)=\\dfrac{100-(-10)}{22}",
          "=5^\\circ\\text{C/s}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.30": {
    "diagram": null,
    "planEn": "Maclaurin coefficients are the derivatives at zero divided by their corresponding factorials. The constant term vanishes, so calculate through the fourth derivative.",
    "planTa": "மெக்லாரின் தொடரின் கெழுக்கள் பூச்சியத்திலுள்ள வகைக்கெழுக்களை உரிய காரணியல்களால் வகுத்துக் கிடைப்பவை. மாறிலி உறுப்பு பூச்சியம்; ஆகவே நான்காம் வகைக்கெழு வரை காண்க.",
    "checkEn": "The coefficients alternate in sign. The series converges for «-1<x\\le1», including the alternating harmonic series at «x=1»; the left endpoint is excluded.",
    "checkTa": "கெழுக்களின் குறிகள் மாறிமாறி வருகின்றன. தொடர் «-1<x\\le1»-இல் ஒருங்குகிறது; «x=1»-இல் மாறுகுறித் தொடர் கிடைக்கும். இடது முனை சேர்க்கப்படவில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Write the Maclaurin formula.",
        "ta": "மெக்லாரின் தொடர் சூத்திரத்தை எழுதுக.",
        "math": [
          "f(x)=\\sum_{n=0}^{\\infty}\\dfrac{f^{(n)}(0)}{n!}x^n"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the function and its first two derivatives at zero.",
        "ta": "சார்பையும் முதல் இரு வகைக்கெழுக்களையும் பூச்சியத்தில் மதிப்பிடுக.",
        "math": [
          "f(0)=0",
          "f'(x)=\\dfrac1{1+x}\\implies f'(0)=1",
          "f''(x)=-\\dfrac1{(1+x)^2}",
          "f''(0)=-1"
        ]
      },
      {
        "m": 1,
        "en": "Find the third and fourth derivatives and their values.",
        "ta": "மூன்றாம், நான்காம் வகைக்கெழுக்களையும் அவற்றின் மதிப்புகளையும் காண்க.",
        "math": [
          "f'''(x)=\\dfrac2{(1+x)^3}",
          "f^{(4)}(x)=-\\dfrac6{(1+x)^4}",
          "f'''(0)=2,\\quad f^{(4)}(0)=-6"
        ]
      },
      {
        "m": 1,
        "en": "Substitute into the series and simplify the factorial coefficients.",
        "ta": "தொடரில் பிரதியிட்டுக் காரணியல் கெழுக்களைச் சுருக்குக.",
        "math": [
          "x-\\dfrac{x^2}{2!}+\\dfrac{2x^3}{3!}-\\dfrac{6x^4}{4!}"
        ]
      },
      {
        "m": 1,
        "en": "State the four nonzero terms and the valid interval.",
        "ta": "நான்கு பூச்சியமற்ற உறுப்புகளையும் பொருந்தும் இடைவெளியையும் எழுதுக.",
        "math": [
          "\\begin{gathered}\\log(1+x)=x-\\dfrac{x^2}{2}\\\\+\\dfrac{x^3}{3}-\\dfrac{x^4}{4}+\\cdots\\end{gathered}",
          "-1<x\\le1"
        ]
      }
    ]
  },
  "g12-ch7-example-7.31": {
    "diagram": null,
    "planEn": "Tangent is an odd function, so only odd powers appear. Use its derivative identity to determine the coefficients of x, x cubed and x to the fifth power without a long chain of derivatives.",
    "planTa": "டேன் சார்பு ஒற்றைச் சார்பு; ஒற்றை அடுக்குகள் மட்டுமே வரும். அதன் வகைக்கெழு முற்றொருமையைப் பயன்படுத்தி முதல், மூன்றாம், ஐந்தாம் அடுக்குக் கெழுக்களைக் காண்க.",
    "checkEn": "The coefficients imply «f'(0)=1», «f'''(0)=2» and «f^{(5)}(0)=16», agreeing with the textbook derivative method. The nearest poles bound the interval of convergence.",
    "checkTa": "கெழுக்களிலிருந்து முதல் வகைக்கெழு 1, மூன்றாவது 2, ஐந்தாவது 16 எனக் கிடைக்கிறது; நூலின் வகையிடல் முறையுடன் பொருந்துகிறது. அருகிலுள்ள வரையறுக்கப்படாத புள்ளிகள் ஒருங்கும் இடைவெளியை நிர்ணயிக்கின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Let T be tangent and use oddness and the derivative at zero.",
        "ta": "T என்பது டேன் என்க; ஒற்றைச் சார்புத் தன்மையையும் பூச்சியத்திலுள்ள வகைக்கெழுவையும் பயன்படுத்துக.",
        "math": [
          "T=\\tan x,\\quad T'(0)=1",
          "T=x+Ax^3+Bx^5+\\cdots"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate the proposed series.",
        "ta": "தொடரை வகையிடுக.",
        "math": [
          "T'=1+3Ax^2+5Bx^4+\\cdots"
        ]
      },
      {
        "m": 1,
        "en": "Use the identity for the derivative and square the series through x to the fourth power.",
        "ta": "வகைக்கெழு முற்றொருமையையும் நான்காம் அடுக்கு வரையிலான வர்க்கத்தையும் பயன்படுத்துக.",
        "math": [
          "T'=1+T^2",
          "1+T^2=1+x^2+2Ax^4+\\cdots"
        ]
      },
      {
        "m": 1,
        "en": "Compare coefficients of equal powers to solve for A and B.",
        "ta": "ஒரே அடுக்குகளின் கெழுக்களை ஒப்பிட்டு A, B காண்க.",
        "math": [
          "3A=1\\implies A=\\dfrac13",
          "5B=2A\\implies B=\\dfrac2{15}"
        ]
      },
      {
        "m": 1,
        "en": "Write the Maclaurin expansion to fifth order.",
        "ta": "ஐந்தாம் அடுக்கு வரையிலான மெக்லாரின் விரிவை எழுதுக.",
        "math": [
          "\\tan x=x+\\dfrac{x^3}{3}+\\dfrac{2x^5}{15}+\\cdots",
          "-\\dfrac\\pi2<x<\\dfrac\\pi2"
        ]
      }
    ]
  },
  "g12-ch7-example-7.32": {
    "diagram": null,
    "planEn": "Taylor series about «x=2» uses powers of «x-2», rather than powers of x. The first three terms are the function, first derivative and half the second derivative at 2.",
    "planTa": "«x=2»-ஐ மையமாகக் கொண்ட டெய்லர் தொடரில் x-ன் அடுக்குகளுக்கு பதில் «x-2»-ன் அடுக்குகள் வரும். முதல் மூன்று உறுப்புகள் சார்பு மதிப்பு, முதல் வகைக்கெழு, இரண்டாம் வகைக்கெழுவின் பாதி.",
    "checkEn": "The result agrees with the geometric series of «\\frac12(1+(x-2)/2)^{-1}» and converges for «|x-2|<2».",
    "checkTa": "«\\frac12(1+(x-2)/2)^{-1}» என்ற பெருக்குத் தொடருடன் விடை பொருந்துகிறது. «|x-2|<2»-இல் ஒருங்குகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Write the Taylor formula centred at 2.",
        "ta": "2-ஐ மையமாகக் கொண்ட டெய்லர் தொடர் சூத்திரத்தை எழுதுக.",
        "math": [
          "\\begin{gathered}f(2)+f'(2)(x-2)\\\\+\\dfrac{f''(2)}{2!}(x-2)^2+\\cdots\\end{gathered}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and evaluate the first three coefficients.",
        "ta": "வகையிட்டு முதல் மூன்று கெழுக்களை மதிப்பிடுக.",
        "math": [
          "f(2)=\\dfrac12",
          "f'(x)=-x^{-2}\\implies f'(2)=-\\dfrac14",
          "f''(x)=2x^{-3}\\implies f''(2)=\\dfrac14"
        ]
      },
      {
        "m": 1,
        "en": "Substitute and simplify the first three terms.",
        "ta": "பிரதியிட்டு முதல் மூன்று உறுப்புகளைச் சுருக்குக.",
        "math": [
          "\\dfrac1x=\\dfrac12-\\dfrac{x-2}{4}+\\dfrac{(x-2)^2}{8}-\\cdots"
        ]
      }
    ]
  },
  "g12-ch7-example-7.33": {
    "diagram": null,
    "historical": {
      "session": "March 2024",
      "question": "29",
      "marks": 2
    },
    "planEn": "Substitution at 1 gives zero divided by zero, so L’Hôpital’s rule is applicable to these differentiable polynomials. Differentiate numerator and denominator separately, not as a quotient.",
    "planTa": "1-ஐப் பிரதியிட பூச்சியம் வகு பூச்சியம் கிடைக்கிறது; வகையிடத்தக்க பல்லுறுப்புகளுக்கு லோபிதாலின் விதி பொருந்தும். தொகுதி, பகுதியைத் தனித்தனியாக வகையிடுக.",
    "checkEn": "Factoring cancels the common factor «x-1» for «x\\ne1», leaving «\\dfrac{x-2}{x-3}», whose limit is also «\\dfrac12».",
    "checkTa": "«x\\ne1» எனில் பொதுக்காரணி «x-1»-ஐ நீக்க «\\dfrac{x-2}{x-3}» கிடைக்கிறது. இதன் எல்லையும் «\\dfrac12».",
    "steps": [
      {
        "m": 1,
        "en": "Check the indeterminate form and differentiate the two polynomials.",
        "ta": "தேறப்பெறா வடிவத்தைச் சரிபார்த்து இரு பல்லுறுப்புகளையும் வகையிடுக.",
        "math": [
          "\\dfrac{1-3+2}{1-4+3}\\leadsto\\dfrac00",
          "L=\\lim_{x\\to1}\\dfrac{2x-3}{2x-4}"
        ]
      },
      {
        "m": 1,
        "en": "The new denominator is nonzero at 1; substitute.",
        "ta": "புதிய பகுதி 1-இல் பூச்சியமல்ல; பிரதியிடுக.",
        "math": [
          "L=\\dfrac{-1}{-2}=\\dfrac12"
        ]
      }
    ]
  },
  "g12-ch7-example-7.34": {
    "diagram": null,
    "planEn": "The expression is the difference quotient of the power function at a. Treat a and n as constants. The textbook polynomial interpretation assumes a positive integer exponent; the same result applies whenever the power is differentiable near a.",
    "planTa": "இது அடுக்குச் சார்பின் a-இலுள்ள மாற்ற விகிதம். a, n மாறிலிகள். நூலின் பல்லுறுப்பு விளக்கத்தில் n மிகை முழு எண்; a அருகே அடுக்குச் சார்பு வகையிடத்தக்கபோதும் முடிவு பொருந்தும்.",
    "checkEn": "For example «n=2» gives «x+a» after factoring and hence 2a, agreeing with the formula. For «n=1» the limit is 1, including «a=0».",
    "checkTa": "«n=2» எனில் காரணிப்படுத்த «x+a» கிடைக்கிறது; எல்லை 2a. «n=1» எனில் «a=0» உட்பட எல்லை 1.",
    "steps": [
      {
        "m": 1,
        "en": "As x approaches a the numerator and denominator both approach zero.",
        "ta": "x, a-ஐ நெருங்கும்போது தொகுதியும் பகுதியும் பூச்சியத்தை நெருங்குகின்றன.",
        "math": [
          "\\lim_{x\\to a}(x^n-a^n)=0",
          "\\lim_{x\\to a}(x-a)=0"
        ]
      },
      {
        "m": 1,
        "en": "Apply L’Hôpital’s rule with respect to x and evaluate.",
        "ta": "x-ஐப் பொறுத்து லோபிதாலின் விதியைப் பயன்படுத்தி மதிப்பிடுக.",
        "math": [
          "\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}",
          "=\\lim_{x\\to a}nx^{n-1}=na^{n-1}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.35": {
    "diagram": null,
    "planEn": "The sine numerator and x denominator both tend to zero. The chain rule contributes the constant m when differentiating sine of mx.",
    "planTa": "சைன் தொகுதியும் x பகுதியும் பூச்சியத்தை நெருங்குகின்றன. mx-ன் சைனை வகையிடச் சங்கிலி விதியால் m மாறிலி கிடைக்கும்.",
    "checkEn": "The result also follows from the standard sine limit in radians. It includes «m=0», for which the expression is zero away from the origin.",
    "checkTa": "ரேடியன் அளவில் சைனின் அடிப்படை எல்லையாலும் முடிவு கிடைக்கிறது. «m=0» எனிலும் ஆதிப்புள்ளியைத் தவிர விகிதம் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Recognize the zero-over-zero form and apply L’Hôpital’s rule.",
        "ta": "பூச்சியம் வகு பூச்சியம் வடிவத்தைக் கண்டு லோபிதாலின் விதியைப் பயன்படுத்துக.",
        "math": [
          "L=\\lim_{x\\to0}\\dfrac{\\sin(mx)}{x}",
          "=\\lim_{x\\to0}m\\cos(mx)"
        ]
      },
      {
        "m": 1,
        "en": "Use the value of cosine at zero.",
        "ta": "பூச்சியத்திலுள்ள கொசைன் மதிப்பைப் பயன்படுத்துக.",
        "math": [
          "L=m\\cos0=m"
        ]
      }
    ]
  },
  "g12-ch7-example-7.36": {
    "diagram": null,
    "planEn": "After one application of L’Hôpital’s rule, the new numerator tends to 1 and the denominator tends to zero. Evaluate the two one-sided limits separately; the rule cannot be applied again.",
    "planTa": "லோபிதாலின் விதியை ஒருமுறை பயன்படுத்தியபின் புதிய தொகுதி 1-ஐயும் பகுதி பூச்சியத்தையும் நெருங்கும். இரு ஒருபக்க எல்லைகளையும் தனித்தனியாகக் காண்க; விதியை மீண்டும் பயன்படுத்த முடியாது.",
    "checkEn": "The original expression has the sign of «\\sin x» near zero, since «x^2» is positive. The opposite infinities confirm that the two-sided limit does not exist.",
    "checkTa": "பூச்சியத்திற்கு அருகில் «x^2» மிகை என்பதால் விகிதத்தின் குறி «\\sin x»-ன் குறியே. எதிரெதிர் முடிவிலிகள் இருபக்க எல்லை இல்லை என்பதை உறுதி செய்கின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the rule once on each side where x is nonzero.",
        "ta": "x பூச்சியமற்ற ஒவ்வொரு பக்கத்திலும் விதியை ஒருமுறை பயன்படுத்துக.",
        "math": [
          "\\dfrac{(\\sin x)'}{(x^2)'}=\\dfrac{\\cos x}{2x}"
        ]
      },
      {
        "m": 1,
        "en": "Compute the right-hand limit.",
        "ta": "வலப்பக்க எல்லையைக் காண்க.",
        "math": [
          "\\lim_{x\\to0^+}\\dfrac{\\sin x}{x^2}",
          "=\\lim_{x\\to0^+}\\dfrac{\\cos x}{2x}=+\\infty"
        ]
      },
      {
        "m": 1,
        "en": "Compute the left-hand limit and compare.",
        "ta": "இடப்பக்க எல்லையைக் கண்டு ஒப்பிடுக.",
        "math": [
          "\\lim_{x\\to0^-}\\dfrac{\\sin x}{x^2}",
          "=\\lim_{x\\to0^-}\\dfrac{\\cos x}{2x}=-\\infty"
        ]
      }
    ]
  },
  "g12-ch7-example-7.37": {
    "diagram": null,
    "historical": {
      "session": "March 2026",
      "question": "35",
      "marks": 3
    },
    "planEn": "The given limit equals 1. The denominator must be defined near zero, so n is nonzero. Apply the rule twice to the successive zero-over-zero forms and solve the resulting algebraic equation.",
    "planTa": "கொடுக்கப்பட்ட எல்லை 1. பகுதி பூச்சியத்திற்கு அருகில் வரையறுக்கப்பட n பூச்சியமற்றது. அடுத்தடுத்த பூச்சியம் வகு பூச்சியம் வடிவங்களுக்கு விதியை இருமுறை பயன்படுத்தி சமன்பாட்டைத் தீர்க்க.",
    "checkEn": "When «m=n» or «m=-n», cosine is even, so numerator and denominator are identical wherever defined.",
    "checkTa": "«m=n» அல்லது «m=-n» எனில் கொசைன் இரட்டைச் சார்பு என்பதால் வரையறுக்கப்பட்ட இடங்களில் தொகுதியும் பகுதியும் சமம்.",
    "steps": [
      {
        "m": 1,
        "en": "Apply L’Hôpital’s rule to the original indeterminate form.",
        "ta": "முதல் தேறப்பெறா வடிவத்திற்கு லோபிதாலின் விதியைப் பயன்படுத்துக.",
        "math": [
          "L=\\lim_{\\theta\\to0}\\dfrac{m\\sin(m\\theta)}{n\\sin(n\\theta)}"
        ]
      },
      {
        "m": 1,
        "en": "The new quotient again has zero-over-zero form; differentiate separately once more.",
        "ta": "புதிய விகிதமும் பூச்சியம் வகு பூச்சியம் வடிவம்; மீண்டும் தனித்தனியாக வகையிடுக.",
        "math": [
          "L=\\lim_{\\theta\\to0}\\dfrac{m^2\\cos(m\\theta)}{n^2\\cos(n\\theta)}",
          "=\\dfrac{m^2}{n^2}"
        ]
      },
      {
        "m": 1,
        "en": "Use the given limit and solve, since n is nonzero.",
        "ta": "கொடுக்கப்பட்ட எல்லையையும் n பூச்சியமற்றதையும் பயன்படுத்தித் தீர்க்க.",
        "math": [
          "\\dfrac{m^2}{n^2}=1",
          "m^2=n^2\\implies m=\\pm n"
        ]
      }
    ]
  },
  "g12-ch7-example-7.38": {
    "diagram": null,
    "planEn": "Approach 1 from below so the logarithm is defined. Both logarithm and cotangent tend to negative infinity. After differentiating, simplify the cosecant before checking the next indeterminate form.",
    "planTa": "மடக்கை வரையறுக்கப்பட 1-ஐ இடப்புறத்திலிருந்து நெருங்குக. மடக்கையும் கோடேன்ஜென்டும் எதிர்ம முடிவிலியை நெருங்குகின்றன. வகையிட்டபின் கோசீகன்டைச் சுருக்கி அடுத்த தேறப்பெறா வடிவத்தைச் சோதிக்க.",
    "checkEn": "The simplified expression is nonnegative near 1 from the left and tends to zero. Cotangent's magnitude increases more quickly than the logarithm's.",
    "checkTa": "இடப்புறத்திலிருந்து 1 அருகில் சுருக்கிய கோவை குறையற்றது; பூச்சியத்தை நெருங்கும். கோடேன்ஜென்டின் தனிமதிப்பு மடக்கையைவிட வேகமாக அதிகரிக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Identify the infinity-over-infinity form and differentiate both functions.",
        "ta": "முடிவிலி வகு முடிவிலி வடிவத்தைக் கண்டு இரு சார்புகளையும் வகையிடுக.",
        "math": [
          "L=\\lim_{x\\to1^-}\\dfrac{-1/(1-x)}{-\\pi\\csc^2(\\pi x)}"
        ]
      },
      {
        "m": 1,
        "en": "Simplify and check that the new quotient tends to zero over zero.",
        "ta": "சுருக்கிப் புதிய விகிதம் பூச்சியம் வகு பூச்சியம் வடிவம் எனச் சோதிக்க.",
        "math": [
          "L=\\lim_{x\\to1^-}\\dfrac{\\sin^2(\\pi x)}{\\pi(1-x)}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate once again and substitute the limiting angle.",
        "ta": "மீண்டும் வகையிட்டு எல்லைக் கோணத்தைப் பிரதியிடுக.",
        "math": [
          "L=\\lim_{x\\to1^-}-2\\sin(\\pi x)\\cos(\\pi x)",
          "=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.39": {
    "diagram": null,
    "planEn": "Two divergent terms are being subtracted; their difference is indeterminate. Combine them into a single fraction first, then apply L’Hôpital’s rule as long as its hypotheses hold.",
    "planTa": "இரு முடிவிலி உறுப்புகள் கழிக்கப்படுகின்றன; அவற்றின் வித்தியாசம் தேறப்பெறாதது. முதலில் ஒரே பின்னமாக மாற்றி நிபந்தனைகள் நிறைவேறும் வரை லோபிதாலின் விதியைப் பயன்படுத்துக.",
    "checkEn": "The exponential expansion gives numerator approximately «\\dfrac{x^2}{2}» and denominator approximately «x^2»; their ratio approaches «\\dfrac12».",
    "checkTa": "அடுக்குக்குறி விரிவின்படி தொகுதி சுமார் «\\dfrac{x^2}{2}», பகுதி சுமார் «x^2». விகிதம் «\\dfrac12»-ஐ நெருங்குகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Combine the two terms using a common denominator.",
        "ta": "பொதுப் பகுதியைப் பயன்படுத்தி இரு உறுப்புகளையும் ஒன்றாக்குக.",
        "math": [
          "L=\\lim_{x\\to0^+}\\dfrac{e^x-1-x}{x(e^x-1)}"
        ]
      },
      {
        "m": 1,
        "en": "The quotient has zero-over-zero form. Differentiate both parts using the product rule below.",
        "ta": "விகிதம் பூச்சியம் வகு பூச்சியம் வடிவம். பகுதியைப் பெருக்கல் விதியால் வகையிடுக.",
        "math": [
          "L=\\lim_{x\\to0^+}\\dfrac{e^x-1}{e^x-1+xe^x}"
        ]
      },
      {
        "m": 1,
        "en": "The form is still zero over zero; apply the rule again and evaluate.",
        "ta": "இன்னும் பூச்சியம் வகு பூச்சியம் வடிவம்; மீண்டும் விதியைப் பயன்படுத்தி மதிப்பிடுக.",
        "math": [
          "L=\\lim_{x\\to0^+}\\dfrac{e^x}{2e^x+xe^x}",
          "=\\dfrac12"
        ]
      }
    ]
  },
  "g12-ch7-example-7.40": {
    "diagram": null,
    "planEn": "The product has indeterminate form zero times negative infinity. Rewrite it as a quotient with denominator «\\dfrac1x», so L’Hôpital’s rule can be used.",
    "planTa": "பெருக்கல் பூச்சியம் பெருக்கு எதிர்ம முடிவிலி வடிவம். பகுதி «\\dfrac1x» ஆக விகிதமாக மாற்றினால் லோபிதாலின் விதியைப் பயன்படுத்தலாம்.",
    "checkEn": "For small positive x below 1, log x is negative. The product approaches zero from below, consistent with the result.",
    "checkTa": "1-ஐவிடச் சிறிய மிகை x-க்கு log x எதிர்மம். பெருக்கல் குறைப்புறத்திலிருந்து பூச்சியத்தை நெருங்குகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Rewrite the product and identify the infinity-over-infinity form.",
        "ta": "பெருக்கலை விகிதமாக மாற்றி முடிவிலி வகு முடிவிலி வடிவத்தைக் காண்க.",
        "math": [
          "L=\\lim_{x\\to0^+}\\dfrac{\\log x}{1/x}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate numerator and denominator, simplify and take the limit.",
        "ta": "தொகுதியையும் பகுதியையும் வகையிட்டுச் சுருக்கி எல்லையைக் காண்க.",
        "math": [
          "L=\\lim_{x\\to0^+}\\dfrac{1/x}{-1/x^2}",
          "=\\lim_{x\\to0^+}(-x)=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.41": {
    "diagram": null,
    "historical": {
      "session": "June 2025",
      "question": "26",
      "marks": 2
    },
    "planEn": "Both polynomials grow without bound as x increases. Two applications of L’Hôpital’s rule reduce the quotient to a constant divided by an unbounded quadratic.",
    "planTa": "x அதிகரிக்க இரு பல்லுறுப்புகளும் முடிவிலியை நெருங்குகின்றன. லோபிதாலின் விதியை இருமுறை பயன்படுத்த மாறிலியை வரம்பின்றி வளரும் இருபடிக் கோவையால் வகுக்கும் விகிதம் கிடைக்கும்.",
    "checkEn": "Dividing every numerator term by «x^4» gives «\\dfrac{1}{x^2}+\\dfrac{17}{x^3}+\\dfrac{29}{x^4}», each of which tends to zero.",
    "checkTa": "தொகுதியின் ஒவ்வொரு உறுப்பையும் «x^4»-ஆல் வகுத்தால் «\\dfrac{1}{x^2}+\\dfrac{17}{x^3}+\\dfrac{29}{x^4}» கிடைக்கிறது; அனைத்தும் பூச்சியத்தை நெருங்குகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Apply L’Hôpital’s rule to the infinity-over-infinity form.",
        "ta": "முடிவிலி வகு முடிவிலி வடிவத்திற்கு லோபிதாலின் விதியைப் பயன்படுத்துக.",
        "math": [
          "L=\\lim_{x\\to\\infty}\\dfrac{2x+17}{4x^3}"
        ]
      },
      {
        "m": 1,
        "en": "The form remains indeterminate; differentiate again and evaluate.",
        "ta": "இன்னும் தேறப்பெறா வடிவம்; மீண்டும் வகையிட்டு மதிப்பிடுக.",
        "math": [
          "L=\\lim_{x\\to\\infty}\\dfrac{2}{12x^2}=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.42": {
    "diagram": null,
    "planEn": "For a fixed positive integer m, every derivative of e to the x is unchanged. Differentiating the denominator m times reduces the power to the constant m factorial.",
    "planTa": "நிலையான மிகை முழு எண் m-க்கு e-ன் x அடுக்கின் ஒவ்வொரு வகைக்கெழுவும் அதே சார்பு. பகுதியை m முறை வகையிட m காரணியல் என்ற மாறிலி கிடைக்கும்.",
    "checkEn": "For positive x the exponential series includes the term «\\dfrac{x^{m+1}}{(m+1)!}», so «\\dfrac{e^x}{x^m}» is at least «\\dfrac{x}{(m+1)!}» and also grows without bound.",
    "checkTa": "மிகை x-க்கு அடுக்குக்குறித் தொடரில் «\\dfrac{x^{m+1}}{(m+1)!}» உறுப்பு உண்டு. எனவே «\\dfrac{e^x}{x^m}» குறைந்தது «\\dfrac{x}{(m+1)!}»; இது முடிவிலியை நெருங்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "For m≥1 the initial form is infinity over infinity. Apply the rule once.",
        "ta": "m≥1 எனில் முதல் வடிவம் முடிவிலி வகு முடிவிலி. விதியை ஒருமுறை பயன்படுத்துக.",
        "math": [
          "L=\\lim_{x\\to\\infty}\\dfrac{e^x}{mx^{m-1}}"
        ]
      },
      {
        "m": 1,
        "en": "Continue while the denominator has positive degree. After m differentiations its value is m factorial.",
        "ta": "பகுதியின் படி மிகையாக இருக்கும் வரை தொடர்க. m முறை வகையிட்டபின் m காரணியல் கிடைக்கும்.",
        "math": [
          "\\dfrac{d^m}{dx^m}x^m=m!",
          "L=\\lim_{x\\to\\infty}\\dfrac{e^x}{m!}"
        ]
      },
      {
        "m": 1,
        "en": "The denominator is a positive constant and the numerator is unbounded.",
        "ta": "பகுதி மிகை மாறிலி; தொகுதி வரம்பின்றி வளர்கிறது.",
        "math": [
          "L=+\\infty"
        ]
      }
    ]
  },
  "g12-ch7-example-7.43": {
    "diagram": null,
    "planEn": "The base tends to one while the exponent grows without bound. Instead of assuming the power's limit exists, take the logarithm first, find its limit, and then use continuity of the exponential.",
    "planTa": "அடிமானம் ஒன்றையும் அடுக்கு முடிவிலியையும் நெருங்குகின்றன. அடுக்கின் எல்லை இருப்பதாகக் கருதாமல் முதலில் மடக்கையின் எல்லையைக் கண்டு, பின்னர் அடுக்குக்குறிச் சார்பின் தொடர்ச்சியைப் பயன்படுத்துக.",
    "checkEn": "The logarithmic limit equals 1. Exponentiating yields e; it does not yield 1 just because the base approaches 1.",
    "checkTa": "மடக்கையின் எல்லை 1. அடுக்குக்குறி எடுத்தால் e கிடைக்கும்; அடிமானம் 1-ஐ நெருங்குவதால் மட்டும் விடை 1 அல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Define the positive function and take its logarithm.",
        "ta": "மிகைச் சார்பை வரையறுத்து மடக்கை எடுக்க.",
        "math": [
          "g(x)=(1+x)^{1/x}",
          "\\log g(x)=\\dfrac{\\log(1+x)}x"
        ]
      },
      {
        "m": 1,
        "en": "Apply L’Hôpital’s rule to the logarithmic quotient.",
        "ta": "மடக்கை விகிதத்திற்கு லோபிதாலின் விதியைப் பயன்படுத்துக.",
        "math": [
          "\\lim_{x\\to0^+}\\log g(x)",
          "=\\lim_{x\\to0^+}\\dfrac{1}{1+x}=1"
        ]
      },
      {
        "m": 1,
        "en": "Use the continuity of the exponential function.",
        "ta": "அடுக்குக்குறிச் சார்பின் தொடர்ச்சியைப் பயன்படுத்துக.",
        "math": [
          "\\lim_{x\\to0^+}g(x)=e^1=e"
        ]
      }
    ]
  },
  "g12-ch7-example-7.44": {
    "diagram": null,
    "planEn": "An unbounded base raised to an exponent approaching zero is indeterminate. Take natural logarithms and use the infinity-over-infinity version of L’Hôpital’s rule.",
    "planTa": "முடிவிலியை நெருங்கும் அடிமானம் பூச்சியத்தை நெருங்கும் அடுக்குடன் தேறப்பெறா வடிவம். இயல் மடக்கை எடுத்து முடிவிலி வகு முடிவிலிக்குரிய லோபிதாலின் விதியைப் பயன்படுத்துக.",
    "checkEn": "Dividing «\\dfrac{x}{1+2x}» by x gives «\\dfrac{1}{\\frac1x+2}», confirming the logarithmic limit «\\dfrac12».",
    "checkTa": "«\\dfrac{x}{1+2x}»-இன் தொகுதியையும் பகுதியையும் x-ஆல் வகுத்தால் «\\dfrac{1}{\\frac1x+2}» கிடைக்கும். மடக்கை எல்லை «\\dfrac12».",
    "steps": [
      {
        "m": 1,
        "en": "Define the positive power and take its logarithm.",
        "ta": "மிகை அடுக்குச் சார்பை வரையறுத்து மடக்கை எடுக்க.",
        "math": [
          "g(x)=(1+2x)^{1/(2\\log x)}",
          "\\log g(x)=\\dfrac{\\log(1+2x)}{2\\log x}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate numerator and denominator and evaluate the simplified ratio.",
        "ta": "தொகுதி, பகுதியை வகையிட்டுச் சுருக்கிய விகிதத்தை மதிப்பிடுக.",
        "math": [
          "\\lim_{x\\to\\infty}\\log g(x)",
          "=\\lim_{x\\to\\infty}\\dfrac{2/(1+2x)}{2/x}",
          "=\\lim_{x\\to\\infty}\\dfrac{x}{1+2x}=\\dfrac12"
        ]
      },
      {
        "m": 1,
        "en": "Exponentiate the limit using continuity.",
        "ta": "தொடர்ச்சியைப் பயன்படுத்தி அடுக்குக்குறி எடுக்க.",
        "math": [
          "\\lim_{x\\to\\infty}g(x)=e^{1/2}=\\sqrt e"
        ]
      }
    ]
  },
  "g12-ch7-example-7.45": {
    "diagram": null,
    "planEn": "Near 1 the base x is positive, so natural logarithms are valid on either side. Taking logs changes the indeterminate power into a zero-over-zero quotient.",
    "planTa": "1 அருகில் x மிகை; எனவே இருபுறமும் இயல் மடக்கை எடுக்கலாம். மடக்கை எடுத்தால் தேறப்பெறா அடுக்கு பூச்சியம் வகு பூச்சியம் விகிதமாக மாறுகிறது.",
    "checkEn": "The minus sign in the exponent denominator «1-x» is essential: replacing it by «x-1» would change the limit to e.",
    "checkTa": "அடுக்கின் பகுதியான «1-x»-இன் எதிர்க்குறி முக்கியம். அதை «x-1» என மாற்றினால் எல்லை e ஆக மாறும்.",
    "steps": [
      {
        "m": 1,
        "en": "Define the function and take its logarithm.",
        "ta": "சார்பை வரையறுத்து மடக்கை எடுக்க.",
        "math": [
          "g(x)=x^{1/(1-x)}",
          "\\log g(x)=\\dfrac{\\log x}{1-x}"
        ]
      },
      {
        "m": 1,
        "en": "Apply L’Hôpital’s rule and evaluate the logarithmic limit.",
        "ta": "லோபிதாலின் விதியைப் பயன்படுத்தி மடக்கை எல்லையை மதிப்பிடுக.",
        "math": [
          "\\lim_{x\\to1}\\log g(x)=\\lim_{x\\to1}\\dfrac{1/x}{-1}",
          "=-1"
        ]
      },
      {
        "m": 1,
        "en": "Exponentiate the result.",
        "ta": "முடிவிற்கு அடுக்குக்குறி எடுக்க.",
        "math": [
          "\\lim_{x\\to1}g(x)=e^{-1}=\\dfrac1e"
        ]
      }
    ]
  },
  "g12-ch7-example-7.46": {
    "diagram": null,
    "planEn": "The sign of the first derivative determines whether the function increases or decreases on an interval. Here the derivative is linear, and its sign follows the sign of x.",
    "planTa": "முதல் வகைக்கெழுவின் குறி சார்பு ஓர் இடைவெளியில் ஏறுகிறதா இறங்குகிறதா என்பதைத் தீர்மானிக்கிறது. இங்கு வகைக்கெழுவின் குறி x-ன் குறியைப் பொறுத்தது.",
    "checkEn": "The derivative vanishes at «x=0», but zero is not in either specified open interval. The sign is strict on both intervals.",
    "checkTa": "«x=0»-இல் வகைக்கெழு பூச்சியம்; ஆனால் அது கொடுக்கப்பட்ட இரு திறந்த இடைவெளிகளிலும் இல்லை. இரண்டிலும் குறி கண்டிப்பானது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the function.",
        "ta": "சார்பை வகையிடுக.",
        "math": [
          "f'(x)=2x"
        ]
      },
      {
        "m": 1,
        "en": "Check the positive derivative in the first interval; conclude strictly increasing.",
        "ta": "முதல் இடைவெளியில் வகைக்கெழு மிகை; எனவே திட்டமாக ஏறும்.",
        "math": [
          "2<x<7\\implies f'(x)=2x>0"
        ]
      },
      {
        "m": 1,
        "en": "Check the negative derivative in the second interval; conclude strictly decreasing.",
        "ta": "இரண்டாம் இடைவெளியில் வகைக்கெழு குறை; எனவே திட்டமாக இறங்கும்.",
        "math": [
          "-2<x<0\\implies f'(x)=2x<0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.47": {
    "diagram": null,
    "historical": {
      "session": "March 2026",
      "question": "26",
      "marks": 2
    },
    "planEn": "Differentiate the polynomial. To prove strict increase on the specified interval, show the derivative is positive at every point of that interval.",
    "planTa": "பல்லுறுப்புக் கோவையை வகையிடுக. கொடுக்கப்பட்ட இடைவெளியில் திட்டமாக ஏறுவதை நிறுவ ஒவ்வொரு புள்ளியிலும் வகைக்கெழு மிகை எனக் காட்டுக.",
    "checkEn": "In fact the function increases strictly for every «x>1»; the requested interval is contained in that larger interval.",
    "checkTa": "உண்மையில் «x>1» முழுவதும் சார்பு திட்டமாக ஏறுகிறது. கேட்கப்பட்ட இடைவெளி அதில் அடங்குகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find the first derivative.",
        "ta": "முதல் வகைக்கெழுவைக் காண்க.",
        "math": [
          "f'(x)=2x-2=2(x-1)"
        ]
      },
      {
        "m": 1,
        "en": "For x>2 the factor x−1 is positive, so apply the increasing-function criterion.",
        "ta": "x>2 எனில் x−1 மிகை; ஏறும் சார்பின் நிபந்தனையைப் பயன்படுத்துக.",
        "math": [
          "x>2\\implies 2(x-1)>0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.48": {
    "diagram": null,
    "historical": {
      "session": "July 2026",
      "question": "36",
      "marks": 3
    },
    "planEn": "A continuous polynomial on a closed interval attains absolute extrema. Check every interior critical number and both endpoints, then compare the function values.",
    "planTa": "மூடிய இடைவெளியில் தொடர்ச்சியான பல்லுறுப்புக் கோவை மீப்பெரு மற்றும் மீச்சிறு மதிப்புகளை அடையும். உள் நிலை எண்கள் மற்றும் இரு முனைகளிலும் சார்பு மதிப்புகளைக் கணக்கிட்டு ஒப்பிடுக.",
    "checkEn": "The candidate values are 9, 20, «-7» and 4. The largest and smallest are achieved inside the interval, not at the endpoints.",
    "checkTa": "மதிப்புகள் 9, 20, «-7», 4. மிகப்பெரிய மற்றும் மிகச்சிறிய மதிப்புகள் இடைவெளியின் உட்புறத்தில் கிடைக்கின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and find all interior critical numbers.",
        "ta": "வகையிட்டு அனைத்து உள் நிலை எண்களையும் காண்க.",
        "math": [
          "f'(x)=6x^2+6x-12",
          "=6(x+2)(x-1)",
          "f'(x)=0\\implies x=-2,1"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the function at both endpoints and both critical numbers.",
        "ta": "இரு முனைகளிலும் இரு நிலை எண்களிலும் சார்பை மதிப்பிடுக.",
        "math": [
          "f(-3)=-54+27+36=9",
          "f(-2)=-16+12+24=20",
          "f(1)=2+3-12=-7",
          "f(2)=16+12-24=4"
        ]
      },
      {
        "m": 1,
        "en": "Compare the four values to identify absolute extrema.",
        "ta": "நான்கு மதிப்புகளையும் ஒப்பிட்டு மீப்பெரு, மீச்சிறு அறுதிகளைக் காண்க.",
        "math": [
          "\\max f=20\\quad(x=-2)",
          "\\min f=-7\\quad(x=1)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.49": {
    "diagram": null,
    "planEn": "Use the closed-interval method: find interior critical numbers and compare their function values with those at both endpoints.",
    "planTa": "மூடிய இடைவெளி முறையைப் பயன்படுத்துக: உள் நிலை எண்களைக் கண்டு அவற்றின் சார்பு மதிப்புகளை இரு முனை மதிப்புகளுடன் ஒப்பிடுக.",
    "checkEn": "Cosine is bounded between «-1» and 1, so multiplying by 3 confirms that neither «-3» nor 3 can be exceeded.",
    "checkTa": "கொசைன் «-1», 1 இடையே உள்ளது; 3-ஆல் பெருக்கினால் «-3», 3 ஆகிய வரம்புகளைத் தாண்ட முடியாது என்பது உறுதியாகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and find the interior critical number.",
        "ta": "வகையிட்டு உள் நிலை எண்ணைக் காண்க.",
        "math": [
          "f'(x)=-3\\sin x",
          "f'(x)=0\\implies x=\\pi\\in(0,2\\pi)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate at the interior point and both endpoints.",
        "ta": "உள் புள்ளியிலும் இரு முனைகளிலும் மதிப்பிடுக.",
        "math": [
          "f(0)=3,\\quad f(\\pi)=-3",
          "f(2\\pi)=3"
        ]
      },
      {
        "m": 1,
        "en": "Compare the values; give every point where the extrema occur.",
        "ta": "மதிப்புகளை ஒப்பிட்டு அறுதிகள் கிடைக்கும் அனைத்துப் புள்ளிகளையும் எழுதுக.",
        "math": [
          "\\max f=3\\quad(x=0,2\\pi)",
          "\\min f=-3\\quad(x=\\pi)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.50": {
    "diagram": null,
    "planEn": "Factor the derivative to locate the stationary number. Use the derivative sign on either side to determine monotonicity and the type of local extremum.",
    "planTa": "நிலையான எண்ணைக் காண வகைக்கெழுவைக் காரணிப்படுத்துக. இருபுற வகைக்கெழுக் குறிகளால் ஓரியல்பையும் இடஞ்சார்ந்த அறுதி வகையையும் தீர்மானிக்க.",
    "checkEn": "Completing the square gives «f(x)=(x-2)^2\\ge0», confirming that the local minimum is also an absolute minimum. There is no local maximum.",
    "checkTa": "முழு வர்க்கமாக மாற்ற «f(x)=(x-2)^2\\ge0». ஆகவே இடஞ்சார்ந்த சிறுமம் மீச்சிறு சிறுமமும் ஆகும். இடஞ்சார்ந்த பெருமம் இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and solve the stationary equation.",
        "ta": "வகையிட்டு நிலையான எண்ணைக் காண்க.",
        "math": [
          "f'(x)=2x-4=2(x-2)",
          "f'(x)=0\\implies x=2"
        ]
      },
      {
        "m": 1,
        "en": "Determine the sign and monotonicity on both intervals.",
        "ta": "இரு இடைவெளிகளின் குறியையும் ஓரியல்பையும் காண்க.",
        "math": [
          "x<2\\implies f'(x)<0",
          "x>2\\implies f'(x)>0"
        ]
      },
      {
        "m": 1,
        "en": "The sign changes from negative to positive; evaluate the local minimum.",
        "ta": "குறை குறியிலிருந்து மிகை குறிக்கு மாறுவதால் இடஞ்சார்ந்த சிறுமத்தை மதிப்பிடுக.",
        "math": [
          "f(2)=4-8+4=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.51": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "A critical number need not have zero derivative. The real cube root exists for negative and positive x, and f is defined at zero even though its derivative is not. Test the signs on both sides of zero.",
    "planTa": "ஒரு நிலை எண்ணில் வகைக்கெழு பூச்சியமாக இருக்க வேண்டியதில்லை. மெய் கனமூலம் குறை, மிகை x-க்கும் உண்டு; பூச்சியத்தில் சார்பு வரையறுக்கப்பட்டாலும் வகைக்கெழு இல்லை. இருபுறக் குறிகளைச் சோதிக்க.",
    "checkEn": "Since «x^{2/3}» is the square of the real cube root, it is nonnegative and vanishes at zero. The cusp is a genuine minimum, not a stationary point.",
    "checkTa": "«x^{2/3}» என்பது மெய் கனமூலத்தின் வர்க்கம்; குறையற்றது, பூச்சியத்தில் பூச்சியம். கூர்முனை உண்மையான சிறுமம்; நிலையான புள்ளி அல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Find the derivative where x is nonzero and identify the critical number.",
        "ta": "x பூச்சியமற்றபோது வகைக்கெழுவைக் கண்டு நிலை எண்ணை அடையாளம் காண்க.",
        "math": [
          "f'(x)=\\dfrac{2}{3\\sqrt[3]x}\\quad(x\\ne0)"
        ]
      },
      {
        "m": 1,
        "en": "The derivative is negative on the left and positive on the right; infer the monotonic intervals.",
        "ta": "இடப்புறத்தில் வகைக்கெழு குறை; வலப்புறத்தில் மிகை. ஓரியல்பு இடைவெளிகளைத் தீர்மானிக்க.",
        "math": [
          "x<0\\implies f'(x)<0",
          "x>0\\implies f'(x)>0"
        ]
      },
      {
        "m": 1,
        "en": "The continuous function has a local minimum at the cusp, and no local maximum.",
        "ta": "தொடர்ச்சிச் சார்பு கூர்முனையில் இடஞ்சார்ந்த சிறுமம் அடையும்; இடஞ்சார்ந்த பெருமம் இல்லை.",
        "math": [
          "f(0)=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.52": {
    "diagram": null,
    "planEn": "Differentiate the function and use the range of cosine to establish monotonicity. Check the derivative on both sides of each stationary point rather than assuming that a zero derivative implies an extremum.",
    "planTa": "சார்பை வகையிட்டு கொசைனின் மதிப்பு வரம்பால் ஓரியல்பை நிறுவுக. வகைக்கெழு பூச்சியம் எனில் அறுதி எனக் கருதாமல் ஒவ்வொரு நிலையான புள்ளியின் இருபுறக் குறிகளையும் காண்க.",
    "checkEn": "The derivative is nonnegative and is positive except at isolated points. Every nontrivial interval contains a subinterval of positive derivative, so the function is even strictly increasing and has no local extrema.",
    "checkTa": "வகைக்கெழு குறையற்றது; தனித்த புள்ளிகளைத் தவிர மிகை. நீளமுள்ள ஒவ்வொரு இடைவெளியிலும் மிகை வகைக்கெழு கொண்ட துணை இடைவெளி உண்டு; ஆகவே சார்பு திட்டமாக ஏறும், இடஞ்சார்ந்த அறுதி இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Find the derivative and use the upper bound of cosine.",
        "ta": "வகைக்கெழுவைக் கண்டு கொசைனின் மேல்வரம்பைப் பயன்படுத்துக.",
        "math": [
          "f'(x)=1-\\cos x\\ge0"
        ]
      },
      {
        "m": 1,
        "en": "Identify where the derivative is zero.",
        "ta": "வகைக்கெழு பூச்சியமாகும் புள்ளிகளைக் காண்க.",
        "math": [
          "f'(x)=0\\iff x=2n\\pi,\\quad n\\in\\mathbb Z"
        ]
      },
      {
        "m": 1,
        "en": "The derivative is positive on both sides of each such point. Conclude increasing on the real line with no local extrema.",
        "ta": "ஒவ்வொரு புள்ளியின் இருபுறமும் வகைக்கெழு மிகை. மெய்யெண் கோட்டில் ஏறுகிறது; இடஞ்சார்ந்த அறுதி இல்லை.",
        "math": []
      }
    ]
  },
  "g12-ch7-example-7.53": {
    "diagram": null,
    "planEn": "The logarithm restricts the domain to «x>-1». Differentiate the logarithm and the rational term; the squared denominator is positive, so only the numerator controls the sign.",
    "planTa": "மடக்கையால் சார்பகம் «x>-1». மடக்கையையும் விகிதமுறு உறுப்பையும் வகையிடுக; வர்க்கப் பகுதி மிகை என்பதால் தொகுதி மட்டுமே குறியைத் தீர்மானிக்கிறது.",
    "checkEn": "The sign switches from negative to positive at zero; the minimum is zero and no local maximum occurs.",
    "checkTa": "பூச்சியத்தில் குறை குறியிலிருந்து மிகை குறிக்கு மாறுகிறது; சிறுமம் பூச்சியம். இடஞ்சார்ந்த பெருமம் இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Use the quotient rule and simplify the derivative.",
        "ta": "வகுத்தல் விதியைப் பயன்படுத்தி வகைக்கெழுவைச் சுருக்குக.",
        "math": [
          "f'(x)=\\dfrac1{1+x}-\\dfrac{1+x-x}{(1+x)^2}",
          "=\\dfrac{x}{(1+x)^2}"
        ]
      },
      {
        "m": 1,
        "en": "Identify the stationary point and derivative signs in the valid domain.",
        "ta": "சார்பகத்தில் நிலையான புள்ளியையும் வகைக்கெழுக் குறிகளையும் காண்க.",
        "math": [
          "-1<x<0\\implies f'(x)<0",
          "f'(0)=0",
          "x>0\\implies f'(x)>0"
        ]
      },
      {
        "m": 1,
        "en": "Conclude decreasing on (−1,0), increasing on (0,∞), and find the local minimum.",
        "ta": "(−1,0)-இல் இறங்கும், (0,∞)-இல் ஏறும்; இடஞ்சார்ந்த சிறுமத்தைக் காண்க.",
        "math": [
          "f(0)=\\log1-0=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.54": {
    "diagram": null,
    "planEn": "Work only with «x>0» because of «\\log x». Use the product rule and solve the logarithmic stationary equation; its sign follows the monotonicity of the logarithm.",
    "planTa": "«\\log x» காரணமாக «x>0» மட்டும் கொள்ளுக. பெருக்கல் விதியால் வகையிட்டு மடக்கைச் சமன்பாட்டைத் தீர்க்க; குறி மடக்கையின் ஏறும் தன்மையால் கிடைக்கும்.",
    "checkEn": "The second derivative is «\\dfrac1x>0» throughout the domain, independently confirming the minimum at «e^{-4}».",
    "checkTa": "சார்பகம் முழுவதும் இரண்டாம் வகைக்கெழு «\\dfrac1x>0»; இது «e^{-4}»-இல் சிறுமத்தைத் தனியாக உறுதி செய்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the product and linear term.",
        "ta": "பெருக்கல் உறுப்பையும் நேரியல் உறுப்பையும் வகையிடுக.",
        "math": [
          "f'(x)=\\log x+1+3=\\log x+4"
        ]
      },
      {
        "m": 1,
        "en": "Set the derivative to zero and find the valid stationary number.",
        "ta": "வகைக்கெழுவைப் பூச்சியமாக்கி சார்பகத்திலுள்ள நிலை எண்ணைக் காண்க.",
        "math": [
          "\\log x=-4\\implies x=e^{-4}"
        ]
      },
      {
        "m": 1,
        "en": "Use the signs on either side to determine monotonicity.",
        "ta": "இருபுறக் குறிகளால் ஓரியல்பைத் தீர்மானிக்க.",
        "math": [
          "0<x<e^{-4}\\implies f'(x)<0",
          "x>e^{-4}\\implies f'(x)>0"
        ]
      },
      {
        "m": 2,
        "en": "The first derivative changes from negative to positive. Evaluate the minimum value.",
        "ta": "முதல் வகைக்கெழு குறையிலிருந்து மிகைக்கு மாறுகிறது. சிறும மதிப்பைக் காண்க.",
        "math": [
          "f(e^{-4})=-4e^{-4}+3e^{-4}",
          "=-e^{-4}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.55": {
    "diagram": null,
    "planEn": "The denominator is positive for all real x. Differentiation gives a numerator whose sign is opposite to the sign of x. Use this to identify both monotonic intervals and the extremum.",
    "planTa": "மெய் x அனைத்திற்கும் பகுதி மிகை. வகையிடும்போது தொகுதியின் குறி x-ன் குறிக்கு எதிரானது. இதனால் ஓரியல்பு இடைவெளிகளையும் அறுதியையும் காண்க.",
    "checkEn": "The original function is positive and at most 1 because «1+x^2\\ge1»; this independently confirms the maximum at zero.",
    "checkTa": "«1+x^2\\ge1» என்பதால் மூலச் சார்பு மிகை; அதிகபட்சம் 1. இது பூச்சியத்திலுள்ள பெருமத்தை உறுதிசெய்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and solve the zero-derivative equation.",
        "ta": "வகையிட்டு பூச்சிய வகைக்கெழுச் சமன்பாட்டைத் தீர்க்க.",
        "math": [
          "f'(x)=-\\dfrac{2x}{(1+x^2)^2}",
          "f'(x)=0\\implies x=0"
        ]
      },
      {
        "m": 1,
        "en": "Check the signs; the function increases on the left and decreases on the right.",
        "ta": "குறிகளைச் சோதிக்க; இடப்புறம் ஏறுகிறது, வலப்புறம் இறங்குகிறது.",
        "math": [
          "x<0\\implies f'(x)>0",
          "x>0\\implies f'(x)<0"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the local maximum at the stationary point.",
        "ta": "நிலையான புள்ளியில் இடஞ்சார்ந்த பெருமத்தை மதிப்பிடுக.",
        "math": [
          "f(0)=1"
        ]
      }
    ]
  },
  "g12-ch7-example-7.56": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "The quotient rule produces a squared positive denominator and numerator «1-x^2». Its zeros divide the real line into three sign intervals. Use sign changes to classify both extrema.",
    "planTa": "வகுத்தல் விதியால் மிகை வர்க்கப் பகுதியும் «1-x^2» என்ற தொகுதியும் கிடைக்கும். அதன் பூச்சியங்கள் மெய் எண் கோட்டை மூன்று குறி இடைவெளிகளாகப் பிரிக்கின்றன. குறி மாற்றங்களால் இரு அறுதிகளையும் வகைப்படுத்துக.",
    "checkEn": "The function is odd, so its extremum values at «-1» and 1 have equal magnitudes and opposite signs. The graph confirms both turning points.",
    "checkTa": "சார்பு ஒற்றைச் சார்பு; «-1», 1-இல் அறுதி மதிப்புகளின் தனிமதிப்புகள் சமம், குறிகள் எதிரானவை. வரைபடம் இரு திருப்புப் புள்ளிகளையும் உறுதி செய்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate using the quotient rule.",
        "ta": "வகுத்தல் விதியால் வகையிடுக.",
        "math": [
          "f'(x)=\\dfrac{1+x^2-2x^2}{(1+x^2)^2}",
          "=\\dfrac{1-x^2}{(1+x^2)^2}"
        ]
      },
      {
        "m": 1,
        "en": "Solve the stationary equation.",
        "ta": "நிலையான எண்களுக்கான சமன்பாட்டைத் தீர்க்க.",
        "math": [
          "1-x^2=0\\implies x=\\pm1"
        ]
      },
      {
        "m": 1,
        "en": "Check the signs in all three open intervals.",
        "ta": "மூன்று திறந்த இடைவெளிகளிலும் குறிகளைச் சோதிக்க.",
        "math": [
          "x<-1\\implies f'(x)<0",
          "-1<x<1\\implies f'(x)>0",
          "x>1\\implies f'(x)<0"
        ]
      },
      {
        "m": 1,
        "en": "At x=−1 the sign changes from negative to positive; find the local minimum.",
        "ta": "x=−1-இல் குறையிலிருந்து மிகைக்கு மாறுகிறது; இடஞ்சார்ந்த சிறுமத்தைக் காண்க.",
        "math": [
          "f(-1)=-\\dfrac12"
        ]
      },
      {
        "m": 1,
        "en": "At x=1 the sign changes from positive to negative; find the local maximum.",
        "ta": "x=1-இல் மிகையிலிருந்து குறைக்கு மாறுகிறது; இடஞ்சார்ந்த பெருமத்தைக் காண்க.",
        "math": [
          "f(1)=\\dfrac12"
        ]
      }
    ]
  },
  "g12-ch7-example-7.57": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "The second derivative tells which way the curve bends. Factor it to locate possible inflection numbers, test the sign in each interval, then substitute into the original function to obtain the actual points.",
    "planTa": "இரண்டாம் வகைக்கெழு வளைவரையின் குழிவுத் திசையைத் தருகிறது. காரணிப்படுத்தி வளைவு மாற்றத்திற்கான எண்களைக் கண்டு, இடைவெளிகளில் குறியைச் சோதித்து, மூலச் சார்பில் பிரதியிட்டுப் புள்ளிகளைக் காண்க.",
    "checkEn": "The figure represents the second derivative, not the original quartic. Its roots are 1 and 3. The original curve changes concavity at both numbers.",
    "checkTa": "படம் மூல நான்காம்படிச் சார்பை அல்ல, இரண்டாம் வகைக்கெழுவைக் குறிக்கிறது. அதன் மூலங்கள் 1, 3. மூல வளைவரை இரண்டிலும் குழிவை மாற்றுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate by the product rule and factor the first derivative.",
        "ta": "பெருக்கல் விதியால் வகையிட்டு முதல் வகைக்கெழுவைக் காரணிப்படுத்துக.",
        "math": [
          "f'(x)=3(x-1)^2(x-5)+(x-1)^3",
          "=4(x-1)^2(x-4)"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate again and simplify.",
        "ta": "மீண்டும் வகையிட்டுச் சுருக்குக.",
        "math": [
          "f''(x)=8(x-1)(x-4)+4(x-1)^2",
          "=12(x-1)(x-3)"
        ]
      },
      {
        "m": 1,
        "en": "Set the second derivative to zero.",
        "ta": "இரண்டாம் வகைக்கெழுவைப் பூச்சியமாக்குக.",
        "math": [
          "f''(x)=0\\implies x=1,3"
        ]
      },
      {
        "m": 1,
        "en": "Check signs: positive means concave up, negative means concave down.",
        "ta": "குறிகளைச் சோதிக்க: மிகை மேல்நோக்கிக் குழிவு, குறை கீழ்நோக்கிக் குழிவு.",
        "math": [
          "x<1\\ \\text{or}\\ x>3:\\ f''(x)>0",
          "1<x<3:\\ f''(x)<0"
        ]
      },
      {
        "m": 1,
        "en": "The concavity changes at both roots; evaluate the original function.",
        "ta": "இரு மூலங்களிலும் குழிவு மாறுகிறது; மூலச் சார்பின் மதிப்புகளைக் காண்க.",
        "math": [
          "f(1)=0,\\quad f(3)=2^3(-2)=-16",
          "(1,0),\\ (3,-16)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.58": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "Differentiate twice. The sign of sine is constant between successive multiples of pi. Use the period 2 pi to describe all such intervals, including negative x.",
    "planTa": "இருமுறை வகையிடுக. பை மடங்குகளுக்கு இடையில் சைனின் குறி மாறாது. 2 பை காலஅளவைக் கொண்டு குறை x உட்பட அனைத்து இடைவெளிகளையும் எழுதுக.",
    "checkEn": "The second derivative changes sign at every integer multiple of pi. The original curve passes through height 3 at each of these points.",
    "checkTa": "பையின் ஒவ்வொரு முழு எண் மடங்கிலும் இரண்டாம் வகைக்கெழுக் குறி மாறுகிறது. மூல வளைவரையின் உயரம் இப்புள்ளிகளில் 3.",
    "steps": [
      {
        "m": 1,
        "en": "Find the first and second derivatives.",
        "ta": "முதல் மற்றும் இரண்டாம் வகைக்கெழுக்களைக் காண்க.",
        "math": [
          "y'=\\cos x,\\quad y''=-\\sin x"
        ]
      },
      {
        "m": 1,
        "en": "Locate the possible concavity changes.",
        "ta": "குழிவு மாறக்கூடிய இடங்களைக் காண்க.",
        "math": [
          "y''=0\\implies x=n\\pi,\\ n\\in\\mathbb Z"
        ]
      },
      {
        "m": 1,
        "en": "Identify every downward-concave interval.",
        "ta": "கீழ்நோக்கிக் குழிவுள்ள அனைத்து இடைவெளிகளையும் காண்க.",
        "math": [
          "2n\\pi<x<(2n+1)\\pi",
          "\\sin x>0\\implies y''<0"
        ]
      },
      {
        "m": 1,
        "en": "Identify every upward-concave interval.",
        "ta": "மேல்நோக்கிக் குழிவுள்ள அனைத்து இடைவெளிகளையும் காண்க.",
        "math": [
          "(2n+1)\\pi<x<(2n+2)\\pi",
          "\\sin x<0\\implies y''>0"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the inflection points using the original curve.",
        "ta": "மூல வளைவரையிலிருந்து வளைவு மாற்றுப் புள்ளிகளைக் காண்க.",
        "math": [
          "y(n\\pi)=3,\\quad (n\\pi,3),\\ n\\in\\mathbb Z"
        ]
      }
    ]
  },
  "g12-ch7-example-7.59": {
    "diagram": null,
    "planEn": "Find the only stationary number by setting the first derivative to zero. Use the second derivative there to decide whether it is a minimum or maximum.",
    "planTa": "முதல் வகைக்கெழுவைப் பூச்சியமாக்கி ஒரே நிலை எண்ணைக் காண்க. அந்த இடத்தில் இரண்டாம் வகைக்கெழுவால் சிறுமமா பெருமமா எனத் தீர்மானிக்க.",
    "checkEn": "The first derivative is negative before «-2» and positive afterwards, independently confirming a minimum. There is no other stationary number.",
    "checkTa": "«-2»-க்கு முன் முதல் வகைக்கெழு குறை; பின்னர் மிகை. இது சிறுமத்தை உறுதி செய்கிறது. வேறு நிலை எண் இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and solve for the stationary number.",
        "ta": "வகையிட்டு நிலை எண்ணைத் தீர்க்க.",
        "math": [
          "f'(x)=4x^3+32",
          "f'(x)=0\\implies x^3=-8\\implies x=-2"
        ]
      },
      {
        "m": 1,
        "en": "Use the second derivative test.",
        "ta": "இரண்டாம் வகைக்கெழுச் சோதனையைப் பயன்படுத்துக.",
        "math": [
          "f''(x)=12x^2",
          "f''(-2)=48>0"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the local minimum using the original function.",
        "ta": "மூலச் சார்பில் இடஞ்சார்ந்த சிறுமத்தை மதிப்பிடுக.",
        "math": [
          "f(-2)=16-64=-48"
        ]
      }
    ]
  },
  "g12-ch7-example-7.60": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "The second derivative test classifies the stationary points at «-1» and 1, but a zero second derivative at 0 is inconclusive. At that point use the sign change of the first derivative instead.",
    "planTa": "«-1», 1 ஆகிய நிலைப்புள்ளிகளை இரண்டாம் வகைக்கெழுச் சோதனை வகைப்படுத்தும். 0-இல் இரண்டாம் வகைக்கெழு பூச்சியம் என்பதால் முடிவு பெற முடியாது; அங்கு முதல் வகைக்கெழுக் குறி மாற்றத்தைப் பயன்படுத்துக.",
    "checkEn": "The polynomial is even. It has equal minima at opposite points and a local maximum at zero. Zero second derivative alone does not establish an inflection point or an extremum.",
    "checkTa": "பல்லுறுப்புக் கோவை இரட்டைச் சார்பு. எதிரெதிர் புள்ளிகளில் சம சிறுமங்களும் பூச்சியத்தில் இடஞ்சார்ந்த பெருமமும் உள்ளன. இரண்டாம் வகைக்கெழு பூச்சியம் என்பது மட்டும் அறுதியையோ வளைவு மாற்றத்தையோ நிறுவாது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and factor to find all stationary numbers.",
        "ta": "வகையிட்டுக் காரணிப்படுத்தி அனைத்து நிலை எண்களையும் காண்க.",
        "math": [
          "f'(x)=24x^5-24x^3",
          "=24x^3(x-1)(x+1)",
          "x=-1,0,1"
        ]
      },
      {
        "m": 1,
        "en": "Compute the second derivative and evaluate it at the outer stationary points.",
        "ta": "இரண்டாம் வகைக்கெழுவைக் கண்டு வெளிப்புற நிலைப்புள்ளிகளில் மதிப்பிடுக.",
        "math": [
          "f''(x)=120x^4-72x^2",
          "f''(\\pm1)=48>0"
        ]
      },
      {
        "m": 1,
        "en": "The two outer points are minima; evaluate their values.",
        "ta": "இரு வெளிப்புறப் புள்ளிகளும் சிறுமங்கள்; மதிப்புகளைக் காண்க.",
        "math": [
          "f(-1)=f(1)=4-6=-2"
        ]
      },
      {
        "m": 1,
        "en": "At zero the second derivative is zero; check the first derivative signs.",
        "ta": "பூச்சியத்தில் இரண்டாம் வகைக்கெழு பூச்சியம்; முதல் வகைக்கெழுக் குறிகளைச் சோதிக்க.",
        "math": [
          "f''(0)=0",
          "-1<x<0:\\ f'(x)>0",
          "0<x<1:\\ f'(x)<0"
        ]
      },
      {
        "m": 1,
        "en": "The change from positive to negative gives the local maximum.",
        "ta": "மிகையிலிருந்து குறைக்கு மாறுவதால் இடஞ்சார்ந்த பெருமம்.",
        "math": [
          "f(0)=0"
        ]
      }
    ]
  },
  "g12-ch7-example-7.61": {
    "diagram": null,
    "planEn": "The linear constraint allows the two-variable expression to be written in terms of x alone. Differentiate the resulting polynomial and recover y from the constraint after classifying the extrema.",
    "planTa": "நேரியல் கட்டுப்பாட்டால் இருமாறிக் கோவையை x மட்டும் கொண்ட சார்பாக மாற்றலாம். பல்லுறுப்பை வகையிட்டு அறுதிகளை வகைப்படுத்தியபின் கட்டுப்பாட்டிலிருந்து y-ஐக் காண்க.",
    "checkEn": "The product squared is always nonnegative, so the two zero values are absolute minima. The value 625 is local, not an absolute maximum over the unrestricted line.",
    "checkTa": "பெருக்கலின் வர்க்கம் குறையற்றது; இரண்டு பூச்சிய மதிப்புகளும் மீச்சிறு சிறுமங்கள். கட்டுப்பாடற்ற முழுக் கோட்டில் 625 இடஞ்சார்ந்த பெருமம் மட்டுமே.",
    "steps": [
      {
        "m": 1,
        "en": "Use the constraint to express the function in one variable.",
        "ta": "கட்டுப்பாட்டால் சார்பை ஒரு மாறியில் எழுதுக.",
        "math": [
          "y=10-x",
          "F(x)=x^2(10-x)^2",
          "=x^4-20x^3+100x^2"
        ]
      },
      {
        "m": 1,
        "en": "Find and factor the derivative.",
        "ta": "வகைக்கெழுவைக் கண்டு காரணிப்படுத்துக.",
        "math": [
          "F'(x)=4x^3-60x^2+200x",
          "=4x(x-5)(x-10)",
          "x=0,5,10"
        ]
      },
      {
        "m": 1,
        "en": "Apply the second derivative test at all three points.",
        "ta": "மூன்று புள்ளிகளிலும் இரண்டாம் வகைக்கெழுச் சோதனையைப் பயன்படுத்துக.",
        "math": [
          "F''(x)=12x^2-120x+200",
          "F''(0)=F''(10)=200>0",
          "F''(5)=-100<0"
        ]
      },
      {
        "m": 1,
        "en": "Recover the two minimum points and their values.",
        "ta": "இரு சிறுமப் புள்ளிகளையும் மதிப்புகளையும் காண்க.",
        "math": [
          "(0,10),\\ (10,0):\\ F=0"
        ]
      },
      {
        "m": 1,
        "en": "Recover the local maximum point and value.",
        "ta": "இடஞ்சார்ந்த பெருமப் புள்ளியையும் மதிப்பையும் காண்க.",
        "math": [
          "x=5,\\ y=5",
          "F(5)=5^2\\cdot5^2=625"
        ]
      }
    ]
  },
  "g12-ch7-example-7.62": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "Cutting a square of side x at every corner reduces each base dimension by 2x and creates height x. A real box requires x strictly between 0 and 6. Maximize volume on that feasible interval.",
    "planTa": "ஒவ்வொரு மூலையிலும் x பக்கமுள்ள சதுரத்தை வெட்டினால் அடிப்பகுதியின் ஒவ்வொரு பக்கமும் 2x குறைகிறது; உயரம் x ஆகிறது. உண்மையான பெட்டிக்கு «0<x<6» தேவை. இவ்விடைவெளியில் கன அளவைப் பெருமமாக்குக.",
    "checkEn": "At the endpoints «x=0» and «x=6» the volume would be zero, so neither is a usable box. At «x=2» the dimensions are 8 by 8 by 2.",
    "checkTa": "«x=0», «x=6» ஆகிய முனைகளில் கன அளவு பூச்சியம்; பெட்டி உருவாகாது. «x=2»-இல் அளவுகள் 8, 8, 2.",
    "steps": [
      {
        "m": 1,
        "en": "Define the cut size and the resulting dimensions.",
        "ta": "வெட்டின் அளவையும் கிடைக்கும் பரிமாணங்களையும் வரையறுக்க.",
        "math": [
          "0<x<6",
          "l=w=12-2x,\\quad h=x"
        ]
      },
      {
        "m": 1,
        "en": "Write the volume as a function of the cut size.",
        "ta": "வெட்டு அளவின் சார்பாக கன அளவை எழுதுக.",
        "math": [
          "V(x)=x(12-2x)^2"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and factor the result.",
        "ta": "வகையிட்டு முடிவைக் காரணிப்படுத்துக.",
        "math": [
          "V'(x)=(12-2x)^2-4x(12-2x)",
          "=(12-2x)(12-6x)"
        ]
      },
      {
        "m": 1,
        "en": "Find the feasible critical point and verify the sign change.",
        "ta": "பொருந்தும் நிலைப்புள்ளியைக் கண்டு குறி மாற்றத்தை உறுதிசெய்க.",
        "math": [
          "V'(x)=0\\implies x=2,6",
          "0<x<2:\\ V'>0",
          "2<x<6:\\ V'<0"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the maximum volume and give the cut size.",
        "ta": "பெரும கன அளவையும் வெட்டின் அளவையும் காண்க.",
        "math": [
          "V(2)=2(12-4)^2=128\\ \\text{units}^3",
          "x=2\\ \\text{units}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.63": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "Parameterize every point of the unit circle by cosine and sine. Minimize and maximize squared distance instead of distance itself; this includes the whole circle without dividing by a coordinate that might be zero.",
    "planTa": "அலகு வட்டத்தின் ஒவ்வொரு புள்ளியையும் கொசைன், சைன் மூலம் துணையலகு வடிவில் எழுதுக. தொலைவின் வர்க்கத்தைச் சிறுமமாகவும் பெருமமாகவும் காண்க; பூச்சிய ஆயத்தால் வகுக்காமல் முழு வட்டத்தையும் இது உள்ளடக்குகிறது.",
    "checkEn": "The point «(1,1)» lies at distance «\\sqrt2» from the origin, and the radius is 1. The nearest and farthest distances are therefore «\\sqrt2-1» and «\\sqrt2+1» along the same line.",
    "checkTa": "«(1,1)» ஆதியிலிருந்து «\\sqrt2» தொலைவில் உள்ளது; ஆரம் 1. எனவே ஒரே கோட்டில் அருகிய மற்றும் தொலைவான தூரங்கள் «\\sqrt2-1», «\\sqrt2+1».",
    "steps": [
      {
        "m": 1,
        "en": "Represent the point on the circle and define squared distance.",
        "ta": "வட்டப் புள்ளியைத் துணையலகால் எழுதி தொலைவின் வர்க்கத்தை வரையறுக்க.",
        "math": [
          "(x,y)=(\\cos t,\\sin t)",
          "D=(x-1)^2+(y-1)^2",
          "=3-2(\\cos t+\\sin t)"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate with respect to the parameter.",
        "ta": "துணையலகைப் பொறுத்து வகையிடுக.",
        "math": [
          "D'(t)=2(\\sin t-\\cos t)",
          "D'(t)=0\\implies t=\\dfrac\\pi4,\\dfrac{5\\pi}4",
          "0\\le t<2\\pi"
        ]
      },
      {
        "m": 1,
        "en": "Classify the two candidates by the second derivative.",
        "ta": "இரண்டாம் வகைக்கெழுவால் இரு புள்ளிகளையும் வகைப்படுத்துக.",
        "math": [
          "D''(t)=2(\\cos t+\\sin t)",
          "D''(\\pi/4)=2\\sqrt2>0",
          "D''(5\\pi/4)=-2\\sqrt2<0"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the nearest point and its distance.",
        "ta": "மிக அருகிலுள்ள புள்ளியையும் தொலைவையும் காண்க.",
        "math": [
          "P=\\left(\\dfrac1{\\sqrt2},\\dfrac1{\\sqrt2}\\right)",
          "d_{\\min}=\\sqrt{3-2\\sqrt2}=\\sqrt2-1"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the farthest point and its distance.",
        "ta": "மிகத் தொலைவிலுள்ள புள்ளியையும் தொலைவையும் காண்க.",
        "math": [
          "Q=\\left(-\\dfrac1{\\sqrt2},-\\dfrac1{\\sqrt2}\\right)",
          "d_{\\max}=\\sqrt{3+2\\sqrt2}=\\sqrt2+1"
        ]
      }
    ]
  },
  "g12-ch7-example-7.64": {
    "diagram": null,
    "planEn": "Let p be the low-grade price per tonne and 2p the high-grade price, with p positive. On the intended bounded production branch both quantities are nonnegative and «x<10». The printed problem does not explicitly rule out the separate feasible branch «x>10», which must be checked before claiming a global maximum.",
    "planTa": "குறைந்த தர எஃகின் டன் விலை p, உயர்தரத்தின் விலை 2p என்க; p மிகை. நூல் கருதும் வரம்புள்ள கிளையில் இரு உற்பத்திகளும் குறையற்றவை, «x<10». «x>10» என்ற தனிக் கிளையை வினா வெளிப்படையாக விலக்கவில்லை; மீப்பெரு மதிப்பைக் கூறும் முன் அதையும் சோதிக்க வேண்டும்.",
    "checkEn": "On the bounded branch the second derivative is negative throughout, so the critical point is its unique maximum. On the other nonnegative-production branch, high-grade output diverges as x approaches 10 from above; without an extra capacity restriction there is no global maximum.",
    "checkTa": "வரம்புள்ள கிளை முழுவதும் இரண்டாம் வகைக்கெழு குறை; நிலைப்புள்ளி அக்கிளையின் தனித்த பெருமம். மற்ற குறையற்ற உற்பத்திக் கிளையில் x வலப்புறமிருந்து 10-ஐ நெருங்க உயர்தர உற்பத்தி வரம்பின்றி வளரும்; கூடுதல் உற்பத்திக் கட்டுப்பாடு இல்லையெனில் மீப்பெரு மதிப்பு இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Express receipts and simplify using the production relation.",
        "ta": "உற்பத்தித் தொடர்பால் வருவாயை எழுதிச் சுருக்குக.",
        "math": [
          "R=px+2py",
          "=p\\left(x+2\\dfrac{40-5x}{10-x}\\right)",
          "=p\\dfrac{80-x^2}{10-x}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and solve the stationary equation.",
        "ta": "வகையிட்டு நிலைப்புள்ளிச் சமன்பாட்டைத் தீர்க்க.",
        "math": [
          "R'(x)=p\\dfrac{x^2-20x+80}{(10-x)^2}",
          "R'(x)=0\\implies x=10\\pm2\\sqrt5"
        ]
      },
      {
        "m": 1,
        "en": "Select the critical point on the bounded nonnegative-production branch and test it.",
        "ta": "வரம்புள்ள குறையற்ற உற்பத்திக் கிளையில் நிலைப்புள்ளியைத் தேர்ந்தெடுத்துச் சோதிக்க.",
        "math": [
          "0\\le x\\le8",
          "x_*=10-2\\sqrt5",
          "R''(x)=-\\dfrac{40p}{(10-x)^3}<0"
        ]
      },
      {
        "m": 1,
        "en": "Find the corresponding high-grade production on that branch.",
        "ta": "அக்கிளையில் அதற்குரிய உயர்தர உற்பத்தியைப் பெறுக.",
        "math": [
          "y_*=\\dfrac{40-5(10-2\\sqrt5)}{2\\sqrt5}",
          "=5-\\sqrt5"
        ]
      },
      {
        "m": 1,
        "en": "Check the other feasible branch. State the textbook optimum conditionally; without excluding x>10 receipts are unbounded.",
        "ta": "மற்ற பொருந்தும் கிளையைச் சோதிக்க. நூலின் உகந்த மதிப்பை நிபந்தனையுடன் கூறுக; x>10 விலக்கப்படாவிட்டால் வருவாய் வரம்பற்றது.",
        "math": [
          "x>10:\\ y=5+\\dfrac{10}{x-10}",
          "\\lim_{x\\to10^+}R(x)=+\\infty"
        ]
      }
    ]
  },
  "g12-ch7-example-7.65": {
    "diagram": null,
    "planEn": "For a fixed positive area k, the side lengths are positive and one side equals k divided by the other. Express perimeter using one side, differentiate, and prove that the stationary value is a global minimum.",
    "planTa": "நிலையான மிகை பரப்பு k-க்கு பக்க நீளங்கள் மிகை; ஒரு பக்கம் மற்ற பக்கத்தால் k-ஐ வகுத்த மதிப்பு. சுற்றளவை ஒரு மாறியில் எழுதி வகையிட்டு நிலை மதிப்பு மீச்சிறு சிறுமம் என நிறுவுக.",
    "checkEn": "The perimeter tends to infinity when x tends to zero or infinity. Strict positivity of the second derivative shows the only stationary number is the global minimizer.",
    "checkTa": "x பூச்சியத்தையோ முடிவிலியையோ நெருங்க சுற்றளவு முடிவிலியை நெருங்குகிறது. இரண்டாம் வகைக்கெழு எங்கும் மிகை; ஒரே நிலை எண் மீச்சிறு சிறுமத்தைத் தருகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Let the side lengths be positive and use the fixed area.",
        "ta": "பக்க நீளங்கள் மிகை எனக் கொண்டு நிலையான பரப்பைப் பயன்படுத்துக.",
        "math": [
          "xy=k>0,\\quad y=\\dfrac{k}{x}",
          "x>0"
        ]
      },
      {
        "m": 1,
        "en": "Express and differentiate the perimeter.",
        "ta": "சுற்றளவை எழுதி வகையிடுக.",
        "math": [
          "P(x)=2\\left(x+\\dfrac{k}{x}\\right)",
          "P'(x)=2\\left(1-\\dfrac{k}{x^2}\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Solve the stationary equation and keep the positive root.",
        "ta": "நிலைச் சமன்பாட்டைத் தீர்த்து மிகை மூலத்தைத் தேர்க.",
        "math": [
          "x^2=k\\implies x=\\sqrt k"
        ]
      },
      {
        "m": 1,
        "en": "Verify strict convexity, establishing the global minimum.",
        "ta": "கண்டிப்பான மேல்நோக்கிக் குழிவைச் சோதித்து மீச்சிறு சிறுமத்தை நிறுவுக.",
        "math": [
          "P''(x)=\\dfrac{4k}{x^3}>0"
        ]
      },
      {
        "m": 1,
        "en": "Recover the equal second side and the least perimeter.",
        "ta": "சமமான இரண்டாம் பக்கத்தையும் குறைந்த சுற்றளவையும் காண்க.",
        "math": [
          "y=\\dfrac{k}{\\sqrt k}=\\sqrt k=x",
          "P_{\\min}=4\\sqrt k"
        ]
      }
    ]
  },
  "g12-ch7-example-7.66": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "A vertical asymptote is a line approached when the function grows without bound near a finite input. A horizontal asymptote is found from limits at positive and negative infinity. Check both sides of the excluded input.",
    "planTa": "ஒரு முடிவுற்ற உள்ளீட்டிற்கு அருகில் சார்பின் மதிப்பு வரம்பின்றி வளரும்போது செங்குத்துத் தொலைத்தொடுகோடு கிடைக்கும். மிகை, குறை முடிவிலிகளிலுள்ள எல்லைகள் கிடைமட்டத் தொலைத்தொடுகோட்டைத் தரும். விலக்கப்பட்ட உள்ளீட்டின் இருபுறமும் சோதிக்க.",
    "checkEn": "Neither axis is crossed by this reciprocal function. Its two branches lie in the first and third quadrants; the graph approaches both axes.",
    "checkTa": "தலைகீழிச் சார்பு எந்த அச்சையும் வெட்டாது. அதன் இரு கிளைகள் முதல், மூன்றாம் காற்பகுதிகளில் உள்ளன; இரு அச்சுகளையும் நெருங்குகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "The domain excludes zero. Evaluate the two one-sided limits at zero.",
        "ta": "சார்பகத்தில் பூச்சியம் இல்லை. பூச்சியத்தில் இரு ஒருபக்க எல்லைகளைக் காண்க.",
        "math": [
          "\\lim_{x\\to0^+}\\dfrac1x=+\\infty",
          "\\lim_{x\\to0^-}\\dfrac1x=-\\infty",
          "x=0\\quad\\text{(vertical)}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the limits at infinity and identify the horizontal asymptote.",
        "ta": "முடிவிலிகளில் எல்லைகளைக் கண்டு கிடைமட்டத் தொலைத்தொடுகோட்டை எழுதுக.",
        "math": [
          "\\lim_{x\\to+\\infty}\\dfrac1x=0",
          "\\lim_{x\\to-\\infty}\\dfrac1x=0",
          "y=0\\quad\\text{(horizontal)}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.67": {
    "diagram": null,
    "figureRequired": true,
    "historical": {
      "session": "March 2025",
      "question": "25",
      "marks": 2
    },
    "planEn": "The numerator has degree two and the denominator degree one, so divide to express the function as a linear polynomial plus a remainder. If the remainder tends to zero at both infinities, the line is the slant asymptote.",
    "planTa": "தொகுதியின் படி இரண்டு, பகுதியின் படி ஒன்று. வகுத்து சார்பை நேரியல் கோவையும் மீதியும் கொண்ட வடிவில் எழுதுக. இரு முடிவிலிகளிலும் மீதி பூச்சியத்தை நெருங்கினால் அக்கோடு சாய்ந்த தொலைத்தொடுகோடு.",
    "checkEn": "Multiplication verifies that «(x+5)(x-11)+62» equals the original numerator. The difference from the line tends to zero on both ends; the graph also has a vertical asymptote «x=-5».",
    "checkTa": "«(x+5)(x-11)+62» மூலத் தொகுதிக்குச் சமம் எனப் பெருக்கிச் சரிபார்க்கலாம். கோட்டிற்கும் வளைவரைக்கும் இடையேயான வேறுபாடு இரு முடிவுகளிலும் பூச்சியத்தை நெருங்குகிறது. «x=-5» செங்குத்துத் தொலைத்தொடுகோடும் ஆகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Divide the numerator by x+5 and retain the remainder.",
        "ta": "தொகுதியை x+5-ஆல் வகுத்து மீதியையும் எழுதுக.",
        "math": [
          "x^2-6x+7=(x+5)(x-11)+62",
          "f(x)=x-11+\\dfrac{62}{x+5}"
        ]
      },
      {
        "m": 1,
        "en": "Show that the difference between the curve and the linear quotient tends to zero. State the slant asymptote.",
        "ta": "வளைவரைக்கும் நேரியல் ஈவிற்கும் இடையேயான வேறுபாடு பூச்சியத்தை நெருங்குவதை நிறுவி சாய்ந்த தொலைத்தொடுகோட்டை எழுதுக.",
        "math": [
          "\\lim_{x\\to\\pm\\infty}\\bigl(f(x)-(x-11)\\bigr)",
          "=\\lim_{x\\to\\pm\\infty}\\dfrac{62}{x+5}=0",
          "\\boxed{y=x-11}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.68": {
    "diagram": null,
    "figureRequired": true,
    "planEn": "Factor the denominator to locate possible vertical asymptotes. Confirm that the numerator is not zero there. Compare the highest powers of x to find the horizontal asymptote at both infinities.",
    "planTa": "பகுதியைக் காரணிப்படுத்தி செங்குத்துத் தொலைத்தொடுகோடுகள் அமையக்கூடிய இடங்களைக் காண்க. அங்கு தொகுதி பூச்சியமல்ல எனச் சரிபார்க்க. இரு முடிவிலிகளிலும் கிடைமட்டத் தொலைத்தொடுகோட்டைக் காண அதிகபட்ச அடுக்குகளை ஒப்பிடுக.",
    "checkEn": "The function is even. It can also be written as «2+\\dfrac{24}{x^2-16}», which directly confirms the horizontal line and the two poles.",
    "checkTa": "சார்பு இரட்டைச் சார்பு. இதை «2+\\dfrac{24}{x^2-16}» என எழுதினால் கிடைமட்டக் கோடும் இரு செங்குத்துத் தொலைத்தொடுகோடுகளும் தெளிவாகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Factor the denominator and evaluate the numerator at the two excluded inputs.",
        "ta": "பகுதியைக் காரணிப்படுத்தி விலக்கப்பட்ட இரு உள்ளீடுகளில் தொகுதியை மதிப்பிடுக.",
        "math": [
          "x^2-16=(x-4)(x+4)",
          "2(\\pm4)^2-8=24\\ne0"
        ]
      },
      {
        "m": 1,
        "en": "Check the one-sided behavior; the quotient diverges at each pole.",
        "ta": "ஒருபக்க எல்லைகளைச் சரிபார்க்க; இரு புள்ளிகளிலும் விகிதம் முடிவிலியை அடைகிறது.",
        "math": [
          "\\lim_{x\\to-4^-}f(x)=+\\infty",
          "\\lim_{x\\to-4^+}f(x)=-\\infty",
          "\\lim_{x\\to4^-}f(x)=-\\infty",
          "\\lim_{x\\to4^+}f(x)=+\\infty"
        ]
      },
      {
        "m": 1,
        "en": "Divide numerator and denominator by x squared and evaluate both limits.",
        "ta": "தொகுதி, பகுதியை x-ன் வர்க்கத்தால் வகுத்து இரு எல்லைகளையும் மதிப்பிடுக.",
        "math": [
          "\\lim_{x\\to\\pm\\infty}\\dfrac{2-8/x^2}{1-16/x^2}=2",
          "\\boxed{x=-4,\\quad x=4,\\quad y=2}"
        ]
      }
    ]
  },
  "g12-ch7-example-7.69": {
    "diagram": null,
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 5
    },
    "planEn": "A quadratic curve can be sketched from intercepts, domain, stationary point, second derivative, and end behavior. Find the vertex first and use it to determine the range and axis of symmetry.",
    "planTa": "இருபடி வளைவரையை வெட்டுப்புள்ளிகள், சார்பகம், நிலைப்புள்ளி, இரண்டாம் வகைக்கெழு, இறுதி நடத்தை மூலம் வரையலாம். முனைப்புள்ளியைக் கண்டு வீச்சகத்தையும் சமச்சீர் அச்சையும் தீர்மானிக்க.",
    "checkEn": "Completing the square gives «f(x)=(x-\\frac12)^2-\\frac{25}{4}». This independently confirms the minimum and symmetry about «x=\\dfrac12». There is no inflection point or asymptote.",
    "checkTa": "வர்க்கத்தை நிறைவு செய்ய «f(x)=(x-\\frac12)^2-\\frac{25}{4}» கிடைக்கிறது. இது சிறுமத்தையும் «x=\\dfrac12» சமச்சீர் அச்சையும் உறுதி செய்கிறது. வளைவு மாற்றப்புள்ளியோ தொலைத்தொடுகோடோ இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "The polynomial has domain all real numbers. Factor to find the intercepts.",
        "ta": "பல்லுறுப்புக் கோவையின் சார்பகம் அனைத்து மெய்யெண்கள். காரணிப்படுத்தி வெட்டுப்புள்ளிகளைக் காண்க.",
        "math": [
          "f(x)=(x-3)(x+2)",
          "(-2,0),\\quad(3,0),\\quad(0,-6)"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and locate the stationary point.",
        "ta": "வகையிட்டு நிலைப்புள்ளியைக் காண்க.",
        "math": [
          "f'(x)=2x-1",
          "f'(x)=0\\implies x=\\dfrac12"
        ]
      },
      {
        "m": 1,
        "en": "Use the second derivative and evaluate the minimum value.",
        "ta": "இரண்டாம் வகைக்கெழுவைப் பயன்படுத்திச் சிறும மதிப்பைக் காண்க.",
        "math": [
          "f''(x)=2>0",
          "f\\left(\\dfrac12\\right)=-\\dfrac{25}{4}",
          "V=\\left(\\dfrac12,-\\dfrac{25}{4}\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Determine decreasing and increasing intervals and the range.",
        "ta": "இறங்கும், ஏறும் இடைவெளிகளையும் வீச்சகத்தையும் காண்க.",
        "math": [
          "f'(x)<0:\\ x<\\dfrac12",
          "f'(x)>0:\\ x>\\dfrac12",
          "\\text{Range}=\\left[-\\dfrac{25}{4},\\infty\\right)"
        ]
      },
      {
        "m": 1,
        "en": "The parabola opens upwards everywhere. Sketch it using its axis and marked points; there are no asymptotes or inflection points.",
        "ta": "பரவளையம் எங்கும் மேல்நோக்கித் திறக்கிறது. சமச்சீர் அச்சையும் குறித்த புள்ளிகளையும் கொண்டு வரைக; தொலைத்தொடுகோடுகளும் வளைவு மாற்றப்புள்ளிகளும் இல்லை.",
        "math": [
          "x=\\dfrac12",
          "f(x)\\to+\\infty\\quad(x\\to\\pm\\infty)"
        ]
      }
    ]
  },
  "g12-ch7-example-7.70": {
    "diagram": null,
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 5
    },
    "planEn": "For the cubic, factor for intercepts and use the first derivative to locate both stationary points. Use the second derivative to classify them and locate the change of concavity. Then use the cubic end behavior to draw the graph.",
    "planTa": "முப்படிக் கோவைக்கு காரணிப்படுத்தி வெட்டுப்புள்ளிகளைக் காண்க. முதல் வகைக்கெழுவால் இரு நிலைப்புள்ளிகளையும் கண்டறிக. இரண்டாம் வகைக்கெழுவால் அவற்றை வகைப்படுத்தி குழிவு மாறும் புள்ளியைக் காண்க. இறுதி நடத்தையுடன் வரைபடத்தை வரைக.",
    "checkEn": "The discriminant of the quadratic factor is «-3», so 3 is the only real zero. The local maximum is still negative; the graph cannot cross the x-axis there.",
    "checkTa": "இருபடிக் காரணியின் வேறுபாட்டுக் காட்டி «-3». ஆகவே 3 மட்டுமே மெய் மூலம். இடஞ்சார்ந்த பெருமமும் எதிர்மம்; அங்கு வளைவரை x அச்சை வெட்டாது.",
    "steps": [
      {
        "m": 1,
        "en": "Factor the polynomial and find intercepts; domain and range are both real numbers.",
        "ta": "காரணிப்படுத்தி வெட்டுப்புள்ளிகளைக் காண்க; சார்பகமும் வீச்சகமும் மெய்யெண்கள்.",
        "math": [
          "f(x)=(x-3)(x^2+3x+3)",
          "\\Delta=9-12=-3",
          "(3,0),\\quad(0,-9)"
        ]
      },
      {
        "m": 1,
        "en": "Find the stationary inputs and second derivative.",
        "ta": "நிலை உள்ளீடுகளையும் இரண்டாம் வகைக்கெழுவையும் காண்க.",
        "math": [
          "f'(x)=3(x^2-2)=0",
          "x=\\pm\\sqrt2",
          "f''(x)=6x"
        ]
      },
      {
        "m": 1,
        "en": "Classify the two stationary points and evaluate their heights.",
        "ta": "இரு நிலைப்புள்ளிகளையும் வகைப்படுத்தி உயர மதிப்புகளைக் காண்க.",
        "math": [
          "f''(-\\sqrt2)<0,\\quad f''(\\sqrt2)>0",
          "\\text{Max: }(-\\sqrt2,4\\sqrt2-9)",
          "\\text{Min: }(\\sqrt2,-4\\sqrt2-9)"
        ]
      },
      {
        "m": 1,
        "en": "Determine the intervals of monotonicity and concavity. The second derivative changes sign at zero.",
        "ta": "ஏறும், இறங்கும் மற்றும் குழிவு இடைவெளிகளைக் காண்க. இரண்டாம் வகைக்கெழு பூச்சியத்தில் குறி மாறுகிறது.",
        "math": [
          "f'>0:\\ x<-\\sqrt2,\\ x>\\sqrt2",
          "f'<0:\\ -\\sqrt2<x<\\sqrt2",
          "f''<0:\\ x<0",
          "f''>0:\\ x>0",
          "I=(0,-9)"
        ]
      },
      {
        "m": 1,
        "en": "Sketch using the intercepts, two extrema, inflection point and end behavior. There are no asymptotes.",
        "ta": "வெட்டுப்புள்ளிகள், அறுதி மதிப்புகள், வளைவு மாற்றப்புள்ளி, இறுதி நடத்தை கொண்டு வரைக. தொலைத்தொடுகோடுகள் இல்லை.",
        "math": [
          "\\lim_{x\\to-\\infty}f(x)=-\\infty",
          "\\lim_{x\\to+\\infty}f(x)=+\\infty"
        ]
      }
    ]
  },
  "g12-ch7-example-7.71": {
    "diagram": null,
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 5
    },
    "planEn": "Exclude the zero of the denominator first. Polynomial division exposes the slant asymptote, and the derivative shows the behavior on each connected part of the domain. A discontinuity is not an extremum or inflection point.",
    "planTa": "முதலில் பகுதியின் பூச்சியத்தைச் சார்பகத்திலிருந்து நீக்குக. பல்லுறுப்பு வகுத்தல் சாய்ந்த தொலைத்தொடுகோட்டைக் காட்டும்; வகைக்கெழு சார்பகத்தின் ஒவ்வொரு இடைவெளியிலும் நடத்தையைத் தரும். தொடர்ச்சியற்ற புள்ளி அறுதி மதிப்போ வளைவு மாற்றப்புள்ளியோ அல்ல.",
    "checkEn": "The numerator of the first derivative equals «(x-1)^2+2», which is positive. Both branches increase, and the graph tends toward the slant line far from the pole. The left branch alone covers all real y values.",
    "checkTa": "முதல் வகைக்கெழுவின் தொகுதி «(x-1)^2+2»; அது மிகை. இரு கிளைகளும் ஏறுகின்றன; தொலைவில் சாய்ந்த கோட்டை நெருங்குகின்றன. இடது கிளை மட்டுமே அனைத்து மெய் y மதிப்புகளையும் அடைகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find the domain and intercepts by factoring the numerator.",
        "ta": "தொகுதியைக் காரணிப்படுத்தி சார்பகத்தையும் வெட்டுப்புள்ளிகளையும் காண்க.",
        "math": [
          "D=\\mathbb R\\setminus\\{1\\}",
          "f(x)=\\dfrac{x(x-3)}{x-1}",
          "(0,0),\\quad(3,0)"
        ]
      },
      {
        "m": 1,
        "en": "Divide the polynomials to identify the slant line and pole.",
        "ta": "பல்லுறுப்புகளை வகுத்துச் சாய்ந்த கோட்டையும் செங்குத்துத் தொலைத்தொடுகோட்டையும் காண்க.",
        "math": [
          "f(x)=x-2-\\dfrac2{x-1}",
          "x=1,\\quad y=x-2",
          "\\lim_{x\\to1^-}f(x)=+\\infty",
          "\\lim_{x\\to1^+}f(x)=-\\infty"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and check monotonicity. There are no stationary points in the domain.",
        "ta": "வகையிட்டு ஒருதிசைத் தன்மையைச் சோதிக்க. சார்பகத்தில் நிலைப்புள்ளிகள் இல்லை.",
        "math": [
          "f'(x)=1+\\dfrac2{(x-1)^2}>0",
          "(-\\infty,1),\\quad(1,\\infty)"
        ]
      },
      {
        "m": 1,
        "en": "Use the second derivative to establish concavity and the absence of an inflection point.",
        "ta": "இரண்டாம் வகைக்கெழுவைப் பயன்படுத்திக் குழிவையும் வளைவு மாற்றப்புள்ளி இல்லாததையும் நிறுவுக.",
        "math": [
          "f''(x)=-\\dfrac4{(x-1)^3}",
          "f''>0:\\ x<1",
          "f''<0:\\ x>1"
        ]
      },
      {
        "m": 1,
        "en": "Sketch two increasing branches with the given intercepts and asymptotes. The left branch spans every real height, so the range is all real numbers.",
        "ta": "வெட்டுப்புள்ளிகள், தொலைத்தொடுகோடுகளுடன் இரு ஏறும் கிளைகளை வரைக. இடது கிளை அனைத்து மெய் உயரங்களையும் அடைவதால் வீச்சகம் அனைத்து மெய்யெண்கள்.",
        "math": [
          "\\lim_{x\\to-\\infty}f(x)=-\\infty",
          "\\lim_{x\\to1^-}f(x)=+\\infty"
        ]
      }
    ]
  },
  "g12-ch7-example-7.72": {
    "diagram": null,
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 5
    },
    "planEn": "The rational function has two excluded inputs, creating three branches. Check odd symmetry, intercept, derivative signs, second derivative signs and the limits at the poles and at infinity. Only a point in the domain can be an inflection point.",
    "planTa": "விகிதமுறு சார்பில் இரு விலக்கப்பட்ட உள்ளீடுகள் உள்ளதால் மூன்று கிளைகள் உருவாகின்றன. ஒற்றைச் சமச்சீர் தன்மை, வெட்டுப்புள்ளி, வகைக்கெழுக்களின் குறிகள், தொலைத்தொடுகோட்டு எல்லைகள் ஆகியவற்றைச் சோதிக்க. சார்பகத்திலுள்ள புள்ளி மட்டுமே வளைவு மாற்றப்புள்ளியாகும்.",
    "checkEn": "The middle branch decreases continuously from positive infinity to negative infinity, so the range is all real numbers. The curve is symmetric about the origin, and the only inflection point is the origin, not either pole.",
    "checkTa": "நடுக் கிளை மிகை முடிவிலியிலிருந்து குறை முடிவிலி வரை தொடர்ச்சியாக இறங்குவதால் வீச்சகம் அனைத்து மெய்யெண்கள். வளைவரை ஆதியைப் பொறுத்துச் சமச்சீரானது; வளைவு மாற்றப்புள்ளி ஆதி மட்டுமே, விலக்கப்பட்ட முனைகள் அல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "Find the domain, intercept and symmetry.",
        "ta": "சார்பகம், வெட்டுப்புள்ளி, சமச்சீர்த் தன்மையைக் காண்க.",
        "math": [
          "D=\\mathbb R\\setminus\\{-1,1\\}",
          "f(0)=0,\\quad f(-x)=-f(x)",
          "O=(0,0)"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and check all three monotonic intervals; no stationary points occur.",
        "ta": "வகையிட்டு மூன்று ஒருதிசை இடைவெளிகளையும் சோதிக்க; நிலைப்புள்ளிகள் இல்லை.",
        "math": [
          "f'(x)=-\\dfrac{3(x^2+1)}{(x^2-1)^2}<0",
          "(-\\infty,-1),\\ (-1,1),\\ (1,\\infty)"
        ]
      },
      {
        "m": 1,
        "en": "Find the second derivative and the intervals of concavity. Its sign changes at the origin.",
        "ta": "இரண்டாம் வகைக்கெழுவையும் குழிவு இடைவெளிகளையும் காண்க; ஆதியில் அதன் குறி மாறுகிறது.",
        "math": [
          "f''(x)=\\dfrac{6x(x^2+3)}{(x^2-1)^3}",
          "f''<0:\\ (-\\infty,-1),\\ (0,1)",
          "f''>0:\\ (-1,0),\\ (1,\\infty)",
          "I=(0,0)"
        ]
      },
      {
        "m": 1,
        "en": "Find the horizontal asymptote and one-sided limits at both poles.",
        "ta": "கிடைமட்டத் தொலைத்தொடுகோட்டையும் இரு விலக்கப்பட்ட புள்ளிகளின் ஒருபக்க எல்லைகளையும் காண்க.",
        "math": [
          "\\lim_{x\\to\\pm\\infty}f(x)=0",
          "\\lim_{x\\to-1^-}f(x)=-\\infty",
          "\\lim_{x\\to-1^+}f(x)=+\\infty",
          "\\lim_{x\\to1^-}f(x)=-\\infty",
          "\\lim_{x\\to1^+}f(x)=+\\infty"
        ]
      },
      {
        "m": 1,
        "en": "Sketch three decreasing branches with the asymptotes and the inflection point. The middle branch covers every real height.",
        "ta": "தொலைத்தொடுகோடுகளையும் வளைவு மாற்றப்புள்ளியையும் கொண்டு மூன்று இறங்கும் கிளைகளை வரைக. நடுக் கிளை அனைத்து மெய் உயரங்களையும் அடையும்.",
        "math": [
          "\\boxed{x=-1,\\quad x=1,\\quad y=0}",
          "\\text{Range}=\\mathbb R"
        ]
      }
    ]
  },
  "g12-ch7-ex7.1-q1-i": {
    "diagram": null,
    "planEn": "The given distance from the origin is «s(t)=2t^2+3t». The question compares readings at two different times, so use the slope of the secant through those readings.",
    "planTa": "ஆதியிலிருந்து உள்ள தொலைவு «s(t)=2t^2+3t». இரு நேரங்களில் உள்ள நிலைகளை வினா ஒப்பிடுவதால் அவற்றை இணைக்கும் வெட்டுக்கோட்டின் சாய்வைக் காண்க.",
    "checkEn": "Factor the difference of the squares before inserting the times. The secant slope simplifies to «2(6+3)+3=21», with units metres per second.",
    "checkTa": "நேரங்களைப் பிரதியிடும் முன் வர்க்கங்களின் வேறுபாட்டைக் காரணிப்படுத்துக. வெட்டுக்கோட்டின் சாய்வு «2(6+3)+3=21» மீட்டர்/வினாடி எனக் கிடைக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find both positions from the distance law.",
        "ta": "தொலைவுச் சார்பிலிருந்து இரு நிலைகளையும் காண்க.",
        "math": [
          "s(3)=2(3)^2+3(3)=27",
          "s(6)=2(6)^2+3(6)=90"
        ]
      },
      {
        "m": 1,
        "en": "Divide the change in position by the elapsed time.",
        "ta": "நிலை மாற்றத்தைக் கடந்த நேரத்தால் வகுக்கவும்.",
        "math": [
          "v_{\\mathrm{avg}}=\\dfrac{90-27}{6-3}=21\\ \\mathrm{m\\,s^{-1}}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.1-q1-ii": {
    "diagram": null,
    "planEn": "Use the same distance law, but now find the tangent slope separately at three and six seconds. This requires keeping time variable until after differentiation.",
    "planTa": "அதே தொலைவுச் சார்பில் மூன்று, ஆறு வினாடிகளில் தொடுகோட்டுச் சாய்வைத் தனித்தனியாகக் காண்க. வகையிட்ட பின்பே நேரத்தைப் பிரதியிட வேண்டும்.",
    "checkEn": "The difference quotient at time «t» is «4t+3+2h». Its limit as «h\\to0» gives the two positive velocities directly.",
    "checkTa": "«t» நேரத்தில் வேறுபாட்டு ஈவு «4t+3+2h». «h\\to0» எனும் எல்லையில் இரு நேர்மத் திசைவேகங்களும் கிடைக்கின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Set up the rate calculation for the quantities in the question.",
        "ta": "வினாவில் உள்ள அளவுகளின் மாறுவீதக் கணக்கை அமைக்கவும்.",
        "math": [
          "v(t)=s^{\\prime}(t)=4t+3",
          "v(3)=15,\\quad v(6)=27"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the requested quantity at the stated conditions.",
        "ta": "கொடுத்த நிபந்தனைகளில் கேட்ட அளவை மதிப்பிடுக.",
        "math": [
          "v(3)=15,\\quad v(6)=27\\quad(\\mathrm{m\\,s^{-1}})"
        ]
      }
    ]
  },
  "g12-ch7-ex7.1-q2-i": {
    "diagram": null,
    "planEn": "The formula gives the downward distance from release. At impact that distance equals the height of the cliff. Solve for the elapsed time.",
    "planTa": "விடுபட்ட இடத்திலிருந்து கீழ்நோக்கிய தொலைவைச் சூத்திரம் தருகிறது. தரையைத் தொடும்போது அது பாறையின் உயரத்திற்குச் சமம். கடந்த நேரத்தைக் காண்க.",
    "checkEn": "At five seconds the model gives «16(5)^2=400» feet. Since the distance increases for positive time, this is the first contact with the ground.",
    "checkTa": "ஐந்து வினாடிகளில் தொலைவு «16(5)^2=400» அடி. நேர்ம நேரத்தில் தொலைவு அதிகரிப்பதால் இதுவே முதலில் தரையைத் தொடும் கணம்.",
    "steps": [
      {
        "m": 1,
        "en": "The camera reaches the ground after falling the full 400 feet.",
        "ta": "புகைப்படக் கருவி 400 அடி முழுவதும் விழுந்த பிறகு தரையைத் தொடுகிறது.",
        "math": [
          "16t^2=400",
          "t^2=25"
        ]
      },
      {
        "m": 1,
        "en": "The fall lasts 5 seconds.",
        "ta": "விழுவதற்கு 5 வினாடிகள் ஆகும்.",
        "math": [
          "t=\\sqrt{25}=5\\ \\mathrm{s}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.1-q2-ii": {
    "diagram": null,
    "planEn": "The fall lasts five seconds, so the final two seconds start at three seconds. Divide the distance gained during this interval by its length.",
    "planTa": "வீழ்ச்சி ஐந்து வினாடிகள் நீடிக்கிறது. எனவே இறுதி இரு வினாடிகள் மூன்றாம் வினாடியில் தொடங்குகின்றன. அந்த இடைவெளியில் கடந்த தொலைவை அதன் கால அளவால் வகுக்கவும்.",
    "checkEn": "Using the difference of squares, the average is «16(5+3)=128» feet per second. This also equals the instantaneous velocity at four seconds under the constant-acceleration model.",
    "checkTa": "வர்க்கங்களின் வேறுபாட்டின்படி சராசரி «16(5+3)=128» அடி/வினாடி. மாறா முடுக்க மாதிரியில் இது நான்காம் வினாடியின் கணநேரத் திசைவேகத்திற்கும் சமம்.",
    "steps": [
      {
        "m": 2,
        "en": "The last two seconds run from three to five. Find the change in distance.",
        "ta": "இறுதி இரு வினாடிகள் மூன்று முதல் ஐந்து வரை. தொலைவு மாற்றத்தைக் காண்க.",
        "math": [
          "s(3)=144,\\quad s(5)=400",
          "\\Delta s=400-144=256"
        ]
      },
      {
        "m": 1,
        "en": "Divide the downward displacement by the length of the final interval.",
        "ta": "கீழ்நோக்கிய இடப்பெயர்ச்சியை இறுதி இடைவெளியின் கால அளவால் வகுக்கவும்.",
        "math": [
          "v_{\\mathrm{avg}}=\\dfrac{256}{5-3}=128\\ \\mathrm{ft\\,s^{-1}}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.1-q2-iii": {
    "diagram": null,
    "planEn": "Use the instant of impact found from the full drop. The speed immediately before contact comes from the slope of the distance function at that time.",
    "planTa": "முழு வீழ்ச்சித் தொலைவிலிருந்து தரையைத் தொடும் நேரத்தைக் காண்க. தொடுவதற்கு முந்தைய வேகம் அந்த நேரத்தில் தொலைவுச் சார்பின் சாய்வாகும்.",
    "checkEn": "Compute the average downward rate on the last «h» seconds. It is «16(10-h)», which tends to 160 as the interval shrinks.",
    "checkTa": "இறுதி «h» வினாடிகளின் சராசரிக் கீழ்நோக்கிய வீதம் «16(10-h)». இடைவெளி சுருங்கும்போது அது 160-ஐ அணுகுகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate the downward position and substitute the impact time.",
        "ta": "கீழ்நோக்கிய நிலையை வகையிட்டு தரையைத் தொடும் நேரத்தைப் பிரதியிடுக.",
        "math": [
          "v(t)=32t",
          "v(5)=160"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the requested quantity at the stated conditions.",
        "ta": "கொடுத்த நிபந்தனைகளில் கேட்ட அளவை மதிப்பிடுக.",
        "math": [
          "v(5)=160\\ \\mathrm{ft\\,s^{-1}}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.1-q3-i": {
    "diagram": null,
    "planEn": "The cubic gives signed position. The sign of its derivative tells the direction of motion. Find times at which that sign changes.",
    "planTa": "முப்படிச் சார்பு குறியுள்ள நிலையைக் கொடுக்கிறது. அதன் வகைக்கெழுவின் குறி இயக்கத் திசையைக் காட்டும். அக்குறி மாறும் நேரங்களைக் காண்க.",
    "checkEn": "The velocities at «0,\\ \\dfrac32,\\ 3» are respectively positive, negative, and positive. The only roots separating these intervals are one and two.",
    "checkTa": "«0,\\ \\dfrac32,\\ 3» நேரங்களில் திசைவேகக் குறிகள் முறையே நேர்மம், எதிர்மம், நேர்மம். அவற்றைப் பிரிக்கும் மூலங்கள் ஒன்று, இரண்டு மட்டுமே.",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate and factor. Check the sign in each interval separated by the roots.",
        "ta": "வகையிட்டு காரணிப்படுத்துக. மூலங்களால் பிரியும் ஒவ்வொரு இடைவெளியிலும் குறியைச் சரிபார்க்கவும்.",
        "math": [
          "v(t)=6t^2-18t+12",
          "v(t)=6(t-1)(t-2)"
        ]
      },
      {
        "m": 1,
        "en": "The direction changes at 1 and 2 seconds.",
        "ta": "திசை 1, 2 வினாடிகளில் மாறுகிறது.",
        "math": [
          "\\begin{aligned}0<t<1 &: v(t)>0\\\\1<t<2 &: v(t)<0\\\\t>2 &: v(t)>0\\end{aligned}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.1-q3-ii": {
    "diagram": null,
    "planEn": "Find the signed position at the start, the finish, and each turn. Because the direction is fixed on each segment, its travelled distance is the magnitude of its displacement.",
    "planTa": "தொடக்கம், முடிவு, ஒவ்வொரு திருப்பத்திலும் குறியுள்ள நிலையைக் காண்க. ஒவ்வொரு பகுதியிலும் திசை மாறாததால் கடந்த தொலைவு இடப்பெயர்ச்சியின் தனிமதிப்பு.",
    "checkEn": "The net displacement is 32, and the reversed segment has length one. Counting that segment in both the outward total and the return adds two, giving 34.",
    "checkTa": "நிகர இடப்பெயர்ச்சி 32. எதிர்த்திசையில் கடந்த பகுதியின் நீளம் ஒன்று. அதன் இருமடங்கைச் சேர்த்தால் மொத்தத் தொலைவு 34.",
    "steps": [
      {
        "m": 2,
        "en": "Split the motion at the direction changes. Evaluate the position at the endpoints and at both turning times.",
        "ta": "திசை மாறும் நேரங்களில் இயக்கத்தைப் பிரிக்கவும். தொடக்க, இறுதி நேரங்களிலும் இரு திருப்ப நேரங்களிலும் நிலையைக் கணக்கிடுக.",
        "math": [
          "s(0)=-4,\\quad s(1)=1",
          "s(2)=0,\\quad s(4)=28"
        ]
      },
      {
        "m": 2,
        "en": "Add the absolute position changes.",
        "ta": "நிலை மாற்றங்களின் தனிமதிப்புகளைக் கூட்டுக.",
        "math": [
          "|1-(-4)|+|0-1|+|28-0|",
          "=5+1+28=34"
        ]
      },
      {
        "m": 1,
        "en": "The total distance is 34 units.",
        "ta": "மொத்தம் பயணித்த தூரம் 34 அலகுகள்.",
        "math": [
          "D=5+1+28=34"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.1-q3-iii": {
    "diagram": null,
    "planEn": "The instants of rest are the roots of velocity. At each such instant, find the rate at which velocity itself changes.",
    "planTa": "திசைவேகத்தின் மூலங்கள் ஓய்வு நேரங்கள். ஒவ்வொரு நேரத்திலும் திசைவேகம் மாறும் வீதத்தைக் காண்க.",
    "checkEn": "Near the first root velocity changes from positive to negative, and near the second it changes from negative to positive. These signs agree with the accelerations «-6» and «6».",
    "checkTa": "முதல் மூலத்தில் திசைவேகம் நேர்மத்திலிருந்து எதிர்மத்திற்கும், இரண்டாம் மூலத்தில் எதிர்மத்திலிருந்து நேர்மத்திற்கும் மாறுகிறது. இவை «-6», «6» முடுக்கக் குறிகளுடன் பொருந்துகின்றன.",
    "steps": [
      {
        "m": 2,
        "en": "The velocity is zero at 1 and 2 seconds. Differentiate the velocity to get acceleration.",
        "ta": "திசைவேகம் 1, 2 வினாடிகளில் பூச்சியம். திசைவேகத்தை வகையிட்டு முடுக்கத்தைக் காண்க.",
        "math": [
          "a(t)=v^{\\prime}(t)=12t-18",
          "a(1)=-6,\\quad a(2)=6"
        ]
      },
      {
        "m": 1,
        "en": "Accelerations at 1 and 2 seconds are −6 and 6 length units per second squared, respectively.",
        "ta": "1, 2 வினாடிகளில் முடுக்கங்கள் முறையே வினாடி வர்க்கத்திற்கு −6, 6 நீள அலகுகள்.",
        "math": []
      }
    ]
  },
  "g12-ch7-ex7.1-q4": {
    "diagram": null,
    "planEn": "The input is the side length and the output is the cube's volume. Find the local change in volume per unit increase in side length at five units.",
    "planTa": "உள்ளீடு பக்க நீளம். வெளியீடு கனசதுரத்தின் கன அளவு. பக்க நீளம் ஐந்து அலகாகும்போது ஓர் அலகு நீள மாற்றத்திற்கான உள்ளூர் கன அளவு மாற்றத்தைக் காண்க.",
    "checkEn": "Expanding «(5+h)^3» gives a linear term «75h». Dividing the volume increment by «h» and taking its limit recovers 75.",
    "checkTa": "«(5+h)^3» விரிவில் நேரியல் உறுப்பு «75h». கன அளவு மாற்றத்தை «h»-ஆல் வகுத்து எல்லை கண்டால் 75 கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the power rule to the volume and substitute the side length.",
        "ta": "கன அளவிற்கு அடுக்கு விதியைப் பயன்படுத்திப் பக்க நீளத்தைப் பிரதியிடுக.",
        "math": [
          "\\dfrac{dV}{dx}=3x^2",
          "\\left.\\dfrac{dV}{dx}\\right|_{x=5}=75"
        ]
      },
      {
        "m": 1,
        "en": "The rate is 75 cubic units per unit length.",
        "ta": "மாறுவீதம் ஓர் நீள அலகிற்கு 75 கன அலகுகள்.",
        "math": [
          "V'(5)=75"
        ]
      }
    ]
  },
  "g12-ch7-ex7.1-q5": {
    "diagram": null,
    "planEn": "The mass is «m(x)=\\sqrt{3x}». Differentiate with respect to length and evaluate the result at the two specified positive lengths.",
    "planTa": "நிறை «m(x)=\\sqrt{3x}». நீளத்தைப் பொறுத்து வகையிட்டு, கொடுத்த இரு நேர்ம நீளங்களிலும் மதிப்பிடுக.",
    "checkEn": "From «m^2=3x» we get «2m\\,m'=3». The masses at the two lengths are 3 and 9, so the rates are «\\dfrac12» and «\\dfrac16».",
    "checkTa": "«m^2=3x» என்பதிலிருந்து «2m\\,m'=3». இரு நீளங்களிலும் நிறைகள் 3, 9. எனவே வீதங்கள் «\\dfrac12», «\\dfrac16».",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the square root with the chain rule. The expression under the root has derivative three.",
        "ta": "சங்கிலி விதியால் வர்க்கமூலத்தை வகையிடுக. மூலத்திற்குள் உள்ள கோவையின் வகைக்கெழு 3.",
        "math": [
          "m^{\\prime}(x)=\\dfrac3{2\\sqrt{3x}}",
          "m^{\\prime}(3)=\\dfrac12",
          "m^{\\prime}(27)=\\dfrac16"
        ]
      },
      {
        "m": 1,
        "en": "Rates at 3 m and 27 m, respectively, in kilograms per metre.",
        "ta": "3, 27 மீட்டரில் முறையே நிறையின் மாறுவீதங்கள், மீட்டருக்குக் கிலோகிராமில்.",
        "math": [
          "\\dfrac12,\\qquad\\dfrac16"
        ]
      }
    ]
  },
  "g12-ch7-ex7.1-q6": {
    "diagram": null,
    "planEn": "The outer ripple encloses the entire disturbed area. Express the area using its radius, which grows two centimetres each second.",
    "planTa": "வெளிப்புறச் சிற்றலை கலங்கிய முழுப் பரப்பையும் அடைக்கிறது. வினாடிக்கு இரண்டு சென்டிமீட்டர் வளரும் ஆரத்தின் மூலம் பரப்பை எழுதுக.",
    "checkEn": "A thin annulus has first-order area equal to circumference times thickness. At radius five the circumference is «10\\pi», so radial growth of two gives area growth «20\\pi».",
    "checkTa": "மெல்லிய வட்ட வளையத்தின் முதல் வரிசைப் பரப்பு சுற்றளவு மடங்கு தடிமன். ஆரம் ஐந்தில் சுற்றளவு «10\\pi». ஆர வளர்ச்சி இரண்டால் பரப்பு வளர்ச்சி «20\\pi».",
    "steps": [
      {
        "m": 1,
        "en": "The disturbed area is the area enclosed by the outer ripple. Differentiate with respect to time.",
        "ta": "வெளிப்புறச் சிற்றலை அடைக்கும் முழுப் பரப்பே கலங்கிய நீரின் பரப்பு. நேரத்தைப் பொறுத்து வகையிடுக.",
        "math": [
          "A=\\pi r^2",
          "\\dfrac{dA}{dt}=2\\pi r\\dfrac{dr}{dt}"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the radius and the radial growth rate.",
        "ta": "ஆரத்தையும் ஆரம் அதிகரிக்கும் வீதத்தையும் பிரதியிடுக.",
        "math": [
          "\\dfrac{dA}{dt}=2\\pi(5)(2)=20\\pi",
          "A'=20\\pi\\ \\mathrm{cm^2\\,s^{-1}}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.1-q7": {
    "diagram": null,
    "planEn": "The ship stays five kilometres offshore. Draw the perpendicular from the beacon to the shore, and relate the moving spot to the beam angle through a right triangle.",
    "planTa": "கப்பல் கரையிலிருந்து ஐந்து கிலோமீட்டர் தொலைவில் நிலையாக உள்ளது. விளக்கிலிருந்து கரைக்குச் செங்குத்து வரைந்து, ஒளிப்புள்ளியின் இடத்தைக் கோணத்துடன் செங்கோண முக்கோணத்தால் தொடர்புபடுத்துக.",
    "checkEn": "The sweep rate is «\\dfrac{\\pi}{5}» radians per second. At the stated angle, the slope of shoreline distance versus angle is «5(1+1^2)=10», so the speed is «2\\pi».",
    "checkTa": "சுழற்சி வீதம் வினாடிக்கு «\\dfrac{\\pi}{5}» ரேடியன். கொடுத்த கோணத்தில் கோணத்தைப் பொறுத்த கரையோரத் தொலைவின் சாய்வு «5(1+1^2)=10». எனவே வேகம் «2\\pi».",
    "steps": [
      {
        "m": 2,
        "en": "Set up the rate calculation for the quantities in the question.",
        "ta": "வினாவில் உள்ள அளவுகளின் மாறுவீதக் கணக்கை அமைக்கவும்.",
        "math": [
          "x=5\\tan\\theta",
          "\\left|\\dfrac{d\\theta}{dt}\\right|=\\dfrac{2\\pi}{10}"
        ]
      },
      {
        "m": 2,
        "en": "Differentiate and evaluate at the observed angle.",
        "ta": "வகையிட்டு, கொடுத்த கோணத்தில் மதிப்பிடுக.",
        "math": [
          "\\dfrac{dx}{dt}=5\\sec^2\\theta\\dfrac{d\\theta}{dt}",
          "\\sec^2\\theta=2"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the requested quantity at the stated conditions.",
        "ta": "கொடுத்த நிபந்தனைகளில் கேட்ட அளவை மதிப்பிடுக.",
        "math": [
          "\\left|x'\\right|=5(2)\\dfrac{\\pi}{5}=2\\pi\\ \\mathrm{km\\,s^{-1}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.1-q8": {
    "diagram": null,
    "planEn": "The tank is a fixed cone, while the water makes a similar cone. Use the height-to-radius ratio to make water volume a function of depth alone.",
    "planTa": "தொட்டி நிலையான கூம்பு. நீர் அதற்கு வடிவொத்த கூம்பை உருவாக்குகிறது. உயரம், ஆரம் விகிதத்தைப் பயன்படுத்தி நீரின் கன அளவை ஆழத்தின் சார்பாக எழுதுக.",
    "checkEn": "At depth eight the surface radius is «\\dfrac{10}{3}». A thin layer has volume equal to its surface area times its thickness to first order, giving «10=\\dfrac{100\\pi}{9}\\dfrac{dh}{dt}».",
    "checkTa": "எட்டு மீட்டர் ஆழத்தில் நீர்மட்ட ஆரம் «\\dfrac{10}{3}». மெல்லிய அடுக்கின் முதல் வரிசைக் கன அளவு நீர்மட்டப் பரப்பு மடங்கு தடிமன். எனவே «10=\\dfrac{100\\pi}{9}\\dfrac{dh}{dt}».",
    "steps": [
      {
        "m": 2,
        "en": "Set up the rate calculation for the quantities in the question.",
        "ta": "வினாவில் உள்ள அளவுகளின் மாறுவீதக் கணக்கை அமைக்கவும்.",
        "math": [
          "\\dfrac{r}{h}=\\dfrac5{12}",
          "V=\\dfrac13\\pi r^2 h=\\dfrac{25\\pi}{432}h^3"
        ]
      },
      {
        "m": 2,
        "en": "Differentiate in time before substituting the given depth.",
        "ta": "கொடுத்த ஆழத்தைப் பிரதியிடும் முன் நேரத்தைப் பொறுத்து வகையிடுக.",
        "math": [
          "\\dfrac{dV}{dt}=\\dfrac{25\\pi}{144}h^2\\dfrac{dh}{dt}",
          "10=\\dfrac{100\\pi}{9}\\dfrac{dh}{dt}"
        ]
      },
      {
        "m": 1,
        "en": "The depth increases at this rate, in metres per minute.",
        "ta": "ஆழம் நிமிடத்திற்கு மீட்டரில் இந்த வீதத்தில் அதிகரிக்கிறது.",
        "math": [
          "\\dfrac9{10\\pi}"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "March 2024",
      "question": "43A",
      "marks": 5
    }
  },
  "g12-ch7-ex7.1-q9-i": {
    "diagram": null,
    "planEn": "The wall, ground and fixed seventeen-metre ladder form a right triangle. The base moves outward at five metres per second. Find the signed height rate when the base is eight metres out.",
    "planTa": "சுவர், தரை, மாறாத பதினேழு மீட்டர் ஏணி ஆகியவை செங்கோண முக்கோணத்தை உருவாக்குகின்றன. அடிப்பகுதி வினாடிக்கு ஐந்து மீட்டர் விலகுகிறது. எட்டு மீட்டர் தொலைவில் உயரத்தின் குறியுள்ள வீதத்தைக் காண்க.",
    "checkEn": "With «y=\\sqrt{289-x^2}», the chain rule gives «\\dfrac{dy}{dx}=-\\dfrac8{15}» at the stated instant. Multiplying by five yields the signed downward rate.",
    "checkTa": "«y=\\sqrt{289-x^2}» என்பதில் சங்கிலி விதிப்படி கொடுத்த கணத்தில் «\\dfrac{dy}{dx}=-\\dfrac8{15}». ஐந்தால் பெருக்கினால் கீழ்நோக்கிய குறியுள்ள வீதம் கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Set up the rate calculation for the quantities in the question.",
        "ta": "வினாவில் உள்ள அளவுகளின் மாறுவீதக் கணக்கை அமைக்கவும்.",
        "math": [
          "x^2+y^2=289",
          "x=8\\ \\Rightarrow\\ y=15"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate in time and substitute the values.",
        "ta": "நேரத்தைப் பொறுத்து வகையிட்டுக் கொடுத்த மதிப்புகளைப் பிரதியிடுக.",
        "math": [
          "x\\dfrac{dx}{dt}+y\\dfrac{dy}{dt}=0",
          "\\dfrac{dy}{dt}=-\\dfrac{8\\cdot5}{15}"
        ]
      },
      {
        "m": 1,
        "en": "The top descends at this rate, in metres per second.",
        "ta": "உச்சி வினாடிக்கு மீட்டரில் இந்த வீதத்தில் கீழிறங்குகிறது.",
        "math": [
          "\\dfrac83"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.1-q9-ii": {
    "diagram": null,
    "planEn": "The ladder triangle has a growing base and a shrinking height. The product rule is needed because both quantities affect the area at the same time.",
    "planTa": "ஏணி முக்கோணத்தின் அடிப்பக்கம் நீள்கிறது, உயரம் குறைகிறது. இரண்டும் ஒரே நேரத்தில் பரப்பைப் பாதிப்பதால் பெருக்கல் விதி தேவை.",
    "checkEn": "Regard the area as «A(x)=\\dfrac12 x\\sqrt{289-x^2}». Differentiating in «x» and multiplying by the base speed gives «\\dfrac{161}{6}» square metres per second.",
    "checkTa": "பரப்பை «A(x)=\\dfrac12 x\\sqrt{289-x^2}» எனக் கொள்க. «x»-ஐப் பொறுத்து வகையிட்டு அடிப்பக்க வேகத்தால் பெருக்கினால் வினாடிக்கு «\\dfrac{161}{6}» சதுர மீட்டர் கிடைக்கும்.",
    "steps": [
      {
        "m": 2,
        "en": "Set up the rate calculation for the quantities in the question.",
        "ta": "வினாவில் உள்ள அளவுகளின் மாறுவீதக் கணக்கை அமைக்கவும்.",
        "math": [
          "A=\\dfrac12xy",
          "\\dfrac{dA}{dt}=\\dfrac12\\left(x\\dfrac{dy}{dt}+y\\dfrac{dx}{dt}\\right)",
          "\\dfrac{dA}{dt}=\\dfrac12\\left(-\\dfrac{64}3+75\\right)"
        ]
      },
      {
        "m": 1,
        "en": "The area increases at this many square metres per second.",
        "ta": "முக்கோணப் பரப்பு வினாடிக்குச் சதுர மீட்டரில் இந்த வீதத்தில் அதிகரிக்கிறது.",
        "math": [
          "\\dfrac{dA}{dt}=\\dfrac{161}{6}\\ \\mathrm{m^2\\,s^{-1}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.1-q10": {
    "diagram": null,
    "planEn": "The perpendicular roads make the separation their right-triangle hypotenuse. Use signed rates for the eastward car and the jeep moving towards the intersection.",
    "planTa": "செங்குத்துச் சாலைகளால் வாகனங்களின் இடைத்தொலைவு செங்கோண முக்கோணத்தின் கர்ணம். கிழக்குச் செல்லும் மகிழுந்துக்கும் சந்திப்பை அணுகும் காவல் வாகனத்திற்கும் குறியுள்ள வீதங்களைப் பயன்படுத்துக.",
    "checkEn": "A car speed of 70 contributes «0.8(70)=56» to the derivative of half the squared separation. The jeep contributes «0.6(-60)=-36». With separation one, the net gives the measured rate 20.",
    "checkTa": "மகிழுந்தின் வேகம் 70 எனில் இடைத்தொலைவின் வர்க்கப் பாதியின் வகைக்கெழுவில் «0.8(70)=56» சேர்கிறது. காவல் வாகனத்தின் பங்கு «0.6(-60)=-36». இடைத்தொலைவு ஒன்று என்பதால் அளந்த வீதம் 20 கிடைக்கிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Set up the rate calculation for the quantities in the question.",
        "ta": "வினாவில் உள்ள அளவுகளின் மாறுவீதக் கணக்கை அமைக்கவும்.",
        "math": [
          "s^2=x^2+y^2",
          "s=\\sqrt{0.8^2+0.6^2}=1"
        ]
      },
      {
        "m": 2,
        "en": "Differentiate and insert the signed rates.",
        "ta": "வகையிட்டு, குறியுள்ள வீதங்களைப் பிரதியிடுக.",
        "math": [
          "s\\dfrac{ds}{dt}=x\\dfrac{dx}{dt}+y\\dfrac{dy}{dt}",
          "20=0.8\\dfrac{dx}{dt}-36"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the requested quantity at the stated conditions.",
        "ta": "கொடுத்த நிபந்தனைகளில் கேட்ட அளவை மதிப்பிடுக.",
        "math": [
          "\\dfrac{dx}{dt}=\\dfrac{20+36}{0.8}=70"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q1-i": {
    "diagram": null,
    "planEn": "The polynomial gives the curve explicitly. Differentiate it to find the slope function, then evaluate at the stated input.",
    "planTa": "பல்லுறுப்புக்கோவை வளைவரையை நேரடியாகத் தருகிறது. சாய்வுச் சார்பைப் பெற வகையிட்டு, கொடுத்த உள்ளீட்டில் மதிப்பிடுக.",
    "checkEn": "Expanding «f(1+h)» gives constant term 2 and linear term «7h». The linear coefficient confirms the tangent slope.",
    "checkTa": "«f(1+h)» விரிவின் மாறிலி உறுப்பு 2. நேரியல் உறுப்பு «7h». அதன் கெழு தொடுகோட்டுச் சாய்வை உறுதிப்படுத்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate term by term, then substitute one.",
        "ta": "ஒவ்வொரு உறுப்பையும் தனித்தனியாக வகையிட்டு, பின்னர் 1-ஐப் பிரதியிடுக.",
        "math": [
          "\\dfrac{dy}{dx}=4x^3+4x-1",
          "4+4-1=7"
        ]
      },
      {
        "m": 1,
        "en": "The slope is 7.",
        "ta": "சாய்வு 7.",
        "math": []
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q1-ii": {
    "diagram": null,
    "planEn": "Here both coordinates depend on the parameter and both derivatives vanish at «t=\\dfrac{\\pi}{2}». Use the limiting direction of chords through the point, which also handles the cusp.",
    "planTa": "இங்கு இரு ஆயங்களும் துணையலகைப் பொறுத்தவை. «t=\\dfrac{\\pi}{2}» எனில் இரு வகைக்கெழுக்களும் பூச்சியம். அப்புள்ளி வழியிலான வெட்டுக்கோடுகளின் எல்லைத் திசையைப் பயன்படுத்துக.",
    "checkEn": "For «h\\to0», «x=-ah^3+O(h^5)» and «y-b=-\\dfrac32 bh^2+O(h^4)». Since «\\dfrac{x}{y-b}» tends to zero for nonzero coefficients, the tangent line is vertical.",
    "checkTa": "«h\\to0» எனில் «x=-ah^3+O(h^5)», «y-b=-\\dfrac32 bh^2+O(h^4)». கெழுக்கள் பூச்சியமற்றபோது «\\dfrac{x}{y-b}» பூச்சியத்தை அணுகுவதால் தொடுகோடு நிலைக்குத்தானது.",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate both coordinates with respect to the parameter.",
        "ta": "இரு ஆயங்களையும் துணையலகைப் பொறுத்து வகையிடுக.",
        "math": [
          "x'=-3a\\cos^2t\\sin t",
          "y'=3b\\sin^2t\\cos t"
        ]
      },
      {
        "m": 2,
        "en": "Both derivatives vanish at the point. Cancel the common factors away from it.",
        "ta": "புள்ளியில் இரு வகைக்கெழுக்களும் பூச்சியம். அருகிலுள்ள பிற புள்ளிகளில் பொதுக் காரணிகளை நீக்குக.",
        "math": [
          "\\dfrac{dy}{dx}=-\\dfrac ba\\tan t",
          "\\dfrac{dx}{dy}=-\\dfrac ab\\cot t\\longrightarrow0"
        ]
      },
      {
        "m": 1,
        "en": "For a nondegenerate curve the tangent is vertical and its slope is undefined.",
        "ta": "சிதைவுறாத வளைவரையின் தொடுகோடு செங்குத்து; அதன் சாய்வு வரையறுக்கப்படவில்லை.",
        "math": [
          "x=0"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q2": {
    "diagram": null,
    "planEn": "Extract the slope of «3x+y=7». Set the derivative of the given parabola equal to that slope and use the curve equation to recover the ordinate.",
    "planTa": "«3x+y=7» கோட்டின் சாய்வைக் காண்க. பரவளையத்தின் வகைக்கெழுவை அந்தச் சாய்வுக்குச் சமமாக்கி, சமன்பாட்டிலிருந்து நிலைக்குத்து ஆயத்தைக் காண்க.",
    "checkEn": "The candidate «(1,0)» lies on the parabola. The tangent line «y=-3(x-1)» has the same slope as the reference line.",
    "checkTa": "«(1,0)» பரவளையத்தில் உள்ளது. «y=-3(x-1)» தொடுகோட்டின் சாய்வு கொடுத்த கோட்டின் சாய்வுக்குச் சமம்.",
    "steps": [
      {
        "m": 2,
        "en": "A parallel tangent has slope −3. Match it to the derivative.",
        "ta": "இணைத் தொடுகோட்டின் சாய்வு −3. அதை வகைக்கெழுவிற்குச் சமப்படுத்துக.",
        "math": [
          "2x-5=-3",
          "x=1,\\quad y=1-5+4=0"
        ]
      },
      {
        "m": 1,
        "en": "The point is",
        "ta": "புள்ளி",
        "math": [
          "(1,0)"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q3": {
    "diagram": null,
    "planEn": "English specifies the normal and Tamil specifies the perpendicular tangent. Both require tangent slope one because the reference line has slope negative one.",
    "planTa": "ஆங்கில வினா இணையான செங்கோட்டையும் தமிழ் வினா செங்குத்தான தொடுகோட்டையும் கேட்கின்றன. கொடுத்த கோட்டின் சாய்வு எதிர் ஒன்று என்பதால் இரண்டிற்கும் தொடுகோட்டுச் சாய்வு ஒன்று.",
    "checkEn": "The derivative has value one at both candidate inputs. Substituting those inputs into the cubic gives ordinates 3 and «-25», and the normals have slope «-1».",
    "checkTa": "இரு உள்ளீடுகளிலும் வகைக்கெழு ஒன்று. அவற்றை முப்படிச் சார்பில் பிரதியிட்டால் 3, «-25» ஆயங்கள் கிடைக்கின்றன. செங்கோடுகளின் சாய்வு «-1».",
    "steps": [
      {
        "m": 2,
        "en": "The given line has slope −1, so the required tangent slope is 1. Differentiate and solve.",
        "ta": "கொடுத்த கோட்டின் சாய்வு −1. எனவே அதற்குச் செங்குத்தான தொடுகோட்டுச் சாய்வு 1. வகையிட்டுத் தீர்க்கவும்.",
        "math": [
          "3x^2-12x+1=1",
          "3x(x-4)=0"
        ]
      },
      {
        "m": 1,
        "en": "The two points are",
        "ta": "இரு புள்ளிகள்",
        "math": [
          "(0,3)",
          "(4,-25)"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q4": {
    "diagram": null,
    "planEn": "Differentiate the implicit equation with both coordinates varying. A horizontal tangent needs a zero numerator and a nonzero coefficient of the derivative.",
    "planTa": "இரு ஆயங்களும் மாறுவதாகக் கொண்டு மறைமுகச் சமன்பாட்டை வகையிடுக. கிடைமட்டத் தொடுகோட்டுக்குத் தொகுதி பூச்சியமாகவும் வகைக்கெழுவின் கெழு பூச்சியமற்றதாகவும் வேண்டும்.",
    "checkEn": "At «(2,-1)» and «(-2,1)» the coefficient «2y-4x» is respectively «-10» and 10. The original equation holds at both points, so the zero numerator gives genuine horizontal tangents.",
    "checkTa": "«(2,-1)», «(-2,1)» புள்ளிகளில் «2y-4x» முறையே «-10», 10. இரண்டும் மூலச் சமன்பாட்டைப் பூர்த்தி செய்வதால் தொகுதியின் பூச்சியம் உண்மையான கிடைமட்டத் தொடுகோடுகளைக் கொடுக்கிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate implicitly. A horizontal tangent requires zero derivative.",
        "ta": "உட்கிடையாக வகையிடுக. கிடைமட்டத் தொடுகோட்டிற்கு வகைக்கெழு பூச்சியம்.",
        "math": [
          "(2y-4x)y^{\\prime}=4y+2x",
          "4y+2x=0\\ \\Rightarrow\\ y=-\\dfrac x2"
        ]
      },
      {
        "m": 2,
        "en": "Substitute this relation into the original curve.",
        "ta": "இந்தத் தொடர்பை மூல வளைவரைச் சமன்பாட்டில் பிரதியிடுக.",
        "math": [
          "\\dfrac54x^2=5",
          "x=\\pm2"
        ]
      },
      {
        "m": 1,
        "en": "The contact points are",
        "ta": "தொடுபுள்ளிகள்",
        "math": [
          "(2,-1),\\ (-2,1)"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q5-i": {
    "diagram": null,
    "planEn": "Both lines pass through «(1,0)». Find the tangent slope by differentiation, then take its negative reciprocal for the normal.",
    "planTa": "இரு கோடுகளும் «(1,0)» வழியே செல்கின்றன. வகையிட்டுத் தொடுகோட்டுச் சாய்வையும் அதன் எதிர்த் தலைகீழை எடுத்துச் செங்கோட்டுச் சாய்வையும் காண்க.",
    "checkEn": "Both line equations give zero when the input is one. Their slopes multiply to «-1», and the coefficient of «h» in «f(1+h)» is «-2».",
    "checkTa": "உள்ளீடு ஒன்று எனில் இரு கோடுகளும் பூச்சியத்தைத் தருகின்றன. சாய்வுகளின் பெருக்கல் «-1». «f(1+h)» விரிவில் «h»-ன் கெழு «-2».",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate the polynomial and evaluate at the contact point.",
        "ta": "பல்லுறுப்புக்கோவையை வகையிட்டுத் தொடுபுள்ளியில் மதிப்பிடுக.",
        "math": [
          "y^{\\prime}=2x-4x^3",
          "y^{\\prime}(1)=-2"
        ]
      },
      {
        "m": 1,
        "en": "Tangent, then normal.",
        "ta": "முறையே தொடுகோடு, செங்கோடு.",
        "math": [
          "y=-2(x-1)",
          "y=\\dfrac12(x-1)"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q5-ii": {
    "diagram": null,
    "planEn": "At «(0,2)», the fourth-power term and the exponential contribute differently to the tangent slope. Evaluate the derivative before forming the two lines.",
    "planTa": "«(0,2)»-இல் நான்காம் அடுக்கு உறுப்பும் அடுக்குக்குறிச் சார்பும் சாய்வுக்கு வெவ்வேறாகப் பங்களிக்கின்றன. இரு கோடுகளுக்கு முன் வகைக்கெழுவைக் கணக்கிடுக.",
    "checkEn": "For a small increment, «2e^h+h^4=2+2h+O(h^2)». The linear term confirms slope 2, and the proposed normal has slope «-\\dfrac12» through the same point.",
    "checkTa": "சிறு மாற்றத்திற்கு «2e^h+h^4=2+2h+O(h^2)». நேரியல் உறுப்பு சாய்வு 2-ஐ உறுதிப்படுத்துகிறது. அதே புள்ளி வழியே செல்லும் செங்கோட்டுச் சாய்வு «-\\dfrac12».",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate the power and exponential terms. At zero the exponential equals one.",
        "ta": "அடுக்கு உறுப்பையும் அடுக்குக்குறிச் சார்பு உறுப்பையும் வகையிடுக. பூச்சியத்தில் அடுக்குக்குறிச் சார்பு ஒன்று.",
        "math": [
          "y^{\\prime}=4x^3+2e^x",
          "y^{\\prime}(0)=2"
        ]
      },
      {
        "m": 1,
        "en": "Tangent, then normal.",
        "ta": "முறையே தொடுகோடு, செங்கோடு.",
        "math": [
          "y=2x+2",
          "y=-\\dfrac x2+2"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q5-iii": {
    "diagram": null,
    "planEn": "The curve is a product of the input and its sine. Apply the product rule, use the specified contact point, and construct perpendicular lines through it.",
    "planTa": "வளைவரை உள்ளீடும் அதன் சைனும் பெருக்கப்பட்ட சார்பு. பெருக்கல் விதியால் வகையிட்டு, கொடுத்த புள்ளி வழியே ஒன்றுக்கொன்று செங்குத்தான கோடுகளை அமைக்கவும்.",
    "checkEn": "At «x=\\dfrac\\pi2+h», the sine is «\\cos h=1+O(h^2)». This confirms slope one, and the line «x+y=\\pi» has perpendicular slope and passes through the contact point.",
    "checkTa": "«x=\\dfrac\\pi2+h» எனில் சைன் «\\cos h=1+O(h^2)». இதனால் சாய்வு ஒன்று. «x+y=\\pi» எனும் செங்கோடு கொடுத்த புள்ளி வழியே செல்கிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Use the product rule. At the given point the sine is one and the cosine is zero.",
        "ta": "பெருக்கல் விதியைப் பயன்படுத்துக. கொடுத்த புள்ளியில் சைன் 1; கொசைன் பூச்சியம்.",
        "math": [
          "y^{\\prime}=\\sin x+x\\cos x",
          "y^{\\prime}\\left(\\dfrac\\pi2\\right)=1"
        ]
      },
      {
        "m": 1,
        "en": "Tangent, then normal.",
        "ta": "முறையே தொடுகோடு, செங்கோடு.",
        "math": [
          "y=x",
          "y=-x+\\pi"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q5-iv": {
    "diagram": null,
    "planEn": "First turn the given parameter into a point. Since the horizontal derivative is nonzero there, the quotient of the coordinate derivatives is the tangent slope.",
    "planTa": "கொடுத்த துணையலகிலிருந்து புள்ளியைக் காண்க. அங்கு கிடைமட்ட வகைக்கெழு பூச்சியமற்றதால் ஆயங்களின் வகைக்கெழு ஈவு தொடுகோட்டுச் சாய்வாகும்.",
    "checkEn": "Eliminating the parameter gives «y=2(1-x^2)». Its derivative «-4x» equals «-2» at «x=\\dfrac12», agreeing with the parametric method.",
    "checkTa": "துணையலகை நீக்கினால் «y=2(1-x^2)». அதன் வகைக்கெழு «-4x», «x=\\dfrac12»-இல் «-2». இது துணையலகு முறையுடன் பொருந்துகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Evaluate both coordinates at the parameter. Divide the two parameter derivatives to get the slope.",
        "ta": "துணையலகில் இரு ஆயங்களையும் மதிப்பிடுக. சாய்வுக்கு இரு துணையலகு வகைக்கெழுக்களையும் வகுக்கவும்.",
        "math": [
          "(x,y)=\\left(\\dfrac12,\\dfrac32\\right)",
          "\\dfrac{dy}{dx}=\\dfrac{4\\sin t\\cos t}{-\\sin t}=-4\\cos t=-2"
        ]
      },
      {
        "m": 1,
        "en": "Tangent, then normal.",
        "ta": "முறையே தொடுகோடு, செங்கோடு.",
        "math": [
          "y-\\dfrac32=-2\\left(x-\\dfrac12\\right)",
          "y-\\dfrac32=\\dfrac12\\left(x-\\dfrac12\\right)"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q6": {
    "diagram": null,
    "planEn": "A line perpendicular to the given line has a fixed slope. Find all inputs where the cubic has that derivative and form the tangent at each contact point.",
    "planTa": "கொடுத்த கோட்டுக்குச் செங்குத்தான கோட்டின் சாய்வு நிலையானது. முப்படிச் சார்பில் அந்த வகைக்கெழுவுள்ள உள்ளீடுகள் அனைத்தையும் கண்டறிந்து தொடுகோடுகளை அமைக்கவும்.",
    "checkEn": "At inputs «2» and «-2» both derivatives are 12. The proposed lines evaluate to 9 and «-7» there, and «12\\bigl(-\\dfrac1{12}\\bigr)=-1».",
    "checkTa": "«2», «-2» ஆகிய உள்ளீடுகளில் இரு வகைக்கெழுக்களும் 12. அந்த இடங்களில் கோடுகள் 9, «-7» மதிப்புகளைக் கொடுக்கின்றன. «12\\bigl(-\\dfrac1{12}\\bigr)=-1».",
    "steps": [
      {
        "m": 2,
        "en": "Use the derivative to relate the curve to the required line.",
        "ta": "வகைக்கெழுவால் வளைவரையையும் தேவையான கோட்டையும் தொடர்புபடுத்துக.",
        "math": [
          "3x^2=12\\ \\Rightarrow\\ x=\\pm2",
          "(x,y)=(2,9),\\ (-2,-7)"
        ]
      },
      {
        "m": 1,
        "en": "The tangents are",
        "ta": "தொடுகோடுகள்",
        "math": [
          "y=12x-15",
          "y=12x+17"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q7": {
    "diagram": null,
    "planEn": "The two desired tangents have the slope of the given line. Equate that slope to the rational function's derivative, excluding the pole.",
    "planTa": "தேவையான தொடுகோடுகளுக்குக் கொடுத்த கோட்டின் சாய்வே உண்டு. வரையறையற்ற உள்ளீட்டை நீக்கி, அந்தச் சாய்வை விகிதமுறுச் சார்பின் வகைக்கெழுவுக்குச் சமமாக்குக.",
    "checkEn": "Rewriting the curve as «1+\\dfrac2{x-1}» confirms the derivative at both candidates. Inserting the contact points into the proposed lines gives 7 and «-1» on the left sides.",
    "checkTa": "வளைவரையை «1+\\dfrac2{x-1}» என எழுதினால் இரு உள்ளீடுகளிலும் வகைக்கெழுவை உறுதிப்படுத்தலாம். தொடுபுள்ளிகளை கோடுகளில் பிரதியிட்டால் இடப்பக்க மதிப்புகள் 7, «-1».",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate the quotient and match the slope of the given line.",
        "ta": "பின்னத்தை வகையிட்டு அதன் சாய்வைக் கொடுத்த கோட்டுச் சாய்விற்குச் சமப்படுத்துக.",
        "math": [
          "y^{\\prime}=-\\dfrac2{(x-1)^2}=-\\dfrac12",
          "(x-1)^2=4",
          "(x,y)=(3,2),\\ (-1,0)"
        ]
      },
      {
        "m": 1,
        "en": "The tangents are",
        "ta": "தொடுகோடுகள்",
        "math": [
          "x+2y=7",
          "x+2y=-1"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.2-q8": {
    "diagram": null,
    "planEn": "The parametric equations describe an ellipse. Find a tangent direction and a perpendicular direction at an arbitrary parameter, keeping axis points in the solution.",
    "planTa": "துணையலகுச் சமன்பாடுகள் நீள்வட்டத்தைக் குறிக்கின்றன. ஏதேனும் துணையலகில் தொடுகோட்டுத் திசையையும் செங்குத்துத் திசையையும் காண்க. அச்சுப் புள்ளிகளையும் கணக்கில் கொள்க.",
    "checkEn": "A tangent direction is «(-7\\sin t_0,2\\cos t_0)». Its dot product with «(2\\cos t_0,7\\sin t_0)» is zero. Both directions stay nonzero even at axis points.",
    "checkTa": "«(-7\\sin t_0,2\\cos t_0)» தொடுகோட்டுத் திசை. இதன் «(2\\cos t_0,7\\sin t_0)» உடனான திசையிலிப் பெருக்கல் பூச்சியம். அச்சுப் புள்ளிகளிலும் இரு திசைகளும் பூச்சியமற்றவை.",
    "steps": [
      {
        "m": 3,
        "en": "Use the derivative to relate the curve to the required line.",
        "ta": "வகைக்கெழுவால் வளைவரையையும் தேவையான கோட்டையும் தொடர்புபடுத்துக.",
        "math": [
          "P=(7\\cos t_0,2\\sin t_0)",
          "\\mathbf n=(2\\cos t_0,7\\sin t_0)"
        ]
      },
      {
        "m": 2,
        "en": "Tangent, then normal.",
        "ta": "முறையே தொடுகோடு, செங்கோடு.",
        "math": [
          "\\dfrac{x\\cos t_0}{7}+\\dfrac{y\\sin t_0}{2}=1",
          "\\begin{aligned}&7\\sin t_0(x-7\\cos t_0)\\\\&\\quad-2\\cos t_0(y-2\\sin t_0)=0\\end{aligned}"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "March 2025",
      "question": "41B",
      "marks": 5
    }
  },
  "g12-ch7-ex7.2-q9": {
    "diagram": null,
    "planEn": "The angle between curves is the smaller angle between their tangents at a common point. Find the point from the two equations, then determine the tangent directions.",
    "planTa": "வளைவரைகளின் கோணம் பொதுப்புள்ளியில் அவற்றின் தொடுகோடுகளுக்கிடையிலான சிறிய கோணம். இரு சமன்பாடுகளிலிருந்து பொதுப்புள்ளியையும் தொடுகோட்டுத் திசைகளையும் காண்க.",
    "checkEn": "Use direction vectors «(2,-1)» and «(1,1)». Their determinant has magnitude three and their dot product is one, giving tangent of the angle equal to three.",
    "checkTa": "«(2,-1)», «(1,1)» திசை வெக்டர்களைப் பயன்படுத்துக. அணிக்கோவையின் தனிமதிப்பு மூன்று. திசையிலிப் பெருக்கல் ஒன்று. எனவே கோணத்தின் டேன்ஜென்ட் மூன்று.",
    "steps": [
      {
        "m": 2,
        "en": "Solve the two curve equations together.",
        "ta": "இரு வளைவரைச் சமன்பாடுகளையும் ஒருங்கே தீர்க்கவும்.",
        "math": [
          "y=-\\dfrac{x^2}{4}",
          "-\\dfrac{x^3}{4}=2\\ \\Longrightarrow\\ (x,y)=(-2,-1)"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate each curve and evaluate its tangent slope at the intersection.",
        "ta": "ஒவ்வொரு வளைவரையையும் வகையிட்டு வெட்டுப்புள்ளியில் தொடுகோட்டுச் சாய்வை மதிப்பிடுக.",
        "math": [
          "m_1=-\\dfrac yx=-\\dfrac12,\\qquad m_2=-\\dfrac x2=1"
        ]
      },
      {
        "m": 1,
        "en": "Use the acute angle between the two tangent directions.",
        "ta": "இரு தொடுகோட்டுத் திசைகளுக்கு இடையேயான குறுங்கோணத்தைக் காண்க.",
        "math": [
          "\\tan\\theta=\\left|\\dfrac{m_2-m_1}{1+m_1m_2}\\right|=3"
        ]
      },
      {
        "m": 1,
        "en": "The angle is",
        "ta": "கோணம்",
        "math": [
          "\\theta=\\tan^{-1}3"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "July 2024",
      "question": "43A",
      "marks": 5
    }
  },
  "g12-ch7-ex7.2-q10": {
    "diagram": null,
    "planEn": "At each regular intersection the two gradients are normals. Their dot product establishes the angle without dividing by a coordinate that could vanish.",
    "planTa": "ஒவ்வொரு சீரான வெட்டுப்புள்ளியிலும் இரு சாய்வு வெக்டர்களும் செங்கோட்டுத் திசைகள். பூச்சியமாகக்கூடிய ஆயத்தால் வகுக்காமல் திசையிலிப் பெருக்கலால் கோணத்தை நிறுவுக.",
    "checkEn": "Rotating both normals through a right angle gives tangents «(2y,2x)» and «(-x,y)», with zero dot product. At the origin both directions vanish, so the regular-angle conclusion requires a nonzero intersection point.",
    "checkTa": "இரு செங்கோட்டுத் திசைகளையும் செங்கோணத்தில் சுழற்றினால் «(2y,2x)», «(-x,y)» தொடுகோட்டுத் திசைகள் கிடைக்கும். அவற்றின் திசையிலிப் பெருக்கல் பூச்சியம். ஆதியில் இரண்டும் பூச்சியமாவதால் சீரான கோண முடிவுக்கு ஆதியல்லாத வெட்டுப்புள்ளி வேண்டும்.",
    "steps": [
      {
        "m": 3,
        "en": "The gradients of the two implicit equations are normals to their respective curves.",
        "ta": "இரு உட்கிடைச் சமன்பாடுகளின் சாய்வு வெக்டர்கள் அந்தந்த வளைவரைகளுக்குச் செங்குத்து.",
        "math": [
          "\\mathbf n_1=(2x,-2y)",
          "\\mathbf n_2=(y,x)",
          "\\mathbf n_1\\cdot\\mathbf n_2=2xy-2xy=0"
        ]
      },
      {
        "m": 2,
        "en": "The curves intersect orthogonally wherever they meet regularly.",
        "ta": "வளைவரைகள் சீராகச் சந்திக்கும் இடங்களில் செங்குத்தாக வெட்டிக்கொள்கின்றன.",
        "math": []
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q1-i": {
    "diagram": null,
    "planEn": "Rolle’s theorem needs continuity across the entire closed interval as well as equal endpoint values and interior differentiability. Inspect the reciprocal before testing the endpoints.",
    "planTa": "ரோலின் தேற்றத்திற்கு மூடிய இடைவெளி முழுவதும் தொடர்ச்சி, சம முனை மதிப்புகள், உட்புற வகையிடத்தக்க தன்மை தேவை. முனைகளைச் சோதிக்கும் முன் தலைகீழ்ச் சார்பைக் காண்க.",
    "checkEn": "The sequence «x_n=\\dfrac1n» approaches the interior point zero, but «f(x_n)=n» is unbounded. Matching endpoint heights cannot repair that gap.",
    "checkTa": "«x_n=\\dfrac1n» தொடர் உட்புறப் புள்ளி பூச்சியத்தை அணுகுகிறது. ஆனால் «f(x_n)=n» வரம்பற்றது. சமமான முனை மதிப்புகள் அந்த இடைவெளியைச் சரிசெய்யாது.",
    "steps": [
      {
        "m": 1,
        "en": "The domain excludes an interior point. Equal endpoint values alone do not establish continuity.",
        "ta": "சார்பகம் ஓர் உட்புறப் புள்ளியை விலக்குகிறது. சம முனை மதிப்புகள் மட்டுமே தொடர்ச்சியை நிறுவாது.",
        "math": [
          "f(-1)=f(1)=1",
          "0\\notin\\operatorname{dom}f"
        ]
      },
      {
        "m": 1,
        "en": "Continuity fails at zero.",
        "ta": "பூச்சியத்தில் தொடர்ச்சி இல்லை.",
        "math": [
          "0\\in[-1,1],\\quad 0\\notin\\operatorname{dom}f"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "July 2026",
      "question": "26",
      "marks": 2
    }
  },
  "g12-ch7-ex7.3-q1-ii": {
    "diagram": null,
    "planEn": "Check all three hypotheses before applying Rolle’s theorem to tangent on the given interval. Write tangent as sine divided by cosine to locate an interior obstruction.",
    "planTa": "கொடுத்த இடைவெளியில் டேன்ஜென்டிற்கு ரோலின் தேற்றத்தைப் பயன்படுத்துமுன் மூன்று நிபந்தனைகளையும் சோதிக்கவும். உட்புறத் தடையைக் காண சைனை கொசைனால் வகுத்து எழுதுக.",
    "checkEn": "At «\\dfrac\\pi2» the numerator is one and the denominator changes sign through zero. The resulting vertical asymptote confirms failure of continuity.",
    "checkTa": "«\\dfrac\\pi2»-இல் தொகுதி ஒன்று. பகுதி பூச்சியத்தைக் கடந்து குறி மாறுகிறது. நிலைக்குத்துத் தொலைத்தொடுகோடு தொடர்ச்சியின்மையை உறுதிப்படுத்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the theorem’s conditions to this function and interval.",
        "ta": "இச்சார்பு, இடைவெளிக்குத் தேற்றத்தின் நிபந்தனைகளைப் பயன்படுத்துக.",
        "math": [
          "\\tan0=\\tan\\pi=0"
        ]
      },
      {
        "m": 1,
        "en": "Rolle’s theorem does not apply.",
        "ta": "ரோலின் தேற்றம் பொருந்தாது.",
        "math": [
          "\\cos\\left(\\dfrac{\\pi}{2}\\right)=0"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q1-iii": {
    "diagram": null,
    "planEn": "The logarithm is defined throughout the positive interval. To test Rolle’s remaining endpoint condition, compare the values using the sign of the derivative inside.",
    "planTa": "நேர்ம இடைவெளி முழுவதும் மடக்கை வரையறுக்கப்பட்டுள்ளது. ரோலின் முனை நிபந்தனையைச் சோதிக்க உட்புற வகைக்கெழுவின் குறியால் மதிப்புகளை ஒப்பிடுக.",
    "checkEn": "Directly, «f(7)-f(2)=5-2\\log(\\dfrac72)». The bound «\\log u<u-1» for «u>1» gives a strictly positive difference.",
    "checkTa": "நேரடியாக «f(7)-f(2)=5-2\\log(\\dfrac72)». «u>1» எனில் «\\log u<u-1» என்பதால் வேறுபாடு கண்டிப்பாக நேர்மம்.",
    "steps": [
      {
        "m": 2,
        "en": "Apply the theorem’s conditions to this function and interval.",
        "ta": "இச்சார்பு, இடைவெளிக்குத் தேற்றத்தின் நிபந்தனைகளைப் பயன்படுத்துக.",
        "math": [
          "f^{\\prime}(x)=1-\\dfrac2x>0"
        ]
      },
      {
        "m": 1,
        "en": "The endpoint values are unequal.",
        "ta": "முனை மதிப்புகள் சமமல்ல.",
        "math": [
          "f(7)>f(2)"
        ]
      }
    ]
  },
  "g12-ch7-ex7.3-q2-i": {
    "diagram": null,
    "planEn": "Check the endpoints of the quadratic, then use the zero derivative guaranteed by Rolle’s theorem to locate the horizontal tangent.",
    "planTa": "இருபடிச் சார்பின் முனைகளைச் சோதிக்கவும். பின் ரோலின் தேற்றம் உறுதிசெய்யும் பூச்சிய வகைக்கெழுவால் கிடைமட்டத் தொடுகோட்டை அடையாளம் காண்க.",
    "checkEn": "Completing the square gives «f(x)=(x-\\dfrac12)^2-\\dfrac14». Its vertex is interior and its axis identifies the same horizontal tangent.",
    "checkTa": "வர்க்கத்தை நிறைவு செய்தால் «f(x)=(x-\\dfrac12)^2-\\dfrac14». அதன் உச்சிப்புள்ளி உட்புறத்தில் உள்ளது. சமச்சீர் அச்சு அதே கிடைமட்டத் தொடுகோட்டைக் காட்டுகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "A polynomial is continuous and differentiable. Here its endpoint values agree. Set the derivative to zero.",
        "ta": "பல்லுறுப்புக்கோவை தொடர்ச்சியானது; வகையிடத்தக்கது. இங்கு முனை மதிப்புகள் சமம். வகைக்கெழுவைப் பூச்சியமாக்குக.",
        "math": [
          "f(0)=f(1)=0",
          "f^{\\prime}(x)=2x-1=0"
        ]
      },
      {
        "m": 1,
        "en": "The contact coordinate is",
        "ta": "தொடுபுள்ளியின் கிடைமட்ட ஆயம்",
        "math": [
          "x=\\dfrac12"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q2-ii": {
    "diagram": null,
    "planEn": "Check that the pole is outside the given interval and that the endpoint values match. Then look for zeros of the derivative inside the interval.",
    "planTa": "வகுபடு புள்ளி கொடுத்த இடைவெளிக்கு வெளியே உள்ளதையும் முனைகள் சமம் என்பதையும் சோதிக்கவும். பின் இடைவெளிக்குள் வகைக்கெழுவின் மூலங்களைக் காண்க.",
    "checkEn": "Polynomial division gives «f(x)=x-4+\\dfrac8{x+2}». The derivative of this form vanishes when «x+2=2\\sqrt2» on the given interval, since «x+2>0».",
    "checkTa": "பல்லுறுப்புக்கோவை வகுத்தலில் «f(x)=x-4+\\dfrac8{x+2}». கொடுத்த இடைவெளியில் «x+2>0» என்பதால் «x+2=2\\sqrt2» எனும்போது அதன் வகைக்கெழு பூச்சியம்.",
    "steps": [
      {
        "m": 2,
        "en": "The denominator is nonzero on the interval. Both endpoint values are three. Differentiate with the quotient rule.",
        "ta": "இடைவெளியில் பகுதி பூச்சியமல்ல. இரு முனைகளிலும் மதிப்பு 3. பின்ன விதியால் வகையிடுக.",
        "math": [
          "f^{\\prime}(x)=\\dfrac{x^2+4x-4}{(x+2)^2}",
          "(x+2)^2=8"
        ]
      },
      {
        "m": 1,
        "en": "The only required coordinate is",
        "ta": "தேவையான ஒரே ஆயம்",
        "math": [
          "x=-2+2\\sqrt2"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q2-iii": {
    "diagram": null,
    "planEn": "The square root need only be differentiable inside the interval. Check continuity at zero, compare the endpoint heights, then solve for a horizontal tangent.",
    "planTa": "வர்க்கமூலம் இடைவெளியின் உட்புறத்தில் வகையிடத்தக்கதாக இருந்தால் போதும். பூச்சியத்தில் தொடர்ச்சியையும் முனை மதிப்புகளையும் சோதித்து, கிடைமட்டத் தொடுகோட்டைக் காண்க.",
    "checkEn": "With «u=\\sqrt x», the function is «u-\\dfrac13u^2». Its vertex is at «u=\\dfrac32», where «u» has a finite nonzero derivative, giving «x=\\dfrac94».",
    "checkTa": "«u=\\sqrt x» எனில் சார்பு «u-\\dfrac13u^2». அதன் உச்சி «u=\\dfrac32». அங்கு «u»-ன் வகைக்கெழு முடிவுள்ள, பூச்சியமற்ற எண். எனவே «x=\\dfrac94».",
    "steps": [
      {
        "m": 2,
        "en": "The square root is continuous at zero and is differentiable inside the interval. Both endpoint values vanish.",
        "ta": "வர்க்கமூலம் பூச்சியத்தில் தொடர்ச்சியானது; இடைவெளியின் உட்பகுதியில் வகையிடத்தக்கது. இரு முனை மதிப்புகளும் பூச்சியம்.",
        "math": [
          "f^{\\prime}(x)=\\dfrac1{2\\sqrt x}-\\dfrac13",
          "\\sqrt x=\\dfrac32"
        ]
      },
      {
        "m": 1,
        "en": "The tangent is horizontal at",
        "ta": "தொடுகோடு கிடைமட்டமாகும் ஆயம்",
        "math": [
          "x=\\dfrac94"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q3-i": {
    "diagram": null,
    "planEn": "A mean-value point requires continuity on the full closed interval. Check whether the rational function is defined everywhere on it before computing any secant.",
    "planTa": "சராசரி மதிப்புப் புள்ளிக்கு மூடிய இடைவெளி முழுவதும் தொடர்ச்சி தேவை. வெட்டுக்கோட்டுச் சாய்வைக் காணுமுன் விகிதமுறுச் சார்பு எங்கும் வரையறுக்கப்பட்டுள்ளதா எனச் சோதிக்கவும்.",
    "checkEn": "Approaching zero from opposite sides in «1+\\dfrac1x» yields opposite infinite limits. There is no continuous extension through that point.",
    "checkTa": "«1+\\dfrac1x»-இல் பூச்சியத்தை இரு புறங்களிலிருந்தும் அணுகினால் எதிரெதிரான முடிவிலி எல்லைகள் கிடைக்கின்றன. அந்தப் புள்ளி வழியே தொடர்ச்சியாக நீட்டிக்க முடியாது.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the theorem’s conditions to this function and interval.",
        "ta": "இச்சார்பு, இடைவெளிக்குத் தேற்றத்தின் நிபந்தனைகளைப் பயன்படுத்துக.",
        "math": [
          "f(x)=1+\\dfrac1x"
        ]
      },
      {
        "m": 1,
        "en": "The continuity hypothesis fails.",
        "ta": "தொடர்ச்சி நிபந்தனை நிறைவுறவில்லை.",
        "math": [
          "0\\in(-1,2),\\quad 0\\notin\\operatorname{dom}f"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q3-ii": {
    "diagram": null,
    "planEn": "An absolute-value expression is continuous. Check whether the linear input crosses zero inside the interval, where a corner could violate differentiability.",
    "planTa": "தனிமதிப்புச் சார்பு தொடர்ச்சியானது. அதனுள் உள்ள நேரியல் கோவை இடைவெளிக்குள் பூச்சியத்தைக் கடக்கிறதா எனச் சோதிக்கவும். அங்கு மூலைப்புள்ளி வகையிடத்தக்க தன்மையை இழக்கலாம்.",
    "checkEn": "The left and right slopes at «-\\dfrac13» are «-3» and 3. Their disagreement proves the interior derivative does not exist.",
    "checkTa": "«-\\dfrac13»-இல் இடப்புற, வலப்புறச் சாய்வுகள் முறையே «-3», 3. அவை சமமில்லாததால் உட்புற வகைக்கெழு இல்லை.",
    "steps": [
      {
        "m": 2,
        "en": "Resolve the absolute value on each side of its zero.",
        "ta": "தனிமதிப்பின் மூலத்தின் இருபுறமும் சார்பைத் தனித்தனியே எழுதுக.",
        "math": [
          "f(x)=\\begin{cases}-3x-1,&x<-\\dfrac13\\\\3x+1,&x\\ge-\\dfrac13\\end{cases}"
        ]
      },
      {
        "m": 1,
        "en": "It is continuous but not differentiable at the corner.",
        "ta": "மூலைப்புள்ளியில் தொடர்ச்சி உள்ளது; வகையிட முடியாது.",
        "math": [
          "f'_{-}\\left(-\\dfrac13\\right)=-3,\\quad f'_{+}\\left(-\\dfrac13\\right)=3"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q4-i": {
    "diagram": null,
    "planEn": "The endpoint secant has one fixed slope. The mean value theorem supplies interior tangents of the same slope. Determine all matching inputs of the cubic.",
    "planTa": "முனைப்புள்ளிகளை இணைக்கும் வெட்டுக்கோட்டிற்கு ஒரு நிலையான சாய்வு உள்ளது. சராசரி மதிப்புத் தேற்றத்தின்படி உட்புறத் தொடுகோடுகளில் அதே சாய்வு கிடைக்கும். பொருந்தும் உள்ளீடுகள் அனைத்தையும் காண்க.",
    "checkEn": "Both roots have «x^2=\\dfrac43», so their derivative is «3(\\dfrac43)-3=1». Both magnitudes are below two, as required for an interior point.",
    "checkTa": "இரு மூலங்களிலும் «x^2=\\dfrac43». எனவே வகைக்கெழு «3(\\dfrac43)-3=1». இரு தனிமதிப்புகளும் இரண்டைவிடக் குறைவு என்பதால் அவை உட்புறத்தில் உள்ளன.",
    "steps": [
      {
        "m": 2,
        "en": "Compute the endpoint secant slope. Equate it to the derivative of the cubic.",
        "ta": "முனைப்புள்ளிகளை இணைக்கும் நாணின் சாய்வைக் கணக்கிடுக. முப்படிச் சார்பின் வகைக்கெழுவை அதற்குச் சமப்படுத்துக.",
        "math": [
          "\\dfrac{f(2)-f(-2)}4=\\dfrac{4-0}{4}=1",
          "3x^2-3=1"
        ]
      },
      {
        "m": 1,
        "en": "The two coordinates are",
        "ta": "இரு ஆயங்கள்",
        "math": [
          "x=\\pm\\dfrac2{\\sqrt3}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q4-ii": {
    "diagram": null,
    "planEn": "For the quadratic, find the secant slope from its endpoint values, then solve for the input whose tangent slope is equal to it.",
    "planTa": "இருபடிச் சார்பின் முனை மதிப்புகளிலிருந்து வெட்டுக்கோட்டுச் சாய்வைக் காண்க. அதற்குச் சமமான தொடுகோட்டுச் சாய்வுள்ள உள்ளீட்டைக் காண்க.",
    "checkEn": "For a quadratic the midpoint derivative equals the endpoint secant slope. The midpoint of 3 and 11 is 7, and «f'(7)=5».",
    "checkTa": "இருபடிச் சார்பில் முனைகளின் வெட்டுக்கோட்டுச் சாய்வு நடுப்புள்ளி வகைக்கெழுவுக்குச் சமம். 3, 11 ஆகியவற்றின் நடுப்புள்ளி 7. «f'(7)=5».",
    "steps": [
      {
        "m": 2,
        "en": "Find the secant slope and differentiate the expanded quadratic.",
        "ta": "நாணின் சாய்வைக் காண்க. விரித்த இருபடிச் சார்பை வகையிடுக.",
        "math": [
          "\\dfrac{f(11)-f(3)}8=\\dfrac{36-(-4)}8=5",
          "2x-9=5"
        ]
      },
      {
        "m": 1,
        "en": "The contact coordinate is",
        "ta": "தொடுபுள்ளியின் ஆயம்",
        "math": [
          "x=7"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q5-i": {
    "diagram": null,
    "planEn": "The reciprocal is continuous and differentiable between positive endpoints. Compare its secant slope with the derivative at an interior point.",
    "planTa": "நேர்ம முனைகளுக்கிடையே தலைகீழிச் சார்பு தொடர்ச்சியானது, வகையிடத்தக்கது. வெட்டுக்கோட்டுச் சாய்வை ஓர் உட்புறப் புள்ளியின் வகைக்கெழுவுடன் ஒப்பிடுக.",
    "checkEn": "Since «a^2<ab<b^2», the positive root lies strictly between the endpoints. The derivative at that root equals «-\\dfrac1{ab}», the secant slope.",
    "checkTa": "«a^2<ab<b^2» என்பதால் நேர்ம மூலம் முனைகளுக்கு இடையில் கண்டிப்பாக உள்ளது. அந்த மூலத்தில் வகைக்கெழு «-\\dfrac1{ab}» எனும் வெட்டுக்கோட்டுச் சாய்வுக்குச் சமம்.",
    "steps": [
      {
        "m": 2,
        "en": "Apply the theorem’s conditions to this function and interval.",
        "ta": "இச்சார்பு, இடைவெளிக்குத் தேற்றத்தின் நிபந்தனைகளைப் பயன்படுத்துக.",
        "math": [
          "\\dfrac{\\dfrac1b-\\dfrac1a}{b-a}=-\\dfrac1{ab}",
          "-\\dfrac1{c^2}=-\\dfrac1{ab}"
        ]
      },
      {
        "m": 1,
        "en": "The mean value point is",
        "ta": "சராசரி மதிப்புப் புள்ளி",
        "math": [
          "c=\\sqrt{ab}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.3-q5-ii": {
    "diagram": null,
    "planEn": "The secant slope of the quadratic simplifies by factoring the difference of squares. Compare it with the first derivative, keeping the affine case in mind.",
    "planTa": "இருபடிச் சார்பின் வெட்டுக்கோட்டுச் சாய்வை வர்க்கங்களின் வேறுபாட்டைக் காரணிப்படுத்தி எளிமைப்படுத்துக. நேரியல் சிறப்பு நிலையையும் கருத்தில் கொண்டு வகைக்கெழுவுடன் ஒப்பிடுக.",
    "checkEn": "Write «a=c-h» and «b=c+h» with midpoint «c». The quadratic increments have equal squared terms, so their difference divided by «2h» equals «2Ac+B». If «A=0», every interior point works.",
    "checkTa": "நடுப்புள்ளி «c» எனில் «a=c-h», «b=c+h». இருபடி மாற்றங்களின் வர்க்க உறுப்புகள் சமம். அவற்றின் வேறுபாட்டை «2h»-ஆல் வகுத்தால் «2Ac+B». «A=0» எனில் எல்லா உட்புறப் புள்ளிகளும் பொருந்தும்.",
    "steps": [
      {
        "m": 2,
        "en": "Apply the theorem’s conditions to this function and interval.",
        "ta": "இச்சார்பு, இடைவெளிக்குத் தேற்றத்தின் நிபந்தனைகளைப் பயன்படுத்துக.",
        "math": [
          "\\dfrac{f(b)-f(a)}{b-a}=A(a+b)+B",
          "f^{\\prime}(c)=2Ac+B"
        ]
      },
      {
        "m": 1,
        "en": "The midpoint always works.",
        "ta": "நடுப்புள்ளி எப்போதும் பொருந்தும்.",
        "math": [
          "c=\\dfrac{a+b}{2}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.3-q6": {
    "diagram": null,
    "planEn": "The speed bound controls how fast the kilometre reading can increase. Use the mean value theorem on position over two hours, then add the starting marker.",
    "planTa": "வேக உச்சவரம்பு கிலோமீட்டர் எண்ணின் அதிகரிப்பைக் கட்டுப்படுத்துகிறது. இரு மணி நேர நிலைச் சார்பிற்குச் சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்தி தொடக்க எண்ணைச் சேர்க்கவும்.",
    "checkEn": "A model running forward at constant speed 150 for both hours reaches the bound. Thus the upper limit 320 can actually be attained.",
    "checkTa": "இரு மணி நேரமும் முன்னோக்கி மாறா வேகம் 150 கொண்ட மாதிரி வரம்பை அடைகிறது. எனவே 320 உண்மையில் அடையக்கூடிய உச்சம்.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the mean value theorem to the position function over two hours.",
        "ta": "இரு மணி நேர நிலைச் சார்பிற்குச் சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "\\dfrac{s(2)-s(0)}{2}=s^\\prime(c)\\le150",
          "s(2)-s(0)\\le300"
        ]
      },
      {
        "m": 1,
        "en": "The highest reachable marker is 320.",
        "ta": "அடையக்கூடிய அதிகபட்சக் கிலோமீட்டர் கல் 320.",
        "math": []
      }
    ]
  },
  "g12-ch7-ex7.3-q7": {
    "diagram": null,
    "planEn": "The derivative is bounded above on the interval. Use the mean value theorem to turn that local bound into a bound on total change.",
    "planTa": "இடைவெளியில் வகைக்கெழுவுக்கு மேலெல்லை உள்ளது. உள்ளூர் வீத வரம்பை மொத்த மாற்றத்தின் வரம்பாக மாற்றச் சராசரி மதிப்புத் தேற்றத்தைப் பயன்படுத்துக.",
    "checkEn": "The differentiable function «g(x)=f(x)-x» has «g'(x)\\le0», so it is nonincreasing. Its endpoint comparison gives precisely the requested inequality.",
    "checkTa": "வகையிடத்தக்க «g(x)=f(x)-x» சார்பிற்கு «g'(x)\\le0». ஆகவே அது ஏறாது. அதன் முனை ஒப்பீடு கேட்ட சமனிலியையே தருகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Apply the theorem’s conditions to this function and interval.",
        "ta": "இச்சார்பு, இடைவெளிக்குத் தேற்றத்தின் நிபந்தனைகளைப் பயன்படுத்துக.",
        "math": [
          "\\dfrac{f(4)-f(1)}{4-1}=f^{\\prime}(c)\\leq1"
        ]
      },
      {
        "m": 1,
        "en": "The resulting bound is",
        "ta": "கிடைக்கும் எல்லை",
        "math": [
          "f(4)-f(1)\\leq3"
        ]
      }
    ]
  },
  "g12-ch7-ex7.3-q8": {
    "diagram": null,
    "planEn": "If the function exists, the derivative must attain the endpoint average somewhere inside the interval. Compare that forced value with the bound two.",
    "planTa": "சார்பு இருந்தால் இடைவெளிக்குள் ஓரிடத்தில் வகைக்கெழு முனைகளின் சராசரி வீதத்தை அடைய வேண்டும். அந்த மதிப்பை வரம்பு இரண்டுடன் ஒப்பிடுக.",
    "checkEn": "Subtract «2x» from the proposed function. The result must be nonincreasing, yet its value is «-1» at zero and 0 at two, a contradiction.",
    "checkTa": "கொடுக்கப்பட்ட சார்பிலிருந்து «2x»-ஐக் கழிக்கவும். விடை ஏறாத சார்பாக இருக்க வேண்டும். ஆனால் பூச்சியத்தில் «-1», இரண்டில் 0. இது முரண்பாடு.",
    "steps": [
      {
        "m": 2,
        "en": "The two endpoint values force the following secant slope.",
        "ta": "இரு முனை மதிப்புகளிலிருந்து பின்வரும் நாண் சாய்வு கட்டாயம் கிடைக்கிறது.",
        "math": [
          "\\dfrac{4-(-1)}2=\\dfrac52>2"
        ]
      },
      {
        "m": 1,
        "en": "No such differentiable function exists.",
        "ta": "இத்தகைய வகையிடத்தக்க சார்பு இல்லை.",
        "math": [
          "f'(c)=\\dfrac52>2"
        ]
      }
    ]
  },
  "g12-ch7-ex7.3-q9": {
    "diagram": null,
    "planEn": "The exponential factor is constant. The quadratic factor vanishes at both ends, so Rolle’s theorem gives an interior horizontal tangent.",
    "planTa": "அடுக்குக்குறிக் காரணி மாறிலி. இருபடிக் காரணி இரு முனைகளிலும் பூச்சியம். எனவே ரோலின் தேற்றம் உட்புறக் கிடைமட்டத் தொடுகோட்டைத் தருகிறது.",
    "checkEn": "The quadratic factor equals «(x+\\dfrac32)^2-\\dfrac94». Its symmetry puts the vertex strictly between the endpoints, giving the same tangent location.",
    "checkTa": "இருபடிக் காரணி «(x+\\dfrac32)^2-\\dfrac94». சமச்சீரால் உச்சிப்புள்ளி முனைகளுக்கு இடையே உள்ளது. அதுவே தொடுகோட்டின் இடம்.",
    "steps": [
      {
        "m": 2,
        "en": "The exponential is a constant. The polynomial factor makes both endpoint values zero. Rolle’s theorem applies.",
        "ta": "அடுக்குக்குறிச் சார்பு இங்கு ஒரு மாறிலி. பல்லுறுப்புக் காரணி இரு முனை மதிப்புகளையும் பூச்சியமாக்குகிறது. ரோலின் தேற்றம் பொருந்தும்.",
        "math": [
          "f(-3)=f(0)=0",
          "f^{\\prime}(x)=(2x+3)e^{-\\dfrac{\\pi}{2}}"
        ]
      },
      {
        "m": 1,
        "en": "The tangent is horizontal at the interior point",
        "ta": "உட்பகுதியில் தொடுகோடு கிடைமட்டமாகும் ஆயம்",
        "math": [
          "x=-\\dfrac32"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.3-q10": {
    "diagram": null,
    "planEn": "Apply the theorem to the decreasing exponential between the smaller and larger positive inputs. The magnitude of its derivative is strictly below one there.",
    "planTa": "சிறிய, பெரிய நேர்ம உள்ளீடுகளுக்கு இடையே இறங்கும் அடுக்குக்குறிச் சார்பிற்குத் தேற்றத்தைப் பயன்படுத்துக. அங்கு வகைக்கெழுவின் தனிமதிப்பு கண்டிப்பாக ஒன்றுக்குக் குறைவு.",
    "checkEn": "For distinct inputs, the integral of «e^{-x}» over the interval is strictly smaller than the length of the interval. For equal inputs both differences are zero.",
    "checkTa": "உள்ளீடுகள் வேறுபட்டால் இடைவெளியில் «e^{-x}»-ன் தொகையீடு இடைவெளி நீளத்தைக் காட்டிலும் கண்டிப்பாகக் குறைவு. சம உள்ளீடுகளில் இரு வேறுபாடுகளும் பூச்சியம்.",
    "steps": [
      {
        "m": 3,
        "en": "Apply the theorem’s conditions to this function and interval.",
        "ta": "இச்சார்பு, இடைவெளிக்குத் தேற்றத்தின் நிபந்தனைகளைப் பயன்படுத்துக.",
        "math": [
          "|e^{-a}-e^{-b}|=e^{-c}|a-b|",
          "0<e^{-c}<1"
        ]
      },
      {
        "m": 2,
        "en": "The inequality is strict for distinct inputs. Equal inputs give equality.",
        "ta": "வெவ்வேறு உள்ளீடுகளுக்கு கண்டிப்பான சமனின்மை பொருந்தும். சம உள்ளீடுகளுக்குச் சமத்துவம் கிடைக்கும்.",
        "math": [
          "\\left|e^{-a}-e^{-b}\\right|=e^{-c}|a-b|<|a-b|\\quad(a\\ne b)"
        ]
      }
    ]
  },
  "g12-ch7-ex7.4-q1-i": {
    "diagram": null,
    "planEn": "A Maclaurin coefficient comes from a derivative at zero divided by its order factorial. Look for a pattern in the derivatives of the exponential.",
    "planTa": "மெக்லாரின் கெழு என்பது பூச்சியத்தில் வகைக்கெழுவின் மதிப்பை அதன் வரிசைக் காரணியத்தால் வகுத்தது. அடுக்குக்குறிச் சார்பின் வகைக்கெழுக்களின் வடிவத்தைக் கவனிக்கவும்.",
    "checkEn": "The proposed series has value one at zero and its termwise derivative equals the series itself. It therefore solves «y'=y,\\ y(0)=1».",
    "checkTa": "தொடரின் பூச்சிய மதிப்பு ஒன்று. உறுப்பு வாரியாக வகையிட்டால் அதே தொடர் கிடைக்கிறது. எனவே அது «y'=y,\\ y(0)=1» சமன்பாட்டின் தீர்வு.",
    "steps": [
      {
        "m": 1,
        "en": "Every derivative of the exponential is the same exponential. Its value at zero is one.",
        "ta": "அடுக்குக்குறிச் சார்பின் ஒவ்வொரு வகைக்கெழுவும் அதே சார்பு. பூச்சியத்தில் அதன் மதிப்பு ஒன்று.",
        "math": [
          "f^{(n)}(0)=1",
          "a_n=\\dfrac1{n!}"
        ]
      },
      {
        "m": 1,
        "en": "For every real input.",
        "ta": "எல்லா மெய்யெண் உள்ளீடுகளுக்கும்.",
        "math": [
          "e^x=1+x+\\dfrac{x^2}{2!}+\\dfrac{x^3}{3!}+\\cdots",
          "e^x=\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.4-q1-ii": {
    "diagram": null,
    "planEn": "The sine derivatives repeat every four orders. Evaluate them at zero to identify surviving powers and alternating signs.",
    "planTa": "சைனின் வகைக்கெழுக்கள் நான்கு வரிசைகளுக்கு ஒருமுறை திரும்புகின்றன. பூச்சியத்தில் மதிப்பிட்டு நிற்கும் அடுக்குகளையும் மாறும் குறிகளையும் காண்க.",
    "checkEn": "The series is odd, starts with slope one, and satisfies «y''=-y» by termwise differentiation. These agree with the sine initial data.",
    "checkTa": "தொடர் ஒற்றைச் சார்பு. தொடக்கச் சாய்வு ஒன்று. உறுப்பு வாரியாக வகையிட்டால் «y''=-y». இவை சைனின் தொடக்கத் தரவுகளுடன் பொருந்துகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate repeatedly. At zero the even-order derivatives vanish, and the odd-order derivatives alternate between one and minus one.",
        "ta": "மீண்டும் மீண்டும் வகையிடுக. பூச்சியத்தில் இரட்டைப்படி வகைக்கெழுக்கள் பூச்சியம். ஒற்றைப்படி வகைக்கெழுக்கள் 1, −1 என மாறுகின்றன.",
        "math": [
          "f^{(2n)}(0)=0",
          "f^{(2n+1)}(0)=(-1)^n"
        ]
      },
      {
        "m": 1,
        "en": "For every real input.",
        "ta": "எல்லா மெய்யெண் உள்ளீடுகளுக்கும்.",
        "math": [
          "\\sin x=x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\cdots",
          "\\sin x=\\sum_{n=0}^{\\infty}\\dfrac{(-1)^n x^{2n+1}}{(2n+1)!}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.4-q1-iii": {
    "diagram": null,
    "planEn": "Use the cycle of cosine derivatives at zero. Parity determines which powers vanish, and two successive surviving terms have opposite signs.",
    "planTa": "பூச்சியத்தில் கொசைனின் வகைக்கெழுச் சுழற்சியைப் பயன்படுத்துக. இரட்டை, ஒற்றைத் தன்மை மறையும் அடுக்குகளைத் தீர்மானிக்கிறது. அடுத்தடுத்த நிற்கும் உறுப்புகளின் குறிகள் எதிரானவை.",
    "checkEn": "Differentiating the sine expansion term by term gives the proposed cosine coefficients, including the constant one and the negative quadratic term.",
    "checkTa": "சைன் விரிவை உறுப்பு வாரியாக வகையிட்டால் கொசைனின் கெழுக்கள் கிடைக்கின்றன. மாறிலி ஒன்று; இருபடி உறுப்பின் குறி எதிர்மம்.",
    "steps": [
      {
        "m": 1,
        "en": "At zero the odd-order derivatives vanish, and the even-order derivatives alternate in sign, starting with one.",
        "ta": "பூச்சியத்தில் ஒற்றைப்படி வகைக்கெழுக்கள் பூச்சியம். இரட்டைப்படி வகைக்கெழுக்கள் 1-இலிருந்து தொடங்கிக் குறி மாறுகின்றன.",
        "math": [
          "f^{(2n+1)}(0)=0",
          "f^{(2n)}(0)=(-1)^n"
        ]
      },
      {
        "m": 1,
        "en": "For every real input.",
        "ta": "எல்லா மெய்யெண் உள்ளீடுகளுக்கும்.",
        "math": [
          "\\cos x=1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}-\\cdots",
          "\\cos x=\\sum_{n=0}^{\\infty}\\dfrac{(-1)^n x^{2n}}{(2n)!}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.4-q1-iv": {
    "diagram": null,
    "planEn": "Expand the derivative of the logarithm using a geometric series, then integrate from zero. Treat the left endpoint separately because the geometric series requires «|x|<1».",
    "planTa": "மடக்கையின் வகைக்கெழுவைப் பெருக்குத் தொடராக விரித்துப் பூச்சியத்திலிருந்து தொகையிடுக. பெருக்குத் தொடருக்கு «|x|<1» தேவை என்பதால் இடது முனையைத் தனியாகச் சோதிக்கவும்.",
    "checkEn": "Inside the interval, differentiating the series gives «-\\dfrac1{1-x}» and its value at zero is zero. At «x=-1» the alternating harmonic sum gives «\\log2».",
    "checkTa": "இடைவெளிக்குள் தொடரை வகையிட்டால் «-\\dfrac1{1-x}». பூச்சிய மதிப்பு பூச்சியம். «x=-1»-இல் குறிமாறும் இசைத்தொடரின் கூடுதல் «\\log2».",
    "steps": [
      {
        "m": 3,
        "en": "Expand the derivative geometrically and integrate from zero.",
        "ta": "வகைக்கெழுவைப் பெருக்குத் தொடராக விரித்துப் பூச்சியத்திலிருந்து தொகையிடுக.",
        "math": [
          "\\dfrac{d}{dx}\\log(1-x)=-\\dfrac1{1-x}",
          "-\\dfrac1{1-x}=-\\sum_{k=0}^\\infty x^k\\quad (|x|<1)",
          "\\log(1-x)=-\\int_0^x\\sum_{k=0}^\\infty t^k\\,dt"
        ]
      },
      {
        "m": 2,
        "en": "On the requested interval.",
        "ta": "கேட்கப்பட்ட இடைவெளியில்.",
        "math": [
          "\\log(1-x)=-\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n}",
          "-1\\leq x<1"
        ]
      }
    ]
  },
  "g12-ch7-ex7.4-q1-v": {
    "diagram": null,
    "planEn": "First expand the derivative of inverse tangent in even powers, then integrate. The constant comes from the value at zero, and the two endpoints need a convergence check.",
    "planTa": "முதலில் நேர்மாறு டேன்ஜென்டின் வகைக்கெழுவை இரட்டை அடுக்குகளில் விரித்துப் பின் தொகையிடுக. மாறிலி பூச்சிய மதிப்பிலிருந்து கிடைக்கும். இரு முனைகளிலும் ஒருங்குதலைச் சோதிக்கவும்.",
    "checkEn": "Inside «|x|<1», termwise differentiation recovers «\\dfrac1{1+x^2}». The alternating endpoint sum is «\\dfrac\\pi4» at one, and odd symmetry gives its negative at minus one.",
    "checkTa": "«|x|<1»-இல் உறுப்பு வாரியாக வகையிட்டால் «\\dfrac1{1+x^2}». ஒன்றில் குறிமாறும் தொடரின் கூடுதல் «\\dfrac\\pi4». ஒற்றைச் சமச்சீரால் எதிர் ஒன்றில் அதன் எதிர்மம் கிடைக்கும்.",
    "steps": [
      {
        "m": 3,
        "en": "Expand the derivative geometrically and integrate from zero.",
        "ta": "வகைக்கெழுவைப் பெருக்குத் தொடராக விரித்துப் பூச்சியத்திலிருந்து தொகையிடுக.",
        "math": [
          "\\dfrac{d}{dx}\\tan^{-1}x=\\dfrac1{1+x^2}",
          "\\dfrac1{1+x^2}=\\sum_{k=0}^\\infty(-1)^k x^{2k}\\quad (|x|<1)"
        ]
      },
      {
        "m": 2,
        "en": "On the requested interval.",
        "ta": "கேட்கப்பட்ட இடைவெளியில்.",
        "math": [
          "\\tan^{-1}x=\\sum_{n=0}^{\\infty}\\dfrac{(-1)^n x^{2n+1}}{2n+1}",
          "-1\\leq x\\leq1"
        ]
      }
    ]
  },
  "g12-ch7-ex7.4-q1-vi": {
    "diagram": null,
    "planEn": "Use the double-angle identity to reduce the square to one cosine series. Remember to replace the input by twice the original input before halving.",
    "planTa": "வர்க்கத்தை ஒரு கொசைன் தொடராக மாற்ற இரட்டைக் கோண முற்றொருமையைப் பயன்படுத்துக. பாதியாக்கும் முன் கொசைன் தொடரில் உள்ளீட்டை இருமடங்காக மாற்றுக.",
    "checkEn": "Squaring «1-\\dfrac{x^2}{2}+\\dfrac{x^4}{24}+\\cdots» independently gives the same first coefficients «1,-1,\\dfrac13».",
    "checkTa": "«1-\\dfrac{x^2}{2}+\\dfrac{x^4}{24}+\\cdots» தொடரை வர்க்கப்படுத்தினால் அதே முதல் கெழுக்கள் «1,-1,\\dfrac13» கிடைக்கும்.",
    "steps": [
      {
        "m": 2,
        "en": "Use the double-angle identity, then insert the cosine series with double the input.",
        "ta": "இரட்டைக்கோண முற்றொருமையைப் பயன்படுத்துக. பிறகு கொசைன் தொடரில் உள்ளீட்டின் இரு மடங்கைப் பிரதியிடுக.",
        "math": [
          "\\cos^2x=\\dfrac{1+\\cos 2x}{2}",
          "\\cos 2x=\\sum_{n=0}^{\\infty}\\dfrac{(-1)^n(2x)^{2n}}{(2n)!}"
        ]
      },
      {
        "m": 1,
        "en": "The expansion begins",
        "ta": "விரிவின் தொடக்கம்",
        "math": [
          "\\cos^2x=1-x^2+\\dfrac{x^4}{3}-\\dfrac{2x^6}{45}+\\cdots",
          "\\cos^2x=1+\\sum_{n=1}^{\\infty}\\dfrac{(-1)^n 2^{2n-1}x^{2n}}{(2n)!}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.4-q2": {
    "diagram": null,
    "planEn": "The centre is one. Write the Taylor powers in the displacement from one and count three nonzero terms after checking the constant.",
    "planTa": "மையம் ஒன்று. டெய்லர் அடுக்குகளை ஒன்றிலிருந்து உள்ள மாற்றத்தில் எழுதுக. மாறிலியைச் சோதித்த பின் பூச்சியமற்ற மூன்று உறுப்புகளைக் கணக்கிடுக.",
    "checkEn": "Differentiate the cubic approximation in «h». It gives «1-h+h^2», the first three terms of «\\dfrac1{1+h}». Both the approximation and the logarithm vanish at the centre.",
    "checkTa": "«h»-இல் முப்படி அணுக்கத்தை வகையிட்டால் «1-h+h^2». இவை «\\dfrac1{1+h}»-ன் முதல் மூன்று உறுப்புகள். மையத்தில் அணுக்கமும் மடக்கையும் பூச்சியம்.",
    "steps": [
      {
        "m": 2,
        "en": "Evaluate the derivatives at the centre. The constant term vanishes.",
        "ta": "மையத்தில் வகைக்கெழுக்களை மதிப்பிடுக. மாறிலி உறுப்பு பூச்சியம்.",
        "math": [
          "f(1)=0,\\quad f'(1)=1",
          "f''(1)=-1,\\quad f'''(1)=2",
          "f(1+h)=h-\\dfrac{1}{2!}h^2+\\dfrac{2}{3!}h^3+O(h^4)"
        ]
      },
      {
        "m": 1,
        "en": "First three nonzero terms about one.",
        "ta": "ஒன்றை மையமாகக் கொண்ட முதல் மூன்று பூச்சியமற்ற உறுப்புகள்.",
        "math": [
          "h-\\dfrac{h^2}{2}+\\dfrac{h^3}{3},\\qquad h=x-1"
        ]
      }
    ]
  },
  "g12-ch7-ex7.4-q3": {
    "diagram": null,
    "planEn": "Shift the angle by «\\dfrac\\pi4» so the powers measure displacement from the centre. Evaluate sine and its first two derivatives there.",
    "planTa": "அடுக்குகள் மையத்திலிருந்து மாற்றத்தை அளக்கும்படி கோணத்தை «\\dfrac\\pi4»-ஆல் நகர்த்துக. அங்கு சைனையும் முதல் இரு வகைக்கெழுக்களையும் மதிப்பிடுக.",
    "checkEn": "The angle-addition identity gives «\\sin(\\dfrac\\pi4+h)=\\dfrac{\\cos h+\\sin h}{\\sqrt2}». Its first three powers agree with the Taylor coefficients.",
    "checkTa": "கோணக் கூட்டல் முற்றொருமைப்படி «\\sin(\\dfrac\\pi4+h)=\\dfrac{\\cos h+\\sin h}{\\sqrt2}». அதன் முதல் மூன்று அடுக்குகள் டெய்லர் கெழுக்களுடன் பொருந்துகின்றன.",
    "steps": [
      {
        "m": 2,
        "en": "Determine the coefficients about the specified centre.",
        "ta": "கொடுத்த மையத்தைப் பொறுத்துக் கெழுக்களைக் காண்க.",
        "math": [
          "f\\left(\\dfrac{\\pi}{4}\\right)=f^{\\prime}\\left(\\dfrac{\\pi}{4}\\right)=\\dfrac1{\\sqrt2}",
          "f^{\\prime\\prime}\\left(\\dfrac{\\pi}{4}\\right)=-\\dfrac1{\\sqrt2}"
        ]
      },
      {
        "m": 1,
        "en": "First three nonzero terms.",
        "ta": "முதல் மூன்று பூச்சியமற்ற உறுப்புகள்.",
        "math": [
          "\\dfrac1{\\sqrt2}\\left(1+h-\\dfrac{h^2}{2}\\right),\\quad h=x-\\dfrac\\pi4"
        ]
      }
    ]
  },
  "g12-ch7-ex7.4-q4": {
    "diagram": null,
    "planEn": "The question wants powers of the displacement from one. Substitute this displacement into the polynomial so the exact expansion stops at degree two.",
    "planTa": "வினா ஒன்றிலிருந்து உள்ள இடப்பெயர்ச்சியின் அடுக்குகளைக் கேட்கிறது. அதை பல்லுறுப்புக்கோவையில் பிரதியிட்டால் சரியான விரிவு இரண்டாம் படியில் முடியும்.",
    "checkEn": "From the original function, «f(1)=0», «f'(1)=-1», and «f''(1)=2». The Taylor coefficients are therefore zero, negative one, and one.",
    "checkTa": "மூலச் சார்பிலிருந்து «f(1)=0», «f'(1)=-1», «f''(1)=2». ஆகவே டெய்லர் கெழுக்கள் பூச்சியம், எதிர் ஒன்று, ஒன்று.",
    "steps": [
      {
        "m": 1,
        "en": "Determine the coefficients about the specified centre.",
        "ta": "கொடுத்த மையத்தைப் பொறுத்துக் கெழுக்களைக் காண்க.",
        "math": [
          "f(1+h)=(1+h)^2-3(1+h)+2",
          "f(1+h)=h^2-h"
        ]
      },
      {
        "m": 1,
        "en": "The polynomial is",
        "ta": "பல்லுறுப்புக்கோவை",
        "math": [
          "f(x)=(x-1)^2-(x-1)"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q1": {
    "diagram": null,
    "planEn": "Both terms in the quotient vanish at zero. Find which order of small quantity the numerator has before comparing it to the denominator.",
    "planTa": "பின்னத்தின் தொகுதியும் பகுதியும் பூச்சியத்தை அணுகுகின்றன. தொகுதி எந்த வரிசையில் சிறிதாகிறது எனக் கண்டு பகுதியுடன் ஒப்பிடுக.",
    "checkEn": "The half-angle identity rewrites the quotient as «\\dfrac12\\left(\\dfrac{\\sin(\\dfrac{x}{2})}{\\dfrac{x}{2}}\\right)^2», whose limit is one half in radians.",
    "checkTa": "அரைக்கோண முற்றொருமையால் பின்னம் «\\dfrac12\\left(\\dfrac{\\sin(\\dfrac{x}{2})}{\\dfrac{x}{2}}\\right)^2». ரேடியன் அளவில் அதன் எல்லை அரை.",
    "steps": [
      {
        "m": 2,
        "en": "The quotient has zero numerator and denominator in the limit. Differentiate both.",
        "ta": "எல்லையில் பின்னத்தின் தொகுதியும் பகுதியும் பூச்சியம். இரண்டையும் வகையிடுக.",
        "math": [
          "\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^2}=\\lim_{x\\to0}\\dfrac{\\sin x}{2x}",
          "\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1"
        ]
      },
      {
        "m": 1,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "\\dfrac12"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q2": {
    "diagram": null,
    "planEn": "Both polynomials grow without bound. Compare their leading terms by dividing numerator and denominator by the square of the input.",
    "planTa": "இரு பல்லுறுப்புக்கோவைகளும் வரம்பின்றி வளர்கின்றன. தொகுதியையும் பகுதியையும் உள்ளீட்டின் வர்க்கத்தால் வகுத்து முதன்மை உறுப்புகளை ஒப்பிடுக.",
    "checkEn": "The difference between the quotient and 2 is «\\dfrac{10x-9}{x^2-5x+3}», which tends to zero because the denominator has higher degree.",
    "checkTa": "பின்னத்திற்கும் 2-க்கும் உள்ள வேறுபாடு «\\dfrac{10x-9}{x^2-5x+3}». பகுதியின் படி பெரியது என்பதால் அது பூச்சியத்தை அணுகுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Divide every term above and below by the highest power.",
        "ta": "தொகுதி, பகுதி ஆகியவற்றின் எல்லா உறுப்புகளையும் மிக உயர்ந்த அடுக்கால் வகுக்கவும்.",
        "math": [
          "\\dfrac{2-\\dfrac3{x^2}}{1-\\dfrac5x+\\dfrac3{x^2}}"
        ]
      },
      {
        "m": 1,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "2"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q3": {
    "diagram": null,
    "planEn": "The quotient compares linear growth with logarithmic growth for large positive inputs. L’Hôpital’s rule tests their relative rates.",
    "planTa": "பெரிய நேர்ம உள்ளீடுகளில் நேரியல் வளர்ச்சியை மடக்கை வளர்ச்சியுடன் பின்னம் ஒப்பிடுகிறது. லோபிதாலின் விதி அவற்றின் சார்பு வளர்ச்சி வீதத்தைச் சோதிக்கிறது.",
    "checkEn": "For sufficiently large «x», «0<\\log x<\\sqrt x». Thus «\\dfrac{x}{\\log x}>\\sqrt x», which diverges.",
    "checkTa": "போதுமான பெரிய «x»-க்கு «0<\\log x<\\sqrt x». எனவே «\\dfrac{x}{\\log x}>\\sqrt x». அது முடிவிலியை அணுகுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "The numerator and logarithm both grow without bound. Apply L’Hôpital’s rule.",
        "ta": "தொகுதியும் மடக்கையும் எல்லையின்றி வளர்கின்றன. லோபிதாலின் விதியைப் பயன்படுத்துக.",
        "math": [
          "\\dfrac{1}{\\dfrac1x}=x"
        ]
      },
      {
        "m": 1,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "+\\infty"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q4": {
    "diagram": null,
    "planEn": "The English edition specifies the left approach, while Tamil gives the two-sided limit. Simplify the ratio where both functions are defined.",
    "planTa": "ஆங்கிலப் பதிப்பு இடப்புற அணுகலைக் குறிப்பிடுகிறது. தமிழ் பதிப்பு இருபுற எல்லையைக் கொடுக்கிறது. இரு சார்புகளும் வரையறுக்கப்படும் இடங்களில் ஈவை எளிமைப்படுத்துக.",
    "checkEn": "On either side near the angle, multiplying numerator and denominator by cosine leaves «\\dfrac1{\\sin x}». This expression extends continuously with value one.",
    "checkTa": "கோணத்திற்கு அருகே இருபுறமும் தொகுதி, பகுதியை கொசைனால் பெருக்கினால் «\\dfrac1{\\sin x}». இது ஒன்றை மதிப்பாகக் கொண்டு தொடர்ச்சியாக நீள்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Write secant and tangent using sine and cosine. Cancel the common factor where the original quotient is defined.",
        "ta": "சீகண்ட், டேன்ஜென்ட் ஆகியவற்றை சைன், கொசைன் கொண்டு எழுதுக. மூல விகிதம் வரையறுக்கப்படும் இடங்களில் பொதுக் காரணியை நீக்குக.",
        "math": [
          "\\begin{aligned}\\dfrac{\\sec x}{\\tan x}&=\\dfrac{\\dfrac1{\\cos x}}{\\dfrac{\\sin x}{\\cos x}}\\\\&=\\dfrac1{\\sin x}\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "1"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q5": {
    "diagram": null,
    "planEn": "This product pairs a decaying exponential with a growing square root. Rewrite it as a quotient before comparing their growth.",
    "planTa": "இப்பெருக்கலில் இறங்கும் அடுக்குக்குறிச் சார்பும் வளரும் வர்க்கமூலமும் உள்ளன. வளர்ச்சியை ஒப்பிடுமுன் அதைப் பின்னமாக மாற்றுக.",
    "checkEn": "For «x>0», the exponential series gives «e^x\\ge x». Thus for large inputs «0\\le e^{-x}\\sqrt{x}\\le\\dfrac1{\\sqrt x}», and the upper bound vanishes.",
    "checkTa": "«x>0» எனில் அடுக்குக்குறித் தொடரிலிருந்து «e^x\\ge x». பெரிய உள்ளீடுகளில் «0\\le e^{-x}\\sqrt{x}\\le\\dfrac1{\\sqrt x}». மேலெல்லை பூச்சியமாகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Rewrite the product as a quotient of the square root and the exponential. Both grow without bound before division.",
        "ta": "பெருக்கலை வர்க்கமூலத்தையும் அடுக்குக்குறிச் சார்பையும் கொண்ட பின்னமாக எழுதுக. வகுக்குமுன் இரண்டும் எல்லையின்றி வளர்கின்றன.",
        "math": [
          "e^{-x}\\sqrt x=\\dfrac{\\sqrt x}{e^x}",
          "\\dfrac{\\dfrac1{2\\sqrt x}}{e^x}=\\dfrac1{2\\sqrt x\\,e^x}"
        ]
      },
      {
        "m": 1,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "0"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q6": {
    "diagram": null,
    "planEn": "The two reciprocal terms are individually unbounded near zero. Combine them into a single quotient before applying any limit rule.",
    "planTa": "பூச்சியத்திற்கு அருகே இரு தலைகீழ் உறுப்புகளும் தனித்தனியாக வரம்பற்றவை. எல்லை விதிக்கு முன் அவற்றை ஒரே பின்னமாக்குக.",
    "checkEn": "Using «x-\\sin x=\\dfrac{x^3}{6}+O(x^5)» and «x\\sin x=x^2+O(x^4)» gives a quotient of order «x», so the limit is zero.",
    "checkTa": "«x-\\sin x=\\dfrac{x^3}{6}+O(x^5)», «x\\sin x=x^2+O(x^4)» எனில் ஈவின் வரிசை «x». ஆகவே எல்லை பூச்சியம்.",
    "steps": [
      {
        "m": 2,
        "en": "Use a common denominator on the punctured interval.",
        "ta": "பூச்சியம் நீங்கிய இடைவெளியில் பொதுப் பகுதியைப் பயன்படுத்துக.",
        "math": [
          "\\dfrac1{\\sin x}-\\dfrac1x=\\dfrac{x-\\sin x}{x\\sin x}"
        ]
      },
      {
        "m": 2,
        "en": "Both successive quotients have the zero over zero form before the second differentiation.",
        "ta": "இரண்டாம் வகையிடலுக்கு முன் இரு ஈவுகளும் பூச்சியம் வகு பூச்சியம் வடிவில் உள்ளன.",
        "math": [
          "\\dfrac{1-\\cos x}{\\sin x+x\\cos x}",
          "\\dfrac{\\sin x}{2\\cos x-x\\sin x}\\longrightarrow0"
        ]
      },
      {
        "m": 1,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "0"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q7": {
    "diagram": null,
    "planEn": "Factor the quadratic denominator and use a common denominator. The desired limit depends on what remains after removing the shared vanishing factor.",
    "planTa": "இருபடிப் பகுதியைக் காரணிப்படுத்திப் பொதுப் பகுதியை அமைக்கவும். மறையும் பொதுக் காரணியை நீக்கிய பின் எஞ்சியதைப் பொறுத்தே எல்லை அமையும்.",
    "checkEn": "Partial fractions give «\\dfrac2{x^2-1}=\\dfrac1{x-1}-\\dfrac1{x+1}». Subtracting «\\dfrac{x}{x-1}» leaves «-1-\\dfrac1{x+1}», confirming the same limit.",
    "checkTa": "பகுதிப் பின்னங்களில் «\\dfrac2{x^2-1}=\\dfrac1{x-1}-\\dfrac1{x+1}». «\\dfrac{x}{x-1}»-ஐக் கழித்தால் «-1-\\dfrac1{x+1}». அதே எல்லை கிடைக்கிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Combine the fractions and factor the numerator. Cancel the factor that vanishes at one.",
        "ta": "பின்னங்களை ஒன்றாக்கித் தொகுதியைக் காரணிப்படுத்துக. ஒன்றில் பூச்சியமாகும் காரணியை நீக்குக.",
        "math": [
          "\\dfrac{2-x(x+1)}{(x-1)(x+1)}",
          "2-x(x+1)=-(x-1)(x+2)",
          "-\\dfrac{x+2}{x+1}"
        ]
      },
      {
        "m": 1,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "-\\dfrac32"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q8": {
    "diagram": null,
    "planEn": "The positive base and the exponent both approach zero. Take a logarithm to convert the power into a product, then calculate that product's limit.",
    "planTa": "நேர்ம அடிமானமும் அடுக்கும் பூச்சியத்தை அணுகுகின்றன. மடக்கை எடுத்துப் பெருக்கலாக மாற்றி அதன் எல்லையைக் காண்க.",
    "checkEn": "Write «x=e^{-u}». Then «x\\log x=-ue^{-u}\\to0» as «u\\to\\infty», and exponentiating gives one.",
    "checkTa": "«x=e^{-u}» என்க. «u\\to\\infty» எனில் «x\\log x=-ue^{-u}\\to0». அடுக்குக்குறிச் சார்பை எடுத்தால் ஒன்று கிடைக்கும்.",
    "steps": [
      {
        "m": 3,
        "en": "Rewrite the expression in a form whose limit can be evaluated.",
        "ta": "எல்லை காணக்கூடிய வடிவில் கோவையை மாற்றுக.",
        "math": [
          "\\log y=x\\log x=\\dfrac{\\log x}{\\dfrac1x}",
          "\\dfrac{\\dfrac1x}{-\\dfrac1{x^2}}=-x\\to0"
        ]
      },
      {
        "m": 2,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "1"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q9": {
    "diagram": null,
    "planEn": "The base tends to one while the exponent grows. Taking logarithms makes the standard small-increment logarithm limit available.",
    "planTa": "அடிமானம் ஒன்றை அணுகும்போது அடுக்கு வளர்கிறது. மடக்கை எடுத்தால் சிறு மாற்றத்திற்கான மடக்கை எல்லையைப் பயன்படுத்தலாம்.",
    "checkEn": "For «u>0», integration of the decreasing reciprocal gives «\\dfrac1{1+u}\\le\\dfrac{\\log(1+u)}u\\le1». Both bounds tend to one.",
    "checkTa": "«u>0»-க்கு இறங்கும் தலைகீழிச் சார்பைத் தொகையிட்டால் «\\dfrac1{1+u}\\le\\dfrac{\\log(1+u)}u\\le1». இரு வரம்புகளும் ஒன்றை அணுகுகின்றன.",
    "steps": [
      {
        "m": 3,
        "en": "Rewrite the expression in a form whose limit can be evaluated.",
        "ta": "எல்லை காணக்கூடிய வடிவில் கோவையை மாற்றுக.",
        "math": [
          "\\log\\left((1+u)^{\\dfrac1u}\\right)=\\dfrac{\\log(1+u)}{u}",
          "\\lim_{u\\to0^+}\\dfrac{\\log(1+u)}u=1"
        ]
      },
      {
        "m": 2,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "e"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q10": {
    "diagram": null,
    "planEn": "The sine is positive near the target angle, so a real logarithm is allowed. Use cotangent to turn the product of log-sine and tangent into a quotient.",
    "planTa": "கொடுத்த கோணத்திற்கு அருகில் சைன் நேர்மம். எனவே மெய் மடக்கை எடுக்கலாம். மடக்கைச் சைன், டேன்ஜென்ட் பெருக்கலை கொடேன்ஜென்ட் மூலம் பின்னமாக்குக.",
    "checkEn": "With «h=x-\\dfrac\\pi2», the base becomes «\\cos h» and the exponent becomes «-\\cot h». Their logarithmic product is of order «h», so it tends to zero from either side.",
    "checkTa": "«h=x-\\dfrac\\pi2» எனில் அடிமானம் «\\cos h», அடுக்கு «-\\cot h». மடக்கைப் பெருக்கலின் வரிசை «h». எனவே இருபுறமும் அது பூச்சியத்தை அணுகுகிறது.",
    "steps": [
      {
        "m": 3,
        "en": "Near the given angle the sine is positive. Take logarithms and use a quotient of two expressions tending to zero.",
        "ta": "கொடுத்த கோணத்திற்கு அருகில் சைன் நேர்மம். மடக்கையை எடுத்து, பூச்சியத்தை அணுகும் இரு கோவைகளின் பின்னமாக எழுதுக.",
        "math": [
          "\\log\\bigl((\\sin x)^{\\tan x}\\bigr)=\\dfrac{\\log(\\sin x)}{\\cot x}",
          "\\dfrac{\\cot x}{-\\csc^2x}=-\\cos x\\sin x\\to0"
        ]
      },
      {
        "m": 2,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "1"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q11": {
    "diagram": null,
    "planEn": "Cosine is positive near zero and approaches one. Compare its logarithm with the square of the input before returning from the logarithm.",
    "planTa": "பூச்சியத்திற்கு அருகே கொசைன் நேர்மம், ஒன்றை அணுகுகிறது. மடக்கையிலிருந்து மீளுமுன் அதன் மடக்கையை உள்ளீட்டின் வர்க்கத்துடன் ஒப்பிடுக.",
    "checkEn": "The cosine expansion gives «\\cos x=1-\\dfrac{x^2}{2}+O(x^4)». Therefore «\\log(\\cos x)=-\\dfrac{x^2}{2}+O(x^4)», confirming the logarithmic limit.",
    "checkTa": "கொசைன் விரிவு «\\cos x=1-\\dfrac{x^2}{2}+O(x^4)». எனவே «\\log(\\cos x)=-\\dfrac{x^2}{2}+O(x^4)». இது மடக்கை எல்லையை உறுதிப்படுத்துகிறது.",
    "steps": [
      {
        "m": 3,
        "en": "The cosine is positive near zero. Take the logarithm and apply L’Hôpital’s rule.",
        "ta": "பூச்சியத்திற்கு அருகில் கொசைன் நேர்மம். மடக்கையை எடுத்துப் பின் லோபிதாலின் விதியைப் பயன்படுத்துக.",
        "math": [
          "\\log\\bigl((\\cos x)^{\\dfrac1{x^2}}\\bigr)=\\dfrac{\\log(\\cos x)}{x^2}",
          "-\\dfrac{\\tan x}{2x}\\to-\\dfrac12"
        ]
      },
      {
        "m": 2,
        "en": "The limit is",
        "ta": "எல்லை மதிப்பு",
        "math": [
          "e^{-\\dfrac12}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.5-q12": {
    "diagram": null,
    "planEn": "Keep the annual rate and number of years fixed while compounding frequency increases. Isolate the growth factor and find its limiting logarithm.",
    "planTa": "வட்டிவீதமும் ஆண்டுகளும் நிலையாக இருக்க, கூட்டுவட்டி கணக்கிடும் எண்ணிக்கை வளர்கிறது. வளர்ச்சிக் காரணியைப் பிரித்து அதன் மடக்கை எல்லையைக் காண்க.",
    "checkEn": "The expansion «\\log(1+\\dfrac rn)=\\dfrac rn+O(n^{-2})» gives logarithmic growth «rt+O(n^{-1})». For zero interest the factor is identically one.",
    "checkTa": "«\\log(1+\\dfrac rn)=\\dfrac rn+O(n^{-2})» விரிவு மடக்கை வளர்ச்சியை «rt+O(n^{-1})» எனத் தருகிறது. வட்டி பூச்சியமெனில் காரணி எப்போதும் ஒன்று.",
    "steps": [
      {
        "m": 2,
        "en": "Rewrite the expression in a form whose limit can be evaluated.",
        "ta": "எல்லை காணக்கூடிய வடிவில் கோவையை மாற்றுக.",
        "math": [
          "\\log\\left(\\dfrac{A}{A_0}\\right)=nt\\log\\left(1+\\dfrac rn\\right)"
        ]
      },
      {
        "m": 2,
        "en": "Rewrite the expression in a form whose limit can be evaluated.",
        "ta": "எல்லை காணக்கூடிய வடிவில் கோவையை மாற்றுக.",
        "math": [
          "nt\\log\\left(1+\\dfrac rn\\right)=rt\\dfrac{\\log(1+u)}u",
          "rt\\dfrac{\\log(1+u)}u\\to rt"
        ]
      },
      {
        "m": 1,
        "en": "The continuously compounded amount is",
        "ta": "தொடர்ச்சியான கூட்டு வட்டித் தொகை",
        "math": [
          "A=A_0e^{rt}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.6-q1-i": {
    "diagram": null,
    "planEn": "A continuous quadratic attains both extrema on the closed interval. Compare its stationary point and both endpoints.",
    "planTa": "தொடர்ச்சியான இருபடிச் சார்பு மூடிய இடைவெளியில் இரு அறுதி மதிப்புகளையும் அடையும். நிலைப்புள்ளியையும் இரு முனைகளையும் ஒப்பிடுக.",
    "checkEn": "From «f(x)=(x-6)^2-26», the smallest squared distance to six is zero and the largest is at the left endpoint, confirming both extrema.",
    "checkTa": "«f(x)=(x-6)^2-26». ஆறிலிருந்து தொலைவின் வர்க்கம் குறைந்தபட்சம் பூச்சியம். அது இடது முனையில் அதிகமாகிறது. எனவே இரு அறுதி மதிப்புகளும் உறுதியாகின்றன.",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate and check the interior zero of the derivative together with the two endpoints.",
        "ta": "வகையிட்டு, வகைக்கெழு பூச்சியமாகும் உட்புள்ளியையும் இரு முனைகளையும் சரிபார்க்கவும்.",
        "math": [
          "f^{\\prime}(x)=2(x-6)",
          "f(1)=-1,\\quad f(6)=-26",
          "f(7)=-25"
        ]
      },
      {
        "m": 1,
        "en": "Compare function values and classify the extrema.",
        "ta": "சார்பு மதிப்புகளை ஒப்பிட்டு அறுதி மதிப்புகளை வகைப்படுத்துக.",
        "math": [
          "f_{\\max}=-1,\\quad f_{\\min}=-26"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.6-q1-ii": {
    "diagram": null,
    "planEn": "Check all interior stationary points of the quartic and both included endpoints. A stationary point can occur without a turn.",
    "planTa": "நாற்படிச் சார்பின் எல்லா உட்புற நிலைப்புள்ளிகளையும் இரு முனைகளையும் சோதிக்கவும். நிலைப்புள்ளி இருந்தாலும் திசை மாறாமல் இருக்கலாம்.",
    "checkEn": "The derivative is negative on both sides of zero until one, then positive to two. This confirms the minimum at one, leaving the two endpoints for the maximum comparison.",
    "checkTa": "வகைக்கெழு பூச்சியத்தின் இருபுறமும் ஒன்று வரை எதிர்மம். பின்னர் இரண்டு வரை நேர்மம். எனவே ஒன்றில் சிறுமம். பெருமத்திற்கு இரு முனைகளை ஒப்பிட வேண்டும்.",
    "steps": [
      {
        "m": 2,
        "en": "Factor the derivative, then evaluate the function at the two interior stationary points and both endpoints.",
        "ta": "வகைக்கெழுவைக் காரணிப்படுத்தி இரு உட்பகுதி நிலைப்புள்ளிகளிலும் இரு முனைகளிலும் சார்பை மதிப்பிடுக.",
        "math": [
          "f^{\\prime}(x)=12x^2(x-1)",
          "f(-1)=7,\\quad f(0)=0",
          "f(1)=-1,\\quad f(2)=16"
        ]
      },
      {
        "m": 1,
        "en": "Compare function values and classify the extrema.",
        "ta": "சார்பு மதிப்புகளை ஒப்பிட்டு அறுதி மதிப்புகளை வகைப்படுத்துக.",
        "math": [
          "f_{\\max}=16,\\quad f_{\\min}=-1"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.6-q1-iii": {
    "diagram": null,
    "planEn": "Real cube roots allow negative inputs here. The cube-root substitution preserves the closed interval and turns the problem into a polynomial extremum search.",
    "planTa": "மெய் கனமூலம் எதிர்ம உள்ளீடுகளையும் அனுமதிக்கிறது. கனமூலப் பிரதியீடு மூடிய இடைவெளியைப் பாதுகாத்து, கணக்கைப் பல்லுறுப்புக்கோவை அறுதி மதிப்புக் கணக்காக மாற்றுகிறது.",
    "checkEn": "The derivative in «u» gives a decrease up to one half and an increase afterwards. Also «g(-1)=9>g(1)=3», so the larger endpoint value is the maximum.",
    "checkTa": "«u»-ஐப் பொறுத்த வகைக்கெழு அரை வரை இறக்கத்தையும் பின்னர் ஏற்றத்தையும் காட்டுகிறது. «g(-1)=9>g(1)=3». பெரிய முனை மதிப்பே அறுதிப் பெருமம்.",
    "steps": [
      {
        "m": 3,
        "en": "Use the first derivative to locate and classify candidates.",
        "ta": "நிலை உள்ளீடுகளைக் கண்டறிந்து வகைப்படுத்த முதல் வகைக்கெழுவைப் பயன்படுத்துக.",
        "math": [
          "g(u)=6u^4-3u",
          "g^{\\prime}(u)=24u^3-3=0",
          "u=\\dfrac12\\ \\Rightarrow\\ x=\\dfrac18"
        ]
      },
      {
        "m": 2,
        "en": "Maximum 9 at the left endpoint. The minimum is",
        "ta": "இடது முனையில் மீப்பெரு மதிப்பு 9. மீச்சிறு மதிப்பு",
        "math": [
          "g(-1)=9,\\quad g(0)=0,\\quad g(1)=3",
          "g\\left(\\dfrac12\\right)=-\\dfrac98"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.6-q1-iv": {
    "diagram": null,
    "planEn": "Find the interior roots of the first derivative and compare the function there and at the two endpoints. Only sine values from zero to one are admissible.",
    "planTa": "முதல் வகைக்கெழுவின் உட்புற மூலங்களைக் கண்டு அங்கும் இரு முனைகளிலும் சார்பு மதிப்புகளை ஒப்பிடுக. சைன் மதிப்பு பூச்சியத்திலிருந்து ஒன்று வரை மட்டுமே அமையும்.",
    "checkEn": "On this interval the sign of «(1-2\\sin x)(1+\\sin x)» changes from positive to negative at «\\dfrac\\pi6». The endpoint values are respectively 2 and zero.",
    "checkTa": "இவ்விடைவெளியில் «(1-2\\sin x)(1+\\sin x)»-ன் குறி «\\dfrac\\pi6»-இல் நேர்மத்திலிருந்து எதிர்மமாகிறது. முனை மதிப்புகள் முறையே 2, பூச்சியம்.",
    "steps": [
      {
        "m": 3,
        "en": "Differentiate and rewrite the double-angle cosine in terms of sine.",
        "ta": "வகையிட்டு இரட்டைக் கோணக் கொசைனைச் சைன் மூலம் எழுதுக.",
        "math": [
          "f^{\\prime}(x)=2(\\cos 2x-\\sin x)",
          "(2\\sin x-1)(\\sin x+1)=0",
          "x=\\dfrac\\pi6"
        ]
      },
      {
        "m": 2,
        "en": "Compare function values and classify the extrema.",
        "ta": "சார்பு மதிப்புகளை ஒப்பிட்டு அறுதி மதிப்புகளை வகைப்படுத்துக.",
        "math": [
          "f(0)=2,\\quad f\\left(\\dfrac\\pi2\\right)=0",
          "f\\left(\\dfrac\\pi6\\right)=\\dfrac{3\\sqrt3}{2}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.6-q2-i": {
    "diagram": null,
    "planEn": "The first derivative partitions the real line into intervals of increasing and decreasing values. Evaluate the cubic only at genuine transitions to obtain extrema.",
    "planTa": "முதல் வகைக்கெழு மெய்க்கோட்டை ஏறும், இறங்கும் இடைவெளிகளாகப் பிரிக்கிறது. உண்மையான குறி மாற்றப் புள்ளிகளில் முப்படிச் சார்பை மதிப்பிட்டு அறுதி மதிப்புகளைக் காண்க.",
    "checkEn": "At test inputs «-3,0,2», slope signs are positive, negative, positive. Evaluating the original cubic at the separating inputs gives 20 and «-7».",
    "checkTa": "«-3,0,2» சோதனை உள்ளீடுகளின் சாய்வுக் குறிகள் நேர்மம், எதிர்மம், நேர்மம். பிரிக்கும் உள்ளீடுகளில் மூலச் சார்பை மதிப்பிட்டால் 20, «-7».",
    "steps": [
      {
        "m": 2,
        "en": "Factor the derivative and test its sign in each interval.",
        "ta": "வகைக்கெழுவைக் காரணிப்படுத்தி ஒவ்வொரு இடைவெளியிலும் அதன் குறியைச் சோதிக்கவும்.",
        "math": [
          "f'(x)=6(x+2)(x-1)",
          "\\begin{array}{c|ccc}x&(-\\infty,-2)&(-2,1)&(1,\\infty)\\\\\\hline f^\\prime&+&-&+\\end{array}"
        ]
      },
      {
        "m": 1,
        "en": "Increasing on the first two intervals and decreasing on the third. The local maximum is 20 at −2, and the local minimum is −7 at 1.",
        "ta": "முதல் இரு இடைவெளிகளில் ஏறும்; மூன்றாம் இடைவெளியில் இறங்கும். −2-இல் இடஞ்சார்ந்த பெறுமம் 20; 1-இல் இடஞ்சார்ந்த சிறுமம் −7.",
        "math": [
          "(-\\infty,-2),\\quad(1,\\infty)",
          "(-2,1)",
          "f(-2)=20,\\quad f(1)=-7"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.6-q2-ii": {
    "diagram": null,
    "planEn": "Separate the two domain components at five before using the derivative. A strict slope sign on each component determines monotonicity there.",
    "planTa": "வகைக்கெழுவைப் பயன்படுத்துமுன் ஐந்தில் சார்பகத்தை இரு பகுதிகளாகப் பிரிக்கவும். ஒவ்வொரு பகுதியிலும் வகைக்கெழுவின் நிலையான குறி அதன் ஓரியல்பைத் தீர்மானிக்கிறது.",
    "checkEn": "In «1+\\dfrac5{x-5}», the reciprocal term decreases on each side of five. The point five is excluded and cannot be an extremum.",
    "checkTa": "«1+\\dfrac5{x-5}»-இல் தலைகீழ் உறுப்பு ஐந்தின் இருபுறமும் தனித்தனியே இறங்குகிறது. ஐந்து சார்பகத்தில் இல்லாததால் அறுதி மதிப்புப் புள்ளியல்ல.",
    "steps": [
      {
        "m": 2,
        "en": "Exclude five from the domain and differentiate using the quotient rule.",
        "ta": "சார்பகத்திலிருந்து 5-ஐ நீக்கிப் பின்ன விதியால் வகையிடுக.",
        "math": [
          "f^{\\prime}(x)=-\\dfrac5{(x-5)^2}<0"
        ]
      },
      {
        "m": 1,
        "en": "Decreasing on both intervals, with no local extrema.",
        "ta": "இரு இடைவெளிகளிலும் இறங்கும். இடஞ்சார்ந்த அறுதி மதிப்புகள் இல்லை.",
        "math": [
          "(-\\infty,5),\\quad(5,\\infty)"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.6-q2-iii": {
    "diagram": null,
    "planEn": "The denominator vanishes at zero. Test the derivative separately to the left and right and look for local turns inside the domain.",
    "planTa": "பகுதி பூச்சியத்தில் மறைகிறது. இடப்புறம், வலப்புறத்தில் வகைக்கெழுவைத் தனித்தனியே சோதித்து சார்பகத்திற்குள் திருப்பம் உள்ளதா எனக் காண்க.",
    "checkEn": "The derivative sign is positive on each branch, but «f(-1)>0>f(1)». This also shows why the two branches cannot be called one increasing interval.",
    "checkTa": "ஒவ்வொரு கிளையிலும் வகைக்கெழு நேர்மம். ஆனால் «f(-1)>0>f(1)». எனவே இரு கிளைகளும் ஒரே ஏறும் இடைவெளியாக அமையாது.",
    "steps": [
      {
        "m": 2,
        "en": "The original denominator vanishes at zero. Differentiate on either side.",
        "ta": "மூலப் பகுதி பூச்சியத்தில் மறைகிறது. அதன் இருபுறங்களிலும் வகையிடுக.",
        "math": [
          "f^{\\prime}(x)=\\dfrac{e^x}{(1-e^x)^2}>0"
        ]
      },
      {
        "m": 1,
        "en": "Increasing on both intervals, with no local extrema.",
        "ta": "இரு இடைவெளிகளிலும் ஏறும். இடஞ்சார்ந்த அறுதி மதிப்புகள் இல்லை.",
        "math": [
          "(-\\infty,0),\\quad(0,\\infty)"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.6-q2-iv": {
    "diagram": null,
    "planEn": "Restrict the logarithm to positive inputs. Then solve for the derivative's zero and compare its sign on either side.",
    "planTa": "மடக்கைக்கு நேர்ம உள்ளீடுகளை மட்டும் கொள்க. பிறகு வகைக்கெழுவின் மூலத்தைக் கண்டறிந்து அதன் இருபுறக் குறிகளை ஒப்பிடுக.",
    "checkEn": "Since «f''(x)=2x+\\dfrac1{x^2}>0» on the positive domain, the sole stationary point is a strict minimum. Its ordinate is one third.",
    "checkTa": "நேர்ம சார்பகத்தில் «f''(x)=2x+\\dfrac1{x^2}>0». ஆகவே ஒரே நிலைப்புள்ளி கண்டிப்பான சிறுமம். அதன் சார்பு மதிப்பு மூன்றில் ஒன்று.",
    "steps": [
      {
        "m": 2,
        "en": "The logarithm requires positive inputs. Differentiate and use the sign of the numerator.",
        "ta": "மடக்கைக்கு நேர்ம உள்ளீடுகள் தேவை. வகையிட்டு தொகுதியின் குறியைப் பயன்படுத்துக.",
        "math": [
          "f^{\\prime}(x)=x^2-\\dfrac1x=\\dfrac{x^3-1}x"
        ]
      },
      {
        "m": 1,
        "en": "Compare function values and classify the extrema.",
        "ta": "சார்பு மதிப்புகளை ஒப்பிட்டு அறுதி மதிப்புகளை வகைப்படுத்துக.",
        "math": [
          "f(1)=\\dfrac13"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.6-q2-v": {
    "diagram": null,
    "planEn": "Use the double-angle derivative to find all turning candidates in the stated open interval. Exclude its two endpoints.",
    "planTa": "கொடுத்த திறந்த இடைவெளியில் திருப்பப் புள்ளிகளைக் காண இரட்டைக் கோண வகைக்கெழுவைப் பயன்படுத்துக. இடைவெளியின் இரு முனைகளையும் விலக்குக.",
    "checkEn": "Rewriting «f(x)=5+\\dfrac12\\sin2x» independently gives range limits «\\dfrac92,\\dfrac{11}2», reached when the sine takes its extreme values.",
    "checkTa": "«f(x)=5+\\dfrac12\\sin2x» என எழுதினால் மதிப்பக எல்லைகள் «\\dfrac92,\\dfrac{11}2». சைன் அதன் அறுதி மதிப்புகளை எடுக்கும்போது அவை அடையப்படுகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Find the four interior zeros of the double-angle cosine.",
        "ta": "இரட்டைக் கோணக் கொசைனின் நான்கு உட்புற மூலங்களைக் காண்க.",
        "math": [
          "f'(x)=\\cos 2x",
          "x\\in\\left\\{\\dfrac\\pi4,\\dfrac{3\\pi}4,\\dfrac{5\\pi}4,\\dfrac{7\\pi}4\\right\\}"
        ]
      },
      {
        "m": 1,
        "en": "Read successive derivative signs from left to right.",
        "ta": "இடமிருந்து வலமாக அடுத்தடுத்த வகைக்கெழுக் குறிகளைப் படிக்கவும்.",
        "math": [
          "+,\\quad-,\\quad+,\\quad-,\\quad+"
        ]
      },
      {
        "m": 1,
        "en": "Compare function values and classify the extrema.",
        "ta": "சார்பு மதிப்புகளை ஒப்பிட்டு அறுதி மதிப்புகளை வகைப்படுத்துக.",
        "math": [
          "\\begin{aligned}f\\left(\\dfrac\\pi4\\right)&=f\\left(\\dfrac{5\\pi}4\\right)=\\dfrac{11}2\\\\f\\left(\\dfrac{3\\pi}4\\right)&=f\\left(\\dfrac{7\\pi}4\\right)=\\dfrac92\\end{aligned}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 3,
      "detailedStep": 3
    }
  },
  "g12-ch7-ex7.7-q1-i": {
    "diagram": null,
    "planEn": "Concavity comes from the sign of the second derivative. Find its two candidate changes, then calculate the corresponding points on the original curve.",
    "planTa": "இரண்டாம் வகைக்கெழுவின் குறி குழிவைத் தருகிறது. குறி மாறக்கூடிய இரு உள்ளீடுகளைக் கண்டு மூல வளைவரையில் அவற்றுக்குரிய புள்ளிகளைக் காண்க.",
    "checkEn": "At inputs 1, 3 and 5 the curvature signs are positive, negative and positive. Thus both zeros mark genuine changes, even though the slope is zero at four.",
    "checkTa": "1, 3, 5 உள்ளீடுகளில் குழிவுக் குறிகள் நேர்மம், எதிர்மம், நேர்மம். ஆகவே இரு மூலங்களிலும் குழிவு மாறுகிறது. நான்கில் சாய்வும் பூச்சியம்.",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate twice and look for changes of concavity.",
        "ta": "இருமுறை வகையிட்டுக் குழிவு மாற்றங்களைக் காண்க.",
        "math": [
          "f''(x)=12(x-2)(x-4)",
          "\\begin{array}{c|ccc}x&(-\\infty,2)&(2,4)&(4,\\infty)\\\\\\hline f^{\\prime\\prime}&+&-&+\\end{array}"
        ]
      },
      {
        "m": 1,
        "en": "Concave up on the first two intervals, down on the third. The two inflection points follow.",
        "ta": "முதல் இரு இடைவெளிகளில் மேல்நோக்கிக் குழிவு; மூன்றாமதில் கீழ்நோக்கிக் குழிவு. வளைவு மாற்றப் புள்ளிகள் கீழே.",
        "math": [
          "(-\\infty,2),\\quad(4,\\infty)",
          "(2,4)",
          "(2,-16),\\quad(4,0)"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.7-q1-ii": {
    "diagram": null,
    "planEn": "Two differentiations turn sine plus cosine into its negative. Solve for its zeros inside the stated period and read the signs between them.",
    "planTa": "இருமுறை வகையிட்டால் சைன், கொசைன் கூடுதலின் எதிர்மம் கிடைக்கும். கொடுத்த சுற்றுக்குள் அதன் மூலங்களையும் இடைப்பட்ட குறிகளையும் காண்க.",
    "checkEn": "At «\\dfrac\\pi2,\\pi,\\dfrac{15\\pi}8» the second-derivative signs are negative, positive, negative. At both sign changes the original sum is zero.",
    "checkTa": "«\\dfrac\\pi2,\\pi,\\dfrac{15\\pi}8»-இல் இரண்டாம் வகைக்கெழுக் குறிகள் எதிர்மம், நேர்மம், எதிர்மம். குறி மாறும் இரு இடங்களிலும் மூலச் சார்பு பூச்சியம்.",
    "steps": [
      {
        "m": 2,
        "en": "The second derivative is the negative of the original function. Express that sum of sine and cosine as one shifted sine.",
        "ta": "இரண்டாம் வகைக்கெழு மூலச் சார்பின் எதிர்மம். சைன், கொசைன் கூடுதலை ஓர் இடமாற்றச் சைனாக எழுதுக.",
        "math": [
          "f^{\\prime\\prime}(x)=-\\sqrt2\\sin(x+\\dfrac{\\pi}{4})",
          "x=\\dfrac{3\\pi}4,\\ \\dfrac{7\\pi}4"
        ]
      },
      {
        "m": 1,
        "en": "Concave up on the first interval and down on the next two. The last line gives the inflection points.",
        "ta": "முதல் இடைவெளியில் மேல்நோக்கிக் குழிவு; அடுத்த இரண்டில் கீழ்நோக்கிக் குழிவு. இறுதி வரியில் வளைவு மாற்றப் புள்ளிகள்.",
        "math": [
          "(\\dfrac{3\\pi}{4},\\dfrac{7\\pi}{4})",
          "(0,\\dfrac{3\\pi}{4}),\\ (\\dfrac{7\\pi}{4},2\\pi)",
          "(\\dfrac{3\\pi}{4},0),\\ (\\dfrac{7\\pi}{4},0)"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.7-q1-iii": {
    "diagram": null,
    "planEn": "The exponential difference is defined on all real inputs. Compare the two exponentials after differentiating twice, then locate any sign change.",
    "planTa": "அடுக்குக்குறிகளின் வேறுபாடு எல்லா மெய் உள்ளீடுகளிலும் வரையறுக்கப்படுகிறது. இருமுறை வகையிட்ட பின் இரு அடுக்குக்குறிகளையும் ஒப்பிட்டு குறி மாற்றத்தைக் காண்க.",
    "checkEn": "The second derivative is odd and strictly increasing because its derivative is «\\dfrac12(e^x+e^{-x})>0». So its only sign change occurs at the origin.",
    "checkTa": "இரண்டாம் வகைக்கெழு ஒற்றைச் சார்பு. அதன் வகைக்கெழு «\\dfrac12(e^x+e^{-x})>0» என்பதால் அது கண்டிப்பாக ஏறுகிறது. ஆகவே ஆதியில் மட்டுமே குறி மாறும்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate twice. The second derivative equals the original function.",
        "ta": "இருமுறை வகையிடுக. இரண்டாம் வகைக்கெழு மூலச் சார்பிற்குச் சமம்.",
        "math": [
          "f^{\\prime\\prime}(x)=\\dfrac12(e^x-e^{-x})"
        ]
      },
      {
        "m": 1,
        "en": "Concave down for x < 0 and up for x > 0. The inflection point is the origin.",
        "ta": "x < 0-இல் கீழ்நோக்கிக் குழிவு; x > 0-இல் மேல்நோக்கிக் குழிவு. ஆதியே வளைவு மாற்றப் புள்ளி.",
        "math": [
          "(0,0)"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.7-q2-i": {
    "diagram": null,
    "planEn": "The first derivative supplies three stationary candidates. Use the second derivative at each and switch to the first-derivative sign when the second derivative vanishes.",
    "planTa": "முதல் வகைக்கெழு மூன்று நிலை உள்ளீடுகளைத் தருகிறது. ஒவ்வொன்றிலும் இரண்டாம் வகைக்கெழுவைச் சோதிக்கவும். அது பூச்சியம் எனில் முதல் வகைக்கெழுவின் குறியைப் பயன்படுத்துக.",
    "checkEn": "The derivative sign runs negative, positive, positive, negative across «-1,0,1». The unchanged sign at zero excludes it and confirms the minimum and maximum types at the other two.",
    "checkTa": "«-1,0,1» புள்ளிகளால் பிரியும் பகுதிகளில் வகைக்கெழுக் குறிகள் எதிர்மம், நேர்மம், நேர்மம், எதிர்மம். பூச்சியத்தில் குறி மாறவில்லை. மற்ற இரு புள்ளிகளில் சிறுமமும் பெருமமும் உறுதியாகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Identify all stationary points and evaluate the second derivative.",
        "ta": "எல்லா நிலைப்புள்ளிகளையும் கண்டறிந்து இரண்டாம் வகைக்கெழுவை மதிப்பிடுக.",
        "math": [
          "f'(x)=15x^2(1-x^2)",
          "f''(x)=30x-60x^3",
          "f''(-1)=30,\\quad f''(0)=0,\\quad f''(1)=-30"
        ]
      },
      {
        "m": 1,
        "en": "At zero the first derivative stays positive on either side, so no extremum occurs there.",
        "ta": "பூச்சியத்தின் இருபுறமும் முதல் வகைக்கெழு நேர்மமாகவே உள்ளது. எனவே அங்கு பெருமமோ சிறுமமோ இல்லை.",
        "math": [
          "f'(x)>0\\quad(-1<x<1,\\ x\\ne0)"
        ]
      },
      {
        "m": 1,
        "en": "Give the corresponding values on the original curve.",
        "ta": "மூல வளைவரையில் தொடர்புடைய மதிப்புகளை எழுதுக.",
        "math": [
          "f(-1)=-2,\\quad f(1)=2"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 3,
      "detailedStep": 3
    }
  },
  "g12-ch7-ex7.7-q2-ii": {
    "diagram": null,
    "planEn": "Use the product rule on the positive domain. A positive second derivative at the one stationary point establishes a local minimum.",
    "planTa": "நேர்ம சார்பகத்தில் பெருக்கல் விதியைப் பயன்படுத்துக. ஒரே நிலைப்புள்ளியில் இரண்டாம் வகைக்கெழு நேர்மமெனில் இடஞ்சார்ந்த சிறுமம் கிடைக்கும்.",
    "checkEn": "As the increasing logarithm passes «-1», the first derivative changes from negative to positive. At that input «x\\log x=-e^{-1}».",
    "checkTa": "ஏறும் மடக்கை «-1»-ஐக் கடக்கையில் முதல் வகைக்கெழு எதிர்மத்திலிருந்து நேர்மமாகிறது. அந்த உள்ளீட்டில் «x\\log x=-e^{-1}».",
    "steps": [
      {
        "m": 2,
        "en": "Use the positive domain of the logarithm. Set the first derivative to zero and evaluate the second.",
        "ta": "மடக்கையின் நேர்மச் சார்பகத்தைப் பயன்படுத்துக. முதல் வகைக்கெழுவைப் பூச்சியமாக்கி இரண்டாம் வகைக்கெழுவை மதிப்பிடுக.",
        "math": [
          "f^{\\prime}(x)=\\log x+1=0\\ \\Rightarrow\\ x=e^{-1}",
          "f^{\\prime\\prime}(x)=\\dfrac1x>0"
        ]
      },
      {
        "m": 1,
        "en": "The local minimum is",
        "ta": "இடஞ்சார்ந்த சிறுமம்",
        "math": [
          "f(e^{-1})=-e^{-1}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.7-q2-iii": {
    "diagram": null,
    "planEn": "The product has two stationary candidates because the exponential factor never vanishes. Use the sign of the second derivative at each candidate.",
    "planTa": "அடுக்குக்குறிக் காரணி பூச்சியமாகாது. எனவே பெருக்கலில் இரு நிலை உள்ளீடுகள் உள்ளன. ஒவ்வொன்றிலும் இரண்டாம் வகைக்கெழுவின் குறியைப் பயன்படுத்துக.",
    "checkEn": "The sign of «x(1-x)» changes from negative to positive at zero and from positive to negative at one. This independently confirms the classification.",
    "checkTa": "«x(1-x)»-ன் குறி பூச்சியத்தில் எதிர்மத்திலிருந்து நேர்மமாகவும் ஒன்றில் நேர்மத்திலிருந்து எதிர்மமாகவும் மாறுகிறது. இது வகைப்படுத்தலை உறுதிப்படுத்துகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Differentiate using the product rule. The exponential factor never vanishes.",
        "ta": "பெருக்கல் விதியால் வகையிடுக. அடுக்குக்குறிக் காரணி பூச்சியமாகாது.",
        "math": [
          "f^{\\prime}(x)=2x(1-x)e^{-2x}",
          "f^{\\prime\\prime}(0)=2,\\quad f^{\\prime\\prime}(1)=-2e^{-2}"
        ]
      },
      {
        "m": 1,
        "en": "Local minimum at zero and local maximum at one.",
        "ta": "பூச்சியத்தில் இடஞ்சார்ந்த சிறுமம். ஒன்றில் இடஞ்சார்ந்த பெறுமம்.",
        "math": [
          "f(0)=0,\\quad f(1)=e^{-2}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.7-q3": {
    "diagram": null,
    "planEn": "Use first-derivative signs to describe motion along the cubic and second-derivative signs to describe bending. Evaluate the original function at each separating input.",
    "planTa": "முதல் வகைக்கெழுக் குறிகளால் முப்படிச் சார்பின் ஏற்ற இறக்கத்தையும் இரண்டாம் வகைக்கெழுக் குறிகளால் குழிவையும் காண்க. பிரிக்கும் உள்ளீடுகளில் மூலச் சார்பை மதிப்பிடுக.",
    "checkEn": "Shifting by «u=x+\\dfrac14» rewrites the cubic as «4u^3-\\dfrac{27}{4}u+\\dfrac{21}{8}». Its centre is the inflection point, and its stationary points are equally spaced about that centre.",
    "checkTa": "«u=x+\\dfrac14» என நகர்த்தினால் முப்படிச் சார்பு «4u^3-\\dfrac{27}{4}u+\\dfrac{21}{8}». அதன் மையமே வளைவு மாற்றப் புள்ளி. இரு நிலைப்புள்ளிகளும் மையத்திலிருந்து சம தொலைவில் உள்ளன.",
    "steps": [
      {
        "m": 2,
        "en": "Use the factored first derivative for monotonicity.",
        "ta": "ஓரியல்புக்கு முதல் வகைக்கெழுவின் காரணிப்படுத்திய வடிவைப் பயன்படுத்துக.",
        "math": [
          "f'(x)=6(2x-1)(x+1)",
          "x=-1,\\quad x=\\dfrac12",
          "+,\\quad-,\\quad+"
        ]
      },
      {
        "m": 2,
        "en": "Use the second derivative for concavity and the inflection location.",
        "ta": "குழிவையும் வளைவு மாற்ற இடத்தையும் காண இரண்டாம் வகைக்கெழுவைப் பயன்படுத்துக.",
        "math": [
          "f''(x)=24x+6",
          "\\begin{aligned}x<-\\dfrac14 &:f^{\\prime\\prime}(x)<0\\\\x>-\\dfrac14 &:f^{\\prime\\prime}(x)>0\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Give the corresponding values on the original curve.",
        "ta": "மூல வளைவரையில் தொடர்புடைய மதிப்புகளை எழுதுக.",
        "math": [
          "f(-1)=6,\\quad f\\left(\\dfrac12\\right)=-\\dfrac34",
          "\\left(-\\dfrac14,\\dfrac{21}8\\right)"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 3,
      "detailedStep": 3
    }
  },
  "g12-ch7-ex7.8-q1": {
    "diagram": null,
    "planEn": "Use the fixed sum to express the product in one positive variable. The square form gives an upper bound that can actually be attained.",
    "planTa": "மாறாத கூடுதலால் பெருக்கலை ஒரு நேர்ம மாறியில் எழுதுக. வர்க்க வடிவம் அடையக்கூடிய மேலெல்லையைத் தருகிறது.",
    "checkEn": "The arithmetic mean is six. The geometric mean is at most six with equality for equal inputs, confirming product 36.",
    "checkTa": "கூட்டுச் சராசரி ஆறு. பெருக்குச் சராசரி ஆறுக்கு மிகாது. உள்ளீடுகள் சமமாகும்போது சமத்துவம் கிடைப்பதால் பெருக்கல் 36.",
    "steps": [
      {
        "m": 2,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "x(12-x)=36-(x-6)^2"
        ]
      },
      {
        "m": 1,
        "en": "The numbers are 6 and 6. The maximum product is 36.",
        "ta": "எண்கள் 6, 6. மீப்பெரு பெருக்கற்பலன் 36.",
        "math": [
          "x=6,\\quad 12-x=6,\\quad P_{\\max}=36"
        ]
      }
    ],
    "historical": {
      "session": "March 2024",
      "question": "35",
      "marks": 3
    }
  },
  "g12-ch7-ex7.8-q2": {
    "diagram": null,
    "planEn": "Use the fixed product to eliminate the second positive number. Minimize the resulting sum over positive inputs.",
    "planTa": "மாறாத பெருக்கலைப் பயன்படுத்தி இரண்டாவது நேர்ம எண்ணை நீக்குக. கிடைக்கும் கூடுதலை நேர்ம உள்ளீடுகளில் சிறுமமாக்குக.",
    "checkEn": "The arithmetic–geometric mean inequality gives «x+\\dfrac{20}{x}\\ge2\\sqrt{20}». Equality requires equal numbers, both «2\\sqrt5».",
    "checkTa": "கூட்டு–பெருக்குச் சராசரிச் சமனிலி «x+\\dfrac{20}{x}\\ge2\\sqrt{20}» எனத் தருகிறது. சமத்துவத்தில் இரு எண்களும் «2\\sqrt5».",
    "steps": [
      {
        "m": 2,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "S=x+\\dfrac{20}{x}",
          "S^{\\prime}=1-\\dfrac{20}{x^2}=0"
        ]
      },
      {
        "m": 1,
        "en": "Both numbers have this value.",
        "ta": "இரு எண்களுக்கும் ஒரே மதிப்பு.",
        "math": [
          "2\\sqrt5"
        ]
      }
    ]
  },
  "g12-ch7-ex7.8-q3": {
    "diagram": null,
    "planEn": "The constraint fixes the sum, so the sum of squares can be written in one variable. Identify the symmetric case where the square penalty vanishes.",
    "planTa": "நிபந்தனை கூடுதலை நிலைப்படுத்துகிறது. எனவே வர்க்கங்களின் கூடுதலை ஒரு மாறியில் எழுதலாம். வர்க்க உறுப்பு மறையும் சமச்சீர் நிலையைக் காண்க.",
    "checkEn": "The identity «2(x^2+y^2)=(x+y)^2+(x-y)^2» independently gives the lower bound 50, attained at equal inputs.",
    "checkTa": "«2(x^2+y^2)=(x+y)^2+(x-y)^2» முற்றொருமை கீழெல்லை 50 எனத் தருகிறது. சம உள்ளீடுகளில் அதை அடைகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Eliminate the second number and complete the square.",
        "ta": "இரண்டாம் எண்ணை நீக்கி முழு வர்க்கமாக்குக.",
        "math": [
          "y=10-x",
          "x^2+(10-x)^2=2(x-5)^2+50"
        ]
      },
      {
        "m": 1,
        "en": "The minimum is 50, attained when both numbers are 5.",
        "ta": "இரு எண்களும் 5 ஆகும்போது மீச்சிறு மதிப்பு 50.",
        "math": [
          "x=y=5,\\quad x^2+y^2=50"
        ]
      }
    ]
  },
  "g12-ch7-ex7.8-q4": {
    "diagram": null,
    "planEn": "Four sides use the full 40 metres of wire. Express one side in terms of the other and maximize their product over positive side lengths.",
    "planTa": "நான்கு பக்கங்களும் 40 மீட்டர் கம்பியைப் பயன்படுத்துகின்றன. ஒரு பக்கத்தை மற்றொன்றால் எழுதி நேர்ம பக்க நீளங்களில் அவற்றின் பெருக்கலைப் பெருமமாக்குக.",
    "checkEn": "The resulting area function has second derivative «-2». Its vertex has two ten-metre sides, satisfying the perimeter and giving area 100.",
    "checkTa": "பரப்புச் சார்பின் இரண்டாம் வகைக்கெழு «-2». அதன் உச்சியில் இரு பக்கங்களும் பத்து மீட்டர். சுற்றளவு நிபந்தனை நிறைவேறுகிறது; பரப்பு 100.",
    "steps": [
      {
        "m": 3,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "A=x(20-x)=100-(x-10)^2"
        ]
      },
      {
        "m": 2,
        "en": "Substitute the feasible optimum into the original quantities.",
        "ta": "சாத்தியமான உகம மதிப்பை மூல அளவுகளில் பிரதியிடுக.",
        "math": [
          "x=y=10,\\quad A_{\\max}=100\\ \\mathrm{m^2}"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "June 2025",
      "question": "44B",
      "marks": 5
    }
  },
  "g12-ch7-ex7.8-q5": {
    "diagram": null,
    "planEn": "Keep the printed rectangle and the whole sheet distinct. Add the left and right margins to width and the top and bottom margins to height before minimizing total area.",
    "planTa": "அச்சுப் பகுதியையும் முழுத் தாளையும் வேறுபடுத்துக. இடது, வலது ஓரங்களை அகலத்துடனும் மேல், கீழ் ஓரங்களை உயரத்துடனும் சேர்த்துப் பின் மொத்தப் பரப்பைச் சிறுமமாக்குக.",
    "checkEn": "At sheet dimensions 6 by 9 the print area is «(6-2)(9-3)=24». Also «3x+\\dfrac{48}{x}\\ge24» for positive width, with equality at four.",
    "checkTa": "தாள் அளவுகள் 6, 9 எனில் அச்சுப் பரப்பு «(6-2)(9-3)=24». நேர்ம அகலத்திற்கு «3x+\\dfrac{48}{x}\\ge24». நான்கில் சமத்துவம் கிடைக்கும்.",
    "steps": [
      {
        "m": 2,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "A=(x+2)\\left(\\dfrac{24}{x}+3\\right)",
          "A=30+3x+\\dfrac{48}{x}"
        ]
      },
      {
        "m": 2,
        "en": "Differentiate and take the positive stationary width.",
        "ta": "வகையிட்டு நேர்ம நிலை அகலத்தை எடுக்கவும்.",
        "math": [
          "A^{\\prime}=3-\\dfrac{48}{x^2}=0",
          "x=4"
        ]
      },
      {
        "m": 1,
        "en": "The page is 6 cm wide and 9 cm high.",
        "ta": "பக்கத்தின் அகலம் 6 செ.மீ., உயரம் 9 செ.மீ.",
        "math": [
          "x+2=6,\\quad \\dfrac{24}x+3=9"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.8-q6": {
    "diagram": null,
    "planEn": "Only three sides take fencing. Write the unfenced river-side dimension from the fixed area, then minimize the sum of the enclosed sides.",
    "planTa": "மூன்று பக்கங்களுக்கு மட்டுமே வேலி தேவை. மாறாத பரப்பிலிருந்து ஆற்றை ஒட்டிய பக்கத்தைக் கண்டு வேலி பக்கங்களின் கூடுதலைச் சிறுமமாக்குக.",
    "checkEn": "The proposed sides give «300\\cdot600=180000». For the two terms «2x» and «\\dfrac{180000}{x}», the arithmetic–geometric mean bound is 1200 and equality holds at those dimensions.",
    "checkTa": "கண்ட பக்கங்கள் «300\\cdot600=180000» எனப் பரப்பைத் தருகின்றன. «2x», «\\dfrac{180000}{x}» உறுப்புகளுக்குக் கூட்டு–பெருக்குச் சராசரி வரம்பு 1200. அந்த அளவுகளில் சமத்துவம் கிடைக்கிறது.",
    "steps": [
      {
        "m": 3,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "xy=180000",
          "L=2x+\\dfrac{180000}{x}",
          "L^{\\prime}=2-\\dfrac{180000}{x^2}=0"
        ]
      },
      {
        "m": 2,
        "en": "Minimum fencing is 1,200 m. Use two 300 m sides and one 600 m side.",
        "ta": "குறைந்தபட்ச வேலி 1,200 மீ. இரு 300 மீ பக்கங்களும் ஒரு 600 மீ பக்கமும் தேவை.",
        "math": [
          "2(300)+600=1200\\ \\mathrm{m}"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "July 2026",
      "question": "41B",
      "marks": 5
    }
  },
  "g12-ch7-ex7.8-q7": {
    "diagram": null,
    "planEn": "The rectangle’s diagonal is a diameter. This fixes the sum of the squared side lengths, which bounds their product.",
    "planTa": "செவ்வகத்தின் மூலைவிட்டம் வட்டத்தின் விட்டம். இதனால் பக்க நீளங்களின் வர்க்கக் கூடுதல் நிலையானது. அது அவற்றின் பெருக்கலைக் கட்டுப்படுத்துகிறது.",
    "checkEn": "At the proposed side length, the diagonal really is twenty. The area bound is attained when the two squared sides are equal.",
    "checkTa": "கண்ட பக்க நீளத்தில் மூலைவிட்டம் இருபது. இரு பக்கங்களின் வர்க்கங்களும் சமமாகும்போது பரப்பின் மேலெல்லை அடைகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "x^2+y^2=400",
          "2xy=400-(x-y)^2\\leq400"
        ]
      },
      {
        "m": 1,
        "en": "The two side lengths in centimetres are equal to",
        "ta": "சென்டிமீட்டரில் இரு பக்க நீளங்களும்",
        "math": [
          "10\\sqrt2"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.8-q8": {
    "diagram": null,
    "planEn": "A fixed perimeter fixes the sum of the side lengths. Compare the product of any two such lengths with the product when they are equal.",
    "planTa": "மாறாத சுற்றளவு பக்க நீளங்களின் கூடுதலை நிலைப்படுத்துகிறது. எந்த இரு பக்கங்களின் பெருக்கலையும் அவை சமமாகும்போது உள்ள பெருக்கலுடன் ஒப்பிடுக.",
    "checkEn": "The area function «x(\\dfrac P2-x)» is a downward parabola with vertex at «\\dfrac P4». The corresponding side lengths are equal.",
    "checkTa": "«x(\\dfrac P2-x)» பரப்புச் சார்பு கீழ்நோக்கிய பரவளையம். அதன் உச்சி «\\dfrac P4»-இல் உள்ளது. அதற்குரிய பக்க நீளங்கள் சமம்.",
    "steps": [
      {
        "m": 3,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "x+y=\\dfrac P2",
          "xy=\\dfrac{(x+y)^2-(x-y)^2}{4}"
        ]
      },
      {
        "m": 2,
        "en": "A square maximizes the area.",
        "ta": "சதுரமே மீப்பெரு பரப்பைக் கொண்டது.",
        "math": [
          "x=y=\\dfrac P4",
          "A_{\\max}=\\dfrac{P^2}{16}"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "July 2024",
      "question": "47B",
      "marks": 5
    }
  },
  "g12-ch7-ex7.8-q9": {
    "diagram": null,
    "planEn": "Use half the width and the height as the legs of a right triangle with radius as hypotenuse. Express the rectangular area using those two legs.",
    "planTa": "அரை அகலத்தையும் உயரத்தையும் செங்கோண முக்கோணத்தின் பக்கங்களாகவும் ஆரத்தைக் கர்ணமாகவும் கொள்க. அந்த இரு பக்கங்களால் செவ்வகப் பரப்பை எழுதுக.",
    "checkEn": "Writing «x=r\\cos\\theta» and «y=r\\sin\\theta» gives «A=r^2\\sin2\\theta». The area is maximal at a forty-five-degree angle, giving equal legs.",
    "checkTa": "«x=r\\cos\\theta», «y=r\\sin\\theta» எனில் «A=r^2\\sin2\\theta». 45 பாகைக் கோணத்தில் பரப்பு பெருமம். செங்கோணப் பக்கங்கள் சமம்.",
    "steps": [
      {
        "m": 3,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "x^2+y^2=r^2",
          "A=2xy=r^2-(x-y)^2"
        ]
      },
      {
        "m": 2,
        "en": "The width and height in centimetres are",
        "ta": "முறையே அகலம், உயரம், சென்டிமீட்டரில்.",
        "math": [
          "r\\sqrt2,\\quad \\dfrac r{\\sqrt2}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.8-q10": {
    "diagram": null,
    "planEn": "Count the square base once and the four side faces, since the box is open. Solve for height and maximize volume over feasible positive dimensions.",
    "planTa": "பெட்டி திறந்துள்ளதால் சதுர அடியை ஒருமுறையும் நான்கு பக்க முகங்களையும் கணக்கிடுக. உயரத்தைக் கண்டு சாத்தியமான நேர்ம அளவுகளில் கன அளவைப் பெருமமாக்குக.",
    "checkEn": "At the proposed dimensions the area is «36+4(6)(3)=108». The volume derivative changes from positive to negative at six within «0<x<\\sqrt{108}».",
    "checkTa": "கண்ட அளவுகளில் பரப்பு «36+4(6)(3)=108». «0<x<\\sqrt{108}» இடைவெளிக்குள் ஆறில் கன அளவின் வகைக்கெழு நேர்மத்திலிருந்து எதிர்மமாகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "x^2+4xh=108",
          "V=x^2h=\\dfrac{108x-x^3}{4}",
          "V^{\\prime}=\\dfrac{108-3x^2}{4}=0"
        ]
      },
      {
        "m": 1,
        "en": "Use a 6 cm square base and a 3 cm height.",
        "ta": "6 செ.மீ. பக்கமுள்ள சதுர அடித்தளத்தையும் 3 செ.மீ. உயரத்தையும் பயன்படுத்துக.",
        "math": [
          "x=6,\\quad h=\\dfrac{108-36}{24}=3"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.8-q11": {
    "diagram": null,
    "planEn": "The constraint relates positive radius and height. Find the interior maximum, then distinguish the limiting volume near the ends from what a nondegenerate cylinder attains.",
    "planTa": "நிபந்தனை நேர்ம ஆரத்தையும் உயரத்தையும் இணைக்கிறது. உட்புறப் பெருமத்தைக் கண்டு, முனைகளை அணுகும் கன அளவைச் சிதைவற்ற உருளை அடையும் மதிப்பிலிருந்து வேறுபடுத்துக.",
    "checkEn": "Apply the arithmetic–geometric mean inequality to «\\dfrac r2,\\dfrac r2,h». Equality gives «r=4,\\ h=2» and volume «32\\pi». Either zero dimension forces zero volume.",
    "checkTa": "«\\dfrac r2,\\dfrac r2,h» உறுப்புகளுக்குக் கூட்டு–பெருக்குச் சராசரிச் சமனிலியைப் பயன்படுத்துக. சமத்துவத்தில் «r=4,\\ h=2», கன அளவு «32\\pi». எந்த ஓர் அளவு பூச்சியமாயினும் கன அளவு பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Write the volume as a function of radius. Feasible positive dimensions put the radius strictly between zero and six.",
        "ta": "கன அளவை ஆரத்தின் சார்பாக எழுதுக. சாத்தியமான நேர்ம அளவுகளில் ஆரம் பூச்சியத்திற்கும் ஆறிற்கும் இடையே உள்ளது.",
        "math": [
          "h=6-r",
          "V=\\pi r^2(6-r),\\quad 0<r<6"
        ]
      },
      {
        "m": 1,
        "en": "Use the derivative sign and compare the two limiting endpoint values.",
        "ta": "வகைக்கெழுவின் குறியைப் பயன்படுத்தி இரு முனை எல்லை மதிப்புகளையும் ஒப்பிடுக.",
        "math": [
          "V'(r)=3\\pi r(4-r)",
          "V(r)>0\\quad(0<r<6)"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the feasible optimum into the original quantities.",
        "ta": "சாத்தியமான உகம மதிப்பை மூல அளவுகளில் பிரதியிடுக.",
        "math": [
          "V(4)=32\\pi,\\quad V(0)=V(6)=0"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.8-q12": {
    "diagram": null,
    "planEn": "In an axial section, use similar triangles to relate the upright cylinder’s top radius to its height. Optimize the resulting cubic on the feasible heights.",
    "planTa": "அச்சு வெட்டில் வடிவொத்த முக்கோணங்களால் நிலைக்குத்து உருளையின் ஆரத்தையும் உயரத்தையும் தொடர்புபடுத்துக. சாத்தியமான உயரங்களில் கிடைக்கும் முப்படிச் சார்பைப் பெருமமாக்குக.",
    "checkEn": "At «h=\\dfrac b3», the radius is «\\dfrac{2a}{3}». Substituting these into the cylinder and cone formulas gives «\\dfrac49». The endpoint heights give zero volume.",
    "checkTa": "«h=\\dfrac b3» எனில் ஆரம் «\\dfrac{2a}{3}». உருளை, கூம்புக் கன அளவுச் சூத்திரங்களில் பிரதியிட்டால் «\\dfrac49». முனை உயரங்களில் கன அளவு பூச்சியம்.",
    "steps": [
      {
        "m": 2,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "\\dfrac ra=\\dfrac{b-h}{b}",
          "V=\\pi a^2h\\left(1-\\dfrac hb\\right)^2"
        ]
      },
      {
        "m": 2,
        "en": "Use the constraint to express the objective in one variable.",
        "ta": "நிபந்தனையால் பெருமம் அல்லது சிறுமம் காணும் அளவை ஒரு மாறியில் எழுதுக.",
        "math": [
          "\\dfrac{d}{du}\\bigl[u(1-u)^2\\bigr]=(1-u)(1-3u)"
        ]
      },
      {
        "m": 1,
        "en": "The volume ratio is",
        "ta": "கன அளவுகளின் விகிதம்",
        "math": [
          "\\dfrac{V_{\\mathrm{cyl}}}{V_{\\mathrm{cone}}}=\\dfrac49"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "March 2025",
      "question": "47A",
      "marks": 5
    }
  },
  "g12-ch7-ex7.9-q1-i": {
    "diagram": null,
    "planEn": "Check the denominator’s zeros for vertical asymptotes, then compare the degrees for behavior far to the left and right.",
    "planTa": "நிலைக்குத்துத் தொலைத்தொடுகோடுகளுக்குப் பகுதியின் மூலங்களைச் சோதிக்கவும். தொலைவான இடது, வலது நடத்தைக்குத் தொகுதி, பகுதிப் படிகளை ஒப்பிடுக.",
    "checkEn": "At either pole the numerator tends to one and the denominator to zero, so there is no cancellation. Also «f(x)-1=\\dfrac1{x^2-1}\\to0» at both infinite ends.",
    "checkTa": "இரு வகுபடு புள்ளிகளிலும் தொகுதி ஒன்றையும் பகுதி பூச்சியத்தையும் அணுகுகிறது. காரணிகள் நீங்கவில்லை. இரு தொலை முனைகளிலும் «f(x)-1=\\dfrac1{x^2-1}\\to0».",
    "steps": [
      {
        "m": 2,
        "en": "The denominator vanishes at both signs of one and neither zero cancels.",
        "ta": "பகுதி 1, −1 இரண்டிலும் பூச்சியமாகிறது. எந்தக் காரணியும் நீங்காது.",
        "math": [
          "f(x)=1+\\dfrac1{x^2-1}"
        ]
      },
      {
        "m": 1,
        "en": "The asymptotes are",
        "ta": "தொலைத்தொடுகோடுகள்",
        "math": [
          "x=-1,\\quad x=1",
          "y=1"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.9-q1-ii": {
    "diagram": null,
    "planEn": "The degree difference is one, so divide to obtain a candidate slant asymptote. Separately test the denominator zero.",
    "planTa": "படிகளின் வேறுபாடு ஒன்று. சாய்வுத் தொலைத்தொடுகோட்டைக் காண வகுக்கவும். பகுதியின் மூலத்தைத் தனியாகச் சோதிக்கவும்.",
    "checkEn": "Multiplying the slant expression «x-1» by «x+1» leaves remainder one. Dividing the remainder gives a term that vanishes at infinity and diverges near «-1».",
    "checkTa": "«x-1» சாய்வுக் கோவையை «x+1»-ஆல் பெருக்கினால் மீதி ஒன்று. மீதிப் பின்னம் முடிவிலியில் பூச்சியத்தையும் «-1» அருகில் முடிவிலியையும் அணுகுகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Divide the numerator by the linear denominator.",
        "ta": "தொகுதியை நேரிய பகுதியால் வகுக்கவும்.",
        "math": [
          "f(x)=x-1+\\dfrac1{x+1}"
        ]
      },
      {
        "m": 1,
        "en": "The asymptotes are",
        "ta": "தொலைத்தொடுகோடுகள்",
        "math": [
          "x=-1",
          "y=x-1"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.9-q1-iii": {
    "diagram": null,
    "planEn": "The radical never vanishes. For large inputs, factoring it introduces an absolute value, so left and right limits must be considered separately.",
    "planTa": "மூலம் பூச்சியமாவதில்லை. பெரிய உள்ளீடுகளில் மூலத்திலிருந்து காரணியை வெளியே எடுக்கும்போது தனிமதிப்பு வருகிறது. இரு புற எல்லைகளையும் தனியாகக் காண்க.",
    "checkEn": "Squaring gives «f(x)^2=\\dfrac9{1+\\dfrac2{x^2}}\\to9». The function has the sign of its input, determining which horizontal asymptote belongs to each end.",
    "checkTa": "வர்க்கப்படுத்தினால் «f(x)^2=\\dfrac9{1+\\dfrac2{x^2}}\\to9». சார்பின் குறி உள்ளீட்டின் குறியே. எனவே ஒவ்வொரு முனைக்குமான கிடைமட்டத் தொலைத்தொடுகோடு தெரிகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "The square-root denominator is positive for every real input. For large magnitude of the input, use the absolute value of the input when extracting the square root.",
        "ta": "மெய்யெண் உள்ளீடு அனைத்திற்கும் வர்க்கமூலப் பகுதி நேர்மம். பெரிய எண்ணளவுள்ள உள்ளீட்டில் வர்க்கமூலத்திலிருந்து உள்ளீட்டை வெளியெடுக்கும்போது அதன் தனிமதிப்பைப் பயன்படுத்துக.",
        "math": [
          "f(x)=\\dfrac{3\\,\\operatorname{sgn}(x)}{\\sqrt{1+\\dfrac2{x^2}}}\\quad(x\\ne0)"
        ]
      },
      {
        "m": 1,
        "en": "Use these results to identify the required plotted features.",
        "ta": "தேவையான வரைபடப் பண்புகளைக் கண்டறிய இம்முடிவுகளைப் பயன்படுத்துக.",
        "math": [
          "\\lim_{x\\to-\\infty}f(x)=-3",
          "\\lim_{x\\to+\\infty}f(x)=3"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.9-q1-iv": {
    "diagram": null,
    "planEn": "Divide the quadratic by the linear denominator to isolate the slant line. Use the nonzero remainder to test whether the denominator zero is a pole.",
    "planTa": "சாய்வுக் கோட்டைப் பிரிக்க இருபடித் தொகுதியை நேரியல் பகுதியால் வகுக்கவும். பூச்சியமற்ற மீதியால் பகுதி மூலத்தில் வகுபாடு உள்ளதா எனச் சோதிக்கவும்.",
    "checkEn": "The original numerator at «x=-3» equals 26. The difference «f(x)-(x-9)=\\dfrac{26}{x+3}» approaches zero at both infinite ends.",
    "checkTa": "«x=-3»-இல் மூலத் தொகுதி 26. «f(x)-(x-9)=\\dfrac{26}{x+3}» வேறுபாடு இரு தொலை முனைகளிலும் பூச்சியத்தை அணுகுகிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Divide by the denominator and retain the remainder term.",
        "ta": "பகுதியால் வகுத்து மீதி உறுப்பையும் எழுதுக.",
        "math": [
          "f(x)=x-9+\\dfrac{26}{x+3}"
        ]
      },
      {
        "m": 1,
        "en": "The asymptotes are",
        "ta": "தொலைத்தொடுகோடுகள்",
        "math": [
          "x=-3",
          "y=x-9"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.9-q1-v": {
    "diagram": null,
    "planEn": "Keep the coefficient three when factoring the denominator. This changes the slope of the quotient line and the scale of the remainder term.",
    "planTa": "பகுதியைக் காரணிப்படுத்தும்போது மூன்று என்ற கெழுவைத் தக்கவைக்கவும். அது ஈவுக் கோட்டின் சாய்வையும் மீதி உறுப்பின் அளவையும் மாற்றுகிறது.",
    "checkEn": "The numerator equals 12 at «x=2». Also multiplying «\\dfrac{x+8}{3}» by «3x-6» leaves a remainder of 12, so the pole and slant line both agree.",
    "checkTa": "«x=2»-இல் தொகுதி 12. «\\dfrac{x+8}{3}»-ஐ «3x-6»-ஆல் பெருக்கினால் மீதி 12. வகுபாடும் சாய்வுக் கோடும் உறுதியாகின்றன.",
    "steps": [
      {
        "m": 3,
        "en": "Factor the denominator and divide using the common linear factor.",
        "ta": "பகுதியைக் காரணிப்படுத்தி அதன் நேரிய காரணியால் வகுக்கவும்.",
        "math": [
          "f(x)=\\dfrac{x+8}{3}+\\dfrac4{x-2}"
        ]
      },
      {
        "m": 2,
        "en": "The asymptotes are",
        "ta": "தொலைத்தொடுகோடுகள்",
        "math": [
          "x=2",
          "y=\\dfrac{x+8}{3}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2,
      "detailedStep": 2
    }
  },
  "g12-ch7-ex7.9-q2-i": {
    "diagram": null,
    "planEn": "Find the intercepts and their multiplicities, locate stationary points and an inflection, and combine those with the negative leading coefficient to sketch the cubic.",
    "planTa": "வெட்டுப் புள்ளிகளையும் மூலப் பெருக்கங்களையும், நிலைப்புள்ளிகளையும் வளைவு மாற்றப் புள்ளியையும் காண்க. எதிர்ம முதன்மைக் கெழுவுடன் சேர்த்து முப்படிச் சார்பை வரைக.",
    "checkEn": "The sign on either side of the double root at one is the same, so the graph touches the horizontal axis there. Shifting around the inflection gives the odd part «x-\\dfrac{x^3}{3}».",
    "checkTa": "ஒன்றில் உள்ள இரட்டை மூலத்தின் இருபுறமும் குறி ஒன்றே. எனவே அங்கு வளைவரை கிடைமட்ட அச்சைத் தொடுகிறது. வளைவு மாற்றத்தை மையமாகக் கொண்ட ஒற்றைப் பகுதி «x-\\dfrac{x^3}{3}».",
    "steps": [
      {
        "m": 2,
        "en": "Factor for the intercepts and then compute the first two derivatives.",
        "ta": "வெட்டுப் புள்ளிகளுக்குக் காரணிப்படுத்தி முதல் இரு வகைக்கெழுக்களைக் காண்க.",
        "math": [
          "y=-\\dfrac13(x-1)^2(x+2)",
          "y'=1-x^2",
          "y''=-2x"
        ]
      },
      {
        "m": 2,
        "en": "The slope changes from negative to positive at minus one and back to negative at one. Concavity changes at zero.",
        "ta": "எதிர் ஒன்றில் சாய்வு எதிர்மத்திலிருந்து நேர்மமாகவும் ஒன்றில் மீண்டும் எதிர்மமாகவும் மாறுகிறது. பூச்சியத்தில் குழிவு மாறுகிறது.",
        "math": [
          "f(-1)=-\\dfrac43,\\quad f(1)=0",
          "f(0)=-\\dfrac23"
        ]
      },
      {
        "m": 1,
        "en": "The leading term makes the left end rise and the right end fall.",
        "ta": "தலைமை உறுப்பு காரணமாக இடப்புறம் மேலே செல்கிறது; வலப்புறம் கீழே செல்கிறது.",
        "math": [
          "(-1,-\\dfrac43),\\quad (1,0)",
          "\\left(0,-\\dfrac23\\right)"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 3,
      "detailedStep": 3
    }
  },
  "g12-ch7-ex7.9-q2-ii": {
    "diagram": null,
    "planEn": "Start with the square-root domain, including its endpoint. Find zeros and the interior turning point before connecting the curve and endpoint.",
    "planTa": "வர்க்கமூலச் சார்பகத்தை அதன் முனையோடு முதலில் எழுதுக. வளைவரையையும் முனையையும் இணைக்குமுன் மூலங்களையும் உட்புறத் திருப்பத்தையும் காண்க.",
    "checkEn": "Let «u=\\sqrt{4-x}». Then «y=4u-u^3», whose maximum for «u\\ge0» occurs at «u=\\dfrac2{\\sqrt3}». This gives «x=\\dfrac83».",
    "checkTa": "«u=\\sqrt{4-x}» என்க. «y=4u-u^3». «u\\ge0» எனில் பெருமம் «u=\\dfrac2{\\sqrt3}»-இல் அமையும். எனவே «x=\\dfrac83».",
    "steps": [
      {
        "m": 2,
        "en": "Begin with the domain and derivative below the right endpoint.",
        "ta": "சார்பகத்தையும் வலது முனைக்கு முந்தைய வகைக்கெழுவையும் முதலில் காண்க.",
        "math": [
          "x\\le4",
          "y'=\\dfrac{8-3x}{2\\sqrt{4-x}}"
        ]
      },
      {
        "m": 2,
        "en": "The slope changes from positive to negative at the interior maximum. The second derivative stays negative below the endpoint.",
        "ta": "உட்புறப் பெருமத்தில் சாய்வு நேர்மத்திலிருந்து எதிர்மமாகிறது. முனைக்குக் கீழே இரண்டாம் வகைக்கெழு எதிர்மமாகவே உள்ளது.",
        "math": [
          "x_\\ast=\\dfrac83",
          "y''=\\dfrac{3x-16}{4(4-x)^{\\dfrac32}}<0"
        ]
      },
      {
        "m": 1,
        "en": "The zeros are 0 and 4. The maximum is",
        "ta": "பூச்சியங்கள் 0, 4. மீப்பெரு மதிப்பு",
        "math": [
          "f(0)=f(4)=0",
          "f\\left(\\dfrac83\\right)=\\dfrac{16}{3\\sqrt3}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 3,
      "detailedStep": 3
    }
  },
  "g12-ch7-ex7.9-q2-iii": {
    "diagram": null,
    "planEn": "The poles split the even function into three branches. The sign of the reciprocal term gives the side of the horizontal asymptote on which each branch lies.",
    "planTa": "வகுபடுகள் இரட்டைச் சார்பை மூன்று கிளைகளாகப் பிரிக்கின்றன. தலைகீழ் உறுப்பின் குறி ஒவ்வொரு கிளையும் கிடைமட்டத் தொலைத்தொடுகோட்டின் எந்தப் புறத்தில் உள்ளது எனக் காட்டுகிறது.",
    "checkEn": "The middle branch lies below zero and has «f(0)=-\\dfrac14» at its maximum. The outer branches exceed one and are reflections of each other.",
    "checkTa": "நடுக் கிளை பூச்சியத்திற்குக் கீழ் உள்ளது. அதன் பெருமம் «f(0)=-\\dfrac14». வெளிக் கிளைகள் ஒன்றைவிடப் பெரியவை; அவை ஒன்றுக்கொன்று பிரதிபலிப்புகள்.",
    "steps": [
      {
        "m": 2,
        "en": "Find the poles and horizontal asymptote from the reciprocal form.",
        "ta": "தலைகீழ் வடிவிலிருந்து வகுபடுகளையும் கிடைமட்டத் தொலைத்தொடுகோட்டையும் காண்க.",
        "math": [
          "y=1+\\dfrac5{x^2-4}",
          "x=\\pm2,\\quad y=1"
        ]
      },
      {
        "m": 2,
        "en": "Read slope and curvature on the separate branches.",
        "ta": "தனி கிளைகளில் சாய்வையும் குழிவையும் காண்க.",
        "math": [
          "y'=-\\dfrac{10x}{(x^2-4)^2}",
          "y''=\\dfrac{10(3x^2+4)}{(x^2-4)^3}",
          "y'(0)=0,\\quad y''(0)<0"
        ]
      },
      {
        "m": 1,
        "en": "Use these results to identify the required plotted features.",
        "ta": "தேவையான வரைபடப் பண்புகளைக் கண்டறிய இம்முடிவுகளைப் பயன்படுத்துக.",
        "math": [
          "f(0)=-\\dfrac14"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 3,
      "detailedStep": 3
    }
  },
  "g12-ch7-ex7.9-q2-iv": {
    "diagram": null,
    "planEn": "Use the positive denominator to bound the range. The first derivative gives increasing behavior and the second derivative locates the change in curvature.",
    "planTa": "நேர்மப் பகுதியால் மதிப்பகத்தைக் கட்டுப்படுத்துக. முதல் வகைக்கெழு ஏற்றத்தையும் இரண்டாம் வகைக்கெழு குழிவு மாற்றத்தையும் தருகிறது.",
    "checkEn": "The identity «f(-x)=1-f(x)» gives half-turn symmetry about «(0,\\dfrac12)». The limits at the two ends are zero and one, consistent with that centre.",
    "checkTa": "«f(-x)=1-f(x)» முற்றொருமை «(0,\\dfrac12)»-ஐ மையமாகக் கொண்ட அரைச்சுழற்சிச் சமச்சீரைத் தருகிறது. இரு முனை எல்லைகள் பூச்சியம், ஒன்று; அவை மையத்துடன் பொருந்துகின்றன.",
    "steps": [
      {
        "m": 2,
        "en": "Find end limits and express the derivatives using the output.",
        "ta": "தொலை முனை எல்லைகளைக் கண்டு வகைக்கெழுக்களை வெளியீட்டால் எழுதுக.",
        "math": [
          "0<y<1",
          "\\lim_{x\\to-\\infty}y=0,\\quad\\lim_{x\\to+\\infty}y=1",
          "y'=y(1-y)>0",
          "y''=y(1-y)(1-2y)"
        ]
      },
      {
        "m": 2,
        "en": "The slope is positive throughout. Concavity changes when the output passes one half.",
        "ta": "எங்கும் சாய்வு நேர்மம். வெளியீடு அரையைக் கடக்கும்போது குழிவு மாறுகிறது.",
        "math": [
          "x=0\\quad\\Longrightarrow\\quad y=\\dfrac12"
        ]
      },
      {
        "m": 1,
        "en": "A rising S-shaped curve with horizontal asymptotes at zero and one.",
        "ta": "பூச்சியம், ஒன்று ஆகிய உயரங்களில் கிடைமட்டத் தொலைத்தொடுகோடுகளுள்ள ஏறும் வளைவரை.",
        "math": [
          "y=0,\\quad y=1,\\quad f(0)=\\dfrac12"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 3,
      "detailedStep": 3
    }
  },
  "g12-ch7-ex7.10-q1": {
    "diagram": null,
    "planEn": "The volume rate is given but the radius rate is asked for. Keep the radius variable while differentiating the sphere's volume in time.",
    "planTa": "கன அளவு வீதம் கொடுக்கப்பட்டுள்ளது. ஆர வீதம் கேட்கப்படுகிறது. கோளத்தின் கன அளவைக் காலத்தில் வகையிடுகையில் ஆரத்தை மாறியாக வைத்திருக்கவும்.",
    "checkEn": "At radius one half the sphere’s area is «\\pi». A radial increase of three per second gives volume growth «3\\pi», as required.",
    "checkTa": "ஆரம் அரை எனில் கோளத்தின் பரப்பு «\\pi». வினாடிக்கு மூன்று ஆர வளர்ச்சி கேள்வியிலுள்ள «3\\pi» கன அளவு வளர்ச்சியைத் தருகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the volume with respect to time and substitute the given radius.",
        "ta": "கன அளவைக் காலத்தைப் பொறுத்து வகையிட்டு, கொடுத்த ஆரத்தைப் பிரதியிடுக.",
        "math": [
          "V=\\dfrac43\\pi r^3",
          "\\dfrac{dV}{dt}=4\\pi r^2\\dfrac{dr}{dt}",
          "3\\pi=\\pi\\dfrac{dr}{dt}",
          "\\dfrac{dr}{dt}=3"
        ]
      }
    ]
  },
  "g12-ch7-ex7.10-q2": {
    "diagram": null,
    "planEn": "The fixed distance to the launch point and the changing height form a right triangle. Relate the angle to the height before substituting the observed height.",
    "planTa": "புறப்பட்ட இடத்திற்கான மாறாத தொலைவும் மாறும் உயரமும் செங்கோண முக்கோணத்தைத் தருகின்றன. கண்ட உயரத்தைப் பிரதியிடுமுன் கோணத்தையும் உயரத்தையும் தொடர்புபடுத்துக.",
    "checkEn": "At that instant the hypotenuse is 50, so «\\cos^2\\theta=(\\dfrac{40}{50})^2». Multiplying by «\\dfrac{10}{40}» gives «\\dfrac4{25}» radians per second.",
    "checkTa": "அக்கணத்தில் கர்ணம் 50. எனவே «\\cos^2\\theta=(\\dfrac{40}{50})^2». «\\dfrac{10}{40}»-ஆல் பெருக்கினால் வினாடிக்கு «\\dfrac4{25}» ரேடியன்.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the rate, slope or extremum condition before choosing an option.",
        "ta": "மாற்று விடையைத் தேர்வதற்கு முன் வீதம், சாய்வு அல்லது அறுதி நிபந்தனையைப் பயன்படுத்துக.",
        "math": [
          "\\tan\\theta=\\dfrac h{40}",
          "\\dfrac{d\\theta}{dt}=\\dfrac{40}{1600+h^2}\\dfrac{dh}{dt}",
          "\\dfrac{400}{2500}=\\dfrac4{25}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.10-q3": {
    "diagram": null,
    "planEn": "Rest is a condition on instantaneous velocity. Differentiate the position law and find the nonnegative time when the velocity vanishes.",
    "planTa": "ஓய்வு என்பது கணநேரத் திசைவேக நிபந்தனை. நிலைச் சார்பை வகையிட்டு திசைவேகம் மறையும் குறையற்ற நேரத்தைக் காண்க.",
    "checkEn": "Completing the square gives «s(t)=3(t-\\dfrac13)^2-\\dfrac{25}{3}». Its vertex has zero slope at the same time.",
    "checkTa": "வர்க்கத்தை நிறைவு செய்தால் «s(t)=3(t-\\dfrac13)^2-\\dfrac{25}{3}». அதன் உச்சிப்புள்ளியில் அதே நேரத்தில் சாய்வு பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Velocity is the time derivative of position. Set it to zero.",
        "ta": "நிலையைக் காலத்தைப் பொறுத்து வகையிட்டால் திசைவேகம் கிடைக்கும். அதைப் பூச்சியத்திற்குச் சமமாக்குக.",
        "math": [
          "v(t)=6t-2=0",
          "t=\\dfrac13"
        ]
      }
    ]
  },
  "g12-ch7-ex7.10-q4": {
    "diagram": null,
    "planEn": "The height is a downward quadratic in time. At its interior maximum the upward velocity becomes zero before changing sign.",
    "planTa": "உயரம் நேரத்திலான கீழ்நோக்கிய இருபடிச் சார்பு. உட்புறப் பெருமத்தில் மேல்நோக்கிய திசைவேகம் பூச்சியமாகி பின் குறி மாறுகிறது.",
    "checkEn": "The height factors as «16t(5-t)». The two ground times are zero and five, so the parabola reaches its peak halfway between them.",
    "checkTa": "உயரம் «16t(5-t)» எனக் காரணிப்படுகிறது. தரை நேரங்கள் பூச்சியம், ஐந்து. அவற்றின் நடுவில் பரவளையத்தின் பெருமம் கிடைக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Set the derivative of height to zero. The second derivative is negative.",
        "ta": "உயரத்தின் வகைக்கெழுவைப் பூச்சியத்திற்குச் சமமாக்குக. இரண்டாம் வகைக்கெழு எதிர்மம்.",
        "math": [
          "x^{\\prime}(t)=80-32t=0",
          "x^{\\prime\\prime}(t)=-32",
          "t=\\dfrac52"
        ]
      }
    ],
    "historical": {
      "session": "March 2025",
      "question": "4",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q5": {
    "diagram": null,
    "planEn": "The rate ratio gives a tangent slope of eight. Find every point satisfying the derivative condition, then compare with the printed choices.",
    "planTa": "வீதங்களின் விகிதம் தொடுகோட்டுச் சாய்வு எட்டு எனத் தருகிறது. வகைக்கெழு நிபந்தனையை நிறைவு செய்யும் எல்லாப் புள்ளிகளையும் கண்டறிந்து மாற்று விடைகளுடன் ஒப்பிடுக.",
    "checkEn": "Substitution gives «(4,11)» and «(-4,-\\dfrac{31}{3})», and both slopes are eight. Only the positive-input point appears among the choices.",
    "checkTa": "பிரதியிட்டால் «(4,11)», «(-4,-\\dfrac{31}{3})» கிடைக்கின்றன. இரண்டிலும் சாய்வு எட்டு. நேர்ம உள்ளீட்டுப் புள்ளி மட்டுமே மாற்று விடைகளில் உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate, solve for both inputs and substitute them into the cubic.",
        "ta": "வகையிட்டு இரு உள்ளீடுகளையும் கண்டு அவற்றை முப்படிச் சமன்பாட்டில் பிரதியிடுக.",
        "math": [
          "\\dfrac{dy}{dx}=\\dfrac{x^2}{2}=8",
          "x=\\pm4",
          "(4,11),\\quad\\left(-4,-\\dfrac{31}{3}\\right)"
        ]
      }
    ]
  },
  "g12-ch7-ex7.10-q6": {
    "diagram": null,
    "planEn": "The tangent condition concerns the derivative of the square root. Keep inside its differentiable domain and test any input obtained by squaring.",
    "planTa": "தொடுகோட்டு நிபந்தனை வர்க்கமூலத்தின் வகைக்கெழுவைச் சார்ந்தது. அதன் வகையிடத்தக்க சார்பகத்தில் இருந்து, வர்க்கப்படுத்திக் கிடைக்கும் உள்ளீட்டைச் சோதிக்கவும்.",
    "checkEn": "At «x=-4» the radicand is 16, giving derivative «-\\dfrac14» directly. The root is positive, so squaring introduced no extra solution.",
    "checkTa": "«x=-4»-இல் மூலத்திற்குள் 16. நேரடியாக வகைக்கெழு «-\\dfrac14». வர்க்கமூலம் நேர்மம் என்பதால் கூடுதல் தீர்வு தோன்றவில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the rate, slope or extremum condition before choosing an option.",
        "ta": "மாற்று விடையைத் தேர்வதற்கு முன் வீதம், சாய்வு அல்லது அறுதி நிபந்தனையைப் பயன்படுத்துக.",
        "math": [
          "f^{\\prime}(x)=-\\dfrac1{\\sqrt{8-2x}}",
          "\\sqrt{8-2x}=4",
          "8-2x=16\\quad\\Longrightarrow\\quad x=-4"
        ]
      }
    ],
    "historical": {
      "session": "March 2023",
      "question": "16",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q7": {
    "diagram": null,
    "planEn": "First find the tangent slope, using the inner factor four from the chain rule. The normal is perpendicular to the tangent at the same point.",
    "planTa": "சங்கிலி விதியின் உள் காரணி நான்கைப் பயன்படுத்தித் தொடுகோட்டுச் சாய்வைக் காண்க. அதே இடத்தில் செங்கோடு தொடுகோட்டுக்குச் செங்குத்தானது.",
    "checkEn": "The product of the proposed normal slope and the tangent slope is «\\dfrac{\\sqrt3}{12}(-4\\sqrt3)=-1», confirming perpendicularity.",
    "checkTa": "கண்ட செங்கோட்டுச் சாய்வும் தொடுகோட்டுச் சாய்வும் «\\dfrac{\\sqrt3}{12}(-4\\sqrt3)=-1» எனப் பெருகுகின்றன. செங்குத்துத்தன்மை உறுதியாகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate to find the tangent slope. The normal is perpendicular to the tangent.",
        "ta": "வகையிட்டுத் தொடுகோட்டின் சாய்வைக் காண்க. செங்கோடு தொடுகோட்டுக்குச் செங்குத்தானது.",
        "math": [
          "f^{\\prime}(x)=-8\\sin4x",
          "f^{\\prime}\\left(\\dfrac\\pi{12}\\right)=-4\\sqrt3",
          "m_{\\perp}=\\dfrac1{4\\sqrt3}=\\dfrac{\\sqrt3}{12}"
        ]
      }
    ]
  },
  "g12-ch7-ex7.10-q8": {
    "diagram": null,
    "planEn": "For a vertical tangent, parameterize using the vertical coordinate. A zero horizontal component gives a vertical direction when the vertical component remains nonzero.",
    "planTa": "நிலைக்குத்துத் தொடுகோட்டுக்குச் செங்குத்து ஆயத்தைத் துணையலகாகக் கொள்க. நிலைக்குத்துக் கூறு பூச்சியமற்றபோது கிடைமட்டக் கூறு பூச்சியம் எனில் திசை நிலைக்குத்தானது.",
    "checkEn": "At «(6,3)» and «(-6,-3)», the implicit gradient «(-y,2y-x)» is horizontal and nonzero. A perpendicular tangent is therefore vertical at both points.",
    "checkTa": "«(6,3)», «(-6,-3)» புள்ளிகளில் மறைமுகச் சாய்வு வெக்டர் «(-y,2y-x)» கிடைமட்டமாகவும் பூச்சியமற்றதாகவும் உள்ளது. எனவே இரு தொடுகோடுகளும் நிலைக்குத்தானவை.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the rate, slope or extremum condition before choosing an option.",
        "ta": "மாற்று விடையைத் தேர்வதற்கு முன் வீதம், சாய்வு அல்லது அறுதி நிபந்தனையைப் பயன்படுத்துக.",
        "math": [
          "x=y+\\dfrac9y",
          "\\dfrac{dx}{dy}=1-\\dfrac9{y^2}=0",
          "y=\\pm3"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "June 2025",
      "question": "10",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q9": {
    "diagram": null,
    "planEn": "At the origin take tangent directions using each parabola’s natural coordinate parameter. Compare the two directions even if one slope is undefined.",
    "planTa": "ஆதியில் ஒவ்வொரு பரவளையத்திற்கும் அதன் இயல்பான ஆயத் துணையலகைப் பயன்படுத்தித் தொடுகோட்டுத் திசையைக் காண்க. ஒரு சாய்வு வரையறுக்கப்படாவிட்டாலும் திசைகளை ஒப்பிடலாம்.",
    "checkEn": "The respective tangent directions at zero are «(0,1)» and «(1,0)». Their dot product is zero, giving a right angle.",
    "checkTa": "பூச்சியத்தில் முறையே தொடுகோட்டுத் திசைகள் «(0,1)», «(1,0)». அவற்றின் திசையிலிப் பெருக்கல் பூச்சியம். எனவே செங்கோணம்.",
    "steps": [
      {
        "m": 1,
        "en": "At the origin the first curve has a vertical tangent and the second has a horizontal tangent.",
        "ta": "ஆதியில் முதல் வளைவரைக்குச் செங்குத்துத் தொடுகோடும் இரண்டாவதற்குக் கிடைமட்டத் தொடுகோடும் உள்ளன.",
        "math": [
          "\\dfrac{dx}{dy}=2y=0",
          "\\dfrac{dy}{dx}=2x=0",
          "\\theta=\\dfrac\\pi2"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "March 2023",
      "question": "12",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q10": {
    "diagram": null,
    "planEn": "Use one fraction to handle the cancellation between two terms that are individually unbounded. The combined quotient permits a valid limit calculation.",
    "planTa": "தனித்தனியாக வரம்பற்ற இரண்டு உறுப்புகளின் நீக்கத்தைக் காண ஒரே பின்னமாக்குக. இணைந்த பின்னத்திற்கு எல்லை காணலாம்.",
    "checkEn": "Using the sine and cosine series, the numerator has leading term «-\\dfrac{x^3}3» and the denominator has leading term «x^2». The quotient therefore tends to zero.",
    "checkTa": "சைன், கொசைன் தொடர்களின்படி தொகுதியின் முதன்மை உறுப்பு «-\\dfrac{x^3}3»; பகுதியின் முதன்மை உறுப்பு «x^2». எனவே பின்னம் பூச்சியத்தை அணுகுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the rate, slope or extremum condition before choosing an option.",
        "ta": "மாற்று விடையைத் தேர்வதற்கு முன் வீதம், சாய்வு அல்லது அறுதி நிபந்தனையைப் பயன்படுத்துக.",
        "math": [
          "\\cot x-\\dfrac1x=\\dfrac{x\\cos x-\\sin x}{x\\sin x}",
          "\\lim_{x\\to0}\\dfrac{-x\\sin x}{\\sin x+x\\cos x}=0",
          "0"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "13",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q11": {
    "diagram": null,
    "planEn": "The two editions ask for opposite monotonicity directions. Compute one derivative and use its sign to test every printed interval in the appropriate language.",
    "planTa": "இரு பதிப்புகளும் எதிரெதிரான ஓரியல்புகளைக் கேட்கின்றன. ஒரே வகைக்கெழுவைக் கண்டு அதன் குறியால் அந்தந்த மொழியில் ஒவ்வொரு இடைவெளியையும் சோதிக்கவும்.",
    "checkEn": "The function is «\\dfrac34+\\dfrac14\\cos4x». This cosine increases on choice 3 and decreases on choices 1, 2 and 4. Endpoint zero slopes do not change the strict interior behavior.",
    "checkTa": "சார்பு «\\dfrac34+\\dfrac14\\cos4x». இந்தக் கொசைன் விடை 3-இல் ஏறுகிறது. விடைகள் 1, 2, 4-இல் இறங்குகிறது. முனைகளில் பூச்சியச் சாய்வு இருப்பதால் உட்புற ஓரியல்பு மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "The derivative sign tests the interval asked for in each language.",
        "ta": "வகைக்கெழுவின் குறி அந்தந்த மொழியில் கேட்ட இடைவெளியைச் சோதிக்க உதவுகிறது.",
        "math": [
          "f(x)=1-\\dfrac12\\sin^2(2x)",
          "f'(x)=-\\sin(4x)",
          "\\begin{aligned}f'(x)>0&:\\ ( \\dfrac\\pi4,\\dfrac\\pi2 )\\\\f'(x)<0&:\\ (0,\\dfrac\\pi4),\\ (\\dfrac\\pi2,\\dfrac{3\\pi}4)\\end{aligned}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.10-q12": {
    "diagram": null,
    "planEn": "Check continuity, differentiability, and equal endpoint values. The Rolle point must be inside the interval, even if an endpoint is also stationary.",
    "planTa": "தொடர்ச்சி, வகையிடத்தக்க தன்மை, சம முனை மதிப்புகளைச் சோதிக்கவும். முனையிலும் வகைக்கெழு பூச்சியமாக இருந்தாலும் ரோல் புள்ளி உட்புறத்தில் இருக்க வேண்டும்.",
    "checkEn": "At «c=2», the derivative changes from negative to positive and vanishes. The other root is zero, which is excluded by the open interval.",
    "checkTa": "«c=2»-இல் வகைக்கெழு பூச்சியமாகி எதிர்மத்திலிருந்து நேர்மமாகிறது. மற்றொரு மூலம் பூச்சியம். திறந்த இடைவெளியில் அது இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the rate, slope or extremum condition before choosing an option.",
        "ta": "மாற்று விடையைத் தேர்வதற்கு முன் வீதம், சாய்வு அல்லது அறுதி நிபந்தனையைப் பயன்படுத்துக.",
        "math": [
          "f^{\\prime}(c)=3c(c-2)=0",
          "c=2"
        ]
      }
    ],
    "historical": {
      "session": "March 2026",
      "question": "11",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q13": {
    "diagram": null,
    "planEn": "The reciprocal is smooth on the positive interval. Match the tangent slope at an interior input to the endpoint secant slope.",
    "planTa": "நேர்ம இடைவெளியில் தலைகீழிச் சார்பு வகையிடத்தக்கது. உட்புறப் புள்ளியின் தொடுகோட்டுச் சாய்வை முனைகளின் வெட்டுக்கோட்டுச் சாய்வுடன் ஒப்பிடுக.",
    "checkEn": "The reciprocal’s secant slope between any two positive endpoints is the negative reciprocal of their product. At the geometric mean three the derivative has exactly that value.",
    "checkTa": "எந்த இரு நேர்ம முனைகளுக்கும் தலைகீழிச் சார்பின் வெட்டுக்கோட்டுச் சாய்வு அவற்றின் பெருக்கலின் எதிர்த் தலைகீழ். பெருக்குச் சராசரி மூன்றில் வகைக்கெழு அதே மதிப்பு.",
    "steps": [
      {
        "m": 1,
        "en": "Set the derivative equal to the slope of the line joining the endpoints.",
        "ta": "முனைப்புள்ளிகளை இணைக்கும் கோட்டின் சாய்வுக்கு வகைக்கெழுவைச் சமமாக்குக.",
        "math": [
          "\\dfrac{f(9)-f(1)}{9-1}=-\\dfrac19",
          "f^{\\prime}(c)=-\\dfrac1{c^2}=-\\dfrac19",
          "c=3"
        ]
      }
    ],
    "historical": {
      "session": "June 2025",
      "question": "11",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q14": {
    "diagram": null,
    "planEn": "Treat the absolute value as a distance from three. Add the constant baseline after finding the least possible distance.",
    "planTa": "தனிமதிப்பை மூன்றிலிருந்து தொலைவாகக் கொள்க. குறைந்த தொலைவைக் கண்டபின் மாறிலி மதிப்பைச் சேர்க்கவும்.",
    "checkEn": "The left-hand branch has slope «-1» and the right-hand branch slope 1. They meet at the lowest point with value 9.",
    "checkTa": "இடப்புறக் கிளையின் சாய்வு «-1», வலப்புறக் கிளையின் சாய்வு 1. இரண்டும் மதிப்பு 9 உடைய தாழ்ந்த புள்ளியில் சந்திக்கின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "An absolute value is nonnegative and equals zero here when x is 3.",
        "ta": "தனிமதிப்பு குறையெண்ணாகாது. இங்கு x மதிப்பு 3 எனில் தனிமதிப்பு பூச்சியம்.",
        "math": [
          "|3-x|+9\\ge9",
          "f(3)=9"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "May 2022",
      "question": "9",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q15": {
    "diagram": null,
    "planEn": "The quantity to maximize is the curve’s slope, itself a function. Its greatest value on the closed interval requires comparing interior stationary values with both endpoints.",
    "planTa": "பெருமமாக்க வேண்டியது வளைவரையின் சாய்வு. அதுவும் ஒரு சார்பே. மூடிய இடைவெளியில் உட்புற நிலை மதிப்புகளையும் இரு முனை மதிப்புகளையும் ஒப்பிட வேண்டும்.",
    "checkEn": "The slope rises again from «\\dfrac{3\\pi}2» to «2\\pi». The right endpoint gives «e^{2\\pi}>e^{\\dfrac{\\pi}{2}}», so the printed choice 2 identifies only the interior local maximum.",
    "checkTa": "சாய்வு «\\dfrac{3\\pi}2»-இலிருந்து «2\\pi» வரை மீண்டும் ஏறுகிறது. வலது முனை «e^{2\\pi}>e^{\\dfrac{\\pi}{2}}» எனக் கொடுக்கிறது. அச்சு விடை 2 உட்புற இடஞ்சார்ந்த பெருமத்தை மட்டுமே குறிக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find the slope function. Compare its interior stationary values and both endpoint values.",
        "ta": "சாய்வுச் சார்பைக் காண்க. அதன் உட்புற நிலை மதிப்புகளையும் இரு முனைகளையும் ஒப்பிடுக.",
        "math": [
          "m(x)=e^x(\\sin x+\\cos x)",
          "m'(x)=2e^x\\cos x",
          "\\begin{aligned}m(0)&=1\\\\m\\left(\\dfrac\\pi2\\right)&=e^{\\dfrac{\\pi}{2}}\\\\m\\left(\\dfrac{3\\pi}2\\right)&=-e^{\\dfrac{3\\pi}{2}}\\\\m(2\\pi)&=e^{2\\pi}\\end{aligned}",
          "x=2\\pi,\\quad m(2\\pi)=e^{2\\pi}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch7-ex7.10-q16": {
    "diagram": null,
    "planEn": "The input is positive. Factor the derivative so its sign can establish a global maximum on the open domain.",
    "planTa": "உள்ளீடு நேர்மம். திறந்த சார்பகத்தில் அறுதிப் பெருமத்தைக் காண வகைக்கெழுவைக் காரணிப்படுத்தி அதன் குறியைப் பயன்படுத்துக.",
    "checkEn": "The inequality «\\log x\\le x-1» gives «2\\log x-2x\\le-2», with equality at one. Exponentiating confirms the maximum value.",
    "checkTa": "«\\log x\\le x-1» என்பதால் «2\\log x-2x\\le-2». ஒன்றில் சமத்துவம். அடுக்குக்குறிச் சார்பை எடுத்தால் பெரும மதிப்பு உறுதியாகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "The derivative is positive below one and negative above one on the given domain.",
        "ta": "கொடுத்த சார்பகத்தில் 1-க்குக் கீழே வகைக்கெழு நேர்மம்; 1-க்கு மேலே எதிர்மம்.",
        "math": [
          "f^{\\prime}(x)=2xe^{-2x}(1-x)",
          "f(1)=e^{-2}"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "7",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q17": {
    "diagram": null,
    "planEn": "Minimize squared distance because squaring preserves the order of nonnegative distances. Use the hyperbola equation to replace the square of the vertical coordinate.",
    "planTa": "குறையற்ற தொலைவுகளின் வரிசையை வர்க்கம் பாதுகாக்கிறது. எனவே தொலைவின் வர்க்கத்தைச் சிறுமமாக்குக. அதிபரவளையச் சமன்பாட்டால் நிலைக்குத்து ஆயத்தின் வர்க்கத்தை மாற்றுக.",
    "checkEn": "Both «(3,\\sqrt5)» and «(3,-\\sqrt5)» lie on the curve and have squared distance 14. This attains the lower bound, and only the first is listed.",
    "checkTa": "«(3,\\sqrt5)», «(3,-\\sqrt5)» இரண்டும் வளைவரையில் உள்ளன. இரண்டிலும் வர்க்கத் தொலைவு 14. கீழெல்லையை இவை அடைகின்றன; முதலாவது மட்டும் பட்டியலில் உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the rate, slope or extremum condition before choosing an option.",
        "ta": "மாற்று விடையைத் தேர்வதற்கு முன் வீதம், சாய்வு அல்லது அறுதி நிபந்தனையைப் பயன்படுத்துக.",
        "math": [
          "D^2=(x-6)^2+y^2",
          "D^2=2(x-3)^2+14",
          "(3,\\pm\\sqrt5)"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "March 2026",
      "question": "10",
      "marks": 1
    }
  },
  "g12-ch7-ex7.10-q18": {
    "diagram": null,
    "planEn": "English fixes the sum of squares, while Tamil fixes the sum. Use the square of the difference to bound the product under each condition.",
    "planTa": "ஆங்கில வினா வர்க்கங்களின் கூடுதலை நிலைப்படுத்துகிறது. தமிழ் வினா கூடுதலை நிலைப்படுத்துகிறது. ஒவ்வொரு நிபந்தனையிலும் வேறுபாட்டின் வர்க்கத்தால் பெருக்கலின் மேலெல்லையைக் காண்க.",
    "checkEn": "Equality requires equal numbers. The English pair is 10 and 10, while the Tamil pair is 100 and 100. The two products satisfy the corresponding constraints.",
    "checkTa": "சமத்துவத்திற்கு எண்கள் சமமாக வேண்டும். ஆங்கில நிபந்தனைக்கு 10, 10; தமிழ் நிபந்தனைக்கு 100, 100. இரு பெருக்கல்களும் அந்தந்த நிபந்தனையை நிறைவேற்றுகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Use the nonnegative square of the difference under both printed conditions.",
        "ta": "இரு அச்சு நிபந்தனைகளிலும் வேறுபாட்டின் வர்க்கம் குறையற்றது என்பதைப் பயன்படுத்துக.",
        "math": [
          "(a-b)^2\\ge0",
          "2ab\\le a^2+b^2,\\quad4ab\\le(a+b)^2",
          "a^2+b^2=200\\ \\Longrightarrow\\ ab\\le100",
          "a+b=200\\ \\Longrightarrow\\ ab\\le10000"
        ]
      }
    ]
  },
  "g12-ch7-ex7.10-q19": {
    "diagram": null,
    "planEn": "The product of the coefficients is positive, so their signs agree. Check what that forces about the second derivative for every real input.",
    "planTa": "கெழுக்களின் பெருக்கல் நேர்மம். ஆகவே அவற்றின் குறிகள் ஒன்றே. எல்லா மெய் உள்ளீடுகளிலும் இரண்டாம் வகைக்கெழுவுக்கு என்ன விளைகிறது எனச் சோதிக்கவும்.",
    "checkEn": "Factoring as «f''(x)=2b(1+6\\left(\\dfrac ab\\right)x^2)» shows the bracket stays positive. The curvature sign is fixed, so no change of concavity is possible.",
    "checkTa": "«f''(x)=2b(1+6\\left(\\dfrac ab\\right)x^2)» எனக் காரணிப்படுத்தினால் அடைப்புக்குள் நேர்மம் நிலைக்கிறது. குழிவுக் குறி நிலையானதால் குழிவு மாற முடியாது.",
    "steps": [
      {
        "m": 1,
        "en": "Compute the second derivative. The two coefficients have the same nonzero sign.",
        "ta": "இரண்டாம் வகைக்கெழுவைக் காண்க. இரு கெழுக்களும் ஒரே குறியுடைய பூச்சியமற்ற எண்கள்.",
        "math": [
          "y^{\\prime\\prime}=12ax^2+2b"
        ]
      }
    ]
  },
  "g12-ch7-ex7.10-q20": {
    "diagram": null,
    "planEn": "For an inflection find where the sign of curvature changes, then substitute that input into the curve to identify the full point.",
    "planTa": "வளைவு மாற்றத்திற்குக் குழிவுக் குறி மாறும் உள்ளீட்டைக் காண்க. முழுப் புள்ளிக்காக அந்த உள்ளீட்டை மூலச் சார்பில் பிரதியிடுக.",
    "checkEn": "The translated cubic has odd symmetry about «(1,0)». The second derivative is negative at zero and positive at two, confirming the change through that centre.",
    "checkTa": "நகர்த்தப்பட்ட முப்படிச் சார்பு «(1,0)»-ஐ மையமாகக் கொண்ட ஒற்றைச் சமச்சீர் உடையது. இரண்டாம் வகைக்கெழு பூச்சியத்தில் எதிர்மம், இரண்டில் நேர்மம். மையத்தில் குழிவு மாறுவது உறுதியாகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "The second derivative changes sign at one. Substitute that input into the original curve.",
        "ta": "1-இல் இரண்டாம் வகைக்கெழுவின் குறி மாறுகிறது. அந்த உள்ளீட்டை மூலச் சமன்பாட்டில் பிரதியிடுக.",
        "math": [
          "y^{\\prime\\prime}=6(x-1)",
          "y(1)=0",
          "(1,0)"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "March 2025",
      "question": "15",
      "marks": 1
    }
  },
  "g12-ch8-example-8.1": {
    "diagram": null,
    "planEn": "A tangent is a local substitute for a curve. Use the known function value and slope at 3 to predict a nearby value.",
    "planTa": "வளைவரைக்கு அருகில் தொடுகோட்டைத் தோராயமாகப் பயன்படுத்தலாம். 3-இல் சார்பு மதிப்பையும் சாய்வையும் கொண்டு அருகிலுள்ள மதிப்பைக் காண்க.",
    "checkEn": "The true square root is about 2.04939. The tangent estimate is slightly larger because the curve is concave down; at the base point both agree exactly.",
    "checkTa": "உண்மையான வர்க்கமூலம் சுமார் 2.04939. வளைவு கீழ்நோக்கிக் குழிவானதால் தொடுகோட்டு மதிப்பீடு சற்று அதிகம்; அடிப்படைப் புள்ளியில் இரண்டும் சமம்.",
    "steps": [
      {
        "m": 1,
        "en": "Evaluate the function at the base point.",
        "ta": "அடிப்படைப் புள்ளியில் சார்பு மதிப்பைக் காண்க.",
        "math": [
          "f(3)=\\sqrt4=2"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and calculate the tangent slope.",
        "ta": "வகையிட்டு தொடுகோட்டுச் சாய்வைக் காண்க.",
        "math": [
          "f'(x)=\\frac1{2\\sqrt{1+x}}",
          "f'(3)=\\frac14"
        ]
      },
      {
        "m": 1,
        "en": "Write the tangent approximation and substitute 3.2.",
        "ta": "தொடுகோட்டு நேரியல் தோராயத்தை எழுதி 3.2-ஐப் பிரதியிடுக.",
        "math": [
          "L(x)=2+\\frac{x-3}{4}",
          "L(x)=\\frac{x+5}{4}",
          "f(3.2)\\approx2+\\frac{0.2}{4}=2.05"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 2
    }
  },
  "g12-ch8-example-8.2": {
    "diagram": null,
    "planEn": "Choose the nearby perfect square 9, not 10, so the square root and tangent slope can be calculated without a calculator.",
    "planTa": "அருகிலுள்ள முழு வர்க்கம் 9-ஐத் தேர்ந்தெடுக்க; அதன் வர்க்கமூலமும் தொடுகோட்டுச் சாய்வும் கணிப்பான் இல்லாமல் கிடைக்கும்.",
    "checkEn": "Squaring the estimate gives about 9.20111, slightly above 9.2, consistent with the concave-down square-root graph.",
    "checkTa": "மதிப்பீட்டின் வர்க்கம் சுமார் 9.20111; இது 9.2-ஐவிடச் சற்று அதிகம். வர்க்கமூல வளைவு கீழ்நோக்கிக் குழிவானதுடன் இது பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Choose the base point and calculate its slope.",
        "ta": "அடிப்படைப் புள்ளியையும் அதன் சாய்வையும் காண்க.",
        "math": [
          "f(x)=\\sqrt x,\\quad x_0=9",
          "f(9)=3,\\quad f'(9)=\\frac16"
        ]
      },
      {
        "m": 1,
        "en": "Add the slope times the small increment.",
        "ta": "சாய்வைச் சிறிய மாற்றத்தால் பெருக்கி அடிப்படை மதிப்புடன் கூட்டுக.",
        "math": [
          "\\Delta x=9.2-9=0.2",
          "\\sqrt{9.2}\\approx3+\\frac{0.2}{6}",
          "=\\frac{91}{30}\\approx3.03333"
        ]
      }
    ]
  },
  "g12-ch8-example-8.3": {
    "diagram": null,
    "planEn": "Estimate the change in surface area using its differential, then compare against the exact change, not the total surface area.",
    "planTa": "புறப்பரப்பு மாற்றத்தை வகையீட்டால் மதிப்பிட்டு மொத்தப் பரப்புடன் அல்லாமல் உண்மை மாற்றத்துடன் ஒப்பிடுக.",
    "checkEn": "Expanding the square adds a positive quadratic correction of «4\\pi(0.2)^2=0.16\\pi». This explains why the estimate is low.",
    "checkTa": "வர்க்கத்தை விரித்தால் «4\\pi(0.2)^2=0.16\\pi» என்ற மிகை இருபடி உறுப்பு சேரும். எனவே தோராய மதிப்பு குறைவு.",
    "steps": [
      {
        "m": 1,
        "en": "Write the sphere surface area and differentiate.",
        "ta": "கோளப் புறப்பரப்பை எழுதி வகையிடுக.",
        "math": [
          "S=4\\pi r^2",
          "dS=8\\pi r\\,dr"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the original radius and increment.",
        "ta": "தொடக்க ஆரத்தையும் ஆர மாற்றத்தையும் பிரதியிடுக.",
        "math": [
          "r=5,\\quad dr=0.2",
          "dS=8\\pi(5)(0.2)=8\\pi",
          "\\Delta S\\approx8\\pi\\ \\text{cm}^2"
        ]
      },
      {
        "m": 1,
        "en": "Calculate the exact increase and percentage error.",
        "ta": "உண்மை அதிகரிப்பையும் சதவீதப் பிழையையும் காண்க.",
        "math": [
          "\\Delta S=4\\pi(5.2^2-5^2)",
          "=8.16\\pi\\ \\text{cm}^2",
          "\\frac{|8.16-8|}{8.16}\\times100",
          "=\\frac{100}{51}\\%\\approx1.9608\\%"
        ]
      }
    ]
  },
  "g12-ch8-example-8.4": {
    "diagram": null,
    "planEn": "Height is fixed, so differentiate volume with respect to radius, not time. Relative error divides the difference by the exact increase; percentage error multiplies that ratio by 100.",
    "planTa": "உயரம் மாறாததால் நேரத்தை அல்ல ஆரத்தைப் பொறுத்து வகையிடுக. உண்மை அதிகரிப்பால் பிழையை வகுத்தால் சார்புப் பிழை; அதை 100-ஆல் பெருக்கினால் சதவீதப் பிழை.",
    "checkEn": "The omitted quadratic term is «20\\pi(0.1)^2=0.2\\pi». Adding it to the differential gives the exact increase.",
    "checkTa": "விடுபட்ட இருபடி உறுப்பு «20\\pi(0.1)^2=0.2\\pi». இதை வகையீட்டுடன் கூட்டினால் உண்மை அதிகரிப்பு கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Write volume in terms of radius alone.",
        "ta": "கன அளவை ஆரத்தின் சார்பாக எழுதுக.",
        "math": [
          "V=\\pi r^2h=20\\pi r^2"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate and estimate the increase.",
        "ta": "வகையிட்டு அதிகரிப்பை மதிப்பிடுக.",
        "math": [
          "dV=40\\pi r\\,dr",
          "dV=40\\pi(10)(0.1)",
          "\\Delta V\\approx40\\pi\\ \\text{cm}^3"
        ]
      },
      {
        "m": 1,
        "en": "Find the exact increase and the relative and percentage errors.",
        "ta": "உண்மை அதிகரிப்பு, சார்புப் பிழை, சதவீதப் பிழை ஆகியவற்றைக் காண்க.",
        "math": [
          "\\Delta V=20\\pi(10.1^2-10^2)",
          "=40.2\\pi\\ \\text{cm}^3",
          "\\frac{0.2\\pi}{40.2\\pi}=\\frac1{201}",
          "\\frac{100}{201}\\%\\approx0.498\\%"
        ]
      }
    ]
  },
  "g12-ch8-example-8.5": {
    "diagram": null,
    "planEn": "A differential is the derivative multiplied by the independent-variable change. Apply the derivative product rule before regrouping the factors.",
    "planTa": "வகைக்கெழுவைச் சார்பற்ற மாறியின் மாற்றத்தால் பெருக்கினால் வகையீடு கிடைக்கும். முதலில் பெருக்கல் விதியைப் பயன்படுத்துக.",
    "checkEn": "For example, choosing «f=x» and «g=x^2» gives «3x^2\\,dx» on both sides.",
    "checkTa": "எடுத்துக்காட்டாக «f=x», «g=x^2» என எடுத்தால் இருபக்கமும் «3x^2\\,dx» கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Define the product and use the product rule.",
        "ta": "பெருக்கலை வரையறுத்து பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "h=fg",
          "h'=fg'+gf'"
        ]
      },
      {
        "m": 1,
        "en": "Multiply by dx and identify the differential factors.",
        "ta": "dx-ஆல் பெருக்கி வகையீட்டு உறுப்புகளைக் கண்டறிக.",
        "math": [
          "dh=fg'\\,dx+gf'\\,dx",
          "df=f'\\,dx,\\quad dg=g'\\,dx",
          "d(fg)=f\\,dg+g\\,df"
        ]
      }
    ]
  },
  "g12-ch8-example-8.6": {
    "diagram": null,
    "planEn": "The derivative measures slope; the differential includes the input change dx. Differentiate each term, then multiply by dx.",
    "planTa": "வகைக்கெழு சாய்வைக் குறிக்கும்; வகையீட்டில் dx என்ற உள்ளீட்டு மாற்றமும் இடம்பெறும். ஒவ்வொரு உறுப்பையும் வகையிட்டு dx-ஆல் பெருக்குக.",
    "checkEn": "At zero the slope is one, so the local differential is dx. Both terms are differentiable everywhere on the real line.",
    "checkTa": "பூச்சியத்தில் சாய்வு ஒன்று; எனவே அங்குள்ள வகையீடு dx. இரு உறுப்புகளும் மெய்யெண் கோட்டில் எங்கும் வகையிடத்தக்கவை.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the two terms separately.",
        "ta": "இரு உறுப்புகளையும் தனித்தனியே வகையிடுக.",
        "math": [
          "g(x)=x^2+\\sin x",
          "g'(x)=2x+\\cos x"
        ]
      },
      {
        "m": 1,
        "en": "Multiply the derivative by the input differential.",
        "ta": "வகைக்கெழுவை உள்ளீட்டு வகையீட்டால் பெருக்குக.",
        "math": [
          "dg=(2x+\\cos x)\\,dx"
        ]
      }
    ]
  },
  "g12-ch8-example-8.7": {
    "diagram": null,
    "planEn": "A shrinking sphere has a negative radius change. The volume differential is surface area times that signed change; the requested amount of decrease is positive.",
    "planTa": "சுருங்கும் கோளத்தின் ஆர மாற்றம் எதிர்மம். புறப்பரப்பை ஆர மாற்றத்தால் பெருக்கினால் கன அளவு வகையீடு கிடைக்கும். குறையும் அளவை மிகை எண்ணாகக் குறிப்பிடுக.",
    "checkEn": "The exact decrease is «\\frac43\\pi(10^3-9.9^3)», about «39.6013\\pi», slightly smaller than the linear estimate.",
    "checkTa": "உண்மை குறைவு «\\frac43\\pi(10^3-9.9^3)», சுமார் «39.6013\\pi»; இது நேரியல் மதிப்பீட்டைவிடச் சற்றுக் குறைவு.",
    "steps": [
      {
        "m": 1,
        "en": "Write volume and differentiate with respect to radius.",
        "ta": "கன அளவை எழுதி ஆரத்தைப் பொறுத்து வகையிடுக.",
        "math": [
          "V=\\frac43\\pi r^3",
          "dV=4\\pi r^2\\,dr"
        ]
      },
      {
        "m": 1,
        "en": "Use the signed radius decrease.",
        "ta": "ஆரக் குறைவை எதிர்க்குறியுடன் பிரதியிடுக.",
        "math": [
          "r=10,\\quad dr=-0.1",
          "dV=4\\pi(10)^2(-0.1)=-40\\pi"
        ]
      },
      {
        "m": 1,
        "en": "State the magnitude of the decrease.",
        "ta": "குறையும் அளவைக் குறிப்பிடுக.",
        "math": [
          "40\\pi\\ \\text{cm}^3"
        ]
      }
    ],
    "historical": {
      "session": "June 2025",
      "question": "37",
      "marks": 3
    }
  },
  "g12-ch8-example-8.8": {
    "diagram": null,
    "planEn": "A quotient of continuous polynomials is continuous wherever its denominator is not zero. Choose an arbitrary point, not just the origin.",
    "planTa": "தொடர்ச்சியான பல்லுறுப்புக்கோவைகளின் ஈவில் பகுதி பூச்சியமற்ற இடங்களில் தொடர்ச்சி கிடைக்கும். ஆதியை மட்டும் அல்லாமல் ஏதேனும் ஒரு புள்ளியை எடுத்துக்கொள்க.",
    "checkEn": "The denominator is at least one even at the origin, so there are no exceptional points.",
    "checkTa": "ஆதியிலும் பகுதி குறைந்தது ஒன்று; எனவே விலக்க வேண்டிய புள்ளி இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Check the denominator at an arbitrary real point.",
        "ta": "ஏதேனும் ஒரு மெய்யெண் புள்ளியில் பகுதியைச் சரிபார்க்கவும்.",
        "math": [
          "a^2+b^2+1\\ge1>0"
        ]
      },
      {
        "m": 1,
        "en": "Apply the quotient limit rule.",
        "ta": "ஈவின் எல்லை விதியைப் பயன்படுத்துக.",
        "math": [
          "\\lim_{(x,y)\\to(a,b)}f(x,y)",
          "=\\frac{3a-5b+8}{a^2+b^2+1}=f(a,b)"
        ]
      },
      {
        "m": 1,
        "en": "Conclude continuity since the point was arbitrary.",
        "ta": "புள்ளி ஏதேனும் ஒன்றாக இருப்பதால் முழுத்தளத்திலும் தொடர்ச்சி என நிறுவுக.",
        "math": [
          "\\mathbb R^2"
        ]
      }
    ]
  },
  "g12-ch8-example-8.9": {
    "diagram": null,
    "planEn": "Away from the origin the denominator is positive. At the origin two different approaching paths with unequal limits disprove existence of a two-variable limit.",
    "planTa": "ஆதியைத் தவிர பகுதி மிகையாகும். ஆதியில் இரு வேறுபட்ட அணுகும் பாதைகளில் எல்லைகள் சமமில்லாவிட்டால் இருமாறி எல்லை இல்லை.",
    "checkEn": "The x-axis gives zero, but the diagonal gives one half. Checking only the two coordinate axes would miss the discontinuity.",
    "checkTa": "x-அச்சில் பூச்சியம்; மூலைவிட்டத்தில் அரை. இரு ஆய அச்சுகளை மட்டும் சோதித்தால் தொடர்ச்சியின்மை தெரியாது.",
    "steps": [
      {
        "m": 1,
        "en": "Show continuity at every nonzero point by the quotient rule.",
        "ta": "ஆதி அல்லாத எல்லாப் புள்ளிகளிலும் ஈவு விதியால் தொடர்ச்சியை நிறுவுக.",
        "math": [
          "a^2+b^2>0\\quad((a,b)\\ne(0,0))",
          "\\lim_{(x,y)\\to(a,b)}f(x,y)=f(a,b)"
        ]
      },
      {
        "m": 1,
        "en": "Approach the origin on the x-axis.",
        "ta": "x-அச்சு வழியாக ஆதியை அணுகுக.",
        "math": [
          "f(x,0)=0\\quad(x\\ne0)",
          "\\lim_{x\\to0}f(x,0)=0"
        ]
      },
      {
        "m": 1,
        "en": "Approach along the diagonal and compare.",
        "ta": "மூலைவிட்டம் வழியாக அணுகி ஒப்பிடுக.",
        "math": [
          "f(x,x)=\\frac{x^2}{2x^2}=\\frac12",
          "0\\ne\\frac12"
        ]
      }
    ]
  },
  "g12-ch8-example-8.10": {
    "diagram": null,
    "planEn": "Testing a few paths cannot prove a two-variable limit. Bound the absolute value by a quantity that tends to zero along every approach.",
    "planTa": "சில பாதைகளை மட்டும் சோதித்தால் இருமாறி எல்லையை நிறுவ முடியாது. எல்லாப் பாதைகளிலும் பூச்சியத்தை அணுகும் அளவால் தனிமதிப்பை வரம்பிடுக.",
    "checkEn": "The bound comes from «(|x|-|y|)^2\\ge0». Because x tends to zero on every approach to the origin, this establishes the full limit.",
    "checkTa": "«(|x|-|y|)^2\\ge0» என்பதால் வரம்பு கிடைக்கிறது. ஆதியை அணுகும் எல்லாப் பாதைகளிலும் x பூச்சியத்தை அணுகுவதால் முழு எல்லையும் நிறுவப்படுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the inequality to bound the absolute value.",
        "ta": "சமனிலையால் தனிமதிப்பை வரம்பிடுக.",
        "math": [
          "2|xy|\\le x^2+y^2",
          "|g(x,y)|=\\frac{2|xy||x|}{x^2+y^2}",
          "0\\le |g(x,y)|\\le |x|"
        ]
      },
      {
        "m": 1,
        "en": "Apply the squeeze theorem at the origin.",
        "ta": "ஆதியில் நெருக்கல் தேற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "\\lim_{(x,y)\\to(0,0)}|x|=0",
          "\\lim_{(x,y)\\to(0,0)}g(x,y)=0",
          "=g(0,0)"
        ]
      },
      {
        "m": 1,
        "en": "Use the nonzero denominator to establish continuity elsewhere.",
        "ta": "மற்ற புள்ளிகளில் பூச்சியமற்ற பகுதியால் தொடர்ச்சியை நிறுவுக.",
        "math": [
          "x^2+y^2>0\\quad((x,y)\\ne(0,0))"
        ]
      }
    ]
  },
  "g12-ch8-example-8.11": {
    "diagram": null,
    "planEn": "Partial derivatives vary only one coordinate at a time. Continuity requires the function to approach its assigned value along every path.",
    "planTa": "பகுதி வகைக்கெழுவில் ஒரு ஆயம் மட்டும் மாறும். தொடர்ச்சிக்கு எல்லாப் பாதைகளிலும் சார்பு கொடுக்கப்பட்ட மதிப்பை அணுக வேண்டும்.",
    "checkEn": "The function stays at one on either axis but equals zero on the diagonal away from the origin. Existence of both partial derivatives does not imply continuity.",
    "checkTa": "இரு அச்சுகளிலும் சார்பு ஒன்று; ஆதியைத் தவிர மூலைவிட்டத்தில் பூச்சியம். இரு பகுதி வகைக்கெழுக்களும் இருப்பதால் மட்டும் தொடர்ச்சி கிடைக்காது.",
    "steps": [
      {
        "m": 1,
        "en": "Compute the x partial by definition.",
        "ta": "வரையறையால் x பகுதி வகைக்கெழுவைக் காண்க.",
        "math": [
          "f_x(0,0)=\\lim_{h\\to0}\\frac{f(h,0)-f(0,0)}h",
          "=\\lim_{h\\to0}\\frac{1-1}h=0"
        ]
      },
      {
        "m": 1,
        "en": "Compute the y partial by definition.",
        "ta": "வரையறையால் y பகுதி வகைக்கெழுவைக் காண்க.",
        "math": [
          "f_y(0,0)=\\lim_{k\\to0}\\frac{f(0,k)-f(0,0)}k",
          "=\\lim_{k\\to0}\\frac{1-1}k=0"
        ]
      },
      {
        "m": 1,
        "en": "Test continuity along the diagonal.",
        "ta": "மூலைவிட்டப் பாதையில் தொடர்ச்சியைச் சோதிக்கவும்.",
        "math": [
          "f(t,t)=0\\quad(t\\ne0)",
          "\\lim_{t\\to0}f(t,t)=0\\ne1=f(0,0)"
        ]
      }
    ]
  },
  "g12-ch8-example-8.12": {
    "diagram": null,
    "planEn": "Hold y fixed for the x partial and x fixed for the y partial. Notice that the requested evaluation points are different.",
    "planTa": "x-ஐப் பொறுத்து வகையிடும்போது y மாறிலி; y-ஐப் பொறுத்து வகையிடும்போது x மாறிலி. கொடுக்கப்பட்ட மதிப்பீட்டுப் புள்ளிகள் வேறுபட்டவை.",
    "checkEn": "Fixing «y=3» gives «3x^3+9x+7», whose derivative at «-1» is 18. Fixing «x=-2» gives «-8y-2y^2+7», whose derivative at 1 is «-12».",
    "checkTa": "«y=3» எனக் கொண்டால் «3x^3+9x+7»; «-1»-இல் வகைக்கெழு 18. «x=-2» எனக் கொண்டால் «-8y-2y^2+7»; 1-இல் வகைக்கெழு «-12».",
    "steps": [
      {
        "m": 1,
        "en": "Hold y fixed and evaluate the first derivative.",
        "ta": "y-ஐ மாறிலியாகக் கொண்டு முதல் பகுதி வகைக்கெழுவை மதிப்பிடுக.",
        "math": [
          "F_x=3x^2y+y^2",
          "F_x(-1,3)=9+9=18"
        ]
      },
      {
        "m": 1,
        "en": "Hold x fixed and evaluate the second derivative.",
        "ta": "x-ஐ மாறிலியாகக் கொண்டு இரண்டாம் பகுதி வகைக்கெழுவை மதிப்பிடுக.",
        "math": [
          "F_y=x^3+2xy",
          "F_y(-2,1)=-8-4=-12"
        ]
      }
    ]
  },
  "g12-ch8-example-8.13": {
    "diagram": null,
    "planEn": "Use the chain rule on each term. For a mixed derivative, calculate the inner partial first, then differentiate in the other variable. The trigonometric products also require the product rule.",
    "planTa": "ஒவ்வொரு உறுப்புக்கும் சங்கிலி விதியைப் பயன்படுத்துக. கலப்பு வகைக்கெழுவில் முதலில் உட்புறப் பகுதி வகைக்கெழுவையும் பின்னர் மற்ற மாறியைப் பொறுத்த வகைக்கெழுவையும் காண்க. முக்கோணவியல் பெருக்கல்களுக்கு பெருக்கல் விதியும் தேவை.",
    "checkEn": "The functions are smooth on the real plane, so the mixed partials agree. At (0,1) both mixed formulas give 2.",
    "checkTa": "சார்புகள் மெய்த்தளத்தில் மென்மையானவை; எனவே கலப்பு வகைக்கெழுக்கள் சமம். (0,1)-இல் இரு கலப்பு வகைக்கெழுக்களும் 2 தருகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Find the x partial using the chain rule.",
        "ta": "சங்கிலி விதியால் x பகுதி வகைக்கெழுவைக் காண்க.",
        "math": [
          "\\begin{aligned}f_x={}&y^2\\cos(xy^2)\\\\&+3x^2e^{x^3+5y}\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Find the y partial with x held fixed.",
        "ta": "x-ஐ மாறிலியாகக் கொண்டு y பகுதி வகைக்கெழுவைக் காண்க.",
        "math": [
          "\\begin{aligned}f_y={}&2xy\\cos(xy^2)\\\\&+5e^{x^3+5y}\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate the x partial in y using the product rule.",
        "ta": "x பகுதி வகைக்கெழுவை y-ஐப் பொறுத்து பெருக்கல் விதியால் வகையிடுக.",
        "math": [
          "\\partial_y(y^2\\cos(xy^2))",
          "=2y\\cos(xy^2)-2xy^3\\sin(xy^2)",
          "\\partial_y(3x^2e^{x^3+5y})",
          "=15x^2e^{x^3+5y}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate the y partial in x independently.",
        "ta": "y பகுதி வகைக்கெழுவை x-ஐப் பொறுத்துத் தனியாக வகையிடுக.",
        "math": [
          "\\partial_x(2xy\\cos(xy^2))",
          "=2y\\cos(xy^2)-2xy^3\\sin(xy^2)",
          "\\partial_x(5e^{x^3+5y})=15x^2e^{x^3+5y}"
        ]
      },
      {
        "m": 1,
        "en": "State the common mixed partial derivative.",
        "ta": "பொதுக் கலப்பு பகுதி வகைக்கெழுவைக் குறிப்பிடுக.",
        "math": [
          "f_{xy}=f_{yx}",
          "\\begin{aligned} &=2y\\cos(xy^2)\\\\ &\\quad-2xy^3\\sin(xy^2)\\\\ &\\quad+15x^2e^{x^3+5y}\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-example-8.14": {
    "diagram": null,
    "planEn": "The fraction depends only on y, so its x derivative is zero. The mixed partials come entirely from the product xy.",
    "planTa": "பின்னம் y-ஐ மட்டுமே பொறுத்தது; அதன் x வகைக்கெழு பூச்சியம். கலப்பு வகைக்கெழுக்கள் xy உறுப்பிலிருந்து மட்டுமே கிடைக்கும்.",
    "checkEn": "Writing the function as «xy+H(y)» shows that the x derivative of the second term always vanishes, regardless of its complexity.",
    "checkTa": "சார்பை «xy+H(y)» என எழுதினால் இரண்டாம் உறுப்பின் x வகைக்கெழு எப்போதும் பூச்சியம் என்பது தெளிவாகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate first in x, then in y.",
        "ta": "முதலில் x-ஐப் பொறுத்தும் பின்னர் y-ஐப் பொறுத்தும் வகையிடுக.",
        "math": [
          "w_x=y",
          "\\frac{\\partial^2w}{\\partial y\\partial x}=1"
        ]
      },
      {
        "m": 1,
        "en": "Use the quotient rule to find the y partial.",
        "ta": "ஈவு விதியால் y பகுதி வகைக்கெழுவைக் காண்க.",
        "math": [
          "w_y=x+\\frac{e^y(y^2+1-2y)}{(y^2+1)^2}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate that result in x.",
        "ta": "இம்முடிவை x-ஐப் பொறுத்து வகையிடுக.",
        "math": [
          "\\frac{\\partial^2w}{\\partial x\\partial y}=1"
        ]
      }
    ]
  },
  "g12-ch8-example-8.15": {
    "diagram": null,
    "planEn": "A harmonic function has a zero sum of its pure second partial derivatives. Compute the x and y second derivatives separately, not mixed derivatives.",
    "planTa": "இசைவுச் சார்பின் இரு தனித்த இரண்டாம் பகுதி வகைக்கெழுக்களின் கூட்டுத்தொகை பூச்சியம். கலப்பு வகைக்கெழுக்கள் அல்லாமல் x, y இரண்டாம் வகைக்கெழுக்களைக் காண்க.",
    "checkEn": "The second x derivative multiplies the original function by «-4», while the second y derivative multiplies it by «+4». They cancel at every real point.",
    "checkTa": "இரண்டாம் x வகைக்கெழு மூலச் சார்பை «-4»-ஆலும் இரண்டாம் y வகைக்கெழு «+4»-ஆலும் பெருக்குகிறது. எல்லா மெய்யெண் புள்ளிகளிலும் இவை நீங்குகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Find the first and second x partials.",
        "ta": "முதல் மற்றும் இரண்டாம் x பகுதி வகைக்கெழுக்களைக் காண்க.",
        "math": [
          "u_x=-2e^{-2y}\\sin(2x)",
          "u_{xx}=-4e^{-2y}\\cos(2x)"
        ]
      },
      {
        "m": 1,
        "en": "Find the first and second y partials.",
        "ta": "முதல் மற்றும் இரண்டாம் y பகுதி வகைக்கெழுக்களைக் காண்க.",
        "math": [
          "u_y=-2e^{-2y}\\cos(2x)",
          "u_{yy}=4e^{-2y}\\cos(2x)"
        ]
      },
      {
        "m": 1,
        "en": "Add the second partials and conclude.",
        "ta": "இரண்டாம் பகுதி வகைக்கெழுக்களைக் கூட்டி முடிவைக் கூறுக.",
        "math": [
          "u_{xx}+u_{yy}=0"
        ]
      }
    ]
  },
  "g12-ch8-example-8.16": {
    "diagram": null,
    "planEn": "A total differential adds the contribution of each independent input change. Find each partial derivative while the other two variables remain fixed.",
    "planTa": "மொத்த வகையீடு ஒவ்வொரு சார்பற்ற உள்ளீட்டு மாற்றத்தின் பங்களிப்பையும் கூட்டுகிறது. ஒவ்வொரு பகுதி வகைக்கெழுவிலும் மற்ற இரு மாறிகளையும் மாறிலியாகக் கொள்க.",
    "checkEn": "If only x changes, setting dy and dz to zero gives «dw=(2xy+z^2)\\,dx», exactly the ordinary differential with y and z fixed.",
    "checkTa": "x மட்டும் மாறினால் dy, dz பூச்சியம். «dw=(2xy+z^2)\\,dx» கிடைக்கும்; இது y, z மாறிலியாகக் கொண்ட சாதாரண வகையீட்டுடன் பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find all three partial derivatives.",
        "ta": "மூன்று பகுதி வகைக்கெழுக்களையும் காண்க.",
        "math": [
          "w_x=2xy+z^2",
          "w_y=x^2+2yz",
          "w_z=y^2+2zx"
        ]
      },
      {
        "m": 1,
        "en": "Multiply each slope by its own input differential and add.",
        "ta": "ஒவ்வொரு சாய்வையும் அதற்குரிய மாறியின் வகையீட்டால் பெருக்கிக் கூட்டுக.",
        "math": [
          "dw=w_x\\,dx+w_y\\,dy+w_z\\,dz",
          "\\begin{aligned}dw={}&(2xy+z^2)\\,dx\\\\&+(x^2+2yz)\\,dy\\\\&+(y^2+2zx)\\,dz\\end{aligned}"
        ]
      }
    ],
    "historical": {
      "session": "June 2025",
      "question": "27",
      "marks": 2
    }
  },
  "g12-ch8-example-8.17": {
    "diagram": null,
    "planEn": "The linear approximation is the function value at the base point plus one slope-times-displacement term for each variable. Evaluate every slope at the same base point.",
    "planTa": "நேரியல் தோராயத்தில் அடிப்படைப் புள்ளியின் மதிப்புடன் ஒவ்வொரு மாறிக்கும் சாய்வு-மாற்ற உறுப்பு சேரும். அனைத்துச் சாய்வுகளையும் அதே புள்ளியில் மதிப்பிடுக.",
    "checkEn": "The final line returns 6 at «(2,-1,0)»; its slopes are «5,-2,3», exactly the original partial derivatives there.",
    "checkTa": "இறுதி நேரியல் கோவை «(2,-1,0)»-இல் 6 தருகிறது. அதன் சாய்வுகள் «5,-2,3»; இவை அப்புள்ளியில் மூலச் சார்பின் பகுதி வகைக்கெழுக்களுடன் சமம்.",
    "steps": [
      {
        "m": 1,
        "en": "Evaluate the function at the given base point.",
        "ta": "கொடுக்கப்பட்ட அடிப்படைப் புள்ளியில் சார்பு மதிப்பைக் காண்க.",
        "math": [
          "U(2,-1,0)=4+2+0=6"
        ]
      },
      {
        "m": 1,
        "en": "Find and evaluate the three partial derivatives.",
        "ta": "மூன்று பகுதி வகைக்கெழுக்களையும் கண்டறிந்து மதிப்பிடுக.",
        "math": [
          "U_x=2x-y,\\quad U_x(2,-1,0)=5",
          "U_y=-x,\\quad U_y(2,-1,0)=-2",
          "U_z=3\\cos z,\\quad U_z(2,-1,0)=3"
        ]
      },
      {
        "m": 1,
        "en": "Apply the linear approximation formula and simplify.",
        "ta": "நேரியல் தோராயச் சூத்திரத்தைப் பயன்படுத்திச் சுருக்குக.",
        "math": [
          "L=6+5(x-2)-2(y+1)+3z",
          "L=5x-2y+3z-6"
        ]
      }
    ]
  },
  "g12-ch8-example-8.18": {
    "diagram": null,
    "planEn": "Verify the chain rule by two methods: substitute the parametrization first, then independently calculate the derivative along the two paths through x and y.",
    "planTa": "சங்கிலி விதியை இரு முறைகளில் சரிபார்க்கவும்: முதலில் துணையலகுச் சார்புகளைப் பிரதியிடுக; பின்னர் x, y வழிகளால் தனியாக வகைக்கெழுவைக் காண்க.",
    "checkEn": "Double-angle identities give the composed function «-\\frac12+\\frac32\\cos2t+\\sin2t». Its derivative «-3\\sin2t+2\\cos2t» agrees with both calculations.",
    "checkTa": "இரட்டைக் கோண முற்றொருமைகளால் இணைப்புச் சார்பு «-\\frac12+\\frac32\\cos2t+\\sin2t». அதன் வகைக்கெழு «-3\\sin2t+2\\cos2t» இரு கணக்குகளுடனும் பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Substitute the parametrization.",
        "ta": "துணையலகுச் சார்புகளைப் பிரதியிடுக.",
        "math": [
          "\\begin{aligned}F(t)={}&\\cos^2t-2\\sin^2t\\\\&+2\\cos t\\sin t\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate directly with respect to t.",
        "ta": "நேரடியாக t-ஐப் பொறுத்து வகையிடுக.",
        "math": [
          "\\begin{aligned}\\frac{dF}{dt}={}&-6\\cos t\\sin t\\\\&+2(\\cos^2t-\\sin^2t)\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Find the outer and inner derivatives.",
        "ta": "வெளிப்புற மற்றும் உட்புற வகைக்கெழுக்களைக் காண்க.",
        "math": [
          "F_x=2x+2y,\\quad F_y=2x-4y",
          "x'=-\\sin t,\\quad y'=\\cos t"
        ]
      },
      {
        "m": 1,
        "en": "Apply the chain rule and substitute.",
        "ta": "சங்கிலி விதியைப் பயன்படுத்திப் பிரதியிடுக.",
        "math": [
          "F_xx'+F_yy'",
          "=-2(\\cos t+\\sin t)\\sin t",
          "\\quad+(2\\cos t-4\\sin t)\\cos t"
        ]
      },
      {
        "m": 1,
        "en": "Simplify and compare both derivatives.",
        "ta": "சுருக்கி இரு வகைக்கெழுக்களையும் ஒப்பிடுக.",
        "math": [
          "\\begin{aligned}F_xx'+F_yy'={}&-6\\cos t\\sin t\\\\&+2(\\cos^2t-\\sin^2t)\\\\&=\\frac{dF}{dt}\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-example-8.19": {
    "diagram": null,
    "planEn": "The input t affects g through both x and y. Multiply the derivatives along each branch and add; substitute the inner functions at the end.",
    "planTa": "t ஆனது x, y என்ற இரு வழிகளில் g-ஐப் பாதிக்கிறது. ஒவ்வொரு வழியிலும் வகைக்கெழுக்களைப் பெருக்கிக் கூட்டுக; இறுதியில் உட்புறச் சார்புகளைப் பிரதியிடுக.",
    "checkEn": "Direct substitution gives «g(t)=e^{6t}-t^2e^{3t}+\\sin(e^{3t}+t^2)». Differentiating these three terms independently reproduces the answer.",
    "checkTa": "நேரடிப் பிரதியிடலால் «g(t)=e^{6t}-t^2e^{3t}+\\sin(e^{3t}+t^2)» கிடைக்கும். இம்மூன்று உறுப்புகளையும் தனியாக வகையிட்டாலும் அதே விடை கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate g in each of its two inputs.",
        "ta": "g-ஐ இரு உள்ளீடுகளையும் பொறுத்துத் தனித்தனியே வகையிடுக.",
        "math": [
          "g_x=2x-y+\\cos(x+y)",
          "g_y=-x+\\cos(x+y)"
        ]
      },
      {
        "m": 1,
        "en": "Find the inner derivatives.",
        "ta": "உட்புற வகைக்கெழுக்களைக் காண்க.",
        "math": [
          "x'=3e^{3t},\\quad y'=2t"
        ]
      },
      {
        "m": 1,
        "en": "Add contributions from the two paths.",
        "ta": "இரு வழிகளின் பங்களிப்புகளையும் கூட்டுக.",
        "math": [
          "\\frac{dg}{dt}=g_xx'+g_yy'",
          "=(2x-y+\\cos(x+y))3e^{3t}",
          "\\quad+(-x+\\cos(x+y))2t"
        ]
      },
      {
        "m": 2,
        "en": "Substitute and factor common terms.",
        "ta": "பிரதியிட்டுப் பொது உறுப்புகளைக் காரணிப்படுத்துக.",
        "math": [
          "\\begin{aligned}\\frac{dg}{dt}={}&6e^{6t}\\\\&-(3t^2+2t)e^{3t}\\\\&+(3e^{3t}+2t)\\\\&\\quad\\cdot\\cos(e^{3t}+t^2)\\end{aligned}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-example-8.20": {
    "diagram": null,
    "planEn": "Both r and s affect x and y. For each partial derivative, add the products along its two paths and hold the other independent input fixed.",
    "planTa": "r, s இரண்டும் x, y-ஐப் பாதிக்கின்றன. ஒவ்வொரு பகுதி வகைக்கெழுவுக்கும் இரு வழிகளின் பெருக்கல்களைக் கூட்டுக; மற்ற சார்பற்ற மாறியை மாறிலியாகக் கொள்க.",
    "checkEn": "Direct substitution gives «g=6r^2-4rs+s^2+4s». Ordinary partial differentiation of this polynomial gives the same two answers.",
    "checkTa": "நேரடிப் பிரதியிடலால் «g=6r^2-4rs+s^2+4s». இப்பல்லுறுப்புக்கோவையின் பகுதி வகைக்கெழுக்களும் அதே விடைகளைத் தருகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Find the two outer partial derivatives.",
        "ta": "இரு வெளிப்புறப் பகுதி வகைக்கெழுக்களைக் காண்க.",
        "math": [
          "g_x=2x,\\quad g_y=2"
        ]
      },
      {
        "m": 1,
        "en": "Find the four inner partial derivatives.",
        "ta": "நான்கு உட்புறப் பகுதி வகைக்கெழுக்களைக் காண்க.",
        "math": [
          "x_r=2,\\quad y_r=2r",
          "x_s=-1,\\quad y_s=2"
        ]
      },
      {
        "m": 1,
        "en": "Add the two paths for r and substitute x.",
        "ta": "r-க்கான இரு வழிகளையும் கூட்டி x-ஐப் பிரதியிடுக.",
        "math": [
          "g_r=g_xx_r+g_yy_r",
          "=4x+4r=12r-4s"
        ]
      },
      {
        "m": 2,
        "en": "Repeat for s and simplify.",
        "ta": "s-க்கும் இதே முறையைப் பயன்படுத்திச் சுருக்குக.",
        "math": [
          "g_s=g_xx_s+g_yy_s",
          "=-2x+4=2s-4r+4"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-example-8.21": {
    "diagram": null,
    "planEn": "Homogeneity describes the effect of multiplying every input by the same factor. The numerator has degree two and the denominator degree one, predicting degree one.",
    "planTa": "எல்லா உள்ளீடுகளும் ஒரே காரணியால் பெருக்கப்படும்போது சார்பு எவ்வாறு மாறுகிறது என்பதே ஒருபடித்தன்மை. தொகுதியின் படி இரண்டு; பகுதியின் படி ஒன்று; எனவே படி ஒன்று கிடைக்கும் என எதிர்பார்க்கலாம்.",
    "checkEn": "At (1,0) the value is one third; at (2,0) it is two thirds. The proof requires a nonzero denominator and a scale preserving the domain.",
    "checkTa": "(1,0)-இல் மதிப்பு மூன்றில் ஒன்று; (2,0)-இல் மூன்றில் இரண்டு. பகுதி பூச்சியமற்றதாகவும் அளவுமாற்றம் வரையறுக்களத்தைப் பாதுகாப்பதாகவும் இருக்க வேண்டும்.",
    "steps": [
      {
        "m": 1,
        "en": "Scale both inputs by a common nonzero factor.",
        "ta": "இரு உள்ளீடுகளையும் ஒரே பூச்சியமற்ற காரணியால் பெருக்குக.",
        "math": [
          "F(\\lambda x,\\lambda y)",
          "=\\frac{\\lambda^2(x^2+5xy-10y^2)}{\\lambda(3x+7y)}"
        ]
      },
      {
        "m": 1,
        "en": "Cancel and identify the homogeneous degree.",
        "ta": "சுருக்கி ஒருபடித்தன்மையின் படியைக் கண்டறிக.",
        "math": [
          "F(\\lambda x,\\lambda y)=\\lambda F(x,y)",
          "n=1"
        ]
      }
    ],
    "historical": {
      "session": "March 2025",
      "question": "26",
      "marks": 2
    }
  },
  "g12-ch8-example-8.22": {
    "diagram": null,
    "planEn": "The inverse sine itself is not homogeneous. Take sine on both sides, find the degree of the resulting quotient, and apply Euler’s theorem followed by the chain rule.",
    "planTa": "தலைகீழ் சைன் தானாகவே ஒருபடிச் சார்பு அல்ல. இருபக்கமும் சைன் எடுத்து ஈவின் படியைக் கண்டறிந்து ஆய்லர் தேற்றத்தையும் சங்கிலி விதியையும் பயன்படுத்துக.",
    "checkEn": "The argument scales by the square root of a positive scale factor, explaining the coefficient one half. The proof holds at differentiable points in the domain where cos u is nonzero.",
    "checkTa": "மிகை அளவுக்காரணியின் வர்க்கமூலத்தால் ஈவு மாறுகிறது; எனவே அரை என்ற குணகம் கிடைக்கிறது. வரையறுக்களத்தில் cos u பூச்சியமற்ற வகையிடத்தக்க புள்ளிகளில் நிரூபணம் பொருந்தும்.",
    "steps": [
      {
        "m": 1,
        "en": "Take sine of both sides and name the quotient.",
        "ta": "இருபக்கமும் சைன் எடுத்து ஈவுக்குப் பெயரிடுக.",
        "math": [
          "v=\\sin u=\\frac{x+y}{\\sqrt x+\\sqrt y}"
        ]
      },
      {
        "m": 1,
        "en": "Scale both variables by a positive factor.",
        "ta": "இரு மாறிகளையும் மிகை காரணியால் பெருக்குக.",
        "math": [
          "v(\\lambda x,\\lambda y)",
          "=\\frac{\\lambda(x+y)}{\\sqrt\\lambda(\\sqrt x+\\sqrt y)}",
          "=\\lambda^{1/2}v(x,y)"
        ]
      },
      {
        "m": 1,
        "en": "Apply Euler’s theorem for degree one half.",
        "ta": "அரைப் படிக்கான ஆய்லர் தேற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "xv_x+yv_y=\\frac12v"
        ]
      },
      {
        "m": 1,
        "en": "Use the chain rule for the sine.",
        "ta": "சைன் சார்புக்குச் சங்கிலி விதியைப் பயன்படுத்துக.",
        "math": [
          "v_x=\\cos u\\,u_x,\\quad v_y=\\cos u\\,u_y",
          "\\cos u(xu_x+yu_y)=\\frac12\\sin u"
        ]
      },
      {
        "m": 1,
        "en": "Divide by the nonzero cosine.",
        "ta": "பூச்சியமற்ற கொசைனால் வகுக்குக.",
        "math": [
          "x\\frac{\\partial u}{\\partial x}+y\\frac{\\partial u}{\\partial y}=\\frac12\\tan u"
        ]
      }
    ]
  },
  "g12-ch8-ex8.1-q1": {
    "diagram": null,
    "planEn": "Begin at the known cube root. The slope «\\frac{1}{27}» gives the approximate increase per unit change near 27. The input grows by «0.2», so add «0.2/27» to 3.",
    "planTa": "தெரிந்த கனமூலமான 3-இல் தொடங்குக. 27-க்கு அருகில் ஓர் அலகு உள்ளீட்டு மாற்றத்திற்குரிய தோராய அதிகரிப்பு சாய்வான «\\frac{1}{27}». உள்ளீடு «0.2» அதிகரிப்பதால் 3-உடன் «0.2/27»-ஐக் கூட்டுக.",
    "checkEn": "At 27 the line gives 3 and slope one twenty-seventh. Cubing the estimate gives slightly above 27.2.",
    "checkTa": "27-இல் கோடு 3 தருகிறது; சாய்வு இருபத்தேழில் ஒன்று. தோராயத்தைக் கனப்படுத்தினால் 27.2-ஐவிடச் சற்று அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "Use the tangent line at 27, where the cube root is 3.",
        "ta": "கனமூலம் 3 ஆகும் 27-இல் தொடுகோட்டைப் பயன்படுத்துக.",
        "math": [
          "f(27)=3",
          "f^{\\prime}(27)=\\dfrac1{27}"
        ]
      },
      {
        "m": 1,
        "en": "Substitute and simplify the estimate.",
        "ta": "பிரதியிட்டுத் தோராயத்தைச் சுருக்குக.",
        "math": [
          "L(x)=3+\\dfrac{x-27}{27}"
        ]
      },
      {
        "m": 1,
        "en": "The linear approximation and the resulting estimate are",
        "ta": "நேரியல் தோராயச் சார்பும் அதிலிருந்து கிடைக்கும் மதிப்பும்",
        "math": [
          "L(27.2)=\\dfrac{406}{135}\\approx3.0074"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.1-q2-i": {
    "diagram": null,
    "planEn": "The cube root of 125 is 5, and squaring it gives 25. The input must decrease by 2. Since the derivative is positive, the tangent-line estimate is smaller than 25.",
    "planTa": "125-ன் கனமூலம் 5. அதன் வர்க்கம் 25. உள்ளீடு 2 குறைகிறது. வகைக்கெழு நேர்மம் என்பதால் தொடுகோட்டு மதிப்பீடு 25-ஐவிடக் குறைவு.",
    "checkEn": "The concave-down power curve lies below its tangent; the estimate is below 25 but above the exact value.",
    "checkTa": "கீழ்நோக்கிக் குழிவான வளைவரை தொடுகோட்டிற்குக் கீழ் உள்ளது; தோராயம் 25-ஐவிடக் குறைவு, உண்மை மதிப்பைவிட அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "Use the nearby perfect cube 125 for the power function.",
        "ta": "அடுக்குச் சார்பிற்கு அருகிலுள்ள முழுக் கனமான 125-ஐப் பயன்படுத்துக.",
        "math": [
          "f(x)=x^{2/3}",
          "f(125)=25"
        ]
      },
      {
        "m": 1,
        "en": "Substitute and simplify the estimate.",
        "ta": "பிரதியிட்டுத் தோராயத்தைச் சுருக்குக.",
        "math": [
          "f^{\\prime}(125)=\\dfrac2{3\\sqrt[3]{125}}=\\dfrac2{15}"
        ]
      },
      {
        "m": 1,
        "en": "The estimate rounds to 24.73.",
        "ta": "தோராய மதிப்பை வட்டமிட்டால் 24.73.",
        "math": [
          "25-\\dfrac4{15}=\\dfrac{371}{15}\\approx24.73"
        ]
      }
    ],
    "historical": {
      "session": "March 2023",
      "question": "35",
      "marks": 3
    }
  },
  "g12-ch8-ex8.1-q2-ii": {
    "diagram": null,
    "planEn": "The tangent estimate is «f(a)+f^{\\prime}(a)(x-a)». Here «a=16» and the signed change «x-a=-1», so multiply the slope by minus one.",
    "planTa": "நேரியல் தோராயம் «f(a)+f^{\\prime}(a)(x-a)». இங்கு «a=16», குறியுடனான மாற்றம் «x-a=-1». எனவே சாய்வை «-1»-ஆல் பெருக்குக.",
    "checkEn": "The fourth power of the estimate is slightly above 15.",
    "checkTa": "தோராயத்தின் நான்காம் அடுக்கு 15-ஐவிடச் சற்று அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "The fourth root of 16 is 2. Use 16 as the centre and subtract one unit of slope.",
        "ta": "16-ன் நான்காம் படி மூலம் 2. 16-ஐ அடிப்படையாகக் கொண்டு ஓர் அலகிற்குரிய சாய்வைக் கழிக்கவும்.",
        "math": [
          "f(x)=x^{1/4}",
          "f^{\\prime}(16)=\\dfrac1{4\\cdot2^3}=\\dfrac1{32}"
        ]
      },
      {
        "m": 2,
        "en": "The estimate rounds to 1.9688.",
        "ta": "தோராய மதிப்பை வட்டமிட்டால் 1.9688.",
        "math": [
          "2-\\dfrac1{32}=\\dfrac{63}{32}\\approx1.9688"
        ]
      }
    ],
    "historical": {
      "session": "March 2026",
      "question": "36",
      "marks": 3
    }
  },
  "g12-ch8-ex8.1-q2-iii": {
    "diagram": null,
    "planEn": "Near the perfect cube 27, the cube root increases by about one twenty-seventh for each unit of input. Moving one unit left subtracts this amount.",
    "planTa": "முழுக் கனமான 27-க்கு அருகில் உள்ளீடு ஓர் அலகு அதிகரிக்கும்போது கனமூலம் ஏறத்தாழ இருபத்தேழில் ஒரு பங்கு அதிகரிக்கும். ஓர் அலகு இடப்புறம் செல்லும்போது அந்த அளவைக் கழிக்கவும்.",
    "checkEn": "Cubing the estimate gives slightly above 26, and the estimate is below 3.",
    "checkTa": "தோராயத்தைக் கனப்படுத்தினால் 26-ஐவிடச் சற்று அதிகம்; தோராயம் 3-ஐவிடக் குறைவு.",
    "steps": [
      {
        "m": 1,
        "en": "Use the cube-root tangent at 27 and the input change of minus one.",
        "ta": "தொடுகோட்டுத் தோராயத்தை அமைக்கவும்.",
        "math": [
          "f(27)=3",
          "f^{\\prime}(27)=\\dfrac1{27}",
          "26-27=-1"
        ]
      },
      {
        "m": 1,
        "en": "The estimate rounds to 2.963.",
        "ta": "தோராய மதிப்பை வட்டமிட்டால் 2.963.",
        "math": [
          "3-\\dfrac1{27}=\\dfrac{80}{27}\\approx2.963"
        ]
      }
    ]
  },
  "g12-ch8-ex8.1-q3-i": {
    "diagram": null,
    "planEn": "The line must pass through «(2,10)» with slope seven. Substitute these into «L(x)=f(a)+f^{\\prime}(a)(x-a)» with «a=2».",
    "planTa": "கோடு «(2,10)» வழியாகச் செல்ல வேண்டும்; சாய்வு ஏழு. «a=2» எனக் கொண்டு «L(x)=f(a)+f^{\\prime}(a)(x-a)» என்ற சூத்திரத்தில் பிரதியிடுக.",
    "checkEn": "At «x=2», the line has value 10 and derivative 7, matching the curve.",
    "checkTa": "«x=2»-இல் கோட்டின் மதிப்பு 10, வகைக்கெழு 7; வளைவரையுடன் பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find the value and derivative at two.",
        "ta": "2-இல் சார்பின் மதிப்பையும் வகைக்கெழுவையும் காண்க.",
        "math": [
          "f(2)=8-10+12=10",
          "f^{\\prime}(2)=3(2)^2-5=7"
        ]
      },
      {
        "m": 1,
        "en": "The linear approximation is",
        "ta": "நேரியல் தோராயம்",
        "math": [
          "L(x)=10+7(x-2)=7x-4"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.1-q3-ii": {
    "diagram": null,
    "planEn": "The slope is negative at this point because the numerator of the derivative is negative. The horizontal displacement from «-4» is «x+4».",
    "planTa": "வகைக்கெழுவின் தொகுதி குறையெண் என்பதால் இப்புள்ளியில் சாய்வு எதிர்மம். «-4»-இலிருந்து கிடைமட்ட இடப்பெயர்ச்சி «x+4».",
    "checkEn": "At «x=-4», the line gives 5 and slope «-\\frac45».",
    "checkTa": "«x=-4»-இல் கோடு 5 தருகிறது; சாய்வு «-\\frac45».",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the square root by the chain rule and substitute minus four.",
        "ta": "தொடுகோட்டுத் தோராயத்தை அமைக்கவும்.",
        "math": [
          "g^{\\prime}(x)=\\dfrac{x}{\\sqrt{x^2+9}}",
          "g(-4)=5",
          "g^{\\prime}(-4)=-\\dfrac45"
        ]
      },
      {
        "m": 1,
        "en": "The linear approximation is",
        "ta": "நேரியல் தோராயம்",
        "math": [
          "L(x)=5-\\dfrac45(x+4)=\\dfrac{9-4x}{5}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.1-q3-iii": {
    "diagram": null,
    "planEn": "The numerator of the derivative reduces to one. Use the value at one as the starting height and one quarter as the tangent slope.",
    "planTa": "வகைக்கெழுவின் தொகுதி சுருங்கி 1 ஆகிறது. 1-இல் கிடைக்கும் சார்பு மதிப்பைத் தொடக்க உயரமாகவும், கால் பங்கைத் தொடுகோட்டுச் சாய்வாகவும் கொள்ளுக.",
    "checkEn": "Rewrite the original quotient as «1-\\frac1{x+1}». At one its value is half and slope a quarter.",
    "checkTa": "ஈவை «1-\\frac1{x+1}» என எழுதுக. ஒன்றில் மதிப்பு அரை; சாய்வு கால்.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the quotient rule and evaluate at one.",
        "ta": "வகுத்தல் விதியைப் பயன்படுத்தி 1-இல் மதிப்பிடுக.",
        "math": [
          "h^{\\prime}(x)=\\dfrac{(x+1)-x}{(x+1)^2}",
          "h(1)=\\dfrac12",
          "h^{\\prime}(1)=\\dfrac14"
        ]
      },
      {
        "m": 1,
        "en": "The linear approximation is",
        "ta": "நேரியல் தோராயம்",
        "math": [
          "L(x)=\\dfrac12+\\dfrac{x-1}{4}=\\dfrac{x+1}{4}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.1-q4-i": {
    "diagram": null,
    "planEn": "The question asks for the error in the calculated change. The exact change contains the extra term «\\pi(\\Delta r)^2», obtained by expanding the new area.",
    "planTa": "கணக்கிட்ட மாற்றத்தில் உள்ள பிழையே இங்கு கேட்கப்படுகிறது. புதிய பரப்பை விரிவாக்கும்போது கூடுதல் உறுப்பு «\\pi(\\Delta r)^2» துல்லியமான மாற்றத்தில் இடம்பெறும்.",
    "checkEn": "The omitted square term «\\pi(0.15)^2=0.0225\\pi» equals the absolute error.",
    "checkTa": "விடுபட்ட வர்க்க உறுப்பு «\\pi(0.15)^2=0.0225\\pi» தனிப்பிழைக்குச் சமம்.",
    "steps": [
      {
        "m": 1,
        "en": "At the actual radius, compute the linear change and the exact change.",
        "ta": "உண்மை ஆரத்திலிருந்து நேரியல் மாற்றத்தையும் துல்லியமான மாற்றத்தையும் கணக்கிடுக.",
        "math": [
          "A=\\pi r^2",
          "r=12.5",
          "\\Delta r=0.15",
          "dA=2\\pi(12.5)(0.15)=3.75\\pi",
          "\\Delta A=\\pi(12.65^2-12.5^2)=3.7725\\pi"
        ]
      },
      {
        "m": 1,
        "en": "State the requested result.",
        "ta": "கேட்ட முடிவைக் குறிப்பிடுக.",
        "math": [
          "\\left|\\Delta A-dA\\right|=0.0225\\pi"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "27",
      "marks": 2
    }
  },
  "g12-ch8-ex8.1-q4-ii": {
    "diagram": null,
    "planEn": "Divide the absolute error by the magnitude of the exact change. Both printed keys append an area unit to the ratio. The area units cancel, so the relative error is unitless.",
    "planTa": "தனிப்பிழையைத் துல்லியமான மாற்றத்தின் தனிமதிப்பால் வகுக்கவும். இரு அச்சு விடைக்குறிப்புகளும் விகிதத்திற்குப் பரப்பு அலகைச் சேர்க்கின்றன. பரப்பு அலகுகள் நீங்குவதால் சார்பிழைக்கு அலகு இல்லை.",
    "checkEn": "Cancel pi and reduce the ratio to «\\frac3{503}»; no units remain.",
    "checkTa": "பை காரணியை நீக்கி விகிதத்தை «\\frac3{503}» எனச் சுருக்குக; அலகு இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "At the actual radius, compute the linear change and the exact change.",
        "ta": "உண்மை ஆரத்திலிருந்து நேரியல் மாற்றத்தையும் துல்லியமான மாற்றத்தையும் கணக்கிடுக.",
        "math": [
          "A=\\pi r^2",
          "r=12.5",
          "\\Delta r=0.15"
        ]
      },
      {
        "m": 1,
        "en": "Substitute and simplify the estimate.",
        "ta": "பிரதியிட்டுத் தோராயத்தைச் சுருக்குக.",
        "math": [
          "dA=2\\pi(12.5)(0.15)=3.75\\pi",
          "\\Delta A=\\pi(12.65^2-12.5^2)=3.7725\\pi"
        ]
      },
      {
        "m": 1,
        "en": "The relative error is approximately 0.006.",
        "ta": "சார்பிழை ஏறத்தாழ 0.006.",
        "math": [
          "\\dfrac{0.0225\\pi}{3.7725\\pi}=\\dfrac3{503}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.1-q4-iii": {
    "diagram": null,
    "planEn": "Using the exact area change in the denominator gives the percentage error of the tangent estimate for that change.",
    "planTa": "பகுதியில் துல்லியமான பரப்பு மாற்றத்தைப் பயன்படுத்துவதால், அந்த மாற்றத்திற்கான தொடுகோட்டு மதிப்பீட்டின் சதவீதப் பிழை கிடைக்கிறது.",
    "checkEn": "The relative error is less than one hundredth, so the percentage is less than one percent.",
    "checkTa": "சார்பிழை நூற்றில் ஒன்றைவிடக் குறைவு; சதவீதம் ஒன்றுக்குக் கீழ்.",
    "steps": [
      {
        "m": 1,
        "en": "At the actual radius, compute the linear change and the exact change.",
        "ta": "உண்மை ஆரத்திலிருந்து நேரியல் மாற்றத்தையும் துல்லியமான மாற்றத்தையும் கணக்கிடுக.",
        "math": [
          "A=\\pi r^2",
          "r=12.5",
          "\\Delta r=0.15"
        ]
      },
      {
        "m": 1,
        "en": "Substitute and simplify the estimate.",
        "ta": "பிரதியிட்டுத் தோராயத்தைச் சுருக்குக.",
        "math": [
          "dA=2\\pi(12.5)(0.15)=3.75\\pi",
          "\\Delta A=\\pi(12.65^2-12.5^2)=3.7725\\pi"
        ]
      },
      {
        "m": 1,
        "en": "Multiply the relative error by 100 to express it as a percentage.",
        "ta": "சார்பிழையைச் சதவீதமாக எழுத அதை 100-ஆல் பெருக்கவும்.",
        "math": [
          "100\\left(\\dfrac{3}{503}\\right)=\\dfrac{300}{503}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.1-q5-i": {
    "diagram": null,
    "planEn": "The volume derivative is positive at a positive radius. A decrease in radius therefore gives a negative signed change. The amount of the decrease is its magnitude.",
    "planTa": "மிகை ஆரத்தில் கன அளவின் வகைக்கெழு நேர்மம். எனவே ஆரம் குறையும்போது குறியுடனான மாற்றம் எதிர்மம். அதன் தனிமதிப்பே குறைந்த அளவு.",
    "checkEn": "The exact loss is «\\frac43\\pi(10^3-9.8^3)», about «78.4107\\pi». The tangent slightly overestimates the loss.",
    "checkTa": "உண்மைக் குறைவு «\\frac43\\pi(10^3-9.8^3)», சுமார் «78.4107\\pi». தொடுகோட்டுத் தோராயம் சற்று அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "Use the volume differential at the original radius.",
        "ta": "தொடக்க ஆரத்தில் கன அளவின் வகையீட்டைப் பயன்படுத்துக.",
        "math": [
          "V=\\dfrac43\\pi r^3",
          "\\Delta r=9.8-10=-0.2",
          "dV=4\\pi(10)^2(-0.2)=-80\\pi"
        ]
      },
      {
        "m": 1,
        "en": "State the requested result.",
        "ta": "கேட்ட முடிவைக் குறிப்பிடுக.",
        "math": []
      }
    ]
  },
  "g12-ch8-ex8.1-q5-ii": {
    "diagram": null,
    "planEn": "The derivative of the square of the radius supplies a factor of twice the radius. Multiplying by the negative radius change produces a decrease in square centimetres.",
    "planTa": "ஆரத்தின் வர்க்கத்தை வகையிட்டால் ஆரத்தின் இருமடங்கு கிடைக்கும். ஆரத்தின் எதிர்ம மாற்றத்தால் பெருக்கினால் வளைபரப்பின் குறைவு சதுர செ.மீ. அலகில் கிடைக்கும்.",
    "checkEn": "The exact area loss is «4\\pi(100-9.8^2)=15.84\\pi», slightly below the estimate.",
    "checkTa": "உண்மைப் பரப்புக் குறைவு «4\\pi(100-9.8^2)=15.84\\pi»; தோராயத்தைவிடச் சற்றுக் குறைவு.",
    "steps": [
      {
        "m": 1,
        "en": "Use the surface-area differential at the original radius.",
        "ta": "தொடக்க ஆரத்தில் வளைபரப்பின் வகையீட்டைப் பயன்படுத்துக.",
        "math": [
          "S=4\\pi r^2",
          "\\Delta r=-0.2",
          "dS=8\\pi(10)(-0.2)=-16\\pi"
        ]
      },
      {
        "m": 1,
        "en": "State the requested result.",
        "ta": "கேட்ட முடிவைக் குறிப்பிடுக.",
        "math": []
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.1-q6": {
    "diagram": null,
    "planEn": "The factor one half comes from differentiating the square root. Taking absolute values gives the fraction by which the period may be off, and multiplying by 100 gives a percentage.",
    "planTa": "வர்க்கமூலத்தை வகையிடும்போது அரை என்ற காரணி கிடைக்கிறது. தனிமதிப்புகளை எடுத்தால் அலைவு நேரத்தின் சார்பிழை கிடைக்கும். அதை 100-ஆல் பெருக்கினால் சதவீதப் பிழை கிடைக்கும்.",
    "checkEn": "A two-percent length increase multiplies the period by «\\sqrt{1.02}», about 1.00995.",
    "checkTa": "நீளம் இரண்டு சதவீதம் அதிகரித்தால் நேரம் «\\sqrt{1.02}» மடங்கு, சுமார் 1.00995.",
    "steps": [
      {
        "m": 1,
        "en": "With gravity held constant, differentiate and divide by the original period.",
        "ta": "புவியீர்ப்பு முடுக்கம் மாறாதபோது வகையிட்டு, தொடக்க அலைவு நேரத்தால் வகுக்கவும்.",
        "math": [
          "T=\\dfrac{2\\pi}{\\sqrt g}\\,l^{1/2}",
          "\\dfrac{dT}{T}=\\dfrac12\\dfrac{dl}{l}"
        ]
      },
      {
        "m": 1,
        "en": "The approximate percentage error is 1%.",
        "ta": "தோராயச் சதவீதப் பிழை 1%.",
        "math": [
          "\\tfrac12(2\\%)=1\\%"
        ]
      }
    ]
  },
  "g12-ch8-ex8.1-q7": {
    "diagram": null,
    "planEn": "A differential approximates the actual change for small input errors. Divide each change by its original quantity, take absolute values, and multiply by 100. A zero starting value makes relative error undefined.",
    "planTa": "உள்ளீட்டுப் பிழை சிறியதாக இருந்தால் வகையீடு உண்மை மாற்றத்திற்குத் தோராயம் தரும். ஒவ்வொரு மாற்றத்தையும் தொடக்க மதிப்பால் வகுத்து, தனிமதிப்பை 100-ஆல் பெருக்கவும். தொடக்க மதிப்பு பூச்சியமெனில் சார்பிழை வரையறுக்கப்படாது.",
    "checkEn": "For «n=2», a small one-percent input error gives about half a percent in the root.",
    "checkTa": "«n=2» எனில் ஒரு சதவீத உள்ளீட்டுப் பிழை மூலத்தில் சுமார் அரை சதவீதம்.",
    "steps": [
      {
        "m": 1,
        "en": "Set up the tangent approximation.",
        "ta": "தொடுகோட்டுத் தோராயத்தை அமைக்கவும்.",
        "math": [
          "y^n=x",
          "ny^{n-1}\\,dy=dx"
        ]
      },
      {
        "m": 1,
        "en": "Substitute and simplify the estimate.",
        "ta": "பிரதியிட்டுத் தோராயத்தைச் சுருக்குக.",
        "math": [
          "\\dfrac{dy}{y}=\\dfrac1n\\dfrac{dx}{x}"
        ]
      },
      {
        "m": 1,
        "en": "The root’s percentage error is approximately one nth of the input’s.",
        "ta": "மூலத்தின் சதவீதப் பிழை உள்ளீட்டின் சதவீதப் பிழையில் ஏறத்தாழ n-இல் ஒரு பங்கு.",
        "math": [
          "100\\left|\\dfrac{dy}{y}\\right|=\\dfrac1n\\,100\\left|\\dfrac{dx}{x}\\right|"
        ]
      }
    ],
    "historical": {
      "session": "July 2024",
      "question": "38",
      "marks": 3
    }
  },
  "g12-ch8-ex8.2-q1-i": {
    "diagram": null,
    "planEn": "The numerator of the derivative has a common factor «2(1-2x)^2». After factoring, the remaining factor is «8x-7». The original denominator excludes «x=3/4».",
    "planTa": "வகைக்கெழுவின் தொகுதியில் «2(1-2x)^2» பொதுக் காரணி. அதைப் பிரித்த பின் «8x-7» எஞ்சுகிறது. மூலப் பகுதி காரணமாக «x=3/4» சார்பகத்தில் இல்லை.",
    "checkEn": "At «x=0» the quotient derivative is «-\\frac{14}{9}» before and after factoring. Exclude «x=\\frac34».",
    "checkTa": "«x=0»-இல் காரணிப்படுத்தும் முன்னும் பின்னும் வகைக்கெழு «-\\frac{14}{9}». «x=\\frac34» விலக்குக.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the quotient rule, then multiply by the input differential.",
        "ta": "வகுத்தல் விதியைப் பயன்படுத்தி, உள்ளீட்டு வகையீட்டால் பெருக்கவும்.",
        "math": [
          "u=(1-2x)^3",
          "v=3-4x",
          "u^{\\prime}=-6(1-2x)^2"
        ]
      },
      {
        "m": 1,
        "en": "Apply the signed input change.",
        "ta": "குறியுடனான உள்ளீட்டு மாற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "v^{\\prime}=-4",
          "dy=\\dfrac{vu^{\\prime}-uv^{\\prime}}{v^2}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "The differential is",
        "ta": "வகையீடு",
        "math": [
          "dy=\\dfrac{2(1-2x)^2(8x-7)}{(3-4x)^2}\\,dx"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q1-ii": {
    "diagram": null,
    "planEn": "The derivative of sine is cosine. The factor two comes from differentiating its argument. Since the inner expression is at least two, its cube root stays nonzero.",
    "planTa": "சைனின் வகைக்கெழு கொசைன். அதன் உள்ளீட்டை வகையிடும்போது 2 என்ற காரணி வருகிறது. உள் கோவை குறைந்தது 2 என்பதால் அதன் கனமூலம் பூச்சியமாகாது.",
    "checkEn": "At zero the inner value is 3 and its derivative 2, giving «\\frac4{3\\sqrt[3]3}».",
    "checkTa": "பூச்சியத்தில் உள் மதிப்பு 3, வகைக்கெழு 2; எனவே «\\frac4{3\\sqrt[3]3}».",
    "steps": [
      {
        "m": 1,
        "en": "Use the chain rule with the expression inside the power.",
        "ta": "அடுக்கின் உள் கோவைக்குச் சங்கிலி விதியைப் பயன்படுத்துக.",
        "math": [
          "u=3+\\sin(2x)",
          "du=2\\cos(2x)\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Apply the signed input change.",
        "ta": "குறியுடனான உள்ளீட்டு மாற்றத்தைப் பயன்படுத்துக.",
        "math": [
          "dy=\\dfrac23u^{-1/3}\\,du"
        ]
      },
      {
        "m": 1,
        "en": "The differential is",
        "ta": "வகையீடு",
        "math": [
          "dy=\\dfrac{4\\cos(2x)}{3\\sqrt[3]{3+\\sin(2x)}}\\,dx"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q1-iii": {
    "diagram": null,
    "planEn": "Differentiate each factor in turn while keeping the other one unchanged. The negative sign comes from differentiating cosine. Both contributions have the same exponential factor.",
    "planTa": "ஒவ்வொரு முறையும் ஒரு காரணியை மாறாமல் வைத்துக்கொண்டு மற்றதை வகையிடுக. கொசைனை வகையிடுவதால் எதிர்மக் குறி வருகிறது. இரு உறுப்புகளிலும் அடுக்குக்குறிச் சார்பு பொதுக் காரணி.",
    "checkEn": "At zero the cosine factor has zero derivative. Only the differentiated exponential contribution remains.",
    "checkTa": "பூச்சியத்தில் கொசைன் காரணியின் வகைக்கெழு பூச்சியம்; அடுக்குச் சார்பின் பங்களிப்பு மட்டும் எஞ்சும்.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the differential formula.",
        "ta": "வகையீட்டுச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "d(e^u)=e^u(2x-5)\\,dx",
          "d(\\cos v)=-2x\\sin v\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "With the substitutions above, the differential is",
        "ta": "மேலுள்ள பிரதியீடுகளைக் கொண்டு வகையீடு",
        "math": [
          "\\begin{aligned}dy={}&e^u(2x-5)\\cos v\\,dx\\\\&-2xe^u\\sin v\\,dx\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q2-i": {
    "diagram": null,
    "planEn": "At two, the slope is seven. For a positive increment of one tenth, the differential is seven tenths.",
    "planTa": "2-இல் சாய்வு 7. பத்தில் ஒன்று என்ற மிகை அதிகரிப்பிற்கு வகையீடு பத்தில் ஏழு.",
    "checkEn": "The exact quadratic change is 0.71; the extra 0.01 is the squared increment.",
    "checkTa": "உண்மை மாற்றம் 0.71; கூடுதல் 0.01 அதிகரிப்பின் வர்க்கம்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and multiply by the indicated input increment.",
        "ta": "வகையிட்டு, கொடுத்த உள்ளீட்டு அதிகரிப்பால் பெருக்கவும்.",
        "math": [
          "df=(2x+3)\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Apply the differential formula.",
        "ta": "வகையீட்டுச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "\\begin{aligned}df&=(2(2)+3)(0.1)\\\\ &=7(0.1)=0.7\\end{aligned}",
          "df=(2\\cdot2+3)(0.1)=0.7"
        ]
      }
    ],
    "historical": {
      "session": "May 2022",
      "question": "25",
      "marks": 2
    }
  },
  "g12-ch8-ex8.2-q2-ii": {
    "diagram": null,
    "planEn": "At three, the slope is nine. Multiply it by two hundredths, the given increment.",
    "planTa": "3-இல் சாய்வு 9. கொடுத்த அதிகரிப்பான நூற்றில் இரண்டால் அதைப் பெருக்குக.",
    "checkEn": "The exact change is 0.1804; the omitted 0.0004 is the squared increment.",
    "checkTa": "உண்மை மாற்றம் 0.1804; விடுபட்ட 0.0004 அதிகரிப்பின் வர்க்கம்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate and multiply by the indicated input increment.",
        "ta": "வகையிட்டு, கொடுத்த உள்ளீட்டு அதிகரிப்பால் பெருக்கவும்.",
        "math": [
          "df=(2x+3)\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Apply the differential formula.",
        "ta": "வகையீட்டுச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "\\begin{aligned}df&=(2(3)+3)(0.02)\\\\ &=9(0.02)=0.18\\end{aligned}",
          "df=(2\\cdot3+3)(0.02)=0.18"
        ]
      }
    ],
    "historical": {
      "session": "March 2024",
      "question": "23",
      "marks": 2
    }
  },
  "g12-ch8-ex8.2-q3-i": {
    "diagram": null,
    "planEn": "The slope at the initial point remains fixed in the tangent approximation. Along the curve the slope increases over the step, so the actual change is larger.",
    "planTa": "தொடுகோட்டுத் தோராயத்தில் தொடக்கப் புள்ளியின் சாய்வு மாறாது. வளைவரையில் அந்த இடைவெளியில் சாய்வு அதிகரிப்பதால் உண்மை மாற்றம் பெரிது.",
    "checkEn": "Expansion about two gives first-order change 2 and higher-order change 1.125, totaling 3.125.",
    "checkTa": "இரண்டை மையமாக விரித்தால் முதல் வரிசை 2, உயர் வரிசை 1.125; மொத்தம் 3.125.",
    "steps": [
      {
        "m": 1,
        "en": "For the actual change use the two function values. For the differential use the initial slope.",
        "ta": "உண்மை மாற்றத்திற்கு இரு சார்பு மதிப்புகளைப் பயன்படுத்துக. வகையீட்டிற்குத் தொடக்கச் சாய்வைப் பயன்படுத்துக.",
        "math": [
          "\\Delta f=f(2.5)-f(2)=3.125",
          "df=(3\\cdot2^2-4\\cdot2)(0.5)=2"
        ]
      },
      {
        "m": 1,
        "en": "The actual change exceeds the differential by 1.125.",
        "ta": "உண்மை மாற்றம் வகையீட்டைவிட 1.125 அதிகம்.",
        "math": [
          "\\Delta f=3.125",
          "df=2"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q3-ii": {
    "diagram": null,
    "planEn": "Expanding the quadratic at the starting value gives a first-order term and the square «(\\Delta x)^2». The differential keeps the first-order term. The square supplies the additional «0.01».",
    "planTa": "தொடக்க மதிப்பைச் சுற்றி இருபடிச் சார்பை விரிவாக்கினால் முதற்படி உறுப்பும் «(\\Delta x)^2» என்ற வர்க்க உறுப்பும் கிடைக்கும். வகையீட்டில் முதற்படி உறுப்பு மட்டுமே உள்ளது. வர்க்க உறுப்பு கூடுதலாக «0.01» தருகிறது.",
    "checkEn": "The difference 0.01 between the exact and linear changes is the squared increment.",
    "checkTa": "உண்மை மற்றும் நேரியல் மாற்றங்களின் வேறுபாடு 0.01; அது அதிகரிப்பின் வர்க்கம்.",
    "steps": [
      {
        "m": 1,
        "en": "Use minus one half as the starting input. The new input is minus four tenths.",
        "ta": "வகையீட்டுச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "\\Delta f=f(-0.4)-f(-0.5)=0.11",
          "df=(2(-0.5)+2)(0.1)=0.1"
        ]
      },
      {
        "m": 1,
        "en": "The actual change exceeds the differential by 0.01.",
        "ta": "உண்மை மாற்றம் வகையீட்டைவிட 0.01 அதிகம்.",
        "math": [
          "\\Delta f=0.11",
          "df=0.10"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q4": {
    "diagram": null,
    "planEn": "The base change gives «\\log_{10}x=(\\log_{10}e)\\ln x». Moving from 1000 to 1003 adds the slope times the input increase of three.",
    "planTa": "அடிமானத்தை மாற்றினால் «\\log_{10}x=(\\log_{10}e)\\ln x». 1000-இலிருந்து 1003-க்குச் செல்ல, சாய்வை மூன்றால் பெருக்கித் தொடக்க மதிப்புடன் கூட்டுக.",
    "checkEn": "The exact logarithm is «3+\\log_{10}(1.003)». The tangent slightly overestimates it.",
    "checkTa": "உண்மை மடக்கை «3+\\log_{10}(1.003)». தொடுகோட்டு மதிப்பீடு சற்று அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "Use the logarithm at 1000 and its derivative at that input.",
        "ta": "1000-இல் மடக்கை மதிப்பையும் வகைக்கெழுவையும் பயன்படுத்துக.",
        "math": [
          "f(1000)=3",
          "f^{\\prime}(x)=\\dfrac{\\log_{10}e}{x}",
          "df=\\dfrac{0.4343}{1000}(3)=0.0013029"
        ]
      },
      {
        "m": 1,
        "en": "The linear estimate is",
        "ta": "நேரியல் தோராயம்",
        "math": [
          "\\log_{10}1003\\approx3.0013029"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q5-i": {
    "diagram": null,
    "planEn": "For a circle, circumference is pi times the diameter. Divide the circumference change by pi to obtain the diameter change. The relationship is exactly linear.",
    "planTa": "வட்டத்தின் சுற்றளவு விட்டத்தின் பை மடங்கு. சுற்றளவு மாற்றத்தைப் பையால் வகுத்தால் விட்டத்தின் மாற்றம் கிடைக்கும். இத்தொடர்பு துல்லியமாக நேரியல்.",
    "checkEn": "Multiplying the diameter increment «\\frac6\\pi» by pi returns the observed 6 cm exactly.",
    "checkTa": "விட்ட அதிகரிப்பு «\\frac6\\pi»-ஐ பையால் பெருக்கினால் 6 செ.மீ. சரியாகக் கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "The relationship between circumference and diameter is linear.",
        "ta": "சுற்றளவுக்கும் விட்டத்திற்கும் இடையிலான தொடர்பு நேரியல்.",
        "math": [
          "C=\\pi D",
          "\\Delta D=\\dfrac{\\Delta C}{\\pi}=\\dfrac6\\pi"
        ]
      },
      {
        "m": 1,
        "en": "The diameter grows by this many centimetres.",
        "ta": "விட்டத்தின் அதிகரிப்பு சென்டிமீட்டரில்",
        "math": [
          "\\dfrac6\\pi"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q5-ii": {
    "diagram": null,
    "planEn": "For the exact change, square the ratio of new diameter to original diameter and subtract one. Multiply that relative increase by 100. The printed keys use the differential estimate.",
    "planTa": "துல்லியமான மாற்றத்திற்குப் புதிய விட்டத்திற்கும் தொடக்க விட்டத்திற்கும் உள்ள விகிதத்தை வர்க்கப்படுத்தி ஒன்றைக் கழிக்கவும். சார்பு அதிகரிப்பை 100-ஆல் பெருக்கவும். அச்சு விடைக்குறிப்புகள் வகையீட்டுத் தோராயத்தைப் பயன்படுத்துகின்றன.",
    "checkEn": "The exact percentage is larger because the square of the diameter increase adds area.",
    "checkTa": "விட்ட அதிகரிப்பின் வர்க்கமும் பரப்பைச் சேர்ப்பதால் உண்மைச் சதவீதம் அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "The relationship between circumference and diameter is linear.",
        "ta": "சுற்றளவுக்கும் விட்டத்திற்கும் இடையிலான தொடர்பு நேரியல்.",
        "math": [
          "C=\\pi D",
          "\\Delta D=\\dfrac{\\Delta C}{\\pi}=\\dfrac6\\pi"
        ]
      },
      {
        "m": 1,
        "en": "Since area is proportional to the square of diameter, divide its differential by the original area.",
        "ta": "பரப்பு விட்டத்தின் வர்க்கத்திற்கு நேர்விகிதத்தில் உள்ளது. அதன் வகையீட்டைத் தொடக்கப் பரப்பால் வகுக்கவும்.",
        "math": [
          "A=\\dfrac{\\pi D^2}4",
          "\\dfrac{dA}{A}=2\\dfrac{dD}{D}"
        ]
      },
      {
        "m": 1,
        "en": "The differential estimate is shown first. The exact percentage increase is shown second.",
        "ta": "முதலில் வகையீட்டுத் தோராயம். இரண்டாவது துல்லியச் சதவீத அதிகரிப்பு.",
        "math": [
          "\\dfrac{40}{\\pi}\\%",
          "\\left(\\dfrac{40}{\\pi}+\\dfrac{4}{\\pi^2}\\right)\\%"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q6": {
    "diagram": null,
    "planEn": "The shell is the material between the two radii. For a thin layer, its volume is approximately the inner surface area times the thickness.",
    "planTa": "இரு ஆரங்களுக்கு இடையிலுள்ள பொருளே ஓடு. மெல்லிய அடுக்கில் அதன் கன அளவு உள் வளைபரப்புக்கும் தடிமனுக்கும் உள்ள பெருக்கலுக்கு ஏறத்தாழச் சமம்.",
    "checkEn": "The exact shell volume is «\\frac43\\pi(5.3^3-5^3)=31.836\\pi», above the estimate.",
    "checkTa": "உண்மையான ஓட்டின் கன அளவு «\\frac43\\pi(5.3^3-5^3)=31.836\\pi»; தோராயத்தைவிட அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "Approximate the shell volume by the sphere’s volume differential at the inside radius.",
        "ta": "ஓட்டின் கன அளவை உள் ஆரத்தில் கோளத்தின் கன அளவு வகையீட்டால் தோராயமாக்குக.",
        "math": [
          "V=\\dfrac43\\pi r^3",
          "dV=4\\pi r^2\\,dr",
          "r=5",
          "dr=5.3-5=0.3"
        ]
      },
      {
        "m": 1,
        "en": "State the requested result.",
        "ta": "கேட்ட முடிவைக் குறிப்பிடுக.",
        "math": [
          "dV=4\\pi(5)^2(0.3)=30\\pi"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.2-q7": {
    "diagram": null,
    "planEn": "The radial increase adds a narrow ring. Its first-order area is the original circumference times the ring’s thickness.",
    "planTa": "ஆரம் அதிகரிக்கும்போது மெல்லிய வளையம் சேர்கிறது. அதன் முதற்படித் தோராயப் பரப்பு தொடக்கச் சுற்றளவுக்கும் வளையத் தடிமனுக்கும் உள்ள பெருக்கல்.",
    "checkEn": "The exact added area is «\\pi(2.1^2-2^2)=0.41\\pi». The extra «0.01\\pi» is second order.",
    "checkTa": "உண்மை பரப்பு «\\pi(2.1^2-2^2)=0.41\\pi». கூடுதல் «0.01\\pi» இரண்டாம் வரிசை.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the circular area at the initial radius.",
        "ta": "தொடக்க ஆரத்தில் வட்டப் பரப்பை வகையிடுக.",
        "math": [
          "A=\\pi r^2",
          "dA=2\\pi r\\,dr",
          "dA=2\\pi(2)(0.1)=0.4\\pi"
        ]
      },
      {
        "m": 1,
        "en": "State the requested result.",
        "ta": "கேட்ட முடிவைக் குறிப்பிடுக.",
        "math": []
      }
    ]
  },
  "g12-ch8-ex8.2-q8": {
    "diagram": null,
    "planEn": "The derivative measures thousands of voters per year. Multiplying by the fraction of a year gives thousands of voters.",
    "planTa": "வகைக்கெழு ஆண்டுக்கு எத்தனை ஆயிரம் வாக்காளர்கள் அதிகரிப்பார்கள் என்பதைக் குறிக்கிறது. ஆண்டின் பின்னப் பகுதியால் பெருக்கினால் வாக்காளர்களின் எண்ணிக்கை ஆயிரங்களில் கிடைக்கும்.",
    "checkEn": "The exact change is «8-\\frac1{216}» thousand voters, close to 8000.",
    "checkTa": "உண்மை மாற்றம் «8-\\frac1{216}» ஆயிரம் வாக்காளர்கள்; 8000-க்கு அருகில் உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the growth rate at year four for the time increment of one sixth of a year.",
        "ta": "ஆண்டில் ஆறில் ஒரு பங்கு கால அதிகரிப்புக்கு நான்காம் ஆண்டின் வளர்ச்சி வீதத்தைப் பயன்படுத்துக.",
        "math": [
          "V^{\\prime}(t)=24t-3t^2",
          "V^{\\prime}(4)=48",
          "dV=48\\left(\\dfrac16\\right)=8"
        ]
      },
      {
        "m": 1,
        "en": "Approximately 8,000 additional voters.",
        "ta": "தோராயமாக 8,000 வாக்காளர்கள் கூடுவர்.",
        "math": []
      }
    ]
  },
  "g12-ch8-ex8.2-q9-i": {
    "diagram": null,
    "planEn": "At one hour, the model’s slope is 26 words per hour. The extra time is a tenth of an hour, so the estimate rounds to three words.",
    "planTa": "ஒரு மணி நேரத்தில் மாதிரியின் சாய்வு மணிக்கு 26 சொற்கள். கூடுதல் காலம் பத்தில் ஒரு மணி என்பதால் தோராய மதிப்பை முழு எண்ணாக வட்டமிட்டால் மூன்று சொற்கள்.",
    "checkEn": "The concave-down square-root graph gives an exact increase slightly below 2.6 words.",
    "checkTa": "கீழ்நோக்கிக் குழிவான வர்க்கமூல வளைவரையின் உண்மை அதிகரிப்பு 2.6 சொற்களைவிடச் சற்றுக் குறைவு.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the square root and use the increment of one tenth of an hour.",
        "ta": "வர்க்கமூலத்தை வகையிட்டு, பத்தில் ஒரு மணி என்ற அதிகரிப்பைப் பயன்படுத்துக.",
        "math": [
          "dy=\\dfrac{26}{\\sqrt{x}}\\,dx",
          "dx=0.1"
        ]
      },
      {
        "m": 1,
        "en": "Apply the differential formula.",
        "ta": "வகையீட்டுச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "dy=\\dfrac{26}{\\sqrt{1}}(0.1)=26(0.1)=2.6",
          "dy=26(0.1)=2.6"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q9-ii": {
    "diagram": null,
    "planEn": "At four hours the denominator is two, so the slope is 13 words per hour. Multiplying by a tenth of an hour gives a result that rounds to one word.",
    "planTa": "நான்கு மணி நேரத்தில் பகுதி 2. எனவே சாய்வு மணிக்கு 13 சொற்கள். பத்தில் ஒரு மணியால் பெருக்கிக் கிடைக்கும் மதிப்பை முழு எண்ணாக வட்டமிட்டால் ஒரு சொல்.",
    "checkEn": "The rate at four hours is half that at one hour; equal time changes give 1.3 and 2.6.",
    "checkTa": "நான்கு மணியில் வீதம் ஒரு மணியின் அரை; சம நேர மாற்றங்களின் மதிப்புகள் 1.3, 2.6.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the square root and use the increment of one tenth of an hour.",
        "ta": "வர்க்கமூலத்தை வகையிட்டு, பத்தில் ஒரு மணி என்ற அதிகரிப்பைப் பயன்படுத்துக.",
        "math": [
          "dy=\\dfrac{26}{\\sqrt{x}}\\,dx",
          "dx=0.1"
        ]
      },
      {
        "m": 1,
        "en": "Apply the differential formula.",
        "ta": "வகையீட்டுச் சூத்திரத்தைப் பயன்படுத்துக.",
        "math": [
          "dy=\\dfrac{26}{\\sqrt{4}}(0.1)=13(0.1)=1.3",
          "dy=13(0.1)=1.3"
        ]
      }
    ]
  },
  "g12-ch8-ex8.2-q10": {
    "diagram": null,
    "planEn": "The radius increases by a quarter of a centimetre. The estimated added area is measured in square centimetres. For the percentage, compare that estimate with the original area.",
    "planTa": "ஆரம் கால் சென்டிமீட்டர் அதிகரிக்கிறது. தோராயமாகச் சேர்ந்த பரப்பு சதுர சென்டிமீட்டரில் அளவிடப்படுகிறது. சதவீதத்திற்குத் தோராய அதிகரிப்பைத் தொடக்கப் பரப்புடன் ஒப்பிடுக.",
    "checkEn": "The exact area increase is «5.3125\\pi». The extra «0.0625\\pi» is the quadratic correction.",
    "checkTa": "உண்மை பரப்பு «5.3125\\pi»; கூடுதல் «0.0625\\pi» இருபடித் திருத்தம்.",
    "steps": [
      {
        "m": 1,
        "en": "Use the original radius and its increase in the area differential.",
        "ta": "தொடக்க ஆரத்தையும் அதன் அதிகரிப்பையும் பரப்பு வகையீட்டில் பயன்படுத்துக.",
        "math": [
          "dA=2\\pi(10.5)(0.25)=5.25\\pi",
          "100\\dfrac{dA}{A}=100\\dfrac{2(0.25)}{10.5}"
        ]
      },
      {
        "m": 1,
        "en": "State the requested result.",
        "ta": "கேட்ட முடிவைக் குறிப்பிடுக.",
        "math": []
      }
    ]
  },
  "g12-ch8-ex8.2-q11": {
    "diagram": null,
    "planEn": "The differential counts the six original face areas times the thickness. The exact expanded cube also includes paint at its edges and corners. The printed answers 60 and 61.2 would correspond to a total edge increase of 0.2 cm.",
    "planTa": "வகையீடு ஆறு தொடக்க முகங்களின் பரப்புகளைத் தடிமனால் பெருக்கிக் கூட்டுகிறது. துல்லியமான கன அளவில் விளிம்புகளிலும் மூலைகளிலும் உள்ள சாயமும் அடங்கும். அச்சிட்ட விடைகளான 60, 61.2 ஆகியவை மொத்தப் பக்க அதிகரிப்பு 0.2 செ.மீ. எனக் கொண்டால் கிடைக்கும்.",
    "checkEn": "Two opposite coatings add 0.4 to the edge. Exact volume 124.864 exceeds 120.",
    "checkTa": "எதிரெதிர் பூச்சுகள் பக்கத்தில் 0.4 சேர்க்கின்றன. உண்மை கன அளவு 124.864; 120-ஐவிட அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "Coating opposite faces adds two thicknesses to each edge length.",
        "ta": "எதிரெதிர் முகங்களில் சாயம் பூசுவதால் ஒவ்வொரு பக்க நீளமும் தடிமனின் இருமடங்கு அதிகரிக்கிறது.",
        "math": [
          "ds=2(0.2)=0.4",
          "dV=3(10)^2(0.4)=120",
          "\\Delta V=10.4^3-10^3=124.864"
        ]
      },
      {
        "m": 1,
        "en": "The estimate is 120 cubic centimetres. The exact volume is 124.864 cubic centimetres.",
        "ta": "தோராய கன அளவு 120 கன செ.மீ. துல்லியமான கன அளவு 124.864 கன செ.மீ.",
        "math": []
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.3-q1": {
    "diagram": null,
    "planEn": "Polynomials in two variables are continuous. Their quotient is continuous wherever the denominator is nonzero. Thus either variable may approach its target along any path, and the limit is still the value obtained by substitution.",
    "planTa": "இரு மாறிப் பல்லுறுப்புக்கோவைகள் தொடர்ச்சியானவை. பகுதி பூச்சியமற்ற இடங்களில் அவற்றின் விகிதமும் தொடர்ச்சியானது. எனவே எந்தப் பாதையில் குறித்த புள்ளியை அணுகினாலும், பிரதியீட்டில் கிடைத்த மதிப்பே எல்லை.",
    "checkEn": "The target numerator is one and denominator eight; continuity permits direct substitution.",
    "checkTa": "குறித்த தொகுதி ஒன்று, பகுதி எட்டு; தொடர்ச்சியால் நேரடிப் பிரதியீடு செய்யலாம்.",
    "steps": [
      {
        "m": 1,
        "en": "The denominator is at least 3, so substitute the two coordinates.",
        "ta": "பகுதி குறைந்தது 3. எனவே இரு ஆயத்தொலைவுகளையும் பிரதியிடுக.",
        "math": [
          "g(1,2)=\\dfrac{3-2}{1+4+3}=\\dfrac18"
        ]
      },
      {
        "m": 1,
        "en": "The limit is one eighth.",
        "ta": "எல்லை மதிப்பு எட்டில் ஒரு பங்கு.",
        "math": [
          "\\dfrac18"
        ]
      }
    ]
  },
  "g12-ch8-ex8.3-q2": {
    "diagram": null,
    "planEn": "The denominator stays nonzero near the origin by continuity. The inner quotient approaches zero along every path, and cosine is continuous at zero.",
    "planTa": "தொடர்ச்சி காரணமாக ஆதிக்கு அருகில் பகுதி பூச்சியமாவதில்லை. உள் விகிதம் எல்லாப் பாதைகளிலும் பூச்சியத்தை அணுகுகிறது. கொசைன் சார்பு பூச்சியத்தில் தொடர்ச்சியானது.",
    "checkEn": "The inner quotient tends to zero, but the outer cosine tends to one.",
    "checkTa": "உள் ஈவு பூச்சியத்தை அணுகுகிறது; வெளிக் கொசைன் ஒன்றை அணுகுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "The numerator tends to zero and the denominator tends to two. Take the cosine of their limiting quotient.",
        "ta": "தொகுதி பூச்சியத்தையும் பகுதி 2-ஐயும் அணுகுகின்றன. அவற்றின் எல்லை விகிதத்தின் கொசைனைக் காண்க.",
        "math": [
          "\\dfrac{x^3+y^2}{x+y+2}\\longrightarrow0"
        ]
      },
      {
        "m": 1,
        "en": "The limit is one.",
        "ta": "எல்லை மதிப்பு 1.",
        "math": [
          "\\cos0=1"
        ]
      }
    ]
  },
  "g12-ch8-ex8.3-q3": {
    "diagram": null,
    "planEn": "Cancellation uses «x\\ne y», which is already required by the original denominator. As a point in this domain approaches the origin, both square roots and the factor «y» approach zero. The diagonal is outside the domain of the printed quotient.",
    "planTa": "மூலப் பகுதி பூச்சியமாகாதிருக்கவே «x\\ne y» தேவை. அதனால் பொதுக் காரணியை நீக்கலாம். இச்சார்பகத்தின் வழியாக ஆதியை அணுகும்போது இரு வர்க்கமூலங்களும் «y» என்ற காரணியும் பூச்சியத்தை அணுகுகின்றன. அச்சிட்ட விகிதத்தின் சார்பகத்தில் மூலைவிட்டம் அடங்காது.",
    "checkEn": "On the allowed domain the magnitude is «y(\\sqrt x+\\sqrt y)», which tends to zero along all paths.",
    "checkTa": "அனுமதிக்கப்பட்ட சார்பகத்தில் அளவு «y(\\sqrt x+\\sqrt y)»; எல்லாப் பாதைகளிலும் பூச்சியத்தை அணுகுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the limit rule on its domain.",
        "ta": "சார்பகத்தில் எல்லை விதியைப் பயன்படுத்துக.",
        "math": [
          "y^2-xy=-y(x-y)",
          "x-y=(\\sqrt x-\\sqrt y)(\\sqrt x+\\sqrt y)"
        ]
      },
      {
        "m": 1,
        "en": "Simplify and take the limit.",
        "ta": "சுருக்கி எல்லையைக் காண்க.",
        "math": [
          "f(x,y)=-y(\\sqrt x+\\sqrt y)"
        ]
      },
      {
        "m": 1,
        "en": "The limit through the domain is zero.",
        "ta": "சார்பகத்தின் வழியான எல்லை மதிப்பு பூச்சியம்.",
        "math": [
          "\\lim_{(x,y)\\to(0,0)}f(x,y)=0"
        ]
      }
    ]
  },
  "g12-ch8-ex8.3-q4": {
    "diagram": null,
    "planEn": "Use the standard sine limit with the angle in radians. The product tends to one whenever both coordinates tend to zero within the domain, and cosine preserves that limit by continuity.",
    "planTa": "கோணத்தை ரேடியனில் கொண்டு சைனின் அடிப்படை எல்லையைப் பயன்படுத்துக. சார்பகத்திற்குள் இரு ஆயத்தொலைவுகளும் பூச்சியத்தை அணுகும்போது பெருக்கல் 1-ஐ அணுகும். கொசைனின் தொடர்ச்சியால் அந்த மதிப்பின் கொசைன் எல்லையாகும்.",
    "checkEn": "Both inner factors tend to one. The outer limit is the cosine of one radian.",
    "checkTa": "உள் காரணிகள் இரண்டும் ஒன்றை அணுகுகின்றன. வெளி எல்லை ஒரு ரேடியனின் கொசைன்.",
    "steps": [
      {
        "m": 1,
        "en": "Use the limit rule on its domain.",
        "ta": "சார்பகத்தில் எல்லை விதியைப் பயன்படுத்துக.",
        "math": [
          "e^x\\longrightarrow1",
          "\\dfrac{\\sin y}{y}\\longrightarrow1"
        ]
      },
      {
        "m": 1,
        "en": "The limit is the cosine of one radian.",
        "ta": "எல்லை மதிப்பு ஒரு ரேடியனின் கொசைன்.",
        "math": [
          "\\cos(1)"
        ]
      }
    ]
  },
  "g12-ch8-ex8.3-q5-i": {
    "diagram": null,
    "planEn": "If «m=0», then «y=0» and the numerator vanishes away from the origin. The vertical line «x=0», which the stated family does not include, also gives zero. Agreement along lines alone cannot prove a two-variable limit.",
    "planTa": "«m=0» எனில் «y=0». ஆதியைத் தவிர நேர்கோட்டின் மற்ற புள்ளிகளில் தொகுதி பூச்சியம். கொடுத்த குடும்பத்தில் அடங்காத «x=0» என்ற செங்குத்துக் கோட்டிலும் மதிப்பு பூச்சியம். நேர்கோடுகளில் மட்டும் எல்லைகள் ஒன்றாக இருந்தால் இரு மாறி எல்லையை நிறுவ இயலாது.",
    "checkEn": "Both axes give zero. Agreement on straight lines alone does not prove a multivariable limit.",
    "checkTa": "இரு அச்சுகளும் பூச்சியம் தருகின்றன. நேர்கோடுகளில் ஒத்துப்போவது பொதுவான எல்லையை நிறுவாது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the limit rule on its domain.",
        "ta": "சார்பகத்தில் எல்லை விதியைப் பயன்படுத்துக.",
        "math": [
          "g(x,mx)=\\dfrac{mx^3}{x^4+m^2x^2}",
          "g(x,mx)=\\dfrac{mx}{x^2+m^2}\\longrightarrow0"
        ]
      },
      {
        "m": 1,
        "en": "The limit along each specified line is zero.",
        "ta": "குறிப்பிட்ட ஒவ்வொரு நேர்கோட்டுப் பாதையிலும் எல்லை பூச்சியம்.",
        "math": [
          "0"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.3-q5-ii": {
    "diagram": null,
    "planEn": "The result is constant on each parabola away from the origin. For «k=1» this limit is «\\frac{1}{2}», whereas the horizontal line gives zero. These two paths disprove the unrestricted limit.",
    "planTa": "ஆதியைத் தவிர ஒவ்வொரு பரவளையத்திலும் மதிப்பு மாறிலி. «k=1» எனில் எல்லை «\\frac{1}{2}». கிடைமட்டக் கோட்டில் எல்லை பூச்சியம். இரு பாதைகளில் வெவ்வேறு மதிப்புகள் கிடைப்பதால் பொதுவான எல்லை இல்லை.",
    "checkEn": "The parabola «y=x^2» gives one half, but «y=0» gives zero. The unrestricted limit does not exist.",
    "checkTa": "«y=x^2» பரவளையத்தில் அரை; «y=0»-இல் பூச்சியம். பொதுவான எல்லை இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Use the limit rule on its domain.",
        "ta": "சார்பகத்தில் எல்லை விதியைப் பயன்படுத்துக.",
        "math": [
          "g(x,kx^2)=\\dfrac{kx^4}{x^4+k^2x^4}",
          "g(x,kx^2)=\\dfrac{k}{1+k^2}"
        ]
      },
      {
        "m": 1,
        "en": "The parabolic path limit is",
        "ta": "பரவளையப் பாதையின் எல்லை மதிப்பு",
        "math": [
          "\\dfrac{k}{1+k^2}"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.3-q6": {
    "diagram": null,
    "planEn": "A square of a real number cannot be negative. Adding one therefore rules out division by zero at every real pair, and the quotient rule for continuous functions applies at each pair.",
    "planTa": "மெய்யெண்ணின் வர்க்கம் குறையெண்ணாகாது. அதனுடன் 1-ஐக் கூட்டினால் எந்த மெய்யெண் சோடியிலும் பகுதி பூச்சியமாகாது. எனவே ஒவ்வொரு சோடியிலும் தொடர்ச்சியான சார்புகளின் விகித விதி பொருந்துகிறது.",
    "checkEn": "The denominator is at least one everywhere, so the quotient of the polynomials is continuous.",
    "checkTa": "பகுதி எங்கும் குறைந்தது ஒன்று; பல்லுறுப்புக்கோவைகளின் ஈவு தொடர்ச்சியானது.",
    "steps": [
      {
        "m": 1,
        "en": "Both numerator and denominator are polynomials and the denominator is always positive.",
        "ta": "தொகுதியும் பகுதியும் பல்லுறுப்புக்கோவைகள். பகுதி எப்போதும் நேர்மம்.",
        "math": [
          "y^2+1\\ge1>0"
        ]
      },
      {
        "m": 1,
        "en": "The function is continuous on the entire real plane.",
        "ta": "சார்பு மெய்யெண் தளம் முழுவதும் தொடர்ச்சியானது.",
        "math": [
          "\\mathbb{R}^2"
        ]
      }
    ]
  },
  "g12-ch8-ex8.3-q7": {
    "diagram": null,
    "planEn": "The limit at the origin uses points in the given domain. Along any such approach, the exponential factor depends only on the second coordinate and the sine quotient only on the first. Their product tends to the assigned origin value.",
    "planTa": "ஆதியில் எல்லையைக் காண கொடுக்கப்பட்ட சார்பகத்திலுள்ள புள்ளிகளைப் பயன்படுத்த வேண்டும். அத்தகைய எந்த அணுகலிலும் அடுக்குக்குறிச் சார்பு இரண்டாம் ஆயத்தொலைவை மட்டும் சார்ந்தது; சைன் விகிதம் முதலாம் ஆயத்தொலைவை மட்டும் சார்ந்தது. அவற்றின் பெருக்கல் ஆதியில் கொடுத்த மதிப்பை அணுகுகிறது.",
    "checkEn": "The exponential and sine quotient approach one independently, matching the origin value.",
    "checkTa": "அடுக்குச் சார்பும் சைன் ஈவும் தனித்தனியே ஒன்றை அணுகி ஆதியின் மதிப்புடன் பொருந்துகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Use the limit rule on its domain.",
        "ta": "சார்பகத்தில் எல்லை விதியைப் பயன்படுத்துக.",
        "math": [
          "e^y\\longrightarrow1",
          "\\dfrac{\\sin x}{x}\\longrightarrow1"
        ]
      },
      {
        "m": 1,
        "en": "The limit equals the assigned value, so the function is continuous at the origin.",
        "ta": "எல்லை மதிப்பு ஆதியில் கொடுத்த மதிப்புக்குச் சமம். எனவே சார்பு ஆதியில் தொடர்ச்சியானது.",
        "math": [
          "\\lim_{(x,y)\\to(0,0)}g(x,y)=g(0,0)=1"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q1-i": {
    "diagram": null,
    "planEn": "In «-2xy», the coefficient of x is «-2y» when y is fixed. When x is fixed the same term has coefficient «-2x» for y. Substitute both coordinates only after differentiating.",
    "planTa": "«-2xy»-இல் y மாறிலியாக இருக்கும்போது x-இன் கெழு «-2y». x மாறிலியாக இருக்கும்போது y-இன் கெழு «-2x». வகையிட்ட பிறகு இரு ஆயத்தொலைவுகளையும் பிரதியிடுக.",
    "checkEn": "Fixing y gives «3x^2+15x+27». Fixing x gives «y^2-4y+24». The slopes are 27 and «-14».",
    "checkTa": "y-ஐ மாறிலியாகக் கொண்டால் «3x^2+15x+27»; x-ஐ மாறிலியாகக் கொண்டால் «y^2-4y+24». சாய்வுகள் 27, «-14».",
    "steps": [
      {
        "m": 1,
        "en": "Hold y fixed for the first derivative and x fixed for the second.",
        "ta": "முதல் பகுதி வகைக்கெழுவிற்கு y-ஐயும் இரண்டாவதற்கு x-ஐயும் மாறிலியாகக் கொள்க.",
        "math": [
          "f_x=6x-2y+5",
          "f_y=-2x+2y"
        ]
      },
      {
        "m": 1,
        "en": "At the given point",
        "ta": "கொடுத்த புள்ளியில்",
        "math": [
          "f_x(2,-5)=27",
          "f_y(2,-5)=-14"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q1-ii": {
    "diagram": null,
    "planEn": "There is no product of the two variables. The y term is constant when differentiating in x. The x terms are constant when differentiating in y.",
    "planTa": "இரு மாறிகளும் பெருக்கப்பட்ட உறுப்பு இல்லை. x-ஐப் பொறுத்து வகையிடும்போது y உறுப்பு மாறிலி. y-ஐப் பொறுத்து வகையிடும்போது x உறுப்புகள் மாறிலிகள்.",
    "checkEn": "There is no mixed product; each derivative depends only on its own coordinate.",
    "checkTa": "கலப்புப் பெருக்கல் இல்லை; ஒவ்வொரு வகைக்கெழுவும் அதன் ஆயத்தை மட்டும் பொறுத்தது.",
    "steps": [
      {
        "m": 1,
        "en": "Each partial derivative keeps only the terms involving its own variable.",
        "ta": "ஒவ்வொரு பகுதி வகைக்கெழுவிலும் அதற்குரிய மாறியுள்ள உறுப்புகள் மட்டுமே பங்களிக்கின்றன.",
        "math": [
          "g_x=6x+5",
          "g_y=2y"
        ]
      },
      {
        "m": 1,
        "en": "At the given point",
        "ta": "கொடுத்த புள்ளியில்",
        "math": [
          "g_x(1,-2)=11",
          "g_y(1,-2)=-4"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q1-iii": {
    "diagram": null,
    "planEn": "At the given point the product «xy» equals «\\pi/2». Its sine is one and its cosine is zero. In the z derivative the sine term is constant.",
    "planTa": "கொடுத்த புள்ளியில் «xy» பெருக்கல் «\\pi/2». அதன் சைன் 1, கொசைன் பூச்சியம். z-ஐப் பொறுத்த வகைக்கெழுவில் சைன் உறுப்பு மாறிலி.",
    "checkEn": "At «xy=\\frac\\pi2», sine is one and cosine zero; the slopes are 2, 0 and 4.",
    "checkTa": "«xy=\\frac\\pi2»-இல் சைன் ஒன்று, கொசைன் பூச்சியம்; சாய்வுகள் 2, 0, 4.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the product and chain rules, holding the other coordinates fixed.",
        "ta": "மற்ற ஆயத்தொலைவுகளை மாறிலிகளாகக் கொண்டு பெருக்கல் விதியையும் சங்கிலி விதியையும் பயன்படுத்துக.",
        "math": [
          "h_x=\\sin(xy)+xy\\cos(xy)+z^2",
          "h_y=x^2\\cos(xy)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "h_z=2zx"
        ]
      },
      {
        "m": 1,
        "en": "The three partial derivatives at the given point are",
        "ta": "கொடுத்த புள்ளியில் மூன்று பகுதி வகைக்கெழுக்கள்",
        "math": [
          "(h_x,h_y,h_z)=(2,0,4)"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q1-iv": {
    "diagram": null,
    "planEn": "The logarithm is defined away from the origin. Each derivative has a product-rule term from the exponential and one from the logarithm. At the given point the argument is two and the exponential equals e squared.",
    "planTa": "ஆதியைத் தவிர மடக்கை வரையறுக்கப்படுகிறது. ஒவ்வொரு வகைக்கெழுவிலும் அடுக்குக்குறிச் சார்பிலிருந்தும் மடக்கையிலிருந்தும் பெருக்கல் விதியால் தலா ஓர் உறுப்பு வருகிறது. கொடுத்த புள்ளியில் மடக்கையின் உள்ளீடு 2; அடுக்குக்குறிக் காரணி e-இன் வர்க்கம்.",
    "checkEn": "The log argument is 2 and exponential «e^2» at the point; the log slopes are negative one and one.",
    "checkTa": "அப்புள்ளியில் மடக்கை உள்ளீடு 2, அடுக்குச் சார்பு «e^2»; மடக்கைச் சாய்வுகள் எதிர்ம ஒன்று, ஒன்று.",
    "steps": [
      {
        "m": 1,
        "en": "Write the logarithm argument and exponential factor separately.",
        "ta": "மடக்கையின் உள்ளீட்டையும் அடுக்குக்குறிக் காரணியையும் தனித்தனியாகக் குறிக்கவும்.",
        "math": [
          "S=x^2+y^2",
          "E=e^{x+3y}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "G_x=E(\\ln S+2x/S)",
          "G_y=E(3\\ln S+2y/S)"
        ]
      },
      {
        "m": 1,
        "en": "At the given point",
        "ta": "கொடுத்த புள்ளியில்",
        "math": [
          "G_x=e^2(\\ln2-1)",
          "G_y=e^2(3\\ln2+1)"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q2-i": {
    "diagram": null,
    "planEn": "When differentiating the first result in y, the denominator derivative is one. When differentiating the second in x, differentiate both the numerator and the denominator factor. Each route gives the same two terms.",
    "planTa": "முதலாவது முடிவை y-ஐப் பொறுத்து வகையிடும்போது பகுதியின் வகைக்கெழு 1. இரண்டாவது முடிவை x-ஐப் பொறுத்து வகையிடும்போது தொகுதியையும் பகுதியின் காரணியையும் வகையிடுக. இரண்டு முறைகளிலும் ஒரே இரு உறுப்புகள் கிடைக்கும்.",
    "checkEn": "At «(0,1)» both orders of mixed differentiation give «-3».",
    "checkTa": "«(0,1)»-இல் இரு கலப்பு வகையிடும் வரிசைகளும் «-3» தருகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Use the reciprocal of the denominator and apply the product rule.",
        "ta": "பகுதியின் தலைகீழியை எழுதி பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "D=y+\\sin x\\ne0",
          "f_x=\\dfrac3D-\\dfrac{3x\\cos x}{D^2}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "f_y=-\\dfrac{3x}{D^2}"
        ]
      },
      {
        "m": 1,
        "en": "The first partial derivatives and the common mixed derivative are",
        "ta": "முதல் பகுதி வகைக்கெழுக்களும் பொதுவான கலப்புப் பகுதி வகைக்கெழுவும்",
        "math": [
          "\\begin{aligned}f_{xy}=f_{yx}&=-\\frac3{D^2}\\\\&+\\frac{6x\\cos x}{D^3}\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q2-ii": {
    "diagram": null,
    "planEn": "For «f_{xy}» the quotient rule gives numerator «S-2y^2». For «f_{yx}» it gives «-S+2x^2». Both simplify to «x^2-y^2». The original function still requires «y\\ne0».",
    "planTa": "«f_{xy}»-க்கு வகுத்தல் விதியிலிருந்து «S-2y^2» என்ற தொகுதி கிடைக்கும். «f_{yx}»-க்கு «-S+2x^2» கிடைக்கும். இரண்டும் «x^2-y^2» ஆகச் சுருங்கும். மூலச் சார்பிற்கு «y\\ne0» என்ற நிபந்தனை தொடர்கிறது.",
    "checkEn": "At «(1,1)» the mixed numerator vanishes; at «(0,1)» the mixed derivative is «-1».",
    "checkTa": "«(1,1)»-இல் கலப்புத் தொகுதி பூச்சியம்; «(0,1)»-இல் கலப்பு வகைக்கெழு «-1».",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate with other variables fixed.",
        "ta": "மற்ற மாறிகளை மாறிலியாகக் கொண்டு வகையிடுக.",
        "math": [
          "S=x^2+y^2",
          "f_x=\\dfrac yS"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "f_y=-\\dfrac xS"
        ]
      },
      {
        "m": 1,
        "en": "The first partial derivatives and the common mixed derivative are",
        "ta": "முதல் பகுதி வகைக்கெழுக்களும் பொதுவான கலப்புப் பகுதி வகைக்கெழுவும்",
        "math": [
          "f_{xy}=f_{yx}=\\dfrac{x^2-y^2}{S^2}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q2-iii": {
    "diagram": null,
    "planEn": "From «f_y», differentiating «3x» gives «3\\sin u», and differentiating the sine gives the cosine term. From «f_x», differentiating «3y-2x» gives the same first term, while «u_y=-3x» gives the matching second term.",
    "planTa": "«f_y»-இல் «3x»-ஐ வகையிட்டால் «3\\sin u» கிடைக்கும்; சைனை வகையிட்டால் கொசைன் உறுப்பு கிடைக்கும். «f_x»-இல் «3y-2x»-ஐ வகையிட்டால் அதே முதல் உறுப்பு கிடைக்கும். «u_y=-3x» அதே இரண்டாவது உறுப்பைத் தருகிறது.",
    "checkEn": "At «(0,1)» both terms of either mixed derivative vanish.",
    "checkTa": "«(0,1)»-இல் இரு கலப்பு வகைக்கெழுக்களின் உறுப்புகளும் பூச்சியமாகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the inner expression before applying the cosine chain rule.",
        "ta": "கொசைனுக்குச் சங்கிலி விதியைப் பயன்படுத்துவதற்கு முன் உள் கோவையை வகையிடுக.",
        "math": [
          "u=x^2-3xy",
          "f_x=(3y-2x)\\sin u"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "f_y=3x\\sin u"
        ]
      },
      {
        "m": 1,
        "en": "The first partial derivatives and the common mixed derivative are",
        "ta": "முதல் பகுதி வகைக்கெழுக்களும் பொதுவான கலப்புப் பகுதி வகைக்கெழுவும்",
        "math": [
          "\\begin{aligned}f_{xy}=f_{yx}={}&3\\sin u\\\\&+3x(2x-3y)\\cos u\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q3": {
    "diagram": null,
    "planEn": "When differentiating in x, the first fraction is linear in x and the second is proportional to its reciprocal. Their roles swap for y. Only the last term depends on z.",
    "planTa": "x-ஐப் பொறுத்து வகையிடும்போது முதல் பின்னம் x-இல் நேரியல்; இரண்டாவது x-இன் தலைகீழிக்கு நேர்விகிதம். y-ஐப் பொறுத்து வகையிடும்போது அவற்றின் பங்கு மாறுகிறது. கடைசி உறுப்பு மட்டுமே z-ஐச் சார்ந்துள்ளது.",
    "checkEn": "At «(1,1,1)» the simplified fractions give partials 0, 3 and 6.",
    "checkTa": "«(1,1,1)»-இல் எளிய பின்னங்களின் பகுதி வகைக்கெழுக்கள் 0, 3, 6.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate with other variables fixed.",
        "ta": "மற்ற மாறிகளை மாறிலியாகக் கொண்டு வகையிடுக.",
        "math": [
          "U=\\dfrac xy+\\dfrac yx+3z^2y"
        ]
      },
      {
        "m": 2,
        "en": "The partial derivatives are",
        "ta": "பகுதி வகைக்கெழுக்கள்",
        "math": [
          "U_x=\\dfrac1y-\\dfrac y{x^2}",
          "U_y=\\dfrac1x-\\dfrac{x}{y^2}+3z^2",
          "U_z=6zy"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q4": {
    "diagram": null,
    "planEn": "Keeping the other variables constant leaves one cube to differentiate in each numerator. All three fractions have the original logarithm argument as denominator.",
    "planTa": "மற்ற மாறிகளை மாறிலிகளாகக் கொண்டால் ஒவ்வொரு தொகுதியிலும் ஒரு கன உறுப்பு மட்டுமே வகையிடப்படுகிறது. மூன்று பின்னங்களுக்கும் மடக்கையின் மூல உள்ளீடே பகுதி.",
    "checkEn": "At «(1,1,1)» each log partial is one; the sum is 3.",
    "checkTa": "«(1,1,1)»-இல் ஒவ்வொரு மடக்கைப் பகுதி வகைக்கெழுவும் ஒன்று; கூடுதல் 3.",
    "steps": [
      {
        "m": 1,
        "en": "Use the chain rule on the positive logarithm argument.",
        "ta": "மடக்கையின் நேர்ம உள்ளீட்டிற்குச் சங்கிலி விதியைப் பயன்படுத்துக.",
        "math": [
          "S=x^3+y^3+z^3>0",
          "U_x=\\dfrac{3x^2}S"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "U_y=\\dfrac{3y^2}S",
          "U_z=\\dfrac{3z^2}S"
        ]
      },
      {
        "m": 1,
        "en": "Add the three fractions.",
        "ta": "மூன்று பின்னங்களையும் கூட்டுக.",
        "math": [
          "U_x+U_y+U_z=\\dfrac{3(x^2+y^2+z^2)}{S}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q5-i": {
    "diagram": null,
    "planEn": "The exponential is constant in x and differentiates to itself in y. The term with the square of x contributes to the pure x derivative and the mixed derivatives.",
    "planTa": "x-ஐப் பொறுத்து அடுக்குக்குறிச் சார்பு மாறிலி. y-ஐப் பொறுத்து அதன் வகைக்கெழு அதுவே. x-இன் வர்க்கம் கொண்ட உறுப்பு x-ஐப் பொறுத்த இரண்டாம் வகைக்கெழுவிலும் கலப்பு வகைக்கெழுக்களிலும் பங்களிக்கிறது.",
    "checkEn": "At the origin the mixed partial is one and both pure second partials vanish.",
    "checkTa": "ஆதியில் கலப்பு வகைக்கெழு ஒன்று; இரு தனித்த இரண்டாம் வகைக்கெழுக்களும் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Find the two first derivatives before differentiating again.",
        "ta": "மீண்டும் வகையிடுவதற்கு முன் இரு முதல் பகுதி வகைக்கெழுக்களைக் காண்க.",
        "math": [
          "g_x=e^y+6xy",
          "g_y=xe^y+3x^2"
        ]
      },
      {
        "m": 2,
        "en": "The second partial derivatives are",
        "ta": "இரண்டாம் பகுதி வகைக்கெழுக்கள்",
        "math": [
          "g_{xy}=g_{yx}=e^y+6x",
          "g_{xx}=6y",
          "g_{yy}=xe^y"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q5-ii": {
    "diagram": null,
    "planEn": "Differentiating a reciprocal gives a negative sign and a squared denominator. Multiply its numerator by five for an x derivative or by three for a y derivative.",
    "planTa": "தலைகீழியை வகையிட்டால் எதிர்மக் குறியும் பகுதியின் வர்க்கமும் கிடைக்கும். x-ஐப் பொறுத்து வகையிடும்போது தொகுதியை 5-ஆலும் y-ஐப் பொறுத்து வகையிடும்போது 3-ஆலும் பெருக்கவும்.",
    "checkEn": "The second derivative numerators are the products of linear coefficients: 25, 15 and 9, with a common negative factor.",
    "checkTa": "இரண்டாம் வகைக்கெழுக்களின் தொகுதிகள் நேரியல் கெழுக்களின் பெருக்கல்கள் 25, 15, 9; பொதுவான எதிர்மக் காரணி உண்டு.",
    "steps": [
      {
        "m": 1,
        "en": "Set the positive logarithm argument to S and differentiate.",
        "ta": "மடக்கையின் நேர்ம உள்ளீட்டை S எனக் கொண்டு வகையிடுக.",
        "math": [
          "S=5x+3y>0",
          "g_x=\\dfrac5S"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "g_y=\\dfrac3S"
        ]
      },
      {
        "m": 1,
        "en": "The second partial derivatives are",
        "ta": "இரண்டாம் பகுதி வகைக்கெழுக்கள்",
        "math": [
          "g_{xy}=g_{yx}=-\\dfrac{15}{S^2}",
          "g_{xx}=-\\dfrac{25}{S^2}",
          "g_{yy}=-\\dfrac9{S^2}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q5-iii": {
    "diagram": null,
    "planEn": "Only the product term contributes to the mixed derivatives. The y derivative has no y term, so the pure y second derivative is zero. The cosine argument contributes a factor of five at each x differentiation.",
    "planTa": "பெருக்கல் உறுப்பு மட்டுமே கலப்புப் பகுதி வகைக்கெழுக்களில் பங்களிக்கிறது. y-ஐப் பொறுத்த முதல் வகைக்கெழுவில் y இல்லாததால் அதைப் பொறுத்த இரண்டாம் வகைக்கெழு பூச்சியம். x-ஐப் பொறுத்த ஒவ்வொரு வகையிடலிலும் கொசைனின் உள்ளீடு 5 என்ற காரணியைத் தருகிறது.",
    "checkEn": "At zero x, the pure x second derivative is «-23»; the mixed partial is always 3.",
    "checkTa": "x பூச்சியத்தில் இரண்டாம் x வகைக்கெழு «-23»; கலப்பு வகைக்கெழு எப்போதும் 3.",
    "steps": [
      {
        "m": 1,
        "en": "Find the first derivatives term by term.",
        "ta": "முதல் பகுதி வகைக்கெழுக்களை உறுப்பு வாரியாகக் காண்க.",
        "math": [
          "g_x=2x+3y-5\\sin(5x)",
          "g_y=3x-7"
        ]
      },
      {
        "m": 2,
        "en": "The second partial derivatives are",
        "ta": "இரண்டாம் பகுதி வகைக்கெழுக்கள்",
        "math": [
          "g_{xy}=g_{yx}=3",
          "g_{yy}=0",
          "g_{xx}=2-25\\cos(5x)"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q6": {
    "diagram": null,
    "planEn": "The pure second derivatives in y and z have the same form, with the corresponding coordinate squared. When added, their positive terms factor into three times S times S to the minus five halves, cancelling the three negative terms.",
    "planTa": "y மற்றும் z-ஐப் பொறுத்த இரண்டாம் பகுதி வகைக்கெழுக்களும் இதே வடிவம் உடையவை; தொடர்புடைய ஆயத்தொலைவின் வர்க்கம் வரும். கூட்டியபின் நேர்ம உறுப்புகள் S-இன் பெருக்கலாகச் சுருங்கி மூன்று எதிர்ம உறுப்புகளையும் நீக்குகின்றன.",
    "checkEn": "At «(1,0,0)», pure second derivatives 2, negative one and negative one sum to zero.",
    "checkTa": "«(1,0,0)»-இல் இரண்டாம் வகைக்கெழுக்கள் 2, எதிர்ம ஒன்று, எதிர்ம ஒன்று; கூடுதல் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Let S be the sum of the three squares. Use the chain and product rules.",
        "ta": "மூன்று வர்க்கங்களின் கூடுதலை S என்க. சங்கிலி விதியையும் பெருக்கல் விதியையும் பயன்படுத்துக.",
        "math": [
          "w=S^{-1/2}",
          "S=x^2+y^2+z^2>0"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "w_x=-xS^{-3/2}",
          "w_{xx}=-S^{-3/2}+3x^2S^{-5/2}"
        ]
      },
      {
        "m": 1,
        "en": "The sum vanishes away from the origin.",
        "ta": "ஆதியைத் தவிர இக்கூடுதல் பூச்சியம்.",
        "math": [
          "\\begin{aligned}w_{xx}+w_{yy}+w_{zz}={}&-3S^{-3/2}\\\\&+3S^{-3/2}=0\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q7": {
    "diagram": null,
    "planEn": "A second x differentiation adds another cosine term from the linear factor. A second y differentiation produces the same terms with opposite signs because the derivatives of sine and cosine have opposite signs.",
    "planTa": "x-ஐப் பொறுத்த இரண்டாம் வகையிடலில் நேரிய காரணியிலிருந்து மேலும் ஒரு கொசைன் உறுப்பு கிடைக்கிறது. y-ஐப் பொறுத்து மீண்டும் வகையிடும்போது சைன், கொசைன் வகைக்கெழுக்களால் அதே உறுப்புகள் எதிர்க் குறிகளுடன் கிடைக்கின்றன.",
    "checkEn": "At the origin the pure second derivatives are 2 and «-2»; they cancel.",
    "checkTa": "ஆதியில் இரண்டாம் வகைக்கெழுக்கள் 2, «-2»; அவை நீங்குகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Use the product rule first in x and then separately in y.",
        "ta": "முதலில் x-ஐப் பொறுத்தும் பின்னர் தனியாக y-ஐப் பொறுத்தும் பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "V_x=e^x((x+1)\\cos y-y\\sin y)",
          "V_y=-e^x((x+1)\\sin y+y\\cos y)"
        ]
      },
      {
        "m": 2,
        "en": "The second derivatives cancel.",
        "ta": "இரண்டாம் வகைக்கெழுக்கள் ஒன்றையொன்று நீக்குகின்றன.",
        "math": [
          "V_{xx}=e^x((x+2)\\cos y-y\\sin y)",
          "V_{yy}=-V_{xx}",
          "V_{xx}+V_{yy}=0"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q8": {
    "diagram": null,
    "planEn": "In each order, the product rule gives the derivative of the leading factor times the bracket, plus a term from differentiating the cosine. The latter term is minus the product of both variables times the sine.",
    "planTa": "இரு வரிசைகளிலும் பெருக்கல் விதியால் முதல் காரணியின் வகைக்கெழுவும் அடைப்புக்குறியும் பெருக்கப்படுகின்றன. கொசைனை வகையிடுவதால் மற்றோர் உறுப்பு கிடைக்கிறது. அது இரு மாறிகள் மற்றும் சைனின் எதிர்மப் பெருக்கல்.",
    "checkEn": "At the origin both mixed derivatives are 2; reversing the order gives the same terms.",
    "checkTa": "ஆதியில் இரு கலப்பு வகைக்கெழுக்களும் 2; வரிசையை மாற்றினாலும் அதே உறுப்புகள்.",
    "steps": [
      {
        "m": 1,
        "en": "Put u equal to the product of the two variables and apply the chain rule.",
        "ta": "இரு மாறிகளின் பெருக்கலை u எனக் கொண்டு சங்கிலி விதியைப் பயன்படுத்துக.",
        "math": [
          "u=xy",
          "w_x=y(1+\\cos u)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "w_y=x(1+\\cos u)"
        ]
      },
      {
        "m": 1,
        "en": "The two orders give the same derivative.",
        "ta": "இரு வரிசைகளும் ஒரே வகைக்கெழுவைத் தருகின்றன.",
        "math": [
          "w_{xy}=w_{yx}=1+\\cos u-u\\sin u"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q9": {
    "diagram": null,
    "planEn": "For the second differentiation in the other variable, the square term is constant. The remaining product has x as a constant factor in either order.",
    "planTa": "மற்ற மாறியைப் பொறுத்த இரண்டாம் வகையிடலில் வர்க்க உறுப்பு மாறிலி. இரு வரிசைகளிலும் எஞ்சிய பெருக்கலில் x மாறிலிக் காரணி.",
    "checkEn": "Only the three-variable product survives both derivatives, leaving three times x.",
    "checkTa": "இரு வகையிடல்களிலும் மும்மாறிப் பெருக்கல் மட்டும் எஞ்சும்; x-இன் மும்மடங்கு கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate first in each of the two variables.",
        "ta": "இரு மாறிகளிலும் தனித்தனியாக முதல் பகுதி வகைக்கெழுவைக் காண்க.",
        "math": [
          "v_y=3y^2+3xz",
          "v_z=3z^2+3xy"
        ]
      },
      {
        "m": 1,
        "en": "The mixed derivatives agree.",
        "ta": "கலப்புப் பகுதி வகைக்கெழுக்கள் சமம்.",
        "math": [
          "v_{yz}=v_{zy}=3x"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q10-i": {
    "diagram": null,
    "planEn": "The cost has no terms involving products or squares of output, so the corresponding revenue terms carry into profit unchanged. The fixed cost is subtracted once.",
    "planTa": "செலவுச் சார்பில் உற்பத்தி எண்ணிக்கைகளின் பெருக்கல் அல்லது வர்க்க உறுப்புகள் இல்லை. எனவே அவற்றிற்குரிய வரவு உறுப்புகள் இலாபத்தில் அப்படியே வரும். நிலையான செலவு ஒருமுறை கழிக்கப்படுகிறது.",
    "checkEn": "At zero output profit is a loss of 2000 rupees, matching the constant term.",
    "checkTa": "பூச்சிய உற்பத்தியில் இலாபம் 2000 ரூபாய் இழப்பு; மாறிலி உறுப்புடன் பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Subtract total cost from revenue and collect like terms.",
        "ta": "வரவிலிருந்து மொத்தச் செலவைக் கழித்து ஒத்த உறுப்புகளைச் சேர்க்கவும்.",
        "math": [
          "P=R-C",
          "80x-8x=72x",
          "90y-6y=84y"
        ]
      },
      {
        "m": 1,
        "en": "Weekly profit in rupees",
        "ta": "வார இலாபம் ரூபாயில்",
        "math": [
          "\\begin{aligned}P(x,y)={}&72x+84y+0.04xy\\\\&-0.05x^2-0.05y^2\\\\&-2000\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.4-q10-ii": {
    "diagram": null,
    "planEn": "The partial rates predict the change in weekly profit per extra calculator, holding the other output fixed. These are local approximations. In this quadratic model the exact one-unit changes are 23.95 rupees and minus 48.05 rupees.",
    "planTa": "மற்ற வகையின் உற்பத்தி மாறாதபோது ஒரு கூடுதல் கணிப்பானுக்கு வார இலாபம் எவ்வளவு மாறும் என்பதைப் பகுதி வீதங்கள் மதிப்பிடுகின்றன. இவை உள்ளூர்த் தோராயங்கள். இந்த இருபடி மாதிரியில் ஓர் அலகிற்கான துல்லிய மாற்றங்கள் முறையே 23.95 ரூபாயும் «-48.05» ரூபாயும்.",
    "checkEn": "The exact one-unit changes are 23.95 rupees and a loss of 48.05 rupees, close to the marginal estimates.",
    "checkTa": "ஓர் அலகின் உண்மை மாற்றங்கள் 23.95 ரூபாய் மற்றும் 48.05 ரூபாய் இழப்பு; ஓரநிலை மதிப்பீடுகளுக்கு அருகில் உள்ளன.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the profit function with respect to each output separately.",
        "ta": "ஒவ்வொரு உற்பத்தி எண்ணிக்கையையும் பொறுத்து இலாபச் சார்பைத் தனித்தனியாக வகையிடுக.",
        "math": [
          "P_x=72+0.04y-0.1x",
          "P_y=84+0.04x-0.1y"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate or differentiate the partials.",
        "ta": "பகுதி வகைக்கெழுக்களை மதிப்பிடுக அல்லது வகையிடுக.",
        "math": [
          "P_x(1200,1800)=24",
          "P_y(1200,1800)=-48"
        ]
      },
      {
        "m": 1,
        "en": "Holding output of the other type fixed, one more type A raises predicted weekly profit by about ₹24. One more type B reduces it by about ₹48.",
        "ta": "மற்ற வகையின் உற்பத்தி மாறாதபோது, A வகையில் ஒன்று கூடினால் கணித்த வார இலாபம் ஏறத்தாழ ₹24 உயரும். B வகையில் ஒன்று கூடினால் ஏறத்தாழ ₹48 குறையும்.",
        "math": []
      }
    ]
  },
  "g12-ch8-ex8.5-q1": {
    "diagram": null,
    "planEn": "The linear approximation starts at the value six. An increment «x-1» contributes six times that increment, and «y+1» contributes minus seven times its increment. The plane matches both partial slopes at the given point.",
    "planTa": "நேரியல் தோராயம் 6 என்ற சார்பு மதிப்பிலிருந்து தொடங்குகிறது. «x-1» என்ற மாற்றம் அதன் ஆறு மடங்கையும் «y+1» என்ற மாற்றம் அதன் «-7» மடங்கையும் தருகிறது. கொடுத்த புள்ளியில் தளம் இரு பகுதி சாய்வுகளையும் பொருத்துகிறது.",
    "checkEn": "At «(1,-1)» the line has value 6 and slopes 6 and «-7».",
    "checkTa": "«(1,-1)»-இல் கோட்டின் மதிப்பு 6; சாய்வுகள் 6, «-7».",
    "steps": [
      {
        "m": 1,
        "en": "Find the two slopes and the function value at the given point.",
        "ta": "கொடுத்த புள்ளியில் இரு சாய்வுகளையும் சார்பு மதிப்பையும் காண்க.",
        "math": [
          "w_x=3x^2-3y",
          "w_y=-3x+4y"
        ]
      },
      {
        "m": 1,
        "en": "Combine the first-order changes.",
        "ta": "முதல் வரிசை மாற்றங்களைக் கூட்டுக.",
        "math": [
          "w(1,-1)=6",
          "(w_x,w_y)(1,-1)=(6,-7)"
        ]
      },
      {
        "m": 1,
        "en": "The linear approximation is",
        "ta": "நேரியல் தோராயம்",
        "math": [
          "L=6+6(x-1)-7(y+1)",
          "L=6x-7y-7"
        ]
      }
    ]
  },
  "g12-ch8-ex8.5-q2": {
    "diagram": null,
    "planEn": "The input increments from «(2,-1)» are «x-2» and «y+1». Multiply each by its partial slope and add the two corrections to the starting height. The odd third power of minus one gives the negative term in the second slope.",
    "planTa": "«(2,-1)»-இலிருந்து உள்ளீட்டு மாற்றங்கள் «x-2», «y+1». ஒவ்வொன்றையும் அதற்குரிய பகுதிச் சாய்வால் பெருக்கி, இரு மாற்றங்களையும் தொடக்க உயரத்துடன் கூட்டுக. «-1»-இன் கனத்தால் இரண்டாம் சாய்வில் எதிர்ம உறுப்பு கிடைக்கிறது.",
    "checkEn": "At «(2,-1)», «-x-20y-16» gives 2 and slopes «-1», «-20».",
    "checkTa": "«(2,-1)»-இல் «-x-20y-16» மதிப்பு 2; சாய்வுகள் «-1», «-20».",
    "steps": [
      {
        "m": 1,
        "en": "Hold one variable fixed at a time, then evaluate at the given point.",
        "ta": "ஒரு நேரத்தில் ஒரு மாறியை மாறிலியாகக் கொண்டு வகையிட்டு, பிறகு கொடுத்த புள்ளியில் மதிப்பிடுக.",
        "math": [
          "z_x=2xy+3y^4",
          "z_y=x^2+12xy^3"
        ]
      },
      {
        "m": 1,
        "en": "Combine the first-order changes.",
        "ta": "முதல் வரிசை மாற்றங்களைக் கூட்டுக.",
        "math": [
          "z(2,-1)=2",
          "(z_x,z_y)(2,-1)=(-1,-20)"
        ]
      },
      {
        "m": 1,
        "en": "The linear approximation is",
        "ta": "நேரியல் தோராயம்",
        "math": [
          "L=2-(x-2)-20(y+1)",
          "L=-x-20y-16"
        ]
      }
    ]
  },
  "g12-ch8-ex8.5-q3": {
    "diagram": null,
    "planEn": "«dx» and «dy» are the input increments. The terms «v_x\\,dx» and «v_y\\,dy» are the corresponding first-order changes. Their sum is the total differential.",
    "planTa": "«dx», «dy» என்பன உள்ளீட்டு மாற்றங்கள். «v_x\\,dx», «v_y\\,dy» ஆகியவை அவற்றுக்குரிய முதற்படி மாற்றங்கள். அவற்றின் கூடுதலே மொத்த வகையீடு.",
    "checkEn": "Set «dy=0» to check the x differential and «dx=0» to check the y differential.",
    "checkTa": "«dy=0» எனக் கொண்டு x வகையீட்டையும் «dx=0» எனக் கொண்டு y வகையீட்டையும் சரிபார்க்கவும்.",
    "steps": [
      {
        "m": 1,
        "en": "Find each partial derivative, then multiply it by its corresponding differential.",
        "ta": "ஒவ்வொரு பகுதி வகைக்கெழுவையும் கண்டு அதற்குரிய வகையீட்டால் பெருக்குக.",
        "math": [
          "v_x=2x-y",
          "v_y=-x+\\dfrac y2"
        ]
      },
      {
        "m": 1,
        "en": "The total differential is",
        "ta": "மொத்த வகையீடு",
        "math": [
          "\\begin{aligned}dv={}&(2x-y)\\,dx\\\\&+\\left(-x+\\frac y2\\right)dy\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.5-q4": {
    "diagram": null,
    "planEn": "For example, in the x derivative, «yz» is constant. The other products give y and z because those variables are held fixed. Repeat with y and z, and multiply by their input increments.",
    "planTa": "எடுத்துக்காட்டாக x-ஐப் பொறுத்த வகைக்கெழுவில் «yz» மாறிலி. y, z மாறிலிகளாக இருப்பதால் மற்ற பெருக்கல்களின் வகைக்கெழுக்கள் y, z. இதே முறையை y, z-க்கும் செய்து உரிய உள்ளீட்டு மாற்றங்களால் பெருக்குக.",
    "checkEn": "Expand the three products after input changes. The differential is precisely the first-order part.",
    "checkTa": "உள்ளீட்டு மாற்றங்களுக்குப் பிறகு மூன்று பெருக்கல்களை விரிக்கவும். வகையீடு முதல் வரிசைப் பகுதியாகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Each derivative receives one term from each of the two products involving its variable.",
        "ta": "ஒவ்வொரு மாறியும் இடம்பெறும் இரண்டு பெருக்கல்களிலிருந்து அதன் வகைக்கெழுவிற்கு தலா ஓர் உறுப்பு கிடைக்கும்.",
        "math": [
          "V_x=y+z",
          "V_y=x+z",
          "V_z=x+y"
        ]
      },
      {
        "m": 1,
        "en": "The total differential is",
        "ta": "மொத்த வகையீடு",
        "math": [
          "\\begin{aligned}dV={}&(y+z)\\,dx+(x+z)\\,dy\\\\&+(x+y)\\,dz\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.6-q1": {
    "diagram": null,
    "planEn": "Both inputs vary with time, so both contributions are included. At zero the inputs are one and zero, respectively. The first partial derivative then vanishes and the second equals one.",
    "planTa": "இரு உள்ளீடுகளும் காலத்துடன் மாறுவதால் இரண்டின் பங்களிப்பும் சேரும். பூச்சியத்தில் அவற்றின் மதிப்புகள் முறையே 1, 0. அப்போது முதல் பகுதி வகைக்கெழு பூச்சியம்; இரண்டாவது 1.",
    "checkEn": "Direct substitution gives «u=e^{2t}\\sin t+3e^t\\sin^4t». Its derivative at zero is one.",
    "checkTa": "நேரடிப் பிரதியீட்டால் «u=e^{2t}\\sin t+3e^t\\sin^4t». பூச்சியத்தில் வகைக்கெழு ஒன்று.",
    "steps": [
      {
        "m": 1,
        "en": "Multiply each partial derivative by the rate of its input.",
        "ta": "ஒவ்வொரு பகுதி வகைக்கெழுவையும் அதற்குரிய உள்ளீட்டின் மாறுபாட்டு வீதத்தால் பெருக்குக.",
        "math": [
          "u_x=2xy+3y^4",
          "u_y=x^2+12xy^3"
        ]
      },
      {
        "m": 1,
        "en": "Apply the chain or product rule.",
        "ta": "சங்கிலி அல்லது பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "u^{\\prime}=u_x e^t+u_y\\cos t"
        ]
      },
      {
        "m": 1,
        "en": "The time derivative and its value at zero are",
        "ta": "காலத்தைப் பொறுத்த வகைக்கெழுவும் பூச்சியத்தில் அதன் மதிப்பும்",
        "math": [
          "\\begin{aligned}u^{\\prime}(t)={}&2e^{2t}\\sin t+e^{2t}\\cos t\\\\&+3e^t\\sin^4t\\\\&+12e^t\\sin^3t\\cos t\\end{aligned}",
          "u^{\\prime}(0)=1"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.6-q2": {
    "diagram": null,
    "planEn": "The sine contributes its cosine derivative. The squared cosine contributes minus twice the product of sine and cosine. The cubed last factor contributes three times its square times the derivative of its inner exponential.",
    "planTa": "சைனின் வகைக்கெழு கொசைன். கொசைனின் வர்க்கத்தை வகையிட்டால் சைன், கொசைன் பெருக்கலின் «-2» மடங்கு. கடைசிக் காரணியின் கனத்தை வகையிட்டால் அதன் வர்க்கத்தின் மூன்று மடங்கை உள் அடுக்குக்குறிச் சார்பின் வகைக்கெழுவால் பெருக்க வேண்டும்.",
    "checkEn": "At zero only the sine derivative contributes; cosine is one and the last factor is two cubed, giving eight.",
    "checkTa": "பூச்சியத்தில் சைன் வகைக்கெழு மட்டும் பங்களிக்கிறது; கொசைன் ஒன்று, கடைசிக் காரணி இரண்டின் கனம்; எட்டு.",
    "steps": [
      {
        "m": 1,
        "en": "Substitute the three inputs and use the product rule on all three factors.",
        "ta": "மூன்று உள்ளீடுகளையும் பிரதியிட்டு மூன்று காரணிகளுக்கும் பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "S=\\sin t",
          "C=\\cos t"
        ]
      },
      {
        "m": 1,
        "en": "Apply the chain or product rule.",
        "ta": "சங்கிலி அல்லது பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "Z=1+e^{2t}",
          "u=SC^2Z^3"
        ]
      },
      {
        "m": 1,
        "en": "The time derivative is",
        "ta": "காலத்தைப் பொறுத்த வகைக்கெழு",
        "math": [
          "\\begin{aligned}u^{\\prime}={}&(C^3-2S^2C)Z^3\\\\&+6SC^2 Z^2e^{2t}\\end{aligned}"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "37",
      "marks": 3
    }
  },
  "g12-ch8-ex8.6-q3": {
    "diagram": null,
    "planEn": "Sine squared plus cosine squared is always one. The remaining exponential has inner derivative two, which doubles the leading factor when differentiating.",
    "planTa": "சைன் வர்க்கமும் கொசைன் வர்க்கமும் சேர்ந்தால் எப்போதும் 1. எஞ்சிய அடுக்குக்குறிச் சார்பின் உள் வகைக்கெழு 2 என்பதால் அதை வகையிடும்போது தலைமைக் காரணி இரட்டிப்பாகிறது.",
    "checkEn": "At zero the function is two and derivative four. Differentiating all three squares gives the same result.",
    "checkTa": "பூச்சியத்தில் சார்பு இரண்டு, வகைக்கெழு நான்கு. மூன்று வர்க்கங்களையும் வகையிட்டாலும் இதே முடிவு.",
    "steps": [
      {
        "m": 1,
        "en": "Substitute first, then simplify the sum of the last two squares.",
        "ta": "முதலில் பிரதியிட்டு கடைசி இரு வர்க்கங்களின் கூடுதலைச் சுருக்குக.",
        "math": [
          "w=e^{2t}(1+\\sin^2t+\\cos^2t)",
          "w=2e^{2t}"
        ]
      },
      {
        "m": 1,
        "en": "The rate is",
        "ta": "மாறுபாட்டு வீதம்",
        "math": [
          "w^{\\prime}=4e^{2t}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.6-q4": {
    "diagram": null,
    "planEn": "One product-rule contribution differentiates the exponential, yielding minus the original sine factor after cancelling two. The other differentiates sine, yielding the cosine factor.",
    "planTa": "பெருக்கல் விதியின் முதல் உறுப்பு அடுக்குக்குறிச் சார்பை வகையிடுகிறது. இரண்டை நீக்கியபின் சைன் உறுப்பு எதிர்க் குறியுடன் கிடைக்கும். மற்ற உறுப்பு சைனை வகையிடுவதால் கொசைன் கிடைக்கும்.",
    "checkEn": "At zero the sine vanishes and cosine is one, so the derivative is one.",
    "checkTa": "பூச்சியத்தில் சைன் பூச்சியம், கொசைன் ஒன்று; வகைக்கெழு ஒன்று.",
    "steps": [
      {
        "m": 1,
        "en": "Substitute and use the double-angle identity.",
        "ta": "பிரதியிட்டு இரட்டைக் கோண முற்றொருமையைப் பயன்படுத்துக.",
        "math": [
          "U=e^{-2t}\\cos t\\sin t",
          "U=\\tfrac12e^{-2t}\\sin(2t)"
        ]
      },
      {
        "m": 1,
        "en": "The rate is",
        "ta": "மாறுபாட்டு வீதம்",
        "math": [
          "U^{\\prime}=e^{-2t}(\\cos(2t)-\\sin(2t))"
        ]
      }
    ]
  },
  "g12-ch8-ex8.6-q5": {
    "diagram": null,
    "planEn": "At zero the inputs are both one. The exponential input has rate one and the cosine input has rate zero. Only the x partial derivative contributes.",
    "planTa": "பூச்சியத்தில் இரு உள்ளீடுகளும் 1. அடுக்குக்குறி உள்ளீட்டின் மாறுபாட்டு வீதம் 1; கொசைன் உள்ளீட்டின் வீதம் பூச்சியம். x-ஐப் பொறுத்த பகுதி வகைக்கெழு மட்டுமே பங்களிக்கிறது.",
    "checkEn": "At zero the cosine input rate vanishes. The exponential rate times the x partial gives 15.",
    "checkTa": "பூச்சியத்தில் கொசைன் வீதம் பூச்சியம். அடுக்குச் சார்பு வீதத்தால் x பகுதி வகைக்கெழுவைப் பெருக்கினால் 15.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the chain rule to the two inputs.",
        "ta": "இரு உள்ளீடுகளுக்கும் சங்கிலி விதியைப் பயன்படுத்துக.",
        "math": [
          "w_x=18x^2-3y",
          "w_y=-3x+4y"
        ]
      },
      {
        "m": 1,
        "en": "Apply the chain or product rule.",
        "ta": "சங்கிலி அல்லது பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "w^{\\prime}=w_x e^s-w_y\\sin s"
        ]
      },
      {
        "m": 1,
        "en": "The derivative and its value at zero are",
        "ta": "வகைக்கெழுவும் பூச்சியத்தில் அதன் மதிப்பும்",
        "math": [
          "\\begin{aligned}w^{\\prime}(s)={}&18e^{3s}-3e^s\\cos s\\\\&+3e^s\\sin s-4\\sin s\\cos s\\end{aligned}",
          "w^{\\prime}(0)=15"
        ]
      }
    ]
  },
  "g12-ch8-ex8.6-q6": {
    "diagram": null,
    "planEn": "With respect to s, the leading «t^2» is constant. With respect to t, the product rule also differentiates that factor. In both partials the inverse tangent contributes «1/(1+A^2)». At the given point A equals e.",
    "planTa": "s-ஐப் பொறுத்து «t^2» மாறிலி. t-ஐப் பொறுத்து பெருக்கல் விதியால் அக்காரணியையும் வகையிட வேண்டும். இரு வகைக்கெழுக்களிலும் நேர்மாறு டேன்ஜென்ட் «1/(1+A^2)» என்ற காரணியைத் தருகிறது. கொடுத்த புள்ளியில் A மதிப்பு e.",
    "checkEn": "Only the t partial differentiates the leading squared factor, adding twice the inverse tangent of e at one.",
    "checkTa": "t பகுதி வகைக்கெழு மட்டும் முன்னிலை வர்க்கக் காரணியை வகையிடுகிறது; ஒன்றில் e-இன் தலைகீழ் டேன்ஜென்டின் இருமடங்கு சேரும்.",
    "steps": [
      {
        "m": 1,
        "en": "Write the composition with an inner expression A.",
        "ta": "உள் கோவையை A எனக் கொண்டு தொகுப்புச் சார்பை எழுதுக.",
        "math": [
          "A=st^2e^t",
          "z=t^2\\tan^{-1} A"
        ]
      },
      {
        "m": 1,
        "en": "Apply the chain or product rule.",
        "ta": "சங்கிலி அல்லது பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "A_s=t^2 e^t",
          "A_t=se^t(2t+t^2)"
        ]
      },
      {
        "m": 1,
        "en": "At the specified point the partial derivatives are",
        "ta": "குறிப்பிட்ட புள்ளியில் பகுதி வகைக்கெழுக்கள்",
        "math": [
          "z_s(1,1)=\\dfrac e{1+e^2}",
          "z_t(1,1)=2\\tan^{-1}e+\\dfrac{3e}{1+e^2}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.6-q7": {
    "diagram": null,
    "planEn": "To find «U_s», multiply the outer derivatives by the two s rates and add. Use the two t rates for «U_t». At the given point both inner coordinates equal one. Both printed keys label the second expression «du/dt». It is the partial derivative «\\partial U/\\partial t», taken with s fixed.",
    "planTa": "«U_s»-ஐக் காண வெளி வகைக்கெழுக்களை அவற்றிற்குரிய s வீதங்களால் பெருக்கிக் கூட்டுக. «U_t»-க்கு t வீதங்களைப் பயன்படுத்துக. கொடுத்த புள்ளியில் இரு உள் ஆயத்தொலைவுகளும் 1. இரு அச்சு விடைக்குறிப்புகளும் இரண்டாம் கோவையை «du/dt» எனக் குறிக்கின்றன. s-ஐ மாறிலியாகக் கொண்டு காணும் பகுதி வகைக்கெழு «\\partial U/\\partial t» ஆகும்.",
    "checkEn": "Direct substitution gives «U=e^{st^2}\\sin(s^2t)». Differentiate in both inputs independently.",
    "checkTa": "நேரடிப் பிரதியீட்டால் «U=e^{st^2}\\sin(s^2t)». இரு உள்ளீடுகளிலும் தனித்தனியே வகையிடுக.",
    "steps": [
      {
        "m": 1,
        "en": "Find the two outer partial derivatives and the four inner rates.",
        "ta": "இரு வெளிப் பகுதி வகைக்கெழுக்களையும் நான்கு உள் மாறுபாட்டு வீதங்களையும் காண்க.",
        "math": [
          "U_x=e^x\\sin y",
          "U_y=e^x\\cos y",
          "x_s=t^2"
        ]
      },
      {
        "m": 1,
        "en": "Apply the chain or product rule.",
        "ta": "சங்கிலி அல்லது பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "y_s=2st",
          "x_t=2st",
          "y_t=s^2"
        ]
      },
      {
        "m": 3,
        "en": "The general rates and evaluated values are",
        "ta": "பொது வீதங்களும் கொடுத்த புள்ளி மதிப்புகளும்",
        "math": [
          "\\begin{aligned}U_s={}&t^2e^{st^2}\\sin(s^2t)\\\\&+2ste^{st^2}\\cos(s^2t)\\end{aligned}",
          "\\begin{aligned}U_t={}&2ste^{st^2}\\sin(s^2t)\\\\&+s^2e^{st^2}\\cos(s^2t)\\end{aligned}",
          "U_s(1,1)=e(\\sin1+2\\cos1)",
          "U_t(1,1)=e(2\\sin1+\\cos1)"
        ]
      }
    ],
    "figureRequired": true,
    "diagramPlacement": {
      "examStep": 1
    }
  },
  "g12-ch8-ex8.6-q8": {
    "diagram": null,
    "planEn": "The mixed product contributes «s^5» and the exponent «2t-3t=-t». When differentiating with respect to s the exponentials are constant. With respect to t, the derivative of the negative exponent cancels the minus sign of the second term.",
    "planTa": "கலப்புப் பெருக்கலிலிருந்து «s^5» மற்றும் «2t-3t=-t» என்ற அடுக்கு கிடைக்கும். s-ஐப் பொறுத்து அடுக்குக்குறிச் சார்புகள் மாறிலிகள். t-ஐப் பொறுத்து எதிர்ம அடுக்கின் வகைக்கெழு இரண்டாம் உறுப்பின் எதிர்க் குறியை நீக்குகிறது.",
    "checkEn": "At «(s,t)=(1,0)» the s partial is «-12» and t partial 6.",
    "checkTa": "«(s,t)=(1,0)»-இல் s பகுதி வகைக்கெழு «-12», t பகுதி வகைக்கெழு 6.",
    "steps": [
      {
        "m": 1,
        "en": "Substitute and combine powers of the exponential.",
        "ta": "பிரதியிட்டு அடுக்குக்குறிச் சார்பின் அடுக்குகளைச் சேர்க்கவும்.",
        "math": [
          "z=s^3e^{3t}-3s^5e^{-t}"
        ]
      },
      {
        "m": 1,
        "en": "The two partial derivatives are",
        "ta": "இரு பகுதி வகைக்கெழுக்கள்",
        "math": [
          "z_s=3s^2e^{3t}-15s^4e^{-t}",
          "z_t=3s^3e^{3t}+3s^5e^{-t}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.6-q9": {
    "diagram": null,
    "planEn": "For the u derivative hold v at its current value. For the v derivative hold u fixed. Only after differentiating substitute one half for u and one for v.",
    "planTa": "u-ஐப் பொறுத்து வகையிடும்போது v-ஐ மாறிலியாகக் கொள்க. v-ஐப் பொறுத்து வகையிடும்போது u-ஐ மாறிலியாகக் கொள்க. வகையிட்ட பிறகு மட்டுமே u-க்கு அரையையும் v-க்கு 1-ஐயும் பிரதியிடுக.",
    "checkEn": "Direct substitution gives «2u^2v+u^2-v^2», with slopes 3 and «-\\frac32» at the point.",
    "checkTa": "பிரதியிட்டால் «2u^2v+u^2-v^2»; கொடுத்த புள்ளியில் சாய்வுகள் 3, «-\\frac32».",
    "steps": [
      {
        "m": 1,
        "en": "Group the terms containing y and substitute the three inputs.",
        "ta": "y உள்ள உறுப்புகளைத் தொகுத்து மூன்று உள்ளீடுகளையும் பிரதியிடுக.",
        "math": [
          "W=y(x+z)+xz",
          "W=2u^2v+u^2-v^2"
        ]
      },
      {
        "m": 1,
        "en": "Apply the chain or product rule.",
        "ta": "சங்கிலி அல்லது பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "W_u=4uv+2u",
          "W_v=2u^2-2v"
        ]
      },
      {
        "m": 3,
        "en": "The partial derivatives and their values at the given point are",
        "ta": "பகுதி வகைக்கெழுக்களும் கொடுத்த புள்ளியில் அவற்றின் மதிப்புகளும்",
        "math": [
          "W_u=2u(1+2v)",
          "W_v=2(u^2-v)",
          "W_u(1/2,1)=3",
          "W_v(1/2,1)=-\\dfrac32"
        ]
      }
    ]
  },
  "g12-ch8-ex8.7-q1-i": {
    "diagram": null,
    "planEn": "The constant term retains degree zero while the other terms have degree three. At the origin the nonzero value would force degree zero, but scaling a point where the cubic part is nonzero changes its value.",
    "planTa": "மாறிலி உறுப்பின் படி பூச்சியம்; மற்ற உறுப்புகளின் படி மூன்று. ஆதியில் பூச்சியமற்ற மதிப்பு இருப்பதால் சமபடித்தானது எனில் படி பூச்சியமாக வேண்டும். ஆனால் முப்படி உறுப்பு பூச்சியமற்ற புள்ளியை அளவுமாற்றினால் மதிப்பு மாறுகிறது.",
    "checkEn": "The nonzero constant forces degree zero at the origin, yet «f(1,0)=13» and «f(2,0)=55» contradict it.",
    "checkTa": "ஆதியின் பூச்சியமற்ற மாறிலி படி பூச்சியம் எனக் காட்டுகிறது; ஆனால் «f(1,0)=13», «f(2,0)=55» முரண்படுகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Scale both coordinates by the same positive factor.",
        "ta": "இரு ஆயத்தொலைவுகளையும் ஒரே நேர்மக் காரணியால் பெருக்குக.",
        "math": [
          "f(\\lambda x,\\lambda y)=\\lambda^3(x^2y+6x^3)+7"
        ]
      },
      {
        "m": 1,
        "en": "The function is not homogeneous.",
        "ta": "சார்பு சமபடித்தானதல்ல.",
        "math": []
      }
    ]
  },
  "g12-ch8-ex8.7-q1-ii": {
    "diagram": null,
    "planEn": "The numerator scales by the fifth power and the denominator by the second power. Their quotient scales by the third power. The positive weighted sum of squares in the denominator excludes only the origin.",
    "planTa": "தொகுதிக்கு ஐந்தாம் அடுக்கும் பகுதிக்கு இரண்டாம் அடுக்கும் பொதுக் காரணிகள். எனவே விகிதம் மூன்றாம் அடுக்கால் மாறுகிறது. பகுதியிலுள்ள நேர்ம எடையுள்ள வர்க்கக் கூடுதல் ஆதியில் மட்டுமே பூச்சியம்.",
    "checkEn": "Doubling inputs scales numerator by 32 and denominator by 4, giving a factor of 8.",
    "checkTa": "உள்ளீடுகளை இரட்டிப்பாக்கினால் தொகுதி 32, பகுதி 4 மடங்கு; ஈவு 8 மடங்கு.",
    "steps": [
      {
        "m": 1,
        "en": "Count the total degree of each numerator term and each denominator term.",
        "ta": "தொகுதி, பகுதியின் ஒவ்வோர் உறுப்பின் மொத்தப் படியையும் எண்ணுக.",
        "math": [
          "N(\\lambda x,\\lambda y)=\\lambda^5N(x,y)",
          "D(\\lambda x,\\lambda y)=\\lambda^2D(x,y)"
        ]
      },
      {
        "m": 1,
        "en": "The function is homogeneous of degree three.",
        "ta": "சார்பு மூன்றாம் படிச் சமபடித்தானது.",
        "math": [
          "h(\\lambda x,\\lambda y)=\\lambda^3h(x,y)"
        ]
      }
    ]
  },
  "g12-ch8-ex8.7-q1-iii": {
    "diagram": null,
    "planEn": "The denominator must satisfy «4x+7y\\ne0». For «\\lambda>0», the two factors cancel, giving degree zero. A negative dilation crosses between the two halves of the domain and reverses the sign; the degree-zero scaling rule is for positive dilations.",
    "planTa": "பகுதி «4x+7y\\ne0» ஆக வேண்டும். «\\lambda>0» எனில் இரு காரணிகளும் நீங்கி படி பூச்சியம் கிடைக்கிறது. எதிர்மக் காரணி சார்பகத்தின் ஒரு பாதியிலிருந்து மற்றதற்கு மாற்றி மதிப்பின் குறியைத் திருப்பும். பூச்சியப் படி விதி நேர்ம அளவுமாற்றத்திற்குப் பொருந்தும்.",
    "checkEn": "Positive doubling cancels between numerator and denominator. Negative dilation changes sign.",
    "checkTa": "மிகை இரட்டிப்பு தொகுதி, பகுதியில் நீங்குகிறது. எதிர்ம அளவுமாற்றம் குறியை மாற்றுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "For positive scaling, the square root and the denominator each acquire one factor of the scale.",
        "ta": "நேர்ம அளவுமாற்றத்தில் வர்க்கமூலத்திலும் பகுதியிலும் தலா ஓர் அளவுக் காரணி கிடைக்கிறது.",
        "math": [
          "\\sqrt{\\lambda^2(3x^2+5y^2+z^2)}",
          "=|\\lambda|\\sqrt{3x^2+5y^2+z^2}"
        ]
      },
      {
        "m": 1,
        "en": "Degree zero for positive dilations.",
        "ta": "நேர்ம அளவுமாற்றத்தில் படி பூச்சியம்.",
        "math": [
          "g(\\lambda x,\\lambda y,\\lambda z)=g(x,y,z)",
          "(\\lambda>0)"
        ]
      }
    ]
  },
  "g12-ch8-ex8.7-q1-iv": {
    "diagram": null,
    "planEn": "At «(1,1,0)» the scaling law gives «\\lambda^2+\\sin1». As positive «\\lambda» tends to zero this has a finite nonzero limit, so a single power would have to be degree zero. The expression still varies with the factor.",
    "planTa": "«(1,1,0)»-இல் அளவுமாற்றம் «\\lambda^2+\\sin1» தருகிறது. நேர்ம «\\lambda» பூச்சியத்தை அணுகும்போது முடிவுறு பூச்சியமற்ற எல்லை கிடைப்பதால் ஒரே அடுக்கு என்றால் அதன் படி பூச்சியமாக வேண்டும். ஆனால் காரணியை மாற்றும்போது கோவை மதிப்பு மாறுகிறது.",
    "checkEn": "Along positive dilations of «(1,1,0)», the quadratic part varies but the nonzero sine part stays fixed.",
    "checkTa": "«(1,1,0)»-இன் மிகை அளவுமாற்றத்தில் இருபடி உறுப்பு மாறும்; பூச்சியமற்ற சைன் உறுப்பு மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "The ratio inside sine has degree zero, while the product outside it has degree two.",
        "ta": "சைனின் உள் விகிதத்தின் படி பூச்சியம்; வெளிப் பெருக்கலின் படி இரண்டு.",
        "math": [
          "A=\\dfrac{y^2-2z^2}{xy}",
          "U(\\lambda x,\\lambda y,\\lambda z)=\\lambda^2xy+\\sin A"
        ]
      },
      {
        "m": 1,
        "en": "The function is not homogeneous.",
        "ta": "சார்பு சமபடித்தானதல்ல.",
        "math": []
      }
    ]
  },
  "g12-ch8-ex8.7-q2": {
    "diagram": null,
    "planEn": "Scaling each variable multiplies every monomial by the cube of the scale. In the weighted derivative sum, each exponent contributes its count to the original term, so each term is reproduced three times.",
    "planTa": "இரு மாறிகளையும் அளவுமாற்றும்போது ஒவ்வொரு தனியுறுப்பிலும் அளவுக் காரணியின் கனம் பொதுவாகிறது. எடையிட்ட வகைக்கெழுக் கூடுதலில் ஒவ்வோர் அடுக்கும் அதன் எண்ணிக்கையை மூல உறுப்புக்குத் தருவதால் ஒவ்வோர் உறுப்பும் மூன்று மடங்காகிறது.",
    "checkEn": "Weight each partial by its variable. Each cubic monomial is reproduced three times, giving «3f».",
    "checkTa": "ஒவ்வொரு பகுதி வகைக்கெழுவையும் அதன் மாறியால் பெருக்குக; முப்படி உறுப்புகள் மும்மடங்காகி «3f» தருகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Every term has total degree three. Differentiate separately in the two variables.",
        "ta": "ஒவ்வோர் உறுப்பின் மொத்தப் படியும் மூன்று. இரு மாறிகளிலும் தனித்தனியாக வகையிடுக.",
        "math": [
          "f_x=3x^2-4xy+3y^2",
          "f_y=-2x^2+6xy+3y^2"
        ]
      },
      {
        "m": 1,
        "en": "Degree three. Euler’s identity is verified.",
        "ta": "படி மூன்று. ஆய்லரின் சமன்பாடு சரிபார்க்கப்பட்டது.",
        "math": [
          "xf_x+yf_y=3f"
        ]
      }
    ]
  },
  "g12-ch8-ex8.7-q3": {
    "diagram": null,
    "planEn": "The logarithm requires a positive ratio. Differentiating in x uses both the product and chain rules. The correction from that derivative cancels the weighted y derivative.",
    "planTa": "மடக்கைக்கு நேர்ம விகிதம் தேவை. x-ஐப் பொறுத்து வகையிடும்போது பெருக்கல் மற்றும் சங்கிலி விதிகள் இரண்டும் பயன்படும். அந்த வகைக்கெழுவில் கிடைக்கும் திருத்த உறுப்பு, y எடையிட்ட வகைக்கெழுவால் நீங்குகிறது.",
    "checkEn": "At «(1,1)» the function is zero; the weighted partials negative one and one cancel.",
    "checkTa": "«(1,1)»-இல் சார்பு பூச்சியம்; எடையிட்ட வகைக்கெழுக்கள் எதிர்ம ஒன்று, ஒன்று நீங்குகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "The ratio is unchanged by scaling while the prefactor scales once.",
        "ta": "அளவுமாற்றத்தில் விகிதம் மாறாது; வெளியிலுள்ள காரணி ஒருமுறை அளவுமாறும்.",
        "math": [
          "y/x>0",
          "g(\\lambda x,\\lambda y)=\\lambda g(x,y)",
          "g_x=\\ln(y/x)-1",
          "g_y=\\dfrac xy"
        ]
      },
      {
        "m": 1,
        "en": "Degree one. Euler’s identity is verified.",
        "ta": "படி ஒன்று. ஆய்லரின் சமன்பாடு சரிபார்க்கப்பட்டது.",
        "math": [
          "xg_x+yg_y=x\\ln(y/x)=g"
        ]
      }
    ]
  },
  "g12-ch8-ex8.7-q4": {
    "diagram": null,
    "planEn": "For positive dilation, subtract the denominator degree from the numerator degree to get three halves. The quotient is differentiable wherever the denominator is positive, so Euler’s theorem applies.",
    "planTa": "நேர்ம அளவுமாற்றத்தில் தொகுதியின் படியிலிருந்து பகுதியின் படியைக் கழித்தால் மூன்று அரைகள், அதாவது «\\frac{3}{2}», கிடைக்கும். பகுதி நேர்மமாக உள்ள இடங்களில் விகிதம் வகையிடத்தக்கது; எனவே ஆய்லரின் தேற்றம் பொருந்தும்.",
    "checkEn": "Positive doubling multiplies numerator by four and denominator by «\\sqrt2». The quotient scales by «2^{3/2}».",
    "checkTa": "மிகை இரட்டிப்பில் தொகுதி நான்கு, பகுதி «\\sqrt2» மடங்கு. ஈவு «2^{3/2}» மடங்கு.",
    "steps": [
      {
        "m": 1,
        "en": "The numerator scales quadratically and the square-root denominator scales with exponent one half.",
        "ta": "தொகுதி இரண்டாம் அடுக்காலும் வர்க்கமூலப் பகுதி அரை அடுக்காலும் அளவுமாறுகிறது.",
        "math": [
          "x+y>0",
          "u(\\lambda x,\\lambda y)=\\lambda^{3/2}u(x,y)"
        ]
      },
      {
        "m": 2,
        "en": "Euler’s identity gives",
        "ta": "ஆய்லரின் சமன்பாட்டின்படி",
        "math": [
          "xu_x+yu_y=\\dfrac32u"
        ]
      }
    ],
    "historical": {
      "session": "March 2024",
      "question": "34",
      "marks": 3
    }
  },
  "g12-ch8-ex8.7-q5": {
    "diagram": null,
    "planEn": "The numerator is quadratic and the denominator linear. For the natural logarithm the derivative of each partial divides the corresponding partial of F by F. This common divisor cancels in the weighted sum.",
    "planTa": "தொகுதி இருபடி; பகுதி நேரியல். இயல் மடக்கையை வகையிடும்போது F-இன் உரிய பகுதி வகைக்கெழுவை F-ஆல் வகுக்க வேண்டும். எடையிட்ட கூடுதலில் இந்தப் பொதுப் பகுதி நீங்குகிறது.",
    "checkEn": "Positive scaling adds «\\ln\\lambda» to the log. Its scale derivative at one is one.",
    "checkTa": "மிகை அளவுமாற்றத்தில் «\\ln\\lambda» சேரும். ஒன்றில் அளவுக்காரணியின் வகைக்கெழு ஒன்று.",
    "steps": [
      {
        "m": 1,
        "en": "Call the positive logarithm argument F. It has degree one.",
        "ta": "மடக்கையின் நேர்ம உள்ளீட்டை F என்க. அதன் படி ஒன்று.",
        "math": [
          "F=\\dfrac{x^2+y^2}{x+y}",
          "x+y>0",
          "xF_x+yF_y=F"
        ]
      },
      {
        "m": 1,
        "en": "The sum is one.",
        "ta": "கூடுதல் 1.",
        "math": [
          "xv_x+yv_y=\\dfrac{xF_x+yF_y}{F}=1"
        ]
      }
    ]
  },
  "g12-ch8-ex8.7-q6": {
    "diagram": null,
    "planEn": "Use the natural logarithm only where the denominator is nonzero and the ratio is positive. The chain rule divides each partial of the homogeneous ratio by that ratio. Euler’s theorem supplies five times the ratio in the numerator.",
    "planTa": "பகுதி பூச்சியமற்றதாகவும் விகிதம் நேர்மமாகவும் இருக்கும்போது இயல் மடக்கை வரையறுக்கப்படும். சங்கிலி விதியில் சமபடித்தான விகிதத்தின் ஒவ்வொரு பகுதி வகைக்கெழுவையும் அந்த விகிதத்தால் வகுக்கவும். ஆய்லரின் தேற்றத்தின்படி தொகுதி அந்த விகிதத்தின் ஐந்து மடங்கு.",
    "checkEn": "Positive scaling adds «5\\ln\\lambda» to the log. Its scale derivative at one is five.",
    "checkTa": "மிகை அளவுமாற்றத்தில் «5\\ln\\lambda» சேரும். ஒன்றில் அளவுக்காரணியின் வகைக்கெழு ஐந்து.",
    "steps": [
      {
        "m": 1,
        "en": "Each numerator term has degree seven. The denominator has degree two.",
        "ta": "தொகுதியின் ஒவ்வோர் உறுப்பும் ஏழாம் படி. பகுதி இரண்டாம் படி.",
        "math": [
          "F=\\dfrac{N}{x^2+y^2}>0",
          "F(\\lambda x,\\lambda y,\\lambda z)=\\lambda^5F(x,y,z)"
        ]
      },
      {
        "m": 1,
        "en": "The sum is five.",
        "ta": "கூடுதல் 5.",
        "math": [
          "xw_x+yw_y+zw_z=\\dfrac{5F}F=5"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q1": {
    "diagram": null,
    "planEn": "A square in the area formula makes the relative error about twice the relative radius error. Divide 0.02 by 10, double the result and convert it to a percentage.",
    "planTa": "பரப்புச் சூத்திரத்தில் வர்க்கம் இருப்பதால் சார்பிழை ஆரத்தின் சார்பிழையின் ஏறத்தாழ இருமடங்கு. 0.02-ஐ 10-ஆல் வகுத்து, இரட்டிப்பாக்கிச் சதவீதமாக மாற்றுக.",
    "checkEn": "The radius error is 0.2 percent. The square doubles the first-order relative error to 0.4 percent.",
    "checkTa": "ஆரப் பிழை 0.2 சதவீதம். வர்க்கம் முதல் வரிசை சார்பிழையை இரட்டிப்பாக்கி 0.4 சதவீதம் தருகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the relative differential of circular area.",
        "ta": "வட்டப் பரப்பின் சார்பு வகையீட்டைப் பயன்படுத்துக.",
        "math": [
          "A=\\pi r^2",
          "\\dfrac{dA}{A}=2\\dfrac{dr}{r}",
          "100\\left(2\\dfrac{0.02}{10}\\right)\\%=0.4\\%"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q2": {
    "diagram": null,
    "planEn": "The relative error is the absolute change divided by the original quantity. Both relative errors are converted to percentages by multiplying by the same factor.",
    "planTa": "தனிப்பிழையைத் தொடக்க மதிப்பால் வகுத்தால் சார்பிழை கிடைக்கும். இரு சார்பிழைகளையும் சதவீதமாக மாற்ற ஒரே காரணியால் பெருக்க வேண்டும்.",
    "checkEn": "The fifth-root exponent is one fifth. Multiply relative error by that exponent.",
    "checkTa": "ஐந்தாம் படி மூலத்தின் அடுக்கு ஐந்தில் ஒன்று; சார்பிழையை அந்த அடுக்கால் பெருக்குக.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the fifth-root power and divide by the original root.",
        "ta": "ஐந்தாம் படி மூலத்தை வகையிட்டு மூலத்தின் தொடக்க மதிப்பால் வகுக்கவும்.",
        "math": [
          "y=x^{1/5}",
          "\\dfrac{dy}{y}=\\dfrac15\\dfrac{dx}{x}",
          "\\dfrac15"
        ]
      }
    ],
    "historical": {
      "session": "March 2026",
      "question": "12",
      "marks": 1
    }
  },
  "g12-ch8-ex8.8-q3": {
    "diagram": null,
    "planEn": "While differentiating in x, the square of y is constant. The outer exponential gives the original function back, and the inner square supplies twice x.",
    "planTa": "x-ஐப் பொறுத்து வகையிடும்போது y-இன் வர்க்கம் மாறிலி. வெளி அடுக்குக்குறிச் சார்பு மூலச் சார்பையே தருகிறது; உள் வர்க்கம் x-இன் இருமடங்கைத் தருகிறது.",
    "checkEn": "The inner x square supplies twice x; the y square stays constant.",
    "checkTa": "உள் x வர்க்கம் x-இன் இருமடங்கு தருகிறது; y வர்க்கம் மாறிலி.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the exponential with the chain rule.",
        "ta": "சங்கிலி விதியால் அடுக்குக்குறிச் சார்பை வகையிடுக.",
        "math": [
          "u_x=e^{x^2+y^2}\\cdot2x",
          "u_x=2xu"
        ]
      }
    ],
    "historical": {
      "session": "March 2025",
      "question": "9",
      "marks": 1
    }
  },
  "g12-ch8-ex8.8-q4": {
    "diagram": null,
    "planEn": "Each numerator is the derivative of the inner expression with respect to its variable. The natural logarithm supplies the same positive denominator in both cases.",
    "planTa": "உள் கோவையை உரிய மாறியைப் பொறுத்து வகையிட்டால் ஒவ்வொரு தொகுதியும் கிடைக்கும். இயல் மடக்கையால் இரண்டிலும் ஒரே நேர்மப் பகுதி கிடைக்கிறது.",
    "checkEn": "The common denominator is the sum of the numerators, so the result is one.",
    "checkTa": "பொதுப் பகுதி தொகுதிகளின் கூடுதலுக்குச் சமம்; முடிவு ஒன்று.",
    "steps": [
      {
        "m": 1,
        "en": "The chain rule gives one fraction for each partial derivative.",
        "ta": "சங்கிலி விதியில் ஒவ்வொரு பகுதி வகைக்கெழுவிற்கும் ஒரு பின்னம் கிடைக்கும்.",
        "math": [
          "S=e^x+e^y",
          "v_x=\\dfrac{e^x}{S}",
          "v_y=\\dfrac{e^y}{S}",
          "v_x+v_y=\\dfrac{S}{S}=1"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q5": {
    "diagram": null,
    "planEn": "Because x is positive, any real fixed exponent defines a differentiable power. A logarithm factor would arise when differentiating in the exponent instead.",
    "planTa": "x மிகையெண் என்பதால் எந்த நிலையான மெய்யெண் அடுக்கிற்கும் வகையிடத்தக்க சார்பு கிடைக்கும். அடுக்கைப் பொறுத்து வகையிட்டால் மடக்கைக் காரணி வரும்.",
    "checkEn": "Setting «y=2» gives «2x», the ordinary square derivative.",
    "checkTa": "«y=2» எனில் «2x» கிடைக்கும்; வர்க்கத்தின் சாதாரண வகைக்கெழு.",
    "steps": [
      {
        "m": 1,
        "en": "Hold the exponent fixed and apply the power rule.",
        "ta": "அடுக்கை மாறிலியாகக் கொண்டு அடுக்கு விதியைப் பயன்படுத்துக.",
        "math": [
          "w_x=yx^{y-1}",
          "yx^{y-1}"
        ]
      }
    ],
    "historical": {
      "session": "June 2025",
      "question": "12",
      "marks": 1
    }
  },
  "g12-ch8-ex8.8-q6": {
    "diagram": null,
    "planEn": "The leading x contributes one. The exponential contributes an extra factor y. Factoring out the common exponential gives the same expression as using the reverse order.",
    "planTa": "முதல் x-ஐ வகையிட்டால் 1 கிடைக்கும். அடுக்குக்குறிச் சார்பின் வகைக்கெழு y என்ற கூடுதல் காரணியைத் தருகிறது. பொதுக் காரணியைப் பிரித்தால் வகையிடல் வரிசையை மாற்றினாலும் இதே கோவை கிடைக்கும்.",
    "checkEn": "Reverse the order starting with «f_x=ye^{xy}»; the same product-rule terms appear.",
    "checkTa": "வரிசையை மாற்றி «f_x=ye^{xy}» எனத் தொடங்குக; அதே பெருக்கல் விதி உறுப்புகள்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate in y, then use the product rule in x.",
        "ta": "y-ஐப் பொறுத்து வகையிட்டு, பின்னர் x-ஐப் பொறுத்துப் பெருக்கல் விதியைப் பயன்படுத்துக.",
        "math": [
          "f_y=xe^{xy}",
          "(f_y)_x=e^{xy}+xye^{xy}",
          "(1+xy)e^{xy}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q7": {
    "diagram": null,
    "planEn": "This is a first-order estimate. If the reference side is 4 cm, increasing it to 4.1 adds 4.921 cubic centimetres, while decreasing it to 3.9 removes 4.681 cubic centimetres.",
    "planTa": "இது முதற்படித் தோராயம். தொடக்கப் பக்க அளவு 4 செ.மீ. எனில் 4.1 ஆக அதிகரிக்கும்போது 4.921 கன செ.மீ. கூடும்; 3.9 ஆகக் குறையும்போது 4.681 கன செ.மீ. குறையும்.",
    "checkEn": "The differential estimate is 4.8; the exact positive increase is 4.921 cubic centimetres.",
    "checkTa": "வகையீட்டுத் தோராயம் 4.8; உண்மை மிகை அதிகரிப்பு 4.921 கன செ.மீ.",
    "steps": [
      {
        "m": 1,
        "en": "Multiply the slope of the volume at side four by the size of the length error.",
        "ta": "பக்க அளவு 4-இல் கன அளவின் சாய்வைப் பக்கப் பிழையின் அளவால் பெருக்குக.",
        "math": [
          "V=a^3",
          "|dV|=3(4)^2(0.1)=4.8"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q8": {
    "diagram": null,
    "planEn": "Expanding the square at the new side gives one additional term «6(dx)^2». The listed answer keeps only the first-order term.",
    "planTa": "புதிய பக்கத்தின் வர்க்கத்தை விரிவாக்கும்போது «6(dx)^2» என்ற கூடுதல் உறுப்பு கிடைக்கும். பட்டியலிலுள்ள விடையில் முதற்படி உறுப்பு மட்டுமே உள்ளது.",
    "checkEn": "The exact finite change includes «6(dx)^2», not present in the offered differential.",
    "checkTa": "உண்மை மாற்றத்தில் «6(dx)^2» உள்ளது; கொடுத்த வகையீட்டுத் தெரிவில் இல்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Use the differential of the surface-area function at the original side.",
        "ta": "தொடக்கப் பக்க அளவில் வளைபரப்புச் சார்பின் வகையீட்டைப் பயன்படுத்துக.",
        "math": [
          "dS=12x_0\\,dx",
          "\\Delta S=12x_0\\,dx+6(dx)^2"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q9": {
    "diagram": null,
    "planEn": "The English question asks for an approximation. The Tamil question asks for the change. The printed choices use the differential, and the exact difference also includes the higher-order terms.",
    "planTa": "ஆங்கில வினா தோராய மதிப்பைக் கேட்கிறது. தமிழ் வினா மாற்றத்தைக் கேட்கிறது. அச்சிட்ட விடைகள் வகையீட்டைப் பயன்படுத்துகின்றன. துல்லியமான மாற்றத்தில் உயர் அடுக்கு உறுப்புகளும் சேரும்.",
    "checkEn": "Volume's relative differential triples the side change. The exact percentage increase is 3.0301.",
    "checkTa": "கன அளவின் சார்பு வகையீடு பக்க மாற்றத்தின் மும்மடங்கு; உண்மை சதவீத அதிகரிப்பு 3.0301.",
    "steps": [
      {
        "m": 1,
        "en": "Use the relation to identify the option.",
        "ta": "தொடர்பால் பொருந்தும் தெரிவைக் காண்க.",
        "math": [
          "dx=0.01x",
          "dV=3x^2\\,dx",
          "\\Delta V=(1.01x)^3-x^3",
          "dV=0.03x^3",
          "\\Delta V=0.030301x^3"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q10": {
    "diagram": null,
    "planEn": "Cosine gives a negative sine. Multiplying that negative rate by the negative constant in the y partial gives the positive sine term.",
    "planTa": "கொசைனின் வகைக்கெழு எதிர்மச் சைன். அந்த எதிர்ம வீதத்தை y-ஐப் பொறுத்த பகுதி வகைக்கெழுவின் எதிர்ம மாறிலியால் பெருக்கும்போது சைன் உறுப்பு நேர்மமாகிறது.",
    "checkEn": "At zero the sine terms vanish and the derivative is 6. Differentiate the substituted expression to verify the signs.",
    "checkTa": "பூச்சியத்தில் சைன் உறுப்புகள் நீங்கி வகைக்கெழு 6. பிரதியிட்ட கோவையை வகையிட்டுக் குறிகளைச் சரிபார்க்கவும்.",
    "steps": [
      {
        "m": 1,
        "en": "Take the partial derivatives and multiply by the two input rates.",
        "ta": "பகுதி வகைக்கெழுக்களை அந்தந்த உள்ளீட்டு வீதங்களால் பெருக்குக.",
        "math": [
          "g_x=6x",
          "g_y=-5+4y",
          "\\dfrac{dg}{dt}=g_x e^t-g_y\\sin t",
          "\\begin{aligned}\\frac{dg}{dt}={}&6e^{2t}+5\\sin t\\\\&-4\\cos t\\sin t\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q11": {
    "diagram": null,
    "planEn": "Both the numerator and the denominator have derivative one. The two x terms in the derivative numerator therefore cancel, leaving one. The original domain excludes minus one.",
    "planTa": "தொகுதி, பகுதி இரண்டின் வகைக்கெழுவும் 1. எனவே வகைக்கெழுவின் தொகுதியிலுள்ள இரு x உறுப்புகளும் நீங்கி 1 எஞ்சுகிறது. மூலச் சார்பகத்தில் «-1» இல்லை.",
    "checkEn": "Rewrite «f=1-\\frac1{x+1}». The derivative is positive on its domain.",
    "checkTa": "«f=1-\\frac1{x+1}» என எழுதுக. அதன் சார்பகத்தில் வகைக்கெழு மிகை.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the quotient rule and multiply by the input differential.",
        "ta": "வகுத்தல் விதியைப் பயன்படுத்தி உள்ளீட்டு வகையீட்டால் பெருக்குக.",
        "math": [
          "f^{\\prime}(x)=\\dfrac{(x+1)-x}{(x+1)^2}",
          "df=\\dfrac{dx}{(x+1)^2}"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "8",
      "marks": 1
    }
  },
  "g12-ch8-ex8.8-q12": {
    "diagram": null,
    "planEn": "The y term and constant vanish in the x partial. The product term contributes three times the fixed value of y at the point.",
    "planTa": "x-ஐப் பொறுத்த பகுதி வகைக்கெழுவில் y உறுப்பும் மாறிலியும் நீங்கும். பெருக்கல் உறுப்பு அப்புள்ளியில் நிலையான y மதிப்பின் மூன்று மடங்கைத் தருகிறது.",
    "checkEn": "Holding y at negative five gives a square minus fifteen times x. At four the derivative is negative seven.",
    "checkTa": "y எதிர்ம ஐந்து எனக் கொண்டால் வர்க்கத்திலிருந்து x-இன் பதினைந்து மடங்கைக் கழிக்க வேண்டும். நான்கில் வகைக்கெழு எதிர்ம ஏழு.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate with y fixed, then substitute the given point.",
        "ta": "y-ஐ மாறிலியாகக் கொண்டு வகையிட்டு, கொடுத்த புள்ளியைப் பிரதியிடுக.",
        "math": [
          "u_x=2x+3y",
          "u_x(4,-5)=8-15=-7"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q13": {
    "diagram": null,
    "planEn": "The tangent line starts at height zero. Multiply the signed horizontal displacement from the centre by the slope minus one.",
    "planTa": "தொடுகோட்டின் தொடக்க உயரம் பூச்சியம். மையத்திலிருந்து கிடைமட்டக் குறியுடனான மாற்றத்தை «-1» என்ற சாய்வால் பெருக்குக.",
    "checkEn": "At «x=\\frac\\pi2», the line is zero and slope negative one, matching cosine.",
    "checkTa": "«x=\\frac\\pi2»-இல் கோடு பூச்சியம், சாய்வு எதிர்ம ஒன்று; கொசைனுடன் பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "The cosine value is zero and the derivative is minus one at the stated point.",
        "ta": "தொடர்பால் பொருந்தும் தெரிவைக் காண்க.",
        "math": [
          "g(\\pi/2)=0",
          "g^{\\prime}(\\pi/2)=-1",
          "L(x)=-\\left(x-\\dfrac\\pi2\\right)=\\dfrac\\pi2-x"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q14": {
    "diagram": null,
    "planEn": "Expansion introduces an «h^2» term proportional to «(y-z)+(z-x)+(x-y)», which vanishes. The coefficient of «h» is twice «x(y-z)+y(z-x)+z(x-y)», which also vanishes. The derivative in the common-increment direction is the sum of the three partials.",
    "planTa": "விரிவாக்கத்தில் «h^2»-இன் கெழு «(y-z)+(z-x)+(x-y)» என்பதால் பூச்சியம். «h»-இன் கெழு «x(y-z)+y(z-x)+z(x-y)» என்பதன் இருமடங்கு; அதுவும் பூச்சியம். பொது அதிகரிப்புத் திசையின் வகைக்கெழு மூன்று பகுதி வகைக்கெழுக்களின் கூடுதல்.",
    "checkEn": "Adding the same increment to all coordinates leaves the function unchanged; their partial sum is zero.",
    "checkTa": "எல்லா ஆயங்களுக்கும் ஒரே அதிகரிப்பைக் கூட்டினால் சார்பு மாறாது; பகுதி வகைக்கெழுக்களின் கூடுதல் பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Add the same increment to all three variables. Each difference stays unchanged.",
        "ta": "மூன்று மாறிகளுக்கும் ஒரே அதிகரிப்பைக் கூட்டுக. ஒவ்வொரு வித்தியாசமும் மாறாது.",
        "math": [
          "(y+h)-(z+h)=y-z",
          "w_x+w_y+w_z=0"
        ]
      }
    ]
  },
  "g12-ch8-ex8.8-q15": {
    "diagram": null,
    "planEn": "Both partial derivatives contain y. Subtracting the z partial from the x partial cancels this common term.",
    "planTa": "இரு பகுதி வகைக்கெழுக்களிலும் y உள்ளது. x-ஐப் பொறுத்த வகைக்கெழுவிலிருந்து z-ஐப் பொறுத்ததை கழித்தால் பொதுவான y நீங்கும்.",
    "checkEn": "The common y term cancels; subtract in the stated order to leave z minus x.",
    "checkTa": "பொதுவான y உறுப்பு நீங்கும்; கேட்ட வரிசையில் கழித்தால் z-இலிருந்து x கழித்தது எஞ்சும்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate separately in x and in z.",
        "ta": "x, z ஆகியவற்றைப் பொறுத்துத் தனித்தனியாக வகையிடுக.",
        "math": [
          "f_x=y+z",
          "f_z=x+y",
          "f_x-f_z=z-x"
        ]
      }
    ],
    "historical": {
      "session": "July 2024",
      "question": "16",
      "marks": 1
    }
  },
  "g12-ch9-example-9.1": {
    "diagram": null,
    "planEn": "Each Riemann sum adds five rectangle areas. Keep the width fixed and change only the point used for each height: left endpoint, right endpoint or midpoint.",
    "planTa": "ஒவ்வொரு ரீமன் கூட்டலும் ஐந்து செவ்வகங்களின் பரப்புகளைச் சேர்க்கிறது. அகலத்தை மாற்றாமல், உயரத்தைக் காண இடதுமுனை, வலதுமுனை அல்லது நடுப்புள்ளியைப் பயன்படுத்துக.",
    "checkEn": "The exact integral is «1/24\\approx0.04167». Since «x^2» increases here, the left sum is smaller and the right sum is larger. The midpoint value is the closest of these three estimates.",
    "checkTa": "சரியான தொகை மதிப்பு «1/24\\approx0.04167». இங்கு «x^2» அதிகரிப்பதால் இடதுமுனைக் கூட்டல் குறைவாகவும் வலதுமுனைக் கூட்டல் அதிகமாகவும் உள்ளது. இம்மூன்றில் நடுப்புள்ளி மதிப்பு மிக அருகில் உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Divide the interval into five equal pieces. Each rectangle has width 0.1.",
        "ta": "இடைவெளியை ஐந்து சமப் பகுதிகளாகப் பிரிக்க. ஒவ்வொரு செவ்வகத்தின் அகலமும் 0.1.",
        "math": [
          "\\Delta x=\\frac{0.5-0}{5}=0.1",
          "x_r=0.1r\\quad(r=0,1,\\ldots,5)"
        ]
      },
      {
        "m": 1,
        "en": "(i) For left endpoints, use 0 through 0.4. Square each point to obtain its height, then multiply the sum of heights by the width.",
        "ta": "(i) இடதுமுனைகளுக்கு 0 முதல் 0.4 வரை எடுத்துக்கொள்க. ஒவ்வொரு புள்ளியையும் வர்க்கப்படுத்தி உயரம் கண்டு, உயரங்களின் கூட்டலை அகலத்தால் பெருக்குக.",
        "math": [
          "L_5=0.1\\sum_{r=0}^{4}(0.1r)^2",
          "L_5=0.1(0+0.01+0.04+0.09+0.16)",
          "L_5=0.03"
        ]
      },
      {
        "m": 1,
        "en": "(ii) For right endpoints, use 0.1 through 0.5. The width is still 0.1.",
        "ta": "(ii) வலதுமுனைகளுக்கு 0.1 முதல் 0.5 வரை எடுத்துக்கொள்க. அகலம் மீண்டும் 0.1 ஆகும்.",
        "math": [
          "R_5=0.1\\sum_{r=1}^{5}(0.1r)^2",
          "R_5=0.1(0.01+0.04+0.09+0.16+0.25)",
          "R_5=0.055"
        ]
      },
      {
        "m": 2,
        "en": "(iii) The midpoints lie halfway across each piece. Use their squared values as heights and report all three estimates.",
        "ta": "(iii) ஒவ்வொரு பகுதியின் நடுவிலும் நடுப்புள்ளி உள்ளது. அவற்றின் வர்க்கங்களை உயரங்களாகக் கொண்டு மூன்று தோராய மதிப்புகளையும் எழுதுக.",
        "math": [
          "m_r=0.05+0.1r\\quad(r=0,\\ldots,4)",
          "M_5=0.1\\sum_{r=0}^{4}m_r^2",
          "\\sum_{r=0}^{4}m_r^2=0.4125",
          "M_5=0.04125",
          "L_5=0.03,\\quad R_5=0.055",
          "M_5=0.04125"
        ]
      }
    ]
  },
  "g12-ch9-example-9.2": {
    "diagram": null,
    "planEn": "Build the integral from right-endpoint rectangles on the unit interval. The sum of the first n natural numbers will turn the Riemann sum into an expression whose limit is easy.",
    "planTa": "அலகு இடைவெளியில் வலதுமுனைச் செவ்வகங்களால் தொகையை அமைக்க. முதல் n இயல் எண்களின் கூட்டல் வாய்பாடு ரீமன் கூட்டலை எளிய எல்லையாக மாற்றும்.",
    "checkEn": "Direct integration gives «[x^2/2]_0^1=1/2», agreeing with the limit of the sums. It is also the area of a right triangle with base and height one.",
    "checkTa": "நேரடித் தொகையிடலில் «[x^2/2]_0^1=1/2» கிடைக்கிறது; இது கூட்டல்களின் எல்லையுடன் பொருந்துகிறது. அடியும் உயரமும் ஒன்று உள்ள செங்கோண முக்கோணத்தின் பரப்பும் இதுவே.",
    "steps": [
      {
        "m": 1,
        "en": "Use n equal subintervals. The right endpoint of the rth piece is r/n.",
        "ta": "n சமப் பகுதி இடைவெளிகளை எடுக்க. r-ஆவது பகுதியின் வலதுமுனை r/n ஆகும்.",
        "math": [
          "\\Delta x=\\frac1n,\\quad x_r=\\frac rn",
          "S_n=\\frac1n\\sum_{r=1}^{n}\\frac rn"
        ]
      },
      {
        "m": 1,
        "en": "Replace the finite sum by its formula and simplify before taking the limit.",
        "ta": "முடிவுறு கூட்டலுக்கான வாய்பாட்டைப் பயன்படுத்தி, எல்லை காண்பதற்கு முன் சுருக்குக.",
        "math": [
          "\\sum_{r=1}^{n}r=\\frac{n(n+1)}2",
          "S_n=\\frac{n(n+1)}{2n^2}",
          "S_n=\\frac12\\left(1+\\frac1n\\right)"
        ]
      },
      {
        "m": 1,
        "en": "As n increases without bound, the rectangle width tends to zero and the Riemann sum tends to the integral.",
        "ta": "n எல்லையின்றி அதிகரிக்கும்போது செவ்வக அகலம் பூச்சியத்தை அணுகும்; ரீமன் கூட்டல் தொகை மதிப்பை அணுகும்.",
        "math": [
          "\\int_0^1x\\,dx=\\lim_{n\\to\\infty}S_n",
          "\\int_0^1x\\,dx=\\frac12"
        ]
      }
    ]
  },
  "g12-ch9-example-9.3": {
    "diagram": null,
    "planEn": "Use right endpoints on n equal pieces. Cubing the endpoint introduces the sum of cubes, whose closed form lets us take the limit.",
    "planTa": "n சமப் பகுதிகளில் வலதுமுனைகளைப் பயன்படுத்துக. முனைப்புள்ளியின் முப்படியால் முப்படிகளின் கூட்டல் கிடைக்கும்; அதன் வாய்பாட்டைக் கொண்டு எல்லை காணலாம்.",
    "checkEn": "The antiderivative «x^4/4» gives the same value «1/4». For finite n the right sum is larger, as expected because «x^3» increases on this interval.",
    "checkTa": "எதிர்வகைக்கெழு «x^4/4» இதே «1/4» மதிப்பைத் தருகிறது. இவ்விடைவெளியில் «x^3» அதிகரிப்பதால் முடிவுறு n-க்கான வலதுமுனைக் கூட்டல் இதைவிட அதிகமாக உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Write each rectangle area as its width times the cube of its right endpoint.",
        "ta": "ஒவ்வொரு செவ்வகப் பரப்பையும் அகலம் பெருக்கல் வலதுமுனையின் முப்படி என எழுதுக.",
        "math": [
          "\\Delta x=\\frac1n,\\quad x_r=\\frac rn",
          "S_n=\\frac1{n^4}\\sum_{r=1}^{n}r^3"
        ]
      },
      {
        "m": 1,
        "en": "Use the sum-of-cubes identity and cancel the powers of n.",
        "ta": "முப்படிகளின் கூட்டல் முற்றொருமையைப் பயன்படுத்தி n-இன் அடுக்குகளைச் சுருக்குக.",
        "math": [
          "\\sum_{r=1}^{n}r^3=\\left[\\frac{n(n+1)}2\\right]^2",
          "S_n=\\frac14\\left(1+\\frac1n\\right)^2"
        ]
      },
      {
        "m": 1,
        "en": "Take the limit as the partition becomes finer.",
        "ta": "பிரிப்பு மேலும் நுண்ணியதாகும்போது எல்லையைக் காண்க.",
        "math": [
          "\\int_0^1x^3\\,dx=\\lim_{n\\to\\infty}S_n",
          "\\int_0^1x^3\\,dx=\\frac14"
        ]
      }
    ]
  },
  "g12-ch9-example-9.4": {
    "diagram": null,
    "planEn": "The interval begins at 1, so the right endpoints must include that shift. Expand the quadratic at those points, then use the sums of integers and squares.",
    "planTa": "இடைவெளி 1-இல் தொடங்குவதால் வலதுமுனைகளில் அந்த நகர்வைச் சேர்க்க வேண்டும். அப்புள்ளிகளில் இருபடிச் சார்பை விரித்து இயல் எண்கள் மற்றும் வர்க்கங்களின் கூட்டல்களைப் பயன்படுத்துக.",
    "checkEn": "Using an antiderivative gives «[2x^3/3+3x]_1^4=51». This independently checks both the shifted endpoints and the factor «3/n» in the rectangle width.",
    "checkTa": "எதிர்வகைக்கெழுவால் «[2x^3/3+3x]_1^4=51» கிடைக்கிறது. இது நகர்த்தப்பட்ட முனைப்புள்ளிகளையும் செவ்வக அகலத்திலுள்ள «3/n» காரணியையும் தனியாகச் சரிபார்க்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Calculate the width and the rth right endpoint on [1,4].",
        "ta": "[1,4]-இல் அகலத்தையும் r-ஆவது வலதுமுனையையும் காண்க.",
        "math": [
          "\\Delta x=\\frac{4-1}{n}=\\frac3n",
          "x_r=1+\\frac{3r}{n}"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the endpoint into the quadratic and collect the constant, linear and square terms.",
        "ta": "இருபடிச் சார்பில் முனைப்புள்ளியைப் பிரதியிட்டு மாறிலி, நேரியல் மற்றும் வர்க்க உறுப்புகளைத் தொகுக்க.",
        "math": [
          "f(x_r)=2\\left(1+\\frac{3r}{n}\\right)^2+3",
          "f(x_r)=5+\\frac{12r}{n}+\\frac{18r^2}{n^2}"
        ]
      },
      {
        "m": 1,
        "en": "Multiply by the width and split the finite sum into three simpler sums.",
        "ta": "அகலத்தால் பெருக்கி முடிவுறு கூட்டலை மூன்று எளிய கூட்டல்களாகப் பிரிக்க.",
        "math": [
          "S_n=\\frac3n\\sum_{r=1}^{n}f(x_r)",
          "\\begin{aligned}S_n={}&15+\\frac{36}{n^2}\\sum_{r=1}^{n}r\\\\&+\\frac{54}{n^3}\\sum_{r=1}^{n}r^2\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Insert the standard formulas. Each term now has a finite limit.",
        "ta": "கூட்டல் வாய்பாடுகளைப் பிரதியிடுக. இப்போது ஒவ்வொரு உறுப்புக்கும் முடிவுறு எல்லை உள்ளது.",
        "math": [
          "\\sum r=\\frac{n(n+1)}2",
          "\\sum r^2=\\frac{n(n+1)(2n+1)}6",
          "\\begin{aligned}S_n={}&15+18\\left(1+\\frac1n\\right)\\\\&+9\\left(1+\\frac1n\\right)\\left(2+\\frac1n\\right)\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Let n tend to infinity; every term containing 1/n vanishes.",
        "ta": "n முடிவிலியை அணுகட்டும்; 1/n உள்ள உறுப்புகள் பூச்சியத்தை அணுகும்.",
        "math": [
          "\\lim_{n\\to\\infty}S_n=15+18+18",
          "\\int_1^4(2x^2+3)\\,dx=51"
        ]
      }
    ]
  },
  "g12-ch9-example-9.5": {
    "diagram": null,
    "planEn": "Integrate the polynomial term by term. The definite integral is the antiderivative at the upper limit minus its value at the lower limit.",
    "planTa": "பல்லுறுப்புக்கோவையை உறுப்பு வாரியாகத் தொகையிடுக. மேல் எல்லையின் எதிர்வகைக்கெழு மதிப்பிலிருந்து கீழ் எல்லையின் மதிப்பைக் கழித்தால் வரையறுத்த தொகை கிடைக்கும்.",
    "checkEn": "Differentiating «x^3-2x^2+5x» returns «3x^2-4x+5». Also «3x^2-4x+5=3(x-2/3)^2+11/3» is positive, consistent with the positive integral.",
    "checkTa": "«x^3-2x^2+5x»-ஐ வகையிட்டால் «3x^2-4x+5» மீண்டும் கிடைக்கும். மேலும் «3x^2-4x+5=3(x-2/3)^2+11/3» நேர்மமானது; நேர்மத் தொகை மதிப்புடன் இது பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Apply the power rule separately to all three terms.",
        "ta": "மூன்று உறுப்புகளுக்கும் தனித்தனியாக அடுக்கு விதியைப் பயன்படுத்துக.",
        "math": [
          "F(x)=x^3-2x^2+5x"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate both endpoints, retaining the subtraction of the lower endpoint.",
        "ta": "கீழ் எல்லையின் மதிப்பைக் கழிப்பதை நினைவில் கொண்டு இரு எல்லைகளிலும் மதிப்பிடுக.",
        "math": [
          "F(3)=27-18+15=24",
          "F(0)=0"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the lower value from the upper value.",
        "ta": "மேல் எல்லையின் மதிப்பிலிருந்து கீழ் எல்லையின் மதிப்பைக் கழிக்க.",
        "math": [
          "I=F(3)-F(0)",
          "\\int_0^3(3x^2-4x+5)\\,dx=24"
        ]
      }
    ],
    "historical": {
      "session": "July 2024",
      "question": "40",
      "marks": 3
    }
  },
  "g12-ch9-example-9.6": {
    "diagram": null,
    "planEn": "Split the numerator. The term containing x is a multiple of the denominator’s derivative; the constant term has the standard inverse-tangent form. All logarithms here are natural.",
    "planTa": "தொகுதியைப் பிரிக்க. x உள்ள உறுப்பு பகுதியின் வகைக்கெழுவின் மடங்காகும்; மாறிலி உறுப்பு நேர்மாறு டேன்ஜன்ட் வடிவில் உள்ளது. இங்குள்ள மடக்கைகள் இயற்கை மடக்கைகள்.",
    "checkEn": "Differentiating the logarithmic term gives «2x/(5x^2+9)», while differentiating the inverse-tangent term gives «7/(5x^2+9)». Their sum recovers the full integrand.",
    "checkTa": "மடக்கை உறுப்பை வகையிட்டால் «2x/(5x^2+9)» கிடைக்கும்; நேர்மாறு டேன்ஜன்ட் உறுப்பை வகையிட்டால் «7/(5x^2+9)» கிடைக்கும். இரண்டின் கூட்டல் அசல் தொகையிடப்படும் சார்பாகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Separate the two numerator terms so each integral has a recognizable form.",
        "ta": "ஒவ்வொரு தொகையும் அறிந்த வடிவில் அமையத் தொகுதியின் இரு உறுப்புகளையும் பிரிக்க.",
        "math": [
          "A=\\int_0^1\\frac{2x}{5x^2+9}\\,dx",
          "B=\\int_0^1\\frac{7}{5x^2+9}\\,dx",
          "I=A+B"
        ]
      },
      {
        "m": 1,
        "en": "The denominator has derivative 10x, so the logarithm needs the factor 1/5.",
        "ta": "பகுதியின் வகைக்கெழு 10x என்பதால் மடக்கைக்கு 1/5 காரணி தேவை.",
        "math": [
          "A=\\frac15[\\log(5x^2+9)]_0^1",
          "A=\\frac15\\log\\frac{14}{9}"
        ]
      },
      {
        "m": 1,
        "en": "Scale x to turn the denominator into a constant times one plus a square.",
        "ta": "பகுதியை ஒரு மாறிலி பெருக்கல் ஒன்று கூட்டல் வர்க்கம் என்ற வடிவிற்கு மாற்ற x-ஐ அளவுமாற்றம் செய்க.",
        "math": [
          "t=\\frac{\\sqrt5x}{3}",
          "B=\\frac7{3\\sqrt5}\\left[\\tan^{-1}t\\right]_0^{\\sqrt5/3}",
          "B=\\frac7{3\\sqrt5}\\tan^{-1}\\frac{\\sqrt5}{3}"
        ]
      },
      {
        "m": 2,
        "en": "Combine the two evaluated parts. The denominator is positive throughout, so no singularity or logarithm sign issue occurs.",
        "ta": "கணக்கிட்ட இரு பகுதிகளையும் சேர்க்க. பகுதி முழு இடைவெளியிலும் நேர்மமாக இருப்பதால் முறையற்ற முனைப்புள்ளியோ மடக்கையின் குறி சிக்கலோ இல்லை.",
        "math": [
          "\\begin{aligned}I={}&\\frac15\\log\\frac{14}{9}\\\\&+\\frac7{3\\sqrt5}\\tan^{-1}\\frac{\\sqrt5}{3}\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.7": {
    "diagram": null,
    "planEn": "A greatest-integer function stays constant between successive jumps. Locate the jump where 2x reaches one, then integrate the constant pieces.",
    "planTa": "மீப்பெரு முழுஎண் சார்பு அடுத்தடுத்த தாவல்களுக்கு இடையில் மாறாமல் இருக்கும். 2x ஒன்று அடையும் புள்ளியில் பிரித்து மாறிலிப் பகுதிகளைத் தொகையிடுக.",
    "checkEn": "The graph has height zero over the first half and height one over the second half, giving area «\\frac12». Changing the value at the isolated endpoint «x=1» does not change an integral.",
    "checkTa": "முதல் பாதியில் உயரம் பூச்சியம்; அடுத்த பாதியில் உயரம் ஒன்று. எனவே பரப்பு «\\frac12». தனித்த முனைப்புள்ளி «x=1»-இன் மதிப்பு தொகை மதிப்பை மாற்றாது.",
    "steps": [
      {
        "m": 1,
        "en": "Determine the floor value on each interval. At x=1 the value is two, but this single point has zero width.",
        "ta": "ஒவ்வொரு இடைவெளியிலும் மீப்பெரு முழுஎண் மதிப்பைக் காண்க. x=1-இல் மதிப்பு இரண்டு; ஆனால் அந்தத் தனிப்புள்ளிக்கு அகலம் இல்லை.",
        "math": [
          "\\lfloor2x\\rfloor=0\\quad(0\\le x<1/2)",
          "\\lfloor2x\\rfloor=1\\quad(1/2\\le x<1)"
        ]
      },
      {
        "m": 1,
        "en": "Add the areas of the two constant pieces.",
        "ta": "இரு மாறிலிப் பகுதிகளின் பரப்புகளையும் சேர்க்க.",
        "math": [
          "I=\\int_0^{1/2}0\\,dx+\\int_{1/2}^{1}1\\,dx",
          "I=0+\\left(1-\\frac12\\right)=\\frac12"
        ]
      }
    ]
  },
  "g12-ch9-example-9.8": {
    "diagram": null,
    "planEn": "The numerator is exactly the derivative of sec x. Substituting sec x therefore turns the integrand into the derivative of an inverse tangent.",
    "planTa": "தொகுதி துல்லியமாக sec x-இன் வகைக்கெழுவாகும். எனவே sec x-ஐப் பிரதியிட்டால் நேர்மாறு டேன்ஜன்டின் வகைக்கெழு வடிவம் கிடைக்கும்.",
    "checkEn": "By the chain rule, «d(\\tan^{-1}(\\sec x))/dx=\\sec x\\tan x/(1+\\sec^2x)». Both secant endpoint values are finite on the given interval.",
    "checkTa": "சங்கிலி விதியால் «d(\\tan^{-1}(\\sec x))/dx=\\sec x\\tan x/(1+\\sec^2x)». கொடுக்கப்பட்ட இடைவெளியின் இரு முனைகளிலும் sec மதிப்புகள் முடிவுறுகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Choose the expression whose derivative appears in the numerator, and change both limits.",
        "ta": "தொகுதியில் வகைக்கெழு உள்ள கோவையைப் பிரதியிட்டு இரு எல்லைகளையும் மாற்றுக.",
        "math": [
          "u=\\sec x,\\quad du=\\sec x\\tan x\\,dx",
          "x=0\\Rightarrow u=1",
          "x=\\pi/3\\Rightarrow u=2"
        ]
      },
      {
        "m": 1,
        "en": "Integrate with respect to the new variable.",
        "ta": "புதிய மாறியைப் பொறுத்துத் தொகையிடுக.",
        "math": [
          "I=\\int_1^2\\frac{du}{1+u^2}",
          "I=[\\tan^{-1}u]_1^2"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the endpoints and use the known value of the inverse tangent of one.",
        "ta": "எல்லைகளில் மதிப்பிட்டு ஒன்றின் நேர்மாறு டேன்ஜன்ட் மதிப்பைப் பயன்படுத்துக.",
        "math": [
          "\\tan^{-1}1=\\frac\\pi4",
          "I=\\tan^{-1}2-\\frac\\pi4"
        ]
      }
    ]
  },
  "g12-ch9-example-9.9": {
    "diagram": null,
    "planEn": "The integrand is undefined at zero, so begin at a positive lower limit and take a limit at the end. Substituting the square root removes the root from the denominator.",
    "planTa": "பூச்சியத்தில் சார்பு வரையறுக்கப்படவில்லை. எனவே நேர்மக் கீழ் எல்லையில் தொடங்கி இறுதியில் எல்லை காண்க. வர்க்கமூலத்தைப் பிரதியிட்டால் பகுதியிலுள்ள மூலம் நீங்கும்.",
    "checkEn": "For «x>0», the derivative of «2\\log(1+\\sqrt x)» is «1/(x+\\sqrt x)». Its limit at zero is zero, confirming convergence and the value «\\log16».",
    "checkTa": "«x>0»-க்கு «2\\log(1+\\sqrt x)»-இன் வகைக்கெழு «1/(x+\\sqrt x)». பூச்சியத்தில் அதன் எல்லை பூச்சியம்; எனவே தொகை ஒருங்குவதும் «\\log16» மதிப்பும் உறுதியாகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Replace the singular lower endpoint by ε>0. Only after integration will ε tend to zero.",
        "ta": "முறையற்ற கீழ் முனைக்கு பதிலாக ε>0 எடுக்க. தொகையிட்ட பிறகே ε பூச்சியத்தை அணுகட்டும்.",
        "math": [
          "I=\\lim_{\\varepsilon\\to0^+}I_\\varepsilon",
          "I_\\varepsilon=\\int_\\varepsilon^9\\frac{dx}{x+\\sqrt x}"
        ]
      },
      {
        "m": 1,
        "en": "Set u equal to the square root. Because u is positive on the truncated interval, cancel its common factor safely.",
        "ta": "u-ஐ வர்க்கமூலமாக எடுக்க. குறுக்கப்பட்ட இடைவெளியில் u நேர்மமாக இருப்பதால் பொதுக் காரணியைச் சுருக்கலாம்.",
        "math": [
          "u=\\sqrt x,\\quad dx=2u\\,du",
          "I_\\varepsilon=\\int_{\\sqrt\\varepsilon}^{3}\\frac{2u}{u^2+u}\\,du",
          "I_\\varepsilon=2\\int_{\\sqrt\\varepsilon}^{3}\\frac{du}{1+u}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the logarithm and then pass to the lower-endpoint limit.",
        "ta": "மடக்கையை மதிப்பிட்டு பின்னர் கீழ் முனையின் எல்லையைக் காண்க.",
        "math": [
          "I_\\varepsilon=2\\log4-2\\log(1+\\sqrt\\varepsilon)",
          "I=2\\log4=\\log16"
        ]
      }
    ]
  },
  "g12-ch9-example-9.10": {
    "diagram": null,
    "planEn": "Resolve the rational function into two simple fractions. Each then integrates to a logarithm, and the definite endpoints combine into a logarithm of a ratio.",
    "planTa": "விகிதமுறு சார்பை இரு எளிய பகுதிப்பின்னங்களாகப் பிரிக்க. ஒவ்வொன்றின் தொகையும் மடக்கையாகும்; எல்லை மதிப்புகள் ஒரு விகிதத்தின் மடக்கையாக இணையும்.",
    "checkEn": "Recombining «-1/(x+1)+2/(x+2)» gives numerator «-(x+2)+2(x+1)=x». This verifies the decomposition; the final logarithm is positive because «32/27>1».",
    "checkTa": "«-1/(x+1)+2/(x+2)»-ஐ இணைத்தால் தொகுதி «-(x+2)+2(x+1)=x». இதனால் பகுதிப்பின்னப் பிரிப்பு சரிபார்க்கப்படுகிறது; «32/27>1» என்பதால் இறுதி மடக்கை நேர்மமானது.",
    "steps": [
      {
        "m": 1,
        "en": "Find constants A and B by equating coefficients in the numerator.",
        "ta": "தொகுதியின் கெழுக்களை ஒப்பிட்டு A, B மாறிலிகளைக் காண்க.",
        "math": [
          "x=A(x+2)+B(x+1)",
          "A+B=1,\\quad2A+B=0",
          "A=-1,\\quad B=2"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the two fractions. Their denominators are positive from 1 to 2.",
        "ta": "இரு பின்னங்களையும் தொகையிடுக. 1 முதல் 2 வரை அவற்றின் பகுதிகள் நேர்மமானவை.",
        "math": [
          "I=\\int_1^2\\left(-\\frac1{x+1}+\\frac2{x+2}\\right)dx",
          "F(x)=-\\log(x+1)+2\\log(x+2)"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the upper and lower endpoints, then combine the logarithms.",
        "ta": "மேல் மற்றும் கீழ் எல்லைகளைப் பிரதியிட்டு மடக்கைகளை இணைக்க.",
        "math": [
          "F(2)=\\log\\frac{16}{3}",
          "F(1)=\\log\\frac92",
          "I=\\log\\frac{16}{3}-\\log\\frac92",
          "I=\\log\\frac{32}{27}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.11": {
    "diagram": null,
    "planEn": "Use one plus sine as the new variable; its derivative supplies the cosine in the numerator. The remaining fraction splits into two logarithmic terms.",
    "planTa": "ஒன்று கூட்டல் சைனைப் புதிய மாறியாக எடுக்க; அதன் வகைக்கெழு தொகுதியிலுள்ள கோசைனைத் தருகிறது. மீதமுள்ள பின்னம் இரு மடக்கை உறுப்புகளாகப் பிரியும்.",
    "checkEn": "The identity «1/u-1/(u+1)=1/[u(u+1)]» verifies the partial fractions. Applying the chain rule to «\\log[(1+\\sin\\theta)/(2+\\sin\\theta)]» recovers the original integrand.",
    "checkTa": "«1/u-1/(u+1)=1/[u(u+1)]» என்ற முற்றொருமை பகுதிப்பின்னங்களைச் சரிபார்க்கிறது. «\\log[(1+\\sin\\theta)/(2+\\sin\\theta)]»-க்கு சங்கிலி விதியைப் பயன்படுத்தினால் அசல் சார்பு கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Change the variable and both endpoints.",
        "ta": "மாறியையும் இரு எல்லைகளையும் மாற்றுக.",
        "math": [
          "u=1+\\sin\\theta,\\quad du=\\cos\\theta\\,d\\theta",
          "\\theta=0\\Rightarrow u=1",
          "\\theta=\\pi/2\\Rightarrow u=2"
        ]
      },
      {
        "m": 1,
        "en": "Resolve the reciprocal product into a difference.",
        "ta": "பெருக்கலின் தலைகீழியை இரு பின்னங்களின் வேறுபாடாக எழுதுக.",
        "math": [
          "I=\\int_1^2\\frac{du}{u(u+1)}",
          "\\frac1{u(u+1)}=\\frac1u-\\frac1{u+1}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the logarithmic antiderivative. Keep the lower endpoint inside the subtraction.",
        "ta": "மடக்கை எதிர்வகைக்கெழுவை மதிப்பிடுக. கீழ் எல்லையின் மதிப்பைக் கழிக்க மறவாதீர்.",
        "math": [
          "I=\\left[\\log\\frac{u}{u+1}\\right]_1^2",
          "I=\\log\\frac23-\\log\\frac12",
          "I=\\log\\frac43"
        ]
      }
    ]
  },
  "g12-ch9-example-9.12": {
    "diagram": null,
    "planEn": "The upper limit is «1/\\sqrt2». Substitute «x=\\sin u» so the inverse sine becomes u and the root denominator becomes a trigonometric power. Then integrate by parts.",
    "planTa": "மேல் எல்லை «1/\\sqrt2». «x=\\sin u» எனப் பிரதியிட்டால் நேர்மாறு சைன் u ஆகவும் மூலமுள்ள பகுதி முக்கோணவியல் அடுக்காகவும் மாறும். பின்னர் பகுதித் தொகையிடுக.",
    "checkEn": "Differentiating «u\\tan u+\\log(\\cos u)» gives «u\\sec^2u» because the two tangent terms cancel. The limits «0,\\pi/4» follow from the actual upper bound «1/\\sqrt2».",
    "checkTa": "«u\\tan u+\\log(\\cos u)»-ஐ வகையிட்டால் இரு டேன்ஜன்ட் உறுப்புகள் நீங்கி «u\\sec^2u» கிடைக்கும். உண்மையான மேல் எல்லை «1/\\sqrt2»-இலிருந்து «0,\\pi/4» எல்லைகள் கிடைக்கின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Choose the inverse-sine variable and change the limits. Cosine is positive throughout this new interval.",
        "ta": "நேர்மாறு சைனை மாறியாகத் தேர்ந்தெடுத்து எல்லைகளை மாற்றுக. புதிய இடைவெளி முழுவதும் கோசைன் நேர்மமானது.",
        "math": [
          "u=\\sin^{-1}x,\\quad x=\\sin u",
          "dx=\\cos u\\,du",
          "0\\le u\\le\\frac\\pi4"
        ]
      },
      {
        "m": 1,
        "en": "Replace the denominator using the positive cosine. The transformed integral is a product suitable for integration by parts.",
        "ta": "நேர்மக் கோசைனைப் பயன்படுத்திப் பகுதியை மாற்றுக. மாற்றப்பட்ட தொகை பகுதித் தொகையிடலுக்குப் பொருத்தமான பெருக்கலாகும்.",
        "math": [
          "(1-x^2)^{3/2}=\\cos^3u",
          "I=\\int_0^{\\pi/4}u\\sec^2u\\,du"
        ]
      },
      {
        "m": 1,
        "en": "Differentiate u and integrate the secant square. The remaining tangent integral produces a logarithm.",
        "ta": "u-ஐ வகையிட்டு sec வர்க்கத்தைத் தொகையிடுக. மீதமுள்ள டேன்ஜன்ட் தொகை ஒரு மடக்கையைத் தரும்.",
        "math": [
          "\\int u\\sec^2u\\,du=u\\tan u-\\int\\tan u\\,du",
          "F(u)=u\\tan u+\\log(\\cos u)"
        ]
      },
      {
        "m": 2,
        "en": "Evaluate the endpoints. The logarithm at the upper endpoint equals minus half log 2.",
        "ta": "எல்லைகளில் மதிப்பிடுக. மேல் எல்லையின் மடக்கை மதிப்பு கழித்தல் அரை log 2 ஆகும்.",
        "math": [
          "F(0)=0",
          "F(\\pi/4)=\\frac\\pi4+\\log\\frac1{\\sqrt2}",
          "I=\\frac\\pi4-\\frac12\\log2"
        ]
      }
    ]
  },
  "g12-ch9-example-9.13": {
    "diagram": null,
    "planEn": "Combine the two roots into one fraction, then look for a substitution whose derivative is the numerator. The difference of sine and cosine does exactly this.",
    "planTa": "இரு மூலங்களையும் ஒரு பின்னமாக இணைத்து, தொகுதி அதன் வகைக்கெழுவாக இருக்கும் பிரதியீட்டைத் தேர்ந்தெடுக்க. சைன் மற்றும் கோசைனின் வேறுபாடு இதற்குப் பொருந்தும்.",
    "checkEn": "The inverse-sine antiderivative differentiates back to the transformed integrand. Near each original endpoint the singular term has the form of «1/\\sqrt t», whose integral is finite, so the improper endpoints are legitimate.",
    "checkTa": "நேர்மாறு சைன் எதிர்வகைக்கெழுவை வகையிட்டால் மாற்றப்பட்ட சார்பு கிடைக்கும். அசல் முனைப்புள்ளிகள் ஒவ்வொன்றின் அருகிலும் முறையற்ற உறுப்பு «1/\\sqrt t» வடிவில் உள்ளது; அதன் தொகை முடிவுறுவதால் இரு முனைகளிலும் தொகை ஒருங்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "On the open interval, sine and cosine are positive. Put the two square roots over a common denominator.",
        "ta": "திறந்த இடைவெளியில் சைனும் கோசைனும் நேர்மமானவை. இரு வர்க்கமூலங்களையும் பொதுப் பகுதியில் எழுதுக.",
        "math": [
          "\\sqrt{\\tan x}=\\frac{\\sin x}{\\sqrt{\\sin x\\cos x}}",
          "\\sqrt{\\cot x}=\\frac{\\cos x}{\\sqrt{\\sin x\\cos x}}"
        ]
      },
      {
        "m": 1,
        "en": "Use the difference of sine and cosine. Its derivative is the sum in the numerator.",
        "ta": "சைன் மற்றும் கோசைனின் வேறுபாட்டைப் பயன்படுத்துக. அதன் வகைக்கெழு தொகுதியிலுள்ள கூட்டலாகும்.",
        "math": [
          "u=\\sin x-\\cos x",
          "du=(\\cos x+\\sin x)\\,dx",
          "1-u^2=2\\sin x\\cos x"
        ]
      },
      {
        "m": 1,
        "en": "Transform the integral and the endpoint limits. Interpret both endpoints as one-sided limits.",
        "ta": "தொகையையும் முனை எல்லைகளையும் மாற்றுக. இரு முனைகளையும் ஒருபக்க எல்லைகளாகக் கருதுக.",
        "math": [
          "x\\to0^+\\Rightarrow u\\to-1^+",
          "x\\to(\\pi/2)^-\\Rightarrow u\\to1^-",
          "I=\\sqrt2\\int_{-1}^{1}\\frac{du}{\\sqrt{1-u^2}}"
        ]
      },
      {
        "m": 2,
        "en": "The inverse sine has finite limits at both ends. Their difference completes the improper integral.",
        "ta": "இரு முனைகளிலும் நேர்மாறு சைனுக்கு முடிவுறு எல்லைகள் உள்ளன. அவற்றின் வேறுபாடு முறையற்ற தொகையின் மதிப்பைத் தருகிறது.",
        "math": [
          "I=\\sqrt2[\\sin^{-1}u]_{-1}^{1}",
          "I=\\sqrt2\\left(\\frac\\pi2+\\frac\\pi2\\right)",
          "I=\\pi\\sqrt2"
        ]
      }
    ]
  },
  "g12-ch9-example-9.14": {
    "diagram": null,
    "planEn": "The floor of x squared changes whenever x squared crosses an integer. Find those crossing points first; the integral is then a sum of rectangle areas shown in the step graph.",
    "planTa": "x-இன் வர்க்கம் ஒரு முழுஎண்ணைக் கடக்கும்போது அதன் மீப்பெரு முழுஎண் மதிப்பு மாறும். முதலில் அப்புள்ளிகளைக் காண்க; பின்னர் படிக்கட்டு வரைபடத்திலுள்ள செவ்வகப் பரப்புகளைச் சேர்க்க.",
    "checkEn": "The nonzero rectangle widths are «\\sqrt2-1» and «3/2-\\sqrt2», with heights one and two. Their area is about 0.58579, positive and below one; isolated jump values do not affect it.",
    "checkTa": "பூச்சியமற்ற செவ்வகங்களின் அகலங்கள் «\\sqrt2-1», «3/2-\\sqrt2»; உயரங்கள் ஒன்று, இரண்டு. அவற்றின் பரப்பு சுமார் 0.58579; இது நேர்மமாகவும் ஒன்றைவிடக் குறைவாகவும் உள்ளது. தனித்த தாவல் புள்ளிகளின் மதிப்புகள் பரப்பை மாற்றாது.",
    "steps": [
      {
        "m": 1,
        "en": "Since the largest square is 9/4, only the levels zero, one and two occur. The jumps are at x=1 and x=√2.",
        "ta": "மிகப்பெரிய வர்க்கம் 9/4 என்பதால் பூச்சியம், ஒன்று, இரண்டு ஆகிய மதிப்புகள் மட்டுமே வருகின்றன. x=1 மற்றும் x=√2-இல் தாவல்கள் ஏற்படும்.",
        "math": [
          "\\lfloor x^2\\rfloor=0\\quad(0\\le x<1)",
          "\\lfloor x^2\\rfloor=1\\quad(1\\le x<\\sqrt2)",
          "\\lfloor x^2\\rfloor=2\\quad(\\sqrt2\\le x\\le3/2)"
        ]
      },
      {
        "m": 1,
        "en": "Integrate each constant height over its own interval.",
        "ta": "ஒவ்வொரு மாறிலி உயரத்தையும் அதற்குரிய இடைவெளியில் தொகையிடுக.",
        "math": [
          "A_0=\\int_0^1 0\\,dx=0",
          "A_1=\\int_1^{\\sqrt2}1\\,dx=\\sqrt2-1",
          "A_2=\\int_{\\sqrt2}^{3/2}2\\,dx=3-2\\sqrt2"
        ]
      },
      {
        "m": 1,
        "en": "Add the three contributions and simplify.",
        "ta": "மூன்று பகுதிகளின் மதிப்புகளையும் கூட்டிச் சுருக்குக.",
        "math": [
          "I=A_0+A_1+A_2",
          "I=(\\sqrt2-1)+(3-2\\sqrt2)",
          "I=2-\\sqrt2"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.15": {
    "diagram": null,
    "planEn": "The absolute value changes its rule where x+3 becomes zero. Split at that point, integrate the two straight-line pieces, and add their nonnegative areas.",
    "planTa": "x+3 பூச்சியமாகும் இடத்தில் தனிமதிப்பின் விதி மாறுகிறது. அப்புள்ளியில் பிரித்து இரு நேர்கோட்டுப் பகுதிகளையும் தொகையிட்டு அவற்றின் எதிர்மமற்ற பரப்புகளைச் சேர்க்க.",
    "checkEn": "The graph gives two right triangles. Their base-height pairs are (1,1) and (7,7), so their total area is «(1^2+7^2)/2=25», independently confirming the integration.",
    "checkTa": "வரைபடத்தில் இரு செங்கோண முக்கோணங்கள் உள்ளன. அவற்றின் அடி-உயர இணைகள் (1,1), (7,7); எனவே மொத்தப் பரப்பு «(1^2+7^2)/2=25». இது தொகையிடலைத் தனியாக உறுதிப்படுத்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Solve for the sign-change point and write the absolute value without bars on each side.",
        "ta": "குறி மாறும் புள்ளியைக் கண்டு அதன் இருபுறமும் தனிமதிப்புக் குறிகளை நீக்கி எழுதுக.",
        "math": [
          "x+3=0\\Rightarrow x=-3",
          "|x+3|=-x-3\\quad(x<-3)",
          "|x+3|=x+3\\quad(x\\ge-3)"
        ]
      },
      {
        "m": 1,
        "en": "Find each part separately. The first interval has length one; the second has length seven.",
        "ta": "ஒவ்வொரு பகுதியையும் தனியாகக் காண்க. முதல் இடைவெளியின் நீளம் ஒன்று; இரண்டாவது இடைவெளியின் நீளம் ஏழு.",
        "math": [
          "L=\\int_{-4}^{-3}(-x-3)\\,dx",
          "L=\\left[-\\frac{x^2}{2}-3x\\right]_{-4}^{-3}=\\frac12",
          "R=\\int_{-3}^{4}(x+3)\\,dx",
          "R=\\left[\\frac{x^2}{2}+3x\\right]_{-3}^{4}=\\frac{49}{2}"
        ]
      },
      {
        "m": 1,
        "en": "Add the two parts of the original integral.",
        "ta": "அசல் தொகையின் இரு பகுதிகளையும் கூட்டுக.",
        "math": [
          "I=L+R=\\frac12+\\frac{49}{2}",
          "\\int_{-4}^{4}|x+3|\\,dx=25"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "July 2026",
      "question": "34",
      "marks": 3
    }
  },
  "g12-ch9-example-9.16": {
    "diagram": null,
    "planEn": "Use the tangent of half the angle to replace sine and dx by rational expressions. The resulting quadratic factors, so partial fractions finish the calculation.",
    "planTa": "சைனையும் dx-ஐயும் விகிதமுறு கோவைகளாக மாற்ற அரைக்கோண டேன்ஜன்டைப் பயன்படுத்துக. கிடைக்கும் இருபடிக் கோவையைக் காரணிப்படுத்தி பகுதிப்பின்னங்களால் கணக்கிடுக.",
    "checkEn": "The derivative of «\\frac13\\log[(2t+1)/(t+2)]» is «1/[(2t+1)(t+2)]». At «t=1» the logarithm is zero; at «t=0» it is «-\\log2/3», giving a positive result.",
    "checkTa": "«\\frac13\\log[(2t+1)/(t+2)]»-இன் வகைக்கெழு «1/[(2t+1)(t+2)]». «t=1»-இல் மடக்கை பூச்சியம்; «t=0»-இல் மதிப்பு «-\\log2/3». எனவே விடை நேர்மமாக அமைகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Introduce the half-angle variable and record both identities needed for substitution.",
        "ta": "அரைக்கோண மாறியை அறிமுகப்படுத்தி பிரதியீட்டிற்குத் தேவையான இரு முற்றொருமைகளையும் எழுதுக.",
        "math": [
          "t=\\tan\\frac x2",
          "\\sin x=\\frac{2t}{1+t^2}",
          "dx=\\frac{2\\,dt}{1+t^2}",
          "x:0\\to\\pi/2\\quad\\Rightarrow\\quad t:0\\to1"
        ]
      },
      {
        "m": 1,
        "en": "Substitute and cancel the common factor. The denominator becomes a quadratic.",
        "ta": "பிரதியிட்டுப் பொதுக் காரணியைச் சுருக்குக. பகுதி இருபடிக் கோவையாக மாறும்.",
        "math": [
          "I=\\int_0^1\\frac{2\\,dt}{4(1+t^2)+10t}",
          "I=\\int_0^1\\frac{dt}{2t^2+5t+2}"
        ]
      },
      {
        "m": 1,
        "en": "Factor the quadratic and split it into two simple fractions.",
        "ta": "இருபடிக் கோவையைக் காரணிப்படுத்தி இரு எளிய பின்னங்களாகப் பிரிக்க.",
        "math": [
          "2t^2+5t+2=(2t+1)(t+2)",
          "\\frac1{(2t+1)(t+2)}=\\frac13\\left(\\frac2{2t+1}-\\frac1{t+2}\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Integrate each fraction. Both logarithm arguments are positive on [0,1].",
        "ta": "ஒவ்வொரு பின்னத்தையும் தொகையிடுக. [0,1]-இல் இரு மடக்கைகளுக்குள்ள கோவைகளும் நேர்மமானவை.",
        "math": [
          "I=\\frac13\\left[\\log(2t+1)-\\log(t+2)\\right]_0^1",
          "I=\\frac13\\left[\\log\\frac{2t+1}{t+2}\\right]_0^1"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the ratio at each endpoint and subtract.",
        "ta": "ஒவ்வொரு எல்லையிலும் விகிதத்தை மதிப்பிட்டுக் கழிக்க.",
        "math": [
          "I=\\frac13\\left(\\log1-\\log\\frac12\\right)",
          "I=\\frac13\\log2"
        ]
      }
    ]
  },
  "g12-ch9-example-9.17": {
    "diagram": null,
    "planEn": "Rewrite the fourth powers using the double-angle identity. This reveals a denominator involving cos 2x, whose derivative is already present in the numerator.",
    "planTa": "இரட்டைக்கோண முற்றொருமையால் நான்காம் அடுக்குகளை மாற்றுக. அப்போது பகுதியில் cos 2x தோன்றும்; அதன் வகைக்கெழு ஏற்கனவே தொகுதியில் உள்ளது.",
    "checkEn": "The derivative of «-\\tan^{-1}(\\cos2x)» equals «2\\sin2x/(1+\\cos^22x)», the simplified integrand. Its endpoint difference is «0-(-\\pi/4)=\\pi/4».",
    "checkTa": "«-\\tan^{-1}(\\cos2x)»-இன் வகைக்கெழு «2\\sin2x/(1+\\cos^22x)»; இதுவே சுருக்கிய சார்பு. அதன் எல்லை மதிப்புகளின் வேறுபாடு «0-(-\\pi/4)=\\pi/4».",
    "steps": [
      {
        "m": 1,
        "en": "Expand the square of the identity sin²x+cos²x=1, then replace sin²2x by 1−cos²2x.",
        "ta": "sin²x+cos²x=1 என்ற முற்றொருமையை வர்க்கப்படுத்தி விரிக்க; பின்னர் sin²2x-க்கு பதிலாக 1−cos²2x இடுக.",
        "math": [
          "\\sin^4x+\\cos^4x=1-2\\sin^2x\\cos^2x",
          "\\sin^4x+\\cos^4x=\\frac{1+\\cos^22x}{2}"
        ]
      },
      {
        "m": 1,
        "en": "Set u=cos 2x. The minus sign in du is removed when the limits are reversed.",
        "ta": "u=cos 2x என எடுக்க. எல்லைகளை மாற்றி எழுதும்போது du-இன் எதிர்மக் குறி நீங்கும்.",
        "math": [
          "u=\\cos2x,\\quad du=-2\\sin2x\\,dx",
          "x=0\\Rightarrow u=1",
          "x=\\pi/4\\Rightarrow u=0",
          "I=-\\int_1^0\\frac{du}{1+u^2}=\\int_0^1\\frac{du}{1+u^2}"
        ]
      },
      {
        "m": 1,
        "en": "Use the standard inverse-tangent integral.",
        "ta": "நேர்மாறு டேன்ஜன்ட் தொகை வாய்பாட்டைப் பயன்படுத்துக.",
        "math": [
          "I=[\\tan^{-1}u]_0^1",
          "I=\\frac\\pi4"
        ]
      }
    ]
  },
  "g12-ch9-example-9.18": {
    "diagram": null,
    "planEn": "With a and b positive, the denominator never vanishes. Divide numerator and denominator by cosine squared so that the substitution tan x gives a standard quadratic denominator.",
    "planTa": "a, b நேர்மமாக இருப்பதால் பகுதி பூச்சியமாகாது. தொகுதி மற்றும் பகுதியை கோசைன் வர்க்கத்தால் வகுத்து, tan x பிரதியீட்டால் அறிந்த இருபடிப் பகுதியைப் பெறுக.",
    "checkEn": "If «a=b», the original denominator is the constant «a^2». The result becomes «\\pi/(4a^2)», exactly the interval length divided by that constant.",
    "checkTa": "«a=b» எனில் அசல் பகுதி «a^2» என்ற மாறிலியாகும். விடை «\\pi/(4a^2)» ஆகிறது; இது இடைவெளியின் நீளத்தை அம்மாறிலியால் வகுத்த மதிப்பே.",
    "steps": [
      {
        "m": 1,
        "en": "Cosine is nonzero on the interval, so divide by its square and introduce the tangent variable.",
        "ta": "இடைவெளியில் கோசைன் பூச்சியமற்றதால் அதன் வர்க்கத்தால் வகுத்து டேன்ஜன்ட் மாறியை அறிமுகப்படுத்துக.",
        "math": [
          "I=\\int_0^{\\pi/4}\\frac{\\sec^2x}{a^2\\tan^2x+b^2}\\,dx",
          "u=\\tan x,\\quad du=\\sec^2x\\,dx",
          "u:0\\to1"
        ]
      },
      {
        "m": 1,
        "en": "Scale the quadratic denominator to the inverse-tangent form. Positivity of a and b fixes the prefactor.",
        "ta": "இருபடிப் பகுதியை நேர்மாறு டேன்ஜன்ட் வடிவிற்கு அளவுமாற்றம் செய்க. a, b-இன் நேர்மத் தன்மை முன்காரணியை உறுதி செய்கிறது.",
        "math": [
          "I=\\int_0^1\\frac{du}{a^2u^2+b^2}",
          "\\int\\frac{du}{a^2u^2+b^2}=\\frac1{ab}\\tan^{-1}\\frac{au}{b}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate between zero and one.",
        "ta": "பூச்சியம் மற்றும் ஒன்றுக்கு இடையில் மதிப்பிடுக.",
        "math": [
          "I=\\frac1{ab}\\left[\\tan^{-1}\\frac{au}{b}\\right]_0^1",
          "I=\\frac1{ab}\\tan^{-1}\\frac ab"
        ]
      }
    ]
  },
  "g12-ch9-example-9.19": {
    "diagram": null,
    "planEn": "Combine sine plus cosine into a shifted cosine. A reflected angle changes the integral into the standard secant integral.",
    "planTa": "சைன் கூட்டல் கோசைனை நகர்த்தப்பட்ட கோசைனாக எழுதுக. கோணத்தைப் பிரதிபலிக்கும் பிரதியீடு தொகையை அறிந்த sec தொகையாக மாற்றும்.",
    "checkEn": "The derivative of «\\log(\\sec u+\\tan u)» is «\\sec u». Also the original denominator lies between one and «\\sqrt2», so the result lies between «\\pi/(4\\sqrt2)» and «\\pi/4», as the final value does.",
    "checkTa": "«\\log(\\sec u+\\tan u)»-இன் வகைக்கெழு «\\sec u». அசல் பகுதி ஒன்று மற்றும் «\\sqrt2»-க்கு இடையில் உள்ளதால் விடை «\\pi/(4\\sqrt2)», «\\pi/4»-க்கு இடையில் இருக்க வேண்டும்; இறுதி மதிப்பும் அவ்வாறே உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the cosine subtraction identity to express the sum as a single trigonometric function.",
        "ta": "கோசைன் வேறுபாட்டு முற்றொருமையால் கூட்டலை ஒற்றை முக்கோணவியல் சார்பாக எழுதுக.",
        "math": [
          "\\sin x+\\cos x=\\sqrt2\\cos\\left(\\frac\\pi4-x\\right)",
          "I=\\frac1{\\sqrt2}\\int_0^{\\pi/4}\\sec\\left(\\frac\\pi4-x\\right)dx"
        ]
      },
      {
        "m": 1,
        "en": "Reflect the angle. Reversing the new limits cancels the minus sign from dx.",
        "ta": "கோணத்தைப் பிரதிபலிக்க. புதிய எல்லைகளை மாற்றி எழுதுவதால் dx-இலுள்ள எதிர்மக் குறி நீங்கும்.",
        "math": [
          "u=\\frac\\pi4-x,\\quad dx=-du",
          "I=\\frac1{\\sqrt2}\\int_0^{\\pi/4}\\sec u\\,du"
        ]
      },
      {
        "m": 1,
        "en": "Apply the secant antiderivative and substitute the two endpoints.",
        "ta": "sec-இன் எதிர்வகைக்கெழுவைப் பயன்படுத்தி இரு எல்லைகளையும் பிரதியிடுக.",
        "math": [
          "I=\\frac1{\\sqrt2}[\\log(\\sec u+\\tan u)]_0^{\\pi/4}",
          "I=\\frac1{\\sqrt2}[\\log(\\sqrt2+1)-\\log1]",
          "I=\\frac1{\\sqrt2}\\log(\\sqrt2+1)"
        ]
      }
    ]
  },
  "g12-ch9-example-9.20": {
    "diagram": null,
    "planEn": "Assume the composed function is integrable. Split the interval into equal halves and reflect the second half; sine has the same value at reflected points.",
    "planTa": "இணைப்புச் சார்பு தொகையிடத்தக்கது எனக் கொள்க. இடைவெளியை இரு சமப் பகுதிகளாகப் பிரித்து இரண்டாம் பகுதியைப் பிரதிபலிக்க; பிரதிபலித்த புள்ளிகளில் சைன் மதிப்பு சமமாகும்.",
    "checkEn": "The needed symmetry is «\\sin(\\pi-u)=\\sin u», so it holds for every integrable composition «g(\\sin x)». For «g(t)=1» the two sides both equal «\\pi»; no assumption that g is even is needed.",
    "checkTa": "தேவையான சமச்சீர் «\\sin(\\pi-u)=\\sin u» ஆகும். ஆகவே தொகையிடத்தக்க எல்லா «g(\\sin x)»-க்கும் முடிவு பொருந்தும். «g(t)=1» எனில் இருபுறமும் «\\pi»; g இரட்டைப்படைச் சார்பாக இருக்க வேண்டியதில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Name the two halves of the integral.",
        "ta": "தொகையின் இரு பாதிகளுக்கும் பெயரிடுக.",
        "math": [
          "A=\\int_0^{\\pi/2}g(\\sin x)\\,dx",
          "B=\\int_{\\pi/2}^{\\pi}g(\\sin x)\\,dx",
          "I=A+B"
        ]
      },
      {
        "m": 1,
        "en": "In the second half use x=π−u. The reflected sine equals sin u and the new interval is the first half.",
        "ta": "இரண்டாம் பாதியில் x=π−u எனப் பிரதியிடுக. பிரதிபலித்த சைன் sin u-க்குச் சமம்; புதிய இடைவெளி முதல் பாதியாகும்.",
        "math": [
          "x=\\pi-u,\\quad dx=-du",
          "B=\\int_0^{\\pi/2}g(\\sin(\\pi-u))\\,du",
          "B=\\int_0^{\\pi/2}g(\\sin u)\\,du=A"
        ]
      },
      {
        "m": 1,
        "en": "Replace the second half by the equal first half to obtain the required identity.",
        "ta": "இரண்டாம் பாதிக்கு பதிலாகச் சமமான முதல் பாதியை வைத்து வேண்டிய முற்றொருமையைப் பெறுக.",
        "math": [
          "I=A+A=2A",
          "\\int_0^\\pi g(\\sin x)\\,dx=2\\int_0^{\\pi/2}g(\\sin x)\\,dx"
        ]
      }
    ]
  },
  "g12-ch9-example-9.21": {
    "diagram": null,
    "planEn": "Reflection about the midpoint removes the factor x after two copies of the integral are added. The remaining integral can then be halved by sine symmetry and evaluated with a half-angle identity.",
    "planTa": "நடுப்புள்ளியைப் பொறுத்த பிரதிபலிப்புக்குப் பின் இரு தொகைகளையும் சேர்த்தால் x காரணி நீங்கும். மீதித் தொகையை சைன் சமச்சீரால் பாதியாக்கி அரைக்கோண முற்றொருமையால் மதிப்பிடலாம்.",
    "checkEn": "The denominator factor «1/(1+\\sin x)» is symmetric about «\\pi/2», so its weighted mean of x is «\\pi/2». Its total integral is 2, giving «I=(\\pi/2)\\cdot2=\\pi».",
    "checkTa": "«1/(1+\\sin x)» என்ற காரணி «\\pi/2»-ஐப் பொறுத்துச் சமச்சீரானது; எனவே அதனால் எடையிடப்பட்ட x-இன் சராசரி «\\pi/2». அதன் மொத்தத் தொகை 2 என்பதால் «I=(\\pi/2)\\cdot2=\\pi».",
    "steps": [
      {
        "m": 1,
        "en": "Reflect x to π−x. The denominator remains unchanged while the numerator becomes π−x.",
        "ta": "x-க்கு பதிலாக π−x எனப் பிரதிபலிக்க. பகுதி மாறாமல் இருக்க, தொகுதி π−x ஆகிறது.",
        "math": [
          "I=\\int_0^\\pi\\frac{x}{1+\\sin x}\\,dx",
          "I=\\int_0^\\pi\\frac{\\pi-x}{1+\\sin x}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Add the two equal integrals. Define J for the remaining integral without x.",
        "ta": "சமமான இரு தொகைகளையும் கூட்டுக. x இல்லாத மீதித் தொகையை J எனக் குறிக்க.",
        "math": [
          "J=\\int_0^\\pi\\frac{dx}{1+\\sin x}",
          "2I=\\pi J",
          "I=\\frac\\pi2J"
        ]
      },
      {
        "m": 1,
        "en": "The sine symmetry makes the two halves of J equal.",
        "ta": "சைன் சமச்சீரால் J-இன் இரு பாதிகளும் சமமாகின்றன.",
        "math": [
          "J=2K",
          "K=\\int_0^{\\pi/2}\\frac{dx}{1+\\sin x}"
        ]
      },
      {
        "m": 1,
        "en": "Reflect the half-interval to replace sine by cosine, then apply the half-angle identity.",
        "ta": "அரை இடைவெளியைப் பிரதிபலித்து சைனை கோசைனாக மாற்றி, அரைக்கோண முற்றொருமையைப் பயன்படுத்துக.",
        "math": [
          "K=\\int_0^{\\pi/2}\\frac{du}{1+\\cos u}",
          "1+\\cos u=2\\cos^2(u/2)",
          "K=\\left[\\tan\\frac u2\\right]_0^{\\pi/2}=1"
        ]
      },
      {
        "m": 1,
        "en": "Return through J to the original integral I.",
        "ta": "J-இன் மதிப்பைக் கொண்டு அசல் தொகை I-ஐக் காண்க.",
        "math": [
          "J=2K=2",
          "I=\\frac\\pi2\\times2",
          "I=\\pi"
        ]
      }
    ]
  },
  "g12-ch9-example-9.22": {
    "diagram": null,
    "planEn": "Assume g(cos x) is integrable. Reflect the second half of the full period onto the first; cosine is unchanged by this reflection.",
    "planTa": "g(cos x) தொகையிடத்தக்கது எனக் கொள்க. முழுச் சுழற்சியின் இரண்டாம் பாதியை முதல் பாதிக்கு பிரதிபலிக்க; இப்பிரதிபலிப்பில் கோசைன் மாறாது.",
    "checkEn": "The identity uses «\\cos(2\\pi-u)=\\cos u». With «g(t)=t^2», both sides are «\\pi», giving a concrete check of the factor two.",
    "checkTa": "இம்முற்றொருமை «\\cos(2\\pi-u)=\\cos u» என்பதைப் பயன்படுத்துகிறது. «g(t)=t^2» எனில் இருபுறமும் «\\pi»; இது இரண்டு என்ற காரணியை ஒரு குறிப்பிட்ட எடுத்துக்காட்டில் சரிபார்க்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Split at π, the midpoint of the interval.",
        "ta": "இடைவெளியின் நடுப்புள்ளியான π-இல் பிரிக்க.",
        "math": [
          "A=\\int_0^\\pi g(\\cos x)\\,dx",
          "B=\\int_\\pi^{2\\pi}g(\\cos x)\\,dx",
          "I=A+B"
        ]
      },
      {
        "m": 1,
        "en": "For B set x=2π−u. The new bounds run from π to zero before reversing them.",
        "ta": "B-இல் x=2π−u எனப் பிரதியிடுக. எல்லைகளை மாற்றி எழுதும்முன் புதிய எல்லைகள் π முதல் பூச்சியம் வரை செல்கின்றன.",
        "math": [
          "x=2\\pi-u,\\quad dx=-du",
          "B=\\int_0^\\pi g(\\cos(2\\pi-u))\\,du",
          "B=\\int_0^\\pi g(\\cos u)\\,du=A"
        ]
      },
      {
        "m": 1,
        "en": "Add the equal halves to prove the required result.",
        "ta": "சமமான இரு பாதிகளையும் கூட்டி வேண்டிய முடிவை நிறுவுக.",
        "math": [
          "I=2A",
          "\\int_0^{2\\pi}g(\\cos x)\\,dx=2\\int_0^\\pi g(\\cos x)\\,dx"
        ]
      }
    ]
  },
  "g12-ch9-example-9.23": {
    "diagram": null,
    "planEn": "Assume f is integrable over the intervals in the question. The relation says that shifting the input by a leaves the function unchanged. Shift the second interval onto the first.",
    "planTa": "வினாவிலுள்ள இடைவெளிகளில் f தொகையிடத்தக்கது எனக் கொள்க. உள்ளீட்டை a அளவு நகர்த்தினாலும் சார்பு மாறாது எனக் கொடுக்கப்பட்டுள்ளது. இரண்டாம் இடைவெளியை முதல் இடைவெளிக்கு நகர்த்துக.",
    "checkEn": "This proof uses translation by a. The values repeat after that shift, so both adjacent intervals have equal integrals; no reflection or even-function assumption is required.",
    "checkTa": "இந்நிறுவல் a அளவு நகர்த்தலைப் பயன்படுத்துகிறது. அந்த நகர்வுக்குப் பிறகு சார்பு மதிப்புகள் மீண்டும் வருவதால் அடுத்தடுத்த இரு இடைவெளிகளின் தொகைகளும் சமம்; பிரதிபலிப்போ இரட்டைப்படை நிபந்தனையோ தேவையில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Split the full integral at a.",
        "ta": "முழுத் தொகையை a-இல் பிரிக்க.",
        "math": [
          "A=\\int_0^a f(x)\\,dx",
          "B=\\int_a^{2a}f(x)\\,dx",
          "I=A+B"
        ]
      },
      {
        "m": 1,
        "en": "Shift the second interval by setting x=a+u. Use the given repeated-value property.",
        "ta": "x=a+u எனப் பிரதியிட்டு இரண்டாம் இடைவெளியை நகர்த்துக. கொடுக்கப்பட்ட மீளும் மதிப்புப் பண்பைப் பயன்படுத்துக.",
        "math": [
          "x=a+u,\\quad dx=du",
          "B=\\int_0^a f(a+u)\\,du",
          "f(a+u)=f(u)",
          "B=\\int_0^a f(u)\\,du=A"
        ]
      },
      {
        "m": 1,
        "en": "The two adjacent integrals are equal, so their sum is twice the first.",
        "ta": "அடுத்தடுத்த இரு தொகைகளும் சமம்; எனவே அவற்றின் கூட்டல் முதல் தொகையின் இருமடங்காகும்.",
        "math": [
          "I=A+A=2A",
          "\\int_0^{2a}f(x)\\,dx=2\\int_0^a f(x)\\,dx"
        ]
      }
    ]
  },
  "g12-ch9-example-9.24": {
    "diagram": null,
    "planEn": "The limits are symmetric about zero. Check whether the integrand is odd before using integration by parts; odd symmetry makes the two signed areas cancel.",
    "planTa": "எல்லைகள் பூச்சியத்தைப் பொறுத்துச் சமச்சீராக உள்ளன. பகுதித் தொகையிடுவதற்கு முன் சார்பு ஒற்றைப்படையா எனச் சோதிக்க; ஒற்றைப்படைச் சமச்சீரால் குறியிட்ட இரு பரப்புகளும் ஒன்றையொன்று நீக்கும்.",
    "checkEn": "An independent antiderivative is «F(x)=x\\sin x+\\cos x». At both endpoints its value is «\\pi/2», so the endpoint difference is indeed zero.",
    "checkTa": "தனியான சரிபார்ப்புக்கு «F(x)=x\\sin x+\\cos x» என்ற எதிர்வகைக்கெழுவைப் பயன்படுத்தலாம். இரு எல்லைகளிலும் அதன் மதிப்பு «\\pi/2» என்பதால் வேறுபாடு பூச்சியம்.",
    "steps": [
      {
        "m": 1,
        "en": "Cosine is even, while the factor x changes sign. Their product is odd.",
        "ta": "கோசைன் இரட்டைப்படைச் சார்பு; x காரணி குறி மாறுகிறது. எனவே அவற்றின் பெருக்கல் ஒற்றைப்படைச் சார்பு.",
        "math": [
          "f(x)=x\\cos x",
          "f(-x)=(-x)\\cos(-x)",
          "f(-x)=-x\\cos x=-f(x)"
        ]
      },
      {
        "m": 1,
        "en": "Apply the zero-integral property for a continuous odd function over symmetric bounds.",
        "ta": "சமச்சீர் எல்லைகளுக்கிடையில் தொடர்ச்சியான ஒற்றைப்படைச் சார்பின் தொகை பூச்சியம் என்ற பண்பைப் பயன்படுத்துக.",
        "math": [
          "\\int_{-c}^{c}f(x)\\,dx=0\\quad(f\\text{ odd})",
          "\\int_{-\\pi/2}^{\\pi/2}x\\cos x\\,dx=0"
        ]
      }
    ]
  },
  "g12-ch9-example-9.25": {
    "diagram": null,
    "planEn": "The absolute value makes the exponential even. Double the integral over the positive half, where the absolute value can be removed directly.",
    "planTa": "தனிமதிப்பால் அடுக்குக்குறிச் சார்பு இரட்டைப்படையாகிறது. நேர்மப் பாதியின் தொகையை இருமடங்காக்குக; அங்கு தனிமதிப்புக் குறியை நேரடியாக நீக்கலாம்.",
    "checkEn": "On the negative half the function is «e^x», giving integral «1/2». On the positive half it is «e^{-x}», also giving «1/2»; the two halves total one.",
    "checkTa": "எதிர்மப் பாதியில் சார்பு «e^x»; அதன் தொகை «1/2». நேர்மப் பாதியில் சார்பு «e^{-x}»; அதன் தொகையும் «1/2». இரு பாதிகளின் கூட்டல் ஒன்று.",
    "steps": [
      {
        "m": 1,
        "en": "Verify even symmetry using the fact that |−x|=|x|.",
        "ta": "|−x|=|x| என்பதால் இரட்டைப்படைச் சமச்சீரைச் சரிபார்க்க.",
        "math": [
          "f(x)=e^{-|x|}",
          "f(-x)=e^{-|-x|}=e^{-|x|}=f(x)"
        ]
      },
      {
        "m": 1,
        "en": "Double the positive-half integral. There |x| equals x.",
        "ta": "நேர்மப் பாதியின் தொகையை இருமடங்காக்குக. அங்கு |x| என்பது x-க்குச் சமம்.",
        "math": [
          "I=2\\int_0^{\\log2}e^{-x}\\,dx",
          "I=2[-e^{-x}]_0^{\\log2}"
        ]
      },
      {
        "m": 1,
        "en": "Use the inverse relation between the exponential and natural logarithm.",
        "ta": "அடுக்குக்குறிச் சார்புக்கும் இயற்கை மடக்கைக்கும் உள்ள நேர்மாறு உறவைப் பயன்படுத்துக.",
        "math": [
          "e^{-\\log2}=\\frac12",
          "I=2\\left(1-\\frac12\\right)",
          "I=1"
        ]
      }
    ]
  },
  "g12-ch9-example-9.26": {
    "diagram": null,
    "planEn": "Assume the denominator is nonzero and the quotient is integrable on the interval. Reflect x to a−x so the two numerators become complementary; adding the two forms removes f entirely.",
    "planTa": "பகுதி பூச்சியமற்றதாகவும் பின்னச் சார்பு இடைவெளியில் தொகையிடத்தக்கதாகவும் உள்ளது எனக் கொள்க. x-க்கு பதிலாக a−x எனப் பிரதிபலித்தால் இரு தொகுதிகளும் ஒன்றுக்கொன்று துணையாகும்; இரு வடிவங்களைக் கூட்டினால் f முழுவதும் நீங்கும்.",
    "checkEn": "For any nonzero constant f the integrand is exactly «1/2», so its integral is «a/2». The reflection proof extends this result to all admissible f; a zero denominator cannot simply be cancelled.",
    "checkTa": "f பூச்சியமற்ற மாறிலி எனில் தொகையிடப்படும் சார்பு துல்லியமாக «1/2»; அதன் தொகை «a/2». பிரதிபலிப்பு நிறுவல் இதை நிபந்தனைகளுக்கு உட்பட்ட எல்லா f-க்கும் நீட்டிக்கிறது; பூச்சியப் பகுதியைச் சுருக்க முடியாது.",
    "steps": [
      {
        "m": 1,
        "en": "Name the denominator D(x). Reflection leaves this denominator unchanged.",
        "ta": "பகுதியை D(x) எனக் குறிக்க. பிரதிபலிப்பில் இப்பகுதி மாறாமல் இருக்கும்.",
        "math": [
          "D(x)=f(x)+f(a-x)\\ne0",
          "D(a-x)=D(x)",
          "I=\\int_0^a\\frac{f(x)}{D(x)}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Use x=a−u and reverse the transformed limits. Rename the integration variable after the substitution.",
        "ta": "x=a−u எனப் பிரதியிட்டு மாற்றப்பட்ட எல்லைகளைத் திருப்பி எழுதுக. பிரதியீட்டிற்குப் பிறகு தொகையிடும் மாறிக்கு மீண்டும் x எனப் பெயரிடலாம்.",
        "math": [
          "I=\\int_0^a\\frac{f(a-u)}{D(u)}\\,du",
          "I=\\int_0^a\\frac{f(a-x)}{D(x)}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Add the equal integrals. The combined numerator equals the nonzero denominator, giving the integral of one over the stated bounds.",
        "ta": "சமமான இரு தொகைகளையும் கூட்டுக. இணைந்த தொகுதி பூச்சியமற்ற பகுதிக்குச் சமம்; எனவே கொடுக்கப்பட்ட எல்லைகளில் ஒன்றின் தொகையிடல் கிடைக்கும்.",
        "math": [
          "2I=\\int_0^a\\frac{f(x)+f(a-x)}{D(x)}\\,dx",
          "2I=\\int_0^a1\\,dx=a",
          "I=\\frac a2"
        ]
      }
    ]
  },
  "g12-ch9-example-9.27": {
    "diagram": null,
    "planEn": "Reflect the angle about the midpoint of the interval. The tangent subtraction formula turns the new logarithm into log 2 minus the original logarithm, so the integral can be solved algebraically.",
    "planTa": "இடைவெளியின் நடுப்புள்ளியைப் பொறுத்துக் கோணத்தைப் பிரதிபலிக்க. டேன்ஜன்ட் வேறுபாட்டு வாய்பாடு புதிய மடக்கையை log 2 கழித்தல் அசல் மடக்கையாக மாற்றும்; பின்னர் இயற்கணிதத்தால் தொகையைக் காணலாம்.",
    "checkEn": "The reflected pair of integrand values always sums to «\\log2». Its average is therefore «\\log2/2» across an interval of length «\\pi/4», yielding «\\pi\\log2/8». All logarithm arguments are positive here.",
    "checkTa": "பிரதிபலித்த புள்ளிகளின் சார்பு மதிப்புகளின் கூட்டல் எப்போதும் «\\log2». எனவே «\\pi/4» நீள இடைவெளியில் சராசரி «\\log2/2»; இதனால் «\\pi\\log2/8» கிடைக்கிறது. இங்கு மடக்கைகளுக்குள்ள கோவைகள் அனைத்தும் நேர்மமானவை.",
    "steps": [
      {
        "m": 1,
        "en": "Name the original integral and reflect x to π/4−x. The bounds return to the same interval after reversal.",
        "ta": "அசல் தொகையை I எனக் குறித்துப் பின்னர் x-ஐ π/4−x ஆகப் பிரதிபலிக்க. எல்லைகளைத் திருப்பி எழுதினால் மீண்டும் அதே இடைவெளி கிடைக்கும்.",
        "math": [
          "I=\\int_0^{\\pi/4}\\log(1+\\tan x)\\,dx",
          "I=\\int_0^{\\pi/4}\\log\\left(1+\\tan\\left(\\frac\\pi4-x\\right)\\right)dx"
        ]
      },
      {
        "m": 1,
        "en": "Apply the tangent subtraction identity. On the interval its denominator 1+tan x is positive.",
        "ta": "டேன்ஜன்ட் வேறுபாட்டு முற்றொருமையைப் பயன்படுத்துக. இடைவெளியில் அதன் பகுதி 1+tan x நேர்மமானது.",
        "math": [
          "\\tan\\left(\\frac\\pi4-x\\right)=\\frac{1-\\tan x}{1+\\tan x}",
          "1+\\tan\\left(\\frac\\pi4-x\\right)=\\frac2{1+\\tan x}"
        ]
      },
      {
        "m": 1,
        "en": "Use the logarithm-of-a-quotient rule to separate the constant from the original integrand.",
        "ta": "வகுத்தலின் மடக்கை விதியால் மாறிலியை அசல் சார்பிலிருந்து பிரிக்க.",
        "math": [
          "\\log\\frac2{1+\\tan x}=\\log2-\\log(1+\\tan x)",
          "I=\\int_0^{\\pi/4}[\\log2-\\log(1+\\tan x)]\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "The constant integrates to its value times the interval length. The second integral is I again.",
        "ta": "மாறிலியின் தொகை அதன் மதிப்பு பெருக்கல் இடைவெளி நீளமாகும். இரண்டாம் தொகை மீண்டும் I ஆகும்.",
        "math": [
          "I=\\frac\\pi4\\log2-I",
          "2I=\\frac\\pi4\\log2"
        ]
      },
      {
        "m": 1,
        "en": "Divide by two to obtain the stated value.",
        "ta": "இரண்டால் வகுத்துக் கொடுக்கப்பட்ட மதிப்பைப் பெறுக.",
        "math": [
          "I=\\frac\\pi8\\log2"
        ]
      }
    ],
    "historical": {
      "session": "March 2026",
      "question": "42B",
      "marks": 5
    }
  },
  "g12-ch9-example-9.28": {
    "diagram": null,
    "planEn": "Reflection x→1−x shows that the two inverse-tangent terms have equal integrals. Evaluate just one by integration by parts and double it.",
    "planTa": "x→1−x பிரதிபலிப்பால் இரு நேர்மாறு டேன்ஜன்ட் உறுப்புகளின் தொகைகளும் சமம் எனத் தெரிகிறது. ஒன்றை மட்டும் பகுதித் தொகையிட்டு இருமடங்காக்குக.",
    "checkEn": "Differentiating «x\\tan^{-1}x-\\tfrac12\\log(1+x^2)» gives «\\tan^{-1}x», since the two rational terms cancel. The positive final value is consistent with both original terms being nonnegative.",
    "checkTa": "«x\\tan^{-1}x-\\tfrac12\\log(1+x^2)»-ஐ வகையிட்டால் இரு விகிதமுறு உறுப்புகள் நீங்கி «\\tan^{-1}x» கிடைக்கும். அசல் இரு உறுப்புகளும் எதிர்மமற்றதால் இறுதி நேர்ம மதிப்பு பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Substitute u=1−x in the second integral. It becomes a copy of the first.",
        "ta": "இரண்டாம் தொகையில் u=1−x எனப் பிரதியிடுக. அது முதல் தொகைக்குச் சமமாக மாறும்.",
        "math": [
          "\\int_0^1\\tan^{-1}(1-x)\\,dx=\\int_0^1\\tan^{-1}u\\,du",
          "J=\\int_0^1\\tan^{-1}x\\,dx",
          "I=2J"
        ]
      },
      {
        "m": 1,
        "en": "Integrate J by parts: differentiate the inverse tangent and integrate one.",
        "ta": "J-ஐ பகுதித் தொகையிடுக: நேர்மாறு டேன்ஜன்டை வகையிட்டு ஒன்றைத் தொகையிடுக.",
        "math": [
          "u=\\tan^{-1}x,\\quad dv=dx",
          "du=\\frac{dx}{1+x^2},\\quad v=x",
          "J=[x\\tan^{-1}x]_0^1-\\int_0^1\\frac{x}{1+x^2}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "The remaining numerator is half the derivative of its denominator, so use a logarithm.",
        "ta": "மீதிப் பின்னத்தின் தொகுதி, பகுதியின் வகைக்கெழுவில் பாதி என்பதால் மடக்கையைப் பயன்படுத்துக.",
        "math": [
          "\\int\\frac{x}{1+x^2}\\,dx=\\frac12\\log(1+x^2)",
          "J=\\frac\\pi4-\\frac12[\\log(1+x^2)]_0^1",
          "J=\\frac\\pi4-\\frac12\\log2"
        ]
      },
      {
        "m": 2,
        "en": "Double J to restore both terms from the question.",
        "ta": "வினாவிலுள்ள இரு உறுப்புகளையும் பெற J-ஐ இருமடங்காக்குக.",
        "math": [
          "I=2\\left(\\frac\\pi4-\\frac12\\log2\\right)",
          "I=\\frac\\pi2-\\log2"
        ]
      }
    ]
  },
  "g12-ch9-example-9.29": {
    "diagram": null,
    "planEn": "Reflect the interval about its midpoint: replacing x by 5 − x swaps the two square roots. Add the original and reflected integrals so their common denominator cancels.",
    "planTa": "இடைவெளியை அதன் நடுப்புள்ளியைப் பொறுத்துப் பிரதிபலிக்கவும்: x-க்கு பதிலாக 5 − x வைத்தால் இரு வர்க்கமூலங்களும் இடமாறும். மூலத் தொகையிடலையும் பிரதிபலித்த தொகையிடலையும் கூட்டினால் பொதுப் பகுதி சுருங்கும்.",
    "checkEn": "If «f(x)=\\sqrt{x}/(\\sqrt{x}+\\sqrt{5-x})», then «f(x)+f(5-x)=1». The paired average is «\\frac12» over an interval of length 1, confirming the integral «\\frac12».",
    "checkTa": "«f(x)=\\sqrt{x}/(\\sqrt{x}+\\sqrt{5-x})» எனில் «f(x)+f(5-x)=1». இணை மதிப்புகளின் சராசரி «\\frac12»; இடைவெளியின் நீளம் 1. எனவே தொகையிடல் மதிப்பு «\\frac12» என்பது உறுதியாகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the reflection rule on the interval from 2 to 3. The endpoint sum is 5.",
        "ta": "2 முதல் 3 வரையுள்ள இடைவெளியில் பிரதிபலிப்பு விதியைப் பயன்படுத்துக. எல்லைகளின் கூட்டுத்தொகை 5.",
        "math": [
          "I=\\int_2^3\\frac{\\sqrt{x}}{\\sqrt{x}+\\sqrt{5-x}}\\,dx",
          "x\\mapsto5-x",
          "I=\\int_2^3\\frac{\\sqrt{5-x}}{\\sqrt{x}+\\sqrt{5-x}}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Add the two equal integrals and divide by two.",
        "ta": "சமமான இரு தொகையிடல்களையும் கூட்டி இரண்டால் வகுக்கவும்.",
        "math": [
          "2I=\\int_2^3\\frac{\\sqrt{x}+\\sqrt{5-x}}{\\sqrt{x}+\\sqrt{5-x}}\\,dx",
          "2I=\\int_2^3 1\\,dx=3-2=1",
          "\\boxed{I=\\frac12}"
        ]
      }
    ],
    "historical": {
      "session": "July 2026",
      "question": "28",
      "marks": 2
    }
  },
  "g12-ch9-example-9.30": {
    "diagram": null,
    "planEn": "Assume «a>0», so the real exponential is defined throughout the interval. Reflect x to −x and add the paired integrals; the factors containing a cancel.",
    "planTa": "«a>0» என்க; அப்போது இடைவெளி முழுவதும் மெய் அடுக்குச் சார்பு வரையறுக்கப்படும். x-ஐ −x ஆகப் பிரதிபலித்து இணைத் தொகையிடல்களைக் கூட்டுக; a உள்ள காரணிகள் சுருங்கும்.",
    "checkEn": "At «a=1», the integrand is «\\cos^2x/2», whose integral on «[-\\pi,\\pi]» is «\\pi/2». For every positive a, «1/(1+a^x)+1/(1+a^{-x})=1», explaining why the answer is unchanged.",
    "checkTa": "«a=1» எனில் தொகைச் சார்பு «\\cos^2x/2»; «[-\\pi,\\pi]»-இல் அதன் தொகையிடல் «\\pi/2». ஒவ்வொரு நேர்ம a-க்கும் «1/(1+a^x)+1/(1+a^{-x})=1» என்பதால் விடை மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "Reflect the symmetric interval and use the evenness of cosine square.",
        "ta": "சமச்சீரான இடைவெளியைப் பிரதிபலித்து கோசைன் வர்க்கத்தின் இரட்டைப் படைப் பண்பைப் பயன்படுத்துக.",
        "math": [
          "I=\\int_{-\\pi}^{\\pi}\\frac{\\cos^2x}{1+a^x}\\,dx",
          "\\cos^2(-x)=\\cos^2x",
          "I=\\int_{-\\pi}^{\\pi}\\frac{a^x\\cos^2x}{1+a^x}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Add the two forms; the common denominator cancels. Then use even symmetry.",
        "ta": "இரு வடிவங்களையும் கூட்டுக; பொதுப் பகுதி சுருங்கும். பின்னர் இரட்டைப் படைச் சமச்சீரைப் பயன்படுத்துக.",
        "math": [
          "2I=\\int_{-\\pi}^{\\pi}\\cos^2x\\,dx",
          "2I=2\\int_0^\\pi\\cos^2x\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Reduce the cosine square and evaluate its antiderivative.",
        "ta": "கோசைன் வர்க்கத்தைக் குறைத்து அதன் எதிர்வகைக்கெழுவை மதிப்பிடுக.",
        "math": [
          "I=\\int_0^\\pi\\frac{1+\\cos2x}{2}\\,dx",
          "I=\\left[\\frac x2+\\frac{\\sin2x}{4}\\right]_0^\\pi",
          "\\boxed{I=\\frac\\pi2}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.31": {
    "diagram": null,
    "planEn": "Use integration by parts twice, differentiating the polynomial each time. The positive-integer condition on n makes the sine terms vanish at both endpoints.",
    "planTa": "ஒவ்வொரு முறையும் பல்லுறுப்பை வகையிட்டு இருமுறை பகுதித் தொகையிடுக. n மிகை முழு எண் என்பதால் இரு எல்லைகளிலும் சைன் உறுப்புகள் பூச்சியமாகும்.",
    "checkEn": "Differentiating F gives «F'(x)=x^2\\cos(nx)», so the endpoint difference is verified. The sign alternates with n: the formula gives «-2\\pi» at «n=1» and «\\pi/2» at «n=2».",
    "checkTa": "F-ஐ வகையிட்டால் «F'(x)=x^2\\cos(nx)» கிடைக்கிறது; எனவே எல்லை வேறுபாடு சரிபார்க்கப்படுகிறது. n-ஐப் பொறுத்து குறி மாறும்: «n=1»-இல் «-2\\pi», «n=2»-இல் «\\pi/2» கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Take the polynomial as u and integrate the cosine factor.",
        "ta": "பல்லுறுப்பை u ஆக எடுத்து கோசைன் காரணியைத் தொகையிடுக.",
        "math": [
          "n\\in\\mathbb Z,\\qquad n>0",
          "u=x^2,\\quad dv=\\cos(nx)\\,dx",
          "du=2x\\,dx,\\quad v=\\frac{\\sin(nx)}n"
        ]
      },
      {
        "m": 1,
        "en": "After the first integration by parts, a linear polynomial remains.",
        "ta": "முதல் பகுதித் தொகையிடலுக்குப் பிறகு நேரியல் பல்லுறுப்பு மீதமுள்ளது.",
        "math": [
          "\\int x^2\\cos(nx)\\,dx",
          "=\\frac{x^2\\sin(nx)}n-\\frac2nJ",
          "J=\\int x\\sin(nx)\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the remaining product by parts once more.",
        "ta": "மீதமுள்ள பெருக்கலை மீண்டும் ஒருமுறை பகுதித் தொகையிடுக.",
        "math": [
          "J=-\\frac{x\\cos(nx)}n+\\frac{\\sin(nx)}{n^2}"
        ]
      },
      {
        "m": 1,
        "en": "Combine the terms into an antiderivative and use the integer endpoint values.",
        "ta": "உறுப்புகளைச் சேர்த்து ஓர் எதிர்வகைக்கெழுவைப் பெற்று, முழு எண் நிபந்தனை தரும் எல்லை மதிப்புகளைப் பயன்படுத்துக.",
        "math": [
          "F(x)=\\frac{x^2\\sin(nx)}n+\\frac{2x\\cos(nx)}{n^2}",
          "\\qquad{}-\\frac{2\\sin(nx)}{n^3}",
          "\\sin(n\\pi)=0,\\qquad\\cos(n\\pi)=(-1)^n"
        ]
      },
      {
        "m": 1,
        "en": "The lower endpoint contributes zero. Subtract it from the upper endpoint.",
        "ta": "கீழ் எல்லை மதிப்பு பூச்சியம். அதனை மேல் எல்லை மதிப்பிலிருந்து கழிக்கவும்.",
        "math": [
          "F(0)=0,\\qquad F(\\pi)=\\frac{2\\pi(-1)^n}{n^2}",
          "\\boxed{I=\\frac{2\\pi(-1)^n}{n^2}}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.32": {
    "diagram": null,
    "planEn": "Apply repeated integration by parts to the cubic polynomial times the exponential. The fourth derivative is zero, so the expansion stops after four terms.",
    "planTa": "முப்படிப் பல்லுறுப்பும் அடுக்குச் சார்பும் உள்ள பெருக்கலுக்குத் தொடர்ச்சியாகப் பகுதித் தொகையிடுக. நான்காம் வகைக்கெழு பூச்சியம் என்பதால் நான்கு உறுப்புகளுக்குப் பிறகு விரிவு முடியும்.",
    "checkEn": "Write «F=e^{-2x}Q», where «Q=x^3+3x^2/2+x». The product rule gives «F'=e^{-2x}(Q'-2Q)», and «Q'-2Q=1+x-2x^3», exactly the original integrand factor.",
    "checkTa": "«Q=x^3+3x^2/2+x» எனக் கொண்டு «F=e^{-2x}Q» என எழுதுக. பெருக்கல் விதியால் «F'=e^{-2x}(Q'-2Q)»; மேலும் «Q'-2Q=1+x-2x^3». இது மூலத் தொகைச் சார்பின் காரணியே.",
    "steps": [
      {
        "m": 1,
        "en": "List the successive derivatives of the polynomial.",
        "ta": "பல்லுறுப்பின் அடுத்தடுத்த வகைக்கெழுக்களை எழுதுக.",
        "math": [
          "P=1+x-2x^3",
          "P'=1-6x^2,\\quad P''=-12x",
          "P'''=-12,\\quad P^{(4)}=0"
        ]
      },
      {
        "m": 1,
        "en": "Each integration of the exponential contributes another factor of −1/2.",
        "ta": "அடுக்குச் சார்பை ஒவ்வொரு முறை தொகையிடும்போதும் −1/2 என்ற மேலும் ஒரு காரணி கிடைக்கும்.",
        "math": [
          "v_1=-\\frac12e^{-2x},\\quad v_2=\\frac14e^{-2x}",
          "v_3=-\\frac18e^{-2x},\\quad v_4=\\frac1{16}e^{-2x}"
        ]
      },
      {
        "m": 1,
        "en": "Use the alternating signs in the repeated integration-by-parts formula.",
        "ta": "தொடர் பகுதித் தொகையிடல் சூத்திரத்தில் மாறிமாறி வரும் குறிகளைப் பயன்படுத்துக.",
        "math": [
          "F=Pv_1-P'v_2+P''v_3-P'''v_4",
          "F=e^{-2x}\\left(-\\frac P2-\\frac{P'}4-\\frac{P''}8-\\frac{P'''}{16}\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the derivatives and collect like powers of x.",
        "ta": "வகைக்கெழுக்களைப் பிரதியிட்டு x-இன் ஒத்த அடுக்குகளைச் சேர்க்கவும்.",
        "math": [
          "F(x)=e^{-2x}\\left(x^3+\\frac32x^2+x\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the antiderivative at 1 and 0.",
        "ta": "1 மற்றும் 0-இல் எதிர்வகைக்கெழுவை மதிப்பிடுக.",
        "math": [
          "F(1)=e^{-2}\\left(1+\\frac32+1\\right)",
          "F(0)=0",
          "\\boxed{I=\\frac7{2e^2}}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.33": {
    "diagram": null,
    "planEn": "Use two integrations by parts. Keep the lower-endpoint cosine term: it is nonzero and cancels the corresponding constant at the upper endpoint.",
    "planTa": "இருமுறை பகுதித் தொகையிடுக. கீழ் எல்லையின் கோசைன் உறுப்பை விடக்கூடாது: அது பூச்சியமல்ல; மேல் எல்லையில் உள்ள அதே மாறாத உறுப்புடன் சுருங்கும்.",
    "checkEn": "The product rule verifies «F'(x)=x^2\\sin(nx)». In particular, «F(0)=2/n^3», so treating the lower endpoint as zero would leave an incorrect extra term.",
    "checkTa": "பெருக்கல் விதியால் «F'(x)=x^2\\sin(nx)» என்பது சரிபார்க்கப்படுகிறது. குறிப்பாக «F(0)=2/n^3»; கீழ் எல்லையைப் பூச்சியம் என எடுத்தால் தவறான கூடுதல் உறுப்பு மீதமாகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the polynomial and integrate the sine factor.",
        "ta": "பல்லுறுப்பை வகையிட்டு சைன் காரணியைத் தொகையிடுக.",
        "math": [
          "n\\in\\mathbb Z,\\qquad n>0",
          "u=x^2,\\quad dv=\\sin(nx)\\,dx",
          "du=2x\\,dx,\\quad v=-\\frac{\\cos(nx)}n"
        ]
      },
      {
        "m": 1,
        "en": "Write the first integration-by-parts result and identify the remaining product.",
        "ta": "முதல் பகுதித் தொகையிடல் முடிவை எழுதி மீதமுள்ள பெருக்கலை அடையாளம் காண்க.",
        "math": [
          "\\int x^2\\sin(nx)\\,dx",
          "=-\\frac{x^2\\cos(nx)}n+\\frac2nJ",
          "J=\\int x\\cos(nx)\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the remaining product and substitute it back.",
        "ta": "மீதமுள்ள பெருக்கலைத் தொகையிட்டு மீண்டும் பிரதியிடுக.",
        "math": [
          "J=\\frac{x\\sin(nx)}n+\\frac{\\cos(nx)}{n^2}",
          "F(x)=-\\frac{x^2\\cos(nx)}n+\\frac{2x\\sin(nx)}{n^2}",
          "\\qquad{}+\\frac{2\\cos(nx)}{n^3}"
        ]
      },
      {
        "m": 1,
        "en": "For a positive integer n, evaluate the sine and cosine at both endpoints.",
        "ta": "மிகை முழு எண் n-க்கு இரு எல்லைகளிலும் சைன், கோசைன் மதிப்புகளைக் காண்க.",
        "math": [
          "\\sin(2n\\pi)=0,\\qquad\\cos(2n\\pi)=1",
          "F(2\\pi)=-\\frac{4\\pi^2}{n}+\\frac2{n^3}",
          "F(0)=\\frac2{n^3}"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the lower value; the constant cosine terms cancel.",
        "ta": "கீழ் எல்லை மதிப்பைக் கழிக்கவும்; மாறாத கோசைன் உறுப்புகள் சுருங்கும்.",
        "math": [
          "I=-\\frac{4\\pi^2}{n}+\\frac2{n^3}-\\frac2{n^3}",
          "\\boxed{I=-\\frac{4\\pi^2}{n}}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.34": {
    "diagram": null,
    "planEn": "Separate «\\lambda=0» before dividing by the parameter. For «\\lambda\\ne0», repeated integration by parts stops after the quadratic polynomial has been differentiated twice.",
    "planTa": "அளபுருவால் வகுப்பதற்கு முன் «\\lambda=0» நிலையைத் தனியாகக் காண்க. «\\lambda\\ne0» எனில் இருபடிப் பல்லுறுப்பை இருமுறை வகையிட்ட பின் தொடர் பகுதித் தொகையிடல் முடியும்.",
    "checkEn": "Reflection «x\\mapsto-x» shows that the value is unchanged by «\\lambda\\mapsto-\\lambda»; the answer has this even symmetry. The nonzero-parameter formula has limit «4/3» as «\\lambda\\to0», agreeing with the direct zero case.",
    "checkTa": "«x\\mapsto-x» என்ற பிரதிபலிப்பால் «\\lambda\\mapsto-\\lambda» என மாற்றினாலும் மதிப்பு மாறாது; விடையில் இந்த இரட்டைப் படைச் சமச்சீர் உள்ளது. «\\lambda\\to0»-இல் பூச்சியமற்ற அளபுரு சூத்திரத்தின் வரம்பு «4/3»; இது நேரடியாகக் கண்ட பூச்சிய நிலையுடன் பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "When the parameter is zero, the exponential is 1 and the integral is a polynomial integral.",
        "ta": "அளபுரு பூச்சியமாயின் அடுக்குச் சார்பு 1 ஆகும்; தொகையிடல் ஒரு பல்லுறுப்புத் தொகையிடலாகிறது.",
        "math": [
          "\\lambda=0:\\quad I=\\int_{-1}^{1}(1-x^2)\\,dx",
          "I=\\left[x-\\frac{x^3}{3}\\right]_{-1}^{1}",
          "\\boxed{I=\\frac43\\quad(\\lambda=0)}"
        ]
      },
      {
        "m": 1,
        "en": "For a nonzero parameter, differentiate the polynomial and repeatedly integrate the exponential.",
        "ta": "பூச்சியமற்ற அளபுருவுக்கு, பல்லுறுப்பை வகையிட்டு அடுக்குச் சார்பைத் தொடர்ந்து தொகையிடுக.",
        "math": [
          "P=1-x^2,\\quad P'=-2x,\\quad P''=-2",
          "P'''=0,\\qquad\\lambda\\ne0",
          "v_1=-\\frac{e^{-\\lambda x}}\\lambda,\\quad v_2=\\frac{e^{-\\lambda x}}{\\lambda^2}",
          "v_3=-\\frac{e^{-\\lambda x}}{\\lambda^3}"
        ]
      },
      {
        "m": 1,
        "en": "Apply the three-term integration-by-parts formula and collect the exponential factor.",
        "ta": "மூன்று உறுப்புகள் கொண்ட பகுதித் தொகையிடல் சூத்திரத்தைப் பயன்படுத்தி அடுக்குச் சார்பைப் பொதுக் காரணியாக எடுக்கவும்.",
        "math": [
          "F=Pv_1-P'v_2+P''v_3",
          "F(x)=e^{-\\lambda x}Q(x)",
          "Q(x)=\\frac{x^2-1}\\lambda+\\frac{2x}{\\lambda^2}+\\frac2{\\lambda^3}"
        ]
      },
      {
        "m": 1,
        "en": "At both endpoints the quadratic term vanishes; retain the signs of the linear term.",
        "ta": "இரு எல்லைகளிலும் இருபடி உறுப்பு மறைகிறது; நேரியல் உறுப்பின் குறிகளைக் கவனிக்கவும்.",
        "math": [
          "F(1)=e^{-\\lambda}\\left(\\frac2{\\lambda^2}+\\frac2{\\lambda^3}\\right)",
          "F(-1)=e^{\\lambda}\\left(-\\frac2{\\lambda^2}+\\frac2{\\lambda^3}\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Subtract and group the terms with the same parameter denominator.",
        "ta": "கழித்த பின் ஒரே அளபுருப் பகுதியைக் கொண்ட உறுப்புகளைத் தொகுக்கவும்.",
        "math": [
          "I=F(1)-F(-1)",
          "\\boxed{\\begin{aligned}I={}&\\frac2{\\lambda^2}(e^\\lambda+e^{-\\lambda})\\\\&-\\frac2{\\lambda^3}(e^\\lambda-e^{-\\lambda})\\end{aligned}}",
          "\\lambda\\ne0"
        ]
      }
    ]
  },
  "g12-ch9-example-9.35": {
    "diagram": null,
    "planEn": "For «a>0» and finite real b, replace infinity with an upper endpoint T. Integrate using inverse tangent, then take the limit as T tends to infinity.",
    "planTa": "«a>0» மற்றும் முடிவுள்ள மெய் எண் b-க்கு, முடிவிலிக்குப் பதிலாக T என்ற மேல் எல்லையை அமைக்கவும். டேன்ஜென்ட் எதிர்ச் சார்பால் தொகையிட்ட பின் T முடிவிலியை அணுகும் வரம்பைக் காண்க.",
    "checkEn": "At «b=0», the result is «\\pi/(2a)»; at «b=a», it is «\\pi/(4a)». For every finite real b the integral is positive and less than «\\pi/a», consistent with integrating a positive function over part of the real line.",
    "checkTa": "«b=0» எனில் விடை «\\pi/(2a)»; «b=a» எனில் «\\pi/(4a)». முடிவுள்ள ஒவ்வொரு மெய் b-க்கும் தொகையிடல் நேர்மமாகவும் «\\pi/a»-ஐ விடக் குறைவாகவும் உள்ளது. இது மெய் எண் கோட்டின் ஒரு பகுதியில் நேர்மச் சார்பைத் தொகையிடுவதுடன் பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Write the improper integral as a limit and use the inverse-tangent antiderivative.",
        "ta": "முறையற்ற தொகையிடலை வரம்பாக எழுதி டேன்ஜென்ட் எதிர்ச் சார்பின் எதிர்வகைக்கெழுவைப் பயன்படுத்துக.",
        "math": [
          "a>0,\\quad b\\in\\mathbb R",
          "I=\\lim_{T\\to\\infty}\\int_b^T\\frac{dx}{a^2+x^2}",
          "F(x)=\\frac1a\\tan^{-1}\\!\\left(\\frac xa\\right)",
          "I=\\lim_{T\\to\\infty}\\bigl(F(T)-F(b)\\bigr)"
        ]
      },
      {
        "m": 1,
        "en": "The inverse tangent tends to a right angle. Subtract the finite lower-endpoint value.",
        "ta": "டேன்ஜென்ட் எதிர்ச் சார்பு செங்கோண மதிப்பை அணுகுகிறது. முடிவுள்ள கீழ் எல்லை மதிப்பைக் கழிக்கவும்.",
        "math": [
          "\\lim_{T\\to\\infty}\\tan^{-1}(T/a)=\\frac\\pi2",
          "\\boxed{I=\\frac1a\\left[\\frac\\pi2-\\tan^{-1}\\!\\left(\\frac ba\\right)\\right]}"
        ]
      }
    ],
    "historical": {
      "session": "March 2023",
      "question": "25",
      "marks": 2
    }
  },
  "g12-ch9-example-9.36": {
    "diagram": null,
    "planEn": "Divide by the cosine square to reveal the derivative of tangent. Change the limits with the variable; the new infinite limit is evaluated as a limit.",
    "planTa": "கோசைன் வர்க்கத்தால் வகுத்தால் டேன்ஜென்டின் வகைக்கெழு கிடைக்கும். மாறியை மாற்றும்போது எல்லைகளையும் மாற்றுக; புதிய முடிவிலி எல்லையை வரம்பாக மதிப்பிடுக.",
    "checkEn": "The denominator lies between 4 and 5, so the answer must lie between «\\pi/10» and «\\pi/8». The value «\\pi/(4\\sqrt5)» satisfies these bounds.",
    "checkTa": "பகுதி 4-க்கும் 5-க்கும் இடையில் உள்ளது. எனவே விடை «\\pi/10»-க்கும் «\\pi/8»-க்கும் இடையில் இருக்க வேண்டும்; «\\pi/(4\\sqrt5)» இவ்வரம்புகளுக்குள் உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Divide numerator and denominator by the cosine square, then choose the new variable.",
        "ta": "தொகுதியையும் பகுதியையும் கோசைன் வர்க்கத்தால் வகுத்து புதிய மாறியைத் தேர்ந்தெடுக்கவும்.",
        "math": [
          "I=\\int_0^{\\pi/2}\\frac{\\sec^2x}{4\\tan^2x+5}\\,dx",
          "u=\\tan x,\\qquad du=\\sec^2x\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "At the upper endpoint, tangent tends to infinity. Transform the integral.",
        "ta": "மேல் எல்லையில் டேன்ஜென்ட் முடிவிலியை அணுகும். தொகையிடலை மாற்றுக.",
        "math": [
          "x=0\\Rightarrow u=0",
          "x\\to\\frac\\pi2^-\\Rightarrow u\\to\\infty",
          "I=\\int_0^\\infty\\frac{du}{4u^2+5}"
        ]
      },
      {
        "m": 1,
        "en": "Use the inverse-tangent antiderivative and take the limit.",
        "ta": "டேன்ஜென்ட் எதிர்ச் சார்பின் எதிர்வகைக்கெழுவைப் பயன்படுத்தி வரம்பைக் காண்க.",
        "math": [
          "I=\\frac1{2\\sqrt5}\\left[\\tan^{-1}\\frac{2u}{\\sqrt5}\\right]_0^\\infty",
          "I=\\frac1{2\\sqrt5}\\left(\\frac\\pi2-0\\right)",
          "\\boxed{I=\\frac\\pi{4\\sqrt5}}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.37": {
    "diagram": null,
    "planEn": "Integrate the two terms separately. On a quarter-period, sine and cosine powers have the same reduction rule.",
    "planTa": "இரு உறுப்புகளையும் தனித்தனியாகத் தொகையிடுக. கால் சுற்று இடைவெளியில் சைன், கோசைன் அடுக்குகளுக்கு ஒரே குறைப்புச் சூத்திரம் பொருந்தும்.",
    "checkEn": "Power reduction gives constant terms «\\frac12» and «\\frac38». The remaining cosine terms integrate to zero on the quarter-period, leaving «(7/8)(\\pi/2)=7\\pi/16».",
    "checkTa": "அடுக்குக் குறைப்பு விரிவுகளில் மாறாத உறுப்புகள் «1/2» மற்றும் «3/8». மற்ற கோசைன் உறுப்புகளின் தொகையிடல் பூச்சியம்; ஆகவே விடை «(7/8)(\\pi/2)=7\\pi/16».",
    "steps": [
      {
        "m": 1,
        "en": "Write the reduction rule with its starting value.",
        "ta": "தொடக்க மதிப்புடன் குறைப்புச் சூத்திரத்தை எழுதுக.",
        "math": [
          "J_n=\\int_0^{\\pi/2}\\sin^nx\\,dx",
          "J_n=\\frac{n-1}{n}J_{n-2},\\quad J_0=\\frac\\pi2"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the two required powers. Cosine has the same values on these limits.",
        "ta": "தேவையான இரு அடுக்குகளின் மதிப்புகளைக் காண்க. இவ்வெல்லைகளில் கோசைனுக்கும் இதே மதிப்புகள் கிடைக்கும்.",
        "math": [
          "\\int_0^{\\pi/2}\\sin^2x\\,dx=\\frac\\pi4",
          "\\int_0^{\\pi/2}\\cos^4x\\,dx=\\frac34\\cdot\\frac12\\cdot\\frac\\pi2",
          "=\\frac{3\\pi}{16}"
        ]
      },
      {
        "m": 1,
        "en": "Add the integrals using a common denominator.",
        "ta": "பொதுப் பகுதியைப் பயன்படுத்தித் தொகையிடல் மதிப்புகளைக் கூட்டுக.",
        "math": [
          "I=\\frac\\pi4+\\frac{3\\pi}{16}",
          "\\boxed{I=\\frac{7\\pi}{16}}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.38": {
    "diagram": null,
    "planEn": "Expand the determinant before integrating. Evaluate the even cosine power and odd sine power with their respective starting values.",
    "planTa": "தொகையிடுவதற்கு முன் அணிக்கோவையை விரிக்கவும். இரட்டைக் கோசைன் அடுக்கையும் ஒற்றைச் சைன் அடுக்கையும் அவற்றின் தொடக்க மதிப்புகளைக் கொண்டு காண்க.",
    "checkEn": "The sine-power integral is also «\\int_0^1(1-u^2)^2\\,du=8/15» after setting «u=\\cos x». The determinant need not be positive, so a negative final integral is valid.",
    "checkTa": "«u=\\cos x» எனில் சைன் அடுக்கின் தொகையிடல் «\\int_0^1(1-u^2)^2\\,du=8/15». அணிக்கோவை எப்போதும் நேர்மமாக இருக்க வேண்டியதில்லை; எனவே எதிர்மத் தொகையிடல் மதிப்பு சரியானதே.",
    "steps": [
      {
        "m": 1,
        "en": "For a two-by-two determinant, subtract the other diagonal product from the main diagonal product.",
        "ta": "இரண்டாம் வரிசை அணிக்கோவையில் முதன்மை மூலைவிட்டப் பெருக்கலிலிருந்து மற்ற மூலைவிட்டப் பெருக்கலைக் கழிக்கவும்.",
        "math": [
          "\\begin{vmatrix}\\cos^4x&7\\\\\\sin^5x&3\\end{vmatrix}",
          "=3\\cos^4x-7\\sin^5x"
        ]
      },
      {
        "m": 1,
        "en": "Reduce the powers. The even chain ends at the integral of 1; the odd chain ends at the integral of sine.",
        "ta": "அடுக்குகளைக் குறைக்கவும். இரட்டை அடுக்குத் தொடர் 1-இன் தொகையிடலிலும், ஒற்றை அடுக்குத் தொடர் சைனின் தொகையிடலிலும் முடியும்.",
        "math": [
          "C_4=\\frac34\\cdot\\frac12\\cdot\\frac\\pi2=\\frac{3\\pi}{16}",
          "S_5=\\frac45\\cdot\\frac23\\cdot1=\\frac8{15}"
        ]
      },
      {
        "m": 1,
        "en": "Restore the determinant coefficients.",
        "ta": "அணிக்கோவையின் கெழுக்களை மீண்டும் பயன்படுத்துக.",
        "math": [
          "I=3C_4-7S_5",
          "\\boxed{I=\\frac{9\\pi}{16}-\\frac{56}{15}}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.39": {
    "diagram": null,
    "planEn": "Keep the two parts separate. Use the mixed-power reduction for the even powers; for the odd sine power, save one sine factor for substitution.",
    "planTa": "இரு உட்பிரிவுகளையும் தனித்தனியாகச் செய்க. இரட்டை அடுக்குகளுக்குக் கலப்பு அடுக்குக் குறைப்பைப் பயன்படுத்துக; ஒற்றைச் சைன் அடுக்கில் ஒரு சைன் காரணியைப் பிரதியீட்டிற்காகப் பிரிக்கவும்.",
    "checkEn": "In (i), interchanging sine and cosine leaves the integral unchanged by «x\\mapsto\\pi/2-x». In (ii), the polynomial integral «1/5-2/7+1/9» independently gives «8/315». Both integrands are nonnegative.",
    "checkTa": "(i)-இல் «x\\mapsto\\pi/2-x» என்ற மாற்றத்தால் சைனையும் கோசைனையும் பரிமாற்றினாலும் மதிப்பு மாறாது. (ii)-இல் «1/5-2/7+1/9=8/315» என்பதைச் சரிபார்க்கலாம். இரு தொகைச் சார்புகளும் எதிர்மமற்றவை.",
    "steps": [
      {
        "m": 1,
        "en": "(i) Define the mixed-power integral and reduce the cosine exponent by two at each step.",
        "ta": "(i) கலப்பு அடுக்குத் தொகையிடலைக் குறித்து, ஒவ்வொரு படியிலும் கோசைன் அடுக்கை இரண்டால் குறைக்கவும்.",
        "math": [
          "J_{m,n}=\\int_0^{\\pi/2}\\sin^mx\\cos^nx\\,dx",
          "J_{m,n}=\\frac{n-1}{m+n}J_{m,n-2}"
        ]
      },
      {
        "m": 1,
        "en": "Reduce the remaining sine power and multiply the factors.",
        "ta": "மீதமுள்ள சைன் அடுக்கைக் குறைத்து காரணிகளைப் பெருக்குக.",
        "math": [
          "J_{4,6}=\\frac5{10}\\cdot\\frac3{8}\\cdot\\frac1{6}J_{4,0}",
          "J_{4,0}=\\frac34\\cdot\\frac12\\cdot\\frac\\pi2",
          "\\boxed{J_{4,6}=\\frac{3\\pi}{512}}"
        ]
      },
      {
        "m": 1,
        "en": "(ii) Write four sine factors as a polynomial in cosine, leaving one sine for the differential.",
        "ta": "(ii) நான்கு சைன் காரணிகளைக் கோசைனின் பல்லுறுப்பாக எழுதி, ஒரு சைன் காரணியை வகையீட்டிற்காக விடுக.",
        "math": [
          "\\sin^5x=(1-\\cos^2x)^2\\sin x",
          "u=\\cos x,\\qquad du=-\\sin x\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Transform the limits and expand the polynomial.",
        "ta": "எல்லைகளை மாற்றிப் பல்லுறுப்பை விரிக்கவும்.",
        "math": [
          "x=0\\Rightarrow u=1,\\quad x=\\frac\\pi2\\Rightarrow u=0",
          "J_{5,4}=\\int_0^1(u^4-2u^6+u^8)\\,du"
        ]
      },
      {
        "m": 1,
        "en": "Integrate each power and simplify.",
        "ta": "ஒவ்வோர் அடுக்கையும் தொகையிட்டுச் சுருக்குக.",
        "math": [
          "J_{5,4}=\\left[\\frac{u^5}5-\\frac{2u^7}7+\\frac{u^9}9\\right]_0^1",
          "=\\frac15-\\frac27+\\frac19",
          "\\boxed{J_{5,4}=\\frac8{315}}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.40": {
    "diagram": null,
    "planEn": "First take the textbook case «a>0». The substitution «x=2a\\cos^2\\theta» turns the square root into a product of sine and cosine. Then account for zero and negative a.",
    "planTa": "முதலில் பாடநூலின் «a>0» நிலையை எடுத்துக்கொள்க. «x=2a\\cos^2\\theta» என்ற பிரதியீடு வர்க்கமூலத்தைச் சைன், கோசைன் பெருக்கலாக மாற்றும். பின்னர் பூச்சியம் மற்றும் எதிர்ம a-ஐக் கவனிக்கவும்.",
    "checkEn": "Set «x=a+at» when «a>0». The odd term vanishes on «[-1,1]», while the semicircle moments are «\\pi/2» and «\\pi/8»; their sum gives «5\\pi a^4/8». Reversing the original limits when a is negative reverses the sign.",
    "checkTa": "«a>0» எனில் «x=a+at» என்க. «[-1,1]»-இல் ஒற்றை உறுப்பு மறையும்; மீதமுள்ள அரைவட்டத் தொகையிடல்கள் «\\pi/2», «\\pi/8». அவற்றின் கூட்டம் «5\\pi a^4/8». a எதிர்மமாயின் மூல எல்லைகளின் திசை மாறுவதால் குறியும் மாறும்.",
    "steps": [
      {
        "m": 1,
        "en": "For positive a, introduce the trigonometric substitution and change the limits.",
        "ta": "நேர்ம a-க்கு முக்கோணவியல் பிரதியீட்டைச் செய்து எல்லைகளை மாற்றுக.",
        "math": [
          "x=2a\\cos^2\\theta",
          "dx=-4a\\sin\\theta\\cos\\theta\\,d\\theta",
          "x=0\\Rightarrow\\theta=\\frac\\pi2",
          "x=2a\\Rightarrow\\theta=0"
        ]
      },
      {
        "m": 1,
        "en": "Simplify the square root; sine and cosine are nonnegative on this interval.",
        "ta": "இந்த இடைவெளியில் சைனும் கோசைனும் எதிர்மமற்றவை என்பதால் வர்க்கமூலத்தைச் சுருக்குக.",
        "math": [
          "2ax-x^2=4a^2\\sin^2\\theta\\cos^2\\theta",
          "\\sqrt{2ax-x^2}=2a\\sin\\theta\\cos\\theta"
        ]
      },
      {
        "m": 1,
        "en": "Substitute every factor and reverse the limits to remove the minus sign.",
        "ta": "அனைத்துக் காரணிகளையும் பிரதியிட்டு, எதிர்மக் குறியை நீக்க எல்லைகளை மாற்றுக.",
        "math": [
          "I=32a^4\\int_0^{\\pi/2}\\cos^6\\theta\\sin^2\\theta\\,d\\theta",
          "\\int_0^{\\pi/2}\\cos^6\\theta\\sin^2\\theta\\,d\\theta",
          "=\\frac58\\cdot\\frac36\\cdot\\frac14\\cdot\\frac12\\cdot\\frac\\pi2",
          "=\\frac{5\\pi}{256}"
        ]
      },
      {
        "m": 1,
        "en": "Multiply to obtain the usual positive-parameter answer.",
        "ta": "பெருக்கிப் பாடநூலின் நேர்ம அளபுரு விடையைப் பெறுக.",
        "math": [
          "I=32a^4\\cdot\\frac{5\\pi}{256}",
          "I=\\frac{5\\pi a^4}{8}\\quad(a>0)"
        ]
      },
      {
        "m": 1,
        "en": "For a negative a, substitution by its absolute value gives the same magnitude with reversed limits. At a = 0 the interval has zero length.",
        "ta": "a எதிர்மமாயின் அதன் தனிமதிப்பைக் கொண்டு பிரதியிடும்போது அதே அளவும் எதிர்த்திசை எல்லைகளும் கிடைக்கும். a = 0 எனில் இடைவெளியின் நீளம் பூச்சியம்.",
        "math": [
          "\\boxed{I=\\frac{5\\pi}{8}a^3|a|\\quad(a\\in\\mathbb R)}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.41": {
    "diagram": null,
    "planEn": "Use the textbook sine substitution so that the remaining factor becomes a cosine power. An odd sine power then reduces to a short chain of rational factors.",
    "planTa": "பாடநூலின் சைன் பிரதியீட்டைப் பயன்படுத்தி மீதமுள்ள காரணியைக் கோசைன் அடுக்காக மாற்றுக. ஒற்றைச் சைன் அடுக்கு குறுகிய விகிதமுறு காரணிகளாகக் குறையும்.",
    "checkEn": "An independent substitution «u=x^2» gives «\\tfrac12\\int_0^1u^2(1-u)^5\\,du». The factorial formula evaluates this as «\\tfrac12(2!5!/8!)=1/336».",
    "checkTa": "தனியாக «u=x^2» எனப் பிரதியிட்டால் «\\tfrac12\\int_0^1u^2(1-u)^5\\,du» கிடைக்கும். காரணியல் சூத்திரத்தால் இது «\\tfrac12(2!5!/8!)=1/336».",
    "steps": [
      {
        "m": 1,
        "en": "Put x equal to sine theta and transform both endpoints.",
        "ta": "x-ஐ சைன் தீட்டாவாக வைத்து இரு எல்லைகளையும் மாற்றுக.",
        "math": [
          "x=\\sin\\theta,\\qquad dx=\\cos\\theta\\,d\\theta",
          "x=0,1\\Rightarrow\\theta=0,\\frac\\pi2"
        ]
      },
      {
        "m": 1,
        "en": "Replace the bracket by a cosine square and collect powers.",
        "ta": "அடைப்புக்குறிக்குள் உள்ளதைக் கோசைன் வர்க்கமாக மாற்றி அடுக்குகளைக் கூட்டுக.",
        "math": [
          "1-x^2=\\cos^2\\theta",
          "I=\\int_0^{\\pi/2}\\sin^5\\theta\\cos^{11}\\theta\\,d\\theta"
        ]
      },
      {
        "m": 1,
        "en": "Reduce the cosine exponent to five, then finish the remaining reduction with the integral of sine to the fifth power times cosine.",
        "ta": "கோசைன் அடுக்கை ஐந்தாகக் குறைத்து, மீதமுள்ள குறைப்பைச் சைனின் ஐந்தாம் அடுக்கு மற்றும் கோசைன் பெருக்கலின் தொகையிடலுடன் முடிக்கவும்.",
        "math": [
          "I=\\frac{10}{16}\\cdot\\frac8{14}\\cdot\\frac6{12}J",
          "J=\\int_0^{\\pi/2}\\sin^5\\theta\\cos^5\\theta\\,d\\theta",
          "J=\\frac4{10}\\cdot\\frac2{8}\\cdot\\frac1{6}=\\frac1{60}",
          "\\boxed{I=\\frac1{336}}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.42": {
    "diagram": null,
    "planEn": "Match the powers to the factorial formula for an integral on the unit interval. Keep the extra one in the denominator factorial.",
    "planTa": "அலகு இடைவெளித் தொகையிடலுக்கான காரணியல் சூத்திரத்துடன் அடுக்குகளைப் பொருத்துக. பகுதியிலுள்ள காரணியலில் கூடுதலாக வரும் ஒன்றை மறக்க வேண்டாம்.",
    "checkEn": "Expanding the fourth power and integrating gives «1/4-4/5+1-4/7+1/8=1/280», confirming the factorial evaluation.",
    "checkTa": "நான்காம் அடுக்கை விரித்துத் தொகையிட்டால் «1/4-4/5+1-4/7+1/8=1/280» கிடைக்கும்; இது காரணியல் மதிப்பை உறுதிப்படுத்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Identify the two nonnegative integer powers.",
        "ta": "எதிர்மமற்ற இரு முழு எண் அடுக்குகளை அடையாளம் காண்க.",
        "math": [
          "m=3,\\qquad n=4",
          "\\int_0^1x^m(1-x)^n\\,dx=\\frac{m!n!}{(m+n+1)!}"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the powers, including the extra one in the factorial.",
        "ta": "காரணியலில் கூடுதலாக வரும் ஒன்றுடன் அடுக்குகளைப் பிரதியிடுக.",
        "math": [
          "I=\\frac{3!4!}{(3+4+1)!}=\\frac{3!4!}{8!}"
        ]
      },
      {
        "m": 1,
        "en": "Cancel the factorial factors and simplify.",
        "ta": "காரணியல் காரணிகளைச் சுருக்குக.",
        "math": [
          "I=\\frac{6}{8\\cdot7\\cdot6\\cdot5}",
          "\\boxed{I=\\frac1{280}}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.43": {
    "diagram": null,
    "planEn": "Integration by parts lowers the power by one. Check the boundary term before repeating the recurrence down to the integral of the exponential alone.",
    "planTa": "பகுதித் தொகையிடல் அடுக்கை ஒன்றால் குறைக்கும். எல்லை உறுப்பைச் சரிபார்த்த பின், அடுக்குச் சார்பு மட்டும் உள்ள தொகையிடல் வரை மீள்வரு தொடர்பைப் பயன்படுத்துக.",
    "checkEn": "For «n=1», direct integration gives «[-(x+1)e^{-x}]_0^\\infty=1=1!». Each recurrence step contributes the next integer factor, as a factorial requires.",
    "checkTa": "«n=1» எனில் நேரடித் தொகையிடலால் «[-(x+1)e^{-x}]_0^\\infty=1=1!» கிடைக்கும். ஒவ்வொரு மீள்வரு படியும் காரணியலுக்குத் தேவையான அடுத்த முழு எண் காரணியைத் தருகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Define the integral for a positive integer n. Choose the power as the part to differentiate.",
        "ta": "மிகை முழு எண் n-க்குத் தொகையிடலைக் குறிக்கவும். வகையிட வேண்டிய பகுதியாக அடுக்கைத் தேர்ந்தெடுக்கவும்.",
        "math": [
          "I_n=\\int_0^\\infty x^ne^{-x}\\,dx",
          "u=x^n,\\quad dv=e^{-x}\\,dx",
          "du=nx^{n-1}\\,dx,\\quad v=-e^{-x}"
        ]
      },
      {
        "m": 1,
        "en": "Since «e^x» grows faster than the fixed power «x^n», their quotient tends to zero. The boundary term vanishes at both endpoints.",
        "ta": "«e^x» என்பது நிலையான அடுக்கு «x^n»-ஐ விட வேகமாக வளர்வதால் அவற்றின் ஈவு பூச்சியத்தை அணுகும். இரு எல்லைகளிலும் எல்லை உறுப்பு பூச்சியமாகும்.",
        "math": [
          "\\lim_{x\\to\\infty}x^ne^{-x}=0",
          "[-x^ne^{-x}]_0^\\infty=0",
          "I_n=nI_{n-1}"
        ]
      },
      {
        "m": 1,
        "en": "Start with n = 0 and apply the recurrence repeatedly.",
        "ta": "n = 0-இல் தொடங்கி மீள்வரு தொடர்பைத் தொடர்ந்து பயன்படுத்துக.",
        "math": [
          "I_0=[-e^{-x}]_0^\\infty=1",
          "I_n=n(n-1)\\cdots1\\,I_0",
          "\\boxed{\\int_0^\\infty x^ne^{-x}\\,dx=n!}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.44": {
    "diagram": null,
    "planEn": "For «a>0» and a nonnegative integer n, rescale x so that the exponential becomes the standard gamma-integral exponential. Track the power and the differential separately.",
    "planTa": "«a>0» மற்றும் எதிர்மமற்ற முழு எண் n-க்கு, அடுக்குச் சார்பு வழக்கமான காமா தொகையிடல் வடிவமாகும்படி x-இன் அளவை மாற்றுக. அடுக்கையும் வகையீட்டையும் தனித்தனியாகக் கவனிக்கவும்.",
    "checkEn": "At «n=0», direct integration gives «1/a», matching the formula. More generally, for real «n>-1» the numerator is «\\Gamma(n+1)»; the factorial form requires a nonnegative integer n.",
    "checkTa": "«n=0» எனில் நேரடித் தொகையிடல் «1/a» தருகிறது; இது சூத்திரத்துடன் பொருந்துகிறது. பொதுவாக மெய் «n>-1»-க்கு தொகுதி «\\Gamma(n+1)»; காரணியல் வடிவத்திற்கு n எதிர்மமற்ற முழு எண்ணாக இருக்க வேண்டும்.",
    "steps": [
      {
        "m": 1,
        "en": "Put u = ax. Since a is positive, the new limits remain zero and infinity.",
        "ta": "u = ax என்க. a நேர்மம் என்பதால் புதிய எல்லைகள் பூச்சியம் மற்றும் முடிவிலியாகவே இருக்கும்.",
        "math": [
          "u=ax,\\qquad x=\\frac ua,\\qquad dx=\\frac{du}{a}"
        ]
      },
      {
        "m": 1,
        "en": "The nth power contributes n factors of a in the denominator; the differential contributes one more.",
        "ta": "n-ஆம் அடுக்கு பகுதியிலே a-இன் n காரணிகளைத் தரும்; வகையீடு மேலும் ஒரு காரணியைத் தரும்.",
        "math": [
          "I=\\frac1{a^{n+1}}\\int_0^\\infty e^{-u}u^n\\,du"
        ]
      },
      {
        "m": 1,
        "en": "Use the standard gamma integral.",
        "ta": "வழக்கமான காமா தொகையிடல் மதிப்பைப் பயன்படுத்துக.",
        "math": [
          "\\int_0^\\infty e^{-u}u^n\\,du=n!",
          "\\boxed{I=\\frac{n!}{a^{n+1}}}",
          "a>0,\\qquad n=0,1,2,\\ldots"
        ]
      }
    ]
  },
  "g12-ch9-example-9.45": {
    "diagram": null,
    "planEn": "Use «u=x^2» so that the exponential becomes «e^{-u}». Pair one x with the differential and simplify the remaining power.",
    "planTa": "அடுக்குச் சார்பு «e^{-u}» ஆகும்படி «u=x^2» என்க. ஒரு x காரணியை வகையீட்டுடன் சேர்த்து மீதமுள்ள அடுக்கைச் சுருக்குக.",
    "checkEn": "For «n=1», «2\\int_0^\\infty xe^{-x^2}\\,dx=[-e^{-x^2}]_0^\\infty=1=\\Gamma(1)». The assumption «n>0» ensures convergence at zero.",
    "checkTa": "«n=1» எனில் «2\\int_0^\\infty xe^{-x^2}\\,dx=[-e^{-x^2}]_0^\\infty=1=\\Gamma(1)». «n>0» என்ற நிபந்தனை பூச்சியத்தில் ஒருங்குதலை உறுதிசெய்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Assume n is positive and introduce the new variable.",
        "ta": "n நேர்மம் எனக் கொண்டு புதிய மாறியை அறிமுகப்படுத்துக.",
        "math": [
          "u=x^2,\\qquad du=2x\\,dx",
          "x=0,\\infty\\Rightarrow u=0,\\infty"
        ]
      },
      {
        "m": 1,
        "en": "Separate one factor of x so the differential cancels exactly.",
        "ta": "வகையீடு சரியாகப் பொருந்தும்படி ஒரு x காரணியைப் பிரிக்கவும்.",
        "math": [
          "x^{2n-1}=x(x^2)^{n-1}",
          "2x^{2n-1}\\,dx=u^{n-1}\\,du"
        ]
      },
      {
        "m": 1,
        "en": "Recognize the defining gamma integral.",
        "ta": "காமா தொகையிடலின் வரையறையைப் பயன்படுத்துக.",
        "math": [
          "2\\int_0^\\infty e^{-x^2}x^{2n-1}\\,dx",
          "=\\int_0^\\infty e^{-u}u^{n-1}\\,du",
          "\\boxed{2\\int_0^\\infty e^{-x^2}x^{2n-1}\\,dx=\\Gamma(n)}"
        ]
      }
    ]
  },
  "g12-ch9-example-9.46": {
    "diagram": null,
    "planEn": "Rewrite the variable power in the denominator as an exponential. For the given integer «n\\ge2», the natural logarithm is positive and gives a convergent gamma integral.",
    "planTa": "பகுதியிலுள்ள மாறி அடுக்கை அடுக்குச் சார்பாக எழுதுக. கொடுக்கப்பட்ட முழு எண் «n\\ge2»-க்கு இயல் மடக்கை நேர்மம்; எனவே ஒருங்கும் காமா தொகையிடல் கிடைக்கும்.",
    "checkEn": "At «n=2» the result is «2/(\\log2)^3». The restriction matters: at «n=1» the original integrand is x and its improper integral diverges.",
    "checkTa": "«n=2» எனில் விடை «2/(\\log2)^3». நிபந்தனை அவசியம்: «n=1» எனில் மூலத் தொகைச் சார்பு x ஆகும்; அதன் முறையற்ற தொகையிடல் விரிகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the natural logarithm to express the denominator as an exponential.",
        "ta": "பகுதியை அடுக்குச் சார்பாக எழுத இயல் மடக்கையைப் பயன்படுத்துக.",
        "math": [
          "n^x=e^{x\\log n}",
          "I=\\int_0^\\infty x^ne^{-x\\log n}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Rescale by log n; it is positive for every allowed n.",
        "ta": "அனுமதிக்கப்பட்ட ஒவ்வொரு n-க்கும் நேர்மமான log n-ஆல் அளவை மாற்றுக.",
        "math": [
          "u=x\\log n,\\qquad dx=\\frac{du}{\\log n}",
          "I=\\frac1{(\\log n)^{n+1}}\\int_0^\\infty u^ne^{-u}\\,du"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the gamma integral.",
        "ta": "காமா தொகையிடலை மதிப்பிடுக.",
        "math": [
          "\\int_0^\\infty u^ne^{-u}\\,du=\\Gamma(n+1)=n!",
          "\\boxed{I=\\frac{n!}{(\\log n)^{n+1}}}",
          "n\\in\\mathbb Z,\\qquad n\\ge2"
        ]
      }
    ]
  },
  "g12-ch9-example-9.47": {
    "diagram": null,
    "planEn": "Solve the line equation for its height y. The whole bounded region lies above the x-axis, so integrate that positive height from «-1» to 3.",
    "planTa": "கோட்டுச் சமன்பாட்டிலிருந்து உயரமான y-ஐக் காண்க. முழு அரங்கமும் x-அச்சுக்கு மேலே இருப்பதால், அந்த நேர்ம உயரத்தை «-1» முதல் 3 வரை தொகையிடுக.",
    "checkEn": "The shaded region is a trapezium of width 4 and parallel heights «36/5» and «12/5». Its area is «\\tfrac12(36/5+12/5)4=96/5», agreeing with integration.",
    "checkTa": "நிழலிட்ட அரங்கம் அகலம் 4 உடைய சரிவகம்; இணையான உயரங்கள் «36/5», «12/5». அதன் பரப்பு «\\tfrac12(36/5+12/5)4=96/5»; இது தொகையிடலுடன் பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Express the line as a height and check its sign on the interval.",
        "ta": "கோட்டை உயரத்தின் வடிவில் எழுதி இடைவெளியில் அதன் குறியைச் சரிபார்க்கவும்.",
        "math": [
          "6x+5y=30\\Rightarrow y=\\frac{30-6x}{5}",
          "y(-1)=\\frac{36}{5},\\qquad y(3)=\\frac{12}{5}"
        ]
      },
      {
        "m": 1,
        "en": "Use vertical strips: area is the integral of the height.",
        "ta": "செங்குத்துப் பட்டைகளைப் பயன்படுத்துக: உயரத்தின் தொகையிடலே பரப்பாகும்.",
        "math": [
          "A=\\int_{-1}^{3}\\frac{30-6x}{5}\\,dx",
          "A=\\left[\\frac{30x-3x^2}{5}\\right]_{-1}^{3}"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the lower-limit value, including its negative sign.",
        "ta": "கீழ் எல்லை மதிப்பை அதன் எதிர்மக் குறியுடன் கழிக்கவும்.",
        "math": [
          "A=\\frac{63}{5}-\\left(-\\frac{33}{5}\\right)",
          "\\boxed{A=\\frac{96}{5}\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.48": {
    "diagram": null,
    "planEn": "The line lies below the x-axis throughout the given interval. Its distance from the axis is −y, which must be integrated to obtain positive area.",
    "planTa": "கொடுக்கப்பட்ட இடைவெளி முழுவதும் கோடு x-அச்சுக்குக் கீழே உள்ளது. அச்சிலிருந்து அதன் தொலைவு −y; நேர்மப் பரப்பைக் காண இதைத் தொகையிடுக.",
    "checkEn": "The trapezium has width 5 and depths «49/5» and «14/5». Its area is «\\tfrac12(49/5+14/5)5=63/2». This also checks the sign change in the integral.",
    "checkTa": "சரிவகத்தின் அகலம் 5; ஆழங்கள் «49/5», «14/5». அதன் பரப்பு «\\tfrac12(49/5+14/5)5=63/2». இது தொகையிடலில் செய்யப்பட்ட குறி மாற்றத்தையும் சரிபார்க்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Solve for y and establish that both endpoint heights are negative.",
        "ta": "y-ஐக் கண்டு இரு எல்லை உயரங்களும் எதிர்மம் என்பதை உறுதிப்படுத்துக.",
        "math": [
          "y=\\frac{7x-35}{5}",
          "y(-2)=-\\frac{49}{5},\\quad y(3)=-\\frac{14}{5}"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the positive distance from the line to the x-axis.",
        "ta": "கோட்டிலிருந்து x-அச்சு வரையுள்ள நேர்மத் தொலைவைத் தொகையிடுக.",
        "math": [
          "A=\\int_{-2}^{3}\\frac{35-7x}{5}\\,dx",
          "A=\\left[7x-\\frac{7x^2}{10}\\right]_{-2}^{3}"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the endpoint difference.",
        "ta": "எல்லை மதிப்புகளின் வேறுபாட்டைக் காண்க.",
        "math": [
          "A=\\frac{147}{10}-\\left(-\\frac{168}{10}\\right)",
          "\\boxed{A=\\frac{63}{2}\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.49": {
    "diagram": null,
    "planEn": "Assume positive semi-axes a and b. Symmetry makes the whole area four times the first-quadrant area; a sine substitution evaluates the remaining semicircle integral.",
    "planTa": "அரை அச்சுகள் a, b நேர்மம் என்க. சமச்சீரால் முழுப் பரப்பு முதல் கால்வட்டப் பரப்பின் நான்கு மடங்கு. மீதமுள்ள அரைவட்டத் தொகையிடலைச் சைன் பிரதியீட்டால் காண்க.",
    "checkEn": "When «b=a», the ellipse becomes a circle and «\\pi ab» becomes «\\pi a^2». Alternatively, scaling a unit circle by a horizontally and b vertically multiplies its area by ab.",
    "checkTa": "«b=a» எனில் நீள்வட்டம் வட்டமாகி «\\pi ab» என்பது «\\pi a^2» ஆகும். வேறுவழியில், அலகு வட்டத்தின் கிடைமட்ட அளவை a மடங்கும் செங்குத்து அளவை b மடங்கும் மாற்றினால் பரப்பு ab மடங்காகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Solve for the upper half of the ellipse.",
        "ta": "நீள்வட்டத்தின் மேல் பாதிக்கான y-ஐக் காண்க.",
        "math": [
          "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1",
          "y=\\frac ba\\sqrt{a^2-x^2},\\qquad a,b>0"
        ]
      },
      {
        "m": 1,
        "en": "Use symmetry about both axes.",
        "ta": "இரு அச்சுகளையும் பொறுத்த சமச்சீரைப் பயன்படுத்துக.",
        "math": [
          "A=4\\int_0^a y\\,dx",
          "A=\\frac{4b}{a}\\int_0^a\\sqrt{a^2-x^2}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Put x equal to a sine theta; cosine is nonnegative on the new interval.",
        "ta": "x-ஐ a சைன் தீட்டாவாக வைக்கவும்; புதிய இடைவெளியில் கோசைன் எதிர்மமற்றது.",
        "math": [
          "x=a\\sin\\theta,\\qquad dx=a\\cos\\theta\\,d\\theta",
          "0\\le x\\le a\\Rightarrow0\\le\\theta\\le\\frac\\pi2",
          "A=4ab\\int_0^{\\pi/2}\\cos^2\\theta\\,d\\theta"
        ]
      },
      {
        "m": 1,
        "en": "Apply the cosine-square identity and integrate.",
        "ta": "கோசைன் வர்க்க முற்றொருமையைப் பயன்படுத்தித் தொகையிடுக.",
        "math": [
          "\\cos^2\\theta=\\frac{1+\\cos2\\theta}{2}",
          "A=4ab\\left[\\frac\\theta2+\\frac{\\sin2\\theta}{4}\\right]_0^{\\pi/2}"
        ]
      },
      {
        "m": 1,
        "en": "The sine term vanishes at both endpoints.",
        "ta": "இரு எல்லைகளிலும் சைன் உறுப்பு பூச்சியமாகும்.",
        "math": [
          "A=4ab\\cdot\\frac\\pi4",
          "\\boxed{A=\\pi ab\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "March 2024",
      "question": "46A",
      "marks": 5
    }
  },
  "g12-ch9-example-9.50": {
    "diagram": null,
    "planEn": "For «a>0», the latus rectum is the vertical line «x=a». Use the upper half of the bounded region and double its area by symmetry.",
    "planTa": "«a>0» எனில் செவ்வகலம் «x=a» என்ற செங்குத்துக் கோடு. சமச்சீரைப் பயன்படுத்தி அடைபட்ட அரங்கத்தின் மேல் பாதிப் பரப்பை இரட்டிக்கவும்.",
    "checkEn": "Horizontal strips give «\\int_{-2a}^{2a}(a-y^2/(4a))\\,dy=8a^2/3». The answer is two-thirds of the surrounding rectangle of area «4a^2».",
    "checkTa": "கிடைமட்டப் பட்டைகள் «\\int_{-2a}^{2a}(a-y^2/(4a))\\,dy=8a^2/3» தருகின்றன. விடை, «4a^2» பரப்புடைய சுற்றுச் செவ்வகத்தின் மூன்றில் இரண்டு பங்கு.",
    "steps": [
      {
        "m": 1,
        "en": "Locate the latus rectum endpoints and choose the upper branch.",
        "ta": "செவ்வகலத்தின் முனைப்புள்ளிகளைக் கண்டு மேல் கிளையைத் தேர்ந்தெடுக்கவும்.",
        "math": [
          "x=a\\Rightarrow y=\\pm2a",
          "y=2\\sqrt{ax},\\qquad0\\le x\\le a"
        ]
      },
      {
        "m": 1,
        "en": "Double the upper-half integral.",
        "ta": "மேல் பாதித் தொகையிடலை இரட்டிக்கவும்.",
        "math": [
          "A=2\\int_0^a2\\sqrt{ax}\\,dx",
          "A=4\\sqrt a\\left[\\frac23x^{3/2}\\right]_0^a"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate and combine the powers of a.",
        "ta": "மதிப்பிட்டு a-இன் அடுக்குகளைச் சேர்க்கவும்.",
        "math": [
          "A=\\frac83\\sqrt a\\,a^{3/2}",
          "\\boxed{A=\\frac{8a^2}{3}\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.51": {
    "diagram": null,
    "planEn": "Because x is already expressed in terms of y, use horizontal strips. The y-axis is the left boundary and the parabola is the right boundary.",
    "planTa": "x ஏற்கெனவே y-இன் சார்பாக இருப்பதால் கிடைமட்டப் பட்டைகளைப் பயன்படுத்துக. y-அச்சு இடது எல்லையாகவும் பரவளையம் வலது எல்லையாகவும் அமையும்.",
    "checkEn": "Writing «x=9-(y+2)^2» gives the vertex «(9,-2)» and symmetry about «y=-2». Substitution «u=y+2» gives «\\int_{-3}^{3}(9-u^2)\\,du=36».",
    "checkTa": "«x=9-(y+2)^2» என எழுதினால் உச்சி «(9,-2)» மற்றும் «y=-2»-ஐப் பொறுத்த சமச்சீர் கிடைக்கும். «u=y+2» எனில் «\\int_{-3}^{3}(9-u^2)\\,du=36».",
    "steps": [
      {
        "m": 1,
        "en": "Find where the parabola meets the y-axis.",
        "ta": "பரவளையம் y-அச்சைச் சந்திக்கும் இடங்களைக் காண்க.",
        "math": [
          "0=5-4y-y^2",
          "(y+5)(y-1)=0",
          "y=-5,\\quad y=1"
        ]
      },
      {
        "m": 1,
        "en": "The strip width is x minus zero. Integrate over the y-limits.",
        "ta": "பட்டையின் அகலம் x-இலிருந்து பூச்சியத்தைக் கழித்த மதிப்பு. y எல்லைகளுக்கு இடையில் தொகையிடுக.",
        "math": [
          "A=\\int_{-5}^{1}(5-4y-y^2)\\,dy",
          "A=\\left[5y-2y^2-\\frac{y^3}{3}\\right]_{-5}^{1}"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the endpoint values.",
        "ta": "எல்லை மதிப்புகளைக் கழிக்கவும்.",
        "math": [
          "A=\\frac83-\\left(-\\frac{100}{3}\\right)",
          "\\boxed{A=36\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.52": {
    "diagram": null,
    "planEn": "Geometric area counts both lobes positively. Split at the zero «x=\\pi», where sine changes sign.",
    "planTa": "வடிவியல் பரப்பில் இரு வளைவுப் பகுதிகளும் நேர்மமாகக் கணக்கிடப்படும். சைனின் குறி மாறும் பூச்சியமான «x=\\pi»-இல் பிரிக்கவும்.",
    "checkEn": "One positive lobe has area 2, and the second has the same area by translation and reflection. The signed integral over the full period is zero, while the geometric area is 4.",
    "checkTa": "ஒரு நேர்ம வளைவுப் பகுதியின் பரப்பு 2; பெயர்ப்பு மற்றும் பிரதிபலிப்பால் மற்றதன் பரப்பும் 2. முழுச் சுற்றின் குறியுள்ள தொகையிடல் பூச்சியம்; வடிவியல் பரப்பு 4.",
    "steps": [
      {
        "m": 1,
        "en": "Identify the sign on each half of the interval.",
        "ta": "இடைவெளியின் ஒவ்வொரு பாதியிலும் குறியை அறிக.",
        "math": [
          "\\sin x\\ge0\\quad(0\\le x\\le\\pi)",
          "\\sin x\\le0\\quad(\\pi\\le x\\le2\\pi)"
        ]
      },
      {
        "m": 1,
        "en": "Integrate positive strip heights on both halves.",
        "ta": "இரு பாதிகளிலும் நேர்மப் பட்டை உயரங்களைத் தொகையிடுக.",
        "math": [
          "A_1=\\int_0^\\pi\\sin x\\,dx=[-\\cos x]_0^\\pi",
          "A_1=2",
          "A_2=-\\int_\\pi^{2\\pi}\\sin x\\,dx",
          "A_2=[\\cos x]_\\pi^{2\\pi}=2"
        ]
      },
      {
        "m": 1,
        "en": "Add the two geometric areas.",
        "ta": "இரு வடிவியல் பரப்புகளையும் கூட்டுக.",
        "math": [
          "\\boxed{A=A_1+A_2=4\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.53": {
    "diagram": null,
    "planEn": "The absolute value reflects the negative half of cosine above the axis. Split at «\\pi/2» and use the appropriate expression on each side.",
    "planTa": "தனிமதிப்பு கோசைனின் எதிர்மப் பாதியை அச்சுக்கு மேலே பிரதிபலிக்கிறது. «\\pi/2»-இல் பிரித்து ஒவ்வொரு பக்கத்திலும் பொருத்தமான கோவையைப் பயன்படுத்துக.",
    "checkEn": "The graph is symmetric about «x=\\pi/2». Each lobe has area «\\int_0^{\\pi/2}\\cos x\\,dx=1», so their combined area is 2.",
    "checkTa": "வரைபடம் «x=\\pi/2»-ஐப் பொறுத்துச் சமச்சீரானது. ஒவ்வொரு பகுதியின் பரப்பும் «\\int_0^{\\pi/2}\\cos x\\,dx=1»; எனவே மொத்தப் பரப்பு 2.",
    "steps": [
      {
        "m": 1,
        "en": "Remove the absolute value by checking the sign of cosine.",
        "ta": "கோசைனின் குறியைச் சரிபார்த்துத் தனிமதிப்புக் குறியை நீக்குக.",
        "math": [
          "|\\cos x|=\\cos x\\quad(0\\le x\\le\\pi/2)",
          "|\\cos x|=-\\cos x\\quad(\\pi/2\\le x\\le\\pi)"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the two positive heights.",
        "ta": "இரு நேர்ம உயரங்களையும் தொகையிடுக.",
        "math": [
          "A_1=\\int_0^{\\pi/2}\\cos x\\,dx=1",
          "A_2=-\\int_{\\pi/2}^{\\pi}\\cos x\\,dx",
          "A_2=-[\\sin x]_{\\pi/2}^{\\pi}=1"
        ]
      },
      {
        "m": 1,
        "en": "Combine the two parts.",
        "ta": "இரு பகுதிகளையும் கூட்டுக.",
        "math": [
          "\\boxed{A=A_1+A_2=2\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.54": {
    "diagram": null,
    "planEn": "First find the intersections. Over the enclosed first-quadrant region, the square-root branch is above the quadratic branch; integrate upper height minus lower height.",
    "planTa": "முதலில் வெட்டுப் புள்ளிகளைக் காண்க. முதல் கால்வட்டத்தின் அடைபட்ட அரங்கத்தில் வர்க்கமூலக் கிளை இருபடிக் கிளைக்கு மேலே உள்ளது; மேல் உயரத்திலிருந்து கீழ் உயரத்தைக் கழித்துத் தொகையிடுக.",
    "checkEn": "The equations interchange when x and y are swapped. Horizontal strips therefore produce the same integral «\\int_0^4(2\\sqrt y-y^2/4)\\,dy=16/3», confirming both the boundaries and the area.",
    "checkTa": "x, y-ஐப் பரிமாற்றினால் சமன்பாடுகள் ஒன்றுக்கொன்று மாறுகின்றன. எனவே கிடைமட்டப் பட்டைகளும் «\\int_0^4(2\\sqrt y-y^2/4)\\,dy=16/3» என்ற அதே மதிப்பைத் தருகின்றன; எல்லைகளும் பரப்பும் உறுதியாகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Eliminate y to find the intersection x-values.",
        "ta": "வெட்டுப் புள்ளிகளின் x மதிப்புகளைக் காண y-ஐ நீக்குக.",
        "math": [
          "y=\\frac{x^2}{4}",
          "\\left(\\frac{x^2}{4}\\right)^2=4x",
          "x(x^3-64)=0\\Rightarrow x=0,4"
        ]
      },
      {
        "m": 1,
        "en": "Recover the points and identify the upper and lower branches.",
        "ta": "புள்ளிகளைக் கண்டு மேல், கீழ்க் கிளைகளை அடையாளம் காண்க.",
        "math": [
          "(x,y)=(0,0),(4,4)",
          "y_U=2\\sqrt x,\\qquad y_L=\\frac{x^2}{4}"
        ]
      },
      {
        "m": 1,
        "en": "Subtract lower height from upper height.",
        "ta": "மேல் உயரத்திலிருந்து கீழ் உயரத்தைக் கழிக்கவும்.",
        "math": [
          "A=\\int_0^4\\left(2\\sqrt x-\\frac{x^2}{4}\\right)dx"
        ]
      },
      {
        "m": 1,
        "en": "Integrate each power.",
        "ta": "ஒவ்வோர் அடுக்கையும் தொகையிடுக.",
        "math": [
          "A=\\left[\\frac43x^{3/2}-\\frac{x^3}{12}\\right]_0^4"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the endpoint difference.",
        "ta": "எல்லை மதிப்புகளின் வேறுபாட்டைக் காண்க.",
        "math": [
          "A=\\frac{32}{3}-\\frac{16}{3}",
          "\\boxed{A=\\frac{16}{3}\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "July 2026",
      "question": "42B",
      "marks": 5
    }
  },
  "g12-ch9-example-9.55": {
    "diagram": null,
    "planEn": "Both graphs are symmetric about the y-axis. Find the area of the right-hand lobe, where the straight line is above the parabola, then double it.",
    "planTa": "இரு வரைபடங்களும் y-அச்சைப் பொறுத்துச் சமச்சீரானவை. வலது பகுதியில் நேர்கோடு பரவளையத்திற்கு மேலே உள்ளது; அந்தப் பரப்பைக் கண்டு இரட்டிக்கவும்.",
    "checkEn": "On «0<x<1», «x-x^2» is positive, and the left lobe is its mirror image. Each lobe has area «1/6», so both together give «1/3».",
    "checkTa": "«0<x<1»-இல் «x-x^2» நேர்மம்; இடதுபகுதி அதன் பிரதிபலிப்பு. ஒவ்வொரு பகுதியின் பரப்பும் «1/6»; இரண்டும் சேர்ந்து «1/3» தருகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Solve for all intersections, including the origin.",
        "ta": "ஆதிப்புள்ளி உட்பட எல்லா வெட்டுப் புள்ளிகளையும் காண்க.",
        "math": [
          "x^2=|x|\\Rightarrow |x|(|x|-1)=0",
          "x=-1,0,1"
        ]
      },
      {
        "m": 1,
        "en": "Use symmetry and the upper-minus-lower rule on the right half.",
        "ta": "சமச்சீரையும் வலது பாதியில் மேல் உயரம் கழித்தல் கீழ் உயரம் விதியையும் பயன்படுத்துக.",
        "math": [
          "A=2\\int_0^1(x-x^2)\\,dx",
          "A=2\\left[\\frac{x^2}{2}-\\frac{x^3}{3}\\right]_0^1"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate and include both lobes.",
        "ta": "மதிப்பிட்டு இரு பகுதிகளையும் சேர்க்கவும்.",
        "math": [
          "A=2\\left(\\frac12-\\frac13\\right)",
          "\\boxed{A=\\frac13\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.56": {
    "diagram": null,
    "planEn": "Determine which curve stays above the other between the given intersections. The sine curve is the upper boundary throughout this interval.",
    "planTa": "கொடுக்கப்பட்ட வெட்டுப் புள்ளிகளுக்கு இடையில் எந்த வளைவரை மேலே உள்ளது என்பதை அறிக. இந்த முழு இடைவெளியிலும் சைன் வளைவரையே மேல் எல்லை.",
    "checkEn": "Put «u=x-\\pi/4». Then the height difference becomes «\\sqrt2\\sin u» on «0\\le u\\le\\pi», so the area is «\\sqrt2\\cdot2=2\\sqrt2».",
    "checkTa": "«u=x-\\pi/4» என்க. உயரங்களின் வேறுபாடு «0\\le u\\le\\pi»-இல் «\\sqrt2\\sin u» ஆகும்; எனவே பரப்பு «\\sqrt2\\cdot2=2\\sqrt2».",
    "steps": [
      {
        "m": 1,
        "en": "Check the height difference is nonnegative over the full interval.",
        "ta": "முழு இடைவெளியிலும் உயரங்களின் வேறுபாடு எதிர்மமற்றது என்பதைச் சரிபார்க்கவும்.",
        "math": [
          "\\sin x-\\cos x=\\sqrt2\\sin\\left(x-\\frac\\pi4\\right)",
          "0\\le x-\\frac\\pi4\\le\\pi"
        ]
      },
      {
        "m": 1,
        "en": "Integrate upper minus lower.",
        "ta": "மேலுள்ள சார்பிலிருந்து கீழுள்ள சார்பைக் கழித்துத் தொகையிடுக.",
        "math": [
          "A=\\int_{\\pi/4}^{5\\pi/4}(\\sin x-\\cos x)\\,dx",
          "A=[-\\cos x-\\sin x]_{\\pi/4}^{5\\pi/4}"
        ]
      },
      {
        "m": 1,
        "en": "At the upper endpoint both trigonometric values are negative; at the lower endpoint both are positive.",
        "ta": "மேல் எல்லையில் இரு முக்கோணவியல் மதிப்புகளும் எதிர்மம்; கீழ் எல்லையில் இரண்டும் நேர்மம்.",
        "math": [
          "A=\\sqrt2-(-\\sqrt2)",
          "\\boxed{A=2\\sqrt2\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.57": {
    "diagram": null,
    "planEn": "Let «d=|h|» be the distance of the chord from the centre. For «0\\le d<a», symmetry places the smaller segment on the side from d to a; double its upper-half area.",
    "planTa": "மையத்திலிருந்து நாணின் தொலைவை «d=|h|» என்க. «0\\le d<a»-க்கு சமச்சீரால் சிறிய துண்டின் பரப்பை d முதல் a வரையுள்ள பகுதியில் காணலாம்; அதன் மேல் பாதிப் பரப்பை இரட்டிக்கவும்.",
    "checkEn": "At «d=0», the formula gives the semicircle area «\\pi a^2/2». As «d\\to a», it tends to zero. Thus a tangent chord is the zero-area limiting case; for «|h|>a» the line does not cut the circle.",
    "checkTa": "«d=0»-இல் சூத்திரம் அரைவட்டப் பரப்பான «\\pi a^2/2» தருகிறது. «d\\to a»-இல் அது பூச்சியத்தை அணுகுகிறது. எனவே தொடுகோட்டு நிலை பூச்சியப் பரப்புடைய வரம்பு; «|h|>a»-இல் கோடு வட்டத்தை வெட்டாது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the distance from the centre so the formula also covers a chord on the left.",
        "ta": "இடப்புற நாணுக்கும் சூத்திரம் பொருந்த மையத்திலிருந்து தொலைவைப் பயன்படுத்துக.",
        "math": [
          "a>0,\\qquad d=|h|,\\qquad0\\le d<a",
          "y=\\sqrt{a^2-x^2}"
        ]
      },
      {
        "m": 1,
        "en": "By symmetry about the x-axis, double the upper part of the smaller segment.",
        "ta": "x-அச்சைப் பொறுத்த சமச்சீரால் சிறிய துண்டின் மேல் பகுதியை இரட்டிக்கவும்.",
        "math": [
          "A=2\\int_d^a\\sqrt{a^2-x^2}\\,dx"
        ]
      },
      {
        "m": 1,
        "en": "Use the standard semicircle antiderivative.",
        "ta": "வழக்கமான அரைவட்ட எதிர்வகைக்கெழுவைப் பயன்படுத்துக.",
        "math": [
          "F(x)=x\\sqrt{a^2-x^2}",
          "\\qquad{}+a^2\\sin^{-1}\\!\\left(\\frac xa\\right)",
          "A=F(a)-F(d)"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the endpoint values, taking the inverse sine at 1 as a right angle.",
        "ta": "எல்லை மதிப்புகளைக் காண்க; 1-இன் சைன் எதிர்ச் சார்பு மதிப்பு செங்கோணம் ஆகும்.",
        "math": [
          "F(a)=\\frac{\\pi a^2}{2}",
          "F(d)=d\\sqrt{a^2-d^2}",
          "\\qquad{}+a^2\\sin^{-1}\\!\\left(\\frac da\\right)"
        ]
      },
      {
        "m": 1,
        "en": "Use the complementary inverse-trigonometric identity. The final area is in square units.",
        "ta": "நிரப்புக்கோண எதிர் முக்கோணவியல் முற்றொருமையைப் பயன்படுத்துக. இறுதிப் பரப்பு சதுர அலகுகளில் உள்ளது.",
        "math": [
          "\\frac\\pi2-\\sin^{-1}\\!\\left(\\frac da\\right)=\\cos^{-1}\\!\\left(\\frac da\\right)",
          "\\boxed{\\begin{aligned}A={}&a^2\\cos^{-1}\\!\\left(\\frac da\\right)\\\\&-d\\sqrt{a^2-d^2}\\end{aligned}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.58": {
    "diagram": null,
    "planEn": "Find the first-quadrant intersection, then use horizontal strips from the y-axis. The right boundary changes from the parabola to the line at height 2.",
    "planTa": "முதல் கால்வட்ட வெட்டுப் புள்ளியைக் கண்டு y-அச்சிலிருந்து கிடைமட்டப் பட்டைகளைப் பயன்படுத்துக. உயரம் 2-இல் வலது எல்லை பரவளையத்திலிருந்து கோட்டுக்கு மாறுகிறது.",
    "checkEn": "A single vertical-strip integral gives «\\int_0^1(3-x-2\\sqrt x)\\,dx=7/6». The second algebraic intersection «(9,-6)» lies outside the first quadrant and is excluded.",
    "checkTa": "ஒரே செங்குத்துப் பட்டைத் தொகையிடலான «\\int_0^1(3-x-2\\sqrt x)\\,dx=7/6» இதைச் சரிபார்க்கிறது. மற்ற இயற்கணித வெட்டுப் புள்ளியான «(9,-6)» முதல் கால்வட்டத்திற்கு வெளியே இருப்பதால் எடுத்துக்கொள்ளப்படாது.",
    "steps": [
      {
        "m": 1,
        "en": "Find the intersections by substituting x from the line into the parabola.",
        "ta": "கோட்டிலிருந்து x-ஐப் பரவளையத்தில் பிரதியிட்டு வெட்டுப் புள்ளிகளைக் காண்க.",
        "math": [
          "x=3-y,\\qquad y^2=4(3-y)",
          "(y-2)(y+6)=0",
          "y=2\\Rightarrow(x,y)=(1,2)"
        ]
      },
      {
        "m": 1,
        "en": "The line meets the y-axis at height 3. Identify the right boundary on each height interval.",
        "ta": "கோடு y-அச்சை உயரம் 3-இல் சந்திக்கும். ஒவ்வொரு உயர இடைவெளியிலும் வலது எல்லையை அடையாளம் காண்க.",
        "math": [
          "x_R=\\frac{y^2}{4}\\quad(0\\le y\\le2)",
          "x_R=3-y\\quad(2\\le y\\le3)",
          "x_L=0"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the lower part from the axis to the parabola.",
        "ta": "கீழ்ப் பகுதியில் அச்சிலிருந்து பரவளையம் வரை தொகையிடுக.",
        "math": [
          "A_1=\\int_0^2\\frac{y^2}{4}\\,dy",
          "A_1=\\left[\\frac{y^3}{12}\\right]_0^2=\\frac23"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the upper part from the axis to the straight line.",
        "ta": "மேல் பகுதியில் அச்சிலிருந்து நேர்கோடு வரை தொகையிடுக.",
        "math": [
          "A_2=\\int_2^3(3-y)\\,dy",
          "A_2=\\left[3y-\\frac{y^2}{2}\\right]_2^3=\\frac12"
        ]
      },
      {
        "m": 1,
        "en": "Add the two disjoint parts.",
        "ta": "ஒன்றோடொன்று மேற்பொருந்தாத இரு பகுதிகளைக் கூட்டுக.",
        "math": [
          "A=\\frac23+\\frac12",
          "\\boxed{A=\\frac76\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true,
    "historical": {
      "session": "June 2025",
      "question": "42B",
      "marks": 5
    }
  },
  "g12-ch9-example-9.59": {
    "diagram": null,
    "planEn": "Find the triangle vertices. Horizontal strips avoid splitting the region: their width is the right-hand line minus the left-hand line.",
    "planTa": "முக்கோணத்தின் முனைகளைக் காண்க. கிடைமட்டப் பட்டைகளால் அரங்கத்தைப் பிரிக்க வேண்டியதில்லை: அவற்றின் அகலம் வலப்புறக் கோட்டின் x மதிப்பு கழித்தல் இடப்புறக் கோட்டின் x மதிப்பு.",
    "checkEn": "The x-axis base runs from «-4» to 3, so its length is 7. The lowest vertex has height «-5», giving altitude 5. The triangle formula gives «\\tfrac12\\cdot7\\cdot5=35/2».",
    "checkTa": "x-அச்சிலுள்ள அடிப்பக்கம் «-4» முதல் 3 வரை; அதன் நீளம் 7. கீழ் முனையின் y மதிப்பு «-5» என்பதால் உயரம் 5. முக்கோணச் சூத்திரம் «\\tfrac12\\cdot7\\cdot5=35/2» தருகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Find the two x-intercepts and solve the pair of lines for the lower vertex.",
        "ta": "இரு x-வெட்டுகளைக் கண்டு கோடுகளைத் தீர்த்து கீழ் முனையைக் காண்க.",
        "math": [
          "y=0\\Rightarrow x=3,-4",
          "y=-4-x",
          "5x-2(-4-x)=15\\Rightarrow x=1",
          "(x,y)=(1,-5)"
        ]
      },
      {
        "m": 1,
        "en": "Write the horizontal strip width and integrate from −5 to 0.",
        "ta": "கிடைமட்டப் பட்டையின் அகலத்தை எழுதி −5 முதல் 0 வரை தொகையிடுக.",
        "math": [
          "x_R=\\frac{15+2y}{5},\\qquad x_L=-4-y",
          "x_R-x_L=7+\\frac{7y}{5}",
          "A=\\int_{-5}^0\\left(7+\\frac{7y}{5}\\right)dy"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the antiderivative at both limits.",
        "ta": "இரு எல்லைகளிலும் எதிர்வகைக்கெழுவை மதிப்பிடுக.",
        "math": [
          "A=\\left[7y+\\frac{7y^2}{10}\\right]_{-5}^0",
          "A=0-\\left(-35+\\frac{35}{2}\\right)",
          "\\boxed{A=\\frac{35}{2}\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.60": {
    "diagram": null,
    "planEn": "Find equations of the three sides. The upper boundary changes at vertex C on the y-axis, while AB stays the lower boundary.",
    "planTa": "மூன்று பக்கங்களின் சமன்பாடுகளைக் காண்க. y-அச்சிலுள்ள C முனையில் மேல் எல்லை மாறும்; AB தொடர்ந்து கீழ் எல்லையாக இருக்கும்.",
    "checkEn": "The vectors from A are «B-A=(4,1)» and «C-A=(1,4)». Half the absolute determinant is «|16-1|/2=15/2», independently checking the integral.",
    "checkTa": "A-இலிருந்து வெக்டர்கள் «B-A=(4,1)», «C-A=(1,4)». அணிக்கோவையின் தனிமதிப்பின் பாதி «|16-1|/2=15/2»; இது தொகையிடலைத் தனியாகச் சரிபார்க்கிறது.",
    "steps": [
      {
        "m": 2,
        "en": "Find each side slope from its two vertices, then use a vertex in the point-slope equation.",
        "ta": "ஒவ்வொரு பக்கத்தின் சாய்வையும் அதன் இரு முனைகளிலிருந்து கண்டு, புள்ளி–சாய்வுச் சமன்பாட்டில் ஒரு முனையைப் பயன்படுத்துக.",
        "math": [
          "y-y_1=m(x-x_1)",
          "m_{AB}=\\frac{2-1}{3-(-1)}=\\frac14",
          "AB:\\quad y=\\frac{x+5}{4}",
          "m_{AC}=\\frac{5-1}{0-(-1)}=4",
          "AC:\\quad y=4x+5",
          "m_{BC}=\\frac{5-2}{0-3}=-1",
          "BC:\\quad y=-x+5"
        ]
      },
      {
        "m": 2,
        "en": "Integrate the two upper boundaries and subtract the area under AB.",
        "ta": "இரு மேல் எல்லைகளையும் தொகையிட்டு AB-க்குக் கீழுள்ள பரப்பைக் கழிக்கவும்.",
        "math": [
          "U_1=\\int_{-1}^{0}(4x+5)\\,dx",
          "U_1=[2x^2+5x]_{-1}^{0}=3",
          "U_2=\\int_0^3(-x+5)\\,dx",
          "U_2=\\left[-\\frac{x^2}{2}+5x\\right]_0^3=\\frac{21}{2}",
          "L=\\int_{-1}^3\\frac{x+5}{4}\\,dx",
          "L=\\left[\\frac{x^2}{8}+\\frac{5x}{4}\\right]_{-1}^3=6"
        ]
      },
      {
        "m": 1,
        "en": "Combine the areas; the part below AB cancels.",
        "ta": "பரப்புகளைச் சேர்க்கவும்; AB-க்குக் கீழுள்ள பகுதி கழிக்கப்படுகிறது.",
        "math": [
          "A=U_1+U_2-L",
          "A=3+\\frac{21}{2}-6",
          "\\boxed{A=\\frac{15}{2}\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.61": {
    "diagram": null,
    "planEn": "Derive the tangent and normal at the given circle point. They meet the x-axis at different points, so split vertical strips at the point of tangency.",
    "planTa": "கொடுக்கப்பட்ட வட்டப் புள்ளியில் தொடுகோட்டையும் செங்கோட்டையும் காண்க. அவை x-அச்சை வெவ்வேறு புள்ளிகளில் சந்திப்பதால், தொடுபுள்ளியின் x மதிப்பில் செங்குத்துப் பட்டைகளைப் பிரிக்கவும்.",
    "checkEn": "The triangle has x-axis base 4 and altitude «\\sqrt3», so its area is «2\\sqrt3». Horizontal strips also give «\\int_0^{\\sqrt3}(4-\\sqrt3y-y/\\sqrt3)\\,dy=2\\sqrt3».",
    "checkTa": "முக்கோணத்தின் x-அச்சு அடிப்பக்கம் 4; உயரம் «\\sqrt3». ஆகவே பரப்பு «2\\sqrt3». கிடைமட்டப் பட்டைகளும் «\\int_0^{\\sqrt3}(4-\\sqrt3y-y/\\sqrt3)\\,dy=2\\sqrt3» தருகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the circle implicitly and evaluate the tangent slope at P.",
        "ta": "வட்டத்தை மறைமுகமாக வகையிட்டு P-இல் தொடுகோட்டுச் சாய்வைக் காண்க.",
        "math": [
          "2x+2yy^\\prime=0",
          "y^\\prime=-\\frac xy",
          "P=(1,\\sqrt3),\\qquad m_T=-\\frac1{\\sqrt3}"
        ]
      },
      {
        "m": 1,
        "en": "Write the tangent and find its x-intercept.",
        "ta": "தொடுகோட்டை எழுதி அதன் x-வெட்டைக் காண்க.",
        "math": [
          "y-\\sqrt3=-\\frac{x-1}{\\sqrt3}",
          "x+\\sqrt3y=4",
          "y=0\\Rightarrow x=4"
        ]
      },
      {
        "m": 1,
        "en": "The normal has the negative reciprocal slope and passes through the origin.",
        "ta": "செங்கோட்டின் சாய்வு தொடுகோட்டுச் சாய்வின் எதிர்மத் தலைகீழி; அது ஆதிப்புள்ளி வழியே செல்கிறது.",
        "math": [
          "m_N=\\sqrt3",
          "y-\\sqrt3=\\sqrt3(x-1)",
          "y=\\sqrt3x"
        ]
      },
      {
        "m": 1,
        "en": "The normal bounds the first strip region and the tangent bounds the second.",
        "ta": "முதல் பட்டைப் பகுதியைச் செங்கோடும் இரண்டாம் பகுதியைத் தொடுகோடும் எல்லைப்படுத்துகின்றன.",
        "math": [
          "A_1=\\int_0^1\\sqrt3x\\,dx=\\frac{\\sqrt3}{2}",
          "A_2=\\int_1^4\\frac{4-x}{\\sqrt3}\\,dx",
          "A_2=\\frac1{\\sqrt3}\\left[4x-\\frac{x^2}{2}\\right]_1^4",
          "A_2=\\frac9{2\\sqrt3}"
        ]
      },
      {
        "m": 1,
        "en": "Add and simplify the two areas.",
        "ta": "இரு பரப்புகளையும் கூட்டிச் சுருக்குக.",
        "math": [
          "A=\\frac{\\sqrt3}{2}+\\frac{3\\sqrt3}{2}",
          "\\boxed{A=2\\sqrt3\\text{ square units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.62": {
    "diagram": null,
    "planEn": "Rotate the upper semicircle about the x-axis. Each thin slice forms a disk whose radius is y, so integrate «\\pi y^2» over the sphere diameter.",
    "planTa": "மேல் அரைவட்டத்தை x-அச்சைப் பொறுத்துச் சுழற்றுக. ஒவ்வொரு மெல்லிய துண்டும் y ஆரமுடைய வட்டத்தட்டை உருவாக்கும்; எனவே கோளத்தின் விட்டம் முழுவதும் «\\pi y^2»-ஐத் தொகையிடுக.",
    "checkEn": "The sphere occupies two-thirds of its surrounding cylinder, whose radius is a and height is «2a»: «(2/3)(\\pi a^2)(2a)=4\\pi a^3/3». The result scales with the cube of the radius.",
    "checkTa": "கோளம் தன்னைச் சுற்றியுள்ள உருளையின் மூன்றில் இரண்டு பங்கை அடைக்கிறது. உருளையின் ஆரம் a, உயரம் «2a» என்பதால் «(2/3)(\\pi a^2)(2a)=4\\pi a^3/3». விடை ஆரத்தின் கன அடுக்கிற்கு ஏற்ப மாறுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Use the circle equation to find the squared disk radius.",
        "ta": "வட்டச் சமன்பாட்டிலிருந்து வட்டத்தட்டின் ஆர வர்க்கத்தைக் காண்க.",
        "math": [
          "x^2+y^2=a^2,\\qquad a>0",
          "y^2=a^2-x^2,\\qquad-a\\le x\\le a"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the disk areas and use even symmetry.",
        "ta": "வட்டத்தட்டுப் பரப்புகளைத் தொகையிட்டு இரட்டைப் படைச் சமச்சீரைப் பயன்படுத்துக.",
        "math": [
          "V=\\pi\\int_{-a}^a(a^2-x^2)\\,dx",
          "V=2\\pi\\left[a^2x-\\frac{x^3}{3}\\right]_0^a"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate at the radius and simplify.",
        "ta": "ஆர எல்லையில் மதிப்பிட்டுச் சுருக்குக.",
        "math": [
          "V=2\\pi\\left(a^3-\\frac{a^3}{3}\\right)",
          "\\boxed{V=\\frac43\\pi a^3\\text{ cubic units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.63": {
    "diagram": null,
    "planEn": "A cone is generated by rotating a right triangle about its height. Similar triangles make the disk radius grow linearly from zero to r.",
    "planTa": "ஒரு செங்கோண முக்கோணத்தை அதன் உயரத்தைப் பொறுத்துச் சுழற்றினால் கூம்பு உருவாகும். வடிவொத்த முக்கோணங்களால் வட்டத்தட்டின் ஆரம் பூச்சியத்திலிருந்து r வரை நேரியலாக அதிகரிக்கும்.",
    "checkEn": "The mean squared-radius factor on the unit interval is «\\int_0^1t^2\\,dt=1/3». Thus the cone has one-third the volume of a cylinder with the same base and height.",
    "checkTa": "அலகு இடைவெளியில் ஆர வர்க்கக் காரணியின் சராசரி «\\int_0^1t^2\\,dt=1/3». எனவே அதே அடிப்பக்கமும் உயரமும் உள்ள உருளையின் கன அளவில் மூன்றில் ஒரு பங்கு கூம்பிற்கு உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Place the vertex at the origin and the base at x = h. The radius follows the sloping side.",
        "ta": "கூம்பின் உச்சியை ஆதிப்புள்ளியிலும் அடிப்பக்கத்தை x = h-இலும் வைக்கவும். ஆரம் சாய்வுப் பக்கத்தைப் பின்பற்றும்.",
        "math": [
          "y=\\frac rhx,\\qquad0\\le x\\le h",
          "r>0,\\qquad h>0"
        ]
      },
      {
        "m": 1,
        "en": "Square the radius for each disk area.",
        "ta": "ஒவ்வொரு வட்டத்தட்டின் பரப்பிற்கும் ஆரத்தை வர்க்கப்படுத்துக.",
        "math": [
          "V=\\pi\\int_0^h\\left(\\frac rhx\\right)^2dx",
          "V=\\frac{\\pi r^2}{h^2}\\left[\\frac{x^3}{3}\\right]_0^h"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate and cancel two powers of the height.",
        "ta": "மதிப்பிட்டு உயரத்தின் இரு அடுக்குகளைச் சுருக்குக.",
        "math": [
          "V=\\frac{\\pi r^2}{h^2}\\cdot\\frac{h^3}{3}",
          "\\boxed{V=\\frac13\\pi r^2h\\text{ cubic units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.64": {
    "diagram": null,
    "planEn": "Measure x from the sphere centre along the cap axis. A cap of height h occupies the interval from «r-h» to r; the cross-section radius comes from the circle equation.",
    "planTa": "மூடியின் அச்சு வழியே கோள மையத்திலிருந்து x-ஐ அளக்கவும். h உயரமுள்ள கோள மூடி «r-h» முதல் r வரையுள்ள இடைவெளியில் அமையும்; குறுக்குவெட்டு ஆரம் வட்டச் சமன்பாட்டிலிருந்து கிடைக்கும்.",
    "checkEn": "The endpoint checks are «V(0)=0», «V(r)=2\\pi r^3/3» for a hemisphere, and «V(2r)=4\\pi r^3/3» for the full sphere. All match the geometry.",
    "checkTa": "எல்லைச் சோதனைகள் «V(0)=0», அரைக்கோளத்திற்கு «V(r)=2\\pi r^3/3», முழுக் கோளத்திற்கு «V(2r)=4\\pi r^3/3». அனைத்தும் வடிவியலுடன் பொருந்துகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "Set the valid height range and write the squared cross-section radius.",
        "ta": "செல்லுபடியாகும் உயர வரம்பை அமைத்து குறுக்குவெட்டு ஆர வர்க்கத்தை எழுதுக.",
        "math": [
          "r>0,\\qquad0\\le h\\le2r",
          "y^2=r^2-x^2,\\qquad r-h\\le x\\le r"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the disk areas over the cap thickness.",
        "ta": "மூடியின் தடிமன் முழுவதும் வட்டத்தட்டுப் பரப்புகளைத் தொகையிடுக.",
        "math": [
          "V=\\pi\\int_{r-h}^{r}(r^2-x^2)\\,dx",
          "V=\\pi\\left[r^2x-\\frac{x^3}{3}\\right]_{r-h}^{r}"
        ]
      },
      {
        "m": 1,
        "en": "Use the endpoint difference, expand the cube, and cancel. The volume is in cubic units.",
        "ta": "எல்லை வேறுபாட்டைப் பயன்படுத்தி கன அடுக்கை விரித்துச் சுருக்குக. கன அளவு கன அலகுகளில் உள்ளது.",
        "math": [
          "V=\\pi\\left(r^2h-\\frac{r^3-(r-h)^3}{3}\\right)",
          "r^3-(r-h)^3=3r^2h-3rh^2+h^3",
          "V=\\pi\\left(rh^2-\\frac{h^3}{3}\\right)",
          "\\boxed{V=\\frac{\\pi h^2}{3}(3r-h)}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.65": {
    "diagram": null,
    "planEn": "The rotation axis is the x-axis, so the disk radius is the curve height «y=x^2». Square that height before integrating.",
    "planTa": "சுழற்சி அச்சு x-அச்சு என்பதால் வட்டத்தட்டின் ஆரம் வளைவரையின் உயரமான «y=x^2». தொகையிடுவதற்கு முன் அந்த உயரத்தை வர்க்கப்படுத்துக.",
    "checkEn": "Cylindrical shells provide an independent check: «2\\pi\\int_0^1y(1-\\sqrt y)\\,dy=\\pi/5». The radius increases from zero to one, so the volume is also less than the unit cylinder volume «\\pi».",
    "checkTa": "உருளை ஓடுகள் தனிச் சோதனை தருகின்றன: «2\\pi\\int_0^1y(1-\\sqrt y)\\,dy=\\pi/5». ஆரம் பூச்சியத்திலிருந்து ஒன்று வரை அதிகரிப்பதால் கன அளவு அலகு உருளையின் «\\pi» கன அளவை விடவும் குறைவாக உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Identify the disk radius and its squared value.",
        "ta": "வட்டத்தட்டின் ஆரத்தையும் அதன் வர்க்கத்தையும் அறிக.",
        "math": [
          "y=x^2,\\qquad y^2=x^4",
          "0\\le x\\le1"
        ]
      },
      {
        "m": 1,
        "en": "Integrate the circular cross-section area.",
        "ta": "வட்டக் குறுக்குவெட்டுப் பரப்பைத் தொகையிடுக.",
        "math": [
          "V=\\pi\\int_0^1x^4\\,dx",
          "V=\\pi\\left[\\frac{x^5}{5}\\right]_0^1"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate the two endpoint values.",
        "ta": "இரு எல்லை மதிப்புகளைக் காண்க.",
        "math": [
          "V=\\pi\\left(\\frac15-0\\right)",
          "\\boxed{V=\\frac\\pi5\\text{ cubic units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.66": {
    "diagram": null,
    "planEn": "Since «a>b>0», the major axis is the x-axis. Rotating the ellipse about this axis makes disks with radius y; use symmetry to integrate one half.",
    "planTa": "«a>b>0» என்பதால் நெட்டச்சு x-அச்சு. நீள்வட்டத்தை இந்த அச்சைப் பொறுத்துச் சுழற்றினால் y ஆரமுள்ள வட்டத்தட்டுகள் உருவாகும்; சமச்சீரால் ஒரு பாதியைத் தொகையிடுக.",
    "checkEn": "Setting «b=a» gives the sphere volume «4\\pi a^3/3». The ellipsoid also has two-thirds of the surrounding cylinder volume «2\\pi ab^2».",
    "checkTa": "«b=a» எனில் கோளத்தின் «4\\pi a^3/3» கன அளவு கிடைக்கும். நீள்வட்டத் திண்மத்தின் கன அளவு சுற்றியுள்ள உருளையின் «2\\pi ab^2» கன அளவில் மூன்றில் இரண்டு பங்காகும்.",
    "steps": [
      {
        "m": 1,
        "en": "Solve the ellipse equation for the squared disk radius.",
        "ta": "வட்டத்தட்டின் ஆர வர்க்கத்திற்காக நீள்வட்டச் சமன்பாட்டை மாற்றுக.",
        "math": [
          "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1",
          "y^2=\\frac{b^2}{a^2}(a^2-x^2)",
          "a>b>0"
        ]
      },
      {
        "m": 1,
        "en": "Integrate from −a to a, doubling the nonnegative half.",
        "ta": "−a முதல் a வரை தொகையிடுக; எதிர்மமற்ற பாதியின் மதிப்பை இரட்டிக்கவும்.",
        "math": [
          "V=\\frac{\\pi b^2}{a^2}\\int_{-a}^{a}(a^2-x^2)\\,dx",
          "V=\\frac{2\\pi b^2}{a^2}\\left[a^2x-\\frac{x^3}{3}\\right]_0^a"
        ]
      },
      {
        "m": 1,
        "en": "Evaluate and simplify the powers of a.",
        "ta": "மதிப்பிட்டு a-இன் அடுக்குகளைச் சுருக்குக.",
        "math": [
          "V=\\frac{2\\pi b^2}{a^2}\\cdot\\frac{2a^3}{3}",
          "\\boxed{V=\\frac{4\\pi ab^2}{3}\\text{ cubic units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.67": {
    "diagram": null,
    "planEn": "Rotation is about the y-axis, so x is the disk radius and y is the integration variable. Expand the squared radius and use its even symmetry.",
    "planTa": "சுழற்சி y-அச்சைப் பொறுத்தது என்பதால் x வட்டத்தட்டின் ஆரம்; y தொகையிடும் மாறி. ஆர வர்க்கத்தை விரித்து அதன் இரட்டைப் படைச் சமச்சீரைப் பயன்படுத்துக.",
    "checkEn": "Throughout «-1\\le y\\le1», the radius lies between 1 and 2. Hence the volume lies between «2\\pi» and «8\\pi»; «56\\pi/15» satisfies this. The squared-radius polynomial is also nonnegative and even.",
    "checkTa": "«-1\\le y\\le1» முழுவதும் ஆரம் 1-க்கும் 2-க்கும் இடையில் உள்ளது. ஆகவே கன அளவு «2\\pi»-க்கும் «8\\pi»-க்கும் இடையில் இருக்கும்; «56\\pi/15» இதைப் பூர்த்திசெய்கிறது. ஆர வர்க்கப் பல்லுறுப்பும் எதிர்மமற்ற இரட்டைப் படைச் சார்பாகும்.",
    "steps": [
      {
        "m": 1,
        "en": "The region reaches the rotation axis, so each cross-section is a full disk.",
        "ta": "அரங்கம் சுழற்சி அச்சைத் தொடுவதால் ஒவ்வொரு குறுக்குவெட்டும் முழு வட்டத்தட்டு.",
        "math": [
          "x=y^2+1,\\qquad-1\\le y\\le1",
          "V=\\pi\\int_{-1}^{1}(y^2+1)^2\\,dy"
        ]
      },
      {
        "m": 1,
        "en": "Expand and double the integral over the upper half.",
        "ta": "விரித்து மேல் பாதித் தொகையிடலை இரட்டிக்கவும்.",
        "math": [
          "(y^2+1)^2=y^4+2y^2+1",
          "V=2\\pi\\int_0^1(y^4+2y^2+1)\\,dy",
          "V=2\\pi\\left[\\frac{y^5}{5}+\\frac{2y^3}{3}+y\\right]_0^1"
        ]
      },
      {
        "m": 1,
        "en": "Combine the rational terms.",
        "ta": "விகிதமுறு உறுப்புகளைக் கூட்டுக.",
        "math": [
          "V=2\\pi\\left(\\frac15+\\frac23+1\\right)",
          "\\boxed{V=\\frac{56\\pi}{15}\\text{ cubic units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.68": {
    "diagram": null,
    "planEn": "Use disks perpendicular to the y-axis. Rewrite the given curve to obtain «x^2» directly; there is no need to take another square root before integration.",
    "planTa": "y-அச்சுக்குச் செங்குத்தான வட்டத்தட்டுகளைப் பயன்படுத்துக. «x^2»-ஐ நேரடியாகப் பெறக் கொடுக்கப்பட்ட வளைவரையை மாற்றுக; தொகையிடுவதற்கு முன் மீண்டும் வர்க்கமூலம் காணத் தேவையில்லை.",
    "checkEn": "At heights 1 and 6, the squared radii are «160/9» and 80. Thus the volume must lie between «800\\pi/9» and «400\\pi», which «5600\\pi/27» does. Expanding the antiderivative difference also gives «45+(216-1)/3=350/3».",
    "checkTa": "உயரங்கள் 1 மற்றும் 6-இல் ஆர வர்க்கங்கள் «160/9», 80. ஆகவே கன அளவு «800\\pi/9»-க்கும் «400\\pi»-க்கும் இடையில் இருக்க வேண்டும்; «5600\\pi/27» அதற்குள் உள்ளது. எதிர்வகைக்கெழு வேறுபாட்டை விரித்தாலும் «45+(216-1)/3=350/3» கிடைக்கும்.",
    "steps": [
      {
        "m": 1,
        "en": "Square the given relation and isolate the squared radius. The given branch has x at least 4.",
        "ta": "கொடுக்கப்பட்ட தொடர்பை வர்க்கப்படுத்தி ஆர வர்க்கத்தைத் தனிமைப்படுத்துக. கொடுக்கப்பட்ட கிளையில் x குறைந்தது 4 ஆகும்.",
        "math": [
          "y=\\frac34\\sqrt{x^2-16}",
          "\\frac{16y^2}{9}=x^2-16",
          "x^2=\\frac{16}{9}(9+y^2)"
        ]
      },
      {
        "m": 1,
        "en": "Integrate full disks from height 1 to height 6.",
        "ta": "உயரம் 1 முதல் 6 வரை முழு வட்டத்தட்டுகளைத் தொகையிடுக.",
        "math": [
          "V=\\frac{16\\pi}{9}\\int_1^6(9+y^2)\\,dy",
          "V=\\frac{16\\pi}{9}\\left[9y+\\frac{y^3}{3}\\right]_1^6"
        ]
      },
      {
        "m": 1,
        "en": "Subtract the lower endpoint before multiplying by the constant.",
        "ta": "மாறிலியால் பெருக்குவதற்கு முன் கீழ் எல்லை மதிப்பைக் கழிக்கவும்.",
        "math": [
          "\\left[9y+\\frac{y^3}{3}\\right]_1^6",
          "=126-\\frac{28}{3}=\\frac{350}{3}",
          "\\boxed{V=\\frac{5600\\pi}{27}\\text{ cubic units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-example-9.69": {
    "diagram": null,
    "planEn": "Express the logarithmic curve as x in terms of y because the rotation axis is the y-axis. The region runs from the axis to the curve, producing full disks.",
    "planTa": "சுழற்சி அச்சு y-அச்சு என்பதால் மடக்கை வளைவரையை y-இன் சார்பாக x என எழுதுக. அரங்கம் அச்சிலிருந்து வளைவரை வரை இருப்பதால் முழு வட்டத்தட்டுகள் உருவாகும்.",
    "checkEn": "For a variable upper height «H\\ge0», the same method gives «V(H)=\\pi(e^{2H}-1)/2». Differentiating gives «V^\\prime(H)=\\pi e^{2H}», exactly the area of the top disk, and «V(0)=0».",
    "checkTa": "மாறும் மேல் உயரம் «H\\ge0»-க்கு இதே முறை «V(H)=\\pi(e^{2H}-1)/2» தருகிறது. வகையிட்டால் «V^\\prime(H)=\\pi e^{2H}» கிடைக்கும்; இது மேல் வட்டத்தட்டின் பரப்பே. மேலும் «V(0)=0».",
    "steps": [
      {
        "m": 1,
        "en": "Invert the natural logarithm and identify the radius over the given heights.",
        "ta": "இயல் மடக்கையை எதிர்மாற்றி கொடுக்கப்பட்ட உயரங்களில் ஆரத்தை அறிக.",
        "math": [
          "y=\\log x\\Rightarrow x=e^y",
          "0\\le y\\le2"
        ]
      },
      {
        "m": 1,
        "en": "Square the radius to obtain the disk area, then integrate in y.",
        "ta": "வட்டத்தட்டுப் பரப்பைக் காண ஆரத்தை வர்க்கப்படுத்தி y-ஐப் பொறுத்துத் தொகையிடுக.",
        "math": [
          "V=\\pi\\int_0^2x^2\\,dy",
          "V=\\pi\\int_0^2e^{2y}\\,dy",
          "V=\\pi\\left[\\frac{e^{2y}}2\\right]_0^2"
        ]
      },
      {
        "m": 1,
        "en": "The lower endpoint contributes 1, not zero.",
        "ta": "கீழ் எல்லை மதிப்பு பூச்சியம் அல்ல; அது 1 ஆகும்.",
        "math": [
          "V=\\frac\\pi2(e^4-e^0)",
          "\\boxed{V=\\frac\\pi2(e^4-1)\\text{ cubic units}}"
        ]
      }
    ],
    "figureRequired": true
  },
  "g12-ch9-ex9.1-q1": {
    "diagram": null,
    "planEn": "The printed partition starts at 1.1. Include the lower limit 1 to obtain five equal subintervals, each of width «\\Delta x=\\dfrac{1.5-1}{5}=0.1». Use the left endpoint of each subinterval as its rectangle height.",
    "checkEn": "The function is increasing, so the left-end sum is smaller than the exact integral. «\\int_1^{1.5}x\\,dx=\\dfrac{5}{8}=0.625» confirms this.",
    "planTa": "அச்சிடப்பட்ட பிரிவினைப் புள்ளிகள் 1.1-இல் தொடங்குகின்றன. கீழ் எல்லை 1-ஐச் சேர்த்தால் ஐந்து சம பகுதி இடைவெளிகள் கிடைக்கும். அகலம் «\\Delta x=\\dfrac{1.5-1}{5}=0.1». ஒவ்வொரு பகுதி இடைவெளியின் இடது முனை மதிப்பைச் செவ்வகத்தின் உயரமாகப் பயன்படுத்துக.",
    "checkTa": "சார்பு ஏறுவதால் இடது-முனைக் கூட்டுத்தொகை துல்லியத் தொகையீட்டைவிடக் குறைவு. «\\int_1^{1.5}x\\,dx=\\dfrac{5}{8}=0.625» இதை உறுதிப்படுத்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Include the lower limit and calculate the width.",
        "ta": "கீழ் எல்லையைச் சேர்த்து அகலத்தைக் கணக்கிடுக.",
        "math": [
          "\\Delta x=\\dfrac{1.5-1}{5}=0.1"
        ]
      },
      {
        "m": 1,
        "en": "Use the five left endpoints and multiply the sum by the width.",
        "ta": "ஐந்து இடது முனை மதிப்புகளின் கூட்டுத்தொகையை அகலத்தால் பெருக்குக.",
        "math": [
          "L_5=0.1(1+1.1+1.2+1.3+1.4)"
        ]
      },
      {
        "m": 1,
        "en": "Simplify to obtain the approximate value.",
        "ta": "சுருக்கித் தோராய மதிப்பைக் காண்க.",
        "math": [
          "L_5=0.1(6)=\\boxed{0.6}"
        ]
      }
    ]
  },
  "g12-ch9-ex9.1-q2": {
    "diagram": null,
    "planEn": "The printed partition starts at 1.1. Include the lower limit 1 to obtain five equal subintervals, each of width «\\Delta x=\\dfrac{1.5-1}{5}=0.1». Square each right endpoint to get the rectangle height.",
    "checkEn": "On this positive interval the square function is increasing, so the right-end sum is larger than the exact integral «\\int_1^{1.5}x^2\\,dx=\\dfrac{19}{24}».",
    "planTa": "அச்சிடப்பட்ட பிரிவினைப் புள்ளிகள் 1.1-இல் தொடங்குகின்றன. கீழ் எல்லை 1-ஐச் சேர்த்தால் ஐந்து சம பகுதி இடைவெளிகள் கிடைக்கும். அகலம் «\\Delta x=\\dfrac{1.5-1}{5}=0.1». ஒவ்வொரு வலது முனை மதிப்பையும் வர்க்கப்படுத்திச் செவ்வகத்தின் உயரத்தைக் காண்க.",
    "checkTa": "இந்த நேர்ம இடைவெளியில் வர்க்கச் சார்பு ஏறுவதால் வலது-முனைக் கூட்டுத்தொகை துல்லியத் தொகையீடு «\\int_1^{1.5}x^2\\,dx=\\dfrac{19}{24}»-ஐ விட அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "Include the lower limit and calculate the width.",
        "ta": "கீழ் எல்லையைச் சேர்த்து அகலத்தைக் கணக்கிடுக.",
        "math": [
          "\\Delta x=\\dfrac{1.5-1}{5}=0.1"
        ]
      },
      {
        "m": 1,
        "en": "Square the five right endpoints and multiply their sum by the width.",
        "ta": "ஐந்து வலது முனை மதிப்புகளின் வர்க்கங்களின் கூட்டுத்தொகையை அகலத்தால் பெருக்குக.",
        "math": [
          "\\begin{aligned}R_5={}&0.1(1.1^2+1.2^2+1.3^2\\\\&\\qquad+1.4^2+1.5^2)\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Simplify to obtain the approximate value.",
        "ta": "சுருக்கித் தோராய மதிப்பைக் காண்க.",
        "math": [
          "R_5=0.1(8.55)=\\boxed{0.855}"
        ]
      }
    ]
  },
  "g12-ch9-ex9.1-q3": {
    "diagram": null,
    "planEn": "The printed partition starts at 1.1. Include the lower limit 1 to obtain five equal subintervals, each of width «\\Delta x=\\dfrac{1.5-1}{5}=0.1». The midpoints are 1.05, 1.15, 1.25, 1.35 and 1.45. At each midpoint, subtract its value from 2 to obtain the height.",
    "checkEn": "Since the function is linear, the midpoint sum equals the exact integral «\\int_1^{1.5}(2-x)\\,dx=\\dfrac{3}{8}=0.375».",
    "planTa": "அச்சிடப்பட்ட பிரிவினைப் புள்ளிகள் 1.1-இல் தொடங்குகின்றன. கீழ் எல்லை 1-ஐச் சேர்த்தால் ஐந்து சம பகுதி இடைவெளிகள் கிடைக்கும். அகலம் «\\Delta x=\\dfrac{1.5-1}{5}=0.1». நடுப்புள்ளிகள் 1.05, 1.15, 1.25, 1.35, 1.45. ஒவ்வொரு நடுப்புள்ளி மதிப்பையும் 2-இலிருந்து கழித்து உயரத்தைக் காண்க.",
    "checkTa": "சார்பு நேரியல் என்பதால் நடு-முனைக் கூட்டுத்தொகை துல்லியத் தொகையீடு «\\int_1^{1.5}(2-x)\\,dx=\\dfrac{3}{8}=0.375»-க்குச் சமம்.",
    "steps": [
      {
        "m": 1,
        "en": "Include the lower limit and calculate the width.",
        "ta": "கீழ் எல்லையைச் சேர்த்து அகலத்தைக் கணக்கிடுக.",
        "math": [
          "\\Delta x=\\dfrac{1.5-1}{5}=0.1"
        ]
      },
      {
        "m": 1,
        "en": "Add the five midpoint heights and multiply by the width.",
        "ta": "ஐந்து நடுப்புள்ளி உயரங்களைக் கூட்டி அகலத்தால் பெருக்குக.",
        "math": [
          "\\begin{aligned}M_5={}&0.1(0.95+0.85+0.75\\\\&\\qquad+0.65+0.55)\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Simplify to obtain the approximate value.",
        "ta": "சுருக்கித் தோராய மதிப்பைக் காண்க.",
        "math": [
          "M_5=0.1(3.75)=\\boxed{0.375}"
        ]
      }
    ]
  },
  "g12-ch9-ex9.2-q1-i": {
    "diagram": null,
    "planEn": "Split the interval into n equal parts and use each right endpoint. In «\\Delta x=\\dfrac{1}{n},\\quad x_i=\\dfrac{i}{n}», i indexes the parts from 1 to n. The width multiplies every height, so the constant 4 contributes 4 altogether. The linear term uses «\\displaystyle\\sum_{i=1}^{n}i=\\dfrac{n(n+1)}{2}». As n grows, the width tends to zero and the sums approach the integral.",
    "checkEn": "The exact finite-sum difference is «S_n-\\dfrac{13}{2}=\\dfrac{5}{2n}». It is positive and tends to zero, as expected for right-end rectangles on an increasing graph.",
    "planTa": "இடைவெளியை n சமப் பகுதிகளாகப் பிரித்து வலது முனைகளைப் பயன்படுத்துக. «\\Delta x=\\dfrac{1}{n},\\quad x_i=\\dfrac{i}{n}» என்பதில் i என்பது 1 முதல் n வரையிலான பகுதி எண். ஒவ்வொரு உயரமும் அகலத்தால் பெருக்கப்படுவதால் மாறிலி உறுப்பு மொத்தம் 4 தருகிறது. நேரியல் உறுப்புக்கு «\\displaystyle\\sum_{i=1}^{n}i=\\dfrac{n(n+1)}{2}» என்ற சூத்திரத்தைப் பயன்படுத்துக. n அதிகரிக்கும்போது அகலம் பூச்சியத்தை அணுகுகிறது; கூட்டல்கள் தொகையீட்டை அணுகுகின்றன.",
    "checkTa": "முடிவுறு கூட்டலுக்கும் தொகையீட்டுக்கும் உள்ள வேறுபாடு «S_n-\\dfrac{13}{2}=\\dfrac{5}{2n}». ஏறும் சார்பின் வலது முனைச் செவ்வகங்களுக்குப் பொருந்துமாறு, இந்த வேறுபாடு நேர்மமாக இருந்து பூச்சியத்தை அணுகுகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Choose equal intervals and their right endpoints.",
        "ta": "சமப் பகுதி இடைவெளிகளையும் அவற்றின் வலது முனைகளையும் காண்க.",
        "math": [
          "\\Delta x=\\dfrac{1}{n},\\quad x_i=\\dfrac{i}{n}"
        ]
      },
      {
        "m": 1,
        "en": "Multiply the heights by the width and simplify the sum.",
        "ta": "உயரங்களை அகலத்தால் பெருக்கிக் கூட்டலைச் சுருக்குக.",
        "math": [
          "\\begin{aligned}S_n&=\\dfrac{1}{n}\\sum_{i=1}^{n}\\left(5\\dfrac{i}{n}+4\\right)\\\\&=4+\\dfrac{5}{n^2}\\sum_{i=1}^{n}i\\end{aligned}",
          "\\displaystyle\\sum_{i=1}^{n}i=\\dfrac{n(n+1)}{2}",
          "S_n=4+\\dfrac{5(n+1)}{2n}"
        ]
      },
      {
        "m": 1,
        "en": "Take the limit as the number of intervals increases.",
        "ta": "பகுதிகளின் எண்ணிக்கை அதிகரிக்கும்போது எல்லையைக் காண்க.",
        "math": [
          "\\begin{aligned}\\int_0^1(5x+4)\\,dx&=\\lim_{n\\to\\infty}S_n\\\\&=4+\\dfrac52=\\boxed{\\dfrac{13}{2}}\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch9-ex9.2-q1-ii": {
    "diagram": null,
    "planEn": "The interval starts at 1, so add 1 to the distance from the left endpoint when forming each right endpoint, as in «\\Delta x=\\dfrac{1}{n},\\quad x_i=1+\\dfrac{i}{n}». After expanding the height, sum the constant, linear and square terms separately. The finite sum formulas express the result in terms of the reciprocal of n. That reciprocal tends to zero.",
    "checkEn": "Subtracting the result from the finite sum gives «S_n-\\dfrac{25}{3}=\\dfrac6n+\\dfrac{2}{3n^2}». Both terms tend to zero. The positive difference also agrees with using right endpoints of an increasing function on this interval.",
    "planTa": "இடைவெளி 1-இல் தொடங்குகிறது. ஆகவே «\\Delta x=\\dfrac{1}{n},\\quad x_i=1+\\dfrac{i}{n}» என்பதில் இடது எல்லையிலிருந்து உள்ள தொலைவுடன் 1-ஐக் கூட்டினால் வலது முனை கிடைக்கும். உயரத்தை விரிவாக்கிய பின் மாறிலி, நேரியல், வர்க்க உறுப்புகளைத் தனித்தனியாகக் கூட்டுக. முடிவுறு கூட்டல் சூத்திரங்களைப் பிரதியிட்டால் n-இன் தலைகீழியைப் பயன்படுத்தி விடையை எழுதலாம். அந்தத் தலைகீழி பூச்சியத்தை அணுகுகிறது.",
    "checkTa": "முடிவுறு கூட்டலிலிருந்து விடையைக் கழித்தால் «S_n-\\dfrac{25}{3}=\\dfrac6n+\\dfrac{2}{3n^2}» கிடைக்கும். இரண்டு உறுப்புகளும் பூச்சியத்தை அணுகுகின்றன. இந்த இடைவெளியில் சார்பு ஏறுவதால் வலது முனைகளைக் கொண்டு பெறும் வேறுபாடு நேர்மமாக இருப்பதும் பொருந்துகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Divide the interval into equal parts and find the right endpoints.",
        "ta": "இடைவெளியைச் சமமாகப் பிரித்து வலது முனைகளைக் காண்க.",
        "math": [
          "\\Delta x=\\dfrac{1}{n},\\quad x_i=1+\\dfrac{i}{n}"
        ]
      },
      {
        "m": 2,
        "en": "Expand each height and split the rectangle sum.",
        "ta": "ஒவ்வொரு உயரத்தையும் விரிவாக்கிச் செவ்வகக் கூட்டலைப் பிரிக்கவும்.",
        "math": [
          "4x_i^2-1=3+\\dfrac{8i}{n}+\\dfrac{4i^2}{n^2}",
          "\\begin{aligned}S_n={}&3+\\dfrac{8}{n^2}\\sum_{i=1}^{n}i\\\\&+\\dfrac{4}{n^3}\\sum_{i=1}^{n}i^2\\end{aligned}"
        ]
      },
      {
        "m": 2,
        "en": "Substitute the sum formulas and take the limit.",
        "ta": "கூட்டல் சூத்திரங்களைப் பிரதியிட்டு எல்லையைக் காண்க.",
        "math": [
          "\\displaystyle\\sum_{i=1}^{n}i=\\dfrac{n(n+1)}{2}",
          "\\displaystyle\\sum_{i=1}^{n}i^2=\\dfrac{n(n+1)(2n+1)}{6}",
          "\\begin{aligned}S_n={}&3+4\\left(1+\\dfrac{1}{n}\\right)\\\\&+\\dfrac{2}{3}\\left(1+\\dfrac{1}{n}\\right)\\left(2+\\dfrac{1}{n}\\right)\\end{aligned}",
          "\\begin{aligned}\\int_1^2(4x^2-1)\\,dx&=\\lim_{n\\to\\infty}S_n\\\\&=3+4+\\dfrac43=\\boxed{\\dfrac{25}{3}}\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch10-ex10.1-q1-i": {
    "diagram": null,
    "planEn": "Order counts differentiations. Degree is the power of the highest derivative once the equation is polynomial in its derivatives.",
    "checkEn": "The cotangent depends on the independent variable only. The rearranged equation is linear in the first derivative.",
    "planTa": "எத்தனை முறை வகையிடப்பட்டது என்பதை வரிசை குறிக்கிறது. வகைக்கெழுக்களில் சமன்பாடு பல்லுறுப்புக்கோவையாக இருக்கும்போது, மிக உயர்ந்த வரிசை வகைக்கெழுவின் அடுக்கே படி.",
    "checkTa": "கோடேன்ஜென்ட் சாரா மாறியை மட்டுமே சார்ந்தது. மாற்றி எழுதிய சமன்பாடு முதல் வகைக்கெழுவில் நேரியல் வடிவில் உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Isolate the first derivative on the domain of the cotangent.",
        "ta": "கோடேன்ஜென்ட் வரையறுக்கப்படும் களத்தில் முதல் வகைக்கெழுவைத் தனியாக்குக.",
        "math": [
          "y'=\\cot x-xy,\\quad \\sin x\\ne0"
        ]
      },
      {
        "m": 1,
        "en": "The highest derivative is first order and has power one.",
        "ta": "மிக உயர்ந்த வகைக்கெழுவின் வரிசை 1. அதன் அடுக்கு 1.",
        "math": []
      }
    ]
  },
  "g12-ch10-ex10.1-q1-ii": {
    "diagram": null,
    "planEn": "The fractional power squares a real cube root. Isolating that term and cubing clears the fraction in its exponent.",
    "checkEn": "Cubing is one-to-one on the real numbers. Taking the real cube root of both sides recovers «A=3y''-5y'-4,\\quad (y''')^{\\frac{2}{3}}=A». The isolated right side is nonnegative.",
    "planTa": "பின்ன அடுக்கு என்பது மெய்க் கனமூலத்தை வர்க்கப்படுத்துவதைக் குறிக்கிறது. அந்த உறுப்பைத் தனியாக்கிக் கனப்படுத்தினால் அதன் அடுக்கிலுள்ள பின்னம் நீங்கும்.",
    "checkTa": "வெவ்வேறு மெய்யெண்களின் கனங்கள் வெவ்வேறானவை. இருபுறமும் மெய்க் கனமூலம் எடுத்தால் «A=3y''-5y'-4,\\quad (y''')^{\\frac{2}{3}}=A» மீண்டும் கிடைக்கும். தனியாக்கிய வலப்பக்கம் குறையற்றது.",
    "steps": [
      {
        "m": 1,
        "en": "Move the lower-order terms to the other side.",
        "ta": "குறைந்த வரிசை உறுப்புகளை மறுபுறம் மாற்றுக.",
        "math": [
          "A=3y''-5y'-4,\\quad (y''')^{\\frac{2}{3}}=A"
        ]
      },
      {
        "m": 1,
        "en": "Cube both sides. The third derivative has power two.",
        "ta": "இருபுறமும் கனப்படுத்துக. மூன்றாம் வகைக்கெழுவின் அடுக்கு 2.",
        "math": [
          "(y''')^2=A^3,\\quad A\\ge0"
        ]
      }
    ]
  },
  "g12-ch10-ex10.1-q1-iii": {
    "diagram": null,
    "planEn": "Find the highest derivative first. Then inspect every occurrence of a derivative before reading the degree.",
    "checkEn": "The squared derivative term gives a polynomial term. The separate sine term still depends non-polynomially on the second derivative, so the degree is undefined.",
    "planTa": "முதலில் மிக உயர்ந்த வகைக்கெழுவைக் கண்டறிக. பின்னர் படியைக் காண்பதற்கு முன் வகைக்கெழுக்கள் இடம்பெறும் எல்லா உறுப்புகளையும் பார்க்கவும்.",
    "checkTa": "வகைக்கெழுவின் வர்க்க உறுப்பு ஒரு பல்லுறுப்புக்கோவை உறுப்பு. ஆனால் சைன் உறுப்பு இரண்டாம் வகைக்கெழுவில் பல்லுறுப்புக்கோவை வடிவில் இல்லை. எனவே படி வரையறுக்கப்படவில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "The highest derivative present is the second derivative.",
        "ta": "சமன்பாட்டிலுள்ள மிக உயர்ந்த வகைக்கெழு இரண்டாம் வகைக்கெழு.",
        "math": []
      },
      {
        "m": 1,
        "en": "The sine of a derivative prevents a polynomial in the derivatives.",
        "ta": "ஒரு வகைக்கெழு சைன் சார்பின் உள்ளே இருப்பதால் வகைக்கெழுக்களில் இது பல்லுறுப்புக்கோவை அல்ல.",
        "math": [
          "sin(y'')"
        ]
      }
    ]
  },
  "g12-ch10-ex10.1-q1-iv": {
    "diagram": null,
    "historical": {
      "session": "March 2025",
      "question": "5",
      "marks": 1
    },
    "planEn": "The square root is the principal nonnegative root. Both the radicand and the expression equal to the square root must be nonnegative.",
    "checkEn": "The coefficient of the term quadratic in the first derivative is 16 on the squared right side. The sign condition allows us to recover the original equation by taking its square root.",
    "planTa": "வர்க்கமூலம் என்பது குறையற்ற முதன்மை மூலம். மூலத்தின் உட்பகுதியும் வர்க்கமூலத்திற்குச் சமமான கோவையும் குறையற்றவையாக இருக்க வேண்டும்.",
    "checkTa": "வர்க்கப்படுத்திய வலப்பக்கத்தில் முதல் வகைக்கெழுவின் இருபடி உறுப்பின் கெழு 16. குறி நிபந்தனை இருப்பதால் வர்க்கமூலம் எடுத்து மூலச் சமன்பாட்டை மீண்டும் பெறலாம்.",
    "steps": [
      {
        "m": 1,
        "en": "Isolate the square root, retain both real-domain conditions, and square. The first derivative has power two.",
        "ta": "வர்க்கமூலத்தைத் தனியாக்கி மெய்யெண் களத்தின் இரு நிபந்தனைகளையும் தக்கவைத்து வர்க்கப்படுத்துக. முதல் வகைக்கெழுவின் அடுக்கு 2.",
        "math": [
          "p=y',\\quad \\sqrt p=4p+7x",
          "p\\ge0,\\quad 4p+7x\\ge0",
          "p=(4p+7x)^2"
        ]
      }
    ]
  },
  "g12-ch10-ex10.1-q1-ix": {
    "diagram": null,
    "planEn": "The given relation contains an indefinite integral. Eliminate it before identifying the order and degree of the resulting differential equation.",
    "checkEn": "Integrating the reduced equation recovers the original relation up to an additive constant, which belongs to the indefinite integral.",
    "planTa": "கொடுத்த உறவில் வரையறுக்கப்படாத தொகையீடு உள்ளது. கிடைக்கும் வகைக்கெழுச் சமன்பாட்டின் வரிசையையும் படியையும் கண்டறியுமுன் தொகையீட்டை நீக்குக.",
    "checkTa": "மாற்றிய சமன்பாட்டைத் தொகையிட்டால், ஒரு கூட்டல் மாறிலி வரை மூல உறவு கிடைக்கும். அந்த மாறிலி வரையறுக்கப்படாத தொகையீட்டிற்கு உரியது.",
    "steps": [
      {
        "m": 1,
        "en": "Differentiate the equation once. The derivative of the antiderivative of y is y.",
        "ta": "சமன்பாட்டை ஒருமுறை வகையிடுக. y-இன் எதிர்வகைக்கெழுவை வகையிட்டால் y கிடைக்கும்.",
        "math": [
          "\\dfrac{d}{dx}(x^3)=3x^2"
        ]
      },
      {
        "m": 1,
        "en": "In the resulting differential equation, the third derivative has power one.",
        "ta": "கிடைக்கும் வகைக்கெழுச் சமன்பாட்டில் மூன்றாம் வகைக்கெழுவின் அடுக்கு 1.",
        "math": [
          "y'''+5y''+y=3x^2"
        ]
      }
    ]
  },
  "g12-ch10-ex10.1-q1-v": {
    "diagram": null,
    "planEn": "Form a polynomial in the derivative by multiplying through by a denominator that is defined and nonzero.",
    "checkEn": "The bracketed factor is strictly positive over the reals. The excluded zero derivative must stay excluded after multiplication. There is no need to divide by the coefficient of the highest power.",
    "planTa": "வகைக்கெழுவில் ஒரு பல்லுறுப்புக்கோவை கிடைக்க, வரையறுக்கப்பட்ட பூச்சியமற்ற பகுதியால் பெருக்குக.",
    "checkTa": "அடைப்புக்குறிக்குள் உள்ள காரணி மெய்யெண்களில் எப்போதும் மிகை. பெருக்கிய பின்னும் பூச்சிய வகைக்கெழுவை விலக்க வேண்டும். மிக உயர்ந்த அடுக்கின் கெழுவால் வகுக்க வேண்டியதில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Factor the denominator. The first derivative must be nonzero.",
        "ta": "பகுதியைக் காரணிப்படுத்துக. முதல் வகைக்கெழு பூச்சியமாக இருக்கக் கூடாது.",
        "math": [
          "p=y'",
          "p+p^3=p(1+p^2)"
        ]
      },
      {
        "m": 1,
        "en": "Multiply by the denominator. The first derivative has power four.",
        "ta": "பகுதியால் பெருக்குக. முதல் வகைக்கெழுவின் அடுக்கு 4.",
        "math": [
          "yp^4+yp^2-x=0,\\quad p\\ne0"
        ]
      }
    ]
  },
  "g12-ch10-ex10.1-q1-vi": {
    "diagram": null,
    "historical": {
      "session": "March 2026",
      "question": "29",
      "marks": 2
    },
    "planEn": "The square root is strictly positive since its radicand is at least one. Its negative must equal the product on the left.",
    "checkEn": "The left-hand product cannot vanish. The sign of the second derivative selects the negative square-root branch when recovering the original equation.",
    "planTa": "மூலத்தின் உட்பகுதி குறைந்தது ஒன்று என்பதால் வர்க்கமூலம் கண்டிப்பாக மிகை. அதன் எதிர்மம் இடப்பக்கப் பெருக்கற்பலனுக்குச் சமமாக வேண்டும்.",
    "checkTa": "இடப்பக்கப் பெருக்கற்பலன் பூச்சியமாக இருக்க முடியாது. மூலச் சமன்பாட்டை மீட்கும்போது இரண்டாம் வகைக்கெழுவின் குறி எதிர்ம வர்க்கமூலக் கிளையைத் தேர்ந்தெடுக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Isolate the square root and retain the sign of the second derivative.",
        "ta": "வர்க்கமூலத்தைத் தனியாக்கி இரண்டாம் வகைக்கெழுவின் குறியைத் தக்கவைக்கவும்.",
        "math": [
          "x^2y''=-\\sqrt{1+(y')^2}",
          "x\\ne0,\\quad y''<0"
        ]
      },
      {
        "m": 1,
        "en": "Square both sides. The second derivative has power two.",
        "ta": "இருபுறமும் வர்க்கப்படுத்துக. இரண்டாம் வகைக்கெழுவின் அடுக்கு 2.",
        "math": [
          "x^4(y'')^2=1+(y')^2"
        ]
      }
    ]
  },
  "g12-ch10-ex10.1-q1-vii": {
    "diagram": null,
    "planEn": "The principal square root is nonnegative. A real number and its cube have the same sign.",
    "checkEn": "Squaring alone could admit a negative second derivative. Keeping the original sign lets us recover the unsquared equality.",
    "planTa": "முதன்மை வர்க்கமூலம் குறையற்றது. ஒரு மெய்யெண்ணும் அதன் கனமும் ஒரே குறியைக் கொண்டவை.",
    "checkTa": "வர்க்கப்படுத்துதல் மட்டும் எதிர்ம இரண்டாம் வகைக்கெழுவையும் அனுமதிக்கலாம். மூலக் குறியைத் தக்கவைப்பதால் வர்க்கப்படுத்தாத சமன்பாட்டை மீண்டும் பெறலாம்.",
    "steps": [
      {
        "m": 1,
        "en": "Retain the real radicand and the nonnegative sign of the cube.",
        "ta": "மெய் வர்க்கமூலத்தின் உட்பகுதி நிபந்தனையையும் கனத்தின் குறையற்ற குறியையும் தக்கவைக்கவும்.",
        "math": [
          "y''\\ge0,\\quad 1+y'\\ge0"
        ]
      },
      {
        "m": 1,
        "en": "Square both sides. The second derivative has power six.",
        "ta": "இருபுறமும் வர்க்கப்படுத்துக. இரண்டாம் வகைக்கெழுவின் அடுக்கு 6.",
        "math": [
          "((y'')^3)^2=(y'')^6",
          "(y'')^6=1+y'"
        ]
      }
    ]
  },
  "g12-ch10-ex10.1-q1-viii": {
    "diagram": null,
    "planEn": "Check the lower-order derivatives as well as the highest one when deciding whether the degree exists.",
    "checkEn": "The highest derivative appears linearly. The cosine of the first derivative still makes the degree undefined.",
    "planTa": "படி உள்ளதா எனத் தீர்மானிக்கும்போது மிக உயர்ந்த வகைக்கெழுவுடன் குறைந்த வரிசை வகைக்கெழுக்களையும் சரிபார்க்கவும்.",
    "checkTa": "மிக உயர்ந்த வகைக்கெழு நேரியல் உறுப்பாக உள்ளது. முதல் வகைக்கெழுவின் கொசைன் இருப்பதால் படி வரையறுக்கப்படவில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "The highest derivative present is the second derivative.",
        "ta": "சமன்பாட்டிலுள்ள மிக உயர்ந்த வகைக்கெழு இரண்டாம் வகைக்கெழு.",
        "math": []
      },
      {
        "m": 1,
        "en": "The cosine of the first derivative prevents a polynomial in all the derivatives.",
        "ta": "முதல் வகைக்கெழுவின் கொசைன் இருப்பதால் அனைத்து வகைக்கெழுக்களிலும் இது பல்லுறுப்புக்கோவை அல்ல.",
        "math": [
          "\\cos(y')"
        ]
      }
    ]
  },
  "g12-ch10-ex10.1-q1-x": {
    "diagram": null,
    "planEn": "A real exponential is strictly positive. Its inverse on positive values is the natural logarithm.",
    "checkEn": "Exponentiating the reduced equality returns the original equation. There is no need to divide by y, which could be zero at x equal to one.",
    "planTa": "மெய் அடுக்குக்குறிச் சார்பு கண்டிப்பாக மிகை. மிகை மதிப்புகளில் அதன் நேர்மாறு இயல் மடக்கை.",
    "checkTa": "மாற்றிய சமன்பாட்டின் இருபுறத்திலும் அடுக்குக்குறிச் சார்பைப் பயன்படுத்தினால் மூலச் சமன்பாடு கிடைக்கும். x ஒன்று எனும்போது y பூச்சியமாக இருக்கலாம். எனவே y-ஆல் வகுக்க வேண்டியதில்லை.",
    "steps": [
      {
        "m": 1,
        "en": "Use positivity of the exponential and take natural logarithms.",
        "ta": "அடுக்குக்குறிச் சார்பின் மிகைத் தன்மையைப் பயன்படுத்தி இயல் மடக்கை எடுக்கவும்.",
        "math": [
          "xy\\,y'=\\ln x,\\quad x>0"
        ]
      },
      {
        "m": 1,
        "en": "The first derivative has power one in the resulting equation.",
        "ta": "கிடைக்கும் சமன்பாட்டில் முதல் வகைக்கெழுவின் அடுக்கு 1.",
        "math": []
      }
    ]
  },
  "g12-ch11-ex11.1-q1": {
    "diagram": null,
    "planEn": "Each coin contributes either zero tails or one tail. An inverse image contains the outcomes that give the same value of X. For example, if exactly one tail appears, any one of the three coins can show it. Once the tail positions are chosen, every other coin must show a head.",
    "checkEn": "The four inverse images cover all outcomes of the three tosses: «1+3+3+1=2^3=8».",
    "planTa": "ஒவ்வொரு நாணயத்திலும் பூ விழலாம் அல்லது தலை விழலாம். X-க்கு ஒரே மதிப்பைத் தரும் விளைவுகள் அதன் நேர்மாறு பிம்பத்தில் அமையும். எடுத்துக்காட்டாக, ஒரே ஒரு பூ விழுந்தால், அது மூன்று நாணயங்களில் ஏதேனும் ஒன்றில் விழலாம். பூ விழும் நாணயங்களைத் தேர்ந்தெடுத்த பின், மற்ற நாணயங்களில் தலை விழும்.",
    "checkTa": "நான்கு நேர்மாறு பிம்பங்களிலும் உள்ள விளைவுகளைச் சேர்த்தால், மூன்று நாணயங்களையும் சுண்டுவதால் கிடைக்கும் மொத்த விளைவுகள் கிடைக்கின்றன: «1+3+3+1=2^3=8».",
    "steps": [
      {
        "m": 1,
        "en": "List the possible numbers of tails.",
        "ta": "பூ விழும் நாணயங்களின் சாத்தியமான எண்ணிக்கைகளை எழுதுக.",
        "math": [
          "x=0,1,2,3"
        ]
      },
      {
        "m": 1,
        "en": "Choose which coins show tails. Let n(x) denote the number of outcomes for x tails.",
        "ta": "பூ விழும் நாணயங்களைத் தேர்க. x பூக்களுக்கான விளைவுகளின் எண்ணிக்கையை n(x) எனக் கொள்க.",
        "math": [
          "n(x)=\\binom{3}{x}"
        ]
      },
      {
        "m": 1,
        "en": "Write the values of X and their inverse-image counts.",
        "ta": "X-இன் மதிப்புகளையும் நேர்மாறு பிம்பங்களின் எண்ணிக்கைகளையும் எழுதுக.",
        "math": [
          "\\begin{array}{c|rrrr}x&0&1&2&3\\\\\\hline n(x)&1&3&3&1\\end{array}"
        ]
      }
    ]
  },
  "g12-ch11-ex11.1-q2": {
    "diagram": null,
    "planEn": "Both answer keys count the apples among any three selected fruits. The order of selection does not matter. Each apple selection can be paired with each mango selection, so multiply the two counts. If the Tamil wording is read as requiring three apples, only «X=3» occurs, in four ways.",
    "checkEn": "The four categories account for every selection of three fruits from nine: «10+40+30+4=\\binom{9}{3}=84».",
    "planTa": "இரு விடைக்குறிப்புகளிலும் தேர்ந்தெடுக்கப்பட்ட மூன்று பழங்களில் உள்ள ஆப்பிள்களின் எண்ணிக்கையே X. தேர்வு செய்யும் வரிசை பொருட்டல்ல. ஒவ்வொரு ஆப்பிள் தேர்வுடனும் ஒவ்வொரு மாங்கனித் தேர்வையும் இணைக்கலாம். எனவே இரு எண்ணிக்கைகளையும் பெருக்குக. தமிழ் வினாவை மூன்று பழங்களும் ஆப்பிள்களாக இருக்க வேண்டும் என்று வாசித்தால், «X=3» மட்டுமே கிடைக்கும். அதற்கு நான்கு தேர்வுகள் உள்ளன.",
    "checkTa": "ஒன்பது பழங்களில் மூன்றைத் தேர்ந்தெடுக்கும் எல்லா வழிகளும் இந்த நான்கு வகைகளில் அடங்கும்: «10+40+30+4=\\binom{9}{3}=84».",
    "steps": [
      {
        "m": 1,
        "en": "As in the answer key, let X count the apples among the three fruits.",
        "ta": "விடைக்குறிப்பின்படி, மூன்று பழங்களில் உள்ள ஆப்பிள்களின் எண்ணிக்கையை X என்க.",
        "math": [
          "x=0,1,2,3"
        ]
      },
      {
        "m": 1,
        "en": "Multiply the ways to choose x apples by the ways to choose the remaining mangoes.",
        "ta": "x ஆப்பிள்களைத் தேர்ந்தெடுக்கும் வழிகளையும் மீதியை மாங்கனிகளிலிருந்து தேர்ந்தெடுக்கும் வழிகளையும் பெருக்குக.",
        "math": [
          "n(x)=\\binom{4}{x}\\binom{5}{3-x}"
        ]
      },
      {
        "m": 1,
        "en": "Write the values and counts n(x). If all three fruits must be apples, three apples are the only possible count, with four selections.",
        "ta": "மதிப்புகளையும் எண்ணிக்கைகள் n(x)-ஐயும் எழுதுக. மூன்று பழங்களும் ஆப்பிள்களாக இருக்க வேண்டும் எனில் ஆப்பிள்களின் எண்ணிக்கை மூன்று மட்டுமே. அதற்கு நான்கு தேர்வுகள் உள்ளன.",
        "math": [
          "\\begin{array}{c|rrrr}x&0&1&2&3\\\\\\hline n(x)&10&40&30&4\\end{array}"
        ]
      }
    ]
  },
  "g12-ch11-ex11.1-q3": {
    "diagram": null,
    "planEn": "Subtract the loss on the black balls from the gain on the red balls. Drawn pairs are unordered. For one ball of each colour, every one of the six red balls can be paired with any of the eight black balls, giving 48 pairs. The table uses rupees for X and counts for n(x).",
    "checkEn": "Adding the three counts gives all pairs of balls that could be chosen: «28+48+15=\\binom{14}{2}=91».",
    "planTa": "சிவப்புப் பந்துகளால் கிடைக்கும் தொகையிலிருந்து கருப்புப் பந்துகளால் ஏற்படும் இழப்பைக் கழிக்கவும். பந்துகளைத் தேர்ந்தெடுக்கும் வரிசை பொருட்டல்ல. ஒவ்வொரு நிறத்திலும் ஒரு பந்து கிடைக்க, ஆறு சிவப்புப் பந்துகளில் ஏதேனும் ஒன்றை எட்டு கருப்புப் பந்துகளில் ஏதேனும் ஒன்றுடன் இணைக்கலாம். எனவே 48 இணைகள் கிடைக்கும். அட்டவணையில் X என்பது ரூபாயில் நிகரத் தொகை. n(x) என்பது விளைவுகளின் எண்ணிக்கை.",
    "checkTa": "மூன்று எண்ணிக்கைகளையும் கூட்டினால் தேர்ந்தெடுக்கக்கூடிய பந்து இணைகள் அனைத்தின் எண்ணிக்கையும் கிடைக்கும்: «28+48+15=\\binom{14}{2}=91».",
    "steps": [
      {
        "m": 1,
        "en": "Find the net amount in rupees when r red balls are drawn, where r is zero, one or two.",
        "ta": "r சிவப்புப் பந்துகள் கிடைத்தால் நிகரத் தொகையை ரூபாயில் காண்க. r-இன் மதிப்பு பூச்சியம், ஒன்று அல்லது இரண்டு.",
        "math": [
          "X=15r-10(2-r)=25r-20"
        ]
      },
      {
        "m": 1,
        "en": "For each net amount, choose the two balls by colour.",
        "ta": "ஒவ்வொரு நிகரத் தொகைக்கும், நிறத்தின்படி இரு பந்துகளைத் தேர்ந்தெடுக்கும் வழிகளை எண்ணுக.",
        "math": [
          "|X^{-1}(25r-20)|=\\binom{6}{r}\\binom{8}{2-r}"
        ]
      },
      {
        "m": 1,
        "en": "Write the net amounts and the counts n(x).",
        "ta": "நிகரத் தொகைகளையும் எண்ணிக்கைகள் n(x)-ஐயும் எழுதுக.",
        "math": [
          "\\begin{array}{c|rrr}x&-20&5&30\\\\\\hline n(x)&28&48&15\\end{array}"
        ]
      }
    ]
  },
  "g12-ch11-ex11.1-q4": {
    "diagram": null,
    "planEn": "Each roll chooses a physical face. Faces with the same label still count separately. For a total of six, the label pairs are (2, 4), (3, 3) and (4, 2). For each pair multiply the face counts. Then add the results for all label pairs giving that total.",
    "checkEn": "The counts sum to the number of ordered face pairs from two rolls: «1+4+10+12+9=6^2=36».",
    "planTa": "ஒவ்வொரு உருட்டலிலும் பகடையின் ஒரு முகம் கிடைக்கும். ஒரே எண்ணைக் கொண்ட முகங்களையும் தனித்தனியாக எண்ண வேண்டும். கூட்டுத்தொகை 6 கிடைக்கும் எண் இணைகள் (2, 4), (3, 3), (4, 2). ஒவ்வொரு இணைக்கும் முகங்களின் எண்ணிக்கைகளைப் பெருக்கி, ஒரே கூட்டுத்தொகைக்குரிய பெருக்கற்பலன்களைக் கூட்டுக.",
    "checkTa": "எண்ணிக்கைகளின் கூட்டுத்தொகை, இரு உருட்டல்களில் கிடைக்கும் வரிசையுள்ள முக இணைகளின் எண்ணிக்கைக்குச் சமம்: «1+4+10+12+9=6^2=36».",
    "steps": [
      {
        "m": 1,
        "en": "Let m(x) count the faces marked x.",
        "ta": "x எனக் குறிக்கப்பட்ட முகங்களின் எண்ணிக்கையை m(x) என்க.",
        "math": [
          "m(2)=1,\\quad m(3)=2,\\quad m(4)=3"
        ]
      },
      {
        "m": 1,
        "en": "For each total, add the products of face counts for the possible ordered label pairs.",
        "ta": "ஒவ்வொரு கூட்டுத்தொகைக்கும், அதற்குரிய வரிசையுள்ள எண் இணைகளின் முக எண்ணிக்கைகளைப் பெருக்கிக் கூட்டுக.",
        "math": [
          "\\begin{aligned}n(4)&=1\\cdot1=1\\\\n(5)&=1\\cdot2+2\\cdot1=4\\\\n(6)&=1\\cdot3+2\\cdot2+3\\cdot1=10\\end{aligned}",
          "\\begin{aligned}n(7)&=2\\cdot3+3\\cdot2=12\\\\n(8)&=3\\cdot3=9\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "Write the totals and their inverse-image counts.",
        "ta": "கூட்டுத்தொகைகளையும் அவற்றின் நேர்மாறு பிம்பங்களின் எண்ணிக்கைகளையும் எழுதுக.",
        "math": [
          "\\begin{array}{c|rrrrr}x&4&5&6&7&8\\\\\\hline n(x)&1&4&10&12&9\\end{array}"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q1-i": {
    "diagram": null,
    "planEn": "A binary operation must take every ordered pair in the set to a single element of that same set. First take the absolute value of the second input, then multiply by the first input.",
    "checkEn": "The absolute value is defined even when the second input is negative, and either input may be zero. In every case the result is real.",
    "planTa": "ஈருறுப்புச் செயலி கணத்திலுள்ள ஒவ்வொரு வரிசை இணைக்கும் அதே கணத்தில் ஒரே பெறுபேற்றைத் தர வேண்டும். முதலில் இரண்டாம் உறுப்பின் தனிமதிப்பைக் கண்டு, அதை முதல் உறுப்பால் பெருக்குக.",
    "checkTa": "இரண்டாம் உறுப்பு எதிர்மமாக இருந்தாலும் தனிமதிப்பு வரையறுக்கப்பட்டுள்ளது. எந்த உறுப்பும் பூச்சியமாக இருக்கலாம். எல்லா நிலைகளிலும் பெறுபேறு மெய்யெண்.",
    "steps": [
      {
        "m": 1,
        "en": "Take two arbitrary real inputs and check the absolute value.",
        "ta": "ஏதேனும் இரு மெய்யெண்களை எடுத்து தனிமதிப்பு மெய்யெண் என்பதை உறுதிப்படுத்துக.",
        "math": [
          "a,b\\in\\mathbb R\\implies |b|\\in\\mathbb R"
        ]
      },
      {
        "m": 1,
        "en": "The product remains real. Therefore the rule is a binary operation.",
        "ta": "பெருக்கற்பலன் மெய்யெண். எனவே இது ஓர் ஈருறுப்புச் செயலி.",
        "math": [
          "a\\ast b=a|b|\\in\\mathbb R"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q1-ii": {
    "diagram": null,
    "planEn": "The rule chooses the smaller input. Both inputs already belong to the set.",
    "checkEn": "A tie still gives one value, namely the common value of both inputs.",
    "planTa": "இவ்விதி இரு உள்ளீடுகளில் சிறியதைத் தேர்ந்தெடுக்கிறது. இரு உள்ளீடுகளும் ஏற்கெனவே கணத்தில் உள்ளன.",
    "checkTa": "இரு உள்ளீடுகளும் சமமாக இருந்தால் அவற்றின் பொதுவான மதிப்பே ஒரே பெறுபேறு.",
    "steps": [
      {
        "m": 1,
        "en": "Check what the minimum returns for arbitrary members of A.",
        "ta": "A கணத்திலுள்ள ஏதேனும் இரு உறுப்புகளின் குறுமம் எதைத் தருகிறது எனக் காண்க.",
        "math": [
          "\\min(a,b)\\in\\{a,b\\}\\subseteq A"
        ]
      },
      {
        "m": 1,
        "en": "The result belongs to A for every pair. The rule is a binary operation on A.",
        "ta": "ஒவ்வொரு இணைக்கும் பெறுபேறு A-இல் உள்ளது. எனவே இது A கணத்தின் மீது ஓர் ஈருறுப்புச் செயலி.",
        "math": []
      }
    ]
  },
  "g12-ch12-ex12.1-q1-iii": {
    "diagram": null,
    "planEn": "The inputs may be any real numbers, so try a negative second input and choose one as the first input.",
    "checkEn": "Every real square is nonnegative. A single allowed pair with no real output is enough to disprove the binary-operation claim.",
    "planTa": "எந்த இரு மெய்யெண்களையும் உள்ளீடுகளாக எடுக்கலாம். எனவே முதல் உறுப்பாக 1-ஐயும் இரண்டாம் உறுப்பாக ஓர் எதிர்ம எண்ணையும் எடுக்கவும்.",
    "checkTa": "ஒவ்வொரு மெய்யெண்ணின் வர்க்கமும் குறையற்றது. அனுமதிக்கப்பட்ட ஓர் இணைக்கு மெய்யெண் பெறுபேறு இல்லை எனக் காட்டினாலே ஈருறுப்புச் செயலி இல்லை என்பதை நிறுவலாம்.",
    "steps": [
      {
        "m": 1,
        "en": "Substitute the real pair one and negative one.",
        "ta": "மெய்யெண் இணை 1, −1 ஆகியவற்றைப் பிரதியிடுக.",
        "math": [
          "1\\ast(-1)=1\\sqrt{-1}=\\sqrt{-1}"
        ]
      },
      {
        "m": 1,
        "en": "There is no real output for this pair. The rule is not binary on the reals.",
        "ta": "இந்த இணைக்கு மெய்யெண் பெறுபேறு இல்லை. எனவே இது மெய்யெண்களின் மீது ஈருறுப்புச் செயலி அன்று.",
        "math": []
      }
    ]
  },
  "g12-ch12-ex12.1-q10-i": {
    "diagram": null,
    "planEn": "Subtract the operation output from one and factor the result. This checks whether the output can equal the excluded value one, and it also simplifies the comparison of the two bracketings.",
    "checkEn": "Each bracketing leads to the same product of three factors. Two outputs with the same difference from one must themselves be equal.",
    "planTa": "செயலியின் பெறுபேற்றை 1-இலிருந்து கழித்துக் காரணிப்படுத்துக. இதன் மூலம் விலக்கப்பட்ட மதிப்பு 1 கிடைக்குமா எனச் சோதிக்கலாம். இரு அடைப்பிடல் முறைகளையும் ஒப்பிடுவது எளிதாகிறது.",
    "checkTa": "இரு அடைப்பிடல் முறைகளிலும் மூன்று காரணிகளின் ஒரே பெருக்கற்பலன் கிடைக்கிறது. 1-இலிருந்து கழிக்கும்போது சமமான வேறுபாட்டைத் தரும் இரு பெறுபேறுகளும் சமம்.",
    "steps": [
      {
        "m": 1,
        "en": "The output is rational and its difference from one is nonzero. The rule is binary on A.",
        "ta": "பெறுபேறு விகிதமுறு எண். அதை 1-இலிருந்து கழித்தால் பூச்சியம் வராது. எனவே இது A கணத்தின் மீது ஈருறுப்புச் செயலி.",
        "math": [
          "1-(x\\ast y)=(1-x)(1-y)\\ne0"
        ]
      },
      {
        "m": 1,
        "en": "Swapping x and y preserves both the sum and product, so the operation is commutative.",
        "ta": "x, y இடங்களை மாற்றினாலும் கூடுதலும் பெருக்கற்பலனும் மாறாது. எனவே பரிமாற்றுப் பண்பு உள்ளது.",
        "math": [
          "x+y-xy=y+x-yx"
        ]
      },
      {
        "m": 1,
        "en": "The two differences are equal, so the bracketed outputs agree and the operation is associative.",
        "ta": "இரு வேறுபாடுகளும் சமம். எனவே இரு அடைப்பிடல் பெறுபேறுகளும் சமம். சேர்ப்புப் பண்பு உள்ளது.",
        "math": [
          "\\begin{aligned}1-((x\\ast y)\\ast z)&=(1-x)(1-y)(1-z)\\\\1-(x\\ast(y\\ast z))&=(1-x)(1-y)(1-z)\\end{aligned}"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q10-ii": {
    "diagram": null,
    "planEn": "First show that the rule gives a rational number other than one. Then find the number that leaves an input unchanged and solve for the number that returns this identity.",
    "checkEn": "The inverse formula has a nonzero denominator because the input is not one. The computed inverse is also not one, since its difference from one is the reciprocal of the same nonzero denominator.",
    "planTa": "முதலில் இவ்விதி 1 அல்லாத விகிதமுறு எண்ணைத் தருகிறது எனக் காட்டுக. பின்னர் உள்ளீட்டை மாற்றாமல் விடும் எண்ணைக் காண்க. அந்தச் சமனியைத் தரும் எதிர்மறை உறுப்பைச் சமன்பாட்டிலிருந்து காண்க.",
    "checkTa": "உள்ளீடு 1 அல்ல என்பதால் எதிர்மறை உறுப்புக்கான கோவையின் பகுதி பூச்சியமல்ல. எதிர்மறை உறுப்பிலிருந்து 1-ஐக் கழித்தால் அதே பூச்சியமற்ற பகுதியின் தலைகீழி கிடைக்கும். எனவே எதிர்மறை உறுப்பும் 1 அல்ல.",
    "steps": [
      {
        "m": 1,
        "en": "The output is rational and cannot equal one, so the rule is binary on A.",
        "ta": "பெறுபேறு விகிதமுறு எண். அது 1 ஆகாது. எனவே இது A கணத்தின் மீது ஓர் ஈருறுப்புச் செயலி.",
        "math": [
          "1-(x\\ast y)=(1-x)(1-y)\\ne0"
        ]
      },
      {
        "m": 1,
        "en": "Zero belongs to A and leaves x unchanged on either side. Thus zero is the identity.",
        "ta": "0 என்பது A கணத்தின் உறுப்பு. இருபுறமும் x-ஐ மாற்றாமல் விடுகிறது. எனவே 0 சமனி உறுப்பு.",
        "math": [
          "x\\ast0=0\\ast x=x"
        ]
      },
      {
        "m": 1,
        "en": "Solve for the inverse and check that it belongs to A. Commutativity gives the same inverse on both sides.",
        "ta": "எதிர்மறை உறுப்பைக் கணக்கிட்டு அது A கணத்தில் உள்ளதா எனச் சோதிக்கவும். பரிமாற்றுப் பண்பால் அது இருபுற எதிர்மறை உறுப்பு.",
        "math": [
          "\\begin{aligned}x\\ast y=0&\\implies y(1-x)=-x\\\\&\\implies y=\\dfrac{x}{x-1}\\end{aligned}",
          "y-1=\\dfrac{1}{x-1}\\ne0"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q2": {
    "diagram": null,
    "planEn": "To disprove closure it is enough to find two allowed inputs with a result outside the integers. A negative exponent on a nonzero base can produce a fraction.",
    "checkEn": "Here the first power is one half and the second is one. Their sum lies strictly between the integers one and two.",
    "planTa": "அடைவுப் பண்பு இல்லை என்பதற்கு கணத்திலுள்ள இரு உள்ளீடுகளின் பெறுபேறு முழு எண்ணாகாத ஓர் எதிர்சான்று போதும். பூச்சியமற்ற அடிமானத்துக்கு எதிர்ம அடுக்கு இருந்தால் பின்னம் கிடைக்கலாம்.",
    "checkTa": "இங்கு முதல் அடுக்கின் மதிப்பு அரை, இரண்டாம் அடுக்கின் மதிப்பு ஒன்று. அவற்றின் கூடுதல் 1, 2 ஆகிய முழு எண்களுக்கு நடுவில் உள்ளது.",
    "steps": [
      {
        "m": 1,
        "en": "Choose the integer inputs two and negative one and calculate both powers.",
        "ta": "முழு எண் உள்ளீடுகள் 2, −1 ஆகியவற்றை எடுத்து இரு அடுக்குகளையும் கணக்கிடுக.",
        "math": [
          "2\\ast(-1)=2^{-1}+(-1)^2=\\dfrac12+1"
        ]
      },
      {
        "m": 1,
        "en": "The result is not an integer, so the rule is not binary on the integers.",
        "ta": "பெறுபேறு முழு எண் அன்று. எனவே இது முழு எண்களின் மீது ஈருறுப்புச் செயலி அன்று.",
        "math": [
          "2\\ast(-1)=\\dfrac32\\notin\\mathbb Z"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q3": {
    "diagram": null,
    "planEn": "Check closure first. The rule uses only real addition, multiplication and subtraction. Then substitute the given pair to find the requested output.",
    "checkEn": "The whole-number terms combine to negative four. Writing that as negative sixty fifteenths and adding negative twenty-eight fifteenths checks the result.",
    "planTa": "முதலில் அடைவுப் பண்பைச் சோதிக்கவும். இவ்விதியில் மெய்யெண்களின் கூட்டல், பெருக்கல், கழித்தல் மட்டுமே உள்ளன. பின்னர் கொடுக்கப்பட்ட இணையைப் பிரதியிட்டு கேட்ட மதிப்பைக் காண்க.",
    "checkTa": "முழு எண் உறுப்புகளின் கூடுதல் எதிர்ம நான்கு. அதை பதினைந்தில் எதிர்ம அறுபது என எழுதி, பதினைந்தில் எதிர்ம இருபத்தெட்டுடன் கூட்டினால் பெறுபேற்றைச் சரிபார்க்கலாம்.",
    "steps": [
      {
        "m": 1,
        "en": "For real inputs, every term is real. Thus the rule is a binary operation on the reals.",
        "ta": "மெய்யெண் உள்ளீடுகளுக்கு ஒவ்வொரு உறுப்பும் மெய்யெண். எனவே இது மெய்யெண்களின் மீது ஈருறுப்புச் செயலி.",
        "math": [
          "a,b\\in\\mathbb R\\implies a+b+ab-7\\in\\mathbb R"
        ]
      },
      {
        "m": 1,
        "en": "Substitute the given inputs and evaluate the product term.",
        "ta": "கொடுத்த உள்ளீடுகளைப் பிரதியிட்டு பெருக்கல் உறுப்பைக் கணக்கிடுக.",
        "math": [
          "3\\ast\\!\\left(-\\dfrac{7}{15}\\right)=3-\\dfrac7{15}-\\dfrac{21}{15}-7"
        ]
      },
      {
        "m": 1,
        "en": "Combine the integer terms and then add the fractions.",
        "ta": "முழு எண் உறுப்புகளைச் சேர்த்து பின்னங்களைக் கூட்டுக.",
        "math": [
          "-4-\\dfrac{28}{15}=-\\dfrac{88}{15}"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q4": {
    "diagram": null,
    "planEn": "A member of A has an integer part and an integer coefficient of the square root of five. Multiply two arbitrary members and collect these two parts.",
    "checkEn": "The product of the two radical terms contributes to the integer part because the square of the square root of five is five. Both new coefficients are integers.",
    "planTa": "A கணத்தின் ஒவ்வோர் உறுப்பும் ஒரு முழு எண்ணையும் 5-ன் வர்க்கமூலத்தின் முழு எண் கெழுவையும் கொண்டது. ஏதேனும் இரு உறுப்புகளைப் பெருக்கி இவ்விரு பகுதிகளையும் தனித்தனியாகச் சேர்க்கவும்.",
    "checkTa": "5-ன் வர்க்கமூலத்தை வர்க்கப்படுத்தினால் 5 கிடைக்கும். எனவே வர்க்கமூலம் கொண்ட இரு உறுப்புகளின் பெருக்கற்பலன் முழு எண் பகுதியில் சேரும். புதிய கெழுக்கள் இரண்டும் முழு எண்கள்.",
    "steps": [
      {
        "m": 1,
        "en": "Expand the product of two arbitrary members and collect like terms.",
        "ta": "ஏதேனும் இரு உறுப்புகளின் பெருக்கற்பலனை விரிவாக்கி ஒத்த உறுப்புகளைச் சேர்க்கவும்.",
        "math": [
          "\\begin{aligned}(a+b\\sqrt5)(c+d\\sqrt5)\\\\=(ac+5bd)+(ad+bc)\\sqrt5\\end{aligned}"
        ]
      },
      {
        "m": 1,
        "en": "The coefficients are integers. Thus ordinary multiplication is a binary operation on A.",
        "ta": "இரு கெழுக்களும் முழு எண்கள். எனவே வழக்கமான பெருக்கல் A கணத்தின் மீது ஓர் ஈருறுப்புச் செயலி.",
        "math": [
          "ac+5bd,\\ ad+bc\\in\\mathbb Z"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q5-i": {
    "diagram": null,
    "planEn": "The operation averages two rationals. Check that the result remains rational and that swapping the inputs preserves the average. Then test the two groupings of the same three numbers.",
    "checkEn": "Associativity requires the two groupings to agree for every triple. With zero, zero and four in that order, the first grouping gives greater weight to four than the second.",
    "planTa": "இச்செயலி இரு விகிதமுறு எண்களின் சராசரியைத் தருகிறது. பெறுபேறு விகிதமுறு எண்ணாக உள்ளதா என்றும் உள்ளீடுகளின் வரிசையை மாற்றினால் சராசரி மாறுமா என்றும் பார்க்கவும். பிறகு ஒரே மூன்று எண்களுக்கு இரு அடைப்பிடல் முறைகளையும் சோதிக்கவும்.",
    "checkTa": "சேர்ப்புப் பண்பிற்கு ஒவ்வொரு மூவுறுப்பு வரிசைக்கும் இரு அடைப்பிடல் முறைகளும் ஒரே பெறுபேற்றைத் தர வேண்டும். 0, 0, 4 என்ற வரிசையில் முதல் முறையில் 4-ன் பங்கு இரண்டாம் முறையைவிட அதிகம்.",
    "steps": [
      {
        "m": 1,
        "en": "The average of two rational numbers is rational, giving closure.",
        "ta": "இரு விகிதமுறு எண்களின் சராசரி விகிதமுறு எண். எனவே அடைவுப் பண்பு உள்ளது.",
        "math": [
          "\\dfrac{a+b}{2}\\in\\mathbb Q"
        ]
      },
      {
        "m": 1,
        "en": "Reversing the order preserves the sum, so the operation is commutative.",
        "ta": "வரிசையை மாற்றினாலும் கூடுதல் மாறாது. எனவே பரிமாற்றுப் பண்பு உள்ளது.",
        "math": [
          "a\\ast b=\\dfrac{a+b}{2}=\\dfrac{b+a}{2}=b\\ast a"
        ]
      },
      {
        "m": 1,
        "en": "The two groupings give different results, so the operation is not associative.",
        "ta": "இரு அடைப்பிடல் முறைகளும் வெவ்வேறு பெறுபேறுகளைத் தருகின்றன. எனவே சேர்ப்புப் பண்பு இல்லை.",
        "math": [
          "(0\\ast0)\\ast4=0\\ast4=2",
          "0\\ast(0\\ast4)=0\\ast2=1"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q5-ii": {
    "diagram": null,
    "planEn": "An identity is a single element that leaves every input unchanged. Set the average of a general input and this proposed element equal to the input.",
    "checkEn": "For zero the proposed identity would have to be zero. For one it would have to be one. Since a common identity is absent, there is no identity relative to which an inverse could be defined.",
    "planTa": "எல்லா உள்ளீடுகளையும் மாற்றாமல் விடும் ஒரே உறுப்பு சமனி ஆகும். ஓர் உள்ளீட்டையும் சமனியாகக் கருதும் உறுப்பையும் சராசரி எடுத்து, அதை அந்த உள்ளீட்டுக்குச் சமமாக வைக்கவும்.",
    "checkTa": "உள்ளீடு 0 எனில் சமனி 0 ஆகவும், உள்ளீடு 1 எனில் சமனி 1 ஆகவும் இருக்க வேண்டும். பொதுவான சமனி இல்லாததால் அதனை அடிப்படையாகக் கொண்டு எதிர்மறை உறுப்பை வரையறுக்க இயலாது.",
    "steps": [
      {
        "m": 1,
        "en": "Write the condition an identity must satisfy and solve for it.",
        "ta": "சமனி நிறைவு செய்ய வேண்டிய நிபந்தனையை எழுதி அதனைக் காண்க.",
        "math": [
          "a\\ast e=a\\implies \\dfrac{a+e}{2}=a\\implies e=a"
        ]
      },
      {
        "m": 1,
        "en": "One fixed element cannot meet both requirements. The operation has no identity or inverses.",
        "ta": "ஒரே உறுப்பு இரு நிபந்தனைகளையும் நிறைவு செய்ய இயலாது. எனவே சமனி உறுப்பும் எதிர்மறை உறுப்புகளும் இல்லை.",
        "math": [
          "a=0\\implies e=0,\\qquad a=1\\implies e=1"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q6": {
    "diagram": null,
    "planEn": "A row gives the first input and a column gives the second input. Reversing the inputs exchanges a cell with its reflection across the main diagonal.",
    "checkEn": "After filling the three blanks, compare each off-diagonal entry with its reflected entry. All three reflected pairs agree.",
    "planTa": "நிரை முதல் உள்ளீட்டையும் நிரல் இரண்டாம் உள்ளீட்டையும் குறிக்கின்றன. உள்ளீடுகளின் வரிசை மாறும்போது, கட்டம் முதன்மை மூலைவிட்டத்திற்கு மறுபுறம் உள்ள ஒத்த கட்டத்துக்கு மாறுகிறது.",
    "checkTa": "மூன்று காலியிடங்களையும் நிரப்பிய பிறகு, மூலைவிட்டத்திற்கு வெளியேயுள்ள ஒவ்வோர் கட்டத்தையும் மறுபுறக் கட்டத்துடன் ஒப்பிடுக. மூன்று சோடிகளிலும் மதிப்புகள் ஒத்துள்ளன.",
    "steps": [
      {
        "m": 1,
        "en": "Use the reversed pairs to fill the three blanks.",
        "ta": "உள்ளீடுகளின் வரிசையை மாற்றிய சோடிகளைப் பயன்படுத்தி மூன்று காலியிடங்களை நிரப்புக.",
        "math": [
          "a\\ast b=b\\ast a=c",
          "a\\ast c=c\\ast a=a",
          "c\\ast b=b\\ast c=a"
        ]
      },
      {
        "m": 1,
        "en": "Read off the completed symmetric table.",
        "ta": "நிரப்பிய சமச்சீர் அட்டவணையை எழுதுக.",
        "math": [
          "\\begin{array}{c|ccc}\\ast&a&b&c\\\\\\hline a&b&c&a\\\\b&c&b&a\\\\c&a&a&c\\end{array}"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q7": {
    "diagram": null,
    "planEn": "To test commutativity, reverse an ordered pair. For associativity, keep the same order of three inputs and change only the brackets.",
    "checkEn": "Read the inner operation first in each bracketing, then use its result in the outer lookup. The two final outputs differ. This also clarifies the wording of the English answer key.",
    "planTa": "பரிமாற்றுப் பண்பைச் சோதிக்க ஓர் இணையின் வரிசையை மாற்றுக. சேர்ப்புப் பண்பைச் சோதிக்க மூன்று உள்ளீடுகளின் வரிசையை மாற்றாமல் அடைப்புக்குறிகளை மட்டும் மாற்றுக.",
    "checkTa": "ஒவ்வோர் அடைப்பிடல் முறையிலும் முதலில் உள்ளே உள்ள செயலியின் மதிப்பைக் காண்க. அந்த மதிப்பை வெளியிலுள்ள செயலியில் பயன்படுத்துக. இறுதிப் பெறுபேறுகள் இரண்டும் வேறுபடுகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "The reversed pair gives a different entry, so the operation is not commutative.",
        "ta": "வரிசையை மாற்றினால் வேறு மதிப்பு கிடைக்கிறது. எனவே பரிமாற்றுப் பண்பு இல்லை.",
        "math": [
          "a\\ast b=c,\\qquad b\\ast a=d,\\qquad c\\ne d"
        ]
      },
      {
        "m": 1,
        "en": "The two bracketings also differ, so the operation is not associative.",
        "ta": "இரு அடைப்பிடல் முறைகளின் மதிப்புகளும் வேறுபடுகின்றன. எனவே சேர்ப்புப் பண்பும் இல்லை.",
        "math": [
          "(a\\ast a)\\ast b=a\\ast b=c",
          "a\\ast(a\\ast b)=a\\ast c=b"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q8-i": {
    "diagram": null,
    "planEn": "Use Boolean OR at each position of the two matrices. A one in either matrix gives a one in that position of the output.",
    "checkEn": "The first two rows have complementary entries, so their OR gives all ones. The third row is the same in both inputs and is copied unchanged.",
    "planTa": "இரு அணிகளின் ஒவ்வோர் ஒத்த இடத்திலும் பூலியன் அல்லது செயலியைப் பயன்படுத்துக. ஏதேனும் ஓர் அணியில் அந்த இடத்தில் 1 இருந்தால் பெறுபேற்றில் அந்த இடத்தில் 1 வரும்.",
    "checkTa": "முதல் இரு நிரைகளில் ஓர் உள்ளீடு 0 எனில் மற்றொன்று 1. ஆகவே அவற்றின் அல்லது செயலியில் அனைத்தும் 1. மூன்றாம் நிரை இரு அணிகளிலும் ஒன்றே என்பதால் மாறாமல் வருகிறது.",
    "steps": [
      {
        "m": 1,
        "en": "An output entry is zero only when both input entries are zero.",
        "ta": "இரு ஒத்த உறுப்புகளும் 0 எனில் மட்டுமே பெறுபேறு 0.",
        "math": [
          "1\\lor 0=1,\\qquad 0\\lor 0=0"
        ]
      },
      {
        "m": 1,
        "en": "Apply the rule in all three rows.",
        "ta": "மூன்று நிரைகளிலும் இந்த விதியைப் பயன்படுத்துக.",
        "math": [
          "A\\lor B=\\begin{pmatrix}1&1&1&1\\\\1&1&1&1\\\\1&0&0&1\\end{pmatrix}"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q8-ii": {
    "diagram": null,
    "planEn": "Use Boolean AND at each position of the two matrices. A one survives only where both input entries are one.",
    "checkEn": "Each position in the first two rows has a zero in at least one of the inputs. Only the first and last positions of the third row have two ones.",
    "planTa": "இரு அணிகளின் ஒவ்வோர் ஒத்த இடத்திலும் பூலியன் மற்றும் செயலியைப் பயன்படுத்துக. இரு உள்ளீட்டு உறுப்புகளும் 1 உள்ள இடத்தில் மட்டுமே பெறுபேறு 1.",
    "checkTa": "முதல் இரு நிரைகளின் ஒவ்வோர் இடத்திலும் குறைந்தது ஓர் உள்ளீடு 0. மூன்றாம் நிரையின் முதல், இறுதி இடங்களில் மட்டுமே இரு உள்ளீடுகளும் 1.",
    "steps": [
      {
        "m": 1,
        "en": "A zero in either input forces the AND output to be zero.",
        "ta": "ஏதேனும் ஓர் உள்ளீடு 0 எனில் மற்றும் செயலியின் பெறுபேறு 0.",
        "math": [
          "1\\land 1=1,\\qquad 1\\land 0=0"
        ]
      },
      {
        "m": 1,
        "en": "Keep just the positions with a one in both matrices.",
        "ta": "இரு அணிகளிலும் 1 உள்ள இடங்களில் மட்டும் 1-ஐ எழுதுக.",
        "math": [
          "A\\land B=\\begin{pmatrix}0&0&0&0\\\\0&0&0&0\\\\1&0&0&1\\end{pmatrix}"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q8-iii": {
    "diagram": null,
    "planEn": "Evaluate the expression inside the brackets first. Use the resulting matrix to determine which entries of C pass through the AND operation unchanged.",
    "checkEn": "The first two rows of the intermediate matrix contain only ones, so those rows keep all their C entries. Only columns one and four survive in the third row.",
    "planTa": "முதலில் அடைப்புக்குறிக்குள் உள்ள கோவையை மதிப்பிடுக. கிடைத்த அணியின் உதவியுடன் C-இன் எவ்வுறுப்புகள் மற்றும் செயலியில் மாறாமல் வரும் எனக் காண்க.",
    "checkTa": "இடைநிலை அணியின் முதல் இரு நிரைகளிலும் அனைத்தும் 1 என்பதால் C-இன் ஒத்த நிரைகள் மாறாது. மூன்றாம் நிரையில் முதல், நான்காம் நிரல்களின் உறுப்புகள் மட்டுமே தக்கவைக்கப்படுகின்றன.",
    "steps": [
      {
        "m": 1,
        "en": "First take the entrywise Boolean OR of A and B.",
        "ta": "முதலில் A, B ஆகிய அணிகளுக்கு உறுப்பு வாரியாக அல்லது செயலியைச் செய்க.",
        "math": [
          "A\\lor B=\\begin{pmatrix}1&1&1&1\\\\1&1&1&1\\\\1&0&0&1\\end{pmatrix}"
        ]
      },
      {
        "m": 1,
        "en": "Now use the Boolean AND with matching entries of C.",
        "ta": "பிறகு C-இன் ஒத்த உறுப்புகளுடன் மற்றும் செயலியைச் செய்க.",
        "math": [
          "(A\\lor B)\\land C=\\begin{pmatrix}1&1&0&1\\\\0&1&1&0\\\\1&0&0&1\\end{pmatrix}"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q8-iv": {
    "diagram": null,
    "planEn": "Evaluate the brackets with Boolean AND, then use Boolean OR on the intermediate result and C. A zero in the intermediate result leaves the corresponding entry of C unchanged.",
    "checkEn": "The two ones in the intermediate matrix already correspond to ones in C, so they do not change C either.",
    "planTa": "முதலில் அடைப்புக்குறிக்குள் மற்றும் செயலியைச் செய்க. பிறகு கிடைத்த அணிக்கும் C-க்கும் அல்லது செயலியைச் செய்க. இடைநிலை அணியில் ஓர் உறுப்பு 0 எனில் C-இன் ஒத்த உறுப்பு மாறாது.",
    "checkTa": "இடைநிலை அணியில் 1 உள்ள இரு இடங்களிலும் C-இலும் 1 உள்ளது. எனவே அந்த இடங்களிலும் C மாறாது.",
    "steps": [
      {
        "m": 1,
        "en": "First take the entrywise Boolean AND of A and B.",
        "ta": "முதலில் A, B ஆகிய அணிகளுக்கு உறுப்பு வாரியாக மற்றும் செயலியைச் செய்க.",
        "math": [
          "A\\land B=\\begin{pmatrix}0&0&0&0\\\\0&0&0&0\\\\1&0&0&1\\end{pmatrix}"
        ]
      },
      {
        "m": 1,
        "en": "The Boolean OR with C therefore gives C itself.",
        "ta": "எனவே C உடன் அல்லது செயலியைச் செய்தால் C-யே கிடைக்கிறது.",
        "math": [
          "(A\\land B)\\lor C=\\begin{pmatrix}1&1&0&1\\\\0&1&1&0\\\\1&1&1&1\\end{pmatrix}"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q9-i": {
    "diagram": null,
    "planEn": "Denote by M(x) the matrix whose four entries are all the same nonzero real number x. Every entry of a product is the dot product of a constant two-entry row and a constant two-entry column.",
    "checkEn": "Both bracketings multiply the same three numbers and contribute a factor of two at each of the two matrix products. The resulting common entry is four times the product of the three numbers.",
    "planTa": "நான்கு உறுப்புகளும் ஒரே பூச்சியமற்ற மெய்யெண் x ஆக உள்ள அணியை M(x) என்க. பெருக்கற்பலனின் ஒவ்வோர் உறுப்பும் இரு ஒத்த உறுப்புகள் கொண்ட நிரைக்கும் நிரலுக்கும் இடையேயான புள்ளிப் பெருக்கற்பலன்.",
    "checkTa": "இரு அடைப்பிடல் முறைகளிலும் அதே மூன்று எண்கள் பெருக்கப்படுகின்றன. இரு அணிப் பெருக்கல்களிலும் ஒவ்வொன்றில் 2 என்ற காரணி கிடைக்கிறது. எனவே இறுதியில் மூன்று எண்களின் பெருக்கற்பலனின் நான்கு மடங்கு ஒவ்வோர் உறுப்பிலும் கிடைக்கிறது.",
    "steps": [
      {
        "m": 1,
        "en": "Multiply two matrices. The new constant entry is nonzero, so closure holds.",
        "ta": "இரு அணிகளைப் பெருக்குக. புதிய பொது உறுப்பு பூச்சியமற்றது என்பதால் அடைவுப் பண்பு உள்ளது.",
        "math": [
          "M(x)=\\begin{pmatrix}x&x\\\\x&x\\end{pmatrix},\\quad x\\ne0",
          "M(x)M(y)=M(xy+xy)=M(2xy)"
        ]
      },
      {
        "m": 1,
        "en": "The common entry is unchanged when x and y are swapped, so the operation is commutative.",
        "ta": "x, y இடங்களை மாற்றினாலும் பொது உறுப்பு மாறாது. எனவே பரிமாற்றுப் பண்பு உள்ளது.",
        "math": [
          "M(x)M(y)=M(2xy)",
          "M(y)M(x)=M(2yx)=M(2xy)"
        ]
      },
      {
        "m": 1,
        "en": "Both groupings give the same matrix. The operation is associative.",
        "ta": "இரு அடைப்பிடல் முறைகளும் ஒரே அணியைத் தருகின்றன. எனவே சேர்ப்புப் பண்பு உள்ளது.",
        "math": [
          "\\bigl(M(x)M(y)\\bigr)M(z)=M(4xyz)",
          "M(x)\\bigl(M(y)M(z)\\bigr)=M(4xyz)"
        ]
      }
    ]
  },
  "g12-ch12-ex12.1-q9-ii": {
    "diagram": null,
    "planEn": "Work within the given set of constant-entry matrices. Find a common entry for a matrix that leaves any member unchanged. Then find a common entry for a matrix whose product with the given member is this identity.",
    "checkEn": "Both common entries are nonzero. These identity and inverse matrices belong to M. The identity used here acts on M and differs from the usual identity matrix for all two-by-two matrices.",
    "planTa": "கொடுக்கப்பட்ட ஒத்த உறுப்புகள் கொண்ட அணிகளின் கணத்தைப் பயன்படுத்துக. எந்த அணியையும் மாற்றாமல் விடும் அணியின் பொது உறுப்பைக் காண்க. பின்னர் கொடுத்த அணியுடன் பெருக்கும்போது அந்தச் சமனி கிடைக்கும் அணியின் பொது உறுப்பைக் காண்க.",
    "checkTa": "இரு பொது உறுப்புகளும் பூச்சியமற்றவை. சமனி அணியும் எதிர்மறை அணியும் M கணத்தில் உள்ளன. இங்குள்ள சமனி M கணத்திற்குரியது. இது இரண்டு நிரைகளும் இரண்டு நிரல்களும் கொண்ட அனைத்து அணிகளுக்குரிய வழக்கமான சமனி அணியிலிருந்து வேறுபட்டது.",
    "steps": [
      {
        "m": 1,
        "en": "Take M(x) to have all entries x. A product of two members has the nonzero common entry 2xy, giving closure.",
        "ta": "M(x) அணியின் அனைத்து உறுப்புகளும் x என்க. இரு அணிகளின் பெருக்கற்பலனின் பொது உறுப்பு 2xy பூச்சியமற்றது. எனவே அடைவுப் பண்பு உள்ளது.",
        "math": [
          "M(x)M(y)=M(2xy),\\quad x,y\\ne0"
        ]
      },
      {
        "m": 1,
        "en": "Match the common entry to x to get the identity. The same calculation works on both sides.",
        "ta": "பொது உறுப்பை x-க்குச் சமமாக்கிச் சமனியைக் காண்க. இரு வரிசைகளிலும் இதே கணக்கீடு பொருந்தும்.",
        "math": [
          "2xe=x\\implies e=\\dfrac12",
          "M(x)M\\!\\left(\\dfrac12\\right)=M(x)",
          "M\\!\\left(\\dfrac12\\right)M(x)=M(x)"
        ]
      },
      {
        "m": 1,
        "en": "Match the new common entry to one half to obtain the two-sided inverse.",
        "ta": "புதிய பொது உறுப்பை அரைக்குச் சமமாக்கி இருபுற எதிர்மறை அணியைக் காண்க.",
        "math": [
          "2xy=\\dfrac12\\implies y=\\dfrac{1}{4x}",
          "M(x)M\\!\\left(\\dfrac{1}{4x}\\right)=M\\!\\left(\\dfrac12\\right)"
        ]
      }
    ]
  }
};
