'use strict';

// Compose the Grade 9 presentation from the source-reviewed student records.
// This does not transcribe or replace questions, answers, steps, or figures.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadRuntime, hashRecord } = require('./curriculum_bulk.cjs');
const prepare = require('../assets/student-records.js');
const katex = require('../assets/vendor/katex/katex.min.js');
const {authoredTamilWorking} = require('./g9_socrates_notation.cjs');
const root = path.resolve(__dirname,'../..');
const site = path.join(root,'site');
const docs = 'docs/curriculum/grade-9/socrates/';
const fidelity = 'site/data/textbook-fidelity/';
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const json = file => JSON.parse(read(file));
const bi = (en,ta) => ({en,ta});

const choiceExercises = new Set(['1.7','2.9','3.15','4.7','5.6','6.5','7.4','8.4','9.3']);
const exclusions = {
  'g9-ch1-ex1.6-q8': 'Inclusion–exclusion gives 550 owners of A or B in a survey of 500.',
  'g9-ch1-ex1.7-q12': 'Both printings leave the overlap underdetermined. The existing diagnostic gives the possible overlap of 5–20.',
  'g9-ch4-ex4.2-q5': 'The printed theorem omits the distinct-intersection condition. The existing diagnostic gives the rhombus counterexample.',
  'g9-ch4-ex4.3-q5': 'The printed problem omits the side-of-centre condition. The worked record preserves both 2 cm and 14 cm.',
  'g9-ch4-ex4.6-q7': 'Both books print △ABC = 40°. The existing working explains its angle interpretation.',
};
const required = new Set([
  'c9-1-example-1-11','c9-1-example-1-16','c9-1-example-1-18','c9-1-example-1-22',
  'c9-1-example-1-23','c9-1-example-1-25','g9-ch1-ex1.3-q7','g9-ch1-ex1.5-q4',
  'g9-ch1-ex1.5-q9','g9-ch1-ex1.5-q11','g9-ch1-ex1.6-q7',
  'g9-ch4-ex4.6-q1','g9-ch4-ex4.6-q2','c9-5-example-5-3',
]);
const given = new Set([
  'c9-1-example-1-17','c9-1-example-1-27','g9-ch1-ex1.3-q1','g9-ch1-ex1.3-q6',
  'g9-ch1-ex1.5-q1','g9-ch1-ex1.6-q11','g9-ch1-ex1.7-q9','g9-ch1-ex1.7-q19',
  'g9-ch2-ex1-q1',
]);
const essential = new Set([
  'c9-4-example-4-1','c9-6-example-6-1','g9-ch4-ex4.1-q4',
  'g9-ch4-ex4.3-q1','g9-ch4-ex4.3-q2','g9-ch4-ex4.3-q3','g9-ch4-ex4.3-q4',
  'g9-ch9-ex9.1-q9','g9-ch9-ex9.1-q10',
]);
const beneficial = new Set([
  ...[6,8,10,12,14,15,28,29,30,31,32,33,34,35].map(n=>'c9-1-example-1-'+n),
  'g9-ch1-ex1.6-q9','g9-ch1-ex1.6-q12','c9-7-example-7-4',
]);
const examplesChecked = {
  'c9-2-example-2-3': bi('Check both fractions with the same denominator: 27 × 37 = 999 and 59 = 2 × 27 + 5. The repeating part of the second number comes from 5 × 37 = 185.',
    'இரு பின்னங்களையும் ஒரே பகுதியுடன் சரிபாருங்கள். 27 × 37 = 999, 59 = 2 × 27 + 5. இரண்டாவது எண்ணின் சுழல் பகுதி 5 × 37 = 185 என்பதிலிருந்து கிடைக்கிறது.'),
  'c9-3-example-3-1': bi('Check the leading term: 6ab⁸ has total exponent 1 + 8 = 9. The next largest total is 2 + 3 + 2 = 7, so no other term can raise or cancel the degree of 9.',
    'மிக உயர்ந்த படியுள்ள உறுப்பைச் சரிபாருங்கள். 6ab⁸-இன் அடுக்குகளின் கூடுதல் 1 + 8 = 9. அடுத்த பெரிய கூடுதல் 2 + 3 + 2 = 7. எனவே 9 என்ற படி மாறாது.'),
  'c9-3-example-3-47': null,
  'c9-4-example-4-1': bi('The two bisected angles still add to half of 180°, which is 90°. The three angles in triangle APB therefore add to 90° + 90° = 180°.',
    'இருசமவெட்டிகளால் கிடைத்த இரு கோணங்களின் கூடுதல் 180°-இன் பாதியான 90°. எனவே APB முக்கோணத்தின் மூன்று கோணங்களின் கூடுதல் 90° + 90° = 180°.'),
  'c9-5-example-5-3': bi('Check the four plotted points in order. The horizontal sides span 4 units, the vertical sides span 3 units, and horizontal and vertical sides meet at right angles.',
    'குறித்த நான்கு புள்ளிகளையும் வரிசையில் சரிபாருங்கள். கிடைமட்டப் பக்கங்களின் நீளம் 4 அலகுகள்; செங்குத்துப் பக்கங்களின் நீளம் 3 அலகுகள். அவை செங்கோணத்தில் சந்திக்கின்றன.'),
  'c9-6-example-6-1': null,
  'c9-7-example-7-4': null,
  'c9-8-example-8-5': bi('The original total is 6 × 45 = 270. Adding 4 to six values raises the total by 24. The new mean is 294 ÷ 6 = 49.',
    'முதலில் மதிப்புகளின் கூடுதல் 6 × 45 = 270. ஆறு மதிப்புகளுடன் தலா 4-ஐக் கூட்டும்போது கூடுதல் 24 அதிகரிக்கும். புதிய சராசரி 294 ÷ 6 = 49.'),
  'c9-9-example-9-2': null,
};

