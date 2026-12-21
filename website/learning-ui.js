// Learning UI. Works with the original app state and storage; no account required.
function chooseLessonTab(tab){
  if(worker){worker.terminate();worker=null;clearTimeout(timer)}
  revealedRecall=null;s.lessonTab=tab;save();render();
}
function topicNav(){
  const p=phases[phaseFor(s.day)];
  return '<aside class="lesson-outline" aria-label="Topic outline"><h3>Course outline</h3>'+phases.map((ph,i)=>'<details '+(i===phaseFor(s.day)?'open':'')+'><summary>'+esc(ph.title)+' <small>'+phasePercent(i)+'%</small></summary><div class="outline-list">'+lessons.filter(x=>phaseFor(x.day)===i).map(x=>'<button class="'+(x.day===s.day?'current':'')+'" onclick="setDay('+x.day+')" '+(x.day===s.day?'aria-current="page"':'')+'><span>'+esc(x.title)+'</span><small>'+topicPercent(x.day)+'%</small></button>').join('')+'</div></details>').join('')+'</aside>';
}
// Subjects describe what to learn. Roadmap phases describe when to practice.
const dsaCoreDays=[6,8,9,15,16,17,18];
const dbmsCoreDays=[25,26,27,29];
const networkCoreDays=[23];
const networkFoundationIds=['network-http','tcp-udp','realtime'];
function backendCodingArea(day){return dsaCoreDays.includes(day)?'DSA · Data structures & algorithms':dbmsCoreDays.includes(day)?'DBMS & SQL':networkCoreDays.includes(day)?'Computer networks':''}
function backendTheoryArea(x){return x.category==='dsa'?'DSA · Data structures & algorithms':x.category==='dbms'?'DBMS & SQL':networkFoundationIds.includes(x.id)?'Computer networks':''}
const topicSubjects=[
 {id:'python',title:'Python & OOP',days:[1,2,3,4,5,7,10,11,12,13,14,19,20,21]},
 {id:'backend',title:'Backend engineering',days:[...dsaCoreDays,...dbmsCoreDays,...networkCoreDays,24,28,30,31,32,33,35].sort((a,b)=>a-b),groups:['dsa','dbms'],ids:[...networkFoundationIds,'api-contract','api-styles','auth-boundary']},
 {id:'architecture',title:'Software architecture',days:[79],ids:['request-flow','layering']},
 {id:'system',title:'System design',days:[78,80,81,82,84],groups:['system'],ids:['pubsub','monolith-services','cdn','gateway']},
 {id:'ml',title:'Machine learning & deep learning',days:[36,37,38,39,40,41,42,43,44,45,46,47,48,49]},
 {id:'llm',title:'LLM engineering',days:[50,51,52,53,54,55,56,57,58,59,60,61,62,63],ids:['inference']},
 {id:'rag',title:'RAG & AI agents',days:[64,65,66,67,68,69,70,71,72,73,74,75,76,77],ids:['rag-flow','agent']},
 {id:'production',title:'Production & deployment',days:[22,34,83,85]},
 {id:'interviews',title:'Interview preparation',days:[86,87,88,89,90]}
];
let curriculumMode='subjects',subjectFilter='python';
function subjectTheory(subject,x){return !!(subject.groups?.includes(x.category)||subject.ids?.includes(x.id))}
function theorySubject(x){return topicSubjects.find(v=>subjectTheory(v,x))}
function currentSubject(){return topicSubjects.find(v=>v.id===subjectFilter)||topicSubjects[0]}
function curriculumMatches(q){
 const subject=currentSubject();
 const core=lessons.filter(d=>q?(d.title+' '+d.concept+' '+backendCodingArea(d.day)+' '+topicNotes[d.day-1].map(x=>x[0]).join(' ')+' '+topicSubjects.filter(v=>v.days.includes(d.day)).map(v=>v.title).join(' ')).toLowerCase().includes(q):curriculumMode==='roadmap'?phaseFor(d.day)===phaseFilter:subject.days.includes(d.day));
 const theory=foundations.filter(x=>q?(x.title+' '+x.summary+' '+x.concept+' '+backendTheoryArea(x)+' '+x.frames.map(f=>f.title).join(' ')+' '+(theorySubject(x)?.title||'')+' '+(theorySubject(x)?.id||'')).toLowerCase().includes(q):curriculumMode==='roadmap'?false:subjectTheory(subject,x));
 return {core,theory};
}
function curriculum(){
 if(foundationDetail)return foundationPage();
 const q=topicSearch.trim().toLowerCase(),results=curriculumMatches(q);
 return heading("Topics","Browse subjects independently of your 90-day roadmap",'<div class="curriculum-total"><strong>'+totalPercent()+'%</strong><small>Core curriculum progress</small></div>')+
 '<div class="panel"><label for="topic-search">Find a topic or concept</label><div class="row wrap"><input id="topic-search" type="search" placeholder="e.g. DSA, caching, SQL, architecture" value="'+esc(topicSearch)+'" oninput="searchTopics(this.value)"><button onclick="searchTopics(\'\')">Clear</button></div><div id="curriculum-results">'+curriculumResults(results,q)+'</div></div>';
}
function chooseCurriculumMode(mode){curriculumMode=mode;topicSearch='';render()}
function chooseSubject(id){if(!topicSubjects.some(x=>x.id===id))return;curriculumMode='subjects';subjectFilter=id;topicSearch='';render()}
function chooseCurriculumPhase(i){curriculumMode='roadmap';phaseFilter=i;topicSearch='';render()}
function openCurriculumPhase(i){curriculumMode='roadmap';phaseFilter=i;topicSearch='';openPage('Curriculum')}
function chooseDsaFilter(){curriculumMode='subjects';subjectFilter='backend';topicSearch='DSA';foundationDetail=false;openPage('Curriculum')}
function curriculumResults(results,q){
 const systemList=!q&&curriculumMode==='subjects'&&currentSubject().id==='system';
 const coreCards=results.core.map(d=>({topic:d.day,kind:0,html:'<button class="daybtn" data-topic-kind="coding" onclick="setDay('+d.day+')"><div class="row"><span>Topic '+d.day+' · Coding'+(backendCodingArea(d.day)?' · '+esc(backendCodingArea(d.day)):'')+'</span><strong>'+topicPercent(d.day)+'%</strong></div><b>'+esc(d.title)+'</b><small>'+esc(topicNotes[d.day-1].map(x=>x[0]).join(' · '))+'</small>'+bar(topicPercent(d.day),100)+'</button>'}));
 const theoryCards=(systemList?systemOrderedLessons(results.theory):results.theory).map(x=>{
  const meta=systemStudyMeta(x.id),progress=s.foundationStudy[x.id]?.correct?'Recall correct':s.foundationStudy[x.id]?'Review needed':x.frames.length+' illustrations';
  return {topic:x.topic,kind:1,html:'<button class="daybtn theory-topic'+(meta?' system-topic-card':'')+'" data-topic-kind="theory" onclick="openFoundation(\''+x.id+'\')">'+(meta?'<div class="system-card-copy"><b>'+String(meta.number).padStart(2,'0')+'. '+esc(x.title)+'</b><p>'+esc(x.summary)+'</p><small>System design · '+meta.difficulty+' · ~'+meta.minutes+' min · '+esc(progress)+'</small></div>':'<div class="row wrap"><span>Visual theory · '+esc(backendTheoryArea(x)||theorySubject(x)?.title||x.group)+'</span><small>'+progress+'</small></div><b>'+esc(x.title)+'</b><small>'+esc(x.summary)+'</small>')+'</button>'};
 });
 const cards=systemList?[...theoryCards,...coreCards]:[...coreCards,...theoryCards].sort((a,b)=>curriculumMode==='subjects'?b.kind-a.kind:a.topic-b.topic||a.kind-b.kind);
 const modeButtons='<div class="tabs topic-mode" aria-label="Browse topics by">'+btn('Subjects',"chooseCurriculumMode('subjects')",!q&&curriculumMode==='subjects'?'selected':'')+btn('90-day roadmap',"chooseCurriculumMode('roadmap')",!q&&curriculumMode==='roadmap'?'selected':'')+'</div>';
 const filters=curriculumMode==='roadmap'?'<div class="tabs" aria-label="Roadmap phases">'+phases.map((ph,i)=>btn(esc(ph.title)+' · '+phasePercent(i)+'%',"chooseCurriculumPhase("+i+")",!q&&phaseFilter===i?"selected":"")).join("")+'</div>':curriculumMode==='subjects'?'<div class="tabs subject-tabs" aria-label="Subjects">'+topicSubjects.map(v=>btn(esc(v.title),"chooseSubject('"+v.id+"')",!q&&subjectFilter===v.id?'selected':'')).join('')+'</div>':'';
 return modeButtons+filters+'<div class="row wrap"><h2>'+esc(q?'Search results':curriculumMode==='roadmap'?phases[phaseFilter].title:currentSubject().title)+'</h2><small>'+results.core.length+' coding · '+results.theory.length+' theory</small></div><div class="daylist'+(systemList?' system-serial':'')+'">'+cards.map(x=>x.html).join('')+(cards.length?'':'<p>No topics match. Try a broader term.</p>')+'</div>';
}
function searchTopics(value){
 topicSearch=value;const q=value.trim().toLowerCase();$('curriculum-results').innerHTML=curriculumResults(curriculumMatches(q),q);if($('topic-search').value!==value)$('topic-search').value=value;
}
function markConcept(i,checked){(s.conceptRead[s.day]??={})[i]=checked;if(checked)noteStudy("concept review");save();render()}
function selectConcept(i){s.conceptChoice[s.day]=i;save();render()}
function lessonLearn(){
  const notes=topicNotes[s.day-1],i=Math.max(0,Math.min(notes.length-1,Number(s.conceptChoice[s.day]||0))),[title,explain,example]=notes[i],c=coreLessons[s.day-1];
  return '<div class="panel"><div class="row wrap"><h2>Learn the concept</h2><small>Concept '+(i+1)+' of '+notes.length+' · '+notes.filter((_,j)=>s.conceptRead[s.day]?.[j]).length+' reviewed</small></div><div class="concept-buttons">'+notes.map((n,j)=>'<button class="'+(j===i?'selected':'')+'" aria-pressed="'+(j===i)+'" onclick="selectConcept('+j+')">'+esc(n[0])+(s.conceptRead[s.day]?.[j]?' ✓':'')+'</button>').join('')+'</div><article class="concept-item"><h3>'+esc(title)+'</h3><p>'+esc(explain)+'</p><div class="example"><b>Everyday example</b><p>'+esc(example)+'</p></div></article><label class="check"><input type="checkbox" '+(s.conceptRead[s.day]?.[i]?'checked':'')+' onchange="markConcept('+i+',this.checked)">I can explain this concept in my own words.</label><div class="row wrap"><button onclick="selectConcept('+Math.max(0,i-1)+')" '+(i===0?'disabled':'')+'>Previous concept</button><button class="primary" onclick="'+(i===notes.length-1?"chooseLessonTab(\'Recall\')":"selectConcept("+(i+1)+")")+'">'+(i===notes.length-1?'Recall without notes':'Next concept')+'</button></div></div>'+
  (c?'<div class="panel section"><h2>Worked code example</h2><pre>'+esc(c[1])+'</pre><p><b>Predict:</b> '+esc(c[2])+'</p><details><summary>Common mistake</summary>'+esc(c[3])+'</details></div>':advancedTip(s.day)?'<details class="panel section"><summary>Learning tip</summary><p>'+esc(advancedTip(s.day))+'</p></details>':'')+
  '<details class="panel section"><summary>Reference sheet (after recall)</summary><dl class="reference-list">'+notes.map(([t,e,x])=>'<dt>'+esc(t)+'</dt><dd>'+esc(e)+' <span class="muted">'+esc(x)+'</span></dd>').join('')+'</dl>'+btn('Download reference sheet','downloadReference()')+resourceLinks(day())+'</details>'+mathCard(day())+foundationLinks(s.day);
}
function downloadReference(){download('topic-'+s.day+'-reference.md','# '+day().title+'\n\n'+topicNotes[s.day-1].map(([t,e,x])=>'## '+t+'\n'+e+'\nExample: '+x).join('\n\n'))}
function visualValue(){const m=visualModels[s.day];return visualInput===null?m.value:visualInput}
function setVisualInput(value){visualInput=Number(value);visualStep=0;updateVisual()}
function stepVisual(delta){const frames=visualModels[s.day].frames(visualValue());visualStep=Math.max(0,Math.min(frames.length-1,visualStep+delta));updateVisual()}
function frameMarkup(){
  const m=visualModels[s.day],frames=m.frames(visualValue()),f=frames[visualStep];
  return '<div class="row wrap"><small>Step '+(visualStep+1)+' of '+frames.length+'</small><strong>'+esc(f.code)+'</strong></div><div class="trace-cells">'+(f.cells.length?f.cells.map(([a,b])=>'<div><small>'+esc(a)+'</small><b>'+esc(b)+'</b></div>').join(''):'<span class="muted">Empty</span>')+'</div><p role="status">'+esc(f.note)+'</p><div class="row wrap"><button onclick="stepVisual(-1)" '+(visualStep===0?'disabled':'')+'>Back</button><button class="primary" onclick="stepVisual(1)" '+(visualStep===frames.length-1?'disabled':'')+'>Next step</button><button onclick="visualStep=0;updateVisual()">Reset</button></div>';
}
function updateVisual(){$('visual-value').textContent=visualValue();$('visual-frame').innerHTML=frameMarkup()}
function lessonVisual(){
  const m=visualModels[s.day],c=coreLessons[s.day-1];
  if(!m)return '<div class="panel"><h2>Worked example</h2><p class="muted">Predict the result before practicing.</p>'+(c?'<pre>'+esc(c[1])+'</pre><p>'+esc(c[2])+'</p>':topicNotes[s.day-1].map(n=>'<div class="example"><b>'+esc(n[0])+'</b><p>'+esc(n[2])+'</p></div>').join(''))+btn('Practice this topic','chooseLessonTab(\'Practice\')','primary')+'</div>';
  const frames=m.frames(visualValue());visualStep=Math.min(visualStep,frames.length-1);
  return '<div class="panel"><h2>'+esc(m.title)+'</h2><p class="muted">Change the input, predict the result, then step through the computation.</p><label for="visual-input">'+esc(m.label)+': <strong id="visual-value">'+visualValue()+'</strong></label><input id="visual-input" type="range" min="'+m.min+'" max="'+m.max+'" value="'+visualValue()+'" oninput="setVisualInput(this.value)"><div id="visual-frame" class="trace-frame">'+frameMarkup()+'</div><div class="line">'+btn('Try coding it','chooseLessonTab(\'Practice\')','primary')+'</div></div>';
}
function quizKey(d,i){return d+':'+i}
function answerQuiz(i,choice){
  const q=topicQuizzes[s.day][i],k=quizKey(s.day,i),prev=s.quiz[k]||{},correct=choice===q[2];
  noteStudy("quiz attempt");s.quiz[k]={choice,correct,attempts:(prev.attempts||0)+1};
  const old=s.review[k]||{};
  s.review[k]=scheduleRecall({...old,rating:prev.correct===false?'missed':prev.correct?'remembered':undefined},correct?'remembered':'missed',Date.now());save();render();
}
function reviewDue(){return Object.entries(s.review).filter(([k,v])=>Number(v.due)<=Date.now()&&topicQuizzes[Number(k.split(':')[0])]?.[Number(k.split(':')[1])])}
function knowledgeCheck(){return '<div class="panel section"><h2>Explain it yourself</h2><p>'+esc(day().question)+'</p><textarea id="qanswer" placeholder="Answer independently first..." oninput="s.answers[s.day]=this.value;if(this.value.trim())noteStudy(\'knowledge answer\');save();refreshProgress()">'+esc(s.answers[s.day]||'')+'</textarea><details><summary>Reference explanation</summary>'+esc(day().answer)+'</details></div>'}
function lessonQuiz(){
  const qs=topicQuizzes[s.day]||[],correct=qs.filter((_,i)=>s.quiz[quizKey(s.day,i)]?.correct).length;
  return '<div class="panel"><div class="row wrap"><h2>Quick quiz</h2><strong>'+correct+' / '+qs.length+' correct</strong></div>'+qs.map(([q,choices,answer,why],i)=>{
    const k=quizKey(s.day,i),stored=s.quiz[k],due=s.review[k]?.due<=Date.now(),prev=stored?.correct&&due?null:stored;
    return '<div class="quiz-question"><h3>'+esc(q)+'</h3><div class="quiz-options">'+choices.map((x,j)=>'<button onclick="answerQuiz('+i+','+j+')" class="'+(prev?.choice===j?(prev.correct?'correct':'incorrect'):'')+'" aria-pressed="'+(prev?.choice===j)+'">'+esc(x)+'</button>').join('')+'</div>'+(prev?'<p role="status" class="'+(prev.correct?'good-text':'bad-text')+'">'+(prev.correct?'Correct. ':'Not quite. ')+esc(prev.correct?why:'Try another answer; check the concept.')+'</p>':'')+(prev?.correct?'<p class="muted">Review '+(due?'due now':'scheduled')+'</p>':'')+(due&&stored?.correct?'<p class="muted">Review due: answer again without notes.</p>':'')+'</div>';
  }).join('')+'</div>'+knowledgeCheck();
}
function openReview(k){const d=Number(k.split(':')[0]);setDay(d);chooseLessonTab('Quiz')}
function reviewPanel(){
  const due=reviewDue();
  return '<div class="panel section"><div class="row wrap"><h2>Spaced review</h2><strong>'+due.length+' due</strong></div>'+(due.length?due.map(([k])=>{const [d,i]=k.split(':').map(Number);return '<div class="line row wrap"><div><b>'+esc(lessons[d-1].title)+'</b><br><small>'+esc(topicQuizzes[d][i][0])+'</small></div>'+btn('Open quiz','openReview(\''+k+'\')')+'</div>'}).join(''):'<p>No questions due. Complete a quiz to start reviewing.</p>')+'</div>';
}
function practiceContent(){
  const full=originalPractice(),start=full.indexOf('<h2 class="section exercise-heading">');return full.slice(start);
}
function practice(){
  const tabs=['Learn','Visualize','Practice','Recall','Quiz'],active=tabs.includes(s.lessonTab)?s.lessonTab:'Learn';
  return heading(esc(day().title),phases[phaseFor(s.day)].title+' · Topic '+s.day+' of 90','<div class="row"><button onclick="setDay('+(s.day-1)+')" '+(s.day===1?'disabled':'')+'>Previous</button><button onclick="setDay('+(s.day+1)+')" '+(s.day===90?'disabled':'')+'>Next</button></div>')+
  '<div class="panel topic-progress">'+progressLabel()+'</div><div class="lesson-layout">'+topicNav()+'<div class="lesson-main"><div class="lesson-tabs" aria-label="Lesson mode">'+tabs.map(t=>'<button aria-pressed="'+(t===active)+'" class="'+(t===active?'selected':'')+'" onclick="chooseLessonTab(\''+t+'\')">'+t+'</button>').join('')+'</div>'+({Learn:lessonLearn,Visualize:lessonVisual,Practice:practiceContent,Recall:lessonRecall,Quiz:lessonQuiz}[active])()+'</div></div>';
}
function saveTakeHome(i){const v=$('take-home-'+i).value.trim();s.takeHome[i]=v;if(v)noteStudy("assessment");save();toast('Assessment evidence saved locally.')}
function competencyPanel(){
  const rows=lessons.map(d=>{
    const qs=topicQuizzes[d.day]||[];
    const attempted=qs.filter((_,i)=>s.quiz[quizKey(d.day,i)]).length;
    const wrong=qs.filter((_,i)=>{const a=s.quiz[quizKey(d.day,i)];return a&&!a.correct}).length;
    const due=qs.filter((_,i)=>{const a=s.review[quizKey(d.day,i)];return a&&Number(a.due)<=Date.now()}).length;
    return {day:d.day,title:d.title,attempted,wrong,due,total:qs.length};
  });
  const priorities=rows.filter(x=>x.wrong||x.due).sort((a,b)=>b.wrong-a.wrong||b.due-a.due||a.day-b.day);
  const attempted=rows.reduce((n,x)=>n+x.attempted,0),total=rows.reduce((n,x)=>n+x.total,0);
  return '<div class="panel section"><h2>Targeted revision</h2><p>'+attempted+' / '+total+' quiz questions attempted. Quiz results are evidence of recall, not proof of coding mastery.</p>'+(priorities.length?priorities.map(x=>'<div class="line row wrap"><div><b>Day '+x.day+' · '+esc(x.title)+'</b><br><small>'+x.wrong+' currently incorrect · '+x.due+' due for review</small></div>'+btn('Review topic','setDay('+x.day+')')+'</div>').join(''):'<p>No incorrect or due answers recorded. Unattempted questions are not assessed.</p>')+'</div>';
}
function assessment(){
  return originalAssessment()+transferAssessmentPanel()+integratedLabPanel()+competencyPanel()+dailyRevisionPanel()+'<div class="panel section"><h2>Independent practice challenges</h2>'+takeHomes.map((x,i)=>'<details><summary>'+esc(x.title)+' · '+x.time+' min</summary><p>'+esc(x.brief)+'</p><ul>'+x.checks.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ul><label for="take-home-'+i+'">Your test results or implementation evidence</label><textarea id="take-home-'+i+'">'+esc(s.takeHome[i]||'')+'</textarea><div class="row wrap">'+btn('Save evidence','saveTakeHome('+i+')')+btn('Review related topic','setDay('+x.topic+')')+'</div></details>').join('')+'</div>';
}
function interview(){
  const cats=[...new Set(interviews.map(x=>x[0]))],q=interviews[interviewIndex],v=s.interview[interviewIndex]||{},ids=interviews.map((x,i)=>i).filter(i=>!queryCategory||interviews[i][0]===queryCategory);
  return heading("Technical interview practice","",btn("Back to assessments","openPage('Assessments')"))+'<section class="panel"><label for="interview-category">Filter question bank</label><select id="interview-category" onchange="filterInterviews(this.value)"><option value="">All topics</option>'+cats.map(c=>'<option '+(queryCategory===c?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select></section><div class="grid split section"><div class="panel"><div class="row wrap"><span class="pill">'+esc(q[0])+'</span><small>'+ (ids.indexOf(interviewIndex)+1)+' / '+ids.length+'</small></div><h2>'+esc(q[1])+'</h2><textarea aria-label="Your answer" oninput="(s.interview[interviewIndex]??={} ).answer=this.value;if(this.value.trim())noteStudy(\'interview answer\');save()">'+esc(v.answer||'')+'</textarea><details><summary>Reference answer</summary>'+esc(q[2])+'</details><label class="check"><input type="checkbox" '+(v.mastered?'checked':'')+' onchange="(s.interview[interviewIndex]??={}).mastered=this.checked;save();render()">I can explain this independently.</label><div class="row wrap">'+btn('Previous','moveInterview(-1)')+btn('Next','moveInterview(1)','primary')+'</div></div><div class="panel"><h2>Question bank</h2><small>'+ids.filter(i=>s.interview[i]?.mastered).length+' / '+ids.length+' reviewed</small><div class="outline-list">'+ids.map(i=>'<button class="'+(i===interviewIndex?'current':'')+'" onclick="interviewIndex='+i+';render()">'+esc(interviews[i][1])+(s.interview[i]?.mastered?' ✓':'')+'</button>').join('')+'</div></div></div>';
}
function filterInterviews(cat){queryCategory=cat;interviewIndex=interviews.findIndex(x=>!cat||x[0]===cat);render()}
function moveInterview(delta){const ids=interviews.map((x,i)=>i).filter(i=>!queryCategory||interviews[i][0]===queryCategory);interviewIndex=ids[Math.max(0,Math.min(ids.length-1,ids.indexOf(interviewIndex)+delta))];render()}
function overview(){return originalOverview()+dailyRevisionPanel()}
function indentEditor(){const e=$('editor');if(!e)return;e.setRangeText('    ',e.selectionStart,e.selectionEnd,'end');e.dispatchEvent(new Event('input',{bubbles:true}));e.focus()}

// Topic-specific guidance for advanced lessons and local exercises.
const advancedTips=[
  "Inspect git status and git diff before staging. Resolve merge markers, then rerun the script before committing.",
  "Use curl -i to check headers and status as well as the JSON body. Repeat requests to examine idempotency.",
  "Define the request schema first. Write one valid request and one invalid request before adding database logic.",
  "Start with a tiny fixture containing users with and without tickets. Check which rows INNER JOIN and LEFT JOIN preserve.",
  "Check grouping on a hand-calculated fixture. Do not average averages unless the groups have equal sizes.",
  "Use a UNIQUE constraint for duplicates, not a check-then-insert race. Compare query plans on the same data.",
  "Test invalid input, missing records and duplicate IDs, not just successful requests.",
  "Run migrations against an empty database and an existing fixture. Verify that data survives the schema change.",
  "Use a maintained password-hashing library. Never log plaintext passwords or signing keys.",
  "Get the user identity from verified credentials, not a request body. Test access using a different account.",
  "Compare the same I/O workload with a bounded number of concurrent tasks. Blocking calls inside async functions still block.",
  "Assume a job might be delivered twice. Save its idempotency key and retry only recoverable failures.",
  "Pin dependencies, keep secrets outside images, and make the same test command run locally and in CI.",
  "Build the smallest complete endpoint first. Add negative tests before refactoring.",
  "Write the array shapes beside each operation; handle zero-norm vectors before dividing.",
  "Inspect dtypes before cleaning. Fit preprocessing on training data only when a predictive model is involved.",
  "Check the gradient on a tiny dataset. If loss increases, inspect the sign and reduce the learning rate.",
  "Keep the held-out set untouched while selecting parameters. Compare against a mean-prediction baseline.",
  "A threshold changes precision and recall, not the underlying predicted probabilities. Inspect a confusion matrix.",
  "Compare models on identical folds. Fit preprocessing separately within each fold.",
  "Split by group or time when examples are related; do not let information from the test set enter training.",
  "Annotate layer input and output shapes. Check the forward calculation on a single tiny example.",
  "Compare analytical gradients with finite differences on several parameters before training.",
  "Try a single batch first. Check for finite loss and clear gradients before each optimizer step.",
  "Verify channel order and output dimensions. Inspect misclassified images rather than relying on accuracy alone.",
  "Trace a short sequence one time step at a time. Check when hidden state must be reset.",
  "Use identical preprocessing during training and serving. Check that single and batch predictions agree.",
  "Record seed, data split and model configuration so another run can reproduce your result.",
  "Start with a tiny vocabulary and one merge. Verify decoding recovers the original text exactly.",
  "Normalize vectors before comparing cosine similarity. Similarity does not by itself prove factual relevance.",
  "Inspect attention scores before softmax. Apply masks to logits and check each valid row sums to one.",
  "Keep residual dimensions compatible. Verify an earlier token's output cannot depend on a future token.",
  "Shift inputs and labels by one token. Verify the target sequence before computing loss.",
  "Use the same model and prompt when changing sampling parameters. Fix the seed for repeatable comparisons.",
  "Test causal masking by changing future tokens and comparing earlier outputs.",
  "Separate model loading from warm inference latency. Record context length and peak GPU memory.",
  "Validate received output against the schema; never treat plausible-looking JSON as guaranteed valid.",
  "Fix the held-out examples and scoring criteria before editing prompts.",
  "Print trainable versus total parameters. Use a small dataset and confirm the base weights remain frozen.",
  "Measure memory and output quality as well as latency. Keep the workload identical across configurations.",
  "Use bounded timeouts and retries. Mock slow, malformed and unavailable model responses.",
  "Change one inference setting at a time and report cold-start and warm measurements separately.",
  "Preserve source and chunk IDs through parsing. Inspect chunk boundaries for lost context.",
  "Start with brute force as a correctness baseline before introducing an approximate index.",
  "Compare lexical and semantic rankings independently before combining them; use fixed labeled queries.",
  "Measure candidate recall before reranking. A reranker cannot recover a document it never receives.",
  "Check every citation against retrieved evidence. Abstain when the evidence does not support the complete answer.",
  "Separate retrieval recall, answer correctness and unsupported-question safety.",
  "Filter by permitted metadata before returning results. Include a negative access test.",
  "Validate arguments against the tool schema. Restrict available tools and cap execution steps.",
  "Persist after completed transitions. Simulate interruption between steps and verify recovery.",
  "Start with one read-only tool. Check its input schema and error responses before connecting a model.",
  "Enforce authorization outside the model. Test missing, expired and wrong-user approvals.",
  "Treat document text as untrusted data. Verify embedded instructions cannot trigger privileged actions.",
  "Test successful tasks, tool errors, denied actions and step-limit exhaustion separately.",
  "Draw allowed state transitions first. Check that failed or denied tools cannot silently produce successful outcomes.",
  "State units for every estimate. Distinguish average load from peak load.",
  "Define interfaces by their inputs and outputs. Mock only external dependencies when testing behavior.",
  "Start from requirements and the request path. Add queues or caches only when a specific bottleneck justifies them.",
  "Retry only transient failures with a bounded policy. Make repeated operations safe before retrying.",
  "Trace a write and a stale read on two replicas. State which consistency guarantee your design provides.",
  "Use request IDs to connect logs and traces. Measure percentiles from individual request durations.",
  "Warm up consistently, keep the workload fixed and change one variable at a time.",
  "Verify health checks and rollback before release. Keep secrets out of source and container images.",
  "Explain a brute-force solution first, then improve it. Test empty input, duplicates and boundaries.",
  "State the target metric and leakage risks before selecting a model; compare against a simple baseline.",
  "Specify retrieval, generation and tool safety checks separately. Explain what happens when evidence is absent.",
  "Clarify requirements, estimate load, draw the primary request path, then discuss failures and trade-offs.",
  "Use unseen tasks and record reproducible results. Identify weaknesses rather than treating completion as mastery."
];
function advancedTip(d){return advancedTips[d-22]||""}

// Retrieval practice: earlier successful answers are not postponed by repeated clicks.
const reviewIntervals=[1,3,7,14,30].map(d=>d*86400000);
function scheduleRecall(old,rating,now){
  const hasDue=Number.isFinite(old?.due),stage=Math.max(0,Math.min(reviewIntervals.length-1,Number.isInteger(old?.stage)?old.stage:0));
  if(rating==='missed')return {stage:0,due:now};
  if(rating==='partial')return {stage:0,due:now+reviewIntervals[0]};
  if(hasDue&&old.due>now)return {stage,due:old.due};
  const next=hasDue&&old.due<=now&&old.rating!=='missed'&&old.rating!=='partial'?Math.min(stage+1,reviewIntervals.length-1):0;
  return {stage:next,due:now+reviewIntervals[next]};
}
function validRecallKey(k){const [d,i]=k.split(':').map(Number);return Number.isInteger(d)&&Number.isInteger(i)&&i>=0&&!!topicNotes[d-1]?.[i]}
function recallKey(){return s.day+':'+Math.max(0,Math.min(topicNotes[s.day-1].length-1,Number(s.conceptChoice[s.day]||0)))}
let revealedRecall=null;
function recallDraft(value){const k=recallKey();s.recall[k]={...(s.recall[k]||{}),draft:value};revealedRecall=null;const b=$('recall-reveal');if(b)b.disabled=!value.trim();save()}
function revealRecall(){if(!String(s.recall[recallKey()]?.draft||'').trim())return;revealedRecall=recallKey();render()}
function rateRecall(rating){
  const k=recallKey(),record=s.recall[k]||{};
  if(revealedRecall!==k||!['missed','partial','remembered'].includes(rating)||!String(record.draft||'').trim())return;
  s.recall[k]={...scheduleRecall(record,rating,Date.now()),rating,attempts:(record.attempts||0)+1,lastAnswer:record.draft,draft:''};
  revealedRecall=null;noteStudy('free recall');save();render();
}
function pickRecall(i){revealedRecall=null;selectConcept(i)}
function openRecall(k){if(!validRecallKey(k))return;const [d,i]=k.split(':').map(Number);setDay(d);s.conceptChoice[d]=i;revealedRecall=null;chooseLessonTab('Recall')}
function lessonRecall(){
  const notes=topicNotes[s.day-1],k=recallKey(),i=Number(k.split(':')[1]),[term,explanation,example]=notes[i],r=s.recall[k]||{},shown=revealedRecall===k;
  return '<section class="panel"><div class="row wrap"><h2>Recall without notes</h2><small>Concept '+(i+1)+' of '+notes.length+'</small></div><p>From memory, explain what this means, when you would use it, and give or trace an example. Then compare with the reference.</p><h3>'+esc(term)+'</h3><textarea id="recall-draft" aria-label="Your recall answer" placeholder="Explain the logic in your own words…" oninput="recallDraft(this.value)" '+(shown?'readonly':'')+'>'+esc(r.draft||'')+'</textarea><button id="recall-reveal" onclick="revealRecall()" '+(!String(r.draft||'').trim()||shown?'disabled':'')+'>Compare with reference</button>'+
    (shown?'<div class="example section"><h3>Reference</h3><p>'+esc(explanation)+'</p><p><b>Example:</b> '+esc(example)+'</p><p>Rate your recall honestly. A rating is self-assessed, not a verified test.</p><div class="row wrap">'+btn('Missed','rateRecall(\'missed\')')+btn('Partly correct','rateRecall(\'partial\')')+btn('Remembered independently','rateRecall(\'remembered\')','primary')+'</div></div>':'')+
    (r.rating?'<p class="muted">Last self-rating: '+esc(r.rating)+' · '+(r.due<=Date.now()?'Review due':'Next review '+new Date(r.due).toLocaleDateString())+'</p>':'')+
    '<div class="row wrap section"><button onclick="pickRecall('+Math.max(0,i-1)+')" '+(i===0?'disabled':'')+'>Previous</button><button onclick="pickRecall('+Math.min(notes.length-1,i+1)+')" '+(i===notes.length-1?'disabled':'')+'>Next recall</button>'+btn('Practice this topic','chooseLessonTab(\'Practice\')','primary')+'</div></section>';
}
function revisionItems(now=Date.now()){
  const items=foundationDue(now);
  for(const [k,v] of Object.entries(s.review||{})){const [d,i]=k.split(':').map(Number),q=topicQuizzes[d]?.[i];if(q&&Number(v.due)<=now)items.push({kind:'quiz',key:k,title:q[0],day:d,due:v.due,priority:s.quiz[k]?.correct?2:0})}
  for(const [k,v] of Object.entries(s.recall||{})){if(!validRecallKey(k)||!Number.isFinite(v.due)||v.due>now)continue;const [d,i]=k.split(':').map(Number);items.push({kind:'recall',key:k,title:topicNotes[d-1][i][0],day:d,due:v.due,priority:v.rating==='missed'?0:2})}
  for(const [k,v] of Object.entries(s.practiceHistory||{})){const [d,n=1]=k.split(':').map(Number),x=lessons[d-1]&&exerciseList(lessons[d-1])[n-1];if(x&&v.status==='failed')items.push({kind:'coding',key:k,title:x.title,day:d,due:v.at,priority:1})}
  return items.sort((a,b)=>a.priority-b.priority||a.due-b.due||a.day-b.day||a.key.localeCompare(b.key));
}
function openCodingReview(k){const [d,n=1]=k.split(':').map(Number);if(!lessons[d-1]||!exerciseList(lessons[d-1])[n-1])return;setDay(d);chooseExercise(n-1)}
function dailyRevisionPanel(){
  const all=revisionItems(),queue=all.slice(0,6);
  return '<section class="panel section"><div class="row wrap"><h2>Daily revision</h2><strong>'+all.length+' due</strong></div><p class="muted">Start with missed concepts and failed coding tasks. Answer from memory before reopening notes.</p>'+ (queue.length?queue.map(x=>'<div class="row line wrap"><div><b>'+esc(x.title)+'</b><br><small>'+esc(x.subtitle||lessons[x.day-1].title)+' · '+esc(x.kind)+'</small></div>'+btn('Review',({quiz:'openReview',recall:'openRecall',coding:'openCodingReview',foundation:'openFoundationReview'}[x.kind])+'(\''+x.key+'\')')+'</div>').join(''):'<p>Nothing due yet. Complete recall, quizzes and coding tests to build your revision queue.</p>')+(all.length>queue.length?'<p class="muted">Showing the first six. Complete these to move through the queue.</p>':'')+'</section>';
}

// Scaffold fading: one hint at a time, reference only after the approach and trace.
function hintStage(k){return Math.max(0,Math.min(3,Number(s.hintUse[k])||0))}
function advanceHint(){const k=exerciseKey();if(s.independentMode)return;s.hintUse[k]=Math.min(3,hintStage(k)+1);save();render()}
function setIndependentMode(on){if(worker){worker.terminate();worker=null;clearTimeout(timer)}s.independentMode=!!on;save();render()}
function practiceOutcome(passed,independent,hints,now){return {status:passed?'passed':'failed',at:now,independentPass:!!(passed&&independent&&!Number(hints))}}
function practiceGuidance(d,k){
 const stage=hintStage(k),sample=s.independentMode?d.tests.slice(0,1):d.tests,record=s.practiceHistory[k];
 return '<div class="line"><label class="check"><input id="independent-mode" type="checkbox" '+(s.independentMode?'checked':'')+' onchange="setIndependentMode(this.checked)">Independent challenge mode</label><p class="muted">'+(s.independentMode?'Try unaided. Only the first example is shown; all tests still run. Tests are local, not secret.':'Predict an output, outline the steps, then implement. Reveal hints only if stuck.')+'</p><h3>Expected behavior</h3>'+sample.map(t=>'<pre>'+esc(t[0])+' → '+esc(pyLiteral(t[1]))+'</pre>').join('')+'</div>'+
 (s.independentMode?'': '<div class="line"><h3>Progressive hints</h3>'+(stage>=1?'<p><b>Approach:</b> '+esc(d.hint)+'</p>':'')+(stage>=2?'<p><b>Trace:</b> Work through this expression by hand. Record the changing values, then consider an empty input, a boundary, or a relevant error case.</p><pre>'+esc(d.tests[0][0])+'</pre>':'')+(stage>=3?'<p><b>Reference:</b> Explain why each line works, then close the notes and rewrite it.</p><pre>'+esc(d.signature.endsWith(':')?d.solution:'def '+d.signature+':\n    '+d.solution)+'</pre>':'')+(stage<3?btn(['Reveal approach','Reveal trace hint','Reveal reference solution'][stage],'advanceHint()'):'')+'</div>')+
 (record?.independentPass?'<p class="good-text">Browser tests passed in independent mode with no recorded hints. This is not proof of unseen mastery.</p>':'');
}

function startTransfer(dayNumber){
  const list=exerciseList(lessons[dayNumber-1]),index=list.findIndex(x=>x.kind==='Transfer challenge');
  if(index<0)return;setDay(dayNumber);s.independentMode=true;chooseExercise(index);
}
function transferAssessmentPanel(){
  return '<section class="panel section"><h2>Weekly independent logic challenges</h2><p class="muted">Try without notes or hints. Each challenge combines concepts in a different context. These are small executable checks, not a certification of production engineering competence.</p>'+Object.values(transferChallenges).map(c=>{
    const list=exerciseList(lessons[c.day-1]),idx=list.findIndex(x=>x.kind==='Transfer challenge'),key=c.day+':'+(idx+1),record=s.practiceHistory[key],status=record?.independentPass&&s.passed[key]?'Independent-mode test pass':s.passed[key]?'Tests passed':record?.status==='failed'?'Retry needed':'Not verified';
    return '<div class="line row wrap"><div><b>Topic '+c.day+' · '+esc(c.title)+'</b><br><small>'+esc(status)+' · '+c.tests.length+' cases</small></div>'+btn('Start challenge','startTransfer('+c.day+')')+'</div>';
  }).join('')+'</section>';
}

function downloadLab(index,kind){
 const lab=integratedLabs[index];if(!lab)return;
 if(kind==='starter')download('lab.py',lab.starter);
 else if(kind==='tests')download('test_lab.py',lab.tests);
 else if(kind==='guide')download(lab.id+'-README.md','# '+lab.title+'\n\n'+lab.brief+'\n\n## Goals\n'+lab.goals.map(g=>'- '+g).join('\n')+'\n\n## Run\nSave lab.py and test_lab.py together in a new directory. Create and activate a fresh Python 3.12 virtual environment.\n\n```bash\n'+(lab.packages.length?'python -m pip install '+lab.packages.map(x=>'"'+x+'"').join(' ')+'\n':'')+'python -m unittest -v test_lab\n```\n\nImplement TODOs; record actual test output and one limitation. Passing these cases is not proof of production readiness.');
}
function saveLabEvidence(i){const value=$('lab-evidence-'+i).value.trim();s.labEvidence[integratedLabs[i].id]=value;if(value)noteStudy('integrated lab evidence');save();toast('Self-reported lab evidence saved.')}
function integratedLabPanel(){
 return '<section class="panel section"><h2>Integrated practical labs</h2><p class="muted">Run these projects locally in separate environments. Download the starter, tests and guide. Tests are executable but the academy cannot verify your local results automatically.</p>'+integratedLabs.map((l,i)=>'<details class="line"><summary>'+esc(l.title)+' · '+l.minutes+' min</summary><p>'+esc(l.brief)+'</p><ul>'+l.goals.map(g=>'<li>'+esc(g)+'</li>').join('')+'</ul><p><b>Dependencies:</b> '+esc(l.packages.join(', ')||'Python standard library')+'</p><div class="row wrap">'+btn('Download starter','downloadLab('+i+',\'starter\')')+btn('Download tests','downloadLab('+i+',\'tests\')')+btn('Download guide','downloadLab('+i+',\'guide\')')+btn('Review topic','setDay('+l.topic+')')+'</div><label for="lab-evidence-'+i+'">Actual test output and limitation (self-reported)</label><textarea id="lab-evidence-'+i+'">'+esc(s.labEvidence[l.id]||'')+'</textarea>'+btn('Save lab evidence','saveLabEvidence('+i+')')+'</details>').join('')+'</section>';
}

