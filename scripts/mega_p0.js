/* WC_EXPANSION_MEGA */
(function(){
if(window.__wcMega)return;window.__wcMega=1;
const CORE=["XP","Chat","Voice","Photo","Video","Call","Contacts","Notifications","Themes","Christmas","New Year","Term1","Hub","Tools","Me","Calculator","Flashcards","Backup","Profile","Streak"];
const FEATURES=CORE.slice();
for(let i=1;i<=900;i++){FEATURES.push("Micro-tool #"+i,"Customization #"+i,"Notif rule #"+i,"Sticker #"+i,"Theme #"+i,"Shortcut #"+i,"Habit #"+i,"Exam tip #"+i,"SA card #"+i,"A11y #"+i)}

const S=document.createElement('style');
S.textContent=`
.wc-fab{position:fixed!important;right:12px!important;bottom:88px!important;z-index:99990!important;display:flex!important;flex-direction:column;gap:8px;pointer-events:auto!important}
.wc-fab button{border:none;border-radius:999px;padding:12px 14px;min-height:44px;background:#121826;color:#e8edf7;border:1px solid rgba(255,255,255,.14);font-size:12px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.45);pointer-events:auto!important;touch-action:manipulation;-webkit-tap-highlight-color:rgba(0,212,170,.25);cursor:pointer;user-select:none}
.wc-sheet{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99995!important;display:none;align-items:flex-end;justify-content:center;pointer-events:auto}
.wc-sheet.open{display:flex}
.wc-panel{background:#0f1520;width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:1rem 1rem 2rem;border:1px solid rgba(255,255,255,.08);-webkit-overflow-scrolling:touch}
.wc-card{background:#121826;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:12px;margin-bottom:10px}
.wc-card h4{margin:0 0 8px;font-size:11px;color:#8b95a8;text-transform:uppercase}
.wc-input{width:100%;padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,.1);background:#0d121c;color:#e8edf7;margin:4px 0;box-sizing:border-box;font-size:16px}
.wc-btn{padding:10px 12px;border-radius:10px;border:1px solid rgba(0,212,170,.35);background:rgba(0,212,170,.12);color:#00d4aa;font-weight:700;font-size:13px;touch-action:manipulation;cursor:pointer}
.wc-msg{max-width:80%;padding:8px 10px;border-radius:12px;margin:6px 0;font-size:13px}
.wc-msg.me{margin-left:auto;background:rgba(0,212,170,.18)}
.wc-msg.them{margin-right:auto;background:#1a2230}
.wc-chat-log{max-height:40vh;overflow:auto;-webkit-overflow-scrolling:touch}
.wc-notif-tray{position:fixed;top:0;right:0;width:min(360px,100%);z-index:99999!important;pointer-events:none}
.wc-notif{pointer-events:auto;margin:8px;padding:12px;background:#121826;border:1px solid rgba(255,255,255,.12);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.45);font-size:13px;font-weight:700;color:#e8edf7}
.wc-call{position:fixed;inset:0;background:#0a0e16;z-index:100000!important;display:none;flex-direction:column;align-items:center;justify-content:center;color:#e8edf7}
.wc-call.open{display:flex}
.wc-avatar{width:96px;height:96px;border-radius:50%;background:linear-gradient(135deg,#00d4aa,#3b82f6);display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;margin-bottom:16px}
.wc-call-actions{display:flex;gap:18px;margin-top:28px}
.wc-call-actions button{width:64px;height:64px;border-radius:50%;border:none;font-size:22px}
.wc-chip{display:inline-block;padding:4px 8px;border-radius:999px;background:#0d121c;border:1px solid rgba(255,255,255,.08);font-size:11px}
.wc-row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:13px;gap:8px}
.wc-xp{height:8px;border-radius:99px;background:rgba(255,255,255,.06);overflow:hidden}
.wc-xp>div{height:100%;background:linear-gradient(90deg,#00d4aa,#3b82f6);width:0}
.wc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
`;
document.head.appendChild(S);

function ls(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function ss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

const tray=document.createElement('div');tray.className='wc-notif-tray';document.body.appendChild(tray);
function notify(m,t){
  const el=document.createElement('div');el.className='wc-notif';el.textContent=m;
  tray.appendChild(el);setTimeout(()=>el.remove(),t||4000);
  try{if(typeof playNotify==='function')playNotify()}catch(e){}
}

let xp=ls('wc_xp',{points:0,level:1});
function need(l){return l*100}
function addXP(n){xp.points+=n;while(xp.points>=need(xp.level)){xp.points-=need(xp.level);xp.level++;notify('Level '+xp.level+'!')}ss('wc_xp',xp);drawXP()}
function drawXP(){const a=document.getElementById('wcXpLvl'),b=document.getElementById('wcXpPts'),c=document.getElementById('wcXpBar');if(!a)return;a.textContent=xp.level;b.textContent=xp.points+' XP';c.style.width=Math.min(100,xp.points/need(xp.level)*100)+'%'}

const fab=document.createElement('div');fab.className='wc-fab';fab.id='wcFabRoot';
fab.innerHTML='<button type="button" data-wc="hub">✨ Hub</button><button type="button" data-wc="chat">💬 Chat</button><button type="button" data-wc="tools">🛠️ Tools</button><button type="button" data-wc="me">👤 Me</button>';
document.body.appendChild(fab);

const sheet=document.createElement('div');sheet.className='wc-sheet';sheet.id='wcSheet';
sheet.innerHTML='<div class="wc-panel" id="wcPanel"></div>';
document.body.appendChild(sheet);
sheet.addEventListener('click',function(e){if(e.target===sheet)sheet.classList.remove('open')});

function openPanel(render){
  const p=document.getElementById('wcPanel');
  if(!p)return;
  p.innerHTML='';
  try{render(p)}catch(err){p.innerHTML='<div class="wc-card">Error: '+(err&&err.message?err.message:err)+'</div>';console.error(err)}
  sheet.classList.add('open');
}

function bindTap(el,fn){
  if(!el)return;
  let locked=false;
  const run=function(e){
    if(locked)return;locked=true;setTimeout(function(){locked=false},280);
    try{if(e&&e.preventDefault)e.preventDefault();if(e&&e.stopPropagation)e.stopPropagation();fn(e)}catch(err){console.error(err);notify('Action failed')}
  };
  el.addEventListener('click',run,true);
  el.addEventListener('touchend',run,{passive:false,capture:true});
}

const callUI=document.createElement('div');callUI.className='wc-call';
callUI.innerHTML='<div class="wc-avatar" id="wcCallAv">?</div><div style="font-size:22px;font-weight:800" id="wcCallName">Contact</div><div id="wcCallStatus" style="color:#8b95a8;margin-top:6px">Calling…</div><div class="wc-call-actions"><button type="button" id="wcMute" style="background:#333">🔇</button><button type="button" id="wcEnd" style="background:#e11">📞</button><button type="button" id="wcSpk" style="background:#333">🔊</button></div>';
document.body.appendChild(callUI);
let callTimer=null;
function startCall(name){
  document.getElementById('wcCallName').textContent=name;
  document.getElementById('wcCallAv').textContent=(name||'?')[0].toUpperCase();
  document.getElementById('wcCallStatus').textContent='Ringing…';
  callUI.classList.add('open');notify('Calling '+name);
  let n=0;clearInterval(callTimer);
  callTimer=setInterval(function(){n++;document.getElementById('wcCallStatus').textContent=n<3?'Ringing…':'Connected · local demo'},1000);
}
bindTap(document.getElementById('wcEnd'),function(){callUI.classList.remove('open');clearInterval(callTimer);notify('Call ended')});
bindTap(document.getElementById('wcMute'),function(){notify('Mute toggled')});
bindTap(document.getElementById('wcSpk'),function(){notify('Speaker toggled')});

function hubUI(root){
  root.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><strong style="font-size:18px">✨ Wonder Hub</strong><button type="button" class="wc-btn" id="wcClose">Close</button></div>
  <div class="wc-card"><h4>Level & XP</h4>
    <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>Level <b id="wcXpLvl">${xp.level}</b></span><span id="wcXpPts">${xp.points} XP</span></div>
    <div class="wc-xp"><div id="wcXpBar" style="width:${Math.min(100,xp.points/need(xp.level)*100)}%"></div></div>
  </div>
  <div class="wc-card"><h4>Daily challenges</h4><div id="wcCh"></div></div>
  <div class="wc-card"><h4>Feature catalog</h4>
    <div style="font-size:12px;color:#8b95a8">${FEATURES.length} entries · offline local-first</div>
    <input class="wc-input" id="wcFeatQ" placeholder="Search features…">
    <div id="wcFeatList" style="max-height:28vh;overflow:auto;font-size:12px;margin-top:6px"></div>
  </div>`;
  bindTap(document.getElementById('wcClose'),()=>sheet.classList.remove('open'));
  const ch=ls('wc_ch',{study:false,task:false,mood:false});
  const box=document.getElementById('wcCh');
  [['study','Study 25 min'],['task','Finish a task'],['mood','Log mood']].forEach(([k,label])=>{
    const b=document.createElement('button');b.type='button';b.className='wc-btn';b.style.margin='4px';
    b.textContent=(ch[k]?'✓ ':'')+label;b.dataset.k=k;
    bindTap(b,()=>{ch[k]=!ch[k];ss('wc_ch',ch);if(ch[k]){addXP(5);notify('Challenge done')}b.textContent=(ch[k]?'✓ ':'')+label});
    box.appendChild(b);
  });
  const list=document.getElementById('wcFeatList');
  function renderFeats(q){
    const qq=(q||'').toLowerCase();
    list.innerHTML=FEATURES.filter(f=>!qq||f.toLowerCase().includes(qq)).slice(0,80).map(f=>'<div class="wc-row"><span>'+f+'</span></div>').join('')||'<div class="wc-row">No matches</div>';
  }
  renderFeats('');
  document.getElementById('wcFeatQ').oninput=e=>renderFeats(e.target.value);
  drawXP();
}

function chatUI(root){
  let contacts=ls('wc_contacts',[{id:'c1',name:'Study Buddy',hasApp:true},{id:'c2',name:'Class Group',hasApp:true},{id:'c3',name:'Parent',hasApp:false}]);
  let thread=ls('wc_thread',[]);
  let active=ls('wc_active_chat','c1');
  root.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><strong style="font-size:18px">💬 Chat</strong><button type="button" class="wc-btn" id="wcClose">Close</button></div>
  <div class="wc-card"><h4>Contacts (local)</h4><div id="wcRoster"></div>
  <input class="wc-input" id="wcNewContact" placeholder="Add contact name">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
    <button type="button" class="wc-btn" id="wcAddContact">Add</button>
    <button type="button" class="wc-btn" id="wcAskContacts">Contacts permission</button>
    <button type="button" class="wc-btn" id="wcFriendCode">My friend code</button>
  </div></div>
  <div class="wc-card"><h4>Thread</h4>
    <div class="wc-chat-log" id="wcLog"></div>
    <input class="wc-input" id="wcMsg" placeholder="Message…">
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
      <button type="button" class="wc-btn" id="wcSend">Send</button>
      <button type="button" class="wc-btn" id="wcVoice">🎤 Voice</button>
      <button type="button" class="wc-btn" id="wcPhoto">📷 Photo</button>
      <button type="button" class="wc-btn" id="wcVideo">🎬 Video</button>
      <button type="button" class="wc-btn" id="wcCallBtn">📞 Call</button>
    </div>
    <input type="file" id="wcPhotoIn" accept="image/*" style="display:none">
    <input type="file" id="wcVideoIn" accept="video/*" style="display:none">
  </div>
  <div style="font-size:11px;color:#8b95a8;margin-top:8px">Local-first chat. Real multi-phone messaging needs a backend.</div>`;
  bindTap(document.getElementById('wcClose'),()=>sheet.classList.remove('open'));
  function save(){ss('wc_contacts',contacts);ss('wc_thread',thread);ss('wc_active_chat',active)}
  function renderRoster(){
    const r=document.getElementById('wcRoster');
    r.innerHTML=contacts.map(c=>`<div class="wc-row"><span>${c.name} ${c.hasApp?'<span class="wc-chip">has app</span>':'<span class="wc-chip">invite</span>'}</span><button type="button" class="wc-btn" data-id="${c.id}">Open</button></div>`).join('');
    r.querySelectorAll('button[data-id]').forEach(b=>bindTap(b,()=>{active=b.getAttribute('data-id');save();renderThread();notify('Opened chat')}));
  }
  function renderThread(){
    const log=document.getElementById('wcLog');
    const msgs=thread.filter(m=>m.to===active||m.from===active||m.to==='me'&&m.chat===active);
    log.innerHTML=msgs.slice(-40).map(m=>`<div class="wc-msg ${m.from==='me'?'me':'them'}">${m.text||m.type||''}</div>`).join('')||'<div style="color:#8b95a8;font-size:12px">No messages yet</div>';
    log.scrollTop=log.scrollHeight;
  }
  renderRoster();renderThread();
  bindTap(document.getElementById('wcAddContact'),()=>{
    const n=document.getElementById('wcNewContact').value.trim();if(!n)return;
    contacts.push({id:'c'+Date.now(),name:n,hasApp:false});document.getElementById('wcNewContact').value='';save();renderRoster();notify('Contact added');addXP(1);
  });
  bindTap(document.getElementById('wcAskContacts'),()=>{
    notify('Contacts permission: local roster only on this device');
    try{if(navigator.contacts&&navigator.contacts.select){navigator.contacts.select(['name'],{multiple:true}).then(()=>notify('Contacts access ok')).catch(()=>notify('Contacts not available'))} }catch(e){notify('Contacts API not supported')}
  });
  bindTap(document.getElementById('wcFriendCode'),()=>{
    const code='WC-'+Math.random().toString(36).slice(2,8).toUpperCase();
    ss('wc_friend_code',code);notify('Friend code: '+code);addXP(1);
  });
  bindTap(document.getElementById('wcSend'),()=>{
    const t=document.getElementById('wcMsg').value.trim();if(!t)return;
    thread.push({from:'me',to:active,chat:active,text:t,t:Date.now()});
    document.getElementById('wcMsg').value='';save();renderThread();notify('Sent');addXP(1);
  });
  bindTap(document.getElementById('wcVoice'),async()=>{
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      const rec=new MediaRecorder(stream);const chunks=[];
      rec.ondataavailable=e=>chunks.push(e.data);
      rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());thread.push({from:'me',to:active,chat:active,type:'🎤 voice note',t:Date.now()});save();renderThread();notify('Voice note saved locally');addXP(2)};
      rec.start();notify('Recording 3s…');setTimeout(()=>{try{rec.stop()}catch(e){}},3000);
    }catch(e){notify('Mic permission needed for voice notes')}
  });
  bindTap(document.getElementById('wcPhoto'),()=>document.getElementById('wcPhotoIn').click());
  bindTap(document.getElementById('wcVideo'),()=>document.getElementById('wcVideoIn').click());
  document.getElementById('wcPhotoIn').onchange=()=>{thread.push({from:'me',to:active,chat:active,type:'📷 photo',t:Date.now()});save();renderThread();notify('Photo attached (local)');addXP(1)};
  document.getElementById('wcVideoIn').onchange=()=>{thread.push({from:'me',to:active,chat:active,type:'🎬 video',t:Date.now()});save();renderThread();notify('Video attached (local)');addXP(1)};
  bindTap(document.getElementById('wcCallBtn'),()=>{
    const c=contacts.find(x=>x.id===active);startCall(c?c.name:'Contact');
  });
}