const setChecks = {
  wellDefined: bi('Test membership for the same example twice. If the description permits two different decisions about that example, the collection is not well-defined.',
    'ஒரே பொருளின் உறுப்புநிலையை இருமுறை சோதியுங்கள். அதே பொருளைப் பற்றி இரு வேறுபட்ட முடிவுகளை விளக்கம் அனுமதித்தால், அந்தத் தொகுப்பு நன்கு வரையறுக்கப்படவில்லை.'),
  roster: bi('Read the original word again. Each distinct letter must appear in the braces once, including any letter that occurs only once in the word.',
    'கொடுக்கப்பட்ட சொல்லை மீண்டும் வாசியுங்கள். அதில் உள்ள ஒவ்வொரு வேறுபட்ட எழுத்தும் கண அடைப்புக்குள் ஒருமுறை இடம்பெற வேண்டும்.'),
  membership: bi('Read the exact set named beside the blank. Look for the element inside that set’s braces before choosing ∈ or ∉.',
    'கோடிட்ட இடத்துக்கு அருகில் குறிப்பிடப்பட்ட கணத்தைப் பாருங்கள். ∈ அல்லது ∉ என்பதைத் தேர்ந்தெடுக்கும் முன், அந்தக் கணத்தின் அடைப்புக்குள் உறுப்பு உள்ளதா எனப் பாருங்கள்.'),
  size: bi('Count each element in the named set once. Use the preceding list to check the total.',
    'குறிப்பிட்ட கணத்தில் உள்ள ஒவ்வோர் உறுப்பையும் ஒருமுறை எண்ணுங்கள். முந்தைய பட்டியலைக் கொண்டு மொத்தத்தைச் சரிபாருங்கள்.'),
  rule: bi('Use the rule to generate or test the members. Check each stated bound, including whether an endpoint is allowed.',
    'விதியைக் கொண்டு உறுப்புகளை உருவாக்குங்கள் அல்லது சோதியுங்கள். எல்லை மதிப்புகள் சேருமா என்பதையும் சரிபாருங்கள்.'),
  describe: bi('Read the description as a membership test and compare it with the original list or condition. Every original member must pass and the description must not add others.',
    'விளக்கத்தை உறுப்புநிலைச் சோதனையாகப் படித்து, முதலில் கொடுத்த பட்டியல் அல்லது நிபந்தனையுடன் ஒப்பிடுங்கள். முதலில் உள்ள உறுப்புகள் அனைத்தும் பொருந்த வேண்டும்; புதிய உறுப்புகள் சேரக் கூடாது.'),
  setOps: bi('Pick an element from the result and trace it through the original sets. Use the operation signs to check why it belongs, then check that no qualifying element was left out.',
    'விடைக் கணத்தில் ஓர் உறுப்பை எடுத்துக் கொடுக்கப்பட்ட கணங்களில் தேடுங்கள். செயற்குறிகளைப் பயன்படுத்தி அது ஏன் சேர்கிறது எனவும், சேர வேண்டிய உறுப்பு எதுவும் விடுபடவில்லையா எனவும் சரிபாருங்கள்.'),
  identity: bi('Compare the two sides after evaluating the bracketed expressions. For rosters compare their members; for Venn diagrams compare the same regions in both drawings.',
    'அடைப்புக்குறிக்குள் உள்ள கணச் செயல்களைச் செய்தபின் இருபுறங்களையும் ஒப்பிடுங்கள். பட்டியல்களில் உறுப்புகளையும் வென் படங்களில் அதே பகுதிகளையும் ஒப்பிடுங்கள்.'),
  cardinality: bi('Check that overlaps are counted only once in the union. If there is a universal total, also account for the part outside every set.',
    'ஒன்றிப்பில் பொதுப் பகுதிகள் ஒருமுறை மட்டுமே எண்ணப்பட்டுள்ளதா எனப் பாருங்கள். அனைத்துக் கணத்தின் மொத்தம் கொடுக்கப்பட்டால் எல்லாக் கணங்களுக்கும் வெளியே உள்ள பகுதியையும் சேர்த்துச் சரிபாருங்கள்.'),
};
function chapterOneCheck(exercise, question, part) {
  if (exercise === '1.1') {
    if (question === 1) return setChecks.wellDefined;
    if (question === 2) return setChecks.roster;
    if (question === 3) return part?.startsWith('a') ? setChecks.membership : setChecks.size;
    if (question === 4 || question === 5) return setChecks.rule;
    return setChecks.describe;
  }
  if (exercise === '1.3') return setChecks.setOps;
  if (exercise === '1.4' || exercise === '1.5') return setChecks.identity;
  if (exercise === '1.6') return setChecks.cardinality;
}

