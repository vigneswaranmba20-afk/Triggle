// Loaded only when the student requests a lab. Every plot uses equal units.
const sessions=new Map();
const round=n=>Math.abs(n)<1e-9?0:+n.toFixed(3);
const pair=(x,y)=>'('+round(x)+','+round(y)+')';
const square=x=>x*x;
export function product(a,b,c,d){
  const re=a*c-b*d||0,im=a*d+b*c||0;
  const complex=(x,y)=>!y?String(x):(x||'')+(y<0?'-':x?'+':'')+(Math.abs(y)===1?'':Math.abs(y))+'i';
  const mul=(x,y)=>'('+x+')('+y+')';
  return {re,im,equation:'('+complex(a,b)+')('+complex(c,d)+')='+complex(re,im),
    real:'ac-bd='+mul(a,c)+'-'+mul(b,d)+'='+re,
    imaginary:'ad+bc='+mul(a,d)+'+'+mul(b,c)+'='+im};
}

// The original (1+i) rotation below stays independently adjustable.
function factors(slot,state,t,el,formula){
  const experiment=el('section','study-factors'),controls=el('div','study-actions');
  const result=el('div','study-product');
  result.setAttribute('aria-live','polite');
  function render(){
    const {equation,real,imaginary}=product(...inputs.map(n=>+n.value));
    result.replaceChildren(formula(equation),el('strong','',t('Real part','மெய்ப் பகுதி')),formula(real),
      el('strong','',t('Imaginary coefficient','கற்பனை அலகின் கெழு')),formula(imaginary));
    window.TriggleMathFlow.fit(result);
  }
  const inputs=[2,3,1,-1].map((value,i)=>{
    const name='abcd'[i],label=el('label'),text=el('span'),input=el('input');
    input.type='range';input.min=-5;input.max=5;input.step=1;input.defaultValue=value;
    input.value=state[name]??value;
    input.setAttribute('aria-label',name);
    const update=()=>{state[name]=+input.value;text.textContent=name+' = '+input.value};
    input.oninput=()=>{update();render()};update();
    label.append(text,input);controls.append(label);return input;
  });
  experiment.append(el('h3','',t('Multiply two complex numbers','இரண்டு கலப்பெண்களைப் பெருக்குக')),
    formula('(a+bi)(c+di)'),controls,result);
  slot.prepend(experiment);render();
}
export function polar(x,y){
  // The principal interval excludes −π, even when the imaginary part is −0.
  const angle=Math.atan2(y,x);
  return {r:Math.hypot(x,y),arg:x===0&&y===0?null:angle===-Math.PI?Math.PI:angle};
}
export function roots(x,y,n){
  if(!Number.isSafeInteger(n)||n<1)throw new RangeError('Expected a positive integer root index');
  const {r,arg}=polar(x,y);
  if(!r)return [[0,0]];
  return Array.from({length:n},(_,i)=>{
    const a=(arg+2*i*Math.PI)/n;
    return [r**(1/n)*Math.cos(a),r**(1/n)*Math.sin(a)];
  });
}
export function mount(slot,{id,chapter,index,part,t,el,formula,lang}){
  const key=id+'-'+part;
  const state=sessions.get(key)||{};
  sessions.set(key,state);
  slot.replaceChildren();
  const prompt=el('p','study-prompt'),controls=el('div','study-actions');
  const output=el('div','study-observation');
  output.setAttribute('aria-live','polite');
  const button=(text,fn)=>{
    const b=el('button','',text);b.type='button';b.onclick=fn;return b;
  };
  const reset=button(t('Reset','மீட்டமை'),()=>{
    sessions.delete(key);mount(slot,{id,chapter,index,part,t,el,formula,lang});
    slot.querySelector('input,button')?.focus({preventScroll:true});
  });
  slot.append(prompt,controls,reset,output);
  if(id==='complex-lab-2'){
    factors(slot,state,t,el,formula);
    slot.querySelector('.study-factors').append(button(reset.textContent,reset.onclick));
    const secondary=el('h3','',t('Multiply by the fixed factor','மாறாத காரணியால் பெருக்குக'));
    prompt.before(secondary);
  }
  const sliders=[];
  function slider(name,label,min,max,value){
    const node=el('label'),range=el('input'),caption=el('span');
    node.style.width='100%';
    range.type='range';range.min=min;range.max=max;
    range.value=state[name]??value;
    range.setAttribute('aria-label',label);
    function read(){state[name]=+range.value;caption.textContent=label+' = '+range.value}
    read();range.oninput=()=>{read();draw();window.TriggleMathFlow.fit(output)};
    node.append(caption,range);controls.append(node);sliders.push(range);
  }
  function plot(points,description,curve=null){
    const g=document.createElementNS('http://www.w3.org/2000/svg','svg');
    g.setAttribute('viewBox','0 0 280 252');g.setAttribute('role','img');
    g.setAttribute('aria-label',description);
    const limit=Math.max(4,...points.flat().map(Math.abs)),scale=106/limit;
    const X=x=>140+scale*x,Y=y=>126-scale*y;
    const line=(x1,y1,x2,y2,color,width=1)=>{
      const n=document.createElementNS(g.namespaceURI,'line');
      for(const [k,v] of Object.entries({x1,y1,x2,y2,stroke:color,'stroke-width':width}))n.setAttribute(k,v);
      g.append(n);
    };
    const green='#176547',orange='#b94c13';
    for(let i=-Math.floor(limit);i<=limit;i++){
      line(X(i),14,X(i),238,'#d4e1d9');line(28,Y(i),252,Y(i),'#d4e1d9');
    }
    line(15,126,265,126,'#415a53');line(140,6,140,246,'#415a53');
    for(const [x,y,text] of [[267,119,chapter===2?'Re':'x'],[156,12,chapter===2?'Im':'y']]){
      const caption=document.createElementNS(g.namespaceURI,'text');
      caption.setAttribute('x',x);caption.setAttribute('y',y);caption.setAttribute('font-size',12);
      caption.setAttribute('text-anchor','middle');caption.setAttribute('fill','#181b20');
      caption.textContent=text;g.append(caption);
    }
    if(curve){
      for(let i=-99;i<=100;i++){
        const x=i*limit/100,z=(i-1)*limit/100;
        line(X(z),Y(curve(z)),X(x),Y(curve(x)),green,2);
      }
    }
    points.forEach(([x,y],i)=>{
      if(!curve)line(140,126,X(x),Y(y),i?orange:green,2);
      const dot=document.createElementNS(g.namespaceURI,'circle');
      dot.setAttribute('r',i?4:6);dot.setAttribute('cx',X(x));dot.setAttribute('cy',Y(y));
      dot.setAttribute('fill',curve||i?orange:green);g.append(dot);
    });
    output.append(g);
  }
  let draw;
  if(id==='types'){
    prompt.textContent=t('Can a set contain zero and still be nonempty? Add a number twice and predict the count.','பூச்சியம் உள்ள கணம் வெற்றுக் கணமா? ஓர் எண்ணை இருமுறை சேர்த்தால் ஆதி எண் என்னவாகும்?');
    state.values??=part==='empty'?[]:[0];
    const values=state.values;
    for(const n of [0,1,5])controls.append(button('+ '+n,()=>{
      state.repeat=values.includes(n);
      if(!state.repeat)values.push(n);draw();
    }));
    controls.append(button(t('Remove last','கடைசி உறுப்பை நீக்கு'),()=>{values.pop();state.repeat=false;draw()}));
    draw=()=>{
      const count=values.length;
      const kind=[t('Empty','வெற்றுக் கணம்'),t('Singleton','ஓருறுப்புக் கணம்')][count]||t('More than one member','ஒன்றுக்கு மேற்பட்ட உறுப்புகள்');
      output.replaceChildren(formula('A='+(count?'\\{'+values.join(',')+'\\}':'\\varnothing')+',\\quad n(A)='+count),
        el('p','',kind+' · '+t('finite set','முடிவுறு கணம்')),
        el('p','',state.repeat?t('A repeated value adds no distinct member.','மீண்டும் சேர்த்த அதே எண் புதிய உறுப்பு ஆகாது.'):t('Count distinct members. Zero is a number you can include.','வெவ்வேறு உறுப்புகளை எண்ணுக. பூச்சியமும் ஓர் உறுப்பாக இருக்கலாம்.')));
    };
  }else if(chapter===2){
    const prompts=[
      t('When does a power of i return to 1?','i இன் அடுக்கு மீண்டும் எப்போது 1 ஆகும்?'),
      t('When do the roots leave the real axis?','மூலங்கள் எப்போது மெய் அச்சை விட்டு விலகும்?'),
      t('Add 1 + i. Which way does the point move?','1 + i ஐக் கூட்டினால் புள்ளி எத்திசையில் நகரும்?'),
      t('Predict the result of multiplying by 1 + i.','1 + i ஆல் பெருக்கினால் என்ன கிடைக்கும்?'),
      t('Can you divide by z at the origin?','ஆதிப்புள்ளியில் z ஆல் வகுக்க முடியுமா?'),
      t('Compare the length of a sum with the sum of lengths.','கூட்டலின் மட்டு மதிப்பையும் மட்டு மதிப்புகளின் கூடுதலையும் ஒப்பிடுக.'),
      t('Where are the two square roots?','இரு வர்க்கமூலங்களும் எங்கே உள்ளன?'),
      t('Keep the distance from (1, 1) constant.','(1, 1) இலிருந்து தொலைவை மாறாமல் வைத்துப் பார்க்கவும்.'),
      t('Move across the axes. What happens to the principal argument?','அச்சுகளைக் கடக்கும்போது முதன்மை வீச்சு எவ்வாறு மாறுகிறது?'),
      t('Compare multiplying and dividing by i.','i ஆல் பெருக்குவதையும் வகுப்பதையும் ஒப்பிடுக.'),
      t('How does multiplying by i turn the vector?','i ஆல் பெருக்கும்போது வெக்டர் எவ்வாறு சுழல்கிறது?'),
      t('Predict the spacing of the nth roots.','n ஆம் மூலங்களுக்கு இடையே உள்ள கோணத்தைக் கணிக்கவும்.')
    ];
    prompt.textContent=prompts[index];
    if(index===0)slider('k',t('Exponent','அடுக்கு'),0,12,1);
    else if(index===1)slider('c',t('Constant','மாறிலி'),-4,4,1);
    else{
      slider('x',t('Real part','மெய்ப் பகுதி'),-4,4,2);
      slider('y',t('Imaginary part','கற்பனைப் பகுதி'),-4,4,1);
      if(index===11)slider('n',t('Root order','மூலத்தின் படி'),2,6,3);
    }
    draw=()=>{
      const {x,y,k,c,n}=state;
      let points=[],eq='',why='';
      if(index===0){
        points=[[[1,0],[0,1],[-1,0],[0,-1]][k%4]];
        eq='i^{'+k+'}='+['1','i','-1','-i'][k%4];
        why=t('Each factor i turns the point through a quarter turn.','ஒவ்வொரு i காரணியும் புள்ளியை கால் சுற்று சுழற்றும்.');
      }else if(index===1){
        points=roots(-c,0,2);eq='z^2'+(c>=0?'+':'')+c+'=0';
        why=c>0?t('A negative real number has no real square root.','குறை மெய்யெண்ணுக்கு மெய் வர்க்கமூலம் இல்லை.'):t('Both roots are real. At zero they coincide.','இரு மூலங்களும் மெய்யெண்கள். பூச்சியத்தில் அவை ஒன்றாகும்.');
      }else{
        const {r,arg}=polar(x,y);
        points=[[x,y]];
        const mod=square(x)+square(y);
        if(index===2){points.push([x+1,y+1]);eq='z+(1+i)\\leftrightarrow '+pair(x+1,y+1)}
        if(index===3){points.push([x-y,y+x]);eq='(1+i)z\\leftrightarrow '+pair(x-y,y+x)}
        if(index===4){points.push([x,-y]);eq='z\\bar z='+mod;if(mod)eq+=',\\quad z^{-1}=\\frac{\\bar z}{'+mod+'}';else why=t('Division by zero is undefined.','பூச்சியத்தால் வகுக்க இயலாது.')}
        if(index===5){points.push([x+1,y]);eq='|z+1|=\\sqrt{'+(square(x+1)+square(y))+'}\\le\\sqrt{'+mod+'}+1'}
        if(index===6||index===11){
          points.push(...roots(x,y,n||2));eq='w^{'+(n||2)+'}=z';
          why=r?t('Successive roots differ in angle by a full turn divided by the order.','அடுத்தடுத்த மூலங்களின் கோண வேறுபாடு ஒரு முழுச் சுற்றை மூலத்தின் படியால் வகுத்தால் கிடைக்கும்.'):t('Zero has just one distinct root.','பூச்சியத்திற்கு ஒரே ஒரு தனித்த மூலம் உள்ளது.');
        }
        if(index===7){points.push([1,1]);eq='|z-(1+i)|=\\sqrt{'+(square(x-1)+square(y-1))+'}'}
        if(index===8){
          eq='|z|=\\sqrt{'+mod+'}';
          if(arg===null)why=t('Zero has no direction. Its argument is undefined.','பூச்சியத்திற்குத் திசை இல்லை. அதன் வீச்சு வரையறுக்கப்படவில்லை.');
          else eq+=',\\quad\\operatorname{Arg}z\\approx '+round(arg*180/Math.PI)+'^\\circ';
        }
        if(index===9||index===10){
          points.push([-y,x]);eq='iz\\leftrightarrow '+pair(-y,x);
          if(index===9){points.push([y,-x]);eq+=',\\quad z/i\\leftrightarrow '+pair(y,-x)}
          why=t('The length stays fixed. For a nonzero input, multiplication turns it 90° anticlockwise.','நீளம் மாறாது. பூச்சியமற்ற எண்ணை i ஆல் பெருக்கினால் கடிகார எதிர்த்திசையில் 90° சுழலும்.');
        }
      }
      const description=t('Argand plane. Real axis horizontal, imaginary axis vertical. ','ஆர்கண்ட் தளம். கிடை அச்சு மெய்ப் பகுதி, செங்குத்து அச்சு கற்பனைப் பகுதி. ')+points.map(a=>pair(...a)).join(' → ');
      output.replaceChildren();plot(points,description);
      output.append(formula(eq),el('p','',description),el('p','',why));
    };
  }else{
    const prompts=[
      t('When do two roots merge?','இரண்டு மூலங்கள் எப்போது ஒன்றாகும்?'),
      t('What controls the sign of the root product?','மூலங்களின் பெருக்கற்பலனின் குறியை எது தீர்மானிக்கிறது?'),
      t('How does a conjugate pair affect the graph?','இணை கலப்பெண்கள் வரைபடத்தை எவ்வாறு மாற்றுகின்றன?'),
      t('How many intersections with the horizontal axis?','கிடை அச்சை எத்தனை புள்ளிகளில் வெட்டும்?'),
      t('Use the substitution u = x². When is a real solution possible?','u = x² எனப் பிரதியிடுக. மெய் மூலங்கள் எப்போது கிடைக்கும்?'),
      t('Translate both roots. Which distance stays fixed?','இரு மூலங்களையும் நகர்த்துக. எந்தத் தொலைவு மாறாது?'),
      t('Can reciprocal roots be equal?','தலைகீழ் மூலங்கள் சமமாக இருக்க முடியுமா?'),
      t('Does squaring introduce an extra solution?','இருபுறமும் வர்க்கப்படுத்தினால் கூடுதல் தீர்வு கிடைக்குமா?'),
      t('Compare sign changes with positive roots.','குறி மாற்றங்களையும் மிகை மூலங்களையும் ஒப்பிடுக.')
    ];
    prompt.textContent=prompts[index];
    slider('a','a',index===6?1:-3,3,1);
    draw=()=>{
      const a=state.a;
      let p=a,q=2,curve,eq,points,why='';
      if(index===2||index===3){
        const c=index===2?a*a:a;
        curve=x=>x*x+c;eq='y=x^2'+(c>=0?'+':'')+c;
        points=c>0?[]:c===0?[[0,0]]:[[-Math.sqrt(-c),0],[Math.sqrt(-c),0]];
        if(c>0)why=t('The graph lies above the axis. The roots are conjugate imaginary numbers.','வரைபடம் அச்சுக்கு மேலே உள்ளது. மூலங்கள் இணை கற்பனை எண்கள்.');
      }else if(index===4){
        curve=x=>x**4-a;eq='y=x^4-('+a+')';
        points=a<0?[]:a===0?[[0,0]]:[[-(a**0.25),0],[a**0.25,0]];
        why=t('For real x, the square u cannot be negative.','x மெய்யெண் எனில் அதன் வர்க்கம் u குறையெண் ஆகாது.');
      }else if(index===7){
        curve=x=>Math.abs(x)-a;eq='\\sqrt{x^2}='+a;
        points=a<0?[]:a===0?[[0,0]]:[[-a,0],[a,0]];
        why=t('The principal square root cannot be negative. Check in the original equation.','முதன்மை வர்க்கமூலம் குறையெண் ஆகாது. முதல் சமன்பாட்டில் சரிபார்க்கவும்.');
      }else{
        if(index===5){p=a-1;q=a+1}
        if(index===6)q=1/a;
        curve=x=>(x-p)*(x-q);
        eq='y=(x-('+p+'))(x-('+(index===6?'\\frac1{'+a+'}':q)+'))';
        points=p===q?[[p,0]]:[[p,0],[q,0]];
        if(index===8){
          const signs=[1,-(p+q),p*q].filter(Boolean).map(Math.sign);
          why=t('Sign changes','குறி மாற்றங்கள்')+' = '+signs.slice(1).filter((s,i)=>s!==signs[i]).length+' · '+t('Positive roots with multiplicity','மடங்குடன் மிகை மூலங்கள்')+' = '+[p,q].filter(n=>n>0).length;
        }else why=t('Sum','கூடுதல்')+' = '+round(p+q)+' · '+t('Product','பெருக்கற்பலன்')+' = '+round(p*q);
      }
      const desc=t('Distinct real roots','வெவ்வேறு மெய் மூலங்கள்')+' = '+points.length;
      output.replaceChildren();plot(points,desc,curve);output.append(formula(eq),el('p','',desc),el('p','',why));
    };
  }
  draw();
}
