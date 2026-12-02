/* TN SCERT Grade 10, prescribed Tamil textbook p.94 (2025), Exercise 3.1. */
(() => {
  'use strict';
  const tex = (latex,fallback) => ({latex,fallback});
  const solve = (part,formula) => ['கீழ்க்காணும் மூன்று மாறிகளில் அமைந்த ஒருங்கமை நேரியல் சமன்பாட்டுத் தொகுப்புகளைத் தீர்க்க. ('+part+') ',formula];
  const nature = (part,formula) => ['கீழ்க்காணும் சமன்பாட்டுத் தொகுப்புகளின் தீர்வுகளின் தன்மையைக் காண்க. ('+part+') ',formula];
  const systems = [
    {number:'1-i',prompt:solve('i',tex('\\begin{aligned}x+y+z&=5\\\\2x-y+z&=9\\\\x-2y+3z&=16\\end{aligned}','x+y+z=5; 2x−y+z=9; x−2y+3z=16')),
      reasons:['இரண்டாம் சமன்பாட்டிலிருந்து முதல் சமன்பாட்டைக் கழிக்க.','மூன்றாம் சமன்பாட்டிலிருந்தும் முதல் சமன்பாட்டைக் கழிக்க.','x ஐ y மூலம் எழுதி முதல் சமன்பாட்டில் பிரதியிடுக.','z க்குப் பெறப்பட்ட கோவையைப் பிரதியிட்டு y ஐக் காண்க.','x மற்றும் z ஐக் கண்டு மூன்று சமன்பாடுகளிலும் விடையைச் சரிபார்க்க.']},
    {number:'1-ii',prompt:solve('ii',tex('\\begin{aligned}\\frac1x-\\frac2y+4&=0\\\\\\frac1y-\\frac1z+1&=0\\\\\\frac2z+\\frac3x&=14\\end{aligned}','1/x−2/y+4=0; 1/y−1/z+1=0; 2/z+3/x=14')),
      reasons:['x, y, z பகுதிகளில் உள்ளதால் அவை பூச்சியமல்ல. A=1/x, B=1/y, C=1/z என எடுக்க.','இரண்டாம் சமன்பாட்டிலிருந்து C ஐ B மூலம் எழுதுக.','முதல் சமன்பாட்டிலிருந்து A ஐ B மூலம் எழுதுக.','இரண்டு கோவைகளையும் மூன்றாம் சமன்பாட்டில் பிரதியிட்டுத் தீர்க்க.','A, C ஐக் கண்டு தலைகீழிகளை எடுத்து x, y, z ஐப் பெறுக.','மூன்று மூலச் சமன்பாடுகளிலும் மதிப்புகளைப் பிரதியிட்டுச் சரிபார்க்க.']},
    {number:'1-iii',prompt:solve('iii',tex('x+20=\\frac{3y}{2}+10=2z+5=110-(y+z)','x+20=3y/2+10=2z+5=110−(y+z)')),
      reasons:['நான்கு கோவைகளும் சமம். அடுத்தடுத்த கோவைகளைச் சமப்படுத்தி மூன்று சமன்பாடுகளை அமைக்க.','இந்த மூன்று சமன்பாடுகளையும் எளிய வடிவில் மாற்றுக.','இரண்டாம் சமன்பாட்டில் y=105−3z ஐப் பிரதியிடுக.','கிடைத்த z=25 ஐப் பிரதியிட்டு y ஐக் காண்க.','முதல் சமன்பாட்டைப் பயன்படுத்தி x ஐக் காண்க.','மூலச் சமன்பாட்டிலுள்ள நான்கு கோவைகளும் ஒரே மதிப்பைத் தருகின்றனவா எனச் சரிபார்க்க.']},
    {number:'2-i',prompt:nature('i',tex('\\begin{aligned}x+2y-z&=6\\\\-3x-2y+5z&=-12\\\\x-2z&=3\\end{aligned}','x+2y−z=6; −3x−2y+5z=−12; x−2z=3')),
      reasons:['சமன்பாடுகளுக்கு வரிசையாக (1), (2), (3) என எண்களிடுக.','y ஐ நீக்க (1), (2) ஐக் கூட்டி இரு பக்கங்களையும் −2 ஆல் வகுக்க.','கிடைத்த சமன்பாடு (3) உடன் ஒன்றாக உள்ளது. (1), (3) ஆகிய இரு சார்பற்ற சமன்பாடுகளில் ஒரு மாறியைத் தன்னிச்சையாகத் தேர்ந்தெடுக்கலாம். எனவே எண்ணற்ற தீர்வுகள் உள்ளன.'],answer:['எண்ணற்ற தீர்வுகள் உள்ளன.']},
    {number:'2-ii',prompt:nature('ii',tex('\\begin{aligned}2y+z&=3(-x+1)\\\\-x+3y-z&=-4\\\\3x+2y+z&=-\\tfrac12\\end{aligned}','2y+z=3(−x+1); −x+3y−z=−4; 3x+2y+z=−1/2')),
      reasons:['முதல் சமன்பாட்டின் வலப்புறத்தை விரித்து மூன்று சமன்பாடுகளையும் திட்ட வடிவில் எழுதுக.','முதல் சமன்பாட்டிலிருந்து மூன்றாம் சமன்பாட்டைக் கழிக்க.','0=7/2 என்ற முரண்பாடு வருகிறது. எனவே ஒரே நேரத்தில் மூன்று சமன்பாடுகளையும் நிறைவு செய்யும் தீர்வு இல்லை.'],equations:{2:[tex('0=\\tfrac72','0=7/2'),' என்பது முரண்பாடு.']},answer:['தீர்வு இல்லை.']},
    {number:'2-iii',prompt:nature('iii',tex('\\frac{y+z}{4}=\\frac{z+x}{3}=\\frac{x+y}{2},\\quad x+y+z=27','(y+z)/4=(z+x)/3=(x+y)/2; x+y+z=27')),
      reasons:['அடுத்தடுத்த பின்னங்களைச் சமப்படுத்திக் குறுக்குப்பெருக்கல் மூலம் இரண்டு நேரியல் சமன்பாடுகளை அமைக்க.','முதல் இரண்டு சமன்பாடுகளைக் கூட்டி y ஐ நீக்குக. கிடைத்த z=5x ஐப் பிரதியிட்டு y ஐ x மூலம் எழுதுக.','x+y+z=27 இல் y=3x, z=5x ஐப் பிரதியிடுக. ஒரே ஒரு தீர்வு (3, 9, 15) கிடைக்கிறது.'],answer:['ஒரே தீர்வு: (x,y,z)=(3, 9, 15).']},
    {number:'3',prompt:['தாத்தா, தந்தை மற்றும் வாணி ஆகிய மூவரின் சராசரி வயது 53. தாத்தாவின் வயதில் பாதி, தந்தையின் வயதில் மூன்றில் ஒரு பங்கு மற்றும் வாணியின் வயதில் நான்கில் ஒரு பங்கு ஆகியவற்றின் கூடுதல் 65. நான்கு ஆண்டுகளுக்கு முன் தாத்தாவின் வயது வாணியின் வயதைப்போல் நான்கு மடங்கு எனில் மூவரின் தற்போதைய வயதைக் காண்க?'],
      reasons:['வாணி, தந்தை, தாத்தாவின் தற்போதைய வயதுகளை முறையே x, y, z ஆண்டுகள் என எடுத்துக் கொடுக்கப்பட்ட மூன்று நிபந்தனைகளுக்கும் சமன்பாடுகளை எழுதுக.','இரண்டாம் சமன்பாட்டை 12 ஆல் பெருக்கிப் பகுதிகளை நீக்குக. மூன்றாம் சமன்பாட்டையும் சுருக்குக.','முதல் சமன்பாட்டின் நான்கு மடங்கிலிருந்து திருத்திய இரண்டாம் சமன்பாட்டைக் கழித்து y ஐ நீக்குக.','x−2z=−144 இல் z=4x−12 ஐப் பிரதியிட்டு x ஐக் காண்க. பின்னர் z, y ஐக் காண்க.'],answer:['வாணி 24 வயது, தந்தை 51 வயது, தாத்தா 84 வயது.']},
    {number:'4',prompt:['ஒரு மூவிலக்க எண்ணில், இலக்கங்களின் கூடுதல் 11. இலக்கங்களை இடமிருந்து வலமாக வரிசை மாற்றினால் புதிய எண் பழைய எண்ணின் ஐந்து மடங்கைவிட 46 அதிகம். பத்தாம் இட இலக்கத்தின் இரு மடங்கோடு நூறாம் இட இலக்கத்தைக் கூட்டினால் ஒன்றாம் இட இலக்கம் கிடைக்கும் எனில், அந்த மூவிலக்க எண்ணைக் காண்க.'],
      reasons:['நூறாம், பத்தாம், ஒன்றாம் இட இலக்கங்களை முறையே x, y, z என்க. மூல எண் 100x+10y+z. மாற்றிய எண் 100z+10y+x. மூன்று நிபந்தனைகளையும் சமன்பாடுகளாக எழுதுக.','இரண்டாம் சமன்பாட்டில் ஒத்த உறுப்புகளைச் சேர்த்துச் சுருக்குக.','மூன்றாம் சமன்பாட்டிலிருந்து z=x+2y என்பதை மற்ற இரு சமன்பாடுகளிலும் பிரதியிடுக.','2x+3y=11 ஐ 25 ஆல் பெருக்கி 202x−75y=−23 உடன் கூட்டுக. பின்னர் x, y, z ஐக் காண்க.']},
    {number:'5',prompt:['ஐந்து, பத்து மற்றும் இருபது ரூபாய் நோட்டுகளின் மொத்த மதிப்பு ₹105 மற்றும் மொத்த நோட்டுகளின் எண்ணிக்கை 12. முதல் இரண்டு வகை நோட்டுகளின் எண்ணிக்கையை இடமாற்றம் செய்தால் முந்தைய மதிப்பை விட ₹20 அதிகரிக்கிறது எனில், எத்தனை ஐந்து, பத்து மற்றும் இருபது ரூபாய் நோட்டுகள் உள்ளன?'],
      reasons:['₹5, ₹10, ₹20 நோட்டுகளின் எண்ணிக்கையை முறையே x, y, z என்க. மொத்த எண்ணிக்கை, மதிப்பு, மாற்றிய மதிப்பு ஆகியவற்றுக்குச் சமன்பாடுகளை அமைக்க.','இரண்டு மதிப்புச் சமன்பாடுகளையும் 5 ஆல் வகுத்துக் கெழுக்களைச் சுருக்குக.','திருத்திய மதிப்புச் சமன்பாடுகளைக் கழித்தால் x−y=4 கிடைக்கிறது. எண்ணிக்கைச் சமன்பாட்டை 4 ஆல் பெருக்கி மதிப்புச் சமன்பாட்டைக் கழித்தால் 3x+2y=27 கிடைக்கிறது.','இரு மாறிகளுடைய சமன்பாடுகளைத் தீர்த்து x, y ஐக் காண்க. x+y+z=12 இல் பிரதியிட்டு z ஐக் காண்க.'],answer:['₹5 நோட்டுகள் 7, ₹10 நோட்டுகள் 3, ₹20 நோட்டுகள் 2.']}
  ];
  window.TriggleG10AlgebraTamil = function applyTamil(items) {
    for (const entry of systems) {
      const item = items.find(q => q.id === 'c10-3-ex3-1-q'+entry.number);
      const original = item.questionMath || window.TriggleG10RemainingMath?.getQuestion(item,'en');
      item.questionMath={en:original?.en || item.q.en,ta:entry.prompt};
      item.q.ta=entry.prompt.map(p => typeof p==='string' ? p : p.fallback).join('');
      item.topic.ta='இயற்கணிதம்';
      item.label.ta='பயிற்சி 3.1 · வினா '+entry.number.replace(/-(i+)/,'($1)');
      item.title.ta='நேரியல் சமன்பாட்டுத் தொகுப்புகள்';
      item.steps.forEach((s,i) => {
        s.ta=entry.reasons[i];
        if(entry.equations?.[i]) s.mathTa=entry.equations[i];
      });
      if(entry.answer){
        const prior=item.answerMath || window.TriggleG10RemainingMath?.getAnswer(item);
        item.answerMath={en:prior?.en || prior || item.answer,ta:entry.answer};
        item.answerTa=entry.answer.join('');
      }
    }
  };

  // The English and Tamil prints reverse which equation supplies the squared roots.
  const grade = window.TRIGGLE_CLASSES[10];
  const chapter = window.TRIGGLE_CURRICULUM.grades.find(g => g.grade === 10).chapters.find(c => c.number === 3);
  const id = 'c10-3-ex3-20-q11';
  const both = (en, ta) => ({en, ta});
  const raw = String.raw;
  const formula = (fallback, latex) => ({fallback, latex, display: false});
  const squaredCoefficients = formula('q²x² + p²x + r² = 0', raw`q^2x^2+p^2x+r^2=0`);
  const coefficients = formula('qx² + px + r = 0', raw`qx^2+px+r=0`);
  const questionMath = both(
    ['11. If the roots of the equation ', squaredCoefficients, ' are the squares of the roots of the equation ',
      coefficients, ', then q, p, r are in _______\n(A) A.P     (B) G.P     (C) Both A.P and G.P     (D) none of these'],
    ['11. ', squaredCoefficients, ' என்ற சமன்பாட்டின் மூலங்களின் வர்க்கங்கள், ', coefficients,
      ' என்ற சமன்பாட்டின் மூலங்கள் எனில், q, p, r என்பன\n(அ) ஒரு கூட்டுத் தொடர்வரிசையில் உள்ளன\n(ஆ) ஒரு பெருக்குத் தொடர்வரிசையில் உள்ளன\n(இ) கூட்டுத் தொடர் வரிசை மற்றும் பெருக்குத் தொடர்வரிசை இரண்டிலும் உள்ளன.\n(ஈ) இதில் எதுவும் இல்லை.']
  );
  const literal = parts => parts.map(part => part.fallback ?? part).join('');
  const englishDerivation = {
    fallback: 'α + β = −p/q, αβ = r/q; α² + β² = p²/q² − 2r/q = −p²/q²; p² = qr',
    latex: raw`\begin{aligned}\alpha+\beta&=-\dfrac pq,\quad \alpha\beta=\dfrac rq\\
      \alpha^2+\beta^2&=\dfrac{p^2}{q^2}-\dfrac{2r}{q}\\
      &=-\dfrac{p^2}{q^2}\quad\Longrightarrow\quad p^2=qr\end{aligned}`,
    display: true
  };
  const tamilCounterexample = {
    fallback: 'q = 1, p = −1, r = 0; x² + x = 0 gives −1, 0; x² − x = 0 gives 1, 0; p² = 1 ≠ 0 = qr',
    latex: raw`\begin{aligned}(q,p,r)&=(1,-1,0)\\x^2+x=0&\implies x\in\{-1,0\}\\
      x^2-x=0&\implies x\in\{1,0\}\\p^2&=1\ne 0=qr\end{aligned}`,
    display: true
  };
  grade.items.push({
    id, classNum: 10, chapter: '3', exercise: '3.20', kind: 'textbook', topic: chapter.title,
    label: both('Exercise 3.20 · Q11', 'பயிற்சி 3.20 · வினா 11'),
    title: both('Which roots are squared?', 'எந்த மூலங்கள் வர்க்கப்படுத்தப்படுகின்றன?'),
    q: both(literal(questionMath.en), literal(questionMath.ta)), questionMath,
    hint: both('Use the sum and product of the roots of the equation with coefficients q, p, r.',
      'தமிழ் வினாவில் எந்தச் சமன்பாட்டின் மூலங்களை வர்க்கப்படுத்த வேண்டும் என்று முதலில் கவனிக்கவும்.'),
    steps: [
      {
        en: 'In the English question, let α and β be the roots of the equation with coefficients q, p, r. Since the equations are quadratic, q is nonzero. Compute the sum of their squares from their sum and product. The squared-coefficient equation gives that same sum by Vieta’s formulas.',
        ta: 'தமிழ் வினாவில் வர்க்கப்படுத்த வேண்டிய மூலங்கள் q², p², r² கெழுக்களைக் கொண்ட சமன்பாட்டினுடையவை. q = 1, p = −1, r = 0 என எடுத்துக்கொள்வோம். அந்தச் சமன்பாட்டின் மூலங்கள் −1, 0. அவற்றின் வர்க்கங்கள் 1, 0. இவையே q, p, r கெழுக்களைக் கொண்ட சமன்பாட்டின் மூலங்கள்.',
        eq: englishDerivation.fallback, math: englishDerivation, mathTa: tamilCounterexample
      },
      {
        en: 'Because q is nonzero, the multiplier p/q takes q to p and takes p to r. This proves the G.P. conclusion. An A.P. is not forced. For instance, q, p, r = 1, 2, 4 has the same multiplier 2 but unequal successive differences.',
        ta: 'எடுத்துக்காட்டிலுள்ள 1, −1, 0 ஆகியவற்றின் அடுத்தடுத்த வித்தியாசங்கள் −2, 1. எனவே இது கூட்டுத் தொடர்வரிசை அல்ல. முதல் இரு உறுப்புகளின் விகிதம் −1, அடுத்த இரு உறுப்புகளின் விகிதம் 0. எனவே இது பெருக்குத் தொடர்வரிசையும் அல்ல.'
      },
      {
        en: 'The Tamil edition reverses the premise. Its answer key also lists G.P., but the counterexample q = 1, p = −1, r = 0 satisfies the Tamil premise without forming either progression.',
        ta: 'ஆங்கில வினாவில் q, p, r கெழுக்களைக் கொண்ட சமன்பாட்டின் மூலங்களைத்தான் வர்க்கப்படுத்த வேண்டும். அந்த நிபந்தனையில் பெருக்குத் தொடர்வரிசை கிடைக்கும். தமிழ் வினாவில் நிபந்தனை தலைகீழாக இருப்பதால் விடைக்குறிப்பிலுள்ள (ஆ) வினாவிலிருந்து பின்தொடரவில்லை.'
      }
    ],
    answer: both('English premise: (B) G.P. The reversed Tamil premise does not force a progression.',
      'தமிழில் அச்சிட்ட நிபந்தனை கூட்டுத் தொடர்வரிசையையோ பெருக்குத் தொடர்வரிசையையோ கட்டாயப்படுத்தாது. விடைக்குறிப்பு (ஆ) எனக் குறிப்பிடுகிறது.'),
    edition: '2025', translationReview: 'pending',
    source: 'https://drive.google.com/file/d/13XJXdPhuGqU3BG3BPrsmzZwUUFOuH6Of/view',
    reference: 'TN SCERT Grade 10 Mathematics, revised 2025. English printed p. 155 / PDF p. 161. Tamil printed p. 159 / PDF p. 165.',
    sourceFidelity: {status: 'page-visual-checked', sourcePdfPage: {en: 161, ta: 165}}
  });
  (chapter.textbookQuestionIds ||= []).push(id);
})();
