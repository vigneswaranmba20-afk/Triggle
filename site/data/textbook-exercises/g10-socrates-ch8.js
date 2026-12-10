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

(() => {
  'use strict';
  const bilingual = ([en, ta]) => ({ en, ta });
  const probability = (understand, plan, verify, stageMarks, historicalMarks) => ({
    understand: bilingual(understand), plan: bilingual(plan), verify: bilingual(verify),
    stages: stageMarks.map((marks, index) => ({ indexes: [index], marks })),
    ...(historicalMarks ? { historicalMarks } : {})
  });

  Object.assign(window.TriggleG10SocratesChapter8, {
    'c10-8-ex8-4-q6': probability(
      ['A pair records the first die before the second. A roll qualifies if the first value is even, if the two values add to eight, or if both conditions hold.',
       'வரிசைச் சோடியில் முதல் பகடையின் மதிப்பு முன்னால் வரும். முதல் மதிப்பு இரட்டைப்படையாக இருந்தாலோ, இரு மதிப்புகளின் கூடுதல் எட்டாக இருந்தாலோ, இரு நிபந்தனைகளும் நிறைவேறினாலோ அந்தச் சோடி பொருந்தும்.'],
      ['In the outcome grid, shade the three even rows. Mark the cells whose entries sum to eight. The rows and marked cells can overlap, so count any cell meeting both conditions once.',
       'விளைவு அட்டவணையில் மூன்று இரட்டைப்படை வரிசைகளுக்கு நிறமிடுக. மதிப்புகளின் கூடுதல் எட்டாகும் கட்டங்களைக் குறிக்கவும். இருவகைக் குறிகளும் உள்ள கட்டங்களை ஒருமுறை மட்டும் எண்ணுக.'],
      ['The even rows contribute 18 outcomes. In the remaining odd rows, only first values 3 and 5 can pair with a second value to make eight. This adds two outcomes, giving 20 out of 36.',
       'இரட்டைப்படை வரிசைகளில் 18 விளைவுகள் உள்ளன. மீதமுள்ள ஒற்றைப்படை வரிசைகளில் 3, 5 ஆகிய முதல் மதிப்புகளுக்கு மட்டுமே எட்டுக் கூடுதல் தரும் இரண்டாம் மதிப்பு உண்டு. மேலும் இரண்டு விளைவுகள் கிடைப்பதால் 36-இல் 20 சாதகமானவை.'],
      [1, 2, 2], 5
    ),
    'c10-8-ex8-4-q7': probability(
      ['The cards are the consecutive odd numbers from 3 through 37. A card qualifies if its number is a multiple of 7 or is prime. The number 7 satisfies both conditions.',
       'அட்டைகளில் 3 முதல் 37 வரையான அடுத்தடுத்த ஒற்றைப்படை எண்கள் உள்ளன. ஓர் எண் 7-ன் மடங்காகவோ பகா எண்ணாகவோ இருந்தால் அதன் அட்டை பொருந்தும். 7 இரு நிபந்தனைகளையும் நிறைவேற்றுகிறது.'],
      ['Count the cards from the first value, last value and step size. Test primality by looking for small divisors. Add the two event counts, removing the repeated 7.',
       'முதல் எண், கடைசி எண், பொதுவித்தியாசம் ஆகியவற்றிலிருந்து அட்டைகளின் எண்ணிக்கையைக் காண்க. சிறிய காரணிகளைக் கொண்டு பகா எண்களைக் கண்டறிக. இரு நிகழ்ச்சிகளின் எண்ணிக்கைகளைக் கூட்டி, இருமுறை வந்த 7-ஐ ஒருமுறை கழிக்கவும்.'],
      ['The only cards failing both conditions are 9, 15, 25, 27 and 33. All five are composite and none is divisible by 7. Removing them leaves 13 of the 18 cards.',
       'இரு நிபந்தனைகளுக்கும் பொருந்தாத அட்டைகள் 9, 15, 25, 27, 33 மட்டுமே. ஐந்தும் பகு எண்கள். எதுவும் 7-ஆல் வகுபடாது. அவற்றை நீக்கினால் 18 அட்டைகளில் 13 கிடைக்கும்.'],
      [1, 1, 1]
    ),
    'c10-8-ex8-4-q8': probability(
      ['There are three coins. At most two tails means zero, one or two tails. At least two heads means two or three heads.',
       'மூன்று நாணயங்கள் உள்ளன. அதிகபட்சம் இரு பூக்கள் என்றால் பூச்சியம், ஒன்று அல்லது இரண்டு பூக்கள். குறைந்தபட்சம் இரு தலைகள் என்றால் இரண்டு அல்லது மூன்று தலைகள்.'],
      ['Each coin shows either a head or a tail. An outcome with at least two heads already has fewer than two tails. Counting the larger event is enough.',
       'ஒவ்வொரு நாணயத்திலும் தலை அல்லது பூ கிடைக்கும். குறைந்தபட்சம் இரு தலைகள் வந்தால் அதிகபட்சம் ஒரு பூ மட்டுமே இருக்க முடியும். அதனால் பெரிய நிகழ்ச்சியை மட்டும் எண்ணினால் போதும்.'],
      ['It is easier to count the excluded outcome: all three tails. For independent fair coins this has probability one eighth, so the required probability is seven eighths.',
       'விலக்கப்படும் விளைவை எண்ணுவது எளிது. அது மூன்று பூக்களும் வருவது மட்டுமே. சாராத சீரான நாணயங்களுக்கு அதன் நிகழ்தகவு எட்டில் ஒன்று. எனவே வேண்டிய நிகழ்தகவு எட்டில் ஏழு.'],
      [1, 1, 1]
    ),
    'c10-8-ex8-4-q9': probability(
      ['The plumbing figure refers to not getting that contract. At least one refers to getting either contract or both. We need the overlap of the two successful outcomes.',
       'குழாய்கள் பொருத்தும் ஒப்பந்தத்திற்குக் கொடுக்கப்பட்ட மதிப்பு அது கிடைக்காததற்குரியது. குறைந்தது ஒன்று என்பது ஏதேனும் ஓர் ஒப்பந்தமோ இரண்டுமோ கிடைப்பதைக் குறிக்கும். இரு ஒப்பந்தங்களும் கிடைப்பதற்கான நிகழ்தகவைக் காண வேண்டும்.'],
      ['Convert the plumbing complement into a success probability. The sum of the two success probabilities counts the overlap twice. Subtract the probability of at least one success to leave the overlap.',
       'குழாய்கள் பொருத்தும் ஒப்பந்தம் கிடைக்காத நிகழ்தகவிலிருந்து அது கிடைக்கும் நிகழ்தகவைக் காண்க. இரு வெற்றிகளின் நிகழ்தகவுகளைக் கூட்டினால் வெட்டு இருமுறை எண்ணப்படும். அதிலிருந்து குறைந்தது ஒரு வெற்றியின் நிகழ்தகவைக் கழித்தால் வெட்டின் நிகழ்தகவு கிடைக்கும்.'],
      ['On a common denominator of 280, the both, electrification-only, plumbing-only and neither counts are 73, 95, 32 and 80. All are nonnegative, they add to 280, and the first three account for 200 out of 280.',
       'பொது பகுதி 280-இல், இரண்டு ஒப்பந்தங்களும், மின்சாரம் மட்டும், குழாய்ப் பணி மட்டும், இரண்டுமில்லை என்ற பகுதிகளின் தொகுதிகள் முறையே 73, 95, 32, 80. அனைத்தும் குறையற்றவை. கூடுதல் 280. முதல் மூன்று பகுதிகளின் கூடுதல் 200.'],
      [1, 1, 1]
    ),
    'c10-8-ex8-4-q10': probability(
      ['The town has 8000 residents. The two groups are females and residents older than 50. The 30 percent refers to the group of 3000 females.',
       'நகரத்தில் 8000 பேர் உள்ளனர். பெண்களும் 50 வயதிற்கு மேற்பட்டவர்களும் இரு தொகுதிகள். 30 சதவீதம் என்பது 3000 பெண்களை அடிப்படையாகக் கொண்டது.'],
      ['First compute how many women are already included in the older group. Then count all women and add only the older residents who have yet to be counted.',
       'வயதானோர் தொகுதியில் ஏற்கெனவே உள்ள பெண்களின் எண்ணிக்கையை முதலில் காண்க. பின் எல்லாப் பெண்களையும் எண்ணி, இதுவரை எண்ணப்படாத 50 வயதிற்கு மேற்பட்டவர்களை மட்டும் அதனுடன் கூட்டுக.'],
      ['The 1300 older residents include 900 women and 400 others. Add the 400 to all 3000 women to get 3400 qualifying residents. The remaining 4600 residents are outside both groups.',
       '50 வயதிற்கு மேற்பட்ட 1300 பேரில் 900 பெண்களும் 400 மற்றவர்களும் உள்ளனர். 3000 பெண்களுடன் 400-ஐக் கூட்டினால் 3400 பேர் பொருந்துகின்றனர். மீதமுள்ள 4600 பேர் இரு தொகுதிகளுக்கும் வெளியே உள்ளனர்.'],
      [1, 1, 1]
    ),
    'c10-8-ex8-4-q11': probability(
      ['The three conditions form a union. Two consecutive heads means there is a pair of heads next to each other. Three heads in a row also contains such a pair.',
       'மூன்று நிபந்தனைகளின் சேர்ப்பைக் காண வேண்டும். அடுத்தடுத்து இரண்டு தலைகள் என்றால் அருகருகே தலை வரும் ஒரு சோடி இருக்க வேண்டும். அடுத்தடுத்து மூன்று தலைகள் வந்தாலும் அத்தகைய சோடி உள்ளது.'],
      ['Start with the event that at least one tail appears. Its complement is the one all-heads sequence. Check whether that sequence satisfies either of the other conditions.',
       'குறைந்தபட்சம் ஒரு பூ வரும் நிகழ்ச்சியிலிருந்து தொடங்குக. அதன் நிரப்பு மூன்று தலைகளும் வரும் ஒரே வரிசை. அது மற்ற இரு நிபந்தனைகளில் ஏதேனும் ஒன்றைப் பூர்த்தி செய்கிறதா என்று பாருங்கள்.'],
      ['Every sequence either contains a tail or consists entirely of heads. In the second case the first two tosses already give consecutive heads. The complement has no outcomes, so the union has probability one.',
       'ஒவ்வொரு வரிசையிலும் குறைந்தது ஒரு பூ இருக்கும் அல்லது அனைத்தும் தலைகளாக இருக்கும். இரண்டாம் நிலையில் முதல் இரு சுண்டல்களே அடுத்தடுத்த தலைகளைத் தருகின்றன. நிரப்பில் எந்த விளைவும் இல்லை என்பதால் சேர்ப்பின் நிகழ்தகவு ஒன்று.'],
      [1, 1, 1]
    ),
    'c10-8-ex8-4-q12': probability(
      ['Three event probabilities are in the ratio 1 to 2 to 3. The problem also gives their three pairwise overlaps, their common overlap and the probability of at least one event.',
       'மூன்று நிகழ்ச்சிகளின் நிகழ்தகவுகள் 1, 2, 3 என்ற விகிதத்தில் உள்ளன. இரண்டிரண்டு நிகழ்ச்சிகளின் வெட்டுகள், மொத்தப் பொது வெட்டு மற்றும் குறைந்தது ஒரு நிகழ்ச்சி நிகழும் நிகழ்தகவு ஆகியவையும் கொடுக்கப்பட்டுள்ளன.'],
      ['Represent the three probabilities by one unknown and its two multiples. Inclusion–exclusion counts a pairwise-only overlap twice in the first sum, while the triple overlap is counted three times and then subtracted three times. Add the triple overlap back so it is counted once.',
       'மூன்று நிகழ்தகவுகளையும் ஒரு தெரியாத மதிப்பாலும் அதன் இரு மடங்குகளாலும் எழுதுக. முதல் கூடுதலில் இரண்டுக்கு மட்டும் பொதுவான பகுதி இருமுறை எண்ணப்படுகிறது. முப்பொது வெட்டு மூன்றுமுறை எண்ணப்பட்டு மூன்றுமுறை கழிக்கப்படுகிறது. அதை ஒருமுறை எண்ண மீண்டும் கூட்டுக.'],
      ['Use 240 as a common denominator. The numerators for A-only, B-only and C-only are 1, 26 and 91. For the AB-only, BC-only and AC-only pairs, they are 24, 44 and 14. The triple intersection contributes 16. These seven parts sum to 216, and the remaining 24 are outside the union.',
       '240-ஐப் பொது பகுதியாகப் பயன்படுத்துக. A மட்டும், B மட்டும், C மட்டும் ஆகிய பகுதிகளின் தொகுதிகள் 1, 26, 91. AB மட்டும், BC மட்டும், AC மட்டும் ஆகிய பகுதிகளின் தொகுதிகள் 24, 44, 14. முப்பொது வெட்டின் தொகுதி 16. ஏழு பகுதிகளின் கூடுதல் 216. மீதமுள்ள 24 சேர்ப்பிற்கு வெளியே உள்ளது.'],
      [1, 1, 2, 1]
    ),
    'c10-8-ex8-4-q13': probability(
      ['The ratio gives boys the first 20 numbers and girls the last 15 numbers. We need all even numbers, plus any odd numbers that meet the condition for their group.',
       'விகிதப்படி முதல் 20 வரிசை எண்கள் மாணவர்களுக்கும் கடைசி 15 எண்கள் மாணவிகளுக்கும் உரியவை. அனைத்து இரட்டைப்படை எண்களும் பொருந்தும். மீதமுள்ள ஒற்றைப்படை எண்களில் தங்கள் தொகுதிக்குரிய நிபந்தனையை நிறைவேற்றுபவையும் பொருந்தும்.'],
      ['Count the even numbers in one pass. Then inspect just the odds. The boys’ qualifying odds are prime, and the girls’ qualifying odds are composite. These sets cannot overlap the even numbers or each other.',
       'இரட்டைப்படை எண்களை முதலில் எண்ணுக. பிறகு ஒற்றைப்படை எண்களை மட்டும் பார்க்கவும். மாணவர்களுக்குப் பகா எண்களும் மாணவிகளுக்குப் பகு எண்களும் பொருந்தும். அவை இரட்டைப்படை எண்களுடன் அல்லது ஒன்றுடன் ஒன்று பொதுவானவை அல்ல.'],
      ['Only six numbers fail: 1, 9 and 15 from the first group, and 23, 29 and 31 from the second. The number 1 is not prime, and the last three are prime rather than composite. Removing these six leaves 29 favourable outcomes.',
       'ஆறு எண்கள் மட்டுமே பொருந்தாது. முதல் தொகுதியில் 1, 9, 15. இரண்டாம் தொகுதியில் 23, 29, 31. 1 பகா எண் அல்ல. கடைசி மூன்றும் பகா எண்கள் என்பதால் பகு எண் நிபந்தனைக்குப் பொருந்தாது. ஆறை நீக்கினால் 29 சாதகமான விளைவுகள் உள்ளன.'],
      [1, 1, 1]
    )
  });
})();