const geometryAnswers = {
  'g9-ch4-ex4.1-q2': bi('The angles total 180° and divide by 30° to give the original ratio 1 : 2 : 3.',
    'கோணங்களின் கூடுதல் 180°. ஒவ்வொரு கோணத்தையும் 30°-ஆல் வகுக்கும்போது கொடுத்த விகிதம் 1 : 2 : 3 கிடைக்கிறது.'),
  'g9-ch4-ex4.1-q4': bi('Check the vertex order: the 50°, 60° and 70° angles are at A, B and C, and at F, D and E. AB and FD join the first two of these angles in each triangle.',
    'முனைகளின் வரிசையைச் சரிபாருங்கள். 50°, 60°, 70° கோணங்கள் முறையே A, B, C மற்றும் F, D, E-இல் உள்ளன. ஒவ்வொரு முக்கோணத்திலும் முதல் இரு கோணங்களை இணைக்கும் பக்கங்கள் AB மற்றும் FD.'),
  'g9-ch4-ex4.3-q1': bi('With a half-chord of 10 cm, 10² + 24² = 676 = 26². The radius matches half the given diameter.',
    'அரை நாண் 10 செ.மீ. எனில் 10² + 24² = 676 = 26². இந்த ஆரம் கொடுக்கப்பட்ட விட்டத்தின் பாதி.'),
  'g9-ch4-ex4.3-q2': bi('Check the radius using 17² − 8² = 225 = 15². Doubling the half-chord gives 30 cm.',
    '17² − 8² = 225 = 15² என்பதன் மூலம் ஆரத்தைச் சரிபாருங்கள். அரை நாணை இரட்டிப்பாக்கினால் 30 செ.மீ. கிடைக்கிறது.'),
  'g9-ch4-ex4.3-q3': bi('Both radii have square 32, so the chord’s square is 32 + 32 = 64. The equal base angles add to 90°.',
    'இரு ஆரங்களின் வர்க்கமும் 32. எனவே நாணின் வர்க்கம் 32 + 32 = 64. சமமான இரு அடிக்கோணங்களின் கூடுதல் 90°.'),
  'g9-ch4-ex4.3-q4': bi('A chord of length 18 cm has half-length 9 cm. The radius is consistent because 9² + 12² = 225 = 15².',
    '18 செ.மீ. நீளமுள்ள நாணின் பாதி 9 செ.மீ. 9² + 12² = 225 = 15² என்பதால் கொடுத்த ஆரம் பொருந்துகிறது.'),
  'g9-ch4-ex4.6-q1': bi('Measure AB, BC and the angle at B in your construction. Then open the compass to SA and check that the same opening also reaches B and C.',
    'வரைந்த படத்தில் AB, BC மற்றும் B-இல் உள்ள கோணத்தை அளவிடுங்கள். பிறகு கவராயத்தை SA அளவுக்குத் திறக்கவும். அதே திறப்பில் B, C ஆகிய புள்ளிகளும் அமைகின்றனவா என்று பாருங்கள்.'),
  'g9-ch4-ex4.6-q2': bi('The hypotenuse is 7.5 cm because 4.5² + 6² = 7.5². Its midpoint is 3.75 cm from P and R, and also from the right-angle vertex Q.',
    '4.5² + 6² = 7.5² என்பதால் கர்ணத்தின் நீளம் 7.5 செ.மீ. அதன் நடுப்புள்ளி P, R மற்றும் செங்கோண முனை Q ஆகியவற்றிலிருந்து 3.75 செ.மீ. தொலைவில் உள்ளது.'),
};
const coordinateAnswers = {
  'g9-ch5-ex5.2-q3': bi('Check the equal side pairs in the two cases. Their squared lengths are 25 in (i) and 212 in (ii). The third sides have different squared lengths, 50 and 64.',
    'இரு பகுதிகளிலும் சமப் பக்கங்களைச் சரிபாருங்கள். அவற்றின் நீளங்களின் வர்க்கங்கள் (i)-இல் 25, (ii)-இல் 212. மூன்றாவது பக்கத்தின் நீளத்தின் வர்க்கம் முறையே 50 மற்றும் 64.'),
  'g9-ch5-ex5.2-q4': bi('Before taking square roots, compare the three squared lengths. They are all 32 in (i) and all 4 in (ii). All three sides are therefore equal in each case.',
    'வர்க்கமூலம் எடுக்கும் முன் மூன்று பக்க நீளங்களின் வர்க்கங்களை ஒப்பிடுங்கள். (i)-இல் மூன்றும் 32; (ii)-இல் மூன்றும் 4. ஆகவே ஒவ்வொரு பகுதியிலும் மூன்று பக்கங்களும் சமம்.'),
};

