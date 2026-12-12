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
  for(let i=1;i<=9;i++){
    const n=Object.values(chapters.get(i)).filter(r=>Number.isInteger(r.choice)).length;
    for(const lang of ['en','ta']){
      await page.goto(base+'index.html?class=9&chapter=g9-ch'+i+'&section=quizzes&lang='+lang);
      const box=page.locator('.g9-test');
      await box.waitFor({timeout:8000});
      assert.equal(await box.locator('details a').count(),8);
      assert.equal(await page.evaluate(i=>window.TriggleG9Test.available[i-1],i),n);
      assert((await box.innerText()).includes('· '+n),'pool '+i+' '+lang);
    }
  }
  const box=page.locator('.g9-test');
  const pick=index=>box.locator('.options button').nth(index).click();
  const next=()=>box.locator('.test-nav button').last().click();
  const end=()=>box.locator(':scope > button.primary').click();
  const submit=async()=>{await end();await box.locator('dialog .primary').click()};
  const retry=()=>box.locator('button.primary').click();
  await retry();
  await pick(0);
  await next();
  await next();
  await page.locator('#langEn').click();
  await page.reload();
  assert((await box.innerText()).includes('3 / 10'));
  await box.locator('.test-nav button').first().click();
  await box.locator('.test-nav button').first().click();
  assert.equal(await box.locator('[aria-pressed=true]').innerText().then(x=>x[0]),'A');
  await pick(1);
  assert.equal(await box.locator('[aria-pressed=true]').count(),1);
  assert.equal(await box.locator('.right,.wrong,.score').count(),0);
  await end();
  await box.locator('dialog button').first().click();
  await submit();
  assert.equal(await box.locator('summary.blank').count(),9);
  await retry();
  await submit();
  assert.equal(await box.locator('summary.blank').count(),10);
  assert.equal(await box.locator('.score strong').innerText(),'0%');
  for(const correct of [true,false]){
    await retry();
    for(let i=1;i<=10;i++){
      const key=chapters.get(9)['g9-ch9-ex9.3-q'+i].choice;
      await pick(correct?key:(key+1)%4);
      if(i<10)await next();
    }
    assert.equal(await box.locator('.score').count(),0);
    await submit();
    assert.equal(await box.locator(correct?'summary.right':'summary.wrong').count(),10);
    assert.equal(await box.locator('.score strong').innerText(),correct?'100%':'0%');
  }
  await box.locator('button').last().click();
  await page.locator('button[data-hub-section=quizzes]').waitFor();
}
module.exports={validate,tests};
