'use strict';
const assert=require('node:assert/strict');

function validate(chapters,rows){
  assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
  const counts=[];
  for(const r of rows){
    const record=chapters.get(r.chapter)?.[r.id];
    if(r.status!=='candidate'){
      assert(!record && (r.reason || r.type==='practice'),r.id);
      continue;
    }
    assert(r.bilingual && record && r.recordSha256,r.id);
    const {rubric,stages,choice}=record;
    assert.equal(rubric.scheme,'VER-9.1');
    assert.equal(rubric.origin,'suggested');
    assert(!record.historicalMarks);
    assert.equal(rubric.total,stages.reduce((sum,s)=>sum+s.marks,0),r.id);
    const indexes=stages.flatMap(s=>s.indexes);
    assert.deepEqual(indexes,indexes.map((_,i)=>i),r.id);
    const parts=stages.flatMap(s=>s.parts||[]);
    assert.equal(new Set(parts.map(p=>p.id)).size,parts.length,r.id);
    if(r.tasks?.length>1)assert.deepEqual(parts.map(p=>p.id),r.tasks.map(t=>t.split('/').pop()),r.id);
    if(!parts.length)assert([1,2,3,5].includes(rubric.total),r.id);
    for(const stage of stages){
      assert(stage.indexes.length && stage.title.en && stage.title.ta && Number.isInteger(stage.marks)&&stage.marks>0,r.id);
      if(stage.parts){
        assert(stage.parts.every(p=>p.id&&[1,2,3,5].includes(p.marks)),r.id);
        assert.equal(stage.parts.reduce((sum,p)=>sum+p.marks,0),stage.marks,r.id);
      }
    }
    assert.equal(Number.isInteger(choice),r.type==='mcq',r.id);
    if(r.type==='mcq'){
      assert(choice>=0&&choice<4&&rubric.total===1,r.id);
      counts[r.chapter-1]=(counts[r.chapter-1]||0)+1;
    }
  }
  assert.deepEqual(counts,[19,20,27,20,20,8,9,10,10]);
}

async function tests(page,base,chapters){
  // The Zen setup replaces the old eight-link test directory. Keep strict
  // nine-chapter, bilingual, question-count and marking coverage.
  for(let i=1;i<=9;i++){
    const n=Object.values(chapters.get(i)).filter(r=>Number.isInteger(r.choice)).length;
    for(const lang of ['en','ta']){
      await page.goto(base+'index.html?class=9&chapter=g9-ch'+i+'&section=quizzes&lang='+lang);
      const box=page.locator('.g9-test');
      await box.waitFor({timeout:8000});
      const expectedLengths=[5,10,15].filter(count=>count<n).length+1;
      assert.equal(await box.locator('.g9-study-grid input[type=radio]').count(),2*expectedLengths,
        'One accessible Learn/Exam radio for each count '+i+' '+lang);
      assert.equal(await page.evaluate(i=>window.TriggleG9Test.available[i-1],i),n);
      assert((await box.locator('.g9-test-available').innerText()).includes(String(n)),
        'MCQ pool '+i+' '+lang);
      assert.equal(await box.locator('.g9-test-start').isEnabled(),true);
      assert.equal(await box.locator('details a').count(),0,
        'Grade 12-style setup removes the outdated redundant test directory');
    }
  }
  // Chapter 9 has exactly ten source MCQs; exercise these unchanged keys.
  await page.goto(base+'index.html?class=9&chapter=g9-ch9&section=quizzes&lang=en');
  const box=page.locator('.g9-test');
  await box.waitFor({timeout:8000});
  const pick=index=>box.locator('.options button').nth(index).click();
  const next=()=>box.locator('.test-nav button').last().click();
  const end=()=>box.locator(':scope > button.primary').click();
  const submit=async()=>{await end();await box.locator('dialog .primary').click();};
  const startExam=async()=>{
    if(await box.locator('.g9-test-start').count()===0)
      await box.getByRole('button',{name:'New practice'}).click();
    await box.locator('.g9-study-grid input[aria-label^="Exam · 10"]').check({force:true});
    await box.locator('.g9-test-start').click();
    assert.equal(await box.locator('.g9-test-position').count(),1);
  };
  await startExam();
  await pick(0);
  await next();
  await next();
  await page.locator('#langTa').click();
  await page.reload();
  assert((await box.innerText()).includes('3 / 10'),'Resume same question after Tamil switch and reload');
  await page.locator('#langEn').click();
  await box.locator('.test-nav button').first().click();
  await box.locator('.test-nav button').first().click();
  assert.deepEqual(await box.locator('.options button b').allInnerTexts(),['(1)','(2)','(3)','(4)']);
  assert.equal(await box.locator('.options button[aria-pressed=true] b').innerText(),'(1)');
  assert.equal(await box.locator('.options button').first().getAttribute('aria-pressed'),'true');
  await pick(1);
  assert.equal(await box.locator('.options [aria-pressed=true]').count(),1);
  assert.equal(await box.locator('.g9-test-feedback').count(),0,'Exam never leaks answers');
  await end();
  await box.locator('dialog button').first().click();
  await submit();
  assert.equal(await box.locator('summary.blank').count(),9);
  await startExam();
  await submit();
  assert.equal(await box.locator('summary.blank').count(),10);
  assert.equal(await box.locator('.score strong').innerText(),'0%');
  for(const correct of [true,false]){
    await startExam();
    for(let i=1;i<=10;i++){
      const key=chapters.get(9)['g9-ch9-ex9.3-q'+i].choice;
      await pick(correct?key:(key+1)%4);
      if(i<10)await next();
    }
    assert.equal(await box.locator('.score').count(),0);
    assert.equal(await box.locator('.g9-test-feedback').count(),0);
    await submit();
    assert.equal(await box.locator(correct?'summary.right':'summary.wrong').count(),10);
    assert.equal(await box.locator('.score strong').innerText(),correct?'100%':'0%');
    assert.equal(await box.locator('.blank').first().innerText().then(t=>t.includes('0')),true);
  }
  // New Learn mode gives feedback immediately in Tamil while retaining canonical keys.
  await page.locator('#langTa').click();
  await box.getByRole('button',{name:'புதிய பயிற்சி'}).click();
  await box.locator('.g9-study-grid input[aria-label^="கற்றல் · 5"]').check({force:true});
  await box.locator('.g9-test-start').click();
  await pick(0);
  assert.equal(await box.locator('.g9-test-feedback').count(),1,'Learn gives immediate feedback');
  assert.equal(await box.locator('.g9-test-position').count(),1);
  await submit();
  await box.getByRole('button',{name:'அத்தியாயத்திற்குத் திரும்பு'}).click();
  await page.locator('button[data-hub-section=quizzes]').waitFor();
}

module.exports={validate,tests};