const checks = {
  setSize: bi('Recount distinct members. If you counted subsets, include the empty set and check whether the full set is allowed.',
    'வேறுபட்ட உறுப்புகளை மீண்டும் எண்ணுங்கள். உட்கணங்களை எண்ணினால் வெற்றுக் கணத்தைச் சேர்க்கவும். முழுக் கணத்தைச் சேர்க்கலாமா எனவும் பாருங்கள்.'),
  interval: bi('Compare each candidate with both endpoints. If the values are fractions, put the three numbers over a common positive denominator.',
    'ஒவ்வொரு விடையையும் இரு எல்லை மதிப்புகளுடனும் ஒப்பிடுங்கள். பின்னங்கள் எனில் மூன்று எண்களையும் ஒரே நேர்மப் பகுதிக்கு மாற்றுங்கள்.'),
  decimal: bi('For a fraction in lowest terms, check the denominator. A terminating decimal has no prime factors other than 2 and 5 in its denominator.',
    'பின்னத்தைச் சுருக்கிய பின் அதன் பகுதியைப் பாருங்கள். முடிவுறும் தசமத்திற்குரிய பின்னத்தின் பகுதியில் 2, 5 தவிர வேறு பகா காரணிகள் இருக்காது.'),
  line: bi('Check the scale on the last interval. Equal tick spacing must give equal increments, and the position must lie within its previous, wider interval.',
    'கடைசி இடைவெளியின் அளவுத்திட்டத்தைச் சரிபாருங்கள். சம இடைவெளிக் குறிகள் சம மதிப்பு உயர்வைக் குறிக்க வேண்டும்; குறித்த புள்ளி முந்தைய பெரிய இடைவெளிக்குள் அமைய வேண்டும்.'),
  power: bi('Check which expression the exponent applies to. Use the original base to test the final exponent or raise the proposed root to the original power.',
    'அடுக்கு எந்தக் கோவைக்குப் பொருந்துகிறது என்பதைப் பாருங்கள். முதலில் கொடுத்த அடிமானத்தைக் கொண்டு இறுதி அடுக்கைச் சரிபாருங்கள் அல்லது கிடைத்த மூலத்தை அதற்குரிய அடுக்கிற்கு உயர்த்துங்கள்.'),
  surd: bi('Factor the number under each root to check its square factors. When adding or subtracting, combine terms only after their root parts match.',
    'ஒவ்வொரு மூலக்குறிக்குள்ளும் உள்ள எண்ணின் வர்க்கக் காரணிகளைச் சரிபாருங்கள். கூட்டும்போதும் கழிக்கும்போதும் மூலப் பகுதிகள் ஒன்றாக இருந்தால் மட்டுமே உறுப்புகளை இணைக்கவும்.'),
  rationalise: bi('Confirm that the new denominator is rational. Multiplying the new result by the original denominator should recover the original numerator.',
    'புதிய பகுதி விகிதமுறு எண்ணாக உள்ளதா எனப் பாருங்கள். புதிய விடையை முதலில் கொடுத்த பகுதியால் பெருக்கினால் முதலில் கொடுத்த தொகுதி கிடைக்க வேண்டும்.'),
  scientific: bi('Move the decimal point back using the power of 10. In scientific notation, the magnitude of the leading number is at least 1 and less than 10.',
    '10-இன் அடுக்கைப் பயன்படுத்தித் தசமப் புள்ளியை மீண்டும் நகர்த்துங்கள். அறிவியல் குறியீட்டில் முன்னெண்ணின் தனிமதிப்பு குறைந்தது 1, ஆனால் 10-ஐ விடக் குறைவாக இருக்கும்.'),
  roots: bi('A root makes the polynomial zero. Substitute the proposed value, or check that the graph crosses or touches the horizontal axis at it.',
    'ஒரு மூலம் பல்லுறுப்புக்கோவையைப் பூச்சியமாக்கும். கிடைத்த மதிப்பைப் பிரதியிடுங்கள் அல்லது அந்த மதிப்பில் வரைபடம் கிடைமட்ட அச்சைத் தொடுகிறதா, வெட்டுகிறதா எனப் பாருங்கள்.'),
  factors: bi('Multiply the factors and collect like terms. Check signs as well as the leading and constant coefficients against the original expression.',
    'காரணிகளைப் பெருக்கி ஒத்த உறுப்புகளைச் சேருங்கள். குறிகள், முதன்மைக் கெழு மற்றும் மாறிலி உறுப்பு முதலில் கொடுத்த கோவையுடன் பொருந்துகின்றனவா எனப் பாருங்கள்.'),
  division: bi('Multiply the divisor by the quotient and add the remainder. The result should be the dividend, and a nonzero remainder must have smaller degree than the divisor.',
    'வகுத்தியையும் ஈவையும் பெருக்கி மீதியைக் கூட்டுங்கள். வகுபடும் கோவை கிடைக்க வேண்டும். மீதி பூச்சியம் அல்ல எனில் அதன் படி வகுத்தியின் படியை விடக் குறைவாக இருக்க வேண்டும்.'),
  gcd: bi('Divide each expression by the proposed common divisor. The resulting quotients must have no further common factor of positive degree other than a constant multiplier.',
    'ஒவ்வொரு கோவையையும் கிடைத்த பொது வகுத்தியால் வகுக்கவும். கிடைக்கும் ஈவுகளில் மாறிலியைத் தவிர நேர்மப் படியுள்ள பொது காரணி எதுவும் இருக்கக் கூடாது.'),
  system: bi('Substitute the pair into both original equations. For a word problem, also check it against the given conditions and units.',
    'கிடைத்த இணையை முதலில் கொடுத்த இரு சமன்பாடுகளிலும் பிரதியிடுங்கள். சொற்கணக்கில் கொடுத்த நிபந்தனைகளுக்கும் அலகுகளுக்கும் விடை பொருந்துகிறதா எனவும் பாருங்கள்.'),
  lineGraph: bi('Substitute a plotted point into its equation. For two lines, a point of intersection must satisfy both equations, and coincident lines share every point.',
    'குறித்த ஒரு புள்ளியை அதன் சமன்பாட்டில் பிரதியிடுங்கள். இரு கோடுகளின் சந்திப்புப் புள்ளி இரு சமன்பாடுகளையும் நிறைவு செய்யும். ஒன்றின்மேல் ஒன்று அமையும் கோடுகளின் எல்லாப் புள்ளிகளும் பொதுவானவை.'),
  triangles: bi('Match angle and side labels in the same vertex order. A triangle’s interior angles sum to 180°, and a congruence rule needs the stated corresponding parts.',
    'கோணங்களையும் பக்கங்களையும் ஒரே முனை வரிசையில் பொருத்துங்கள். முக்கோணத்தின் உட்கோணக் கூடுதல் 180°. சர்வசம விதிக்குத் தேவையான ஒத்த பகுதிகள் பொருந்த வேண்டும்.'),
  chord: bi('Check which arc or chord the marked angle uses. A perpendicular from the centre bisects the chord, and angles in the same segment subtend the same chord.',
    'குறிக்கப்பட்ட கோணத்திற்குரிய வில் அல்லது நாணைப் பாருங்கள். மையத்திலிருந்து வரையப்படும் செங்குத்துக்கோடு நாணை இருசமமாக்கும்; ஒரே வட்டத்துண்டின் கோணங்கள் ஒரே நாணால் தாங்கப்படுகின்றன.'),
  centroid: bi('Check each midpoint and its opposite vertex. The centroid must lie on the medians, two-thirds of the way from a vertex to the opposite midpoint.',
    'ஒவ்வொரு நடுப்புள்ளியையும் எதிர் முனையையும் சரிபாருங்கள். நடுக்கோடுகளில், முனையிலிருந்து எதிர் நடுப்புள்ளிக்குச் செல்லும் தொலைவின் மூன்றில் இரு பங்கில் நடுக்கோட்டு மையம் அமையும்.'),
  orthocentre: bi('Check the construction at the sides or their extensions. Each altitude passes through its vertex and meets the opposite side at 90°.',
    'பக்கங்கள் அல்லது அவற்றின் நீட்டிப்புகளில் வரைதலைச் சரிபாருங்கள். ஒவ்வொரு குத்துக்கோடும் தன் முனை வழியாகச் சென்று எதிர்ப்பக்கத்தை 90° கோணத்தில் சந்திக்கும்.'),
  circumcentre: bi('Use one compass opening from the marked centre to check all three vertices. Each must lie on the same circle.',
    'குறித்த மையத்திலிருந்து ஒரே கவராயத் திறப்பில் மூன்று முனைகளையும் சரிபாருங்கள். மூன்று முனைகளும் ஒரே வட்டத்தில் அமைய வேண்டும்.'),
  incentre: bi('Measure from the centre to each side along a perpendicular. The three distances must match the radius of the incircle.',
    'மையத்திலிருந்து ஒவ்வொரு பக்கத்துக்கும் செங்குத்துத் தொலைவை அளவிடுங்கள். மூன்று தொலைவுகளும் உள்வட்ட ஆரத்துக்குச் சமமாக இருக்க வேண்டும்.'),
  coordinates: bi('Read the x-coordinate horizontally and the y-coordinate vertically. Check each sign against the axes, including any coordinate that is zero.',
    'x-ஆயத்தொலைவை கிடைமட்டமாகவும் y-ஆயத்தொலைவை செங்குத்தாகவும் படியுங்கள். பூச்சிய ஆயத்தொலைவு உட்பட ஒவ்வொரு குறியையும் அச்சுகளுடன் ஒப்பிட்டுப் பாருங்கள்.'),
  distance: bi('Recompute the squared distance by adding the squares of the coordinate differences. Reversing the endpoints must leave the distance unchanged.',
    'ஆயத்தொலைவு வேறுபாடுகளின் வர்க்கங்களைக் கூட்டித் தொலைவின் வர்க்கத்தை மீண்டும் கணக்கிடுங்கள். முனைகளின் வரிசையை மாற்றினாலும் தொலைவு மாறாது.'),
  midpoint: bi('For a midpoint, the coordinate differences towards the two endpoints must cancel. For a circumcentre, compare its distances to all three vertices.',
    'ஒரு நடுப்புள்ளிக்கு இரு முனைகளை நோக்கிய ஆயத்தொலைவு வேறுபாடுகள் ஒன்றையொன்று நீக்கும். சுற்றுவட்ட மையமெனில் மூன்று முனைகளுக்கும் உள்ள தொலைவுகளை ஒப்பிடுங்கள்.'),
  section: bi('Check the ratio with the two resulting segments. If the division is internal, the point lies between the endpoints. If it is external, it lies on the extension.',
    'கிடைத்த இரு கோட்டுத்துண்டுகளைக் கொண்டு விகிதத்தைச் சரிபாருங்கள். அகப்பிரிவில் புள்ளி இரு முனைகளுக்கு இடையில் அமையும். புறப்பிரிவில் அது நீட்டிப்பில் அமையும்.'),
  trig: bi('Label the sides with respect to the angle in the question. Check the order in the ratio and confirm that each reciprocal pair has product 1 where defined.',
    'வினாவில் உள்ள கோணத்தைப் பொறுத்து பக்கங்களைக் குறியிடுங்கள். விகிதத்தின் வரிசையைச் சரிபாருங்கள். வரையறுக்கப்பட்ட தலைகீழ் விகிதங்களின் பெருக்கற்பலன் 1 ஆகும்.'),
  table: bi('Check that you used the correct degree and minute headings in the table, and keep its precision when combining values.',
    'அட்டவணையில் சரியான பாகை மற்றும் நிமிடத் தலைப்புகளைப் பயன்படுத்தினீர்களா எனப் பாருங்கள். மதிப்புகளைக் கணக்கிடும்போது அட்டவணையின் துல்லியத்தைக் காக்கவும்.'),
  heron: bi('Check that s is half the perimeter and that every difference s − side is positive. The area is expressed in square units.',
    's என்பது சுற்றளவின் பாதி என்பதையும், s-இலிருந்து ஒவ்வொரு பக்கத்தைக் கழித்த மதிப்பும் நேர்மம் என்பதையும் சரிபாருங்கள். பரப்பளவின் அலகு சதுர அலகு.'),
  surface: bi('Count the exposed faces, checking whether the top and bottom are included. Use the same length unit for every dimension before finding the square units.',
    'வெளிப்புற முகங்களை எண்ணுங்கள். மேல், கீழ் முகங்களைச் சேர்க்க வேண்டுமா எனப் பாருங்கள். சதுர அலகில் விடை காணும் முன் எல்லா நீளங்களையும் ஒரே அலகிற்கு மாற்றுங்கள்.'),
  volume: bi('Use a common length unit before multiplying dimensions. Compare solid volumes in cubic units, using the same unit on both sides of any ratio.',
    'பரிமாணங்களைப் பெருக்கும் முன் ஒரே நீள அலகிற்கு மாற்றுங்கள். கன அளவுகளை ஒரே கன அலகில் ஒப்பிடுங்கள்; விகிதத்தின் இருபுறமும் ஒரே அலகு இருக்க வேண்டும்.'),
  mean: bi('Check the total frequency and the sum of the frequency products. The mean must lie between the smallest and largest values used.',
    'மொத்த நிகழ்வெண்ணையும் நிகழ்வெண் பெருக்கல்களின் கூடுதலையும் சரிபாருங்கள். பயன்படுத்திய மிகச் சிறிய மற்றும் மிகப் பெரிய மதிப்புகளுக்கு இடையில் சராசரி அமைய வேண்டும்.'),
  median: bi('Check the middle position after sorting or locating it by cumulative frequency. For an even list use both middle observations.',
    'வரிசைப்படுத்திய பின் அல்லது திரள் நிகழ்வெண்ணைப் பயன்படுத்தி நடு இடத்தைச் சரிபாருங்கள். இரட்டை எண்ணிக்கையுள்ள பட்டியலில் இரு நடு மதிப்புகளையும் பயன்படுத்துங்கள்.'),
  mode: bi('Check which value or class has the highest frequency. For grouped data use the frequencies on either side of the modal class in the formula.',
    'அதிக நிகழ்வெண் கொண்ட மதிப்பு அல்லது வகுப்பைச் சரிபாருங்கள். தொகுக்கப்பட்ட தரவுகளில் முகட்டு வகுப்பின் இருபுற நிகழ்வெண்களைச் சூத்திரத்தில் பயன்படுத்துங்கள்.'),
  probability: bi('Count only the outcomes in the event, and compare that count with all eligible outcomes or trials. The probability must lie from 0 to 1 inclusive.',
    'நிகழ்ச்சிக்குரிய விளைவுகளை மட்டும் எண்ணி, அனைத்து பொருத்தமான விளைவுகள் அல்லது சோதனைகளுடன் ஒப்பிடுங்கள். நிகழ்தகவு 0 முதல் 1 வரை, இரு எல்லைகள் உட்பட, அமைய வேண்டும்.'),
};

