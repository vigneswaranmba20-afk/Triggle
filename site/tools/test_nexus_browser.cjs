'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require('playwright');
const {server, launchOptions} = require('./dashboard_test_support.cjs');

const routes = [
  ['g9-midpoint','/site/index.html?class=9&chapter=g9-ch5&section=concepts&concept=3',[[-3,1],[3,3],[0,2]]],
  ['g9-trisection','/site/index.html?class=9&chapter=g9-ch5&section=concepts&concept=4',[[-3,-1],[3,2],[-1,0]]],
  ['g9-right-triangle','/site/index.html?class=9&chapter=g9-ch6&section=concepts&concept=0',[[0,0],[4,3],[4,0]]],
  ['g10-enlargement','/site/index.html?class=10&chapter=g10-ch4&section=concepts&concept=3',[[-2,1],[-4,2]]],
  ['g10-slope','/site/index.html?class=10&chapter=g10-ch5&section=concepts&concept=4',[[-2,-1],[2,2],[2,-1]]],
  ['g12-argand-addition','/site/g12-preview/#complex-lab-1',[[0,2],[-1,2],[-1,4]]],
  ['g12-quarter-turn','/site/g12-preview/#complex-lab-0',[[2,1],[-1,2]]],
  ['g12-conjugation','/site/g12-preview/#complex-lab-3',[[-2,3],[-2,-3]]]
];

async function plotAt(graph, [x,y]) {
  await graph.scrollIntoViewIfNeeded();
  return graph.evaluate((svg,[x,y]) => {
    const point = new DOMPoint(160+16*x,160-16*y).matrixTransform(svg.getScreenCTM());
    return [point.x,point.y];
  },[x,y]);
}

async function open(page, base, route, lang) {
  const url = new URL(route,base);
  if (route.includes('g12-preview')) url.searchParams.set('lang',lang);
  await page.goto(url.href);
  if (!route.includes('g12-preview')) {
    const button = page.locator(lang === 'ta' ? '#langTa' : '#langEn');
    await button.click();
  }
}

async function enter(card,[x,y]) {
  const form = card.locator('form');
  await form.locator('input:visible').nth(0).fill(String(x));
  await form.locator('input:visible').nth(1).fill(String(y));
  await form.locator('input:visible').nth(1).press('Enter');
}

async function touchDrag(page,start,end) {
  const cdp = await page.context().newCDPSession(page);
  const event = (type,points) => cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y])=>({x,y}))});
  try {
    await event('touchStart',[start]);
    await event('touchMove',[[(start[0]+end[0])/2,(start[1]+end[1])/2]]);
    await event('touchMove',[end]);
    await event('touchEnd',[]);
  } finally {
    await cdp.detach();
  }
}

