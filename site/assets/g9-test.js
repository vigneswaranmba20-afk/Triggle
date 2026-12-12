// Single-answer textbook tests. Keep practice feedback on the concept routes.
(() => {
  'use strict';
  // Checked against each chapter's loaded records in g9_assessment_checks.
  // The student bundle only downloads one chapter at a time.
  const available=[19,20,27,20,20,8,9,10,10];
  function question(item, lang) {
    const key = window['TriggleG9SocratesChapter'+item.chapter]?.[item.id]?.choice;
    if (!Number.isInteger(key)) return null;
    const raw = item.q[lang];
    const split = raw.match(/^([\s\S]*?)\(1\)([\s\S]*?)\(2\)([\s\S]*?)\(3\)([\s\S]*?)\(4\)([\s\S]*)$/);
    const prompt = split ? split[1].trim() : item.questionMath?.[lang] || raw;
    const options = item.choices?.map(c=>c[lang]) || split?.slice(2).map(x=>x.trim());
    if (!prompt || options?.length!==4 || !options.every(Boolean) || !options[key]) return null;
    return {item, prompt, options, key};
  }
  function score(pool, answers) {
    const correct = pool.filter(({key},i)=>answers[i]===key).length;
    const blank = pool.filter((_,i)=>answers[i]==null).length;
    return {correct, blank, wrong:pool.length-correct-blank,
      percentage:pool.length ? Math.round(100*correct/pool.length) : 0};
  }
  function mount(host, pool, lang, chapter, exit) {
    const t=(en,ta)=>lang==='ta'?ta:en;
    const n=pool.length;
    if (!n) return;
    const storage='origami9.v1.'+chapter.id;
    const signature=pool.map(q=>q.item.id+'@'+q.key).join(',');
    let state;
    try { state=JSON.parse(sessionStorage.getItem(storage)); } catch {}
    const fresh=()=>({signature, i:0, answers:Array(n).fill(null), done:false});
    if (state?.signature!==signature || !Number.isInteger(state.i) || !pool[state.i] ||
        !Array.isArray(state.answers) || state.answers.length!==n ||
        !state.answers.every(a=>a===null || [0,1,2,3].includes(a))) state=null;
    const el=(tag,text='',cls='')=>{
      const e=document.createElement(tag);
      e.textContent=text;
      e.className=cls;
      return e;
    };
    const math=value=>{
      const e=el('span');
      e.innerHTML=window.TriggleNotation.render(value);
      return e;
    };
    const button=(label,action,cls='')=>{
      const e=el('button',label,cls);
      e.type='button';
      e.onclick=action;
      return e;
    };
    const box=el('section','','g9-test');
    host.append(box);
    const start=()=>{state=fresh();draw(true)};
    const leave=()=>{
      try {sessionStorage.removeItem(storage)} catch {}
      state=null;
      exit();
    };
    function draw(focus=false) {
      if (state) try { sessionStorage.setItem(storage,JSON.stringify(state)) } catch {}
      box.toggleAttribute('data-active',!!state);
      box.replaceChildren();
      const title=el('h2',chapter.title[lang]);
      title.tabIndex=-1;
      box.append(title);
      if (!state) {
        box.append(el('p',t('Textbook MCQs','பாடநூல் பலவுள் தெரிவு வினாக்கள்')+' · '+n),
          el('p',t('One practice mark each. No negative marks. Submit to see answers.',
            'ஒவ்வொரு வினாவுக்கும் ஒரு பயிற்சி மதிப்பெண். தவறான விடைக்கு மதிப்பெண் குறையாது. சமர்ப்பித்த பின் விடைகளைக் காணலாம்.')),
          button(t('Start test','தேர்வைத் தொடங்கு'),start,'primary'));
        const directory=el('details');
        directory.append(el('summary',t('All MCQ tests','அனைத்துத் தேர்வுகளும்')));
        const chapters=window.TRIGGLE_CURRICULUM.grades.find(g=>Number(g.grade)===9).chapters;
        for(const entry of chapters){
          const count=available[entry.number-1];
          if(!count || entry.id===chapter.id)continue;
          const link=el('a',entry.number+'. '+entry.title[lang]+' · '+count);
          link.href='?'+new URLSearchParams({class:9,chapter:entry.id,section:'quizzes',lang});
          directory.append(link);
        }
        box.append(directory);
      } else if (state.done) results();
      else exam();
      window.TriggleNotation.prepare(box);
      if (focus) { title.focus({preventScroll:true}); box.scrollIntoView({block:'start'}); }
    }
    const unanswered=t('Unanswered','விடையளிக்காதவை');
    const correct=t('Correct','சரி');
    const wrong=t('Incorrect','தவறு');
    function exam() {
      const {i,answers}=state;
      const q=pool[i];
      const position=el('p',t('Question ','வினா ')+(i+1)+' / '+n);
      const progress=el('progress');
      progress.max=n;
      progress.value=i+1;
      progress.setAttribute('aria-label',position.textContent);
      box.append(position,progress,math(q.prompt));
      if(q.item.figureSrc){
        const img=el('img');
        img.src=lang==='ta'&&q.item.figureSrcTa||q.item.figureSrc;
        img.alt=q.item.figureAlt?.[lang]||t('Question figure','வினாப் படம்');
        box.append(img);
      }
      const group=el('div','','options');
      group.setAttribute('role','group');
      group.setAttribute('aria-label',t('Choose one','ஒன்றைத் தேர்ந்தெடு'));
      q.options.forEach((option,index)=>{
        const b=button('',()=>{
          answers[i]=index;
          draw();
          box.querySelector('[aria-pressed=true]').focus({preventScroll:true});
        });
        b.setAttribute('aria-pressed',String(answers[i]===index));
        b.append(el('b','ABCD'[index]),math(option));
        group.append(b);
      });
      const nav=el('div','','test-nav');
      const move=d=>{state.i+=d;draw(true)};
      const prev=button(t('Previous','முந்தையது'),()=>move(-1));
      prev.disabled=i===0;
      nav.append(prev);
      if(i<n-1) nav.append(button(answers[i]==null?t('Skip','தவிர்'):t('Next','அடுத்து'),()=>move(1)));
      else if(answers.includes(null)&&answers.indexOf(null)!==i)
        nav.append(button(t('Revisit','மீண்டும் காண்க'),()=>{state.i=answers.indexOf(null);draw(true)}));
      const blank=answers.filter(a=>a==null).length;
      const submit=button(t('End test','தேர்வை முடி'),()=>{
        const dialog=el('dialog');
        dialog.setAttribute('aria-label',t('Submit test?','சமர்ப்பிக்கவா?'));
        dialog.append(el('p',unanswered+' · '+blank),
          button(t('Continue','தொடர்க'),()=>dialog.close()),
          button(t('Submit','சமர்ப்பி'),()=>{dialog.close();state.done=true;draw(true)},'primary'));
        dialog.onclose=()=>dialog.remove();
        box.append(dialog);
        dialog.showModal();
      },'primary');
      box.append(group,nav,el('p',unanswered+' · '+blank),submit);
    }
    function results(){
      const s=score(pool,state.answers);
      const ring=el('div',s.correct+' / '+n,'score');
      ring.style.setProperty('--percent',s.percentage+'%');
      ring.append(el('strong',s.percentage+'%'));
      box.append(ring,el('p',correct+' · '+s.correct,'right'),el('p',wrong+' · '+s.wrong,'wrong'),
        el('p',unanswered+' · '+s.blank,'blank'),button(t('Retry','மீண்டும் முயல்க'),start,'primary'),
        button(t('Exit','வெளியேறு'),leave),el('h3',t('Answer review','விடை மதிப்பாய்வு')));
      pool.forEach(({item,prompt,options,key},i)=>{
        const a=state.answers[i];
        const row=el('details');
        row.append(el('summary',(i+1)+'. '+(a==null?unanswered:a===key?correct:wrong),
          a==null?'blank':a===key?'right':'wrong'),math(prompt));
        if(a!=null) row.append(el('p',t('Your answer','உங்கள் விடை')),math(options[a]));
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