const exerciseChecks = {
  '1.2':'setSize','2.2':'decimal','2.4':'line','2.5':'power','2.6':'surd','2.7':'rationalise','2.8':'scientific',
  '3.2':'roots','3.3':'roots','3.5':'factors','3.6':'factors','3.7':'division','3.8':'factors','3.9':'gcd',
  '3.11':'system','3.12':'system','3.13':'system','3.14':'system',
  '4.1':'triangles','4.3':'chord','4.4':'chord',
  '5.1':'coordinates','5.2':'distance','5.3':'midpoint','5.4':'section','5.5':'centroid',
  '6.1':'trig','6.4':'table','7.1':'heron','7.2':'surface','7.3':'volume',
  '8.2':'median','8.3':'mode','9.1':'probability','9.2':'probability',
};
function exerciseCheck(item,task) {
  if (!task) return;
  const {exercise,questionNumber} = task;
  if (item.geometryConstruction) {
    return checks[{G:'centroid',H:'orthocentre',S:'circumcentre',I:'incentre'}[item.geometryConstruction.centre]];
  }
  if (exercise==='2.1'&&questionNumber===5) return checks.interval;
  if (exercise==='2.3') return checks[questionNumber===1?'line':'interval'];
  if (exercise==='3.10') return checks[questionNumber<3?'lineGraph':'system'];
  if (exercise==='8.1'&&item.dataTable) return checks.mean;
  return checks[exerciseChecks[exercise]];
}

