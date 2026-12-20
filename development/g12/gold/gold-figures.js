'use strict';
// Use equal axis scales unless stated in the caption. Separate paths across every discontinuity.
function goldFigure(id) {
  const figure = el('figure','','glee-figure');
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg');
  svg.setAttribute('class','glee-svg');
  svg.setAttribute('viewBox','0 0 300 212');
  svg.setAttribute('role','img');
  const ink='#1f5766', plum='#694d85', green='#166353', grey='#7a8489';
  let description;
  function add(type,attributes,value) {
    const node = document.createElementNS(ns,type);
    for (const [key,val] of Object.entries(attributes)) node.setAttribute(key,val);
    if (value) node.textContent=value;
    svg.append(node);
    return node;
  }
  const label = (x,y,text) => add('text',{x,y,class:'glee-lbl'},text);
  const dot = (x,y) => add('circle',{cx:x,cy:y,r:3.5,fill:plum});
  function stroke(points,color=ink,dash=false,weight=2) {
    return add('polyline',{points:points.join(' '),fill:'none',stroke:color,'stroke-width':weight,
      'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':dash?'4 4':'none'});
  }
  function arrow(x,y,X,Y,color=ink) {
    stroke([[x,y],[X,Y]],color, false,2.6);
    const a=Math.atan2(Y-y,X-x);
    const tip=t=>[X-9*Math.cos(a+t),Y-9*Math.sin(a+t)];
    stroke([tip(-.4),[X,Y],tip(.4)],color);
  }
  function curve(start,end,fn) {
    stroke(Array.from({length:201},(_,i)=>fn(start+(end-start)*i/200)),green,false,2.6);
  }
  function axes(x,y,h='x',v='y') {
    stroke([[12,y],[284,y]],grey,false,1);
    stroke([[x,9],[x,200]],grey,false,1);
    label(290,y-9,h);
    label(x+11,9,v);
  }
  function guide(y,value) {
    stroke([[12,y],[265,y]],plum,true,1);
    label(282,y,value);
  }
  if (id === 'roots') {
    // x units are 42px and y units 21px, marked independently.
    axes(136,91);
    curve(-2.12,2.34,x=>[136+42*x,91-21*(x+1)**2*(x-2)]);
    dot(94,91); dot(220,91); label(94,77,'−1'); label(232,105,'2');
    stroke([[131,175],[141,175]],grey); label(119,175,'−4');
    description=T('The double zero touches the axis. The simple zero crosses it. Vertical units are half as tall as horizontal units.',
      'இரட்டை மூலம் அச்சைத் தொடும். எளிய மூலம் கடக்கும். செங்குத்து அலகின் நீளம் கிடை அலகில் பாதி.');
  } else if (id === 'conjugate') {
    axes(74,106,'Re','Im');
    stroke([[74,106],[194,46],[194,166],[74,106]],ink);
    dot(194,46); dot(194,166); label(222,43,'2 + i'); label(222,168,'2 − i');
    label(182,119,'2');
    description=T('The two roots are one unit above and below the real axis.','இரு மூலங்களும் மெய் அச்சுக்கு மேலேயும் கீழேயும் ஓர் அலகில் உள்ளன.');
  } else if (['asin','acos','atan','acot','asec','acsc'].includes(id)) {
    const half=Math.PI/2;
    const positive=['acos','acot','asec'].includes(id);
    const scale=['asin','acos'].includes(id)?48:29;
    const cy=positive?106+half*scale:106;
    const xy=(x,y)=>[150+x*scale,cy-y*scale];
    const edge=4.0;
    axes(150,cy);
    if (id==='asin'||id==='acos') {
      const f=id==='asin'?Math.asin:Math.acos;
      curve(-1,1,x=>xy(x,f(x)));
      for (const x of [-1,1]) dot(...xy(x,f(x)));
      label(101,cy+13,'−1'); label(200,cy+13,'1');
      label(129,31,positive?'π':'π/2');
      if (!positive) label(125,181,'−π/2');
    } else if (id==='atan'||id==='acot') {
      guide(106-half*scale,positive?'π':'π/2');
      if (!positive) guide(106+half*scale,'−π/2');
      curve(-edge,edge,x=>xy(x,positive?half-Math.atan(x):Math.atan(x)));
      dot(150,106);
      label(123,positive?112:117,positive?'π/2':'0');
    } else {
      if(positive) guide(106,'π/2');
      for(const sign of [-1,1]) {
        const f=x=>xy(x,positive?Math.acos(1/x):Math.asin(1/x));
        curve(sign,sign*edge,f);
        dot(...f(sign));
        label(150+sign*scale,cy+13,sign===1?'1':'−1');
      }
      label(162,49,positive?'π':'π/2');
      if(!positive) label(195,152,'−π/2');
    }
    description=({
      asin:T('Sine reversed on its increasing branch. Both endpoints belong.','ஏறும் கிளையின் நேர்மாறு சைன். இரு முனைகளும் அடங்கும்.'),
      acos:T('The angle falls from π to zero as the input increases from −1 to 1.','உள்ளீடு −1 முதல் 1 வரை ஏறக் கோணம் π முதல் பூச்சியம் வரை இறங்கும்.'),
      atan:T('The curve approaches both dashed lines without reaching them.','இரு கோடிட்ட வரிகளையும் தொடாமல் வளைவு அணுகும்.'),
      acot:T('The angle falls from near π towards zero, through a right angle at zero input.','கோணம் π அருகிலிருந்து பூச்சியத்தை நோக்கி இறங்கும். பூச்சிய உள்ளீட்டில் செங்கோணம்.'),
      asec:T('Two rising pieces approach the omitted right angle at opposite ends.','ஏறும் இரு கிளைகள் எதிரெதிர் முனைகளில் நீக்கிய செங்கோணத்தை அணுகுகின்றன.'),
      acsc:T('Each piece decreases. Neither piece meets the horizontal axis.','ஒவ்வொரு கிளையும் இறங்கும். இரண்டுமே கிடை அச்சைத் தொடாது.')
    })[id];
  } else if(id==='circle') {
    add('circle',{cx:145,cy:108,r:90,stroke:green,'stroke-width':2.5,fill:'none'});
    stroke([[145,108],[199,36]],plum);
    stroke([[145,108],[199,108],[199,36]],ink,true);
    dot(145,108); dot(199,36); label(123,121,'C (1, 1)'); label(233,28,'P (4, 5)');
    label(169,120,'3'); label(211,77,'4'); label(155,68,'5');
    description=T('The radius is the hypotenuse of a three-four-five triangle.','மூன்று, நான்கு, ஐந்து பக்கமுள்ள முக்கோணத்தின் கர்ணம் ஆரம்.');
  } else if(id==='parabola') {
    axes(101,106);
    stroke([[61,12],[61,200]],plum,true);
    curve(-1.18,1.18,t=>[101+40*t*t,106-80*t]);
    stroke([[61,26],[141,26],[141,106]],ink);
    stroke([[141,106],[141,186]],ink,true);
    dot(101,106); dot(141,106); dot(141,26);
    label(35,16,'x = −2'); label(93,119,'O'); label(169,119,'F (2, 0)'); label(177,27,'P (2, 4)');
    label(83,15,'4'); label(155,65,'4');
    description=T('The horizontal distance to the directrix equals the vertical distance to the focus.','இயக்குவரைக்குக் கிடைத் தொலைவும் குவியத்துக்குச் செங்குத்துத் தொலைவும் சமம்.');
  } else if(id==='ellipse'||id==='hyperbola') {
    axes(150,106);
    const ellipse=id==='ellipse', unit=ellipse?20:16, focus=4*unit;
    const c=ellipse?focus:5*unit;
    if (ellipse) {
      add('ellipse',{cx:150,cy:106,rx:100,ry:60,stroke:green,'stroke-width':2.6,fill:'none'});
      stroke([[70,106],[150,46],[230,106]],plum); dot(150,46);
      label(119,35,'P (0, 3)'); label(99,67,'5'); label(199,67,'5');
    } else {
      for(const s of [-1,1]){
        stroke([[78,106-96*s],[222,106+96*s]],grey,true,1.3);
        curve(-1.16,1.16,t=>[150+s*48*Math.cosh(t),106+64*Math.sinh(t)]);
        dot(150+s*48,106); label(150+s*63,90,s>0?'3':'−3');
      }
    }
    dot(150-c,106); dot(150+c,106);
    label(ellipse?84:150-c,122,ellipse?'(−4, 0)':'(−5, 0)'); label(ellipse?216:150+c,122,ellipse?'(4, 0)':'(5, 0)');
    description=ellipse?T('Both focal distances are five at the upper vertex.','மேல் முனையில் இரு குவியத் தொலைவுகளும் ஐந்து.'):
      T('The foci lie outside the vertices. Dashed lines show the two asymptotes.','குவியங்கள் முனைகளுக்கு வெளியே உள்ளன. கோடிட்ட வரிகள் அணுகுகோடுகள்.');
  } else if (id==='projection') {
    stroke([[219,164],[219,54]],plum,true);
    stroke([[209,164],[209,154],[219,154]],plum);
    arrow(54,164,219,54); arrow(54,164,219,164,green);
    label(133,181,'3'); label(231,110,'2'); label(227,39,'(3, 2)'); label(42,170,'O');
    description=T('Drop a perpendicular to the horizontal axis. The base is the projection.','கிடை அச்சில் செங்குத்து இறக்குக. அடிப்பக்கமே வீழல்.');
  } else if (id==='cross') {
    arrow(132,132,254,132); arrow(132,132,70,181,plum); arrow(132,132,132,26,green);
    label(268,132,'j'); label(56,187,'i'); label(132,14,'k');
    description=T('Oblique view of a right-handed frame. Cross i with j to obtain k.','வலக்கை அச்சுகளின் சாய்வுக் காட்சி. i உடன் j இன் குறுக்குப் பெருக்கல் k.');
  } else if (id==='volume') {
    for(const y of [44,144]) stroke([[48,y],[198,y],[248,y+35],[98,y+35],[48,y]],green);
    for(const [x,y] of [[48,44],[198,44],[248,79],[98,79]]) stroke([[x,y],[x,y+100]],ink,x===198);
    arrow(48,44,48,144,plum); label(29,95,'−k'); label(124,30,'3j'); label(64,77,'2i');
    description=T('Oblique view. The downward edge reverses the sign but the solid has positive volume.','சாய்வுக் காட்சி. கீழ்நோக்கிய விளிம்பு குறியை மாற்றும். கனஅளவு நேர்மமே.');
  } else if (id==='skew') {
    stroke([[26,156],[274,156]],ink); stroke([[92,78],[208,18]],green);
    stroke([[150,48],[150,156]],plum,true);dot(150,48);dot(150,156);
    label(165,104,'3');label(241,172,'(s, 0, 0)');label(65,57,'(0, t, 3)');
    description=T('Oblique view. The common perpendicular joins the two lines at different heights.','சாய்வுக் காட்சி. பொதுச் செங்குத்து வெவ்வேறு உயரக் கோடுகளை இணைக்கும்.');
  } else if (id==='mirror') {
    stroke([[35,131],[85,81],[265,81],[215,131],[35,131]],green);
    stroke([[150,26],[150,186]],plum,true);
    for(const [y,name] of [[26,'u'],[106,'H'],[186,'v']]) { dot(150,y); label(135,y,name); }
    label(168,58,'2'); label(168,157,'2');label(209,104,'z = 1');
    description=T('Oblique view. The plane bisects the perpendicular joining the point and its image.','சாய்வுக் காட்சி. புள்ளியையும் பிம்பத்தையும் இணைக்கும் செங்குத்தைத் தளம் சமமாகப் பிரிக்கும்.');
  } else throw Error('Unknown diagram '+id);
  svg.setAttribute('aria-label',description);
  figure.append(svg,el('figcaption',description));
  return figure;
}
