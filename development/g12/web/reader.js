'use strict';
try { localStorage.removeItem('triggle-exam-g12-progress-v1'); } catch { /* Storage unavailable. */ }
const root=document.querySelector('#main');
const language=document.querySelector('#language');
const release=document.documentElement.dataset.release;
const releaseAsset=path=>release?path+'?v='+encodeURIComponent(release):path;
const read=(k,d)=>{try{return localStorage.getItem(k)||d;}catch{return d;}};
const save=(k,v)=>{try{localStorage.setItem(k,v);}catch{/* Private browsing. */}};
const requestedLanguage=new URLSearchParams(location.search).get('lang');
let lang=(requestedLanguage==='en'||requestedLanguage==='ta'?requestedLanguage:read('g12-preview-language','en'))==='ta'?'ta':'en';
if(requestedLanguage==='en'||requestedLanguage==='ta'){save('g12-preview-language',lang);const url=new URL(location.href);url.searchParams.delete('lang');history.replaceState(null,'',url.href);}
let questions=[],glossary=[],ch2Glossary=[];
const T=(en,ta)=>lang==='ta'?ta:en;
function el(tag,text='',cls=''){
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  if(cls)node.className=cls;
  return node;
}
function link(text,hash,cls='link'){
  const a=el('a',text.replace(/^← | →$/g,''),cls);
  if(text.startsWith('← '))a.prepend(Jade.glyph('previous'));
  if(text.endsWith(' →'))a.append(Jade.glyph('next'));
  a.href='#'+hash;
  return a;
}
const TA_TEX_MAP=[
  ['number of nonzero rows in row-echelon form','படி வடிவ பூச்சியமற்ற நிரைகளின் எண்ணிக்கை'],
  [' (imaginary axis)',' (கற்பனை அச்சு)'],
  ['does not exist','இல்லை'],
  ['least positive ','மிகச்சிறிய மிகை '],
  ['in general','பொதுவாக'],
  ['no solution','தீர்வு இல்லை'],
  ['inconsistent','ஒருங்கமைவு இல்லை'],
  ['nonzero rows','பூச்சியமற்ற நிரைகள்'],
  ['Instead: ','பதிலாக: '],
  ['? No, ','? இல்லை, '],
  ['one man: ','ஆண்: '],
  ['one woman: ','பெண்: '],
  [' days',' நாட்கள்'],
  ['unique','ஒரே தீர்வு'],
  ['infinite','எண்ணற்றவை'],
  ['undefined','வரையறுக்கப்படவில்லை'],
  [' and ',' மற்றும் '],
  [' or ',' அல்லது '],
  ['\\text{or}','\\text{அல்லது}'],
  ['Area','பரப்பளவு']
];
const exampleTamilMathLabels = {
  "(no solution)": "(தீர்வு இல்லை)",
  "(unique solution)": "(ஒரே தீர்வு)",
  "(infinitely many solutions)": "(எண்ணற்ற தீர்வுகள்)",
  "is real.": "மெய்யெண்.",
  "is purely imaginary.": "முற்றிலும் கற்பனை எண்.",
  "or": "அல்லது",
  "(3 non-zero solutions:": "(பூச்சியமற்ற மூன்று தீர்வுகள்:",
  "(i) Quadrant I:": "(i) முதல் காற்பகுதி:",
  "(ii) Quadrant II:": "(ii) இரண்டாம் காற்பகுதி:",
  "(iii) Quadrant III:": "(iii) மூன்றாம் காற்பகுதி:",
  "(iv) Quadrant IV:": "(iv) நான்காம் காற்பகுதி:",
  "(imaginary roots)": "(கற்பனை மூலங்கள்)",
  "(real and equal roots)": "(சமமான மெய் மூலங்கள்)",
  "(real and distinct roots)": "(வெவ்வேறு மெய் மூலங்கள்)",
  "since": "ஏனெனில்",
  "Centre": "மையம்",
  "Tangent:": "தொடுகோடு:",
  "Normal:": "செங்குத்துக்கோடு:",
  "Vent 1:": "முதல் திறப்பு:",
  "Vent 2:": "இரண்டாம் திறப்பு:",
  "and": "மற்றும்",
  "Vertex": "முனை",
  "Focus": "குவியம்",
  "Directrix:": "இயக்குவரை:",
  "Directrix": "இயக்குவரை",
  "Latus rectum": "செவ்வியக்கலம்",
  "LR": "செவ்வியக்கலம்",
  "Major axis": "பேரச்சு",
  "Minor axis": "சிற்றச்சு",
  "Vertices:": "முனைகள்:",
  "Foci:": "குவியங்கள்:",
  "Vertices": "முனைகள்",
  "Foci": "குவியங்கள்",
  "Ellipse": "நீள்வட்டம்",
  "Circle": "வட்டம்",
  "Parabola": "பரவளையம்",
  "Hyperbola": "அதிபரவளையம்",
  "At": "புள்ளியில்",
  "Subtracting:": "கழிக்கும்போது:",
  "Width": "அகலம்",
  "cm from the vertex": "செ.மீ. (முனையிலிருந்து)",
  "Right focus": "வலது குவியம்",
  "Area": "பரப்பளவு",
  "units": "அலகுகள்",
  "Direction cosines:": "திசைக் கொசைன்கள்:",
  "(i) Direction cosines:": "(i) திசைக் கொசைன்கள்:",
  "(ii) Non-parametric:": "(ii) துணையலகற்ற வடிவம்:",
  "(iii) Cartesian:": "(iii) கார்டீசியன் வடிவம்:",
  "given": "கொடுக்கப்பட்டது",
  "Point of intersection:": "வெட்டுப்புள்ளி:",
  "Point": "புள்ளி",
  "Shortest distance": "மீக்குறை தொலைவு",
  "Vector form:": "வெக்டர் வடிவம்:",
  "Cartesian form:": "கார்டீசியன் வடிவம்:",
  "Distance": "தொலைவு",
  "Parametric:": "துணையலகு வடிவம்:",
  "point lies on plane": "புள்ளி தளத்தில் அமைகிறது",
  "Intersection point": "வெட்டுப்புள்ளி",
  "unit": "அலகு",
  "words/day": "சொற்கள்/நாள்",
  "₹/week": "₹/வாரம்",
  "at": "இல்",
  "strictly decreasing": "கண்டிப்பாகக் குறைகிறது",
  "strictly increasing": "கண்டிப்பாக அதிகரிக்கிறது",
  "concave upward": "மேல்நோக்கிக் குழிவு",
  "concave downward": "கீழ்நோக்கிக் குழிவு",
  "local min": "இடஞ்சார்ந்த சிறுமம்",
  "on": "இடைவேளையில்",
  "local max": "இடஞ்சார்ந்த பெருமம்",
  "Nearest:": "மிக அருகில்:",
  "dist": "தொலைவு",
  "Farthest:": "மிகத் தொலைவில்:",
  "-intercepts:": "-அச்சு வெட்டுகள்:",
  "-intercept:": "-அச்சு வெட்டு:",
  "Percentage error": "சதவீதப் பிழை",
  "Relative error": "சார்புப் பிழை",
  "sq. units": "சதுர அலகுகள்",
  "cubic units": "கன அலகுகள்",
  "Order": "வரிசை",
  "Degree": "படி",
  "Degree not defined (due to": "படி வரையறுக்கப்படவில்லை (காரணம்:",
  "years": "ஆண்டுகள்",
  "hours": "மணி நேரம்",
  "grams": "கிராம்",
  "Total": "மொத்தம்",
  "black": "கருப்பு",
  "white": "வெள்ளை",
  "otherwise": "பிற மதிப்புகளுக்கு",
  "continuous random variable": "தொடர்நிலைச் சமவாய்ப்பு மாறி",
  "(i) Closure:": "(i) அடைவு:",
  "is binary on": "என்ற கணத்தின் மீது இருமச் செயலி:",
  "(ii) Commutative:": "(ii) பரிமாற்று:",
  "is commutative.": "பரிமாற்றுப் பண்புடையது.",
  "(iii) Associative:": "(iii) சேர்ப்பு:",
  "is associative.": "சேர்ப்புப் பண்புடையது.",
  "(iv) Identity:": "(iv) சமனி:",
  "(v) Inverse:": "(v) நேர்மாறு:",
  "(ii) Not commutative:": "(ii) பரிமாற்றுப் பண்பு இல்லை:",
  "(iii) Not associative:": "(iii) சேர்ப்புப் பண்பு இல்லை:",
  "but": "ஆனால்",
  "for": "இங்கு",
  "Since no identity exists, no inverse exists.": "சமனி இல்லாததால் நேர்மாறும் இல்லை.",
  "not commutative.": "பரிமாற்றுப் பண்பு இல்லை.",
  "not associative.": "சேர்ப்புப் பண்பு இல்லை.",
  "Every entry belongs to": "ஒவ்வோர் உறுப்பும் அமைந்துள்ள கணம்:",
  "Table is symmetric about the main diagonal.": "முதன்மை மூலைவிட்டத்தைப் பொறுத்து அட்டவணை சமச்சீரானது.",
  "Row and column of": "இந்த உறுப்பின் நிரையும் நிரலும்:",
  "match the headers": "தலைப்புகளுடன் பொருந்துகின்றன",
  "(v) Inverses:": "(v) நேர்மாறுகள்:",
  "variables": "மாறிகள்",
  "rows.": "நிரைகள்.",
  "is": "என்பது",
  "(i) Conditional:": "(i) நிபந்தனைக் கூற்று:",
  "(ii) Converse:": "(ii) மறுதலை:",
  "(iii) Inverse:": "(iii) எதிர்மறை:",
  "(iv) Contrapositive:": "(iv) எதிர்மறை மறுதலை:",
  "(Commutative Law)": "(பரிமாற்று விதி)",
  "(Distributive Law)": "(பங்கீட்டு விதி)",
  "(Complement Law)": "(நிரப்பு விதி)",
  "(Identity Law)": "(சமனி விதி)"
};
function localizeTex(tex){
  // Numeric subscripts in Theory of Equations denote elementary symmetric functions.
  // Leave indexed sums, cyclic sums and other chapters alone.
  if(/^(?:(?:concept\/|practice\/)?g12-ch3-|ex-3\.|chapter-3$|examples-3$)/.test(root.dataset.route)){
    tex=tex.replace(/(?:(?<![a-zA-Z])S|(?<=a)S|\\Sigma|\\sum)_([1-6])(?!\d)/g,'\\sum\\nolimits_$1');
  }
  if(/^g12-ch3-example-3\.(1|2|8|9)$/.test(root.dataset.route)){
    tex=tex.replace(/\bS(?=[x &=])/g,'\\sum\\nolimits_1 ').replace(/\bP(?=[ &=]|$)/g,'\\sum\\nolimits_2 ');
  }
  if(lang!=='ta')return tex;
  if(root.dataset.route?.includes('-example-')){
    return tex.replace(/\\text\{([^{}]*)\}/g, (original, label) => {
      const term = label.trim();
      const translation = exampleTamilMathLabels[term];
      return typeof translation === 'string' ? '\\text{' + label.replace(term, translation) + '}' : original;
    });
  }
  let out=tex;
  for(const [en,ta] of TA_TEX_MAP)out=out.replaceAll(en,ta);
  return out;
}
const DISPLAY_TEX_RE=/\\begin\{(?:aligned|align\*?|gathered|gather\*?|bmatrix|pmatrix|vmatrix|Bmatrix|Vmatrix|matrix|array|cases|dcases)\}|\\\\/;
const TRAILING_GLUE_RE=/^([.,;:!?)\]]+|-[\u0B80-\u0BFF]+[.,;:!?]?)/u;
const DISPLAY_PUNCT_RE=/^([.,;:!?]+)(?=\s|$)/;
const STANDALONE_MATH_RE=/^\s*«([^»]+)»\s*([.,;:!?]?)\s*$/;
const CHAPTER9_MATH_ROUTE_RE=/^(?:(?:concept\/|practice\/)?g12-ch9-|practice\/9$)/;
const CHAPTER1_MATRIX_ROUTE_RE=/^(?:(?:concept\/|practice\/)?g12-ch1-|practice\/1$|lab-[0-9]$)/;
const MATRIX_ENV_RE=/^(?:[pbBvV]?matrix|array)$/;
const INTEGRAL_TEX_RE=/\\(?:int|iint|iiint|iiiint|oint|oiint|oiiint|intop|smallint)(?![a-zA-Z])/;
const REDUNDANT_ANSWER_EN=/^(?:the\s+)?(?:value|result|answer|simplified\s+value)(?:\s+is)?[:.]?$/i;
const REDUNDANT_ANSWER_TA=/^(?:விடை|மதிப்பு|சுருக்கிய\s+மதிப்பு|பதில்)[:.]?$/u;
const normTex=s=>String(s||'').replace(/\s+/g,'');
// Source-exact line breaks for the few Chapter 1 identities that exceed 320px.
const chapter1MatrixLineBreaks=new Map([
  [normTex(String.raw`(AB)^{-1} = B^{-1}A^{-1} = \begin{bmatrix}-\frac{11}{13} & \frac{5}{13} \\ -\frac{18}{13} & \frac{7}{13}\end{bmatrix}`),
    String.raw`\begin{aligned}(AB)^{-1} &= B^{-1}A^{-1}\\ &= \begin{bmatrix}-\frac{11}{13} & \frac{5}{13} \\ -\frac{18}{13} & \frac{7}{13}\end{bmatrix}\end{aligned}`],
  [normTex(String.raw`A^{-1} = (\operatorname{adj} A)/\lvert A\rvert = \pm \begin{bmatrix}0 & -\frac{1}{3} & 0 \\ 1 & \frac{1}{3} & -1 \\ -\frac{1}{2} & 0 & 1\end{bmatrix}`),
    String.raw`\begin{aligned}A^{-1} &= (\operatorname{adj} A)/\lvert A\rvert\\ &= \pm \begin{bmatrix}0 & -\frac{1}{3} & 0 \\ 1 & \frac{1}{3} & -1 \\ -\frac{1}{2} & 0 & 1\end{bmatrix}\end{aligned}`],
  [normTex(String.raw`B^{-1}=\begin{bmatrix}12&-17\\-19&27\end{bmatrix}\begin{bmatrix}3&1\\2&1\end{bmatrix}=\begin{bmatrix}2&-5\\-3&8\end{bmatrix}`),
    String.raw`\begin{aligned}B^{-1}&=\begin{bmatrix}12&-17\\-19&27\end{bmatrix}\begin{bmatrix}3&1\\2&1\end{bmatrix}\\&=\begin{bmatrix}2&-5\\-3&8\end{bmatrix}\end{aligned}`]
]);
function isDisplayTex(tex){return DISPLAY_TEX_RE.test(tex);}
function isChapter9Integral(tex){
  return CHAPTER9_MATH_ROUTE_RE.test(root.dataset.route) && INTEGRAL_TEX_RE.test(tex);
}
function isChapter9DisplayIntegral(tex,before,after,requested){
  // Keep references within prose inline. Set off exercise targets, authored
  // formula lines and integral equations followed by a clause boundary.
  return isChapter9Integral(tex) && (requested || /[:\n]\s*$/.test(before) ||
    (tex.includes('=') && DISPLAY_PUNCT_RE.test(after)));
}
function chapter1MatrixLayout(tex){
  tex=chapter1MatrixLineBreaks.get(normTex(tex))||tex;
  // Change presentation only. Track environments and groups so row spacing is
  // applied to matrix rows, never to multiline cells or row-operation labels.
  const environments=[],parts=[];
  let depth=0,last=0;
  const currentMatrix=()=>{
    for(let i=environments.length-1;i>=0;i--){
      if(environments[i].matrix)return environments[i];
    }
  };
  const rowStart=(matrix,row)=>{
    // KaTeX permits slightly short delimiters. Invisible end-row struts keep
    // bracket tips beyond tall fractions and multiline entries.
    const top=row.multiline?2.1:row.fraction?1.65:0;
    const bottom=row.multiline?1.4:row.fraction?1:0;
    return (matrix.rows.length>1||matrix.tall?'\\,':'')+
      (top&&matrix.rows[0]===row?'\\rule{0pt}{'+top+'em}':'')+
      (bottom&&matrix.rows[matrix.rows.length-1]===row?'\\rule[-'+bottom+'em]{0pt}{'+bottom+'em}':'');
  };
  const tokens=/\\(begin|end)\{([^{}]+)\}|\\\\(?:\[[^\]]*\])?|\\(?:d?frac)\b|\\[{}]|[{}]/g;
  for(const match of tex.matchAll(tokens)){
    const [token,edge,name]=match;
    parts.push(tex.slice(last,match.index));
    last=match.index+token.length;
    let replacement=token;
    if(edge==='begin'){
      const matrix=MATRIX_ENV_RE.test(name),parent=currentMatrix();
      const multiline=Boolean(parent&&name==='gathered');
      if(parent&&(matrix||multiline))parent.tall=true;
      if(multiline)parent.rows[parent.rows.length-1].multiline=true;
      const current={name,matrix,multiline,depth,header:name==='array',tall:false,rows:[{fraction:false}]};
      environments.push(current);
      if(matrix)replacement=()=>'{\\def\\arraystretch{1.2}'+token+(name==='array'?'':rowStart(current,current.rows[0]));
      else if(multiline)replacement='{\\def\\arraystretch{1}'+token;
    }else if(edge==='end'){
      const current=environments.pop();
      if(current?.matrix)replacement=(current.rows.length>1||current.tall?'\\,':'')+token+'}';
      else if(current?.multiline)replacement=token+'}';
    }else if(token==='{')depth++;
    else if(token==='}'){
      depth--;
      const current=environments[environments.length-1];
      if(current?.header&&depth===current.depth){
        current.header=false;
        replacement=()=>token+rowStart(current,current.rows[0]);
      }
    }else if(token.startsWith('\\\\')){
      const current=environments[environments.length-1];
      if(current?.matrix&&depth===current.depth){
        // Resolve after reading the full matrix: tall entries need more room,
        // while integer matrices should stay compact and easy to scan.
        const row={fraction:false};current.rows.push(row);
        replacement=()=> '\\,'+(token==='\\\\'?'\\\\['+(current.tall?'0.8':'0.3')+'em]':token)+rowStart(current,row);
      }
    }else if(token==='\\frac'||token==='\\dfrac'){
      const matrix=currentMatrix();
      if(matrix){
        matrix.tall=true;
        // Keep nested fractions and fractions in indices at their authored size.
        if(depth===matrix.depth){
          replacement='\\dfrac';
          matrix.rows[matrix.rows.length-1].fraction=true;
        }
      }
    }
    parts.push(replacement);
  }
  parts.push(tex.slice(last));
  return parts.map(part=>typeof part==='function'?part():part).join('');
}
// Keep the literal prompt in MathML. Break at summand boundaries, inside
// the outer brackets only. KaTeX otherwise treats each pair as a single box.
function goldPromptLayout(route,source){
  // Restore the continuous polynomial at its original summand boundaries.
  // Keep the literal bilingual source (including author line breaks) in MathML.
  if(/^g12-ch3-ex3\.[56]-/.test(route) && source.startsWith('\\begin{aligned}&') &&
     !source.includes('\\left') && !source.includes('\\right') && source.includes('\\\\')){
    const single=source.slice('\\begin{aligned}&'.length,-'\\end{aligned}'.length).replace(/\\\\\s*&\s*\\q?quad(?:\{\})?/g,'');
    if(!/[&]|\\\\/.test(single))return single;
  }
  if(route==='g12-ch4-example-4.18' && source.startsWith(String.raw`\tan\left[\dfrac{1}{2}\sin^{-1}`)){
    return String.raw`\tan\!\left[\begin{aligned}&\dfrac12\sin^{-1}\!\left(\dfrac{2a}{1+a^2}\right)\\&+\dfrac12\cos^{-1}\!\left(\dfrac{1-a^2}{1+a^2}\right)\end{aligned}\right]`;
  }
  if(route==='g12-ch4-example-4.23' && source.startsWith(String.raw`\tan\left[\tan^{-1}`)){
    return String.raw`\begin{gathered}\tan\!\left[\begin{aligned}&\tan^{-1}\!\left(\dfrac{d}{1+a_1a_2}\right)\\&+\tan^{-1}\!\left(\dfrac{d}{1+a_2a_3}\right)\\&+\dots\\&+\tan^{-1}\!\left(\dfrac{d}{1+a_na_{n-1}}\right)\end{aligned}\right]\\=\dfrac{a_n-a_1}{1+a_1a_n}\end{gathered}`;
  }
}

