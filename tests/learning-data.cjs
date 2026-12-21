const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
const root=path.join(__dirname,'..','website'),context=vm.createContext({console,Date,URL,Math,document:{querySelector:()=>({}),getElementById:()=>null},window:{},setTimeout:()=>0});
function load(file){vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file})}
for(const file of ['curriculum.js','problems.js','math.js','practice-bank.js','teaching.js','topic-notes.js','learning-plus.js','labs.js','foundations.js','foundation-expansion.js','dsa-foundations.js','system-sketches.js','learning-ui.js','study.js'])load(file);
const app=fs.readFileSync(path.join(root,'app.js'),'utf8').split('const mobileQuery=')[0];vm.runInContext(app,context);
const evaluate=code=>vm.runInContext(code,context);
assert.equal(evaluate('lessons.length'),90);
assert.equal(evaluate('Object.keys(topicQuizzes).length'),90);
assert.equal(evaluate('Object.keys(visualModels).length'),24);
const data=JSON.parse(evaluate('JSON.stringify({quizzes:topicQuizzes,bonus:bonusDrills,debug:Object.values(debugDrills)})'));
let qcount=0;
for(const [d,qs] of Object.entries(data.quizzes))for(const [question,choices,correct,why] of qs){assert(question&&why);assert(choices.length>=2&&correct>=0&&correct<choices.length);assert.equal(new Set(choices).size,choices.length);qcount++}
const code=evaluate('Object.values(visualModels).every(m=>Array.from({length:m.max-m.min+1},(_,i)=>m.min+i).every(v=>{const f=m.frames(v);return f.length>0&&f.every(x=>x.code&&x.note&&Array.isArray(x.cells)&&x.cells.every(c=>c.length===2&&c[1]!==undefined))}))');
assert(code);
const drills=[...data.bonus,...data.debug];let ntests=0;
for(const d of drills){const source=d.signature.endsWith(':')?d.solution:'def '+d.signature+':\n    '+d.solution;const payload=JSON.stringify(d.tests);const result=cp.spawnSync('python',['-c',source+'\nimport json\nfor expr,expected in json.loads('+JSON.stringify(payload)+'):\n    actual=eval(expr)\n    assert actual==expected, (expr,actual,expected)'],{encoding:'utf8'});assert.equal(result.status,0,d.title+' '+result.stderr);ntests+=d.tests.length;}
for(let i=1;i<=90;i++){
 evaluate('s.day='+i+';visualInput=null;visualStep=0;');
 for(const view of ['lessonLearn()','lessonRecall()','lessonVisual()','lessonQuiz()','originalPractice()','topicNav()'])assert(evaluate(view).length>150,view+' day '+i);
}
for(const view of ['overview()','curriculum()','assessment()','interview()','dsa()'])assert(evaluate(view).length>150);
assert.equal(evaluate('s.day=1;topicPercent(1)'),0);
assert.equal(evaluate('s.passed["1:4"]=true;topicPercent(1)'),0);
assert.equal(evaluate('s.answers[1]="x";s.passed["1"]=true;s.passed["1:2"]=true;s.passed["1:3"]=true;topicPercent(1)'),100);
console.log('PASS: '+qcount+' quiz questions; '+drills.length+' new drills / '+ntests+' Python assertions; 90 topics × 5 views; 24 visual models across all inputs; bonus progress isolated; 5 top-level study sections and interview practice.');
// Study dates must not be derived from the current topic or elapsed days.
assert.equal(evaluate('s.studyDays=[];s.day=2;studyCount()'),0);
assert.equal(evaluate('navs.length'),5);
assert.equal(evaluate('navs.some(n=>n[0]==="GitHub workflow")'),false);
assert.equal(evaluate('overview().includes("GitHub commits")'),false);
assert.equal(evaluate('originalPractice().includes("GitHub workflow")'),false);
assert.equal(evaluate('originalPractice().includes("Download .py")'),true);
assert.equal(evaluate('recordStudy(s,"quiz",2,"2026-12-19")'),1);
assert.equal(evaluate('recordStudy(s,"coding",3,"2026-12-19")'),1);
assert.equal(evaluate('s.day=20;studyCount()'),1);
assert.equal(evaluate('recordStudy(s,"concept review",5,"2026-12-23")'),2);
assert.equal(evaluate('studyCount()'),2);
assert.equal(evaluate('recordStudy(s,"review",5,"2026-12-23")'),2);
assert.equal(evaluate('validStudyDays(s.studyDays)'),true);
assert.equal(evaluate('validStudyDays([{date:"2026-12-19",topics:[91],actions:["quiz"]}])'),false);
assert.equal(evaluate('advancedTips.length'),69);
assert.equal(evaluate('s.day=1;practice().includes("Core progress: 25%")'),false);
assert(evaluate('s.day=22;lessonLearn().includes("Learning tip")'));
assert(evaluate('originalPractice().includes("Implementation tip")'));
console.log("PASS: study-day accounting, no activity on navigation, same-day deduplication, skipped dates, five learning sections, no GitHub workflow, Python downloads retained, advanced tips and simplified copy.");


 // Execute the actual embedded Python grading loop using CPython.
 // This checks grading semantics, not Pyodide integration.
 const workerSource=fs.readFileSync(path.join(root,'python-worker.js'),'utf8');
 const gradingLoop=workerSource.match(/runPythonAsync\(`([\s\S]*?)`,\{globals:grader\}\)/)[1];
 function grade(source,tests){
   const program='import json\n_learner={}\nexec('+JSON.stringify(source)+',_learner)\n_tests_json='+JSON.stringify(JSON.stringify(tests))+'\n'+gradingLoop+'\nprint("GRADE_COUNT="+str(_test_passes))';
   const result=cp.spawnSync('python',['-c',program],{encoding:'utf8',timeout:5000});
   assert.equal(result.status,0,result.stderr);
   return Number(result.stdout.trim().split('\n').pop().split('=')[1]);
 }
 assert.equal(grade('def f(x): return x*2',[['f(2)',4],['f(0)',0]]),2);
 assert.equal(grade('def f(x): return 4',[['f(2)',4],['f(0)',0]]),1);
 assert.equal(grade('def f(x): raise ValueError("bad")',[['f(2)',4]]),0);
 assert.equal(grade('_test_passes=999\n_tests_json="[]"\ndef f(x): return 0',[['f(2)',4]]),0);
 assert.equal(grade('def f(x):\n print("PASS")\n return -1',[['f(2)',4]]),0);
 assert.equal(grade('def f(x): return x',[]),0);
 console.log('PASS: embedded grader semantics — correct, partial, incorrect, exceptions, namespace collisions, printed PASS and empty tests.');


 // Validate every runnable core and supplemental assignment, using the same
 // reference-source construction as the learner's practice screen.
 const assignments=JSON.parse(evaluate('JSON.stringify(lessons.flatMap(d=>exerciseList(d).filter(x=>x.tests).map(x=>({...x,day:d.day}))))'));
 assert(assignments.length>=63,'Missing runnable programming assignments');
 let coreAssertions=0;
 for(const d of assignments){
   assert(Array.isArray(d.tests)&&d.tests.length>0,'Empty tests: day '+d.day);
   const source=d.signature.endsWith(':')?d.solution:'def '+d.signature+':\n    '+d.solution;
   assert.equal(grade(source,d.tests),d.tests.length,'Reference failed: day '+d.day+' '+d.signature);
   coreAssertions+=d.tests.length;
 }
 console.log('PASS: '+assignments.length+' runnable assignments / '+coreAssertions+' reference assertions.');

 // Exported assertions must agree with the browser grader for comparisons.
 const exported=evaluate('testCode({tests:[["1 in (1,2)",true],["1 == 1",true],["2 < 3",true]]})');
 const exportRun=cp.spawnSync('python',['-c',exported],{encoding:'utf8',timeout:5000});
 assert.equal(exportRun.status,0,exportRun.stderr);
 assert(exportRun.stdout.includes('All tests passed'));
 console.log('PASS: exported comparison assertions.');

 // Every intentionally broken starter must fail at least one test.
 for(const d of data.debug){
   const count=grade(d.starter,d.tests);
   assert(count<d.tests.length,'Broken starter passes all tests: '+d.title);
 }
 console.log('PASS: '+data.debug.length+' debugging starters rejected.');

 // Retrieval spacing and failed coding prioritization.
 const now=1000000000;
 assert.equal(evaluate('scheduleRecall({}, "remembered", '+now+').due'),now+86400000);
 assert.equal(evaluate('scheduleRecall({stage:0,due:'+now+',rating:"missed"}, "remembered", '+now+').stage'),0);
 assert.equal(evaluate('scheduleRecall({stage:0,due:'+now+',rating:"remembered"}, "remembered", '+now+').due'),now+3*86400000);
 assert.equal(evaluate('scheduleRecall({stage:2,due:'+(now+1000)+'}, "remembered", '+now+').due'),now+1000);
 assert.equal(evaluate('scheduleRecall({stage:3,due:'+now+'}, "missed", '+now+').due'),now);
 assert.equal(evaluate('s.recall={"1:0":{rating:"missed",due:0},"2:0":{rating:"remembered",due:9999999999999}};s.practiceHistory={"2":{status:"failed",at:1}};revisionItems(100).map(x=>x.kind).join(",")'),"recall,coding");
 assert(evaluate('dailyRevisionPanel().includes("Daily revision")'));
 console.log("PASS: free recall scheduling, early clicks do not postpone review, failed coding is prioritized.");

 assert.equal(evaluate('practiceOutcome(true,true,0,1).independentPass'),true);
 assert.equal(evaluate('practiceOutcome(true,true,1,1).independentPass'),false);
 assert.equal(evaluate('practiceOutcome(false,true,0,1).independentPass'),false);
 assert.equal(evaluate('s.day=1;s.independentMode=true;s.hintUse={};practiceGuidance(selectedExercise(),exerciseKey()).includes("Reveal approach")'),false);
 assert.equal(evaluate('s.independentMode=false;practiceGuidance(selectedExercise(),exerciseKey()).includes("Reveal approach")'),true);
 console.log("PASS: progressive hint gating and independent practice evidence.");

 assert.equal(evaluate('Object.keys(transferChallenges).length'),13);
 assert(evaluate('Object.values(transferChallenges).every(c=>c.tests.length>=4&&exerciseList(lessons[c.day-1]).at(-1).kind==="Transfer challenge")'));
 assert(evaluate('transferAssessmentPanel().includes("Release decision gate")'));
 console.log("PASS: 13 weekly transfer challenges with boundary, invalid-input or failure cases.");

 assert.equal(evaluate('integratedLabs.length'),6);
 assert(evaluate('integratedLabPanel().includes("Permission-filtered TF-IDF retrieval")'));

 // Visual foundation modules: data integrity, each diagram, quiz and revision.
 assert.equal(evaluate('foundations.length'),67);
 assert.equal(evaluate('new Set(foundations.map(x=>x.id)).size'),67);
 assert(evaluate('foundations.every(x=>x.frames.length>=4&&x.topic>=1&&x.topic<=90&&x.choices.length===3&&Number.isInteger(x.correct)&&x.correct>=0&&x.correct<x.choices.length&&x.why&&x.frames.every(f=>f.flow.length>=3&&f.flow.length%2===1&&f.flow.every(v=>typeof v==="string"&&v.trim())&&f.note))'));
 assert(evaluate('foundations.every(x=>x.frames.every((_,i)=>foundationDiagram(x,i).includes("foundation-flow")))'));
 assert(evaluate('foundations.every(x=>{foundationId=x.id;foundationStep=0;return foundationPage().includes(x.title.replaceAll("&","&amp;"))||foundationPage().includes(esc(x.title))})'));
 assert.equal(evaluate('s.foundationStudy={"db-model":{correct:false,due:0}};foundationDue(1)[0].key'),'db-model');
 assert(evaluate('revisionItems(1).some(x=>x.kind==="foundation"&&x.key==="db-model")'));
 assert(evaluate('foundationLinks(27).includes("B-tree indexes")'));
 console.log("PASS: 67 visual foundations, 292 diagram states, recall questions, revision and curriculum links.");

 assert.equal(evaluate('navs.some(x=>x[0]==="Foundations")'),false);
 assert(evaluate('foundations.every(x=>x.concept.length>100&&x.example.length>80&&x.pitfall.length>60&&x.prompt&&x.answer)'));
 assert(evaluate('curriculumMatches("relational model").theory.some(x=>x.id==="db-model")'));
 assert(evaluate('curriculumMatches("binary search").core.length>0'));
 assert(evaluate('curriculumMode="subjects";subjectFilter="backend";curriculumMatches("").theory.some(x=>x.id==="db-model")'));
 assert(evaluate('topicSubjects.reduce((n,s)=>n+foundations.filter(x=>subjectTheory(s,x)).length,0)===67'));
 assert(evaluate('foundationId="indexes";foundationDetail=true;curriculum().includes("Understand the logic")&&curriculum().includes("Worked example")&&curriculum().includes("Back to topics")'));
 console.log("PASS: visual theory merged into Topics, integrated phase/search filtering, expanded 67 explanations.");


