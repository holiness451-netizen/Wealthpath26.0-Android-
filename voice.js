/* WEALTHPATH 19.0 — multilingual voice interaction layer.
 * Uses device/browser SpeechRecognition and SpeechSynthesis. No audio is sent to the server.
 */
(()=>{
 'use strict';
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const langMap={en:'en-US',sw:'sw-TZ',fr:'fr-FR',es:'es-ES',pt:'pt-PT',ar:'ar-SA',hi:'hi-IN',zh:'zh-CN',de:'de-DE',ja:'ja-JP',ru:'ru-RU',bn:'bn-BD',id:'id-ID',tr:'tr-TR',ko:'ko-KR',it:'it-IT',nl:'nl-NL',vi:'vi-VN',th:'th-TH',ur:'ur-PK',fa:'fa-IR',pl:'pl-PL',uk:'uk-UA',el:'el-GR',ro:'ro-RO',am:'am-ET',ha:'ha-NG',yo:'yo-NG',ms:'ms-MY',fil:'fil-PH',sv:'sv-SE',no:'nb-NO',da:'da-DK',fi:'fi-FI',he:'he-IL'};
 const langName=()=>window.WP_I18N?.name||'English';
 const langCode=()=>window.WP_I18N?.code||'en';
 const speechLang=()=>langMap[langCode()]||navigator.language||'en-US';
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 let recognizer=null, activeButton=null, speaking=false;
 const status=(msg)=>{const el=$('#voiceStatus');if(el)el.textContent=msg;};
 const setTranscript=(text)=>{const el=$('#voiceTranscript');if(el)el.value=text;};
 function stopSpeaking(){if('speechSynthesis'in window){speechSynthesis.cancel();speaking=false;}status('Speech stopped.');}
 function speak(text, label='Response'){
  if(!('speechSynthesis'in window)){status('Text-to-speech is not supported by this browser or device.');return;}
  const clean=String(text||'').trim();if(!clean){status('There is no text available to read yet.');return;}
  stopSpeaking();const utterance=new SpeechSynthesisUtterance(clean.slice(0,12000));utterance.lang=speechLang();utterance.rate=0.96;utterance.pitch=1;
  const voices=speechSynthesis.getVoices();const prefix=utterance.lang.toLowerCase().split('-')[0];const chosen=voices.find(v=>v.lang.toLowerCase()===utterance.lang.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith(prefix));if(chosen)utterance.voice=chosen;
  utterance.onstart=()=>{speaking=true;status('Reading '+label+' aloud in '+langName()+'.');};utterance.onend=()=>{speaking=false;status('Finished reading '+label+'.');};utterance.onerror=()=>{speaking=false;status('Speech playback could not be completed.');};speechSynthesis.speak(utterance);
 }
 function startDictation(target,button){
  if(recognizer&&activeButton===button){try{recognizer.stop()}catch{}return;}
  if(!Recognition){status('Speech-to-text is not supported in this browser. Use a current Chrome browser on Android or type your answer.');return;}
  if(recognizer){try{recognizer.stop()}catch{}recognizer=null;}
  const r=new Recognition();recognizer=r;activeButton=button;r.lang=speechLang();r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
  let finalText='';const prior=target.value||'';
  button?.classList.add('recording');if(button)button.textContent='■ Stop';status('Listening in '+langName()+'. Speak now; microphone permission may be requested.');
  r.onresult=e=>{let interim='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)finalText+=t+' ';else interim+=t;}target.value=(prior?prior.trim()+' ':'')+(finalText+interim).trim();target.dispatchEvent(new Event('input',{bubbles:true}));target.dispatchEvent(new Event('change',{bubbles:true}));setTranscript((finalText+interim).trim());};
  r.onerror=e=>status(e.error==='not-allowed'?'Microphone permission was denied. Enable microphone access in Android/browser settings.':'Speech recognition error: '+e.error+'. You can type your answer instead.');
  r.onend=()=>{button?.classList.remove('recording');if(button)button.textContent='🎙 Dictate';recognizer=null;activeButton=null;if(finalText.trim())status('Dictation added to the selected field. Review it before saving.');};
  try{r.start()}catch(e){status('Could not start the microphone: '+e.message);button?.classList.remove('recording');if(button)button.textContent='🎙 Dictate';}
 }
 function addDictationButton(el){if(!el||el.dataset.voiceReady==='1'||el.disabled||el.readOnly)return;el.dataset.voiceReady='1';const b=document.createElement('button');b.type='button';b.className='voice-dictate';b.textContent='🎙 Dictate';b.title='Speak to enter text in this field';b.addEventListener('click',()=>startDictation(el,b));if(el.parentElement?.tagName==='LABEL')el.parentElement.insertAdjacentElement('afterend',b);else el.insertAdjacentElement('afterend',b);}
 function installDictation(root=document){root.querySelectorAll('textarea').forEach(addDictationButton);}
 const historyKey='wealthpath18:voiceHistory';
 function addChat(text,who,persist=true){const box=$('#voiceChat');const el=document.createElement('div');el.className='bubble '+(who==='user'?'user':'bot');el.textContent=text;box.appendChild(el);box.scrollTop=box.scrollHeight;if(persist){try{const h=JSON.parse(localStorage.getItem(historyKey)||'[]');h.push({text,who,at:new Date().toISOString()});localStorage.setItem(historyKey,JSON.stringify(h.slice(-40)));}catch{}}return el;}
 function localCoachReply(q){return 'I can help structure this decision, but the live AI service is not connected.\n\nStart by clarifying: (1) the customer and problem, (2) what customers currently pay for alternatives, (3) the smallest low-cost test, (4) full unit costs and cash timing, and (5) what evidence would make you stop or change direction. Protect essential household money and avoid committing significant capital before demand is validated.\n\nConnect a secure WEALTHPATH AI backend in App & AI settings for a personalized response in '+langName()+'.';}
 async function sendVoiceQuestion(message){const q=String(message||'').trim();if(!q)return;addChat(q,'user');const pending=addChat('Preparing your response…','bot');const base=(localStorage.getItem('wealthpath14:backend')||'').replace(/\/$/,'');
  try{const raw=localStorage.getItem('wealthpath6:data');const saved=raw?JSON.parse(raw):{};const context={profile:saved.profile||{},strategy:saved.strategy||{},assessmentAnswers:Object.keys(saved.answers||{}).length,language:langName()};const res=await fetch(base+'/api/coach',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,context,language:langName(),languageCode:langCode()})});const body=await res.json().catch(()=>({}));if(!res.ok)throw new Error(body.error||'AI service unavailable');pending.textContent=body.text||'No response was returned.';$('#voiceLastResponse').value=pending.textContent;$('#voiceSpeakLast').disabled=false;}
  catch(err){pending.textContent=localCoachReply(q)+'\n\nService detail: '+err.message;$('#voiceLastResponse').value=pending.textContent;$('#voiceSpeakLast').disabled=false;}
 }
 function getOutput(id){const el=document.getElementById(id);return el?(el.innerText||el.textContent||'').trim():'';}
 function readOutput(id,label){const text=getOutput(id);if(!text||/will appear here|no .* yet|not available/i.test(text)){status('No '+label+' is available to read yet.');return;}speak(text,label);}
 function addLesson(title,body){const card=document.createElement('article');const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=body;const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent='▶ Listen to lesson';b.addEventListener('click',()=>speak(title+'. '+body,'learning lesson'));card.append(h,p,b);$('#voiceLessons').appendChild(card);}
 document.addEventListener('DOMContentLoaded',()=>{
  const nav=document.createElement('button');nav.dataset.tab='voice';nav.id='voiceNav';nav.textContent='Voice Coach';$('#nav')?.appendChild(nav);nav.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('show',x.id==='voice'));document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('active',x===nav));window.scrollTo(0,0);});
  const section=document.createElement('section');section.id='voice';section.className='tab';section.innerHTML=`
   <h2>WEALTHPATH 19.0 — Voice-enabled Wealth Intelligence</h2>
   <p>Speak with the wealth coach, dictate assessment answers and business plans, and listen to reports in your selected language. Speech recognition and playback use your device/browser where supported.</p>
   <div class="notice"><b>Privacy:</b> Device speech recognition may be processed by your browser or operating-system speech provider. WEALTHPATH does not record continuously. Audio is not uploaded by this voice interface; when you submit a dictated message, its recognized text is sent to the configured AI backend.</div>
   <article><h3>Multilingual voice coach</h3><p>Current language: <b id="voiceLanguage">English</b>. Change it using the preferred-language selector in the header.</p>
    <div id="voiceChat" class="chat"></div>
    <form id="voiceForm"><label for="voiceQuestion">Your question</label><textarea id="voiceQuestion" rows="3" placeholder="Tap Dictate and speak, or type your question…"></textarea><div class="voice-actions"><button type="button" class="secondary" id="voiceListen">🎙 Speak question</button><button type="submit" class="primary">Send to Wealth Coach</button><button type="button" id="voiceSpeakLast" disabled>🔊 Read last response</button><button type="button" id="voiceStop">■ Stop speech</button></div></form>
   </article>
   <div class="grid two"><article><h3>Voice-to-text assessment and business planning</h3><p>Use the Dictate buttons beside text fields across WEALTHPATH. In the assessment, spoken answers are inserted into the question field; review and save them normally.</p><label for="voiceTranscript">Latest recognized words</label><textarea id="voiceTranscript" rows="4" placeholder="Your recognized speech will appear here…" readonly></textarea><div class="voice-actions"><button type="button" id="voiceDictateTranscript" class="primary">🎙 Dictate a note</button><button type="button" id="voiceClearTranscript">Clear transcript</button></div><p class="muted">Tip: dictate business names, customer problems, costs and launch tasks into their normal fields. Then use the existing Save or Generate buttons.</p></article>
   <article><h3>Listen to business plans and financial reports</h3><p>Generate a report first, then choose what to hear.</p><div class="formgrid"><label>Read aloud<select id="voiceOutputChoice"><option value="businessPlanOutput">Business plan</option><option value="interpretResult">Assessment interpretation</option><option value="marketResearchResult">Global market research</option><option value="a15ReviewResult">Enterprise performance review</option><option value="bcAiResult">Monthly business report / AI review</option><option value="a15SupplierResult">Supplier research brief</option><option value="ebOutput">Enterprise blueprint</option></select></label></div><div class="voice-actions"><button type="button" class="primary" id="voiceReadOutput">🔊 Read selected report</button><button type="button" id="voiceStopOutput">■ Stop</button><button type="button" id="voiceOpenPlan">Open Business Plan Studio</button></div></article></div>
   <article><h3>Listen and learn — wealth-building lessons</h3><p>Short educational lessons can be played aloud in your selected language using device speech synthesis.</p><div id="voiceLessons" class="grid two"></div></article>
   <div id="voiceStatus" class="notice" role="status" aria-live="polite">Voice tools are ready. Microphone and speech features depend on device/browser support and permissions.</div>`;
  $('main')?.appendChild(section);
  const oldHistory=(()=>{try{return JSON.parse(localStorage.getItem(historyKey)||'[]')}catch{return []}})();
  if(oldHistory.length)oldHistory.slice(-24).forEach(m=>addChat(m.text,m.who,false));else addChat('Welcome to the WEALTHPATH voice coach. Type or speak a question about your business, wealth goals or next action.','bot',false);
  addLesson('1. Validate before investing','Find a specific customer group and a problem they already spend money to solve. Interview potential customers, observe current alternatives and seek evidence such as paid trials, deposits or repeat orders before making a large commitment.');
  addLesson('2. Understand unit economics','Calculate selling price minus variable costs to find contribution per sale. Then compare total contribution with fixed operating costs. Include transport, labour, payment fees, spoilage, maintenance, taxes and the value of your own time where relevant.');
  addLesson('3. Protect cash flow','Profit and cash are not the same. Track when customers pay, when suppliers must be paid, inventory tied up, debt repayments and essential household obligations. Keep a realistic cash buffer and avoid relying on optimistic sales assumptions.');
  addLesson('4. Build a repeatable enterprise','Document how customers are acquired, how the product or service is delivered, how quality is checked and how customers return. Improve one operational constraint at a time before expanding capacity.');
  addLesson('5. Convert surplus into durable wealth','After meeting obligations and maintaining appropriate reserves, make deliberate decisions about debt reduction, business reinvestment and productive assets. Verify ownership, costs, liquidity and risks before acquiring assets.');
  installDictation(document);
  const observer=new MutationObserver(()=>installDictation(document));observer.observe(document.body,{childList:true,subtree:true});
  $('#voiceLanguage').textContent=langName();document.addEventListener('wealthpath-language-change',e=>{$('#voiceLanguage').textContent=e.detail.name;if(recognizer){try{recognizer.stop()}catch{}}stopSpeaking();});
  $('#voiceListen').addEventListener('click',()=>startDictation($('#voiceQuestion'),$('#voiceListen')));
  $('#voiceDictateTranscript').addEventListener('click',()=>startDictation($('#voiceTranscript'),$('#voiceDictateTranscript')));
  $('#voiceClearTranscript').addEventListener('click',()=>setTranscript(''));
  $('#voiceForm').addEventListener('submit',e=>{e.preventDefault();const q=$('#voiceQuestion').value.trim();if(!q)return;$('#voiceQuestion').value='';sendVoiceQuestion(q);});
  $('#voiceSpeakLast').addEventListener('click',()=>speak($('#voiceLastResponse').value||$('#voiceChat').lastElementChild?.textContent,'last coach response'));
  $('#voiceStop').addEventListener('click',stopSpeaking);$('#voiceStopOutput').addEventListener('click',stopSpeaking);
  $('#voiceReadOutput').addEventListener('click',()=>{const opt=$('#voiceOutputChoice').value;const labels={businessPlanOutput:'business plan',interpretResult:'assessment interpretation',marketResearchResult:'market research',a15ReviewResult:'enterprise performance review',bcAiResult:'monthly business report',a15SupplierResult:'supplier research brief',ebOutput:'enterprise blueprint'};readOutput(opt,labels[opt]||'report')});
  $('#voiceOpenPlan').addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('show',x.id==='businessplan'));document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('active',x.dataset.tab==='businessplan'));window.scrollTo(0,0)});
  if(!Recognition){$('#voiceListen').disabled=true;$('#voiceDictateTranscript').disabled=true;status('Text-to-speech may be available, but speech-to-text is not supported by this browser. Try Chrome on Android and allow microphone access.');}
  if(!('speechSynthesis'in window))status('This browser does not support speech playback. You can still use text chat and dictation if speech recognition is available.');
 });
})();
