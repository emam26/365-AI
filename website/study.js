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
function applyTheme(){
  const dark=s.theme==="dark";document.documentElement.dataset.theme=dark?"dark":"light";
  const t=$("theme-toggle");if(t){t.textContent=dark?"☀ Light":"☾ Dark";t.setAttribute("aria-pressed",String(dark));t.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme")}
}
function toggleTheme(){s.theme=s.theme==="dark"?"light":"dark";applyTheme();save()}
