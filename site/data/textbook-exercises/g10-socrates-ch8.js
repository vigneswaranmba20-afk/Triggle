/* Grade 10 SOCRATES X — Statistics and Probability. Source and checks in ch8-review.md. */
window.TriggleG10SocratesChapter8 = {
  'c10-8-example-8-1': {
    understand: {
      en: 'The question asks for two measures of spread. The range is the gap between the largest and smallest observations. The coefficient scales that gap by the sum of the two extremes.',
      ta: 'பரவலை அளக்கும் இரு அளவைகளைக் காண வேண்டும். தரவின் மிகப்பெரிய மதிப்புக்கும் மிகச்சிறிய மதிப்புக்கும் உள்ள வேறுபாடு வீச்சு. அவ்வீச்சை அந்த இரு மதிப்புகளின் கூட்டுத்தொகையால் வகுத்தால் வீச்சுக்கெழு கிடைக்கும்.'
    },
    plan: {
      en: 'Scan all seven values to locate the two extremes. Use those same values for both calculations. The middle values do not change either measure.',
      ta: 'ஏழு மதிப்புகளையும் பார்த்து மிகப்பெரிய, மிகச்சிறிய மதிப்புகளைக் குறிக்கவும். இரு கணக்குகளிலும் அதே மதிப்புகளைப் பயன்படுத்துக. இடைப்பட்ட மதிப்புகள் இவ்விரு அளவைகளையும் மாற்றாது.'
    },
    verify: {
      en: '18 plus the range 49 gives 67, the largest observation. The coefficient is between 0 and 1 because the gap 49 is smaller than the positive sum 85.',
      ta: '18 உடன் வீச்சு 49-ஐக் கூட்டினால் மிகப்பெரிய மதிப்பு 67 கிடைக்கும். வேறுபாடு 49, மிகை கூட்டுத்தொகை 85-ஐ விடக் குறைவு. எனவே வீச்சுக்கெழு 0-க்கும் 1-க்கும் இடையில் உள்ளது.'
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0, 1], marks: 1, title: { en: 'Identify the extremes and calculate the range', ta: 'மிகப்பெரிய, மிகச்சிறிய மதிப்புகளைக் கொண்டு வீச்சைக் கணக்கிடுதல்' } },
      { indexes: [2, 3], marks: 1, title: { en: 'Calculate the coefficient of range', ta: 'வீச்சுக்கெழுவைக் கணக்கிடுதல்' } }
    ]
  },
  'c10-8-example-8-2': {
    understand: {
      en: 'The table gives the number of students in each age interval. A frequency of zero means that no student is in that interval. The table cannot tell us the youngest or oldest student’s exact age.',
      ta: 'ஒவ்வொரு வயது இடைவெளியிலும் எத்தனை மாணவர்கள் உள்ளனர் என்பதை அட்டவணை தருகிறது. நிகழ்வெண் பூச்சியம் எனில் அந்த இடைவெளியில் மாணவர் எவரும் இல்லை. மிக இளைய, மிக மூத்த மாணவர்களின் சரியான வயதை அட்டவணையிலிருந்து அறிய முடியாது.'
    },
    plan: {
      en: 'Follow the textbook’s note on the empty interval. Use the lower boundary of the first nonempty interval and the upper boundary of the last nonempty interval to estimate the range.',
      ta: 'வெற்று இடைவெளி குறித்த பாடநூல் குறிப்பைப் பின்பற்றுக. மாணவர்கள் உள்ள முதல் இடைவெளியின் கீழ் எல்லையையும், மாணவர்கள் உள்ள கடைசி இடைவெளியின் மேல் எல்லையையும் கொண்டு வீச்சைத் தோராயமாகக் காண்க.'
    },
    verify: {
      en: 'The occupied intervals span from 18 to 28, a difference of 10 years. The printed span of 12 years begins at 16, including an interval with no students.',
      ta: 'மாணவர்கள் உள்ள இடைவெளிகளின் எல்லைகள் 18 முதல் 28 வரை. வேறுபாடு 10 ஆண்டுகள். அச்சிலுள்ள 12 ஆண்டுகள், மாணவர்கள் இல்லாத இடைவெளியின் தொடக்கமான 16-ஐயும் சேர்த்துக் கணக்கிடுவதால் கிடைக்கிறது.'
    },
    historicalMarks: 2,
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Identify the occupied class boundaries', ta: 'மாணவர்கள் உள்ள இடைவெளிகளின் எல்லைகளைக் கண்டறிதல்' } },
      { indexes: [1, 2], marks: 1, title: { en: 'Estimate the range from the occupied classes', ta: 'மாணவர்கள் உள்ள இடைவெளிகளிலிருந்து வீச்சை மதிப்பிடுதல்' } }
    ]
  },
  'c10-8-example-8-3': {
    understand: {
      en: 'The range is the distance between two endpoints. The right endpoint is 70.08 and the distance is 13.67. We need the left endpoint.',
      ta: 'இரு எல்லை மதிப்புகளுக்கு இடையிலான தொலைவே வீச்சு. வலப்புற எல்லை 70.08, தொலைவு 13.67. இடப்புற எல்லையைக் காண வேண்டும்.'
    },
    plan: {
      en: 'Start with the largest value. Subtract the range to move back toward the smallest value, aligning decimal places before subtracting.',
      ta: 'மிகப்பெரிய மதிப்பில் தொடங்குக. வீச்சைக் கழித்தால் மிகச்சிறிய மதிப்பு கிடைக்கும். கழிக்குமுன் தசம இடங்களை நேராக அமைக்கவும்.'
    },
    verify: {
      en: 'Adding 13.67 to 56.41 returns 70.08, so the two endpoints have the requested distance.',
      ta: '56.41 உடன் 13.67-ஐக் கூட்டினால் 70.08 கிடைக்கும். எனவே இரு எல்லைகளுக்கும் இடையிலான தொலைவு கொடுக்கப்பட்ட வீச்சுக்குச் சமம்.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Identify the known range and maximum', ta: 'தரப்பட்ட வீச்சையும் மிகப்பெரிய மதிப்பையும் குறித்தல்' } },
      { indexes: [1, 2], marks: 1, title: { en: 'Subtract and find the minimum', ta: 'கழித்து மிகச்சிறிய மதிப்பைக் காணுதல்' } }
    ]
  },
  'c10-8-ex8-4-q2-i': {
    understand: {
      en: 'This part asks for the probability that A does not occur. How often B occurs has no effect on this complement calculation.',
      ta: 'இந்த உட்பிரிவில் A நிகழாததன் நிகழ்தகவைக் காண வேண்டும். இந்நிரப்பு நிகழ்ச்சியைக் கணக்கிட B நிகழும் நிகழ்தகவு தேவையில்லை.'
    },
    plan: {
      en: 'Every outcome belongs to one of two groups, A or its complement. Subtract the probability of A from the total of 1.',
      ta: 'ஒவ்வொரு விளைவும் A அல்லது அதன் நிரப்பு நிகழ்ச்சியில் அமையும். மொத்த நிகழ்தகவு 1-இலிருந்து A-இன் நிகழ்தகவைக் கழிக்கவும்.'
    },
    verify: {
      en: 'Out of an equivalent probability mass of 100 hundredths, 42 hundredths belong to A. The remaining 58 hundredths make the total exactly 100 hundredths.',
      ta: 'நிகழ்தகவை நூறிலொரு பங்குகளாகக் கருதினால், 100 பங்குகளில் 42 பங்குகள் A-க்கு உரியவை. எஞ்சிய 58 பங்குகளுடன் சேர்த்து மொத்தம் 100 பங்குகள் ஆகும்.'
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: 'Calculate the complement of A', ta: 'A-இன் நிரப்பு நிகழ்ச்சியின் நிகழ்தகவைக் காணுதல்' } }]
  },
  'c10-8-ex8-4-q2-ii': {
    understand: {
      en: 'This part asks for the probability that B does not occur. It includes every outcome outside B, whether A occurs or not.',
      ta: 'இந்த உட்பிரிவில் B நிகழாததன் நிகழ்தகவைக் காண வேண்டும். A நிகழ்ந்தாலும் நிகழாவிட்டாலும் B-க்கு வெளியிலுள்ள அனைத்து விளைவுகளும் இதில் அடங்கும்.'
    },
    plan: {
      en: 'Subtract the probability of B from 1 because B and its complement together include all possible outcomes without any overlap.',
      ta: 'B-யும் அதன் நிரப்பு நிகழ்ச்சியும் ஒன்றுடன் ஒன்று இணையாமல் எல்லா விளைவுகளையும் உள்ளடக்கும். எனவே B-இன் நிகழ்தகவை 1-இலிருந்து கழிக்கவும்.'
    },
    verify: {
      en: 'Adding the given 0.48 and the computed 0.52 returns 1.',
      ta: 'கொடுக்கப்பட்ட 0.48-ஐயும் கணக்கிட்ட 0.52-ஐயும் கூட்டினால் 1 கிடைக்கும்.'
    },
    stages: [{ indexes: [0, 1], marks: 1, title: { en: 'Calculate the complement of B', ta: 'B-இன் நிரப்பு நிகழ்ச்சியின் நிகழ்தகவைக் காணுதல்' } }]
  },
  'c10-8-ex8-4-q2-iii': {
    understand: {
      en: '“A or B” includes the overlap. The two individual probabilities and the common probability are all given.',
      ta: '“A அல்லது B” என்பதில் இரண்டும் நிகழும் விளைவுகளும் அடங்கும். இரு தனி நிகழ்தகவுகளும் இரண்டும் நிகழ்வதன் நிகழ்தகவும் தரப்பட்டுள்ளன.'
    },
    plan: {
      en: 'Split the union into three disjoint regions: only A, only B and both. Adding the two event probabilities counts the common region twice, so subtract it once.',
      ta: 'சேர்ப்பை A மட்டும், B மட்டும், இரண்டும் என மூன்று தனித்த பகுதிகளாகப் பிரிக்கவும். இரு நிகழ்தகவுகளைக் கூட்டும்போது பொதுப்பகுதி இருமுறை சேர்கிறது. எனவே அதனை ஒருமுறை கழிக்கவும்.'
    },
    verify: {
      en: 'The three regions have probabilities 0.26, 0.32 and 0.16. They total 0.74 and leave probability 0.26 for neither event.',
      ta: 'மூன்று பகுதிகளின் நிகழ்தகவுகள் 0.26, 0.32, 0.16. அவற்றின் கூட்டுத்தொகை 0.74. இரண்டும் நிகழாததற்கான நிகழ்தகவு 0.26.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Account for the overlap', ta: 'பொதுப்பகுதியைக் கணக்கில் கொள்ளுதல்' } },
      { indexes: [1], marks: 1, title: { en: 'Substitute and find the union probability', ta: 'பிரதியிட்டுச் சேர்ப்பின் நிகழ்தகவைக் காணுதல்' } }
    ]
  },
  'c10-8-ex8-4-q3': {
    understand: {
      en: 'The events are mutually exclusive, so no outcome belongs to both. The question gives the complement of A and the probability that A or B occurs.',
      ta: 'நிகழ்ச்சிகள் ஒன்றையொன்று விலக்குபவை. எனவே எந்த விளைவும் இரண்டிலும் இடம்பெறாது. A நிகழாததன் நிகழ்தகவும் A அல்லது B நிகழ்வதன் நிகழ்தகவும் தரப்பட்டுள்ளன.'
    },
    plan: {
      en: 'Find A’s probability by subtracting its complement from 1. Since A and B have no overlap, the difference between the union and A is exactly the probability of B.',
      ta: '1-இலிருந்து A-இன் நிரப்பு நிகழ்ச்சியின் நிகழ்தகவைக் கழித்து A-இன் நிகழ்தகவைக் காண்க. A, B இரண்டிற்கும் பொதுவான விளைவுகள் இல்லாததால், சேர்ப்பின் நிகழ்தகவிலிருந்து A-இன் நிகழ்தகவைக் கழித்தால் B-இன் நிகழ்தகவு கிடைக்கும்.'
    },
    verify: {
      en: 'Partition the complement of A into B and neither event. These probabilities are 0.10 and 0.35, which sum to the given 0.45.',
      ta: 'A-இன் நிரப்பு நிகழ்ச்சியை B நிகழ்தல் மற்றும் இரண்டும் நிகழாமை எனப் பிரிக்கலாம். அவற்றின் நிகழ்தகவுகள் 0.10, 0.35. கூட்டுத்தொகை தரப்பட்ட 0.45.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Recover the probability of A', ta: 'A-இன் நிகழ்தகவைக் காணுதல்' } },
      { indexes: [1, 2], marks: 1, title: { en: 'Use the disjoint union to find B', ta: 'பொதுப்பகுதியற்ற சேர்ப்பைக் கொண்டு B-இன் நிகழ்தகவைக் காணுதல்' } }
    ]
  },
  'c10-8-ex8-4-q4': {
    understand: {
      en: 'The given 0.6 is the chance of at least one event and 0.2 is the chance of both. The requested sum contains two probabilities, one for each separate complement.',
      ta: 'தரப்பட்ட 0.6 என்பது குறைந்தது ஒரு நிகழ்ச்சி நிகழ்வதன் நிகழ்தகவு. 0.2 என்பது இரண்டும் நிகழ்வதன் நிகழ்தகவு. கேட்கப்படும் கூட்டுத்தொகையில் ஒவ்வொரு நிரப்பு நிகழ்ச்சிக்கும் ஒரு நிகழ்தகவு என இரண்டு நிகழ்தகவுகள் உள்ளன.'
    },
    plan: {
      en: 'Recover the sum of the individual event probabilities by adding the overlap back to the union. The complement rule then subtracts that sum from 2.',
      ta: 'சேர்ப்பின் நிகழ்தகவுடன் பொதுப்பகுதியின் நிகழ்தகவையும் கூட்டி இரு தனி நிகழ்தகவுகளின் கூட்டுத்தொகையைப் பெறுக. நிரப்பு விதிப்படி அந்தக் கூட்டுத்தொகையை 2-இலிருந்து கழிக்கவும்.'
    },
    verify: {
      en: 'Exactly one event occurs with probability 0.4 and neither occurs with probability 0.4. A single complement holds in the first region and both hold in the second. Their contributions sum to 0.4 plus twice 0.4, or 1.2.',
      ta: 'ஒரே ஒரு நிகழ்ச்சி மட்டும் நிகழ்வதன் நிகழ்தகவு 0.4. இரண்டும் நிகழாததன் நிகழ்தகவும் 0.4. முதல் பகுதியில் ஒரு நிரப்பு நிகழ்ச்சியும் இரண்டாம் பகுதியில் இரு நிரப்பு நிகழ்ச்சிகளும் நிகழ்கின்றன. எனவே கூட்டுத்தொகை 0.4 உடன் அதன் இருமடங்கைச் சேர்த்த 1.2.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Find the sum of the two individual probabilities', ta: 'இரு தனி நிகழ்தகவுகளின் கூட்டுத்தொகையைக் காணுதல்' } },
      { indexes: [1], marks: 1, title: { en: 'Apply the complement rule twice', ta: 'நிரப்பு விதியை இருமுறை பயன்படுத்துதல்' } }
    ]
  },
  'c10-8-ex8-4-q5': {
    understand: {
      en: 'A and B cannot occur together. “Neither” means an outcome that lies outside both events.',
      ta: 'A, B ஆகிய இரு நிகழ்ச்சிகளும் ஒரே நேரத்தில் நிகழாது. “இரண்டும் நிகழாமை” என்பது இரு நிகழ்ச்சிகளுக்கும் வெளியே உள்ள விளைவுகளைக் குறிக்கும்.'
    },
    plan: {
      en: 'Add the probabilities of these disjoint events to get the probability that at least one occurs. Subtract that result from 1 to obtain the remaining probability.',
      ta: 'ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகளின் நிகழ்தகவுகளைக் கூட்டி குறைந்தது ஒன்று நிகழ்வதன் நிகழ்தகவைக் காண்க. அதை 1-இலிருந்து கழித்தால் மீதமுள்ள நிகழ்தகவு கிடைக்கும்.'
    },
    verify: {
      en: 'The three possible regions are A only, B only and neither. Their probabilities are 0.5, 0.3 and 0.2, which together account for the entire sample space.',
      ta: 'A மட்டும், B மட்டும், இரண்டும் நிகழாமை ஆகியவை மூன்று தனித்த பகுதிகள். அவற்றின் நிகழ்தகவுகள் 0.5, 0.3, 0.2. இவை சேர்ந்தால் கூறுவெளி முழுவதையும் உள்ளடக்கும்.'
    },
    stages: [
      { indexes: [0], marks: 1, title: { en: 'Find the probability of at least one event', ta: 'குறைந்தது ஒரு நிகழ்ச்சி நிகழ்வதன் நிகழ்தகவைக் காணுதல்' } },
      { indexes: [1], marks: 1, title: { en: 'Find the probability of neither event', ta: 'இரண்டும் நிகழாததன் நிகழ்தகவைக் காணுதல்' } }
    ]
  }
};

