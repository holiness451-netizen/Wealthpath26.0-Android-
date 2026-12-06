/* WEALTHPATH 19.0 — proactive personal wealth agent. Local-first; AI is optional. */
(()=>{
 'use strict';
 const $=s=>document.querySelector(s);
 const escText=v=>String(v??'');
 const fmt=(v,c='')=>`${c?c+' ':''}${Number(v||0).toLocaleString(undefined,{maximumFractionDigits:2})}`;
 const today=()=>new Date().toISOString().slice(0,10);
 const monthNow=()=>new Date().toISOString().slice(0,7);
 const init=()=>{
  if(typeof data==='undefined'||typeof save!=='function')return;
  data.agentTasks=data.agentTasks||[];data.agentReviews=data.agentReviews||[];data.agentForecasts=data.agentForecasts||[];data.agentReminderPrefs=data.agentReminderPrefs||{daily:true};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ai=async(route,payload)=>{if(typeof wpApi!=='function')throw new Error('AI service is unavailable.');return wpApi(route,payload)};
  function createDailyTasks(){
   const day=today(), existing=data.agentTasks.filter(t=>t.generatedFor===day);
   if(existing.length)return existing;
   const tasks=[];
   const open=(data.launchActions||[]).filter(t=>!t.done).slice(0,2);
   open.forEach(t=>tasks.push({title:`Move launch action forward: ${t.action}`,business:t.business||'Enterprise launch',due:t.due||'',evidence:t.evidence||'Record the result',source:'Existing launch board'}));
   const reviews=data.enterpriseReviews||[], latest=reviews[0];
   if(!latest)tasks.push({title:'Record your first enterprise baseline: revenue, direct costs, operating expenses and cash collected',business:'Business performance',evidence:'Save one complete reporting-period review',source:'Missing baseline'});
   else if(Number(latest.cash||0)<Number(latest.revenue||0))tasks.push({title:'Reconcile sales with cash collected and list overdue customer payments',business:latest.business||'Enterprise',evidence:'Receivables list and collection follow-up dates',source:'Cash-conversion check'});
   if(!(data.research||[]).length && !(data.globalMarketScans||[]).length)tasks.push({title:'Collect real customer evidence for one opportunity',business:'Opportunity validation',evidence:'Interview notes, observed alternatives and willingness-to-pay evidence',source:'Evidence gap'});
   if(!(data.profile&&Object.keys(data.profile).length))tasks.push({title:'Complete your wealth profile and record available capital, skills, time and constraints',business:'Personal wealth roadmap',evidence:'Saved profile',source:'Profile setup'});
   if((data.netWorthAssets||[]).length===0 && (data.netWorthDebts||[]).length===0)tasks.push({title:'Record your current assets and liabilities to establish a net-worth baseline',business:'Personal wealth',evidence:'Asset and debt register',source:'Net-worth baseline'});
   if(!tasks.length)tasks.push({title:'Review your top business constraint and run one measurable improvement experiment',business:'Enterprise improvement',evidence:'Baseline, experiment and result',source:'Daily coaching'});
   tasks.slice(0,5).forEach(t=>data.agentTasks.unshift({...t,done:false,generatedFor:day,createdAt:new Date().toISOString(),id:`${day}-${Math.random().toString(36).slice(2,9)}`}));
   save();return data.agentTasks.filter(t=>t.generatedFor===day);
  }
  function renderTasks(){
   const el=$('#agentTaskList');if(!el)return;
   const list=data.agentTasks.slice().sort((a,b)=>(a.done?1:0)-(b.done?1:0));
   el.innerHTML=list.map((t)=>`<article class="agent-task"><label><input type="checkbox" data-agent-done="${esc(t.id)}" ${t.done?'checked':''} style="width:auto"> <b>${esc(t.title)}</b></label><p>${esc(t.business||'Personal goal')} · ${esc(t.source||'User action')}<br>Due: ${esc(t.due||'Not set')} · Evidence: ${esc(t.evidence||'Not specified')}</p><button data-agent-delete="${esc(t.id)}">Delete</button></article>`).join('')||`<p>No actions yet. Generate today's priorities or add an action.</p>`;
   el.querySelectorAll('[data-agent-done]').forEach(b=>b.onchange=()=>{const t=data.agentTasks.find(x=>x.id===b.dataset.agentDone);if(t){t.done=b.checked;t.completedAt=b.checked?new Date().toISOString():null;save();renderTasks();}});
   el.querySelectorAll('[data-agent-delete]').forEach(b=>b.onclick=()=>{data.agentTasks=data.agentTasks.filter(x=>x.id!==b.dataset.agentDelete);save();renderTasks();});
   const active=data.agentTasks.filter(t=>!t.done).length,done=data.agentTasks.filter(t=>t.done).length;
   $('#agentDailySummary').textContent=`${active} open action(s) · ${done} completed action(s) recorded. These are suggested priorities based on records in this app, not live monitoring.`;
  }
  function financialSignals(){
   const signals=[],reviews=data.enterpriseReviews||[],latest=reviews[0];
   if(!latest)signals.push({level:'info',title:'No enterprise performance baseline',detail:'Record revenue, direct costs, operating expenses and cash collected for a reporting period.'});
   else{
    const revenue=Number(latest.revenue||0),direct=Number(latest.direct||0),opex=Number(latest.opex||0),cash=Number(latest.cash||0),gp=revenue-direct,op=gp-opex;
    if(revenue>0&&gp<0)signals.push({level:'high',title:'Negative gross profit in latest saved review',detail:`Entered direct costs exceed entered revenue by ${fmt(-gp)}. Check pricing, quantities, direct-cost completeness and data accuracy.`});
    else if(revenue>0&&gp/revenue<.2)signals.push({level:'watch',title:'Low gross margin indicator',detail:`Recorded gross margin is ${(gp/revenue*100).toFixed(1)}%. Compare it with your own business model, industry and full cost structure.`});
    if(op<0)signals.push({level:'high',title:'Negative operating contribution',detail:`The entered figures show ${fmt(-op)} shortfall before any omitted items. Review pricing, volume, costs and cash needs.`});
    if(revenue>0&&cash<revenue*.8)signals.push({level:'watch',title:'Cash collected trails recorded revenue',detail:'Check receivables, customer credit terms, timing differences, deposits and whether revenue and cash refer to the same period.'});
    if(!latest.period)signals.push({level:'info',title:'Reporting period not recorded',detail:'Add a month/period so trends can be compared consistently.'});
   }
   const assets=(data.netWorthAssets||[]).reduce((s,x)=>s+Number(x.value||0),0),debts=(data.netWorthDebts||[]).reduce((s,x)=>s+Number(x.value||0),0);
   if(debts>assets)signals.push({level:'watch',title:'Recorded liabilities exceed recorded assets',detail:`Assets ${fmt(assets)}; liabilities ${fmt(debts)}. Check completeness, valuation dates and debt terms before drawing conclusions.`});
   const conversions=data.wealthConversions||[];const over=conversions.filter(x=>Number(x.unallocated)<0);
   if(over.length)signals.push({level:'watch',title:'Some surplus records are overallocated',detail:`${over.length} record(s) show allocations above recorded surplus. Reconcile the entries before relying on the totals.`});
   return {signals,latest,assets,debts,netWorth:assets-debts};
  }
  function renderFinancial(){const r=financialSignals(),el=$('#agentFinancialResult');if(!el)return;el.innerHTML=`<p><b>Recorded assets:</b> ${fmt(r.assets)} · <b>Recorded liabilities:</b> ${fmt(r.debts)} · <b>Indicative net worth:</b> ${fmt(r.netWorth)}</p>`+r.signals.map(s=>`<article class="notice"><b>${esc(s.level.toUpperCase())}: ${esc(s.title)}</b><p>${esc(s.detail)}</p></article>`).join('')+'<p class="muted">This check only analyzes the records entered in WEALTHPATH. Missing or inaccurate entries can change the result.</p>';return r;}
  function expansionSignals(){
   const p=data.enterprisePortfolio||[], reviews=data.enterpriseReviews||[], research=data.research||[], actions=data.launchActions||[];
   const latest=reviews[0], evidence=research.length+(data.globalMarketScans||[]).length+(data.experiments||[]).filter(x=>x.result).length;
   let score=0,items=[];
   if(p.some(x=>x.status==='Operating'||x.status==='Growing')){score+=20;items.push('At least one enterprise is recorded as operating or growing.')}else items.push('No operating/growing enterprise status is recorded.');
   if(latest&&Number(latest.revenue)>0){score+=15;items.push('A revenue-bearing performance review is recorded.')}else items.push('No positive-revenue performance review is recorded.');
   if(latest&&Number(latest.operatingContribution)>0){score+=15;items.push('Latest saved review has positive entered operating contribution.')}else items.push('Positive operating contribution is not established in the latest review.');
   if(evidence>=3){score+=20;items.push('Multiple research or experiment records exist.')}else items.push('Customer/market evidence record is limited; gather repeatable evidence.');
   if(actions.filter(x=>x.done).length>=3){score+=10;items.push('At least three launch actions are marked complete.')}else items.push('Few completed execution actions are recorded.');
   if(latest&&Number(latest.cash)>=Number(latest.revenue)*.8){score+=10;items.push('Cash collection is reasonably close to recorded revenue in the latest review.')}else items.push('Cash conversion needs more evidence or follow-up.');
   if(p.length>0){score+=10;items.push('An enterprise portfolio record exists.')}else items.push('No enterprise portfolio record exists.');
   return {score,items,band:score>=75?'Stronger evidence recorded':score>=45?'More evidence required':'Build the operating foundation first'};
  }
  function renderExpansion(){const r=expansionSignals(),el=$('#agentExpansionResult');if(el)el.innerHTML=`<h3>${r.band} · ${r.score}/100 evidence checklist score</h3><p>This is a transparent checklist score, not a probability of success or an instruction to invest.</p><ul>${r.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p><b>Before expansion:</b> confirm repeat customer demand, positive contribution after complete costs, cash runway, management capacity, supplier reliability, legal compliance and a downside/stop-loss plan.</p>`;return r;}
  function forecast(){
   const start=Math.max(0,Number($('#agentStart').value)||0),contrib=Math.max(0,Number($('#agentContribution').value)||0),growth=Number($('#agentGrowth').value),years=Math.max(1,Math.min(50,Number($('#agentYears').value)||1)),currency=($('#agentCurrency').value||'').trim();
   if(!Number.isFinite(growth)||growth<=-100||growth>100){$('#agentForecastResult').textContent='Enter an annual assumption greater than -100% and no more than 100%.';return;}
   const annual=growth/100,monthly=Math.pow(1+annual,1/12)-1,months=years*12;let balance=start;
   for(let m=0;m<months;m++)balance=balance*(1+monthly)+contrib;
   const noGrowth=start+contrib*months;
   const result={start,monthlyContribution:contrib,annualAssumption:growth,years,illustrativeEnd:balance,contributionsOnly:noGrowth,currency,date:new Date().toISOString()};
   $('#agentForecastResult').innerHTML=`<p><b>Illustrative ending value:</b> ${fmt(balance,currency)}</p><p><b>Starting amount + contributions, with 0% growth:</b> ${fmt(noGrowth,currency)}</p><p><b>Difference attributable to the assumed growth model:</b> ${fmt(balance-noGrowth,currency)}</p><p>Assumption: a constant effective annual rate converted to a monthly rate, with contributions added at each month-end. Excludes taxes, fees, inflation, volatility and withdrawals. Actual outcomes can differ materially, including losses.</p>`;
   data.agentForecasts.unshift(result);data.agentForecasts=data.agentForecasts.slice(0,24);save();
  }
  function renderReviewHistory(){const el=$('#agentReviewHistory');if(!el)return;el.innerHTML=(data.agentReviews||[]).map(r=>`<article><b>${esc(r.month)}</b><p>Change: ${esc(r.changes||'—')}<br>Obstacle: ${esc(r.obstacle||'—')}<br>Outcome: ${esc(r.outcome||'—')}</p><details><summary>AI review</summary><div class="ai-result">${esc(r.ai||'No AI review saved.')}</div></details></article>`).join('')||'<p>No monthly reassessments saved.</p>';}
  async function checkReminders(){
   const now=Date.now(),due=data.agentTasks.filter(t=>!t.done&&t.due&&!t.remindedAt&&new Date(t.due).getTime()<=now);
   if(!due.length){$('#agentReminderStatus').textContent='No overdue reminders right now.';return;}
   const canNotify='Notification'in window&&Notification.permission==='granted';
   if(canNotify){due.forEach(t=>{try{new Notification('WEALTHPATH action due',{body:t.title.slice(0,180)})}catch{}})}
   due.forEach(t=>t.remindedAt=new Date().toISOString());save();
   $('#agentReminderStatus').textContent=`${due.length} overdue action(s) found. ${canNotify?'Device notifications were requested.':'Notifications are not enabled; overdue actions are listed in your task board.'}`;renderTasks();
  }
  $('#agentGenerateTasks')?.addEventListener('click',()=>{const list=createDailyTasks();renderTasks();$('#agentDailySummary').textContent=`Today's plan prepared: ${list.length} suggested action(s). You can edit the list by deleting suggestions and adding your own actions.`;});
  $('#agentAddTask')?.addEventListener('click',()=>{const title=$('#agentTaskTitle').value.trim();if(!title){alert('Enter an action first.');return;}data.agentTasks.unshift({id:`manual-${Date.now()}`,title,business:$('#agentTaskBusiness').value.trim(),due:$('#agentTaskDue').value,evidence:$('#agentTaskEvidence').value.trim(),done:false,source:'Added by user',createdAt:new Date().toISOString()});save();['agentTaskTitle','agentTaskBusiness','agentTaskDue','agentTaskEvidence'].forEach(id=>$('#'+id).value='');renderTasks();});
  $('#agentFinancialCheck')?.addEventListener('click',renderFinancial);
  $('#agentExpansionCheck')?.addEventListener('click',renderExpansion);
  $('#agentForecast')?.addEventListener('click',forecast);
  $('#agentEnableNotifications')?.addEventListener('click',async()=>{if(!('Notification'in window)){$('#agentReminderStatus').textContent='Notifications are not supported by this browser. Due tasks remain visible in the app.';return;}try{const p=await Notification.requestPermission();$('#agentReminderStatus').textContent=p==='granted'?'Notifications enabled. Due reminders are checked when the app is open or reopened.':`Notification permission: ${p}. You can still view due tasks in the app.`;}catch(e){$('#agentReminderStatus').textContent='Could not request notification permission: '+e.message;}});
  $('#agentCheckReminders')?.addEventListener('click',checkReminders);
  $('#agentDailyPrompt')?.addEventListener('change',e=>{data.agentReminderPrefs.daily=e.target.checked;save();});
  $('#agentSaveReview')?.addEventListener('click',()=>{const r={month:$('#agentReviewMonth').value||monthNow(),changes:$('#agentReviewChanges').value.trim(),obstacle:$('#agentReviewObstacle').value.trim(),outcome:$('#agentReviewOutcome').value.trim(),createdAt:new Date().toISOString()};if(!r.changes&&!r.obstacle&&!r.outcome){alert('Add at least one reassessment note.');return;}data.agentReviews.unshift(r);save();renderReviewHistory();$('#agentReviewResult').textContent='Monthly reassessment saved on this device.';});
  $('#agentAiPlan')?.addEventListener('click',async()=>{const out=$('#agentDailySummary');out.textContent='Asking the AI coach to refine your action plan…';try{const r=await ai('/api/agent-plan',{profile:data.profile,answers:Object.keys(data.answers||{}).length,portfolio:data.enterprisePortfolio,launchActions:data.launchActions,agentTasks:data.agentTasks.slice(0,25),reviews:data.enterpriseReviews.slice(0,8),researchCount:(data.research||[]).length,marketScans:(data.globalMarketScans||[]).length,wealthConversions:data.wealthConversions.slice(0,12)});out.textContent=r.text;}catch(e){out.textContent='AI plan unavailable: '+e.message+'. Your locally generated priorities remain available.';}});
  $('#agentAiFinancial')?.addEventListener('click',async()=>{const out=$('#agentFinancialResult');out.textContent='Reviewing saved financial indicators…';try{const r=await ai('/api/financial-health',{screen:financialSignals(),reviews:data.enterpriseReviews.slice(0,12),transactions:(data.transactions||[]).slice(-100),netWorthAssets:data.netWorthAssets,netWorthDebts:data.netWorthDebts,wealthConversions:data.wealthConversions.slice(0,24)});out.textContent=r.text;}catch(e){renderFinancial();out.insertAdjacentHTML('beforeend',`<p>AI review unavailable: ${esc(e.message)}. Local screening is shown above.</p>`);}});
  $('#agentAiExpansion')?.addEventListener('click',async()=>{const out=$('#agentExpansionResult');out.textContent='Reviewing expansion evidence…';try{const r=await ai('/api/expansion-review',{checklist:expansionSignals(),portfolio:data.enterprisePortfolio,reviews:data.enterpriseReviews.slice(0,12),research:data.research.slice(0,30),experiments:data.experiments.slice(0,30),launchActions:data.launchActions.slice(0,30)});out.textContent=r.text;}catch(e){renderExpansion();out.insertAdjacentHTML('beforeend',`<p>AI review unavailable: ${esc(e.message)}.</p>`);}});
  $('#agentAiReview')?.addEventListener('click',async()=>{const r=data.agentReviews[0];if(!r){$('#agentReviewResult').textContent='Save a monthly reassessment first.';return;}const out=$('#agentReviewResult');out.textContent='Preparing monthly coaching review…';try{const x=await ai('/api/agent-monthly-review',{reassessment:r,priorReviews:data.agentReviews.slice(0,6),enterpriseReviews:data.enterpriseReviews.slice(0,8),tasks:data.agentTasks.slice(0,30),wealthConversions:data.wealthConversions.slice(0,12)});r.ai=x.text;save();renderReviewHistory();out.textContent=x.text;}catch(e){out.textContent='AI monthly review unavailable: '+e.message+'. Your reassessment remains saved.';}});
  document.addEventListener('click',e=>{if(e.target.closest('[data-tab="agent"]')){if(data.agentReminderPrefs.daily)createDailyTasks();renderTasks();renderFinancial();renderExpansion();renderReviewHistory();checkReminders();}});
  $('#agentReviewMonth').value=monthNow();
  if(data.agentReminderPrefs.daily)createDailyTasks();renderTasks();renderReviewHistory();renderFinancial();renderExpansion();checkReminders();
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