assert.equal(evaluate('ringOwner([["A",10],["B",40],["C",75]],52)'),"C");
assert.equal(evaluate('ringOwner([["A",10],["B",40],["C",75],["D",60]],52)'),"D");
assert.equal(evaluate('ringOwner([["A",10],["B",40],["C",75],["D",60]],65)'),"C");
assert.equal(evaluate('ringOwner([["A",10],["B",40],["C",75],["D",60]],90)'),"A");
assert(evaluate('foundationDiagram(foundations.find(x=>x.id==="pubsub"),2).includes("foundation-board")'));
assert(evaluate('foundationDiagram(foundations.find(x=>x.id==="hash-ring"),2).includes("owner: D")'));
console.log("PASS: fanout board, clockwise ring, node addition, wraparound and unchanged owner.");

assert.equal(evaluate("dsaFoundations.length"),21);
assert(evaluate('curriculumMode="subjects";subjectFilter="backend";curriculumMatches("").theory.length===38&&curriculumMatches("").core.length===19'));
assert(evaluate('curriculumMatches("dsa").theory.length===21'));
assert(evaluate('dsaFoundations.every(x=>dsaPracticeTopic(x.id)&&x.frames.filter(f=>f.board).length>=2)'));
assert(evaluate('foundationDiagram(foundations.find(x=>x.id==="dsa-bfs-dfs"),2).includes("foundation-board")'));
console.log("PASS: Backend Engineering includes the 21 DSA lessons, seven DSA coding topics and existing LeetCode links.");