function visualFor(item, source) {
  const {id, exercise, q, diagram, figureSrc, geometryConstruction} = item;
  const figure = Boolean(figureSrc || diagram?.kind || source?.hasFigure || geometryConstruction);
  const draw = /\b(?:draw|construct|solve graphically|graphical method|method of graph)\b|\bplot\s+(?:the|each|these)\b|\b(?:represent|mark)\b.*\bnumber line\b|\busing Venn diagrams\b/i.test(q.en);
  if (geometryConstruction) return {classification:'V4',exam:2,detailed:'plan'};
  if (required.has(id)) return {classification:'V4',exam:id.startsWith('g9-ch4-ex4.6-')?2:1,detailed:'plan'};
  if (essential.has(id)) return {classification:'V3',exam:1,detailed:'plan'};
  if (beneficial.has(id)) return {classification:'V2',exam:null,detailed:'plan'};
  if (given.has(id)) return {classification:'V1',exam:null,detailed:null,given:true};
  if (draw && figure) return {classification:'V4',exam:1,detailed:'plan'};
  if (draw) return {classification:'V4',exam:null,detailed:null,missing:true};
  if (item.figureInSolution || item.graphSolution || exercise==='6.1'&&figure&&diagram?.kind!=='symbolic-x')
    return {classification:'V3',exam:1,detailed:'plan'};
  if (item.kind==='textbook-example'&&figure&&
      (diagram?.kind==='geometry'||/\b(?:given (?:figure|diagram)|in the figure|measures in the figure)\b/i.test(q.en)))
    return {classification:'V3',exam:1,detailed:'plan'};
  if (figureSrc || source?.hasFigure && item.kind!=='textbook-example')
    return {classification:'V1',exam:null,detailed:null,given:true};
  if (item.kind==='textbook-example'&&figure)
    return {classification:'V2',exam:null,detailed:'plan'};
  return {classification:'V0',exam:null,detailed:null};
}

// Each position in weights refers to an authored working step. A zero joins
// that step to the next milestone. For multipart cards groups gives the
// number of separate parts concluded at each step, in textbook order.
const weights = require('./g9-practice-weights.json');
// Five of the worked solutions compress several milestones into two rows.
// Keep the authored equations intact and explain how to divide the credit.
const criteria = {
  'c9-3-example-3-47': [
    bi('Perimeter equation (1), length relation (1)', 'சுற்றளவுச் சமன்பாடு (1), நீளத்திற்கான தொடர்பு (1)'),
    bi('Plot each line (1 + 1), read both dimensions at the intersection (1)', 'இரு நேர்கோடுகளை வரைதல் (1 + 1), வெட்டுப்புள்ளியில் இரு அளவுகளையும் காணுதல் (1)')],
  'g9-ch3-ex3.12-q3': [
    bi('One equation for each time period (1 + 1)', 'இரு காலங்களுக்கும் தலா ஒரு சமன்பாடு (1 + 1)'),
    bi('Eliminate x (1), find each present age (1 + 1)', 'x ஐ நீக்குதல் (1), இருவரின் தற்போதைய வயதுகளைக் காணுதல் (1 + 1)')],
  'c9-4-example-4-13': [
    bi('Base and included angle (1), complete the triangle (1)', 'அடிப்பக்கமும் இடைப்பட்ட கோணமும் (1), முக்கோணத்தை நிறைவு செய்தல் (1)'),
    bi('Two altitudes (1 + 1), locate H (1)', 'இரு குத்துக்கோடுகள் (1 + 1), H ஐக் குறித்தல் (1)')],
  'c9-4-example-4-14': [
    bi('Base (1), construct the triangle using both angles (1)', 'அடிப்பக்கம் (1), இரு கோணங்களால் முக்கோணம் வரைதல் (1)'),
    bi('Perpendicular bisectors (1), centre S (1), circumcircle and radius (1)', 'செங்குத்து இருசமவெட்டிகள் (1), மையம் S (1), சுற்றுவட்டமும் ஆரமும் (1)')],
  'c9-4-example-4-15': [
    bi('Base and angle (1), locate C (1)', 'அடிப்பக்கமும் கோணமும் (1), C ஐக் குறித்தல் (1)'),
    bi('Angle bisectors and centre I (1), perpendicular ID (1), incircle and radius (1)', 'கோண இருசமவெட்டிகளும் மையம் I உம் (1), செங்குத்து ID (1), உள்வட்டமும் ஆரமும் (1)')],
};
function overlayFor(item, verify, visual, tasks) {
  const example = item.kind === 'textbook-example';
  const working = item.steps.map((_,i)=>i).filter(i=>!example||!item.steps[i].en.startsWith('Understand Deeply'));
  const deep = item.steps.map((_,i)=>i).filter(i=>!working.includes(i));
  const details = {};
  if (working.length > 1 || visual.detailed==='plan') details.plan = [working[0]];
  if (deep.length) {
    const [first,...later] = deep;
    const conceptOnly = ['c9-1-example-1-9','c9-1-example-1-21'].includes(item.id);
    if (verify || conceptOnly || item.chapter!==1 && !/\b(?:check|confirm|verify)\b/i.test(item.steps[first].en))
      details.understand = deep;
    else {
      details.verify = [first];
      if (later.length) details.understand = later;
    }
  }
  const mcq = choiceExercises.has(item.exercise);
  const allocation = mcq ? '0'.repeat(working.length-1)+'1' : weights[item.id];
  assert(allocation,item.id);
  const groups = allocation.groups || allocation;
  assert.equal(groups.length,working.length,item.id);
  const partIds = tasks.map(task=>task.id.split('/').pop());
  const roman = ['i','ii','iii','iv','v','vi','vii','viii','ix'];
  const stages = [];
  let pending=[], cursor=0;
  for (const [position,index] of working.entries()) {
    pending.push(index);
    const count = Number(groups[position]);
    if (!count) continue;
    const parts = [];
    if (allocation.parts) for(let j=0;j<count;j++,cursor++) {
      const id = partIds.length>1 ? partIds[cursor] :
        item.id==='c9-5-example-5-1' ? 'abcd'[cursor] : roman[cursor];
      parts.push({id,marks:Number(allocation.parts[cursor])});
    }
    const marks = parts.length ? parts.reduce((sum,p)=>sum+p.marks,0) : count;
    const title = mcq ? bi('Choice and reason','தேர்வும் காரணமும்') :
      parts.length ? bi('Subparts','உட்பிரிவுகள்') :
      item.geometryConstruction ? bi('Construction','வரைமுறை') :
      !/[1-9]/.test(groups.slice(position+1)) ? bi('Working and conclusion','கணக்கீடும் முடிவும்') :
      stages.length ? bi('Reasoning','காரணம்') : bi('Method','செய்முறை');
    stages.push({indexes:pending,marks,title:criteria[item.id]?.[stages.length] || title,...(parts.length?{parts}:{})});
    pending=[];
  }
  assert(stages.length,item.id);
  stages.at(-1).indexes.push(...pending);
  if(allocation.parts) assert.equal(cursor,allocation.parts.length,item.id);
  if(partIds.length>1) assert.equal(cursor,partIds.length,item.id);
  if(visual.exam>stages.length) visual.exam=stages.length;
  const rubric={origin:'suggested',scheme:'VER-9.1',total:stages.reduce((sum,s)=>sum+s.marks,0)};
  const workingNotation = authoredTamilWorking(item,katex);
  const derivations=decimalWorking(item.id);
  return {rubric,stages,details,...(derivations?{derivations}:{}),...(verify?{verify}:{}),...(workingNotation?{working:workingNotation}:{}),visual};
}

