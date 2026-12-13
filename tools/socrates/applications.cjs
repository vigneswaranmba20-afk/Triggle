// Original short applications. Preserve the language-independent numbers and
// the student's own attempt separately from the worked reasoning.
'use strict';
const problems={};
function add(id,answer,trap,en,ta){
 const fields=['stem','hint','clue','feedback','solution'];
 const item={answer,trap};
 for(const [i,key] of fields.entries())item[key]={en:en[i],ta:ta[i]};
 problems[id]=item;
}
add('types',1,3,
 ['How many distinct digits does the lock code 555 use?','Separate positions from values.','Write one copy of each digit you see.','Three counts the positions, including repeats.','Every position uses 5, so the set is {5}. Its cardinality is 1.'],
 ['555 என்ற பூட்டுக் குறியீட்டில் எத்தனை வெவ்வேறு இலக்கங்கள் உள்ளன?','இடங்களையும் மதிப்புகளையும் வேறுபடுத்துக.','ஒவ்வொரு இலக்கத்தையும் ஒருமுறை மட்டும் எழுதுக.','மூன்று என்பது மீண்டும் வரும் இலக்கம் உட்பட இடங்களின் எண்ணிக்கை.','எல்லா இடங்களிலும் 5 உள்ளது. கணம் {5}. ஆதி எண் 1.']);
add('real1',7,14,
 ['A marker sits halfway from −3 to 17. Where is it?','The gaps on either side must match.','The full distance is 20. Start at −3.','14 is the sum of the endpoints. The midpoint needs their average.','Move 10 units right from −3 to reach 7. Both gaps are 10.'],
 ['−3 இலிருந்து 17 வரை உள்ள இடைவெளியின் நடுவில் எந்த எண் உள்ளது?','இருபுறத் தொலைவுகளும் சமம்.','மொத்தத் தொலைவு 20. −3 இலிருந்து தொடங்குக.','14 என்பது முனைகளின் கூடுதல். சராசரி தேவை.','−3 இலிருந்து வலப்புறமாக 10 அலகு நகர்ந்தால் 7. இருபுறமும் தொலைவு 10.']);
add('g9-ch3-remainder-factor',3,0,
 ['A machine outputs «x^2-1». Find the remainder on division by «x-2».','Look for the input that makes the divisor zero.','Evaluate the output at 2.','A linear divisor need not be a factor.','«2^2-1=3». The remainder is 3, so this is not a factor.'],
 ['ஓர் இயந்திரத்தின் வெளியீடு «x^2-1». இதை «x-2» ஆல் வகுக்க மீதி என்ன?','வகுக்கும் கோவையைப் பூச்சியமாக்கும் உள்ளீடு எது?','2 இல் வெளியீட்டைக் காண்க.','நேரியல் வகுத்தி எப்போதும் காரணியாக இருக்க வேண்டியதில்லை.','«2^2-1=3». மீதி 3 என்பதால் இது காரணி இல்லை.']);
add('g9-ch4-section-4.6',68,112,
 ['Four stakes lie on a circle. One interior angle is 112°. Find the opposite angle in degrees.','Use the cyclic quadrilateral condition.','The two angles together form a straight angle in measure.','Equal opposite angles are not guaranteed here.','The opposite angles sum to 180°, so «180-112=68».'],
 ['வட்டத்தில் நான்கு கம்பங்கள் உள்ளன. அவை அமைக்கும் நாற்கரத்தின் ஓர் உட்கோணம் 112°. எதிர்க்கோணம் எத்தனை பாகை?','வட்டநாற்கரத்தின் பண்பைப் பயன்படுத்துக.','இரு கோணங்களின் கூடுதல் நேர்க்கோணத்தின் அளவு.','இங்கு எதிர்க்கோணங்கள் சமமாக இருக்க வேண்டியதில்லை.','எதிர்க்கோணங்களின் கூடுதல் 180°. எனவே «180-112=68».']);
add('g9-ch5-distance-formula',5,7,
 ['Two lamps on a grid differ by 3 m east and 4 m north. Find the straight cable length in metres.','Compare a direct route with a route along the grid.','The two displacements meet at a right angle.','7 m follows the two legs instead of the diagonal.','By Pythagoras the length is «\\sqrt{3^2+4^2}=5» m.'],
 ['இரு விளக்குகளின் இடமாற்றம் கிழக்கே 3 மீ, வடக்கே 4 மீ. நேராக இணைக்கும் கம்பியின் நீளம் எத்தனை மீட்டர்?','நேர்ப்பாதையையும் கட்ட வழியையும் ஒப்பிடுக.','இரு இடமாற்றங்களும் செங்குத்தானவை.','7 மீ என்பது இரு பக்கங்களின் கூடுதல். மூலைவிட்டம் தேவை.','பிதாகரஸ் தேற்றப்படி நீளம் «\\sqrt{3^2+4^2}=5» மீ.']);
add('g9-ch6-section-6.2',6,12,
 ['A 12 m ramp makes 30° with level ground. How many metres does it rise?','Which side is opposite the given angle?','Use the sine of 30°.','12 m is the sloping length.','The rise is «12\\sin30^\\circ=6» m.'],
 ['12 மீ நீளச் சாய்வுப்பாதை தரையுடன் 30° கோணம் அமைக்கிறது. உயரம் எத்தனை மீட்டர்?','கொடுத்த கோணத்தின் எதிர்ப்பக்கம் எது?','30° இன் சைன் மதிப்பைப் பயன்படுத்துக.','12 மீ என்பது சாய்வு நீளம்.','உயரம் «12\\sin30^\\circ=6» மீ.']);
add('g9-ch7-heron',12,8,
 ['A triangular flag has sides 5, 5 and 6 cm. Find its area in square centimetres.','Start from the semiperimeter.','The four factors under the root are 8, 3, 3 and 2.','8 is the semiperimeter, a length. Area requires another step.','Heron’s formula gives «\\sqrt{8\\cdot3\\cdot3\\cdot2}=12» square centimetres.'],
 ['முக்கோணக் கொடியின் பக்கங்கள் 5, 5, 6 செமீ. பரப்பளவு எத்தனை சதுர செமீ?','அரைச்சுற்றளவிலிருந்து தொடங்குக.','வர்க்கமூலத்தின் உள்ளே 8, 3, 3, 2 ஆகிய காரணிகள் உள்ளன.','8 என்பது அரைச்சுற்றளவு. பரப்பளவுக்கு அடுத்த படி தேவை.','ஹெரான் சூத்திரப்படி «\\sqrt{8\\cdot3\\cdot3\\cdot2}=12» சதுர செமீ.']);
