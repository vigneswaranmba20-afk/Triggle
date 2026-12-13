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