(() => {
  'use strict';
  const bilingual = ([en, ta]) => ({ en, ta });
  const record = (understand, plan, verify, stages, historicalMarks) => ({
    understand: bilingual(understand), plan: bilingual(plan), verify: bilingual(verify),
    stages: stages.map(([marks, ...indexes]) => ({ indexes, marks })),
    ...(historicalMarks ? { historicalMarks } : {})
  });

  const spread = (
    understand, plan, { centre, count, sum, squares, unitEn, unitTa, result }
  ) => record(
    understand,
    plan,
    [
      `An independent calculation measures deviations from ${centre}. Over all ${count} observations, the deviation sum is ${sum} and the squared-deviation sum is ${squares}. Divide the second sum by ${count} and subtract the square of the mean deviation. Taking the square root gives about ${result} ${unitEn}.`,
      `தனிச் சரிபார்ப்புக்கு ${centre}-இலிருந்து விலக்கங்களைக் காண்க. ${count} தரவுகளுக்கும் விலக்கங்களின் கூடுதல் ${sum}. அவற்றின் வர்க்கங்களின் கூடுதல் ${squares}. இரண்டாம் கூடுதலை ${count}-ஆல் வகுத்து, சராசரி விலக்கத்தின் வர்க்கத்தைக் கழிக்கவும். வர்க்கமூலம் எடுத்தால் தோராயமாக ${result} ${unitTa} கிடைக்கும்.`
    ],
    [[1, 0, 1], [2, 2, 3, 4], [2, 5, 6]]
  );

  Object.assign(window.TriggleG10SocratesChapter8, {
    'c10-8-ex8-1-q1-i': record(
      ['The eight values are not in order. The range is the absolute spread between the two extreme values. The coefficient of range compares the same spread with the sum of the extremes.',
       'எட்டு மதிப்புகளும் வரிசைப்படுத்தப்படவில்லை. மிகப்பெரிய மற்றும் மிகச்சிறிய மதிப்புகளின் வித்தியாசமே வீச்சு. அந்த வித்தியாசத்தை இரு மதிப்புகளின் கூடுதலுடன் ஒப்பிடுவது வீச்சுக்கெழு.'],
      ['Find the smallest and largest values by comparing every entry. Use their difference for the range, then divide by their sum to obtain the coefficient.',
       'எல்லா மதிப்புகளையும் ஒப்பிட்டு மிகச்சிறிய, மிகப்பெரிய மதிப்புகளைக் காண்க. அவற்றின் வித்தியாசமே வீச்சு. அதை அவற்றின் கூடுதலால் வகுத்து வீச்சுக்கெழுவைப் பெறுக.'],
      ['The first and fourth entries, 63 and 125, bound every value in the list. Starting at 63 and adding the proposed range of 62 returns 125. The spread is about one third of the sum 188.',
       'பட்டியலின் முதல் மதிப்பு 63, நான்காம் மதிப்பு 125. மற்ற மதிப்புகள் இவற்றுக்கு இடையில் உள்ளன. 63 உடன் வீச்சு 62-ஐக் கூட்டினால் 125 கிடைக்கும். வீச்சு 188 என்ற கூடுதலில் சுமார் மூன்றில் ஒரு பங்கு.'],
      [[1, 0, 1], [1, 2]], 2
    ),
    'c10-8-ex8-1-q1-ii': record(
      ['These six values have tenths. The relative spread uses the same maximum and minimum as the range. Keep the decimal values until the division is set up.',
       'இந்த ஆறு மதிப்புகளும் பத்தில் ஓர் இடம் வரை கொடுக்கப்பட்டுள்ளன. வீச்சுக்கும் வீச்சுக்கெழுவுக்கும் ஒரே மிகப்பெரிய, மிகச்சிறிய மதிப்புகளைப் பயன்படுத்த வேண்டும். வகுத்தலை அமைக்கும் வரை தசம மதிப்புகளை அப்படியே வைத்திருக்கவும்.'],
      ['Subtract the smaller extreme from the larger one. For the coefficient, divide that difference by the sum of the two extremes. Multiplying numerator and denominator by ten removes decimals from the fraction.',
       'மிகப்பெரிய மதிப்பிலிருந்து மிகச்சிறிய மதிப்பைக் கழிக்கவும். வீச்சுக்கெழுவுக்கு அந்த வித்தியாசத்தை இரு மதிப்புகளின் கூடுதலால் வகுக்கவும். தொகுதியையும் பகுதியையும் பத்தால் பெருக்கினால் பின்னத்திலுள்ள தசமங்கள் நீங்கும்.'],
      ['In tenths, the extremes are 136 and 614. Their difference is 478 tenths and their sum is 750 tenths. This gives a range of 47.8 and the same coefficient after dividing both integers by two.',
       'பத்தில் ஒரு பங்கு என்ற அலகில் எல்லை மதிப்புகள் 136, 614. அவற்றின் வித்தியாசம் 478 பத்திலொரு பங்குகள், கூடுதல் 750 பத்திலொரு பங்குகள். எனவே வீச்சு 47.8. இரு முழு எண்களையும் இரண்டால் வகுத்தால் அதே வீச்சுக்கெழுப் பின்னம் கிடைக்கும்.'],
      [[1, 0, 1], [1, 2]]
    ),
    'c10-8-ex8-1-q2': record(
      ['The smallest value is 13.4. The range 36.8 measures the upward distance from that value to the largest value.',
       'மிகச்சிறிய மதிப்பு 13.4. மிகச்சிறிய மதிப்பிலிருந்து மிகப்பெரிய மதிப்பு வரையிலான தொலைவு 36.8. அதுவே வீச்சு.'],
      ['Write the range as the largest value minus the smallest. Then add the minimum to each side to isolate the unknown maximum.',
       'வீச்சை மிகப்பெரிய மதிப்பிலிருந்து மிகச்சிறிய மதிப்பைக் கழித்த மதிப்பாக எழுதுக. இரு பக்கங்களுடனும் மிகச்சிறிய மதிப்பைக் கூட்டி தெரியாத மிகப்பெரிய மதிப்பைத் தனியே காண்க.'],
      ['Count in tenths. Moving 368 tenths from 134 tenths reaches 502 tenths. Subtracting 13.4 from 50.2 recovers the given range of 36.8.',
       'பத்தில் ஒரு பங்கு என்ற அலகில் 134-இலிருந்து 368 முன்னேறினால் 502 கிடைக்கும். 50.2-லிருந்து 13.4-ஐக் கழித்தால் கொடுக்கப்பட்ட வீச்சு 36.8 கிடைக்கிறது.'],
      [[1, 0, 1], [1, 2]], 2
    ),
    'c10-8-ex8-1-q3': record(
      ['The table gives groups of incomes and their frequencies. The individual incomes are unknown, so the textbook’s grouped-data range uses the outside endpoints of the occupied classes.',
       'அட்டவணை வருமானப் பிரிவுகளையும் அவற்றின் நிகழ்வெண்களையும் தருகிறது. தனித்தனி வருமானங்கள் தெரியாததால், இப்பாடநூல் முறையில் தரவுள்ள பிரிவுகளின் வெளி எல்லைகளைக் கொண்டு வீச்சைக் காண வேண்டும்.'],
      ['Locate the first and last occupied classes. Use the lower boundary of the first and the upper boundary of the last. Frequencies tell which classes are occupied.',
       'நிகழ்வெண் உள்ள முதல், கடைசிப் பிரிவுகளைக் காண்க. முதல் பிரிவின் கீழ் எல்லையையும் கடைசிப் பிரிவின் மேல் எல்லையையும் பயன்படுத்துக. எந்தப் பிரிவுகளில் தரவுகள் உள்ளன என்பதை நிகழ்வெண்கள் தெரிவிக்கின்றன.'],
      ['There are five consecutive intervals of width 50 between the outside endpoints. Five widths give 250. Subtracting worker counts would compare frequencies rather than incomes.',
       'வெளி எல்லைகளுக்கிடையில் 50 அகலம் கொண்ட ஐந்து அடுத்தடுத்த இடைவெளிகள் உள்ளன. ஐந்து அகலங்களின் கூடுதல் 250. ஊழியர் எண்ணிக்கைகளைக் கழித்தால் வருமானங்களுக்கு பதில் நிகழ்வெண்களை ஒப்பிட்டதாகிவிடும்.'],
      [[1, 0, 1], [1, 2, 3]]
    ),
    'c10-8-ex8-1-q4': record(
      ['Use the eight observed counts of completed pages. The assigned 60 pages describe the target. The requested standard deviation measures variation among the eight actual counts.',
       'முடித்த பக்கங்களின் எட்டு எண்ணிக்கைகளையே பயன்படுத்துக. கொடுக்கப்பட்ட 60 பக்கங்கள் இலக்கு. வேண்டிய திட்டவிலக்கம், எட்டு உண்மையான எண்ணிக்கைகள் எவ்வாறு மாறுபடுகின்றன என்பதைக் காட்டுகிறது.'],
      ['Calculate the mean and mean of the squared counts. The direct variance formula subtracts the square of the mean. Take the positive square root to express the result in pages.',
       'சராசரியையும் எண்ணிக்கைகளின் வர்க்கச் சராசரியையும் காண்க. நேரடி விலக்க வர்க்கச் சராசரிச் சூத்திரத்தில் சராசரியின் வர்க்கத்தைக் கழிக்கவும். பக்கங்கள் என்ற அலகில் விடையைப் பெற மிகை வர்க்கமூலத்தை எடுக்கவும்.'],
      ['Subtracting 34 from each of the eight counts gives deviations whose sum is 3 and whose squares sum to 45. Correcting for the mean deviation gives the same variance, 351 over 64.',
       'எட்டு எண்ணிக்கைகளிலிருந்தும் 34-ஐக் கழிக்கும்போது விலக்கங்களின் கூடுதல் 3, அவற்றின் வர்க்கங்களின் கூடுதல் 45. சராசரி விலக்கத்திற்காகத் திருத்தினால் அதே 351-ஐ 64-ஆல் வகுத்த விலக்க வர்க்கச் சராசரி கிடைக்கும்.'],
      [[1, 0, 1], [1, 2], [2, 3], [1, 4, 5]], 5
    ),
    'c10-8-ex8-1-q6': record(
      ['A conventional twelve-hour striking clock repeats its pattern twice in a full day. The first answer counts all strikes. The standard deviation describes the 24 hourly counts.',
       'பன்னிரண்டு மணி முறையிலான கடிகாரம் ஒரு நாளில் அதே ஒலி வரிசையை இருமுறை எழுப்பும். முதலில் எல்லா ஒலிகளின் மொத்தத்தைக் காண வேண்டும். திட்டவிலக்கம் 24 மணி நேரங்களுக்குரிய ஒலி எண்ணிக்கைகளின் பரவலைக் காட்டுகிறது.'],
      ['Sum the integers from 1 to 12 and double the total for the full day. Duplicating every observation doubles the data count, total and squared total, so the mean and the variance stay equal to those of one cycle.',
       '1 முதல் 12 வரை கூட்டி, ஒரு நாளுக்கான மொத்தத்தைப் பெற இரட்டிப்பாக்குக. ஒவ்வொரு மதிப்பும் இருமுறை வருவதால் எண்ணிக்கை, கூடுதல், வர்க்கக் கூடுதல் ஆகியவை இரட்டிப்பாகின்றன. எனவே சராசரியும் விலக்க வர்க்கச் சராசரியும் ஒரு சுற்றின் மதிப்புகளுக்குச் சமமாகவே இருக்கும்.'],
      ['Pair the hourly counts 1 and 12, 2 and 11, and so on. Each of the six pairs contributes 13 strikes per cycle. For the variance, the distances from 6.5 range from 0.5 to 5.5, each occurring twice per cycle. Squaring and averaging gives 143 over 12.',
       'மணிநேர ஒலி எண்ணிக்கைகளாக 1, 12 மற்றும் 2, 11 எனச் சோடி அமைக்கவும். ஆறு சோடிகளிலும் தலா 13 ஒலிகள். விலக்க வர்க்கச் சராசரிக்காக 6.5-லிருந்து உள்ள தொலைவுகளைப் பாருங்கள். 0.5 முதல் 5.5 வரை ஒவ்வொரு தொலைவும் ஒரு சுற்றில் இருமுறை வருகிறது. வர்க்கப்படுத்திச் சராசரி எடுத்தால் 143-ஐ 12-ஆல் வகுத்த மதிப்பு கிடைக்கும்.'],
      [[1, 0, 1], [1, 2, 3], [2, 4, 5]]
    ),
    'c10-8-ex8-1-q7': record(
      ['The list is every integer from 1 to 21, once each. Standard deviation is the square root of the mean squared deviation from their mean.',
       '1 முதல் 21 வரையான ஒவ்வொரு இயல் எண்ணும் ஒருமுறை இடம்பெறுகிறது. சராசரியிலிருந்து உள்ள விலக்கங்களின் வர்க்கச் சராசரியின் வர்க்கமூலம் திட்டவிலக்கம்.'],
      ['The values pair around their mean 11. Compute either the squared total first or the sum of the squared distances from 11. Both yield the population variance when used with the proper formula.',
       'மதிப்புகள் சராசரி 11-க்கு இருபுறமாகச் சோடிகளாக அமைகின்றன. முதலில் மதிப்புகளின் வர்க்கக் கூடுதலையோ, அல்லது 11-லிருந்து உள்ள விலக்கங்களின் வர்க்கக் கூடுதலையோ காணலாம். உரிய சூத்திரத்தைப் பயன்படுத்தினால் இரண்டும் ஒரே விலக்க வர்க்கச் சராசரியைக் கொடுக்கும்.'],
      ['Relative to 11, there is one zero deviation and two distances of each size 1 through 10. Their squared deviations total 770. Dividing by 21 gives 110 over 3, which agrees with the displayed variance.',
       '11-ஐப் பொறுத்து ஒரு பூச்சிய விலக்கமும், 1 முதல் 10 வரையிலான ஒவ்வொரு தொலைவும் இருமுறையும் கிடைக்கின்றன. அவற்றின் வர்க்கங்களின் கூடுதல் 770. 21-ஆல் வகுத்தால் காட்டப்பட்ட விலக்க வர்க்கச் சராசரியான 110-ஐ 3-ஆல் வகுத்த மதிப்பு கிடைக்கும்.'],
      [[1, 0, 1, 2], [1, 3, 4, 5]], 2
    ),
    'c10-8-ex8-1-q8': record(
      ['Every value is moved five units downward. Standard deviation measures the distance of values from their own mean, which also moves.',
       'ஒவ்வொரு மதிப்பும் ஐந்து அலகுகள் குறைக்கப்படுகிறது. திட்டவிலக்கம் மதிப்புகள் அவற்றின் சராசரியிலிருந்து எவ்வளவு விலகியுள்ளன என்பதைக் காட்டுகிறது. சராசரியும் மாறுகிறது.'],
      ['Subtract five from the old mean to obtain the new mean. Write the new deviation explicitly. The two subtractions of five cancel, so each squared deviation is unchanged.',
       'புதிய சராசரியைப் பெற பழைய சராசரியிலிருந்து ஐந்தைக் கழிக்கவும். புதிய விலக்கத்தை எழுதினால் இரு ஐந்துகளும் நீங்குகின்றன. எனவே ஒவ்வொரு விலக்கத்தின் வர்க்கமும் மாறாது.'],
      ['Take two values 0 and 9. Each lies 4.5 from their mean. After subtracting five, the values are −5 and 4, each 4.5 from the new mean of −0.5. This illustrates the general cancellation.',
       '0, 9 என்ற மதிப்புகளை எடுத்துக்கொள்ளுங்கள். இரண்டும் சராசரியிலிருந்து 4.5 தொலைவில் உள்ளன. ஐந்தைக் கழித்தால் −5, 4 கிடைக்கும். புதிய சராசரி −0.5-லிருந்து இரண்டும் 4.5 தொலைவில் உள்ளன. இதுவே பொதுவான நீக்கத்தை விளக்குகிறது.'],
      [[1, 0, 1, 2], [1, 3, 4]]
    ),
    'c10-8-ex8-1-q9': record(
      ['The old standard deviation is 3.6. Every value is divided by 3. We need the new standard deviation and its square, the new variance.',
       'பழைய திட்டவிலக்கம் 3.6. ஒவ்வொரு மதிப்பும் 3-ஆல் வகுக்கப்படுகிறது. புதிய திட்டவிலக்கத்தையும் அதன் வர்க்கமான புதிய விலக்க வர்க்கச் சராசரியையும் காண வேண்டும்.'],
      ['The mean is divided by three as well. Thus each signed deviation is one third of its original value. The squared deviations become one ninth as large.',
       'சராசரியும் மூன்றால் வகுக்கப்படுகிறது. எனவே ஒவ்வொரு குறியுடனான விலக்கமும் அதன் தொடக்க மதிப்பில் மூன்றில் ஒரு பங்காகிறது. விலக்க வர்க்கங்கள் ஒன்பதில் ஒரு பங்காகின்றன.'],
      ['A pair of values 0 and 7.2 has standard deviation 3.6. Scaling gives 0 and 2.4, each 1.2 from the new mean. Their variance is 1.44, which agrees with the scale-factor calculation.',
       '0, 7.2 ஆகிய இரு மதிப்புகளின் திட்டவிலக்கம் 3.6. மூன்றால் வகுத்தால் 0, 2.4 கிடைக்கும். இரண்டும் புதிய சராசரியிலிருந்து 1.2 தொலைவில் உள்ளன. அவற்றின் விலக்க வர்க்கச் சராசரி 1.44. இது மடங்கு மாற்றக் கணக்குடன் பொருந்துகிறது.'],
      [[1, 0], [1, 1, 2, 3]]
    ),
    'c10-8-ex8-1-q10': spread(
      ['The rainfall readings are exact values in millimetres. Each reading occurs as many times as the corresponding place count. The five districts are context. The observations are the recorded places.',
       'மழையளவுகள் மில்லிமீட்டரில் தரப்பட்ட தனி மதிப்புகள். ஒவ்வொரு மதிப்பும் அதற்குரிய இடங்களின் எண்ணிக்கை அளவு மீண்டும் வருகிறது. ஐந்து மாவட்டங்கள் பின்னணி. தரவாகக் கணக்கிடப்படுபவை மழையளவு பதிவான இடங்கள்.'],
      ['Use the place counts as weights. Compute the rainfall total and the squared-rainfall total across every place, then apply the direct variance formula.',
       'இடங்களின் எண்ணிக்கைகளை எடைகளாகப் பயன்படுத்துக. எல்லா இடங்களுக்கும் மழையளவுகளின் கூடுதலையும் அவற்றின் வர்க்கக் கூடுதலையும் காண்க. பின் நேரடி விலக்க வர்க்கச் சராசரிச் சூத்திரத்தைப் பயன்படுத்துக.'],
      { centre: 55, count: 40, sum: 40, squares: 2450, unitEn: 'mm', unitTa: 'மி.மீ.', result: '7.76' }
    ),
    'c10-8-ex8-1-q11': spread(
      ['Ages are grouped into ten-year intervals. The frequency is the number of affected people in each age group. The calculation estimates the spread of their ages from the grouped data.',
       'வயதுகள் பத்தாண்டு இடைவெளிகளாகத் தொகுக்கப்பட்டுள்ளன. ஒவ்வொரு வயதுப் பிரிவிலும் பாதிக்கப்பட்டவர்களின் எண்ணிக்கையே நிகழ்வெண். இத்தொகுக்கப்பட்ட தரவிலிருந்து அவர்களின் வயதுப் பரவலை மதிப்பிட வேண்டும்.'],
      ['Represent an age group by its midpoint, such as 35 for the 30–40 group. Count each midpoint as many times as its frequency when finding the weighted mean and variance.',
       'ஒரு வயதுப் பிரிவை அதன் மைய மதிப்பால் குறிக்கவும். எடுத்துக்காட்டாக, 30–40 பிரிவுக்கு 35. எடையிட்ட சராசரியும் விலக்க வர்க்கச் சராசரியும் காணும்போது ஒவ்வொரு மைய மதிப்பையும் அதன் நிகழ்வெண் அளவு எண்ணுக.'],
      { centre: 35, count: 65, sum: 30, squares: 13900, unitEn: 'years', unitTa: 'ஆண்டுகள்', result: '14.6' }
    ),
    'c10-8-ex8-1-q12': spread(
      ['The table groups the plate diameters in centimetres. Individual measurements inside each class are unavailable. The midpoint represents the plates in that class.',
       'தட்டுகளின் விட்டங்களைச் சென்டிமீட்டர் பிரிவுகளாக அட்டவணை தருகிறது. பிரிவுக்குள் உள்ள தனிப்பட்ட அளவுகள் தெரியாது. அப்பிரிவிலுள்ள தட்டுகளை அதன் மைய மதிப்பு குறிக்கிறது.'],
      ['Average each pair of class endpoints. Notice that 21 and 24 give 22.5, so retain the half centimetre. Weight the midpoint and its square by the number of plates in that class.',
       'ஒவ்வொரு பிரிவின் இரு எல்லைகளின் சராசரியைக் காண்க. 21, 24 ஆகியவை 22.5 தருவதால் அரை சென்டிமீட்டரைத் தக்கவைக்கவும். மைய மதிப்பையும் அதன் வர்க்கத்தையும் அப்பிரிவிலுள்ள தட்டுகளின் எண்ணிக்கையால் பெருக்குக.'],
      { centre: '30.5', count: 84, sum: 20, squares: 3024, unitEn: 'cm', unitTa: 'செ.மீ.', result: '6' }
    ),
    'c10-8-ex8-1-q13': spread(
      ['The race times are grouped. The frequency row gives the 50 students, and the time row gives class endpoints in seconds.',
       'பந்தய நேரங்கள் பிரிவுகளாகக் கொடுக்கப்பட்டுள்ளன. நிகழ்வெண் நிரை 50 மாணவர்களின் எண்ணிக்கையையும், நேர நிரை வினாடிகளில் பிரிவு எல்லைகளையும் தருகிறது.'],
      ['Replace each time class by its midpoint. For example, the 10.5–11.5 class contributes seventeen observations represented by 11 seconds. Average the squared values with the same frequencies as the original times.',
       'ஒவ்வொரு நேரப் பிரிவையும் அதன் மைய மதிப்பால் குறிக்கவும். எடுத்துக்காட்டாக 10.5–11.5 பிரிவின் பதினேழு மாணவர்களுக்கும் 11 வினாடிகள் என்று எடுத்துக்கொள்ளலாம். நேரங்களுக்குரிய அதே நிகழ்வெண்களைப் பயன்படுத்தி வர்க்கச் சராசரியைக் காண்க.'],
      { centre: 11, count: 50, sum: 8, squares: 78, unitEn: 'seconds', unitTa: 'வினாடிகள்', result: '1.24' }
    ),
    'c10-8-ex8-1-q14': record(
      ['The first mean and standard deviation were calculated from two wrong entries. Replace the entered values 40 and 27 with 45 and 72. The number of candidates stays 100.',
       'முதல் சராசரியும் திட்டவிலக்கமும் இரு தவறான பதிவுகளைப் பயன்படுத்திக் கணக்கிடப்பட்டன. பதியப்பட்ட 40, 27 ஆகியவற்றுக்கு பதிலாக 45, 72 ஆகியவற்றைச் சேர்க்க வேண்டும். மாணவர் எண்ணிக்கை 100 ஆகவே இருக்கும்.'],
      ['Recover the original total from the mean. Recover the original square total from the variance and mean. Replace the wrong contributions in each total separately, then recompute both measures.',
       'சராசரியிலிருந்து தொடக்கக் கூடுதலைக் காண்க. விலக்க வர்க்கச் சராசரியையும் சராசரியையும் பயன்படுத்தித் தொடக்க வர்க்கக் கூடுதலைக் காண்க. இரண்டிலும் தவறான பங்களிப்புகளைத் தனித்தனியாக மாற்றி இரு அளவுகளையும் மீண்டும் கணக்கிடுக.'],
      ['Use 60 as a reference. The old deviations sum to zero and their squares to 22500. Replacing the two entries makes the deviation sum 50 and the squared-deviation sum 21380. The mean deviation is 0.5, so subtract its square from 213.8 to verify variance 213.55.',
       '60-ஐக் குறிப்பு மதிப்பாகக் கொள்க. பழைய விலக்கங்களின் கூடுதல் பூச்சியம், வர்க்கங்களின் கூடுதல் 22500. இரு பதிவுகளை மாற்றிய பின் விலக்கங்களின் கூடுதல் 50, வர்க்கங்களின் கூடுதல் 21380. சராசரி விலக்கம் 0.5. அதன் வர்க்கத்தை 213.8-லிருந்து கழித்தால் விலக்க வர்க்கச் சராசரி 213.55 கிடைக்கும்.'],
      [[2, 0, 1, 2], [2, 3, 4], [1, 5, 6]]
    ),
    'c10-8-ex8-1-q15': record(
      ['The mean gives the total of all seven observations. The variance supplies a second condition through the total of their squares. Five observations are known.',
       'ஏழு தரவுகளின் சராசரியிலிருந்து மொத்தக் கூடுதல் கிடைக்கிறது. விலக்க வர்க்கச் சராசரி அவற்றின் வர்க்கக் கூடுதல் மூலம் இரண்டாவது நிபந்தனையைக் கொடுக்கிறது. ஐந்து தரவு மதிப்புகள் தெரியும்.'],
      ['Subtract the known contributions from the overall sum and square sum. The square of the unknowns’ sum gives their product once their square sum is removed. Use their sum and product to identify the two roots.',
       'மொத்தக் கூடுதலிலிருந்தும் வர்க்கக் கூடுதலிலிருந்தும் தெரிந்த பங்களிப்புகளைக் கழிக்கவும். தெரியாத இரு மதிப்புகளின் கூடுதலின் வர்க்கத்திலிருந்து அவற்றின் வர்க்கக் கூடுதலைக் கழித்து பெருக்கலைக் காண்க. கூடுதல் மற்றும் பெருக்கலிலிருந்து இரண்டு மூலங்களைக் காண்க.'],
      ['Measure deviations from the given mean 8. The five known deviations add to 2, so the other two must add to −2. Their squares must total 4. The two deviations −2 and 0 meet both requirements and correspond to observations 6 and 8.',
       'சராசரி 8-லிருந்து விலக்கங்களைக் காண்க. தெரிந்த ஐந்து விலக்கங்களின் கூடுதல் 2. மற்ற இரு விலக்கங்களின் கூடுதல் −2 ஆக வேண்டும். அவற்றின் வர்க்கக் கூடுதல் 4 ஆக வேண்டும். −2, 0 என்ற விலக்கங்கள் இரு நிபந்தனைகளையும் நிறைவேற்றுகின்றன. அவற்றுக்குரிய தரவு மதிப்புகள் 6, 8 ஆகும்.'],
      [[1, 0, 1], [1, 2, 3], [2, 4, 5], [1, 6]]
    )
  });
})();