add('g9-stats-median',5,6,
 ['A race records 9, 2, 6 and 4 minutes. Find the median time.','Sort the times.','The sample size is even.','6 is just the upper middle time.','In 2, 4, 6, 9 the middle pair averages to 5 minutes.'],
 ['ஓட்ட நேரங்கள் 9, 2, 6, 4 நிமிடங்கள். இடைநிலை நேரம் என்ன?','நேரங்களை வரிசைப்படுத்துக.','தரவுகளின் எண்ணிக்கை இரட்டைப்படை.','6 என்பது நடுவிலுள்ள இரண்டில் பெரியது மட்டும்.','2, 4, 6, 9 இல் நடுவிலுள்ள இரண்டின் சராசரி 5 நிமிடங்கள்.']);
add('probability-5',75,25,
 ['A sensor fails with probability 25%. What is its success percentage?','Success and failure are complementary.','Together they cover 100%.','25% is the failure rate.','Subtract failure from certainty. «100-25=75».'],
 ['உணரி செயலிழக்கும் நிகழ்தகவு 25%. வெற்றி சதவீதம் என்ன?','வெற்றியும் தோல்வியும் நிரப்பு நிகழ்ச்சிகள்.','இரண்டும் சேர்ந்து 100%.','25% என்பது தோல்வி சதவீதம்.','மொத்தத்திலிருந்து தோல்வியைக் கழிக்க «100-25=75».']);
add('g10-ch1-section-3',12,7,
 ['A ticket combines one of 3 routes with one of 4 times. How many tickets are possible?','Each route allows every time.','Count ordered pairs of route and time.','Adding counts a single choice from one list. A ticket needs both.','Four choices for each of three routes give «3\\times4=12».'],
 ['மூன்று வழிகளில் ஒன்றையும் நான்கு நேரங்களில் ஒன்றையும் தேர்ந்து பயணச்சீட்டு பெறலாம். எத்தனை வகைச் சீட்டுகள் உள்ளன?','ஒவ்வொரு வழிக்கும் எல்லா நேரங்களும் உண்டு.','வழி, நேரம் என்ற வரிசைச் சோடிகளை எண்ணுக.','கூட்டினால் ஒரு பட்டியலிலிருந்து ஒரு தேர்வே கிடைக்கும். இரண்டும் தேவை.','மூன்று வழிகளிலும் தலா நான்கு தேர்வுகள். «3\\times4=12».']);
add('g10-ch2-ap-nth',26,28,
 ['A hall starts with 12 seats in row 1 and adds 2 per row. How many in row 8?','Count changes between rows.','Use the gap between 1 and 8.','Eight increases would reach row 9.','Seven increases give «12+7\\cdot2=26».'],
 ['முதல் வரிசையில் 12 இருக்கைகள். அடுத்தடுத்த வரிசைகளில் 2 கூடுகின்றன. 8 ஆம் வரிசையில் எத்தனை?','வரிசைகளுக்கு இடையேயான மாற்றங்களை எண்ணுக.','1 முதல் 8 வரை உள்ள இடைவெளியைக் காண்க.','எட்டு அதிகரிப்புகள் 9 ஆம் வரிசைக்குக் கொண்டுசெல்லும்.','ஏழு அதிகரிப்புகள். «12+7\\cdot2=26».']);
add('g10-ch3-discriminant',1,2,
 ['How many distinct times does the graph «y=(x-3)^2» touch the x-axis?','At the axis the output is zero.','A square vanishes only when its base vanishes.','A repeated root gives just one contact point.','Only «x=3» works. The two equal roots share one point.'],
 ['«y=(x-3)^2» வரைபடம் x அச்சை எத்தனை வெவ்வேறு புள்ளிகளில் தொடும்?','அச்சில் வெளியீடு பூச்சியம்.','வர்க்கம் பூச்சியமாக அடிமானம் பூச்சியமாக வேண்டும்.','சம மூலங்களுக்கு ஒரே தொடுபுள்ளி.','«x=3» மட்டுமே பொருந்தும். இரு சம மூலங்களுக்கும் ஒரே புள்ளி.']);
add('g10-ch4-similarity-results',9,3,
 ['A photograph is enlarged to triple its width and height. By what factor does its area grow?','Area uses two dimensions.','Each dimension has scale factor 3.','Three scales a length only.','Multiplying the two scale factors gives «3^2=9».'],
 ['படத்தின் அகலமும் உயரமும் மூன்று மடங்காக்கப்படுகின்றன. பரப்பளவு எத்தனை மடங்காகும்?','பரப்பளவுக்கு இரு பரிமாணங்கள்.','ஒவ்வொரு பரிமாணமும் 3 மடங்கு.','மூன்று என்பது நீளத்தின் மாற்றம் மட்டும்.','இரு காரணிகளின் பெருக்கல் «3^2=9».']);
add('g10-ch5-inclination-slope',-2,2,
 ['A path falls 6 m over 3 m to the right. Find its slope.','Keep the direction of vertical change.','The rise is negative.','A positive slope would rise to the right.','Slope is «\\frac{-6}{3}=-2».'],
 ['வலப்புறம் 3 மீ நகரும்போது பாதை 6 மீ இறங்குகிறது. சாய்வு என்ன?','செங்குத்து மாற்றத்தின் திசையைக் கவனிக்கவும்.','உயர மாற்றம் குறை எண்.','மிகைச் சாய்வு வலப்புறம் ஏறும்.','சாய்வு «\\frac{-6}{3}=-2».']);
add('g10-ch6-trig-ratios',8,10,
 ['A 10 m ladder reaches 6 m up a wall. How far in metres is its foot from the wall?','Locate the hypotenuse.','Subtract the squared height from the squared ladder length.','10 m is the hypotenuse, the longest side.','The horizontal distance is «\\sqrt{10^2-6^2}=8» m.'],
 ['10 மீ ஏணி சுவரில் 6 மீ உயரத்தை எட்டுகிறது. அடிப்பகுதி சுவரிலிருந்து எத்தனை மீட்டர் தொலைவில் உள்ளது?','கர்ணத்தைக் கண்டறிக.','ஏணி நீளத்தின் வர்க்கத்திலிருந்து உயரத்தின் வர்க்கத்தைக் கழிக்கவும்.','10 மீ என்பது மிக நீண்ட பக்கமான கர்ணம்.','கிடைமட்டத் தொலைவு «\\sqrt{10^2-6^2}=8» மீ.']);
