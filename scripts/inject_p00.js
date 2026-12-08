
/* WC_EXPANSION_109 */
(function(){
if(window.__wc109) return; window.__wc109=1;
const FEATURES=["XP & level system","Daily quote","SA fun fact","Daily challenges","Study heatmap","Weekly goals","SA public holidays","Quick hub shortcuts","Calculator","Flashcards","Grade needed calculator","Word counter","Math formula sheet","Weekly timetable","Vocabulary list","JSON backup export","JSON backup import","Clear all data","Breathing exercise","Focus study tips","Spaced repetition spiral","Subject strength bars","Stopwatch","Reading log","Profile name","Profile grade","Profile school","Mood journal","Gratitude journal","Reduce motion","High contrast","Large text","Sound toggle","Tips toggle","Afrikaans labels","Changelog","About screen","Feature manifest","Confetti on level-up","Challenge progress","Challenge study 25m","Challenge add task","Challenge log mood","Challenge flashcards","Challenge reading","Hub tab","Tools tab","Focus tab","Me tab","Tool sub-tabs","Flash shuffle","Flash nav","Timetable edit","Vocab CRUD","Holiday tags","XP from actions","Level-up toast","Persistent XP","Persistent challenges","Persistent heatmap","Persistent goals","Persistent flashcards","Persistent vocab","Persistent spiral","Persistent reading","Persistent mood","Persistent gratitude","Persistent profile","Persistent timetable","Persistent settings","Calc ops","Grade weight math","Essay word stats","Formula list","Breath phases","Stopwatch controls","Strength from grades","Spiral due dates","Reading totals","Mood emojis","Gratitude list","Offline-first","Backup toast","Restore reload","Safe JSON","Panel routing","Feature grid","Empty states","Tap-to-flip","Auto-save profile","Confirm clear","Version v1.1","Expansion marker","CI pack","Daily tip rotate","Fun fact rotate","Hub chips","Nav scroll","XP bar UI","Challenge cards","Heatmap 28d","Goal checkoff","Profile fields","Settings toggles","Confetti fall","Stopwatch display","Breath circle","Radar bars"];

const style=document.createElement('style');
style.textContent=`
.wc109-fab{position:fixed;right:14px;bottom:72px;z-index:50;display:flex;flex-direction:column;gap:6px}
.wc109-fab button{border:none;border-radius:999px;padding:10px 12px;background:#121826;color:#e8edf7;border:1px solid rgba(255,255,255,.1);font-size:12px;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.35)}
.wc109-sheet{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:60;display:none;align-items:flex-end;justify-content:center}
.wc109-sheet.open{display:flex}
.wc109-panel{background:#0f1520;width:100%;max-width:560px;max-height:85vh;overflow:auto;border-radius:18px 18px 0 0;padding:1rem 1rem 2rem;border:1px solid rgba(255,255,255,.08)}
.wc109-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.wc109-tabs button{font-size:11px;padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:transparent;color:#8b95a8}
.wc109-tabs button.on{background:rgba(0,212,170,.15);color:#00d4aa;border-color:rgba(0,212,170,.35)}
.wc109-card{background:#121826;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:12px;margin-bottom:10px}
.wc109-card h4{margin:0 0 8px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#8b95a8}
.wc109-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.wc109-chip{text-align:center;padding:10px 6px;border-radius:12px;background:#0d121c;border:1px solid rgba(255,255,255,.06);font-size:11px}
.wc109-xp{height:8px;border-radius:99px;background:rgba(255,255,255,.06);overflow:hidden}
.wc109-xp>div{height:100%;background:linear-gradient(90deg,#00d4aa,#3b82f6);width:0}
.wc109-quote{font-style:italic;color:#8b95a8;border-left:3px solid #00d4aa;padding:8px 10px;background:rgba(0,212,170,.05);border-radius:0 10px 10px 0}
.wc109-input{width:100%;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,.1);background:#0d121c;color:#e8edf7;margin:4px 0}
.wc109-btn{padding:8px 12px;border-radius:10px;border:1px solid rgba(0,212,170,.35);background:rgba(0,212,170,.12);color:#00d4aa;font-weight:700;font-size:12px}
.wc109-heat{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.wc109-heat i{aspect-ratio:1;border-radius:3px;background:rgba(255,255,255,.05);display:block}
.wc109-heat i.a{background:rgba(0,212,170,.25)} .wc109-heat i.b{background:rgba(0,212,170,.45)} .wc109-heat i.c{background:rgba(0,212,170,.7)} .wc109-heat i.d{background:#00d4aa}
.wc109-calc{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.wc109-calc button{padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:#121826;color:#e8edf7;font-size:16px}
.wc109-disp{grid-column:1/-1;padding:12px;text-align:right;font-family:monospace;font-size:22px;background:#0d121c;border-radius:10px}
.wc109-breath{width:110px;height:110px;margin:12px auto;border-radius:50%;border:2px solid #00d4aa;display:flex;align-items:center;justify-content:center;animation:wcBreathe 8s ease-in-out infinite;background:radial-gradient(circle,rgba(0,212,170,.25),transparent)}
@keyframes wcBreathe{0%,100%{transform:scale(.75)}50%{transform:scale(1.08)}}
.wc109-row{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:13px}
.wc109-tog{width:42px;height:22px;border-radius:99px;background:rgba(255,255,255,.12);position:relative}
.wc109-tog.on{background:#00d4aa}
.wc109-tog:after{content:"";position:absolute;width:16px;height:16px;border-radius:50%;background:#fff;top:3px;left:3px;transition:.2s}
.wc109-tog.on:after{left:23px}
`;
document.head.appendChild(style);

function ls(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function ss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function today(){return new Date().toISOString().slice(0,10)}
function toast(m){try{showToast(m)}catch(e){try{console.log(m)}catch(x){}}}

let xp=ls('wc_xp',{points:0,level:1});
function need(l){return l*100}
function addXP(n){xp.points+=n;while(xp.points>=need(xp.level)){xp.points-=need(xp.level);xp.level++;toast('Level '+xp.level+'!');confetti()}ss('wc_xp',xp);drawXP()}
function drawXP(){const a=document.getElementById('wcXpLvl'),b=document.getElementById('wcXpPts'),c=document.getElementById('wcXpBar');if(!a)return;a.textContent=xp.level;b.textContent=xp.points+' XP';c.style.width=Math.min(100,xp.points/need(xp.level)*100)+'%'}

const QUOTES=["Small progress is still progress.","Past papers beat panic.","Consistency beats intensity.","One focused hour wins.","Rest is part of learning.","Ask the question anyway."];
const FACTS=["SA has 11 official languages.","First heart transplant: Cape Town 1967.","Table Mountain is ancient.","Sleep consolidates memory."];
function di(a){const d=new Date();return(d.getFullYear()*372+d.getMonth()*31+d.getDate())%a.length}

function confetti(){const c=document.createElement('div');c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:9999';for(let i=0;i<36;i++){const s=document.createElement('div');s.style.cssText=`position:absolute;width:8px;height:8px;left:${Math.random()*100}%;top:-10px;background:hsl(${Math.random()*360},90%,60%);border-radius:2px;animation:wcFall ${1+Math.random()}s linear forwards`;c.appendChild(s)}document.body.appendChild(c);setTimeout(()=>c.remove(),1500)}
const st2=document.createElement('style');st2.textContent='@keyframes wcFall{to{transform:translateY(100vh) rotate(720deg);opacity:0}}';document.head.appendChild(st2);

// FAB + sheet
const fab=document.createElement('div');fab.className='wc109-fab';
fab.innerHTML='<button type="button" id="wcOpenHub">✨ Hub</button><button type="button" id="wcOpenTools">🛠️ Tools</button><button type="button" id="wcOpenFocus">🧘 Focus</button><button type="button" id="wcOpenMe">👤 Me</button>';
document.body.appendChild(fab);

const sheet=document.createElement('div');sheet.className='wc109-sheet';sheet.id='wcSheet';
sheet.innerHTML=`<div class="wc109-panel" id="wcPanelInner"></div>`;