(() => {
  'use strict';
  const both = ([en, ta]) => ({ en, ta });
  const variation = (understand, plan, verify, stages, historicalMarks) => ({
    understand: both(understand), plan: both(plan), verify: both(verify),
    stages: stages.map(([marks, ...indexes]) => ({ indexes, marks })),
    ...(historicalMarks ? { historicalMarks } : {})
  });

  Object.assign(window.TriggleG10SocratesChapter8, {
    'c10-8-ex8-2-q1': variation(
      ['The standard deviation 6.5 is a measure of absolute spread. The coefficient of variation asks what percentage of the mean 12.5 that spread represents.',
       'திட்டவிலக்கம் 6.5 என்பது தரவின் பரவல் அளவு. மாறுபாட்டுக் கெழு அந்தப் பரவல் 12.5 என்ற சராசரியில் எத்தனை சதவீதம் எனக் கேட்கிறது.'],
      ['Use the mean as the denominator and the standard deviation as the numerator. Multiply that ratio by 100 to express it as a percentage.',
       'சராசரியைப் பகுதியாகவும் திட்டவிலக்கத்தைத் தொகுதியாகவும் எழுதுக. விகிதத்தைச் சதவீதமாக்க 100-ஆல் பெருக்கவும்.'],
      ['Half of 12.5 is 6.25, so the requested ratio must be just over one half. Two percent of 12.5 is 0.25. Combining the two pieces gives 6.5, verifying 52 percent.',
       '12.5-இன் பாதி 6.25. எனவே வேண்டிய விகிதம் பாதியைச் சற்றே விட அதிகமாக இருக்க வேண்டும். 12.5-இன் இரண்டு சதவீதம் 0.25. இரண்டையும் கூட்டினால் 6.5 கிடைக்கிறது. இதனால் 52 சதவீதம் சரிபார்க்கப்படுகிறது.'],
      [[1, 0, 1], [1, 2, 3, 4]], 2
    ),
    'c10-8-ex8-2-q2': variation(
      ['The standard deviation is 1.2. A coefficient of 25.6 means 1.2 is 25.6 percent of the unknown mean.',
       'திட்டவிலக்கம் 1.2. மாறுபாட்டுக் கெழு 25.6 என்றால் தெரியாத சராசரியில் 25.6 சதவீதம் 1.2 ஆகும்.'],
      ['Write the percentage as the decimal 0.256. Multiplying the mean by this decimal would produce the given standard deviation. Divide 1.2 by the decimal to reverse that operation.',
       'சதவீதத்தை 0.256 என்ற தசமமாக எழுதுக. சராசரியை அந்தத் தசமத்தால் பெருக்கினால் கொடுக்கப்பட்ட திட்டவிலக்கம் கிடைக்கும். மாறாக 1.2-ஐ அந்தத் தசமத்தால் வகுத்தால் சராசரி கிடைக்கும்.'],
      ['The mean should be a little less than four times 1.2 because 25.6 percent is slightly more than a quarter. The answer 4.6875 is less than 4.8, and multiplying it by 0.256 gives exactly 1.2.',
       '25.6 சதவீதம் கால்பங்கை விடச் சற்று அதிகம். அதனால் சராசரி 1.2-இன் நான்கு மடங்கை விடச் சற்றுக் குறைவாக இருக்கும். 4.6875 என்பது 4.8-ஐ விடக் குறைவு. அதை 0.256-ஆல் பெருக்கினால் சரியாக 1.2 கிடைக்கிறது.'],
      [[1, 0, 1, 2], [1, 3, 4, 5]]
    ),
    'c10-8-ex8-2-q3': variation(
      ['The given coefficient, 48 percent, tells us how large the unknown standard deviation is relative to the mean of 15.',
       'கொடுக்கப்பட்ட மாறுபாட்டுக் கெழு 48 சதவீதம். தெரியாத திட்டவிலக்கம் 15 என்ற சராசரியில் எவ்வளவு பங்கு என்பதை அது காட்டுகிறது.'],
      ['Take 48 hundredths of the mean. This one step reverses the division by the mean in the coefficient formula.',
       'சராசரியில் நூறில் 48 பங்கைக் காண்க. மாறுபாட்டுக் கெழுச் சூத்திரத்தில் சராசரியால் வகுப்பதற்கு இது எதிர்ச் செயல்.'],
      ['Half of 15 is 7.5, and two percent of 15 is 0.3. Subtract 0.3 from 7.5 to get 7.2. This confirms the result independently of the rearrangement.',
       '15-இன் பாதி 7.5. அதன் இரண்டு சதவீதம் 0.3. 7.5-லிருந்து 0.3-ஐக் கழித்தால் 7.2 கிடைக்கும். இவ்வாறு சூத்திரத்தை மாற்றாமலேயே விடையைச் சரிபார்க்கலாம்.'],
      [[1, 0, 1, 2], [1, 3, 4, 5]]
    ),
    'c10-8-ex8-2-q4': variation(
      ['The five observations are summarised by their mean and square total. The symbol Σ means add over all five entries. The standard deviation must be found before its size can be compared with the mean.',
       'ஐந்து தரவுகளை அவற்றின் சராசரியும் வர்க்கக் கூடுதலும் சுருக்கமாகக் காட்டுகின்றன. Σ குறி ஐந்து மதிப்புகளையும் கூட்டுவதைக் குறிக்கும். திட்டவிலக்கத்தைக் கண்ட பின்பே அதைச் சராசரியுடன் ஒப்பிட முடியும்.'],
      ['Divide the square total by five to get the mean of squares. Subtract the square of the mean to obtain the variance. Take its square root and divide by the mean for the coefficient.',
       'வர்க்கங்களின் கூடுதலை ஐந்தால் வகுத்து வர்க்கச் சராசரியைக் காண்க. அதிலிருந்து சராசரியின் வர்க்கத்தைக் கழித்து விலக்க வர்க்கச் சராசரியைப் பெறுக. அதன் வர்க்கமூலத்தைச் சராசரியால் வகுத்து மாறுபாட்டுக் கெழுவைக் காண்க.'],
      ['The total of the observations is 30. Expanding the squares of the deviations from 6 gives 765 minus 12 times 30 plus 5 times 36, or 585. Its mean is 117. The square root exceeds 6, so a coefficient above 100 percent is reasonable.',
       'தரவு மதிப்புகளின் கூடுதல் 30. 6-லிருந்து உள்ள விலக்கங்களின் வர்க்கங்களை விரித்தால் 765-லிருந்து 12 மடங்கு 30-ஐக் கழித்து, 5 மடங்கு 36-ஐக் கூட்ட வேண்டும். இதனால் 585 கிடைக்கும். அதன் சராசரி 117. வர்க்கமூலம் 6-ஐ விட அதிகம் என்பதால் மாறுபாட்டுக் கெழு 100 சதவீதத்தை விட அதிகமாக இருப்பது பொருத்தமானது.'],
      [[1, 0, 1], [1, 2], [1, 3, 4]]
    ),
    'c10-8-ex8-2-q5': variation(
      ['All six numbers belong to one data set. We need the spread as a percentage of their mean, so both the mean and standard deviation must be computed.',
       'ஆறு எண்களும் ஒரே தரவுத் தொகுப்பைச் சேர்ந்தவை. சராசரியின் சதவீதமாகப் பரவலைக் காண வேண்டும். எனவே சராசரியும் திட்டவிலக்கமும் இரண்டையும் கணக்கிட வேண்டும்.'],
      ['First average the six values. Deviations from the mean are small integers here, which makes the sum of their squares convenient. Use the resulting standard deviation in the coefficient formula.',
       'முதலில் ஆறு மதிப்புகளின் சராசரியைக் காண்க. இங்கு சராசரியிலிருந்து உள்ள விலக்கங்கள் சிறிய முழு எண்கள். அவற்றின் வர்க்கக் கூடுதலை எளிதாகக் காணலாம். கிடைக்கும் திட்டவிலக்கத்தை மாறுபாட்டுக் கெழுச் சூத்திரத்தில் பயன்படுத்துக.'],
      ['Directly squaring and adding the original six values gives 5512. Dividing by six and subtracting the square of 30 gives 112 over 6 for the variance. The spread is about 4.32, or a little more than fourteen percent of 30.',
       'தொடக்க ஆறு மதிப்புகளையும் நேரடியாக வர்க்கப்படுத்திக் கூட்டினால் 5512. ஆறால் வகுத்து 30-இன் வர்க்கத்தைக் கழித்தால் விலக்க வர்க்கச் சராசரி 112-ஐ 6-ஆல் வகுத்த மதிப்பு. பரவல் சுமார் 4.32. அது 30-இன் பதினான்கு சதவீதத்தை விடச் சற்று அதிகம்.'],
      [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], 5
    ),
    'c10-8-ex8-2-q6': variation(
      ['There are eight times in minutes. The mean and standard deviation both have minutes as their unit. In their ratio the units cancel, and the result is reported as a percent.',
       'எட்டு நேரங்கள் நிமிடங்களில் கொடுக்கப்பட்டுள்ளன. சராசரிக்கும் திட்டவிலக்கத்திற்கும் நிமிடமே அலகு. இவற்றின் விகிதத்தில் அலகுகள் நீங்குகின்றன. விடை சதவீதமாகக் கூறப்படுகிறது.'],
      ['Find the mean and variance from the eight entries. In the percentage computation, retain the square root until the final rounding. Also show the textbook convention, which rounds the standard deviation first.',
       'எட்டு மதிப்புகளிலிருந்து சராசரியையும் விலக்க வர்க்கச் சராசரியையும் காண்க. சதவீதத்தைக் கணக்கிடும்போது இறுதித் தோராயமாக்கல் வரை வர்க்கமூலத்தின் துல்லியத்தைத் தக்கவைக்கவும். திட்டவிலக்கத்தை முதலில் தோராயமாக்கும் பாடநூல் முறையையும் காட்டவும்.'],
      ['The exact variance is 20.5 and the exact mean is 45. A coefficient of 10 percent would correspond to a standard deviation of 4.5, slightly below the true value. The two rounding paths therefore give values just over 10 percent.',
       'சரியான விலக்க வர்க்கச் சராசரி 20.5. சரியான சராசரி 45. மாறுபாட்டுக் கெழு 10 சதவீதம் என்றால் திட்டவிலக்கம் 4.5 ஆகும். அது உண்மை மதிப்பை விடச் சற்றுக் குறைவு. எனவே இரு தோராயமாக்கல் முறைகளும் 10 சதவீதத்தை விடச் சற்றே அதிகமான விடைகளைக் கொடுக்கின்றன.'],
      [[1, 0, 1], [2, 2, 3], [1, 4]]
    ),
    'c10-8-ex8-2-q7': variation(
      ['Each student has five marks. The two totals give different means. Compare each standard deviation with its own mean to decide whose marks vary less relative to their usual level.',
       'ஒவ்வொரு மாணவருக்கும் ஐந்து பாட மதிப்பெண்கள் உள்ளன. இரு கூடுதல்களும் வேறு சராசரிகளைத் தருகின்றன. தங்கள் வழக்கமான மதிப்பெண்ணைக் காட்டிலும் யாருடைய மதிப்பெண்கள் குறைவாக மாறுகின்றன என்பதை அறிய, ஒவ்வொரு திட்டவிலக்கத்தையும் அந்தந்தச் சராசரியுடன் ஒப்பிடுக.'],
      ['Divide each total by five to get its mean. Compare the coefficients of variation. The smaller coefficient identifies the more consistent set of marks.',
       'ஒவ்வொரு கூடுதலையும் ஐந்தால் வகுத்துச் சராசரியைக் காண்க. மாறுபாட்டுக் கெழுக்களை ஒப்பிடுக. குறைந்த கெழு அதிக நிலைத்தன்மையுள்ள மதிப்பெண் தொகுப்பைக் காட்டுகிறது.'],
      ['Sathya’s mean 92 is twenty times 4.6. Vidhya’s mean 96 is forty times 2.4. Therefore Vidhya’s relative spread is half of Sathya’s, agreeing with the comparison.',
       'சத்யாவின் சராசரி 92 என்பது 4.6-இன் இருபது மடங்கு. வித்யாவின் சராசரி 96 என்பது 2.4-இன் நாற்பது மடங்கு. எனவே வித்யாவின் சார்புப் பரவல் சத்யாவின் சார்புப் பரவலில் பாதியாக உள்ளது.'],
      [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], 5
    ),
    'c10-8-ex8-2-q8': variation(
      ['The table gives the mean and standard deviation separately for three subjects. The subjects have different mean scores. The count of 40 students is context for these summaries.',
       'அட்டவணை மூன்று பாடங்களுக்கும் சராசரியையும் திட்டவிலக்கத்தையும் தனித்தனியாகத் தருகிறது. பாடங்களின் சராசரி மதிப்பெண்கள் வேறுபடுகின்றன. 40 மாணவர்கள் என்பது இந்தச் சுருக்கங்களுக்குரிய தரவின் எண்ணிக்கை.'],
      ['For each subject, divide its spread by its mean. Rank the three percentages from smallest to largest. Keep sufficient precision because the Mathematics and Science percentages are close.',
       'ஒவ்வொரு பாடத்துக்கும் அதன் திட்டவிலக்கத்தை அதன் சராசரியால் வகுக்கவும். மூன்று சதவீதங்களையும் சிறியது முதல் பெரியது வரை வரிசைப்படுத்துக. கணிதத்துக்கும் அறிவியலுக்கும் மதிப்புகள் நெருக்கமாக இருப்பதால் போதிய துல்லியத்துடன் கணக்கிடுக.'],
      ['Before rounding, compare 12 divided by 56 with 14 divided by 65. Cross-multiplication gives 780 and 784, so Science has the larger ratio. Social Science has ratio one sixth, which is less than both.',
       'தோராயமாக்குவதற்கு முன் 12-ஐ 56-ஆல் வகுத்த விகிதத்தையும் 14-ஐ 65-ஆல் வகுத்த விகிதத்தையும் ஒப்பிடுக. குறுக்குப் பெருக்கல்கள் 780, 784. எனவே அறிவியலின் விகிதம் பெரியது. சமூக அறிவியலின் விகிதம் ஆறில் ஒன்று. அது இரண்டையும் விடச் சிறியது.'],
      [[1, 0], [1, 1, 2, 3], [1, 4]]
    )
  });
})();

