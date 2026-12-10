/* Textbook graph data and equations for the Grade 10 worked examples. */
(() => {
  'use strict';

  const curve = '#824572';
  const line = '#305387';
  const bounds = (xMin,xMax,yMin,yMax) => ({xMin,xMax,yMin,yMax});
  const colorLine = (id,coefficients,label) => ({id,coefficients,label,color:line});
  const parabola = (coefficients,label) => ({id:'parabola',coefficients,label,color:curve});
  const points = pairs => Object.fromEntries(pairs.map((pair,index)=>[String.fromCharCode(65+index),pair]));
  const projections = ([x,y]) => [
    {id:'to-x',from:[x,y],to:[x,0]}, {id:'to-y',from:[x,y],to:[0,y]}
  ];
  const chart = (config,en,ta) => ({key:false,verticalAxis:true,labelNegativeAxes:false,
    axisNames:['x','y'],...config,description:{en,ta}});
  const variation = (config,en,ta) => chart({pointNames:false,...config},en,ta);
  const graphs = {
    '1-example-1-11': chart({points:points([[1,2],[2,5],[3,8],[4,11]]),pointNames:false,
      bounds:bounds(-.7,5,-.7,12),yToX:.4,gridStep:[1,1],axisTicks:{x:[1,2,3,4],y:[2,5,8,11]}},
    'Part (iv). The graph consists of the four points (1, 2), (2, 5), (3, 8), and (4, 11).',
    'பகுதி (iv). வரைபடத்தில் (1, 2), (2, 5), (3, 8), (4, 11) ஆகிய நான்கு புள்ளிகள் உள்ளன.'),
    '3-example-3-2': chart({points:{P:[9/5,-4/5]},key:true,bounds:bounds(-2.5,5.7,-4.4,4.4),
      gridStep:1,axisTicks:{x:[-2,1,3,5],y:[-4,-2,2,4]},analyticLines:[
        colorLine('first',[2,-3,-6],'2x − 3y = 6'),
        {id:'second',coefficients:[1,1,-1],color:curve,label:'x + y = 1'}]},
    'The two lines meet at P with x-coordinate 9/5 and y-coordinate −4/5.',
    'இரு கோடுகளும் x-ஆயத்தொலைவு 9/5 மற்றும் y-ஆயத்தொலைவு −4/5 கொண்ட P புள்ளியில் வெட்டுகின்றன.'),
    '3-example-3-47': variation({points:points([[1,3.1],[2,6.2],[3,9.3],[4,12.4],[5,15.5],[6,18.6]]),
      bounds:bounds(-.6,6.9,-1,21),yToX:.25,gridStep:[1,3],axisTicks:{x:[1,2,3,4,5,6],y:[3,6,9,12,15,18]},
      analyticLines:[colorLine('direct',[-3.1,1,0],'y = 3.1x')],projectionSegments:projections([6,18.6])},
    'x is diameter in centimetres and y is circumference in centimetres. The graph gives (6, 18.6).',
    'x என்பது விட்டம் (செ.மீ); y என்பது சுற்றளவு (செ.மீ). வரைபடத்தில் (6, 18.6) கிடைக்கிறது.'),
    '3-example-3-48': variation({points:points([[60,50],[120,100],[180,150],[240,200],[90,75],[360,300]]),
      bounds:bounds(-23,395,-15,330),gridStep:[60,50],axisTicks:{x:[60,120,180,240,300,360],y:[50,100,150,200,250,300]},
      analyticLines:[colorLine('direct',[-5,6,0],'y = 5x/6')],
      projectionSegments:[...projections([90,75]),...projections([360,300]).map(segment=>({...segment,id:segment.id+'-360'}))]},
    'x is time in minutes and y is distance in kilometres. Dashed guides mark (90, 75) and (360, 300).',
    'x என்பது நேரம் (நிமிடம்); y என்பது தொலைவு (கி.மீ). கோடிட்ட வழிகாட்டிகள் (90, 75), (360, 300) ஆகியவற்றைக் குறிக்கின்றன.'),
    '3-example-3-49': variation({points:points([[40,150],[50,120],[60,100],[75,80],[120,50],[30,200]]),
      bounds:bounds(-8,134,-7,228),leftInsetRem:2.1,yToX:.48,gridStep:[10,25],axisTicks:{x:[20,40,60,80,100,120],y:[50,100,150,200]},
      reciprocals:[{id:'workers',product:6000,label:'xy = 6000',color:curve}],
      projectionSegments:[...projections([120,50]),...projections([30,200]).map(segment=>({...segment,id:segment.id+'-30'}))]},
    'x is the number of workers and y is the number of days. Dashed guides mark (120, 50) and (30, 200).',
    'x என்பது வேலையாள்களின் எண்ணிக்கை; y என்பது நாள்களின் எண்ணிக்கை. கோடிட்ட வழிகாட்டிகள் (120, 50), (30, 200) ஆகியவற்றைக் குறிக்கின்றன.'),
    '3-example-3-50': variation({points:points([[12,1],[6,2],[4,3],[3,4],[2,6],[2.4,5]]),
      bounds:bounds(-.7,13,-.6,7.4),gridStep:[1,1],axisTicks:{x:[2,4,6,8,10,12],y:[1,2,3,4,5,6,7]},
      reciprocals:[{id:'marathon',product:12,label:'xy = 12',color:curve}],projectionSegments:projections([2.4,5])},
    'x is speed in kilometres per hour and y is time in hours. The highlighted point is (2.4, 5).',
    'x என்பது வேகம் (கி.மீ/மணி); y என்பது நேரம் (மணி). (2.4, 5) சிறப்பாகக் குறிக்கப்பட்டுள்ளது.'),
    '3-example-3-51': [
      chart({heading:'(i)',points:{A:[-4,0],B:[3,0]},key:true,bounds:bounds(-5.3,4.3,-14,10),
        yToX:.32,gridStep:[1,2],axisTicks:{x:[-4,-2,2,3],y:[-12,-8,-4,4,8]},
        quadratics:[parabola([1,1,-12],'y = x² + x − 12')]},
      'Two intercepts at x = −4 and x = 3.', 'x = −4 மற்றும் x = 3 ஆகிய இரு வெட்டுப்புள்ளிகள்.'),
      chart({heading:'(ii)',points:{A:[4,0]},key:true,bounds:bounds(-1.4,9.4,-2,26),
        yToX:.32,gridStep:[1,2],axisTicks:{x:[2,4,6,8],y:[4,8,12,16,20,24]},
        quadratics:[parabola([1,-8,16],'y = x² − 8x + 16')]},
      'The parabola touches the x-axis at x = 4.', 'பரவளையம் x-அச்சை x = 4-இல் தொடுகிறது.'),
      chart({heading:'(iii)',points:{},bounds:bounds(-5,3.5,-1,24),
        yToX:.32,gridStep:[1,2],axisTicks:{x:[-4,-2,2],y:[4,8,12,16,20]},
        quadratics:[parabola([1,2,5],'y = x² + 2x + 5')]},
      'The parabola does not meet the x-axis.', 'பரவளையம் x-அச்சைச் சந்திக்கவில்லை.')
    ],
    '3-example-3-52': chart({points:{A:[-1.5,4.5],B:[2,8]},key:true,bounds:bounds(-3,3,-1,11),
      yToX:.46,gridStep:[1,1],axisTicks:{x:[-2,-1,1,2],y:[2,4,6,8,10]},
      quadratics:[parabola([2,0,0],'y = 2x²')],analyticLines:[colorLine('comparison',[-1,1,-6],'y = x + 6')]},
    'The line intersects the parabola at A(−1.5, 4.5) and B(2, 8).',
    'நேர்க்கோடும் பரவளையமும் A(−1.5, 4.5), B(2, 8) ஆகிய புள்ளிகளில் வெட்டுகின்றன.'),
    '3-example-3-53': chart({points:{},bounds:bounds(-5,3,-5,17),yToX:.38,gridStep:[1,2],
      axisTicks:{x:[-4,-3,-2,-1,1,2],y:[-4,4,8,12,16]},quadratics:[parabola([1,4,3],'y = x² + 4x + 3')],
      analyticLines:[colorLine('comparison',[-3,1,-2],'y = 3x + 2')]},
    'The line and the parabola have no common point.', 'நேர்க்கோட்டிற்கும் பரவளையத்திற்கும் பொதுப்புள்ளி இல்லை.'),
    '3-example-3-54': chart({points:{A:[-2,0],B:[1,0]},key:true,bounds:bounds(-4,3,-3,6),gridStep:1,
      axisTicks:{x:[-3,-2,-1,1,2],y:[-2,2,4]},quadratics:[parabola([1,1,-2],'y = x² + x − 2')]},
    'The parabola crosses the x-axis at A(−2, 0) and B(1, 0).',
    'பரவளையம் x-அச்சை A(−2, 0), B(1, 0) ஆகிய புள்ளிகளில் வெட்டுகிறது.'),
    '3-example-3-55': chart({points:{A:[3,0]},key:true,bounds:bounds(-2.5,6,-7,16),yToX:.38,
      gridStep:[1,2],axisTicks:{x:[-2,1,3,5],y:[-6,-2,4,8,12]},
      quadratics:[parabola([1,-4,3],'y = x² − 4x + 3')],analyticLines:[colorLine('tangent',[-2,1,6],'y = 2x − 6')]},
    'The line touches the parabola at exactly one point A(3, 0).',
    'நேர்க்கோடு பரவளையத்தை A(3, 0) என்ற ஒரே புள்ளியில் தொடுகிறது.'),
    '5-example-5-1': chart({points:{A:[-3,5],B:[5,-2],C:[5,6]},key:true,bounds:bounds(-4.4,6.2,-3.2,7.5),
      gridStep:1,axisTicks:{x:[-3,2,5],y:[-2,2,5,6]},outlines:[['ABC','#306571',.23]]},
    'The shaded triangle has vertices A(−3, 5), B(5, −2) and C(5, 6).',
    'நிறமிடப்பட்ட முக்கோணத்தின் முனைகள் A(−3, 5), B(5, −2), C(5, 6).'),
    '5-example-5-5': chart({points:{A:[-3,2],B:[-1,-1],C:[1,2]},key:true,bounds:bounds(-4.6,3.5,-2.1,3.7),
      gridStep:1,axisTicks:{x:[-3,-1,1,2],y:[-1,1,2]},outlines:[['ABC','#306571',.23]]},
    'One of the identical triangular tiles, with vertices A(−3, 2), B(−1, −1), and C(1, 2).',
    'ஒரே வடிவமுள்ள தரை ஓடுகளில் ஒன்று. அதன் முனைகள் A(−3, 2), B(−1, −1), C(1, 2).'),
    '5-example-5-6': chart({points:{A:[8,6],B:[5,11],C:[-5,12],D:[-4,3]},key:true,
      bounds:bounds(-7,10,-1,14),gridStep:1,axisTicks:{x:[-5,4,8],y:[3,6,9,12]},outlines:[['ABCD','#306571',.23]]},
    'The shaded quadrilateral has the four vertices from the question.',
    'நிறமிடப்பட்ட நாற்கரத்தின் நான்கு முனைகளும் கேள்வியில் கொடுக்கப்பட்டுள்ளன.'),
    '5-example-5-7': chart({points:{A:[2,2],B:[5,5],C:[4,9],D:[1,7]},key:true,
      bounds:bounds(-.6,6.9,-.6,10.5),gridStep:1,axisTicks:{x:[1,2,3,4,5,6],y:[2,4,6,8,10]},
      outlines:[['ABCD','#306571',.23]]},
    'The shaded polygon ABCD is the proposed parking lot. Both axes are measured in feet.',
    'நிறமிடப்பட்ட ABCD பலகோணம் உத்தேச வாகன நிறுத்துமிடம். இரண்டு அச்சுகளும் அடிகளில் அளவிடப்பட்டுள்ளன.'),
    '5-example-5-12': chart({points:{A:[-2,5],B:[6,-1],C:[2,2]},key:true,bounds:bounds(-4,8,-3,7),
      gridStep:1,axisTicks:{x:[-2,2,4,6],y:[-2,2,4,6]},analyticLines:[colorLine('collinear',[3,4,-14])]},
    'The points A, B and C lie on the same line.', 'A, B, C ஆகிய மூன்று புள்ளிகளும் ஒரே கோட்டில் உள்ளன.'),
    '5-example-5-14': chart({points:{A:[5,6],B:[15,10],C:[30,16]},showOrigin:false,
      bounds:bounds(-2,34,-.5,17.5),gridStep:[5,2],axisTicks:{x:[0,5,10,15,20,25,30].map(x=>[x,2000+x]),
        y:[0,4,8,12,16].map(y=>[y,90+y])},analyticLines:[colorLine('population',[-2,5,-20])]},
    'The horizontal axis shows years and the vertical axis shows population in crores. A and B give the trend and C gives the estimate of 106 crores in 2030.',
    'கிடைமட்ட அச்சு ஆண்டுகளைக் குறிக்கிறது; செங்குத்து அச்சு மக்கள்தொகையைக் கோடிகளில் குறிக்கிறது. A, B வழியாகச் செல்லும் கோட்டின் C புள்ளி 2030-க்கு 106 கோடி எனக் காட்டுகிறது.'),
    '5-example-5-16': chart({axes:false,points:{P:[3,4],Q:[0,1],R:[6,0],S:[1.5,2.5],T:[4.5,2]},
      pointLabels:{P:'P(a, b)',Q:'Q(c, d)',R:'R(e, f)'},outlines:[['PQR','#306571',.09]],segments:['ST'],
      bounds:bounds(-1,7,-.8,4.9)},
    'Schematic triangle PQR with S the midpoint of PQ and T the midpoint of PR. ST is parallel to QR.',
    'PQR முக்கோண விளக்கப்படத்தில் S என்பது PQ-இன் நடுப்புள்ளி; T என்பது PR-இன் நடுப்புள்ளி. ST ∥ QR.'),
    '5-example-5-20': chart({points:{A:[0,32],B:[20,68],C:[25,77]},key:true,yToX:.34,
      bounds:bounds(-3.8,29,-6,90),gridStep:[5,10],axisTicks:{x:[5,10,15,20,25],y:[20,40,60,80]},
      analyticLines:[colorLine('temperature',[-9,5,-160],'y = 9x/5 + 32')]},
    'x is degrees Celsius and y is degrees Fahrenheit. C is the requested conversion from 25°C to 77°F.',
    'x என்பது செல்சியஸ் வெப்பநிலை; y என்பது ஃபாரன்ஹீட் வெப்பநிலை. C புள்ளி 25°C என்பது 77°F எனக் காட்டுகிறது.'),
    '5-example-5-22': chart({points:{A:[1,4],B:[2,5],C:[4,7]},key:true,bounds:bounds(-3,6.5,-1.6,9),
      gridStep:1,axisTicks:{x:[-2,2,4,6],y:[2,4,6,8]},rightAngle:['B','A',[3,2]],
      analyticLines:[colorLine('through-bc',[-1,1,-3],'y = x + 3'),{id:'perpendicular',coefficients:[1,1,-5],
        color:curve,label:'x + y = 5'}]},
    'The required line passes through A and is perpendicular to the line BC.',
    'தேவையான கோடு A வழியாகச் செல்கிறது; அது BC-க்குச் செங்குத்தானது.'),
    '5-example-5-24': chart({points:{A:[6,10],B:[14,12],C:[6,0],D:[14,0]},key:true,keyPoints:['A','B'],
      pointLabels:{C:null,D:null},bounds:bounds(-.8,16,-1,14),gridStep:2,
      axisTicks:{x:[2,6,10,14],y:[2,6,10,12]},segments:['AB'],guides:['AC','BD']},
    'The solid segment AB is the rod, and the dashed segments show the heights of the buildings.',
    'AB என்ற தொடர்கோட்டுத் துண்டு கம்பி. கோடிட்ட துண்டுகள் கட்டடங்களின் உயரங்களைக் காட்டுகின்றன.'),
    '5-example-5-27': chart({points:{A:[0,100],B:[2.4,40],C:[4,0]},pointNames:false,
      bounds:bounds(-.5,4.7,-10,110),yToX:.038,gridStep:[1,20],axisTicks:{x:[1,2,3,4],y:[20,40,60,80,100]},
      segments:['AC'],projectionSegments:projections([2.4,40])},
    'Battery charge in percent versus elapsed hours. The straight segment passes through (2.4, 40).',
    'கழிந்த நேரத்திற்கேற்ப மின்கலச் சார்ஜ் சதவீதம். (2.4, 40) வழியாக நேர்க்கோட்டுத் துண்டு செல்கிறது.'),
    '5-example-5-29': chart({points:{A:[3,10],B:[7,2],C:[0,2],D:[0,6],E:[-3,2],M:[7,7]},key:true,
      bounds:bounds(-4,13,-1,13),circle:[[7,7],5],gridStep:1,axisTicks:{x:[-3,3,7,11],y:[2,6,10]},
      directions:{D:[-1,-1]},guides:['AM'],rightAngle:['D','A','M'],analyticLines:[
        colorLine('east',[0,1,-2],{en:'East Avenue · y = 2',ta:'கிழக்கு நிழற்சாலை · y = 2'}),
        {id:'cross',coefficients:[4,-3,18],color:curve,label:{en:'Cross Road · 4x − 3y + 18 = 0',ta:'குறுக்குச் சாலை · 4x − 3y + 18 = 0'}}]},
    'North Street follows the y-axis. Cross Road touches the circle at A and meets North Street at D and East Avenue at E.',
    'வடக்குத் தெரு y-அச்சில் உள்ளது. குறுக்குச் சாலை வட்டத்தை A-இல் தொடுகிறது. அது வடக்குத் தெருவை D-இலும் கிழக்கு நிழற்சாலையை E-இலும் வெட்டுகிறது.'),
    '5-example-5-37': chart({points:{A:[0,5],B:[4,1],C:[4,4],P:[2.5,2.5]},key:true,
      bounds:bounds(-1,7.5,-1,7.5),circle:[[4,4],3/Math.sqrt(2)],gridStep:1,
      axisTicks:{x:[2,4,6],y:[2,4,6]},rightAngle:['A','P','C'],
      analyticLines:[colorLine('tangent',[1,1,-5],'x + y = 5'),{id:'radius',coefficients:[1,-1,0],
        color:curve,label:'x − y = 0',dashed:true}]},
    'AB is tangent to the circle at P(2.5, 2.5). The line through C and P is perpendicular to AB.',
    'AB வட்டத்தை P(2.5, 2.5)-இல் தொடுகிறது. C, P வழியே செல்லும் கோடு AB-க்குச் செங்குத்தானது.')
  };

  window.TriggleCoordinateFigures.register('c10-',graphs);
  window.TriggleG10WorkedExamplePlots = Object.freeze({
    get(id){
      const graph=graphs[id.slice(4)];
      if (Array.isArray(graph)) return {en:graph.map(panel=>panel.description.en).join(' '),
        ta:graph.map(panel=>panel.description.ta).join(' ')};
      return graph?.description;
    }
  });
})();
