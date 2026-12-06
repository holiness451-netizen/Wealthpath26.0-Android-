/* WEALTHPATH 21.0 — Wealth Command Center. Local-first portfolio oversight. */
(()=>{
 'use strict';
 const KEY='wealthpath20:command-center';
 const $=s=>document.querySelector(s);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const num=id=>Math.max(0,Number($(id)?.value)||0);
 const money=(n,c='')=>`${c?c+' ':''}${Number(n||0).toLocaleString(undefined,{maximumFractionDigits:2})}`;
 let state;
 try{state=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{state={}}
 state.businesses=Array.isArray(state.businesses)?state.businesses:[];
 state.decisions=Array.isArray(state.decisions)?state.decisions:[];
 state.risks=Array.isArray(state.risks)?state.risks:[];
 state.allocations=Array.isArray(state.allocations)?state.allocations:[];
 const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
 const currency=()=>($('#ccCurrency')?.value||'').trim();
 function render(){
  const active=state.businesses.filter(x=>x.status==='Operating');
  const revenue=active.reduce((s,x)=>s+x.revenue,0),cost=active.reduce((s,x)=>s+x.cost,0),net=active.reduce((s,x)=>s+x.cash,0);
  $('#ccBusinessCount').textContent=state.businesses.length;
  $('#ccActiveCount').textContent=active.length;
  $('#ccRevenue').textContent=money(revenue,currency());
  $('#ccNetCash').textContent=money(net,currency());
  $('#ccBusinessList').innerHTML=state.businesses.map((b,i)=>`<article><div class="row"><b>${esc(b.name)}</b><span class="tag">${esc(b.status)}</span></div><p>${esc(b.market||'Market not recorded')} · ${esc(b.sector||'Sector not recorded')}</p><p>Monthly revenue: ${money(b.revenue,currency())} · Operating costs: ${money(b.cost,currency())} · Net cash movement: ${money(b.cash,currency())}</p><small>Last updated: ${esc(b.updated||'—')}</small><p><button data-cc-edit="${i}">Edit</button> <button data-cc-delete="${i}">Delete</button></p></article>`).join('')||'<p>No enterprises recorded. Add each business you own or manage to begin consolidating performance.</p>';
  $('#ccDecisionList').innerHTML=state.decisions.map((d,i)=>`<article><b>${esc(d.title)}</b> <span class="tag">${esc(d.status)}</span><p>${esc(d.options)}</p><p><b>Evidence:</b> ${esc(d.evidence||'Not recorded')}<br><b>Review date:</b> ${esc(d.review||'Not set')}</p><button data-cc-decision="${i}">Mark reviewed</button> <button data-cc-decision-delete="${i}">Delete</button></article>`).join('')||'<p>No decisions logged.</p>';
  $('#ccRiskList').innerHTML=state.risks.map((r,i)=>`<article><b>${esc(r.name)}</b> <span class="tag">${esc(r.level)} priority</span><p>${esc(r.impact)}</p><p><b>Mitigation:</b> ${esc(r.mitigation||'Not recorded')} · <b>Owner:</b> ${esc(r.owner||'Unassigned')}</p><button data-cc-risk-done="${i}">Mark controlled</button> <button data-cc-risk-delete="${i}">Delete</button></article>`).join('')||'<p>No risks recorded.</p>';
  $('#ccAllocationList').innerHTML=state.allocations.slice(0,12).map(a=>`<article><b>${esc(a.period)}</b> · Available surplus ${money(a.surplus,currency())}<p>Reserve ${money(a.reserve,currency())} · Debt ${money(a.debt,currency())} · Reinvestment ${money(a.reinvest,currency())} · Assets ${money(a.assets,currency())}</p><small>Allocated ${money(a.total,currency())} (${a.pct.toFixed(1)}% of surplus)</small></article>`).join('')||'<p>No surplus allocation records yet.</p>';
  $('#ccRiskCount').textContent=state.risks.filter(r=>r.level!=='Controlled').length;
 }
 $('#ccAddBusiness')?.addEventListener('click',()=>{
  const name=$('#ccBizName').value.trim();if(!name)return alert('Enter an enterprise name.');
  const item={name,sector:$('#ccBizSector').value.trim(),market:$('#ccBizMarket').value.trim(),status:$('#ccBizStatus').value,revenue:num('#ccBizRevenue'),cost:num('#ccBizCost'),cash:num('#ccBizCash'),updated:new Date().toISOString().slice(0,10)};
  state.businesses.unshift(item);save();['ccBizName','ccBizSector','ccBizMarket','ccBizRevenue','ccBizCost','ccBizCash'].forEach(id=>$('#'+id).value='');render();
 });
 $('#ccBusinessList')?.addEventListener('click',e=>{const del=e.target.closest('[data-cc-delete]'),edit=e.target.closest('[data-cc-edit]');if(del){state.businesses.splice(+del.dataset.ccDelete,1);save();render()}if(edit){const i=+edit.dataset.ccEdit,b=state.businesses[i];$('#ccBizName').value=b.name;$('#ccBizSector').value=b.sector;$('#ccBizMarket').value=b.market;$('#ccBizStatus').value=b.status;$('#ccBizRevenue').value=b.revenue;$('#ccBizCost').value=b.cost;$('#ccBizCash').value=b.cash;state.businesses.splice(i,1);save();render()}});
 $('#ccAddDecision')?.addEventListener('click',()=>{const title=$('#ccDecisionTitle').value.trim();if(!title)return alert('Describe the decision.');state.decisions.unshift({title,options:$('#ccDecisionOptions').value.trim(),evidence:$('#ccDecisionEvidence').value.trim(),review:$('#ccDecisionDate').value,status:'Open',created:new Date().toISOString()});save();['ccDecisionTitle','ccDecisionOptions','ccDecisionEvidence','ccDecisionDate'].forEach(id=>$('#'+id).value='');render()});
 $('#ccDecisionList')?.addEventListener('click',e=>{const d=e.target.closest('[data-cc-decision]'),x=e.target.closest('[data-cc-decision-delete]');if(d){state.decisions[+d.dataset.ccDecision].status='Reviewed';save();render()}if(x){state.decisions.splice(+x.dataset.ccDecisionDelete,1);save();render()}});
 $('#ccAddRisk')?.addEventListener('click',()=>{const name=$('#ccRiskName').value.trim();if(!name)return alert('Enter a risk.');state.risks.unshift({name,level:$('#ccRiskLevel').value,impact:$('#ccRiskImpact').value.trim(),mitigation:$('#ccRiskMitigation').value.trim(),owner:$('#ccRiskOwner').value.trim(),status:'Open'});save();['ccRiskName','ccRiskImpact','ccRiskMitigation','ccRiskOwner'].forEach(id=>$('#'+id).value='');render()});
 $('#ccRiskList')?.addEventListener('click',e=>{const d=e.target.closest('[data-cc-risk-done]'),x=e.target.closest('[data-cc-risk-delete]');if(d){state.risks[+d.dataset.ccRiskDone].level='Controlled';save();render()}if(x){state.risks.splice(+x.dataset.ccRiskDelete,1);save();render()}});
 $('#ccSaveAllocation')?.addEventListener('click',()=>{const surplus=num('#ccSurplus'),reserve=num('#ccReserve'),debt=num('#ccDebt'),reinvest=num('#ccReinvest'),assets=num('#ccAssets'),total=reserve+debt+reinvest+assets;if(!surplus)return alert('Enter available surplus.');if(total>surplus)return alert('Allocations exceed available surplus. Reduce the amounts before saving.');state.allocations.unshift({period:$('#ccPeriod').value||new Date().toISOString().slice(0,7),surplus,reserve,debt,reinvest,assets,total,pct:total/surplus*100});save();render();$('#ccAllocationResult').textContent=`Recorded ${money(total,currency())} of ${money(surplus,currency())}. Unallocated balance: ${money(surplus-total,currency())}.`});
 $('#ccStressTest')?.addEventListener('click',()=>{const revenue=num('#ccStressRevenue'),cost=num('#ccStressCost'),fixed=num('#ccStressFixed'),drop=Number($('#ccStressDrop').value)||0;if(drop<0||drop>100)return alert('Revenue decline must be between 0% and 100%.');const base=revenue-cost-fixed,stressed=revenue*(1-drop/100)-cost-fixed;$('#ccStressResult').innerHTML=`<p>Current modeled operating balance: <b>${money(base,currency())}</b></p><p>After a ${drop}% revenue decline, modeled balance: <b>${money(stressed,currency())}</b></p><p>${stressed<0?'This scenario produces a modeled shortfall. Review costs, cash reserves, debt commitments and realistic response options.':'This scenario remains positive under the entered assumptions; check whether all variable costs fall with revenue.'}</p><small>This is a simplified sensitivity test, not a forecast. Costs are held constant as entered; actual cost behaviour may differ.</small>`});
 $('#ccAiReview')?.addEventListener('click',async()=>{const out=$('#ccAiResult');out.textContent='Preparing a portfolio review…';const base=(localStorage.getItem('wealthpath14:backend')||'').replace(/\/$/,'');if(!base){out.textContent='Connect your secure HTTPS AI backend in App & AI settings first.';return;}try{const lang=window.WP_I18N?.name||'English';const r=await fetch(base+'/api/command-review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({language:lang,businesses:state.businesses,decisions:state.decisions,risks:state.risks,allocations:state.allocations.slice(0,12)})});const j=await r.json();if(!r.ok)throw new Error(j.error||'AI review failed');out.textContent=j.text||'No review returned.';}catch(e){out.textContent='Portfolio review unavailable: '+e.message+'. Your saved command-centre records remain available locally.';}});
 $('#ccExport')?.addEventListener('click',()=>{const blob=new Blob([JSON.stringify({version:'21.0',exportedAt:new Date().toISOString(),commandCenter:state},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='wealthpath-21-command-center.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)});
 document.addEventListener('click',e=>{if(e.target.closest('[data-tab="command"]'))render()});
 render();
})();