(() => {
  'use strict';
  const both = ([en, ta]) => ({ en, ta });
  const route = (understand, plan, verify, groups, historicalMarks) => ({
    understand: both(understand), plan: both(plan), verify: both(verify),
    stages: groups.map(indexes => ({ indexes, marks: 1 })),
    ...(historicalMarks ? { historicalMarks } : {})
  });
  const sample = [[0], [1, 2]];
  const die = (understand, plan, verify) => route(understand, plan, verify, sample);
  const coin = (understand, plan, verify) => route(understand, plan, verify, sample);
  const bag = (understand, plan, verify) => route(understand, plan, verify, sample);

  Object.assign(window.TriggleG10SocratesChapter8, {
    'c10-8-ex8-3-q1': route(
      ['Label the coins first, second and third. H means heads, and T means tails. Each final result records three letters in the same order.',
       'நாணயங்களை முதல், இரண்டாம், மூன்றாம் எனக் குறிக்கவும். H தலை, T பூ. ஒவ்வொரு இறுதி விளைவும் மூன்று குறிகளை அதே வரிசையில் பதிவு செய்கிறது.'],
      ['From the start draw two branches, H and T. At every branch endpoint add H and T for the next coin until you have three levels. Read each path from start to end.',
       'தொடக்கத்திலிருந்து H, T என இரு கிளைகளை வரைக. அடுத்த நாணயத்திற்காக ஒவ்வொரு கிளை முனையிலும் H, T எனக் கிளைகளைச் சேர்க்கவும். மூன்று நிலைகள் ஆனதும் தொடக்கத்திலிருந்து இறுதிவரை ஒவ்வொரு பாதையையும் வாசிக்கவும்.'],
      ['The tree has two branches at each of three levels, so it has eight leaves. Four leaves start with H and four start with T. Within each group the last two letters run through HH, HT, TH and TT.',
       'மூன்று நிலைகளிலும் தலா இரு கிளைகள் இருப்பதால் மரத்தில் எட்டு இறுதி முனைகள் உள்ளன. நான்கு விளைவுகள் H-இலும் நான்கு T-இலும் தொடங்குகின்றன. ஒவ்வொரு தொகுதியிலும் கடைசி இரு குறிகள் HH, HT, TH, TT என மாறுகின்றன.'],
      [[0, 1], [2]]
    ),
    'c10-8-ex8-3-q2': route(
      ['Each of the six balls has a distinct label. The words “at a time” allow unordered pairs. To build the requested tree, temporarily distinguish the first and second branches of a selection.',
       'ஆறு பந்துகளுக்கும் வெவ்வேறு எண்கள் உள்ளன. “ஒரே நேரத்தில்” என்ற சொற்றொடர் வரிசையற்ற சோடிகளையும் அனுமதிக்கிறது. கேட்கப்பட்ட மர வரைபடத்தை உருவாக்கத் தேர்வின் முதல், இரண்டாம் கிளைகளைத் தற்காலிகமாக வேறுபடுத்துக.'],
      ['Draw six first branches. For any first label, draw the five second branches that use a different label. Follow each path to obtain an ordered pair. If order is ignored, keep one representative with smaller label first.',
       'ஆறு முதல் கிளைகளை வரைக. ஒவ்வொரு முதல் எண்ணுக்கும் அதிலிருந்து வேறுபட்ட ஐந்து எண்களை இரண்டாம் கிளைகளாக வரைக. ஒவ்வொரு பாதையிலிருந்தும் ஒரு வரிசைச் சோடி கிடைக்கும். வரிசையைக் கருதாவிட்டால் சிறிய எண் முதலில் வரும் ஒரே சோடியை வைத்துக்கொள்ளவும்.'],
      ['No path repeats a label. Switching the two labels pairs each ordered leaf with one other leaf, so the tree has 30 ordered leaves and represents 15 distinct simultaneous pairs.',
       'எந்தப் பாதையிலும் ஒரே எண் மீண்டும் வராது. இரு எண்களின் இடத்தை மாற்றினால் ஒவ்வொரு வரிசை விளைவுக்கும் ஒரு துணை விளைவு கிடைக்கும். எனவே மரத்தில் 30 வரிசை விளைவுகள் உள்ளன. அவை ஒரே நேரத்தில் எடுக்கப்படும் 15 வெவ்வேறு சோடிகளைக் குறிக்கின்றன.'],
      [[0], [1]]
    ),
    'c10-8-ex8-3-q3-i': route(
      ['The overbar denotes the complement of A, so the probabilities for A and its complement account for the whole sample space. Their ratio is 17 to 15.',
       'மேல்கோடு A-இன் நிரப்பு நிகழ்ச்சியைக் குறிக்கிறது. A மற்றும் அதன் நிரப்பின் நிகழ்தகவுகள் முழுக் கூறுவெளியையும் நிரப்புகின்றன. அவற்றின் விகிதம் 17 : 15.'],
      ['Split total probability one into 32 equal shares. Allocate 17 shares to A and 15 to its complement. The count 640 is only needed if converting to outcome counts.',
       'மொத்த நிகழ்தகவு ஒன்றை 32 சம பங்குகளாகப் பிரிக்கவும். A-க்கு 17 பங்குகளையும் அதன் நிரப்புக்கு 15 பங்குகளையும் ஒதுக்கவும். விளைவு எண்ணிக்கைகளாக மாற்ற 640 தேவை.'],
      ['The two probabilities have a common denominator of 32. The numerators add to 32 and are in the stated 17 to 15 ratio.',
       'இரு நிகழ்தகவுகளுக்கும் பொது பகுதி 32. தொகுதிகளின் கூடுதல் 32. அவற்றின் விகிதம் கொடுக்கப்பட்ட 17 : 15 ஆகும்.'],
      [[0, 1], [2]]
    ),
    'c10-8-ex8-3-q3-ii': route(
      ['This part asks for the number of outcomes in A, rather than its probability. The textbook model treats the 640 outcomes as equally likely.',
       'இந்தப் பகுதி A-இன் நிகழ்தகவைக் கேட்கவில்லை. அதிலுள்ள விளைவுகளின் எண்ணிக்கையைக் கேட்கிறது. பாடநூல் மாதிரியில் 640 விளைவுகளும் சமவாய்ப்புடையவை.'],
      ['The ratio describes 32 equal shares of the whole space. Find the size of one share by dividing 640 by 32. The event A contains 17 such shares.',
       'விகிதப்படி மொத்தக் கூறுவெளி 32 சம பங்குகளாக உள்ளது. ஒரு பங்கின் அளவைப் பெற 640-ஐ 32-ஆல் வகுக்கவும். A-இல் அத்தகைய 17 பங்குகள் உள்ளன.'],
      ['The complement contains 15 groups of 20 outcomes, which is 300. Subtract 300 from 640 to obtain 340 for A.',
       'நிரப்பு நிகழ்ச்சியில் தலா 20 விளைவுகள் கொண்ட 15 பங்குகள் உள்ளன. மொத்தம் 300. 640-லிருந்து 300-ஐக் கழித்தால் A-க்கு 340 கிடைக்கும்.'],
      [[0], [1]]
    ),
    'c10-8-ex8-3-q4': route(
      ['Two consecutive tails means an adjacent pair of tails. Three tails also qualifies because it contains adjacent pairs. Use independent fair tosses.',
       'அடுத்தடுத்து இரண்டு பூக்கள் என்றால் அருகருகே வரும் பூக்களின் ஒரு சோடி. மூன்று பூக்களும் பொருந்தும். அதில் அடுத்தடுத்த பூக்கள் உள்ளன. சாராத சீரான சுண்டல்களைக் கொள்க.'],
      ['Check positions one and two, then positions two and three. Include a result satisfying either pair and count the all-tails result once.',
       'முதல், இரண்டாம் இடங்களைப் பார்த்துப் பின்னர் இரண்டாம், மூன்றாம் இடங்களைப் பாருங்கள். ஏதாவது ஒரு சோடி பொருந்தும் விளைவைச் சேர்க்கவும். மூன்று பூக்கள் வரும் விளைவை ஒருமுறை எண்ணுக.'],
      ['The first adjacent pair gives two of the eight outcomes, and the second gives two. They overlap only at TTT. There are three distinct favourable outcomes.',
       'முதல் இடச்சோடி எட்டில் இரண்டு விளைவுகளைத் தருகிறது. இரண்டாம் இடச்சோடியும் இரண்டைத் தருகிறது. TTT மட்டுமே பொதுவானது. மூன்று வெவ்வேறு சாதகமான விளைவுகள் உள்ளன.'],
      sample, 2
    ),
    'c10-8-ex8-3-q5-i': route(
      ['The first player chooses from all 1000 cards. A winning number is a perfect square strictly greater than 500 and at most 1000.',
       'முதல் வீரர் 1000 அட்டைகளிலிருந்தும் தேர்ந்தெடுக்கிறார். வெற்றி எண் 500-ஐ விடப் பெரியதும் 1000-ஐ விட அதிகமில்லாததுமான வர்க்க எண்ணாக இருக்க வேண்டும்.'],
      ['Look for the first integer whose square exceeds 500, then the last whose square is at most 1000. Count the integers in between, including both endpoints.',
       'வர்க்கம் 500-ஐ விட அதிகமாகும் முதல் முழு எண்ணையும், வர்க்கம் 1000-ஐ விட அதிகமில்லாத கடைசி முழு எண்ணையும் காண்க. எல்லைகள் இரண்டையும் சேர்த்து இடையிலுள்ள முழு எண்களை எண்ணுக.'],
      ['The square of 22 is 484, and the square of 32 is 1024. The allowed roots are 23 through 31 inclusive. There are nine, one for each winning card.',
       '22-இன் வர்க்கம் 484, 32-இன் வர்க்கம் 1024. பொருந்தும் மூலங்கள் 23 முதல் 31 வரை. ஒன்பது மூலங்கள் உள்ளன. ஒவ்வொன்றுக்கும் ஒரு வெற்றி அட்டை உண்டு.'],
      sample
    ),
    'c10-8-ex8-3-q5-ii': route(
      ['The first player has already won, and that winning card is not put back. The second player chooses from a changed box.',
       'முதல் வீரர் ஏற்கெனவே வென்றுள்ளார். அந்த வெற்றி அட்டை திரும்ப வைக்கப்படவில்லை. இரண்டாம் வீரர் இப்போது மாறிய பெட்டியிலிருந்து தேர்ந்தெடுக்கிறார்.'],
      ['Reduce the total by one and also reduce the count of winning cards by one. The 991 losing cards remain, since the removed card was a winner.',
       'மொத்த எண்ணிக்கையையும் வெற்றி அட்டைகளின் எண்ணிக்கையையும் தலா ஒன்றால் குறைக்கவும். எடுத்த அட்டை வெற்றி அட்டை என்பதால் 991 தோல்வி அட்டைகளும் மாறாமல் உள்ளன.'],
      ['The remaining box has eight winners and 991 losers. These counts add to 999, and exactly the eight winners are favourable to the second player.',
       'மீதமுள்ள பெட்டியில் எட்டு வெற்றி அட்டைகளும் 991 தோல்வி அட்டைகளும் உள்ளன. இவற்றின் கூடுதல் 999. எட்டு வெற்றி அட்டைகள் மட்டுமே இரண்டாம் வீரருக்குச் சாதகமானவை.'],
      sample
    ),
    'c10-8-ex8-3-q6-i': route(
      ['The bag initially holds 12 blue balls and an unknown count x of red balls. We want the probability of red before any extra balls are added.',
       'தொடக்கப் பையில் 12 நீலப் பந்துகளும் தெரியாத எண்ணிக்கையான x சிவப்புப் பந்துகளும் உள்ளன. புதிய பந்துகளைச் சேர்ப்பதற்கு முன் சிவப்புப் பந்து கிடைக்கும் நிகழ்தகவைக் காண வேண்டும்.'],
      ['Put the red count in the numerator and the total of blue and red in the denominator. Keep x in the answer because this part alone does not give its value.',
       'தொகுதியில் சிவப்புப் பந்துகளின் எண்ணிக்கையையும், பகுதியில் நீல மற்றும் சிவப்புப் பந்துகளின் மொத்தத்தையும் எழுதுக. இந்தப் பகுதியில் x-இன் மதிப்பு தெரியாததால் விடையில் x-ஐ வைத்துக்கொள்ளவும்.'],
      ['When x is zero, the probability is zero. With equal blue and red counts, the fraction becomes one half. Both checks agree with the meaning of the fraction.',
       'x பூச்சியம் எனில் நிகழ்தகவு பூச்சியம். நீல, சிவப்புப் பந்துகளின் எண்ணிக்கைகள் சமம் எனில் பின்னம் பாதியாகிறது. இரு சரிபார்ப்புகளும் பின்னத்தின் பொருளுடன் பொருந்துகின்றன.'],
      [[0], [1]]
    ),
    'c10-8-ex8-3-q6-ii': route(
      ['Eight red balls are added. Both the number of favourable outcomes and the total number of outcomes increase by eight. The blue count stays 12.',
       'எட்டு சிவப்புப் பந்துகள் சேர்க்கப்படுகின்றன. சாதகமான விளைவுகளின் எண்ணிக்கையும் மொத்த விளைவுகளின் எண்ணிக்கையும் எட்டால் அதிகரிக்கின்றன. நீலப் பந்துகளின் எண்ணிக்கை 12 ஆகவே உள்ளது.'],
      ['Write the new and old fractions, then set the new probability equal to twice the old one. The denominators are positive. Cross-multiply, factor the quadratic and keep the nonnegative count.',
       'புதிய, பழைய பின்னங்களை எழுதி, புதிய நிகழ்தகவைப் பழைய நிகழ்தகவின் இரு மடங்கிற்குச் சமமாக்குக. பகுதிகள் மிகையானவை. குறுக்குப் பெருக்கி, இருபடிச் சமன்பாட்டைக் காரணிப்படுத்தி, குறையற்ற எண்ணிக்கையை எடுத்துக்கொள்ளவும்.'],
      ['With four red balls, the original ratio is four out of sixteen. The added balls give twelve red out of twenty-four. The new probability is exactly twice the old one, whereas a negative root cannot count balls.',
       'நான்கு சிவப்புப் பந்துகள் எனில் முதலில் பதினாறில் நான்கு என்ற விகிதம் கிடைக்கிறது. சேர்த்த பின் இருபத்துநான்கில் பன்னிரண்டு சிவப்புப் பந்துகள். புதிய நிகழ்தகவு பழையதன் சரியான இரு மடங்கு. குறை எண்ணைக் கொண்டு பந்துகளை எண்ண முடியாது.'],
      [[0], [1, 2], [3]]
    ),
    'c10-8-ex8-3-q7-i': die(
      ['A doublet is a pair of equal face values. The pair records the first die and second die separately.',
       'இரு பகடைகளிலும் ஒரே முகமதிப்பு வருவது இரட்டை. சோடியில் முதல், இரண்டாம் பகடைகளின் மதிப்புகள் தனித்தனியாகப் பதிவாகின்றன.'],
      ['Hold the first die fixed. Exactly one second-die value matches it. Repeat for each possible first face.',
       'முதல் பகடையின் மதிப்பை நிலையாக வைத்துக்கொள்ளவும். அதற்கு இணையாக இரண்டாம் பகடையில் ஒரே ஒரு மதிப்பு பொருந்தும். ஒவ்வொரு முதல் மதிப்புக்கும் இதைச் செய்க.'],
      ['The matching cells form the six-cell diagonal of a six-by-six grid, giving one sixth of the total.',
       'பொருந்தும் கட்டங்கள் ஆறுக்கு ஆறு அட்டவணையின் ஆறு மூலைவிட்டக் கட்டங்கள். மொத்தத்தில் ஆறில் ஒரு பங்கு கிடைக்கிறது.']
    ),
    'c10-8-ex8-3-q7-ii': die(
      ['The product must have exactly two positive divisors. If both faces exceed 1, their product has a nontrivial factor and cannot be prime.',
       'பெருக்கற்பலனுக்கு சரியாக இரண்டு மிகைக் காரணிகள் இருக்க வேண்டும். இரு முக மதிப்புகளும் 1-ஐ விட அதிகமானால் பெருக்கற்பலனுக்கு வேறு காரணி உண்டு. எனவே அது பகா எண்ணாக இருக்காது.'],
      ['Use 1 on one die and choose 2, 3 or 5 on the other. Count both orders for each prime face.',
       'ஒரு பகடையில் 1-ஐ வைத்துப் பிற பகடையில் 2, 3, 5 ஆகியவற்றில் ஒன்றைத் தேர்ந்தெடுக்கவும். ஒவ்வொரு பகா முகத்திற்கும் இரு வரிசைகளையும் எண்ணுக.'],
      ['The only possible primes are 2, 3 and 5, because a prime product equals the face on the die that does not show 1. Each occurs in exactly two orders.',
       'ஒரு பகடை 1 காட்டும்போது மற்ற பகடையின் முகமதிப்பே பகா பெருக்கற்பலன். எனவே 2, 3, 5 மட்டுமே சாத்தியமான பகா எண்கள். ஒவ்வொன்றும் சரியாக இரு வரிசைகளில் கிடைக்கும்.']
    ),
    'c10-8-ex8-3-q7-iii': die(
      ['The smallest sum is 2 and the largest is 12. The possible prime sums in that interval are 2, 3, 5, 7 and 11.',
       'மிகச்சிறிய கூடுதல் 2, மிகப்பெரிய கூடுதல் 12. அந்த இடைவெளியில் சாத்தியமான பகா கூடுதல்கள் 2, 3, 5, 7, 11.'],
      ['Group the face pairs by their sum. For each prime sum, fix the first die and check that the needed second face lies between 1 and 6.',
       'முக மதிப்புச் சோடிகளை அவற்றின் கூடுதலின்படி தொகுக்கவும். ஒவ்வொரு பகா கூடுதலுக்கும் முதல் மதிப்பை வைத்து, வேண்டிய இரண்டாம் மதிப்பு 1 முதல் 6 வரை உள்ளதா என்று பாருங்கள்.'],
      ['The five prime sums occur in 1, 2, 4, 6 and 2 ordered pairs respectively. Adding gives 15 qualifying cells in the grid.',
       'ஐந்து பகா கூடுதல்களும் முறையே 1, 2, 4, 6, 2 வரிசைச் சோடிகளில் கிடைக்கின்றன. அவற்றைக் கூட்டினால் அட்டவணையில் 15 கட்டங்கள் பொருந்துகின்றன.']
    ),
    'c10-8-ex8-3-q7-iv': die(
      ['Each face is at least 1. We need to check whether two such faces can add to 1.',
       'ஒவ்வொரு பகடையின் முகமதிப்பும் குறைந்தபட்சம் 1. அத்தகைய இரு முகமதிப்புகளின் கூடுதல் 1 ஆக முடியுமா என்று காண வேண்டும்.'],
      ['Add the smallest face of each die to obtain a lower bound. If that bound exceeds the requested sum, the event is impossible.',
       'இரு பகடைகளின் மிகச்சிறிய முகமதிப்புகளைக் கூட்டிக் கீழ் எல்லையைக் காண்க. அது கேட்கப்பட்ட கூடுதலை விட அதிகமெனில் நிகழ்ச்சி இயலாது.'],
      ['The smallest pair is (1, 1) with sum 2. Every one of the remaining pairs has at least this sum, so no pair meets the condition.',
       'மிகச்சிறிய சோடி (1, 1). அதன் கூடுதல் 2. மற்ற எல்லாச் சோடிகளின் கூடுதலும் குறைந்தபட்சம் 2. எனவே எந்தச் சோடியும் நிபந்தனைக்குப் பொருந்தாது.']
    ),
    'c10-8-ex8-3-q8-i': coin(
      ['All heads means the first, second and third coins must each show heads.',
       'அனைத்தும் தலை என்றால் முதல், இரண்டாம், மூன்றாம் நாணயங்கள் ஒவ்வொன்றிலும் தலை வர வேண்டும்.'],
      ['Label the coins and count the eight equally likely sequences. Keep only the sequence with H at all three positions.',
       'நாணயங்களை வரிசைப்படுத்தி எட்டு சமவாய்ப்பு வரிசைகளை எண்ணுக. மூன்று இடங்களிலும் H உள்ள வரிசையை மட்டும் வைத்துக்கொள்ளவும்.'],
      ['Independently, each coin has a one-half chance of heads. Multiplying three halves as factors gives one eighth.',
       'தனித்தனியாக ஒவ்வொரு நாணயத்திலும் தலை வர அரை வாய்ப்பு. அரை என்ற காரணியை மூன்றுமுறை பெருக்கினால் எட்டில் ஒன்று கிடைக்கும்.']
    ),
    'c10-8-ex8-3-q8-ii': coin(
      ['At least one tail includes sequences with one, two or three tails.',
       'குறைந்தபட்சம் ஒரு பூ என்பதில் ஒன்று, இரண்டு அல்லது மூன்று பூக்கள் உள்ள வரிசைகள் அடங்கும்.'],
      ['Count the complementary event first. A sequence with no tails must have heads at all three positions.',
       'நிரப்பு நிகழ்ச்சியை முதலில் எண்ணுக. பூ இல்லாத வரிசையில் மூன்று இடங்களிலும் தலை வர வேண்டும்.'],
      ['There are three ways to place exactly one tail, three ways to place exactly two, and one all-tail sequence. The total is seven.',
       'சரியாக ஒரு பூவை அமைக்க மூன்று வழிகள், இரண்டு பூக்களை அமைக்க மூன்று வழிகள், மூன்று பூக்கள் வர ஒரு வழி. மொத்தம் ஏழு.']
    ),
    'c10-8-ex8-3-q8-iii': coin(
      ['At most one head means exactly zero or one head. A sequence containing two heads does not qualify.',
       'அதிகபட்சம் ஒரு தலை என்றால் பூச்சியம் அல்லது சரியாக ஒரு தலை. இரண்டு தலைகள் உள்ள வரிசை பொருந்தாது.'],
      ['Count the all-tails sequence, then choose one of the three positions to be the sole head.',
       'அனைத்தும் பூ வரும் வரிசையை எண்ணுக. பிறகு மூன்று இடங்களில் ஒன்றை மட்டும் தலை வரும் இடமாகத் தேர்ந்தெடுக்கவும்.'],
      ['Switching every H and T pairs each of the four qualifying sequences with one sequence having at least two heads. Thus the two events divide the eight outcomes equally.',
       'ஒவ்வொரு H, T குறியையும் மாற்றினால் பொருந்தும் நான்கு வரிசைகளுக்கும் குறைந்தது இரு தலைகள் உள்ள துணை வரிசை கிடைக்கும். எனவே இரு நிகழ்ச்சிகளும் எட்டு விளைவுகளைச் சமமாகப் பிரிக்கின்றன.']
    ),
    'c10-8-ex8-3-q8-iv': coin(
      ['At most two tails allows zero, one or two tails. Three tails is excluded.',
       'அதிகபட்சம் இரண்டு பூக்கள் என்பது பூச்சியம், ஒன்று அல்லது இரண்டு பூக்களை அனுமதிக்கிறது. மூன்று பூக்கள் விலக்கப்படுகின்றன.'],
      ['The excluded result is the all-tails sequence. Count every other sequence of the labelled coins.',
       'மூன்று பூக்கள் வருவதுதான் விலக்கப்பட்ட விளைவு. வரிசைப்படுத்தப்பட்ட நாணயங்களின் மற்ற எல்லா விளைவுகளையும் எண்ணுக.'],
      ['Count by tail total: one sequence has none, three have one, and three have two. The seven outcomes agree with eight minus the one excluded sequence.',
       'பூக்களின் எண்ணிக்கையின்படி எண்ணுக. பூ இல்லாமல் ஒரு வரிசை, ஒரு பூவுடன் மூன்று வரிசைகள், இரண்டு பூக்களுடன் மூன்று வரிசைகள். ஏழு விளைவுகள் கிடைக்கின்றன. அது எட்டிலிருந்து விலக்கப்பட்ட ஒரு வரிசையைக் கழித்ததற்குச் சமம்.']
    ),
    'c10-8-ex8-3-q9-i': bag(
      ['A single ball is drawn uniformly. Only the six white balls belong to this event.',
       'ஒரு பந்து சமவாய்ப்பில் எடுக்கப்படுகிறது. ஆறு வெள்ளைப் பந்துகள் மட்டுமே இந்த நிகழ்ச்சிக்குச் சாதகமானவை.'],
      ['Add the counts for all four colours for the denominator. Use the white count alone in the numerator.',
       'பகுதிக்காக நான்கு நிறங்களின் எண்ணிக்கைகளையும் கூட்டுக. வெள்ளைப் பந்துகளின் எண்ணிக்கையை மட்டும் தொகுதியில் எழுதுக.'],
      ['The other three colours account for 20 balls. Adding 6 white balls gives 26, and reducing both 6 and 26 by a factor of two gives 3 out of 13.',
       'மற்ற மூன்று நிறங்களும் 20 பந்துகளைக் கொண்டுள்ளன. ஆறு வெள்ளைப் பந்துகளைச் சேர்த்தால் 26. 6, 26 இரண்டையும் இரண்டால் வகுத்தால் 13-இல் 3 கிடைக்கும்.']
    ),
    'c10-8-ex8-3-q9-ii': bag(
      ['The chosen ball may be black or red. One ball cannot be both colours, so the favourable groups are disjoint.',
       'தேர்ந்தெடுக்கப்படும் பந்து கருப்பாகவோ சிவப்பாகவோ இருக்கலாம். ஒரு பந்து இரு நிறங்களாகவும் இருக்க முடியாது. எனவே சாதகமான தொகுதிகளுக்குப் பொது உறுப்புகள் இல்லை.'],
      ['Add eight black and five red balls. Divide by the total from all four colours, since each ball has the same chance.',
       'எட்டு கருப்புப் பந்துகளையும் ஐந்து சிவப்புப் பந்துகளையும் கூட்டுக. ஒவ்வொரு பந்துக்கும் சமவாய்ப்பு உள்ளதால் நான்கு நிறங்களின் மொத்தத்தால் வகுக்கவும்.'],
      ['White and green together also total 13. Thus the favoured colours and their complement contain equal numbers, and each has probability one half.',
       'வெள்ளை, பச்சை இரு நிறங்களிலும் மொத்தம் 13 பந்துகள். எனவே சாதகமான நிறங்களிலும் அவற்றின் நிரப்பிலும் எண்ணிக்கைகள் சமம். ஒவ்வொன்றுக்கும் நிகழ்தகவு பாதி.']
    ),
    'c10-8-ex8-3-q9-iii': route(
      ['Not white means any of the three remaining colours. It is the complement of drawing a white ball.',
       'வெள்ளை அல்ல என்றால் மீதமுள்ள மூன்று நிறங்களில் ஏதாவது ஒன்று. அது வெள்ளைப் பந்து எடுக்கும் நிகழ்ச்சியின் நிரப்பு.'],
      ['Find the probability of white first and subtract it from one. The total number of balls is the same for both events.',
       'முதலில் வெள்ளைப் பந்துக்கான நிகழ்தகவைக் கண்டு ஒன்றிலிருந்து கழிக்கவும். இரு நிகழ்ச்சிகளுக்கும் பந்துகளின் மொத்த எண்ணிக்கை ஒன்றே.'],
      ['Count favourable balls directly: five red plus seven green plus eight black gives 20. Their fraction of the 26 balls simplifies to 10 out of 13.',
       'சாதகமான பந்துகளை நேரடியாக எண்ணுக. ஐந்து சிவப்பு, ஏழு பச்சை, எட்டு கருப்பு சேர்த்து 20. 26 பந்துகளில் அவற்றின் பங்கு சுருக்கினால் 13-இல் 10.'],
      [[0], [1]]
    ),
    'c10-8-ex8-3-q9-iv': bag(
      ['The statement excludes white and also excludes black. The remaining favourable colours are red and green.',
       'வெள்ளையும் கருப்பும் இரண்டும் விலக்கப்படுகின்றன. மீதமுள்ள சாதகமான நிறங்கள் சிவப்பு, பச்சை.'],
      ['Count the two included groups together, then divide by the total count. Keep excluded balls in the denominator because they can still be drawn.',
       'சேர்க்கப்பட்ட இரு தொகுதிகளின் எண்ணிக்கைகளைக் கூட்டிப் பந்துகளின் மொத்தத்தால் வகுக்கவும். விலக்கப்பட்ட பந்துகளும் எடுக்கப்படலாம் என்பதால் அவற்றைப் பகுதியிலிருந்து நீக்க வேண்டாம்.'],
      ['White and black account for six plus eight, or 14 balls. Their complement contains 26 minus 14, or 12 balls, matching the direct count.',
       'வெள்ளை, கருப்பு பந்துகள் ஆறு கூட்டல் எட்டு, அதாவது 14. அவற்றின் நிரப்பில் 26-லிருந்து 14-ஐக் கழித்த 12 பந்துகள் உள்ளன. அது நேரடிக் கணக்குடன் பொருந்துகிறது.']
    ),
    'c10-8-ex8-3-q10': route(
      ['The 20 bulbs are the non-defective ones. The total also includes an unknown count of defective bulbs, so 20 is not the denominator.',
       '20 என்பது குறைபாடில்லாத விளக்குகளின் எண்ணிக்கை. குறைபாடுள்ள விளக்குகளின் தெரியாத எண்ணிக்கையும் மொத்தத்தில் அடங்கும். எனவே 20 மட்டும் பகுதி அல்ல.'],
      ['Since three of every eight units of probability are defective, the other five are non-defective. This ratio gives a quick way to calculate the unknown count as well as the fraction equation.',
       'எட்டு சம நிகழ்தகவுப் பங்குகளில் மூன்று குறைபாடுள்ளவை எனில் மற்ற ஐந்து குறைபாடில்லாதவை. பின்னச் சமன்பாட்டோடு இந்த விகிதத்தையும் பயன்படுத்தித் தெரியாத எண்ணிக்கையை எளிதில் காணலாம்.'],
      ['The five non-defective ratio shares correspond to 20 bulbs, so one share is four. The three defective shares give 12. The box then has 32 bulbs, and twelve out of thirty-two reduces to three eighths.',
       'குறைபாடில்லாத ஐந்து விகிதப் பங்குகள் 20 விளக்குகளுக்குச் சமம். ஒரு பங்கு நான்கு. குறைபாடுள்ள மூன்று பங்குகள் 12. மொத்தம் 32 விளக்குகள். 32-இல் 12 என்பது சுருக்கினால் எட்டில் மூன்று.'],
      [[0], [1]]
    ),
    'c10-8-ex8-3-q11': route(
      ['The rectangle is the full landing area in the textbook model. The circular area is favourable. Assume the stone lands uniformly in the rectangle. The labelled one foot is a radius.',
       'பாடநூல் மாதிரியில் முழு விழும் பகுதி செவ்வகம். வட்டப்பகுதி சாதகமானது. கல் செவ்வகத்தில் சீரான சமவாய்ப்புடன் விழும் எனக் கொள்க. குறிக்கப்பட்ட ஓர் அடி ஆரமாகும்.'],
      ['Compute both areas in square feet. Divide the circle’s area by the rectangle’s area, using the specified value 3.14 for π.',
       'இரு பரப்பளவுகளையும் சதுர அடியில் காண்க. π-க்கு கொடுக்கப்பட்ட 3.14-ஐப் பயன்படுத்தி வட்டப்பரப்பைச் செவ்வகப்பரப்பால் வகுக்கவும்.'],
      ['The non-winning region has area 12 minus 3.14, or 8.86 square feet. The two disjoint areas add to 12, and the winning share is a little more than one quarter.',
       'வெற்றி பெறாத பகுதியின் பரப்பு 12-லிருந்து 3.14-ஐக் கழித்த 8.86 சதுர அடி. இரு பகுதிகளின் பரப்புகளும் சேர்ந்து 12 ஆகின்றன. வெற்றிப் பகுதி கால்பங்கை விடச் சற்றே அதிகம்.'],
      [[0, 1], [2]]
    ),
    'c10-8-ex8-3-q12-i': route(
      ['A result records Priya’s day and Amuthan’s day. Assume the independently chosen days Monday through Saturday are equally likely for both customers.',
       'ஒரு விளைவு பிரியாவின் நாளையும் அமுதனின் நாளையும் பதிவு செய்கிறது. திங்கள் முதல் சனி வரை இருவரும் நாளைத் தனித்தனியாகவும் சமவாய்ப்பிலும் தேர்ந்தெடுக்கின்றனர் எனக் கொள்க.'],
      ['For every Priya day there is one matching Amuthan day. Count matching ordered pairs, then compare with the full six-by-six grid.',
       'பிரியா செல்லும் ஒவ்வொரு நாளுக்கும் அமுதன் செல்லப் பொருந்தும் ஒரே நாள் உள்ளது. பொருந்தும் வரிசைச் சோடிகளை எண்ணி முழு ஆறுக்கு ஆறு அட்டவணையுடன் ஒப்பிடுக.'],
      ['If Priya’s day is fixed, Amuthan has six equally likely choices and exactly one matches. This gives the same probability whichever day Priya chose.',
       'பிரியாவின் நாள் நிலையாக இருந்தால் அமுதனுக்கு ஆறு சமவாய்ப்புத் தேர்வுகள் உள்ளன. ஒன்று மட்டுமே பொருந்தும். பிரியா எந்த நாளைத் தேர்ந்தெடுத்தாலும் இதே நிகழ்தகவு கிடைக்கும்.'],
      sample
    ),
    'c10-8-ex8-3-q12-ii': route(
      ['Different days is the complement of matching days. Each customer still has the same six choices.',
       'வெவ்வேறு நாட்கள் என்பது ஒரே நாள் நிகழ்ச்சியின் நிரப்பு. ஒவ்வொரு வாடிக்கையாளருக்கும் அதே ஆறு தேர்வுகள் உள்ளன.'],
      ['Subtract the matching probability from one. The two events together exhaust all ordered weekday pairs.',
       'ஒரே நாள் நிகழ்தகவை ஒன்றிலிருந்து கழிக்கவும். இரு நிகழ்ச்சிகளும் சேர்ந்தால் அனைத்து வரிசை நாள் சோடிகளும் அடங்கும்.'],
      ['Fix any of the six days for Priya. Exactly five choices for Amuthan are different. This counts 30 ordered pairs out of 36, reducing to five sixths.',
       'பிரியாவுக்கு ஆறு நாட்களில் ஒன்றை நிலைப்படுத்துக. அமுதனுக்கு அதிலிருந்து வேறுபட்ட ஐந்து தேர்வுகள் உள்ளன. 36 வரிசைச் சோடிகளில் 30 கிடைக்கும். சுருக்கினால் ஆறில் ஐந்து.'],
      [[0], [1]]
    ),
    'c10-8-ex8-3-q12-iii': route(
      ['Consecutive means adjacent in the Monday-to-Saturday list. Sunday is outside the stated interval, and Saturday and Monday are not adjacent in this week’s shop schedule.',
       'அடுத்தடுத்த நாட்கள் என்றால் திங்கள் முதல் சனி வரையான பட்டியலில் அருகருகே உள்ள நாட்கள். ஞாயிறு கொடுக்கப்பட்ட இடைவெளிக்கு வெளியே உள்ளது. இவ்வாரத்தில் சனியும் திங்களும் அடுத்தடுத்த நாட்கள் அல்ல.'],
      ['List the five adjacent pairs of days. For each pair, either person may visit on the earlier day, giving two orders.',
       'அருகருகே உள்ள ஐந்து நாள் சோடிகளை எழுதுக. ஒவ்வொரு சோடியிலும் இருவரில் யாரேனும் ஒருவர் முந்தைய நாளில் வரலாம். அதனால் இரு வரிசைகள் கிடைக்கும்.'],
      ['Condition on Priya’s day. Monday and Saturday offer one neighbouring choice each, and the four interior days offer two each. The total is ten matching orders.',
       'பிரியாவின் நாளை வைத்துப் பாருங்கள். திங்கள், சனி ஆகியவற்றுக்கு தலா ஒரு அடுத்த நாள் தேர்வு. நடுவிலுள்ள நான்கு நாட்களுக்கு தலா இரண்டு தேர்வுகள். மொத்தம் பத்து பொருந்தும் வரிசைகள்.'],
      sample
    ),
    'c10-8-ex8-3-q13-i': coin(
      ['The amount paid to enter does not change how the coin lands. Getting double the entry fee requires three heads.',
       'நுழைவுக் கட்டணம் நாணயத்தின் விளைவுகளை மாற்றாது. இரு மடங்கு நுழைவுக் கட்டணம் பெற மூன்று தலைகள் வேண்டும்.'],
      ['Use the eight equally likely sequences of three fair independent tosses. Keep the one sequence with three heads.',
       'மூன்று சாராத சீரான சுண்டல்களின் எட்டு சமவாய்ப்பு வரிசைகளைப் பயன்படுத்துக. மூன்று தலைகள் உள்ள ஒரே வரிசையை வைத்துக்கொள்ளவும்.'],
      ['The probability of getting heads on the first, second and third tosses is the product of three probabilities each equal to one half. The amount returned would be ₹300.',
       'முதல், இரண்டாம், மூன்றாம் சுண்டல்களில் தலை வரும் நிகழ்தகவு தலா அரை என்ற மூன்று நிகழ்தகவுகளின் பெருக்கல். திரும்பப் பெறும் தொகை ₹300.']
    ),
    'c10-8-ex8-3-q13-ii': coin(
      ['Just getting the entry fee means breaking even. Exactly one or exactly two heads qualifies. Three heads belongs to the double-payment outcome.',
       'நுழைவுக் கட்டணம் மட்டும் திரும்பக் கிடைப்பது செலுத்திய தொகையை மீட்டுக் கொள்வதாகும். சரியாக ஒன்று அல்லது இரண்டு தலைகள் பொருந்தும். மூன்று தலைகள் இரு மடங்கு திரும்பும் நிகழ்ச்சிக்குரியது.'],
      ['Choose the location of the lone head for the one-head case. For the two-head case choose the location of the lone tail. The two cases cannot overlap.',
       'ஒரு தலை வரும் நிலையில் அந்தத் தலைக்கான இடத்தைத் தேர்ந்தெடுக்கவும். இரண்டு தலைகள் வரும் நிலையில் ஒரே பூவின் இடத்தைத் தேர்ந்தெடுக்கவும். இரு நிலைகளும் ஒரே நேரத்தில் நிகழாது.'],
      ['Only the all-heads and all-tails outcomes fail to break even. Removing those two from eight leaves six, which reduces to three quarters of the outcomes.',
       'செலுத்திய தொகை மட்டும் மீளாத விளைவுகள் மூன்று தலைகளும் மூன்று பூக்களும் மட்டுமே. எட்டிலிருந்து அவற்றை நீக்கினால் ஆறு. அது விளைவுகளில் நான்கில் மூன்று பங்கு.']
    ),
    'c10-8-ex8-3-q13-iii': coin(
      ['Any head triggers at least the return of the entry fee. Dhana loses that fee only if she gets no heads.',
       'குறைந்தது ஒரு தலை வந்தால் நுழைவுக் கட்டணம் திரும்பக் கிடைக்கும். தலை எதுவும் வராவிட்டால் மட்டுமே தனா அந்தக் கட்டணத்தை இழப்பார்.'],
      ['Find the unique no-head sequence among the eight fair, independent outcomes.',
       'எட்டு சாராத சமவாய்ப்பு விளைவுகளில் தலை இல்லாத ஒரே வரிசையைக் காண்க.'],
      ['The double-payment and break-even cases together cover seven sequences, so precisely one sequence remains for losing the fee. It is TTT.',
       'இரு மடங்கு கட்டணம் மற்றும் கட்டணம் மட்டும் திரும்பும் நிலைகள் ஏழு வரிசைகளை உள்ளடக்குகின்றன. கட்டணத்தை இழப்பதற்கு ஒரே வரிசை மீதமுள்ளது. அது TTT.']
    )
  });
})();

