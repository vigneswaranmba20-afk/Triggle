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
})();