const reviewedBreaks=new Map([
  ['4.4',/^-3 \\le -3x/],
  ['4.13',/^\\sec\\theta = -.*\\implies/],
  ['4.16',/^(\\sin\^\{-1\} x \+ 2\\cos|\\frac\{\\pi\}\{2\} \\le .*\\implies)/],
  ['4.19',/^\\tan\(\\cos.*= \\tan\\theta/],
  ['4.20',/^(\\sec\\theta = .*\\implies|\\sin\\left\[2\\sin.* = )/],
  ['4.21',/^2\\tan.*; \\quad/],
  ['4.22',/^(\(xy\+z\)|\\cos\(\\alpha\+\\beta\)).*\\implies/],
  ['4.24',/^(\\frac\{\\pi\}\{4\} - .*\\implies|\\tan.* = \\tan.* - \\tan)/],
  ['4.27',/^\\tan.*5x.*\\implies/],
  ['4.29',/^(\\cos\\left\(\\sin.* = |\\frac\{1\}.*\\implies)/],
  ['5.3',/^3 \+ \(-2\).*\\qquad/],
  ['5.5',/^S_1 = 2\^2.*-11/],
  ['5.6',/^x\(x - 4\).*\\implies/],
  ['5.10',/^\\begin\{aligned\} -2g.*\\end\{aligned\} \\implies/],
  ['5.13',/^x\^2 .*24x.*\\quad\\text\{and\}/],
  ['5.23',/^4\(x \+ 3\).*\\implies/],
  ['5.27',/^e = .*0\.9677/],
  ['5.29',/^\\text\{Normal: \} y.*\\implies/],
  ['5.31',/^\\text\{At \} x = 1\.5.*\\implies/],
  ['5.37',/^a\^2 = 16.*\\implies/],
  ['5.38',/^c = .*289 - 64/],
  ['5.40',/^b\^2 = 300.*\\implies/],
  ['6.26',/^\\vec\{r\} = \(-4.*\\qquad/],
  ['6.27',/^\\vec\{r\} = \(-5.*\\quad/],
]);

// Break only at reviewed expression boundaries. Match before localizing labels,
// and preserve the source annotation used by copy and accessibility tooling.
function groupedSolution(route,tex){
  const raw=String.raw;
  const rows=parts=>raw`\begin{gathered}${parts.join('\\\\')}\end{gathered}`;
  // Limit each rule to the checked step. Start a continuation with its
  // relation, keeping each operand and each coordinate tuple intact.
  const example=route?.match(/^g12-ch([456])-example-(\1\.\d+)$/)?.[2];
  const boundary=reviewedBreaks.get(example);
  if(boundary?.test(tex)){
    if(example==='5.13')return rows(tex.split(raw`\quad`));
    if(example==='5.3')return rows(tex.split(/\\qquad\s*| (?=\\iff)/));
    if(example==='5.31')return rows(tex.split(/\\quad\s*| (?=\\implies)/));
    if(example==='5.27')return rows(tex.split(/ (?== \\dfrac|\\approx 0\.9677)/));
    if(example==='6.26'||example==='6.27')return rows(tex.split(/\\q?quad\s*|(?=\+\s*t\()/));
    if(tex.includes(raw`\implies`) && example!=='4.13')return rows(tex.split(/ (?=\\implies)/));
    return rows(tex.split(/ (?== |\\implies)|\\quad\s*/));
  }
  switch(route){
    case 'g12-ch4-example-4.10':
      if(tex.startsWith(raw`\tan^{-1}(-1)`) && tex.includes(raw`\quad \cos`))
        return rows(tex.split(/(?<=,)\s*\\quad\s*/));
      break;
    case 'g12-ch4-example-4.21':
      if(tex.endsWith(raw`= \tan^{-1}(1) = \frac{\pi}{4}`))
        return rows(tex.split(/ (?== )/));
      break;
    case 'g12-ch5-example-5.11':
    case 'g12-ch5-example-5.29':
    case 'g12-ch5-example-5.30':
      if(tex.startsWith(raw`\text{Tangent: }`) && tex.includes(raw`\qquad \text{Normal: }`))
        return rows(tex.split(raw`\qquad`));
      break;
    case 'g12-ch5-example-5.21':
    case 'g12-ch5-example-5.23':
    case 'g12-ch6-example-6.24':
      if(/\\text\{(?:Major axis|Vertices |\(ii\))/.test(tex) && /\\q?quad/.test(tex))
        return rows(tex.split(/\\q?quad\s*/));
      if(tex.startsWith(raw`\begin{aligned} \text{Centre}`) && tex.includes('(-3, 5)'))
        return rows(tex.replace(/^\\begin\{aligned\}|\\end\{aligned\}$/g,'').replaceAll('&','').replace(' = (-3, 5)',raw`\\= (-3, 5)`).split('\\\\'));
      break;
    case 'g12-ch5-example-5.2':
    case 'g12-ch5-example-5.25':
    case 'g12-ch5-example-5.33':
    case 'g12-ch5-example-5.36':
      if(/^(3\\left\(-\\dfrac|\\dfrac\{x\^2\}\{16\}|20\^2 = )/.test(tex) && tex.includes(raw`\implies`))
        return rows(tex.split(/ (?=\\implies)/));
      break;
    case 'g12-ch6-example-6.22':
      if(tex.includes(raw`-35\hat{k},\qquad`))return rows(tex.split(raw`\qquad`));
  }
}

const shortRelations=new Map([
  ['g12-ch4-ex4.1-q1-i',String.raw`\sin x=0`],
  ['g12-ch4-example-4.19',String.raw`|x| < 1, x \neq 0`],
  ['g12-ch4-example-4.27','x = -1'],
  ['g12-ch6-example-6.11',String.raw`\vec{r} = \overrightarrow{AO}`],
  ['g12-ch6-example-6.21',String.raw`(\vec{a}\times\vec{b})\times(\vec{c}\times\vec{d})`],
]);

// 2025 Volume I uses arrows. Only these single-letter vector names and
// zero vectors were checked in the mixed-notation examples in both media.
// Keep the approved source intact, including scalar names and unit hats.
const exampleVectorSymbols = new Map([
  ['g12-ch6-example-6.1', '0abc'],
  ['g12-ch6-example-6.4', '0abc'],
  ['g12-ch6-example-6.6', 'bc'],
  ['g12-ch6-example-6.10', 'Fd'],
  ['g12-ch6-example-6.11', 'Fr'],
  ['g12-ch6-example-6.17', 'abcuvw'],
  ['g12-ch6-example-6.18', 'abcuvw'],
  ['g12-ch6-example-6.19', 'Rabcuvwxyz'],
  ['g12-ch6-example-6.20', 'Rabcuxyz'],
  ['g12-ch6-example-6.21', 'Rabcdpqxyz'],
  ['g12-ch6-example-6.22', 'abc'],
  ['g12-ch6-example-6.23', 'Labcdpq'],
  ['g12-ch6-example-6.24', '0dpr'],
  ['g12-ch6-example-6.25', '0dpr'],
  ['g12-ch6-example-6.26', 'dpr'],
  ['g12-ch6-example-6.27', 'dr'],
  ['g12-ch6-example-6.34', 'nruv'],
  ['g12-ch6-example-6.38', 'nr'],
  ['g12-ch6-example-6.39', 'nr'],
  ['g12-ch6-example-6.40', 'nr'],
  ['g12-ch6-example-6.41', 'npr'],
  ['g12-ch6-example-6.43', 'npruv'],
  ['g12-ch6-example-6.44', 'npruv'],
  ['g12-ch6-example-6.45', 'dnp'],
  ['g12-ch6-example-6.46', 'Nnpruvw'],
  ['g12-ch6-example-6.49', '0n'],
]);

// Reflow successive transformations in Chapter 2. Only split outer
// relations. Keep limits, conditions, paired assignments and bounds intact.
function complexRows(tex){
  const aligned=tex.startsWith('\\begin{aligned}');
  if(/\\begin\{(?!aligned\})/.test(tex))return tex;
  const body=aligned?tex.slice(15,-13):tex;
  const split=row=>{
    let depth=0;
    const cuts=[];
    for(const match of row.matchAll(/\\[a-zA-Z]+|\\.|[{}()[\]=,;]/g)){
      const tok=match[0];
      if('{[('.includes(tok))depth++;
      else if('}])'.includes(tok))depth--;
      else if(!depth){
        if([',',';','\\iff','\\implies','\\Rightarrow'].includes(tok))return row;
        if(tok==='='||/^\\(?:leq?|geq?)$/.test(tok))cuts.push(match.index);
      }
    }
    if(depth||cuts.length<2||!row.includes('=')||row.includes('\\text{if'))return row;
    if(aligned && !row.includes('&'))return row;
    let out=row;
    for(const i of cuts.reverse()){
      if(row[i-1]==='&')continue;
      const start=i===cuts[cuts.length-1];
      if(start&&aligned)continue;
      out=out.slice(0,i)+(start?'&':'\\\\&')+out.slice(i);
    }
    return out;
  };
  const result=body.split('\\\\').map(split).join('\\\\');
  return result===body?tex:'\\begin{aligned}'+result+'\\end{aligned}';
}

// Work on display TeX only. Keep original annotations and authored mobile
// layouts. A relation inside an argument, matrix, limit, condition or paired
// delimiter belongs to that expression, not to the outer derivation.
const displaySources=new WeakMap();
function workingRows(tex){
  // A whole boxed derivation may itself contain a chain. Keep the box.
  const boxed=tex.match(/^\\boxed\{([\s\S]+)\}$/);
  if(boxed&&!boxed[1].includes('\\boxed{'))return '\\boxed{'+workingRows(boxed[1])+'}';
  // Some probability answers put the calculations after a piecewise CDF.
  // Format the calculations independently of the cases and their conditions.
  const afterCases=tex.match(/^([\s\S]*?\\end\{cases\},\s*\\qquad\s*)(\\begin\{aligned\}[\s\S]*\\end\{aligned\})$/);
  if(afterCases)return '\\begin{gathered}'+afterCases[1].replace(/\\qquad\s*$/,'')+'\\\\'+workingRows(afterCases[2])+'\\end{gathered}';
  const outer=tex.match(/^\\begin\{(aligned|gathered)\}([\s\S]*)\\end\{\1\}$/);
  const body=outer?outer[2]:tex;
  const aligned=outer?.[1]==='aligned';
  const tokens=/\\(?:begin|end)\{[^{}]*\}|\\text\{\s*(?:or|and|அல்லது|மற்றும்)\s*\}|\\(?:[a-zA-Z]+|.)|:(?=\\ )|[{}()[\]=,;&]/g;
  let depth=0,env=0,delimiters=0,seen=false,start=0,arrow=false,separator=0;
  const cuts=[];
  for(const {0:t,index:i} of body.matchAll(tokens)){
    if(t.startsWith('\\begin{')){env++;continue;}
    if(t.startsWith('\\end{')){env--;continue;}
    if(env)continue;
    if(t==='{'){depth++;continue;}
    if(t==='}'){depth--;continue;}
    if(depth)continue;
    if(['(','[','\\{','\\langle','\\lvert','\\lVert'].includes(t)){delimiters++;continue;}
    if([')',']','\\}','\\rangle','\\rvert','\\rVert'].includes(t)){delimiters=Math.max(0,delimiters-1);continue;}
    if(t==='\\\\'){start=i+2;separator=0;seen=arrow=false;delimiters=0;continue;}
    if(delimiters)continue;
    // A new independent equation starts after the list separator, never
    // between its left side and its equals sign. Leave bare value lists alone.
    if(seen && ([',',';',':','\\quad','\\qquad'].includes(t)||t.startsWith('\\text{'))){
      separator=i+t.length;
      continue;
    }
    const implication=/^\\(?:implies|iff|Rightarrow|Longrightarrow|Leftrightarrow|Longleftrightarrow|therefore)$/.test(t);
    // Separate a distribution declaration (X ~ B) from its mass function.
    const relation=t==='='||t==='\\sim'||implication;
    if(!relation)continue;
    // Keep the first equality after an implication with its conclusion.
    const lhs=body.slice(start,i);
    if((seen||implication&&lhs.replace(/[\s&]/g,'')) && (!arrow||implication)){
      const distinct=!implication&&separator>start && /[a-zA-Z0-9]/.test(body.slice(separator,i).replace(/\\(?:q?quad|;|,)/g,''));
      const pos=distinct?separator:i-(lhs.match(/&\s*$/)?.[0].length||0);
      if(pos>start)cuts.push([pos,aligned&&body[pos]!=='&'?'&':'']);
    }
    seen=true;
    separator=0;
    arrow=implication;
  }
  if(!cuts.length||depth||env)return tex;
  let rows=body;
  for(const [pos,prefix] of cuts.reverse())rows=rows.slice(0,pos)+'\\\\'+prefix+rows.slice(pos);
  const type=outer?.[1]||'gathered';
  return '\\begin{'+type+'}'+rows+'\\end{'+type+'}';
}

function formatWorking(panel){
  for(const formula of panel.querySelectorAll('.formula')){
    // Figure captions list coordinates, labels and simultaneous constraints.
    // They must match the same labels in the enlarged diagram.
    if(formula.closest('figcaption'))continue;
    const original=displaySources.get(formula);
    if(!original)continue;
    const layout=workingRows(original);
    if(original===layout)continue;
    // As in the library's responsive layouts, keep the original MathML
    // expression and TeX for screen readers and copying.
    const variant=document.createElement('span');
    katex.render(layout,variant,{displayMode:true,throwOnError:true,trust:false,strict:'ignore',output:'html'});
    formula.querySelector('.katex-html').replaceWith(variant.querySelector('.katex-html'));
    displaySources.set(formula,layout);
  }
}

function math(tex,display=true,route=root.dataset.route){
  const n=el(display?'div':'span','',display?'formula':'formula-inline');
  if(display && isChapter9Integral(tex))n.classList.add('integration-display');
  const source=localizeTex(tex);

  const narrow=goldPromptLayout(route,source);
  const gold=/^g12-ch[3-6]-/.test(route) && goldLayouts.get(source);
  if(narrow||(!display&&gold))n.classList.add('gold-multiline');
  // The chapter's symmetric-sum notation changes the lookup key. Recover the
  // authored line breaks before localizing the display, including in Exam Mode.
  const sumLayout=display && /^g12-ch3-example-/.test(route) &&
    source.includes('\\sum\\nolimits_') && workedExampleLayouts.get(tex);
  const layout=narrow||gold||(sumLayout&&workingRows(localizeTex(sumLayout)))||
    display&&workedExampleLayoutRoutes.has(root.dataset.route)&&workedExampleLayouts.get(source);
  const grouped=display && groupedSolution(route,tex);
  let rendered=grouped ? localizeTex(grouped) : layout||source;
  if(!display && shortRelations.get(route)===tex)n.classList.add('math-unit','gold-short');
  const vectors=exampleVectorSymbols.get(route);
  if(vectors)rendered=rendered.replace(/\\mathbf *([A-Za-z0-9])/g,
    (token,symbol)=>vectors.includes(symbol)?'\\vec{'+symbol+'}':token);
  // Keep each cosine and sine pair on one line. The outer gathered row
  // for the integer parameter in Q1(i–iii) remains separate.
  if(display && /^g12-ch2-ex2\.7-q(?:1-(?:i|ii|iii|iv)|2-i)$/.test(route)){
    rendered=source.replace(/\\begin\{gathered\}\\cos(.+?)\\\\(?:\{\})?\+i\\sin\1\\end\{gathered\}/,
      String.raw`\cos$1+i\sin$1`);
    // Size both legacy and horizontal sources. Q1(iv)'s standalone
    // final answer repeats the last step and already fits without scaling.
    const generalForm=rendered.startsWith(String.raw`\begin{gathered}`) && rendered.includes(String.raw`\\k \in`);
    const polarStep=!rendered.startsWith('=\\dfrac') && rendered.includes('\\left[\\cos') && !rendered.startsWith(String.raw`\sqrt2\left[`);
    if(generalForm || polarStep)
      n.classList.add('polar-pair');
  }
  // Keep the real and imaginary terms together without changing the
  // authored solution or the separate equations in the derivation.
  if(display && /^g12-ch2-ex2\.8-q4-(?:i|ii|iii|iv)$/.test(route) &&
     source.startsWith('\\begin{aligned}u')) {
    rendered=source.replace('\\\\&\\quad +i','+i');
  }
  if(route==='g12-ch1-ex1.8-q3'&&source===String.raw`\frac{|\operatorname{adj} B|}{|C|}=`){
    n.classList.add('adj-ratio');
    rendered=source.replace('\\frac','\\dfrac');
  }
  if(display&&CHAPTER1_MATRIX_ROUTE_RE.test(root.dataset.route)&&/\\begin\{(?:[pbBvV]?matrix|array)\}/.test(rendered)){
    n.classList.add('matrix-formula');
    rendered=chapter1MatrixLayout(rendered);
  }
  if(display && /^g12-ch2-/.test(route) && !layout && !grouped)
    rendered=complexRows(rendered);
  if(display)displaySources.set(n,rendered);
  katex.render(rendered,n,{displayMode:display,throwOnError:true,trust:false,strict:'ignore',output:'htmlAndMathml'});
  if(rendered!==source)n.querySelector('annotation[encoding="application/x-tex"]').textContent=source;
  queueFormulaLayout();
  return n;
}

let formulaFrame = 0;
function queueFormulaLayout(){
  if(formulaFrame)return;
  formulaFrame=requestAnimationFrame(()=>{
    formulaFrame=0;
    if (/^library-[2-6]\//.test(root.dataset.route)) window.ChapterTwoLibrary?.layoutMath();
    const chapterOneQuestion=/^g12-ch1-(?:ex1\.|example-1\.)/.test(root.dataset.route);
    const goldQuestion=/^g12-ch[2-6]-/.test(root.dataset.route);
    const formulas=root.querySelectorAll(chapterOneQuestion||goldQuestion||root.dataset.route?.includes('-example-') ? '.formula, .formula-inline' : '.formula, .infinity-panel .formula-inline, .glee-paper .formula-inline');
    const changes=[];
    for(const formula of formulas){
      if(!formula.getClientRects().length)continue;
      const block=formula.classList.contains('formula') || formula.matches('.glee-paper .formula-inline');
      const width=block?formula.clientWidth:(formula.closest('.prose,.option-content') || formula.parentElement)?.clientWidth;
      if(!width)continue;
      const content=formula.querySelectorAll('.katex-html > .base, .katex-display > .katex > .katex-html');
      const unit=chapterOneQuestion && !block && formula.closest('.prompt,.vp-panel[data-mode="detailed"]');
      const wide=unit ? formula.querySelector('.katex-html').getBoundingClientRect().width>width+1 :
        block?formula.scrollWidth>width+1:
        goldQuestion && formula.classList.contains('gold-multiline') ? formula.scrollWidth>width+1 :
        [...content].some(part=>part.getBoundingClientRect().width>width+1);
      if(wide!==formula.classList.contains('formula-scroll'))changes.push([formula,wide]);
    }
    for(const [formula,wide] of changes){
      formula.classList.toggle('formula-scroll',wide);
      if(wide){
        formula.tabIndex=0;
        formula.setAttribute('role','region');
        formula.setAttribute('aria-label',T('Scrollable equation','நகர்த்திப் படிக்கக்கூடிய சமன்பாடு'));
      }else{
        formula.removeAttribute('tabindex');
        formula.removeAttribute('role');
        formula.removeAttribute('aria-label');
      }
    }
  });
}
// Observe a fixed, size-contained viewport probe, never the reader subtree.
// Formula padding, opening details and replacing a practice question cannot
// resize this probe. The observer only queues a later frame; it does not
// mutate the observed box. This also catches WebKit viewport changes that
// settle after the window resize event.
const formulaWidthProbe=document.createElement('div');
formulaWidthProbe.setAttribute('aria-hidden','true');
formulaWidthProbe.style.cssText='position:fixed;inset:0 0 auto;height:0;contain:strict;visibility:hidden;pointer-events:none;overflow:hidden';
document.body.append(formulaWidthProbe);
let formulaViewportWidth=-1;
if(typeof ResizeObserver==='function'){
  const viewportObserver=new ResizeObserver(entries=>{
    const width=entries[0].contentRect.width;
    if(width===formulaViewportWidth)return;
    formulaViewportWidth=width;
    queueFormulaLayout();
  });
  viewportObserver.observe(formulaWidthProbe);
}
window.addEventListener('resize',queueFormulaLayout,{passive:true});
window.visualViewport?.addEventListener('resize',queueFormulaLayout,{passive:true});
window.addEventListener('pageshow',queueFormulaLayout);
document.fonts.ready.then(queueFormulaLayout);
document.fonts.addEventListener('loadingdone',queueFormulaLayout);
root.addEventListener('toggle',queueFormulaLayout,true);
// Text scaling through document styles can change metrics without a resize.
// Observe only these external settings, never the measured formula subtree.
new MutationObserver(queueFormulaLayout).observe(document.documentElement,{
  attributes:true,attributeFilter:['style','class','lang']
});

// Only concept rules use these presentation-only line breaks. Exercise math remains unchanged.
// Preserve the original mathematical statements and keep independent identities on separate lines.
function conceptRule(tex){
  const wrap=el('div','','concept-rule');
  wrap.append(el('span',T('Mathematical rule','கணித விதி'),'micro-label'));
  if(tex===String.raw`\rho(A) = \text{number of nonzero rows in row-echelon form}`){
    const definition=el('div','','rule-definition');
    definition.append(math(String.raw`\rho(A) =`,false),el('span',T('number of nonzero rows in row-echelon form','படி வடிவ பூச்சியமற்ற நிரைகளின் எண்ணிக்கை')));
    wrap.append(definition);
    return wrap;
  }
  let lines;
  if(tex.includes(String.raw`R_i \leftrightarrow R_j`) && tex.includes(String.raw`R_i + kR_j`)){
    lines=[String.raw`R_i \leftrightarrow R_j\;(i\ne j)`,String.raw`R_i \rightarrow kR_i\;(k\ne0)`,String.raw`\begin{aligned}&R_i \rightarrow R_i + kR_j\\&\quad (i\ne j,\;k\ne0)\end{aligned}`];
  }else if(tex.includes(String.raw`\rho([A \mid B])`) && tex.includes(String.raw`\text{unique}`)){
    lines=[String.raw`\begin{aligned}&\rho(A)=\rho([A\mid B])=n\\&\Rightarrow\text{unique}\end{aligned}`,String.raw`\begin{aligned}&\rho(A)=\rho([A\mid B])<n\\&\Rightarrow\text{infinite}\end{aligned}`,String.raw`\begin{aligned}&\rho(A)<\rho([A\mid B])\\&\Rightarrow\text{no solution}\end{aligned}`];
  }else{
    lines=tex.startsWith(String.raw`\begin{aligned}`)?[tex]:tex.split(/,\s*\\(?:qquad|quad|;)\s*/);
    const breaks=[
      [String.raw`z_1 + z_2 =`,'='],
      [String.raw`z^{-1} =` ,String.raw` = \dfrac{\bar{z}}`],
      [String.raw`|z - z_0| = r`,String.raw`\iff`],
      [String.raw`(r_1\operatorname{cis}`,'='],
      [String.raw`(\cos\theta + i\sin\theta)^n`,'=']
    ];
    lines=lines.flatMap(line=>{
      for(const [prefix,separator] of breaks){
        if(line.startsWith(prefix)){
          const cut=line.indexOf(separator);
          if(cut>0)return [line.slice(0,cut).trim(),line.slice(cut).trim()];
        }
      }
      return [line];
    });
  }
  for(const line of lines)wrap.append(math(line));
  return wrap;
}

function appendDisplayRow(container,tex,punct=''){
  const row=el('div','','formula-display-row');
  row.append(math(tex,true));
  if(punct)row.append(el('span',punct,'display-punct'));
  container.append(row);
  return row;
}

function paragraph(b,options){
  const n=el('div','','step');
  let raw=b[lang]||'';
  // The bilingual Q5 stem stores the scalar and its matrix as adjacent tokens.
  if(root.dataset.route==='g12-ch1-ex1.1-q5'){
    raw=raw.replace(String.raw`A = «\frac{1}{9}»«\begin{bmatrix}`,String.raw`«A = \frac{1}{9}\begin{bmatrix}`);
  }
  const standalone=raw.match(STANDALONE_MATH_RE);
  if(standalone){
    appendDisplayRow(n,standalone[1],standalone[2]);
  }else if(raw.trim()){
    const parts=raw.split(/«([^»]+)»/);
    let currentP=null;
    let lastDisplayRow=null;
    const flushP=()=>{
      if(!currentP)return;
      while(currentP.lastChild&&currentP.lastChild.nodeType===3){
        const trimmed=currentP.lastChild.nodeValue.replace(/[ \t]+$/,'');
        if(trimmed){currentP.lastChild.nodeValue=trimmed;break;}
        currentP.removeChild(currentP.lastChild);
      }
      if(currentP.childNodes.length)n.append(currentP);
      currentP=null;
    };
    const ensureP=()=>{
      if(!currentP)currentP=el('p','','prose');
      return currentP;
    };
    for(let i=0;i<parts.length;i++){
      if(i%2===0){
        let text=parts[i];
        if(!text)continue;
        if(lastDisplayRow&&!currentP){
          const pm=text.match(lastDisplayRow.firstElementChild.classList.contains('integration-display')?
            TRAILING_GLUE_RE:DISPLAY_PUNCT_RE);
          if(pm){
            lastDisplayRow.append(el('span',pm[1],'display-punct'));
            text=text.slice(pm[1].length).replace(/^[ \t]+/,'');
          }else{
            text=text.replace(/^[ \t]+/,'');
          }
          lastDisplayRow=null;
        }else if(!currentP){
          text=text.replace(/^[ \t]+/,'');
        }
        if(text&&text.trim()){
          ensureP().append(document.createTextNode(text));
        }else if(text&&currentP){
          currentP.append(document.createTextNode(' '));
        }
      }else{
        const tex=parts[i];
        if(!tex.trim())continue;
        // Only lift a complete equation following an instruction, never a short parameter in prose.
        const stem=options?.displayIntegrals && tex.includes('=') &&
          (/(?:solve|equation|satisfying|தீர்க்க|சமன்பாடு)\s*[:.]?\s*$/iu.test(parts[i-1]) ||
           /^\s*எனும் சமன்பாட/u.test(parts[i+1]));
        if(stem||isDisplayTex(tex)||isChapter9DisplayIntegral(tex,parts[i-1],parts[i+1],options?.displayIntegrals)){
          flushP();
          lastDisplayRow=appendDisplayRow(n,tex);
        }else{
          lastDisplayRow=null;
          const p=ensureP();
          const mNode=math(tex,false,options?.route);
          const nextRaw=parts[i+1]||'';
          const glue=nextRaw.match(TRAILING_GLUE_RE);
          const canWrap=tex.length<=32&&!tex.includes(String.raw`\quad`)&&!tex.includes(String.raw`\qquad`);
          if(glue&&canWrap){
            const unit=el('span','','math-unit');
            // Pull an immediately preceding opening delimiter into the unbroken unit.
            if(p.lastChild&&p.lastChild.nodeType===3&&/[(\[]$/.test(p.lastChild.nodeValue)){
              const openChar=p.lastChild.nodeValue.slice(-1);
              p.lastChild.nodeValue=p.lastChild.nodeValue.slice(0,-1);
              if(!p.lastChild.nodeValue)p.removeChild(p.lastChild);
              unit.append(document.createTextNode(openChar));
            }
            unit.append(mNode,document.createTextNode(glue[1]));
            p.append(unit);
            parts[i+1]=nextRaw.slice(glue[1].length);
          }else{
            p.append(mNode);
          }
        }
      }
    }
    flushP();
  }
  for(const [i,tex] of (b.math||[]).entries()){
    const formula=math(tex,true);
    const notes=b.sideWork?.[i];
    if(!notes){n.append(formula);continue;}
    const row=el('div','','working-pair');
    const aside=el('aside');
    aside.setAttribute('aria-label',T('Supporting calculation','துணைக் கணக்கீடு'));
    aside.append(...notes.map(note=>math(note,true)));
    row.append(formula,aside);
    n.append(row);
  }
  return n;
}
function section(title,blocks,style='card'){
  const n=el('section','',style);n.append(el('h2',title),...blocks.map(paragraph));return n;
}
// The labelled reading applies only while the detailed solution is visible.
// Some vector stems use a shorter paraphrase in the shared reader.
function showTextbookPrompt(prompt,q,detailed){
  if(!q.detailCorrection)return;
  const printed=q.detailCorrection.printed;
  const blocks=detailed&&printed?[printed]:q.prompt;
  prompt.replaceChildren(...blocks.map(b=>paragraph(b,{displayIntegrals:true})));
  if(detailed)prompt.prepend(el('h2',T('Original textbook question','பாடநூலில் உள்ள வினா')));
}

function textbookCorrection(note){
  const box=el('section','','card textbook-correction');
  box.append(el('h3',T('Suggested textbook correction','பாடநூல் வினாவுக்கான பரிந்துரைக்கப்பட்ட திருத்தம்')),
    paragraph(note.revision),el('h3',T('Why a correction is needed','திருத்தம் ஏன் தேவை?')),paragraph(note.reason));
  return box;
}

function answerSection(b){
  const n=el('section','','card answer');
  const h=el('h2');
  const badge=el('span','✓','answer-badge');
  badge.setAttribute('aria-hidden','true');
  h.append(badge,document.createTextNode(T('Answer','விடை')));
  n.append(h);
  const rawText=(b[lang]||'').trim();
  const formulas=Array.isArray(b.math)?b.math:[];
  const redundantRe=lang==='ta'?REDUNDANT_ANSWER_TA:REDUNDANT_ANSWER_EN;
  const suppressText=formulas.length>0&&rawText&&redundantRe.test(rawText);
  const embeddedNorms=new Set();
  if(!suppressText&&rawText.includes('«')){
    for(const m of rawText.matchAll(/«([^»]+)»/g))embeddedNorms.add(normTex(m[1]));
  }
  const uniqueFormulas=formulas.filter(f=>!embeddedNorms.has(normTex(f)));
  n.append(paragraph({
    en:suppressText?'':(b.en||''),
    ta:suppressText?'':(b.ta||''),
    math:uniqueFormulas
  }));
  return n;
}
function grid(){return el('nav','','grid');}
const special=()=>location.hash.slice(1)||'home';
const partLabel=key=>String(key||'—').replace(/-(.+)$/, '($1)');
const countLabel=(n)=>T(n+' items',n+' வினாக்கள்');
const chapterOf=q=>q.chapter||Number(q.exercise.split('.')[0]);
const chapterTitles={
  3:{en:'Theory of Equations',ta:'சமன்பாட்டியல்'},
  4:{en:'Inverse Trigonometric Functions',ta:'நேர்மாறு முக்கோணவியல் சார்புகள்'},
  5:{en:'Two Dimensional Analytical Geometry-II',ta:'இரு பரிமாண பகுமுறை வடிவியல் – II'},
  6:{en:'Applications of Vector Algebra',ta:'வெக்டர் இயற்கணிதத்தின் பயன்பாடுகள்'},
  7:{en:'Applications of Differential Calculus',ta:'வகை நுண்கணிதத்தின் பயன்பாடுகள்'},
  8:{en:'Differentials and Partial Derivatives',ta:'வகையீடுகள் மற்றும் பகுதி வகைக்கெழுக்கள்'},
  9:{en:'Applications of Integration',ta:'தொகை நுண்கணிதத்தின் பயன்பாடுகள்'},
  10:{en:'Ordinary Differential Equations',ta:'சாதாரண வகைக்கெழுச் சமன்பாடுகள்'},
  11:{en:'Probability Distributions',ta:'நிகழ்தகவு பரவல்கள்'},
  12:{en:'Discrete Mathematics',ta:'தனிநிலைக் கணிதம்'},
};

function breadcrumb(items){
  const nav=el('nav','','breadcrumb');
  nav.setAttribute('aria-label',T('Breadcrumb','வழித்தடம்'));
  items.forEach((item,i)=>{
    if(i>0){const sep=Jade.glyph('chevron');sep.classList.add('crumb-sep');sep.setAttribute('aria-hidden','true');nav.append(sep);}
    if(item.hash){const a=el('a',item.label);a.href='#'+item.hash;nav.append(a);}
    else{const cur=el('span',item.label,'crumb-cur');cur.setAttribute('aria-current','page');nav.append(cur);}
  });
  return nav;
}

function hubTile(hash,iconSvg,titleText,metaText,descText){
  const a=el('a','','hub-tile');
  a.href='#'+hash;
  const top=el('span','','hub-tile-top');
  const icon=el('span','','hub-tile-icon');
  icon.setAttribute('aria-hidden','true');
  icon.innerHTML=iconSvg;
  const arrow=Jade.glyph('chevron');arrow.classList.add('hub-tile-arrow');
  arrow.setAttribute('aria-hidden','true');
  top.append(icon,arrow);
  a.append(top,el('strong',titleText,'hub-tile-title'));
  if(descText)a.append(el('span',descText,'hub-tile-desc'));
  a.append(el('small',metaText,'hub-tile-meta'));
  return a;
}

const MATRIX_ICON='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 8H7v32h7m20-32h7v32h-7" stroke-linecap="round"/><rect x="15" y="15" width="6" height="6" rx="1"/><rect x="27" y="15" width="6" height="6" rx="1"/><rect x="15" y="27" width="6" height="6" rx="1"/><rect x="27" y="27" width="6" height="6" rx="1"/></svg>';
const COMPLEX_ICON='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="8" y1="32" x2="40" y2="32"/><line x1="16" y1="8" x2="16" y2="40"/><line x1="16" y1="32" x2="34" y2="14" stroke-width="2.4"/><circle cx="34" cy="14" r="3.2" fill="currentColor"/><path d="M24 32a8 8 0 0 0-2.3-5.6" stroke-dasharray="3 2"/></svg>';
const EQUATION_ICON='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 17 13 14m0-14L9 31m20-10h10m-10 7h10"/></svg>';
const BOOK_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5A2.5 2.5 0 0 1 20 22z"/></svg>';
const CHECKLIST_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 6 2 2 3-4m-5 8 2 2 3-4m-5 8 2 2 3-4m3-10h10m-10 6h10m-10 6h10"/></svg>';
const LAB_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4H4v16h3M17 4h3v16h-3"/><circle cx="10" cy="9" r="1.4" fill="currentColor"/><circle cx="14" cy="9" r="1.4" fill="currentColor"/><circle cx="10" cy="15" r="1.4" fill="currentColor"/><circle cx="14" cy="15" r="1.4" fill="currentColor"/></svg>';
const GUIDE_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.7-2.3 2.2-2.3 3.7"/><circle cx="12" cy="17.2" r=".8" fill="currentColor"/></svg>';

function exerciseTile(ex,count){
  const tile=link('', 'ex-'+ex, 'link exercise-tile');
  tile.append(Jade.glyph('exercises'),el('span',T('Exercise ','பயிற்சி ')+ex,'ex-title'),el('small',countLabel(count)),Jade.glyph('chevron'));
  return tile;
}

function exampleTile(ch,count){
  return hubTile('examples-'+ch,BOOK_ICON,T('Worked Examples','தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்'),T(count+' examples',count+' எடுத்துக்காட்டுகள்'));
}

function renderChapter1Block(){
  const wrap=el('section','','chapter-block');
  const title=el('div','','chapter-title'),mark=el('span','','matrix-mark');mark.setAttribute('aria-hidden','true');
  mark.innerHTML=window.TriggleGlyph?.chapter("g12-ch1")||MATRIX_ICON;
  title.append(mark,el('h1',T('Applications of Matrices and Determinants','அணிகள் மற்றும் அணிக்கோவைகளின் பயன்பாடுகள்')));
  wrap.append(title);
  const sections=el('div','','section-links hub-tiles');
  const exCount=questions.filter(q=>chapterOf(q)===1&&q.kind==='textbook-example').length;
  sections.append(
    hubTile('labs',BOOK_ICON,T('Concepts','கருத்துகள்'),typeof Labs!=='undefined'?T(Labs.length+' concepts',Labs.length+' கருத்துகள்'):''),
    hubTile('workshop',LAB_ICON,T('Interactive workshop','ஊடாடும் பயிற்சிக்கூடம்'),T('9 labs','9 ஆய்வகங்கள்')),
    ...(exCount?[exampleTile(1,exCount)]:[]),
  );
  wrap.append(sections,el('h2',T('Exercises','பயிற்சிகள்'),'section'));
  const g=grid();g.classList.add('chapter-grid');g.setAttribute('aria-label',T('Chapter 1 exercises','அத்தியாயம் 1 பயிற்சிகள்'));wrap.append(g);
  for(let i=1;i<=8;i++){
    const ex='1.'+i,count=questions.filter(q=>q.exercise===ex&&listedQuestion(q)).length;
    g.append(exerciseTile(ex,count));
  }
  return wrap;
}

function renderChapter2Block(){
  const wrap=el('section','','chapter-block');
  const title=el('div','','chapter-title'),mark=el('span','','complex-mark');mark.setAttribute('aria-hidden','true');
  mark.innerHTML=window.TriggleGlyph?.chapter("g12-ch2")||COMPLEX_ICON;
  title.append(mark,el('h1',T('Complex Numbers','கலப்பு எண்கள்')));
  wrap.append(title);
  if(window.ChapterTwoLibrary)return wrap;
  const sections=el('div','','section-links hub-tiles');
  const exCount=questions.filter(q=>chapterOf(q)===2&&q.kind==='textbook-example').length;
  sections.append(
    hubTile('complex-labs',BOOK_ICON,T('Concepts & Visual Labs','கருத்துகளும் காட்சி ஆய்வகங்களும்'),typeof ComplexLabs==='undefined'?'':T(ComplexLabs.scenes.length+' concepts',ComplexLabs.scenes.length+' கருத்துகள்')),
    hubTile('complex-glossary',GUIDE_ICON,T('Symbol guide','குறியீட்டு வழிகாட்டி'),T(ch2Glossary.length+' symbols',ch2Glossary.length+' குறியீடுகள்'),T('Key formulas, Arg(z), cis θ & ω','முக்கிய குறியீடுகள், Arg(z), cis θ, ω')),
    ...(exCount?[exampleTile(2,exCount)]:[])
  );
  wrap.append(sections,el('h2',T('Exercises','பயிற்சிகள்'),'section'));
  wrap.append(chapterTwoExerciseGrid());
  return wrap;
}

function chapterTwoExercises(){
  return questions.filter(q=>chapterOf(q)===2 && q.kind!=='textbook-example' && listedQuestion(q));
}

function chapterTwoExerciseGrid(){
  const items=chapterTwoExercises();
  const g=grid();g.classList.add('chapter-grid');g.setAttribute('aria-label',T('Chapter 2 exercises','அத்தியாயம் 2 பயிற்சிகள்'));
  for(const ex of new Set(items.map(q=>q.exercise))){
    g.append(exerciseTile(ex,items.filter(q=>q.exercise===ex).length));
  }
  return g;
}

function renderExerciseChapter(ch){
  const wrap=el('section','','chapter-block');
  const title=el('div','','chapter-title'),mark=el('span','','complex-mark');mark.setAttribute('aria-hidden','true');
  mark.innerHTML=window.TriggleGlyph?.chapter("g12-ch"+ch)||EQUATION_ICON;
  title.append(mark,el('h1',chapterTitles[ch][lang]));
  wrap.append(title);
  if(window.GoldBooks?.[ch])return wrap;
  const exCount=questions.filter(q=>chapterOf(q)===ch&&q.kind==='textbook-example').length;
  if(exCount){
    const sections=el('div','','section-links hub-tiles');
    sections.append(exampleTile(ch,exCount));
    wrap.append(sections);
  }
  wrap.append(el('h2',T('Exercises','பயிற்சிகள்'),'section'));
  const g=grid();g.classList.add('chapter-grid');g.setAttribute('aria-label',T('Chapter exercises','அத்தியாயப் பயிற்சிகள்'));wrap.append(g);
  const chapterQuestions=questions.filter(q=>chapterOf(q)===ch&&q.kind!=='textbook-example');
  for(const ex of new Set(chapterQuestions.map(q=>q.exercise))){
    g.append(exerciseTile(ex,chapterQuestions.filter(q=>q.exercise===ex).length));
  }
  return wrap;
}

function chapterHubCard(num,hash,iconSvg,titleText,metaText){
  const a=el('a','','chapter-hub-card');
  a.href='#'+hash;
  const top=el('span','','chapter-hub-top');
  const icon=el('span','','hub-tile-icon');icon.setAttribute('aria-hidden','true');icon.innerHTML=window.TriggleGlyph?.chapter('g12-ch'+Number(num))||iconSvg;
  const arrow=Jade.glyph('chevron');arrow.classList.add('hub-tile-arrow');arrow.setAttribute('aria-hidden','true');
  top.append(icon,arrow);
  if(window.G12Review){
    const approved=G12Release.public.includes(Number(num));
    if(!approved)arrow.replaceWith(G12Review.lockIcon());
    if(!approved)metaText=T('Teacher view','ஆசிரியர் பார்வை');
    else metaText=countLabel(Number(num)===2?complexQuestionCount():G12Release.counts[Number(num)]);
  }
  a.append(top,el('span',T('Chapter ','அத்தியாயம் ')+num,'chapter-hub-number'),el('strong',titleText),el('small',metaText));
  return a;
}

function home(){
  const heading=el('h1',T('Class 12 Mathematics','12 ஆம் வகுப்புக் கணிதம்'));
  // The maintained public reader lives next to the Grade 9/10 application.
  // Standalone review builds must not navigate to an unrelated parent site.
  if(location.pathname.includes('/g12-preview/')){
    const header=el('div','','g12-directory-header');
    const toggle=el('button','','g12-class-switch');
    toggle.type='button';
    toggle.setAttribute('aria-controls','g12-class-options');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label',T('Class 12 Mathematics · Change class','12 ஆம் வகுப்புக் கணிதம் · வகுப்பை மாற்றுக'));
    const arrow=Jade.glyph('down');arrow.setAttribute('aria-hidden','true');
    toggle.append(document.createTextNode(T('Class 12 Mathematics','12 ஆம் வகுப்புக் கணிதம்')+' '),arrow);
    heading.replaceChildren(toggle);
    const chapterCount=window.G12Release?Object.keys(G12Release.counts).length:2+Object.keys(chapterTitles).filter(ch=>questions.some(q=>chapterOf(q)===Number(ch)&&q.kind!=='textbook-example')).length;
    header.append(heading,el('span',T(chapterCount+' chapters',chapterCount+' அத்தியாயங்கள்'),'g12-directory-count'));
    const options=el('div','','g12-class-options');
    options.id='g12-class-options';options.hidden=true;options.setAttribute('role','group');
    options.setAttribute('aria-label',T('Change class','வகுப்பை மாற்றுக'));
    for(const grade of [10,12]){
      const option=el('button',T('Class ','வகுப்பு ')+grade,'g12-class-option'+(grade===12?' is-current':''));
      option.type='button';option.dataset.grade=String(grade);
      option.setAttribute('aria-pressed',String(grade===12));
      option.onclick=()=>{
        if(grade===12){closeOptions();toggle.focus();return;}
        location.href=(window.G12Review?.teacher?'../../':'../')+'?class='+grade+'&lang='+encodeURIComponent(lang);
      };
      options.append(option);
    }
    function closeOptions(){options.hidden=true;toggle.setAttribute('aria-expanded','false');}
    toggle.onclick=()=>{options.hidden=!options.hidden;toggle.setAttribute('aria-expanded',String(!options.hidden));};
    for(const target of [toggle,options])target.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&!options.hidden){event.preventDefault();closeOptions();toggle.focus();}
    });
    root.append(header,options);
  }else root.append(heading);
  const chHub=el('nav','','chapter-hub-grid');
  chHub.setAttribute('aria-label',T('Chapters','அத்தியாயங்கள்'));
  const matrixConcepts=chapterConcepts(1).length,complexConcepts=chapterConcepts(2).length;
  const complexCount=complexQuestionCount();
  chHub.append(
    chapterHubCard('01','chapter-1',MATRIX_ICON,T('Applications of Matrices and Determinants','அணிகள் மற்றும் அணிக்கோவைகளின் பயன்பாடுகள்'),T(`Ex 1.1–1.8 · 91 items · ${matrixConcepts} concepts`,`பயிற்சி 1.1–1.8 · 91 வினாக்கள் · ${matrixConcepts} கருத்துகள்`)),
    chapterHubCard('02','chapter-2',COMPLEX_ICON,T('Complex Numbers','கலப்பு எண்கள்'),T(`Ex 2.1–2.9 · ${complexCount} items · ${complexConcepts} concepts`,`பயிற்சி 2.1–2.9 · ${complexCount} வினாக்கள் · ${complexConcepts} கருத்துகள்`))
  );
  for(const [ch,title] of Object.entries(chapterTitles)){
    const count=questions.filter(q=>chapterOf(q)===Number(ch)&&q.kind!=='textbook-example').length;
    if(count||window.G12Release?.counts[ch]){
      const concepts=window.InfinityReview?chapterConcepts(Number(ch)).length:0;
      const meta=concepts?countLabel(count)+' · '+T(concepts+(concepts===1?' concept':' concepts'),concepts+(concepts===1?' கருத்து':' கருத்துகள்')):countLabel(count);
      chHub.append(chapterHubCard(ch.padStart(2,'0'),'chapter-'+ch,EQUATION_ICON,title[lang],meta));
    }
  }
  root.append(chHub);
}

function eurekaLessons(){
  const panel=el('details','','eureka-lessons');
  const lessons=[
    ['01',T('The Invisible Turn','கண்ணுக்குத் தெரியாத திருப்பம்'), '2:05'],
    ['03',T('When are two complex numbers equal?','இரு கலப்பெண்கள் எப்போது சமம்?'), '1:38'],
    ['04',T('Why do i and −i have the same square?','i மற்றும் −i இன் வர்க்கங்கள் ஏன் சமம்?'), '1:44'],
    ['05',T('The Infinite Loop','முடிவில்லாச் சுழற்சி'), '1:00'],
    ['06',T('The Magic Mirror','மாயக் கண்ணாடி'), '1:45'],
    ['07',T('The Invisible Ruler','கண்ணுக்குத் தெரியாத அளவுகோல்'), '1:35'],
    ['08',T('The Invisible Bridge','கண்ணுக்குத் தெரியாத பாலம்'), '0:48'],
    ['09',T('The Impossible Hideout','சாத்தியமற்ற மறைவிடம்'), '1:05'],
    ['10',T('The Secret Compass','ரகசியத் திசைகாட்டி'), '1:00'],
    ['11',T('The Laser Duel','லேசர் மோதல்'), '1:04'],
    ['12',T('The Secret Identity','ரகசிய அடையாளம்'), '1:17'],
    ['13',T('Multiply & Rotate','பெருக்கலும் சுழற்சியும்'), '1:00'],
    ['14',T('Divide & Rotate','வகுத்தலும் சுழற்சியும்'), '1:00'],
    ['15',T('The Power Shortcut','அடுக்கைக் கணக்கிடும் குறுக்குவழி'), '1:00'],
    ['16',T('The Three Impostors','மூன்று போலிகள்'), '1:00'],
    ['17',T('The Hidden Shapes','மறைந்திருக்கும் வடிவங்கள்'), '1:14']
  ];
  const heading=el('summary',T(`EUREKA · ${lessons.length} video lessons`,`EUREKA · ${lessons.length} காணொளிகள்`));
  heading.append(el('small',T('English audio','ஆங்கில ஒலி')));
  panel.append(heading);
  const stage=el('div');
  const message=el('p');
  message.setAttribute('role','status');
  // Stay idle on the chapter page. Only an explicit expansion signals interest.
  const prepared=new Map();
  // Keep primed video, playback and captions on the same cut for returning viewers.
  const revisions={'05':'c7f042d8','06':'b1ddd6cb','10':'437b6e46'};
  function lessonAsset(id,extension){
    return 'eureka-platinum-'+id+extension+(revisions[id]?'?v='+revisions[id]:'');
  }
  function prepare(id,title){
    const player=el('video');
    player.controls=true;
    player.playsInline=true;
    player.setAttribute('aria-label',title);
    player.preload='metadata';
    player.src=lessonAsset(id,'.mp4');
    return player;
  }
  function release(player){
    player.pause();
    player.removeAttribute('src');
    player.load();
    player.remove();
  }
  function discard(id){
    const item=prepared.get(id);
    if(!item)return;
    clearTimeout(item.timer);
    prepared.delete(id);
    item.player.onprogress=null;
    release(item.player);
  }
  function prime(id,title){
    if(prepared.has(id))return;
    const player=prepare(id,title);
    // Metadata is a hint. Drop unselected requests if the browser keeps loading.
    const timer=setTimeout(()=>discard(id),5000);
    prepared.set(id,{player,timer});
    player.onprogress=()=>{
      // A browser may ignore preload=metadata. Stop a speculative download
      // if it has already buffered several seconds of the lesson.
      if(player.buffered.length&&player.buffered.end(0)>6)discard(id);
    };
  }
  function stop(){
    for(const id of prepared.keys())discard(id);
    const player=stage.querySelector('video');
    if(player)release(player);
    message.textContent='';
    panel.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));
  }
  function canPrime(){
    const net=navigator.connection;
    return !document.hidden&&!net?.saveData&&!['slow-2g','2g','3g'].includes(net?.effectiveType);
  }
  for(const [id,title,duration] of lessons){
    const button=el('button');
    button.type='button';
    button.setAttribute('aria-pressed','false');
    button.append(el('b','▶ '+id),el('span',title),el('small',duration));
    button.onpointerdown=event=>{
      if(!event.isPrimary||event.button!==0)return;
      for(const key of prepared.keys())if(key!==id)discard(key);
      if(canPrime())prime(id,title);
    };
    button.onpointercancel=()=>discard(id);
    button.onclick=()=>{
      if(prepared.get(id)?.player.error)discard(id);
      const item=prepared.get(id);
      if(item){
        clearTimeout(item.timer);
        prepared.delete(id);
        item.player.onprogress=null;
      }
      stop();
      button.setAttribute('aria-pressed','true');
      const player=item?.player??prepare(id,title);
      if(['01','05','10','11','12','13','14','15','16','17'].includes(id)){
        const track=el('track');
        track.kind='captions';
        track.srclang='en';
        track.label='English';
        track.src=lessonAsset(id,'.en.vtt');
        player.append(track);
      }
      player.preload='auto';
      player.onerror=()=>{
        if(stage.contains(player))message.textContent=T('Check your connection and select the lesson again.','இணைய இணைப்பைச் சரிபார்த்து மீண்டும் தேர்வு செய்யவும்.');
      };
      stage.append(player);
      player.play().catch(()=>{
        if(stage.contains(player)&&!player.error)message.textContent=T('Tap play to start.','தொடங்க இயக்கவும்.');
      });
      player.onplaying=()=>{message.textContent='';};
      player.scrollIntoView({block:'center'});
    };
    panel.append(button);
  }
  panel.append(stage,message);
  // Prime only the pressed lesson. Parallel metadata loads compete with seeks on mobile.
  panel.ontoggle=()=>{if(!panel.open)stop();};
  panel.disposeEureka=stop;
  return panel;
}

function chapterView(ch){
  root.append(
    breadcrumb([
      {label:T('Class 12 chapters','12 ஆம் வகுப்பு அத்தியாயங்கள்'),hash:'home'},
      {label:T('Chapter '+ch,'அத்தியாயம் '+ch)}
    ]),
    ch===1?renderChapter1Block():ch===2?renderChapter2Block():renderExerciseChapter(ch)
  );
  window.InfinityReview?.chapterLinks(ch);
  if(ch===2)root.querySelector('.chapter-block').append(eurekaLessons());
  if(ch===2&&!window.PrismFusion)window.PrismLessons?.mount(root,'chapter-2',lang);
}

// Printed case groups share their reading view, never their exam or progress keys.
function chapterOne(q){
  return q?.chapter===1 && q.id?.startsWith('g12-ch1-');
}
function caseGroup(q){
  return chapterOne(q) && q.caseParent ? questions.filter(x=>chapterOne(x)&&x.caseParent===q.caseParent) : [];
}
// Keep the source records and deep links for each subdivision. These
// printed questions share one prompt, solution view and navigation slot.
function complexParent(q){
  return q.id.match(/^(g12-ch2-ex2\.(?:2-q1|4-q5|6-q[345]|8-q4|8-q8|8-q9))-[iv]+$/)?.[1];
}
function complexParts(q){
  const parent=complexParent(q);
  return parent ? questions.filter(x=>complexParent(x)===parent) : [];
}
// Q1–3 keep separate child pages. Q3(ii) is unscored. Q5 has one proof
// and both conclusions. In either case, count just one parent in navigation.
// These groups share Detailed working but keep one marked Exam panel per route.
function detailParent(q){
  return q.id.match(/^(g12-ch2-ex2\.(?:4-q7|5-q10)-)[iv]+$/)?.[1];
}
function linkedParent(q){
  if(detailParent(q))return detailParent(q);
  return q.id.match(/^(g12-ch2-ex2\.7-q[1235]-)[iv]+$/)?.[1];
}
function linkedParts(q){
  const prefix=linkedParent(q);
  return prefix?questions.filter(x=>x.id.startsWith(prefix)):[];
}
function complexQuestionCount(){
  return chapterTwoExercises().length;
}
function complexHeading(parts){
  const levels=window.TriggleGrade12Question.levels;
  const difficulty=levels[Math.max(...parts.map(x=>levels.indexOf(x.difficulty)))];
  return {...parts[0],key:parts[0].key.split('-')[0],difficulty};
}
function listedQuestion(q){
  if(complexParent(q)||linkedParent(q))return q.key.endsWith('-i');
  return !chapterOne(q) || !q.caseParent || q.key.endsWith('-i');
}
function exercise(ex){
  const ch=Number(ex.split('.')[0]);
  const items=questions.filter(x=>x.exercise===ex&&listedQuestion(x)),heading=el('div','','exercise-heading');
  heading.append(el('h1',T('Exercise ','பயிற்சி ')+ex),el('p',countLabel(items.length),'exercise-count'));
  root.append(
    breadcrumb([
      {label:T('Class 12','வகுப்பு 12'),hash:'home'},
      {label:T('Chapter '+ch,'அத்தியாயம் '+ch),hash:'chapter-'+ch}
    ]),
    heading
  );
  const g=grid();g.classList.add('exercise-grid');g.setAttribute('aria-label',T('Exercise questions','பயிற்சி வினாக்கள்'));root.append(g);
  populateGrid(g,heading,items,false);
  if(items.some(q=>q.rules))root.append(equationNotes());
  if(ch===2 && window.ChapterTwoLibrary && items.some(q=>q.options)){
    root.append(link(T('MCQ Practice','பலவுள் தெரிவுப் பயிற்சி'),'practice/2','back'));
  }
}

function examplesView(ch){
  const items=questions.filter(x=>chapterOf(x)===ch&&x.kind==='textbook-example'),heading=el('div','','exercise-heading');
  heading.append(el('h1',T('Worked Examples','எடுத்துக்காட்டுகள்')),el('p',T(items.length+' examples',items.length+' எடுத்துக்காட்டுகள்'),'exercise-count'));
  root.append(
    breadcrumb([
      {label:T('Class 12','வகுப்பு 12'),hash:'home'},
      {label:T('Chapter '+ch,'அத்தியாயம் '+ch),hash:'chapter-'+ch}
    ]),
    heading
  );
  const g=grid();g.classList.add('exercise-grid');g.setAttribute('aria-label',T('Worked examples','தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்'));root.append(g);
  populateGrid(g,heading,items,true);
}

function populateGrid(g,heading,items,examples){
  for (const q of items) {
    const questionLink = link('', q.id);
    const parts=complexParts(q).concat(linkedParts(q));
    const cases=parts.length?parts:caseGroup(q);
    const label=parts.length?complexHeading(parts):cases.length?{...q,key:q.key.split('-')[0]}:q;
    questionLink.append(textbookQuestionHeading(label));
    if(cases.length)questionLink.append(el('small',cases.map(x=>'('+x.key.split('-')[1]+')').join(' · ')));
    g.append(questionLink);
  }
  Jade.mount(g,heading,lang,examples);
}

function textbookQuestionHeading(q) {
  const isEx = q.kind === 'textbook-example';
  const number = (isEx ? T('Example ', 'எடுத்துக்காட்டு ') : T('Question ', 'வினா ')) + partLabel(q.key);
  return window.TriggleGrade12Question.heading(chapterOf(q), el('span',number,'jade-label'), q.difficulty, lang);
}

function usesPlatinumReader(ch){return [1,2,3,4,5,6].includes(ch);}
function questionNav(q,top=false,grouped=false){
  const ch=chapterOf(q),isEx=q.kind==='textbook-example';
  if(ch===2)grouped=true;
  const sameCh=questions.filter(x=>chapterOf(x)===ch&&(x.kind==='textbook-example')===isEx&&(!grouped||listedQuestion(x)));
  const idx=sameCh.indexOf(grouped?complexParts(q)[0]||linkedParts(q)[0]||caseGroup(q)[0]||q:q),nav=el('nav','',top?'nav nav-top':'nav');nav.setAttribute('aria-label',top?T('Question navigation, top','வினா வழிசெலுத்தல், மேல்'):T('Question navigation, bottom','வினா வழிசெலுத்தல், கீழ்'));
  if(idx>0){
    const previous=link(T('Previous',isEx?'முந்தைய எடுத்துக்காட்டு':'முந்தைய வினா'),sameCh[idx-1].id);
    if(usesPlatinumReader(ch) && lang==='ta'){
      previous.setAttribute('aria-label',previous.textContent);
      previous.textContent='முந்தைய';
    }
    previous.prepend(Jade.glyph('previous'));
    nav.append(previous);
  }
  if(idx+1<sameCh.length){
    const next=link(T('Next',isEx?'அடுத்த எடுத்துக்காட்டு':'அடுத்த வினா'),sameCh[idx+1].id,'link next');
    if(usesPlatinumReader(ch) && lang==='ta'){
      next.setAttribute('aria-label',next.textContent);
      next.textContent='அடுத்த';
    }
    next.append(Jade.glyph('next'));
    nav.append(next);
  }
  return nav;
}

// The worked solutions preserve interpretations of these printed stems.
// Present their choices without marking a conditional answer as definitive.
const sourceDependentChoices=new Set([
  'g12-ch1-ex1.8-q1',
  'g12-ch3-ex3.7-q7',
  'g12-ch6-ex6.10-q7',
  'g12-ch7-ex7.10-q5',
  'g12-ch8-ex8.8-q8',
  'g12-ch11-ex11.6-q11'
]);
const tamilSourceDependentChoices=new Set(['g12-ch2-ex2.9-q3','g12-ch8-ex8.8-q9']);

function answerOptions(q){
  const group=el('div','','options'),status=el('p');
  status.setAttribute('role','status');
  const correct=q.correctByLanguage?.[lang] ?? q.correct;
  const sourceDependent=q.assessmentHold?.includes(lang) || sourceDependentChoices.has(q.id) ||
    (lang==='ta'&&tamilSourceDependentChoices.has(q.id));
  if(sourceDependent)status.textContent=T('See the solution for the conditions that affect the answer.','விடையைப் பாதிக்கும் நிபந்தனைகளைக் கீழுள்ள தீர்வில் காண்க.');
  else if(!correct.length)status.textContent=T('No printed choice is fully correct. See the solution below.','அச்சிட்ட விடைகளில் முழுமையாகச் சரியான விடை இல்லை. கீழுள்ள தீர்வைக் காண்க.');
  q.options.forEach((opt,i)=>{
    const b=el('button');b.type='button';b.disabled=sourceDependent||!correct.length;b.setAttribute('aria-pressed','false');b.append(el('b','('+(i+1)+')'),paragraph(opt));
    b.onclick=()=>{
      for(const p of group.querySelectorAll('button')){p.className='';p.setAttribute('aria-pressed','false');}
      const right=correct.includes(i+1);
      b.className=right?'good':'bad';b.setAttribute('aria-pressed','true');
      status.className=right?'good-text':'bad-text';
      status.textContent=right?T('Correct.','சரியான விடை.'):T('Try again. Compare this choice with the working below.','மீண்டும் முயல்க. இந்த விடையைச் செய்முறையுடன் ஒப்பிடுக.');
    };
    group.append(b);
  });
  window.TriggleStudy?.fitChoices?.(group);
  return [group,status];
}

function appendEnlargeableFigure(figure,visual,caption,route){
  if(typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal){
    figure.append(visual,caption);
    return;
  }
  const button=el('button','','example-figure-open');
  button.type='button';
  button.setAttribute('aria-label',T('Enlarge figure','படத்தைப் பெரிதாக்கு'));
  button.setAttribute('aria-haspopup','dialog');
  caption.id=`figure-caption-${route}`;
  button.setAttribute('aria-describedby',caption.id);
  button.append(visual);
  button.onclick=()=>openExampleFigure(button);
  figure.append(button,caption);
  if(history.state?.exampleFigure===route)queueMicrotask(()=>{
    if(button.isConnected)openExampleFigure(button,false);
  });
}

function openExampleFigure(button, navigate = true){
  if(document.querySelector('.example-figure-dialog'))return;
  const dialog = el('dialog', '', 'example-figure-dialog');
  dialog.setAttribute('aria-label', T('Figure', 'படம்'));
  const close = el('button', T('Close', 'மூடு'));
  close.type = 'button';
  const visual = button.firstElementChild.cloneNode(true);
  const caption = button.parentElement.querySelector('figcaption').cloneNode(true);
  caption.removeAttribute('id');
  const figure = el('figure', '', button.parentElement.classList.contains('socrates-figure')?'vp-figure':'');
  figure.append(visual, caption);
  dialog.append(close, figure);
  root.append(dialog);
  if(navigate)history.pushState({...history.state, exampleFigure: root.dataset.route}, '');
  close.onclick = () => history.back();
  dialog.oncancel = event => {event.preventDefault();history.back();};
  dialog.onclose = () => {dialog.remove();if(button.isConnected)button.focus({preventScroll:true});};
  dialog.showModal();
  queueFormulaLayout();
}

window.addEventListener('popstate', () => {
  const dialog = document.querySelector('.example-figure-dialog');
  const button = root.querySelector('.example-figure-open');
  if(button && history.state?.exampleFigure === root.dataset.route && location.hash.slice(1) === root.dataset.route){
    openExampleFigure(button, false);
  }else if(dialog?.open){
    dialog.close();
  }
});


// One-question SOCRATES pilot: March 2025 DGE Mathematics key p.6 Q44(b).
const vectorProofPilotId='g12-ch6-ex6.1-q9';
let vectorProofMode='exam';
function vectorProofDiagram(interactive){
  const figure=el('figure','','vp-figure');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 320 220');svg.setAttribute('role','img');
  svg.setAttribute('aria-label',T('Two unit vectors OA and OB making angles alpha and beta from the x-axis, with perpendicular projections L and M.','x அச்சுடன் ஆல்பா, பீட்டா கோணங்களை உருவாக்கும் OA, OB அலகு வெக்டர்கள்; L, M செங்குத்து வீழல்கள்.'));
  figure.append(svg,el('figcaption',T('OA = OB = 1. The diagram illustrates one configuration.','OA = OB = 1. படம் ஒரு அமைப்பை விளக்குகிறது.')));
  const controls=el('div','','vp-controls'),result=el('div','','vp-check');
  // Keep the complete verification in step 5 and the live comparison with the rays.
  const comparison=el('output','','vp-live');
  let alpha=65,beta=25;
  const rad=d=>d*Math.PI/180,point=(d,r)=>[50+r*Math.cos(rad(d)),177-r*Math.sin(rad(d))];
  const node=(tag,attrs,value='')=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(value)n.textContent=value;svg.append(n);return n;};
  function draw(){
    svg.replaceChildren();
    const line=(x1,y1,x2,y2,stroke,extra={})=>node('line',{x1,y1,x2,y2,stroke,'stroke-width':1.5,...extra});
    const label=(x,y,value,fill='#181B20',extra={})=>node('text',{x,y,fill,'font-size':14,'font-weight':650,...extra},value);
    line(25,177,300,177,'#525B62');line(50,200,50,18,'#525B62');
    label(304,172,'x');label(37,15,'y');label(33,194,'O');
    const arc=(start,end,r,color)=>{const [x1,y1]=point(start,r),[x2,y2]=point(end,r);node('path',{d:`M ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2}`,fill:'none',stroke:color,'stroke-width':1.6});};
    const vector=(angle,color,tip,foot)=>{const [x,y]=point(angle,145);line(50,177,x,y,color,{'stroke-width':2.5});const bx=x-10*Math.cos(rad(angle)),by=y+10*Math.sin(rad(angle)),sx=4*Math.sin(rad(angle)),sy=4*Math.cos(rad(angle));node('polygon',{points:`${x},${y} ${bx+sx},${by+sy} ${bx-sx},${by-sy}`,fill:color});line(x,y,x,177,'#929895',{'stroke-dasharray':'4 4'});node('path',{d:`M ${x-7} 177 v -7 h 7`,stroke:'#929895',fill:'none'});label(x+(tip==='B'?9:-4),y-9,tip,color);label(x,195,foot,color,{'text-anchor':'middle'});};
    vector(alpha,'#936324','A','L');vector(beta,'#166353','B','M');
    arc(0,beta,50,'#166353');arc(0,alpha,28,'#936324');arc(beta,alpha,94,'#792D40');
    // Put labels in a separate key so none cross a ray as sliders move.
    for(const [text,y,r,colour] of [['α',44,28,'#936324'],['β',75,50,'#166353'],['α − β',106,94,'#792D40']]){
      line(222,y-5,241,y-5,colour,{'stroke-width':2.5});
      label(248,y,text,colour);
    }
    if(interactive){
      const lhs=Math.cos(rad(alpha-beta)),rhs=Math.cos(rad(alpha))*Math.cos(rad(beta))+Math.sin(rad(alpha))*Math.sin(rad(beta));
      result.replaceChildren(el('p',T('Angle difference: ','கோண வித்தியாசம்: ')+(alpha-beta)+'°'),
        math(String.raw`\cos(`+(alpha-beta)+String.raw`^\circ)\approx `+lhs.toFixed(4)),
        math(String.raw`\cos\alpha\cos\beta+\sin\alpha\sin\beta`),math(String.raw`\approx `+rhs.toFixed(4)),
        el('p',T('Both values agree. This is a check, not the proof.','இரு மதிப்புகளும் சமம். இது ஒரு சரிபார்ப்பு; நிரூபணம் அல்ல.')));
      comparison.replaceChildren(math(String.raw`\cos(`+(alpha-beta)+String.raw`^\circ)\approx `+lhs.toFixed(4)+String.raw`\approx \hat a\cdot\hat b`));
      result.dataset.lhs=String(lhs);result.dataset.rhs=String(rhs);
    }
  }
  if(interactive){
    for(const [key,min,max,value] of [['alpha',50,80,alpha],['beta',10,35,beta]]){
      const label=el('label','','vp-slider-label'),valueText=el('span',String(value)+'°'),input=el('input');
      label.append(el('span',key==='alpha'?T('Angle α','கோணம் α'):T('Angle β','கோணம் β')),valueText);
      input.type='range';input.min=String(min);input.max=String(max);input.step='5';input.value=String(value);input.dataset.angle=key;
      input.setAttribute('aria-label',key==='alpha'?T('Angle alpha','கோணம் ஆல்பா'):T('Angle beta','கோணம் பீட்டா'));label.append(input);controls.append(label);
      input.oninput=()=>{if(key==='alpha')alpha=Number(input.value);else beta=Number(input.value);valueText.textContent=input.value+'°';draw();};
    }
    figure.append(controls,comparison);
  }
  draw();return {figure,result};
}
function vectorProofPilot(q){
  const answer=answerSection(q.answer);
  const wrap=el('div','','vp-pilot'),toggle=el('div','','vp-toggle'),panel=el('section','','card quick vp-panel');
  toggle.setAttribute('role','group');toggle.setAttribute('aria-label',T('Solution mode','தீர்வு முறை'));panel.id='vp-solution';
  const buttons=['exam','detailed'].map(mode=>{const b=el('button',mode==='exam'?T('Exam Mode','தேர்வு முறை'):T('Detailed Mode','விரிவான முறை'));b.type='button';b.dataset.mode=mode;b.setAttribute('aria-controls',panel.id);b.onclick=()=>{vectorProofMode=mode;show();};toggle.append(b);return b;});
  const B=(en,ta,...formulas)=>paragraph({en,ta,math:formulas});
  const f={
    a:String.raw`\hat a=\cos\alpha\,\hat i+\sin\alpha\,\hat j`,
    b:String.raw`\hat b=\cos\beta\,\hat i+\sin\beta\,\hat j`,
    unit:String.raw`|\hat a|=|\hat b|=1`,
    angle:String.raw`\hat a\cdot\hat b=|\hat a||\hat b|\cos\theta`,
    angleOne:String.raw`\hat a\cdot\hat b=\cos(\alpha-\beta)`,
    comp:String.raw`\begin{aligned}\hat a\cdot\hat b&=\cos\alpha\cos\beta\\&\quad+\sin\alpha\sin\beta\end{aligned}`,
    identity:String.raw`\begin{aligned}\cos(\alpha-\beta)&=\cos\alpha\cos\beta\\&\quad+\sin\alpha\sin\beta\end{aligned}`
  };
  const stage=(en,ta,mark,...children)=>{
    const block=el('section','','vp-stage'),head=el('div','','vp-stage-heading');
    const label=T(en,ta),title=el('h3'),prefix=label.match(/^\d+\.\s+/);
    if(prefix)title.append(el('span',prefix[0],'platinum-number'));
    title.append(label.slice(prefix ? prefix[0].length : 0));
    head.append(title);
    if(mark){
      const tag=el('span',T('1 mark','1 மதிப்பெண்'),'vp-mark');
      tag.dataset.marks='1';
      head.append(tag);
    }
    block.append(head,...children);
    panel.append(block);
  };
  function show(){
    for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.mode===vectorProofMode));
    panel.dataset.mode=vectorProofMode;panel.replaceChildren();
    const exam=vectorProofMode==='exam',{figure,result}=vectorProofDiagram(!exam);
    if(exam){
      wrap.after(answer);
      const title=el('div','','vp-exam-heading');title.append(el('h2',T('Exam-ready proof','தேர்வுக்கான நிரூபணம்')),el('span',T('5 marks','5 மதிப்பெண்கள்'),'vp-total'));panel.append(title);
      stage('1. Unit vectors','1. அலகு வெக்டர்கள்',true,B('Let OA and OB represent unit vectors at angles α and β to the positive x-axis.','OA, OB என்பன நேர்ம x அச்சுடன் முறையே α, β கோணங்களை உருவாக்கும் அலகு வெக்டர்கள் என்க.'),figure);
      stage('2. Components','2. கூறுகள்',true,B('','',f.a,f.b,f.unit));
      stage('3. Dot product by angle','3. கோணம் மூலம் திசையிலிப் பெருக்கல்',true,B('The cosine of the smaller angle θ between them equals cos(α − β).','இரு வெக்டர்களுக்கு இடைப்பட்ட சிறிய கோணம் θ-வின் கொசைன் cos(α − β)-க்குச் சமம்.',f.angle,f.angleOne));
      stage('4. Dot product by components','4. கூறுகள் மூலம் திசையிலிப் பெருக்கல்',true,B('','',f.comp));
      stage('5. Hence','5. எனவே',true,B('','',f.identity));
      const note=el('aside','','vp-key-note');note.append(el('p',T('March 2025 · Q44(b) · key page 6. Five one-mark stages. Rigorous equivalent solutions can also receive full credit.','மார்ச் 2025 · வினா 44(ஆ) · விடைக்குறிப்பு பக்கம் 6. ஐந்து நிலைகளுக்கு தலா ஒரு மதிப்பெண். சமமான சரியான முறைகளுக்கும் முழு மதிப்பெண் வழங்கலாம்.')));
      const source=el('a',T('View published marking key','வெளியிடப்பட்ட விடைக்குறிப்பு'));source.href='https://padasalai.info/wp-content/uploads/2025/04/12th-Mathematics-EM-Official-Answer-Key-to-Public-Exam-March-2025-Question-Paper-English-Medium-PDF-Download.pdf#page=6';source.target='_blank';source.rel='noopener noreferrer';note.append(source);panel.append(note);
    }else{
      panel.append(el('h2',T('Understand the proof','நிரூபணத்தைப் புரிந்துகொள்க')));
      stage('1. Understand the problem','1. வினாவைப் புரிந்துகொள்க',false,B('The left side uses the difference of two angles. The right side uses their individual sine and cosine values. The dot product connects angles with vector components.','இடப்பக்கம் இரு கோணங்களின் வித்தியாசத்தையும், வலப்பக்கம் அவற்றின் தனித்தனி சைன், கொசைன் மதிப்புகளையும் கொண்டுள்ளது. திசையிலிப் பெருக்கல் கோணத்தையும் வெக்டரின் கூறுகளையும் இணைக்கிறது.'));
      stage('2. Plan and visualise','2. திட்டமிட்டு படத்தைப் புரிந்துகொள்க',false,B('Choose unit vectors so their lengths simplify to 1 in the dot product. Both start at O. Draw perpendiculars AL and BM. Move the angles to see their difference.','திசையிலிப் பெருக்கலில் நீளம் ஒன்றாக அமைய அலகு வெக்டர்களைத் தேர்வு செய்க. இரண்டும் O-வில் தொடங்குகின்றன. AL, BM செங்குத்துகளை வரைக. கோணங்களை மாற்றி வித்தியாசத்தைக் காண்க.'),figure);
      stage('3. Derive the components','3. கூறுகளைக் கண்டறிக',false,
        B('In the illustrated right triangle OLA, the hypotenuse OA equals 1. Cosine gives the horizontal component; sine gives the vertical component.','படத்திலுள்ள செங்கோண முக்கோணம் OLA-இல் கர்ணம் OA = 1. கொசைன் கிடைமட்டக் கூறையும் சைன் செங்குத்துக் கூறையும் தருகின்றன.',String.raw`\cos\alpha=\dfrac{OL}{OA}`,String.raw`OL=\cos\alpha`,String.raw`\sin\alpha=\dfrac{LA}{OA}`,String.raw`LA=\sin\alpha`),
        B('Likewise for triangle OMB. On the unit circle, the same signed coordinates apply in every quadrant. The symbols i-hat and j-hat are unit vectors along the positive axes.','அதேபோல் OMB-க்கும் காணலாம். அலகு வட்டத்தில் குறியுடன் கூடிய ஆயங்கள் எல்லாக் காற்பகுதிகளுக்கும் பொருந்தும். i, j என்பன நேர்ம ஆய அச்சுகளின் அலகு வெக்டர்கள்.',f.a,f.b),
        B('Check the length using the Pythagorean identity. Both lengths are one.','பித்தகோரஸ் முற்றொருமையைப் பயன்படுத்தி நீளத்தைச் சரிபார்க்க. இரு நீளங்களும் ஒன்று.',String.raw`|\hat a|=\sqrt{\cos^2\alpha+\sin^2\alpha}=1`,f.unit));
      stage('4. Carry out the plan','4. திட்டத்தைச் செயல்படுத்துக',false,
        B('First use the dot product formula involving the angle. In the diagram θ = α − β. For arbitrary real angles the cosine of the smaller angle equals the cosine of the oriented difference, because cosine is even and periodic.','முதலில் கோணத்தைக் கொண்டு திசையிலிப் பெருக்கலைக் காண்க. படத்தில் θ = α − β. கொசைன் இரட்டைப்படை மற்றும் காலமுறைச் சார்பாக இருப்பதால் எந்த மெய்க் கோணங்களுக்கும் சிறிய கோணத்தின் கொசைன் திசையுள்ள வித்தியாசத்தின் கொசைனுக்குச் சமம்.',f.angle,String.raw`\hat a\cdot\hat b=1\cdot1\cdot\cos(\alpha-\beta)`,f.angleOne),
        B('Next use coordinates. Multiply corresponding components and add. The cross terms vanish because the axes are perpendicular.','அடுத்து ஆயங்களைக் கொண்டு காண்க. ஒத்த கூறுகளைப் பெருக்கிக் கூட்டுக. அச்சுகள் செங்குத்தானதால் கலப்பு உறுப்புகள் பூச்சியமாகும்.',String.raw`\hat i\cdot\hat i=\hat j\cdot\hat j=1`,String.raw`\hat i\cdot\hat j=\hat j\cdot\hat i=0`,f.comp),
        B('Equate the two expressions for the same dot product. This proves the identity.','ஒரே திசையிலிப் பெருக்கலுக்கான இரு கோவைகளையும் சமப்படுத்துக. முற்றொருமை நிறுவப்படும்.',f.identity));
      panel.append(answer);
      stage('Why this works','இம்முறை ஏன் பொருந்தும்?',false,...q.deep.map(paragraph));
      stage('5. Look back and verify','5. மீண்டும் பார்த்துச் சரிபார்க்க',false,B('Check the chosen angles. The symbolic argument proves the identity; numerical agreement is only a check.','தேர்ந்தெடுத்த கோணங்களைச் சரிபார்க்க. குறியீட்டு நிரூபணம் முற்றொருமையை நிறுவுகிறது; எண் மதிப்புகளின் சமத்துவம் ஒரு சரிபார்ப்பு மட்டுமே.'),result,B('Try replacing β with −β. What cosine sum identity follows?','β-க்கு பதிலாக −β என எடுத்தால் எந்தக் கொசைன் கூட்டல் முற்றொருமை கிடைக்கும்?'));
    }
    if(!exam)formatWorking(panel);
    queueFormulaLayout();
  }
  wrap.append(toggle,panel);root.append(wrap,answer);show();
}
function practiceHref(id, source) {
  const params = new URLSearchParams(location.search);
  params.set('lang', lang);
  if (source) params.set('practiceFrom', source);
  else params.delete('practiceFrom');
  return '?' + params.toString() + '#' + id;
}

function practiceLink(label, id, source, style='link next') {
  const anchor = link(label, id, style);
  anchor.href = practiceHref(id, source);
  anchor.onclick = event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const destination = new URL(anchor.href);
    destination.searchParams.delete('lang');
    history.pushState(null, '', destination);
    navigateReader();
  };
  return anchor;
}

function practiceEntry(q) {
  const pair = window.SocratesGrade12Practice?.[q.id];
  if (!pair) return;
  root.append(practiceLink(T('Try a related question', 'தொடர்புடைய வினாவை முயலுங்கள்'), pair.target, q.id));
}

function showPracticeAttempt(q) {
  const from = new URLSearchParams(location.search).get('practiceFrom');
  const pair = window.SocratesGrade12Practice?.[from];
  if (pair?.target !== q.id || pair.kind !== 'paper') return false;
  root.dataset.practiceFrom = from;
  const card = el('section', '', 'card independent-practice');
  card.append(
    el('h2', T('Try it on paper', 'தாளில் முயன்று பாருங்கள்')),
    el('p', T('Work through the question before opening the worked answer.',
      'தீர்வைத் திறக்கும் முன் வினாவைத் தாங்களே செய்து பாருங்கள்.'))
  );
  const hints = pair.hints.map((hint, index) => {
    const disclosure = el('details');
    disclosure.append(el('summary', T('Hint ', 'குறிப்பு ') + (index + 1)), el('p', hint[lang]));
    return disclosure;
  });
  hints[1].hidden = true;
  hints[0].addEventListener('toggle', () => { if (hints[0].open) hints[1].hidden = false; });
  const answer = practiceLink(T('Compare your work with the solution', 'உங்கள் செய்முறையைத் தீர்வுடன் ஒப்பிடுங்கள்'), q.id);
  const back = practiceLink(T('← Return to the learning question', '← கற்றல் வினாவுக்குத் திரும்புங்கள்'), from, undefined, 'link');
  const actions = el('nav', '', 'nav');
  actions.setAttribute('aria-label', T('Practice actions', 'பயிற்சி வழிசெலுத்தல்'));
  actions.append(back, answer);
  card.append(...hints, el('p', pair.check[lang], 'practice-self-check'), actions);
  root.append(card);
  return true;
}

function complexPrompt(prompt,parts){
  prompt.append(paragraph({...parts[0].prompt[0],math:[]}));
  const list=el('div','','complex-parts');
  for(const child of parts){
    const [stem,statement]=child.prompt;
    const button=el('button','('+child.key.split('-')[1]+') ');
    button.type='button';
    button.setAttribute('aria-controls','part-'+child.id);
    button.onclick=()=>{
      const target=document.getElementById('part-'+child.id);
      if(!target)return;
      const disclosure=target.closest('details');
      if(disclosure&&!disclosure.open){disclosure.open=true;queueFormulaLayout();}
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
    if(statement&&detailParent(child))button.append(math(stem.math[0]));
    if(statement)button.append(paragraph(statement));
    else button.append(math(stem.math[0],false));
    list.append(button);
  }
  prompt.append(list);
}

function question(q,keepOpen=false){
  const ch=chapterOf(q),isEx=q.kind==='textbook-example';
  const parts=complexParts(q);
  const linked=linkedParts(q);
  const first=parts[0]||linked[0]||q;
  const display=parts.length?complexHeading(parts):linked.length?complexHeading(linked):q;
  const items = questions.filter(x => x.exercise === q.exercise && (ch!==2||listedQuestion(x)));
  const heading = el('div', '', 'question-heading');
  const title = el('h1', (isEx ? T('Example ', 'எடுத்துக்காட்டு ') : T('Question ', 'வினா ')) + partLabel(display.key));
  const identity=el('div','','question-identity');
  if(!isEx){
    const exercise=q.exercise || T('unavailable','கிடைக்கவில்லை');
    identity.append(el('strong',T('Exercise ','பயிற்சி ')+exercise,'exercise-identity'));
  }
  identity.append(title);
  const metadata = window.TriggleGrade12Question.heading(ch, identity, display.difficulty, lang, 'div');
  const position=el('p', (items.indexOf(first) + 1) + ' / ' + items.length, 'question-position');
  const platinum=usesPlatinumReader(ch);
  const topNav=questionNav(q,true);
  const crumbs=breadcrumb([
      {label:T('Class 12','வகுப்பு 12'),hash:'home'},
      {label:T('Chapter '+ch,'அத்தியாயம் '+ch),hash:'chapter-'+ch},
      isEx
        ? {label:T('Worked Examples','தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்'),hash:'examples-'+ch}
        : {label:T('Exercise ','பயிற்சி ')+q.exercise,hash:'ex-'+q.exercise}
    ]);
  if(platinum){
    heading.append(metadata);
    topNav.insertBefore(position,topNav.querySelector('.next'));
    root.append(topNav,heading);
  }else{
    heading.append(metadata,position);
    root.append(crumbs,heading,topNav);
  }
  const prompt=el('article','','card prompt');
  if(parts.length)complexPrompt(prompt,parts);
  else prompt.append(...q.prompt.map(block=>paragraph(block,{displayIntegrals:true})));
  if(platinum){
    // Move the existing label and formula together without changing their text.
    for(const formula of prompt.querySelectorAll('.prose > :is(.formula-inline,.math-unit)')){
      const prior=formula.previousSibling;
      if(prior?.nodeType!==Node.TEXT_NODE)continue;
      const label=prior.data.match(/\([ivx]+\)\s*$/i);
      if(!label)continue;
      const group=el('span','','platinum-part');
      const suffix=prior.splitText(label.index);
      suffix.before(group);
      group.append(suffix,formula);
    }
  }
  if(linked.length && !q.key.startsWith('5-')){
    // Keep the second part's source hold and unscored disclosure independent.
    const links=el('div','','case-links');
    for(const child of linked){
      const a=link('('+child.key.split('-')[1]+')',child.id);
      if(child===q)a.setAttribute('aria-current','location');
      links.append(a);
    }
    prompt.append(links);
  }
  root.append(prompt);
  if(showPracticeAttempt(q)){
    if(platinum)root.append(crumbs);
    return;
  }
  if(q.assessmentNote?.[lang])root.append(el('p',q.assessmentNote[lang],'assessment-note'));
  if(q.options)root.append(...answerOptions(q));
  else if(q.assessmentHold?.includes(lang))root.append(el('p',T(
    'This wording affects the answer. See the solution for the different interpretations.',
    'வினாவின் சொற்றொடர் விடையைப் பாதிக்கிறது. வெவ்வேறு விளக்கங்களைக் கீழுள்ள தீர்வில் காண்க.'
  ),'assessment-hold'));
  const examMetadata = window.TriggleEcho.render(q.id, 12, lang);
  if(examMetadata)root.append(examMetadata);
  if(q.id===vectorProofPilotId || (window.SocratesGrade12?.[q.id] && !q.assessmentHold?.includes(lang))){
    if(q.id===vectorProofPilotId)vectorProofPilot(q);
    else renderSocratesQuestion(q,prompt,parts);
    practiceEntry(q);
    const printedPage=q.pages[lang],volume=q.volume??1,pdfPage=printedPage+(q.pdfOffset??8);
    const sourceLabel=T('2025 edition · English volume '+volume+' · p. ','2025 பதிப்பு · தமிழ் தொகுதி '+volume+' · ப. ');
    root.append(questionNav(q,false,chapterOne(q)&&vectorProofMode==='detailed'),el('p',sourceLabel+printedPage+' · PDF '+pdfPage,'meta'));
    if(platinum)root.append(crumbs);
    return;
  }
  const quickBlocks=parts.length
    ? [parts[0].quick[0],...parts.flatMap(child=>{
        const label='('+child.key.split('-')[1]+') ';
        return child.quick.slice(1).map((step,i)=>i===0?{...step,en:label+step.en,ta:label+step.ta}:step);
      })]
    : (q.examDisclosure??q.quick);
  const quick=section(q.sharedWorking?T('Exam Mode','தேர்வு முறை'):T('Quick Solution','சுருக்கமான தீர்வு'),quickBlocks,'card quick');
  root.append(quick);
  const chapterWork=chapterOne(q)&&Boolean(q.detailCheck);
  const answer=parts.length ? (()=>{
    const box=answerSection(q.answer);
    box.querySelector('.step').remove();
    for(const child of parts){
      const row=el('div');
      row.dataset.part=child.id;
      row.append(el('strong','('+child.key.split('-')[1]+')'),answerSection(child.answer).querySelector('.step'));
      box.append(row);
    }
    return box;
  })() : answerSection(q.answer);
  if(!chapterWork)root.append(answer);
  const d=el('details');let remembered=false;try{remembered=sessionStorage.getItem('g12-open-'+q.id)==='true';}catch{}
  d.open=keepOpen||remembered;d.id='deep';
  d.ontoggle=()=>{try{sessionStorage.setItem('g12-open-'+q.id,String(d.open));}catch{}};const summary=el('summary',q.sharedWorking?T('Detailed Mode','விரிவான முறை'):T('Understand Deeply','விரிவாகப் புரிந்துகொள்க'));
  d.append(summary);
  if(q.detailCorrection){
    d.append(textbookCorrection(q.detailCorrection),el('h3',T('Work through the solution','தீர்வைச் செயல்படுத்துக'),'sc6-work-heading'));
  }
  if(chapterWork)d.append(el('h3',T('Work through the solution','தீர்வைச் செயல்படுத்துக'),'sc6-work-heading'));
  if(parts.length){
    if(parts[0].detailCommon?.length){
      const common=el('section','','vp-stage guru-stage detail-common');
      common.dataset.solutionStage='common';
      if(parts[0].detailCommonTitle){
        const heading=el('h3');
        for(const [index,piece] of (parts[0].detailCommonTitle[lang]||parts[0].detailCommonTitle.en).split(/«([^»]+)»/).entries()){
          heading.append(index%2 ? math(piece,false) : piece);
        }
        common.append(heading);
      }
      common.append(...parts[0].detailCommon.map(paragraph));
      d.append(common);
    }
    for(const child of parts){
      const partSection=el('section','','vp-stage guru-stage complex-held-part');
      partSection.id='part-'+child.id;
      partSection.tabIndex=-1;
      partSection.append(el('h3','('+child.key.split('-')[1]+')'));
      for(const notes of Object.values(child.derivations || {}))partSection.append(...notes.map(paragraph));
      partSection.append(...child.deep.map(paragraph));
      d.append(partSection);
    }
  }else{
    // Held questions retain the unscored disclosure and their original quick solution.
    for(const notes of Object.values(q.derivations || {}))d.append(...notes.map(paragraph));
  }
  if(chapterWork)d.append(answer,el('h3',T('Why this works','இம்முறை ஏன் பொருந்தும்?')));
  if(hasRasipuramDetail(q)||q.sharedWorking){
    // Keep the original Quick Solution and its answer when the disclosure is closed.
    const why=el('h3',q.sharedWorking?T('How it works','இது எவ்வாறு செயல்படுகிறது?'):T('Why this works','இம்முறை ஏன் பொருந்தும்?'));
    const correction=q.detailCorrection;
    d.append(...(q.detailConditions||[]).map(paragraph),...(correction?.working||[]).map(paragraph),why);
    const detailedAnswer=correction?answerSection(correction.answer):answer;
    const positionAnswer=()=>{
      showTextbookPrompt(prompt,q,d.open);
      if(d.open){
        answer.remove();
        why.before(detailedAnswer);
      }else{
        detailedAnswer.remove();
        quick.after(answer);
      }
      if(correction)queueFormulaLayout();
    };
    d.addEventListener('toggle',positionAnswer);
    positionAnswer();
  }
  if(!parts.length)d.append(...q.deep.map(paragraph));
  if(chapterWork&&q.detailCheck)d.append(el('h3',T('Look back and verify','மீண்டும் பார்த்துச் சரிபார்க்க')),paragraph(q.detailCheck));
  if(q.figure){
    const figure=el('figure','','question-figure');
    const image=el('img');image.src=releaseAsset(q.figure.src);image.alt=q.figure.alt[lang];
    const caption=el('figcaption');caption.append(paragraph(q.figure.caption));
    if(isEx || (ch>=4 && ch<=6 && q.figure.placement==='deep'))appendEnlargeableFigure(figure,image,caption,q.id);
    else figure.append(image,caption);
    if(q.figure.placement==='quick'){
      const disclosure=el('details','','solution-figure');
      disclosure.append(el('summary',T('Figure','படம்')),figure);
      quick.append(disclosure);
    }else{
      const container=q.figure.placement==='prompt'?prompt:d;
      container.append(figure);
    }
  }
  if(ch===1)d.append(link(T('Look up a matrix symbol','அணிக் குறியீட்டின் பொருளைக் காண்க'),'lab-9'));
  if(ch===2)d.append(link(T('Look up a complex number symbol','கலப்பெண் குறியீட்டின் பொருளைக் காண்க'),'complex-glossary'));
  formatWorking(d);
  root.append(d);
  practiceEntry(q);
  const printedPage=q.pages[lang],volume=q.volume??1,pdfPage=printedPage+(q.pdfOffset??8);
  const sourceLabel=T('2025 edition · English volume '+volume+' · p. ','2025 பதிப்பு · தமிழ் தொகுதி '+volume+' · ப. ');
  root.append(questionNav(q),el('p',sourceLabel+printedPage+' · PDF '+pdfPage,'meta'));
  if(platinum)root.append(crumbs);
}

function conceptIndexCard(route,index,title,detail=''){
  const card=link('',route,'concept-index-card');
  const number=el('span',String(index+1),'concept-num');
  number.setAttribute('aria-hidden','true');
  const copy=el('span','','concept-copy');
  copy.append(el('strong',title));
  if(detail)copy.append(el('small',detail));
  const arrow=Jade.glyph('chevron');arrow.classList.add('concept-chev');
  arrow.setAttribute('aria-hidden','true');
  card.append(number,copy,arrow);
  return card;
}

function chapterConcepts(chapter){
  if(window.InfinityReview)return window.InfinityReview.journey(chapter);
  const scenes=chapter===1?Labs:ComplexLabs.scenes;
  return scenes.map((_,i)=>({id:(chapter===1?'lab-':'complex-lab-')+i,route:(chapter===1?'lab-':'complex-lab-')+i}));
}

function conceptIndexRoute(chapter){
  return window.InfinityReview?'concepts-'+chapter:chapter===1?'labs':'complex-labs';
}

function conceptNavigation(chapter,id,position='bottom',workshop=false){
  const entries=chapterConcepts(chapter);
  const index=entries.findIndex(entry=>entry.id===id);
  const nav=el('nav','','nav concept-nav concept-nav-'+position);
  nav.setAttribute('aria-label',position==='top'?
    T('Concept navigation, top','கருத்து வழிசெலுத்தல், மேல்'):
    T('Concept navigation, bottom','கருத்து வழிசெலுத்தல், கீழ்'));
  const destination=entry=>workshop&&/^lab-[0-8]$/.test(entry.id)?'workshop/'+entry.id.slice(4):entry.route;
  const previousLabel=T('← Previous concept','← முந்தைய கருத்து');
  if(index>0)nav.append(link(previousLabel,destination(entries[index-1])));
  else{
    const previous=el('button',previousLabel.slice(2),'link');
    previous.prepend(Jade.glyph('previous'));
    previous.type='button';
    previous.disabled=true;
    nav.append(previous);
  }
  const next=entries[index+1];
  nav.append(next?link(T('Next concept →','அடுத்த கருத்து →'),destination(next),'link next'):
    link(T('All concepts →','அனைத்துக் கருத்துகள் →'),conceptIndexRoute(chapter),'link next'));
  return nav;
}

function conceptHeading(chapter,id,title,subtitle='',workshop=false){
  const entries=chapterConcepts(chapter);
  const position=entries.findIndex(entry=>entry.id===id)+1;
  if(window.InfinityReview)root.dataset.study='manuscript';
  const header=el('header','','concept-heading');
  header.append(breadcrumb([
    {label:T('Class 12','வகுப்பு 12'),hash:'home'},
    {label:T('Chapter '+chapter,'அத்தியாயம் '+chapter),hash:'chapter-'+chapter}
  ]));
  const controls=el('div','','concept-heading-controls');
  controls.append(link(T('← All concepts','← அனைத்துக் கருத்துகள்'),conceptIndexRoute(chapter)),
    el('span',T(`Concept ${position} of ${entries.length}`,`${entries.length} கருத்துகளில் ${position}`),'concept-counter'));
  header.append(controls,el('h1',title));
  if(subtitle)header.append(el('p',subtitle,'concept-subtitle'));
  if(position)header.append(conceptNavigation(chapter,id,'top',workshop));
  if(position&&!workshop&&window.TriggleStudy){
    queueMicrotask(()=>{
      if(header.isConnected)window.TriggleStudy.lesson(root,header,'g12-ch'+chapter,position-1,lang==='ta');
    });
  }
  return header;
}

function labs(index){
  if(index===null){
    root.append(
      breadcrumb([
        {label:T('Class 12','வகுப்பு 12'),hash:'home'},
        {label:T('Chapter 1','அத்தியாயம் 1'),hash:'chapter-1'}
      ]),
      el('h1',T('Matrix concepts','அணி கருத்துகள்'))
    );
    const list=el('nav','','concept-index');
    list.setAttribute('aria-label',T('Matrix concepts','அணி கருத்துகள்'));
    Labs.forEach((s,i)=>list.append(conceptIndexCard('lab-'+i,i,s.title[lang],s.subtitle[lang])));
    root.append(list);
    root.append(link(T('Open the interactive matrix workshop →','ஊடாடும் அணிப் பயிற்சிக்கூடத்தைத் திறக்க →'),'workshop','link workshop-cta'));
    return;
  }

  const s=Labs[index];
  root.append(conceptHeading(1,'lab-'+index,s.title[lang],s.subtitle[lang]));
  window.PrismLessons?.mount(root,'lab-'+index,lang,window.PrismFusionMedia?.['lab-'+index]);

  const brief=el('section','','card concept-brief');
  const briefGrid=el('div','','concept-brief-grid');
  const col1=el('div','','concept-brief-item');
  col1.append(el('span',T('What it means','பொருள் என்ன?'),'micro-label'),el('p',s.meaning[lang]));
  const col2=el('div','','concept-brief-item');
  col2.append(el('span',T('Why it works','ஏன் செயல்படுகிறது?'),'micro-label'),el('p',s.why[lang]));
  briefGrid.append(col1,col2);
  brief.append(conceptRule(s.rule),briefGrid);
  root.append(brief);

  const panel=el('section','','card lab');
  const promptId='lab-prompt-'+index;
  const promptEl=el('span',s.prompt[lang],'micro-label lab-prompt');
  promptEl.id=promptId;
  const picker=el('div','','lab-picker');
  picker.setAttribute('role','group');
  picker.setAttribute('aria-labelledby',promptId);
  picker.dataset.labPicker=String(index);

  const cipherWrap=el('div','','lab-cipher-strip');
  const out=el('div','','lab-output');
  out.setAttribute('aria-live','polite');
  const effectBox=el('div','','lab-effect');
  effectBox.setAttribute('aria-live','polite');

  let selected=Number(read('g12-lab-'+index,'0'));
  if(!Number.isInteger(selected)||selected<0||selected>=s.choices.length)selected=0;

  const buttons=[];
  function draw(idx){
    selected=idx;
    save('g12-lab-'+index,String(idx));
    buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===idx)));
    const res=s.calc(idx);
    if(res.cipher){
      cipherWrap.hidden=false;
      cipherWrap.replaceChildren();
      const stages=[
        [T('1. Original P ('+res.cipher.letters+')','1. தொடக்க P ('+res.cipher.letters+')'),res.cipher.plain],
        [T('2. Coded PK','2. குறியாக்கிய PK'),res.cipher.coded],
        [T('3. Decoded (PK)K⁻¹','3. மீட்ட (PK)K⁻¹'),res.cipher.decoded]
      ];
      stages.forEach(([lbl,texStr])=>{
        const card=el('div','','lab-cipher-card');
        card.append(el('span',lbl,'lab-cipher-label'),math(texStr));
        cipherWrap.append(card);
      });
    }else{
      cipherWrap.hidden=true;
      cipherWrap.replaceChildren();
    }
    out.replaceChildren(...res.math.map(m=>math(m)));
    effectBox.replaceChildren(
      el('span',T('What changes','என்ன மாறுகிறது?'),'micro-label'),
      el('p',res.note[lang])
    );
  }

  s.choices.forEach((c,i)=>{
    const b=el('button','','lab-chip');
    b.type='button';
    b.dataset.choice=String(i);
    b.setAttribute('aria-pressed',String(i===selected));
    if(c&&typeof c==='object'&&c.tex){
      b.append(math(c.tex,false));
      if(c.label)b.setAttribute('aria-label',c.label);
    }else if(c&&typeof c==='object'&&c[lang]){
      b.textContent=c[lang];
    }else if(c&&typeof c==='object'&&c.label){
      b.textContent=c.label;
    }else{
      b.textContent=String(c);
    }
    b.onclick=()=>draw(i);
    b.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();const n=(i+1)%s.choices.length;buttons[n].focus();draw(n);}
      else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();const p=(i-1+s.choices.length)%s.choices.length;buttons[p].focus();draw(p);}
    };
    buttons.push(b);
    picker.append(b);
  });

  draw(selected);
  panel.append(promptEl,picker,cipherWrap,out,effectBox);
  root.append(panel);

  const rem=el('aside','','concept-remember');
  rem.append(el('span',T('Remember','நினைவில் கொள்க'),'micro-label'),el('p',s.remember[lang]));
  root.append(rem);

  if(index===9){
    const gSec=el('section','','card glossary-card');
    gSec.append(el('h2',T('Chapter 1 notation guide','அத்தியாயம் 1 குறியீட்டு வழிகாட்டி')));
    const terms=el('dl','','glossary-grid');
    glossary.forEach(([symbol,en,ta])=>{
      const item=el('div','','glossary-row');
      item.append(el('dt',symbol),el('dd',T(en,ta)));
      terms.append(item);
    });
    gSec.append(terms);
    root.append(gSec);
  }

  if(s.workshop!==null){
    root.append(link(T('Open in Interactive Workshop →','ஊடாடும் பயிற்சிக்கூடத்தில் திறக்க →'),'workshop/'+s.workshop,'link workshop-cta'));
  }

  root.append(conceptNavigation(1,'lab-'+index));
}

