/* Grade 10 SOCRATES · Numbers and Sequences. Canonical TeX and answers come from the textbook records. */
(() => {
  'use strict';

  const bilingual = (en, ta) => ({en, ta});
  const stage = (indexes, marks, en, ta) => ({indexes, marks, title: bilingual(en, ta)});
  const display = (latex, fallback) => ({latex, fallback, display: true});
  const parity = display(String.raw`n = 2k \quad\text{அல்லது}\quad n = 2k + 1`, 'n = 2k அல்லது n = 2k + 1');

  const progression = (understand, plan, verify, stages, working) => ({
    understand: bilingual(...understand), plan: bilingual(...plan), verify: bilingual(...verify),
    stages, ...(working ? {working} : {})
  });

  window.TriggleG10SocratesChapter2 = {
    'c10-2-ex2-1-q1': {
      understand: bilingual(
        'We want every positive integer that leaves 2 after making as many groups of 3 as possible. The quotient counts full groups and can be zero.',
        'முடிந்த அளவு மூன்று மூன்றாகக் குழுவாக்கிய பின் 2 மீதமிருக்கும் அனைத்து மிகை முழுக்களையும் காண வேண்டும். ஈவு என்பது முழுக் குழுக்களின் எண்ணிக்கை. அது பூச்சியமாகவும் இருக்கலாம்.'
      ),
      plan: bilingual(
        'Write each candidate as three times its quotient plus 2. Positivity restricts the quotient to zero or greater, and successive quotients produce successive candidates.',
        'ஒவ்வோர் எண்ணையும் ஈவின் மூன்று மடங்குடன் 2 கூட்டிய வடிவில் எழுதுக. எண் மிகையாக இருக்க ஈவு பூச்சியமாகவோ அதற்கு அதிகமாகவோ இருக்க வேண்டும். அடுத்தடுத்த ஈவுகள் அடுத்தடுத்த விடைகளைத் தரும்.'
      ),
      verify: bilingual(
        'For example, dividing 11 by 3 uses three full groups and leaves 2. Adding another group of 3 never changes the remainder. The preceding candidate, one group of 3 below 2, is negative.',
        'எடுத்துக்காட்டாக, 11-ஐ 3 ஆல் வகுத்தால் மூன்று முழுக் குழுக்கள் கிடைத்து 2 மீதமிருக்கும். மேலும் ஒரு குழுவைக் கூட்டினாலும் மீதி மாறாது. 2-இலிருந்து ஒரு குழுவைக் கழித்தால் எதிர்ம எண் கிடைக்கும்.'
      ),
      stages: [
        stage([0], 1, 'Write the division form', 'வகுத்தல் வடிவில் எழுதுக'),
        stage([1, 2], 1, 'Find all positive cases', 'அனைத்து மிகை எண்களையும் காண்க')
      ]
    },
    'c10-2-ex2-1-q2': {
      historicalMarks: 2,
      understand: bilingual(
        'There are 532 pots, and a completed row contains exactly 21. The two requested counts refer to rows and individual leftover pots.',
        'மொத்தம் 532 பூந்தொட்டிகள் உள்ளன. முழுமை பெற்ற வரிசையில் சரியாக 21 தொட்டிகள் இருக்க வேண்டும். முழு வரிசைகளின் எண்ணிக்கையையும் மீதமிருக்கும் தொட்டிகளின் எண்ணிக்கையையும் காண வேண்டும்.'
      ),
      plan: bilingual(
        'Find the largest multiple of 21 that does not exceed 532. Its multiplier counts completed rows. Subtract that multiple to count leftovers.',
        '532-ஐ மிகாத 21-இன் மிகப்பெரிய மடங்கைக் காண்க. அந்த மடங்கின் பெருக்கி முழு வரிசைகளின் எண்ணிக்கை. மீதமுள்ள தொட்டிகளைக் காண அந்த மடங்கை 532-இலிருந்து கழிக்கவும்.'
      ),
      verify: bilingual(
        'A 26th completed row would require 546 pots. The 525 pots in 25 rows and the 7 leftover pots account for all 532.',
        '26 முழு வரிசைகளுக்கு 546 தொட்டிகள் தேவை. 25 வரிசைகளில் உள்ள 525 தொட்டிகளுடன் மீதமுள்ள 7 தொட்டிகளைச் சேர்த்தால் மொத்தம் 532 கிடைக்கிறது.'
      ),
      stages: [
        stage([0, 1], 1, 'Count the complete rows', 'முழு வரிசைகளைக் காண்க'),
        stage([2], 1, 'Find the leftover pots', 'மீதமுள்ள தொட்டிகளைக் காண்க')
      ]
    },
    'c10-2-ex2-1-q3': {
      working: {0: {mathTa: parity}},
      understand: bilingual(
        'Consecutive positive integers differ by 1. To prove their product is divisible by 2, show that the product has a factor of 2 for any starting integer.',
        'அடுத்தடுத்த இரு மிகை முழுக்களுக்கு இடையிலான வித்தியாசம் 1. எந்த மிகை முழுவில் தொடங்கினாலும் பெருக்கற்பலனில் 2 ஒரு காரணி எனக் காட்ட வேண்டும்.'
      ),
      plan: bilingual(
        'Divide the first integer by 2. Remainder 0 makes the first integer even, and remainder 1 makes the next integer even. Each case supplies a factor of 2.',
        'முதல் முழுவை 2 ஆல் வகுக்கவும். மீதி 0 எனில் முதல் முழு இரட்டை. மீதி 1 எனில் அடுத்த முழு இரட்டை. இரு நிலைகளிலும் 2 ஒரு காரணியாகிறது.'
      ),
      verify: bilingual(
        'The even and odd cases exhaust all integers. As a check, the first factor contributes 2 for 6 and 7, while the second contributes it for 7 and 8.',
        'இரட்டை, ஒற்றை ஆகிய இரு நிலைகளில் எல்லா முழுக்களும் அடங்கும். எடுத்துக்காட்டாக, 6, 7 ஆகியவற்றில் முதல் எண்ணும் 7, 8 ஆகியவற்றில் இரண்டாவது எண்ணும் 2-ஐக் காரணியாகத் தருகிறது.'
      ),
      stages: [
        stage([0, 1], 1, 'First integer is even', 'முதல் முழு இரட்டை'),
        stage([2, 3], 1, 'First integer is odd', 'முதல் முழு ஒற்றை')
      ]
    },
    'c10-2-ex2-1-q4': {
      understand: bilingual(
        'The three quotients are unknown, but the remainders are 9, 7 and 10 in that order. We must show that their sum of integers leaves remainder zero upon division by 13.',
        'மூன்று ஈவுகளும் தெரியாது. ஆனால் மீதிகள் முறையே 9, 7, 10. அந்த மூன்று முழுக்களின் கூடுதலை 13 ஆல் வகுத்தால் மீதி பூச்சியம் எனக் காட்ட வேண்டும்.'
      ),
      plan: bilingual(
        'Separate each number into its multiple of 13 and its remainder. The multiples stay divisible by 13 when added, so the only question is whether the three remainders together form full groups of 13.',
        'ஒவ்வோர் எண்ணையும் 13-இன் மடங்கு, மீதி எனப் பிரிக்கவும். மடங்குகளைக் கூட்டினால் மீண்டும் 13-இன் மடங்கே கிடைக்கும். எனவே மூன்று மீதிகளின் கூடுதல் 13-இன் முழுக் குழுக்களாக அமைகிறதா என்று காண்க.'
      ),
      verify: bilingual(
        'The remainders can be split into two groups of 13. Combine 9 with 4 from 7, then combine the remaining 3 with 10. Neither group leaves any leftover.',
        'மீதிகளை 13 கொண்ட இரு குழுக்களாகப் பிரிக்கலாம். 9 உடன் 7-இலிருந்து 4-ஐச் சேர்க்கவும். எஞ்சிய 3 உடன் 10-ஐச் சேர்க்கவும். இரு குழுக்களிலும் எதுவும் மீதமில்லை.'
      ),
      stages: [
        stage([0], 1, 'Write each quotient and remainder', 'ஒவ்வோர் ஈவையும் மீதியையும் எழுதுக'),
        stage([1, 2, 3], 1, 'Show the sum is a multiple of 13', 'கூடுதல் 13-இன் மடங்கு எனக் காட்டுக')
      ]
    },
    'c10-2-ex2-1-q5': {
      working: {
        0: {mathTa: parity},
        3: {mathTa: display(String.raw`n^2 \equiv 0 \quad\text{அல்லது}\quad n^2 \equiv 1 \pmod{4}`, 'n²-ஐ 4 ஆல் வகுக்கும்போது மீதி 0 அல்லது 1')}
      },
      understand: bilingual(
        'The remainder is taken after squaring the integer. A proof must cover all allowed integers, so checking a few squares alone is insufficient.',
        'முழுவை வர்க்கப்படுத்திய பிறகே வகுத்து மீதியைக் காண வேண்டும். அனுமதிக்கப்பட்ட எல்லா முழுக்களுக்கும் நிரூபணம் பொருந்த வேண்டும். சில வர்க்கங்களை மட்டும் சோதித்தால் போதாது.'
      ),
      plan: bilingual(
        'Split into even and odd input. An even integer has a factor of 2, so its square has a factor of 4. For an odd integer, use a form that is one more than an even integer and expand its square.',
        'முழுவின் இரட்டை, ஒற்றை நிலைகளைத் தனித்தனியாக எடுத்துக்கொள்ளவும். இரட்டை முழுவுக்கு 2 ஒரு காரணி என்பதால் அதன் வர்க்கத்திற்கு 4 ஒரு காரணி. ஒற்றை முழுவை இரட்டை முழுவைவிட ஒன்று அதிகமான வடிவில் எழுதி வர்க்கத்தை விரிக்கவும்.'
      ),
      verify: bilingual(
        'A second check classifies the original integer by its remainder modulo 4. The residues 0, 1, 2 and 3 square to 0, 1, 4 and 9, with remainders 0, 1, 0 and 1.',
        'மற்றொரு சரிபார்ப்பாக, முழுவை 4 ஆல் வகுக்கும்போது கிடைக்கும் மீதியைப் பயன்படுத்தலாம். 0, 1, 2, 3 ஆகியவற்றின் வர்க்கங்கள் 0, 1, 4, 9. அவற்றை 4 ஆல் வகுத்தால் முறையே 0, 1, 0, 1 மீதிகள் கிடைக்கும்.'
      ),
      stages: [
        stage([0, 1], 1, 'Square an even integer', 'இரட்டை முழுவை வர்க்கப்படுத்துக'),
        stage([2, 3], 1, 'Square an odd integer', 'ஒற்றை முழுவை வர்க்கப்படுத்துக')
      ]
    },
    'c10-2-ex2-1-q6': {
      understand: bilingual(
        'The HCF is the largest positive integer dividing every number listed in a part. The first three parts give pairs and the last part gives three numbers.',
        'ஒவ்வொரு பகுதியிலும் கொடுக்கப்பட்ட எல்லா எண்களையும் மீதியின்றி வகுக்கும் மிகப்பெரிய மிகை முழுவே மீப்பெரு பொது வகுத்தி. முதல் மூன்று பகுதிகளில் இரு எண்களும் கடைசிப் பகுதியில் மூன்று எண்களும் உள்ளன.'
      ),
      plan: bilingual(
        'In Euclid’s algorithm, replacing a pair by its divisor and remainder preserves all common factors. Stop when the remainder is zero. For three numbers, use the HCF of the first pair with the third number in a second calculation.',
        'யூக்ளிடின் வழிமுறையில், இரு எண்களுக்குப் பதிலாக வகுத்தியையும் மீதியையும் எடுத்துக்கொண்டாலும் பொதுக் காரணிகள் மாறாது. மீதி பூச்சியம் ஆனவுடன் நிறுத்துக. மூன்று எண்களுக்கு முதல் இரண்டின் மீப்பெரு பொது வகுத்தியையும் மூன்றாம் எண்ணையும் கொண்டு மீண்டும் கணக்கிடுக.'
      ),
      verify: bilingual(
        'After division by the proposed HCF in parts (i) through (iv), the reduced groups are 85 and 103, 17 and 5, 71 and 67, and finally 14, 15 and 20. Each reduced group has HCF 1, so no common factor was missed.',
        'ஒவ்வொரு பகுதியிலும் கண்ட மீப்பெரு பொது வகுத்தியால் அப்பகுதியின் எண்களை வகுத்தால் முறையே 85, 103 மற்றும் 17, 5 மற்றும் 71, 67 மற்றும் 14, 15, 20 கிடைக்கும். இப்படி கிடைத்த ஒவ்வொரு குழுவின் மீப்பெரு பொது வகுத்தியும் 1. எனவே மேலும் ஒரு பொதுக் காரணி விடுபடவில்லை.'
      ),
      stages: [
        stage([0, 1, 2], 1, '(i) Find the HCF of 340 and 412', '(i) 340, 412-இன் மீ.பொ.வ. காண்க'),
        stage([3], 1, '(ii) Find the HCF of 867 and 255', '(ii) 867, 255-இன் மீ.பொ.வ. காண்க'),
        stage([4, 5], 1, '(iii) Find the HCF of 10224 and 9648', '(iii) 10224, 9648-இன் மீ.பொ.வ. காண்க'),
        stage([6, 7], 1, '(iv) Find the HCF of 84, 90 and 120', '(iv) 84, 90, 120-இன் மீ.பொ.வ. காண்க')
      ]
    },
    'c10-2-ex2-1-q7': {
      understand: bilingual(
        'A single divisor must leave exactly 12 from each dividend. We need the largest such divisor, and it must exceed 12 because a remainder is smaller than its divisor.',
        'ஒரே வகுத்தியால் இரண்டு எண்களையும் வகுக்கும்போது ஒவ்வொன்றிலும் சரியாக 12 மீதமிருக்க வேண்டும். அவ்வாறு அமையும் மிகப்பெரிய வகுத்தியைக் காண்க. மீதி வகுத்தியைவிடச் சிறியது என்பதால் வகுத்தி 12-ஐவிடப் பெரியது.'
      ),
      plan: bilingual(
        'Remove the remainder from each dividend. The two differences must now be exact multiples of the same divisor. Find their HCF and then test it on the original dividends.',
        'ஒவ்வொரு வகுபடுஎண்ணிலிருந்தும் மீதியைக் கழிக்கவும். கிடைக்கும் இரு வித்தியாசங்களும் ஒரே வகுத்தியின் மடங்குகளாக இருக்க வேண்டும். அவற்றின் மீப்பெரு பொது வகுத்தியைக் கண்டு, அசல் எண்களைக் கொண்டு சோதிக்கவும்.'
      ),
      verify: bilingual(
        'The adjusted numbers are 7 and 11 times 174. Since 7 and 11 are coprime, 174 is the greatest common divisor of the adjusted numbers. Adding 12 back leaves a valid remainder smaller than 174.',
        'மீதியைக் கழித்த எண்கள் 174-இன் 7 மற்றும் 11 மடங்குகள். 7, 11 சார்பகா எண்கள் என்பதால், அந்த இரு எண்களின் மீப்பெரு பொது வகுத்தி 174. மீண்டும் 12-ஐக் கூட்டினால், 174-ஐவிடச் சிறிய சரியான மீதி கிடைக்கும்.'
      ),
      stages: [
        stage([0], 1, 'Remove the common remainder', 'பொதுவான மீதியைக் கழிக்கவும்'),
        stage([1, 2], 1, 'Find the greatest common divisor', 'மீப்பெரு பொது வகுத்தியைக் காண்க'),
        stage([3], 1, 'Check the original dividends', 'அசல் வகுபடுஎண்களைச் சரிபார்க்கவும்')
      ]
    },
    'c10-2-ex2-1-q8': {
      understand: bilingual(
        'The number d is the HCF of 32 and 60. The coefficients x and y are integers, and they can be negative. It is enough to find one pair.',
        'd என்பது 32, 60 ஆகியவற்றின் மீப்பெரு பொது வகுத்தி. கெழுக்களான x, y முழுக்கள். அவை எதிர்மமாகவும் இருக்கலாம். பொருந்தும் ஒரு சோடியைக் கண்டால் போதும்.'
      ),
      plan: bilingual(
        'Use Euclid’s algorithm for the HCF. Then reverse the divisions: write the last nonzero remainder as a difference and replace the earlier remainder until only multiples of 32 and 60 remain.',
        'மீப்பெரு பொது வகுத்தியைக் காண யூக்ளிடின் வழிமுறையைப் பயன்படுத்தவும். பிறகு வகுத்தலைப் பின்னோக்கிச் செய்யவும். கடைசி பூச்சியமற்ற மீதியை வித்தியாசமாக எழுதி, 32, 60 ஆகியவற்றின் மடங்குகள் மட்டுமே எஞ்சும்வரை முந்தைய மீதிக்குப் பதிலீடு செய்யவும்.'
      ),
      verify: bilingual(
        'Dividing 32 and 60 by 4 gives 8 and 15. Their HCF is 1, confirming d is 4. Two copies of 32 minus one copy of 60 give exactly 4.',
        '32, 60 ஆகியவற்றை 4 ஆல் வகுத்தால் 8, 15 கிடைக்கும். அவற்றின் மீப்பெரு பொது வகுத்தி 1 என்பதால் d என்பது 4 என உறுதியாகிறது. 32-இன் இரு மடங்கிலிருந்து 60-ஐக் கழித்தால் சரியாக 4 கிடைக்கும்.'
      ),
      stages: [
        stage([0], 1, 'Find the HCF', 'மீப்பெரு பொது வகுத்தியைக் காண்க'),
        stage([1, 2], 1, 'Work back to the original numbers', 'அசல் எண்களை அடையும் வரை பின்னோக்கிச் செய்க'),
        stage([3], 1, 'Read and test the coefficients', 'கெழுக்களைக் கண்டு சரிபார்க்கவும்')
      ]
    },
    'c10-2-ex2-1-q9': {
      understand: bilingual(
        'The quotient when divided by 88 is unknown. We can still find the new remainder because every full group of 88 breaks into eight full groups of 11.',
        '88 ஆல் வகுக்கும்போது கிடைக்கும் ஈவு தெரியாது. இருப்பினும், 88 கொண்ட ஒவ்வொரு முழுக் குழுவையும் 11 கொண்ட எட்டு முழுக் குழுக்களாகப் பிரிக்க முடிவதால் புதிய மீதியைக் காணலாம்.'
      ),
      plan: bilingual(
        'Write the unknown integer as a multiple of 88 plus 61. Regroup the multiple of 88 in elevens, then divide the extra 61 by 11 to find what remains.',
        'தெரியாத முழுவை 88-இன் மடங்குடன் 61 கூட்டிய வடிவில் எழுதுக. 88-இன் மடங்கை 11 கொண்ட குழுக்களாகப் பிரித்து, கூடுதலாக உள்ள 61-ஐ 11 ஆல் வகுத்து மீதியைக் காண்க.'
      ),
      verify: bilingual(
        'Choosing different quotients yields 61 and 149 as two possible original numbers. Subtracting the respective multiples 55 and 143 of 11 gives 6 in both cases. Each additional 88 adds only full groups.',
        'வெவ்வேறு ஈவுகளை எடுத்தால் 61, 149 ஆகியவை சாத்தியமான அசல் எண்கள். அவற்றிலிருந்து 11-இன் மடங்குகளான 55, 143 ஆகியவற்றை முறையே கழித்தால் இரண்டிலும் 6 கிடைக்கிறது. மேலும் 88-ஐக் கூட்டினாலும் முழுக் குழுக்கள் மட்டுமே கூடும்.'
      ),
      stages: [
        stage([0], 1, 'Write the original division', 'அசல் வகுத்தலை எழுதுக'),
        stage([1, 2], 1, 'Regroup in elevens', '11 கொண்ட குழுக்களாகப் பிரிக்கவும்')
      ]
    },
    'c10-2-ex2-1-q10': {
      working: {
        0: {mathTa: display(String.raw`d \mid n \quad\text{மற்றும்}\quad d \mid (n+1)`, 'd என்பது n-ஐயும் n+1-ஐயும் வகுக்கும்')}
      },
      understand: bilingual(
        'Coprime numbers have HCF 1. They need not themselves be prime. The consecutive pair can start at any positive integer.',
        'சார்பகா எண்களின் மீப்பெரு பொது வகுத்தி 1. அவை தனித்தனியாகப் பகா எண்களாக இருக்க வேண்டியதில்லை. அடுத்தடுத்த எண்களின் சோடி எந்த மிகை முழுவிலிருந்தும் தொடங்கலாம்.'
      ),
      plan: bilingual(
        'Take a positive common divisor. It divides both integers, so it divides their difference. The difference is 1, which has only one positive divisor.',
        'ஒரு மிகைப் பொது வகுத்தியை எடுத்துக்கொள்ளவும். அது இரு முழுக்களையும் வகுப்பதால் அவற்றின் வித்தியாசத்தையும் வகுக்கும். வித்தியாசம் 1. அதற்கு ஒரே ஒரு மிகை வகுத்திதான் உண்டு.'
      ),
      verify: bilingual(
        'Euclid’s algorithm gives the same result. On dividing the larger by the smaller, the remainder is 1 whenever the smaller integer exceeds 1. If the smaller integer is 1, the HCF is already 1.',
        'யூக்ளிடின் வழிமுறையும் இதே முடிவைத் தருகிறது. சிறிய முழு 1-ஐவிடப் பெரியது எனில், பெரியதைச் சிறியதால் வகுத்தால் மீதி 1 கிடைக்கும். சிறிய முழு 1 எனில், மீப்பெரு பொது வகுத்தி ஏற்கெனவே 1 ஆகும்.'
      ),
      stages: [
        stage([0, 1], 1, 'Apply the common divisor to the difference', 'வித்தியாசத்திற்குப் பொது வகுத்தியைப் பயன்படுத்துக'),
        stage([2, 3], 1, 'Conclude the HCF is 1', 'மீ.பொ.வ. 1 என முடிவு செய்க')
      ]
    },
    'c10-2-ex2-2-q1': {
      understand: bilingual(
        'We need the positive exponents of 4 for which the units digit is 6. The entire power can be large, but its units digit is determined by the previous units digit.',
        '4-இன் அடுக்கு மதிப்பில் ஒன்றாம் இலக்கம் 6 ஆக அமையும் மிகை அடுக்குக்குறிகளைக் காண வேண்டும். முழு அடுக்கு மதிப்பு பெரிதாகலாம். ஆனால் அதன் ஒன்றாம் இலக்கத்தை முந்தைய ஒன்றாம் இலக்கத்தைக் கொண்டு காணலாம்.'
      ),
      plan: bilingual(
        'Follow the units digit after each multiplication by 4. Once a digit repeats, the same update must produce the same cycle. Use the first exponent in the cycle to identify even and odd exponents.',
        '4 ஆல் ஒவ்வொரு முறையும் பெருக்கிய பின் ஒன்றாம் இலக்கத்தைக் கவனிக்கவும். ஓர் இலக்கம் மீண்டும் வந்தால் அதே பெருக்கல் அதே சுழற்சியைத் தரும். சுழற்சியின் முதல் அடுக்குக்குறியைக் கொண்டு இரட்டை, ஒற்றை அடுக்குகளைப் பிரிக்கவும்.'
      ),
      verify: bilingual(
        'With exponent 2 the power is 16. Increasing any exponent by 2 multiplies the power by 16. A units digit of 6 remains 6 under this change, and a units digit of 4 remains 4.',
        'அடுக்குக்குறி 2 எனில் அடுக்கு மதிப்பு 16. அடுக்குக்குறியை 2 அதிகரித்தால் மதிப்பை 16 ஆல் பெருக்குகிறோம். ஒன்றாம் இலக்கம் 6 எனில் தொடர்ந்து 6 ஆகவும் 4 எனில் தொடர்ந்து 4 ஆகவும் இருக்கும்.'
      ),
      working: {
        0: {math: display(String.raw`4^1=4,\quad 4^2=16,\quad 4^3=64,\quad 4^4=256`, '4¹ = 4. 4² = 16. 4³ = 64. 4⁴ = 256.')},
        1: {math: display(String.raw`4\times 4=16,\qquad 6\times 4=24`, '4 × 4 = 16. 6 × 4 = 24.')},
        2: {math: display(String.raw`n=2k,\quad k\in\{1,2,3,\ldots\}`, 'n = 2k, k = 1, 2, 3, …')}
      },
      answerMath: {
        en: display(String.raw`n=2,4,6,8,\ldots`, 'n = 2, 4, 6, 8, …'),
        ta: display(String.raw`n=2,4,6,8,\ldots`, 'n = 2, 4, 6, 8, …')
      },
      stages: [
        stage([0, 1], 1, 'Find and justify the repeating digits', 'மீண்டும் வரும் இலக்கங்களைக் கண்டு நிறுவுக'),
        stage([2], 1, 'Select the positive even exponents', 'மிகை இரட்டை அடுக்குக்குறிகளைத் தேர்ந்தெடுக்கவும்')
      ]
    },
    'c10-2-ex2-2-q2': {
      understand: bilingual(
        'The natural numbers m and n here are positive. A product ending in 5 has units digit 5. Check what happens when both a factor of 2 and a factor of 5 are present.',
        'இங்கு m, n ஆகிய இயல் எண்கள் மிகையானவை. 5-இல் முடியும் பெருக்கற்பலனின் ஒன்றாம் இலக்கம் 5. 2 மற்றும் 5 இரண்டும் காரணிகளாக இருந்தால் என்ன நிகழ்கிறது எனச் சோதிக்கவும்.'
      ),
      plan: bilingual(
        'Take one factor of 2 from the first power and one factor of 5 from the second. Their product is 10. The remaining factors are integers because the remaining exponents are nonnegative.',
        'முதல் அடுக்கிலிருந்து 2 என்ற ஒரு காரணியையும் இரண்டாம் அடுக்கிலிருந்து 5 என்ற ஒரு காரணியையும் எடுத்துக்கொள்ளவும். அவற்றின் பெருக்கற்பலன் 10. எஞ்சிய அடுக்குக்குறிகள் குறையற்றவை என்பதால் மீதமுள்ள காரணிகள் முழு எண்கள்.'
      ),
      verify: bilingual(
        'Any integer ending in 5 is odd. The factor of 2 makes the original product even for every positive n, independently ruling out a final digit of 5.',
        '5-இல் முடியும் எந்த முழு எண்ணும் ஒற்றை. மிகை n-இன் எந்த மதிப்பிற்கும் 2 ஒரு காரணி என்பதால் அசல் பெருக்கற்பலன் இரட்டை. ஆகவே ஒன்றாம் இலக்கம் 5 ஆக இயலாது என்பதையும் தனியே அறியலாம்.'
      ),
      working: {
        0: {math: display(String.raw`2^n5^m=(2\times5)2^{n-1}5^{m-1}`, '2ⁿ × 5ᵐ = (2 × 5) × 2ⁿ⁻¹ × 5ᵐ⁻¹')},
        1: {
          math: display(String.raw`2^n5^m=10\times 2^{n-1}5^{m-1}`, '2ⁿ × 5ᵐ = 10 × 2ⁿ⁻¹ × 5ᵐ⁻¹'),
          mathTa: display(String.raw`2^n5^m=10\times 2^{n-1}5^{m-1}`, '2ⁿ × 5ᵐ = 10 × 2ⁿ⁻¹ × 5ᵐ⁻¹')
        },
        2: {
          math: display(String.raw`2^n5^m\equiv 0\pmod{10}`, '2ⁿ × 5ᵐ has remainder 0 modulo 10.'),
          mathTa: display(String.raw`2^n5^m\equiv 0\pmod{10}`, '2ⁿ × 5ᵐ-ஐ 10 ஆல் வகுத்தால் மீதி 0.')
        }
      },
      stages: [
        stage([0, 1, 2], 2, 'Pair one 2 and one 5 to get a factor of 10', 'ஒரு 2, ஒரு 5 ஆகியவற்றை இணைத்து 10 என்ற காரணியைப் பெறுக')
      ]
    },
    'c10-2-ex2-2-q3': {
      understand: bilingual(
        'The highest common factor is the largest positive number dividing both 252525 and 363636. Each number repeats the same two-digit block three times.',
        '252525, 363636 ஆகிய இரண்டையும் வகுக்கும் மிகப்பெரிய மிகை எண்ணே மீப்பெரு பொது வகுத்தி. ஒவ்வோர் எண்ணிலும் ஒரே ஈரிலக்கத் தொகுதி மூன்று முறை வருகிறது.'
      ),
      plan: bilingual(
        'Write the repeated-place multiplier as 10000 plus 100 plus 1. Once both numbers share this factor, compare their two-digit co-factors. Coprime co-factors mean the common multiplier is the full HCF.',
        'மீண்டும் வரும் இடமதிப்புகளின் பெருக்கியை 10000, 100, 1 ஆகியவற்றின் கூடுதலாக எழுதுக. இப்பொதுக் காரணியை எடுத்த பின் கிடைக்கும் ஈரிலக்கக் காரணிகளை ஒப்பிடுக. அவை சார்பகா எண்கள் எனில் பொதுக் காரணியே முழு மீப்பெரு பொது வகுத்தி.'
      ),
      verify: bilingual(
        'Dividing the original numbers by 10101 gives 25 and 36. The Euclidean remainder sequence for these two numbers is 11, 3, 2, 1 and 0. Thus they have no further common factor.',
        'அசல் எண்களை 10101 ஆல் வகுத்தால் 25, 36 கிடைக்கும். இவ்விரு எண்களுக்கு யூக்ளிட் வகுத்தல் மீதிகள் முறையே 11, 3, 2, 1, 0. எனவே அவற்றுக்கு மேலும் ஒரு பொதுக் காரணி இல்லை.'
      ),
      working: {
        0: {
          math: display(String.raw`\begin{aligned}252525&=10101\times25\\363636&=10101\times36\end{aligned}`, '252525 = 10101 × 25. 363636 = 10101 × 36.')
        },
        1: {
          math: display(String.raw`25=5^2,\quad36=2^2\times3^2,\quad\gcd(25,36)=1`, '25 = 5². 36 = 2² × 3². gcd(25, 36) = 1.'),
          mathTa: display(String.raw`25=5^2,\quad36=2^2\times3^2,\quad\gcd(25,36)=1`, '25 = 5². 36 = 2² × 3². மீ.பொ.வ.(25, 36) = 1.')
        },
        2: {
          math: display(String.raw`\gcd(252525,363636)=10101`, 'gcd(252525, 363636) = 10101.'),
          mathTa: display(String.raw`\gcd(252525,363636)=10101`, 'மீ.பொ.வ.(252525, 363636) = 10101.')
        }
      },
      stages: [
        stage([0], 1, 'Factor out the repeating multiplier', 'மீண்டும் வரும் பெருக்கியைப் பொதுவாக எடுக்கவும்'),
        stage([1, 2], 1, 'Check the co-factors and conclude', 'மீதமுள்ள காரணிகளைச் சோதித்து முடிவு செய்க')
      ]
    },
    'c10-2-ex2-2-q4': {
      understand: bilingual(
        'The same integer is written as a product of powers of the distinct primes 2 and 3. We need the count of copies of each prime, given by its exponent.',
        'ஒரே முழு எண் 2, 3 என்ற வெவ்வேறு பகா எண்களின் அடுக்குகளின் பெருக்கலாக எழுதப்பட்டுள்ளது. ஒவ்வொரு பகா எண்ணும் எத்தனை முறை காரணியாக வருகிறது என்பதை அதன் அடுக்குக்குறி தருகிறது.'
      ),
      plan: bilingual(
        'Extract 2 repeatedly until the remaining factor becomes odd. Then factor that remainder into powers of 3 and compare the unique prime exponents.',
        'எஞ்சிய காரணி ஒற்றைப்படையாகும்வரை 2-ஐ மீண்டும் மீண்டும் காரணியாகப் பிரிக்கவும். பின்னர் அந்தக் காரணியை 3-இன் அடுக்காக எழுதி, தனித்த பகாக் காரணிப்படுத்தலின் அடுக்குக்குறிகளை ஒப்பிடுக.'
      ),
      verify: bilingual(
        'Nine copies of 2 give 512, and three copies of 3 give 27. Multiplying these two values gives 13824. Cancelling all nine factors of 2 leaves 27, which is odd, so another 2 cannot be included.',
        'ஒன்பது 2-களின் பெருக்கல் 512. மூன்று 3-களின் பெருக்கல் 27. இவ்விரு மதிப்புகளையும் பெருக்கினால் 13824 கிடைக்கிறது. ஒன்பது 2 காரணிகளையும் நீக்கினால் ஒற்றைப்படை எண் 27 எஞ்சுவதால் மேலும் ஒரு 2 காரணியைச் சேர்க்க முடியாது.'
      ),
      working: {
        0: {math: display(String.raw`13824=512\times 27`, '13824 = 512 × 27.')},
        1: {math: display(String.raw`512=2^9,\qquad 27=3^3`, '512 = 2⁹. 27 = 3³.')},
        2: {math: display(String.raw`2^a3^b=2^9 3^3\implies a=9,\ b=3`, '2ᵃ × 3ᵇ = 2⁹ × 3³. a = 9, b = 3.')}
      },
      stages: [
        stage([0, 1], 1, 'Identify the powers of 2 and 3', '2, 3 ஆகியவற்றின் அடுக்குகளைக் காண்க'),
        stage([2], 1, 'Read the prime exponents', 'பகா அடுக்குக்குறிகளைப் படிக்கவும்')
      ]
    },
    'c10-2-ex2-2-q5': {
      historicalMarks: 5,
      understand: bilingual(
        'The bases are four distinct primes in increasing order. Each exponent tells how many copies of that prime are present. The four prime bases and the four exponents are both requested.',
        'அடிகள் ஏறு வரிசையில் உள்ள நான்கு வெவ்வேறு பகா எண்கள். ஒவ்வொரு அடுக்குக்குறியும் அந்தப் பகா எண் எத்தனை முறை காரணியாக வருகிறது என்பதைக் குறிக்கும். நான்கு பகா அடிகளையும் நான்கு அடுக்குக்குறிகளையும் காண வேண்டும்.'
      ),
      plan: bilingual(
        'Split 113400 into 1134 and 100 to isolate the trailing zeros. Factor each part, combine powers with the same base by adding exponents, then pair the sorted primes with the corresponding exponents.',
        'கடைசிப் பூச்சியங்களைத் தனியே கையாள 113400-ஐ 1134, 100 எனப் பிரிக்கவும். ஒவ்வொரு பகுதியையும் பகாக் காரணிப்படுத்துக. ஒரே அடி உள்ள அடுக்குகளின் அடுக்குக்குறிகளைக் கூட்டி, வரிசைப்படுத்திய பகா எண்களுக்குரிய அடுக்குக்குறிகளைப் பொருத்துக.'
      ),
      verify: bilingual(
        'The proposed powers are 8, 81, 25 and 7. Their product is 113400. All four distinct primes divide that number, so no base can have exponent zero, and a negative exponent could not be cancelled by another distinct prime.',
        'கிடைத்த அடுக்கு மதிப்புகள் 8, 81, 25, 7. அவற்றின் பெருக்கற்பலன் 113400. நான்கு வெவ்வேறு பகா எண்களும் அதனை வகுப்பதால் எந்த அடியின் அடுக்குக்குறியும் பூச்சியமாக முடியாது. எதிர்ம அடுக்குக்குறியால் உண்டாகும் பகுதியை வேறொரு பகா எண்ணால் நீக்கவும் முடியாது.'
      ),
      working: {
        0: {math: display(String.raw`113400=1134\times 100`, '113400 = 1134 × 100.')},
        1: {math: display(String.raw`1134=2\times 3^4\times 7,\quad 100=2^2\times 5^2`, '1134 = 2 × 3⁴ × 7. 100 = 2² × 5².')},
        2: {math: display(String.raw`113400=2^3\times 3^4\times 5^2\times 7^1`, '113400 = 2³ × 3⁴ × 5² × 7.')},
        3: {math: display(String.raw`\begin{aligned}(p_1,p_2,p_3,p_4)&=(2,3,5,7)\\(x_1,x_2,x_3,x_4)&=(3,4,2,1)\end{aligned}`, '(p₁, p₂, p₃, p₄) = (2, 3, 5, 7). (x₁, x₂, x₃, x₄) = (3, 4, 2, 1).')}
      },
      stages: [
        stage([0, 1], 2, 'Find the prime factors in each part', 'ஒவ்வொரு பகுதியிலும் பகாக் காரணிகளைக் காண்க'),
        stage([2], 1, 'Collect the prime powers', 'பகா அடுக்குகளை ஒன்றுசேர்க்கவும்'),
        stage([3], 2, 'Read off the ordered bases and exponents', 'வரிசையில் உள்ள அடிகளையும் அடுக்குக்குறிகளையும் படிக்கவும்')
      ]
    },
    'c10-2-ex2-2-q6': {
      understand: bilingual(
        'The greatest common factor divides both numbers. The least common multiple is the smallest positive number divisible by both of them. The question specifies the prime-factorization method.',
        'மீப்பெரு பொது வகுத்தி இரு எண்களையும் வகுக்கும். மீச்சிறு பொது மடங்கு இரு எண்களாலும் வகுபடும் மிகச்சிறிய மிகை எண். வினா பகாக் காரணிப்படுத்தல் முறையைப் பயன்படுத்துமாறு கூறுகிறது.'
      ),
      plan: bilingual(
        'Factor 408 and 170 into primes. For a common divisor, each exponent must fit into both factorizations, so take the smaller one. For a common multiple, its exponents must cover both factorizations, so take the larger one.',
        '408, 170 ஆகியவற்றைப் பகாக் காரணிப்படுத்தவும். பொது வகுத்தியின் ஒவ்வொரு அடுக்குக்குறியும் இரு காரணிப்படுத்தல்களுக்கும் பொருந்த வேண்டும். எனவே சிறியதைத் தேர்ந்தெடுக்கவும். பொது மடங்கின் அடுக்குக்குறிகள் இரண்டையும் உள்ளடக்க வேண்டும். எனவே பெரியதைத் தேர்ந்தெடுக்கவும்.'
      ),
      verify: bilingual(
        'The proposed divisor 34 leaves co-factors 12 and 5, which are coprime. The proposed multiple 2040 is exactly five times 408 and twelve times 170. Removing any required prime from 2040 would break one of those divisions.',
        'கிடைத்த பொது வகுத்தி 34. அதனால் வகுத்த பின் 12, 5 என்ற சார்பகா எண்கள் எஞ்சும். கிடைத்த மடங்கு 2040 என்பது 408-இன் ஐந்து மடங்கும் 170-இன் பன்னிரண்டு மடங்கும் ஆகும். அதன் தேவையான பகாக் காரணிகளில் ஒன்றை நீக்கினாலும் இரு வகுத்தல்களில் ஒன்று மீதியின்றி அமையாது.'
      ),
      working: {
        0: {math: display(String.raw`408=2^3\times3\times17,\quad 170=2\times5\times17`, '408 = 2³ × 3 × 17. 170 = 2 × 5 × 17.')},
        1: {
          math: display(String.raw`\gcd(408,170)=2\times17=34`, 'gcd(408, 170) = 2 × 17 = 34.'),
          mathTa: display(String.raw`\gcd(408,170)=2\times17=34`, 'மீ.பொ.வ.(408, 170) = 2 × 17 = 34.')
        },
        2: {
          math: display(String.raw`\operatorname{lcm}(408,170)=2^3\times3\times5\times17=2040`, 'lcm(408, 170) = 2³ × 3 × 5 × 17 = 2040.'),
          mathTa: display(String.raw`\operatorname{lcm}(408,170)=2^3\times3\times5\times17=2040`, 'மீ.சி.ம.(408, 170) = 2³ × 3 × 5 × 17 = 2040.')
        },
        3: {math: display(String.raw`34\times2040=408\times170=69360`, '34 × 2040 = 408 × 170 = 69360.')}
      },
      stages: [
        stage([0], 1, 'Find both prime factorizations', 'இரு எண்களையும் பகாக் காரணிப்படுத்துக'),
        stage([1], 1, 'Use the smaller exponents for HCF', 'மீ.பொ.வ. காணச் சிறிய அடுக்குக்குறிகளைப் பயன்படுத்துக'),
        stage([2, 3], 1, 'Use larger exponents for LCM and check', 'மீ.சி.ம. காணப் பெரிய அடுக்குக்குறிகளைப் பயன்படுத்திச் சரிபார்க்கவும்')
      ]
    },
    'c10-2-ex2-2-q7': {
      understand: bilingual(
        'The number must have six digits and be divisible by 24, 15 and 36. The greatest six-digit number gives a maximum limit, even if it is not itself divisible by all three.',
        'தேவையான எண் ஆறு இலக்கங்களைக் கொண்டிருக்க வேண்டும். அது 24, 15, 36 ஆகிய மூன்றாலும் வகுபட வேண்டும். மிகப்பெரிய ஆறிலக்க எண் மூன்றாலும் வகுபடாவிட்டாலும் அதுவே மேல் எல்லை.'
      ),
      plan: bilingual(
        'Every common multiple is a multiple of the least common multiple. Divide the largest six-digit number by that common step and keep the integer quotient. The remainder tells how far to move down to the required multiple.',
        'ஒவ்வொரு பொது மடங்கும் மீச்சிறு பொது மடங்கின் மடங்காகும். மிகப்பெரிய ஆறிலக்க எண்ணை அந்தப் பொது மடங்கால் வகுத்து முழு ஈவைக் காண்க. தேவையான மடங்கை அடைய எவ்வளவு கழிக்க வேண்டும் என்பதை மீதி தருகிறது.'
      ),
      verify: bilingual(
        'The result gives integer quotients 41655, 66648 and 27770 when divided by 24, 15 and 36. Adding the next common step, 360, makes the number seven digits, showing the obtained six-digit number is maximal.',
        'கிடைத்த எண்ணை 24, 15, 36 ஆல் வகுத்தால் முறையே 41655, 66648, 27770 என்ற முழு ஈவுகள் கிடைக்கின்றன. அடுத்த பொது மடங்கைப் பெற 360-ஐக் கூட்டினால் ஏழு இலக்கங்கள் கிடைக்கும். எனவே கிடைத்த ஆறிலக்க எண்ணே மிகப்பெரியது.'
      ),
      working: {
        0: {math: display(String.raw`24=2^3\times3,\quad 15=3\times5,\quad 36=2^2\times3^2`, '24 = 2³ × 3. 15 = 3 × 5. 36 = 2² × 3².')},
        1: {
          math: display(String.raw`\operatorname{lcm}(24,15,36)=2^3\times3^2\times5=360`, 'lcm(24, 15, 36) = 2³ × 3² × 5 = 360.'),
          mathTa: display(String.raw`\operatorname{lcm}(24,15,36)=2^3\times3^2\times5=360`, 'மீ.சி.ம.(24, 15, 36) = 2³ × 3² × 5 = 360.')
        },
        2: {math: display(String.raw`999999=360\times 2777+279`, '999999 = 360 × 2777 + 279.')},
        3: {math: display(String.raw`\begin{aligned}360\times 2777&=999720\\360\times 2778&=1000080\end{aligned}`, '360 × 2777 = 999720. 360 × 2778 = 1000080.')}
      },
      stages: [
        stage([0, 1], 2, 'Find the step between common multiples', 'பொது மடங்குகளுக்கு இடையிலான வித்தியாசத்தைக் காண்க'),
        stage([2, 3], 1, 'Find the last multiple below one million', 'பத்து இலட்சத்திற்குக் கீழுள்ள கடைசி மடங்கைக் காண்க')
      ]
    },
    'c10-2-ex2-2-q8': {
      understand: bilingual(
        'The same remainder 7 must result from all three divisions. Keep track of whether a quotient of zero is allowed, because the smallest answer depends on it.',
        'மூன்று வகுத்தல்களிலும் ஒரே மீதி 7 கிடைக்க வேண்டும். ஈவு பூச்சியமாக இருக்கலாமா என்பதைக் கவனிக்கவும். அதைப் பொறுத்தே மிகச்சிறிய விடை அமைகிறது.'
      ),
      plan: bilingual(
        'Subtract 7 from the candidate number to obtain a common multiple. The first positive common multiple gives the answer where the quotients are positive. The common multiple zero gives another candidate under the literal wording.',
        'தேவையான எண்ணிலிருந்து 7-ஐக் கழித்தால் பொது மடங்கு கிடைக்கும். ஈவுகள் மிகையாக இருக்க வேண்டும் எனில் முதல் மிகைப் பொது மடங்கைப் பயன்படுத்துக. வினாவை அப்படியே எடுத்துக்கொண்டால் பூச்சியம் என்ற பொது மடங்கும் மற்றொரு விடையைத் தருகிறது.'
      ),
      verify: bilingual(
        'Seven is below every divisor, so division by each gives quotient zero and remainder seven. With positive quotients, subtracting 7 from 3647 gives 3640, whose quotients are 104, 65 and 40. No smaller positive common multiple is possible.',
        '7 எல்லா வகுத்திகளையும்விடச் சிறியது. எனவே ஒவ்வொரு வகுத்தலிலும் ஈவு பூச்சியம், மீதி 7. மிகை ஈவுகளுக்கு 3647-இலிருந்து 7-ஐக் கழித்தால் 3640. அதன் ஈவுகள் 104, 65, 40. இதைவிடச் சிறிய மிகைப் பொது மடங்கு இருக்க முடியாது.'
      ),
      working: {
        0: {math: display(String.raw`N-7=35a=56b=91c`, 'N − 7 = 35a = 56b = 91c.')},
        1: {math: display(String.raw`35=5\times7,\quad 56=2^3\times7,\quad 91=7\times13`, '35 = 5 × 7. 56 = 2³ × 7. 91 = 7 × 13.')},
        2: {
          math: display(String.raw`\begin{aligned}\operatorname{lcm}(35,56,91)&=2^3\times5\times7\times13=3640\\3640+7&=3647\end{aligned}`, 'lcm(35, 56, 91) = 3640. 3640 + 7 = 3647.'),
          mathTa: display(String.raw`\begin{aligned}\operatorname{lcm}(35,56,91)&=2^3\times5\times7\times13=3640\\3640+7&=3647\end{aligned}`, 'மீ.சி.ம.(35, 56, 91) = 3640. 3640 + 7 = 3647.')
        },
        3: {math: display(String.raw`\begin{aligned}3647&=35\times104+7\\&=56\times65+7\\&=91\times40+7\end{aligned}`, '3647 = 35 × 104 + 7 = 56 × 65 + 7 = 91 × 40 + 7.')},
        4: {math: display(String.raw`7=35\times0+7=56\times0+7=91\times0+7`, '7 = 35 × 0 + 7 = 56 × 0 + 7 = 91 × 0 + 7.')}
      },
      stages: [
        stage([0, 1], 1, 'Use the common remainder to find a common multiple', 'பொதுவான மீதியைக் கொண்டு பொது மடங்கைக் காண்க'),
        stage([2, 3], 1, 'Solve for positive quotients', 'மிகை ஈவுகளுக்கான விடையைக் காண்க'),
        stage([4], 1, 'Check the zero-quotient interpretation', 'பூச்சிய ஈவு பொருளைச் சரிபார்க்கவும்')
      ]
    },
    'c10-2-ex2-2-q9': {
      historicalMarks: 1,
      understand: bilingual(
        'The requested number must be positive and divisible by every integer from 1 to 10. It needs enough copies of each prime to cover the most demanding number in that range.',
        'தேவையான எண் மிகையாகவும் 1 முதல் 10 வரை உள்ள ஒவ்வொரு முழு எண்ணாலும் வகுபடக்கூடியதாகவும் இருக்க வேண்டும். அவற்றுள் ஒவ்வொரு பகா எண்ணையும் அதிக முறை கொண்ட எண்ணுக்குத் தேவையான காரணிகள் அதில் இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'The strongest power of 2 needed is 8 and the strongest power of 3 needed is 9. Include one copy of 5 and one of 7, then multiply these prime powers to get the least common multiple.',
        'தேவையான 2-இன் மிகப்பெரிய அடுக்கு 8. தேவையான 3-இன் மிகப்பெரிய அடுக்கு 9. 5-ஐயும் 7-ஐயும் தலா ஒரு முறை சேர்த்துப் பெருக்கி மீச்சிறு பொது மடங்கைக் காண்க.'
      ),
      verify: bilingual(
        'The result is divisible by 8, 9, 5 and 7. These also cover the remaining integers from 1 to 10: 6 uses a 2 and a 3, and 10 uses a 2 and a 5. Each prime power is compulsory because 8, 9, 5 and 7 appear in the original list.',
        'கிடைத்த எண் 8, 9, 5, 7 ஆகியவற்றால் வகுபடும். 1 முதல் 10 வரையிலான மற்ற எண்களும் இதில் அடங்கும். 6-க்கு ஒரு 2, ஒரு 3 தேவை. 10-க்கு ஒரு 2, ஒரு 5 தேவை. அசல் பட்டியலில் 8, 9, 5, 7 உள்ளதால் ஒவ்வொரு பகா அடுக்கும் கட்டாயம்.'
      ),
      working: {
        0: {
          math: display(String.raw`\operatorname{lcm}(1,2,3,4,5,6,7,8,9,10)`, 'lcm(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).'),
          mathTa: display(String.raw`\operatorname{lcm}(1,2,3,4,5,6,7,8,9,10)`, 'மீ.சி.ம.(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).')
        },
        1: {
          math: display(String.raw`2^3=8,\quad 3^2=9,\quad 5,\quad 7`, '2³ = 8. 3² = 9. 5, 7.'),
          mathTa: display(String.raw`2^3=8,\quad 3^2=9,\quad 5,\quad 7`, '2³ = 8. 3² = 9. 5, 7.')
        },
        2: {math: display(String.raw`2^3\times3^2\times5\times7=2520`, '2³ × 3² × 5 × 7 = 2520.')},
        3: {math: display('2520', '2520'), mathTa: display('2520', '2520')}
      },
      stages: [
        stage([0, 1, 2, 3], 1, 'Find the least common multiple of 1 to 10', '1 முதல் 10 வரையிலான எண்களின் மீ.சி.ம. காண்க')
      ]
    },
    'c10-2-ex2-3-q1-i': {
      historicalMarks: 2,
      understand: bilingual(
        'The congruence asks for a positive integer x whose difference from 71 is divisible by 8. We want the least such integer.',
        '71-க்கும் மிகை முழு எண் x-க்கும் உள்ள வித்தியாசம் 8 ஆல் வகுபட வேண்டும். அவ்வாறு அமையும் மிகச்சிறிய எண்ணைக் காண்க.'
      ),
      plan: bilingual(
        'Divide 71 by 8. The remainder is the representative between zero and seven. A nonzero remainder is already the least positive member of its congruence class.',
        '71-ஐ 8 ஆல் வகுக்கவும். மீதி பூச்சியத்திற்கும் ஏழிற்கும் இடையில் உள்ள மட்டு மதிப்பு. மீதி பூச்சியமல்லாவிட்டால் அதுவே அதன் ஒருங்கிசைவு வகுப்பின் மிகச்சிறிய மிகை எண்.'
      ),
      verify: bilingual(
        'Subtracting 7 from 71 gives 64, which is eight groups of 8. The previous representative is −1, so none of the positive integers below 7 belongs to this class.',
        '71-இலிருந்து 7-ஐக் கழித்தால் 64. அது 8-இன் எட்டு மடங்கு. இதற்கு முந்தைய ஒருங்கிசைவு மதிப்பு −1. ஆகவே 7-க்குக் கீழ் உள்ள எந்த மிகை முழுவும் இந்த வகுப்பில் இல்லை.'
      ),
      stages: [
        stage([0], 1, 'Find the remainder modulo 8', 'மட்டு 8-இன் மீதியைக் காண்க'),
        stage([1], 1, 'Choose the least positive representative', 'மிகச்சிறிய மிகை ஒருங்கிசைவு மதிப்பைத் தேர்ந்தெடுக்கவும்')
      ]
    },
    'c10-2-ex2-3-q1-ii': {
      understand: bilingual(
        'Adding x to 78 must leave a remainder of 3 when divided by 5. The word positive excludes zero from the requested answer.',
        '78 உடன் x-ஐக் கூட்டிக் கிடைக்கும் எண்ணை 5 ஆல் வகுத்தால் மீதி 3 இருக்க வேண்டும். மிகை என்ற சொல் விடையில் பூச்சியத்தை விலக்குகிறது.'
      ),
      plan: bilingual(
        'Replace 78 by its remainder modulo 5. It already has the target remainder, so the added x must consist of whole groups of 5. Choose the first positive multiple.',
        '78-க்குப் பதிலாக 5 ஆல் வகுத்த அதன் மீதியை எடுத்துக்கொள்ளவும். அந்த மீதியே தேவையானது என்பதால் கூடுதலாகச் சேரும் x முழுமையான 5 குழுக்களைக் கொண்டிருக்க வேண்டும். முதல் மிகை மடங்கைத் தேர்ந்தெடுக்கவும்.'
      ),
      verify: bilingual(
        'Adding 5 gives 83, which leaves 3 upon division by 5. Adding any of 1 through 4 would change the remainder, so no smaller positive candidate works.',
        '5-ஐக் கூட்டினால் 83. அதை 5 ஆல் வகுத்தால் மீதி 3. 1 முதல் 4 வரை எதைக் கூட்டினாலும் மீதி மாறும். எனவே அதைவிடச் சிறிய மிகை விடை இல்லை.'
      ),
      stages: [
        stage([0, 1], 1, 'Reduce the left-hand side modulo 5', 'இடப்பக்கத்தை மட்டு 5-இல் சுருக்குக'),
        stage([2], 1, 'Exclude zero and take the first multiple', 'பூச்சியத்தை விலக்கி முதல் மிகை மடங்கை எடுக்கவும்')
      ]
    },
    'c10-2-ex2-3-q1-iii': {
      understand: bilingual(
        'The quantity x plus 3 has to land in the same class as 89 modulo 4. Moving the added 3 changes the class for x itself.',
        'x உடன் 3 கூட்டிய கோவை 89-உடன் மட்டு 4-இல் ஒருங்கிசைவாக இருக்க வேண்டும். சேர்க்கப்பட்ட 3-ஐ மறுபக்கம் கொண்டுசென்றால் x-க்கான மட்டு மதிப்பு மாறும்.'
      ),
      plan: bilingual(
        'Find the remainder of 89. Subtract 3 from that remainder and add a full group of 4 as needed to get the smallest positive representative.',
        '89-ஐ 4 ஆல் வகுத்த மீதியைக் காண்க. அந்த மீதியிலிருந்து 3-ஐக் கழிக்கவும். மிகச்சிறிய மிகை மதிப்பைப் பெறத் தேவையானால் 4 என்ற ஒரு முழுக் குழுவைக் கூட்டுக.'
      ),
      verify: bilingual(
        'For x equal to 2, x plus 3 is 5, and both 5 and 89 leave 1 modulo 4. Trying the only smaller positive integer, 1, gives a sum of 4 with remainder zero.',
        'x என்பது 2 எனில் x உடன் 3 கூட்டினால் 5. 5, 89 ஆகிய இரண்டையும் 4 ஆல் வகுத்தால் மீதி 1. அதைவிடச் சிறிய ஒரே மிகை முழு 1-ஐ எடுத்தால் கூடுதல் 4, மீதி பூச்சியம்.'
      ),
      stages: [
        stage([0, 1], 1, 'Isolate the residue of x', 'x-இன் மட்டு மதிப்பைத் தனியாகக் காண்க'),
        stage([2], 1, 'Select and test the least positive value', 'மிகச்சிறிய மிகை மதிப்பைத் தேர்ந்தெடுத்துச் சோதிக்கவும்')
      ]
    },
    'c10-2-ex2-3-q1-iv': {
      understand: bilingual(
        'The congruence compares 96 with the integer quotient x divided by 7. That quotient must be an integer, so acceptable x values are positive multiples of 7.',
        'ஒருங்கிசைவு 96-ஐ x-ஐ 7 ஆல் வகுக்கும் முழு ஈவுடன் ஒப்பிடுகிறது. ஈவு முழு எண்ணாக இருக்க வேண்டும் என்பதால் ஏற்கத்தக்க x மதிப்புகள் 7-இன் மிகை மடங்குகள்.'
      ),
      plan: bilingual(
        'Name the quotient k and solve for its least positive value modulo 5. Multiplication by positive 7 preserves order, so the smallest available k also gives the smallest x.',
        'ஈவுக்கு k எனப் பெயரிட்டு மட்டு 5-இல் அதன் மிகச்சிறிய மிகை மதிப்பைக் காண்க. மிகை எண் 7 ஆல் பெருக்கினாலும் வரிசை மாறாது. எனவே மிகச்சிறிய k மதிப்பே மிகச்சிறிய x மதிப்பைத் தரும்.'
      ),
      verify: bilingual(
        'At x equal to 7 the quotient is 1, and 96 minus 1 equals 95, a multiple of 5. Every positive integer below 7 fails the requirement that the quotient be integral.',
        'x என்பது 7 எனில் ஈவு 1. 96-இலிருந்து 1-ஐக் கழித்தால் 95 என்ற 5-இன் மடங்கு கிடைக்கிறது. 7-க்குக் கீழ் உள்ள எந்த மிகை முழுவையும் 7 ஆல் வகுத்தால் முழு ஈவு கிடைக்காது.'
      ),
      stages: [
        stage([0, 1], 1, 'Find the least qualifying integer quotient', 'பொருந்தும் மிகச்சிறிய முழு ஈவைக் காண்க'),
        stage([2], 1, 'Recover the least positive x', 'மிகச்சிறிய மிகை x-ஐக் காண்க')
      ]
    },
    'c10-2-ex2-3-q1-v': {
      understand: bilingual(
        'We need the smallest positive x whose product with 5 has remainder 4 modulo 6. This asks for only the first positive solution, while Exercise 2.3 Question 3 asks for the entire solution class.',
        '5 உடன் பெருக்கி 6 ஆல் வகுக்கும்போது மீதி 4 கிடைக்கும் மிகச்சிறிய மிகை x-ஐக் காண வேண்டும். இங்கு முதல் மிகைத் தீர்வு மட்டுமே தேவை. பயிற்சி 2.3-இன் மூன்றாம் வினாவில் தீர்வு வகுப்பு முழுவதும் கேட்கப்படுகிறது.'
      ),
      plan: bilingual(
        'Modulo 6, the coefficient 5 can be replaced by minus one. Negate the resulting congruence and use the smallest positive representative of the residue.',
        'மட்டு 6-இல் கெழு 5-க்குப் பதிலாக எதிர்ம ஒன்று எடுத்துக்கொள்ளலாம். கிடைத்த ஒருங்கிசைவின் இருபக்கக் குறிகளையும் மாற்றி மிகச்சிறிய மிகை மட்டு மதிப்பை எடுத்துக்கொள்ளவும்.'
      ),
      verify: bilingual(
        'Twice 5 gives 10, which has remainder 4 modulo 6. The value 1 would instead give remainder 5. Every further solution increases x by a multiple of 6.',
        '5-இன் இருமடங்கு 10. அதை 6 ஆல் வகுத்தால் மீதி 4. x என்பது 1 எனில் மீதி 5. மேலும் கிடைக்கும் ஒவ்வொரு தீர்வும் x-ஐ 6-இன் மடங்கால் அதிகரிக்கும்.'
      ),
      stages: [
        stage([0, 1], 1, 'Replace the coefficient and isolate x', 'கெழுவை மாற்றி x-ஐத் தனியாக்குக'),
        stage([2], 1, 'Test the smallest positive solution', 'மிகச்சிறிய மிகைத் தீர்வைச் சோதிக்கவும்')
      ]
    },
    'c10-2-ex2-3-q2': {
      understand: bilingual(
        'The value of x is unknown, but its remainder modulo 17 is known. We need the remainder of a different expression built from x.',
        'x-இன் மதிப்பு தெரியாது. ஆனால் 17 ஆல் வகுத்த அதன் மீதி தெரியும். x-ஐக் கொண்டு அமைந்த வேறொரு கோவையின் மீதியைக் காண வேண்டும்.'
      ),
      plan: bilingual(
        'Replace x by 13 within the expression. The difference between the two inputs is a multiple of 17, so multiplying by 7 still gives a multiple of 17 as the difference.',
        'கோவையில் x-க்குப் பதிலாக 13-ஐப் பிரதியிடுக. இரு உள்ளீடுகளின் வித்தியாசம் 17-இன் மடங்கு. அதனை 7 ஆல் பெருக்கினாலும் வித்தியாசம் 17-இன் மடங்காகவே இருக்கும்.'
      ),
      verify: bilingual(
        'Two valid inputs are 13 and 30. The expressions give 88 and 207. Their difference is 119, a multiple of 17, and both leave remainder 3.',
        '13, 30 இரண்டும் பொருந்தும் உள்ளீடுகள். கோவை மதிப்புகள் 88, 207. அவற்றின் வித்தியாசம் 119 என்ற 17-இன் மடங்கு. இரண்டையும் 17 ஆல் வகுத்தால் மீதி 3.'
      ),
      stages: [
        stage([0, 1], 1, 'Replace x by its known residue', 'x-க்குப் பதிலாக அதன் தெரிந்த மட்டு மதிப்பைப் பயன்படுத்துக'),
        stage([2], 1, 'Reduce the result modulo 17', 'விடையை மட்டு 17-இல் சுருக்குக')
      ]
    },
    'c10-2-ex2-3-q3': {
      understand: bilingual(
        'To solve a congruence means to determine every integer x that works. Positive, zero and negative candidates can all be considered until the congruence rules them in or out.',
        'ஒரு ஒருங்கிசைவுக்குத் தீர்வு காண்பது என்பது பொருந்தும் அனைத்து முழு எண்களையும் காண்பது. மிகை, பூச்சியம், எதிர்மம் என எல்லா முழுக்களையும் எடுத்துக்கொண்டு எவை பொருந்துகின்றன என்று காணலாம்.'
      ),
      plan: bilingual(
        'Replace 5 by minus one modulo 6, then negate both sides. Convert the resulting residue class to a formula using an arbitrary integer multiple of 6.',
        'மட்டு 6-இல் 5-க்குப் பதிலாக எதிர்ம ஒன்றைப் பயன்படுத்தி, இருபக்கக் குறிகளையும் மாற்றுக. கிடைத்த மட்டு வகுப்பை 6-இன் தன்னிச்சையான முழு மடங்கைக் கொண்டு ஒரு சூத்திரமாக எழுதுக.'
      ),
      verify: bilingual(
        'In the solution family, raising x by 6 raises the left side by 30, which is divisible by 6. Lowering x by 6 works for the same reason. For example, both 2 and −4 give remainder 4.',
        'தீர்வு குடும்பத்தில் x-ஐ 6 அதிகரித்தால் இடப்பக்கம் 30 அதிகரிக்கும். 30 என்பது 6-இன் மடங்கு. அதே காரணத்தால் x-ஐ 6 குறைத்தாலும் பொருந்தும். எடுத்துக்காட்டாக 2, −4 இரண்டுமே மீதி 4-ஐத் தருகின்றன.'
      ),
      stages: [
        stage([0, 1], 1, 'Find the residue class of x', 'x-இன் மட்டு வகுப்பைக் காண்க'),
        stage([2], 1, 'Write every integer solution', 'அனைத்து முழுத் தீர்வுகளையும் எழுதுக')
      ]
    },
    'c10-2-ex2-3-q4': {
      understand: bilingual(
        'The expression three times x minus 2 must be a multiple of 11. x may be any integer. We need a rule for all such x.',
        'x-இன் மும்மடங்கிலிருந்து 2-ஐக் கழித்த கோவை 11-இன் மடங்காக இருக்க வேண்டும். x எந்த முழுவாகவும் இருக்கலாம். பொருந்தும் எல்லா x மதிப்புகளுக்குமான விதி தேவை.'
      ),
      plan: bilingual(
        'Move 2 to the right. Multiplying by 4 makes the coefficient 12, which behaves like 1 modulo 11. The resulting residue class is the entire solution set.',
        '2-ஐ வலப்புறம் கொண்டு செல்லவும். 4 ஆல் பெருக்கினால் கெழு 12. மட்டு 11-இல் அது 1 போலச் செயல்படும். கிடைக்கும் மட்டு வகுப்பே முழுத் தீர்வுக் கணம்.'
      ),
      verify: bilingual(
        'For x equal to 8 the expression is 22. Each step of 11 in x changes the expression by 33. Conversely, if two values work, 11 must divide three times their difference, and therefore must divide the difference itself.',
        'x என்பது 8 எனில் கோவை மதிப்பு 22. x-இல் ஒவ்வொரு 11 மாற்றமும் கோவையில் 33 மாற்றத்தைத் தரும். மறுதலையாக, இரு மதிப்புகள் பொருந்தினால் அவற்றின் வித்தியாசத்தின் மும்மடங்கை 11 வகுக்க வேண்டும். எனவே அந்த வித்தியாசத்தையே 11 வகுக்கும்.'
      ),
      stages: [
        stage([0, 1], 1, 'Use the modular inverse of 3', '3-இன் மட்டு பெருக்கல் நேர்மாற்றைப் பயன்படுத்துக'),
        stage([2], 1, 'Test the representative value', 'மட்டு மதிப்பைச் சோதிக்கவும்')
      ]
    },
    'c10-2-ex2-3-q5': {
      understand: bilingual(
        'The starting clock time is 7 in the morning. After a whole number of 24-hour days, the date changes but the clock time returns to the same hour.',
        'தொடக்கக் கடிகார நேரம் காலை 7 மணி. 24 மணி நேரம் கொண்ட முழு நாள்கள் கடந்தால் தேதி மாறும். ஆனால் கடிகாரத்தில் அதே மணி நேரம் மீண்டும் வரும்.'
      ),
      plan: bilingual(
        'Split 100 hours into four whole days and the remaining hours. Move forward only by the remaining hours to find the requested clock time.',
        '100 மணி நேரத்தை நான்கு முழு நாள்களாகவும் மீதமுள்ள மணி நேரங்களாகவும் பிரிக்கவும். வேண்டிய கடிகார நேரத்தைக் காண மீதமுள்ள மணி நேரங்கள் மட்டும் முன்னோக்கிச் செல்லவும்.'
      ),
      verify: bilingual(
        'Counting back four hours from 11 in the morning takes us to 7 in the morning. Adding those four hours to four complete days gives 100 hours exactly.',
        'காலை 11 மணியிலிருந்து நான்கு மணி நேரம் பின்னோக்கிச் சென்றால் காலை 7 கிடைக்கும். அந்த நான்கு மணி நேரத்துடன் நான்கு முழு நாள்களைக் கூட்டினால் சரியாக 100 மணி நேரம்.'
      ),
      stages: [
        stage([0], 1, 'Remove the whole days', 'முழு நாள்களைப் பிரிக்கவும்'),
        stage([1], 1, 'Add the remaining hours', 'மீதமுள்ள மணி நேரங்களைக் கூட்டுக')
      ]
    },
    'c10-2-ex2-3-q6': {
      understand: bilingual(
        'The starting time is 11 at night and the question asks for an earlier time. Reading the time as 23:00 avoids confusing the two appearances of 11 on a 12-hour clock.',
        'தொடக்க நேரம் இரவு 11 மணி. அதற்கு முந்தைய நேரத்தைக் கேட்கிறது. 23:00 என 24 மணி முறையில் படித்தால் 12 மணி கடிகாரத்தில் வரும் இரு 11 நேரங்களையும் குழப்பாமல் கணக்கிடலாம்.'
      ),
      plan: bilingual(
        'Convert the starting time to 24-hour notation and subtract 15 hours. The result is above zero, so the earlier time is still on the same calendar day.',
        'தொடக்க நேரத்தை 24 மணி முறைக்கு மாற்றி 15 மணி நேரத்தைக் கழிக்கவும். விடை பூச்சியத்தைவிட அதிகம் என்பதால் முந்தைய நேரமும் அதே நாளில் உள்ளது.'
      ),
      verify: bilingual(
        'From 8 in the morning to noon is four hours. From noon to 11 at night is eleven more. Together they give the required 15 hours.',
        'காலை 8 மணியிலிருந்து நண்பகல் வரை நான்கு மணி நேரம். நண்பகலிலிருந்து இரவு 11 மணி வரை மேலும் பதினொரு மணி நேரம். மொத்தம் தேவையான 15 மணி நேரம்.'
      ),
      working: {
        0: {math: display(String.raw`11\,\text{p.m.}=23{:}00`, '11 p.m. = 23:00.')}
      },
      stages: [
        stage([0], 1, 'Read the time in the 24-hour clock', 'நேரத்தை 24 மணி முறையில் எழுதுக'),
        stage([1], 1, 'Subtract 15 hours', '15 மணி நேரத்தைக் கழிக்கவும்')
      ]
    },
    'c10-2-ex2-3-q7': {
      understand: bilingual(
        'Tuesday is the starting point. The first day after Tuesday is Wednesday, so count forward from Tuesday without counting Tuesday itself as day one.',
        'செவ்வாய்க்கிழமை தொடக்க நாள். செவ்வாய்க்கு அடுத்த முதல் நாள் புதன்கிழமை. எனவே செவ்வாயையே முதல் நாளாக எண்ணாமல் முன்னோக்கி எண்ணுக.'
      ),
      plan: bilingual(
        'A whole week returns to the same weekday. Divide 45 by 7 and use only the remaining three days to move forward from Tuesday.',
        'ஒரு முழு வாரம் கடந்தால் அதே கிழமை மீண்டும் வரும். 45-ஐ 7 ஆல் வகுத்து எஞ்சிய மூன்று நாள்கள் மட்டும் செவ்வாயிலிருந்து முன்னோக்கிச் செல்லவும்.'
      ),
      verify: bilingual(
        'After 42 days it is again Tuesday. The next three days are Wednesday, Thursday and Friday, in that order. The destination is Friday.',
        '42 நாள்களுக்குப் பின் மீண்டும் செவ்வாய்க்கிழமை. அதற்கடுத்த மூன்று நாள்கள் முறையே புதன், வியாழன், வெள்ளி. ஆகவே அவர் வெள்ளிக்கிழமை வருவார்.'
      ),
      working: {
        1: {math: display(String.raw`\text{Tuesday}\xrightarrow{3\,\text{days}}\text{Friday}`, 'Tuesday plus 3 days is Friday.')}
      },
      stages: [
        stage([0], 1, 'Remove the whole weeks', 'முழு வாரங்களைப் பிரிக்கவும்'),
        stage([1], 1, 'Count the remaining weekdays', 'எஞ்சிய கிழமைகளை எண்ணுக')
      ]
    },
    'c10-2-ex2-3-q8': {
      understand: bilingual(
        'We are proving a divisibility statement for every positive integer exponent. The two bases differ by 7, which is the divisor we need.',
        'ஒவ்வொரு மிகை முழு அடுக்குக்குறிக்கும் வகுபடும் பண்பை நிறுவ வேண்டும். இரு அடிகளின் வித்தியாசம் 7. அதுவே தேவையான வகுத்தி.'
      ),
      plan: bilingual(
        'The powers of 9 and 2 have the same remainder modulo 7 because their bases do. Substitute that common residue into the expression, then collect the two terms.',
        '9, 2 ஆகிய அடிகள் மட்டு 7-இல் ஒருங்கிசைவாக இருப்பதால் அவற்றின் அடுக்குகளும் ஒரே மீதியைத் தரும். அந்தப் பொது மட்டு மதிப்பைக் கோவையில் பிரதியிட்டு இரு உறுப்புகளையும் ஒன்று சேர்க்கவும்.'
      ),
      verify: bilingual(
        'As an alternative, split the expression into six times the difference of the powers and seven times the power of 2. The difference of the powers is divisible by the difference of their bases, 7. Both pieces are therefore multiples of 7.',
        'வேறு ஒரு சரிபார்ப்பாக, அடுக்குகளின் வித்தியாசத்தின் ஆறு மடங்கு மற்றும் 2-இன் அடுக்கின் ஏழு மடங்கு எனக் கோவையைப் பிரிக்கலாம். அடுக்குகளின் வித்தியாசம் அவற்றின் அடிகளின் வித்தியாசமான 7 ஆல் வகுபடும். ஆகவே இரு பகுதிகளும் 7-இன் மடங்குகள்.'
      ),
      stages: [
        stage([0], 1, 'Match the two powers modulo 7', 'இரு அடுக்குகளையும் மட்டு 7-இல் பொருத்துக'),
        stage([1, 2], 1, 'Show the whole expression has remainder zero', 'முழுக் கோவையின் மீதி பூச்சியம் என நிறுவுக')
      ]
    },
    'c10-2-ex2-3-q9': {
      understand: bilingual(
        'The exponent 81 is too large to make direct multiplication convenient. We only need the remainder after division by 17, so we can work with small residues.',
        'அடுக்குக்குறி 81 என்பதால் நேரடிப் பெருக்கல் வசதியாக இருக்காது. 17 ஆல் வகுத்த மீதி மட்டுமே தேவை. எனவே சிறிய மட்டு மதிப்புகளை வைத்துக் கணக்கிடலாம்.'
      ),
      plan: bilingual(
        'The fourth power of 2 is one below 17. Squaring its residue gives 1 for the eighth power. Break the exponent into groups of eight plus one remaining power.',
        '2-இன் நான்காம் அடுக்கு 17-ஐ விட ஒன்று குறைவு. அதன் மட்டு மதிப்பை வர்க்கப்படுத்தினால் எட்டாம் அடுக்கின் மட்டு மதிப்பு 1. அடுக்குக்குறியை எட்டு எட்டாகப் பிரித்து எஞ்சிய ஒரு அடுக்கையும் எடுத்துக்கொள்ளவும்.'
      ),
      verify: bilingual(
        'The direct value 256 for the eighth power is one more than fifteen groups of 17. Ten such residue-one factors do not change the final factor of 2.',
        'எட்டாம் அடுக்கின் நேரடி மதிப்பு 256. அது 17-இன் பதினைந்து மடங்கைவிட ஒன்று அதிகம். மீதி 1 கொண்ட அத்தகைய பத்து காரணிகளால் கடைசிக் காரணி 2 மாறாது.'
      ),
      stages: [
        stage([0, 1], 1, 'Find a power with remainder one', 'மீதி ஒன்று தரும் அடுக்கைக் காண்க'),
        stage([2], 1, 'Use the exponent 81 and find its remainder', 'அடுக்குக்குறி 81-ஐப் பிரித்து மீதியைக் காண்க')
      ]
    },
    'c10-2-ex2-3-q10': {
      understand: bilingual(
        'The departure is a Sunday night Chennai clock reading. The duration measures elapsed time. The stated difference between the two clocks is four and a half hours, or four hours and thirty minutes.',
        'புறப்படும் நேரம் சென்னை கடிகாரத்தில் ஞாயிறு இரவு. பயண நேரம் என்பது கடந்த நேரம். இரு கடிகாரங்களுக்கும் உள்ள கொடுக்கப்பட்ட வித்தியாசம் நான்கரை மணி நேரம். அதாவது நான்கு மணி முப்பது நிமிடங்கள்.'
      ),
      plan: bilingual(
        'Add the full duration while keeping the Chennai time scale. Carry over one day when passing midnight. Then subtract the stated difference to change that clock reading to London time.',
        'சென்னை நேர முறையிலேயே முழுப் பயண நேரத்தையும் கூட்டுக. நள்ளிரவைத் தாண்டும்போது ஒரு நாள் முன்னோக்கிச் செல்லவும். பின்னர் கொடுக்கப்பட்ட நேர வித்தியாசத்தைக் கழித்து லண்டன் நேரத்திற்கு மாற்றுக.'
      ),
      verify: bilingual(
        'Convert the departure first as a second method. Sunday 23:30 in Chennai corresponds to Sunday 19:00 in London. Eleven hours later it is Monday 06:00 in London, confirming the same arrival.',
        'வேறு முறையில் முதலில் புறப்படும் நேரத்தை மாற்றுக. சென்னையில் ஞாயிறு 23:30 என்பது லண்டனில் ஞாயிறு 19:00. அதிலிருந்து பதினொரு மணி நேரத்திற்குப் பிறகு லண்டனில் திங்கள் 06:00 கிடைக்கிறது. அதே வருகை நேரம் உறுதியாகிறது.'
      ),
      working: {
        0: {math: display(String.raw`\begin{aligned}\text{Sunday }23{:}30+11\,\text{h} &=\text{Monday }10{:}30\end{aligned}`, 'Sunday 23:30 + 11 hours = Monday 10:30 Chennai time.')},
        1: {math: display(String.raw`\text{Monday }10{:}30-4{:}30=\text{Monday }06{:}00`, 'Monday 10:30 − 4 hours 30 minutes = Monday 06:00 London time.')}
      },
      stages: [
        stage([0], 1, 'Find arrival in Chennai clock time', 'சென்னை கடிகாரத்தில் வருகை நேரத்தைக் காண்க'),
        stage([1], 1, 'Convert to the London clock', 'லண்டன் கடிகார நேரத்திற்கு மாற்றுக')
      ]
    },
    'c10-2-ex2-4-q1': {
      understand: bilingual(
        'The three lists have independent patterns. Look for a constant ratio in the first, a constant difference in the second, and an index-based fraction in the third.',
        'மூன்று பட்டியல்களும் தனித்தனி அமைப்புகளைக் கொண்டவை. முதலாவதில் மாறாத விகிதம், இரண்டாவதில் மாறாத வித்தியாசம், மூன்றாவதில் இட எண்ணைச் சார்ந்த பின்னம் ஆகியவற்றைக் கவனிக்கவும்.'
      ),
      plan: bilingual(
        'For the first list, multiply each last term by 3. For the second, subtract 4. For the fraction list, increase the numerator by one each time and use the square of the next integer as its denominator.',
        'முதல் பட்டியலில் ஒவ்வொரு கடைசி உறுப்பையும் 3 ஆல் பெருக்கவும். இரண்டாவதில் 4-ஐக் கழிக்கவும். பின்னப் பட்டியலில் தொகுதியை ஒவ்வொரு முறையும் ஒன்று அதிகரித்து, அத்தொகுதிக்கு அடுத்த முழு எண்ணின் வர்க்கத்தைப் பகுதியாக எழுதுக.'
      ),
      verify: bilingual(
        'Divide the new first-list terms back by 3 or add 4 to the new second-list terms to recover their predecessors. In the fractions, 25, 36 and 49 are the next squares after 16 and the numerators continue with 4, 5 and 6. These are continuations of the observed patterns.',
        'முதல் பட்டியலின் புதிய உறுப்புகளை 3 ஆல் வகுத்தும் இரண்டாம் பட்டியலின் புதிய உறுப்புகளுடன் 4-ஐக் கூட்டியும் அவற்றுக்கு முந்தைய உறுப்புகளைப் பெறலாம். பின்னங்களில் 16-க்கு அடுத்த வர்க்கங்கள் 25, 36, 49. தொகுதிகள் 4, 5, 6 எனத் தொடர்கின்றன. இவை கொடுக்கப்பட்ட அமைப்புகளின் தொடர்ச்சிகள்.'
      ),
      working: {
        0: {
          math: display(String.raw`\begin{aligned}72\times3&=216\\216\times3&=648\\648\times3&=1944\end{aligned}`, '72 × 3 = 216. 216 × 3 = 648. 648 × 3 = 1944.')
        },
        1: {
          math: display(String.raw`\begin{aligned}-3-4&=-7\\-7-4&=-11\\-11-4&=-15\end{aligned}`, '−3 − 4 = −7. −7 − 4 = −11. −11 − 4 = −15.')
        }
      },
      answerMath: {
        en: display(String.raw`\begin{aligned}\text{(i)}\;&216,648,1944\\\text{(ii)}\;&-7,-11,-15\\\text{(iii)}\;&\dfrac4{25},\dfrac5{36},\dfrac6{49}\end{aligned}`, '(i) 216, 648, 1944. (ii) −7, −11, −15. (iii) 4/25, 5/36, 6/49.'),
        ta: display(String.raw`\begin{aligned}\text{(i)}\;&216,648,1944\\\text{(ii)}\;&-7,-11,-15\\\text{(iii)}\;&\dfrac4{25},\dfrac5{36},\dfrac6{49}\end{aligned}`, '(i) 216, 648, 1944. (ii) −7, −11, −15. (iii) 4/25, 5/36, 6/49.')
      },
      stages: [
        stage([0], 1, '(i) Continue the multiplication pattern', '(i) பெருக்கல் அமைப்பைத் தொடர்க'),
        stage([1], 1, '(ii) Continue the subtraction pattern', '(ii) கழித்தல் அமைப்பைத் தொடர்க'),
        stage([2], 1, '(iii) Continue the fractions', '(iii) பின்ன அமைப்பைத் தொடர்க')
      ]
    },
    'c10-2-ex2-4-q2-i': {
      understand: bilingual(
        'The subscript tells the position in the list. The first four terms use indices 1 through 4, and the rule subtracts 2 from the cube of each index.',
        'கீழொட்டு பட்டியலில் உள்ள இடத்தைக் குறிக்கும். முதல் நான்கு உறுப்புகளுக்கு 1 முதல் 4 வரையிலான இட எண்களைப் பயன்படுத்த வேண்டும். ஒவ்வோர் இட எண்ணின் கனத்திலிருந்தும் 2-ஐக் கழிக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Substitute each index individually. Cube it first, then subtract 2. The subtraction applies after the exponent.',
        'ஒவ்வோர் இட எண்ணையும் தனித்தனியாகப் பிரதியிடுக. முதலில் கனத்தைக் கண்டு பின் 2-ஐக் கழிக்கவும். கழித்தல் அடுக்குக் கணக்கிற்குப் பிறகு செய்யப்படுகிறது.'
      ),
      verify: bilingual(
        'Add 2 back to the four proposed terms. The values become 1, 8, 27 and 64, the cubes of the four required indices.',
        'கிடைத்த நான்கு உறுப்புகளுடனும் 2-ஐ மீண்டும் கூட்டுக. 1, 8, 27, 64 கிடைக்கும். அவையே வேண்டிய நான்கு இட எண்களின் கனங்கள்.'
      ),
      stages: [
        stage([0, 1], 1, 'Substitute the first three indices', 'முதல் மூன்று இட எண்களைப் பிரதியிடுக'),
        stage([2], 1, 'Find the fourth term', 'நான்காவது உறுப்பைக் காண்க')
      ]
    },
    'c10-2-ex2-4-q2-ii': {
      understand: bilingual(
        'The power of negative one determines the sign. The product of the index and the next index determines the magnitude. Find both for each of the first four positions.',
        'எதிர்ம ஒன்றின் அடுக்கு குறியைத் தீர்மானிக்கிறது. இட எண்ணையும் அதற்கு அடுத்த எண்ணையும் பெருக்கினால் உறுப்பின் அளவு கிடைக்கும். முதல் நான்கு இடங்களுக்கும் இரண்டையும் காண்க.'
      ),
      plan: bilingual(
        'An odd index makes the exponent even, so its term is positive. An even index makes the exponent odd, so its term is negative. Then multiply each index by its successor.',
        'ஒற்றை இட எண்ணுக்கு அடுக்குக்குறி இரட்டை. எனவே அதன் உறுப்பு மிகை. இரட்டை இட எண்ணுக்கு அடுக்குக்குறி ஒற்றை. எனவே அதன் உறுப்பு எதிர்மம். பின் ஒவ்வோர் இட எண்ணையும் அடுத்த எண்ணால் பெருக்குக.'
      ),
      verify: bilingual(
        'The magnitudes are twice 1, twice 3, twice 6 and twice 10, because a number times its successor is twice the corresponding triangular number. Applying alternating signs gives the same four terms.',
        'உறுப்புகளின் அளவுகள் முறையே 1, 3, 6, 10 ஆகியவற்றின் இருமடங்குகள். ஓர் எண்ணையும் அதன் அடுத்த எண்ணையும் பெருக்கினால் உரிய முக்கோண எண்ணின் இருமடங்கு கிடைக்கும். மாறும் குறிகளைப் பயன்படுத்தினால் அதே நான்கு உறுப்புகள் கிடைக்கின்றன.'
      ),
      stages: [
        stage([0], 1, 'Determine the alternating signs', 'மாறும் குறிகளைக் காண்க'),
        stage([1, 2], 1, 'Compute the four signed products', 'குறியுடன் நான்கு பெருக்கல்களைக் கணக்கிடுக')
      ]
    },
    'c10-2-ex2-4-q2-iii': {
      understand: bilingual(
        'Each term comes from squaring its position, doubling that square and removing 6. Use the positions 1, 2, 3 and 4.',
        'ஒவ்வொரு உறுப்பிற்கும் அதன் இட எண்ணை வர்க்கப்படுத்தி, அந்த வர்க்கத்தை இருமடங்காக்கி, 6-ஐக் கழிக்க வேண்டும். 1, 2, 3, 4 ஆகிய இடங்களைப் பயன்படுத்துக.'
      ),
      plan: bilingual(
        'List the four squares first. Then double each square and subtract 6. In particular, the first doubled square is only 2, so its term should be negative.',
        'முதலில் நான்கு வர்க்கங்களையும் எழுதுக. ஒவ்வொரு வர்க்கத்தையும் இருமடங்காக்கி 6-ஐக் கழிக்கவும். முதல் வர்க்கத்தின் இருமடங்கு 2 மட்டுமே. எனவே முதல் உறுப்பு எதிர்மமாக இருக்க வேண்டும்.'
      ),
      verify: bilingual(
        'Adding 6 to each proposed term and halving gives 1, 4, 9 and 16. This reverses the given rule and verifies all four positions.',
        'கிடைத்த ஒவ்வொரு உறுப்புடனும் 6-ஐக் கூட்டி இரண்டால் வகுத்தால் 1, 4, 9, 16 கிடைக்கும். இது கொடுக்கப்பட்ட விதியைப் பின்னோக்கிச் செய்து நான்கு இடங்களையும் சரிபார்க்கிறது.'
      ),
      stages: [
        stage([0, 1], 1, 'Evaluate the first three positions', 'முதல் மூன்று இடங்களின் மதிப்புகளைக் காண்க'),
        stage([2], 1, 'Evaluate the fourth position', 'நான்காவது இடத்தின் மதிப்பைக் காண்க')
      ]
    },
    'c10-2-ex2-4-q3-i': {
      understand: bilingual(
        'The positions start at 1 and the first four terms are 2, 5, 10 and 17. A useful candidate rule must match each of those values.',
        'இட வரிசை 1-இல் தொடங்குகிறது. முதல் நான்கு உறுப்புகள் 2, 5, 10, 17. அமைக்கும் விதி இந்த நான்கு மதிப்புகளுடனும் பொருந்த வேண்டும்.'
      ),
      plan: bilingual(
        'Compare the terms with the squares of successive positions. All four are exactly one more than the corresponding square, which suggests a square-plus-one general term.',
        'உறுப்புகளை அடுத்தடுத்த இட எண்களின் வர்க்கங்களுடன் ஒப்பிடுக. நான்கும் உரிய வர்க்கத்தைவிடச் சரியாக ஒன்று அதிகம். எனவே பொதுவுறுப்பை வர்க்கத்துடன் ஒன்று கூட்டிய வடிவில் எழுதலாம்.'
      ),
      verify: bilingual(
        'The consecutive differences are 3, 5 and 7. Consecutive squares differ by these same odd numbers, and adding the same 1 to each square preserves the differences.',
        'அடுத்தடுத்த வித்தியாசங்கள் 3, 5, 7. அடுத்தடுத்த வர்க்கங்களின் வித்தியாசங்களும் இதே ஒற்றை எண்கள். ஒவ்வொரு வர்க்கத்துடனும் ஒரே 1-ஐக் கூட்டினால் வித்தியாசங்கள் மாறாது.'
      ),
      stages: [
        stage([0], 1, 'Recognize the shifted squares', 'ஒன்று அதிகமான வர்க்கங்களை அறிக'),
        stage([1, 2], 1, 'Write and test the general term', 'பொதுவுறுப்பை எழுதிச் சோதிக்கவும்')
      ]
    },
    'c10-2-ex2-4-q3-ii': {
      understand: bilingual(
        'The first term is zero, but writing it as zero over one makes its place in the fraction pattern visible.',
        'முதல் உறுப்பு பூச்சியம். ஆனால் அதன் தொகுதி பூச்சியம், பகுதி ஒன்று எனப் பின்னமாக எழுதினால் அதன் பின்ன அமைப்பு தெளிவாகும்.'
      ),
      plan: bilingual(
        'Compare each numerator and denominator with the position. The denominator equals the position and the numerator is one less. This gives a rule for positive positions.',
        'ஒவ்வொரு தொகுதியையும் பகுதியையும் இட எண்ணுடன் ஒப்பிடுக. பகுதி இட எண்ணுக்குச் சமம். தொகுதி அதை விட ஒன்று குறைவு. இது மிகை இடங்களுக்கான விதியைத் தருகிறது.'
      ),
      verify: bilingual(
        'The fractions are each one unit fraction below 1: one whole unit, one-half and one-third respectively. Subtracting the reciprocal of a position from 1 gives the same result as the discovered rule.',
        'ஒவ்வொரு பின்னமும் 1-இலிருந்து முறையே ஒரு முழு அலகு, அரை, மூன்றில் ஒரு பங்கு குறைவாக உள்ளது. இட எண்ணின் தலைகீழியை 1-இலிருந்து கழித்தாலும் கண்ட விதியின் அதே மதிப்பு கிடைக்கிறது.'
      ),
      stages: [
        stage([0, 1], 1, 'Link the fraction to its position', 'பின்னத்தை அதன் இட எண்ணுடன் தொடர்புபடுத்துக'),
        stage([2], 1, 'Check the first three positions', 'முதல் மூன்று இடங்களைச் சரிபார்க்கவும்')
      ]
    },
    'c10-2-ex2-4-q3-iii': {
      understand: bilingual(
        'The sequence starts at 3. Each move to the next term adds the same amount, so this pattern is an arithmetic progression.',
        'தொடர்வரிசை 3-இல் தொடங்குகிறது. அடுத்த உறுப்புக்குச் செல்லும் ஒவ்வொரு முறையும் ஒரே அளவு கூட்டப்படுகிறது. ஆகவே இது ஒரு கூட்டுத் தொடர்வரிசை.'
      ),
      plan: bilingual(
        'Find the common difference by subtracting neighboring terms. Starting at position 1, it takes one fewer than the target position in moves to reach that target. Add the common difference that many times.',
        'அடுத்தடுத்த உறுப்புகளைக் கழித்துப் பொது வித்தியாசத்தைக் காண்க. முதல் இடத்திலிருந்து வேண்டிய இடம் வரை செல்ல அந்த இட எண்ணைவிட ஒன்று குறைவான நகர்வுகள் தேவை. அந்த எண்ணிக்கையில் பொது வித்தியாசத்தைக் கூட்டுக.'
      ),
      verify: bilingual(
        'A general term increasing by 5 at every step generates the same list once its first value is 3. Substituting the first and second positions gives 3 and 8 as required.',
        'பொதுவுறுப்பு ஒவ்வொரு படியிலும் 5 அதிகரித்தால் அதன் முதல் மதிப்பு 3 என அமையும்போது அதே பட்டியல் கிடைக்கும். முதல், இரண்டாம் இட எண்களைப் பிரதியிட்டால் முறையே 3, 8 கிடைக்கும்.'
      ),
      stages: [
        stage([0], 1, 'Find the common difference', 'பொது வித்தியாசத்தைக் காண்க'),
        stage([1, 2], 1, 'Use the number of moves from the first term', 'முதல் உறுப்பிலிருந்து உள்ள நகர்வுகளின் எண்ணிக்கையைப் பயன்படுத்துக')
      ]
    },
    'c10-2-ex2-4-q4-i': {
      historicalMarks: 2,
      understand: bilingual(
        'The subscript identifies the index to substitute. The requested indices are 6 and 13, and each occurs in both numerator and denominator of the rule.',
        'கீழொட்டு பிரதியிட வேண்டிய இட எண்ணைக் குறிக்கிறது. தேவையான இட எண்கள் 6, 13. ஒவ்வொன்றையும் விதியின் தொகுதியிலும் பகுதியிலும் பிரதியிட வேண்டும்.'
      ),
      plan: bilingual(
        'For each index, multiply it by 5 in the numerator and add 2 in the denominator. Reduce the two resulting fractions by their common factors.',
        'ஒவ்வோர் இட எண்ணையும் தொகுதியில் 5 ஆல் பெருக்கி, பகுதியில் அதனுடன் 2-ஐக் கூட்டுக. கிடைத்த இரு பின்னங்களையும் அவற்றின் பொதுக் காரணிகளால் சுருக்குக.'
      ),
      verify: bilingual(
        'Cross-multiplying confirms that fifteen quarters equals thirty over eight and thirteen-thirds equals sixty-five fifteenths. Both denominators are nonzero.',
        'குறுக்குப் பெருக்கினால் பதினைந்தை நான்கால் வகுத்த மதிப்பு முப்பதை எட்டால் வகுத்த மதிப்பிற்குச் சமம் என உறுதியாகிறது. பதின்மூன்றை மூன்றால் வகுத்த மதிப்பு அறுபத்தைந்தைப் பதினைந்தால் வகுத்ததற்குச் சமம். இரு பகுதிகளும் பூச்சியமற்றவை.'
      ),
      answerMath: {
        en: display(String.raw`a_6=\dfrac{15}{4},\quad a_{13}=\dfrac{13}{3}`, 'a₆ = 15/4. a₁₃ = 13/3.'),
        ta: display(String.raw`a_6=\dfrac{15}{4},\quad a_{13}=\dfrac{13}{3}`, 'a₆ = 15/4. a₁₃ = 13/3.')
      },
      stages: [
        stage([0], 1, 'Find the sixth term', 'ஆறாவது உறுப்பைக் காண்க'),
        stage([1], 1, 'Find the thirteenth term', 'பதின்மூன்றாவது உறுப்பைக் காண்க')
      ]
    },
    'c10-2-ex2-4-q4-ii': {
      understand: bilingual(
        'The outside negative sign acts on the entire difference in parentheses. The indices requested are 4 and 11.',
        'வெளியில் உள்ள எதிர்க்குறி அடைப்புக்குறிக்குள் இருக்கும் முழு வித்தியாசத்தையும் மாற்றுகிறது. தேவையான இட எண்கள் 4, 11.'
      ),
      plan: bilingual(
        'Work inside the parentheses first. Square the index, subtract 4 and then negate the result. Do this separately for each requested index.',
        'முதலில் அடைப்புக்குறிக்குள் கணக்கிடுக. இட எண்ணை வர்க்கப்படுத்தி 4-ஐக் கழித்த பின் கிடைத்த மதிப்பின் குறியை மாற்றுக. வேண்டிய ஒவ்வோர் இடத்திற்கும் இதைத் தனியே செய்க.'
      ),
      verify: bilingual(
        'Distributing the outside negative sign rewrites the term rule as 4 minus the square of the index. For the two indices, the squares are 16 and 121, which give −12 and −117.',
        'வெளிப்புற எதிர்க்குறியை அடைப்புக்குறிக்குள் பகிர்ந்தால் இட எண்ணின் வர்க்கத்தை 4-இலிருந்து கழிக்கும் விதி கிடைக்கும். இரு இட எண்களின் வர்க்கங்கள் 16, 121. அதனால் −12, −117 கிடைக்கும்.'
      ),
      stages: [
        stage([0], 1, 'Apply the outside sign for position 4', 'நான்காம் இடத்திற்கு வெளிப்புறக் குறியைப் பயன்படுத்துக'),
        stage([1], 1, 'Apply the outside sign for position 11', 'பதினோராம் இடத்திற்கு வெளிப்புறக் குறியைப் பயன்படுத்துக')
      ]
    },
    'c10-2-ex2-4-q5': {
      understand: bilingual(
        'The rule has two branches, and the correct branch depends on whether the position number is even or odd. Position 8 is even and position 15 is odd.',
        'விதிக்கு இரண்டு கிளைகள் உள்ளன. இட எண் இரட்டையா ஒற்றையா என்பதைப் பொறுத்தே சரியான கிளை அமையும். 8 இரட்டை இட எண். 15 ஒற்றை இட எண்.'
      ),
      plan: bilingual(
        'For the even position, square the index and subtract one, then divide by the index plus three. For the odd position, square the index and divide by twice the index plus one.',
        'இரட்டை இடத்தில் இட எண்ணை வர்க்கப்படுத்தி ஒன்றைக் கழிக்கவும். பின் இட எண்ணுடன் மூன்று கூட்டிய மதிப்பால் வகுக்கவும். ஒற்றை இடத்தில் இட எண்ணை வர்க்கப்படுத்தி அதன் இருமடங்குடன் ஒன்று கூட்டிய மதிப்பால் வகுக்கவும்.'
      ),
      verify: bilingual(
        'Multiply the first result by its denominator 11 to recover 63, which is 64 minus 1. Multiply the second result by its denominator 31 to recover 225, the square of 15.',
        'முதல் விடையை அதன் பகுதி 11 ஆல் பெருக்கினால் 63 கிடைக்கும். அது 64-இலிருந்து 1-ஐக் கழித்த மதிப்பு. இரண்டாம் விடையை அதன் பகுதி 31 ஆல் பெருக்கினால் 225 கிடைக்கும். அது 15-இன் வர்க்கம்.'
      ),
      working: {
        2: {
          math: display(String.raw`8=2\times4,\quad 15=2\times7+1`, '8 = 2 × 4. 15 = 2 × 7 + 1.'),
          mathTa: display(String.raw`8=2\times4,\quad 15=2\times7+1`, '8 = 2 × 4. 15 = 2 × 7 + 1.')
        }
      },
      answerMath: {
        en: display(String.raw`a_8=\dfrac{63}{11},\quad a_{15}=\dfrac{225}{31}`, 'a₈ = 63/11. a₁₅ = 225/31.'),
        ta: display(String.raw`a_8=\dfrac{63}{11},\quad a_{15}=\dfrac{225}{31}`, 'a₈ = 63/11. a₁₅ = 225/31.')
      },
      stages: [
        stage([0], 1, 'Use the even-position rule', 'இரட்டை இடத்திற்கான விதியைப் பயன்படுத்துக'),
        stage([1, 2], 1, 'Use the odd-position rule and check the branches', 'ஒற்றை இட விதியைப் பயன்படுத்திக் கிளைகளைச் சரிபார்க்கவும்')
      ]
    },
    'c10-2-ex2-4-q6': {
      understand: bilingual(
        'The first two terms are supplied. For every later position, the formula uses the previous term and the term before that, so six terms require four new calculations.',
        'முதல் இரு உறுப்புகள் கொடுக்கப்பட்டுள்ளன. அதற்குப் பிந்தைய ஒவ்வோர் இடத்திற்கும் முந்தைய உறுப்பும் அதற்கு முந்தைய உறுப்பும் விதியில் தேவை. எனவே ஆறு உறுப்புகளைப் பெற நான்கு புதிய கணக்குகள் செய்ய வேண்டும்.'
      ),
      plan: bilingual(
        'Starting at the third position, double the immediately previous term and add the older term. As soon as the new term is known it becomes the previous term for the next calculation.',
        'மூன்றாம் இடத்திலிருந்து தொடங்கி உடனடியாக முந்தைய உறுப்பை இருமடங்காக்கி, அதற்கு முந்தைய உறுப்பைக் கூட்டுக. புதிய உறுப்பு கிடைத்தவுடன் அது அடுத்த கணக்கின் உடனடி முந்தைய உறுப்பாக மாறும்.'
      ),
      verify: bilingual(
        'Reverse the last step: subtract twice 17 from 41 to get 7. Reverse the preceding step by subtracting twice 7 from 17 to get 3. Both recovered terms are the earlier terms the rule requires.',
        'கடைசிப் படியைப் பின்னோக்கிச் செய்யவும். 41-இலிருந்து 17-இன் இருமடங்கைக் கழித்தால் 7. அதற்கு முந்தைய படியில் 17-இலிருந்து 7-இன் இருமடங்கைக் கழித்தால் 3. இரு மதிப்புகளும் விதிக்குத் தேவையான முந்தைய உறுப்புகளே.'
      ),
      stages: [
        stage([0, 1], 1, 'Start from the two supplied terms', 'கொடுக்கப்பட்ட இரு உறுப்புகளிலிருந்து தொடங்குக'),
        stage([2], 1, 'Use each new term through the sixth', 'ஆறாவது உறுப்பு வரை புதிய உறுப்புகளைப் பயன்படுத்துக')
      ]
    },
    'c10-2-ex2-5-q1-i': progression(
      ['The letter a is fixed throughout. Each subtraction compares a term with the one immediately before it.', 'a எல்லா உறுப்புகளிலும் மாறாதது. ஒவ்வொரு கழித்தலும் ஓர் உறுப்பை அதற்கு முந்தைய உறுப்புடன் ஒப்பிடுகிறது.'],
      ['Subtract adjacent expressions. The matching a terms cancel, leaving the change in the constant parts. Use the pattern of odd numbers to verify the change for any position.', 'அடுத்தடுத்த கோவைகளைக் கழிக்கவும். ஒரே a உறுப்புகள் நீங்கும்போது மாறிலிப் பகுதியின் மாற்றம் மட்டும் கிடைக்கும். ஒற்றை எண்களின் அமைப்பைக் கொண்டு எந்த இடத்திற்கும் வித்தியாசத்தைச் சரிபார்க்கவும்.'],
      ['Starting from a minus 3 and repeatedly subtracting 2 regenerates the given form. The general difference stays −2 regardless of the value of a.', 'a-இலிருந்து 3 கழித்த உறுப்பில் தொடங்கி ஒவ்வொரு முறையும் 2-ஐக் கழித்தால் அதே வடிவம் மீண்டும் கிடைக்கும். a-இன் மதிப்பு எதுவாயினும் பொது வித்தியாசம் −2.'],
      [stage([0, 1], 1, 'Compare the adjacent terms', 'அடுத்தடுத்த உறுப்புகளை ஒப்பிடுக'), stage([2], 1, 'Confirm the general difference', 'பொது வித்தியாசத்தை உறுதிசெய்க')]
    ),
    'c10-2-ex2-5-q1-ii': progression(
      ['Decreasing fraction sizes alone do not imply an arithmetic progression. The decreases must all be the same.', 'பின்னங்களின் அளவு குறைவது மட்டும் கூட்டுத் தொடர்வரிசையாக அமையப் போதாது. அனைத்துக் குறைவுகளும் சமமாக இருக்க வேண்டும்.'],
      ['Compute two consecutive differences using equal denominators within each subtraction. A single unequal pair is enough to disprove arithmetic progression.', 'இரு அடுத்தடுத்த வித்தியாசங்களைக் காண, ஒவ்வொரு கழித்தலிலும் பின்னங்களின் பகுதிகளைச் சமமாக்குக. ஒரு சமமற்ற சோடியே கூட்டுத் தொடர்வரிசை இல்லை எனக் காட்டப் போதும்.'],
      ['The magnitude of the first difference is twice the magnitude of the second. In an arithmetic progression they would be equal, so the condition fails.', 'முதல் வித்தியாசத்தின் அளவு இரண்டாம் வித்தியாசத்தின் அளவின் இருமடங்கு. கூட்டுத் தொடர்வரிசையில் அவை சமமாக இருக்க வேண்டும். எனவே அந்நிபந்தனை பொருந்தவில்லை.'],
      [stage([0, 1], 1, 'Calculate two consecutive differences', 'இரு அடுத்தடுத்த வித்தியாசங்களைக் காண்க'), stage([2], 1, 'Compare their values', 'அவற்றின் மதிப்புகளை ஒப்பிடுக')],
      {
        0: {math: display(String.raw`d_1=\dfrac13-\dfrac12=\dfrac26-\dfrac36=-\dfrac16`, 'd₁ = 1/3 − 1/2 = −1/6.')},
        1: {math: display(String.raw`d_2=\dfrac14-\dfrac13=\dfrac3{12}-\dfrac4{12}=-\dfrac1{12}`, 'd₂ = 1/4 − 1/3 = −1/12.')},
        2: {math: display(String.raw`-\dfrac16\ne-\dfrac1{12}`, '−1/6 ≠ −1/12.')}
      }
    ),
    'c10-2-ex2-5-q1-iii': progression(
      ['The first five terms increase. An arithmetic progression needs the amount of increase to stay constant.', 'முதல் ஐந்து உறுப்புகள் அதிகரிக்கின்றன. கூட்டுத் தொடர்வரிசையில் அதிகரிக்கும் அளவு மாறாமல் இருக்க வேண்டும்.'],
      ['Subtract each term from its successor to find the steps between the displayed values. Use the common step to identify the intended continuation.', 'காட்டப்பட்ட மதிப்புகளுக்கு இடையிலான படிகளைக் காண, ஒவ்வோர் உறுப்பையும் அதன் அடுத்த உறுப்பிலிருந்து கழிக்கவும். கிடைத்த பொது வித்தியாசத்தை வைத்து தொடரும் அமைப்பை அறிக.'],
      ['Starting at 9 and adding 4 four times gives 13, 17, 21 and 25. The four equal increases exactly reproduce the given prefix.', '9-இல் தொடங்கி 4-ஐ நான்கு முறை கூட்டினால் 13, 17, 21, 25 கிடைக்கும். நான்கு சம அதிகரிப்புகளும் கொடுக்கப்பட்ட தொடக்கப் பட்டியலைத் தருகின்றன.'],
      [stage([0, 1, 2], 2, 'Check for a constant difference', 'வித்தியாசம் மாறாமல் உள்ளதா எனச் சோதிக்கவும்')],
      {
        0: {math: display(String.raw`13-9=4,\quad 17-13=4`, '13 − 9 = 4. 17 − 13 = 4.')},
        1: {math: display(String.raw`21-17=4,\quad 25-21=4`, '21 − 17 = 4. 25 − 21 = 4.')},
        2: {math: display('d=4', 'd = 4.')}
      }
    ),
    'c10-2-ex2-5-q1-iv': progression(
      ['The terms pass through zero, but the common difference depends on equal steps during that change, even as the signs change.', 'உறுப்புகள் பூச்சியத்தைக் கடந்து செல்கின்றன. ஒவ்வோர் உறுப்பின் குறியைவிட, மாறும்போது இடைவெளிகள் சமமா என்பதே பொது வித்தியாசத்தைத் தீர்மானிக்கிறது.'],
      ['Write each number in thirds. Starting with a negative third, compare how much the numerator changes at each next position.', 'ஒவ்வோர் எண்ணையும் பகுதி 3 உடைய பின்னமாக எழுதுக. எதிர்ம மூன்றில் ஒரு பங்கிலிருந்து தொடங்கி ஒவ்வோர் அடுத்த இடத்திலும் தொகுதி எவ்வளவு மாறுகிறது என்று ஒப்பிடுக.'],
      ['The equivalent numerators are −1, 0, 1 and 2 with denominator 3. A rise of one in the numerator gives a rise of one-third in the term, including the step across zero.', 'பகுதி 3 ஆக இருக்கும்போது ஒத்த தொகுதிகள் −1, 0, 1, 2. பூச்சியத்தைக் கடக்கும் படியிலும் தொகுதி ஒன்று உயர்ந்தால் உறுப்பு மூன்றில் ஒரு பங்கு உயரும்.'],
      [stage([0, 1, 2], 2, 'Compare all shown adjacent fractions', 'காட்டிய அடுத்தடுத்த பின்னங்கள் அனைத்தையும் ஒப்பிடுக')],
      {
        0: {math: display(String.raw`0-\left(-\dfrac13\right)=\dfrac13`, '0 − (−1/3) = 1/3.')},
        1: {math: display(String.raw`\dfrac13-0=\dfrac13,\quad\dfrac23-\dfrac13=\dfrac13`, '1/3 − 0 = 1/3. 2/3 − 1/3 = 1/3.')},
        2: {math: display(String.raw`d=\dfrac13`, 'd = 1/3.'), mathTa: display(String.raw`d=\dfrac13`, 'd = 1/3.')}
      }
    ),
    'c10-2-ex2-5-q1-v': progression(
      ['The sequence repeats two values. Test whether the change from 1 to −1 agrees with the change back from −1 to 1.', 'தொடர்வரிசையில் இரண்டு மதிப்புகள் மீண்டும் வருகின்றன. 1-இலிருந்து −1-க்கு ஏற்படும் மாற்றம், −1-இலிருந்து 1-க்கு ஏற்படும் மாற்றத்துடன் சமமா எனச் சோதிக்கவும்.'],
      ['Subtract the earlier term from the later term in both cases. Keep the subtraction order because it determines the sign of each difference.', 'இரு நிலைகளிலும் பின்னர் வரும் உறுப்பிலிருந்து முந்தைய உறுப்பைக் கழிக்கவும். கழிக்கும் வரிசை ஒவ்வொரு வித்தியாசத்தின் குறியையும் தீர்மானிப்பதால் அதை மாற்ற வேண்டாம்.'],
      ['If the progression used the first difference of −2 at every step, its third term would be −3. The actual third term is 1, which contradicts that continuation.', 'முதல் வித்தியாசமான −2 ஒவ்வொரு படியிலும் இருந்தால் மூன்றாம் உறுப்பு −3 ஆகும். கொடுக்கப்பட்ட மூன்றாம் உறுப்பு 1. அது அந்தத் தொடர்ச்சியுடன் முரண்படுகிறது.'],
      [stage([0, 1], 1, 'Find the upward and downward changes', 'ஏறும், இறங்கும் மாற்றங்களைக் காண்க'), stage([2], 1, 'Compare the signed differences', 'குறியுள்ள வித்தியாசங்களை ஒப்பிடுக')]
    ),
    'c10-2-ex2-5-q2-i': progression(
      ['The first term is 5 and the common difference is positive 6. The answer is the sequence generated from those two values.', 'முதல் உறுப்பு 5. பொது வித்தியாசம் மிகை 6. இந்த இரு மதிப்புகளிலிருந்து அமைக்கப்படும் தொடர்வரிசையே விடை.'],
      ['Begin with 5 and add 6 to reach every next term. The first term is already at the starting position, so no addition is needed for it.', '5-இல் தொடங்கி ஒவ்வோர் அடுத்த உறுப்புக்கும் 6-ஐக் கூட்டவும். முதல் உறுப்பு தொடக்க இடத்திலேயே உள்ளது. அதற்கு எதையும் கூட்டத் தேவையில்லை.'],
      ['The fourth term is three steps beyond 5. Three steps of size 6 add 18, giving 23. The intermediate values differ by 6 as required.', 'நான்காம் உறுப்பு 5-இலிருந்து மூன்று படிகள் தொலைவில் உள்ளது. 6 அளவுள்ள மூன்று படிகள் 18-ஐக் கூட்டி 23-ஐத் தருகின்றன. இடை உறுப்புகளின் வித்தியாசமும் தேவையான 6.'],
      [stage([0, 1], 1, 'Build the progression by adding 6', '6-ஐக் கூட்டித் தொடர்வரிசையை அமைக்கவும்'), stage([2], 1, 'Check the consecutive differences', 'அடுத்தடுத்த வித்தியாசங்களைச் சரிபார்க்கவும்')],
      {
        0: {math: display(String.raw`a_1=5,\quad a_2=5+6=11`, 'a₁ = 5. a₂ = 5 + 6 = 11.')},
        1: {math: display(String.raw`a_3=11+6=17,\quad a_4=17+6=23`, 'a₃ = 11 + 6 = 17. a₄ = 17 + 6 = 23.')},
        2: {math: display('11-5=17-11=23-17=6', '11 − 5 = 17 − 11 = 23 − 17 = 6.')}
      }
    ),
    'c10-2-ex2-5-q2-ii': progression(
      ['The first term is 7 and the common difference is negative 5. Moving forward therefore reduces each term by 5, even when the terms pass below zero.', 'முதல் உறுப்பு 7, பொது வித்தியாசம் −5. எனவே முன்னோக்கிச் செல்லும்போது ஒவ்வோர் உறுப்பும் 5 குறையும். பூச்சியத்திற்குக் கீழும் இதே விதி பொருந்தும்.'],
      ['Use 7 as the starting term. Add negative 5 at each new position, equivalently subtract positive 5 at each step.', '7-ஐத் தொடக்க உறுப்பாக எடுக்கவும். அடுத்த ஒவ்வோர் இடத்திற்கும் −5-ஐக் கூட்டவும். அதாவது ஒவ்வொரு படியிலும் மிகை 5-ஐக் கழிக்கவும்.'],
      ['Reverse the progression from −8 by adding 5 three times. The preceding values are −3, 2 and 7, restoring the given first term.', '−8-இலிருந்து பின்னோக்கி மூன்று முறை 5-ஐக் கூட்டுக. முறையே −3, 2, 7 கிடைக்கும். கொடுக்கப்பட்ட முதல் உறுப்பு மீண்டும் கிடைக்கிறது.'],
      [stage([0], 1, 'Identify the starting term and the signed step', 'தொடக்க உறுப்பையும் குறியுடன் படி அளவையும் அறிக'), stage([1, 2], 1, 'Continue by subtracting 5 each time', 'ஒவ்வொரு முறையும் 5-ஐக் கழித்துத் தொடர்க')],
      {
        0: {math: display(String.raw`a_1=7,\quad d=-5`, 'a₁ = 7. d = −5.')},
        1: {math: display(String.raw`a_2=7-5=2,\quad a_3=2-5=-3`, 'a₂ = 7 − 5 = 2. a₃ = 2 − 5 = −3.')},
        2: {math: display('a_4=-3-5=-8', 'a₄ = −3 − 5 = −8.')}
      }
    ),
    'c10-2-ex2-5-q2-iii': progression(
      ['The first term is in quarters and the step is one-half. Rewrite the step as two quarters to make repeated addition straightforward.', 'முதல் உறுப்பு நான்கில் பங்குகளாக உள்ளது. படி அளவு அரை. தொடர்ச்சியாக எளிதில் கூட்ட அந்த அரையை நான்கில் இரண்டு பங்காக எழுதுக.'],
      ['Leave the denominator 4 fixed and add 2 to the numerator at each step. Write the generated terms and the formula describing every position.', 'பகுதி 4-ஐ மாறாமல் வைத்துத் தொகுதியில் ஒவ்வொரு முறையும் 2-ஐக் கூட்டுக. கிடைத்த உறுப்புகளையும் எல்லா இடங்களுக்குமான பொதுவுறுப்பையும் எழுதுக.'],
      ['The numerators 3, 5, 7 and 9 differ by two. With a denominator of 4, that change is one-half, so the given step is preserved.', '3, 5, 7, 9 ஆகிய தொகுதிகளின் அடுத்தடுத்த வித்தியாசம் 2. பகுதி 4 என்பதால் இது அரைக்கு சமம். கொடுக்கப்பட்ட படி அளவு மாறவில்லை.'],
      [stage([0, 1, 2], 1, 'Add the common difference in quarters', 'நான்கில் பங்குகளாகப் பொது வித்தியாசத்தைக் கூட்டுக'), stage([3], 1, 'Write the rule for all positions', 'அனைத்து இடங்களுக்கான விதியை எழுதுக')]
    ),
    'c10-2-ex2-5-q3-i': progression(
      ['The given expression gives the term at any positive position. The first term comes from evaluating position 1, not by taking the constant in the expression alone.', 'கொடுக்கப்பட்ட கோவை எந்த மிகை இடத்திலும் உள்ள உறுப்பைக் காட்டுகிறது. முதல் உறுப்புக்கு முதலாம் இட எண்ணைப் பிரதியிட வேண்டும். கோவையின் மாறிலியை மட்டும் எடுக்கக் கூடாது.'],
      ['Find the values at positions 1 and 2 and subtract in that order from the later to the earlier. Then use the coefficient of the position to confirm the common difference.', 'முதல், இரண்டாம் இட மதிப்புகளைக் கண்டு இரண்டாவதிலிருந்து முதலாவதைக் கழிக்கவும். பின்னர் இட எண்ணின் கெழுவைக் கொண்டு பொது வித்தியாசத்தை உறுதிசெய்க.'],
      ['With first term −1 and step 2, the term at position n is obtained from −1 by taking n minus one steps of size 2. Expanding restores the original expression.', 'முதல் உறுப்பு −1, படி 2 எனில் n-ஆம் உறுப்புக்கு −1-இலிருந்து n-ஐ விட ஒன்று குறைவான எண்ணிக்கையில் 2 அளவுள்ள படிகள் செல்ல வேண்டும். இதை விரித்தால் அசல் கோவை கிடைக்கும்.'],
      [stage([0], 1, 'Substitute the first position', 'முதல் இட எண்ணைப் பிரதியிடுக'), stage([1, 2, 3], 1, 'Find and verify the common difference', 'பொது வித்தியாசத்தைக் கண்டு சரிபார்க்கவும்')]
    ),
    'c10-2-ex2-5-q3-ii': progression(
      ['The coefficient of the position is negative, so larger positions produce smaller terms. Find the first term and the signed common difference.', 'இட எண்ணின் கெழு எதிர்மம். எனவே பெரிய இட எண்கள் சிறிய உறுப்புகளைத் தருகின்றன. முதல் உறுப்பையும் குறியுடன் பொது வித்தியாசத்தையும் காண்க.'],
      ['Substitute 1 and 2 into the rule. Calculate second term minus first term, then compare it with the change caused by raising any position by 1.', 'விதியில் 1, 2-ஐப் பிரதியிடுக. இரண்டாம் உறுப்பிலிருந்து முதல் உறுப்பைக் கழிக்கவும். பிறகு எந்த இட எண்ணையும் 1 அதிகரிக்கும்போது ஏற்படும் மாற்றத்துடன் ஒப்பிடுக.'],
      ['At index 3 the given rule yields −17. Starting from −3 and applying the proposed −7 step twice also yields −17.', 'மூன்றாவது இடத்தில் கொடுக்கப்பட்ட விதி −17-ஐத் தருகிறது. −3-இல் தொடங்கி −7 என்ற படியை இருமுறை பயன்படுத்தினாலும் −17 கிடைக்கிறது.'],
      [stage([0], 1, 'Find the first term', 'முதல் உறுப்பைக் காண்க'), stage([1, 2, 3], 1, 'Find the constant signed change', 'மாறாத குறியுள்ள வித்தியாசத்தைக் காண்க')]
    ),
    'c10-2-ex2-5-q4': progression(
      ['The progression starts below zero and decreases. We need its nineteenth value, which is eighteen changes after the first term.', 'தொடர்வரிசை பூச்சியத்திற்குக் கீழிருந்து தொடங்கிக் குறைகிறது. முதல் உறுப்புக்குப் பிறகு பதினெட்டு மாற்றங்களில் கிடைக்கும் பத்தொன்பதாம் உறுப்பைக் காண வேண்டும்.'],
      ['Subtract the first term from the second to find the signed step. Add eighteen copies of that step to the starting value.', 'இரண்டாம் உறுப்பிலிருந்து முதலாவதைக் கழித்துக் குறியுள்ள படி அளவைக் காண்க. தொடக்க மதிப்புடன் அந்தப் படி அளவைப் பதினெட்டு முறை கூட்டுக.'],
      ['Moving backward from −83 by eighteen increases of 4 gives −11. This returns to the correct starting point.', '−83-இலிருந்து பின்னோக்கி 4-ஐப் பதினெட்டு முறை கூட்டினால் −11. சரியான தொடக்க மதிப்பு மீண்டும் கிடைக்கிறது.'],
      [stage([0], 1, 'Identify the first term and step', 'முதல் உறுப்பையும் படி அளவையும் காண்க'), stage([1], 1, 'Take eighteen steps', 'பதினெட்டு படிகள் செல்க')],
      {0: {math: display(String.raw`a=-11,\quad d=-15-(-11)=-4`, 'a = −11. d = −15 − (−11) = −4.')}}
    ),
    'c10-2-ex2-5-q5': {
      ...progression(
        ['The target value is −54. Unlike a term-evaluation problem, the index is the unknown and must be a positive integer.', 'தேவையான உறுப்பு மதிப்பு −54. உறுப்பின் மதிப்பைக் காணும் கணக்கிலிருந்து இது வேறுபடுகிறது. இங்கு இட எண் தெரியாது, அது மிகை முழுவாக இருக்க வேண்டும்.'],
        ['Find the step from the first two terms. Determine how many decreases of 5 are needed to get from 16 to −54, then add one to convert the step count to the index.', 'முதல் இரு உறுப்புகளிலிருந்து படி அளவைக் காண்க. 16-இலிருந்து −54-ஐ அடைய 5-ஐ எத்தனை முறை கழிக்க வேண்டும் என்று காண்க. படிகளின் எண்ணிக்கையுடன் 1-ஐக் கூட்டி இட எண்ணைப் பெறுக.'],
        ['The decrease from 16 to −54 is 70, so exactly fourteen steps of 5 are needed. The sequence decreases strictly, making position 15 the only matching position.', '16-இலிருந்து −54 வரை குறைவு 70. எனவே 5 அளவுள்ள பதினான்கு படிகள் துல்லியமாகத் தேவை. தொடர்வரிசை தொடர்ந்து குறைவதால் 15-ஆம் இடம் மட்டுமே பொருந்தும்.'],
        [stage([0], 1, 'Write the first term and common difference', 'முதல் உறுப்பையும் பொது வித்தியாசத்தையும் எழுதுக'), stage([1], 1, 'Solve for the positive index', 'மிகை இட எண்ணைக் காண்க')],
        {0: {math: display(String.raw`a=16,\quad d=11-16=-5`, 'a = 16. d = 11 − 16 = −5.')}}
      ),
      historicalMarks: 2
    },
    'c10-2-ex2-5-q6': progression(
      ['The progression includes both 9 and 183, so the number of terms is one more than the number of steps. The parity of the term count determines whether there are one or two middle terms.', 'தொடர்வரிசையில் 9, 183 இரண்டும் அடங்கும். ஆகவே உறுப்புகளின் எண்ணிக்கை படிகளின் எண்ணிக்கையைவிட ஒன்று அதிகம். அது ஒற்றையா இரட்டையா என்பதைப் பொறுத்து நடுவில் ஒன்று அல்லது இரண்டு உறுப்புகள் அமையும்.'],
      ['Use the endpoints and the common difference 6 to find the number of terms. With an even count, find the term at half that count and the next term.', 'இரு முனை உறுப்புகளையும் பொது வித்தியாசம் 6-ஐயும் கொண்டு உறுப்புகளின் எண்ணிக்கையைக் காண்க. எண்ணிக்கை இரட்டையெனில் அதன் பாதி இடத்திலுள்ள உறுப்பையும் அடுத்த உறுப்பையும் காண்க.'],
      ['The midpoint of the endpoint values is 96. The two reported middle values are 3 below and 3 above 96, separated by precisely the common difference of 6.', 'முனை மதிப்புகளின் சராசரி 96. கிடைத்த ஒரு நடு உறுப்பு 96-ஐவிட 3 குறைவு. மற்றொன்று 3 அதிகம். அவற்றின் வித்தியாசம் துல்லியமாகப் பொது வித்தியாசம் 6.'],
      [stage([0], 1, 'Find the number of terms', 'உறுப்புகளின் எண்ணிக்கையைக் காண்க'), stage([1], 1, 'Evaluate the two middle positions', 'இரு நடு இடங்களின் மதிப்புகளைக் காண்க')]
    ),
    'c10-2-ex2-5-q7': progression(
      ['The ninth and fifteenth terms are related after multiplying them by 9 and 15. The target concerns the twenty-fourth term of the same progression.', 'ஒன்பதாம், பதினைந்தாம் உறுப்புகளை முறையே 9, 15 ஆல் பெருக்கிய பின் அவை சமம். அதே தொடர்வரிசையின் இருபத்துநான்காம் உறுப்பைப் பற்றிய முடிவை நிறுவ வேண்டும்.'],
      ['Write all three terms with the same first term and common difference. Expand the given equality. Its difference will isolate the linear expression for the twenty-fourth term.', 'மூன்று உறுப்புகளையும் ஒரே முதல் உறுப்பு, பொது வித்தியாசம் மூலம் எழுதுக. கொடுக்கப்பட்ட சமன்பாட்டை விரிக்கவும். அதன் வித்தியாசம் இருபத்துநான்காம் உறுப்பின் நேரியல் கோவையைத் தனியாக்கும்.'],
      ['If the first term is minus twenty-three times the common difference, the ninth and fifteenth terms are respectively minus fifteen and minus nine times that same difference. The two weighted terms then match, and the twenty-fourth term is zero.', 'முதல் உறுப்பு பொது வித்தியாசத்தின் எதிர்ம இருபத்துமூன்று மடங்கு எனில், ஒன்பதாம், பதினைந்தாம் உறுப்புகள் முறையே அதன் எதிர்ம பதினைந்து, எதிர்ம ஒன்பது மடங்குகள். எனவே பெருக்கப்பட்ட இரு உறுப்புகள் சமம். இருபத்துநான்காம் உறுப்பு பூச்சியம்.'],
      [stage([0], 1, 'Translate the weighted-term condition', 'பெருக்கப்பட்ட உறுப்புகளின் நிபந்தனையை எழுதுக'), stage([1, 2], 2, 'Reduce it to the required identity', 'வேண்டிய முற்றொருமைக்கு மாற்றுக')],
      {
        0: {math: display('9(a+8d)=15(a+14d)', '9(a + 8d) = 15(a + 14d).')},
        1: {math: display(String.raw`9a+72d=15a+210d\implies6a+138d=0\implies a+23d=0`, '9a + 72d = 15a + 210d. 6a + 138d = 0. a + 23d = 0.')},
        2: {math: display('6t_{24}=6(a+23d)=0', '6t₂₄ = 6(a + 23d) = 0.')}
      }
    ),
    'c10-2-ex2-5-q8': progression(
      ['Three terms are given as expressions involving k. Their order matters because the middle term must lie equally far from its two neighbors.', 'மூன்று உறுப்புகள் k உள்ள கோவைகளாகக் கொடுக்கப்பட்டுள்ளன. நடு உறுப்பு இரு அடுத்துள்ள உறுப்புகளிலிருந்தும் சமத் தொலைவில் இருக்க வேண்டும் என்பதால் அவற்றின் வரிசை முக்கியம்.'],
      ['Equate twice the middle term to the sum of the outer terms. This is equivalent to making the two consecutive differences equal. Solve the resulting linear equation.', 'நடு உறுப்பின் இருமடங்கை இரு முனை உறுப்புகளின் கூடுதலுக்குச் சமமாக்குக. இது அடுத்தடுத்த இரு வித்தியாசங்களையும் சமமாக்குவதற்கு இணையானது. கிடைக்கும் நேரியல் சமன்பாட்டைத் தீர்க்கவும்.'],
      ['Substituting 4 gives 7, 14 and 21, so both consecutive differences are 7. The linear equation has a nonzero coefficient of k and gives a unique value.', '4-ஐப் பிரதியிட்டால் 7, 14, 21 கிடைக்கின்றன. அடுத்தடுத்த இரு வித்தியாசங்களும் 7. நேரியல் சமன்பாட்டில் k-இன் கெழு பூச்சியமற்றது என்பதால் ஒரே ஒரு மதிப்பு கிடைக்கும்.'],
      [stage([0, 1], 1, 'Use the middle-term condition', 'நடு உறுப்பின் நிபந்தனையைப் பயன்படுத்துக'), stage([2, 3], 1, 'Find and verify k', 'k-ஐக் கண்டு சரிபார்க்கவும்')]
    ),
    'c10-2-ex2-5-q9': progression(
      ['The known values 10 and 24 occur at positions two and four. They are two steps apart because y lies between them.', 'தெரிந்த மதிப்புகளான 10, 24 ஆகியவை இரண்டு, நான்கு இடங்களில் உள்ளன. அவற்றுக்கு இடையில் y இருப்பதால் அவை இரண்டு படிகள் தொலைவில் உள்ளன.'],
      ['Divide their difference by two to get the step. Move one step back from 10 to get x, one step forward from 10 to get y and one step forward from 24 to get z.', 'படி அளவைக் காண அவற்றின் வித்தியாசத்தை இரண்டால் வகுக்கவும். 10-இலிருந்து ஒரு படி பின்னோக்கிச் சென்று x-ஐயும் ஒரு படி முன்னோக்கிச் சென்று y-ஐயும் காண்க. 24-இலிருந்து ஒரு படி முன்னோக்கிச் சென்று z-ஐக் காண்க.'],
      ['The complete list is 3, 10, 17, 24, 31. Both known terms remain in their required places and every successive difference is 7.', 'முழுப் பட்டியல் 3, 10, 17, 24, 31. கொடுக்கப்பட்ட இரு உறுப்புகளும் தங்கள் இடங்களில் உள்ளன. அடுத்தடுத்த உறுப்புகளின் வித்தியாசம் எப்போதும் 7.'],
      [stage([0], 1, 'Find the step between adjacent positions', 'அடுத்தடுத்த இடங்களுக்கான படி அளவைக் காண்க'), stage([1], 1, 'Fill all three missing terms', 'விடுபட்ட மூன்று உறுப்புகளையும் நிரப்புக')],
      {1: {math: display(String.raw`\begin{aligned}x&=10-7=3\\y&=10+7=17\\z&=24+7=31\end{aligned}`, 'x = 10 − 7 = 3. y = 10 + 7 = 17. z = 24 + 7 = 31.')}}
    ),
    'c10-2-ex2-5-q10': progression(
      ['Only the last row’s seat count is requested. Each row is one term, with 20 seats in row one and an increase of 2 between rows.', 'கடைசி வரிசையின் இருக்கை எண்ணிக்கை மட்டுமே கேட்கப்பட்டுள்ளது. ஒவ்வொரு வரிசையும் ஒரு உறுப்பு. முதல் வரிசையில் 20 இருக்கைகள். அடுத்தடுத்த வரிசைகளுக்கு இடையே 2 இருக்கைகள் அதிகரிக்கின்றன.'],
      ['From row one to row thirty there are twenty-nine row changes. Add two seats for each change to the front row’s count.', 'முதல் வரிசையிலிருந்து முப்பதாம் வரிசை வரை இருபத்தொன்பது வரிசை மாற்றங்கள் உள்ளன. ஒவ்வொரு மாற்றத்திற்கும் இரண்டு இருக்கைகளை முதல் வரிசையின் எண்ணிக்கையுடன் கூட்டுக.'],
      ['Through row ten there are nine increases of two, giving 38. Twenty more row changes add 40 to give the same final count of 78.', 'பத்தாம் வரிசை வரை இரண்டு அளவுள்ள ஒன்பது அதிகரிப்புகள், எனவே 38 இருக்கைகள். மேலும் இருபது வரிசை மாற்றங்கள் 40-ஐக் கூட்டி அதே இறுதி எண்ணிக்கையான 78-ஐத் தருகின்றன.'],
      [stage([0], 1, 'Identify the progression parameters', 'தொடர்வரிசையின் தேவையான மதிப்புகளை அறிக'), stage([1], 1, 'Find the seat count in row 30', 'முப்பதாம் வரிசையின் இருக்கை எண்ணிக்கையைக் காண்க')],
      {0: {math: display(String.raw`a=20,\quad d=2,\quad n=30`, 'a = 20. d = 2. n = 30.')}}
    ),
    'c10-2-ex2-5-q11': progression(
      ['The three consecutive terms are equally spaced. Their middle value is their mean, so their sum fixes the center before the product is used.', 'அடுத்தடுத்த மூன்று உறுப்புகளுக்கும் இடைவெளி சமம். அவற்றின் நடு மதிப்பே சராசரி. எனவே பெருக்கற்பலனைப் பயன்படுத்துவதற்கு முன்பே கூடுதல் நடு மதிப்பைத் தீர்மானிக்கிறது.'],
      ['Write the outer terms as 9 minus and plus the same difference. Their product is a difference of squares. Multiply by the middle term, equate to 288 and solve for the difference.', 'முனை உறுப்புகளை 9-இலிருந்து ஒரே வித்தியாசத்தைக் கழித்தும் கூட்டியும் எழுதுக. அவற்றின் பெருக்கல் வர்க்கங்களின் வித்தியாசம். நடு உறுப்பால் பெருக்கி 288-க்குச் சமமாக்கி வித்தியாசத்தைக் காண்க.'],
      ['The increasing order 2, 9, 16 has step 7, sum 27 and product 288. The reverse order has step −7 and the same sum and product.', 'ஏறு வரிசையான 2, 9, 16-க்கு பொது வித்தியாசம் 7, கூடுதல் 27, பெருக்கற்பலன் 288. தலைகீழ் வரிசைக்கு வித்தியாசம் −7. கூடுதலும் பெருக்கற்பலனும் மாறாது.'],
      [stage([0], 1, 'Use the sum to find the middle term', 'கூடுதலைக் கொண்டு நடு உறுப்பைக் காண்க'), stage([1], 1, 'Use the product to find the difference', 'பெருக்கற்பலனைக் கொண்டு வித்தியாசத்தைக் காண்க'), stage([2], 1, 'Check the two possible orders', 'இரு சாத்தியமான வரிசைகளையும் சரிபார்க்கவும்')],
      {
        0: {math: display(String.raw`a=\dfrac{27}{3}=9,\quad (9-d)+9+(9+d)=27`, 'a = 27/3 = 9. (9 − d) + 9 + (9 + d) = 27.')},
        2: {math: display(String.raw`d=\pm7,\quad 2+9+16=27,\quad 2\times9\times16=288`, 'd = ±7. 2 + 9 + 16 = 27. 2 × 9 × 16 = 288.')}
      }
    ),
    'c10-2-ex2-5-q12': progression(
      ['A sixth-to-eighth term ratio of 7 to 9 means both terms are proportional to a common nonzero scale. A zero eighth term would make the given ratio undefined.', 'ஆறாம், எட்டாம் உறுப்புகளின் விகிதம் 7:9 என்பதால் இரண்டும் ஒரு பூச்சியமற்ற பொது அளவிற்கு விகிதசமம். எட்டாம் உறுப்பு பூச்சியமாக இருந்தால் விகிதம் வரையறுக்கப்படாது.'],
      ['Write both given terms using the first term and difference. Cross-multiplication relates those two parameters. Substitute that relation into the ninth and thirteenth terms before simplifying their ratio.', 'கொடுக்கப்பட்ட இரு உறுப்புகளையும் முதல் உறுப்பு, பொது வித்தியாசம் மூலம் எழுதுக. குறுக்குப் பெருக்கல் இரு மதிப்புகளுக்கும் உறவைத் தரும். அந்த உறவை ஒன்பதாம், பதின்மூன்றாம் உறுப்புகளில் பிரதியிட்டுப் பின் விகிதத்தைச் சுருக்குக.'],
      ['The given terms differ by two equal steps, just as 7 and 9 differ by 2. Extending these scaled values makes position 9 correspond to 10 and position 13 to 14. Their reduced ratio is 5:7.', 'கொடுக்கப்பட்ட உறுப்புகள் இரு சமப் படிகள் தொலைவில் உள்ளன. 7, 9 ஆகியவற்றின் வித்தியாசமும் 2. இந்த அளவிலான மதிப்புகளைத் தொடர்ந்தால் ஒன்பதாம் இடத்திற்கு 10, பதின்மூன்றாம் இடத்திற்கு 14 பொருந்துகின்றன. அவற்றின் சுருக்கிய விகிதம் 5:7.'],
      [stage([0], 1, 'Relate the first term and common difference', 'முதல் உறுப்பையும் பொது வித்தியாசத்தையும் தொடர்புபடுத்துக'), stage([1], 1, 'Compare the ninth and thirteenth terms', 'ஒன்பதாம், பதின்மூன்றாம் உறுப்புகளை ஒப்பிடுக')],
      {
        1: {
          en: 'Substitute the relation into the desired terms. The given ratio ensures the eighth term, nine times d, is nonzero, so we can cancel d.',
          ta: 'வேண்டிய உறுப்புகளில் கிடைத்த உறவைப் பிரதியிடுக. கொடுக்கப்பட்ட விகிதத்தின் எட்டாம் உறுப்பு d-இன் ஒன்பது மடங்கு, அது பூச்சியமல்ல. எனவே d-ஐச் சுருக்கலாம்.'
        }
      }
    ),
    'c10-2-ex2-5-q13': progression(
      ['Five daily temperatures form a progression. The first and last three-day totals share Wednesday, so the data give two separate equations using the same first term and step.', 'ஐந்து நாள்களின் வெப்பநிலைகள் ஒரு கூட்டுத் தொடர்வரிசை. முதல் மூன்று நாள், கடைசி மூன்று நாள் கூடுதல்கள் இரண்டிலும் புதன்கிழமை உள்ளது. ஒரே முதல் உறுப்பு, படி அளவைப் பயன்படுத்தி இரு சமன்பாடுகள் அமைக்கலாம்.'],
      ['Write the five terms starting from Monday. Add the first three and last three separately. Subtracting the sums cancels the shared starting-value contributions and determines the daily change.', 'திங்களிலிருந்து தொடங்கி ஐந்து உறுப்புகளை எழுதுக. முதல் மூன்றையும் கடைசி மூன்றையும் தனித்தனியாகக் கூட்டுக. இரு கூடுதல்களைக் கழித்தால் முதல் உறுப்பின் பங்களிப்புகள் நீங்கி நாள்தோறும் ஏற்படும் மாற்றம் கிடைக்கும்.'],
      ['The averages of the given three-day groups are 0 and 6 degrees. An equally spaced three-term group has its middle value as its average, so Tuesday and Thursday differ by 6 degrees over two days. The daily change is 3 degrees.', 'கொடுக்கப்பட்ட மூன்று நாள் குழுக்களின் சராசரிகள் 0, 6 பாகைகள். சம இடைவெளியுள்ள மூன்று உறுப்புகளின் சராசரி நடு உறுப்பாகும். ஆகவே இரண்டு நாள் இடைவெளியுள்ள செவ்வாய், வியாழன் வெப்பநிலைகளின் வித்தியாசம் 6 பாகைகள். நாள் மாற்றம் 3 பாகைகள்.'],
      [stage([0, 1], 2, 'Set up the two sums and solve for the step', 'இரு கூடுதல் சமன்பாடுகளை அமைத்துப் படி அளவைக் காண்க'), stage([2], 1, 'List the five daily temperatures', 'ஐந்து நாள்களின் வெப்பநிலைகளைப் பட்டியலிடுக')],
      {2: {math: display(String.raw`(-3,\ 0,\ 3,\ 6,\ 9)\,{}^\circ\mathrm{C}`, '−3, 0, 3, 6, 9 °C.')}}
    ),
    'c10-2-ex2-5-q14': progression(
      ['Monthly saving means monthly income minus monthly expenses. Both monthly amounts change once per year. The question asks when the monthly rate reaches ₹20,000.', 'மாதச் சேமிப்பு என்பது மாத வருமானத்திலிருந்து மாதச் செலவைக் கழித்த மதிப்பு. இரு மாதத் தொகைகளும் ஆண்டுக்கு ஒருமுறை மாறுகின்றன. மாதச் சேமிப்பு எப்போது ₹20,000 ஆகும் என்று வினா கேட்கிறது.'],
      ['Subtract the starting expenses from the starting income. Then subtract the annual expense increase from the annual salary increase to get the yearly change in monthly saving. Solve for the number of completed increases.', 'தொடக்க வருமானத்திலிருந்து தொடக்கச் செலவைக் கழிக்கவும். மாதச் சேமிப்பின் ஆண்டு மாற்றத்தைக் காண ஆண்டு வருமான உயர்விலிருந்து ஆண்டு செலவு உயர்வைக் கழிக்கவும். நிறைவடைந்த உயர்வுகளின் எண்ணிக்கையைக் காண்க.'],
      ['After 30 annual changes, the monthly income is ₹60,000 and expenses are ₹40,000, so the saving is ₹20,000. After only 29 changes it is ₹19,400. Thus the target first holds in the thirty-first year.', '30 ஆண்டு மாற்றங்களுக்குப் பிறகு மாத வருமானம் ₹60,000, செலவு ₹40,000. எனவே சேமிப்பு ₹20,000. 29 மாற்றங்களுக்குப் பிறகு அது ₹19,400 மட்டுமே. ஆகவே இலக்கு முப்பத்தொன்றாம் ஆண்டில்தான் முதலில் நிறைவேறும்.'],
      [stage([0], 1, 'Find the initial saving and yearly change', 'தொடக்கச் சேமிப்பையும் ஆண்டு மாற்றத்தையும் காண்க'), stage([1], 1, 'Find the first year reaching the target', 'இலக்கை முதலில் அடையும் ஆண்டைக் காண்க')],
      {0: {math: display(String.raw`\begin{aligned}a&=15000-13000=2000\\d&=1500-900=600\end{aligned}`, 'a = 15000 − 13000 = 2000. d = 1500 − 900 = 600.')}}
    ),
    'c10-2-example-2-30': {
      ...progression(
        ['The three amounts total ₹207 and are equally spaced. The product concerns the two smaller amounts, so it helps to arrange the amounts in increasing order with a positive common difference.', 'மூன்று தொகைகளின் கூடுதல் ₹207. அவற்றின் இடைவெளிகள் சமம். பெருக்கற்பலன் இரு சிறிய தொகைகளுக்குரியது என்பதால் மிகை பொது வித்தியாசத்துடன் தொகைகளை ஏறு வரிசையில் அமைப்பது உதவும்.'],
        ['Let the middle amount be the center. The offsets of the two outer amounts cancel in the sum, giving the center immediately. Divide the given product by that center to get the smallest amount.', 'நடு தொகையை மையமாகக் கொள்ளவும். இரு முனைத் தொகைகளின் மாற்றங்கள் கூடுதலில் நீங்குவதால் மையத் தொகை நேரடியாகக் கிடைக்கும். கொடுக்கப்பட்ட பெருக்கற்பலனை மையத் தொகையால் வகுத்துச் சிறிய தொகையைக் காண்க.'],
        ['Subtract the two smaller amounts from ₹207 to obtain ₹71 independently. The differences 69 minus 67 and 71 minus 69 are equal. The product ₹4623 is obtained from exactly the two smaller amounts.', '₹207-இலிருந்து இரு சிறிய தொகைகளையும் கழித்துத் தனியாக ₹71-ஐக் காணலாம். 69-இலிருந்து 67-ஐக் கழித்ததும் 71-இலிருந்து 69-ஐக் கழித்ததும் சமம். சரியாக இரு சிறிய தொகைகளைப் பெருக்கினால்தான் ₹4623 கிடைக்கும்.'],
        [stage([0, 1], 2, 'Use the sum to find the middle amount', 'கூடுதலைக் கொண்டு நடுத் தொகையைக் காண்க'), stage([2], 2, 'Use the product to find the smallest amount', 'பெருக்கற்பலனைக் கொண்டு மிகச்சிறிய தொகையைக் காண்க'), stage([3], 1, 'Find all three amounts', 'மூன்று தொகைகளையும் காண்க')],
        {0: {en: 'Arrange the shares in increasing order around the middle share.', ta: 'நடுத் தொகையை மையமாகக் கொண்டு பங்குகளை ஏறு வரிசையில் அமைக்கவும்.', math: display(String.raw`(a-d),\quad a,\quad(a+d),\qquad d>0`, 'a − d, a, a + d. d > 0.')}}
      ),
      historicalMarks: 5,
      answerMath: {
        en: display(String.raw`\text{Rs. }67,\quad\text{Rs. }69,\quad\text{Rs. }71`, '₹67, ₹69, ₹71.'),
        ta: display(String.raw`\text{ரூ. }67,\quad\text{ரூ. }69,\quad\text{ரூ. }71`, '₹67, ₹69, ₹71.')
      }
    },
    'c10-2-ex2-6-q1': progression(
      ['The first two parts each give a starting term, a constant step and a term count. In part (i) the step increases the terms, while in part (ii) it decreases them.', 'முதல் இரு பகுதிகளிலும் தொடக்க உறுப்பு, மாறாத படி, உறுப்புகளின் எண்ணிக்கை ஆகியவை கொடுக்கப்பட்டுள்ளன. முதல் பகுதியில் படி உறுப்புகளை அதிகரிக்கிறது. இரண்டாம் பகுதியில் குறைக்கிறது.'],
      ['Use the arithmetic-series formula separately. The last term is one fewer step from the first than the number of terms. The sum equals the number of terms times the average of those endpoints.', 'கூட்டுத் தொடரின் கூடுதல் சூத்திரத்தைத் தனித்தனியாகப் பயன்படுத்துக. கடைசி உறுப்புக்கும் முதல் உறுப்புக்கும் இடையிலான படிகள் உறுப்புகளின் எண்ணிக்கையைவிட ஒன்று குறைவு. கூடுதல் என்பது முனை உறுப்புகளின் சராசரியும் உறுப்புகளின் எண்ணிக்கையும் பெருக்கப்பட்ட மதிப்பு.'],
      ['In part (i), the endpoints 3 and 159 have mean 81, and 40 copies of 81 give 3240. In part (ii), the endpoints 102 and −28 have mean 37, and 27 copies give 999.', 'முதல் பகுதியில் 3, 159 ஆகிய முனை உறுப்புகளின் சராசரி 81. அதன் 40 மடங்கு 3240. இரண்டாம் பகுதியில் 102, −28 ஆகியவற்றின் சராசரி 37. அதன் 27 மடங்கு 999.'],
      [stage([0], 1, '(i) Sum the increasing progression', '(i) அதிகரிக்கும் தொடரின் கூடுதலைக் காண்க'), stage([1], 1, '(ii) Sum the decreasing progression', '(ii) குறையும் தொடரின் கூடுதலைக் காண்க')]
    ),
    'c10-2-ex2-6-q1-iii': progression(
      ['The last term is stated, but how many terms precede it is unknown. The terms increase by 7, beginning at 6.', 'கடைசி உறுப்பு கொடுக்கப்பட்டுள்ளது. ஆனால் மொத்த உறுப்புகளின் எண்ணிக்கை தெரியாது. உறுப்புகள் 6-இல் தொடங்கி 7 வீதம் அதிகரிக்கின்றன.'],
      ['Subtract the first term from 97 and divide by the step to count intervals. Add one to count terms. Then pair the first and last terms, second and next-to-last terms, and so on.', '97-இலிருந்து முதல் உறுப்பைக் கழித்துப் படி அளவால் வகுத்து இடைவெளிகளை எண்ணுக. உறுப்புகளின் எண்ணிக்கைக்கு ஒன்று கூட்டுக. அடுத்து முதல், கடைசி உறுப்புகளையும் இரண்டாம், கடைசிக்கு முந்தைய உறுப்புகளையும் இவ்வாறே சோடிகளாக இணைக்கவும்.'],
      ['There are seven endpoint pairs. Each sums to 103, which also holds for 13 plus 90. Seven such pairs give 721.', 'முனைகளிலிருந்து ஏழு சோடிகள் கிடைக்கின்றன. ஒவ்வொரு சோடியின் கூடுதலும் 103. 13 உடன் 90-ஐக் கூட்டினாலும் அதே மதிப்பு. ஏழு சோடிகளின் கூடுதல் 721.'],
      [stage([0, 1], 1, 'Find the number of terms', 'உறுப்புகளின் எண்ணிக்கையைக் காண்க'), stage([2], 1, 'Sum the endpoint pairs', 'முனைச் சோடிகளின் கூடுதலைக் காண்க')]
    ),
    'c10-2-ex2-6-q2': progression(
      ['The odd integers start at 5 and continue without skipping any odd number. Their sum is given, while the positive number of terms is unknown.', 'ஒற்றை முழுக்கள் 5-இல் தொடங்கி எந்த ஒற்றை எண்ணையும் தவிர்க்காமல் தொடர்கின்றன. அவற்றின் கூடுதல் தெரியும். மிகையான உறுப்புகளின் எண்ணிக்கை தெரியாது.'],
      ['Use a first term of 5 and a difference of 2 in the sum formula. Equate the result to 480 and solve the quadratic. Discard a negative root because it cannot count terms.', 'கூடுதல் சூத்திரத்தில் முதல் உறுப்பு 5, வித்தியாசம் 2 எனப் பிரதியிடுக. கிடைத்ததை 480-க்குச் சமமாக்கி இருபடிச் சமன்பாட்டைத் தீர்க்கவும். உறுப்புகளை எண்ணும்போது எதிர்ம மூலம் பொருந்தாததால் அதை விலக்குக.'],
      ['With 20 terms, the last odd integer is 43. The mean of 5 and 43 is 24, and 20 times 24 is 480 exactly.', '20 உறுப்புகள் எனில் கடைசி ஒற்றை முழு 43. 5, 43 ஆகியவற்றின் சராசரி 24. 24-இன் 20 மடங்கு சரியாக 480.'],
      [stage([0, 1], 1, 'Model the sum in terms of its count', 'உறுப்புகளின் எண்ணிக்கையைக் கொண்டு கூடுதலை அமைக்கவும்'), stage([2], 1, 'Solve for a positive count', 'மிகை உறுப்பெண்ணிக்கையைக் காண்க')],
      {0: {math: display(String.raw`a=5,\quad d=2`, 'a = 5. d = 2.')}}
    ),
    'c10-2-ex2-6-q3': progression(
      ['The term rule gives the value at a particular position. The sum of the first 28 terms uses all those positions from 1 to 28.', 'உறுப்பு விதி ஒரு குறிப்பிட்ட இடத்தின் மதிப்பைத் தருகிறது. முதல் 28 உறுப்புகளின் கூடுதலுக்கு 1 முதல் 28 வரையிலான எல்லா இடங்களும் தேவை.'],
      ['Evaluate the term rule at the first and twenty-eighth positions. Their average is the mean of every pair taken from the ends, so multiply by the term count.', 'முதல், இருபத்தெட்டாம் இடங்களில் உறுப்பு விதியைப் பயன்படுத்துக. அவற்றின் சராசரி முனைகளிலிருந்து எடுக்கப்படும் ஒவ்வொரு சோடியின் சராசரியும் ஆகும். எனவே உறுப்புகளின் எண்ணிக்கையால் பெருக்குக.'],
      ['Alternatively, sum four times the positions and subtract three for each position. The positions sum to 406. Four times 406 minus 84 gives 1540.', 'வேறு முறையில் இட எண்களின் கூடுதலை நான்கு மடங்காக்கி, ஒவ்வோர் இடத்திற்கும் 3 வீதம் கழிக்கவும். இட எண்களின் கூடுதல் 406. அதன் நான்கு மடங்கிலிருந்து 84-ஐக் கழித்தால் 1540.'],
      [stage([0, 1], 1, 'Find both endpoint values', 'இரு முனை உறுப்புகளையும் காண்க'), stage([2], 1, 'Use the endpoint sum formula', 'முனை உறுப்புகளின் கூடுதல் சூத்திரத்தைப் பயன்படுத்துக')]
    ),
    'c10-2-ex2-6-q4': progression(
      ['A partial sum contains every term through its index. The difference of consecutive partial sums therefore gives the new term added at the later index.', 'ஒரு பகுதிக் கூடுதலில் அதன் இட எண் வரையிலான எல்லா உறுப்புகளும் அடங்கும். எனவே அடுத்தடுத்த பகுதிக் கூடுதல்களின் வித்தியாசம் பிந்தைய இடத்தில் புதிதாகச் சேர்ந்த உறுப்பைத் தரும்.'],
      ['Subtract the formula at the previous position from the formula at the current position. A linear expression in the position has a constant difference, which proves the required arithmetic progression.', 'தற்போதைய இடத்திற்கான கூடுதல் சூத்திரத்திலிருந்து முந்தைய இடத்திற்கான சூத்திரத்தைக் கழிக்கவும். இட எண்ணில் நேரியலான கோவைக்கு வித்தியாசம் மாறாது. இது வேண்டிய கூட்டுத் தொடர்வரிசையை நிறுவுகிறது.'],
      ['Check the first term −1 and difference 4 in the sum formula. It reproduces the given expression for every positive term count, including one term.', 'முதல் உறுப்பு −1, வித்தியாசம் 4 ஆகியவற்றைக் கூடுதல் சூத்திரத்தில் பிரதியிடுக. ஓர் உறுப்பு உட்பட அனைத்து மிகை உறுப்பெண்ணிக்கைகளுக்கும் கொடுக்கப்பட்ட கோவை மீண்டும் கிடைக்கிறது.'],
      [stage([0, 1], 2, 'Recover the term from consecutive sums', 'அடுத்தடுத்த கூடுதல்களிலிருந்து உறுப்பைப் பெறுக'), stage([2], 1, 'Show the difference is constant', 'வித்தியாசம் மாறாதது எனக் காட்டுக')]
    ),
    'c10-2-ex2-6-q5': progression(
      ['Two terms are given well apart. The 104th is a hundred equal steps beyond the fourth. Their difference therefore determines the common step.', 'இடைவெளியில் தொலைவில் உள்ள இரு உறுப்புகள் கொடுக்கப்பட்டுள்ளன. 104-ஆம் உறுப்பு நான்காம் உறுப்பிலிருந்து நூறு சமப் படிகள் தொலைவில் உள்ளது. அவற்றின் வித்தியாசம் பொது படி அளவைத் தரும்.'],
      ['First find the step from those two known terms. Go three steps backward from the fourth term to get the first, then use the first term and step to find the sum through position 35.', 'முதலில் தெரிந்த இரு உறுப்புகளிலிருந்து படி அளவைக் காண்க. நான்காம் உறுப்பிலிருந்து மூன்று படிகள் பின்னோக்கிச் சென்று முதல் உறுப்பைப் பெறுக. பின் முதல் உறுப்பு, படி அளவு ஆகியவற்றைக் கொண்டு 35-ஆம் இடம் வரையிலான கூடுதலைக் காண்க.'],
      ['The first and thirty-fifth terms are −3.75 and 38.75. Their mean is 17.5, and 35 times that mean is 612.5. The fourth term is three increases from −3.75, returning to zero.', 'முதல், முப்பத்தைந்தாம் உறுப்புகள் −3.75, 38.75. அவற்றின் சராசரி 17.5. அதனை 35 ஆல் பெருக்கினால் 612.5. −3.75-இலிருந்து மூன்று முறை படி அளவைக் கூட்டினால் நான்காம் உறுப்பு பூச்சியம் கிடைக்கிறது.'],
      [stage([0], 1, 'Find the common difference', 'பொது வித்தியாசத்தைக் காண்க'), stage([1], 1, 'Recover the first term', 'முதல் உறுப்பை மீட்டெடுக்கவும்'), stage([2], 1, 'Find the 35-term sum', '35 உறுப்புகளின் கூடுதலைக் காண்க')]
    ),
    'c10-2-ex2-6-q6': progression(
      ['This sum includes every positive odd number strictly below 450. The first included number is 1 and the last is 449.', 'இக்கூடுதலில் 450-ஐ விடச் சிறிய அனைத்து மிகை ஒற்றை எண்களும் அடங்கும். முதல் உறுப்பு 1, கடைசி உறுப்பு 449.'],
      ['Count the progression with common difference 2. Then use the mean of its endpoints to compute the sum, or use the equivalent square formula for the first positive odd numbers.', 'பொது வித்தியாசம் 2 கொண்ட தொடர்வரிசையின் உறுப்புகளை எண்ணுக. பின் முனை உறுப்புகளின் சராசரியைக் கொண்டு கூடுதலைக் கணக்கிடுக. முதல் மிகை ஒற்றை எண்களுக்கான சமமான வர்க்கச் சூத்திரத்தையும் பயன்படுத்தலாம்.'],
      ['The endpoint mean is 225, and there are 225 odd integers. Their sum is therefore 225 squared, which equals 50,625.', 'முனை உறுப்புகளின் சராசரி 225. ஒற்றை முழுக்களின் எண்ணிக்கையும் 225. எனவே கூடுதல் 225-இன் வர்க்கமான 50,625.'],
      [stage([0], 1, 'Identify the starting and ending odd terms', 'முதல், கடைசி ஒற்றை உறுப்புகளைக் காண்க'), stage([1], 1, 'Count and add the odd integers', 'ஒற்றை முழுக்களை எண்ணிக் கூட்டுக')],
      {0: {math: display(String.raw`1,\ 3,\ 5,\ \dots,\ 449`, '1, 3, 5, …, 449.')}}
    ),
    'c10-2-ex2-6-q7': progression(
      ['Between the two stated bounds means starting at 603 and ending at 901. Every fourth number is divisible by 4 and must be omitted.', 'கொடுக்கப்பட்ட இரு எல்லைகளுக்கு இடையே என்பதால் 603-இல் தொடங்கி 901-இல் முடிகிறது. ஒவ்வொரு நான்காவது எண்ணும் 4 ஆல் வகுபடும். அவற்றை விலக்க வேண்டும்.'],
      ['Find the sum of every integer strictly between the endpoints. Separately sum the progression of multiples of 4, from 604 through 900. Subtract the latter sum.', 'எல்லைகளுக்கு இடையில் உள்ள எல்லா முழுக்களின் கூடுதலைக் காண்க. 604 முதல் 900 வரை உள்ள 4-இன் மடங்குகளைத் தனியாகக் கூட்டுக. பிறகு இரண்டாவது கூடுதலைக் கழிக்கவும்.'],
      ['An independent check sums the classes with residues 1, 2 and 3 modulo 4. They start at 605, 606 and 603. Their sums are 56,475, 55,648 and 56,325, giving the same 168,448.', 'தனிச் சரிபார்ப்பாக மட்டு 4-இல் மீதி 1, 2, 3 தரும் வகுப்புகளைச் சேர்க்கவும். அவை முறையே 605, 606, 603-இல் தொடங்குகின்றன. அவற்றின் கூடுதல்கள் 56,475, 55,648, 56,325. மொத்தம் அதே 168,448.'],
      [stage([0, 1], 1, 'Sum all the interior integers', 'எல்லைகளுக்கு இடையிலான முழுக்களைக் கூட்டுக'), stage([2], 1, 'Sum only the multiples of 4', '4-இன் மடங்குகளை மட்டும் கூட்டுக'), stage([3], 1, 'Subtract the excluded numbers', 'விலக்க வேண்டிய எண்களின் கூடுதலைக் கழிக்கவும்')],
      {
        0: {math: display('n=901-603+1=299', 'n = 901 − 603 + 1 = 299.')},
        1: {math: display(String.raw`\dfrac{299}{2}(603+901)=224848`, '299/2 × (603 + 901) = 224848.')},
        2: {math: display(String.raw`\begin{aligned}n_4&=\dfrac{900-604}{4}+1=75\\\dfrac{75}{2}(604+900)&=56400\end{aligned}`, 'n₄ = (900 − 604)/4 + 1 = 75. 75/2 × (604 + 900) = 56400.')},
        3: {math: display('224848-56400=168448', '224848 − 56400 = 168448.')}
      }
    ),
    'c10-2-ex2-6-q8': progression(
      ['The monthly instalments form a decreasing arithmetic progression. The cash price is paid once. The two requested amounts are the total instalments and how much that total exceeds the cash price.', 'மாதத் தவணைகள் குறையும் கூட்டுத் தொடர்வரிசையாக உள்ளன. ரொக்க விலை ஒருமுறை செலுத்தப்படுவது. மொத்தத் தவணைத் தொகையையும் அது ரொக்க விலையைவிட எவ்வளவு அதிகம் என்பதையும் காண வேண்டும்.'],
      ['Use the first instalment, the decrease of 50 and the ten-month count to add the instalments. Subtract the cash price only after finding that total.', 'முதல் தவணை, 50 என்ற குறைவு, பத்து மாதங்கள் ஆகியவற்றைக் கொண்டு தவணைகளைக் கூட்டுக. மொத்தத் தொகையைக் கண்ட பிறகே ரொக்க விலையைக் கழிக்கவும்.'],
      ['The last payment is ₹4,350, and the first and last average to ₹4,575. Ten payments with that average total ₹45,750. The difference from ₹40,000 is ₹5,750.', 'கடைசித் தவணை ₹4,350. முதல், கடைசித் தவணைகளின் சராசரி ₹4,575. அந்தச் சராசரியுள்ள பத்துத் தவணைகளின் மொத்தம் ₹45,750. ₹40,000 உடன் உள்ள வித்தியாசம் ₹5,750.'],
      [stage([0, 1], 1, '(i) Add the ten instalments', '(i) பத்துத் தவணைகளைக் கூட்டுக'), stage([2], 1, '(ii) Find the additional cost', '(ii) கூடுதல் செலவைக் காண்க')],
      {
        0: {math: display(String.raw`4800,\ 4750,\ 4700,\ \dots\qquad d=-50`, '4800, 4750, 4700, … . d = −50.')},
        2: {math: display('45750-40000=5750', '45750 − 40000 = 5750.')}
      }
    ),
    'c10-2-ex2-6-q9': progression(
      ['Each monthly payment rises by ₹300. The cumulative paid amount must reach ₹65,000, so the unknown is the count of full monthly payments.', 'ஒவ்வொரு மாதக் கடன் செலுத்துதலும் ₹300 அதிகரிக்கிறது. இதுவரை செலுத்திய மொத்தம் ₹65,000-ஐ அடைய வேண்டும். ஆகவே முழு மாதத் தவணைகளின் எண்ணிக்கை தெரியாதது.'],
      ['Write the sum of the first n payments, set it equal to the loan amount and multiply to clear the fraction. Solve for the positive whole-number payment count.', 'முதல் n தவணைகளின் கூடுதலை எழுதிக் கடன் தொகைக்குச் சமமாக்குக. பின்னத்தை நீக்கப் பெருக்கவும். மிகை முழுத் தவணை எண்ணிக்கைக்குச் சமன்பாட்டைத் தீர்க்கவும்.'],
      ['The twentieth payment is ₹6,100. Its mean with the first payment is ₹3,250, giving ₹65,000 over 20 payments. With the last payment omitted, the balance would still be ₹6,100.', 'இருபதாவது தவணை ₹6,100. முதல் தவணையுடன் அதன் சராசரி ₹3,250. இருபது தவணைகளின் மொத்தம் ₹65,000. கடைசித் தவணையைச் செலுத்தாவிட்டால் ₹6,100 கடன் எஞ்சும்.'],
      [stage([0], 1, 'Model the total repayment', 'மொத்தக் கடன் செலுத்துதலைச் சமன்பாடாக அமைக்கவும்'), stage([1, 2], 2, 'Solve and check the payment count', 'தவணைகளின் எண்ணிக்கையைக் கண்டு சரிபார்க்கவும்')]
    ),
    'c10-2-ex2-6-q10': progression(
      ['The bottom is step 1 and the top is step 30. Successive steps use two fewer bricks, so the common difference is −2.', 'கீழ்ப்படி முதல் படி. மேலே உள்ளது முப்பதாம் படி. ஒவ்வோர் அடுத்த படிக்கும் இரண்டு செங்கற்கள் குறைவாகத் தேவை. எனவே பொது வித்தியாசம் −2.'],
      ['Move twenty-nine changes from the bottom to find the top count. Then combine the top and bottom counts to compute the average and multiply by 30 to find the full brick count.', 'கீழ்ப்படியிலிருந்து இருபத்தொன்பது மாற்றங்கள் சென்று மேல்படியின் எண்ணிக்கையைக் காண்க. பின் மேல்படி, கீழ்ப்படி எண்ணிக்கைகளின் சராசரியைக் கொண்டு 30 ஆல் பெருக்கி முழுச் செங்கல் எண்ணிக்கையைக் காண்க.'],
      ['Pair the bottom and top step, then the second from bottom and second from top. Each of the fifteen pairs uses 142 bricks. Those pairs account for all 2,130 bricks.', 'கீழ்ப்படியையும் மேல்படியையும் இணைக்கவும். அடுத்து இரு முனைகளிலிருந்தும் இரண்டாம் படிகளை இணைக்கவும். பதினைந்து சோடிகளிலும் ஒவ்வொரு சோடிக்கும் 142 செங்கற்கள். அனைத்து சோடிகளும் மொத்தம் 2,130 செங்கற்களைத் தருகின்றன.'],
      [stage([0], 1, '(i) Count the top step’s bricks', '(i) மேல்படிக்கு வேண்டிய செங்கற்களை எண்ணுக'), stage([1], 1, '(ii) Count all the bricks', '(ii) மொத்தச் செங்கற்களின் எண்ணிக்கையைக் காண்க')],
      {0: {math: display(String.raw`a_{30}=100+29(-2)=42`, 'a₃₀ = 100 + 29(−2) = 42.')}}
    ),
    'c10-2-ex2-6-q11': progression(
      ['There are m distinct progressions with n terms each. The index k tells which progression is being summed. Both its starting term and its step depend on k.', 'தலா n உறுப்புகள் கொண்ட m வெவ்வேறு கூட்டுத் தொடர்வரிசைகள் உள்ளன. எந்தத் தொடர்வரிசையின் கூடுதலைக் காண்கிறோம் என்பதை இட எண் k காட்டுகிறது. அதன் முதல் உறுப்பும் படி அளவும் k-ஐப் பொறுத்தவை.'],
      ['Use the n-term sum formula for the kth progression and collect terms involving k. The result is linear in k, so the m sums themselves form an arithmetic progression. Sum their two endpoints by the same formula.', 'k-ஆம் தொடர்வரிசைக்கு n உறுப்புகளின் கூடுதல் சூத்திரத்தைப் பயன்படுத்தி k உள்ள உறுப்புகளை ஒன்று சேர்க்கவும். விடை k-இல் நேரியல். எனவே m கூடுதல்களும் ஒரு கூட்டுத் தொடர்வரிசையாக அமைகின்றன. அதன் முனை உறுப்புகளைப் பயன்படுத்தி அதே முறையில் கூட்டுக.'],
      ['As a second check, sum the first terms over all progressions and sum their differences separately. The first-term sum is half of m times its successor. The difference sum is m squared. Weight those sums by the n terms and the total of the step counts, and the same closed form follows.', 'வேறு ஒரு சரிபார்ப்பாக, எல்லாத் தொடர்வரிசைகளின் முதல் உறுப்புகளையும் பொது வித்தியாசங்களையும் தனித்தனியாகக் கூட்டுக. முதல் உறுப்புகளின் கூடுதல் m-ஐ அதன் அடுத்த எண்ணால் பெருக்கிக் கிடைத்ததன் பாதி. பொது வித்தியாசங்களின் கூடுதல் m-இன் வர்க்கம். முதல் கூடுதலை n ஆலும் இரண்டாவதைப் படி எண்ணிக்கைகளின் கூடுதலாலும் பெருக்கிக் கூட்டினால் அதே இறுதிச் சூத்திரம் கிடைக்கும்.'],
      [stage([0], 2, 'Find the sum of the kth progression', 'k-ஆம் தொடர்வரிசையின் கூடுதலைக் காண்க'), stage([1], 1, 'Find the first and last of those sums', 'அந்தக் கூடுதல்களின் முதல், கடைசி உறுப்புகளைக் காண்க'), stage([2], 2, 'Sum the progression of sums', 'கூடுதல்களின் தொடர்வரிசையைக் கூட்டுக')]
    ),
    'c10-2-ex2-6-q12': progression(
      ['All terms have the same denominator, which must be nonzero. The numerators increase by a fixed expression, so the fractions form an arithmetic progression.', 'அனைத்து உறுப்புகளுக்கும் ஒரே பகுதி உள்ளது. அது பூச்சியமற்றதாக இருக்க வேண்டும். தொகுதிகள் ஒரு நிலையான கோவையால் அதிகரிப்பதால் பின்னங்கள் கூட்டுத் தொடர்வரிசையாக அமைகின்றன.'],
      ['Keep the common denominator and subtract successive numerators to get the step. Insert that step and the first fraction into the twelve-term sum formula, then collect the coefficients of a and b.', 'பொதுப் பகுதியை வைத்துக்கொண்டு அடுத்தடுத்த தொகுதிகளைக் கழித்துப் படி அளவைக் காண்க. அந்தப் படியையும் முதல் பின்னத்தையும் பன்னிரண்டு உறுப்புகளின் கூடுதல் சூத்திரத்தில் பிரதியிட்டு a, b ஆகியவற்றின் கெழுக்களை ஒன்று சேர்க்கவும்.'],
      ['The coefficients of a are the first 12 positive odd numbers and sum to 144. The coefficients subtracted with b are the first 12 positive integers and sum to 78. These give the same numerator after expanding the factored answer.', 'a-இன் கெழுக்கள் முதல் 12 மிகை ஒற்றை எண்கள். அவற்றின் கூடுதல் 144. b-உடன் கழிக்கப்படும் கெழுக்கள் முதல் 12 மிகை முழுக்கள். அவற்றின் கூடுதல் 78. காரணிப்படுத்திய விடையை விரித்தால் இதே தொகுதி கிடைக்கும்.'],
      [stage([0], 1, 'Identify the first term and difference', 'முதல் உறுப்பையும் பொது வித்தியாசத்தையும் காண்க'), stage([1, 2], 2, 'Sum twelve terms with the common denominator', 'பொதுப் பகுதியுடன் பன்னிரண்டு உறுப்புகளைக் கூட்டுக')],
      {
        0: {
          math: display(String.raw`\begin{aligned}a+b&\ne0\\T_1&=\dfrac{a-b}{a+b}\\d&=\dfrac{(3a-2b)-(a-b)}{a+b}=\dfrac{2a-b}{a+b}\end{aligned}`, 'a + b ≠ 0. T₁ = (a − b)/(a + b). d = (2a − b)/(a + b).')
        }
      }
    ),
    'c10-2-ex2-7-q1-i': progression(
      ['The question tests whether each term has the same multiplier to reach its successor. The given numbers all increase, but the multiplier matters more than the increase.', 'ஒவ்வோர் உறுப்பிலிருந்தும் அடுத்த உறுப்பைப் பெற ஒரே பெருக்கி பயன்படுகிறதா என்று வினா கேட்கிறது. கொடுக்கப்பட்ட எண்கள் அதிகரிக்கின்றன. அதிகரிக்கும் அளவை விடப் பெருக்கி முக்கியம்.'],
      ['Divide each displayed term after the first by the term before it. Test whether all three quotients agree.', 'முதல் உறுப்பைத் தவிர மற்ற காட்டப்பட்ட ஒவ்வோர் உறுப்பையும் அதற்கு முந்தைய உறுப்பால் வகுக்கவும். மூன்று ஈவுகளும் சமமா எனச் சோதிக்கவும்.'],
      ['Starting with 3 and multiplying by 3 repeatedly gives 9, 27 and 81. The same rule reproduces each displayed term.', '3-இல் தொடங்கி மீண்டும் மீண்டும் 3 ஆல் பெருக்கினால் 9, 27, 81 கிடைக்கும். அதே விதி காட்டப்பட்ட ஒவ்வோர் உறுப்பையும் தருகிறது.'],
      [stage([0, 1], 1, 'Compare the consecutive ratios', 'அடுத்தடுத்த விகிதங்களை ஒப்பிடுக'), stage([2], 1, 'State the common multiplier', 'பொதுப் பெருக்கியைக் குறிப்பிடுக')],
      {
        0: {math: display(String.raw`r=\dfrac{t_{n+1}}{t_n}`, 'r = tₙ₊₁/tₙ.')},
        1: {math: display(String.raw`\dfrac93=\dfrac{27}9=\dfrac{81}{27}=3`, '9/3 = 27/9 = 81/27 = 3.')},
        2: {math: display('r=3', 'r = 3.')}
      }
    ),
    'c10-2-ex2-7-q1-ii': progression(
      ['Repeating the digit 4 gives visually similar numbers. A geometric progression requires that the multiplicative change be exactly the same, even when the terms look alike.', '4 என்ற இலக்கத்தைத் திரும்பத் திரும்ப எழுதுவதால் ஒரே மாதிரி தோன்றும் எண்கள் கிடைக்கின்றன. பெருக்குத் தொடர்வரிசையில் தோற்றம் அல்ல, பெருக்கல் மாற்றம் துல்லியமாகச் சமமாக இருக்க வேண்டும்.'],
      ['Compute the first two ratios and check equality by cross-multiplication. Because all terms are nonzero, unequal ratios disprove a common multiplier immediately.', 'முதல் இரு விகிதங்களைக் கண்டு குறுக்குப் பெருக்கலால் சமமா எனச் சோதிக்கவும். உறுப்புகள் பூச்சியமற்றவை என்பதால் விகிதங்கள் சமமில்லாவிட்டால் பொதுப் பெருக்கி இல்லை என நேரடியாகத் தெரியும்.'],
      ['The first multiplier is 11. Applying it to 44 would produce 484, which differs from 444, so that proposed multiplier fails the third term.', 'முதல் பெருக்கி 11. 44-ஐ அதனால் பெருக்கினால் 484 கிடைக்கும். அது 444-லிருந்து வேறுபடுவதால் மூன்றாம் உறுப்பில் அந்தப் பெருக்கி பொருந்தவில்லை.'],
      [stage([0, 1], 1, 'Find the first two ratios', 'முதல் இரு விகிதங்களைக் காண்க'), stage([2], 1, 'Show the ratios are unequal', 'விகிதங்கள் சமமில்லை எனக் காட்டுக')],
      {
        0: {math: display(String.raw`\dfrac{44}{4}=11`, '44/4 = 11.')},
        1: {math: display(String.raw`\dfrac{444}{44}=\dfrac{111}{11}`, '444/44 = 111/11.')},
        2: {math: display(String.raw`11\ne\dfrac{111}{11}`, '11 ≠ 111/11.')}
      }
    ),
    'c10-2-ex2-7-q1-iii': progression(
      ['Each term is a decimal with the same nonzero digit shifted a place. The test for geometric progression is the ratio between neighbors.', 'ஒவ்வோர் உறுப்பிலும் அதே பூச்சியமற்ற இலக்கம் ஒரு இடம் நகர்ந்துள்ளது. பெருக்குத் தொடர்வரிசைக்கான சோதனை அடுத்தடுத்த உறுப்புகளின் விகிதம்.'],
      ['Divide each term by its predecessor. Moving the digit one place to the right makes the value one-tenth as large.', 'ஒவ்வோர் உறுப்பையும் முந்தைய உறுப்பால் வகுக்கவும். இலக்கம் ஒரு இடம் வலப்புறம் நகர்ந்தால் மதிப்பு பத்தில் ஒரு பங்காகும்.'],
      ['Working backward, 0.005 multiplied by 10 gives 0.05 and another multiplication by 10 gives 0.5. Both reverse changes confirm the one-tenth forward multiplier.', 'பின்னோக்கிக் கணக்கிட்டால் 0.005-ஐ 10 ஆல் பெருக்க 0.05 கிடைக்கும். மீண்டும் 10 ஆல் பெருக்க 0.5 கிடைக்கும். இரு பின்னோக்கி மாற்றங்களும் முன்னோக்கிப் பெருக்கி பத்தில் ஒன்று என்பதை உறுதிப்படுத்துகின்றன.'],
      [stage([0, 1, 2], 2, 'Compare decimal ratios and conclude', 'தசம விகிதங்களை ஒப்பிட்டு முடிவு செய்க')],
      {
        0: {math: display(String.raw`\dfrac{0.05}{0.5}=0.1`, '0.05/0.5 = 0.1.')},
        1: {math: display(String.raw`\dfrac{0.005}{0.05}=0.1`, '0.005/0.05 = 0.1.')},
        2: {math: display(String.raw`r=0.1=\dfrac1{10}`, 'r = 0.1 = 1/10.')}
      }
    ),
    'c10-2-ex2-7-q1-iv': progression(
      ['The numerators are all 1, while the denominators double. Determine how doubling a denominator changes the fraction’s value.', 'அனைத்துத் தொகுதிகளும் 1. பகுதிகள் இருமடங்காகின்றன. பகுதியை இருமடங்காக்கும்போது பின்னத்தின் மதிப்பு எவ்வாறு மாறுகிறது என்று காண்க.'],
      ['For each pair divide the later fraction by the earlier. Use the reciprocal of the earlier fraction to carry out each division.', 'ஒவ்வொரு சோடியிலும் பின்னர் வரும் பின்னத்தை முந்தைய பின்னத்தால் வகுக்கவும். ஒவ்வொரு வகுத்தலுக்கும் முந்தைய பின்னத்தின் தலைகீழியைப் பயன்படுத்துக.'],
      ['Dividing each term’s value by 2 produces the next written term. This is exactly multiplication by one-half, so the same action repeats.', 'ஒவ்வோர் உறுப்பையும் 2 ஆல் வகுத்தால் அடுத்துக் காட்டிய உறுப்பு கிடைக்கிறது. இது அரையால் பெருக்குவதற்குச் சமம். அதே செயல் மீண்டும் நிகழ்கிறது.'],
      [stage([0, 1, 2], 2, 'Compare the two fraction ratios', 'இரு பின்ன விகிதங்களையும் ஒப்பிடுக')],
      {
        0: {math: display(String.raw`\dfrac16\div\dfrac13=\dfrac16\times3=\dfrac12`, '(1/6) ÷ (1/3) = 1/2.')},
        1: {math: display(String.raw`\dfrac1{12}\div\dfrac16=\dfrac1{12}\times6=\dfrac12`, '(1/12) ÷ (1/6) = 1/2.')},
        2: {math: display(String.raw`r=\dfrac12`, 'r = 1/2.')}
      }
    ),
    'c10-2-ex2-7-q1-v': progression(
      ['The signs alternate. A negative common ratio can generate alternating signs, so this alone does not rule out a geometric progression.', 'குறிகள் மாறி மாறி வருகின்றன. எதிர்மப் பொது விகிதம் குறிகளை மாறச் செய்யும். எனவே குறி மாற்றம் மட்டும் பெருக்குத் தொடர்வரிசையை விலக்காது.'],
      ['Divide neighboring terms in next-to-previous order. Include the negative signs when checking whether the multiplier is constant.', 'அடுத்தடுத்த உறுப்புகளில் அடுத்ததை முந்தையதால் வகுக்கவும். பெருக்கி மாறாமல் உள்ளதா என்று சோதிக்கும்போது எதிர்க்குறிகளையும் கணக்கில் கொள்ளவும்.'],
      ['The magnitudes are successive powers of 5 from 1. Each step multiplies the magnitude by 5 and reverses the sign, which is the effect of multiplying by −5.', 'அளவுகள் 1-இலிருந்து தொடங்கும் 5-இன் அடுத்தடுத்த அடுக்குகள். ஒவ்வொரு படியிலும் அளவு 5 மடங்காகிக் குறி மாறுகிறது. அதுவே −5 ஆல் பெருக்குவதன் விளைவு.'],
      [stage([0, 1], 1, 'Compare the signed quotients', 'குறியுள்ள ஈவுகளை ஒப்பிடுக'), stage([2], 1, 'Identify the negative ratio', 'எதிர்மப் பொது விகிதத்தைக் காண்க')]
    ),
    'c10-2-ex2-7-q1-vi': progression(
      ['The first changes look like repeated halving. Check every displayed change, including the move from 30 to 18.', 'முதல் மாற்றங்கள் மீண்டும் மீண்டும் பாதியாக்குவது போலத் தோன்றுகின்றன. 30-இலிருந்து 18-க்கு மாறுவதையும் சேர்த்துக் காட்டப்பட்ட எல்லா மாற்றங்களையும் சோதிக்கவும்.'],
      ['Compare the first two fractions with the ratio of the fourth term to the third. A geometric progression may not switch its multiplier partway through.', 'முதல் இரு விகிதங்களையும் நான்காம் உறுப்புக்கும் மூன்றாம் உறுப்புக்கும் உள்ள விகிதத்துடன் ஒப்பிடுக. பெருக்குத் தொடர்வரிசையில் பெருக்கி பாதியில் மாற முடியாது.'],
      ['Keeping the first multiplier would give a fourth term of 15. The actual fourth term 18 proves the multiplier changes.', 'முதல் பெருக்கியைத் தொடர்ந்து பயன்படுத்தினால் நான்காம் உறுப்பு 15. கொடுக்கப்பட்ட நான்காம் உறுப்பு 18 என்பதால் பெருக்கி மாறுகிறது.'],
      [stage([0, 1], 1, 'Calculate each displayed ratio', 'காட்டப்பட்ட ஒவ்வொரு விகிதத்தையும் காண்க'), stage([2], 1, 'Show the final ratio changes', 'கடைசி விகிதம் மாறுகிறது எனக் காட்டுக')],
      {
        0: {math: display(String.raw`\dfrac{60}{120}=\dfrac{30}{60}=\dfrac12`, '60/120 = 30/60 = 1/2.')},
        1: {math: display(String.raw`\dfrac{18}{30}=\dfrac35`, '18/30 = 3/5.')},
        2: {math: display(String.raw`\dfrac12\ne\dfrac35`, '1/2 ≠ 3/5.')}
      }
    ),
    'c10-2-ex2-7-q1-vii': progression(
      ['The sequence decreases toward zero and all displayed terms are positive. Test whether the last fraction follows the same multiplication rule as the integer terms.', 'உறுப்புகள் பூச்சியத்தை நோக்கிக் குறைகின்றன. காட்டப்பட்ட அனைத்தும் மிகையானவை. கடைசிப் பின்னமும் முழு உறுப்புகளுக்குப் பொருந்திய அதே பெருக்கல் விதியைப் பின்பற்றுகிறதா எனச் சோதிக்கவும்.'],
      ['Divide each term by the one before it. Because one-quarter of 4 is 1 and one-quarter of 1 is one-quarter, check the first change against those two.', 'ஒவ்வோர் உறுப்பையும் அதற்கு முந்தைய உறுப்பால் வகுக்கவும். 4-இன் நான்கில் ஒரு பங்கு 1, 1-இன் நான்கில் ஒரு பங்கு நான்கில் ஒன்று. முதல் மாற்றத்தையும் அவற்றுடன் ஒப்பிடுக.'],
      ['From the last written term, multiplying by 4 three times in reverse gives 1, 4 and 16. The forward rule is one-quarter at every shown step.', 'கடைசிக் கொடுக்கப்பட்ட உறுப்பிலிருந்து பின்னோக்கி மூன்று முறை 4 ஆல் பெருக்கினால் 1, 4, 16 கிடைக்கும். காட்டப்பட்ட ஒவ்வொரு முன்னோக்கிப் படியிலும் பெருக்கி நான்கில் ஒன்று.'],
      [stage([0, 1], 1, 'Compare all neighboring ratios', 'அடுத்தடுத்த விகிதங்கள் அனைத்தையும் ஒப்பிடுக'), stage([2], 1, 'State the quarter multiplier', 'நான்கில் ஒன்று என்ற பெருக்கியைக் குறிப்பிடுக')]
    ),
    'c10-2-ex2-7-q2': progression(
      ['Three separate geometric progressions are given. The first term is supplied, and the common ratio determines the next two terms independently for each part.', 'மூன்று தனித்தனி பெருக்குத் தொடர்வரிசைகள் கொடுக்கப்பட்டுள்ளன. முதல் உறுப்பு தெரியும். ஒவ்வொரு பகுதிக்கும் அதன் பொது விகிதமே அடுத்த இரு உறுப்புகளைத் தனியாகத் தீர்மானிக்கிறது.'],
      ['Write the starting term, then multiply by the stated ratio twice. This applies to an integer multiplier, a square-root multiplier and a fractional multiplier in the three parts.', 'தொடக்க உறுப்பை எழுதி, கூறப்பட்ட பொது விகிதத்தால் இருமுறை பெருக்குக. மூன்று பகுதிகளிலும் முறையே முழு எண் பெருக்கி, வர்க்கமூலப் பெருக்கி, பின்னப் பெருக்கி ஆகியவற்றுக்கு இதே முறை பொருந்தும்.'],
      ['The successive ratios of 6, 18 and 54 are both 3. Dividing 2 by the square root of 2 gives the square root of 2, as does dividing twice that root by 2. The last two ratios, 400 over 1000 and 160 over 400, are both two-fifths.', '6, 18, 54 ஆகியவற்றின் அடுத்தடுத்த விகிதங்கள் இரண்டும் 3. 2-ஐ அதன் வர்க்கமூலத்தால் வகுத்தாலும் அந்த வர்க்கமூலத்தின் இருமடங்கை 2 ஆல் வகுத்தாலும் 2-இன் வர்க்கமூலம் கிடைக்கும். 400-ஐ 1000 ஆல் வகுத்த விகிதமும் 160-ஐ 400 ஆல் வகுத்த விகிதமும் ஐந்தில் இரண்டு பங்கு.'],
      [stage([0], 1, 'Write the rule for the first three terms', 'முதல் மூன்று உறுப்புகளுக்கான விதியை எழுதுக'), stage([1], 1, 'Apply the integer and square-root ratios', 'முழு எண் மற்றும் வர்க்கமூல விகிதங்களைப் பயன்படுத்துக'), stage([2], 1, 'Apply the fractional ratio', 'பின்ன விகிதத்தைப் பயன்படுத்துக')]
    ),
    'c10-2-ex2-7-q2-ii': progression(
      ['Both the first term and the multiplying ratio are the square root of 2. The second term squares that root, and the third adds one more copy as a factor.', 'முதல் உறுப்பும் பொது விகிதமும் 2-இன் வர்க்கமூலம். இரண்டாம் உறுப்பு அந்த வர்க்கமூலத்தின் வர்க்கம். மூன்றாம் உறுப்பில் அதே வர்க்கமூலம் மேலும் ஒரு காரணியாகச் சேர்கிறது.'],
      ['Start with the root. Multiply by the root once to get 2, then multiply by it again to obtain twice the root.', 'வர்க்கமூலத்திலிருந்து தொடங்குக. அதனால் ஒருமுறை பெருக்கினால் 2. மீண்டும் அதே வர்க்கமூலத்தால் பெருக்கினால் அதன் இருமடங்கு கிடைக்கும்.'],
      ['The second term 2 is positive and its square is 4. The product of the first and third terms is also 4, so the three nonzero terms meet the geometric condition.', 'இரண்டாம் உறுப்பு 2 மிகையானது. அதன் வர்க்கம் 4. முதல், மூன்றாம் உறுப்புகளின் பெருக்கற்பலனும் 4. எனவே மூன்று பூச்சியமற்ற உறுப்புகளும் பெருக்குத் தொடர்வரிசை நிபந்தனையை நிறைவு செய்கின்றன.'],
      [stage([0, 1, 2], 2, 'Evaluate the successive root products', 'அடுத்தடுத்த வர்க்கமூலப் பெருக்கல்களைக் காண்க')]
    ),
    'c10-2-ex2-7-q3': {
      ...progression(
        ['The positive terms shrink by a constant multiplicative factor. The seventh term lies six multiplications beyond the first term.', 'மிகை உறுப்புகள் மாறாத பெருக்கல் காரணியால் குறைகின்றன. ஏழாம் உறுப்பு முதல் உறுப்பிலிருந்து ஆறு பெருக்கல்கள் தொலைவில் உள்ளது.'],
        ['Find the common ratio by dividing 243 by 729. Multiply the first term by six copies of that ratio to move to the requested position.', '243-ஐ 729 ஆல் வகுத்துப் பொது விகிதத்தைக் காண்க. வேண்டிய இடத்தை அடைய முதல் உறுப்பை அந்த விகிதத்தால் ஆறு முறை பெருக்கவும்.'],
        ['Since 729 is three to the sixth power, dividing by 3 at each move lowers that exponent by one. After six moves the value becomes one.', '729 என்பது 3-இன் ஆறாம் அடுக்கு. ஒவ்வொரு படியிலும் 3 ஆல் வகுத்தால் அடுக்குக்குறி ஒன்று குறையும். ஆறு படிகளுக்குப் பிறகு மதிப்பு ஒன்று.'],
        [stage([0], 1, 'Find the common ratio', 'பொது விகிதத்தைக் காண்க'), stage([1], 1, 'Evaluate the seventh term', 'ஏழாம் உறுப்பைக் காண்க')],
        {0: {math: display(String.raw`a=729,\quad r=\dfrac{243}{729}=\dfrac13`, 'a = 729. r = 243/729 = 1/3.')}}
      ),
      historicalMarks: 2
    },
    'c10-2-ex2-7-q4': {
      ...progression(
        ['The three algebraic expressions are ordered. To be a geometric progression, the middle term squared must equal the product of its neighbors. Check the solved terms are nonzero so the ratio is defined.', 'மூன்று இயற்கணிதக் கோவைகளும் வரிசையில் உள்ளன. பெருக்குத் தொடர்வரிசையாக அமைய, நடு உறுப்பின் வர்க்கம் அடுத்துள்ள இரு உறுப்புகளின் பெருக்கற்பலனுக்குச் சமமாக வேண்டும். தீர்த்த பின் விகிதம் வரையறுக்க உறுப்புகள் பூச்சியமற்றவை எனச் சோதிக்கவும்.'],
        ['Form that square-and-product equation and expand each side. The squared-variable terms cancel, leaving a linear equation. Then check both ratios for its solution.', 'வர்க்கம், பெருக்கற்பலன் உள்ள சமன்பாட்டை அமைத்து இருபுறமும் விரிக்கவும். மாறியின் வர்க்க உறுப்புகள் நீங்கி நேரியல் சமன்பாடு கிடைக்கும். அதன் தீர்வுக்கு இரு விகிதங்களையும் சரிபார்க்கவும்.'],
        ['Substituting −18 gives −12, −6 and −3. Moving from either term to the next halves its magnitude and preserves its sign, so both ratios are one-half.', '−18-ஐப் பிரதியிட்டால் −12, −6, −3. எந்த உறுப்பிலிருந்தும் அடுத்ததற்குச் செல்ல அதன் அளவு அரையாகிறது; குறி மாறாது. எனவே இரு விகிதங்களும் அரை.'],
        [stage([0], 1, 'Use the three-term geometric condition', 'மூன்று உறுப்புகளுக்கான பெருக்குத் தொடர் நிபந்தனையைப் பயன்படுத்துக'), stage([1, 2], 1, 'Solve for x and check its ratios', 'x-ஐக் கண்டு விகிதங்களைச் சரிபார்க்கவும்')],
        {2: {math: display(String.raw`(-12,-6,-3),\quad \dfrac{-6}{-12}=\dfrac{-3}{-6}=\dfrac12`, '−12, −6, −3. Both ratios equal 1/2.')}}
      ),
      historicalMarks: 2
    },
    'c10-2-ex2-7-q5': progression(
      ['The end value of each progression is given, but the number of terms is not. One progression doubles and the other divides by 3 at each step.', 'இரு பெருக்குத் தொடர்வரிசைகளிலும் கடைசி உறுப்பு தெரியும். உறுப்புகளின் எண்ணிக்கை தெரியாது. ஒன்று ஒவ்வொரு படியிலும் இருமடங்காகிறது. மற்றொன்று 3 ஆல் வகுக்கப்படுகிறது.'],
      ['Rewrite the first progression as powers of 2 and the second as inverse powers of 3. Track the starting exponent before converting the final exponent to a position.', 'முதல் தொடர்வரிசையை 2-இன் அடுக்குகளாகவும் இரண்டாவதை 3-இன் எதிர்ம அடுக்குகளாகவும் எழுதுக. இறுதி அடுக்குக்குறியை இட எண்ணாக மாற்றுவதற்கு முன் தொடக்க அடுக்குக்குறியைக் கவனிக்கவும்.'],
      ['The exponents 2 through 13 inclusive contain twelve positions. The second progression starts with denominator 3 raised to one and ends with denominator 3 raised to seven, giving seven positions.', '2 முதல் 13 வரையிலான அடுக்குக்குறிகள் முனைகளையும் சேர்த்துப் பன்னிரண்டு இடங்கள். இரண்டாம் தொடர்வரிசை 3-இன் முதல் அடுக்கைப் பகுதியாகக் கொண்டு தொடங்கி அதன் ஏழாம் அடுக்கில் முடிகிறது. எனவே ஏழு இடங்கள்.'],
      [stage([0], 1, '(i) Count the powers of 2', '(i) 2-இன் அடுக்குகளை எண்ணுக'), stage([1], 1, '(ii) Count the inverse powers of 3', '(ii) 3-இன் எதிர்ம அடுக்குகளை எண்ணுக')]
    ),
    'c10-2-ex2-7-q6': progression(
      ['The sixth and ninth terms are three positions apart. The twelfth is again three positions beyond the ninth. Equal jumps in a geometric progression multiply by equal powers of its common ratio.', 'ஆறாம், ஒன்பதாம் உறுப்புகள் மூன்று இடங்கள் தொலைவில் உள்ளன. பன்னிரண்டாம் உறுப்பு ஒன்பதாமதிலிருந்து மேலும் மூன்று இடங்கள் தொலைவில் உள்ளது. பெருக்குத் தொடர்வரிசையில் சம இடத் தாவல்கள் பொது விகிதத்தின் சம அடுக்குகளால் பெருக்குகின்றன.'],
      ['Divide the ninth term by the sixth to find the multiplier for a three-position jump. Apply that multiplier to the ninth term without needing the first term.', 'மூன்று இடத் தாவலின் பெருக்கியைக் காண ஒன்பதாம் உறுப்பை ஆறாமதால் வகுக்கவும். முதல் உறுப்பு தேவையின்றி அதே பெருக்கியை ஒன்பதாம் உறுப்பிற்குப் பயன்படுத்தவும்.'],
      ['Every three-place jump here multiplies by 27. Dividing 885,735 twice by 27 gives 32,805 and then 1,215, returning to both known terms.', 'இங்கு ஒவ்வொரு மூன்று இடத் தாவலும் 27 ஆல் பெருக்குகிறது. 885,735-ஐ 27 ஆல் இருமுறை வகுக்கும்போது 32,805, பின் 1,215 கிடைக்கின்றன. கொடுக்கப்பட்ட இரு உறுப்புகளும் மீண்டும் கிடைக்கின்றன.'],
      [stage([0], 1, 'Find the three-position multiplier', 'மூன்று இடத் தாவலின் பெருக்கியைக் காண்க'), stage([1], 1, 'Apply it from the ninth term', 'ஒன்பதாம் உறுப்பிலிருந்து அதைப் பயன்படுத்துக')]
    ),
    'c10-2-ex2-7-q7': progression(
      ['The eighth term is supplied and the tenth is requested. There are two forward steps, and each step doubles the current value.', 'எட்டாம் உறுப்பு கொடுக்கப்பட்டுள்ளது. பத்தாம் உறுப்பு தேவை. முன்னோக்கி இரண்டு படிகள் உள்ளன. ஒவ்வொரு படியும் தற்போதைய மதிப்பை இருமடங்காக்குகிறது.'],
      ['Multiply the eighth term by 2 for the ninth term, then by 2 again for the tenth. Combining the two steps multiplies by the square of the ratio.', 'எட்டாம் உறுப்பை 2 ஆல் பெருக்கி ஒன்பதாம் உறுப்பைப் பெறுக. மீண்டும் 2 ஆல் பெருக்கிப் பத்தாம் உறுப்பைப் பெறுக. இரு படிகளும் சேர்ந்து பொது விகிதத்தின் வர்க்கத்தால் பெருக்குகின்றன.'],
      ['Halving 3072 first gives 1536, then halving again gives the stated eighth term 768.', '3072-ஐப் பாதியாக்கினால் 1536. மீண்டும் பாதியாக்கினால் கொடுக்கப்பட்ட எட்டாம் உறுப்பு 768 கிடைக்கும்.'],
      [stage([0], 1, 'Count the geometric steps', 'பெருக்கல் படிகளை எண்ணுக'), stage([1], 1, 'Calculate the tenth term', 'பத்தாம் உறுப்பைக் காண்க')]
    ),
    'c10-2-ex2-7-q8': progression(
      ['The exponents are equally spaced because they are in arithmetic progression. The question asks about the ratios of their powers of 3, which are positive.', 'அடுக்குக்குறிகள் கூட்டுத் தொடர்வரிசையில் இருப்பதால் சம இடைவெளி கொண்டவை. அவற்றின் 3-இன் அடுக்குகள் மிகையானவை. அடுத்தடுத்த அடுக்கு மதிப்புகளின் விகிதங்களைப் பற்றியே வினா கேட்கிறது.'],
      ['Using the arithmetic condition, equate twice the middle exponent with the sum of the outer exponents. The exponent laws then give the geometric condition on the three powers.', 'கூட்டுத் தொடர்வரிசை நிபந்தனையின்படி நடு அடுக்குக்குறியின் இருமடங்கை முனை அடுக்குக்குறிகளின் கூடுதலுக்குச் சமமாக்குக. அடுக்கு விதிகள் மூலம் மூன்று அடுக்குகளுக்கான பெருக்குத் தொடர் நிபந்தனை கிடைக்கும்.'],
      ['Independently divide neighboring powers of 3. The quotients have exponents b minus a and c minus b, which are equal because of the constant arithmetic difference.', 'தனியாகச் சரிபார்க்க 3-இன் அடுத்தடுத்த அடுக்குகளை வகுக்கவும். ஈவுகளின் அடுக்குக்குறிகள் b-இலிருந்து a-ஐக் கழித்த மதிப்பும் c-இலிருந்து b-ஐக் கழித்த மதிப்பும் ஆகும். பொது வித்தியாசம் மாறாததால் இரண்டும் சமம்.'],
      [stage([0], 1, 'Use the condition on the exponents', 'அடுக்குக்குறிகளுக்கான நிபந்தனையைப் பயன்படுத்துக'), stage([1, 2], 1, 'Prove the condition on the powers', 'அடுக்குகளுக்கான நிபந்தனையை நிறுவுக')],
      {
        0: {math: display('2b=a+c', '2b = a + c.')},
        1: {math: display(String.raw`3^{2b}=3^{a+c}=3^a\times3^c`, '3²ᵇ = 3ᵃ⁺ᶜ = 3ᵃ × 3ᶜ.')},
        2: {math: display(String.raw`\left(3^b\right)^2=3^a\times3^c`, '(3ᵇ)² = 3ᵃ × 3ᶜ.')}
      }
    ),
    'c10-2-ex2-7-q9': progression(
      ['Three consecutive terms of the progression have nonzero product, so the ratio is nonzero. The second condition adds three pair products, one for each possible pair.', 'அடுத்தடுத்த மூன்று உறுப்புகளின் பெருக்கற்பலன் பூச்சியமல்ல. ஆகவே பொது விகிதமும் பூச்சியமல்ல. இரண்டாம் நிபந்தனை சாத்தியமான மூன்று சோடிகளின் பெருக்கற்பலன்களைக் கூட்டுகிறது.'],
      ['Write the terms around their middle term by dividing and multiplying by the common ratio. Their product is the cube of the middle term. Substitute that value into the pair-product equation and solve for the ratio.', 'நடு உறுப்பை பொது விகிதத்தால் வகுத்தும் பெருக்கியும் மற்ற உறுப்புகளை எழுதுக. மூன்றின் பெருக்கற்பலன் நடு உறுப்பின் கனம். அந்த மதிப்பைச் சோடிப் பெருக்கற்பலன் சமன்பாட்டில் பிரதியிட்டுப் பொது விகிதத்தைக் காண்க.'],
      ['The values 2, 3 and four and a half multiply to 27. The pair products are 6, 9 and thirteen and a half, totaling twenty-eight and a half. Reversing the order preserves the products and takes the reciprocal ratio.', '2, 3, நான்கரை ஆகியவற்றைப் பெருக்கினால் 27. சோடிப் பெருக்கல்கள் 6, 9, பதின்மூன்றரை. அவற்றின் கூடுதல் இருபத்தெட்டரை. வரிசையைத் தலைகீழாக்கினால் பெருக்கற்பலன்கள் மாறாது. விகிதம் மட்டும் தலைகீழியாகும்.'],
      [stage([0], 1, 'Use the product to find the middle term', 'பெருக்கற்பலனைக் கொண்டு நடு உறுப்பைக் காண்க'), stage([1], 2, 'Model the sum of pair products', 'சோடிப் பெருக்கல்களின் கூடுதலைச் சமன்பாடாக எழுதுக'), stage([2], 2, 'Solve for the ratio and recover the terms', 'விகிதத்தைக் கண்டறிந்து உறுப்புகளைப் பெறுக')]
    ),
    'c10-2-ex2-7-q10': progression(
      ['The starting monthly salary is ₹60,000. After five completed years, five increases have been applied. Each increase is a percentage of the salary immediately before it.', 'தொடக்க மாத ஊதியம் ₹60,000. ஐந்து ஆண்டுகள் முடிந்த பின் ஐந்து உயர்வுகள் பயன்படுத்தப்பட்டிருக்கும். ஒவ்வொரு உயர்வும் அதற்கு உடனே முந்தைய ஊதியத்தின் சதவீதம்.'],
      ['Convert each increase of 5% to multiplication by 1.05. Apply the same factor five times to the starting salary. Round to rupees only after computing the compound result.', 'ஒவ்வொரு 5% உயர்வையும் 1.05 ஆல் பெருக்குவதற்கு மாற்றுக. தொடக்க ஊதியத்திற்கு அந்தக் காரணியை ஐந்து முறை பயன்படுத்துக. கூட்டு மதிப்பைக் கணக்கிட்ட பிறகே ரூபாய்க்கு முழுமையாக்கவும்.'],
      ['Five rounds of integer-ratio multiplication by 105 over 100 give ₹76,576.89375 before rounding. This lies closer to ₹76,577 than to ₹76,576.', '105-ஐ 100 ஆல் வகுத்த விகிதத்தை ஐந்து முறை பெருக்கும்போது முழுமையாக்கும் முன் ₹76,576.89375 கிடைக்கிறது. இது ₹76,576-ஐ விட ₹76,577-க்கு அருகில் உள்ளது.'],
      [stage([0], 1, 'Find the yearly multiplier', 'ஆண்டு பெருக்கியைக் காண்க'), stage([1, 2], 1, 'Apply five increases and round', 'ஐந்து உயர்வுகளைப் பயன்படுத்தி முழுமையாக்கவும்')]
    ),
    'c10-2-ex2-7-q11': progression(
      ['Offer B starts higher while offer A increases at the higher annual percentage. The fourth-year salary is reached after three increases from the first-year starting salary.', 'வாய்ப்பு B-யின் தொடக்க ஊதியம் அதிகம். வாய்ப்பு A-வின் ஆண்டு உயர்வு சதவீதம் அதிகம். முதல் ஆண்டு தொடக்க ஊதியத்தில் மூன்று உயர்வுகளைப் பயன்படுத்திய பின் நான்காம் ஆண்டு ஊதியம் கிடைக்கும்.'],
      ['For each offer, turn the percentage into a multiplier and apply it three times to that offer’s own starting amount. Round the final monthly salaries to paise, then compare them.', 'ஒவ்வொரு வாய்ப்பிலும் சதவீதத்தைப் பெருக்கியாக மாற்றி அந்த வாய்ப்பின் தொடக்க ஊதியத்திற்கு மும்முறை பயன்படுத்துக. இறுதி மாத ஊதியங்களைப் பைசா அளவுக்கு முழுமையாக்கிப் பின் ஒப்பிடுக.'],
      ['Using exact rational multipliers, offer A gives ₹23,820.32 and offer B gives ₹24,039.994 before rounding. Subtracting the exact amounts gives ₹219.674. Offer B is ahead by ₹219.67 to the nearest paise.', 'துல்லியப் பின்னப் பெருக்கிகளைக் கொண்டு கணக்கிட்டால் வாய்ப்பு A-க்கு ₹23,820.32, முழுமையாக்கும் முன் வாய்ப்பு B-க்கு ₹24,039.994 கிடைக்கிறது. துல்லியத் தொகைகளின் வித்தியாசம் ₹219.674. அருகிலுள்ள பைசாவுக்கு வாய்ப்பு B ₹219.67 அதிகம்.'],
      [stage([0], 1, 'Match the fourth year to three increases', 'நான்காம் ஆண்டிற்கு மூன்று உயர்வுகளைப் பொருத்துக'), stage([1, 2], 2, 'Compute and compare the two salaries', 'இரு ஊதியங்களையும் கணக்கிட்டு ஒப்பிடுக')]
    ),
    'c10-2-ex2-7-q12': progression(
      ['The arithmetic progression controls the exponent differences and the geometric progression controls the bases. Positive bases suffice to make every real power and the divisions in the proof well-defined.', 'கூட்டுத் தொடர்வரிசை அடுக்குக்குறிகளின் வித்தியாசங்களையும் பெருக்குத் தொடர்வரிசை அடிகளையும் தீர்மானிக்கிறது. அனைத்து மெய் அடுக்குகளும் நிரூபணத்திலுள்ள வகுத்தல்களும் வரையறுக்கப்பட மிகை அடிகள் போதுமான நிபந்தனை.'],
      ['Use a common difference to express the three exponents. The two negative exponents move the outside bases into the denominator. Then substitute the geometric progression identity for the product of those outside bases.', 'மூன்று அடுக்குக்குறிகளையும் பொது வித்தியாசத்தால் எழுதுக. இரு எதிர்ம அடுக்குக்குறிகள் வெளிப்புற அடிகளைப் பகுதிக்குக் கொண்டுசெல்கின்றன. பிறகு அந்த அடிகளின் பெருக்கற்பலனுக்குப் பெருக்குத் தொடர்வரிசை முற்றொருமையைப் பிரதியிடுக.'],
      ['For an independent check let the common ratio be positive. Write the middle base as the first base times the ratio, and the last as the first base times its square. The exponents of the first base add to zero, and so do the exponents of the common ratio. Without domain conditions, a negative base to a noninteger power can be undefined over the reals.', 'தனியாகச் சரிபார்க்க, பொது விகிதம் மிகையாக இருக்கட்டும். நடு அடியை முதல் அடிக்கும் விகிதத்திற்கும் உள்ள பெருக்கலாகவும் கடைசி அடியை முதல் அடிக்கும் விகிதத்தின் வர்க்கத்திற்கும் உள்ள பெருக்கலாகவும் எழுதுக. முதல் அடியின் அடுக்குக்குறிகள் கூட்டினால் பூச்சியம். பொது விகிதத்தின் அடுக்குக்குறிகளையும் கூட்டினால் பூச்சியம். வரையறைக் கள நிபந்தனையின்றி எதிர்ம அடியின் முழுவல்லாத அடுக்கு மெய்யெண்களில் வரையறுக்கப்படாமல் போகலாம்.'],
      [stage([0], 1, 'Express the exponents using the common difference', 'பொது வித்தியாசம் மூலம் அடுக்குக்குறிகளை எழுதுக'), stage([1, 2], 2, 'Use the geometric identity on the allowed domain', 'அனுமதிக்கப்பட்ட களத்தில் பெருக்குத் தொடர் முற்றொருமையைப் பயன்படுத்துக')]
    ),
    'c10-2-example-2-45': progression(
      ['The value at the start of the first year is ₹40,000. In the sixth year, five full years of depreciation have already taken place. Each loss is measured against the latest value of the machine.', 'முதல் ஆண்டின் தொடக்கத்தில் மதிப்பு ₹40,000. ஆறாம் ஆண்டில் ஐந்து முழு ஆண்டுகளின் தேய்மானம் ஏற்கெனவே நிகழ்ந்துள்ளது. ஒவ்வொரு குறைவும் இயந்திரத்தின் அப்போதைய மதிப்பில் கணக்கிடப்படுகிறது.'],
      ['A 10% loss leaves 90% of the current value, so the sequence has ratio nine-tenths. Apply that multiplier once for every completed year before the sixth year begins.', '10% குறைந்தால் தற்போதைய மதிப்பில் 90% எஞ்சும். ஆகவே பொது விகிதம் பத்தில் ஒன்பது பங்கு. ஆறாம் ஆண்டு தொடங்குவதற்கு முன் முடிந்த ஒவ்வோர் ஆண்டிற்கும் அந்தப் பெருக்கியை ஒருமுறை பயன்படுத்துக.'],
      ['Following the yearly changes separately gives ₹36,000, ₹32,400, ₹29,160, ₹26,244 and ₹23,619.60. Each result preserves 90% of the preceding value and the fifth change gives the requested sixth-year value.', 'தனித்தனியாக ஆண்டு மாற்றங்களைக் கணக்கிட்டால் ₹36,000, ₹32,400, ₹29,160, ₹26,244, ₹23,619.60 கிடைக்கின்றன. ஒவ்வொன்றும் முந்தைய மதிப்பில் 90% ஆகும். ஐந்தாவது மாற்றம் வேண்டிய ஆறாம் ஆண்டு மதிப்பைத் தருகிறது.'],
      [stage([0, 1], 1, 'Model the yearly depreciation', 'ஆண்டுதோறும் ஏற்படும் தேய்மான மாதிரியை அமைக்கவும்'), stage([2], 2, 'Apply five yearly changes', 'ஐந்து ஆண்டு மாற்றங்களைப் பயன்படுத்துக')],
      {0: {en: 'Each year preserves 90% of the previous value. Treat the starting value as the first term.', ta: 'ஒவ்வோர் ஆண்டும் முந்தைய மதிப்பில் 90% எஞ்சும். தொடக்க மதிப்பை முதல் உறுப்பாக எடுத்துக்கொள்ளவும்.'}}
    ),
    'c10-2-ex2-8-q1-i': progression(
      ['The signs alternate, but each next term is obtained using the same negative multiplier. The question asks for a finite sum with n terms.', 'குறிகள் மாறி மாறி வருகின்றன. ஆனாலும் ஒவ்வோர் அடுத்த உறுப்பும் ஒரே எதிர்மப் பெருக்கியால் கிடைக்கிறது. வினா n உறுப்புகளின் முடிவுறு கூடுதலைக் கேட்கிறது.'],
      ['Find the signed ratio from the first two terms. Use the finite geometric sum and keep brackets around the negative ratio before raising it to the nth power.', 'முதல் இரு உறுப்புகளிலிருந்து குறியுள்ள விகிதத்தைக் காண்க. முடிவுறு பெருக்குத் தொடரின் கூடுதலைப் பயன்படுத்துக. எதிர்ம விகிதத்தை n-ஆம் அடுக்குக்கு உயர்த்தும்போது அடைப்புக்குறிக்குள் வைத்திருக்கவும்.'],
      ['The proposed formula gives 5 for one term and 2 for two terms, which equal the direct sums. Subtracting its value at n−1 from its value at n gives the required nth term, confirming the formula for every n.', 'கிடைத்த சூத்திரம் ஓர் உறுப்புக்கு 5-ஐயும் இரண்டு உறுப்புகளுக்கு 2-ஐயும் தருகிறது. இவை நேரடிக் கூடுதல்களுடன் பொருந்துகின்றன. n-க்கான கூடுதலிலிருந்து n−1-க்கான கூடுதலைக் கழித்தால் வேண்டிய n-ஆம் உறுப்பு கிடைக்கிறது. எனவே எல்லா n-க்கும் சூத்திரம் பொருந்துகிறது.'],
      [stage([0], 1, 'Find the ratio and choose the finite formula', 'விகிதத்தைக் கண்டு முடிவுறு சூத்திரத்தைத் தேர்ந்தெடுக்கவும்'), stage([1, 2], 1, 'Substitute the signed ratio and simplify', 'குறியுள்ள விகிதத்தைப் பிரதியிட்டுச் சுருக்குக')]
    ),
    'c10-2-ex2-8-q1-ii': progression(
      ['The positive terms shrink because each is one-quarter of its predecessor. Even though the progression can continue, the requested sum stops at the nth term.', 'ஒவ்வோர் உறுப்பும் முந்தைய உறுப்பின் நான்கில் ஒரு பங்கு என்பதால் மிகை உறுப்புகள் குறைகின்றன. தொடர்வரிசை தொடர்ந்து செல்ல முடிந்தாலும் வேண்டிய கூடுதல் n-ஆம் உறுப்பில் நிற்கிறது.'],
      ['Write the finite sum using first term 256 and ratio one-quarter. Subtract the ratio from one in the denominator and divide the numerator by the resulting fraction.', 'முதல் உறுப்பு 256, பொது விகிதம் நான்கில் ஒன்று என்று வைத்து முடிவுறு கூடுதலை எழுதுக. பகுதியில் ஒன்றிலிருந்து விகிதத்தைக் கழித்து, கிடைத்த பின்னத்தால் தொகுதியை வகுக்கவும்.'],
      ['Setting n to 2 gives 320, exactly 256 plus 64. For arbitrary n, multiplying the proposed sum by one minus one-quarter leaves the first term minus the next omitted term, as required by cancellation.', 'n-க்கு 2 எனப் பிரதியிட்டால் 320. அது சரியாக 256-உம் 64-உம் சேர்ந்த கூடுதல். எந்த n-க்கும் கிடைத்த கூடுதலை ஒன்றிலிருந்து நான்கில் ஒன்று கழித்த மதிப்பால் பெருக்கினால், முதல் உறுப்பிலிருந்து அடுத்து விடுபட்ட உறுப்பைக் கழித்த மதிப்பு கிடைக்கும்.'],
      [stage([0], 1, 'Find the quarter ratio', 'நான்கில் ஒரு பங்கு விகிதத்தைக் காண்க'), stage([1, 2], 1, 'Find the finite sum formula', 'முடிவுறு கூடுதல் சூத்திரத்தைக் காண்க')]
    ),
    'c10-2-ex2-8-q2': progression(
      ['The progression starts with 5 and the next entries are 15 and 45. The requested quantity is the total of six terms, including each of the first five terms as well.', 'தொடர்வரிசை 5-இல் தொடங்குகிறது. அடுத்த உறுப்புகள் 15, 45. ஆறு உறுப்புகளின் கூடுதலே தேவை. ஆறாம் உறுப்பின் மதிப்பு மட்டும் போதாது.'],
      ['Find the multiplier from adjacent terms and use it in the six-term sum formula with 5 as the first term.', 'அடுத்தடுத்த உறுப்புகளிலிருந்து பெருக்கியைக் காண்க. முதல் உறுப்பு 5 என வைத்து, அந்தப் பெருக்கியை ஆறு உறுப்புகளின் கூடுதல் சூத்திரத்தில் பயன்படுத்துக.'],
      ['Directly add 5, 15, 45, 135, 405 and 1215. Their sum is 1820, agreeing with the formula.', '5, 15, 45, 135, 405, 1215 ஆகியவற்றை நேரடியாகக் கூட்டுக. அவற்றின் கூடுதல் 1820. அது சூத்திர விடையுடன் பொருந்துகிறது.'],
      [stage([0], 1, 'Identify the first term, ratio and count', 'முதல் உறுப்பு, விகிதம், உறுப்பெண்ணிக்கை ஆகியவற்றைக் காண்க'), stage([1], 1, 'Evaluate the six-term sum', 'ஆறு உறுப்புகளின் கூடுதலைக் காண்க')],
      {0: {math: display(String.raw`a=5,\quad r=\dfrac{15}{5}=3,\quad n=6`, 'a = 5. r = 15/5 = 3. n = 6.')}}
    ),
    'c10-2-ex2-8-q3': progression(
      ['The ratio and the six-term total are known, while the initial amount is unknown. Every term is a known multiple of that unknown first term.', 'பொது விகிதமும் ஆறு உறுப்புகளின் கூடுதலும் தெரியும். முதல் உறுப்பு தெரியாது. ஒவ்வொரு உறுப்பும் தெரியாத முதல் உறுப்பின் தெரிந்த மடங்காகும்.'],
      ['The finite geometric sum gives a single multiplier of the first term. Divide the stated total by that multiplier after evaluating it with the known ratio.', 'முடிவுறு பெருக்குத் தொடரின் கூடுதல் முதல் உறுப்பிற்கான ஒரே பெருக்கியைத் தருகிறது. தெரிந்த விகிதத்தைப் பயன்படுத்தி அந்தப் பெருக்கியைக் கண்ட பின், கொடுக்கப்பட்ட மொத்தத்தை அதனால் வகுக்கவும்.'],
      ['The direct six-term list starting at 12 is 12, 60, 300, 1500, 7500 and 37,500. Adding gives the required 46,872.', '12-இல் தொடங்கும் நேரடியான ஆறு உறுப்புகள் 12, 60, 300, 1500, 7500, 37,500. அவற்றைக் கூட்டினால் வேண்டிய 46,872 கிடைக்கிறது.'],
      [stage([0], 1, 'Write the total as a multiple of the first term', 'மொத்தத்தை முதல் உறுப்பின் மடங்காக எழுதுக'), stage([1], 1, 'Isolate and find the first term', 'முதல் உறுப்பைத் தனியாக்கிக் காண்க')]
    ),
    'c10-2-ex2-8-q4': progression(
      ['These are two separate infinite series. To use the infinite geometric sum, the magnitude of each ratio must be less than one.', 'இவை இரு தனித்தனி முடிவிலாத் தொடர்கள். முடிவிலாப் பெருக்குத் தொடரின் கூடுதலைப் பயன்படுத்த ஒவ்வொரு விகிதத்தின் அளவும் ஒன்றைவிடச் சிறியதாக இருக்க வேண்டும்.'],
      ['Compute the ratios from neighboring terms. Once each ratio is confirmed smaller than one, divide each first term by one minus its own ratio.', 'அடுத்தடுத்த உறுப்புகளிலிருந்து பொது விகிதங்களைக் கணக்கிடுக. ஒவ்வொரு விகிதமும் ஒன்றைவிடச் சிறியது என்பதை உறுதிசெய்த பின், முதல் உறுப்பை ஒன்றிலிருந்து அதற்குரிய விகிதத்தைக் கழித்த மதிப்பால் வகுக்கவும்.'],
      ['For each proposed sum, subtract its ratio times itself. The remaining value must be the first term. This gives 9 from 13.5 in the first series and 21 from 63 in the second.', 'கிடைத்த ஒவ்வொரு கூடுதலிலிருந்தும் அதன் பொது விகித மடங்கைக் கழிக்கவும். எஞ்சுவது முதல் உறுப்பாக இருக்க வேண்டும். முதல் தொடரில் 13.5-இலிருந்து 9, இரண்டாம் தொடரில் 63-இலிருந்து 21 கிடைக்கின்றன.'],
      [stage([0], 1, 'Check both convergence ratios', 'இரு குவிவு விகிதங்களையும் சோதிக்கவும்'), stage([1], 1, '(i) Find the first infinite sum', '(i) முதல் முடிவிலாக் கூடுதலைக் காண்க'), stage([2], 1, '(ii) Find the second infinite sum', '(ii) இரண்டாம் முடிவிலாக் கூடுதலைக் காண்க')],
      {0: {math: display(String.raw`r_1=\dfrac39=\dfrac13,\quad r_2=\dfrac{14}{21}=\dfrac23`, 'r₁ = 3/9 = 1/3. r₂ = 14/21 = 2/3.')}}
    ),
    'c10-2-ex2-8-q5': progression(
      ['A convergent infinite progression begins at 8 and has a given total of thirty-two thirds. Its ratio is unknown but must have magnitude below one.', 'குவியும் முடிவிலாப் பெருக்குத் தொடர்வரிசை 8-இல் தொடங்குகிறது. அதன் மொத்தம் முப்பத்திரண்டை மூன்றால் வகுத்த மதிப்பு. அதன் விகிதம் தெரியாது. ஆனால் அதன் அளவு ஒன்றைவிடக் குறைய வேண்டும்.'],
      ['Set the infinite sum formula equal to the given total. Rearrange to obtain one minus the ratio, then subtract that value from one.', 'முடிவிலாக் கூடுதல் சூத்திரத்தைக் கொடுக்கப்பட்ட மொத்தத்திற்குச் சமமாக்குக. ஒன்றிலிருந்து விகிதத்தைக் கழித்த மதிப்பைத் தனியாக்கி, கிடைத்த மதிப்பை ஒன்றிலிருந்து கழிக்கவும்.'],
      ['A ratio of one-quarter is strictly between zero and one. Substituting it back makes the denominator three-quarters, and dividing 8 by that value gives the original total.', 'நான்கில் ஒரு பங்கு பூச்சியத்திற்கும் ஒன்றிற்கும் நடுவில் உள்ளது. அதனை மீண்டும் பிரதியிட்டால் பகுதி நான்கில் மூன்று பங்கு. 8-ஐ அதனால் வகுத்தால் கொடுக்கப்பட்ட மொத்தம் கிடைக்கிறது.'],
      [stage([0, 1], 2, 'Solve and check the convergent ratio', 'விகிதத்தைக் கண்டறிந்து குவிவைச் சரிபார்க்கவும்')]
    ),
    'c10-2-ex2-8-q6-i': progression(
      ['The k-th term has k copies of the digit 4 after the point. The terms themselves do not share a constant ratio, so first rewrite them.', 'k-ஆம் உறுப்பில் தசமப் புள்ளிக்குப் பிறகு k நான்குகள் உள்ளன. உறுப்புகளுக்கு மாறாத பொது விகிதம் இல்லை. எனவே முதலில் அவற்றை வேறொரு வடிவில் எழுதுக.'],
      ['Replace the repeated fours with repeated nines multiplied by four ninths. Each repeated-nine decimal is one minus a reciprocal power of 10. The constant ones add directly, and the remaining powers form a geometric series.', 'மீண்டும் வரும் நான்குகளுக்குப் பதிலாக மீண்டும் வரும் ஒன்பதுகளின் ஒன்பதில் நான்கு பங்கைப் பயன்படுத்துக. ஒவ்வொரு ஒன்பது தசமமும் ஒன்றிலிருந்து 10-இன் தலைகீழ் அடுக்கைக் கழித்த வடிவம். ஒன்றுகளை நேரடியாகக் கூட்டலாம். மீதமுள்ள அடுக்குகள் பெருக்குத் தொடராக உள்ளன.'],
      ['With one term, the formula returns 0.4. With two terms it returns 0.84, the direct sum of 0.4 and 0.44. The difference of two consecutive formula totals is the corresponding repeated-four decimal.', 'ஓர் உறுப்பின் சூத்திர விடை 0.4. இரண்டு உறுப்புகளுக்கு 0.84. அது 0.4, 0.44 ஆகியவற்றின் நேரடிக் கூடுதல். சூத்திரத்தில் அடுத்தடுத்த இரு கூடுதல்களின் வித்தியாசம் உரிய மீண்டும் வரும் நான்கு தசமத்தைத் தருகிறது.'],
      [stage([0], 1, 'Rewrite the repeated digits using nines', 'மீண்டும் வரும் இலக்கங்களை ஒன்பதுகளால் எழுதுக'), stage([1], 1, 'Separate the geometric series', 'பெருக்குத் தொடரைத் தனியாகப் பிரிக்கவும்'), stage([2], 1, 'Add and simplify the two components', 'இரு பகுதிகளையும் கூட்டிச் சுருக்குக')]
    ),
    'c10-2-ex2-8-q6-ii': {
      ...progression(
        ['The number of repeated digits increases from one term to the next. The ratios of consecutive terms are not constant, so do not apply the geometric sum to the original list.', 'ஒவ்வோர் அடுத்த உறுப்பிலும் மீண்டும் வரும் இலக்கங்களின் எண்ணிக்கை அதிகரிக்கிறது. அடுத்தடுத்த உறுப்புகளின் விகிதம் மாறுகிறது. எனவே அசல் பட்டியலுக்குப் பெருக்குத் தொடரின் கூடுதல் சூத்திரத்தை நேரடியாகப் பயன்படுத்த முடியாது.'],
        ['Multiply each term by 3 to turn every 3 into a 9. A string of k nines is one less than the kth power of ten. Sum those powers geometrically, subtract one for each term and divide by 3.', 'ஒவ்வோர் உறுப்பையும் 3 ஆல் பெருக்கினால் ஒவ்வொரு 3-உம் 9 ஆகிறது. k ஒன்பதுகள் கொண்ட எண் பத்தின் k-ஆம் அடுக்கைவிட ஒன்று குறைவு. அவ்வடுக்குகளைப் பெருக்குத் தொடராகக் கூட்டி ஒவ்வோர் உறுப்புக்கும் ஒன்று கழித்துப் பின் 3 ஆல் வகுக்கவும்.'],
        ['For two terms, the factored formula gives 36, equal to 3 plus 33. For three terms it gives 369. The increase from the two-term sum is exactly 333.', 'இரண்டு உறுப்புகளுக்குச் சூத்திரம் 36-ஐத் தருகிறது. அது 3, 33 ஆகியவற்றின் கூடுதல். மூன்று உறுப்புகளுக்கு 369 கிடைக்கிறது. இரு உறுப்புகளின் கூடுதலிலிருந்து அதிகரித்த மதிப்பு சரியாக 333.'],
        [stage([0], 2, 'Convert the repeated digits to powers of ten', 'மீண்டும் வரும் இலக்கங்களைப் பத்தின் அடுக்குகளாக மாற்றுக'), stage([1], 2, 'Use the geometric sum on the powers', 'அடுக்குகளுக்குப் பெருக்குத் தொடர் கூடுதலைப் பயன்படுத்துக'), stage([2], 1, 'Simplify and restore the original scale', 'சுருக்கி அசல் அளவை மீட்டெடுக்கவும்')]
      ),
      historicalMarks: 5
    },
    'c10-2-ex2-8-q7': {
      ...progression(
        ['The geometric sum starts at 3 and doubles each time until 1536. The given endpoint must be converted to a number of terms before using the finite formula.', 'பெருக்குத் தொடர் 3-இல் தொடங்கி 1536 வரை ஒவ்வொரு முறையும் இருமடங்காகிறது. முடிவுறு கூடுதல் சூத்திரத்தைப் பயன்படுத்தும் முன் கடைசி உறுப்பிலிருந்து உறுப்புகளின் எண்ணிக்கையைக் காண வேண்டும்.'],
        ['Divide 1536 by the first term and express the quotient as a power of 2. The exponent counts the number of doubling steps, so add one to count the terms. Insert that count into the sum formula.', '1536-ஐ முதல் உறுப்பால் வகுத்து, ஈவை 2-இன் அடுக்காக எழுதுக. அடுக்குக்குறி இருமடங்காகும் படிகளின் எண்ணிக்கை. உறுப்புகளை எண்ண ஒன்று கூட்டுக. அந்த எண்ணிக்கையைக் கூடுதல் சூத்திரத்தில் பிரதியிடுக.'],
        ['Write the sum and its double one term apart. On subtraction all overlapping terms cancel, leaving twice the last term minus the first term. That gives 3072 minus 3, or 3069.', 'கூடுதலையும் அதன் இருமடங்கையும் ஓர் உறுப்பு இடைவெளியில் எழுதுக. கழிக்கும்போது பொதுவான உறுப்புகள் நீங்கும். கடைசி உறுப்பின் இருமடங்கிலிருந்து முதல் உறுப்பைக் கழித்தது மட்டும் எஞ்சும். அது 3072-இலிருந்து 3-ஐக் கழித்த 3069.'],
        [stage([0], 2, 'Find the term count from the last term', 'கடைசி உறுப்பிலிருந்து உறுப்பெண்ணிக்கையைக் காண்க'), stage([1], 3, 'Use and evaluate the finite geometric sum', 'முடிவுறு பெருக்குத் தொடரின் கூடுதலைக் கணக்கிடுக')]
      ),
      historicalMarks: 5
    },
    'c10-2-ex2-8-q8': progression(
      ['Kumar’s four letters form the first round. Each later round has four times as many letters. The Tamil wording explicitly asks for the total expense through round eight, including earlier rounds.', 'குமாரின் நான்கு கடிதங்கள் முதல் நிலை. ஒவ்வோர் அடுத்த நிலையிலும் கடிதங்களின் எண்ணிக்கை நான்கு மடங்காகிறது. தமிழ் வினா முந்தைய நிலைகளையும் சேர்த்து எட்டாம் நிலை வரையிலான மொத்தச் செலவைக் கேட்கிறது.'],
      ['Add the counts for all eight rounds using the finite geometric formula. Then multiply the total letters by the postage per letter.', 'எட்டு நிலைகளின் கடித எண்ணிக்கைகளையும் முடிவுறு பெருக்குத் தொடர் சூத்திரத்தைப் பயன்படுத்திக் கூட்டுக. பின் மொத்தக் கடித எண்ணிக்கையைக் கடிதம் ஒன்றின் அஞ்சல் செலவால் பெருக்குக.'],
      ['Directly adding the eight powers of 4 from 4 to 65,536 gives 87,380 letters. Round eight alone costs ₹131,072. Adding ₹43,688 for the previous seven rounds gives the requested cumulative ₹174,760.', '4 முதல் 65,536 வரை 4-இன் எட்டு அடுக்குகளை நேரடியாகக் கூட்டினால் 87,380 கடிதங்கள். எட்டாம் நிலை மட்டும் ₹131,072 செலவாகும். முந்தைய ஏழு நிலைகளின் செலவு ₹43,688-ஐச் சேர்த்தால் வேண்டிய மொத்தச் செலவு ₹174,760.'],
      [stage([0], 1, 'Identify the mailing count progression', 'கடித எண்ணிக்கைகளின் தொடர்வரிசையைக் காண்க'), stage([1], 1, 'Add all eight rounds', 'எட்டு நிலைகளின் எண்ணிக்கைகளையும் கூட்டுக'), stage([2], 1, 'Convert the letter count to cost', 'கடித எண்ணிக்கையிலிருந்து செலவைக் காண்க')]
    ),
    'c10-2-ex2-8-q9': progression(
      ['The bar marks all three digits 123 as a repeating block. Every later copy of the block moves three decimal places to the right.', 'மேற்கோடு 123 என்ற மூன்று இலக்கத் தொகுதியும் மீண்டும் வருவதைக் குறிக்கிறது. அந்தத் தொகுதியின் ஒவ்வொரு அடுத்த நகலும் மூன்று தசம இடங்கள் வலப்புறம் நகரும்.'],
      ['Break the decimal into contributions from each copy of the block. Those contributions form an infinite geometric series with ratio one-thousandth. Find its sum and reduce the fraction.', 'ஒவ்வொரு இலக்கத் தொகுதியின் பங்களிப்பாகத் தசம எண்ணைப் பிரிக்கவும். அவை ஆயிரத்தில் ஒன்று என்ற விகிதமுள்ள முடிவிலாப் பெருக்குத் தொடராக அமைகின்றன. அதன் கூடுதலைக் கண்டு பின்னத்தைச் சுருக்குக.'],
      ['To check without a series, call the decimal z and multiply by 1000. Subtracting the original decimal cancels the repeated tail and leaves 123. Thus 999 times z is 123, which reduces to the same fraction.', 'தொடர் இல்லாமல் சரிபார்க்கத் தசம எண்ணை z என வைத்து 1000 ஆல் பெருக்குக. அசல் தசம எண்ணைக் கழித்தால் மீண்டும் வரும் இறுதிப் பகுதி நீங்கி 123 எஞ்சுகிறது. எனவே z-இன் 999 மடங்கு 123. இதனைச் சுருக்கினாலும் அதே பின்னம் கிடைக்கிறது.'],
      [stage([0, 1], 1, 'Separate the repeated three-digit blocks', 'மீண்டும் வரும் மூவிலக்கத் தொகுதிகளைப் பிரிக்கவும்'), stage([2], 1, 'Find and reduce the infinite sum', 'முடிவிலாக் கூடுதலைக் கண்டுச் சுருக்குக')]
    ),
    'c10-2-ex2-8-q10': progression(
      ['Each parenthesis has terms of one total degree, with increasing powers of y and decreasing powers of x. The written fractions on the right require x and y each different from 1.', 'ஒவ்வொரு அடைப்புக்குறியிலும் ஒரே மொத்தப் படியுடைய உறுப்புகள் உள்ளன. y-இன் அடுக்குகள் அதிகரிக்கவும் x-இன் அடுக்குகள் குறையவும் செய்கின்றன. வலப்பக்கத்தில் எழுதிய பின்னங்களுக்கு x, y இரண்டும் 1-இலிருந்து வேறுபட வேண்டும்.'],
      ['Multiply each parenthesis first by x and then by negative y. The internal mixed terms cancel pairwise. The surviving pure powers produce two separate finite geometric sums, which can be subtracted.', 'ஒவ்வொரு அடைப்புக்குறியையும் முதலில் x-ஆலும் பின் எதிர்ம y-ஆலும் பெருக்குக. உள்ளே உள்ள கலப்பு உறுப்புகள் சோடியாக நீங்குகின்றன. எஞ்சிய தனித்த அடுக்குகள் இரு முடிவுறு பெருக்குத் தொடர்களைத் தருகின்றன. அவற்றைக் கூட்டிய பின் கழிக்கலாம்.'],
      ['For one term the right side reduces to x squared minus y squared, equal to x minus y times x plus y. More generally the difference between consecutive right-side sums is the next difference of pure powers, matching the cancellation at each index.', 'ஓர் உறுப்புக்கு வலப்பக்கம் x-இன் வர்க்கத்திலிருந்து y-இன் வர்க்கத்தைக் கழித்ததாகச் சுருங்கும். அது x கழித்தல் y, x கூட்டல் y ஆகியவற்றின் பெருக்கலுக்குச் சமம். பொதுவாக அடுத்தடுத்த வலப்பக்கக் கூடுதல்களின் வித்தியாசம் அடுத்த தனித்த அடுக்குகளின் வித்தியாசமாகும். ஒவ்வோர் இடத்திலும் நீக்கப்படும் உறுப்புகளுடன் இது பொருந்துகிறது.'],
      [stage([0], 2, 'Cancel mixed powers in each bracket', 'ஒவ்வோர் அடைப்புக்குறியிலும் கலப்பு அடுக்குகளை நீக்குக'), stage([1], 1, 'Separate the two geometric series', 'இரு பெருக்குத் தொடர்களைப் பிரிக்கவும்'), stage([2], 2, 'Evaluate the two finite sums', 'இரு முடிவுறு கூடுதல்களையும் காண்க')],
      {
        2: {
          en: 'For x and y different from 1, use the finite geometric sum for each remaining series. No division by x minus y is needed.',
          ta: 'x, y இரண்டும் 1-இலிருந்து வேறுபட்டால் எஞ்சிய இரு தொடர்களுக்கும் முடிவுறு பெருக்குத் தொடரின் சூத்திரத்தைப் பயன்படுத்துக. x-இலிருந்து y-ஐக் கழித்த மதிப்பால் வகுக்க வேண்டியதில்லை.'
        }
      }
    ),
    'c10-2-example-2-52': progression(
      ['The highest exponent is n, while the first exponent is zero because 1 equals 6 raised to zero. This makes n plus one terms. The textbooks’ printed answer of 6 counts terms, although the prompt asks for the highest exponent.', 'கடைசி அடுக்குக்குறி n. முதல் உறுப்பு 1 என்பது 6-இன் பூச்சிய அடுக்கு என்பதால் முதல் அடுக்குக்குறி பூச்சியம். எனவே n உடன் ஒன்று கூட்டிய எண்ணிக்கையில் உறுப்புகள் உள்ளன. பாடநூலின் 6 என்ற அச்சு விடை உறுப்புகளை எண்ணுகிறது. ஆனால் வினா மிகப்பெரிய அடுக்குக்குறியைக் கேட்கிறது.'],
      ['Use the geometric sum with n plus one terms and isolate its power of 6. Find the first power that exceeds the resulting bound and subtract one to convert the exponent in the formula to the exponent in the question.', 'n உடன் ஒன்று கூட்டிய எண்ணிக்கையில் உறுப்புகளைக் கொண்ட பெருக்குத் தொடரின் கூடுதலைப் பயன்படுத்துக. 6-இன் அடுக்கைத் தனியாக்கி, கிடைத்த எல்லையைத் தாண்டும் முதல் அடுக்கைக் காண்க. சூத்திர அடுக்குக்குறியை வினாவின் அடுக்குக்குறியாக மாற்ற ஒன்றைக் கழிக்கவும்.'],
      ['With highest exponent 4 the direct sum is 1555, too small. Including exponent 5 adds 7776 and gives 9331. Every additional term is positive, so the first qualifying exponent is 5.', 'மிகப்பெரிய அடுக்குக்குறி 4 எனில் நேரடிக் கூடுதல் 1555. அது போதாது. அடுக்குக்குறி 5-ஐச் சேர்த்தால் 7776 மேலும் சேர்ந்து 9331 கிடைக்கும். சேர்க்கப்படும் ஒவ்வோர் உறுப்பும் மிகையானது. எனவே பொருந்தும் முதல் அடுக்குக்குறி 5.'],
      [stage([0], 1, 'Count terms from exponent zero', 'பூச்சிய அடுக்குக்குறியிலிருந்து உறுப்புகளை எண்ணுக'), stage([1, 2], 2, 'Solve the inequality for the least exponent', 'மிகச்சிறிய அடுக்குக்குறிக்கான சமமின்மையைத் தீர்க்கவும்'), stage([3], 1, 'Check the threshold by direct addition', 'எல்லையை நேரடிக் கூடுதலால் சரிபார்க்கவும்')],
      {
        0: {
          en: 'There are n plus one terms. The finite progression starts at 1 and has ratio 6.',
          ta: 'n உடன் ஒன்று கூட்டிய எண்ணிக்கையில் உறுப்புகள் உள்ளன. முடிவுறு தொடர்வரிசை 1-இல் தொடங்குகிறது. அதன் விகிதம் 6.',
          math: display(String.raw`a=1,\quad r=6,\qquad S_{n+1}=\dfrac{6^{n+1}-1}{5}`, 'a = 1. r = 6. Sₙ₊₁ = (6ⁿ⁺¹ − 1)/5.')
        },
        2: {
          math: display(String.raw`6^5=7776<25001<46656=6^6\quad\implies\quad n+1\ge6\quad\implies\quad \min n=5`, '6⁵ = 7776 < 25001 < 46656 = 6⁶. n + 1 ≥ 6. The least n is 5.')
        }
      }
    ),
    'c10-2-example-2-53': progression(
      ['Savings halve each year. The first six years total ₹7,875, so we must recover the first-year saving rather than find a later yearly amount.', 'ஆண்டுதோறும் சேமிப்பு பாதியாகிறது. முதல் ஆறு ஆண்டுகளின் மொத்தம் ₹7,875. எனவே பிந்தைய ஆண்டின் தொகையை அல்ல, முதல் ஆண்டு சேமிப்பைக் காண வேண்டும்.'],
      ['Represent each of the six yearly savings as a fraction of the first. The fractions form a finite geometric sum with ratio one-half. Divide the given total by their sum to get the first year.', 'ஆறு ஆண்டுகளின் ஒவ்வொரு சேமிப்பையும் முதல் ஆண்டுச் சேமிப்பின் பின்னமாக எழுதுக. அந்தப் பின்னங்கள் அரை விகிதமுள்ள முடிவுறு பெருக்குத் தொடராக அமைகின்றன. அவற்றின் கூடுதலால் கொடுக்கப்பட்ட மொத்தத்தை வகுத்து முதல் ஆண்டைத் தீர்மானிக்கவும்.'],
      ['Starting from ₹4,000 and halving successively yields ₹2,000, ₹1,000, ₹500, ₹250 and ₹125. These five terms plus the first year add to ₹7,875 exactly.', '₹4,000-இல் தொடங்கித் தொடர்ந்து பாதியாக்கினால் ₹2,000, ₹1,000, ₹500, ₹250, ₹125 கிடைக்கின்றன. இந்த ஐந்து உறுப்புகளுடன் முதல் ஆண்டைச் சேர்த்துக் கூட்டினால் சரியாக ₹7,875.'],
      [stage([0, 1], 2, 'Model the six yearly savings', 'ஆறு ஆண்டுகளின் சேமிப்பு மாதிரியை அமைக்கவும்'), stage([2], 1, 'Solve for the first-year amount', 'முதல் ஆண்டு சேமிப்புத் தொகையைக் காண்க')],
      {0: {en: 'Let the first-year saving be a. The ratio is one-half and the six-year sum is 7875 rupees.', ta: 'முதல் ஆண்டு சேமிப்பை a என்க. விகிதம் அரை. ஆறு ஆண்டுகளின் கூடுதல் 7875 ரூபாய்.'}}
    ),
    'c10-2-ex2-9-q1-i': progression(
      ['All natural numbers from 1 through 60 are included. The number of terms equals the last term because the count starts at 1 and continues without gaps.', '1 முதல் 60 வரை உள்ள எல்லா இயல் எண்களும் அடங்கும். எண்ணுதல் 1-இல் தொடங்கி இடைவெளியின்றித் தொடர்வதால் உறுப்புகளின் எண்ணிக்கையும் கடைசி உறுப்பும் சமம்.'],
      ['Use the sum of the first n natural numbers. Equivalently, pair the smallest and largest terms, which gives half as many pairs as terms, each of the same total.', 'முதல் n இயல் எண்களின் கூடுதல் சூத்திரத்தைப் பயன்படுத்துக. அதற்குச் சமமாக, சிறிய உறுப்பையும் பெரிய உறுப்பையும் சோடியாக்கலாம். உறுப்பெண்ணிக்கையின் பாதி எண்ணிக்கையில் சம கூடுதலுள்ள சோடிகள் கிடைக்கும்.'],
      ['The first pair totals 61 and so does the final middle pair 30 and 31. There are 30 such pairs, giving 1830.', 'முதல் சோடியின் கூடுதல் 61. நடுவிலுள்ள கடைசிச் சோடியான 30, 31-இன் கூடுதலும் 61. அத்தகைய 30 சோடிகளின் கூடுதல் 1830.'],
      [stage([0], 1, 'Choose the natural-number sum', 'இயல் எண்களின் கூடுதல் சூத்திரத்தைத் தேர்ந்தெடுக்கவும்'), stage([1, 2], 1, 'Apply it through 60', '60 வரையிலான உறுப்புகளுக்குப் பயன்படுத்துக')]
    ),
    'c10-2-ex2-9-q1-ii': progression(
      ['Every included term is a multiple of 3. Dividing all terms by 3 converts them into a consecutive natural-number list starting at 1.', 'ஒவ்வோர் உறுப்பும் 3-இன் மடங்கு. எல்லா உறுப்புகளையும் 3 ஆல் வகுத்தால் 1-இல் தொடங்கும் அடுத்தடுத்த இயல் எண்களின் பட்டியல் கிடைக்கும்.'],
      ['Factor out 3 and find the last reduced term from 96 divided by 3. Add that shorter natural-number list using its sum formula, then multiply by 3.', '3-ஐப் பொதுக் காரணியாக எடுத்து, 96-ஐ 3 ஆல் வகுத்துக் குறைத்த பட்டியலின் கடைசி உறுப்பைக் காண்க. இயல் எண்களின் கூடுதல் சூத்திரத்தைக் கொண்டு அப்பட்டியலைக் கூட்டிப் பின் 3 ஆல் பெருக்குக.'],
      ['Pair terms in the original series: 3 plus 96 and 6 plus 93 both total 99. The 32 terms give 16 pairs of 99, or 1584.', 'அசல் தொடரின் உறுப்புகளைச் சோடியாக்கவும். 3, 96 கூடுதலும் 6, 93 கூடுதலும் 99. 32 உறுப்புகள் 99 கூடுதலுள்ள 16 சோடிகளைத் தருகின்றன. மொத்தம் 1584.'],
      [stage([0], 1, 'Factor out 3 and find the endpoint', '3-ஐப் பொதுவாக எடுத்துக் கடைசி உறுப்பைக் காண்க'), stage([1, 2], 1, 'Compute and rescale the natural-number sum', 'இயல் எண்களைக் கூட்டி மீண்டும் பெருக்குக')]
    ),
    'c10-2-ex2-9-q1-iii': progression(
      ['The required range starts at 51. The usual natural-number sum starts at 1, so a prefix must be excluded.', 'தேவையான வரம்பு 51-இல் தொடங்குகிறது. வழக்கமான இயல் எண் கூடுதல் 1-இல் தொடங்கும். எனவே தொடக்கப் பகுதியை விலக்க வேண்டும்.'],
      ['Take the sum from 1 through 92 and subtract the sum from 1 through 50. This removes exactly the terms below 51.', '1 முதல் 92 வரை கூட்டி, 1 முதல் 50 வரையிலான கூடுதலைக் கழிக்கவும். இதனால் 51-க்குக் கீழுள்ள உறுப்புகள் மட்டும் நீங்குகின்றன.'],
      ['There are 42 consecutive integers, making 21 endpoint pairs. Each totals 143 because 51 plus 92 equals 143. The resulting total is 3003.', 'அடுத்தடுத்த 42 முழு எண்கள் உள்ளன. எனவே 21 முனைச் சோடிகள் கிடைக்கும். 51 உடன் 92-ஐக் கூட்டினால் 143 என்பதால் ஒவ்வொரு சோடியின் கூடுதலும் 143. மொத்தம் 3003.'],
      [stage([0], 1, 'Split into two prefix sums', 'இரு தொடக்கக் கூடுதல்களாகப் பிரிக்கவும்'), stage([1, 2], 1, 'Evaluate and subtract the prefixes', 'தொடக்கக் கூடுதல்களைக் கண்டுக் கழிக்கவும்')]
    ),
    'c10-2-ex2-9-q1-iv': progression(
      ['The terms are successive squares, and 225 is the square of 15. The index for the square-sum formula is therefore 15.', 'உறுப்புகள் அடுத்தடுத்த வர்க்கங்கள். 225 என்பது 15-இன் வர்க்கம். எனவே வர்க்கக் கூடுதல் சூத்திரத்திற்கான இட எண் 15.'],
      ['Write the sum as squares from index 1 through index 15. Substitute that index in the square-sum formula and cancel the factors in the denominator before multiplying.', '1 முதல் 15 வரையிலான வர்க்கங்களின் கூடுதலாக எழுதுக. வர்க்கக் கூடுதல் சூத்திரத்தில் 15-ஐப் பிரதியிட்டு, பெருக்குவதற்கு முன் பகுதியில் உள்ள காரணிகளைச் சுருக்குக.'],
      ['As a direct check, the first ten squares add to 385. The last five squares add to 855. Their total is 1240.', 'நேரடிச் சரிபார்ப்பாக முதல் பத்து வர்க்கங்களின் கூடுதல் 385. கடைசி ஐந்து வர்க்கங்களின் கூடுதல் 855. மொத்தம் 1240.'],
      [stage([0], 1, 'Interpret the last square as an index', 'கடைசி வர்க்கத்தின் இட எண்ணைக் காண்க'), stage([1, 2], 1, 'Evaluate the square-sum formula', 'வர்க்கக் கூடுதல் சூத்திரத்தைக் கணக்கிடுக')]
    ),
    'c10-2-ex2-9-q1-v': {
      ...progression(
        ['The sum starts at the square of 6 and ends at the square of 21. All intervening indices are included, so only the first five squares must be removed from a prefix sum.', 'கூடுதல் 6-இன் வர்க்கத்தில் தொடங்கி 21-இன் வர்க்கத்தில் முடிகிறது. இடையிலுள்ள எல்லா இட எண்களும் அடங்கும். எனவே தொடக்கக் கூடுதலிலிருந்து முதல் ஐந்து வர்க்கங்களை மட்டும் நீக்க வேண்டும்.'],
        ['Use the square-sum formula twice, once through 21 and once through 5. Subtract the shorter total from the longer one.', 'வர்க்கக் கூடுதல் சூத்திரத்தை இருமுறை பயன்படுத்துக. ஒருமுறை 21 வரையும் மற்றொரு முறை 5 வரையும் காண்க. பெரிய கூடுதலிலிருந்து சிறிய கூடுதலைக் கழிக்கவும்.'],
        ['Split the requested indices into 6–10, 11–15 and 16–21. Direct square addition gives 330, 855 and 2071 for these groups, totaling 3256.', 'தேவையான இட எண்களை 6–10, 11–15, 16–21 எனப் பிரிக்கவும். வர்க்கங்களை நேரடியாகக் கூட்டினால் இக்குழுக்களுக்கு 330, 855, 2071 கிடைக்கும். மொத்தம் 3256.'],
        [stage([0], 1, 'Identify the excluded prefix', 'விலக்க வேண்டிய தொடக்கப் பகுதியைக் காண்க'), stage([1], 2, 'Evaluate the two square sums', 'இரு வர்க்கக் கூடுதல்களையும் காண்க'), stage([2], 2, 'Subtract to find the requested sum', 'கழித்து வேண்டிய கூடுதலைக் காண்க')]
      ),
      historicalMarks: 5
    },
    'c10-2-ex2-9-q1-vi': progression(
      ['The cubes begin at 10 cubed, not at 1 cubed. The cube-sum identity applies to a prefix starting at 1, so use a difference of prefixes.', 'கனங்கள் 1-இன் கனத்தில் அல்ல, 10-இன் கனத்தில் தொடங்குகின்றன. கனக் கூடுதல் முற்றொருமை 1-இல் தொடங்கும் பகுதிக்குப் பொருந்தும். எனவே இரு தொடக்கக் கூடுதல்களின் வித்தியாசத்தைப் பயன்படுத்துக.'],
      ['Find the triangular numbers through 20 and through 9. Square each to get its cube sum, then subtract to remove the part before 10 cubed.', '20 வரையும் 9 வரையும் உள்ள முக்கோண எண்களைக் காண்க. கனக் கூடுதலுக்காக இரண்டையும் தனித்தனியே வர்க்கப்படுத்தவும். பிறகு 10-இன் கனத்திற்கு முந்தைய பகுதியைக் கழிக்கவும்.'],
      ['The difference of 210 squared and 45 squared can be checked as 165 times 255. That product is also 42,075.', '210-இன் வர்க்கம், 45-இன் வர்க்கம் ஆகியவற்றின் வித்தியாசத்தை 165, 255 ஆகியவற்றின் பெருக்கலாகச் சரிபார்க்கலாம். அந்தப் பெருக்கற்பலனும் 42,075.'],
      [stage([0], 1, 'Separate the two cube-sum prefixes', 'இரு தொடக்கக் கனக் கூடுதல்களைப் பிரிக்கவும்'), stage([1, 2], 2, 'Apply the cube-sum identity and subtract', 'கனக் கூடுதல் முற்றொருமையைப் பயன்படுத்திக் கழிக்கவும்')]
    ),
    'c10-2-ex2-9-q1-vii': progression(
      ['This is the sequence of odd natural numbers starting at 1. The last value, 71, is not the term count.', 'இது 1-இல் தொடங்கும் ஒற்றை இயல் எண்களின் தொடர்வரிசை. கடைசி மதிப்பு 71 என்பது உறுப்புகளின் எண்ணிக்கை அல்ல.'],
      ['Use the nth odd number rule to find the position of 71. The sum of that many initial odd terms is the square of their count.', '71-இன் இடத்தைக் காண n-ஆம் ஒற்றை எண் விதியைப் பயன்படுத்துக. அந்த எண்ணிக்கையிலான தொடக்க ஒற்றை உறுப்புகளின் கூடுதல் அவற்றின் எண்ணிக்கையின் வர்க்கம்.'],
      ['The 36 odd numbers have endpoint mean 36 because 1 plus 71 is 72. Multiplying the mean by the count yields 1296.', '1, 71 ஆகியவற்றின் கூடுதல் 72. எனவே 36 ஒற்றை எண்களின் முனைச் சராசரி 36. சராசரியையும் உறுப்பெண்ணிக்கையையும் பெருக்கினால் 1296.'],
      [stage([0], 1, 'Find the number of odd terms', 'ஒற்றை உறுப்புகளின் எண்ணிக்கையைக் காண்க'), stage([1, 2], 1, 'Square the term count', 'உறுப்பெண்ணிக்கையை வர்க்கப்படுத்துக')]
    ),
    'c10-2-ex2-9-q2': progression(
      ['The ordinary sum through k is given. We need the sum of the cubes through the same last index, not the cube of the given sum.', 'k வரையிலான இயல் எண்களின் கூடுதல் கொடுக்கப்பட்டுள்ளது. அதே கடைசி இடம் வரையிலான கனங்களின் கூடுதலைக் காண வேண்டும். கொடுக்கப்பட்ட கூடுதலின் கனத்தைக் காண வேண்டியதில்லை.'],
      ['Use the sum-of-cubes identity: the cube sum equals the square of the natural-number sum. Because that sum is already known, no equation for k is needed.', 'கனங்களின் கூடுதல் இயல் எண்களின் கூடுதலின் வர்க்கத்திற்குச் சமம் என்ற முற்றொருமையைப் பயன்படுத்துக. அந்தக் கூடுதல் ஏற்கெனவே தெரியும் என்பதால் k-க்கான சமன்பாடு தேவையில்லை.'],
      ['The given natural-number sum is also the sum from 1 through 25. Direct summation of those 25 cubes gives the same 105,625.', 'கொடுக்கப்பட்ட இயல் எண் கூடுதல் 1 முதல் 25 வரையிலான கூடுதலும் ஆகும். அந்த 25 கனங்களையும் நேரடியாகக் கூட்டினால் அதே 105,625 கிடைக்கும்.'],
      [stage([0], 1, 'Connect the two sums', 'இரு கூடுதல்களையும் தொடர்புபடுத்துக'), stage([1], 1, 'Square the given sum', 'கொடுக்கப்பட்ட கூடுதலை வர்க்கப்படுத்துக')]
    ),
    'c10-2-ex2-9-q3': progression(
      ['The sum of cubes is given. The sum of the original natural numbers is positive, so it corresponds to a positive square root.', 'கனங்களின் கூடுதல் கொடுக்கப்பட்டுள்ளது. அசல் இயல் எண்களின் கூடுதல் மிகை. எனவே அது மிகை வர்க்கமூலத்திற்குப் பொருந்தும்.'],
      ['Use the cube-sum identity in reverse. Take the positive square root of 44,100 to recover the natural-number sum.', 'கனக் கூடுதல் முற்றொருமையைப் பின்னோக்கிப் பயன்படுத்துக. இயல் எண் கூடுதலைப் பெற 44,100-இன் மிகை வர்க்கமூலத்தைக் காண்க.'],
      ['Since 21 squared is 441, multiplying 21 by 10 makes its square one hundred times as large, or 44,100. This confirms the root 210.', '21-இன் வர்க்கம் 441. 21-ஐ 10 ஆல் பெருக்கினால் அதன் வர்க்கம் 100 மடங்காகி 44,100 ஆகும். எனவே வர்க்கமூலம் 210 என உறுதியாகிறது.'],
      [stage([0], 1, 'Relate the cube sum to a square', 'கனக் கூடுதலை ஒரு வர்க்கத்துடன் தொடர்புபடுத்துக'), stage([1], 1, 'Take the positive square root', 'மிகை வர்க்கமூலத்தைக் காண்க')],
      {0: {math: display(String.raw`\left(1+2+\dots+k\right)^2=44100`, '(1 + 2 + … + k)² = 44100.')}}
    ),
    'c10-2-ex2-9-q4': progression(
      ['The requested count tells how far the cube sum extends. The total is a square, so start by recovering the corresponding triangular number.', 'தேவையான உறுப்பெண்ணிக்கை கனக் கூடுதல் எங்கு முடிகிறது என்பதைக் குறிக்கிறது. மொத்தம் ஒரு வர்க்கம் என்பதால் அதற்குரிய முக்கோண எண்ணை முதலில் காண்க.'],
      ['Take the positive square root of 14,400. Set the sum of the first n natural numbers equal to that root. Solve the resulting quadratic and reject a negative count.', '14,400-இன் மிகை வர்க்கமூலத்தைக் காண்க. முதல் n இயல் எண்களின் கூடுதலை அந்த மூலத்திற்குச் சமமாக்குக. கிடைத்த இருபடிச் சமன்பாட்டைத் தீர்த்து எதிர்ம உறுப்பெண்ணிக்கையை விலக்குக.'],
      ['For 15 terms, the underlying natural-number sum is 120. Squaring gives 14,400. Adding or removing any of these positive cube terms changes the total strictly.', '15 உறுப்புகளுக்கு அடிப்படையான இயல் எண் கூடுதல் 120. அதன் வர்க்கம் 14,400. மிகையான கன உறுப்புகளில் ஒன்றைச் சேர்த்தாலோ நீக்கினாலோ கூடுதல் கண்டிப்பாக மாறும்.'],
      [stage([0], 1, 'Recover the triangular sum', 'முக்கோண எண் கூடுதலைப் பெறுக'), stage([1], 2, 'Solve and retain the positive count', 'தீர்த்து மிகை உறுப்பெண்ணிக்கையைத் தேர்ந்தெடுக்கவும்')]
    ),
    'c10-2-ex2-9-q5': progression(
      ['The cube sum of the first n natural numbers is 2025. The variable n counts terms, so it is positive and integral.', 'முதல் n இயல் எண்களின் கனக் கூடுதல் 2025. n உறுப்புகளை எண்ணுவதால் அது மிகை முழு எண்.'],
      ['Take the positive square root and multiply the resulting triangular-number equation by two. Find consecutive integers having that product.', 'மிகை வர்க்கமூலத்தைக் கண்டு, கிடைத்த முக்கோண எண் சமன்பாட்டை இருமடங்காக்குக. அந்தப் பெருக்கற்பலனைத் தரும் அடுத்தடுத்த முழுக்களைக் காண்க.'],
      ['The sum from 1 through 9 is 45. Its square equals 2025, while the preceding triangular number is 36 and produces only 1296.', '1 முதல் 9 வரையிலான கூடுதல் 45. அதன் வர்க்கம் 2025. அதற்கு முந்தைய முக்கோண எண் 36, அதன் வர்க்கம் 1296 மட்டுமே.'],
      [stage([0], 1, 'Find the natural-number sum', 'இயல் எண் கூடுதலைக் காண்க'), stage([1], 1, 'Find the integer term count', 'முழு உறுப்பெண்ணிக்கையைக் காண்க')]
    ),
    'c10-2-ex2-9-q6': {
      ...progression(
        ['The measurements are side lengths of separate square sheets. The required area is the sum of their individual areas, and every side length from 10 cm through 24 cm occurs once.', 'கொடுக்கப்பட்ட அளவுகள் தனித்தனி சதுரத் தாள்களின் பக்க நீளங்கள். வேண்டியது ஒவ்வொரு தாளின் பரப்புகளின் கூடுதல். 10 செ.மீ முதல் 24 செ.மீ வரையிலான ஒவ்வொரு பக்க நீளமும் ஒருமுறை வருகிறது.'],
        ['Square each side length to get its area. Use the square-sum formula through 24, then subtract the squares through 9 because no such smaller sheet is included.', 'ஒவ்வொரு பக்க நீளத்தையும் வர்க்கப்படுத்திப் பரப்பைக் காண்க. 24 வரையிலான வர்க்கக் கூடுதலைக் கண்டு, 9 வரையிலான வர்க்கங்களை நீக்குக. அந்தச் சிறிய அளவுகளில் தாள்கள் இல்லை.'],
        ['Group the areas by side lengths 10–14, 15–19 and 20–24. Their totals are 730, 1455 and 2430 square centimetres, directly confirming 4615 square centimetres.', 'பக்க நீளங்கள் 10–14, 15–19, 20–24 எனப் பரப்புகளைக் குழுவாக்குக. அவற்றின் கூடுதல்கள் முறையே 730, 1455, 2430 சதுர சென்டிமீட்டர். மொத்தம் 4615 சதுர சென்டிமீட்டர் என நேரடியாக உறுதியாகிறது.'],
        [stage([0], 2, 'Model the total as a difference of square sums', 'மொத்தத்தை வர்க்கக் கூடுதல்களின் வித்தியாசமாக எழுதுக'), stage([1], 3, 'Find the area in square centimetres', 'பரப்பைச் சதுர சென்டிமீட்டரில் காண்க')],
        {0: {math: display(String.raw`10^2+11^2+\dots+24^2=\sum_{k=1}^{24}k^2-\sum_{k=1}^{9}k^2`, '10² + 11² + … + 24² = (1² + … + 24²) − (1² + … + 9²).')}}
      ),
      historicalMarks: 5,
      answerMath: {
        en: display(String.raw`4615\,\mathrm{cm}^2`, '4615 cm²'),
        ta: display(String.raw`4615\,\text{செ.மீ}^2`, '4615 செ.மீ²')
      }
    },
    'c10-2-ex2-9-q7-i': progression(
      ['Each term is a difference of two cubes, one for an even integer and one for the preceding odd integer. The kth term uses the even integer twice k.', 'ஒவ்வோர் உறுப்பும் ஓர் இரட்டை முழுவின் கனத்திற்கும் அதற்கு முந்தைய ஒற்றை முழுவின் கனத்திற்கும் உள்ள வித்தியாசம். k-ஆம் உறுப்பில் இரட்டை முழு k-இன் இருமடங்கு.'],
      ['Expand the difference in terms of k. The cubic terms cancel, leaving square, linear and constant contributions. Sum each contribution from k equal to 1 through n.', 'வித்தியாசத்தை k மூலம் விரிக்கவும். கன உறுப்புகள் நீங்கி வர்க்க, நேரியல், மாறிலிப் பகுதிகள் எஞ்சும். ஒவ்வொரு பகுதியையும் k என்பது 1 முதல் n வரை கூட்டுக.'],
      ['For n equal to 1 the formula gives 7, which is 8 minus 1. For any later position, subtracting the previous formula value yields the same expanded quadratic as the corresponding cube difference.', 'n என்பது 1 எனில் சூத்திரம் 7-ஐத் தருகிறது. அது 8-இலிருந்து 1-ஐக் கழித்தது. எந்தப் பிந்தைய இடத்திற்கும் முந்தைய சூத்திர மதிப்பைக் கழித்தால் உரிய கன வித்தியாசத்திற்கு இணையான அதே இருபடிக் கோவை கிடைக்கிறது.'],
      [stage([0], 1, 'Express the kth cube difference', 'k-ஆம் கன வித்தியாசத்தை எழுதுக'), stage([1], 2, 'Apply the square and natural-number sums', 'வர்க்க, இயல் எண் கூடுதல்களைப் பயன்படுத்துக'), stage([2], 1, 'Collect the polynomial terms', 'பல்லுறுப்புக் கோவை உறுப்புகளைச் சேர்க்கவும்')]
    ),
    'c10-2-ex2-9-q7-ii': progression(
      ['Only eight differences are required. The general sum for n terms found in the preceding part applies with n equal to 8.', 'எட்டு வித்தியாசங்கள் மட்டுமே தேவை. முந்தைய பகுதியில் கண்ட n உறுப்புகளின் பொதுக் கூடுதல் சூத்திரத்தில் n-க்கு 8 எனப் பிரதியிடலாம்.'],
      ['Substitute the count into both powers in the general expression. Evaluate the cube and the square separately and add their weighted results.', 'பொதுக் கோவையின் இரு அடுக்குகளிலும் உறுப்பெண்ணிக்கையைப் பிரதியிடுக. கனத்தையும் வர்க்கத்தையும் தனித்தனியாகக் கண்டு, அவற்றின் உரிய மடங்குகளைக் கூட்டுக.'],
      ['The eight terms can also be added directly: 7, 37, 91, 169, 271, 397, 547 and 721. The first four add to 304 and the last four add to 1936, giving 2240.', 'எட்டு உறுப்புகளையும் நேரடியாகக் கூட்டலாம்: 7, 37, 91, 169, 271, 397, 547, 721. முதல் நான்கின் கூடுதல் 304. கடைசி நான்கின் கூடுதல் 1936. மொத்தம் 2240.'],
      [stage([0, 1], 1, 'Substitute eight into the general formula', 'பொதுச் சூத்திரத்தில் எட்டைப் பிரதியிடுக'), stage([2], 1, 'Add the weighted cube and square', 'கனத்தின் மடங்கையும் வர்க்கத்தின் மடங்கையும் கூட்டுக')]
    ),
    'c10-2-example-2-57': progression(
      ['Both parts add cubes. Part (i) starts from the first natural number. Part (ii) starts later, so the lower cubes must be excluded from the total.', 'இரு பகுதிகளும் கனங்களைக் கூட்டுகின்றன. முதல் பகுதி முதல் இயல் எண்ணில் தொடங்குகிறது. இரண்டாம் பகுதி பின்னர் தொடங்குவதால் முந்தைய கனங்களை மொத்தத்திலிருந்து நீக்க வேண்டும்.'],
      ['For the first part, square the triangular number at index 16. For the second, square the triangular numbers at indices 21 and 8 separately, then subtract.', 'முதல் பகுதிக்கு 16-ஆம் முக்கோண எண்ணை வர்க்கப்படுத்துக. இரண்டாம் பகுதிக்கு 21, 8 ஆகிய இடங்களின் முக்கோண எண்களைத் தனித்தனியே வர்க்கப்படுத்திப் பின் கழிக்கவும்.'],
      ['The first sum is 136 squared, equal to 18,496. The second is 231 squared minus 36 squared, which factors into 195 times 267 and gives 52,065.', 'முதல் கூடுதல் 136-இன் வர்க்கமான 18,496. இரண்டாவது 231-இன் வர்க்கத்திலிருந்து 36-இன் வர்க்கத்தைக் கழித்தது. காரணிப்படுத்தினால் 195 × 267, அதாவது 52,065.'],
      [stage([0, 1], 2, '(i) Sum cubes from the first natural number', '(i) முதல் இயல் எண்ணிலிருந்து கனங்களைக் கூட்டுக'), stage([2], 2, '(ii) Sum cubes over the later range', '(ii) பிந்தைய வரம்பிலுள்ள கனங்களைக் கூட்டுக')],
      {0: {en: 'Use the identity that the sum of cubes is the square of the ordinary sum.', ta: 'கனங்களின் கூடுதல் இயல் எண் கூடுதலின் வர்க்கத்திற்குச் சமம் என்ற முற்றொருமையைப் பயன்படுத்துக.'}}
    ),
    'c10-2-example-2-58': progression(
      ['The series starts at 1 and increases by 1. The index n is both the last number and the count, so only a positive integer can answer the question.', 'தொடர் 1-இல் தொடங்கி 1 வீதம் அதிகரிக்கிறது. n என்பது கடைசி எண்ணும் உறுப்பெண்ணிக்கையும் ஆகும். எனவே மிகை முழு எண் மட்டுமே விடையாகும்.'],
      ['Set the triangular-number formula equal to 666. Multiplying by two gives a product of consecutive integers. Factor the equivalent quadratic, then use the term-count constraint to choose the root.', 'முக்கோண எண் சூத்திரத்தை 666-க்குச் சமமாக்குக. இரண்டால் பெருக்கினால் அடுத்தடுத்த முழுக்களின் பெருக்கல் கிடைக்கும். அதற்கு இணையான இருபடிச் சமன்பாட்டைக் காரணிப்படுத்தி, உறுப்பெண்ணிக்கையின் நிபந்தனைக்கு ஏற்ற மூலத்தைத் தேர்ந்தெடுக்கவும்.'],
      ['Pair the 36 terms from opposite ends. First plus last is 37 and the same holds for each of the 18 pairs. Their total is 666. With one fewer term the sum would be strictly smaller.', '36 உறுப்புகளை எதிரெதிர் முனைகளிலிருந்து சோடியாக்குக. முதல், கடைசி உறுப்புகளின் கூடுதல் 37. 18 சோடிகளுக்கும் அதே கூடுதல். மொத்தம் 666. ஓர் உறுப்பைக் குறைத்தால் கூடுதல் கண்டிப்பாகச் சிறியதாகும்.'],
      [stage([0], 1, 'Set up the triangular-number equation', 'முக்கோண எண் சமன்பாட்டை அமைக்கவும்'), stage([1, 2], 1, 'Factor and choose the natural-number root', 'காரணிப்படுத்தி இயல் எண் மூலத்தைத் தேர்ந்தெடுக்கவும்')],
      {
        0: {en: 'Write the given sum with the natural-number formula and rearrange.', ta: 'கொடுக்கப்பட்ட கூடுதலை இயல் எண் சூத்திரத்தில் எழுதி மாற்றியமைக்கவும்.'},
        1: {mathTa: display(String.raw`\begin{aligned}(n+37)(n-36)&=0\\n&=-37\quad\text{அல்லது}\quad n=36\end{aligned}`, '(n + 37)(n − 36) = 0. n = −37 அல்லது n = 36.')},
        2: {mathTa: display(String.raw`n\in\mathbb{N}\quad\implies\quad n=36`, 'n ∈ ℕ என்பதால் n = 36.')}
      }
    ),
    'c10-2-ex2-10-q1': progression(
      ['The remainder is what remains after taking the largest possible whole number of groups of size b. It can be zero when a is a multiple of b, despite the Tamil stem’s reference to a positive remainder.', 'b அளவுள்ள முடிந்த அளவு முழுக் குழுக்களை எடுத்த பின் எஞ்சுவது மீதி. தமிழ் வினாவில் மீதி மிகை எனக் குறிப்பிடப்பட்டாலும், a என்பது b-இன் மடங்காக இருந்தால் மீதி பூச்சியமாகலாம்.'],
      ['The remainder cannot be negative. It must be less than b because a remainder of b or more would permit another full group. Find the choice that includes zero and excludes b.', 'மீதி எதிர்மமாக இருக்க முடியாது. அது b-ஐ விடச் சிறியது. b அல்லது அதைவிடப் பெரிய மீதி இருந்தால் மேலும் ஒரு முழுக் குழுவை எடுக்கலாம். பூச்சியத்தைச் சேர்த்து b-ஐ விலக்கும் தேர்வைக் காண்க.'],
      ['Dividing 12 by 3 gives remainder 0. Taking quotient 3 and remainder 3 would still add to 12 but would be an invalid division because the remainder would equal the divisor.', '12-ஐ 3 ஆல் வகுத்தால் மீதி 0. ஈவு 3, மீதி 3 என வைத்தாலும் 12 கிடைக்கும். ஆனால் மீதி வகுத்திக்குச் சமம் என்பதால் அது செல்லத்தக்க வகுத்தல் அல்ல.'],
      [stage([0, 1], 1, 'Apply the two bounds on the remainder', 'மீதியின் இரு எல்லைகளையும் பயன்படுத்துக')]
    ),
    'c10-2-ex2-10-q2': progression(
      ['We need all possible remainders of a positive integer’s cube on division by 9. Classifying the original integer modulo 3 gives three exhaustive cases.', 'மிகை முழுவின் கனத்தை 9 ஆல் வகுக்கும்போது கிடைக்கக்கூடிய அனைத்து மீதிகளையும் காண வேண்டும். அசல் முழுவை மட்டு 3-இல் பிரித்தால் மூன்று முழுமையான நிலைகள் கிடைக்கின்றன.'],
      ['Write the integer as three times an integer plus residue 0, 1 or 2. In its cubed expansion, all terms except the cube of that residue contain a factor of 9.', 'முழுவை ஓர் முழுவின் மும்மடங்குடன் மீதி 0, 1 அல்லது 2 கூட்டிய வடிவில் எழுதுக. அதன் கன விரிவில் மீதியின் கனத்தைத் தவிர மற்ற உறுப்புகள் அனைத்திலும் 9 காரணி உள்ளது.'],
      ['The positive inputs 3, 1 and 2 realize remainders 0, 1 and 8 respectively. No extra remainder can occur because the classification covers every integer.', 'மிகை உள்ளீடுகள் 3, 1, 2 முறையே 0, 1, 8 மீதிகளைத் தருகின்றன. இவ்வகைப்பாட்டில் எல்லா முழுக்களும் அடங்குவதால் கூடுதல் மீதி ஏற்படாது.'],
      [stage([0, 1], 1, 'Classify the cubes by the input modulo 3', 'உள்ளீட்டின் மட்டு 3 மதிப்பின்படி கனங்களை வகைப்படுத்துக')],
      {
        0: {
          en: 'Write the integer as 3k plus r. All additional terms in the cubed expansion are divisible by 9, so check only r equal to 0, 1 or 2.',
          ta: 'முழுவை 3k உடன் r கூட்டிய வடிவில் எழுதுக. கன விரிவில் r-இன் கனத்தைத் தவிர மற்றவை 9 ஆல் வகுபடும். எனவே r-க்கு 0, 1, 2 ஆகியவற்றை மட்டும் சோதிக்கவும்.',
          math: display(String.raw`\begin{aligned}(3k+r)^3&=27k^3+27k^2r+9kr^2+r^3\\(3k+r)^3&\equiv r^3\pmod9\\0^3&=0,\quad1^3=1,\quad2^3=8\end{aligned}`, '(3k + r)³ ≡ r³ (mod 9). 0³ = 0. 1³ = 1. 2³ = 8.')
        }
      }
    ),
    'c10-2-ex2-10-q3': {
      ...progression(
        ['The highest common factor of 65 and 117 must equal the expression involving m. Find the common factor before solving for m.', '65, 117 ஆகியவற்றின் மீப்பெரு பொது வகுத்தி m உள்ள கோவைக்குச் சமமாக வேண்டும். m-ஐத் தீர்க்கும் முன் பொது வகுத்தியைக் காண்க.'],
        ['Factor 65 and 117 by their shared factor 13. The remaining factors 5 and 9 are coprime, so the common factor is exactly 13. Substitute it and solve.', '65, 117 இரண்டிலும் பொதுக் காரணி 13-ஐப் பிரிக்கவும். எஞ்சிய 5, 9 சார்பகா எண்கள் என்பதால் மீப்பெரு பொது வகுத்தி சரியாக 13. அதைச் சமன்பாட்டில் பிரதியிட்டுத் தீர்க்கவும்.'],
        ['Twice 65 is 130. Subtract 117 to get 13, which divides both given numbers with coprime quotients.', '65-இன் இருமடங்கு 130. அதிலிருந்து 117-ஐக் கழித்தால் 13 கிடைக்கிறது. அது கொடுக்கப்பட்ட இரு எண்களையும் வகுத்துச் சார்பகா ஈவுகளைத் தருகிறது.'],
        [stage([0, 1], 1, 'Find the HCF and solve for m', 'மீ.பொ.வ. கண்டு m-ஐத் தீர்க்கவும்')]
      ),
      historicalMarks: 1
    },
    'c10-2-ex2-10-q4': progression(
      ['The options concern the sum of exponents in the prime factorization. An unwritten exponent on a prime factor is 1.', 'தேர்வுகள் பகாக் காரணிப்படுத்தலில் உள்ள அடுக்குக்குறிகளின் கூடுதலைக் குறிக்கின்றன. பகாக் காரணியின் அடுக்குக்குறி எழுதப்படாவிட்டால் அது 1.'],
      ['Divide 1729 by 7 to obtain 247. Factor 247 into 13 and 19. Each prime appears once, so add three copies of 1.', '1729-ஐ 7 ஆல் வகுக்க 247 கிடைக்கும். 247-ஐ 13, 19 எனக் காரணிப்படுத்துக. ஒவ்வொரு பகா எண்ணும் ஒருமுறை வருவதால் மூன்று ஒன்றுகளைக் கூட்டுக.'],
      ['The three primes multiply back to 1729. The product has no repeated prime factor, so summing their unit exponents gives 3.', 'மூன்று பகா எண்களையும் பெருக்கும்போது மீண்டும் 1729 கிடைக்கும். எந்தப் பகாக் காரணியும் மீண்டும் வரவில்லை. ஆகவே அவற்றின் 1 அடுக்குக்குறிகளின் கூடுதல் 3.'],
      [stage([0, 1], 1, 'Factor 1729 and add the exponents', '1729-ஐக் காரணிப்படுத்தி அடுக்குக்குறிகளைக் கூட்டுக')],
      {1: {math: display('1+1+1=3', '1 + 1 + 1 = 3.')}}
    ),
    'c10-2-ex2-10-q5': {
      ...progression(
        ['The smallest positive multiple common to 1 through 10 must include all prime powers needed by those numbers.', '1 முதல் 10 வரையிலான எண்களின் மிகச்சிறிய மிகைப் பொது மடங்கில், அந்த எண்களுக்குத் தேவையான எல்லாப் பகா அடுக்குகளும் இருக்க வேண்டும்.'],
        ['Use 8 for the largest required power of 2 and 9 for the largest required power of 3. Include the primes 5 and 7, then multiply.', 'தேவையான 2-இன் மிகப்பெரிய அடுக்கிற்கு 8-ஐயும் 3-இன் மிகப்பெரிய அடுக்கிற்கு 9-ஐயும் எடுத்துக்கொள்ளவும். பகா எண்களான 5, 7 ஆகியவற்றைச் சேர்த்துப் பெருக்கவும்.'],
        ['The product 2520 is divisible by every given number. It must contain 8, 9, 5 and 7 as factors, so reducing any of their prime powers would make at least one required division fail.', '2520 என்ற பெருக்கற்பலன் கொடுக்கப்பட்ட ஒவ்வொரு எண்ணாலும் வகுபடுகிறது. 8, 9, 5, 7 ஆகிய அனைத்தும் காரணிகளாகத் தேவை. எனவே அவற்றின் பகா அடுக்குகளில் ஒன்றைக் குறைத்தாலும் தேவையான வகுத்தல்களில் ஒன்று பொருந்தாது.'],
        [stage([0, 1], 1, 'Build the least common multiple', 'மீச்சிறு பொது மடங்கை அமைக்கவும்')],
        {0: {math: display(String.raw`2^3=8,\quad3^2=9,\quad5,\quad7`, '2³ = 8. 3² = 9. 5, 7.')}}
      ),
      historicalMarks: 1
    },
    'c10-2-ex2-10-q6': {
      ...progression(
        ['The exponent is a multiple of 4. Find the residue of one fourth power first to see what each repeated block contributes modulo 100.', 'அடுக்குக்குறி 4-இன் மடங்கு. ஒவ்வொரு மீளும் தொகுதியும் மட்டு 100-இல் எவ்வாறு செயல்படுகிறது என்று காண முதலில் நான்காம் அடுக்கின் மீதியைக் காண்க.'],
        ['Calculate the fourth power and reduce it modulo 100. Rewrite the original power as k copies of that fourth power. Multiplying any number of residue-one factors preserves residue one.', 'நான்காம் அடுக்கைக் கணக்கிட்டு மட்டு 100-இல் சுருக்குக. அசல் அடுக்கை அந்த நான்காம் அடுக்கின் k காரணிகளாக எழுதுக. மீதி ஒன்று கொண்ட எத்தனை காரணிகளைப் பெருக்கினாலும் மீதி ஒன்று மாறாது.'],
        ['The fourth power is 2401. Since it ends in 01, its remainder on division by 100 is 1. Multiplying two integers with those same last two digits yields last digits 01 again.', 'நான்காம் அடுக்கு 2401. அது 01-இல் முடிவதால் 100 ஆல் வகுத்த மீதி 1. அதே இரண்டு இறுதி இலக்கங்கள் உள்ள இரு முழுக்களைப் பெருக்கினாலும் இறுதி இலக்கங்கள் 01-லேயே முடியும்.'],
        [stage([0, 1, 2], 1, 'Find the residue of each fourth-power block', 'நான்காம் அடுக்குத் தொகுதியின் மீதியைக் காண்க')]
      ),
      historicalMarks: 1
    },
    'c10-2-ex2-10-q7': {
      ...progression(
        ['Each term after the first two is the sum of the immediately previous two. The starting values are 1 and 3, which differ from a Fibonacci list that starts with two ones.', 'முதல் இரு உறுப்புகளுக்குப் பிறகு ஒவ்வோர் உறுப்பும் உடனடியாக முந்தைய இரு உறுப்புகளின் கூடுதல். தொடக்க மதிப்புகள் 1, 3. இவை இரு ஒன்றுகளுடன் தொடங்கும் ஃபிபொனாச்சி பட்டியலைவிட வேறுபடுகின்றன.'],
        ['Find the third term first. Then use the second and third for the fourth, and the third and fourth for the fifth.', 'மூன்றாம் உறுப்பை முதலில் காண்க. இரண்டாம், மூன்றாம் உறுப்புகளால் நான்காம் உறுப்பையும், மூன்றாம், நான்காம் உறுப்புகளால் ஐந்தாம் உறுப்பையும் காண்க.'],
        ['Subtracting the fourth term 7 from the proposed fifth term 11 recovers 4, the third term. This reverses the final recurrence step.', 'கிடைத்த ஐந்தாம் உறுப்பு 11-இலிருந்து நான்காம் உறுப்பு 7-ஐக் கழித்தால் மூன்றாம் உறுப்பு 4 கிடைக்கிறது. இது கடைசி மீளுறவுப் படியைப் பின்னோக்கிச் செய்கிறது.'],
        [stage([0, 1], 1, 'Continue the recurrence through the fifth term', 'ஐந்தாம் உறுப்பு வரை மீளுறவைத் தொடர்க')],
        {0: {math: display(String.raw`F_3=1+3=4,\quad F_4=3+4=7`, 'F₃ = 1 + 3 = 4. F₄ = 3 + 4 = 7.')}}
      ),
      historicalMarks: 1
    },
    'c10-2-ex2-10-q8': progression(
      ['Starting at 1 and repeatedly adding 4 keeps the same remainder on division by 4. A valid listed term must meet that condition.', '1-இல் தொடங்கி மீண்டும் மீண்டும் 4-ஐக் கூட்டினால் 4 ஆல் வகுத்த மீதி மாறாது. பட்டியலிலுள்ள சரியான உறுப்பு அந்த நிபந்தனையை நிறைவு செய்ய வேண்டும்.'],
      ['Subtract 1 from each option or inspect its last two digits modulo 4. Only a number leaving remainder 1 belongs to the given progression.', 'ஒவ்வொரு தேர்விலிருந்தும் 1-ஐக் கழித்துச் சோதிக்கவும் அல்லது அதன் கடைசி இரு இலக்கங்களின் மட்டு 4 மதிப்பைப் பார்க்கவும். மீதி 1 தரும் எண் மட்டுமே கொடுக்கப்பட்ட தொடர்வரிசையில் இருக்கும்.'],
      ['For 7881 the matching index is 1971, a positive integer. The other candidates all leave remainder 3 when divided by 4.', '7881-க்கு பொருந்தும் இட எண் 1971. அது ஒரு மிகை முழு. மற்ற எல்லாத் தேர்வுகளையும் 4 ஆல் வகுத்தால் மீதி 3.'],
      [stage([0, 1], 1, 'Find the option with remainder one', 'மீதி ஒன்று தரும் தேர்வைக் காண்க')],
      {1: {math: display(String.raw`7881=4\times1970+1\implies n=1971`, '7881 = 4 × 1970 + 1. n = 1971.')}}
    ),
    'c10-2-ex2-10-q9': {
      ...progression(
        ['The sixth and seventh terms are weighted differently. Both come from the same first term and common difference.', 'ஆறாம், ஏழாம் உறுப்புகள் வெவ்வேறு எண்களால் பெருக்கப்படுகின்றன. இரண்டும் ஒரே முதல் உறுப்பு மற்றும் பொது வித்தியாசத்திலிருந்து வருகின்றன.'],
        ['Write the weighted equality in terms of the starting value and step. Expand and isolate the first term as a multiple of the step, then substitute into term thirteen.', 'பெருக்கப்பட்ட உறுப்புகளின் சமன்பாட்டை முதல் உறுப்பு, படி அளவு ஆகியவற்றால் எழுதுக. விரித்து முதல் உறுப்பைப் படியின் மடங்காகத் தனியாக்கிப் பின் பதின்மூன்றாம் உறுப்பில் பிரதியிடுக.'],
        ['Take any common difference. The implied sixth term is minus seven times that difference and the seventh is minus six times it. Their required products agree, and twelve steps from the first term lead to zero.', 'எந்தப் பொது வித்தியாசத்தையும் எடுத்துக்கொள்ளவும். அதன்படி ஆறாம் உறுப்பு அந்த வித்தியாசத்தின் எதிர்ம ஏழு மடங்கு. ஏழாம் உறுப்பு அதன் எதிர்ம ஆறு மடங்கு. வேண்டிய பெருக்கற்பலன்கள் சமம். முதல் உறுப்பிலிருந்து பன்னிரண்டு படிகள் சென்றால் பூச்சியம்.'],
        [stage([0, 1], 1, 'Use the weighted equality to find term thirteen', 'பெருக்கப்பட்ட சமன்பாட்டால் பதின்மூன்றாம் உறுப்பைக் காண்க')],
        {0: {math: display('6(a+5d)=7(a+6d)', '6(a + 5d) = 7(a + 6d).')}}
      ),
      historicalMarks: 1
    },
    'c10-2-ex2-10-q10': {
      ...progression(
        ['There are 31 terms, so the sixteenth term is in the middle with 15 terms on each side. In an arithmetic progression that middle term equals the mean.', '31 உறுப்புகள் உள்ளன. எனவே பதினாறாம் உறுப்பு நடுவில் உள்ளது. அதன் இருபுறமும் 15 உறுப்புகள். கூட்டுத் தொடர்வரிசையில் நடு உறுப்பு சராசரிக்குச் சமம்.'],
        ['Pair terms that are the same number of positions away from the center. Their offsets cancel and each pair sums to twice the middle value. Add the unpaired center afterward.', 'நடு உறுப்பிலிருந்து சம இடத் தொலைவில் உள்ள உறுப்புகளைச் சோடியாக இணைக்கவும். அவற்றின் மாற்றங்கள் நீங்கி ஒவ்வொரு சோடியும் நடு மதிப்பின் இருமடங்கைத் தரும். சோடியற்ற நடு உறுப்பைப் பிறகு சேர்க்கவும்.'],
        ['Fifteen pairs contribute thirty copies of m. The remaining center contributes one more copy, giving 31m.', 'பதினைந்து சோடிகள் m-இன் முப்பது மடங்கைத் தருகின்றன. எஞ்சிய நடு உறுப்பு மேலும் ஒரு m-ஐத் தருகிறது. மொத்தம் 31m.'],
        [stage([0, 1], 1, 'Multiply the middle value by the term count', 'நடு மதிப்பை உறுப்பெண்ணிக்கையால் பெருக்குக')],
        {
          0: {
            math: display(String.raw`\dfrac{t_1+t_{31}}2=t_{16}=m`, '(t₁ + t₃₁)/2 = t₁₆ = m.'),
            mathTa: display(String.raw`\dfrac{t_1+t_{31}}2=t_{16}=m`, '(t₁ + t₃₁)/2 = t₁₆ = m.')
          }
        }
      ),
      historicalMarks: 1
    },
    'c10-2-ex2-10-q11': progression(
      ['The unknown is how many terms have cumulative sum 120. The progression starts at 1 and then increases by 4 each time.', 'கூடுதல் 120 ஆக எத்தனை உறுப்புகள் தேவை என்பது தெரியாது. தொடர்வரிசை 1-இல் தொடங்கி ஒவ்வொரு முறையும் 4 அதிகரிக்கிறது.'],
      ['Substitute the first term and step into the arithmetic sum formula. Solve for a positive integer, or evaluate that simplified sum at the listed choices.', 'முதல் உறுப்பு, படி அளவு ஆகியவற்றைக் கூட்டுத் தொடரின் கூடுதல் சூத்திரத்தில் பிரதியிடுக. மிகை முழுத் தீர்வைக் காண்க அல்லது சுருக்கிய கூடுதல் சூத்திரத்தைத் தேர்வுகளில் பயன்படுத்துக.'],
      ['At eight terms the last is 29. The average of the first and last is 15, giving total 120. Every term is positive, so no other count can give the same total.', 'எட்டு உறுப்புகளுக்குக் கடைசி உறுப்பு 29. முதல், கடைசி உறுப்புகளின் சராசரி 15. மொத்தம் 120. ஒவ்வோர் உறுப்பும் மிகை என்பதால் வேறு எண்ணிக்கை இதே கூடுதலைத் தர முடியாது.'],
      [stage([0, 1], 1, 'Find the term count from the target sum', 'தேவையான கூடுதலிலிருந்து உறுப்பெண்ணிக்கையைக் காண்க')],
      {1: {math: display(String.raw`2n^2-n-120=0\implies (n-8)(2n+15)=0\implies n=8\quad(n>0)`, '2n² − n − 120 = 0. (n − 8)(2n + 15) = 0. As n > 0, n = 8.')}}
    ),
    'c10-2-ex2-10-q12': progression(
      ['A is one power of 2. B adds every smaller nonnegative power of 2 down through the zeroth power. There are 65 terms in B.', 'A என்பது 2-இன் ஓர் அடுக்கு. B என்பது அதைவிடச் சிறிய அடுக்குக்குறிகள் கொண்ட 2-இன் அடுக்குகளைப் பூச்சிய அடுக்கு வரை கூட்டுகிறது. B-இல் 65 உறுப்புகள் உள்ளன.'],
      ['Reorder B from smallest to largest and apply the finite geometric sum with initial term 1 and ratio 2. Compare it to A by subtraction.', 'B-ஐச் சிறியதிலிருந்து பெரியது வரை வரிசைப்படுத்தி முதல் உறுப்பு 1, விகிதம் 2 உள்ள முடிவுறு பெருக்குத் தொடரின் கூடுதல் சூத்திரத்தைப் பயன்படுத்துக. கழித்தல் மூலம் அதை A உடன் ஒப்பிடுக.'],
      ['Subtract B from twice B. Every interior power cancels, leaving two to the sixty-fifth power minus one. Therefore B is one below A.', 'B-இன் இருமடங்கிலிருந்து B-ஐக் கழிக்கவும். இடையிலுள்ள எல்லா அடுக்குகளும் நீங்கும். 2-இன் அறுபத்தைந்தாம் அடுக்கிலிருந்து ஒன்று கழித்த மதிப்பு எஞ்சும். எனவே B, A-வைவிட ஒன்று குறைவு.'],
      [stage([0, 1, 2], 1, 'Sum the powers of 2 and compare', '2-இன் அடுக்குகளைக் கூட்டி ஒப்பிடுக')],
      {
        0: {math: display(String.raw`B=1+2+2^2+\dots+2^{64}`, 'B = 1 + 2 + 2² + … + 2⁶⁴.')},
        1: {math: display(String.raw`B=\dfrac{2^{65}-1}{2-1}=2^{65}-1`, 'B = (2⁶⁵ − 1)/(2 − 1) = 2⁶⁵ − 1.')},
        2: {math: display('A-B=2^{65}-(2^{65}-1)=1', 'A − B = 2⁶⁵ − (2⁶⁵ − 1) = 1.')}
      }
    ),
    'c10-2-ex2-10-q13': progression(
      ['The listed fractions decrease. Test a common multiplier by dividing neighboring terms, then apply it once to the last displayed fraction.', 'கொடுக்கப்பட்ட பின்னங்கள் குறைகின்றன. அடுத்தடுத்த உறுப்புகளை வகுத்துப் பொதுப் பெருக்கியைச் சோதிக்கவும். பின்னர் அதைக் கடைசியாகக் காட்டிய பின்னத்திற்கு ஒருமுறை பயன்படுத்தவும்.'],
      ['Divide the second fraction by the first using a reciprocal. Verify that the ratio also carries the second to the third and the third to the fourth.', 'தலைகீழியைப் பயன்படுத்தி இரண்டாம் பின்னத்தை முதலாவதால் வகுக்கவும். அதே விகிதம் இரண்டாமதிலிருந்து மூன்றாவதையும் மூன்றாவதிலிருந்து நான்காவதையும் தருகிறதா எனச் சரிபார்க்கவும்.'],
      ['Multiplying one twenty-seventh by three-halves in reverse gives one eighteenth, the previous term. The choice two-thirds is the multiplier itself, which is not the next term.', 'இருபத்தேழில் ஒரு பங்கை இரண்டில் மூன்று பங்கால் பின்னோக்கிப் பெருக்கினால் முந்தைய உறுப்பு பதினெட்டில் ஒன்று கிடைக்கும். மூன்றில் இரண்டு பங்கு பெருக்கி மட்டுமே. அது அடுத்த உறுப்பு அல்ல.'],
      [stage([0, 1, 2], 1, 'Find and apply the common ratio', 'பொது விகிதத்தைக் கண்டுப் பயன்படுத்துக')],
      {0: {math: display(String.raw`r=\dfrac{\frac18}{\frac{3}{16}}=\dfrac18\times\dfrac{16}{3}=\dfrac23`, 'r = (1/8) ÷ (3/16) = 2/3.')}}
    ),
    'c10-2-ex2-10-q14': {
      ...progression(
        ['The new sequence selects every sixth term of an arithmetic progression. The question asks for a classification that works for any original common difference.', 'புதிய தொடர்வரிசை ஒரு கூட்டுத் தொடர்வரிசையின் ஒவ்வொரு ஆறாவது உறுப்பையும் தேர்வு செய்கிறது. அசல் பொது வித்தியாசம் எதுவாக இருந்தாலும் பொருந்தும் வகையைக் கேட்கிறது.'],
        ['A six-position jump adds the original common difference six times. Every consecutive pair in the new sequence is separated by the same jump, so its new difference stays constant.', 'ஆறு இடத் தாவலில் அசல் பொது வித்தியாசம் ஆறு முறை கூட்டப்படுகிறது. புதிய தொடர்வரிசையின் அடுத்தடுத்த சோடிகள் அனைத்தும் அதே தாவல் கொண்டவை. ஆகவே புதிய வித்தியாசம் மாறாது.'],
        ['Taking original difference 2 gives a selected difference of 12. Taking original difference zero gives a constant sequence, which is still an arithmetic progression. Across all choices of the original difference, the arithmetic classification always holds.', 'அசல் வித்தியாசம் 2 எனில் தேர்ந்தெடுத்த உறுப்புகளின் வித்தியாசம் 12. அசல் வித்தியாசம் பூச்சியம் எனில் மாறிலித் தொடர்வரிசை கிடைக்கும். அதுவும் கூட்டுத் தொடர்வரிசையே. அசல் வித்தியாசத்தின் எல்லா மதிப்புகளுக்கும் கூட்டுத் தொடர் வகை பொருந்துகிறது.'],
        [stage([0, 1], 1, 'Find the fixed step between selected terms', 'தேர்ந்தெடுத்த உறுப்புகளுக்கிடையிலான மாறாத படியைக் காண்க')],
        {0: {math: display(String.raw`t_n=a+(n-1)d\implies t_6=a+5d,\quad t_{12}=a+11d`, 'tₙ = a + (n − 1)d. t₆ = a + 5d. t₁₂ = a + 11d.')}}
      ),
      historicalMarks: 1
    },
    'c10-2-ex2-10-q15': {
      ...progression(
        ['The expression compares the sum of the first fifteen cubes with the ordinary sum of the first fifteen natural numbers. The cube sum is the square of that ordinary sum.', 'கோவை முதல் பதினைந்து கனங்களின் கூடுதலையும் முதல் பதினைந்து இயல் எண்களின் கூடுதலையும் ஒப்பிடுகிறது. கனக் கூடுதல் இயல் எண் கூடுதலின் வர்க்கம்.'],
        ['Find the ordinary sum using the triangular-number formula. Square that sum to obtain the cube sum, then subtract the ordinary sum once.', 'முக்கோண எண் சூத்திரத்தில் இயல் எண் கூடுதலைக் காண்க. கனக் கூடுதலைப் பெற அதை வர்க்கப்படுத்திப் பின் இயல் எண் கூடுதலை ஒருமுறை கழிக்கவும்.'],
        ['Factoring the difference gives the original sum times one less than itself. Multiplying 120 by 119 gives 14,280, confirming the chosen option.', 'வித்தியாசத்தைக் காரணிப்படுத்தினால் அசல் கூடுதலையும் அதைவிட ஒன்று குறைவான எண்ணையும் பெருக்க வேண்டும். 120-ஐ 119 ஆல் பெருக்கினால் 14,280. தேர்ந்தெடுத்த விடை உறுதியாகிறது.'],
        [stage([0, 1, 2], 1, 'Relate both sums and subtract', 'இரு கூடுதல்களையும் தொடர்புபடுத்திக் கழிக்கவும்')]
      ),
      historicalMarks: 1
    },
    'c10-2-unit-q1': progression(
      ['The expression is the difference of the square and the original positive integer. Divisibility by 2 means it must equal twice an integer in every case.', 'கோவை ஒரு மிகை முழுவின் வர்க்கத்திற்கும் அதே முழுவுக்கும் உள்ள வித்தியாசம். 2 ஆல் வகுபடும் என்றால் எல்லா நிலைகளிலும் ஒரு முழுவின் இருமடங்காக அமைய வேண்டும்.'],
      ['Factor out n. The two factors are consecutive, so one of them is even. Separately write the factored form for even and odd n to cover every positive integer.', 'n-ஐப் பொதுக் காரணியாக எடுக்கவும். இரு காரணிகளும் அடுத்தடுத்தவை என்பதால் ஒன்று இரட்டை. எல்லா மிகை முழுக்களையும் உள்ளடக்க n இரட்டை, ஒற்றை என இரு நிலைகளுக்கும் காரணிப்படுத்திய வடிவை எழுதுக.'],
      ['Subtracting 1 changes parity, so n and n minus one cannot both be odd. At the boundary n equal to 1, the product is zero, also a multiple of 2.', '1-ஐக் கழித்தால் இரட்டை அல்லது ஒற்றைத் தன்மை மாறும். எனவே n மற்றும் n-இலிருந்து ஒன்று கழித்த எண் இரண்டும் ஒற்றையாக முடியாது. n என்பது 1 என்ற எல்லையில் பெருக்கற்பலன் பூச்சியம். அதுவும் 2-இன் மடங்கு.'],
      [stage([0, 1], 1, 'Factor and split by parity', 'காரணிப்படுத்தி இரட்டை, ஒற்றை நிலைகளாகப் பிரிக்கவும்'), stage([2, 3], 1, 'Exhibit a factor of 2 in each case', 'இரு நிலைகளிலும் 2 காரணி இருப்பதைக் காட்டுக')]
    ),
    'c10-2-unit-q2-i': progression(
      ['The two kinds of milk are kept separate, but their cans have equal capacity and are filled without leftovers. The Tamil question explicitly requests the greatest capacity. The English condition by itself allows smaller capacities as well.', 'இரு வகைப் பாலும் தனித்தனியாக வைக்கப்படுகின்றன. ஆனால் கலன்களின் கொள்ளளவு சமம். மீதி இல்லாமல் நிரப்ப வேண்டும். தமிழ் வினா அதிகபட்சக் கொள்ளளவைத் தெளிவாகக் கேட்கிறது. ஆங்கில நிபந்தனை மட்டும் சிறிய கொள்ளளவுகளையும் அனுமதிக்கிறது.'],
      ['Find the largest common measure of the two volumes using Euclid’s algorithm. To describe every equal-capacity solution, use the fact that the can counts must have ratio five to three.', 'இரு பாலளவுகளின் மிகப்பெரிய பொது அளவை யூக்ளிடின் வழிமுறையால் காண்க. சமக் கொள்ளளவு உள்ள அனைத்துத் தீர்வுகளையும் விவரிக்க, கலன் எண்ணிக்கைகளின் விகிதம் ஐந்துக்கு மூன்று என்பதைப் பயன்படுத்துக.'],
      ['The two volumes are 5 and 3 full cans of size 35 litres. Since the counts 5 and 3 are coprime, any other pair must be a positive integer multiple of them and therefore uses the same or smaller cans.', 'இரு பாலளவுகளும் 35 லிட்டர் கொள்ளளவுள்ள முறையே 5, 3 முழுக் கலன்களாகின்றன. 5, 3 சார்பகா எண்கள். எனவே வேறு கலன் எண்ணிக்கைச் சோடி அவற்றின் மிகை முழு மடங்காக இருக்க வேண்டும். அதனால் கொள்ளளவு அதே அளவாகவோ சிறியதாகவோ இருக்கும்.'],
      [stage([0, 1, 2], 2, 'Find the greatest equal capacity', 'மிகப்பெரிய சமக் கொள்ளளவைக் காண்க'), stage([3], 1, 'Account for all smaller equal capacities', 'சிறிய சமக் கொள்ளளவுகள் அனைத்தையும் விவரிக்கவும்')]
    ),
    'c10-2-unit-q2-ii': progression(
      ['This part counts cow’s milk cans. The cow’s milk volume is 175 litres. Use the greatest capacity obtained in the preceding part unless a smaller equal capacity is specified.', 'இந்தப் பகுதியில் பசும்பால் கலன்களை எண்ண வேண்டும். பசும்பால் அளவு 175 லிட்டர். சிறிய சமக் கொள்ளளவு தனியாகக் கொடுக்கப்படாவிட்டால் முந்தைய பகுதியில் கண்ட அதிகபட்சக் கொள்ளளவைப் பயன்படுத்துக.'],
      ['Divide the cow’s milk volume by the common can capacity. For a 35-litre can this gives the greatest-capacity count. If the capacity is divided by a positive integer, the can count is multiplied by the same integer.', 'பசும்பாலின் அளவைப் பொதுக் கலன் கொள்ளளவால் வகுக்கவும். 35 லிட்டர் கலனுக்கு அதிகபட்சக் கொள்ளளவில் கிடைக்கும் எண்ணிக்கை தெரியும். கொள்ளளவை மிகை முழுவால் வகுத்தால் கலன் எண்ணிக்கை அதே முழுவால் பெருகும்.'],
      ['Five full cans of 35 litres contain exactly 175 litres. Halving the size to 17.5 litres would require ten cans, twice the greatest-capacity count.', '35 லிட்டர் கொள்ளளவுள்ள ஐந்து முழுக் கலன்களில் சரியாக 175 லிட்டர் அடங்கும். கொள்ளளவைப் பாதியாக்கி 17.5 லிட்டர் என வைத்தால் பத்துக் கலன்கள் தேவை. அது அதிகபட்சக் கொள்ளளவுக்கான எண்ணிக்கையின் இருமடங்கு.'],
      [stage([0, 1], 1, 'Count the cans of cow’s milk', 'பசும்பால் கலன்களின் எண்ணிக்கையைக் காண்க'), stage([2], 1, 'Describe the general equal-capacity count', 'சமக் கொள்ளளவிற்கான பொதுக் கலன் எண்ணிக்கையை விவரிக்கவும்')]
    ),
    'c10-2-unit-q2-iii': progression(
      ['Buffalo’s milk is sold in the same size can as cow’s milk, but its volume is 105 litres. This part asks how many of those cans hold the buffalo’s milk.', 'எருமைப்பாலும் பசும்பால் பயன்படுத்திய அதே அளவுள்ள கலனில் விற்கப்படுகிறது. ஆனால் எருமைப்பாலின் அளவு 105 லிட்டர். அதை எத்தனை கலன்களில் அடைக்கலாம் என்று இப்பகுதி கேட்கிறது.'],
      ['Divide 105 by 35 when the maximum capacity is used. For a smaller equal capacity of 35 divided by an integer, multiply the resulting count by that integer.', 'அதிகபட்சக் கொள்ளளவைப் பயன்படுத்தும்போது 105-ஐ 35 ஆல் வகுக்கவும். 35-ஐ ஒரு முழுவால் வகுத்த சிறிய சமக் கொள்ளளவிற்கு, கிடைத்த கலன் எண்ணிக்கையை அந்த முழுவால் பெருக்கவும்.'],
      ['The greatest-capacity count is 3, and three times 35 litres accounts for all 105 litres. The can-count ratio to the cow’s milk remains three to five.', 'அதிகபட்சக் கொள்ளளவில் எண்ணிக்கை 3. 35 லிட்டரின் மும்மடங்கு முழு 105 லிட்டரையும் நிரப்புகிறது. கலன் எண்ணிக்கையில் எருமைப்பாலுக்கும் பசும்பாலுக்கும் உள்ள விகிதம் மூன்றுக்கு ஐந்தாகவே இருக்கும்.'],
      [stage([0, 1], 1, 'Count the buffalo’s milk cans', 'எருமைப்பால் கலன்களின் எண்ணிக்கையைக் காண்க'), stage([2], 1, 'Scale the count for other equal capacities', 'மற்ற சமக் கொள்ளளவுகளுக்கு எண்ணிக்கையை மாற்றுக')]
    ),
    'c10-2-unit-q3': progression(
      ['The quotients of a, b and c are unknown, but their remainders are known. The weights 1, 2 and 3 multiply those remainders as well as the corresponding multiples of 13.', 'a, b, c ஆகியவற்றின் ஈவுகள் தெரியாது. ஆனால் அவற்றின் மீதிகள் தெரியும். 1, 2, 3 என்ற கெழுக்கள் 13-இன் உரிய மடங்குகளையும் மீதிகளையும் பெருக்குகின்றன.'],
      ['Write each input as a multiple of 13 plus its stated remainder. Build the weighted expression and reduce the weighted remainder sum modulo 13.', 'ஒவ்வோர் எண்ணையும் 13-இன் மடங்குடன் கொடுக்கப்பட்ட மீதியைக் கூட்டிய வடிவில் எழுதுக. கெழுக்கள் உள்ள கோவையை அமைத்து, மீதிகளின் எடைக் கூடுதலை மட்டு 13-இல் சுருக்குக.'],
      ['The weighted remainders are 9, 14 and 30. Their individual residues modulo 13 are 9, 1 and 4. These sum to 14, whose remainder is 1, confirming the result.', 'கெழுக்களால் பெருக்கப்பட்ட மீதிகள் 9, 14, 30. அவற்றை 13 ஆல் வகுத்த மீதிகள் 9, 1, 4. இவற்றின் கூடுதல் 14. அதன் மீதி 1. விடை உறுதியாகிறது.'],
      [stage([0], 1, 'Write the known quotient-remainder forms', 'தெரிந்த ஈவு, மீதி வடிவங்களை எழுதுக'), stage([1, 2], 1, 'Reduce the weighted remainder sum', 'மீதிகளின் எடைக் கூடுதலைச் சுருக்குக')]
    ),
    'c10-2-unit-q4': progression(
      ['The equality asks for an integer q that represents 107 in the given form. The printed English phrase “for any integer q” cannot mean every q, because the value would then vary with q.', 'கொடுக்கப்பட்ட வடிவில் 107-ஐ எழுதுவதற்கு ஒரு முழு எண் q தேவை. ஆங்கில அச்சில் உள்ள “எந்த q-க்கும்” என்பதை எல்லா q மதிப்புகளுக்கும் என எடுத்துக்கொள்ள முடியாது. அவ்வாறு எடுத்தால் கோவையின் மதிப்பு q-உடன் மாறும்.'],
      ['Use division by 4 to identify the quotient and remainder. Alternatively, subtract 3 from 107 and see whether the difference is divisible by 4.', 'ஈவையும் மீதியையும் காண 4 ஆல் வகுக்கவும். அல்லது 107-இலிருந்து 3-ஐக் கழித்து வித்தியாசம் 4 ஆல் வகுபடுகிறதா எனச் சோதிக்கவும்.'],
      ['Four times 26 is 104, and adding 3 gives 107. If two different q values gave 107, subtracting the two copies of the equality would give four times their difference equal to zero, which is impossible.', '26-இன் நான்கு மடங்கு 104. அதனுடன் 3-ஐக் கூட்டினால் 107. இரு வெவ்வேறு q மதிப்புகள் 107-ஐத் தந்தால், இரு சமன்களையும் கழிக்கும்போது அவற்றின் வித்தியாசத்தின் நான்கு மடங்கு பூச்சியமாக வேண்டும். அது முடியாது.'],
      [stage([0, 1], 2, 'Find and verify the unique quotient', 'ஒரே ஈவைக் கண்டு சரிபார்க்கவும்')]
    ),
    'c10-2-unit-q5': progression(
      ['Each subscript identifies a position of the same arithmetic progression. In the term at position m plus 1, the number of common differences added to the first term is m.', 'ஒவ்வொரு கீழொட்டும் அதே கூட்டுத் தொடர்வரிசையின் ஓர் இடத்தைக் குறிக்கிறது. m உடன் 1 கூட்டிய இடத்தின் உறுப்பில், முதல் உறுப்புடன் m பொது வித்தியாசங்கள் கூட்டப்படுகின்றன.'],
      ['Translate the given doubling condition into a relation for the first term and common difference. Replace that first term in the two target expressions, then compare them.', 'கொடுக்கப்பட்ட இருமடங்கு நிபந்தனையை முதல் உறுப்பு, பொது வித்தியாசம் ஆகியவற்றுக்கான உறவாக மாற்றுக. வேண்டிய இரு கோவைகளிலும் அந்த முதல் உறுப்பைப் பிரதியிட்டு ஒப்பிடுக.'],
      ['As an independent check, subtract twice the term at position m plus n plus one from the term at position three times m plus one. What remains is the same difference as in the given doubling condition, so it is zero.', 'தனியாகச் சரிபார்க்க, m-இன் மும்மடங்குடன் ஒன்று கூட்டிய இடத்தின் உறுப்பிலிருந்து, m, n மற்றும் ஒன்று சேர்ந்த இடத்தின் உறுப்பின் இருமடங்கைக் கழிக்கவும். எஞ்சுவது கொடுக்கப்பட்ட இருமடங்கு நிபந்தனையின் அதே வித்தியாசம். எனவே அது பூச்சியம்.'],
      [stage([0, 1], 2, 'Extract the relation from the given condition', 'கொடுக்கப்பட்ட நிபந்தனையிலிருந்து உறவைப் பெறுக'), stage([2, 3], 2, 'Compare the two required terms', 'வேண்டிய இரு உறுப்புகளையும் ஒப்பிடுக')]
    ),
    'c10-2-unit-q6': progression(
      ['Count the last term as the first in reverse order. The twelfth term from the end is therefore eleven backwards steps from −100.', 'கடைசி உறுப்பைப் பின்னோக்கு வரிசையின் முதல் உறுப்பாக எண்ணுக. எனவே கடைசியிலிருந்து பன்னிரண்டாம் உறுப்பு −100-இலிருந்து பதினொரு பின்னோக்கிப் படிகள் தொலைவில் உள்ளது.'],
      ['Forward steps subtract 2. Backward steps add 2. Start at the last value and move backward eleven times.', 'முன்னோக்கிப் படி 2-ஐக் கழிக்கிறது. பின்னோக்கிப் படி 2-ஐக் கூட்டுகிறது. கடைசி மதிப்பில் தொடங்கிப் பதினொரு முறை பின்னோக்கிச் செல்லவும்.'],
      ['There are 50 terms in the original list. The twelfth from the end is position 39 from the start, and the thirty-ninth negative even integer is −78.', 'அசல் பட்டியலில் 50 உறுப்புகள் உள்ளன. இறுதியிலிருந்து பன்னிரண்டாம் உறுப்பு தொடக்கத்திலிருந்து 39-ஆம் இடத்தில் உள்ளது. முப்பத்தொன்பதாவது எதிர்ம இரட்டை முழு −78.'],
      [stage([0, 1], 1, 'Identify the reverse step and step count', 'பின்னோக்கிப் படியையும் படிகளின் எண்ணிக்கையையும் காண்க'), stage([2], 1, 'Find the twelfth term from the end', 'கடைசியிலிருந்து பன்னிரண்டாம் உறுப்பைக் காண்க')]
    ),
    'c10-2-unit-q7': progression(
      ['The two progressions start at 2 and 7 and use the same step. The Tamil printed statement also equates their difference with the common step. The termwise gap is 5 for every index, while the common step is arbitrary.', 'இரு தொடர்வரிசைகளும் முறையே 2, 7-இல் தொடங்கி ஒரே படி அளவைப் பயன்படுத்துகின்றன. தமிழ் அச்சு வினா இரு வரிசைகளின் இடைவெளியையும் பொது வித்தியாசத்திற்குச் சமமாக்குகிறது. ஆனால் ஒரே இடத்திலுள்ள உறுப்புகளின் வித்தியாசம் எப்போதும் 5. பொது வித்தியாசம் தன்னிச்சையானது.'],
      ['Write the terms of both progressions with the same index and step. Subtract the one starting at 2 from the one starting at 7. The changes from the starting points cancel at every index.', 'இரு தொடர்வரிசைகளின் உறுப்புகளையும் ஒரே இட எண், படி அளவு மூலம் எழுதுக. 7-இல் தொடங்கும் தொடர்வரிசையின் உறுப்பிலிருந்து 2-இல் தொடங்கும் உறுப்பைக் கழிக்கவும். தொடக்கத்திலிருந்து ஏற்படும் மாற்றங்கள் ஒவ்வோர் இடத்திலும் நீங்குகின்றன.'],
      ['For example, a common step of 3 gives 29 and 34 at position ten, and 62 and 67 at position twenty-one. Both gaps are 5, which is distinct from the chosen step 3.', 'எடுத்துக்காட்டாகப் பொது வித்தியாசம் 3 எனில் பத்தாம் இடத்தில் 29, 34 மற்றும் இருபத்தொன்றாம் இடத்தில் 62, 67 கிடைக்கும். இரு இடைவெளிகளும் 5. அது தேர்ந்தெடுத்த 3 என்ற படி அளவிலிருந்து வேறுபடுகிறது.'],
      [stage([0], 1, 'Write both sequences with the shared step', 'பொதுப் படியுடன் இரு தொடர்வரிசைகளையும் எழுதுக'), stage([1, 2], 1, 'Compare positions 10 and 21', '10, 21 ஆகிய இடங்களை ஒப்பிடுக'), stage([3], 1, 'Prove the corresponding-term gap for every index', 'எல்லா இடங்களுக்கும் ஒத்த உறுப்புகளின் வித்தியாசத்தை நிறுவுக')]
    ),
    'c10-2-unit-q8': progression(
      ['The total saving after ten years is ₹16,500. Each new yearly amount is ₹100 more than the preceding yearly amount. The first yearly amount is unknown.', 'பத்து ஆண்டுகளின் மொத்தச் சேமிப்பு ₹16,500. ஒவ்வோர் புதிய ஆண்டிலும் முந்தைய ஆண்டைவிட ₹100 அதிகமாகச் சேமிக்கப்படுகிறது. முதல் ஆண்டு தொகை தெரியாது.'],
      ['Represent the ten yearly amounts as an arithmetic progression. Substitute the count, sum and difference in the formula and solve for its first term.', 'பத்து ஆண்டுத் தொகைகளைக் கூட்டுத் தொடர்வரிசையாக எழுதுக. உறுப்பெண்ணிக்கை, கூடுதல், வித்தியாசம் ஆகியவற்றைச் சூத்திரத்தில் பிரதியிட்டு முதல் உறுப்பைக் காண்க.'],
      ['Starting at ₹1,200, the tenth year is ₹2,100 after nine increases. Their mean is ₹1,650. Multiplying by ten gives the recorded total ₹16,500.', '₹1,200-இல் தொடங்கி ஒன்பது உயர்வுகளுக்குப் பின் பத்தாம் ஆண்டில் ₹2,100. இரு தொகைகளின் சராசரி ₹1,650. பத்தால் பெருக்கினால் கொடுக்கப்பட்ட மொத்தம் ₹16,500.'],
      [stage([0, 1], 1, 'Model the ten-year total', 'பத்து ஆண்டுக் கூடுதலுக்குச் சமன்பாடு அமைக்கவும்'), stage([2], 1, 'Solve for the first-year saving', 'முதல் ஆண்டு சேமிப்பைக் காண்க')]
    ),
    'c10-2-unit-q9': progression(
      ['The second and sixth terms are nonzero and four positions apart. Four multiplications determine the magnitude of the common ratio, but they cannot distinguish its sign.', 'இரண்டாம், ஆறாம் உறுப்புகள் பூச்சியமற்றவை. அவை நான்கு இடங்கள் தொலைவில் உள்ளன. நான்கு பெருக்கல்கள் பொது விகிதத்தின் அளவைத் தருகின்றன. ஆனால் விகிதத்தின் குறியை வேறுபடுத்த முடியாது.'],
      ['Divide the sixth term by the second, so the first term cancels. Solve the fourth-power equation for both real signs. Then recover the first term separately for each ratio.', 'ஆறாம் உறுப்பை இரண்டாமதால் வகுத்தால் முதல் உறுப்பு நீங்கும். நான்காம் அடுக்குச் சமன்பாட்டிற்கு இரு மெய்க் குறிகளுக்கும் தீர்வு காண்க. ஒவ்வொரு விகிதத்திற்கும் முதல் உறுப்பைத் தனியாகப் பெறுக.'],
      ['Whether the ratio is the positive or negative square root of 3, its fourth power is 9. After four steps from the same positive second term, both progressions therefore reach nine times the square root of 6.', 'விகிதம் 3-இன் மிகை அல்லது எதிர்ம வர்க்கமூலமாக இருந்தாலும் அதன் நான்காம் அடுக்கு 9. ஒரே மிகையான இரண்டாம் உறுப்பிலிருந்து நான்கு படிகளுக்குப் பிறகு இரண்டு தொடர்வரிசைகளும் 6-இன் வர்க்கமூலத்தின் ஒன்பது மடங்கை அடைகின்றன.'],
      [stage([0, 1], 2, 'Find both possible ratios', 'சாத்தியமான இரு விகிதங்களையும் காண்க'), stage([2, 3], 2, 'Recover the first terms and list both sequences', 'முதல் உறுப்புகளை மீட்டெடுத்து இரு தொடர்வரிசைகளையும் எழுதுக')]
    ),
    'c10-2-unit-q10': progression(
      ['The motorcycle loses 15% of its current value once each year. The question asks for its value three years from purchase, so apply three completed annual reductions.', 'வாகனத்தின் தற்போதைய மதிப்பில் ஆண்டுக்கு ஒருமுறை 15% குறைகிறது. வாங்கிய மூன்று ஆண்டுகளுக்குப் பின் மதிப்பு தேவை. எனவே மூன்று முழு ஆண்டு குறைவுகளைப் பயன்படுத்தவும்.'],
      ['After each reduction, 85% of the previous value remains. Multiply the starting value by that factor three times, and round only the final result as appropriate.', 'ஒவ்வொரு குறைவுக்குப் பிறகும் முந்தைய மதிப்பில் 85% எஞ்சும். தொடக்க மதிப்பை அந்தக் காரணியால் மும்முறை பெருக்கி, இறுதி மதிப்பை மட்டும் தேவையான அளவுக்கு முழுமையாக்கவும்.'],
      ['The successive values are ₹38,250, ₹32,512.50 and exactly ₹27,635.625. The last is ₹27,636 to the nearest rupee.', 'அடுத்தடுத்த மதிப்புகள் ₹38,250, ₹32,512.50 மற்றும் சரியாக ₹27,635.625. கடைசி மதிப்பை அருகிலுள்ள ரூபாய்க்கு முழுமையாக்கினால் ₹27,636.'],
      [stage([0], 1, 'Find the retained annual fraction', 'ஆண்டுதோறும் எஞ்சும் பின்னத்தைக் காண்க'), stage([1, 2], 1, 'Apply three reductions and round', 'மூன்று குறைவுகளைப் பயன்படுத்தி முழுமையாக்கவும்')]
    ),
    'c10-2-example-2-1': {
      ...progression(
        ["What does each full box represent when 34 cakes are grouped in fives?",
          "34 கேக்குகளை ஐந்து ஐந்தாகப் பிரிக்கும்போது, நிரம்பிய பெட்டி எதைக் குறிக்கும்?"],
        ["Find the largest multiple of 5 at or below 34. Use its quotient for the full boxes and subtract the multiple from 34 to count the leftovers.",
          "34-ஐ மிகாத மிகப்பெரிய 5-இன் மடங்கைக் காண்க. ஈவு நிரம்பிய பெட்டிகளைக் குறிக்கும். அந்த மடங்கை 34-லிருந்து கழித்து மீதிக் கேக்குகளைக் காண்க."],
        ["Six boxes hold 30 cakes, and 30 + 4 = 34. Four cakes cannot fill a seventh box.",
          "ஆறு பெட்டிகளில் 30 கேக்குகள் அமையும், மேலும் 30 + 4 = 34. நான்கு கேக்குகளால் ஏழாவது பெட்டியை நிரப்ப முடியாது."],
        [stage([0,1], 1, "Divide into full groups", "முழுக் குழுக்களாகப் பிரித்தல்"),
          stage([2], 1, "Interpret the quotient and remainder", "ஈவையும் மீதியையும் பொருள்படுத்துதல்")],
      {
        2: {mathTa: display(String.raw`\text{நிரம்பிய பெட்டிகள்}=6,\quad\text{மீதிக் கேக்குகள்}=4`, "நிரம்பிய பெட்டிகள் = 6, மீதிக் கேக்குகள் = 4")}
      }
      ),
      answerMath: {
        en: display(String.raw`\text{Full boxes}=6,\quad\text{Unpacked cakes}=4`, "Full boxes = 6, unpacked cakes = 4"),
        ta: display(String.raw`\text{நிரம்பிய பெட்டிகள்}=6,\quad\text{மீதிக் கேக்குகள்}=4`, "நிரம்பிய பெட்டிகள் = 6, மீதிக் கேக்குகள் = 4")
      }
    },
    'c10-2-example-2-2': progression(
        ["What bounds still constrain the remainder when a dividend or divisor is negative?",
          "வகுபடும் எண்ணோ வகுக்கும் எண்ணோ குறையாக இருந்தாலும், மீதிக்கு உரிய வரம்புகள் யாவை?"],
        ["For each pair, choose the greatest multiple of |b| at or below a, then write it as bq using the original sign of b. Subtract it from a.",
          "ஒவ்வொரு சோடிக்கும் a-ஐ மிகாத |b|-இன் மிகப்பெரிய மடங்கைத் தேர்ந்தெடுக்கவும். b-இன் அசல் குறியுடன் அம்மடங்கை bq என எழுதி, a-லிருந்து கழிக்கவும்."],
        ["The three remainders lie in the intervals 0 ≤ r < 5, 0 ≤ r < 3, and 0 ≤ r < 4 respectively. Adding each to its product bq recovers the dividend.",
          "மூன்று மீதிகளும் முறையே 0 ≤ r < 5, 0 ≤ r < 3, 0 ≤ r < 4 ஆகிய வரம்புகளில் உள்ளன. ஒவ்வொரு மீதியையும் அதற்குரிய bq உடன் கூட்டினால் வகுபடும் எண் கிடைக்கும்."],
        [stage([0,1], 1, "Use the remainder bound for the first pair", "முதல் சோடிக்கு மீதியின் வரம்பைப் பயன்படுத்துதல்"),
          stage([2], 1, "Use the negative divisor", "குறை வகுக்கும் எண்ணைக் கையாளுதல்"),
          stage([3], 1, "Handle both negative signs", "இரு குறை குறிகளையும் கையாளுதல்")]
    ),
    'c10-2-example-2-3': progression(
        ["How can one expression represent every odd integer, including negative examples?",
          "குறை ஒற்றை முழுக்கள் உட்பட எல்லா ஒற்றை முழுக்களையும் ஒரே கோவை மூலம் எவ்வாறு குறிக்கலாம்?"],
        ["Write the odd integer as 2k + 1. Square it and factor out 4 from the two terms containing k.",
          "ஒற்றை முழுவை 2k + 1 என எழுதுக. அதை வர்க்கம் செய்து, k உள்ள இரு உறுப்புகளிலிருந்து 4-ஐப் பொதுக்காரணியாக எடுக்கவும்."],
        ["The coefficient k(k + 1) is an integer. One of the successive integers k and k + 1 is even, so the square also leaves remainder 1 on division by 8.",
          "k(k + 1) ஒரு முழு. அடுத்தடுத்த இரு முழுக்களில் ஒன்று இரட்டை என்பதால் இப்பெருக்கற்பலனும் இரட்டை. எனவே ஒற்றை முழுவின் வர்க்கத்தை 8-ஆல் வகுத்தாலும் மீதி 1 கிடைக்கும்."],
        [stage([0,1], 1, "Represent and square the odd integer", "ஒற்றை முழுவை எழுதி வர்க்கம் செய்தல்"),
          stage([2], 1, "Identify the coefficient of 4", "4-இன் கெழுவைக் கண்டறிதல்")],
      {
        2: {mathTa: display(String.raw`\begin{aligned}x^2&=4k(k+1)+1\\&=4q+1,\quad q=k(k+1)\in\mathbb Z\end{aligned}`, "x² = 4k(k + 1) + 1 = 4q + 1, இங்கு q = k(k + 1) ஒரு முழு.")}
      }
    ),
    'c10-2-example-2-4': progression(
        ["Which fixed number must 55x − 325 equal?",
          "55x − 325 என்ற கோவை எந்த மாறாத எண்ணுக்குச் சமமாக வேண்டும்?"],
        ["Use the successive Euclidean remainders of 210 and 55 to find their highest common factor. Set the given expression equal to that factor.",
          "210, 55 ஆகியவற்றின் அடுத்தடுத்த யூக்ளிட் மீதிகளைக் கொண்டு மீப்பெரு பொது வகுத்தியைக் காண்க. கொடுக்கப்பட்ட கோவையை அதற்குச் சமப்படுத்துக."],
        ["Dividing 210 and 55 by 5 gives 42 and 11, which share no prime factor. Their highest common factor before division is 5, and 55 × 6 − 325 gives 5.",
          "210, 55 ஆகியவற்றை 5-ஆல் வகுக்க 42, 11 கிடைக்கின்றன. அவற்றுக்குப் பொதுவான பகாக் காரணி இல்லாததால், 210, 55 ஆகியவற்றின் மீப்பெரு பொது வகுத்தி 5. மேலும் 55 × 6 − 325 = 5."],
        [stage([0,1], 1, "Find the highest common factor", "மீப்பெரு பொது வகுத்தியைக் காணுதல்"),
          stage([2], 1, "Solve for x", "x-ஐக் காணுதல்")],
      {
        0: {mathTa: display(String.raw`\gcd(210,55)=55x-325`, "மீ.பெ.வ. (210, 55) = 55x − 325")}
      }
    ),
    'c10-2-example-2-5': progression(
        ["Which two numbers become exact multiples of the missing divisor once the given remainders are removed?",
          "கொடுக்கப்பட்ட மீதிகளைக் கழித்தால், எந்த இரு எண்கள் தேடும் வகுத்தியின் மடங்குகளாக அமையும்?"],
        ["Subtract 4 from 445 and 5 from 572. Find the highest common factor of the adjusted numbers and check that it exceeds both remainders.",
          "445-லிருந்து 4-ஐயும் 572-லிருந்து 5-ஐயும் கழிக்கவும். கிடைக்கும் எண்களின் மீப்பெரு பொது வகுத்தியைக் கண்டு, அது இரு மீதிகளையும் விடப் பெரியது எனச் சரிபார்க்கவும்."],
        ["The adjusted numbers are 63 × 7 and 63 × 9. Since 7 and 9 are coprime, the highest common factor is 63. Both given remainders are less than 63.",
          "மீதிகளைக் கழித்த எண்கள் 63 × 7, 63 × 9. 7, 9 சார்பகா எண்கள் என்பதால், மீப்பெரு பொது வகுத்தி 63. கொடுக்கப்பட்ட இரு மீதிகளும் 63-ஐ விடச் சிறியவை."],
        [stage([0], 1, "Remove the remainders", "மீதிகளைக் கழித்தல்"),
          stage([1,2], 1, "Find and check the largest divisor", "மிகப்பெரிய வகுத்தியைக் கண்டு சரிபார்த்தல்")],
      {
        0: {mathTa: display(String.raw`\gcd(445-4,572-5)=\gcd(441,567)`, "மீ.பெ.வ. (445 − 4, 572 − 5) = மீ.பெ.வ. (441, 567)")},
        2: {mathTa: display(String.raw`\begin{aligned}\gcd(441,567)&=63\\445&=63\times7+4\\572&=63\times9+5\end{aligned}`, "மீ.பெ.வ. (441, 567) = 63, 445 = 63 × 7 + 4, 572 = 63 × 9 + 5")}
      }
    ),
    'c10-2-example-2-7': progression(
        ["Which two visible leaf values let you fill a box before knowing m or n?",
          "m அல்லது n தெரியாமலேயே எந்த இரு கிளை நுனிகளின் மதிப்புகளைக் கொண்டு ஒரு பெட்டியை நிரப்பலாம்?"],
        ["Multiply the two bottom leaves. At each fork, multiply its two branch values to get the parent value.",
          "கீழே உள்ள இரு கிளை நுனிகளின் எண்களைப் பெருக்கவும். ஒவ்வொரு கிளைப் பிரிவிலும் இரு கிளைகளின் மதிப்புகளைப் பெருக்கி மேலுள்ள மதிப்பைக் காண்க."],
        ["The three leaves below n give 5 × 5 × 2 = 50. Including the two additional leaves 3 and 2 gives 300 at m.",
          "n-க்குக் கீழுள்ள மூன்று கிளை நுனிகளிலிருந்து 5 × 5 × 2 = 50 கிடைக்கிறது. மற்ற இரு கிளை நுனிகளின் எண்களான 3, 2-ஐயும் சேர்த்துப் பெருக்க m = 300 கிடைக்கும்."],
        [stage([0,1], 1, "Complete the lower branches", "கீழ்க் கிளைகளை நிறைவு செய்தல்"),
          stage([2], 1, "Complete the upper branches", "மேல் கிளைகளை நிறைவு செய்தல்")],
      {
        0: {mathTa: display(String.raw`\text{கீழ்ப் பெட்டி}\longrightarrow n\longrightarrow\text{மேல் பெட்டி}\longrightarrow m`, "கீழ்ப் பெட்டி → n → மேல் பெட்டி → m")},
        1: {mathTa: display(String.raw`\begin{aligned}\text{கீழ்ப் பெட்டி}&=5\times2=10\\n&=5\times10=50\end{aligned}`, "கீழ்ப் பெட்டி = 5 × 2 = 10, n = 5 × 10 = 50")},
        2: {mathTa: display(String.raw`\begin{aligned}\text{மேல் பெட்டி}&=3\times50=150\\m&=2\times150=300\end{aligned}`, "மேல் பெட்டி = 3 × 50 = 150, m = 2 × 150 = 300")}
      }
    ),
    'c10-2-example-2-8': {
      ...progression(
        ["What does the factor 2 in 6 tell you about its positive powers? What parity does a final digit of 5 imply?",
          "6-இல் உள்ள 2 என்ற காரணி அதன் மிகை அடுக்குகளைப் பற்றி என்ன கூறுகிறது? கடைசி இலக்கம் 5 எனில் அது இரட்டையா, ஒற்றையா?"],
        ["Write a positive power of 6 as a product of powers of 2 and 3. Compare its parity with the parity of integers ending in 5.",
          "6-இன் மிகை அடுக்கை 2, 3 ஆகியவற்றின் அடுக்குகளின் பெருக்கற்பலனாக எழுதுக. அதையும் 5-இல் முடியும் எண்களையும் இரட்டை, ஒற்றை அடிப்படையில் ஒப்பிடுக."],
        ["The first positive power ends in 6. Multiplication by 6 preserves that last digit since 6 × 6 ends in 6, so every later power also ends in 6.",
          "முதல் மிகை அடுக்கு 6-இல் முடிகிறது. 6 × 6 என்பது 6-இல் முடிவதால், மீண்டும் 6-ஆல் பெருக்கும்போதும் ஒன்றாம் இட இலக்கம் மாறாது. எனவே அடுத்தடுத்த அடுக்குகளும் 6-இலேயே முடியும்."],
        [stage([0,1], 1, "Show that the power is even", "அடுக்கு ஓர் இரட்டை எண் எனக் காட்டுதல்"),
          stage([2], 1, "Use the units digit", "ஒன்றாம் இட இலக்கத்தைப் பயன்படுத்துதல்")],
      {
        1: {mathTa: display(String.raw`n\ge1\implies 2\mid 6^n\implies 6^n\text{ ஓர் இரட்டை எண்}`, "n ≥ 1 எனில் 2 ஆனது 6ⁿ-ஐ வகுக்கும். எனவே 6ⁿ ஓர் இரட்டை எண்.")},
        2: {mathTa: display(String.raw`\text{கடைசி இலக்கம் }5\implies\text{ ஒற்றை எண்}`, "கடைசி இலக்கம் 5 எனில் அது ஓர் ஒற்றை எண்.")}
      }
      ),
      answerMath: {
        en: display(String.raw`6^n=2^n\times3^n\quad(n\ge1)`, "No. For n ≥ 1, 6ⁿ = 2ⁿ × 3ⁿ is even and cannot end in 5."),
        ta: display(String.raw`6^n=2^n\times3^n\quad(n\ge1)`, "முடியாது. n ≥ 1 எனில் 6ⁿ ஓர் இரட்டை எண் என்பதால் 5-இல் முடியாது.")
      }
    },
    'c10-2-example-2-9': {
      ...progression(
        ["Which factor is shared by the product and the number added to it?",
          "பெருக்கற்பலனுக்கும் அதனுடன் கூட்டப்படும் எண்ணுக்கும் பொதுவான காரணி எது?"],
        ["Factor 3 out of the sum. Check that 3 and the remaining factor are each greater than 1.",
          "கூட்டலில் 3-ஐப் பொதுக்காரணியாக எடுக்கவும். 3-உம் மீதமுள்ள காரணியும் 1-ஐ விடப் பெரியவை எனச் சரிபார்க்கவும்."],
        ["Direct multiplication gives 210 + 3 = 213. Its digit sum is 6, so 3 divides 213, and 213 is greater than 3.",
          "நேரடியாகப் பெருக்கிக் கூட்டினால் 210 + 3 = 213. அதன் இலக்கங்களின் கூடுதல் 6 என்பதால், 3 ஆனது 213-ஐ வகுக்கும். மேலும் 213 என்பது 3-ஐ விடப் பெரியது."],
        [stage([0,1], 1, "Factor out 3", "3-ஐப் பொதுக்காரணியாக எடுத்தல்"),
          stage([2], 1, "Classify the resulting number", "கிடைத்த எண்ணின் வகையைக் கூறுதல்")],
      {
        2: {mathTa: display(String.raw`213=3\times71\implies213\text{ ஒரு பகு எண்}`, "213 = 3 × 71. எனவே 213 ஒரு பகு எண்.")}
      }
      ),
      answerMath: {
        en: display(String.raw`213=3\times71\quad\text{(composite)}`, "Yes. 213 = 3 × 71, a composite number."),
        ta: display(String.raw`213=3\times71\quad\text{(பகு எண்)}`, "ஆம். 213 = 3 × 71 ஒரு பகு எண்.")
      }
    },
    'c10-2-example-2-10': {
      ...progression(
        ["Which exponents of 2 and 5 occur in 800, and why can you consider the smaller base first?",
          "800-இன் பகா காரணிப்படுத்தலில் 2, 5 ஆகியவற்றின் அடுக்குகள் யாவை? சிறிய அடிமானத்தை ஏன் முதலில் எடுத்துக்கொள்ளலாம்?"],
        ["Order the bases, then check whether the smaller can equal 1 or be at least 3. Use the two prime exponents to settle the case when it equals 2.",
          "இரு அடிமானங்களையும் ஏறுவரிசையில் அமைக்கவும். சிறிய அடிமானம் 1 ஆகவோ 3 அல்லது அதற்கு மேலாகவோ இருக்க முடியுமா எனக் காண்க. அது 2 ஆகும் நேர்வில் இரு பகாக் காரணிகளின் அடுக்குகளைப் பயன்படுத்தவும்."],
        ["Both 1⁸⁰⁰ × 800¹ and 2⁵ × 5² equal 800, and reversing each pair preserves the product. The textbook lists the pairs whose bases both exceed 1.",
          "1⁸⁰⁰ × 800¹, 2⁵ × 5² ஆகிய இரண்டும் 800-க்குச் சமம். ஒவ்வொரு சோடியின் வரிசையை மாற்றினாலும் பெருக்கற்பலன் மாறாது. இரு அடிமானங்களும் 1-ஐ விடப் பெரிய இரு வரிசைச் சோடிகளைப் பாடநூல் தருகிறது."],
        [stage([0,1,2], 1, "Factorise 800 and constrain the smaller base", "800-ஐக் காரணிப்படுத்திச் சிறிய அடிமானத்தின் வாய்ப்புகளைக் குறைத்தல்"),
          stage([3], 1, "Resolve the remaining case and list the pairs", "எஞ்சிய நேர்வைத் தீர்த்து வரிசைச் சோடிகளைப் பட்டியலிடுதல்")],
      {
        3: {
          en: "If a = 2, the factors of 5 in 800 come from b², so 5 divides b. Also 2ᵇ divides 800, giving b ≤ 5. Thus b = 5. Include a = 1, b = 800 and reverse both pairs.",
          ta: "a = 2 எனில், 800-இல் உள்ள 5 காரணிகள் b²-லிருந்து வர வேண்டும். எனவே 5 ஆனது b-ஐ வகுக்கும். மேலும் 2ᵇ ஆனது 800-ஐ வகுப்பதால் b ≤ 5. எனவே b = 5. a = 1, b = 800 என்ற தீர்வையும் சேர்த்து இரு சோடிகளின் வரிசை மாற்றங்களையும் காண்க.",
          math: display(String.raw`\begin{aligned}a=2&\implies 5\mid b,\quad 2^b\mid800\\&\implies 5\mid b,\quad b\le5\\&\implies b=5\end{aligned}`, "If a = 2, then 5 divides b and 2ᵇ divides 800. Thus b ≤ 5 and b = 5."),
          mathTa: display(String.raw`\begin{aligned}a=2&\implies 5\mid b,\quad 2^b\mid800\\&\implies 5\mid b,\quad b\le5\\&\implies b=5\end{aligned}`, "a = 2 எனில் 5 ஆனது b-ஐயும் 2ᵇ ஆனது 800-ஐயும் வகுக்கும். b ≤ 5 என்பதால் b = 5.")
        }
      }
      ),
      historicalMarks: 2,
      answerMath: {
        en: display(String.raw`\begin{aligned}(a,b)\in\{&(1,800),(800,1),\\&(2,5),(5,2)\}\end{aligned}`, "(a, b) = (1, 800), (800, 1), (2, 5), or (5, 2)"),
        ta: display(String.raw`\begin{aligned}(a,b)\in\{&(1,800),(800,1),\\&(2,5),(5,2)\}\end{aligned}`, "(a, b) = (1, 800), (800, 1), (2, 5) அல்லது (5, 2)")
      }
    },
    'c10-2-example-2-36': {
      ...progression(
        ["How can you find the first and last multiples of 7 strictly between 300 and 600?",
          "300-க்கும் 600-க்கும் இடையே உள்ள 7-இன் முதல் மற்றும் கடைசி மடங்குகளை எவ்வாறு காணலாம்?"],
        ["Locate the endpoint multiples. Count the steps of 7 between them and add one for the starting term. Multiply the term count by the mean of the endpoints.",
          "இரு எல்லைகளில் உள்ள மடங்குகளைக் காண்க. அவற்றுக்கு இடையிலுள்ள 7 அளவிலான இடைவெளிகளை எண்ணி, தொடக்க உறுப்புக்காக ஒன்றைக் கூட்டுக. உறுப்புகளின் எண்ணிக்கையை எல்லை உறுப்புகளின் சராசரியால் பெருக்குக."],
        ["The coefficients of 7 run from 43 through 85. Their sum is 43 × 64, so the required sum is 7 × 43 × 64 = 19,264.",
          "7-இன் மடங்குகளுக்குரிய கெழுக்கள் 43 முதல் 85 வரை அமையும். அவற்றின் கூடுதல் 43 × 64. எனவே தேவைப்படும் கூடுதல் 7 × 43 × 64 = 19,264."],
        [stage([0], 1, "Locate both endpoint multiples", "இரு எல்லை மடங்குகளைக் காணுதல்"),
          stage([1], 2, "Count the terms", "உறுப்புகளை எண்ணுதல்"),
          stage([2], 2, "Sum the arithmetic progression", "கூட்டுத் தொடர்வரிசையைக் கூட்டுதல்")]
      ),
      historicalMarks: 5
    },
    'c10-2-example-2-38': {
      ...progression(
        ["Which house number must be excluded from each side of the equality?",
          "சமன்பாட்டின் இருபுறமும் எந்த வீட்டின் எண்ணைச் சேர்க்கக் கூடாது?"],
        ["Let x be the house number. Write the sum after x as the sum from 1 to 49 minus the sum from 1 through x. Apply the triangular-number formula and solve.",
          "வீட்டு எண்ணை x என்க. 1 முதல் 49 வரையுள்ள கூடுதலிலிருந்து 1 முதல் x வரையுள்ள கூடுதலைக் கழித்து, x-க்குப் பிந்தைய கூடுதலை எழுதுக. இயல் எண்களின் கூடுதல் சூத்திரத்தைப் பயன்படுத்தித் தீர்க்கவும்."],
        ["The houses numbered 1 to 34 sum to 595. The 14 houses numbered 36 to 49 have mean 42.5 and sum to 595 as well.",
          "1 முதல் 34 வரையுள்ள வீட்டு எண்களின் கூடுதல் 595. 36 முதல் 49 வரையுள்ள 14 வீட்டு எண்களின் சராசரி 42.5 என்பதால், அவற்றின் கூடுதலும் 595."],
        [stage([0], 1, "Write the two equal sums", "சமமான இரு கூடுதல்களை எழுதுதல்"),
          stage([1], 1, "Apply the sum formula", "கூடுதல் சூத்திரத்தைப் பயன்படுத்துதல்"),
          stage([2,3], 3, "Solve for the positive house number", "மிகை வீட்டு எண்ணைக் கண்டறிதல்")]
      ),
      historicalMarks: 5
    },
    'c10-2-example-2-42': {
      ...progression(
        ["How many times is the common ratio applied to move from term 1 to term 8?",
          "முதல் உறுப்பிலிருந்து எட்டாவது உறுப்புக்குச் செல்லப் பொது விகிதத்தால் எத்தனை முறை பெருக்க வேண்டும்?"],
        ["Find the ratio from the first two terms, then apply it seven times to the first term. Simplify by cancelling powers of 3.",
          "முதல் இரு உறுப்புகளிலிருந்து பொது விகிதத்தைக் காண்க. அதனால் முதல் உறுப்பை ஏழு முறை பெருக்குக. 3-இன் அடுக்குகளைச் சுருக்குக."],
        ["Starting with the third term 1, five more divisions by 3 lead to the eighth term 1/243.",
          "மூன்றாவது உறுப்பான 1-லிருந்து தொடர்ந்து ஐந்து முறை 3-ஆல் வகுக்க எட்டாவது உறுப்பு 1/243 கிடைக்கும்."],
        [stage([0], 1, "Find the first term and common ratio", "முதல் உறுப்பையும் பொது விகிதத்தையும் காணுதல்"),
          stage([1], 1, "Evaluate the eighth term", "எட்டாவது உறுப்பைக் கணக்கிடுதல்")]
      ),
      historicalMarks: 2
    },
    'c10-2-example-2-51': {
      ...progression(
        ["What expression in a power of 10 yields k copies of 9, and how can you turn those digits into 5s?",
          "k முறை 9 என்ற இலக்கம் அமைய 10-இன் அடுக்கைப் பயன்படுத்தி எந்தக் கோவையை எழுதலாம்? அந்த இலக்கங்களை எவ்வாறு 5 ஆக மாற்றலாம்?"],
        ["Write the term with k copies of 5 as (5/9)(10ᵏ − 1). Sum the powers of 10 as a geometric progression and subtract one for each of the n terms.",
          "k முறை 5 என்ற இலக்கம் உள்ள உறுப்பை (5/9)(10ᵏ − 1) என எழுதுக. 10-இன் அடுக்குகளைப் பெருக்குத் தொடர்வரிசையாகக் கூட்டி, n உறுப்புகள் ஒவ்வொன்றிற்கும் ஒன்றைக் கழிக்கவும்."],
        ["For n = 1 and n = 2, the formula gives 5 and 60. In general its successive difference is (5/9)(10ⁿ − 1), the nth repeated-digit term.",
          "n = 1 மற்றும் n = 2 எனில் சூத்திரம் 5, 60 ஆகியவற்றைத் தருகிறது. பொதுவாகத் தொடர்ச்சியான இரு கூடுதல்களின் வித்தியாசம் (5/9)(10ⁿ − 1), அதுவே 5 என்ற இலக்கம் மீண்டும் வரும் n-வது உறுப்பு."],
        [stage([0], 1, "Rewrite the repeated digits", "மீண்டும் வரும் இலக்கங்களை மாற்றி எழுதுதல்"),
          stage([1], 2, "Separate the powers and the constants", "அடுக்குகளையும் மாறிலிகளையும் பிரித்தல்"),
          stage([2], 2, "Sum the geometric progression", "பெருக்குத் தொடர்வரிசையைக் கூட்டுதல்")],
        {
          0: {mathTa: display(String.raw`S_n=\frac59\left(9+99+999+\cdots+\underbrace{(10^n-1)}_{n\text{-வது உறுப்பு}}\right)`, "Sₙ = (5/9)[9 + 99 + 999 + ⋯ + (10ⁿ − 1)]")},
          1: {mathTa: display(String.raw`\begin{aligned}S_n&=\frac59\big[(10-1)+(100-1)+\cdots+(10^n-1)\big]\\&=\frac59\big[(10+100+\cdots+10^n)-n\big]\end{aligned}`, "Sₙ = (5/9)[(10 − 1) + (100 − 1) + ⋯ + (10ⁿ − 1)] = (5/9)[(10 + 100 + ⋯ + 10ⁿ) − n]")}
        }
      ),
      historicalMarks: 5
    },
    'c10-2-example-2-11': progression(
        ["Which nearby multiples of 7 differ from 70,004 and 778 by amounts below 7?",
          "70,004 மற்றும் 778 ஆகிய எண்களிலிருந்து 7-ஐ விடச் சிறிய அளவில் வேறுபடும், அருகிலுள்ள 7-இன் மடங்குகள் எவை?"],
        ["Subtract a convenient multiple of 7 from each number and retain the difference in the range 0 to 6.",
          "ஒவ்வொரு எண்ணிலிருந்தும் அருகிலுள்ள 7-இன் மடங்கைக் கழித்து, 0 முதல் 6 வரையிலான வித்தியாசத்தைக் காண்க."],
        ["The equalities 70,004 = 7 × 10,000 + 4 and 778 = 7 × 111 + 1 give valid remainders 4 and 1.",
          "70,004 = 7 × 10,000 + 4, 778 = 7 × 111 + 1. எனவே மீதிகள் 4, 1; இரண்டும் 7-ஐ விடச் சிறியவை."],
        [stage([0,1], 1, "Find the first remainder", "முதல் மீதியைக் காணுதல்"),
          stage([2], 1, "Find the second remainder", "இரண்டாம் மீதியைக் காணுதல்")]
      ),
    'c10-2-example-2-12': {
      ...progression(
        ["What must divide the difference between 15 and 3? When can 3 itself be the remainder?",
          "15, 3 ஆகியவற்றின் வித்தியாசத்தை எது வகுக்க வேண்டும்? எந்த நேர்வில் 3-ஐ மீதியாகக் கொள்ளலாம்?"],
        ["List all positive divisors of 15 − 3. Apply the additional bound 0 ≤ 3 < d for the textbook interpretation where 3 is the remainder.",
          "15 − 3-இன் அனைத்து மிகை வகுத்திகளையும் பட்டியலிடுக. பாடநூலின்படி 3-ஐ மீதியாகக் கொள்ள, கூடுதல் நிபந்தனையான 0 ≤ 3 < d-ஐப் பயன்படுத்துக."],
        ["The numbers 1, 2 and 3 divide the difference 12, and 15 leaves remainder 0 for each. The divisors 4, 6 and 12 each leave remainder 3.",
          "1, 2, 3 ஆகியவை 12-ஐ வகுக்கின்றன. அவை ஒவ்வொன்றாலும் 15-ஐ வகுக்கும்போது மீதி 0. 4, 6, 12 ஆகியவற்றால் வகுக்கும்போது மீதி 3."],
        [stage([0,1], 1, "List the congruence moduli", "ஒருங்கிசைவுக்கு உரிய மட்டுகளைப் பட்டியலிடுதல்"),
          stage([2], 1, "Check the remainder condition", "மீதிக்கான நிபந்தனையைச் சரிபார்த்தல்")],
        {
          1: {
          mathTa: display(String.raw`\text{12-இன் மிகை வகுத்திகள்}=\{1,2,3,4,6,12\}`, "12-இன் மிகை வகுத்திகள் = {1, 2, 3, 4, 6, 12}")
          },
          2: {
          en: "To make 3 the remainder on dividing 15 by d, use d > 3. The qualifying moduli are 4, 6 and 12.",
          ta: "15-ஐ d-ஆல் வகுக்கும்போது 3 மீதியாக அமைய d > 3 வேண்டும். இதை நிறைவு செய்யும் மட்டுகள் 4, 6, 12.",
          mathTa: display(String.raw`d>3,\quad d\mid12\implies d\in\{4,6,12\}`, "d > 3, மேலும் d ஆனது 12-ஐ வகுக்கும் எனில் d ∈ {4, 6, 12}.")
          }
        }
      ),
      answerMath: {
        en: display(String.raw`\begin{aligned}d&\in\{1,2,3,4,6,12\}\\d&\in\{4,6,12\}\quad\text{if the remainder is }3\end{aligned}`, "Congruence: d = 1, 2, 3, 4, 6, or 12. Remainder 3: d = 4, 6, or 12."),
        ta: display(String.raw`\begin{aligned}d&\in\{1,2,3,4,6,12\}\\d&\in\{4,6,12\}\quad\text{மீதி }3\text{ எனில்}\end{aligned}`, "ஒருங்கிசைவுக்கு d = 1, 2, 3, 4, 6, 12. மீதி 3 எனில் d = 4, 6, 12.")
      }
    },
    'c10-2-example-2-13': progression(
        ["In which part does increasing x increase the difference, and in which part does it decrease the difference?",
          "எந்தப் பகுதியில் x அதிகரிக்கும்போது வித்தியாசம் அதிகரிக்கும்? எந்தப் பகுதியில் அது குறையும்?"],
        ["Rewrite each congruence as a multiple of its modulus. In part (i), find the next multiple above 66. In part (ii), find the preceding multiple below 94.",
          "ஒவ்வொரு ஒருங்கிசைவையும் அதன் மட்டின் மடங்காக எழுதுக. பகுதி (i)-இல் 66-க்கு அடுத்த மிகை மடங்கையும், பகுதி (ii)-இல் 94-க்கு முந்தைய சிறிய மடங்கையும் காண்க."],
        ["For x = 2 in (i) the difference is 68, a multiple of 4. For x = 4 in (ii) the difference is 90, a multiple of 5. No earlier positive x reaches such a multiple.",
          "(i)-இல் x = 2 எனில் வித்தியாசம் 68, அது 4-இன் மடங்கு. (ii)-இல் x = 4 எனில் வித்தியாசம் 90, அது 5-இன் மடங்கு. இவற்றுக்கு முந்தைய மிகை x மதிப்புகளுக்கு அத்தகைய மடங்கு கிடைக்காது."],
        [stage([0,1], 1, "Use the next multiple of 4", "அடுத்த 4-இன் மடங்கைப் பயன்படுத்துதல்"),
          stage([2], 1, "Use the preceding multiple of 5", "முந்தைய 5-இன் மடங்கைப் பயன்படுத்துதல்")]
      ),
    'c10-2-example-2-14': {
      ...progression(
        ["What must hold for (11k + 1)/8 to be an integer?",
          "(11k + 1)/8 ஒரு முழுவாக அமைவதற்கு என்ன நிபந்தனை வேண்டும்?"],
        ["Rewrite 8x − 1 as 11k. Reduce 11k + 1 modulo 8 to solve for k, then substitute back into x.",
          "8x − 1-ஐ 11k என எழுதுக. k-ஐக் காண 11k + 1-ஐ மட்டு 8-இல் சுருக்கி, கிடைக்கும் மதிப்பை x-இல் பிரதியிடுக."],
        ["Multiplying the original congruence by 7 gives x ≡ 7 (mod 11), since 7 × 8 ≡ 1 (mod 11). This checks the full solution class.",
          "7 × 8 ≡ 1 (மட்டு 11) என்பதால், அசல் ஒருங்கிசைவை 7-ஆல் பெருக்க x ≡ 7 (மட்டு 11) கிடைக்கிறது. இது அனைத்து முழு எண் தீர்வுகளையும் சரிபார்க்கிறது."],
        [stage([0], 1, "Express the congruence using an integer parameter", "ஒரு முழு அளவுருவைக் கொண்டு ஒருங்கிசைவை எழுதுதல்"),
          stage([1,2], 1, "Derive all integer solutions", "அனைத்து முழு எண் தீர்வுகளையும் காணுதல்")],
        {
          1: {
          en: "Because 11 leaves remainder 3 on division by 8, the numerator is divisible by 8 exactly when 3k ≡ −1 ≡ 7 (mod 8). Multiplying by 3, which has inverse 3 modulo 8, gives k ≡ 5 (mod 8).",
          ta: "11-ஐ 8-ஆல் வகுத்தால் மீதி 3. எனவே தொகுதி 8-ஆல் வகுபடுவதற்கு 3k ≡ −1 ≡ 7 (மட்டு 8) தேவை. மட்டு 8-இல் 3-இன் பெருக்கல் நேர்மாறு 3, ஆகவே 3-ஆல் பெருக்க k ≡ 5 (மட்டு 8) கிடைக்கிறது.",
          math: display(String.raw`\begin{aligned}11k+1&\equiv 0\pmod{8}\\3k&\equiv 7\pmod{8}\\k&\equiv 5\pmod{8}\end{aligned}`, "11k + 1 ≡ 0 (mod 8) gives 3k ≡ 7, hence k ≡ 5."),
          mathTa: display(String.raw`\begin{aligned}11k+1&\equiv 0\pmod{8}\\3k&\equiv 7\pmod{8}\\k&\equiv 5\pmod{8}\end{aligned}`, "11k + 1 ≡ 0 (மட்டு 8) எனில் 3k ≡ 7. எனவே k ≡ 5.")
          },
          2: {
          en: "Write k = 5 + 8t for any integer t and substitute. The resulting class x = 7 + 11t gives every integer solution. Its positive members begin 7, 18, 29, 40.",
          ta: "எந்த முழு t-க்கும் k = 5 + 8t என எழுதி பிரதியிடுக. x = 7 + 11t என்பது அனைத்து முழு எண் தீர்வுகளையும் தருகிறது. அதன் மிகை உறுப்புகள் 7, 18, 29, 40 எனத் தொடங்குகின்றன.",
          math: display(String.raw`x=\frac{11(5+8t)+1}{8}=7+11t,\qquad t\in\mathbb Z`, "x = [11(5 + 8t) + 1]/8 = 7 + 11t, t an integer."),
          mathTa: display(String.raw`x=\frac{11(5+8t)+1}{8}=7+11t,\qquad t\in\mathbb Z`, "x = [11(5 + 8t) + 1]/8 = 7 + 11t, இங்கு t ஒரு முழு.")
          }
        }
      ),
      answerMath: {
        en: display(String.raw`x\equiv7\pmod{11}\quad\bigl(x=7+11t,\ t\in\mathbb Z\bigr)`, "x ≡ 7 (mod 11), equivalently x = 7 + 11t for every integer t."),
        ta: display(String.raw`x\equiv7\pmod{11}\quad\bigl(x=7+11t,\ t\in\mathbb Z\bigr)`, "x ≡ 7 (மட்டு 11), அதாவது எந்த முழு t-க்கும் x = 7 + 11t.")
      }
    },
    'c10-2-example-2-15': {
      ...progression(
        ["Which smaller power of 10 can you square to obtain 10⁴?",
          "10⁴-ஐப் பெற 10-இன் எந்தச் சிறிய அடுக்கை வர்க்கம் செய்யலாம்?"],
        ["Reduce 10² modulo 19 first. Square the resulting remainder and reduce it a second time.",
          "முதலில் 10²-ஐ மட்டு 19-இல் சுருக்குக. கிடைக்கும் மீதியை வர்க்கம் செய்து மீண்டும் மட்டு 19-இல் சுருக்குக."],
        ["The direct calculation 10,000 = 19 × 526 + 6 confirms that 6 is the least nonnegative representative. Adding multiples of 19 gives the same congruence class.",
          "10,000 = 19 × 526 + 6 என்பதால், குறையற்ற மிகச்சிறிய மீதி 6. 19-இன் முழு மடங்குகளைக் கூட்டினாலும் அதே ஒருங்கிசைவு கிடைக்கும்."],
        [stage([0,1], 1, "Reduce the square first", "முதலில் வர்க்கத்தைச் சுருக்குதல்"),
          stage([2], 1, "Find the least nonnegative residue", "குறையற்ற மிகச்சிறிய மீதியைக் காணுதல்")],
        {
          2: {
          en: "Squaring the reduced value gives 25, which is 19 + 6. Thus x ≡ 6 (mod 19), and 6 is the least nonnegative residue.",
          ta: "சுருக்கிய மதிப்பை வர்க்கம் செய்ய 25 கிடைக்கிறது. அது 19 + 6. எனவே x ≡ 6 (மட்டு 19); குறையற்ற மிகச்சிறிய மீதி 6.",
          math: display(String.raw`10^4\equiv 5^2\equiv 25\equiv 6\pmod{19}`, "10⁴ ≡ 5² ≡ 25 ≡ 6 (mod 19)."),
          mathTa: display(String.raw`10^4\equiv 5^2\equiv 25\equiv 6\pmod{19}`, "10⁴ ≡ 5² ≡ 25 ≡ 6 (மட்டு 19).")
          }
        }
      ),
      answerMath: {
        en: display(String.raw`x\equiv6\pmod{19}\quad(0\le x<19\implies x=6)`, "x ≡ 6 (mod 19); the least nonnegative residue is 6."),
        ta: display(String.raw`x\equiv6\pmod{19}\quad(0\le x<19\implies x=6)`, "x ≡ 6 (மட்டு 19); குறையற்ற மிகச்சிறிய மீதி 6.")
      }
    },
    'c10-2-example-2-16': {
      ...progression(
        ["What common factor of 3 and 15 would also have to divide 1 for a solution to exist?",
          "தீர்வு இருக்க வேண்டுமெனில் 3, 15 ஆகியவற்றின் எந்தப் பொது வகுத்தியும் 1-ஐ வகுக்க வேண்டும்?"],
        ["Rewrite the congruence as 3x − 1 = 15k. Isolate x and determine whether the resulting expression can be an integer.",
          "ஒருங்கிசைவை 3x − 1 = 15k என எழுதுக. x-ஐத் தனிமைப்படுத்திக் கிடைக்கும் கோவை ஒரு முழுவாக அமையுமா எனக் காண்க."],
        ["Every multiple of 15 is divisible by 3. If 3x − 15k equalled 1, then 3 would divide 1, which is impossible.",
          "15-இன் ஒவ்வொரு மடங்கையும் 3 வகுக்கும். 3x − 15k = 1 எனில் 3 ஆனது 1-ஐ வகுக்க வேண்டும். அது இயலாது."],
        [stage([0,1], 1, "Isolate the unknown", "தெரியாத எண்ணைத் தனிமைப்படுத்துதல்"),
          stage([2], 1, "Rule out an integer solution", "முழு எண் தீர்வு இல்லை எனக் காட்டுதல்")],
        {
          2: {
          mathTa: display(String.raw`5k\in\mathbb Z\implies 5k+\frac13\notin\mathbb Z`, "5k முழு என்பதால் 5k + 1/3 முழு அல்ல.")
          }
        }
      ),
      answerMath: {
        en: display(String.raw`\text{No integer solutions }(0)`, "No integer solutions (0)."),
        ta: display(String.raw`\text{முழு எண் தீர்வுகள் இல்லை }(0)`, "முழு எண் தீர்வுகள் இல்லை (0).")
      }
    },
    'c10-2-example-2-17': {
      ...progression(
        ["Which part of Wednesday 22:30 is the hour count, and which part is the minute count? How many midnights are crossed?",
          "புதன்கிழமை 22:30-இல் மணி எது, நிமிடம் எது? பயணத்தில் எத்தனை முறை நள்ளிரவைக் கடக்கிறார்?"],
        ["Convert the departure time and journey length to minutes. Divide their sum by 1,440 minutes per day, then use the quotient for the weekday and the remainder for the time.",
          "புறப்படும் நேரத்தையும் பயண நேரத்தையும் நிமிடங்களாக மாற்றுக. அவற்றின் கூடுதலை ஒரு நாளுக்குரிய 1,440 நிமிடங்களால் வகுக்கவும். ஈவு கிழமையையும் மீதி நேரத்தையும் தீர்மானிக்கும்."],
        ["After 24 hours it is Thursday at 22:30. Another 90 minutes reaches midnight, and the remaining 6 hours 30 minutes lead to Friday at 06:30.",
          "24 மணி நேரத்துக்குப் பின் வியாழக்கிழமை 22:30 ஆகும். மேலும் 90 நிமிடங்களில் நள்ளிரவை அடைந்து, எஞ்சிய 6 மணி 30 நிமிடங்களில் வெள்ளிக்கிழமை 06:30 ஆகும்."],
        [stage([0,1], 1, "Add the elapsed minutes and count days", "பயண நிமிடங்களைக் கூட்டி நாள்களைக் கணக்கிடுதல்"),
          stage([2], 1, "Read the weekday and local time", "கிழமையையும் நேரத்தையும் காணுதல்")],
        {
          0: {
          en: "Departure is 22 hours 30 minutes after Wednesday midnight. Convert this and the 32-hour journey to minutes before adding them.",
          ta: "புதன்கிழமை நள்ளிரவுக்குப் பிறகு 22 மணி 30 நிமிடங்களில் புறப்படுகிறார். புறப்படும் நேரத்தையும் 32 மணி நேரப் பயணத்தையும் நிமிடங்களாக மாற்றிக் கூட்டுக.",
          math: display(String.raw`22\times60+30=1350,\qquad 32\times60=1920`, "Departure offset 1,350 min, journey 1,920 min."),
          mathTa: display(String.raw`22\times60+30=1350,\qquad 32\times60=1920`, "புறப்படும் நேரத்தின் நிமிடங்கள் 1,350, பயண நேரத்தின் நிமிடங்கள் 1,920.")
          },
          1: {
          en: "The sum is 3,270 minutes after Wednesday midnight. Removing two full calendar days leaves 390 minutes after Friday midnight.",
          ta: "புதன்கிழமை நள்ளிரவிலிருந்து கூடுதல் 3,270 நிமிடங்கள். இரண்டு முழு நாள்களைக் கழித்தால் வெள்ளிக்கிழமை நள்ளிரவிலிருந்து 390 நிமிடங்கள் எஞ்சுகின்றன.",
          math: display(String.raw`1350+1920=3270=2\times1440+390`, "1,350 + 1,920 = 3,270 = 2 × 1,440 + 390."),
          mathTa: display(String.raw`1350+1920=3270=2\times1440+390`, "1,350 + 1,920 = 3,270 = 2 × 1,440 + 390.")
          },
          2: {
          en: "Two calendar days after Wednesday is Friday. The remaining 390 minutes are 6 hours 30 minutes, so the train arrives Friday at 06:30.",
          ta: "புதன்கிழமையிலிருந்து இரண்டு நாள்கள் கழித்து வெள்ளிக்கிழமை வரும். மீதமுள்ள 390 நிமிடங்கள் 6 மணி 30 நிமிடங்களுக்குச் சமம். எனவே வெள்ளிக்கிழமை 06:30-க்கு இரயில் வந்து சேரும்.",
          math: display(String.raw`390=6\times60+30`, "390 minutes = 6 hours 30 minutes."),
          mathTa: display(String.raw`390=6\times60+30`, "390 நிமிடங்கள் = 6 மணி 30 நிமிடங்கள்.")
          }
        }
      ),
      answerMath: {
        en: display(String.raw`\text{Friday at }06{:}30`, "Friday at 06:30."),
        ta: display(String.raw`\text{வெள்ளிக்கிழமை }06{:}30`, "வெள்ளிக்கிழமை 06:30.")
      }
    },
    'c10-2-example-2-18': {
      ...progression(
        ["Why can you remove whole groups of seven days when counting backwards from Monday?",
          "திங்கள்கிழமையிலிருந்து பின்னோக்கி எண்ணும்போது, ஏழு நாள்கள் கொண்ட முழுக் குழுக்களை ஏன் நீக்கலாம்?"],
        ["Assign codes to the weekdays. Subtract 75 from Monday’s code, take the least nonnegative residue modulo 7, and read the weekday.",
          "கிழமைகளுக்கு எண் குறியீடுகளை ஒதுக்குக. திங்கள்கிழமையின் குறியீட்டிலிருந்து 75-ஐக் கழித்து, மட்டு 7-க்குரிய குறையற்ற மிகச்சிறிய மீதியின் கிழமையைக் காண்க."],
        ["Seventy-five days is ten weeks and five days. Counting back five days from Monday gives Sunday, Saturday, Friday, Thursday, then Wednesday.",
          "75 நாள்கள் என்பது பத்து வாரங்களும் ஐந்து நாள்களும் ஆகும். திங்கள்கிழமையிலிருந்து ஐந்து நாள்கள் பின்னோக்கி எண்ண, ஞாயிறு, சனி, வெள்ளி, வியாழன், புதன் கிடைக்கும்."],
        [stage([0,1], 1, "Reduce the weekday code", "கிழமைக்குரிய எண்ணை மட்டில் சுருக்குதல்"),
          stage([2], 1, "Read the weekday", "கிழமையைக் காணுதல்")],
        {
          0: {
          mathTa: display(String.raw`\begin{aligned}\text{ஞாயிறு}&=0,\quad\text{திங்கள்}=1,\quad\text{செவ்வாய்}=2\\\text{புதன்}&=3,\quad\text{வியாழன்}=4,\quad\text{வெள்ளி}=5,\quad\text{சனி}=6\end{aligned}`, "ஞாயிறு 0, திங்கள் 1, செவ்வாய் 2, புதன் 3, வியாழன் 4, வெள்ளி 5, சனி 6.")
          },
          2: {
          mathTa: display(String.raw`1-75\equiv3\pmod7\implies\text{புதன்கிழமை}`, "1 − 75 ≡ 3 (மட்டு 7). எனவே புதன்கிழமை.")
          }
        }
      ),
      answerMath: {
        en: display(String.raw`\text{Wednesday}`, "Wednesday."),
        ta: display(String.raw`\text{புதன்கிழமை}`, "புதன்கிழமை.")
      }
    },
    'c10-2-example-2-19': progression(
        ["What changes in the denominator, the signed term and the decimal term in the three lists?",
          "மூன்று பட்டியல்களிலும் முறையே பகுதி, குறியுடன் கூடிய உறுப்பு, தசம உறுப்பு எவ்வாறு மாறுகின்றன?"],
        ["Keep the numerator of (i) fixed and add 4 to its denominator. For (ii), subtract 3 from each term. For (iii), divide each term by 10. Repeat each rule three times.",
          "(i)-இல் தொகுதியை மாற்றாமல் பகுதியுடன் 4-ஐக் கூட்டுக. (ii)-இல் ஒவ்வொரு உறுப்பிலிருந்தும் 3-ஐக் கழிக்கவும். (iii)-இல் ஒவ்வொரு உறுப்பையும் 10-ஆல் வகுக்கவும். ஒவ்வொரு விதியையும் மூன்று முறை பயன்படுத்துக."],
        ["The intended rules can also be written as 1/(4n − 2), 8 − 3n and 10¹⁻ⁿ. Substituting the next three indices in each confirms the continuations.",
          "முறையே 1/(4n − 2), 8 − 3n, 10¹⁻ⁿ எனப் பொது உறுப்புகளை எழுதலாம். ஒவ்வொன்றிலும் அடுத்த மூன்று உறுப்பு எண்களைப் பிரதியிட்டுத் தொடரைச் சரிபார்க்கவும்."],
        [stage([0,1], 1, "Extend the fractions", "பின்னங்களின் தொடரை நீட்டித்தல்"),
          stage([2], 1, "Extend the signed and decimal terms", "குறியுள்ள எண்கள் மற்றும் தசம எண்களின் தொடர்களை நீட்டித்தல்")],
        {
          0: {mathTa: display(String.raw`\begin{aligned}\text{(i) பகுதியுடன் }&4\text{ கூட்டுக}\\\text{(ii) உறுப்பிலிருந்து }&3\text{ கழிக்கவும்}\\\text{(iii) உறுப்பை }&10\text{-ஆல் வகுக்கவும்}\end{aligned}`, "(i) பகுதியுடன் 4 கூட்டுக, (ii) உறுப்பிலிருந்து 3 கழிக்கவும், (iii) உறுப்பை 10-ஆல் வகுக்கவும்.")}
        }
      ),
    'c10-2-example-2-20': progression(
        ["How does the position of each term determine its multiple, its numerator and denominator, or its sign?",
          "ஓர் உறுப்பின் இடம் அதன் மடங்கு, தொகுதி, பகுதி அல்லது குறியை எவ்வாறு தீர்மானிக்கிறது?"],
        ["Match n with the factor of 3 in (i), with the numerator and its successor in (ii), and with the exponent of 5 and the alternating sign in (iii).",
          "(i)-இல் 3-இன் மடங்கைக் குறிக்கும் எண்ணாக n-ஐப் பயன்படுத்துக. (ii)-இல் n மற்றும் n + 1-ஐத் தொகுதி, பகுதியாகப் பயன்படுத்துக. (iii)-இல் n-ஐ 5-இன் அடுக்கிலும் மாறி வரும் குறியிலும் பயன்படுத்துக."],
        ["At n = 3 the formulas give 9, 3/4 and 125. The third formula also gives −25 at n = 2, confirming the sign alternation.",
          "n = 3 எனில் சூத்திரங்கள் 9, 3/4, 125 தருகின்றன. மூன்றாவது சூத்திரத்தில் n = 2 எனில் −25 கிடைப்பதால் குறி மாறுவது உறுதியாகிறது."],
        [stage([0,1], 1, "Express the multiples and fractions using n", "மடங்குகளையும் பின்னங்களையும் n-ஐக் கொண்டு எழுதுதல்"),
          stage([2], 1, "Represent the alternating sign", "மாறி வரும் குறியைக் குறித்தல்")]
      ),
    'c10-2-example-2-21': progression(
        ["Which formula applies at position 11, and which applies at position 18?",
          "11-ஆம் உறுப்புக்கு எந்தக் கோவையைப் பயன்படுத்த வேண்டும்? 18-ஆம் உறுப்புக்கு எந்தக் கோவையைப் பயன்படுத்த வேண்டும்?"],
        ["Check whether each index is odd or even. Substitute an odd index into n(n + 3) and an even index into n² + 1.",
          "ஒவ்வோர் உறுப்பு எண்ணும் ஒற்றையா, இரட்டையா எனக் காண்க. ஒற்றை எண்ணை n(n + 3)-இலும் இரட்டை எண்ணை n² + 1-இலும் பிரதியிடுக."],
        ["The eleventh term is 11² + 3 × 11 = 154. The eighteenth term is exactly one more than 18² = 324.",
          "பதினொன்றாம் உறுப்பு 11² + 3 × 11 = 154. பதினெட்டாம் உறுப்பு 18² = 324-ஐ விட ஒன்று அதிகம்."],
        [stage([0,1], 1, "Use the odd-index formula", "ஒற்றை உறுப்பு எண்ணுக்கான கோவையைப் பயன்படுத்துதல்"),
          stage([2], 1, "Use the even-index formula", "இரட்டை உறுப்பு எண்ணுக்கான கோவையைப் பயன்படுத்துதல்")],
        {
          0: {mathTa: display(String.raw`a_n=\begin{cases}n(n+3)& n\text{ ஒற்றை எண்}\\n^2+1&n\text{ இரட்டை எண்}\end{cases}`, "n ஓர் ஒற்றை எண் எனில் aₙ = n(n + 3). n ஓர் இரட்டை எண் எனில் aₙ = n² + 1.")}
        }
      ),
    'c10-2-example-2-22': progression(
        ["Which two earlier terms are needed for each new term, and which goes in the denominator?",
          "புதிய ஒவ்வோர் உறுப்புக்கும் முந்தைய எந்த இரு உறுப்புகள் தேவை? அவற்றில் எது பகுதியில் இடம்பெறும்?"],
        ["Begin with the two given terms. For n = 3, 4 and 5, divide the immediately previous term by the sum of 3 and the term before it.",
          "கொடுக்கப்பட்ட முதல் இரு உறுப்புகளிலிருந்து தொடங்குக. n = 3, 4, 5 ஆகியவற்றுக்கு, உடனடியாக முந்தைய உறுப்பை அதற்கு முந்தைய உறுப்புடன் 3-ஐக் கூட்டிய கூடுதலால் வகுக்கவும்."],
        ["Check the final step in reverse: (1/52)(1/4 + 3) = 1/16, recovering the fourth term.",
          "கடைசிப் படியைத் தலைகீழாகச் சரிபார்க்க (1/52)(1/4 + 3) = 1/16 என நான்காவது உறுப்பு மீண்டும் கிடைக்கிறது."],
        [stage([0,1], 1, "Compute the third and fourth terms", "மூன்றாம், நான்காம் உறுப்புகளைக் கணக்கிடுதல்"),
          stage([2], 1, "Compute the fifth term", "ஐந்தாம் உறுப்பைக் கணக்கிடுதல்")]
      ),
    'c10-2-example-2-23': {
      ...progression(
        ["Which successive differences stay constant, and where is the first unequal pair?",
          "எந்தத் தொடர்களில் அடுத்தடுத்த உறுப்புகளின் வித்தியாசம் மாறாமல் உள்ளது? எந்தத் தொடரில் முதல் சமமற்ற வித்தியாசச் சோடி வருகிறது?"],
        ["Subtract each earlier term from the term immediately after it. In (i) and (iii), simplify to one common expression; in (ii), compare the first two differences.",
          "ஒவ்வோர் உறுப்பையும் அடுத்த உடனடி உறுப்பிலிருந்து கழிக்கவும். (i), (iii)-இல் ஒரே பொது வித்தியாசமாகச் சுருக்குக. (ii)-இல் முதல் இரு வித்தியாசங்களை ஒப்பிடுக."],
        ["The assumed continuations in (i) and (iii) have general terms n(x + 1) + 1 and (2n + 1)√2, giving differences x + 1 and 2√2. Part (ii) already has unequal differences 2 and 4.",
          "(i), (iii)-இன் கொடுக்கப்பட்ட அமைப்புகளுக்கான பொது உறுப்புகள் n(x + 1) + 1, (2n + 1)√2. அவற்றின் பொது வித்தியாசங்கள் x + 1, 2√2. (ii)-இல் 2, 4 என்ற வித்தியாசங்கள் சமமற்றவை."],
        [stage([0,1], 1, "Check the algebraic sequence", "இயற்கணிதத் தொடரைச் சரிபார்த்தல்"),
          stage([2], 1, "Check the numerical and radical sequences", "எண் மற்றும் வர்க்கமூலத் தொடர்களைச் சரிபார்த்தல்")],
        {
          1: {mathTa: display(String.raw`\begin{aligned}t_2-t_1&=(2x+3)-(x+2)=x+1\\t_3-t_2&=(3x+4)-(2x+3)=x+1\end{aligned}`, "அடுத்தடுத்த உறுப்புகளின் வித்தியாசம் x + 1.")},
          2: {mathTa: display(String.raw`\begin{aligned}\text{(ii)}\quad4-2&=2\ne4=8-4\\\text{(iii)}\quad 5\sqrt2-3\sqrt2&=7\sqrt2-5\sqrt2\\&=9\sqrt2-7\sqrt2=2\sqrt2\end{aligned}`, "(ii) வித்தியாசங்கள் 2, 4 என மாறுகின்றன. (iii) பொது வித்தியாசம் 2√2.")}
        }
      ),
      answerMath: {
        en: display(String.raw`\begin{aligned}\text{(i) A.P.}&\quad d=x+1\\\text{(ii) Not A.P.}&\\\text{(iii) A.P.}&\quad d=2\sqrt2\end{aligned}`, "(i) A.P. (ii) Not in A.P. (iii) A.P."),
        ta: display(String.raw`\begin{aligned}\text{(i) கூட்டுத் தொடர்வரிசை}&\quad d=x+1\\\text{(ii) கூட்டுத் தொடர்வரிசை அல்ல}&\\\text{(iii) கூட்டுத் தொடர்வரிசை}&\quad d=2\sqrt2\end{aligned}`, "(i) கூட்டுத் தொடர்வரிசை. (ii) கூட்டுத் தொடர்வரிசை அல்ல. (iii) கூட்டுத் தொடர்வரிசை.")
      }
    },
    'c10-2-example-2-24': progression(
        ["How many increments of 8 separate the first term from the fourth term?",
          "முதல் உறுப்புக்கும் நான்காம் உறுப்புக்கும் இடையே 8 என்ற அளவிலான எத்தனை இடைவெளிகள் உள்ளன?"],
        ["Start at 20 and repeatedly add 8. The nth term uses n − 1 increments.",
          "20-இல் தொடங்கி ஒவ்வொரு முறையும் 8-ஐக் கூட்டுக. n-வது உறுப்புக்கு n − 1 முறை கூட்ட வேண்டும்."],
        ["The differences 28 − 20, 36 − 28 and 44 − 36 are all 8. The rule tₙ = 8n + 12 gives all subsequent terms.",
          "28 − 20, 36 − 28, 44 − 36 ஆகிய வித்தியாசங்கள் அனைத்தும் 8. tₙ = 8n + 12 என்பது அடுத்தடுத்த உறுப்புகளைத் தருகிறது."],
        [stage([0,1], 1, "Generate terms using the common difference", "பொது வித்தியாசத்தைக் கொண்டு உறுப்புகளை உருவாக்குதல்"),
          stage([2], 1, "Write the progression", "கூட்டுத் தொடர்வரிசையை எழுதுதல்")]
      ),
    'c10-2-example-2-25': progression(
        ["How many steps of 12 are needed to reach the 15th and 24th terms from the first term?",
          "முதல் உறுப்பிலிருந்து 15-ஆம், 24-ஆம் உறுப்புகளை அடைய 12 என்ற அளவிலான எத்தனை படிகள் தேவை?"],
        ["Take a = 3 and d = 12. Substitute each requested index into a + (n − 1)d, then simplify the same expression with n left variable.",
          "a = 3, d = 12 என்க. கேட்கப்பட்ட ஒவ்வோர் உறுப்பு எண்ணையும் a + (n − 1)d-இல் பிரதியிடுக. பின்னர் n-ஐ மாறியாக வைத்துக் கோவையைச் சுருக்குக."],
        ["The formula 12n − 9 gives 3 at n = 1 and increases by 12 each step. In addition, the two requested terms differ by 279 − 171 = 9 × 12, as their indices differ by 9.",
          "12n − 9 என்பது n = 1 எனில் 3-ஐத் தருகிறது. ஒவ்வொரு படியிலும் 12 அதிகரிக்கிறது. கேட்கப்பட்ட உறுப்பு எண்களின் வித்தியாசம் 9 என்பதால் உறுப்புகளின் வித்தியாசம் 279 − 171 = 9 × 12."],
        [stage([0,1], 1, "Find both specified terms", "கேட்கப்பட்ட இரு உறுப்புகளைக் காணுதல்"),
          stage([2], 1, "Find the general term", "பொது உறுப்பைக் காணுதல்")]
      ),
    'c10-2-example-2-26': progression(
        ["Does (111 − 3)/3 count terms or gaps between terms?",
          "(111 − 3)/3 என்பது உறுப்புகளை எண்ணுகிறதா, உறுப்புகளுக்கு இடையிலுள்ள இடைவெளிகளை எண்ணுகிறதா?"],
        ["Find the common difference and divide the difference between the last and first terms by it. Add one to count the starting term.",
          "பொது வித்தியாசத்தைக் காண்க. கடைசி உறுப்புக்கும் முதல் உறுப்புக்கும் உள்ள வித்தியாசத்தை அதனால் வகுக்கவும். முதல் உறுப்பை எண்ணிக்கையில் சேர்க்க ஒன்றைக் கூட்டுக."],
        ["The terms are 3 × 1, 3 × 2 through 3 × 37. Their multipliers give an independent count of 37.",
          "உறுப்புகள் 3 × 1, 3 × 2 முதல் 3 × 37 வரை அமைகின்றன. மடங்குகளைக் குறிக்கும் எண்களின் எண்ணிக்கை 37."],
        [stage([0], 1, "Identify the endpoints and step", "எல்லை உறுப்புகளையும் பொது வித்தியாசத்தையும் காணுதல்"),
          stage([1,2], 1, "Count gaps and include the first term", "இடைவெளிகளை எண்ணி முதல் உறுப்பைச் சேர்த்தல்")]
      ),
    'c10-2-example-2-27': progression(
        ["How many common-difference steps separate terms 7 and 16?",
          "7-ஆம் மற்றும் 16-ஆம் உறுப்புகளுக்கு இடையே பொது வித்தியாசத்தின் எத்தனை படிகள் உள்ளன?"],
        ["Write each given term as a + (n − 1)d. Subtract the equations to remove a, then substitute to recover it and write the general term.",
          "கொடுக்கப்பட்ட ஒவ்வோர் உறுப்பையும் a + (n − 1)d என எழுதுக. சமன்பாடுகளைக் கழித்து a-ஐ நீக்குக. பின்னர் பிரதியிட்டு a-ஐக் கண்டு, பொது உறுப்பை எழுதுக."],
        ["At positions 7 and 16, 2n − 15 gives −1 and 17. Their difference of 18 across nine steps agrees with the common difference 2.",
          "7, 16 ஆகிய இடங்களில் 2n − 15 என்பது −1, 17 தருகிறது. ஒன்பது படிகளுக்கான வித்தியாசம் 18 என்பதால் பொது வித்தியாசம் 2."],
        [stage([0], 1, "Form two equations", "இரு சமன்பாடுகளை அமைத்தல்"),
          stage([1,2], 1, "Find the first term, common difference and general term", "முதல் உறுப்பு, பொது வித்தியாசம், பொது உறுப்பு ஆகியவற்றைக் காணுதல்")],
        {
          0: {mathTa: display(String.raw`\begin{aligned}t_7&=a+6d=-1 \quad (1)\\t_{16}&=a+15d=17 \quad (2)\end{aligned}`, "t₇ = a + 6d = −1 (1), t₁₆ = a + 15d = 17 (2).")},
          1: {mathTa: display(String.raw`\begin{aligned}(2)-(1):\quad9d&=18\implies d=2\\a+6(2)&=-1\implies a=-13\end{aligned}`, "(2) − (1) தருவது 9d = 18, எனவே d = 2. (1)-இல் பிரதியிட a = −13.")}
        }
      ),
    'c10-2-example-2-28': progression(
        ["Which part of each term is fixed, and which part changes with the index?",
          "ஒவ்வோர் உறுப்பிலும் மாறாத பகுதி எது? உறுப்பு எண்ணுக்கேற்ப மாறும் பகுதி எது?"],
        ["Use tᵣ = a + (r − 1)d for each given index. In (i), collect coefficients of a and d. In (ii), take pairwise differences to remove a before expanding.",
          "கொடுக்கப்பட்ட ஒவ்வோர் உறுப்பு எண்ணுக்கும் tᵣ = a + (r − 1)d-ஐப் பயன்படுத்துக. (i)-இல் a, d ஆகியவற்றின் கெழுக்களைத் தொகுக்கவும். (ii)-இல் விரிவுபடுத்துவதற்கு முன்னர் உறுப்புகளைச் சோடியாகக் கழித்து a-ஐ நீக்குக."],
        ["Regrouping (x − y)n + (y − z)l + (z − x)m by x, y and z gives the negative of the expression in (i). Therefore the two expressions vanish together.",
          "(x − y)n + (y − z)l + (z − x)m என்பதை x, y, z ஆகியவற்றின்படி தொகுத்தால் (i)-இல் உள்ள கோவையின் எதிர்மதிப்பு கிடைக்கும். எனவே இரு கோவைகளும் பூச்சியமாகும்."],
        [stage([0,1], 1, "Prove the first cyclic identity", "முதல் சுழற்சி முற்றொருமையை நிறுவுதல்"),
          stage([2], 1, "Prove the second cyclic identity", "இரண்டாம் சுழற்சி முற்றொருமையை நிறுவுதல்")]
      ),
    'c10-2-example-2-29': progression(
        ["What happens to the offsets when four terms are spaced symmetrically about their mean?",
          "சராசரியைச் சுற்றி நான்கு உறுப்புகளைச் சமச்சீராக அமைக்கும்போது, அவற்றின் விலகல்களுக்கு என்ன ஆகும்?"],
        ["Use offsets −3d, −d, d and 3d about the mean a. The sum gives a, and the sum of squares gives d² after the mixed terms cancel.",
          "சராசரி a-ஐச் சுற்றி −3d, −d, d, 3d என்ற விலகல்களைப் பயன்படுத்துக. கூடுதல் a-ஐத் தருகிறது. கலப்பு உறுப்புகள் நீங்கியபின் வர்க்கங்களின் கூடுதல் d²-ஐத் தருகிறது."],
        ["The numbers sum to 28, their squares sum to 276, and adjacent values differ by 4 in increasing order. Reversing the order gives common difference −4.",
          "எண்களின் கூடுதல் 28, அவற்றின் வர்க்கங்களின் கூடுதல் 276. ஏறுவரிசையில் அடுத்தடுத்த எண்களின் வித்தியாசம் 4. வரிசையை மாற்றினால் பொது வித்தியாசம் −4."],
        [stage([0,1], 1, "Find the mean of the four terms", "நான்கு உறுப்புகளின் சராசரியைக் காணுதல்"),
          stage([2,3], 1, "Use the sum of squares to find the terms", "வர்க்கங்களின் கூடுதலைக் கொண்டு உறுப்புகளைக் காணுதல்")]
      ),
    'c10-2-example-2-31': progression(
        ["Why is the common difference negative, and how many steps lie between the first and fifteenth terms?",
          "பொது வித்தியாசம் ஏன் குறை எண்? முதல் மற்றும் பதினைந்தாம் உறுப்புகளுக்கு இடையே எத்தனை படிகள் உள்ளன?"],
        ["Convert the mixed numbers to quarters, then use the first term and the common difference in the sum formula for n = 15.",
          "கலப்பு எண்களைக் நான்கில் ஒரு பங்குகளாக மாற்றுக. பின் முதல் உறுப்பையும் பொது வித்தியாசத்தையும் n = 15 என்ற கூடுதல் சூத்திரத்தில் பயன்படுத்துக."],
        ["The fifteenth term is −5/2. The mean of 8 and −5/2 is 11/4, so fifteen times that mean again gives 165/4.",
          "பதினைந்தாம் உறுப்பு −5/2. 8, −5/2 ஆகியவற்றின் சராசரி 11/4. இந்தச் சராசரியை 15-ஆல் பெருக்க மீண்டும் 165/4 கிடைக்கும்."],
        [stage([0], 1, "Find the fractional common difference", "பின்ன வடிவப் பொது வித்தியாசத்தைக் காணுதல்"),
          stage([1,2], 1, "Calculate the sum", "கூடுதலைக் கணக்கிடுதல்")]
      ),
    'c10-2-example-2-32': progression(
        ["How many steps of 0.03 take you from the first term 0.40 to the last term 1?",
          "முதல் உறுப்பு 0.40-லிருந்து கடைசி உறுப்பு 1-ஐ அடைய 0.03 என்ற அளவிலான எத்தனை படிகள் தேவை?"],
        ["Divide the total increase by 0.03 and add one to count the first term too. Multiply the resulting term count by the mean of the endpoints.",
          "மொத்த அதிகரிப்பை 0.03-ஆல் வகுக்கவும். முதல் உறுப்பையும் எண்ணிக்கையில் சேர்க்க ஒன்றைக் கூட்டுக. கிடைக்கும் எண்ணிக்கையை எல்லை உறுப்புகளின் சராசரியால் பெருக்குக."],
        ["In hundredths the list is 40, 43, …, 100. It has 21 terms with average 70 hundredths, so the total is 1,470 hundredths.",
          "நூறில் ஒரு பங்குகளாக எழுதினால் 40, 43, …, 100. அதன் 21 உறுப்புகளின் சராசரி 70 நூற்றிலொரு பங்குகள். எனவே கூடுதல் 1,470 நூற்றிலொரு பங்குகள்."],
        [stage([0,1], 1, "Find the number of terms", "உறுப்புகளின் எண்ணிக்கையைக் காணுதல்"),
          stage([2], 1, "Use the endpoint sum formula", "எல்லை உறுப்புகளைக் கொண்ட கூடுதல் சூத்திரத்தைப் பயன்படுத்துதல்")]
      ),
    'c10-2-example-2-33': progression(
        ["Why must the unknown number of terms be a positive integer?",
          "தெரியாத உறுப்புகளின் எண்ணிக்கை ஏன் ஒரு மிகை முழுவாக இருக்க வேண்டும்?"],
        ["Set the arithmetic sum with first term 1 and step 4 equal to 190. Factor the resulting quadratic, then apply the condition on the term count.",
          "முதல் உறுப்பு 1, பொது வித்தியாசம் 4 கொண்ட கூட்டுத் தொடரின் கூடுதலை 190-க்குச் சமப்படுத்துக. கிடைக்கும் இருபடிச் சமன்பாட்டைக் காரணிப்படுத்தி, உறுப்பு எண்ணிக்கைக்கான நிபந்தனையைப் பயன்படுத்துக."],
        ["The tenth term is 37. The mean of 1 and 37 is 19, so the first ten terms sum to 190. All terms are positive, so the sum grows strictly with the term count.",
          "பத்தாம் உறுப்பு 37. 1, 37 ஆகியவற்றின் சராசரி 19 என்பதால் முதல் பத்து உறுப்புகளின் கூடுதல் 190. எல்லா உறுப்புகளும் மிகை என்பதால், உறுப்புகளின் எண்ணிக்கை அதிகரிக்கக் கூடுதலும் அதிகரிக்கிறது."],
        [stage([0,1], 1, "Set up the quadratic equation", "இருபடிச் சமன்பாட்டை அமைத்தல்"),
          stage([2,3], 1, "Factor and select a valid term count", "காரணிப்படுத்திப் பொருந்தும் உறுப்பு எண்ணிக்கையைக் காணுதல்")],
        {
          2: {mathTa: display(String.raw`\begin{aligned}2n^2-20n+19n-190&=0\\(n-10)(2n+19)&=0\\n=10&\quad\text{அல்லது}\quad n=-\frac{19}{2}\end{aligned}`, "n = 10 அல்லது n = −19/2.")},
          3: {mathTa: display(String.raw`n\in\mathbb N\implies n=10`, "உறுப்புகளின் எண்ணிக்கை ஒரு மிகை முழு என்பதால் n = 10.")}
        }
      ),
    'c10-2-example-2-34': progression(
        ["Which two equations connect the first term and common difference to the two given facts?",
          "கொடுக்கப்பட்ட இரு தகவல்களையும் முதல் உறுப்பு, பொது வித்தியாசம் ஆகியவற்றுடன் இணைக்கும் சமன்பாடுகள் எவை?"],
        ["Use t₁₃ = a + 12d and the sum formula for S₁₃. Eliminate 12d to find a, recover d, and then compute S₂₁.",
          "t₁₃ = a + 12d மற்றும் S₁₃-க்கான கூடுதல் சூத்திரத்தைப் பயன்படுத்துக. 12d-ஐ நீக்கி a-ஐக் காண்க. பின்னர் d-ஐக் கண்டு S₂₁-ஐக் கணக்கிடுக."],
        ["The first term 33 and step −5/2 give t₁₃ = 3 and S₁₃ = 13(33 + 3)/2 = 234. They give t₂₁ = −17, so S₂₁ = 21(33 − 17)/2 = 168.",
          "முதல் உறுப்பு 33, பொது வித்தியாசம் −5/2 எனில் t₁₃ = 3, S₁₃ = 13(33 + 3)/2 = 234 கிடைக்கின்றன. மேலும் t₂₁ = −17 என்பதால் S₂₁ = 21(33 − 17)/2 = 168."],
        [stage([0,1], 1, "Form and simplify the two equations", "இரு சமன்பாடுகளை அமைத்துச் சுருக்குதல்"),
          stage([2,3], 1, "Find the difference and new sum", "பொது வித்தியாசத்தையும் புதிய கூடுதலையும் காணுதல்")],
        {
          2: {mathTa: display(String.raw`\begin{aligned}(2)-(1):\quad a&=36-3=33\\33+12d&=3\implies d=-\frac52\end{aligned}`, "(2) − (1) தருவது a = 33. (1)-இல் பிரதியிட d = −5/2.")}
        }
      ),
    'c10-2-example-2-35': progression(
        ["What remains when you subtract the first sixteen terms from the first seventeen?",
          "முதல் பதினேழு உறுப்புகளின் கூடுதலிலிருந்து முதல் பதினாறு உறுப்புகளின் கூடுதலைக் கழித்தால் எது எஞ்சும்?"],
        ["Evaluate the given sum at n = 17 and n = 16. Subtract the two partial sums in that order to isolate the final term.",
          "கொடுக்கப்பட்ட கூடுதல் சூத்திரத்தில் n = 17, n = 16 எனப் பிரதியிடுக. அந்த வரிசையில் முதல் கூடுதலிலிருந்து இரண்டாம் கூடுதலைக் கழித்துக் கடைசி உறுப்பைக் காண்க."],
        ["Subtracting the formulas for Sₙ and Sₙ₋₁ gives the general term 5n − 1, which evaluates to 84 at n = 17.",
          "Sₙ, Sₙ₋₁ ஆகியவற்றின் சூத்திரங்களைக் கழிக்க 5n − 1 என்ற பொது உறுப்பு கிடைக்கிறது. n = 17 எனில் அதன் மதிப்பு 84."],
        [stage([0,1,2], 1, "Evaluate both partial sums", "இரு பகுதிக் கூடுதல்களையும் கணக்கிடுதல்"),
          stage([3], 1, "Subtract to find the seventeenth term", "கழித்துப் பதினேழாம் உறுப்பைக் காணுதல்")]
      ),
    'c10-2-example-2-37': {
      ...progression(
        ["After converting the units, how many tile edges fit along each side of the mosaic?",
          "அலகுகளை மாற்றிய பின், தளஅலங்காரத்தின் ஒவ்வொரு பக்கத்திலும் எத்தனை ஓடுகளின் பக்கங்கள் அமையும்?"],
        ["Convert 12 inches to one foot. Count upright and inverted tiles in each row separately, then sum the two arithmetic progressions.",
          "12 அங்குலங்களை ஓர் அடியாக மாற்றுக. ஒவ்வொரு வரிசையிலும் நிமிர்ந்த மற்றும் தலைகீழான ஓடுகளைத் தனித்தனியே எண்ணி, கிடைக்கும் இரு கூட்டுத் தொடர்களையும் கூட்டுக."],
        ["The large equilateral triangle has side length 12 times one tile’s side, so the area ratio is 12² = 144. This agrees with the sum 78 + 66.",
          "பெரிய சமபக்க முக்கோணத்தின் பக்கம் ஓட்டின் பக்கத்தைப் போல் 12 மடங்கு. எனவே பரப்பளவுகளின் விகிதம் 12² = 144. இது 78 + 66 என்ற கூடுதலுடன் பொருந்துகிறது."],
        [stage([0], 1, "Find the number of rows and both patterns", "வரிசைகளின் எண்ணிக்கையையும் இரு அமைப்புகளையும் காணுதல்"),
          stage([1,2], 1, "Sum the two colours separately", "இரு வண்ண ஓடுகளையும் தனித்தனியே கூட்டுதல்"),
          stage([3], 1, "Add both tile counts", "இரு ஓடு எண்ணிக்கைகளையும் கூட்டுதல்")],
        {
          0: {mathTa: display(String.raw`\begin{aligned}\text{வரிசைகள்}&=\frac{12\text{ அடி}}{1\text{ அடி}}=12\\\text{வெள்ளை}&:\ 1,2,\ldots,12\\\text{நீலம்}&:\ 0,1,\ldots,11\end{aligned}`, "வரிசைகள் = 12 அடி ÷ 1 அடி = 12. வெள்ளை 1, 2, …, 12, நீலம் 0, 1, …, 11.")},
          1: {mathTa: display(String.raw`\text{வெள்ளை ஓடுகள்}=1+2+\cdots+12=\frac{12}{2}(1+12)=78`, "வெள்ளை ஓடுகள் = 1 + 2 + ⋯ + 12 = 78.")},
          2: {mathTa: display(String.raw`\text{நீல ஓடுகள்}=0+1+\cdots+11=\frac{12}{2}(0+11)=66`, "நீல ஓடுகள் = 0 + 1 + ⋯ + 11 = 66.")},
          3: {mathTa: display(String.raw`\text{மொத்த ஓடுகள்}=78+66=144`, "மொத்த ஓடுகள் = 78 + 66 = 144.")}
        }
      ),
      answerMath: {
        en: display(String.raw`\begin{aligned}\text{White}&=78\\\text{Blue}&=66\\\text{Total}&=144\end{aligned}`, "White tiles = 78, blue tiles = 66, total tiles = 144."),
        ta: display(String.raw`\begin{aligned}\text{வெள்ளை ஓடுகள்}&=78\\\text{நீல ஓடுகள்}&=66\\\text{மொத்தம்}&=144\end{aligned}`, "வெள்ளை ஓடுகள் = 78, நீல ஓடுகள் = 66, மொத்தம் = 144.")
      }
    },
    'c10-2-example-2-39': {
      ...progression(
        ["What does S₂ − S₁ represent among the first 3n terms?",
          "முதல் 3n உறுப்புகளில் S₂ − S₁ எதைக் குறிக்கிறது?"],
        ["Use the arithmetic sum formula for prefixes of n, 2n and 3n terms. Simplify the difference of the first two prefix sums and compare three times that result with the third.",
          "முதல் n, 2n, 3n உறுப்புகளுக்குக் கூட்டுத் தொடர் கூடுதல் சூத்திரத்தைப் பயன்படுத்துக. முதல் இரு கூடுதல்களின் வித்தியாசத்தைச் சுருக்கி, அதன் மூன்று மடங்கை மூன்றாவது கூடுதலுடன் ஒப்பிடுக."],
        ["The first 3n terms divide into three blocks of n. Each successive block sum increases by n²d, so the total equals three times the middle block sum S₂ − S₁.",
          "முதல் 3n உறுப்புகளை n உறுப்புகள் கொண்ட மூன்று தொகுதிகளாகப் பிரிக்கலாம். தொடர்ச்சியான தொகுதிக் கூடுதல்கள் n²d அளவு அதிகரிப்பதால், மொத்தம் நடுத்தொகுதியின் கூடுதலான S₂ − S₁-இன் மூன்று மடங்காகும்."],
        [stage([0,1], 1, "Write and subtract the partial sums", "பகுதிக் கூடுதல்களை எழுதியும் கழித்தும் காணுதல்"),
          stage([2,3], 1, "Match the third sum", "மூன்றாவது கூடுதலுடன் பொருத்துதல்")]
      ),
      answerMath: {
        en: display(String.raw`S_3=3(S_2-S_1)`, "Proved: S₃ = 3(S₂ − S₁)."),
        ta: display(String.raw`S_3=3(S_2-S_1)`, "S₃ = 3(S₂ − S₁) என நிறுவப்பட்டது.")
      }
    },
    'c10-2-example-2-40': {
      ...progression(
        ["When consecutive terms are all nonzero, what must remain constant in a geometric progression?",
          "அடுத்தடுத்த உறுப்புகள் பூச்சியமற்றவையாக இருக்கும்போது, பெருக்குத் தொடர்வரிசையில் எது மாறாமல் இருக்க வேண்டும்?"],
        ["Divide each displayed term by its predecessor and compare the ratios. The same multiplier must give each step of the intended pattern.",
          "காட்டப்பட்ட ஒவ்வோர் உறுப்பையும் அதற்கு முந்தைய உறுப்பால் வகுத்து, விகிதங்களை ஒப்பிடுக. கொடுக்கப்பட்ட அமைப்பின் ஒவ்வொரு படிக்கும் ஒரே பெருக்கி அமைய வேண்டும்."],
        ["Parts (i) and (iii) each fail at the first two ratios. For (ii), the intended nth term 2ⁿ⁻² gives common ratio 2.",
          "(i), (iii) ஆகியவற்றில் முதல் இரு விகிதங்களே சமமற்றவை. (ii)-இல் கொடுக்கப்பட்ட அமைப்புக்கு 2ⁿ⁻² என்ற n-வது உறுப்பு பொது விகிதம் 2-ஐத் தருகிறது."],
        [stage([0,1], 1, "Compare the ratios in the first sequence", "முதல் தொடரின் விகிதங்களை ஒப்பிடுதல்"),
          stage([2,3], 1, "Classify the other two sequences", "மற்ற இரு தொடர்களை வகைப்படுத்துதல்")],
        {
          0: {mathTa: display(String.raw`\frac{t_2}{t_1}=\frac{t_3}{t_2}=\frac{t_4}{t_3}=r`, "தொடர்ச்சியான உறுப்புகளின் விகிதம் மாறாமல் அமைய வேண்டும்.")},
          1: {mathTa: display(String.raw`\text{(i)}\quad\frac{14}{7}=2,\quad\frac{21}{14}=\frac32,\quad\frac{28}{21}=\frac43`, "(i) விகிதங்கள் 2, 3/2, 4/3 என மாறுகின்றன.")},
          2: {mathTa: display(String.raw`\text{(ii)}\quad\frac1{1/2}=2,\quad\frac21=2,\quad\frac42=2`, "(ii) பொது விகிதம் 2.")},
          3: {mathTa: display(String.raw`\text{(iii)}\quad\frac{25}{5}=5,\quad\frac{50}{25}=2,\quad\frac{75}{50}=\frac32`, "(iii) விகிதங்கள் 5, 2, 3/2 என மாறுகின்றன.")}
        }
      ),
      answerMath: {
        en: display(String.raw`\begin{aligned}\text{(i) Not a G.P.}\\\text{(ii) G.P. with }r=2\\\text{(iii) Not a G.P.}\end{aligned}`, "Only (ii) is a G.P., with r = 2."),
        ta: display(String.raw`\begin{aligned}\text{(i) பெருக்குத் தொடர்வரிசை அல்ல}\\\text{(ii) பெருக்குத் தொடர்வரிசை, }r=2\\\text{(iii) பெருக்குத் தொடர்வரிசை அல்ல}\end{aligned}`, "(ii) மட்டுமே பெருக்குத் தொடர்வரிசை, பொது விகிதம் r = 2.")
      }
    },
    'c10-2-example-2-41': progression(
        ["How does each given ratio determine the term after the first one?",
          "கொடுக்கப்பட்ட ஒவ்வொரு பொது விகிதமும் முதல் உறுப்புக்கு அடுத்த உறுப்பை எவ்வாறு தீர்மானிக்கிறது?"],
        ["Start at the given a and multiply by r twice to obtain the next two terms for each progression.",
          "கொடுக்கப்பட்ட a-இல் தொடங்கி, ஒவ்வொரு தொடருக்கும் அடுத்த இரு உறுப்புகளைப் பெற r-ஆல் இரண்டு முறை பெருக்குக."],
        ["For (i), −42/−7 and −252/−42 both equal 6. For (ii), 128/256 and 64/128 both equal one half.",
          "(i)-இல் −42/−7, −252/−42 இரண்டும் 6. (ii)-இல் 128/256, 64/128 இரண்டும் அரை."],
        [stage([0,1], 1, "Use the first common ratio", "முதல் பொது விகிதத்தைப் பயன்படுத்துதல்"),
          stage([2], 1, "Use the second common ratio", "இரண்டாம் பொது விகிதத்தைப் பயன்படுத்துதல்")]
      ),
    'c10-2-example-2-43': progression(
        ["How many multiplications by the common ratio take the fourth term to the seventh?",
          "நான்காம் உறுப்பிலிருந்து ஏழாம் உறுப்பை அடைய பொது விகிதத்தால் எத்தனை முறை பெருக்க வேண்டும்?"],
        ["Write the two terms as ar³ and ar⁶. Divide the latter by the former to isolate r³, then use the fourth term to recover a.",
          "இரு உறுப்புகளை ar³, ar⁶ என எழுதுக. r³-ஐத் தனிமைப்படுத்த இரண்டாவதை முதலாவதால் வகுக்கவும். பின்னர் நான்காம் உறுப்பைக் கொண்டு a-ஐக் காண்க."],
        ["Multiplying 3 by (2/3)³ and (2/3)⁶ gives the required 8/9 and 64/243. The cube equation for r has exactly one real root.",
          "3-ஐ (2/3)³, (2/3)⁶ ஆகியவற்றால் பெருக்க முறையே 8/9, 64/243 கிடைக்கின்றன. r-க்கான கனச் சமன்பாட்டுக்கு ஒரே ஒரு மெய்யெண் மூலம் உள்ளது."],
        [stage([0,1], 1, "Find the ratio from the given terms", "கொடுக்கப்பட்ட உறுப்புகளிலிருந்து பொது விகிதத்தைக் காணுதல்"),
          stage([2,3], 1, "Find the first term and write the progression", "முதல் உறுப்பைக் கண்டு தொடரை எழுதுதல்")]
      ),
    'c10-2-example-2-44': {
      ...progression(
        ["What happens to the common ratio when you multiply three terms centred at a?",
          "a-ஐ நடு உறுப்பாகக் கொண்ட மூன்று உறுப்புகளைப் பெருக்கும்போது பொது விகிதத்துக்கு என்ன ஆகும்?"],
        ["Write the terms as a/r, a and ar. Use their product to determine a, then their sum to form and solve a quadratic in r.",
          "மூன்று உறுப்புகளை a/r, a, ar என எழுதுக. அவற்றின் பெருக்கற்பலனைக் கொண்டு a-ஐக் காண்க. பிறகு அவற்றின் கூடுதலைக் கொண்டு r-இல் இருபடிச் சமன்பாடு அமைத்துத் தீர்க்கவும்."],
        ["The product of 7/3, 7 and 21 is 343 and the sum is 91/3. Reversing those terms changes the ratio from 3 to 1/3 and preserves both totals.",
          "7/3, 7, 21 ஆகியவற்றின் பெருக்கற்பலன் 343, கூடுதல் 91/3. வரிசையை மாற்றும்போது விகிதம் 3-லிருந்து 1/3 ஆக மாறுகிறது; கூடுதலும் பெருக்கற்பலனும் மாறாது."],
        [stage([0,1], 1, "Use the product and sum conditions", "பெருக்கற்பலன், கூடுதல் நிபந்தனைகளைப் பயன்படுத்துதல்"),
          stage([2,3], 1, "Find both ratios and write both orders", "இரு விகிதங்களையும் கண்டு இரு வரிசைகளையும் எழுதுதல்")],
        {
          2: {mathTa: display(String.raw`\begin{aligned}3r^2-10r+3&=0\\(3r-1)(r-3)&=0\\r=3&\quad\text{அல்லது}\quad r=\frac13\end{aligned}`, "r = 3 அல்லது r = 1/3.")}
        }
      ),
      answerMath: {
        en: display(String.raw`\frac73,\,7,\,21\quad\text{or}\quad21,\,7,\,\frac73`, "7/3, 7, 21 or 21, 7, 7/3."),
        ta: display(String.raw`\frac73,\,7,\,21\quad\text{அல்லது}\quad21,\,7,\,\frac73`, "7/3, 7, 21 அல்லது 21, 7, 7/3.")
      }
    },
    'c10-2-example-2-46': progression(
        ["What sign does the eighth power of −3 have, and what sign does r − 1 have?",
          "−3-இன் எட்டாம் அடுக்கின் குறி என்ன? r − 1-இன் குறி என்ன?"],
        ["Use the finite geometric sum formula with a = 1, r = −3 and n = 8. Keep parentheses around the negative base when raising it to a power.",
          "a = 1, r = −3, n = 8 ஆகியவற்றுடன் முடிவுறு பெருக்குத் தொடரின் கூடுதல் சூத்திரத்தைப் பயன்படுத்துக. குறை அடிமானத்தை அடுக்கிடும்போது அடைப்புக்குறிக்குள் எழுதுக."],
        ["Pair the terms in order. Their sums are −2, −18, −162 and −1458, giving −1640 in total.",
          "உறுப்புகளை வரிசைப்படிச் சோடிகளாகக் கூட்டுக. அவற்றின் கூடுதல்கள் −2, −18, −162, −1458. மொத்தம் −1640."],
        [stage([0], 1, "Identify the finite sum inputs", "முடிவுறு கூடுதலுக்கான மதிப்புகளைக் காணுதல்"),
          stage([1], 1, "Evaluate the sum with the correct sign", "சரியான குறியுடன் கூடுதலைக் கணக்கிடுதல்")]
      ),
    'c10-2-example-2-47': progression(
        ["What fixed multiplier links the first term to the sum of six terms when r = 4?",
          "r = 4 எனில் முதல் உறுப்பையும் ஆறு உறுப்புகளின் கூடுதலையும் இணைக்கும் மாறாப் பெருக்கி எது?"],
        ["Substitute r = 4 and n = 6 into the finite sum formula. Divide the given sum by the resulting multiplier of a.",
          "முடிவுறு கூடுதல் சூத்திரத்தில் r = 4, n = 6 எனப் பிரதியிடுக. கொடுக்கப்பட்ட கூடுதலை a-க்குக் கிடைக்கும் பெருக்கியால் வகுக்கவும்."],
        ["The six powers of 4 from 4⁰ through 4⁵ sum to 1365. Multiplying by the first term 3 gives the required 4095.",
          "4⁰ முதல் 4⁵ வரையுள்ள ஆறு அடுக்குகளின் கூடுதல் 1365. முதல் உறுப்பு 3-ஆல் பெருக்க, கொடுக்கப்பட்ட 4095 கிடைக்கிறது."],
        [stage([0], 1, "Write the equation for the six-term sum", "ஆறு உறுப்புகளின் கூடுதல் சமன்பாட்டை எழுதுதல்"),
          stage([1], 1, "Find the first term", "முதல் உறுப்பைக் காணுதல்")]
      ),
    'c10-2-example-2-48': progression(
        ["What power of 4 can you isolate from the equation for the sum?",
          "கூடுதலுக்கான சமன்பாட்டிலிருந்து 4-இன் எந்த அடுக்கைத் தனிமைப்படுத்தலாம்?"],
        ["Insert first term 1 and ratio 4 into the finite geometric sum formula. Isolate 4ⁿ and rewrite its value as a power of 4.",
          "முதல் உறுப்பு 1, பொது விகிதம் 4 ஆகியவற்றை முடிவுறு பெருக்குத் தொடரின் கூடுதல் சூத்திரத்தில் பிரதியிடுக. 4ⁿ-ஐத் தனிமைப்படுத்தி, கிடைக்கும் எண்ணை 4-இன் அடுக்காக எழுதுக."],
        ["The first six terms sum to 1 + 4 + 16 + 64 + 256 + 1024 = 1365. Every term is positive, so no other prefix has the same sum.",
          "முதல் ஆறு உறுப்புகளின் கூடுதல் 1 + 4 + 16 + 64 + 256 + 1024 = 1365. எல்லா உறுப்புகளும் மிகை என்பதால், வேறு எந்தத் தொடக்கத் தொகுதியும் இதே கூடுதலைத் தராது."],
        [stage([0,1], 1, "Set up the sum and isolate the power", "கூடுதல் சமன்பாட்டை அமைத்து அடுக்கைத் தனிமைப்படுத்துதல்"),
          stage([2], 1, "Identify the number of terms", "உறுப்புகளின் எண்ணிக்கையைக் காணுதல்")]
      ),
    'c10-2-example-2-49': progression(
        ["What is the common ratio, and does its magnitude allow an infinite sum?",
          "பொது விகிதம் என்ன? அதன் தனி மதிப்பு முடிவிலாக் கூடுதல் கிடைக்க அனுமதிக்கிறதா?"],
        ["Find the common ratio from the first two terms. After checking |r| < 1, divide the first term by 1 − r.",
          "முதல் இரு உறுப்புகளிலிருந்து பொது விகிதத்தைக் காண்க. |r| < 1 என்பதைச் சரிபார்த்த பின் முதல் உறுப்பை 1 − r-ஆல் வகுக்கவும்."],
        ["Multiplying the full sum by 1/3 shifts its terms by one position. Their difference leaves only 3, so the sum satisfies S − S/3 = 3 and equals 9/2.",
          "முழுக் கூடுதலை 1/3-ஆல் பெருக்கும்போது உறுப்புகள் ஓர் இடம் நகர்கின்றன. இரு கூடுதல்களின் வித்தியாசத்தில் 3 மட்டும் எஞ்சுகிறது. எனவே S − S/3 = 3, கூடுதல் 9/2."],
        [stage([0], 1, "Find the ratio and check convergence", "பொது விகிதத்தைக் கண்டு முடிவிலாக் கூடுதலின் நிபந்தனையைச் சரிபார்த்தல்"),
          stage([1], 1, "Calculate the infinite sum", "முடிவிலாக் கூடுதலைக் கணக்கிடுதல்")]
      ),
    'c10-2-example-2-50': progression(
        ["What does the repeated digit 6 contribute at each successive decimal place?",
          "மீண்டும் வரும் 6 என்ற இலக்கம் அடுத்தடுத்த தசம இடங்களில் எந்த மதிப்பைச் சேர்க்கிறது?"],
        ["Expand the number by place value. The first part is 0.6, and each later part is one tenth of the previous one. Sum the resulting infinite progression.",
          "இடமதிப்பின்படி எண்ணை விரிவாக்குக. முதல் உறுப்பு 0.6; அதற்குப் பிந்தைய ஒவ்வோர் உறுப்பும் முந்தைய உறுப்பில் பத்தில் ஒரு பங்கு. கிடைக்கும் முடிவிலாப் பெருக்குத் தொடரைக் கூட்டுக."],
        ["If x = 0.666…, then 10x = 6.666…. Subtracting gives 9x = 6, confirming x = 2/3.",
          "x = 0.666… எனில் 10x = 6.666…. கழிக்க 9x = 6 கிடைக்கிறது. எனவே x = 2/3."],
        [stage([0,1], 1, "Expand the decimal and find the common ratio", "தசம எண்ணை விரிவாக்கிப் பொது விகிதத்தைக் காணுதல்"),
          stage([2], 1, "Express the total as a reduced fraction", "கூடுதலைச் சுருங்கிய பின்னமாக எழுதுதல்")]
      ),
    'c10-2-example-2-54': progression(
        ["Which initial block of natural numbers must be removed so that the second sum starts at 16?",
          "இரண்டாவது கூடுதல் 16-இல் தொடங்க, இயல் எண்களின் எந்தத் தொடக்கத் தொகுதியை நீக்க வேண்டும்?"],
        ["Use n(n + 1)/2 for the sum to 50. For the second part, subtract the sum to 15 from the sum to 75.",
          "50 வரையிலான கூடுதலுக்கு n(n + 1)/2-ஐப் பயன்படுத்துக. இரண்டாம் பகுதிக்கு 75 வரையிலான கூடுதலிலிருந்து 15 வரையிலான கூடுதலைக் கழிக்கவும்."],
        ["For (i), 25 endpoint pairs each total 51. For (ii), the 60 terms form 30 endpoint pairs each totalling 91. These give 1275 and 2730.",
          "(i)-இல் எதிர் எல்லைகளிலிருந்து இணைத்த 25 சோடிகள் ஒவ்வொன்றின் கூடுதல் 51. (ii)-இல் 60 உறுப்புகளை 30 சோடிகளாக இணைக்க, ஒவ்வொன்றின் கூடுதல் 91. எனவே 1275, 2730 கிடைக்கின்றன."],
        [stage([0,1], 1, "Sum the first 50 natural numbers", "முதல் 50 இயல் எண்களைக் கூட்டுதல்"),
          stage([2], 1, "Subtract the prefix ending at 15", "15 வரை உள்ள தொடக்கக் கூடுதலைக் கழித்தல்")]
      ),
    'c10-2-example-2-55': progression(
        ["Where is the number of terms given, and where must it be found from the last term?",
          "உறுப்புகளின் எண்ணிக்கை எப்பகுதியில் தரப்பட்டுள்ளது? எப்பகுதியில் கடைசி உறுப்பிலிருந்து அதைக் காண வேண்டும்?"],
        ["Use n² for the first n odd numbers and n(n + 1) for the first n even numbers. Recover each missing count from its last term.",
          "முதல் n ஒற்றை எண்களுக்கு n²-ஐயும் முதல் n இரட்டை எண்களுக்கு n(n + 1)-ஐயும் பயன்படுத்துக. எண்ணிக்கை தரப்படாதபோது கடைசி உறுப்பிலிருந்து அதைக் காண்க."],
        ["Each of the first 40 even numbers exceeds its corresponding odd number by 1, so their sums differ by 40. For (iii), the 28 odd terms average (1 + 55)/2 = 28, giving 784.",
          "முதல் 40 இரட்டை எண்களில் ஒவ்வொன்றும் அதற்குரிய ஒற்றை எண்ணை விட 1 அதிகம். எனவே அவற்றின் கூடுதல்கள் 40 அளவு வேறுபடும். (iii)-இல் 28 ஒற்றை உறுப்புகளின் சராசரி (1 + 55)/2 = 28 என்பதால் கூடுதல் 784."],
        [stage([0,1], 1, "Sum the first 40 odd numbers", "முதல் 40 ஒற்றை எண்களைக் கூட்டுதல்"),
          stage([2], 1, "Sum the even numbers through 80", "80 வரையிலான இரட்டை எண்களைக் கூட்டுதல்"),
          stage([3], 1, "Count and sum the odd numbers through 55", "55 வரையிலான ஒற்றை எண்களை எண்ணிக் கூட்டுதல்")],
        {
          1: {mathTa: display(String.raw`\sum_{k=1}^{40}(2k-1)=40^2=1600`, "முதல் 40 ஒற்றை எண்களின் கூடுதல் 40² = 1600.")}
        }
      ),
    'c10-2-example-2-56': progression(
        ["Which part already starts at 1², which part has a common squared factor, and which part requires removing a prefix?",
          "எப்பகுதி 1²-இல் தொடங்குகிறது? எப்பகுதியில் பொதுவான வர்க்கக் காரணி உள்ளது? எப்பகுதியில் தொடக்கக் கூடுதலைக் கழிக்க வேண்டும்?"],
        ["Use the square-sum formula directly for (i). Take out 25 from (ii), and in (iii) subtract the square sum through 14 from that through 28.",
          "(i)-இல் வர்க்கங்களின் கூடுதல் சூத்திரத்தை நேரடியாகப் பயன்படுத்துக. (ii)-இல் 25-ஐப் பொதுக்காரணியாக எடுக்கவும். (iii)-இல் 28 வரையிலான வர்க்கக் கூடுதலிலிருந்து 14 வரையிலானதைக் கழிக்கவும்."],
        ["In (ii), 105 = 5 × 21 and (5k)² = 25k², so the total is 25 × 3311. In (iii), subtracting through 14 preserves the first requested contribution 15².",
          "(ii)-இல் 105 = 5 × 21, (5k)² = 25k² என்பதால் கூடுதல் 25 × 3311. (iii)-இல் 14 வரை கழிப்பதால் கேட்கப்பட்ட முதல் வர்க்கமான 15² எஞ்சுகிறது."],
        [stage([0,1], 1, "Evaluate the square sum through 19", "19 வரையிலான வர்க்கக் கூடுதலைக் காணுதல்"),
          stage([2], 1, "Factor out the common square", "பொது வர்க்கக் காரணியை எடுத்தல்"),
          stage([3], 1, "Subtract the excluded squares", "தேவையற்ற தொடக்க வர்க்கங்களைக் கழித்தல்")]
      ),
    'c10-2-example-2-6': {
      historicalMarks: 5,
      working: {
        0: {
          mathTa: display(
            String.raw`\gcd(396,504,636)=\gcd\bigl(\gcd(396,504),636\bigr)`,
            'மீ.பொ.வ.(396, 504, 636) = மீ.பொ.வ.(மீ.பொ.வ.(396, 504), 636)'
          )
        },
        1: {
          mathTa: display(
            String.raw`\begin{aligned}504&=396\times 1+108\\396&=108\times 3+72\\108&=72\times 1+36\\72&=36\times 2+0\\\gcd(396,504)&=36\end{aligned}`,
            '504 = 396 × 1 + 108. 396 = 108 × 3 + 72. 108 = 72 × 1 + 36. 72 = 36 × 2. மீ.பொ.வ.(396, 504) = 36.'
          )
        },
        2: {
          mathTa: display(
            String.raw`\begin{aligned}636&=36\times 17+24\\36&=24\times 1+12\\24&=12\times 2+0\\\gcd(636,36)&=12\end{aligned}`,
            '636 = 36 × 17 + 24. 36 = 24 × 1 + 12. 24 = 12 × 2. மீ.பொ.வ.(636, 36) = 12.'
          )
        }
      },
      answerMath: {
        en: display(String.raw`\gcd(396,504,636)=12`, '12'),
        ta: display(String.raw`\gcd(396,504,636)=12`, '12')
      },
      understand: bilingual(
        'We need the largest positive divisor shared by 396, 504 and 636. Dividing the first two numbers is only part of the calculation because 636 must also be divisible.',
        '396, 504, 636 ஆகிய மூன்றையும் மீதியின்றி வகுக்கும் மிகப்பெரிய மிகை வகுத்தியைக் காண வேண்டும். முதல் இரு எண்களுக்கு மட்டும் கணக்கிட்டால் போதாது. கிடைக்கும் வகுத்தி 636-ஐயும் மீதியின்றி வகுக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Every common divisor of 396 and 504 divides their HCF. Therefore we can replace the first two numbers by their HCF without changing the common divisors of the entire group. Run the division algorithm again with 636.',
        '396, 504 ஆகியவற்றின் ஒவ்வொரு பொது வகுத்தியும் அவற்றின் மீப்பெரு பொது வகுத்தியை வகுக்கும். எனவே முதல் இரு எண்களுக்குப் பதிலாக அவற்றின் மீப்பெரு பொது வகுத்தியை எடுத்தாலும் மூன்று எண்களின் பொது வகுத்திகள் மாறாது. 636-ஐக் கொண்டு வகுத்தல் வழிமுறையை மீண்டும் பயன்படுத்துக.'
      ),
      verify: bilingual(
        'Divide all three original numbers by 12. The quotients 33 and 42 share a factor of 3, but 53 is not divisible by 3. The three quotients have no common factor greater than 1, so 12 is maximal.',
        'மூன்று அசல் எண்களையும் 12 ஆல் வகுக்கவும். முதல் இரு ஈவுகளான 33, 42 ஆகியவற்றின் பொது வகுத்தி 3. ஆனால் 53 ஆனது 3 ஆல் வகுபடாது. மூன்று ஈவுகளுக்கும் 1-ஐ விடப் பெரிய பொது வகுத்தி இல்லை. ஆகவே 12-தான் மிகப்பெரிய பொது வகுத்தி.'
      ),
      stages: [
        stage([0], 1, 'Reduce the problem to two divisions', 'கணக்கை இரு மீ.பொ.வ. கணக்குகளாகப் பிரிக்கவும்'),
        stage([1], 2, 'Find the HCF of 396 and 504', '396, 504-இன் மீ.பொ.வ. காண்க'),
        stage([2], 2, 'Find the HCF of 636 and 36', '636, 36-இன் மீ.பொ.வ. காண்க')
      ]
    }
  };
})();