// Exercise 2.2, EN PDF 57 and TA PDF 61. Each quotient digit is
// determined by ten times the previous remainder, including leading zeros.
function decimalWorking(id) {
  const input={
    'g9-ch2-ex2-q1-i':[2,7], 'g9-ch2-ex2-q1-ii':[-58,11],
    'g9-ch2-ex2-q1-iii':[22,3], 'g9-ch2-ex2-q1-iv':[327,200],
    'g9-ch2-ex2-q2':[1,13]
  }[id];
  if(!input)return;
  const [n,d]=input;
  const steps=[];
  const formula=(latex,fallback)=>steps.push({latex,fallback,display:true});
  if(n<0)formula('-5\\dfrac3{11}=-\\dfrac{5\\cdot11+3}{11}=-\\dfrac{58}{11}','−5 3/11 = −(5 × 11 + 3)/11 = −58/11');
  let r=Math.abs(n)%d;
  const whole=Math.floor(Math.abs(n)/d);
  formula(Math.abs(n)+'='+d+'\\cdot '+whole+'+'+r,Math.abs(n)+' = '+d+' × '+whole+' + '+r);
  const seen=new Set();
  let digits='';
  while(r&&!seen.has(r)){
    seen.add(r);
    const value=10*r, digit=Math.floor(value/d);
    r=value%d;
    digits+=digit;
    formula(value+'='+d+'\\cdot '+digit+'+'+r,value+' = '+d+' × '+digit+' + '+r);
  }
  const prefix=(n<0?'-':'')+whole+'.';
  formula('\\dfrac{'+n+'}{'+d+'}='+prefix+(r?'\\overline{'+digits+'}':digits),
    n+'/'+d+' = '+prefix+digits+(r?digits+'…':''));
  return {0:{
    ...bi('Divide the magnitude first. Multiply each remainder by ten. The next quotient digit follows the multiplication sign. '+(r?'The first remainder returns, so the digits under the bar repeat.':'A zero remainder ends the decimal.')+(n<0?' Restore the negative sign.':''),
      'முதலில் தனிமதிப்பை வகுக்க. ஒவ்வொரு மீதியையும் பத்தால் பெருக்குக. பெருக்கல் குறிக்கு அடுத்த எண் ஈவின் அடுத்த இலக்கம். '+(r?'முதல் மீதி மீண்டும் வருவதால் கோடிட்ட இலக்கங்கள் சுழற்சியாகத் தொடரும்.':'மீதி பூச்சியம் என்பதால் தசம விரிவு முடிவுறும்.')+(n<0?' இறுதியில் குறைக் குறியை இடுக.':'')),
    math:steps
  }};
}

