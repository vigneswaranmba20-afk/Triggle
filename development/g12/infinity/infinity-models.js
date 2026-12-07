'use strict';

window.InfinityModels = (() => {
  const pi = Math.PI;
  const rounded = x => Number(x.toFixed(4));
  const samples = (fn, start, end, n = 96) =>
    Array.from({length: n + 1}, (_, i) => {
      // Preserve exact endpoints; arithmetic interpolation can drift past an inverse-function domain.
      const x = i === 0 ? start : i === n ? end : start + (end - start) * i / n;
      return [x, fn(x)];
    });
  const line = (points, kind = 'primary') => ({points, kind});
  const region = (points, negative = false) => ({points, kind: negative ? 'negative-region' : 'region'});
  const param = (label, min, max, step, initial) => ({label, min, max, step, initial});
  const choice = (label, choices, initial) => ({label, choices, initial});
  const truthValues = [['False · 0', 'பொய் · 0'], ['True · 1', 'மெய் · 1']];
  const between = (p, q) => [p, q];
  const valuesByScene = new Map();
  let sceneInstance = 0;

  // Deterministic seeded PRNG (LCG) for reproducible Binomial observed frequencies (N = 100 trials)
  function seededBinomialCounts(p, nTrials = 100) {
    let seed = Math.round(p * 1000) * 1664525 + 1013904223;
    const next = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const counts = [0, 0, 0, 0];
    for (let t = 0; t < nTrials; t++) {
      let s = 0;
      for (let j = 0; j < 3; j++) if (next() < p) s++;
      counts[s]++;
    }
    return counts;
  }

  const scenes = {
    motion: {
      task:['Compare average speed over the next h seconds with instantaneous speed at t.',
        'அடுத்த h விநாடிகளின் சராசரி வேகத்தை t-இல் உள்ள கணநேர வேகத்துடன் ஒப்பிடுக.'],
      params:[param(['Time t (s)', 'நேரம் t (வி)'],0,3,.5,1),param(['Time interval h (s)', 'நேர இடைவெளி h (வி)'],0,2,.25,1)],
      model([t,h]) {
        const position = x=>x*x;
        const slope = 2*t+h;
        const p=[t,position(t)], q=[t+h,position(t+h)];
        return {
          bounds:[0,5,0,25], horizontalLabel:'t',verticalLabel:'s',
          lines:[line(samples(position,0,5)),line([p,q],'secondary'),
            line([[Math.max(0,t-.5),position(t)+2*t*(Math.max(0,t-.5)-t)],[t+1,position(t)+2*t]],'guide')],
          points:h ? [p,q] : [p],
          equations:['s(t)=t^2,\\quad v(t)=2t='+2*t+'\\;\\mathrm{m/s}',
            h ? '\\dfrac{s(t+h)-s(t)}{h}=2t+h='+slope+'\\;\\mathrm{m/s}'
              : '\\lim_{h\\to0^+}\\dfrac{s(t+h)-s(t)}{h}=2t'],
          state:['Position is measured in metres and time in seconds. For t ≥ 0 the motion is nondecreasing, so the slopes give speeds.',
            'இடம் மீட்டரிலும் நேரம் விநாடியிலும் அளக்கப்படுகிறது. t ≥ 0-க்கு இயக்கம் குறையாததால் சாய்வுகள் வேகங்களைக் காட்டுகின்றன.']
        };
      }
    },
    curveShape: {
      task:['Move through both stationary points and the inflection point. Predict the signs of the two derivatives.',
        'இரு நிலைப்புள்ளிகள் மற்றும் வளைவு மாறும் புள்ளி வழியாக நகர்ந்து, இரு வகைக்கெழுக்களின் குறிகளை ஊகிக்கவும்.'],
      params:[param(['Horizontal position x', 'கிடை நிலை x'],-2,2,.25,.5)],
      model([x]) {
        const f = t=>t*t*t-3*t, first=3*x*x-3, second=6*x;
        const relation = first===0 ? ['The tangent is horizontal. Compare slopes on each side.',
          'தொடுகோடு கிடைமட்டம். இருபக்கச் சாய்வுகளையும் ஒப்பிடுக.']
          : first>0 ? ['The function is increasing here.', 'இங்கு சார்பு வளர்கிறது.']
            : ['The function is decreasing here.', 'இங்கு சார்பு குறைகிறது.'];
        return {
          bounds:[-2.5,2.5,-6,6],
          lines:[line(samples(f,-2.5,2.5)),line([[x-.43,f(x)-.43*first],[x+.43,f(x)+.43*first]],'secondary')],
          points:[[-1,2],[0,0],[1,-2],[x,f(x)]],
          equations:['f(x)=x^3-3x,\\quad f^\\prime(x)='+first+',\\quad f^{\\prime\\prime}(x)='+second],
          state: x===0 ? ['The concavity changes at zero. The slope here is not zero.',
            'பூச்சியத்தில் வளைவுத் திசை மாறுகிறது. இங்கு சாய்வு பூச்சியம் அன்று.'] : relation
        };
      }
    },
    horizontalSlices: {
      task:['Find the left and right boundaries by sliding the horizontal strip up to an intersection.',
        'கிடைத் துண்டை வெட்டுப்புள்ளி வரை நகர்த்தி இடது, வலது எல்லைகளைக் காண்க.'],
      params:[param(['Slice height y', 'துண்டின் உயரம் y'],-2,2,.25,1)],
      model([y]) {
        const branch = samples(x=>Math.sqrt(x),0,4);
        const curve = branch.map(([x,v])=>[x,-v]);
        return {
          bounds:[-1,5,-3,3],
          lines:[line(branch),line(curve),line([[4,-2],[4,2]],'secondary'),line([[y*y,y],[4,y]],'guide')],
          polygons:[region([...branch,[4,-2],...curve.slice().reverse()])],
          points:[[y*y,y],[4,y]],
          equations:['x_{\\text{right}}-x_{\\text{left}}=4-y^2='+rounded(4-y*y),
            'A=\\int_{-2}^2(4-y^2)\\,dy=\\dfrac{32}{3}'],
          state:['Use dy because the strip is horizontal. Its width is zero at both intersection heights.',
            'துண்டு கிடைமட்டம் என்பதால் dy பயன்படுத்துக. இரு வெட்டுப்புள்ளி உயரங்களிலும் அகலம் பூச்சியம்.']
        };
      }
    },
    gammaRecurrence: {
      task:['Increase n and compare the two adjacent Gamma integrands. Predict the factor relating their total areas.',
        'n-ஐ அதிகரித்து அடுத்தடுத்த இரு காமா தொகையீட்டு உருக்களை ஒப்பிடுக. மொத்தப் பரப்புகளை இணைக்கும் காரணியை ஊகிக்கவும்.'],
      params:[param(['Gamma argument n', 'காமா சார்பின் உள்ளீடு n'],1,6,1,3)],
      model([n]) {
        const g = samples(t=>t**(n-1)*Math.exp(-t),0,12);
        const next = samples(t=>t**n*Math.exp(-t),0,12);
        const upper=Math.ceil(Math.max(...next.map(([,v])=>v)));
        const gamma=Array.from({length:n-1},(_,i)=>i+1).reduce((a,b)=>a*b,1);
        return {
          bounds:[0,12,0,upper*1.12],yTicks:[0,.25,.5,.75,1].map(t=>rounded(t*upper)),
          lines:[line(g),line(next,'secondary')],
          equations:['\\Gamma('+n+')='+gamma+',\\quad \\Gamma('+(n+1)+')='+n*gamma,
            '\\Gamma(n+1)=n\\Gamma(n),\\quad \\Gamma(1)=1'],
          state:['Integration by parts multiplies the total area by n. The picture shows only the finite portion through x = 12.',
            'பகுதித் தொகையீடு மொத்தப் பரப்பை n மடங்காக்குகிறது. படத்தில் x = 12 வரையிலான முடிவுறும் பகுதி மட்டும் காட்டப்பட்டுள்ளது.']
        };
      }
    },
    population: {
      task:['Change the starting population and compare growth, decay and the zero equilibrium.',
        'தொடக்க மக்கள்தொகையை மாற்றி வளர்ச்சி, சிதைவு, பூச்சியச் சமநிலை ஆகியவற்றை ஒப்பிடுக.'],
      params:[param(['Initial population','தொடக்க மக்கள்தொகை'],0,100,20,60),
        param(['Rate per year','ஆண்டுக்கான வீதம்'],-.5,.5,.25,.25)],
      model([initial,k]) {
        const f = t => initial*Math.exp(k*t);
        const bounds=[0,4,0,Math.max(100,Math.ceil(f(4)/100)*100)];
        const field=[];
        for (const t of [0,.8,1.6,2.4,3.2,4]) for (const y of [0,.25,.5,.75,1].map(x=>x*bounds[3])) {
          const slope=k*y, half=.18/Math.hypot(1,4*slope/bounds[3]);
          field.push(line([[t-half,y-slope*half],[t+half,y+slope*half]],'guide'));
        }
        return {
          bounds, horizontalLabel:'t',verticalLabel:'N',
          yTicks:[0,.25,.5,.75,1].map(x=>rounded(x*bounds[3])),
          lines:[...field,line(samples(f,0,4))],points:[[0,initial],[4,f(4)]],
          equations:['\\dfrac{dN}{dt}=kN,\\quad k='+k,'N(0)='+initial+',\\quad N(4)\\approx '+rounded(f(4))],
          state:initial===0 || k===0 ? ['The chosen solution is constant. Every marked slope on this solution is zero.',
            'தேர்ந்த தீர்வு மாறிலி. இத்தீர்வின் குறிக்கப்பட்ட சாய்வுகள் அனைத்தும் பூச்சியம்.']
            : ['t is time in years, N is the model population and k is the rate per year. The initial population selects one solution curve.',
              't என்பது ஆண்டுகளில் நேரம், N என்பது மாதிரி மக்கள்தொகை, k என்பது ஆண்டுக்கான வீதம். தொடக்க மதிப்பு ஒரு தீர்வு வளைவைத் தேர்ந்தெடுக்கிறது.']
        };
      }
    },
    massExperiment: {
      task:['Try two coins and two dice. Compare the observed proportions with the exact distribution.',
        'இரு நாணயங்களையும் இரு பகடைகளையும் முயல்க. உற்றுநோக்கிய ஒப்பு நிகழ்வெண்ணைத் துல்லியப் பரவலுடன் ஒப்பிடுக.'],
      params:[choice(['Experiment','சோதனை'], [['Coins','நாணயங்கள்'], ['Dice','பகடைகள்']], 0),
        param(['Number of trials','சோதனை எண்ணிக்கை'],25,200,25,100)],
      model([dice,count]) {
        const terms = dice ? 11 : 3;
        const start = dice ? 2 : 0;
        const probability = dice ? Array.from({length:11},(_,k)=>(6-Math.abs(k-5))/36) : [.25,.5,.25];
        const counts = Array(terms).fill(0);
        let seed = 16843009;
        const roll = faces => {
          seed=(Math.imul(1664525,seed)+1013904223)>>>0;
          return Math.floor(seed/4294967296*faces);
        };
        for (let trial=0;trial<count;trial++) {
          const sides=dice?6:2;
          counts[roll(sides)+roll(sides)]++;
        }
        const bars=[];
        const bar = (x,p,observed) => region([[x-.15,0],[x+.15,0],[x+.15,p],[x-.15,p]],observed);
        probability.forEach((p,k)=>{
          bars.push(bar(k+start-.17,p),bar(k+start+.17,counts[k]/count,true));
        });
        return {
          bounds:[start-.65,start+terms-.35,0,Math.max(dice ? .25 : .6,...counts.map(v=>v/count))+.05],
          xTicks:Array.from({length:terms},(_,i)=>start+i),horizontalLabel:'x',verticalLabel:'P',
          polygons:bars, points:probability.map((p,i)=>[i+start,p]),
          table:[['x','P(X=x)','n(x)','n(x)/n'],...probability.map((p,k)=>[k+start,rounded(p),counts[k],rounded(counts[k]/count)])],
          equations:['\\sum_x P(X=x)=1,\\quad n='+count],
          state:dice ? ['X is the sum of the two dice. Blue is theoretical and rose is observed in the seeded simulation.',
            'X என்பது இரு பகடைகளின் கூடுதல். நீலம் கோட்பாட்டையும் இளஞ்சிவப்பு முன்விதை கொண்ட உருவகச் சோதனை முடிவையும் குறிக்கிறது.']
            : ['X is the number of heads in two coin tosses. Blue is theoretical and rose is observed in the seeded simulation.',
              'இரு நாணயச் சுண்டல்களில் தலை விழும் எண்ணிக்கை X. நீலம் கோட்பாட்டையும் இளஞ்சிவப்பு முன்விதை கொண்ட உருவகச் சோதனை முடிவையும் குறிக்கிறது.']
        };
      }
    },
    densityInterval: {
      task:['Move either endpoint. Compare the shaded area with the rise in cumulative probability.',
        'ஏதேனும் ஒரு முனையை நகர்த்துக. நிறமிட்ட பரப்பை திரள் நிகழ்தகவின் உயர்வுடன் ஒப்பிடுக.'],
      params:[param(['Left endpoint a', 'இடது முனை a'],0,2,.5,1),param(['Right endpoint b', 'வலது முனை b'],2,4,.5,3)],
      model([a,b]) {
        return {
          bounds:[-1,5,0,.6],verticalLabel:'f',
          lines:[line([[-1,0],[0,0]]),line([[0,.25],[4,.25]]),line([[4,0],[5,0]])],
          polygons:[region([[a,0],[a,.25],[b,.25],[b,0]])],
          secondGraph:{bounds:[-1,5,0,1.1],verticalLabel:'F',
            lines:[line([[-1,0],[0,0],[4,1],[5,1]],'secondary')],points:[[a,a/4],[b,b/4]]},
          equations:['f(x)=\\tfrac14\\quad (0<x<4)',
            'P(a\\le X\\le b)=F(b)-F(a)=\\dfrac{b-a}{4}='+rounded((b-a)/4)],
          state:['The density f outside the interval from 0 to 4 is zero. Density gives probability after integration. The CDF is monotone and reaches one.',
            '0 முதல் 4 வரை உள்ள இடைவெளிக்கு வெளியே அடர்த்தி f பூச்சியம். அடர்த்தியைத் தொகையிட்டால் நிகழ்தகவு கிடைக்கும். திரள் பரவல் சார்பு குறையாது, ஒன்றை அடையும்.']
        };
      }
    },
    probabilitySpread: {
      task:['Shift the outcomes, then change the spacing. Predict which change affects the variance.',
        'விளைவுகளை நகர்த்தி, பின்னர் இடைவெளியை மாற்றுக. எந்த மாற்றம் மாறுபாட்டைப் பாதிக்கும் என ஊகிக்கவும்.'],
      params:[param(['Shift','இடப்பெயர்ச்சி'],-2,2,1,0),param(['Spacing','இடைவெளி'],0,2,.5,1)],
      model([a,d]) {
        const probability=d ? [[a,.25],[a+d,.5],[a+2*d,.25]] : [[a,1]];
        const center = a+d;
        const variance = d*d/2;
        return {
          bounds:[-3,7,0,1.1],horizontalLabel:'x',verticalLabel:'P',
          points:probability,
          polygons:probability.map(([x,p])=>region([[x-.17,0],[x-.17,p],[x+.17,p],[x+.17,0]])),
          lines:[line([[center,0],[center,1.1]],'secondary guide')],
          equations:['E[X]='+center+',\\quad \\operatorname{Var}(X)='+variance,
            '\\sigma\\approx '+rounded(Math.sqrt(variance))],
          state:d ? ['The dashed line marks the balance point. Shifting by a constant moves the mean and leaves the variance unchanged.',
            'கோடிட்ட கோடு சமநிலைப் புள்ளியைக் காட்டுகிறது. மாறிலி அளவு நகர்த்துவது சராசரியை மாற்றும். மாறுபாடு மாறாது.']
            : ['All three outcomes coincide, so probability one lies at a single point and the variance is zero.',
              'மூன்று விளைவுகளும் ஒன்றாவதால் ஒரே புள்ளியில் நிகழ்தகவு ஒன்று, மாறுபாடு பூச்சியம்.']
        };
      }
    },
    cayley: {
      task:['Compare addition and multiplication modulo m. Look for a row and column that copy the headings.',
        'மட்டு m கூட்டலையும் பெருக்கலையும் ஒப்பிடுக. தலைப்புகளை அப்படியே தரும் நிரை, நிரலைக் காண்க.'],
      params:[param(['Modulus m', 'மட்டு m'],2,6,1,5),
        choice(['Operation','செயலி'], [['Add','கூட்டல்'], ['Multiply','பெருக்கல்']], 0)],
      model([m,multiply]) {
        const values=Array.from({length:m},(_,i)=>i);
        const operation=(a,b)=>(multiply?a*b:a+b)%m;
        const identity=Number(Boolean(multiply));
        const inverses=values.map(a=>values.find(b=>operation(a,b)===identity));
        return {
          table:[[multiply?'×':'⊕',...values],...values.map(a=>[a,...values.map(b=>operation(a,b))])],
          rowHeaders:true,
          equations:['e='+identity, 'a\\in\\mathbb{Z}_{'+m+'}'],
          additionalTable:[['a',multiply ? 'a⁻¹' : '−a'],...values.map((a,i)=>[a,inverses[i]??'–'])],
          state:multiply ? ['Every product stays in the set. The identity is 1. A dash means there is no multiplicative inverse. Multiplication modulo m is associative.',
            'ஒவ்வொரு பெருக்கற்பலனும் கணத்தில் உள்ளது. சமனி 1. கோடு பெருக்கல் நேர்மாறு இல்லை என்பதைக் குறிக்கிறது. மட்டு m பெருக்கல் சேர்ப்புப் பண்புடையது.']
            : ['Every sum stays in the set. The identity is 0 and every element has an additive inverse. Addition modulo m is associative.',
              'ஒவ்வொரு கூடுதலும் கணத்தில் உள்ளது. சமனி 0. ஒவ்வொரு உறுப்புக்கும் கூட்டல் நேர்மாறு உண்டு. மட்டு m கூட்டல் சேர்ப்புப் பண்புடையது.']
        };
      }
    },
    booleanProduct: {
      task:['Predict the upper-left entry when you change p. A Boolean product uses AND within each pair and OR to combine pairs.',
        'p-ஐ மாற்றும்போது மேல் இடது உறுப்பு என்னவாகும் என ஊகிக்கவும். பூலியப் பெருக்கலில் ஒவ்வொரு சோடிக்கும் AND, சோடிகளை இணைக்க OR பயன்படுத்தப்படுகிறது.'],
      params:[choice(['Matrix entry p', 'அணி உறுப்பு p'], [['0'], ['1']], 0),
        choice(['Matrix entry q', 'அணி உறுப்பு q'], [['0'], ['1']], 1),
        choice(['Matrix entry r', 'அணி உறுப்பு r'], [['0'], ['1']], 1)],
      model([p,q,r]) {
        return {
          equations:['A=\\begin{bmatrix}'+p+'&1\\\\0&'+q+'\\end{bmatrix},\\quad B=\\begin{bmatrix}1&0\\\\'+r+'&1\\end{bmatrix}',
            'A\\odot B=\\begin{bmatrix}'+Number(Boolean(p||r))+'&1\\\\'+Number(Boolean(q&&r))+'&'+q+'\\end{bmatrix}'],
          state:['The upper-left entry is (p AND 1) OR (1 AND r). Its result is p OR r and is always 0 or 1.',
            'மேல் இடது உறுப்பு (p AND 1) OR (1 AND r). அதன் முடிவு p OR r. அது எப்போதும் 0 அல்லது 1.']
        };
      }
    },
    shiftedRoots: {
      task:['Predict how the sum of three roots changes if every root shifts by the same amount.',
        'மூன்று மூலங்களும் ஒரே அளவு நகர்ந்தால் அவற்றின் கூடுதல் எவ்வாறு மாறும் என ஊகிக்கவும்.'],
      params:[param(['Root shift','மூலங்களின் இடப்பெயர்ச்சி'],-2,2,.5,1)],
      model([shift]) {
        const original = [-2,1,3];
        const roots = original.map(root=>root+shift);
        const polynomial = (x,list) => list.reduce((acc,root)=>acc*(x-root),1);
        const [a,b,c] = roots;
        return {
          bounds:[-6,6,-12,12],
          lines:[line(samples(x=>polynomial(x,original),-6,6),'secondary guide'),
            line(samples(x=>polynomial(x,roots),-6,6))],
          points:roots.map(x=>[x,0]),
          equations:['(r_1,r_2,r_3)=(' + roots.join(',') + ')',
            'r_1+r_2+r_3=' + (a+b+c) + ',\\quad r_1r_2+r_2r_3+r_3r_1=' + (a*b+b*c+c*a),
            'r_1r_2r_3=' + a*b*c],
          state:['To shift roots right by k, substitute x − k into the original polynomial. The sum increases by 3k.',
            'மூலங்களை k அளவு வலப்புறம் நகர்த்த, தொடக்கப் பல்லுறுப்புக்கோவையில் x − k-ஐப் பிரதியிடுக. கூடுதல் 3k அளவு உயரும்.']
        };
      }
    },
    intersection: {
      task:['Move the horizontal line through the vertex. Predict when two intersections become one.',
        'கிடைக்கோட்டை உச்சி வழியாக நகர்த்தவும். இரு வெட்டுப்புள்ளிகள் எப்போது ஒன்றாகும் என ஊகிக்கவும்.'],
      params:[param(['Horizontal line height','கிடைக்கோட்டின் உயரம்'],-4,4,.5,1)],
      model([k]) {
        const root = Math.sqrt(Math.max(0,k+2));
        const points = k<-2 ? [] : k===-2 ? [[0,k]] : [[-root,k],[root,k]];
        return {
          bounds:[-3.5,3.5,-4.5,8],
          lines:[line(samples(x=>x*x-2,-3.5,3.5)),line([[-3.5,k],[3.5,k]],'secondary')],
          points,
          equations:['y=x^2-2,\\quad y=' + k, 'x^2=' + (k+2)],
          state:k<-2 ? ['There are no real intersections. The equation has a pair of non-real roots.',
            'மெய் வெட்டுப்புள்ளிகள் இல்லை. சமன்பாட்டுக்கு மெய்யற்ற இரு மூலங்கள் உள்ளன.']
            : k===-2 ? ['The line touches at a repeated root.','கோடு இரட்டை மூலத்தில் தொடுகிறது.']
              : ['There are two intersections and two distinct real roots.','இரு வெட்டுப்புள்ளிகளும் இரு வெவ்வேறு மெய் மூலங்களும் உள்ளன.']
        };
      }
    },
    repeatedRoots: {
      task:['Predict which roots touch the axis. Then move the fixed double root onto one of the other roots.',
        'எந்த மூலங்கள் அச்சைத் தொடும் என ஊகிக்கவும். பின்னர் இரட்டை மூலத்தை மற்றொரு மூலத்துடன் ஒன்றாக்கவும்.'],
      params:[param(['Double root a', 'இரட்டை மூலம் a'],-2,2,.5,1),param(['Constant b in x² + b', 'x² + b இல் மாறிலி b'],-4,2,1,-1)],
      model([a,b]) {
        const roots = new Map([[a,2]]);
        if (b < 0) {
          for (const root of [-Math.sqrt(-b),Math.sqrt(-b)]) roots.set(root,(roots.get(root)??0)+1);
        } else if (!b) roots.set(0,(roots.get(0)??0)+2);
        const points = [...roots.keys()].sort((x,y)=>x-y).map(x=>[x,0]);
        return {
          bounds:[-4,4,-16,22],
          lines:[line(samples(x=>(x-a)**2*(x*x+b),-4,4))],
          points,
          labels:points.map(point=>({point,text:'m='+roots.get(point[0])})),
          equations:['f(x)=(x-a)^2(x^2+b),\\qquad a='+a+',\\quad b='+b],
          state:b>0 ? ['The displayed root is double. The other two roots are non-real.',
            'காட்டப்பட்ட மூலம் இரட்டை மூலம். மற்ற இரு மூலங்களும் மெய்யற்றவை.']
            : ['Odd multiplicity crosses the axis. Even multiplicity touches it.',
              'ஒற்றை மடங்குடைய மூலம் அச்சைக் கடக்கும். இரட்டைப்படை மடங்குடைய மூலம் அச்சைத் தொடும்.']
        };
      }
    },
    principalIdentity: {
      task:['Predict where arcsin returns the input angle, and where it folds the angle back.',
        'நேர்மாறு சைன் எங்கு அதே கோணத்தைத் தரும், எங்கு முதன்மை வரம்பிற்குள் மாற்றும் என ஊகிக்கவும்.'],
      params:[param(['Input angle in degrees','பாகைகளில் உள்ளீட்டுக் கோணம்'],-180,180,15,120)],
      model([degrees]) {
        const fold = angle => angle<-90 ? -180-angle : angle>90 ? 180-angle : angle;
        const answer = fold(degrees);
        const graph = samples(fold,-180,180,48);
        return {
          bounds:[-200,200,-200,200], horizontalLabel:'θ°',verticalLabel:'α°',
          secondGraph:{
            bounds:[-1.4,1.4,-1.4,1.4],
            lines:[line(Array.from({length:65},(_,i)=>[Math.cos(i*pi/32),Math.sin(i*pi/32)]),'guide'),
              line([[0,0],[Math.cos(degrees*pi/180),Math.sin(degrees*pi/180)]],'secondary'),
              line([[0,0],[Math.cos(answer*pi/180),Math.sin(answer*pi/180)]])],
            points:[[Math.cos(degrees*pi/180),Math.sin(degrees*pi/180)],
              [Math.cos(answer*pi/180),Math.sin(answer*pi/180)]]
          },
          xTicks:[-180,-90,0,90,180],yTicks:[-180,-90,0,90,180],
          lines:[line([[-180,-180],[180,180]],'guide'),line(graph)],
          points:[[degrees,answer]],
          equations:['\\theta='+degrees+'^\\circ,\\quad \\arcsin(\\sin\\theta)='+answer+'^\\circ',
            '\\arcsin(x)+\\arccos(x)=90^\\circ,\\quad -1\\le x\\le 1'],
          state:answer===degrees ? ['The input already lies in the principal range.',
            'உள்ளீடு ஏற்கெனவே முதன்மை வீச்சில் உள்ளது.']
            : ['Arcsin returns the angle with the same sine in the interval −90° to 90°.',
              'அதே சைன் மதிப்புடைய −90° முதல் 90° வரையிலான முதன்மைக் கோணத்தை நேர்மாறு சைன் தருகிறது.']
        };
      }
    },
    meanValue: {
      task:['Predict when the chord is horizontal. Find the tangent with the same slope.',
        'வெட்டுக்கோடு எப்போது கிடைமட்டமாகும் என ஊகிக்கவும். அதே சாய்வுள்ள தொடுகோட்டைக் காண்க.'],
      params:[param(['Left endpoint a', 'இடது முனை a'],-3,-1,.5,-2),param(['Right endpoint b', 'வலது முனை b'],0,3,.5,3)],
      model([a,b]) {
        const f = x=>x*x;
        const c = (a+b)/2;
        const slope = a+b;
        return {
          bounds:[-3.5,3.5,-2,13],
          lines:[line(samples(f,-3.5,3.5)),line([[a,f(a)],[b,f(b)]],'secondary'),
            line([[c-1.4,f(c)-1.4*slope],[c+1.4,f(c)+1.4*slope]],'guide')],
          points:[[a,f(a)],[b,f(b)],[c,f(c)]],
          equations:['\\dfrac{f(b)-f(a)}{b-a}='+slope+',\\quad f^\\prime(c)=2c='+slope,
            'c=\\dfrac{a+b}{2}='+c],
          state:slope===0 ? ['The endpoint values agree. Rolle’s theorem gives a horizontal tangent.',
            'முனை மதிப்புகள் சமம். ரோலின் தேற்றம் கிடைமட்டத் தொடுகோட்டைத் தருகிறது.']
            : ['This polynomial is continuous on [a,b] and differentiable on (a,b). The chord and the tangent at c have the same slope.',
              'இப்பல்லுறுப்புக்கோவை [a,b]-இல் தொடர்ச்சியானது, (a,b)-இல் வகையிடத்தக்கது. வெட்டுக்கோடும் c-இல் உள்ள தொடுகோடும் ஒரே சாய்வுடையவை.']
        };
      }
    },
    maclaurin: {
      task:['Compare successive even-degree approximations near zero and further away.',
        'பூச்சியத்திற்கு அருகிலும் தொலைவிலும் அடுத்தடுத்த இரட்டைப்படித் தோராயங்களை ஒப்பிடுக.'],
      params:[param(['Polynomial degree','பல்லுறுப்புக்கோவையின் படி'],0,6,2,2),
        param(['Evaluation point','மதிப்பிடும் புள்ளி'],-3,3,.25,1),
        param(['Expansion centre','விரிவின் மையம்'],-1,1,.5,0)],
      model([degree,x,center=0]) {
        let factorial = 1;
        const coefficients = Array.from({length:degree+1},(_,i)=>{
          factorial *= Math.max(i,1);
          return Math.cos(center+i*pi/2)/factorial;
        });
        const polynomial = t => coefficients.reduce((total,coeff,i)=>total+coeff*(t-center)**i,0);
        const error = Math.cos(x)-polynomial(x);
        const quotient = x ? .5*(Math.sin(x/2)/(x/2))**2 : null;
        return {
          bounds:[-3.25,3.25,-2,2],
          lines:[line(samples(Math.cos,-3.25,3.25)),line(samples(polynomial,-3.25,3.25),'secondary')],
          points:[[x,Math.cos(x)],[x,polynomial(x)]],
          equations:['c='+center+',\\quad \\cos x-P_{'+degree+'}(x)\\approx '+rounded(error),
            quotient===null ? '\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^2}=\\tfrac12'
              : '\\dfrac{1-\\cos x}{x^2}\\approx '+rounded(quotient)],
          state:x===0 ? ['The quotient is undefined at zero. Its limit is one half.',
            'பூச்சியத்தில் ஈவு வரையறுக்கப்படவில்லை. அதன் எல்லை பாதி.']
            : ['The blue curve is cosine and the orange curve is its Taylor polynomial about c. When c is zero, this is the Maclaurin polynomial.',
              'நீல வளைவு கொசைன். ஆரஞ்சு வளைவு c-ஐ மையமாகக் கொண்ட டெய்லர் பல்லுறுப்புக்கோவை. c பூச்சியமெனில் அது மெக்லாரின் பல்லுறுப்புக்கோவை.']
        };
      }
    },
    circleTangent: {
      task: ['Predict the tangent direction when P reaches the rightmost point.',
        'P வலக்கோடிப் புள்ளியை அடையும்போது தொடுகோட்டின் திசையை ஊகிக்கவும்.'],
      params: [param(['Angle in degrees','பாகைகளில் கோணம்'],0,360,15,45),
        param(['Radius','ஆரம்'],2,4,1,3)],
      model([degrees,radius]) {
        const theta = degrees*pi/180;
        const n = [Math.cos(theta),Math.sin(theta)].map(value => Math.abs(value)<1e-12 ? 0 : value);
        const p = n.map(value => radius*value);
        const v = [-n[1],n[0]];
        const pointAt = t => p.map((value,i)=>value+t*v[i]);
        const limit = radius + 1;
        const circle = Array.from({length:97},(_,i) => [
          radius*Math.cos(i*pi/48),radius*Math.sin(i*pi/48)]);
        return {
          bounds:[-limit,limit,-limit,limit],
          lines:[line(circle,'guide'),line([pointAt(-6),pointAt(6)]),
            line([n.map(value=>-limit*value),n.map(value=>limit*value)],'secondary')],
          points:[p], labels:[{point:p,text:'P'}],
          equations:[
            'P=(' + p.map(rounded).join(',') + '),\\quad r=' + radius,
            'x_Px+y_Py=r^2,\\qquad (x_P,y_P)\\cdot(-y_P,x_P)=0'
          ],
          state:['The radius points along the normal. The tangent is perpendicular to that radius, even at an axis.',
            'ஆரம் செங்குத்துக் கோட்டின் திசையில் உள்ளது. அச்சில் இருந்தாலும் தொடுகோடு அந்த ஆரத்திற்குச் செங்குத்தாகும்.']
        };
      }
    },
    improperPower: {
      task: ['Grow the finite cutoff. Compare what happens when the exponent is below, equal to, or above one.',
        'முடிவுறும் மேல் எல்லையை அதிகரிக்கவும். அடுக்கு ஒன்றைவிடக் குறைவு, சமம், அதிகம் ஆகிய நிலைகளை ஒப்பிடுக.'],
      params: [param(['Exponent p', 'அடுக்கு p'],.5,2,.25,1),param(['Cutoff B','மேல் எல்லை B'],2,12,1,5)],
      model([p,b]) {
        const graph = samples(x=>x**(-p),1,12);
        const shaded = samples(x=>x**(-p),1,b);
        const accumulated = p===1 ? Math.log(b) : Math.expm1((1-p)*Math.log(b))/(1-p);
        const limit = p>1 ? rounded(1/(p-1)) : '+\\infty';
        return {
          bounds:[0,12,0,1.25],
          lines:[line(graph),line([[b,0],[b,b**(-p)]],'guide')],
          polygons:[region([[1,0],...shaded,[b,0]])],
          equations:['\\int_1^{'+ b + '}x^{-'+ p + '}\\,dx\\approx '+rounded(accumulated),
            '\\int_1^\\infty x^{-'+p+'}\\,dx='+limit],
          state:p>1 ? ['The bounded area tends to a finite limit.','பரப்பளவு முடிவுறும் எல்லையை அணுகுகிறது.']
            : ['The area has no finite upper limit as B increases.','B அதிகரிக்கும்போது பரப்பளவுக்கு முடிவுறும் மேல் எல்லை இல்லை.']
        };
      }
    },
    determinant: {
      task: ['Change the horizontal factor and predict which way the unit square faces. Watch what happens at zero.',
        'கிடைமட்டக் காரணியை மாற்றி, அலகுச் சதுரத்தின் திசையமைப்பை ஊகிக்கவும். பூச்சியத்தில் என்ன நடக்கிறது எனக் கவனிக்கவும்.'],
      params: [param(['Horizontal factor a', 'கிடைமட்டக் காரணி a'], -2, 2, 0.5, 1)],
      model([a]) {
        const square = [[0, 0], [1, 0], [1, 1], [0, 1]];
        const shape = square.map(([x, y]) => [a*x + y/2, 2*y]);
        return {
          bounds: [-3, 3, -3, 3],
          polygons: [region(shape, a < 0)],
          lines: [line([...square, square[0]], 'secondary guide'), line([...shape, shape[0]])],
          points: [shape[1], shape[3]],
          equations: ['\\det A=' + rounded(2*a), '|\\det A|=' + rounded(Math.abs(2*a))],
          state: a === 0 ? ['The image lies on a line. Its area is zero.', 'உருவம் ஒரு கோட்டில் அமைகிறது. அதன் பரப்பளவு பூச்சியம்.'] :
            a < 0 ? ['Orientation reverses.', 'திசையமைப்பு தலைகீழாகிறது.'] : ['Orientation is preserved.', 'திசையமைப்பு மாறவில்லை.']
        };
      }
    },
    rotation: {
      task: ['Multiply the point 2 + i by successive powers of i. Predict its next quadrant.',
        '2 + i என்ற புள்ளியை i-ன் அடுத்தடுத்த அடுக்குகளால் பெருக்கவும். அது அடுத்து அமையும் காற்பகுதியை ஊகிக்கவும்.'],
      params: [param(['Exponent k of i', 'i-ன் அடுக்கு k'], 0, 4, 1, 0)],
      model([k]) {
        const turns = [[2, 1], [-1, 2], [-2, -1], [1, -2]];
        const target = turns[k % 4];
        const [x, y] = target;
        return {
          bounds: [-3, 3, -3, 3],
          lines: [line([[0, 0], turns[0]], 'secondary guide'), line([[0, 0], target])],
          points: [target],
          equations: ['i^{' + k + '}(2+i)=' + x + (y > 0 ? '+' : '') + (Math.abs(y) === 1 ? (y < 0 ? '-' : '') : y) + 'i',
            '|i^{' + k + '}(2+i)|=\\sqrt{5}']
        };
      }
    },
    roots: {
      task: ['Set a negative, zero and positive k. Count where the graph meets the horizontal axis.',
        'k-க்கு குறை, பூச்சியம், மிகை மதிப்புகளை அமைக்கவும். வரைபடம் கிடை அச்சை எவ்விடங்களில் சந்திக்கிறது என எண்ணவும்.'],
      params: [param(['Constant k in x² − k', 'x² − k இல் மாறிலி k'], -4, 4, 1, 0)],
      model([k]) {
        const points = k > 0 ? [[-Math.sqrt(k), 0], [Math.sqrt(k), 0]] : k === 0 ? [[0, 0]] : [];
        return {
          bounds: [-3, 3, -5, 7],
          lines: [line(samples(x => x*x-k, -3, 3))],
          points,
          state: k < 0 ? ['Zero real roots. The two complex roots are conjugates.', 'மெய் மூலங்கள் இல்லை. இரு கலப்பு மூலங்களும் இணைகள்.'] :
            k === 0 ? ['One distinct real root, of multiplicity two.', 'ஒரு தனித்த மெய் மூலம் உள்ளது. அதன் மடங்கு இரண்டு.'] :
              ['Two distinct real roots.', 'இரு வெவ்வேறு மெய் மூலங்கள் உள்ளன.'],
          equations: ['y=x^2-(' + k + ')']
        };
      }
    },
    inverse: {
      task: ['Move x to either endpoint. Read the point on arcsine and its reflection on the restricted sine curve. Both axes use radians for angles.',
        'x-ஐ இரு முனைகளுக்கும் நகர்த்தவும். நேர்மாறு சைன் வளைவரையிலுள்ள புள்ளியையும் கட்டுப்படுத்திய சைன் வளைவரையில் அதன் எதிரொளிப்பையும் காண்க. கோண அலகு ரேடியன்.'],
      params: [param(['Arcsine input x', 'நேர்மாறு சைன் உள்ளீடு x'], -1, 1, 0.25, 0.5)],
      model([x]) {
        const y = Math.asin(x);
        return {
          bounds: [-2, 2, -2, 2],
          xTicks:[-pi/2,-1,0,1,pi/2],yTicks:[-pi/2,-1,0,1,pi/2],
          xTickLabels:['−π/2','−1','0','1','π/2'],yTickLabels:['−π/2','−1','0','1','π/2'],
          lines: [line([[-2, -2], [2, 2]], 'secondary guide'),
            line(samples(t => Math.sin(t), -pi/2, pi/2), 'secondary'),
            line(samples(t => Math.asin(t), -1, 1))],
          points: [[x, y], [y, x]],
          equations: ['\\sin^{-1}(' + x + ')\\approx ' + rounded(y)]
        };
      }
    },

    prismInverseCosine: {
      task:['Predict the angle when x changes from positive to negative. Compare the inverse curve with the reflected restricted cosine curve.',
        'x மிகையிலிருந்து குறையாக மாறும்போது கோணத்தைக் கணிக்கவும். நேர்மாறு வளைவரையைக் கட்டுப்படுத்தப்பட்ட கொசைன் வளைவரையின் எதிரொளிப்புடன் ஒப்பிடுக.'],
      params:[param(['Cosine value x','கொசைன் மதிப்பு x'],-1,1,.25,-.5)],
      model([x]){
        const y=Math.acos(x);
        return {bounds:[-1.2,3.3,-1.2,3.3],xTicks:[-1,0,1,pi/2,pi],yTicks:[-1,0,1,pi/2,pi],
          xTickLabels:['−1','0','1','π/2','π'],yTickLabels:['−1','0','1','π/2','π'],
          lines:[line([[-1.2,-1.2],[3.3,3.3]],'secondary guide'),line(samples(Math.cos,0,pi),'secondary'),line(samples(Math.acos,-1,1)),line([[x,0],[x,y]],'guide')],
          points:[[x,y],[y,x]],equations:['\\cos^{-1}('+x+')\\approx '+rounded(y)],
          state:x<0?['A negative cosine gives an angle greater than π/2.','குறைக் கொசைன் மதிப்பு π/2-ஐ விடப் பெரிய கோணத்தைத் தரும்.']:['A nonnegative cosine gives an angle from 0 to π/2.','குறையற்ற கொசைன் மதிப்பு 0 முதல் π/2 வரை கோணத்தைத் தரும்.']};
      }
    },
    prismInverseTangent: {
      task:['Move x away from zero in both directions. Observe that the angle approaches but never reaches either horizontal asymptote.',
        'x-ஐ பூச்சியத்திலிருந்து இரு திசைகளிலும் நகர்த்துக. கோணம் இரு கிடைத் தொலைத்தொடுகோடுகளையும் அணுகினாலும் அடைவதில்லை என்பதைக் கவனிக்கவும்.'],
      params:[param(['Tangent value x','டேன்ஜென்ட் மதிப்பு x'],-8,8,.5,1)],
      model([x]){
        const y=Math.atan(x);
        return {bounds:[-8.5,8.5,-2,2],xTicks:[-8,-4,0,4,8],yTicks:[-pi/2,0,pi/2],yTickLabels:['−π/2','0','π/2'],
          lines:[line([[-8.5,-pi/2],[8.5,-pi/2]],'secondary guide'),line([[-8.5,pi/2],[8.5,pi/2]],'secondary guide'),
            line(samples(Math.atan,-8.5,8.5,160)),line([[x,0],[x,y]],'guide')],
          points:[[x,y]],equations:['\\tan^{-1}('+x+')\\approx '+rounded(y),' -\\tfrac{\\pi}{2}<y<\\tfrac{\\pi}{2}'],
          state:['The input can be any real number; the angle remains strictly between the dashed lines.','உள்ளீடு எந்த மெய்யெண்ணாகவும் இருக்கலாம்; கோணம் கோடிட்ட இரு கோடுகளுக்கு இடையிலேயே இருக்கும்.']};
      }
    },
    prismReciprocalInverses: {
      task:['Choose an inverse function, then try −1, 0 and 1. Notice which inputs are forbidden and which output angles are excluded.',
        'நேர்மாறு சார்பைத் தேர்ந்தெடுத்து −1, 0, 1 ஆகியவற்றை முயல்க. விலக்கப்படும் உள்ளீடுகள் மற்றும் வெளியீட்டுக் கோணங்களைக் கவனிக்கவும்.'],
      params:[choice(['Inverse function','நேர்மாறு சார்பு'],[['Cosecant','கொசீகண்ட்'],['Secant','சீகண்ட்'],['Cotangent','கோடேன்ஜென்ட்']],1),
        param(['Input x','உள்ளீடு x'],-4,4,.5,2)],
      model([mode,x]){
        const fn=[v=>Math.asin(1/v),v=>Math.acos(1/v),v=>pi/2-Math.atan(v)][mode];
        const name=['\\csc','\\sec','\\cot'][mode];
        const valid=mode===2||Math.abs(x)>=1;
        const y=valid?fn(x):null;
        const asymptotes=mode===0?[0]:mode===1?[pi/2]:[0,pi];
        const curves=mode===2?[line(samples(fn,-4.2,4.2,120))]:[line(samples(fn,-4.2,-1)),line(samples(fn,1,4.2))];
        return {bounds:[-4.2,4.2,-1.8,3.4],xTicks:[-4,-2,-1,0,1,2,4],
          yTicks:[-pi/2,0,pi/2,pi],yTickLabels:['−π/2','0','π/2','π'],
          lines:[...asymptotes.map(a=>line([[-4.2,a],[4.2,a]],'secondary guide')),...curves,...(valid?[line([[x,0],[x,y]],'guide')]:[])],
          points:[...(mode===2?[]:[[-1,fn(-1)],[1,fn(1)]]),...(valid?[[x,y]]:[])],
          equations:valid?[name+'^{-1}('+x+')\\approx '+rounded(y)]:['|x|<1\\implies\\text{undefined}'],
          state:valid?['Read the principal angle on the graph. A dashed horizontal line is never reached by the selected inverse.','வரைபடத்தில் முதன்மைக் கோணத்தைப் படிக்கவும். தேர்ந்தெடுத்த நேர்மாறு கிடைக் கோடிட்ட கோட்டை அடைவதில்லை.']:
            ['This input is forbidden: secant and cosecant have magnitude at least 1.','இவ்வுள்ளீடு விலக்கப்பட்டுள்ளது: சீகண்ட் மற்றும் கொசீகண்டின் தனிமதிப்பு குறைந்தது 1.']};
      }
    },
    prismInverseComplement: {
      task:['Change x. The two coloured segments change length and direction, but the sum of their signed angles remains π/2.',
        'x-ஐ மாற்றவும். இரு கோட்டுத்துண்டுகளின் நீளமும் திசையும் மாறினாலும் குறியுடனான கோணங்களின் கூடுதல் π/2 ஆகவே இருக்கும்.'],
      params:[param(['Common input x','பொது உள்ளீடு x'],-1,1,.25,.5)],
      model([x]){
        const a=Math.asin(x),b=Math.acos(x);
        return {bounds:[-1.1,1.1,-1.8,3.4],xTicks:[-1,0,1],yTicks:[-pi/2,0,pi/2,pi],yTickLabels:['−π/2','0','π/2','π'],
          lines:[line(samples(Math.asin,-1,1)),line(samples(Math.acos,-1,1),'secondary'),
            line([[x,0],[x,a]],'primary'),line([[x,a],[x,a+b]],'secondary guide')],
          points:[[x,a],[x,b],[x,a+b]],
          equations:['\\sin^{-1}('+x+')\\approx '+rounded(a),'\\cos^{-1}('+x+')\\approx '+rounded(b),
            '\\sin^{-1}x+\\cos^{-1}x=\\tfrac{\\pi}{2}'],
          state:['The inverse angles are complementary, including x = −1 and x = 1.','x = −1, x = 1 ஆகிய முனைகளிலும் நேர்மாறுக் கோணங்களின் கூடுதல் π/2.']};
      }
    },
    reciprocalTrig: {
      task: ['Move x across both valid branches of inverse secant (|x| ≥ 1). Watch the horizontal asymptote at π/2 and the forbidden gap (−1, 1).',
        'நேர்மாறு சீகண்டின் இரு செல்லுபடியாகும் கிளைகளிலும் (|x| ≥ 1) x-ஐ நகர்த்துக. π/2 கிடைத் தொலைத்தொடுகோட்டையும் விலக்கப்பட்ட இடைவெளி (−1, 1)-ஐயும் கவனிக்கவும்.'],
      params: [param(['Inverse secant input x', 'நேர்மாறு சீகண்ட் உள்ளீடு x'], -4, 4, 0.5, 2)],
      model([x]) {
        const valid = Math.abs(x) >= 1;
        const y = valid ? Math.acos(1 / x) : null;
        return {
          bounds: [-4, 4, -0.5, 3.5],
          lines: [
            line([[-4, pi / 2], [4, pi / 2]], 'secondary guide'),
            line([[-1, -0.5], [-1, 3.5]], 'secondary guide'),
            line([[1, -0.5], [1, 3.5]], 'secondary guide'),
            line(samples(t => Math.acos(1 / t), -4, -1, 48)),
            line(samples(t => Math.acos(1 / t), 1, 4, 48))
          ],
          points: valid ? [[x, y], [-1, pi], [1, 0]] : [[-1, pi], [1, 0]],
          equations: valid
            ? ['\\sec^{-1}(' + x + ')=\\cos^{-1}\\!\\left(\\dfrac{1}{' + x + '}\\right)\\approx ' + rounded(y)]
            : ['|x|<1\\implies\\sec^{-1}(' + x + ')\\ \\nexists'],
          state: valid
            ? (x === -1 ? ['Left endpoint: sec⁻¹(−1) = π.', 'இடது முனை: sec⁻¹(−1) = π.']
              : x === 1 ? ['Right endpoint: sec⁻¹(1) = 0.', 'வலது முனை: sec⁻¹(1) = 0.']
                : ['Output stays in [0, π] and never equals π/2.', 'வெளியீடு [0, π]-இல் அமையும்; π/2 ஆகாது.'])
            : ['Undefined inside (−1, 1) because |sec θ| ≥ 1.', '|sec θ| ≥ 1 என்பதால் (−1, 1)-இல் வரையறுக்கப்படவில்லை.']
        };
      }
    },
    // PRISM Chapter 5: equal-axis bounds are intentional (no stretched circles/conics).
    prismCircleStandard: {
      task: ['Change the centre, radius and angle. Watch P stay exactly r units from C.',
        'மையம், ஆரம், கோணத்தை மாற்றுக. P எப்போதும் C-இலிருந்து r அலகுகளில் இருப்பதைக் காண்க.'],
      params: [param(['Centre h','மையம் h'],-3,3,1,2),param(['Centre k','மையம் k'],-3,3,1,-1),
        param(['Radius r','ஆரம் r'],1,5,1,3),param(['Angle (degrees)','கோணம் (பாகை)'],0,360,15,45)],
      model([h,k,r,degrees]) {
        const theta=degrees*pi/180;
        const p=[h+r*Math.cos(theta),k+r*Math.sin(theta)], c=[h,k], q=[p[0],k];
        const bracket=(symbol,value)=>'('+symbol+(value<0?'+'+Math.abs(value):value>0?'-'+value:'')+')^2';
        const circle=Array.from({length:121},(_,i)=>[h+r*Math.cos(i*pi/60),k+r*Math.sin(i*pi/60)]);
        return {bounds:[-9,9,-9,9],
          lines:[line(circle),line([c,p],'secondary'),line([c,q,p],'secondary guide')],
          points:[c,p],labels:[{point:c,text:'C'},{point:p,text:'P'}],
          equations:[bracket('x',h)+'+'+bracket('y',k)+'='+r*r,
            'C=('+h+','+k+'),\\quad CP=r='+r,
            '(x_P-h)^2+(y_P-k)^2='+r*r],
          state:['The triangle and the radius obey Pythagoras at every position.','ஒவ்வொரு நிலையிலும் முக்கோணமும் ஆரமும் பிதாகரஸ் தேற்றத்தை நிறைவு செய்கின்றன.']};
      }
    },
    prismCircleGeneral: {
      task: ['Change g, f and c. Make the squared radius positive, zero and negative.',
        'g, f, c-ஐ மாற்றுக. ஆரத்தின் வர்க்கம் மிகை, பூச்சியம், குறை ஆகிய நிலைகளை உருவாக்குக.'],
      params:[param(['g','g'],-3,3,1,-3),param(['f','f'],-3,3,1,2),param(['Constant c','மாறிலி c'],-12,18,1,-12)],
      model([g,f,c]) {
        const h=-g,k=-f,s=g*g+f*f-c;
        const bracket=(symbol,value)=>'('+symbol+(value<0?'+'+Math.abs(value):value>0?'-'+value:'')+')^2';
        const term=(coef,symbol)=>coef===0?'':(coef>0?'+':'-')+Math.abs(coef)+symbol;
        const r=s>0?Math.sqrt(s):0;
        const center=[h,k], p=[h+r,k];
        return {bounds:[-10,10,-10,10],
          lines:s>0?[line(Array.from({length:121},(_,i)=>[h+r*Math.cos(i*pi/60),k+r*Math.sin(i*pi/60)])),line([center,p],'secondary')]:[],
          points:s>0?[center,p]:s===0?[center]:[],
          labels:s>0?[{point:center,text:'C'},{point:p,text:'P'}]:s===0?[{point:center,text:'C'}]:[],
          equations:['x^2+y^2'+term(2*g,'x')+term(2*f,'y')+term(c,'')+'=0',
            bracket('x',h)+'+'+bracket('y',k)+'='+s,
            'g^2+f^2-c='+s,
            s>0?'C=('+h+','+k+'),\\quad r=\\sqrt{'+s+'}':s===0?'C=('+h+','+k+')':'\\text{No real point}'],
          state:s>0?['Positive squared radius: real circle.','ஆரத்தின் வர்க்கம் மிகை: மெய் வட்டம்.']:
            s===0?['Zero squared radius: a single point.','ஆரத்தின் வர்க்கம் பூச்சியம்: ஒரே புள்ளி.']:
            ['Negative squared radius: no real points.','ஆரத்தின் வர்க்கம் குறை: மெய்ப் புள்ளிகள் இல்லை.']};
      }
    },
    prismParabola: {
      task: ['Change a, then move P along the curve. Compare PF and PQ and see the latus rectum change.',
        'a-ஐ மாற்றி, P-ஐ வளைவரையில் நகர்த்துக. PF, PQ-ஐ ஒப்பிட்டு குவியநாணின் மாற்றத்தைக் காண்க.'],
      params:[param(['Focal distance a','குவியத் தொலைவு a'],1,5,1,3),
        param(['Vertical coordinate y','செங்குத்து ஆயத்தொலை y'],-6,6,.5,4)],
      model([a,y]) {
        const x=y*y/(4*a), p=[x,y], focus=[a,0], foot=[-a,y], vertex=[0,0];
        const lr1=[a,2*a],lr2=[a,-2*a],limit=12;
        const curveEnd=Math.min(limit,Math.sqrt(4*a*limit));
        const curve=samples(t=>t*t/(4*a),-curveEnd,curveEnd).map(([t,x])=>[x,t]);
        const labels=[{point:focus,text:'F'},{point:vertex,text:'V'}];
        if(y!==0)labels.push({point:p,text:'P'});
        labels.push({point:foot,text:'Q'});
        return {bounds:[-limit,limit,-limit,limit],lines:[line([[-a,-limit],[-a,limit]],'secondary guide'),
          line(curve),line([focus,p],'secondary'),line([foot,p],'secondary guide'),line([lr1,lr2],'guide')],
          points:[focus,vertex,p,foot,lr1,lr2],labels,
          equations:['y^2='+4*a+'x,\\quad x_{\\text{directrix}}=-'+a,
            'PF=PQ='+rounded(x+a),'F=('+a+',0),\\quad L_1L_2='+4*a],
          state:['Both measured distances agree. The latus rectum crosses the focus at right angles to the x-axis.',
            'இரு தொலைவுகளும் சமம். குவியநாண் x-அச்சுக்குச் செங்குத்தாகக் குவியம் வழியே செல்கிறது.']};
      }
    },
    parabola: {
      task: ['Move the chosen point up and down. Compare its distances to the focus and the directrix.',
        'தேர்ந்தெடுத்த புள்ளியை மேலும் கீழும் நகர்த்தவும். குவியத்திற்கும் இயக்குவரைக்கும் உள்ள தொலைவுகளை ஒப்பிடுக.'],
      params: [param(['Vertical coordinate y', 'செங்குத்து ஆயத்தொலை y'], -3, 3, 0.5, 2)],
      model([y]) {
        const x = y*y/4;
        const point = [x, y];
        const focus = [1, 0];
        const foot = [-1, y];
        return {
          bounds: [-4, 4, -4, 4],
          lines: [line([[-1,-4],[-1,4]], 'secondary guide'),
            line(samples(t => t*t/4, -4, 4).map(([t, value]) => [value,t])),
            line(between(focus, point), 'secondary'), line(between(foot, point), 'secondary guide')],
          points: [point, focus, foot],
          labels: [{point: focus, text: 'F'}, {point, text: 'P'}],
          equations: ['PF=\\operatorname{dist}(P,\\,x=-1)=' + rounded(x+1)]
        };
      }
    },
    conicEccentricity: {
      task: ['Change eccentricity e across 1 with focus at the origin and directrix x = −2. Watch the curve switch from ellipse to parabola to hyperbola.',
        'குவியம் ஆதியிலும் இயக்குவரை x = −2-லும் இருக்க மையத்தொலைத் தகவு e-ஐ 1-ஐக் கடந்து மாற்றுக. வளைவரை நீள்வட்டம் → பரவளையம் → அதிபரவளையம் என மாறுவதைக் காண்க.'],
      params: [param(['Eccentricity e', 'மையத்தொலைத் தகவு e'], 0.5, 1.5, 0.25, 0.75)],
      model([e]) {
        // Focus at (0,0), directrix x = -2: sqrt(x^2+y^2) = e|x+2|, polar r = 2e / (1 - e cos θ)
        const lines = [line([[-2, -4], [-2, 4]], 'secondary guide')];
        if (e < 1) {
          const pts = [];
          for (let i = 0; i <= 120; i++) {
            const th = (2 * pi * i) / 120;
            const r = (2 * e) / (1 - e * Math.cos(th));
            pts.push([r * Math.cos(th), r * Math.sin(th)]);
          }
          lines.push(line(pts));
        } else if (e === 1) {
          lines.push(line(samples(y => (y * y - 4) / 4, -4, 4).map(([y, x]) => [x, y])));
        } else {
          // Right branch: cos θ < 1/e, i.e., θ in (acos(1/e)+eps, 2π - acos(1/e)-eps)
          const cut = Math.acos(1 / e) + 0.18;
          const rightBranch = [];
          for (let i = 0; i <= 60; i++) {
            const th = cut + ((2 * pi - 2 * cut) * i) / 60;
            const r = (2 * e) / (1 - e * Math.cos(th));
            rightBranch.push([r * Math.cos(th), r * Math.sin(th)]);
          }
          const leftBranch = [];
          const cutL = Math.acos(1 / e) - 0.18;
          for (let i = 0; i <= 40; i++) {
            const th = -cutL + (2 * cutL * i) / 40;
            const r = (2 * e) / (1 - e * Math.cos(th));
            leftBranch.push([r * Math.cos(th), r * Math.sin(th)]);
          }
          lines.push(line(rightBranch), line(leftBranch, 'secondary'));
        }
        const vertexX = -2 * e / (1 + e);
        return {
          bounds: [-5, 5, -5, 5],
          lines,
          points: [[0, 0], [vertexX, 0]],
          labels: [{point: [0, 0], text: 'F'}],
          equations: ['e=' + rounded(e), 'r=\\dfrac{' + rounded(2 * e) + '}{1-' + rounded(e) + '\\cos\\theta}'],
          state: e < 1
            ? ['0 < e < 1: closed ellipse.', '0 < e < 1: மூடிய நீள்வட்டம்.']
            : e === 1
              ? ['e = 1: parabola.', 'e = 1: பரவளையம்.']
              : ['e > 1: two-branch hyperbola.', 'e > 1: இரு கிளை அதிபரவளையம்.']
        };
      }
    },
    projection: {
      task: ['Slide the vector tip through the vertical axis. Predict when its projection onto the horizontal axis reverses direction.',
        'வெக்டரின் முனையை செங்குத்து அச்சைக் கடக்குமாறு நகர்த்துக. கிடை அச்சின் மீதான வீழல் எப்போது திசை மாறுகிறது என ஊகிக்கவும்.'],
      params: [param(['Vector tip coordinate x', 'வெக்டர் முனையின் x ஆயத்தொலை'], -3, 3, 1, 2)],
      model([x]) {
        return {
          bounds: [-4, 4, -4, 4],
          lines: [line([[0,0],[x,2]]), line([[x,2],[x,0]], 'secondary guide'), line([[0,0],[x,0]], 'secondary')],
          points: [[x,2], [x,0]],
          equations: ['\\operatorname{proj}_{\\mathbf i}\\mathbf u=' + x + '\\,\\mathbf i']
        };
      }
    },
    secant: {
      task: ['Move h toward zero from both sides. Compare the secant slope with the tangent slope at x = 1.',
        'h-ஐ இருபுறமிருந்தும் பூச்சியத்தை நோக்கி நகர்த்துக. வெட்டுக்கோட்டின் சாய்வை x = 1-இல் தொடுகோட்டின் சாய்வுடன் ஒப்பிடுக.'],
      params: [param(['Secant step h', 'வெட்டுக்கோட்டின் இடைவெளி h'], -1, 1, .25, 1)],
      model([h]) {
        const slope = 2+h;
        return {
          bounds: [-.5,2.5,-.5,5],
          lines: [line(samples(x => 1+slope*(x-1), -.5, 2.5), h === 0 ? 'secondary' : 'secondary guide'),
            line(samples(x => x*x,-.5,2.5))],
          points: [[1,1], ...h === 0 ? [] : [[1+h, (1+h)**2]]],
          equations: [h === 0 ? 'f\'(1)=2' : '\\dfrac{f(1+h)-f(1)}{h}=' + rounded(slope)],
          state: h === 0 ? ['The tangent uses the limit. The secant quotient is undefined at zero.',
            'தொடுகோட்டுக்கு எல்லை மதிப்பு பயன்படுகிறது. பூச்சியத்தில் வெட்டுக்கோட்டின் வகுத்தல் வரையறுக்கப்படவில்லை.'] : null
        };
      }
    },
    asymptote: {
      task: ['Move x away from 1 and watch f(x) = x + 1/(x − 1) hug its oblique asymptote y = x while blowing up near the vertical asymptote x = 1.',
        'x-ஐ 1-இலிருந்து நகர்த்தி f(x) = x + 1/(x − 1) ஆனது சாய்வுத் தொலைத்தொடுகோடு y = x-ஐ நெருங்குவதையும் செங்குத்துத் தொலைத்தொடுகோடு x = 1-க்கு அருகில் முடிவிலியை நோக்கிச் செல்வதையும் காண்க.'],
      params: [param(['Horizontal position x', 'கிடை நிலை x'], -3, 5, 0.5, 2)],
      model([x]) {
        const defined = x !== 1;
        const y = defined ? x + 1 / (x - 1) : null;
        return {
          bounds: [-4, 6, -5, 7],
          lines: [
            line([[1, -5], [1, 7]], 'secondary guide'),
            line([[-4, -4], [6, 6]], 'secondary guide'),
            line(samples(t => t + 1 / (t - 1), -4, 0.82, 48)),
            line(samples(t => t + 1 / (t - 1), 1.18, 6, 48))
          ],
          points: defined ? [[x, y], [x, x]] : [[0, -1], [2, 3]],
          equations: defined
            ? ['f(' + x + ')=' + rounded(y), '|f(' + x + ')-(' + x + ')|=\\dfrac{1}{|' + rounded(x - 1) + '|}=' + rounded(Math.abs(1 / (x - 1)))]
            : ['x=1\\implies f(x)\\ \\nexists'],
          state: defined
            ? (x === 0 ? ['Local maximum at (0, −1).', '(0, −1)-இல் உள்ளூர்ப் பெருமம்.']
              : x === 2 ? ['Local minimum at (2, 3).', '(2, 3)-இல் உள்ளூர்ச் சிறுமம்.']
                : ['Vertical gap to y = x shrinks as |x − 1| grows.', '|x − 1| பெருகும்போது y = x உடனான இடைவெளி சுருங்குகிறது.'])
            : ['Vertical asymptote at x = 1 (denominator is zero).', 'x = 1-இல் செங்குத்துத் தொலைத்தொடுகோடு (பகுதி பூச்சியம்).']
        };
      }
    },
    tangentPlane: {
      task: ['Vary the step dx around a = 2 on f(x) = x². Compare the linear tangent prediction dy with the exact change Δy and the curvature error (dx)².',
        'f(x) = x²-க்கு a = 2-இல் dx மாற்றத்தை மாற்றுக. தொடுகோட்டின் நேரியல் கணிப்பு dy-ஐ துல்லிய மாற்றம் Δy மற்றும் வளைவுப் பிழை (dx)² உடன் ஒப்பிடுக.'],
      params: [param(['Change in x (dx)', 'x-இன் மாற்றம் (dx)'], -1, 1, 0.25, 0.5)],
      model([dx]) {
        const x = 2 + dx;
        const exact = x * x;
        const lin = 4 + 4 * dx;
        const dy = 4 * dx;
        const deltaY = exact - 4;
        const err = exact - lin;
        return {
          bounds: [0, 4, 0, 10],
          lines: [
            line(samples(t => t * t, 0, 3.2)),
            line([[0.5, 4 + 4 * (0.5 - 2)], [3.5, 4 + 4 * (3.5 - 2)]], 'secondary'),
            ...(dx !== 0 ? [line([[x, lin], [x, exact]], 'secondary guide')] : [])
          ],
          points: [[2, 4], [x, exact], [x, lin]],
          equations: [
            'dy=' + rounded(dy) + ',\\quad \\Delta y=' + rounded(deltaY),
            '\\Delta y-dy=(dx)^2=' + rounded(err)
          ],
          state: dx === 0
            ? ['At dx = 0, tangent and curve coincide with zero error.', 'dx = 0-இல் தொடுகோடும் வளைவரையும் பிழையின்றி ஒன்றிணைகின்றன.']
            : ['Halving dx shrinks the quadratic error to one quarter.', 'dx-ஐப் பாதியாக்கினால் இருபடிப் பிழை கால் பங்காகச் சுருங்கும்.']
        };
      }
    },
    slice: {
      task: ['Hold y fixed and move between x-slices of z = xy. Compare the sign of each slice’s slope.',
        'y-ஐ மாறிலியாக வைத்து z = xy-ன் வெட்டுத் தளங்களைப் பார்க்கவும். ஒவ்வொரு வெட்டின் சாய்வுக் குறியையும் ஒப்பிடுக.'],
      params: [param(['Fixed slice coordinate y', 'வெட்டுத் தளத்தின் மாறிலி y'], -2, 2, 1, 1)],
      model([y]) {
        return {
          bounds: [-2, 2, -4, 4],
          verticalLabel: 'z',
          lines: [line([[-2,-2*y],[2,2*y]])],
          points: [[1,y]],
          equations: ['z=(' + y + ')x', '\\dfrac{\\partial z}{\\partial x}=' + y]
        };
      }
    },
    signedArea: {
      task: ['Move the right endpoint past zero. Count the negative and positive pieces separately.',
        'வலது முனையைப் பூச்சியத்தைக் கடக்குமாறு நகர்த்துக. கீழ்ப்புற, மேற்புறப் பகுதிகளைத் தனித்தனியே கணக்கிடுக.'],
      params: [param(['Right endpoint b', 'வலது முனை b'], -1, 2, .25, 1)],
      model([b]) {
        const polygons = [];
        const below = Math.min(b,0);
        polygons.push(region([[-1,0],[-1,-1],[below,below],[below,0]],true));
        if (b > 0) polygons.push(region([[0,0],[b,b],[b,0]]));
        const signed = (b*b-1)/2;
        return {
          bounds: [-2, 2, -2, 2],
          lines: [line([[-2,-2],[2,2]]), line([[b,b],[b,0]],'secondary guide')],
          polygons,
          points: [[b,b]],
          equations: ['\\int_{-1}^{' + b + '}x\\,dx=' + rounded(signed),
            '\\int_{-1}^{' + b + '}|x|\\,dx=' + rounded(b <= 0 ? -signed : (1+b*b)/2)]
        };
      }
    },
    riemann: {
      task: ['Increase the number of equal strips. Watch where the left-endpoint rectangles leave gaps beneath the curve.',
        'சம அகலத் துண்டுகளின் எண்ணிக்கையை அதிகரிக்கவும். இடது முனைச் செவ்வகங்கள் வளைவரைக்குக் கீழே விட்டுச் செல்லும் இடைவெளிகளைக் கவனிக்கவும்.'],
      params: [param(['Number of strips n', 'துண்டுகளின் எண்ணிக்கை n'], 1, 12, 1, 4)],
      model([n]) {
        const polygons = Array.from({length:n}, (_, i) => {
          const left = i/n, right = (i+1)/n, height = left*left;
          return region([[left,0],[right,0],[right,height],[left,height]]);
        });
        const estimate = polygons.reduce((sum, {points}) => sum + points[2][1]/n, 0);
        return {
          bounds: [-.125,1.125,-.125,1.125],
          polygons,
          lines: [line(samples(x => x*x,0,1))],
          equations: ['L_{' + n + '}\\approx ' + rounded(estimate),
            '\\displaystyle\\int_0^1 x^2\\,dx=\\dfrac{1}{3}',
            '\\dfrac{1}{3}-L_{' + n + '}\\approx ' + rounded(1/3-estimate)]
        };
      }
    },
    ode: {
      task: ['Change the initial value. All curves have the same slope at each fixed x. Which one passes through x = 0 at height C?',
        'தொடக்க மதிப்பை மாற்றுக. ஒவ்வொரு x மதிப்பிலும் வளைவரைகளின் சாய்வு ஒன்றே. x = 0-இல் C உயரத்தைக் கடப்பது எது?'],
      params: [param(['Initial value C', 'தொடக்க மதிப்பு C'], -2, 2, 1, 1)],
      model([c]) {
        return {
          bounds: [-2,2,-3,6],
          lines: [...[-2, 0, 2].filter(k => k !== c).map(k => line(samples(x => x*x+k,-2,2),'secondary guide')),
            line(samples(x => x*x+c,-2,2))],
          points: [[0,c]],
          equations: ['y=x^2+(' + c + ')', "y'=2x", 'y(0)=' + c]
        };
      }
    },
    cooling: {
      task: ['Compare initial temperatures above, at and below ambient. Advance t in minutes to watch the change.',
        'சுற்றுப்புற வெப்பநிலையைவிட அதிகம், சமம், குறைவான தொடக்க வெப்பநிலைகளை ஒப்பிடுக. நிமிடங்களில் t-ஐ முன்னேற்றி மாற்றத்தைக் காண்க.'],
      params: [param(['Time t (min)', 'நேரம் t (நிமி)'],0,4,.5,1),
        param(['Initial temperature T₀ (°C)','தொடக்க வெப்பநிலை T₀ (°C)'],0,80,20,80)],
      presets: [
        ['Cooling', 'குளிர்தல்', 80],
        ['Equilibrium', 'சமநிலை', 20],
        ['Warming', 'வெப்பமடைதல்', 0]
      ],
      model([t,initial=80]) {
        const temp = 20 + (initial-20) * Math.exp(-0.5 * t);
        const rate = -0.5 * (temp - 20);
        return {
          bounds: [0, 4, 0, 90],
          verticalLabel: 'T (°C)',
          horizontalLabel: 't (min)',
          reference: {value: 20, label: 'Tₘ = 20°C'},
          metrics: [
            ['Current temperature', 'தற்போதைய வெப்பநிலை', temp, '°C'],
            ['Rate of change', 'மாற்ற வீதம்', rate || 0, '°C/min', '°C/நிமி']
          ],
          observation: initial === 20 ?
            ['The temperature stays at 20°C.', 'வெப்பநிலை 20°C ஆகவே உள்ளது.'] : initial > 20 ?
            ['The temperature decreases towards 20°C.', 'வெப்பநிலை 20°C-ஐ நோக்கிக் குறைகிறது.'] :
            ['The temperature increases towards 20°C.', 'வெப்பநிலை 20°C-ஐ நோக்கி அதிகரிக்கிறது.'],
          lines: [
            line([[0, 20], [4, 20]], 'secondary guide'),
            line(samples(s => 20 + (initial-20) * Math.exp(-0.5 * s), 0, 4))
          ],
          points: [[t, temp], [0, initial]],
          equations: [
            'T(' + t + ')\\approx ' + rounded(temp),
            "T'(" + t + ')=-0.5(T-20)\\approx ' + rounded(rate)
          ],
          state: ['The equilibrium solution T ≡ 20 has T′ = 0 and acts as the horizontal asymptote.',
            'T ≡ 20 என்ற சமநிலைத் தீர்வுக்கு T′ = 0; அதுவே கிடைத் தொலைத்தொடுகோடு.']
        };
      }
    },
    binomial: {
      task: ['Change the success probability p. Compare exact theoretical probabilities P(X = k) with seeded observed relative frequencies from 100 simulated experiments.',
        'வெற்றிக்கான நிகழ்தகவு p-ஐ மாற்றுக. துல்லிய கோட்பாட்டு நிகழ்தகவு P(X = k)-ஐ 100 உருவகப்படுத்திய சோதனைகளின் உற்றுநோக்கிய ஒப்பு நிகழ்வெண்ணுடன் ஒப்பிடுக.'],
      params: [param(['Success probability p', 'வெற்றி நிகழ்தகவு p'], 0, 1, .25, .5)],
      model([p]) {
        const probabilities = [1,3,3,1].map((choose,k) => choose * p**k * (1-p)**(3-k));
        const obsCounts = seededBinomialCounts(p, 100);
        const obsFreq = obsCounts.map(c => c / 100);
        return {
          bounds: [-.5,3.5,0,1.1],
          verticalLabel: 'P',
          polygons: probabilities.map((value,k) => region([[k-.23,0],[k+.23,0],[k+.23,value],[k-.23,value]])),
          points: probabilities.map((value,k) => [k,value]),
          table: [
            ['k', 'P(X = k)', 'Obs / 100'],
            ...probabilities.map((value,k) => [k, rounded(value), rounded(obsFreq[k])])
          ],
          equations: ['E[X]=' + rounded(3*p), '\\operatorname{Var}(X)=' + rounded(3*p*(1-p))]
        };
      }
    },
    logic: {
      task: ['Try all four truth assignments. Find the only assignment making the conditional false.',
        'நான்கு மெய்மை ஒதுக்கீடுகளையும் முயல்க. நிபந்தனைக் கூற்றைப் பொய்யாக்கும் ஒரே ஒதுக்கீட்டைக் கண்டறிக.'],
      params: [choice(['Truth value p', 'p-ன் மெய்மை மதிப்பு'], truthValues, 1),
        choice(['Truth value q', 'q-ன் மெய்மை மதிப்பு'], truthValues, 0)],
      model([p,q]) {
        return {
          table: [['p','q','p → q','¬p ∨ q','p ↔ q'], [p,q,Number(!p || q),Number(!p || q),Number(p === q)]],
          additionalTable:[['p','q','¬(p ∧ q)','¬p ∨ ¬q'],
            ...[0,1].flatMap(a=>[0,1].map(b=>[a,b,Number(!(a && b)),Number(!a || !b)]))],
          equations:['\\neg(p\\lor q)\\equiv\\neg p\\land\\neg q'],
          state: ['1 means true and 0 means false.', '1 என்பது மெய். 0 என்பது பொய்.']
        };
      }
    }
  };

  function graph(model) {
    const svg = (tag, attrs) => {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
      return node;
    };
    const height = model.reference ? 178 : 292;
    const width = 292;
    // Give exact radian tick labels room without changing the plot's aspect ratio.
    const extra = model.yTickLabels ? 18 : 0;
    const leftMargin = 26 + extra;
    const canvas = svg('svg', {class:'infinity-graph',viewBox:'0 0 ' + (340 + extra) + ' ' + (height + 52),'aria-hidden':'true',focusable:'false'});
    const inner = svg('svg', {x:leftMargin,y:22,width,height,viewBox:'0 0 ' + width + ' ' + height,overflow:'hidden'});
    const [x0,x1,y0,y1] = model.bounds;
    const xy = ([x,y]) => [(x-x0)/(x1-x0)*width,(y1-y)/(y1-y0)*height];
    const path = (points, kind, polygon = false) => svg(polygon ? 'polygon' : 'polyline', {
      class:kind, points:points.map(point => xy(point).join(',')).join(' '),
      ...(polygon ? {} : {fill:'none','stroke-width':2.3,'stroke-linejoin':'round'})
    });
    const dx = x1 - x0 > 8 ? 2 : 1;
    const ticks = (first,last,step) => Array.from({length:Math.floor((last-first)/step)+1}, (_,i) => first+i*step);
    for (const [index,x] of (model.xTicks ?? ticks(Math.ceil(x0/dx)*dx,x1,dx)).entries()) {
      inner.append(path([[x,y0],[x,y1]],x === 0 ? 'axis' : 'grid-line'));
      const label = svg('text',{x:xy([x,0])[0]+leftMargin,y:height+39,'text-anchor':'middle'});
      label.textContent=model.xTickLabels?.[index] ?? String(x).replace(/-/g, '−');
      canvas.append(label);
    }
    const spanY = y1 - y0;
    const dy = spanY <= 2 ? .25 : (spanY > 40 ? 20 : (spanY > 8 ? 2 : 1));
    for (const [index,y] of (model.yTicks ?? ticks(Math.ceil(y0/dy)*dy,y1,dy)).entries()) {
      inner.append(path([[x0,y],[x1,y]],y === 0 ? 'axis' : 'grid-line'));
      const label = svg('text',{x:leftMargin-4,y:xy([0,y])[1]+26,'text-anchor':'end'});
      label.textContent=model.yTickLabels?.[index] ?? String(y).replace(/-/g, '−');
      canvas.append(label);
    }
    for (const polygon of model.polygons ?? []) inner.append(path(polygon.points,polygon.kind,true));
    for (const line of model.lines ?? []) inner.append(path(line.points,line.kind));
    for (const point of model.points ?? []) {
      const [cx,cy] = xy(point);
      inner.append(svg('circle',{cx,cy,r:4.6,class:'spot'}));
    }
    for (const {point,text} of model.labels ?? []) {
      const [x,y] = xy(point);
      // Keep point annotations within the clipped plot, including points on its edge.
      const value = String(text).replace(/-/g, '−').replace(/=/g, ' = ');
      const labelWidth = Math.min(width - 8, value.length * 8 + 4);
      const label = svg('text', {
        x:Math.max(4, Math.min(width - labelWidth - 4, x + 7)),
        y:Math.max(14, Math.min(height - 5, y - 7)),
        'font-family':'KaTeX_Main, Georgia, serif'
      });
      label.textContent=value;
      inner.append(label);
    }
    canvas.prepend(inner);
    if (model.reference) {
      const reference = svg('text', {x:310, y:xy([0,model.reference.value])[1]+17, 'text-anchor':'end'});
      reference.textContent = model.reference.label;
      canvas.append(reference);
    }
    const vertical = svg('text',{x:leftMargin,y:14});
    vertical.textContent=model.verticalLabel ?? 'y';
    const horizontal = model.reference
      ? svg('text',{x:318,y:height+51,'text-anchor':'end'})
      : svg('text',{x:326+extra,y:height+39});
    horizontal.textContent=model.horizontalLabel ?? (model.table ? 'k' : 'x');
    canvas.append(vertical,horizontal);
    return canvas;
  }

  function table(rows, el, rowHeaders = false) {
    const result = el('table','','infinity-table');
    const head = el('thead'), body = el('tbody');
    const heading = el('tr');
    for (const cell of rows[0]) {
      const col = el('th',String(cell));
      col.scope = 'col';
      heading.append(col);
    }
    head.append(heading);
    for (const row of rows.slice(1)) {
      const tr = el('tr');
      tr.append(...row.map((cell,i) => {
        const isHeader = rowHeaders && i===0;
        const entry = el(isHeader ? 'th' : 'td',String(cell));
        if (isHeader) entry.scope = 'row';
        return entry;
      }));
      body.append(tr);
    }
    result.append(head,body);
    return result;
  }

  function mount(container, id, {el,math,T,lang}) {
    const scene = scenes[id];
    const instance = ++sceneInstance;
    const workspace = el('div', '', 'study-workspace study-laboratory');
    const bar = el('div', '', 'study-workspace-actions');
    const actions = el('div','','infinity-scene-controls');
    const visual = el('div', '', 'study-scene-visual');
    const readings = el('dl', '', 'study-scene-metrics');
    const reading = el('div', '', 'study-scene-reading');
    const shortcuts = el('div', '', 'study-scene-presets');
    const presetButtons = [];
    const observation = el('p', '', 'study-scene-observation');
    const inputs = scene.params.map(({label,min,max,step,initial,choices}, i) => {
      const current = valuesByScene.get(id)?.[i] ?? initial;
      if (choices) {
        const group = el('fieldset', '', 'infinity-options');
        const segments = el('div', '', 'infinity-segments');
        const radios = choices.map(([en, ta = en], value) => {
          const segment = el('label');
          const radio = el('input');
          Object.assign(radio, {type:'radio', name:`infinity-${instance}-${i}`, value, checked:value === current});
          radio.onchange = draw;
          segment.append(radio, el('span', T(en, ta)));
          segments.append(segment);
          return radio;
        });
        group.append(el('legend', T(...label)), segments);
        actions.append(group);
        return {
          read: () => radios.findIndex(radio => radio.checked),
          write: value => { radios[value].checked = true; }
        };
      }
      const wrap = el('label','','infinity-parameter');
      const caption = el('span',T(...label));
      const value = el('span','','infinity-value');
      const range = el('input','','infinity-control');
      range.type = 'range';
      Object.assign(range,{min,max,step,value:current});
      range.oninput = draw;
      range.setAttribute('aria-label',T(...label));
      value.setAttribute('aria-hidden','true');
      wrap.append(caption,range,value);
      actions.append(wrap);
      return {
        read: () => {
          value.textContent = range.value;
          return range.valueAsNumber;
        },
        write: next => { range.value = next; }
      };
    });
    const reset = el('button',T('Reset','மீட்டமைக்க'),'link infinity-control');
    reset.type='button';
    reset.onclick=() => {
      inputs.forEach((input,i) => input.write(scene.params[i].initial));
      draw();
    };
    bar.append(reset);
    for (const [en, ta, value] of scene.presets ?? []) {
      const preset = el('button', T(en, ta), 'link');
      preset.type = 'button';
      preset.onclick = () => {
        inputs[1].write(value);
        draw();
      };
      presetButtons.push([preset, value]);
      shortcuts.append(preset);
    }
    function draw() {
      const values = inputs.map(input => input.read());
      valuesByScene.set(id,values);
      const model = scene.model(values);
      visual.replaceChildren(...(model.bounds ? [graph(model)] : []), ...(model.secondGraph ? [graph(model.secondGraph)] : []));
      if (model.metrics) {
        readings.replaceChildren(...model.metrics.map(([en, ta, value, unit, tamilUnit = unit]) => {
          const row = el('div');
          row.append(el('dt', T(en, ta)), el('dd', value.toFixed(3) + ' ' + T(unit, tamilUnit)));
          return row;
        }));
        observation.textContent = T(...model.observation);
        for (const [preset, value] of presetButtons) preset.setAttribute('aria-pressed', String(values[1] === value));
      }
      const blocks = (model.equations ?? []).map(tex => math(tex));
      if (model.state) blocks.unshift(el('p',T(...model.state)));
      if (model.table) blocks.push(table(model.table,el,model.rowHeaders));
      if (model.additionalTable) blocks.push(table(model.additionalTable,el));
      reading.replaceChildren(...blocks);
    }
    const study = el('div', '', 'study-scene-editor');
    if (scene.presets) study.append(readings);
    study.append(actions);
    if (scene.presets) study.append(shortcuts, observation);
    study.append(reading);
    workspace.append(bar, el('p',T(...scene.task), 'study-scene-task'), visual, study);
    container.append(workspace);
    if (scene.presets) window.TriggleOrigami.expandWorkspace(workspace, T('Explore cooling', 'குளிர்தலை ஆராய்க'), lang === 'ta');
    draw();
  }

  return {mount, graph, scenes};
})();