function complexLabs(index){
  if(index===null){
    root.append(
      breadcrumb([
        {label:T('Class 12','வகுப்பு 12'),hash:'home'},
        {label:T('Chapter 2','அத்தியாயம் 2'),hash:'chapter-2'}
      ]),
      el('h1',T('Complex number concepts','கலப்பெண் கருத்துகள்'))
    );
    const list=el('nav','','concept-index');
    list.setAttribute('aria-label',T('Complex number concepts','கலப்பெண் கருத்துகள்'));
    ComplexLabs.scenes.forEach((s,i)=>list.append(conceptIndexCard('complex-lab-'+i,i,s.title[lang],s.subtitle[lang])));
    root.append(list);
    root.append(link(T('Complex number symbol guide →','கலப்பெண் குறியீட்டு வழிகாட்டி →'),'complex-glossary','link workshop-cta'));
    return;
  }

  const s=ComplexLabs.scenes[index];
  root.append(conceptHeading(2,'complex-lab-'+index,s.title[lang],s.subtitle[lang]));
  const route='complex-lab-'+index;
  const guided=index===0||index===1;
  window.PrismLessons?.mount(root,route,lang);

  const brief=el('section','','card concept-brief');
  const briefGrid=el('div','','concept-brief-grid');
  const col1=el('div','','concept-brief-item');
  col1.append(el('span',T('What it means','பொருள் என்ன?'),'micro-label'),el('p',s.meaning[lang]));
  const col2=el('div','','concept-brief-item');
  col2.append(el('span',T('Why it works','ஏன் செயல்படுகிறது?'),'micro-label'),el('p',s.why[lang]));
  briefGrid.append(col1,col2);
  brief.append(conceptRule(s.rule),briefGrid);
  if(!guided)root.append(brief);

  /* 4. Guided exploration, before the formal rule on PRISM lesson routes. */
  const panel=el('section','','card lab');
  if(guided){
    panel.dataset.prismExplore=route;
    panel.tabIndex=-1;
    panel.setAttribute('aria-label',T('Try it yourself','நீங்களே முயல்க'));
    panel.append(el('h2',T('Try it yourself','நீங்களே முயல்க')));
    if(index===0)panel.append(el('p',T('Start at exponent 1. Move to 2, 3 and 4. Each step turns the arrow by 90°; after four turns it returns to 1.','அடுக்கு 1-ல் தொடங்குக. 2, 3, 4 என மாற்றுக. ஒவ்வொரு படியிலும் அம்பு 90° சுழலும்; நான்கு சுழற்சிகளுக்குப் பின் 1-க்குத் திரும்பும்.'),'nexus-guide'));
  }else panel.append(el('span',T('Interactive exploration','ஊடாடும் ஆய்வு'),'micro-label lab-prompt'));
  s.mount(panel,lang,math);
  root.append(panel);
  if(guided){
    root.append(brief);
    window.PrismLessons?.continueExploration?.(panel,route);
  }

  /* 5. Common mistake to avoid */
  if(s.mistake){
    const mBox=el('aside','','concept-mistake');
    mBox.append(el('span',T('Common mistake to avoid','தவிர்க்க வேண்டிய பொதுவான தவறு'),'micro-label'),el('p',s.mistake[lang]));
    root.append(mBox);
  }

  /* 6. Quick knowledge check (inline buttons, zero dropdowns) */
  if(s.check){
    const chk=el('section','','card concept-check');
    chk.append(el('span',T('Quick knowledge check','விரைவுப் புரிதல் சோதனை'),'micro-label'),el('p',s.check.prompt[lang],'concept-check-q'));
    const opts=el('div','','check-options');
    const fb=el('p','','check-feedback');
    fb.setAttribute('role','status');
    s.check.options.forEach((opt,i)=>{
      const b=el('button',opt[lang],'check-opt');
      b.type='button';
      b.setAttribute('aria-pressed','false');
      b.onclick=()=>{
        opts.querySelectorAll('button').forEach(x=>{x.classList.remove('good','bad');x.setAttribute('aria-pressed','false');});
        const ok=i===s.check.correct;
        b.classList.add(ok?'good':'bad');
        b.setAttribute('aria-pressed','true');
        fb.className='check-feedback '+(ok?'good-text':'bad-text');
        fb.textContent=(ok?T('Correct! ','சரியான விடை! '):T('Not quite. ','இல்லை, மீண்டும் சிந்திக்கவும். '))+s.check.explain[lang];
      };
      opts.append(b);
    });
    chk.append(opts,fb);
    root.append(chk);
  }

  /* Remember takeaway */
  const rem=el('aside','','concept-remember');
  rem.append(el('span',T('Remember','நினைவில் கொள்க'),'micro-label'),el('p',s.remember[lang]));
  root.append(rem);

  root.append(conceptNavigation(2,'complex-lab-'+index));
}

