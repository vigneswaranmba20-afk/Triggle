(()=>{'use strict';
 const $=id=>document.getElementById(id);
 const tr=x=>x && typeof x==='object' ? (x[lang]||x.en||'') : String(x||'');
 const dictionary={
 en:{yourClass:'YOUR CLASS',exploreExercise:'Find an exercise',saveNote:'Your progress stays on this device',openBasics:'Interactive basics',browse:'Exercises',basics:'Trigonometry Basics',studyMode:'YOUR LEARNING SPACE',diagram:'Figure',stepByStep:'Solution',quickSolution:'Solution',expandFigure:'Enlarge diagram',inlineFigureNote:'Reconstructed from the measurements in this question, not copied from the textbook.',finalAnswer:'Final answer',markDone:'Mark learned',learned:'Learned',previous:'Previous',nextQuestion:'Next question',source:'Reference ↗',classic:'Original Class 9 interface',visualGuide:'VISUAL EXPLANATION',close:'Close',typeBook:'Book-referenced · edition check',typePractice:'Original practice',class:'Class',subtitle:'Choose a topic, understand every step, go at your own pace.',nextStep:'Next step',showAll:'Show full solution',answer:'Show final answer',complete:'Solution complete',empty:'No lessons match your search.',noteBook:'Textbook question references were cross-checked against public listings. Editions can differ; compare with your prescribed book.',noteOld:'Class 9 exercises reference an earlier textbook edition. Verify numbering against your school copy.',notePractice:'Original practice — not a numbered textbook question.',lessons:'lessons',question:'Question',practice:'Practice',reference:'Reference',step:'Step',of:'of'},
 ta:{yourClass:'உங்கள் வகுப்பு',exploreExercise:'பயிற்சியைத் தேடுங்கள்',saveNote:'உங்கள் முன்னேற்றம் இந்த சாதனத்தில் மட்டும் சேமிக்கப்படும்',openBasics:'காட்சி அடிப்படைகள்',browse:'பயிற்சிகள்',basics:'முக்கோணவியல் அடிப்படைகள்',studyMode:'கற்றல் பகுதி',diagram:'படம்',stepByStep:'தீர்வு விளக்கம்',quickSolution:'தீர்வு விளக்கம்',expandFigure:'படத்தைப் பெரிதாக்க',inlineFigureNote:'கேள்வியின் அளவுகளிலிருந்து மீண்டும் வரையப்பட்டது; பாடநூலிலிருந்து நகலெடுக்கவில்லை.',finalAnswer:'இறுதி விடை',markDone:'கற்றதாகக் குறி',learned:'கற்றுவிட்டேன்',previous:'முந்தையது',nextQuestion:'அடுத்த கேள்வி',source:'குறிப்பு ↗',classic:'வகுப்பு 9 பழைய தோற்றம்',visualGuide:'காட்சி விளக்கம்',close:'மூடு',typeBook:'பாடநூல் குறிப்பு · பதிப்பு சரிபார்க்கவும்',typePractice:'கூடுதல் பயிற்சி',class:'வகுப்பு',subtitle:'ஒரு தலைப்பைத் தேர்ந்தெடுத்து படிப்படியாக எளிதில் கற்றுக்கொள்ளுங்கள்.',nextStep:'அடுத்த படி',showAll:'முழுத் தீர்வைக் காட்டு',answer:'இறுதி விடையைக் காட்டு',complete:'தீர்வு முடிந்தது',empty:'இந்தத் தேடலுக்கான பாடங்கள் இல்லை.',noteBook:'பொது பட்டியலில் பாடநூல் வினா விவரங்கள் சரிபார்க்கப்பட்டன. உங்கள் பள்ளிப் புத்தகப் பதிப்புடன் ஒப்பிடுங்கள்.',noteOld:'வகுப்பு 9 பயிற்சிகள் முந்தைய பாடநூல் பதிப்பைச் சார்ந்தவை. உங்கள் புத்தக எண்ணிடலைச் சரிபார்க்கவும்.',notePractice:'இது கூடுதல் பயிற்சி; பாடநூல் வினா எண் அல்ல.',lessons:'பாடங்கள்',question:'வினா',practice:'பயிற்சி',reference:'குறிப்பு',step:'படி',of:'இல்'} };
 Object.assign(dictionary.en,{backAllChapters:'Back to all chapters',browse:'Chapters',exploreExercise:'Chapters',chapter:'Chapter',chapters:'chapters',overview:'Chapter overview',planned:'Planned',drafting:'Drafting',review:'In review',published:'Published',existingQuestions:'Existing questions',chapterNotComplete:'Existing questions are available for practice. Their presence does not mean this chapter is complete or reviewed.',contentPlanned:'Full chapter content is planned. Learning sections will appear after writing and review.',noQuestions:'Questions for this chapter are planned.',terminologyPending:'Tamil textbook terminology needs verification.',terminologyVerified:'Tamil textbook terminology verified.',concepts:'Concepts',prerequisites:'Prerequisites',workedExamples:'Worked examples',exercises:'Exercises',quizzes:'Quizzes',unitExercise:'Unit Exercise',chooseLanguage:'Language',closeNavigation:'Close navigation',navigationLabel:'Class, chapter and exercise navigation',searchLabel:'Search chapters and questions',visualMathematics:'VISUAL MATHEMATICS',textbookReferences:'Textbook references',edition:'Edition',locator:'Location in textbook',englishMedium:'English medium',tamilMedium:'Tamil medium',archivedReference:'Archived textbook references; compare with the edition prescribed by your school.',figureLabel:'Open a relevant mathematics diagram',completeSolution:'Solution',workedSolution:'Worked solution',navigateQuestions:'Navigate questions',switchClass:'Switch school class',diagramDialog:'Mathematics diagram',reviewState:'Review state',unreviewed:'Not reviewed',in_review:'In review',approved:'Approved',home:'Home',browse:'Find a topic'});
 Object.assign(dictionary.ta,{backAllChapters:'அனைத்து அத்தியாயங்களுக்கும் திரும்பு',browse:'அத்தியாயங்கள்',exploreExercise:'அத்தியாயங்கள்',chapter:'அத்தியாயம்',chapters:'அத்தியாயங்கள்',overview:'அத்தியாயக் கண்ணோட்டம்',planned:'திட்டமிடப்பட்டுள்ளது',drafting:'எழுதப்படுகிறது',review:'மீளாய்வில் உள்ளது',published:'வெளியிடப்பட்டது',existingQuestions:'ஏற்கெனவே உள்ள வினாக்கள்',chapterNotComplete:'ஏற்கெனவே உள்ள வினாக்களைப் பயிற்சி செய்யலாம். வினாக்கள் இருப்பதால் மட்டும் இந்த அத்தியாயம் முழுமையானது அல்லது மீளாய்வு செய்யப்பட்டது என்று பொருளல்ல.',contentPlanned:'முழு அத்தியாய உள்ளடக்கம் திட்டமிடப்பட்டுள்ளது. கற்றல் பகுதிகள் எழுதப்பட்டு மீளாய்வு செய்யப்பட்டதும் இங்கே இடம்பெறும்.',noQuestions:'இந்த அத்தியாயத்திற்கான வினாக்கள் திட்டமிடப்பட்டுள்ளன.',terminologyPending:'தமிழ்வழிப் பாடநூல் கலைச்சொற்கள் சரிபார்க்கப்பட வேண்டும்.',terminologyVerified:'தமிழ்வழிப் பாடநூல் கலைச்சொற்கள் சரிபார்க்கப்பட்டுள்ளன.',concepts:'கருத்துகள்',prerequisites:'முன்தேவைகள்',workedExamples:'தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்',exercises:'பயிற்சிகள்',quizzes:'குறுவினாத் தேர்வுகள்',unitExercise:'தொகுப்புப் பயிற்சி',chooseLanguage:'மொழி',closeNavigation:'வழிசெலுத்தலை மூடு',navigationLabel:'வகுப்பு, அத்தியாயம் மற்றும் பயிற்சி வழிசெலுத்தல்',searchLabel:'அத்தியாயங்களையும் வினாக்களையும் தேடுக',visualMathematics:'காட்சி வழிக் கணிதம்',textbookReferences:'பாடநூல் குறிப்புகள்',edition:'பதிப்பு',locator:'பாடநூலில் உள்ள இடம்',englishMedium:'ஆங்கிலவழி',tamilMedium:'தமிழ்வழி',archivedReference:'காப்பகப் பாடநூல் குறிப்புகள்; உங்கள் பள்ளி பரிந்துரைக்கும் பதிப்புடன் ஒப்பிடுங்கள்.',figureLabel:'பொருத்தமான கணிதப் படத்தைத் திற',completeSolution:'தீர்வு விளக்கம்',workedSolution:'தீர்வு விளக்கம்',navigateQuestions:'வினாக்களுக்குச் செல்லவும்',switchClass:'வகுப்பை மாற்றவும்',diagramDialog:'கணிதப் படம்',reviewState:'மீளாய்வு நிலை',unreviewed:'மீளாய்வு செய்யப்படவில்லை',in_review:'மீளாய்வில் உள்ளது',approved:'ஏற்கப்பட்டது',home:'முகப்பு',browse:'தலைப்பைத் தேடுக'});
 Object.assign(dictionary.en,{nextShort:'Next',exerciseEnd:'End of exercise',textbookFigure:'2025 Tamil Nadu mathematics textbook figure'});
 Object.assign(dictionary.ta,{nextShort:'அடுத்தது',exerciseEnd:'பயிற்சி முடிந்தது',textbookFigure:'2025 தமிழ்நாடு கணிதப் பாடநூல் படம்'});
 Object.assign(dictionary.en,{
  trySimilar:'Try a similar question', independentPractice:'Independent practice', backToSolution:'Back to the previous solution',
  practicePaper:'Try the question on paper.',
  practiceChoice:'Choose an answer. Use the solution to compare your working.',
  practiceCorrect:'Correct final answer. Compare your steps with the solution.',
  practiceIncorrect:'That answer is incorrect. Try again or reveal a hint.',
  compareSolution:'Compare with solution', practiceSelfCheck:'Compare your steps and final answer with the solution.',
  showPracticeHint:'Show a hint', nextPracticeHint:'Show the next hint', allPracticeHints:'All hints shown',
 });
 Object.assign(dictionary.ta,{
  trySimilar:'இதேபோன்ற வினாவை முயற்சி செய்க', independentPractice:'தனிப்பயிற்சி', backToSolution:'முந்தைய தீர்வுக்குத் திரும்புக',
  practicePaper:'வினாவைத் தாளில் செய்து பாருங்கள்.',
  practiceChoice:'ஒரு விடையைத் தேர்ந்தெடுங்கள். உங்கள் கணக்கீட்டைத் தீர்வுடன் ஒப்பிடுங்கள்.',
  practiceCorrect:'இறுதி விடை சரி. உங்கள் படிகளைத் தீர்வுடன் ஒப்பிடுங்கள்.',
  practiceIncorrect:'இந்த விடை சரியில்லை. மீண்டும் முயற்சி செய்யுங்கள் அல்லது குறிப்பைப் பாருங்கள்.',
  compareSolution:'தீர்வுடன் ஒப்பிடுக', practiceSelfCheck:'உங்கள் படிகளையும் இறுதி விடையையும் தீர்வுடன் ஒப்பிடுங்கள்.',
  showPracticeHint:'குறிப்பைக் காண்க', nextPracticeHint:'அடுத்த குறிப்பைக் காண்க', allPracticeHints:'அனைத்துக் குறிப்புகளும் காட்டப்பட்டன',
 });
 // Keep archived practice records byte-for-byte and localize their displayed labels.
 const questionLabel=item=>tr(item.label)
  .replace(/^Triggle Practice ·/, 'Practice ·')
  .replace(/^Triggle பயிற்சி ·/, 'பயிற்சி ·');
 const ui=k=>dictionary[lang][k]||dictionary.en[k]||k;
 const chapterRelease=window.TriggleStudentRelease;
 const classes=chapterRelease?window.TRIGGLE_CLASSES:window.TrigglePrepareStudentRecords(window);
 // Public student routes are restricted to Grade 10 (Grade 12 is served via g12-preview).
 const publicGrade=g=>Number(g)===10;
 const androidRelease=window.SamacheerAndroidRelease;
 const restrictedRoute=p=>(p.has('class')&&!publicGrade(p.get('class')))||/^g(?:9|1[12])-/.test(p.get('chapter')||'')||/^(?:c(?:9|1[12])|g(?:9|1[12]))-/.test(p.get('question')||'');
 const curriculum=window.TRIGGLE_CURRICULUM;
 if(!curriculum?.grades)throw Error('Missing curriculum metadata');
 const chaptersByGrade=new Map(curriculum.grades.map(row=>{
   const legacy=new Map(),numbers=new Map();
   for(const chapter of row.chapters){
     const number=String(chapter.number);
     if(!numbers.has(number))numbers.set(number,chapter);
     for(const id of chapter.legacyQuestionIds)if(!legacy.has(id))legacy.set(id,chapter);
   }
   return [row.grade,{chapters:row.chapters,legacy,numbers}];
 }));
 const chapterList=()=>chaptersByGrade.get(grade)?.chapters||[];
 const chapterForItem=item=>{
   const lookup=chaptersByGrade.get(grade);
   return lookup?.legacy.get(item.id)||lookup?.numbers.get(String(item.chapter));
 };
 const isGrade9Example=()=>false;
 const isWorkedExample=item=>Number(item?.classNum)===10&&(item?.kind==='textbook-example'||/^\s*Example\b/i.test(item?.label?.en||''));
 const itemsByChapter=new WeakMap();
 const chapterItems=chapter=>{
   if(!itemsByChapter.has(chapter)){
     const ids=new Set([...(chapter.legacyQuestionIds||[]),...(chapter.textbookQuestionIds||[])]);
     itemsByChapter.set(chapter,classes[grade].items.filter(item=>ids.has(item.id)||
       (grade===10&&Number(chapter.number)===1&&String(item.chapter)==='1'&&item.kind==='textbook')||
       (grade===10&&String(item.chapter)===String(chapter.number)&&item.kind==='textbook-example')));
   }
   return itemsByChapter.get(chapter);
 };
 const selectedChapter=()=>homeView||classIndex?null:(chapterOverview||chapterForItem(current));
 const load=(key,other)=>{try{const v=JSON.parse(localStorage.getItem(key));return v===null?other:v}catch{return other}};
 const store=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
 const completed=new Set(load('triggle.learned.v119',[]));
 const lastByGrade=load('triggle.lastByGrade.v119',{});
 let lang='en';try{const saved=new URLSearchParams(location.search).get('lang')||localStorage.getItem('triggle-language');if(saved==='ta'||saved==='"ta"')lang='ta'}catch{}
 const url=new URL(location.href);
 if(restrictedRoute(url.searchParams)){history.replaceState(null,'',location.pathname);url.search='';}
 const requested=Number(url.searchParams.get('class'));
 let grade=publicGrade(requested)&&classes[requested]?requested:10;
 let current=classes[grade].items.find(x=>x.id===url.searchParams.get('question'))||classes[grade].items.find(x=>x.id===lastByGrade[grade])||classes[grade].items[0];
 let chapterOverview=url.searchParams.has('question')?null:chapterList().find(c=>c.id===url.searchParams.get('chapter'))||null;
 let homeView=!url.searchParams.has('class')&&!url.searchParams.has('question')&&!url.searchParams.has('chapter');
 let classIndex=!homeView&&!url.searchParams.has('question')&&!url.searchParams.has('chapter');
 const practicePair=sourceId=>window.TriggleG10IndependentPractice?.[sourceId];
 const practiceItem=id=>classes[grade].items.find(item=>item.id===id&&item.q?.en&&item.q?.ta);
 const practiceFromRoute=params=>{
   const pair=practicePair(params.get('practiceFrom'));
   return pair?.target===params.get('question') && pair.target===current?.id && practiceItem(pair.source) ? pair : null;
 };
 const openPractice=pair=>pair?{pair,hints:0,choice:null,solution:false}:null;
 let practice=openPractice(practiceFromRoute(url.searchParams));
 const validSections=new Set(['concepts','examples','exercises','quizzes','activities','sources']);
 const requestedSection=url.searchParams.get('section');
 let chapterSection=chapterOverview&&validSections.has(requestedSection)&&(requestedSection!=='examples'||grade===9||grade===10)?requestedSection:null;
 let conceptIndex=chapterSection==='concepts'&&/^\d+$/.test(url.searchParams.get('concept')||'')?Number(url.searchParams.get('concept')):null;
 let questionOrigin=null;
 let drawerOpen=false;
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const mobile=matchMedia('(max-width:800px)');
 function esc(str){return String(str??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 const plainMath=value=>Array.isArray(value)?value.map(plainMath).join(''):(value?.fallback??value);
 const grade9Presentation=item=>item.notationSource==='authored'?undefined:window.TriggleG9Math?.get(item);
 const isG9GeometryExercise=item=>item.classNum===9&&item.chapter==='4'&&/^4\.[1-7]$/.test(item.exercise);
 const isG10GeometryExercise=item=>item.classNum===10&&item.chapter==='4'&&['4.1','4.2','4.3','4.4','4.5','4.unit'].includes(item.exercise);
 const isGeometryExercise=item=>isG9GeometryExercise(item)||isG10GeometryExercise(item);
 const englishInTamilReader=text=>lang==='ta'&&/[a-z]{2}/i.test(text)&&!/\p{Script=Tamil}/u.test(text);
 function math(str){
  // Local typesetting: accessible group exponents and no cloud requests.
  const alignCoefficientPowers=grade===10&&String(selectedChapter()?.number)==='2';
  return window.TriggleNotation ? window.TriggleNotation.render(str,{alignCoefficientPowers}) : esc(grade===9?plainMath(str):str);
 }
 function workedMath(value){
  const localized=lang==='ta'&&current.kind!=='practice'
    ? window.TriggleTamilFormulaLabels?.translate(value)??value : value;
  return math(localized);
 }

 const exerciseOrder=new Intl.Collator(undefined,{numeric:true});
 const textbookParts='i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi xvii xviii xix xx'.split(' ');
 const textbookPosition=item=>{
   const match=item.id.match(/-q(\d*)((?:-[a-z]+)*)$/);
   if(!match)return [Number.MAX_SAFE_INTEGER];
   const parts=match[2].split('-').slice(1).map(part=>{
     const roman=textbookParts.indexOf(part);
     return roman<0?100+part.charCodeAt(0):roman+1;
   });
   return [Number(match[1]),...parts];
 };
 const compareTextbookPositions=(first,second)=>{
   const left=textbookPosition(first),right=textbookPosition(second);
   for(let index=0;index<Math.max(left.length,right.length);index++){
     const difference=(left[index]??0)-(right[index]??0);
     if(difference)return difference;
   }
   return 0;
 };
 // The 2025 source batches can append subparts outside their printed order.
 // Use the same sequence for exercise entry, its picker, and Previous/Next.
 const orderedExercises=new WeakMap();
 const textbookExerciseList=chapter=>{
   if(!chapter)return [];
   if(!orderedExercises.has(chapter)){
     const items=window.TriggleChapterHub?.textbookExercises(chapterItems(chapter))||[];
     if(!publicGrade(grade))return items;
     orderedExercises.set(chapter,items.sort((a,b)=>{
       const exercise=exerciseOrder.compare(String(a.exercise||''),String(b.exercise||''));
       return exercise||compareTextbookPositions(a,b);
     }));
   }
   return orderedExercises.get(chapter);
 };
 const orderedExamples=new WeakMap();
 const exampleNumber=item=>{
   const m=String(item?.label?.en||item?.id||'').match(/(\d+)\.(\d+)/)||String(item?.id||'').match(/example-\d+-(\d+)/i);
   return m?Number(m[m.length-1]):Number.MAX_SAFE_INTEGER;
 };
 const textbookExampleList=chapter=>{
   if(!chapter||(grade!==9&&grade!==10))return [];
   if(!orderedExamples.has(chapter)){
     const items=chapterItems(chapter).filter(isWorkedExample);
     orderedExamples.set(chapter,items.sort((a,b)=>exampleNumber(a)-exampleNumber(b)));
   }
   return orderedExamples.get(chapter);
 };
 const catalogueId=item=>item.duplicateOf||item.id;
 const activeList=()=>{
   const chapter=chapterForItem(current);
   if(isWorkedExample(current)){
     const examples=textbookExampleList(chapter);
     if(examples.some(item=>item.id===catalogueId(current)))return examples;
   }
   const exercises=textbookExerciseList(chapter);
   if(exercises.some(item=>item.id===catalogueId(current))){
     // The selected exercise is a self-contained learning path in every grade.
     return exercises.filter(item=>item.exercise===current.exercise);
   }
   // Legacy practice is also kept inside its own exercise when possible.
   const local=classes[grade].items.filter(item=>item.chapter===current.chapter&&item.exercise===current.exercise);
   return local.some(item=>item.id===current.id)?local:classes[grade].items;
 };
 const currentIndex=list=>list.findIndex(i=>i.id===catalogueId(current));
 const sectionForQuestion=item=>isWorkedExample(item)?'examples':'exercises';
 const labelForGroup=(e)=>e.endsWith('.examples')?(lang==='ta'?'எடுத்துக்காட்டுகள்':'Worked examples'):(e.includes('practice')?ui('practice')+' '+e.split('.')[0]:(e.endsWith('.unit')?ui('unitExercise')+' '+e.split('.')[0]:(lang==='ta'?'பயிற்சி ':'Exercise ')+e));
 function updateUrl(replace=false){
  const u=new URL(location.href);
  if(!replace||!chapterOverview||!Number.isInteger(conceptIndex)){
    u.searchParams.delete('explore');
    if(u.hash.startsWith('#idea-'))u.hash='';
  }
  ['class','chapter','question','browse','section','concept','practiceFrom'].forEach(k=>u.searchParams.delete(k));
  if(!homeView){
    u.searchParams.set('class',String(grade));
    if(classIndex)u.searchParams.set('browse','chapters');
    else if(chapterOverview){
      u.searchParams.set('chapter',chapterOverview.id);
      if(chapterSection){u.searchParams.set('section',chapterSection);
        if(chapterSection==='concepts'&&Number.isInteger(conceptIndex))u.searchParams.set('concept',String(conceptIndex));
      }
    }
    else {
      u.searchParams.set('question',current.id);
      if(practice)u.searchParams.set('practiceFrom',practice.pair.source);
    }
  }
  try{history[replace?'replaceState':'pushState']({
    grade,home:homeView,index:classIndex,
    question:!homeView&&!classIndex&&!chapterOverview?current.id:null,
    chapter:chapterOverview?.id||null
  },'',u.pathname+u.search+u.hash)}catch{}
 }
 function remember(){
   if(homeView||classIndex||chapterOverview||practice)return;
   lastByGrade[grade]=current.id;store('triggle.lastByGrade.v119',lastByGrade);
   store('triggle.lastOpened.v1',{grade,questionId:current.id});
 }
 function resetScroll(){
  // Both the workspace and the mobile lesson container can scroll.
  const workspace=document.querySelector('.workspace');
  const content=document.querySelector('.lesson-container');
  if(workspace)workspace.scrollTop=0;
  if(content)content.scrollTop=0;
  // A new question must begin at the first worked step, not the last scroll position.
  const stepsPane=$('stepsRegion'),questionPane=$('questionText');
  if(stepsPane)stepsPane.scrollTop=0;
  if(questionPane)questionPane.scrollTop=0;
  window.scrollTo({top:0,behavior:'instant'});
 }
 function goHome(){
   homeView=true;classIndex=false;chapterOverview=null;chapterSection=null;conceptIndex=null;
   updateUrl();render();closeDrawer();resetScroll();
   $('discoveryView').focus({preventScroll:true});
 }
 function changeGrade(g){
   g=Number(g);if(!publicGrade(g)||!classes[g])return;
   grade=g;homeView=false;classIndex=true;chapterOverview=null;chapterSection=null;conceptIndex=null;questionOrigin=null;
   current=classes[g].items.find(x=>x.id===lastByGrade[g])||classes[g].items[0];
   $('search').value='';updateUrl();render();closeDrawer();resetScroll();
   $('discoveryView').focus({preventScroll:true});
 }
 function selectLesson(item,pair=null){
   if(chapterRelease?.open(grade,{question:item.id,practiceFrom:pair?.source}))return;
   const wasQuestion=!homeView&&!classIndex&&!chapterOverview;
   if(wasQuestion&&item.id===current.id&&!practice&&!pair){closeDrawer();return;}
   if(chapterOverview)questionOrigin={grade,chapterId:chapterOverview.id,section:chapterSection};
   else if(!wasQuestion)questionOrigin=null;
   homeView=false;classIndex=false;chapterOverview=null;chapterSection=null;conceptIndex=null;current=item;
   practice=openPractice(pair);
   updateUrl();remember();render();closeDrawer();resetScroll();
   $('lessonCard').focus({preventScroll:true});
 }
 // Every chapter's Exercises card opens the exercise-number index first.
 // Choosing a numbered exercise begins at its first available question.
 function selectChapter(chapter){
   if(chapterRelease?.open(grade,{chapter:chapter.id}))return;
   homeView=false;classIndex=false;chapterOverview=chapter;chapterSection=null;conceptIndex=null;
   questionOrigin=null;
   updateUrl();render();closeDrawer();resetScroll();
   $('chapterOverview').focus({preventScroll:true});
 }
 function openChapterSection(section,chapter=chapterOverview,concept=null){
   if(!chapter||(!validSections.has(section)&&section!==null)||(section==='examples'&&grade!==9&&grade!==10))return;
   if(chapterRelease?.open(grade,{chapter:chapter.id,section,concept}))return;
   homeView=false;classIndex=false;chapterOverview=chapter;
   chapterSection=section;conceptIndex=Number.isInteger(concept)?concept:null;
   updateUrl();render();closeDrawer();resetScroll();
   $('chapterOverview').focus({preventScroll:true});
 }
 function openChapterFor(g,chapter){
   if(!publicGrade(g)||!classes[g])return;
   grade=g;current=classes[g].items.find(x=>x.id===lastByGrade[g])||classes[g].items[0];
   selectChapter(chapter);
 }
 function navMove(delta){if(homeView||classIndex||chapterOverview)return;const list=activeList(),i=currentIndex(list)+(current.duplicateOf&&delta<0?0:delta);if(i<0||i>=list.length)return;selectLesson(list[i])}

 let breadcrumbView;
 const pilotBar=document.querySelector('.appbar'),pilotCrumb=$('crumb'),pilotCrumbParent=pilotCrumb.parentElement;
 const pilotHome=$('homeBtn'),pilotHomeParent=pilotHome.parentElement;
 let pilotLastY=0,pilotGestureUntil=0;
 const pilotGesture=()=>{pilotGestureUntil=performance.now()+900;};
 window.addEventListener('wheel',pilotGesture,{passive:true,capture:true});
 window.addEventListener('touchmove',pilotGesture,{passive:true,capture:true});
 window.addEventListener('keydown',e=>{if(['PageUp','PageDown','Home','End'].includes(e.key))pilotGesture();});
 function pilotScroll(event){
   if(!document.body.classList.contains('g9-ch1-zen'))return;
   const target=event.target;
   if(target!==document&&target!==window&&target!==document.querySelector('.workspace')&&target!==document.querySelector('.lesson-container'))return;
   const y=target===document||target===window?window.scrollY:target.scrollTop;
   if(y<12||y<pilotLastY-4)pilotBar.classList.remove('pilot-bar-hidden');
   else if(performance.now()<pilotGestureUntil&&y>56&&y>pilotLastY+6&&!pilotBar.contains(document.activeElement)&&!$('pathDialog').open)pilotBar.classList.add('pilot-bar-hidden');
   if(Math.abs(y-pilotLastY)>4||y<12)pilotLastY=y;
 }
 window.addEventListener('scroll',pilotScroll,{capture:true,passive:true});
 pilotBar.addEventListener('focusin',()=>pilotBar.classList.remove('pilot-bar-hidden'));
 function pilotNavigation(active){
   document.body.classList.toggle('g9-ch1-zen',active);
   if(active){if(pilotHome.parentElement!==pilotBar)pilotBar.prepend(pilotHome);}
   else if(pilotHome.parentElement!==pilotHomeParent)pilotHomeParent.prepend(pilotHome);
   // Preserve the existing reader context row and its keyboard/touch controls.
   if(pilotCrumb.parentElement!==pilotCrumbParent)pilotCrumbParent.prepend(pilotCrumb);
   pilotBar.classList.remove('pilot-bar-hidden');pilotLastY=0;pilotGestureUntil=0;
 }
 function pilotPresentation(){
   if(grade!==9||String(current?.chapter)!=='1'||practice||!document.body.classList.contains('g9-ch1-zen'))return null;
   return window.TriggleZen?.resolve(window.TriggleG9Ch1ZenPresentation,grade,current,lang);
 }
 function pilotQuestion(questionMath){
   const active=document.body.classList.contains('g9-ch1-zen')&&!practice;
   document.getElementById('pilotOriginalQuestion')?.remove();
   if(!active)return;
   const details=window.TriggleZen?.originalQuestion(current.q?.[lang],questionMath?.[lang],lang,math);
   if(!details)return;
   details.id='pilotOriginalQuestion';
   $('questionText').after(details);
 }
 function renderBreadcrumb(chapter,exerciseIndex=null){
   const pilot=document.body.classList.contains('g9-ch1-zen');
    const view=JSON.stringify([grade,lang,chapterOverview?.id,tr(chapter),current?.exercise,exerciseIndex?.id,pilot]);
   if(breadcrumbView===view)return;
   breadcrumbView=view;
   const nav=$('crumb');nav.replaceChildren();
   const choices=[{text:ui('class')+' '+grade,type:'class'}];
   // On chapter menus, the main heading already names the chapter.
   // Keep Class as a visible, usable switcher without repeating that title.
   if(!chapterOverview){choices.push({text:pilot?(lang==='ta'?'அத். 1':'Ch. 1'):tr(chapter),type:'chapter'});choices.push({text:labelForGroup(current.exercise),type:'exercise'});}
   choices.forEach((c,i)=>{
     if(i){const sep=document.createElement('span');sep.className='crumb-sep';sep.innerHTML=window.TriggleGlyph.icon('chevron');sep.setAttribute('aria-hidden','true');nav.append(sep)}
     const b=document.createElement('button');b.type='button';b.className='crumb-link';
     const label=document.createElement('span');label.className='ver-crumb-label';label.textContent=c.text;
     if(c.type==='exercise')label.id='questionLabel';
     const chevron=document.createElement('span');chevron.innerHTML=window.TriggleGlyph.icon('down');chevron.setAttribute('aria-hidden','true');
     b.append(label,chevron);
     b.title=c.type==='chapter'
       ?c.text+' · '+(lang==='ta'?'அத்தியாயத்தைத் தேர்வு செய்க':'Choose a chapter')
       :(lang==='ta'?'தேர்வு':'Choose')+' '+c.text;
     if(c.type==='exercise'&&exerciseIndex){
       b.id='exerciseIndexLink';
       if(isWorkedExample(current)){
         b.title=c.text+' · '+(lang==='ta'?'எடுத்துக்காட்டுகளின் பட்டியல்':'Worked examples list');
         b.onclick=()=>openChapterSection('examples',exerciseIndex);
       }else{
         b.title=c.text+' · '+(lang==='ta'?'பயிற்சிகளின் பட்டியல்':'Exercise list');
         b.onclick=()=>openChapterSection('exercises',exerciseIndex);
       }
     }else{
       b.setAttribute('aria-haspopup','dialog');
       b.setAttribute('aria-controls','pathDialog');
       b.onclick=()=>openPath(c.type,b);
     }
     b.setAttribute('aria-label',b.title);
     nav.append(b)
   });
 }
 function difficultyLabel(level){
  const labels=lang==='ta'?
    {easy:'எளிது',medium:'நடுத்தரம்',difficult:'கடினம்',hard:'கடினம்'}:
    {easy:'Easy',medium:'Medium',difficult:document.body.classList.contains('g9-ch1-zen')?'Hard':'Difficult',hard:'Hard'};
  return labels[level]||'';
 }
 function openPath(type,trigger){
   const dialog=$('pathDialog'),list=$('pathOptions');
   const names={en:{class:'Class',chapter:'Chapters',exercise:'Exercises',question:'Questions'},ta:{class:'வகுப்பு',chapter:'அத்தியாயங்கள்',exercise:'பயிற்சிகள்',question:'வினாக்கள்'}};
   $('pathTitle').textContent=names[lang][type];
   const options=[];
   const chapterPicker=type==='chapter';
   if(type==='class'){
     [10].forEach(g=>options.push({title:ui('class')+' '+g,meta:classes[g].items.length+' '+ui('lessons'),active:g===grade,choose:()=>changeGrade(g)}));
   }else if(chapterPicker){
     const selectedId=selectedChapter()?.id;
     for(const c of chapterList()){
       const count=textbookExerciseList(c).length;
       const meta=lang==='ta'
         ? (count ? count+' '+(count===1?'வினா':'வினாக்கள்') : 'பயிற்சி வினாக்கள் இன்னும் இல்லை')
         : (count ? count+' '+(count===1?'question':'questions') : 'No exercise questions yet');
       options.push({number:String(c.number).padStart(2,'0'),title:tr(c.title),meta,active:c.id===selectedId,choose:()=>selectChapter(c)});
     }
   }else if(type==='question'){
     activeList().forEach(item=>options.push({
       item,title:questionLabel(item),meta:tr(item.title),active:item.id===catalogueId(current),choose:()=>selectLesson(item)
     }));
   }else{
     const chapter=chapterForItem(current);
     const navigable=chapter?textbookExerciseList(chapter):activeList();
     const group=new Map();navigable.forEach(i=>{const k=i.exercise;if(!group.has(k))group.set(k,{key:k,count:0,first:i});group.get(k).count++});
     [...group.values()].forEach(g=>options.push({title:labelForGroup(g.key),meta:g.count+' '+ui('lessons'),active:g.key===current.exercise,choose:()=>selectLesson(g.first)}));
     navigable.filter(i=>i.exercise===current.exercise).forEach(item=>options.push({title:questionLabel(item)+' · '+tr(item.title),meta:labelForGroup(item.exercise),active:item.id===current.id,choose:()=>selectLesson(item)}));
   }
   const choices=document.createDocumentFragment();
   for(const option of options){
     const button=document.createElement('button');
     button.type='button';
     button.className='path-option'+(option.active?' selected':'');
     const mark='<span class="path-option-mark" aria-hidden="true">'+window.TriggleGlyph.icon(option.active?'check':'chevron')+'</span>';
     const copy='<span class="path-option-copy"><strong>'+esc(option.title)+'</strong><small>'+esc(option.meta)+'</small></span>';
     button.innerHTML=chapterPicker
       ? '<span class="path-option-symbols"><span class="path-number">'+esc(option.number)+'</span>'+(option.active?mark:'')+'</span>'+copy
       : copy+mark;
     if(option.item){
       const icon=document.createElement('span');
       icon.className='path-topic';
       icon.setAttribute('aria-hidden','true');
       icon.innerHTML=window.TriggleGlyph.chapter(chapterForItem(option.item)?.id);
       button.prepend(icon);
       const level=window.TriggleDifficulty?.get(option.item)?.level;
       if(level){
         const difficulty=document.createElement('span');
         difficulty.className='g12-difficulty';
         difficulty.dataset.level=level;
         difficulty.textContent=difficultyLabel(level);
         if(difficulty.textContent)button.querySelector('.path-option-copy').append(difficulty);
       }
     }
     if(option.active&&type!=='exercise')button.setAttribute('aria-current','true');
     button.autofocus=option.active&&type==='question';
     button.onclick=()=>{dialog.close();option.choose()};
     choices.append(button);
   }
   list.replaceChildren(choices);
   dialog.classList.toggle('is-chapter-picker',chapterPicker);
   dialog.classList.toggle('is-question-picker',type==='question');
   const hint=$('pathHint');
   hint.hidden=!chapterPicker;
   if(chapterPicker){
     hint.textContent=ui('class')+' '+grade;
     dialog.setAttribute('aria-describedby',hint.id);
   }else{
     dialog.removeAttribute('aria-describedby');
   }
   list.scrollTop=0;
   // Native dialog dismissal restores the opener, including after a touch tap.
   trigger.focus({preventScroll:true});
   dialog.showModal();
 }
 function renderGrades(){const data=[{num:10,icon:'◈'}];
  for(const type of ['side','dock']){
   const where=$(type==='side'?'sideClasses':'classDock');where.replaceChildren();
   for(const g of data){const b=document.createElement('button');b.type='button';b.className=type==='side'?'side-grade':'dock-grade';b.classList.toggle('active',!homeView&&grade===g.num);b.setAttribute('aria-pressed',String(!homeView&&grade===g.num));b.setAttribute('aria-label',ui('class')+' '+g.num);b.innerHTML=type==='side'?'<span>'+ui('class')+'</span><b>'+g.num+'</b>':'<strong>'+g.num+'</strong><span>'+ui('class')+'</span>';b.addEventListener('click',()=>changeGrade(g.num));where.append(b);}
  }
 }
 const expanded=new Set();
 let sidebarView;
 function renderList(){
   const query=$('search').value.trim().toLocaleLowerCase();
   if(query&&chapterRelease&&!chapterRelease.searchReady(grade))return;
   $('sidebarSearchStatus').hidden=true;
   const chapterId=selectedChapter()?.id||'';
   const view=JSON.stringify([grade,lang,chapterId,chapterOverview?.id,chapterSection,query]);
   if(sidebarView===view)return;
   const container=$('exerciseList');container.replaceChildren();
   const menuNames=lang==='ta'
     ?{concepts:'கருத்துகள்',examples:'தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்',exercises:'பயிற்சிகள்',quizzes:'சிறு தேர்வுகள்',activities:'சிந்தனை மூலை, செயல்பாடுகள்'}
     :{concepts:'Concepts',examples:'Worked Examples',exercises:'Exercises',quizzes:'Quizzes',activities:'Thinking Corner & Activities'};
   const matches=item=>[item.label?.en,item.label?.ta,item.title?.en,item.title?.ta,item.q?.en,item.q?.ta,item.topic?.en,item.topic?.ta,item.exercise].join(' ').toLocaleLowerCase().includes(query);
   let visible=0;
   for(const chapter of chapterList()){
     const all=chapterItems(chapter);
     const visibleExercises=window.TriggleChapterHub?.textbookExercises?window.TriggleChapterHub.textbookExercises(all):all;
     const visibleExamples=(grade===9||grade===10)?textbookExampleList(chapter):[];
     const searchable=(grade===9||grade===10)?[...visibleExamples,...visibleExercises]:visibleExercises;
     const hit=!!query&&[chapter.title.en,chapter.title.ta,String(chapter.number)].join(' ').toLocaleLowerCase().includes(query);
     const found=query&&!hit?searchable.filter(matches):searchable;
     if(query&&!hit&&!found.length)continue;
     visible++;
     const section=document.createElement('section');section.className='curriculum-chapter';
     const selected=chapterId===chapter.id;
     const button=document.createElement('button');button.type='button';button.className='chapter-link';
     button.dataset.chapterId=chapter.id;button.classList.toggle('active',selected);
     button.setAttribute('aria-current',selected?'true':'false');
     const title=document.createElement('strong');title.textContent=ui('chapter')+' '+chapter.number+' · '+tr(chapter.title);
     const meta=document.createElement('small');
     const interactiveStages=window.TriggleChapterHub?.grade9Stages?.(chapter.id)??(chapter.id==='g9-ch1'?window.TRIGGLE_SET_PATH?.stages:
       chapter.id==='g9-ch2'?window.TRIGGLE_REAL_PATH?.stages:
       chapter.id==='g9-ch9'?window.TRIGGLE_PROB_PATH?.stages:
       chapter.id==='g10-ch2'?window.TRIGGLE_G10_CH2_PATH?.stages:
       chapter.id==='g10-ch3'?window.TRIGGLE_G10_CH3_PATH?.stages:
       chapter.id==='g10-ch4'?window.TRIGGLE_G10_CH4_PATH?.stages:
       chapter.id==='g10-ch5'?window.TRIGGLE_G10_CH5_PATH?.stages:
       chapter.id==='g10-ch6'?window.TRIGGLE_G10_CH6_PATH?.stages:
       chapter.id==='g10-ch7'?window.TRIGGLE_G10_CH7_PATH?.stages:
       chapter.id==='g10-ch8'?window.TRIGGLE_G10_CH8_PATH?.stages:
       chapter.id==='g12-ch1'&&lang==='en'?window.TriggleMatrixConcepts?.scenes:
       null);
     const interactiveCount=chapterRelease?.conceptCounts[chapter.id]??(Array.isArray(interactiveStages)?interactiveStages.length:0);
     const practiceCount=visibleExercises.length;
     const grade9Journey=chapter.id==='g9-ch1'||chapter.id==='g9-ch2'||chapter.id==='g9-ch9';
     const questionCount=lang==='ta'?practiceCount+' வினாக்கள்':practiceCount+(practiceCount===1?' question':' questions');
     const conceptCount=lang==='ta'?interactiveCount+' கருத்துகள்':interactiveCount+(interactiveCount===1?' concept':' concepts');
     meta.textContent=interactiveCount?conceptCount+' · '+questionCount:questionCount;
     button.append(title,meta);button.onclick=()=>selectChapter(chapter);section.append(button);
     if(selected&&!query){
       const quick=document.createElement('div');quick.className='sidebar-chapter-sections';
       const sections=(grade===9||grade===10)&&visibleExamples.length?['concepts','examples','exercises']:['concepts','exercises'];
       if(grade===9||!window.TriggleChapterHub?.conceptChecksOnly?.(chapter.id))sections.push('quizzes');
       if(window.TRIGGLE_TEXTBOOK_TASKS?.[chapter.id]?.length)sections.push('activities');
       for(const key of sections){
         const direct=document.createElement('button');direct.type='button';direct.dataset.section=key;
         direct.textContent=grade===9&&key==='quizzes'?(lang==='ta'?'பலவுள் தெரிவுப் பயிற்சி':'MCQ Practice'):menuNames[key]+(grade9Journey&&key==='exercises'?' ('+practiceCount+')':'');
         direct.classList.toggle('active',chapterOverview?.id===chapter.id&&chapterSection===key);
         direct.addEventListener('click',()=>openChapterSection(key,chapter));
         quick.append(direct);
         if(key==='concepts'&&[9,10].includes(grade)){
           const revision=document.createElement('a');
           revision.className='revision-entry';
           revision.href='./revision/index.html?grade='+grade+'&chapter='+chapter.number+'&lang='+lang;
           revision.textContent=lang==='ta'?'சூத்திரங்களும் மீள்பார்வையும்':'Formulas & Revision';
           quick.append(revision);
         }
       }
       section.append(quick);
     }
     if(query){
       const result=hit?searchable:found;
       const wrap=document.createElement('div');wrap.className='sidebar-search-results';
       for(const item of result.slice(0,40)){
         const b=document.createElement('button');b.type='button';b.className='exercise-question';
         b.dataset.questionId=item.id;b.textContent=questionLabel(item)+' · '+tr(item.title);
         b.addEventListener('click',()=>selectLesson(item));wrap.append(b);
       }
       section.append(wrap);
     }
     container.append(section);
   }
   $('sideCount').textContent=visible+' '+ui('chapters');
   if(!visible){const msg=document.createElement('p');msg.className='empty-search';msg.textContent=ui('empty');container.append(msg);}
   sidebarView=view;
 }

 function searchSidebar(){
   if(!chapterRelease||!$('search').value.trim()||chapterRelease.searchReady(grade)){
     renderList();
     return;
   }
   const requestedGrade=grade;
   const status=$('sidebarSearchStatus');
   status.textContent=lang==='ta'?'தேடல் ஏற்றப்படுகிறது…':'Loading search…';
   status.hidden=false;
   chapterRelease.loadSearch(requestedGrade,classes[requestedGrade].items).then(()=>{
     if(grade===requestedGrade)renderList();
   },()=>{
     if(grade===requestedGrade&&$('search').value.trim())status.textContent=lang==='ta'
       ?'தேடலை ஏற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'
       :'Search could not load. Edit your search to try again.';
   });
 }

 function renderOverview(chapter){
  const container=$('chapterOverview');container.replaceChildren();
  if(window.TriggleChapterHub){
    window.TriggleChapterHub.mount(container,{
      chapter,grade,lang,section:chapterSection,questions:chapterItems(chapter),
      sources:curriculum.sources||[],initialConcept:conceptIndex,
      onConcept:(index,replace)=>{conceptIndex=index;updateUrl(replace);},
      onSection:(key)=>openChapterSection(key,chapter),
      orderedExercises:textbookExerciseList(chapter),
      orderedExamples:(grade===9||grade===10)?textbookExampleList(chapter):[],
      onQuestion:selectLesson,onClass:()=>changeGrade(grade),onHome:goHome,onPickChapter:trigger=>openPath('chapter',trigger)
    });
    return;
  }
  const top=document.createElement('div');top.className='chapter-overview-top';
  const eyebrow=document.createElement('p');eyebrow.className='eyebrow';eyebrow.textContent=ui('overview')+' · '+ui('chapter')+' '+chapter.number;
  const heading=document.createElement('h2');heading.id='chapterOverviewTitle';heading.textContent=tr(chapter.title);
  const status=document.createElement('span');status.className='chapter-status';status.dataset.status=chapter.status;status.textContent=ui(chapter.status);top.append(eyebrow,heading,status);
  if(chapter.id==='g9-ch1'){
    const pilot=document.createElement('span');pilot.className='sp2-pilot-note';
    pilot.textContent=lang==='ta'?'7 சிறு பாடங்கள் செயல்பாட்டில்':'7 interactive mini-lessons live';
    top.append(pilot);
  }
  container.append(top);
  const fast=document.createElement('nav');
  fast.className='chapter-fastnav';
  fast.setAttribute('aria-label',lang==='ta'?'அத்தியாயத்திற்குள் நேராகச் செல்ல':'Jump within this chapter');
  const jump=document.createElement('select');
  jump.id='chapterJumpSelect';
  jump.setAttribute('aria-label',lang==='ta'?'கருத்து, பயிற்சி அல்லது வினாவிற்குச் செல்ல':'Go directly to a concept, exercise or question');
  const addJump=(parent,value,title)=>{
    const opt=document.createElement('option');opt.value=value;opt.textContent=title;parent.append(opt);
  };
  addJump(jump,'',lang==='ta'?'செல்ல வேண்டிய பகுதியைத் தேர்ந்தெடுக்கவும்…':'Choose where to go…');
  if(chapter.id==='g9-ch1'){
    const group=document.createElement('optgroup');group.label=lang==='ta'?'சிறு பாடங்கள்':'Learning concepts';
    (window.TRIGGLE_SET_PATH?.stages||[]).forEach((stage,i)=>addJump(group,'concept:'+i,(i+1)+'. '+(window.TriggleSetJourney?.displayTitle(stage,lang)||tr(stage.title))));
    addJump(group,'lab',lang==='ta'?'வென் பட ஆய்வகம்':'Interactive Venn lab');
    jump.append(group);
  }
  const jumpQuestions=chapterItems(chapter);
  if(jumpQuestions.length){
    const group=document.createElement('optgroup');group.label=lang==='ta'?'பயிற்சி வினாக்கள்':'Exercise questions';
    jumpQuestions.forEach(item=>addJump(group,'question:'+item.id,questionLabel(item)+' · '+tr(item.title)));
    jump.append(group);
  }
  const more=document.createElement('optgroup');
  more.label=lang==='ta'?'மேலும் பகுதிகள்':'Other sections';
  addJump(more,'sections',lang==='ta'?'அத்தியாயப் பகுதிகளின் நிலை':'Chapter learning sections');
  addJump(more,'references',lang==='ta'?'பாடநூல் குறிப்புகள்':'Textbook references');
  jump.append(more);
  jump.addEventListener('change',()=>{
    const key=jump.value;jump.value='';
    if(!key)return;
    if(key.startsWith('question:')){
      const item=jumpQuestions.find(x=>x.id===key.slice(9));
      if(item)selectLesson(item);
      return;
    }
    let target=null;
    if(key.startsWith('concept:')){
      const idx=Number(key.slice(8));
      const button=container.querySelector('.sp2-nav [data-index="'+idx+'"]');
      if(button){button.click();target=container.querySelector('.sp2-journey');}
    }else if(key==='lab')target=container.querySelector('.p2-lab');
    else if(key==='sections')target=container.querySelector('#chapterSections');
    else if(key==='references')target=container.querySelector('#chapterReferences');
    if(target){
      target.setAttribute('tabindex','-1');
      target.scrollIntoView({block:'start',behavior:'instant'});
      target.focus({preventScroll:true});
    }
  });
  fast.append(jump);container.append(fast);
  const note=document.createElement('p');note.textContent=ui('contentPlanned');container.append(note);
  if(chapter.id==='g9-ch1' && window.TriggleSetJourney){
    window.TriggleSetJourney.mount(container,chapter,lang);
  }
  if(chapter.id==='g9-ch1' && window.TriggleLab){
    note.textContent=lang==='ta'
      ? 'ஏழு சிறு பாடங்களும் வென் ஆய்வகமும் கீழே உள்ளன. முழு அத்தியாயப் பயிற்சிகள் இன்னும் உருவாக்கப்படுகின்றன.'
      : 'Seven interactive mini-lessons and a Venn lab are now available below. Complete chapter exercises are still being developed.';
    window.TriggleLab.mount(container,chapter,lang);
  }
  if(chapter.terminology?.ta!=='verified'){const terminology=document.createElement('p');terminology.className='terminology-note';terminology.textContent=ui('terminologyPending');container.append(terminology)}
  const sections=document.createElement('ul');sections.className='chapter-sections';sections.id='chapterSections';
  for(const key of ['concepts','prerequisites','exercises','quizzes']){const row=document.createElement('li');const label=document.createElement('span');label.textContent=ui(key);const state=document.createElement('small');state.textContent=ui('planned');
    if(chapter.id==='g9-ch1'&&(key==='concepts'||key==='quizzes')){
      state.textContent=lang==='ta'?'முன்னோட்டம் உள்ளது':'Pilot available';
    }
    row.append(label,state);sections.append(row)}container.append(sections);
  const review=document.createElement('p');review.className='chapter-review';review.textContent=ui('reviewState')+': '+ui(chapter.review?.state||'unreviewed');if(chapter.review?.notes)review.textContent+=' · '+tr(chapter.review.notes);container.append(review);
  const title=document.createElement('h3');title.textContent=ui('existingQuestions');title.id='chapterQuestions';container.append(title);
  const explanation=document.createElement('p');explanation.className='chapter-coverage-note';explanation.textContent=ui('chapterNotComplete');container.append(explanation);
  const questions=chapterItems(chapter);
  if(questions.length){const list=document.createElement('div');list.className='chapter-question-links';for(const item of questions){const button=document.createElement('button');button.type='button';button.dataset.questionId=item.id;button.textContent=questionLabel(item)+' · '+tr(item.title);button.onclick=()=>selectLesson(item);list.append(button)}container.append(list)}
  else{const empty=document.createElement('p');empty.textContent=ui('noQuestions');container.append(empty)}
  const references=document.createElement('section');references.className='chapter-references';references.id='chapterReferences';
  const sourceHeading=document.createElement('h3');sourceHeading.textContent=ui('textbookReferences');references.append(sourceHeading);
  const archiveNote=document.createElement('p');archiveNote.textContent=ui('archivedReference');references.append(archiveNote);
  for(const ref of chapter.sourceRefs||[]){const source=curriculum.sources?.find(s=>s.id===ref.sourceId);if(!source)continue;const entry=document.createElement('div');entry.className='chapter-reference';
   const name=document.createElement('a'),bookTitle=document.createElement('span');bookTitle.lang=/[\u0B80-\u0BFF]/.test(source.title)?'ta':'en';bookTitle.textContent=source.title;name.append(bookTitle,document.createTextNode(' · '+ui(source.medium==='ta'?'tamilMedium':'englishMedium')));if(/^https?:\/\//.test(source.url)){name.href=source.url;name.target='_blank';name.rel='noopener noreferrer'}entry.append(name);
   const detail=document.createElement('p'),edition=document.createElement('span'),locator=document.createElement('span');edition.lang='en';edition.textContent=source.edition;locator.lang='en';locator.textContent=ref.locator;detail.append(document.createTextNode(ui('edition')+': '),edition,document.createTextNode(' · '+ui('locator')+': '),locator);entry.append(detail);references.append(entry)
  }container.append(references);
 }
 function buildStep(s,index,workingOverride){
  s={...s,...grade9Presentation(current)?.steps[index]};
  const chapter1Math=window.TriggleChapter1Math?.getStep?.(current,index);
  if(chapter1Math)s={...s,math:chapter1Math};
  if(!s.math&&!isGeometryExercise(current)){
   const remainingMath=window.TriggleG10RemainingMath?.getStep?.(current,index)||window.TriggleG10Ch2FractionMath?.getStep?.(current,index);
   if(remainingMath)s={...s,math:remainingMath};
  }
  if(workingOverride){
   const reasonMath=grade===9&&workingOverride.reasonMath?{...s.reasonMath,...workingOverride.reasonMath}:null;
   s={...s,...workingOverride};
   if(reasonMath)s.reasonMath=reasonMath;
  }
  const li=document.createElement('li');li.className='worked-step';
  const number=document.createElement('span');number.className='step-circle';number.textContent=index+1;
  const body=document.createElement('div');const reason=document.createElement('div');reason.className='step-reason';
  if(s.reasonMath)reason.innerHTML=math(s.reasonMath[lang]||s[lang]||s.reasonMath.en);else reason.textContent=tr(s);
  if(englishInTamilReader(tr(s))&&!(grade===9&&s.reasonMath?.ta))reason.lang='en';
  const equation=document.createElement('div');equation.className='step-equation';
  const fragments=String(s.eq||'').split(/\s+;\s+/);
  const stepMath=lang==='ta'&&s.mathTa?s.mathTa:s.math;
  if(stepMath){equation.classList.add('structured-equation');equation.innerHTML=workedMath(stepMath);}
  else if(fragments.length>1&&fragments.length<=8){equation.classList.add('step-equation-group');equation.innerHTML=fragments.map(x=>'<span class="math-part">'+workedMath(x)+'</span>').join('');}
  else equation.innerHTML=workedMath(s.eq);
  body.append(reason,equation);li.append(number,body);return li;
 }

 function grade9ExampleStep(step,index,workingOverride){
  return buildStep({
   ...step,
   en:step.en.replace(/^(?:Quick Solution Plan:|Understand Deeply [—–-])\s*/, ''),
   ta:step.ta.replace(/^(?:விரைவுத் தீர்வு:|ஆழமாகப் புரிந்துகொள்ளுங்கள் [—–-])\s*/, '')
  },index,workingOverride);
 }

 function appendFinalStep(steps,answerLanguageText=tr(lang==='ta'&&current.answerTa?current.answerTa:current.answer)){
  // Show the answer once after all worked calculations, not in a separate card.
  const answer=$('answerText');
  if(!answer.textContent.trim())return;
  const li=document.createElement('li');li.className='worked-step final-answer-step';
  li.setAttribute('aria-label',ui('finalAnswer'));
  const number=document.createElement('span');number.className='step-circle';
  number.textContent=document.body.classList.contains('zen-reader')?'✓':'∴';number.setAttribute('aria-hidden','true');
  const body=document.createElement('div');body.className='final-answer-content';
  const title=document.createElement('strong');title.className='final-answer-label';
  title.textContent=document.body.classList.contains('zen-reader')?(lang==='ta'?'விடை':'Answer'):ui('finalAnswer');
  const result=document.createElement('div');result.className='final-answer-value';
  if(englishInTamilReader(answerLanguageText))result.lang='en';
  result.classList.toggle('answer-grid',answer.classList.contains('answer-grid'));
  result.classList.toggle('answer-grid-many',answer.classList.contains('answer-grid-many'));
  result.innerHTML=answer.innerHTML;
  body.append(title,result);li.append(number,body);steps.append(li);
 }
 const prepareLessonMath=()=>{
  const lesson=$('lessonCard');
  if(!lesson.hidden)window.TriggleNotation?.prepare?.(lesson);
 };
 $('workedExampleDeep').addEventListener('toggle',prepareLessonMath);
 // A Grade 9 reflow may replace KaTeX glyph boxes. Defer those writes
 // until after ResizeObserver delivery, especially on WebKit.
 let mathFrame;
 const lessonMathObserver=typeof ResizeObserver==='function'?new ResizeObserver(()=>{
   if(grade!==9)return prepareLessonMath();
   if(!mathFrame)mathFrame=requestAnimationFrame(()=>{
     mathFrame=null;
     if(grade===9)prepareLessonMath();
   });
 }):null;
 function renderSteps(authored){
  lessonMathObserver?.disconnect();
  const socrates = window.TriggleG10Socrates;
  socrates?.clear($('stepsRegion'), $('stepsList'));
  const socratesRecord = socrates?.recordFor(grade, current) ||
    (document.body.classList.contains('zen-reader') && current.steps?.length
      ? {stages:current.steps.map((_,index)=>({indexes:[index]})), unmarked:true}
      : null);
  $('lessonCard').classList.toggle('twd-lesson',!!authored);
  $('lessonCard').classList.toggle('g10-worked-example-lesson',isWorkedExample(current));
  $('questionText').classList.toggle('twd-question',!!authored);
  $('answerText').classList.toggle('twd-answer',!!authored);
  $('answerBox').hidden=true;
  const grade9Example=isGrade9Example(current)&&!socratesRecord;
  const deep=$('workedExampleDeep');
  const detailRows=$('workedExampleDeepSteps');
  deep.hidden=!grade9Example;
  detailRows.replaceChildren();
  if(grade9Example&&deep.dataset.example!==current.id){
   deep.dataset.example=current.id;
   deep.open=false;
  }
  const solutionHeading=$('solutionHeading');
  solutionHeading.textContent=grade9Example?(lang==='ta'?'சுருக்கமான தீர்வு':'Quick Solution'):ui('stepByStep');
  if(grade9Example){
   solutionHeading.setAttribute('role','heading');
   solutionHeading.setAttribute('aria-level','2');
  }else{
   solutionHeading.removeAttribute('role');
   solutionHeading.removeAttribute('aria-level');
  }
  $('stepCount').hidden=grade9Example;
  if(authored){
   // Each subquestion already has its worked answer in sequence. Do not duplicate it.
   $('stepsList').innerHTML=authored.steps;
   $('answerText').classList.remove('answer-grid','answer-grid-many');
   $('answerText').replaceChildren();
   $('stepCount').textContent=lang==='ta'?current.steps.length+' பகுதிகள்':current.steps.length+' parts';
   $('lessonCard').classList.toggle('many-steps',true);
   return;
  }
  const all=current.steps||[];const rows=document.createDocumentFragment();
  // TRACE teaching bridge: begin with meaning, without changing textbook
  // exercise data, authored steps or strict mathematical source checksums.
  const teacherBridge=window.TriggleG10Ch2Bridge?.get?.(current,lang);
  if(teacherBridge){
   const intro=document.createElement('li');intro.className='g10ch2-teaching-bridge';
   const title=document.createElement('strong');title.textContent=teacherBridge.title;
   const p=document.createElement('p');p.textContent=teacherBridge.explain;
   const formula=document.createElement('div');formula.className='g10ch2-bridge-math';
   formula.innerHTML=math(teacherBridge.math);
   intro.append(title,p,formula);rows.append(intro);
  }
  if(!grade9Example&&!socratesRecord)all.forEach((s,i)=>rows.append(buildStep(s,i)));
  if(grade9Example)all.forEach((step,index)=>{
   const deepStep=step.en.startsWith('Understand Deeply');
   (deepStep?detailRows:rows).append(grade9ExampleStep(step,index));
  });
  const localizedAnswer=tr(lang==='ta'&&current.answerTa?current.answerTa:current.answer)||'';const parts=String(localizedAnswer).split(/\s+;\s+/);
  const grade9Answer=grade9Presentation(current)?.answerMath;
  const possibleAnswerMath=socratesRecord?.answerMath||(grade===9&&current.answerMath?.[lang])||
    (grade9Answer?.[lang]||grade9Answer?.en||grade9Answer)||current.answerMath||window.TriggleChapter1Math?.getAnswer?.(current)||(!isGeometryExercise(current)&&window.TriggleG10RemainingMath?.getAnswer?.(current))||window.TriggleG10Ch2FractionMath?.getAnswer?.(current);
  const selectedAnswerMath=possibleAnswerMath?.[lang]||possibleAnswerMath?.en||possibleAnswerMath;
  const answerMath=lang==='ta'&&typeof current.answer?.ta==='string'&&selectedAnswerMath?.fallback===current.answer.en
    ? {...selectedAnswerMath,fallback:localizedAnswer} : selectedAnswerMath;
  const canGrid=!answerMath&&parts.length>1&&parts.length<=8&&parts.every(v=>v.length<60);
  $('answerText').classList.toggle('answer-grid',canGrid);
  $('answerText').classList.toggle('answer-grid-many',canGrid&&parts.length>=4);
  $('answerText').innerHTML=answerMath?workedMath(answerMath):(canGrid?parts.map(v=>'<span class="answer-part">'+workedMath(v)+'</span>').join(''):workedMath(localizedAnswer));
  $('stepCount').textContent=lang==='ta'?all.length+' படிகள்':all.length+' steps';
  $('lessonCard').classList.toggle('many-steps',all.length>3);
  if(socratesRecord){
   const visual=grade===9?socratesRecord.visual:window.TriggleG10SolutionVisuals?.lookup(current.id);
   socrates.mount({grade,zenPilot:document.body.classList.contains('g9-ch1-zen'),presentation:pilotPresentation(),itemId:current.id,record:socratesRecord,region:$('stepsRegion'),list:$('stepsList'),lang,steps:all,
    intro:socratesRecord.unmarked?rows:null,visual,mountVisual:stage=>mountSolutionVisual(stage,visual),
    buildStep:isGrade9Example(current)?grade9ExampleStep:buildStep,
    appendAnswer:rows=>appendFinalStep(rows,socratesRecord.answerMath?answerMath?.fallback||localizedAnswer:localizedAnswer),onModeChange:()=>{
     window.dispatchEvent(new CustomEvent('triggle:solutionchange',{detail:{item:current,lang,grade}}));
     lessonMathObserver?.disconnect();
     observeLessonMath();
    }});
   return;
  }
  if(grade9Example)$('answerBox').hidden=false;else appendFinalStep(rows);
  $('stepsList').replaceChildren(rows);
 }
 function observeLessonMath(){
  // Keep wide expressions keyboard reachable as soon as the question changes.
  prepareLessonMath();
  if(document.fonts?.status==='loading')document.fonts.ready.then(prepareLessonMath);
  if(lessonMathObserver){
   for(const block of $('lessonCard').querySelectorAll('.triggle-tex, .triggle-table-wrap')){
    if(block.closest('[hidden]'))continue;
    lessonMathObserver.observe(block);
    // Observe the whole KaTeX layer and the glyph boxes within it. The layer
    // can be inline or fixed to the formula width as fonts replace fallbacks.
    for(const content of block.querySelectorAll('.katex-html, .katex-html > .base, table')){
     lessonMathObserver.observe(content);
    }
   }
  }else{
   // Older browsers without ResizeObserver still get a post-layout measurement.
   requestAnimationFrame(prepareLessonMath);
  }
 }
 document.fonts?.addEventListener('loadingdone',prepareLessonMath);
 const ch1SvgFigures={
  'c10-1-1-2-q4':{src:'./assets/grade10-ch1/ex1-2-q4.svg',alt:'Arrow diagrams and coordinate plots for Exercise 1.2 Q4',altTa:'பயிற்சி 1.2 வினா 4-க்கான அம்புக்குறிப் படங்கள் மற்றும் வரைபடங்கள்',caption:'Original arrow diagram and plot representing relations in Exercise 1.2 Q4.',captionTa:'பயிற்சி 1.2 வினா 4-இன் உறவுகளைக் குறிக்கும் அம்புக்குறிப் படம் மற்றும் வரைபடம்.'},
  'c10-1-1-2-q5':{src:'./assets/grade10-ch1/ex1-2-q5.svg',srcTa:'./assets/grade10-ch1/ex1-2-q5-ta.svg',alt:'Arrow diagram mapping salaries to employees in Exercise 1.2 Q5',altTa:'பயிற்சி 1.2 வினா 5-இல் ஊதியங்களைப் பணியாளர்களுடன் இணைக்கும் அம்புக்குறிப் படம்',caption:'Original arrow diagram showing the salary-to-employee relation in Exercise 1.2 Q5.',captionTa:'பயிற்சி 1.2 வினா 5-இல் ஊதியத்திற்கும் பணியாளர்களுக்கும் இடையிலான உறவைக் காட்டும் அம்புக்குறிப் படம்.'},
  'c10-1-1-3-q4':{src:'./assets/grade10-ch1/figure1-16.svg',alt:'Piecewise linear graph of y = f(x) passing through (0, 9), (4, 3), (7, 6) and (10, 0)',altTa:'(0, 9), (4, 3), (7, 6) மற்றும் (10, 0) வழியாகச் செல்லும் y = f(x) வரைபடம் (படம் 1.16)',caption:'Original diagram replacing Fig. 1.16 for Exercise 1.3 Q4.',captionTa:'பயிற்சி 1.3 வினா 4-க்கான படம் 1.16 வரைபடம்.'},
  'c10-1-1-3-q7':{src:'./assets/grade10-ch1/figure1-17.svg',alt:'Open cuboid tray folded from a 24 cm square with x by x corner cut-outs',altTa:'24 செ.மீ சதுரத் தாளின் மூலைகளில் x × x சதுரங்களை வெட்டி மடித்து உருவாக்கும் திறந்த பெட்டி (படம் 1.17)',caption:'Original diagram replacing Fig. 1.17 for Exercise 1.3 Q7.',captionTa:'பயிற்சி 1.3 வினா 7-க்கான படம் 1.17 வரைபடம்.'},
  'c10-1-1-3-q10':{src:'./assets/grade10-ch1/ex1-3-q10.svg',srcTa:'./assets/grade10-ch1/ex1-3-q10-ta.svg',alt:'Data table and linear plot y = 0.9x + 24.5 for forehand length vs height',altTa:'முன்கை நீளம் மற்றும் உயரத்திற்கான தரவு அட்டவணையும் y = 0.9x + 24.5 நேர்க்கோட்டு வரைபடமும்',caption:'Original data table and linear plot for Exercise 1.3 Q10.',captionTa:'பயிற்சி 1.3 வினா 10-க்கான தரவு அட்டவணை மற்றும் நேர்க்கோட்டு வரைபடம்.'},
  'c10-1-1-4-q1':{src:'./assets/grade10-ch1/figure1-4-graphs.svg',alt:'Four vertical line test graphs (i) through (iv) in Exercise 1.4 Q1',altTa:'பயிற்சி 1.4 வினா 1-க்கான நான்கு குத்துக்கோடு சோதனை வரைபடங்கள் (i)–(iv)',caption:'Original vertical-line-test graphs replacing Fig. 1.4 graphs for Exercise 1.4 Q1.',captionTa:'பயிற்சி 1.4 வினா 1-க்கான நான்கு குத்துக்கோடு சோதனை வரைபடங்கள்.'},
  'c10-1-1-4-q2':{src:'./assets/grade10-ch1/ex1-4-q2.svg',srcTa:'./assets/grade10-ch1/ex1-4-q2-ta.svg',alt:'Arrow diagram, table and graph of f(x) = x/2 - 1 from A to B with 9 unmapped',altTa:'f(x) = x/2 - 1 சார்பிற்கான அம்புக்குறிப் படம், அட்டவணை மற்றும் வரைபடம் (பயிற்சி 1.4 வினா 2)',caption:'Original arrow diagram, table and plot for Exercise 1.4 Q2.',captionTa:'பயிற்சி 1.4 வினா 2-க்கான அம்புக்குறிப் படம், அட்டவணை மற்றும் வரைபடம்.'},
  'c10-1-1-4-q3':{src:'./assets/grade10-ch1/ex1-4-q3.svg',srcTa:'./assets/grade10-ch1/ex1-4-q3-ta.svg',alt:'Many-to-one arrow diagram, table and graph for f = {(1,2),(2,2),(3,2),(4,3),(5,4)}',altTa:'f = {(1,2),(2,2),(3,2),(4,3),(5,4)} சார்பிற்கான அம்புக்குறிப் படம், அட்டவணை மற்றும் வரைபடம் (பயிற்சி 1.4 வினா 3)',caption:'Original arrow diagram, table and graph for Exercise 1.4 Q3.',captionTa:'பயிற்சி 1.4 வினா 3-க்கான அம்புக்குறிப் படம், அட்டவணை மற்றும் வரைபடம்.'},
  'g9-ch7-ex7.1-q6':{src:'./assets/grade9-ch7/ex7-1-q6.svg',alt:'Outer triangle ABC with BC = 42 cm and CA = 34 cm, containing shaded right triangle ABD with AD = 12 cm, BD = 16 cm, and right angle at D.',altTa:'BC = 42 செ.மீ, CA = 34 செ.மீ கொண்ட முக்கோணம் ABC-க்குள் AD = 12 செ.மீ, BD = 16 செ.மீ மற்றும் D-இல் செங்கோணம் கொண்ட நிழலிடப்பட்ட முக்கோணம் ABD.',caption:'Textbook Fig. 7.8: Shaded right triangle ABD inside ΔABC',captionTa:'பாடநூல் படம் 7.8: ΔABC-க்குள் நிழலிடப்பட்ட செங்கோண முக்கோணம் ABD'},
  'g9-ch4-ex4.1-q4':{src:'./assets/grade9-ch4/ex4-1-q4.svg',alt:'Two triangles ABC and FDE showing corresponding equal angles 60 and 70 deg with AB=DF.',altTa:'ABC, DEF முக்கோணங்களில் AB = DF. B, D இல் 60°; C, E இல் 70°.',caption:'Triangles ABC and DEF with the given angles and equal sides.',captionTa:'கொடுக்கப்பட்ட கோணங்களும் சமப் பக்கங்களும் உள்ள ABC, DEF முக்கோணங்கள்.'},
  'g9-ch4-ex4.2-q3':{src:'./assets/grade9-ch4/ex4-2-q3.svg',alt:'Rectangle ABCD with diagonals AC and BD intersecting at O, showing angle OAB = 46 deg.',altTa:'செவ்வக மூலைவிட்டங்கள் O-இல் சமமாக வெட்டும்',caption:'Rectangle diagonals bisect equally at O',captionTa:'செவ்வக மூலைவிட்டங்கள் O-இல் சமமாக வெட்டும்'},
  'g9-ch4-ex4.2-q4':{src:'./assets/grade9-ch4/ex4-2-q4.svg',alt:'Rhombus with perpendicular diagonals bisecting into right triangle legs 6 cm and 8 cm.',altTa:'சாய்சதுர மூலைவிட்டங்கள் 90°-இல் இருசமக்கூறிடும்',caption:'Rhombus diagonals bisect at 90° (legs 6 cm, 8 cm)',captionTa:'சாய்சதுர மூலைவிட்டங்கள் 90°-இல் இருசமக்கூறிடும்'},
  'g9-ch4-ex4.2-q6':{src:'./assets/grade9-ch4/ex4-2-q6.svg',alt:'Triangle ABP and parallelogram ABCD sharing base AB between parallel lines.',altTa:'ஒரே அடி AB மற்றும் இணைகோடுகளுக்கு இடைப்பட்ட முக்கோணமும் இணைகரமும்',caption:'Triangle and parallelogram on the same base AB between parallels',captionTa:'ஒரே அடி AB மற்றும் இணைகோடுகளுக்கு இடைப்பட்ட முக்கோணமும் இணைகரமும்'},
  'g9-ch4-ex4.3-q1':{src:'./assets/grade9-ch4/ex4-3-q1.svg',alt:'Circle with diameter 52 cm and chord 20 cm. A perpendicular from O meets the chord.',altTa:'52 செமீ விட்டமும் 20 செமீ நாணும் உள்ள வட்டம். O இலிருந்து நாணுக்குச் செங்குத்து வரையப்பட்டுள்ளது.',caption:'Diameter 52 cm and chord 20 cm.',captionTa:'விட்டம் 52 செமீ, நாண் 20 செமீ.'},
  'g9-ch4-ex4.3-q2':{src:'./assets/grade9-ch4/ex4-3-q2.svg',alt:'Circle centre O, distance 8 cm to chord 30 cm, radius r to find.',altTa:'அரை நாண் 15 செ.மீ, தொலைவு 8 செ.மீ, ஆரம் r = ?',caption:'Chord 30 cm, perpendicular distance 8 cm.',captionTa:'நாண் 30 செமீ, செங்குத்துத் தொலைவு 8 செமீ.'},
  'g9-ch4-ex4.3-q4':{src:'./assets/grade9-ch4/ex4-3-q4.svg',alt:'Circle centre O, radius 15 cm, perpendicular distance 12 cm to chord AB.',altTa:'ஆரம் 15 செ.மீ, தொலைவு 12 செ.மீ, நாண் நீளம் AB = ?',caption:'Radius 15 cm, distance 12 cm, full chord AB = ?',captionTa:'ஆரம் 15 செ.மீ, தொலைவு 12 செ.மீ, நாண் நீளம் AB = ?'},
  'g9-ch4-ex4.3-q6':{src:'./assets/grade9-ch4/ex4-3-q6.svg',alt:'Two intersecting circles of radii 5 cm and 3 cm with centre distance 4 cm.',altTa:'ஆரங்கள் 5 செ.மீ, 3 செ.மீ; மையத் தொலைவு 4 செ.மீ',caption:'Radii 5 cm and 3 cm, centre distance 4 cm (3-4-5 right triangle)',captionTa:'ஆரங்கள் 5 செ.மீ, 3 செ.மீ; மையத் தொலைவு 4 செ.மீ'}
 };
 const figureOverride=(item,language=lang)=>{
  const figures=window.TriggleFrontierFigureTamil?.[item.id];
  return language==='ta'?figures:figures?.en;
 };
 const resolveFigureSpec=(item,language=lang)=>item&&ch1SvgFigures[item.id]
  ?{src:language==='ta'&&ch1SvgFigures[item.id].srcTa?ch1SvgFigures[item.id].srcTa:ch1SvgFigures[item.id].src,alt:{en:ch1SvgFigures[item.id].alt,ta:ch1SvgFigures[item.id].altTa||ch1SvgFigures[item.id].alt},caption:{en:ch1SvgFigures[item.id].caption,ta:ch1SvgFigures[item.id].captionTa||ch1SvgFigures[item.id].caption}}
  :(item?.figureSrc?{src:figureOverride(item,language)?.src||(language==='ta'&&item.figureSrcTa?item.figureSrcTa:item.figureSrc),alt:item.figureAlt,caption:item.figureCaption}:null);
 const figureCaption=(item,spec)=>figureOverride(item)?.caption||tr(spec?.caption);
 const localizeInlineSvg=(container,item)=>{
  const description=figureOverride(item)?.description;
  if(description)container.querySelector('svg[role="img"]')?.setAttribute('aria-label',description);
 };
 function isQuestionFigure(item){
  if(resolveFigureSpec(item))return !item.figureInSolution;
  if(isWorkedExample(item))return !!(window.TriggleG10WorkedExampleFigures?.supports(item)||window.TriggleG9WorkedExampleFigures?.supports(item));
  if(item.classNum===9&&item.diagram?.kind==='real-number-arrows')return true;
  // The Figure button already opens a full Venn: no duplicate mini preview.
  if(window.TriggleSetVenn?.supports(item))return false;
  return !!(item.diagram && typeof item.diagram==='object' && /\b(diagram|figure|labelled|labeled)\b/i.test(item.q?.en||''));
 }
 function hasUsefulFigure(item){
  if(resolveFigureSpec(item))return true;
  if(isWorkedExample(item))return !!(window.TriggleG10WorkedExampleFigures?.supports(item)||window.TriggleG9WorkedExampleFigures?.supports(item));
  if(window.TriggleSetVenn?.supports(item))return true;
  const d=item.diagram;if(!d)return false;
  if(isQuestionFigure(item))return true;
  const kind=typeof d==='object'?d.kind:d;
  // Symbolic identity proofs have no physical drawing to reproduce; do not show a token figure.
  if(['identity','symbolic','symbolic-x'].includes(kind))return item.classNum===11&&item.exercise==='3.4';
  if(['stats','area','sets'].includes(kind))return item.kind==='practice';
  return ['triangle','two-triangles','two-right','kite','tree','unitcircle','complement-pairs','tower','circle','wave','inverse','real-number-line','real-number-arrows'].includes(kind);
 }
 function textbookFigureImage(item,maxHeight){
  const spec=resolveFigureSpec(item);
  const alt=figureOverride(item)?.description||tr(spec?.alt)||questionLabel(item)+' textbook figure';
  return '<img src="'+esc(encodeURI(spec?.src||''))+'" alt="'+esc(alt)+'" style="display:block;max-width:100%;max-height:'+maxHeight+'vh;width:auto;height:auto;margin:auto;object-fit:contain">';
 }
 function mountFigure(container,markup,item,options){
  if(window.TriggleCoordinateFigures?.mount(container,item.id,figureOverride(item)?.description||tr(item.figureAlt),lang,options)){
   if(markup&&isWorkedExample(item))container.insertAdjacentHTML('afterbegin',markup);
   return;
  }
  if(item.id==='c10-4-ex4-3-q4'&&window.TriggleG10DiagramGuard){
   window.TriggleG10DiagramGuard.rectangle(container,figureOverride(item)?.description||tr(item.figureAlt));
  }else{
   container.innerHTML=markup;
  }
 }
 let renderedFigureItem, renderedFigureLanguage;
 function renderInlineFigure(){
   const figure=$('inlineFigure');
   const visual=grade===9?window.TriggleG10Socrates?.recordFor(grade,current)?.visual:null;
   const show=isQuestionFigure(current)&&(!visual?.detailed||visual.given)&&(!practice||practice.solution||practice.pair.givenFigure);
   figure.hidden=!show;
   if(!show)return;
   if(renderedFigureItem===current&&renderedFigureLanguage===lang)return;
   renderedFigureItem=current;
   renderedFigureLanguage=lang;
   const generated=window.TriggleG10WorkedExampleFigures?.render({item:current,lang})||
    window.TriggleG9WorkedExampleFigures?.render({item:current,lang})||
    window.TriggleSetVenn?.render(current,lang)||window.TriggleSightlineExercises?.render({item:current,lang});
   const figSpec=resolveFigureSpec(current);
   const svg=figSpec?textbookFigureImage(current,66):(generated?.html??window.TriggleDraw.drawClassic({demo:current.diagram,ref:questionLabel(current),title:tr(current.title),lang}));
   mountFigure($('inlineFigureVisual'),svg,current);
   localizeInlineSvg($('inlineFigureVisual'),current);
   const d=current.diagram;
   const measures=d?.kind==='triangle'?((lang==='ta'?'எதிர்ப்பக்கம் ':'Opposite ')+d.opp+' · '+(lang==='ta'?'அடுத்துள்ள பக்கம் ':'Adjacent ')+d.adj+' · '+(lang==='ta'?'கர்ணம் ':'Hypotenuse ')+d.hyp+'. '):'';
   const plottedCaption=$('inlineFigureVisual').querySelector('svg[data-dg-caption]')?.dataset.dgCaption;
   $('inlineFigureCaption').textContent=figSpec?(figureCaption(current,figSpec)||ui('textbookFigure')):
    (plottedCaption??(generated?.caption||(measures+ui('inlineFigureNote'))));
 }
 function practiceLink(link,item,label,pair){
   const href=new URL(location.pathname,location.href);
   href.searchParams.set('class',String(grade));
   href.searchParams.set('question',item.id);
   href.searchParams.set('lang',lang);
   if(pair)href.searchParams.set('practiceFrom',pair.source);
   link.href=href.href;
   link.lastElementChild.textContent=ui(label);
   link.onclick=event=>{
     if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
     event.preventDefault();
     selectLesson(item,pair);
     focusReaderSection($(pair?'questionText':'stepsRegion'));
   };
 }
 function appendPracticeHint(hint){
   const line=document.createElement('li');
   line.textContent=tr(hint);
   $('g10PracticeHints').append(line);
 }
 function updatePracticeHintButton(){
   const used=practice.hints;
   const complete=used===practice.pair.hints.length;
   $('g10PracticeHint').lastElementChild.textContent=ui(complete?'allPracticeHints':used?'nextPracticeHint':'showPracticeHint');
   $('g10PracticeHint').setAttribute('aria-disabled',String(complete));
 }
 function renderIndependentPractice(){
   const pair=practicePair(current.id);
   const target=pair&&practiceItem(pair.target);
   $('g10PracticeEntry').hidden=document.body.classList.contains('g9-ch1-zen')||!!practice||!target;
   if(target&&!practice)practiceLink($('g10PracticeOpen'),target,'trySimilar',pair);
   $('g10PracticePanel').hidden=!practice;
   $('lessonCard').classList.toggle('g10-practice',!!practice);
   $('stepsRegion').hidden=!!practice&&!practice.solution;
   if(!practice)return;
   const selfCheck=practice.pair.response==='self';
   $('g10PracticeHeading').textContent=ui('independentPractice');
   $('g10PracticeInstruction').textContent=ui(selfCheck?'practicePaper':'practiceChoice');
   $('g10PracticeStatus').textContent=selfCheck&&practice.solution?ui('practiceSelfCheck'):'';
   $('g10PracticeHint').hidden=!practice.pair.hints.length;
   $('g10PracticeHints').replaceChildren();
   practice.pair.hints.slice(0,practice.hints).forEach(appendPracticeHint);
   updatePracticeHintButton();
   practiceLink($('g10PracticeReturn'),practiceItem(practice.pair.source),'backToSolution');
   $('quickSolutionAction').setAttribute('aria-expanded',String(practice.solution));
   if(selfCheck)$('quickSolutionAction').lastElementChild.textContent=ui('compareSolution');
   $('g9GeometryHint').hidden=true;
   // A solution illustration may contain worked values. The given figure remains available.
   if(!practice.solution&&!practice.pair.givenFigure)$('figureBtn').hidden=true;
 }
 function renderText(){
  // Icon-only controls on narrow readers still have full bilingual names.
  $('browseBtn').setAttribute('aria-label',ui('browse'));
  $('homeBtn').setAttribute('aria-label',homeView?(lang==='ta'?'சமச்சீர் கணிதம்':'Samacheer Maths')+' · '+ui('home'):ui('home'));
  $('questionReturn').setAttribute('aria-label',lang==='ta'?'அத்தியாய வழிசெலுத்தல்':'Chapter navigation');
  $('sidebar').setAttribute('aria-label',ui('navigationLabel'));$('exerciseList').setAttribute('aria-label',ui('navigationLabel'));$('search').setAttribute('aria-label',ui('searchLabel'));$('pathClose').setAttribute('aria-label',ui('closeNavigation'));$('closeSidebar').setAttribute('aria-label',ui('closeNavigation'));document.querySelector('.lang-switch').setAttribute('aria-label',ui('chooseLanguage'));$('sideClasses').setAttribute('aria-label',lang==='ta'?'வகுப்புகள்':'Classes');
  for(const [id,key] of [['crumb','navigationLabel'],['inlineFigureOpen','expandFigure'],['stepsRegion','completeSolution'],['quickSteps','quickSolution'],['stepsList','workedSolution'],['classDock','switchClass'],['figureDialog','diagramDialog']])$(id).setAttribute('aria-label',ui(key));
  document.querySelector('.page-controls').setAttribute('aria-label',ui('navigateQuestions'));$('figureBtn').title=ui('figureLabel');
  document.documentElement.lang=lang;document.body.classList.toggle('lang-ta',lang==='ta');document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=ui(el.dataset.i18n));$('classSubtitle').textContent=ui('subtitle');$('langEn').classList.toggle('active',lang==='en');$('langTa').classList.toggle('active',lang==='ta');$('langEn').setAttribute('aria-pressed',String(lang==='en'));$('langTa').setAttribute('aria-pressed',String(lang==='ta'))}
 function renderDiscovery(){
   window.TriggleDiscovery?.mount($('discoveryView'),{
     mode:homeView?'home':'class',grade,lang,curriculum,
     openGrade:changeGrade,openChapter:openChapterFor,goHome
   });
 }
 let chromeView;
 // Reuse the same picker, hint and navigation nodes, including their event
 // handlers. Restore their original positions when leaving a textbook route.
 function setReaderLayout(enabled){
   const changed=document.body.classList.contains('zen-reader')!==enabled;
   document.body.classList.toggle('zen-reader',enabled);
   $('quickSolutionAction').after($('g9GeometryHint'));
   if(!changed)return;
   syncDrawer();
   const meta=$('difficultyIndicator').parentElement;
   if(enabled){
     $('pathClose').before($('browseBtn'));
     $('questionPicker').before(meta);
     $('stepsRegion').after($('questionNavDock'));
   }else{
     document.querySelector('.appbar-actions').before($('browseBtn'));
     $('questionTrack').after(meta);
     $('lessonCard').parentElement.after($('questionNavDock'));
   }
   $('difficultyIndicator').classList.toggle('g12-difficulty',enabled);
   $('questionEmblem').classList.toggle('g12-question-icon',enabled);
 }
 function render(){
   if(current&&window.TriggleG9Ch5Overrides?.has(current.id))current=window.TriggleG9Ch5Overrides.get(current.id);
   const view=grade+':'+lang+':'+homeView;
   if(chromeView!==view){
     renderText();
     renderGrades();
     chromeView=view;
   }
    // Chapter-only typography: follow lesson, chapter hub, browser back, language and grade switching.
    const typographyChapter=homeView||classIndex?null:(chapterOverview?.number??chapterForItem(current)?.number);
     const pilotRoute=new URLSearchParams(location.search);
     const pilotReference=pilotRoute.get('conceptView')==='reference'||pilotRoute.has('explore')||location.hash.startsWith('#idea-');
     pilotNavigation(grade===9&&String(typographyChapter)==='1'&&!pilotReference&&(!!chapterOverview||(!practice&&current?.kind!=='practice')));
    document.body.classList.toggle('g10-ch2-type',grade===10&&String(typographyChapter)==='2');
   $('questionReturn').hidden=true;
   const showingQuestion=!homeView&&!classIndex&&!chapterOverview;
   if(!showingQuestion){setReaderLayout(false);practice=null;lessonMathObserver?.disconnect()}
   document.body.classList.toggle('g9-math-first',grade===9&&!homeView&&!classIndex);
   if(grade===9&&showingQuestion)$('stepsList').setAttribute('role','list');else $('stepsList').removeAttribute('role');
   $('allChaptersReturn').hidden=true; // Chapters remain accessible through the existing breadcrumb/menu.
   $('questionNavDock').hidden=!showingQuestion;
   document.body.classList.toggle('textbook-reader',showingQuestion);
   const grade9Example=showingQuestion&&isGrade9Example(current);
   document.body.classList.toggle('g9-example-reader',grade9Example);
   $('quickSolutionAction').hidden=grade9Example;
   const discovering=homeView||classIndex;
   document.body.classList.toggle('discovery-active',discovering);
   document.body.classList.toggle('home-active',homeView);
   syncDrawer();
   if(homeView)$('homeBtn').setAttribute('aria-current','page');else $('homeBtn').removeAttribute('aria-current');
   $('discoveryView').setAttribute('aria-label',lang==='ta'?'சமச்சீர் கணிதம் முகப்பு மற்றும் அத்தியாயங்கள்':'Samacheer Maths Home and Chapters');
   $('discoveryView').hidden=!discovering;
   if(discovering){
     $('chapterOverview').hidden=true;$('lessonCard').hidden=true;
     document.body.classList.remove('chapter-overview-active');
     renderDiscovery();renderList();
     window.dispatchEvent(new CustomEvent('triggle:lessonchange',{detail:{item:null,lang,grade,chapter:null}}));
     return;
   }
  document.body.classList.toggle('chapter-overview-active',!!chapterOverview);$('chapterOverview').hidden=!chapterOverview;$('lessonCard').hidden=!!chapterOverview;
  if(chapterOverview){$('classHeading').textContent=ui('class')+' '+grade;$('classEmblem').querySelector('span').textContent=grade;renderBreadcrumb(chapterOverview.title);$('gradeTotal').textContent=chapterList().length+' '+ui('chapters');renderOverview(chapterOverview);renderList();window.dispatchEvent(new CustomEvent('triggle:lessonchange',{detail:{item:null,lang,grade,chapter:chapterOverview}}));return}
  const list=activeList();const n=currentIndex(list),position=n+1,chapter=chapterForItem(current)?.title||classes[grade].chapters[current.chapter]||current.topic;
   const questionChapter=chapterForItem(current);
   const isTextbookExercise=!!questionChapter&&textbookExerciseList(questionChapter).some(item=>item.id===catalogueId(current));
   const workedExample=isWorkedExample(current);
   // Legacy Chapter 6 deep links have their own IDs outside the deduplicated picker.
   const zen=!practice&&(isTextbookExercise||workedExample||/^c10-6-6-/.test(current.id));
   setReaderLayout(zen);
   document.body.classList.toggle('exercise-reading-scale',isTextbookExercise&&(grade===9||(grade===10&&String(typographyChapter)==='2')));
  $('classHeading').textContent=ui('class')+' '+grade;$('classEmblem').querySelector('span').textContent=grade;
  renderBreadcrumb(chapter,(isTextbookExercise||workedExample)?questionChapter:null);
  $('gradeTotal').textContent=list.length+' '+ui('lessons');
  const emblem=$('questionEmblem');
  const emblemChapter=questionChapter?.id||'';
  if(emblem.dataset.chapter!==emblemChapter){
    emblem.innerHTML=window.TriggleGlyph?.chapter(emblemChapter)||'';
    emblem.dataset.chapter=emblemChapter;
  }
  const label=questionLabel(current);
  const group=labelForGroup(current.exercise);
  const identifier=label.startsWith(group+' · ')?label.slice(group.length+3):label;
  $('questionHead').textContent=zen&&lang==='en'
    ?identifier.replace(/^Q(?:uestion)?\s*(?=\d)/,'Question ').replace(/(\d) +\(/,'$1(')
    :identifier;
  let exerciseHeading=$('exerciseHeading');
  if(!exerciseHeading){
    const titles=document.createElement('div');
    exerciseHeading=document.createElement('strong');
    exerciseHeading.id='exerciseHeading';
    $('questionHead').before(titles);
    titles.append(exerciseHeading,$('questionHead'));
  }
  exerciseHeading.hidden=!isTextbookExercise||workedExample||!current.exercise;
  exerciseHeading.textContent=exerciseHeading.hidden?'':group;
  $('questionPickerLabel').textContent=grade9Example?(lang==='ta'?'எடுத்துக்காட்டுகள்':'Examples'):(lang==='ta'?'வினாக்கள்':'Questions');
  $('workedExampleDeepLabel').textContent=lang==='ta'?'விரிவாகப் புரிந்துகொள்க':'Understand Deeply';
  $('itemPosition').textContent=position+' / '+list.length;
  $('questionPicker').setAttribute('aria-label',$('questionPickerLabel').textContent+' '+$('itemPosition').textContent);
  $('questionTrack').firstElementChild.style.inlineSize=(position/list.length*100)+'%';
  $('quickSolutionAction').lastElementChild.textContent=lang==='ta'?'தீர்வைக் காண்க':'View solution';
  $('quickSolutionAction').removeAttribute('aria-expanded');
  const workedDisplay=window.TriggleWorkedDisplay?.get(current,lang);
  const questionMath=grade9Presentation(current)?.questionMath||current.questionMath||window.TriggleChapter1Math?.getQuestion?.(current,lang)||(!isGeometryExercise(current)&&window.TriggleG10RemainingMath?.getQuestion?.(current,lang));
  const pilotPrompt=pilotPresentation()?.question;
  const renderDataTableHtml=dt=>{
    if(lang==='ta'&&dt?.ta)dt={...dt,...dt.ta};
    if(!dt||!Array.isArray(dt.headers)||!Array.isArray(dt.rows))return '';
    const ths=dt.headers.map(h=>'<th scope="col">'+esc(h)+' </th>').join('');
    const trs=dt.rows.map(r=>'<tr>'+r.map((cell,c)=>{const body=cell?.latex?math(cell):/^\d+(?:\.\d+)?$/.test(String(cell).trim())?math({latex:String(cell).trim(),fallback:String(cell).trim()}):esc(cell);return c===0?'<th scope="row">'+body+' </th>':'<td>'+body+' </td>';}).join('')+'</tr>').join('');
    return '<div class="triggle-table-wrap"><table class="triggle-data-table"'+(dt.caption?' aria-label="'+esc(dt.caption)+'"':'')+'><thead><tr>'+ths+'</tr></thead><tbody>'+trs+'</tbody></table></div> ';
  };
  const ex82TamilPrompt=lang==='ta'&&grade===10&&current.chapter==='8'&&current.exercise==='8.2'&&!!current.q?.ta;
  // Ex8.2 uses its structured Tamil prompt when present, then the exact Tamil text.
  $('questionText').innerHTML=ex82TamilPrompt?math(questionMath?.ta||current.q.ta):(workedDisplay?.question||math(questionMath?.[lang]||current.q?.[lang]||questionMath?.en||tr(current.q)));
  if(pilotPrompt)$('questionText').innerHTML=math(pilotPrompt);
  if((!practice||practice.pair.response==='mcq')&&Array.isArray(current.choices)&&typeof current.correctIndex==='number'){
    const mcqWrap=document.createElement('div');mcqWrap.className='triggle-mcq-choices';mcqWrap.setAttribute('role','group');
    mcqWrap.setAttribute('aria-label',lang==='ta'?'விருப்பங்களைத் தேர்ந்தெடுக்கவும்':'Choose an option');
    const feedback=document.createElement('p');feedback.className='triggle-mcq-feedback';feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
    function showChoice(btn,idx,animate){
      mcqWrap.querySelectorAll('.triggle-mcq-btn').forEach(b=>{b.setAttribute('aria-pressed','false');b.classList.remove('is-correct','is-wrong');});
      btn.setAttribute('aria-pressed','true');
      const ok=idx===current.correctIndex;
      if(animate)window.TriggleFeedback.evaluate(btn,feedback,ok);
      btn.classList.add(ok?'is-correct':'is-wrong');
      feedback.textContent=practice?ui(ok?'practiceCorrect':'practiceIncorrect'):
        ok?(lang==='ta'?'✓ சரியான விடை! கீழே உள்ள தீர்வைப் பார்க்கவும்.':'✓ Correct! See the worked solution below.'):(lang==='ta'?'✗ மீண்டும் முயற்சிக்கவும் அல்லது கீழே உள்ள தீர்வைப் பார்க்கவும்.':'✗ Try again or check the worked solution below.');
      feedback.className='triggle-mcq-feedback '+(ok?'is-correct':'is-wrong');
    }
    current.choices.forEach((choice,idx)=>{
      const btn=document.createElement('button');btn.type='button';btn.className='triggle-mcq-btn';
      btn.setAttribute('aria-pressed','false');
      const value=choice[lang]||choice.en||'';
      const label=document.createElement('b');
      label.textContent='('+(idx+1)+')';
      const body=document.createElement('span');
      body.innerHTML=math(window.TriggleStudy?.choiceBody?.(value,idx)??value);
      btn.append(label,body);
      btn.addEventListener('click',()=>{
        if(practice)practice.choice=idx;
        showChoice(btn,idx,true);
      });
      mcqWrap.append(btn);
    });
    $('questionText').append(mcqWrap,feedback);
    window.TriggleStudy?.fitChoices?.(mcqWrap);
    if(practice?.choice!=null)showChoice(mcqWrap.children[practice.choice],practice.choice,false);
  }
  if(current.dataTable){
    const tableHtml=renderDataTableHtml(current.dataTable);
    const sourcePrompt=current.dataTable.sourcePrompt?.[lang];
    const rawQ=tr(current.q);
    const tableSplit=lang==='ta'&&current.dataTable.replaceRegexTa?current.dataTable.replaceRegexTa:current.dataTable.replaceRegex;
    if(pilotPrompt){
      $('questionText').insertAdjacentHTML('beforeend',tableHtml.trim());
    }else if(sourcePrompt){
      $('questionText').innerHTML=math(sourcePrompt.before)+tableHtml+math(sourcePrompt.after||'');
    }else if(tableSplit){
      const rx=new RegExp(tableSplit);
      if(rx.test(rawQ)){
        const [before='',after='']=rawQ.split(rx);
        const rawParts=questionMath?.[lang]||questionMath?.en;
        $('questionText').innerHTML=Array.isArray(rawParts)
          ?math(rawParts).replace(lang==='ta'&&current.dataTable.replaceRegexTa
              ? /பணிப்பெண்கள் வகை[\s\S]*?(?=சமவாய்ப்பு முறையில்)/
              : /Type of maids[\s\S]*?(?=A family is selected)/i,tableHtml)
          :math(before)+tableHtml+math(after);
      }else{$('questionText').innerHTML+=tableHtml;}
    }else{$('questionText').innerHTML+=tableHtml;}
  }
  pilotQuestion(questionMath);
   $('kindBadge').textContent=current.kind==='textbook-example'?(lang==='ta'?'தீர்க்கப்பட்ட எடுத்துக்காட்டு · 2025':'Worked Example · 2025'):ui(current.kind==='practice'?'typePractice':'typeBook');
  if(lang==='ta'&&!current.q?.ta)$('kindBadge').textContent+=' · தமிழ் மொழிபெயர்ப்பு நிலுவையில்';
  if(englishInTamilReader(tr(current.q)))$('questionText').lang='en';else $('questionText').removeAttribute('lang');
  const setPath = grade === 9 && current.setConcept && window.TRIGGLE_SET_PATH;
  const realPath = grade === 9 && Number.isInteger(current.realConcept) && window.TRIGGLE_REAL_PATH;
  const algebraStage = window.TriggleG9AlgebraConcepts?.conceptIndexForItem(current);
  const algebraPath = Number.isInteger(algebraStage) && window.TRIGGLE_ALGEBRA_PATH;
  const conceptPath = setPath || realPath || algebraPath || (isG10GeometryExercise(current) ? window.TRIGGLE_G10_CH4_PATH : window.TRIGGLE_G10_CH8_PATH);
  let conceptIndexForQuestion = setPath ? setPath.stages.findIndex(stage => stage.id === current.setConcept) :
    realPath ? current.realConcept : algebraPath ? algebraStage : isG10GeometryExercise(current)
      ? (conceptPath?.stages.findIndex(stage => stage.id === current.conceptId ||
          [stage.practiceId, stage.secondaryPracticeId, stage.tertiaryPracticeId].includes(current.id)) ?? -1)
      : (conceptPath?.conceptForQuestion?.(current) ?? -1);
  const geometryLessons = window.TRIGGLE_GEOMETRY_LESSONS;
  if (isG9GeometryExercise(current) && isTextbookExercise) {
    conceptIndexForQuestion = current.geometryConcept ??
      ({'4.1':1, '4.2':2, '4.3':4}[current.exercise] ?? -1);
  }
  const hintPanel = $('g9GeometryHint');
  const preservedGeoHint = isG9GeometryExercise(current) &&
    window.TriggleGrade9Geometry?.preservedHints[current.id.slice(9)];
  const textbookHint = isTextbookExercise && (
    window.TriggleExerciseHints?.resolveForQuestion
      ? window.TriggleExerciseHints.resolveForQuestion(grade, current, preservedGeoHint)
      : ((current.hint?.en && current.hint?.ta && current.hint) || (preservedGeoHint?.en && preservedGeoHint?.ta && preservedGeoHint) || null)
  );
  hintPanel.hidden = !textbookHint;
  hintPanel.open = false;
  if (textbookHint) {
    hintPanel.querySelector('summary').lastElementChild.textContent = lang === 'ta' ? 'குறிப்பு' : 'Hint';
    hintPanel.querySelector('p').textContent = tr(textbookHint);
  }
  const relatedConcept = $('chapter8QuestionConcept');
  const stage = (isG9GeometryExercise(current)?geometryLessons:conceptPath?.stages)?.[conceptIndexForQuestion];
  relatedConcept.hidden = !stage;
  relatedConcept.classList.toggle('g9a-concept-return',!!algebraPath);
  if (stage) {
    const conceptLabel=lang==='ta'?'கருத்து':'Concept';
    relatedConcept.lastElementChild.textContent=conceptLabel;
    const relatedTitle=setPath?(window.TriggleSetJourney?.displayTitle(stage,lang)||tr(stage.title)):tr(stage.title);
    relatedConcept.title=relatedTitle;
    relatedConcept.setAttribute('aria-label',conceptLabel+' · '+relatedTitle);
    relatedConcept.onclick = () => openChapterSection('concepts', chapterForItem(current), conceptIndexForQuestion);
  }
  $('markDone').setAttribute('aria-pressed',String(completed.has(current.id)));$('markDone').setAttribute('aria-label',ui(completed.has(current.id)?'learned':'markDone'));$('markDone').innerHTML=(completed.has(current.id)?'✓ ':'○ ')+'<span>'+esc(ui(completed.has(current.id)?'learned':'markDone'))+'</span>';

  renderInlineFigure();
  chapterRelease?.rememberOfflineAssets(['en','ta'].map(language=>resolveFigureSpec(current,language)?.src));
  $('figureBtn').hidden=!$('inlineFigure').hidden||!hasUsefulFigure(current);
  $('pageStatus').textContent=position+' '+ui('of')+' '+list.length;$('pageFill').style.width=(position/list.length*100)+'%';
  $('previous').disabled=n===0;$('next').disabled=n===list.length-1;
  const geometryExercise=isGeometryExercise(current)&&isTextbookExercise;
  $('questionTopNav').hidden=!zen&&!geometryExercise&&!grade9Example;
  $('questionTopNav').setAttribute('aria-label',grade9Example?(lang==='ta'?'எடுத்துக்காட்டு வழிசெலுத்தல், மேல்':'Example navigation, top'):ui('navigateQuestions'));
  $('questionNavDock').setAttribute('aria-label',grade9Example?(lang==='ta'?'எடுத்துக்காட்டு வழிசெலுத்தல், கீழ்':'Example navigation, bottom'):ui('navigateQuestions'));
  $('questionTopPrevious').disabled=$('previous').disabled;
  $('questionTopNext').disabled=$('next').disabled;
  for(const [id,label] of [['questionTopPrevious',ui('previous')],['questionTopNext',ui('nextQuestion')]]){
    $(id).setAttribute('aria-label',label);
    $(id).title=label;
  }
  if(geometryExercise&&lang==='ta')$('stepsList').lang=current.steps.some(step=>step.ta)?'ta':'en';
  else $('stepsList').removeAttribute('lang');
  const icon=name=>window.TriggleGlyph?.icon(name)||'';
  const exerciseEnd=isTextbookExercise&&n===list.length-1;
  $('previous').setAttribute('aria-label',ui('previous'));
  $('next').setAttribute('aria-label',ui(exerciseEnd?'exerciseEnd':'nextShort'));
  $('previous').innerHTML=icon('previous')+'<span>'+esc(ui('previous'))+'</span>';
  $('next').innerHTML='<span>'+esc(ui(exerciseEnd?'exerciseEnd':'nextShort'))+'</span>'+icon(exerciseEnd?'check':'next');
  for(const [top,bottom] of [['questionTopPrevious','previous'],['questionTopNext','next']]){
    $(top).innerHTML=zen?$(bottom).innerHTML:icon(top==='questionTopPrevious'?'previous':'next');
  }
  renderSteps(workedDisplay);
  if(zen){
    $('stepsRegion').querySelector('.vp-toggle')?.after(hintPanel);
  }
  renderIndependentPractice();
  const difficulty=window.TriggleDifficulty?.get(current);
  const indicator=$('difficultyIndicator');
  indicator.hidden=!difficulty;
  indicator.textContent=difficulty?difficultyLabel(difficulty.level):'';
  indicator.lang=lang;
  if(difficulty)indicator.dataset.level=difficulty.level;else delete indicator.dataset.level;
  // A review flag never replaces or conceals authored working.
  $('solutionReview').hidden=!window.TriggleDifficulty?.solutionReviews?.[current.id];
  $('solutionReview').lang='en';
  renderList();
  window.dispatchEvent(new CustomEvent('triggle:lessonchange',{detail:{item:current,lang,grade}}));
  observeLessonMath();
 }
 function syncDrawer(){
   const sidebar=$('sidebar');
   const collapsible=homeView||mobile.matches||document.body.classList.contains('zen-reader');
   if(!collapsible)drawerOpen=false;
   const sidebarHadFocus=sidebar.contains(document.activeElement);
   document.body.classList.toggle('drawer-open',drawerOpen);
   const workspace=document.querySelector('.workspace');
   if(workspace.inert!==drawerOpen)workspace.inert=drawerOpen;
   const sidebarInert=collapsible&&!drawerOpen;
   if(sidebar.inert!==sidebarInert)sidebar.inert=sidebarInert;
   $('browseBtn').setAttribute('aria-expanded',String(drawerOpen));
   if(drawerOpen){
     sidebar.setAttribute('role','dialog');
     sidebar.setAttribute('aria-modal','true');
   }else{
     sidebar.removeAttribute('role');
     sidebar.removeAttribute('aria-modal');
     if(sidebar.inert&&sidebarHadFocus)$(document.body.classList.contains('zen-reader')?'questionPicker':'browseBtn').focus({preventScroll:true});
   }
 }
 function openDrawer(focusTarget=$('browseDirectory')){
   drawerOpen=homeView||mobile.matches||document.body.classList.contains('zen-reader');
   syncDrawer();
   if(!drawerOpen)$('exerciseList').scrollTop=0;
   focusTarget.focus({preventScroll:true});
 }
 function closeDrawer(){
   if(!drawerOpen)return;
   drawerOpen=false;
   syncDrawer();
   $(document.body.classList.contains('zen-reader')?'questionPicker':'browseBtn').focus({preventScroll:true});
 }
 let figureOpener;
 function lessonDiagram(context,maxHeight,solutionVisual){
  if(solutionVisual?.model)return window.TriggleG10SolutionVisuals.render(solutionVisual.model,lang);
  const figSpec=resolveFigureSpec(current);
  let graphic=figSpec?{html:textbookFigureImage(current,maxHeight),caption:figureCaption(current,figSpec)||ui('textbookFigure')}:
   (window.TriggleG10WorkedExampleFigures?.render(context)||window.TriggleG9WorkedExampleFigures?.render(context)||
    window.TriggleSetVenn?.render(current,lang)||
    window.TriggleSightlineExercises?.render(context)||window.TriggleConcept?.render(context));
  if(!graphic){let svg='';if(current.diagram&&typeof current.diagram==='object')svg=window.TriggleDraw.drawClassic({demo:current.diagram,ref:questionLabel(current),title:tr(current.title),lang});else svg=window.TriggleDraw.drawSimple(current.diagram||'identity');graphic={html:svg,caption:lang==='ta'?'படம் விளக்கத்திற்காக மட்டுமே; அளவுப்படி இல்லாமல் இருக்கலாம்.':'Original conceptual illustration; not necessarily drawn to scale.'}}
  return graphic;
 }
 function renderLessonDiagram(host,graphic,options){
  mountFigure(host,graphic.html,current,options);
  if(current.geometryConstruction) {
   window.TriggleGeometryConstruction.mount(host,current.geometryConstruction,current.steps,lang,{completed:!!options?.solution});
  }
  localizeInlineSvg(host,current);
 }
 function mountSolutionVisual(stage,visual){
  const context={item:current,lang,renderText:tr};
  if(!visual.model&&!hasUsefulFigure(current))return;
  const graphic=lessonDiagram(context,52,visual);
  if(!graphic)return;
  const figure=document.createElement('figure');
  figure.className='g10-solution-figure';
  figure.dataset.figureRef=visual.model||current.id;
  const host=document.createElement('div');
  host.className='g10-solution-graphic';
  figure.append(host);
  const label=document.createElement('figcaption');
  const copy=document.createElement('span');
  const expand=document.createElement('button');
  expand.type='button';
  expand.className='g10-solution-expand';
  expand.textContent=ui('expandFigure');
  expand.setAttribute('aria-haspopup','dialog');
  expand.setAttribute('aria-controls','figureDialog');
  expand.addEventListener('click',event=>showDiagram(event,visual));
  label.append(copy,expand);
  figure.append(label);
  stage.insertBefore(figure,stage.querySelector('.g10-socrates-working'));
  renderLessonDiagram(host,graphic,{solution:true});
  const original=host.querySelector('img');
  if(original&&visual.views){
   host.classList.add('g10-solution-branches');
   host.replaceChildren(...visual.views.map((view,index)=>{
    const image=original.cloneNode();
    const first=index+1;
    const remaining=visual.views.map((_,i)=>i+1).filter(value=>value!==first).join(', ');
    image.removeAttribute('style');
    image.src=original.src+'#svgView(viewBox('+view.join(',')+'))';
    image.alt=(lang==='ta'?'முதல் தேர்வு ':'First choice ')+first+' → '+remaining;
    image.width=view[2];
    image.height=view[3];
    return image;
   }));
  }
  copy.textContent=grade===9&&current.geometryConstruction?(lang==='ta'?'முடிக்கப்பட்ட வரைதல்':'Completed construction'):
   host.querySelector('[data-dg-caption]')?.dataset.dgCaption||graphic.caption;
  function markUnavailable(){
   figure.dataset.figureError='true';
   figure.hidden=true;
  }
  if(!host.querySelector('svg,img,canvas,table'))markUnavailable();
  host.addEventListener('error',event=>{if(event.target.tagName==='IMG')markUnavailable()},true);
 }
 function showDiagram(event,solutionVisual){
  if(!solutionVisual?.model&&!hasUsefulFigure(current))return;
  const context={item:current,lang,renderText:tr};
  const figSpec=resolveFigureSpec(current);
  const graphic=lessonDiagram(context,78,solutionVisual);
  if(!graphic)return;
  renderLessonDiagram($('diagramContent'),graphic,grade===9&&solutionVisual?{solution:true}:undefined);
  const coordinatePlot=$('diagramContent').querySelector('.diagramguard-coordinate');
  $('visualTitle').textContent=coordinatePlot?ui('diagram'):figSpec?graphic.caption:tr(current.title);
  const caption=$('coordinateFigureCaption');
  caption.textContent=coordinatePlot?(coordinatePlot.dataset.dgCaption??graphic.caption):'';
  caption.hidden=!caption.textContent;
  // Keep the final answer available for comparison while viewing the figure.
  const unrevealedPractice=practice&&!practice.solution;
  $('diagramCompare').hidden=isG9GeometryExercise(current)||!!unrevealedPractice;
  if(unrevealedPractice)$('diagramCompareAnswer').replaceChildren();
  else $('diagramCompareAnswer').innerHTML=$('answerText').innerHTML;
  $('diagramCompareLabel').textContent=ui('finalAnswer');
  figureOpener=event?.currentTarget||document.activeElement;
  $('figureDialog').showModal();
  window.TriggleCoordinateFigures?.reflow?.($('diagramContent'));
  $('figureDialog').scrollTop=0;
  // Managed plots need their measured native SVG labels through every reopen.
  if(grade===9&&!coordinatePlot)window.TriggleNotation?.prepareSvg?.($('diagramContent'),window.TriggleG9Math?.diagramLabels);
  window.TriggleNotation?.prepare?.($('diagramCompare'));
  $('closeDiagram').focus({preventScroll:true});
  window.TriggleConcept?.attach(context,$('diagramContent'));
 }
 $('previous').onclick=$('questionTopPrevious').onclick=()=>navMove(-1);
 $('next').onclick=$('questionTopNext').onclick=()=>navMove(1);
 const focusReaderSection=element=>{
   element.scrollIntoView({block:'start'});
   element.focus({preventScroll:true});
 };
 $('questionPicker').onclick=e=>openPath('question',e.currentTarget);
 $('quickSolutionAction').onclick=()=>{
   if(practice&&!practice.solution){
     practice.solution=true;
     renderInlineFigure();
     $('figureBtn').hidden=!$('inlineFigure').hidden||!hasUsefulFigure(current);
     renderIndependentPractice();
     observeLessonMath();
   }
   focusReaderSection($('stepsRegion'));
 };
 $('g10PracticeHint').onclick=()=>{
   const hint=practice?.pair.hints[practice.hints];
   if(!hint)return;
   practice.hints++;
   appendPracticeHint(hint);
   updatePracticeHintButton();
 };
 $('allChaptersButton').onclick=()=>changeGrade(grade);
 $('markDone').onclick=()=>{if(completed.has(current.id))completed.delete(current.id);else completed.add(current.id);store('triggle.learned.v119',[...completed]);render()};
 $('homeBtn').onclick=e=>{e.preventDefault();goHome()};
 $('questionReturnBtn').onclick=()=>{
   const chapter=chapterForItem(current);
   if(!chapter)return;
   if(textbookExerciseList(chapter).some(item=>item.id===catalogueId(current))){
     openChapterSection('exercises',chapter);
     return;
   }
   const section=questionOrigin?.grade===grade&&questionOrigin?.chapterId===chapter.id&&
     ['examples','exercises'].includes(questionOrigin.section)
       ?questionOrigin.section:sectionForQuestion(current);
   openChapterSection(section,chapter);
 };
 $('browseBtn').onclick=()=>{
   if($('pathDialog').open)$('pathDialog').close();
   drawerOpen?closeDrawer():openDrawer();
 };$('closeSidebar').onclick=closeDrawer;$('backdrop').onclick=closeDrawer;
 $('search').oninput=searchSidebar;
 $('pathClose').onclick=()=>$('pathDialog').close();$('pathDialog').addEventListener('click',e=>{if(e.target===$('pathDialog'))$('pathDialog').close()});
 $('inlineFigureOpen').onclick=showDiagram;
 $('figureBtn').onclick=showDiagram;$('closeDiagram').onclick=()=>$('figureDialog').close();
 $('figureDialog').addEventListener('click',ev=>{if(ev.target===$('figureDialog'))$('figureDialog').close()});
 $('figureDialog').addEventListener('close',()=>{
   const opener=figureOpener;
   figureOpener=null;
   if(opener?.isConnected)opener.focus({preventScroll:true});
 });
 $('langEn').onclick=()=>changeLanguage('en');$('langTa').onclick=()=>changeLanguage('ta');
 function changeLanguage(v){lang=v;const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.set('lang',v);history.replaceState(history.state,'',u)}try{localStorage.setItem('triggle-language',v)}catch{}render()}
 window.addEventListener('keydown',e=>{
  if($('pathDialog').open)return;
  if(e.key==='Escape'&&drawerOpen){closeDrawer();return}
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();openDrawer($('search'));return}
  if(drawerOpen&&e.key==='Tab'){const focusable=[...$('sidebar').querySelectorAll('button:not([disabled]),input:not([disabled]),a[href],summary')].filter(el=>el.getClientRects().length);if(focusable.length){const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}
  if(e.target.matches('input,textarea,select,button')||e.target.closest('.triggle-tex,.triggle-table-wrap')||$('figureDialog').open||chapterOverview||drawerOpen||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='ArrowRight'){e.preventDefault();navMove(1)}else if(e.key==='ArrowLeft'){e.preventDefault();navMove(-1)}
 });
 window.addEventListener('popstate',()=>{if(window.TriggleStudy?.restore())return;let p=new URL(location.href).searchParams;if(androidRelease?.isExcludedRoute(new URL(location.href))){history.replaceState(null,'',androidRelease.homeUrl(new URL(location.href),location.href));p=new URL(location.href).searchParams;}else if(restrictedRoute(p)){history.replaceState(null,'',location.pathname);p=new URL(location.href).searchParams;}const g=Number(p.get('class'));grade=publicGrade(g)&&classes[g]?g:10;current=classes[grade].items.find(x=>x.id===p.get('question'))||classes[grade].items.find(x=>x.id===lastByGrade[grade])||classes[grade].items[0];homeView=!p.has('class')&&!p.has('chapter')&&!p.has('question');classIndex=!homeView&&!p.has('chapter')&&!p.has('question');chapterOverview=p.has('question')?null:chapterList().find(c=>c.id===p.get('chapter'))||null;chapterSection=chapterOverview&&validSections.has(p.get('section'))?p.get('section'):null;conceptIndex=chapterSection==='concepts'&&/^\d+$/.test(p.get('concept')||'')?Number(p.get('concept')):null;
  practice=openPractice(practiceFromRoute(p));
  $('search').value='';render();closeDrawer();resetScroll()});
 mobile.addEventListener('change',syncDrawer);remember();updateUrl(true);render();
 document.querySelector('.app-shell').inert=false;
 $('classDock').inert=false;
 document.body.classList.remove('ver-starting');
})();
