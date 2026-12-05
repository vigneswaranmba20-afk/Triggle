/* Original practice attached to maintained bilingual concepts. */
(() => {
  'use strict';

  const {sum, midpoint, rotate} = window.TriggleNexus;
  const origin = [0,0];
  const coord = ([x,y]) => '('+x+', '+y+')';
  const signed = value => value < 0 ? ' - '+(-value) : ' + '+value;
  function complex([x,y]) {
    if (!y) return String(x);
    const term = Math.abs(y) === 1 ? 'i' : Math.abs(y)+'i';
    return x ? x+(y < 0 ? ' - ' : ' + ')+term : (y < 0 ? '-' : '')+term;
  }
  const rays = marks => marks.map(point => [origin,point]);

  const midpointPractice = {
    id:'g9-midpoint',
    title:['Plot a midpoint','நடுப்புள்ளியைக் குறிக்கவும்'],
    names:['A','B','M'],
    inputs:[[-3,1],[3,3]],
    derive:midpoint,
    prompts:[
      ['Plot A at (−3, 1).','A(−3, 1) புள்ளியைக் குறிக்கவும்.'],
      ['Plot B at (3, 3).','B(3, 3) புள்ளியைக் குறிக்கவும்.'],
      ['Predict and plot M, the midpoint of AB.','AB-இன் நடுப்புள்ளி M-ஐக் கணித்துக் குறிக்கவும்.']
    ],
    hints:[null,null,[
      ['M is halfway between A and B.','M என்பது A, B இரண்டுக்கும் நடுவில் உள்ளது.'],
      ['Average the two horizontal coordinates. Then average the two vertical coordinates.','கிடைமட்ட ஆயங்களின் சராசரியையும் செங்குத்து ஆயங்களின் சராசரியையும் தனித்தனியாகக் காண்க.']
    ]],
    reason:['The midpoint has the mean of the two horizontal coordinates and the mean of the two vertical coordinates.','நடுப்புள்ளியின் கிடைமட்ட, செங்குத்து ஆயங்கள் அந்தந்த ஆயங்களின் சராசரிகள்.'],
    edges:([a,b]) => a && b ? [[a,b]] : [],
    formulas:([a,b,m]) => [`M=\\left(\\frac{${a[0]}${signed(b[0])}}{2},\\frac{${a[1]}${signed(b[1])}}{2}\\right)`,`M=${coord(m)}`]
  };

  const trisectPractice = {
    id:'g9-trisection',
    title:['Find the first trisection point','முதல் முப்பிரிவுப் புள்ளியைக் காண்க'],
    names:['A','B','T'],
    inputs:[[-3,-1],[3,2]],
    derive:([x,y],[u,v]) => [(2*x+u)/3,(2*y+v)/3],
    describe:([x,y],index) => index === 2
      ? '('+[x,y].map(n => Number.isInteger(n) ? n : Math.round(3*n)+'/3').join(', ')+')' : null,
    prompts:[
      ['Plot A at (−3, −1).','A(−3, −1) புள்ளியைக் குறிக்கவும்.'],
      ['Plot B at (3, 2).','B(3, 2) புள்ளியைக் குறிக்கவும்.'],
      ['Plot T, one third of the way from A to B.','A-லிருந்து B-க்கு மூன்றில் ஒரு பங்கு தொலைவிலுள்ள T-ஐக் குறிக்கவும்.']
    ],
    hints:[null,null,[
      ['Find the horizontal and vertical changes from A to B.','A-லிருந்து B வரையிலான கிடைமட்ட, செங்குத்து மாற்றங்களைக் காண்க.'],
      ['Start at A and move one third of each change.','A-லிருந்து ஒவ்வொரு மாற்றத்திலும் மூன்றில் ஒரு பங்கு நகர்க.']
    ]],
    reason:['The first division point is one third of the way along the segment from A.','முதல் பிரிவுப் புள்ளி A-லிருந்து கோட்டுத்துண்டின் மூன்றில் ஒரு பங்கு தொலைவில் உள்ளது.'],
    edges:midpointPractice.edges,
    formulas:([a,b]) => [
      'T=\\left(\\frac{2x_A+x_B}{3},\\frac{2y_A+y_B}{3}\\right)',
      `T=\\left(\\frac{${2*a[0]+b[0]}}{3},\\frac{${2*a[1]+b[1]}}{3}\\right)`
    ]
  };

  const slopePractice = {
    id:'g10-slope',
    title:['Build the rise and run','செங்குத்து, கிடைமட்ட மாற்றங்களைக் குறிக்கவும்'],
    names:['A','B','C'],
    inputs:[[-2,-1],[2,2]],
    derive:([,y],[x]) => [x,y],
    prompts:[
      ['Plot A at (−2, −1).','A(−2, −1) புள்ளியைக் குறிக்கவும்.'],
      ['Plot B at (2, 2).','B(2, 2) புள்ளியைக் குறிக்கவும்.'],
      ['Move horizontally from A, then vertically to B. Plot the corner C.','A-லிருந்து கிடைமட்டமாக நகர்ந்து, பின்னர் செங்குத்தாக B-ஐ அடைக. மூலைப்புள்ளி C-ஐக் குறிக்கவும்.']
    ],
    hints:[null,null,[
      ['Every point on the horizontal segment from A has the same vertical coordinate as A.','A-லிருந்து செல்லும் கிடைமட்டத் துண்டிலுள்ள புள்ளிகளின் செங்குத்து ஆயம் A-இன் ஆயமே.'],
      ['C must also be directly above or below B, so it shares B’s horizontal coordinate.','C, B-க்கு நேர் மேலே அல்லது கீழே இருப்பதால் இரண்டிற்கும் கிடைமட்ட ஆயம் ஒன்றே.']
    ]],
    reason:['Slope is vertical change divided by horizontal change.','சாய்வு என்பது செங்குத்து மாற்றத்தைக் கிடைமட்ட மாற்றத்தால் வகுக்கக் கிடைப்பது.'],
    edges:([a,b,c]) => !b ? [] : c ? [[a,b],[a,c,true],[c,b,true]] : [[a,b]],
    formulas:([a,b]) => {
      const rise = b[1]-a[1];
      const run = b[0]-a[0];
      if (!run) return [rise ? '\\Delta x=0,\\quad \\Delta y='+rise : 'A=B,\\quad \\Delta x=\\Delta y=0'];
      return [`m=\\frac{y_B-y_A}{x_B-x_A}=\\frac{${rise}}{${run}}`];
    },
    exploreNote:([a,b]) => a[0] !== b[0] ? null : a[1] === b[1]
      ? ['A and B coincide. They do not determine a line.','A, B ஒன்றுபடுகின்றன. இவற்றால் ஒரு கோட்டைத் தீர்மானிக்க முடியாது.']
      : ['The line is vertical, so its slope is undefined.','கோடு செங்குத்தாக இருப்பதால் அதன் சாய்வு வரையறுக்கப்படவில்லை.']
  };

  const rightTriangle = {
    ...slopePractice,
    id:'g9-right-triangle',
    title:['Build a right triangle','செங்கோண முக்கோணத்தை அமைக்கவும்'],
    inputs:[[0,0],[4,3]],
    prompts:[
      ['Plot A at the origin (0, 0).','ஆதியில் A(0, 0) புள்ளியைக் குறிக்கவும்.'],
      ['Plot B at (4, 3).','B(4, 3) புள்ளியைக் குறிக்கவும்.'],
      ['Plot C so that AC is horizontal and BC is vertical.','AC கிடைமட்டமாகவும் BC செங்குத்தாகவும் இருக்குமாறு C-ஐக் குறிக்கவும்.']
    ],
    reason:['At angle A, BC is the opposite side and AC is the adjacent side. AB is the hypotenuse.','A கோணத்துக்கு BC எதிர்ப்பக்கம். AC அடுத்துள்ள பக்கம். AB கர்ணம்.'],
    formulas:([a,b]) => {
      const opposite = Math.abs(b[1]-a[1]);
      const adjacent = Math.abs(b[0]-a[0]);
      if (!opposite || !adjacent) return [];
      const square = opposite**2+adjacent**2;
      const root = Math.sqrt(square);
      const length = Number.isInteger(root) ? root : '\\sqrt{'+square+'}';
      return [`\\sin A=\\frac{${opposite}}{${length}},\\quad \\cos A=\\frac{${adjacent}}{${length}}`,
        `\\tan A=\\frac{${opposite}}{${adjacent}}`];
    },
    exploreNote:([a,b]) => a[0] === b[0] || a[1] === b[1]
      ? ['One leg has length zero. Move a point to form a right triangle again.','செங்கோணத்தை ஒட்டிய ஒரு பக்கத்தின் நீளம் பூச்சியம். மீண்டும் செங்கோண முக்கோணம் அமைய ஒரு புள்ளியை நகர்த்தவும்.'] : null
  };

  const enlargement = {
    id:'g10-enlargement',
    title:['Construct an enlargement','பெரிதாக்கத்தை அமைக்கவும்'],
    names:['A','A′'],
    inputs:[[-2,1]],
    derive:([x,y]) => [2*x,2*y],
    prompts:[
      ['Plot A at (−2, 1).','A(−2, 1) புள்ளியைக் குறிக்கவும்.'],
      ['Plot A′ on the ray from the origin through A, twice as far from the origin as A.','ஆதியிலிருந்து A வழியாகச் செல்லும் கதிரில், A-இன் தொலைவைப் போல இருமடங்கு தொலைவில் A′-ஐக் குறிக்கவும்.']
    ],
    hints:[null,[
      ['A′ is in the same direction from the origin as A.','ஆதியிலிருந்து A இருக்கும் அதே திசையில் A′ அமையும்.'],
      ['Double the horizontal and vertical distances from the origin. Keep their signs.','ஆதியிலிருந்து கிடைமட்ட, செங்குத்துத் தொலைவுகளை இருமடங்காக்குக. அவற்றின் குறிகளை மாற்ற வேண்டாம்.']
    ]],
    reason:['An enlargement centred at the origin with scale factor 2 doubles both signed coordinates.','ஆதியை மையமாகக் கொண்டு அளவுக்காரணி 2-ஆல் பெரிதாக்கும்போது குறியுடனான இரு ஆயங்களும் இருமடங்காகும்.'],
    edges:marks => marks.length ? [[origin,marks.at(-1)]] : [],
    formulas:([a,b]) => [`A'=2${coord(a)}=${coord(b)}`]
  };

  const addition = {
    id:'g12-argand-addition',
    title:['Plot and add complex numbers','கலப்பெண்களைக் குறித்துக் கூட்டுக'],
    axes:['Re','Im'],
    vectors:true,
    names:['z₁','z₂','z₁ + z₂'],
    inputs:[[0,2],[-1,2]],
    derive:sum,
    prompts:[
      ['Plot z₁ = 2i. Use Re for the real part and Im for the coefficient of i.','z₁ = 2i-ஐக் குறிக்கவும். மெய்ப்பகுதியை Re அச்சிலும் i-ன் கெழுவை Im அச்சிலும் குறிக்கவும்.'],
      ['Now plot z₂ = −1 + 2i.','இப்போது z₂ = −1 + 2i-ஐக் குறிக்கவும்.'],
      ['Predict where z₁ + z₂ lands. Plot the sum before revealing it.','z₁ + z₂ எங்கு அமையும் எனக் கணித்துக் குறிக்கவும்.']
    ],
    hints:[
      [['What is the real part of 2i?','2i-ன் மெய்ப்பகுதி என்ன?'],['There is no real term. Stay on the imaginary axis.','மெய் உறுப்பு இல்லை. கற்பனை அச்சிலேயே இருக்கவும்.'],['Two positive imaginary units move up from the origin.','இரண்டு மிகை கற்பனை அலகுகள் ஆதியிலிருந்து மேலே நகர்த்தும்.']],
      [['Identify the real part of −1 + 2i.','−1 + 2i-ன் மெய்ப்பகுதியைக் கண்டறிக.'],['A negative real part moves left.','குறை மெய்ப்பகுதி இடப்புறம் நகர்த்தும்.'],['The coefficient of i tells you how far to move vertically.','i-ன் கெழு செங்குத்தாக நகர வேண்டிய தொலைவைக் குறிக்கும்.']],
      [['Add the real parts together.','மெய்ப்பகுதிகளை ஒன்றாகக் கூட்டுக.'],['Add the imaginary coefficients separately.','கற்பனைப் பகுதிகளின் கெழுக்களைத் தனியாகக் கூட்டுக.'],['Start at z₁ and move left and up as directed by z₂.','z₁-லிருந்து தொடங்கி z₂ காட்டும் அளவு இடப்புறமும் மேலேயும் நகர்க.']]
    ],
    reason:['The dashed sides show that either vector can be moved to start where the other ends. Add the real parts and imaginary parts separately.','ஒரு வெக்டர் முடியும் இடத்தில் மற்றொன்றைத் தொடங்கலாம் என்பதைக் கோடிட்ட பக்கங்கள் காட்டுகின்றன. மெய்ப்பகுதிகளையும் கற்பனைப் பகுதிகளையும் தனித்தனியாகக் கூட்டுக.'],
    edges:marks => marks.length < 3 ? rays(marks) : [...rays(marks),[marks[0],marks[2],true],[marks[1],marks[2],true]],
    formulas:([a,b,c]) => [`z_1+z_2=(${a[0]}${signed(b[0])})+(${a[1]}${signed(b[1])})i`,`z_1+z_2=${complex(c)}`]
  };

  const conjugate = {
    id:'g12-conjugation',
    title:['Predict the conjugate','இணைக் கலப்பெண்ணைக் கணிக்கவும்'],
    axes:addition.axes,
    vectors:true,
    names:['z','z̄'],
    inputs:[[-2,3]],
    derive:([x,y]) => [x,-y],
    prompts:[
      ['Plot z = −2 + 3i.','z = −2 + 3i-ஐக் குறிக்கவும்.'],
      ['Predict and plot the reflection of z in the real axis.','மெய் அச்சில் z-இன் பிரதிபலிப்பைக் கணித்துக் குறிக்கவும்.']
    ],
    hints:[null,[
      ['Reflection across a horizontal axis keeps the horizontal coordinate.','கிடைமட்ட அச்சில் பிரதிபலிக்கும்போது கிடைமட்ட ஆயம் மாறாது.'],
      ['The reflected point is the same distance on the other side of the real axis.','பிரதிபலித்த புள்ளி மெய் அச்சுக்கு மறுபுறம் அதே தொலைவில் இருக்கும்.']
    ]],
    reason:['Conjugation keeps the real part and reverses the sign of the imaginary part.','இணைக் கலப்பெண்ணில் மெய்ப்பகுதி மாறாது. கற்பனைப் பகுதியின் குறி மாறும்.'],
    edges:rays,
    formulas:([a,b]) => [`z=${complex(a)},\\quad \\overline{z}=${complex(b)}`]
  };

  const rotation = {
    id:'g12-quarter-turn',
    title:['Predict a quarter turn','கால் சுற்றுச் சுழற்சியைக் கணிக்கவும்'],
    axes:addition.axes,
    vectors:true,
    names:['z','iz'],
    inputs:[[2,1]],
    derive:rotate,
    prompts:[
      ['Plot z = 2 + i.','z = 2 + i-ஐக் குறிக்கவும்.'],
      ['Plot iz, a 90° turn anticlockwise about the origin.','ஆதியை மையமாகக் கொண்டு கடிகார எதிர்த்திசையில் 90° சுழற்றிக் கிடைக்கும் iz-ஐக் குறிக்கவும்.']
    ],
    hints:[null,[
      ['The old horizontal direction turns upwards.','முந்தைய கிடைமட்டத் திசை மேல்நோக்கிச் சுழலும்.'],
      ['The old upward direction turns left.','முந்தைய மேல்நோக்கிய திசை இடப்புறமாகச் சுழலும்.']
    ]],
    reason:['Multiplication by i changes (x, y) to (−y, x).','i-ஆல் பெருக்கும்போது (x, y) என்பது (−y, x) ஆக மாறும்.'],
    edges:rays,
    formulas:([a,b]) => [`z=${complex(a)},\\quad iz=${complex(b)}`]
  };

  window.TriggleNexusActivities = Object.freeze({
    midpoint:midpointPractice, trisection:trisectPractice, slope:slopePractice,
    addition, conjugate, rotation, rightTriangle, enlargement
  });
})();