(() => {
  'use strict';
  const mcqText = (en, ta) => ({ en, ta });
  const mcq = (understand, plan, verify, historical = false, working) => ({
    understand: mcqText(...understand),
    plan: mcqText(...plan),
    verify: mcqText(...verify),
    stages: [{ indexes: [0, 1], marks: 1 }],
    ...(historical ? { historicalMarks: 1 } : {}),
    ...(working ? { working } : {})
  });
  const mcqMath = (latex, fallback) => ({ latex, fallback, display: true });

  Object.assign(window.TriggleG10SocratesChapter8 ||= {}, {
    'c10-8-ex8-5-q1': mcq(
      ['The question asks which choice measures something other than spread. The centre of a set and the distance between its values describe different things.',
       'பரவலை அளக்காத தேர்வைக் காண வேண்டும். தரவுகளின் மையமும் அவற்றின் மதிப்புகளுக்கு இடையேயான தொலைவும் வெவ்வேறு தகவல்களைக் குறிக்கின்றன.'],
      ['Classify each choice by what it measures. Check whether it compares distances or gives a representative value around which the observations lie.',
       'ஒவ்வொரு தேர்வும் எதை அளக்கிறது என்று பாருங்கள். அது மதிப்புகளுக்கு இடையேயான தொலைவைக் காட்டுகிறதா அல்லது தரவுகளின் மைய மதிப்பைக் காட்டுகிறதா எனச் சரிபார்க்கவும்.'],
      ['The lists 4, 4 and 0, 8 both have mean 4. Their ranges are 0 and 8, and their variances are 0 and 16. The mean can stay fixed while the spread changes.',
       '4, 4 மற்றும் 0, 8 ஆகிய இரு தரவுகளின் சராசரியும் 4. அவற்றின் வீச்சுகள் 0, 8. விலக்க வர்க்கச் சராசரிகள் 0, 16. சராசரி மாறாமலே பரவல் மாறலாம்.']
    ),
    'c10-8-ex8-5-q2': mcq(
      ['The dots continue a list in which every observation equals 8. The question asks how far apart the smallest and largest observations are.',
       'புள்ளிகள் அனைத்துத் தரவு மதிப்புகளும் 8 ஆகத் தொடர்வதைக் குறிக்கின்றன. மிகச்சிறிய மதிப்புக்கும் மிகப்பெரிய மதிப்புக்கும் இடையிலான வேறுபாட்டைக் காண வேண்டும்.'],
      ['Identify both extremes before subtracting. The number of times 8 occurs does not change either extreme.',
       'கழிப்பதற்கு முன் இரு எல்லை மதிப்புகளையும் காண்க. 8 எத்தனை முறை வந்தாலும் அந்த எல்லை மதிப்புகள் மாறாது.'],
      ['All observations fall on the same point of a number line. Their distance from each other is zero. Option C is the data value itself, not its range.',
       'எண் கோட்டில் எல்லாத் தரவுகளும் ஒரே புள்ளியில் அமைகின்றன. அவற்றுக்கு இடையிலான தொலைவு பூச்சியம். (இ) என்பது தரவு மதிப்பு. வீச்சு அதன் வேறுபாடு.'], true
    ),
    'c10-8-ex8-5-q3': mcq(
      ['A deviation here is the signed difference between an observation and the arithmetic mean. We need the sum of all such differences, including the negative ones.',
       'இங்கு விலக்கம் என்பது ஒரு தரவு மதிப்பிலிருந்து கூட்டுச் சராசரியைக் கழித்துக் கிடைக்கும் குறியுடனான வேறுபாடு. குறை விலக்கங்களையும் சேர்த்து அனைத்தின் கூடுதலைக் காண வேண்டும்.'],
      ['Expand the sum of the differences. Because the same mean is subtracted for each observation, the amounts subtracted add to the original total.',
       'வேறுபாடுகளின் கூடுதலை விரித்தெழுதுக. ஒவ்வொரு தரவு மதிப்பிலிருந்தும் ஒரே சராசரி கழிக்கப்படுவதால், கழிக்கப்பட்ட அளவுகளின் கூடுதல் தொடக்கத் தரவுகளின் கூடுதலுக்குச் சமம்.'],
      ['Try 1, 2, 6. The mean is 3 and the deviations are −2, −1 and 3, which add to zero even though the data are not symmetric.',
       '1, 2, 6 என்ற தரவுகளை எடுத்துக்கொள்ளுங்கள். சராசரி 3. விலக்கங்கள் −2, −1, 3. தரவுகள் சமச்சீராக இல்லாவிட்டாலும் அவற்றின் கூடுதல் பூச்சியம்.'], true
    ),
    'c10-8-ex8-5-q4': mcq(
      ['There are 100 observations centred at 40. Their standard deviation is 3. The requested sum squares each observation before adding.',
       '100 தரவுகளின் சராசரி 40. அவற்றின் திட்டவிலக்கம் 3. ஒவ்வொரு மதிப்பையும் வர்க்கப்படுத்திப் பிறகு கூட்டிக் கிடைக்கும் தொகையைக் காண வேண்டும்.'],
      ['Square the standard deviation to recover the variance. Add the square of the mean to undo the subtraction in the direct variance formula. Multiply that mean of squares by 100.',
       'திட்டவிலக்கத்தை வர்க்கப்படுத்தி விலக்க வர்க்கச் சராசரியைப் பெறுக. நேரடிச் சூத்திரத்தில் கழிக்கப்பட்ட சராசரியின் வர்க்கத்தைக் கூட்டி வர்க்கங்களின் சராசரியைப் பெறுக. பிறகு அதை 100-ஆல் பெருக்குக.'],
      ['Check with a different derivation: expanding each value as 40 plus its deviation yields 160000 from the constant terms and 900 from the squared deviations. The cross terms sum to zero.',
       'வேறொரு முறையில் சரிபார்க்கலாம். ஒவ்வொரு மதிப்பையும் 40 உடன் அதன் விலக்கத்தைக் கூட்டி எழுதுக. வர்க்கங்களை விரித்தால் மாறாத உறுப்புகளிலிருந்து 160000, விலக்க வர்க்கங்களிலிருந்து 900 கிடைக்கும். கலப்பு உறுப்புகளின் கூடுதல் பூச்சியம்.']
    ),
    'c10-8-ex8-5-q5': mcq(
      ['The data are all integers from 1 through 20, used once each. Variance is the mean squared distance from their mean.',
       '1 முதல் 20 வரையான ஒவ்வோர் இயல் எண்ணும் ஒருமுறை இடம்பெறுகிறது. சராசரியிலிருந்து உள்ள விலக்கங்களின் வர்க்கங்களின் சராசரியே காண வேண்டிய அளவு.'],
      ['Find the mean from the sum of the first twenty integers, and the mean of the squares from the sum of their squares. Use their difference in the direct variance formula.',
       'முதல் இருபது இயல் எண்களின் கூடுதலிலிருந்து சராசரியையும், அவற்றின் வர்க்கங்களின் கூடுதலிலிருந்து வர்க்கச் சராசரியையும் காண்க. நேரடிச் சூத்திரத்தில் வர்க்கச் சராசரியிலிருந்து சராசரியின் வர்க்கத்தைக் கழிக்கவும்.'],
      ['The mean is halfway between 10 and 11. Each of the distances 0.5, 1.5, up to 9.5 occurs twice. Their squared distances add to 665, and their mean is 33.25.',
       'சராசரி 10-க்கும் 11-க்கும் இடையில் உள்ளது. 0.5, 1.5 முதல் 9.5 வரையான ஒவ்வொரு விலக்கத் தொலைவும் இருமுறை வருகிறது. அவற்றின் வர்க்கங்களின் கூடுதல் 665. அதன் சராசரி 33.25.']
    ),
    'c10-8-ex8-5-q6': mcq(
      ['The old standard deviation is 3. Multiplying each input by 5 changes the scale. The question asks for the new variance.',
       'பழைய திட்டவிலக்கம் 3. ஒவ்வொரு தரவு மதிப்பையும் 5-ஆல் பெருக்கும்போது அளவுகோல் மாறுகிறது. புதிய விலக்க வர்க்கச் சராசரியைக் காண வேண்டும்.'],
      ['The mean also becomes five times as large, so every deviation has five times its old magnitude. Squaring a deviation multiplies its contribution by 25.',
       'சராசரியும் ஐந்து மடங்காவதால், ஒவ்வொரு விலக்கத்தின் அளவும் ஐந்து மடங்காகும். விலக்கத்தை வர்க்கப்படுத்தும்போது அதன் பங்களிப்பு 25 மடங்காகும்.'],
      ['For 0 and 6, the standard deviation is 3. After scaling, the values are 0 and 30. Both are 15 from the new mean, so their squared distances average 225.',
       '0, 6 ஆகியவற்றின் திட்டவிலக்கம் 3. பெருக்கியபின் மதிப்புகள் 0, 30. புதிய சராசரியிலிருந்து இரண்டின் தொலைவும் 15. அவற்றின் விலக்க வர்க்கங்களின் சராசரி 225.'], false, {
        0: { math: mcqMath(String.raw`\sigma_1=5\sigma_0=5\times3=15`, 'σ₁ = 5σ₀ = 5 × 3 = 15') },
        1: { math: mcqMath(String.raw`\sigma_1^2=15^2=225`, 'σ₁² = 15² = 225') }
      }
    ),
    'c10-8-ex8-5-q7': mcq(
      ['The new values are built by multiplying each of three observations by 3, then adding 5 to each. The original standard deviation is p.',
       'மூன்று தரவு மதிப்புகளையும் முதலில் 3-ஆல் பெருக்கி, பின்னர் ஒவ்வொன்றுடனும் 5-ஐக் கூட்டுகிறோம். தரவுகளின் தொடக்கத் திட்டவிலக்கம் p.'],
      ['Apply the same transformation to the mean. When you subtract the new mean from each new value, the added fives cancel, and the old deviations are tripled.',
       'சராசரிக்கும் அதே மாற்றத்தைச் செய்யவும். புதிய மதிப்புகளிலிருந்து புதிய சராசரியைக் கழிக்கையில் கூட்டிய ஐந்துகள் நீங்குகின்றன. பழைய விலக்கங்கள் மூன்று மடங்காகின்றன.'],
      ['If all three inputs are equal, then p is zero, and all three output values are still equal. This rules out choices containing an added 5 or 15. For unequal values, the squared deviations grow by a factor of nine, so their square root grows by three.',
       'மூன்று உள்ளீடுகளும் சமம் எனில் p பூச்சியம். மாற்றிய பின்பும் மூன்று மதிப்புகள் சமம். எனவே 5 அல்லது 15 சேரும் தேர்வுகள் பொருந்தாது. மதிப்புகள் வேறுபட்டால் விலக்க வர்க்கங்கள் ஒன்பது மடங்காகும். அவற்றின் சராசரியின் வர்க்கமூலம் மூன்று மடங்காகும்.'], false, {
        1: { math: mcqMath(String.raw`\sigma_1=\sqrt{9p^2}=3p`, 'σ₁ = √(9p²) = 3p') }
      }
    ),
    'c10-8-ex8-5-q8': mcq(
      ['The 87.5 percent is a comparison to the mean of 4. We want the standard deviation in the same units as the mean.',
       '87.5 சதவீதம் என்பது சராசரி 4-ஐ அடிப்படையாகக் கொண்ட ஒப்பீடு. சராசரியின் அதே அலகில் திட்டவிலக்கத்தைக் காண வேண்டும்.'],
      ['Convert the percentage to the ratio 0.875, then take that proportion of 4. The mean is the base of the comparison.',
       'சதவீதத்தை 0.875 என்ற விகிதமாக மாற்றி, 4-இல் அந்தப் பங்கைக் காண்க. ஒப்பீட்டின் அடிப்படை சராசரியாகும்.'],
      ['The answer is 3.5, which is less than 4 as expected for a coefficient below 100 percent. Dividing 3.5 by 4 gives seven eighths, or 87.5 percent.',
       'மாறுபாட்டுக் கெழு 100 சதவீதத்திற்குக் குறைவாக இருப்பதால் விடை 3.5, சராசரி 4-ஐ விடக் குறைவு. 3.5-ஐ 4-ஆல் வகுத்தால் எட்டில் ஏழு பங்கு, அதாவது 87.5 சதவீதம்.']
    ),
    'c10-8-ex8-5-q9': mcq(
      ['The word “incorrect” reverses the usual choice task. The overbar means the complement of A, and the empty-set symbol means the impossible event.',
       '“தவறானது” என்ற சொல் எந்தக் கூற்று பொருந்தாது எனக் கேட்கிறது. A-ன் மேல்கோடு அதன் நிரப்பு நிகழ்ச்சியையும் வெற்றுக்கணக் குறியீடு இயலாத நிகழ்ச்சியையும் குறிக்கின்றன.'],
      ['Use the probability of the entire sample space as the upper bound. Then check the empty event and the complement using whether they contain none or all of the outcomes.',
       'முழுக் கூறுவெளியின் நிகழ்தகவையே மேல் எல்லையாகக் கொள்ளுங்கள். பின் வெற்று நிகழ்ச்சியில் எந்த விளைவும் இல்லை என்பதையும், நிகழ்ச்சியும் அதன் நிரப்பும் சேர்ந்து எல்லா விளைவுகளையும் கொண்டுள்ளன என்பதையும் பயன்படுத்துக.'],
      ['On a fair die, getting any face has probability 1 and getting no possible face has probability 0. The even and odd faces partition the outcomes and have probabilities adding to 1. These illustrate why a probability above 1 is the sole impossible statement.',
       'ஒரு சமவாய்ப்புப் பகடையில் ஏதேனும் ஒரு முகம் வருவதன் நிகழ்தகவு 1. எந்தச் சாத்தியமான முகமும் வராமையின் நிகழ்தகவு 0. இரட்டை முகங்களும் ஒற்றை முகங்களும் கூறுவெளியைப் பிரிக்கின்றன. அவற்றின் நிகழ்தகவுகளின் கூடுதல் 1. ஆகவே 1-ஐ விட அதிகமான நிகழ்தகவு சாத்தியமில்லை.'], true
    ),
    'c10-8-ex8-5-q10': mcq(
      ['Each marble is equally likely. The unknown letters count three groups of marbles. Only the red group satisfies the event.',
       'ஒவ்வொரு கூழாங்கல்லும் சமவாய்ப்பில் எடுக்கப்படுகிறது. எழுத்துக்கள் மூன்று நிறக் குழுக்களின் எண்ணிக்கைகளைக் குறிக்கின்றன. சிவப்புக் குழு மட்டுமே நிகழ்ச்சிக்குச் சாதகமானது.'],
      ['Count red marbles in the numerator and all marbles in the denominator. Exclude any choice with a blue or green count in its numerator.',
       'தொகுதியில் சிவப்புக் கூழாங்கற்களின் எண்ணிக்கையையும், பகுதியில் அனைத்துக் கூழாங்கற்களின் எண்ணிக்கையையும் எழுதுக. தொகுதியில் நீலம் அல்லது பச்சை எண்ணிக்கையைச் சேர்க்கும் தேர்வுகளை விலக்குக.'],
      ['If the jar contains at least one marble but no red marbles, the formula gives zero. If every marble is red, the numerator equals the denominator and the formula gives one.',
       'குடுவையில் குறைந்தது ஒரு கூழாங்கல் இருந்து சிவப்புக் கூழாங்கல் இல்லையெனில் சூத்திரம் பூச்சியத்தைக் கொடுக்கும். அனைத்தும் சிவப்பாக இருந்தால் தொகுதியும் பகுதியும் சமம். சூத்திரம் ஒன்றைக் கொடுக்கும்.'], true
    ),
    'c10-8-ex8-5-q12': mcq(
      ['The unknown x is the numerator of the probability of getting a job. The probability of its complementary event is already given.',
       'வேலை கிடைக்கும் நிகழ்தகவின் தொகுதி x. அதன் நிரப்பு நிகழ்ச்சியான வேலை கிடைக்காததன் நிகழ்தகவு கொடுக்கப்பட்டுள்ளது.'],
      ['Since exactly one of the two outcomes occurs, subtract the known probability from one. Then find the numerator when the denominator is three.',
       'இரு விளைவுகளில் ஒன்று கண்டிப்பாக நிகழும். எனவே கொடுக்கப்பட்ட நிகழ்தகவை ஒன்றிலிருந்து கழிக்கவும். வகுத்தெண் மூன்று எனில் அதன் தொகுதியைக் காண்க.'],
      ['Putting 1 in the numerator gives one third. With the given two thirds the total is three thirds, exactly one.',
       'தொகுதியில் 1-ஐ வைத்தால் மூன்றில் ஒரு பங்கு கிடைக்கிறது. கொடுக்கப்பட்ட மூன்றில் இரண்டு பங்குடன் கூட்டினால் மூன்றில் மூன்று பங்கு, அதாவது ஒன்று கிடைக்கிறது.'], true
    ),
    'c10-8-ex8-5-q13': mcq(
      ['There are 135 sold tickets and each ticket has the same chance of being the one winner. A ticket bought by Kamalam is favourable to her.',
       '135 சீட்டுகள் விற்கப்பட்டுள்ளன. ஒவ்வொரு சீட்டுக்கும் ஒரே வெற்றிச் சீட்டாகத் தேர்வாக சமவாய்ப்பு உள்ளது. கமலம் வாங்கிய சீட்டு அவளுக்குச் சாதகமானது.'],
      ['Her winning chance of one ninth means she owns one ticket for every nine sold, in proportion. Divide the total ticket count by 9.',
       'அவளின் வெற்றி நிகழ்தகவு ஒன்பதில் ஒரு பங்கு. அதாவது விற்கப்பட்ட சீட்டுகளில் ஒன்பதுக்கு ஒன்று என்ற விகிதத்தில் அவளிடம் சீட்டுகள் உள்ளன. மொத்த எண்ணிக்கையை 9-ஆல் வகுக்கவும்.'],
      ['Check by grouping the 135 tickets into nine groups of 15. Fifteen tickets account for one of the nine equal groups and so give the stated chance.',
       '135 சீட்டுகளை 15 சீட்டுகள் கொண்ட ஒன்பது சமக் குழுக்களாகப் பிரிக்கலாம். 15 சீட்டுகள் அந்த ஒன்பது சமக் குழுக்களில் ஒன்றாகும். ஆகவே கொடுக்கப்பட்ட நிகழ்தகவு கிடைக்கிறது.']
    ),
    'c10-8-ex8-5-q14': mcq(
      ['Preceding x means strictly earlier in the alphabet. The chosen letter can come from any of the 26 letters, but x itself does not qualify.',
       'x-க்கு முந்தைய எழுத்து என்றால் அகரவரிசையில் x-க்கு முன்னால் உள்ள எழுத்து. 26 எழுத்துகளில் எதுவும் தேர்வாகலாம். x தானே சாதகமான எழுத்து அல்ல.'],
      ['It is quicker to count the three letters not before x and subtract them from 26. Then use favourable over equally likely outcomes.',
       'x-க்கு முந்தாத மூன்று எழுத்துகளை எண்ணி அவற்றை 26-இலிருந்து கழிக்கலாம். பிறகு சாதகமான எழுத்துகளின் எண்ணிக்கையைச் சமவாய்ப்புள்ள மொத்த விளைவுகளின் எண்ணிக்கையால் வகுக்கவும்.'],
      ['Count through w to get 23. The remaining three letters give probability 3/26 for the complementary event. The two numerators add to 26.',
       'w வரை எண்ணினால் 23 கிடைக்கும். மீதமுள்ள மூன்று எழுத்துகள் தரும் நிரப்பு நிகழ்தகவு இருபத்தாறில் மூன்று பங்கு. இரு தொகுதிகளின் கூடுதல் 26.'], true
    ),
    'c10-8-ex8-5-q15': mcq(
      ['The draw is one note, regardless of its monetary value. A favourable note has either of the two stated denominations.',
       'நோட்டின் பண மதிப்பைப் பொருட்படுத்தாமல் ஒரு நோட்டு எடுக்கப்படுகிறது. குறிப்பிட்ட இரு மதிப்புகளில் ஏதாவது ஒரு மதிப்புடைய நோட்டு சாதகமானது.'],
      ['Count the notes in each favourable group. A note cannot belong to both groups, so add their counts and divide by the number of notes of all denominations.',
       'ஒவ்வொரு சாதகமான குழுவிலும் உள்ள நோட்டுகளை எண்ணுக. ஒரு நோட்டு இரு குழுக்களிலும் இருக்க முடியாது. எனவே இரு எண்ணிக்கைகளைக் கூட்டி, எல்லா மதிப்புகளிலும் உள்ள மொத்த நோட்டுகளின் எண்ணிக்கையால் வகுக்கவும்.'],
      ['The complementary event draws one of ten ₹2000 notes from fifty, a chance of one fifth. The other four fifths must be favourable.',
       'நிரப்பு நிகழ்ச்சியில் ஐம்பது நோட்டுகளில் உள்ள பத்து ₹2000 நோட்டுகளில் ஒன்று கிடைக்கும். அதன் நிகழ்தகவு ஐந்தில் ஒரு பங்கு. மீதமுள்ள ஐந்தில் நான்கு பங்கு சாதகமானது.'], true
    )
  });
})();

