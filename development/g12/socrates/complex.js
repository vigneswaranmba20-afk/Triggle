'use strict';

window.SocratesComplex = ({p, tex}) => ({
  title: p('Why do imaginary numbers exist?', 'கற்பனை எண்கள் ஏன் தேவை?'),
  lead: p('A calculator gives four when you square two. If you start with a negative number, can your square ever be negative?',
    'இரண்டை வர்க்கப்படுத்தினால் நான்கு கிடைக்கும். ஒரு குறை எண்ணில் தொடங்கினால், அதன் வர்க்கம் குறை எண்ணாகக் கிடைக்குமா?'),
  stages: [
    {
      id: 'squares',
      body: [p('To square a number, multiply it by itself. The small 2 is the exponent, which here means two copies in the product. The equals sign says the two sides have the same value.',
        'ஓர் எண்ணை அதே எண்ணால் பெருக்கினால் அதன் வர்க்கம் கிடைக்கும். மேலே உள்ள சிறிய 2 அடுக்கு. பெருக்கலில் அந்த எண் இரண்டு முறை வருகிறது என்று அது சொல்கிறது. சமக்குறியின் இருபுறமும் ஒரே மதிப்பு இருக்கும்.')],
      reveal: {
        label: p('Check your prediction', 'உங்கள் கணிப்பைச் சரிபார்க்கவும்'),
        body: [
          p(tex`«\begin{aligned}2^2&=4\\(-2)^2&=4\\0^2&=0\end{aligned}»`,
            tex`«\begin{aligned}2^2&=4\\(-2)^2&=4\\0^2&=0\end{aligned}»`),
          p('Parentheses keep the negative sign inside the square. Two positive factors give a positive product, and two negative factors do too. Zero gives zero. These cases cover every real number, meaning any number on the ordinary number line.',
            'அடைப்புக்குறி இருப்பதால் குறியையும் சேர்த்து வர்க்கப்படுத்துகிறோம். இரு மிகை எண்களைப் பெருக்கினால் மிகை எண் கிடைக்கும். இரு குறை எண்களைப் பெருக்கினாலும் மிகை எண் கிடைக்கும். பூச்சியத்தின் வர்க்கம் பூச்சியம். எண் கோட்டில் உள்ள எல்லா மெய்யெண்களும் இந்த மூன்று வகைகளில் அடங்கும்.'),
        ],
      },
      end: [
        p(tex`Let «x» stand for the unknown number. The equation «x^2=-1» asks which number gives −1 when squared. Every real square is zero or positive, so the equation has no real solution.`,
          tex`தேட வேண்டிய எண்ணை «x» என்று குறிப்போம். எந்த எண்ணின் வர்க்கம் −1 என்று «x^2=-1» கேட்கிறது. மெய்யெண்ணின் வர்க்கம் பூச்சியம் அல்லது மிகை எண் என்பதால் இதற்கு மெய்த் தீர்வு இல்லை.`),
      ],
    },
    {
      id: 'unit',
      title: p('A number with square −1', 'வர்க்கம் −1 ஆகும் ஓர் எண்'),
      body: [
        p(tex`We extend the number system by introducing «i», called the imaginary unit. We define its square by the following rule. This makes «i» a non-real number.`,
          tex`எண் அமைப்பை விரிவுபடுத்தக் கற்பனை அலகு «i»-ஐ அறிமுகப்படுத்துகிறோம். அதன் வர்க்கத்தைக் கீழுள்ள விதியால் வரையறுக்கிறோம். எனவே «i» ஒரு மெய்யெண் அல்ல.`),
        p(tex`«i^2=-1»`, tex`«i^2=-1»`),
        p(tex`The opposite number «-i» is «(-1)i». Squaring it gives the same result because the two minus signs cancel.`,
          tex`«i»-ன் எதிர் எண் «-i». அதை «(-1)i» என்று எழுதலாம். வர்க்கப்படுத்தும்போது இரு குறைக் குறிகளும் நீங்குவதால் அதே மதிப்பு கிடைக்கிறது.`),
        p(tex`«(-i)^2=i^2=-1»`, tex`«(-i)^2=i^2=-1»`),
        p(tex`Both numbers solve the equation. Number systems have been extended for different needs. Negative numbers let us subtract a larger whole number from a smaller one. Fractions let us divide, for example, one by two. Complex numbers give equations like this one solutions.`,
          tex`இரண்டு எண்களுமே சமன்பாட்டுக்குத் தீர்வுகள். வெவ்வேறு தேவைகளுக்காக எண் அமைப்புகளை விரிவுபடுத்துகிறோம். சிறிய முழு எண்ணிலிருந்து பெரிய முழு எண்ணைக் கழிக்கக் குறை எண்கள் உதவுகின்றன. ஒன்றை இரண்டால் வகுப்பது போன்ற கணக்குகளுக்குப் பின்னங்கள் உதவுகின்றன. இது போன்ற சமன்பாடுகளுக்குக் கலப்பெண்கள் தீர்வுகளைத் தருகின்றன.`),
      ],
    },
    {
      id: 'plane',
      title: p('From a complex number to a point', 'கலப்பெண்ணை ஒரு புள்ளியாகக் குறித்தல்'),
      body: [
        p(tex`Start with two real numbers, «a» and «b». Take «a», then add «b» times «i». This gives a complex number in rectangular form.`,
          tex`«a», «b» என்ற இரு மெய்யெண்களை எடுத்துக்கொள்வோம். «i»-ஐ «b»-ஆல் பெருக்கி, அதை «a» உடன் கூட்டுவோம். கிடைப்பது செவ்வக வடிவில் உள்ள ஒரு கலப்பெண்.`),
        p(tex`«a+bi»`, tex`«a+bi»`),
        p(tex`The real part is «a». The imaginary part is «b», the real number multiplying «i». For «3+2i», the parts are 3 and 2. For «-1-2i», the parts are −1 and −2. For «2+0i», the imaginary part is zero, so the number is just the real number 2.`,
          tex`மெய்ப்பகுதி «a». கற்பனைப் பகுதி «b», அதாவது «i»-ஐப் பெருக்கும் மெய்யெண். «3+2i»-இன் பகுதிகள் 3, 2. «-1-2i»-இன் பகுதிகள் −1, −2. «2+0i»-இல் கற்பனைப் பகுதி பூச்சியம். எனவே அது மெய்யெண் 2 தான்.`),
        p(tex`On the Argand plane, the horizontal axis is the real axis and the vertical axis is the imaginary axis. Their meeting point, «(0,0)», is the origin. In the coordinate pair «(a,b)», the first number tells you how far to go right (negative means left). The second tells you how far to go up (negative means down). One unit has the same length on both axes.`,
          tex`ஆர்கண்ட் தளத்தின் கிடை அச்சு மெய் அச்சு. செங்குத்து அச்சு கற்பனை அச்சு. இவை சந்திக்கும் புள்ளி «(0,0)» ஆதிப்புள்ளி. «(a,b)» என்ற ஆயச் சோடியில் முதல் எண் வலப்பக்கம் செல்ல வேண்டிய தொலைவைக் காட்டும். அது குறையாக இருந்தால் இடப்பக்கம் செல்ல வேண்டும். இரண்டாம் எண் மேலே செல்ல வேண்டிய தொலைவைக் காட்டும். அது குறையாக இருந்தால் கீழே செல்ல வேண்டும். இரு அச்சுகளிலும் ஓர் அலகின் நீளம் ஒன்றே.`),
        p(tex`For «3+2i», count three units right from the origin because the real part is 3. From there, go two units up because the imaginary part is 2. The endpoint is «(3,2)». Before opening the plot, predict the endpoints for the other two numbers.`,
          tex`«3+2i»-ஐக் குறிக்க, மெய்ப்பகுதி 3 என்பதால் ஆதியிலிருந்து மூன்று அலகுகள் வலம் செல்லுங்கள். அங்கிருந்து கற்பனைப் பகுதி 2 என்பதால் இரண்டு அலகுகள் மேலே செல்லுங்கள். கிடைக்கும் புள்ளி «(3,2)». படத்தைத் திறக்கும் முன் மற்ற இரு எண்களுக்கான புள்ளிகளைக் கணியுங்கள்.`),
      ],
      reveal: {
        label: p('Reveal the plotted points', 'படத்தில் புள்ளிகளைக் காண்க'),
        diagram: ['argand', p(
          tex`A is «(3,2)», three right and two up. B is «(-1,-2)», one left and two down. C is «(2,0)», two right with no vertical move. Re labels the real axis and Im labels the imaginary axis.`,
          tex`A என்பது «(3,2)», மூன்று அலகு வலம், இரண்டு அலகு மேல். B என்பது «(-1,-2)», ஓர் அலகு இடம், இரண்டு அலகு கீழ். C என்பது «(2,0)», இரண்டு அலகு வலம். செங்குத்து நகர்வு இல்லை. Re மெய் அச்சையும் Im கற்பனை அச்சையும் குறிக்கின்றன.`)],
      },
    },
    {
      id: 'video',
      body: [p(tex`Optional video. Watch how an equation with no real solution motivates the rule «i^2=-1», then continue with the practice.`,
        tex`விருப்பக் காணொளி. மெய்த் தீர்வு இல்லாத ஒரு சமன்பாடு «i^2=-1» என்ற விதியை அறிமுகப்படுத்த எப்படித் தூண்டுகிறது என்பதைக் கவனியுங்கள். பிறகு பயிற்சியைத் தொடருங்கள்.`)],
      video: true,
    },
    {
      id: 'practice',
      title: p('Try plotting one yourself', 'நீங்களே ஒரு புள்ளியைக் குறியுங்கள்'),
      body: [p(tex`Original practice. For «-2+3i», read the two parts in the order you would use to plot the point. Enter each as a signed whole number.`,
        tex`இந்தப் பாடத்திற்காக உருவாக்கிய பயிற்சி. «-2+3i»-ஐப் புள்ளியாகக் குறிக்கும் வரிசையில் அதன் இரு பகுதிகளையும் படியுங்கள். ஒவ்வொன்றையும் குறியுடன் கூடிய முழு எண்ணாக எழுதுங்கள்.`)],
      practice: {
        fields: [
          {label: p('Horizontal coordinate', 'கிடை ஆயம்'), answer: -2,
            correct: p('The real part is −2, so move two units left.', 'மெய்ப்பகுதி −2. எனவே இரண்டு அலகுகள் இடப்பக்கம் செல்லுங்கள்.'),
            mistakes: {2: p('Keep the minus sign. The real part moves the point left.', 'குறைக் குறியை வைத்திருங்கள். மெய்ப்பகுதி புள்ளியை இடப்பக்கம் நகர்த்துகிறது.'),
              3: p('Three belongs to the imaginary part. Start with the term on its own.', 'மூன்று கற்பனைப் பகுதியைச் சேர்ந்தது. தனியாக உள்ள உறுப்பில் தொடங்குங்கள்.')},
            hint: p('Use the signed value of the term without i.', 'i இல்லாத உறுப்பின் மதிப்பைக் குறியுடன் எழுதுங்கள்.')},
          {label: p('Vertical coordinate', 'செங்குத்து ஆயம்'), answer: 3,
            correct: p('The imaginary part is 3, so move three units up.', 'கற்பனைப் பகுதி 3. எனவே மூன்று அலகுகள் மேலே செல்லுங்கள்.'),
            mistakes: {'-3': p('Look at the plus sign before 3i. This move is up.', '3i-க்கு முன் உள்ள கூட்டல் குறியைக் கவனியுங்கள். இந்நகர்வு மேல்நோக்கி இருக்கும்.'),
              '-2': p('You used the real part twice. Read the number multiplying i.', 'மெய்ப்பகுதியை இரண்டு முறை பயன்படுத்தியுள்ளீர்கள். i-ஐப் பெருக்கும் எண்ணைப் பாருங்கள்.')},
            hint: p('Enter only the real number multiplying i, without writing i.', 'i-ஐப் பெருக்கும் மெய்யெண்ணை மட்டும் எழுதுங்கள்.')},
        ],
      },
      reveal: {
        label: p('Show the worked answer', 'செய்முறையுடன் விடையைக் காண்க'),
        body: [p(tex`The point is «(-2,3)». Move left two units for the real part, then up three units for the imaginary part.`,
          tex`புள்ளி «(-2,3)». மெய்ப்பகுதிக்காக இரண்டு அலகுகள் இடப்பக்கம் சென்று, கற்பனைப் பகுதிக்காக மூன்று அலகுகள் மேலே செல்லுங்கள்.`)],
      },
    },
    {
      id: 'transfer',
      title: p('Exam-style transfer', 'தேர்வு முறையில் ஒரு புதிய கணக்கு'),
      body: [p(tex`Original practice. Solve «x^2=-16». Verify each solution by squaring. Where do the two points lie on the Argand plane?`,
        tex`இந்தப் பாடத்திற்காக உருவாக்கிய பயிற்சி. «x^2=-16»-ஐத் தீர்க்கவும். ஒவ்வொரு தீர்வையும் வர்க்கப்படுத்திச் சரிபார்க்கவும். ஆர்கண்ட் தளத்தில் அந்த இரு புள்ளிகளும் எங்கு அமையும்?`)],
      reveal: {
        label: p('Show the model answer', 'மாதிரி விடையைக் காண்க'),
        body: [
          p(tex`«\begin{aligned}(4i)^2&=16i^2\\&=-16\end{aligned}»`, tex`«\begin{aligned}(4i)^2&=16i^2\\&=-16\end{aligned}»`),
          p(tex`The first square works because squaring the real factor 4 gives 16. The opposite number gives the same square.`,
            tex`மெய்க் காரணி 4-ன் வர்க்கம் 16 என்பதால் முதல் வர்க்கம் பொருந்துகிறது. அதன் எதிர் எண்ணின் வர்க்கமும் அதே மதிப்பைத் தரும்.`),
          p(tex`«\begin{aligned}(-4i)^2&=16i^2\\&=-16\end{aligned}»`, tex`«\begin{aligned}(-4i)^2&=16i^2\\&=-16\end{aligned}»`),
          p(tex`These are the only solutions. Adding 16 to both sides gives «x^2+16=0». It factors as «(x-4i)(x+4i)». A product of complex numbers is zero only if one of the factors is zero.`,
            tex`இவை மட்டுமே தீர்வுகள். இருபுறமும் 16-ஐக் கூட்டினால் «x^2+16=0». அதன் காரணிகள் «(x-4i)(x+4i)». கலப்பெண்களின் பெருக்கல் பூச்சியம் என்றால், காரணிகளில் ஒன்றாவது பூச்சியமாக இருக்க வேண்டும்.`),
          p(tex`Their real parts are both zero, so «(0,4)» and «(0,-4)» lie on the imaginary axis. Include both signs. Write the imaginary parts as 4 and −4.`,
            tex`இரண்டின் மெய்ப்பகுதியும் பூச்சியம். எனவே «(0,4)», «(0,-4)» இரண்டும் கற்பனை அச்சில் அமையும். இரு குறிகளையும் சேருங்கள். கற்பனைப் பகுதிகள் 4, −4 என்று எழுதுங்கள்.`),
        ],
      },
      end: [p(tex`For revision, remember «i^2=-1» and read «a+bi» as the point «(a,b)».`,
        tex`மீள்பார்வைக்கு «i^2=-1» என்பதை நினைவில் வையுங்கள். «a+bi»-ஐப் புள்ளி «(a,b)» என்று படியுங்கள்.`)],
    },
    {
      id: 'powers',
      title: p('Powers of the imaginary unit', 'கற்பனை அலகின் அடுக்குகள்'),
      powers: true,
      body: [p(tex`Predict the value of «i^{10}», then use the explorer to check.`,
        tex`«i^{10}»-ன் மதிப்பைக் கணித்த பிறகு வரைபடக் கருவியால் சரிபாருங்கள்.`)],
      reveal: {
        label: p('Explore why the powers repeat', 'அடுக்குகள் ஏன் மீள்கின்றன என ஆராயுங்கள்'),
        body: [
          p(tex`A positive exponent counts copies in a product. Start with one copy of «i». Multiply by «i» for each new row. The superscript 1 means one copy, and the zeroth power of a nonzero number is 1.`,
            tex`மிகை அடுக்கு என்பது பெருக்கலில் எத்தனை பிரதிகள் உள்ளன என்று காட்டுகிறது. ஓர் «i»-இல் தொடங்குங்கள். அடுத்த ஒவ்வொரு வரிக்கும் «i»-ஆல் பெருக்குங்கள். அடுக்கு 1 என்பது ஒரு பிரதியைக் குறிக்கும். பூச்சியமற்ற எண்ணின் அடுக்கு 0-ன் மதிப்பு 1.`),
          p(tex`«\begin{aligned}i^1&=i\\ i^2&=-1\\ i^3&=i^2i=-i\\ i^4&=-i^2=1\end{aligned}»`,
            tex`«\begin{aligned}i^1&=i\\ i^2&=-1\\ i^3&=i^2i=-i\\ i^4&=-i^2=1\end{aligned}»`),
          p(tex`Each block of four factors is 1, so only the factors left over after grouping can change the value. For negative powers use the reciprocal (one divided by the corresponding positive power). For example, «i^{-1}=-i» since multiplying «i» by «-i» gives 1.`,
            tex`நான்கு காரணிகளின் ஒவ்வொரு குழுவும் 1 ஆகும். எனவே நான்கு நான்காகப் பிரித்த பிறகு மீதமுள்ள காரணிகள் மட்டுமே மதிப்பை மாற்றும். குறை அடுக்கிற்கு அதற்குரிய மிகை அடுக்கின் தலைகீழியைப் பயன்படுத்துங்கள். அதாவது, ஒன்றை அந்த மதிப்பால் வகுக்கவும். «i»-ஐ «-i»-ஆல் பெருக்கினால் 1 என்பதால் «i^{-1}=-i».`),
        ],
        end: [p(tex`Check «i^{10}» with the explorer. Eight factors make two complete groups, leaving two factors. The value is «i^2=-1». Four consecutive powers always add to zero because opposite values cancel in pairs.`,
          tex`«i^{10}»-ஐ வரைபடக் கருவியால் சரிபார்க்கவும். எட்டு காரணிகள் இரண்டு முழுக் குழுக்களாகின்றன. மீதம் இரண்டு காரணிகள். எனவே மதிப்பு «i^2=-1». தொடர்ச்சியான நான்கு அடுக்குகளைக் கூட்டினால் பூச்சியம் கிடைக்கும். எதிர் மதிப்புகள் சோடி சோடியாக ஒன்றையொன்று நீக்குகின்றன.`)],
      },
    },
  ],
});