function build() {
  const context = vm.createContext({window:{},console});
  const {loaded} = loadRuntime();
  for (const f of loaded) vm.runInContext(fs.readFileSync(path.join(site,f),'utf8'),context,{filename:f});
  const scope = context.window;
  const students = prepare(scope)[9].items.map(q=>scope.TriggleG9Ch5Overrides?.get(q.id)||q);
  const sourceById = new Map(), candidate = new Map();
  const ledgerFile = 'docs/aegis/CURRICULUM_COMPLETION_LEDGER.json';
  const ledger = json(ledgerFile);
  const tasksById = new Map();
  for (const task of ledger.tasks.filter(task=>task.grade===9)) {
    for (const id of task.applicationCards) {
      const tasks = tasksById.get(id)||[];
      tasks.push(task);
      tasksById.set(id,tasks);
    }
  }
  function inherit(name, accept, check) {
    const file = fidelity+name+'.json';
    for (const row of json(file).items) {
      sourceById.set(row.id,{file,parts:row.parts||row.subparts||[row.part||'whole'],pages:row.sourcePages});
      if (accept(row)) candidate.set(row.id,check?.(row));
    }
  }
  inherit('g9-ch1-worked-examples-2025',()=>true);
  for (const batch of ['q1-q2','q3','q4','q5','q6'])
    inherit('g9-ch1-ex1-1-'+batch,()=>true,row=>chapterOneCheck('1.1',+row.questionNumber,row.section||row.part));
  for (const n of [3,4,5,6,7])
    inherit('g9-ch1-ex1-'+n,row=>!exclusions[row.id],row=>chapterOneCheck('1.'+n,row.question));
  inherit('g9-ch2-ex2-9-frontier',row=>Number.isInteger(row.independentlyCheckedCorrectOption));
  inherit('g9-ch5-ex5-2-frontier',row=>Object.hasOwn(coordinateAnswers,row.id),row=>coordinateAnswers[row.id]);
  const geometry = fidelity+'g9-ch4-bilingual-20261124.json';
  for (const [id,row] of Object.entries(json(geometry).records)) {
    sourceById.set(id,{file:geometry,pages:row.pages});
    if (geometryAnswers[id]) candidate.set(id,geometryAnswers[id]);
  }
  const geometryCompletion = fidelity+'g9-ch4-geometry-2025.json';
  for (const [id,row] of Object.entries(json(geometryCompletion).records)) {
    if (!sourceById.has(id)) sourceById.set(id,{file:geometryCompletion,pages:row.sourcePages});
    if (row.exercise==='4.6' && geometryAnswers[id]) candidate.set(id,geometryAnswers[id]);
  }
  const exampleInventory = 'docs/curriculum/grade-9/euclid-ix-v1-inventory.json';
  for (const {number,records} of json(exampleInventory).chapters) for (const [n,en,ta] of records) {
    const id = 'c9-'+number+'-example-'+number+'-'+n;
    if (!sourceById.has(id)) sourceById.set(id,{file:exampleInventory,pages:{en:{pdf:en,printed:en-6},ta:{pdf:ta,printed:ta-6}}});
    if (Object.hasOwn(examplesChecked,id)) candidate.set(id,examplesChecked[id]);
  }
  const rows = [], chapters = new Map();
  for (const item of students) {
    const tasks = tasksById.get(item.id)||[];
    const inherited = tasks.length>0 && tasks.every(task=>task.mathematicalVerification==='evidence-linked'&&
      task.languageSourceReview.en&&task.languageSourceReview.ta);
    const firstSource = tasks[0]?.sourcePages;
    const ledgerSource = firstSource && {
      file:ledgerFile,
      pages:Object.fromEntries(['en','ta'].map(lang=>[lang,firstSource[lang]?.pdfPages.map((pdf,i)=>({pdf,printed:firstSource[lang].printedPages[i]}))])),
    };
    const source = sourceById.get(item.id)||ledgerSource;
    const canonical = !item.duplicateOf && (item.kind==='textbook-example'||tasks.length>0);
    const bilingual = Boolean(item.q?.en&&item.q?.ta&&item.steps?.length&&item.steps.every(step=>step.en&&step.ta));
    const example = item.kind==='textbook-example';
    const diagnostic = exclusions[item.id] || tasks.find(task=>task.sourceException)?.sourceException.reasons.en;
    const reuse = candidate.has(item.id) || inherited || example&&source;
    const visual = bilingual&&canonical ? visualFor(item,{hasFigure:tasks.some(task=>task.diagram.registeredFigure)}) : null;
    const reason = diagnostic || (visual?.missing ? 'The instruction calls for a drawing. The current card has no verified result asset.' : null);
    const status = diagnostic ? 'source-diagnostic' : !canonical ? 'other-route'
      : !bilingual ? 'bilingual-working-incomplete' : visual?.missing ? 'figure-pending'
      : reuse ? 'candidate' : 'route-source-math-review-pending';
    const score = status==='candidate';
    if (status==='candidate') {
      const records = chapters.get(+item.chapter)||{};
      const check = candidate.get(item.id) || exerciseCheck(item,tasks[0]);
      records[item.id] = overlayFor(item,check,visual,tasks);
      if(choiceExercises.has(item.exercise)){
        // Ex 6.5 stores the value, not the option number. Map those values in printed order.
        const trig={'1':0,'2':1,'3':1,'4':2,'7':2,'8':0,'9':1,'10':1};
        const index=item.correctIndex ?? (item.exercise==='6.5' ? trig[item.id.split('-q').pop()] :
          Number(String(item.answer).match(/^\(([1-4])\)/)?.[1])-1);
        assert([0,1,2,3].includes(index),item.id);
        records[item.id].choice=index;
      }
      chapters.set(+item.chapter,records);
    }
    rows.push({
      id:item.id,chapter:+item.chapter,exercise:item.exercise||null,
      type:item.kind==='textbook-example'?'example':!canonical?item.kind:choiceExercises.has(item.exercise)?'mcq':'exercise',
      status,bilingual,
      ...(source?{source}:{}),
      ...(tasks.length?{tasks:tasks.map(task=>task.id),sourceEvidence:inherited?'inherited-aegis':null}:{}),
      ...(reason?{reason}:{}),
      ...(status==='candidate'?{recordSha256:hashRecord(item),visual:visual.classification,score}:{}),
      ...(status==='candidate'&&visual.classification!=='V0'?{figure:{
        ref:item.id,exam:visual.exam,detailed:visual.detailed,given:Boolean(visual.given),
        ...(item.figureSrc?{src:item.figureSrc,...(item.figureSrcTa?{srcTa:item.figureSrcTa}:{})}:{}),
      }}:{}),
    });
  }
  for (const id of candidate.keys()) assert(rows.some(row=>row.id===id),id);
  return {chapters,rows,sourceCoverage:ledger.grades.find(grade=>grade.grade===9)};
}

function main() {
  const {chapters,rows} = build();
  const write = process.argv.includes('--write');
  function artifact(file,data) {
    if (write) fs.writeFileSync(path.join(root,file),data);
    else assert.equal(read(file),data,'Regenerate '+file);
  }
  for (const [chapter,records] of chapters)
    artifact('site/data/textbook-exercises/g9-socrates-ch'+chapter+'.js',
      '// Generated from reviewed Grade 9 evidence by site/tools/build_g9_socrates.cjs.\n'
      +'window.TriggleG9SocratesChapter'+chapter+' = {\n'
      +Object.entries(records).map(([id,record])=>'  '+JSON.stringify(id)+': '+JSON.stringify(record)).join(',\n')+'\n};\n');
  artifact(docs+'route-inventory.jsonl',rows.map(row=>JSON.stringify(row)).join('\n')+'\n');
  console.log('Grade 9 routes:',rows.length,'mode candidates:',rows.filter(row=>row.status==='candidate').length);
}
if (require.main===module) main();
module.exports={build};