(() => {
  'use strict';
  const bilingual = ([en, ta]) => ({ en, ta });
  const unit = (understand, plan, verify, stageMarks) => ({
    understand: bilingual(understand), plan: bilingual(plan), verify: bilingual(verify),
    stages: stageMarks.map((marks, index) => ({ indexes: [index], marks }))
  });

  Object.assign(window.TriggleG10SocratesChapter8, {
    'c10-8-unit-q1': unit(
      ['Two counts are blank in the table. Their combined count is fixed by the total of 50. The mean of 62.8 also fixes how much those counts contribute at their two different class midpoints.',
       'அட்டவணையில் இரண்டு நிகழ்வெண்கள் விடுபட்டுள்ளன. மொத்தம் 50 என்பதால் அவற்றின் கூடுதல் தீர்மானிக்கப்படுகிறது. அவை வெவ்வேறு மைய மதிப்புகளுக்கு உரியவை. சராசரி 62.8 என்பதால் அவற்றின் பெருக்கல்களின் கூடுதலும் தீர்மானிக்கப்படுகிறது.'],
      ['Write the equation for the total count. Multiply the mean by 50 to obtain the weighted total. Remove the known contributions from both totals, then eliminate one of the unknown counts.',
       'மொத்த நிகழ்வெண்ணுக்கான சமன்பாட்டை எழுதுக. சராசரியை 50-ஆல் பெருக்கி எடையிட்ட மொத்தத்தைக் காண்க. இரு மொத்தங்களிலிருந்தும் தெரிந்த பங்களிப்புகளைக் கழித்து, ஒரு தெரியாத நிகழ்வெண்ணை நீக்குக.'],
      ['The missing 20 observations contribute 1080, so their mean is 54. This is 24 above the smaller midpoint 30, out of a gap of 40. The larger midpoint must account for 24 out of every 40 missing observations, which gives 12 out of 20. Both counts are nonnegative integers.',
       'விடுபட்ட 20 தரவுகளின் எடையிட்ட கூடுதல் 1080. எனவே அவற்றின் சராசரி 54. இது சிறிய மைய மதிப்பு 30-ஐ விட 24 அதிகம். இரு மைய மதிப்புகளின் இடைவெளி 40. எனவே விடுபட்ட 20 தரவுகளில் 12 பெரிய மைய மதிப்புக்கு உரியவை. இரு நிகழ்வெண்களும் குறையற்ற முழு எண்கள்.'],
      [1, 1, 2, 1]
    ),
    'c10-8-unit-q2': unit(
      ['The table counts circles in five diameter classes. You do not know the individual diameters, so use each class midpoint for the diameters in that class.',
       'ஐந்து விட்டப் பிரிவுகளில் உள்ள வட்டங்களின் எண்ணிக்கைகளை அட்டவணை தருகிறது. தனித்தனி விட்டங்கள் தெரியாததால் ஒவ்வொரு பிரிவிலும் உள்ள விட்டங்களுக்கு அதன் மைய மதிப்பைப் பயன்படுத்துக.'],
      ['The midpoints are equally spaced at intervals of 4 mm. Use 42.5 mm as a reference so the coded deviations are small integers. Weight each deviation and its square by the corresponding frequency.',
       'மைய மதிப்புகளுக்கு இடையில் 4 மி.மீ. என்ற சம இடைவெளி உள்ளது. 42.5 மி.மீ. என்பதை ஊகச் சராசரியாகத் தேர்ந்தெடுத்தால் படி விலக்கங்கள் சிறிய முழு எண்களாக அமையும். ஒவ்வொரு விலக்கத்தையும் அதன் வர்க்கத்தையும் உரிய நிகழ்வெண்ணால் பெருக்குக.'],
      ['The weighted mean of the midpoints is 43.5 mm. Measure the distances from 43.5 directly, square and weight them, and you get a total of 3084 square millimetres. Divide by 100 and take the positive square root to obtain the same standard deviation.',
       'மைய மதிப்புகளின் எடையிட்ட சராசரி 43.5 மி.மீ. அதிலிருந்து ஒவ்வொரு மைய மதிப்பின் விலக்கத்தை நேரடியாகக் காண்க. அவற்றை வர்க்கப்படுத்தி உரிய நிகழ்வெண்ணால் பெருக்கிக் கூட்டினால் 3084 சதுர மி.மீ. கிடைக்கிறது. அதை 100-ஆல் வகுத்து மிகை வர்க்கமூலம் எடுத்தால் அதே திட்டவிலக்கம் கிடைக்கும்.'],
      [1, 2, 2]
    ),
    'c10-8-unit-q3': unit(
      ['The first multiple of k occurs twice and the next five multiples occur once each. Their variance is 160. The condition that k is positive selects one square root.',
       'k-இன் முதல் மடங்கு இருமுறையும், அடுத்த ஐந்து மடங்குகள் தலா ஒருமுறையும் வருகின்றன. அவற்றின் விலக்க வர்க்கச் சராசரி 160. k மிகை முழு என்ற நிபந்தனை எந்த வர்க்கமூலத்தை எடுக்க வேண்டும் என்று தீர்மானிக்கிறது.'],
      ['Factor k out of each observation. Multiplying observations by k multiplies the variance by k squared. You can therefore compute the variance of the integer coefficients first and then solve for k.',
       'ஒவ்வொரு தரவு மதிப்பிலிருந்தும் k-ஐப் பொதுக்காரணியாகப் பிரிக்கவும். மதிப்புகளை k-ஆல் பெருக்கினால் விலக்க வர்க்கச் சராசரி k-இன் வர்க்க மடங்காகும். எனவே முதலில் முழு எண் கெழுக்களின் விலக்க வர்க்கச் சராசரியைக் கண்டு, பின்னர் k-ஐக் காணலாம்.'],
      ['At k = 7 the mean is 22. The seven deviations are −15, −15, −8, −1, 6, 13 and 20. Their squared deviations total 1120, which gives variance 160 when divided by seven.',
       'k = 7 எனில் சராசரி 22. ஏழு விலக்கங்கள் −15, −15, −8, −1, 6, 13, 20. அவற்றின் வர்க்கங்களின் கூடுதல் 1120. ஏழால் வகுத்தால் விலக்க வர்க்கச் சராசரி 160 கிடைக்கிறது.'],
      [2, 2, 1]
    ),
    'c10-8-unit-q4': unit(
      ['The given 5 is a standard deviation in degrees Celsius. The requested quantity is a variance in squared degrees Fahrenheit.',
       'கொடுக்கப்பட்ட 5 என்பது செல்சியஸ் அலகிலான திட்டவிலக்கம். காண வேண்டியது ஃபாரன்ஹீட் அலகின் வர்க்கத்தில் உள்ள விலக்க வர்க்கச் சராசரி.'],
      ['Compare the transformed observations with the transformed mean. The constant 32 cancels, but a difference of one degree Celsius grows to nine fifths of a degree Fahrenheit.',
       'மாற்றப்பட்ட தரவுகளை மாற்றப்பட்ட சராசரியோடு ஒப்பிடுக. மாறிலி 32 நீங்குகிறது. ஆனால் ஒரு செல்சியஸ் பாகை வேறுபாடு ஐந்தில் ஒன்பது ஃபாரன்ஹீட் பாகை வேறுபாடாகிறது.'],
      ['For example, 0 °C and 10 °C are each 5 °C from their mean. Their Fahrenheit readings are 32 and 50, each 9 °F from the new mean of 41. The mean of the two squared differences is 81 in squared Fahrenheit degrees.',
       'எடுத்துக்காட்டாக 0 °C, 10 °C ஆகிய இரண்டும் அவற்றின் சராசரியிலிருந்து 5 °C தொலைவில் உள்ளன. அவற்றின் ஃபாரன்ஹீட் அளவுகள் 32, 50. புதிய சராசரி 41-லிருந்து இரண்டின் தொலைவும் 9 °F. அந்த இரு விலக்க வர்க்கங்களின் சராசரி 81 ஃபாரன்ஹீட் பாகை வர்க்கம்.'],
      [1, 1]
    ),
    'c10-8-unit-q5': unit(
      ['The given sums describe how far each observation is from 5. The true mean can differ from 5, so do not treat 43 as the sum of squares about the true mean.',
       'கொடுக்கப்பட்ட கூடுதல்கள் ஒவ்வொரு தரவு மதிப்புக்கும் 5-க்கும் இடையிலான விலக்கங்களைப் பற்றியவை. உண்மையான சராசரி 5-லிருந்து மாறலாம். எனவே 43-ஐ உண்மையான சராசரியைச் சுற்றிய விலக்க வர்க்கங்களின் கூடுதலாக எடுத்துக்கொள்ளக்கூடாது.'],
      ['Find the mean of the shifted values first, then add back 5. Use the mean of their squares minus the square of their mean to get the variance. Adding back 5 changes the mean by 5 while leaving the variance unchanged.',
       'மாற்றப்பட்ட மதிப்புகளின் சராசரியை முதலில் கண்டு, அதனுடன் மீண்டும் 5-ஐக் கூட்டுக. மாற்றப்பட்ட மதிப்புகளின் வர்க்கச் சராசரியிலிருந்து அவற்றின் சராசரியின் வர்க்கத்தைக் கழித்து விலக்க வர்க்கச் சராசரியைக் காண்க. 5-ஐ மீண்டும் கூட்டினால் சராசரி 5 அதிகரிக்கும். பரவல் மாறாது.'],
      ['One list of 18 deviations with the stated totals contains 5, −4, 1, 1 and fourteen zeros. Adding 5 to each gives observations with total 93 and sum of squares 523. Direct calculation from those two totals gives the same mean and variance.',
       'கொடுக்கப்பட்ட நிபந்தனைகளை நிறைவேற்றும் 18 விலக்கங்களாக 5, −4, 1, 1 மற்றும் பதினான்கு பூச்சியங்களை எடுத்துக்கொள்ளலாம். ஒவ்வொன்றுடனும் 5-ஐக் கூட்டினால் தரவுகளின் கூடுதல் 93, அவற்றின் வர்க்கங்களின் கூடுதல் 523. இவ்விரு கூடுதல்களையும் கொண்டு நேரடியாகக் கணக்கிட்டாலும் அதே சராசரியும் விலக்க வர்க்கச் சராசரியும் கிடைக்கும்.'],
      [1, 2, 1]
    ),
    'c10-8-unit-q6': unit(
      ['The two rows each give prices from five places. The means are different, so compare the variation relative to each city’s own mean.',
       'இரு நிரைகளும் தலா ஐந்து இடங்களில் உள்ள விலைகளைக் கொடுக்கின்றன. சராசரிகள் வேறுபடுவதால் ஒவ்வொரு நகரத்திலும் அதன் சொந்தச் சராசரியை அடிப்படையாகக் கொண்டு மாறுபாட்டை ஒப்பிடுக.'],
      ['For each city, calculate the mean, then the standard deviation. Divide the standard deviation by its city’s mean and express the result as a percentage. The smaller percentage indicates more stable prices.',
       'ஒவ்வொரு நகரத்திற்கும் சராசரியையும் பின்னர் திட்டவிலக்கத்தையும் காண்க. அந்தத் திட்டவிலக்கத்தை அந்த நகரத்தின் சராசரியால் வகுத்துச் சதவீதமாக எழுதுக. சிறிய சதவீதம் அதிக நிலைத்தன்மையைக் குறிக்கிறது.'],
      ['Before rounding, compare the squared ratios. The variance divided by the mean squared is 0.015 for city A and more than 0.06 for city B. Both ratios are positive, so the order is unchanged when taking square roots.',
       'தோராயமாக்குவதற்கு முன் விகிதங்களின் வர்க்கங்களை ஒப்பிடுக. விலக்க வர்க்கச் சராசரியைச் சராசரியின் வர்க்கத்தால் வகுத்தால் A நகரத்திற்கு 0.015, B நகரத்திற்கு 0.06-ஐ விட அதிகம் கிடைக்கும். இரண்டும் மிகை என்பதால் வர்க்கமூலம் எடுத்தாலும் வரிசை மாறாது.'],
      [1, 2, 2]
    ),
    'c10-8-unit-q7': unit(
      ['The extreme values are unknown. The range gives their difference, and the coefficient compares that difference with their sum.',
       'இரு எல்லை மதிப்புகளும் தெரியவில்லை. வீச்சு அவற்றின் வித்தியாசத்தைக் கொடுக்கிறது. வீச்சுக்கெழு அவற்றின் வித்தியாசத்தை அவற்றின் கூடுதலுடன் ஒப்பிடுகிறது.'],
      ['Use the known difference as the numerator of the coefficient to solve for the sum. The resulting sum and difference determine the two extremes.',
       'வீச்சுக்கெழுவின் தொகுதியாகத் தெரிந்த வித்தியாசத்தை வைத்து, அவற்றின் கூடுதலைக் காண்க. இந்தக் கூடுதலும் வித்தியாசமும் இரு எல்லை மதிப்புகளைத் தீர்மானிக்கின்றன.'],
      ['The two values are 10 on either side of their midpoint 50. Their difference is 20 and their sum is 100. The difference is one fifth of the sum, which is the given coefficient 0.2.',
       'இரு மதிப்புகளும் நடுமதிப்பு 50-க்கு இருபுறமும் 10 தொலைவில் உள்ளன. அவற்றின் வித்தியாசம் 20, கூடுதல் 100. கூடுதலில் ஐந்தில் ஒரு பங்கே வித்தியாசம். அதுவே கொடுக்கப்பட்ட 0.2 என்ற வீச்சுக்கெழு.'],
      [1, 1]
    ),
    'c10-8-unit-q8': unit(
      ['Each throw gives an ordered pair of faces. The problem includes every pair that satisfies the product condition, the difference condition or both.',
       'ஒவ்வொரு முறை பகடைகளை உருட்டும்போதும் இரு முக மதிப்புகள் கொண்ட வரிசைச் சோடி கிடைக்கிறது. பெருக்கல் நிபந்தனை, வித்தியாச நிபந்தனை அல்லது இரண்டையும் நிறைவேற்றும் சோடிகள் தேவை.'],
      ['List the ordered factor pairs of 6 that fit on dice. Separately list the pairs five apart. Combine those lists, counting a pair that appears in both only once.',
       'பகடையில் வரக்கூடிய 6-இன் வரிசைக் காரணி சோடிகளை எழுதுக. ஐந்து வித்தியாசம் உள்ள சோடிகளைத் தனியாக எழுதுக. இரு பட்டியல்களையும் சேர்த்து, இரண்டிலும் வரும் சோடியை ஒருமுறை மட்டும் எண்ணுக.'],
      ['The pairs five apart are the two ways to roll 1 and 6. They already have product 6. The only extra pairs satisfying either condition are the two ways to roll 2 and 3. This gives four out of 36 outcomes.',
       'வித்தியாசம் ஐந்து எனில் 1, 6 ஆகிய முகங்கள் இரு வரிசைகளில் வரும். அவற்றின் பெருக்கல் ஏற்கெனவே 6. கூடுதலாக 2, 3 ஆகிய முகங்கள் வரும் இரு வரிசைகள் மட்டுமே பொருந்துகின்றன. 36 விளைவுகளில் நான்கு சாதகமானவை.'],
      [1, 1, 1]
    ),
    'c10-8-unit-q9': unit(
      ['At least one girl includes families with exactly one girl and families with two girls. For the textbook model, treat each birth as independent and the two outcomes as equally likely.',
       'குறைந்தது ஒரு பெண் குழந்தை என்பதில் ஒரு பெண் குழந்தை மட்டும் உள்ள குடும்பமும் இரு பெண் குழந்தைகள் உள்ள குடும்பமும் அடங்கும். பாடநூல் மாதிரியில் பிறப்புகள் சாராதவை என்றும் இரு விளைவுகள் சமவாய்ப்புடையவை என்றும் கொள்க.'],
      ['Use birth order to form four equally likely pairs. Count the complement first, since there is exactly one pair with no girls.',
       'பிறப்பு வரிசையில் நான்கு சமவாய்ப்புச் சோடிகளை உருவாக்குக. பெண் குழந்தை இல்லாத ஒரே சோடி உள்ளதால் நிரப்பு நிகழ்ச்சியை முதலில் எண்ணுக.'],
      ['Count the favourable outcomes directly: girl then boy, boy then girl, and two girls. Exactly one girl occurs in two birth orders. Two girls occur in one birth order.',
       'நேரடியாக எண்ணினால் முதலில் பெண் பின்னர் ஆண், முதலில் ஆண் பின்னர் பெண், இரண்டு பெண் குழந்தைகள் என மூன்று சாதகமான சோடிகள் உள்ளன. அவற்றில் இரண்டு சோடிகளில் தலா ஒரு பெண் குழந்தையும் மூன்றாவது சோடியில் இரு பெண் குழந்தைகளும் உள்ளன.'],
      [1, 1]
    ),
    'c10-8-unit-q10': unit(
      ['The bag has five white balls and an unknown number of black balls. Draw one uniformly, so both colour probabilities have the same denominator.',
       'பையில் ஐந்து வெள்ளைப் பந்துகளும் தெரியாத எண்ணிக்கையிலான கருப்புப் பந்துகளும் உள்ளன. ஒரு பந்தைச் சமவாய்ப்பில் எடுப்பதால் இரு நிறங்களின் நிகழ்தகவுகளுக்கும் ஒரே பகுதி இருக்கும்.'],
      ['Write each probability as the count of that colour divided by the total. Equate the black probability with twice the white probability, then cancel the common positive denominator.',
       'அந்த நிறத்தின் எண்ணிக்கையை மொத்தத்தால் வகுத்து அதன் நிகழ்தகவை எழுதுக. கருப்புப் பந்துக்கான நிகழ்தகவை வெள்ளைப் பந்துக்கான நிகழ்தகவின் இரு மடங்குடன் சமப்படுத்தி, இருபுறமும் உள்ள ஒரே மிகைப் பகுதியை நீக்குக.'],
      ['The proposed ten black balls and five white balls give 15 outcomes. The chances are two thirds and one third respectively. The first is twice the second and they add to one.',
       'கிடைத்த பத்து கருப்புப் பந்துகளும் ஐந்து வெள்ளைப் பந்துகளும் மொத்தம் 15 விளைவுகளைத் தருகின்றன. அவற்றின் நிகழ்தகவுகள் முறையே மூன்றில் இரண்டு பங்கும் மூன்றில் ஒரு பங்கும் ஆகும். முதலாவது இரண்டாவதன் இரு மடங்கு. அவற்றின் கூடுதல் ஒன்று.'],
      [1, 1]
    ),
    'c10-8-unit-q11': unit(
      ['We know the chances of passing both subjects, passing neither and passing English. Passing Tamil includes those who pass Tamil alone and those who pass both.',
       'இரு பாடங்களிலும் தேர்ச்சி, ஒன்றிலும் தேர்ச்சி இல்லை, ஆங்கிலத்தில் தேர்ச்சி ஆகியவற்றின் நிகழ்தகவுகள் தெரியும். தமிழில் மட்டும் தேர்ச்சி பெறுபவர்களும் இரண்டிலும் தேர்ச்சி பெறுபவர்களும் தமிழில் தேர்ச்சி பெறும் நிகழ்ச்சியில் அடங்குவர்.'],
      ['Take the complement of passing neither to obtain the chance of passing at least one subject. Use the overlap of English and Tamil in the addition theorem to recover the Tamil probability.',
       'ஒன்றிலும் தேர்ச்சி பெறாததன் நிரப்பைக் கொண்டு குறைந்தது ஒரு பாடத்தில் தேர்ச்சி பெறும் நிகழ்தகவைக் காண்க. ஆங்கிலம் மற்றும் தமிழ் நிகழ்ச்சிகளின் வெட்டைக் கூட்டல் தேற்றத்தில் பயன்படுத்தித் தமிழில் தேர்ச்சி பெறும் நிகழ்தகவைக் காண்க.'],
      ['Imagine 100 outcomes with these proportions. Fifty pass both and ten pass neither. Of the 75 English passes, 25 pass only English. That leaves 15 passing only Tamil. The 50 both passes plus these 15 give 65 Tamil passes out of 100.',
       'இவ்விகிதங்களின்படி 100 விளைவுகளைக் கற்பனை செய்யுங்கள். ஐம்பது பேர் இரண்டிலும் தேர்ச்சி பெறுகின்றனர். பத்துப் பேர் ஒன்றிலும் தேர்ச்சி பெறவில்லை. ஆங்கிலத்தில் தேர்ச்சி பெற்ற 75 பேரில் 25 பேர் ஆங்கிலத்தில் மட்டும் தேர்ச்சி பெறுகின்றனர். மீதமுள்ள 15 பேர் தமிழில் மட்டும் தேர்ச்சி பெறுகின்றனர். இரண்டிலும் தேர்ச்சி பெற்ற 50 பேருடன் சேர்த்தால் 100-இல் 65 பேர் தமிழில் தேர்ச்சி பெறுகின்றனர்.'],
      [1, 1]
    )
  });
})();