Object.assign(window.TriggleG10SocratesChapter8['c10-8-ex8-3-q2'], {
  working: {
    1: {
      en: 'Each ordered tree leaf has a distinct reverse. Count the ordered leaves, then divide by two if the selections are simultaneous and the order is ignored.',
      ta: 'ஒவ்வொரு வரிசை இறுதி விளைவுக்கும் இடம் மாறிய தனி விளைவு உள்ளது. வரிசை விளைவுகளை எண்ணுக. ஒரே நேரத் தேர்வில் வரிசையைக் கருதாவிட்டால் எண்ணிக்கையை இரண்டால் வகுக்கவும்.',
      math: {
        latex: String.raw`\begin{aligned}6\times5&=30\\30\div2&=15\end{aligned}`,
        fallback: '6 × 5 = 30 ordered leaves. 30 ÷ 2 = 15 unordered pairs.',
        display: true
      },
      mathTa: {
        latex: String.raw`\begin{aligned}6\times5&=30\\30\div2&=15\end{aligned}`,
        fallback: '6 × 5 = 30 வரிசை விளைவுகள். 30 ÷ 2 = 15 வரிசையற்ற சோடிகள்.',
        display: true
      }
    }
  }
});

Object.assign(window.TriggleG10SocratesChapter8['c10-8-ex8-3-q6-ii'], {
  working: {
    2: {
      en: 'Multiply by both positive denominators. Expand, move all terms to one side and factor. Keep the nonnegative root for a count.',
      ta: 'மிகையான இரு பகுதிகளாலும் பெருக்குக. விரித்து, எல்லா உறுப்புகளையும் ஒரு பக்கத்திற்குக் கொண்டு வந்து காரணிப்படுத்துக. எண்ணிக்கைக்குக் குறையற்ற மூலத்தை எடுத்துக்கொள்ளவும்.',
      math: {
        latex: String.raw`\begin{aligned}(x+8)(x+12)&=2x(x+20)\\x^2+20x+96&=2x^2+40x\\x^2+20x-96&=0\\(x+24)(x-4)&=0,\quad x\ge0\implies x=4\end{aligned}`,
        fallback: '(x + 8)(x + 12) = 2x(x + 20), so x² + 20x − 96 = 0 and (x + 24)(x − 4) = 0. Since x ≥ 0, x = 4.',
        display: true
      }
    }
  }
});

