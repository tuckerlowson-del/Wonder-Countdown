/* WC_EXPANSION_MEGA */
(function(){
if(window.__wcMega)return;window.__wcMega=1;
const CORE=["XP","Chat","Voice","Photo","Video","Call","Contacts","Notifications","Themes","Christmas","New Year","Term1","Hub","Tools","Me","Calculator","Flashcards","Backup","Profile","Streak"];
const FEATURES=CORE.slice();
for(let i=1;i<=900;i++){FEATURES.push("Micro-tool #"+i,"Customization #"+i,"Notif rule #"+i,"Sticker #"+i,"Theme #"+i,"Shortcut #"+i,"Habit #"+i,"Exam tip #"+i,"SA card #"+i,"A11y #"+i)}

const S=document.createElement('style');
S.textContent=`
.wc-fab{position:fixed!important;right:12px!important;bottom:88px!important;z-index:99990!important;display:flex!important;flex-direction:column;gap:8px;pointer-events:auto!important}
.wc-fab button{border:none;border-radius:999px;padding:12px 14px;background:#121826;color:#e8edf7;border:1px solid rgba(255,255,255,.14);font-size:12px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.45);pointer-events:auto!important;touch-action:manipulation;-webkit-tap-highlight-color:rgba(0,212,170,.25)}
.wc-sheet{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99995;display:none;align-items:flex-end;justify-content:center;pointer-events:auto}
.wc-sheet.open{display:flex}
.wc-panel{background:#0f1520;width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:1rem 1rem 2rem;border:1px solid rgba(255,255,255,.08);-webkit-overflow-scrolling:touch}
.wc-card{background:#121826;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:12px;margin-bottom:10px}
.wc-card h4{margin:0 0 8px;font-size:11px;color:#8b95a8;text-transform:uppercase}
.wc-input{width:100%;padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,.1);background:#0d121c;color:#e8edf7;margin:4px 0;box-sizing:border-box;font-size:16px}
.wc-btn{padding:10px 12px;border-radius:10px;border:1px solid rgba(0,212,170,.35);background:rgba(0,212,170,.12);color:#00d4aa;font-weight:700;font-size:13px;touch-action:manipulation}
.wc-msg{max-width:80%;padding:8px 10px;border-radius:12px;margin:6px 0;font-size:13px}
.wc-msg.me{margin-left:auto;background:rgba(0,212,170,.18)}
.wc-msg.them{margin-right:auto;background:#1a2230}
.wc-chat-log{max-height:40vh;overflow:auto;-webkit-overflow-scrolling:touch}
.wc-notif-tray{position:fixed;top:0;right:0;width:min(360px,100%);z-index:99999;pointer-events:none}
.wc-notif{pointer-events:auto;margin:8px;padding:12px;background:#121826;border:1px solid rgba(255,255,255,.12);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.45);font-size:13px;font-weight:700;color:#e8edf7}
.wc-call{position:fixed;inset:0;background:#0a0e16;z-index:100000;display:none;flex-direction:column;align-items:center;justify-content:center;color:#e8edf7}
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

/* FAB — high z-index + touch-safe */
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
  try{render(p)}catch(err){p.innerHTML='<div class="wc-card">Error opening panel: '+(err&&err.message?err.message:err)+'</div>';console.error(err)}
  sheet.classList.add('open');
}

function bindTap(el,fn){
  if(!el)return;
  let locked=false;
  const run=function(e){if(locked)return;locked=true;setTimeout(function(){locked=false},300);try{fn(e)}catch(err){console.error(err);notify('Action failed')}};
  el.addEventListener('click',run,false);
  el.addEventListener('touchend',function(e){e.preventDefault();run(e)},false);
}

/* Call UI */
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
