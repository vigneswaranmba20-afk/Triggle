(() => {
  'use strict';
  const packs=new Map();
  let sequence=0,current,resize,toggles;
  function layout(panel,tools){
    resize?.disconnect();
    toggles?.abort();
    const controller=toggles=new AbortController();
    const {fit}=window.TriggleMathFlow;
    {
      if(controller.signal.aborted||!tools.isConnected)return;
      let last;
      const update=()=>{if(tools.isConnected)fit(panel);else resize.disconnect()};
      resize=new ResizeObserver(()=>{
        const key=panel.clientWidth+'-'+getComputedStyle(document.documentElement).fontSize;
        if(last!==key){last=key;update()}
      });
      resize.observe(panel);
      panel.addEventListener('toggle',update,{capture:true,signal:controller.signal});
      for(const event of ['click','input','change']){
        panel.addEventListener(event,()=>requestAnimationFrame(update),{signal:controller.signal});
      }
      update();
      document.fonts.ready.then(()=>{if(!controller.signal.aborted)update()});
    }
  }
  const el=(tag,cls,text)=>{
    const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;
  };
  function formula(tex,focusable=true){
    const block=el('div','study-equation');
    window.katex.render(tex,block,{displayMode:true,throwOnError:true,strict:'ignore',trust:false});
    if(focusable)block.tabIndex=0;
    return block;
  }
  function prose(text){
    const p=el('p');
    text.split(/[«»]/).forEach((s,i)=>{
      if(i%2){
        const math=el('span');
        const display=s.length>20;
        if(display){math.className='study-equation';math.style.display='block';math.tabIndex=0}
        window.katex.render(s,math,{displayMode:display,trust:false,strict:'ignore'});p.append(math);
      }else p.append(s);
    });
    return p;
  }
  // Short worked contrasts, separate from textbook records and scored choices.
  // The surrounding introduction supplies the topic and its assumptions.
  function enrich(panel,lead,id,t){
    const brief=panel.querySelector('.fusion-concept-brief,.concept-brief')||lead;
    const rule=brief.querySelector('.formula,.study-equation');
    if(rule&&rule.parentElement===brief){
      const group=el('div','study-rule-card');
      rule.before(group);
      let next=rule;
      while(next?.matches('.formula,.study-equation')){
        const following=next.nextElementSibling;group.append(next);next=following;
      }
    }
    const card=brief.querySelector('.study-rule-card,.concept-rule')||brief;
    const sample=(description,tex)=>{
      const block=el('div','study-sample');
      block.append(prose(description),formula(tex));card.append(block);
    };
    const parts=(...terms)=>{
      const list=el('dl','study-parts');
      for(const [title,tex] of terms){
        const term=el('div'),value=el('dd');
        value.append(formula(tex));term.append(el('dt','',title),value);list.append(term);
      }
      card.append(list);
    };
    const contrast=(wrong,right,reason)=>{
      const block=el('div','study-contrast');
      for(const [label,tex] of [[t('Incorrect','தவறு'),wrong],[t('Correct','சரி'),right]]){
        const row=el('div');row.append(el('strong','',label),formula(tex));block.append(row);
      }
      block.append(prose(reason));card.append(block);
    };
    switch(id){
      case 'complex-lab-2':{
        card.prepend(el('strong','',t('Key identity','முக்கிய முற்றொருமை')));
        parts([t('Real part','மெய்ப் பகுதி'),'ac-bd'],[t('Imaginary coefficient','கற்பனை அலகின் கெழு'),'ad+bc']);
        sample(t('Use «i^2=-1» in the last product.','இறுதிப் பெருக்கலில் «i^2=-1» எனப் பயன்படுத்துக.'),'(2+3i)(1-i)=5+i');
        const proof=panel.querySelector('.infinity-panel details');
        if(proof){
          const steps=el('div','study-derivation');
          steps.append(formula('ac+adi+bci+bdi^2'),formula('=ac+adi+bci-bd'),formula('=(ac-bd)+(ad+bc)i'));
          proof.append(steps);
        }
        contrast('(3i)(4i)=12','(3i)(4i)=12i^2=-12',t('The two imaginary units contribute a factor of −1.','இரு கற்பனை அலகுகளின் பெருக்கற்பலன் −1.'));
        break;
      }
      case 'complex-lab-1':
        parts([t('Horizontal','கிடை அச்சு'),'x=3'],[t('Vertical','செங்குத்து அச்சு'),'y=2']);
        sample(t('Add the coordinates separately.','ஆயத்தொலைகளைத் தனித்தனியே கூட்டுக.'),'(3+2i)+(1-i)=4+i');
        break;
      case 'types':
        contrast('n(\\{0\\})=0','n(\\{0\\})=1',t('Zero is a member. The empty set has no members.','பூச்சியம் ஓர் உறுப்பு. வெற்றுக் கணத்தில் உறுப்புகளே இல்லை.'));
        break;
      case 'g10-ch3-discriminant':
        sample(t('For «x^2-4x+4=0», the two roots coincide at «2».','«x^2-4x+4=0» இன் இரு மூலங்களும் «2» ஆகும்.'),'\\Delta=(-4)^2-4(1)(4)=0');
        break;
      case 'lab-0':{
        const label=el('div','study-determinant',t('Determinant','அணிக்கோவை'));
        if(window.TriggleGlyph)label.insertAdjacentHTML('afterbegin',window.TriggleGlyph.icon('determinant'));
        card.append(label);
        sample(t('Subtract the other diagonal product from the main diagonal product.','முதன்மை மூலைவிட்ட உறுப்புகளின் பெருக்கற்பலனிலிருந்து மற்ற மூலைவிட்ட உறுப்புகளின் பெருக்கற்பலனைக் கழிக்கவும்.'),'\\begin{vmatrix}2&3\\\\1&4\\end{vmatrix}=8-3=5');
        break;
      }
      case 'g12-ch4-reciprocal-trig-inverses':
        sample(t('For inverse cotangent, choose the angle in «(0,\\pi)».','தலைகீழ் கோடேன்ஜென்ட் சார்புக்கு «(0,\\pi)» இடைவெளியில் கோணத்தைத் தேர்ந்தெடுக்கவும்.'),'\\cot^{-1}(0)=\\dfrac{\\pi}{2}');
        break;
    }
  }
  let openHelp;
  function decorate(button,icon){
    const svg=window.TriggleGlyph?.icon(icon);
    if(svg)button.insertAdjacentHTML('afterbegin',svg);
  }
  const attempts=new Map();
  function application(panel,topic,lang,t){
    const id=topic.id;
    if(openHelp?.id!==id)openHelp=null;
    const choices=window.InfinityContent?.items.filter(item=>item.concept===id)||[];
    const item=topic.application||choices.at(-1);
    if(!item)return;
    const section=el('section','study-experiment study-apply');
    const saved=attempts.get(id)||{};
    attempts.set(id,saved);
    section.append(el('h3','',t('Try a new situation','புதிய சூழலில் முயல்க')),prose(item.stem[lang]));
    const feedback=el('div','study-observation');
    // Leave the host lesson's status region responsible for its own check.
    feedback.setAttribute('aria-live','polite');
    feedback.setAttribute('aria-atomic','true');
    if(!panel.querySelector('[role=status]'))feedback.setAttribute('role','status');
    const form=el('form','study-actions');
    function evaluate(value){
      const option=item.options?.find(o=>o.id===value);
      const correct=option?value===item.correct:value===item.answer;
      const message=correct?item.solution:option?.feedback||(value===item.trap?item.feedback:item.hint||item.clue||topic.conditions||topic.intro);
      feedback.replaceChildren(el('strong','',correct?t('Correct','சரி'):t('Check your reasoning','காரணத்தைச் சரிபார்க்கவும்')),prose(message[lang]));
      if(id==='types'&&value===0)feedback.replaceChildren(prose(t('The digit 5 is present, so the set cannot be empty.','5 என்ற இலக்கம் உள்ளது. எனவே கணம் வெற்றுக் கணமாகாது.')));
      saved.value=value;
      feedback.dataset.result=correct?'correct':'incorrect';
      if(option)for(const b of form.children){
        b.setAttribute('aria-pressed',String(b.value===value));
        if(b.value===value)b.dataset.result=feedback.dataset.result;
        else delete b.dataset.result;
      }
    }
    if(item.options){
      form.classList.add('study-options');
      for(const option of item.options){
        const b=el('button');
        b.type='button';b.value=option.id;b.setAttribute('aria-pressed','false');
        b.append(formula(option.math,false));
        b.onclick=()=>evaluate(option.id);form.append(b);
      }
    }else{
      const input=el('input');
      input.type='number';input.step='any';input.required=true;
      input.setAttribute('aria-label',t('Your answer','உங்கள் விடை'));
      input.value=saved.raw??'';
      input.oninput=()=>{saved.raw=input.value;delete saved.value;feedback.replaceChildren()};
      const check=el('button','',t('Check','சரிபார்'));
      form.append(input,check);
      form.onsubmit=e=>{e.preventDefault();if(Number.isFinite(input.valueAsNumber))evaluate(input.valueAsNumber)};
    }
    if(saved.value!==undefined)evaluate(saved.value);
    section.append(form,feedback);
    // The committed answer and feedback live outside the disclosure group.
    const steps=[
      [t('Hint','குறிப்பு'),'hint',item.hint||topic.conditions||topic.intro],
      [t('Insight','நுணுக்கம்'),'insight',item.clue||topic.conditions||topic.intro],
      [t('Solution','தீர்வு'),'exercises',item.solution]
    ].filter(([, ,copy])=>copy?.[lang]);
    if(steps.length){
      const row=el('div','study-help-row'),region=el('div','study-help-panel');
      const controls=steps.map(([label,icon,copy],i)=>{
        const toggle=el('button','study-help',label),body=prose(copy[lang]);
        decorate(toggle,icon);
        toggle.type='button';
        toggle.id='help-'+id+'-'+i;
        body.id='study-help-'+id+'-'+i;
        toggle.setAttribute('aria-controls',body.id);
        toggle.onclick=()=>show(body.hidden?i:-1);
        row.append(toggle);region.append(body);
        return {toggle,body};
      });
      function show(active){
        controls.forEach(({toggle,body},i)=>{
          body.hidden=active!==i;
          toggle.setAttribute('aria-expanded',String(!body.hidden));
        });
        openHelp={id,lang,active};
        if(active>=0)window.TriggleMathFlow.fit(region);
      }
      show(openHelp?.id===id&&openHelp.lang===lang?openHelp.active:-1);
      section.append(row,region);
    }
    const bottom=panel.querySelector('.concept-nav-bottom');
    if(bottom)bottom.before(section);else panel.append(section);
  }
  function lesson(panel,header,key,index,ta){
    const token=++sequence;
    current=null;
    if(!/^g(?:9|10|12)-ch\d+$/.test(key)||index<0)return;
    const t=(en,tamil)=>ta?tamil:en,lang=t('en','ta');
    const tools=el('section','study-tools');
    header.after(tools);
    if(!packs.has(key))packs.set(key,fetch('./revision/'+key+'.json').then(r=>{
      if(!r.ok)throw Error(r.status);return r.json();
    }));
    packs.get(key).then(({grade,chapter,topics})=>{
      if(!tools.isConnected||sequence!==token)return;
      const topic=topics[index];
      if(!topic)return;
      const id=topic.id;
      const count=header.querySelector('.concept-counter,.study-lesson-count');
      if(count){
        header.querySelector('.study-position')?.remove();
        const position=el('div','study-position');
        position.setAttribute('aria-hidden','true');
        if(topics.length<=12){
          topics.forEach((_,i)=>position.append(el('i',i===index?'here':i<index?'past':'')));
        }else{
          position.classList.add('long');
          const mark=el('i');mark.style.width=100*(index+1)/topics.length+'%';position.append(mark);
        }
        if(count.matches('.study-lesson-count'))count.after(position);else count.parentElement.after(position);
      }
      const heading=header.querySelector('.sp2-concept-heading');
      if(heading&&topic.section)heading.append(el('small','study-section',t('Textbook § ','பாடநூல் § ')+topic.section));
      const native=panel.querySelector('.study-legacy-scene,.g9a-lab,.statistics-studio,.probability-lesson,.sp2-demo,.lab,.fusion-ch4-explorer,[data-study-scene],.athena');
      const custom=id==='types'||grade===12&&[2,3].includes(chapter);
      const lead=el('div','study-lead');
      lead.id='idea-'+id;
      // Special Series already starts with the same rule and a live example.
      const showSummary=grade!==12&&id!=='g10-ch2-special'&&!panel.querySelector('.g10ch4-studio');
      if(showSummary){
        lead.append(prose(topic.intro[lang]));
        const first=(ta&&topic.rulesTa||topic.rules)[0];
        if(first&&window.katex){
          const existing=panel.querySelector(':scope > .sp2-formula');
          // Keep a single instance of a verbatim rule on the same lesson.
          const same=existing?.querySelectorAll('annotation').length===1&&
            existing.querySelector('annotation').textContent===first&&
            !existing.querySelector('button,a,input,details');
          const rule=same?existing:formula(first);
          if(same)rule.classList.add('study-equation');
          lead.append(rule);
        }
      }
      if(topic.conditions)lead.append(prose(topic.conditions[lang]));
      // Keep the first example and its controls together. Further results use
      // the existing lesson markup and deep links below the worked example.
      const further=el('div','study-lead');
      for(const target of [lead,further]){
        const ideas=topic.ideas?.filter(item=>!!item.supplement===(target===further));
        if(!ideas?.length)continue;
        const nav=el('nav','study-actions');
        for(const item of ideas){
          const a=el('a','',item.title[lang]);a.href='#idea-'+item.id;
          if(grade===12){
            const deep=new URL(location.href);deep.searchParams.set('idea',item.id);a.href=deep.href;
          }
          a.onclick=e=>{
            e.preventDefault();const url=new URL(location.href);
            if(grade===12)url.searchParams.set('idea',item.id);else url.hash=a.hash;
            history.pushState(history.state,'',url);document.getElementById('idea-'+item.id)?.scrollIntoView();
          };
          nav.append(a,document.createTextNode(' · '));
        }
        target.append(nav);
        for(const item of ideas){
          const section=el('section');section.id='idea-'+item.id;
          section.append(el('strong','',item.title[lang]),prose(item.text[lang]));
          if(item.tex)section.append(formula(item.tex));
          if(item.explore){
            const go=el('button','',t('Explore ','ஆராய்க · ')+item.title[lang]);
            go.onclick=()=>change(true,true,item.id);section.append(go);
          }
          target.append(section);
        }
      }
      const link=el('a','',t('Formulas & Revision →','சூத்திரங்களும் மீள்பார்வையும் →'));
      link.href='./revision/index.html?grade='+grade+'&chapter='+chapter+'&lang='+lang+'#'+id;
      if(further.childElementCount){
        const next=panel.querySelector('.concept-nav-bottom');
        if(next)next.before(further);else panel.append(further);
      }
      enrich(panel,lead,id,t);
      application(panel,topic,lang,t);
      const bottom=panel.querySelector('.concept-nav-bottom');
      if(bottom)bottom.before(link);else panel.append(link);
      link.className='revision-entry';
      // These studios open with the definition. Keep each summary beside its
      // worked result so controls and the first representation stay together.
      const result=panel.querySelector('[data-stats-result],.probability-result');
      if(result)result.after(lead);
      else if(native&&(id==='g9-ch3-what-is-polynomial'||id==='g10-ch2-special'))native.after(lead);
      else if(lead.childElementCount)tools.append(lead);
      layout(panel,tools);
      if(!native&&!custom)return;
      tools.dataset.topic=id;
      const tabs=el('div','study-tabs'),lab=el('section','study-experiment');
      tabs.setAttribute('role','tablist');
      tabs.setAttribute('aria-label',topic.title[lang]);
      const buttons=[t('Concepts','கருத்துகள்'),t('Explore','ஆராய்க')].map((label,i)=>{
        const b=el('button','',label);b.type='button';b.setAttribute('role','tab');
        decorate(b,i?'explore':'concept');
        b.onclick=()=>change(!!i,true);
        b.onkeydown=e=>{
          if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
            e.preventDefault();change(e.key==='End'||(e.key!=='Home'&&!i),true);
          }
        };
        tabs.append(b);return b;
      });
      tools.prepend(tabs);
      lab.hidden=true;tools.after(lab);
      const back=el('button','study-return',t('← Return to explanation','← விளக்கத்திற்குத் திரும்புக'));
      back.onclick=()=>change(false,true);
      const slot=el('div','study-model');
      lab.append(slot,back);
      let active=false,origin,marker,hidden=[],model,selection;
      const page=location.pathname+location.hash.split('#idea-')[0]+key+index;
      const requested=()=>new URL(location.href).searchParams.get('explore');
      const matches=x=>x===id||topic.ideas?.some(i=>i.explore&&i.id===x);
      function change(explore,push,part){
        const target=part||selection||id;
        if(push&&active!==explore){
          const u=new URL(location.href);
          if(explore)u.searchParams.set('explore',target);else u.searchParams.delete('explore');
          history.pushState({...history.state,study:page},'',u);
        }
        buttons.forEach((b,i)=>{b.tabIndex=i===+explore?0:-1;b.setAttribute('aria-selected',String(i===+explore))});
        if(active===explore){if(push)buttons[+active].focus();return;}
        active=explore;
        if(explore){
          selection=target;
          const scrolls=[document.scrollingElement,...document.querySelectorAll('.workspace,.lesson-container')];
          origin=scrolls.map(n=>[n,n.scrollTop]);
          hidden=[...panel.children].filter(n=>![header,tools,lab].includes(n)&&!n.matches('.concept-nav-bottom'));
          hidden.forEach(n=>n.classList.add('study-away'));
          lead.hidden=true;lab.hidden=false;
          if(custom){
            if(!model)model=import(new URL('./revision/explore.mjs',document.baseURI).href).catch(()=>null);
            model.then(mod=>{
              if(!mod){slot.textContent=t('The lab could not load.','ஆய்வகத்தை ஏற்ற இயலவில்லை.');return}
              if(active&&lab.isConnected)mod.mount(slot,{id,chapter,index,part:selection,t,el,formula,lang});
            });
          }else{
            marker=document.createComment('lesson scene');
            native.before(marker);native.classList.remove('study-away');
            slot.append(native);
          }
          tabs.scrollIntoView({block:'start'});
        }else{
          marker?.replaceWith(native);
          hidden.forEach(n=>n.classList.remove('study-away'));
          lead.hidden=false;lab.hidden=true;
          for(const [node,y] of origin||[])node.scrollTop=y;
        }
        buttons[+active].focus({preventScroll:true});
      }
      current={tools,restore(){
        const x=requested();
        // The main reader retains its hidden chapter while a linked exercise
        // is on screen. Only intercept history inside the visible lesson.
        if(!tools.isConnected||!tools.getClientRects().length||panel.closest('[data-view="index"]'))return false;
        const url=new URL(location.href);
        if(grade===12?topic.route!==url.hash:!topic.route.split('?')[1].split('&').every(kv=>{
          const [k,v]=kv.split('=');return url.searchParams.get(k)===v;
        }))return false;
        change(!!matches(x),false,x);
        if(!matches(x)){
          const idea=grade===12?url.searchParams.get('idea'):url.hash.startsWith('#idea-')&&url.hash.slice(6);
          if(idea)document.getElementById('idea-'+idea)?.scrollIntoView();
        }
        return true;
      }};
      current.restore();
    }).catch(error=>{packs.delete(key);console.warn('Study extension unavailable',error)});
  }
  window.TriggleStudy={lesson,restore:()=>current?.restore()};
})();