async function verifyActivity(page, base, lang, [id,route,target], width) {
  await open(page,base,route,lang);
  const card = page.locator('[data-nexus-activity="'+id+'"]');
  await card.waitFor();
  const graph = card.locator('.nexus-plane');
  assert.equal(await card.getAttribute('data-stage'),'construct');
  assert.equal(await graph.locator('.nexus-mark[visibility="visible"]').count(),0);
  assert.equal(await card.locator('.nexus-result').isVisible(),false);
  if (lang === 'ta') assert.match(await card.locator('.nexus-prompt').innerText(),/[஀-௿]/);
  const idName = id.replace(/^g\d+-/,'');
  if (process.env.NEXUS_SCREENSHOTS && width === 390 && lang === 'en') {
    await card.screenshot({path:path.join(process.env.NEXUS_SCREENSHOTS,idName+'-after.png')});
  }
  if (id === 'g12-argand-addition') {
    const wrong = await plotAt(graph,[1,1]);
    await page.touchscreen.tap(...wrong);
    assert.match(await card.locator('[role=status]').innerText(),/\(1, 1\)/);
    const hint = card.getByRole('button',{name:lang === 'ta' ? 'குறிப்பு' : 'Hint',exact:true});
    await hint.tap();
    const first = await card.locator('[role=status]').innerText();
    await hint.tap();
    assert.notEqual(await card.locator('[role=status]').innerText(),first);
  }
  for (const [index,point] of target.entries()) {
    if (index === target.length-1) {
      assert.equal(await card.getAttribute('data-stage'),'predict');
      assert.equal(await card.locator('.nexus-result').isVisible(),false);
      await card.locator('summary').tap();
      await enter(card,point);
    } else {
      await page.touchscreen.tap(...await plotAt(graph,point));
    }
  }
  assert.equal(await card.getAttribute('data-stage'),'discover');
  assert(await card.locator('.nexus-result .katex').count());
  assert.equal(await graph.locator('.nexus-mark[visibility="visible"]').count(),target.length);
  if (process.env.NEXUS_SCREENSHOTS && id === 'g12-argand-addition' && width === 390 && lang === 'en') {
    await card.screenshot({path:path.join(process.env.NEXUS_SCREENSHOTS,'argand-addition-discover.png')});
  }
  const result = card.locator('.nexus-result');
  if (id === 'g12-argand-addition') assert.match(await result.innerText(),/\(−?\s*-?1, 4\)/);
  await card.getByRole('button',{name:lang === 'ta' ? 'ஆராய்க' : 'Explore',exact:true}).tap();
  assert.equal(await card.getAttribute('data-stage'),'explore');
  const handles = card.locator('.nexus-hit:visible');
  assert.equal(await handles.count(),target.length-1);
  const end = await plotAt(graph,[-4,-3]);
  const start = await plotAt(graph,target[0]);
  const beforeScroll = await page.evaluate(() => scrollY);
  if (width === 360) {
    await page.mouse.move(...start);
    await page.mouse.down();
    await page.mouse.move(...end,{steps:5});
    await page.mouse.up();
  } else {
    await touchDrag(page,start,end);
  }
  assert.match(await result.innerText(),/\(-4, -3\)/,id+' drag');
  assert.equal(await page.evaluate(() => scrollY),beforeScroll);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1),id+' overflow');
  if (id === 'g12-argand-addition') {
    // Cancellation and overlapping inputs via the same precise alternative used with a keyboard.
    if (!await card.locator('details').evaluate(node => node.open)) await card.locator('summary').tap();
    const fields = card.locator('input:visible');
    await fields.nth(2).fill('4');
    await fields.nth(3).fill('3');
    assert.match(await result.innerText(),/z₁ \+ z₂ \(0, 0\)/);
  }
  await card.getByRole('button',{name:lang === 'ta' ? 'மீண்டும் தொடங்குக' : 'Restart',exact:true}).press('Enter');
  await card.getByRole('button',{name:lang === 'ta' ? 'நீங்களே குறிக்கவும்' : 'Plot yourself',exact:true}).tap();
  assert.equal(await card.getAttribute('data-stage'),'construct',id+' reset');
  await card.getByRole('button',{name:lang === 'ta' ? 'விளக்கத்தைக் காண்க' : 'Show explanation',exact:true}).tap();
  assert.equal(await card.getAttribute('data-stage'),'discover');
  await page.reload();
  await card.waitFor();
  assert.equal(await card.getAttribute('data-stage'),'discover',id+' progress');
}

