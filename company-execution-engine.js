/* WEALTHPATH 26.4 — Practical company execution workspace. Offline-first; no fabricated performance data. */
(()=>{'use strict';
const KEY='wealthpath26:company-execution';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const blank={tasks:[],milestones:[],kpis:[],risks:[],reviews:[],decisions:[]};
let data;try{data={...blank,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{data={...blank}};
const save=()=>localStorage.setItem(KEY,JSON.stringify(data));
const today=()=>new Date().toISOString().slice(0,10);
const list=(id,items,render,empty)=>$(id).innerHTML=items.map(render).join('')||`<p class="muted">${empty}</p>`;
function render(){
 const open=data.tasks.filter(x=>!x.done).length,overdue=data.tasks.filter(x=>!x.done&&x.due&&x.due<today()).length,done=data.tasks.length-open;
 $('execOpen').textContent=open;$('execDone').textContent=done;$('execOverdue').textContent=overdue;$('execMilestoneCount').textContent=data.milestones.filter(x=>x.done).length+'/'+data.milestones.length;
 list('execTaskList',data.tasks,(x,i)=>`<div class="record"><label class="cba-check"><input type="checkbox" data-task-done="${i}" ${x.done?'checked':''}><b>${esc(x.title)}</b></label><p>${esc(x.owner||'Unassigned')} · ${esc(x.priority)} · Due ${esc(x.due||'not set')} ${!x.done&&x.due&&x.due<today()?'<span class="tag">OVERDUE</span>':''}</p>${x.note?`<p>${esc(x.note)}</p>`:''}<button data-task-del="${i}">Delete</button></div>`,'No execution tasks yet. Add the next concrete action.');
 list('execMilestoneList',data.milestones,(x,i)=>`<div class="record"><label class="cba-check"><input type="checkbox" data-mile-done="${i}" ${x.done?'checked':''}><b>${esc(x.title)}</b></label><p>Target: ${esc(x.date||'not set')} · Evidence of completion: ${esc(x.evidence||'Not defined')}</p><button data-mile-del="${i}">Delete</button></div>`,'No milestones. Define a measurable result and target date.');
 list('execKpiList',data.kpis,(x,i)=>`<div class="record"><b>${esc(x.name)}</b><p>Baseline: ${esc(x.baseline||'—')} · Current: ${esc(x.current||'—')} · Target: ${esc(x.target||'—')} · Review: ${esc(x.frequency)}</p><button data-kpi-edit="${i}">Update current value</button> <button data-kpi-del="${i}">Delete</button></div>`,'No KPIs yet. Track only measures that inform decisions.');
 list('execRiskList',data.risks,(x,i)=>`<div class="record"><b>${esc(x.title)}</b><p>Likelihood: ${esc(x.likelihood)} · Impact: ${esc(x.impact)} · Response: ${esc(x.response)}</p><button data-risk-del="${i}">Delete</button></div>`,'No risks recorded. Add material threats and practical responses.');
 list('execReviewList',data.reviews.slice().reverse(),x=>`<div class="record"><b>Weekly review · ${esc(x.date)}</b><p><b>Wins:</b> ${esc(x.wins)}<br><b>Challenges:</b> ${esc(x.challenges)}<br><b>Next week:</b> ${esc(x.next)}</p></div>`,'No weekly reviews saved.');
 list('execDecisionList',data.decisions.slice().reverse(),x=>`<div class="record"><b>${esc(x.title)}</b><p>${esc(x.date)} · Choice: ${esc(x.choice)}<br>Reason/evidence: ${esc(x.reason)}<br>Review trigger: ${esc(x.review)}</p></div>`,'No decisions logged. Record important choices and why they were made.');
}
$('execTaskForm').onsubmit=e=>{e.preventDefault();data.tasks.push({title:$('execTask').value.trim(),owner:$('execOwner').value.trim(),priority:$('execPriority').value,due:$('execDue').value,note:$('execTaskNote').value.trim(),done:false});e.target.reset();save();render()};
$('execMilestoneForm').onsubmit=e=>{e.preventDefault();data.milestones.push({title:$('execMilestone').value.trim(),date:$('execMilestoneDate').value,evidence:$('execMilestoneEvidence').value.trim(),done:false});e.target.reset();save();render()};
$('execKpiForm').onsubmit=e=>{e.preventDefault();data.kpis.push({name:$('execKpiName').value.trim(),baseline:$('execKpiBase').value,current:$('execKpiCurrent').value,target:$('execKpiTarget').value,frequency:$('execKpiFrequency').value});e.target.reset();save();render()};
$('execRiskForm').onsubmit=e=>{e.preventDefault();data.risks.push({title:$('execRisk').value.trim(),likelihood:$('execRiskLikelihood').value,impact:$('execRiskImpact').value,response:$('execRiskResponse').value.trim()});e.target.reset();save();render()};
$('execReviewForm').onsubmit=e=>{e.preventDefault();data.reviews.push({date:$('execReviewDate').value||today(),wins:$('execWins').value.trim(),challenges:$('execChallenges').value.trim(),next:$('execNext').value.trim()});e.target.reset();save();render()};
$('execDecisionForm').onsubmit=e=>{e.preventDefault();data.decisions.push({date:today(),title:$('execDecisionTitle').value.trim(),choice:$('execDecisionChoice').value.trim(),reason:$('execDecisionReason').value.trim(),review:$('execDecisionReview').value.trim()});e.target.reset();save();render()};
$('execWorkspace').addEventListener('change',e=>{let a=e.target.dataset;if(a.taskDone!==undefined){data.tasks[+a.taskDone].done=e.target.checked;save();render()}if(a.mileDone!==undefined){data.milestones[+a.mileDone].done=e.target.checked;save();render()}});
$('execWorkspace').addEventListener('click',e=>{let a=e.target.dataset;if(a.taskDel!==undefined)data.tasks.splice(+a.taskDel,1);else if(a.mileDel!==undefined)data.milestones.splice(+a.mileDel,1);else if(a.kpiDel!==undefined)data.kpis.splice(+a.kpiDel,1);else if(a.riskDel!==undefined)data.risks.splice(+a.riskDel,1);else if(a.kpiEdit!==undefined){let x=data.kpis[+a.kpiEdit],v=prompt('Enter the latest measured value for '+x.name,x.current||'');if(v===null)return;x.current=v;}else return;save();render()});
$('execExport').onclick=()=>{let blob=new Blob([JSON.stringify({product:'WEALTHPATH Company Execution Workspace',version:'26.4',exportedAt:new Date().toISOString(),execution:data},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='wealthpath-company-execution-26-4.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
render();
})();
