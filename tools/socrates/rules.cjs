'use strict';
const tex = String.raw;
const table=tex`\begin{array}{c|ccccc}
\theta &0^\circ&30^\circ&45^\circ&60^\circ&90^\circ\\\hline
\sin &0&\frac12&\frac1{\sqrt2}&\frac{\sqrt3}2&1\\
\cos &1&\frac{\sqrt3}2&\frac1{\sqrt2}&\frac12&0\\
\tan &0&\frac1{\sqrt3}&1&\sqrt3&-\\
\cot &-&\sqrt3&1&\frac1{\sqrt3}&0\\
\sec &1&\frac2{\sqrt3}&\sqrt2&2&-\\
\operatorname{cosec}&-&2&\sqrt2&\frac2{\sqrt3}&1
\end{array}`;
const ratios=tex`\begin{aligned}
\sin\theta&=\frac{O}{H},&\cos\theta&=\frac{A}{H}\\
\tan\theta&=\frac{O}{A},&\cot\theta&=\frac{A}{O}\\
\sec\theta&=\frac{H}{A},&\operatorname{cosec}\theta&=\frac{H}{O}
\end{aligned}`;
const midpoint=tex`M=\left(\frac{x_1+x_2}2,\frac{y_1+y_2}2\right)`;
const rules={
'g9-ch1':[
 tex`A=\{2,4,6\},\quad 4\in A,\;5\notin A`,
 tex`E=\{2,4,6,8\}=\{2k:k\in\{1,2,3,4\}\}`,
 [tex`n(\varnothing)=0,\quad n(\{0\})=1`,tex`A\subseteq B\iff(\forall x\in A,\ x\in B)`,tex`A\subset B\iff A\subseteq B,\ A\ne B`,tex`n(\mathcal P(A))=2^{n(A)}`],
 [tex`A\cup B=\{x:x\in A\lor x\in B\}`,tex`A\cap B=\{x:x\in A\land x\in B\}`,tex`A'=U\setminus A,\quad A\setminus B=A\cap B'`],
 [tex`A\cup B=B\cup A,\quad A\cap B=B\cap A`,tex`A\cap(B\cup C)=(A\cap B)\cup(A\cap C)`,tex`A\cup(B\cap C)=(A\cup B)\cap(A\cup C)`,tex`A\cap A'=\varnothing,\quad A\cup A'=U,\quad (A')'=A`],
 [tex`(A\cup B)'=A'\cap B'`,tex`(A\cap B)'=A'\cup B'`],
 [tex`n(A\cup B)=n(A)+n(B)-n(A\cap B)`,tex`\begin{aligned}n(A\cup B\cup C)&=n(A)+n(B)+n(C)\\&-n(A\cap B)-n(B\cap C)\\&-n(C\cap A)+n(A\cap B\cap C)\end{aligned}`]
],
'g9-ch2':[
 tex`a<\frac{a+b}2<b\quad(a,b\in\mathbb Q,\ a<b)`,
 tex`\gcd(p,q)=1,\quad q=2^m5^n,\quad m,n\in\mathbb Z_{\ge0}`,
 tex`10^{-k}\div10=10^{-(k+1)}`,
 [tex`a^{\frac{m}{n}}=(\sqrt[n]a)^m,\quad a>0,\ n\in\mathbb N^+`,tex`a^{-k}=\frac1{a^k},\quad a\ne0,\ k\in\mathbb Z`],
 tex`a\sqrt m+b\sqrt m=(a+b)\sqrt m,\quad m\ge0`,
 tex`\frac1{a+\sqrt b}=\frac{a-\sqrt b}{a^2-b},\quad b\ge0,\ a^2\ne b`,
 tex`x=a\,10^n,\quad 1\le|a|<10,\ n\in\mathbb Z`,
 tex`\sqrt{a^2}=|a|\quad(a\in\mathbb R)`],
'g9-ch4':{1:[tex`\angle A+\angle B+\angle C=180^\circ`,tex`\angle_{\rm ext}=\angle A+\angle B`],2:tex`\angle A+\angle B+\angle C+\angle D=360^\circ`,3:'d=2r',4:tex`OM\perp AB\implies AM=MB`,5:tex`\angle A+\angle C=\angle B+\angle D=180^\circ`},
'g9-ch5':{1:tex`O=(0,0),\quad P=(x,y)`,3:midpoint,4:[tex`P=\left(\frac{2x_1+x_2}3,\frac{2y_1+y_2}3\right)`,tex`Q=\left(\frac{x_1+2x_2}3,\frac{y_1+2y_2}3\right)`],5:tex`P=\left(\frac{nx_1+mx_2}{m+n},\frac{ny_1+my_2}{m+n}\right)`,6:tex`G=\left(\frac{x_1+x_2+x_3}3,\frac{y_1+y_2+y_3}3\right)`},
'g9-ch6':[ratios,table,[tex`\sin(90^\circ-\theta)=\cos\theta`,tex`\tan(90^\circ-\theta)=\cot\theta`,tex`\sec(90^\circ-\theta)=\operatorname{cosec}\theta`],tex`1^\circ=60',\quad 1'=60''`],
'g9-ch8':{3:tex`\bar x=\frac{\sum x_i}{n},\quad \bar x_f=\frac{\sum f_ix_i}{\sum f_i}`,4:tex`M=\begin{cases}x_{k+1}& n=2k+1\\\frac{x_k+x_{k+1}}2&n=2k\end{cases}`},
'g10-ch1':{1:tex`(a,b)=(c,d)\iff a=c\land b=d`,2:[tex`A\times B=\{(a,b):a\in A,b\in B\}`,tex`n(A\times B)=n(A)n(B)`],3:tex`R\subseteq A\times B,\quad 2^{n(A)n(B)}`,4:tex`f:A\to B,\quad x\mapsto f(x)`,5:tex`\{(x,f(x)):x\in A\}`,6:tex`f(x_1)=f(x_2)\implies x_1=x_2`,7:tex`I_A(x)=x,\quad f(x)=c`,8:tex`(g\circ f)(x)=g(f(x))`,9:tex`y=mx+c,\ y=x^2,\ y=x^3,\ y=\frac1x\ (x\ne0)`},
'g10-ch2':{1:tex`\gcd(a,b)=\gcd(b,r),\quad a=bq+r`,2:tex`\gcd(a,b)=ax+by,\quad x,y\in\mathbb Z`,12:[tex`S_n=\frac{a(1-r^n)}{1-r}\quad(r\ne1)`,tex`S_n=na\quad(r=1)`],14:[tex`\sum_{k=1}^n k=\frac{n(n+1)}2`,tex`\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}6`,tex`\sum_{k=1}^n k^3=\left(\frac{n(n+1)}2\right)^2`]},
'g10-ch3':{3:tex`\frac{p(x)}{q(x)},\quad q(x)\ne0`},
'g10-ch6':{0:ratios,3:table},
'g12-ch4':{4:[tex`\sin^{-1}(\sin\theta)=\theta,\quad |\theta|\le\frac\pi2`,tex`\cos^{-1}(\cos\theta)=\theta,\quad0\le\theta\le\pi`,tex`\tan^{-1}(\tan\theta)=\theta,\quad|\theta|<\frac\pi2`]}
};
function enrich(t,key,index){
 const r=rules[key]?.[index];
 if(r)t.rules=[].concat(r);
 if(t.id==='g9-ch3-what-is-polynomial')t.intro={en:'A polynomial is a finite sum of terms with non-negative integer powers of the variable.',ta:'மாறியின் அடுக்குகள் குறையற்ற முழுக்களாக உள்ள முடிவுறு உறுப்புகளின் கூடுதல் பல்லுறுப்புக் கோவையாகும்.'};
 if(t.rules[0]===table)t.type='table';
 else if(t.rules.length)t.type='formula';
}
const labels={
 'vars':'மாறிகள்','var':'மாறி','drop':'நீக்குக','or':'அல்லது','real, unequal':'வெவ்வேறு மெய் மூலங்கள்','real, equal':'சம மெய் மூலங்கள்','no real roots':'மெய் மூலங்கள் இல்லை','Direct:':'நேர்','Inverse:':'எதிர்','and':'மற்றும்','Line:':'நேர்க்கோடு','Order':'வரிசை','rows':'நிரைகள்','cols':'நிரல்கள்','transpose':'நிரை நிரல் மாற்றம்','in general':'பொதுவாக','inside':'உள்ளே','beyond':'அப்பால்','in':'இல்','on':'மீது','valid and':'அமையும், மேலும்','on major arc':'பெருவில்லில்','is hypotenuse opposite':'கர்ணம், எதிர்க்கோணம்','(Alternate Segment)':'(மாற்றுத் துண்டு)','Ceva:':'சீவா','Menelaus:':'மெனலாஸ்','Area':'பரப்பளவு','Parallel:':'இணை','Perpendicular:':'செங்குத்து','-axis:':'அச்சு','slope':'சாய்வு','-intercept':'வெட்டுத்துண்டு','to':'க்கு','both horizontal':'இரண்டும் கிடைமட்டம்','Height':'உயரம்','Horizontal distance':'கிடைமட்டத் தொலைவு','depression':'இறக்கக் கோணம்','to base':'அடிக்கு','total':'மொத்தம்','(default)':'(தோராயம்)','Solid: CSA':'திண்மம் – வளைபரப்பு','TSA':'மொத்தப் புறப்பரப்பு','Hollow: CSA':'உள்ளீடற்றது – வளைபரப்பு','CSA':'வளைபரப்பு','Sphere:':'கோளம்','Hemi: CSA':'அரைக்கோள வளைபரப்பு','cyl':'உருளை','hollow cyl':'உள்ளீடற்ற உருளை','cone':'கூம்பு','sphere':'கோளம்','hollow sph':'உள்ளீடற்ற கோளம்','hemi':'அரைக்கோளம்','hollow hemi':'உள்ளீடற்ற அரைக்கோளம்','Exposed faces':'வெளிப்புற முகங்களின் பரப்பு','joined':'இணைத்த பின்','carved':'செதுக்கியபின்','outer':'வெளி','cavity':'உட்குழி','before':'முன்','after':'பின்','small':'சிறியது','large':'பெரியது','flow':'ஓட்டம்','number of nonzero rows in row-echelon form':'படிக்கட்டு வடிவில் பூச்சியமற்ற நிரைகளின் எண்ணிக்கை','unique':'ஒரே தீர்வு','infinite':'முடிவிலாத் தீர்வுகள்','no solution':'தீர்வு இல்லை','has real coefficients':'மெய் கெழுக்களைக் கொண்டது'
};
function tamil(x){
 return x.replace(/\\text\{([^}]+)\}/g,(all,s)=>Object.hasOwn(labels,s.trim())?'\\text{ '+labels[s.trim()]+' }':all);
}
const pair=(en,ta)=>({en,ta});
function qualify(topic,key,index){
 enrich(topic,key,index);
 const {id}=topic;
 const note=require('./notes.cjs')[key]?.[index];
 if(note)topic.conditions=pair(...note);
 if(topic.rules[0]===ratios)topic.conditions=pair('For an acute angle θ, O and A are the opposite and adjacent legs. H is the hypotenuse, opposite the right angle.','குறுங்கோணம் θ க்கு O எதிர்ப்பக்கம், A அடுத்த பக்கம். செங்கோணத்திற்கு எதிரான கர்ணம் H.');
 if(topic.type==='table')topic.conditions=pair('A dash marks an undefined ratio. Its denominator is zero.','கோடிட்ட இடத்தில் பகுதி பூச்சியம் என்பதால் விகிதம் வரையறுக்கப்படவில்லை.');
 if(key==='g10-ch6'&&[1,2,5,6].includes(index))topic.conditions=pair('Every ratio used must be defined. Never cancel a factor that can be zero without checking that case.','பயன்படுத்தும் எல்லா விகிதங்களும் வரையறுக்கப்பட்டிருக்க வேண்டும். பூச்சியமாகக்கூடிய காரணியை நீக்குமுன் அந்நிலையைத் தனியே சோதிக்கவும்.');
 if(key==='g10-ch7'&&index>0)topic.conditions=pair('Use one length unit. A hollow solid requires R > r > 0 for the outer and inner radii. Surface area uses square units and volume uses cubic units.','அனைத்து நீளங்களுக்கும் ஒரே அலகு. உள்ளீடற்ற திண்மத்திற்கு வெளி ஆரம் R > உள் ஆரம் r > 0. புறப்பரப்பு சதுர அலகிலும் கனஅளவு கன அலகிலும் அமையும்.');
 if(key==='g10-ch8'&&[5,6].includes(index))topic.conditions=pair('Use positive step size c and at least one observation.','படி அளவு c மிகை எண்ணாக இருக்க வேண்டும். குறைந்தது ஒரு தரவு தேவை.');
 if(key==='g10-ch6'&&[1,5].includes(index))topic.conditions=pair('Tangent and secant require nonzero cosine. Cotangent and cosecant require nonzero sine. In a right triangle use an acute angle.','tan, sec ஆகியவற்றுக்கு cos மதிப்பு பூச்சியமற்றதாகவும் cot, cosec ஆகியவற்றுக்கு sin மதிப்பு பூச்சியமற்றதாகவும் இருக்க வேண்டும். செங்கோண முக்கோணத்தில் குறுங்கோணத்தைப் பயன்படுத்துக.');
 if(id==='types'){
   topic.intro=pair('A subset contains only members of the original set. Each member can be included or left out, giving two choices per member. The power set contains all subsets.','ஓர் உட்கணத்தின் உறுப்புகள் அனைத்தும் மூலக் கணத்தில் இருக்கும். ஒவ்வோர் உறுப்பையும் சேர்க்கலாம் அல்லது விடலாம். அனைத்து உட்கணங்களும் சேர்ந்ததே அடுக்குக் கணம்.');
   topic.ideas=[
    {id:'empty',title:pair('Empty set','வெற்றுக் கணம்'),text:pair('No members. Its cardinality is zero, so it is finite.','உறுப்புகளே இல்லை. ஆதி எண் பூச்சியம். ஆகவே இது முடிவுறு கணம்.'),tex:tex`\varnothing=\{\},\quad n(\varnothing)=0`,explore:true},
    {id:'singleton',title:pair('Singleton','ஓருறுப்புக் கணம்'),text:pair('Exactly one distinct member. Even zero can be that member. This set is finite too.','ஒரே ஓர் உறுப்பு உண்டு. அது பூச்சியமாகவும் இருக்கலாம். இதுவும் முடிவுறு கணமே.'),tex:tex`\{0\}\ne\varnothing,\quad n(\{0\})=1`,explore:true},
    {id:'finite',title:pair('Finite and infinite','முடிவுறு, முடிவுறாக் கணங்கள்'),text:pair('Counting a finite set ends. The positive integers continue without a last member. The dots mean the list continues.','முடிவுறு கணத்தில் உறுப்புகளை எண்ணி முடிக்கலாம். மிகை முழு எண்களுக்குக் கடைசி எண் இல்லை. புள்ளிகள் பட்டியல் தொடர்வதைக் காட்டுகின்றன.'),tex:tex`\{1,2,3,\ldots\}`},
    {id:'equal',title:pair('Equal and equivalent','சம கணங்களும் சமான கணங்களும்'),text:pair('Equal sets have exactly the same members. Equivalent finite sets have the same count, even if the members differ.','சம கணங்களில் உறுப்புகள் ஒரேவையாக இருக்கும். சமான முடிவுறு கணங்களின் ஆதி எண்கள் சமம். உறுப்புகள் வேறுபடலாம்.'),tex:tex`\{1,2\}\ne\{3,4\},\quad n(\{1,2\})=n(\{3,4\})`}
   ];
   topic.ideas.push(
    {id:'proper',title:pair('Proper subset','தகு உட்கணம்'),text:pair('Every member of A belongs to B, but B has at least one extra member. The empty set is a subset of every set.','A இன் ஒவ்வோர் உறுப்பும் B இல் உள்ளது. மேலும் B இல் குறைந்தது ஓர் கூடுதல் உறுப்பு உள்ளது. வெற்றுக் கணம் ஒவ்வொரு கணத்திற்கும் உட்கணமாகும்.'),tex:tex`\varnothing\subset\{0\},\qquad \{0\}\subseteq\{0\}`},
    {id:'disjoint',title:pair('Disjoint sets','வெட்டாக் கணங்கள்'),text:pair('There is no common member. Even one shared member makes the sets overlap.','பொதுவான உறுப்பு ஏதுமில்லை. ஓர் உறுப்பாவது பொதுவாக இருந்தால் கணங்கள் வெட்டும்.'),tex:tex`A\cap B=\varnothing`}
   );
 }
 if(id==='set')topic.intro=pair('A set is a collection with a clear rule that decides whether each object belongs.','ஒவ்வொரு பொருளும் உறுப்பா இல்லையா என்பதைத் தெளிவாக முடிவு செய்யக்கூடிய தொகுப்பே கணம்.');
 if(id==='g9-ch3-algebraic-identities')topic.rules.push(tex`(a\pm b)^2=a^2\pm2ab+b^2`,tex`a^2-b^2=(a-b)(a+b)`,tex`a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)`);
 if(id==='g9-ch3-linear-two-vars')topic.rules.push(tex`x=\frac{D_x}{D},\quad y=\frac{D_y}{D},\quad D\ne0`);
 if(id==='g9-ch3-factorisation')topic.rules=[tex`(kx+m)(lx+n)=klx^2+(kn+ml)x+mn`];
 if(id==='g10-ch2-primes')topic.rules.push(tex`\gcd(a,b)\operatorname{lcm}(a,b)=ab,\quad a,b\in\mathbb Z_{>0}`);
 if(id==='g10-ch2-congruence')topic.rules=[tex`a\equiv b\pmod m\iff m\mid(a-b),\quad m\in\mathbb Z_{>0}`];
 if(id==='g10-ch2-ap-sum')topic.rules.push(tex`S_n=\frac n2[2a+(n-1)d]`);
 if(id==='g10-ch4-triangle-construction')topic.rules=[tex`\angle QPR=\theta,\quad 0^\circ<\theta<180^\circ`];
 if(id==='g10-ch5-general-form')topic.rules.push(tex`b=0,\ a\ne0:\quad x=-\frac ca`);
 if(id==='g10-ch6-identity-sin-cos')topic.title=pair('First Pythagorean identity','முதல் அடிப்படை முற்றொருமை');
 if(id==='g10-ch3-discriminant')topic.title=pair('Discriminant and the nature of roots','பிரித்தறிகாட்டியும் மூலங்களின் தன்மையும்');
 if(id==='g10-ch5-slope-intercept-form')topic.title=pair('Slope and vertical intercept','சாய்வும் செங்குத்து அச்சு வெட்டுத்துண்டும்');
 if(id==='g10-ch5-intercept-form')topic.title=pair('Intercept form','வெட்டுத்துண்டு வடிவம்');
 if(id==='g10-ch5-inclination-slope')topic.title=pair('Inclination and slope','சாய்வுக் கோணமும் சாய்வும்');
 if(id==='g10-ch8-event-types')topic.rules=[tex`A\cap B=\varnothing`,tex`A\cup B=S`];
 if(id==='lab-0')topic.rules.unshift(tex`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`);
 if(id==='lab-1')topic.rules.push(tex`A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\quad A^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\quad(ad\ne bc)`);
 if(id==='lab-7')topic.rules.push(tex`AX=B,\quad |A|\ne0\implies x_i=\frac{|A_i|}{|A|}`),topic.conditions=pair('n counts unknowns. For Cramer’s rule A is square and Aᵢ replaces column i by B.','n என்பது தெரியாத மாறிகளின் எண்ணிக்கை. கிராமர் விதியில் A சதுர அணி. i ஆம் நிரலுக்குப் பதில் B ஐ அமைத்தால் Aᵢ கிடைக்கும்.');
 if(id==='g12-ch3-vieta-transformations')topic.rules.push(tex`ax^3+bx^2+cx+d=0,\quad a\ne0`,tex`\begin{aligned}\alpha+\beta+\gamma&=-b/a\\\alpha\beta+\beta\gamma+\gamma\alpha&=c/a\\\alpha\beta\gamma&=-d/a\end{aligned}`);
 if(id==='g12-ch7-secant-to-tangent')topic.rules.push(tex`(uv)'=u'v+uv',\quad (f\circ g)'=(f'\circ g)g'`,tex`\left(\frac uv\right)'=\frac{u'v-uv'}{v^2},\quad v\ne0`,tex`(x^n)'=nx^{n-1}\quad(x>0)`,tex`(\sin x)'=\cos x,\quad(\cos x)'=-\sin x`,tex`(e^x)'=e^x,\quad(\ln x)'=\frac1x\ (x>0)`);
 if(id==='g12-ch9-signed-area-and-definite-integral'){
  topic.rules.push(tex`\int x^p\,dx=\frac{x^{p+1}}{p+1}+C,\quad x>0,\ p\ne-1`,tex`\int\frac1x\,dx=\ln|x|+C,\quad x\ne0`,tex`\int e^x\,dx=e^x+C`,tex`\int\sin x\,dx=-\cos x+C`,tex`\int\cos x\,dx=\sin x+C`,tex`\int u\,dv=uv-\int v\,du`);
  topic.conditions=pair('For continuous f, reversing bounds reverses the sign. Use absolute values before integrating for geometric area. C is arbitrary on each interval of definition. Trigonometric arguments are in radians.','தொடர்ச்சியான f க்கு எல்லைகளை மாற்றினால் குறி மாறும். வடிவியல் பரப்பிற்குத் தொகையிடும் முன் தனிமதிப்பை எடுக்கவும். வரையறுக்கப்பட்ட ஒவ்வோர் இடைவெளியிலும் C ஒரு மாறிலி. கோணங்கள் ரேடியனில் அமையும்.');
 }
 if(id==='g12-ch10-first-order-ode-methods')topic.rules.splice(3,0,tex`y=\frac1\mu\left(\int \mu Q\,dx+C\right)`);
 if(id==='g12-ch12-binary-operations-and-modular-arithmetic')topic.rules.push(tex`a\equiv b\pmod m\iff m\mid(a-b),\quad m\in\mathbb Z_{>0}`);
 if(['demorgan','g9-ch3-remainder-factor','g9-ch4-section-4.6','g10-ch4-bpt-thales','g10-ch4-converse-bpt','g10-ch4-angle-bisector','g10-ch4-converse-abt','g10-ch4-pythagoras','g10-ch4-circles-tangents','g10-ch4-concurrency','g10-ch8-addition-two','g10-ch8-addition-three','g12-ch7-mean-value-theorem'].includes(id))topic.type='theorem';
 if(['set','types','forms','real2','operations','g9-ch5-section-5.2','g9-ch6-section-6.1','g10-ch6-trig-ratios','g10-ch8-event-types','g10-ch8-sample-space','g10-ch1-section-4','g10-ch1-section-5','probability-1','probability-2'].includes(id))topic.type='definition';
 if(['properties','real4','real7','g10-ch2-recursive','g10-ch4-similarity-criteria','lab-5','lab-7','g12-ch3-descartes-signs','g12-ch12-truth-tables-and-equivalence'].includes(id))topic.type='rule';
}
module.exports={enrich:qualify,tamil};