function fusionPowers(){
  const box=el('section','','card lab fusion-powers');
  const scene=el('div');
  const reset=el('button',T('Reset exponent','அடுக்கை மீட்டமைக்கவும்'),'link');
  reset.type='button';
  const mount=()=>{
    scene.replaceChildren();
    ComplexLabs.scenes[0].mount(scene,lang,math);
  };
  reset.onclick=mount;
  mount();
  box.append(el('h2',T('Predict the next quarter-turn','அடுத்த கால் சுற்றைக் கணிக்கவும்')),
    el('p',T('Start at exponent 3. Predict where the arrow will end at 4, then at 5. Change the exponent to check each prediction.',
      'அடுக்கு 3-இல் தொடங்குக. 4-இலும் பின்னர் 5-இலும் அம்பின் முனை எங்கு அமையும் எனக் கணிக்கவும். அடுக்கை மாற்றிக் கணிப்பைச் சரிபார்க்கவும்.')),
    scene,reset,
    el('p',T('Compare the arrow with the remainder: 0 points right, 1 up, 2 left and 3 down. Try −1 to see why the remainder must still be between 0 and 3.',
      'அம்பின் திசையை மீதியுடன் ஒப்பிடுக. 0 வலம், 1 மேல், 2 இடம், 3 கீழ். −1-ஐ முயன்று மீதி ஏன் 0 முதல் 3 வரை இருக்க வேண்டும் என்பதைக் காண்க.')));
  return box;
}

