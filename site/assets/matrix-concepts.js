/* Original, accessible interactive scenes for Grade 12 Chapter 1.
   Textbook order; exact arithmetic via TriggleMatrixMath; zero native dropdowns. */
(function () {
  'use strict';
  const M=window.TriggleMatrixMath,KEY='triggle-g12-ch1-concepts-v1';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tex=(src,display=false)=>{
    if(window.katex&&typeof window.katex.renderToString==='function'){
      try{return window.katex.renderToString(src,{displayMode:display,throwOnError:false,trust:false,strict:'ignore',output:'htmlAndMathml'});}
      catch{}
    }
    return '<code>'+esc(src)+'</code>';
  };
  const scenes=[
    {id:'cofactor',title:'Cofactor X-Ray',section:'1.1 · 1.2.1',pages:'1–4',
      question:'What stays when a row and a column disappear?',
      meaning:'Deleting entry (i, j)’s row and column leaves a smaller determinant called its minor; adding the checkerboard sign gives its cofactor.',
      why:'Transposing the cofactor matrix places each cofactor beside the matching row so A · adj(A) collapses to |A|I.',
      rule:'\\begin{aligned}C_{ij} &= (-1)^{i+j} M_{ij}\\\\\\operatorname{adj}(A) &= [C_{ij}]^T\\end{aligned}',
      check:'A cofactor sits in row 1, column 2. Which sign multiplies its minor?',options:['+','−'],answer:1,
      feedback:['The signs alternate. At (1, 2), 1 + 2 is odd, so the sign is negative.','Yes. (−1)¹⁺² = −1; multiply the minor by −1.'],
      proof:'A is a matrix: an arrangement of numbers in rows and columns. Its order is rows × columns. The entry aᵢⱼ is in row i, column j. For a square matrix, det(A), also written |A|, is a number. Delete row i and column j; the determinant of what remains is the minor Mᵢⱼ. The cofactor is Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ (the textbook uses Aᵢⱼ). Arrange these in a cofactor matrix, then transpose: row i, column j moves to row j, column i. That transpose is adj(A). Cofactor expansion gives A adj(A) = adj(A) A = det(A) I. Matching rows give det(A); mismatched rows give zero because they correspond to a determinant with repeated rows.'},
    {id:'undo',title:'Undo Machine',section:'1.2.2',pages:'4–5',
      question:'Can every transformation be undone?',
      meaning:'An inverse matrix A⁻¹ sends every transformed point AP right back to its exact starting point P.',
      why:'The absolute determinant measures area scaling. When |A| = 0, a 2D region collapses onto a line or a point. Distinct inputs can then share the same output.',
      rule:'A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}(A), \\quad |A| \\neq 0',
      check:'If a square is flattened to a line, can one inverse recover every original point?',options:['Yes','No'],answer:1,
      feedback:['Several original points now share an output. An inverse cannot know which one to recover.','Exactly. Information was lost, so a matrix inverse does not exist.'],
      proof:'I is the identity matrix: multiplying by I leaves every input unchanged. A⁻¹ means an inverse matrix, not entry-by-entry reciprocals. It must satisfy both AA⁻¹ = I and A⁻¹A = I. If det(A) ≠ 0, the adjoint identity can be divided by this nonzero number, giving A⁻¹ = adj(A)/det(A). If an inverse existed when det(A) = 0, taking determinants of AA⁻¹ = I would give 0 = 1, a contradiction. In two dimensions |det(A)| is the area scale; a negative determinant reverses orientation. This area picture is specifically a 2D interpretation. To multiply matrices, take each row of the left matrix dotted with each column of the right. Inner dimensions must agree.'},
    {id:'order',title:'Order Matters',section:'1.2.3',pages:'6–11',
      question:'Which action must Undo reverse first?',
      meaning:'In the product ABv, matrix B transforms v first and matrix A transforms the result second.',
      why:'To return to v, you must undo the last action (A) before undoing the first action (B), just like removing shoes before socks.',
      rule:'(AB)^{-1} = B^{-1}A^{-1}',
      check:'For invertible A and B, which matrix undoes AB?',options:['A⁻¹B⁻¹','B⁻¹A⁻¹'],answer:1,
      feedback:['With column vectors AB applies B first, then A. Undo must remove A first, then B.','Yes. (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = I.'],
      proof:'Let A and B be nonsingular square matrices of the same order. For a column vector v, ABv applies B, then A. To undo, apply A⁻¹, then B⁻¹: the combined inverse is B⁻¹A⁻¹. Both product orders give I by associativity. Other identities: (A⁻¹)⁻¹ = A; det(A⁻¹) = 1/det(A); (Aᵀ)⁻¹ = (A⁻¹)ᵀ; (λA)⁻¹ = (1/λ)A⁻¹ for λ ≠ 0. Transposing AA⁻¹ = I reverses the factors and proves the transpose identity. For cancellation, AB = AC implies B = C only if A is invertible: multiply on the left by A⁻¹. Similarly BA = CA needs multiplication on the right. A singular zero matrix is a counterexample to cancellation.'},
    {id:'frames',title:'Two Reference Frames',section:'1.2.4',pages:'12–13',
      question:'Does turning the axes move the point?',
      meaning:'Rotating a point by +θ moves it forward, while rotating the axes by +θ makes a fixed point appear turned by −θ.',
      why:'Orthogonal rotation matrices satisfy R(θ)⁻¹ = R(θ)ᵀ = R(−θ), preserving distances and flipping only the sine signs.',
      rule:'\\begin{aligned}R(\\theta) &= \\begin{bmatrix}\\cos\\theta & -\\sin\\theta\\\\\\sin\\theta & \\cos\\theta\\end{bmatrix}\\\\R(-\\theta) &= R(\\theta)^T\\end{aligned}',
      check:'Axes turn 90° counterclockwise. A fixed point has old coordinates (2, 0). Its new coordinates are…',options:['(0, 2)','(0, −2)'],answer:1,
      feedback:['That is the active rotation of the point. With rotated axes, the fixed point lies along the negative new Y-axis.','Yes. Turning the reference frame uses the inverse rotation.'],
      proof:'Angles here are counterclockwise. Define R(θ) = [[cosθ, −sinθ], [sinθ, cosθ]]. Active rotation: a point moves, fixed axes remain, p′ = R(θ)p. Passive rotation: the point stays fixed and axes turn; new coordinates = R(−θ) old coordinates = R(θ)ᵀ old coordinates. Thus X = x cosθ + y sinθ and Y = −x sinθ + y cosθ. Both 2025 editions on p12 correctly state old = W new and W⁻¹ = Wᵀ. The subsequent expanded inverse product repeats the active signs inconsistently. This lesson follows the correct inverse matrix. Since cos²θ + sin²θ = 1, det(R) = 1 and RᵀR = I; R is orthogonal.'},
    {id:'secret',title:'Secret Message',section:'1.2.5',pages:'14–15',
      question:'How does the same key let us recover letters?',
      meaning:'Letters become number pairs P; multiplying on the right by an invertible key K scrambles them into coded rows PK.',
      why:'Because KK⁻¹ = I, multiplying the coded matrix PK on the right by K⁻¹ cancels K and restores every original letter pair.',
      rule:'\\begin{aligned}C &= PK\\\\CK^{-1} &= P(KK^{-1}) = P\\end{aligned}',
      check:'Why must the encoding key be invertible?',options:['To recover every input','To make numbers large'],answer:0,
      feedback:['Yes. Multiplying each coded row by the inverse restores the original row.','Large numbers do not ensure recovery. The key must have an inverse.'],
      proof:'This is an original 2×2 classroom model, simplified from the textbook’s 3×3 example. A = 1, …, Z = 26; blank = 0. Pair the letters into a row p. With encoding key K, coded row c = pK. Decoding on the right gives cK⁻¹ = p(KK⁻¹) = p. This row-vector convention matches the textbook’s post-multiplication; it differs from the column-vector convention in the transformation scenes. No modular arithmetic is used. An invertible real key suffices for this exact arithmetic demonstration. This is not modern secure encryption.'},
    {id:'rows',title:'Row Workshop',section:'1.3.1 · 1.3.2',pages:'16–18',
      question:'Can we simplify without changing the solution set?',
      meaning:'Swapping rows, scaling a row by a nonzero number, or adding a multiple of another row reshapes equations into echelon form.',
      why:'Every legal elementary row operation is reversible, so every solution of the original equations remains a solution after each step.',
      rule:'\\begin{aligned}&R_i \\leftrightarrow R_j, \\quad R_i \\rightarrow kR_i\\;(k\\neq 0)\\\\&R_i \\rightarrow R_i + kR_j\\end{aligned}',
      check:'Which row scaling is illegal as an elementary operation?',options:['Multiply by −2','Multiply by 0'],answer:1,
      feedback:['Multiplication by any nonzero scalar can be reversed. It is legal.','Yes. Multiplying by zero destroys the original equation.'],
      proof:'Allowed elementary row operations: interchange two rows; multiply a row by a nonzero scalar; add a multiple of a different row. Each operation has an inverse, so applying it to every entry of an augmented row preserves the solution set. A pivot is the first nonzero entry in a nonzero row. Echelon form puts zero rows at the bottom and each later pivot strictly to the right of the preceding pivot. The pivot entries need not be 1. Column operations also preserve rank, but generally change the meaning of variables in AX = B; they cannot be used as unchanged-equation row steps. Here all operations are row operations.'},
    {id:'identity',title:'Independence → Inverse',section:'1.3.3 · 1.3.4',pages:'19–27',
      question:'How many rows contribute a new direction?',
      meaning:'Rank ρ(A) counts the genuinely independent rows — the surviving pivots after row reduction.',
      why:'In Gauss–Jordan elimination, the same row steps that turn A into I apply E = A⁻¹ to I, producing [I | A⁻¹].',
      rule:'\\begin{aligned}\\rho(A) &= \\text{pivots}\\\\{}[A \\mid I] &\\to [I \\mid A^{-1}]\\quad (|A|\\ne0)\\end{aligned}',
      check:'A 3-column matrix has two pivots. How many independent rows does it have?',options:['2','3'],answer:0,
      feedback:['Yes. Rank is the number of pivots, here 2.','Columns do not determine row independence. Count pivots in echelon form.'],
      proof:'The rank ρ(A) is the order of the largest nonzero minor; equivalently it is the number of pivots after elimination, or the number of independent rows. A nonzero row can still be dependent, so count pivots after reducing. Rank is unchanged by reversible elementary row/column operations. The zero matrix has rank 0. For Gauss–Jordan, put the identity beside A: [A | I]. Apply each entire row operation to both sides. If operations together form E and EA = I, then E = A⁻¹, so [A | I] → [I | A⁻¹]. If A is singular its left side cannot become I; do not label the right block as an inverse.'},
    {id:'systems',title:'Intersection Lab',section:'1.4.1–1.4.3',pages:'27–37',
      question:'When do two equations agree on one point?',
      meaning:'A linear system AX = B asks where the graphs of the equations intersect simultaneously.',
      why:'When |A| ≠ 0, matrix inversion, Cramer’s rule, and Gaussian elimination all locate the exact same unique intersection.',
      rule:'\\begin{aligned}&\\Delta=|A|\\ne0\\\\&AX=B\\implies X=A^{-1}B\\\\&x_j=\\dfrac{\\Delta_j}{\\Delta}\\end{aligned}',
      check:'Two distinct parallel lines have…',options:['One solution','No solution','Infinitely many'],answer:1,
      feedback:['A solution must lie on both lines. Distinct parallel lines never meet.','Yes. No point satisfies both equations.','Coincident lines have infinitely many points in common; distinct parallel lines have none.'],
      proof:'Choose unknowns x and y, translate each condition into an equation, and put coefficients in A, unknowns into the column X, constants into the column B. The system is AX = B. A solution satisfies every equation, so in 2D it is a common point of the lines. If A is square and det(A) ≠ 0, X = A⁻¹B. Cramer’s rule uses xⱼ = det(Aⱼ)/det(A), replacing column j of A with B; it has the same nonzero-determinant condition for a unique solution. Gaussian elimination applies reversible row operations to [A | B], then back-substitutes; it also detects dependent or contradictory equations. With det(A) = 0, do not use division by the determinant to decide between no solution and infinitely many.'},
    {id:'consistency',title:'Consistency Scanner',section:'1.5.1 · 1.5.2',pages:'38–47',
      question:'Does the right-hand side add a contradiction?',
      meaning:'Comparing ρ(A) and ρ([A | B]) tells immediately whether AX = B has one, infinitely many, or zero solutions.',
      why:'A contradiction row [0 … 0 | c] with c ≠ 0 raises ρ([A | B]) above ρ(A); otherwise n − ρ(A) unknowns stay free.',
      rule:'\\begin{aligned}\\rho(A) = \\rho([A \\mid B])\\\\\\iff AX = B\\text{ is consistent}\\end{aligned}',
      check:'ρ(A) = ρ([A | B]) = 2 and there are 3 unknowns. The system has…',options:['One solution','Infinitely many','No solution'],answer:1,
      feedback:['Equal ranks ensure consistency, but rank 2 leaves one of the 3 unknowns free.','Yes. There is one free variable: n − ρ(A) = 3 − 2 = 1.','The ranks agree, so the system is consistent. A free variable gives infinitely many solutions.'],
      proof:'[A | B] is the augmented matrix: coefficients and constants side by side. The Rouché–Capelli theorem says AX = B is consistent if and only if ρ(A) = ρ([A | B]). A row [0 … 0 | c] with c ≠ 0 asserts 0 = c and causes inconsistency. For n unknowns, equal ranks n give one solution; equal ranks below n give n − ρ(A) free variables and infinitely many real solutions. Homogeneous means B = 0. Then X = 0 is always a solution, so the ranks always agree. Nontrivial (nonzero) solutions exist exactly when ρ(A) < n. This also works for rectangular matrices; a determinant criterion alone is only for square matrices.'}
  ];
  const f=x=>typeof x==='string'?esc(x):(()=>{const a=M.q(x);return a.d===1?esc(a.n):'<math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="'+esc(M.fmt(a))+'"><mfrac><mn>'+a.n+'</mn><mn>'+a.d+'</mn></mfrac></math>';})();
  function mat(A,label='matrix',opts={}) {
    const desc=A.map(r=>r.map(x=>typeof x==='string'?x:M.fmt(x)).join(', ')).join('; ');
    return '<span class="mc-matrix-wrap"><table class="mc-matrix'+(opts.transpose?' mc-transpose':'')+'" aria-label="'+esc(label+': '+desc)+'"><tbody>'+A.map((r,i)=>'<tr>'+r.map((x,j)=>{
      const cls=[opts.split===j?'mc-divider':'',opts.cell&&opts.cell[0]===i&&opts.cell[1]===j?'mc-selected':'',opts.fade&&(opts.cell[0]===i||opts.cell[1]===j)?'mc-cut':'',opts.pivots&&opts.pivots[i]===j?'mc-pivot':''].filter(Boolean).join(' ');
      return '<td class="'+cls+'" style="--dx:'+((i-j)*44)+'px;--dy:'+((j-i)*44)+'px">'+(opts.tap?'<button type="button" data-cell="'+i+','+j+'" aria-label="Row '+(i+1)+', column '+(j+1)+', value '+esc(M.fmt(x))+'" aria-pressed="'+String(opts.cell[0]===i&&opts.cell[1]===j)+'">'+f(x)+'</button>':f(x))+'</td>';
    }).join('')+'</tr>').join('')+'</tbody></table></span>';
  }
  const point=p=>'('+p.map(x=>typeof x==='object'?M.fmt(x):Math.abs(x)<1e-9?'0':Number(x.toFixed(2))).join(', ')+')';
  const OX=170,OY=126,UNIT=30;
  const xy=p=>[Number((OX+p[0]*UNIT).toFixed(1)),Number((OY-p[1]*UNIT).toFixed(1))];
  function plane(content,label,axes='') {
    let grid='';
    for(let i=-4;i<=4;i++){
      const gx=OX+i*UNIT;
      if(gx>=34&&gx<=306)grid+='<line x1="'+gx+'" y1="18" x2="'+gx+'" y2="234" class="mc-grid-line"/>';
    }
    for(let j=-3;j<=3;j++){
      const gy=OY+j*UNIT;
      if(gy>=18&&gy<=234)grid+='<line x1="34" y1="'+gy+'" x2="306" y2="'+gy+'" class="mc-grid-line"/>';
    }
    return '<svg class="mc-plane" viewBox="0 0 340 248" role="img" aria-label="'+esc(label)+'"><title>'+esc(label)+'</title>'+
      '<defs>'+
      '<marker id="mc-arr-primary" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1.5L9 5L1 8.5Z" class="mc-arr-primary"/></marker>'+
      '<marker id="mc-arr-ghost" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M1 1.5L9 5L1 8.5Z" class="mc-arr-ghost"/></marker>'+
      '<marker id="mc-arr-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 2L9 5L1 8Z" class="mc-arr-axis"/></marker>'+
      '</defs>'+
      grid+
      '<line x1="28" y1="'+OY+'" x2="314" y2="'+OY+'" class="mc-axis-line" marker-end="url(#mc-arr-axis)"/>'+
      '<line x1="'+OX+'" y1="238" x2="'+OX+'" y2="14" class="mc-axis-line" marker-end="url(#mc-arr-axis)"/>'+
      '<text x="319" y="'+(OY+4)+'" class="mc-axis-label">x</text>'+
      '<text x="'+(OX+7)+'" y="17" class="mc-axis-label">y</text>'+
      '<text x="'+(OX-11)+'" y="'+(OY+14)+'" class="mc-tick-label">0</text>'+
      '<text x="'+(OX+UNIT-3)+'" y="'+(OY+14)+'" class="mc-tick-label">1</text>'+
      '<text x="'+(OX-12)+'" y="'+(OY-UNIT+4)+'" class="mc-tick-label">1</text>'+
      axes+content+'</svg>';
  }
  const dot=(p,label,kind='primary',dx=8,dy=-9)=>{
    const [x,y]=xy(p);
    const tx=Math.max(16,Math.min(286,x+dx));
    const ty=Math.max(18,Math.min(238,y+dy));
    return '<circle cx="'+x+'" cy="'+y+'" r="5.2" class="mc-dot-'+kind+'"/><text x="'+tx+'" y="'+ty+'" class="mc-pt-label mc-pt-'+kind+'">'+esc(label)+'</text>';
  };
  const segment=(p,q,cls,marker='')=>{
    const a=xy(p),b=xy(q);
    return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" class="'+cls+'"'+(marker?' marker-end="url(#'+marker+')"':'')+'/>';
  };
  function mount(container,opts={}) {
    const root=document.createElement('section');root.className='matrix-concepts';root.dataset.view='index';root.setAttribute('aria-label','Explore matrices and determinants');container.append(root);
    let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{}
    const states=Array.from({length:scenes.length},(_,i)=>saved.scenes?.[i]&&typeof saved.scenes[i]==='object'?saved.scenes[i]:{});
    let active=Number.isInteger(opts.initialConcept)&&opts.initialConcept>=0&&opts.initialConcept<scenes.length?opts.initialConcept:0;
    const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify({active,scenes:states}));}catch{}};
    const set=(key,val)=>{states[active][key]=val;persist();};
    const setting=(key,fallback,allowed)=>allowed.includes(states[active][key])?states[active][key]:fallback;
    root.innerHTML='<div class="sp2-index-view" data-index-view><nav id="mc-index" class="mc-index" aria-label="Choose a matrix concept">'+scenes.map((s,i)=>'<button type="button" data-scene="'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span><b>'+esc(s.title)+'</b><small>'+esc(s.question)+'</small></button>').join('')+'</nav></div>'+
      '<div class="sp2-detail-view" data-detail-view hidden><div class="sp2-detail-navigation">'+
      '<button type="button" class="sp2-back-index" data-index-toggle>← Back to concepts</button>'+
      '<span class="mc-step-badge" data-step-badge></span></div>'+
      '<article data-scene-panel></article><nav class="mc-navigation" data-adaptive-dock aria-label="Concept navigation">'+
      '<button type="button" data-prev>← Previous idea</button><button type="button" data-next>Next idea →</button></nav>'+
      '<div class="mc-end"><button type="button" data-exercises>Practise chapter exercises ↗</button></div></div>';
    const panel=root.querySelector('[data-scene-panel]'),index=root.querySelector('#mc-index'),indexButton=root.querySelector('[data-index-toggle]');
    const indexView=root.querySelector('[data-index-view]'),detailView=root.querySelector('[data-detail-view]');
    const stepBadge=root.querySelector('[data-step-badge]');
    indexButton.onclick=()=>showIndex(true);
    root.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>show(+b.dataset.scene,true));
    root.querySelector('[data-prev]').onclick=()=>show(active-1,true);
    root.querySelector('[data-next]').onclick=()=>active===scenes.length-1?showIndex(true):show(active+1,true);
    root.querySelector('[data-exercises]').onclick=()=>opts.onExercises?.();
    function showIndex(focus=false,notify=true){
      root.dataset.view='index';indexView.hidden=false;detailView.hidden=true;
      if(notify)opts.onConcept?.(null,true);
      if(focus){index.querySelector('button')?.focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'auto'});}
    }
    function exerciseLink(exercise){
      const available=opts.availableExercises?.includes(exercise),b=root.querySelector('[data-exercises]');
      b.textContent=available?'Practise Exercise '+exercise+' ↗':'Open chapter exercises ↗';
      b.onclick=()=>available?opts.onExercise?.(exercise):opts.onExercises?.();
    }
    /* Inline accessible segmented / chip control — replaces every native <select>. */
    function picker(label,key,items,initial,callback,extraClass='') {
      const id='mc-lbl-'+active+'-'+key;
      const el=document.createElement('div');
      el.className='mc-control'+(extraClass?' '+extraClass:'');
      el.setAttribute('role','group');
      el.setAttribute('aria-labelledby',id);
      el.dataset.control=key;
      el.dataset.value=String(initial);
      el.innerHTML='<span id="'+id+'" class="mc-control-label">'+esc(label)+'</span><div class="mc-chip-row">'+
        items.map(([v,t])=>'<button type="button" class="mc-chip" data-option="'+esc(v)+'" aria-pressed="'+String(String(v)===String(initial))+'">'+esc(t)+'</button>').join('')+
        '</div>';
      const buttons=[...el.querySelectorAll('.mc-chip')];
      function choose(val,invoke=true){
        const focused=el.contains(document.activeElement);
        el.dataset.value=String(val);
        buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.option===String(val))));
        set(key,String(val));
        if(invoke){
          callback(String(val));
          if(focused&&!el.isConnected){
            panel.querySelector('[data-control="'+key+'"] [aria-pressed="true"]')?.focus({preventScroll:true});
          }
        }
      }
      buttons.forEach((btn,idx)=>{
        btn.onclick=()=>choose(btn.dataset.option,true);
        btn.onkeydown=e=>{
          if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();const next=buttons[(idx+1)%buttons.length];next.focus();choose(next.dataset.option,true);}
          else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();const prev=buttons[(idx-1+buttons.length)%buttons.length];prev.focus();choose(prev.dataset.option,true);}
        };
      });
      el._setValue=val=>choose(val,false);
      panel.querySelector('[data-controls]').append(el);
      return el;
    }
    function actionRow(){
      let row=panel.querySelector('[data-actions]');
      if(!row){row=document.createElement('div');row.className='mc-actions';row.dataset.actions='';panel.querySelector('[data-controls]').append(row);}
      return row;
    }
    function button(label,action,key,primary=false){
      const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.action=key;
      b.className=primary?'mc-primary':'mc-secondary-btn';
      b.onclick=action;actionRow().append(b);return b;
    }
    function visual(html){
      const view = panel.querySelector('[data-visual]');
      view.innerHTML = html;
      if (![5,7].includes(active)) return;
      const stage = panel.querySelector('.mc-stage');
      // These keys explain the notation. Keep the live matrix and controls adjacent.
      panel.querySelector('.mc-key')?.remove();
      const key = document.createElement('div');
      key.className = 'mc-key';
      key.append(view.querySelector('.mc-caption'));
      if(active===7) key.append(view.querySelector('.mc-equation'));
      stage.after(key);
    }
    const result=html=>{panel.querySelector('[data-result]').innerHTML=html;};
    const takeaway=text=>{panel.querySelector('[data-takeaway]').textContent=text;};
    function show(i,navigate=false){
      if(i<0||i>=scenes.length)return;active=i;persist();root.dataset.view='lesson';indexView.hidden=true;detailView.hidden=false;
      opts.onConcept?.(i,!navigate);const s=scenes[i];
      if(stepBadge)stepBadge.textContent=(i+1)+' / '+scenes.length;
      root.querySelectorAll('[data-scene]').forEach((b,j)=>b.setAttribute('aria-current',j===i?'step':'false'));
      root.querySelector('[data-prev]').disabled=i===0;root.querySelector('[data-next]').textContent=i===scenes.length-1?'Back to concepts →':'Next idea →';
      panel.innerHTML=
        '<header class="mc-scene-heading"><p class="mc-scene-kicker">'+esc(s.title)+'</p><h3 tabindex="-1">'+esc(s.question)+'</h3></header>'+
        '<div class="mc-pedagogy" data-pedagogy>'+
          '<div class="mc-pedagogy-grid">'+
            '<div class="mc-pedagogy-item"><span class="mc-micro-label">What it means</span><p>'+esc(s.meaning)+'</p></div>'+
            '<div class="mc-pedagogy-item"><span class="mc-micro-label">Why it works</span><p>'+esc(s.why)+'</p></div>'+
          '</div>'+
          '<div class="mc-rule-box"><span class="mc-micro-label" id="mc-rule-label">Mathematical rule</span><div class="mc-rule-math" role="region" aria-labelledby="mc-rule-label" tabindex="0">'+tex(s.rule,true)+'</div></div>'+
        '</div>'+
        '<div class="mc-stage"><div class="mc-visual" data-visual></div><div class="mc-controls" data-controls></div><div class="mc-result" data-result role="status" aria-live="polite" aria-atomic="true"></div></div>'+
        '<p class="mc-takeaway" data-takeaway></p>'+
        '<div class="mc-secondary"><button type="button" data-proof>Understand deeper</button><button type="button" data-check-toggle aria-expanded="false">Predict & check</button></div>'+
        '<div class="mc-check" data-check hidden><p>'+esc(s.check)+'</p><div>'+s.options.map((o,j)=>'<button type="button" data-answer="'+j+'">'+esc(o)+'</button>').join('')+'</div><p data-feedback role="status"></p><button type="button" data-reason>Reveal the reasoning</button></div>';
      panel.querySelector('[data-check-toggle]').onclick=e=>{const el=panel.querySelector('[data-check]');el.hidden=!el.hidden;e.target.setAttribute('aria-expanded',String(!el.hidden));};
      panel.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{set('prediction',+b.dataset.answer);panel.querySelector('[data-feedback]').textContent=s.feedback[+b.dataset.answer];b.setAttribute('aria-pressed','true');panel.querySelectorAll('[data-answer]').forEach(other=>{if(other!==b)other.setAttribute('aria-pressed','false');});});
      panel.querySelector('[data-reason]').onclick=()=>{panel.querySelector('[data-feedback]').textContent=s.feedback[s.answer];};
      panel.querySelector('[data-proof]').onclick=()=>{
        const d=document.createElement('dialog');d.className='mc-dialog';d.setAttribute('aria-labelledby','mc-proof-title');
        d.innerHTML='<form method="dialog"><button type="submit" autofocus>Close ×</button></form><h3 id="mc-proof-title">'+esc(s.title)+' · why it works</h3>'+s.proof.split('. ').map(t=>'<p>'+esc(t)+(t.endsWith('.')?'':'.')+'</p>').join('')+'<small>Book anchor: §'+esc(s.section)+' · printed pp'+esc(s.pages)+'. Original teaching explanation.</small>';
        d.addEventListener('close',()=>d.remove());root.append(d);d.showModal();
      };
      [cofactor,undo,order,frames,secret,rows,identity,systems,consistency][i]();
      // Keep the complete, localized description on the control. The compact
      // notation also matches the displayed operation as rows are selected.
      const notation = {
        5:{kind:['R + kS','R ↔ S','kR']},
        7:{slope:['m = −1','m = 1'],method:['A⁻¹B','Cramer','R₂ − mR₁']}
      }[i];
      for (const [key,labels] of Object.entries(notation||{})) {
        panel.querySelectorAll('[data-control="'+key+'"] button').forEach((control,j)=>{
          control.setAttribute('aria-label',control.textContent);
          control.textContent=labels[j];
        });
      }
      if(i!==7)exerciseLink(i<5?'1.1':i<7?'1.2':null);
      if(navigate){panel.querySelector('h3').focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'instant'});}
    }
    function cofactor(){
      const size=setting('size','3',['2','3']),A=size==='3'?[[2,1,0],[1,3,2],[0,1,1]]:[[2,1],[1,3]],n=A.length;
      let cell=Array.isArray(states[active].cell)&&states[active].cell.length===2&&states[active].cell.every(x=>Number.isInteger(x)&&x>=0&&x<n)?states[active].cell:[0,1];
      let step=setting('step',0,[0,1,2,3]);
      picker('Matrix order','size',[['2','2 × 2'],['3','3 × 3']],size,()=>{set('cell',[0,1]);set('step',0);show(active);});
      const next=button('Reveal minor →',()=>{step=(step+1)%4;set('step',step);draw();},'cofactor-step',true);
      function draw(){
        const [i,j]=cell,sub=M.minorMatrix(A,i,j),minor=M.det(sub),co=M.cofactor(A,i,j),C=M.cofactors(A),adj=M.adjoint(A);
        const extra=step===0?'<p class="mc-caption">Tap an entry. Rows run across; columns run down.</p>':step<3?'<div class="mc-equation"><span>Surviving matrix</span>'+mat(sub,'Surviving submatrix')+'</div>':'<div class="mc-equation"><span>adj(A) = Cᵀ</span>'+mat(adj,'Adjoint of A',{transpose:true,cell:[j,i]})+'</div>';
        visual('<div class="mc-equation"><b>A =</b>'+mat(A,'Matrix A',{cell,tap:true,fade:step>0})+'</div>'+extra);
        panel.querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{
          const focused=document.activeElement===b;
          const key=b.dataset.cell;
          cell=key.split(',').map(Number);
          set('cell',cell);
          draw();
          if(focused)panel.querySelector('[data-cell="'+key+'"]').focus({preventScroll:true});
        });
        if(step===0)result('a<sub>'+(i+1)+(j+1)+'</sub> = '+f(A[i][j])+' · row '+(i+1)+', column '+(j+1)+'. Order: '+n+' × '+n+'.');
        if(step===1)result('M<sub>'+(i+1)+(j+1)+'</sub> = '+(n===3?f(sub[0][0])+' × '+f(sub[1][1])+' − '+f(sub[0][1])+' × '+f(sub[1][0])+' = ':'')+f(minor)+'<br><small>A minor is a determinant: one number.</small>');
        if(step===2)result('C<sub>'+(i+1)+(j+1)+'</sub> = '+((i+j)%2?'−1':'1')+' × ('+f(minor)+') = '+f(co)+'<div class="mc-signs" aria-label="Alternating cofactor signs">'+Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>(r+c)%2?'−':'+').join('　')).join('<br>')+'</div>');
        if(step===3)result('<span>C (cofactor matrix) =</span> '+mat(C,'Cofactor matrix',{cell})+'<br>C<sub>'+(i+1)+(j+1)+'</sub> moves to adj(A)<sub>'+(j+1)+(i+1)+'</sub>. det(A) = '+f(M.det(A))+'.');
        next.textContent=['Reveal minor →','Apply cofactor sign →','Transpose into adjoint →','Start again ↺'][step];
        takeaway(['An entry’s two indices tell you its row and column.','Delete the selected row and column; take the surviving determinant.','Cofactor = minor × checkerboard sign: (−1)ⁱ⁺ʲ.','The adjoint is the transpose of the cofactor matrix. A determinant is a number.'][step]);
      }draw();
    }
    function undo(){
      let t=+setting('height','1',['0','1','2']),phase=setting('phase',0,[0,1,2]);if(!t&&phase===2)phase=1;
      picker('Vertical scale','height',[['1','1 · invertible'],['2','2 · stretch'],['0','0 · flatten']],String(t),v=>{t=+v;phase=0;set('phase',0);draw();});
      const apply=button('Apply A →',()=>{phase=1;set('phase',phase);draw();},'apply',true),back=button('Undo with A⁻¹',()=>{phase=2;set('phase',phase);draw();},'undo');
      button('Reset',()=>{phase=0;set('phase',0);draw();},'reset');
      function draw(){
        const A=[[2,1],[0,t]],inv=M.inverse(A),square=[[0,0],[1,0],[1,1],[0,1]],current=phase===1?square.map(p=>M.numbers(M.product(A,p.map(x=>[x]))).flat()):square;
        const polygon=arr=>arr.map(x=>xy(x).join(',')).join(' '),P=[1,1],out=M.numbers(M.product(A,[[1],[1]])).flat(),cur=phase===1?out:P;
        const refVec=segment([0,0],P,'mc-line-ghost','mc-arr-ghost');
        const curVec=segment([0,0],cur,'mc-line-primary','mc-arr-primary');
        const labelDx=phase===1&&out[0]>=3?-26:8,labelDy=phase===1&&out[1]===0?-11:-10;
        const legend='<div class="mc-legend"><span><i class="mc-swatch-ghost"></i>Original</span><span><i class="mc-swatch-shape"></i>Transformed</span></div>';
        visual(plane('<polygon points="'+polygon(square)+'" class="mc-ghost"/><polygon points="'+polygon(current)+'" class="mc-shape"/>'+refVec+curVec+(phase===1?dot(P,'P','secondary',-18,-10):'')+dot(cur,phase===1?'AP '+point(out):'P (1, 1)','primary',labelDx,labelDy),'Unit square '+(phase===1?'after A':'at its original position'))+legend+'<div class="mc-equation"><b>A =</b>'+mat(A,'Transformation A')+'<span>det(A) = '+f(M.det(A))+'</span></div>');
        result(phase===0?'P = (1, 1). Predict its output, then apply A.':phase===1?'AP = '+point(out)+'<br><small>(2 × 1 + 1 × 1, 0 × 1 + '+t+' × 1)</small>'+(inv?'<br>The shape has '+(2*t)+' times its original area.':'<br>P = (1, 1) and Q = (2, −1) both map to (3, 0). Recovery is ambiguous.'):'A⁻¹(AP) = (1, 1).<div class="mc-equation"><span>A⁻¹ =</span>'+mat(inv,'Inverse of current A')+'</div><small>AA⁻¹ = '+(M.same(M.product(A,inv),M.identity(2))?'I':'error')+'; A⁻¹A = '+(M.same(M.product(inv,A),M.identity(2))?'I':'error')+'.</small>');
        back.disabled=!inv||phase!==1;apply.disabled=phase===1;
        takeaway(!inv?'det(A) = 0: distinct inputs merge, so no inverse exists.':phase===2?'The inverse restores every input; I is the “do nothing” matrix.':'A⁻¹ = adj(A) / det(A), only when det(A) ≠ 0.');
      }draw();
    }
    function order(){
      let step=setting('step',0,[0,1,2,3,4]);const A=[[1,1],[0,1]],B=[[2,0],[0,1]],v=[[1],[1]],AB=M.product(A,B),stages=[v,M.product(B,v),M.product(AB,v),M.product(B,v),v];
      const next=button('Apply B →',()=>{step=(step+1)%5;set('step',step);draw();},'order-step',true);
      const undoBtn=button('Undo last step',()=>{if(step>0){step=step===3?4:step===2?3:step===1?0:0;set('step',step);draw();}},'order-undo');
      button('Reset',()=>{step=0;set('step',0);draw();},'reset');
      function draw(){
        const p=M.numbers(stages[step]).flat(),orig=[1,1];
        const stageLabels=['v','Bv','ABv','A⁻¹(ABv)','v'];
        const chips='<div class="mc-step-strip">'+stageLabels.map((lbl,idx)=>'<span class="mc-step-pill'+(idx===step?' is-active':idx<step?' is-done':'')+'">'+esc(lbl)+'</span>').join('<em>→</em>')+'</div>';
        const svgContent=segment([0,0],orig,'mc-line-ghost','mc-arr-ghost')+dot(orig,'v (1, 1)','secondary',-26,-12)+segment([0,0],p,'mc-line-primary','mc-arr-primary')+dot(p,step===0?'v':step===1||step===3?'Bv '+point(p):step===2?'ABv '+point(p):'v (1, 1)','primary',step===0?8:-32,step===0?16:18);
        visual(plane(svgContent,'Current vector '+point(p))+chips+'<div class="mc-flow">B: stretch x → A: shear · A⁻¹: unshear → B⁻¹: unstretch</div>');
        result(['v = (1, 1)','Bv = (2, 1)','A(Bv) = (3, 1)','A⁻¹(ABv) = Bv = (2, 1)','B⁻¹A⁻¹(ABv) = v = (1, 1)'][step]+'<div class="mc-equation"><span>A =</span>'+mat(A,'A shear')+'<span>B =</span>'+mat(B,'B stretch')+'</div>');
        next.textContent=['Apply B →','Apply A →','Undo A first →','Undo B next →','Start again ↺'][step];
        undoBtn.disabled=step===0||step===4;
        takeaway('AB applies B first, then A. (AB)⁻¹ = B⁻¹A⁻¹ reverses that order.');
      }draw();
    }
    function frames(){
      let mode=setting('mode','axes',['axes','point']),angle=+setting('angle','90',['0','30','45','90']);
      picker('What turns?','mode',[['axes','Rotate axes'],['point','Rotate point']],mode,v=>{mode=v;draw();});
      picker('Counterclockwise angle','angle',[['0','0°'],['30','30°'],['45','45°'],['90','90°']],String(angle),v=>{angle=+v;draw();});
      function draw(){
        const R=M.rotation(angle),inverse=M.rotation(angle,true),P=[2,0],coords=M.applyFloat(mode==='axes'?inverse:R,P),c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180);
        const axes=mode==='axes'?segment([-3*c,-3*s],[3*c,3*s],'mc-line-secondary')+segment([3*s,-3*c],[-3*s,3*c],'mc-line-secondary')+dot([2.6*c,2.6*s],'X','secondary',6,-8)+dot([-2.6*s,2.6*c],'Y','secondary',6,-8):'';
        const moved=mode==='point'?segment([0,0],P,'mc-line-ghost','mc-arr-ghost')+segment([0,0],coords,'mc-line-primary','mc-arr-primary')+dot(P,'P','secondary',6,14)+dot(coords,'P′','primary',8,-10):segment([0,0],P,'mc-line-primary','mc-arr-primary')+dot(P,'P fixed','primary',6,angle===0?16:-10);
        visual(plane(moved,mode==='axes'?'Point P stays at (2, 0) while the axes turn':'Point P rotates around the origin',axes));
        result((mode==='axes'?'Old (x, y) = (2, 0)<br>New (X, Y) ≈ ':'Original P = (2, 0)<br>Rotated P′ ≈ ')+point(coords)+'<br><small>Graph coordinates rounded to 2 decimals.</small><div class="mc-equation">'+mat(mode==='axes'?[['cosθ','sinθ'],['−sinθ','cosθ']]:[['cosθ','−sinθ'],['sinθ','cosθ']],mode==='axes'?'Passive rotation matrix':'Active rotation matrix')+'</div>');
        takeaway(mode==='axes'?'Axes turn; the point stays. New coordinates use R(−θ).':'Point turns; the axes stay. New point uses R(θ).');
      }draw();
    }
    function secret(){
      let message=setting('message','HI',['HI','GO','MATH']),key=setting('key','one',['one','two']),phase=setting('phase',0,[0,1,2]);
      picker('Message','message',[['HI','HI'],['GO','GO'],['MATH','MATH']],message,v=>{message=v;phase=0;set('phase',0);draw();});
      picker('Encoding key','key',[['one','Key 1'],['two','Key 2']],key,v=>{key=v;phase=0;set('phase',0);draw();});
      const next=button('Encode →',()=>{phase=(phase+1)%3;set('phase',phase);draw();},'cipher-step',true);
      function draw(){
        const K=key==='one'?[[1,1],[1,2]]:[[2,1],[1,1]],e=M.encode(message,K),inv=M.inverse(K),decoded=M.product(e.coded,inv);
        const recovered=decoded.flat().map(value=>{
          const {n,d}=M.q(value);
          return d===1&&n>=0&&n<=26?(n?String.fromCharCode(64+n):' '):'�';
        }).join('').trimEnd();
        visual(
          '<div class="mc-message">'+esc(message)+'</div>'+
          '<p class="mc-caption">A = 1 … Z = 26 · blank = 0</p>'+
          '<div class="mc-cipher-flow">'+
            '<div class="mc-cipher-card'+(phase===0?' is-active':'')+'"><span>Letter pairs</span>'+mat(e.plain,'Message number rows')+'</div>'+
            '<div class="mc-cipher-card'+(phase===1?' is-active':'')+'"><span>Coded rows</span>'+mat(e.coded,'Coded number rows')+'</div>'+
            '<div class="mc-cipher-card'+(phase===2?' is-active':'')+'"><span>Recovered rows</span>'+mat(decoded,'Recovered number rows')+'</div>'+
          '</div>'+
          '<div class="mc-equation"><span>K =</span>'+mat(K,'Cipher key')+'<span>K⁻¹ =</span>'+mat(inv,'Inverse key')+'</div>'
        );
        result(phase===0?'Each letter pair becomes a row. Multiply each row on the right by K.':phase===1?'First pair: '+mat([e.plain[0]],'First plain pair')+' × K = '+mat([e.coded[0]],'First coded pair'):mat([e.coded[0]],'First coded pair')+' × K⁻¹ = '+mat([decoded[0]],'First decoded pair')+'<br>Recovered message: '+esc(recovered));
        next.textContent=['Encode →','Decode with K⁻¹ →','Start again ↺'][phase];
        takeaway('c = pK; cK⁻¹ = p. A classroom model, not modern secure encryption.');
      }draw();
    }
    function rows(){
      const start=[[1,1,3],[2,3,8],[1,2,5]];let history=[],lastOperation=null;
      try{if(Array.isArray(states[active].history)&&states[active].history.length<=12)history=states[active].history.map(A=>{if(A.length!==3||A.some(r=>r.length!==3))throw Error();return M.matrix(A);});}catch{history=[];}
      let A=history.length?history[history.length-1]:M.matrix(start),kind=setting('kind','add',['add','swap','scale']),target=setting('target','2',['1','2','3']),source=setting('source','1',['1','2','3']),scalar=setting('scalar','-2',['-2','-1','0','1','2']);
      const quickOps=[
        {label:'R₁ ↔ R₂',op:{kind:'swap',target:0,source:1}},
        {label:'R₁ → 2R₁',op:{kind:'scale',target:0,k:2}},
        {label:'R₂ → R₂ − 2R₁',op:{kind:'add',target:1,source:0,k:-2}},
        {label:'R₃ → R₃ − R₁',op:{kind:'add',target:2,source:0,k:-1}},
        {label:'R₃ → R₃ − R₂',op:{kind:'add',target:2,source:1,k:-1}}
      ];
      const quickWrap=document.createElement('div');
      quickWrap.className='mc-control mc-control-full';
      quickWrap.innerHTML='<span class="mc-control-label">Quick operations</span><div class="mc-chip-row">'+
        quickOps.map((q,idx)=>'<button type="button" class="mc-chip mc-quick-op" data-quick-op="'+idx+'">'+esc(q.label)+'</button>').join('')+
        '</div>';
      panel.querySelector('[data-controls]').append(quickWrap);
      quickWrap.querySelectorAll('[data-quick-op]').forEach(btn=>{
        btn.onclick=()=>{if(history.length<12)perform(quickOps[+btn.dataset.quickOp].op);};
      });
      picker('Operation','kind',[['add','Add a row multiple'],['swap','Swap two rows'],['scale','Scale one row']],kind,v=>{kind=v;draw();},'mc-control-full');
      const targetCtrl=picker('Change row','target',[['1','R₁'],['2','R₂'],['3','R₃']],target,v=>{target=v;draw();});
      const sourceCtrl=picker('Other row','source',[['1','R₁'],['2','R₂'],['3','R₃']],source,v=>{source=v;draw();});
      picker('Multiplier k','scalar',[['-2','−2'],['-1','−1'],['0','0'],['1','1'],['2','2']],scalar,v=>{scalar=v;draw();},'mc-control-full');
      const apply=button('Apply row operation',()=>perform({kind,target:+target-1,source:+source-1,k:+scalar}),'row-apply',true);
      const undoBtn=button('Undo step',()=>{history.pop();lastOperation=null;A=history.length?history[history.length-1]:M.matrix(start);set('history',history);draw();},'row-undo');
      button('Reset',()=>{history=[];lastOperation=null;A=M.matrix(start);set('history',history);draw();},'reset');
      function perform(op){try{A=M.row(A,op);lastOperation=op;history.push(A);set('history',history);draw();}catch(e){result(esc(e.message));}}
      function describe({kind,target,source,k}){
        const row='R'+(target+1),other='R'+(source+1);
        if(kind==='swap')return row+' ↔ '+other;
        if(kind==='scale')return row+' ← ('+k+')'+row;
        return row+' ← '+row+' + ('+k+')'+other;
      }
      function draw(){
        const ec=M.echelon(A),zeroMultiplier=kind!=='swap'&&+scalar===0,sameRow=kind!=='scale'&&target===source;
        sourceCtrl.classList.toggle('is-muted',kind==='scale');
        visual('<div class="mc-equation">'+mat(A,'Augmented matrix of three equations',{split:2,pivots:ec.ok?ec.pivots:null})+'</div><p class="mc-caption">Last column = constants. Drag row labels to swap, or use the controls.</p><div class="mc-drag-rows">'+A.map((_,i)=>'<button type="button" draggable="true" data-drag-row="'+i+'" aria-pressed="'+String(target===String(i+1))+'" aria-label="Row '+(i+1)+': select as target row, or drag to swap">R'+(i+1)+'</button>').join('')+'</div>');
        let drag=null;panel.querySelectorAll('[data-drag-row]').forEach(b=>{b.onclick=()=>{
          const focused=document.activeElement===b,key=b.dataset.dragRow;
          target=String(+key+1);targetCtrl._setValue(target);draw();
          if(focused)panel.querySelector('[data-drag-row="'+key+'"]').focus({preventScroll:true});
        };b.ondragstart=e=>{drag=+b.dataset.dragRow;e.dataTransfer.setData('text/plain',String(drag));};b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();const from=drag===null?Number(e.dataTransfer.getData('text/plain')):drag,to=+b.dataset.dragRow;if(from!==to&&Number.isInteger(from)&&from>=0&&from<3&&history.length<12)perform({kind:'swap',target:to,source:from});drag=null;};});
        apply.disabled=zeroMultiplier||sameRow||history.length>=12;
        undoBtn.disabled=history.length===0;
        quickWrap.querySelectorAll('[data-quick-op]').forEach(b=>b.disabled=history.length>=12);
        const decision=history.length>=12?'12 steps explored. Reset to start a fresh sequence.':sameRow?'Choose two different rows.':
          zeroMultiplier?(kind==='scale'?'k must be nonzero. Multiplying by zero would erase an equation.':'Adding zero leaves the row unchanged. Choose a nonzero multiplier.'):
          'Selected operation: '+describe({kind,target:+target-1,source:+source-1,k:+scalar});
        result((ec.ok?'Echelon form':'Not yet echelon form')+'<br>'+decision);
        const key=panel.querySelector('.mc-key');
        if(lastOperation)key.append(document.createTextNode('Last operation: '+describe(lastOperation)),document.createElement('br'));
        key.append(document.createTextNode(ec.ok?'Echelon form: pivots step right; any zero rows are at the bottom.':'Not yet echelon form. Try R₂ ← R₂ − 2R₁, then R₃ ← R₃ − R₁, then R₃ ← R₃ − R₂.'));
        takeaway('Every legal operation is reversible and changes the whole equation, including its constant.');
      }draw();
    }
    function identity(){
      let mode=setting('mode','rank',['rank','inverse']),caseName=setting('case','dependent',['dependent','independent','singular']),step=setting('step',0,[0,1,2]);
      picker('Explore','mode',[['rank','Independence detector'],['inverse','Build an inverse']],mode,v=>{mode=v;show(active);},'mc-control-full');
      if(mode==='rank')picker('Third row','case',[['dependent','R₃ = R₁ + R₂'],['independent','R₃ adds a direction']],caseName==='independent'?'independent':'dependent',v=>{caseName=v;draw();},'mc-control-full');
      else {picker('Matrix A','case',[['independent','Invertible'],['singular','Singular']],caseName==='singular'?'singular':'independent',v=>{caseName=v;step=0;set('step',0);draw();},'mc-control-full');button('Next row step →',()=>{step=Math.min(2,step+1);set('step',step);draw();},'identity-step',true);button('Reset',()=>{step=0;set('step',0);draw();},'reset');}
      function draw(){
        if(mode==='rank'){const A=[[1,0,1],[0,1,1],caseName==='independent'?[1,1,3]:[1,1,2]],reduced=M.rref(A);
          visual('<div class="mc-equation"><span>A</span>'+mat(A,'Original matrix')+'<span>→</span>'+mat(reduced.matrix,'Reduced matrix',{pivots:reduced.pivots})+'</div><div class="mc-rank-count">'+reduced.rank+'<span>independent rows</span></div>');
          result('ρ(A) = '+reduced.rank+'. '+(reduced.rank===2?'R₃ − R₁ − R₂ = [0, 0, 0]. The third row adds no new information.':'R₃ − R₁ − R₂ = [0, 0, 1]. A third pivot survives.'));
          takeaway('Rank ρ(A) counts pivots, not simply the nonzero rows in the starting matrix.');
        }else {const A=caseName==='singular'?[[1,2],[2,4]]:[[1,2],[1,3]],I=M.identity(2);let aug=A.map((r,i)=>[...r,...I[i]]);
          if(step>=1)aug=M.row(aug,{kind:'add',target:1,source:0,k:caseName==='singular'?-2:-1});
          if(step===2&&caseName!=='singular')aug=M.row(aug,{kind:'add',target:0,source:1,k:-2});
          const flow=caseName==='singular'?(step?'A zero row stops the reduction.':'Test whether A can reduce to I.'):'[ A | I ] → [ I | A⁻¹ ]';
          visual('<p class="mc-caption">Apply the same row operation to both blocks.</p><div class="mc-equation">'+mat(aug,'Gauss–Jordan augmented matrix',{split:2})+'</div><p class="mc-flow">'+flow+'</p>');
          result(step===0?'Start with A beside the identity I.':caseName==='singular'?'R₂ ← R₂ − 2R₁. The left block has a zero row: it cannot become I. No inverse exists.':step===1?'R₂ ← R₂ − R₁. The second pivot is now 1.':'R₁ ← R₁ − 2R₂. Left block = I. Right block = A⁻¹. Check A × '+mat(M.inverse(A),'Computed inverse')+' = I.');
          panel.querySelector('[data-action="identity-step"]').disabled=step===2||(caseName==='singular'&&step>=1);
          takeaway('Row operations multiply both blocks by the same matrix. Once the left is I, the right is the inverse.');
        }
      }draw();
    }
    function systems(){
      let slope=setting('slope','-1',['-1','1']),rhs=setting('rhs','1',['1','3','5']),method=setting('method','inverse',['inverse','cramer','gaussian']);
      picker('Second line: y = mx + b','slope',[['-1','m = −1 · intersects'],['1','m = 1 · parallel or same']],slope,v=>{slope=v;draw();},'mc-control-full');
      picker('Intercept b','rhs',[['1','b = 1'],['3','b = 3'],['5','b = 5']],rhs,v=>{rhs=v;draw();});
      picker('Solution method','method',[['inverse','Matrix inverse'],['cramer','Cramer’s rule'],['gaussian','Gaussian elimination']],method,v=>{method=v;draw();},'mc-control-full');
      function draw(){
        const m=+slope,b=+rhs,A=[[-1,1],[-m,1]],B=[[1],[b]],S=M.solve(A,B),X=S.solution,D=M.det(A),line1=[[-3,-2],[3,4]],line2=[[-3,-3*m+b],[3,3*m+b]];
        exerciseLink(method==='inverse'?'1.3':method==='cramer'?'1.4':'1.5');
        let graph=segment(...line1,'mc-line-primary')+segment(...line2,'mc-line-secondary');if(X)graph+=dot(M.numbers(X).flat(),'solution','primary',8,-10);
        const legend='<div class="mc-legend"><span><i class="mc-swatch-line1"></i>y = x + 1</span><span><i class="mc-swatch-line2"></i>y = '+m+'x + '+b+'</span></div>';
        visual(plane(graph,'Line 1 y = x + 1. Line 2 y = '+m+'x + '+b+'. '+S.type+' solution(s).')+legend+'<p class="mc-caption">AX = B · coefficients × unknowns = constants</p><div class="mc-equation">'+mat(A,'Coefficient matrix A')+'<span>×</span>'+mat([['x'],['y']],'Unknown column X')+'<span>=</span>'+mat(B,'Constants B')+'</div>');
        let calculation='';
        if(!D.n&&method!=='gaussian')calculation='det(A) = 0. '+(method==='inverse'?'A⁻¹ does not exist.':'Cramer’s unique-solution formula cannot divide by 0.')+' Compare ranks or use elimination.';
        else if(method==='inverse')calculation='X = A⁻¹B = '+mat(M.inverse(A),'Inverse')+' × '+mat(B,'B')+' = '+mat(X,'Solution X');
        else if(method==='cramer'){const dx=M.det(A.map((r,i)=>[B[i][0],r[1]])),dy=M.det(A.map((r,i)=>[r[0],B[i][0]]));calculation='det(A) = '+f(D)+'; det(Aₓ) = '+f(dx)+'; det(Aᵧ) = '+f(dy)+'<br>x = '+f(M.div(dx,D))+', y = '+f(M.div(dy,D))+'.';}
        else {const E=M.row(A.map((r,i)=>[...r,B[i][0]]),{kind:'add',target:1,source:0,k:-m});calculation='R₂ ← R₂ '+(m===1?'−':'+')+' R₁: '+mat(E,'Eliminated system',{split:2})+(X?'<br>Back-substitute: y = '+f(X[1][0])+', x = y − 1 = '+f(X[0][0])+'.':S.type==='none'?'<br>Last row says 0 = '+(b-1)+': impossible.':'<br>Last row says 0 = 0: one equation is redundant.');}
        result('<b>'+(S.type==='unique'?'One intersection '+point(X.map(r=>r[0])):S.type==='infinite'?'Same line · infinitely many solutions':'Distinct parallel lines · no solution')+'</b><br>'+calculation);
        takeaway('First condition: y = x + 1. Second: y = '+m+'x + '+b+'. Collecting coefficients gives AX = B.');
      }draw();
    }
    function consistency(){
      let caseName=setting('case','dependent',['unique','dependent','conflict','three']),homogeneous=setting('homogeneous','no',['yes','no']);
      picker('Coefficient pattern','case',[['unique','Two independent equations'],['dependent','One repeated equation'],['conflict','Repeated coefficients, changed RHS'],['three','Three unknowns, two pivots']],caseName,v=>{caseName=v;draw();},'mc-control-full');
      picker('Right-hand side','homogeneous',[['no','Nonhomogeneous B'],['yes','Homogeneous: B = 0']],homogeneous,v=>{homogeneous=v;draw();},'mc-control-full');
      function draw(){const A=caseName==='unique'?[[1,1],[1,-1]]:caseName==='three'?[[1,0,1],[0,1,1]]:[[1,1],[2,2]],B=homogeneous==='yes'?[[0],[0]]:caseName==='unique'?[[3],[1]]:caseName==='three'?[[1],[2]]:caseName==='conflict'?[[3],[7]]:[[3],[6]],S=M.solve(A,B),n=A[0].length;
        visual('<p class="mc-caption">A = coefficients · B = constants<br>ρ means rank · n = '+n+' unknowns</p><div class="mc-equation"><span>[A | B]</span>'+mat(A.map((r,i)=>[...r,B[i][0]]),'Augmented starting matrix',{split:n})+'<span>→</span>'+mat(S.reduced,'Reduced augmented matrix',{split:n})+'</div><div class="mc-ranks"><span>ρ(A)<b>'+S.rankA+'</b></span><strong>'+(S.rankA===S.rankAug?'=':'≠')+'</strong><span>ρ([A | B])<b>'+S.rankAug+'</b></span></div>');
        result(S.type==='none'?'Inconsistent: a row says 0 = 1. The augmented column adds a pivot.':S.type==='unique'?'Consistent and unique: rank = n = '+n+'. '+(homogeneous==='yes'?'Only the trivial solution X = 0.':'X = '+mat(S.solution,'Unique solution')):'Consistent: rank '+S.rankA+' < n = '+n+'. '+S.free+' free variable; infinitely many solutions.'+(homogeneous==='yes'?'<br>Zero is one solution; nonzero solutions also exist.':''));
        takeaway(homogeneous==='yes'?'AX = 0 is always consistent. Nonzero solutions exist exactly when ρ(A) < n.':'Equal ranks decide existence. Comparing their common rank with n decides uniqueness.');
      }draw();
    }
    if(Number.isInteger(opts.initialConcept)&&opts.initialConcept>=0&&opts.initialConcept<scenes.length)
      show(opts.initialConcept);
    else showIndex(false,false);
    return root;
  }
  window.TriggleMatrixConcepts=Object.freeze({scenes,mount});
})();
