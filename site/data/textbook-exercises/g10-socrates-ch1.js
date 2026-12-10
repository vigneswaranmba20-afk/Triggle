/* Grade 10 SOCRATES · Relations and Functions
 * Source locations and independent checks are recorded in ch1-review.md.
 */
(() => {
  'use strict';

  const bilingual = (en, ta) => ({ en, ta });
  const formula = (latex, fallback) => ({ latex, fallback, display: true });
  const stage = (indexes, marks = 1) => ({ indexes, marks });

  function mcq(understand, plan, verify, historicalMarks, ...steps) {
    const working = steps.map(([latex, fallback]) => {
      const math = formula(latex, fallback);
      return { math, mathTa: math };
    });
    return {
      understand, plan, verify, working,
      stages: [stage(steps.map((_, index) => index))],
      ...(historicalMarks ? { historicalMarks } : {})
    };
  }

  window.TriggleG10SocratesChapter1 = {
    'c10-1-ex1-1-q1-i': {
      understand: bilingual(
        'A has three elements and B has two. The order in an ordered pair matters. For example, (2, 1) and (1, 2) have different first coordinates.',
        'A-இல் மூன்று உறுப்புகளும் B-இல் இரண்டு உறுப்புகளும் உள்ளன. வரிசைச் சோடியில் உறுப்புகளின் இடம் முக்கியம். எடுத்துக்காட்டாக, (2, 1), (1, 2) ஆகியவற்றின் முதல் ஆயத்தொலைகள் வேறுபடுகின்றன.'
      ),
      plan: bilingual(
        'Keep one first coordinate fixed while cycling through all possible second coordinates. Change which set fills each position for the three products. When both positions come from A, pairs such as (2, 2) are included.',
        'முதல் ஆயத்தொலையை நிலையாக வைத்துக்கொண்டு, சாத்தியமான அனைத்து இரண்டாம் ஆயத்தொலைகளையும் எழுதுக. மூன்று பெருக்கல்களுக்கும் ஒவ்வோர் இடத்திற்கும் உரிய கணத்தைத் தேர்ந்தெடுக்கவும். இரு இடங்களும் A-இலிருந்து வரும்போது (2, 2) போன்ற சோடிகளும் இடம்பெறும்.'
      ),
      verify: bilingual(
        'Count the pairs by first coordinate. There are three groups of two in A × B, three groups of three in A × A, and two groups of three in B × A. Reversing (2, −4) gives (−4, 2), as the two different products require.',
        'முதல் ஆயத்தொலையின் அடிப்படையில் சோடிகளை எண்ணுக. A × B-இல் இரண்டிரண்டு சோடிகளாக மூன்று குழுக்களும், A × A-இல் மும்மூன்று சோடிகளாக மூன்று குழுக்களும், B × A-இல் மும்மூன்று சோடிகளாக இரண்டு குழுக்களும் உள்ளன. (2, −4) என்ற சோடியைத் திருப்பினால் மற்ற பெருக்கலில் (−4, 2) கிடைக்கும்.'
      ),
      stages: [stage([0]), stage([1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q1-ii': {
      understand: bilingual(
        'The names A and B differ, but both name the same set of two elements. Equality here means that p and q belong to both sets.',
        'A, B என்னும் பெயர்கள் வேறுபட்டாலும், இரண்டும் ஒரே இரண்டு உறுப்புகளைக் கொண்ட கணத்தைக் குறிக்கின்றன. p, q ஆகிய இரண்டும் இரு கணங்களிலும் உள்ளதால் கணங்கள் சமம்.'
      ),
      plan: bilingual(
        'List the pairs starting with p, then the pairs starting with q. For all three products, the two available entries for either position are p and q.',
        'முதலில் p-இல் தொடங்கும் சோடிகளையும் பிறகு q-இல் தொடங்கும் சோடிகளையும் எழுதுக. மூன்று பெருக்கல்களிலும் இரு இடங்களுக்கும் p, q ஆகியவையே தேர்வுகள்.'
      ),
      verify: bilingual(
        'There are two choices in each coordinate, so there are four pairs. The reverse of (p, q) is (q, p), and both appear in all three products.',
        'ஒவ்வோர் ஆயத்தொலைக்கும் இரண்டு தேர்வுகள் இருப்பதால் நான்கு சோடிகள் உள்ளன. (p, q)-இன் இடம் மாறிய சோடி (q, p). இரு சோடிகளும் மூன்று பெருக்கல்களிலும் உள்ளன.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q1-iii': {
      understand: bilingual(
        'A contains m and n. The empty-set symbol ∅ means that B contains no elements, so no coordinate can be chosen from B.',
        'A-இல் m, n உள்ளன. வெற்றுக் கணக் குறி ∅ என்பது B-இல் ஓர் உறுப்பும் இல்லை என்பதைக் குறிக்கிறது. எனவே B-இலிருந்து எந்த ஆயத்தொலையையும் தேர்ந்தெடுக்க முடியாது.'
      ),
      plan: bilingual(
        'Decide which set supplies each coordinate. Both products involving B are empty. For A × A, make the pairs beginning with m and then those beginning with n.',
        'ஒவ்வோர் ஆயத்தொலையும் எந்தக் கணத்திலிருந்து வர வேண்டும் எனப் பார்க்கவும். B இடம்பெறும் இரு பெருக்கல்களும் வெற்றுக் கணங்கள். A × A-க்கு m-இல் தொடங்கும் சோடிகளையும் பிறகு n-இல் தொடங்கும் சோடிகளையும் எழுதுக.'
      ),
      verify: bilingual(
        'With two choices from A and none from B, either order involving B gives zero pairs. A × A has four pairs, including the repeated-entry pairs (m, m) and (n, n).',
        'A-இலிருந்து இரண்டு தேர்வுகளும் B-இலிருந்து தேர்வு ஏதும் இல்லாததால், B இடம்பெறும் இரு வரிசைகளிலும் சோடிகள் இல்லை. A × A-இல் (m, m), (n, n) ஆகிய ஒரே உறுப்பு மீண்டும் வரும் சோடிகளையும் சேர்த்து நான்கு சோடிகள் உள்ளன.'
      ),
      stages: [stage([0, 1, 2, 3], 2)]
    },

    'c10-1-ex1-1-q2': {
      understand: bilingual(
        'A is given by listing its members. B is given by a rule: include each prime below 10. A prime has exactly two positive divisors, so 1 is excluded.',
        'A-இன் உறுப்புகள் பட்டியலிடப்பட்டுள்ளன. 10-ஐ விடச் சிறிய ஒவ்வொரு பகா எண்ணையும் கொண்டு B-ஐ அமைக்க வேண்டும். பகா எண்ணுக்கு இரண்டு நேர்ம வகுத்திகள் இருப்பதால் 1 சேராது.'
      ),
      plan: bilingual(
        'Find the allowed primes before forming pairs. In A × B the prime is the second coordinate. Reverse each ordered pair to obtain B × A.',
        'சோடிகளை அமைக்கும் முன் கொடுக்கப்பட்ட வரம்பிலுள்ள பகா எண்களைக் காண்க. A × B-இல் பகா எண் இரண்டாம் ஆயத்தொலை. ஒவ்வொரு சோடியின் ஆயத்தொலைகளையும் இடம் மாற்றி B × A-ஐப் பெறுக.'
      ),
      verify: bilingual(
        'The eligible primes are 2, 3, 5 and 7. Each of the three members of A gives four pairs in A × B. Reversal is a one-to-one correspondence, so B × A contains the same 12 pairs in reversed coordinate order.',
        'வரம்பிற்குள் உள்ள பகா எண்கள் 2, 3, 5, 7. A-இன் மூன்று உறுப்புகளில் ஒவ்வொன்றும் A × B-இல் நான்கு சோடிகளைக் கொடுக்கும். ஆயத்தொலைகளை இடம் மாற்றுவது ஒன்றுக்கொன்றான இணைப்பு என்பதால் B × A-இலும் இடம் மாறிய அதே 12 சோடிகள் உள்ளன.'
      ),
      stages: [stage([0]), stage([1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q3': {
      understand: bilingual(
        'The product is written B × A, so each first coordinate tells us about B and each second coordinate tells us about A. Repeated coordinates are written just once in a set.',
        'பெருக்கல் B × A என உள்ளது. எனவே ஒவ்வொரு முதல் ஆயத்தொலையும் B-இலிருந்தும் ஒவ்வொரு இரண்டாம் ஆயத்தொலையும் A-இலிருந்தும் வருகிறது. மீண்டும் வரும் மதிப்புகளைக் கணத்தில் ஒருமுறை மட்டும் எழுத வேண்டும்.'
      ),
      plan: bilingual(
        'Read the first entries down the list to reconstruct B. Read the second entries to reconstruct A. Multiply the recovered sets in the given order to test that no pair is missing.',
        'பட்டியலில் உள்ள முதல் ஆயத்தொலைகளைப் படித்து B-ஐ அமைக்கவும். இரண்டாம் ஆயத்தொலைகளைக் கொண்டு A-ஐ அமைக்கவும். சோடி ஏதும் விடுபடவில்லையா என அறியக் கிடைத்த கணங்களைக் கொடுத்துள்ள வரிசையில் பெருக்குக.'
      ),
      verify: bilingual(
        'Each of −2, 0 and 3 appears once with second coordinate 3 and once with second coordinate 4. These are all six combinations of the recovered sets.',
        '−2, 0, 3 ஆகிய ஒவ்வொன்றுடனும் இரண்டாம் ஆயத்தொலை 3 ஒரு முறையும் 4 ஒரு முறையும் வருகிறது. இவையே கிடைத்த கணங்களின் ஆறு சாத்தியமான சோடிகள்.'
      ),
      stages: [stage([0]), stage([1, 2, 3])],
      historicalMarks: 2,
      working: {
        0: { math: formula(String.raw`B=\{-2,0,3\}`, 'B = {−2, 0, 3}') },
        1: { math: formula(String.raw`A=\{3,4\}`, 'A = {3, 4}') }
      }
    },

    'c10-1-ex1-1-q4': {
      understand: bilingual(
        'A × A uses A in both positions. For a pair to appear in the intersection of B × B and C × C, the same ordered pair has to occur in both squares.',
        'A × A-இல் இரு இடங்களுக்கும் A பயன்படுகிறது. B × B, C × C ஆகியவற்றின் வெட்டில் ஒரு சோடி இருக்க வேண்டுமெனில், அதே வரிசைச் சோடி இரு பெருக்கல்களிலும் இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Find the shared elements of B and C. Both coordinates of any common pair must be shared elements, so these determine all the pairs on the right. Compare with the square of A.',
        'B, C ஆகியவற்றின் பொது உறுப்புகளைக் காண்க. பொதுவான சோடியின் இரு ஆயத்தொலைகளும் பொது உறுப்புகளாக இருக்க வேண்டும். ஆகவே அவற்றைக் கொண்டு வலப்பக்கச் சோடிகள் அனைத்தையும் காணலாம். பிறகு A × A உடன் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'Pairs containing 4 cannot occur in C × C, and pairs containing 7 cannot occur in B × B. In both products the only possible entries left are 5 and 6, giving exactly the four pairs of A × A.',
        '4 இடம்பெறும் சோடிகள் C × C-இலும் 7 இடம்பெறும் சோடிகள் B × B-இலும் வராது. எனவே இரு பெருக்கல்களுக்கும் பொதுவாக 5, 6 ஆகியவை மட்டுமே வர முடியும். அவற்றால் A × A-இன் நான்கு சோடிகளும் கிடைக்கின்றன.'
      ),
      stages: [stage([0]), stage([1, 2, 3], 2)]
    },

    'c10-1-ex1-1-q5': {
      understand: bilingual(
        'A and C both supply first coordinates. B and D both supply second coordinates. The two sides compare doing the intersection before or after forming the Cartesian products.',
        'A, C ஆகியவை முதல் ஆயத்தொலைகளைக் கொடுக்கின்றன. B, D ஆகியவை இரண்டாம் ஆயத்தொலைகளைக் கொடுக்கின்றன. பெருக்குவதற்கு முன்னும் பின்னும் வெட்டைக் காணும்போது கிடைக்கும் கணங்களை இரண்டு பக்கங்களும் ஒப்பிடுகின்றன.'
      ),
      plan: bilingual(
        'On the left, find the common entries for each coordinate and then pair them. On the right, a pair survives only if its first entry is in both A and C and its second entry is in both B and D.',
        'இடப்பக்கத்தில் ஒவ்வோர் ஆயத்தொலைக்கும் பொது உறுப்புகளைக் கண்ட பிறகு அவற்றைச் சோடியாக்குக. வலப்பக்கத்தில் முதல் உறுப்பு A, C இரண்டிலும், இரண்டாம் உறுப்பு B, D இரண்டிலும் உள்ள சோடிகள் மட்டுமே எஞ்சும்.'
      ),
      verify: bilingual(
        'The first coordinate must be 3. Its second coordinate can be 3 or 5. A pair such as (3, 2) appears in A × B but fails the test for C × D because 2 is absent from D.',
        'முதல் ஆயத்தொலை 3 ஆகவே இருக்க வேண்டும். இரண்டாம் ஆயத்தொலை 3 அல்லது 5 ஆகலாம். (3, 2) என்பது A × B-இல் இருந்தாலும், D-இல் 2 இல்லாததால் C × D-இல் இடம்பெறாது.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q6-i': {
      understand: bilingual(
        'W includes zero, so A contains 0 and 1. The union B ∪ C contains every element present in either of those sets, with their shared element 3 listed once.',
        'W-இல் பூச்சியமும் உண்டு. எனவே A-இல் 0, 1 உள்ளன. B ∪ C-இல் இரண்டில் ஏதேனும் ஒரு கணத்தில் இருக்கும் அனைத்து உறுப்புகளும் இடம்பெறும். பொதுவான உறுப்பு 3 ஒருமுறை மட்டுமே எழுதப்படும்.'
      ),
      plan: bilingual(
        'For the left side, form the union of B and C and use it for the second coordinate. On the right, keep the same first-coordinate set A, and combine the pairs from the two separate products.',
        'இடப்பக்கத்துக்கு B, C ஆகியவற்றின் ஒன்றிப்பைக் கண்டு இரண்டாம் ஆயத்தொலைக்கு அதைப் பயன்படுத்துக. வலப்பக்கத்தில் அதே A கணத்தை முதல் ஆயத்தொலைக்கு வைத்து, இரு தனிப் பெருக்கல்களில் கிடைக்கும் சோடிகளை ஒன்றிணைக்கவும்.'
      ),
      verify: bilingual(
        'The separate products have six and four pairs. They share precisely (0, 3) and (1, 3), so their union has eight pairs, the same as the left side. For each first coordinate the second coordinates are 2, 3, 4 and 5.',
        'தனிப் பெருக்கல்களில் முறையே ஆறு, நான்கு சோடிகள் உள்ளன. (0, 3), (1, 3) ஆகிய இரு சோடிகள் மட்டுமே பொதுவானவை. எனவே ஒன்றிப்பில் இடப்பக்கத்தைப் போல எட்டு சோடிகள் உள்ளன. ஒவ்வொரு முதல் ஆயத்தொலைக்கும் 2, 3, 4, 5 ஆகிய இரண்டாம் ஆயத்தொலைகள் உள்ளன.'
      ),
      stages: [stage([0]), stage([1], 2), stage([2, 3], 2)],
      historicalMarks: 5
    },

    'c10-1-ex1-1-q6-ii': {
      understand: bilingual(
        'The intersection B ∩ C keeps elements present in both B and C. For the right-hand intersection, the entire pair, including its first and second coordinates, must be common.',
        'B ∩ C என்ற வெட்டில் B, C இரண்டிலும் உள்ள உறுப்புகள் மட்டும் இடம்பெறும். வலப்பக்க வெட்டில் முதல், இரண்டாம் ஆயத்தொலைகள் உட்பட முழுச் சோடியும் பொதுவாக இருக்க வேண்டும்.'
      ),
      plan: bilingual(
        'Find the shared second coordinate first and pair it with both members of A. Then identify the pairs that can appear in each of A × B and A × C.',
        'முதலில் பொதுவான இரண்டாம் ஆயத்தொலையைக் கண்டு அதை A-இன் இரு உறுப்புகளுடனும் சோடியாக்குக. பிறகு A × B, A × C ஆகிய இரண்டிலும் இடம்பெறும் சோடிகளைத் தேர்ந்தெடுக்கவும்.'
      ),
      verify: bilingual(
        'Second coordinates 2 and 4 occur only in B, and 5 occurs only in C. The only eligible second coordinate on either side is 3, giving the two pairs with first coordinates 0 and 1.',
        'இரண்டாம் ஆயத்தொலைகளில் 2, 4 ஆகியவை B-இல் மட்டுமே உள்ளன. 5 என்பது C-இல் மட்டுமே உள்ளது. இரு பக்கங்களிலும் இரண்டாம் ஆயத்தொலையாக 3 மட்டுமே வர முடியும். எனவே 0, 1 என்ற முதல் ஆயத்தொலைகளைக் கொண்ட இரு சோடிகள் கிடைக்கின்றன.'
      ),
      stages: [stage([0, 1], 2), stage([2]), stage([3], 2)],
      historicalMarks: 5
    },

    'c10-1-ex1-1-q6-iii': {
      understand: bilingual(
        'The union now changes the first-coordinate set. C supplies the second coordinates throughout. The given A and B have no element in common.',
        'இம்முறை ஒன்றிப்பு முதல் ஆயத்தொலைக்குரிய கணத்தை மாற்றுகிறது. எல்லாப் பெருக்கல்களிலும் C இரண்டாம் ஆயத்தொலைகளைக் கொடுக்கிறது. கொடுத்துள்ள A, B ஆகியவற்றுக்குப் பொது உறுப்பு இல்லை.'
      ),
      plan: bilingual(
        'List all five first coordinates in A ∪ B and pair each with 3 and 5. Compare that list with the union of the lists made from A and B separately.',
        'A ∪ B-இல் உள்ள ஐந்து முதல் ஆயத்தொலைகளையும் வரிசைப்படுத்தி, ஒவ்வொன்றையும் 3, 5 ஆகியவற்றுடன் சோடியாக்குக. அந்தப் பட்டியலை A, B ஆகியவற்றிலிருந்து தனித்தனியாகக் கிடைக்கும் பட்டியல்களின் ஒன்றிப்புடன் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'Every first coordinate is in exactly one of A and B. Thus no pair is counted twice on the right, and the separate groups of four and six pairs make the same ten pairs as on the left.',
        'ஒவ்வொரு முதல் ஆயத்தொலையும் A, B இவற்றில் ஒரே ஒரு கணத்தில் உள்ளது. எனவே வலப்பக்கத்தில் சோடி எதுவும் இருமுறை எண்ணப்படாது. நான்கு சோடிகளும் ஆறு சோடிகளும் சேர்ந்து இடப்பக்கத்திலுள்ள அதே பத்துச் சோடிகளைத் தருகின்றன.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-ex1-1-q7-i': {
      understand: bilingual(
        'A contains the natural numbers below 8. B contains only the primes below 8, and C contains the sole even prime, 2. Here every member of B is already a member of A.',
        '8-ஐ விடச் சிறிய இயல் எண்கள் A-இல் உள்ளன. 8-ஐ விடச் சிறிய பகா எண்கள் மட்டும் B-இல் உள்ளன. ஒரே இரட்டைப் பகா எண்ணான 2, C-இல் உள்ளது. B-இன் ஒவ்வொரு உறுப்பும் ஏற்கெனவே A-இல் உள்ளது.'
      ),
      plan: bilingual(
        'Use B as A ∩ B because B is contained in A. Pair each of its entries with 2. For the right side, every pair from B × C also occurs in A × C.',
        'B என்பது A-இன் உட்கணம் என்பதால் A ∩ B-க்குப் பதிலாக B-ஐப் பயன்படுத்துக. அதன் ஒவ்வோர் உறுப்பையும் 2-உடன் சோடியாக்குக. வலப்பக்கத்தில் B × C-இன் ஒவ்வொரு சோடியும் A × C-இலும் இடம்பெறும்.'
      ),
      verify: bilingual(
        'Both sides therefore contain exactly the pairs ending in 2 whose first coordinate is 2, 3, 5 or 7. For instance, (4, 2) belongs to A × C alone because 4 is composite.',
        'எனவே இரு பக்கங்களிலும் முதல் ஆயத்தொலை 2, 3, 5 அல்லது 7 ஆகவும் இரண்டாம் ஆயத்தொலை 2 ஆகவும் உள்ள சோடிகள் மட்டுமே இடம்பெறும். எடுத்துக்காட்டாக, 4 ஒரு பகு எண் என்பதால் (4, 2) என்பது A × C-இல் மட்டுமே உள்ளது.'
      ),
      stages: [stage([0, 1], 2), stage([2]), stage([3, 4], 2)],
      historicalMarks: 5
    },

    'c10-1-ex1-1-q7-ii': {
      understand: bilingual(
        'B − C means the members of B after removing those in C. The right-hand difference instead removes entire ordered pairs. Here C consists solely of 2.',
        'B − C என்பது B-இல் உள்ள உறுப்புகளில் C-இல் உள்ளவற்றை நீக்கிய பின் எஞ்சும் கணம். வலப்பக்க வித்தியாசத்தில் முழு வரிசைச் சோடிகள் நீக்கப்படுகின்றன. இங்கு C-இல் 2 மட்டும் உள்ளது.'
      ),
      plan: bilingual(
        'On the left, remove the prime 2 first and pair each member of A with the remaining primes. On the right, list or identify all pairs ending in 2 and remove them from A × B.',
        'இடப்பக்கத்தில் முதலில் பகா எண் 2-ஐ நீக்கிவிட்டு, A-இன் ஒவ்வோர் உறுப்பையும் மீதமுள்ள பகா எண்களுடன் சோடியாக்குக. வலப்பக்கத்தில் 2-இல் முடியும் அனைத்துச் சோடிகளையும் அடையாளம் கண்டு A × B-இலிருந்து நீக்குக.'
      ),
      verify: bilingual(
        'Each of seven first coordinates is paired with 3, 5 and 7 after the removal. This gives 21 pairs. On the right, removing the seven pairs that end in 2 from 28 gives the same count and exactly the same pairs.',
        'நீக்கிய பின் ஏழு முதல் ஆயத்தொலைகளில் ஒவ்வொன்றும் 3, 5, 7 உடன் சோடியாகிறது. இதனால் 21 சோடிகள் கிடைக்கின்றன. வலப்பக்கத்தில் 28 சோடிகளில் 2-இல் முடியும் ஏழை நீக்கினால் அதே எண்ணிக்கையுடைய அதே சோடிகள் கிடைக்கின்றன.'
      ),
      stages: [stage([0, 1]), stage([2, 3])]
    },

    'c10-1-example-1-1': {
      understand: bilingual(
        'The example asks for two sets of ordered pairs, whether they contain the same pairs, and whether they have the same number of pairs. The symbol n counts elements of a finite set.',
        'வரிசைச் சோடிகளின் இரண்டு கணங்களை எழுதவும், அவற்றில் ஒரே சோடிகள் உள்ளனவா என்றும் அவற்றின் உறுப்பு எண்ணிக்கைகள் சமமா என்றும் காண வேண்டும். முடிவுறு கணத்தின் உறுப்புகளின் எண்ணிக்கையை n குறிக்கிறது.'
      ),
      plan: bilingual(
        'Choose the first coordinate from the set written before the multiplication sign. List the pairs with that coordinate together. To show that the products differ, look for a pair in one product whose first coordinate cannot occur in the other.',
        'பெருக்கல் குறிக்கு முன்னால் உள்ள கணத்திலிருந்து முதல் ஆயத்தொலையைத் தேர்ந்தெடுக்கவும். அந்த ஆயத்தொலை கொண்ட சோடிகளை ஒன்றாக எழுதுக. பெருக்கல்கள் வேறுபடுவதைக் காட்ட, மற்ற பெருக்கலில் வர முடியாத முதல் ஆயத்தொலை கொண்ட சோடியைத் தேர்ந்தெடுக்கவும்.'
      ),
      verify: bilingual(
        'Reversing both coordinates matches every pair in A × B with exactly one pair in B × A. That matching explains why both counts are six. The pair (1, 2) itself cannot belong to B × A because B contains neither 1 nor 5.',
        'ஒவ்வொரு சோடியிலும் ஆயத்தொலைகளின் இடத்தை மாற்றினால் A × B-இன் ஒவ்வொரு சோடிக்கும் B × A-இல் ஒரே ஒரு சோடி கிடைக்கும். அதனால்தான் இரண்டின் எண்ணிக்கையும் ஆறு. ஆனால் 1 மற்றும் 5 ஆகியவை B-இல் இல்லாததால், (1, 2) என்ற சோடி B × A-இல் இடம்பெற முடியாது.'
      ),
      stages: [stage([1]), stage([2]), stage([3])],
      working: {
        2: {
          ...bilingual(
            'The pair (1, 2) belongs to A × B. Every pair in B × A must start with an element of B, which does not contain 1.',
            '(1, 2) என்ற சோடி A × B-இல் உள்ளது. B × A-இன் ஒவ்வொரு சோடியும் B-இன் ஓர் உறுப்பில் தொடங்க வேண்டும். B-இல் 1 இல்லை.'
          ),
          math: formula(
            String.raw`(1,2)\in A\times B,\quad (1,2)\notin B\times A\implies A\times B\ne B\times A`,
            '(1, 2) ∈ A × B, (1, 2) ∉ B × A, so A × B ≠ B × A'
          )
        }
      }
    },

    'c10-1-example-1-2': {
      understand: bilingual(
        'The product is given, and the two sets that produced it are unknown. Each pair displays a member of A first and a member of B second.',
        'பெருக்கல் கொடுக்கப்பட்டுள்ளது. அதனை உருவாக்கிய இரு கணங்களைக் காண வேண்டும். ஒவ்வொரு சோடியிலும் முதலில் A-இன் உறுப்பும் இரண்டாவதாக B-இன் உறுப்பும் உள்ளது.'
      ),
      plan: bilingual(
        'Gather the first coordinates and the second coordinates separately. Remove repeated values within each list because sets record each distinct member once.',
        'முதல் ஆயத்தொலைகளையும் இரண்டாம் ஆயத்தொலைகளையும் தனித்தனியாகச் சேகரிக்கவும். கணத்தில் ஒவ்வொரு தனிப்பட்ட உறுப்பும் ஒருமுறை மட்டுமே எழுதப்படுவதால், மீண்டும் வரும் மதிப்புகளை அந்தந்த பட்டியலிலிருந்து நீக்குக.'
      ),
      verify: bilingual(
        'Pair 3 and 5 each with 2 and 4. These two groups of two reproduce all four given pairs and produce no extra pair.',
        '3, 5 ஆகிய ஒவ்வொன்றையும் 2, 4 ஆகிய இரண்டுடனும் சோடியாக்குக. இரண்டிரண்டு சோடிகளைக் கொண்ட இரு குழுக்களும் கொடுத்துள்ள நான்கு சோடிகளையே தருகின்றன.'
      ),
      stages: [stage([1]), stage([2])],
      historicalMarks: 2
    },

    'c10-1-example-1-3': {
      understand: bilingual(
        'The two identities use the same three sets. The whole numbers W include zero, while the natural numbers N here start at one. A and C use strict upper bounds.',
        'இரு சமன்பாடுகளிலும் அதே மூன்று கணங்கள் இடம்பெறுகின்றன. முழு எண்களின் கணம் W பூச்சியத்தையும் கொண்டுள்ளது. இங்கு இயல் எண்களின் கணம் N ஒன்றிலிருந்து தொடங்குகிறது. A, C ஆகிய கணங்களில் மேல் எல்லை சேராது.'
      ),
      plan: bilingual(
        'List the sets first. Form A × B and A × C once for use on both right-hand sides. For each left-hand side, find the union or intersection of B and C before forming pairs.',
        'முதலில் கணங்களின் உறுப்புகளைப் பட்டியலிடுக. இரு வலப்பக்கங்களிலும் தேவைப்படும் A × B, A × C ஆகியவற்றை ஒருமுறை காண்க. ஒவ்வோர் இடப்பக்கத்திற்கும் சோடிகளை உருவாக்குமுன் B, C ஆகியவற்றின் ஒன்றிப்பையோ வெட்டையோ காண்க.'
      ),
      verify: bilingual(
        'For each first coordinate, the union allows 0, 1 and 2, so there are six pairs. The intersection allows only 1, so there are two. This second-coordinate rule describes the same pairs on both sides of each equation.',
        'ஒவ்வொரு முதல் ஆயத்தொலைக்கும் ஒன்றிப்பில் 0, 1, 2 வரலாம். எனவே ஆறு சோடிகள் உள்ளன. வெட்டில் 1 மட்டுமே வருவதால் இரு சோடிகள் உள்ளன. இரண்டாம் ஆயத்தொலைக்கான இவ்விதி ஒவ்வொரு சமன்பாட்டின் இரு பக்கங்களிலும் ஒரே சோடிகளைக் கொடுக்கிறது.'
      ),
      stages: [stage([0, 1]), stage([2], 2), stage([3], 2)],
      working: {
        0: bilingual(
          'Write the members of A, B and C using their number sets and bounds.',
          'எண் கணங்களையும் எல்லைகளையும் கொண்டு A, B, C ஆகியவற்றின் உறுப்புகளை எழுதுக.'
        )
      }
    },

    'c10-1-example-1-11': {
      understand: bilingual(
        'A is the domain, so only 1, 2, 3 and 4 are inputs. B is the codomain. A member such as 14 can be in the codomain without being an output of any allowed input.',
        'A சார்பகம் என்பதால் 1, 2, 3, 4 ஆகியவை மட்டுமே உள்ளீடுகள். B துணைச் சார்பகம். 14 போன்ற ஓர் உறுப்பு துணைச் சார்பகத்தில் இருந்தாலும், அனுமதிக்கப்பட்ட எந்த உள்ளீட்டிற்கும் அது வெளியீடாக வராமல் இருக்கலாம்.'
      ),
      plan: bilingual(
        'Evaluate the rule at each input just once. Use the resulting pairs to draw arrows, fill columns, list ordered pairs and plot points. All four representations carry the same input–output information.',
        'ஒவ்வோர் உள்ளீட்டிற்கும் விதியை ஒருமுறை செயல்படுத்துக. கிடைத்த சோடிகளைக் கொண்டு அம்புகளை வரைக, அட்டவணையின் நிரல்களை நிரப்புக, வரிசைச் சோடிகளை எழுதுக, புள்ளிகளைக் குறிக்கவும். நான்கு முறைகளும் அதே உள்ளீடு–வெளியீட்டுத் தகவலைக் காட்டுகின்றன.'
      ),
      verify: bilingual(
        'Compare the representations for input 4. Its arrow ends at 11, the table shows 11 in the same column, and the pair and point are both (4, 11). The four isolated points form the graph because no inputs between 1, 2, 3 and 4 belong to A.',
        'உள்ளீடு 4-க்கான குறிப்பு முறைகளை ஒப்பிடுக. அதன் அம்பு 11-இல் முடிகிறது. அட்டவணையின் அதே நிரலில் 11 உள்ளது. சோடியும் புள்ளியும் (4, 11). 1, 2, 3, 4 இவற்றுக்கிடையில் வேறு உள்ளீடு எதுவும் A-இல் இல்லாததால், வரைபடத்தில் நான்கு தனித்த புள்ளிகள் மட்டுமே உள்ளன.'
      ),
      stages: [stage([0]), stage([1]), stage([2]), stage([3], 2)],
      historicalMarks: 5,
      working: {
        0: bilingual(
          'Substitute each of the four inputs into the rule.',
          'நான்கு உள்ளீடுகளையும் ஒவ்வொன்றாகச் சார்பு விதியில் பிரதியிடுக.'
        ),
        1: {
          math: formula(String.raw`\begin{aligned}&1\mapsto2,\quad2\mapsto5\\&3\mapsto8,\quad4\mapsto11\end{aligned}`,
            '1 maps to 2, 2 maps to 5, 3 maps to 8 and 4 maps to 11')
        }
      }
    },

    'c10-1-1-6-q6': {
      understand: bilingual(
        'The two given pairs are equal in order. The first coordinates therefore match each other, and the second coordinates match each other. We must find a and b in that order.',
        'கொடுக்கப்பட்ட இரு வரிசைச் சோடிகளும் சமம். எனவே அவற்றின் முதல் ஆயத்தொலைகள் தமக்குள்ளும், இரண்டாம் ஆயத்தொலைகள் தமக்குள்ளும் சமம். a, b ஆகியவற்றை அந்த வரிசையில் காண வேண்டும்.'
      ),
      plan: bilingual(
        'Use the first coordinates to find a because b occurs only in the second coordinate. Substitute the value of a in the second-coordinate equation to find b, then match the resulting pair to the choices.',
        'b இரண்டாம் ஆயத்தொலையில் மட்டுமே இருப்பதால், முதல் ஆயத்தொலைகளைச் சமப்படுத்தி a-ஐக் காண்க. பிறகு a-இன் மதிப்பை இரண்டாம் ஆயத்தொலை சமன்பாட்டில் பிரதியிட்டு b-ஐக் காண்க. கிடைத்த சோடியை விடைத் தேர்வுகளுடன் ஒப்பிடுக.'
      ),
      verify: bilingual(
        'With a = 3 and b = −2, the first pair is (3 + 2, 4) and the second is (5, 6 − 2). Both are (5, 4). The other three choices fail the first-coordinate equation because their first entries are 2 or 5.',
        'a = 3, b = −2 எனில் முதல் சோடி (3 + 2, 4), இரண்டாம் சோடி (5, 6 − 2). இரண்டும் (5, 4). மற்ற மூன்று தேர்வுகளிலும் முதல் உறுப்பு 2 அல்லது 5 என்பதால் முதல் ஆயத்தொலைகளின் சமன்பாடு நிறைவேறாது.'
      ),
      stages: [stage([0, 1])],
      working: {
        0: { math: formula(String.raw`a+2=5\implies a=3`, 'a + 2 = 5, so a = 3') },
        1: { math: formula(String.raw`4=2(3)+b\implies b=-2`, '4 = 2(3) + b, so b = −2') }
      }
    },

    'c10-1-1-6-q1': mcq(
      bilingual('The symbol n counts a set’s elements. The product contains six pairs and A contains two first-coordinate choices.',
        'n என்பது ஒரு கணத்தின் உறுப்புகளின் எண்ணிக்கையைக் குறிக்கிறது. பெருக்கலில் ஆறு சோடிகளும், முதல் ஆயத்தொலைக்குரிய A-இல் இரண்டு தேர்வுகளும் உள்ளன.'),
      bilingual('Every member of A is paired with every member of B, so the six pairs are split into two groups of equal size. Divide by two to find the group size.',
        'A-இன் ஒவ்வோர் உறுப்பும் B-இன் அனைத்து உறுப்புகளுடனும் சோடியாகிறது. எனவே ஆறு சோடிகள் இரு சம குழுக்களாகப் பிரிகின்றன. ஒரு குழுவின் அளவைக் காண இரண்டால் வகுக்கவும்.'),
      bilingual('Three choices from B with each of 1 and 3 from A give six pairs, as required.',
        'A-இல் உள்ள 1, 3 ஆகிய ஒவ்வொன்றுக்கும் B-இலிருந்து மூன்று தேர்வுகள் கிடைத்தால், கொடுத்துள்ளபடி ஆறு சோடிகள் அமையும்.'),
      1, [String.raw`n(A\times B)=n(A)n(B)`, 'n(A × B) = n(A)n(B)'],
      [String.raw`n(B)=\dfrac{6}{2}=3`, 'n(B) = 6 ÷ 2 = 3']
    ),

    'c10-1-1-6-q2': mcq(
      bilingual('In this product, A ∪ C supplies the first coordinate and B the second. The union counts p once even though it occurs in both sets.',
        'இப்பெருக்கலில் A ∪ C முதல் ஆயத்தொலையையும் B இரண்டாம் ஆயத்தொலையையும் கொடுக்கிறது. p இரு கணங்களிலும் இருந்தாலும் ஒன்றிப்பில் ஒருமுறை மட்டுமே எண்ணப்படுகிறது.'),
      bilingual('List the distinct symbols in the union. Multiply their number by two because each symbol can be paired with 2 and with 3.',
        'ஒன்றிப்பில் உள்ள வேறுபட்ட குறியீடுகளைப் பட்டியலிடுக. ஒவ்வொரு குறியீடும் 2, 3 ஆகிய இரண்டுடனும் சோடி அமைப்பதால் அந்த எண்ணிக்கையை இரண்டால் பெருக்குக.'),
      bilingual('Before removing repetition there are seven listed entries from A and C together. Only p repeats, leaving six first-coordinate choices and twelve distinct pairs.',
        'மீண்டும் வருவதை நீக்கும் முன் A, C ஆகியவற்றில் மொத்தம் ஏழு உறுப்புகள் பட்டியலிடப்பட்டுள்ளன. p மட்டுமே மீண்டும் வருவதால் ஆறு முதல் ஆயத்தொலைகளும் பன்னிரண்டு வெவ்வேறு சோடிகளும் கிடைக்கின்றன.'),
      1, [String.raw`A\cup C=\{a,b,p,q,r,s\}`, 'A ∪ C = {a, b, p, q, r, s}'],
      [String.raw`n((A\cup C)\times B)=6\cdot2=12`, 'n((A ∪ C) × B) = 6 × 2 = 12']
    ),

    'c10-1-1-6-q3': mcq(
      bilingual('A statement of containment asserts that every pair from the smaller product also occurs in the larger one, in the same order.',
        'உட்கணக் கூற்று என்பது சிறிய பெருக்கலின் ஒவ்வொரு சோடியும் அதே வரிசையில் பெரிய பெருக்கலிலும் உள்ளது என்பதைக் கூறுகிறது.'),
      bilingual('Match the first-coordinate sets A and B, then the second-coordinate sets C and D. Each coordinate allowed by A × C is allowed by B × D.',
        'முதல் ஆயத்தொலைக்குரிய A, B கணங்களையும் பிறகு இரண்டாம் ஆயத்தொலைக்குரிய C, D கணங்களையும் ஒப்பிடுக. A × C-இல் அனுமதிக்கப்பட்ட ஒவ்வோர் ஆயத்தொலையும் B × D-இலும் அனுமதிக்கப்படுகிறது.'),
      bilingual('The pair (1, 5) appears in both products. The pair (3, 7) appears only in B × D, so the containment cannot be reversed.',
        '(1, 5) என்ற சோடி இரு பெருக்கல்களிலும் உள்ளது. (3, 7) என்பது B × D-இல் மட்டுமே உள்ளது. எனவே உட்கணக் கூற்றைத் திருப்ப முடியாது.'),
      undefined, [String.raw`A\subset B,\qquad C\subset D`, 'A ⊂ B and C ⊂ D'],
      [String.raw`A\times C\subset B\times D`, 'A × C ⊂ B × D']
    ),

    'c10-1-1-6-q4': mcq(
      bilingual('A relation from A to B is any subset of their Cartesian product. Each pair gives two independent choices: include it or leave it out.',
        'A-இலிருந்து B-க்கான ஓர் உறவு என்பது அவற்றின் கார்ட்டீசியன் பெருக்கலின் ஓர் உட்கணம். ஒவ்வொரு சோடிக்கும் சேர்ப்பது அல்லது விடுவது எனத் தனித்தனியாக இரு தேர்வுகள் உள்ளன.'),
      bilingual('There are five first-coordinate choices, so the exponent in the number of subsets is five times the number of elements of B. Express 1024 as a power of two and compare exponents.',
        'ஐந்து முதல் ஆயத்தொலைத் தேர்வுகள் உள்ளதால், உட்கணங்களின் எண்ணிக்கையிலுள்ள அடுக்கு B-இன் உறுப்பு எண்ணிக்கையின் ஐந்து மடங்கு. 1024-ஐ இரண்டின் அடுக்காக எழுதி அடுக்குகளை ஒப்பிடுக.'),
      bilingual('If B has two elements, the product has ten pairs. Making an include-or-exclude decision ten times gives 1024 subsets, including the empty relation.',
        'B-இல் இரண்டு உறுப்புகள் இருந்தால் பெருக்கலில் பத்துச் சோடிகள் இருக்கும். பத்துச் சோடிகளையும் தனித்தனியாகச் சேர்ப்பதா வேண்டாமா எனத் தேர்ந்தெடுத்தால், வெற்று உறவு உட்பட 1024 உட்கணங்கள் கிடைக்கும்.'),
      1, [String.raw`2^{5n(B)}=1024=2^{10}`, '2 to the power 5n(B) = 1024 = 2 to the power 10'],
      [String.raw`5n(B)=10\implies n(B)=2`, '5n(B) = 10, so n(B) = 2']
    ),

    'c10-1-1-6-q5': mcq(
      bilingual('The range consists of second coordinates. Here the first coordinates are prime numbers below 13, and the second coordinates are their squares.',
        'வீச்சில் இரண்டாம் ஆயத்தொலைகள் இடம்பெறும். இங்கு முதல் ஆயத்தொலைகள் 13-ஐ விடச் சிறிய பகா எண்கள். இரண்டாம் ஆயத்தொலைகள் அவற்றின் வர்க்கங்கள்.'),
      bilingual('List all eligible primes, then square them one by one. The option listing the primes themselves describes the domain.',
        'வரம்புக்குள் உள்ள பகா எண்களைப் பட்டியலிட்டுப் பிறகு அவற்றை ஒவ்வொன்றாக வர்க்கப்படுத்துக. பகா எண்களையே பட்டியலிடும் தேர்வு சார்பகத்தைக் குறிக்கிறது.'),
      bilingual('Positive distinct primes have distinct squares. There are five primes below 13, ending at 11, so there must be five squares ending at 121.',
        'வேறுபட்ட நேர்ம பகா எண்களின் வர்க்கங்கள் வேறுபடும். 13-க்குக் கீழே 11 வரை ஐந்து பகா எண்கள் உள்ளதால், 121 வரை ஐந்து வர்க்கங்கள் இருக்க வேண்டும்.'),
      1, [String.raw`x\in\{2,3,5,7,11\}`, 'x ∈ {2, 3, 5, 7, 11}'],
      [String.raw`\{x^2:x\in\{2,3,5,7,11\}\}=\{4,9,25,49,121\}`, 'The squares are {4, 9, 25, 49, 121}']
    ),

    'c10-1-1-6-q7': mcq(
      bilingual('There are m possible first coordinates and n second coordinates. A non-empty relation is a set containing at least one pair from this product.',
        'm முதல் ஆயத்தொலைத் தேர்வுகளும் n இரண்டாம் ஆயத்தொலைத் தேர்வுகளும் உள்ளன. கார்ட்டீசியன் பெருக்கலிலிருந்து குறைந்தது ஒரு சோடியைக் கொண்ட கணமே வெற்றல்லாத உறவு.'),
      bilingual('After counting pairs, give each pair two choices: included or excluded. Remove the single possibility in which all pairs are excluded.',
        'சோடிகளை எண்ணிய பிறகு ஒவ்வொன்றையும் சேர்ப்பது அல்லது விடுவது என இரு தேர்வுகளை எடுத்துக்கொள்ளவும். எல்லாச் சோடிகளையும் விடும் ஒரேயொரு வாய்ப்பை நீக்குக.'),
      bilingual('For one possible pair the formula gives one non-empty relation. If either set is empty, it gives zero non-empty relations, as it should.',
        'ஒரே ஒரு சோடி சாத்தியமானால் சூத்திரம் ஒரு வெற்றல்லாத உறவைக் கொடுக்கிறது. ஏதேனும் ஒரு கணம் வெற்றுக் கணமானால் வெற்றல்லாத உறவுகளின் எண்ணிக்கை பூச்சியம்.'),
      undefined, [String.raw`n(A\times B)=mn`, 'n(A × B) = mn'],
      [String.raw`2^{mn}-1`, '2 to the power mn minus 1']
    ),

    'c10-1-1-6-q8': mcq(
      bilingual('An identity function sends each input to the same value as output. Its ordered pairs must therefore have equal coordinates.',
        'சமனிச் சார்பு ஒவ்வோர் உள்ளீட்டிற்கும் அதே மதிப்பை வெளியீடாகக் கொடுக்கும். அதன் வரிசைச் சோடிகளில் இரு ஆயத்தொலைகளும் சமமாக இருக்க வேண்டும்.'),
      bilingual('In the first pair match a to the known output 8. In the second, match the unknown output b to the input 6.',
        'முதல் சோடியில் a-ஐக் கொடுத்துள்ள வெளியீடு 8-உடன் சமப்படுத்துக. இரண்டாம் சோடியில் தெரியாத வெளியீடு b-ஐ உள்ளீடு 6-உடன் சமப்படுத்துக.'),
      bilingual('Substitution gives the pairs (8, 8) and (6, 6), each of which leaves its input unchanged.',
        'பிரதியிட்டால் (8, 8), (6, 6) என்ற சோடிகள் கிடைக்கின்றன. இரண்டிலும் உள்ளீடு மாறாமல் உள்ளது.'),
      1, [String.raw`f(x)=x\implies(x,f(x))=(x,x)`, 'An identity pair has form (x, x)'],
      [String.raw`a=8,\qquad b=6`, 'a = 8 and b = 6']
    ),

    'c10-1-1-6-q9': mcq(
      bilingual('Each listed pair shows where one element of A goes. A function is one-to-one if no two different inputs have the same output.',
        'பட்டியலிலுள்ள ஒவ்வொரு சோடியும் A-இன் ஓர் உறுப்பு எங்கு செல்கிறது எனக் காட்டுகிறது. இரு வெவ்வேறு உள்ளீடுகளுக்கு ஒரே வெளியீடு இல்லையெனில் சார்பு ஒன்றுக்கொன்றானது.'),
      bilingual('Compare the four second coordinates. Then check whether they cover all of B, and whether any input is sent to itself.',
        'நான்கு இரண்டாம் ஆயத்தொலைகளையும் ஒப்பிடுக. அவை B முழுவதையும் அடைகின்றனவா என்றும் ஏதேனும் உள்ளீடு அதற்கே பொருத்தப்படுகிறதா என்றும் பார்க்கவும்.'),
      bilingual('The images 4, 8, 9 and 10 are distinct and exhaust B. This rules out many-one and into. Since 1 maps to 4, it is also not an identity function.',
        '4, 8, 9, 10 ஆகிய நிழல் உருக்கள் வேறுபட்டவை. அவை B-இன் அனைத்து உறுப்புகளுமாகும். எனவே பலவற்றிற்கு ஒன்றான சார்பும் உட்சார்பும் பொருந்தாது. 1 என்பது 4-க்குச் செல்வதால் சமனிச் சார்பும் அல்ல.'),
      undefined, [String.raw`1\mapsto4,\quad2\mapsto8,\quad3\mapsto9,\quad4\mapsto10`, '1 maps to 4, 2 to 8, 3 to 9 and 4 to 10'],
      [String.raw`|\{4,8,9,10\}|=|A|=4`, 'Four distinct outputs for four inputs']
    ),

    'c10-1-1-6-q10': mcq(
      bilingual('In the composition f ∘ g, apply g first. Its output is a fraction and its denominator is nonzero only when x is nonzero.',
        'f ∘ g என்ற தொகுப்புச் சார்பில் முதலில் g-ஐச் செயல்படுத்துக. அதன் வெளியீடு ஒரு பின்னம். x பூச்சியமற்றதாக இருந்தால் மட்டுமே அதன் பகுதி பூச்சியமற்றதாக இருக்கும்.'),
      bilingual('Substitute the entire fraction for the input of f. Square both numerator and denominator, keeping the factor 2 outside the square.',
        'f-இன் உள்ளீட்டிற்குப் பதிலாக முழுப் பின்னத்தையும் பிரதியிடுக. தொகுதி, பகுதி இரண்டையும் வர்க்கப்படுத்தி, 2 என்ற காரணியை வர்க்கத்திற்கு வெளியே வைத்திருக்கவும்.'),
      bilingual('At x = 1, g gives one third, and applying f gives two ninths. The chosen expression gives the same value. At x = 0, g is undefined.',
        'x = 1 எனில் g மூன்றில் ஒன்றைக் கொடுக்கும். அதற்கு f-ஐச் செயல்படுத்தினால் ஒன்பதில் இரண்டு கிடைக்கும். தேர்ந்த கோவையும் அதே மதிப்பைக் கொடுக்கும். x = 0 எனில் g வரையறுக்கப்படவில்லை.'),
      1, [String.raw`f(g(x))=2\left(\dfrac{1}{3x}\right)^2`, 'f(g(x)) is twice the square of 1 divided by 3x'],
      [String.raw`f(g(x))=\dfrac{2}{9x^2},\qquad x\ne0`, 'f(g(x)) = 2 divided by 9x squared, for nonzero x']
    ),

    'c10-1-1-6-q11': mcq(
      bilingual('A bijection is both one-to-one and onto. Each element of B receives exactly one arrow from A.',
        'இருபுறச் சார்பு என்பது ஒன்றுக்கொன்றான சார்பாகவும் மேல் சார்பாகவும் இருக்கும். B-இன் ஒவ்வோர் உறுப்புக்கும் A-இலிருந்து ஒரே ஓர் அம்பு வந்தடையும்.'),
      bilingual('Match each of the seven outputs to its unique input, using both properties of the bijection.',
        'இருபுறச் சார்பின் இரு பண்புகளையும் கொண்டு ஒவ்வோர் வெளியீட்டிற்கும் உரிய ஒரே உள்ளீட்டைப் பொருத்துக.'),
      bilingual('Fewer than seven inputs would leave an output uncovered. More than seven would force two inputs to share an output. Seven is the only possible count.',
        'ஏழை விடக் குறைவான உள்ளீடுகள் இருந்தால் ஓர் வெளியீடு அடையப்படாமல் போகும். ஏழை விட அதிகமானால் இரு உள்ளீடுகள் ஒரே வெளியீட்டைப் பகிர வேண்டியிருக்கும். எனவே ஏழு மட்டுமே சாத்தியம்.'),
      1, [String.raw`n(A)=n(B)`, 'n(A) = n(B)'],
      [String.raw`n(A)=7`, 'n(A) = 7']
    ),

    'c10-1-1-6-q12': mcq(
      bilingual('The range of f ∘ g contains final outputs after following first g and then f. Several inputs can lead to the same final output.',
        'முதலில் g-ஐயும் பிறகு f-ஐயும் செயல்படுத்திய பின் கிடைக்கும் இறுதி வெளியீடுகள் f ∘ g-இன் வீச்சில் உள்ளன. பல உள்ளீடுகள் ஒரே இறுதி வெளியீட்டைத் தரலாம்.'),
      bilingual('Read the second coordinates of g and remove repetitions. Look each of those values up as a first coordinate of f, then collect the resulting outputs as a set.',
        'g-இன் இரண்டாம் ஆயத்தொலைகளைப் படித்து மீண்டும் வருவனவற்றை நீக்குக. அந்த மதிப்புகள் ஒவ்வொன்றையும் f-இன் முதல் ஆயத்தொலைகளில் தேடி, கிடைக்கும் வெளியீடுகளைக் கணமாக எழுதுக.'),
      bilingual('The inputs 0, 1 and 2 give final outputs 0, 1 and 2 respectively. The inputs −4 and 7 repeat the first two outputs, so no further value enters the range.',
        '0, 1, 2 ஆகிய உள்ளீடுகள் முறையே 0, 1, 2 என்ற இறுதி வெளியீடுகளைக் கொடுக்கின்றன. −4, 7 என்ற உள்ளீடுகள் முதல் இரு வெளியீடுகளையே மீண்டும் தருவதால் வீச்சில் வேறு மதிப்பு சேராது.'),
      undefined, [String.raw`\{g(x):x\in\{0,1,2,-4,7\}\}=\{0,2,4\}`, 'The range of g is {0, 2, 4}'],
      [String.raw`f(0)=1,\quad f(2)=0,\quad f(4)=2`, 'f(0) = 1, f(2) = 0 and f(4) = 2'],
      [String.raw`\{f(g(x)):x\in\{0,1,2,-4,7\}\}=\{0,1,2\}`, 'The range of f ∘ g is {0, 1, 2}']
    ),

    'c10-1-1-6-q13': mcq(
      bilingual('The question compares the function of a product with the product of two function values. Both quantities are positive because every square root here has a radicand of at least 1.',
        'பெருக்கலின் சார்பு மதிப்பையும் இரு சார்பு மதிப்புகளின் பெருக்கலையும் ஒப்பிட வேண்டும். இங்குள்ள ஒவ்வொரு வர்க்கமூலத்திற்குள்ளும் குறைந்தது 1 இருப்பதால் இரு அளவுகளும் நேர்மம்.'),
      bilingual('Square both sides so that the radicals disappear. The difference of the squares is the sum of two real squares, so its sign gives the direction of the comparison.',
        'வர்க்கமூலங்களை நீக்க இரு அளவுகளையும் வர்க்கப்படுத்துக. வர்க்கங்களின் வித்தியாசம் இரண்டு மெய்யெண் வர்க்கங்களின் கூட்டுத்தொகை. அதன் குறி ஒப்பீட்டின் திசையைக் காட்டும்.'),
      bilingual('For x = y = 1, the two sides are the square root of 2 and 2, so the inequality is strict. Equality occurs only when both x and y are zero.',
        'x = y = 1 எனில் இரு அளவுகள் முறையே 2-இன் வர்க்கமூலமும் 2-உம் ஆகும். எனவே அப்போது கண்டிப்பான சமனின்மை உள்ளது. x, y இரண்டும் பூச்சியமாகும்போது மட்டுமே சமம் கிடைக்கும்.'),
      undefined, [String.raw`\begin{aligned}[f(x)f(y)]^2&=(1+x^2)(1+y^2)\\&=1+x^2+y^2+x^2y^2\end{aligned}`, 'The product squared equals 1 + x squared + y squared + x squared times y squared'],
      [String.raw`\begin{aligned}[f(x)f(y)]^2-[f(xy)]^2&=x^2+y^2\ge0\\f(xy)&\le f(x)f(y)\end{aligned}`, 'The difference of squares is nonnegative, so f(xy) ≤ f(x)f(y)']
    ),

    'c10-1-1-6-q14': mcq(
      bilingual('The rule g(x) = αx + β is linear. The coefficient α is the output change per unit increase in the input, and β is the output at zero.',
        'g(x) = αx + β என்பது நேரிய விதி. உள்ளீடு ஓர் அலகு அதிகரிக்கும்போது வெளியீட்டின் மாற்றம் α. உள்ளீடு பூச்சியமாக இருக்கும்போது வெளியீடு β.'),
      bilingual('Subtract the equations for the first two pairs to eliminate β. Then use the first pair to solve for β after you know α.',
        'β-ஐ நீக்க முதல் இரு சோடிகளுக்கான சமன்பாடுகளைக் கழிக்கவும். α தெரிந்த பிறகு முதல் சோடியைப் பயன்படுத்தி β-ஐக் காண்க.'),
      bilingual('The resulting rule is twice the input minus one. It gives 5 at x = 3 and 7 at x = 4, matching the two pairs unused in finding the coefficients.',
        'கிடைக்கும் விதி உள்ளீட்டின் இரு மடங்கிலிருந்து ஒன்றைக் கழிப்பதாகும். x = 3-க்கு 5-உம் x = 4-க்கு 7-உம் கிடைக்கின்றன. கெழுக்களைக் காணும்போது பயன்படுத்தாத இரு சோடிகளுடன் அவை பொருந்துகின்றன.'),
      1, [String.raw`\alpha=\dfrac{3-1}{2-1}=2`, 'The change in output divided by the change in input is 2'],
      [String.raw`1=2(1)+\beta\implies\beta=-1`, '1 = 2(1) + β, so β = −1']
    ),

    'c10-1-1-6-q15': mcq(
      bilingual('The expression is the difference of two cubes. The degree of the function is the largest exponent whose coefficient remains nonzero after subtraction.',
        'கோவை இரண்டு கனங்களின் வித்தியாசம். கழித்த பிறகு பூச்சியமற்ற கெழுவைக் கொண்ட மிகப்பெரிய அடுக்கே சார்பின் படி.'),
      bilingual('Expand both cubes and subtract term by term. The cubic terms cancel, and the quadratic terms have opposite signs before subtraction, so they add.',
        'இரு கனங்களையும் விரித்துப் பதம் பதமாகக் கழிக்கவும். மூன்றாம் படி உறுப்புகள் நீங்கும். கழிப்பதற்கு முன் இரண்டாம் படி உறுப்புகள் எதிர்க் குறிகளைக் கொண்டதால் அவை சேர்ந்துவிடும்.'),
      bilingual('The difference-of-cubes identity gives the same result: the factors are 2 and three times x squared plus 1. The surviving quadratic coefficient is 6.',
        'கனங்களின் வித்தியாசத்திற்கான முற்றொருமையும் அதே விடையைக் கொடுக்கிறது. காரணிகள் 2 மற்றும் x-இன் வர்க்கத்தின் மும்மடங்குடன் 1 சேர்ந்தது. எஞ்சிய இரண்டாம் படிக் கெழு 6.'),
      1, [String.raw`\begin{aligned}(x+1)^3&=x^3+3x^2+3x+1\\(x-1)^3&=x^3-3x^2+3x-1\end{aligned}`, 'Expand the two cubes'],
      [String.raw`f(x)=6x^2+2`, 'f(x) = 6x squared + 2']
    ),

    'c10-1-example-1-10': {
      understand: bilingual(
        'Each pictured curve shows possible input–output pairs. The horizontal coordinate is the input and the vertical coordinate is the output. The question asks which curves assign a unique output to every input they show.',
        'ஒவ்வொரு வளைவரையும் சாத்தியமான உள்ளீடு–வெளியீட்டுச் சோடிகளைக் காட்டுகிறது. கிடை ஆயத்தொலை உள்ளீடும் குத்து ஆயத்தொலை வெளியீடும் ஆகும். காட்டப்பட்டுள்ள ஒவ்வோர் உள்ளீட்டிற்கும் ஒரே ஒரு வெளியீட்டைத் தரும் வளைவரைகளைக் காண வேண்டும்.'
      ),
      plan: bilingual(
        'Slide a vertical line across each curve. A vertical line fixes one input. Two intersections on any one line disprove the function property. A line outside the domain can miss the curve entirely.',
        'ஒவ்வொரு வளைவரையின் குறுக்காகவும் ஒரு குத்துக்கோட்டை நகர்த்திப் பார்க்கவும். குத்துக்கோடு ஓர் உள்ளீட்டை நிலையாக வைத்திருக்கும். ஒரே குத்துக்கோடு இரு புள்ளிகளில் வெட்டினால் அந்த வளைவரை சார்பைக் குறிக்காது. சார்பகத்திற்கு வெளியிலுள்ள கோடு வளைவரையை வெட்டாமலும் இருக்கலாம்.'
      ),
      verify: bilingual(
        'In the closed curve and the sideways curve, P and Q lie above one another, showing two distinct outputs at the same input. On the upward parabola and the zigzag, tracing left to right never gives two heights at a single horizontal position.',
        'மூடிய வளைவரையிலும் பக்கவாட்டில் திறக்கும் வளைவரையிலும் P, Q ஆகியவை ஒன்றன்மேல் ஒன்று அமைந்துள்ளன. எனவே ஒரே உள்ளீட்டிற்கு இரு வெவ்வேறு வெளியீடுகள் கிடைக்கின்றன. மேல்நோக்கிய பரவளையத்திலும் ஏற்ற இறக்கக் கோட்டிலும், இடமிருந்து வலமாகப் பார்க்கும்போது எந்தக் கிடை இடத்திலும் இரண்டு உயரங்கள் கிடைப்பதில்லை.'
      ),
      stages: [stage([1]), stage([2])],
      working: {
        1: { math: formula(String.raw`x_P=x_Q,\qquad y_P\ne y_Q`, 'x_P = x_Q and y_P ≠ y_Q') },
        2: { math: formula(String.raw`\#\{y:(x,y)\text{ lies on the curve}\}\le 1`, 'At most one output for each input'),
             mathTa: formula(String.raw`\#\{y:(x,y)\text{ வளைவரையில் உள்ளது}\}\le 1`, 'ஓர் உள்ளீட்டிற்கு அதிகபட்சம் ஒரு வெளியீடு') }
      },
      answerMath: {
        en: formula(String.raw`\begin{aligned}&\text{Functions: 1.18(b), 1.18(d)}\\&\text{Not functions: 1.18(a), 1.18(c)}\end{aligned}`,
          'Fig. 1.18(b) and Fig. 1.18(d) represent functions; Fig. 1.18(a) and Fig. 1.18(c) do not represent functions.'),
        ta: formula(String.raw`\begin{aligned}&\text{சார்புகள்: 1.18(ii), 1.18(iv)}\\&\text{சார்புகள் அல்ல: 1.18(i), 1.18(iii)}\end{aligned}`,
          'படம் 1.18(ii) மற்றும் படம் 1.18(iv) சார்புகளைக் குறிக்கும்; படம் 1.18(i) மற்றும் படம் 1.18(iii) சார்புகளைக் குறிக்காது.')
      }
    }
  };

  const mcqAnswers = [
    [2, '3', '3'],
    [2, '12', '12'],
    [0, String.raw`(A\times C)\subset(B\times D)`, '(A × C) ⊂ (B × D)'],
    [1, '2', '2'],
    [2, String.raw`\{4,9,25,49,121\}`, '{4, 9, 25, 49, 121}'],
    [3, '(3,-2)', '(3, −2)'],
    [2, '2^{mn}-1', '2 to the power mn minus 1', null, '2-இன் mn-ஆம் அடுக்கிலிருந்து 1-ஐக் கழித்தது'],
    [0, '(8,6)', '(8, 6)'],
    [2, String.raw`\text{One-to-one function}`, 'One-to-one function', String.raw`\text{ஒன்றுக்கொன்றான சார்பு}`, 'ஒன்றுக்கொன்றான சார்பு'],
    [2, String.raw`\dfrac{2}{9x^2}`, '2 divided by 9x squared', null, 'x-இன் வர்க்கத்தின் ஒன்பது மடங்கால் வகுக்கப்பட்ட 2'],
    [0, '7', '7'],
    [3, String.raw`\{0,1,2\}`, '{0, 1, 2}'],
    [2, String.raw`f(xy)\le f(x)f(y)`, 'f(xy) ≤ f(x)f(y)'],
    [1, '(2,-1)', '(2, −1)'],
    [3, String.raw`\text{Quadratic}`, 'Quadratic', String.raw`\text{இருபடிச் சார்பு}`, 'இருபடிச் சார்பு']
  ];

  mcqAnswers.forEach(([choice, latex, fallback, tamilLatex, tamilFallback], index) => {
    const en = ['A', 'B', 'C', 'D'][choice];
    const ta = ['அ', 'ஆ', 'இ', 'ஈ'][choice];
    window.TriggleG10SocratesChapter1['c10-1-1-6-q' + (index + 1)].answerMath = {
      en: formula(String.raw`\text{(${en})}\quad ` + latex, '(' + en + ') ' + fallback),
      ta: formula(String.raw`\text{(${ta})}\quad ` + (tamilLatex || latex), '(' + ta + ') ' + (tamilFallback || fallback))
    };
  });
})();
