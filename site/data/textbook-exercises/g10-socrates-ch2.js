/* Grade 10 SOCRATES · Numbers and Sequences. Canonical TeX and answers come from the textbook records. */
(() => {
  'use strict';

  const bilingual = (en, ta) => ({en, ta});
  const stage = (indexes, marks, en, ta) => ({indexes, marks, title: bilingual(en, ta)});
  const display = (latex, fallback) => ({latex, fallback, display: true});
  const parity = display(String.raw`n = 2k \quad\text{அல்லது}\quad n = 2k + 1`, 'n = 2k அல்லது n = 2k + 1');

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