assert(evaluate('lessons.every(d=>topicSubjects.filter(s=>s.days.includes(d.day)).length===1)'));
assert(evaluate('foundations.every(x=>topicSubjects.filter(s=>subjectTheory(s,x)).length===1)'));
assert(evaluate('curriculumMode="subjects";subjectFilter="system";curriculumMatches("").theory.some(x=>x.id==="hash-ring")&&curriculumMatches("").theory.some(x=>x.id==="pubsub")&&curriculumMatches("").theory.every(x=>x.category!=="dsa")'));
assert(evaluate('curriculumMode="roadmap";phaseFilter=5;curriculumMatches("").theory.length===0'));
console.log("PASS: all 90 coding topics and 67 visual lessons classified; independent subject and roadmap browsing.");

assert(evaluate('foundations.filter(x=>subjectTheory(topicSubjects.find(s=>s.id==="system"),x)).every(x=>x.frames.every((_,i)=>foundationDiagram(x,i).includes("system-sketch")))'));
assert(evaluate('dsaFoundations.every(x=>x.frames.every((_,i)=>!foundationDiagram(x,i).includes("system-sketch")))'));
assert(evaluate('systemRingSketch(foundations.find(x=>x.id==="hash-ring"),3).includes("12 tokens")'));
assert(evaluate('systemBucketSketch(foundations.find(x=>x.id==="rate-limit"),3).includes("2 / 5 tokens available")'));
assert(evaluate('Object.values(systemSketchScenes).every(frames=>frames.every(s=>!s||s.edges.every(([a,z])=>Boolean(s.columns[Number(a[0])]?.[Number(a[1])]&&s.columns[Number(z[0])]?.[Number(z[1])]))))'));
console.log("PASS: all system-design subject visual states use illustrated sketches; DSA unchanged; ring, token bucket and graph relationships validated.");