(() => {
  'use strict';
  const both = ([en, ta]) => ({ en, ta });
  const standardDeviation = (understand, plan, verify, opening, marks) => ({
    understand: both(understand), plan: both(plan), verify: both(verify),
    stages: marks.map((m, index) => ({ marks: m, indexes: index === 0 ? [0, 1] : [2] })),
    working: { 0: both(opening) }
  });

  Object.assign(window.TriggleG10SocratesChapter8, {
    'c10-8-example-8-4': standardDeviation(
      ['Seven daily television sales counts form one complete week. The goal is to measure spread in the daily counts, in the same units as the original counts.',
       'ஒரு முழு வாரத்திற்கான ஏழு நாள் தொலைக்காட்சிப் பெட்டி விற்பனை எண்ணிக்கைகள் கொடுக்கப்பட்டுள்ளன. அவற்றின் பரவலை அதே அலகில் காண வேண்டும்.'],
      ['The direct method uses the sum of the original counts and the sum of their squares. Divide both totals by seven, then take the square root of the difference between the mean of squares and the square of the mean.',
       'நேரடி முறையில் தரவுகளின் கூடுதலும் அவற்றின் வர்க்கக் கூடுதலும் தேவை. இரு கூடுதல்களையும் ஏழால் வகுக்கவும். வர்க்கச் சராசரிக்கும் சராசரியின் வர்க்கத்திற்கும் இடையிலான வித்தியாசத்தின் வர்க்கமூலத்தைக் காண்க.'],
      ['The mean is 9. The deviations are 4, −1, −5, 0, −2, 3 and 1. Their squared values total 56. Dividing by seven gives the same variance, 8.',
       'சராசரி 9. விலக்கங்கள் 4, −1, −5, 0, −2, 3, 1. அவற்றின் வர்க்கங்களின் கூடுதல் 56. ஏழால் வகுத்தால் அதே விலக்க வர்க்கச் சராசரி 8 கிடைக்கும்.'],
      ['Use all seven observed counts.', 'கொடுக்கப்பட்ட ஏழு எண்ணிக்கைகளையும் பயன்படுத்துக.'], [1, 1]
    ),
    'c10-8-example-8-5': standardDeviation(
      ['Six rainfall totals are given in centimetres. Standard deviation measures how far daily rainfall typically lies from the mean.',
       'ஆறு நாட்களின் மழையளவுகள் சென்டிமீட்டரில் கொடுக்கப்பட்டுள்ளன. நாள் மழையளவு அதன் சராசரியிலிருந்து எவ்வளவு விலகுகிறது என்பதைத் திட்டவிலக்கம் அளக்கிறது.'],
      ['The mean is exactly 15 cm, so the mean method is convenient. Square the six deviations from 15, average the squares, and take the square root.',
       'சராசரி சரியாக 15 செ.மீ. என்பதால் கூட்டுச் சராசரி முறை எளிது. 15-லிருந்து உள்ள ஆறு விலக்கங்களையும் வர்க்கப்படுத்திச் சராசரி எடுத்து அதன் வர்க்கமூலத்தைக் காண்க.'],
      ['The six deviations sum to zero. Directly squaring the raw rainfall values gives 1401.22, and the mean of those squares minus 225 gives the same variance. Keeping full precision gives about 2.92 cm, which rounds to 2.9 cm to one decimal place.',
       'ஆறு விலக்கங்களின் கூடுதல் பூச்சியம். தொடக்க மழையளவுகளை நேரடியாக வர்க்கப்படுத்திக் கூட்டினால் 1401.22. அதைப் பிரித்துக் கிடைக்கும் வர்க்கச் சராசரியிலிருந்து 225-ஐக் கழித்தாலும் அதே விலக்க வர்க்கச் சராசரி கிடைக்கும். முழுத் துல்லியத்துடன் திட்டவிலக்கம் சுமார் 2.92 செ.மீ. ஒரு தசம இடத்துக்குத் தோராயமாக்கினால் 2.9 செ.மீ.'],
      ['Find the arithmetic mean of the six readings.', 'ஆறு மழையளவுகளின் கூட்டுச் சராசரியைக் காண்க.'], [1, 2]
    ),
    'c10-8-example-8-6': standardDeviation(
      ['There are ten marks with a non-integer mean. The assumed mean is a convenient reference for subtraction. It can differ from the true mean.',
       'பத்து மதிப்பெண்கள் உள்ளன. அவற்றின் சராசரி முழு எண் அல்ல. ஊகச் சராசரி என்பது கழிப்பதற்கு வசதியான குறிப்பு மதிப்பு. அது உண்மைச் சராசரியிலிருந்து மாறலாம்.'],
      ['Choose 35 as a reference so the deviations are small integers. Since these deviations need not sum to zero, subtract the square of their mean from the mean of their squares before taking the square root.',
       'விலக்கங்கள் சிறிய முழு எண்களாக அமைய 35-ஐக் குறிப்பு மதிப்பாகத் தேர்ந்தெடுக்கவும். இவ்விலக்கங்களின் கூடுதல் பூச்சியம் ஆக வேண்டியதில்லை. வர்க்கமூலம் எடுப்பதற்கு முன், விலக்கங்களின் வர்க்கச் சராசரியிலிருந்து அவற்றின் சராசரியின் வர்க்கத்தைக் கழிக்கவும்.'],
      ['The original values total 359 and their squares total 13333. Applying the direct variance formula to these totals gives 44.49, the same value as the assumed-mean method.',
       'தொடக்க மதிப்புகளின் கூடுதல் 359. அவற்றின் வர்க்கங்களின் கூடுதல் 13333. இவற்றுக்கு நேரடி விலக்க வர்க்கச் சராசரிச் சூத்திரத்தைப் பயன்படுத்தினால் 44.49 கிடைக்கும். அது ஊகச் சராசரி முறை விடைக்கு சமம்.'],
      ['Take 35 as the assumed mean.', '35-ஐ ஊகச் சராசரியாகக் கொள்க.'], [1, 2]
    ),
    'c10-8-example-8-7': standardDeviation(
      ['Eight amounts are five units apart. The question specifically asks for the step-deviation method. One coded step represents five original units.',
       'எட்டு செலவுத் தொகைகளும் தலா ஐந்து அலகுகள் இடைவெளியில் உள்ளன. படி விலக்க முறை கேட்கப்பட்டுள்ளது. ஒரு படி என்பது தொடக்க அலகுகளில் ஐந்தைக் குறிக்கிறது.'],
      ['Choose 20 as the assumed mean. Subtract 20 and divide by 5 to obtain the small integer codes. Find the code variance, take the square root and multiply by 5 to recover the original units.',
       '20-ஐ ஊகச் சராசரியாகக் கொள்க. 20-ஐக் கழித்து 5-ஆல் வகுத்து சிறிய முழு எண் படி விலக்கங்களைப் பெறுக. அவற்றின் விலக்க வர்க்கச் சராசரியின் வர்க்கமூலத்தை எடுத்து 5-ஆல் பெருக்கினால் தொடக்க அலகுகளில் திட்டவிலக்கம் கிடைக்கும்.'],
      ['Around the actual mean 22.5, the squared deviations sum to 1050. Dividing by eight gives variance 131.25, exactly 25 times the coded variance 5.25. Keep the root unrounded until the last step to get 11.46. The textbook’s intermediate rounding gives 11.45.',
       'உண்மைச் சராசரி 22.5-லிருந்து விலக்க வர்க்கங்களின் கூடுதல் 1050. எட்டால் வகுத்தால் 131.25 கிடைக்கிறது. அது படி விலக்க வர்க்கச் சராசரி 5.25-இன் சரியான 25 மடங்கு. வர்க்கமூலத்தை இறுதி வரை தோராயமாக்காமல் வைத்தால் 11.46 கிடைக்கும். பாடநூல் இடையில் தோராயமாக்குவதால் 11.45 கிடைக்கிறது.'],
      ['Use 20 as the reference and 5 as the common step.', '20-ஐக் குறிப்பு மதிப்பாகவும் 5-ஐப் பொதுப் படியாகவும் கொள்க.'], [2, 2]
    ),
    'c10-8-example-8-8': standardDeviation(
      ['Compare the spread of the original five values and the five values obtained by adding three to each value. Both lists have five observations.',
       'தொடக்க ஐந்து மதிப்புகளின் பரவலையும், ஒவ்வொரு மதிப்புடனும் மூன்றைக் கூட்டிப் பெற்ற ஐந்து மதிப்புகளின் பரவலையும் ஒப்பிட வேண்டும். இரு பட்டியல்களிலும் ஐந்து மதிப்புகள் உள்ளன.'],
      ['Compute the original standard deviation. Add three to each value and compute the new mean and mean of squares. Also compare the signed deviations from each list’s own mean.',
       'தொடக்கத் திட்டவிலக்கத்தைக் காண்க. ஒவ்வொரு மதிப்புடனும் மூன்றைக் கூட்டிப் புதிய சராசரியையும் வர்க்கச் சராசரியையும் காண்க. ஒவ்வொரு பட்டியலின் சொந்தச் சராசரியிலிருந்து உள்ள குறியுடனான விலக்கங்களையும் ஒப்பிடுக.'],
      ['The old mean is 8 and the new mean is 11. In increasing order, both lists have deviations −4, −1, 0, 2 and 3. Hence both have squared-deviation sum 30 and variance 6.',
       'பழைய சராசரி 8, புதிய சராசரி 11. ஏறுவரிசையில் இரு பட்டியல்களின் விலக்கங்களும் −4, −1, 0, 2, 3. எனவே இரண்டிலும் விலக்க வர்க்கக் கூடுதல் 30, விலக்க வர்க்கச் சராசரி 6.'],
      ['List the original five observations.', 'தொடக்க ஐந்து தரவு மதிப்புகளை எழுதுக.'], [2, 2]
    )
  });
})();

