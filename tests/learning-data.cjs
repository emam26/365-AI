const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
const root=path.join(__dirname,'..','website'),context=vm.createContext({console,Date,URL,Math,document:{querySelector:()=>({}),getElementById:()=>null},window:{},setTimeout:()=>0});
function load(file){vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file})}
for(const file of ['curriculum.js','problems.js','math.js','practice-bank.js','teaching.js','topic-notes.js','learning-plus.js','learning-ui.js'])load(file);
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
 for(const view of ['lessonLearn()','lessonVisual()','lessonQuiz()','originalPractice()','topicNav()'])assert(evaluate(view).length>150,view+' day '+i);
}
for(const view of ['overview()','curriculum()','assessment()','interview()','github()','dsa()'])assert(evaluate(view).length>150);
assert.equal(evaluate('s.day=1;topicPercent(1)'),0);
assert.equal(evaluate('s.passed["1:4"]=true;topicPercent(1)'),0);
assert.equal(evaluate('s.answers[1]="x";s.passed["1"]=true;s.passed["1:2"]=true;s.passed["1:3"]=true;topicPercent(1)'),100);
console.log('PASS: '+qcount+' quiz questions; '+drills.length+' new drills / '+ntests+' Python assertions; 90 topics × 5 views; 24 visual models across all inputs; bonus progress isolated; 6 navigation views.');