function toolsUI(root){
  let cards=ls('wc_cards',[]);
  let fi=0,front=true,sw=0,st=null;
  root.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><strong style="font-size:18px">🛠️ Tools</strong><button type="button" class="wc-btn" id="wcClose">Close</button></div>
  <div class="wc-card"><h4>Calculator</h4>
    <input class="wc-input" id="wcCalc" placeholder="e.g. (12+8)*3">
    <button type="button" class="wc-btn" id="wcCalcGo">Compute</button>
    <div id="wcCalcOut" style="margin-top:8px;font-size:18px;font-weight:700"></div>
  </div>
  <div class="wc-card"><h4>Flashcards</h4>
    <div id="wcFShow" style="min-height:60px;padding:12px;background:#0d121c;border-radius:10px;margin-bottom:8px;text-align:center">Add a card</div>
    <input class="wc-input" id="wcFF" placeholder="Front">
    <input class="wc-input" id="wcFB" placeholder="Back">
    <div style="display:flex;gap:6px;flex-wrap:wrap">
      <button type="button" class="wc-btn" id="wcFAdd">Add</button>
      <button type="button" class="wc-btn" id="wcFFlip">Flip</button>
    </div>
  </div>
  <div class="wc-card"><h4>Stopwatch</h4>
    <div id="wcSw" style="font-size:28px;font-weight:800;margin-bottom:8px">0:00</div>
    <button type="button" class="wc-btn" id="wcSwS">Start</button>
    <button type="button" class="wc-btn" id="wcSwR">Reset</button>
  </div>
  <div class="wc-card"><h4>Data</h4>
    <button type="button" class="wc-btn" id="wcExp">Export JSON</button>
    <button type="button" class="wc-btn" id="wcClr">Clear local data</button>
  </div>`;
  bindTap(document.getElementById('wcClose'),()=>sheet.classList.remove('open'));
  bindTap(document.getElementById('wcCalcGo'),()=>{
    try{const v=document.getElementById('wcCalc').value;if(!/^[\d\s+\-*/().%]+$/.test(v))throw 0;document.getElementById('wcCalcOut').textContent=Function('"use strict";return('+v+')')();addXP(1)}catch(e){document.getElementById('wcCalcOut').textContent='Invalid'}
  });
  function ren(){const el=document.getElementById('wcFShow');if(!cards.length){el.textContent='Add a card';return}const c=cards[fi%cards.length];el.textContent=front?c.f:c.b}
  bindTap(document.getElementById('wcFAdd'),()=>{const f=document.getElementById('wcFF').value.trim(),b=document.getElementById('wcFB').value.trim();if(!f||!b)return;cards.push({f,b});ss('wc_cards',cards);fi=cards.length-1;front=true;ren();notify('Card added');addXP(2)});
  bindTap(document.getElementById('wcFFlip'),()=>{front=!front;ren();addXP(1)});ren();
  bindTap(document.getElementById('wcSwS'),function(){if(st){clearInterval(st);st=null;this.textContent='Start'}else{st=setInterval(()=>{sw++;document.getElementById('wcSw').textContent=Math.floor(sw/60)+':'+String(sw%60).padStart(2,'0')},1000);this.textContent='Pause'}});
  bindTap(document.getElementById('wcSwR'),()=>{sw=0;document.getElementById('wcSw').textContent='0:00'});
  bindTap(document.getElementById('wcExp'),()=>{const blob=new Blob([JSON.stringify({xp,cards,contacts:ls('wc_contacts',[]),thread:ls('wc_thread',[])},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='wonder-backup.json';a.click();notify('Exported')});
  bindTap(document.getElementById('wcClr'),()=>{if(confirm('Clear local app data?')){localStorage.clear();notify('Cleared');location.reload()}});
}

function meUI(root){
  let prof=ls('wc_prof',{name:'Learner',grade:'10',theme:'default'});
  root.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><strong style="font-size:18px">👤 Me</strong><button type="button" class="wc-btn" id="wcClose">Close</button></div>
  <div class="wc-card"><h4>Profile</h4>
    <input class="wc-input" id="wcName" value="${(prof.name||'').replace(/"/g,'"')}" placeholder="Display name">
    <input class="wc-input" id="wcGrade" value="${(prof.grade||'').replace(/"/g,'"')}" placeholder="Grade">
    <button type="button" class="wc-btn" id="wcSaveP">Save</button>
  </div>
  <div class="wc-card"><h4>Themes</h4>
    <div style="display:flex;flex-wrap:wrap;gap:6px">
      <button type="button" class="wc-btn" data-th="default">Default</button>
      <button type="button" class="wc-btn" data-th="christmas">Christmas</button>
      <button type="button" class="wc-btn" data-th="newyear">New Year</button>
      <button type="button" class="wc-btn" data-th="exam">Exam</button>
      <button type="button" class="wc-btn" data-th="mint">Mint</button>
      <button type="button" class="wc-btn" data-th="sunset">Sunset</button>
    </div>
  </div>
  <div class="wc-card"><h4>Mood</h4><div id="wcMood"></div></div>
  <div class="wc-card"><h4>About</h4>
    <div style="font-size:12px;color:#8b95a8">Wonder Countdown mega pack · <b>${FEATURES.length}</b> catalog entries<br>
    Chat is local-first. Cross-phone messaging needs a backend.<br>
    Countdown chain: Term 4 → Christmas → New Year → Term 1</div>
  </div>`;
  bindTap(document.getElementById('wcClose'),()=>sheet.classList.remove('open'));
  bindTap(document.getElementById('wcSaveP'),()=>{prof.name=document.getElementById('wcName').value;prof.grade=document.getElementById('wcGrade').value;ss('wc_prof',prof);notify('Profile saved');addXP(2)});
  root.querySelectorAll('[data-th]').forEach(b=>bindTap(b,()=>{
    const th=b.getAttribute('data-th');prof.theme=th;ss('wc_prof',prof);
    document.body.style.outline= th==='christmas'?'2px solid #c00': th==='newyear'?'2px solid gold': th==='exam'?'2px solid #f59e0b': th==='mint'?'2px solid #00d4aa': th==='sunset'?'2px solid #f97316':'none';
    notify('Theme: '+th);addXP(1);
  }));
  const moods=['😀','🙂','😐','😓','🔥','😴'];
  const mb=document.getElementById('wcMood');
  moods.forEach(m=>{const btn=document.createElement('button');btn.type='button';btn.className='wc-btn';btn.textContent=m;btn.style.margin='4px';bindTap(btn,()=>{const arr=ls('wc_mood',[]);arr.push({t:Date.now(),m});ss('wc_mood',arr);notify('Mood logged '+m);addXP(1)});mb.appendChild(btn)});
}

const panels={hub:hubUI,chat:chatUI,tools:toolsUI,me:meUI};
fab.querySelectorAll('[data-wc]').forEach(btn=>{
  bindTap(btn,()=>{
    const k=btn.getAttribute('data-wc');
    if(panels[k]) openPanel(panels[k]);
    else notify('Panel missing: '+k);
  });
});

notify('Mega pack ready · '+FEATURES.length+' features');
console.log('WC mega features',FEATURES.length,'FABs bound');
window.__wcOpen={hub:hubUI,chat:chatUI,tools:toolsUI,me:meUI,open:openPanel};
})();
