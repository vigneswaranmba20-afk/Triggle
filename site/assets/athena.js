// Original explorations supplement the existing journeys. All markup comes from local constants or bounded numbers.
(() => {
  'use strict';
  const tex = String.raw;
  const label = (x,y,t) => `<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
  const dot = (x,y) => `<circle cx="${x}" cy="${y}" r="5" fill="#166353"/>`;
  const line = (y) => `<path d="M16 ${y}h248" stroke="currentColor"/>`;

  function lesson(id,t) {
    switch(id) {
      case 'real1': return {
        ask:t('Can you run out of fractions between 1 and 2?','1 க்கும் 2 க்கும் இடையில் உள்ள விகிதமுறு எண்களுக்கு முடிவு உண்டா?'),
        controls:[[t('Halvings','பாதியாகப் பிரித்த முறை'),1,6,1]],
        draw(n) {
          const b=1+2**(1-n), m=(1+b)/2;
          return [line(22)+dot(16,22)+dot(140,22)+dot(264,22)+label(16,48,1)+label(140,48,m)+label(247,48,b),60,
            tex`1<\frac{1+${b}}{2}=${m}<${b}`];
        },
        why:t('Zoom in on the left half each time. For rational a < b, the midpoint is rational because addition and division by 2 keep it rational. Its distance from either end is half the positive gap. Each smaller interval works again, forever.',
          'ஒவ்வொரு முறையும் இடப்பாதியைப் பெரிதாக்கிப் பார். a < b என்ற இரு விகிதமுறு எண்களைக் கூட்டி 2 ஆல் வகுத்தாலும் விகிதமுறு எண்ணே கிடைக்கும். இரு முனைகளிலிருந்தும் இதன் தொலைவு இடைவெளியில் பாதி. அது நேர்மம் என்பதால் மீண்டும் மீண்டும் பிரிக்கலாம்.'),
        rule:tex`a<\dfrac{a+b}{2}<b`,
        test:[t('Midpoint of −2 and 3?','−2 மற்றும் 3 இன் நடுப்புள்ளி எது?'),0.5,1,t('The sum still needs to be halved.','கூட்டுத்தொகையை இன்னும் பாதியாகப் பிரிக்க வேண்டும்.'),t('Keep the negative sign.','எதிர்க்குறியை மறக்காதே.'),t('Add the ends and divide by two.','முனைகளின் மதிப்புகளைக் கூட்டி இரண்டால் வகு.')]
      };
      case 'g9-ch3-algebraic-identities': return {
        ask:t('A square grows on two sides. Which extra pieces appear?','சதுரத்தின் பக்க நீளத்தை அதிகரித்தால் எந்தப் பகுதிகள் கூடுகின்றன?'),
        controls:[['a',2,6,4],['b',2,6,3]],
        draw(a,b) {
          const u=168*a/(a+b), v=168-u;
          return [`<g transform="translate(56 4)"><g stroke="#6e2933"><rect width="168" height="168" fill="#f4e6cf"/><rect width="${u}" height="${u}" fill="#cbe9dc"/><rect x="${u}" y="${u}" width="${v}" height="${v}" fill="#fff"/></g>${label(u/2,u/2+5,'a²')}${label(u+v/2,u/2+5,'ab')}${label(u/2,u+v/2+5,'ab')}${label(u+v/2,u+v/2+5,'b²')}</g>`,178,
            `${(a+b)**2}=${a*a}+${a*b}+${a*b}+${b*b}`];
        },
        why:t('Lengths here are positive. Each strip contributes ab. Distributing both factors gives the same four products for all real a and b, even when a length model cannot apply.',
          'படத்தில் நீளங்கள் நேர்மமானவை. இரு செவ்வகங்களின் பரப்புகளும் தலா ab. பரவல் விதிப்படி இரு காரணிகளையும் விரித்தால் அதே நான்கு பெருக்கற்பலன்கள் கிடைக்கும். எனவே இந்த முற்றொருமை எல்லா மெய்யெண்களுக்கும் பொருந்தும்.'),
        rule:tex`(a+b)^2=a^2+2ab+b^2`,
        test:[t('For a = 7, b = 2, how much area do the two strips add?','a = 7, b = 2 எனில் இரு செவ்வகங்களின் மொத்தப் பரப்பு என்ன?'),28,14,t('That counts only one strip.','அது ஒரு செவ்வகத்தின் பரப்பு மட்டுமே.'),t('Ignore the two squares.','இரு சதுரங்களையும் விலக்கு.'),t('Double the product of the lengths.','நீளங்களின் பெருக்கற்பலனை இரட்டிப்பாக்கு.')]
      };
      case 'g9-ch5-distance-formula': return {
        ask:t('Walk east, then north. How far is the shortcut?','கிழக்கே சென்று பின் வடக்கே செல்கிறாய். நேர்வழியின் நீளம் என்ன?'),
        controls:[[t('East','கிழக்கு'),1,6,4],[t('North','வடக்கு'),1,5,3]],
        draw(x,y) {
          const X=35+26*x,Y=160-26*y;
          return [`<path d="M10 160H260M35 10V180" stroke="#7a7470"/><path d="M35 160H${X}V${Y}" fill="none" stroke="#6e2933" stroke-width="3"/><path d="M35 160L${X} ${Y}" stroke="#166353" stroke-width="3"/>`+label(29,180,'(0,0)')+label(X+24,Y-6,`(${x},${y})`)+label(X+20,179,`(${x},0)`),188,tex`${x}+${y}=${x+y},\quad d=\sqrt{${x*x+y*y}}`];
        },
        why:t('The walk adds two legs. The direct route is the hypotenuse. Subtract coordinates to get horizontal and vertical changes. Squaring removes their signs. By Pythagoras their squares add to the square of the distance. Take the non-negative root.',
          'நடந்த தொலைவு இரு பக்கங்களின் கூடுதல். நேர்வழி கர்ணம். ஆயங்களைக் கழித்துக் கிடைமட்ட, செங்குத்து மாற்றங்களைக் காண். வர்க்கமாக்கினால் குறியின் தாக்கம் நீங்கும். பிதாகரஸ் தேற்றப்படி இரு வர்க்கங்களின் கூடுதல் கர்ணத்தின் வர்க்கம். தொலைவு எதிர்மம் ஆகாது என்பதால் எதிர்மமற்ற வர்க்கமூலத்தை எடு.'),
        rule:tex`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`,
        test:[t('Distance from (−1, 2) to (5, 10)?','(−1, 2) மற்றும் (5, 10) இடையே தொலைவு என்ன?'),10,14,t('That is the walk along the legs. Find the diagonal.','அது இரு பக்கங்கள் வழியே நடந்த தொலைவு. கர்ணத்தைக் காண்.'),t('Find both coordinate changes.','இரு ஆயங்களின் மாற்றங்களையும் காண்.'),t('Use legs 6 and 8. Take the root after adding their squares.','6 மற்றும் 8 இன் வர்க்கங்களைக் கூட்டி வர்க்கமூலம் காண்.')]
      };
      case 'g10-ch2-ap': return {
        ask:t('At the first term, how many jumps have you made?','முதல் உறுப்பில் இருக்கும்போது எத்தனை தாவல்கள் செய்துள்ளாய்?'),
        controls:[[t('First term a','முதல் உறுப்பு a'),-5,8,2],[t('Difference d','பொது வித்தியாசம் d'),-5,5,3],[t('Position n','இடம் n'),1,6,4]],
        draw(a,d,n) {
          return [Array.from({length:n},(_,i)=>label(22+47*i,32,a+i*d)+(i?label(47*i-2,14,'→'):'')).join(''),43,
            tex`a_{${n}}=${a}+${n-1}\times(${d})=${a+(n-1)*d}`];
        },
        why:t('Start on term 1. Every move adds d and advances one place, so only n − 1 moves reach term n. A negative d decreases the value. Zero keeps it fixed.',
          'முதல் உறுப்பிலிருந்து தொடங்கு. ஒவ்வொரு முறையும் d ஐக் கூட்டும்போது ஓர் இடம் முன்னேறுகிறாய். எனவே n ஆம் உறுப்பை அடைய n − 1 தாவல்கள் போதும். d எதிர்மம் எனில் மதிப்பு குறையும். பூச்சியம் எனில் மாறாது.'),
        rule:tex`a_n=a+(n-1)d`,
        test:[t('Starting at 17 with d = −3, find term 5.','முதல் உறுப்பு 17, d = −3 எனில் ஐந்தாம் உறுப்பைக் காண்.'),5,2,t('Five jumps land on term six.','ஐந்து தாவல்களில் ஆறாம் உறுப்பை அடைவாய்.'),t('Count gaps, starting at position 1.','முதல் இடத்திலிருந்து இடைவெளிகளை எண்ணு.'),t('Subtract 3 four times.','நான்கு முறை 3 ஐக் கழி.')]
      };
      case 'g10-ch4-similarity-vs-congruence': return {
        ask:t('Can a smaller triangle keep every angle?','சிறிய முக்கோணத்திலும் கோணங்கள் மாறாமல் இருக்க முடியுமா?'),
        controls:[['k',0.5,2,1.5,0.25]],
        draw(k) {
          const tri=(x,f,s)=>`<path d="M${x} 133h${72*f}v-${54*f}Z" fill="#eff8f4" stroke="#166353" stroke-width="2"/>`+label(x,150,s[0])+label(x+72*f,150,s[1])+label(x+72*f,126-54*f,s[2]);
          return [tri(12,1,'ABC')+tri(117,k,'PQR'),158,tex`\dfrac{${4*k}}{4}=\dfrac{${3*k}}{3}=\dfrac{${5*k}}{5}=${k}`];
        },
        why:t('Multiply each side of ABC by the same positive k. The side ratios stay equal, so by SSS the angles match A to P, B to Q and C to R. Adding 1 to 3, 4, 5 gives 4, 5, 6. The first two sides then grow by different factors.',
          'ABC இன் ஒவ்வொரு பக்கத்தையும் ஒரே நேர்ம எண் k ஆல் பெருக்கு. ஒத்த பக்கங்களின் விகிதங்கள் சமம். எனவே பக்கம்–பக்கம்–பக்கம் விதிப்படி A, B, C கோணங்கள் முறையே P, Q, R கோணங்களுக்குச் சமம். 3, 4, 5 உடன் தலா 1 ஐக் கூட்டினால் 4, 5, 6 கிடைக்கும். முதல் இரு பக்கங்களின் வளர்ச்சி விகிதங்கள் வேறு.'),
        rule:tex`k=\dfrac{PQ}{AB}=\dfrac{QR}{BC}=\dfrac{RP}{CA}`,
        test:[t('AB = 8, PQ = 4, BC = 14. Find QR.','AB = 8, PQ = 4, BC = 14. QR ஐக் காண்.'),7,10,t('Subtracting 4 preserves a difference, not a ratio.','4 ஐக் கழித்தால் வித்தியாசம் மட்டுமே மாறாது. விகிதம் மாறும்.'),t('Compare the new side with the original.','புதிய பக்கத்தைப் பழைய பக்கத்துடன் ஒப்பிடு.'),t('PQ is half of AB. Apply that factor to BC.','PQ என்பது AB இன் பாதி. அதே காரணியை BC க்குப் பயன்படுத்து.')]
      };
      case 'g10-ch8-standard-deviation': return {
        ask:t('Both groups average 10. Which spreads farther from 10?','இரு குழுக்களின் சராசரியும் 10. எதில் மதிப்புகள் 10 இலிருந்து அதிகம் விலகுகின்றன?'),
        controls:[[t('Gap from 10 in B','B இல் 10 இலிருந்து இடைவெளி'),1,5,4]],
        draw(d) {
          const row=(y,r,name)=>`<g transform="translate(0 ${y})">`+'<path d="M26 14h238" stroke="currentColor"/>'+label(11,19,name)+[10-r,10,10+r].map(x=>dot(140+22*(x-10),14)+label(140+22*(x-10),35,x)).join('')+'</g>';
          return [row(5,1,'A')+row(52,d,'B'),95,tex`B:\quad \sigma=\sqrt{\frac{${d*d}+0+${d*d}}{3}}`];
        },
        why:t('Add the values and divide by their count to get the mean. In B the two outer deviations from 10 cancel. Square each deviation before averaging so both count. This average is the variance. Its square root, standard deviation σ, restores the original units. Here all three values form the population.',
          'மதிப்புகளைக் கூட்டி அவற்றின் எண்ணிக்கையால் வகுத்தால் சராசரி கிடைக்கும். B இல் 10 இலிருந்து இரு முனை மதிப்புகளின் விலக்குகளைக் கூட்டினால் பூச்சியம். எனவே ஒவ்வொரு விலக்கையும் வர்க்கமாக்கிச் சராசரி காண்கிறோம். இதுவே விலக்க வர்க்கச் சராசரி. அதன் வர்க்கமூலமே திட்ட விலக்கம் σ. இதன் அலகு தரவின் அலகே. இங்கு மூன்று மதிப்புகளும் முழுத்தொகுதி.'),
        rule:tex`\sigma^2=\dfrac{\sum(x-\bar x)^2}{3}`,
        test:[t('Population standard deviation of 2, 2, 8, 8?','2, 2, 8, 8 என்ற முழுத்தொகுதியின் திட்ட விலக்கம் என்ன?'),3,9,t('That is the variance. Take its square root.','அது விலக்க வர்க்கச் சராசரி. அதன் வர்க்கமூலம் காண்.'),t('The mean is 5. Subtract it from each value.','சராசரி 5. ஒவ்வொரு மதிப்பிலிருந்தும் 5 ஐக் கழி.'),t('Every deviation has magnitude 3. Average their squares, then take the root.','ஒவ்வொரு விலக்கின் தனிமதிப்பும் 3. வர்க்கங்களின் சராசரிக்குச் சதுரமூலம் காண்.')]
      };
    }
  }

  function mount(panel,id,lang) {
    const t=(en,ta)=>lang==='ta'?ta:en;
    const model=lesson(id,t);
    if(!model)return;
    const math=latex=>window.TriggleNotation.renderLatex(latex,{displayMode:true,fallback:latex});
    const box=document.createElement('section');
    box.className='athena';
    const [question,answer,trap,feedback,...hints]=model.test;
    function control([name,min,max,value,step=1]){
      if(id==='real1'){
        const levels=Array.from({length:max},(_,i)=>'<option>'+(i+1)+'</option>');
        return '<label>'+name+' <select>'+levels.join('')+'</select></label>';
      }
      return `<label>${name} <output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
    }
    box.innerHTML=`<h5>${model.ask}</h5>
      ${model.controls.map(control).join('')}
      <div class="observation"></div>
      <details><summary>${t('Why does this work?','இது ஏன் சரி?')}</summary><p>${model.why}</p>${math(model.rule)}</details>
      <form><label>${question}<input type="text" required autocomplete="off"></label>
      <button>${t('Check','சரிபார்')}</button> <button type="button">${t('Hint','குறிப்பு')}</button>
      <div role="status"></div></form>`;
    const ranges=[...box.querySelectorAll('[type=range],select')];
    // A preceding output is itself labelable, so it can consume the implicit label.
    ranges.forEach((input,i)=>input.setAttribute('aria-label',model.controls[i][0]));
    function update(){
      const [drawing,height,equation]=model.draw(...ranges.map(input=>{
        if(input.previousElementSibling)input.previousElementSibling.value=input.value;
        return Number(input.value);
      }));
      box.querySelector('.observation').innerHTML=`<svg viewBox="0 0 280 ${height}" role="img" aria-label="${model.ask}">${drawing}</svg>${math(equation)}`;
    }
    ranges.forEach(input=>input.oninput=update);
    update();
    const form=box.querySelector('form'), status=form.querySelector('[role=status]');
    let step=0;
    const hint=()=>hints[Math.min(step++,hints.length-1)];
    form.querySelector('[type=button]').onclick=()=>status.textContent=hint();
    form.onsubmit=event=>{
      event.preventDefault();
      const raw=form.querySelector('input').value.trim().replace('−','-');
      const parts=raw.split(/\s*\/\s*/);
      const valid=parts.length<=2&&parts.every(v=>/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(v)&&v.length<=12);
      const value=valid?Number(parts[0])/Number(parts[1]??1):NaN;
      status.textContent=!Number.isFinite(value)?t('Enter a number or fraction with nonzero denominator.','எண் அல்லது பூச்சியமற்ற பகுதி கொண்ட பின்னத்தை எழுது.'):
        value===answer?t('Correct. Can you explain your method?','சரி. உன் முறையை விளக்க முடியுமா?'):value===trap?feedback:hint();
    };
    panel.querySelector('.sp2-concept-heading').after(box);
  }
  window.Athena=Object.freeze({mount,lesson});
})();
