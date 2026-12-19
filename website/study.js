// Study sessions are independent of curriculum topic navigation.
// A date is allocated once, on a meaningful study action in the user's local time.
function localStudyDate(now=new Date()){
  return [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
}
function validStudyDays(days){
  if(!Array.isArray(days))return false;
  const seen=new Set();
  return days.every(d=>d&&typeof d.date==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d.date)&&!seen.has(d.date)&&seen.add(d.date)&&Array.isArray(d.topics)&&d.topics.every(t=>Number.isInteger(t)&&t>=1&&t<=90)&&Array.isArray(d.actions)&&d.actions.every(a=>typeof a==="string"));
}
function recordStudy(state,action,topic,date=localStudyDate()){
  if(!validStudyDays(state.studyDays))state.studyDays=[];
  let entry=state.studyDays.find(d=>d.date===date);
  if(!entry){entry={date,topics:[],actions:[]};state.studyDays.push(entry)}
  if(Number.isInteger(topic)&&topic>=1&&topic<=90&&!entry.topics.includes(topic))entry.topics.push(topic);
  if(!entry.actions.includes(action))entry.actions.push(action);
  return state.studyDays.indexOf(entry)+1;
}
function noteStudy(action,topic=s.day){return recordStudy(s,action,topic)}
function studyCount(){return s.studyDays.length}
let submissionDay=null,submissionTopic=null;
function currentSubmissionDay(){return Math.max(1,Math.min(submissionDay||studyCount()||1,studyCount()||1))}
function workTopics(){
  const topics=s.studyDays[currentSubmissionDay()-1]?.topics||[];
  return topics.length?topics:[1];
}
function currentSubmissionTopic(){const ts=workTopics();return ts.includes(submissionTopic)?submissionTopic:ts[ts.length-1]}
function selectSubmissionDay(n){submissionDay=Number(n);submissionTopic=null;render()}
function selectSubmissionTopic(n){submissionTopic=Number(n);render()}
function currentSubmissionLesson(){return lessons[currentSubmissionTopic()-1]}
function submissionExercise(){const d=currentSubmissionLesson(),xs=exerciseList(d),i=Math.max(0,Math.min(xs.length-1,Number(s.exerciseChoice[d.day]||0)));return {d,x:xs[i],i,key:i===0?String(d.day):d.day+":"+(i+1)}}
function studyPath(){return "practice/day-"+String(currentSubmissionDay()).padStart(3,"0")+"/topic-"+String(currentSubmissionTopic()).padStart(3,"0")}
function studyCodeName(){const {i}=submissionExercise();return i===0?"exercises.py":"exercise-"+(i+1)+".py"}
function downloadStudyCode(){const {x,key}=submissionExercise();download(studyCodeName(),(s.code[key]??starter(x))+testCode(x))}
function studyReadme(){const {d,x}=submissionExercise();return "# Study Day "+String(currentSubmissionDay()).padStart(3,"0")+" — "+d.title+"\n\n## Topic\n"+d.day+" — "+d.title+"\n\n## Assignment\n"+x.task+"\n\n## Run\n```bash\npython "+studyCodeName()+"\n```\n\n## Results\n- Add actual test evidence.\n\n## Knowledge check\n"+(s.answers[d.day]||"")+"\n"}
function studyCommands(){const p=studyPath();return "git clone "+REPO+".git\ncd 365-AI\n# Already cloned? Skip clone and enter your repo.\ngit pull --ff-only\nmkdir -p "+p+"\n# Move "+studyCodeName()+" and README.md into "+p+"\ngit status\ngit add "+p+"/\ngit diff --cached\ngit commit -m \"Day "+String(currentSubmissionDay()).padStart(3,"0")+": "+currentSubmissionLesson().title+"\"\ngit push"}
function studyCalendar(){
 const n=studyCount();
 return '<div class="calendar">'+Array.from({length:Math.max(90,n)},(_,i)=>{const worked=i<n,logged=!!s.studyLogs[i+1]?.url;return '<button class="cell '+(logged?"log":worked?"done":"")+'" '+(worked?'onclick="selectSubmissionDay('+(i+1)+')"':'disabled')+' title="'+esc(worked?"Study day "+(i+1)+" · "+s.studyDays[i].date+(logged?" · commit logged":""):"Not studied")+'" aria-label="'+esc(worked?"Study day "+(i+1):"Not studied")+'"></button>'}).join("")+'</div><div class="legend"><span><i></i>Not studied</span><span><i class="filled"></i>Study activity</span><span><i style="background:var(--accent-bg);border-color:var(--accent)"></i>Commit logged</span></div>';
}
function studyGithub(){
  const n=currentSubmissionDay(),entry=s.studyDays[n-1],topic=currentSubmissionTopic(),topics=workTopics(),log=s.studyLogs[n]||{},count=studyCount();
  return heading("GitHub workflow","",'<a class="primary" style="padding:10px 15px;border-radius:8px;font-weight:700" href="'+REPO+'" target="_blank" rel="noopener">Open repository</a>')+
  '<div class="grid split"><div class="panel"><div class="row wrap"><h2>Day '+n+' submission</h2><span class="pill">'+(entry?esc(entry.date):"Not started")+'</span></div><label>Study day<select onchange="selectSubmissionDay(this.value)">'+(count?s.studyDays.map((d,i)=>'<option value="'+(i+1)+'" '+(i+1===n?"selected":"")+'>Day '+(i+1)+' · '+esc(d.date)+'</option>').join(""):'<option>Day 1 · Not started</option>')+'</select></label><label>Topic<select onchange="selectSubmissionTopic(this.value)">'+topics.map(t=>'<option value="'+t+'" '+(t===topic?"selected":"")+'>'+t+' · '+esc(lessons[t-1].title)+'</option>').join("")+'</select></label><p class="mono muted">'+esc(studyPath())+'/</p><div class="row wrap section">'+btn("Download exercise + tests","downloadStudyCode()","primary")+btn("Download README","download(\'README.md\',studyReadme())")+'</div><h3>Commands</h3><pre>'+esc(studyCommands())+'</pre>'+btn("Copy commands","copyText(studyCommands())")+'<div class="notice">Do not commit secrets, API keys, .env files or private datasets.</div></div>'+
  '<div class="panel"><h2>Log a real commit</h2><form class="form" onsubmit="event.preventDefault();logStudyCommit()"><label>Commit URL<input id="commitUrl" type="url" required placeholder="https://github.com/emam26/365-AI/commit/..." value="'+esc(log.url||"")+'"></label><label>Notes<input id="commitNote" placeholder="What did you implement?" value="'+esc(log.note||"")+'"></label><button class="primary">Save commit evidence</button><small>Manually recorded, not verified.</small></form></div></div>'+
  '<div class="panel section"><div class="row wrap"><h2>Contribution calendar</h2><strong>'+count+' study days</strong></div>'+studyCalendar()+'</div>'+
  '<div class="panel section"><h2>Commit log</h2>'+ (Object.keys(s.studyLogs).length?Object.entries(s.studyLogs).filter(([k,v])=>v?.url).map(([k,v])=>'<div class="row line wrap"><div><b>Day '+esc(k)+'</b> · '+esc(v.note||"Commit logged")+'<br><a href="'+esc(v.url)+'" target="_blank" rel="noopener">View recorded commit</a></div>'+btn("Remove","delete s.studyLogs["+Number(k)+"];save();render()","ghost")+'</div>').join(""):'<p>No commits logged yet.</p>')+
  (Object.values(s.logs).some(v=>v?.url)?'<details><summary>Previous topic-based commit records</summary>'+Object.entries(s.logs).filter(([k,v])=>v?.url).map(([k,v])=>'<div class="line"><b>Topic '+esc(k)+'</b> · '+esc(v.note||"Commit logged")+' <a href="'+esc(v.url)+'" target="_blank" rel="noopener">View commit</a></div>').join("")+'</details>':"")+'</div>';
}
function logStudyCommit(){
  const url=$("commitUrl").value.trim();
  if(!/^https:\/\/github\.com\/emam26\/365-AI\/commit\/[a-f0-9]{7,40}\/?$/i.test(url)){toast("Enter a commit URL from emam26/365-AI.");return}
  const topic=currentSubmissionTopic(),num=studyCount()?currentSubmissionDay():noteStudy("commit",topic);
  s.studyLogs[num]={url,note:$("commitNote").value,date:stamp(),topic};
  submissionDay=num;save();render();toast("Commit evidence saved.");
}
function applyTheme(){
  const dark=s.theme==="dark";document.documentElement.dataset.theme=dark?"dark":"light";
  const t=$("theme-toggle");if(t){t.textContent=dark?"☀ Light":"☾ Dark";t.setAttribute("aria-pressed",String(dark));t.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme")}
}
function toggleTheme(){s.theme=s.theme==="dark"?"light":"dark";applyTheme();save()}