add('g10-ch7-volumes-cylinder-cone',4,2,
 ['Double a cylindrical tank’s radius, keeping height fixed. By what factor does capacity change?','Compare the base areas.','Radius appears squared in volume.','Two is the length factor. The base grows in two dimensions.','«\\pi(2r)^2h=4\\pi r^2h». Capacity becomes four times as large.'],
 ['உருளைத் தொட்டியின் உயரத்தை மாற்றாமல் ஆரத்தை இரட்டிப்பாக்குகிறோம். கொள்ளளவு எத்தனை மடங்காகும்?','அடிப்பரப்புகளை ஒப்பிடுக.','கனஅளவில் ஆரத்தின் வர்க்கம் உள்ளது.','இரண்டு என்பது நீளக் காரணி. அடிப்பரப்பில் இரு பரிமாணங்கள் உள்ளன.','«\\pi(2r)^2h=4\\pi r^2h». கொள்ளளவு நான்கு மடங்காகும்.']);
add('g10-ch8-addition-two',60,70,
 ['40% travel by bus, 30% by train and 10% use both. What percentage use at least one?','How often is each traveller counted?','The two groups share 10%.','70 counts each person who uses both twice.','Subtract the overlap once. «40+30-10=60».'],
 ['40% பேருந்திலும் 30% தொடர்வண்டியிலும் செல்கின்றனர். 10% இரண்டையும் பயன்படுத்துகின்றனர். குறைந்தது ஒன்றைப் பயன்படுத்துவோர் சதவீதம் என்ன?','ஒவ்வொருவரும் எத்தனை முறை எண்ணப்பட்டனர்?','இரு குழுக்களுக்கும் பொதுவானவர்கள் 10%.','70 இல் இரண்டையும் பயன்படுத்துவோர் இருமுறை எண்ணப்பட்டனர்.','பொதுப் பகுதியை ஒருமுறை கழிக்க «40+30-10=60».']);
module.exports={...problems,...require('./transfer.cjs')};
function diagnose(id,trap,en,ta){
 Object.assign(module.exports[id],{trap,feedback:{en,ta}});
}
diagnose('forms',4,'16 is a multiple, but the upper bound is strict.','16 ஒரு மடங்கு. ஆனால் 16 ஐ விடச் சிறிய எண்கள் மட்டுமே வேண்டும்.');
diagnose('operations',4,'Four counts the union. Keep only digits appearing in both numbers.','நான்கு என்பது சேர்ப்பின் எண்ணிக்கை. இரு எண்களிலும் உள்ள இலக்கங்களை மட்டும் எடுக்கவும்.');
diagnose('cardinality',27,'27 counts each reader of both genres twice. Compare that with the number of readers.','27 இல் இரு வகைகளையும் படிப்பவர்கள் இருமுறை எண்ணப்பட்டுள்ளனர். மொத்த வாசகர் எண்ணிக்கையுடன் ஒப்பிடுக.');
diagnose('real2',8,'The denominator counts parts. Count digits after the decimal point instead.','பகுதி சம பங்குகளைக் குறிக்கிறது. தசமப் புள்ளிக்குப் பின் உள்ள இலக்கங்களை எண்ணுக.');
diagnose('real6',11,'The cross terms cancel and the product of the two radical terms is negative.','குறுக்குப் பெருக்கற்பலன்கள் நீங்கும். இரு மூலச் சொற்களின் பெருக்கற்பலன் குறை எண்.');
diagnose('real7',5,'For a number between 0 and 1 the exponent in scientific notation is negative.','0 க்கும் 1 க்கும் இடையிலுள்ள எண்ணின் அறிவியல் குறியீட்டில் அடுக்கு குறை எண்.');
diagnose('g9-ch3-what-is-polynomial',1,'A nonzero constant is itself a polynomial of degree zero.','பூச்சியமற்ற ஒரு மாறிலியும் பூச்சியப் படிப் பல்லுறுப்புக்கோவை.');
diagnose('g9-ch4-section-4.5',4,'The perpendicular bisects the chord. The right triangle gives only half its length.','செங்குத்துக் கோடு நாணை இருசமமாகப் பிரிக்கிறது. செங்கோண முக்கோணம் தருவது பாதி நீளம் மட்டுமே.');
diagnose('g9-ch5-section-5.5',5,'That is the first trisection point. Travel another equal step.','இது முதல் முப்பிரிவுப் புள்ளி. அதே தொலைவு மேலும் செல்லவும்.');
diagnose('g9-ch6-section-6.3',37,'Sine and cosine agree at complementary angles. The two angles add to a right angle.','நிரப்புக் கோணங்களின் சைன், கோசைன் மதிப்புகள் சமம். கோணங்களின் கூடுதல் ஒரு செங்கோணம்.');
diagnose('g9-ch7-surface',54,'Six faces would make a closed cube. Exclude the missing lid.','ஆறு முகங்கள் மூடிய கனச்சதுரத்துக்கு உரியவை. மூடியின் பரப்பை நீக்குக.');
diagnose('g9-stats-mean',10,'The average is for all three bags. Find their total before subtracting the two known masses.','சராசரி மூன்று பைகளுக்கானது. மொத்தம் கண்டபின் தெரிந்த இரு நிறைகளைக் கழிக்கவும்.');
diagnose('probability-2',8,'Every die face can pair with either coin face. Count pairs by multiplying.','பகடையின் ஒவ்வொரு முகத்துடனும் நாணயத்தின் இரு பக்கங்களையும் இணைக்கலாம். பெருக்கி எண்ணுக.');
diagnose('g10-ch1-section-9',14,'This applies g first. In g composed with f, evaluate f at the input first.','இது முதலில் g ஐப் பயன்படுத்துகிறது. இங்கு முதலில் உள்ளீட்டுக்கு f இன் மதிப்பு காண்க.');
diagnose('g10-ch2-gp',48,'Stage one already has three tiles. Count the doublings between stages.','முதல் நிலையில் ஏற்கெனவே மூன்று ஓடுகள் உள்ளன. நிலைகளுக்கிடையில் எத்தனை முறை இரட்டிப்பாகிறது என எண்ணுக.');
diagnose('g10-ch3-rational-excluded',1,'Check both roots of the original denominator before cancelling any factor.','காரணியை நீக்கும் முன் முதல் பகுதியின் இரு மூலங்களையும் சரிபார்க்கவும்.');
diagnose('g10-ch3-poly-sqrt',-5,'The principal square root is nonnegative. Take the absolute value.','முதன்மை வர்க்கமூலம் குறை எண் ஆகாது. தனிமதிப்பைப் பயன்படுத்துக.');
diagnose('g10-ch4-circles-tangents',8,'The radius meets the tangent at a right angle. Subtract squares of lengths.','தொடுபுள்ளியில் ஆரமும் தொடுகோடும் செங்குத்து. நீளங்களின் வர்க்கங்களைக் கழிக்கவும்.');
diagnose('g10-ch5-area-triangle',24,'That is the bounding rectangle. The diagonal splits it in half.','இது செவ்வகத்தின் பரப்பு. மூலைவிட்டம் அதைச் சமமாகப் பிரிக்கிறது.');
diagnose('g10-ch6-identity-sec-cosec',9,'That is the square of the tangent. The secant identity includes one more unit.','இது டேன்ஜென்டின் வர்க்கம். சீகன்ட் முற்றொருமையில் மேலும் ஓர் அலகு சேரும்.');
diagnose('g10-ch7-conversion-volume-conservation',3,'Three fit along one edge. Count layers in all three dimensions.','ஓர் விளிம்பில் மூன்று பொருந்தும். மூன்று பரிமாணங்களிலும் அடுக்குகளை எண்ணுக.');
diagnose('g10-ch8-variance',2,'Two measures the typical distance here. Variance averages squared deviations.','இரண்டு என்பது இங்கு திட்டவிலக்கம். விலக்கங்களின் வர்க்கங்களின் சராசரியே விலக்க வர்க்கச் சராசரி.');
diagnose('g12-ch3-conjugate-roots',3,'Conjugation keeps the real part and reverses the sign of the imaginary part.','இணை கலப்பெண்ணில் மெய்ப்பகுதி மாறாது. கற்பனைப் பகுதியின் குறி மாறும்.');
diagnose('g12-ch3-nonpolynomial-equations',2,'Squaring permits a negative right side. Test each candidate in the original equation.','வர்க்கப்படுத்திய பின் வலப்புறத்தின் குறி தெரியாது. ஒவ்வொரு மதிப்பையும் முதல் சமன்பாட்டில் சரிபார்க்கவும்.');
diagnose('g12-ch4-angle-folding',150,'The principal inverse sine is between −90° and 90°. Use the supplementary angle.','தலைகீழ் சைனின் முதன்மை மதிப்பு −90° முதல் 90° வரை. மிகை நிரப்புக் கோணத்தைப் பயன்படுத்துக.');