function fusionConcept(lesson){
  const {chapter,id,sections,title,opening,rules,reason,example,exam,check,answer,figure}=lesson;
  const section=(heading,...children)=>{
    const box=el('section','','card infinity-panel');
    if(heading)box.append(el('h2',heading));
    box.append(...children);
    return box;
  };
  const disclosure=(label,content)=>{
    const details=el('details');
    details.append(el('summary',label),paragraph(content));
    return details;
  };
  root.append(conceptHeading(chapter,id,title[lang],T('Textbook § ','பாடநூல் § ')+sections.join(', ')));
  const brief=section('',paragraph(opening),...rules.map(rule=>math(rule)));
  brief.classList.add('fusion-concept-brief');
  root.append(brief);
  window.PrismLessons?.mount(root,lesson.route,lang,window.PrismFusionMedia?.[lesson.route] ?? []);
  const application=section(T('Try it','முயன்று பார்க்கவும்'),paragraph(example));
  if(figure){
    const [asset,description]=figure;
    const diagram=el('figure','','fusion-diagram');
    const image=el('img');
    image.src='prism-fusion-'+asset+'.svg';
    image.alt='';
    image.width=280;
    image.height=asset==='rotation'?225:220;
    diagram.append(image,el('figcaption',description[lang]));
    application.append(diagram);
  }
  if(id==='complex-lab-0')root.append(fusionPowers());
  if(lesson.scene && window.InfinityModels?.scenes[lesson.scene]){
    const explorer=section(T('Explore the graph','வரைபடத்தை ஆராய்க'));
    explorer.classList.add('fusion-ch4-explorer');
    window.InfinityModels.mount(explorer,lesson.scene,{el,math,T,lang});
    root.append(explorer);
  }
  root.append(
    section('',disclosure(T('Why it works','ஏன் இவ்வாறு அமைகிறது?'),reason)),
    application,
    section(T('Exam ready','தேர்வுக்குத் தயாராகுக'),paragraph(exam)),
    section(T('Check yourself','புரிதலைச் சரிபார்க்கவும்'),paragraph(check),
      disclosure(T('Show the answer','விடையைக் காண்க'),answer)),
    conceptNavigation(chapter,id)
  );
}

