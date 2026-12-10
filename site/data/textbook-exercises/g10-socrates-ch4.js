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
})();