// A matching response is evidence for a possible error, never a student label.
diagnose('set',11,'A month with 31 days also has a thirtieth day. Count only months that end there.','31 நாட்கள் உள்ள மாதத்திலும் 30 ஆம் நாள் உண்டு. அன்றே முடியும் மாதங்களை மட்டும் எண்ணுக.');
diagnose('properties',0,'Each member of A is already in the union. Check whether it can be lost.','A இன் ஒவ்வோர் உறுப்பும் சேர்ப்பில் உள்ளது. வெட்டில் அது விடுபடுமா எனப் பார்க்கவும்.');
diagnose('demorgan',4,'Those tickets win. Remove them from the full list.','இவை வெற்றி பெற்ற சீட்டுகள். முழுப் பட்டியலிலிருந்து அவற்றை நீக்குக.');
diagnose('real3',.007,'That is the gap. How many thousandths fill it?','அது இடைவெளி. அதில் எத்தனை ஆயிரத்தில் ஒரு பங்குகள் உள்ளன?');
diagnose('real4',8,'An edge is used three times in the volume product.','கன அளவுக்கான பெருக்கலில் விளிம்பு நீளம் மூன்று முறை வரும்.');
diagnose('real5',26,'The roots are separate. Extract each square factor before adding.','இரு மூலங்களும் தனித்தனியே உள்ளன. கூட்டும் முன் ஒவ்வொன்றிலும் வர்க்கக் காரணியைப் பிரிக்கவும்.');
diagnose('real8',-6,'The sign gives direction. A distance cannot be negative.','குறி திசையைக் காட்டுகிறது. தொலைவு எதிர் எண்ணாக இருக்க முடியாது.');
diagnose('g9-ch4-section-4.1',180,'A straight angle is half a turn. Take half of that turn.','நேர்கோணம் அரைச் சுற்று. அதில் பாதியை எடுத்துக்கொள்க.');
diagnose('g9-ch4-section-4.2',65,'That is the third interior angle. Its adjacent exterior angle completes a straight angle.','அது மூன்றாவது உட்கோணம். அதன் அடுத்துள்ள வெளிக்கோணத்துடன் சேர்த்தால் நேர்கோணம் கிடைக்கும்.');
diagnose('g9-ch4-section-4.3',14,'The given length spans both halves. The diagonals bisect one another.','கொடுத்த நீளம் இரு பாதிகளையும் உள்ளடக்கியது. மூலைவிட்டங்கள் ஒன்றையொன்று சமமாகப் பிரிக்கும்.');
diagnose('g9-ch4-section-4.4',9,'The longest chord extends on both sides of the centre.','மிக நீளமான நாண் மையத்தின் இருபுறமும் நீள்கிறது.');
diagnose('g9-ch4-section-4.7',16,'The vertex is on the longer side of the split.','பிரிக்கப்பட்ட பகுதிகளில் நீளமான பகுதியின் முனையில் உச்சி உள்ளது.');
diagnose('g9-ch5-section-5.1',9,'That counts all steps. West reverses part of the eastward movement.','அது மொத்த அடிகள். மேற்கு நோக்கிய நகர்வு கிழக்கு நோக்கிய நகர்வின் ஒரு பகுதியைக் குறைக்கும்.');
diagnose('g9-ch5-section-5.2',2,'West gives negative x. South also makes y negative.','மேற்கில் x எதிர் எண். தெற்கில் y உம் எதிர் எண்.');
diagnose('g9-ch5-section-5.4',6,'That is half the length. Start at the midpoint and travel that far again.','அது நீளத்தின் பாதி. நடுப்புள்ளியிலிருந்து அதே தொலைவு மீண்டும் செல்க.');
diagnose('g9-ch5-section-5.6',9,'That is the longer part. Start at zero and travel the first two parts.','அது நீளமான பகுதி. பூச்சியத்திலிருந்து முதல் இரண்டு பங்குகள் செல்க.');
diagnose('g9-ch5-section-5.7',12,'That is the sum. The centroid uses the average of three coordinates.','அது கூடுதல். நடுக்கோட்டு மையத்திற்கு மூன்று ஆயங்களின் சராசரியைப் பயன்படுத்துக.');
diagnose('g9-ch6-section-6.1',.333,'Check the order of the two legs. Rise belongs in the numerator.','பக்கங்களின் வரிசையைப் பார்க்கவும். உயரம் தொகுதியில் வரும்.');
diagnose('g9-ch6-section-6.4',230,'A degree contains sixty minutes of angle.','ஒரு பாகையில் அறுபது கோண நிமிடங்கள் உள்ளன.');
diagnose('g9-ch7-quadrilateral',70,'Each triangle occupies half of its matching rectangle.','ஒவ்வொரு முக்கோணமும் அதற்குரிய செவ்வகத்தின் பாதி இடத்தை அடைக்கிறது.');
diagnose('g9-ch7-volume',9,'Count cubes in each layer and multiply by the number of layers.','ஓர் அடுக்கில் உள்ள கனசதுரங்களை எண்ணி அடுக்குகளின் எண்ணிக்கையால் பெருக்குக.');
diagnose('g9-stats-introduction',3,'Red appears twice but names one category.','சிவப்பு இருமுறை வந்தாலும் அது ஒரே வகை.');
diagnose('g9-stats-collection',3,'That counts categories. Each frequency counts observations.','அது வகைகளின் எண்ணிக்கை. ஒவ்வோர் அலைவெண்ணும் தரவுகளின் எண்ணிக்கையைக் குறிக்கும்.');
diagnose('g9-stats-centre',18,'The total must be shared equally among the three observations.','மொத்தத்தை மூன்று தரவுகளுக்கும் சமமாகப் பிரிக்கவும்.');
diagnose('g9-stats-mode',3,'Three is a frequency. Which size has that frequency?','மூன்று என்பது அலைவெண். எந்த அளவுக்கு அந்த அலைவெண் உள்ளது?');
diagnose('probability-1',1,'One expresses certainty on the fraction scale. Convert it to a percentage.','ஒன்று என்பது உறுதியான நிகழ்ச்சியின் நிகழ்தகவு. அதைச் சதவீதமாக மாற்றுக.');
diagnose('probability-3',.25,'This is a decimal probability. Express it per hundred.','இது தசம வடிவ நிகழ்தகவு. நூற்றுக்கு எத்தனை எனக் காண்க.');
diagnose('probability-4',40,'That counts missed attempts per hundred. Use successful attempts.','அது நூற்றுக்கு எத்தனை தோல்விகள் என்பதைக் காட்டும். வெற்றிகளைப் பயன்படுத்துக.');
diagnose('g10-ch1-section-1',4,'Count actual memberships. Each friend supplies one pair.','உண்மையில் சேர்ந்த விவரங்களை எண்ணுக. ஒவ்வொரு நண்பருக்கும் ஓர் இணை உண்டு.');
diagnose('g10-ch1-section-2',7,'The first coordinate includes an extra two. Undo that addition.','முதல் ஆயத்தில் இரண்டு கூட்டப்பட்டுள்ளது. அதைக் கழிக்கவும்.');
diagnose('g10-ch1-section-4',3,'The first coordinate 1 occurs twice. List each input once.','முதல் ஆயம் 1 இருமுறை வருகிறது. ஒவ்வோர் உள்ளீட்டையும் ஒருமுறை எழுதுக.');
diagnose('g10-ch1-section-5',2,'Each input has two choices. Pair every first choice with each second choice.','ஒவ்வோர் உள்ளீட்டிற்கும் இரண்டு வாய்ப்புகள். முதல் தேர்வு ஒவ்வொன்றுடனும் இரண்டாம் தேர்வுகளை இணைக்கவும்.');
diagnose('g10-ch1-section-6',3,'Three is the input. Read the second coordinate for the output.','மூன்று உள்ளீடு. வெளியீட்டிற்கு இரண்டாம் ஆயத்தைப் பார்க்கவும்.');
diagnose('g10-ch1-section-7',2,'With only two outputs, two of the three inputs must share an image.','இரண்டு வெளியீடுகள் மட்டுமே எனில் மூன்று உள்ளீடுகளில் இரண்டிற்கு ஒரே பிம்பம் கிடைக்கும்.');
diagnose('g10-ch1-section-8',5,'The identity keeps the value it receives. First evaluate the inner function.','சமனிச் சார்பு பெற்ற மதிப்பை மாற்றாது. முதலில் உள்ளிருக்கும் சார்பின் மதிப்பைக் காண்க.');
diagnose('g10-ch1-section-10',1,'Opposite nonzero inputs have the same square. Check both branches.','குறி மட்டும் மாறிய இரு பூச்சியமற்ற எண்களின் வர்க்கம் சமம். இரு கிளைகளையும் பார்க்கவும்.');
diagnose('g10-ch2-division',6,'That counts full boxes. Remove the packed pencils from the total.','அது நிரம்பிய பெட்டிகளின் எண்ணிக்கை. பெட்டிகளில் உள்ள பென்சில்களை மொத்தத்திலிருந்து கழிக்கவும்.');
diagnose('g10-ch2-gcd',12,'The difference must also divide both rope lengths to be a common measure.','வித்தியாசம் பொதுவான அளவாக இருக்க இரு கயிறுகளின் நீளங்களையும் மீதியின்றி வகுக்க வேண்டும்.');
diagnose('g10-ch2-bezout',6,'The known term already exceeds the GCD. The missing term must reduce it.','தெரிந்த உறுப்பு ஏற்கெனவே மீ.பொ.வ. ஐ விடப் பெரியது. மற்ற உறுப்பு அதைக் குறைக்க வேண்டும்.');
diagnose('g10-ch2-primes',6,'A common factor is too short for either bell. Look for a common multiple.','பொதுக் காரணி இரு மணிகளின் இடைவெளியையும் விடச் சிறியது. பொது மடங்கைக் காண்க.');
diagnose('g10-ch2-modulo',5,'That is the extra time beyond a full cycle. Advance from the starting hour.','அது ஒரு முழுச் சுற்றுக்குப் பின் மீதமுள்ள நேரம். தொடக்க மணியிலிருந்து முன்னேறுக.');
diagnose('g10-ch2-congruence',28,'That is a multiple of seven. Find what remains after subtracting it.','அது ஏழின் மடங்கு. அதைக் கழித்த பின் மீதியைக் காண்க.');
diagnose('g10-ch2-sequence',16,'After squaring the index there is still a constant term.','வரிசை எண்ணை வர்க்கமாக்கிய பிறகு மாறிலி உறுப்பையும் சேர்க்கவும்.');
diagnose('g10-ch2-recursive',7,'That is the second term. Apply the same step once more.','அது இரண்டாம் உறுப்பு. அதே செயலை மீண்டும் ஒருமுறை செய்க.');
diagnose('g10-ch2-ap',4,'The tank is losing water. Subtract the earlier reading from the later one.','நீரின் அளவு குறைகிறது. பிந்தைய அளவிலிருந்து முந்தைய அளவைக் கழிக்கவும்.');
diagnose('g10-ch2-ap-sum',10,'That is the last deposit. Include all earlier deposits.','அது கடைசி நாள் சேமிப்பு. முந்தைய நாட்களின் சேமிப்பையும் சேர்க்கவும்.');
diagnose('g10-ch2-gp-sum',8,'The final level contributes eight. Include the root and intermediate levels.','இறுதி நிலையில் எட்டு உள்ளன. வேரையும் இடைநிலைகளையும் சேர்க்கவும்.');
diagnose('g10-ch2-gp-infinite',15,'Those are only the first two moves. Further positive steps remain.','அவை முதல் இரண்டு நகர்வுகள் மட்டுமே. மேலும் மிகைத் தொலைவுகள் உள்ளன.');
diagnose('g10-ch2-special',100,'Square each term before adding. Squaring the whole sum introduces cross terms.','ஒவ்வோர் உறுப்பையும் வர்க்கமாக்கிப் பின் கூட்டுக. மொத்தத்தை வர்க்கமாக்கினால் குறுக்குப் பெருக்கல்களும் வரும்.');
diagnose('g10-ch3-linear-3vars',18,'Each variable appears twice in the sum of the equations.','சமன்பாடுகளைக் கூட்டினால் ஒவ்வொரு மாறியும் இருமுறை வரும்.');
diagnose('g10-ch3-poly-gcd',1,'Factor the difference of squares. The second polynomial divides the first exactly.','வர்க்கங்களின் வித்தியாசத்தைக் காரணிப்படுத்துக. இரண்டாம் கோவை முதலாம் கோவையை மீதியின்றி வகுக்கும்.');
diagnose('g10-ch3-poly-lcm-law',3,'The multiple needs both distinct linear factors.','பொது மடங்கில் இரு வெவ்வேறு நேரியல் காரணிகளும் வேண்டும்.');
diagnose('g10-ch3-rational-ops',.8,'That is the first fraction alone. Multiply it by the reciprocal of the second.','அது முதல் பின்னம் மட்டுமே. இரண்டாம் பின்னத்தின் தலைகீழியால் பெருக்குக.');
diagnose('g10-ch3-quad-form',7,'Both constant terms are negative. Keep their signs in the cross products.','இரு மாறிலி உறுப்புகளும் எதிர் எண்கள். குறுக்குப் பெருக்கலில் குறிகளைக் கவனிக்கவும்.');
diagnose('g10-ch3-quad-solve',7,'That is the longer side. The width is the shorter side.','அது நீளமான பக்கம். அகலம் குறைவான பக்கம்.');
diagnose('g10-ch3-roots-coeff',25,'The square of the sum includes twice the product.','கூடுதலின் வர்க்கத்தில் பெருக்கற்பலனின் இருமடங்கும் அடங்கும்.');
diagnose('g10-ch3-variations',8,'More taps increase the flow. The time must decrease.','குழாய்கள் அதிகரித்தால் நீர் வரத்து கூடும். நேரம் குறைய வேண்டும்.');
diagnose('g10-ch3-quad-graphs',1,'That is the height of the vertex. Find the input where the squared term vanishes.','அது உச்சியின் உயரம். வர்க்க உறுப்பு பூச்சியமாகும் உள்ளீட்டைக் காண்க.');
diagnose('g10-ch3-matrix-types',2,'Transposition turns the old columns into rows.','நிரை நிரல் மாற்றத்தில் பழைய நிரல்கள் நிரைகளாகும்.');
diagnose('g10-ch3-matrix-ops',3,'That is the first product. Include the other pair of entries too.','அது முதல் பெருக்கற்பலன். மற்ற இணையின் பெருக்கற்பலனையும் சேர்க்கவும்.');
diagnose('g10-ch4-similarity-vs-congruence',3,'That is the distance per centimetre. Scale it to five centimetres.','அது ஒரு சென்டிமீட்டருக்கான தொலைவு. ஐந்து சென்டிமீட்டருக்குக் கணக்கிடுக.');
diagnose('g10-ch4-similarity-criteria',115,'The two known angles make this total. Complete a straight angle.','அது தெரிந்த இரு கோணங்களின் கூடுதல். நேர்கோணமாக இன்னும் எவ்வளவு தேவை?');
diagnose('g10-ch4-similar-construction',2,'That is one quarter. The new side contains three such parts.','அது கால் பங்கு. புதிய பக்கத்தில் அத்தகைய மூன்று பங்குகள் உள்ளன.');
diagnose('g10-ch4-bpt-thales',10,'That gives the whole of AC. Remove the known part AE.','அது முழு AC இன் நீளம். தெரிந்த பகுதி AE ஐக் கழிக்கவும்.');
diagnose('g10-ch4-converse-bpt',5,'AE is twice the first ratio term. Scale the second term equally.','AE முதல் விகித உறுப்பின் இருமடங்கு. இரண்டாம் உறுப்பையும் அதே அளவு பெருக்குக.');
diagnose('g10-ch4-angle-bisector',9,'AB is shorter than AC. The corresponding segment BD must be shorter than DC.','AB என்பது AC ஐ விடச் சிறியது. அதற்குரிய BD யும் DC ஐ விடச் சிறியதாக வேண்டும்.');
diagnose('g10-ch4-converse-abt',70,'The proportional split makes AD an angle bisector. BAD is one of the two equal angles.','விகிதங்கள் சமமாதலால் AD கோண இருசமவெட்டி. இரு சம கோணங்களில் ஒன்று BAD.');
diagnose('g10-ch4-triangle-construction',10,'The median ends at the centre of the circle. It spans one radius.','நடுக்கோடு வட்ட மையத்தில் முடிகிறது. அதன் நீளம் ஓர் ஆரம்.');
diagnose('g10-ch4-pythagoras',17,'Adding the legs gives a path around the corner. Use their squares for the direct distance.','பக்கங்களைக் கூட்டினால் மூலை வழியாகச் செல்லும் தூரம் கிடைக்கும். நேரடித் தொலைவுக்கு வர்க்கங்களைப் பயன்படுத்துக.');
diagnose('g10-ch4-concurrency',5,'The three ratios must multiply to one. Use the reciprocal of the first two multiplied together.','மூன்று விகிதங்களின் பெருக்கற்பலன் ஒன்று. முதல் இரண்டின் பெருக்கற்பலனுக்குத் தலைகீழி காண்க.');
diagnose('g10-ch5-distance-midpoint-centroid',5,'That is half the distance. Add the starting coordinate.','அது பாதித் தொலைவு. தொடக்க ஆயத்தைக் கூட்டவும்.');
diagnose('g10-ch5-collinearity',6,'The line has a nonzero vertical intercept. Include the starting height.','செங்குத்து அச்சின் வெட்டுத்துண்டு பூச்சியமல்ல. தொடக்க உயரத்தைச் சேர்க்கவும்.');
diagnose('g10-ch5-area-quadrilateral',12,'The sloping sides leave part of the enclosing rectangle outside the figure.','சாய்ந்த பக்கங்களால் சுற்றியுள்ள செவ்வகத்தின் ஒரு பகுதி உருவத்திற்கு வெளியே உள்ளது.');
diagnose('g10-ch5-parallel-perpendicular-slopes',2,'An ordinary reciprocal gives a positive product. Perpendicular slopes must multiply to −1.','தலைகீழியை மட்டும் எடுத்தால் பெருக்கற்பலன் மிகையாகும். செங்குத்துக் கோடுகளின் சாய்வுப் பெருக்கற்பலன் −1 ஆக வேண்டும்.');
diagnose('g10-ch5-axes-and-parallel-lines',0,'At the horizontal axis y is zero. The vertical line keeps its x coordinate.','கிடைமட்ட அச்சில் y பூச்சியம். செங்குத்துக் கோட்டில் x மாறாது.');
diagnose('g10-ch5-slope-intercept-form',1,'Substitute the negative input before subtracting the slope term.','சாய்வு உள்ள உறுப்பைக் கழிக்கும் முன் எதிர் உள்ளீட்டைப் பிரதியிடுக.');
diagnose('g10-ch5-point-slope-and-two-point',8,'You have the change in y. Include the starting height.','அது y இன் மாற்றம். தொடக்க உயரத்தையும் சேர்க்கவும்.');
diagnose('g10-ch5-intercept-form',6,'That intercept occurs when y is zero. Here the y term already supplies half.','அந்த வெட்டுத்துண்டில் y பூச்சியம். இங்கு y உள்ள உறுப்பு ஏற்கெனவே பாதியைக் கொடுக்கிறது.');
diagnose('g10-ch5-general-form',-4,'The coefficient of y is negative. Keep that sign when dividing.','y இன் கெழு எதிர் எண். வகுக்கும்போது அந்தக் குறியைக் கவனிக்கவும்.');
diagnose('g10-ch5-parallel-perpendicular-general',5,'The constant must cancel the sum of the variable terms.','மாறிலியை மற்ற உறுப்புகளின் கூடுதலுடன் கூட்டினால் பூச்சியம் கிடைக்க வேண்டும்.');
diagnose('g10-ch6-quotient-reciprocal',.5,'That is cosine. Secant is its reciprocal.','அது கொசைன். அதன் தலைகீழியே சீகண்ட்.');
diagnose('g10-ch6-complementary-angles',62,'Tangent and cotangent match at complementary acute angles.','நிரப்புக் குறுங்கோணங்களில் ஒன்றின் டேன்ஜன்ட் மற்றதன் கோடேன்ஜன்ட்டிற்குச் சமம்.');
diagnose('g10-ch6-standard-angles',1.5,'Check the secant term. Invert the cosine value before adding.','சீகண்ட் உறுப்பைப் பார்க்கவும். கூட்டும் முன் கொசைன் மதிப்பின் தலைகீழியை எடுக்கவும்.');
diagnose('g10-ch6-identity-sin-cos',9,'This uses the square of sine. Its sum with the square of cosine is one.','இது சைனின் வர்க்கத்தைப் பயன்படுத்துகிறது. அதனுடன் கொசைனின் வர்க்கத்தைக் கூட்டினால் ஒன்று கிடைக்கும்.');
diagnose('g10-ch6-proving-identities',0,'Both factors are nonzero reciprocals. Their product cannot vanish.','இரண்டும் ஒன்றுக்கொன்று தலைகீழிகளான பூச்சியமற்ற எண்கள். பெருக்கற்பலன் பூச்சியமாகாது.');
diagnose('g10-ch6-angle-elevation',1,'One is the height-to-distance ratio. Multiply by the horizontal distance.','ஒன்று என்பது உயரத்திற்கும் தொலைவிற்கும் உள்ள விகிதம். கிடைமட்டத் தொலைவால் பெருக்குக.');
diagnose('g10-ch6-angle-depression',58,'Use the two parallel horizontal lines. The line of sight makes equal alternate interior angles.','இணையான இரு கிடைமட்டக் கோடுகளைக் கவனிக்கவும். பார்வைக் கோடு சமமான ஒன்றுவிட்ட உட்கோணங்களை உருவாக்குகிறது.');
diagnose('g10-ch6-combined-elevation-depression',12,'The height includes a section below eye level and another above it.','கண் மட்டத்திற்குக் கீழுள்ள பகுதியும் மேலுள்ள பகுதியும் உயரத்தில் சேரும்.');
diagnose('g10-ch7-solids-and-units',75,'One cubic metre holds a thousand litres. Use the volume conversion.','ஒரு கன மீட்டர் ஆயிரம் லிட்டர் கொள்ளும். கன அளவு மாற்றத்தைப் பயன்படுத்துக.');
diagnose('g10-ch7-cylinder-surface-area',15,'Unroll the label. Its length equals the circumference of the base.','ஒட்டுத்தாளைப் பிரித்து விரிக்கவும். அதன் நீளம் அடிவட்டத்தின் சுற்றளவு.');
diagnose('g10-ch7-cone-slant-surface',23,'The slant is the hypotenuse. Combine squares of the radius and height.','சாயுயரம் கர்ணம். ஆரம், உயரம் ஆகியவற்றின் வர்க்கங்களைக் கூட்டுக.');
diagnose('g10-ch7-sphere-hemisphere-surface',18,'That covers the curved surface. Include the circular base.','அது வளைபரப்பை மட்டும் குறிக்கும். அடிவட்டத்தின் பரப்பையும் சேர்க்கவும்.');
diagnose('g10-ch7-frustum-surface-volume',7,'The horizontal leg is the difference of radii. Combine it with the height using Pythagoras.','கிடைமட்டப் பக்கம் ஆரங்களின் வித்தியாசம். அதையும் உயரத்தையும் கொண்டு பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துக.');
diagnose('g10-ch7-volumes-sphere-hemisphere',4,'The square factor describes area. Volume scales with three dimensions.','வர்க்கக் காரணி பரப்புக்குரியது. கன அளவு மூன்று பரிமாணங்களில் மாறும்.');
diagnose('g10-ch7-combined-solids',12,'Two faces become hidden where the cubes touch.','கனசதுரங்கள் தொடும் இடத்தில் இரு முகங்கள் மறைகின்றன.');
diagnose('g10-ch8-mean',8,'That weights the two distinct marks equally. Count each pupil separately.','அது இரு வெவ்வேறு மதிப்பெண்களுக்கும் சம எடை தருகிறது. ஒவ்வொரு மாணவரையும் தனியே எண்ணுக.');
diagnose('g10-ch8-range',9,'Subtracting a negative temperature increases the gap.','எதிர் வெப்பநிலையைக் கழிக்கும்போது இடைவெளி அதிகரிக்கும்.');
diagnose('g10-ch8-deviations',2,'The missing deviation must cancel the sum of the known deviations.','தெரிந்த விலக்கங்களின் கூடுதலுடன் விடுபட்ட விலக்கத்தைச் சேர்த்தால் பூச்சியம் கிடைக்க வேண்டும்.');
diagnose('g10-ch8-standard-deviation',11,'Adding the same amount shifts the mean along with the readings. The spread stays unchanged under that shift.','எல்லா மதிப்புகளிலும் ஒரே எண்ணைக் கூட்டினால் சராசரியும் அதே அளவு நகரும். அந்த நகர்வால் பரவல் மாறாது.');
diagnose('g10-ch8-ungrouped-methods',9,'That is the variance. Standard deviation has the original units.','அது விலக்க வர்க்கச் சராசரி. திட்ட விலக்கம் மூலத் தரவின் அலகில் அமையும்.');
diagnose('g10-ch8-grouped-data',4,'That is the gap between the two marks. Measure deviations from their common centre.','அது இரு மதிப்புகளின் இடைவெளி. அவற்றின் பொதுவான மையத்திலிருந்து விலக்கங்களைக் காண்க.');
diagnose('g10-ch8-coefficient-of-variation',.2,'That is a ratio. Express it as a percentage.','அது விகிதம். அதைச் சதவீதமாக மாற்றுக.');
diagnose('g10-ch8-sample-space',6,'That counts every face. Keep only faces with odd numbers.','அது எல்லா முகங்களின் எண்ணிக்கை. ஒற்றை எண் உள்ள முகங்களை மட்டும் எண்ணுக.');
diagnose('g10-ch8-tree-diagrams',9,'After choosing a captain there are fewer choices for deputy.','தலைவரைத் தேர்ந்தெடுத்த பிறகு துணைத் தலைவருக்கான வாய்ப்புகள் குறையும்.');
diagnose('g10-ch8-event-types',6,'Every face satisfies one of the two conditions. The question requires both at once.','ஒவ்வொரு முகமும் இரண்டில் ஒரு நிபந்தனையை நிறைவு செய்கிறது. கேள்வியில் ஒரே நேரத்தில் இரண்டும் தேவை.');
diagnose('g10-ch8-probability',20,'That is the chance of the book. Find the complementary event.','அது புத்தகம் கிடைப்பதற்கான வாய்ப்பு. நிரப்பு நிகழ்ச்சியைக் கவனிக்கவும்.');
diagnose('g10-ch8-event-algebra',55,'The chess group already includes those who play both games. Remove the overlap.','இரண்டு விளையாட்டுகளையும் விளையாடுவோர் சதுரங்கக் குழுவில் ஏற்கெனவே உள்ளனர். பொதுப் பகுதியை நீக்குக.');
diagnose('g10-ch8-addition-three',45,'The member in all three clubs was added three times and subtracted three times. Count that member once.','மூன்று மன்றங்களிலும் உள்ளவர் மூன்று முறை கூட்டப்பட்டு மூன்று முறை கழிக்கப்பட்டார். அவரை ஒருமுறை எண்ணுக.');
diagnose('g12-ch2-non-real-quadratics',0,'A negative discriminant rules out real roots. The question asks for non-real roots.','எதிர் மதிப்புள்ள பிரித்தறிகாட்டி மெய் மூலங்களை விலக்குகிறது. கேட்பது மெய்யற்ற மூலங்கள்.');
diagnose('g12-ch2-square-roots',5,'That is the squared modulus. The requested expression still has a subtraction.','அது மட்டின் வர்க்கம். கேட்கப்பட்ட கோவையில் மேலும் கழிக்க வேண்டும்.');
diagnose('g12-ch3-transform-roots',4,'Both roots shift. Include the change twice in their sum.','இரு மூலங்களும் மாறுகின்றன. அவற்றின் கூடுதலில் மாற்றத்தை இருமுறை சேர்க்கவும்.');
diagnose('g12-ch3-reciprocal-equations',9,'Squaring the sum includes twice the product of the reciprocal pair.','கூடுதலை வர்க்கமாக்கினால் தலைகீழி இணையின் பெருக்கற்பலனும் இருமுறை வரும்.');
diagnose('g12-ch3-descartes-signs',4,'The degree bounds all roots. Count sign changes to bound the positive ones.','படி எல்லா மூலங்களுக்குமான மேல் வரம்பு. மிகை மூலங்களுக்கு குறி மாற்றங்களை எண்ணுக.');
diagnose('g12-ch4-inverse-cosine',60,'Cosine is positive at that angle. Use the second quadrant in the principal range.','அந்தக் கோணத்தில் கொசைன் மிகை. முதன்மை வீச்சில் இரண்டாம் காற்பகுதியைப் பயன்படுத்துக.');
diagnose('g12-ch4-inverse-tangent',135,'This angle has the specified tangent. Subtract a half turn to reach the principal range.','இந்தக் கோணத்தில் கொடுத்த டேன்ஜன்ட் மதிப்பு கிடைக்கும். முதன்மை வீச்சுக்கு அரைச் சுற்றைக் கழிக்கவும்.');