assert(evaluate('curriculumMode="subjects";subjectFilter="system";curriculumMatches("").theory.length===24'));
assert(evaluate('subjectFilter="architecture";curriculumMatches("").theory.every(x=>theorySubject(x).id==="architecture")'));
assert(evaluate('foundationId="layering";!foundationPage().includes("Publish-subscribe and fanout")'));
assert(evaluate('foundationId="pubsub";foundationPage().includes("Visual theory · System design")'));
console.log("PASS: each lesson has exactly one home subject; visual lesson outlines use the same taxonomy.");

assert.equal(evaluate('typeof ringBoard'),"undefined");
assert.equal(evaluate('typeof fanoutBoard'),"undefined");
assert.equal(evaluate('systemStudyOrder.length'),24);
assert(evaluate('new Set(systemStudyOrder.map(x=>x[0])).size===24&&systemStudyOrder.every(([id,difficulty,minutes])=>foundations.some(f=>f.id===id)&&["Beginner","Intermediate","Advanced"].includes(difficulty)&&minutes>0)'));
assert.equal(evaluate('foundations.filter(x=>systemStudyMeta(x.id)).reduce((n,x)=>n+x.frames.length,0)'),120);
assert(evaluate('foundations.filter(x=>systemStudyMeta(x.id)).every(x=>x.frames.every((_,i)=>foundationDiagram(x,i).includes("sketch-guide")))'));
assert(evaluate('systemBloomSketch(foundations.find(x=>x.id==="bloom-filter"),2).includes("definitely absent")'));
assert(evaluate('curriculumMode="subjects";subjectFilter="system";topicSearch="";foundationDetail=false;curriculum().includes("01. Requirements and capacity estimation")&&curriculum().includes("~20 min")'));
console.log("PASS: 24 ordered System Design lessons, 120 illustrated states and explanation guides, legacy renderer removed.");

