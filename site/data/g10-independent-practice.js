/* Reviewed links between canonical Grade 10 questions. Pages are PDF page numbers. */
(()=>{'use strict';
  const pairs = [
    {
      source: 'c10-3-ex3-8-q3-i', target: 'c10-3-ex3-20-q10', chapter: 3,
      skill: 'Find missing coefficients in a perfect-square polynomial',
      fit: 'The leading terms determine the first two terms of the square root. The changed coefficients require a new constant before finding the missing terms.',
      review: {source: {en: 112, ta: 114}, target: {en: 161, ta: 165}},
      response: 'mcq',
      hints: [
        {en: 'Use the square of a quadratic polynomial to match the given coefficients.', ta: 'ஓர் இருபடிப் பல்லுறுப்புக்கோவையின் வர்க்கத்தை விரித்து, கொடுக்கப்பட்ட கெழுக்களுடன் ஒப்பிடுங்கள்.'},
        {en: 'The first term inside the square is twice x squared. Use the cubic coefficient to find the second term.', ta: 'வர்க்கத்தின் உள்ளே முதல் உறுப்பு x-இன் வர்க்கத்தின் இரு மடங்கு. முப்படிக் கெழுவைப் பயன்படுத்தி இரண்டாம் உறுப்பைக் காணுங்கள்.'},
        {en: 'The square of the second term contributes 36 to the coefficient of x squared. The rest comes from twice the product of the first and constant terms.', ta: 'இரண்டாம் உறுப்பின் வர்க்கத்திலிருந்து x-இன் வர்க்கக் கெழுவுக்கு 36 கிடைக்கும். மீதிப் பகுதி முதல் உறுப்பையும் மாறிலி உறுப்பையும் பெருக்கி இரட்டிப்பதால் கிடைக்கும்.'},
      ],
    },
    {
      source: 'c10-3-ex3-9-q1-i', target: 'c10-3-ex3-9-q1-ii', chapter: 3,
      skill: 'Build a quadratic equation from the sum and product of its roots',
      fit: 'The new sum is a positive fraction. The learner must handle the middle-term sign and clear a denominator.',
      review: {source: {en: 115, ta: 117}, target: {en: 115, ta: 117}},
      response: 'self',
      hints: [
        {en: 'Use the given sum as the negative of the coefficient of x when the leading coefficient is 1. Use the product as the constant.', ta: 'முதன்மைக் கெழு 1 எனில், கொடுக்கப்பட்ட கூடுதலின் எதிர்க்குறி மதிப்பு x-இன் கெழுவாகும். பெருக்கற்பலனை மாறிலி உறுப்பாக எழுதுங்கள்.'},
        {en: 'Multiply every term by 3 to clear the denominator.', ta: 'பகுதியை நீக்க, சமன்பாட்டின் ஒவ்வோர் உறுப்பையும் 3-ஆல் பெருக்குங்கள்.'},
      ],
    },
    {
      source: 'c10-3-ex3-9-q2-i', target: 'c10-3-ex3-9-q2-iii', chapter: 3,
      skill: 'Read the sum and product of roots from quadratic coefficients',
      fit: 'The target first needs a domain restriction and a standard-form equation with a nonunit leading coefficient.',
      review: {source: {en: 115, ta: 117}, target: {en: 115, ta: 117}},
      response: 'self',
      hints: [
        {en: 'Write the equation in standard quadratic form before using its coefficients.', ta: 'கெழுக்களைப் பயன்படுத்தும் முன், சமன்பாட்டை இருபடிச் சமன்பாட்டின் பொது வடிவில் எழுதுங்கள்.'},
        {en: 'The denominator rules out zero. Multiply both sides by the square of the unknown.', ta: 'பகுதியில் மாறி இருப்பதால் அதன் மதிப்பு பூச்சியமாக இருக்க முடியாது. சமன்பாட்டின் இருபுறத்தையும் மாறியின் வர்க்கத்தால் பெருக்குங்கள்.'},
      ],
    },
    {
      source: 'c10-3-ex3-10-q1-i', target: 'c10-3-ex3-10-q1-ii', chapter: 3,
      skill: 'Solve a quadratic by splitting the middle term and factorizing',
      fit: 'The target requires expansion and rearrangement before splitting a different middle term.',
      review: {source: {en: 117, ta: 119}, target: {en: 117, ta: 119}},
      response: 'self',
      hints: [
        {en: 'Expand both sides and collect all terms on one side before factorizing.', ta: 'காரணிப்படுத்துவதற்கு முன் இருபுறத்தையும் விரித்து, அனைத்து உறுப்புகளையும் ஒருபுறம் கொண்டுவாருங்கள்.'},
        {en: 'Find two integers with product −36 and sum −5. Use them to split the middle term.', ta: 'பெருக்கற்பலன் −36, கூடுதல் −5 ஆக உள்ள இரு முழுக்களைக் காணுங்கள். அவற்றைப் பயன்படுத்தி நடு உறுப்பைப் பிரியுங்கள்.'},
      ],
    },
    {
      source: 'c10-5-ex5-1-q1-i', target: 'c10-5-ex5-1-q1-ii', chapter: 5,
      skill: 'Find triangle area from three coordinate pairs',
      fit: 'All target coordinates are negative, requiring care with the signed cyclic products. The area is a half-integer.',
      review: {source: {en: 217, ta: 224}, target: {en: 217, ta: 224}},
      response: 'self',
      hints: [
        {en: 'Use the coordinate-area formula with the vertices in the same cyclic order in both sums.', ta: 'ஆயத்தொலைவுகள் மூலம் பரப்பு காணும் சூத்திரத்தைப் பயன்படுத்துங்கள். இரு கூட்டுத்தொகைகளிலும் முனைப்புள்ளிகளின் சுழற்சி வரிசையை ஒன்றாக வைத்திருங்கள்.'},
        {en: 'In the first sum, multiply each x-coordinate by the next y-coordinate. The first product is 10.', ta: 'முதல் கூட்டுத்தொகையில், ஒவ்வோர் x-ஆயத்தொலைவையும் அடுத்த y-ஆயத்தொலைவால் பெருக்குங்கள். முதல் பெருக்கற்பலன் 10.'},
      ],
    },
    {
      source: 'c10-5-ex5-1-q11-i', target: 'c10-5-ex5-1-q11-ii', chapter: 5,
      skill: 'Read vertices from a grid and find a triangle’s area',
      fit: 'The same labelled grid provides a different triangle with a different fractional coordinate. Solving the second part does not require the first result.',
      review: {source: {en: 218, ta: 225}, target: {en: 218, ta: 225}},
      response: 'self', givenFigure: true,
      hints: [
        {en: 'Find F, E and D in the figure. Write their coordinate pairs in that order.', ta: 'படத்தில் F, E, D ஆகிய புள்ளிகளைக் கண்டறியுங்கள். அவற்றின் ஆயத்தொலை இணைகளை அதே வரிசையில் எழுதுங்கள்.'},
        {en: 'Use the coordinate-area formula. Find the difference between the two cyclic sums, take its absolute value and halve it.', ta: 'ஆயத்தொலைவுகள் மூலம் பரப்பு காணும் சூத்திரத்தைப் பயன்படுத்துங்கள். இரு சுழற்சிக் கூட்டுத்தொகைகளின் வேறுபாட்டின் தனிமதிப்பைப் பாதியாக்குங்கள்.'},
      ],
    },
    {
      source: 'c10-5-ex5-4-q7', target: 'c10-5-ex5-4-q8', chapter: 5,
      skill: 'Find the equation of a perpendicular line from two points',
      fit: 'The target requires a midpoint as the point on the perpendicular. The source uses a given vertex.',
      review: {source: {en: 241, ta: 248}, target: {en: 241, ta: 249}},
      response: 'self',
      hints: [
        {en: 'A perpendicular bisector crosses the segment at its midpoint. Average the two x-coordinates and the two y-coordinates separately.', ta: 'மையக் குத்துக்கோடு கோட்டுத்துண்டை அதன் நடுப்புள்ளியில் வெட்டும். x-ஆயத்தொலைவுகளின் சராசரியையும் y-ஆயத்தொலைவுகளின் சராசரியையும் தனித்தனியாகக் காணுங்கள்.'},
        {en: 'Find the slope of the segment from the two endpoints. The slope of the bisector is its negative reciprocal.', ta: 'இரு முனைப்புள்ளிகளைக் கொண்டு கோட்டுத்துண்டின் சாய்வைக் காணுங்கள். மையக் குத்துக்கோட்டின் சாய்வு அதன் தலைகீழ் மதிப்பின் எதிர்க்குறி மதிப்பாகும்.'},
      ],
    },
    {
      source: 'c10-5-ex5-3-q7-ii', target: 'c10-5-ex5-3-q8', chapter: 5,
      skill: 'Find the equation of the straight line through two points',
      fit: 'The target requires translating a shortest-path situation into the two-point line problem, then calculating from new endpoints.',
      review: {source: {en: 236, ta: 243}, target: {en: 236, ta: 243}},
      response: 'self',
      hints: [
        {en: 'The shortest path is the straight segment joining the cat and the milk. Use those locations as the two points.', ta: 'பூனையையும் பால் புட்டியையும் இணைக்கும் நேர்க்கோட்டுத் துண்டே மிகக் குறுகிய பாதை. அவற்றின் இருப்பிடங்களை இரு புள்ளிகளாக எடுத்துக்கொள்ளுங்கள்.'},
        {en: 'From cat to milk, y increases by 15 and x increases by 11. Use these differences in the two-point form.', ta: 'பூனை இருக்கும் புள்ளியிலிருந்து பால் புட்டி இருக்கும் புள்ளிக்குச் செல்லும்போது y மதிப்பு 15-உம் x மதிப்பு 11-உம் அதிகரிக்கின்றன. இவ்வேறுபாடுகளை இருபுள்ளி வடிவில் பயன்படுத்துங்கள்.'},
      ],
    },
    {
      source: 'c10-7-ex7-1-q2', target: 'c10-7-ex7-1-q3', chapter: 7,
      skill: 'Account for all exposed surfaces of a cylindrical solid',
      fit: 'The hollow log adds an inner curved surface and changes the end faces from discs to rings.',
      review: {source: {en: 288, ta: 296}, target: {en: 288, ta: 296}},
      response: 'self',
      hints: [
        {en: 'Count the inner and outer curved surfaces and both ring-shaped ends.', ta: 'உட்புற, வெளிப்புற வளைபரப்புகளையும் வளைய வடிவிலான இரு முனைப்பரப்புகளையும் கணக்கில் கொள்ளுங்கள்.'},
        {en: 'Subtract the thickness from the external radius to get the internal radius. For each end, subtract the hole’s area from the full circle’s area.', ta: 'வெளிப்புற ஆரத்திலிருந்து தடிமனைக் கழித்தால் உட்புற ஆரம் கிடைக்கும். ஒவ்வொரு முனையிலும் முழு வட்டத்தின் பரப்பிலிருந்து துளையின் பரப்பைக் கழியுங்கள்.'},
      ],
    },
    {
      source: 'c10-7-ex7-3-q1', target: 'c10-7-ex7-3-q5', chapter: 7,
      skill: 'Find the capacity of a cylinder with hemispherical parts',
      fit: 'The capsule has two hemispherical ends and uses millimetres. The learner finds a different cylinder length before adding volumes.',
      review: {source: {en: 300, ta: 308}, target: {en: 300, ta: 308}},
      response: 'self',
      hints: [
        {en: 'Split the capsule into a cylinder and two hemispheres of the same radius.', ta: 'மருந்துக் குப்பியை ஒரே ஆரம் கொண்ட ஓர் உருளை, இரு அரைக்கோளங்கள் எனப் பிரித்துக்கொள்ளுங்கள்.'},
        {en: 'Each rounded end contributes one radius to the total length. The two end volumes together equal the volume of one sphere.', ta: 'மொத்த நீளத்தில் ஒவ்வோர் அரைக்கோளமும் ஓர் ஆரத்தின் அளவு நீளத்தை எடுத்துக்கொள்ளும். இரண்டு அரைக்கோளங்களின் கனஅளவுகளின் கூட்டுத்தொகை ஒரு கோளத்தின் கனஅளவுக்குச் சமம்.'},
      ],
    },
    {
      source: 'c10-7-ex7-1-q4', target: 'c10-7-ex7-1-q7', chapter: 7,
      skill: 'Compare curved surface areas of two cones',
      fit: 'The source cones share a slant height. In the target the vertical height is common, so the learner must calculate each slant height.',
      review: {source: {en: 288, ta: 296}, target: {en: 288, ta: 296}},
      response: 'self',
      hints: [
        {en: 'Use the curved surface area of each cone. That formula needs its radius and its slant height.', ta: 'ஒவ்வொரு கூம்புக்கும் வளைபரப்புச் சூத்திரத்தைப் பயன்படுத்துங்கள். அதற்கு ஆரமும் சாயுயரமும் தேவை.'},
        {en: 'Call the smaller radius x. Write the larger radius and the common vertical height in terms of x.', ta: 'சிறிய ஆரத்தை x எனக் கொள்ளுங்கள். பெரிய ஆரத்தையும் இரு கூம்புகளின் பொது செங்குத்து உயரத்தையும் x-ஐக் கொண்டு எழுதுங்கள்.'},
        {en: 'Apply Pythagoras to the radius and vertical height of each cone to find its slant height.', ta: 'ஒவ்வொரு கூம்பின் ஆரத்தையும் செங்குத்து உயரத்தையும் கொண்டு பிதாகரஸ் தேற்றத்தால் அதன் சாயுயரத்தைக் காணுங்கள்.'},
      ],
    },
    {
      source: 'c10-7-ex7-4-q1', target: 'c10-7-ex7-4-q6', chapter: 7,
      skill: 'Use conservation of material volume to find a recast cylinder’s height',
      fit: 'The original material is a hollow shell. The learner must find its volume from two diameters before equating volumes.',
      review: {source: {en: 302, ta: 310}, target: {en: 303, ta: 311}},
      response: 'self',
      hints: [
        {en: 'The amount of material stays the same after recasting. Find the volume of the shell material first.', ta: 'உருக்கி மாற்றிய பிறகும் பொருளின் கனஅளவு மாறாது. முதலில் அரைக்கோள ஓட்டுப் பொருளின் கனஅளவைக் காணுங்கள்.'},
        {en: 'Convert both shell diameters to radii. Subtract the inner hemisphere’s volume from the outer hemisphere’s volume.', ta: 'ஓட்டின் இரு விட்டங்களையும் ஆரங்களாக மாற்றுங்கள். வெளிப்புற அரைக்கோளத்தின் கனஅளவிலிருந்து உட்புற அரைக்கோளத்தின் கனஅளவைக் கழியுங்கள்.'},
        {en: 'Set the shell volume equal to the volume of a cylinder of radius 7 cm and unknown height.', ta: 'ஓட்டின் கனஅளவை 7 செ.மீ ஆரமும் தெரியாத உயரமும் கொண்ட உருளையின் கனஅளவுக்குச் சமமாக்குங்கள்.'},
      ],
    },
  ];
  window.TriggleG10IndependentPractice = Object.freeze(Object.fromEntries(pairs.map(pair => [pair.source, pair])));
})();
