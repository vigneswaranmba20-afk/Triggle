/* Project Hint Intelligence V1.0 — Deterministic Question-Level Bilingual Hints (Grades 9 & 10)
 * Generated reproducibly by site/tools/build_hint_intelligence.cjs
 * Resolution order:
 *   1. Verified question-specific authored / preserved hint
 *   2. Verified question-level or explicitly mapped shared-method bilingual hint
 *   3. No hint displayed (null) — unrestricted generic exercise-level fallback is removed
 */
(() => {
  'use strict';

  const questionHints = {
  "c9-exercise-6-1-q1": [
    "At B, AC is opposite, AB is adjacent, and BC is the hypotenuse.",
    "B-ஐப் பொறுத்து AC எதிர்ப்பக்கம், AB அடுத்துள்ள பக்கம், BC கர்ணம்."
  ],
  "c9-exercise-6-1-q2": [
    "Apply Pythagoras in triangle ABD to find the common height AD.",
    "ABD முக்கோணத்தில் பிதாகரஸ் தேற்றத்தால் AD உயரத்தைக் காண்க."
  ],
  "c9-exercise-6-1-q3": [
    "Isolate cosine by dividing both sides by 2.",
    "இரு பக்கங்களையும் 2-ஆல் வகுத்து cos θ-ஐ தனியாகப் பெறுக."
  ],
  "c9-exercise-6-1-q4": [
    "Cosine is adjacent over hypotenuse. A 3–4–5 right triangle has opposite side 4.",
    "cos = அடுத்துள்ள பக்கம் / கர்ணம். 3–4–5 முக்கோணத்தின் எதிர்ப்பக்கம் 4."
  ],
  "c9-exercise-6-1-q5": [
    "In a right triangle, take adjacent = 2x and hypotenuse = 1+x².",
    "அடுத்துள்ள பக்கம் = 2x, கர்ணம் = 1+x² என எடுத்துக்கொள்க."
  ],
  "c9-exercise-6-1-q6": [
    "Choose a positive right triangle whose opposite side is a and adjacent side is b.",
    "எதிர்ப்பக்கம் a, அடுத்துள்ள பக்கம் b கொண்ட செங்கோண முக்கோணத்தை எடுத்துக்கொள்க."
  ],
  "c9-exercise-6-1-q7": [
    "Divide 3 cot A = 2 by 3.",
    "இருபக்கங்களையும் 3-ஆல் வகுக்கவும்."
  ],
  "c9-exercise-6-1-q8": [
    "The ratio cos θ : sin θ = 1 : 2 means adjacent : opposite = 1 : 2.",
    "கொடுக்கப்பட்ட விகிதம் அடுத்துள்ள பக்கம் : எதிர்ப்பக்கம் = 1 : 2 எனப் பொருள்."
  ],
  "c9-exercise-6-1-q9": [
    "Triangles ACD and BCD are right-angled at D. Their sides satisfy Pythagoras.",
    "ACD, BCD ஆகியவை D-இல் செங்கோண முக்கோணங்கள்; பிதாகரஸ் தேற்றம் பொருந்தும்."
  ],
  "c9-exercise-6-1-q10": [
    "The two right triangles share the same elevation angle, so their height-to-string ratios are equal.",
    "இரு முக்கோணங்களிலும் ஏற்றக் கோணம் ஒன்றே; உயரம் / கயிறு விகிதமும் ஒன்றே."
  ],
  "c9-exercise-6-2-q1-i": [
    "Take the exact special-angle values.",
    "சிறப்புக் கோணத்தின் சரியான மதிப்புகளை எடுத்துக்கொள்க."
  ],
  "c9-exercise-6-2-q1-ii": [
    "At 30°, tangent and secant are known exactly.",
    "30°-இல் tan, sec ஆகியவற்றின் துல்லிய மதிப்புகளை அறிக."
  ],
  "c9-exercise-6-2-q1-iii": [
    "The cosine of 90° is zero.",
    "cos90°-ன் மதிப்பு பூஜ்யம்."
  ],
  "c9-exercise-6-2-q1-iv": [
    "Recall the four values in the exact order of the left-hand expression.",
    "இடப்பக்கத்தில் உள்ள நான்கு மதிப்புகளையும் அதே வரிசையில் எடுத்துக்கொள்க."
  ],
  "c9-exercise-6-2-q2-i": [
    "Replace the six functions with their known values.",
    "ஆறு விகிதங்களுக்கான சிறப்புக் கோண மதிப்புகளைப் பதிலிடுக."
  ],
  "c9-exercise-6-2-q2-ii": [
    "Substitute into each bracket without changing its term order.",
    "ஒவ்வொரு அடைப்புக்குறிக்குள்ளும் அசல் வரிசையைக் காக்கும் வகையில் மதிப்புகளைப் பதிலிடுக."
  ],
  "c9-exercise-6-2-q2-iii": [
    "The values are one half, one half and one.",
    "மதிப்புகள் முறையே 1/2, 1/2, 1."
  ],
  "c9-exercise-6-2-q3": [
    "First find the left-hand side.",
    "முதலில் இடப்பக்கத்தைக் கணக்கிடுக."
  ],
  "c9-exercise-6-2-q4": [
    "Find each angle first.",
    "முதலில் ஒவ்வொரு கோணத்தையும் காண்க."
  ],
  "c9-exercise-6-3-q-i": [
    "47° + 43° = 90°. Hence cos47° = sin43°, so their ratio is 1.",
    "47°+43°=90°; எனவே cos47° = sin43°. முதல் விகிதம் 1."
  ],
  "c9-exercise-6-3-q-ii": [
    "Each numerator matches its denominator: 70°+20°=90°, 59°+31°=90°, and sin(90°−θ)=cosθ.",
    "ஒவ்வொரு விகிதத்திலும் தொகுதியும் பகுதியும் சமம்; நிரப்புக் கோண விதியைப் பயன்படுத்துக."
  ],
  "c9-exercise-6-3-q-iii": [
    "Start with the five factors in the exact order shown in the question.",
    "கேள்வியில் கொடுத்த ஐந்து காரணிகளையும் அதே வரிசையில் தொடங்குக."
  ],
  "c9-exercise-6-3-q-iv": [
    "First simplify the fraction at the beginning of the question.",
    "கேள்வியின் முதல் பின்னத்தை முதலில் எளிமைப்படுத்துக."
  ],
  "c9-exercise-6-4-q1-i": [
    "Locate the 49° row and the 0′ column in the sine table.",
    "சைன் அட்டவணையில் 49° வரிசையையும் 0′ நெடுவரிசையையும் காண்க."
  ],
  "c9-exercise-6-4-q1-ii": [
    "Split 74°39′ into the preceding 6-minute table column and 3 extra minutes.",
    "74°39′ கோணத்தை அட்டவணையின் 74°36′ நெடுவரிசை மற்றும் கூடுதல் 3′ எனப் பிரிக்கவும்."
  ],
  "c9-exercise-6-4-q1-iii": [
    "Use the preceding tangent-table column 54°24′ and keep the remaining 2′.",
    "டேன்ஜென்ட் அட்டவணையில் முந்தைய 54°24′ நெடுவரிசையை எடுத்துக் கொண்டு மீதமுள்ள 2′-ஐக் குறிக்கவும்."
  ],
  "c9-exercise-6-4-q1-iv": [
    "The preceding 6-minute sine-table column is 21°18′, with 3′ remaining.",
    "சைன் அட்டவணையின் முந்தைய 6 நிமிட நெடுவரிசை 21°18′; மீதம் 3′."
  ],
  "c9-exercise-6-4-q1-v": [
    "Use the preceding cosine-table column 33°48′ and the remaining 5′.",
    "கோசைன் அட்டவணையின் 33°48′ நெடுவரிசையையும் மீதமுள்ள 5′-ஐயும் எடுத்துக்கொள்ளவும்."
  ],
  "c9-exercise-6-4-q1-vi": [
    "Use the preceding 6-minute tangent-table column: 70°17′ = 70°12′ + 5′.",
    "70°17′ = 70°12′ + 5′. டேன்ஜென்ட் அட்டவணையில் முந்தைய 70°12′ நெடுவரிசையைப் பயன்படுத்தவும்."
  ],
  "c9-exercise-6-4-q4": [
    "The adjacent side is the base and the opposite side is the height relative to 24°24′.",
    "24°24′ கோணத்திற்கு அடுத்த பக்கம் அடிப்பக்கமும், எதிர்ப்பக்கம் உயரமும் ஆகும்."
  ],
  "c9-exercise-6-4-q5": [
    "The ground distance is the adjacent side (4 m), and the ladder is the hypotenuse (5 m).",
    "தரைத் தொலைவு அடுத்த பக்கம் (4 மீ); ஏணி கர்ணம் (5 மீ)."
  ],
  "c9-exercise-6-4-q6": [
    "The tree's height is opposite the 42° angle, and the 60 m ground distance is adjacent.",
    "42° கோணத்திற்கு மர உயரம் எதிர்ப்பக்கம்; 60 மீ தரைத் தொலைவு அடுத்த பக்கம்."
  ],
  "c9-exercise-6-5-q1": [
    "Both values are one half.",
    "இரு மதிப்புகளும் 1/2."
  ],
  "c9-exercise-6-5-q2": [
    "Keep the given left-hand side, and replace cot37° by tangent of its complement.",
    "இடப்பக்கத்தை அப்படியே வைத்து, cot37°-ஐ அதன் நிரப்புக் கோணத்தின் tan வடிவில் மாற்றுக."
  ],
  "c9-exercise-6-5-q3": [
    "The two angles in the question are complementary.",
    "கேள்வியில் உள்ள இரு கோணங்களும் நிரப்புக் கோணங்கள்."
  ],
  "c9-exercise-6-5-q4": [
    "At 30°, tangent has the exact value 1/√3.",
    "tan30°-ன் துல்லிய மதிப்பு 1/√3."
  ],
  "c9-exercise-6-5-q7": [
    "At 45°, tangent equals one.",
    "45°-இல் tan மதிப்பு 1."
  ],
  "c9-exercise-6-5-q8": [
    "The first two angles add to 90°, so the first two values are equal.",
    "முதல் இரண்டு கோணங்கள் 90°-க்கு கூட்டுகின்றன; மதிப்புகள் சமம்."
  ],
  "c9-exercise-6-5-q9": [
    "Write the full product in its original ascending order.",
    "அசல் வரிசையில் எல்லா காரணிகளையும் கருதுக."
  ],
  "c9-exercise-6-5-q10": [
    "Sine equals one half at 30° in the acute-angle range.",
    "குறுங்கோணங்களில் sin = 1/2 ஆகும் கோணம் 30°."
  ],
  "g9-ch2-ex1-q1": [
    "Convert 11/3 into a mixed number.",
    "11/3 ஐ கலப்பெண்ணாக மாற்றுக."
  ],
  "g9-ch2-ex1-q2": [
    "The fractions already have a common positive denominator.",
    "கொடுக்கப்பட்ட பின்னங்களின் பகுதி ஒரே நேர்மறை எண்."
  ],
  "g9-ch2-ex1-q3-i": [
    "Convert both fractions to decimals.",
    "இரு பின்னங்களையும் தசமங்களாக மாற்றுக."
  ],
  "g9-ch2-ex1-q3-ii": [
    "Write both values to three decimal places.",
    "இரு எல்லை எண்களையும் மூன்று தசம இடங்களில் எழுதுக."
  ],
  "g9-ch2-ex1-q3-iii": [
    "Remember −2 is less than −1 on the number line.",
    "எண்கோட்டில் −2 என்பது −1 ஐவிடச் சிறியது."
  ],
  "g9-ch2-ex2-q1-i": [
    "Perform numerator divided by denominator (converting the mixed number first if needed).",
    "தேவைப்பட்டால் கலப்பெண்ணை பின்னமாக்கி, தொகுதியை பகுதியால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q1-ii": [
    "Perform numerator divided by denominator (converting the mixed number first if needed).",
    "தேவைப்பட்டால் கலப்பெண்ணை பின்னமாக்கி, தொகுதியை பகுதியால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q1-iii": [
    "Perform numerator divided by denominator (converting the mixed number first if needed).",
    "தேவைப்பட்டால் கலப்பெண்ணை பின்னமாக்கி, தொகுதியை பகுதியால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q1-iv": [
    "Perform numerator divided by denominator (converting the mixed number first if needed).",
    "தேவைப்பட்டால் கலப்பெண்ணை பின்னமாக்கி, தொகுதியை பகுதியால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q2": [
    "Divide one by thirteen, keeping leading zeros in the repeating block.",
    "1 ஐ 13-ஆல் வகுத்து, மீளும் தொகுதியில் வரும் தொடக்கப் பூச்சியத்தையும் எழுதுக."
  ],
  "g9-ch2-ex2-q3": [
    "One third of 1/11 gives 1/33.",
    "1/11 இன் மூன்றில் ஒரு பங்கு 1/33."
  ],
  "g9-ch2-ex2-q4-i": [
    "Align the repeating tails using appropriate powers of ten, or put a terminating number over a power of ten.",
    "மீளும் பகுதியை 10-இன் அடுக்குகள் மூலம் ஒழுங்குபடுத்தி கழிக்கவும்; முடிவுறுமெனில் 10-இன் அடுக்கால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q4-ii": [
    "Align the repeating tails using appropriate powers of ten, or put a terminating number over a power of ten.",
    "மீளும் பகுதியை 10-இன் அடுக்குகள் மூலம் ஒழுங்குபடுத்தி கழிக்கவும்; முடிவுறுமெனில் 10-இன் அடுக்கால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q4-iii": [
    "Align the repeating tails using appropriate powers of ten, or put a terminating number over a power of ten.",
    "மீளும் பகுதியை 10-இன் அடுக்குகள் மூலம் ஒழுங்குபடுத்தி கழிக்கவும்; முடிவுறுமெனில் 10-இன் அடுக்கால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q4-iv": [
    "Align the repeating tails using appropriate powers of ten, or put a terminating number over a power of ten.",
    "மீளும் பகுதியை 10-இன் அடுக்குகள் மூலம் ஒழுங்குபடுத்தி கழிக்கவும்; முடிவுறுமெனில் 10-இன் அடுக்கால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q4-v": [
    "Align the repeating tails using appropriate powers of ten, or put a terminating number over a power of ten.",
    "மீளும் பகுதியை 10-இன் அடுக்குகள் மூலம் ஒழுங்குபடுத்தி கழிக்கவும்; முடிவுறுமெனில் 10-இன் அடுக்கால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q4-vi": [
    "Align the repeating tails using appropriate powers of ten, or put a terminating number over a power of ten.",
    "மீளும் பகுதியை 10-இன் அடுக்குகள் மூலம் ஒழுங்குபடுத்தி கழிக்கவும்; முடிவுறுமெனில் 10-இன் அடுக்கால் வகுக்கவும்."
  ],
  "g9-ch2-ex2-q5-i": [
    "Reduce the fraction and factor its denominator.",
    "பின்னத்தைச் சுருக்கி பகுதியைப் பகா காரணிகளாகப் பிரிக்கவும்."
  ],
  "g9-ch2-ex2-q5-ii": [
    "Reduce the fraction and factor its denominator.",
    "பின்னத்தைச் சுருக்கி பகுதியைப் பகா காரணிகளாகப் பிரிக்கவும்."
  ],
  "g9-ch2-ex2-q5-iii": [
    "Reduce the fraction and factor its denominator.",
    "பின்னத்தைச் சுருக்கி பகுதியைப் பகா காரணிகளாகப் பிரிக்கவும்."
  ],
  "g9-ch2-ex2-q5-iv": [
    "Reduce the fraction and factor its denominator.",
    "பின்னத்தைச் சுருக்கி பகுதியைப் பகா காரணிகளாகப் பிரிக்கவும்."
  ],
  "g9-ch2-ex3-q1-i": [
    "Use a semicircle whose diameter is a segment of length (radicand+1); put its split point one unit from an end.",
    "மூல எண்ணுடன் 1 சேர்த்த நீளத்தை விட்டமாக வைத்து அரைவட்டம் அமைக்கவும்; ஒரு முனையிலிருந்து 1 அலகு புள்ளியைக் குறிக்கவும்."
  ],
  "g9-ch2-ex3-q1-ii": [
    "Use a semicircle whose diameter is a segment of length (radicand+1); put its split point one unit from an end.",
    "மூல எண்ணுடன் 1 சேர்த்த நீளத்தை விட்டமாக வைத்து அரைவட்டம் அமைக்கவும்; ஒரு முனையிலிருந்து 1 அலகு புள்ளியைக் குறிக்கவும்."
  ],
  "g9-ch2-ex3-q1-iii": [
    "Use a semicircle whose diameter is a segment of length (radicand+1); put its split point one unit from an end.",
    "மூல எண்ணுடன் 1 சேர்த்த நீளத்தை விட்டமாக வைத்து அரைவட்டம் அமைக்கவும்; ஒரு முனையிலிருந்து 1 அலகு புள்ளியைக் குறிக்கவும்."
  ],
  "g9-ch2-ex3-q2-i": [
    "Choose prefixes strictly between 0.301001… and 0.302002….",
    "இரு எல்லைகளுக்கிடையே வரும் 0.3013…, 0.3016… தொடக்கங்களைத் தேர்ந்தெடுக்கவும்."
  ],
  "g9-ch2-ex3-q2-ii": [
    "Compare the endpoints numerically.",
    "எல்லை எண்களின் தோராய மதிப்புகளை ஒப்பிடுக."
  ],
  "g9-ch2-ex3-q2-iii": [
    "Square the positive bounds to compare values under roots.",
    "நேர்மறை வரம்புகளை வர்க்கம் செய்து மூல எண்ணுடன் ஒப்பிடுக."
  ],
  "g9-ch2-ex3-q3": [
    "Use finite decimals with digits between the two bounds.",
    "இரு எல்லைகளுக்கும் இடைப்பட்ட முடிவுறும் தசமங்களைத் தேர்ந்தெடுக்கவும்."
  ],
  "g9-ch2-ex4-q1-i": [
    "5.348 is the eighth thousandth after 5.340.",
    "5.340-க்கு அடுத்த எட்டாம் ஆயிரமாம் இடம் 5.348."
  ],
  "g9-ch2-ex4-q1-ii": [
    "Start by identifying the given quantities for Real Numbers and setting up the key equation before simplifying.",
    "4 மீண்டும் வருவதால் மூன்று தசம இடங்களில் 6.444."
  ],
  "g9-ch2-ex4-q1-iii": [
    "Start by identifying the given quantities for Real Numbers and setting up the key equation before simplifying.",
    "73 மீண்டும் வருவதால் நான்கு தசம இடங்களில் 4.7373."
  ],
  "g9-ch2-ex5-q1-i": [
    "Rewrite the base as a power of five.",
    "எண்ணை 5-இன் அடுக்காக எழுதுக."
  ],
  "g9-ch2-ex5-q1-ii": [
    "Rewrite the base as a power of five.",
    "எண்ணை 5-இன் அடுக்காக எழுதுக."
  ],
  "g9-ch2-ex5-q1-iii": [
    "Rewrite the base as a power of five.",
    "எண்ணை 5-இன் அடுக்காக எழுதுக."
  ],
  "g9-ch2-ex5-q1-iv": [
    "Rewrite the base as a power of five.",
    "எண்ணை 5-இன் அடுக்காக எழுதுக."
  ],
  "g9-ch2-ex5-q2-i": [
    "Use 4=2² to express the number in base 4.",
    "4=2² என்பதைப் பயன்படுத்தி 4-இன் அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q2-ii": [
    "Use 4=2² to express the number in base 4.",
    "4=2² என்பதைப் பயன்படுத்தி 4-இன் அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q2-iii": [
    "Use 4=2² to express the number in base 4.",
    "4=2² என்பதைப் பயன்படுத்தி 4-இன் அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q3-i": [
    "Express the base using a perfect power.",
    "அடிப்படையை நிறை அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q3-ii": [
    "Express the base using a perfect power.",
    "அடிப்படையை நிறை அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q3-iii": [
    "Express the base using a perfect power.",
    "அடிப்படையை நிறை அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q3-iv": [
    "Express the base using a perfect power.",
    "அடிப்படையை நிறை அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q4-i": [
    "Replace a square or cube root with exponent 1/2 or 1/3.",
    "வர்க்க/கனமூலத்தை முறையே 1/2 அல்லது 1/3 அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q4-ii": [
    "Replace a square or cube root with exponent 1/2 or 1/3.",
    "வர்க்க/கனமூலத்தை முறையே 1/2 அல்லது 1/3 அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q4-iii": [
    "Replace a square or cube root with exponent 1/2 or 1/3.",
    "வர்க்க/கனமூலத்தை முறையே 1/2 அல்லது 1/3 அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q4-iv": [
    "Replace a square or cube root with exponent 1/2 or 1/3.",
    "வர்க்க/கனமூலத்தை முறையே 1/2 அல்லது 1/3 அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex5-q5-i": [
    "Express the radicand as a fifth power.",
    "மூல எண்ணை ஐந்தாம் அடுக்கில் எழுதுக."
  ],
  "g9-ch2-ex5-q5-ii": [
    "Express the radicand as a fifth power.",
    "மூல எண்ணை ஐந்தாம் அடுக்கில் எழுதுக."
  ],
  "g9-ch2-ex5-q5-iii": [
    "Express the radicand as a fifth power.",
    "மூல எண்ணை ஐந்தாம் அடுக்கில் எழுதுக."
  ],
  "g9-ch2-ex5-q5-iv": [
    "Express the radicand as a fifth power.",
    "மூல எண்ணை ஐந்தாம் அடுக்கில் எழுதுக."
  ],
  "g9-ch2-ex6-q1-i": [
    "Extract any perfect powers from the radicands to obtain like surds.",
    "ஒரே முறுடுகள் கிடைக்க நிறைவர்க்க/நிறைகனக் காரணிகளை வெளியே எடுக்கவும்."
  ],
  "g9-ch2-ex6-q1-ii": [
    "Extract any perfect powers from the radicands to obtain like surds.",
    "ஒரே முறுடுகள் கிடைக்க நிறைவர்க்க/நிறைகனக் காரணிகளை வெளியே எடுக்கவும்."
  ],
  "g9-ch2-ex6-q1-iii": [
    "Extract any perfect powers from the radicands to obtain like surds.",
    "ஒரே முறுடுகள் கிடைக்க நிறைவர்க்க/நிறைகனக் காரணிகளை வெளியே எடுக்கவும்."
  ],
  "g9-ch2-ex6-q1-iv": [
    "Extract any perfect powers from the radicands to obtain like surds.",
    "ஒரே முறுடுகள் கிடைக்க நிறைவர்க்க/நிறைகனக் காரணிகளை வெளியே எடுக்கவும்."
  ],
  "g9-ch2-ex6-q2-i": [
    "Apply the product/quotient of radicals, or the conjugate identity.",
    "முறுடுகளின் பெருக்கல்/வகுத்தல் அல்லது இணைமுறுடுச் சூத்திரத்தைப் பயன்படுத்துக."
  ],
  "g9-ch2-ex6-q2-ii": [
    "Apply the product/quotient of radicals, or the conjugate identity.",
    "முறுடுகளின் பெருக்கல்/வகுத்தல் அல்லது இணைமுறுடுச் சூத்திரத்தைப் பயன்படுத்துக."
  ],
  "g9-ch2-ex6-q2-iii": [
    "Apply the product/quotient of radicals, or the conjugate identity.",
    "முறுடுகளின் பெருக்கல்/வகுத்தல் அல்லது இணைமுறுடுச் சூத்திரத்தைப் பயன்படுத்துக."
  ],
  "g9-ch2-ex6-q2-iv": [
    "Apply the product/quotient of radicals, or the conjugate identity.",
    "முறுடுகளின் பெருக்கல்/வகுத்தல் அல்லது இணைமுறுடுச் சூத்திரத்தைப் பயன்படுத்துக."
  ],
  "g9-ch2-ex6-q2-v": [
    "Apply the product/quotient of radicals, or the conjugate identity.",
    "முறுடுகளின் பெருக்கல்/வகுத்தல் அல்லது இணைமுறுடுச் சூத்திரத்தைப் பயன்படுத்துக."
  ],
  "g9-ch2-ex6-q3-i": [
    "Simplify both square roots before substituting approximate values.",
    "தோராய மதிப்புகளைப் பதிலிடுமுன் வர்க்கமூலங்களைச் சுருக்கவும்."
  ],
  "g9-ch2-ex6-q3-ii": [
    "Factor out square numbers to produce the given root values.",
    "கொடுக்கப்பட்ட மூல மதிப்புகள் வருமாறு நிறைவர்க்கங்களை வெளியே எடுக்கவும்."
  ],
  "g9-ch2-ex6-q4-i": [
    "Convert to the common index 18, the LCM of 3, 9, and 6.",
    "3,9,6 ஆகியவற்றின் மீச்சிறு பொது மடங்கு 18; ஒரே மூல வரிசையில் மாற்றுக."
  ],
  "g9-ch2-ex6-q4-ii": [
    "Convert each nested root to a fractional exponent.",
    "ஒவ்வொரு அடுக்கு மூலத்தையும் பின்ன அடுக்காக மாற்றுக."
  ],
  "g9-ch2-ex6-q5-i": [
    "A pure surd has coefficient 1 in simplified radical form.",
    "தூய முறுடின் எளிய வடிவில் அதன் கெழு 1 ஆக இருக்கும்."
  ],
  "g9-ch2-ex6-q5-ii": [
    "A pure surd has coefficient 1 in simplified radical form.",
    "தூய முறுடின் எளிய வடிவில் அதன் கெழு 1 ஆக இருக்கும்."
  ],
  "g9-ch2-ex6-q5-iii": [
    "A pure surd has coefficient 1 in simplified radical form.",
    "தூய முறுடின் எளிய வடிவில் அதன் கெழு 1 ஆக இருக்கும்."
  ],
  "g9-ch2-ex6-q5-iv": [
    "A pure surd has coefficient 1 in simplified radical form.",
    "தூய முறுடின் எளிய வடிவில் அதன் கெழு 1 ஆக இருக்கும்."
  ],
  "g9-ch2-ex6-q6-i": [
    "A rational result is possible even when the original numbers are irrational.",
    "தொடக்க எண்கள் விகிதமுறாதவை என்றாலும் முடிவு விகிதமுறு எண்ணாகலாம்."
  ],
  "g9-ch2-ex6-q6-ii": [
    "A rational result is possible even when the original numbers are irrational.",
    "தொடக்க எண்கள் விகிதமுறாதவை என்றாலும் முடிவு விகிதமுறு எண்ணாகலாம்."
  ],
  "g9-ch2-ex6-q6-iii": [
    "A rational result is possible even when the original numbers are irrational.",
    "தொடக்க எண்கள் விகிதமுறாதவை என்றாலும் முடிவு விகிதமுறு எண்ணாகலாம்."
  ],
  "g9-ch2-ex6-q6-iv": [
    "A rational result is possible even when the original numbers are irrational.",
    "தொடக்க எண்கள் விகிதமுறாதவை என்றாலும் முடிவு விகிதமுறு எண்ணாகலாம்."
  ],
  "g9-ch2-ex7-q1-i": [
    "Multiply numerator and denominator by an appropriate radical factor.",
    "தொகுதி, பகுதியைச் சரியான முறுடுக் காரணியால் பெருக்குக."
  ],
  "g9-ch2-ex7-q1-ii": [
    "Multiply numerator and denominator by an appropriate radical factor.",
    "தொகுதி, பகுதியைச் சரியான முறுடுக் காரணியால் பெருக்குக."
  ],
  "g9-ch2-ex7-q1-iii": [
    "Multiply numerator and denominator by an appropriate radical factor.",
    "தொகுதி, பகுதியைச் சரியான முறுடுக் காரணியால் பெருக்குக."
  ],
  "g9-ch2-ex7-q1-iv": [
    "Multiply numerator and denominator by an appropriate radical factor.",
    "தொகுதி, பகுதியைச் சரியான முறுடுக் காரணியால் பெருக்குக."
  ],
  "g9-ch2-ex7-q2-i": [
    "Identify and simplify like radicals, or combine fractions before rationalising.",
    "முதலில் ஒரே முறுடுகளாகச் சுருக்கி அல்லது பின்னங்களை ஒரே பகுதிக்குக் கொண்டு வருக."
  ],
  "g9-ch2-ex7-q2-ii": [
    "Identify and simplify like radicals, or combine fractions before rationalising.",
    "முதலில் ஒரே முறுடுகளாகச் சுருக்கி அல்லது பின்னங்களை ஒரே பகுதிக்குக் கொண்டு வருக."
  ],
  "g9-ch2-ex7-q2-iii": [
    "Identify and simplify like radicals, or combine fractions before rationalising.",
    "முதலில் ஒரே முறுடுகளாகச் சுருக்கி அல்லது பின்னங்களை ஒரே பகுதிக்குக் கொண்டு வருக."
  ],
  "g9-ch2-ex7-q2-iv": [
    "Identify and simplify like radicals, or combine fractions before rationalising.",
    "முதலில் ஒரே முறுடுகளாகச் சுருக்கி அல்லது பின்னங்களை ஒரே பகுதிக்குக் கொண்டு வருக."
  ],
  "g9-ch2-ex7-q3": [
    "Multiply by the denominator conjugate.",
    "பகுதியின் இணைமுறுடைத் தொகுதி, பகுதியால் பெருக்குக."
  ],
  "g9-ch2-ex7-q4": [
    "Find the reciprocal using the conjugate identity.",
    "இணைமுறுடுச் சூத்திரத்தைப் பயன்படுத்தி தலைகீழ் எண்ணைக் காண்க."
  ],
  "g9-ch2-ex7-q5": [
    "Multiply the numerator and denominator by 3+2√2.",
    "3+2√2 என்ற இணைமுறுடால் தொகுதியையும் பகுதியையும் பெருக்குக."
  ],
  "g9-ch2-ex8-q1-i": [
    "Scientific notation requires a coefficient at least 1 and less than 10.",
    "அறிவியல் குறியீட்டின் கெழு 1 அல்லது அதற்கு மேல், 10-க்குக் கீழ் இருக்க வேண்டும்."
  ],
  "g9-ch2-ex8-q1-ii": [
    "Scientific notation requires a coefficient at least 1 and less than 10.",
    "அறிவியல் குறியீட்டின் கெழு 1 அல்லது அதற்கு மேல், 10-க்குக் கீழ் இருக்க வேண்டும்."
  ],
  "g9-ch2-ex8-q1-iii": [
    "Scientific notation requires a coefficient at least 1 and less than 10.",
    "அறிவியல் குறியீட்டின் கெழு 1 அல்லது அதற்கு மேல், 10-க்குக் கீழ் இருக்க வேண்டும்."
  ],
  "g9-ch2-ex8-q1-iv": [
    "Scientific notation requires a coefficient at least 1 and less than 10.",
    "அறிவியல் குறியீட்டின் கெழு 1 அல்லது அதற்கு மேல், 10-க்குக் கீழ் இருக்க வேண்டும்."
  ],
  "g9-ch2-ex8-q2-i": [
    "Positive powers of 10 move the decimal right; negative powers move it left.",
    "10-இன் நேர்மறை அடுக்கு தசமப் புள்ளியை வலப்புறமும் எதிர்மறை அடுக்கு இடப்புறமும் நகர்த்தும்."
  ],
  "g9-ch2-ex8-q2-ii": [
    "Positive powers of 10 move the decimal right; negative powers move it left.",
    "10-இன் நேர்மறை அடுக்கு தசமப் புள்ளியை வலப்புறமும் எதிர்மறை அடுக்கு இடப்புறமும் நகர்த்தும்."
  ],
  "g9-ch2-ex8-q2-iii": [
    "Positive powers of 10 move the decimal right; negative powers move it left.",
    "10-இன் நேர்மறை அடுக்கு தசமப் புள்ளியை வலப்புறமும் எதிர்மறை அடுக்கு இடப்புறமும் நகர்த்தும்."
  ],
  "g9-ch2-ex8-q2-iv": [
    "Positive powers of 10 move the decimal right; negative powers move it left.",
    "10-இன் நேர்மறை அடுக்கு தசமப் புள்ளியை வலப்புறமும் எதிர்மறை அடுக்கு இடப்புறமும் நகர்த்தும்."
  ],
  "g9-ch2-ex8-q3-i": [
    "Express both numbers in scientific notation.",
    "இரு எண்களையும் அறிவியல் குறியீட்டில் எழுதுக."
  ],
  "g9-ch2-ex8-q3-ii": [
    "Convert each base to powers of ten.",
    "ஒவ்வொரு எண்ணையும் 10-இன் அடுக்குடன் எழுதுக."
  ],
  "g9-ch2-ex8-q3-iii": [
    "Express all four bases in scientific notation.",
    "நான்கு எண்களையும் அறிவியல் குறியீட்டில் மாற்றுக."
  ],
  "g9-ch2-ex8-q4-i": [
    "Find the first nonzero digit and move the decimal point there.",
    "முதல் பூச்சியமல்லாத இலக்கத்தைக் கண்டறிந்து தசமப் புள்ளியை அங்கு நகர்த்துக."
  ],
  "g9-ch2-ex8-q4-ii": [
    "Find the first nonzero digit and move the decimal point there.",
    "முதல் பூச்சியமல்லாத இலக்கத்தைக் கண்டறிந்து தசமப் புள்ளியை அங்கு நகர்த்துக."
  ],
  "g9-ch2-ex8-q4-iii": [
    "Find the first nonzero digit and move the decimal point there.",
    "முதல் பூச்சியமல்லாத இலக்கத்தைக் கண்டறிந்து தசமப் புள்ளியை அங்கு நகர்த்துக."
  ],
  "g9-ch2-ex8-q5-i": [
    "Match the powers of 10 first (rewrite 2.75 × 10⁷ as 0.275 × 10⁸, or 1.23 × 10⁸ as 12.3 × 10⁷) before adding the decimal parts.",
    "முதலில் இரு உறுப்புகளையும் ஒரே பத்தின் அடுக்கிற்கு மாற்றி (2.75 × 10⁷ = 0.275 × 10⁸ என) தசம எண்களைக் கூட்டுக."
  ],
  "g9-ch2-ex8-q5-ii": [
    "Convert both terms to the same power of 10 (such as 159.8 × 10¹⁵ and 4.58 × 10¹⁵) before subtracting, then adjust back to scientific notation.",
    "கழிப்பதற்கு முன் இரு உறுப்புகளையும் ஒரே பத்தின் அடுக்கிற்கு (159.8 × 10¹⁵ மற்றும் 4.58 × 10¹⁵) மாற்றிப் பிறகு அறிவியல் குறியீட்டில் எழுதுக."
  ],
  "g9-ch2-ex8-q5-iii": [
    "Multiply the decimal factors 1.02 and 1.20 separately, and add the exponents of 10 (10 + (−3)) using the product rule for powers.",
    "1.02 மற்றும் 1.20 ஆகிய தசம எண்களைத் தனியாகப் பெருக்கி, பத்தின் அடுக்குகளை (10 + (−3)) கூட்டுக."
  ],
  "g9-ch2-ex8-q5-iv": [
    "Divide 8.41 by 4.3 separately and subtract the exponents of 10 (4 − 5), then express the result in standard scientific notation.",
    "8.41-ஐ 4.3-ஆல் தனியாக வகுத்து பத்தின் அடுக்குகளைக் (4 − 5) கழித்துப் பிறகு திட்ட அறிவியல் குறியீட்டில் எழுதுக."
  ],
  "g9-ch2-ex9-q1": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q2": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q3": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q4": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q5": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q6": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q7": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q8": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q9": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q10": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q11": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q12": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q13": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q14": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q15": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q16": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q17": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q18": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q19": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch2-ex9-q20": [
    "Read the mathematical property, not just the form of the expression.",
    "கோவையின் வடிவம் மட்டுமின்றி அதன் கணிதப் பண்பையும் கவனிக்கவும்."
  ],
  "g9-ch1-ex1.1-q1-i": [
    "A prime number is an integer greater than 1 with exactly two positive divisors.",
    "பகா எண் என்பது 1 ஐ விடப் பெரியதும், 1 மற்றும் தன்னால் மட்டுமே வகுபடுவதுமான முழு எண்."
  ],
  "g9-ch1-ex1.1-q1-ii": [
    "The description gives no fixed wealth threshold for the word 'rich'.",
    "'செல்வந்தர்' என்பதற்கான குறிப்பிட்ட சொத்து மதிப்பு வரம்பு தரப்படவில்லை."
  ],
  "g9-ch1-ex1.1-q1-iii": [
    "The description uses a geographical criterion: a river is included when it is in India.",
    "இது புவியியல் நிபந்தனையைக் கொண்டுள்ளது: இந்தியாவில் உள்ள ஆறு உறுப்பாகும்."
  ],
  "g9-ch1-ex1.1-q1-iv": [
    "The word 'good' has no stated objective performance standard.",
    "'நன்றாக விளையாடும்' என்பதற்கான அளவிடத்தக்க தகுதி தரப்படவில்லை."
  ],
  "g9-ch1-ex1.1-q2-i": [
    "Read the word INDIA and identify its letters.",
    "INDIA என்ற சொல்லின் எழுத்துகளை அடையாளம் காண்க."
  ],
  "g9-ch1-ex1.1-q2-ii": [
    "Read the word PARALLELOGRAM and identify its letters.",
    "PARALLELOGRAM என்ற சொல்லின் எழுத்துகளை அடையாளம் காண்க."
  ],
  "g9-ch1-ex1.1-q2-iii": [
    "Read the word MISSISSIPPI and identify its letters.",
    "MISSISSIPPI என்ற சொல்லின் எழுத்துகளை அடையாளம் காண்க."
  ],
  "g9-ch1-ex1.1-q2-iv": [
    "Read the word CZECHOSLOVAKIA and identify its letters.",
    "CZECHOSLOVAKIA என்ற சொல்லின் எழுத்துகளை அடையாளம் காண்க."
  ],
  "g9-ch1-ex1.1-q3-a-i": [
    "List the elements of C: {12, 14, 18, 20}.",
    "C கணத்தின் உறுப்புகள் {12, 14, 18, 20}."
  ],
  "g9-ch1-ex1.1-q3-a-ii": [
    "List the elements of A: {0, 3, 5, 8}.",
    "A கணத்தின் உறுப்புகள் {0, 3, 5, 8}."
  ],
  "g9-ch1-ex1.1-q3-a-iii": [
    "List the elements of C: {12, 14, 18, 20}.",
    "C கணத்தின் உறுப்புகள் {12, 14, 18, 20}."
  ],
  "g9-ch1-ex1.1-q3-a-iv": [
    "List the elements of B: {2, 4, 6, 10}.",
    "B கணத்தின் உறுப்புகள் {2, 4, 6, 10}."
  ],
  "g9-ch1-ex1.1-q3-a-v": [
    "List the elements of B: {2, 4, 6, 10}.",
    "B கணத்தின் உறுப்புகள் {2, 4, 6, 10}."
  ],
  "g9-ch1-ex1.1-q3-a-vi": [
    "List the elements of B: {2, 4, 6, 10}.",
    "B கணத்தின் உறுப்புகள் {2, 4, 6, 10}."
  ],
  "g9-ch1-ex1.1-q3-b-i": [
    "Inspect the given set A = {0, 3, 5, 8}.",
    "கொடுக்கப்பட்ட A கணத்தின் உறுப்புகள் {0, 3, 5, 8}."
  ],
  "g9-ch1-ex1.1-q3-b-ii": [
    "Inspect the given set C = {12, 14, 18, 20}.",
    "கொடுக்கப்பட்ட C கணத்தின் உறுப்புகள் {12, 14, 18, 20}."
  ],
  "g9-ch1-ex1.1-q3-b-iii": [
    "Inspect the given set B = {2, 4, 6, 10}.",
    "கொடுக்கப்பட்ட B கணத்தின் உறுப்புகள் {2, 4, 6, 10}."
  ],
  "g9-ch1-ex1.1-q3-b-iv": [
    "Inspect the given set B = {2, 4, 6, 10}.",
    "கொடுக்கப்பட்ட B கணத்தின் உறுப்புகள் {2, 4, 6, 10}."
  ],
  "g9-ch1-ex1.1-q4-i": [
    "Even natural numbers are the positive whole numbers divisible by 2.",
    "இரட்டைப்படை இயல் எண்கள் 2-ஆல் வகுபடும் நேர்ம எண்களாகும்."
  ],
  "g9-ch1-ex1.1-q4-ii": [
    "Here n is a natural number not greater than 5, so n = 1, 2, 3, 4, 5.",
    "n என்பது 5-க்கு மிகாத இயல் எண் என்பதால் n = 1, 2, 3, 4, 5."
  ],
  "g9-ch1-ex1.1-q4-iii": [
    "Perfect cubes near the interval are 3³ = 27, 4³ = 64, 5³ = 125 and 6³ = 216.",
    "இந்த எல்லைக்கு அருகிலுள்ள முழுக் கன எண்கள் 3³ = 27, 4³ = 64, 5³ = 125, 6³ = 216."
  ],
  "g9-ch1-ex1.1-q4-iv": [
    "The symbol ℤ means integers, including negative numbers and zero.",
    "ℤ என்பது முழு எண்களின் கணத்தைக் குறிக்கும்."
  ],
  "g9-ch1-ex1.1-q5-i": [
    "Identify the common condition: the person is an Indian cricket player.",
    "இந்திய மட்டைப் பந்து வீரர்களை மட்டும் எடுத்துக்கொள்க."
  ],
  "g9-ch1-ex1.1-q5-ii": [
    "Observe the pattern: numerators are 1, 2, 3 and denominators are one greater.",
    "தொகுதிகள் 1, 2, 3, ...; பகுதிகள் அவற்றைவிட ஒன்று பெரியவை."
  ],
  "g9-ch1-ex1.1-q5-iii": [
    "The members are the named Tamil months of a year.",
    "உறுப்புகள் ஓர் ஆண்டின் தமிழ் மாதங்களாகும்."
  ],
  "g9-ch1-ex1.1-q5-iv": [
    "Whole numbers are 0, 1, 2 and so on; odd whole numbers below 9 are 1, 3, 5, 7.",
    "9-க்குக் குறைவான ஒற்றை முழு எண்கள் 1, 3, 5, 7 ஆகும்."
  ],
  "g9-ch1-ex1.1-q6-i": [
    "Read the three members: January, June, and July.",
    "சனவரி, சூன், சூலை ஆகியவற்றைக் கவனிக்கவும்."
  ],
  "g9-ch1-ex1.1-q6-ii": [
    "Check that every listed number is prime and larger than 5.",
    "கொடுக்கப்பட்ட எண்கள் அனைத்தும் பகா எண்கள்."
  ],
  "g9-ch1-ex1.1-q6-iii": [
    "The symbol ℕ represents natural numbers.",
    "ℕ என்பது இயல் எண்களின் கணத்தைக் குறிக்கும்."
  ],
  "g9-ch1-ex1.1-q6-iv": [
    "The rule describes letters of the English alphabet.",
    "இங்கு ஆங்கில எழுத்துகளைக் குறிக்கிறது."
  ],
  "g9-ch3-ex3.1-q10": [
    "Total cost equals price per chocolate multiplied by the number purchased.",
    "ஓர் இனிப்பின் விலையை வாங்கிய இனிப்புகளின் எண்ணிக்கையால் பெருக்கினால் மொத்தத் தொகை கிடைக்கும்."
  ],
  "g9-ch3-ex3.1-q11": [
    "The area of a rectangle is the product of its length and breadth.",
    "செவ்வகத்தின் நீளத்தையும் அகலத்தையும் பெருக்கினால் அதன் பரப்பளவு கிடைக்கும்."
  ],
  "g9-ch3-ex3.1-q12": [
    "A polynomial of degree 1 has a nonzero x coefficient, and one of degree 2 has a nonzero x² coefficient.",
    "முதற்படிக் கோவையில் x இன் கெழுவும், இரண்டாம்படிக் கோவையில் x² இன் கெழுவும் பூச்சியமல்ல."
  ],
  "g9-ch3-ex3.2-q4": [
    "For each linear equation ax + b = 0 (a ≠ 0), move the constant term to the right side and divide by the coefficient a.",
    "ஒவ்வொரு ஒருபடிச் சமன்பாட்டிலும் ax + b = 0 (a ≠ 0) மாறிலியை வலப்புறம் நகர்த்தி x-இன் கெழு a-ஆல் வகுத்து மூலத்தைக் காண்க."
  ],
  "g9-ch5-ex5.2-q2": [
    "The direct path between the end points is shortest. A route through the middle point has exactly the same length when that point lies on the segment.",
    "இரு முனைப்புள்ளிகளுக்கு இடையேயான நேர்வழி மிகக் குறுகியது. இடைப்பட்ட புள்ளி அந்தக் கோட்டுத்துண்டில் இருந்தால்தான் அதன் வழியாகச் செல்லும் பாதையும் அதே நீளத்தைக் கொண்டிருக்கும்."
  ],
  "g9-ch5-ex5.2-q3": [
    "Side lengths are nonnegative, so equality can be checked by comparing their squares. Also verify that the three points do form a triangle.",
    "பக்க நீளங்கள் குறையற்றவை. அவற்றின் வர்க்கங்களை ஒப்பிட்டு நீளங்கள் சமமா என அறியலாம். மூன்று புள்ளிகளும் ஒரு முக்கோணத்தை அமைப்பதையும் சரிபார்க்க வேண்டும்."
  ],
  "g9-ch5-ex5.2-q5": [
    "Use the Class 9 distance formula. In a parallelogram ABCD, both pairs of opposite sides are equal: AB = CD and BC = DA.",
    "தொலைவு வாய்ப்பாட்டைப் பயன்படுத்துவோம். ஒரு நாற்கரம் ABCD இணைகரமாக இருக்க, அதன் எதிர்ப்பக்கங்கள் சமமாக இருக்க வேண்டும்: AB = CD மற்றும் BC = DA."
  ],
  "g9-ch5-ex5.2-q6": [
    "Use the given order of the vertices when comparing side lengths. Once all sides are equal, the diagonals help determine whether this rhombus is also a square.",
    "பக்க நீளங்களை ஒப்பிடும்போது கொடுக்கப்பட்ட உச்சிகளின் வரிசையைப் பின்பற்றுக. எல்லாப் பக்கங்களும் சமம் எனக் கண்டபின், மூலைவிட்டங்களைக் கொண்டு சாய்சதுரம் சதுரமாகவும் உள்ளதா என அறியலாம்."
  ],
  "g9-ch5-ex5.2-q7": [
    "Both distances are nonnegative, so comparing their squares introduces no new distance solutions. When solving the squared coordinate difference, check both signs.",
    "இரு தொலைவுகளும் குறையற்றவை. அவற்றின் வர்க்கங்களை ஒப்பிடுவதால் புதிய தொலைவுத் தீர்வுகள் உருவாகாது. ஆயங்களின் வேறுபாட்டிற்கு வர்க்கமூலம் எடுக்கும்போது இரு குறிகளையும் கருதுக."
  ],
  "g9-ch5-ex5.2-q8": [
    "Both coordinates of A are the same unknown. Reuse that unknown in the horizontal and vertical differences when applying the distance formula.",
    "A இன் இரண்டு ஆயங்களும் ஒரே தெரியாத மதிப்பு. தொலைவுச் சூத்திரத்தில் கிடைமட்ட, செங்குத்து வேறுபாடுகளுக்கு அதே மதிப்பைப் பயன்படுத்துக."
  ],
  "g9-ch5-ex5.2-q9": [
    "Equating squared distances removes the radicals. The squares of x and y occur on both sides and cancel, leaving a linear relation.",
    "தொலைவுகளின் வர்க்கங்களைச் சமப்படுத்தினால் வர்க்கமூலக் குறிகள் நீங்கும். இருபுறமும் உள்ள x, y ஆகியவற்றின் வர்க்கங்கள் நீங்கி ஒரு நேரியல் தொடர்பு கிடைக்கும்."
  ],
  "g9-ch5-ex5.2-q11": [
    "Every point on a circle is one radius from the centre. Checking the three distances shows whether one circle with this centre passes through all three points.",
    "வட்டத்தின் மேல் உள்ள ஒவ்வொரு புள்ளியும் மையத்திலிருந்து ஓர் ஆரத் தொலைவில் இருக்கும். மூன்று தொலைவுகளையும் ஒப்பிட்டால் இந்த மையமுள்ள ஒரே வட்டம் மூன்று புள்ளிகள் வழியாகச் செல்கிறதா என்று அறியலாம்."
  ],
  "g9-ch7-ex7.1-q1": [
    "For both triangles use the semiperimeter s=(a+b+c)/2 and Heron’s formula.",
    "இரண்டு முக்கோணங்களுக்கும் அரைச் சுற்றளவு s=(a+b+c)/2 ஐக் கணக்கிட்டு, ஹெரான் சூத்திரத்தைப் பயன்படுத்துக."
  ],
  "g9-ch7-ex7.1-q2": [
    "Find the semiperimeter.",
    "மூன்று பக்கங்களின் கூடுதலில் பாதியைக் கண்டு அரைச் சுற்றளவைப் பெறுக."
  ],
  "g9-ch7-ex7.1-q3": [
    "Set the three sides to 5k, 12k and 13k.",
    "பக்கங்களின் நீளங்களை 5k, 12k, 13k எனக் கொள்க."
  ],
  "g9-ch7-ex7.1-q4": [
    "All three sides are equal; divide the perimeter by three.",
    "மூன்று பக்கங்களும் சமம். சுற்றளவை மூன்றால் வகுத்து ஒரு பக்கத்தின் நீளத்தைக் காண்க."
  ],
  "g9-ch7-ex7.1-q5": [
    "The remaining base is perimeter minus the two equal sides.",
    "சுற்றளவிலிருந்து சமமான இரு பக்கங்களின் நீளங்களைக் கழித்து அடிப்பக்கத்தைக் காண்க."
  ],
  "g9-ch7-ex7.1-q6": [
    "Read the textbook diagram: BC=42 cm, CA=34 cm, BD=16 cm, AD=12 cm, with ∠BDA=90°.",
    "படத்தில் BC=42 செமீ, CA=34 செமீ, BD=16 செமீ, AD=12 செமீ மற்றும் ∠BDA=90°."
  ],
  "g9-ch7-ex7.1-q7": [
    "Diagonal BD forms triangles ABD and BCD; calculate each separately.",
    "BD என்ற மூலைவிட்டம் நாற்கரத்தை ABD, BCD என்ற இரு முக்கோணங்களாகப் பிரிக்கிறது. அவற்றின் பரப்புகளைத் தனித்தனியாகக் காண்க."
  ],
  "g9-ch7-ex7.1-q8": [
    "The two perpendicular sides 15 and 20 m form a right triangle and a diagonal of the quadrilateral.",
    "15 மீ, 20 மீ பக்கங்கள் ஒன்றுக்கொன்று செங்குத்தானவை. நாற்கரத்தின் ஒரு மூலைவிட்டம் இவை அமைக்கும் செங்கோண முக்கோணத்தின் கர்ணமாகும்."
  ],
  "g9-ch7-ex7.1-q9": [
    "Each of the four equal sides is 160/4 m.",
    "நான்கு பக்கங்களும் சமம். ஒவ்வொரு பக்கத்தின் நீளமும் 160 ஐ நான்கால் வகுத்தால் கிடைக்கும்."
  ],
  "g9-ch7-ex7.1-q10": [
    "A diagonal divides the parallelogram into two congruent triangles with sides 34,20,42.",
    "மூலைவிட்டம் இணைகரத்தை இரு சர்வசம முக்கோணங்களாகப் பிரிக்கிறது. ஒவ்வொன்றின் பக்கங்களும் 34, 20, 42 மீ."
  ],
  "g9-ch7-ex7.2-q1": [
    "Use l=20,b=15,h=8 centimetres and the total surface area formula.",
    "நீளம் 20 செமீ, அகலம் 15 செமீ, உயரம் 8 செமீ. கனசெவ்வகத்தின் மொத்தப்பரப்புக்கான சூத்திரத்தை எழுதுக."
  ],
  "g9-ch7-ex7.2-q2": [
    "Convert all the dimensions to metres.",
    "எல்லா அளவுகளையும் மீட்டரில் எழுதுக. 400 செமீ என்பது 4 மீ."
  ],
  "g9-ch7-ex7.2-q3": [
    "The hall has length 10 m, breadth 9 m, height 8 m.",
    "கூடத்தின் நீளம் 10 மீ, அகலம் 9 மீ, உயரம் 8 மீ."
  ],
  "g9-ch7-ex7.2-q4": [
    "For a cube of side a, calculate all six faces and four lateral faces.",
    "பக்க நீளம் a உள்ள கனசதுரத்தில் மொத்தப்பரப்புக்கு ஆறு முகங்களையும் பக்கப்பரப்புக்கு நான்கு முகங்களையும் எடுத்துக்கொள்க."
  ],
  "g9-ch7-ex7.2-q5": [
    "The total area is six congruent square faces.",
    "மொத்தப்பரப்பு ஆறு சர்வசமச் சதுர முகங்களின் பரப்புகளின் கூடுதல்."
  ],
  "g9-ch7-ex7.2-q6": [
    "Outer surface of a cube includes six square faces.",
    "கனசதுரத்தின் வெளிப்பரப்பில் ஆறு சதுர முகங்களும் அடங்கும்."
  ],
  "g9-ch7-ex7.2-q7": [
    "Joining three 4 cm cubes end to end makes dimensions 12×4×4 cm.",
    "4 செமீ பக்கமுள்ள மூன்று கனசதுரங்களை வரிசையாக இணைத்தால் நீளம் 12 செமீ, அகலம் 4 செமீ, உயரம் 4 செமீ."
  ],
  "g9-ch7-ex7.3-q1": [
    "Use volume of a cuboid as length × breadth × height.",
    "கனசெவ்வகத்தின் கன அளவு அதன் நீளம், அகலம், உயரம் ஆகிய மூன்றின் பெருக்கற்பலன்."
  ],
  "g9-ch7-ex7.3-q2": [
    "Find the volume of one matchbox.",
    "ஒரு தீப்பெட்டியின் கன அளவைக் காண்க."
  ],
  "g9-ch7-ex7.3-q3": [
    "Represent the dimensions as 5x, 4x and 3x centimetres.",
    "நீளம், அகலம், உயரம் ஆகியவற்றை முறையே 5x, 4x, 3x செமீ எனக் கொள்க."
  ],
  "g9-ch7-ex7.3-q4": [
    "Find the pond's capacity as a rectangular prism in cubic metres.",
    "குளத்தைக் கனசெவ்வகமாகக் கொண்டு அதன் கன அளவைக் கன மீட்டரில் காண்க."
  ],
  "g9-ch7-ex7.3-q5": [
    "Convert the wall dimensions to centimetres so the units match the brick dimensions.",
    "செங்கல்லின் அளவுகளுடன் பொருந்துமாறு சுவரின் எல்லா அளவுகளையும் சென்டிமீட்டருக்கு மாற்றுக."
  ],
  "g9-ch7-ex7.3-q6": [
    "Start with the cuboid-volume formula.",
    "கனசெவ்வகத்தின் கன அளவுக்கான சூத்திரத்தை எழுதுக."
  ],
  "g9-ch7-ex7.3-q7": [
    "The volume of a cube is the cube of its side length.",
    "கனசதுரத்தின் கன அளவு அதன் பக்க நீளத்தின் மும்மடி."
  ],
  "g9-ch7-ex7.3-q8": [
    "Convert litres into cubic metres.",
    "லிட்டரில் உள்ள கொள்ளளவைக் கன மீட்டருக்கு மாற்றுக."
  ],
  "g9-ch7-ex7.3-q9": [
    "Melting and recasting preserve volume, assuming no loss of metal.",
    "உலோக இழப்பு இல்லாமல் உருக்கி மறுவார்ப்பு செய்வதால் கன அளவு மாறாது."
  ],
  "g9-ch7-ex7.4-q1": [
    "Add the lengths of the three sides.",
    "மூன்று பக்கங்களின் நீளங்களைக் கூட்டுக."
  ],
  "g9-ch7-ex7.4-q2": [
    "Check whether the triangle is right-angled.",
    "பிதாகரஸ் தேற்றத்தின் மறுதலையைப் பயன்படுத்தி இது செங்கோண முக்கோணமா எனச் சரிபார்க்கவும்."
  ],
  "g9-ch7-ex7.4-q3": [
    "Divide the perimeter by three to find the side.",
    "சுற்றளவை மூன்றால் வகுத்து ஒரு பக்கத்தின் நீளத்தைக் காண்க."
  ],
  "g9-ch7-ex7.4-q4": [
    "A cube has four lateral square faces.",
    "கனசதுரத்திற்கு நான்கு சதுரப் பக்கவாட்டு முகங்கள் உள்ளன."
  ],
  "g9-ch7-ex7.4-q5": [
    "Divide the lateral area by four to get one face area.",
    "பக்கப்பரப்பை நான்கால் வகுத்து ஒரு முகத்தின் பரப்பைப் பெறுக."
  ],
  "g9-ch7-ex7.4-q6": [
    "Use total surface area of a cuboid.",
    "கனசெவ்வகத்தின் மொத்தப்பரப்புக்கான சூத்திரத்தை எழுதுக."
  ],
  "g9-ch7-ex7.4-q7": [
    "Cube surface area is proportional to the square of side length.",
    "கனசதுரத்தின் புறப்பரப்பு அதன் பக்க நீளத்தின் வர்க்கத்திற்கு நேர்விகிதத்தில் உள்ளது."
  ],
  "g9-ch7-ex7.4-q8": [
    "Volume equals base area times height.",
    "கன அளவு என்பது அடிப்பரப்பையும் உயரத்தையும் பெருக்கினால் கிடைப்பது."
  ],
  "g9-ch7-ex7.4-q9": [
    "Calculate cuboidal volume in cubic metres.",
    "கனசெவ்வக வடிவத் தொட்டியின் கன அளவைக் கன மீட்டரில் கணக்கிடுக."
  ],
  "g9-ch7-ex7.4-q10": [
    "Convert brick dimensions to metres.",
    "செங்கல்லின் அளவுகளை மீட்டருக்கு மாற்றுக."
  ],
  "g9-ch8-ex8.1-q1": [
    "Add the seven daily temperatures.",
    "ஏழு நாள்களின் வெப்பநிலைகளையும் கூட்டுக."
  ],
  "g9-ch8-ex8.1-q2": [
    "Use mean × count to obtain total weight.",
    "சராசரி எடையை நபர்களின் எண்ணிக்கையால் பெருக்கி மொத்த எடையைக் காண்க."
  ],
  "g9-ch8-ex8.1-q3": [
    "Add the frequencies of students.",
    "ஒவ்வொரு மதிப்பெண்ணையும் பெற்ற மாணவர்களின் எண்ணிக்கைகளைக் கூட்டுக."
  ],
  "g9-ch8-ex8.1-q4": [
    "Read the six measurements in cubic millimetres.",
    "கன மில்லிமீட்டரில் கொடுக்கப்பட்ட ஆறு அளவுகளையும் படிக்கவும்."
  ],
  "g9-ch8-ex8.1-q5": [
    "The total number of students is the sum of the frequencies.",
    "நிகழ்வெண்களின் கூடுதலே மொத்த மாணவர் எண்ணிக்கை."
  ],
  "g9-ch8-ex8.1-q6": [
    "Find the midpoints of the six weight classes.",
    "ஆறு பிரிவுகளின் நடுமதிப்புகளைக் காண்க."
  ],
  "g9-ch8-ex8.1-q7": [
    "Find the class midpoints and frequencies.",
    "ஒவ்வொரு பிரிவின் நடுமதிப்பையும் அதற்குரிய நிகழ்வெண்ணையும் எழுதுக."
  ],
  "g9-ch8-ex8.1-q8": [
    "Choose 27 years as the assumed mean. Measure each midpoint’s deviation from 27 in signed steps of five years.",
    "27 ஆண்டுகளை ஊகச் சராசரியாகக் கொள்க. ஒவ்வொரு நடுமதிப்பிலிருந்தும் 27 ஐக் கழித்து ஐந்தால் வகுத்து, குறியுடன் படி விலக்கத்தை எழுதுக."
  ],
  "g9-ch8-ex8.2-q1": [
    "Arrange all nine values in ascending order.",
    "ஒன்பது மதிப்புகளையும் ஏறு வரிசையில் எழுதுக."
  ],
  "g9-ch8-ex8.2-q2": [
    "Put the ten measurements in ascending order.",
    "பத்து மதிப்புகளையும் ஏறு வரிசையில் எழுதுக."
  ],
  "g9-ch8-ex8.2-q3": [
    "The data are already ascending and there are ten observations.",
    "பத்து மதிப்புகளும் ஏற்கெனவே ஏறு வரிசையில் உள்ளன."
  ],
  "g9-ch8-ex8.2-q4": [
    "Sort the times, keeping repeated values.",
    "மீண்டும் வரும் மதிப்புகளையும் சேர்த்து நேரங்களை ஏறு வரிசையில் எழுதுக."
  ],
  "g9-ch8-ex8.2-q5": [
    "Add frequencies to find the number of students.",
    "நிகழ்வெண்களைக் கூட்டி மொத்த மாணவர் எண்ணிக்கையைக் காண்க."
  ],
  "g9-ch8-ex8.2-q6": [
    "Twice the median 6 gives the mean.",
    "இடைநிலை அளவான 6 ஐ இரட்டிப்பாக்கினால் சராசரி கிடைக்கும்."
  ],
  "g9-ch8-ex8.3-q1": [
    "Group the repeated salaries.",
    "ஒரே மாத வருமானம் பெறும் தொழிலாளர்களைத் தொகுக்கவும்."
  ],
  "g9-ch8-ex8.3-q2": [
    "Count occurrences of each measurement.",
    "ஒவ்வொரு மதிப்பும் எத்தனை முறை வருகிறது என எண்ணுக."
  ],
  "g9-ch8-ex8.3-q3": [
    "A mean of 14 across seven numbers gives the total.",
    "ஏழு எண்களின் சராசரி 14 என்பதால் மொத்தத்தைக் காண்க."
  ],
  "g9-ch8-ex8.3-q4": [
    "Compare frequencies for each track-suit size.",
    "ஒவ்வொரு கால்சட்டை அளவுக்குரிய நிகழ்வெண்களையும் ஒப்பிடுக."
  ],
  "g9-ch8-ex8.3-q5": [
    "The modal class is 20–30 because it has the most students. The frequencies are f₁ for this class, f₀ for the previous class, and f₂ for the next class.",
    "அதிக மாணவர்கள் உள்ள 20–30 பிரிவே முகட்டுப் பிரிவு. இப்பிரிவின் நிகழ்வெண் f₁, முந்தைய பிரிவின் நிகழ்வெண் f₀, அடுத்த பிரிவின் நிகழ்வெண் f₂."
  ],
  "g9-ch8-ex8.3-q6": [
    "The modal class is 55–64 kg. Its frequency is f₁, the previous class has frequency f₀, and the next class has frequency f₂.",
    "பிரிவு நடுமதிப்புகள் 29.5, 39.5, 49.5, 59.5, 69.5, 79.5. ஒவ்வொன்றையும் அதற்குரிய நிகழ்வெண்ணால் பெருக்கிக் கூட்டுக. மொத்தத்தை 50 ஆல் வகுத்தால் சராசரி கிடைக்கும். அதிக நிகழ்வெண் உள்ள 55–64 தான் முகட்டுப் பிரிவு."
  ],
  "g9-ch8-ex8.4-q1": [
    "The midpoint is half the sum of the class lower and upper limits.",
    "ஒரு பிரிவின் கீழ் எல்லை மற்றும் மேல் எல்லையின் கூடுதலில் பாதியே அதன் மையப்புள்ளி."
  ],
  "g9-ch8-ex8.4-q2": [
    "Seven observations with mean 81 have total 7×81.",
    "சராசரி 81 உள்ள ஏழு மதிப்புகளின் மொத்தம் 7×81."
  ],
  "g9-ch8-ex8.4-q3": [
    "Frequency means the number of times an observation occurs.",
    "ஒரு மதிப்பு எத்தனை முறை வருகிறது என்பதை அதன் நிகழ்வெண் குறிக்கும்."
  ],
  "g9-ch8-ex8.4-q4": [
    "Consider the five values in option (2).",
    "இரண்டாவது விடையில் உள்ள ஐந்து மதிப்புகளை எடுத்துக்கொள்க."
  ],
  "g9-ch8-ex8.4-q5": [
    "Let the mean of the n values be x̄.",
    "n மதிப்புகளின் சராசரியை x̄ எனக் கொள்க."
  ],
  "g9-ch8-ex8.4-q6": [
    "Five numbers with mean 28 have total 5×28.",
    "ஐந்து எண்களின் கூடுதல் 5×28."
  ],
  "g9-ch8-ex8.4-q7": [
    "The mean of five equally spaced observations is the middle, x+4.",
    "சம இடைவெளியிலுள்ள ஐந்து மதிப்புகளின் சராசரி நடு மதிப்பான x+4."
  ],
  "g9-ch8-ex8.4-q8": [
    "Multiply the mean by the number of observations.",
    "சராசரியை மதிப்புகளின் எண்ணிக்கையால் பெருக்குக."
  ],
  "g9-ch8-ex8.4-q9": [
    "Use the sum-of-squares formula for 1² through 11².",
    "1² முதல் 11² வரையிலான வர்க்கங்களின் கூடுதலுக்கான சூத்திரத்தைப் பயன்படுத்துக."
  ],
  "g9-ch8-ex8.4-q10": [
    "Write the original mean as the sum divided by n.",
    "தொடக்கச் சராசரியை மதிப்புகளின் கூடுதலை n ஆல் வகுத்து எழுதுக."
  ],
  "g9-ch9-ex9.1-q1": [
    "For the textbook model, take the seven days of a week as equally likely.",
    "இந்தக் கணக்கில் வாரத்தின் ஏழு நாள்களும் சமவாய்ப்புள்ளவை எனக் கொள்க."
  ],
  "g9-ch9-ex9.1-q2": [
    "The natural numbers from 1 through 13 give 13 equally likely choices.",
    "1 முதல் 13 வரை 13 சமவாய்ப்புள்ள தேர்வுகள் உள்ளன."
  ],
  "g9-ch9-ex9.1-q3": [
    "A fair standard die has six equally likely outcomes.",
    "சீரான ஆறு முகப் பகடைக்கு ஆறு சமவாய்ப்புள்ள முடிவுகள் உள்ளன."
  ],
  "g9-ch9-ex9.1-q4": [
    "First find the number of green balls.",
    "முதலில் பச்சைப் பந்துகளின் எண்ணிக்கையைக் காண்க."
  ],
  "g9-ch9-ex9.1-q5": [
    "List the equally likely ordered outcomes when both coins are fair.",
    "இரண்டு சீரான நாணயங்களுக்கும் வரிசைப்படி கிடைக்கும் சமவாய்ப்பு முடிவுகளைப் பட்டியலிடுக."
  ],
  "g9-ch9-ex9.1-q6": [
    "Two distinguishable fair dice have six possibilities each.",
    "வேறுபடுத்தி அறியக்கூடிய இரண்டு சீரான பகடைகளில் ஒவ்வொன்றுக்கும் ஆறு முடிவுகள் உள்ளன."
  ],
  "g9-ch9-ex9.1-q7": [
    "Use the observed test results as a relative-frequency probability.",
    "சோதனையில் கண்ட ஒப்பீட்டு நிகழ்வெண்ணைப் பயன்படுத்தி நிகழ்தகவை மதிப்பிடுக."
  ],
  "g9-ch9-ex9.1-q8": [
    "There were 40 attempts, of which the goalkeeper stopped 32.",
    "40 முயற்சிகளில் இலக்குக் காப்பாளர் 32 முயற்சிகளைத் தடுத்தார்."
  ],
  "g9-ch9-ex9.2-q1": [
    "Count the laptops that are not defective.",
    "குறைபாடில்லாத மடிக்கணினிகளின் எண்ணிக்கையைக் காண்க."
  ],
  "g9-ch9-ex9.2-q2": [
    "Find how many surveyed youngsters do not have voter ID cards.",
    "அட்டை இல்லாத இளைஞர்களின் எண்ணிக்கையைக் காண்க."
  ],
  "g9-ch9-ex9.2-q3": [
    "Correct and incorrect guesses are complementary, so their probabilities add to one.",
    "சரியாக ஊகிப்பதும் சரியாக ஊகிக்காமல் இருப்பதும் நிரப்பு நிகழ்ச்சிகள். அவற்றின் நிகழ்தகவுகளின் கூடுதல் ஒன்று."
  ],
  "g9-ch9-ex9.2-q4": [
    "Winning and losing are complementary outcomes for this match.",
    "இந்த ஆட்டத்தில் வெற்றியும் தோல்வியும் நிரப்பு நிகழ்ச்சிகள்."
  ],
  "g9-ch9-ex9.2-q5": [
    "The three recorded categories are mutually exclusive: only part time, only full time and both.",
    "பகுதிநேரம் மட்டும், முழுநேரம் மட்டும், இரு வகையும் ஆகிய மூன்று பிரிவுகளும் ஒன்றையொன்று விலக்குபவை."
  ],
  "g9-ch9-ex9.3-q1": [
    "Compare the names of the experiment, a result and a numerical measure of uncertainty.",
    "முயற்சி, அதன் முடிவு, உறுதியின்மையை அளவிடும் எண் ஆகியவற்றின் பெயர்களை வேறுபடுத்துக."
  ],
  "g9-ch9-ex9.3-q2": [
    "Use an impossible event and a certain event to locate the ends of the probability scale.",
    "நிகழ முடியாத நிகழ்ச்சியையும் உறுதியாக நிகழும் நிகழ்ச்சியையும் கொண்டு நிகழ்தகவு அளவுகோலின் எல்லைகளைக் காண்க."
  ],
  "g9-ch9-ex9.3-q3": [
    "Imagine repeating the experiment and recording how often the event occurs. Match that method to its name.",
    "சோதனையைப் பலமுறை செய்து, நிகழ்ச்சி எத்தனை முறை நிகழ்கிறது எனப் பதிவு செய்வதாகக் கருதுக. இம்முறைக்குப் பொருந்தும் பெயரைத் தேர்ந்தெடுக்கவும்."
  ],
  "g9-ch9-ex9.3-q4": [
    "Write probability as a fraction of two counts. Check the possible sign of each count.",
    "நிகழ்தகவை இரு எண்ணிக்கைகளின் பின்னமாக எழுதுக. ஒவ்வோர் எண்ணிக்கைக்கும் என்ன குறி இருக்க முடியும் எனச் சரிபார்க்கவும்."
  ],
  "g9-ch9-ex9.3-q5": [
    "Group all the possible outcomes as one event. Ask whether each trial must land in this group.",
    "எல்லா முடிவுகளையும் ஒரே நிகழ்ச்சியாகக் கருதுக. ஒவ்வொரு முயற்சியின் முடிவும் இந்த நிகழ்ச்சிக்குள் இருக்குமா எனச் சிந்திக்கவும்."
  ],
  "g9-ch9-ex9.3-q6": [
    "Separate the sample space into A and the outcomes outside A. Write what their probabilities add up to.",
    "முடிவுக் கணத்தை A, A-இல் இல்லாத முடிவுகள் என இரண்டாகப் பிரிக்கவும். அவற்றின் நிகழ்தகவுகளின் கூடுதலை எழுதுக."
  ],
  "g9-ch9-ex9.3-q7": [
    "Place the four choices on a number line and check which one is outside the probability scale.",
    "நான்கு தெரிவுகளையும் எண்ணுக்கோட்டில் குறிக்கவும். நிகழ்தகவு அளவுகோலுக்கு வெளியே இருப்பதைக் கண்டறியவும்."
  ],
  "g9-ch9-ex9.3-q8": [
    "Think of one coin toss. Distinguish the act of tossing from the particular result you record.",
    "ஒருமுறை நாணயத்தைச் சுண்டுவதாக எண்ணுக. சுண்டும் செயலையும் பதிவுசெய்யும் குறிப்பிட்ட முடிவையும் வேறுபடுத்துக."
  ],
  "g9-ch9-ex9.3-q9": [
    "Roll a die in your mind and group the faces that show an even number. Find the term for that group.",
    "பகடையை உருட்டுவதாக எண்ணி, இரட்டை எண் காட்டும் முகங்களைத் தொகுக்கவும். அத்தொகுப்புக்கு உரிய பெயரைக் காண்க."
  ],
  "g9-ch9-ex9.3-q10": [
    "Compare the chance of each face appearing. Decide whether any face should be favoured.",
    "ஒவ்வொரு முகமும் கிடைக்கும் வாய்ப்பை ஒப்பிடுக. எந்த முகத்திற்காவது அதிக வாய்ப்பு இருக்க வேண்டுமா எனச் சிந்திக்கவும்."
  ],
  "g9-ch9-ex9.1-q9": [
    "The textbook spinner has eight equal sections numbered 1 to 8.",
    "படத்தில் 1 முதல் 8 வரை எண்களிட்ட எட்டு சமமான பகுதிகள் உள்ளன."
  ],
  "g9-ch9-ex9.1-q10": [
    "Use eight equally likely numbers shown on the spinner.",
    "சுழலட்டையில் உள்ள எட்டு எண்களும் சமவாய்ப்புள்ளவை."
  ],
  "g9-ch3-ex3.1-q1-i": [
    "A polynomial is a finite sum of terms with variables raised only to whole-number powers 0, 1, 2, and so on.",
    "1/x² என்பதை x⁻² என எழுதலாம் (x ≠ 0)."
  ],
  "g9-ch3-ex3.1-q1-ii": [
    "Multiply x squared by each term inside the bracket using the distributive law.",
    "x²(x − 1) என்பதை விரித்து எழுத x³ − x² கிடைக்கும்."
  ],
  "g9-ch3-ex3.1-q1-iii": [
    "Distribute 1/x across the two terms inside (x + 5); the original expression requires x to be nonzero.",
    "x ≠ 0 எனில் (1/x)(x + 5) = 1 + 5/x = 1 + 5x⁻¹."
  ],
  "g9-ch3-ex3.1-q1-iv": [
    "A negative exponent means a reciprocal; taking the reciprocal of x to the power −2 gives x squared, when x is nonzero.",
    "x ≠ 0 எனும்போது 1/x⁻² = x² மற்றும் 1/x⁻¹ = x ஆகும்."
  ],
  "g9-ch3-ex3.1-q1-v": [
    "The square roots of 5, 3, and 2 are real numbers, so they may be used as constant coefficients in a polynomial.",
    "√5, √3, √2 என்பன மாறிலி மெய்யெண் கெழுக்கள் ஆகும்; வர்க்கமூலம் மாறி x-இன் மீது இல்லை."
  ],
  "g9-ch3-ex3.1-q1-vi": [
    "A cube root can be written as a fractional exponent one-third.",
    "∛m என்பதை m¹⁄³ (m-இன் அடுக்கு 1/3) என எழுதலாம்."
  ],
  "g9-ch3-ex3.1-q2-i": [
    "Identify the terms containing x² and x. A coefficient is the number multiplying a variable term, including its sign.",
    "பல்லுறுப்புக் கோவை: 4 + (2/5)x² − 3x."
  ],
  "g9-ch3-ex3.1-q2-ii": [
    "Identify the terms containing x² and x. The constant 6 and the x³ term are separate.",
    "பல்லுறுப்புக் கோவை: 6 − 2x² + 3x³ − √7 x."
  ],
  "g9-ch3-ex3.1-q2-iii": [
    "Identify the terms containing x² and x. Pi is a real number, so it can be a coefficient.",
    "பல்லுறுப்புக் கோவை: πx² − x + 2."
  ],
  "g9-ch3-ex3.1-q2-iv": [
    "Identify the terms containing x² and x. The square roots are real numbers, so they can be coefficients.",
    "பல்லுறுப்புக் கோவை: √3 x² + √2 x + 0.5."
  ],
  "g9-ch3-ex3.1-q2-v": [
    "Identify the terms containing x² and x. When there is no number written before x², its coefficient is one.",
    "பல்லுறுப்புக் கோவை: x² − (7/2)x + 8."
  ],
  "g9-ch3-ex3.1-q3-i": [
    "The degree of a polynomial is the largest exponent of its variable with a nonzero coefficient.",
    "உறுப்புகள்: 1 (படி 0), −√2 y² (படி 2), y⁷ (படி 7)."
  ],
  "g9-ch3-ex3.1-q3-ii": [
    "Divide each term in the numerator by x squared; this calculation requires x to be nonzero.",
    "x ≠ 0 எனும்போது ஒவ்வொரு உறுப்பையும் x²-ஆல் வகுக்கவும்."
  ],
  "g9-ch3-ex3.1-q3-iii": [
    "Distribute x cubed across both terms inside the bracket.",
    "x³(x² + x) என்பதை விரித்தெழுத x⁵ + x⁴ கிடைக்கும்."
  ],
  "g9-ch3-ex3.1-q3-iv": [
    "A polynomial's degree comes from the greatest exponent after collecting any like terms.",
    "உறுப்புகள்: 3x⁴ (படி 4), 9x² (படி 2), 27x⁶ (படி 6)."
  ],
  "g9-ch3-ex3.1-q3-v": [
    "The radicals and denominators are numbers only; they are coefficients, not powers of the variable p.",
    "மாறி p-இன் உறுப்புகள்: p⁴ (அடுக்கு 4), p³ (அடுக்கு 3), p² (அடுக்கு 2)."
  ],
  "g9-ch3-ex3.1-q4-i": [
    "Standard form lists polynomial terms according to their powers, most commonly in descending order.",
    "உறுப்புகளின் அடுக்குகள்: x (1), −9 (0), √7 x³ (3), 6x² (2)."
  ],
  "g9-ch3-ex3.1-q4-ii": [
    "List the powers present in the original polynomial: four, three, two, and one.",
    "உறுப்புகளின் அடுக்குகள்: √2 x² (2), −(7/2)x⁴ (4), x (1), −5x³ (3)."
  ],
  "g9-ch3-ex3.1-q4-iii": [
    "The original polynomial already lists powers three, two, one, and zero in descending order.",
    "உறுப்புகளின் அடுக்குகள்: 7x³ (3), −(6/5)x² (2), 4x (1), −1 (0)."
  ],
  "g9-ch3-ex3.1-q4-iv": [
    "Identify all powers of y: four, three, two, one, and zero for the constant.",
    "உறுப்புகளின் அடுக்குகள்: y² (2), √5 y³ (3), −11 (0), −(7/3)y (1), 9y⁴ (4)."
  ],
  "g9-ch3-ex3.1-q5-i": [
    "Write p(x) + q(x) and align like powers of x in descending order from x³ down to the constant term before adding coefficients.",
    "p(x) + q(x) என எழுதி x³ முதல் மாறிலி உறுப்பு வரை ஒத்த அடுக்குகளை இறங்கு வரிசையில் அடுக்கி கெழுக்களைக் கூட்டுக."
  ],
  "g9-ch3-ex3.1-q5-ii": [
    "Write h(x) + f(x) and pair terms with the same power of x before combining their coefficients; then check the highest nonzero power for the degree.",
    "h(x) + f(x) என எழுதி ஒரே அடுக்குள்ள x உறுப்புகளை இணைத்துக் கெழுக்களைக் கூட்டுக; பிறகு மிக உயர்ந்த பூச்சியமற்ற அடுக்கை படியாக எழுதுக."
  ],
  "g9-ch3-ex3.1-q5-iii": [
    "Arrange f(x) + g(x) in descending powers of x and combine the two constant terms; the highest surviving power gives the degree.",
    "f(x) + g(x)-ஐ x-இன் இறங்கு அடுக்கு வரிசையில் எழுதி இரு மாறிலி உறுப்புகளையும் சேர்க்கவும்; மிக உயர்ந்த அடுக்கே படியாகும்."
  ],
  "g9-ch3-ex3.1-q6-i": [
    "Distribute the minus sign across every term of q(x) = 6x − 9 before combining like powers of x.",
    "கழிக்கும்போது q(x) = 6x − 9-இன் ஒவ்வொரு உறுப்பின் குறியையும் மாற்றிப் பிறகு ஒத்த உறுப்புகளைச் சேர்க்கவும்."
  ],
  "g9-ch3-ex3.1-q6-ii": [
    "Change the sign of every term in g(y) = 7y + y³ when subtracting it from f(y), then group like powers of y.",
    "f(y)-இலிருந்து g(y) = 7y + y³-ஐக் கழிக்க g(y)-இன் அனைத்து உறுப்புகளின் குறிகளையும் மாற்றி ஒத்த y உறுப்புகளைத் தொகுக்கவும்."
  ],
  "g9-ch3-ex3.1-q6-iii": [
    "Flip the signs of all three terms in f(z) = 6z² + 10z − 7 before combining like powers of z.",
    "f(z) = 6z² + 10z − 7-இன் மூன்று உறுப்புகளின் குறிகளையும் மாற்றியபின் ஒத்த z உறுப்புகளை இணைத்துச் சுருக்குக."
  ],
  "g9-ch3-ex3.1-q7": [
    "Let P(x) be the required polynomial; to find what must be added, subtract the starting polynomial from the target polynomial.",
    "தேவையான கோவை = (3x³ − 2x² + 6x + 15) − (2x³ + 6x² − 5x + 8)."
  ],
  "g9-ch3-ex3.1-q8": [
    "If A − P(x) = B, then P(x) = A − B; subtract the target polynomial from the starting polynomial.",
    "தேவையான கோவை = (2x⁴ + 4x² − 3x + 7) − (3x³ − x² + 2x + 1)."
  ],
  "g9-ch3-ex3.1-q9-i": [
    "Distribute both x² and −9 across every term of 6x² + 7x − 2, then combine like powers of x.",
    "x² மற்றும் −9 ஆகிய இரண்டையும் 6x² + 7x − 2-இன் ஒவ்வொரு உறுப்புடனும் பெருக்கிப் பிறகு ஒத்த அடுக்குகளைச் சேர்க்கவும்."
  ],
  "g9-ch3-ex3.1-q9-ii": [
    "Multiply each term of (7x + 2) by each term of (15x − 9) using the distributive law, then combine the x terms.",
    "பங்கீட்டு விதியால் (7x + 2)-இன் ஒவ்வொரு உறுப்பையும் (15x − 9)-இன் ஒவ்வொரு உறுப்புடனும் பெருக்கி x உறுப்புகளைச் சேர்க்கவும்."
  ],
  "g9-ch3-ex3.1-q9-iii": [
    "Multiply each term of 6x² − 7x + 1 by 5x and then by −7, tracking signs carefully before collecting like powers.",
    "6x² − 7x + 1-இன் ஒவ்வொரு உறுப்பையும் முதலில் 5x-ஆலும் பிறகு −7-ஆலும் குறிகளைக் கவனித்துப் பெருக்கி ஒத்த உறுப்புகளைச் சேர்க்கவும்."
  ],
  "g9-ch1-ex1.2-q1-i": [
    "The cardinal number counts the distinct elements of a set.",
    "கணத்தில் உள்ள வெவ்வேறு உறுப்புகளின் எண்ணிக்கையே அதன் ஆதி எண்."
  ],
  "g9-ch1-ex1.2-q1-ii": [
    "Whole numbers start at zero; use x=3n+2 and the upper limit.",
    "முழு எண்கள் பூச்சியத்தில் தொடங்குகின்றன. x = 3n + 2 என்ற தொடர்பில் x < 15 என்ற நிபந்தனையைப் பயன்படுத்துக."
  ],
  "g9-ch1-ex1.2-q1-iii": [
    "The printed expression is four divided by the whole product 3n, not (4/3)n.",
    "பின்னத்தின் தொகுதி 4. அதன் பகுதி முழுவதும் 3n என்பதால் 4 ஐ 3n ஆல் வகுக்க வேண்டும்."
  ],
  "g9-ch1-ex1.2-q1-iv": [
    "The lower endpoint −5 is included, but the upper endpoint 5 is excluded.",
    "கீழ் எல்லையான −5 சேரும். மேல் எல்லையான 5 சேராது."
  ],
  "g9-ch1-ex1.2-q1-v": [
    "Check multiples of four between the stated years.",
    "கொடுக்கப்பட்ட ஆண்டுகளுக்கு இடையில் 4 ஆல் வகுபடும் ஆண்டுகளைப் பட்டியலிடுக."
  ],
  "g9-ch1-ex1.2-q2-i": [
    "A finite set contains only a limited number of distinct members.",
    "முடிவுறு கணத்தின் வெவ்வேறு உறுப்புகளை எண்ணி முடிக்கலாம்."
  ],
  "g9-ch1-ex1.2-q2-ii": [
    "Fix a point P in a plane, then draw straight lines through P in different directions.",
    "தளத்தில் P என்ற புள்ளியைக் குறித்துப் பல திசைகளில் அதன் வழியே நேர்க்கோடுகள் வரைக."
  ],
  "g9-ch1-ex1.2-q2-iii": [
    "The set A contains every integer strictly less than five.",
    "5 ஐ விடச் சிறிய அனைத்து முழுக்களும் A இன் உறுப்புகள்."
  ],
  "g9-ch1-ex1.2-q2-iv": [
    "Only natural numbers that satisfy the quadratic equation belong to B.",
    "இருபடிச் சமன்பாட்டை நிறைவு செய்யும் இயல் எண்களே B இன் உறுப்புகள்."
  ],
  "g9-ch1-ex1.2-q5-iii": [
    "In set-builder notation {x : …}, the curly braces { } enclose a set and the colon : means “such that”. List every positive integer that divides 24 with remainder 0 to write set E.",
    "கணம் அமைக்கும் முறையில் முக்காற்புள்ளிக்குப் பின் உறுப்புக்கான நிபந்தனை வருகிறது. 24 ஐ மீதியின்றி வகுக்கும் நேர்ம எண்களை E இல் பட்டியலிடுக."
  ],
  "g9-ch1-ex1.2-q6-i": [
    "The curly braces { } enclose the 5 shapes in the parent set S. Check which shapes in S have all 4 sides of equal length: both a square and a rhombus have 4 equal sides.",
    "S இல் உள்ள ஐந்து வடிவங்களில் சதுரத்திற்கும் சாய்சதுரத்திற்கும் நான்கு பக்கங்களும் சம நீளமுடையவை."
  ],
  "g9-ch1-ex1.2-q6-ii": [
    "The radius r of a circle is the constant distance from its centre to any point on its curved boundary.",
    "வட்டத்தின் மையத்திலிருந்து அதன் சுற்றளவிலுள்ள எந்தப் புள்ளிக்கும் உள்ள மாறாத தூரமே ஆரம்."
  ],
  "g9-ch1-ex1.2-q6-iii": [
    "In ∠A + ∠B + ∠C = 180°, the symbol ∠ means “angle” and ° means “degrees”. The 3 interior (inside) angles of any triangle always add up to 180°.",
    "∠ என்பது கோணத்தையும் ° என்பது பாகையையும் குறிக்கின்றன. முக்கோணத்தின் மூன்று உட்கோணங்களின் கூடுதல் 180°."
  ],
  "g9-ch1-ex1.2-q6-iv": [
    "A closed flat shape with 5 straight sides is a pentagon.",
    "ஐந்து நேர்ப்பக்கங்களால் மூடப்பட்ட தள வடிவம் ஐங்கோணம்."
  ],
  "g9-ch1-ex1.2-q3-i": [
    "List the distinct letters in each set.",
    "ஒவ்வொரு கணத்திலும் உள்ள வெவ்வேறு எழுத்துகளைப் பட்டியலிடுக."
  ],
  "g9-ch1-ex1.2-q3-ii": [
    "List the whole numbers strictly between 1 and 5.",
    "1 க்கும் 5 க்கும் இடைப்பட்ட முழு எண்களை மட்டும் எழுதுக."
  ],
  "g9-ch1-ex1.2-q3-iii": [
    "Write the distinct letters appearing in LIFE.",
    "LIFE என்ற சொல்லிலுள்ள வெவ்வேறு எழுத்துகளை எழுதுக."
  ],
  "g9-ch1-ex1.2-q3-iv": [
    "List the primes strictly between 3 and 23.",
    "3 க்கும் 23 க்கும் இடைப்பட்ட பகா எண்களை எழுதுக."
  ],
  "g9-ch1-ex1.2-q4-i": [
    "There is no natural number strictly between consecutive integers 1 and 2.",
    "அடுத்தடுத்த இயல் எண்களான 1 க்கும் 2 க்கும் இடையில் வேறோர் இயல் எண் இல்லை."
  ],
  "g9-ch1-ex1.2-q4-ii": [
    "Every even natural number is divisible by two by definition.",
    "ஒவ்வோர் இரட்டைப்படை இயல் எண்ணும் 2 ஆல் வகுபடும்."
  ],
  "g9-ch1-ex1.2-q4-iii": [
    "The curly brackets contain the number zero as one element.",
    "சுருள் அடைப்புக்குறிக்குள் பூச்சியம் என்ற எண் ஓர் உறுப்பாக உள்ளது."
  ],
  "g9-ch1-ex1.2-q4-iv": [
    "By definition, every triangle has exactly three sides.",
    "முக்கோணத்திற்கு மூன்று பக்கங்கள் உண்டு."
  ],
  "g9-ch1-ex1.2-q5-i": [
    "Find the letters appearing in both sets.",
    "இரு கணங்களிலும் உள்ள எழுத்துகளைக் கண்டறிக."
  ],
  "g9-ch1-ex1.2-q5-ii": [
    "The only even prime number is two.",
    "ஒரே இரட்டைப்படை பகா எண் 2."
  ],
  "g9-ch1-ex1.2-q7": [
    "In A = {a, {a, b}}, the outer curly braces { } enclose 2 elements: the single letter a and the entire inner set {a, b} treated as one object, so the cardinal number n(A) is 2.",
    "வெளி அடைப்புக்குறிகளுக்குள் a ஒன்று, உட்கணம் {a, b} முழுவதும் மற்றொன்று என இரண்டு உறுப்புகள் உள்ளன."
  ],
  "g9-ch1-ex1.2-q8-i": [
    "Set A = {a, b} contains 2 distinct elements inside its curly braces { }, so its cardinal number n(A) is 2 and it has 2² = 4 subsets.",
    "A இல் இரண்டு வெவ்வேறு உறுப்புகள் இருப்பதால் மொத்தம் நான்கு உட்கணங்கள் உள்ளன."
  ],
  "g9-ch1-ex1.2-q8-ii": [
    "Each of the 3 distinct elements in B = {1, 2, 3} has 2 choices (either include it or omit it), giving 2³ = 8 subsets in total.",
    "மூன்று உறுப்புகளில் ஒவ்வொன்றையும் சேர்க்கவோ விடவோ முடிவதால் எட்டு உட்கணங்கள் கிடைக்கும்."
  ],
  "g9-ch1-ex1.2-q8-iii": [
    "Set D = {p, q, r, s} has 4 distinct elements, so the number of elements in its power set P(D) is n[P(D)] = 2⁴ = 16 subsets.",
    "D இல் நான்கு வெவ்வேறு உறுப்புகள். எனவே அதன் அடுக்குக் கணத்தில் 16 உறுப்புகள்."
  ],
  "g9-ch1-ex1.2-q8-iv": [
    "The symbol ∅ denotes the empty (or null) set, so set E = ∅ contains 0 elements.",
    "∅ என்பது வெற்றுக்கணத்தின் குறியீடு. E இல் உறுப்புகள் இல்லை."
  ],
  "g9-ch1-ex1.2-q9-i": [
    "Count the distinct colour names inside the curly braces { } of W = {red, blue, yellow} to find its cardinal number n(W) = 3.",
    "W இல் மூன்று வெவ்வேறு நிறங்கள் உள்ளன. எனவே அதன் ஆதி எண் 3."
  ],
  "g9-ch1-ex1.2-q9-ii": [
    "In X = {x² : x ∈ N, x² ≤ 100}, ∈ means “belongs to”, N is the set of natural numbers {1, 2, 3, …}, and ≤ means “less than or equal to”. The natural numbers whose squares are at most 100 are 1 through 10.",
    "∈ என்பது உறுப்பு என்பதையும் N என்பது இயல் எண்களின் கணத்தையும் குறிக்கின்றன. வர்க்கம் 100 ஐ மிகாத இயல் எண்கள் 1 முதல் 10 வரை."
  ],
  "g9-ch1-ex1.2-q10-i": [
    "If a finite set A has n(A) elements, then its power set P(A) (the set of all subsets of A) contains n[P(A)] = 2^{n(A)} elements.",
    "A இன் அனைத்து உட்கணங்களும் P(A) இன் உறுப்புகள். அவற்றின் எண்ணிக்கை இரண்டின் அடுக்காகக் கிடைக்கும். n[P(A)] = 2^{n(A)}"
  ],
  "g9-ch1-ex1.2-q10-ii": [
    "When n(A) = 0, set A is the empty set ∅. Its only subset is ∅ itself, so its power set is P(A) = {∅}.",
    "A இல் உறுப்புகள் இல்லையெனில் அது வெற்றுக்கணம். அதன் ஒரே உட்கணம் ∅. எனவே P(A) = {∅}."
  ],
  "g9-ch1-ex1.2-q10-iii": [
    "Use the power-set cardinality formula n[P(A)] = 2^{n(A)} and set it equal to the given value 256.",
    "அடுக்குக் கணத்தின் ஆதி எண் விதியில் P(A) இன் உறுப்புகளின் எண்ணிக்கையை 256 என இடுக."
  ],
  "g9-ch3-ex3.2-q1-i": [
    "The same input replaces every occurrence of y, including the y under the square. Put the input in parentheses before you square it.",
    "வர்க்கத்தில் உள்ள y உட்பட எல்லா இடங்களிலும் ஒரே உள்ளீட்டு மதிப்பைப் பிரதியிடுக. அந்த மதிப்பை அடைப்புக்குறிக்குள் இட்டு வர்க்கப்படுத்துக."
  ],
  "g9-ch3-ex3.2-q1-ii": [
    "Substitute y = −1 inside parentheses into f(y) = 6y − 3y² + 3 so (−1)² stays positive before multiplying by −3.",
    "f(y) = 6y − 3y² + 3-இல் y = −1 என்பதை அடைப்புக்குறியுடன் பிரதியிடுக; (−1)² மிகையாகும் என்பதைக் கவனிக்கவும்."
  ],
  "g9-ch3-ex3.2-q1-iii": [
    "The same input replaces every occurrence of y, including the y under the square. Put the input in parentheses before you square it.",
    "வர்க்கத்தில் உள்ள y உட்பட எல்லா இடங்களிலும் ஒரே உள்ளீட்டு மதிப்பைப் பிரதியிடுக. அந்த மதிப்பை அடைப்புக்குறிக்குள் இட்டு வர்க்கப்படுத்துக."
  ],
  "g9-ch3-ex3.2-q2": [
    "Replace both occurrences of x with two times the square root of two.",
    "x = 2√2 எனப் பிரதியிட: p(2√2) = (2√2)² − 2√2(2√2) + 1."
  ],
  "g9-ch3-ex3.2-q3-i": [
    "Adding three cancels the constant −3 on the left. Adding the same amount to the right keeps the equality true.",
    "இடப்புறத்தில் உள்ள −3 ஐ நீக்க மூன்றைக் கூட்டுகிறோம். சமத்துவம் மாறாமல் இருக்க வலப்புறத்திலும் அதே எண்ணைக் கூட்ட வேண்டும்."
  ],
  "g9-ch3-ex3.2-q3-ii": [
    "Subtracting five cancels the constant +5. Applying the same operation on both sides keeps the solution set unchanged.",
    "ஐந்தைக் கழித்தால் +5 நீங்கும். இருபுறமும் ஒரே செயலைச் செய்வதால் சமன்பாட்டின் தீர்வு மாறாது."
  ],
  "g9-ch3-ex3.2-q3-iii": [
    "Adding three cancels the constant −3 on the left. Adding the same amount to the right keeps the equality true.",
    "இடப்புறத்தில் உள்ள −3 ஐ நீக்க மூன்றைக் கூட்டுகிறோம். சமத்துவம் மாறாமல் இருக்க வலப்புறத்திலும் அதே எண்ணைக் கூட்ட வேண்டும்."
  ],
  "g9-ch3-ex3.2-q3-iv": [
    "Dividing by eight reverses multiplication by eight. Because eight is nonzero, this gives exactly the same solutions.",
    "எட்டால் வகுப்பது எட்டால் பெருக்கும் செயலுக்கு எதிர்ச்செயல். எட்டு பூச்சியம் அல்ல என்பதால் இந்த வகுத்தலால் தீர்வுகள் மாறாது."
  ],
  "g9-ch3-ex3.2-q3-v": [
    "The assumption a ≠ 0 is what permits division by a. Otherwise every input would give zero.",
    "a ≠ 0 என்ற நிபந்தனை இருப்பதால் a ஆல் வகுக்கலாம். a = 0 எனில் எந்த உள்ளீட்டிற்கும் கோவையின் மதிப்பு பூச்சியமாகும்."
  ],
  "g9-ch3-ex3.2-q3-vi": [
    "A zero is an input that gives an output of zero. Set the expression equal to zero.",
    "பூச்சியம் காண h(x) = 0 என வைக்கவும்."
  ],
  "g9-ch3-ex3.2-q5-i": [
    "A fraction is a zero of this polynomial only if the whole expression becomes zero. Evaluate the product before subtracting one.",
    "கொடுக்கப்பட்ட பின்னத்தைப் பிரதியிடும்போது முழுக் கோவையின் மதிப்பு பூச்சியமானால் மட்டுமே அது பூச்சியமாகும். ஒன்றைக் கழிப்பதற்கு முன் பெருக்கலைச் செய்க."
  ],
  "g9-ch3-ex3.2-q5-ii": [
    "Testing one proposed zero only requires one substitution. Compute the cube first, then subtract one and check the result.",
    "கொடுக்கப்பட்ட ஒரு மதிப்பைப் பரிசோதிக்க அதை ஒருமுறை பிரதியிட்டாலே போதும். முதலில் கனத்தைக் கண்டு, பிறகு ஒன்றைக் கழித்து விடையைச் சரிபார்க்கவும்."
  ],
  "g9-ch3-ex3.2-q5-iii": [
    "The proposed input has a in its denominator, so it is defined only when a is nonzero.",
    "a ≠ 0 எனும்போது p(−b/a) = a(−b/a) + b."
  ],
  "g9-ch3-ex3.2-q5-iv": [
    "A product can be zero when either factor is zero. Substitute each proposed value separately to see which factor vanishes.",
    "இரு காரணிகளில் ஏதேனும் ஒன்று பூச்சியமானால் பெருக்கற்பலனும் பூச்சியமாகும். ஒவ்வொரு மதிப்பையும் தனித்தனியாகப் பிரதியிட்டு எந்தக் காரணி பூச்சியமாகிறது எனப் பார்க்கவும்."
  ],
  "g9-ch3-ex3.2-q6-i": [
    "Count distinct points where the graph meets or touches the horizontal axis. A point on the vertical axis contributes only if it is also on the horizontal axis.",
    "வரைபடம் x அச்சை வெட்டும் அல்லது தொடும் வெவ்வேறு புள்ளிகளை எண்ணுக. y அச்சில் உள்ள புள்ளி x அச்சிலும் இருந்தால் மட்டுமே அதை எண்ண வேண்டும்."
  ],
  "g9-ch3-ex3.2-q6-ii": [
    "Count distinct points where the graph meets or touches the horizontal axis. A point on the vertical axis contributes only if it is also on the horizontal axis.",
    "வரைபடம் x அச்சை வெட்டும் அல்லது தொடும் வெவ்வேறு புள்ளிகளை எண்ணுக. y அச்சில் உள்ள புள்ளி x அச்சிலும் இருந்தால் மட்டுமே அதை எண்ண வேண்டும்."
  ],
  "g9-ch3-ex3.2-q6-iii": [
    "Count distinct points where the graph meets or touches the horizontal axis. A point on the vertical axis contributes only if it is also on the horizontal axis.",
    "வரைபடம் x அச்சை வெட்டும் அல்லது தொடும் வெவ்வேறு புள்ளிகளை எண்ணுக. y அச்சில் உள்ள புள்ளி x அச்சிலும் இருந்தால் மட்டுமே அதை எண்ண வேண்டும்."
  ],
  "g9-ch3-ex3.2-q6-iv": [
    "Count distinct points where the graph meets or touches the horizontal axis. A point on the vertical axis contributes only if it is also on the horizontal axis.",
    "வரைபடம் x அச்சை வெட்டும் அல்லது தொடும் வெவ்வேறு புள்ளிகளை எண்ணுக. y அச்சில் உள்ள புள்ளி x அச்சிலும் இருந்தால் மட்டுமே அதை எண்ண வேண்டும்."
  ],
  "g9-ch3-ex3.2-q6-v": [
    "A zero occurs where the curve meets the horizontal x-axis. The height y at any point on that axis is zero.",
    "பரவளையம் x-அச்சை ஒரே ஒரு புள்ளியில் தொட்டுச் செல்கிறது."
  ],
  "g9-ch3-ex3.3-q1": [
    "Set g(x) = 0 to find the zero of the divisor x − 2.",
    "வகுத்தி g(x) = 0 என வைத்து பூச்சியம் காண்க."
  ],
  "g9-ch3-ex3.3-q2-i": [
    "Find the zero of g(x) = x + 1.",
    "g(x) = x + 1-இன் பூச்சியம் காண்க."
  ],
  "g9-ch3-ex3.3-q2-ii": [
    "Find the zero of g(x) = 2x − 1.",
    "g(x) = 2x − 1-இன் பூச்சியம் காண்க."
  ],
  "g9-ch3-ex3.3-q2-iii": [
    "Find the zero of g(x) = x − 3.",
    "g(x) = x − 3-இன் பூச்சியம் காண்க."
  ],
  "g9-ch3-ex3.3-q3": [
    "Zero of (x + 3) is x = −3.",
    "(x + 3)-இன் பூச்சியம் x = −3."
  ],
  "g9-ch3-ex3.3-q4": [
    "Zero of (x − 1) is x = 1.",
    "(x − 1)-இன் பூச்சியம் x = 1."
  ],
  "g9-ch3-ex3.3-q5": [
    "Since (x − 2) divides p(x) exactly, remainder p(2) = 0.",
    "(x − 2) மீதியின்றி வகுப்பதால் p(2) = 0."
  ],
  "g9-ch3-ex3.3-q6": [
    "Find remainder of first polynomial at x = 3.",
    "முதல் கோவைக்கு x = 3-இல் மீதி காண்க."
  ],
  "g9-ch3-ex3.3-q7-i": [
    "By Factor Theorem, check p(1).",
    "காரணித் தேற்றப்படி p(1) காண்க."
  ],
  "g9-ch3-ex3.3-q7-ii": [
    "Evaluate p(1).",
    "p(1) மதிப்பைக் காண்க."
  ],
  "g9-ch3-ex3.3-q8": [
    "Evaluate p(5) for divisor (x − 5).",
    "x = 5 எனப் பிரதியிட்டு p(5) காண்க."
  ],
  "g9-ch3-ex3.3-q9": [
    "By Factor Theorem, p(−3) = 0.",
    "காரணித் தேற்றப்படி p(−3) = 0."
  ],
  "g9-ch3-ex3.3-q10": [
    "Use factor (x − 2).",
    "(x − 2) காரணி என்பதால் p(2) = 0."
  ],
  "g9-ch3-ex3.3-q11": [
    "Zero remainder means p(1) = 0.",
    "மீதியின்றி வகுப்பதால் p(1) = 0."
  ],
  "g9-ch3-ex3.3-q12": [
    "Check if (x + 2) is a factor.",
    "(x + 2) காரணியா எனச் சரிபார்க்க."
  ],
  "g9-ch3-ex3.4-q1-i": [
    "Use the trinomial square identity with a = x, b = 2y, c = 3z.",
    "a = x, b = 2y, c = 3z என முற்றொருமையைப் பயன்படுத்த."
  ],
  "g9-ch3-ex3.4-q1-ii": [
    "Apply (a + b + c)² keeping the minus sign on −p.",
    "a = −p, b = 2q, c = 3r எனப் பிரதியிட."
  ],
  "g9-ch3-ex3.4-q1-iii": [
    "Use x = 2p, a = 3, b = −4, c = −5.",
    "x = 2p, a = 3, b = −4, c = −5 எனப் பிரதியிட."
  ],
  "g9-ch3-ex3.4-q1-iv": [
    "Apply (x+a₁)(x+b₁)(x+c₁).",
    "x = 3a, a₁=1, b₁=−2, c₁=4 எனப் பிரதியிட."
  ],
  "g9-ch3-ex3.4-q2-i": [
    "Sum of constants gives x² coefficient.",
    "a + b + c என்பது x²-இன் கெழு."
  ],
  "g9-ch3-ex3.4-q2-ii": [
    "Identify a = 3, b = −5, c = −6.",
    "u = 2x என்க; a=3, b=−5, c=−6."
  ],
  "g9-ch3-ex3.4-q3-i": [
    "Compare coefficients of x².",
    "x²-இன் கெழுவை ஒப்பிட."
  ],
  "g9-ch3-ex3.4-q3-ii": [
    "Read x coefficient and constant term.",
    "ab + bc + ca = 59 மற்றும் abc = 70."
  ],
  "g9-ch3-ex3.4-q3-iii": [
    "Use the trinomial square identity.",
    "முற்றொருமையைப் பயன்படுத்த."
  ],
  "g9-ch3-ex3.4-q3-iv": [
    "Take common denominator abc.",
    "பொதுப் பகுதி abc எடுக்க."
  ],
  "g9-ch3-ex3.4-q4-i": [
    "Use x = 3a, y = 4b.",
    "x = 3a, y = 4b எனப் பிரதியிட."
  ],
  "g9-ch3-ex3.4-q4-ii": [
    "Use a = x, b = 1/y (y ≠ 0).",
    "a = x, b = 1/y எனப் பிரதியிட (y ≠ 0)."
  ],
  "g9-ch3-ex3.4-q5-i": [
    "Rewrite 98 as 100 − 2.",
    "98 = 100 − 2 என எழுதுக."
  ],
  "g9-ch3-ex3.4-q5-ii": [
    "Rewrite 1001 as 1000 + 1.",
    "1001 = 1000 + 1 என எழுதுக."
  ],
  "g9-ch3-ex3.4-q6": [
    "Use the trinomial square identity.",
    "முற்றொருமையைப் பயன்படுத்த."
  ],
  "g9-ch3-ex3.4-q7": [
    "Use x³ + y³ = (x + y)³ − 3xy(x + y).",
    "x³ + y³ = (x + y)³ − 3xy(x + y) முற்றொருமையைப் பயன்படுத்த."
  ],
  "g9-ch3-ex3.4-q8": [
    "Use cube difference identity.",
    "x³ − y³ = (x − y)³ + 3xy(x − y) முற்றொருமையைப் பயன்படுத்த."
  ],
  "g9-ch3-ex3.4-q9": [
    "Apply cube identity with x = a, y = 1/a.",
    "முற்றொருமையைப் பயன்படுத்த."
  ],
  "g9-ch3-ex3.4-q10": [
    "Expand (x + 1/x)² = x² + 1/x² + 2 to find x + 1/x first, then use the cubic identity (x + 1/x)³ − 3(x + 1/x) for x³ + 1/x³.",
    "முதலில் (x + 1/x)² = x² + 1/x² + 2 மூலம் x + 1/x-ஐக் கண்டு, பிறகு (x + 1/x)³ − 3(x + 1/x) முற்றொருமையால் x³ + 1/x³ காண்க."
  ],
  "g9-ch3-ex3.4-q11": [
    "Take cube root of both sides.",
    "கனமூலம் எடுக்க y − 1/y = 3."
  ],
  "g9-ch3-ex3.4-q12-i": [
    "Identify x = 2a, y = 3b, z = 4c.",
    "x = 2a, y = 3b, z = 4c என்க."
  ],
  "g9-ch3-ex3.4-q12-ii": [
    "Apply (a+b+c)(a²+b²+c²−ab−bc−ca) = a³+b³+c³−3abc.",
    "a = x, b = −2y, c = 3z என்க."
  ],
  "g9-ch3-ex3.4-q13-i": [
    "Check the sum a + b + c for a = 7, b = −10, c = 3; whenever a + b + c = 0, use the identity a³ + b³ + c³ = 3abc.",
    "a = 7, b = −10, c = 3 எனக் கொண்டு a + b + c மதிப்பைச் சோதிக்கவும்; a + b + c = 0 எனில் a³ + b³ + c³ = 3abc முற்றொருமையைப் பயன்படுத்துக."
  ],
  "g9-ch3-ex3.4-q13-ii": [
    "Write as cubes: a=1, b=1/2, c=−3/2.",
    "கனங்களாக எழுத: a=1, b=1/2, c=−3/2; கூடுதல் 0."
  ],
  "g9-ch3-ex3.4-q14": [
    "Rewrite 8x³ − 27y³ − 64z³ as a³ + b³ + c³.",
    "a = 2x, b = −3y, c = −4z; கூடுதல் 0."
  ],
  "g9-ch3-ex3.5-q1-i": [
    "Identify the GCD of all three terms.",
    "மூன்று உறுப்புகளின் பொதுக் காரணி 2a²."
  ],
  "g9-ch3-ex3.5-q1-ii": [
    "Group in pairs and take common factors.",
    "ஈரிணையாகப் பிரித்து பொதுக் காரணி எடுக்க."
  ],
  "g9-ch3-ex3.5-q2-i": [
    "Match with a² + 2ab + b².",
    "a² + 2ab + b² வடிவில் எழுத."
  ],
  "g9-ch3-ex3.5-q2-ii": [
    "Take common factor 3 out first.",
    "முதலில் 3-ஐப் பொதுவாக எடுக்க."
  ],
  "g9-ch3-ex3.5-q2-iii": [
    "Factor out x and use difference of squares.",
    "x-ஐ வெளியே எடுத்து a² − b² பயன்படுத்த."
  ],
  "g9-ch3-ex3.5-q2-iv": [
    "Rewrite −23 as +2 − 25 to complete the square.",
    "−23 என்பதை +2 − 25 என எழுத."
  ],
  "g9-ch3-ex3.5-q2-v": [
    "Take 6 common and apply difference of squares.",
    "6-ஐ வெளியே எடுத்து a² − b² பயன்படுத்த."
  ],
  "g9-ch3-ex3.5-q2-vi": [
    "Rewrite −18 as −2 − 16.",
    "−18 என்பதை −2 − 16 என எழுத."
  ],
  "g9-ch3-ex3.5-q3-i": [
    "Match with (a + b + c)².",
    "(a + b + c)² வடிவில் எழுத."
  ],
  "g9-ch3-ex3.5-q3-ii": [
    "So 2y and 3z share the same sign, opposite to 5x.",
    "12yz மிகை; xy, xz குறை என்பதால் 5x மட்டும் எதிர் குறி."
  ],
  "g9-ch3-ex3.5-q4-i": [
    "Write as sum of cubes a³ + b³.",
    "(2x)³ + (5y)³ என எழுதுக."
  ],
  "g9-ch3-ex3.5-q4-ii": [
    "Write as difference of cubes.",
    "(3x)³ − (2y)³ என எழுதுக."
  ],
  "g9-ch3-ex3.5-q4-iii": [
    "Factor first as difference of squares.",
    "முதலில் a² − b² மூலம் பிரிக்க."
  ],
  "g9-ch3-ex3.5-q5-i": [
    "Match with a³ + b³ + c³ − 3abc where a=x, b=2y, c=−1.",
    "a=x, b=2y, c=−1 எனக் கொள்க."
  ],
  "g9-ch3-ex3.5-q5-ii": [
    "Identify a = l, b = −2m, c = −3n.",
    "a = l, b = −2m, c = −3n என்க."
  ],
  "g9-ch3-ex3.6-q1-i": [
    "Split 10x = 4x + 6x.",
    "கூடுதல் 10, பெருக்கல் 24 தரும் எண்கள் 4, 6."
  ],
  "g9-ch3-ex3.6-q1-ii": [
    "Split 4z = 6z − 2z.",
    "கூடுதல் 4, பெருக்கல் −12 தரும் எண்கள் 6, −2."
  ],
  "g9-ch3-ex3.6-q1-iii": [
    "Split −6p = −8p + 2p.",
    "கூடுதல் −6, பெருக்கல் −16 ⇒ −8, 2."
  ],
  "g9-ch3-ex3.6-q1-iv": [
    "Write in standard form first.",
    "திட்ட வடிவில் எழுத t² − 17t + 72."
  ],
  "g9-ch3-ex3.6-q1-v": [
    "Split −16y = −20y + 4y.",
    "கூடுதல் −16, பெருக்கல் −80 ⇒ −20, 4."
  ],
  "g9-ch3-ex3.6-q1-vi": [
    "Split 10a = 30a − 20a.",
    "கூடுதல் 10, பெருக்கல் −600 ⇒ 30, −20."
  ],
  "g9-ch3-ex3.6-q2-i": [
    "Multiply the leading and constant coefficients (2 × 10 = 20) and find two factors of 20 whose sum is 9 to split the middle term 9a.",
    "முதல் மற்றும் மாறிலிக் கெழுக்களின் பெருக்கற்பலன் 2 × 10 = 20; கூடுதல் 9 வரும் இரு காரணிகளைக் கொண்டு நடு உறுப்பு 9a-ஐப் பிரிக்கவும்."
  ],
  "g9-ch3-ex3.6-q2-ii": [
    "Look for two numbers whose product is 5 × (−42) = −210 and whose sum is −29 so you can split −29xy and factor by grouping.",
    "பெருக்கற்பலன் 5 × (−42) = −210 மற்றும் கூடுதல் −29 தரும் இரு எண்களைக் கொண்டு −29xy-ஐப் பிரித்துத் தொகுத்துக் காரணிப்படுத்துக."
  ],
  "g9-ch3-ex3.6-q2-iii": [
    "Write in standard form.",
    "திட்ட வடிவில் எழுதுக: 8x² − 18x + 9."
  ],
  "g9-ch3-ex3.6-q2-iv": [
    "Take common factor 2 out first.",
    "முதலில் 2-ஐப் பொதுவாக எடுக்க."
  ],
  "g9-ch3-ex3.6-q2-v": [
    "Take common factor 3x² out first.",
    "பொதுக் காரணி 3x²-ஐ வெளியே எடுக்க."
  ],
  "g9-ch3-ex3.6-q2-vi": [
    "Substitute u = a + b.",
    "u = a + b எனக் கொள்க."
  ],
  "g9-ch3-ex3.6-q3-i": [
    "Substitute u = p − q.",
    "u = p − q எனக் கொள்க."
  ],
  "g9-ch3-ex3.6-q3-ii": [
    "Split 2mn = 6mn − 4mn.",
    "கூடுதல் 2, பெருக்கல் −24 ⇒ 6, −4."
  ],
  "g9-ch3-ex3.6-q3-iii": [
    "Compute the product √5 × (−3√5) = −15 and choose two factors of −15 adding to +2 to split the middle term 2a.",
    "√5 × (−3√5) = −15 எனக் கணக்கிட்டு, கூடுதல் +2 தரும் −15-இன் இரு காரணிகளைக் கொண்டு நடு உறுப்பு 2a-ஐப் பிரிக்கவும்."
  ],
  "g9-ch3-ex3.6-q3-iv": [
    "Factor in terms of a².",
    "u = a² எனக் கொண்டு காரணிப்படுத்த."
  ],
  "g9-ch3-ex3.6-q3-v": [
    "Take m common; ac = −120, b = −2 ⇒ −12, 10.",
    "m பொதுக் காரணி; ac = −120, b = −2 ⇒ −12, 10."
  ],
  "g9-ch3-ex3.6-q3-vi": [
    "Recognize a² + 2ab + b² with x, y ≠ 0.",
    "a = 1/x, b = 1/y எனக் கொள்க (x, y ≠ 0)."
  ],
  "g9-ch3-ex3.7-q1-i": [
    "Set up synthetic division with x = −3.",
    "x = −3 கொண்டு தொகுமுறை வகுத்தல் அமைக்க."
  ],
  "g9-ch3-ex3.7-q1-ii": [
    "Use y = 1/2 in synthetic division.",
    "y = 1/2 கொண்டு தொகுமுறை வகுத்தல் செய்க."
  ],
  "g9-ch3-ex3.7-q1-iii": [
    "Factor using a³ − b³ or use synthetic division with [8, 0, 0, −1] at x = 1/2.",
    "a³ − b³ முற்றொருமை அல்லது தொகுமுறை வகுத்தல் மூலம்."
  ],
  "g9-ch3-ex3.7-q1-iv": [
    "Order terms in descending powers first.",
    "திட்ட வடிவில் எழுதி z = −4/3 என்க."
  ],
  "g9-ch3-ex3.7-q2": [
    "Factorise the area.",
    "பரப்பைக் காரணிப்படுத்தவும்."
  ],
  "g9-ch3-ex3.7-q3": [
    "Factorise using difference of squares.",
    "a² − b² மூலம் காரணிப்படுத்தவும்."
  ],
  "g9-ch3-ex3.7-q4": [
    "Factorise using a³ + b³.",
    "a³ + b³ முற்றொருமை மூலம் காரணிப்படுத்தவும்."
  ],
  "g9-ch3-ex3.7-q5-i": [
    "Set up synthetic division with x = 3.",
    "x = 3 கொண்டு தொகுமுறை வகுத்தல் அமைக்க."
  ],
  "g9-ch3-ex3.7-q5-ii": [
    "Set up synthetic division with x = −2.",
    "x = −2 கொண்டு தொகுமுறை வகுத்தல் அமைக்க."
  ],
  "g9-ch3-ex3.7-q5-iii": [
    "Insert 0 for missing x³ term.",
    "x³ உறுப்பு இல்லாததால் 0 சேர்க்க: [8, 0, −2, 6, 5]."
  ],
  "g9-ch3-ex3.7-q6": [
    "Include 0 for missing x³.",
    "கெழுக்கள் 8, 0, −2, 6, −7; x = −1/2."
  ],
  "g9-ch3-ex3.7-q7": [
    "Run synthetic division with x = 3.",
    "x = 3 கொண்டு தொகுமுறை வகுத்தல் செய்க."
  ],
  "g9-ch3-ex3.8-q1-i": [
    "Test x = 2.",
    "x = 2 எனப் பிரதியிட p(2) = 0; எனவே (x − 2) காரணி."
  ],
  "g9-ch3-ex3.8-q1-ii": [
    "Sum of even-power coeffs = −3 + 2 = −1; odd-power = 2 − 3 = −1.",
    "p(−1) = 0 என்பதால் (x + 1) ஒரு காரணி."
  ],
  "g9-ch3-ex3.8-q1-iii": [
    "So (x − 1) is a factor.",
    "கெழுக்களின் கூடுதல் 0 என்பதால் (x − 1) காரணி."
  ],
  "g9-ch3-ex3.8-q1-iv": [
    "Test x = −2.",
    "p(−2) = 0 என்பதால் (x + 2) ஒரு காரணி."
  ],
  "g9-ch3-ex3.8-q1-v": [
    "Standard form x³ + 0x² − 7x + 6.",
    "x³ + 0x² − 7x + 6; கெழுக்களின் கூடுதல் 0."
  ],
  "g9-ch3-ex3.8-q1-vi": [
    "Sum of coefficients is 0.",
    "கெழுக்களின் கூடுதல் 0 என்பதால் (x − 1) காரணி."
  ],
  "g9-ch3-ex3.9-q1-i": [
    "GCD takes the lowest common power.",
    "பொது அடிமானம் p; மிகக் குறைந்த அடுக்கு 5."
  ],
  "g9-ch3-ex3.9-q1-ii": [
    "GCD(4, 1, 1) = 1 and x, y, z are distinct.",
    "மூன்றிற்கும் பொதுக் காரணி இல்லை."
  ],
  "g9-ch3-ex3.9-q1-iii": [
    "Numerical GCD.",
    "9 மற்றும் 15-இன் மீ.பொ.வ 3."
  ],
  "g9-ch3-ex3.9-q1-iv": [
    "Find numerical GCD.",
    "64 மற்றும் 240-இன் மீ.பொ.வ 16."
  ],
  "g9-ch3-ex3.9-q1-v": [
    "Take lowest exponent of each variable.",
    "a, b, c ஆகியவற்றின் குறைந்த அடுக்கு 1."
  ],
  "g9-ch3-ex3.9-q1-vi": [
    "All three are multiples of 7.",
    "35, 49, 14-இன் மீ.பொ.வ 7."
  ],
  "g9-ch3-ex3.9-q1-vii": [
    "Numerical GCD is 25.",
    "எண்களின் மீ.பொ.வ 25."
  ],
  "g9-ch3-ex3.9-q1-viii": [
    "No common factor other than 1.",
    "பொதுக் காரணி 1 மட்டுமே."
  ],
  "g9-ch3-ex3.9-q2-i": [
    "They share no common factor other than 1.",
    "பொதுக் காரணி இல்லை."
  ],
  "g9-ch3-ex3.9-q2-ii": [
    "Lowest power of a is m + 1.",
    "மிகக் குறைந்த அடுக்கு m + 1."
  ],
  "g9-ch3-ex3.9-q2-iii": [
    "Factorise both polynomials.",
    "இரு கோவைகளையும் காரணிப்படுத்தவும்."
  ],
  "g9-ch3-ex3.9-q2-iv": [
    "No common factor other than 1.",
    "பொதுக் காரணி 1 மட்டுமே."
  ],
  "g9-ch3-ex3.9-q2-v": [
    "Factor x⁴ − 1 as a difference of squares (x² − 1)(x² + 1) and compare its factors directly with x² − 1 to identify the GCD.",
    "x⁴ − 1-ஐ வர்க்கங்களின் வித்தியாசமாக (x² − 1)(x² + 1) எனக் காரணிப்படுத்தி x² − 1-உடன் ஒப்பிட்டு மீ.பொ.வ காண்க."
  ],
  "g9-ch3-ex3.9-q2-vi": [
    "Factorise first expression.",
    "முதல் கோவையைக் காரணிப்படுத்தவும்."
  ],
  "g9-ch3-ex3.10-q1-i": [
    "Compute at least three ordered pairs.",
    "x-க்கு மதிப்புகள் கொடுத்து y காண்க."
  ],
  "g9-ch3-ex3.10-q1-ii": [
    "Evaluate y = 4x − 1 at x = 0, 1, 2.",
    "x = 0, 1, 2 எனப் பிரதியிட."
  ],
  "g9-ch3-ex3.10-q1-iii": [
    "Pick even x values to get integer y.",
    "முழு எண் புள்ளிகள் பெற x = −2, 0, 2 எடுக்க."
  ],
  "g9-ch3-ex3.10-q1-iv": [
    "Express y in terms of x.",
    "y = (14 − 3x)/2 என மாற்றிப் புள்ளிகள் காண்க."
  ],
  "g9-ch3-ex3.10-q2-i": [
    "Tabulate points for line 1.",
    "முதல் கோட்டின் புள்ளிகள் காண்க."
  ],
  "g9-ch3-ex3.10-q2-ii": [
    "Both equations represent the exact same line through (0, 2) and (2, −1).",
    "இரு சமன்பாடுகளும் ஒரே கோட்டைக் குறிக்கின்றன."
  ],
  "g9-ch3-ex3.10-q2-iii": [
    "Clear denominators by multiplying by 4.",
    "4-ஆல் பெருக்க 2x + y = 4 மற்றும் 2x + y = 8."
  ],
  "g9-ch3-ex3.10-q2-iv": [
    "Plot y = x.",
    "y = x கோட்டை வரைக."
  ],
  "g9-ch3-ex3.10-q2-v": [
    "Points for line 1.",
    "முதல் கோடு: (0, 1), (1, 3), (2, 5)."
  ],
  "g9-ch3-ex3.10-q2-vi": [
    "They meet perpendicularly at (−3, 3).",
    "x = −3 (குத்துக்கோடு), y = 3 (கிடைக்கோடு) வெட்டும் புள்ளி (−3, 3)."
  ],
  "g9-ch3-ex3.10-q3": [
    "Relative speed towards each other is x + y.",
    "எதிர் திசை: x + y = 100."
  ],
  "g9-ch3-ex3.11-q1-i": [
    "Express y from 5x + y = 9.",
    "5x + y = 9-இலிருந்து y = 9 − 5x."
  ],
  "g9-ch3-ex3.11-q1-ii": [
    "Clear decimals.",
    "10-ஆல் பெருக்க y = 62 − 15x."
  ],
  "g9-ch3-ex3.11-q1-iii": [
    "Multiply first by 10; solve second for y.",
    "முதல் சமன்பாட்டை 10-ஆல் பெருக்க x + 2y = 240; y = 3x − 20."
  ],
  "g9-ch3-ex3.11-q1-iv": [
    "From √3 x − √8 y = 0, express y in terms of x (or x in terms of y) and substitute into √2 x − √3 y = 1.",
    "√3 x − √8 y = 0 சமன்பாட்டிலிருந்து y-ஐ x வடிவில் எழுதி √2 x − √3 y = 1-இல் பிரதியிட்டுத் தீர்க்கவும்."
  ],
  "g9-ch3-ex3.11-q2": [
    "First condition.",
    "இராமனின் வயது x, இரு மகன்களின் வயதுக் கூடுதல் y என்க; x = 3y."
  ],
  "g9-ch3-ex3.11-q3": [
    "Let hundreds digit = x, units digit = y.",
    "நூறாம் இலக்கம் x, ஒன்றாம் இலக்கம் y என்க."
  ],
  "g9-ch3-ex3.12-q1-i": [
    "Eliminate y by adding.",
    "இரு சமன்பாடுகளையும் கூட்ட y நீங்கும்: 5x = 10."
  ],
  "g9-ch3-ex3.12-q1-ii": [
    "Eliminate y by scaling (1).",
    "முதல் சமன்பாட்டை 2-ஆல் பெருக்கிக் கூட்ட 5x = 35 ⇒ x = 7."
  ],
  "g9-ch3-ex3.12-q1-iii": [
    "Clear fractions (×10 and ×24).",
    "பின்னங்களை நீக்க x + 2y = 140; 3x + 4y = 360."
  ],
  "g9-ch3-ex3.12-q1-iv": [
    "Put u = 1/x, v = 1/y: 3u + 6v = 7 and 9u + 3v = 11.",
    "(0, 0) ஒரு தீர்வு. x, y ≠ 0 எனில் u = 1/x, v = 1/y என்க."
  ],
  "g9-ch3-ex3.12-q1-v": [
    "Substitute u = 1/x.",
    "u = 1/x (x ≠ 0) என்க."
  ],
  "g9-ch3-ex3.12-q1-vi": [
    "Add and subtract the symmetric equations.",
    "கூட்ட x + y = 6; கழிக்க x − y = −2."
  ],
  "g9-ch3-ex3.12-q2": [
    "Income − Expenditure = Savings.",
    "வருமானம் − செலவு = சேமிப்பு."
  ],
  "g9-ch3-ex3.12-q3": [
    "Let the present ages of the man and his son be x and y; write two linear equations using (x − 5, y − 5) and (x + 5, y + 5).",
    "தந்தை மற்றும் மகனின் தற்போதைய வயதுகளை x, y என்க; 5 ஆண்டுகளுக்கு முன் (x − 5, y − 5) மற்றும் 5 ஆண்டுகளுக்குப் பின் (x + 5, y + 5) கொண்டு இரு சமன்பாடுகள் அமைக்கவும்."
  ],
  "g9-ch3-ex3.13-q1-i": [
    "Write in standard form a₁x + b₁y + c₁ = 0.",
    "திட்ட வடிவில் எழுத."
  ],
  "g9-ch3-ex3.13-q1-ii": [
    "Standard form.",
    "திட்ட வடிவம்."
  ],
  "g9-ch3-ex3.13-q1-iii": [
    "Substitute u, v.",
    "u = 1/x, v = 1/y என்க."
  ],
  "g9-ch3-ex3.13-q2": [
    "Let ₹2 coins = x, ₹5 coins = y.",
    "₹2 நாணயங்கள் x, ₹5 நாணயங்கள் y என்க."
  ],
  "g9-ch3-ex3.13-q3": [
    "Work rates per hour.",
    "u = 1/x, v = 1/y என்க."
  ],
  "g9-ch3-ex3.14-q1": [
    "First condition.",
    "முதல் நிபந்தனை: x + y = 10."
  ],
  "g9-ch3-ex3.14-q2": [
    "Form two linear equations.",
    "x + y = 12 மற்றும் 2x − y = 3."
  ],
  "g9-ch3-ex3.14-q3": [
    "Use ∠A + ∠C = 180° and ∠B + ∠D = 180°.",
    "எதிர்க் கோணங்களின் கூடுதல் 180°."
  ],
  "g9-ch3-ex3.14-q4": [
    "Multiply both equations by 20.",
    "20-ஆல் பெருக்க x + 2y = 40000; 2x − y = 30000."
  ],
  "g9-ch3-ex3.14-q5": [
    "Cross-multiply both proportions.",
    "குறுக்குப் பெருக்கல்: 6x − 5y = 0; 5x − 4y = 8."
  ],
  "g9-ch3-ex3.14-q6": [
    "Set up 1-day work equations.",
    "ஒரு நாள் வேலை: 4u + 4v = 1/3; 2u + 5v = 1/4."
  ],
  "g9-ch3-ex3.15-q1": [
    "By Factor Theorem, p(−2) = 0.",
    "காரணித் தேற்றப்படி p(−2) = 0."
  ],
  "g9-ch3-ex3.15-q2": [
    "Solve 2x + 3 = 0; option (3) is correct.",
    "2x = −3 ⇒ x = −3/2; விருப்பம் (3)."
  ],
  "g9-ch3-ex3.15-q3": [
    "Highest power of x is 3 ⇒ cubic polynomial; option (4).",
    "மிக உயர்ந்த அடுக்கு 3 என்பதால் முப்படி பல்லுறுப்புக் கோவை; விருப்பம் (4)."
  ],
  "g9-ch3-ex3.15-q4": [
    "51 is odd, so (−1)⁵¹ = −1; option (4).",
    "p(−1) = −1 + 51 = 50; விருப்பம் (4)."
  ],
  "g9-ch3-ex3.15-q5": [
    "Set 2x + 5 = 0; option (2).",
    "2x + 5 = 0 ⇒ x = −5/2; விருப்பம் (2)."
  ],
  "g9-ch3-ex3.15-q6": [
    "The −x² and +x² cancel; option (1).",
    "−x² மற்றும் +x² நீங்கி x³ − 3x − 1 கிடைக்கும்; விருப்பம் (1)."
  ],
  "g9-ch3-ex3.15-q7": [
    "Leading term is y³ · y³ = y⁶; option (4).",
    "மிக உயர்ந்த அடுக்கு 3 + 3 = 6; விருப்பம் (4)."
  ],
  "g9-ch3-ex3.15-q8": [
    "Order from smallest degree to largest: 4 < 5 < 8 < 12; option (4).",
    "படிகள்: B(4) < A(5) < C(8) < D(12); விருப்பம் (4)."
  ],
  "g9-ch3-ex3.15-q9": [
    "Divide by x − a. The remainder theorem gives p(a) as the remainder.",
    "x − a ஆல் வகுக்கவும். மீதித் தேற்றத்தின்படி மீதி p(a)."
  ],
  "g9-ch3-ex3.15-q10": [
    "Option (3) is correct.",
    "2 − 3x = 0 ⇒ x = 2/3; விருப்பம் (3)."
  ],
  "g9-ch3-ex3.15-q11": [
    "Test x = 1 in each choice; only 3x − 3 = 3(x − 1) gives 0; option (2).",
    "x = 1 எனப் பிரதியிட 3(1) − 3 = 0; விருப்பம் (2)."
  ],
  "g9-ch3-ex3.15-q12": [
    "Option (3) is correct.",
    "மீதித் தேற்றப்படி (x − 3)-ஆல் வகுக்க மீதி p(3); விருப்பம் (3)."
  ],
  "g9-ch3-ex3.15-q13": [
    "Standard sum of cubes identity; option (3).",
    "x³ + y³ முற்றொருமை; விருப்பம் (3)."
  ],
  "g9-ch3-ex3.15-q14": [
    "Negating an expression does not change its square; option (2).",
    "எதிர்க் கோவையின் வர்க்கம் சமம்; விருப்பம் (2)."
  ],
  "g9-ch3-ex3.15-q15": [
    "A quadratic with those factors is a nonzero multiple of their product.",
    "இவ்விரு காரணிகளும் உள்ள இருபடிக் கோவை, அவற்றின் பெருக்கற்பலனின் பூச்சியமற்ற ஒரு மடங்காகும்."
  ],
  "g9-ch3-ex3.15-q16": [
    "Option (3) is correct.",
    "படி 3 என்பதால் அதிகபட்சம் 3 நேரிய காரணிகள்; விருப்பம் (3)."
  ],
  "g9-ch3-ex3.15-q17": [
    "A nonzero constant has degree zero. The degree of the zero polynomial is undefined.",
    "பூச்சியமற்ற மாறிலிக் கோவையின் படி 0. பூச்சியக் கோவையின் படி வரையறுக்கப்படவில்லை."
  ],
  "g9-ch3-ex3.15-q18": [
    "Substitute x = 2, y = −2; option (2).",
    "m = 4 − 6 = −2; விருப்பம் (2)."
  ],
  "g9-ch3-ex3.15-q19": [
    "All other options have x⁻¹, x², or x³; option (3).",
    "3x + 5 = 2/3 மட்டுமே படி 1 கொண்ட நேரிய சமன்பாடு; விருப்பம் (3)."
  ],
  "g9-ch3-ex3.15-q20": [
    "Substitute (4, 2) into 2x − y = 6; option (2).",
    "x = 4, y = 2 எனில் 2(4) − 2 = 6; விருப்பம் (2)."
  ],
  "g9-ch3-ex3.15-q21": [
    "Option (4) is correct.",
    "k = 4 + 9 = 13; விருப்பம் (4)."
  ],
  "g9-ch3-ex3.15-q22": [
    "Option (3) is correct.",
    "a = 0, b = 0 எனில் மாறிகள் இருக்காது; விருப்பம் (3)."
  ],
  "g9-ch3-ex3.15-q23": [
    "Option (2) is correct.",
    "இரு மாறிகளின் கெழுக்களும் 0; விருப்பம் (2)."
  ],
  "g9-ch3-ex3.15-q24": [
    "Parallel lines require a₁/a₂ = b₁/b₂ ≠ c₁/c₂; option (1).",
    "4/2 = 6/k ⇒ k = 3; விருப்பம் (1)."
  ],
  "g9-ch3-ex3.15-q25": [
    "Option (2) shows parallel lines.",
    "இணை கோடுகள் வெட்டிக்கொள்ளாது; விருப்பம் (2)."
  ],
  "g9-ch3-ex3.15-q26": [
    "Option (3) is correct.",
    "வெட்டும் கோடுகள் ⇒ ஒரு தீர்வு; விருப்பம் (3)."
  ],
  "g9-ch3-ex3.15-q27": [
    "Option (1) is correct.",
    "இணை கோடுகள் ⇒ தீர்வு இல்லை; விருப்பம் (1)."
  ],
  "g9-ch3-ex3.15-q28": [
    "Two different primes share only the divisor 1. This is the case intended by option (3).",
    "வெவ்வேறு பகா எண்களுக்கு 1 மட்டுமே பொது வகுத்தியாகும். (3) இந்த நேர்வுக்கான விடை."
  ],
  "g9-ch3-ex3.15-q29": [
    "Common factor is x² − y²; option (2).",
    "பொதுக் காரணி x² − y²; விருப்பம் (2)."
  ],
  "c9-exercise-6-4-q2-i": [
    "To reverse a sine table, find the value 0.9975 in the natural sines table rather than using an inverse-sine calculator.",
    "சைன் அட்டவணையில் 0.9975 என்ற மதிப்பைத் தேடி அதற்குரிய கோணத்தைக் காண்க."
  ],
  "c9-exercise-6-4-q2-ii": [
    "Find the closest preceding six-minute column in the natural cosines table: cos 47°24′ is tabulated as 0.6769.",
    "கொசைன் அட்டவணையில் முந்தைய ஆறு கலை நிரலைப் பார்க்கவும். 47°24′ இல் மதிப்பு 0.6769."
  ],
  "c9-exercise-6-4-q2-iii": [
    "Look backwards through the natural tangents table. At 4°06′, the four-figure value is 0.0717.",
    "டேன்ஜென்ட் அட்டவணையில் 4°06′ இல் நான்கு இலக்க மதிப்பு 0.0717."
  ],
  "c9-exercise-6-4-q2-iv": [
    "Find 0.0410 using the four-figure natural cosines table. The preceding six-minute column is 87°36′ with value 0.0419.",
    "நான்கு இலக்க கொசைன் அட்டவணையில் 0.0410 ஐத் தேடுக. முந்தைய ஆறு கலை நிரலில் 87°36′ க்கு 0.0419 உள்ளது."
  ],
  "c9-exercise-6-4-q2-v": [
    "Find 7.5958 directly in the natural tangents table.",
    "டேன்ஜென்ட் அட்டவணையில் 7.5958 ஐ நேரடியாகத் தேடுக."
  ],
  "c9-exercise-6-4-q3-i": [
    "Read the prescribed four-figure trigonometric tables, including mean differences where the minutes are not an exact six-minute column.",
    "கொடுக்கப்பட்ட கோணங்களுக்கான முக்கோணவியல் விகிதங்களை நான்கு இலக்க அட்டவணையில் காண்க. ஆறு கலை நிரல்களுக்கு இடையே வரும் கோணங்களுக்குச் சராசரி வேறுபாட்டைப் பயன்படுத்துக."
  ],
  "c9-exercise-6-4-q3-ii": [
    "Use the prescribed four-figure tables and mean differences; do not silently replace a textbook table entry with an unrounded scientific-calculator value.",
    "நான்கு இலக்க அட்டவணையையும் சராசரி வேறுபாடுகளையும் பயன்படுத்தி ஒவ்வொரு விகிதத்தையும் காண்க."
  ],
  "c9-exercise-6-5-q5": [
    "Divide both sides of the equation by 2 to isolate sin 2θ.",
    "சமன்பாட்டின் இருபுறமும் 2-ஆல் வகுத்து sin 2θ மதிப்பைப் பெறுக."
  ],
  "c9-exercise-6-5-q6": [
    "Use the complementary-angle identity on the first term: sec 20° = cosec(90° − 20°) = cosec 70°, so 3 sin 70° sec 20° = 3(sin 70° cosec 70°) = 3.",
    "முதல் உறுப்பில் நிரப்புக்கோண முற்றொருமையைப் பயன்படுத்துக: sec 20° = cosec(90° − 20°) = cosec 70°, எனவே 3 sin 70° sec 20° = 3."
  ],
  "g9-ch5-ex5.1-q1": [
    "Recall the sign rules of the four quadrants: I is (+, +), II is (−, +), III is (−, −), and IV is (+, −), where the first number is the x-coordinate (abscissa) and the second is the y-coordinate (ordinate).",
    "நான்கு காற்பகுதிகளின் குறிகள்: I (+, +), II (−, +), III (−, −), IV (+, −). முதல் எண் x-ஆயத்தொலைவு (கிடை அச்சுத் தொலைவு); இரண்டாவது எண் y-ஆயத்தொலைவு (செங்குத்து அச்சுத் தொலைவு)."
  ],
  "g9-ch5-ex5.1-q2": [
    "To read a point (x, y) from the graph, move vertically to the X-axis to read the abscissa (x-coordinate) and horizontally to the Y-axis to read the ordinate (y-coordinate).",
    "வரைபடத்தில் ஒரு புள்ளி (x, y)-ஐப் படிக்க, X-அச்சை நோக்கிச் செங்குத்தாகச் சென்று கிடை அச்சுத் தொலைவையும் (x), Y-அச்சை நோக்கிக் கிடைமட்டமாகச் சென்று செங்குத்து அச்சுத் தொலைவையும் (y) காண்க."
  ],
  "g9-ch5-ex5.1-q3": [
    "(i) In (−5, 3), (−1, 3), (0, 3), (5, 3), every point has the same y-coordinate y = 3, which is 3 units above the x-axis.",
    "(i) (−5, 3), (−1, 3), (0, 3), (5, 3) ஆகிய அனைத்துப் புள்ளிகளிலும் y-ஆயத்தொலைவு y = 3 எனச் சமமாக உள்ளது (x-அச்சிற்கு 3 அலகுகள் மேல்)."
  ],
  "g9-ch5-ex5.1-q4": [
    "(i) Joining (0,0) → (−4,0) → (−4,−4) → (0,−4) → (0,0) gives two horizontal sides of length 4 and two vertical sides of length 4 meeting at 90° angles. Hence it is a square.",
    "(i) (0,0) → (−4,0) → (−4,−4) → (0,−4) → (0,0) என இணைக்கும்போது, 4 அலகு நீளமுள்ள செங்குத்து மற்றும் கிடைமட்டப் பக்கங்கள் 90° கோணத்தில் வெட்டுகின்றன. எனவே இது ஒரு சதுரம்."
  ],
  "g9-ch5-ex5.2-q1": [
    "Use the distance formula d = √[(x₂ − x₁)² + (y₂ − y₁)²].",
    "இரு புள்ளிகளுக்கு இடையேயான தொலைவு வாய்ப்பாடு d = √[(x₂ − x₁)² + (y₂ − y₁)²]-ஐப் பயன்படுத்துவோம்."
  ],
  "g9-ch5-ex5.2-q4": [
    "(i) Find AB, BC, and CA for A(2, 2), B(−2, −2), C(−2√3, 2√3). Note that (2 + 2√3)² + (2 − 2√3)² = (4 + 8√3 + 12) + (4 − 8√3 + 12) = 32.",
    "(i) A(2, 2), B(−2, −2), C(−2√3, 2√3) புள்ளிகளுக்கு AB, BC, CA காண்போம். (2 + 2√3)² + (2 − 2√3)² = 16 + 16 = 32."
  ],
  "g9-ch5-ex5.2-q10": [
    "Since P lies on the x-axis, its y-coordinate is 0, so let P = (x, 0).",
    "புள்ளி P ஆனது x-அச்சின் மீது உள்ளதால் அதன் y-ஆயத்தொலைவு 0; எனவே P = (x, 0) என்க."
  ],
  "g9-ch5-ex5.2-q12": [
    "A circle with centre O(0, 0) and radius 30 intersects the x-axis (y = 0) at (±30, 0) and the y-axis (x = 0) at (0, ±30).",
    "மையம் O(0, 0), ஆரம் 30 உடைய வட்டம் x-அச்சை (30, 0), (−30, 0) ஆகிய புள்ளிகளிலும், y-அச்சை (0, 30), (0, −30) ஆகிய புள்ளிகளிலும் வெட்டும்."
  ],
  "g9-ch5-ex5.3-q1": [
    "Use the mid-point formula M = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
    "நடுப்புள்ளி வாய்ப்பாடு M = ((x₁ + x₂)/2, (y₁ + y₂)/2)-ஐப் பயன்படுத்துவோம்."
  ],
  "g9-ch5-ex5.3-q2": [
    "The centre C(−4, 2) is the mid-point of the diameter joining A(−3, 7) and the unknown end B(x, y).",
    "வட்டத்தின் மையம் C(−4, 2) என்பது A(−3, 7) மற்றும் B(x, y) முனைகளை இணைக்கும் விட்டத்தின் நடுப்புள்ளியாகும்."
  ],
  "g9-ch5-ex5.3-q3": [
    "Find the mid-point (x, y) of (3, 4) and (p, 7).",
    "(3, 4) மற்றும் (p, 7) ஆகியவற்றின் நடுப்புள்ளி (x, y)-ஐக் காண்போம்."
  ],
  "g9-ch5-ex5.3-q4": [
    "Let the vertices be A(x₁, y₁), B(x₂, y₂), C(x₃, y₃), with mid-points D(2, 4) of AB, E(−2, 3) of BC, and F(5, 2) of CA.",
    "முக்கோணத்தின் உச்சிகள் A(x₁, y₁), B(x₂, y₂), C(x₃, y₃) என்க. AB-இன் நடுப்புள்ளி D(2, 4), BC-இன் நடுப்புள்ளி E(−2, 3), CA-இன் நடுப்புள்ளி F(5, 2) என்க."
  ],
  "g9-ch5-ex5.3-q5": [
    "A perpendicular drawn from the centre of a circle to a chord bisects the chord. Therefore, D is the mid-point of AB.",
    "வட்டத்தின் மையத்திலிருந்து ஒரு நாணுக்கு வரையப்படும் செங்குத்து அந்த நாணை இருசமக் கூறிடும். எனவே D என்பது AB-இன் நடுப்புள்ளியாகும்."
  ],
  "g9-ch5-ex5.3-q6": [
    "In a square ABCD, the diagonals AC and BD bisect each other, so their mid-points coincide.",
    "சதுரம் ABCD-இல் மூலைவிட்டங்கள் AC மற்றும் BD ஒன்றையொன்று இருசமக் கூறிடும்; எனவே அவற்றின் நடுப்புள்ளிகள் சமம்."
  ],
  "g9-ch5-ex5.3-q7": [
    "First find vertex D(x₁, y₁) of △DEF from the side mid-points A(−3, 6) of DE, B(0, 7) of EF, and C(1, 9) of FD.",
    "முக்கோணம் DEF-இன் பக்க நடுப்புள்ளிகள் A(−3, 6), B(0, 7), C(1, 9)-லிருந்து உச்சி D(x₁, y₁)-ஐக் காண்போம்."
  ],
  "g9-ch5-ex5.3-q8": [
    "Since the right angle is at A, the hypotenuse is BC. Find the mid-point M of BC joining B(3, 2) and C(−3, −2).",
    "செங்கோணம் A-இல் உள்ளதால் கர்ணம் BC ஆகும். B(3, 2) மற்றும் C(−3, −2)-இன் நடுப்புள்ளி M-ஐக் காண்போம்."
  ],
  "g9-ch5-ex5.4-q1": [
    "Use the section formula for internal division in the ratio m : n = 3 : 2 with A(4, −3) and B(9, 7).",
    "m : n = 3 : 2 என்ற விகிதத்தில் உட்புறமாகப் பிரிக்கும் பிரிவுச் சூத்திரத்தை A(4, −3), B(9, 7) புள்ளிகளுக்குப் பயன்படுத்துவோம்."
  ],
  "g9-ch5-ex5.4-q2": [
    "Let P(2, −5) divide AB in the ratio m : n. By the section formula, equate the x-coordinate to 2.",
    "P(2, −5) ஆனது AB-ஐ m : n என்ற விகிதத்தில் பிரிக்கிறது என்க. பிரிவுச் சூத்திரத்தில் x-ஆயத்தொலைவை 2-க்குச் சமப்படுத்துவோம்."
  ],
  "g9-ch5-ex5.4-q3": [
    "Since AP = (2/5) AB and P lies on segment AB, PB = AB − AP = (3/5) AB. Therefore, AP : PB = 2 : 3.",
    "AP = (2/5) AB என்பதால் PB = AB − AP = (3/5) AB. ஆகவே P ஆனது AB-ஐ AP : PB = 2 : 3 என்ற விகிதத்தில் உட்புறமாகப் பிரிக்கிறது."
  ],
  "g9-ch5-ex5.4-q4": [
    "Let P and Q be the points of trisection of AB so that AP = PQ = QB. Then P divides AB in the ratio 1 : 2, and Q divides AB in the ratio 2 : 1.",
    "P மற்றும் Q ஆகியவை AB-ஐ மூன்று சமபாகங்களாக்கும் புள்ளிகள் என்க (AP = PQ = QB). எனவே P ஆனது 1 : 2 விகிதத்திலும், Q ஆனது 2 : 1 விகிதத்திலும் பிரிக்கும்."
  ],
  "g9-ch5-ex5.4-q5": [
    "Let P and Q be the new endpoints beyond A and B respectively, so PA = (1/2)AB and BQ = (1/2)AB. Note that M, the mid-point of AB, is ((6−1)/2, (3−4)/2) = (5/2, −1/2), and A is the mid-point of P and M?",
    "புதிய முனைகள் P (A-க்கு அப்பால்) மற்றும் Q (B-க்கு அப்பால்) என்க. இங்கு PA = BQ = (1/2) AB. ஆகவே P–A–B வரிசையில் A என்பது P மற்றும் M-இன் நடுப்புள்ளியல்ல; PA : AB = 1 : 2 என்பதால் A என்பது P மற்றும் B-ஐ 1 : 2 விகிதத்தில் பிரிக்கும்!"
  ],
  "g9-ch5-ex5.4-q6": [
    "Assume B(9, −3) divides the segment joining A(7, −5) and C(13, 1) in the ratio k : 1. Find k from the x-coordinate.",
    "A(7, −5) மற்றும் C(13, 1)-ஐ இணைக்கும் கோட்டுத்துண்டை B(9, −3) ஆனது k : 1 என்ற விகிதத்தில் பிரிக்கிறது எனக் கருதி x-ஆயத்தொலைவிலிருந்து k காண்போம்."
  ],
  "g9-ch5-ex5.4-q7": [
    "AB is increased by 25% beyond B to C, so BC = 25% of AB = (1/4) AB. Hence AB : BC = 4 : 1, meaning B divides AC internally in the ratio 4 : 1.",
    "AB-இன் நீளம் B-க்கு அப்பால் C வரை 25% அதிகரிக்கிறது; எனவே BC = (25/100) AB = (1/4) AB. ஆகவே AB : BC = 4 : 1, அதாவது B ஆனது AC-ஐ 4 : 1 விகிதத்தில் உட்புறமாகப் பிரிக்கிறது."
  ],
  "g9-ch5-ex5.5-q1": [
    "Use the centroid formula G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).",
    "நடுக்கோட்டு மையம் G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3) என்ற சூத்திரத்தைப் பயன்படுத்துவோம்."
  ],
  "g9-ch5-ex5.5-q2": [
    "Let the third vertex be C(x, y). Equate the centroid of (3, −2), (5, 2), and (x, y) to (4, −2).",
    "மூன்றாவது முனைப்புள்ளி C(x, y) என்க. (3, −2), (5, 2), (x, y) ஆகியவற்றின் நடுக்கோட்டு மையத்தை (4, −2)-க்குச் சமப்படுத்துவோம்."
  ],
  "g9-ch5-ex5.5-q3": [
    "The median through A joins vertex A(−1, 3) to the mid-point D of the opposite side BC.",
    "A வழியே செல்லும் நடுக்கோடு AD, உச்சி A(−1, 3)-ஐயும் எதிர்ப்பக்கம் BC-இன் நடுப்புள்ளி D-ஐயும் இணைக்கும்."
  ],
  "g9-ch5-ex5.5-q4": [
    "Equate the centroid of (1, 2), (h, −3), (−4, k) to (5, −1) to find h and k.",
    "(1, 2), (h, −3), (−4, k) ஆகியவற்றின் நடுக்கோட்டு மையத்தை (5, −1)-க்குச் சமப்படுத்தி h மற்றும் k காண்க."
  ],
  "g9-ch5-ex5.5-q5": [
    "On the Euler line of a triangle, the centroid B divides the segment joining orthocentre A and circumcentre C internally in the ratio 2 : 1 (AB : BC = 2 : 1).",
    "ஒரு முக்கோணத்தின் ஆய்லரின் கோட்டில், நடுக்கோட்டு மையம் B ஆனது செங்கோட்டு மையம் A மற்றும் சுற்றுவட்ட மையம் C-ஐ இணைக்கும் கோட்டுத்துண்டை 2 : 1 என்ற விகிதத்தில் உட்புறமாகப் பிரிக்கும்."
  ],
  "g9-ch5-ex5.5-q6": [
    "First find the centroid G of △ABC with vertices A(3, 4), B(−2, −1), C(5, 3).",
    "முதலில் A(3, 4), B(−2, −1), C(5, 3) முனைகளைக் கொண்ட △ABC-இன் நடுக்கோட்டு மையம் G-ஐக் காண்க."
  ],
  "g9-ch5-ex5.5-q7": [
    "The centroid of a triangle coincides with the centroid of the triangle formed by joining the mid-points of its three sides.",
    "ஒரு முக்கோணத்தின் நடுக்கோட்டு மையமும், அதன் பக்கங்களின் நடுப்புள்ளிகளை இணைத்து உருவாகும் முக்கோணத்தின் நடுக்கோட்டு மையமும் ஒன்றே."
  ],
  "g9-ch5-ex5.6-q1": [
    "The y-coordinate measures vertical displacement from the horizontal axis. Start by thinking about where a point can be when that displacement is zero.",
    "y-ஆயத்தொலைவு கிடைமட்ட அச்சிலிருந்து உள்ள செங்குத்து இடப்பெயர்ச்சியைக் குறிக்கும். அந்த இடப்பெயர்ச்சி பூச்சியமாக இருந்தால் புள்ளி எங்கு அமையும் எனச் சிந்திக்கவும்."
  ],
  "g9-ch5-ex5.6-q2": [
    "Write the signs of x and y for (−5, 2) and (2, −5) separately. Match the sign pairs to the quadrant diagram in the same order.",
    "(−5, 2), (2, −5) ஆகிய புள்ளிகளின் x, y ஆயத்தொலைவுகளின் குறிகளைத் தனித்தனியாக எழுதுக. அதே வரிசையில் அவற்றைக் காற்பகுதி வரைபடத்துடன் ஒப்பிடுக."
  ],
  "g9-ch5-ex5.6-q3": [
    "Plot O, A, B and C and join them in the given order. Start by comparing the x-coordinates at the ends of AB and CO to see how those two sides run.",
    "O, A, B, C புள்ளிகளைக் குறித்து, கொடுக்கப்பட்ட வரிசையில் இணைக்கவும். AB, CO ஆகிய பக்கங்களின் திசையை அறிய, அவற்றின் முனைகளிலுள்ள x-ஆயத்தொலைவுகளை முதலில் ஒப்பிடுக."
  ],
  "g9-ch5-ex5.6-q4": [
    "Mark the fourth quadrant on a sketch. Write the required signs of x and y, then check all five points against that sign pattern.",
    "ஒரு வரைபடத்தில் நான்காம் காற்பகுதியைக் குறிக்கவும். அப்பகுதிக்குரிய x, y ஆயத்தொலைவுகளின் குறிகளை எழுதி, ஐந்து புள்ளிகளின் குறிகளையும் அவற்றுடன் ஒப்பிடுக."
  ],
  "g9-ch5-ex5.6-q5": [
    "Write the ordinate 4 in the second position of an ordered pair. Use the point’s position on the y-axis to decide what belongs in the first position.",
    "வரிசைச் சோடியின் இரண்டாம் இடத்தில் y-ஆயத்தொலைவான 4-ஐ எழுதுக. புள்ளி y-அச்சில் இருப்பதைப் பயன்படுத்தி முதல் இடத்தில் வர வேண்டிய ஆயத்தொலைவை முடிவு செய்க."
  ],
  "g9-ch5-ex5.6-q6": [
    "Find the coordinate differences by setting up 1 − 2 for x and 4 − 3 for y. Substitute both differences into the distance formula. Leave the expression unsimplified.",
    "x-ஆயத்தொலைவுகளின் வேறுபாட்டை 1 − 2 எனவும் y-ஆயத்தொலைவுகளின் வேறுபாட்டை 4 − 3 எனவும் எழுதுக. இரு வேறுபாடுகளையும் தொலைவு வாய்ப்பாட்டில் பிரதியிடுக. கோவையைச் சுருக்க வேண்டாம்."
  ],
  "g9-ch5-ex5.6-q7": [
    "Use the x-axis condition for C. Set its second coordinate equal to zero. Stop before solving for a.",
    "C புள்ளி x-அச்சில் இருப்பதைப் பயன்படுத்துக. அதன் இரண்டாம் ஆயத்தொலைவைப் பூச்சியத்திற்குச் சமப்படுத்துக. a-வின் மதிப்பை இப்போது காண வேண்டாம்."
  ],
  "g9-ch5-ex5.6-q8": [
    "Equal ordered pairs have equal corresponding coordinates. Match x + 2 with 5 first, then match the two second coordinates.",
    "சமமான வரிசைச் சோடிகளில் ஒத்த ஆயத்தொலைவுகள் சமம். முதலில் x + 2 ஐ 5 உடனும், பின்னர் இரு சோடிகளின் இரண்டாம் ஆயத்தொலைவுகளையும் சமப்படுத்துக."
  ],
  "g9-ch5-ex5.6-q9": [
    "A point of Q₂ ∩ Q₃ would have to belong to both quadrants. Compare the signs required of its y-coordinate in the two quadrants.",
    "Q₂ ∩ Q₃ இல் உள்ள புள்ளி இரண்டு காற்பகுதிகளிலும் இருக்க வேண்டும். இரு காற்பகுதிகளிலும் அதன் y-ஆயத்தொலைவுக்கு வேண்டிய குறிகளை ஒப்பிடுக."
  ],
  "g9-ch5-ex5.6-q10": [
    "Write the origin as (0, 0). Set up the x- and y-coordinate differences from the origin to (5, −1) before squaring them in the distance formula.",
    "ஆதிப்புள்ளியை (0, 0) என எழுதுக. தொலைவு வாய்ப்பாட்டில் வர்க்கம் காணும் முன், ஆதிப்புள்ளியிலிருந்து (5, −1) வரையிலான x, y ஆயத்தொலைவுகளின் வேறுபாடுகளை எழுதுக."
  ],
  "g9-ch5-ex5.6-q11": [
    "Write PC : CQ as 2 : 1. In the internal section formula, start with the x-coordinate by multiplying Q’s x-coordinate by 2 and P’s by 1.",
    "PC : CQ என்ற விகிதத்தை 2 : 1 என எழுதுக. உட்புறப் பிரிவு வாய்ப்பாட்டில் முதலில் Q-வின் x-ஆயத்தொலைவை 2 ஆலும், P-யின் x-ஆயத்தொலைவை 1 ஆலும் பெருக்குக."
  ],
  "g9-ch5-ex5.6-q12": [
    "Start with the x-coordinate of the midpoint P. Set the average of −4 and −2 equal to the first coordinate of P before working on the y-coordinate.",
    "நடுப்புள்ளி P-யின் x-ஆயத்தொலைவில் தொடங்குக. y-ஆயத்தொலைவைக் கவனிக்கும் முன், −4 மற்றும் −2 இன் சராசரியை P-யின் முதல் ஆயத்தொலைவுடன் சமப்படுத்துக."
  ],
  "g9-ch5-ex5.6-q13": [
    "Keep the ratio in the order PQ : QR. Find the magnitudes of the horizontal changes from P to Q and from Q to R using their x-coordinates.",
    "விகிதத்தை PQ : QR என்ற வரிசையில் வைத்துக்கொள்க. x-ஆயத்தொலைவுகளைப் பயன்படுத்தி P-லிருந்து Q வரையிலும், Q-லிருந்து R வரையிலும் உள்ள கிடைமட்ட மாற்றங்களின் அளவுகளைக் காண்க."
  ],
  "g9-ch5-ex5.6-q14": [
    "Use the centre as the midpoint of the diameter. Set the average of the known and unknown x-coordinates equal to −3, the centre’s x-coordinate.",
    "வட்டத்தின் மையத்தை விட்டத்தின் நடுப்புள்ளியாக எடுத்துக்கொள்க. தெரிந்த மற்றும் தெரியாத முனைகளின் x-ஆயத்தொலைவுகளின் சராசரியை மையத்தின் x-ஆயத்தொலைவான −3 உடன் சமப்படுத்துக."
  ],
  "g9-ch5-ex5.6-q15": [
    "Let the division ratio of AB be m : n. Write only the y-coordinate part of the internal section formula using b₁ and b₂, and set it equal to zero at the x-axis.",
    "AB பிரிக்கப்படும் விகிதத்தை m : n என்க. b₁, b₂ ஆகியவற்றைப் பயன்படுத்தி உட்புறப் பிரிவு வாய்ப்பாட்டின் y-ஆயத்தொலைவை மட்டும் எழுதி, x-அச்சில் அதைப் பூச்சியத்திற்குச் சமப்படுத்துக."
  ],
  "g9-ch5-ex5.6-q16": [
    "Start with the y-coordinate of the crossing point. In the internal section formula, substitute the two endpoint ordinates 4 and −7 and set the crossing point’s ordinate to zero.",
    "சந்திப்புப் புள்ளியின் y-ஆயத்தொலைவில் தொடங்குக. உட்புறப் பிரிவு வாய்ப்பாட்டில் முனைகளின் y-ஆயத்தொலைவுகளான 4, −7 ஐப் பிரதியிட்டு, சந்திப்புப் புள்ளியின் y-ஆயத்தொலைவைப் பூச்சியமாகக் கொள்ளவும்."
  ],
  "g9-ch5-ex5.6-q17": [
    "Start with the midpoint (3, 4) of AB. Use twice its x-coordinate to write an equation for the sum of the x-coordinates of A and B.",
    "AB இன் நடுப்புள்ளியான (3, 4) இல் தொடங்குக. அதன் x-ஆயத்தொலைவின் இரு மடங்கைப் பயன்படுத்தி A, B ஆகியவற்றின் x-ஆயத்தொலைவுகளின் கூடுதலுக்கான சமன்பாட்டை எழுதுக."
  ],
  "g9-ch5-ex5.6-q18": [
    "Group −a with −3a for the x-coordinate, and 2b with −4b for the y-coordinate. Set up a separate average for each pair.",
    "x-ஆயத்தொலைவுக்கு −a, −3a ஆகியவற்றையும், y-ஆயத்தொலைவுக்கு 2b, −4b ஆகியவற்றையும் சோடியாக்குக. ஒவ்வொரு சோடிக்கும் தனித்தனியாகச் சராசரியை அமைக்கவும்."
  ],
  "g9-ch5-ex5.6-q19": [
    "The crossing is on the y-axis. Set up the x-coordinate part of the internal section formula using −5 and 2, and set the crossing point’s x-coordinate to zero.",
    "சந்திப்புப் புள்ளி y-அச்சில் உள்ளது. −5, 2 ஆகியவற்றைப் பயன்படுத்தி உட்புறப் பிரிவு வாய்ப்பாட்டின் x-ஆயத்தொலைவை எழுதி, சந்திப்புப் புள்ளியின் x-ஆயத்தொலைவைப் பூச்சியமாகக் கொள்ளவும்."
  ],
  "g9-ch5-ex5.6-q20": [
    "Pair the first and third vertices as one diagonal and the second and fourth as the other. Use the shared midpoint to equate the two x-coordinate averages.",
    "முதல் மற்றும் மூன்றாம் முனைகளை ஒரு மூலைவிட்டத்தின் முனைகளாகவும், இரண்டாம் மற்றும் நான்காம் முனைகளை மற்றொரு மூலைவிட்டத்தின் முனைகளாகவும் எடுத்துக்கொள்க. பொது நடுப்புள்ளியைப் பயன்படுத்தி x-ஆயத்தொலைவுகளின் இரு சராசரிகளையும் சமப்படுத்துக."
  ],
  "c10-1-ex1-1-q1-i": [
    "In A × B, take each member of A first and pair it with both members of B.",
    "A-இன் ஒவ்வொரு உறுப்பையும் முதலிடத்திலும் B-இன் உறுப்புகளை இரண்டாமிடத்திலும் இணைக்கவும்."
  ],
  "c10-1-ex1-1-q1-ii": [
    "Both sets are identical, containing p and q.",
    "A, B இரண்டும் ஒரே கணம்; அவற்றின் உறுப்புகள் p, q."
  ],
  "c10-1-ex1-1-q1-iii": [
    "B is the empty set and has no members.",
    "B வெற்றுக் கணம்; அதில் உறுப்புகள் இல்லை."
  ],
  "c10-1-ex1-1-q2": [
    "List the prime numbers less than 10 (1 is not prime).",
    "10-ஐவிடச் சிறிய பகா எண்கள் 2, 3, 5, 7; 1 பகா எண் அல்ல."
  ],
  "c10-1-ex1-1-q3": [
    "In B × A, every first coordinate belongs to B.",
    "B × A-இல் முதலுறுப்புகள் B கணத்தைச் சேர்ந்தவை."
  ],
  "c10-1-ex1-1-q4": [
    "First find the Cartesian square of A.",
    "முதலில் A × A-ஐக் காண்க."
  ],
  "c10-1-ex1-1-q5": [
    "Find the two intersections used on the left-hand side.",
    "இடப்பக்கத்திலுள்ள இரண்டு பொதுக்கணங்களைக் காண்க."
  ],
  "c10-1-ex1-1-q6-i": [
    "Convert the set-builder expressions to roster form.",
    "கணங்களை உறுப்புப் பட்டியலாக எழுதவும்."
  ],
  "c10-1-ex1-1-q6-ii": [
    "Write the three sets in roster form.",
    "மூன்று கணங்களின் உறுப்புகளை எழுதவும்."
  ],
  "c10-1-ex1-1-q6-iii": [
    "Write the sets explicitly and form A ∪ B.",
    "கணங்களையும் A ∪ B-யையும் எழுதவும்."
  ],
  "c10-1-ex1-1-q7-i": [
    "Write each set; 2 is the only even prime number.",
    "மூன்று கணங்களையும் உறுப்புப் பட்டியலாக எழுதவும்; 2 மட்டுமே இரட்டைப் பகா எண்."
  ],
  "c10-1-ex1-1-q7-ii": [
    "Write the three sets and remove the even prime 2 from B.",
    "B-இல் இருந்து C-இன் 2 என்ற உறுப்பை நீக்கவும்."
  ],
  "c10-1-1-2-q1": [
    "A relation from A to B must be a subset of A×B: each first coordinate belongs to A and each second belongs to B.",
    "A இலிருந்து B க்கான உறவு A×B இன் உட்கணமாக இருக்க வேண்டும். ஒவ்வொரு சோடியிலும் முதல் உறுப்பு A இலும் இரண்டாம் உறுப்பு B இலும் இருக்க வேண்டும்."
  ],
  "c10-1-1-2-q2": [
    "The pair (x,y) belongs to R when y is the square of x, with both entries in A.",
    "x, y இரண்டும் A இல் இருந்து y என்பது x இன் வர்க்கமாக இருந்தால் (x,y) என்ற சோடி R இல் அமையும்."
  ],
  "c10-1-1-2-q3": [
    "Write down every allowed x value.",
    "x எடுக்கக்கூடிய மதிப்புகள் அனைத்தையும் எழுதுக."
  ],
  "c10-1-1-2-q4": [
    "For (i), solve y=x/2 and retain only permitted integer y.",
    "(i) y=x/2. கொடுக்கப்பட்ட கணத்திலுள்ள முழு மதிப்புகளை மட்டும் எடுத்துக்கொள்க."
  ],
  "c10-1-1-2-q5": [
    "The first coordinate is salary and the second coordinate is employee; do not reverse the order.",
    "வரிசைச் சோடியில் முதல் உறுப்பு ஊதியம், இரண்டாம் உறுப்பு பணியாளர். இந்த வரிசையைக் கடைப்பிடிக்கவும்."
  ],
  "c10-1-1-3-q1": [
    "A natural number x can be any positive integer.",
    "இயல் எண் x எந்த மிகை முழு எண்ணாகவும் இருக்கலாம்."
  ],
  "c10-1-1-3-q2": [
    "Evaluate f(x)=x²+1 at every input of X.",
    "X இன் ஒவ்வொரு உறுப்பிற்கும் f(x)=x²+1 இன் மதிப்பைக் காண்க."
  ],
  "c10-1-1-3-q3": [
    "Start from the given formula and substitute the chosen input wherever x appears.",
    "கொடுக்கப்பட்ட சார்பில் x உள்ள இடங்களில் தேர்ந்தெடுத்த உள்ளீட்டைப் பிரதியிடுக."
  ],
  "c10-1-1-3-q4": [
    "Read the heights of the plotted points on Fig. 1.16.",
    "படம் 1.16 இல் கொடுக்கப்பட்ட புள்ளிகளின் உயரங்களைப் படிக்கவும்."
  ],
  "c10-1-1-3-q5": [
    "Substitute x+2 into the function.",
    "சார்பில் x க்குப் பதிலாக x+2 ஐப் பிரதியிடுக."
  ],
  "c10-1-1-3-q6": [
    "For (i), evaluate both function values first.",
    "(i) முதலில் f(0), f(1) ஆகியவற்றைக் காண்க."
  ],
  "c10-1-1-3-q7": [
    "Each cut-out square has side x; after folding the box height is x.",
    "வெட்டப்படும் ஒவ்வொரு சதுரத்தின் பக்கமும் x. மடித்த பின் பெட்டியின் உயரம் x."
  ],
  "c10-1-1-3-q8": [
    "Substitute x² into f.",
    "f என்ற சார்பில் x² ஐப் பிரதியிடுக."
  ],
  "c10-1-1-3-q9": [
    "Use distance=speed×time for constant speed.",
    "சீரான வேகத்தில் தொலைவு என்பது வேகத்தையும் காலத்தையும் பெருக்கினால் கிடைப்பது."
  ],
  "c10-1-1-3-q10": [
    "Each given forehand length appears with exactly one height.",
    "ஒவ்வொரு முன்னங்கை நீளத்திற்கும் ஒரே உயரம் கொடுக்கப்பட்டுள்ளது."
  ],
  "c10-1-1-4-q1": [
    "Apply the vertical-line test: any vertical line may meet the graph at most once.",
    "ஒவ்வொரு செங்குத்துக் கோடும் வரைபடத்தை அதிகபட்சம் ஓர் இடத்தில் மட்டுமே வெட்ட வேண்டும். அப்போதுதான் ஓர் உள்ளீட்டுக்கு ஒரே வெளியீடு இருக்கும்."
  ],
  "c10-1-1-4-q2": [
    "Apply f(x)=x/2−1 to each member of A.",
    "A இல் உள்ள ஒவ்வொரு எண்ணையும் சார்பின் விதியில் பிரதியிடுக."
  ],
  "c10-1-1-4-q3": [
    "Each ordered pair (x,y) defines an arrow x→y.",
    "ஒவ்வொரு (x,y) சோடிக்கும் x இலிருந்து y க்கு அம்பு வரைக."
  ],
  "c10-1-1-4-q4": [
    "Suppose f(a)=f(b); use the formula.",
    "இரண்டு உள்ளீடுகளுக்கு ஒரே பிம்பம் எனக் கொண்டு சார்பின் விதியைப் பயன்படுத்துக."
  ],
  "c10-1-1-4-q5": [
    "Set f(m)=f(n) for two natural inputs.",
    "m, n என்ற இரண்டு இயல் எண்களுக்கு f(m)=f(n) என்க."
  ],
  "c10-1-1-4-q6": [
    "Cube each input.",
    "உள்ளீடுகள் ஒவ்வொன்றின் கன மதிப்பைக் காண்க."
  ],
  "c10-1-1-4-q7": [
    "For (i), equality of outputs implies equality of inputs.",
    "முதல் சார்பில் இரண்டு பிம்பங்கள் சமம் எனில் உள்ளீடுகளும் சமம் எனக் காட்டுக."
  ],
  "c10-1-1-4-q8": [
    "To be onto, the two distinct inputs −1 and 1 must give the two different outputs 0 and 2.",
    "மேல் சார்பு என்பதால் −1 மற்றும் 1 இன் பிம்பங்கள் 0 மற்றும் 2 ஆக ஏதேனும் ஒரு வரிசையில் அமைய வேண்டும்."
  ],
  "c10-1-1-4-q9": [
    "For (i), 3>1, so choose the first branch.",
    "3 என்பது 1 ஐ விடப் பெரியதால் முதல் விதியைப் பயன்படுத்துக."
  ],
  "c10-1-1-4-q10": [
    "Use the first branch for x<2: evaluate −3,1 and −2.",
    "−3, 1, −2 ஆகியவை முதல் இடைவெளியில் உள்ளதால் முதல் விதியைப் பயன்படுத்துக."
  ],
  "c10-1-1-4-q11": [
    "Time is nonnegative and acceleration due to gravity g is positive.",
    "காலம் எதிர்மமாக இருக்காது. புவியீர்ப்பு முடுக்கமும் a வும் நேர்ம எண்கள்."
  ],
  "c10-1-1-4-q12": [
    "Use the conversion rule for the first three substitutions.",
    "முதல் மூன்று மதிப்புகளுக்கும் வெப்பநிலை மாற்ற விதியைப் பயன்படுத்துக."
  ],
  "c10-1-1-5-q1": [
    "Remember that (f∘g)(x)=f(g(x)) and (g∘f)(x)=g(f(x)); domain restrictions apply.",
    "ஒவ்வொரு சேர்ப்பிலும் உட்புறச் சார்பை முதலில் பயன்படுத்துக. சார்பகம் அனுமதிக்கும் மதிப்புகளையே எடுத்துக்கொள்க."
  ],
  "c10-1-1-5-q2": [
    "For (i), compute both compositions.",
    "(i) இரு சேர்ப்புகளையும் வரிசையாகக் கணக்கிடுக."
  ],
  "c10-1-1-5-q3": [
    "Apply f after g.",
    "முதலில் g ஐப் பயன்படுத்தி அதன் பிம்பத்தை f இல் பிரதியிடுக."
  ],
  "c10-1-1-5-q4": [
    "Compose g after f.",
    "f(a) ஐக் கண்டு அதன் மதிப்பை g இல் பிரதியிடுக."
  ],
  "c10-1-1-5-q5": [
    "Apply g to each value f(x). Every x in A is allowed because f maps A into B, the domain of g.",
    "ஒவ்வொரு f(x) மதிப்பையும் g சார்பில் பிரதியிடுக. f சார்பு A இன் மதிப்புகளை g இன் சார்பகமான B க்கு அனுப்புவதால் A இல் உள்ள எல்லா x மதிப்புகளும் பொருந்தும்."
  ],
  "c10-1-1-5-q6": [
    "Apply f to f(x) rather than multiplying f by itself.",
    "x க்குப் பதிலாக f(x) ஐச் சார்பின் விதியில் பிரதியிடுக."
  ],
  "c10-1-1-5-q7": [
    "The fifth power is strictly increasing on ℝ, so equal outputs imply equal inputs.",
    "ஐந்தாம் அடுக்கு மெய்யெண்களில் தொடர்ந்து அதிகரிக்கும். எனவே பிம்பங்கள் சமமெனில் உள்ளீடுகள் சமம்."
  ],
  "c10-1-1-5-q8": [
    "Associativity means apply h first, g second and f last on either side.",
    "இரு பக்கங்களிலும் முதலில் h, பின்னர் g, இறுதியில் f ஆகியவற்றைப் பயன்படுத்த வேண்டும்."
  ],
  "c10-1-1-5-q9": [
    "Let the linear rule have the form mx+c.",
    "நேரிய சார்பின் விதியை mx+c என எழுதுக."
  ],
  "c10-1-1-5-q10": [
    "Evaluate the circuit at a linear combination of inputs.",
    "உள்ளீட்டிற்கு at₁+bt₂ ஐப் பிரதியிட்டு சுற்றின் வெளியீட்டைக் காண்க."
  ],
  "c10-1-1-6-q1": [
    "The size of a Cartesian product equals the product of set sizes.",
    "கார்டீசியன் பெருக்கலில் உள்ள உறுப்புகளின் எண்ணிக்கை இரு கணங்களின் உறுப்பு எண்ணிக்கைகளின் பெருக்கற்பலன்."
  ],
  "c10-1-1-6-q2": [
    "Count distinct members in A∪C; p occurs in both sets.",
    "p இரு கணங்களிலும் இருப்பதால் சேர்ப்புக் கணத்தில் அதை ஒரு முறை மட்டுமே எண்ணுக."
  ],
  "c10-1-1-6-q3": [
    "Compare component sets: A is contained in B, and C is contained in D.",
    "A இன் உறுப்புகள் B இலும், C இன் உறுப்புகள் D இலும் உள்ளன."
  ],
  "c10-1-1-6-q4": [
    "Each relation is a subset of A×B, so the number of relations is a power of 2.",
    "A×B இன் ஒவ்வொரு உட்கணமும் ஓர் உறவு. எனவே உறவுகளின் எண்ணிக்கையை 2 இன் அடுக்காக எழுதுக."
  ],
  "c10-1-1-6-q5": [
    "List prime inputs below 13.",
    "13 ஐ விடச் சிறிய பகா எண்களைப் பட்டியலிடுக."
  ],
  "c10-1-1-6-q6": [
    "Equal pairs have equal first coordinates.",
    "முதல் ஆயத்தொலைகளைச் சமப்படுத்தி a ஐக் காண்க."
  ],
  "c10-1-1-6-q7": [
    "The Cartesian product has mn elements.",
    "கார்டீசியன் பெருக்கல் A×B இல் mn உறுப்புகள் உள்ளன."
  ],
  "c10-1-1-6-q8": [
    "For an identity function every ordered pair has equal coordinates.",
    "சமனிச் சார்பின் சோடி ஒவ்வொன்றிலும் இரு உறுப்புகளும் சமம்."
  ],
  "c10-1-1-6-q9": [
    "All four input elements map to four different outputs.",
    "நான்கு உள்ளீடுகளும் வெவ்வேறு நான்கு பிம்பங்களைத் தருகின்றன."
  ],
  "c10-1-1-6-q10": [
    "Substitute g(x) into f.",
    "f இன் விதியில் x க்குப் பதிலாக g(x) ஐப் பிரதியிடுக."
  ],
  "c10-1-1-6-q11": [
    "A bijection pairs each element of A with exactly one distinct element of B and covers B.",
    "இருபுறச் சார்பில் A இன் ஒவ்வொரு உறுப்புக்கும் B இல் தனித்த பிம்பம் உண்டு. B இன் எல்லா உறுப்புகளும் பிம்பங்களாக வரும்."
  ],
  "c10-1-1-6-q12": [
    "Read the possible outputs of g.",
    "g சார்பின் சோடிகளிலிருந்து அதன் பிம்பங்களைப் படிக்க."
  ],
  "c10-1-1-6-q13": [
    "Expand the product for real x,y.",
    "மெய்யெண்கள் x, y க்கு [f(x)f(y)]² ஐ விரிக்க."
  ],
  "c10-1-1-6-q14": [
    "Use the first two points to find slope α.",
    "முதல் இரண்டு புள்ளிகளைக் கொண்டு சாய்வு α ஐக் காண்க."
  ],
  "c10-1-1-6-q15": [
    "Expand both cubes.",
    "இரு கனக் கோவைகளையும் விரிக்க."
  ],
  "c10-1-1-unit-q1": [
    "Equate the first coordinates and rearrange.",
    "முதல் ஆயத்தொலைகளைச் சமப்படுத்தி அனைத்து உறுப்புகளையும் ஒரே பக்கம் கொண்டு வருக."
  ],
  "c10-1-1-unit-q2": [
    "Since n(A×A)=[n(A)]²=9, the set A contains 3 elements.",
    "A×A இன் உறுப்பு எண்ணிக்கை n(A) இன் வர்க்கம். இதிலிருந்து A இல் எத்தனை உறுப்புகள் எனக் காண்க."
  ],
  "c10-1-1-unit-q3": [
    "Input 0 lies in the x<1 branch.",
    "0 என்பது 1 ஐ விடச் சிறியது. எனவே இரண்டாம் விதியைப் பயன்படுத்துக."
  ],
  "c10-1-1-unit-q4": [
    "Factor each composite number and identify the largest prime factor.",
    "ஒவ்வொரு கூட்டு எண்ணையும் பகாக் காரணிகளாகப் பிரித்து மிகப் பெரிய பகாக் காரணியைத் தேர்ந்தெடுக்க."
  ],
  "c10-1-1-unit-q5": [
    "The innermost square root must have a nonnegative radicand.",
    "உட்புற வர்க்கமூலத்திற்குள் உள்ள கோவை குறையற்றதாக இருக்க வேண்டும்."
  ],
  "c10-1-1-unit-q6": [
    "Compose f with g first.",
    "முதலில் f∘g ஐக் காண்க."
  ],
  "c10-1-1-unit-q7": [
    "Compare the individual factors.",
    "முதல் உறுப்புகளுக்கான கணங்களையும் இரண்டாம் உறுப்புகளுக்கான கணங்களையும் தனித்தனியே ஒப்பிடுக."
  ],
  "c10-1-1-unit-q8": [
    "Let u=f(x)=(x−1)/(x+1). By definition f(u)=(u−1)/(u+1).",
    "u=f(x) என வைத்து f(u) இன் தொகுதி மற்றும் பகுதியில் u இன் மதிப்பைப் பிரதியிடுக."
  ],
  "c10-1-1-unit-q9": [
    "For (i), first evaluate g(1/2).",
    "முதலில் g(1/2) இன் மதிப்பைக் காண்க."
  ],
  "c10-1-1-unit-q10": [
    "For (i), the denominator must not be zero.",
    "முதல் பின்னத்தின் பகுதி பூச்சியமாகும் மதிப்பை நீக்குக."
  ],
  "c10-2-ex2-1-q1": [
    "Use the division algorithm. A remainder of 2 on division by 3 means the integer is 3 times its quotient plus 2.",
    "யூக்ளிடின் வகுத்தல் துணைத் தேற்றத்தைப் பயன்படுத்துக. ஒரு மிகை முழுவை 3 ஆல் வகுக்கும்போது மீதி 2 கிடைக்கிறது என்றால், அந்த எண் ஈவின் 3 மடங்குடன் 2 கூட்டிய வடிவில் இருக்கும்."
  ],
  "c10-2-ex2-1-q2": [
    "Divide the total number of flower pots by the number required in each row.",
    "மொத்த பூந்தொட்டிகளின் எண்ணிக்கையான 532-ஐ ஒரு வரிசையில் உள்ள 21 பூந்தொட்டிகளால் யூக்ளிடின் வகுத்தல் துணைத் தேற்றப்படி வகுக்கவும்."
  ],
  "c10-2-ex2-1-q3": [
    "Let the consecutive positive integers be n and n+1. Every integer is either even or odd.",
    "தொடர்ச்சியான இரு மிகை முழுக்களை n மற்றும் n+1 என்க. எந்தவொரு முழுவும் இரட்டை எண் அல்லது ஒற்றை எண்ணாக மட்டுமே இருக்கும்."
  ],
  "c10-2-ex2-1-q4": [
    "Write each positive integer using its quotient and the stated remainder. The quotients p, q and r are nonnegative integers.",
    "யூக்ளிடின் வகுத்தல் துணைத் தேற்றப்படி, கொடுக்கப்பட்ட மீதிகளைக் கொண்டு a, b, c ஆகியவற்றை எழுதவும். இங்கு ஈவுகள் p, q, r என்பன குறையற்ற முழுக்கள் ஆகும்."
  ],
  "c10-2-ex2-1-q5": [
    "Every integer n, including a negative integer or zero, is even or odd. Write it in one of these two forms with integer k.",
    "எந்தவொரு முழு n (மிகை முழு உட்பட, பூச்சியம் மற்றும் குறை முழுக்களும்) இரட்டை எண் அல்லது ஒற்றை எண்ணாக இருக்கும். k ஒரு முழு எனில், n-ஐ இந்த இரு வடிவங்களில் ஒன்றாக எழுதலாம்."
  ],
  "c10-2-ex2-1-q6": [
    "In each pair, repeatedly divide the larger number by the smaller. Replace the pair by the divisor and remainder until the remainder is zero. The last nonzero remainder is the HCF.",
    "ஒவ்வொரு சோடியிலும் பெரிய எண்ணைச் சிறிய எண்ணால் தொடர்ந்து வகுக்கவும். மீதி பூச்சியம் வரும் வரை, வகுக்கும் எண்ணையும் மீதியையும் புதிய சோடியாக மாற்றித் தொடரவும். கடைசி பூச்சியமற்ற மீதியே (அல்லது கடைசி வகுத்தியே) மீ.பொ.வ ஆகும்."
  ],
  "c10-2-ex2-1-q7": [
    "If a number divides each original number leaving remainder 12, it divides each number after subtracting 12.",
    "ஒரு எண் 1230 மற்றும் 1926 ஆகியவற்றை வகுக்கும்போது மீதி 12-ஐத் தருமானால், அந்த இரு எண்களிலிருந்தும் 12-ஐக் கழித்த பிறகு கிடைக்கும் எண்களை மீதியின்றி வகுக்கும்."
  ],
  "c10-2-ex2-1-q8": [
    "Find d using Euclid’s Division Algorithm. The last nonzero remainder is 4.",
    "யூக்ளிடின் வகுத்தல் வழிமுறையைப் பயன்படுத்தி 32 மற்றும் 60-ன் மீ.பொ.வ (d) காணவும். கடைசி பூச்சியமற்ற மீதி 4 ஆகும்."
  ],
  "c10-2-ex2-1-q9": [
    "Use the division algorithm for the original number n. Its quotient k is a nonnegative integer.",
    "அந்த மிகை முழுவை n என்க. யூக்ளிடின் வகுத்தல் துணைத் தேற்றப்படி n = 88k + 61 என எழுதலாம்; இங்கு k ஒரு குறையற்ற முழு ஆகும்."
  ],
  "c10-2-ex2-1-q10": [
    "Let the consecutive positive integers be n and n+1. Let d be their greatest positive common divisor.",
    "அடுத்தடுத்த இரு மிகை முழுக்களை n மற்றும் n+1 என்க. அவற்றின் மீப்பெரு பொது வகுத்தி (மீ.பொ.வ) d என்க."
  ],
  "c10-3-ex3-1-q1-i": [
    "Subtract the first equation x + y + z = 5 from the second equation 2x − y + z = 9 to eliminate z immediately.",
    "இரண்டாம் சமன்பாடு 2x − y + z = 9-இலிருந்து முதல் சமன்பாடு x + y + z = 5-ஐக் கழித்து z-ஐ உடனடியாக நீக்கவும்."
  ],
  "c10-4-ex4-1-q2": [
    "The girl and the lamp post both stand perpendicular to the ground, and the mirror gives equal reflection angles — use AA similarity to set up the height ratio.",
    "சிறுமியும் விளக்குக் கம்பமும் தரையில் செங்குத்தாக உள்ளதாலும் கண்ணாடியில் எதிரொளிப்புக் கோணங்கள் சமமாவதாலும் AA வடிவொத்த விகிதம் அமைக்கவும்."
  ],
  "c10-4-ex4-1-q3": [
    "Convert the stick’s shadow 400 cm to 4 m so all lengths share the same unit before equating height-to-shadow ratios of the similar triangles.",
    "அனைத்து அளவுகளும் ஒரே அலகில் இருக்க 400 செ.மீ நிழலை 4 மீ என மாற்றியபின் வடிவொத்த முக்கோணங்களின் உயர–நிழல் விகிதத்தைச் சமமாக்கவும்."
  ],
  "c10-8-ex8-1-q1-i": [
    "Scan the list to identify the largest value L and smallest value S; then compute Range = L − S and Coefficient of Range = (L − S)/(L + S).",
    "தரவுகளில் மிகப்பெரிய மதிப்பு L மற்றும் மிகச்சிறிய மதிப்பு S ஆகியவற்றைக் கண்டு வீச்சு L − S மற்றும் வீச்சுக்கெழு (L − S)/(L + S) கணக்கிடுக."
  ],
  "c10-8-ex8-1-q1-ii": [
    "Compare the decimal observations carefully to find L (maximum) and S (minimum), then substitute into L − S and (L − S)/(L + S).",
    "தசம மதிப்புகளைக் கவனமாக ஒப்பிட்டு L மற்றும் S-ஐக் கண்டறிந்து L − S மற்றும் (L − S)/(L + S) சூத்திரங்களில் பிரதியிடுக."
  ],
  "c10-8-ex8-1-q2": [
    "Use Range = L − S with Range = 36.8 and S = 13.4, then add S to the range to find the largest value L.",
    "வீச்சு = L − S சூத்திரத்தில் வீச்சு = 36.8 மற்றும் S = 13.4 எனப் பிரதியிட்டு மிகப்பெரிய மதிப்பு L-ஐக் காண்க."
  ],
  "c10-2-ex2-2-q1": [
    "Check the units digit of 4¹, 4², 4³, 4⁴ to spot the alternating pattern between odd and even powers of 4.",
    "4¹, 4², 4³, 4⁴ ஆகியவற்றின் ஒன்றாம் இலக்கங்களைக் கணக்கிட்டு ஒற்றை மற்றும் இரட்டை அடுக்குகளின் சுழற்சி முறையைக் கண்டறிக."
  ],
  "c10-2-ex2-2-q2": [
    "Since m and n are natural numbers (≥ 1), 2ⁿ × 5ᵐ always contains a factor of 2 × 5 = 10; think about what units digit every multiple of 10 must have.",
    "m, n இயல் எண்கள் (≥ 1) என்பதால் 2ⁿ × 5ᵐ-இல் குறைந்தது ஒரு 2 × 5 = 10 காரணி இருக்கும்; 10-இன் மடங்கின் கடைசி இலக்கம் என்னவாக இருக்கும் எனச் சிந்திக்கவும்."
  ],
  "c10-2-ex2-2-q3": [
    "Notice that both 252525 and 363636 are multiples of 10101; factor out 10101 first and then find the HCF of 25 and 36.",
    "252525 மற்றும் 363636 ஆகிய இரண்டும் 10101-இன் மடங்குகள்; முதலில் 10101-ஐப் பொதுவாக எடுத்து 25 மற்றும் 36-இன் மீ.பொ.வ காண்க."
  ],
  "c10-2-ex2-2-q4": [
    "Repeatedly divide 13824 by 2 until an odd quotient remains, then divide that quotient by 3 to read the exponents a and b.",
    "13824-ஐ ஒற்றை எண் கிடைக்கும்வரை 2-ஆல் தொடர்ந்து வகுத்து, மீதத்தை 3-ஆல் வகுத்து a மற்றும் b அடுக்குகளைக் காண்க."
  ],
  "c10-2-ex2-2-q5": [
    "Factorise 113400 completely into prime powers and arrange the prime bases in ascending order p₁ < p₂ < p₃ < p₄.",
    "113400-ஐப் பகா காரணிகளின் அடுக்குகளாக எழுதி, பகா அடிமானங்களை ஏறுவரிசையில் p₁ < p₂ < p₃ < p₄ என வரிசைப்படுத்துக."
  ],
  "c10-2-ex2-2-q6": [
    "Write the prime factorisations of 408 and 170; take minimum shared powers for HCF and maximum powers of all primes for LCM.",
    "408 மற்றும் 170-இன் பகா காரணிப்படுத்தலை எழுதி, மீ.பொ.வ-க்கு பொதுப் பகாக்களின் குறைந்த அடுக்குகளையும் மீ.சி.ம-க்கு உயர்ந்த அடுக்குகளையும் எடுக்கவும்."
  ],
  "c10-2-ex2-2-q7": [
    "Find the LCM of 24, 15, and 36 first, then divide the largest 6-digit number (999999) by that LCM and subtract the remainder.",
    "முதலில் 24, 15, 36 ஆகியவற்றின் மீ.சி.ம கண்டு, மிகப்பெரிய 6 இலக்க எண்ணான 999999-ஐ அந்த மீ.சி.ம-வால் வகுத்து மீதியைக் கழிக்கவும்."
  ],
  "c10-2-ex2-2-q8": [
    "Because the remainder is 7 in every case, find the LCM of 35, 56, and 91 first and then add 7.",
    "மூன்று எண்களாலும் வகுக்கும்போது ஒரே மீதி 7 கிடைப்பதால், முதலில் 35, 56, 91-இன் மீ.சி.ம கண்டு அதனுடன் 7-ஐக் கூட்டுக."
  ],
  "c10-2-ex2-2-q9": [
    "Compute the LCM of the integers 1 through 10 by taking the highest power of each prime (2, 3, 5, 7) that does not exceed 10.",
    "1 முதல் 10 வரையுள்ள எண்களின் மீ.சி.ம காண 10-க்கு உட்பட்ட 2, 3, 5, 7 ஆகிய பகா எண்களின் மிக உயர்ந்த அடுக்குகளைப் பெருக்கவும்."
  ],
  "c10-2-ex2-3-q5": [
    "A 24-hour interval returns to the same clock reading. Use a 24-hour clock before you add or subtract, and wrap at midnight if needed.",
    "24 மணி நேரம் கழித்து கடிகாரம் அதே நேரத்தைக் காட்டும். கூட்டுவதற்கும் கழிப்பதற்கும் முன் 24 மணி நேர முறைக்கு மாற்றுக. நள்ளிரவைக் கடந்தால் நாளின் தொடக்கத்திலிருந்து தொடர்க."
  ],
  "c10-2-ex2-3-q6": [
    "A 24-hour interval returns to the same clock reading. Use a 24-hour clock before you add or subtract, and wrap at midnight if needed.",
    "24 மணி நேரம் கழித்து கடிகாரம் அதே நேரத்தைக் காட்டும். கூட்டுவதற்கும் கழிப்பதற்கும் முன் 24 மணி நேர முறைக்கு மாற்றுக. நள்ளிரவைக் கடந்தால் நாளின் தொடக்கத்திலிருந்து தொடர்க."
  ],
  "c10-2-ex2-3-q7": [
    "A complete week returns to the original weekday. For the weekday alone, count only the days left after whole weeks.",
    "ஒரு முழு வாரம் கழித்து அதே கிழமை மீண்டும் வரும். கிழமையை மட்டும் அறிய, முழு வாரங்களுக்குப் பின் மீதமுள்ள நாள்களை எண்ணுக."
  ],
  "c10-2-ex2-3-q10": [
    "Compute arrival on one clock first. Then subtract the stated time difference once to convert that same arrival instant to London time.",
    "முதலில் ஒரே நேர மண்டலத்தில் வருகை நேரத்தைக் கணக்கிடுக. பிறகு அதே வருகை நேரத்தை இலண்டன் நேரமாக மாற்ற, கொடுக்கப்பட்ட நேர வேறுபாட்டை ஒருமுறை கழிக்கவும்."
  ],
  "c10-2-ex2-4-q1": [
    "A sequence can change by addition, multiplication, or a position rule. Test a proposed rule on all the displayed steps before continuing it.",
    "ஒரு தொடர்வரிசை கூட்டல், பெருக்கல் அல்லது உறுப்பு நிலையைக் கொண்ட விதிப்படி அமையலாம். அடுத்த உறுப்பை எழுதுமுன், கொடுக்கப்பட்ட எல்லா உறுப்புகளுக்கும் விதி பொருந்துகிறதா எனப் பார்க்கவும்."
  ],
  "c10-2-ex2-5-q4": [
    "The first term is already the starting position. To reach position n, add the common difference exactly n−1 times.",
    "முதல் உறுப்பே தொடக்க நிலை. n-ஆம் உறுப்பை அடையப் பொது வித்தியாசத்தை n−1 முறை மட்டுமே கூட்ட வேண்டும்."
  ],
  "c10-2-ex2-5-q5": [
    "The first term is already the starting position. To reach position n, add the common difference exactly n−1 times.",
    "முதல் உறுப்பே தொடக்க நிலை. n-ஆம் உறுப்பை அடையப் பொது வித்தியாசத்தை n−1 முறை மட்டுமே கூட்ட வேண்டும்."
  ],
  "c10-2-ex2-5-q6": [
    "Count the endpoint positions as well as the gaps. An even number of terms has two central positions. An odd number has one.",
    "இடைவெளிகளுடன் முனை உறுப்புகளையும் கணக்கில் கொள்க. உறுப்புகளின் எண்ணிக்கை இரட்டையெனில் இரு நடு உறுப்புகள். ஒற்றையெனில் ஒரு நடு உறுப்பு."
  ],
  "c10-2-ex2-5-q7": [
    "The first term is already the starting position. To reach position n, add the common difference exactly n−1 times.",
    "முதல் உறுப்பே தொடக்க நிலை. n-ஆம் உறுப்பை அடையப் பொது வித்தியாசத்தை n−1 முறை மட்டுமே கூட்ட வேண்டும்."
  ],
  "c10-2-ex2-5-q9": [
    "The difference between two terms equals the number of gaps between their positions times the common difference. Subtract the positions to count the gaps.",
    "இரு உறுப்புகளின் வித்தியாசம், அவற்றின் நிலைகளுக்கு இடையேயான இடைவெளிகளின் எண்ணிக்கையையும் பொதுவித்தியாசத்தையும் பெருக்கக் கிடைக்கும். நிலையெண்களைக் கழித்து இடைவெளிகளை எண்ணுக."
  ],
  "c10-2-ex2-5-q10": [
    "The first term is already the starting position. To reach position n, add the common difference exactly n−1 times.",
    "முதல் உறுப்பே தொடக்க நிலை. n-ஆம் உறுப்பை அடையப் பொது வித்தியாசத்தை n−1 முறை மட்டுமே கூட்ட வேண்டும்."
  ],
  "c10-2-ex2-5-q11": [
    "The outer terms lie equally far on either side of the middle position. Their positive and negative offsets cancel when added.",
    "நடு உறுப்பிலிருந்து இருபுறமும் சம எண்ணிக்கையிலான இடைவெளியில் முனை உறுப்புகள் உள்ளன. அவற்றின் நேர்ம, எதிர்ம விலகல்களைக் கூட்டினால் அவை நீங்கும்."
  ],
  "c10-2-ex2-5-q12": [
    "Express both terms in the ratio using the first term and common difference. Cross multiplication turns the ratio into an equation between those two unknowns.",
    "விகிதத்திலுள்ள இரு உறுப்புகளையும் முதல் உறுப்பு, பொதுவித்தியாசம் மூலம் எழுதுக. குறுக்குப் பெருக்கல் அவ்விகிதத்தை இரு தெரியாத மதிப்புகளைக் கொண்ட சமன்பாடாக மாற்றும்."
  ],
  "c10-2-ex2-5-q13": [
    "Two sums of equal length contain equally many copies of the starting term. Subtracting those sums eliminates that unknown and leaves the daily change.",
    "சம எண்ணிக்கையிலான உறுப்புகளைக் கொண்ட இரு கூடுதல்களிலும் தொடக்க உறுப்பு அதே எண்ணிக்கையில் இடம்பெறும். கூடுதல்களைக் கழித்தால் தொடக்க உறுப்பு நீங்கி, தினசரி மாற்றம் மட்டும் எஞ்சும்."
  ],
  "c10-2-ex2-5-q14": [
    "Monthly savings equal income minus expenses. Since both grow by fixed amounts each year, subtract their increases to obtain the yearly change in savings.",
    "மாதச் சேமிப்பு என்பது வருமானத்திலிருந்து செலவைக் கழித்த தொகை. இரண்டும் ஆண்டுதோறும் நிலையான தொகைகளால் உயர்வதால், அந்த உயர்வுகளைக் கழித்து சேமிப்பின் ஆண்டு மாற்றத்தைக் காணலாம்."
  ],
  "c10-2-ex2-6-q1": [
    "Pair the first and last terms, then the second and second-last. Each pair has the same sum, so the average of the first and last gives the average of all terms.",
    "முதல் உறுப்பைக் கடைசி உறுப்புடனும், இரண்டாம் உறுப்பைக் கடைசியிலிருந்து இரண்டாம் உறுப்புடனும் இணைக்கவும். ஒவ்வொரு சோடியின் கூடுதலும் சமம். எனவே முதல், கடைசி உறுப்புகளின் சராசரியே எல்லா உறுப்புகளின் சராசரி."
  ],
  "c10-2-ex2-6-q2": [
    "The number of terms is a count. After solving the equation from the series sum, keep the positive whole-number solution.",
    "உறுப்புகளின் எண்ணிக்கை ஒரு எண்ணிக்கை மதிப்பு. தொடரின் கூடுதலிலிருந்து கிடைக்கும் சமன்பாட்டைத் தீர்த்தபின், நேர்ம முழு எண்ணாக உள்ள தீர்வை எடுத்துக்கொள்க."
  ],
  "c10-2-ex2-6-q5": [
    "The difference between two terms equals the number of gaps between their positions times the common difference. Subtract the positions to count the gaps.",
    "இரு உறுப்புகளின் வித்தியாசம், அவற்றின் நிலைகளுக்கு இடையேயான இடைவெளிகளின் எண்ணிக்கையையும் பொதுவித்தியாசத்தையும் பெருக்கக் கிடைக்கும். நிலையெண்களைக் கழித்து இடைவெளிகளை எண்ணுக."
  ],
  "c10-2-ex2-6-q6": [
    "Count the odd terms using the last term 2n−1. The sum is n². For example, adding each new odd number extends a square by one row and one column.",
    "கடைசி ஒற்றை உறுப்பு 2n−1 என்பதால் உறுப்புகளின் எண்ணிக்கையைப் பெறலாம். கூடுதல் n². ஒவ்வொரு புதிய ஒற்றை எண்ணையும் சேர்க்கும்போது ஒரு வரிசையும் ஒரு நிரலும் சேர்ந்து சதுரம் பெரிதாகிறது."
  ],
  "c10-2-ex2-6-q7": [
    "Summing every integer in the interval and then removing the sum of its multiples of four counts each permitted integer once.",
    "இடைவெளியில் உள்ள எல்லா முழு எண்களையும் கூட்டி, அதிலிருந்து நான்கின் மடங்குகளின் கூடுதலைக் கழிக்கவும். அனுமதிக்கப்பட்ட ஒவ்வொரு எண்ணும் ஒருமுறை மட்டும் கணக்கிடப்படும்."
  ],
  "c10-2-ex2-6-q8": [
    "Pair the first and last terms, then the second and second-last. Each pair has the same sum, so the average of the first and last gives the average of all terms.",
    "முதல் உறுப்பைக் கடைசி உறுப்புடனும், இரண்டாம் உறுப்பைக் கடைசியிலிருந்து இரண்டாம் உறுப்புடனும் இணைக்கவும். ஒவ்வொரு சோடியின் கூடுதலும் சமம். எனவே முதல், கடைசி உறுப்புகளின் சராசரியே எல்லா உறுப்புகளின் சராசரி."
  ],
  "c10-2-ex2-6-q9": [
    "The number of terms is a count. After solving the equation from the series sum, keep the positive whole-number solution.",
    "உறுப்புகளின் எண்ணிக்கை ஒரு எண்ணிக்கை மதிப்பு. தொடரின் கூடுதலிலிருந்து கிடைக்கும் சமன்பாட்டைத் தீர்த்தபின், நேர்ம முழு எண்ணாக உள்ள தீர்வை எடுத்துக்கொள்க."
  ],
  "c10-2-ex2-6-q10": [
    "Pair the first and last terms, then the second and second-last. Each pair has the same sum, so the average of the first and last gives the average of all terms.",
    "முதல் உறுப்பைக் கடைசி உறுப்புடனும், இரண்டாம் உறுப்பைக் கடைசியிலிருந்து இரண்டாம் உறுப்புடனும் இணைக்கவும். ஒவ்வொரு சோடியின் கூடுதலும் சமம். எனவே முதல், கடைசி உறுப்புகளின் சராசரியே எல்லா உறுப்புகளின் சராசரி."
  ],
  "c10-2-ex2-7-q2": [
    "Each gap means one multiplication by the ratio. The power of the ratio counts gaps between the known position and the requested position.",
    "ஒவ்வொரு இடைவெளிக்கும் பொதுவிகிதத்தால் ஒருமுறை பெருக்க வேண்டும். தெரிந்த நிலையிலிருந்து கேட்ட நிலைவரை உள்ள இடைவெளிகளைப் பொதுவிகிதத்தின் அடுக்கு குறிக்கிறது."
  ],
  "c10-2-ex2-7-q3": [
    "Each gap means one multiplication by the ratio. The power of the ratio counts gaps between the known position and the requested position.",
    "ஒவ்வொரு இடைவெளிக்கும் பொதுவிகிதத்தால் ஒருமுறை பெருக்க வேண்டும். தெரிந்த நிலையிலிருந்து கேட்ட நிலைவரை உள்ள இடைவெளிகளைப் பொதுவிகிதத்தின் அடுக்கு குறிக்கிறது."
  ],
  "c10-2-ex2-7-q4": [
    "For nonzero neighbouring terms, equating the two consecutive ratios and cross multiplying gives the square of the middle term. Check the resulting terms in the original ratio condition.",
    "அடுத்தடுத்த உறுப்புகள் பூச்சியமற்றவை எனில், அவற்றின் இரு விகிதங்களைச் சமப்படுத்திக் குறுக்குப் பெருக்கும்போது நடு உறுப்பின் வர்க்கம் கிடைக்கும். கிடைத்த உறுப்புகளை முதலில் கொடுத்த விகித நிபந்தனையில் சரிபார்க்கவும்."
  ],
  "c10-2-ex2-7-q5": [
    "Compare the last term to the first. Their ratio is a power of the common ratio, and its exponent counts the gaps, which is one fewer than the number of terms.",
    "கடைசி உறுப்பை முதல் உறுப்பால் வகுக்கவும். கிடைக்கும் விகிதம் பொதுவிகிதத்தின் ஓர் அடுக்கு. அந்த அடுக்கு இடைவெளிகளை எண்ணுவதால், உறுப்புகளின் எண்ணிக்கையைவிட ஒன்று குறைவாக இருக்கும்."
  ],
  "c10-2-ex2-7-q6": [
    "The terms are three positions apart. Their quotient cancels the first-term factor and leaves exactly three multiplications by the common ratio.",
    "இரு உறுப்புகளுக்கும் இடையில் மூன்று இடைவெளிகள் உள்ளன. அவற்றை வகுக்கும்போது முதல் உறுப்புக் காரணி நீங்கும். பொதுவிகிதத்தின் மூன்று காரணிகள் மட்டும் எஞ்சும்."
  ],
  "c10-2-ex2-7-q7": [
    "Each gap means one multiplication by the ratio. The power of the ratio counts gaps between the known position and the requested position.",
    "ஒவ்வொரு இடைவெளிக்கும் பொதுவிகிதத்தால் ஒருமுறை பெருக்க வேண்டும். தெரிந்த நிலையிலிருந்து கேட்ட நிலைவரை உள்ள இடைவெளிகளைப் பொதுவிகிதத்தின் அடுக்கு குறிக்கிறது."
  ],
  "c10-2-ex2-7-q8": [
    "Equal additive gaps in the exponents become equal multiplicative ratios for powers of the same positive base.",
    "ஒரே நேர்ம அடிமானத்தின் அடுக்குகளில் சமமான கூட்டல் வித்தியாசங்கள் இருந்தால், அந்த அடுக்குகளின் மதிப்புகளுக்கிடையில் சமமான பெருக்கல் விகிதங்கள் கிடைக்கும்."
  ],
  "c10-2-ex2-7-q11": [
    "Apply the percentage to the current value each year. This repeats multiplication by one fixed factor, and the starting value comes before the first change.",
    "ஒவ்வோர் ஆண்டும் அப்போதுள்ள மதிப்பிற்குச் சதவீதத்தைப் பயன்படுத்தவும். இதனால் ஒரே காரணியால் மீண்டும் மீண்டும் பெருக்குகிறோம். முதல் மாற்றத்திற்கு முன் தொடக்க மதிப்பு உள்ளது."
  ],
  "c10-2-ex2-8-q2": [
    "Multiplying the finite sum by the ratio and subtracting cancels the middle terms. The formula with a denominator applies when the ratio differs from 1.",
    "முடிவுறு கூடுதலைப் பொதுவிகிதத்தால் பெருக்கிக் கழிக்கும்போது இடைப்பட்ட உறுப்புகள் நீங்கும். பொதுவிகிதம் 1 அல்லாதபோது வகுத்தல் உள்ள சூத்திரத்தைப் பயன்படுத்தலாம்."
  ],
  "c10-2-ex2-8-q3": [
    "Multiplying the finite sum by the ratio and subtracting cancels the middle terms. The formula with a denominator applies when the ratio differs from 1.",
    "முடிவுறு கூடுதலைப் பொதுவிகிதத்தால் பெருக்கிக் கழிக்கும்போது இடைப்பட்ட உறுப்புகள் நீங்கும். பொதுவிகிதம் 1 அல்லாதபோது வகுத்தல் உள்ள சூத்திரத்தைப் பயன்படுத்தலாம்."
  ],
  "c10-2-ex2-8-q4": [
    "The higher powers of the ratio approach zero only when its absolute value is less than one. Check this condition before taking the infinite sum.",
    "பொதுவிகிதத்தின் தனிமதிப்பு ஒன்றைவிடக் குறைந்தால் அதன் அடுக்குகள் பூச்சியத்தை நெருங்கும். முடிவிலாத் தொடரின் கூடுதலைக் காணும்முன் இந்நிபந்தனையைச் சரிபார்க்கவும்."
  ],
  "c10-2-ex2-8-q5": [
    "The higher powers of the ratio approach zero only when its absolute value is less than one. Check this condition before taking the infinite sum.",
    "பொதுவிகிதத்தின் தனிமதிப்பு ஒன்றைவிடக் குறைந்தால் அதன் அடுக்குகள் பூச்சியத்தை நெருங்கும். முடிவிலாத் தொடரின் கூடுதலைக் காணும்முன் இந்நிபந்தனையைச் சரிபார்க்கவும்."
  ],
  "c10-2-ex2-8-q7": [
    "Compare the last term to the first. Their ratio is a power of the common ratio, and its exponent counts the gaps, which is one fewer than the number of terms.",
    "கடைசி உறுப்பை முதல் உறுப்பால் வகுக்கவும். கிடைக்கும் விகிதம் பொதுவிகிதத்தின் ஓர் அடுக்கு. அந்த அடுக்கு இடைவெளிகளை எண்ணுவதால், உறுப்புகளின் எண்ணிக்கையைவிட ஒன்று குறைவாக இருக்கும்."
  ],
  "c10-2-ex2-9-q2": [
    "The sum of the cubes of the first positive integers equals the square of their ordinary sum. If working backward, take the positive square root for that ordinary sum.",
    "முதல் மிகை முழு எண்களின் கனங்களின் கூடுதல், அந்த எண்களின் சாதாரண கூடுதலின் வர்க்கமாகும். பின்னோக்கிக் கணக்கிடும்போது அந்தக் கூடுதலுக்கு நேர்ம வர்க்கமூலத்தை எடுத்துக்கொள்ள வேண்டும்."
  ],
  "c10-2-ex2-9-q3": [
    "The sum of the cubes of the first positive integers equals the square of their ordinary sum. If working backward, take the positive square root for that ordinary sum.",
    "முதல் மிகை முழு எண்களின் கனங்களின் கூடுதல், அந்த எண்களின் சாதாரண கூடுதலின் வர்க்கமாகும். பின்னோக்கிக் கணக்கிடும்போது அந்தக் கூடுதலுக்கு நேர்ம வர்க்கமூலத்தை எடுத்துக்கொள்ள வேண்டும்."
  ],
  "c10-2-ex2-9-q4": [
    "The sum of the cubes of the first positive integers equals the square of their ordinary sum. If working backward, take the positive square root for that ordinary sum.",
    "முதல் மிகை முழு எண்களின் கனங்களின் கூடுதல், அந்த எண்களின் சாதாரண கூடுதலின் வர்க்கமாகும். பின்னோக்கிக் கணக்கிடும்போது அந்தக் கூடுதலுக்கு நேர்ம வர்க்கமூலத்தை எடுத்துக்கொள்ள வேண்டும்."
  ],
  "c10-2-ex2-9-q5": [
    "The sum of the cubes of the first positive integers equals the square of their ordinary sum. If working backward, take the positive square root for that ordinary sum.",
    "முதல் மிகை முழு எண்களின் கனங்களின் கூடுதல், அந்த எண்களின் சாதாரண கூடுதலின் வர்க்கமாகும். பின்னோக்கிக் கணக்கிடும்போது அந்தக் கூடுதலுக்கு நேர்ம வர்க்கமூலத்தை எடுத்துக்கொள்ள வேண்டும்."
  ],
  "c10-2-ex2-9-q6": [
    "Subtract the sum ending just before the required starting index from the sum ending at the final index. The initial terms cancel completely.",
    "தேவையான தொடக்க நிலைக்கு முந்தைய உறுப்புவரை உள்ள கூடுதலை, இறுதி உறுப்புவரை உள்ள கூடுதலிலிருந்து கழிக்கவும். தொடக்கத்திற்கு முன் உள்ள எல்லா உறுப்புகளும் நீங்கும்."
  ],
  "c10-2-ex2-10-q1": [
    "A remainder must fit below one full copy of the divisor. This gives a unique quotient and remainder, and zero is allowed for exact division.",
    "மீதி வகுப்பியைவிடச் சிறியதாக இருக்க வேண்டும். இதனால் ஒரு தனித்த ஈவும் மீதியும் கிடைக்கின்றன. முழுமையாக வகுபட்டால் மீதி பூச்சியமாகலாம்."
  ],
  "c10-2-ex2-10-q2": [
    "Numbers with the same remainder have cubes with the same remainder. Checking the complete set of residues is therefore enough.",
    "ஒரே மீதியைக் கொண்ட எண்களின் கனங்களும் ஒரே மீதியைக் கொடுக்கும். எனவே சாத்தியமான எல்லா மீதிகளையும் ஒருமுறை பரிசோதித்தால் போதும்."
  ],
  "c10-2-ex2-10-q3": [
    "The highest common factor divides both quantities. Dividing both by it leaves coprime quotients, confirming that no larger common factor remains.",
    "மீப்பெரு பொது வகுத்தி இரு அளவுகளையும் வகுக்கும். இரண்டையும் அதனால் வகுத்தபின் கிடைக்கும் எண்கள் சார்பகா எண்களாக இருந்தால் பெரிய பொது வகுத்தி எஞ்சவில்லை."
  ],
  "c10-2-ex2-10-q4": [
    "Factor the number into primes first. An exponent counts the number of occurrences of its prime factor, including an unwritten exponent of one.",
    "முதலில் எண்ணைப் பகாக் காரணிகளாகப் பிரிக்கவும். ஓர் அடுக்கு, அதற்குரிய பகா காரணி எத்தனை முறை வருகிறது என்பதைக் குறிக்கும். எழுதப்படாத ஒன்றாம் அடுக்கையும் எண்ணுக."
  ],
  "c10-2-ex2-10-q5": [
    "A common multiple needs every prime power demanded by any input. Taking the highest required power of each prime gives the smallest positive common multiple.",
    "பொது மடங்கில் கொடுக்கப்பட்ட எந்த எண்ணுக்கும் தேவையான பகா அடுக்குகள் இருக்க வேண்டும். ஒவ்வொரு பகா எண்ணிற்கும் மிக உயர்ந்த தேவையான அடுக்கை எடுத்தால் மிகச்சிறிய மிகைப் பொது மடங்கு கிடைக்கும்."
  ],
  "c10-2-ex2-10-q7": [
    "A recurrence uses terms already known. Record each new result before moving to the next position, so you use the correct two predecessors.",
    "மீளுறவுச் சூத்திரம் ஏற்கெனவே தெரிந்த உறுப்புகளைப் பயன்படுத்துகிறது. அடுத்த நிலைக்குச் செல்லும்முன் புதிய மதிப்பை எழுதினால் அதற்கு முந்தைய சரியான இரு உறுப்புகளைப் பயன்படுத்தலாம்."
  ],
  "c10-2-ex2-10-q8": [
    "The difference between any term and the first is a multiple of four. A proposed value must therefore leave the same remainder as the first term.",
    "எந்த உறுப்பிற்கும் முதல் உறுப்பிற்கும் இடையேயான வித்தியாசம் நான்கின் மடங்கு. எனவே கொடுக்கப்பட்ட மதிப்பு முதல் உறுப்பின் அதே மீதியைக் கொடுக்க வேண்டும்."
  ],
  "c10-2-ex2-10-q9": [
    "The first term is already the starting position. To reach position n, add the common difference exactly n−1 times.",
    "முதல் உறுப்பே தொடக்க நிலை. n-ஆம் உறுப்பை அடையப் பொது வித்தியாசத்தை n−1 முறை மட்டுமே கூட்ட வேண்டும்."
  ],
  "c10-2-ex2-10-q10": [
    "The outer terms lie equally far on either side of the middle position. Their positive and negative offsets cancel when added.",
    "நடு உறுப்பிலிருந்து இருபுறமும் சம எண்ணிக்கையிலான இடைவெளியில் முனை உறுப்புகள் உள்ளன. அவற்றின் நேர்ம, எதிர்ம விலகல்களைக் கூட்டினால் அவை நீங்கும்."
  ],
  "c10-2-ex2-10-q11": [
    "The number of terms is a count. After solving the equation from the series sum, keep the positive whole-number solution.",
    "உறுப்புகளின் எண்ணிக்கை ஒரு எண்ணிக்கை மதிப்பு. தொடரின் கூடுதலிலிருந்து கிடைக்கும் சமன்பாட்டைத் தீர்த்தபின், நேர்ம முழு எண்ணாக உள்ள தீர்வை எடுத்துக்கொள்க."
  ],
  "c10-2-ex2-10-q12": [
    "Multiplying the finite sum by the ratio and subtracting cancels the middle terms. The formula with a denominator applies when the ratio differs from 1.",
    "முடிவுறு கூடுதலைப் பொதுவிகிதத்தால் பெருக்கிக் கழிக்கும்போது இடைப்பட்ட உறுப்புகள் நீங்கும். பொதுவிகிதம் 1 அல்லாதபோது வகுத்தல் உள்ள சூத்திரத்தைப் பயன்படுத்தலாம்."
  ],
  "c10-2-ex2-10-q14": [
    "Choosing every sixth position means making exactly six equal jumps between chosen terms. Their successive difference is therefore constant.",
    "ஒவ்வோர் ஆறாம் நிலையையும் தேர்ந்தெடுக்கும்போது தேர்ந்தெடுத்த இரு உறுப்புகளுக்கிடையில் ஆறு சம இடைவெளிகள் உண்டு. எனவே தேர்ந்த உறுப்புகளின் அடுத்தடுத்த வித்தியாசம் நிலையானது."
  ],
  "c10-2-ex2-5-q1-ii": [
    "Always subtract the earlier term from the later term. Matching one gap is insufficient. All consecutive differences must be the same.",
    "பின் உறுப்பிலிருந்து முன் உறுப்பைக் கழிக்கவும். ஒரே ஒரு வித்தியாசத்தைப் பார்த்தால் போதாது. அடுத்தடுத்த எல்லா உறுப்புகளின் வித்தியாசங்களும் சமமாக இருக்க வேண்டும்."
  ],
  "c10-2-ex2-5-q1-iii": [
    "Always subtract the earlier term from the later term. Matching one gap is insufficient. All consecutive differences must be the same.",
    "பின் உறுப்பிலிருந்து முன் உறுப்பைக் கழிக்கவும். ஒரே ஒரு வித்தியாசத்தைப் பார்த்தால் போதாது. அடுத்தடுத்த எல்லா உறுப்புகளின் வித்தியாசங்களும் சமமாக இருக்க வேண்டும்."
  ],
  "c10-2-ex2-5-q1-iv": [
    "Always subtract the earlier term from the later term. Matching one gap is insufficient. All consecutive differences must be the same.",
    "பின் உறுப்பிலிருந்து முன் உறுப்பைக் கழிக்கவும். ஒரே ஒரு வித்தியாசத்தைப் பார்த்தால் போதாது. அடுத்தடுத்த எல்லா உறுப்புகளின் வித்தியாசங்களும் சமமாக இருக்க வேண்டும்."
  ],
  "c10-2-ex2-5-q2-i": [
    "Start with the given first term. Adding the same signed difference at each step generates the progression, even when the values decrease.",
    "கொடுக்கப்பட்ட முதல் உறுப்பிலிருந்து தொடங்குக. ஒவ்வொரு படியிலும் பொதுவித்தியாசத்தை அதன் குறியுடன் கூட்டினால், மதிப்புகள் குறைந்தாலும் அதே கூட்டுத் தொடர்வரிசை கிடைக்கும்."
  ],
  "c10-2-ex2-5-q2-ii": [
    "Start with the given first term. Adding the same signed difference at each step generates the progression, even when the values decrease.",
    "கொடுக்கப்பட்ட முதல் உறுப்பிலிருந்து தொடங்குக. ஒவ்வொரு படியிலும் பொதுவித்தியாசத்தை அதன் குறியுடன் கூட்டினால், மதிப்புகள் குறைந்தாலும் அதே கூட்டுத் தொடர்வரிசை கிடைக்கும்."
  ],
  "c10-2-ex2-7-q1-i": [
    "Divide each later term by the preceding nonzero term. The ratios must agree, including their signs. A constant difference tests a different kind of progression.",
    "பின் உறுப்பை அதற்கு முந்தைய பூச்சியமற்ற உறுப்பால் வகுக்கவும். விகிதங்களும் அவற்றின் குறிகளும் ஒன்றாக இருக்க வேண்டும். பொதுவித்தியாசம் என்பது வேறு வகைத் தொடருக்கான சோதனை."
  ],
  "c10-2-ex2-7-q1-ii": [
    "Divide each later term by the preceding nonzero term. The ratios must agree, including their signs. A constant difference tests a different kind of progression.",
    "பின் உறுப்பை அதற்கு முந்தைய பூச்சியமற்ற உறுப்பால் வகுக்கவும். விகிதங்களும் அவற்றின் குறிகளும் ஒன்றாக இருக்க வேண்டும். பொதுவித்தியாசம் என்பது வேறு வகைத் தொடருக்கான சோதனை."
  ],
  "c10-2-ex2-7-q1-iii": [
    "Divide each later term by the preceding nonzero term. The ratios must agree, including their signs. A constant difference tests a different kind of progression.",
    "பின் உறுப்பை அதற்கு முந்தைய பூச்சியமற்ற உறுப்பால் வகுக்கவும். விகிதங்களும் அவற்றின் குறிகளும் ஒன்றாக இருக்க வேண்டும். பொதுவித்தியாசம் என்பது வேறு வகைத் தொடருக்கான சோதனை."
  ],
  "c10-2-ex2-7-q1-iv": [
    "Divide each later term by the preceding nonzero term. The ratios must agree, including their signs. A constant difference tests a different kind of progression.",
    "பின் உறுப்பை அதற்கு முந்தைய பூச்சியமற்ற உறுப்பால் வகுக்கவும். விகிதங்களும் அவற்றின் குறிகளும் ஒன்றாக இருக்க வேண்டும். பொதுவித்தியாசம் என்பது வேறு வகைத் தொடருக்கான சோதனை."
  ],
  "c10-2-ex2-7-q1-vi": [
    "Divide each later term by the preceding nonzero term. The ratios must agree, including their signs. A constant difference tests a different kind of progression.",
    "பின் உறுப்பை அதற்கு முந்தைய பூச்சியமற்ற உறுப்பால் வகுக்கவும். விகிதங்களும் அவற்றின் குறிகளும் ஒன்றாக இருக்க வேண்டும். பொதுவித்தியாசம் என்பது வேறு வகைத் தொடருக்கான சோதனை."
  ],
  "c10-2-ex2-3-q1-i": [
    "Write each number as a multiple of the divisor plus a remainder. The multiples contribute zero to the new remainder.",
    "ஒவ்வொரு எண்ணையும் வகுப்பியின் மடங்கும் மீதியும் சேர்ந்த வடிவில் எழுதுக. வகுப்பியின் மடங்குகள் புதிய மீதியில் எந்த மாற்றமும் செய்யாது."
  ],
  "c10-2-ex2-3-q1-ii": [
    "Reduce 78 modulo 5 first, then find the smallest positive integer x that makes the remainder equal to 3 modulo 5.",
    "முதலில் 78-ஐ 5-ஆல் வகுத்து மீதியைக் கண்டு, கூட்டும்போது மட்டு 5-இல் 3 வரும் மிகச்சிறிய மிகை முழு எண் x-ஐத் தீர்மானிக்கவும்."
  ],
  "c10-2-ex2-3-q1-iii": [
    "Find the remainder of 89 divided by 4 first, then choose the least positive integer x so (x + 3) leaves that same remainder modulo 4.",
    "முதலில் 89-ஐ 4-ஆல் வகுத்து வரும் மீதியைக் கண்டு, (x + 3) அதே மீதியைத் தரும் மிகச்சிறிய மிகை முழு எண் x-ஐக் காண்க."
  ],
  "c10-2-ex2-3-q1-iv": [
    "Reduce 96 modulo 5 first; since x/7 must be an integer, write x = 7k and solve k ≡ 96 (mod 5) for the least positive k.",
    "முதலில் 96-ஐ மட்டு 5-இல் சுருக்குக; x/7 முழு எண்ணாக இருக்க x = 7k எனக் கொண்டு k ≡ 96 (மட்டு 5) நிறைவு செய்யும் சிறிய மிகை k காண்க."
  ],
  "c10-2-ex2-3-q1-v": [
    "Notice that 5 ≡ −1 (mod 6), so replace 5x with −x modulo 6 to find the least positive residue for x.",
    "5 ≡ −1 (மட்டு 6) என்பதால் 5x-க்குப் பதிலாக −x என மாற்றி மட்டு 6-இல் x-இன் மிகச்சிறிய மிகை மதிப்பைக் காண்க."
  ],
  "c10-2-ex2-3-q2": [
    "Since x ≡ 13 (mod 17), substitute 13 directly for x inside 7x − 3 and reduce the result modulo 17.",
    "x ≡ 13 (மட்டு 17) என்பதால் 7x − 3-இல் x-க்குப் பதிலாக 13-ஐப் பிரதியிட்டு மட்டு 17-இல் சுருக்குக."
  ],
  "c10-2-ex2-3-q3": [
    "Replace 5 with −1 modulo 6 to rewrite 5x ≡ 4 (mod 6) as −x ≡ 4 (mod 6), then add 6 to get the least positive solution.",
    "மட்டு 6-இல் 5 ≡ −1 என்பதால் 5x ≡ 4 என்பதை −x ≡ 4 (மட்டு 6) என மாற்றி 6-ஐக் கூட்டி மிகை மதிப்பைக் காண்க."
  ],
  "c10-2-ex2-3-q4": [
    "Rewrite as 3x ≡ 2 (mod 11) and multiply both sides by the modular inverse of 3 modulo 11 (since 3 × 4 = 12 ≡ 1 mod 11).",
    "3x ≡ 2 (மட்டு 11) என எழுதி, 3 × 4 = 12 ≡ 1 (மட்டு 11) என்பதால் இருபுறமும் 4-ஆல் பெருக்கி x-ஐக் காண்க."
  ],
  "c10-2-ex2-3-q8": [
    "Since 9 ≡ 2 (mod 7), replace 9ⁿ with 2ⁿ modulo 7 and factor out 2ⁿ to check divisibility by 7.",
    "9 ≡ 2 (மட்டு 7) என்பதால் 9ⁿ-க்குப் பதிலாக 2ⁿ என மாற்றி 2ⁿ-ஐப் பொதுவாக எடுத்து 7-ஆல் வகுபடும் எனக் காட்டுக."
  ],
  "c10-2-ex2-3-q9": [
    "When a small power has remainder 1, every power of that block also has remainder 1. Split the exponent into complete blocks and a leftover power.",
    "ஒரு சிறிய அடுக்கின் மீதி 1 எனில், அந்த அடுக்கை மீண்டும் மீண்டும் பெருக்கினாலும் மீதி 1. அடுக்கை முழுத் தொகுதிகளாகவும் எஞ்சிய அடுக்காகவும் பிரிக்கவும்."
  ],
  "c10-2-ex2-4-q2-i": [
    "The subscript gives the input position. Replace every occurrence of n with that position before doing arithmetic.",
    "கீழ்க்குறியீடு உறுப்பின் நிலையைக் குறிக்கிறது. கணக்கிடுவதற்கு முன் எல்லா இடங்களிலும் n-க்குப் பதிலாக அந்த நிலையெண்ணைப் பிரதியிடுக."
  ],
  "c10-2-ex2-4-q2-ii": [
    "An odd number of factors equal to −1 gives −1 and an even number gives +1. Work out the sign before multiplying by the other factor.",
    "−1 ஐ ஒற்றை எண்ணிக்கையில் பெருக்கினால் −1 கிடைக்கும். இரட்டை எண்ணிக்கையில் பெருக்கினால் +1 கிடைக்கும். மற்ற காரணியால் பெருக்கும் முன் குறியைத் தீர்மானிக்கவும்."
  ],
  "c10-2-ex2-4-q2-iii": [
    "The subscript gives the input position. Replace every occurrence of n with that position before doing arithmetic.",
    "கீழ்க்குறியீடு உறுப்பின் நிலையைக் குறிக்கிறது. கணக்கிடுவதற்கு முன் எல்லா இடங்களிலும் n-க்குப் பதிலாக அந்த நிலையெண்ணைப் பிரதியிடுக."
  ],
  "c10-2-ex2-4-q3-i": [
    "Compare the terms with their position numbers. Check that the proposed formula reproduces the first term as well as the later displayed terms.",
    "உறுப்புகளை அவற்றின் நிலையெண்களுடன் ஒப்பிடுக. கண்ட விதி முதல் உறுப்பையும் அடுத்து கொடுக்கப்பட்ட உறுப்புகளையும் தருகிறதா எனச் சரிபார்க்கவும்."
  ],
  "c10-2-ex2-4-q3-ii": [
    "Compare the terms with their position numbers. Check that the proposed formula reproduces the first term as well as the later displayed terms.",
    "உறுப்புகளை அவற்றின் நிலையெண்களுடன் ஒப்பிடுக. கண்ட விதி முதல் உறுப்பையும் அடுத்து கொடுக்கப்பட்ட உறுப்புகளையும் தருகிறதா எனச் சரிபார்க்கவும்."
  ],
  "c10-2-ex2-4-q3-iii": [
    "The first term is already the starting position. To reach position n, add the common difference exactly n−1 times.",
    "முதல் உறுப்பே தொடக்க நிலை. n-ஆம் உறுப்பை அடையப் பொது வித்தியாசத்தை n−1 முறை மட்டுமே கூட்ட வேண்டும்."
  ],
  "c10-2-ex2-4-q4-i": [
    "The subscript gives the input position. Replace every occurrence of n with that position before doing arithmetic.",
    "கீழ்க்குறியீடு உறுப்பின் நிலையைக் குறிக்கிறது. கணக்கிடுவதற்கு முன் எல்லா இடங்களிலும் n-க்குப் பதிலாக அந்த நிலையெண்ணைப் பிரதியிடுக."
  ],
  "c10-2-ex2-4-q4-ii": [
    "A minus sign before a bracket changes the sign of the complete value in the bracket. Keep it outside until the bracket is evaluated.",
    "அடைப்புக்குறிக்கு முன் உள்ள கழித்தல் குறி, அடைப்புக்குறிக்குள் கிடைக்கும் முழு மதிப்பின் குறியை மாற்றும். உள்ளே கணக்கிட்டு முடித்தபின் அதைப் பயன்படுத்துக."
  ],
  "c10-2-ex2-4-q5": [
    "Choose the formula by the parity of the position, not by whether the resulting term is odd or even.",
    "உறுப்பின் நிலையெண் ஒற்றையா இரட்டையா என்பதைப் பார்த்து சூத்திரத்தைத் தேர்ந்தெடுக்க வேண்டும். கிடைக்கும் உறுப்பின் மதிப்பை வைத்து சூத்திரத்தைத் தேர்ந்தெடுக்கக் கூடாது."
  ],
  "c10-2-ex2-4-q6": [
    "A recurrence uses terms already known. Record each new result before moving to the next position, so you use the correct two predecessors.",
    "மீளுறவுச் சூத்திரம் ஏற்கெனவே தெரிந்த உறுப்புகளைப் பயன்படுத்துகிறது. அடுத்த நிலைக்குச் செல்லும்முன் புதிய மதிப்பை எழுதினால் அதற்கு முந்தைய சரியான இரு உறுப்புகளைப் பயன்படுத்தலாம்."
  ],
  "c10-2-ex2-5-q1-i": [
    "Always subtract the earlier term from the later term. Matching one gap is insufficient. All consecutive differences must be the same.",
    "பின் உறுப்பிலிருந்து முன் உறுப்பைக் கழிக்கவும். ஒரே ஒரு வித்தியாசத்தைப் பார்த்தால் போதாது. அடுத்தடுத்த எல்லா உறுப்புகளின் வித்தியாசங்களும் சமமாக இருக்க வேண்டும்."
  ],
  "c10-2-ex2-5-q1-v": [
    "Always subtract the earlier term from the later term. Matching one gap is insufficient. All consecutive differences must be the same.",
    "பின் உறுப்பிலிருந்து முன் உறுப்பைக் கழிக்கவும். ஒரே ஒரு வித்தியாசத்தைப் பார்த்தால் போதாது. அடுத்தடுத்த எல்லா உறுப்புகளின் வித்தியாசங்களும் சமமாக இருக்க வேண்டும்."
  ],
  "c10-2-ex2-5-q2-iii": [
    "Start with the given first term. Adding the same signed difference at each step generates the progression, even when the values decrease.",
    "கொடுக்கப்பட்ட முதல் உறுப்பிலிருந்து தொடங்குக. ஒவ்வொரு படியிலும் பொதுவித்தியாசத்தை அதன் குறியுடன் கூட்டினால், மதிப்புகள் குறைந்தாலும் அதே கூட்டுத் தொடர்வரிசை கிடைக்கும்."
  ],
  "c10-2-ex2-5-q3-i": [
    "Use the formula at positions one and two and subtract in order. In an arithmetic progression that first difference is the same at every position.",
    "முதல், இரண்டாம் நிலைகளுக்குச் சூத்திரத்தைப் பயன்படுத்தி, இரண்டிலிருந்து முதலாவதைக் கழிக்கவும். கூட்டுத் தொடர்வரிசை முழுவதும் இந்த வித்தியாசமே இருக்கும்."
  ],
  "c10-2-ex2-5-q3-ii": [
    "Use the formula at positions one and two and subtract in order. In an arithmetic progression that first difference is the same at every position.",
    "முதல், இரண்டாம் நிலைகளுக்குச் சூத்திரத்தைப் பயன்படுத்தி, இரண்டிலிருந்து முதலாவதைக் கழிக்கவும். கூட்டுத் தொடர்வரிசை முழுவதும் இந்த வித்தியாசமே இருக்கும்."
  ],
  "c10-2-ex2-5-q8": [
    "The outer terms lie equally far on either side of the middle position. Their positive and negative offsets cancel when added.",
    "நடு உறுப்பிலிருந்து இருபுறமும் சம எண்ணிக்கையிலான இடைவெளியில் முனை உறுப்புகள் உள்ளன. அவற்றின் நேர்ம, எதிர்ம விலகல்களைக் கூட்டினால் அவை நீங்கும்."
  ],
  "c10-2-ex2-6-q1-iii": [
    "Subtract the first term from the last and divide by the common difference to count the gaps. Add one to include the starting term.",
    "கடைசி உறுப்பிலிருந்து முதல் உறுப்பைக் கழித்து பொதுவித்தியாசத்தால் வகுத்தால் இடைவெளிகளின் எண்ணிக்கை கிடைக்கும். முதல் உறுப்பையும் சேர்க்க அதனுடன் ஒன்றைக் கூட்டுக."
  ],
  "c10-2-ex2-6-q3": [
    "Pair the first and last terms, then the second and second-last. Each pair has the same sum, so the average of the first and last gives the average of all terms.",
    "முதல் உறுப்பைக் கடைசி உறுப்புடனும், இரண்டாம் உறுப்பைக் கடைசியிலிருந்து இரண்டாம் உறுப்புடனும் இணைக்கவும். ஒவ்வொரு சோடியின் கூடுதலும் சமம். எனவே முதல், கடைசி உறுப்புகளின் சராசரியே எல்லா உறுப்புகளின் சராசரி."
  ],
  "c10-2-ex2-6-q4": [
    "The sum of the first n terms differs from the sum through position n−1 by exactly the new term. Subtract the two sums before finding the difference between consecutive terms.",
    "முதல் n உறுப்புகளின் கூடுதலுக்கும் முதல் n−1 உறுப்புகளின் கூடுதலுக்கும் உள்ள வித்தியாசமே புதிய உறுப்பு. அடுத்தடுத்த உறுப்புகளை ஒப்பிடும்முன் இந்த இரு கூடுதல்களையும் கழிக்கவும்."
  ],
  "c10-2-ex2-6-q11": [
    "Pair the first and last terms, then the second and second-last. Each pair has the same sum, so the average of the first and last gives the average of all terms.",
    "முதல் உறுப்பைக் கடைசி உறுப்புடனும், இரண்டாம் உறுப்பைக் கடைசியிலிருந்து இரண்டாம் உறுப்புடனும் இணைக்கவும். ஒவ்வொரு சோடியின் கூடுதலும் சமம். எனவே முதல், கடைசி உறுப்புகளின் சராசரியே எல்லா உறுப்புகளின் சராசரி."
  ],
  "c10-2-ex2-6-q12": [
    "Pair the first and last terms, then the second and second-last. Each pair has the same sum, so the average of the first and last gives the average of all terms.",
    "முதல் உறுப்பைக் கடைசி உறுப்புடனும், இரண்டாம் உறுப்பைக் கடைசியிலிருந்து இரண்டாம் உறுப்புடனும் இணைக்கவும். ஒவ்வொரு சோடியின் கூடுதலும் சமம். எனவே முதல், கடைசி உறுப்புகளின் சராசரியே எல்லா உறுப்புகளின் சராசரி."
  ],
  "c10-2-ex2-7-q1-v": [
    "Divide each later term by the preceding nonzero term. The ratios must agree, including their signs. A constant difference tests a different kind of progression.",
    "பின் உறுப்பை அதற்கு முந்தைய பூச்சியமற்ற உறுப்பால் வகுக்கவும். விகிதங்களும் அவற்றின் குறிகளும் ஒன்றாக இருக்க வேண்டும். பொதுவித்தியாசம் என்பது வேறு வகைத் தொடருக்கான சோதனை."
  ],
  "c10-2-ex2-7-q1-vii": [
    "Divide each later term by the preceding nonzero term. The ratios must agree, including their signs. A constant difference tests a different kind of progression.",
    "பின் உறுப்பை அதற்கு முந்தைய பூச்சியமற்ற உறுப்பால் வகுக்கவும். விகிதங்களும் அவற்றின் குறிகளும் ஒன்றாக இருக்க வேண்டும். பொதுவித்தியாசம் என்பது வேறு வகைத் தொடருக்கான சோதனை."
  ],
  "c10-2-ex2-7-q2-ii": [
    "Each gap means one multiplication by the ratio. The power of the ratio counts gaps between the known position and the requested position.",
    "ஒவ்வொரு இடைவெளிக்கும் பொதுவிகிதத்தால் ஒருமுறை பெருக்க வேண்டும். தெரிந்த நிலையிலிருந்து கேட்ட நிலைவரை உள்ள இடைவெளிகளைப் பொதுவிகிதத்தின் அடுக்கு குறிக்கிறது."
  ],
  "c10-2-ex2-7-q9": [
    "Writing the neighbours as the middle term divided and multiplied by the same ratio makes the ratio cancel in their product.",
    "நடு உறுப்பை ஒரே பொதுவிகிதத்தால் வகுத்தும் பெருக்கியும் அதன் இரு அண்டை உறுப்புகளை எழுதலாம். அவற்றைப் பெருக்கும்போது பொதுவிகிதம் நீங்கிவிடும்."
  ],
  "c10-2-ex2-7-q10": [
    "Apply the percentage to the current value each year. This repeats multiplication by one fixed factor, and the starting value comes before the first change.",
    "ஒவ்வோர் ஆண்டும் அப்போதுள்ள மதிப்பிற்குச் சதவீதத்தைப் பயன்படுத்தவும். இதனால் ஒரே காரணியால் மீண்டும் மீண்டும் பெருக்குகிறோம். முதல் மாற்றத்திற்கு முன் தொடக்க மதிப்பு உள்ளது."
  ],
  "c10-2-ex2-7-q12": [
    "Use the equal differences in the exponents and the relation y² = xz. For arbitrary real exponents, use positive bases so the real power laws are valid.",
    "அடுக்குகளின் சம வித்தியாசங்களையும் y² = xz என்ற தொடர்பையும் பயன்படுத்துக. அடுக்குகள் மெய்யெண்களாக இருக்கும்போது மெய்யெண் அடுக்கு விதிகள் பொருந்த நேர்ம அடிமானங்களைப் பயன்படுத்த வேண்டும்."
  ],
  "c10-2-ex2-8-q1-i": [
    "Multiplying the finite sum by the ratio and subtracting cancels the middle terms. The formula with a denominator applies when the ratio differs from 1.",
    "முடிவுறு கூடுதலைப் பொதுவிகிதத்தால் பெருக்கிக் கழிக்கும்போது இடைப்பட்ட உறுப்புகள் நீங்கும். பொதுவிகிதம் 1 அல்லாதபோது வகுத்தல் உள்ள சூத்திரத்தைப் பயன்படுத்தலாம்."
  ],
  "c10-2-ex2-8-q1-ii": [
    "Multiplying the finite sum by the ratio and subtracting cancels the middle terms. The formula with a denominator applies when the ratio differs from 1.",
    "முடிவுறு கூடுதலைப் பொதுவிகிதத்தால் பெருக்கிக் கழிக்கும்போது இடைப்பட்ட உறுப்புகள் நீங்கும். பொதுவிகிதம் 1 அல்லாதபோது வகுத்தல் உள்ள சூத்திரத்தைப் பயன்படுத்தலாம்."
  ],
  "c10-2-ex2-8-q6-i": [
    "After taking out the repeated digit as a factor, multiply the remaining run of ones by nine. The result is a difference involving a power of ten, which makes the separate sums easier.",
    "திரும்பத் திரும்ப வரும் இலக்கத்தைக் காரணியாகப் பிரித்தெடுக்கவும். எஞ்சிய ஒன்றுகளின் தொடரை ஒன்பதால் பெருக்கும்போது பத்தின் அடுக்கைக் கொண்ட ஒரு வித்தியாசம் கிடைக்கும். இதனால் கூடுதல்களைத் தனித்தனியாகக் கணக்கிடுவது எளிதாகும்."
  ],
  "c10-2-ex2-8-q6-ii": [
    "After taking out the repeated digit as a factor, multiply the remaining run of ones by nine. The result is a difference involving a power of ten, which makes the separate sums easier.",
    "திரும்பத் திரும்ப வரும் இலக்கத்தைக் காரணியாகப் பிரித்தெடுக்கவும். எஞ்சிய ஒன்றுகளின் தொடரை ஒன்பதால் பெருக்கும்போது பத்தின் அடுக்கைக் கொண்ட ஒரு வித்தியாசம் கிடைக்கும். இதனால் கூடுதல்களைத் தனித்தனியாகக் கணக்கிடுவது எளிதாகும்."
  ],
  "c10-2-ex2-8-q8": [
    "Multiplying the finite sum by the ratio and subtracting cancels the middle terms. The formula with a denominator applies when the ratio differs from 1.",
    "முடிவுறு கூடுதலைப் பொதுவிகிதத்தால் பெருக்கிக் கழிக்கும்போது இடைப்பட்ட உறுப்புகள் நீங்கும். பொதுவிகிதம் 1 அல்லாதபோது வகுத்தல் உள்ள சூத்திரத்தைப் பயன்படுத்தலாம்."
  ],
  "c10-2-ex2-8-q9": [
    "One cycle has three digits. Moving it one block to the right divides its value by 1000, which gives the ratio of the geometric series.",
    "ஒரு சுழற்சியில் மூன்று இலக்கங்கள் உள்ளன. ஓர் இலக்கத் தொகுதியை வலப்புறம் நகர்த்தும்போது அதன் மதிப்பு 1000 ஆல் வகுபடும். இதுவே பெருக்குத் தொடரின் பொதுவிகிதம்."
  ],
  "c10-2-ex2-8-q10": [
    "Multiplying by x−y makes the mixed terms cancel in each bracket. The separate power sums can then be evaluated, using the quotient form only when each denominator is nonzero.",
    "x−y ஆல் பெருக்கும்போது ஒவ்வோர் அடைப்புக்குறியிலும் கலப்பு உறுப்புகள் நீங்கும். பிறகு தனித்தனி அடுக்குக் கூடுதல்களைக் காணலாம். வகுத்தல் வடிவத்தைப் பயன்படுத்த அதன் பகுதி பூச்சியமாக இருக்கக் கூடாது."
  ],
  "c10-2-ex2-9-q1-i": [
    "Pair the numbers from opposite ends. Each pair has the same sum, which leads to the formula for the sum of the first n positive integers.",
    "எதிரெதிர் முனைகளிலுள்ள எண்களைச் சோடியாக இணைக்கவும். ஒவ்வொரு சோடியின் கூடுதலும் சமம். இதிலிருந்து முதல் n மிகை முழு எண்களின் கூடுதல் சூத்திரம் கிடைக்கிறது."
  ],
  "c10-2-ex2-9-q1-ii": [
    "Every term contains the same factor. Taking it outside the sum leaves consecutive natural numbers, to which the standard sum formula applies.",
    "ஒவ்வொரு உறுப்பிலும் ஒரே காரணி உள்ளது. அதை வெளியே எடுத்தால் அடுத்தடுத்த இயல் எண்கள் எஞ்சும். அவற்றுக்குப் பொதுவான கூடுதல் சூத்திரத்தைப் பயன்படுத்தலாம்."
  ],
  "c10-2-ex2-9-q1-iii": [
    "Subtract the sum ending just before the required starting index from the sum ending at the final index. The initial terms cancel completely.",
    "தேவையான தொடக்க நிலைக்கு முந்தைய உறுப்புவரை உள்ள கூடுதலை, இறுதி உறுப்புவரை உள்ள கூடுதலிலிருந்து கழிக்கவும். தொடக்கத்திற்கு முன் உள்ள எல்லா உறுப்புகளும் நீங்கும்."
  ],
  "c10-2-ex2-9-q1-iv": [
    "The square root of the last displayed square gives the last base and therefore the number of consecutive squares starting at 1².",
    "கடைசி வர்க்கத்தின் வர்க்கமூலமே அதன் அடிமானம். எனவே 1² முதல் உள்ள அடுத்தடுத்த வர்க்கங்களின் எண்ணிக்கையும் அதுவே."
  ],
  "c10-2-ex2-9-q1-v": [
    "Subtract the sum ending just before the required starting index from the sum ending at the final index. The initial terms cancel completely.",
    "தேவையான தொடக்க நிலைக்கு முந்தைய உறுப்புவரை உள்ள கூடுதலை, இறுதி உறுப்புவரை உள்ள கூடுதலிலிருந்து கழிக்கவும். தொடக்கத்திற்கு முன் உள்ள எல்லா உறுப்புகளும் நீங்கும்."
  ],
  "c10-2-ex2-9-q1-vi": [
    "Subtract the sum ending just before the required starting index from the sum ending at the final index. The initial terms cancel completely.",
    "தேவையான தொடக்க நிலைக்கு முந்தைய உறுப்புவரை உள்ள கூடுதலை, இறுதி உறுப்புவரை உள்ள கூடுதலிலிருந்து கழிக்கவும். தொடக்கத்திற்கு முன் உள்ள எல்லா உறுப்புகளும் நீங்கும்."
  ],
  "c10-2-ex2-9-q1-vii": [
    "Count the odd terms using the last term 2n−1. The sum is n². For example, adding each new odd number extends a square by one row and one column.",
    "கடைசி ஒற்றை உறுப்பு 2n−1 என்பதால் உறுப்புகளின் எண்ணிக்கையைப் பெறலாம். கூடுதல் n². ஒவ்வொரு புதிய ஒற்றை எண்ணையும் சேர்க்கும்போது ஒரு வரிசையும் ஒரு நிரலும் சேர்ந்து சதுரம் பெரிதாகிறது."
  ],
  "c10-2-ex2-9-q7-i": [
    "Expand both cubes for a general position. The highest-degree terms cancel, so summing the remaining pieces only needs the square, linear and constant sum formulas.",
    "பொது நிலையெண்ணுக்கு இரு கனங்களையும் விரிக்கவும். மிக உயர்ந்த படியுள்ள உறுப்புகள் நீங்கும். எஞ்சியவற்றைக் கூட்ட வர்க்க, நேரியல், மாறிலி உறுப்புகளுக்கான கூடுதல் சூத்திரங்கள் போதும்."
  ],
  "c10-2-ex2-9-q7-ii": [
    "Expand both cubes for a general position. The highest-degree terms cancel, so summing the remaining pieces only needs the square, linear and constant sum formulas.",
    "பொது நிலையெண்ணுக்கு இரு கனங்களையும் விரிக்கவும். மிக உயர்ந்த படியுள்ள உறுப்புகள் நீங்கும். எஞ்சியவற்றைக் கூட்ட வர்க்க, நேரியல், மாறிலி உறுப்புகளுக்கான கூடுதல் சூத்திரங்கள் போதும்."
  ],
  "c10-3-ex3-1-q1-ii": [
    "Substitute A = 1/x, B = 1/y, and C = 1/z (x, y, z ≠ 0) to turn the reciprocal equations into a standard linear system.",
    "x, y, z பகுதிகளில் உள்ளதால் A = 1/x, B = 1/y, C = 1/z எனப் பிரதியிட்டு நேரியல் சமன்பாட்டுத் தொகுப்பாக மாற்றித் தீர்க்கவும்."
  ],
  "c10-3-ex3-1-q1-iii": [
    "Equate adjacent pairs of the chained equality to form three independent linear equations in x, y, and z.",
    "தொடர் சமன்பாட்டின் அடுத்தடுத்த கோவைகளைச் சமமாக்கி x, y, z-இல் மூன்று தனித்தனி நேரியல் சமன்பாடுகளை அமைக்கவும்."
  ],
  "c10-4-ex4-1-q1-i": [
    "Add the sub-segments along AB and AC to get the full side lengths from vertex A, then compare the side ratios with the included angle ∠A.",
    "A-இலிருந்து முழுப் பக்க நீளங்கள் AB மற்றும் AC-ஐக் கூட்டி, பக்க விகிதங்களைப் பொதுக் கோணம் ∠A-உடன் ஒப்பிட்டு வடிவொத்த தன்மையைச் சோதிக்கவும்."
  ],
  "c10-4-ex4-1-q1-ii": [
    "Use the linear-pair angle sum 180° at point Q to find the interior angle of the triangle before testing AA similarity and solving for x.",
    "Q புள்ளியில் நேர்கோட்டுக் கோணங்களின் கூடுதல் 180° கொண்டு உள்கோணத்தைக் கண்டு, AA வடிவொத்த விதியால் x-ஐக் கணக்கிடுக."
  ],
  "c10-6-ex6-1-q2-i": [
    "Start from the left-hand side (1 − tan²θ)/(cot²θ − 1) and replace cot²θ with 1/tan²θ, then take a common denominator.",
    "இடப்பக்கம் (1 − tan²θ)/(cot²θ − 1)-இல் cot²θ = 1/tan²θ எனப் பிரதியிட்டுப் பொதுப் பகுதி எடுத்துச் சுருக்குக."
  ],
  "c10-8-ex8-1-q3": [
    "For continuous grouped intervals (400–450 up to 600–650), take L as the upper limit of the highest class and S as the lower limit of the lowest class.",
    "தொடர் பிரிவு இடைவெளிகளில் மிக உயர்ந்த பிரிவின் மேல் எல்லை L மற்றும் மிகக் குறைந்த பிரிவின் கீழ் எல்லை S எனக் கொண்டு L − S காண்க."
  ],
  "c10-8-ex8-1-q4": [
    "Find the mean of the 8 completed-page counts first, then compute the squared deviations (x − x̄)² to get the standard deviation.",
    "எட்டு மாணவர்கள் முடித்த பக்கங்களின் சராசரியை முதலில் கண்டு, விலக்கங்களின் வர்க்கங்கள் (x − x̄)² மூலம் திட்ட விலக்கம் கணக்கிடுக."
  ],
  "c10-8-ex8-1-q5": [
    "Count carefully — there are n = 9 wages; find their mean (₹300), compute ∑(x − x̄)²/9 for variance, and take its square root for standard deviation.",
    "மொத்தம் n = 9 ஊதியங்கள் உள்ளன; சராசரி கண்டு ∑(x − x̄)²/9 மூலம் மாறுபாட்டுக்கெழு (பரவற்படி) மற்றும் அதன் வர்க்கமூலமாகத் திட்ட விலக்கம் காண்க."
  ],
  "c10-8-ex8-1-q6": [
    "A 12-hour clock strikes 1 to 12 in each half-day (24 hours = two copies of 1..12); doubling every frequency leaves the standard deviation unchanged, so use √((n² − 1)/12) with n = 12.",
    "ஒரு நாளில் 1 முதல் 12 மணிகள் இருமுறை அடிப்பதால் நிகழ்வெண் இருமடங்கானாலும் திட்ட விலக்கம் மாறாது; n = 12 என √((n² − 1)/12) பயன்படுத்துக."
  ],
  "c10-8-ex8-1-q7": [
    "Apply the direct formula for the standard deviation of the first n natural numbers, σ = √((n² − 1)/12), with n = 21.",
    "முதல் n இயல் எண்களின் திட்ட விலக்க சூத்திரம் σ = √((n² − 1)/12)-இல் n = 21 எனப் பிரதியிட்டுக் கணக்கிடுக."
  ],
  "c10-8-ex8-1-q8": [
    "Adding or subtracting the same constant (5) from every observation shifts the mean by 5 but leaves every deviation (x − x̄) — and hence the standard deviation — unchanged.",
    "அனைத்துத் தரவுகளிலிருந்தும் ஒரே மாறிலி 5-ஐக் கழித்தால் சராசரியும் 5 குறையும்; எனவே விலக்கங்களும் திட்ட விலக்கமும் மாறாது."
  ],
  "c10-8-ex8-1-q9": [
    "Dividing every observation by 3 divides the standard deviation by 3, and the new variance is the square of the new standard deviation.",
    "ஒவ்வொரு தரவையும் 3-ஆல் வகுத்தால் திட்ட விலக்கமும் 3-ஆல் வகுபடும்; புதிய பரவற்படி புதிய திட்ட விலக்கத்தின் வர்க்கமாகும்."
  ],
  "c10-8-ex8-1-q10": [
    "Treat rainfall x and number of places f as a discrete frequency table; pick a convenient assumed mean A to compute d = x − A, ∑fd, and ∑fd².",
    "மழையளவு x மற்றும் இடங்களின் எண்ணிக்கை f கொண்டு ஊகச் சராசரி A தேர்வு செய்து d = x − A, ∑fd, ∑fd² வழியே திட்ட விலக்கம் காண்க."
  ],
  "c10-8-ex8-1-q11": [
    "Replace each age class interval with its midpoint x, then use the assumed-mean or step-deviation method with frequencies f.",
    "ஒவ்வொரு வயதுப் பிரிவுக்கும் நடுமதிப்பு x கண்டு, நிகழ்வெண் f-உடன் ஊகச் சராசரி அல்லது படி விலக்க முறையில் திட்ட விலக்கம் கணக்கிடுக."
  ],
  "c10-8-ex8-1-q12": [
    "Find the midpoint x of each diameter interval and apply the step-deviation formula σ = c × √(∑fd²/N − (∑fd/N)²) with class width c.",
    "ஒவ்வொரு விட்டப் பிரிவின் நடுமதிப்பு x கண்டு, பிரிவு அளவு c-உடன் படி விலக்க சூத்திரம் σ = c × √(∑fd²/N − (∑fd/N)²) பயன்படுத்துக."
  ],
  "c10-8-ex8-1-q13": [
    "Compute the midpoint x of each time interval (N = 50 students) and use the step-deviation method to keep the squared numbers small.",
    "ஒவ்வொரு காலப் பிரிவின் நடுமதிப்பு x கண்டு (N = 50), பெரிய எண்களைத் தவிர்க்க படி விலக்க முறையில் திட்ட விலக்கம் காண்க."
  ],
  "c10-8-ex8-1-q14": [
    "Recover the incorrect ∑x and ∑x² from n = 100, mean 60, and σ = 15; subtract the wrong entry and add the correct entry before recomputing mean and σ.",
    "n = 100, சராசரி 60, σ = 15 கொண்டு தவறான ∑x மற்றும் ∑x² கண்டு, தவறான மதிப்பைக் கழித்து சரியான மதிப்பைக் கூட்டி புதிய சராசரி மற்றும் σ காண்க."
  ],
  "c10-8-ex8-1-q15": [
    "Let the two missing values be a and b; use Mean = 8 to find a + b and Variance = 16 to find a² + b², then solve for a and b.",
    "தெரியாத இரு மதிப்புகளை a, b என்க; சராசரி 8 மூலம் a + b மதிப்பையும் பரவற்படி 16 மூலம் a² + b² மதிப்பையும் கண்டு a, b தீர்க்கவும்."
  ],
  "c10-8-ex8-2-q1": [
    "The coefficient of variation compares spread to the mean instead of comparing spread alone. A smaller percentage means less spread relative to its own mean.",
    "மாறுபாட்டுக் கெழு பரவலை அதன் சராசரியோடு ஒப்பிடுகிறது. குறைந்த சதவீதம் என்பது அந்தத் தரவின் சராசரியுடன் ஒப்பிடும்போது குறைந்த பரவலைக் குறிக்கும்."
  ],
  "c10-8-ex8-2-q2": [
    "The coefficient of variation compares spread to the mean instead of comparing spread alone. A smaller percentage means less spread relative to its own mean.",
    "மாறுபாட்டுக் கெழு பரவலை அதன் சராசரியோடு ஒப்பிடுகிறது. குறைந்த சதவீதம் என்பது அந்தத் தரவின் சராசரியுடன் ஒப்பிடும்போது குறைந்த பரவலைக் குறிக்கும்."
  ],
  "c10-8-ex8-2-q3": [
    "The coefficient of variation compares spread to the mean instead of comparing spread alone. A smaller percentage means less spread relative to its own mean.",
    "மாறுபாட்டுக் கெழு பரவலை அதன் சராசரியோடு ஒப்பிடுகிறது. குறைந்த சதவீதம் என்பது அந்தத் தரவின் சராசரியுடன் ஒப்பிடும்போது குறைந்த பரவலைக் குறிக்கும்."
  ],
  "c10-8-ex8-2-q4": [
    "Variance is the mean squared deviation. Expanding the squared deviations leaves the mean of the squared values minus the square of the mean.",
    "மாறுபாடு என்பது விலகல்களின் வர்க்கச் சராசரி. வர்க்க விலகல்களை விரித்துச் சுருக்கினால், மதிப்புகளின் வர்க்கச் சராசரியிலிருந்து சராசரியின் வர்க்கத்தைக் கழித்துக் கிடைக்கும்."
  ],
  "c10-8-ex8-2-q5": [
    "The coefficient of variation compares spread to the mean instead of comparing spread alone. A smaller percentage means less spread relative to its own mean.",
    "மாறுபாட்டுக் கெழு பரவலை அதன் சராசரியோடு ஒப்பிடுகிறது. குறைந்த சதவீதம் என்பது அந்தத் தரவின் சராசரியுடன் ஒப்பிடும்போது குறைந்த பரவலைக் குறிக்கும்."
  ],
  "c10-8-ex8-2-q6": [
    "The coefficient of variation compares spread to the mean instead of comparing spread alone. A smaller percentage means less spread relative to its own mean.",
    "மாறுபாட்டுக் கெழு பரவலை அதன் சராசரியோடு ஒப்பிடுகிறது. குறைந்த சதவீதம் என்பது அந்தத் தரவின் சராசரியுடன் ஒப்பிடும்போது குறைந்த பரவலைக் குறிக்கும்."
  ],
  "c10-8-ex8-2-q7": [
    "The coefficient of variation compares spread to the mean instead of comparing spread alone. A smaller percentage means less spread relative to its own mean.",
    "மாறுபாட்டுக் கெழு பரவலை அதன் சராசரியோடு ஒப்பிடுகிறது. குறைந்த சதவீதம் என்பது அந்தத் தரவின் சராசரியுடன் ஒப்பிடும்போது குறைந்த பரவலைக் குறிக்கும்."
  ],
  "c10-8-ex8-2-q8": [
    "The coefficient of variation compares spread to the mean instead of comparing spread alone. A smaller percentage means less spread relative to its own mean.",
    "மாறுபாட்டுக் கெழு பரவலை அதன் சராசரியோடு ஒப்பிடுகிறது. குறைந்த சதவீதம் என்பது அந்தத் தரவின் சராசரியுடன் ஒப்பிடும்போது குறைந்த பரவலைக் குறிக்கும்."
  ],
  "c10-8-ex8-3-q1": [
    "Keep the toss positions separate. Two strings can have the same number of heads and still be different equally likely outcomes because their heads occupy different positions.",
    "சுண்டல்களின் இடங்களைத் தனித்தனியாக வைத்துக்கொள்ளவும். இரு முடிவுகளில் தலைகளின் எண்ணிக்கை சமமாக இருந்தாலும், அவற்றின் இடங்கள் வேறுபட்டால் அவை வேறு சமவாய்ப்புள்ள முடிவுகள்."
  ],
  "c10-8-ex8-3-q2": [
    "When selecting an unordered pair, taking ball 2 then ball 5 gives the same pair as the reverse order. List only one order in the final sample space.",
    "வரிசை கருதாமல் இரு பந்துகளைத் தேர்ந்தெடுக்கும்போது 2, 5 என்ற தேர்வும் 5, 2 என்ற தேர்வும் ஒரே சோடி. இறுதி மாதிரி வெளியில் ஒன்றை மட்டும் எழுதுக."
  ],
  "c10-8-ex8-3-q3-i": [
    "An event and its complement partition all outcomes. Multiplying the two parts of the given ratio by one common number works because their probabilities add to one.",
    "ஒரு நிகழ்ச்சியும் அதன் நிரப்பு நிகழ்ச்சியும் எல்லா முடிவுகளையும் இரு பகுதிகளாகப் பிரிக்கின்றன. அவற்றின் நிகழ்தகவுகள் ஒன்றாகக் கூடுவதால், விகிதத்தின் இரு உறுப்புகளையும் ஒரே எண்ணால் பெருக்கலாம்."
  ],
  "c10-8-ex8-3-q3-ii": [
    "An event and its complement partition all outcomes. Multiplying the two parts of the given ratio by one common number works because their probabilities add to one.",
    "ஒரு நிகழ்ச்சியும் அதன் நிரப்பு நிகழ்ச்சியும் எல்லா முடிவுகளையும் இரு பகுதிகளாகப் பிரிக்கின்றன. அவற்றின் நிகழ்தகவுகள் ஒன்றாகக் கூடுவதால், விகிதத்தின் இரு உறுப்புகளையும் ஒரே எண்ணால் பெருக்கலாம்."
  ],
  "c10-8-ex8-3-q4": [
    "Keep the toss positions separate. Two strings can have the same number of heads and still be different equally likely outcomes because their heads occupy different positions.",
    "சுண்டல்களின் இடங்களைத் தனித்தனியாக வைத்துக்கொள்ளவும். இரு முடிவுகளில் தலைகளின் எண்ணிக்கை சமமாக இருந்தாலும், அவற்றின் இடங்கள் வேறுபட்டால் அவை வேறு சமவாய்ப்புள்ள முடிவுகள்."
  ],
  "c10-8-ex8-3-q5-i": [
    "List the eligible winning labels from among the actual numbered cards. When one card is equally likely, divide that count by the total number of cards.",
    "உள்ள அட்டைகளின் எண்களிலிருந்தே வெற்றி எண்களைப் பட்டியலிடுக. ஒவ்வொரு அட்டைக்கும் சமவாய்ப்பு எனில் வெற்றி அட்டைகளின் எண்ணிக்கையை மொத்த அட்டைகளின் எண்ணிக்கையால் வகுக்கவும்."
  ],
  "c10-8-ex8-3-q5-ii": [
    "Removing a winning card changes both counts. Reduce the number of winning cards and the total number of remaining cards before taking the ratio.",
    "வெற்றி அட்டையை எடுத்துவிட்டால் இரு எண்ணிக்கைகளும் மாறும். விகிதத்தைக் காணும்முன் வெற்றி அட்டைகளின் எண்ணிக்கையையும் எஞ்சிய மொத்த அட்டைகளின் எண்ணிக்கையையும் குறைக்கவும்."
  ],
  "c10-8-ex8-3-q6-i": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-ex8-3-q6-ii": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-ex8-3-q7-i": [
    "Distinguish the first die from the second. The ordered pairs are equally likely even when their sums are the same. Count whichever pairs satisfy the event condition.",
    "முதல் பகடையையும் இரண்டாம் பகடையையும் வேறுபடுத்துக. கூட்டுத்தொகை சமமாக இருந்தாலும் வரிசைச் சோடிகள் தனித்தனி சமவாய்ப்புள்ள முடிவுகள். நிகழ்ச்சி நிபந்தனைக்குப் பொருந்தும் சோடிகளை எண்ணுக."
  ],
  "c10-8-ex8-3-q7-ii": [
    "Distinguish the first die from the second. The ordered pairs are equally likely even when their sums are the same. Count whichever pairs satisfy the event condition.",
    "முதல் பகடையையும் இரண்டாம் பகடையையும் வேறுபடுத்துக. கூட்டுத்தொகை சமமாக இருந்தாலும் வரிசைச் சோடிகள் தனித்தனி சமவாய்ப்புள்ள முடிவுகள். நிகழ்ச்சி நிபந்தனைக்குப் பொருந்தும் சோடிகளை எண்ணுக."
  ],
  "c10-8-ex8-3-q7-iii": [
    "Distinguish the first die from the second. The ordered pairs are equally likely even when their sums are the same. Count whichever pairs satisfy the event condition.",
    "முதல் பகடையையும் இரண்டாம் பகடையையும் வேறுபடுத்துக. கூட்டுத்தொகை சமமாக இருந்தாலும் வரிசைச் சோடிகள் தனித்தனி சமவாய்ப்புள்ள முடிவுகள். நிகழ்ச்சி நிபந்தனைக்குப் பொருந்தும் சோடிகளை எண்ணுக."
  ],
  "c10-8-ex8-3-q7-iv": [
    "Distinguish the first die from the second. The ordered pairs are equally likely even when their sums are the same. Count whichever pairs satisfy the event condition.",
    "முதல் பகடையையும் இரண்டாம் பகடையையும் வேறுபடுத்துக. கூட்டுத்தொகை சமமாக இருந்தாலும் வரிசைச் சோடிகள் தனித்தனி சமவாய்ப்புள்ள முடிவுகள். நிகழ்ச்சி நிபந்தனைக்குப் பொருந்தும் சோடிகளை எண்ணுக."
  ],
  "c10-8-ex8-3-q8-i": [
    "Keep the toss positions separate. Two strings can have the same number of heads and still be different equally likely outcomes because their heads occupy different positions.",
    "சுண்டல்களின் இடங்களைத் தனித்தனியாக வைத்துக்கொள்ளவும். இரு முடிவுகளில் தலைகளின் எண்ணிக்கை சமமாக இருந்தாலும், அவற்றின் இடங்கள் வேறுபட்டால் அவை வேறு சமவாய்ப்புள்ள முடிவுகள்."
  ],
  "c10-8-ex8-3-q8-ii": [
    "Keep the toss positions separate. Two strings can have the same number of heads and still be different equally likely outcomes because their heads occupy different positions.",
    "சுண்டல்களின் இடங்களைத் தனித்தனியாக வைத்துக்கொள்ளவும். இரு முடிவுகளில் தலைகளின் எண்ணிக்கை சமமாக இருந்தாலும், அவற்றின் இடங்கள் வேறுபட்டால் அவை வேறு சமவாய்ப்புள்ள முடிவுகள்."
  ],
  "c10-8-ex8-3-q8-iii": [
    "Keep the toss positions separate. Two strings can have the same number of heads and still be different equally likely outcomes because their heads occupy different positions.",
    "சுண்டல்களின் இடங்களைத் தனித்தனியாக வைத்துக்கொள்ளவும். இரு முடிவுகளில் தலைகளின் எண்ணிக்கை சமமாக இருந்தாலும், அவற்றின் இடங்கள் வேறுபட்டால் அவை வேறு சமவாய்ப்புள்ள முடிவுகள்."
  ],
  "c10-8-ex8-3-q8-iv": [
    "Keep the toss positions separate. Two strings can have the same number of heads and still be different equally likely outcomes because their heads occupy different positions.",
    "சுண்டல்களின் இடங்களைத் தனித்தனியாக வைத்துக்கொள்ளவும். இரு முடிவுகளில் தலைகளின் எண்ணிக்கை சமமாக இருந்தாலும், அவற்றின் இடங்கள் வேறுபட்டால் அவை வேறு சமவாய்ப்புள்ள முடிவுகள்."
  ],
  "c10-8-ex8-3-q9-i": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-ex8-3-q9-ii": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-ex8-3-q9-iii": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-ex8-3-q9-iv": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-ex8-3-q10": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-ex8-3-q11": [
    "With uniform landing throughout the rectangle, two regions of equal area are equally likely. The probability is the target area divided by the entire landing area.",
    "செவ்வகத்தின் அனைத்துப் பகுதிகளிலும் கல் விழச் சமவாய்ப்பு எனில், சமப் பரப்புள்ள பகுதிகளுக்கு ஒரே வாய்ப்பு. வேண்டிய பகுதியின் பரப்பை மொத்தப் பரப்பால் வகுத்தால் நிகழ்தகவு கிடைக்கும்."
  ],
  "c10-8-ex8-3-q12-i": [
    "Under the stated equal-day model, distinguish the two people. A choice by the first can pair with any choice by the second, including the same day.",
    "ஒவ்வொரு நாளுக்கும் சமவாய்ப்பு என்ற மாதிரியில் இருவரையும் வேறுபடுத்துக. முதலாமவர் தேர்ந்தெடுக்கும் நாளுடன், அதே நாள் உட்பட இரண்டாமவரின் எந்த நாளையும் இணைக்கலாம்."
  ],
  "c10-8-ex8-3-q12-ii": [
    "Under the stated equal-day model, distinguish the two people. A choice by the first can pair with any choice by the second, including the same day.",
    "ஒவ்வொரு நாளுக்கும் சமவாய்ப்பு என்ற மாதிரியில் இருவரையும் வேறுபடுத்துக. முதலாமவர் தேர்ந்தெடுக்கும் நாளுடன், அதே நாள் உட்பட இரண்டாமவரின் எந்த நாளையும் இணைக்கலாம்."
  ],
  "c10-8-ex8-3-q12-iii": [
    "Under the stated equal-day model, distinguish the two people. A choice by the first can pair with any choice by the second, including the same day.",
    "ஒவ்வொரு நாளுக்கும் சமவாய்ப்பு என்ற மாதிரியில் இருவரையும் வேறுபடுத்துக. முதலாமவர் தேர்ந்தெடுக்கும் நாளுடன், அதே நாள் உட்பட இரண்டாமவரின் எந்த நாளையும் இணைக்கலாம்."
  ],
  "c10-8-ex8-3-q13-i": [
    "First count heads in each equally likely outcome. Then apply the rule for the game’s payment to decide which of those outcomes belong to the requested event.",
    "முதலில் ஒவ்வொரு சமவாய்ப்புள்ள முடிவிலும் எத்தனை தலைகள் உள்ளன என எண்ணுக. பின்னர் விளையாட்டின் பணவிதியைப் பயன்படுத்தி, கேட்ட நிகழ்ச்சியில் எந்த முடிவுகள் அடங்குகின்றன எனத் தீர்மானிக்கவும்."
  ],
  "c10-8-ex8-3-q13-ii": [
    "First count heads in each equally likely outcome. Then apply the rule for the game’s payment to decide which of those outcomes belong to the requested event.",
    "முதலில் ஒவ்வொரு சமவாய்ப்புள்ள முடிவிலும் எத்தனை தலைகள் உள்ளன என எண்ணுக. பின்னர் விளையாட்டின் பணவிதியைப் பயன்படுத்தி, கேட்ட நிகழ்ச்சியில் எந்த முடிவுகள் அடங்குகின்றன எனத் தீர்மானிக்கவும்."
  ],
  "c10-8-ex8-3-q13-iii": [
    "First count heads in each equally likely outcome. Then apply the rule for the game’s payment to decide which of those outcomes belong to the requested event.",
    "முதலில் ஒவ்வொரு சமவாய்ப்புள்ள முடிவிலும் எத்தனை தலைகள் உள்ளன என எண்ணுக. பின்னர் விளையாட்டின் பணவிதியைப் பயன்படுத்தி, கேட்ட நிகழ்ச்சியில் எந்த முடிவுகள் அடங்குகின்றன எனத் தீர்மானிக்கவும்."
  ],
  "c10-8-ex8-4-q2-i": [
    "The whole sample space has probability one. To find the probability of an event from its complement, subtract the known complementary probability from one.",
    "முழு மாதிரி வெளியின் நிகழ்தகவு ஒன்று. நிரப்பு நிகழ்ச்சியின் நிகழ்தகவு தெரிந்தால், அதை ஒன்றிலிருந்து கழித்து முதன்மை நிகழ்ச்சியின் நிகழ்தகவைக் காணலாம்."
  ],
  "c10-8-ex8-4-q2-ii": [
    "The whole sample space has probability one. To find the probability of an event from its complement, subtract the known complementary probability from one.",
    "முழு மாதிரி வெளியின் நிகழ்தகவு ஒன்று. நிரப்பு நிகழ்ச்சியின் நிகழ்தகவு தெரிந்தால், அதை ஒன்றிலிருந்து கழித்து முதன்மை நிகழ்ச்சியின் நிகழ்தகவைக் காணலாம்."
  ],
  "c10-8-ex8-4-q2-iii": [
    "Adding two event counts includes the overlap twice. Subtract the overlap once so that every outcome in either event is counted exactly once.",
    "இரு நிகழ்ச்சிகளின் எண்ணிக்கைகளைக் கூட்டினால் பொதுப் பகுதி இருமுறை எண்ணப்படும். இரண்டில் ஏதாவது ஒன்றில் உள்ள ஒவ்வொரு முடிவும் ஒருமுறை மட்டும் எண்ணப்பட, பொதுப் பகுதியை ஒருமுறை கழிக்கவும்."
  ],
  "c10-8-ex8-4-q3": [
    "The whole sample space has probability one. To find the probability of an event from its complement, subtract the known complementary probability from one.",
    "முழு மாதிரி வெளியின் நிகழ்தகவு ஒன்று. நிரப்பு நிகழ்ச்சியின் நிகழ்தகவு தெரிந்தால், அதை ஒன்றிலிருந்து கழித்து முதன்மை நிகழ்ச்சியின் நிகழ்தகவைக் காணலாம்."
  ],
  "c10-8-ex8-4-q4": [
    "Adding two event counts includes the overlap twice. Subtract the overlap once so that every outcome in either event is counted exactly once.",
    "இரு நிகழ்ச்சிகளின் எண்ணிக்கைகளைக் கூட்டினால் பொதுப் பகுதி இருமுறை எண்ணப்படும். இரண்டில் ஏதாவது ஒன்றில் உள்ள ஒவ்வொரு முடிவும் ஒருமுறை மட்டும் எண்ணப்பட, பொதுப் பகுதியை ஒருமுறை கழிக்கவும்."
  ],
  "c10-8-ex8-4-q5": [
    "Mutually exclusive events have no common outcomes. Their intersection has probability zero, so the addition rule reduces to a sum.",
    "ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகளுக்குப் பொதுவான முடிவு இல்லை. அவற்றின் வெட்டின் நிகழ்தகவு பூச்சியம். எனவே கூட்டல் விதி இரு நிகழ்தகவுகளின் கூட்டுத்தொகையாக அமையும்."
  ],
  "c10-8-ex8-4-q6": [
    "Distinguish the first die from the second. The ordered pairs are equally likely even when their sums are the same. Count whichever pairs satisfy the event condition.",
    "முதல் பகடையையும் இரண்டாம் பகடையையும் வேறுபடுத்துக. கூட்டுத்தொகை சமமாக இருந்தாலும் வரிசைச் சோடிகள் தனித்தனி சமவாய்ப்புள்ள முடிவுகள். நிகழ்ச்சி நிபந்தனைக்குப் பொருந்தும் சோடிகளை எண்ணுக."
  ],
  "c10-8-ex8-4-q7": [
    "Adding two event counts includes the overlap twice. Subtract the overlap once so that every outcome in either event is counted exactly once.",
    "இரு நிகழ்ச்சிகளின் எண்ணிக்கைகளைக் கூட்டினால் பொதுப் பகுதி இருமுறை எண்ணப்படும். இரண்டில் ஏதாவது ஒன்றில் உள்ள ஒவ்வொரு முடிவும் ஒருமுறை மட்டும் எண்ணப்பட, பொதுப் பகுதியை ஒருமுறை கழிக்கவும்."
  ],
  "c10-8-ex8-4-q8": [
    "Keep the toss positions separate. Two strings can have the same number of heads and still be different equally likely outcomes because their heads occupy different positions.",
    "சுண்டல்களின் இடங்களைத் தனித்தனியாக வைத்துக்கொள்ளவும். இரு முடிவுகளில் தலைகளின் எண்ணிக்கை சமமாக இருந்தாலும், அவற்றின் இடங்கள் வேறுபட்டால் அவை வேறு சமவாய்ப்புள்ள முடிவுகள்."
  ],
  "c10-8-ex8-4-q9": [
    "Adding two event counts includes the overlap twice. Subtract the overlap once so that every outcome in either event is counted exactly once.",
    "இரு நிகழ்ச்சிகளின் எண்ணிக்கைகளைக் கூட்டினால் பொதுப் பகுதி இருமுறை எண்ணப்படும். இரண்டில் ஏதாவது ஒன்றில் உள்ள ஒவ்வொரு முடிவும் ஒருமுறை மட்டும் எண்ணப்பட, பொதுப் பகுதியை ஒருமுறை கழிக்கவும்."
  ],
  "c10-8-ex8-4-q10": [
    "Adding two event counts includes the overlap twice. Subtract the overlap once so that every outcome in either event is counted exactly once.",
    "இரு நிகழ்ச்சிகளின் எண்ணிக்கைகளைக் கூட்டினால் பொதுப் பகுதி இருமுறை எண்ணப்படும். இரண்டில் ஏதாவது ஒன்றில் உள்ள ஒவ்வொரு முடிவும் ஒருமுறை மட்டும் எண்ணப்பட, பொதுப் பகுதியை ஒருமுறை கழிக்கவும்."
  ],
  "c10-8-ex8-4-q11": [
    "Keep the toss positions separate. Two strings can have the same number of heads and still be different equally likely outcomes because their heads occupy different positions.",
    "சுண்டல்களின் இடங்களைத் தனித்தனியாக வைத்துக்கொள்ளவும். இரு முடிவுகளில் தலைகளின் எண்ணிக்கை சமமாக இருந்தாலும், அவற்றின் இடங்கள் வேறுபட்டால் அவை வேறு சமவாய்ப்புள்ள முடிவுகள்."
  ],
  "c10-8-ex8-4-q12": [
    "After adding the three event probabilities and subtracting their pairwise overlaps, the region common to all three has been removed entirely. Add that triple overlap once.",
    "மூன்று நிகழ்ச்சிகளின் நிகழ்தகவுகளைக் கூட்டி இரட்டைப் பொதுப் பகுதிகளைக் கழித்தால், மூன்றுக்கும் பொதுவான பகுதி முழுவதும் நீங்கும். அந்த முப்பொதுப் பகுதியை ஒருமுறை மீண்டும் கூட்டவும்."
  ],
  "c10-8-ex8-4-q13": [
    "Adding two event counts includes the overlap twice. Subtract the overlap once so that every outcome in either event is counted exactly once.",
    "இரு நிகழ்ச்சிகளின் எண்ணிக்கைகளைக் கூட்டினால் பொதுப் பகுதி இருமுறை எண்ணப்படும். இரண்டில் ஏதாவது ஒன்றில் உள்ள ஒவ்வொரு முடிவும் ஒருமுறை மட்டும் எண்ணப்பட, பொதுப் பகுதியை ஒருமுறை கழிக்கவும்."
  ],
  "c10-8-ex8-5-q1": [
    "A measure of centre describes a typical value. A measure of dispersion describes how different the observations are from one another or from the centre.",
    "மைய அளவு பொதுவான ஒரு மதிப்பைக் குறிக்கிறது. சிதறல் அளவு தரவுகள் ஒன்றிலிருந்து ஒன்று அல்லது மைய மதிப்பிலிருந்து எவ்வளவு விலகுகின்றன என்பதைக் குறிக்கிறது."
  ],
  "c10-8-ex8-5-q2": [
    "The range depends on the largest and smallest values only. When a coefficient of range is also given, its denominator is the sum of those two extremes.",
    "வீச்சு மிகப் பெரிய, மிகச் சிறிய மதிப்புகளை மட்டுமே சாரும். வீச்சுக் கெழுவும் கொடுக்கப்பட்டால், அதன் பகுதி அந்த இரு முனை மதிப்புகளின் கூட்டுத்தொகை."
  ],
  "c10-8-ex8-5-q3": [
    "Subtracting the mean from all n observations subtracts the mean n times. That equals the original total, so the positive and negative deviations balance.",
    "n மதிப்புகள் ஒவ்வொன்றிலிருந்தும் சராசரியைக் கழித்தால் சராசரி n முறை கழிக்கப்படுகிறது. இது முதற்கூட்டுத்தொகைக்குச் சமம். எனவே நேர்ம, எதிர்ம விலகல்கள் சமனாகின்றன."
  ],
  "c10-8-ex8-5-q4": [
    "Variance is the mean squared deviation. Expanding the squared deviations leaves the mean of the squared values minus the square of the mean.",
    "மாறுபாடு என்பது விலகல்களின் வர்க்கச் சராசரி. வர்க்க விலகல்களை விரித்துச் சுருக்கினால், மதிப்புகளின் வர்க்கச் சராசரியிலிருந்து சராசரியின் வர்க்கத்தைக் கழித்துக் கிடைக்கும்."
  ],
  "c10-8-ex8-5-q5": [
    "Variance is the mean squared deviation. Expanding the squared deviations leaves the mean of the squared values minus the square of the mean.",
    "மாறுபாடு என்பது விலகல்களின் வர்க்கச் சராசரி. வர்க்க விலகல்களை விரித்துச் சுருக்கினால், மதிப்புகளின் வர்க்கச் சராசரியிலிருந்து சராசரியின் வர்க்கத்தைக் கழித்துக் கிடைக்கும்."
  ],
  "c10-8-ex8-5-q6": [
    "Adding a constant shifts the values and mean equally, leaving their deviations unchanged. Multiplying by a factor scales the standard deviation by that factor’s absolute value.",
    "ஒரு மாறிலியைக் கூட்டினால் மதிப்புகளும் சராசரியும் ஒரே அளவு நகரும். விலகல்கள் மாறாது. ஒரு காரணியால் பெருக்கினால் திட்ட விலக்கம் அந்தக் காரணியின் தனிமதிப்பால் பெருகும்."
  ],
  "c10-8-ex8-5-q7": [
    "Adding a constant shifts the values and mean equally, leaving their deviations unchanged. Multiplying by a factor scales the standard deviation by that factor’s absolute value.",
    "ஒரு மாறிலியைக் கூட்டினால் மதிப்புகளும் சராசரியும் ஒரே அளவு நகரும். விலகல்கள் மாறாது. ஒரு காரணியால் பெருக்கினால் திட்ட விலக்கம் அந்தக் காரணியின் தனிமதிப்பால் பெருகும்."
  ],
  "c10-8-ex8-5-q8": [
    "The coefficient of variation compares spread to the mean instead of comparing spread alone. A smaller percentage means less spread relative to its own mean.",
    "மாறுபாட்டுக் கெழு பரவலை அதன் சராசரியோடு ஒப்பிடுகிறது. குறைந்த சதவீதம் என்பது அந்தத் தரவின் சராசரியுடன் ஒப்பிடும்போது குறைந்த பரவலைக் குறிக்கும்."
  ],
  "c10-8-ex8-5-q9": [
    "The empty event has probability zero. The whole sample space has probability one. Every other event must lie between these bounds.",
    "வெற்று நிகழ்ச்சியின் நிகழ்தகவு பூச்சியம். முழு மாதிரி வெளியின் நிகழ்தகவு ஒன்று. மற்ற நிகழ்ச்சிகளின் நிகழ்தகவு இவ்வெல்லைகளுக்குள் இருக்க வேண்டும்."
  ],
  "c10-8-ex8-5-q10": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-ex8-5-q12": [
    "The whole sample space has probability one. To find the probability of an event from its complement, subtract the known complementary probability from one.",
    "முழு மாதிரி வெளியின் நிகழ்தகவு ஒன்று. நிரப்பு நிகழ்ச்சியின் நிகழ்தகவு தெரிந்தால், அதை ஒன்றிலிருந்து கழித்து முதன்மை நிகழ்ச்சியின் நிகழ்தகவைக் காணலாம்."
  ],
  "c10-8-ex8-5-q13": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-ex8-5-q14": [
    "Each letter is one outcome. Count the labels satisfying the stated ordering rule, and divide by the total number of letters.",
    "ஒவ்வோர் எழுத்தும் ஒரு முடிவு. கொடுக்கப்பட்ட வரிசை நிபந்தனைக்குப் பொருந்தும் எழுத்துகளை எண்ணி, மொத்த எழுத்துகளின் எண்ணிக்கையால் வகுக்கவும்."
  ],
  "c10-8-ex8-5-q15": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-unit-q1": [
    "One equation comes from the total frequency and the other comes from the weighted mean. The missing frequencies must satisfy both equations.",
    "ஒரு சமன்பாடு மொத்த நிகழ்வெண்ணிலிருந்து வருகிறது. மற்றொன்று நிறையிட்ட சராசரியிலிருந்து வருகிறது. தெரியாத நிகழ்வெண்கள் இரு சமன்பாடுகளையும் நிறைவு செய்ய வேண்டும்."
  ],
  "c10-8-unit-q2": [
    "A frequency tells you how many observations a value or midpoint represents. Weight both the value and its square by that same frequency when computing the variance.",
    "ஒரு மதிப்பு அல்லது நடுப்புள்ளி எத்தனை தரவுகளைக் குறிக்கிறது என்பதை நிகழ்வெண் காட்டுகிறது. மாறுபாட்டைக் கணக்கிடும்போது மதிப்பையும் அதன் வர்க்கத்தையும் அதே நிகழ்வெண்ணால் பெருக்கவும்."
  ],
  "c10-8-unit-q3": [
    "A frequency tells you how many observations a value or midpoint represents. Weight both the value and its square by that same frequency when computing the variance.",
    "ஒரு மதிப்பு அல்லது நடுப்புள்ளி எத்தனை தரவுகளைக் குறிக்கிறது என்பதை நிகழ்வெண் காட்டுகிறது. மாறுபாட்டைக் கணக்கிடும்போது மதிப்பையும் அதன் வர்க்கத்தையும் அதே நிகழ்வெண்ணால் பெருக்கவும்."
  ],
  "c10-8-unit-q4": [
    "Adding a constant shifts the values and mean equally, leaving their deviations unchanged. Multiplying by a factor scales the standard deviation by that factor’s absolute value.",
    "ஒரு மாறிலியைக் கூட்டினால் மதிப்புகளும் சராசரியும் ஒரே அளவு நகரும். விலகல்கள் மாறாது. ஒரு காரணியால் பெருக்கினால் திட்ட விலக்கம் அந்தக் காரணியின் தனிமதிப்பால் பெருகும்."
  ],
  "c10-8-unit-q5": [
    "Shifting the origin to an assumed mean makes the arithmetic easier. Variance is unchanged by that shift, but the reported mean must be shifted back to the original units.",
    "ஊகச் சராசரியைத் தொடக்கமாக எடுத்தால் கணக்கிடுவது எளிதாகும். இம்மாற்றத்தால் மாறுபாடு மாறாது. ஆனால் உண்மையான சராசரியைப் பெறத் தொடக்க மாற்றத்தைத் திரும்பச் சேர்க்க வேண்டும்."
  ],
  "c10-8-unit-q6": [
    "The coefficient of variation compares spread to the mean instead of comparing spread alone. A smaller percentage means less spread relative to its own mean.",
    "மாறுபாட்டுக் கெழு பரவலை அதன் சராசரியோடு ஒப்பிடுகிறது. குறைந்த சதவீதம் என்பது அந்தத் தரவின் சராசரியுடன் ஒப்பிடும்போது குறைந்த பரவலைக் குறிக்கும்."
  ],
  "c10-8-unit-q7": [
    "The range depends on the largest and smallest values only. When a coefficient of range is also given, its denominator is the sum of those two extremes.",
    "வீச்சு மிகப் பெரிய, மிகச் சிறிய மதிப்புகளை மட்டுமே சாரும். வீச்சுக் கெழுவும் கொடுக்கப்பட்டால், அதன் பகுதி அந்த இரு முனை மதிப்புகளின் கூட்டுத்தொகை."
  ],
  "c10-8-unit-q8": [
    "Distinguish the first die from the second. The ordered pairs are equally likely even when their sums are the same. Count whichever pairs satisfy the event condition.",
    "முதல் பகடையையும் இரண்டாம் பகடையையும் வேறுபடுத்துக. கூட்டுத்தொகை சமமாக இருந்தாலும் வரிசைச் சோடிகள் தனித்தனி சமவாய்ப்புள்ள முடிவுகள். நிகழ்ச்சி நிபந்தனைக்குப் பொருந்தும் சோடிகளை எண்ணுக."
  ],
  "c10-8-unit-q9": [
    "Distinguish the older and younger child in the textbook model. Under independent equally likely outcomes, the two mixed orderings count separately.",
    "பாடநூல் மாதிரியில் மூத்த, இளைய குழந்தைகளை வேறுபடுத்துக. சார்பற்ற சமவாய்ப்புள்ள முடிவுகளில், இரு கலப்பு வரிசைகளையும் தனித்தனியாக எண்ண வேண்டும்."
  ],
  "c10-8-unit-q10": [
    "The denominator counts every available item, even those of an unwanted colour or type. The numerator counts only the items that satisfy the event.",
    "பகுதியில் விரும்பாத நிறம் அல்லது வகையைச் சேர்ந்தவை உட்பட உள்ள எல்லாப் பொருள்களையும் எண்ண வேண்டும். தொகுதியில் நிகழ்ச்சிக்குப் பொருந்தும் பொருள்களை மட்டும் எண்ண வேண்டும்."
  ],
  "c10-8-unit-q11": [
    "Adding two event counts includes the overlap twice. Subtract the overlap once so that every outcome in either event is counted exactly once.",
    "இரு நிகழ்ச்சிகளின் எண்ணிக்கைகளைக் கூட்டினால் பொதுப் பகுதி இருமுறை எண்ணப்படும். இரண்டில் ஏதாவது ஒன்றில் உள்ள ஒவ்வொரு முடிவும் ஒருமுறை மட்டும் எண்ணப்பட, பொதுப் பகுதியை ஒருமுறை கழிக்கவும்."
  ],
  "c10-2-ex2-10-q6": [
    "When a small power has remainder 1, every power of that block also has remainder 1. Split the exponent into complete blocks and a leftover power.",
    "ஒரு சிறிய அடுக்கின் மீதி 1 எனில், அந்த அடுக்கை மீண்டும் மீண்டும் பெருக்கினாலும் மீதி 1. அடுக்கை முழுத் தொகுதிகளாகவும் எஞ்சிய அடுக்காகவும் பிரிக்கவும்."
  ],
  "c10-2-ex2-10-q13": [
    "Divide each later term by the preceding nonzero term. The ratios must agree, including their signs. A constant difference tests a different kind of progression.",
    "பின் உறுப்பை அதற்கு முந்தைய பூச்சியமற்ற உறுப்பால் வகுக்கவும். விகிதங்களும் அவற்றின் குறிகளும் ஒன்றாக இருக்க வேண்டும். பொதுவித்தியாசம் என்பது வேறு வகைத் தொடருக்கான சோதனை."
  ],
  "c10-2-ex2-10-q15": [
    "The sum of the cubes of the first positive integers equals the square of their ordinary sum. If working backward, take the positive square root for that ordinary sum.",
    "முதல் மிகை முழு எண்களின் கனங்களின் கூடுதல், அந்த எண்களின் சாதாரண கூடுதலின் வர்க்கமாகும். பின்னோக்கிக் கணக்கிடும்போது அந்தக் கூடுதலுக்கு நேர்ம வர்க்கமூலத்தை எடுத்துக்கொள்ள வேண்டும்."
  ],
  "c10-2-unit-q1": [
    "Consecutive integers have opposite parity. One must be even, so the product contains a factor of two.",
    "அடுத்தடுத்த இரு முழு எண்களில் ஒன்று ஒற்றை, மற்றொன்று இரட்டை. எனவே அவற்றின் பெருக்கற்பலனில் இரண்டென்ற காரணி இருக்கும்."
  ],
  "c10-2-unit-q2-i": [
    "The highest common factor divides both quantities. Dividing both by it leaves coprime quotients, confirming that no larger common factor remains.",
    "மீப்பெரு பொது வகுத்தி இரு அளவுகளையும் வகுக்கும். இரண்டையும் அதனால் வகுத்தபின் கிடைக்கும் எண்கள் சார்பகா எண்களாக இருந்தால் பெரிய பொது வகுத்தி எஞ்சவில்லை."
  ],
  "c10-2-unit-q2-ii": [
    "Divide the volume of the requested type of milk by the capacity of one can. The quotient is a whole number because the capacity divides that volume exactly.",
    "கேட்ட பால் வகையின் மொத்த அளவை ஒரு கலனின் கொள்ளளவால் வகுக்கவும். கொள்ளளவு அந்த அளவை மீதியின்றி வகுப்பதால் கலன்களின் எண்ணிக்கை முழு எண்ணாக இருக்கும்."
  ],
  "c10-2-unit-q2-iii": [
    "Divide the volume of the requested type of milk by the capacity of one can. The quotient is a whole number because the capacity divides that volume exactly.",
    "கேட்ட பால் வகையின் மொத்த அளவை ஒரு கலனின் கொள்ளளவால் வகுக்கவும். கொள்ளளவு அந்த அளவை மீதியின்றி வகுப்பதால் கலன்களின் எண்ணிக்கை முழு எண்ணாக இருக்கும்."
  ],
  "c10-2-unit-q3": [
    "Write each number as a multiple of the divisor plus a remainder. The multiples contribute zero to the new remainder.",
    "ஒவ்வொரு எண்ணையும் வகுப்பியின் மடங்கும் மீதியும் சேர்ந்த வடிவில் எழுதுக. வகுப்பியின் மடங்குகள் புதிய மீதியில் எந்த மாற்றமும் செய்யாது."
  ],
  "c10-2-unit-q4": [
    "A remainder must fit below one full copy of the divisor. This gives a unique quotient and remainder, and zero is allowed for exact division.",
    "மீதி வகுப்பியைவிடச் சிறியதாக இருக்க வேண்டும். இதனால் ஒரு தனித்த ஈவும் மீதியும் கிடைக்கின்றன. முழுமையாக வகுபட்டால் மீதி பூச்சியமாகலாம்."
  ],
  "c10-2-unit-q5": [
    "The first term is already the starting position. To reach position n, add the common difference exactly n−1 times.",
    "முதல் உறுப்பே தொடக்க நிலை. n-ஆம் உறுப்பை அடையப் பொது வித்தியாசத்தை n−1 முறை மட்டுமே கூட்ட வேண்டும்."
  ],
  "c10-2-unit-q6": [
    "Counting from the end reverses the direction of the progression. The last term is the first position in this reversed count.",
    "கடைசியிலிருந்து எண்ணுவது தொடர்வரிசையின் திசையை மாற்றுகிறது. இவ்வாறு பின்னோக்கி எண்ணும்போது கடைசி உறுப்பே முதல் நிலை."
  ],
  "c10-2-unit-q7": [
    "The same common difference is added the same number of times to both starting values. These equal increments cancel when the terms are subtracted.",
    "இரு தொடக்க உறுப்புகளுக்கும் ஒரே பொதுவித்தியாசத்தைச் சம எண்ணிக்கையில் கூட்டுகிறோம். உறுப்புகளைக் கழிக்கும்போது இச்சமமான உயர்வுகள் நீங்கும்."
  ],
  "c10-2-unit-q8": [
    "Pair the first and last terms, then the second and second-last. Each pair has the same sum, so the average of the first and last gives the average of all terms.",
    "முதல் உறுப்பைக் கடைசி உறுப்புடனும், இரண்டாம் உறுப்பைக் கடைசியிலிருந்து இரண்டாம் உறுப்புடனும் இணைக்கவும். ஒவ்வொரு சோடியின் கூடுதலும் சமம். எனவே முதல், கடைசி உறுப்புகளின் சராசரியே எல்லா உறுப்புகளின் சராசரி."
  ],
  "c10-2-unit-q9": [
    "Dividing terms cancels their common first-term factor and subtracts their exponents. An even exponent can give both a positive and a negative real ratio.",
    "இரு உறுப்புகளை வகுக்கும்போது முதல் உறுப்புக் காரணி நீங்கும். அடுக்குகள் கழிக்கப்படும். கிடைக்கும் அடுக்கு இரட்டையெனில், பொதுவிகிதத்திற்கு நேர்ம, எதிர்ம மதிப்புகள் இரண்டும் இருக்கலாம்."
  ],
  "c10-2-unit-q10": [
    "Apply the percentage to the current value each year. This repeats multiplication by one fixed factor, and the starting value comes before the first change.",
    "ஒவ்வோர் ஆண்டும் அப்போதுள்ள மதிப்பிற்குச் சதவீதத்தைப் பயன்படுத்தவும். இதனால் ஒரே காரணியால் மீண்டும் மீண்டும் பெருக்குகிறோம். முதல் மாற்றத்திற்கு முன் தொடக்க மதிப்பு உள்ளது."
  ],
  "c10-3-ex3-1-q2-i": [
    "Eliminate one variable between two pairs of equations and check whether the resulting relation is a unique value, an identity (0 = 0), or a contradiction.",
    "இரு சமன்பாட்டு இணைகளிலிருந்து ஒரு மாறியை நீக்கி, கிடைக்கும் முடிவு தனித் தீர்வா, 0 = 0 முற்றொருமையா அல்லது முரண்பாடா என ஆராய்க."
  ],
  "c10-3-ex3-1-q2-ii": [
    "Expand 2y + z = 3(−x + 1) into standard form 3x + 2y + z = 3 first, then eliminate a variable to test consistency.",
    "முதலில் 2y + z = 3(−x + 1)-ஐ 3x + 2y + z = 3 எனத் திட்ட வடிவில் எழுதி ஒரு மாறியை நீக்கித் தீர்வின் தன்மையை ஆராய்க."
  ],
  "c10-3-ex3-1-q2-iii": [
    "Cross-multiply (y + z)/4 = (z + x)/3 and (z + x)/3 = (x + y)/2 to get standard linear equations, then combine with the third equation.",
    "(y + z)/4 = (z + x)/3 மற்றும் (z + x)/3 = (x + y)/2 ஆகியவற்றைக் குறுக்குப் பெருக்கல் செய்து மூன்றாம் சமன்பாட்டுடன் சேர்த்துத் தீர்க்கவும்."
  ],
  "c10-3-ex3-1-q3": [
    "Let the present ages of Vani, her father, and her grandfather be x, y, z; translate average 53 into x + y + z = 159 alongside the two other conditions.",
    "வாணி, தந்தை, தாத்தா வயதுகளை x, y, z என்க; சராசரி 53 என்பதிலிருந்து x + y + z = 159 மற்றும் மற்ற இரு நிபந்தனைகளால் சமன்பாடுகள் அமைக்கவும்."
  ],
  "c10-3-ex3-1-q4": [
    "Represent the 3-digit number as 100x + 10y + z and its reverse as 100z + 10y + x, then write three equations from the digit conditions.",
    "மூன்று இலக்க எண்ணை 100x + 10y + z எனவும் திருப்பிய எண்ணை 100z + 10y + x எனவும் எடுத்து மூன்று நிபந்தனை சமன்பாடுகளை அமைக்கவும்."
  ],
  "c10-3-ex3-1-q5": [
    "Let x, y, z be the counts of ₹5, ₹10, and ₹20 notes; form equations from total count 12, total value ₹105, and the swapped-value increase.",
    "₹5, ₹10, ₹20 தாள்களின் எண்ணிக்கையை x, y, z என்க; மொத்தத் தாள்கள் 12, மொத்த மதிப்பு ₹105 மற்றும் இடமாற்ற மதிப்பைக் கொண்டு சமன்பாடுகள் அமைக்கவும்."
  ],
  "c10-3-ex3-2-q1-i": [
    "Let f(x) = x⁴ + 3x³ − x − 3 and g(x) = x³ + x² − 5x + 3. Divide the higher-degree polynomial f(x) by g(x) to find the first remainder.",
    "முதல் பல்லுறுப்புக் கோவையை f(x) என்றும் இரண்டாவதை g(x) என்றும் கொள்க. அதிகப் படியுள்ள f(x) ஐ g(x) ஆல் வகுத்து மீதியைக் காண்க."
  ],
  "c10-3-ex3-2-q1-ii": [
    "Let f(x) = x⁴ − 1 and g(x) = x³ − 11x² + x − 11. Divide f(x) by g(x) using polynomial long division.",
    "f(x) = x⁴ − 1, g(x) = x³ − 11x² + x − 11 என்க. நெடுவகுத்தல் முறையில் f(x) ஐ g(x) ஆல் வகுக்க."
  ],
  "c10-3-ex3-2-q1-iii": [
    "Factor out the greatest common monomial factor from each polynomial first: take out 3x from the first polynomial and 2x from the second polynomial. The GCD of the monomial factors 3x and 2x is x (since gcd(3, 2) = 1).",
    "முதல் கோவையிலிருந்து 3x ஐயும் இரண்டாவது கோவையிலிருந்து 2x ஐயும் வெளியே எடுக்க. 3, 2 ஆகியவற்றின் மீ.பெ.வ. 1 என்பதால் 3x, 2x இன் மீ.பெ.வ. x."
  ],
  "c10-3-ex3-2-q1-iv": [
    "Factor out the numerical coefficient 3 from the first polynomial and 6 from the second polynomial. The GCD of the leading coefficients 3 and 6 is 3.",
    "முதல் கோவையிலிருந்து 3 ஐயும் இரண்டாவது கோவையிலிருந்து 6 ஐயும் வெளியே எடுக்க. இவற்றின் மீ.பெ.வ. 3."
  ],
  "c10-3-ex3-2-q2-i": [
    "Find the Least Common Multiple (LCM) of the numerical coefficients 4 and 8.",
    "எண் கெழுக்களான 4 மற்றும் 8 இன் மீ.சி.ம. 8."
  ],
  "c10-3-ex3-2-q2-ii": [
    "Since 9 = 3² and 12 = 2² × 3, their LCM is 2² × 3² = 36.",
    "9 = 3², 12 = 2² × 3. எனவே கெழுக்களின் மீ.சி.ம. 2² × 3² = 36."
  ],
  "c10-3-ex3-2-q2-iii": [
    "Since 16 = 2⁴, 12 = 2² × 3 and 8 = 2³, their LCM is 2⁴ × 3 = 48.",
    "16 = 2⁴, 12 = 2² × 3, 8 = 2³. எனவே கெழுக்களின் மீ.சி.ம. 2⁴ × 3 = 48."
  ],
  "c10-3-ex3-2-q2-iv": [
    "Factorize the quadratic trinomial p² − 3p + 2 by splitting the middle term (−1 − 2 = −3 and (−1)(−2) = 2).",
    "−1, −2 ஆகியவற்றின் கூட்டுத்தொகை −3, பெருக்கற்பலன் 2. எனவே நடு உறுப்பைப் பிரித்து முதல் கோவையைக் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-2-q2-v": [
    "Factorize the first quadratic 2x² − 5x − 3 by splitting −5x into −6x + x.",
    "−5x ஐ −6x + x எனப் பிரித்து முதல் கோவையைக் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-2-q2-vi": [
    "Factor out x inside the first expression (2x² − 3xy)² and factor out 2 inside the second expression (4x − 6y)³.",
    "முதல் அடைப்புக்குறிக்குள் x ஐயும் இரண்டாவது அடைப்புக்குறிக்குள் 2 ஐயும் பொதுக்காரணியாக வெளியே எடுக்க. வெளியில் உள்ள அடுக்கையும் பயன்படுத்துக."
  ],
  "c10-3-ex3-3-q1-i": [
    "Write the prime factorizations of the numerical coefficients of f(x) = 21x²y and g(x) = 35xy².",
    "21, 35 ஆகிய கெழுக்களைப் பகாக் காரணிகளின் பெருக்கற்பலனாக எழுதுக."
  ],
  "c10-3-ex3-3-q1-ii": [
    "Factorize f(x) = (x³ − 1)(x + 1) using x³ − 1 = (x − 1)(x² + x + 1), and factorize g(x) = x³ + 1 using x³ + 1 = (x + 1)(x² − x + 1).",
    "கனங்களின் வித்தியாச முற்றொருமையால் x³ − 1 ஐயும் கனங்களின் கூடுதல் முற்றொருமையால் x³ + 1 ஐயும் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-3-q1-iii": [
    "Factor out the greatest common monomial factor from each expression: xy from f(x) = x²y + xy² and x from g(x) = x² + xy.",
    "முதல் கோவையிலிருந்து xy ஐயும் இரண்டாவது கோவையிலிருந்து x ஐயும் வெளியே எடுக்க."
  ],
  "c10-3-ex3-3-q2-i": [
    "Factorize both quadratic polynomials f(a) = a² + 4a − 12 and g(a) = a² − 5a + 6.",
    "இரு இருபடிக் கோவைகளையும் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-3-q2-ii": [
    "Factor out x from f(x) = x⁴ − 27a³x and apply the difference of cubes identity x³ − (3a)³ = (x − 3a)(x² + 3ax + 9a²).",
    "முதல் கோவையிலிருந்து x ஐ வெளியே எடுத்து x³ − (3a)³ ஐக் கனங்களின் வித்தியாச முற்றொருமையால் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-3-q3-i": [
    "Factor out the highest power of x from each polynomial and factorize the remaining quadratic.",
    "ஒவ்வொரு கோவையிலிருந்தும் பொதுவாக உள்ள x இன் மிகப்பெரிய அடுக்கை வெளியே எடுத்து, எஞ்சிய இருபடிக் கோவையைக் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-3-q3-ii": [
    "Factorize x⁴ + x²y² + y⁴ by completing the square: (x² + y²)² − (xy)² = (x² + xy + y²)(x² − xy + y²).",
    "இரண்டாவது கோவையை (x² + y²)² − (xy)² என எழுதி வர்க்கங்களின் வித்தியாச முற்றொருமையால் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-3-q4-i": [
    "Factorize p(x) = a² − 12a + 35 into (a − 7)(a − 5). Since a = 7 and a = 5 are roots of LCM = a³ − 10a² + 11a + 70, divide the cubic by (a − 7)(a − 5) to factorize the LCM completely.",
    "p(x) ஐ (a − 7)(a − 5) எனக் காரணிப்படுத்துக. மீ.சி.ம. ஆக உள்ள முப்படிக் கோவையின் பூச்சியங்கள் 7, 5 என்பதால் அதனை இப்பெருக்கற்பலனால் வகுத்து மீதமுள்ள காரணியைக் காண்க."
  ],
  "c10-3-ex3-3-q4-ii": [
    "Factorize x⁴ + x²y² + y⁴ into (x² + xy + y²)(x² − xy + y²) so that the LCM is expressed in terms of quadratic factors.",
    "x⁴ + x²y² + y⁴ ஐ (x² + xy + y²)(x² − xy + y²) எனக் காரணிப்படுத்தி மீ.சி.ம. ஐ எழுதுக."
  ],
  "c10-3-ex3-4-q1-i": [
    "Factorize the numerator x² − 1 using the difference of squares identity (x − 1)(x + 1), and factor out x from the denominator x² + x.",
    "தொகுதியை வர்க்கங்களின் வித்தியாசமாக (x − 1)(x + 1) எனவும் பகுதியை x(x + 1) எனவும் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-4-q1-ii": [
    "Factorize the numerator x² − 11x + 18 into (x − 9)(x − 2) and the denominator x² − 4x + 4 into (x − 2)².",
    "தொகுதி (x − 9)(x − 2) என்றும் பகுதி (x − 2)² என்றும் காரணிப்படும்."
  ],
  "c10-3-ex3-4-q1-iii": [
    "Factor out 9x from the numerator 9x² + 81x and factor out x from the denominator x³ + 8x² − 9x.",
    "தொகுதியிலிருந்து 9x ஐயும் பகுதியிலிருந்து x ஐயும் பொதுக்காரணியாக வெளியே எடுக்க."
  ],
  "c10-3-ex3-4-q1-iv": [
    "Factorize the numerator p² − 3p − 40 into (p − 8)(p + 5) and factor out 2p from the denominator 2p³ − 24p² + 64p.",
    "தொகுதியை (p − 8)(p + 5) எனக் காரணிப்படுத்துக. பகுதியிலிருந்து 2p ஐ வெளியே எடுக்க."
  ],
  "c10-3-ex3-4-q2-i": [
    "The rational expression y/(y² − 25) is already in its lowest form. It is undefined when the denominator equals zero, so set y² − 25 = 0.",
    "இக்கோவை எளிய வடிவில் உள்ளது. பகுதி பூச்சியமாகும்போது கோவை வரையறுக்கப்படாது. எனவே y² − 25 = 0 என்க."
  ],
  "c10-3-ex3-4-q2-ii": [
    "The rational expression t/(t² − 5t + 6) is in lowest form. Set the denominator equal to zero and factorize the quadratic trinomial.",
    "இக்கோவை எளிய வடிவில் உள்ளது. பகுதியைப் பூச்சியத்திற்குச் சமப்படுத்தி இருபடிக் கோவையைக் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-4-q2-iii": [
    "First reduce the rational expression to its lowest form by factorizing the numerator x² + 6x + 8 = (x + 4)(x + 2) and the denominator x² + x − 2 = (x + 2)(x − 1), then cancelling (x + 2).",
    "தொகுதியை (x + 4)(x + 2) எனவும் பகுதியை (x + 2)(x − 1) எனவும் காரணிப்படுத்துக. x ≠ −2 எனும்போது பொதுக்காரணி x + 2 ஐ நீக்கலாம்."
  ],
  "c10-3-ex3-4-q2-iv": [
    "Factorize the numerator x³ − 27 = (x − 3)(x² + 3x + 9) and factorize the denominator x³ + x² − 6x = x(x² + x − 6) = x(x + 3)(x − 2). Since there are no common factors, the expression is already in its lowest form.",
    "தொகுதியைக் கனங்களின் வித்தியாசமாகக் காரணிப்படுத்துக. பகுதி x(x + 3)(x − 2). பொதுக்காரணி இல்லாததால் இதுவே எளிய வடிவம்."
  ],
  "c10-3-ex3-5-q1-i": [
    "Multiply the numerators together and the denominators together, combining powers of identical variables.",
    "தொகுதிகளை ஒன்றாகவும் பகுதிகளை ஒன்றாகவும் பெருக்குக. ஒரே அடியுள்ள அடுக்குகளைப் பெருக்கும்போது அடுக்கெண்களைக் கூட்டுக."
  ],
  "c10-3-ex3-5-q1-ii": [
    "Factorize both quadratic numerators: p² − 10p + 21 = (p − 7)(p − 3) and p² + p − 12 = (p + 4)(p − 3).",
    "முதல் தொகுதியை (p − 7)(p − 3) என்றும் இரண்டாவது தொகுதியை (p + 4)(p − 3) என்றும் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-5-q1-iii": [
    "Factor out 4 from the denominator 4t − 8 and factor out 6 from the numerator 6t − 12.",
    "4t − 8 இலிருந்து 4 ஐயும் 6t − 12 இலிருந்து 6 ஐயும் பொதுக்காரணியாக வெளியே எடுக்க."
  ],
  "c10-3-ex3-5-q2-i": [
    "Factorize 9x² − 16y² = (3x)² − (4y)² as (3x + 4y)(3x − 4y), and factorize 2x² + 3x − 20 into (2x − 5)(x + 4).",
    "வர்க்கங்களின் வித்தியாசமாக 9x² − 16y² ஐக் காரணிப்படுத்துக. 2x² + 3x − 20 ஐ (2x − 5)(x + 4) என எழுதுக."
  ],
  "c10-3-ex3-5-q2-ii": [
    "Factorize each polynomial: x³ − y³ = (x − y)(x² + xy + y²), 3x² + 9xy + 6y² = 3(x + y)(x + 2y), x² + 2xy + y² = (x + y)², and x² − y² = (x − y)(x + y).",
    "கனங்களின் வித்தியாசம், வர்க்கங்களின் வித்தியாசம் ஆகிய முற்றொருமைகளைப் பயன்படுத்தி எல்லாக் கோவைகளையும் காரணிப்படுத்துக. இரண்டாவது தொகுதி (x + y)²."
  ],
  "c10-3-ex3-5-q3-i": [
    "Rewrite division by the second fraction as multiplication by its reciprocal, and factorize all four polynomials.",
    "இரண்டாவது பின்னத்தின் தலைகீழியால் பெருக்கலாக வகுத்தலை மாற்றுக. பின்னர் நான்கு கோவைகளையும் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-5-q3-ii": [
    "Convert division into multiplication by the reciprocal and factorize each quadratic expression: b² + 3b − 28 = (b + 7)(b − 4), b² + 4b + 4 = (b + 2)², b² − 5b − 14 = (b − 7)(b + 2), and b² − 49 = (b − 7)(b + 7).",
    "இரண்டாவது பின்னத்தின் தலைகீழியால் பெருக்கி, நான்கு இருபடிக் கோவைகளையும் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-5-q3-iii": [
    "Multiply by the reciprocal of the second rational expression and factorize x² − x − 6 into (x − 3)(x + 2).",
    "இரண்டாவது கோவையின் தலைகீழியால் பெருக்குக. x² − x − 6 ஐ (x − 3)(x + 2) எனக் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-5-q3-iv": [
    "Multiply by the reciprocal of the divisor and factorize each polynomial: 12t² − 22t + 8 = 2(3t − 4)(2t − 1), 2t² + 4t = 2t(t + 2), and 3t² + 2t − 8 = (3t − 4)(t + 2).",
    "வகுக்கும் கோவையின் தலைகீழியால் பெருக்குக. முதல் தொகுதியை 2(3t − 4)(2t − 1) என்றும் மற்ற கோவைகளை 2t(t + 2), (3t − 4)(t + 2) என்றும் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-5-q4": [
    "Factorize and simplify x and y separately to their lowest forms.",
    "x, y ஆகியவற்றின் தொகுதிகளையும் பகுதிகளையும் காரணிப்படுத்தித் தனித்தனியே சுருக்குக."
  ],
  "c10-3-ex3-5-q5": [
    "Write the given division relationship p(x) / q(x) = (x − 7)/(x + 2) and factorize p(x) = x² − 5x − 14 into (x − 7)(x + 2).",
    "கொடுக்கப்பட்ட ஈவைப் பயன்படுத்தி p(x), q(x) இடையிலான தொடர்பை எழுதுக. p(x) ஐ (x − 7)(x + 2) எனக் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-6-q1-i": [
    "Since both rational expressions have the same denominator (x − 2), add their numerators over the common denominator (x − 2).",
    "இரண்டு பின்னங்களுக்கும் ஒரே பகுதி x − 2 என்பதால், பகுதியை மாற்றாமல் தொகுதிகளைக் கூட்டுக."
  ],
  "c10-3-ex3-6-q1-ii": [
    "Take the LCM of the denominators (x + 3)(x − 2) and combine the numerators.",
    "பகுதிகளின் மீ.சி.ம. (x + 3)(x − 2). இரு பின்னங்களையும் இப்பொதுப் பகுதிக்கு மாற்றித் தொகுதிகளைக் கூட்டுக."
  ],
  "c10-3-ex3-6-q1-iii": [
    "Since y − x = −(x − y), rewrite the second fraction with denominator (x − y) by changing the plus sign to a minus sign.",
    "y − x = −(x − y) என்பதால் இரண்டாவது பின்னத்தின் குறியை மாற்றி ஒரே பகுதிக்கு எழுதுக."
  ],
  "c10-3-ex3-6-q2-i": [
    "Expand (2x + 1)(x − 2) = 2x² − 3x − 2 and subtract the second numerator (2x² − 5x + 2) over the common denominator (x − 4).",
    "முதல் தொகுதியை விரிவாக்கிப் பொதுப் பகுதி x − 4 மீது இரண்டாவது தொகுதியைக் கழிக்க. கழிக்கப்படும் தொகுதியின் எல்லா உறுப்புகளின் குறிகளையும் மாற்றுக."
  ],
  "c10-3-ex3-6-q2-ii": [
    "Factorize x² − 1 as (x − 1)(x + 1) so that the common denominator is (x − 1)(x + 1).",
    "x² − 1 ஐ (x − 1)(x + 1) எனக் காரணிப்படுத்தி இரண்டாவது பின்னத்தை அதே பகுதிக்கு மாற்றுக."
  ],
  "c10-3-ex3-6-q3": [
    "Write the subtraction with common denominator (x² + 2)² by multiplying the numerator and denominator of 1/(x² + 2) by (x² + 2).",
    "கழிக்க வேண்டிய பின்னத்தின் தொகுதியையும் பகுதியையும் x² + 2 ஆல் பெருக்கி, பொதுப் பகுதி (x² + 2)² ஐப் பெறுக."
  ],
  "c10-3-ex3-6-q4": [
    "Let P be the required rational expression. Then P = (x² + 6x + 8)/(x³ + 8) − 3/(x² − 2x + 4). First simplify (x² + 6x + 8)/(x³ + 8) by factorizing the numerator as (x + 2)(x + 4) and the denominator as (x + 2)(x² − 2x + 4).",
    "தேவையான கோவையை P என்க. முதல் கோவையிலிருந்து கொடுக்கப்பட்ட விடையைக் கழித்தால் P கிடைக்கும். முதல் கோவையின் தொகுதி, பகுதியைக் காரணிப்படுத்தி x + 2 ஐ நீக்குக."
  ],
  "c10-3-ex3-6-q5": [
    "First simplify the algebraic expression 1/(A − B) − 2B/(A² − B²) using A² − B² = (A − B)(A + B).",
    "A² − B² ஐ (A − B)(A + B) எனக் காரணிப்படுத்தி, கொடுக்கப்பட்ட வேறுபாட்டைப் பொதுப் பகுதிக்கு மாற்றிச் சுருக்குக."
  ],
  "c10-3-ex3-6-q6": [
    "Evaluate A + B, A − B, and A ÷ B from A = x/(x + 1) and B = 1/(x + 1).",
    "A மற்றும் B இன் மதிப்புகளைப் பயன்படுத்தி அவற்றின் கூட்டுத்தொகை, வேறுபாடு மற்றும் ஈவைக் காண்க."
  ],
  "c10-3-ex3-6-q7": [
    "Find the fraction of the work completed by each person in 1 hour: Pari completes 1/4 of the work per hour, and Yuvan completes 1/6 of the work per hour.",
    "ஒரு மணி நேரத்தில் பாரி வேலையில் நான்கில் ஒரு பங்கையும் யுவன் ஆறில் ஒரு பங்கையும் செய்வார்கள்."
  ],
  "c10-3-ex3-6-q8": [
    "Let the price of bananas be ₹ x per kg; then the price of apples is ₹ 2x per kg. Using Weight = Total Cost / Price per kg, express the weight of apples and bananas in terms of x.",
    "ஒரு கிலோ வாழைப்பழத்தின் விலை ₹x எனில், ஒரு கிலோ ஆப்பிளின் விலை ₹2x. செலவிட்ட தொகையை ஒரு கிலோவின் விலையால் வகுத்து ஒவ்வொரு பழத்தின் எடையையும் எழுதுக."
  ],
  "c10-3-ex3-7-q1-i": [
    "First divide the numerical coefficients (400 ÷ 100 = 4) and cancel the common powers of each variable using aᵐ / aⁿ = aᵐ⁻ⁿ.",
    "400 ஐ 100 ஆல் வகுக்க. ஒரே அடியுள்ள அடுக்குகளை வகுக்கும்போது அடுக்கெண்களைக் கழிக்க. x இன் அடுக்கு பகுதியில் அதிகமாக இருப்பதால் பகுதியில் x⁴ எஞ்சும்."
  ],
  "c10-3-ex3-7-q1-ii": [
    "Factor the numerator using a² + 2ab + b² = (a + b)². Notice 7 = (√7)², 2 = (√2)², and 2√14 x = 2(√7 x)(√2), so the numerator is a perfect square (√7 x + √2)².",
    "தொகுதியில் முதல், கடைசி உறுப்புகள் முறையே √7 x மற்றும் √2 இன் வர்க்கங்கள். நடு உறுப்பு அவற்றின் பெருக்கற்பலனின் இருமடங்கு. எனவே தொகுதி (√7 x + √2)²."
  ],
  "c10-3-ex3-7-q1-iii": [
    "Notice that (b − c)⁴ appears twice in the denominator. Add their exponents using aᵐ × aⁿ = aᵐ⁺ⁿ: (b − c)⁴ × (b − c)⁴ = (b − c)⁸. Then cancel (b − c)⁸ in the numerator with (b − c)⁸ in the denominator (for b ≠ c).",
    "பகுதியில் (b − c)⁴ இருமுறை வருவதால் அவற்றின் பெருக்கற்பலன் (b − c)⁸. b ≠ c என்பதால் இக்காரணியைத் தொகுதியிலும் பகுதியிலும் நீக்கலாம்."
  ],
  "c10-3-ex3-7-q2-i": [
    "Write the first and last terms as squares: 4x² = (2x)² and 25 = 5². Check whether the middle term equals 2 × (2x) × 5 = 20x; since it matches, apply a² + 2ab + b² = (a + b)² with a = 2x and b = 5.",
    "முதல் உறுப்பை (2x)² எனவும் கடைசி உறுப்பை 5² எனவும் எழுதுக. நடு உறுப்பு 2 × 2x × 5 என்பதால் இக்கோவை (2x + 5)²."
  ],
  "c10-3-ex3-7-q2-ii": [
    "Group the three square terms together first: 9x² + 16y² + 25z² = (3x)² + (4y)² + (5z)². Look at the cross terms: −24xy and −40yz are both negative (both contain y), while +30xz is positive.",
    "வர்க்க உறுப்புகள் (3x)², (4y)², (5z)². y இடம்பெறும் இரண்டு பெருக்கல் உறுப்புகளும் எதிர்க்குறியுடன் இருப்பதால் இடை உறுப்பை −4y என எடுக்க."
  ],
  "c10-3-ex3-7-q2-iii": [
    "Factor each of the three quadratic polynomials by splitting the middle term. For 4x² − 9x + 2, product = 4 × 2 = 8 and sum = −9 (so −8 and −1). For 7x² − 13x − 2, product = −14 and sum = −13 (so −14 and +1).",
    "நடு உறுப்பைப் பிரித்து மூன்று இருபடிக் கோவைகளையும் காரணிப்படுத்துக. இதற்கான எண் சோடிகள் முறையே −8 மற்றும் −1, −14 மற்றும் 1, −7 மற்றும் 4."
  ],
  "c10-3-ex3-7-q2-iv": [
    "Clear the fractions inside each bracket by factoring out 1/6, 1/2, and 1/3 respectively, then factor each resulting integer-coefficient quadratic by splitting the middle term.",
    "மூன்று அடைப்புக்குறிகளிலிருந்தும் முறையே 1/6, 1/2, 1/3 ஐ வெளியே எடுக்க. எஞ்சிய முழு எண் கெழுக்களுள்ள கோவைகளை நடு உறுப்பைப் பிரித்துக் காரணிப்படுத்துக."
  ],
  "c10-3-ex3-8-q1-i": [
    "The polynomial is already in descending powers of x. Take the square root of the leading term x⁴, which is x². Put x² as both the first quotient term and first divisor, subtract x⁴ × 1 = x⁴ (x² · x² = x⁴), and bring down −12x³ + 42x².",
    "உறுப்புகள் x இன் இறங்கு அடுக்கு வரிசையில் உள்ளன. முதல் உறுப்பின் வர்க்கமூலம் x². அதன் வர்க்கத்தைக் கழித்து அடுத்த இரு உறுப்புகளை இறக்குக."
  ],
  "c10-3-ex3-8-q1-ii": [
    "The terms are out of order, so first rewrite the polynomial in descending powers of x: 4x⁴ − 28x³ + 37x² + 42x + 9. Take √(4x⁴) = 2x² as the first quotient term, subtract (2x²)² = 4x⁴, and bring down −28x³ + 37x².",
    "x இன் அடுக்குகளின் இறங்கு வரிசையில் கோவையை எழுதுக. முதல் உறுப்பின் வர்க்கமூலம் 2x². அதன் வர்க்கத்தைக் கழித்து −28x³ + 37x² ஐ இறக்குக."
  ],
  "c10-3-ex3-8-q1-iii": [
    "Insert 0x³ and 0x as placeholders for the missing odd-degree terms so terms align neatly by degree: 16x⁴ + 0x³ + 8x² + 0x + 1. Take √(16x⁴) = 4x² as the first quotient term and subtract (4x²)² = 16x⁴.",
    "இல்லாத படிகளுக்கு 0x³, 0x என எழுதுக. முதல் உறுப்பின் வர்க்கமூலம் 4x². அதன் வர்க்கத்தைக் கழிக்க."
  ],
  "c10-3-ex3-8-q1-iv": [
    "The terms are already in descending powers of x. Take √(121x⁴) = 11x² as the first quotient term, subtract (11x²)² = 121x⁴, and bring down −198x³ − 183x².",
    "முதல் உறுப்பின் வர்க்கமூலம் 11x². அதன் வர்க்கத்தைக் கழித்து −198x³ − 183x² ஐ இறக்குக."
  ],
  "c10-3-ex3-8-q2-i": [
    "Apply the division method in descending powers of x. First quotient term is √(4x⁴) = 2x²; subtract (2x²)² = 4x²·x² = 4x⁴ and bring down −12x³ + 37x².",
    "இறங்கு வரிசையில் வகுத்தல் முறையைத் தொடங்குக. முதல் உறுப்பின் வர்க்கமூலம் 2x². அதன் வர்க்கத்தைக் கழித்து அடுத்த இரு உறுப்புகளை இறக்குக."
  ],
  "c10-3-ex3-8-q2-ii": [
    "Notice the unknown coefficients a and b are on the x⁴ and x³ terms, whereas the constant and x terms (100 and 220x) are known. Write the polynomial in ascending powers of x so we can start from 100: 100 + 220x + 361x² + bx³ + ax⁴.",
    "தெரிந்த மாறிலி 100 இலிருந்து தொடங்க x இன் ஏறு அடுக்கு வரிசையில் எழுதுக. முதல் உறுப்பின் வர்க்கமூலம் 10."
  ],
  "c10-3-ex3-8-q3-i": [
    "Use the division method in descending powers of x. Take √(36x⁴) = 6x² as the first quotient term, subtract (6x²)² = 36x⁴, and bring down −60x³ + 61x².",
    "இறங்கு வரிசையில் முதல் உறுப்பின் வர்க்கமூலம் 6x². அதன் வர்க்கத்தைக் கழித்து −60x³ + 61x² ஐ இறக்குக."
  ],
  "c10-3-ex3-8-q3-ii": [
    "Begin the division method in descending powers of x. Take √(x⁴) = x² as the first quotient term, subtract (x²)² = x⁴, and bring down −8x³ + mx².",
    "இறங்கு வரிசையில் முதல் உறுப்பின் வர்க்கமூலம் x². அதன் வர்க்கத்தைக் கழித்து −8x³ + mx² ஐ இறக்குக."
  ],
  "c10-3-ex3-9-q1-i": [
    "If α and β are the roots of a quadratic equation, its standard form is x² − (α + β)x + αβ = 0. Here, sum of the roots (α + β) = −9 and product of the roots (αβ) = 20.",
    "மூலங்கள் α, β எனில் சமன்பாடு x² − (α + β)x + αβ = 0. இங்கு மூலங்களின் கூடுதல் −9, பெருக்கற்பலன் 20."
  ],
  "c10-3-ex3-9-q1-ii": [
    "Substitute sum α + β = 5/3 and product αβ = 4 into x² − (α + β)x + αβ = 0.",
    "மூலங்களின் கூடுதல் 5/3, பெருக்கற்பலன் 4 ஆகியவற்றை x² − (α + β)x + αβ = 0 இல் பிரதியிடுக."
  ],
  "c10-3-ex3-9-q1-iii": [
    "Substitute sum α + β = −3/2 and product αβ = −1 into x² − (α + β)x + αβ = 0. Be careful with both signs: −(−3/2)x becomes +(3/2)x, and +(−1) becomes −1.",
    "மூலங்களின் கூடுதல் −3/2, பெருக்கற்பலன் −1 ஆகியவற்றைப் பிரதியிடுக. கூடுதலைக் கழிக்கும்போது x இன் கெழு நேர்க்குறியாகிறது. மாறிலி −1."
  ],
  "c10-3-ex3-9-q1-iv": [
    "Use the standard formula x² − (Sum of roots)x + (Product of roots) = 0 with sum α + β = −(2 − a)² and product αβ = (a + 5)².",
    "மூலங்களின் கூடுதல் −(2 − a)², பெருக்கற்பலன் (a + 5)² ஆகியவற்றைப் பொதுவடிவில் பிரதியிடுக."
  ],
  "c10-3-ex3-9-q2-i": [
    "Compare x² + 3x − 28 = 0 with the general quadratic equation ax² + bx + c = 0. Since x² has no written number in front, its coefficient is a = 1; also b = 3 and c = −28 (keep the negative sign with c).",
    "பொதுவடிவமான ax² + bx + c = 0 உடன் ஒப்பிடுக. x² இன் கெழு 1, x இன் கெழு 3, மாறிலி −28."
  ],
  "c10-3-ex3-9-q2-ii": [
    "Rewrite x² + 3x = 0 as x² + 3x + 0 = 0 and compare with ax² + bx + c = 0. Because there is no constant term, c = 0 (along with a = 1 and b = 3).",
    "மாறிலி உறுப்பு இல்லாததால் x² + 3x + 0 = 0 என எழுதுக. இங்கு a = 1, b = 3, c = 0."
  ],
  "c10-3-ex3-9-q2-iii": [
    "First bring the equation to standard quadratic form by multiplying every term by a² (with a ≠ 0) so the denominators clear, then move 10 to the left side.",
    "a ≠ 0 என்பதால் a² ஆல் எல்லா உறுப்புகளையும் பெருக்கிப் பின்னங்களை நீக்குக. 10 ஐ இடப்பக்கத்திற்குக் கொண்டு வருக."
  ],
  "c10-3-ex3-9-q2-iv": [
    "Compare 3y² − y − 4 = 0 with ay² + by + c = 0. Because −y = (−1)y, the coefficient b is −1, while a = 3 and c = −4.",
    "பொதுவடிவத்துடன் ஒப்பிடுக. −y இன் கெழு −1 என்பதால் a = 3, b = −1, c = −4."
  ],
  "c10-3-ex3-10-q1-i": [
    "Compare 4x² − 7x − 2 = 0 with ax² + bx + c = 0. Multiply the leading coefficient a = 4 by the constant term c = −2 to get product a × c = −8, while the middle coefficient is b = −7.",
    "முதல் கெழு 4, மாறிலி −2. அவற்றின் பெருக்கற்பலன் −8. பெருக்கற்பலன் −8 ஆகவும் கூட்டுத்தொகை −7 ஆகவும் உள்ள எண்கள் −8 மற்றும் 1."
  ],
  "c10-3-ex3-10-q1-ii": [
    "Expand both sides cleanly before moving terms: multiply 3 across (p² − 6) and p across (p + 5). Then subtract (p² + 5p) from both sides so the right-hand side becomes 0; notice both signs flip when moved to the left.",
    "இருபுறமும் அடைப்புக்குறிகளை விரிவாக்குக. இருபுறத்திலிருந்தும் p² + 5p ஐக் கழித்து அனைத்தையும் இடப்பக்கத்தில் எழுதுக."
  ],
  "c10-3-ex3-10-q1-iii": [
    "For √(a(a − 7)) to be a real number, the expression inside the square root must be non-negative: a(a − 7) ≥ 0. Square both sides to remove the radicals; on the right-hand side, (3√2)² = 3² × (√2)² = 9 × 2 = 18.",
    "வர்க்கமூலம் மெய்யெண்ணாக இருக்க a(a − 7) ≥ 0. இருபுறமும் வர்க்கப்படுத்துக. வலப்பக்கத்தில் (3√2)² = 18."
  ],
  "c10-3-ex3-10-q1-iv": [
    "Multiply a = √2 and c = 5√2 carefully: √2 × √2 = 2, so a × c = 5 × 2 = 10. Now find two numbers whose product is +10 and sum is b = +7: they are +2 and +5 (since 2 × 5 = 10 and 2 + 5 = 7).",
    "√2 மற்றும் 5√2 இன் பெருக்கற்பலன் 10. பெருக்கற்பலன் 10 ஆகவும் கூடுதல் 7 ஆகவும் உள்ள எண்கள் 2, 5."
  ],
  "c10-3-ex3-10-q1-v": [
    "Clear the fraction 1/8 by multiplying EVERY term on both sides of the equation by 8 (2x² × 8 = 16x², −x × 8 = −8x, (1/8) × 8 = 1, and 0 × 8 = 0).",
    "1/8 என்ற பின்னத்தை நீக்க இருபுறமும் உள்ள எல்லா உறுப்புகளையும் 8 ஆல் பெருக்குக."
  ],
  "c10-3-ex3-10-q2": [
    "Substitute G(n) = 15 into the given formula G(n) = (n² − n)/2. Clear the denominator 2 by multiplying both sides by 2, then subtract 30 from both sides to write standard quadratic form.",
    "கொடுக்கப்பட்ட சூத்திரத்தில் G(n) = 15 எனப் பிரதியிடுக. இருபுறமும் 2 ஆல் பெருக்கி 30 ஐக் கழித்தால் இருபடிச் சமன்பாடு கிடைக்கும்."
  ],
  "c10-3-ex3-11-q1-i": [
    "To complete the square, first make the coefficient of x² equal to 1 by dividing every term by 9 (including the constant 4 and 0). Simplify −12/9 to −4/3, then move the constant term +4/9 to the right-hand side as −4/9.",
    "x² இன் கெழுவை 1 ஆக்க எல்லா உறுப்புகளையும் 9 ஆல் வகுக்க. மாறிலியை வலப்பக்கத்திற்குக் கொண்டு செல்க."
  ],
  "c10-3-ex3-11-q1-ii": [
    "Note that x ≠ 1 so the denominator (x − 1) is never zero. Multiply both sides by (x − 1), expand (3x + 2)(x − 1) carefully, and collect all terms on one side to get a standard quadratic equation.",
    "x ≠ 1. இருபுறமும் x − 1 ஆல் பெருக்கி அடைப்புக்குறிகளை விரிவாக்கி எல்லா உறுப்புகளையும் ஒருபுறம் கொண்டு வருக."
  ],
  "c10-3-ex3-11-q2-i": [
    "Compare 2x² − 5x + 2 = 0 with ax² + bx + c = 0. Notice that the minus sign belongs to b, so b = −5, while a = 2 and c = 2.",
    "பொதுவடிவத்துடன் ஒப்பிட்டால் a = 2, b = −5, c = 2. நடு உறுப்பின் எதிர்க்குறியைக் கெழுவுடன் சேர்க்க."
  ],
  "c10-3-ex3-11-q2-ii": [
    "Compare √2 f² − 6f + 3√2 = 0 with af² + bf + c = 0. Identify a = √2, b = −6 (include the minus sign), and c = 3√2.",
    "f என்ற மாறியின் கெழுக்களை அடையாளம் காண்க. a = √2, b = −6, c = 3√2."
  ],
  "c10-3-ex3-11-q2-iii": [
    "Compare 3y² − 20y − 23 = 0 with ay² + by + c = 0. Both b and c carry minus signs: a = 3, b = −20, c = −23.",
    "பொதுவடிவத்துடன் ஒப்பிடும்போது a = 3, b = −20, c = −23. கடைசி இரு கெழுக்களும் எதிர்மறையானவை."
  ],
  "c10-3-ex3-11-q2-iv": [
    "Here the quadratic variable is y while a and b are parameters. To avoid confusion with the standard coefficients, write A = 36, B = −12a, and C = a² − b².",
    "இங்கு மாறி y. கெழுக்களை அளபுருக்கள் a, b உடன் குழப்பாமல் A = 36, B = −12a, C = a² − b² என எழுதுக."
  ],
  "c10-3-ex3-11-q3": [
    "Substitute d = 11.25 into d = t² − 0.75t. To remove decimals cleanly, convert 0.75 = 3/4 and 11.25 = 45/4 (or multiply every term by 4) so all coefficients become integers.",
    "தூரம் d = 11.25 எனப் பிரதியிடுக. இருபுறமும் 4 ஆல் பெருக்கினால் 0.75, 11.25 ஆகிய தசம எண்கள் நீங்கும்."
  ],
  "c10-3-ex3-12-q1": [
    "Let the required non-zero number be x; its reciprocal is 1/x. The difference between the number and its reciprocal is 24/5, giving x − 1/x = 24/5 (note x ≠ 0).",
    "எண்ணை x என்க. x ≠ 0 என்பதால் அதன் தலைகீழி 1/x. கொடுக்கப்பட்ட வித்தியாசத்தைப் பயன்படுத்திச் சமன்பாடு அமைக்க."
  ],
  "c10-3-ex3-12-q2": [
    "Because the pathway goes all the way around (both left and right, and both top and bottom), each outer dimension increases by w + w = 2w. Thus outer width = (12 + 2w) m and outer length = (16 + 2w) m.",
    "இருபுறங்களிலும் நடைபாதை இருப்பதால் ஒவ்வொரு வெளி அளவும் 2w அதிகரிக்கும். மொத்தப் பரப்பு (12 + 2w)(16 + 2w)."
  ],
  "c10-3-ex3-12-q3": [
    "Let the original speed be x km/hr (x > 0). Using Time = Distance / Speed, the original time is 90/x hours and the faster time is 90/(x + 15) hours. Convert 30 minutes to hours: 30/60 = 1/2 hour.",
    "பேருந்தின் வேகம் x கி.மீ/மணி என்க. பயண நேரம் தூரத்தை வேகத்தால் வகுத்துக் கிடைக்கும். இரு நேரங்களின் வேறுபாடு 30 நிமிடங்கள், அதாவது அரை மணி."
  ],
  "c10-3-ex3-12-q4": [
    "Let the sister’s present age be x years; then the girl’s present age is 2x years. Five years hence (after 5 years), their ages will be (x + 5) and (2x + 5).",
    "தங்கையின் தற்போதைய வயது x எனில் அக்காவின் வயது 2x. ஐந்து ஆண்டுகளில் வயதுகள் x + 5 மற்றும் 2x + 5."
  ],
  "c10-3-ex3-12-q5": [
    "Let the pole be at point R on the circle boundary. Because PQ is a diameter, the angle in a semicircle is a right angle (∠PRQ = 90°). Let the shorter distance QR = x m; then the longer distance PR = (x + 4) m, and hypotenuse PQ = 20 m.",
    "கம்பம் R இல் இருப்பதாகக் கொள்க. PQ விட்டம் என்பதால் ∠PRQ செங்கோணம். குறைந்த தூரத்தை x மீ என்றும் மற்றதை x + 4 மீ என்றும் எழுதுக."
  ],
  "c10-3-ex3-12-q6": [
    "Total number of bees = 2x² (with x > 0 as a positive integer). Half of the group is (2x²)/2 = x², so √(half of the group) = √(x²) = x. Eight-ninth of the group is (8/9)(2x²) = (16/9)x².",
    "மொத்தம் 2x²; x நேர்மறை. பாதியின் வர்க்கமூலம் x. மொத்தத்தில் ஒன்பதில் எட்டுப் பங்கு 16x²/9. இவற்றுடன் எஞ்சிய 2 தேனீக்களையும் கூட்டுக."
  ],
  "c10-3-ex3-12-q7": [
    "Let the person stand at a distance x m from the first gallery (4 singers); since the galleries are 70 m apart, the distance from the second gallery (9 singers) is (70 − x) m, with 0 < x < 70.",
    "முதல் அரங்கிலிருந்து தூரம் x மீ எனில் இரண்டாவது அரங்கிலிருந்து 70 − x மீ. இடையில் நிற்பதால் 0 < x < 70. குறிப்பைப் பயன்படுத்தி 4:9 ஐத் தூரங்களின் வர்க்க விகிதத்திற்குச் சமப்படுத்துக."
  ],
  "c10-3-ex3-12-q8": [
    "Let the width of the gravel path be w m (with 0 < w < 5). Because the path runs along all four sides, the side of the inner flower bed is 10 − 2w m.",
    "பாதையின் அகலம் w மீ என்க. 0 < w < 5. மலர் மேடையின் பக்கம் 10 − 2w. மொத்தப் பரப்பு 100 சதுர மீட்டர்; அதிலிருந்து மேடையின் பரப்பைக் கழித்தால் பாதையின் பரப்பு கிடைக்கும்."
  ],
  "c10-3-ex3-12-q9": [
    "Let one leg of the right triangle be x cm and the other leg be y cm. Because the perimeter is 56 cm and the hypotenuse is 25 cm, the sum of the two legs is x + y = 56 − 25 = 31 cm, so y = (31 − x) cm.",
    "கர்ணத்தைச் சுற்றளவிலிருந்து கழித்தால் மற்ற இரு பக்கங்களின் கூடுதல் 31 செ.மீ. ஒன்றை x எனில் மற்றது 31 − x."
  ],
  "c10-3-ex3-13-q1-i": [
    "Compare the given equation 15x² + 11x + 2 = 0 with the standard quadratic form ax² + bx + c = 0, where a is the coefficient of x², b is the coefficient of x, and c is the constant term.",
    "பொதுவடிவத்துடன் ஒப்பிட்டு x² இன் கெழு 15, x இன் கெழு 11, மாறிலி 2 என எழுதுக."
  ],
  "c10-3-ex3-13-q1-ii": [
    "Compare x² − x − 1 = 0 with the standard quadratic equation ax² + bx + c = 0, where a is the coefficient of x², b is the coefficient of x, and c is the constant term. Watch the negative signs on b and c.",
    "பொதுவடிவத்துடன் ஒப்பிட்டால் a = 1, b = −1, c = −1. இரு எதிர்க்குறிகளையும் கவனிக்க."
  ],
  "c10-3-ex3-13-q1-iii": [
    "Compare √2 t² − 3t + 3√2 = 0 with the standard quadratic form at² + bt + c = 0 (here t is the variable, a is the coefficient of t², b is the coefficient of t, and c is the constant term).",
    "இங்கு மாறி t. t² இன் கெழு √2, t இன் கெழு −3, மாறிலி 3√2."
  ],
  "c10-3-ex3-13-q1-iv": [
    "Compare 9y² − 6√2 y + 2 = 0 with the standard quadratic form ay² + by + c = 0 (where y is the variable, a is the coefficient of y², b is the coefficient of y, and c is the constant term).",
    "இங்கு மாறி y. பொதுவடிவத்துடன் ஒப்பிட்டால் a = 9, b = −6√2, c = 2."
  ],
  "c10-3-ex3-13-q1-v": [
    "Because the letters a, b, c, d already appear inside the equation, write the standard quadratic form using capital letters Ax² + Bx + C = 0, where A is the coefficient of x² (non-zero because a ≠ 0 and b ≠ 0), B is the coefficient of.",
    "அளபுருக்களிலிருந்து வேறுபடுத்த x², x, மாறிலி ஆகியவற்றின் கெழுக்களை A, B, C என்க. a, b இரண்டும் பூச்சியமல்ல என்பதால் A ≠ 0."
  ],
  "c10-3-ex3-13-q2-i": [
    "Compare (5k − 6)x² + 2kx + 1 = 0 with the standard quadratic form ax² + bx + c = 0, where a is the coefficient of x², b is the coefficient of x, and c is the constant term.",
    "கெழுக்கள் 5k − 6, 2k, 1. இருபடிச் சமன்பாடாக இருக்க 5k − 6 ≠ 0; எனவே k ≠ 6/5."
  ],
  "c10-3-ex3-13-q2-ii": [
    "Compare kx² + (6k + 2)x + 16 = 0 with ax² + bx + c = 0, where a is the coefficient of x² (with k ≠ 0 so the equation remains quadratic), b is the coefficient of x, and c is the constant term.",
    "கெழுக்கள் k, 6k + 2, 16. இருபடிச் சமன்பாட்டிற்கு k ≠ 0."
  ],
  "c10-3-ex3-13-q3": [
    "Because a, b, and c appear in the given equation, denote the standard quadratic coefficients by capital letters A, B, and C in Ax² + Bx + C = 0, where A is the coefficient of x² (with a − b ≠ 0 for a quadratic equation), B is the.",
    "இங்கு கெழுக்கள் A = a − b, B = b − c, C = c − a. இருபடிச் சமன்பாடாக இருக்க A ≠ 0."
  ],
  "c10-3-ex3-13-q4": [
    "Use capital letters A, B, and C for the coefficients of Ax² + Bx + C = 0 so they stay distinct from the parameters a and b. For the equation to be quadratic, its leading coefficient A = a − b must be non-zero (so a ≠ b).",
    "A = a − b, B = −6(a + b), C = −9(a − b) என்க. இது இருபடிச் சமன்பாடு என்பதால் a ≠ b."
  ],
  "c10-3-ex3-13-q5": [
    "Write the equation in standard quadratic form Ax² + Bx + C = 0 using capital letters A, B, and C so they are distinct from a, b, and c (with A = c² − ab ≠ 0 for a quadratic equation).",
    "கொடுக்கப்பட்ட சமன்பாட்டின் கெழுக்களை A, B, C எனக் குறிக்க. இருபடிச் சமன்பாட்டிற்கு முதல் கெழு c² − ab ≠ 0."
  ],
  "c10-3-ex3-14-q1-i": [
    "Here α and β represent the two roots of a quadratic equation (with α ≠ 0 and β ≠ 0 so the denominators are defined), α + β is the sum of the roots, and αβ is the product of the roots.",
    "α, β இரண்டும் பூச்சியமல்ல. பொதுப் பகுதி 3αβ உடன் பின்னங்களைக் கூட்டுக."
  ],
  "c10-3-ex3-14-q1-ii": [
    "Here α and β are non-zero roots, α + β is the sum of the roots, and αβ is the product of the roots. Notice the lowest common denominator of α²β and β²α is α²β²: multiply the first fraction by β/β and the second by α/α.",
    "α, β பூச்சியமல்ல. பகுதிகளின் மீ.சி.ம. α²β² என்பதால் இரு பின்னங்களையும் இப்பகுதிக்கு மாற்றிக் கூட்டுக."
  ],
  "c10-3-ex3-14-q1-iii": [
    "Here α and β represent the two roots, α + β is their sum, and αβ is their product. Expand the product (3α − 1)(3β − 1) term by term.",
    "இரண்டு அடைப்புக்குறிகளையும் உறுப்புவாரியாகப் பெருக்குக."
  ],
  "c10-3-ex3-14-q1-iv": [
    "Here α and β are non-zero roots, α + β is the sum of the roots, and αβ is their product. Combine the fractions using the common denominator αβ and expand the numerator.",
    "α, β பூச்சியமல்ல. பொதுப் பகுதி αβ உடன் பின்னங்களைக் கூட்டித் தொகுதியை விரிவாக்குக."
  ],
  "c10-3-ex3-14-q2-i": [
    "Compare 2x² − 7x + 5 = 0 with the standard quadratic form ax² + bx + c = 0, where a is the coefficient of x², b is the coefficient of x, and c is the constant term.",
    "கொடுக்கப்பட்ட சமன்பாட்டின் கெழுக்கள் a = 2, b = −7, c = 5."
  ],
  "c10-3-ex3-14-q2-ii": [
    "Compare 2x² − 7x + 5 = 0 with ax² + bx + c = 0 (where a = 2, b = −7, c = 5) to find the sum of roots α + β = −b/a and the product of roots αβ = c/a.",
    "கெழுக்களிலிருந்து α + β = 7/2, αβ = 5/2 எனக் காண்க."
  ],
  "c10-3-ex3-14-q2-iii": [
    "From 2x² − 7x + 5 = 0 (with a = 2, b = −7, c = 5), we have sum of roots α + β = 7/2 and product of roots αβ = 5/2. Also compute α² + β² = (α + β)² − 2αβ = 49/4 − 5 = 29/4 so we can substitute it directly below.",
    "மூலங்களின் கூடுதல் 7/2, பெருக்கற்பலன் 5/2. வர்க்க முற்றொருமையால் α² + β² = 29/4."
  ],
  "c10-3-ex3-14-q3-i": [
    "Compare x² + 6x − 4 = 0 with ax² + bx + c = 0 (a = 1, b = 6, c = −4) to find the sum α + β = −b/a and product αβ = c/a of the original roots α and β.",
    "முதல் சமன்பாட்டின் கெழுக்களிலிருந்து α + β = −6, αβ = −4."
  ],
  "c10-3-ex3-14-q3-ii": [
    "From x² + 6x − 4 = 0 (with a = 1, b = 6, c = −4), the sum and product of the original roots α and β are α + β = −6 and αβ = −4 (so neither root is zero, and 2/α, 2/β are well defined).",
    "α + β = −6, αβ = −4. பெருக்கற்பலன் பூச்சியமல்ல என்பதால் இரு மூலங்களின் தலைகீழிகளும் வரையறுக்கப்பட்டவை."
  ],
  "c10-3-ex3-14-q3-iii": [
    "From x² + 6x − 4 = 0 (with a = 1, b = 6, c = −4), we have α + β = −6 and αβ = −4.",
    "கொடுக்கப்பட்ட சமன்பாட்டில் α + β = −6, αβ = −4."
  ],
  "c10-3-ex3-14-q4": [
    "Because the letter a is the unknown coefficient of x, write the standard quadratic form using capital letters Ax² + Bx + C = 0 (with A = 7, B = a, C = 2). For roots α and β, the sum is α + β = −B/A and the product is αβ = C/A.",
    "முதல் கெழு 7, அடுத்த கெழு a, மாறிலி 2 என்பதால் α + β = −a/7, αβ = 2/7."
  ],
  "c10-3-ex3-14-q5": [
    "Write 2y² − ay + 64 = 0 in standard form Ay² + By + C = 0 (with A = 2, B = −a, C = 64). Let the two roots be α and β; since one root is twice the other, set β = 2α so the two roots are α and 2α.",
    "ஒரு மூலம் மற்றதன் இருமடங்கு என்பதால் மூலங்களை α, 2α எனக் கொள்க. கெழுக்கள் 2, −a, 64."
  ],
  "c10-3-ex3-14-q6": [
    "Compare 3x² + kx + 81 = 0 with ax² + bx + c = 0 (a = 3, b = k, c = 81). Since one root is the square of the other, define the two real roots as α and α².",
    "ஒரு மூலம் மற்றதன் வர்க்கம் என்பதால் மெய் மூலங்களை α, α² என்க. கெழுக்கள் 3, k, 81."
  ],
  "c10-3-ex3-15-q1-i": [
    "In direct variation the output per unit of input is constant. This gives a straight line through the origin, and the slope is the output gained for one additional input unit.",
    "நேர்மாறலில் ஓர் உள்ளீட்டு அலகுக்கான வெளியீடு மாறாது. எனவே வரைபடம் ஆதி வழிச் செல்லும் நேர்க்கோடு. ஓர் உள்ளீட்டு அலகைச் சேர்க்கும்போது அதிகரிக்கும் வெளியீடே கோட்டின் சாய்வு."
  ],
  "c10-3-ex3-15-q1-ii": [
    "In direct variation the output per unit of input is constant. This gives a straight line through the origin, and the slope is the output gained for one additional input unit.",
    "நேர்மாறலில் ஓர் உள்ளீட்டு அலகுக்கான வெளியீடு மாறாது. எனவே வரைபடம் ஆதி வழிச் செல்லும் நேர்க்கோடு. ஓர் உள்ளீட்டு அலகைச் சேர்க்கும்போது அதிகரிக்கும் வெளியீடே கோட்டின் சாய்வு."
  ],
  "c10-3-ex3-15-q2-i": [
    "For inverse variation, the input times the output stays constant. Use the positive branch here and read the requested coordinate by moving from the known axis value to the curve.",
    "எதிர்மாறலில் உள்ளீட்டையும் வெளியீட்டையும் பெருக்கிய மதிப்பு மாறாது. இங்கு நேர்மப் பகுதியைப் பயன்படுத்துக. தெரிந்த அச்சு மதிப்பிலிருந்து வளைவை அடைந்து கேட்ட ஆயத்தைப் படிக்கவும்."
  ],
  "c10-3-ex3-15-q2-ii": [
    "For inverse variation, the input times the output stays constant. Use the positive branch here and read the requested coordinate by moving from the known axis value to the curve.",
    "எதிர்மாறலில் உள்ளீட்டையும் வெளியீட்டையும் பெருக்கிய மதிப்பு மாறாது. இங்கு நேர்மப் பகுதியைப் பயன்படுத்துக. தெரிந்த அச்சு மதிப்பிலிருந்து வளைவை அடைந்து கேட்ட ஆயத்தைப் படிக்கவும்."
  ],
  "c10-3-ex3-15-q3-i": [
    "In direct variation the output per unit of input is constant. This gives a straight line through the origin, and the slope is the output gained for one additional input unit.",
    "நேர்மாறலில் ஓர் உள்ளீட்டு அலகுக்கான வெளியீடு மாறாது. எனவே வரைபடம் ஆதி வழிச் செல்லும் நேர்க்கோடு. ஓர் உள்ளீட்டு அலகைச் சேர்க்கும்போது அதிகரிக்கும் வெளியீடே கோட்டின் சாய்வு."
  ],
  "c10-3-ex3-15-q3-ii": [
    "In direct variation the output per unit of input is constant. This gives a straight line through the origin, and the slope is the output gained for one additional input unit.",
    "நேர்மாறலில் ஓர் உள்ளீட்டு அலகுக்கான வெளியீடு மாறாது. எனவே வரைபடம் ஆதி வழிச் செல்லும் நேர்க்கோடு. ஓர் உள்ளீட்டு அலகைச் சேர்க்கும்போது அதிகரிக்கும் வெளியீடே கோட்டின் சாய்வு."
  ],
  "c10-3-ex3-15-q4-i": [
    "With equal pipes, doubling the number of pipes halves the filling time for a fixed job. Check the product in each table column before drawing the inverse-variation model.",
    "ஒரே திறனுள்ள குழாய்களின் எண்ணிக்கையை இருமடங்காக்கினால், அதே வேலையை முடிக்கும் நேரம் பாதியாகும். எதிர்மாறல் வரைபடத்தை வரையும்முன் அட்டவணையின் ஒவ்வொரு நிரலிலும் பெருக்கற்பலனைச் சரிபார்க்கவும்."
  ],
  "c10-3-ex3-15-q4-ii": [
    "With equal pipes, doubling the number of pipes halves the filling time for a fixed job. Check the product in each table column before drawing the inverse-variation model.",
    "ஒரே திறனுள்ள குழாய்களின் எண்ணிக்கையை இருமடங்காக்கினால், அதே வேலையை முடிக்கும் நேரம் பாதியாகும். எதிர்மாறல் வரைபடத்தை வரையும்முன் அட்டவணையின் ஒவ்வொரு நிரலிலும் பெருக்கற்பலனைச் சரிபார்க்கவும்."
  ],
  "c10-3-ex3-15-q5-i": [
    "The total prize is fixed. The number of participants times each person’s share equals that total, while only whole-number participant counts are possible.",
    "மொத்தப் பரிசுத்தொகை மாறாது. பங்கேற்பாளர் எண்ணிக்கையையும் ஒருவரின் பங்கையும் பெருக்கினால் அந்தத் தொகை கிடைக்கும். பங்கேற்பாளர் எண்ணிக்கை முழு எண்ணாகவே இருக்க வேண்டும்."
  ],
  "c10-3-ex3-15-q5-ii": [
    "The total prize is fixed. The number of participants times each person’s share equals that total, while only whole-number participant counts are possible.",
    "மொத்தப் பரிசுத்தொகை மாறாது. பங்கேற்பாளர் எண்ணிக்கையையும் ஒருவரின் பங்கையும் பெருக்கினால் அந்தத் தொகை கிடைக்கும். பங்கேற்பாளர் எண்ணிக்கை முழு எண்ணாகவே இருக்க வேண்டும்."
  ],
  "c10-3-ex3-15-q6-i": [
    "In direct variation the output per unit of input is constant. This gives a straight line through the origin, and the slope is the output gained for one additional input unit.",
    "நேர்மாறலில் ஓர் உள்ளீட்டு அலகுக்கான வெளியீடு மாறாது. எனவே வரைபடம் ஆதி வழிச் செல்லும் நேர்க்கோடு. ஓர் உள்ளீட்டு அலகைச் சேர்க்கும்போது அதிகரிக்கும் வெளியீடே கோட்டின் சாய்வு."
  ],
  "c10-3-ex3-15-q6-ii": [
    "In direct variation the output per unit of input is constant. This gives a straight line through the origin, and the slope is the output gained for one additional input unit.",
    "நேர்மாறலில் ஓர் உள்ளீட்டு அலகுக்கான வெளியீடு மாறாது. எனவே வரைபடம் ஆதி வழிச் செல்லும் நேர்க்கோடு. ஓர் உள்ளீட்டு அலகைச் சேர்க்கும்போது அதிகரிக்கும் வெளியீடே கோட்டின் சாய்வு."
  ],
  "c10-4-ex4-1-q4": [
    "Match equal angles before comparing sides. Two equal angle pairs determine the third pair automatically and give similar triangles.",
    "பக்கங்களை ஒப்பிடும்முன் சமமான கோணங்களை இணைக்கவும். இரண்டு சோடி கோணங்கள் சமமானால் மூன்றாவது சோடியும் சமமாகும். எனவே முக்கோணங்கள் வடிவொத்தவை."
  ],
  "c10-4-ex4-1-q5": [
    "The hypotenuse lies opposite the right angle. Use that fact to choose which length is squared on its own in the Pythagorean equation.",
    "கர்ணம் செங்கோணத்திற்கு எதிரில் உள்ளது. பித்தாகரஸ் சமன்பாட்டில் எந்த நீளத்தின் வர்க்கம் தனியாக இருக்க வேண்டும் என்பதை இதைக் கொண்டு தீர்மானிக்கவும்."
  ],
  "c10-4-ex4-1-q6": [
    "Read the corresponding angles in the order given by the similarity statement. Matching those vertices first prevents dividing one side by an unrelated side.",
    "வடிவொத்த முக்கோணங்கள் கூறப்பட்ட வரிசையில் ஒத்த கோணங்களைப் படிக்கவும். முனைகளை முதலில் பொருத்தினால் தொடர்பில்லாத பக்கங்களைக் கொண்டு விகிதம் அமைப்பதைத் தவிர்க்கலாம்."
  ],
  "c10-4-ex4-1-q7-i": [
    "Match equal angles before comparing sides. Two equal angle pairs determine the third pair automatically and give similar triangles.",
    "பக்கங்களை ஒப்பிடும்முன் சமமான கோணங்களை இணைக்கவும். இரண்டு சோடி கோணங்கள் சமமானால் மூன்றாவது சோடியும் சமமாகும். எனவே முக்கோணங்கள் வடிவொத்தவை."
  ],
  "c10-4-ex4-1-q7-ii": [
    "Match equal angles before comparing sides. Two equal angle pairs determine the third pair automatically and give similar triangles.",
    "பக்கங்களை ஒப்பிடும்முன் சமமான கோணங்களை இணைக்கவும். இரண்டு சோடி கோணங்கள் சமமானால் மூன்றாவது சோடியும் சமமாகும். எனவே முக்கோணங்கள் வடிவொத்தவை."
  ],
  "c10-4-ex4-1-q7-iii": [
    "Read the corresponding angles in the order given by the similarity statement. Matching those vertices first prevents dividing one side by an unrelated side.",
    "வடிவொத்த முக்கோணங்கள் கூறப்பட்ட வரிசையில் ஒத்த கோணங்களைப் படிக்கவும். முனைகளை முதலில் பொருத்தினால் தொடர்பில்லாத பக்கங்களைக் கொண்டு விகிதம் அமைப்பதைத் தவிர்க்கலாம்."
  ],
  "c10-4-ex4-1-q7-iv": [
    "Read the corresponding angles in the order given by the similarity statement. Matching those vertices first prevents dividing one side by an unrelated side.",
    "வடிவொத்த முக்கோணங்கள் கூறப்பட்ட வரிசையில் ஒத்த கோணங்களைப் படிக்கவும். முனைகளை முதலில் பொருத்தினால் தொடர்பில்லாத பக்கங்களைக் கொண்டு விகிதம் அமைப்பதைத் தவிர்க்கலாம்."
  ],
  "c10-4-ex4-1-q8": [
    "A scale factor acts on both the base and the perpendicular height of similar triangles. The area factor is the square of the length factor.",
    "வடிவொத்த முக்கோணங்களில் அடியும் செங்குத்து உயரமும் ஒரே அளவுக் காரணியால் மாறும். பரப்புக் காரணி நீளக் காரணியின் வர்க்கம்."
  ],
  "c10-4-ex4-1-q9": [
    "Match equal angles before comparing sides. Two equal angle pairs determine the third pair automatically and give similar triangles.",
    "பக்கங்களை ஒப்பிடும்முன் சமமான கோணங்களை இணைக்கவும். இரண்டு சோடி கோணங்கள் சமமானால் மூன்றாவது சோடியும் சமமாகும். எனவே முக்கோணங்கள் வடிவொத்தவை."
  ],
  "c10-4-ex4-1-q10": [
    "Mark equally spaced steps on the auxiliary ray. A parallel through the chosen division point transfers the same fraction to the triangle side by Thales’ theorem.",
    "துணைக்கதிரில் சம இடைவெளிகளைப் பிரிக்கவும். தேர்ந்தெடுத்த பிரிப்புப் புள்ளி வழியாக வரையும் இணைக்கோடு தேல்ஸ் தேற்றத்தின்படி அதே பின்னத்தை முக்கோணப் பக்கத்துக்கு மாற்றுகிறது."
  ],
  "c10-4-ex4-1-q11": [
    "Mark equally spaced steps on the auxiliary ray. A parallel through the chosen division point transfers the same fraction to the triangle side by Thales’ theorem.",
    "துணைக்கதிரில் சம இடைவெளிகளைப் பிரிக்கவும். தேர்ந்தெடுத்த பிரிப்புப் புள்ளி வழியாக வரையும் இணைக்கோடு தேல்ஸ் தேற்றத்தின்படி அதே பின்னத்தை முக்கோணப் பக்கத்துக்கு மாற்றுகிறது."
  ],
  "c10-4-ex4-1-q12": [
    "Mark equally spaced steps on the auxiliary ray. A parallel through the chosen division point transfers the same fraction to the triangle side by Thales’ theorem.",
    "துணைக்கதிரில் சம இடைவெளிகளைப் பிரிக்கவும். தேர்ந்தெடுத்த பிரிப்புப் புள்ளி வழியாக வரையும் இணைக்கோடு தேல்ஸ் தேற்றத்தின்படி அதே பின்னத்தை முக்கோணப் பக்கத்துக்கு மாற்றுகிறது."
  ],
  "c10-4-ex4-1-q13": [
    "Mark equally spaced steps on the auxiliary ray. A parallel through the chosen division point transfers the same fraction to the triangle side by Thales’ theorem.",
    "துணைக்கதிரில் சம இடைவெளிகளைப் பிரிக்கவும். தேர்ந்தெடுத்த பிரிப்புப் புள்ளி வழியாக வரையும் இணைக்கோடு தேல்ஸ் தேற்றத்தின்படி அதே பின்னத்தை முக்கோணப் பக்கத்துக்கு மாற்றுகிறது."
  ],
  "c10-4-ex4-2-q1-i": [
    "Parallel lines produce matching angles. The resulting similar triangles give proportional sides, or equivalently equal cut ratios on the two sides.",
    "இணைகோடுகள் ஒத்த கோணங்களை உருவாக்குகின்றன. அதனால் கிடைக்கும் வடிவொத்த முக்கோணங்களின் பக்கங்கள் விகிதத்தில் அமையும். இரு பக்கங்களிலும் வெட்டப்படும் பகுதிகளின் விகிதங்களும் சமம்."
  ],
  "c10-4-ex4-2-q1-ii": [
    "Parallel lines produce matching angles. The resulting similar triangles give proportional sides, or equivalently equal cut ratios on the two sides.",
    "இணைகோடுகள் ஒத்த கோணங்களை உருவாக்குகின்றன. அதனால் கிடைக்கும் வடிவொத்த முக்கோணங்களின் பக்கங்கள் விகிதத்தில் அமையும். இரு பக்கங்களிலும் வெட்டப்படும் பகுதிகளின் விகிதங்களும் சமம்."
  ],
  "c10-4-ex4-2-q2": [
    "A diagonal divides the trapezium into two triangles. The parallel across it divides that same diagonal in one ratio, so both triangles use the same ratio.",
    "மூலைவிட்டம் சரிவகத்தை இரு முக்கோணங்களாகப் பிரிக்கிறது. அதைக் கடக்கும் இணைக்கோடு அதே மூலைவிட்டத்தை ஒரு விகிதத்தில் பிரிப்பதால் இரு முக்கோணங்களிலும் அந்த விகிதமே பொருந்தும்."
  ],
  "c10-4-ex4-2-q3": [
    "Subtract each inner segment from its full side before comparing the two ratios. The converse of Thales’ theorem applies when the corresponding ratios agree.",
    "இரு விகிதங்களையும் ஒப்பிடும்முன் ஒவ்வொரு முழுப் பக்கத்திலிருந்தும் உட்பகுதியைக் கழிக்கவும். ஒத்த விகிதங்கள் சமமானால் தேல்ஸ் தேற்றத்தின் மறுதலை பொருந்தும்."
  ],
  "c10-4-ex4-2-q4-i": [
    "Parallel lines produce matching angles. The resulting similar triangles give proportional sides, or equivalently equal cut ratios on the two sides.",
    "இணைகோடுகள் ஒத்த கோணங்களை உருவாக்குகின்றன. அதனால் கிடைக்கும் வடிவொத்த முக்கோணங்களின் பக்கங்கள் விகிதத்தில் அமையும். இரு பக்கங்களிலும் வெட்டப்படும் பகுதிகளின் விகிதங்களும் சமம்."
  ],
  "c10-4-ex4-2-q4-ii": [
    "Parallel lines produce matching angles. The resulting similar triangles give proportional sides, or equivalently equal cut ratios on the two sides.",
    "இணைகோடுகள் ஒத்த கோணங்களை உருவாக்குகின்றன. அதனால் கிடைக்கும் வடிவொத்த முக்கோணங்களின் பக்கங்கள் விகிதத்தில் அமையும். இரு பக்கங்களிலும் வெட்டப்படும் பகுதிகளின் விகிதங்களும் சமம்."
  ],
  "c10-4-ex4-2-q5": [
    "Opposite sides of the rhombus are parallel. That gives a smaller similar triangle inside the larger one, while all four rhombus sides share one length.",
    "சாய்சதுரத்தின் எதிர்ப்பக்கங்கள் இணை. இதனால் பெரிய முக்கோணத்துக்குள் ஒரு சிறிய வடிவொத்த முக்கோணம் கிடைக்கும். சாய்சதுரத்தின் நான்கு பக்கங்களுக்கும் ஒரே நீளம்."
  ],
  "c10-4-ex4-2-q6": [
    "A diagonal divides the trapezium into two triangles. The parallel across it divides that same diagonal in one ratio, so both triangles use the same ratio.",
    "மூலைவிட்டம் சரிவகத்தை இரு முக்கோணங்களாகப் பிரிக்கிறது. அதைக் கடக்கும் இணைக்கோடு அதே மூலைவிட்டத்தை ஒரு விகிதத்தில் பிரிப்பதால் இரு முக்கோணங்களிலும் அந்த விகிதமே பொருந்தும்."
  ],
  "c10-4-ex4-2-q7": [
    "Parallel lines produce matching angles. The resulting similar triangles give proportional sides, or equivalently equal cut ratios on the two sides.",
    "இணைகோடுகள் ஒத்த கோணங்களை உருவாக்குகின்றன. அதனால் கிடைக்கும் வடிவொத்த முக்கோணங்களின் பக்கங்கள் விகிதத்தில் அமையும். இரு பக்கங்களிலும் வெட்டப்படும் பகுதிகளின் விகிதங்களும் சமம்."
  ],
  "c10-4-ex4-2-q8-i": [
    "Check that the lengths can form a nondegenerate triangle before applying the bisector theorem. A longest side equal to the sum of the other two gives collinear points.",
    "கோண இருசமவெட்டித் தேற்றத்தைப் பயன்படுத்தும்முன் கொடுக்கப்பட்ட நீளங்கள் உண்மையான முக்கோணத்தை அமைக்குமா எனச் சரிபார்க்கவும். மிக நீண்ட பக்கம் மற்ற இரு பக்கங்களின் கூடுதலுக்குச் சமமெனில் புள்ளிகள் ஒரே கோட்டில் அமையும்."
  ],
  "c10-4-ex4-2-q8-ii": [
    "An internal angle bisector divides the opposite side in the ratio of the adjacent sides. Keep the order of adjacent sides matched to the corresponding pieces.",
    "உட்கோண இருசமவெட்டி எதிர்ப்பக்கத்தை அடுத்துள்ள இரு பக்கங்களின் விகிதத்தில் பிரிக்கிறது. அடுத்துள்ள பக்கங்களை அவற்றுக்கு ஒத்த பிரிவுகளின் அதே வரிசையில் எழுதுக."
  ],
  "c10-4-ex4-2-q9": [
    "An internal angle bisector divides the opposite side in the ratio of the adjacent sides. Keep the order of adjacent sides matched to the corresponding pieces.",
    "உட்கோண இருசமவெட்டி எதிர்ப்பக்கத்தை அடுத்துள்ள இரு பக்கங்களின் விகிதத்தில் பிரிக்கிறது. அடுத்துள்ள பக்கங்களை அவற்றுக்கு ஒத்த பிரிவுகளின் அதே வரிசையில் எழுதுக."
  ],
  "c10-4-ex4-2-q10": [
    "An internal angle bisector divides the opposite side in the ratio of the adjacent sides. Keep the order of adjacent sides matched to the corresponding pieces.",
    "உட்கோண இருசமவெட்டி எதிர்ப்பக்கத்தை அடுத்துள்ள இரு பக்கங்களின் விகிதத்தில் பிரிக்கிறது. அடுத்துள்ள பக்கங்களை அவற்றுக்கு ஒத்த பிரிவுகளின் அதே வரிசையில் எழுதுக."
  ],
  "c10-4-ex4-2-q11": [
    "The chord and the fixed vertex angle determine a circular arc. The median condition picks a point on that arc at the required distance from the base midpoint.",
    "நாணும் நிர்ணயிக்கப்பட்ட முனைக் கோணமும் ஒரு வட்டவில்லைக் காட்டுகின்றன. நடுக்கோட்டின் நீளம், அடியின் நடுப்புள்ளியிலிருந்து தேவையான தொலைவில் அந்த வில்லிலுள்ள புள்ளியைத் தேர்ந்தெடுக்கிறது."
  ],
  "c10-4-ex4-2-q12": [
    "The chord and the fixed vertex angle determine a circular arc. The median condition picks a point on that arc at the required distance from the base midpoint.",
    "நாணும் நிர்ணயிக்கப்பட்ட முனைக் கோணமும் ஒரு வட்டவில்லைக் காட்டுகின்றன. நடுக்கோட்டின் நீளம், அடியின் நடுப்புள்ளியிலிருந்து தேவையான தொலைவில் அந்த வில்லிலுள்ள புள்ளியைத் தேர்ந்தெடுக்கிறது."
  ],
  "c10-4-ex4-2-q13": [
    "The fixed vertex angle locates a circular arc. The fixed altitude locates a line parallel to the base. Their intersection satisfies both requirements.",
    "நிர்ணயிக்கப்பட்ட முனைக் கோணம் ஒரு வட்டவில்லைக் காட்டுகிறது. நிர்ணயிக்கப்பட்ட குத்துக்கோட்டு உயரம் அடிக்கு இணையான கோட்டைக் காட்டுகிறது. அவற்றின் வெட்டுப்புள்ளி இரண்டு நிபந்தனைகளையும் நிறைவேற்றும்."
  ],
  "c10-4-ex4-2-q14": [
    "The fixed vertex angle locates a circular arc. The fixed altitude locates a line parallel to the base. Their intersection satisfies both requirements.",
    "நிர்ணயிக்கப்பட்ட முனைக் கோணம் ஒரு வட்டவில்லைக் காட்டுகிறது. நிர்ணயிக்கப்பட்ட குத்துக்கோட்டு உயரம் அடிக்கு இணையான கோட்டைக் காட்டுகிறது. அவற்றின் வெட்டுப்புள்ளி இரண்டு நிபந்தனைகளையும் நிறைவேற்றும்."
  ],
  "c10-4-ex4-2-q15": [
    "Find the vertex using the angle arc and the angle-bisector condition together. At the end check that the constructed line through the marked base point makes two equal angles.",
    "கோண வில்லையும் கோண இருசமவெட்டி நிபந்தனையையும் சேர்த்து முனையைக் காண்க. இறுதியில் குறித்த அடிப்புள்ளி வழிச் செல்லும் கோடு இரு சமக் கோணங்களை அமைக்கிறதா எனச் சரிபார்க்கவும்."
  ],
  "c10-4-ex4-2-q16": [
    "Find the vertex using the angle arc and the angle-bisector condition together. At the end check that the constructed line through the marked base point makes two equal angles.",
    "கோண வில்லையும் கோண இருசமவெட்டி நிபந்தனையையும் சேர்த்து முனையைக் காண்க. இறுதியில் குறித்த அடிப்புள்ளி வழிச் செல்லும் கோடு இரு சமக் கோணங்களை அமைக்கிறதா எனச் சரிபார்க்கவும்."
  ],
  "c10-4-ex4-3-q1": [
    "Perpendicular horizontal and vertical distances form the legs of a right triangle. The direct segment is its diagonal, found by taking the square root of the sum of the squared legs.",
    "ஒன்றுக்கொன்று செங்குத்தான கிடைமட்ட, செங்குத்துத் தொலைவுகள் செங்கோண முக்கோணத்தின் இரு பக்கங்கள். அவற்றின் வர்க்கங்களைக் கூட்டி வர்க்கமூலம் எடுத்தால் நேரடிக் கோட்டுத்துண்டின் நீளம் கிடைக்கும்."
  ],
  "c10-4-ex4-3-q2": [
    "Perpendicular horizontal and vertical distances form the legs of a right triangle. The direct segment is its diagonal, found by taking the square root of the sum of the squared legs.",
    "ஒன்றுக்கொன்று செங்குத்தான கிடைமட்ட, செங்குத்துத் தொலைவுகள் செங்கோண முக்கோணத்தின் இரு பக்கங்கள். அவற்றின் வர்க்கங்களைக் கூட்டி வர்க்கமூலம் எடுத்தால் நேரடிக் கோட்டுத்துண்டின் நீளம் கிடைக்கும்."
  ],
  "c10-4-ex4-3-q3": [
    "Perpendicular horizontal and vertical distances form the legs of a right triangle. The direct segment is its diagonal, found by taking the square root of the sum of the squared legs.",
    "ஒன்றுக்கொன்று செங்குத்தான கிடைமட்ட, செங்குத்துத் தொலைவுகள் செங்கோண முக்கோணத்தின் இரு பக்கங்கள். அவற்றின் வர்க்கங்களைக் கூட்டி வர்க்கமூலம் எடுத்தால் நேரடிக் கோட்டுத்துண்டின் நீளம் கிடைக்கும்."
  ],
  "c10-4-ex4-3-q4": [
    "Use the right-triangle equation together with the stated relationship between the lengths. A candidate for a side length must be positive and satisfy the original conditions.",
    "செங்கோண முக்கோணச் சமன்பாட்டுடன் நீளங்களுக்கு இடையே கொடுக்கப்பட்ட தொடர்பையும் பயன்படுத்துக. பக்க நீளத்திற்கான மதிப்பு நேர்மமாகவும் முதற் நிபந்தனைகளுக்குப் பொருந்துவதாகவும் இருக்க வேண்டும்."
  ],
  "c10-4-ex4-3-q5": [
    "Use the right-triangle equation together with the stated relationship between the lengths. A candidate for a side length must be positive and satisfy the original conditions.",
    "செங்கோண முக்கோணச் சமன்பாட்டுடன் நீளங்களுக்கு இடையே கொடுக்கப்பட்ட தொடர்பையும் பயன்படுத்துக. பக்க நீளத்திற்கான மதிப்பு நேர்மமாகவும் முதற் நிபந்தனைகளுக்குப் பொருந்துவதாகவும் இருக்க வேண்டும்."
  ],
  "c10-4-ex4-3-q6": [
    "Perpendicular horizontal and vertical distances form the legs of a right triangle. The direct segment is its diagonal, found by taking the square root of the sum of the squared legs.",
    "ஒன்றுக்கொன்று செங்குத்தான கிடைமட்ட, செங்குத்துத் தொலைவுகள் செங்கோண முக்கோணத்தின் இரு பக்கங்கள். அவற்றின் வர்க்கங்களைக் கூட்டி வர்க்கமூலம் எடுத்தால் நேரடிக் கோட்டுத்துண்டின் நீளம் கிடைக்கும்."
  ],
  "c10-4-ex4-3-q7": [
    "Splitting the base creates shorter right triangles with a common perpendicular leg. Writing the base pieces using one variable lets the common square terms cancel when equations are compared.",
    "அடியைப் பிரித்தால் ஒரு பொதுச் செங்குத்துப் பக்கத்தைக் கொண்ட சிறிய செங்கோண முக்கோணங்கள் கிடைக்கும். அடிப்பகுதிகளை ஒரே மாறியால் எழுதினால் சமன்பாடுகளை ஒப்பிடும்போது பொது வர்க்க உறுப்புகள் நீங்கும்."
  ],
  "c10-4-ex4-3-q8": [
    "Splitting the base creates shorter right triangles with a common perpendicular leg. Writing the base pieces using one variable lets the common square terms cancel when equations are compared.",
    "அடியைப் பிரித்தால் ஒரு பொதுச் செங்குத்துப் பக்கத்தைக் கொண்ட சிறிய செங்கோண முக்கோணங்கள் கிடைக்கும். அடிப்பகுதிகளை ஒரே மாறியால் எழுதினால் சமன்பாடுகளை ஒப்பிடும்போது பொது வர்க்க உறுப்புகள் நீங்கும்."
  ],
  "c10-5-ex5-1-q1-i": [
    "The two sets of diagonal products give the signed double area. Take the absolute value at the end, since direction around the triangle can change the sign.",
    "இரு குறுக்குப் பெருக்குத் தொகைகளின் வித்தியாசம் குறியுடன் கூடிய இருமடங்குப் பரப்பு. முக்கோணத்தைச் சுற்றும் திசை குறியை மாற்றலாம். எனவே இறுதியில் தனிமதிப்பை எடுத்துக்கொள்க."
  ],
  "c10-5-ex5-1-q1-ii": [
    "The two sets of diagonal products give the signed double area. Take the absolute value at the end, since direction around the triangle can change the sign.",
    "இரு குறுக்குப் பெருக்குத் தொகைகளின் வித்தியாசம் குறியுடன் கூடிய இருமடங்குப் பரப்பு. முக்கோணத்தைச் சுற்றும் திசை குறியை மாற்றலாம். எனவே இறுதியில் தனிமதிப்பை எடுத்துக்கொள்க."
  ],
  "c10-5-ex5-1-q2-i": [
    "Three points on a single line have zero perpendicular height, so their triangle area is zero. This remains true for vertical lines, where ordinary slope division fails.",
    "மூன்று புள்ளிகளும் ஒரே நேர்க்கோட்டில் இருந்தால் செங்குத்து உயரம் பூச்சியம். எனவே அவற்றின் முக்கோணப் பரப்பு பூச்சியம். சாய்வுக்கு வகுத்தல் இயலாத குத்துக்கோடுகளுக்கும் இது பொருந்தும்."
  ],
  "c10-5-ex5-1-q2-ii": [
    "Three points on a single line have zero perpendicular height, so their triangle area is zero. This remains true for vertical lines, where ordinary slope division fails.",
    "மூன்று புள்ளிகளும் ஒரே நேர்க்கோட்டில் இருந்தால் செங்குத்து உயரம் பூச்சியம். எனவே அவற்றின் முக்கோணப் பரப்பு பூச்சியம். சாய்வுக்கு வகுத்தல் இயலாத குத்துக்கோடுகளுக்கும் இது பொருந்தும்."
  ],
  "c10-5-ex5-1-q3-i": [
    "Substitute the three vertices taken in order into the triangle shoelace area formula (1/2)[(x₁y₂ + x₂y₃ + x₃y₁) − (x₂y₁ + x₃y₂ + x₁y₃)] = 20 and solve for p.",
    "வரிசைப்படி கொடுக்கப்பட்ட மூன்று முனைகளை முக்கோணப் பரப்பளவு சூத்திரத்தில் பிரதியிட்டு 20-க்குச் சமமாக்கி p-ஐக் காண்க."
  ],
  "c10-5-ex5-1-q3-ii": [
    "Apply the coordinate area formula to the three vertices taken in order, equate the expression to 32, and collect the p terms to solve.",
    "வரிசைப்படி உள்ள மூன்று முனைகளை ஆயத்தொலை முக்கோணப் பரப்பளவு சூத்திரத்தில் பிரதியிட்டு 32-க்குச் சமமாக்கி p மதிப்பைக் காண்க."
  ],
  "c10-5-ex5-1-q4-i": [
    "Three points on a single line have zero perpendicular height, so their triangle area is zero. This remains true for vertical lines, where ordinary slope division fails.",
    "மூன்று புள்ளிகளும் ஒரே நேர்க்கோட்டில் இருந்தால் செங்குத்து உயரம் பூச்சியம். எனவே அவற்றின் முக்கோணப் பரப்பு பூச்சியம். சாய்வுக்கு வகுத்தல் இயலாத குத்துக்கோடுகளுக்கும் இது பொருந்தும்."
  ],
  "c10-5-ex5-1-q4-ii": [
    "Three points on a single line have zero perpendicular height, so their triangle area is zero. This remains true for vertical lines, where ordinary slope division fails.",
    "மூன்று புள்ளிகளும் ஒரே நேர்க்கோட்டில் இருந்தால் செங்குத்து உயரம் பூச்சியம். எனவே அவற்றின் முக்கோணப் பரப்பு பூச்சியம். சாய்வுக்கு வகுத்தல் இயலாத குத்துக்கோடுகளுக்கும் இது பொருந்தும்."
  ],
  "c10-5-ex5-1-q5-i": [
    "Trace one circuit around the outside, including the edge back to the first vertex. The shoelace calculation follows that boundary, so swapping adjacent vertices can describe a different shape.",
    "வெளி எல்லையை ஒருமுறை சுற்றி, கடைசி முனையை முதல் முனையுடன் இணைக்கவும். குறுக்குப் பெருக்கல் கணக்கு அந்த எல்லையைப் பின்பற்றுகிறது. அடுத்தடுத்த முனைகளை மாற்றினால் வேறு வடிவம் கிடைக்கலாம்."
  ],
  "c10-5-ex5-1-q5-ii": [
    "Trace one circuit around the outside, including the edge back to the first vertex. The shoelace calculation follows that boundary, so swapping adjacent vertices can describe a different shape.",
    "வெளி எல்லையை ஒருமுறை சுற்றி, கடைசி முனையை முதல் முனையுடன் இணைக்கவும். குறுக்குப் பெருக்கல் கணக்கு அந்த எல்லையைப் பின்பற்றுகிறது. அடுத்தடுத்த முனைகளை மாற்றினால் வேறு வடிவம் கிடைக்கலாம்."
  ],
  "c10-5-ex5-1-q6": [
    "Substitute the four vertices (−4, −2), (−3, k), (3, −2), (2, 3) in order into the quadrilateral coordinate area formula and equate to 28.",
    "(−4, −2), (−3, k), (3, −2), (2, 3) ஆகிய முனைகளை வரிசைப்படி நாற்கரப் பரப்பளவு சூத்திரத்தில் பிரதியிட்டு 28-க்குச் சமமாக்கி k காண்க."
  ],
  "c10-5-ex5-1-q7": [
    "Three points on a single line have zero perpendicular height, so their triangle area is zero. This remains true for vertical lines, where ordinary slope division fails.",
    "மூன்று புள்ளிகளும் ஒரே நேர்க்கோட்டில் இருந்தால் செங்குத்து உயரம் பூச்சியம். எனவே அவற்றின் முக்கோணப் பரப்பு பூச்சியம். சாய்வுக்கு வகுத்தல் இயலாத குத்துக்கோடுகளுக்கும் இது பொருந்தும்."
  ],
  "c10-5-ex5-1-q8": [
    "A midpoint fixes the sum of the endpoint coordinates. Each vertex appears in two midpoint equations, so combining the equations isolates that vertex.",
    "ஒரு நடுப்புள்ளி இரு முனைகளின் ஆயக் கூடுதல்களைத் தீர்மானிக்கிறது. ஒவ்வொரு முனையும் இரு நடுப்புள்ளிச் சமன்பாடுகளில் இடம்பெறுகிறது. அவற்றைச் சேர்த்தும் கழித்தும் அம்முனையைத் தனியாகக் காணலாம்."
  ],
  "c10-5-ex5-1-q9": [
    "The larger outline includes both the pool and the patio. Subtract the area covered by the pool to leave only the surrounding region.",
    "வெளி எல்லைக்குள் நீச்சல் குளமும் அதைச் சுற்றிய பகுதியும் உள்ளன. குளத்தின் பரப்பைக் கழித்தால் சுற்றியுள்ள பகுதியின் பரப்பு மட்டும் எஞ்சும்."
  ],
  "c10-5-ex5-1-q10": [
    "After finding the available area, divide by the area needed for one shelf as the exercise’s area model directs. The quotient counts whole equal areas.",
    "கிடைக்கும் பரப்பைக் கண்டபின், பயிற்சியில் பயன்படுத்தும் பரப்பு முறையின்படி ஒரு தட்டுக்குத் தேவையான பரப்பால் வகுக்கவும். ஈவு சமமான முழுப் பகுதிகளின் எண்ணிக்கையைக் குறிக்கிறது."
  ],
  "c10-5-ex5-1-q11-i": [
    "The two sets of diagonal products give the signed double area. Take the absolute value at the end, since direction around the triangle can change the sign.",
    "இரு குறுக்குப் பெருக்குத் தொகைகளின் வித்தியாசம் குறியுடன் கூடிய இருமடங்குப் பரப்பு. முக்கோணத்தைச் சுற்றும் திசை குறியை மாற்றலாம். எனவே இறுதியில் தனிமதிப்பை எடுத்துக்கொள்க."
  ],
  "c10-5-ex5-1-q11-ii": [
    "The two sets of diagonal products give the signed double area. Take the absolute value at the end, since direction around the triangle can change the sign.",
    "இரு குறுக்குப் பெருக்குத் தொகைகளின் வித்தியாசம் குறியுடன் கூடிய இருமடங்குப் பரப்பு. முக்கோணத்தைச் சுற்றும் திசை குறியை மாற்றலாம். எனவே இறுதியில் தனிமதிப்பை எடுத்துக்கொள்க."
  ],
  "c10-5-ex5-1-q11-iii": [
    "Trace one circuit around the outside, including the edge back to the first vertex. The shoelace calculation follows that boundary, so swapping adjacent vertices can describe a different shape.",
    "வெளி எல்லையை ஒருமுறை சுற்றி, கடைசி முனையை முதல் முனையுடன் இணைக்கவும். குறுக்குப் பெருக்கல் கணக்கு அந்த எல்லையைப் பின்பற்றுகிறது. அடுத்தடுத்த முனைகளை மாற்றினால் வேறு வடிவம் கிடைக்கலாம்."
  ],
  "c10-5-ex5-2-q1-i": [
    "A vertical line has zero horizontal change and nonzero vertical change. Division by the horizontal change.",
    "குத்துக்கோட்டில் கிடைமட்ட மாற்றம் பூச்சியம், செங்குத்து மாற்றம் பூச்சியமல்ல. கிடைமட்ட மாற்றத்தால் வகுக்க இயலாது. x ஆயம் மாறாமல் இருக்கும்."
  ],
  "c10-5-ex5-2-q1-ii": [
    "A horizontal line keeps the vertical coordinate fixed. Its rise is zero even though the horizontal distance can be nonzero, so its slope is zero.",
    "கிடைக்கோட்டில் y ஆயம் மாறாது. கிடைமட்டத் தொலைவு பூச்சியமல்லாமல் இருந்தாலும் செங்குத்து மாற்றம் பூச்சியம். எனவே சாய்வு பூச்சியம்."
  ],
  "c10-5-ex5-2-q2-i": [
    "A horizontal line keeps the vertical coordinate fixed. Its rise is zero even though the horizontal distance can be nonzero, so its slope is zero.",
    "கிடைக்கோட்டில் y ஆயம் மாறாது. கிடைமட்டத் தொலைவு பூச்சியமல்லாமல் இருந்தாலும் செங்குத்து மாற்றம் பூச்சியம். எனவே சாய்வு பூச்சியம்."
  ],
  "c10-5-ex5-2-q2-ii": [
    "Inclination is measured anticlockwise from the positive horizontal axis. With positive slope, the angle lies between zero and ninety degrees.",
    "x அச்சின் நேர்த் திசையிலிருந்து கடிகாரச் சுற்றுக்கு எதிர்த்திசையில் சாய்வுக்கோணம் அளவிடப்படுகிறது. நேர்மச் சாய்வுக்கு கோணம் பூச்சியத்திற்கும் தொண்ணூறு பாகைக்கும் இடையில் இருக்கும்."
  ],
  "c10-5-ex5-2-q3-i": [
    "Use the same endpoint order in the numerator and denominator. Reversing both signs leaves the slope unchanged, provided the horizontal difference is nonzero.",
    "தொகுதியிலும் பகுதியிலும் முனைப்புள்ளிகளின் ஒரே வரிசையைப் பயன்படுத்துக. கிடைமட்ட வித்தியாசம் பூச்சியமல்ல எனில் இரு குறிகளையும் மாற்றினாலும் சாய்வு மாறாது."
  ],
  "c10-5-ex5-2-q3-ii": [
    "Use the same endpoint order in the numerator and denominator. Reversing both signs leaves the slope unchanged, provided the horizontal difference is nonzero.",
    "தொகுதியிலும் பகுதியிலும் முனைப்புள்ளிகளின் ஒரே வரிசையைப் பயன்படுத்துக. கிடைமட்ட வித்தியாசம் பூச்சியமல்ல எனில் இரு குறிகளையும் மாற்றினாலும் சாய்வு மாறாது."
  ],
  "c10-5-ex5-2-q4": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-2-q5": [
    "Two segments sharing a point lie on one straight line when their slopes agree. Compare changes from the same point and check the horizontal differences.",
    "ஒரு பொதுப் புள்ளியுள்ள இரு கோட்டுத்துண்டுகளின் சாய்வுகள் சமமானால் அவை ஒரே நேர்க்கோட்டில் அமையும். அதே புள்ளியிலிருந்து மாற்றங்களை ஒப்பிட்டு கிடைமட்ட வித்தியாசங்களைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-2-q6": [
    "Two segments sharing a point lie on one straight line when their slopes agree. Compare changes from the same point and check the horizontal differences.",
    "ஒரு பொதுப் புள்ளியுள்ள இரு கோட்டுத்துண்டுகளின் சாய்வுகள் சமமானால் அவை ஒரே நேர்க்கோட்டில் அமையும். அதே புள்ளியிலிருந்து மாற்றங்களை ஒப்பிட்டு கிடைமட்ட வித்தியாசங்களைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-2-q7": [
    "Use the same endpoint order in the numerator and denominator. Reversing both signs leaves the slope unchanged, provided the horizontal difference is nonzero.",
    "தொகுதியிலும் பகுதியிலும் முனைப்புள்ளிகளின் ஒரே வரிசையைப் பயன்படுத்துக. கிடைமட்ட வித்தியாசம் பூச்சியமல்ல எனில் இரு குறிகளையும் மாற்றினாலும் சாய்வு மாறாது."
  ],
  "c10-5-ex5-2-q8": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-2-q9-i": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-2-q9-ii": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-2-q10": [
    "Compare opposite sides as pairs in the given vertex order. A parallelogram needs both pairs to point in parallel directions.",
    "கொடுக்கப்பட்ட முனை வரிசையில் எதிர்ப்பக்கங்களைச் சோடியாக ஒப்பிடுக. இணைகரத்திற்கு இரண்டு சோடி எதிர்ப்பக்கங்களுமே இணையாக இருக்க வேண்டும்."
  ],
  "c10-5-ex5-2-q11": [
    "Both diagonals of a parallelogram share their midpoint. Equating the horizontal and vertical midpoint coordinates gives two separate equations for the unknown vertex.",
    "இணைகரத்தின் இரண்டு மூலைவிட்டங்களுக்கும் ஒரே நடுப்புள்ளி. அவற்றின் கிடைமட்ட, செங்குத்து நடுப்புள்ளி ஆயங்களைச் சமப்படுத்தினால் தெரியாத முனைக்கு இரு தனிச் சமன்பாடுகள் கிடைக்கும்."
  ],
  "c10-5-ex5-2-q12": [
    "Compute the slopes of all four sides AB, BC, CD, and DA; a quadrilateral is a trapezium when exactly one pair of opposite sides has equal slopes.",
    "AB, BC, CD, DA ஆகிய நான்கு பக்கங்களின் சாய்வுகளைக் கணக்கிடுக; சரியாக ஒரு எதிர்ப்பக்க இணை மட்டும் சம சாய்வு கொண்டால் அது சரிவகமாகும்."
  ],
  "c10-5-ex5-2-q13": [
    "Compare opposite sides as pairs in the given vertex order. A parallelogram needs both pairs to point in parallel directions.",
    "கொடுக்கப்பட்ட முனை வரிசையில் எதிர்ப்பக்கங்களைச் சோடியாக ஒப்பிடுக. இணைகரத்திற்கு இரண்டு சோடி எதிர்ப்பக்கங்களுமே இணையாக இருக்க வேண்டும்."
  ],
  "c10-5-ex5-3-q1-i": [
    "A line parallel to a coordinate axis has one fixed coordinate. Use the corresponding coordinate of the given point or the required distance to determine that constant.",
    "ஓர் ஆய அச்சுக்கு இணையான நேர்க்கோட்டில் ஓர் ஆயம் மாறாது. கொடுக்கப்பட்ட புள்ளியின் பொருத்தமான ஆயத்தையோ தேவையான தொலைவையோ வைத்து அந்த மாறிலியைத் தீர்மானிக்கவும்."
  ],
  "c10-5-ex5-3-q1-ii": [
    "A line parallel to a coordinate axis has one fixed coordinate. Use the corresponding coordinate of the given point or the required distance to determine that constant.",
    "ஓர் ஆய அச்சுக்கு இணையான நேர்க்கோட்டில் ஓர் ஆயம் மாறாது. கொடுக்கப்பட்ட புள்ளியின் பொருத்தமான ஆயத்தையோ தேவையான தொலைவையோ வைத்து அந்த மாறிலியைத் தீர்மானிக்கவும்."
  ],
  "c10-5-ex5-3-q2": [
    "Isolating y shows which part of the line changes with x. In slope-intercept form the coefficient of x is the slope, and setting x to zero gives the vertical intercept.",
    "y ஐத் தனியாக்கினால் x மாறும் போது எந்த உறுப்பு மாறுகிறது என்பது தெரியும். சாய்வு வடிவில் x இன் கெழு சாய்வு. x = 0 எனப் பிரதியிட்டால் செங்குத்து அச்சு வெட்டுத்துண்டு கிடைக்கும்."
  ],
  "c10-5-ex5-3-q3": [
    "Isolating y shows which part of the line changes with x. In slope-intercept form the coefficient of x is the slope, and setting x to zero gives the vertical intercept.",
    "y ஐத் தனியாக்கினால் x மாறும் போது எந்த உறுப்பு மாறுகிறது என்பது தெரியும். சாய்வு வடிவில் x இன் கெழு சாய்வு. x = 0 எனப் பிரதியிட்டால் செங்குத்து அச்சு வெட்டுத்துண்டு கிடைக்கும்."
  ],
  "c10-5-ex5-3-q4": [
    "Isolating y shows which part of the line changes with x. In slope-intercept form the coefficient of x is the slope, and setting x to zero gives the vertical intercept.",
    "y ஐத் தனியாக்கினால் x மாறும் போது எந்த உறுப்பு மாறுகிறது என்பது தெரியும். சாய்வு வடிவில் x இன் கெழு சாய்வு. x = 0 எனப் பிரதியிட்டால் செங்குத்து அச்சு வெட்டுத்துண்டு கிடைக்கும்."
  ],
  "c10-5-ex5-3-q5": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-3-q6": [
    "The point-slope form uses coordinate changes from a point already on the line. Substituting that point makes both changes zero, so the equation passes through it automatically.",
    "புள்ளி–சாய்வு வடிவம் ஏற்கெனவே கோட்டில் உள்ள ஒரு புள்ளியிலிருந்து ஆய மாற்றங்களைப் பயன்படுத்துகிறது. அந்தப் புள்ளியைப் பிரதியிட்டால் இரு மாற்றங்களும் பூச்சியம். கோடு அப்புள்ளி வழியாகச் செல்கிறது."
  ],
  "c10-5-ex5-3-q7-i": [
    "The point-slope form uses coordinate changes from a point already on the line. Substituting that point makes both changes zero, so the equation passes through it automatically.",
    "புள்ளி–சாய்வு வடிவம் ஏற்கெனவே கோட்டில் உள்ள ஒரு புள்ளியிலிருந்து ஆய மாற்றங்களைப் பயன்படுத்துகிறது. அந்தப் புள்ளியைப் பிரதியிட்டால் இரு மாற்றங்களும் பூச்சியம். கோடு அப்புள்ளி வழியாகச் செல்கிறது."
  ],
  "c10-5-ex5-3-q7-ii": [
    "The point-slope form uses coordinate changes from a point already on the line. Substituting that point makes both changes zero, so the equation passes through it automatically.",
    "புள்ளி–சாய்வு வடிவம் ஏற்கெனவே கோட்டில் உள்ள ஒரு புள்ளியிலிருந்து ஆய மாற்றங்களைப் பயன்படுத்துகிறது. அந்தப் புள்ளியைப் பிரதியிட்டால் இரு மாற்றங்களும் பூச்சியம். கோடு அப்புள்ளி வழியாகச் செல்கிறது."
  ],
  "c10-5-ex5-3-q8": [
    "The point-slope form uses coordinate changes from a point already on the line. Substituting that point makes both changes zero, so the equation passes through it automatically.",
    "புள்ளி–சாய்வு வடிவம் ஏற்கெனவே கோட்டில் உள்ள ஒரு புள்ளியிலிருந்து ஆய மாற்றங்களைப் பயன்படுத்துகிறது. அந்தப் புள்ளியைப் பிரதியிட்டால் இரு மாற்றங்களும் பூச்சியம். கோடு அப்புள்ளி வழியாகச் செல்கிறது."
  ],
  "c10-5-ex5-3-q9-i": [
    "A median joins a vertex to the midpoint of the opposite side. That midpoint supplies the second point needed to determine the line equation.",
    "நடுக்கோடு ஒரு முனையையும் அதன் எதிர்ப்பக்கத்தின் நடுப்புள்ளியையும் இணைக்கிறது. நேர்க்கோட்டுச் சமன்பாட்டை நிர்ணயிக்கத் தேவையான இரண்டாவது புள்ளி அந்த நடுப்புள்ளியே."
  ],
  "c10-5-ex5-3-q9-ii": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-3-q10": [
    "The point-slope form uses coordinate changes from a point already on the line. Substituting that point makes both changes zero, so the equation passes through it automatically.",
    "புள்ளி–சாய்வு வடிவம் ஏற்கெனவே கோட்டில் உள்ள ஒரு புள்ளியிலிருந்து ஆய மாற்றங்களைப் பயன்படுத்துகிறது. அந்தப் புள்ளியைப் பிரதியிட்டால் இரு மாற்றங்களும் பூச்சியம். கோடு அப்புள்ளி வழியாகச் செல்கிறது."
  ],
  "c10-5-ex5-3-q11-i": [
    "The graph tracks the fraction still to download. At any time, add the downloaded and remaining fractions to get one whole file.",
    "வரைபடம் பதிவிறக்க எஞ்சிய பகுதியைக் காட்டுகிறது. எந்த நேரத்திலும் பதிவிறங்கிய பகுதியையும் எஞ்சிய பகுதியையும் கூட்டினால் ஒரு முழுக் கோப்பு கிடைக்கும்."
  ],
  "c10-5-ex5-3-q11-ii": [
    "The graph tracks the fraction still to download. At any time, add the downloaded and remaining fractions to get one whole file.",
    "வரைபடம் பதிவிறக்க எஞ்சிய பகுதியைக் காட்டுகிறது. எந்த நேரத்திலும் பதிவிறங்கிய பகுதியையும் எஞ்சிய பகுதியையும் கூட்டினால் ஒரு முழுக் கோப்பு கிடைக்கும்."
  ],
  "c10-5-ex5-3-q11-iii": [
    "The graph tracks the fraction still to download. At any time, add the downloaded and remaining fractions to get one whole file.",
    "வரைபடம் பதிவிறக்க எஞ்சிய பகுதியைக் காட்டுகிறது. எந்த நேரத்திலும் பதிவிறங்கிய பகுதியையும் எஞ்சிய பகுதியையும் கூட்டினால் ஒரு முழுக் கோப்பு கிடைக்கும்."
  ],
  "c10-5-ex5-3-q12-i": [
    "At the horizontal intercept the vertical coordinate is zero, and at the vertical intercept the horizontal coordinate is zero. Substituting either intercept checks the intercept form.",
    "கிடை அச்சு வெட்டில் செங்குத்து ஆயம் பூச்சியம். செங்குத்து அச்சு வெட்டில் கிடை ஆயம் பூச்சியம். இரு வெட்டுப்புள்ளிகளில் ஏதாவது ஒன்றைப் பிரதியிட்டுச் சமன்பாட்டைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-3-q12-ii": [
    "At the horizontal intercept the vertical coordinate is zero, and at the vertical intercept the horizontal coordinate is zero. Substituting either intercept checks the intercept form.",
    "கிடை அச்சு வெட்டில் செங்குத்து ஆயம் பூச்சியம். செங்குத்து அச்சு வெட்டில் கிடை ஆயம் பூச்சியம். இரு வெட்டுப்புள்ளிகளில் ஏதாவது ஒன்றைப் பிரதியிட்டுச் சமன்பாட்டைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-3-q13-i": [
    "At the horizontal intercept the vertical coordinate is zero, and at the vertical intercept the horizontal coordinate is zero. Substituting either intercept checks the intercept form.",
    "கிடை அச்சு வெட்டில் செங்குத்து ஆயம் பூச்சியம். செங்குத்து அச்சு வெட்டில் கிடை ஆயம் பூச்சியம். இரு வெட்டுப்புள்ளிகளில் ஏதாவது ஒன்றைப் பிரதியிட்டுச் சமன்பாட்டைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-3-q13-ii": [
    "At the horizontal intercept the vertical coordinate is zero, and at the vertical intercept the horizontal coordinate is zero. Substituting either intercept checks the intercept form.",
    "கிடை அச்சு வெட்டில் செங்குத்து ஆயம் பூச்சியம். செங்குத்து அச்சு வெட்டில் கிடை ஆயம் பூச்சியம். இரு வெட்டுப்புள்ளிகளில் ஏதாவது ஒன்றைப் பிரதியிட்டுச் சமன்பாட்டைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-3-q14-i": [
    "At the horizontal intercept the vertical coordinate is zero, and at the vertical intercept the horizontal coordinate is zero. Substituting either intercept checks the intercept form.",
    "கிடை அச்சு வெட்டில் செங்குத்து ஆயம் பூச்சியம். செங்குத்து அச்சு வெட்டில் கிடை ஆயம் பூச்சியம். இரு வெட்டுப்புள்ளிகளில் ஏதாவது ஒன்றைப் பிரதியிட்டுச் சமன்பாட்டைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-3-q14-ii": [
    "At the horizontal intercept the vertical coordinate is zero, and at the vertical intercept the horizontal coordinate is zero. Substituting either intercept checks the intercept form.",
    "கிடை அச்சு வெட்டில் செங்குத்து ஆயம் பூச்சியம். செங்குத்து அச்சு வெட்டில் கிடை ஆயம் பூச்சியம். இரு வெட்டுப்புள்ளிகளில் ஏதாவது ஒன்றைப் பிரதியிட்டுச் சமன்பாட்டைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-4-q1-i": [
    "A horizontal line keeps the vertical coordinate fixed. Its rise is zero even though the horizontal distance can be nonzero, so its slope is zero.",
    "கிடைக்கோட்டில் y ஆயம் மாறாது. கிடைமட்டத் தொலைவு பூச்சியமல்லாமல் இருந்தாலும் செங்குத்து மாற்றம் பூச்சியம். எனவே சாய்வு பூச்சியம்."
  ],
  "c10-5-ex5-4-q1-ii": [
    "A vertical line has zero horizontal change and nonzero vertical change. Division by the horizontal change.",
    "குத்துக்கோட்டில் கிடைமட்ட மாற்றம் பூச்சியம், செங்குத்து மாற்றம் பூச்சியமல்ல. கிடைமட்ட மாற்றத்தால் வகுக்க இயலாது. x ஆயம் மாறாமல் இருக்கும்."
  ],
  "c10-5-ex5-4-q2-i": [
    "Isolating y shows which part of the line changes with x. In slope-intercept form the coefficient of x is the slope, and setting x to zero gives the vertical intercept.",
    "y ஐத் தனியாக்கினால் x மாறும் போது எந்த உறுப்பு மாறுகிறது என்பது தெரியும். சாய்வு வடிவில் x இன் கெழு சாய்வு. x = 0 எனப் பிரதியிட்டால் செங்குத்து அச்சு வெட்டுத்துண்டு கிடைக்கும்."
  ],
  "c10-5-ex5-4-q2-ii": [
    "A horizontal line keeps the vertical coordinate fixed. Its rise is zero even though the horizontal distance can be nonzero, so its slope is zero.",
    "கிடைக்கோட்டில் y ஆயம் மாறாது. கிடைமட்டத் தொலைவு பூச்சியமல்லாமல் இருந்தாலும் செங்குத்து மாற்றம் பூச்சியம். எனவே சாய்வு பூச்சியம்."
  ],
  "c10-5-ex5-4-q3-i": [
    "Equal finite slopes give the same direction. Compare the constants in slope-intercept form to distinguish distinct parallel lines from a single repeated line.",
    "சமமான வரையறுக்கப்பட்ட சாய்வுகள் ஒரே திசையைக் குறிக்கும். சாய்வு வடிவிலுள்ள மாறிலிகளை ஒப்பிட்டு வேறுபட்ட இணைக்கோடுகளையும் ஒன்றிய கோடுகளையும் வேறுபடுத்தவும்."
  ],
  "c10-5-ex5-4-q3-ii": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-4-q4": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-4-q5": [
    "The point-slope form uses coordinate changes from a point already on the line. Substituting that point makes both changes zero, so the equation passes through it automatically.",
    "புள்ளி–சாய்வு வடிவம் ஏற்கெனவே கோட்டில் உள்ள ஒரு புள்ளியிலிருந்து ஆய மாற்றங்களைப் பயன்படுத்துகிறது. அந்தப் புள்ளியைப் பிரதியிட்டால் இரு மாற்றங்களும் பூச்சியம். கோடு அப்புள்ளி வழியாகச் செல்கிறது."
  ],
  "c10-5-ex5-4-q6": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-4-q7": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-4-q8": [
    "The perpendicular line meets the original at a right angle. For a bisector its intersection is the segment midpoint. For reflection this midpoint lies between the point and its image.",
    "செங்குத்துக் கோடு முதற் கோட்டை செங்கோணத்தில் சந்திக்கும். இருசமவெட்டிக்கு அச்சந்திப்பு கோட்டுத்துண்டின் நடுப்புள்ளி. பிரதிபலிப்பில் அந்நடுப்புள்ளி புள்ளிக்கும் அதன் பிம்பத்திற்கும் இடையே இருக்கும்."
  ],
  "c10-5-ex5-4-q9": [
    "A point at an intersection satisfies both equations. Eliminate a variable to locate it, then check both original equations before using that point.",
    "வெட்டுப்புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்கிறது. ஒரு மாறியை நீக்கி அப்புள்ளியைக் கண்டபின், பயன்படுத்துவதற்கு முன் இரு முதற்சமன்பாடுகளிலும் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-4-q10": [
    "A point at an intersection satisfies both equations. Eliminate a variable to locate it, then check both original equations before using that point.",
    "வெட்டுப்புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்கிறது. ஒரு மாறியை நீக்கி அப்புள்ளியைக் கண்டபின், பயன்படுத்துவதற்கு முன் இரு முதற்சமன்பாடுகளிலும் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-4-q11": [
    "A point at an intersection satisfies both equations. Eliminate a variable to locate it, then check both original equations before using that point.",
    "வெட்டுப்புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்கிறது. ஒரு மாறியை நீக்கி அப்புள்ளியைக் கண்டபின், பயன்படுத்துவதற்கு முன் இரு முதற்சமன்பாடுகளிலும் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-4-q12": [
    "A point at an intersection satisfies both equations. Eliminate a variable to locate it, then check both original equations before using that point.",
    "வெட்டுப்புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்கிறது. ஒரு மாறியை நீக்கி அப்புள்ளியைக் கண்டபின், பயன்படுத்துவதற்கு முன் இரு முதற்சமன்பாடுகளிலும் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-5-q1": [
    "The base lies on the horizontal axis, so the perpendicular height is the absolute vertical distance from the other vertex to that axis.",
    "அடிப்பக்கம் x அச்சில் உள்ளது. மற்ற முனையிலிருந்து அந்த அச்சுவரையிலான செங்குத்துத் தொலைவின் தனிமதிப்பே உயரம்."
  ],
  "c10-5-ex5-5-q2": [
    "A line parallel to a coordinate axis has one fixed coordinate. Use the corresponding coordinate of the given point or the required distance to determine that constant.",
    "ஓர் ஆய அச்சுக்கு இணையான நேர்க்கோட்டில் ஓர் ஆயம் மாறாது. கொடுக்கப்பட்ட புள்ளியின் பொருத்தமான ஆயத்தையோ தேவையான தொலைவையோ வைத்து அந்த மாறிலியைத் தீர்மானிக்கவும்."
  ],
  "c10-5-ex5-5-q3": [
    "A vertical line has zero horizontal change and nonzero vertical change. Division by the horizontal change is undefined, and the horizontal coordinate stays fixed.",
    "குத்துக்கோட்டில் கிடைமட்ட மாற்றம் பூச்சியம், செங்குத்து மாற்றம் பூச்சியமல்ல. கிடைமட்ட மாற்றத்தால் வகுக்க இயலாது. x ஆயம் மாறாமல் இருக்கும்."
  ],
  "c10-5-ex5-5-q4": [
    "Two segments sharing a point lie on one straight line when their slopes agree. Compare changes from the same point and check the horizontal differences.",
    "ஒரு பொதுப் புள்ளியுள்ள இரு கோட்டுத்துண்டுகளின் சாய்வுகள் சமமானால் அவை ஒரே நேர்க்கோட்டில் அமையும். அதே புள்ளியிலிருந்து மாற்றங்களை ஒப்பிட்டு கிடைமட்ட வித்தியாசங்களைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-5-q5": [
    "A point at an intersection satisfies both equations. Eliminate a variable to locate it, then check both original equations before using that point.",
    "வெட்டுப்புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்கிறது. ஒரு மாறியை நீக்கி அப்புள்ளியைக் கண்டபின், பயன்படுத்துவதற்கு முன் இரு முதற்சமன்பாடுகளிலும் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-5-q6": [
    "Use the same endpoint order in the numerator and denominator. Reversing both signs leaves the slope unchanged, provided the horizontal difference is nonzero.",
    "தொகுதியிலும் பகுதியிலும் முனைப்புள்ளிகளின் ஒரே வரிசையைப் பயன்படுத்துக. கிடைமட்ட வித்தியாசம் பூச்சியமல்ல எனில் இரு குறிகளையும் மாற்றினாலும் சாய்வு மாறாது."
  ],
  "c10-5-ex5-5-q7": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-5-q8": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-5-q9": [
    "At the horizontal intercept the vertical coordinate is zero, and at the vertical intercept the horizontal coordinate is zero. Substituting either intercept checks the intercept form.",
    "கிடை அச்சு வெட்டில் செங்குத்து ஆயம் பூச்சியம். செங்குத்து அச்சு வெட்டில் கிடை ஆயம் பூச்சியம். இரு வெட்டுப்புள்ளிகளில் ஏதாவது ஒன்றைப் பிரதியிட்டுச் சமன்பாட்டைச் சரிபார்க்கவும்."
  ],
  "c10-5-ex5-5-q10": [
    "Passing through the origin makes the constant term zero. First determine the perpendicular direction, then use that slope with the origin to fix the new line.",
    "ஆதி வழிச் செல்லும் நேர்க்கோட்டின் மாறிலி உறுப்பு பூச்சியம். முதலில் செங்குத்துத் திசையின் சாய்வைக் காண்க. பின்னர் அந்தச் சாய்வையும் ஆதியையும் கொண்டு புதிய கோட்டைக் காண்க."
  ],
  "c10-5-ex5-5-q11": [
    "Perpendicular nonvertical lines have slopes whose product is −1. Rotate a rise-and-run pair through ninety degrees: the changes swap positions and one sign changes.",
    "குத்துக்கோடுகள் அல்லாத இரு செங்குத்துக் கோடுகளின் சாய்வுகளின் பெருக்கற்பலன் −1. செங்குத்து மற்றும் கிடைமட்ட மாற்றங்களைத் தொண்ணூறு பாகை திருப்பும் போது அவை இடம் மாறி ஒன்றின் குறி மட்டும் மாறுகிறது."
  ],
  "c10-5-ex5-5-q12": [
    "Isolating y shows which part of the line changes with x. In slope-intercept form the coefficient of x is the slope, and setting x to zero gives the vertical intercept.",
    "y ஐத் தனியாக்கினால் x மாறும் போது எந்த உறுப்பு மாறுகிறது என்பது தெரியும். சாய்வு வடிவில் x இன் கெழு சாய்வு. x = 0 எனப் பிரதியிட்டால் செங்குத்து அச்சு வெட்டுத்துண்டு கிடைக்கும்."
  ],
  "c10-5-ex5-5-q13": [
    "Check the two pairs of opposite sides. The trapezium definition used here requires one parallel pair and one nonparallel pair of a simple quadrilateral.",
    "எதிர்ப்பக்கங்களின் இரு சோடிகளையும் சரிபார்க்கவும். இங்குள்ள சரிவக வரையறையில் குறுக்கிடாத நாற்கரத்தின் ஒரு சோடி இணையாகவும் மற்றொரு சோடி இணையற்றதாகவும் இருக்க வேண்டும்."
  ],
  "c10-5-ex5-5-q14": [
    "Compare opposite sides as pairs in the given vertex order. A parallelogram needs both pairs to point in parallel directions.",
    "கொடுக்கப்பட்ட முனை வரிசையில் எதிர்ப்பக்கங்களைச் சோடியாக ஒப்பிடுக. இணைகரத்திற்கு இரண்டு சோடி எதிர்ப்பக்கங்களுமே இணையாக இருக்க வேண்டும்."
  ],
  "c10-5-ex5-5-q15": [
    "A point at an intersection satisfies both equations. Eliminate a variable to locate it, then check both original equations before using that point.",
    "வெட்டுப்புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்கிறது. ஒரு மாறியை நீக்கி அப்புள்ளியைக் கண்டபின், பயன்படுத்துவதற்கு முன் இரு முதற்சமன்பாடுகளிலும் சரிபார்க்கவும்."
  ],
  "c10-5-unit-q1": [
    "Join the midpoints in boundary order. Each midpoint segment is parallel to a rectangle diagonal and half its length. The rectangle diagonals are equal, so the four midpoint sides are equal.",
    "நடுப்புள்ளிகளை எல்லை வரிசையில் இணைக்கவும். ஒவ்வொரு நடுப்புள்ளிக் கோட்டுத்துண்டும் செவ்வகத்தின் ஒரு மூலைவிட்டத்திற்கு இணையாகவும் அதன் நீளத்தில் பாதியாகவும் இருக்கும். இரு மூலைவிட்டங்களும் சமம் என்பதால் நான்கு புதிய பக்கங்களும் சமம்."
  ],
  "c10-5-unit-q2": [
    "The two sets of diagonal products give the signed double area. Take the absolute value at the end, since direction around the triangle can change the sign.",
    "இரு குறுக்குப் பெருக்குத் தொகைகளின் வித்தியாசம் குறியுடன் கூடிய இருமடங்குப் பரப்பு. முக்கோணத்தைச் சுற்றும் திசை குறியை மாற்றலாம். எனவே இறுதியில் தனிமதிப்பை எடுத்துக்கொள்க."
  ],
  "c10-5-unit-q3": [
    "The pairwise intersections should give three distinct vertices. If all three lines meet at one point there is no enclosed region, and its area is zero.",
    "கோடுகளை இரண்டிரண்டாக வெட்டிப் பார்த்தால் மூன்று வெவ்வேறு முனைகள் கிடைக்க வேண்டும். மூன்று கோடுகளும் ஒரே புள்ளியில் சந்தித்தால் அடைபட்ட பகுதி இல்லை. அதன் பரப்பு பூச்சியம்."
  ],
  "c10-5-unit-q4": [
    "Use the quadrilateral shoelace area formula on A(−5, 7), B(−4, k), C(−1, −6), D(4, 5) in order and set it equal to 72 to solve for k.",
    "A(−5, 7), B(−4, k), C(−1, −6), D(4, 5) முனைகளை வரிசைப்படி நாற்கரப் பரப்பளவு சூத்திரத்தில் பிரதியிட்டு 72-க்குச் சமமாக்கி k காண்க."
  ],
  "c10-5-unit-q5": [
    "Compare opposite sides as pairs in the given vertex order. A parallelogram needs both pairs to point in parallel directions.",
    "கொடுக்கப்பட்ட முனை வரிசையில் எதிர்ப்பக்கங்களைச் சோடியாக ஒப்பிடுக. இணைகரத்திற்கு இரண்டு சோடி எதிர்ப்பக்கங்களுமே இணையாக இருக்க வேண்டும்."
  ],
  "c10-5-unit-q6": [
    "Two numbers with a given sum and product are roots of a quadratic. Assign each root to each axis in turn because swapping the two intercepts can give a different line.",
    "கொடுக்கப்பட்ட கூடுதல், பெருக்கற்பலன் கொண்ட இரு எண்கள் ஓர் இருபடிச் சமன்பாட்டின் மூலங்கள். அச்சு வெட்டுத்துண்டுகளை இடம் மாற்றினால் வேறு நேர்க்கோடு அமையலாம். எனவே இரு ஒதுக்கீடுகளையும் பரிசோதிக்கவும்."
  ],
  "c10-5-unit-q7": [
    "The point-slope form uses coordinate changes from a point already on the line. Substituting that point makes both changes zero, so the equation passes through it automatically.",
    "புள்ளி–சாய்வு வடிவம் ஏற்கெனவே கோட்டில் உள்ள ஒரு புள்ளியிலிருந்து ஆய மாற்றங்களைப் பயன்படுத்துகிறது. அந்தப் புள்ளியைப் பிரதியிட்டால் இரு மாற்றங்களும் பூச்சியம். கோடு அப்புள்ளி வழியாகச் செல்கிறது."
  ],
  "c10-5-unit-q8": [
    "The perpendicular line meets the original at a right angle. For a bisector its intersection is the segment midpoint. For reflection this midpoint lies between the point and its image.",
    "செங்குத்துக் கோடு முதற் கோட்டை செங்கோணத்தில் சந்திக்கும். இருசமவெட்டிக்கு அச்சந்திப்பு கோட்டுத்துண்டின் நடுப்புள்ளி. பிரதிபலிப்பில் அந்நடுப்புள்ளி புள்ளிக்கும் அதன் பிம்பத்திற்கும் இடையே இருக்கும்."
  ],
  "c10-5-unit-q9": [
    "A point at an intersection satisfies both equations. Eliminate a variable to locate it, then check both original equations before using that point.",
    "வெட்டுப்புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்கிறது. ஒரு மாறியை நீக்கி அப்புள்ளியைக் கண்டபின், பயன்படுத்துவதற்கு முன் இரு முதற்சமன்பாடுகளிலும் சரிபார்க்கவும்."
  ],
  "c10-5-unit-q10": [
    "A point at an intersection satisfies both equations. Eliminate a variable to locate it, then check both original equations before using that point.",
    "வெட்டுப்புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்கிறது. ஒரு மாறியை நீக்கி அப்புள்ளியைக் கண்டபின், பயன்படுத்துவதற்கு முன் இரு முதற்சமன்பாடுகளிலும் சரிபார்க்கவும்."
  ],
  "c10-6-ex6-1-q1-i": [
    "Writing the ratios in sine and cosine exposes common factors and denominators. Keep track of where the original ratios are defined before cancelling.",
    "விகிதங்களை சைன், கோசைன் வடிவில் எழுதினால் பொதுக் காரணிகளும் பொதுப் பகுதிகளும் தெரியும். சுருக்குவதற்கு முன் முதலில் கொடுத்த விகிதங்கள் எந்தக் கோணங்களில் வரையறுக்கப்படுகின்றன எனப் பார்க்கவும்."
  ],
  "c10-6-ex6-1-q1-ii": [
    "Look for the square terms that fit a Pythagorean identity. Replacing the whole group together reduces the expression while keeping it equal on its domain.",
    "பித்தாகரஸ் முற்றொருமைக்குப் பொருந்தும் வர்க்க உறுப்புகளைப் பாருங்கள். அந்தத் தொகுதியை ஒன்றாக மாற்றினால், வரையறுக்கப்பட்ட மதிப்புகளுக்குக் கோவையின் மதிப்பு மாறாமல் சுருங்கும்."
  ],
  "c10-6-ex6-1-q2-ii": [
    "Multiplying by the conjugate creates a difference of squares. For a square root, keep the principal nonnegative root and justify any sign removed in simplification.",
    "இணைகோவையால் பெருக்கினால் இரு வர்க்கங்களின் வித்தியாசம் உருவாகும். வர்க்கமூலத்தின் குறையற்ற மதிப்பையே எடுத்துக்கொள்ளவும். சுருக்கத்தில் குறியை நீக்கினால் அதற்கான காரணத்தைச் சரிபார்க்கவும்."
  ],
  "c10-6-ex6-1-q3-i": [
    "Multiplying by the conjugate creates a difference of squares. For a square root, keep the principal nonnegative root and justify any sign removed in simplification.",
    "இணைகோவையால் பெருக்கினால் இரு வர்க்கங்களின் வித்தியாசம் உருவாகும். வர்க்கமூலத்தின் குறையற்ற மதிப்பையே எடுத்துக்கொள்ளவும். சுருக்கத்தில் குறியை நீக்கினால் அதற்கான காரணத்தைச் சரிபார்க்கவும்."
  ],
  "c10-6-ex6-1-q3-ii": [
    "Multiplying by the conjugate creates a difference of squares. For a square root, keep the principal nonnegative root and justify any sign removed in simplification.",
    "இணைகோவையால் பெருக்கினால் இரு வர்க்கங்களின் வித்தியாசம் உருவாகும். வர்க்கமூலத்தின் குறையற்ற மதிப்பையே எடுத்துக்கொள்ளவும். சுருக்கத்தில் குறியை நீக்கினால் அதற்கான காரணத்தைச் சரிபார்க்கவும்."
  ],
  "c10-6-ex6-1-q4-i": [
    "The difference of the squared ratios is one. Cubing that difference connects the sixth powers to the mixed terms without testing individual angles.",
    "இரு விகிதங்களின் வர்க்கங்களின் வித்தியாசம் ஒன்று. அந்த வித்தியாசத்தைக் கனப்படுத்தினால் தனித்தனிக் கோணங்களைச் சோதிக்காமல் ஆறாம் அடுக்குகளையும் கலப்பு உறுப்புகளையும் தொடர்புபடுத்தலாம்."
  ],
  "c10-6-ex6-1-q4-ii": [
    "Expand the squares before combining them. Look at how the cross terms pair up, then group the squared trigonometric functions using the basic identities.",
    "வர்க்கங்களைக் கூட்டவோ கழிக்கவோ முன் அவற்றை விரிக்கவும். கலப்பு உறுப்புகள் எவ்வாறு சோடியாகின்றன என்று பார்த்து, அடிப்படை முற்றொருமைகளைப் பயன்படுத்தி திரிகோண விகிதங்களின் வர்க்கங்களைத் தொகுக்கவும்."
  ],
  "c10-6-ex6-1-q5-i": [
    "Look for the square terms that fit a Pythagorean identity. Replacing the whole group together reduces the expression while keeping it equal on its domain.",
    "பித்தாகரஸ் முற்றொருமைக்குப் பொருந்தும் வர்க்க உறுப்புகளைப் பாருங்கள். அந்தத் தொகுதியை ஒன்றாக மாற்றினால், வரையறுக்கப்பட்ட மதிப்புகளுக்குக் கோவையின் மதிப்பு மாறாமல் சுருங்கும்."
  ],
  "c10-6-ex6-1-q5-ii": [
    "Writing the ratios in sine and cosine exposes common factors and denominators. Keep track of where the original ratios are defined before cancelling.",
    "விகிதங்களை சைன், கோசைன் வடிவில் எழுதினால் பொதுக் காரணிகளும் பொதுப் பகுதிகளும் தெரியும். சுருக்குவதற்கு முன் முதலில் கொடுத்த விகிதங்கள் எந்தக் கோணங்களில் வரையறுக்கப்படுகின்றன எனப் பார்க்கவும்."
  ],
  "c10-6-ex6-1-q6-i": [
    "A common denominator lets you combine all numerator terms. Expand the combined numerator and cancel only factors shared by the entire numerator and denominator.",
    "பொதுப் பகுதி கிடைத்தால் எல்லாத் தொகுதி உறுப்புகளையும் சேர்க்கலாம். சேர்ந்த தொகுதியை விரித்தபின், முழுத் தொகுதிக்கும் பகுதிக்கும் பொதுவாக உள்ள காரணிகளை மட்டுமே சுருக்கவும்."
  ],
  "c10-6-ex6-1-q6-ii": [
    "The sum of two cubes contains the sum of the bases as a factor. This matches the denominator and leaves a quadratic expression wherever the denominator is nonzero.",
    "இரு கனங்களின் கூட்டுத்தொகையில் அடிமானங்களின் கூட்டுத்தொகை ஒரு காரணி. அது பகுதியுடன் பொருந்துவதால், பகுதி பூச்சியமற்ற இடங்களில் ஓர் இருபடிக் கோவை எஞ்சும்."
  ],
  "c10-6-ex6-1-q7-i": [
    "For real angles, the sine and cosine squares sum to one. The square of their sum is at most two, so check that the printed premise can occur before using it.",
    "மெய்க் கோணங்களில் சைன், கோசைன் வர்க்கங்களின் கூடுதல் ஒன்று. அவற்றின் கூட்டுத்தொகையின் வர்க்கம் இரண்டை மீறாது. எனவே அச்சிட்ட நிபந்தனை சாத்தியமா என முதலில் பார்க்கவும்."
  ],
  "c10-6-ex6-1-q7-ii": [
    "Before treating the two expressions as equal, check both are defined. Here the denominator in the ratio is zero and the triple angle has undefined tangent.",
    "இரு கோவைகளையும் சமம் எனக் கருதும்முன் இரண்டுக்கும் மதிப்பு உள்ளதா எனச் சரிபார்க்கவும். இங்கு விகிதத்தின் பகுதி பூச்சியம். மும்மடங்குக் கோணத்தின் டேன்ஜன்டும் வரையறுக்கப்படவில்லை."
  ],
  "c10-6-ex6-1-q8-i": [
    "Rewrite the given relation using the same sine and cosine terms that appear in the target. This lets you replace an entire product or square in one step.",
    "நிறுவ வேண்டிய கோவையில் உள்ள அதே சைன், கோசைன் உறுப்புகளால் கொடுக்கப்பட்ட தொடர்பை எழுதுக. அப்போது ஒரு முழுப் பெருக்கலையோ வர்க்கத்தையோ ஒரே படியில் மாற்றிப் பிரதியிடலாம்."
  ],
  "c10-6-ex6-1-q8-ii": [
    "Rewrite the given relation using the same sine and cosine terms that appear in the target. This lets you replace an entire product or square in one step.",
    "நிறுவ வேண்டிய கோவையில் உள்ள அதே சைன், கோசைன் உறுப்புகளால் கொடுக்கப்பட்ட தொடர்பை எழுதுக. அப்போது ஒரு முழுப் பெருக்கலையோ வர்க்கத்தையோ ஒரே படியில் மாற்றிப் பிரதியிடலாம்."
  ],
  "c10-6-ex6-1-q9-i": [
    "Rewrite the given relation using the same sine and cosine terms that appear in the target. This lets you replace an entire product or square in one step.",
    "நிறுவ வேண்டிய கோவையில் உள்ள அதே சைன், கோசைன் உறுப்புகளால் கொடுக்கப்பட்ட தொடர்பை எழுதுக. அப்போது ஒரு முழுப் பெருக்கலையோ வர்க்கத்தையோ ஒரே படியில் மாற்றிப் பிரதியிடலாம்."
  ],
  "c10-6-ex6-1-q9-ii": [
    "Rewrite the given relation using the same sine and cosine terms that appear in the target. This lets you replace an entire product or square in one step.",
    "நிறுவ வேண்டிய கோவையில் உள்ள அதே சைன், கோசைன் உறுப்புகளால் கொடுக்கப்பட்ட தொடர்பை எழுதுக. அப்போது ஒரு முழுப் பெருக்கலையோ வர்க்கத்தையோ ஒரே படியில் மாற்றிப் பிரதியிடலாம்."
  ],
  "c10-6-ex6-1-q10": [
    "Rewrite the given relation using the same sine and cosine terms that appear in the target. This lets you replace an entire product or square in one step.",
    "நிறுவ வேண்டிய கோவையில் உள்ள அதே சைன், கோசைன் உறுப்புகளால் கொடுக்கப்பட்ட தொடர்பை எழுதுக. அப்போது ஒரு முழுப் பெருக்கலையோ வர்க்கத்தையோ ஒரே படியில் மாற்றிப் பிரதியிடலாம்."
  ],
  "c10-6-ex6-2-q1": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-2-q2": [
    "In the diagram the same horizontal width relates the two rows of houses. Mark the half-width from the middle before forming either tangent ratio.",
    "படத்தில் இரு வீட்டுவரிசைகளையும் ஒரே கிடைமட்ட அகலம் தொடர்புபடுத்துகிறது. டேன்ஜன்ட் விகிதங்களை அமைக்கும்முன் சாலையின் நடுவிலிருந்து அரை அகலத்தைக் குறிக்கவும்."
  ],
  "c10-6-ex6-2-q3": [
    "The angles are measured at eye level. Use the rise above the eyes in the triangles and add the observer’s eye height only when converting to height above ground.",
    "கோணங்கள் கண் மட்டத்திலிருந்து அளவிடப்படுகின்றன. முக்கோணங்களில் கண்களுக்கு மேலுள்ள உயரத்தைப் பயன்படுத்துக. தரையிலிருந்து மொத்த உயரம் தேவைப்படும்போது மட்டும் கண் மட்ட உயரத்தைக் கூட்டவும்."
  ],
  "c10-6-ex6-2-q4": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-2-q5-i": [
    "A hemispherical dome rises one radius above its flat base. Use the dome’s vertical rise and the ground distance from its centre as separate quantities.",
    "அரைக்கோளக் குவிமாடம் அதன் தட்டையான அடியிலிருந்து ஓர் ஆரம் உயர்கிறது. குவிமாடத்தின் செங்குத்து உயரத்தையும் மையத்திலிருந்து கிடைமட்டத் தொலைவையும் தனித்தனி அளவுகளாகப் பயன்படுத்துக."
  ],
  "c10-6-ex6-2-q5-ii": [
    "A hemispherical dome rises one radius above its flat base. Use the dome’s vertical rise and the ground distance from its centre as separate quantities.",
    "அரைக்கோளக் குவிமாடம் அதன் தட்டையான அடியிலிருந்து ஓர் ஆரம் உயர்கிறது. குவிமாடத்தின் செங்குத்து உயரத்தையும் மையத்திலிருந்து கிடைமட்டத் தொலைவையும் தனித்தனி அளவுகளாகப் பயன்படுத்துக."
  ],
  "c10-6-ex6-2-q6": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-3-q1": [
    "The horizontal at the observer and the horizontal at ground level are parallel. The line of sight forms equal alternate angles with them, so the depression angle can be used in the lower triangle.",
    "பார்ப்பவரின் கிடைக்கோடும் தரைக் கிடைக்கோடும் இணை. பார்வைக்கோடு அவற்றுடன் சமமான மாற்றுக் கோணங்களை உருவாக்குகிறது. எனவே இறக்கக் கோணத்தைக் கீழுள்ள முக்கோணத்தில் பயன்படுத்தலாம்."
  ],
  "c10-6-ex6-3-q2": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-3-q3": [
    "Compute both horizontal distances from the same reference point. For positions on the same side, their separation is the absolute difference of those distances.",
    "இரு கிடைமட்டத் தொலைவுகளையும் அதே குறிப்பு இடத்திலிருந்து கணக்கிடுக. இடங்கள் ஒரே பக்கத்தில் இருந்தால், அவற்றின் இடைவெளி அத்தொலைவுகளின் வித்தியாசத்தின் தனிமதிப்பு."
  ],
  "c10-6-ex6-3-q4": [
    "Compute both horizontal distances from the same reference point. For positions on the same side, their separation is the absolute difference of those distances.",
    "இரு கிடைமட்டத் தொலைவுகளையும் அதே குறிப்பு இடத்திலிருந்து கணக்கிடுக. இடங்கள் ஒரே பக்கத்தில் இருந்தால், அவற்றின் இடைவெளி அத்தொலைவுகளின் வித்தியாசத்தின் தனிமதிப்பு."
  ],
  "c10-6-ex6-3-q5": [
    "Compute both horizontal distances from the same reference point. For positions on the same side, their separation is the absolute difference of those distances.",
    "இரு கிடைமட்டத் தொலைவுகளையும் அதே குறிப்பு இடத்திலிருந்து கணக்கிடுக. இடங்கள் ஒரே பக்கத்தில் இருந்தால், அவற்றின் இடைவெளி அத்தொலைவுகளின் வித்தியாசத்தின் தனிமதிப்பு."
  ],
  "c10-6-ex6-3-q6": [
    "When both elevations are measured on the same vertical line, subtract their vertical levels to obtain the difference in height.",
    "இரு உயரங்களும் ஒரே செங்குத்துக் கோட்டில் அளவிடப்படும்போது, உயர வேறுபாட்டைப் பெற அவற்றின் செங்குத்து மட்டங்களைக் கழிக்கவும்."
  ],
  "c10-6-ex6-4-q1": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-4-q2": [
    "Find each distance from the foot of the observer’s vertical line. If the objects are on opposite sides, the path between them crosses that foot, so add the distances.",
    "பார்ப்பவரின் செங்குத்துக் கோட்டின் அடியிலிருந்து ஒவ்வொரு தொலைவையும் காண்க. பொருள்கள் எதிரெதிர் பக்கங்களில் இருந்தால் அவற்றுக்கிடையேயான பாதை அந்த அடியைக் கடக்கும். எனவே தொலைவுகளைக் கூட்டவும்."
  ],
  "c10-6-ex6-4-q3": [
    "Reflecting across the water keeps the horizontal distance unchanged and reverses the cloud’s height about the water level. Compare both vertical distances from the observer’s line.",
    "நீர்மட்டத்தில் பிரதிபலிக்கும்போது கிடைமட்டத் தொலைவு மாறாது. மேகத்தின் உயரம் நீர்மட்டத்தைப் பொறுத்து எதிர்த் திசையாக மாறும். பார்ப்பவரின் மட்டத்திலிருந்து இரு செங்குத்துத் தொலைவுகளையும் ஒப்பிடுக."
  ],
  "c10-6-ex6-4-q4": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-4-q5-i": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-4-q5-ii": [
    "When both elevations are measured on the same vertical line, subtract their vertical levels to obtain the difference in height.",
    "இரு உயரங்களும் ஒரே செங்குத்துக் கோட்டில் அளவிடப்படும்போது, உயர வேறுபாட்டைப் பெற அவற்றின் செங்குத்து மட்டங்களைக் கழிக்கவும்."
  ],
  "c10-6-ex6-4-q5-iii": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-4-q6-i": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-4-q6-ii": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-5-q1": [
    "Look for the square terms that fit a Pythagorean identity. Replacing the whole group together reduces the expression while keeping it equal on its domain.",
    "பித்தாகரஸ் முற்றொருமைக்குப் பொருந்தும் வர்க்க உறுப்புகளைப் பாருங்கள். அந்தத் தொகுதியை ஒன்றாக மாற்றினால், வரையறுக்கப்பட்ட மதிப்புகளுக்குக் கோவையின் மதிப்பு மாறாமல் சுருங்கும்."
  ],
  "c10-6-ex6-5-q2": [
    "Look for the square terms that fit a Pythagorean identity. Replacing the whole group together reduces the expression while keeping it equal on its domain.",
    "பித்தாகரஸ் முற்றொருமைக்குப் பொருந்தும் வர்க்க உறுப்புகளைப் பாருங்கள். அந்தத் தொகுதியை ஒன்றாக மாற்றினால், வரையறுக்கப்பட்ட மதிப்புகளுக்குக் கோவையின் மதிப்பு மாறாமல் சுருங்கும்."
  ],
  "c10-6-ex6-5-q3": [
    "Expand the squares before combining them. Look at how the cross terms pair up, then group the squared trigonometric functions using the basic identities.",
    "வர்க்கங்களைக் கூட்டவோ கழிக்கவோ முன் அவற்றை விரிக்கவும். கலப்பு உறுப்புகள் எவ்வாறு சோடியாகின்றன என்று பார்த்து, அடிப்படை முற்றொருமைகளைப் பயன்படுத்தி திரிகோண விகிதங்களின் வர்க்கங்களைத் தொகுக்கவும்."
  ],
  "c10-6-ex6-5-q4": [
    "Rewrite the given relation using the same sine and cosine terms that appear in the target. This lets you replace an entire product or square in one step.",
    "நிறுவ வேண்டிய கோவையில் உள்ள அதே சைன், கோசைன் உறுப்புகளால் கொடுக்கப்பட்ட தொடர்பை எழுதுக. அப்போது ஒரு முழுப் பெருக்கலையோ வர்க்கத்தையோ ஒரே படியில் மாற்றிப் பிரதியிடலாம்."
  ],
  "c10-6-ex6-5-q5": [
    "Isolate tangent and secant before squaring. The difference of their squares is one, so using the same scale for each ratio matters.",
    "வர்க்கப்படுத்துவதற்கு முன் டேன்ஜன்ட், சீகன்ட் ஆகியவற்றைத் தனியாக எழுதுக. அவற்றின் வர்க்கங்களின் வித்தியாசம் ஒன்று. எனவே ஒவ்வொரு விகிதத்திற்கும் உரிய அளவுக் காரணியைப் பயன்படுத்த வேண்டும்."
  ],
  "c10-6-ex6-5-q6": [
    "If sine equals cosine at a real angle, neither can be zero because their squares sum to one. Dividing by cosine is therefore valid.",
    "ஒரு மெய்க் கோணத்தில் சைனும் கோசைனும் சமமெனில் இரண்டில் எதுவும் பூச்சியமாகாது. அவற்றின் வர்க்கங்களின் கூட்டுத்தொகை ஒன்று. எனவே கோசைனால் வகுக்கலாம்."
  ],
  "c10-6-ex6-5-q7": [
    "Isolate tangent and secant before squaring. The difference of their squares is one, so using the same scale for each ratio matters.",
    "வர்க்கப்படுத்துவதற்கு முன் டேன்ஜன்ட், சீகன்ட் ஆகியவற்றைத் தனியாக எழுதுக. அவற்றின் வர்க்கங்களின் வித்தியாசம் ஒன்று. எனவே ஒவ்வொரு விகிதத்திற்கும் உரிய அளவுக் காரணியைப் பயன்படுத்த வேண்டும்."
  ],
  "c10-6-ex6-5-q8": [
    "Writing the ratios in sine and cosine exposes common factors and denominators. Keep track of where the original ratios are defined before cancelling.",
    "விகிதங்களை சைன், கோசைன் வடிவில் எழுதினால் பொதுக் காரணிகளும் பொதுப் பகுதிகளும் தெரியும். சுருக்குவதற்கு முன் முதலில் கொடுத்த விகிதங்கள் எந்தக் கோணங்களில் வரையறுக்கப்படுகின்றன எனப் பார்க்கவும்."
  ],
  "c10-6-ex6-5-q9": [
    "Expand the squares before combining them. Look at how the cross terms pair up, then group the squared trigonometric functions using the basic identities.",
    "வர்க்கங்களைக் கூட்டவோ கழிக்கவோ முன் அவற்றை விரிக்கவும். கலப்பு உறுப்புகள் எவ்வாறு சோடியாகின்றன என்று பார்த்து, அடிப்படை முற்றொருமைகளைப் பயன்படுத்தி திரிகோண விகிதங்களின் வர்க்கங்களைத் தொகுக்கவும்."
  ],
  "c10-6-ex6-5-q10": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-5-q11": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-5-q12": [
    "Compute both horizontal distances from the same reference point. For positions on the same side, their separation is the absolute difference of those distances.",
    "இரு கிடைமட்டத் தொலைவுகளையும் அதே குறிப்பு இடத்திலிருந்து கணக்கிடுக. இடங்கள் ஒரே பக்கத்தில் இருந்தால், அவற்றின் இடைவெளி அத்தொலைவுகளின் வித்தியாசத்தின் தனிமதிப்பு."
  ],
  "c10-6-ex6-5-q13": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-5-q14": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-6-ex6-5-q15": [
    "Reflecting across the water keeps the horizontal distance unchanged and reverses the cloud’s height about the water level. Compare both vertical distances from the observer’s line.",
    "நீர்மட்டத்தில் பிரதிபலிக்கும்போது கிடைமட்டத் தொலைவு மாறாது. மேகத்தின் உயரம் நீர்மட்டத்தைப் பொறுத்து எதிர்த் திசையாக மாறும். பார்ப்பவரின் மட்டத்திலிருந்து இரு செங்குத்துத் தொலைவுகளையும் ஒப்பிடுக."
  ],
  "c10-6-unit-q1-i": [
    "A common denominator lets you combine all numerator terms. Expand the combined numerator and cancel only factors shared by the entire numerator and denominator.",
    "பொதுப் பகுதி கிடைத்தால் எல்லாத் தொகுதி உறுப்புகளையும் சேர்க்கலாம். சேர்ந்த தொகுதியை விரித்தபின், முழுத் தொகுதிக்கும் பகுதிக்கும் பொதுவாக உள்ள காரணிகளை மட்டுமே சுருக்கவும்."
  ],
  "c10-6-unit-q1-ii": [
    "Look for the square terms that fit a Pythagorean identity. Replacing the whole group together reduces the expression while keeping it equal on its domain.",
    "பித்தாகரஸ் முற்றொருமைக்குப் பொருந்தும் வர்க்க உறுப்புகளைப் பாருங்கள். அந்தத் தொகுதியை ஒன்றாக மாற்றினால், வரையறுக்கப்பட்ட மதிப்புகளுக்குக் கோவையின் மதிப்பு மாறாமல் சுருங்கும்."
  ],
  "c10-6-unit-q2": [
    "Multiplying by the conjugate creates a difference of squares. For a square root, keep the principal nonnegative root and justify any sign removed in simplification.",
    "இணைகோவையால் பெருக்கினால் இரு வர்க்கங்களின் வித்தியாசம் உருவாகும். வர்க்கமூலத்தின் குறையற்ற மதிப்பையே எடுத்துக்கொள்ளவும். சுருக்கத்தில் குறியை நீக்கினால் அதற்கான காரணத்தைச் சரிபார்க்கவும்."
  ],
  "c10-6-unit-q3": [
    "Use the second equation first to express both cubic terms with the same linear factor. The remaining sine and cosine squares then add to one.",
    "இரண்டாவது சமன்பாட்டைப் பயன்படுத்தி இரு கன உறுப்புகளுக்கும் ஒரே நேரியல் காரணியை உருவாக்குக. பின் எஞ்சிய சைன், கோசைன் வர்க்கங்கள் ஒன்றாகக் கூடுகின்றன."
  ],
  "c10-6-unit-q4": [
    "Expand the squares before combining them. Look at how the cross terms pair up, then group the squared trigonometric functions using the basic identities.",
    "வர்க்கங்களைக் கூட்டவோ கழிக்கவோ முன் அவற்றை விரிக்கவும். கலப்பு உறுப்புகள் எவ்வாறு சோடியாகின்றன என்று பார்த்து, அடிப்படை முற்றொருமைகளைப் பயன்படுத்தி திரிகோண விகிதங்களின் வர்க்கங்களைத் தொகுக்கவும்."
  ],
  "c10-6-unit-q5": [
    "Compute both horizontal distances from the same reference point. For positions on the same side, their separation is the absolute difference of those distances.",
    "இரு கிடைமட்டத் தொலைவுகளையும் அதே குறிப்பு இடத்திலிருந்து கணக்கிடுக. இடங்கள் ஒரே பக்கத்தில் இருந்தால், அவற்றின் இடைவெளி அத்தொலைவுகளின் வித்தியாசத்தின் தனிமதிப்பு."
  ],
  "c10-6-unit-q6": [
    "Compute both horizontal distances from the same reference point. For positions on the same side, their separation is the absolute difference of those distances.",
    "இரு கிடைமட்டத் தொலைவுகளையும் அதே குறிப்பு இடத்திலிருந்து கணக்கிடுக. இடங்கள் ஒரே பக்கத்தில் இருந்தால், அவற்றின் இடைவெளி அத்தொலைவுகளின் வித்தியாசத்தின் தனிமதிப்பு."
  ],
  "c10-6-unit-q7-i": [
    "A bearing begins at north. If the right triangle uses an east or west horizontal side, redraw the reference direction and use the complementary angle before choosing sine or cosine.",
    "திசைக்கோணம் வடக்கிலிருந்து தொடங்குகிறது. செங்கோண முக்கோணத்தின் கிடைப்பக்கம் கிழக்கு அல்லது மேற்கு திசையில் இருந்தால், குறிப்புத் திசையை வரைந்து, சைன் அல்லது கோசைனைத் தேர்ந்தெடுக்கும் முன் நிரப்புக் கோணத்தைப் பயன்படுத்துக."
  ],
  "c10-6-unit-q7-ii": [
    "A bearing begins at north. If the right triangle uses an east or west horizontal side, redraw the reference direction and use the complementary angle before choosing sine or cosine.",
    "திசைக்கோணம் வடக்கிலிருந்து தொடங்குகிறது. செங்கோண முக்கோணத்தின் கிடைப்பக்கம் கிழக்கு அல்லது மேற்கு திசையில் இருந்தால், குறிப்புத் திசையை வரைந்து, சைன் அல்லது கோசைனைத் தேர்ந்தெடுக்கும் முன் நிரப்புக் கோணத்தைப் பயன்படுத்துக."
  ],
  "c10-6-unit-q7-iii": [
    "A bearing begins at north. If the right triangle uses an east or west horizontal side, redraw the reference direction and use the complementary angle before choosing sine or cosine.",
    "திசைக்கோணம் வடக்கிலிருந்து தொடங்குகிறது. செங்கோண முக்கோணத்தின் கிடைப்பக்கம் கிழக்கு அல்லது மேற்கு திசையில் இருந்தால், குறிப்புத் திசையை வரைந்து, சைன் அல்லது கோசைனைத் தேர்ந்தெடுக்கும் முன் நிரப்புக் கோணத்தைப் பயன்படுத்துக."
  ],
  "c10-6-unit-q7-iv": [
    "A bearing begins at north. If the right triangle uses an east or west horizontal side, redraw the reference direction and use the complementary angle before choosing sine or cosine.",
    "திசைக்கோணம் வடக்கிலிருந்து தொடங்குகிறது. செங்கோண முக்கோணத்தின் கிடைப்பக்கம் கிழக்கு அல்லது மேற்கு திசையில் இருந்தால், குறிப்புத் திசையை வரைந்து, சைன் அல்லது கோசைனைத் தேர்ந்தெடுக்கும் முன் நிரப்புக் கோணத்தைப் பயன்படுத்துக."
  ],
  "c10-6-unit-q8": [
    "Find each distance from the foot of the observer’s vertical line. If the objects are on opposite sides, the path between them crosses that foot, so add the distances.",
    "பார்ப்பவரின் செங்குத்துக் கோட்டின் அடியிலிருந்து ஒவ்வொரு தொலைவையும் காண்க. பொருள்கள் எதிரெதிர் பக்கங்களில் இருந்தால் அவற்றுக்கிடையேயான பாதை அந்த அடியைக் கடக்கும். எனவே தொலைவுகளைக் கூட்டவும்."
  ],
  "c10-6-unit-q9": [
    "Use the angle measured from the horizontal observer line. For tangent, the opposite side is the vertical difference in level and the adjacent side is the horizontal distance.",
    "பார்ப்பவரின் கிடைமட்டக் கோட்டிலிருந்து அளவிட்ட கோணத்தைப் பயன்படுத்துக. டேன்ஜன்ட் விகிதத்தில் எதிர்ப்பக்கம் செங்குத்து மட்ட வேறுபாடு. அடுத்த பக்கம் கிடைமட்டத் தொலைவு."
  ],
  "c10-7-ex7-1-q1": [
    "A ratio fixes relative lengths. Write the lengths as the given ratio numbers multiplied by one common positive scale, then use the area condition to find that scale.",
    "விகிதம் நீளங்களின் ஒப்பீட்டு அளவைத் தீர்மானிக்கிறது. விகித எண்களை ஒரே நேர்ம அளவுக் காரணியால் பெருக்கி நீளங்களை எழுதுக. பரப்பு நிபந்தனையைக் கொண்டு அந்தக் காரணியைக் காண்க."
  ],
  "c10-7-ex7-1-q2": [
    "The total surface includes the curved part plus the two circular ends. The difference between total and curved area therefore accounts for those two ends exactly.",
    "மொத்தப் புறப்பரப்பில் வளைபரப்பும் இரண்டு வட்ட முனைகளும் அடங்கும். மொத்தப் புறப்பரப்பிலிருந்து வளைபரப்பைக் கழித்தால் அந்த இரு முனைகளின் பரப்பு மட்டும் கிடைக்கும்."
  ],
  "c10-7-ex7-1-q3": [
    "Measure thickness radially. The outer and inner radii differ by one thickness. The shell material is the region between the two surfaces.",
    "தடிமனை ஆரத் திசையில் அளவிடுக. வெளி ஆரத்திற்கும் உள் ஆரத்திற்கும் உள்ள வித்தியாசம் ஒரு தடிமன். இரு பரப்புகளுக்கும் இடையிலுள்ள பகுதியே பொருள் இருக்கும் பகுதி."
  ],
  "c10-7-ex7-1-q4": [
    "The leg used as the rotation axis becomes the height. The other leg sweeps a circular base, and the hypotenuse sweeps the sloping surface.",
    "சுழற்சி அச்சாகப் பயன்படுத்தும் பக்கம் உயரமாகிறது. மற்றொரு செங்கோணப் பக்கம் வட்ட அடியை உருவாக்குகிறது. கர்ணம் வளைபரப்பை உருவாக்குகிறது."
  ],
  "c10-7-ex7-1-q5": [
    "The floor is a flat circle. Multiply the area required per person by the number of people, and use that total as the base area.",
    "தரை ஒரு தட்டையான வட்டம். ஒருவருக்குத் தேவையான பரப்பைப் பேர்களின் எண்ணிக்கையால் பெருக்கி, கிடைக்கும் கூடுதலை அடிப்பரப்பாகப் பயன்படுத்துக."
  ],
  "c10-7-ex7-1-q6": [
    "The cone’s slant height measures travel across its material. Use it for curved area, and include a base circle only if the object has one to cover.",
    "சாயுயரம் கூம்பின் பொருள்மேல் அளவிடும் நீளம். வளைபரப்புக்கு அதைப் பயன்படுத்துக. பொருளில் மூடவேண்டிய வட்ட அடி இருந்தால் மட்டுமே அடிப்பரப்பைச் சேர்க்கவும்."
  ],
  "c10-7-ex7-1-q7": [
    "A ratio fixes relative lengths. Write the lengths as the given ratio numbers multiplied by one common positive scale, then use the area condition to find that scale.",
    "விகிதம் நீளங்களின் ஒப்பீட்டு அளவைத் தீர்மானிக்கிறது. விகித எண்களை ஒரே நேர்ம அளவுக் காரணியால் பெருக்கி நீளங்களை எழுதுக. பரப்பு நிபந்தனையைக் கொண்டு அந்தக் காரணியைக் காண்க."
  ],
  "c10-7-ex7-1-q8": [
    "An area with two radius factors scales with the square of the radius change. For volume also include the scale of the perpendicular height when it changes.",
    "இரு ஆரக் காரணிகள் உள்ள பரப்பு, ஆர மாற்றக் காரணியின் வர்க்கத்தால் மாறும். கனஅளவுக்குச் செங்குத்து உயரமும் மாறினால் அதன் மாற்றக் காரணியையும் சேர்க்கவும்."
  ],
  "c10-7-ex7-1-q9": [
    "Measure thickness radially. The outer and inner radii differ by one thickness. The shell material is the region between the two surfaces.",
    "தடிமனை ஆரத் திசையில் அளவிடுக. வெளி ஆரத்திற்கும் உள் ஆரத்திற்கும் உள்ள வித்தியாசம் ஒரு தடிமன். இரு பரப்புகளுக்கும் இடையிலுள்ள பகுதியே பொருள் இருக்கும் பகுதி."
  ],
  "c10-7-ex7-1-q10": [
    "A frustum has two circular radii. Curved area uses the slant height and the sum of the radii. Open ends or shared joins contribute no extra painted area.",
    "இடைக்கண்டத்திற்கு இரண்டு வட்ட ஆரங்கள் உண்டு. வளைபரப்புக்குச் சாயுயரமும் இரு ஆரங்களின் கூடுதலும் தேவை. திறந்த முனையோ இணைப்பில் மறைந்த பகுதியோ வண்ணம் பூசும் பரப்பில் சேராது."
  ],
  "c10-7-ex7-2-q1": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-2-q2": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-2-q3": [
    "Circumference measures the distance around the base. First get the radius from the circumference, then use the circle area in the cone volume formula.",
    "சுற்றளவு அடியைச் சுற்றிய நீளம். சுற்றளவிலிருந்து முதலில் ஆரத்தைக் காண்க. பிறகு வட்டப் பரப்பைக் கூம்பின் கனஅளவு வாய்பாட்டில் பயன்படுத்துக."
  ],
  "c10-7-ex7-2-q4": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-2-q5": [
    "The leg used as the rotation axis becomes the height. The other leg sweeps a circular base, and the hypotenuse sweeps the sloping surface.",
    "சுழற்சி அச்சாகப் பயன்படுத்தும் பக்கம் உயரமாகிறது. மற்றொரு செங்கோணப் பக்கம் வட்ட அடியை உருவாக்குகிறது. கர்ணம் வளைபரப்பை உருவாக்குகிறது."
  ],
  "c10-7-ex7-2-q6": [
    "Equal base radii give equal base areas. These factors cancel in the volume ratio, leaving the ratio of the perpendicular heights.",
    "சமமான அடியாரங்கள் சம அடிப்பரப்பைக் கொடுக்கும். கனஅளவு விகிதத்தில் இந்தக் காரணிகள் நீங்குவதால் செங்குத்து உயரங்களின் விகிதம் மட்டும் எஞ்சும்."
  ],
  "c10-7-ex7-2-q7": [
    "Scaling any sphere by a radius factor scales its volume by the cube of that factor. To recover a radius factor from a volume factor, take the cube root.",
    "ஒரு கோளத்தின் ஆரம் ஒரு காரணியால் மாறினால் அதன் கனஅளவு அந்தக் காரணியின் கனத்தால் மாறும். கனஅளவுக் காரணியிலிருந்து ஆரக் காரணியைக் காணக் கனமூலம் எடுக்கவும்."
  ],
  "c10-7-ex7-2-q8": [
    "A solid hemisphere has a curved half-sphere and one flat circular base. Count both before comparing its total surface with a sphere.",
    "திண்ம அரைக்கோளத்தில் அரைக் கோள வளைபரப்பும் ஒரு தட்டையான வட்ட அடியும் உள்ளன. அதன் மொத்தப் புறப்பரப்பைக் கோளத்துடன் ஒப்பிடும்முன் இரண்டையும் சேர்க்கவும்."
  ],
  "c10-7-ex7-2-q9": [
    "Measure thickness radially. The outer and inner radii differ by one thickness. The shell material is the region between the two surfaces.",
    "தடிமனை ஆரத் திசையில் அளவிடுக. வெளி ஆரத்திற்கும் உள் ஆரத்திற்கும் உள்ள வித்தியாசம் ஒரு தடிமன். இரு பரப்புகளுக்கும் இடையிலுள்ள பகுதியே பொருள் இருக்கும் பகுதி."
  ],
  "c10-7-ex7-2-q10": [
    "Capacity uses perpendicular height and both end radii. The result in cubic centimetres can be divided by one thousand to convert it to litres when needed.",
    "கொள்ளளவுக்குச் செங்குத்து உயரத்தையும் இரு முனை ஆரங்களையும் பயன்படுத்துக. கன சென்டிமீட்டரில் கிடைக்கும் விடையைத் தேவையெனில் ஆயிரத்தால் வகுத்து லிட்டராக மாற்றலாம்."
  ],
  "c10-7-ex7-3-q1": [
    "When components join, add the needed parts of each shape. Count a shared face only if it is exposed. For volume, the non-overlapping pieces can be added directly.",
    "வடிவங்கள் இணையும்போது ஒவ்வொரு வடிவத்தின் தேவையான பகுதிகளைச் சேர்க்கவும். இணைந்த முகம் வெளியே தெரிந்தால் மட்டுமே அதைப் பரப்பில் சேர்க்கவும். ஒன்றின்மேல் ஒன்று படாத பகுதிகளின் கனஅளவுகளை நேரடியாகக் கூட்டலாம்."
  ],
  "c10-7-ex7-3-q2": [
    "When components join, add the needed parts of each shape. Count a shared face only if it is exposed. For volume, the non-overlapping pieces can be added directly.",
    "வடிவங்கள் இணையும்போது ஒவ்வொரு வடிவத்தின் தேவையான பகுதிகளைச் சேர்க்கவும். இணைந்த முகம் வெளியே தெரிந்தால் மட்டுமே அதைப் பரப்பில் சேர்க்கவும். ஒன்றின்மேல் ஒன்று படாத பகுதிகளின் கனஅளவுகளை நேரடியாகக் கூட்டலாம்."
  ],
  "c10-7-ex7-3-q3": [
    "The removed cone and original cylinder share a base radius and perpendicular height. Subtract the cone’s volume from the cylinder’s volume to obtain the remaining solid.",
    "அகற்றப்பட்ட கூம்புக்கும் முதற் உருளைக்கும் ஒரே அடியாரமும் செங்குத்து உயரமும் உள்ளன. உருளையின் கனஅளவிலிருந்து கூம்பின் கனஅளவைக் கழித்தால் எஞ்சிய திண்மத்தின் கனஅளவு கிடைக்கும்."
  ],
  "c10-7-ex7-3-q4": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-3-q5": [
    "When components join, add the needed parts of each shape. Count a shared face only if it is exposed. For volume, the non-overlapping pieces can be added directly.",
    "வடிவங்கள் இணையும்போது ஒவ்வொரு வடிவத்தின் தேவையான பகுதிகளைச் சேர்க்கவும். இணைந்த முகம் வெளியே தெரிந்தால் மட்டுமே அதைப் பரப்பில் சேர்க்கவும். ஒன்றின்மேல் ஒன்று படாத பகுதிகளின் கனஅளவுகளை நேரடியாகக் கூட்டலாம்."
  ],
  "c10-7-ex7-3-q6": [
    "When components join, add the needed parts of each shape. Count a shared face only if it is exposed. For volume, the non-overlapping pieces can be added directly.",
    "வடிவங்கள் இணையும்போது ஒவ்வொரு வடிவத்தின் தேவையான பகுதிகளைச் சேர்க்கவும். இணைந்த முகம் வெளியே தெரிந்தால் மட்டுமே அதைப் பரப்பில் சேர்க்கவும். ஒன்றின்மேல் ஒன்று படாத பகுதிகளின் கனஅளவுகளை நேரடியாகக் கூட்டலாம்."
  ],
  "c10-7-ex7-3-q7-i": [
    "A tight cylinder has the same radius as the sphere and height equal to its diameter. That fixes the two dimensions needed to compare their requested surfaces.",
    "கோளத்தை இறுக்கமாகச் சுற்றியுள்ள உருளையின் ஆரம் கோளத்தின் ஆரத்திற்குச் சமம். அதன் உயரம் கோளத்தின் விட்டம். கேட்ட பரப்புகளை ஒப்பிட இந்த இரு அளவுகள் போதும்."
  ],
  "c10-7-ex7-3-q7-ii": [
    "A tight cylinder has the same radius as the sphere and height equal to its diameter. That fixes the two dimensions needed to compare their requested surfaces.",
    "கோளத்தை இறுக்கமாகச் சுற்றியுள்ள உருளையின் ஆரம் கோளத்தின் ஆரத்திற்குச் சமம். அதன் உயரம் கோளத்தின் விட்டம். கேட்ட பரப்புகளை ஒப்பிட இந்த இரு அளவுகள் போதும்."
  ],
  "c10-7-ex7-3-q7-iii": [
    "A tight cylinder has the same radius as the sphere and height equal to its diameter. That fixes the two dimensions needed to compare their requested surfaces.",
    "கோளத்தை இறுக்கமாகச் சுற்றியுள்ள உருளையின் ஆரம் கோளத்தின் ஆரத்திற்குச் சமம். அதன் உயரம் கோளத்தின் விட்டம். கேட்ட பரப்புகளை ஒப்பிட இந்த இரு அளவுகள் போதும்."
  ],
  "c10-7-ex7-4-q1": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-4-q2": [
    "In one interval the water fills a length of pipe equal to speed times time. Multiplying that length by the cross-sectional area gives the volume delivered.",
    "ஒரு நேர இடைவெளியில் வேகத்தையும் நேரத்தையும் பெருக்கிய அளவு நீளமுள்ள குழாயை நீர் நிரப்பும். அந்த நீளத்தை குறுக்குவெட்டுப் பரப்பால் பெருக்கினால் பாய்ந்த நீரின் கனஅளவு கிடைக்கும்."
  ],
  "c10-7-ex7-4-q3": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-4-q4": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-4-q5": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-4-q6": [
    "Measure thickness radially. The outer and inner radii differ by one thickness. The shell material is the region between the two surfaces.",
    "தடிமனை ஆரத் திசையில் அளவிடுக. வெளி ஆரத்திற்கும் உள் ஆரத்திற்கும் உள்ள வித்தியாசம் ஒரு தடிமன். இரு பரப்புகளுக்கும் இடையிலுள்ள பகுதியே பொருள் இருக்கும் பகுதி."
  ],
  "c10-7-ex7-4-q7": [
    "Measure thickness radially. The outer and inner radii differ by one thickness. The shell material is the region between the two surfaces.",
    "தடிமனை ஆரத் திசையில் அளவிடுக. வெளி ஆரத்திற்கும் உள் ஆரத்திற்கும் உள்ள வித்தியாசம் ஒரு தடிமன். இரு பரப்புகளுக்கும் இடையிலுள்ள பகுதியே பொருள் இருக்கும் பகுதி."
  ],
  "c10-7-ex7-4-q8": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-5-q1": [
    "The cone’s slant height measures travel across its material. Use it for curved area, and include a base circle only if the object has one to cover.",
    "சாயுயரம் கூம்பின் பொருள்மேல் அளவிடும் நீளம். வளைபரப்புக்கு அதைப் பயன்படுத்துக. பொருளில் மூடவேண்டிய வட்ட அடி இருந்தால் மட்டுமே அடிப்பரப்பைச் சேர்க்கவும்."
  ],
  "c10-7-ex7-5-q2": [
    "When components join, add the needed parts of each shape. Count a shared face only if it is exposed. For volume, the non-overlapping pieces can be added directly.",
    "வடிவங்கள் இணையும்போது ஒவ்வொரு வடிவத்தின் தேவையான பகுதிகளைச் சேர்க்கவும். இணைந்த முகம் வெளியே தெரிந்தால் மட்டுமே அதைப் பரப்பில் சேர்க்கவும். ஒன்றின்மேல் ஒன்று படாத பகுதிகளின் கனஅளவுகளை நேரடியாகக் கூட்டலாம்."
  ],
  "c10-7-ex7-5-q3": [
    "The radius and perpendicular height are the two legs of a right triangle. The slant height is the hypotenuse, so subtract the known leg’s square to find the other.",
    "ஆரமும் செங்குத்து உயரமும் செங்கோண முக்கோணத்தின் இரு பக்கங்கள். சாயுயரம் கர்ணம். தெரியாத பக்கத்தைக் காண கர்ண வர்க்கத்திலிருந்து தெரிந்த பக்கத்தின் வர்க்கத்தைக் கழிக்கவும்."
  ],
  "c10-7-ex7-5-q4": [
    "An area with two radius factors scales with the square of the radius change. For volume also include the scale of the perpendicular height when it changes.",
    "இரு ஆரக் காரணிகள் உள்ள பரப்பு, ஆர மாற்றக் காரணியின் வர்க்கத்தால் மாறும். கனஅளவுக்குச் செங்குத்து உயரமும் மாறினால் அதன் மாற்றக் காரணியையும் சேர்க்கவும்."
  ],
  "c10-7-ex7-5-q5": [
    "The total surface includes the curved part plus the two circular ends. The difference between total and curved area therefore accounts for those two ends exactly.",
    "மொத்தப் புறப்பரப்பில் வளைபரப்பும் இரண்டு வட்ட முனைகளும் அடங்கும். மொத்தப் புறப்பரப்பிலிருந்து வளைபரப்பைக் கழித்தால் அந்த இரு முனைகளின் பரப்பு மட்டும் கிடைக்கும்."
  ],
  "c10-7-ex7-5-q6": [
    "Measure thickness radially. The outer and inner radii differ by one thickness. The shell material is the region between the two surfaces.",
    "தடிமனை ஆரத் திசையில் அளவிடுக. வெளி ஆரத்திற்கும் உள் ஆரத்திற்கும் உள்ள வித்தியாசம் ஒரு தடிமன். இரு பரப்புகளுக்கும் இடையிலுள்ள பகுதியே பொருள் இருக்கும் பகுதி."
  ],
  "c10-7-ex7-5-q7": [
    "An area with two radius factors scales with the square of the radius change. For volume also include the scale of the perpendicular height when it changes.",
    "இரு ஆரக் காரணிகள் உள்ள பரப்பு, ஆர மாற்றக் காரணியின் வர்க்கத்தால் மாறும். கனஅளவுக்குச் செங்குத்து உயரமும் மாறினால் அதன் மாற்றக் காரணியையும் சேர்க்கவும்."
  ],
  "c10-7-ex7-5-q8": [
    "A solid hemisphere has a curved half-sphere and one flat circular base. Count both before comparing its total surface with a sphere.",
    "திண்ம அரைக்கோளத்தில் அரைக் கோள வளைபரப்பும் ஒரு தட்டையான வட்ட அடியும் உள்ளன. அதன் மொத்தப் புறப்பரப்பைக் கோளத்துடன் ஒப்பிடும்முன் இரண்டையும் சேர்க்கவும்."
  ],
  "c10-7-ex7-5-q9": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-ex7-5-q10": [
    "Capacity uses perpendicular height and both end radii. The result in cubic centimetres can be divided by one thousand to convert it to litres when needed.",
    "கொள்ளளவுக்குச் செங்குத்து உயரத்தையும் இரு முனை ஆரங்களையும் பயன்படுத்துக. கன சென்டிமீட்டரில் கிடைக்கும் விடையைத் தேவையெனில் ஆயிரத்தால் வகுத்து லிட்டராக மாற்றலாம்."
  ],
  "c10-7-ex7-5-q11": [
    "When components join, add the needed parts of each shape. Count a shared face only if it is exposed. For volume, the non-overlapping pieces can be added directly.",
    "வடிவங்கள் இணையும்போது ஒவ்வொரு வடிவத்தின் தேவையான பகுதிகளைச் சேர்க்கவும். இணைந்த முகம் வெளியே தெரிந்தால் மட்டுமே அதைப் பரப்பில் சேர்க்கவும். ஒன்றின்மேல் ஒன்று படாத பகுதிகளின் கனஅளவுகளை நேரடியாகக் கூட்டலாம்."
  ],
  "c10-7-ex7-5-q12": [
    "Scaling any sphere by a radius factor scales its volume by the cube of that factor. To recover a radius factor from a volume factor, take the cube root.",
    "ஒரு கோளத்தின் ஆரம் ஒரு காரணியால் மாறினால் அதன் கனஅளவு அந்தக் காரணியின் கனத்தால் மாறும். கனஅளவுக் காரணியிலிருந்து ஆரக் காரணியைக் காணக் கனமூலம் எடுக்கவும்."
  ],
  "c10-7-ex7-5-q13": [
    "The sphere’s diameter must satisfy both the width limit and the height limit. The smaller of those two limits determines the largest possible sphere.",
    "கோளத்தின் விட்டம் அகல எல்லைக்கும் உயர எல்லைக்கும் உட்பட்டிருக்க வேண்டும். அந்த இரு எல்லைகளில் சிறியது வெட்டக்கூடிய மிகப்பெரிய கோளத்தை நிர்ணயிக்கிறது."
  ],
  "c10-7-ex7-5-q14": [
    "The removed small cone and the original cone are similar. Their radius ratio equals their height ratio, because both lengths scale together.",
    "அகற்றப்பட்ட சிறிய கூம்பும் முதற் கூம்பும் வடிவொத்தவை. இரு நீளங்களும் ஒரே காரணியால் மாறுவதால் ஆரங்களின் விகிதம் உயரங்களின் விகிதத்திற்குச் சமம்."
  ],
  "c10-7-ex7-5-q15": [
    "Use a common radius for all three solids. Substitute the shared height where applicable, and cancel the common volume factor before comparing the ratio.",
    "மூன்று திண்மங்களுக்கும் ஒரே ஆரத்தைப் பயன்படுத்துக. பொருந்தும் இடத்தில் ஒரே உயரத்தைப் பிரதியிடுக. விகிதத்தை ஒப்பிடும்முன் பொதுக் கனஅளவுக் காரணியைச் சுருக்கவும்."
  ],
  "c10-7-unit-q1": [
    "The ink occupies only the filled fraction of the barrel. Keep its radius and length in the same units before finding that fraction of the volume.",
    "எழுதுகோலில் மை நிரம்பிய பகுதியை மட்டும் எடுக்க வேண்டும். கனஅளவின் அந்தப் பகுதியைக் காணும்முன் ஆரத்தையும் நீளத்தையும் ஒரே அலகில் மாற்றுக."
  ],
  "c10-7-unit-q2": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-unit-q3": [
    "For the shown axial construction, the cone uses the flat circular face as its base. Both the largest base radius and the largest perpendicular height can then equal the hemisphere radius.",
    "அச்சை ஒட்டிய இந்த அமைப்பில் அரைக்கோளத்தின் தட்டையான வட்ட முகமே கூம்பின் அடி. அப்போது கூம்பின் மிகப் பெரிய அடியாரமும் செங்குத்து உயரமும் அரைக்கோளத்தின் ஆரத்திற்குச் சமமாகலாம்."
  ],
  "c10-7-unit-q4": [
    "A frustum has two circular radii. Curved area uses the slant height and the sum of the radii. Open ends or shared joins contribute no extra painted area.",
    "இடைக்கண்டத்திற்கு இரண்டு வட்ட ஆரங்கள் உண்டு. வளைபரப்புக்குச் சாயுயரமும் இரு ஆரங்களின் கூடுதலும் தேவை. திறந்த முனையோ இணைப்பில் மறைந்த பகுதியோ வண்ணம் பூசும் பரப்பில் சேராது."
  ],
  "c10-7-unit-q5": [
    "When material or liquid is transferred with no loss, its volume stays constant. Link the old and new shapes through their volumes, using consistent units.",
    "பொருளையோ திரவத்தையோ இழப்பின்றி மாற்றும்போது கனஅளவு மாறாது. ஒரே அளவலகைப் பயன்படுத்திப் பழைய, புதிய வடிவங்களின் கனஅளவுகளைச் சமப்படுத்துக."
  ],
  "c10-7-unit-q6": [
    "Measure thickness radially. The outer and inner radii differ by one thickness. The shell material is the region between the two surfaces.",
    "தடிமனை ஆரத் திசையில் அளவிடுக. வெளி ஆரத்திற்கும் உள் ஆரத்திற்கும் உள்ள வித்தியாசம் ஒரு தடிமன். இரு பரப்புகளுக்கும் இடையிலுள்ள பகுதியே பொருள் இருக்கும் பகுதி."
  ],
  "c10-7-unit-q7": [
    "A frustum has two circular radii. Curved area uses the slant height and the sum of the radii. Open ends or shared joins contribute no extra painted area.",
    "இடைக்கண்டத்திற்கு இரண்டு வட்ட ஆரங்கள் உண்டு. வளைபரப்புக்குச் சாயுயரமும் இரு ஆரங்களின் கூடுதலும் தேவை. திறந்த முனையோ இணைப்பில் மறைந்த பகுதியோ வண்ணம் பூசும் பரப்பில் சேராது."
  ],
  "c10-7-unit-q8": [
    "Measure thickness radially. The outer and inner radii differ by one thickness. The shell material is the region between the two surfaces.",
    "தடிமனை ஆரத் திசையில் அளவிடுக. வெளி ஆரத்திற்கும் உள் ஆரத்திற்கும் உள்ள வித்தியாசம் ஒரு தடிமன். இரு பரப்புகளுக்கும் இடையிலுள்ள பகுதியே பொருள் இருக்கும் பகுதி."
  ],
  "c10-7-unit-q9": [
    "The given base area already includes the radius. Rearrange the volume formula to isolate perpendicular height without recalculating the radius.",
    "கொடுக்கப்பட்ட அடிப்பரப்பில் ஆரத்தின் பங்கு ஏற்கெனவே அடங்கியுள்ளது. ஆரத்தை மீண்டும் கணக்கிடாமல் கனஅளவு வாய்பாட்டை மாற்றியமைத்துச் செங்குத்து உயரத்தைத் தனியாக்குக."
  ],
  "c10-7-unit-q10": [
    "Rolling the sector does not stretch its edges. Its straight radius becomes the cone’s slant height, and its curved arc becomes the circumference of the cone base.",
    "வட்டக்கோணப் பகுதியை உருட்டும்போது அதன் விளிம்புகள் நீளுவதில்லை. அதன் நேரான ஆரம் கூம்பின் சாயுயரமாகவும், அதன் வளைவு கூம்பின் அடிச்சுற்றளவாகவும் மாறுகிறது."
  ]
};

  const sharedMethodKeys = {
  "g9-ch3-ex3.2-q1-i": "9:3.2:shared-method",
  "g9-ch3-ex3.2-q1-iii": "9:3.2:shared-method",
  "g9-ch3-ex3.2-q3-i": "9:3.2:shared-method",
  "g9-ch3-ex3.2-q3-iii": "9:3.2:shared-method",
  "g9-ch3-ex3.2-q6-i": "9:3.2:shared-method",
  "g9-ch3-ex3.2-q6-ii": "9:3.2:shared-method",
  "g9-ch3-ex3.2-q6-iii": "9:3.2:shared-method",
  "g9-ch3-ex3.2-q6-iv": "9:3.2:shared-method",
  "c10-2-ex2-3-q5": "10:2.3:shared-method",
  "c10-2-ex2-3-q6": "10:2.3:shared-method",
  "c10-2-ex2-5-q4": "10:2.5:shared-method",
  "c10-2-ex2-5-q5": "10:2.5:shared-method",
  "c10-2-ex2-5-q7": "10:2.5:shared-method",
  "c10-2-ex2-5-q9": "10:2.5:shared-method",
  "c10-2-ex2-5-q10": "10:2.5:shared-method",
  "c10-2-ex2-5-q11": "10:2.5:shared-method",
  "c10-2-ex2-6-q1": "10:2.6:shared-method",
  "c10-2-ex2-6-q2": "10:2.6:shared-method",
  "c10-2-ex2-6-q5": "10:2.6:shared-method",
  "c10-2-ex2-6-q6": "10:2.6:shared-method",
  "c10-2-ex2-6-q8": "10:2.6:shared-method",
  "c10-2-ex2-6-q9": "10:2.6:shared-method",
  "c10-2-ex2-6-q10": "10:2.6:shared-method",
  "c10-2-ex2-7-q2": "10:2.7:shared-method",
  "c10-2-ex2-7-q3": "10:2.7:shared-method",
  "c10-2-ex2-7-q5": "10:2.7:shared-method",
  "c10-2-ex2-7-q7": "10:2.7:shared-method",
  "c10-2-ex2-7-q11": "10:2.7:shared-method",
  "c10-2-ex2-8-q2": "10:2.8:shared-method",
  "c10-2-ex2-8-q3": "10:2.8:shared-method",
  "c10-2-ex2-8-q4": "10:2.8:shared-method",
  "c10-2-ex2-8-q5": "10:2.8:shared-method",
  "c10-2-ex2-8-q7": "10:2.8:shared-method",
  "c10-2-ex2-9-q2": "10:2.9:shared-method",
  "c10-2-ex2-9-q3": "10:2.9:shared-method",
  "c10-2-ex2-9-q4": "10:2.9:shared-method",
  "c10-2-ex2-9-q5": "10:2.9:shared-method",
  "c10-2-ex2-9-q6": "10:2.9:shared-method",
  "c10-2-ex2-10-q1": "10:2.10:shared-method",
  "c10-2-ex2-10-q3": "10:2.10:shared-method",
  "c10-2-ex2-10-q7": "10:2.10:shared-method",
  "c10-2-ex2-10-q9": "10:2.10:shared-method",
  "c10-2-ex2-10-q10": "10:2.10:shared-method",
  "c10-2-ex2-10-q11": "10:2.10:shared-method",
  "c10-2-ex2-10-q12": "10:2.10:shared-method",
  "c10-2-ex2-5-q1-ii": "10:2.5:shared-method",
  "c10-2-ex2-5-q1-iii": "10:2.5:shared-method",
  "c10-2-ex2-5-q1-iv": "10:2.5:shared-method",
  "c10-2-ex2-5-q2-i": "10:2.5:shared-method",
  "c10-2-ex2-5-q2-ii": "10:2.5:shared-method",
  "c10-2-ex2-7-q1-i": "10:2.7:shared-method",
  "c10-2-ex2-7-q1-ii": "10:2.7:shared-method",
  "c10-2-ex2-7-q1-iii": "10:2.7:shared-method",
  "c10-2-ex2-7-q1-iv": "10:2.7:shared-method",
  "c10-2-ex2-7-q1-vi": "10:2.7:shared-method",
  "c10-2-ex2-3-q1-i": "10:2.3:shared-method",
  "c10-2-ex2-3-q9": "10:2.3:shared-method",
  "c10-2-ex2-4-q2-i": "10:2.4:shared-method",
  "c10-2-ex2-4-q2-iii": "10:2.4:shared-method",
  "c10-2-ex2-4-q3-i": "10:2.4:shared-method",
  "c10-2-ex2-4-q3-ii": "10:2.4:shared-method",
  "c10-2-ex2-4-q3-iii": "10:2.4:shared-method",
  "c10-2-ex2-4-q4-i": "10:2.4:shared-method",
  "c10-2-ex2-4-q6": "10:2.4:shared-method",
  "c10-2-ex2-5-q1-i": "10:2.5:shared-method",
  "c10-2-ex2-5-q1-v": "10:2.5:shared-method",
  "c10-2-ex2-5-q2-iii": "10:2.5:shared-method",
  "c10-2-ex2-5-q3-i": "10:2.5:shared-method",
  "c10-2-ex2-5-q3-ii": "10:2.5:shared-method",
  "c10-2-ex2-5-q8": "10:2.5:shared-method",
  "c10-2-ex2-6-q3": "10:2.6:shared-method",
  "c10-2-ex2-6-q11": "10:2.6:shared-method",
  "c10-2-ex2-6-q12": "10:2.6:shared-method",
  "c10-2-ex2-7-q1-v": "10:2.7:shared-method",
  "c10-2-ex2-7-q1-vii": "10:2.7:shared-method",
  "c10-2-ex2-7-q2-ii": "10:2.7:shared-method",
  "c10-2-ex2-7-q10": "10:2.7:shared-method",
  "c10-2-ex2-8-q1-i": "10:2.8:shared-method",
  "c10-2-ex2-8-q1-ii": "10:2.8:shared-method",
  "c10-2-ex2-8-q6-i": "10:2.8:shared-method",
  "c10-2-ex2-8-q6-ii": "10:2.8:shared-method",
  "c10-2-ex2-8-q8": "10:2.8:shared-method",
  "c10-2-ex2-9-q1-iii": "10:2.9:shared-method",
  "c10-2-ex2-9-q1-v": "10:2.9:shared-method",
  "c10-2-ex2-9-q1-vi": "10:2.9:shared-method",
  "c10-2-ex2-9-q1-vii": "10:2.9:shared-method",
  "c10-2-ex2-9-q7-i": "10:2.9:shared-method",
  "c10-2-ex2-9-q7-ii": "10:2.9:shared-method",
  "c10-8-ex8-2-q1": "10:8.2:shared-method",
  "c10-8-ex8-2-q2": "10:8.2:shared-method",
  "c10-8-ex8-2-q3": "10:8.2:shared-method",
  "c10-8-ex8-2-q4": "10:8.2:shared-method",
  "c10-8-ex8-2-q5": "10:8.2:shared-method",
  "c10-8-ex8-2-q6": "10:8.2:shared-method",
  "c10-8-ex8-2-q7": "10:8.2:shared-method",
  "c10-8-ex8-2-q8": "10:8.2:shared-method",
  "c10-8-ex8-3-q1": "10:8.3:shared-method",
  "c10-8-ex8-3-q3-i": "10:8.3:shared-method",
  "c10-8-ex8-3-q3-ii": "10:8.3:shared-method",
  "c10-8-ex8-3-q4": "10:8.3:shared-method",
  "c10-8-ex8-3-q6-i": "10:8.3:shared-method",
  "c10-8-ex8-3-q6-ii": "10:8.3:shared-method",
  "c10-8-ex8-3-q7-i": "10:8.3:shared-method",
  "c10-8-ex8-3-q7-ii": "10:8.3:shared-method",
  "c10-8-ex8-3-q7-iii": "10:8.3:shared-method",
  "c10-8-ex8-3-q7-iv": "10:8.3:shared-method",
  "c10-8-ex8-3-q8-i": "10:8.3:shared-method",
  "c10-8-ex8-3-q8-ii": "10:8.3:shared-method",
  "c10-8-ex8-3-q8-iii": "10:8.3:shared-method",
  "c10-8-ex8-3-q8-iv": "10:8.3:shared-method",
  "c10-8-ex8-3-q9-i": "10:8.3:shared-method",
  "c10-8-ex8-3-q9-ii": "10:8.3:shared-method",
  "c10-8-ex8-3-q9-iii": "10:8.3:shared-method",
  "c10-8-ex8-3-q9-iv": "10:8.3:shared-method",
  "c10-8-ex8-3-q10": "10:8.3:shared-method",
  "c10-8-ex8-3-q12-i": "10:8.3:shared-method",
  "c10-8-ex8-3-q12-ii": "10:8.3:shared-method",
  "c10-8-ex8-3-q12-iii": "10:8.3:shared-method",
  "c10-8-ex8-3-q13-i": "10:8.3:shared-method",
  "c10-8-ex8-3-q13-ii": "10:8.3:shared-method",
  "c10-8-ex8-3-q13-iii": "10:8.3:shared-method",
  "c10-8-ex8-4-q2-i": "10:8.4:shared-method",
  "c10-8-ex8-4-q2-ii": "10:8.4:shared-method",
  "c10-8-ex8-4-q2-iii": "10:8.4:shared-method",
  "c10-8-ex8-4-q3": "10:8.4:shared-method",
  "c10-8-ex8-4-q4": "10:8.4:shared-method",
  "c10-8-ex8-4-q6": "10:8.4:shared-method",
  "c10-8-ex8-4-q7": "10:8.4:shared-method",
  "c10-8-ex8-4-q8": "10:8.4:shared-method",
  "c10-8-ex8-4-q9": "10:8.4:shared-method",
  "c10-8-ex8-4-q10": "10:8.4:shared-method",
  "c10-8-ex8-4-q11": "10:8.4:shared-method",
  "c10-8-ex8-4-q13": "10:8.4:shared-method",
  "c10-8-ex8-5-q2": "10:8.5:shared-method",
  "c10-8-ex8-5-q4": "10:8.5:shared-method",
  "c10-8-ex8-5-q5": "10:8.5:shared-method",
  "c10-8-ex8-5-q6": "10:8.5:shared-method",
  "c10-8-ex8-5-q7": "10:8.5:shared-method",
  "c10-8-ex8-5-q8": "10:8.5:shared-method",
  "c10-8-ex8-5-q10": "10:8.5:shared-method",
  "c10-8-ex8-5-q12": "10:8.5:shared-method",
  "c10-8-ex8-5-q13": "10:8.5:shared-method",
  "c10-8-ex8-5-q15": "10:8.5:shared-method",
  "c10-8-unit-q2": "10:8.unit:shared-method",
  "c10-8-unit-q3": "10:8.unit:shared-method",
  "c10-8-unit-q4": "10:8.unit:shared-method",
  "c10-8-unit-q6": "10:8.unit:shared-method",
  "c10-8-unit-q7": "10:8.unit:shared-method",
  "c10-8-unit-q8": "10:8.unit:shared-method",
  "c10-8-unit-q10": "10:8.unit:shared-method",
  "c10-8-unit-q11": "10:8.unit:shared-method",
  "c10-2-ex2-10-q6": "10:2.10:shared-method",
  "c10-2-ex2-10-q13": "10:2.10:shared-method",
  "c10-2-ex2-10-q15": "10:2.10:shared-method",
  "c10-2-unit-q2-i": "10:2.unit:shared-method",
  "c10-2-unit-q2-ii": "10:2.unit:shared-method",
  "c10-2-unit-q2-iii": "10:2.unit:shared-method",
  "c10-2-unit-q3": "10:2.unit:shared-method",
  "c10-2-unit-q4": "10:2.unit:shared-method",
  "c10-2-unit-q5": "10:2.unit:shared-method",
  "c10-2-unit-q8": "10:2.unit:shared-method",
  "c10-2-unit-q10": "10:2.unit:shared-method",
  "c10-3-ex3-15-q1-i": "10:3.15:shared-method",
  "c10-3-ex3-15-q1-ii": "10:3.15:shared-method",
  "c10-3-ex3-15-q2-i": "10:3.15:shared-method",
  "c10-3-ex3-15-q2-ii": "10:3.15:shared-method",
  "c10-3-ex3-15-q3-i": "10:3.15:shared-method",
  "c10-3-ex3-15-q3-ii": "10:3.15:shared-method",
  "c10-3-ex3-15-q4-i": "10:3.15:shared-method",
  "c10-3-ex3-15-q4-ii": "10:3.15:shared-method",
  "c10-3-ex3-15-q5-i": "10:3.15:shared-method",
  "c10-3-ex3-15-q5-ii": "10:3.15:shared-method",
  "c10-3-ex3-15-q6-i": "10:3.15:shared-method",
  "c10-3-ex3-15-q6-ii": "10:3.15:shared-method",
  "c10-4-ex4-1-q4": "10:4.1:shared-method",
  "c10-4-ex4-1-q6": "10:4.1:shared-method",
  "c10-4-ex4-1-q7-i": "10:4.1:shared-method",
  "c10-4-ex4-1-q7-ii": "10:4.1:shared-method",
  "c10-4-ex4-1-q7-iii": "10:4.1:shared-method",
  "c10-4-ex4-1-q7-iv": "10:4.1:shared-method",
  "c10-4-ex4-1-q9": "10:4.1:shared-method",
  "c10-4-ex4-1-q10": "10:4.1:shared-method",
  "c10-4-ex4-1-q11": "10:4.1:shared-method",
  "c10-4-ex4-1-q12": "10:4.1:shared-method",
  "c10-4-ex4-1-q13": "10:4.1:shared-method",
  "c10-4-ex4-2-q1-i": "10:4.2:shared-method",
  "c10-4-ex4-2-q1-ii": "10:4.2:shared-method",
  "c10-4-ex4-2-q2": "10:4.2:shared-method",
  "c10-4-ex4-2-q4-i": "10:4.2:shared-method",
  "c10-4-ex4-2-q4-ii": "10:4.2:shared-method",
  "c10-4-ex4-2-q6": "10:4.2:shared-method",
  "c10-4-ex4-2-q7": "10:4.2:shared-method",
  "c10-4-ex4-2-q8-ii": "10:4.2:shared-method",
  "c10-4-ex4-2-q9": "10:4.2:shared-method",
  "c10-4-ex4-2-q10": "10:4.2:shared-method",
  "c10-4-ex4-2-q11": "10:4.2:shared-method",
  "c10-4-ex4-2-q12": "10:4.2:shared-method",
  "c10-4-ex4-2-q13": "10:4.2:shared-method",
  "c10-4-ex4-2-q14": "10:4.2:shared-method",
  "c10-4-ex4-2-q15": "10:4.2:shared-method",
  "c10-4-ex4-2-q16": "10:4.2:shared-method",
  "c10-4-ex4-3-q1": "10:4.3:shared-method",
  "c10-4-ex4-3-q2": "10:4.3:shared-method",
  "c10-4-ex4-3-q3": "10:4.3:shared-method",
  "c10-4-ex4-3-q4": "10:4.3:shared-method",
  "c10-4-ex4-3-q5": "10:4.3:shared-method",
  "c10-4-ex4-3-q6": "10:4.3:shared-method",
  "c10-4-ex4-3-q7": "10:4.3:shared-method",
  "c10-4-ex4-3-q8": "10:4.3:shared-method",
  "c10-5-ex5-1-q1-i": "10:5.1:shared-method",
  "c10-5-ex5-1-q1-ii": "10:5.1:shared-method",
  "c10-5-ex5-1-q2-i": "10:5.1:shared-method",
  "c10-5-ex5-1-q2-ii": "10:5.1:shared-method",
  "c10-5-ex5-1-q4-i": "10:5.1:shared-method",
  "c10-5-ex5-1-q4-ii": "10:5.1:shared-method",
  "c10-5-ex5-1-q5-i": "10:5.1:shared-method",
  "c10-5-ex5-1-q5-ii": "10:5.1:shared-method",
  "c10-5-ex5-1-q7": "10:5.1:shared-method",
  "c10-5-ex5-1-q11-i": "10:5.1:shared-method",
  "c10-5-ex5-1-q11-ii": "10:5.1:shared-method",
  "c10-5-ex5-1-q11-iii": "10:5.1:shared-method",
  "c10-5-ex5-2-q1-i": "10:5.2:shared-method",
  "c10-5-ex5-2-q1-ii": "10:5.2:shared-method",
  "c10-5-ex5-2-q2-i": "10:5.2:shared-method",
  "c10-5-ex5-2-q3-i": "10:5.2:shared-method",
  "c10-5-ex5-2-q3-ii": "10:5.2:shared-method",
  "c10-5-ex5-2-q4": "10:5.2:shared-method",
  "c10-5-ex5-2-q5": "10:5.2:shared-method",
  "c10-5-ex5-2-q6": "10:5.2:shared-method",
  "c10-5-ex5-2-q7": "10:5.2:shared-method",
  "c10-5-ex5-2-q8": "10:5.2:shared-method",
  "c10-5-ex5-2-q9-i": "10:5.2:shared-method",
  "c10-5-ex5-2-q9-ii": "10:5.2:shared-method",
  "c10-5-ex5-2-q10": "10:5.2:shared-method",
  "c10-5-ex5-2-q13": "10:5.2:shared-method",
  "c10-5-ex5-3-q1-i": "10:5.3:shared-method",
  "c10-5-ex5-3-q1-ii": "10:5.3:shared-method",
  "c10-5-ex5-3-q2": "10:5.3:shared-method",
  "c10-5-ex5-3-q3": "10:5.3:shared-method",
  "c10-5-ex5-3-q4": "10:5.3:shared-method",
  "c10-5-ex5-3-q5": "10:5.3:shared-method",
  "c10-5-ex5-3-q6": "10:5.3:shared-method",
  "c10-5-ex5-3-q7-i": "10:5.3:shared-method",
  "c10-5-ex5-3-q7-ii": "10:5.3:shared-method",
  "c10-5-ex5-3-q8": "10:5.3:shared-method",
  "c10-5-ex5-3-q9-ii": "10:5.3:shared-method",
  "c10-5-ex5-3-q10": "10:5.3:shared-method",
  "c10-5-ex5-3-q11-i": "10:5.3:shared-method",
  "c10-5-ex5-3-q11-ii": "10:5.3:shared-method",
  "c10-5-ex5-3-q11-iii": "10:5.3:shared-method",
  "c10-5-ex5-3-q12-i": "10:5.3:shared-method",
  "c10-5-ex5-3-q12-ii": "10:5.3:shared-method",
  "c10-5-ex5-3-q13-i": "10:5.3:shared-method",
  "c10-5-ex5-3-q13-ii": "10:5.3:shared-method",
  "c10-5-ex5-3-q14-i": "10:5.3:shared-method",
  "c10-5-ex5-3-q14-ii": "10:5.3:shared-method",
  "c10-5-ex5-4-q1-i": "10:5.4:shared-method",
  "c10-5-ex5-4-q1-ii": "10:5.4:shared-method",
  "c10-5-ex5-4-q2-i": "10:5.4:shared-method",
  "c10-5-ex5-4-q2-ii": "10:5.4:shared-method",
  "c10-5-ex5-4-q3-ii": "10:5.4:shared-method",
  "c10-5-ex5-4-q4": "10:5.4:shared-method",
  "c10-5-ex5-4-q5": "10:5.4:shared-method",
  "c10-5-ex5-4-q6": "10:5.4:shared-method",
  "c10-5-ex5-4-q7": "10:5.4:shared-method",
  "c10-5-ex5-4-q8": "10:5.4:shared-method",
  "c10-5-ex5-4-q9": "10:5.4:shared-method",
  "c10-5-ex5-4-q10": "10:5.4:shared-method",
  "c10-5-ex5-4-q11": "10:5.4:shared-method",
  "c10-5-ex5-4-q12": "10:5.4:shared-method",
  "c10-5-ex5-5-q2": "10:5.5:shared-method",
  "c10-5-ex5-5-q3": "10:5.5:shared-method",
  "c10-5-ex5-5-q4": "10:5.5:shared-method",
  "c10-5-ex5-5-q5": "10:5.5:shared-method",
  "c10-5-ex5-5-q6": "10:5.5:shared-method",
  "c10-5-ex5-5-q7": "10:5.5:shared-method",
  "c10-5-ex5-5-q8": "10:5.5:shared-method",
  "c10-5-ex5-5-q9": "10:5.5:shared-method",
  "c10-5-ex5-5-q11": "10:5.5:shared-method",
  "c10-5-ex5-5-q12": "10:5.5:shared-method",
  "c10-5-ex5-5-q14": "10:5.5:shared-method",
  "c10-5-ex5-5-q15": "10:5.5:shared-method",
  "c10-5-unit-q2": "10:5.unit:shared-method",
  "c10-5-unit-q5": "10:5.unit:shared-method",
  "c10-5-unit-q7": "10:5.unit:shared-method",
  "c10-5-unit-q8": "10:5.unit:shared-method",
  "c10-5-unit-q9": "10:5.unit:shared-method",
  "c10-5-unit-q10": "10:5.unit:shared-method",
  "c10-6-ex6-1-q1-i": "10:6.1:shared-method",
  "c10-6-ex6-1-q1-ii": "10:6.1:shared-method",
  "c10-6-ex6-1-q2-ii": "10:6.1:shared-method",
  "c10-6-ex6-1-q3-i": "10:6.1:shared-method",
  "c10-6-ex6-1-q3-ii": "10:6.1:shared-method",
  "c10-6-ex6-1-q4-ii": "10:6.1:shared-method",
  "c10-6-ex6-1-q5-i": "10:6.1:shared-method",
  "c10-6-ex6-1-q5-ii": "10:6.1:shared-method",
  "c10-6-ex6-1-q6-i": "10:6.1:shared-method",
  "c10-6-ex6-1-q8-i": "10:6.1:shared-method",
  "c10-6-ex6-1-q8-ii": "10:6.1:shared-method",
  "c10-6-ex6-1-q9-i": "10:6.1:shared-method",
  "c10-6-ex6-1-q9-ii": "10:6.1:shared-method",
  "c10-6-ex6-1-q10": "10:6.1:shared-method",
  "c10-6-ex6-2-q1": "10:6.2:shared-method",
  "c10-6-ex6-2-q4": "10:6.2:shared-method",
  "c10-6-ex6-2-q5-i": "10:6.2:shared-method",
  "c10-6-ex6-2-q5-ii": "10:6.2:shared-method",
  "c10-6-ex6-2-q6": "10:6.2:shared-method",
  "c10-6-ex6-3-q2": "10:6.3:shared-method",
  "c10-6-ex6-3-q3": "10:6.3:shared-method",
  "c10-6-ex6-3-q4": "10:6.3:shared-method",
  "c10-6-ex6-3-q5": "10:6.3:shared-method",
  "c10-6-ex6-3-q6": "10:6.3:shared-method",
  "c10-6-ex6-4-q1": "10:6.4:shared-method",
  "c10-6-ex6-4-q2": "10:6.4:shared-method",
  "c10-6-ex6-4-q3": "10:6.4:shared-method",
  "c10-6-ex6-4-q4": "10:6.4:shared-method",
  "c10-6-ex6-4-q5-i": "10:6.4:shared-method",
  "c10-6-ex6-4-q5-ii": "10:6.4:shared-method",
  "c10-6-ex6-4-q5-iii": "10:6.4:shared-method",
  "c10-6-ex6-4-q6-i": "10:6.4:shared-method",
  "c10-6-ex6-4-q6-ii": "10:6.4:shared-method",
  "c10-6-ex6-5-q1": "10:6.5:shared-method",
  "c10-6-ex6-5-q2": "10:6.5:shared-method",
  "c10-6-ex6-5-q3": "10:6.5:shared-method",
  "c10-6-ex6-5-q4": "10:6.5:shared-method",
  "c10-6-ex6-5-q5": "10:6.5:shared-method",
  "c10-6-ex6-5-q7": "10:6.5:shared-method",
  "c10-6-ex6-5-q8": "10:6.5:shared-method",
  "c10-6-ex6-5-q9": "10:6.5:shared-method",
  "c10-6-ex6-5-q10": "10:6.5:shared-method",
  "c10-6-ex6-5-q11": "10:6.5:shared-method",
  "c10-6-ex6-5-q12": "10:6.5:shared-method",
  "c10-6-ex6-5-q13": "10:6.5:shared-method",
  "c10-6-ex6-5-q14": "10:6.5:shared-method",
  "c10-6-ex6-5-q15": "10:6.5:shared-method",
  "c10-6-unit-q1-i": "10:6.unit:shared-method",
  "c10-6-unit-q1-ii": "10:6.unit:shared-method",
  "c10-6-unit-q2": "10:6.unit:shared-method",
  "c10-6-unit-q4": "10:6.unit:shared-method",
  "c10-6-unit-q5": "10:6.unit:shared-method",
  "c10-6-unit-q6": "10:6.unit:shared-method",
  "c10-6-unit-q7-i": "10:6.unit:shared-method",
  "c10-6-unit-q7-ii": "10:6.unit:shared-method",
  "c10-6-unit-q7-iii": "10:6.unit:shared-method",
  "c10-6-unit-q7-iv": "10:6.unit:shared-method",
  "c10-6-unit-q8": "10:6.unit:shared-method",
  "c10-6-unit-q9": "10:6.unit:shared-method",
  "c10-7-ex7-1-q1": "10:7.1:shared-method",
  "c10-7-ex7-1-q2": "10:7.1:shared-method",
  "c10-7-ex7-1-q3": "10:7.1:shared-method",
  "c10-7-ex7-1-q4": "10:7.1:shared-method",
  "c10-7-ex7-1-q6": "10:7.1:shared-method",
  "c10-7-ex7-1-q7": "10:7.1:shared-method",
  "c10-7-ex7-1-q8": "10:7.1:shared-method",
  "c10-7-ex7-1-q9": "10:7.1:shared-method",
  "c10-7-ex7-1-q10": "10:7.1:shared-method",
  "c10-7-ex7-2-q1": "10:7.2:shared-method",
  "c10-7-ex7-2-q2": "10:7.2:shared-method",
  "c10-7-ex7-2-q4": "10:7.2:shared-method",
  "c10-7-ex7-2-q5": "10:7.2:shared-method",
  "c10-7-ex7-2-q7": "10:7.2:shared-method",
  "c10-7-ex7-2-q8": "10:7.2:shared-method",
  "c10-7-ex7-2-q9": "10:7.2:shared-method",
  "c10-7-ex7-2-q10": "10:7.2:shared-method",
  "c10-7-ex7-3-q1": "10:7.3:shared-method",
  "c10-7-ex7-3-q2": "10:7.3:shared-method",
  "c10-7-ex7-3-q4": "10:7.3:shared-method",
  "c10-7-ex7-3-q5": "10:7.3:shared-method",
  "c10-7-ex7-3-q6": "10:7.3:shared-method",
  "c10-7-ex7-3-q7-i": "10:7.3:shared-method",
  "c10-7-ex7-3-q7-ii": "10:7.3:shared-method",
  "c10-7-ex7-3-q7-iii": "10:7.3:shared-method",
  "c10-7-ex7-4-q1": "10:7.4:shared-method",
  "c10-7-ex7-4-q3": "10:7.4:shared-method",
  "c10-7-ex7-4-q4": "10:7.4:shared-method",
  "c10-7-ex7-4-q5": "10:7.4:shared-method",
  "c10-7-ex7-4-q6": "10:7.4:shared-method",
  "c10-7-ex7-4-q7": "10:7.4:shared-method",
  "c10-7-ex7-4-q8": "10:7.4:shared-method",
  "c10-7-ex7-5-q1": "10:7.5:shared-method",
  "c10-7-ex7-5-q2": "10:7.5:shared-method",
  "c10-7-ex7-5-q4": "10:7.5:shared-method",
  "c10-7-ex7-5-q5": "10:7.5:shared-method",
  "c10-7-ex7-5-q6": "10:7.5:shared-method",
  "c10-7-ex7-5-q7": "10:7.5:shared-method",
  "c10-7-ex7-5-q8": "10:7.5:shared-method",
  "c10-7-ex7-5-q9": "10:7.5:shared-method",
  "c10-7-ex7-5-q10": "10:7.5:shared-method",
  "c10-7-ex7-5-q11": "10:7.5:shared-method",
  "c10-7-ex7-5-q12": "10:7.5:shared-method",
  "c10-7-unit-q2": "10:7.unit:shared-method",
  "c10-7-unit-q4": "10:7.unit:shared-method",
  "c10-7-unit-q5": "10:7.unit:shared-method",
  "c10-7-unit-q6": "10:7.unit:shared-method",
  "c10-7-unit-q7": "10:7.unit:shared-method",
  "c10-7-unit-q8": "10:7.unit:shared-method"
};

  function normalizePair(pair, source, sharedKey) {
    if (!Array.isArray(pair) || !pair[0] || !pair[1]) return null;
    return Object.freeze({ en: pair[0], ta: pair[1], source, sharedKey: sharedKey || null });
  }

  function forQuestion(grade, id) {
    if (!id || !Object.prototype.hasOwnProperty.call(questionHints, id)) return null;
    const sharedKey = Object.prototype.hasOwnProperty.call(sharedMethodKeys, id) ? sharedMethodKeys[id] : null;
    return normalizePair(questionHints[id], sharedKey ? 'shared_method_verified' : 'question_registry', sharedKey);
  }

  function resolveForQuestion(grade, item, preservedGeoHint) {
    if (!item || !item.id) return null;
    // 1. Authored question-specific hint on item (unless hydrated from our own registry)
    if (item.hint && item.hint.en && item.hint.ta) {
      return {
        en: item.hint.en,
        ta: item.hint.ta,
        source: item.hint._hintSource || 'question_authored',
        sharedKey: item.hint._sharedKey || null,
      };
    }
    // 2. Preserved Grade 9 Chapter 4 Geometry hint
    if (preservedGeoHint && preservedGeoHint.en && preservedGeoHint.ta) {
      return { en: preservedGeoHint.en, ta: preservedGeoHint.ta, source: 'g9_geometry_preserved', sharedKey: null };
    }
    // 3. Verified question-level / explicitly mapped shared-method hint
    const resolved = forQuestion(grade, item.id);
    if (resolved) return resolved;
    // 4. Never fall back to unrestricted generic exercise-level hints
    return null;
  }

  // Unrestricted exercise-level fallback is intentionally disabled in Hint Intelligence V1.0.
  function forExercise() {
    return null;
  }

  window.TriggleExerciseHints = Object.freeze({
    version: '1.0.0',
    forQuestion,
    resolveForQuestion,
    forExercise,
    count: Object.keys(questionHints).length,
    sharedMethodCount: Object.keys(sharedMethodKeys).length,
  });
})();
