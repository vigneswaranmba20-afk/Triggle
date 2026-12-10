/* Grade 10 SOCRATES · Geometry, Exercise 4.1 and Example 4.11. */
(() => {
  'use strict';

  const bilingual = (en, ta) => ({en, ta});
  const stage = (indexes, marks, en, ta) => ({indexes, marks, title: bilingual(en, ta)});
  const display = (latex, fallback) => ({latex, fallback, display: true});
  const construction = (understand, plan, verify) => ({
    understand, plan, verify,
    stages: [
      stage([0], 1, 'Mark equal intervals with the compass', 'கவராயால் சம இடைவெளிகளைக் குறிக்கவும்'),
      stage([1], 1, 'Locate the new base endpoint', 'புதிய அடிப்பக்கத்தின் முனையைக் காண்க'),
      stage([2], 1, 'Complete the new triangle', 'புதிய முக்கோணத்தை நிறைவு செய்யவும்'),
      stage([3, 4], 2, 'Prove the scale factor', 'அளவுக் காரணியை நிறுவுக')
    ]
  });

  window.TriggleG10SocratesChapter4 = {
    'c10-4-ex4-1-q1-i': {
      understand: bilingual(
        'The inner triangle ADE and the outer triangle ABC have the same angle at A. The two side lengths from A in the outer triangle include the labeled inner segments. This panel asks about similarity and has no x label.',
        'உள் முக்கோணம் ADE, வெளி முக்கோணம் ABC இரண்டுக்கும் A கோணம் பொது. வெளி முக்கோணத்தில் A-இலிருந்து செல்லும் இரு பக்கங்களிலும் குறிக்கப்பட்ட உள் கோட்டுத்துண்டுகள் அடங்கும். இப்படத்தில் வடிவொத்த தன்மையைச் சோதிக்க வேண்டும். x எனக் குறிக்கப்பட்ட பக்கம் இல்லை.'
      ),
      plan: bilingual(
        'Use the common angle and test whether the two sides enclosing it are proportional. Include both possible pairings of the sides about A before deciding whether the triangles can be similar.',
        'பொதுக் கோணத்தைச் சுற்றியுள்ள இரு பக்கங்களும் விகிதசமமா எனச் சோதிக்கவும். A-ஐச் சுற்றிய பக்கங்களைப் பொருத்தும் இரு முறைகளையும் சோதித்த பின் வடிவொத்த தன்மையைத் தீர்மானிக்கவும்.'
      ),
      verify: bilingual(
        'Scaling AD from 3 to 8 would scale AE from 2 to sixteen-thirds, which is smaller than the actual AC of eleven-halves. In the swapped pairing, scaling AE from 2 to 8 would take AD from 3 to 12, which is also incompatible with AC.',
        'AD-ஐ 3-இலிருந்து 8 ஆக அளவு மாற்றினால், AE-இன் 2 என்ற நீளம் பதினாறை மூன்றால் வகுத்த மதிப்பாக மாறும். அது AC-இன் நீளமான பதினொன்றின் பாதியைவிடக் குறைவு. மாற்றிப் பொருத்தினால் AE-இன் 2 முதல் 8 வரையிலான மாற்றம் AD-ஐ 3-இலிருந்து 12 ஆக்கும். அதுவும் AC-க்குப் பொருந்தாது.'
      ),
      stages: [
        stage([0], 1, 'Find the outer side lengths', 'வெளிப் பக்கங்களின் நீளங்களைக் காண்க'),
        stage([1, 2], 1, 'Test both matching side ratios', 'இரு பொருத்தங்களின் பக்க விகிதங்களையும் சோதிக்கவும்')
      ]
    },
    'c10-4-ex4-1-q1-ii': {
      understand: bilingual(
        'The marked 110° angle is outside the inner triangle PQC. The side marked x belongs to that inner triangle. Find the interior angle at Q before matching the two triangles.',
        'குறிக்கப்பட்ட 110° கோணம் உள் முக்கோணம் PQC-க்கு வெளியே உள்ளது. x என்பது அந்த உள் முக்கோணத்தின் பக்கம். இரு முக்கோணங்களையும் பொருத்துவதற்கு முன் Q-இல் உள்ள உள்கோணத்தைக் காண்க.'
      ),
      plan: bilingual(
        'Find the angle that makes a straight line with 110°. It matches the angle at B. The angle at C is shared, making the triangles similar. Then use the known base lengths to find the ratio for the sloping sides.',
        '110° கோணத்துடன் சேர்ந்து 180° ஆகும் கோணத்தைக் காண்க. அது B கோணத்திற்குச் சமம். C கோணமும் பொதுவாக இருப்பதால் முக்கோணங்கள் வடிவொத்தவை. அடிப்பக்கங்களின் நீளங்களைக் கொண்டு சாய்வுப் பக்கங்களின் விகிதத்தைக் காண்க.'
      ),
      verify: bilingual(
        'Q is the midpoint of BC. Because PQ and AB make the same angle with BC, they are parallel, and the midpoint theorem gives PQ as half of AB. This confirms 2.5.',
        'Q என்பது BC-இன் நடுப்புள்ளி. PQ, AB ஆகியவை BC உடன் சம கோணங்களை அமைப்பதால் இணையானவை. எனவே நடுப்புள்ளித் தேற்றப்படி PQ என்பது AB-இன் பாதி. இதனால் 2.5 என உறுதியாகிறது.'
      ),
      stages: [
        stage([0, 1, 2], 1, 'Match the two interior angles', 'இரு உள்கோணங்களையும் பொருத்துக'),
        stage([3, 4], 1, 'Find x from corresponding sides', 'ஒத்த பக்கங்களைக் கொண்டு x-ஐக் காண்க')
      ]
    },
    'c10-4-ex4-1-q2': {
      understand: bilingual(
        'The mirror is horizontal between the girl and the post. Use her stated height as her eye height in the textbook model. The three ground positions are on one line and the heights are vertical.',
        'கண்ணாடி பெண்ணுக்கும் விளக்குக் கம்பத்திற்கும் இடையே கிடைமட்டமாக உள்ளது. பாடநூல் மாதிரியில் பெண்ணின் கொடுக்கப்பட்ட உயரத்தையே அவரது கண் உயரமாக எடுத்துக்கொள்ளவும். மூன்று தரைப் புள்ளிகளும் ஒரே நேர்க்கோட்டில் உள்ளன. உயரங்கள் செங்குத்தானவை.'
      ),
      plan: bilingual(
        'The incident and reflected rays make equal angles with the vertical at the mirror. Their angles with the ground are therefore also equal. Together with two right angles at the feet, this gives angle-angle similarity and the same height-to-distance ratio.',
        'கண்ணாடியில் படுகதிரும் எதிரொளிப்புக் கதிரும் செங்குத்துடன் சம கோணங்களை அமைக்கின்றன. ஆகவே தரையுடன் அவை அமைக்கும் கோணங்களும் சமம். அடிப்பகுதிகளில் உள்ள செங்கோணங்களுடன் சேர்த்து, கோணம்–கோணம் வடிவொத்த தன்மை கிடைக்கிறது. எனவே உயரத்திற்கும் தரைத்தூரத்திற்கும் ஒரே விகிதம்.'
      ),
      verify: bilingual(
        'Reflect the top of the post below the ground plane. The straight line from this virtual image to the girl’s eye crosses ground level 6.6 metres from the post and 2.5 metres from the girl, since both vertical changes are half of their horizontal runs.',
        'கம்பத்தின் உச்சிக்குத் தரைக்குக் கீழே எதிரொளிப்புப் பிம்பத்தை எடுத்துக்கொள்ளவும். அந்த மாயப் பிம்பத்திலிருந்து பெண்ணின் கண்ணுக்குச் செல்லும் நேர்க்கோடு கம்பத்திலிருந்து 6.6 மீ, பெண்ணிடமிருந்து 2.5 மீ தொலைவில் தரையைச் சந்திக்கிறது. இருபுறமும் செங்குத்து மாற்றம் கிடைமட்டத் தொலைவின் பாதி என்பதால் இது பொருந்துகிறது.'
      ),
      stages: [
        stage([0, 1], 1, 'Use the reflection to match the triangles', 'எதிரொளிப்பைக் கொண்டு முக்கோணங்களைப் பொருத்துக'),
        stage([2, 3], 1, 'Determine the post height', 'கம்பத்தின் உயரத்தைக் காண்க')
      ]
    },
    'c10-4-ex4-1-q3': {
      understand: bilingual(
        'The stick and tower are vertical. Each shadow is a horizontal distance, and the stick’s shadow is measured in a different unit from the other lengths.',
        'கம்பமும் கோபுரமும் செங்குத்தாக உள்ளன. ஒவ்வொரு நிழலும் கிடைமட்டத் தொலைவு. கம்பத்தின் நிழல் மற்ற நீளங்களிலிருந்து வேறான அலகில் கொடுக்கப்பட்டுள்ளது.'
      ),
      plan: bilingual(
        'Convert centimetres to metres before comparing the shadows. Under the common sunlight angle, each height is the same multiple of its shadow, because the two right triangles have another equal angle at their shadow tips.',
        'நிழல்களை ஒப்பிடுவதற்கு முன் சென்டிமீட்டரை மீட்டராக மாற்றுக. ஒரே சூரியக் கதிர்க் கோணத்தில் நிழல் முனைக் கோணங்கள் சமம். இரண்டும் செங்கோண முக்கோணங்கள் என்பதால் ஒவ்வோர் உயரமும் அதற்குரிய நிழலின் ஒரே மடங்காக அமையும்.'
      ),
      verify: bilingual(
        'A 42-metre tower divided into seven equal height portions gives 6 metres per portion. Its 28-metre shadow divided into seven portions gives 4 metres per portion, precisely the converted stick shadow.',
        '42 மீட்டர் உயரமுள்ள கோபுரத்தை ஏழு சம பகுதிகளாகப் பிரித்தால் ஒவ்வொன்றும் 6 மீட்டர். அதன் 28 மீட்டர் நிழலை ஏழு பகுதிகளாகப் பிரித்தால் ஒவ்வொன்றும் 4 மீட்டர். அது அலகு மாற்றிய கம்ப நிழலின் நீளமே.'
      ),
      stages: [
        stage([0], 1, 'Convert the shadow to metres', 'நிழல் நீளத்தை மீட்டராக மாற்றுக'),
        stage([1], 1, 'Set up the similarity ratio', 'வடிவொத்த விகிதத்தை அமைக்கவும்'),
        stage([2, 3], 1, 'Find and check the tower height', 'கோபுர உயரத்தைக் கண்டு சரிபார்க்கவும்')
      ]
    },
    'c10-4-ex4-1-q4': {
      understand: bilingual(
        'The segments PR and SQ meet at T. The products in the question pair the two pieces of each crossing segment. Each of the smaller triangles QPT and RST contains one marked right angle.',
        'PR, SQ கோட்டுத்துண்டுகள் T-இல் சந்திக்கின்றன. வினாவில் சந்திக்கும் ஒவ்வொரு கோட்டுத்துண்டின் இரு பகுதிகளும் பெருக்கப்படுகின்றன. சிறிய முக்கோணங்களான QPT, RST ஒவ்வொன்றிலும் ஒரு செங்கோணம் உள்ளது.'
      ),
      plan: bilingual(
        'Match P with S because both are right angles and match T with itself because the angles at the crossing are vertically opposite. Use the remaining corresponding sides in a proportion and cross-multiply.',
        'P, S இரண்டும் செங்கோணங்கள் என்பதால் அவற்றைப் பொருத்துக. சந்திப்பில் உள்ள எதிரெதிர்க் கோணங்கள் சமம் என்பதால் T-ஐ அதனுடனே பொருத்துக. ஒத்த பக்கங்களின் விகிதங்களைச் சமப்படுத்திக் குறுக்குப் பெருக்குக.'
      ),
      verify: bilingual(
        'By the converse of the angle-in-a-semicircle theorem, P and S both lie on the circle with diameter QR. Its chords PR and SQ intersect at T, so the intersecting chords theorem independently gives the same product identity.',
        'அரைவட்டக் கோணத் தேற்றத்தின் மறுதலையின்படி P, S ஆகிய இரண்டும் QR-ஐ விட்டமாகக் கொண்ட வட்டத்தில் உள்ளன. அவ்வட்டத்தின் நாண்களான PR, SQ ஆகியவை T-இல் சந்திக்கின்றன. நாண்கள் சந்திக்கும் தேற்றமும் இதே பெருக்கல் சமனைத் தருகிறது.'
      ),
      stages: [
        stage([0, 1], 1, 'Prove similarity at the crossing', 'சந்திக்கும் இடத்தில் வடிவொத்த தன்மையை நிறுவுக'),
        stage([2], 1, 'Prove the product identity', 'பெருக்கல் சமனை நிறுவுக')
      ]
    },
    'c10-4-ex4-1-q5': {
      understand: bilingual(
        'The outer right triangle has legs AC and BC. The smaller one has a right angle where DE meets AB. The lengths labeled 3 and 2 are the two pieces of AC.',
        'வெளிச் செங்கோண முக்கோணத்தின் செங்குத்துப் பக்கங்கள் AC, BC. சிறிய முக்கோணத்தில் DE ஆனது AB-ஐச் சந்திக்கும் இடத்தில் செங்கோணம் உள்ளது. 3 மற்றும் 2 எனக் குறிக்கப்பட்டவை AC-இன் இரு பகுதிகள்.'
      ),
      plan: bilingual(
        'Find the outer hypotenuse from its two legs. Match the right angles and the shared angle at A. Then use AD and AB, the corresponding hypotenuses, to scale the outer legs to AE and DE.',
        'வெளி முக்கோணத்தின் இரு செங்குத்துப் பக்கங்களிலிருந்து அதன் கர்ணத்தைக் காண்க. செங்கோணங்களையும் பொதுவான A கோணத்தையும் பொருத்துக. ஒத்த கர்ணங்களான AD, AB-இன் விகிதத்தைக் கொண்டு வெளிப் பக்கங்களிலிருந்து AE, DE-ஐக் காண்க.'
      ),
      verify: bilingual(
        'The numerators of the two leg lengths are 15 and 36. Their squares add to 1521, which is 39 squared. With denominator 13, the resulting hypotenuse is 3, exactly AD.',
        'இரு செங்குத்துப் பக்கப் பின்னங்களின் தொகுதிகள் 15, 36. அவற்றின் வர்க்கங்களின் கூடுதல் 1521. அது 39-இன் வர்க்கம். பகுதி 13 என்பதால் கிடைக்கும் கர்ணம் 3. அதுவே AD-இன் நீளம்.'
      ),
      stages: [
        stage([0], 1, 'Find the outer hypotenuse', 'வெளி முக்கோணத்தின் கர்ணத்தைக் காண்க'),
        stage([1], 1, 'Prove the triangle correspondence', 'முக்கோணங்களின் முனைப் பொருத்தத்தை நிறுவுக'),
        stage([2], 2, 'Find the two inner legs', 'உள் முக்கோணத்தின் இரு செங்குத்துப் பக்கங்களைக் காண்க')
      ]
    },
    'c10-4-ex4-1-q6': {
      understand: bilingual(
        'The orientation differs between the figures, but the order of vertices in the given similarity statement fixes the correspondence. A matches A, C matches P, and B matches Q.',
        'முக்கோணங்கள் படத்தில் வெவ்வேறு திசைகளில் இருந்தாலும் வடிவொத்த கூற்றில் உள்ள முனைகளின் வரிசை பொருத்தத்தைத் தீர்மானிக்கிறது. A-க்கு A, C-க்கு P, B-க்கு Q பொருந்துகின்றன.'
      ),
      plan: bilingual(
        'Use PQ and BC to find the change in scale. Multiply from the first triangle to the second, and divide by that same factor to go from the second triangle to the first.',
        'PQ, BC ஆகியவற்றைக் கொண்டு அளவு மாற்றத்தைக் காண்க. முதல் முக்கோணத்திலிருந்து இரண்டாவதற்குச் செல்ல அக்காரணியால் பெருக்கவும். இரண்டாவதிலிருந்து முதலாவதற்குச் செல்ல அதே காரணியால் வகுக்கவும்.'
      ),
      verify: bilingual(
        'The ratio of 2.8 cm to 5.6 cm equals one-half. The ratio of 3.25 cm to 6.5 cm also equals one-half. Both agree with the given sides of 4 cm and 8 cm.',
        '2.8 செ.மீ-க்கும் 5.6 செ.மீ-க்கும் உள்ள விகிதம் அரை. 3.25 செ.மீ-க்கும் 6.5 செ.மீ-க்கும் உள்ள விகிதமும் அரை. இரண்டும் கொடுக்கப்பட்ட 4 செ.மீ, 8 செ.மீ பக்கங்களின் விகிதத்துடன் பொருந்துகின்றன.'
      ),
      working: {
        1: {mathTa: display(String.raw`CA=2\times 2.8=5.6\,\text{செ.மீ}`, 'CA = 2 × 2.8 = 5.6 செ.மீ')},
        2: {mathTa: display(String.raw`AQ=\dfrac{6.5}{2}=3.25\,\text{செ.மீ}`, 'AQ = 6.5/2 = 3.25 செ.மீ')}
      },
      stages: [
        stage([0], 1, 'Find the scale factor', 'அளவுக் காரணியைக் காண்க'),
        stage([1, 2], 1, 'Use the corresponding sides', 'ஒத்த பக்கங்களைப் பயன்படுத்துக')
      ]
    },
    'c10-4-ex4-1-q7-i': {
      understand: bilingual(
        'The small triangles to compare are above and to the left of the square. The top vertex L and the square’s lower-left vertex Q give one right angle each.',
        'ஒப்பிட வேண்டிய சிறிய முக்கோணங்கள் சதுரத்தின் மேலேயும் இடப்புறத்திலும் உள்ளன. மேல் முனை L மற்றும் சதுரத்தின் கீழ் இடது முனை Q ஆகியவற்றில் தலா ஒரு செங்கோணம் உள்ளது.'
      ),
      plan: bilingual(
        'Use that OP and MQ lie along parallel lines and MO is collinear with OL. This gives the second pair of equal angles, fixing which angle corresponds to O in the top triangle.',
        'OP, MQ இணைகோடுகளில் உள்ளன. MO, OL ஒரே நேர்க்கோட்டில் உள்ளன. எனவே இரண்டாவது சோடிச் சம கோணங்கள் கிடைக்கின்றன. அதன் மூலம் மேல் முக்கோணத்தின் O கோணத்திற்கு ஒத்த கோணத்தை அறியலாம்.'
      ),
      verify: bilingual(
        'The matching angles are L with Q and O with M. The third pair must also be equal because both angle sums are 180 degrees. Hence the third vertex P matches O of the left triangle.',
        'L-க்கு Q, O-க்கு M ஆகிய கோணங்கள் ஒத்தவை. இரு முக்கோணங்களிலும் கோணக் கூடுதல் 180° என்பதால் மூன்றாவது சோடியும் சமம். எனவே மீதமுள்ள P-க்கு இடது முக்கோணத்தின் O பொருந்துகிறது.'
      ),
      stages: [
        stage([0, 1], 1, 'Match one right angle and one acute angle', 'ஒரு செங்கோணத்தையும் ஒரு குறுங்கோணத்தையும் பொருத்துக'),
        stage([2], 1, 'Conclude similarity in the correct order', 'சரியான வரிசையில் வடிவொத்த தன்மையை நிறுவுக')
      ]
    },
    'c10-4-ex4-1-q7-ii': {
      understand: bilingual(
        'Compare the top triangle LOP with the triangle RPN on the right of the square. The right angle at L corresponds to the square’s right angle at R.',
        'சதுரத்தின் மேல் உள்ள LOP முக்கோணத்தை அதன் வலப்புறத்தில் உள்ள RPN முக்கோணத்துடன் ஒப்பிடுக. L-இல் உள்ள செங்கோணத்திற்குச் சதுரத்தின் R-இல் உள்ள செங்கோணம் ஒத்தது.'
      ),
      plan: bilingual(
        'The segment OP is parallel to RN and L, P and N lie along one side of the outer triangle. Compare the angles at P and N along this side to get the required second equal pair.',
        'OP ஆனது RN-க்கு இணை. L, P, N ஆகியவை வெளி முக்கோணத்தின் ஒரே பக்கத்தில் உள்ளன. அந்தப் பக்கத்தை ஒட்டிய P, N கோணங்களை ஒப்பிட்டு இரண்டாவது சோடிச் சம கோணங்களைப் பெறுக.'
      ),
      verify: bilingual(
        'The right-angle match is L to R, and the angle along the sloping line matches P to N. This leaves O to P, so the right triangle’s vertex order is RPN.',
        'செங்கோணப் பொருத்தம் L-க்கு R. சாய்வுக் கோட்டுடன் அமைந்த கோணத்தில் P-க்கு N பொருந்துகிறது. எனவே மீதமுள்ள O-க்கு P பொருந்தும். வலப்புற முக்கோணத்தின் முனை வரிசை RPN.'
      ),
      stages: [
        stage([0, 1], 1, 'Match angles using the square', 'சதுரத்தைக் கொண்டு கோணங்களைப் பொருத்துக'),
        stage([2], 1, 'Conclude the ordered similarity', 'முனை வரிசையுடன் வடிவொத்த தன்மையை நிறுவுக')
      ]
    },
    'c10-4-ex4-1-q7-iii': {
      understand: bilingual(
        'The left and right triangles do not share a side. Both are linked to the same top triangle LOP by the earlier parts.',
        'இடப்புற, வலப்புற முக்கோணங்களுக்கு பொதுப் பக்கம் இல்லை. ஆனால் முந்தைய பகுதிகளின்படி இரண்டும் ஒரே மேல் முக்கோணம் LOP உடன் வடிவொத்தவை.'
      ),
      plan: bilingual(
        'Write both correspondences in the order L, O, P. Match the left and right vertices by their common partners in the top triangle.',
        'இரு பொருத்தங்களையும் L, O, P என்ற வரிசையில் எழுதுக. மேல் முக்கோணத்தில் ஒரே முனையுடன் பொருந்தும் இடப்புற, வலப்புற முனைகளை ஒன்றுடன் ஒன்று பொருத்துக.'
      ),
      verify: bilingual(
        'L matches both Q and R. O matches both M and P. The last top vertex P matches both O and N. Reading these pairs gives QMO in the same order as RPN.',
        'L-க்கு Q, R இரண்டும் பொருந்துகின்றன. O-க்கு M, P பொருந்துகின்றன. மேல் முக்கோணத்தின் கடைசி முனை P-க்கு O, N பொருந்துகின்றன. இச்சோடிகளை வரிசைப்படி வாசித்தால் QMO, RPN ஆகிய வரிசைகள் கிடைக்கின்றன.'
      ),
      stages: [
        stage([0, 1, 2], 2, 'Use the common triangle to match vertices', 'பொது முக்கோணத்தின் மூலம் முனைகளைப் பொருத்துக')
      ]
    },
    'c10-4-ex4-1-q7-iv': {
      understand: bilingual(
        'The desired product uses the two exposed base pieces MQ and RN. QR is the side of the square, so its length equals the two vertical sides QO and PR.',
        'வேண்டிய பெருக்கலில் வெளியே தெரியும் அடிப்பகுதிகளான MQ, RN உள்ளன. QR சதுரத்தின் ஒரு பக்கம் என்பதால் அதன் நீளம் செங்குத்துப் பக்கங்களான QO, PR ஆகியவற்றின் நீளத்திற்குச் சமம்.'
      ),
      plan: bilingual(
        'Use the correspondence of QMO and RPN from part (iii). Match each exposed base piece with a vertical side of the square, cross-multiply, and replace both vertical sides by QR.',
        'பகுதி (iii)-இல் கிடைத்த QMO, RPN முனைப் பொருத்தத்தைப் பயன்படுத்துக. வெளிப்புற அடிப்பகுதிகளைச் சதுரத்தின் ஒத்த செங்குத்துப் பக்கங்களுடன் பொருத்திக் குறுக்குப் பெருக்குக. இரு செங்குத்துப் பக்கங்களுக்கும் QR-ஐப் பதிலிடுக.'
      ),
      verify: bilingual(
        'Independently use slopes along the baseline. The left sloping side rises by the square height over MQ, while the right side falls by that same height over RN. Those sides are perpendicular, so their slope product is minus one. This leaves the square of the height equal to the product of the base pieces.',
        'அடிக்கோட்டைக் கொண்டு சாய்வுகளைத் தனியாகச் சோதிக்கவும். இடச் சாய்வுப் பக்கம் MQ தொலைவில் சதுர உயரம் அளவு உயர்கிறது. வலச் சாய்வுப் பக்கம் RN தொலைவில் அதே அளவு தாழ்கிறது. இருபக்கங்களும் ஒன்றுக்கொன்று செங்குத்து என்பதால் சாய்வுகளின் பெருக்கல் எதிர்ம ஒன்று. இதனால் உயரத்தின் வர்க்கம் அடித்துண்டுகளின் பெருக்கலுக்குச் சமமாகிறது.'
      ),
      stages: [
        stage([0, 1], 1, 'Match and cross-multiply the sides', 'ஒத்த பக்கங்களைப் பொருத்திக் குறுக்குப் பெருக்குக'),
        stage([2], 1, 'Use the equal sides of the square', 'சதுரத்தின் சம பக்கங்களைப் பயன்படுத்துக')
      ]
    },
    'c10-4-ex4-1-q8': {
      understand: bilingual(
        'You are given two areas and the length of BC in the smaller triangle. The letter order in the similarity statement pairs BC with EF. Area and side length change by different factors.',
        'இரு பரப்புகளும் சிறிய முக்கோணத்தில் BC-இன் நீளமும் கொடுக்கப்பட்டுள்ளன. வடிவொத்த கூற்றில் உள்ள எழுத்து வரிசையின்படி BC-க்கு EF பொருந்துகிறது. பரப்பளவும் பக்க நீளமும் வெவ்வேறு காரணிகளால் மாறுகின்றன.'
      ),
      plan: bilingual(
        'A length scale changes both base and perpendicular height by the same factor. The area is therefore multiplied by the square of that factor. Take the positive square root of the area ratio to get the length scale.',
        'நீள அளவுக் காரணி அடிப்பக்கத்தையும் அதற்கான செங்குத்து உயரத்தையும் ஒரே மடங்காக மாற்றுகிறது. எனவே பரப்பு அந்தக் காரணியின் வர்க்கத்தால் பெருகுகிறது. பரப்பு விகிதத்தின் மிகை வர்க்கமூலத்தை எடுத்து நீள அளவுக் காரணியைக் காண்க.'
      ),
      verify: bilingual(
        'The computed side 2.8 cm divided by the original 2.1 cm gives four-thirds. Squaring that ratio gives sixteen-ninths, exactly the stated area ratio.',
        'கிடைத்த 2.8 செ.மீ பக்கத்தை அசல் 2.1 செ.மீ பக்கத்தால் வகுத்தால் நான்கை மூன்றால் வகுத்த மதிப்பு கிடைக்கும். அதை வர்க்கப்படுத்தினால் பதினாறை ஒன்பதால் வகுத்த மதிப்பு கிடைக்கும். அதுவே கொடுக்கப்பட்ட பரப்பு விகிதம்.'
      ),
      working: {
        2: {mathTa: display(String.raw`EF=\dfrac43\times 2.1=2.8\,\text{செ.மீ}`, 'EF = (4/3) × 2.1 = 2.8 செ.மீ')}
      },
      stages: [
        stage([0, 1], 1, 'Convert the area ratio to a length ratio', 'பரப்பு விகிதத்தை நீள விகிதமாக மாற்றுக'),
        stage([2], 1, 'Find the corresponding side EF', 'ஒத்த பக்கமான EF-ஐக் காண்க')
      ]
    },
    'c10-4-ex4-1-q9': {
      understand: bilingual(
        'The wires join the top of each pole to the foot of the other. Their crossing is above B. The requested height y is the length QB, and the two pieces AB and BC together make the full ground span.',
        'இணைப்புக் கோடுகள் ஒவ்வொரு தூணின் உச்சியையும் எதிர்த் தூணின் அடியுடன் இணைக்கின்றன. அவை B-க்கு மேலே சந்திக்கின்றன. வேண்டிய உயரம் y என்பது QB. AB, BC இரண்டும் சேர்ந்து முழுத் தரைத்தொலைவாகின்றன.'
      ),
      plan: bilingual(
        'On each diagonal, compare the small right triangle of height y with its larger right triangle. Each yields one fraction of the full ground distance. Add those two fractions because they cover the entire span.',
        'ஒவ்வொரு மூலைவிட்டக் கோட்டிலும் y உயரமுள்ள சிறிய செங்கோண முக்கோணத்தை அதன் பெரிய செங்கோண முக்கோணத்துடன் ஒப்பிடுக. ஒவ்வொன்றிலிருந்தும் முழுத் தரைத்தொலைவின் ஒரு பின்னப் பங்கு கிடைக்கும். இவை முழுத் தொலைவையும் நிரப்புவதால் இரு பங்குகளையும் கூட்டுக.'
      ),
      verify: bilingual(
        'Take the horizontal distance as three equal parts. At two parts from A, the rising diagonal has reached two-thirds of 3 metres and the falling diagonal has one-third of 6 metres remaining. Both heights are 2 metres at the same position.',
        'தூண்களுக்கிடையிலான கிடைமட்டத் தொலைவை மூன்று சம பகுதிகளாக எடுத்துக்கொள்ளவும். A-இலிருந்து இரண்டு பகுதிகள் சென்ற இடத்தில் ஏறும் கோடு 3 மீட்டரின் மூன்றில் இரண்டு பகுதியை அடைகிறது. இறங்கும் கோட்டில் 6 மீட்டரின் மூன்றில் ஒரு பகுதி எஞ்சுகிறது. ஒரே இடத்தில் இரு உயரங்களும் 2 மீட்டர்.'
      ),
      stages: [
        stage([0, 1], 2, 'Compare the two pairs of right triangles', 'இரு செங்கோண முக்கோணச் சோடிகளை ஒப்பிடுக'),
        stage([2], 1, 'Combine the ground fractions', 'தரைத்தொலைவின் பின்னப் பங்குகளைக் கூட்டுக')
      ]
    },
    'c10-4-ex4-1-q10': construction(
      bilingual(
        'The new triangle keeps vertex Q and has sides two-thirds as long as the original. Since the factor is less than one, the new endpoints must be between Q and P or R.',
        'புதிய முக்கோணம் Q முனையைப் பொதுவாகக் கொண்டிருக்கும். அதன் பக்கங்கள் அசல் பக்கங்களின் மூன்றில் இரண்டு பங்கு. காரணி ஒன்றைவிடச் சிறியது என்பதால் புதிய முனைகள் Q-க்கும் P அல்லது R-க்கும் இடையே இருக்க வேண்டும்.'
      ),
      bilingual(
        'Mark three equal compass intervals along an auxiliary ray from Q. The third mark connects to R. The parallel through the second mark makes the new base shorter. A second parallel locates the remaining vertex.',
        'Q-இலிருந்து செல்லும் துணைக் கதிரில் கவராயால் மூன்று சம இடைவெளிகளைக் குறிக்கவும். மூன்றாம் குறியை R-உடன் இணைக்கவும். இரண்டாம் குறி வழி வரையும் இணைகோடு சிறிய அடிப்பக்கத்தைத் தரும். மற்றொரு இணைகோடு மீதமுள்ள முனையைத் தீர்மானிக்கும்.'
      ),
      bilingual(
        'Check that R′ lies inside QR and P′ lies inside QP. For every 3 length units on an original side there should be 2 on its corresponding drawn side. The corresponding sloping sides must also be parallel.',
        'R′ ஆனது QR-க்குள்ளும் P′ ஆனது QP-க்குள்ளும் உள்ளதா எனச் சரிபார்க்கவும். அசல் பக்கத்தின் ஒவ்வொரு 3 நீள அலகுகளுக்கும் ஒத்த புதிய பக்கத்தில் 2 அலகுகள் இருக்க வேண்டும். ஒத்த சாய்வுப் பக்கங்களும் இணையாக இருக்க வேண்டும்.'
      )
    ),
    'c10-4-ex4-1-q11': construction(
      bilingual(
        'The new triangle shares vertex M with LMN. The new sides must each be four-fifths of their corresponding originals, so the two new endpoints sit just inside the original sides.',
        'புதிய முக்கோணத்திற்கும் LMN-க்கும் M முனை பொது. புதிய பக்கங்கள் ஒவ்வொன்றும் அதற்குரிய அசல் பக்கத்தின் ஐந்தில் நான்கு பங்கு. எனவே இரு புதிய முனைகளும் அசல் பக்கங்களின் உட்பகுதியில் அமையும்.'
      ),
      bilingual(
        'Use a ray from M marked in fifths by a compass. Join the fifth mark to N. The parallel through the fourth mark cuts MN one step before N. Complete the triangle with a parallel to NL.',
        'M-இலிருந்து செல்லும் கதிரில் கவராயால் ஐந்து சம இடைவெளிகளைக் குறிக்கவும். ஐந்தாம் குறியை N-உடன் இணைக்கவும். நான்காம் குறி வழி இணைகோடு MN-ஐ N-க்கு ஒரு பங்கு முன்னால் வெட்டும். NL-க்கு இணைகோடிட்டு முக்கோணத்தை நிறைவு செய்யவும்.'
      ),
      bilingual(
        'Viewed from M, each new endpoint leaves one-fifth of the original side still to travel. A correctly drawn parallel gives matching angles, so the third side also loses one-fifth of its original length.',
        'M-இலிருந்து பார்க்கும்போது ஒவ்வொரு புதிய முனையிலிருந்தும் அசல் முனைக்குச் செல்ல அசல் பக்கத்தின் ஐந்தில் ஒரு பங்கு எஞ்சும். சரியாக வரைந்த இணைகோடு ஒத்த கோணங்களைத் தருவதால் மூன்றாம் பக்க நீளத்திலும் ஐந்தில் ஒரு பங்கு குறையும்.'
      )
    ),
    'c10-4-ex4-1-q12': construction(
      bilingual(
        'The new triangle keeps vertex B and scales ABC by six-fifths. The extra one-fifth puts the new endpoints beyond C and A on rays BC and BA.',
        'புதிய முக்கோணம் B முனையைப் பொதுவாகக் கொண்டு ABC-ஐ ஐந்தில் ஆறு பங்காகப் பெரிதாக்குகிறது. கூடுதலான ஐந்தில் ஒரு பங்கு காரணமாகப் புதிய முனைகள் BC, BA கதிர்களில் C, A ஆகியவற்றைத் தாண்டி அமையும்.'
      ),
      bilingual(
        'Mark six equal steps on a ray from B. Connect the fifth mark to C so that BC represents five parts. Draw the parallel through the sixth mark, then use a parallel to CA to locate the other new endpoint.',
        'B-இலிருந்து செல்லும் துணைக் கதிரில் ஆறு சம இடைவெளிகளைக் குறிக்கவும். BC ஐந்து பகுதிகளைக் குறிக்க ஐந்தாம் குறியை C-உடன் இணைக்கவும். ஆறாம் குறி வழி இணைகோடு வரைந்து, பின்னர் CA-க்கு இணைகோடு மூலம் மற்ற புதிய முனையைக் காண்க.'
      ),
      bilingual(
        'The extension from C to C′ must be one-fifth of BC. Likewise the extension from A to A′ is one-fifth of BA. Both new sides are therefore an original length plus exactly one fifth of it.',
        'C-இலிருந்து C′ வரையிலான நீட்சி BC-இன் ஐந்தில் ஒரு பங்கு. அதேபோல A-இலிருந்து A′ வரையிலான நீட்சி BA-இன் ஐந்தில் ஒரு பங்கு. எனவே இரு புதிய பக்கங்களும் அசல் நீளத்துடன் அதன் ஐந்தில் ஒரு பங்கைக் கூட்டிய அளவாகும்.'
      )
    ),
    'c10-4-ex4-1-q13': construction(
      bilingual(
        'The required factor is seven-thirds, over twice the original size. Vertex Q stays fixed. Both other vertices must be well beyond P and R.',
        'தேவையான அளவுக் காரணி மூன்றில் ஏழு பங்கு. இது அசல் அளவின் இருமடங்கை விடப் பெரியது. Q முனை மாறாது. மற்ற இரு முனைகளும் P, R ஆகியவற்றைத் தாண்டித் தொலைவில் அமைய வேண்டும்.'
      ),
      bilingual(
        'Mark all seven intervals, but connect R to the third mark because QR stands for the denominator of three. Draw the parallel through the seventh mark to locate R′, and draw the final parallel through R′ to locate P′.',
        'ஏழு இடைவெளிகளையும் குறிக்கவும். QR மூன்று பகுதிகளைச் சுட்டுவதால் மூன்றாம் குறியையே R-உடன் இணைக்கவும். ஏழாம் குறி வழி இணைகோடு R′-ஐத் தரும். R′ வழியாக இறுதி இணைகோடு வரைந்து P′-ஐக் காண்க.'
      ),
      bilingual(
        'Two copies of QR correspond to six intervals. R′ must lie another one-third of QR farther along the same ray. If it lies inside the original triangle, the numerator and denominator positions were interchanged.',
        'QR-இன் இருமடங்கு ஆறு இடைவெளிகளுக்குச் சமம். அதிலிருந்து QR-இன் மூன்றில் ஒரு பங்கு மேலும் அதே கதிரில் சென்றால் R′ அமையும். அது அசல் முக்கோணத்திற்கு உள்ளே இருந்தால் தொகுதி, பகுதி குறிகள் இடமாறியுள்ளன.'
      )
    ),
    'c10-4-example-4-1': {
      understand: bilingual(
        "Which two sides enclose angle P in each triangle, and which labels represent only parts of the outer sides?",
        "ஒவ்வொரு முக்கோணத்திலும் P கோணத்தைச் சுற்றியுள்ள இரு பக்கங்கள் எவை? எந்த அளவுகள் வெளிப் பக்கங்களின் பகுதிகளை மட்டும் குறிக்கின்றன?"
      ),
      plan: bilingual(
        "Add each pair of collinear segments to find PQ and PR. Compare the inner-to-outer ratios on the two sides meeting at P. Apply side–angle–side similarity in each figure.",
        "ஒரே நேர்க்கோட்டிலுள்ள துண்டுகளைச் சேர்த்து PQ, PR ஆகியவற்றைக் காண்க. P-இல் சந்திக்கும் இரு பக்கங்களிலும் உள் மற்றும் வெளி நீளங்களின் விகிதங்களை ஒப்பிடுக. ஒவ்வொரு படத்திற்கும் பக்கம்–கோணம்–பக்கம் வடிவொத்த விதியைப் பயன்படுத்துக."
      ),
      verify: bilingual(
        "The corresponding scale factors from P are 2/3 and 2/5 in the first and second figures respectively. In each figure, one dilation centred at P sends Q to S and R to T.",
        "முதல், இரண்டாம் படங்களில் P-ஐ மையமாகக் கொண்ட அளவுக் காரணிகள் முறையே 2/3, 2/5. ஒவ்வொரு படத்திலும் P-ஐ மையமாகக் கொண்ட ஒரே அளவு மாற்றம் Q-ஐ S-க்கும் R-ஐ T-க்கும் பொருத்துகிறது."
      ),
      stages: [
        stage([0,1,2], 1, "Prove similarity in the first figure", "முதல் படத்தில் வடிவொத்த தன்மையை நிறுவுதல்"),
        stage([3], 1, "Prove similarity in the second figure", "இரண்டாம் படத்தில் வடிவொத்த தன்மையை நிறுவுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\frac{PS}{PQ}=\frac{PT}{PR},\quad \angle P\text{ பொது}\implies\triangle PST\sim\triangle PQR`, "PS/PQ = PT/PR மற்றும் ∠P பொது எனில் முக்கோணங்கள் PST, PQR வடிவொத்தவை.")},
        2: {mathTa: display(String.raw`\frac{PS}{PQ}=\frac{PT}{PR}=\frac23,\quad \angle P\text{ பொது}\implies\triangle PST\sim\triangle PQR`, "விகிதங்கள் 2/3, ∠P பொது. எனவே PST, PQR வடிவொத்தவை.")},
        3: {mathTa: display(String.raw`\frac{PS}{PQ}=\frac{PT}{PR}=\frac25,\quad \angle P\text{ பொது}\implies\triangle PST\sim\triangle PQR`, "விகிதங்கள் 2/5, ∠P பொது. எனவே PST, PQR வடிவொத்தவை.")}
      },
      answerMath: {
        en: display(String.raw`\triangle PST\sim\triangle PQR\quad\text{(i), (ii)}`, "△PST ~ △PQR in both (i) and (ii)."),
        ta: display(String.raw`\triangle PST\sim\triangle PQR\quad\text{(i), (ii)}`, "(i), (ii) இரண்டிலும் △PST ~ △PQR.")
      }
    },
    'c10-4-example-4-2': {
      understand: bilingual(
        "In the stated order ABC and PQR, which side corresponds to AB and which corresponds to BC?",
        "ABC, PQR என்ற கொடுக்கப்பட்ட வரிசையில் AB-க்கு ஒத்த பக்கம் எது? BC-க்கு ஒத்த பக்கம் எது?"
      ),
      plan: bilingual(
        "Pair AB with PQ and BC with QR. Compare the two ratios in the same direction.",
        "AB-ஐ PQ உடனும் BC-ஐ QR உடனும் பொருத்துக. இரு விகிதங்களையும் ஒரே திசையில் ஒப்பிடுக."
      ),
      verify: bilingual(
        "A scale factor of 1/2 would take AB = 6 to PQ = 3. It would take BC = 10 to 5, while QR is 4.",
        "1/2 என்ற அளவுக் காரணி AB = 6-ஐ PQ = 3 ஆக மாற்றும். அதே காரணி BC = 10-ஐ 5 ஆக மாற்றும்; கொடுக்கப்பட்ட QR = 4."
      ),
      stages: [
        stage([0,1], 1, "Pair and compare the given sides", "கொடுக்கப்பட்ட பக்கங்களைப் பொருத்தி ஒப்பிடுதல்"),
        stage([2], 1, "Decide the stated similarity", "கேட்கப்பட்ட வடிவொத்த தன்மையைத் தீர்மானித்தல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\frac{PQ}{AB}\quad\text{மற்றும்}\quad\frac{QR}{BC}`, "PQ/AB மற்றும் QR/BC ஆகியவற்றை ஒப்பிடுக.")}
      },
      answerMath: {
        en: display(String.raw`\triangle ABC\nsim\triangle PQR`, "△ABC and △PQR are not similar in the given order."),
        ta: display(String.raw`\triangle ABC\nsim\triangle PQR`, "ABC, PQR ஆகிய முக்கோணங்கள் கொடுக்கப்பட்ட வரிசையில் வடிவொத்தவை அல்ல.")
      }
    },
    'c10-4-example-4-3': {
      understand: bilingual(
        "Which vertex of ABC corresponds to P when the three side lengths are matched?",
        "மூன்று பக்க நீளங்களையும் பொருத்தும்போது ABC-இன் எந்த முனை P-க்கு ஒத்துள்ளது?"
      ),
      plan: bilingual(
        "Match AB with RQ, BC with QP and CA with PR. Use side–side–side similarity, then the angle sum of ABC to find the angle corresponding to P.",
        "AB-ஐ RQ உடனும் BC-ஐ QP உடனும் CA-ஐ PR உடனும் பொருத்துக. பக்கம்–பக்கம்–பக்கம் வடிவொத்த விதியைப் பயன்படுத்தி, பின்னர் ABC-இன் கோணக் கூடுதலைக் கொண்டு P-க்கு ஒத்த கோணத்தைக் காண்க."
      ),
      verify: bilingual(
        "In the right triangle PQR, the side opposite P is RQ = 6 cm and the hypotenuse is PQ = 12 cm. Their ratio 1/2 gives the same acute angle 30°.",
        "செங்கோண முக்கோணம் PQR-இல் P-க்கு எதிர்ப்பக்கம் RQ = 6 செ.மீ., கர்ணம் PQ = 12 செ.மீ. அவற்றின் விகிதம் 1/2 என்பதால் குறுங்கோணம் 30° கிடைக்கிறது."
      ),
      stages: [
        stage([0,1,2], 1, "Establish the vertex correspondence", "ஒத்த முனைகளை நிறுவுதல்"),
        stage([3], 1, "Use the angle sum", "கோணக் கூடுதலைப் பயன்படுத்துதல்")
      ]
    },
    'c10-4-example-4-4': {
      understand: bilingual(
        "Which part of the large triangle’s base represents the distance walked, and which part represents the shadow?",
        "பெரிய முக்கோணத்தின் அடிப்பக்கத்தில் எந்தப் பகுதி நடந்த தூரத்தைக் குறிக்கிறது? எந்தப் பகுதி நிழலின் நீளத்தைக் குறிக்கிறது?"
      ),
      plan: bilingual(
        "Convert the boy’s height to metres and calculate the distance walked in four seconds. Use the common angle at the shadow tip and the two right angles to relate the two base lengths and heights.",
        "சிறுவனின் உயரத்தை மீட்டராக மாற்றி, நான்கு வினாடிகளில் நடந்த தூரத்தைக் கணக்கிடுக. நிழல் நுனியிலுள்ள பொதுக் கோணத்தையும் இரு செங்கோணங்களையும் கொண்டு அடிப்பக்க நீளங்களையும் உயரங்களையும் விகிதத்தில் அமைக்கவும்."
      ),
      verify: bilingual(
        "The ray drops from 3.6 m to 0.9 m, a drop of 2.7 m over 4.8 m. A remaining drop of 0.9 m is one third of that, so the remaining horizontal length is 1.6 m.",
        "கதிர் 3.6 மீ. உயரத்திலிருந்து 0.9 மீ. உயரத்துக்கு 4.8 மீ. கிடைமட்டத் தூரத்தில் இறங்குகிறது. அந்த இறக்கம் 2.7 மீ. எஞ்சிய இறக்கம் 0.9 மீ. அதன் மூன்றில் ஒரு பங்கு என்பதால், எஞ்சிய கிடைமட்ட நீளம் 1.6 மீ."
      ),
      stages: [
        stage([0,1], 1, "Convert the units and find the distance walked", "அலகுகளை மாற்றி நடந்த தூரத்தைக் காணுதல்"),
        stage([2,3], 1, "Use similar triangles to find the shadow", "வடிவொத்த முக்கோணங்களைக் கொண்டு நிழலின் நீளத்தைக் காணுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`BD=1.2\times4=4.8\text{ மீ.},\quad \frac{4.8+x}{x}=\frac{3.6}{0.9}`, "BD = 4.8 மீ., (4.8 + x)/x = 3.6/0.9.")},
        1: {mathTa: display(String.raw`\begin{aligned}CD&=90\text{ செ.மீ.}=0.9\text{ மீ.}\\AB&=3.6\text{ மீ.}\\BD&=1.2\times4=4.8\text{ மீ.}\end{aligned}`, "CD = 90 செ.மீ. = 0.9 மீ., AB = 3.6 மீ., BD = 4.8 மீ.")},
        3: {mathTa: display(String.raw`\begin{aligned}4.8+x&=4x\\3x&=4.8\\x&=1.6\text{ மீ.}\end{aligned}`, "4.8 + x = 4x, ஆகவே x = 1.6 மீ.")}
      },
      answerMath: {
        en: display(String.raw`DE=1.6\text{ m }`, "Shadow length DE = 1.6 m."),
        ta: display(String.raw`DE=1.6\text{ மீ. }`, "நிழலின் நீளம் DE = 1.6 மீ.")
      }
    },
    'c10-4-example-4-5': {
      understand: bilingual(
        "Which inner vertex matches A, and why is the angle at C common?",
        "A-க்கு எந்த உள் முனை ஒத்துள்ளது? C-இல் உள்ள கோணம் ஏன் பொது?"
      ),
      plan: bilingual(
        "Use the given equality ∠A = ∠CED and the shared angle at C. In the order CAB and CED, pair AB with ED and CB with CD.",
        "∠A = ∠CED என்ற கொடுக்கப்பட்ட சமன்பாட்டையும் C-இல் உள்ள பொதுக் கோணத்தையும் பயன்படுத்துக. CAB, CED என்ற வரிசையில் AB-ஐ ED உடனும் CB-ஐ CD உடனும் பொருத்துக."
      ),
      verify: bilingual(
        "The unused side ratio CA/CE = (8 + 7)/10 = 3/2 agrees with CB/CD = 12/8 and AB/DE = 9/6.",
        "பயன்படுத்தாத பக்க விகிதமான CA/CE = (8 + 7)/10 = 3/2 என்பது CB/CD = 12/8, AB/DE = 9/6 ஆகியவற்றுடன் பொருந்துகிறது."
      ),
      stages: [
        stage([0,1], 1, "Identify both equal angles", "சமமான இரு கோணங்களையும் கண்டறிதல்"),
        stage([2], 1, "Use corresponding sides to find DE", "ஒத்த பக்கங்களைக் கொண்டு DE-ஐக் காணுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\angle C\text{ பொது},\quad\angle A=\angle CED\implies\triangle CAB\sim\triangle CED`, "∠C பொது, ∠A = ∠CED. எனவே CAB, CED வடிவொத்தவை.")},
        2: {mathTa: display(String.raw`\frac{9}{x}=\frac{10+2}{8}\implies x=6\text{ செ.மீ.}`, "9/x = (10 + 2)/8. எனவே x = 6 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`\triangle CAB\sim\triangle CED,\quad x=6\text{ cm }`, "△CAB ~ △CED, and x = 6 cm."),
        ta: display(String.raw`\triangle CAB\sim\triangle CED,\quad x=6\text{ செ.மீ. }`, "△CAB ~ △CED, மேலும் x = 6 செ.மீ.")
      }
    },
    'c10-4-example-4-6': {
      understand: bilingual(
        "Which angles come from perpendicular lines, and which pair meet at the intersection O?",
        "செங்குத்துக் கோடுகளால் அமையும் கோணங்கள் எவை? O வெட்டுப்புள்ளியில் அமையும் கோணச் சோடி எது?"
      ),
      plan: bilingual(
        "Use right angles at A and B and the vertically opposite angles at O to prove similarity. Then match AO with BO and AQ with BP.",
        "A, B ஆகியவற்றிலுள்ள செங்கோணங்களையும் O-இல் உள்ள குத்தெதிர்க் கோணங்களையும் பயன்படுத்தி வடிவொத்த தன்மையை நிறுவுக. பிறகு AO-ஐ BO உடனும் AQ-ஐ BP உடனும் பொருத்துக."
      ),
      verify: bilingual(
        "Along the same straight line QOP, the height changes per horizontal unit have equal magnitudes to either side of O. The right side gives 9/6 = 3/2, so the left height is 10 × 3/2 = 15 cm.",
        "ஒரே நேர்க்கோடான QOP-இல் O-வின் இருபுறமும் கிடைமட்ட ஓர் அலகுக்குரிய உயர மாற்றங்களின் தனி மதிப்புகள் சமம். ஒரு பக்கத்தில் அது 9/6 = 3/2. எனவே மற்ற பக்கத்தின் உயரம் 10 × 3/2 = 15 செ.மீ."
      ),
      stages: [
        stage([0,1], 1, "Prove angle–angle similarity", "கோணம்–கோணம் வடிவொத்த தன்மையை நிறுவுதல்"),
        stage([2], 1, "Calculate the corresponding perpendicular", "ஒத்த செங்குத்தின் நீளத்தைக் கணக்கிடுதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`\frac{10}{6}=\frac{AQ}{9}\implies AQ=15\text{ செ.மீ.}`, "10/6 = AQ/9. எனவே AQ = 15 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`AQ=15\text{ cm }`, "AQ = 15 cm."),
        ta: display(String.raw`AQ=15\text{ செ.மீ. }`, "AQ = 15 செ.மீ.")
      },
      historicalMarks: 2
    },
    'c10-4-example-4-7': {
      understand: bilingual(
        "What linear scale factor links the perimeters and the corresponding sides?",
        "சுற்றளவுகளையும் ஒத்த பக்கங்களையும் இணைக்கும் அளவுக் காரணி எது?"
      ),
      plan: bilingual(
        "Take the ratio 36/24 of the perimeters in the order ABC to PQR. Use that same ratio for AB to PQ.",
        "ABC முதல் PQR என்ற வரிசையில் சுற்றளவுகளின் விகிதம் 36/24-ஐக் காண்க. அதே விகிதத்தை AB-க்கும் PQ-க்கும் பயன்படுத்துக."
      ),
      verify: bilingual(
        "In PQR, the two other sides have total length 24 − 10 = 14 cm. Scaling that total by 3/2 gives 21 cm in ABC, leaving 36 − 21 = 15 cm for AB.",
        "PQR-இல் மற்ற இரு பக்கங்களின் மொத்த நீளம் 24 − 10 = 14 செ.மீ. அதை 3/2-ஆல் பெருக்க ABC-இல் 21 செ.மீ. கிடைக்கும். எனவே AB-க்கு 36 − 21 = 15 செ.மீ. எஞ்சுகிறது."
      ),
      stages: [
        stage([0,1], 1, "Find the scale factor from the perimeters", "சுற்றளவுகளிலிருந்து அளவுக் காரணியைக் காணுதல்"),
        stage([2], 1, "Apply the scale factor to PQ", "PQ-க்கு அளவுக் காரணியைப் பயன்படுத்துதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\frac{AB}{PQ}=\frac{\text{ABC-இன் சுற்றளவு}}{\text{PQR-இன் சுற்றளவு}}=\frac{36}{24}`, "AB/PQ என்பது சுற்றளவுகளின் விகிதம் 36/24.")},
        2: {mathTa: display(String.raw`\frac{AB}{10}=\frac{36}{24}\implies AB=15\text{ செ.மீ.}`, "AB/10 = 36/24. எனவே AB = 15 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`AB=15\text{ cm }`, "AB = 15 cm."),
        ta: display(String.raw`AB=15\text{ செ.மீ. }`, "AB = 15 செ.மீ.")
      }
    },
    'c10-4-example-4-8': {
      understand: bilingual(
        "How do the base and its corresponding altitude both change from ABC to DEF?",
        "ABC-இலிருந்து DEF-க்கு மாறும்போது அடிப்பக்கமும் அதற்குரிய உயரமும் எவ்வாறு மாறுகின்றன?"
      ),
      plan: bilingual(
        "Use the ratio of corresponding sides BC and EF. Square that ratio for the two areas, then solve using the known area of ABC.",
        "ஒத்த பக்கங்களான BC, EF ஆகியவற்றின் விகிதத்தைப் பயன்படுத்துக. இரு பரப்பளவுகளுக்காக அந்த விகிதத்தை வர்க்கம் செய்து, ABC-இன் பரப்பளவைக் கொண்டு விடையைக் காண்க."
      ),
      verify: bilingual(
        "The altitude to BC in ABC is 2 × 54/3 = 36 cm. The corresponding altitude in DEF is 48 cm, so its area is 4 × 48/2 = 96 cm².",
        "ABC-இல் BC-க்கு உரிய உயரம் 2 × 54/3 = 36 செ.மீ. DEF-இல் ஒத்த உயரம் 48 செ.மீ. எனவே அதன் பரப்பளவு 4 × 48/2 = 96 ச.செ.மீ."
      ),
      stages: [
        stage([0,1], 1, "Set up the ratio of areas", "பரப்பளவுகளின் விகிதத்தை அமைத்தல்"),
        stage([2], 1, "Calculate the unknown area", "தெரியாத பரப்பளவைக் கணக்கிடுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\frac{\text{ABC-இன் பரப்பளவு}}{\text{DEF-இன் பரப்பளவு}}=\frac{BC^2}{EF^2}`, "ABC, DEF பரப்பளவுகளின் விகிதம் BC²/EF².")},
        1: {mathTa: display(String.raw`\frac{54}{\text{DEF-இன் பரப்பளவு}}=\frac{3^2}{4^2}=\frac9{16}`, "54-க்கும் DEF-இன் பரப்பளவுக்கும் உள்ள விகிதம் 9/16.")},
        2: {mathTa: display(String.raw`\text{DEF-இன் பரப்பளவு}=\frac{16\times54}{9}=96\text{ ச.செ.மீ.}`, "DEF-இன் பரப்பளவு = 16 × 54/9 = 96 ச.செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`A_{\triangle DEF}=96\text{ cm }^2`, "Area of △DEF = 96 cm²."),
        ta: display(String.raw`A_{\triangle DEF}=96\text{ ச.செ.மீ. }`, "DEF முக்கோணத்தின் பரப்பளவு 96 ச.செ.மீ.")
      },
      historicalMarks: 2
    },
    'c10-4-example-4-9': {
      understand: bilingual(
        "What do CL and LA represent, and why does their sum equal the pole separation?",
        "CL, LA எதைக் குறிக்கின்றன? அவற்றின் கூடுதல் ஏன் கம்பங்களுக்கு இடையிலான தூரத்துக்குச் சமம்?"
      ),
      plan: bilingual(
        "Drop OL to the ground. On each side, use a pair of right triangles with a second shared angle to express CL or LA in terms of the crossing height. Add and cancel the separation p.",
        "O-இலிருந்து தரைக்கு OL என்ற செங்குத்தை வரைக. ஒவ்வொரு பக்கத்திலும் மற்றொரு பொதுக் கோணமுள்ள இரு செங்கோண முக்கோணங்களைப் பயன்படுத்தி CL அல்லது LA-ஐச் சந்திப்பு உயரத்தைக் கொண்டு எழுதுக. பின்னர் கூட்டி இடைத்தூரம் p-ஐ நீக்குக."
      ),
      verify: bilingual(
        "Place the feet at horizontal coordinates 0 and p, with heights b and a respectively. The crossing lines have heights at/p and b(1 − t/p) at coordinate t. Equating them gives t = bp/(a + b) and crossing height ab/(a + b).",
        "அடிகளை கிடைமட்ட ஆயத்தொலைவுகள் 0, p ஆகியவற்றில் கொள்க. அவற்றின் உயரங்கள் முறையே b, a. t என்ற இடத்தில் வெட்டும் கோடுகளின் உயரங்கள் at/p, b(1 − t/p). அவற்றைச் சமப்படுத்த t = bp/(a + b), சந்திப்பு உயரம் ab/(a + b) கிடைக்கிறது."
      ),
      stages: [
        stage([0,1], 1, "Define the perpendicular height and ground segments", "செங்குத்து உயரத்தையும் தரைக் கோட்டுத்துண்டுகளையும் குறித்தல்"),
        stage([2], 1, "Relate the first ground segment to the height", "முதல் தரைக் கோட்டுத்துண்டை உயரத்துடன் தொடர்புபடுத்துதல்"),
        stage([3], 1, "Relate the second ground segment to the height", "இரண்டாம் தரைக் கோட்டுத்துண்டை உயரத்துடன் தொடர்புபடுத்துதல்"),
        stage([4], 2, "Eliminate the pole separation", "கம்பங்களுக்கு இடையிலான தூரத்தை நீக்குதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`\frac{CA}{CL}=\frac{AB}{LO}\implies\frac{p}{x}=\frac{a}{h}\implies x=\frac{ph}{a}\quad(1)`, "p/x = a/h எனில் x = ph/a.")},
        3: {mathTa: display(String.raw`\frac{AL}{AC}=\frac{OL}{DC}\implies\frac{y}{p}=\frac{h}{b}\implies y=\frac{ph}{b}\quad(2)`, "y/p = h/b எனில் y = ph/b.")},
        4: {mathTa: display(String.raw`\begin{aligned}x+y&=\frac{ph}{a}+\frac{ph}{b}\\p&=ph\left(\frac1a+\frac1b\right)\\h&=\frac{ab}{a+b}\text{ மீ.}\end{aligned}`, "x + y = p. எனவே h = ab/(a + b) மீ.")}
      },
      answerMath: {
        en: display(String.raw`h=\frac{ab}{a+b}\text{ m }`, "The crossing height is ab/(a + b) metres."),
        ta: display(String.raw`h=\frac{ab}{a+b}\text{ மீ. }`, "சந்திப்பு உயரம் ab/(a + b) மீட்டர்.")
      },
      historicalMarks: 5
    },
    'c10-4-example-4-10': {
      understand: bilingual(
        "Why are five equal compass steps needed, and why does the parallel start at the third step?",
        "கவராயால் ஏன் ஐந்து சம இடைவெளிகள் தேவை? இணைகோடு ஏன் மூன்றாவது குறியிலிருந்து தொடங்குகிறது?"
      ),
      plan: bilingual(
        "Draw an acute ray from Q on the other side of QR from P. Mark five equal steps, connect Q₅ to R, and copy its angle at Q₃ to locate R′. Then copy the angle of RP at R′ to locate P′ on QP.",
        "QR-இன் P இல்லாத மறுபுறத்தில் Q-இலிருந்து குறுங்கோணம் அமைக்கும் கதிரை வரைக. ஐந்து சம இடைவெளிகளைக் குறித்து, Q₅-ஐ R உடன் இணைக்கவும். அதன் கோணத்தை Q₃-இல் நகலெடுத்து R′-ஐக் காண்க. RP அமைக்கும் கோணத்தை R′-இல் நகலெடுத்து QP மீது P′-ஐக் காண்க."
      ),
      verify: bilingual(
        "The first parallel gives QR′/QR = QQ₃/QQ₅ = 3/5. The second parallel makes the smaller triangle a dilation about Q, so QP′/QP and P′R′/PR have the same ratio.",
        "முதல் இணைகோட்டால் QR′/QR = QQ₃/QQ₅ = 3/5. இரண்டாம் இணைகோட்டால் சிறிய முக்கோணம் Q-ஐ மையமாகக் கொண்ட அளவு மாற்றமாக அமைகிறது. எனவே QP′/QP, P′R′/PR ஆகியவையும் அதே விகிதத்தில் அமையும்."
      ),
      stages: [
        stage([0,1], 2, "Draw the base triangle and mark five equal steps", "அடிப்படை முக்கோணத்தை வரைந்து ஐந்து சம இடைவெளிகளைக் குறித்தல்"),
        stage([2], 3, "Draw the two parallels and complete the triangle", "இரு இணைகோடுகளை வரைந்து முக்கோணத்தை நிறைவு செய்தல்"),
        stage([3], 3, "Prove the required scale factor", "தேவையான அளவுக் காரணியை நிறுவுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\frac35<1,\qquad\triangle P'QR'\sim\triangle PQR`, "அளவுக் காரணி 3/5 என்பது 1-ஐ விடச் சிறியது. P′QR′, PQR வடிவொத்தவை.")},
        2: {mathTa: display(String.raw`\begin{aligned}Q_3R'&\parallel Q_5R,\quad R'P'\parallel RP\\\frac{QR'}{QR}&=\frac{QP'}{QP}=\frac{P'R'}{PR}=\frac35\end{aligned}`, "Q₃R′ ∥ Q₅R, R′P′ ∥ RP. மூன்று ஒத்த பக்கங்களின் விகிதமும் 3/5.")}
      },
      answerMath: {
        en: display(String.raw`\triangle P'QR'\sim\triangle PQR,\quad\frac{QR'}{QR}=\frac35`, "△P′QR′ is similar to △PQR with scale factor 3/5."),
        ta: display(String.raw`\triangle P'QR'\sim\triangle PQR,\quad\frac{QR'}{QR}=\frac35`, "△P′QR′, △PQR-க்கு வடிவொத்தது. அளவுக் காரணி 3/5.")
      },
      historicalMarks: 8
    },
    'c10-4-example-4-12': {
      understand: bilingual(
        "Which expressions represent the two pieces of AB and the two pieces of AC?",
        "AB, AC ஆகிய இரு பக்கங்களின் துண்டுகளை எந்தக் கோவைகள் குறிக்கின்றன?"
      ),
      plan: bilingual(
        "Use DE ∥ BC to equate AD/DB and AE/EC. Solve the equation, then add the resulting segment lengths along each side.",
        "DE ∥ BC என்பதால் AD/DB, AE/EC ஆகியவற்றைச் சமப்படுத்துக. சமன்பாட்டைத் தீர்த்து, ஒவ்வொரு பக்கத்திலுள்ள துண்டுகளின் நீளங்களையும் கூட்டுக."
      ),
      verify: bilingual(
        "At x = 4 all the lengths are positive. The whole-side fractions AD/AB = 4/6 and AE/AC = 6/9 are both 2/3, confirming the same position on each side.",
        "x = 4 எனில் அனைத்து நீளங்களும் மிகை. முழுப் பக்க விகிதங்களான AD/AB = 4/6, AE/AC = 6/9 இரண்டும் 2/3. எனவே இரு பக்கங்களிலும் அதே விகிதத்தில் புள்ளிகள் அமைந்துள்ளன."
      ),
      stages: [
        stage([0,1], 1, "Set up and solve the proportion", "விகிதசமத்தை அமைத்துத் தீர்த்தல்"),
        stage([2,3], 1, "Find both complete side lengths", "இரு முழுப் பக்க நீளங்களையும் காணுதல்")
      ]
    },
    'c10-4-example-4-13': {
      understand: bilingual(
        "Which given lengths are entire sides, and which are the parts measured from A?",
        "கொடுக்கப்பட்ட நீளங்களில் எவை முழுப் பக்கங்கள்? எவை A-இலிருந்து அளந்த துண்டுகள்?"
      ),
      plan: bilingual(
        "Subtract AD from AB and AE from AC. Compare the two ratios of pieces and use the converse of the basic proportionality theorem.",
        "AB-லிருந்து AD-ஐயும் AC-லிருந்து AE-ஐயும் கழிக்கவும். இரு துண்டு விகிதங்களையும் ஒப்பிட்டு அடிப்படை விகிதசமத் தேற்றத்தின் மறுதலையைப் பயன்படுத்துக."
      ),
      verify: bilingual(
        "Because AD is one quarter of AB and AE is one quarter of AC, a dilation of scale 1/4 centred at A takes B to D and C to E. This also proves the lines parallel.",
        "AD என்பது AB-இன் நான்கில் ஒரு பங்கு, AE என்பது AC-இன் நான்கில் ஒரு பங்கு. A-ஐ மையமாகக் கொண்ட 1/4 அளவு மாற்றம் B-ஐ D-க்கும் C-ஐ E-க்கும் எடுத்துச் செல்கிறது. இதனாலும் கோடுகள் இணையானவை என நிறுவலாம்."
      ),
      stages: [
        stage([0,1], 1, "Find the remaining segment lengths", "மீதிக் கோட்டுத்துண்டுகளின் நீளங்களைக் காணுதல்"),
        stage([2,3], 1, "Compare the ratios and conclude parallelism", "விகிதங்களை ஒப்பிட்டு இணைத்தன்மையை நிறுவுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`DB=AB-AD,\quad EC=AC-AE,\quad \frac{AD}{DB}\overset{?}{=}\frac{AE}{EC}`, "DB = AB − AD, EC = AC − AE. AD/DB, AE/EC ஆகியவற்றை ஒப்பிடுக.")},
        1: {mathTa: display(String.raw`\begin{aligned}BD&=5.6-1.4=4.2\text{ செ.மீ.}\\EC&=7.2-1.8=5.4\text{ செ.மீ.}\end{aligned}`, "BD = 4.2 செ.மீ., EC = 5.4 செ.மீ.")}
      },
      historicalMarks: 2
    },
    'c10-4-example-4-14': {
      understand: bilingual(
        "Which two triangles share the divided side BA?",
        "BA என்ற பிரிக்கப்பட்ட பக்கத்தைப் பொதுவாகக் கொண்ட இரு முக்கோணங்கள் எவை?"
      ),
      plan: bilingual(
        "In BPA, apply proportionality using DC ∥ AP. In BCA, apply it using DE ∥ AC. Compare the ratios that both equal BD/DA.",
        "BPA-இல் DC ∥ AP என்பதைப் பயன்படுத்தி விகிதசமத்தை எழுதுக. BCA-இல் DE ∥ AC என்பதைப் பயன்படுத்துக. BD/DA-க்குச் சமமான இரு விகிதங்களையும் ஒப்பிடுக."
      ),
      verify: bilingual(
        "Let k = BD/BA. The two parallel configurations give BC = k·BP and BE = k·BC. Each desired part-to-remainder ratio is therefore k/(1 − k).",
        "k = BD/BA என்க. இரு இணைகோடு அமைப்புகளால் BC = k·BP, BE = k·BC. எனவே கேட்கப்பட்ட இரு பகுதி–மீதிப் பகுதி விகிதங்களும் k/(1 − k)."
      ),
      stages: [
        stage([0,1], 1, "Apply proportionality in triangle BPA", "BPA முக்கோணத்தில் விகிதசமத்தைப் பயன்படுத்துதல்"),
        stage([2,3], 1, "Apply proportionality in triangle BCA and combine", "BCA முக்கோணத்தில் விகிதசமத்தைப் பயன்படுத்தி முடிவுகளை இணைத்தல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\frac{BC}{CP}=\frac{BD}{DA}=\frac{BE}{EC}`, "BC/CP, BE/EC ஆகிய இரு விகிதங்களும் BD/DA-க்குச் சமம்.")},
        1: {mathTa: display(String.raw`\frac{BC}{CP}=\frac{BD}{DA}\quad(1)`, "BC/CP = BD/DA (1).")},
        2: {mathTa: display(String.raw`\frac{BE}{EC}=\frac{BD}{DA}\quad(2)`, "BE/EC = BD/DA (2).")}
      }
    },
    'c10-4-example-4-15': {
      understand: bilingual(
        "Which base segment pairs with AB in the angle-bisector theorem?",
        "கோண இருசமவெட்டித் தேற்றத்தில் AB-க்கு ஒத்த அடிப்பக்கத் துண்டு எது?"
      ),
      plan: bilingual(
        "Match BD with AB and DC with AC. Insert the three known lengths in BD/DC = AB/AC and solve.",
        "BD-ஐ AB உடனும் DC-ஐ AC உடனும் பொருத்துக. தெரிந்த மூன்று நீளங்களை BD/DC = AB/AC-இல் பிரதியிட்டுத் தீர்க்கவும்."
      ),
      verify: bilingual(
        "The two triangles ABD and ACD have the same altitude to BC, so their area ratio is 4/3. Their angles at A are equal and AD is shared, so comparing areas also gives AB/AC = 4/3.",
        "ABD, ACD ஆகியவற்றுக்கு BC மீது ஒரே உயரம் இருப்பதால் அவற்றின் பரப்பளவு விகிதம் 4/3. A-இல் அவற்றின் கோணங்கள் சமம், AD பொது. எனவே பரப்பளவுகளை ஒப்பிட்டாலும் AB/AC = 4/3 கிடைக்கிறது."
      ),
      stages: [
        stage([0,1], 1, "Match the angle-bisector ratios", "கோண இருசமவெட்டியின் விகிதங்களைப் பொருத்துதல்"),
        stage([2], 1, "Calculate AC", "AC-ஐக் கணக்கிடுதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`\frac43=\frac6{AC}\implies AC=\frac{18}4=4.5\text{ செ.மீ.}`, "4/3 = 6/AC. எனவே AC = 4.5 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`AC=4.5\text{ cm}`, "AC = 4.5 cm."),
        ta: display(String.raw`AC=4.5\text{ செ.மீ.}`, "AC = 4.5 செ.மீ.")
      },
      historicalMarks: 2
    },
    'c10-4-example-4-16': {
      understand: bilingual(
        "How must BD and DC add up, and in what ratio must they divide the base?",
        "BD, DC ஆகியவற்றின் கூடுதல் என்ன? அவை அடிப்பக்கத்தை எந்த விகிதத்தில் பிரிக்க வேண்டும்?"
      ),
      plan: bilingual(
        "Write BD = x and DC = 6 − x. Apply the angle-bisector theorem with sides 10 and 14, then solve for both base pieces.",
        "BD = x, DC = 6 − x என எழுதுக. 10, 14 என்ற பக்கங்களுடன் கோண இருசமவெட்டித் தேற்றத்தைப் பயன்படுத்தி இரு அடிப்பக்கத் துண்டுகளையும் காண்க."
      ),
      verify: bilingual(
        "The ratio 10:14 reduces to 5:7. Splitting 6 cm into twelve equal units gives 0.5 cm per unit, so the base pieces are 2.5 and 3.5 cm.",
        "10:14 என்ற விகிதம் 5:7 ஆகச் சுருங்குகிறது. 6 செ.மீ.-ஐ பன்னிரண்டு சம பங்குகளாகப் பிரிக்க ஒவ்வொரு பங்கும் 0.5 செ.மீ. எனவே துண்டுகள் 2.5, 3.5 செ.மீ."
      ),
      stages: [
        stage([0,1], 1, "Set up the ratio and the base partition", "விகிதத்தையும் அடிப்பக்கப் பிரிவையும் அமைத்தல்"),
        stage([2], 1, "Find both base segments", "இரு அடிப்பக்கத் துண்டுகளையும் காணுதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`\begin{aligned}5(6-x)&=7x\implies 12x=30\\BD&=2.5\text{ செ.மீ.},\quad DC=3.5\text{ செ.மீ.}\end{aligned}`, "5(6 − x) = 7x. எனவே BD = 2.5 செ.மீ., DC = 3.5 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`BD=2.5\text{ cm},\quad DC=3.5\text{ cm}`, "BD = 2.5 cm and DC = 3.5 cm."),
        ta: display(String.raw`BD=2.5\text{ செ.மீ.},\quad DC=3.5\text{ செ.மீ.}`, "BD = 2.5 செ.மீ., DC = 3.5 செ.மீ.")
      },
      historicalMarks: 2
    },
    'c10-4-example-4-17': {
      understand: bilingual(
        "What locus gives a 60° angle on chord PQ, and what locus fixes the median from R?",
        "PQ நாணுக்கு எதிரே 60° கோணத்தை எந்தப் புள்ளிகளின் நியமப்பாதை தருகிறது? R-இன் நடுக்கோட்டு நீளத்தை எந்த நியமப்பாதை நிர்ணயிக்கிறது?"
      ),
      plan: bilingual(
        "Use the 60° tangent at P and the perpendicular bisector of PQ to generate the angle locus. Intersect its major arc with the radius 5.8 cm circle at G, then drop a perpendicular to the line PQ.",
        "P-இல் 60° தொடுகோட்டையும் PQ-இன் செங்குத்து இருசமவெட்டியையும் கொண்டு கோணத்திற்கான வட்டத்தை அமைக்கவும். G-ஐ மையமாகக் கொண்ட 5.8 செ.மீ. ஆர வட்டத்தால் அதன் பெருவில்லை வெட்டி, கிடைக்கும் முனையிலிருந்து PQ கோட்டுக்குச் செங்குத்து வரைக."
      ),
      verify: bilingual(
        "The circumcentre is 4/√3 cm above G. Subtracting the two circle equations gives the altitude (5.8² − 4²)√3/8 ≈ 3.82 cm. The left-hand solution has its foot beyond P.",
        "சுற்றுவட்ட மையம் G-க்கு மேலே 4/√3 செ.மீ. உள்ளது. இரு வட்டச் சமன்பாடுகளையும் கழிக்க உயரம் (5.8² − 4²)√3/8 ≈ 3.82 செ.மீ. கிடைக்கிறது. இடப்புறத் தீர்வின் செங்குத்து அடி P-க்கு அப்பால் அமைகிறது."
      ),
      stages: [
        stage([0,1], 1, "Construct the circle for the given angle", "கொடுக்கப்பட்ட கோணத்திற்கான வட்டத்தை வரைதல்"),
        stage([2], 1, "Locate a vertex and measure the altitude", "முனையைக் கண்டு உயரத்தை அளத்தல்"),
        stage([3], 1, "Check the measured altitude analytically", "அளந்த உயரத்தைக் கணக்கால் சரிபார்த்தல்")
      ],
      working: {
        0: {mathTa: display(String.raw`PQ=8\text{ செ.மீ.},\quad \angle R=60^\circ,\quad RG=5.8\text{ செ.மீ.}`, "PQ = 8 செ.மீ., ∠R = 60°, RG = 5.8 செ.மீ.")},
        1: {mathTa: display(String.raw`\begin{aligned}\angle QPE&=60^\circ,\quad PF\perp PE\\OG&\perp PQ,\quad PG=GQ=4\text{ செ.மீ.}\end{aligned}`, "∠QPE = 60°, PF ⟂ PE, OG ⟂ PQ, PG = GQ = 4 செ.மீ.")},
        2: {mathTa: display(String.raw`GR=5.8\text{ செ.மீ.},\quad RM\perp PQ,\quad RM\approx3.8\text{ செ.மீ.}`, "GR = 5.8 செ.மீ., RM ⟂ PQ, RM ≈ 3.8 செ.மீ.")},
        3: {mathTa: display(String.raw`RM=\frac{(5.8^2-4^2)\sqrt3}{8}\approx3.82\text{ செ.மீ.}`, "RM = (5.8² − 4²)√3/8 ≈ 3.82 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`RM\approx3.8\text{ cm}`, "The constructed altitude RM is approximately 3.8 cm."),
        ta: display(String.raw`RM\approx3.8\text{ செ.மீ.}`, "வரைந்த உயரம் RM சுமார் 3.8 செ.மீ.")
      }
    },
    'c10-4-example-4-18': {
      understand: bilingual(
        "What curve fixes the vertex angle, and what line fixes a distance of 4.2 cm from QR?",
        "எந்த வளைவு உச்சிக் கோணத்தை நிர்ணயிக்கிறது? QR-இலிருந்து 4.2 செ.மீ. தூரத்தை எந்தக் கோடு நிர்ணயிக்கிறது?"
      ),
      plan: bilingual(
        "Construct the circle whose tangent at Q makes 30° with QR. Mark a point 4.2 cm from the base on its perpendicular bisector and draw a parallel through it to cut the major arc.",
        "Q-இல் QR உடன் 30° அமைக்கும் தொடுகோட்டுக்குரிய வட்டத்தை வரைக. அடிப்பக்கத்தின் செங்குத்து இருசமவெட்டியில் அடிப்பக்கத்திலிருந்து 4.2 செ.மீ. தூரத்தில் ஒரு புள்ளியைக் குறிக்கவும். அதன் வழியாக இணைகோடு வரைந்து பெருவில்லில் வெட்டவும்."
      ),
      verify: bilingual(
        "The circle centre lies 5√3/2 cm from the base and its radius is 5 cm. The 4.2 cm line is less than one radius from the centre and lies above the base, so it cuts the major arc in two points.",
        "வட்ட மையம் அடிப்பக்கத்திலிருந்து 5√3/2 செ.மீ. தூரத்தில் உள்ளது. ஆரம் 5 செ.மீ. 4.2 செ.மீ. உயரத்திலுள்ள இணைகோடு மையத்திலிருந்து ஓர் ஆரத்தை விடக் குறைந்த தூரத்தில், அடிப்பக்கத்துக்கு மேலே உள்ளது. எனவே அது பெருவில்லை இரு புள்ளிகளில் வெட்டும்."
      ),
      stages: [
        stage([0,1], 1, "Construct the circle for the 30° angle", "30° கோணத்திற்கான வட்டத்தை வரைதல்"),
        stage([2], 1, "Use the altitude line to locate the vertex", "உயரத்திற்குரிய இணைகோட்டைக் கொண்டு முனையைக் காணுதல்"),
        stage([3], 1, "Justify both possible triangles", "இரு முக்கோணத் தீர்வுகளையும் நிறுவுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`QR=5\text{ செ.மீ.},\quad \angle P=30^\circ,\quad GM=4.2\text{ செ.மீ.}`, "QR = 5 செ.மீ., ∠P = 30°, GM = 4.2 செ.மீ.")},
        1: {mathTa: display(String.raw`\begin{aligned}\angle RQE&=30^\circ,\quad QF\perp QE\\XY&\perp QR,\quad QG=GR=2.5\text{ செ.மீ.}\end{aligned}`, "∠RQE = 30°, QF ⟂ QE, XY ⟂ QR, QG = GR = 2.5 செ.மீ.")},
        2: {mathTa: display(String.raw`GM=4.2\text{ செ.மீ.},\quad AB\parallel QR\implies\text{உயரம் }4.2\text{ செ.மீ.}`, "GM = 4.2 செ.மீ., AB ∥ QR. எனவே உயரம் 4.2 செ.மீ.")},
        3: {mathTa: display(String.raw`\angle QPR=\angle QSR=30^\circ,\quad h=GM=4.2\text{ செ.மீ.}`, "∠QPR = ∠QSR = 30°, h = GM = 4.2 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`\begin{aligned} QR&=5\text{ cm},\quad\angle P=30^\circ\\h&=4.2\text{ cm}\end{aligned}`, "In the constructed triangle, QR = 5 cm, ∠P = 30°, and the altitude is 4.2 cm."),
        ta: display(String.raw`\begin{aligned} QR&=5\text{ செ.மீ.},\quad\angle P=30^\circ\\h&=4.2\text{ செ.மீ.}\end{aligned}`, "வரைந்த முக்கோணத்தில் QR = 5 செ.மீ., ∠P = 30°, உயரம் 4.2 செ.மீ.")
      }
    },
    'c10-4-example-4-19': {
      understand: bilingual(
        "Where must D lie on BC, and what does the midpoint of the minor arc BC tell you about the angle bisector?",
        "BC மீது D எங்கு அமைய வேண்டும்? சிறுவில் BC-இன் நடுப்புள்ளி கோண இருசமவெட்டியைப் பற்றி என்ன காட்டுகிறது?"
      ),
      plan: bilingual(
        "Construct the 60° angle locus on chord BC, then mark D at 6 cm from B. Draw from the minor-arc midpoint I through D to the major arc at A. Join AB and AC.",
        "BC நாணுக்கு எதிரே 60° அமையும் வட்டத்தை வரைக. B-இலிருந்து 6 செ.மீ. தொலைவில் D-ஐக் குறிக்கவும். சிறுவில்லின் நடுப்புள்ளி I-லிருந்து D வழியே கோடு வரைந்து பெருவில்லை A-இல் வெட்டுக. AB, AC ஆகியவற்றை இணைக்கவும்."
      ),
      verify: bilingual(
        "The required ratio is BD/DC = 3. An independent check uses the cosine rule at 60° with AC = u and AB = 3u. It gives 64 = 7u², so the constructed sides should measure about 3.02 cm and 9.07 cm respectively.",
        "தேவையான விகிதம் BD/DC = 3. AC = u, AB = 3u எனக் கொண்டு 60° கோணத்துக்குக் கொசைன் விதியைப் பயன்படுத்தினால் 64 = 7u². எனவே வரைந்த AC, AB நீளங்கள் முறையே சுமார் 3.02 செ.மீ., 9.07 செ.மீ. அமைய வேண்டும்."
      ),
      stages: [
        stage([0,1], 3, "Construct the 60° angle locus", "60° கோணத்திற்கான நியமப்பாதையை வரைதல்"),
        stage([2], 3, "Mark the base point and find the third vertex", "அடிப்பக்கப் புள்ளியைக் குறித்து மூன்றாவது முனையைக் காணுதல்"),
        stage([3], 2, "Prove that AD bisects the angle", "AD கோணத்தை இருசமமாகப் பிரிப்பதை நிறுவுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`BC=8\text{ செ.மீ.},\quad \angle A=60^\circ,\quad BD=6\text{ செ.மீ.}`, "BC = 8 செ.மீ., ∠A = 60°, BD = 6 செ.மீ.")},
        1: {mathTa: display(String.raw`\begin{aligned}\angle CBE&=60^\circ,\quad BF\perp BE\\OG&\perp BC,\quad BG=GC=4\text{ செ.மீ.}\end{aligned}`, "∠CBE = 60°, BF ⟂ BE, OG ⟂ BC, BG = GC = 4 செ.மீ.")},
        2: {mathTa: display(String.raw`BD=6\text{ செ.மீ.},\quad\overgroup{BI}=\overgroup{IC}\implies\angle BAI=\angle CAI=30^\circ`, "BD = 6 செ.மீ., வில் BI = வில் IC. எனவே ∠BAI = ∠CAI = 30°.")}
      },
      answerMath: {
        en: display(String.raw`\begin{gathered}BC=8\text{ cm},\quad BD=6\text{ cm}\\ \angle BAD=\angle DAC=30^\circ\end{gathered}`, "In the constructed triangle, BC = 8 cm, BD = 6 cm and ∠BAD = ∠DAC = 30°."),
        ta: display(String.raw`\begin{gathered}BC=8\text{ செ.மீ.}\\BD=6\text{ செ.மீ.}\\ \angle BAD=\angle DAC=30^\circ\end{gathered}`, "வரைந்த முக்கோணத்தில் BC = 8 செ.மீ., BD = 6 செ.மீ., ∠BAD = ∠DAC = 30°.")
      },
      historicalMarks: 8
    },
    'c10-4-example-4-20': {
      understand: bilingual(
        "Which length is the distance already crawled, and which length is still between the insect and the foot?",
        "பூச்சி ஏற்கெனவே நகர்ந்த தூரம் எது? பூச்சிக்கும் கம்பத்தின் அடிக்கும் இடையே எஞ்சிய தூரம் எது?"
      ),
      plan: bilingual(
        "Let x be the distance crawled and also the hypotenuse from the insect to the top. The remaining ground distance is 8 − x. Apply Pythagoras and then find that remaining distance.",
        "x என்பது பூச்சி நகர்ந்த தூரம்; அதுவே பூச்சியிலிருந்து உச்சி வரையிலான கர்ணம். எஞ்சிய தரைத்தூரம் 8 − x. பிதாகரஸ் தேற்றத்தைப் பயன்படுத்தி அந்த எஞ்சிய தூரத்தைக் காண்க."
      ),
      verify: bilingual(
        "The sides 1.75, 6 and 6.25 are one quarter of 7, 24 and 25. Since 7² + 24² = 25², the remaining length satisfies the right triangle relation.",
        "1.75, 6, 6.25 ஆகிய பக்கங்கள் 7, 24, 25 ஆகியவற்றின் நான்கில் ஒரு பங்கு. 7² + 24² = 25² என்பதால் எஞ்சிய நீளம் செங்கோண முக்கோண உறவை நிறைவு செய்கிறது."
      ),
      stages: [
        stage([0,1], 1, "Identify the distance moved and the remaining distance", "நகர்ந்த தூரத்தையும் எஞ்சிய தூரத்தையும் கண்டறிதல்"),
        stage([2,3], 1, "Apply Pythagoras and find the distance to the foot", "பிதாகரஸ் தேற்றத்தைப் பயன்படுத்தி அடிக்கான தூரத்தைக் காணுதல்")
      ],
      working: {
        1: {mathTa: display(String.raw`AB=6\text{ மீ.},\quad AC=x\text{ மீ.},\quad BC=(8-x)\text{ மீ.},\quad \angle B=90^\circ`, "AB = 6 மீ., AC = x மீ., BC = (8 − x) மீ., ∠B = 90°.")},
        2: {mathTa: display(String.raw`\begin{aligned}x^2&=6^2+(8-x)^2\\x^2&=36+64-16x+x^2\\16x&=100\implies x=6.25\text{ மீ.}\end{aligned}`, "x² = 6² + (8 − x)², எனவே x = 6.25 மீ.")},
        3: {mathTa: display(String.raw`BC=8-6.25=1.75\text{ மீ.}`, "BC = 8 − 6.25 = 1.75 மீ.")}
      },
      answerMath: {
        en: display(String.raw`BC=1.75\text{ m}`, "BC=1.75 m"),
        ta: display(String.raw`BC=1.75\text{ மீ.}`, "BC=1.75 மீ.")
      }
    },
    'c10-4-example-4-21': {
      understand: bilingual(
        "Which three triangles share a right angle at C, and how do the midpoints halve the two legs?",
        "C-இல் செங்கோணம் கொண்ட மூன்று முக்கோணங்கள் எவை? நடுப்புள்ளிகள் இரு செங்கோணப் பக்கங்களையும் எவ்வாறு இரண்டாகப் பிரிக்கின்றன?"
      ),
      plan: bilingual(
        "Write the three Pythagorean equations. Add the equations for AQ² and BP², and replace the squared half-lengths before comparing with AB².",
        "மூன்று பிதாகரஸ் சமன்பாடுகளை எழுதுக. AQ², BP² ஆகியவற்றின் சமன்பாடுகளைக் கூட்டி, பாதி நீளங்களின் வர்க்கங்களை மாற்றி எழுதி AB² உடன் ஒப்பிடுக."
      ),
      verify: bilingual(
        "Assign coordinates C = (0, 0), A = (a, 0), B = (0, b). The two squared distances are a² + b²/4 and b² + a²/4, which sum to 5(a² + b²)/4.",
        "C = (0, 0), A = (a, 0), B = (0, b) என ஆயத்தொலைவுகள் கொள்க. இரு தூரங்களின் வர்க்கங்கள் a² + b²/4, b² + a²/4 ஆகும். அவற்றின் கூடுதல் 5(a² + b²)/4."
      ),
      stages: [
        stage([0,1], 1, "Write the three Pythagorean equations", "மூன்று பிதாகரஸ் சமன்பாடுகளை எழுதுதல்"),
        stage([2,3], 1, "Use the midpoint lengths to complete the proof", "நடுப்புள்ளி நீளங்களைப் பயன்படுத்தி நிறுவுதலை முடித்தல்")
      ],
      working: {
        1: {mathTa: display(String.raw`\begin{aligned}AQ^2&=AC^2+QC^2\quad(1)\\BP^2&=BC^2+CP^2\quad(2)\\AB^2&=AC^2+BC^2\quad(3)\end{aligned}`, "AQ² = AC² + QC² (1), BP² = BC² + CP² (2), AB² = AC² + BC² (3).")}
      }
    },
    'c10-4-example-4-22': {
      understand: bilingual(
        "Which length is measured along the wall, which along the ground, and which along the ladder?",
        "எந்த நீளம் சுவரிலும், எது தரையிலும், எது ஏணியிலும் அளவிடப்படுகிறது?"
      ),
      plan: bilingual(
        "Model the wall and ground as perpendicular sides of lengths 7 and 4 feet. Find the hypotenuse and express it to one decimal place.",
        "சுவரையும் தரையையும் 7, 4 அடி நீளமுள்ள செங்குத்துப் பக்கங்களாகக் கொள்க. கர்ணத்தின் நீளத்தைக் கண்டு, ஒரு தசம இடம் வரை எழுதுக."
      ),
      verify: bilingual(
        "The squares 8.05² = 64.8025 and 8.1² = 65.61 place √65 above the rounding midpoint and below 8.1. Both rounding to the nearest tenth and taking the next tenth give 8.1 ft.",
        "8.05² = 64.8025, 8.1² = 65.61 என்பதால் √65 என்பது நடு மதிப்பு 8.05-க்கும் 8.1-க்கும் இடையே உள்ளது. அருகிலுள்ள பத்திலொரு இடத்திற்கோ, அடுத்த பத்திலொரு இடத்திற்கோ மாற்றினால் 8.1 அடி கிடைக்கும்."
      ),
      stages: [
        stage([0,1], 1, "Find the hypotenuse", "கர்ணத்தின் நீளத்தைக் காணுதல்"),
        stage([2], 1, "Round to one decimal place", "ஒரு தசம இடத்திற்கு முழுமையாக்குதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`x^2=7^2+4^2=65\implies x=\sqrt{65}\approx8.1\text{ அடி}`, "x = √65 ≈ 8.1 அடி.")},
        2: {mathTa: display(String.raw`8^2<65<8.1^2,\quad \sqrt{65}\approx8.062\approx8.1\text{ அடி}`, "8² < 65 < 8.1². எனவே √65 ≈ 8.062 ≈ 8.1 அடி.")}
      },
      answerMath: {
        en: display(String.raw`x=\sqrt{65}\approx8.1\text{ ft}`, "x=\\sqrt{65}\\approx8.1 ft"),
        ta: display(String.raw`x=\sqrt{65}\approx8.1\text{ அடி}`, "x=\\sqrt{65}\\approx8.1 அடி")
      }
    },
    'c10-4-example-4-23': {
      understand: bilingual(
        "How do westward and northward travel from the same point form the two legs of one right triangle?",
        "ஒரே புள்ளியிலிருந்து மேற்கிலும் வடக்கிலும் பயணிப்பதால் செங்கோண முக்கோணத்தின் இரு பக்கங்கள் எவ்வாறு அமைகின்றன?"
      ),
      plan: bilingual(
        "Multiply each speed by 3/2 hours. Use the resulting perpendicular distances as the legs in Pythagoras, then extract the largest convenient square factor.",
        "ஒவ்வொரு வேகத்தையும் 3/2 மணி நேரத்தால் பெருக்குக. கிடைக்கும் செங்குத்துத் தூரங்களைப் பிதாகரஸ் தேற்றத்தில் பயன்படுத்தி, பொருத்தமான வர்க்கக் காரணியைப் பிரித்தெடுக்கவும்."
      ),
      verify: bilingual(
        "The north and west distances are respectively 5 and 6 multiples of 300 km. The scaled hypotenuse is therefore 300√(5² + 6²) km.",
        "வடக்கு, மேற்குத் தூரங்கள் 300 கி.மீ.-இன் முறையே 5, 6 மடங்குகள். எனவே அளவு மாற்றிய கர்ணம் 300√(5² + 6²) கி.மீ."
      ),
      stages: [
        stage([0,1], 1, "Calculate the two flight distances", "இரு பறப்புத் தூரங்களையும் கணக்கிடுதல்"),
        stage([2], 1, "Find and simplify the distance between the planes", "விமானங்களுக்கு இடைப்பட்ட தூரத்தைக் கண்டு சுருக்குதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`OA=1500\text{ கி.மீ.},\quad OB=1800\text{ கி.மீ.}`, "OA = 1500 கி.மீ., OB = 1800 கி.மீ.")},
        1: {mathTa: display(String.raw`\begin{aligned}OA&=1000\times\frac32=1500\text{ கி.மீ.}\\OB&=1200\times\frac32=1800\text{ கி.மீ.}\end{aligned}`, "வடக்குத் தூரம் 1500 கி.மீ., மேற்குத் தூரம் 1800 கி.மீ.")},
        2: {mathTa: display(String.raw`\begin{aligned}AB^2&=1500^2+1800^2\\&=100^2\times9\times61\\AB&=300\sqrt{61}\text{ கி.மீ.}\end{aligned}`, "AB² = 1500² + 1800² = 100² × 9 × 61. எனவே AB = 300√61 கி.மீ.")}
      },
      answerMath: {
        en: display(String.raw`AB=300\sqrt{61}\text{ km}`, "AB=300\\sqrt{61} km"),
        ta: display(String.raw`AB=300\sqrt{61}\text{ கி.மீ.}`, "AB=300\\sqrt{61} கி.மீ.")
      }
    },
    'c10-4-example-4-24': {
      understand: bilingual(
        "Where is the right angle formed by the radius and the tangent?",
        "ஆரமும் தொடுகோடும் அமைக்கும் செங்கோணம் எங்கு உள்ளது?"
      ),
      plan: bilingual(
        "At the point of contact, the radius is perpendicular to the tangent. Use the distance 5 cm from the centre as the hypotenuse and radius 3 cm as one leg.",
        "தொடுபுள்ளியில் ஆரம் தொடுகோட்டுக்குச் செங்குத்தாகும். மையத்திலிருந்து உள்ள 5 செ.மீ. தூரத்தைக் கர்ணமாகவும் 3 செ.மீ. ஆரத்தை ஒரு பக்கமாகவும் பயன்படுத்துக."
      ),
      verify: bilingual(
        "A tangent of length 4 cm paired with the 3 cm radius gives hypotenuse √(9 + 16) = 5 cm, matching the stated distance.",
        "4 செ.மீ. தொடுகோட்டு நீளமும் 3 செ.மீ. ஆரமும் சேர்ந்து √(9 + 16) = 5 செ.மீ. என்ற கர்ணத்தைத் தருகின்றன. இது கொடுக்கப்பட்ட தூரத்துக்குச் சமம்."
      ),
      stages: [
        stage([0,1], 1, "Identify the right triangle", "செங்கோண முக்கோணத்தைக் கண்டறிதல்"),
        stage([2], 1, "Calculate the tangent length", "தொடுகோட்டின் நீளத்தைக் கணக்கிடுதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`PT^2=OP^2-OT^2=5^2-3^2=16\implies PT=4\text{ செ.மீ.}`, "PT² = 5² − 3² = 16. எனவே PT = 4 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`PT=4\text{ cm}`, "PT=4 cm"),
        ta: display(String.raw`PT=4\text{ செ.மீ.}`, "PT=4 செ.மீ.")
      }
    },
    'c10-4-example-4-25': {
      understand: bilingual(
        "Why must the line through the centre and the tangent intersection pass through the chord midpoint at a right angle?",
        "மையத்தையும் தொடுகோடுகளின் சந்திப்பையும் இணைக்கும் கோடு ஏன் நாணின் நடுப்புள்ளி வழியாகச் செங்குத்தாகச் செல்ல வேண்டும்?"
      ),
      plan: bilingual(
        "Use equal tangents and equal radii to identify the perpendicular bisector OT. Find OR from the half-chord, then combine two Pythagorean equations to find TR and TP.",
        "சம தொடுகோட்டு நீளங்களையும் சம ஆரங்களையும் கொண்டு OT என்ற செங்குத்து இருசமவெட்டியைக் கண்டறிக. அரை நாணிலிருந்து OR-ஐக் காண்க. பிறகு இரு பிதாகரஸ் சமன்பாடுகளை இணைத்து TR, TP ஆகியவற்றைக் காண்க."
      ),
      verify: bilingual(
        "The right triangles OPT and ORP share the angle at O. Hence TP/PR = OP/OR = 5/3, giving TP = 20/3 cm directly.",
        "செங்கோண முக்கோணங்கள் OPT, ORP ஆகியவற்றுக்கு O-இல் கோணம் பொது. எனவே TP/PR = OP/OR = 5/3. இதிலிருந்து TP = 20/3 செ.மீ. நேரடியாகக் கிடைக்கிறது."
      ),
      stages: [
        stage([0,1], 1, "Bisect the chord and find OR", "நாணை இருசமமாகப் பிரித்து OR-ஐக் காணுதல்"),
        stage([2,3], 1, "Use both right triangles to find TP", "இரு செங்கோண முக்கோணங்களைக் கொண்டு TP-ஐக் காணுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`PR=4\text{ செ.மீ.},\quad OR=3\text{ செ.மீ.},\quad (3+y)^2=y^2+4^2+5^2`, "PR = 4 செ.மீ., OR = 3 செ.மீ., (3 + y)² = y² + 4² + 5².")},
        1: {mathTa: display(String.raw`\begin{aligned}PR&=\frac82=4\text{ செ.மீ.}\\ OR^2&=5^2-4^2=9\\ OR&=3\text{ செ.மீ.}\end{aligned}`, "PR = 4 செ.மீ.; OR² = 9 எனவே OR = 3 செ.மீ.")},
        2: {mathTa: display(String.raw`\begin{aligned}OT^2&=TP^2+OP^2\\(3+y)^2&=(y^2+4^2)+5^2\\6y&=32\implies y=\frac{16}{3}\text{ செ.மீ.}\end{aligned}`, "(3 + y)² = y² + 4² + 5². எனவே 6y = 32, y = 16/3 செ.மீ.")},
        3: {mathTa: display(String.raw`TP=\sqrt{\left(\frac{16}{3}\right)^2+4^2}=\frac{20}{3}\text{ செ.மீ.}`, "TP = √[(16/3)² + 4²] = 20/3 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`TP=\frac{20}{3}\text{ cm}`, "TP=\\frac{20}{3} cm"),
        ta: display(String.raw`TP=\frac{20}{3}\text{ செ.மீ.}`, "TP=\\frac{20}{3} செ.மீ.")
      }
    },
    'c10-4-example-4-26': {
      understand: bilingual(
        "Which angle is complementary to the 50° angle between the chord and tangent?",
        "நாணுக்கும் தொடுகோட்டுக்கும் இடையிலுள்ள 50° கோணத்தின் நிரப்புக் கோணம் எது?"
      ),
      plan: bilingual(
        "Use the right angle at P to obtain ∠OPQ. Equal radii make the triangle isosceles, so use its two equal base angles to find the central angle.",
        "P-இல் உள்ள செங்கோணத்தைக் கொண்டு ∠OPQ-ஐக் காண்க. சம ஆரங்களால் முக்கோணம் இருசமபக்கமாகிறது. அதன் இரு சம அடிக்கோணங்களைக் கொண்டு மையக்கோணத்தைக் காண்க."
      ),
      verify: bilingual(
        "The alternate segment theorem gives a 50° inscribed angle on chord PQ on the opposite side of the chord. The corresponding central angle is twice that, or 100°.",
        "மாற்று வட்டத்துண்டுத் தேற்றப்படி, PQ நாணின் மறுபுறத்தில் அது தாங்கும் வட்டக்கோணம் 50°. அதற்கு ஒத்த மையக்கோணம் அதன் இரு மடங்கு, அதாவது 100°."
      ),
      stages: [
        stage([0,1], 1, "Find the angle between the radius and chord", "ஆரத்துக்கும் நாணுக்கும் இடைப்பட்ட கோணத்தைக் காணுதல்"),
        stage([2], 1, "Use the equal radii and angle sum", "சம ஆரங்களையும் கோணக் கூடுதலையும் பயன்படுத்துதல்")
      ]
    },
    'c10-4-example-4-27': {
      understand: bilingual(
        "Which two tangent lengths are equal at each vertex A, B and C?",
        "A, B, C ஆகிய ஒவ்வொரு முனையிலும் எந்த இரு தொடுகோட்டுத் துண்டுகளின் நீளங்கள் சமம்?"
      ),
      plan: bilingual(
        "Use equal tangents from A to find AM, then subtract it from AC to find CM. Transfer lengths from B and C to BC and add them.",
        "A-இலிருந்து வரையப்பட்ட சம தொடுகோடுகளைக் கொண்டு AM-ஐக் காண்க. அதை AC-லிருந்து கழித்து CM-ஐக் காண்க. B, C ஆகியவற்றிலிருந்து BC மீது அமையும் ஒத்த துண்டுகளின் நீளங்களைக் கூட்டுக."
      ),
      verify: bilingual(
        "On each side, add the lengths extending from its two vertices. The three sides are 7, 9 and 10 cm, and their semiperimeter 13 cm equals the sum 3 + 4 + 6 of the three vertex contributions.",
        "ஒவ்வொரு பக்கத்திலும் அதன் இரு முனைகளிலிருந்து அளந்த துண்டுகளைச் சேர்க்கவும். மூன்று பக்கங்கள் 7, 9, 10 செ.மீ. அவற்றின் அரைச்சுற்றளவு 13 செ.மீ. என்பது முனைகளுக்கு உரிய 3 + 4 + 6 என்ற கூடுதலுக்குச் சமம்."
      ),
      stages: [
        stage([0,1], 1, "Match the equal tangents", "சம தொடுகோடுகளைப் பொருத்துதல்"),
        stage([2], 1, "Find both pieces of BC and add", "BC-இன் இரு துண்டுகளையும் கண்டு கூட்டுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\begin{aligned}AM&=AN=3\text{ செ.மீ.}\\BL&=BN=4\text{ செ.மீ.}\\CL&=CM=6\text{ செ.மீ.}\end{aligned}`, "AM = AN = 3 செ.மீ., BL = BN = 4 செ.மீ., CL = CM = 6 செ.மீ.")},
        1: {mathTa: display(String.raw`AN=AM=3\text{ செ.மீ.},\quad BN=BL=4\text{ செ.மீ.}`, "AN = AM = 3 செ.மீ., BN = BL = 4 செ.மீ.")},
        2: {mathTa: display(String.raw`\begin{aligned}CL&=CM=9-3=6\text{ செ.மீ.}\\BC&=4+6=10\text{ செ.மீ.}\end{aligned}`, "CL = CM = 6 செ.மீ., BC = 10 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`BC=10\text{ cm}`, "BC=10 cm"),
        ta: display(String.raw`BC=10\text{ செ.மீ.}`, "BC=10 செ.மீ.")
      },
      historicalMarks: 2
    },
    'c10-4-example-4-11': {
      historicalMarks: 8,
      understand: bilingual(
        'The scale factor compares each new side to its original. Seven-fourths is greater than one, so Q remains fixed while the other vertices are extended along the original rays.',
        'அளவுக் காரணி ஒவ்வொரு புதிய பக்கத்தையும் அதன் அசல் பக்கத்துடன் ஒப்பிடுகிறது. நான்கில் ஏழு பங்கு ஒன்றைவிடப் பெரியது. எனவே Q மாறாமல் மற்ற இரு முனைகளும் அசல் கதிர்களின் வழியே நீட்டிக்கப்படுகின்றன.'
      ),
      plan: bilingual(
        'Make seven equal compass divisions on QX. Link the point corresponding to the denominator, Q₄, to R. The parallel through Q₇ scales the distance from Q on the baseline. Use a second parallel to transfer that scale to the rest of the triangle.',
        'QX கதிரில் கவராயால் ஏழு சம இடைவெளிகளைக் குறிக்கவும். பகுதியைக் குறிக்கும் Q₄-ஐ R-உடன் இணைக்கவும். Q₇ வழி இணைகோடு அடிக்கோட்டில் Q-இலிருந்து உள்ள தொலைவை அளவு மாற்றும். இரண்டாவது இணைகோடு மூலம் அதே அளவு மாற்றத்தை மற்ற பக்கங்களிலும் அமைக்கவும்.'
      ),
      verify: bilingual(
        'On both rays from Q, the new vertex is the original distance plus three-fourths of that distance. The parallel sloping sides give the same angles, so this enlargement has the same shape and correct side scale.',
        'Q-இலிருந்து செல்லும் இரு கதிர்களிலும் புதிய முனையின் தொலைவு என்பது அசல் தொலைவுடன் அதன் நான்கில் மூன்று பங்கைக் கூட்டிய அளவு. இணையான சாய்வுப் பக்கங்கள் சம கோணங்களைத் தருகின்றன. எனவே பெரிதாக்கிய முக்கோணம் அதே வடிவத்தையும் சரியான பக்க அளவுக் காரணியையும் கொண்டுள்ளது.'
      ),
      working: {
        0: {
          en: 'Draw the original triangle. Keep Q fixed and identify the rays to extend.',
          ta: 'அசல் முக்கோணத்தை வரைக. Q-ஐ நிலையாக வைத்து நீட்டிக்க வேண்டிய கதிர்களைக் கண்டறிக.',
          math: display(String.raw`k=\dfrac74>1`, 'k = 7/4 > 1')
        },
        2: {
          math: display(
            String.raw`\begin{aligned}Q_7R'&\parallel Q_4R\\R'P'&\parallel RP\\\dfrac{QR'}{QR}&=\dfrac{QP'}{QP}=\dfrac{P'R'}{PR}=\dfrac74\end{aligned}`,
            'Q₇R′ ∥ Q₄R. R′P′ ∥ RP. QR′/QR = QP′/QP = P′R′/PR = 7/4.'
          )
        }
      },
      answerMath: {
        en: display(String.raw`\triangle P'QR'\sim\triangle PQR,\quad k=\dfrac74`, '△P′QR′ ∼ △PQR. k = 7/4.'),
        ta: display(String.raw`\triangle P'QR'\sim\triangle PQR,\quad k=\dfrac74`, '△P′QR′ ∼ △PQR. k = 7/4.')
      },
      stages: [
        stage([0], 2, 'Draw the reference triangle', 'அசல் முக்கோணத்தை வரைக'),
        stage([1], 2, 'Draw the ray and mark seven equal divisions', 'கதிர் வரைந்து ஏழு சம இடைவெளிகளைக் குறிக்கவும்'),
        stage([2], 4, 'Construct both parallels and justify the scale', 'இரு இணைகோடுகளையும் வரைந்து அளவுக் காரணியை நிறுவுக')
      ]
    }
  };
  Object.assign(window.TriggleG10SocratesChapter4, {
  'c10-4-ex4-2-q1-i': {
    understand: { en: "D and E lie on the two sides from A. The segment DE is parallel to BC, so the sides are split in the same ratio.", ta: "D, E என்பவை A-இலிருந்து செல்லும் இரு பக்கங்களில் உள்ளன. DE, BC-க்கு இணை என்பதால் பக்கங்கள் ஒரே விகிதத்தில் பிரிகின்றன." },
    plan: { en: "Use the proportionality theorem for AE to EC. Split the full 15 cm into seven equal parts and take the three belonging to AE.", ta: "AE, EC ஆகியவற்றுக்கு விகிதசமத் தேற்றத்தைப் பயன்படுத்துக. 15 செ.மீ-ஐ ஏழு சம பங்குகளாகப் பிரித்து AE-க்கு உரிய மூன்றை எடுத்துக்கொள்ளவும்." },
    verify: { en: "The companion length EC is 60/7 cm. Adding it to 45/7 returns 15, and their ratio simplifies to 3:4.", ta: "இணை நீளம் EC என்பது 60/7 செ.மீ. அதை 45/7 உடன் கூட்டினால் 15 கிடைக்கும். அவற்றின் விகிதம் 3:4 ஆகச் சுருங்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Apply the proportionality theorem to both split sides.", "ta": "பிரிக்கப்பட்ட இரு பக்கங்களுக்கும் விகிதசமத் தேற்றத்தைப் பயன்படுத்துக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-4-ex4-2-q1-ii': {
    understand: { en: "All four expressions represent lengths between distinct points, so admissible values of x make all four positive.", ta: "நான்கு கோவைகளும் வேறு புள்ளிகளுக்கிடையேயான நீளங்கள். எனவே பொருந்தும் x மதிப்பு நான்கையும் நேர்மமாக்க வேண்டும்." },
    plan: { en: "Equate the two split-side ratios, cross-multiply with positive denominators and factor. Check each algebraic root against the lengths.", ta: "பிரிபக்கங்களின் இரு விகிதங்களையும் சமப்படுத்துக. நேர்மப் பகுதிகளுடன் குறுக்காகப் பெருக்கிக் காரணிப்படுத்துக. ஒவ்வொரு மூலத்தையும் நீளங்களில் சரிபார்க்கவும்." },
    verify: { en: "At x = 1 the lengths are 1, 2, 1 and 2, giving matching ratios. At x = −1/2, AD is −11, which cannot be a length.", ta: "x = 1 எனில் நீளங்கள் 1, 2, 1, 2. விகிதங்கள் பொருந்துகின்றன. x = −1/2 எனில் AD என்பது −11. அது நீளமாக இருக்க முடியாது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Set up the ratio equality from the parallel segment.", "ta": "இணைக் கோட்டுத்துண்டிலிருந்து விகிதச் சமன்பாட்டை அமைக்கவும்."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-4-ex4-2-q2': {
    understand: { en: "The three parallel segments split both non-parallel sides. PD is the lower piece on AD, and BQ and QC are the two corresponding pieces on BC.", ta: "மூன்று இணைக் கோட்டுத்துண்டுகளும் இணையற்ற இரு பக்கங்களைப் பிரிக்கின்றன. AD-இன் கீழ்ப்பகுதி PD. BC-இல் பொருந்தும் இரண்டு பகுதிகள் BQ, QC." },
    plan: { en: "Intersect the diagonal AC with PQ. Apply the proportionality theorem in the two resulting triangles to match AP:PD with BQ:QC.", ta: "மூலைவிட்டம் AC, PQ-வைச் சந்திக்கட்டும். கிடைக்கும் இரு முக்கோணங்களிலும் விகிதசமத் தேற்றம் கொண்டு AP:PD மற்றும் BQ:QC ஆகியவற்றைப் பொருத்துக." },
    verify: { en: "The lower fraction of BC is 15 out of 50, or three tenths. Applying that fraction to AD = 60 gives the stated PD of 18.", ta: "BC-இன் கீழ்ப்பகுதி 50-இல் 15, அதாவது பத்தில் மூன்று பங்கு. AD = 60-இல் அந்தப் பங்கை எடுத்தால் கொடுக்கப்பட்ட PD = 18 கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Match both side ratios to the ratio on diagonal AC.", "ta": "இரு பக்க விகிதங்களையும் AC மூலைவிட்ட விகிதத்துடன் பொருத்துக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-4-ex4-2-q3': {
    understand: { en: "AB and AC are whole sides. AD and AE are their upper pieces. The claim to prove is that the connecting line is parallel to BC.", ta: "AB, AC ஆகியவை முழுப் பக்கங்கள். AD, AE ஆகியவை அவற்றின் மேற்பகுதிகள். இணைக்கும் கோடு BC-க்கு இணை என்பதை நிறுவ வேண்டும்." },
    plan: { en: "Subtract to obtain DB and EC. If the two split ratios agree, use the converse of the proportionality theorem.", ta: "DB, EC ஆகியவற்றைக் கழித்துக் காண்க. இரு பிரிப்பு விகிதங்களும் சமமெனில் விகிதசமத் தேற்றத்தின் மறுதலையைப் பயன்படுத்துக." },
    verify: { en: "Both AD/AB and AE/AC are two thirds. A dilation about A by that factor maps B to D and C to E, giving the claimed parallel line.", ta: "AD/AB, AE/AC ஆகிய இரண்டும் மூன்றில் இரு பங்கு. A-வை மையமாகக் கொண்டு அதே காரணி விகிதத்தில் சுருக்கினால் B, D-க்கும் C, E-க்கும் செல்கின்றன. எனவே கேட்ட இணைக்கோடு கிடைக்கிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the remaining pieces on AB and AC.", "ta": "AB, AC ஆகியவற்றின் மீதிப் பகுதிகளைக் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-4-ex4-2-q4-i': {
    understand: { en: "P lies on the shared side AC of triangles ABC and ACD. The two parallel segments link that point to Q and R.", ta: "ABC, ACD முக்கோணங்களின் பொதுப் பக்கம் AC-இல் P உள்ளது. இரு இணைக் கோட்டுத்துண்டுகள் அந்தப் புள்ளியை Q, R உடன் இணைக்கின்றன." },
    plan: { en: "Apply similarity from A in each triangle. Identify AQ/AB and AR/AD as the same whole-side scale AP/AC.", ta: "ஒவ்வொரு முக்கோணத்திலும் A-இலிருந்து வடிவொற்றுமையைப் பயன்படுத்துக. AQ/AB, AR/AD இரண்டுமே பொதுவான AP/AC விகிதம் என்பதை அடையாளம் காண்க." },
    verify: { en: "For any admissible position of P, a single dilation about A puts B at Q and D at R. It multiplies both AB and AD by the same factor.", ta: "P-இன் எந்தப் பொருந்தும் இடத்திற்கும் A மைய ஒரே விகித அளவுமாற்றம் B-ஐ Q-க்கும் D-ஐ R-க்கும் கொண்டு செல்கிறது. அது AB, AD இரண்டையும் ஒரே காரணியால் பெருக்குகிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the whole-side ratio in triangle ABC.", "ta": "ABC முக்கோணத்தில் முழுப் பக்க விகிதத்தைக் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-4-ex4-2-q4-ii': {
    understand: { en: "The required fractions compare the outside remainder with the inside piece. In both triangles the matching split is PC against AP.", ta: "கேட்ட பின்னங்கள் வெளிப்பக்க மீதியையும் உள்பகுதியையும் ஒப்பிடுகின்றன. இரு முக்கோணங்களிலும் பொருந்தும் பிரிப்பு PC-க்கும் AP-க்கும் இடையிலானது." },
    plan: { en: "Use the proportionality theorem once for PQ and once for PR. Both ratios then equal PC/AP.", ta: "PQ-க்கு ஒருமுறையும் PR-க்கு ஒருமுறையும் விகிதசமத் தேற்றத்தைப் பயன்படுத்துக. இரு விகிதங்களும் PC/AP-க்குச் சமம்." },
    verify: { en: "If P is one third of the way from A to C, AQ and AR take one third of their sides. The remaining pieces are twice as long, confirming both ratios equal two in that case.", ta: "P, A-இலிருந்து C நோக்கி மூன்றில் ஒரு பங்கு தொலைவில் எனில் AQ, AR தத்தம் பக்கங்களில் மூன்றில் ஒரு பங்கு. மீதிப் பகுதிகள் இருமடங்கு. அவ்விடத்தில் இரு விகிதங்களும் இரண்டு." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Match QB and AQ to the corresponding AC pieces.", "ta": "QB, AQ ஆகியவற்றை AC-இன் பொருந்தும் பகுதிகளுடன் இணைக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-4-ex4-2-q5': {
    understand: { en: "All sides of the rhombus have length x. Since P lies on AB, the segment AP has length 12 − x.", ta: "சாய்சதுரத்தின் எல்லாப் பக்கங்களின் நீளமும் x. P, AB-இல் இருப்பதால் AP-இன் நீளம் 12 − x." },
    plan: { en: "Use PQ parallel to BC to relate the smaller triangle to ABC. Solve for the side that appears in both the scale and the remaining length.", ta: "PQ, BC-க்கு இணை என்பதால் சிறிய முக்கோணத்தையும் ABC-யையும் தொடர்புபடுத்துக. விகிதத்திலும் மீதி நீளத்திலும் வரும் பக்கத்தைக் காண்க." },
    verify: { en: "If x is 4 cm, AP is 8 cm and the similar triangle is scaled by two thirds. Applying that to BC = 6 cm gives PQ = 4 cm, also the length of RB.", ta: "x = 4 செ.மீ எனில் AP = 8 செ.மீ. வடிவொத்த முக்கோணத்தின் விகிதம் மூன்றில் இரு பங்கு. அதை BC = 6 செ.மீ-க்குப் பயன்படுத்தினால் PQ = 4 செ.மீ. அதுவே RB-இன் நீளமும் ஆகும்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use the equal sides and parallel sides of the rhombus.", "ta": "சாய்சதுரத்தின் சமப் பக்கங்களையும் இணைப் பக்கங்களையும் பயன்படுத்துக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-4-ex4-2-q6': {
    understand: { en: "The middle parallel EF cuts both non-parallel sides. Its intersection with diagonal AC gives a shared split ratio.", ta: "நடுவிலுள்ள இணைக்கோடு EF, இணையற்ற இரு பக்கங்களையும் வெட்டுகிறது. AC மூலைவிட்டத்துடன் அதன் வெட்டுப் புள்ளி பொதுப் பிரிப்பு விகிதத்தைத் தருகிறது." },
    plan: { en: "In triangle ADC compare AE:ED with the diagonal split. In triangle ABC use the other parallelism to obtain BF:FC from the same diagonal.", ta: "ADC முக்கோணத்தில் AE:ED-ஐ மூலைவிட்டப் பிரிப்புடன் ஒப்பிடுக. ABC முக்கோணத்தில் மற்ற இணைநிலையால் அதே மூலைவிட்டத்திலிருந்து BF:FC-ஐப் பெறுக." },
    verify: { en: "Each side meets the three parallel lines in the same fractional order. If the intermediate line is halfway across the spacing, both split ratios are one.", ta: "ஒவ்வொரு பக்கமும் மூன்று இணைக்கோடுகளையும் ஒரே பங்கு வரிசையில் சந்திக்கிறது. நடுக்கோடு இடைவெளியின் பாதியில் இருந்தால் இரு பிரிப்பு விகிதங்களும் ஒன்று." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Draw AC through the trapezium and label its crossing with EF.", "ta": "சரிவகத்தின் வழியே AC-ஐ வரைந்து EF-உடன் அதன் வெட்டுப் புள்ளிக்குப் பெயரிடுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-4-ex4-2-q7': {
    understand: { en: "D and F lie on AB and E lies on AC. The parallel pairs give two similarities with the same scale measured along AC.", ta: "D, F ஆகியவை AB-இலும் E என்பது AC-இலும் உள்ளன. இணைக் கோட்டு இரு சோடிகள் AC வழி ஒரே விகிதத்துடன் இரண்டு வடிவொற்றுமைகளைத் தருகின்றன." },
    plan: { en: "Use DE parallel to BC for AD/AB. Use EF parallel to CD for AF/AD. Equate the common ratio and cross-multiply.", ta: "AD/AB-க்கு DE, BC-க்கு இணை என்பதைப் பயன்படுத்துக. AF/AD-க்கு EF, CD-க்கு இணை என்பதைப் பயன்படுத்துக. பொதுவிகிதத்தைச் சமப்படுத்திக் குறுக்காகப் பெருக்குக." },
    verify: { en: "If the scale along AC is t, then AD is t times AB and AF is t squared times AB. Both sides of the required identity become t squared times AB squared.", ta: "AC வழி விகிதம் t எனில் AD என்பது AB-இன் t மடங்கு; AF என்பது AB-இன் t வர்க்க மடங்கு. கேட்ட சமன்பாட்டின் இரு பக்கங்களும் t வர்க்கம் × AB வர்க்கம் ஆகின்றன." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use similarity in the larger triangle to express AD/AB.", "ta": "பெரிய முக்கோணத்தின் வடிவொற்றுமையால் AD/AB-ஐ எழுதுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-4-ex4-2-q8-ii': {
    understand: { en: "D splits side BC into 1.6 cm and 2.4 cm. The full third side is 4 cm, so 4, 6 and 4 form a nondegenerate triangle.", ta: "D, BC-ஐ 1.6 செ.மீ மற்றும் 2.4 செ.மீ எனப் பிரிக்கிறது. மூன்றாம் பக்கத்தின் நீளம் 4 செ.மீ. எனவே 4, 6, 4 பக்கங்களால் ஒரு முக்கோணம் அமைகிறது." },
    plan: { en: "Compare BD:DC with AB:AC in matching order. Equality allows the converse angle-bisector theorem.", ta: "BD:DC மற்றும் AB:AC ஆகியவற்றைப் பொருந்தும் வரிசையில் ஒப்பிடுக. சமமாக இருந்தால் கோண இருசமவெட்டித் தேற்றத்தின் மறுதலையைப் பயன்படுத்துக." },
    verify: { en: "The bisector would place D two fifths of the way from B to C because AB:AC is 2:3. Two fifths of 4 is exactly 1.6 cm.", ta: "AB:AC = 2:3 என்பதால் இருசமவெட்டி B-இலிருந்து C வரை ஐந்தில் இரு பங்கு இடத்தில் D-ஐ அமைக்கும். 4-இன் ஐந்தில் இரு பங்கு சரியாக 1.6 செ.மீ." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify the two side ratios for the bisector test.", "ta": "இருசமவெட்டிச் சோதனைக்கான இரு பக்க விகிதங்களைக் குறிக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 1}]
  },
  'c10-4-ex4-2-q9': {
    understand: { en: "PQ is perpendicular to PR, and ST is also perpendicular to PR, so ST is parallel to PQ. S lies on the hypotenuse.", ta: "PQ, PR-க்குச் செங்குத்து; ST-யும் PR-க்குச் செங்குத்து. எனவே ST, PQ-க்கு இணை. S கர்ணத்தில் உள்ளது." },
    plan: { en: "Use the angle-bisector theorem on QR to obtain SR/QR. Then use similarity of RST and RQP to replace SR/QR by ST/PQ.", ta: "QR-இல் கோண இருசமவெட்டித் தேற்றத்தால் SR/QR-ஐப் பெறுக. பின்னர் RST, RQP வடிவொற்றுமையால் SR/QR-க்குப் பதில் ST/PQ-ஐப் பயன்படுத்துக." },
    verify: { en: "For legs 3 and 4, the corresponding ST is 12/7. Multiplying by the leg sum 7 returns their product 12, matching the symbolic identity.", ta: "செங்குத்துப் பக்கங்கள் 3, 4 எனில் ST என்பது 12/7. பக்கக் கூடுதல் 7-ஆல் பெருக்கினால் அவற்றின் பெருக்கல் 12 கிடைக்கிறது. அது நிறுவிய சமன்பாட்டுடன் பொருந்துகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Translate the angle bisector into the split of QR.", "ta": "கோண இருசமவெட்டியைக் கொண்டு QR-இன் பிரிப்பு விகிதத்தை எழுதுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-4-ex4-2-q10': {
    understand: { en: "AC divides the quadrilateral into two triangles. Their angle bisectors meet BC at E and DC at F, with AB and AD equal.", ta: "AC நாற்கரத்தை இரு முக்கோணங்களாகப் பிரிக்கிறது. அவற்றின் கோண இருசமவெட்டிகள் BC-ஐ E-யிலும் DC-ஐ F-இலும் சந்திக்கின்றன. AB, AD சமம்." },
    plan: { en: "Apply the angle-bisector theorem on each side of AC. Invert the equal ratios to compare the pieces measured from C, then apply the converse proportionality theorem.", ta: "AC-இன் இருபக்கங்களிலும் கோண இருசமவெட்டித் தேற்றத்தைப் பயன்படுத்துக. சம விகிதங்களைத் தலைகீழாக்கி C-இலிருந்து அளக்கும் பகுதிகளை ஒப்பிடுக. பின்னர் விகிதசமத் தேற்ற மறுதலையைப் பயன்படுத்துக." },
    verify: { en: "If the common side AB = AD is twice AC, then CE and CF each occupy one third of their corresponding sides from C. This is a dilation of BD about C.", ta: "பொதுப் பக்க நீளம் AB = AD என்பது AC-இன் இருமடங்கு எனில் CE, CF ஆகியவை C-இலிருந்து தத்தம் பக்கங்களில் மூன்றில் ஒரு பங்கு. அது C மையத்தில் BD-இன் விகித அளவுமாற்றம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Apply the angle-bisector theorem in triangle ABC.", "ta": "ABC முக்கோணத்தில் கோண இருசமவெட்டித் தேற்றத்தைப் பயன்படுத்துக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter4, {
  'c10-4-ex4-2-q11': {
    understand: { en: "The median is measured from the midpoint G of the fixed base. The prescribed vertex angle and median give two loci for R.", ta: "நிலையான அடியின் நடுப்புள்ளி G-லிருந்து நடுக்கோடு அளக்கப்படுகிறது. கொடுக்கப்பட்ட உச்சிக்கோணமும் நடுக்கோடும் R-க்கு இரு நியமப்பாதைகளைத் தருகின்றன." },
    plan: { en: "Construct the fixed-angle arc through P and Q using a tangent, then intersect it with the 6 cm circle about G.", ta: "தொடுகோட்டைப் பயன்படுத்தி P, Q வழியாக நிலையான கோண வில்லை வரைக. பின்னர் G-ஐ மையமாகக் கொண்ட 6 செ.மீ ஆர வட்டத்துடன் வெட்டுக." },
    verify: { en: "The distance to G is fixed by the second circle. The equal subtended angle on the upper arc is 35°. Reflecting the intersection across the perpendicular bisector preserves both conditions.", ta: "இரண்டாம் வட்டத்தால் G-க்கான தொலைவு நிலைக்கிறது. மேல் வில்லில் தாங்கும் கோணம் 35°. வெட்டுப்புள்ளியைக் குத்திருசமவெட்டியில் எதிரொளித்தால் இரு நிபந்தனைகளும் காக்கப்படும்." },
    historicalMarks: 8,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Draw the base and identify the median's endpoint.", "ta": "அடிப்பக்கத்தை வரைந்து நடுக்கோட்டின் முனையை அடையாளம் காண்க."}}, {"indexes": [1], "marks": 3}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-4-ex4-2-q12': {
    understand: { en: "The 4.4 cm segment is a median to G. The requested altitude is measured perpendicular to the line QR and its foot can lie on the extension.", ta: "4.4 செ.மீ கோட்டுத்துண்டு G-க்குச் செல்லும் நடுக்கோடு. கேட்ட உயரம் QR கோட்டுக்குச் செங்குத்தாக அளக்கப்படுகிறது. அதன் அடி நீட்டிப்பில் அமையலாம்." },
    plan: { en: "Intersect the 40° arc with the median circle, then drop the perpendicular. Compare squared distances to the two centres to calculate the height.", ta: "40° வில்லை நடுக்கோட்டுக்கான வட்டத்துடன் வெட்டிப் பின்னர் செங்குத்துக்கோடு வரைக. உயரத்தைக் கணக்கிட இரு மையங்களுக்கான தொலைவுகளின் வர்க்கங்களை ஒப்பிடுக." },
    verify: { en: "With OG about 2.979 and PH about 2.200, the horizontal distance from G is about 3.81. The distances to G and O recover 4.4 and about 3.89 cm respectively. Both printed keys give 2.1 cm.", ta: "OG சுமார் 2.979, PH சுமார் 2.200 எனில் G-லிருந்து கிடைத்தளத் தொலைவு சுமார் 3.81. G, O ஆகியவற்றுக்கான தொலைவுகள் முறையே 4.4, சுமார் 3.89 செ.மீ ஆகின்றன. இரு அச்சு விடைக்குறிப்புகளும் 2.1 செ.மீ எனத் தருகின்றன." },
    historicalMarks: 8,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Construct the fixed-angle arc through Q and R.", "ta": "Q, R வழியாக நிலையான கோண வில்லை அமைக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}, {"indexes": [4], "marks": 1}]
  },
  'c10-4-ex4-2-q13': {
    understand: { en: "The 4.5 cm altitude fixes the distance to the base line. All eligible vertices on one side of the base lie on a single parallel to it.", ta: "4.5 செ.மீ உயரம் அடிக்கோட்டுக்கான தொலைவை நிர்ணயிக்கிறது. அடியின் ஒரே பக்கத்தில் பொருந்தும் எல்லா உச்சிகளும் அதற்கான ஒரே இணைக்கோட்டில் உள்ளன." },
    plan: { en: "Draw the arc from which QR subtends 60°. Intersect it with the parallel 4.5 cm above the base.", ta: "QR, 60° கோணத்தைத் தாங்கும் வில்லை வரைக. அடியிலிருந்து 4.5 செ.மீ மேலுள்ள இணைக்கோட்டுடன் அதை வெட்டுக." },
    verify: { en: "With the midpoint as origin, the circle's centre is about 1.88 cm above the base and its radius is about 3.75 cm. The 4.5 cm parallel meets it at two reflected points.", ta: "நடுப்புள்ளியை ஆதியாகக் கொண்டால் வட்ட மையம் அடிக்கு மேல் சுமார் 1.88 செ.மீ. அதன் ஆரம் சுமார் 3.75 செ.மீ. 4.5 செ.மீ உயர இணைக்கோடு வட்டத்தை இரு எதிரொளிப்புப் புள்ளிகளில் வெட்டுகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Set up the base and the 60° arc construction.", "ta": "அடியையும் 60° வில் அமைப்பையும் தொடங்குக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-4-ex4-2-q14': {
    understand: { en: "The 4 cm altitude is the distance to the infinite line AB. When the vertex is selected on the arc, its foot may be outside the base segment.", ta: "4 செ.மீ உயரம் என்பது AB நீட்டும் கோட்டுக்கான தொலைவு. வில்லில் உச்சி தேர்ந்தெடுக்கும்போது அதன் செங்குத்தடி அடிக்கோட்டுத்துண்டுக்கு வெளியே அமையலாம்." },
    plan: { en: "Construct the arc for 25° using a 65° radius direction. Take an intersection with the 4 cm parallel and join to the base endpoints.", ta: "65° ஆரத் திசையால் 25° கோணத்துக்கான வில்லை அமைக்கவும். 4 செ.மீ இணைக்கோட்டில் ஒரு வெட்டுப்புள்ளியை எடுத்து அடி முனைகளுடன் இணைக்கவும்." },
    verify: { en: "The circle centre is about 5.90 cm above the base, with radius about 6.51 cm. At height 4 the horizontal displacement from the midpoint is about 6.22 cm, beyond either endpoint.", ta: "வட்ட மையம் அடிக்கு மேல் சுமார் 5.90 செ.மீ. ஆரம் சுமார் 6.51 செ.மீ. உயரம் 4 எனில் நடுப்புள்ளியிலிருந்து கிடைத்தள விலகல் சுமார் 6.22 செ.மீ; ஆகவே அது அடி முனைக்கு அப்பால் உள்ளது." },
    historicalMarks: 8,
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Draw the base and the fixed-angle circle.", "ta": "அடிப்பக்கத்தையும் நிலையான கோண வட்டத்தையும் வரைக."}}, {"indexes": [1], "marks": 3}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-4-ex4-2-q15': {
    understand: { en: "D is 4 cm from C along the 5.6 cm base, leaving 1.6 cm to B. The bisector must run through this fixed point.", ta: "5.6 செ.மீ அடியில் D, C-லிருந்து 4 செ.மீ தொலைவில் உள்ளது. B வரை 1.6 செ.மீ மீதம். இருசமவெட்டி இந்த நிலைப் புள்ளி வழியாகச் செல்ல வேண்டும்." },
    plan: { en: "Construct the 40° vertex arc and its opposite arc midpoint I. Extend ID to the upper arc to locate A.", ta: "40° உச்சிக்கோண வில்லையும் எதிர் வில்லின் நடுப்புள்ளி I-ஐயும் அமைக்கவும். A-ஐக் காண ID-ஐ மேல் வில் வரை நீட்டுக." },
    verify: { en: "Equal arcs on either side of I give the two 20° angles at A. The angle-bisector theorem also predicts AB:AC = 1.6:4 = 2:5.", ta: "I-இன் இருபுறமும் சம வில்கள் இருப்பதால் A-இல் இரு 20° கோணங்கள் கிடைக்கின்றன. கோண இருசமவெட்டித் தேற்றத்தின்படி AB:AC = 1.6:4 = 2:5." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Draw BC and mark the point D on it.", "ta": "BC-ஐ வரைந்து அதில் D புள்ளியைக் குறிக்கவும்."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-4-ex4-2-q16': {
    understand: { en: "The vertex opposite fixed base PQ is R. The marked division PD = 5.2 cm leaves a shorter segment DQ = 1.6 cm.", ta: "நிலையான அடி PQ-க்கு எதிர் உச்சி R. குறிக்கப்பட்ட PD = 5.2 செ.மீ என்பதால் குறுகிய பகுதி DQ = 1.6 செ.மீ." },
    plan: { en: "Construct the 50° arc and choose the midpoint I of the lower arc. Extend ID to the upper arc to locate R.", ta: "50° வில்லை அமைத்துக் கீழ் வில்லின் நடுப்புள்ளி I-ஐத் தேர்ந்தெடுக்கவும். R-ஐக் காண ID-ஐ மேல் வில் வரை நீட்டுக." },
    verify: { en: "Equal arcs IP and IQ give two angles of 25° at R. Independently, the bisector theorem predicts RP:RQ = 5.2:1.6 = 13:4.", ta: "IP, IQ ஆகிய சம வில்கள் R-இல் இரு 25° கோணங்களைத் தருகின்றன. தனியாகக் கோண இருசமவெட்டித் தேற்றம் RP:RQ = 5.2:1.6 = 13:4 எனத் தருகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Mark D on the base and draw the perpendicular bisector.", "ta": "அடியில் D-ஐக் குறித்துக் குத்திருசமவெட்டியை வரைக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 2}, {"indexes": [3], "marks": 1}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter4, {
  'c10-4-ex4-3-q1': {
    understand: { en: "East and north are perpendicular directions. The net distance is the line segment from the starting point to the final point.", ta: "கிழக்கும் வடக்கும் ஒன்றுக்கொன்று செங்குத்துத் திசைகள். நேரடித் தொலைவு தொடக்கப் புள்ளியிலிருந்து இறுதிப் புள்ளிவரையிலான கோட்டுத்துண்டு." },
    plan: { en: "Use the 18 m eastward and 24 m northward legs of a right triangle. Add their squares and take the positive square root.", ta: "செங்கோண முக்கோணத்தின் 18 மீ கிழக்குப் பக்கத்தையும் 24 மீ வடக்குப் பக்கத்தையும் பயன்படுத்துக. அவற்றின் வர்க்கங்களைக் கூட்டி நேர்ம வர்க்கமூலத்தை எடுக்கவும்." },
    verify: { en: "The legs are six times the 3 and 4 legs of a 3–4–5 triangle. The hypotenuse is therefore six times 5, or 30 m.", ta: "பக்கங்கள் 3–4–5 முக்கோணத்தின் 3, 4 ஆகிய பக்கங்களின் ஆறு மடங்கு. எனவே கர்ணம் 5-இன் ஆறு மடங்கு, அதாவது 30 மீ." },
    historicalMarks: 2,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Set up the perpendicular directions and apply Pythagoras.", "ta": "செங்குத்துத் திசைகளை அமைத்துப் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துக."}}, {"indexes": [2], "marks": 1}]
  },
  'c10-4-ex4-3-q2': {
    understand: { en: "The figure shows perpendicular streets of 2 miles and 1.5 miles. Street C goes directly between the two homes.", ta: "படத்தில் 2 மைல் மற்றும் 1.5 மைல் செங்குத்துத் தெருக்கள் உள்ளன. C தெரு இரு வீடுகளையும் நேரடியாக இணைக்கிறது." },
    plan: { en: "Add the two-leg path and use Pythagoras for the direct path. Subtract the direct distance from the distance along the two streets.", ta: "இரு பக்கப் பாதையின் நீளங்களைச் சேர்க்கவும். நேரடிப் பாதைக்குப் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துக. இரு தெருத் தொலைவிலிருந்து நேரடித் தொலைவைக் கழிக்கவும்." },
    verify: { en: "The three lengths 1.5, 2 and 2.5 are half of the 3–4–5 lengths. A 3.5 mile detour therefore saves 1 mile when replaced by the direct route.", ta: "1.5, 2, 2.5 நீளங்கள் 3–4–5 நீளங்களின் பாதி. ஆகவே 3.5 மைல் சுற்றுப்பாதைக்குப் பதில் நேரடியாகச் சென்றால் 1 மைல் மிச்சம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Calculate the path along streets A and B.", "ta": "A, B தெருக்கள் வழிப் பாதை நீளத்தைக் கணக்கிடுக."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-4-ex4-3-q3': {
    understand: { en: "The south and east legs are perpendicular. The walking distance around the pond is their sum and the direct path is their hypotenuse.", ta: "தெற்கும் கிழக்கும் செங்குத்துத் திசைகள். குளத்தைச் சுற்றும் நடைப்பாதை இரு நீளங்களின் கூடுதல். நேரடிப் பாதை கர்ணம்." },
    plan: { en: "Calculate both distances, subtract them, and round only the saved distance to the nearest metre.", ta: "இரு தொலைவுகளையும் கணக்கிட்டுக் கழிக்கவும். மிச்சத் தொலைவை மட்டும் அருகிலுள்ள முழு மீட்டருக்கு வட்டமிடுக." },
    verify: { en: "The direct length lies between 53 and 54 m since their squares bracket 2837. The detour is 75 m, and the more precise difference is 21.74 m.", ta: "53, 54 ஆகியவற்றின் வர்க்கங்களுக்கு இடையில் 2837 உள்ளது. அதனால் நேரடித் தொலைவு 53, 54 மீ இடையில். சுற்றுப்பாதை 75 மீ. துல்லியமான வேறுபாடு 21.74 மீ." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Add the lengths of the two walking legs.", "ta": "நடைப்பாதையின் இருபக்க நீளங்களையும் கூட்டுக."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3], "marks": 1}]
  },
  'c10-4-ex4-3-q4': {
    understand: { en: "XY and YZ are adjacent rectangle sides. Its two diagonals have equal lengths, so each has half their sum.", ta: "XY, YZ செவ்வகத்தின் அடுத்துள்ள பக்கங்கள். அதன் இரு மூலைவிட்டங்கள் சம நீளமுடையவை. எனவே ஒவ்வொன்றும் அவற்றின் கூடுதலில் பாதி." },
    plan: { en: "Use the side sum and the diagonal square to find the product of the sides. Then find two positive lengths with the resulting sum and product.", ta: "பக்கக் கூடுதலையும் மூலைவிட்ட வர்க்கத்தையும் கொண்டு பக்கங்களின் பெருக்கலைக் காண்க. பிறகு கிடைத்த கூடுதலும் பெருக்கலும் உடைய இரு நேர்ம நீளங்களைக் காண்க." },
    verify: { en: "The numbers 12 and 5 sum to 17. Their squared sum is 144 + 25 = 169, giving two 13 cm diagonals and total diagonal length 26 cm.", ta: "12, 5 ஆகியவற்றின் கூடுதல் 17. வர்க்கக் கூடுதல் 144 + 25 = 169. இரு மூலைவிட்டங்களும் தலா 13 செ.மீ; மொத்தம் 26 செ.மீ." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Use equal diagonals to recover the one-diagonal length.", "ta": "சம மூலைவிட்டங்களால் ஒரு மூலைவிட்டத்தின் நீளத்தைக் காண்க."}}, {"indexes": [2], "marks": 1}, {"indexes": [3, 4], "marks": 2}]
  },
  'c10-4-ex4-3-q5': {
    understand: { en: "Name the shortest side x. The hypotenuse is 2x + 6, and the remaining leg is two metres less than that.", ta: "சிறிய பக்கத்தை x என்க. கர்ணம் 2x + 6. மற்ற செங்குத்துப் பக்கம் அதைவிட 2 மீ குறைவு." },
    plan: { en: "Substitute all three lengths into the Pythagorean equation, factor and keep the positive root.", ta: "மூன்று நீளங்களையும் பிதாகரஸ் சமன்பாட்டில் பிரதியிட்டுக் காரணிப்படுத்துக. நேர்ம மூலத்தைத் தேர்ந்தெடுக்கவும்." },
    verify: { en: "The candidate sides are 10, 24 and 26. The longest is 6 more than twice 10 and 2 more than 24. The squared legs sum to 676, the longest side's square.", ta: "பெற்ற பக்கங்கள் 10, 24, 26. நீண்ட பக்கம் 10-இன் இருமடங்கைவிட 6 அதிகம்; 24-ஐ விட 2 அதிகம். செங்குத்துப் பக்கங்களின் வர்க்கக் கூடுதல் 676; அதுவே நீண்ட பக்கத்தின் வர்க்கம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Express each side in terms of the shortest side.", "ta": "சிறிய பக்கத்தைக் கொண்டு ஒவ்வொரு பக்கத்தையும் எழுதுக."}}, {"indexes": [1], "marks": 1}, {"indexes": [2, 3], "marks": 2}, {"indexes": [4], "marks": 1}]
  },
  'c10-4-ex4-3-q6': {
    understand: { en: "The ladder has the same 5 m length in both positions. Moving its foot changes the base leg, and the question asks for the change in the vertical leg.", ta: "இரு நிலைகளிலும் ஏணி நீளம் 5 மீ. அதன் அடியை நகர்த்தினால் கிடைத்தளப் பக்கம் மாறும். செங்குத்துப் பக்கத்தின் மாற்றம் கேட்கப்படுகிறது." },
    plan: { en: "Find the first ground distance. Subtract 1.6 m, use the smaller ground distance to find the new height, then compare both heights.", ta: "முதல் தரைத் தொலைவைக் காண்க. 1.6 மீ-ஐக் கழித்து புதிய தரைத் தொலைவைக் கொண்டு உயரத்தைக் காண்க. இரு உயரங்களையும் ஒப்பிடுக." },
    verify: { en: "The new legs 1.4 and 4.8 have squares 1.96 and 23.04, totaling 25. The ladder still measures 5 m, and its top moves up by 0.8 m.", ta: "புதிய பக்கங்கள் 1.4, 4.8. அவற்றின் வர்க்கங்கள் 1.96, 23.04. கூடுதல் 25. ஏணியின் நீளம் 5 மீ ஆகவே உள்ளது; அதன் மேல் முனை 0.8 மீ மேலே செல்கிறது." },
    stages: [{"indexes": [0, 1], "marks": 2, "title": {"en": "Find the initial distance from the ladder foot to the wall.", "ta": "ஏணியின் அடியிலிருந்து சுவருக்கான தொடக்கத் தொலைவைக் காண்க."}}, {"indexes": [2], "marks": 1}, {"indexes": [3, 4], "marks": 2}]
  },
  'c10-4-ex4-3-q7': {
    understand: { en: "The perpendicular PS is shared by two right triangles. The ratio QS:SR = 3:1 means QR has four equal parts.", ta: "PS என்ற செங்குத்துக் கோடு இரு செங்கோண முக்கோணங்களுக்கும் பொதுவானது. QS:SR = 3:1 என்பதால் QR நான்கு சம பங்குகள் கொண்டது." },
    plan: { en: "Represent SR by one unit of scale. Subtract the two Pythagorean equations so the shared altitude term disappears, then rewrite the remainder using QR.", ta: "SR-ஐ ஓர் அளவுப்பங்காகக் குறிக்கவும். பொதுவான உயர உறுப்பு நீங்க இரு பிதாகரஸ் சமன்பாடுகளையும் கழிக்கவும். மீதியைக் QR மூலம் மாற்றி எழுதுக." },
    verify: { en: "For SR = 1 and PS = 4, the squared hypotenuses are 25 and 17. Twice their difference is 16, the square of QR = 4.", ta: "SR = 1, PS = 4 எனில் கர்ண வர்க்கங்கள் 25, 17. அவற்றின் வேறுபாட்டின் இருமடங்கு 16. அதுவே QR = 4-இன் வர்க்கம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Write QS and QR using the same scale as SR.", "ta": "SR-க்கான ஒரே அளவைக் கொண்டு QS, QR ஆகியவற்றை எழுதுக."}}, {"indexes": [1, 2], "marks": 2}, {"indexes": [3, 4], "marks": 2}]
  },
  'c10-4-ex4-3-q8': {
    understand: { en: "B, D, E and C are equally spaced in that order along BC. The right angle at B gives three triangles sharing AB as a vertical leg.", ta: "B, D, E, C ஆகியவை BC-இல் அந்த வரிசையில் சம இடைவெளியில் உள்ளன. B-இன் செங்கோணம் AB-ஐப் பொதுச் செங்குத்துப் பக்கமாகக் கொண்ட மூன்று முக்கோணங்களைத் தருகிறது." },
    plan: { en: "Write each squared hypotenuse using AB and the first, second or third base piece count. Combine with the given coefficients and compare with eight times AE squared.", ta: "AB-ஐயும் முதல், இரண்டாம் அல்லது மூன்றாம் அடி பங்கு எண்ணிக்கையையும் கொண்டு ஒவ்வொரு கர்ண வர்க்கத்தையும் எழுதுக. கொடுத்த கெழுக்களுடன் கூட்டி AE வர்க்கத்தின் எட்டு மடங்குடன் ஒப்பிடுக." },
    verify: { en: "With AB = 1 and one trisection length 1, the squared lengths AD, AE, AC are 2, 5, 10. Both sides then equal 40, matching the symbolic check.", ta: "AB = 1 மற்றும் ஒரு சமப்பங்கு 1 எனில் AD, AE, AC வர்க்கங்கள் 2, 5, 10. இரு பக்கங்களும் 40; இது குறியீட்டுச் சரிபார்ப்புடன் பொருந்துகிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Set one trisection length as the common unit.", "ta": "ஒரு சமப்பிரிப்பு நீளத்தைப் பொதுப் பங்காக அமைக்கவும்."}}, {"indexes": [1, 2, 3], "marks": 2}, {"indexes": [4, 5], "marks": 2}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter4, {
  'c10-4-ex4-4-q1': {
    understand: { en: "The centre, tangency point and external point form a right triangle. The 25 cm centre-to-point distance is its hypotenuse.", ta: "மையம், தொடுபுள்ளி, வெளிப்புள்ளி ஆகியவை செங்கோண முக்கோணத்தை அமைக்கின்றன. மையத்திலிருந்து புள்ளிக்கான 25 செ.மீ தொலைவு அதன் கர்ணம்." },
    plan: { en: "Use the right angle between the radius and the 24 cm tangent to solve for the other leg by Pythagoras.", ta: "ஆரத்திற்கும் 24 செ.மீ தொடுகோட்டுக்கும் இடையேயான செங்கோணத்தால் மற்ற பக்கத்தைப் பிதாகரஸ் தேற்றத்துடன் காண்க." },
    verify: { en: "The 7, 24 and 25 lengths satisfy the Pythagorean equation because 49 + 576 = 625.", ta: "7, 24, 25 நீளங்கள் பிதாகரஸ் சமன்பாட்டை நிறைவேற்றுகின்றன. ஏனெனில் 49 + 576 = 625." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify the right triangle at the tangency point.", "ta": "தொடுபுள்ளியிலுள்ள செங்கோண முக்கோணத்தை அடையாளம் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q2': {
    understand: { en: "The circle touches all three sides. Lines from the centre to those sides have the same perpendicular length, the inradius.", ta: "வட்டம் மூன்று பக்கங்களையும் தொடுகிறது. மையத்திலிருந்து பக்கங்களுக்கான செங்குத்து நீளங்கள் சமம். இதுவே உள்வட்ட ஆரம்." },
    plan: { en: "Find the area and hypotenuse of the right triangle. Divide the full area by the semiperimeter, using the sum of the three incircle-centred triangles.", ta: "செங்கோண முக்கோணத்தின் பரப்பையும் கர்ணத்தையும் காண்க. உள்வட்ட மையத்துடன் அமையும் மூன்று முக்கோணங்களின் கூடுதலைப் பயன்படுத்தி முழுப் பரப்பை அரைச்சுற்றளவால் வகுக்கவும்." },
    verify: { en: "At radius 2, the three triangular areas are 6, 8 and 10 square centimetres. Their sum is the original area 24.", ta: "ஆரம் 2 எனில் மூன்று முக்கோணப் பரப்புகள் 6, 8, 10 சதுர செ.மீ. அவற்றின் கூடுதல் தொடக்கப் பரப்பு 24 ஆகும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find the third side and the full triangle area.", "ta": "மூன்றாம் பக்கத்தையும் முழு முக்கோணப் பரப்பையும் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q3': {
    understand: { en: "The two tangents drawn from each vertex have equal lengths. Reading the figure gives AB = 12, BC = 8 and CA = 10 cm.", ta: "ஒவ்வொரு உச்சியிலிருந்தும் வரையும் இரு தொடுகோடுகளின் நீளங்கள் சமம். படத்திலிருந்து AB = 12, BC = 8, CA = 10 செ.மீ." },
    plan: { en: "Assign one tangent length to each vertex. Pair the three lengths to make the side lengths, or subtract the opposite side from the semiperimeter for each vertex.", ta: "ஒவ்வொரு உச்சிக்கும் ஒரு தொடுகோட்டு நீளத்தைக் குறிக்கவும். இரண்டிரண்டாகக் கூட்டிப் பக்க நீளங்களைப் பெறுக. அல்லது அரைச்சுற்றளவிலிருந்து எதிர்ப்பக்கத்தைக் கழிக்கவும்." },
    verify: { en: "Lengths 7, 5 and 3 pair to 12, 8 and 10. This verifies both the figure labels and the equal tangent pairs.", ta: "7, 5, 3 நீளங்களை இரண்டிரண்டாகக் கூட்டினால் 12, 8, 10. படத்தின் அளவுகளும் சமத் தொடுகோட்டுச் சோடிகளும் இதனால் உறுதியாகின்றன." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Form an equation for each full side.", "ta": "ஒவ்வொரு முழுப் பக்கத்திற்கும் சமன்பாட்டை அமைக்கவும்."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q4': {
    understand: { en: "Q and R are opposite ends of a diameter, so the rays OQ and OR are opposite. PQ is perpendicular to OQ.", ta: "Q, R விட்டத்தின் எதிர் முனைகள். எனவே OQ, OR எதிர்க் கதிர்கள். PQ, OQ-க்குச் செங்குத்து." },
    plan: { en: "Subtract ∠POR from 180° to get ∠POQ. Use the right angle at Q and the triangle angle sum to find ∠OPQ.", ta: "180°-லிருந்து ∠POR-ஐக் கழித்து ∠POQ-ஐக் காண்க. Q-இன் செங்கோணத்தையும் முக்கோணக் கோணக் கூடுதலையும் கொண்டு ∠OPQ-ஐக் காண்க." },
    verify: { en: "The three angles of OPQ are 60°, 90° and 30°. Their sum is 180°, and 60° and the printed 120° form a straight angle.", ta: "OPQ-இன் மூன்று கோணங்கள் 60°, 90°, 30°. கூடுதல் 180°. 60°-மும் அச்சிட்ட 120°-மும் நேர்க்கோணத்தை அமைக்கின்றன." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Find the interior angle at the centre O.", "ta": "மையம் O-இன் உட்கோணத்தைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q5': {
    understand: { en: "The radius OB stands perpendicular to the tangent. OA and OB are equal radii, making triangle AOB isosceles.", ta: "OB ஆரம் தொடுகோட்டிற்குச் செங்குத்து. OA, OB சம ஆரங்கள். ஆகவே AOB இருசமபக்க முக்கோணம்." },
    plan: { en: "Find the base angle beside the tangent, then subtract the two equal base angles from 180°.", ta: "தொடுகோட்டிற்கு அருகிலுள்ள அடிக்கோணத்தைக் கண்டு இரு சம அடிக்கோணங்களையும் 180°-லிருந்து கழிக்கவும்." },
    verify: { en: "The tangent-chord theorem also gives an inscribed angle of 65° subtending the minor arc AB. The central angle is twice it, or 130°.", ta: "தொடுகோடு-நாண் தேற்றத்தின்படி சிறிய AB வில்லைத் தாங்கும் சுற்றளவுக் கோணம் 65°. மையக்கோணம் அதன் இருமடங்கு, அதாவது 130°." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Convert the tangent angle at B to a triangle base angle.", "ta": "B-இலுள்ள தொடுகோட்டுக் கோணத்தை முக்கோண அடிக்கோணமாக மாற்றுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q6': {
    understand: { en: "E is the near intersection of OT with the circle. The tangent AB at E crosses the other two tangents from T at A and B.", ta: "OT கோடு வட்டத்தைச் சந்திக்கும் அருகிலுள்ள புள்ளி E. E-இல் தொடுகோடு AB, T-இலிருந்து வரும் மற்ற இரு தொடுகோடுகளை A, B-இல் வெட்டுகிறது." },
    plan: { en: "Find TP from the 5–12–13 triangle and ET by subtraction. Use the common angle at T to get EA through similarity, then double it by symmetry.", ta: "5–12–13 முக்கோணத்தால் TP-ஐயும் கழித்தலால் ET-ஐயும் காண்க. T-இன் பொதுக் கோணத்தால் வடிவொற்றுமையைப் பயன்படுத்தி EA-ஐக் கண்டு சமச்சீரால் இரட்டிப்பாக்குக." },
    verify: { en: "With O at the origin and T at (13,0), the upper tangent has slope −5/12. At the vertical line x = 5 its height is 8 × 5/12 = 10/3. Reflection about OT doubles that length.", ta: "O ஆதியிலும் T (13,0)-இலும் எனில் மேல் தொடுகோட்டின் சாய்வு −5/12. x = 5 குத்துக்கோட்டில் உயரம் 8 × 5/12 = 10/3. OT-இல் எதிரொளிப்பு அந்த நீளத்தை இரட்டிப்பாக்கும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Find the tangent segment TP and the distance ET.", "ta": "TP தொடுகோட்டுத் துண்டையும் ET தொலைவையும் காண்க."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-4-ex4-4-q7': {
    understand: { en: "The chord of the larger circle touches the smaller circle. The common centre is 6 cm from the chord, along a perpendicular that bisects it.", ta: "பெரிய வட்டத்தின் நாண் சிறிய வட்டத்தைத் தொடுகிறது. பொது மையம் நாணிலிருந்து 6 செ.மீ தொலைவில், நாணை இருசமமாகப் பிரிக்கும் செங்குத்தில் உள்ளது." },
    plan: { en: "Halve the chord length and use that half with the perpendicular distance. Their hypotenuse is the outer radius.", ta: "நாண் நீளத்தைப் பாதியாக்கி அதனைச் செங்குத்துத் தொலைவுடன் பயன்படுத்துக. அவற்றின் கர்ணமே வெளி ஆரம்." },
    verify: { en: "An outer radius of 10 gives half-chord √(100 − 36) = 8 cm at distance 6, so the full chord is 16 cm.", ta: "வெளி ஆரம் 10 எனில் தொலைவு 6-இல் அரை நாண் √(100 − 36) = 8 செ.மீ. முழு நாண் 16 செ.மீ." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify the midpoint and half-length of the chord.", "ta": "நாணின் நடுப்புள்ளியையும் அரை நீளத்தையும் அடையாளம் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q8': {
    understand: { en: "At P the radii meet at a right angle because each is tangent to the other circle. The line joining the centres bisects the shared chord at right angles.", ta: "P-இல் ஒவ்வோர் ஆரமும் மற்ற வட்டத்திற்குத் தொடுகோடு என்பதால் ஆரங்கள் செங்கோணமாகச் சந்திக்கின்றன. மையங்களை இணைக்கும் கோடு பொதுநாணைச் செங்குத்தாக இருசமமாகப் பிரிக்கிறது." },
    plan: { en: "Find the distance between centres. Equate two expressions for the area of the 3–4–5 triangle to find the perpendicular height to that side. Double it for the chord.", ta: "மையங்களுக்கிடையிலான தொலைவைக் காண்க. 3–4–5 முக்கோணப் பரப்பின் இரண்டு வடிவங்களைச் சமப்படுத்தி அந்தப் பக்கத்திற்கான செங்குத்து உயரத்தைக் காண்க. நாணுக்கு அதை இரட்டிப்பாக்குக." },
    verify: { en: "Set O = (0,0), O′ = (5,0). The two circle equations give intersection x-coordinate 1.8 and heights ±2.4. The chord length is 4.8.", ta: "O = (0,0), O′ = (5,0) என்க. இரு வட்டச் சமன்பாடுகள் வெட்டுப்புள்ளிகளுக்கு x-ஆயத்தொலைவு 1.8, உயரங்கள் ±2.4 எனத் தருகின்றன. நாண் நீளம் 4.8." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Use the perpendicular radii to get the distance between centres.", "ta": "செங்குத்து ஆரங்களால் மையத் தொலைவைக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q9': {
    understand: { en: "The three internal angle bisectors determine three positive side-split ratios. Concurrency follows when their cyclic product equals one.", ta: "மூன்று உள்கோண இருசமவெட்டிகள் நேர்மமான மூன்று பக்கப் பிரிப்பு விகிதங்களைத் தருகின்றன. அவற்றின் சுழற்சிப் பெருக்கல் ஒன்று எனில் அவை ஒரு புள்ளியில் சந்திக்கும்." },
    plan: { en: "Use the angle-bisector theorem to express each ratio in terms of triangle sides. Multiply the three and use the converse of Ceva's theorem.", ta: "ஒவ்வொரு விகிதத்தையும் முக்கோணப் பக்கங்கள் மூலம் எழுதக் கோண இருசமவெட்டித் தேற்றத்தைப் பயன்படுத்துக. மூன்றையும் பெருக்கிச் செவா தேற்றத்தின் மறுதலையைப் பயன்படுத்துக." },
    verify: { en: "The intersection of any two internal bisectors is equidistant from all three side lines. Equal perpendicular distances to the remaining pair put it on the third internal bisector.", ta: "இரு உள்கோண இருசமவெட்டிகளின் சந்திப்பு மூன்று பக்கக் கோடுகளிலிருந்தும் சமத் தொலைவில் உள்ளது. மீதமுள்ள சோடிக்குச் சமச் செங்குத்துத் தொலைவு என்பதால் அது மூன்றாம் உள்கோண இருசமவெட்டியிலும் உள்ளது." },
    historicalMarks: 5,
    stages: [{"indexes": [0], "marks": 3, "title": {"en": "Write the three ratios given by the angle-bisector theorem.", "ta": "கோண இருசமவெட்டித் தேற்றம் தரும் மூன்று விகிதங்களையும் எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q10': {
    understand: { en: "The three window strips meet at one interior point as shown. The missing length lies on side AB between B and F.", ta: "படத்தில் மூன்று சாளரத் துண்டுகள் ஓர் உள்புள்ளியில் சந்திக்கின்றன. தெரியாத நீளம் AB பக்கத்தில் B, F இடையே உள்ளது." },
    plan: { en: "Use the cyclic side ratios for the concurrent strips. Substitute the five marked lengths and solve for BF.", ta: "ஒரு புள்ளியில் சந்திக்கும் கோடுகளுக்கான சுழற்சிப் பக்க விகிதங்களைப் பயன்படுத்துக. குறித்த ஐந்து நீளங்களைப் பிரதியிட்டு BF-ஐக் காண்க." },
    verify: { en: "With BF = 2, the product (5/2) × (3/10) × (4/3) is one, consistent with concurrency and the figure.", ta: "BF = 2 எனில் (5/2) × (3/10) × (4/3) என்ற பெருக்கல் ஒன்று. அது படத்திலுள்ள ஒருபுள்ளிச் சந்திப்புடன் பொருந்துகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Write Ceva's ratio product in cyclic order.", "ta": "செவா விகிதப் பெருக்கலைச் சுழற்சி வரிசையில் எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q11': {
    understand: { en: "The tangent is required at the already chosen point R on the circle. The radius PR has length 3.4 cm.", ta: "வட்டத்தில் தேர்ந்தெடுத்த R புள்ளியில் தொடுகோடு தேவை. PR ஆரத்தின் நீளம் 3.4 செ.மீ." },
    plan: { en: "Draw the radius to R. Construct its perpendicular at R with equal compass arcs from two equidistant points on the radius line.", ta: "R-க்கு ஆரத்தை வரைக. ஆரக் கோட்டில் R-இலிருந்து சமத்தொலைவில் உள்ள இரு புள்ளிகளிலிருந்து சம ஆர விற்களை வரைந்து R-இல் செங்குத்தைக் கட்டமைக்கவும்." },
    verify: { en: "Since the constructed line is at distance 3.4 cm from P and its perpendicular foot is R, it meets the circle once at R.", ta: "கட்டமைத்த கோடு P-இலிருந்து 3.4 செ.மீ தொலைவில் உள்ளது; செங்குத்தடி R. எனவே அது வட்டத்தை R-இல் மட்டுமே சந்திக்கிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Draw the circle and radius PR.", "ta": "வட்டத்தையும் PR ஆரத்தையும் வரைக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-ex4-4-q12': {
    understand: { en: "Construct the tangent at a point on a 4.5 cm circle. Use a chord at the chosen point and an inscribed angle in the alternate segment.", ta: "4.5 செ.மீ ஆர வட்டத்தின் ஒரு புள்ளியில் தொடுகோடு கட்டமைக்கவும். தேர்ந்தெடுத்த புள்ளியின் நாணையும் மாற்று வட்டத்துண்டிலுள்ள சுற்றளவுக் கோணத்தையும் பயன்படுத்துக." },
    plan: { en: "Draw the chord PQ and pick R on the other arc. Copy the angle PRQ at P on the side of PQ opposite R.", ta: "PQ நாணை வரைந்து மற்ற வில்லில் R-ஐத் தேர்ந்தெடுக்கவும். PQ-க்கு R-இன் எதிர்ப்பக்கத்தில் P-இல் PRQ கோணத்தைக் கட்டமைக்கவும்." },
    verify: { en: "A tangent at P is unique and perpendicular to its radius. The tangent–chord theorem gives the same measured angle on the chosen side, so the copied ray belongs to that tangent.", ta: "P-இன் தொடுகோடு ஒன்றே; அது அதன் ஆரத்திற்குச் செங்குத்து. தொடுகோடு-நாண் தேற்றம் தேர்ந்த பக்கத்தில் அதே கோணத்தைத் தருகிறது. எனவே படியெடுத்த கதிர் அந்தத் தொடுகோட்டில் உள்ளது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Draw the circle, chord PQ and the alternate-segment angle.", "ta": "வட்டம், PQ நாண், மாற்று வட்டத்துண்டுக் கோணம் ஆகியவற்றை வரைக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  }
  });
  const externalTangent = (understand, verify) => ({
    understand,
    plan: {
      en: "Find the midpoint of OP and draw the auxiliary circle with diameter OP. Its intersections with the original circle are the tangency points, because each angle subtended by OP is a right angle.",
      ta: "OP-இன் நடுப்புள்ளியைக் கண்டு OP-ஐ விட்டமாகக் கொண்ட துணை வட்டத்தை வரைக. அது அசல் வட்டத்தை வெட்டும் புள்ளிகளே தொடுபுள்ளிகள். ஏனெனில் OP தாங்கும் ஒவ்வொரு கோணமும் செங்கோணம்."
    },
    verify,
    historicalMarks: 8,
    stages: [
      stage([0], 2, "Set the circle and external point", "வட்டத்தையும் வெளிப்புள்ளியையும் அமைக்கவும்"),
      stage([1], 3, "Draw the auxiliary diameter circle", "விட்டத்தால் துணை வட்டத்தை வரைக"),
      stage([2], 2, "Join the external point to each contact", "வெளிப்புள்ளியை ஒவ்வொரு தொடுபுள்ளியுடனும் இணைக்கவும்"),
      stage([3], 1, "Check the equal tangent lengths", "சமத் தொடுகோட்டு நீளங்களைச் சரிபார்க்கவும்")
    ]
  });

  Object.assign(window.TriggleG10SocratesChapter4, {
    'c10-4-ex4-4-q13': externalTangent({
      en: "The external point P is 10 cm from O and the circle has radius 5 cm. Construct two tangents and measure both segments.",
      ta: "வெளிப்புள்ளி P, O-இலிருந்து 10 செ.மீ தொலைவில் உள்ளது. வட்ட ஆரம் 5 செ.மீ. இரு தொடுகோடுகளை வரைந்து இரு கோட்டுத்துண்டுகளையும் அளக்கவும்."
    }, {
      en: "A and B are reflected across OP. Each tangent has length √75 = 5√3 cm, about 8.66 cm, consistent with a drawing measurement of 8.7 cm.",
      ta: "A, B ஆகியவை OP-இல் ஒன்றுக்கொன்று எதிரொளிப்புகள். ஒவ்வொரு தொடுகோட்டின் நீளம் √75 = 5√3 செ.மீ, சுமார் 8.66 செ.மீ. இது பட அளவீடு 8.7 செ.மீ உடன் பொருந்தும்."
    }),
    'c10-4-ex4-4-q14': externalTangent({
      en: "Use an 11 cm centre distance and a 4 cm radius. Both points of contact must lie on the original circle.",
      ta: "மையத் தொலைவு 11 செ.மீ, ஆரம் 4 செ.மீ பயன்படுத்துக. இரு தொடுபுள்ளிகளும் அசல் வட்டத்தில் இருக்க வேண்டும்."
    }, {
      en: "The right triangle with hypotenuse 11 and leg 4 gives a tangent of √105 cm. Its value of about 10.25 cm agrees with the schematic measurement.",
      ta: "கர்ணம் 11, பக்கம் 4 கொண்ட செங்கோண முக்கோணம் √105 செ.மீ தொடுகோட்டு நீளத்தைத் தருகிறது. அதன் சுமார் 10.25 செ.மீ மதிப்பு பட அளவுடன் பொருந்துகிறது."
    }),
    'c10-4-ex4-4-q15': externalTangent({
      en: "The printed 6 cm is a diameter. The original radius is 3 cm, and the external point is 5 cm from the centre.",
      ta: "கொடுத்த 6 செ.மீ விட்டம். அசல் ஆரம் 3 செ.மீ. வெளிப்புள்ளி மையத்திலிருந்து 5 செ.மீ தொலைவில் உள்ளது."
    }, {
      en: "A tangent length of 4 cm completes a 3–4–5 triangle. The other contact gives the reflected triangle and the same length.",
      ta: "4 செ.மீ தொடுகோட்டு நீளம் 3–4–5 முக்கோணத்தை நிறைவு செய்கிறது. மற்ற தொடுபுள்ளி எதிரொளித்த முக்கோணத்தையும் அதே நீளத்தையும் தருகிறது."
    }),
    'c10-4-ex4-4-q16': externalTangent({
      en: "The original radius is 3.6 cm and P is 7.2 cm from O. The English asks for one tangent and Tamil asks for the tangents, so show both.",
      ta: "அசல் ஆரம் 3.6 செ.மீ. P, O-இலிருந்து 7.2 செ.மீ தொலைவில் உள்ளது. ஆங்கிலத்தில் ஒரு தொடுகோடும் தமிழில் தொடுகோடுகளும் கேட்கப்படுகின்றன. எனவே இரண்டையும் காட்டுக."
    }, {
      en: "The centre distance is twice the radius, so the tangent length is √3 times 3.6 cm, about 6.24 cm. The two tangency points reflect across OP.",
      ta: "மையத் தொலைவு ஆரத்தின் இருமடங்கு. எனவே தொடுகோட்டு நீளம் 3.6 செ.மீ-இன் √3 மடங்கு, சுமார் 6.24 செ.மீ. இரு தொடுபுள்ளிகளும் OP-ஐப் பொறுத்து எதிரொளிப்புகள்."
    })
  });
  Object.assign(window.TriggleG10SocratesChapter4, {
  'c10-4-ex4-5-q1': {
    understand: { en: "The two printed ratios compare two sides incident at B and the matching sides incident at D.", ta: "கொடுத்த இரு விகிதங்கள் B-இல் சந்திக்கும் இரு பக்கங்களையும் D-இல் சந்திக்கும் பொருந்தும் பக்கங்களையும் ஒப்பிடுகின்றன." },
    plan: { en: "Use side–angle–side similarity. The angle must be included between the compared sides in each triangle.", ta: "பக்கம்–கோணம்–பக்கம் வடிவொற்றுமையைப் பயன்படுத்துக. ஒவ்வொரு முக்கோணத்திலும் ஒப்பிடும் பக்கங்களுக்கு இடைப்பட்ட கோணம் தேவை." },
    verify: { en: "AB and BC meet at B. DE and FD meet at D. Matching these included angles selects option C.", ta: "AB, BC ஆகியவை B-இல் சந்திக்கின்றன. DE, FD ஆகியவை D-இல் சந்திக்கின்றன. இந்த இடைக்கோணங்களைப் பொருத்துவது தேர்வு C." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Identify both included angles.", "ta": "இரு இடைக்கோணங்களையும் அடையாளம் காண்க."}}]
  },
  'c10-4-ex4-5-q2': {
    understand: { en: "The ordered similarity matches N in the first triangle to R in the second.", ta: "கொடுத்த வடிவொற்றுமை வரிசையில் முதல் முக்கோணத்தின் N, இரண்டாம் முக்கோணத்தின் R-உடன் பொருந்துகிறது." },
    plan: { en: "Find the remaining angle in LMN, then transfer it to the matching vertex.", ta: "LMN-இன் மீதிக் கோணத்தைக் கண்டு பொருந்தும் உச்சிக்கு மாற்றுக." },
    verify: { en: "60°, 50° and 70° sum to 180°. As the third angles match, R has 70°.", ta: "60°, 50°, 70° கூடுதல் 180°. மூன்றாம் கோணங்கள் பொருந்துவதால் R = 70°." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find N and match it with R.", "ta": "N-ஐக் கண்டு R-உடன் பொருத்துக."}}]
  },
  'c10-4-ex4-5-q3': {
    understand: { en: "C is the right angle, so the equal legs meet there. AB is opposite the right angle.", ta: "C செங்கோணம் என்பதால் சமப் பக்கங்கள் அங்கே சந்திக்கின்றன. AB செங்கோணத்திற்கு எதிரே உள்ளது." },
    plan: { en: "Apply Pythagoras to the two 5 cm legs.", ta: "இரு 5 செ.மீ பக்கங்களுக்குப் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துக." },
    verify: { en: "Squaring 5√2 gives 50, the sum of the two leg squares.", ta: "5√2-ஐ வர்க்கப்படுத்தினால் 50. அதுவே இரு பக்க வர்க்கங்களின் கூடுதல்." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the hypotenuse of the isosceles right triangle.", "ta": "இருசமபக்கச் செங்கோண முக்கோணத்தின் கர்ணத்தைக் காண்க."}}]
  },
  'c10-4-ex4-5-q4': {
    understand: { en: "The parallel ST creates a smaller triangle sharing vertex P with the full triangle. The given lengths 2 and 3 are pieces of the full side PQ.", ta: "ST இணைக்கோடு முழு முக்கோணத்தின் P உச்சியைப் பகிரும் சிறிய முக்கோணத்தை உருவாக்குகிறது. 2, 3 ஆகியவை PQ முழுப் பக்கத்தின் பகுதிகள்." },
    plan: { en: "Add the two pieces to find PQ. Square the whole-to-small length ratio for the area ratio.", ta: "PQ-ஐக் காண இரு பகுதிகளையும் கூட்டுக. பரப்பு விகிதத்திற்கு முழுப் பக்கம், சிறிய பக்கம் ஆகியவற்றின் விகிதத்தை வர்க்கப்படுத்துக." },
    verify: { en: "The lengths scale by 5/2 in two directions, so areas scale by 25/4.", ta: "இரு திசைகளிலும் நீளங்கள் 5/2 மடங்காகின்றன. எனவே பரப்பு விகிதம் 25/4." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the full side and square the corresponding scale.", "ta": "முழுப் பக்கத்தைக் கண்டு பொருந்தும் விகிதத்தை வர்க்கப்படுத்துக."}}]
  },
  'c10-4-ex4-5-q5': {
    understand: { en: "Corresponding lengths in similar triangles share one scale. This applies to each side and to the perimeter.", ta: "வடிவொத்த முக்கோணங்களின் பொருந்தும் நீளங்கள் ஒரே விகிதத்தைக் கொண்டுள்ளன. இது ஒவ்வொரு பக்கத்திற்கும் சுற்றளவுக்கும் பொருந்தும்." },
    plan: { en: "Reduce the perimeter ratio, then apply the resulting factor to PQ.", ta: "சுற்றளவு விகிதத்தைச் சுருக்கிப் பெறும் காரணியை PQ-க்குப் பயன்படுத்துக." },
    verify: { en: "The ratio 15:10 reduces to 3:2, as does 36:24.", ta: "15:10 என்ற விகிதமும் 36:24 என்ற சுற்றளவு விகிதமும் 3:2 ஆகச் சுருங்குகின்றன." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Use the perimeter ratio to find the corresponding side.", "ta": "சுற்றளவு விகிதத்தால் பொருந்தும் பக்கத்தைக் காண்க."}}]
  },
  'c10-4-ex4-5-q6': {
    understand: { en: "DE is parallel to BC. The two triangles share angle A, and AD and AE are corresponding portions of AB and AC.", ta: "DE, BC-க்கு இணை. இரு முக்கோணங்களுக்கும் A கோணம் பொது. AD, AE ஆகியவை AB, AC பக்கங்களில் பொருந்தும் பகுதிகள்." },
    plan: { en: "Use similarity to multiply AC by the fraction AD/AB.", ta: "வடிவொற்றுமைப்படி AC-ஐ AD/AB பின்னத்தால் பெருக்குக." },
    verify: { en: "Both AD/AB and 1.4/2.4 reduce to 7/12.", ta: "AD/AB மற்றும் 1.4/2.4 இரண்டும் 7/12 ஆகச் சுருங்குகின்றன." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Compare the corresponding ratios to find AE.", "ta": "AE-ஐக் காணப் பொருந்தும் விகிதங்களை ஒப்பிடுக."}}]
  },
  'c10-4-ex4-5-q7': {
    understand: { en: "The internal bisector at A cuts BC into lengths 6 and 3. Those parts correspond to sides AB and AC respectively.", ta: "A-இன் உள்கோண இருசமவெட்டி BC-ஐ 6, 3 எனப் பிரிக்கிறது. அவை முறையே AB, AC பக்கங்களுடன் பொருந்துகின்றன." },
    plan: { en: "Apply the angle-bisector theorem to determine the ratio AB:AC, then solve for AC.", ta: "கோண இருசமவெட்டித் தேற்றத்தால் AB:AC விகிதத்தைக் கண்டு AC-ஐத் தீர்க்கவும்." },
    verify: { en: "The answer 4 cm makes 8:4 equal to 6:3, both two to one.", ta: "4 செ.மீ என்ற விடையால் 8:4 மற்றும் 6:3 சமம். இரண்டும் 2:1." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Relate the adjacent sides to the two base segments.", "ta": "அடுத்துள்ள பக்கங்களை இரு அடி நீளங்களுடன் தொடர்புபடுத்துக."}}]
  },
  'c10-4-ex4-5-q8': {
    understand: { en: "The altitude AD to the hypotenuse splits the right triangle into two smaller similar right triangles.", ta: "கர்ணத்தின் மேல் AD என்ற உயரம் செங்கோண முக்கோணத்தை இரண்டு சிறிய வடிவொத்த செங்கோண முக்கோணங்களாகப் பிரிக்கிறது." },
    plan: { en: "Use similarity to express AD as the geometric mean of BD and DC. Then multiply the proportion through.", ta: "வடிவொற்றுமையால் AD-ஐ BD, DC ஆகியவற்றின் பெருக்குச் சராசரியாக எழுதுக. பிறகு விகிதத்தில் குறுக்காகப் பெருக்குக." },
    verify: { en: "The repeated middle length in BD:AD = AD:DC squares upon cross-multiplication, giving the product in option C.", ta: "BD:AD = AD:DC-இல் மீண்டும் வரும் நடு நீளம் குறுக்குப் பெருக்கலில் வர்க்கமாகிறது. அது C தேர்விலுள்ள பெருக்கலைத் தருகிறது." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Use the similarity relation across the altitude.", "ta": "உயரத்தின் இருபக்கங்களிலும் வடிவொற்றுமைத் தொடர்பைப் பயன்படுத்துக."}}]
  },
  'c10-4-ex4-5-q9': {
    understand: { en: "The two tops differ vertically by the difference of the pole heights, while their horizontal gap is 12 m.", ta: "இரு உச்சிகளின் செங்குத்து வேறுபாடு கம்ப உயரங்களின் வேறுபாடு. கிடைத்தள இடைவெளி 12 மீ." },
    plan: { en: "Subtract the heights and use the result together with the horizontal gap in Pythagoras.", ta: "உயரங்களைக் கழித்து, அந்த முடிவையும் கிடைத்தள இடைவெளியையும் பிதாகரஸ் தேற்றத்தில் பயன்படுத்துக." },
    verify: { en: "The top-to-top distance completes a 5–12–13 triangle. The square of 13 is 169, matching 25 + 144.", ta: "இரு உச்சித் தொலைவு 5–12–13 முக்கோணத்தை நிறைவு செய்கிறது. 13-இன் வர்க்கம் 169 என்பது 25 + 144 உடன் பொருந்துகிறது." },
    historicalMarks: 1,
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the perpendicular legs between the two tops.", "ta": "இரு உச்சிகளுக்கிடையேயான செங்குத்துப் பக்கங்களைக் காண்க."}}]
  },
  'c10-4-ex4-5-q10': {
    understand: { en: "The right angle at A allows PQ to be computed. The requested angle uses PQ, QR and PR in a second triangle.", ta: "A-இன் செங்கோணத்தால் PQ-ஐக் கணக்கிடலாம். கேட்ட கோணம் PQ, QR, PR ஆகியவற்றைக் கொண்ட இரண்டாம் முக்கோணத்தில் உள்ளது." },
    plan: { en: "Calculate PQ from the 6 and 8 cm legs. Test the three resulting sides with the converse of Pythagoras.", ta: "6, 8 செ.மீ பக்கங்களால் PQ-ஐக் காண்க. கிடைக்கும் மூன்று பக்கங்களையும் பிதாகரஸ் தேற்ற மறுதலையால் சோதிக்கவும்." },
    verify: { en: "The sides 10, 24, 26 are twice those of a 5–12–13 triangle. The right angle is opposite PR, at Q.", ta: "10, 24, 26 பக்கங்கள் 5–12–13 முக்கோணப் பக்கங்களின் இருமடங்கு. செங்கோணம் PR-க்கு எதிரே Q-இல் உள்ளது." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find PQ and identify the angle opposite the longest side.", "ta": "PQ-ஐக் கண்டு நீண்ட பக்கத்திற்கு எதிரான கோணத்தை அடையாளம் காண்க."}}]
  },
  'c10-4-ex4-5-q11': {
    understand: { en: "A tangent meets the circle once. The radius relevant to this angle joins the centre to that common point.", ta: "தொடுகோடு வட்டத்தை ஒருமுறை சந்திக்கிறது. இந்தக் கோணத்திற்குரிய ஆரம் மையத்தையும் அந்தப் பொதுப் புள்ளியையும் இணைக்கிறது." },
    plan: { en: "Apply the tangent-radius theorem at the common point.", ta: "பொதுப் புள்ளியில் தொடுகோடு–ஆரம் தேற்றத்தைப் பயன்படுத்துக." },
    verify: { en: "The perpendicular foot of the centre on the tangent lies exactly one radius away, which is its point of contact.", ta: "தொடுகோட்டின் மீது மையத்தின் செங்குத்தடி ஓர் ஆரத் தொலைவில் உள்ளது. அதுவே தொடுபுள்ளி." },
    historicalMarks: 1,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify where the perpendicular radius meets the tangent.", "ta": "செங்குத்து ஆரம் தொடுகோட்டை எங்கே சந்திக்கிறது என்பதைக் கண்டறிக."}}]
  },
  'c10-4-ex4-5-q12': {
    understand: { en: "The point lies strictly outside the circle. Drawing a diameter circle through it and the centre gives the possible contacts.", ta: "புள்ளி வட்டத்திற்கு வெளியே உள்ளது. அதன் வழியும் மையத்தின் வழியும் செல்லும் விட்ட வட்டம் சாத்தியமான தொடுபுள்ளிகளைத் தருகிறது." },
    plan: { en: "Use the right-angle condition at tangency to identify exactly the two intersections of the original and auxiliary circles.", ta: "தொடுபுள்ளியில் செங்கோண நிபந்தனையைப் பயன்படுத்தி அசல் வட்டம் மற்றும் துணை வட்டத்தின் சரியான இரு வெட்டுப்புள்ளிகளைக் காண்க." },
    verify: { en: "The two contacts are mirror images across the line joining the external point to the centre.", ta: "இரு தொடுபுள்ளிகளும் வெளிப்புள்ளி, மையத்தை இணைக்கும் கோட்டைப் பொறுத்து எதிரொளிப்புகளாகும்." },
    historicalMarks: 1,
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Count both right-angle contact points.", "ta": "இரு செங்கோணத் தொடுபுள்ளிகளையும் எண்ணுக."}}]
  },
  'c10-4-ex4-5-q13': {
    understand: { en: "Two radii and the two tangents make a quadrilateral with right angles at A and B.", ta: "இரு ஆரங்களும் இரு தொடுகோடுகளும் A, B-இல் செங்கோணமுள்ள நாற்கரத்தை அமைக்கின்றன." },
    plan: { en: "Subtract the two right angles and the given 70° exterior-point angle from the quadrilateral angle sum.", ta: "நாற்கரக் கோணக் கூடுதலிலிருந்து இரு செங்கோணங்களையும் கொடுத்த 70° வெளிப்புள்ளிக் கோணத்தையும் கழிக்கவும்." },
    verify: { en: "The central angle and the angle between tangents sum to 180°. Thus 110° pairs with 70°.", ta: "மையக்கோணமும் தொடுகோடுகளுக்கிடையிலான கோணமும் கூடி 180°. எனவே 110°, 70° ஒருசோடி." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Use the two right angles at the contacts.", "ta": "தொடுபுள்ளிகளில் உள்ள இரு செங்கோணங்களைப் பயன்படுத்துக."}}]
  },
  'c10-4-ex4-5-q14': {
    understand: { en: "From C, the lengths CP and CQ are equal. From B, the tangent lengths BQ and BR are equal.", ta: "C-இலிருந்து CP, CQ சம நீளங்கள். B-இலிருந்து BQ, BR சமத் தொடுகோட்டு நீளங்கள்." },
    plan: { en: "Read the segment order C, B, Q and subtract BC from CQ. Transfer the remaining length at B to BR.", ta: "C, B, Q என்ற வரிசையைப் படித்து CQ-லிருந்து BC-ஐக் கழிக்கவும். B-இல் மீதமுள்ள நீளத்தை BR-க்கு மாற்றுக." },
    verify: { en: "If BR is 4 cm, BQ is 4 cm and C to Q measures 7 + 4 = 11 cm, matching CP.", ta: "BR = 4 செ.மீ எனில் BQ = 4 செ.மீ. C முதல் Q வரை 7 + 4 = 11 செ.மீ. அது CP-யுடன் பொருந்துகிறது." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Match the equal tangent lengths from C and B.", "ta": "C மற்றும் B-இலிருந்து சமத் தொடுகோட்டு நீளங்களைப் பொருத்துக."}}]
  },
  'c10-4-ex4-5-q15': {
    understand: { en: "The figure marks 60° between the tangent ray PR and chord PQ. OP is perpendicular to PR and OP equals OQ.", ta: "படம் PR தொடுகதிருக்கும் PQ நாணுக்கும் இடையில் 60°-ஐக் குறிக்கிறது. OP, PR-க்குச் செங்குத்து; OP, OQ சமம்." },
    plan: { en: "Subtract the marked angle from the right angle at P. Use the equal base angles to compute the angle at O.", ta: "P-இன் செங்கோணத்திலிருந்து குறித்த கோணத்தைக் கழிக்கவும். சம அடிக்கோணங்களால் O-இன் கோணத்தைக் கணக்கிடுக." },
    verify: { en: "The triangle angles 30°, 30° and 120° sum to 180°, and the 30° angle at P complements 60°.", ta: "30°, 30°, 120° என்ற முக்கோணக் கோணங்கள் கூடி 180°. P-இலுள்ள 30°, 60° கோணத்தின் நிரப்புக் கோணம்." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Find the base angle of triangle POQ and double it in the angle sum.", "ta": "POQ முக்கோணத்தின் அடிக்கோணத்தைக் கண்டு கோணக் கூடுதலில் இரட்டிப்பாக்குக."}}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter4, {
  'c10-4-unit-q1-i': {
    understand: { en: "CE is perpendicular to AB and BD is perpendicular to AC. The two triangles have the same angle at A.", ta: "CE, AB-க்குச் செங்குத்து; BD, AC-க்குச் செங்குத்து. இரு முக்கோணங்களிலும் A கோணம் ஒன்றே." },
    plan: { en: "Match the right angles first, then the common A angle. Apply angle–angle similarity in the correct vertex order.", ta: "முதலில் செங்கோணங்களைப் பொருத்துக. பின்னர் பொது A கோணத்தைப் பொருத்துக. சரியான உச்சி வரிசையில் கோணம்–கோணம் வடிவொற்றுமையைப் பயன்படுத்துக." },
    verify: { en: "The correspondence is A with A, E with D and C with B. The unmatched angles are equal because both triangle angle sums are 180°.", ta: "உச்சிப் பொருத்தம் A-க்கு A, E-க்கு D, C-க்கு B. இரு முக்கோணக் கோணக் கூடுதலும் 180° என்பதால் மீதிக் கோணங்கள் சமம்." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Identify the right angle in each triangle.", "ta": "ஒவ்வொரு முக்கோணத்திலும் செங்கோணத்தை அடையாளம் காண்க."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-4-unit-q1-ii': {
    understand: { en: "Both ratios compare a side of AEC with the matching side of ADB. CA and AB are their hypotenuses.", ta: "இரு விகிதங்களும் AEC-இன் ஒரு பக்கத்தை ADB-இன் பொருந்தும் பக்கத்துடன் ஒப்பிடுகின்றன. CA, AB அவற்றின் கர்ணங்கள்." },
    plan: { en: "Recover the similarity from the right angles and shared A angle. Match their hypotenuses and the perpendicular legs CE and DB.", ta: "செங்கோணங்களாலும் பொது A கோணத்தாலும் வடிவொற்றுமையைப் பெறுக. கர்ணங்களையும் CE, DB செங்குத்துப் பக்கங்களையும் பொருத்துக." },
    verify: { en: "Dividing CE by CA and DB by AB gives sine of the same A angle. Rearranging this equality independently gives the printed ratio.", ta: "CE-ஐ CA-ஆலும் DB-ஐ AB-ஆலும் வகுத்தால் ஒரே A கோணத்தின் சைன் கிடைக்கும். இந்தச் சமன்பாட்டை மாற்றினால் கொடுத்த விகிதம் கிடைக்கிறது." },
    stages: [{"indexes": [0, 1], "marks": 1, "title": {"en": "Establish the matching angles of AEC and ADB.", "ta": "AEC, ADB முக்கோணங்களின் பொருந்தும் கோணங்களை நிறுவுக."}}, {"indexes": [2], "marks": 1}, {"indexes": [3], "marks": 2}]
  },
  'c10-4-unit-q2': {
    understand: { en: "D is the crossing of BE and AF. The given lengths 6 cm and 4 cm lie on parallel sides AB and EF.", ta: "D என்பது BE, AF வெட்டுப்புள்ளி. 6 செ.மீ, 4 செ.மீ நீளங்கள் AB, EF இணைப் பக்கங்களில் உள்ளன." },
    plan: { en: "Use the two triangles meeting at D to relate BD:DE to AB:EF. Then use CD parallel to AB to recover the height at D.", ta: "D-இல் சந்திக்கும் இரு முக்கோணங்களால் BD:DE-ஐ AB:EF உடன் தொடர்புபடுத்துக. பின்னர் CD, AB-க்கு இணை என்பதால் D-இலுள்ள உயரத்தைக் காண்க." },
    verify: { en: "If the bottom horizontal span is one unit, the two crossing diagonals have height functions 6(1 − t) and 4t. They intersect at t = 3/5 and height 12/5, consistent with x.", ta: "கீழ் கிடைத்தள நீளம் ஓர் அலகெனில் இரு மூலைவிட்ட உயரங்கள் 6(1 − t), 4t. அவை t = 3/5, உயரம் 12/5-இல் சந்திக்கின்றன. இது x-உடன் பொருந்துகிறது." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Use the crossing triangles to find DE.", "ta": "வெட்டும் முக்கோணங்களால் DE-ஐக் காண்க."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-unit-q3': {
    understand: { en: "O is inside ABC. Each printed bisector cuts a side of one of the three smaller triangles with vertex O.", ta: "O என்பது ABC-க்குள் உள்ளது. கொடுத்த ஒவ்வோர் இருசமவெட்டியும் O உச்சி கொண்ட ஒரு சிறிய முக்கோணத்தின் பக்கத்தை வெட்டுகிறது." },
    plan: { en: "Apply the angle-bisector theorem to each of those triangles. Multiply the side ratios and cancel the three distances from O.", ta: "ஒவ்வொரு சிறிய முக்கோணத்திற்கும் கோண இருசமவெட்டித் தேற்றத்தைப் பயன்படுத்துக. பக்க விகிதங்களைப் பெருக்கி O-இலிருந்து உள்ள மூன்று தொலைவுகளை நீக்குக." },
    verify: { en: "Each of OA, OB and OC appears once above and once below in the product. The product is exactly one, so cross-multiplication gives the required equality.", ta: "OA, OB, OC ஒவ்வொன்றும் பெருக்கலில் தொகுதியில் ஒருமுறையும் பகுதியில் ஒருமுறையும் வருகின்றன. பெருக்கல் சரியாக ஒன்று. குறுக்குப் பெருக்கினால் கேட்ட சமம் கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Write the three internal angle-bisector ratios.", "ta": "மூன்று உள்கோண இருசமவெட்டி விகிதங்களை எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-unit-q4': {
    understand: { en: "Equal lengths from A create a smaller isosceles triangle ADE above the base of ABC. The four points form the outside quadrilateral BCED.", ta: "A-லிருந்து சம நீளங்கள் ABC-இன் அடிக்கு மேலாக ADE என்ற சிறிய இருசமபக்க முக்கோணத்தை அமைக்கின்றன. நான்கு புள்ளிகள் BCED என்ற வெளி நாற்கரத்தை உருவாக்குகின்றன." },
    plan: { en: "Prove DE parallel to BC using the side ratios. Use the supplementary opposite angles of the resulting isosceles trapezium to show that it is cyclic.", ta: "பக்க விகிதங்களால் DE, BC-க்கு இணை என நிறுவுக. கிடைக்கும் இருசமபக்கச் சரிவகத்தின் எதிர்க்கோணங்கள் மிகைநிரப்புக் கோணங்கள் என்பதைப் பயன்படுத்தி வட்ட நாற்கரம் எனக் காட்டுக." },
    verify: { en: "An isosceles trapezium has equal angles at each base. The two angles along one nonparallel side add to 180°, so the opposite angles also add to 180°.", ta: "இருசமபக்கச் சரிவகத்தில் ஒவ்வோர் அடியிலும் இரு அடுத்த கோணங்கள் சமம். இணையற்ற ஒரு பக்கத்தின் இரு கோணங்கள் கூடி 180°. அதனால் எதிர்க்கோணங்களின் கூடுதலும் 180°." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use the two pairs of equal lengths to show parallel bases.", "ta": "இரு சம நீளச் சோடிகளால் இணை அடிகளை நிறுவுக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  },
  'c10-4-unit-q5': {
    understand: { en: "The trains travel in perpendicular directions for the same two hours. Their distances from the station form the legs of a right triangle.", ta: "இரு தொடர்வண்டிகளும் ஒரே இரண்டு மணி நேரம் செங்குத்துத் திசைகளில் செல்கின்றன. நிலையத்திலிருந்து அவற்றின் தொலைவுகள் செங்கோண முக்கோணத்தின் பக்கங்கள்." },
    plan: { en: "Multiply each speed by two hours. Apply Pythagoras and factor out the common distance scale.", ta: "ஒவ்வொரு வேகத்தையும் இரு மணி நேரத்தால் பெருக்குக. பிதாகரஸ் தேற்றத்தைப் பயன்படுத்தி பொது நீளக் காரணியை எடுக்கவும்." },
    verify: { en: "The legs are 20 times 2 and 20 times 3, giving a hypotenuse 20 times √(4 + 9) kilometres.", ta: "பக்கங்கள் 20 × 2, 20 × 3. கர்ணம் 20 × √(4 + 9) கி.மீ." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Calculate each train's distance from the station.", "ta": "ஒவ்வொரு தொடர்வண்டிக்கும் நிலையத்திலிருந்து தொலைவைக் கணக்கிடுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-unit-q6-iii': {
    understand: { en: "The sum of the two squared side lengths is independent of whether E is to the left or right of the midpoint D.", ta: "இரு பக்க வர்க்கங்களின் கூடுதல் நடுப்புள்ளி D-க்கு E இடதுபுறமா வலதுபுறமா என்பதில் சார்ந்திருக்காது." },
    plan: { en: "Use a signed coordinate for E on the line BC. Write both squared leg expressions and add them so the mixed terms cancel.", ta: "BC கோட்டில் E-க்கு குறியுடைய ஆயத்தொலைவைக் கொள்க. இரு பக்க வர்க்கக் கோவைகளையும் எழுதி, கலப்பு உறுப்புகள் நீங்கும்படி கூட்டுக." },
    verify: { en: "Reflecting the position of E across D swaps the two squared side expressions and leaves their sum unchanged. At E = D the same sum follows from two congruent right triangles.", ta: "E-ஐ D-ஐப் பொறுத்து எதிரொளித்தால் இரு பக்க வர்க்கக் கோவைகள் இடம் மாறும்; கூடுதல் மாறாது. E = D எனில் இரு சர்வசமச் செங்கோண முக்கோணங்களிலிருந்தும் அதே கூடுதல் கிடைக்கும்." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Express the three squared lengths using one signed coordinate.", "ta": "ஒரே குறியுடைய ஆயத்தொலைவால் மூன்று வர்க்க நீளங்களையும் எழுதுக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-unit-q7': {
    understand: { en: "A horizontal mirror gives equal incidence and reflection angles. The observer's eye is 2 m above ground and the mirror lies between observer and tree.", ta: "கிடைமட்டக் கண்ணாடி சம வீழ்ச்சி, எதிரொளிப்புக் கோணங்களைத் தருகிறது. பார்வையாளரின் கண் தரையிலிருந்து 2 மீ மேலே. கண்ணாடி பார்வையாளருக்கும் மரத்திற்கும் இடையில் உள்ளது." },
    plan: { en: "Use the two right triangles sharing the reflected angle. Compare 20 m with 4 m and multiply the eye height by the ratio.", ta: "எதிரொளிப்புக் கோணத்துடன் உருவாகும் இரு செங்கோண முக்கோணங்களைப் பயன்படுத்துக. 20 மீ-ஐ 4 மீ-உடன் ஒப்பிட்டு கண் உயரத்தை விகிதத்தால் பெருக்குக." },
    verify: { en: "The rise/run ratio for a 10 m tree at 20 m is one half. The observer's 2 m eye height at 4 m gives the same ratio.", ta: "20 மீ தொலைவில் 10 மீ மரத்திற்கான உயரம், தரைத் தொலைவு விகிதம் அரை. 4 மீ தொலைவில் 2 மீ கண் உயரமும் அதே விகிதத்தைத் தருகிறது." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Use the reflected sight line to match the right triangles.", "ta": "எதிரொளித்த பார்வைக்கோட்டால் செங்கோண முக்கோணங்களைப் பொருத்துக."}}, {"indexes": [1], "marks": 2}]
  },
  'c10-4-unit-q8': {
    understand: { en: "In the textbook shadow model, the top of the pillar, the top of the emu and the shadow tip are collinear. The full base is d + s.", ta: "பாடநூலின் நிழல் மாதிரியில் தூண் உச்சி, ஈமு உச்சி, நிழல் முனை ஒரே கோட்டில் உள்ளன. முழு அடிப்பக்கம் d + s ஆகும்." },
    plan: { en: "Match the right triangles with the shared angle at the shadow tip. Solve their height-to-base proportion for s.", ta: "நிழல் முனையில் பொதுக்கோணம் உள்ள செங்கோண முக்கோணங்களைப் பொருத்துக. உயரம், அடி விகிதத்திலிருந்து s-ஐத் தீர்க்கவும்." },
    verify: { en: "If the emu is 11 ft from the pillar, the formula gives a 4 ft shadow. Then 8/4 and 30/(11+4) are both two.", ta: "ஈமு தூணிலிருந்து 11 அடி தொலைவில் எனில் சூத்திரம் 4 அடி நிழலைத் தரும். அப்போது 8/4, 30/(11+4) ஆகிய இரண்டும் இரண்டு." },
    stages: [{"indexes": [0], "marks": 1, "title": {"en": "Mark the two shadow bases and the two heights.", "ta": "நிழல் முக்கோணங்களின் இரு அடிகளையும் இரு உயரங்களையும் குறிக்கவும்."}}, {"indexes": [1], "marks": 1}, {"indexes": [2], "marks": 2}]
  },
  'c10-4-unit-q9': {
    understand: { en: "P, A and C lie on one line, and P, B and D on another. Use directed angles modulo 180° to include either order along each line.", ta: "P, A, C ஒரு கோட்டிலும் P, B, D மற்றொரு கோட்டிலும் உள்ளன. கோட்டின் இரு வரிசைகளுக்கும் 180° அடிப்படையில் திசைக் கோணங்களைப் பயன்படுத்துக." },
    plan: { en: "Use the common chord on the second circle to match the angles at C and B. Use the tangent–chord theorem on the first circle to match the same angle to the tangent at P.", ta: "இரண்டாம் வட்டத்தின் பொது நாணால் C, B கோணங்களைப் பொருத்துக. முதல் வட்டத்தின் தொடுகோடு–நாண் தேற்றத்தால் அதே கோணத்தை P-இன் தொடுகோட்டுடன் பொருத்துக." },
    verify: { en: "For example, in a unit circle with P = (0,1), A = (1,0), B = (−1,0), take the second circle centred at P through A and B. Then C and D both have height 2, and the tangent at P is horizontal.", ta: "எடுத்துக்காட்டாக ஓரலகு வட்டத்தில் P = (0,1), A = (1,0), B = (−1,0) என்க. இரண்டாம் வட்டத்தின் மையம் P, அது A, B வழியாகச் செல்லட்டும். அப்போது C, D உயரங்கள் 2; P-இன் தொடுகோடு கிடைக்கோடு." },
    stages: [{"indexes": [0], "marks": 2, "title": {"en": "Use the second circle to connect the angles at C and B.", "ta": "C, B கோணங்களைத் தொடர்புபடுத்த இரண்டாம் வட்டத்தைப் பயன்படுத்துக."}}, {"indexes": [1], "marks": 2}, {"indexes": [2], "marks": 1}]
  }
  });
  Object.assign(window.TriggleG10SocratesChapter4, {
'c10-4-example-4-28': {
      understand: bilingual(
        "Which circle contains the endpoints of the chord, and which circle touches the chord at its midpoint?",
        "நாணின் முனைகள் எந்த வட்டத்தில் உள்ளன? எந்த வட்டம் நாணை அதன் நடுப்புள்ளியில் தொடுகிறது?"
      ),
      plan: bilingual(
        "Draw the radius OA to the point of tangency and the larger radius OB to a chord endpoint. Use OA perpendicular to BC to find half the chord, then double it.",
        "தொடுபுள்ளிக்கு OA ஆரத்தையும் நாணின் முனைக்கு OB என்ற பெரிய ஆரத்தையும் வரைக. OA என்பது BC-க்குச் செங்குத்து என்பதைப் பயன்படுத்தி அரை நாணைக் காண்க. பின்னர் இரட்டிக்கவும்."
      ),
      verify: bilingual(
        "Place the centre at (0, 0) and the tangent chord on the line y = −4. The outer circle equation gives x² + 16 = 25, so the chord endpoints have x-coordinates −3 and 3.",
        "மையத்தை (0, 0)-இல் வைத்து, தொடும் நாணை y = −4 என்ற கோட்டில் கொள்க. வெளி வட்டச் சமன்பாட்டிலிருந்து x² + 16 = 25. எனவே நாணின் முனைகளின் x ஆயத்தொலைவுகள் −3, 3."
      ),
      stages: [
        stage([0,1], 1, "Identify the radius perpendicular to the chord", "நாணுக்குச் செங்குத்தான ஆரத்தைக் கண்டறிதல்"),
        stage([2], 1, "Find and double the half-chord", "அரை நாணைக் கண்டு இரட்டித்தல்")
      ],
      working: {
        0: {mathTa: display(String.raw`AB=\sqrt{5^2-4^2}=3\text{ செ.மீ.}\implies BC=6\text{ செ.மீ.}`, "அரை நாண் AB = 3 செ.மீ., முழு நாண் BC = 6 செ.மீ.")},
        1: {mathTa: display(String.raw`OA=4\text{ செ.மீ.},\quad OB=5\text{ செ.மீ.},\quad OA\perp BC`, "OA = 4 செ.மீ., OB = 5 செ.மீ., OA ⟂ BC.")},
        2: {mathTa: display(String.raw`\begin{aligned}AB^2&=5^2-4^2=9\\AB&=3\text{ செ.மீ.}\\BC&=2AB=6\text{ செ.மீ.}\end{aligned}`, "AB² = 9, AB = 3 செ.மீ. எனவே BC = 6 செ.மீ.")}
      },
      answerMath: {
        en: display(String.raw`BC=6\text{ cm}`, "BC = 6 cm."),
        ta: display(String.raw`BC=6\text{ செ.மீ.}`, "BC = 6 செ.மீ.")
      }
    },
    'c10-4-example-4-29': {
      understand: bilingual(
        "What line through P makes a right angle with the radius OP?",
        "P வழியாக OP ஆரத்துடன் செங்கோணம் அமைக்கும் கோடு எது?"
      ),
      plan: bilingual(
        "Draw the radius to P. Mark equal distances on either side of P on the radius line, then use intersecting equal compass arcs to construct a perpendicular through P.",
        "P வரை ஆரத்தை வரைக. ஆரக்கோட்டில் P-இன் இருபுறமும் சம தூரங்களைக் குறிக்கவும். அந்தப் புள்ளிகளிலிருந்து சம ஆர விற்களை வெட்டச் செய்து P வழியாகச் செங்குத்து வரைக."
      ),
      verify: bilingual(
        "For any other point X on the perpendicular, OX² = OP² + PX² is greater than 3². So P is its only point on the circle.",
        "செங்குத்துக் கோட்டிலுள்ள மற்றொரு புள்ளி X-க்கு OX² = OP² + PX² என்பது 3²-ஐ விட அதிகம். எனவே அந்தக் கோட்டில் P மட்டுமே வட்டத்தின் மீது உள்ளது."
      ),
      stages: [
        stage([0,1], 1, "Draw the circle and mark the radius", "வட்டத்தை வரைந்து ஆரத்தைக் குறித்தல்"),
        stage([2,3], 1, "Construct and justify the perpendicular tangent", "செங்குத்துத் தொடுகோட்டை வரைந்து நிறுவுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`OP=3\text{ செ.மீ.},\quad TT'\perp OP`, "OP = 3 செ.மீ., TT′ ஆனது P-இல் OP-க்குச் செங்குத்து.")},
        1: {mathTa: display(String.raw`OP=r=3\text{ செ.மீ.}`, "OP = ஆரம் = 3 செ.மீ.")},
        2: {mathTa: display(String.raw`\angle OPT=\angle OPT'=90^\circ\implies TT'\text{ தொடுகோடு}`, "∠OPT = ∠OPT′ = 90°. எனவே TT′ தொடுகோடு.")}
      },
      answerMath: {
        en: display(String.raw`TT'\perp OP\quad\text{at }P`, "TT′ is the tangent, perpendicular to radius OP at P."),
        ta: display(String.raw`P\text{-இல் }TT'\perp OP`, "TT′ என்பது P-இல் OP-க்குச் செங்குத்தான தொடுகோடு.")
      }
    },
    'c10-4-example-4-30': {
      understand: bilingual(
        "Which inscribed angle is subtended by chord LM and on which side of LM must its copied ray lie?",
        "LM நாண் எந்த வட்டக்கோணத்தைத் தாங்குகிறது? அந்தக் கோணத்தை நகலெடுக்கும் கதிர் LM-இன் எந்தப் புறத்தில் அமைய வேண்டும்?"
      ),
      plan: bilingual(
        "Draw a chord LM and choose N on the circle distinct from its ends. Copy ∠MNL onto L on the opposite side of LM from N, then extend the copied ray to a line.",
        "LM நாணை வரைந்து அதன் முனைகள் அல்லாத N என்ற வட்டப் புள்ளியைத் தேர்ந்தெடுக்கவும். N இருக்கும் புறத்துக்கு எதிர்ப்புறத்தில் L-இல் ∠MNL-ஐ நகலெடுக்கவும். நகலெடுத்த கதிரை முழுக் கோடாக நீட்டிக்கவும்."
      ),
      verify: bilingual(
        "The copied angle and the inscribed angle stand on the same chord from opposite segments. The converse tangent–chord result guarantees tangency at L, and the resulting line is perpendicular to OL.",
        "நகலெடுத்த கோணமும் வட்டக்கோணமும் ஒரே நாணை எதிரெதிர் வட்டத்துண்டுகளிலிருந்து தாங்குகின்றன. தொடுகோடு–நாண் தேற்றத்தின் மறுதலைப்படி L-இல் தொடுகோடு கிடைக்கிறது. அக்கோடு OL-க்குச் செங்குத்தாக அமையும்."
      ),
      stages: [
        stage([0,1], 1, "Draw the chord and its inscribed angle", "நாணையும் அதற்குரிய வட்டக்கோணத்தையும் வரைதல்"),
        stage([2,3], 1, "Copy the alternate angle and justify the tangent", "மாற்றுக் கோணத்தை நகலெடுத்துத் தொடுகோட்டை நிறுவுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`r=4\text{ செ.மீ.},\quad\angle TLM=\angle MNL`, "ஆரம் 4 செ.மீ., ∠TLM = ∠MNL.")},
        1: {mathTa: display(String.raw`\text{நாண் }LM\quad\longrightarrow\quad\text{வட்டக்கோணம் }\angle MNL`, "LM என்ற நாண் ∠MNL என்ற வட்டக்கோணத்தைத் தாங்குகிறது.")},
        2: {mathTa: display(String.raw`\angle TLM=\angle MNL\implies TT'\text{ தொடுகோடு}`, "∠TLM = ∠MNL என்பதால் TT′ தொடுகோடு.")},
        3: {mathTa: display(String.raw`\angle TLM=\angle MNL\iff TT'\text{ என்பது }L\text{-இல் தொடுகோடு}`, "∠TLM = ∠MNL எனில், மேலும் எனில் மட்டுமே TT′ என்பது L-இல் தொடுகோடு.")}
      },
      answerMath: {
        en: display(String.raw`\begin{aligned}\angle TLM&=\angle MNL\\TT'&:\ \text{tangent at }L\end{aligned}`, "TT′ is tangent at L."),
        ta: display(String.raw`\begin{aligned}\angle TLM&=\angle MNL\\TT'&:\ L\text{-இல் தொடுகோடு}\end{aligned}`, "TT′ என்பது L-இல் தொடுகோடு.")
      }
    },
    'c10-4-example-4-31': {
      understand: bilingual(
        "Which segment should be the diameter of the auxiliary circle so that each possible tangent point gives a right angle?",
        "ஒவ்வொரு தொடுபுள்ளியிலும் செங்கோணம் கிடைக்க துணை வட்டத்தின் விட்டமாக எந்தக் கோட்டுத்துண்டை எடுக்க வேண்டும்?"
      ),
      plan: bilingual(
        "Draw the given circle with radius 3 cm and a point P at distance 8 cm. Bisect OP and use it as the diameter of a second circle. Join its two intersections with the given circle to P.",
        "ஆரம் 3 செ.மீ. கொண்ட வட்டத்தை வரைந்து, மையத்திலிருந்து 8 செ.மீ. தொலைவில் P-ஐக் குறிக்கவும். OP-ஐ இருசமமாகப் பிரித்து அதைத் துணை வட்டத்தின் விட்டமாகக் கொள்க. இரு வட்டங்களும் வெட்டும் புள்ளிகளை P உடன் இணைக்கவும்."
      ),
      verify: bilingual(
        "Using O = (0, 0) and P = (8, 0), the intersection points have x-coordinate 9/8 and y-coordinates ±3√55/8. Their distance to P is √55 cm, which agrees with the measured 7.4 cm.",
        "O = (0, 0), P = (8, 0) எனில் இரு வெட்டுப்புள்ளிகளின் x ஆயத்தொலைவு 9/8, y ஆயத்தொலைவுகள் ±3√55/8. அவற்றிலிருந்து P வரையிலான தூரம் √55 செ.மீ.; அளந்த 7.4 செ.மீ.-உடன் பொருந்துகிறது."
      ),
      stages: [
        stage([0,1], 2, "Draw the given circle and bisect OP", "கொடுக்கப்பட்ட வட்டத்தை வரைந்து OP-ஐ இருசமமாகப் பிரித்தல்"),
        stage([2], 2, "Find and join the two tangency points", "இரு தொடுபுள்ளிகளைக் கண்டு இணைத்தல்"),
        stage([3], 2, "Check both measured lengths", "அளந்த இரு நீளங்களையும் சரிபார்த்தல்"),
        stage([4], 2, "Prove tangency using the semicircle", "அரைவட்டத்தைப் பயன்படுத்தித் தொடுகோடுகளை நிறுவுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`r=\frac62=3\text{ செ.மீ.},\quad OP=8\text{ செ.மீ.}`, "ஆரம் r = 3 செ.மீ., OP = 8 செ.மீ.")},
        1: {mathTa: display(String.raw`r=3\text{ செ.மீ.},\quad OP=8\text{ செ.மீ.},\quad OM=MP=4\text{ செ.மீ.}`, "r = 3 செ.மீ., OP = 8 செ.மீ., OM = MP = 4 செ.மீ.")},
        2: {mathTa: display(String.raw`PA=PB\approx7.4\text{ செ.மீ.}`, "PA = PB ≈ 7.4 செ.மீ.")},
        3: {mathTa: display(String.raw`\begin{aligned}PA^2&=8^2-3^2=55\\PA&=\sqrt{55}\text{ செ.மீ.}\approx7.4\text{ செ.மீ.}\end{aligned}`, "PA² = 55. எனவே PA = √55 செ.மீ. ≈ 7.4 செ.மீ.")},
        4: {mathTa: display(String.raw`\angle OAP=\angle OBP=90^\circ\quad\text{(அரைவட்டக் கோணங்கள்)}`, "∠OAP = ∠OBP = 90°, இவை அரைவட்டக் கோணங்கள்.")}
      },
      answerMath: {
        en: display(String.raw`\begin{aligned}PA=PB&=\sqrt{55}\text{ cm}\\&\approx7.4\text{ cm}\end{aligned}`, "PA and PB are the two tangents. Their measured lengths are about 7.4 cm."),
        ta: display(String.raw`\begin{aligned}PA=PB&=\sqrt{55}\text{ செ.மீ.}\\&\approx7.4\text{ செ.மீ.}\end{aligned}`, "PA, PB இரு தொடுகோடுகள். அளந்த நீளம் சுமார் 7.4 செ.மீ.")
      },
      historicalMarks: 8
    },
    'c10-4-example-4-32': {
      understand: bilingual(
        "What are the side ratios at the three midpoint intersections of the medians?",
        "நடுக்கோடுகள் தொடும் மூன்று நடுப்புள்ளிகளிலும் பக்க விகிதங்கள் என்ன?"
      ),
      plan: bilingual(
        "Identify the three midpoint ratios in cyclic order. Multiply them and use the converse direction of Ceva’s theorem to establish concurrence.",
        "மூன்று நடுப்புள்ளிகளுக்குரிய விகிதங்களைச் சுழற்சி வரிசையில் காண்க. அவற்றைப் பெருக்கி, சீவா தேற்றத்தின் மறுதலை வழியே ஒருங்கிசைவைக் காண்க."
      ),
      verify: bilingual(
        "The point with position vector (A + B + C)/3 lies two thirds of the way from each vertex to its opposite midpoint. It therefore belongs to all three medians.",
        "(A + B + C)/3 என்ற நிலைத் திசையன் கொண்ட புள்ளி ஒவ்வொரு முனையிலிருந்தும் எதிர்ப்பக்க நடுப்புள்ளி செல்லும் வழியில் மூன்றில் இரண்டு பங்கு தூரத்தில் உள்ளது. எனவே அது மூன்று நடுக்கோடுகளிலும் அமைகிறது."
      ),
      stages: [
        stage([0,1,2], 1, "Write the three midpoint ratios", "மூன்று நடுப்புள்ளி விகிதங்களை எழுதுதல்"),
        stage([3], 1, "Use Ceva’s theorem to conclude concurrence", "சீவா தேற்றத்தைப் பயன்படுத்தி ஒருங்கிசைவை நிறுவுதல்")
      ],
      working: {
        2: {mathTa: display(String.raw`\frac{BD}{DC}=1\quad(1),\qquad\frac{CE}{EA}=1\quad(2),\qquad\frac{AF}{FB}=1\quad(3)`, "BD/DC = 1, CE/EA = 1, AF/FB = 1.")},
        3: {mathTa: display(String.raw`\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1\implies\text{நடுக்கோடுகள் ஒரே புள்ளியில் சந்திக்கும்}`, "விகிதங்களின் பெருக்கற்பலன் 1. எனவே நடுக்கோடுகள் ஒரே புள்ளியில் சந்திக்கும்.")}
      },
      answerMath: {
        en: display(String.raw`\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1`, "The medians are concurrent by Ceva’s theorem."),
        ta: display(String.raw`\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1`, "சீவா தேற்றப்படி நடுக்கோடுகள் ஒரே புள்ளியில் சந்திக்கும்.")
      }
    },
    'c10-4-example-4-33': {
      understand: bilingual(
        "What feature of Fig. 4.73 allows Ceva’s theorem, and which side length fixes the absolute values of BD and DC?",
        "படம் 4.73-இல் சீவா தேற்றத்தைப் பயன்படுத்த உதவும் அமைப்பு எது? எந்தப் பக்க நீளம் BD, DC ஆகியவற்றின் மதிப்புகளை நிர்ணயிக்கிறது?"
      ),
      plan: bilingual(
        "Use the concurrence of AD, BE and CF shown in the figure. Insert the two given ratios into Ceva’s product, then divide the base length 15 according to the resulting ratio.",
        "படத்தில் AD, BE, CF ஆகியவை ஒரே புள்ளியில் சந்திப்பதைப் பயன்படுத்துக. தரப்பட்ட இரு விகிதங்களைச் சீவாவின் பெருக்கலில் பிரதியிட்டு, கிடைக்கும் விகிதத்தில் அடிப்பக்க நீளம் 15-ஐப் பிரிக்கவும்."
      ),
      verify: bilingual(
        "The candidate pieces sum to 12 + 3 = 15, and the cyclic product is (12/3)(5/8)(2/5) = 1. This verifies the concurrence shown in the figure.",
        "கிடைத்த துண்டுகளின் கூடுதல் 12 + 3 = 15. சுழற்சி விகிதங்களின் பெருக்கற்பலன் (12/3)(5/8)(2/5) = 1. இது படத்தில் காட்டப்பட்ட ஒரே புள்ளிச் சந்திப்பைச் சரிபார்க்கிறது."
      ),
      stages: [
        stage([0,1,2], 1, "Find the missing ratio using Ceva", "சீவா தேற்றத்தால் விடுபட்ட விகிதத்தைக் காணுதல்"),
        stage([3], 1, "Divide the base in that ratio", "அந்த விகிதத்தில் அடிப்பக்கத்தைப் பிரித்தல்")
      ],
      working: {
        1: {mathTa: display(String.raw`\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1\quad(1)`, "BD/DC × CE/EA × AF/FB = 1.")},
        2: {mathTa: display(String.raw`\frac{x}{y}\times\frac58\times\frac25=1\implies x=4y\quad(2)`, "(x/y) × (5/8) × (2/5) = 1. எனவே x = 4y.")},
        3: {mathTa: display(String.raw`\begin{aligned}x+y&=15\quad(3)\\4y+y&=15\implies y=3\\BD&=12,\quad DC=3\end{aligned}`, "x + y = 15, x = 4y. எனவே BD = 12, DC = 3.")}
      }
    },
    'c10-4-example-4-34': {
      understand: bilingual(
        "Which tree lies on a side extension in Fig. 4.74, and how does that affect the sign of the directed ratio?",
        "படம் 4.74-இல் எந்த மரம் பக்கத்தின் நீட்சியில் உள்ளது? திசையுள்ள விகிதத்தின் குறியை அது எவ்வாறு மாற்றுகிறது?"
      ),
      plan: bilingual(
        "Use the figure to take R beyond B on line AB. Apply Menelaus with the positive lengths BP/PC, CQ/QA and RA/RB, which must multiply to 1 for this exterior intersection.",
        "படத்தின்படி AB கோட்டில் B-க்கு அப்பால் R-ஐ எடுத்துக்கொள்க. BP/PC, CQ/QA, RA/RB ஆகிய மிகை நீள விகிதங்களுடன் மெனிலாஸ் தேற்றத்தைப் பயன்படுத்துக. இந்த வெளிப்புற வெட்டுக்கு அவற்றின் பெருக்கற்பலன் 1 ஆக வேண்டும்."
      ),
      verify: bilingual(
        "In directed form, AR/RB is negative because the directions are opposite. Thus the directed product is −1, also confirming that P, Q and R are collinear.",
        "திசையுள்ள வடிவத்தில் AR, RB ஆகியவற்றின் திசைகள் எதிரெதிரானவை. எனவே AR/RB குறை விகிதம். திசையுள்ள பெருக்கற்பலன் −1 என்பதும் P, Q, R ஒரே நேர்க்கோட்டில் இருப்பதை நிறுவுகிறது."
      ),
      stages: [
        stage([0,1], 1, "Identify the side positions and state Menelaus", "பக்க நிலைகளைக் கண்டறிந்து மெனிலாஸ் தேற்றத்தைக் கூறுதல்"),
        stage([2,3], 1, "Evaluate the product and conclude collinearity", "பெருக்கற்பலனைக் கணக்கிட்டு ஒரே கோட்டில் அமைவதை நிறுவுதல்")
      ],
      working: {
        0: {mathTa: display(String.raw`\frac{BP}{PC}\cdot\frac{CQ}{QA}\cdot\frac{RA}{RB}\overset{?}{=}1`, "BP/PC × CQ/QA × RA/RB என்பது 1-க்குச் சமமா எனச் சோதிக்கவும்.")},
        1: {mathTa: display(String.raw`\begin{aligned}BP&=2\text{ மீ.},\quad PC=6\text{ மீ.},\quad CQ=3\text{ மீ.}\\QA&=5\text{ மீ.},\quad RA=10\text{ மீ.},\quad RB=2\text{ மீ.}\end{aligned}`, "BP = 2 மீ., PC = 6 மீ., CQ = 3 மீ., QA = 5 மீ., RA = 10 மீ., RB = 2 மீ.")},
        3: {mathTa: display(String.raw`\frac{BP}{PC}\cdot\frac{CQ}{QA}\cdot\frac{RA}{RB}=1\implies P,Q,R\text{ ஒரே நேர்க்கோட்டில் உள்ளன}`, "விகிதங்களின் பெருக்கற்பலன் 1. எனவே P, Q, R ஒரே நேர்க்கோட்டில் உள்ளன.")}
      },
      answerMath: {
        en: display(String.raw`\frac{BP}{PC}\cdot\frac{CQ}{QA}\cdot\frac{RA}{RB}=1`, "The trees P, Q and R lie on one straight line."),
        ta: display(String.raw`\frac{BP}{PC}\cdot\frac{CQ}{QA}\cdot\frac{RA}{RB}=1`, "P, Q, R ஆகிய மரங்கள் ஒரே நேர்க்கோட்டில் உள்ளன.")
      }
    }
  });
})();