(() => {
  'use strict';
  const both = ([en, ta]) => ({ en, ta });
  const example = (understand, plan, verify, opening, groups, historicalMarks) => ({
    understand: both(understand), plan: both(plan), verify: both(verify),
    stages: groups.map(([marks, ...indexes]) => ({ indexes, marks })),
    working: { 0: both(opening) },
    ...(historicalMarks ? { historicalMarks } : {})
  });

  Object.assign(window.TriggleG10SocratesChapter8, {
    'c10-8-example-8-9': example(
      ['Find the spread of the five original values and then of five new values obtained by multiplying each original value by four.',
       'தொடக்க ஐந்து மதிப்புகளின் பரவலையும், ஒவ்வொரு மதிப்பையும் நான்கால் பெருக்கிக் கிடைக்கும் புதிய ஐந்து மதிப்புகளின் பரவலையும் காண வேண்டும்.'],
      ['Calculate the two standard deviations using the direct method. The new mean is also four times the old mean, so this comparison should show a fourfold change in standard deviation.',
       'இரு திட்டவிலக்கங்களையும் நேரடி முறையில் காண்க. புதிய சராசரி பழைய சராசரியின் நான்கு மடங்கு. ஆகவே திட்டவிலக்கமும் நான்கு மடங்காக மாற வேண்டும்.'],
      ['The original deviations from 5 are −3, −2, 0, 2 and 3. The new deviations from 20 are −12, −8, 0, 8 and 12. Their squares are 16 times as large. Taking square roots accounts for the factor of four.',
       '5-லிருந்து உள்ள தொடக்க விலக்கங்கள் −3, −2, 0, 2, 3. 20-லிருந்து உள்ள புதிய விலக்கங்கள் −12, −8, 0, 8, 12. அவற்றின் வர்க்கங்கள் 16 மடங்கு. வர்க்கமூலம் எடுத்தால் நான்கு மடங்கு கிடைக்கும்.'],
      ['Write the original and scaled data.', 'தொடக்கத் தரவையும் பெருக்கிய தரவையும் எழுதுக.'], [[2, 0, 1], [2, 2]]
    ),
    'c10-8-example-8-10': example(
      ['Here n is a positive integer. The data contain each natural number from 1 through n once. The requested variance is an average of squared deviations, so divide by n.',
       'இங்கு n ஒரு மிகை முழு எண். 1 முதல் n வரையிலான ஒவ்வொரு இயல் எண்ணும் ஒருமுறை வருகிறது. கேட்ட விலக்க வர்க்கச் சராசரி விலக்கங்களின் வர்க்கச் சராசரி என்பதால் n-ஆல் வகுக்க வேண்டும்.'],
      ['Use the formulas for the sum of the first n integers and the sum of their squares. Find the mean first. To combine the two terms in the variance, express both with denominator 12.',
       'முதல் n இயல் எண்களின் கூடுதலுக்கும் அவற்றின் வர்க்கக் கூடுதலுக்கும் உள்ள சூத்திரங்களைப் பயன்படுத்துக. முதலில் சராசரியைக் காண்க. விலக்க வர்க்கச் சராசரியின் இரு உறுப்புகளையும் இணைக்க, இரண்டையும் பகுதி 12 உடன் எழுதுக.'],
      ['For n = 3 the list is 1, 2, 3. Its mean is 2 and its squared deviations are 1, 0 and 1. The variance is two thirds, and substituting 3 into the general expression gives the same value.',
       'n = 3 எனில் பட்டியல் 1, 2, 3. அதன் சராசரி 2. விலக்க வர்க்கங்கள் 1, 0, 1. விலக்க வர்க்கச் சராசரி மூன்றில் இரண்டு பங்கு. பொதுச் சமன்பாட்டில் 3-ஐப் பிரதியிட்டாலும் அதே மதிப்பு கிடைக்கும்.'],
      ['Take the n observations from 1 to n.', '1 முதல் n வரையான n மதிப்புகளை எடுத்துக்கொள்க.'], [[2, 0, 1], [3, 2]], 5
    ),
    'c10-8-example-8-11': example(
      ['The seven entries in the top row are observation values in hours. The frequency below an hour count tells how many of the 48 students reported that value.',
       'மேல் நிரையின் ஏழு மதிப்புகள் மணி நேரங்களில் உள்ளன. ஒவ்வொரு மணி நேர எண்ணிக்கைக்குக் கீழுள்ள நிகழ்வெண், அந்த மதிப்பைக் கூறிய 48 மாணவர்களில் எத்தனை பேர் என்பதைத் தெரிவிக்கிறது.'],
      ['Find the mean by weighting each hour count by the number of students. Now measure each value’s deviation from that mean. Weight its square by the same frequency before averaging.',
       'ஒவ்வொரு மணி நேர எண்ணிக்கையையும் அதற்குரிய மாணவர் எண்ணிக்கையால் பெருக்கிச் சராசரி காண்க. பின் ஒவ்வொரு மதிப்பும் அந்தச் சராசரியிலிருந்து எவ்வளவு விலகுகிறது என்பதைக் காண்க. அதன் வர்க்கத்தை மீண்டும் அதே நிகழ்வெண்ணால் பெருக்கிச் சராசரி காண்க.'],
      ['The weighted sum of the raw squares is 4012. Dividing by 48 and subtracting 81 gives variance 31 over 12, the same result as the weighted deviations from 9.',
       'தொடக்க வர்க்கங்களின் எடையிட்ட கூடுதல் 4012. 48-ஆல் வகுத்து 81-ஐக் கழித்தால் 31-ஐ 12-ஆல் வகுத்த விலக்க வர்க்கச் சராசரி கிடைக்கும். அது 9-லிருந்து கணக்கிட்ட எடையிட்ட விலக்க முடிவுடன் பொருந்துகிறது.'],
      ['Find the total frequency and the weighted total of hours.', 'மொத்த நிகழ்வெண்ணையும் எடையிட்ட மணி நேரக் கூடுதலையும் காண்க.'], [[1, 0, 1], [2, 2]]
    ),
    'c10-8-example-8-12': example(
      ['The mark values are exact, and each appears according to the frequency row. The choice of 8 as an assumed mean is a computational reference.',
       'மதிப்பெண்கள் தனி மதிப்புகளாகக் கொடுக்கப்பட்டுள்ளன. ஒவ்வொன்றும் நிகழ்வெண் நிரையில் உள்ள அளவு இடம்பெறுகிறது. 8 என்பது கணக்கிட வசதியாக எடுத்த ஊகச் சராசரி.'],
      ['Subtract 8 from every mark and weight each deviation and each squared deviation by the correct frequency. The average deviation is not zero, so subtract its square in the variance formula.',
       'ஒவ்வொரு மதிப்பெண்ணிலிருந்தும் 8-ஐக் கழித்து, ஒவ்வொரு விலக்கத்தையும் அதன் வர்க்கத்தையும் உரிய நிகழ்வெண்ணால் பெருக்குக. சராசரி விலக்கம் பூச்சியம் அல்ல. அதன் வர்க்கத்தை விலக்க வர்க்கச் சராசரிச் சூத்திரத்தில் கழிக்க வேண்டும்.'],
      ['Using the original marks gives weighted total 236 and weighted square total 2160. Divide each by 29 and apply the direct formula. The variance is 6944 over 841.',
       'தொடக்க மதிப்பெண்களைப் பயன்படுத்தினால் எடையிட்ட கூடுதல் 236, எடையிட்ட வர்க்கக் கூடுதல் 2160. இரண்டையும் 29-ஆல் வகுத்து நேரடிச் சூத்திரத்தைப் பயன்படுத்துக. விலக்க வர்க்கச் சராசரி 6944-ஐ 841-ஆல் வகுத்த மதிப்பு.'],
      ['Choose 8 as the assumed mean and find the total frequency.', '8-ஐ ஊகச் சராசரியாகக் கொண்டு மொத்த நிகழ்வெண்ணைக் காண்க.'], [[1, 0], [2, 1], [2, 2]], 5
    ),
    'c10-8-example-8-13': example(
      ['The marks are grouped into intervals of width ten. A midpoint describes the whole interval for this estimate. The frequencies count students in those intervals.',
       'மதிப்பெண்கள் பத்து அகலம் கொண்ட பிரிவுகளாகத் தொகுக்கப்பட்டுள்ளன. இந்த மதிப்பீட்டுக்கு ஒரு பிரிவின் மைய மதிப்பு முழுப் பிரிவையும் குறிக்கிறது. அப்பிரிவுகளில் உள்ள மாணவர்களை நிகழ்வெண்கள் எண்ணுகின்றன.'],
      ['Code each midpoint by subtracting 35 and dividing by ten. Use the frequencies to average the codes and the code squares. Multiply the coded standard deviation by ten to return to marks.',
       'ஒவ்வொரு மைய மதிப்பிலிருந்தும் 35-ஐக் கழித்துப் பத்தால் வகுத்து படி விலக்கம் பெறுக. படி விலக்கங்களுக்கும் அவற்றின் வர்க்கங்களுக்கும் நிகழ்வெண்களை வைத்து சராசரி காண்க. விடையை மதிப்பெண் அலகில் பெற படி விலக்கத்தின் திட்டவிலக்கத்தைப் பத்தால் பெருக்குக.'],
      ['Without coding, the weighted total of midpoints is 2185 and the weighted square total is 86975. Dividing each by 71 and applying the direct method gives a standard deviation of about 16.67 marks.',
       'படி விலக்கம் இல்லாமல் நேரடியாகக் கணக்கிட்டால் மைய மதிப்புகளின் எடையிட்ட கூடுதல் 2185, எடையிட்ட வர்க்கக் கூடுதல் 86975. இரண்டையும் 71-ஆல் வகுத்து நேரடி முறையைப் பயன்படுத்தினால் சுமார் 16.67 மதிப்பெண்கள் திட்டவிலக்கமாகக் கிடைக்கும்.'],
      ['Read the midpoints and frequencies, then choose 35 and ten for the step-deviation calculation.', 'மைய மதிப்புகளையும் நிகழ்வெண்களையும் வாசித்து, படி விலக்கக் கணக்குக்கு 35 மற்றும் பத்தைத் தேர்ந்தெடுக்கவும்.'], [[1, 0], [2, 1], [2, 2]]
    ),
    'c10-8-example-8-14': example(
      ['The given mean and standard deviation use a wrong entry of 8. The corrected entry is 23. Replacing one entry leaves the number of observations at 15.',
       'கொடுக்கப்பட்ட சராசரியும் திட்டவிலக்கமும் தவறாகப் பதிந்த 8-ஐப் பயன்படுத்துகின்றன. சரியான மதிப்பு 23. ஒரு பதிவை மாற்றினாலும் தரவு எண்ணிக்கை 15 ஆகவே உள்ளது.'],
      ['Recover the sum and square sum from the old mean and variance. In the first total replace 8 with 23. In the second replace the square of 8 with the square of 23. Recalculate using the two corrected totals.',
       'பழைய சராசரியையும் விலக்க வர்க்கச் சராசரியையும் பயன்படுத்திக் கூடுதலையும் வர்க்கக் கூடுதலையும் பெறுக. முதல் கூடுதலில் 8-க்கு பதில் 23-ஐச் சேர்க்கவும். இரண்டாவதில் 8-இன் வர்க்கத்துக்கு பதில் 23-இன் வர்க்கத்தைச் சேர்க்கவும். திருத்தப்பட்ட இரு கூடுதல்களிலிருந்து மறுகணக்கிடுக.'],
      ['Use the old mean 10 as a reference. Replacing the deviation −2 by 13 changes the sum of deviations from zero to 15. The squared-deviation sum changes from 375 to 540. The mean deviation is one, giving variance 36 minus 1, or 35.',
       'பழைய சராசரி 10-ஐக் குறிப்பு மதிப்பாகக் கொள்ளுங்கள். விலக்கம் −2-க்கு பதில் 13 வருவதால் விலக்கக் கூடுதல் பூச்சியத்திலிருந்து 15 ஆகிறது. விலக்க வர்க்கக் கூடுதல் 375-லிருந்து 540 ஆகிறது. சராசரி விலக்கம் ஒன்று. எனவே விலக்க வர்க்கச் சராசரி 36-லிருந்து ஒன்றைக் கழித்த 35.'],
      ['Correct the total and then find the new mean.', 'மொத்தத்தைக் திருத்திப் புதிய சராசரியைக் காண்க.'], [[1, 0], [2, 1], [2, 2]]
    ),
    'c10-8-example-8-15': example(
      ['The mean is 25.6. The coefficient 18.75 is expressed as a percentage of that mean. We need the spread value in the original units.',
       'சராசரி 25.6. மாறுபாட்டுக் கெழு 18.75 என்பது அந்தச் சராசரியின் சதவீதமாகும். தொடக்க அலகுகளிலேயே பரவல் மதிப்பைக் காண வேண்டும்.'],
      ['Turn 18.75 percent into the decimal 0.1875. Multiply the given mean by that proportion, which reverses the division by the mean in the coefficient formula.',
       '18.75 சதவீதத்தை 0.1875 என்ற தசமமாக மாற்றுக. அந்த விகிதத்தால் கொடுக்கப்பட்ட சராசரியைப் பெருக்குக. இது கெழுச் சூத்திரத்தில் சராசரியால் வகுப்பதன் எதிர்ச் செயல்.'],
      ['18.75 percent is three sixteenths. One sixteenth of 25.6 is 1.6, so three sixteenths is 4.8. Dividing back by 25.6 recovers the original percentage.',
       '18.75 சதவீதம் பதினாறில் மூன்று பங்கு. 25.6-இல் பதினாறில் ஒரு பங்கு 1.6. மூன்று பங்கு 4.8. 25.6-ஆல் திரும்ப வகுத்தால் தொடக்க சதவீதம் கிடைக்கும்.'],
      ['Identify the mean and the percentage.', 'சராசரியையும் சதவீதத்தையும் அடையாளம் காண்க.'], [[1, 0], [1, 1]]
    ),
    'c10-8-example-8-16': example(
      ['The table gives heights in centimetres and weights in kilograms, with variances in squared units. The English asks which varies more and the Tamil asks which is more consistent. The same percentage comparison answers both.',
       'அட்டவணை உயரங்களைச் சென்டிமீட்டரிலும் எடைகளைக் கிலோகிராமிலும் தருகிறது. விலக்க வர்க்கச் சராசரிகள் வர்க்க அலகுகளில் உள்ளன. ஆங்கிலத்தில் எந்தத் தரவு அதிகம் மாறுபடுகிறது என்றும் தமிழில் எந்தத் தரவு அதிக நிலைத்தன்மை உடையது என்றும் கேட்கப்படுகிறது. ஒரே சதவீத ஒப்பீடு இரு கேள்விகளுக்கும் விடை தரும்.'],
      ['Take the square root of each variance to obtain standard deviations in the units of its own mean. Divide each by that mean. Compare the resulting unit-free percentages.',
       'ஒவ்வொரு விலக்க வர்க்கச் சராசரியின் வர்க்கமூலத்தை எடுத்து அதன் சராசரியின் அலகிலேயே திட்டவிலக்கத்தைப் பெறுக. ஒவ்வொன்றையும் அதற்குரிய சராசரியால் வகுக்கவும். அலகற்ற சதவீதங்களை ஒப்பிடுக.'],
      ['At full precision the two ratios are 17 over 310 and 53 over 465. Cross-multiplication gives 7905 and 16430 respectively, so the second is larger. Heights therefore have the smaller relative spread.',
       'முழுத் துல்லியத்துடன் இரு விகிதங்களும் முறையே 17-ஐ 310-ஆல் வகுத்த மதிப்பும் 53-ஐ 465-ஆல் வகுத்த மதிப்பும் ஆகும். குறுக்குப் பெருக்கல்கள் முறையே 7905, 16430. இரண்டாவது விகிதம் அதிகம். எனவே உயரங்களின் சார்புப் பரவல் குறைவு.'],
      ['Read the two means and their corresponding variances from the table.', 'அட்டவணையில் இரு சராசரிகளையும் அவற்றிற்குரிய விலக்க வர்க்கச் சராசரிகளையும் வாசிக்கவும்.'], [[1, 0], [1, 1], [1, 2], [1, 3]]
    )
  });

  Object.assign(window.TriggleG10SocratesChapter8, {
    'c10-8-example-8-17': example(
      ["Read each path from the root to a leaf as a pair. The first number comes from the first die and the second number comes from the second die.",
       "மரத்தின் தொடக்கத்திலிருந்து இறுதிவரை செல்லும் ஒவ்வொரு பாதையையும் ஓர் இணையாக வாசிக்கவும். முதல் எண் முதல் பகடைக்கும் இரண்டாம் எண் இரண்டாம் பகடைக்கும் உரியது."],
      ["Make six first-die branches. From each branch draw six labelled second-die branches and list the pairs in six rows.",
       "முதல் பகடைக்கு ஆறு கிளைகளை வரைக. ஒவ்வொன்றிலிருந்தும் இரண்டாம் பகடைக்கான ஆறு பெயரிட்ட கிளைகளை வரைந்து, இணைகளை ஆறு வரிசைகளாக எழுதுக."],
      ["A six-by-six table gives the same list. For example the path 2 then 5 gives (2,5), and the distinct path 5 then 2 gives (5,2).",
       "ஆறுக்கு ஆறு அட்டவணையும் இதே பட்டியலைத் தரும். 2-க்குப் பின் 5 வரும் பாதை (2,5) ஆகும். 5-க்குப் பின் 2 வரும் வேறு பாதை (5,2) ஆகும்."],
      ["Start with one branch for each of the six faces of the first die.", "முதல் பகடையின் ஆறு முகங்களுக்கும் தலா ஒரு கிளையைத் தொடங்குக."], [[1, 0], [2, 1], [1, 2]]
    ),
    'c10-8-example-8-18': example(
      ["Each of the nine individual balls is equally likely to be drawn. Green is the only other colour in this bag.",
       "ஒன்பது பந்துகளில் ஒவ்வொன்றும் எடுக்கப்படுவதற்குச் சம வாய்ப்பு உண்டு. இப்பையில் உள்ள மற்ற ஒரே நிறம் பச்சை."],
      ["Count all balls first. Divide the blue count by that total, then take the complement for the second part.",
       "முதலில் மொத்தப் பந்துகளை எண்ணுக. நீலப் பந்துகளின் எண்ணிக்கையை மொத்தத்தால் வகுக்கவும். இரண்டாம் பகுதிக்கு நிரப்பு நிகழ்ச்சியைப் பயன்படுத்துக."],
      ["Count the four green balls directly. Four ninths added to five ninths accounts for all nine possible draws.",
       "நான்கு பச்சைப் பந்துகளை நேரடியாக எண்ணுக. ஒன்பதில் நான்கு பங்கையும் ஒன்பதில் ஐந்து பங்கையும் கூட்டினால் ஒன்பது வாய்ப்புகளும் கணக்கில் வருகின்றன."],
      ["Find the total number of balls.", "மொத்தப் பந்துகளின் எண்ணிக்கையைக் காண்க."], [[1, 0], [1, 1], [1, 2]]
    ),
    'c10-8-example-8-19': example(
      ["The dice are distinguished by their positions. Count ordered face pairs for the three conditions on their sum.",
       "பகடைகளை அவற்றின் இடத்தால் வேறுபடுத்தலாம். முக மதிப்புகளின் கூடுதல் பற்றிய மூன்று நிபந்தனைகளுக்கும் வரிசை இணைகளை எண்ண வேண்டும்."],
      ["List the pairs for sum 4. For sums above 10, consider 11 and 12 separately. For the third part compare 13 with the largest possible sum.",
       "கூடுதல் 4 தரும் இணைகளை எழுதுக. 10-ஐவிட அதிகமான கூடுதல்களுக்கு 11, 12 ஆகியவற்றைத் தனித்தனியாகக் கருதுக. மூன்றாம் பகுதியில் 13-ஐ மிகப்பெரிய கூடுதலுடன் ஒப்பிடுக."],
      ["In the six-by-six table, the sum-4 diagonal contains three entries. The last two sum diagonals contain two and one entries. Every entry has sum at most 12.",
       "ஆறுக்கு ஆறு அட்டவணையில் கூடுதல் 4 உள்ள மூலைவிட்டத்தில் மூன்று உறுப்புகள் உள்ளன. கடைசி இரு கூடுதல் மூலைவிட்டங்களில் இரண்டு மற்றும் ஓர் உறுப்பு உள்ளன. எல்லா உறுப்புகளின் கூடுதலும் அதிகபட்சம் 12."],
      ["Count the full sample space of both dice.", "இரு பகடைகளின் முழுக் கூறுவெளியை எண்ணுக."], [[1, 0], [1, 1], [1, 2], [2, 3]], 5
    ),
    'c10-8-example-8-20': example(
      ["Name the coins first and second so that head-tail and tail-head are distinct outcomes.",
       "தலை-பூ, பூ-தலை ஆகியவை வேறு விளைவுகள் என்பதை உணர நாணயங்களை முதல் நாணயம், இரண்டாம் நாணயம் எனக் குறிக்கவும்."],
      ["List the four equally likely ordered results and select the two with one head and one tail.",
       "சம வாய்ப்புள்ள நான்கு வரிசை விளைவுகளையும் எழுதி, ஒரு தலையும் ஒரு பூவும் உள்ள இரண்டைத் தேர்ந்தெடுக்கவும்."],
      ["Both-heads and both-tails account for two outcomes. Their complement also has probability one half.",
       "இரு தலைகளும் இரு பூக்களும் சேர்ந்து இரண்டு விளைவுகள். அவற்றின் நிரப்பு நிகழ்ச்சியின் நிகழ்தகவும் அரை."],
      ["Write the four ordered coin outcomes.", "நாணயங்களின் நான்கு வரிசை விளைவுகளையும் எழுதுக."], [[1, 0], [1, 1]], 2
    ),
    'c10-8-example-8-21': example(
      ["Each complete week contributes one Saturday. Use the textbook model in which the seven possible starting weekdays have equal probability.",
       "ஒவ்வொரு முழு வாரமும் ஒரு சனிக்கிழமையைத் தரும். ஏழு தொடக்கக் கிழமைகளுக்கும் சம வாய்ப்பு என்ற பாடநூல் மாதிரியைப் பயன்படுத்துக."],
      ["Divide 366 by seven and list the starting weekdays for which Saturday lies among the two extra days.",
       "366-ஐ ஏழால் வகுக்கவும். மீதமுள்ள இரண்டு நாட்களில் சனிக்கிழமை வரும் தொடக்கக் கிழமைகளை எழுதுக."],
      ["If the year starts on Friday or Saturday, one extra day is Saturday. None of the five other starting weekdays gives an extra Saturday.",
       "ஆண்டு வெள்ளி அல்லது சனியில் தொடங்கினால் மீதமுள்ள நாட்களில் ஒன்று சனி. மற்ற ஐந்து தொடக்கக் கிழமைகளிலும் கூடுதலாகச் சனி வராது."],
      ["Count the weeks and the days left over.", "முழு வாரங்களையும் மீதமுள்ள நாட்களையும் எண்ணுக."], [[1, 0, 1], [1, 2]], 2
    ),
    'c10-8-example-8-22': example(
      ["One outcome contains both the face of the die and the face of the coin. Both conditions must hold for that outcome.",
       "ஒரு விளைவில் பகடையின் முகமும் நாணயத்தின் முகமும் உள்ளன. அவ்விளைவுக்கு இரு நிபந்தனைகளும் பொருந்த வேண்டும்."],
      ["Branch first by the six die faces and then by head or tail. Keep the head leaf under each odd face.",
       "முதலில் பகடையின் ஆறு முகங்களாகவும் பின்னர் தலை அல்லது பூ எனவும் கிளை பிரிக்கவும். ஒவ்வோர் ஒற்றை முகத்தின் கீழும் தலை வரும் கிளையைத் தேர்ந்தெடுக்கவும்."],
      ["Half the die faces are odd and the independent coin shows head half the time. The product is one quarter.",
       "பகடை முகங்களில் பாதி ஒற்றை எண்கள். சார்பற்ற நாணயத்தில் தலை வருவதற்கும் அரை வாய்ப்பு. இவற்றின் பெருக்கல் கால்பங்கு."],
      ["Write the sample space using the tree branches.", "மரக்கிளைகளைப் பயன்படுத்திக் கூறுவெளியை எழுதுக."], [[1, 0], [1, 1]], 2
    ),
    'c10-8-example-8-23': example(
      ["The unknowns are counts of red and black balls. Each colour probability has the same positive denominator, the total ball count.",
       "சிவப்பு மற்றும் கருப்புப் பந்துகளின் எண்ணிக்கைகள் தெரியாதவை. ஒவ்வொரு நிற நிகழ்தகவுக்கும் நேர்மமான ஒரே பகுதி, அதாவது மொத்தப் பந்து எண்ணிக்கை, உள்ளது."],
      ["Let red be x and black be twice x. Use the ratio of green to red probabilities to solve for x, then find the two requested counts.",
       "சிவப்புப் பந்துகளின் எண்ணிக்கையை x எனவும் கருப்பை அதன் இருமடங்கு எனவும் கொள்க. பச்சை, சிவப்பு நிகழ்தகவுகளின் விகிதத்திலிருந்து x-ஐக் கண்டு கேட்ட இரு எண்ணிக்கைகளையும் பெறுக."],
      ["Counts 6 green, 2 red and 4 black sum to 12. Green is three times red and black is twice red, as required.",
       "6 பச்சை, 2 சிவப்பு, 4 கருப்பு ஆகியவை சேர்ந்து 12. கேட்டபடி பச்சை சிவப்பின் மும்மடங்கும் கருப்பு சிவப்பின் இருமடங்கும் ஆகும்."],
      ["Write each colour count and the total in terms of x.", "ஒவ்வொரு நிறத்தின் எண்ணிக்கையையும் மொத்தத்தையும் x-ஐக் கொண்டு எழுதுக."], [[1, 0], [2, 1], [1, 2]]
    ),
    'c10-8-example-8-24': example(
      ["Each of the 12 labels is equally likely. Classify the labels by divisibility and keep 1 separate from both primes and composites.",
       "12 எண்களுக்கும் சம வாய்ப்பு. வகுபடும் தன்மையைப் பொறுத்து எண்களை வகைப்படுத்துக. 1 பகா எண்களிலும் பகு எண்களிலும் சேராது."],
      ["Count the single label 7. List five primes and six composites, then divide each count by 12.",
       "7 என்ற ஓர் எண்ணை எண்ணுக. ஐந்து பகா எண்களையும் ஆறு பகு எண்களையும் பட்டியலிடுக. ஒவ்வொரு எண்ணிக்கையையும் 12-ஆல் வகுக்கவும்."],
      ["The five primes, six composites and the separate label 1 account for every sector. The probabilities of those three groups sum to one.",
       "ஐந்து பகா எண்கள், ஆறு பகு எண்கள் மற்றும் தனியாக 1 சேர்ந்து எல்லாப் பகுதிகளையும் தருகின்றன. இந்த மூன்று குழுக்களின் நிகழ்தகவுகளின் கூடுதல் ஒன்று."],
      ["Read the 12 outcomes from the spinner.", "சுழல் அட்டையிலிருந்து 12 விளைவுகளையும் வாசிக்கவும்."], [[1, 0], [1, 1], [1, 2], [1, 3]]
    ),
    'c10-8-example-8-25': example(
      ["The given overlap contributes to both individual probabilities. The union counts that overlap once.",
       "கொடுக்கப்பட்ட வெட்டுப்பகுதி இரு தனி நிகழ்தகவுகளிலும் உள்ளது. சேர்ப்பில் அது ஒருமுறை மட்டும் எண்ணப்படும்."],
      ["Add the two individual probabilities and subtract the common probability once.",
       "இரு தனி நிகழ்தகவுகளையும் கூட்டிப் பொது நிகழ்தகவை ஒருமுறை கழிக்கவும்."],
      ["The disjoint parts are A only 0.28, both 0.09 and B only 0.33. Their sum is 0.70, leaving 0.30 for neither event.",
       "பொதுவில்லாத பகுதிகள் A மட்டும் 0.28, இரண்டும் 0.09, B மட்டும் 0.33. இவற்றின் கூடுதல் 0.70. எந்த நிகழ்ச்சியும் நிகழாததற்கு 0.30 மீதம்."],
      ["Identify the two individual probabilities and their overlap.", "இரு தனி நிகழ்தகவுகளையும் அவற்றின் வெட்டுப்பகுதியையும் அடையாளம் காண்க."], [[1, 0], [2, 1]]
    ),
    'c10-8-example-8-26': example(
      ["One selected flower belongs to just one of the three colour groups. Yellow and red are mutually exclusive.",
       "தேர்ந்தெடுக்கும் ஒரு பூ மூன்று நிறக் குழுக்களில் ஒன்றில்தான் இருக்கும். மஞ்சளும் சிவப்பும் ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகள்."],
      ["Add the yellow and red counts and divide by the count of all three colours.",
       "மஞ்சள் மற்றும் சிவப்புப் பூக்களின் எண்ணிக்கைகளைக் கூட்டி, மூன்று நிறப் பூக்களின் மொத்தத்தால் வகுக்கவும்."],
      ["The only excluded colour is white. Remove its 50 chances out of 200 to obtain 150 out of 200 again.",
       "விடுபடும் ஒரே நிறம் வெள்ளை. 200 வாய்ப்புகளிலிருந்து அதற்கான 50 வாய்ப்புகளை நீக்கினால் மீண்டும் 200-இல் 150 கிடைக்கும்."],
      ["Count the total and the two favourable colour groups.", "மொத்தத்தையும் சாதகமான இரு நிறக் குழுக்களையும் எண்ணுக."], [[1, 0], [1, 1]], 2
    ),
    'c10-8-example-8-27': example(
      ["A doublet means that both dice show the same face. The word “or” includes results that meet both conditions.",
       "இரட்டிப்பு விளைவில் இரு பகடைகளிலும் ஒரே முக மதிப்பு வரும். “அல்லது” என்பது இரு நிபந்தனைகளையும் நிறைவேற்றும் விளைவுகளையும் உள்ளடக்கும்."],
      ["List the equal-face pairs and the pairs summing to 4. Identify the common pair and remove its duplicate before dividing by 36.",
       "சம முக இணைகளையும் கூடுதல் 4 தரும் இணைகளையும் எழுதுக. பொது இணையை அடையாளம் கண்டு இருமுறை எண்ணப்பட்டதை ஒருமுறை நீக்கிய பின் 36-ஆல் வகுக்கவும்."],
      ["Keep all six doublets. Of the sum-4 outcomes, only (1,3) and (3,1) add new pairs. That gives eight distinct results.",
       "ஆறு சம முக இணைகளையும் எடுத்துக்கொள்ளுங்கள். கூடுதல் 4 தரும் இணைகளில் (1,3), (3,1) மட்டுமே புதியவை. ஆகவே எட்டு வேறுபட்ட விளைவுகள் கிடைக்கின்றன."],
      ["List the sample size and both event sets.", "கூறுவெளி எண்ணிக்கையையும் இரு நிகழ்ச்சிகளின் கணங்களையும் எழுதுக."], [[2, 0], [1, 1], [2, 2]], 5
    ),
    'c10-8-example-8-28': example(
      ["The first part counts at least one event. The second part asks for neither event, the complement of that union.",
       "முதல் பகுதி குறைந்தது ஒரு நிகழ்ச்சியைக் கணக்கிடுகிறது. இரண்டாம் பகுதி எந்த நிகழ்ச்சியும் நிகழாததைக் கேட்கிறது. அது சேர்ப்பின் நிரப்பு நிகழ்ச்சி."],
      ["Compute the union by subtracting the overlap once. Subtract the resulting probability from one for the second answer.",
       "வெட்டுப்பகுதியை ஒருமுறை கழித்துச் சேர்ப்பைக் கணக்கிடவும். இரண்டாம் விடைக்கு அந்த நிகழ்தகவை ஒன்றிலிருந்து கழிக்கவும்."],
      ["The disjoint parts A only, both, B only and neither have probabilities 1/8, 1/8, 3/8 and 3/8 respectively. All four sum to one.",
       "A மட்டும், இரண்டும், B மட்டும், இரண்டும் இல்லை என்ற தனித்தனி பகுதிகளின் நிகழ்தகவுகள் முறையே 1/8, 1/8, 3/8, 3/8. நான்கின் கூடுதல் ஒன்று."],
      ["Record the three given probabilities.", "கொடுக்கப்பட்ட மூன்று நிகழ்தகவுகளையும் எழுதுக."], [[1, 0], [1, 1], [1, 2]]
    ),
    'c10-8-example-8-29': example(
      ["There are 100 equally likely door numbers. Some numbers satisfy two or all three of the even, square and cube conditions.",
       "சம வாய்ப்புள்ள 100 கதவு எண்கள் உள்ளன. சில எண்கள் இரட்டை எண், முழு வர்க்கம், முழு கன எண் ஆகிய நிபந்தனைகளில் இரண்டையோ மூன்றையுமோ நிறைவேற்றுகின்றன."],
      ["Count each set, then each pairwise intersection. Subtract the pairwise overlaps and add back the triple overlap before dividing by 100.",
       "ஒவ்வொரு கணத்தையும் பின்னர் இரு கணங்களின் வெட்டுகளையும் எண்ணுக. இரட்டைப் பொது எண்ணிக்கைகளைக் கழித்து மும்மைப் பொது எண்ணிக்கையை மீண்டும் கூட்டிய பின் 100-ஆல் வகுக்கவும்."],
      ["Count all 50 evens first, then the five odd squares. Among the odd cubes, 1 is already included, so only 27 adds another door. The total is 56.",
       "முதலில் 50 இரட்டை எண்களையும் பின்னர் ஐந்து ஒற்றை வர்க்க எண்களையும் எண்ணுக. ஒற்றை கன எண்களில் 1 ஏற்கெனவே உள்ளது. 27 மட்டும் கூடுதலாகச் சேர்கிறது. மொத்தம் 56."],
      ["List the three sets or their counts before finding the overlaps.", "வெட்டுகளைக் காணும் முன் மூன்று கணங்களையோ அவற்றின் எண்ணிக்கைகளையோ எழுதுக."], [[2, 0], [2, 1], [2, 2]]
    ),
    'c10-8-example-8-30': example(
      ["The 18 students in both groups are included in both printed group counts. “Exactly one” is the union of the two separate one-group regions.",
       "இரு குழுக்களிலும் உள்ள 18 மாணவர்கள் கொடுக்கப்பட்ட இரு குழு எண்ணிக்கைகளிலும் அடங்குவர். “ஒன்றில் மட்டும்” என்பது தனித்தனி இரு ஒரு குழுப் பகுதிகளின் சேர்ப்பு."],
      ["Subtract 18 from each group count and divide each result by 50. Then add those two probabilities because the regions are disjoint.",
       "ஒவ்வொரு குழு எண்ணிக்கையிலிருந்தும் 18-ஐக் கழித்து, கிடைக்கும் மதிப்பை 50-ஆல் வகுக்கவும். இரு பகுதிகளும் ஒன்றையொன்று விலக்குவதால் அவற்றின் நிகழ்தகவுகளைக் கூட்டுக."],
      ["The four regions contain 10 NCC only, 18 both, 12 NSS only and 10 neither. Their counts add to 50, and exactly one has 22 students.",
       "நான்கு பகுதிகளில் NCC மட்டும் 10, இரண்டும் 18, NSS மட்டும் 12, இரண்டும் இல்லை 10 பேர். மொத்தம் 50 பேர். ஒன்றில் மட்டும் 22 பேர் உள்ளனர்."],
      ["Set up the class size, each group count and their overlap.", "வகுப்பின் எண்ணிக்கை, ஒவ்வொரு குழுவின் எண்ணிக்கை, பொதுவான எண்ணிக்கை ஆகியவற்றை எழுதுக."], [[1, 0], [1, 1], [1, 2], [1, 3]]
    ),
    'c10-8-example-8-31': example(
      ["The question asks for an upper bound on B. The probability of at least one selection can be at most one.",
       "கேள்வி B-க்கான மேல் வரம்பைக் கேட்கிறது. குறைந்தது ஒருவர் தேர்வாவதன் நிகழ்தகவு அதிகபட்சம் ஒன்று."],
      ["Expand the union probability and substitute 0.5 for A and 0.3 for the intersection. Rearrange the inequality for P(B).",
       "சேர்ப்பு நிகழ்தகவை விரித்து, A-க்கு 0.5-ஐயும் வெட்டுக்கு 0.3-ஐயும் பதிலிடுக. சமனிலியை P(B)-க்காக மாற்றி எழுதுக."],
      ["The bound is attained with probabilities 0.2 for A only, 0.3 for both and 0.5 for B only. These three numbers total one and B has probability 0.8.",
       "A மட்டும் 0.2, இரண்டும் 0.3, B மட்டும் 0.5 என இருந்தால் மேல் வரம்பு அடையப்படும். மூன்றின் கூடுதல் ஒன்று. B-ன் நிகழ்தகவு 0.8."],
      ["Write the given probabilities and the bound on their union.", "கொடுக்கப்பட்ட நிகழ்தகவுகளையும் அவற்றின் சேர்ப்புக்கான வரம்பையும் எழுதுக."], [[1, 0], [1, 1]], 2
    )
  });
})();