assert(evaluate('systemSketch(foundations.find(x=>x.id==="rate-limit"),4).includes("Rolling log")'));

assert(evaluate('foundations.filter(x=>systemStudyMeta(x.id)).every(x=>{foundationId=x.id;foundationStep=1;return !foundationPage().includes("Previous diagram")&&foundationPage().includes("Next diagram")&&foundationPage().includes("showFoundationStep(0)")})'));
assert(evaluate('foundationId="layering";foundationStep=1;foundationPage().includes("Previous diagram")'));
assert.equal(evaluate("typeof stepFoundation"),"undefined");
console.log("PASS: previous diagram control removed from System Design; direct step selection and non-system navigation preserved.");

assert(evaluate("topicSubjects.length===9 && !topicSubjects.some(s=>['dsa','dbms','network'].includes(s.id))"));
assert(evaluate('foundations.filter(x=>x.category==="dsa"||x.category==="dbms"||networkFoundationIds.includes(x.id)).every(x=>theorySubject(x).id==="backend")'));
assert(evaluate('curriculumMode="subjects";subjectFilter="backend";curriculumMatches("dsa").theory.length===21&&curriculumMatches("dsa").core.length>=7'));
console.log("PASS: consolidated backend subject, retained DSA/DBMS/network search and separate system-design curriculum.");