function complexGlossaryView(){
  root.append(
    breadcrumb([
      {label:T('Class 12','வகுப்பு 12'),hash:'home'},
      {label:T('Chapter 2','அத்தியாயம் 2'),hash:'chapter-2'},
      {label:T('Concepts','கருத்துகள்'),hash:conceptIndexRoute(2)}
    ]),
    el('h1',T('Complex number symbol guide','கலப்பெண் குறியீட்டு வழிகாட்டி'))
  );
  const gSec=el('section','','card glossary-card');
  const terms=el('dl','','glossary-grid');
  ch2Glossary.forEach(([symbol,en,ta])=>{
    const item=el('div','','glossary-row');
    item.append(el('dt',symbol),el('dd',T(en,ta)));
    terms.append(item);
  });
  gSec.append(terms);
  root.append(gSec);
}

function render(keepOpen=false){
  root.querySelector('.eureka-lessons')?.disposeEureka();
  window.ChapterOneLibrary?.leave();
  window.ChapterTwoLibrary?.leave();
  window.PrismLessons?.dispose();
  queueFormulaLayout(); // Coalesced after synchronous route/language rendering.
  const id=special();root.dataset.route=id;delete root.dataset.study;delete root.dataset.practiceFrom;root.replaceChildren();document.documentElement.lang=lang;document.body.lang=lang;
  document.querySelector('.skip').textContent=T('Skip to content','உள்ளடக்கத்திற்குச் செல்க');
  document.querySelector('.brand').setAttribute('aria-label',T('Samacheer Maths, Class 12 chapters','Samacheer Maths, 12 ஆம் வகுப்பு அத்தியாயங்கள்'));
  const previewNote=document.getElementById('preview-note');if(previewNote)previewNote.textContent=T('Preview · Independent editorial review pending.','முன்னோட்டம் · ஆசிரியர் மதிப்பாய்வு நிலுவையில் உள்ளது.');const lockBtn=document.getElementById('lock-preview');if(lockBtn){const label=lockBtn.querySelector('span');if(label)label.textContent=T('Lock preview','முன்னோட்டத்தைப் பூட்டுக');lockBtn.setAttribute('aria-label',T('Lock preview and sign out','முன்னோட்டத்தைப் பூட்டி வெளியேறுக'));}language.textContent=T('தமிழ்','EN');language.lang=T('ta','en');const currentLanguage=document.getElementById('current-language');currentLanguage.textContent=T('EN','தமிழ்');currentLanguage.lang=lang;
  language.setAttribute('aria-label',T('தமிழுக்கு மாற்று','EN — Switch to English'));const siteHome=document.getElementById('site-home');if(siteHome){siteHome.setAttribute('aria-label',T('Home','முகப்பு'));siteHome.href=location.pathname.includes('/g12-preview/')?((window.G12Review?.teacher?'../../':'../')+(lang==='ta'?'?lang=ta':'')):'#home';}
  if(window.G12Review?.guard(id))return;
  const chapter=id.match(/^chapter-(\d+)$/);
  const fusion=window.PrismFusion?.find(id);
  if(fusion){
    if(!window.SocratesReview?.render(fusion))fusionConcept(fusion);
    window.InfinityReview?.routeEnhance(id);
    return;
  }
  const examplesRoute=id.match(/^examples-(\d+)$/);
  if(window.InfinityReview?.render(id))return;
  if(chapter&&questions.some(q=>chapterOf(q)===Number(chapter[1])))chapterView(Number(chapter[1]));
  else if(examplesRoute&&questions.some(q=>chapterOf(q)===Number(examplesRoute[1])&&q.kind==='textbook-example'))examplesView(Number(examplesRoute[1]));
  else if(id.startsWith('ex-')&&questions.some(q=>q.exercise===id.slice(3)))exercise(id.slice(3));
  else if(id==='labs')labs(null);
  else if(/^lab-[0-9]$/.test(id))labs(Number(id.slice(4)));
  else if(id==='complex-labs')complexLabs(null);
  else if(/^complex-lab-[0-8]$/.test(id))complexLabs(Number(id.slice(12)));
  else if(id==='complex-glossary')complexGlossaryView();
  else if(/^workshop(?:\/[0-8])?$/.test(id)){
    const index=id.includes('/')?Number(id.split('/')[1]):null;
    const unified=Boolean(window.InfinityReview);
    if(unified&&index!==null){
      root.append(conceptHeading(1,'lab-'+index,Labs[index].title[lang],T('Matrix workshop','அணிப் பயிற்சிக்கூடம்'),true));
    }else{
      root.append(
        breadcrumb([
          {label:T('Class 12','வகுப்பு 12'),hash:'home'},
          {label:T('Chapter 1','அத்தியாயம் 1'),hash:'chapter-1'}
        ]),
        link(T('← All concepts','← அனைத்துக் கருத்துகள்'),conceptIndexRoute(1),'link workshop-back'),
        el('h1',T('Matrix workshop','அணிப் பயிற்சிக்கூடம்'),'workshop-title')
      );
    }
    Workshop.mount(root,{
      initialConcept:index,
      availableExercises:[...new Set(questions.filter(q=>chapterOf(q)===1&&q.kind!=='textbook-example').map(q=>q.exercise))],
      onExercises:()=>location.hash='chapter-1',
      onExercise:ex=>{location.hash=questions.find(q=>q.exercise===ex).id;},
      onConcept:(i,replace)=>{
        const fragment='workshop'+(i===null?'':'/'+i);
        if(fragment!==special()){
          if(unified){location.hash=fragment;return;}
          history[replace?'replaceState':'pushState'](null,'','#'+fragment);
        }
        root.dataset.route=fragment;
      }
    },lang);
    if(unified&&index!==null){
      root.querySelector('.matrix-concepts').classList.add('workshop-journey');
      root.append(conceptNavigation(1,'lab-'+index,'bottom',true));
    }
  }
  else {const q=questions.find(q=>q.id===id);if(q)question(q,keepOpen);else home();}
  window.InfinityReview?.routeEnhance?.(id);
}
async function lockPreview(){
  const lockBtn=document.getElementById('lock-preview');
  if(lockBtn)lockBtn.disabled=true;
  try{
    await fetch('./__auth/logout',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'X-Requested-With':'samacheer-g12-gate'}});
  }catch{}
  try{
    if('caches'in window){
      const keys=await caches.keys();
      await Promise.all(keys.filter(k=>k.startsWith('samacheer-g12-preview-')).map(k=>caches.delete(k)));
    }
  }catch{}
  try{
    for(const key of Object.keys(sessionStorage))if(key.startsWith('g12-open-'))sessionStorage.removeItem(key);
  }catch{}
  const dest='./?lang='+encodeURIComponent(lang)+'#home';
  history.replaceState(null,'',dest);
  location.reload();
}
const lockBtnInit=document.getElementById('lock-preview');
if(lockBtnInit)lockBtnInit.onclick=lockPreview;
document.querySelector('.skip').onclick=event=>{event.preventDefault();root.focus();};
// Carry only the current attempt through a synchronous locale rebuild.
// Route navigation starts a new attempt. Never persist answers or replay a held choice.
function captureQuestionState(){
  const route=root.dataset.route;
  if(!/^g12-ch[456]-/.test(route))return;
  const choice=[...root.querySelectorAll('.options button')].findIndex(b=>b.getAttribute('aria-pressed')==='true');
  const hints=[...root.querySelectorAll('.independent-practice details')].map(d=>({open:d.open,hidden:d.hidden}));
  const controls=root.querySelector('.vp-controls');
  const angles=[...root.querySelectorAll('.vp-controls input[data-angle]')].map(input=>input.value);
  const bounds=controls?.closest('figure').getBoundingClientRect();
  const visible=bounds && bounds.top<innerHeight &&
    bounds.bottom>document.querySelector('body>header').offsetHeight;
  return {route,choice,hints,from:root.dataset.practiceFrom,angles,visible};
}

