/* Grade 9 revised-2025 pilot. Review locators are PDF pages. */
(() => {
  'use strict';
  const pairs = [
    {
      source: 'c9-1-example-1-2', target: 'g9-ch1-ex1.1-q2-iii', chapter: 1,
      skill: 'List the distinct letters of a word in roster form',
      fit: 'MISSISSIPPI has a different pattern of repeated letters from ASSESSMENT and PRINCIPAL.',
      review: {source:{en:10,ta:11},target:{en:11,ta:11}},
      response: 'self',
      hints: [
        {en:'A roster lists each distinct member once.',ta:'பட்டியல் முறையில் ஒவ்வொரு வேறுபட்ட உறுப்பையும் ஒருமுறை எழுத வேண்டும்.'},
        {en:'Read the word from left to right. Start with M, and skip a letter when it is already on your list.',ta:'சொல்லை இடமிருந்து வலமாகப் படியுங்கள். M-இல் தொடங்குங்கள். ஓர் எழுத்து பட்டியலில் ஏற்கெனவே இருந்தால் அதை மீண்டும் எழுத வேண்டாம்.'},
      ],
    },
    {
      source: 'c9-1-example-1-1', target: 'g9-ch1-ex1.7-q1', chapter: 1,
      skill: 'Distinguish membership from the subset relation',
      fit: 'The learner transfers the membership test from a roster of names to numbers and distinguishes the number 7 from the singleton {7}.',
      review: {source:{en:9,ta:9},target:{en:42,ta:45}},
      response: 'mcq',
      hints: [
        {en:'The symbols for membership and for a subset describe different relationships.',ta:'உறுப்புநிலையையும் உட்கணத்தையும் குறிக்கும் குறியீடுகள் வேறுபட்ட உறவுகளைக் குறிக்கின்றன.'},
        {en:'Check the objects in the roster. A number and a set containing just that number are different objects.',ta:'பட்டியலில் உள்ள பொருள்களைப் பாருங்கள். ஓர் எண்ணும் அந்த எண்ணை மட்டும் உறுப்பாகக் கொண்ட கணமும் வேறு பொருள்கள்.'},
      ],
    },
    {
      source: 'g9-ch1-ex1.3-q1', target: 'g9-ch1-ex1.3-q6', chapter: 1,
      skill: 'Read set regions in a Venn diagram',
      fit: 'The source reads explicit rosters. The target expresses shaded regions with set symbols, using the circle labels printed in its own language.',
      review: {source:{en:24,ta:26},target:{en:25,ta:27}},
      response: 'self', givenFigure: true,
      hints: [
        {en:'For each shaded region, decide which circles contain it and which circles exclude it.',ta:'நிழலிட்ட ஒவ்வொரு பகுதியும் எந்த வட்டங்களுக்கு உள்ளேயும் எந்த வட்டங்களுக்கு வெளியேயும் உள்ளது எனப் பாருங்கள்.'},
        {en:'If the shading is inside one circle but outside the other, use set difference. Write the containing circle first.',ta:'நிழலிட்ட பகுதி ஒரு வட்டத்துக்கு உள்ளேயும் மற்றதற்கு வெளியேயும் இருந்தால் கண வித்தியாசத்தைப் பயன்படுத்துங்கள். நிழலிட்ட பகுதி உள்ள வட்டத்தை முதலில் எழுதுங்கள்.'},
      ],
    },
    {
      source: 'g9-ch4-ex4.3-q1', target: 'g9-ch4-ex4.3-q2', chapter: 4,
      skill: 'Use Pythagoras with the perpendicular bisector of a chord',
      fit: 'The target gives the two legs and asks for the radius. The source gives the full chord and diameter and asks for a leg.',
      review: {source:{en:175,ta:186},target:{en:175,ta:186}},
      response: 'self',
      hints: [
        {en:'The perpendicular from the centre of a circle bisects its chord.',ta:'வட்ட மையத்திலிருந்து நாணுக்கு வரையப்படும் செங்குத்துக்கோடு நாணை இரு சம பகுதிகளாகப் பிரிக்கும்.'},
        {en:'Half the chord is 15 cm. Use that length and the 8 cm perpendicular as the legs of a right triangle.',ta:'அரை நாண் 15 செ.மீ. இந்த நீளத்தையும் 8 செ.மீ. செங்குத்துத் தொலைவையும் செங்கோண முக்கோணத்தின் செங்குத்துப் பக்கங்களாகப் பயன்படுத்துங்கள்.'},
      ],
    },
    {
      source: 'g9-ch5-ex5.2-q3', target: 'g9-ch5-ex5.2-q4', chapter: 5,
      skill: 'Use squared coordinate distances to classify a triangle',
      fit: 'The target uses radicals and asks the learner to establish equality of all three sides instead of finding one equal pair.',
      review: {source:{en:208,ta:222},target:{en:209,ta:222}},
      response: 'self',
      hints: [
        {en:'In an equilateral triangle, all three squared side lengths match.',ta:'சமபக்க முக்கோணத்தில் மூன்று பக்க நீளங்களின் வர்க்கங்களும் சமமாக இருக்கும்.'},
        {en:'For each segment, square the two coordinate differences and add. In part (i), the two differences for AB both have magnitude 4.',ta:'ஒவ்வொரு கோட்டுத்துண்டுக்கும் இரு ஆயத்தொலைவு வேறுபாடுகளின் வர்க்கங்களைக் கூட்டுங்கள். (i)-இல் AB-க்கான இரு வேறுபாடுகளின் தனிமதிப்பும் 4.'},
      ],
    },
  ];
  window.TriggleG9IndependentPractice = Object.fromEntries(pairs.map(pair => [pair.source,pair]));
})();