async function verifyInfinity(page,base,lang) {
  const cases = [
    ['g12-ch3-vieta-transformations',0,[-6,6,-12,12],[0,0],2],
    ['g12-ch3-polynomial-intersections',0,[-3.5,3.5,-4.5,8],[2.75,-2],-2],
    ['g12-ch3-higher-degree-equations',0,[-4,4,-16,22],[-2,0],-2],
    ['g12-ch4-principal-inverse-branches',0,[-2,2,-2,2],[-1,-Math.PI/2],-1],
    ['g12-ch5-circle-tangent-normal',0,[-4,4,-4,4],[0,3],90],
    ['g12-ch7-secant-to-tangent',0,[-.5,2.5,-.5,5],[1,1],0],
    ['g12-ch7-extrema-and-curve-sketching',0,[-2.5,2.5,-6,6],[-1,2],-1,true],
    ['g12-ch8-partial-derivative-slices',0,[-2,2,-4,4],[1,-2],-2],
    ['g12-ch9-signed-area-and-definite-integral',0,[-2,2,-2,2],[2,2],2],
    ['g12-ch9-area-between-curves-and-volume',0,[-1,5,-3,3],[4,-2],-2,true],
    ['g12-ch10-differential-equation-families',0,[-2,2,-3,6],[0,-2],-2],
    ['g12-ch11-density-and-cumulative-probability',1,[-1,5,0,.6],[4,.25],4]
  ];
  for (const [id,index,domain,target,value,additional] of cases) {
    await page.goto(base+'/site/g12-preview/?lang='+lang+'#concept/'+id);
    const scene = page.locator(additional ? '.infinity-spatial-details' : 'main');
    if (additional) await scene.locator('summary').tap();
    const handle = scene.locator('[data-nexus-parameter="'+index+'"]').first();
    await handle.scrollIntoViewIfNeeded();
    const [start,end] = await handle.evaluate((node,{domain,target}) => {
      const [x0,x1,y0,y1] = domain;
      const [x,y] = target;
      const rect = node.getBoundingClientRect();
      const matrix = node.parentElement.querySelector('svg').getScreenCTM();
      const p = new DOMPoint(26+292*(x-x0)/(x1-x0),22+292*(y1-y)/(y1-y0)).matrixTransform(matrix);
      return [[rect.left+rect.width/2,rect.top+rect.height/2],[p.x,p.y]];
    },{domain,target});
    await touchDrag(page,start,end);
    const range = scene.locator('.study-workspace input[type=range]').nth(index);
    assert.equal(Number(await range.inputValue()),value,id+' '+lang);
    assert.equal(await scene.locator('.katex-error').count(),0,id+' '+lang);
  }
}

async function main() {
  const root = process.argv[2];
  assert(root,'Pass a staged release root containing site/index.html and site/g12-preview/.');
  if (process.env.NEXUS_SCREENSHOTS) await fs.mkdir(process.env.NEXUS_SCREENSHOTS,{recursive:true});
  const app = await server(root);
  const browser = await chromium.launch(launchOptions());
  try {
    for (const width of [320,360,390,412]) {
      for (const lang of ['en','ta']) {
        const context = await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        for (const spec of routes) await verifyActivity(page,app.base,lang,spec,width);
        console.log('PASS NEXUS construction routes',width,lang);
        assert.deepEqual(errors,[],lang+' '+width);
        await context.close();
      }
    }
    const context = await browser.newContext({viewport:{width:390,height:840},isMobile:true,hasTouch:true});
    const page = await context.newPage();
    await page.goto(app.base+'/site/g12-preview/');
    await page.waitForFunction(() => !!window.InfinityContent?.lessons);
    for (const lang of ['en','ta']) await verifyInfinity(page,app.base,lang);
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.goto(app.base+'/site/g12-preview/#complex-lab-1');
    await page.reload();
    await page.locator('[data-nexus-activity="g12-argand-addition"]').waitFor();
    await context.close();
    const offline = await browser.newContext({viewport:{width:320,height:780},isMobile:true,hasTouch:true});
    const lesson = await offline.newPage();
    const spec = routes[0];
    await open(lesson,app.base,spec[1],'ta');
    const card = lesson.locator('[data-nexus-activity="'+spec[0]+'"]');
    await card.waitFor();
    await lesson.addStyleTag({content:'html { font-size: 200% !important; }'});
    assert(await card.evaluate(node => node.scrollWidth <= node.clientWidth+1),'Tamil authoring card reflow at 200%');
    await lesson.waitForFunction(() => !!navigator.serviceWorker.controller);
    await offline.setOffline(true);
    await lesson.reload();
    await card.waitFor();
    assert.equal(await card.getAttribute('data-stage'),'construct');
    await offline.close();
    console.log('PASS NEXUS eight activities, 12 Infinity scenes, 320/360/390/412 CSS pixels, EN/TA and offline Class 12');
  } finally {
    await browser.close();
    await app.close();
  }
}
main().catch(error => { console.error(error); process.exitCode=1; });