function restoreQuestionState(state){
  if(!state || state.route!==root.dataset.route || state.from!==root.dataset.practiceFrom)return;
  const button=root.querySelectorAll('.options button')[state.choice];
  if(button && !button.disabled)button.click();
  root.querySelectorAll('.independent-practice details').forEach((detail,index)=>{
    const hint=state.hints[index];
    if(hint){detail.hidden=hint.hidden;detail.open=hint.open;}
  });
  root.querySelectorAll('.vp-controls input[data-angle]').forEach((input,index)=>{
    if(state.angles[index]===undefined)return;
    input.value=state.angles[index];
    input.dispatchEvent(new Event('input'));
  });
  if(state.visible){
    const figure=root.querySelector('.vp-controls')?.closest('figure');
    document.fonts.ready.then(()=>requestAnimationFrame(()=>{
      if(figure?.isConnected)figure.scrollIntoView({block:'center'});
    }));
  }
}

language.onclick=()=>{
  const attempt=captureQuestionState();
  // Alternative methods belong to the current solution, not to the language.
  const selectedMethod=root.querySelector('.guru-tabs [aria-selected="true"]')?.id;
  const open=Boolean(document.querySelector('#deep')?.open);
  const revisionOpen=Boolean(root.querySelector('.infinity-revision')?.open);
  const practice=root.dataset.route?.startsWith('practice/');
  const headerHeight=document.querySelector('body>header').offsetHeight;
  const anchor=practice?[...root.querySelectorAll('.practice-questions [data-question-id]')]
    .find(question=>question.getBoundingClientRect().bottom>headerHeight):null;
  const questionId=anchor?.dataset.questionId;
  const top=anchor?.getBoundingClientRect().top;
  const expanded=practice?[...root.querySelectorAll('.practice-questions details[open]')].map(detail=>
    [detail.closest('[data-question-id]').dataset.questionId,detail.className]):[];
  lang=T('ta','en');
  save('g12-preview-language',lang);
  render(open);
  restoreQuestionState(attempt);
  if(selectedMethod){
    root.querySelector('.guru-tabs #'+selectedMethod)?.click();
    language.focus({preventScroll:true});
  }
  const revision=root.querySelector('.infinity-revision');
  if(revisionOpen&&revision)revision.open=true;
  if(!practice)return;
  for(const [id,cls] of expanded){
    const detail=root.querySelector(`[data-question-id="${CSS.escape(id)}"] .${cls}`);
    if(detail)detail.open=true;
  }
  if(questionId){
    const question=root.querySelector(`[data-question-id="${CSS.escape(questionId)}"]`);
    if(question)window.scrollBy(0,question.getBoundingClientRect().top-top);
  }
};
function navigateReader(){
  delete root.dataset.caseMode;
  vectorProofMode='exam';
  render();
  root.focus({preventScroll:true});
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',navigateReader);
window.addEventListener('popstate',()=>{
  if(window.TriggleStudy?.restore())return;
  if(!window.SocratesGrade12Practice || special()!==root.dataset.route)return;
  const from = new URLSearchParams(location.search).get('practiceFrom');
  const practiceFrom = window.SocratesGrade12Practice[from]?.target === root.dataset.route ? from : undefined;
  if(practiceFrom!==root.dataset.practiceFrom)navigateReader();
});
const publicReader=window.G12Review&&!G12Review.teacher&&!G12Release.privateBuild;
Promise.all((publicReader?['questions.json']:['questions.json','glossary.json','ch2_glossary.json']).map(p=>fetch(releaseAsset(p),{credentials:'same-origin'}).then(r=>{
  if(r.status===401){if(window.G12Review?.teacher)location.replace('/site/g12-preview/');else location.reload();return new Promise(()=>{});}
  if(!r.ok)throw Error(p);
  if(p==='questions.json'){
    const mode=(r.headers.get('X-G12-Access-Mode')||'').toUpperCase();
    document.getElementById('preview-bar').hidden=mode==='PUBLIC'||Boolean(window.G12Review?.teacher);
    const lockBtn=document.getElementById('lock-preview');
    if(lockBtn){
      if(mode==='LOCKED'&&!window.G12Review?.teacher)lockBtn.hidden=false;
      else lockBtn.remove();
    }
  }
  return r.json();
}))).then(([q,g=[],cg=[]])=>{questions=q;glossary=g;ch2Glossary=cg;render();}).catch(()=>{root.textContent=T('Could not load chapter data. Reload to retry.','அத்தியாயத் தரவைத் திறக்க இயலவில்லை. மீண்டும் ஏற்றுக.');});
