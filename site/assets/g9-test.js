/* Grade 9 textbook MCQs — same Learn / Exam setup as the Grade 12 student reader.
 * Keep official questions, choices, answer keys and the question deep links unchanged.
 * The existing origami9.v1 session key is migrated in place where possible. */
(() => {
  'use strict';
  const available=[19,20,27,20,20,8,9,10,10];
  const allowedLengths=[5,10,15];

  function question(item,lang) {
    const key=window['TriggleG9SocratesChapter'+item.chapter]?.[item.id]?.choice;
    if(!Number.isInteger(key))return null;
    const raw=item.q[lang];
    const split=raw.match(/^([\s\S]*?)\(1\)([\s\S]*?)\(2\)([\s\S]*?)\(3\)([\s\S]*?)\(4\)([\s\S]*)$/);
    const prompt=split?split[1].trim():item.questionMath?.[lang]||raw;
    const options=item.choices?.map(choice=>choice[lang])||split?.slice(2).map(s=>s.trim());
    if(!prompt||options?.length!==4||!options.every(Boolean)||!options[key])return null;
    return {item,prompt,options,key};
  }

  function score(pool,answers) {
    const correct=pool.filter(({key},i)=>answers[i]===key).length;
    const blank=pool.filter((_,i)=>answers[i]==null).length;
    return {correct,blank,wrong:pool.length-correct-blank,
      percentage:pool.length?Math.round(100*correct/pool.length):0};
  }

  function mount(host,pool,lang,chapter,exit) {
    if(!pool.length)return;
    const ta=lang==='ta';
    const t=(en,tamil)=>ta?tamil:en;
    const all=t('All','அனைத்தும்');
    const storage='origami9.v1.'+chapter.id;
    const settingsKey='origami9.setup.v1.'+chapter.id;
    const signature=pool.map(q=>q.item.id+'@'+q.key).join(',');
    const byId=new Map(pool.map(q=>[q.item.id,q]));
    const el=(tag,value='',cls='')=>{
      const node=document.createElement(tag);
      if(value)node.textContent=value;
      if(cls)node.className=cls;
      return node;
    };
    const button=(label,action,cls='')=>{
      const node=el('button',label,cls);
      node.type='button';
      node.addEventListener('click',action);
      return node;
    };
    const math=value=>{
      const span=el('span','','g9-test-math');
      span.innerHTML=window.TriggleNotation.render(value);
      return span;
    };
    const difficulty=q=>{
      const info=window.TriggleDifficulty?.get?.(q.item);
      return info?.level==='hard'?'difficult':(info?.level||'');
    };
    let preferences;
    try{preferences=JSON.parse(sessionStorage.getItem(settingsKey));}catch{}
    if(!preferences||!['learn','exam'].includes(preferences.mode))preferences={mode:'learn',limit:'all',exercise:'',difficulty:''};
    let state;
    try{state=JSON.parse(sessionStorage.getItem(storage));}catch{}
    // Prior exam-only sessions had no ids or mode. Preserve their answers and cursor.
    if(state?.signature===signature&&!Array.isArray(state.ids)){
      state.ids=pool.map(q=>q.item.id);
      state.mode='exam';
    }
    const valid=state?.signature===signature&&['learn','exam'].includes(state.mode)&&
      Array.isArray(state.ids)&&state.ids.length>0&&state.ids.every(id=>byId.has(id))&&
      new Set(state.ids).size===state.ids.length&&
      Number.isInteger(state.i)&&state.i>=0&&state.i<state.ids.length&&
      Array.isArray(state.answers)&&state.answers.length===state.ids.length&&
      state.answers.every(answer=>answer===null||[0,1,2,3].includes(answer));
    if(!valid)state=null;
    const box=el('section','','g9-test');
    host.append(box);
    let currentPool=()=>state?state.ids.map(id=>byId.get(id)):pool;
    const eligible=()=>pool.filter(q=>
      (!preferences.exercise||String(q.item.exercise||'')===preferences.exercise)&&
      (!preferences.difficulty||difficulty(q)===preferences.difficulty));
    const selectedCount=length=>length==='all'?eligible().length:Math.min(Number(length),eligible().length);
    const selectedPool=()=>eligible().slice(0,selectedCount(preferences.limit));
    const store=()=>{
      try {
        if(state)sessionStorage.setItem(storage,JSON.stringify(state));
        else sessionStorage.removeItem(storage);
        sessionStorage.setItem(settingsKey,JSON.stringify(preferences));
      }catch{}
    };
    const start=()=>{
      const list=selectedPool();
      if(!list.length)return;
      state={signature,ids:list.map(q=>q.item.id),mode:preferences.mode,
        i:0,answers:Array(list.length).fill(null),done:false};
      draw(true);
    };
    const leave=()=>{
      try{sessionStorage.removeItem(storage)}catch{}
      state=null;exit();
    };
    const labelCount=count=>count===1?t('1 question','1 வினா'):count+' '+t('questions','வினாக்கள்');
    const titleText=t('MCQ Practice','பலவுள் தெரிவுப் பயிற்சி');
    const textUnanswered=t('Unanswered','விடையளிக்காதவை');
    const textCorrect=t('Correct','சரி');
    const textWrong=t('Incorrect','தவறு');

    function draw(focus=false) {
      store();
      box.toggleAttribute('data-active',!!state);
      box.replaceChildren();
      const title=el('h2',state?(state.mode==='learn'?t('Learn','கற்றல்'):t('Exam','தேர்வு'))+
        ' · '+labelCount(state.ids.length):titleText);
      title.tabIndex=-1;
      const subtitle=el('p',chapter.title[lang],'g9-test-subtitle');
      box.append(title,subtitle);
      if(!state)setup();
      else if(state.done)results();
      else exam();
      window.TriggleNotation.prepare(box);
      if(focus){title.focus({preventScroll:true});box.scrollIntoView({block:'start'});}
    }

    function setup() {
      const diffValues=[...new Set(pool.map(difficulty).filter(v=>['easy','medium','difficult'].includes(v)))];
      const exercises=[...new Set(pool.map(q=>String(q.item.exercise||'')).filter(Boolean))]
        .sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
      const total=el('p','','g9-test-available');
      const matrix=el('fieldset','','g9-study-matrix');
      matrix.append(el('legend',t('Choose a mode and question count','பயிற்சி முறையையும் வினா எண்ணிக்கையையும் தேர்க'),'g9-visually-hidden'));
      const summary=el('p','','g9-test-selection');
      summary.setAttribute('role','status');
      const description=el('p','','g9-test-description');
      const filters=el('details','','g9-test-filters');
      const filterSummary=el('summary',t('☷ Filters','☷ வடிகட்டிகள்'));
      const fields=el('div','','g9-test-filter-fields');
      const controls=[];
      function addFilter(caption,values,field,labels) {
        if(!values.length)return;
        const label=el('label',caption);
        const select=el('select');
        select.setAttribute('aria-label',caption);
        select.append(new Option(all,''));
        for(const value of values)select.append(new Option(labels?.[value]||value,value));
        select.value=values.includes(preferences[field])?preferences[field]:'';
        preferences[field]=select.value;
        select.onchange=()=>{
          preferences[field]=select.value;
          update();
        };
        label.append(select);
        fields.append(label);
        controls.push({select,field});
      }
      addFilter(t('Exercise','பயிற்சி'),exercises,'exercise');
      addFilter(t('Difficulty','கடினநிலை'),diffValues,'difficulty',ta?
        {easy:'எளிது',medium:'நடுத்தரம்',difficult:'கடினம்'}:
        {easy:'Easy',medium:'Medium',difficult:'Difficult'});
      const reset=button(t('Reset filters','வடிகட்டிகளை மீட்டமைக்க'),()=>{
        controls.forEach(({select,field})=>{select.value='';preferences[field]='';});
        update();
      },'g9-test-reset');
      filters.append(filterSummary,fields,reset);
      filters.open=controls.some(({select})=>select.value);
      const startButton=button('',start,'primary g9-test-start');
      function update() {
        const size=eligible().length;
        const limits=[...allowedLengths.filter(count=>count<size).map(String),'all'];
        if(!limits.includes(preferences.limit))preferences.limit='all';
        total.textContent=labelCount(size)+' '+t('available','உள்ளன');
        matrix.replaceChildren(el('legend',t('Choose a mode and question count','பயிற்சி முறையையும் வினா எண்ணிக்கையையும் தேர்க'),'g9-visually-hidden'));
        const grid=el('div','','g9-study-grid');
        grid.style.setProperty('--g9-count-columns',String(limits.length));
        grid.append(el('span',''));
        for(const length of limits)grid.append(el('span',length==='all'?all:length,'g9-study-col'));
        for(const mode of ['learn','exam']){
          grid.append(el('strong',mode==='learn'?t('Learn','கற்றல்'):t('Exam','தேர்வு'),'g9-study-row'));
          for(const length of limits){
            const count=length==='all'?size:Number(length);
            const label=el('label','','g9-study-choice');
            const input=document.createElement('input');
            input.type='radio';
            input.name='g9-mcq-mode-count';
            input.value=mode+':'+length;
            input.checked=preferences.mode===mode&&preferences.limit===length;
            input.setAttribute('aria-label',(mode==='learn'?t('Learn','கற்றல்'):t('Exam','தேர்வு'))+' · '+labelCount(count));
            input.onchange=()=>{preferences.mode=mode;preferences.limit=length;updateSelection();};
            label.append(input,el('span',String(count)));
            grid.append(label);
          }
        }
        matrix.append(grid);
        filterSummary.textContent=t('☷ Filters','☷ வடிகட்டிகள்')+
          (controls.filter(({select})=>select.value).length?' ('+controls.filter(({select})=>select.value).length+')':'');
        reset.disabled=!controls.some(({select})=>select.value);
        updateSelection();
      }
      function updateSelection() {
        const count=selectedCount(preferences.limit);
        matrix.querySelectorAll('input').forEach(input=>{
          input.checked=input.value===preferences.mode+':'+preferences.limit;
        });
        const mode=preferences.mode==='learn'?t('Learn','கற்றல்'):t('Exam','தேர்வு');
        summary.textContent=count?mode+' · '+labelCount(count):t('No matching questions','பொருந்தும் வினாக்கள் இல்லை');
        description.textContent=!count?'':preferences.mode==='learn'?
          t('Feedback as you practise.','பயிற்சியின் போது பின்னூட்டம் கிடைக்கும்.'):
          t('Review answers after submission.','சமர்ப்பித்த பின் விடைகளை மீள்பார்க்கலாம்.');
        startButton.textContent=(preferences.mode==='learn'?t('Start practice','பயிற்சியைத் தொடங்கு'):t('Start exam','தேர்வைத் தொடங்கு'))+
          (count?' · '+count:'');
        startButton.disabled=!count;
        store();
      }
      box.append(total,matrix,summary,description);
      if(controls.length)box.append(filters);
      box.append(startButton);
      update();
    }

    function exam() {
      const list=currentPool();
      const {i,answers}=state;
      const q=list[i];
      const position=el('p',t('Question ','வினா ')+(i+1)+' / '+list.length,'g9-test-position');
      const progress=el('progress');
      progress.max=list.length;progress.value=i+1;
      progress.setAttribute('aria-label',position.textContent);
      const questionNode=el('div','','g9-test-prompt');
      questionNode.append(math(q.prompt));
      box.append(position,progress,questionNode);
      if(q.item.figureSrc){
        const img=el('img');
        img.src=ta&&q.item.figureSrcTa||q.item.figureSrc;
        img.alt=q.item.figureAlt?.[lang]||t('Question figure','வினாப் படம்');
        box.append(img);
      }
      const group=el('div','','options');
      group.setAttribute('role','group');
      group.setAttribute('aria-label',t('Choose one','ஒன்றைத் தேர்ந்தெடு'));
      window.TriggleStudy?.fitChoices?.(group);
      q.options.forEach((option,index)=>{
        const optionButton=button('',()=>{
          answers[i]=index;
          draw();
          box.querySelector('.options [aria-pressed="true"]')?.focus({preventScroll:true});
        });
        optionButton.setAttribute('aria-pressed',String(answers[i]===index));
        optionButton.append(el('b','('+(index+1)+')'),math(window.TriggleStudy?.choiceBody?.(option,index)??option));
        group.append(optionButton);
      });
      box.append(group);
      if(state.mode==='learn'&&answers[i]!=null){
        const right=answers[i]===q.key;
        const feedback=el('p',right?t('Correct!','சரியான விடை!'):
          t('Not quite. Correct answer: ','சரியான விடை: '),'g9-test-feedback '+(right?'right':'wrong'));
        feedback.setAttribute('role','status');
        if(!right)feedback.append(math(q.options[q.key]));
        box.append(feedback);
      }
      const nav=el('div','','test-nav');
      const move=delta=>{state.i+=delta;draw(true);};
      const prev=button(t('Previous','முந்தையது'),()=>move(-1));
      prev.disabled=i===0;
      nav.append(prev);
      if(i<list.length-1){
        nav.append(button(answers[i]==null?t('Skip','தவிர்'):t('Next','அடுத்து'),()=>move(1)));
      }else if(answers.includes(null)&&answers.indexOf(null)!==i){
        nav.append(button(t('Revisit unanswered','விடுபட்ட வினாக்கள்'),()=>{
          state.i=answers.indexOf(null);draw(true);
        }));
      }
      box.append(nav,el('p',textUnanswered+' · '+answers.filter(answer=>answer==null).length,'g9-test-blank-count'));
      const end=button(t('End session','பயிற்சியை முடி'),()=>{
        const unanswered=answers.filter(answer=>answer==null).length;
        const dialog=el('dialog');
        dialog.setAttribute('aria-label',t('Submit session?','சமர்ப்பிக்கவா?'));
        dialog.append(el('p',textUnanswered+' · '+unanswered),
          button(t('Continue','தொடர்க'),()=>dialog.close()),
          button(t('Submit and review','சமர்ப்பித்து மீள்பார்க்க'),()=>{
            dialog.close();state.done=true;draw(true);
          },'primary'));
        dialog.onclose=()=>dialog.remove();
        box.append(dialog);
        dialog.showModal();
      },'primary');
      box.append(end);
    }

    function results() {
      const list=currentPool();
      const result=score(list,state.answers);
      const ring=el('div',result.correct+' / '+list.length,'score');
      ring.style.setProperty('--percent',result.percentage+'%');
      ring.setAttribute('aria-label',t('Score','மதிப்பெண்')+': '+result.correct+' / '+list.length);
      ring.append(el('strong',result.percentage+'%'));
      box.append(ring,el('p',textCorrect+' · '+result.correct,'right'),
        el('p',textWrong+' · '+result.wrong,'wrong'),
        el('p',textUnanswered+' · '+result.blank,'blank'),
        button(t('New practice','புதிய பயிற்சி'),()=>{state=null;draw(true)},'primary'),
        button(t('Back to chapter','அத்தியாயத்திற்குத் திரும்பு'),leave),
        el('h3',t('Answer review','விடை மதிப்பாய்வு')));
      list.forEach(({item,prompt,options,key},i)=>{
        const given=state.answers[i];
        const row=el('details');
        row.append(el('summary',(i+1)+'. '+(given==null?textUnanswered:given===key?textCorrect:textWrong),
          given==null?'blank':given===key?'right':'wrong'),math(prompt));
        if(given!=null)row.append(el('p',t('Your answer','உங்கள் விடை')),math(options[given]));
        row.append(el('p',t('Correct answer','சரியான விடை'),'right'),math(options[key]));
        const link=el('a',t('Worked solution','படிப்படியான தீர்வு'));
        link.href='?'+new URLSearchParams({class:9,question:item.id,lang});
        row.append(link);
        box.append(row);
      });
    }
    draw();
  }
  window.TriggleG9Test={question,score,mount,available};
})();
