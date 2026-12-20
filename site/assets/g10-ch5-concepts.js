/* VER Triggle | Grade 10 Chapter 5 Coordinate Geometry — Interactive Concept Studio Labs.
 * Self-contained, offline, bilingual (EN + TA draft), zero external assets or tracking.
 * Interactive Cartesian coordinate planes with smooth pointer dragging, snap-to-grid precision, and keyboard controls. */
(()=>{'use strict';
  const SVG_NS='http://www.w3.org/2000/svg';
  const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;};
  const svgEl=(tag,attrs={},txt)=>{
    const n=document.createElementNS(SVG_NS,tag);
    for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));
    if(txt!=null)n.textContent=txt;
    return n;
  };
  const fmt=(v,d=2)=>Number.isFinite(v)?(Math.abs(v)<1e-9?'0':Number(v.toFixed(d)).toString()):'—';
  const sgnNum=(v,d=2)=>{
    if(!Number.isFinite(v))return '—';
    const n=Math.abs(v)<1e-9?0:Number(v.toFixed(d));
    return n<0?`-${Math.abs(n)}`:`${n}`;
  };
  const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b){const t=a%b;a=b;b=t;}return a||1;};
  const fracTex=(num,den)=>{
    if(!Number.isFinite(num)||!Number.isFinite(den)||den===0)return '\\text{undef}';
    if(num===0)return '0';
    const sign=(num<0)!==(den<0)?'-':'';
    const g=gcd(num,den),n=Math.abs(Math.round(num))/g,d=Math.abs(Math.round(den))/g;
    return d===1?`${sign}${n}`:`${sign}\\dfrac{${n}}{${d}}`;
  };
  const term=(coef,sym,first=false)=>{
    const n=Number(coef.toFixed(2));
    if(Math.abs(n)<1e-9)return '';
    const abs=Math.abs(n);
    const mag=sym?(abs===1?'':fmt(abs)):fmt(abs);
    if(first)return (n<0?'-':'')+mag+sym;
    return (n<0?' - ':' + ')+mag+sym;
  };

  /* Pure mathematical helpers exposed for independent verification */
  const math={
    distance:(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),
    midpoint:(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],
    sectionPoint:(a,b,m,n)=>{
      const den=m+n;
      if(Math.abs(den)<1e-9)return null;
      return [(m*b[0]+n*a[0])/den,(m*b[1]+n*a[1])/den];
    },
    centroid:(a,b,c)=>[(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3],
    triangleArea:(a,b,c)=>{
      const signed=0.5*(a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1]));
      return {signed,area:Math.abs(signed),isCCW:signed>1e-9,collinear:Math.abs(signed)<1e-6};
    },
    quadSegmentsCross:(a,b,c,d)=>{
      const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
      const onSegment=(p,q,r,value)=>Math.abs(value)<1e-9&&r.every((n,i)=>
        n>=Math.min(p[i],q[i])-1e-9&&n<=Math.max(p[i],q[i])+1e-9);
      const segHit=(p1,p2,p3,p4)=>{
        const d1=cross(p3,p4,p1),d2=cross(p3,p4,p2),d3=cross(p1,p2,p3),d4=cross(p1,p2,p4);
        const straddles=(u,v)=>(u>1e-9&&v<-1e-9)||(u<-1e-9&&v>1e-9);
        return (straddles(d1,d2)&&straddles(d3,d4))||onSegment(p3,p4,p1,d1)||onSegment(p3,p4,p2,d2)||
          onSegment(p1,p2,p3,d3)||onSegment(p1,p2,p4,d4);
      };
      return segHit(a,b,c,d)||segHit(b,c,d,a);
    },
    quadArea:(a,b,c,d)=>{
      const down=a[0]*b[1]+b[0]*c[1]+c[0]*d[1]+d[0]*a[1];
      const up=b[0]*a[1]+c[0]*b[1]+d[0]*c[1]+a[0]*d[1];
      const signed=0.5*(down-up);
      return {
        signed,area:Math.abs(signed),isCCW:signed>1e-9,
        selfIntersecting:math.quadSegmentsCross(a,b,c,d)
      };
    },
    slopeBetween:(a,b)=>{
      const dx=b[0]-a[0],dy=b[1]-a[1];
      if(Math.abs(dx)<1e-9)return {defined:false,m:Infinity,dx:0,dy,angleDeg:90};
      const m=dy/dx;
      let deg=Math.atan2(dy,dx)*180/Math.PI;
      if(deg<0)deg+=180;
      if(Math.abs(deg-180)<1e-7)deg=0;
      return {defined:true,m,dx,dy,angleDeg:deg};
    },
    relationSlopes:(m1,m2)=>{
      const v1=!Number.isFinite(m1),v2=!Number.isFinite(m2);
      if(v1&&v2)return 'parallel';
      if((v1&&Math.abs(m2)<1e-9)||(v2&&Math.abs(m1)<1e-9))return 'perpendicular';
      if(v1||v2)return 'neither';
      if(Math.abs(m1-m2)<1e-6)return 'parallel';
      if(Math.abs(m1*m2+1)<1e-6)return 'perpendicular';
      return 'neither';
    },
    lineFromGeneral:(a,b,c)=>{
      if(Math.abs(a)<1e-9&&Math.abs(b)<1e-9)return {valid:false,vertical:false,horizontal:false,m:null,xInt:null,yInt:null};
      if(Math.abs(b)<1e-9)return {valid:true,vertical:true,horizontal:false,m:null,xInt:-c/a,yInt:null};
      const m=-a/b,yInt=-c/b,xInt=Math.abs(a)<1e-9?null:-c/a;
      return {valid:true,vertical:false,horizontal:Math.abs(a)<1e-9,m,xInt,yInt};
    },
    generalRelation:(a1,b1,c1,a2,b2,c2)=>{
      const det=a1*b2-a2*b1,dot=a1*a2+b1*b2;
      if(Math.abs(det)<1e-8){
        const sameC=Math.abs(a1*c2-a2*c1)<1e-8&&Math.abs(b1*c2-b2*c1)<1e-8;
        return {kind:sameC?'coincident':'parallel',det,dot};
      }
      if(Math.abs(dot)<1e-8)return {kind:'perpendicular',det,dot};
      return {kind:'intersecting',det,dot};
    }
  };

  function tex(node,latex,fallback,displayMode=true){
    if(!node)return;
    node.innerHTML=typeof window.TriggleNotation?.renderLatex==='function'
      ?window.TriggleNotation.renderLatex(latex,{displayMode,fallback})
      :e(fallback);
    window.TriggleNotation?.prepare?.(node);
  }

  function makeTabs(items,activeIdx,onSelect,ariaLabel){
    const bar=el('div','g10ch4-tabs');bar.setAttribute('role','group');bar.setAttribute('aria-label',ariaLabel);
    const buttons=items.map((label,i)=>{
      const b=el('button','g10ch4-tab',label);b.type='button';
      b.setAttribute('aria-pressed',String(i===activeIdx));
      b.addEventListener('click',()=>onSelect(i));
      bar.append(b);return b;
    });
    const sync=idx=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
    return {bar,sync};
  }

  function makeChips(items,onPick,ariaLabel){
    const bar=el('div','g10ch4-chips');bar.setAttribute('role','group');bar.setAttribute('aria-label',ariaLabel);
    items.forEach(item=>{
      const b=el('button','g10ch4-chip-btn',item.label);b.type='button';
      b.addEventListener('click',item.action);
      bar.append(b);
    });
    return bar;
  }

  function makeSlider(labelText,min,max,step,val,onInput){
    const row=el('div','g10ch4-slider-row');
    const id='g10ch5-s-'+Math.random().toString(36).slice(2,8);
    const top=el('div','g10ch4-slider-top');
    const label=el('label','g10ch4-slider-label',labelText);label.htmlFor=id;
    const valSpan=el('span','g10ch4-slider-val',String(val));
    top.append(label,valSpan);
    const input=document.createElement('input');
    input.type='range';input.id=id;input.className='g10ch4-slider';
    input.min=String(min);input.max=String(max);input.step=String(step);input.value=String(val);
    input.addEventListener('input',()=>{
      const num=Number(input.value);
      valSpan.textContent=String(num);
      onInput(num);
    });
    row.append(top,input);
    return {row,input,setVal:(v,txt)=>{input.value=String(v);valSpan.textContent=txt!=null?String(txt):String(v);}};
  }

  function makePlane(W=320,H=208,xMin=-6,xMax=6,yMin=-4,yMax=4){
    const availableWidth=W-38,availableHeight=H-30;
    const unit=Math.min(availableWidth/(xMax-xMin),availableHeight/(yMax-yMin));
    const pw=(xMax-xMin)*unit,ph=(yMax-yMin)*unit;
    const padL=24+(availableWidth-pw)/2,padT=12+(availableHeight-ph)/2;
    const sx=x=>padL+((x-xMin)/(xMax-xMin))*pw;
    const sy=y=>padT+((yMax-y)/(yMax-yMin))*ph;
    const mx=px=>xMin+((px-padL)/pw)*(xMax-xMin);
    const my=py=>yMax-((py-padT)/ph)*(yMax-yMin);
    const clampSnap=(x,y,step=1)=>[
      Math.max(xMin,Math.min(xMax,Math.round(x/step)*step)),
      Math.max(yMin,Math.min(yMax,Math.round(y/step)*step))
    ];
    function drawAxes(g){
      g.append(
        svgEl('rect',{x:padL,y:padT,width:pw,height:ph,rx:6,fill:'none',stroke:'#E4DFD4','stroke-width':1,
          'data-dg-obstacle':'plot-frame'}),
        svgEl('line',{x1:sx(0),y1:padT,x2:sx(0),y2:padT+ph,'data-dg-grid-axis':'x',
          stroke:'#6E7781','stroke-width':1.35,'data-dg-obstacle':'Y-axis'}),
        svgEl('line',{x1:padL,y1:sy(0),x2:padL+pw,y2:sy(0),'data-dg-grid-axis':'y',
          stroke:'#6E7781','stroke-width':1.35,'data-dg-obstacle':'X-axis'})
      );
    }
    function clipLine(a,b,c){
      if(Math.abs(a)<1e-9&&Math.abs(b)<1e-9)return null;
      const pts=[];
      const add=(x,y)=>{
        if(x>=xMin-1e-6&&x<=xMax+1e-6&&y>=yMin-1e-6&&y<=yMax+1e-6){
          if(!pts.some(p=>Math.hypot(p[0]-x,p[1]-y)<1e-4))pts.push([x,y]);
        }
      };
      if(Math.abs(b)>1e-9){add(xMin,(-a*xMin-c)/b);add(xMax,(-a*xMax-c)/b);}
      if(Math.abs(a)>1e-9){add((-b*yMin-c)/a,yMin);add((-b*yMax-c)/a,yMax);}
      return pts.length>=2?[pts[0],pts[1]]:null;
    }
    return {W,H,xMin,xMax,yMin,yMax,sx,sy,mx,my,clampSnap,drawAxes,clipLine};
  }

  function svgPoint(svg,evt){
    const matrix=svg.getScreenCTM();
    if(matrix){
      const point=new DOMPoint(evt.clientX,evt.clientY).matrixTransform(matrix.inverse());
      if(Number.isFinite(point.x)&&Number.isFinite(point.y))return [point.x,point.y];
    }
    return [160,104];
  }

  function attachMultiDrag(svg,pl,findActive,onDrag){
    // The same snapping, domain guards and redraw apply to keyboard and touch.
    // The SVG survives redraws even when its point groups are replaced.
    const ta=document.documentElement.lang.startsWith('ta');
    svg.setAttribute('role','group');
    const instructions=ta?'புள்ளியைத் தேர்ந்தெடுக்க தாவல் விசையையும், நகர்த்த அம்பு விசைகளையும் பயன்படுத்துக.':
      'Tab to a point. Use the arrow keys to move it.';
    svg.setAttribute('aria-description',instructions);
    svg.addEventListener('keydown',event=>{
      const handle=event.target.closest('[data-drag-handle]');
      const direction={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[event.key];
      if(!handle||!direction)return;
      event.preventDefault();
      const dot=handle.querySelector('circle'),id=handle.dataset.handle;
      const x=pl.mx(+dot.getAttribute('cx')),y=pl.my(+dot.getAttribute('cy'));
      // A zero intercept is excluded. Step across it instead of trapping the point.
      const next=(value,delta)=>['a','b'].includes(id)&&Math.abs(value+delta)<1e-6?delta:value+delta;
      onDrag(id,[pl.sx(next(x,direction[0])),pl.sy(next(y,direction[1]))]);
      svg.querySelector('[data-drag-handle][data-handle="'+id+'"]')?.focus({preventScroll:true});
    });
    let activeId=null;
    svg.addEventListener('pointerdown',evt=>{
      const target=evt.target.closest('[data-handle]');
      if(target){
        activeId=target.getAttribute('data-handle');
        try{svg.setPointerCapture(evt.pointerId);}catch{}
        evt.preventDefault();
        onDrag(activeId,svgPoint(svg,evt));
      }else if(typeof findActive==='function'){
        const pt=svgPoint(svg,evt);
        const picked=findActive(pt);
        if(picked){
          activeId=picked;
          try{svg.setPointerCapture(evt.pointerId);}catch{}
          evt.preventDefault();
          onDrag(activeId,pt);
        }
      }
    });
    svg.addEventListener('pointermove',evt=>{
      if(!activeId)return;
      evt.preventDefault();
      onDrag(activeId,svgPoint(svg,evt));
    });
    const end=evt=>{
      if(activeId){activeId=null;try{svg.releasePointerCapture(evt.pointerId);}catch{}}
    };
    svg.addEventListener('pointerup',end);
    svg.addEventListener('pointercancel',end);
  }

  function drawHandle(g,x,y,color,handleId){
    const wrap=svgEl('g',{tabindex:0,role:'group','aria-label':(document.documentElement.lang.startsWith('ta')?'புள்ளி ':'Point ')+handleId,
      'aria-keyshortcuts':'ArrowUp ArrowDown ArrowLeft ArrowRight','data-drag-handle':'true','data-handle':handleId,style:'cursor:grab'});
    wrap.append(
      svgEl('circle',{cx:x,cy:y,r:14,fill:'transparent'}),
      svgEl('circle',{cx:x,cy:y,r:6.2,fill:color,stroke:'#FFFFFF','stroke-width':2})
    );
    g.append(wrap);
  }

  function interactivePointLabels(svg,scene,plane,lang,refresh){
    const guard=window.TriggleDiagramGuard;
    const {W,H,sx,sy,xMin,xMax,yMin,yMax}=plane;
    const key=el('div','diagramguard-coordinate-key');
    key.setAttribute('role','list');
    key.setAttribute('aria-label',lang==='ta'?'ஆயத்தொலைகள்':'Coordinates');
    const scale=el('span','diagramguard-coordinate-scale',lang==='ta'?'ஒவ்வொரு கட்ட இடைவெளியும் ஓர் அலகு.':'Each grid interval is one unit.');
    let rem=0;
    guard.responsive(svg,(width,size)=>{
      rem=size;
      const right=Math.min(width/3,1.55*rem);
      const paddedWidth=Math.max(W,Math.ceil(sx(xMax)*width/(width-right)));
      const top=Math.max(0,Math.ceil(1.8*rem*paddedWidth/width-sy(yMax)));
      svg.setAttribute('viewBox',`0 ${-top} ${paddedWidth} ${H+top}`);
      refresh();
    });
    function layout(points){
      key.replaceChildren(...points.map(({id,x,y})=>{
        const coordinates=[x,y];
        const values=coordinates.map(n=>fmt(n,2));
        const approximate=values.some((n,index)=>Math.abs(Number(n)-coordinates[index])>1e-9);
        const entry=el('span','',`${id}${approximate?' ≈':''} (${values.map(n=>n.replace('-','−')).join(', ')})`);
        entry.setAttribute('role','listitem');
        return entry;
      }));
      if(!rem)return;
      for(const old of svg.querySelectorAll(':scope > text[data-dg-label], :scope > [data-dg-reference-grid]'))old.remove();
      const matrix=svg.getScreenCTM();
      if(!matrix)return;
      const goal=rem*.9375/Math.hypot(matrix.c,matrix.d);
      for(const [index,node] of Array.from(scene.querySelectorAll('line,path,polygon,circle:not([fill="transparent"])')).entries()){
        node.dataset.dgObstacle='scene-geometry-'+(index+1);
        if(node.localName==='circle'||node.hasAttribute('data-dg-region'))node.dataset.dgFill='';
      }
      const anchors=points.map(({id,x,y,color,handle})=>({id,anchor:[sx(x),sy(y)],color,handle}));
      const mark=[
        {id:'X',anchor:[sx(xMax),sy(0)],direction:[[1,0],[1,-1],[1,1]]},
        {id:'Y',anchor:[sx(0),sy(yMax)],direction:[[0,-1],[-1,-1],[1,-1]]},
        ...anchors.map(point=>({...point,neighbors:anchors.filter(other=>other!==point).map(other=>other.anchor)})),
        {id:'O',anchor:[sx(0),sy(0)],direction:[[-1,1],[1,1],[-1,-1],[1,-1]],optional:true}
      ];
      const placements=guard.place(svg,mark.map(({id,anchor,direction,color,handle,neighbors,optional})=>({
        label:svgEl('text',{'text-anchor':'middle',dy:'.35em','font-size':goal,'font-weight':550,'font-family':'system-ui, sans-serif',
          fill:color||'#525B62','data-dg-label':id,...(handle?{'data-handle':handle,style:'cursor:grab'}:{})},id),
        anchor,direction:direction||[[0,-1],[-1,0],[1,0],[0,1]],optional,
        neighborPoints:neighbors
      })));
      const inverse=matrix.inverse();
      const boxes=placements.map(({quad})=>{
        const points=quad.map(([x,y])=>new DOMPoint(x,y).matrixTransform(inverse));
        const xs=points.map(point=>point.x),ys=points.map(point=>point.y);
        const x=Math.min(...xs),y=Math.min(...ys);
        return {x,y,width:Math.max(...xs)-x,height:Math.max(...ys)-y};
      });
      window.TriggleCoordinateFigures.drawGrid(svg,(x,y)=>[sx(x),sy(y)],{xMin,xMax,yMin,yMax},1,boxes);
    }
    return {key,scale,layout};
  }

  /* 1. Distance, Section, Midpoint & Centroid Lab */
  function labDistanceMidpoint(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-6,6,-4,4);
    let mode=0; // 0: midpoint/distance, 1: section 1:2, 2: centroid
    let A=[-4,-1],B=[4,3],C=[0,-3],ratio=1;
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'தொலைவு, பிரிவு மற்றும் நடுக்கோட்டு மைய வரைபடம்':'Interactive coordinate grid for distance, section point, midpoint and centroid'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);

    const tabs=makeTabs(
      ta?['தொலைவு & நடுப்புள்ளி','பிரிவு m:n','நடுக்கோட்டு மையம்']:['Distance & Midpoint','Section m:n','Centroid G'],
      0,idx=>{mode=idx;tabs.sync(idx);ratioRow.row.hidden=(idx!==1);paint();},
      ta?'சூத்திர வகை':'Formula mode'
    );
    const ratioRow=makeSlider(ta?'விகிதம் m (n = 2)': 'Weight m (with n = 2)',1,4,1,ratio,v=>{ratio=v;paint();});
    ratioRow.row.hidden=true;
    const note=el('p','g10ch4-drag-note',ta?'A, B (அல்லது C) புள்ளிகளை இழுத்து ஆயத்தொலைவுகளை மாற்றலாம்.':'Drag points A, B (or C) directly on the coordinate plane.');
    const readout=el('div','g10ch4-readout');
    const chips=makeChips([
      {label:ta?'மீட்டமை A(−4,−1), B(4,3)':'Reset A(−4,−1), B(4,3)',action:()=>{A=[-4,-1];B=[4,3];C=[0,-3];paint();}},
      {label:ta?'3-4-5 செங்கோண கட்டம்':'3-4-5 Right Grid',action:()=>{A=[-2,-2];B=[2,1];C=[2,-2];paint();}}
    ],()=>{},ta?'முன்னமைவுகள்':'Grid presets');
    host.append(tabs.bar,ratioRow.row,svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.key,annotation.scale,readout,chips,note);

    function paint(){
      sceneG.replaceChildren();
      const [ax,ay]=[pl.sx(A[0]),pl.sy(A[1])],[bx,by]=[pl.sx(B[0]),pl.sy(B[1])],[cx,cy]=[pl.sx(C[0]),pl.sy(C[1])];
      const vertices=[{id:'A',handle:'A',x:A[0],y:A[1],color:'#1F5E72'},{id:'B',handle:'B',x:B[0],y:B[1],color:'#1F5E72'}];
      let derived;
      if(mode===2){
        sceneG.append(svgEl('polygon',{points:`${ax},${ay} ${bx},${by} ${cx},${cy}`,fill:'rgba(31,94,114,.10)',stroke:'#1F5E72','stroke-width':2}));
        const Mbc=math.midpoint(B,C),G=math.centroid(A,B,C);
        sceneG.append(svgEl('line',{x1:ax,y1:ay,x2:pl.sx(Mbc[0]),y2:pl.sy(Mbc[1]),stroke:'#6E2933','stroke-width':1.5,'stroke-dasharray':'4 3'}));
        vertices.push({id:'C',handle:'C',x:C[0],y:C[1],color:'#3F5D3A'});
        derived={id:'G',x:G[0],y:G[1],color:'#6E2933'};
        tex(readout,`\\begin{aligned}G&=\\left(\\dfrac{${A[0]}+${B[0]}+${C[0]}}{3},\\;\\dfrac{${A[1]}+${B[1]}+${C[1]}}{3}\\right)\\\\&=(${fmt(G[0],2)},\\;${fmt(G[1],2)})\\end{aligned}`,`G = (${fmt(G[0])}, ${fmt(G[1])})`);
      }else if(mode===1){
        const P=math.sectionPoint(A,B,ratio,2);
        sceneG.append(svgEl('line',{x1:ax,y1:ay,x2:bx,y2:by,stroke:'#1F5E72','stroke-width':2.5}));
        derived={id:'P',x:P[0],y:P[1],color:'#6E2933'};
        tex(readout,`\\begin{aligned}\\text{Ratio }${ratio}:2\\;\\implies\\;P&=\\left(\\dfrac{${ratio}(${B[0]})+2(${A[0]})}{${ratio+2}},\\;\\dfrac{${ratio}(${B[1]})+2(${A[1]})}{${ratio+2}}\\right)\\\\&=(${fmt(P[0],2)},\\;${fmt(P[1],2)})\\end{aligned}`,`P = (${fmt(P[0])}, ${fmt(P[1])})`);
      }else{
        const dx=B[0]-A[0],dy=B[1]-A[1],d=math.distance(A,B),M=math.midpoint(A,B);
        sceneG.append(svgEl('line',{x1:ax,y1:ay,x2:bx,y2:ay,stroke:'#525B62','stroke-width':1.4,'stroke-dasharray':'3 3'}));
        sceneG.append(svgEl('line',{x1:bx,y1:ay,x2:bx,y2:by,stroke:'#525B62','stroke-width':1.4,'stroke-dasharray':'3 3'}));
        sceneG.append(svgEl('line',{x1:ax,y1:ay,x2:bx,y2:by,stroke:'#1F5E72','stroke-width':2.5}));
        derived={id:'M',x:M[0],y:M[1],color:'#6E2933'};
        tex(readout,`\\begin{aligned}AB&=\\sqrt{(${dx})^2+(${dy})^2}=\\sqrt{${dx*dx+dy*dy}}\\approx ${fmt(d,2)}\\\\M&=\\left(${fmt(M[0],1)},\\;${fmt(M[1],1)}\\right)\\end{aligned}`,`AB = ${fmt(d)}, M = (${fmt(M[0],1)}, ${fmt(M[1],1)})`);
      }
      sceneG.append(svgEl('circle',{cx:pl.sx(derived.x),cy:pl.sy(derived.y),r:5,fill:derived.color,stroke:'#FFFFFF','stroke-width':1.5}));
      for(const {id,x,y,color} of vertices)drawHandle(sceneG,pl.sx(x),pl.sy(y),color,id);
      annotation.layout([...vertices,derived]);
    }

    attachMultiDrag(svg,pl,pt=>{
      const pts=mode===2?{A,B,C}:{A,B};
      let best=null,bestD=28;
      for(const [k,v] of Object.entries(pts)){
        const d=Math.hypot(pt[0]-pl.sx(v[0]),pt[1]-pl.sy(v[1]));
        if(d<bestD){bestD=d;best=k;}
      }
      return best;
    },(id,pt)=>{
      const g=pl.clampSnap(pl.mx(pt[0]),pl.my(pt[1]),1);
      const active={A,B,C}[id];
      if(active[0]===g[0]&&active[1]===g[1])return;
      if(id==='A')A=g; else if(id==='B')B=g; else if(id==='C')C=g;
      paint();
    });
    paint();
  }

  /* 2. Area of a Triangle Lab */
  function labAreaTriangle(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-3,5);
    let A=[0,4],B=[-3,1],C=[4,2],showTrap=true;
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'முக்கோணத்தின் பரப்பு மற்றும் சரிவக அமைப்பு':'Interactive triangle area grid showing trapeziums under vertices'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);

    const tabs=makeTabs(
      ta?['சரிவகங்களைக் காட்டு','முக்கோணம் மட்டும்']:['Show trapeziums','Triangle only'],
      0,idx=>{showTrap=(idx===0);tabs.sync(idx);paint();},
      ta?'காட்சி முறை':'Area view'
    );
    const note=el('p','g10ch4-drag-note',ta?'A, B, C உச்சிகளை இழுத்து இடஞ்சுழி/வலஞ்சுழி வரிசை மற்றும் பரப்பைச் சோதிக்கவும்.':'Drag vertices A, B, or C to see the signed determinant and positive area.');
    const readout=el('div','g10ch4-readout');
    const chips=makeChips([
      {label:ta?'இடஞ்சுழி (CCW)':'CCW order',action:()=>{A=[0,4];B=[-3,1];C=[4,2];paint();}},
      {label:ta?'வரிசை மாற்று (CW)':'Swap B & C (CW)',action:()=>{const t=B;B=C;C=t;paint();}}
    ],()=>{},ta?'வரிசை சோதனை':'Order presets');
    host.append(tabs.bar,svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.key,annotation.scale,readout,chips,note);

    function paint(){
      sceneG.replaceChildren();
      const [ax,ay]=[pl.sx(A[0]),pl.sy(A[1])],[bx,by]=[pl.sx(B[0]),pl.sy(B[1])],[cx,cy]=[pl.sx(C[0]),pl.sy(C[1])];
      const y0=pl.sy(0);
      if(showTrap){
        sceneG.append(svgEl('polygon',{points:`${bx},${y0} ${bx},${by} ${ax},${ay} ${ax},${y0}`,fill:'rgba(31,94,114,.10)',stroke:'#1F5E72','stroke-width':1,'stroke-dasharray':'3 2'}));
        sceneG.append(svgEl('polygon',{points:`${ax},${y0} ${ax},${ay} ${cx},${cy} ${cx},${y0}`,fill:'rgba(63,93,58,.12)',stroke:'#3F5D3A','stroke-width':1,'stroke-dasharray':'3 2'}));
      }
      const res=math.triangleArea(A,B,C);
      sceneG.append(svgEl('polygon',{points:`${ax},${ay} ${bx},${by} ${cx},${cy}`,fill:res.collinear?'rgba(170,52,41,.22)':'rgba(110,41,51,.18)',stroke:'#6E2933','stroke-width':2}));
      const vertices=[{id:'A',handle:'A',x:A[0],y:A[1],color:'#6E2933'},
        {id:'B',handle:'B',x:B[0],y:B[1],color:'#1F5E72'},{id:'C',handle:'C',x:C[0],y:C[1],color:'#3F5D3A'}];
      for(const {id,x,y,color} of vertices)drawHandle(sceneG,pl.sx(x),pl.sy(y),color,id);
      annotation.layout(vertices);
      const ord=res.isCCW?'CCW (+)':(res.collinear?'Collinear (0)':'CW (-)');
      const ordFallback=res.isCCW?(ta?'இடஞ்சுழி (+)':'CCW (+)'):(res.collinear?(ta?'நேர்க்கோடு (0)':'Collinear (0)'):(ta?'வலஞ்சுழி (−)':'CW (−)'));
      tex(readout,`\\begin{aligned}\\text{Signed }\\Delta&=${fmt(res.signed,2)}\\;(\\text{${ord}})\\\\\\text{Area}&=|\\Delta|=${fmt(res.area,2)}\\text{ sq. units}\\end{aligned}`,`Signed Δ = ${fmt(res.signed)} (${ordFallback}), Area = ${fmt(res.area)} sq. units`);
    }

    attachMultiDrag(svg,pl,pt=>{
      let best=null,bestD=28;
      for(const [k,v] of Object.entries({A,B,C})){
        const d=Math.hypot(pt[0]-pl.sx(v[0]),pt[1]-pl.sy(v[1]));
        if(d<bestD){bestD=d;best=k;}
      }
      return best;
    },(id,pt)=>{
      const g=pl.clampSnap(pl.mx(pt[0]),pl.my(pt[1]),1);
      const active={A,B,C}[id];
      if(active[0]===g[0]&&active[1]===g[1])return;
      if(id==='A')A=g; else if(id==='B')B=g; else C=g;
      paint();
    });
    paint();
  }

  /* 3. Collinearity Lab */
  function labCollinearity(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let A=[-4,-2],C=[4,2],B=[0,2];
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'ஒரு கோடமைந்த புள்ளிகள் சோதனை வரைபடம்':'Interactive collinearity test showing triangle collapsing to zero area'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);
    const note=el('p','g10ch4-drag-note',ta?'புள்ளி B-ஐ நகர்த்தி AC கோட்டின் மீது கொண்டுவரும்போது பரப்பளவு 0 ஆவதைப் பாருங்கள்.':'Drag point B onto dashed line AC and watch Area(△ABC) collapse to 0.');
    const readout=el('div','g10ch4-readout');
    const chips=makeChips([
      {label:ta?'AC கோட்டில் வை (0,0)':'Snap B to line AC (0,0)',action:()=>{A=[-4,-2];C=[4,2];B=[0,0];paint();}},
      {label:ta?'தொலைவு சமம் ≠ நேர்க்கோடு':'Isosceles (Area ≠ 0)',action:()=>{A=[-3,0];C=[3,0];B=[0,3];paint();}}
    ],()=>{},ta?'சோதனைகள்':'Test cases');
    host.append(svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.key,annotation.scale,readout,chips,note);

    function paint(){
      sceneG.replaceChildren();
      const [ax,ay]=[pl.sx(A[0]),pl.sy(A[1])],[bx,by]=[pl.sx(B[0]),pl.sy(B[1])],[cx,cy]=[pl.sx(C[0]),pl.sy(C[1])];
      const res=math.triangleArea(A,B,C),sAB=math.slopeBetween(A,B),sBC=math.slopeBetween(B,C);
      sceneG.append(svgEl('line',{x1:ax,y1:ay,x2:cx,y2:cy,stroke:'#1F5E72','stroke-width':1.5,'stroke-dasharray':'5 3'}));
      sceneG.append(svgEl('polygon',{points:`${ax},${ay} ${bx},${by} ${cx},${cy}`,fill:res.collinear?'rgba(63,93,58,.22)':'rgba(170,52,41,.16)',stroke:res.collinear?'#3F5D3A':'#AA3429','stroke-width':2}));
      const vertices=[{id:'A',handle:'A',x:A[0],y:A[1],color:'#1F5E72'},
        {id:'B',handle:'B',x:B[0],y:B[1],color:res.collinear?'#3F5D3A':'#6E2933'},
        {id:'C',handle:'C',x:C[0],y:C[1],color:'#1F5E72'}];
      for(const {id,x,y,color} of vertices)drawHandle(sceneG,pl.sx(x),pl.sy(y),color,id);
      annotation.layout(vertices);
      const m1=sAB.defined?fmt(sAB.m,2):'\\text{undef}',m2=sBC.defined?fmt(sBC.m,2):'\\text{undef}';
      const tag=res.collinear?(ta?'ஒரே நேர்க்கோடு!':'Collinear!'):(ta?'நேர்க்கோடு அல்ல':'Not collinear');
      tex(readout,`\\begin{aligned}\\operatorname{Area}(\\triangle ABC)&=${fmt(res.area,2)}\\;(\\text{${tag}})\\\\m_{AB}&=${m1},\\quad m_{BC}=${m2}\\end{aligned}`,`Area = ${fmt(res.area)}, m(AB)=${m1}, m(BC)=${m2}`);
    }
    attachMultiDrag(svg,pl,pt=>{
      let best=null,bestD=28;
      for(const [k,v] of Object.entries({A,B,C})){
        const d=Math.hypot(pt[0]-pl.sx(v[0]),pt[1]-pl.sy(v[1]));
        if(d<bestD){bestD=d;best=k;}
      }
      return best;
    },(id,pt)=>{
      const g=pl.clampSnap(pl.mx(pt[0]),pl.my(pt[1]),1);
      if(id==='A')A=g; else if(id==='B')B=g; else C=g;
      paint();
    });
    paint();
  }

  /* 4. Area of a Quadrilateral Lab */
  function labAreaQuad(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let A=[-3,-2],B=[3,-2],C=[2,3],D=[-2,2];
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'நாற்கரத்தின் பரப்பு மற்றும் வரிசை வரைபடம்':'Interactive quadrilateral shoelace area lab'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);

    const tabs=makeTabs(
      ta?['சரியான இடஞ்சுழி வரிசை','C & D இடம் மாற்று (தவறு)']:['Valid CCW boundary','Swap C & D (crossed!)'],
      0,idx=>{
        if(idx===0){A=[-3,-2];B=[3,-2];C=[2,3];D=[-2,2];}
        else{A=[-3,-2];B=[3,-2];C=[-2,2];D=[2,3];}
        tabs.sync(idx);paint();
      },
      ta?'முனை வரிசை':'Vertex order'
    );
    const note=el('p','g10ch4-drag-note',ta?'முனைகள் A, B, C, D-ஐ இழுக்கவும். உட்புற மூலைவிட்டம் நாற்கரத்தை இரு முக்கோணங்களாகப் பிரிக்கும்.':'Drag A, B, C or D. An interior diagonal divides the quadrilateral into two triangles.');
    const readout=el('div','g10ch4-readout');
    host.append(tabs.bar,svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.key,annotation.scale,note,readout);

    function paint(){
      sceneG.replaceChildren();
      const res=math.quadArea(A,B,C,D);
      const pts=[A,B,C,D].map(p=>`${pl.sx(p[0])},${pl.sy(p[1])}`).join(' ');
      const boundary=svgEl('polygon',{points:pts,fill:res.selfIntersecting?'rgba(170,52,41,.22)':'rgba(31,94,114,.15)',
        stroke:res.selfIntersecting?'#AA3429':'#1F5E72','stroke-width':2});
      sceneG.append(boundary);
      const vertices=[{id:'A',handle:'A',x:A[0],y:A[1],color:'#6E2933'},{id:'B',handle:'B',x:B[0],y:B[1],color:'#1F5E72'},
        {id:'C',handle:'C',x:C[0],y:C[1],color:'#6E2933'},{id:'D',handle:'D',x:D[0],y:D[1],color:'#3F5D3A'}];
      for(const {id,x,y,color} of vertices)drawHandle(sceneG,pl.sx(x),pl.sy(y),color,id);
      if(res.selfIntersecting){
        const message=ta?'எதிரெதிர் பக்கங்கள் சந்திக்கின்றன. முனைகளைச் சரிசெய்யவும்.':'Opposite sides meet. Adjust the vertices.';
        tex(readout,`\\Delta_{\\mathrm{raw}}=${fmt(res.area,2)}\\quad\\text{${ta?'செல்லாது':'Invalid'}}`,message);
        readout.append(el('p','g10ch4-drag-note',message));
      }else{
        const abc=math.triangleArea(A,B,C),acd=math.triangleArea(A,C,D);
        const useAC=abc.signed*acd.signed>=0;
        const [start,end,diagonal]=useAC?[A,C,'AC']:[B,D,'BD'];
        const [first,second,t1,t2]=useAC?['ABC','ACD',abc.area,acd.area]:
          ['ABD','BCD',math.triangleArea(A,B,D).area,math.triangleArea(B,C,D).area];
        boundary.after(svgEl('line',{x1:pl.sx(start[0]),y1:pl.sy(start[1]),x2:pl.sx(end[0]),y2:pl.sy(end[1]),
          'data-dg-area-diagonal':diagonal,stroke:'#6E2933','stroke-width':1.4,'stroke-dasharray':'4 3'}));
        tex(readout,`\\begin{aligned}\\Delta_{${first}}+\\Delta_{${second}}&=${fmt(t1,2)}+${fmt(t2,2)}=${fmt(t1+t2,2)}\\\\\\text{Shoelace Area}&=${fmt(res.area,2)}\\text{ sq. units}\\end{aligned}`,`Area = ${fmt(res.area)} sq. units`);
      }
      annotation.layout(vertices);
    }
    attachMultiDrag(svg,pl,pt=>{
      let best=null,bestD=28;
      for(const [k,v] of Object.entries({A,B,C,D})){
        const d=Math.hypot(pt[0]-pl.sx(v[0]),pt[1]-pl.sy(v[1]));
        if(d<bestD){bestD=d;best=k;}
      }
      return best;
    },(id,pt)=>{
      const g=pl.clampSnap(pl.mx(pt[0]),pl.my(pt[1]),1);
      if(id==='A')A=g; else if(id==='B')B=g; else if(id==='C')C=g; else D=g;
      paint();
    });
    paint();
  }

  /* 5. Inclination & Slope Lab */
  function labInclinationSlope(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let A=[-2,-1],B=[2,3];
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'கோட்டின் சாய்வுக் கோணம் மற்றும் சாய்வு வரைபடம்':'Interactive inclination angle and slope m = tan theta'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);
    host.append(svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    const note=el('p','g10ch4-drag-note',ta?'புள்ளி B-ஐ இழுக்கவும் அல்லது கீழே உள்ள கோணங்களைத் தேர்வு செய்யவும்.':'Drag point B across quadrants or test θ = 0°, 45°, 90°, 135°.');
    const readout=el('div','g10ch4-readout');
    const chips=makeChips([
      {label:'θ = 0°',action:()=>{A=[-2,1];B=[3,1];paint();}},
      {label:'θ = 45°',action:()=>{A=[-1,-1];B=[2,2];paint();}},
      {label:'θ = 90°',action:()=>{A=[1,-2];B=[1,3];paint();}},
      {label:'θ = 135°',action:()=>{A=[-1,2];B=[2,-1];paint();}}
    ],()=>{},ta?'சிறப்புக் கோணங்கள்':'Angle presets');
    host.append(annotation.key,annotation.scale,readout,chips,note);

    function paint(){
      sceneG.replaceChildren();
      const s=math.slopeBetween(A,B);
      const a=B[1]-A[1],b=A[0]-B[0],c=-(a*A[0]+b*A[1]);
      const seg=pl.clipLine(a,b,c);
      if(seg)sceneG.append(svgEl('line',{x1:pl.sx(seg[0][0]),y1:pl.sy(seg[0][1]),x2:pl.sx(seg[1][0]),y2:pl.sy(seg[1][1]),stroke:'#1F5E72','stroke-width':1.7}));
      sceneG.append(svgEl('line',{x1:pl.sx(A[0]),y1:pl.sy(A[1]),x2:pl.sx(B[0]),y2:pl.sy(A[1]),stroke:'#525B62','stroke-width':1.4,'stroke-dasharray':'3 3'}));
      sceneG.append(svgEl('line',{x1:pl.sx(B[0]),y1:pl.sy(A[1]),x2:pl.sx(B[0]),y2:pl.sy(B[1]),stroke:'#6E2933','stroke-width':1.4,'stroke-dasharray':'3 3'}));
      sceneG.append(svgEl('line',{x1:pl.sx(A[0]),y1:pl.sy(A[1]),x2:pl.sx(B[0]),y2:pl.sy(B[1]),stroke:'#6E2933','stroke-width':2.6,'data-dg-slope-line':'inclination'}));
      drawHandle(sceneG,pl.sx(A[0]),pl.sy(A[1]),'#1F5E72','A');
      drawHandle(sceneG,pl.sx(B[0]),pl.sy(B[1]),'#6E2933','B');
      annotation.layout([{id:'A',handle:'A',x:A[0],y:A[1],color:'#1F5E72'},{id:'B',handle:'B',x:B[0],y:B[1],color:'#6E2933'}]);
      if(!s.defined){
        tex(readout,`\\begin{aligned}\\theta&=90^\\circ\\;(\\Delta x=0)\\\\m&=\\dfrac{${s.dy}}{0}\\;(\\text{Undefined})\\end{aligned}`,`θ = 90°, slope undefined (Δx = 0)`);
      }else{
        tex(readout,`\\begin{aligned}m&=\\dfrac{${s.dy}}{${s.dx}}=${fmt(s.m,2)}\\\\\\theta&\\approx ${fmt(s.angleDeg,1)}^\\circ\\end{aligned}`,`m = ${fmt(s.m,2)}, θ ≈ ${fmt(s.angleDeg,1)}°`);
      }
    }
    attachMultiDrag(svg,pl,pt=>{
      let best=null,bestD=28;
      for(const [k,v] of Object.entries({A,B})){
        const d=Math.hypot(pt[0]-pl.sx(v[0]),pt[1]-pl.sy(v[1]));
        if(d<bestD){bestD=d;best=k;}
      }
      return best;
    },(id,pt)=>{
      const g=pl.clampSnap(pl.mx(pt[0]),pl.my(pt[1]),1);
      const active=id==='A'?A:B;
      if(active[0]===g[0]&&active[1]===g[1])return;
      if(id==='A')A=g; else B=g;
      if(A[0]===B[0]&&A[1]===B[1]){
        B=[A[0]+(A[0]===pl.xMax?-1:1),A[1]+(A[1]===pl.yMax?-1:1)];
      }
      paint();
    });
    paint();
  }

  /* 6. Parallel & Perpendicular Slopes Lab */
  function labParallelPerpSlopes(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let mode=1; // 0 parallel, 1 perpendicular
    let P=[3,2]; // direction from origin (0,0) -> (Px, Py)
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'இணை மற்றும் செங்குத்துக் கோடுகளின் சாய்வுகள்':'Interactive parallel and perpendicular line slopes on a grid'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);

    const tabs=makeTabs(
      ta?['இணை (m₁ = m₂)','செங்குத்து (m₁m₂ = −1)']:['Parallel (m₁ = m₂)','Perpendicular (m₁m₂ = −1)'],
      1,idx=>{mode=idx;tabs.sync(idx);paint();},
      ta?'கோடு தொடர்பு':'Line relation'
    );
    const note=el('p','g10ch4-drag-note',ta?'முனை P-ஐ இழுத்து சாய்வு m₁-ஐ மாற்றும்போது L₂ கோடு எவ்வாறு மாறுகிறது எனப் பாருங்கள்.':'Drag P to change line L₁ and observe L₂ adjust automatically.');
    const readout=el('div','g10ch4-readout');
    host.append(tabs.bar,svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.key,annotation.scale,note,readout);

    function paint(){
      sceneG.replaceChildren();
      const s1=math.slopeBetween([0,0],P);
      const a1=P[1],b1=-P[0],seg1=pl.clipLine(a1,b1,0);
      if(seg1)sceneG.append(svgEl('line',{x1:pl.sx(seg1[0][0]),y1:pl.sy(seg1[0][1]),x2:pl.sx(seg1[1][0]),y2:pl.sy(seg1[1][1]),stroke:'#1F5E72','stroke-width':2.4,'data-dg-slope-line':'first'}));
      let a2,b2,c2;
      if(mode===0){a2=a1;b2=b1;c2=b1===0?-2*a1:2*b1;} // shift vertical lines two units along X
      else{a2=-b1;b2=a1;c2=0;} // perpendicular rotated 90 deg through origin
      const seg2=pl.clipLine(a2,b2,c2);
      if(seg2)sceneG.append(svgEl('line',{x1:pl.sx(seg2[0][0]),y1:pl.sy(seg2[0][1]),x2:pl.sx(seg2[1][0]),y2:pl.sy(seg2[1][1]),stroke:'#6E2933','stroke-width':2.4,'data-dg-slope-line':'second'}));
      if(mode===1&&P[0]!==0&&P[1]!==0&&Math.abs(P[0])<=pl.yMax){
        const Q=[-P[1],P[0]];
        sceneG.append(svgEl('line',{x1:pl.sx(0),y1:pl.sy(0),x2:pl.sx(Q[0]),y2:pl.sy(Q[1]),stroke:'#6E2933','stroke-width':1.5,'stroke-dasharray':'3 3'}));
        sceneG.append(svgEl('circle',{cx:pl.sx(Q[0]),cy:pl.sy(Q[1]),r:4,fill:'#6E2933'}));
      }
      drawHandle(sceneG,pl.sx(P[0]),pl.sy(P[1]),'#1F5E72','P');
      annotation.layout([{id:'P',handle:'P',x:P[0],y:P[1],color:'#1F5E72'}]);
      if(!s1.defined){
        tex(readout,mode===0?'L_1\\text{ vertical},\\;L_2\\text{ vertical }(\\parallel)':'L_1\\text{ vertical}\\perp L_2\\text{ horizontal }(m_2=0)',mode===0?'Both vertical (parallel)':'Vertical perpendicular to horizontal (m₂ = 0)');
      }else if(Math.abs(s1.m)<1e-9){
        tex(readout,mode===0?'m_1=0,\\;m_2=0\\;(\\parallel)':'m_1=0\\perp\\text{vertical }L_2\\;(\\text{undef})','m₁ = 0');
      }else{
        const m1Tex=fracTex(P[1],P[0]),m2Tex=mode===0?m1Tex:fracTex(-P[0],P[1]);
        const m1=s1.m,m2=mode===0?m1:-1/m1;
        tex(readout,mode===0
          ?`m_1=${m1Tex},\\;m_2=${m2Tex}\\;(m_1=m_2)`
          :`\\begin{aligned}m_1&=${m1Tex},\\;m_2=${m2Tex}\\\\m_1\\cdot m_2&=${fmt(m1*m2,2)}\\end{aligned}`,
          `m₁ = ${fmt(m1,2)}, m₂ = ${fmt(m2,2)}`);
      }
    }
    attachMultiDrag(svg,pl,()=>'P',(_,pt)=>{
      const g=pl.clampSnap(pl.mx(pt[0]),pl.my(pt[1]),1);
      if((g[0]===0&&g[1]===0)||(g[0]===P[0]&&g[1]===P[1]))return;
      P=g;paint();
    });
    paint();
  }

  /* 7. Axes & Parallel Lines Lab */
  function labAxesParallel(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let isHoriz=true,val=2;
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'X மற்றும் Y அச்சுகளுக்கு இணையான கோடுகள்':'Horizontal y = b and vertical x = c lines'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);

    const tabs=makeTabs(
      ta?['y = b (X-அச்சுக்கு இணை)','x = c (Y-அச்சுக்கு இணை)']:['y = b (Parallel to X-axis)','x = c (Parallel to Y-axis)'],
      0,idx=>{isHoriz=(idx===0);tabs.sync(idx);val=isHoriz?2:-3;slider.setVal(val);paint();},
      ta?'கோடு திசை':'Line orientation'
    );
    const slider=makeSlider(ta?'மாறிலி மதிப்பு (b அல்லது c)':'Constant offset (b or c)',-3,3,1,val,v=>{val=v;paint();});
    const readout=el('div','g10ch4-readout');
    host.append(tabs.bar,slider.row,svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.key,annotation.scale,readout);

    function paint(){
      sceneG.replaceChildren();
      const color='#1F5E72';
      const points=(isHoriz?[-3,0,3]:[-2,0,2]).map((offset,index)=>({id:'PQR'[index],
        x:isHoriz?offset:val,y:isHoriz?val:offset,color}));
      if(isHoriz){
        const py=pl.sy(val);
        sceneG.append(svgEl('line',{x1:pl.sx(-5),y1:py,x2:pl.sx(5),y2:py,stroke:'#6E2933','stroke-width':2.8}));
        tex(readout,val===0?`y=0\\;(\\text{Exact }X\\text{-axis},\\;m=0)`:`y=${val}\\;(\\parallel\\text{ to }X\\text{-axis},\\;m=0)`,`y = ${val}`);
      }else{
        const px=pl.sx(val);
        sceneG.append(svgEl('line',{x1:px,y1:pl.sy(-4),x2:px,y2:pl.sy(4),stroke:'#6E2933','stroke-width':2.8}));
        tex(readout,val===0?`x=0\\;(\\text{Exact }Y\\text{-axis},\\;\\text{undef})`:`x=${val}\\;(\\parallel\\text{ to }Y\\text{-axis},\\;\\text{undef})`,`x = ${val}`);
      }
      for(const {id,x,y} of points)sceneG.append(svgEl('circle',{cx:pl.sx(x),cy:pl.sy(y),r:3.8,fill:color,
        stroke:'#FFFFFF','stroke-width':1.3,'data-dg-lab-point':id}));
      annotation.layout(points);
    }
    paint();
  }

  /* 8. Slope-Intercept y = mx + c Lab */
  function labSlopeIntercept(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let m=1,c=1;
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'சாய்வு வெட்டுத்துண்டு வடிவம் y = mx + c':'Interactive y = mx + c line with slope and y-intercept sliders'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);

    const sM=makeSlider(ta?'சாய்வு m':'Slope m',-2,2,0.5,m,v=>{m=v;paint();});
    const sC=makeSlider(ta?'y-வெட்டுத்துண்டு c':'y-intercept c',-3,3,1,c,v=>{c=v;paint();});
    const readout=el('div','g10ch4-readout');
    host.append(sM.row,sC.row,svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.key,annotation.scale,readout);

    function paint(){
      sceneG.replaceChildren();
      const seg=pl.clipLine(m,-1,c);
      if(seg)sceneG.append(svgEl('line',{x1:pl.sx(seg[0][0]),y1:pl.sy(seg[0][1]),x2:pl.sx(seg[1][0]),y2:pl.sy(seg[1][1]),stroke:'#1F5E72','stroke-width':2.5}));
      if(c>=-4&&c<=4){
        const x=c+m<pl.yMin||c+m>pl.yMax?-1:1;
        sceneG.append(svgEl('line',{x1:pl.sx(0),y1:pl.sy(c),x2:pl.sx(x),y2:pl.sy(c),stroke:'#525B62','stroke-width':1.4,'stroke-dasharray':'3 2'}));
        sceneG.append(svgEl('line',{x1:pl.sx(x),y1:pl.sy(c),x2:pl.sx(x),y2:pl.sy(c+x*m),stroke:'#6E2933','stroke-width':1.4,'stroke-dasharray':'3 2'}));
        sceneG.append(svgEl('circle',{cx:pl.sx(0),cy:pl.sy(c),r:5,fill:'#6E2933',stroke:'#FFFFFF','stroke-width':1.5}));
      }
      annotation.layout([{id:'P',x:0,y:c,color:'#6E2933'}]);
      const eq=m===0?`y=${c}`:`y=${m===1?'':(m===-1?'-':fmt(m))}x${c===0?'':(c>0?'+'+c:c)}`;
      tex(readout,`\\begin{aligned}${eq}\\\\m=${fmt(m)},&\\quad c=${c}\\end{aligned}`,`${eq} (m=${fmt(m)}, c=${c})`);
    }
    paint();
  }

  /* 9. Point-Slope & Two-Point Lab */
  function labPointSlope(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let mode=0,A=[-2,-1],B=[2,2],m=0.75;
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'புள்ளி-சாய்வு மற்றும் இரு புள்ளி வடிவ வரைபடம்':'Interactive Point-Slope and Two-Point line builder'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);

    const tabs=makeTabs(
      ta?['புள்ளி–சாய்வு','இரு புள்ளி']:['Point–Slope','Two–Point'],
      0,idx=>{mode=idx;tabs.sync(idx);sM.row.hidden=(idx!==0);paint();},
      ta?'கோடு வடிவம்':'Line mode'
    );
    const sM=makeSlider(ta?'சாய்வு m':'Slope m',-2,2,0.25,m,v=>{m=v;paint();});
    const note=el('p','g10ch4-drag-note',ta?'புள்ளி A-ஐ (மற்றும் இரு புள்ளி முறையில் B-ஐ) இழுக்கவும்.':'Drag anchor A (and B in Two-Point mode) across the grid.');
    const readout=el('div','g10ch4-readout');
    host.append(tabs.bar,sM.row,svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.key,annotation.scale,note,readout);

    function paint(){
      sceneG.replaceChildren();
      let a,b,c;
      const points=[{id:'A',handle:'A',x:A[0],y:A[1],color:'#6E2933'}];
      if(mode===1)points.push({id:'B',handle:'B',x:B[0],y:B[1],color:'#3F5D3A'});
      if(mode===0){
        a=m;b=-1;c=A[1]-m*A[0];
        const seg=pl.clipLine(a,b,c);
        if(seg)sceneG.append(svgEl('line',{x1:pl.sx(seg[0][0]),y1:pl.sy(seg[0][1]),x2:pl.sx(seg[1][0]),y2:pl.sy(seg[1][1]),stroke:'#1F5E72','stroke-width':2.5}));
        const yPart=A[1]===0?'y':(A[1]>0?`y-${A[1]}`:`y+${-A[1]}`);
        const xPart=A[0]===0?'x':(A[0]>0?`x-${A[0]}`:`x+${-A[0]}`);
        tex(readout,`\\begin{aligned}${yPart}&=${fmt(m)}(${xPart})\\\\\\implies y&=${fmt(m)}x${c>=0?'+'+fmt(c):fmt(c)}\\end{aligned}`,`${yPart} = ${fmt(m)}(${xPart})`);
      }else{
        a=B[1]-A[1];b=A[0]-B[0];c=-(a*A[0]+b*A[1]);
        const seg=pl.clipLine(a,b,c);
        if(seg)sceneG.append(svgEl('line',{x1:pl.sx(seg[0][0]),y1:pl.sy(seg[0][1]),x2:pl.sx(seg[1][0]),y2:pl.sy(seg[1][1]),stroke:'#1F5E72','stroke-width':2.5}));
        if(A[0]===B[0]){
          tex(readout,`x_1=x_2=${A[0]}\\;(\\text{Vertical }x=${A[0]})`,`x = ${A[0]}`);
        }else if(A[1]===B[1]){
          tex(readout,`y_1=y_2=${A[1]}\\;(\\text{Horizontal }y=${A[1]})`,`y = ${A[1]}`);
        }else{
          const s=math.slopeBetween(A,B);
          tex(readout,`\\begin{aligned}\\dfrac{y-(${A[1]})}{${B[1]-A[1]}}&=\\dfrac{x-(${A[0]})}{${B[0]-A[0]}}\\\\\\text{Slope }m&=${fmt(s.m,2)}\\end{aligned}`,`m = ${fmt(s.m,2)}`);
        }
      }
      for(const {id,x,y,color} of points)drawHandle(sceneG,pl.sx(x),pl.sy(y),color,id);
      annotation.layout(points);
    }
    attachMultiDrag(svg,pl,pt=>{
      const pts=mode===1?{A,B}:{A};
      let best=null,bestD=28;
      for(const [k,v] of Object.entries(pts)){
        const d=Math.hypot(pt[0]-pl.sx(v[0]),pt[1]-pl.sy(v[1]));
        if(d<bestD){bestD=d;best=k;}
      }
      return best;
    },(id,pt)=>{
      const g=pl.clampSnap(pl.mx(pt[0]),pl.my(pt[1]),1);
      const active=id==='A'?A:B;
      if(active[0]===g[0]&&active[1]===g[1])return;
      if(id==='A'){if(mode===1&&g[0]===B[0]&&g[1]===B[1])return;A=g;}
      else{if(g[0]===A[0]&&g[1]===A[1])return;B=g;}
      paint();
    });
    paint();
  }

  /* 10. Intercept Form x/a + y/b = 1 Lab */
  function labInterceptForm(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let a=4,b=3;
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'வெட்டுத்துண்டு வடிவம் x/a + y/b = 1 வரைபடம்':'Interactive x and y axis intercepts forming x/a + y/b = 1'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);
    const note=el('p','g10ch4-drag-note',ta?'அச்சுகளின் மீதுள்ள (a, 0) மற்றும் (0, b) புள்ளிகளை இழுத்து வெட்டுத்துண்டுகளை மாற்றவும்.':'Drag (a, 0) along X-axis and (0, b) along Y-axis.');
    const readout=el('div','g10ch4-readout');
    host.append(svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.key,annotation.scale,note,readout);

    function paint(){
      sceneG.replaceChildren();
      // Line bx + ay - ab = 0
      const seg=pl.clipLine(b,a,-a*b);
      sceneG.append(svgEl('polygon',{points:`${pl.sx(0)},${pl.sy(0)} ${pl.sx(a)},${pl.sy(0)} ${pl.sx(0)},${pl.sy(b)}`,
        fill:'rgba(63,93,58,.14)','data-dg-region':'axis-intercepts'}));
      if(seg)sceneG.append(svgEl('line',{x1:pl.sx(seg[0][0]),y1:pl.sy(seg[0][1]),x2:pl.sx(seg[1][0]),y2:pl.sy(seg[1][1]),stroke:'#1F5E72','stroke-width':2.5}));
      drawHandle(sceneG,pl.sx(a),pl.sy(0),'#6E2933','a');
      drawHandle(sceneG,pl.sx(0),pl.sy(b),'#3F5D3A','b');
      annotation.layout([{id:'A',handle:'a',x:a,y:0,color:'#6E2933'},{id:'B',handle:'b',x:0,y:b,color:'#3F5D3A'}]);
      const area=0.5*Math.abs(a*b);
      tex(readout,`\\begin{aligned}\\dfrac{x}{${a}}+\\dfrac{y}{${b}}&=1\\\\\\text{Area with axes}&=\\dfrac{1}{2}|ab|=${fmt(area,1)}\\end{aligned}`,`x/${a} + y/${b} = 1, Area = ${fmt(area,1)}`);
    }
    attachMultiDrag(svg,pl,pt=>{
      const da=Math.hypot(pt[0]-pl.sx(a),pt[1]-pl.sy(0)),db=Math.hypot(pt[0]-pl.sx(0),pt[1]-pl.sy(b));
      return da<=db?'a':'b';
    },(id,pt)=>{
      const g=pl.clampSnap(pl.mx(pt[0]),pl.my(pt[1]),1);
      if(id==='a'){if(!g[0]||g[0]===a)return;a=g[0];}
      if(id==='b'){if(!g[1]||g[1]===b)return;b=g[1];}
      paint();
    });
    paint();
  }

  /* 11. General Form ax + by + c = 0 Lab */
  function labGeneralForm(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let a=2,b=3,c=-6;
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'பொது வடிவம் ax + by + c = 0 வரைபடம்':'Interactive general form ax + by + c = 0 plane'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);

    const sA=makeSlider('a (x coeff)',-4,4,1,a,v=>{if(v===0&&b===0){sA.setVal(a);return;}a=v;paint();});
    const sB=makeSlider('b (y coeff)',-4,4,1,b,v=>{if(v===0&&a===0){sB.setVal(b);return;}b=v;paint();});
    const sC=makeSlider('c (constant)',-8,8,1,c,v=>{c=v;paint();});
    const readout=el('div','g10ch4-readout');
    host.append(sA.row,sB.row,sC.row,svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.scale,readout);

    function paint(){
      sceneG.replaceChildren();
      const info=math.lineFromGeneral(a,b,c);
      const seg=pl.clipLine(a,b,c);
      if(seg)sceneG.append(svgEl('line',{x1:pl.sx(seg[0][0]),y1:pl.sy(seg[0][1]),x2:pl.sx(seg[1][0]),y2:pl.sy(seg[1][1]),stroke:'#1F5E72','stroke-width':2.5}));
      if(info.yInt!==null&&info.yInt>=-4&&info.yInt<=4){
        sceneG.append(svgEl('circle',{cx:pl.sx(0),cy:pl.sy(info.yInt),r:4.5,fill:'#6E2933',stroke:'#FFFFFF','stroke-width':1.5}));
      }
      if(info.xInt!==null&&info.xInt>=-5&&info.xInt<=5){
        sceneG.append(svgEl('circle',{cx:pl.sx(info.xInt),cy:pl.sy(0),r:4.5,fill:'#3F5D3A',stroke:'#FFFFFF','stroke-width':1.5}));
      }
      annotation.layout([]);
      const lhs=`${a}x${b>=0?'+'+b:b}y${c>=0?'+'+c:c}=0`;
      if(info.vertical){
        tex(readout,`\\begin{aligned}${lhs}\\implies x&=${fmt(info.xInt,2)}\\\\\\text{Slope }m&=\\text{Undefined}\\end{aligned}`,`${lhs}: vertical line x=${fmt(info.xInt)}`);
      }else{
        const mTex=fracTex(-a,b),yIntTex=fracTex(-c,b);
        tex(readout,`\\begin{aligned}${lhs}\\\\m=${mTex},&\\;y\\text{-int}=${yIntTex}\\end{aligned}`,`${lhs}: m=${fmt(info.m)}, y-int=${fmt(info.yInt)}`);
      }
    }
    paint();
  }

  /* 12. Parallel & Perpendicular Families in General Form Lab */
  function labGeneralFamily(host,lang){
    const ta=lang==='ta';
    const pl=makePlane(320,206,-5,5,-4,4);
    let mode=1,k=-4; // Base line: 3x - 2y + 2 = 0 (a=3, b=-2)
    const a=3,b=-2,c=2;
    const svg=svgEl('svg',{viewBox:'0 0 320 206',class:'g10ch4-svg',role:'img','aria-label':ta?'பொது வடிவில் இணை மற்றும் செங்குத்துக் கோட்டுக் குடும்பம்':'Parallel and perpendicular general-form families'});
    const gridG=svgEl('g'),sceneG=svgEl('g');pl.drawAxes(gridG);svg.append(gridG,sceneG);

    const tabs=makeTabs(
      ta?['இணை (3x−2y+k=0)','செங்குத்து (2x+3y+k=0)']:['Parallel (3x−2y+k=0)','Perpendicular (2x+3y+k=0)'],
      1,idx=>{mode=idx;tabs.sync(idx);paint();},
      ta?'கோட்டுக் குடும்பம்':'Line family'
    );
    const sK=makeSlider(ta?'மாறிலி k':'Constant k',-10,10,1,k,v=>{k=v;paint();});
    const readout=el('div','g10ch4-readout');
    host.append(tabs.bar,sK.row,svg);
    const annotation=interactivePointLabels(svg,sceneG,pl,lang,paint);
    host.append(annotation.scale,readout);

    function paint(){
      sceneG.replaceChildren();
      const seg1=pl.clipLine(a,b,c);
      if(seg1)sceneG.append(svgEl('line',{x1:pl.sx(seg1[0][0]),y1:pl.sy(seg1[0][1]),x2:pl.sx(seg1[1][0]),y2:pl.sy(seg1[1][1]),stroke:'#1F5E72','stroke-width':2.4}));
      const a2=mode===0?a:2,b2=mode===0?b:3;
      const seg2=pl.clipLine(a2,b2,k);
      const rel=math.generalRelation(a,b,c,a2,b2,k);
      if(seg2&&rel.kind!=='coincident')sceneG.append(svgEl('line',{x1:pl.sx(seg2[0][0]),y1:pl.sy(seg2[0][1]),x2:pl.sx(seg2[1][0]),y2:pl.sy(seg2[1][1]),stroke:'#6E2933','stroke-width':2.4}));
      annotation.layout([]);
      if(rel.kind==='coincident'){
        const title=ta?'இரு கோடுகளும் ஒன்றே':'The two lines coincide';
        tex(readout,'L_1=L_2:\\quad 3x-2y+2=0',title);
        readout.append(el('p','g10ch4-drag-note',title));
      }else if(mode===0){
        tex(readout,`\\begin{aligned}L_1:&\\;3x-2y+2=0\\\\L_2:&\\;3x-2y${k>=0?'+'+k:k}=0\\\\a_1b_2-a_2b_1&=${rel.det}\\;(\\parallel)\\end{aligned}`,`Parallel family: 3x − 2y + (${k}) = 0 (a₁b₂ − a₂b₁ = ${rel.det})`);
      }else{
        tex(readout,`\\begin{aligned}L_1:&\\;3x-2y+2=0\\\\L_2:&\\;2x+3y${k>=0?'+'+k:k}=0\\\\a_1a_2+b_1b_2&=${rel.dot}\\;(\\perp)\\end{aligned}`,`Perpendicular family: 2x + 3y + (${k}) = 0 (a₁a₂ + b₁b₂ = ${rel.dot})`);
      }
    }
    paint();
  }

  const BUILDERS={
    'distance-midpoint':labDistanceMidpoint,
    'area-triangle':labAreaTriangle,
    'collinearity':labCollinearity,
    'area-quadrilateral':labAreaQuad,
    'inclination-slope':labInclinationSlope,
    'parallel-perp-slopes':labParallelPerpSlopes,
    'axes-parallel':labAxesParallel,
    'slope-intercept':labSlopeIntercept,
    'point-slope':labPointSlope,
    'intercept-form':labInterceptForm,
    'general-form':labGeneralForm,
    'general-family':labGeneralFamily
  };

  function renderGlance(stage,host,lang){
    if(!host||!stage)return;
    host.replaceChildren();
    const id=stage.glanceVisual||stage.visual?.id;
    const pl=makePlane(240,118,-4,4,-2.5,2.5);
    const svg=svgEl('svg',{viewBox:'0 0 240 118',class:'g10ch4-glance-svg',role:'img','aria-label':stage.title?.[lang]||stage.title?.en||'Coordinate diagram'});
    const axes=svgEl('g'),g=svgEl('g');pl.drawAxes(axes);
    const previewLine=([x1,y1],[x2,y2],id,stroke,width=2.2)=>svgEl('line',{
      x1:pl.sx(x1),y1:pl.sy(y1),x2:pl.sx(x2),y2:pl.sy(y2),'data-dg-preview-line':id,stroke,'stroke-width':width
    });
    if(id==='distance-midpoint'){
      g.append(svgEl('line',{x1:pl.sx(-3),y1:pl.sy(-1),x2:pl.sx(3),y2:pl.sy(-1),stroke:'#525B62','stroke-width':1.1,'stroke-dasharray':'3 2'}));
      g.append(svgEl('line',{x1:pl.sx(3),y1:pl.sy(-1),x2:pl.sx(3),y2:pl.sy(2),stroke:'#525B62','stroke-width':1.1,'stroke-dasharray':'3 2'}));
      g.append(svgEl('line',{x1:pl.sx(-3),y1:pl.sy(-1),x2:pl.sx(3),y2:pl.sy(2),stroke:'#1F5E72','stroke-width':2.2}));
      g.append(svgEl('circle',{cx:pl.sx(0),cy:pl.sy(0.5),r:4,fill:'#6E2933'}));
    }else if(id==='area-triangle'){
      g.append(svgEl('polygon',{points:`${pl.sx(-2.5)},${pl.sy(-1)} ${pl.sx(0.5)},${pl.sy(2)} ${pl.sx(3)},${pl.sy(0)}`,fill:'rgba(110,41,51,.18)',stroke:'#6E2933','stroke-width':2}));
    }else if(id==='collinearity'){
      g.append(svgEl('line',{x1:pl.sx(-3),y1:pl.sy(-1.5),x2:pl.sx(3),y2:pl.sy(1.5),stroke:'#3F5D3A','stroke-width':2.2}));
      for(const p of [[-3,-1.5],[0,0],[3,1.5]])g.append(svgEl('circle',{cx:pl.sx(p[0]),cy:pl.sy(p[1]),r:3.8,fill:'#3F5D3A'}));
    }else if(id==='area-quadrilateral'){
      g.append(svgEl('polygon',{points:`${pl.sx(-2.5)},${pl.sy(-1.5)} ${pl.sx(2.5)},${pl.sy(-1.5)} ${pl.sx(2)},${pl.sy(1.8)} ${pl.sx(-1.5)},${pl.sy(1.5)}`,fill:'rgba(31,94,114,.16)',stroke:'#1F5E72','stroke-width':2}));
    }else if(id==='inclination-slope'){
      const start=[-3,-1],end=[3,2];
      const dx=end[0]-start[0],dy=end[1]-start[1];
      const cx=pl.sx(start[0]-start[1]*dx/dy),cy=pl.sy(0),radius=16;
      const scale=radius/Math.hypot(dx,dy);
      g.append(previewLine(start,end,'inclination','#6E2933'));
      g.append(svgEl('path',{d:`M ${cx+radius} ${cy} A ${radius} ${radius} 0 0 0 ${cx+dx*scale} ${cy-dy*scale}`,
        'data-dg-inclination-arc':'',fill:'none',stroke:'#1F5E72','stroke-width':1.5}));
    }else if(id==='parallel-perp-slopes'||id==='general-family'){
      const vector=[3,1.5];
      const normal=[-vector[1]*2.2/vector[0],2.2];
      g.append(previewLine(vector.map(n=>-n),vector,'reference','#1F5E72',2.1));
      g.append(previewLine(normal,normal.map(n=>-n),'perpendicular','#6E2933',2.1));
    }else if(id==='axes-parallel'){
      g.append(svgEl('line',{x1:pl.sx(-3.5),y1:pl.sy(1.5),x2:pl.sx(3.5),y2:pl.sy(1.5),stroke:'#6E2933','stroke-width':2.2}));
      g.append(svgEl('line',{x1:pl.sx(2),y1:pl.sy(-2.2),x2:pl.sx(2),y2:pl.sy(2.2),stroke:'#1F5E72','stroke-width':2.2}));
    }else if(id==='intercept-form'){
      const a=2.3,b=1.5;
      const point=x=>[x,b*(1-x/a)];
      g.append(previewLine(point(-1),point(3.5),'intercept','#1F5E72'));
      g.append(svgEl('circle',{cx:pl.sx(a),cy:pl.sy(0),r:3.8,fill:'#6E2933','data-dg-preview-intercept':'x'}));
      g.append(svgEl('circle',{cx:pl.sx(0),cy:pl.sy(b),r:3.8,fill:'#3F5D3A','data-dg-preview-intercept':'y'}));
    }else{
      g.append(svgEl('line',{x1:pl.sx(-3),y1:pl.sy(-1),x2:pl.sx(3),y2:pl.sy(2),stroke:'#1F5E72','stroke-width':2.2}));
      g.append(svgEl('circle',{cx:pl.sx(0),cy:pl.sy(0.5),r:3.8,fill:'#6E2933'}));
    }
    svg.append(axes,g);host.append(svg);
    const annotation=interactivePointLabels(svg,g,pl,lang,()=>annotation.layout([]));
  }

  function mount(stage,host,lang='en'){
    if(!host||!stage)return;
    host.replaceChildren();
    const id=stage.visual?.id;
    const fn=BUILDERS[id];
    const box=el('div','g10ch4-lab');
    box.dataset.labId=id||'';
    if(fn)fn(box,lang==='ta'?'ta':'en');
    host.append(box);
  }

  window.TriggleG10Ch5Labs=Object.freeze({
    mount,
    renderGlance,
    math,
    ids:Object.keys(BUILDERS)
  });
})();
