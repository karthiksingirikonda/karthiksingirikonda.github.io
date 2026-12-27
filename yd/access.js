/* ---------- YD v242 · Access & screen time (Main Control W19, Sun 6/12/26) ----------
   1. Nothing gets built from inside YD: change requests are only written down for Dad (row "gearreq") – the child is told to ask Dad.
   2. Lock only the first time: a book / story that was opened once plays free – no wisdom key, no questions.
   3. 30 minutes a day per child (row "gearscr" on the family record, so a reload / another browser keeps the count).
      Homework, Amma's timetable tasks / routines and an Olympiad test Amma releases don't count. Only Amma's time PIN opens more time, 10 minutes for each PIN (W30, Sun 27/12/26). */
(function(){
'use strict';
const ST_MAX=30,ST_WARN=25;
const $q=s=>document.querySelector(s);
const kidNow=()=>(typeof CHILD!=='undefined'&&CHILD&&!ADMIN)?CHILD:null;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function nice(d){d=d||new Date();let h=d.getHours(),m=d.getMinutes(),ap=h>=12?'PM':'AM';h=h%12||12;return WD[d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)+'/'+String(d.getFullYear()).slice(2)+' '+h+':'+String(m).padStart(2,'0')+' '+ap}
function sv(kid,key,val){try{return Promise.resolve(api('gameSave',kid,key,val))}catch(e){return Promise.reject(e)}}
function ld(kid){return Promise.race([Promise.resolve(api('gameLoad',kid)),new Promise((_,j)=>setTimeout(()=>j('slow'),6000))])}

/* =============== 1. Requests → written down for Dad, never built =============== */
const REQ_KID="Thank you! I've passed this to your Dad. Please ask Dad to check it and update the app.";
const REQ_AMMA="Saved for Karthik. He will check it and update the app – nothing changes by itself.";
function rqQ(){try{return JSON.parse(localStorage.getItem('ydReqQ')||'[]')}catch(e){return []}}
function rqLocal(w){try{return JSON.parse(localStorage.getItem('ydReqL_'+w)||'[]')}catch(e){return []}}
async function rqFlush(){const q=rqQ();if(!q.length)return true;
 try{const d=await ld('yuvaan');let list=[];try{list=JSON.parse((d||{}).gearreq||'[]')||[]}catch(e){}
  const have=new Set(list.map(x=>x.id));q.forEach(x=>{if(!have.has(x.id))list.push(x)});list=list.slice(-200);
  await sv('yuvaan','gearreq',JSON.stringify(list));localStorage.setItem('ydReqQ','[]');return true}catch(e){return false}}
window.ydReqSend=async function(){const box=$q('#askBox');const t=(box&&box.value||'').trim();if(!t)return toast('Type or say what you want first');box.value='';try{askStopMic()}catch(e){}
 const kid=KIDASK,who=kid?(kid==='ditya'?'Ditya':'Yuvaan'):((ADMIN&&/karthik|nanna/i.test(ADMIN.role||''))?'Karthik':'Gowthami');
 let scr='';try{scr=screenName()}catch(e){}
 const r={id:'R'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),at:new Date().toISOString(),day:nice(),by:who,text:t.slice(0,1000),screen:scr.slice(0,120)};
 const q=rqQ();q.push(r);try{localStorage.setItem('ydReqQ',JSON.stringify(q))}catch(e){}
 const w=kid||'admin',L=rqLocal(w);L.push({t:r.text,at:r.day,id:r.id});try{localStorage.setItem('ydReqL_'+w,JSON.stringify(L.slice(-30)))}catch(e){}
 const reply=kid?REQ_KID:REQ_AMMA;const th=$q('#thread');
 if(th){th.insertAdjacentHTML('beforeend',`<div class="pmsg">💡 ${esc(r.text)}</div><div class="cmsg" data-yreq="1">${esc(reply)}<div class="mt">${esc(r.day)}</div></div>`);th.scrollTop=th.scrollHeight}
 if(kid){try{Voice.stop();sayFree(reply,'en')}catch(e){}}
 rqFlush()};
function patchButtons(){const p=$q('#askPanel');if(!p)return;
 p.querySelectorAll('button').forEach(b=>{const oc=b.getAttribute('onclick')||'';
  if(/askSend\('change'\)/.test(oc)){b.setAttribute('onclick','ydReqSend()');b.innerHTML=KIDASK?'💡 Tell Dad':'💡 Send to Karthik';const h=b.nextElementSibling;if(h)h.textContent=KIDASK?'Dad checks it and updates the app':'Karthik checks it – nothing changes by itself'}
  if(/okReq|nowPrompt|waitSet|confirmP/.test(oc))b.remove()})}
const _kidAskOpen=kidAskOpen;kidAskOpen=function(k){_kidAskOpen.apply(this,arguments);patchButtons()};
const _adminAskOpen=adminAskOpen;adminAskOpen=function(){_adminAskOpen.apply(this,arguments);patchButtons()};
const _drawThread=drawThread;drawThread=function(list,who){_drawThread.apply(this,arguments);try{
  const th=$q('#thread');if(!th)return;th.querySelectorAll('iframe').forEach(f=>f.remove());
  th.querySelectorAll('.grid2').forEach(g=>{if(!g.querySelector('button'))return;if([...g.querySelectorAll('button')].every(b=>/okReq|nowPrompt|waitSet|confirmP|askBox/.test(b.getAttribute('onclick')||'')))g.remove()});
  const w=(who&&who!=='admin')?who:(KIDASK||'admin'),L=rqLocal(w);if(L.length){if(th.firstElementChild&&th.children.length===1&&/muted/.test(th.firstElementChild.className))th.innerHTML='';
   th.insertAdjacentHTML('beforeend',L.slice(-5).map(x=>`<div class="pmsg">💡 ${esc(x.t)}</div><div class="cmsg">${esc(w==='admin'?REQ_AMMA:REQ_KID)}<div class="mt">${esc(x.at)}</div></div>`).join(''));th.scrollTop=th.scrollHeight}
  patchButtons()}catch(e){}};
okReq=function(){toast('Passed to Karthik – he will check it.')};
nowPrompt=function(){toast('Passed to Karthik – he will check it.')};
const _confirmP=confirmP;confirmP=function(id,yes){if(yes)return toast('Passed to Karthik – he will check it.');return _confirmP.apply(this,arguments)};


/* wording: nothing on screen says the app changes itself */
try{KT.yuvaan.ph='Ask me something, or tell Dad an idea';KT.yuvaan.empty='Hi Yuvaan! Ask me something. Want something new or different in the app? Type it and tap 💡 Tell Dad – Dad will check it.';
 KT.ditya.ph='ఏం కావాలో చెప్పు';KT.ditya.empty='హాయ్ దిత్యా! ఏదైనా అడుగు. యాప్‌లో ఏదైనా కొత్తది కావాలంటే 💡 Tell Dad నొక్కు – నాన్న చూస్తారు.'}catch(e){}
function fabLabel(){const f=document.getElementById('askFab');if(f&&!f.dataset.yd19){f.dataset.yd19='1';f.setAttribute('aria-label','Ask');const d=f.querySelector('.dot');f.innerHTML='✦<span class="fabW"> Ask</span>';if(d)f.appendChild(d)}
 document.querySelectorAll('button[onclick="askOpen()"]').forEach(b=>{if(/App changes/.test(b.textContent))b.textContent=b.textContent.replace(/🛠️?\s*App changes/,'✦ Ask')})}
fabLabel();setInterval(fabLabel,2000);

/* =============== 2. Lock only the first time =============== */
// Explore (incl. My body): a book opened once plays free – no checks, no end questions, no "Tell Amma" box.
let EXFIRST=null;
const _exStart=exStart;exStart=function(id){EXFIRST=id;return _exStart.apply(this,arguments)};
const _exPlay=exPlay;exPlay=async function(id,safeKey){const first=EXFIRST===id;EXFIRST=null;const r=await _exPlay.apply(this,arguments);
 try{if(!first&&!safeKey&&EXV&&EXV.id===id){EXV.free=1;(EXV.L.ck||[]).forEach(c=>{EXV.ck[c.after]=1})}}catch(e){}return r};
const _exAfter=exAfter;exAfter=function(step){const V=EXV;if(V&&V.free&&step>=2)return exEnd();return _exAfter.apply(this,arguments)};
const _exQuiz=exQuiz;exQuiz=function(j){const V=EXV;if(V&&V.free)return exEnd();return _exQuiz.apply(this,arguments)};
// Story time / How things work: a story heard once replays straight away – no wisdom key, no questions.
let STFREE=null;
stReplay=async function(k){const o=stGet();if(!o.u[k])return;STFREE=k;return stPlay(k)};
const _stPlay=stPlay;stPlay=async function(k){const free=STFREE===k;STFREE=null;const r=await _stPlay.apply(this,arguments);
 try{if(free&&STV&&STV.k===k){STV.free=1;STV.ckd={};(STV.st.ck||[]).forEach(c=>{STV.ckd[c.after]=1})}}catch(e){}return r};
// Good stories: once heard, free.
const gsKey=()=>'ydGSh_'+(CHILD?CHILD.id:'x');
function gsHeard(){try{return JSON.parse(localStorage.getItem(gsKey())||'{}')}catch(e){return {}}}
const _gsPlay=gsPlay;gsPlay=async function(sec,i){const r=await _gsPlay.apply(this,arguments);
 try{if(STV&&STV.gs&&gsHeard()[STV.k]){STV.free=1;STV.ckd={};(STV.st.ck||[]).forEach(c=>{STV.ckd[c.after]=1})}}catch(e){}return r};
const _stQuiz=stQuiz;stQuiz=function(j){const V=STV;if(V&&V.free)return V.st.try?stTry():stEnd();return _stQuiz.apply(this,arguments)};
const _stEnd=stEnd;stEnd=function(){try{const V=STV;if(V&&V.gs){const h=gsHeard();h[V.k]=1;localStorage.setItem(gsKey(),JSON.stringify(h))}}catch(e){}return _stEnd.apply(this,arguments)};

/* =============== 3. Screen time – 30 minutes a day per child =============== */
const sk=k=>'ydScr_'+k;
function blank(){return {d:today(),s:0,g:{},oly:0,t:0}}
function sGet(k){try{const o=JSON.parse(localStorage.getItem(sk(k))||'null');if(o&&o.d===today())return Object.assign({g:{}},o)}catch(e){}return blank()}
function sPutL(k,o){o.t=Date.now();try{localStorage.setItem(sk(k),JSON.stringify(o))}catch(e){}}
function merge(a,b){if(!b||b.d!==today())return a;if(!a||a.d!==today())return Object.assign({g:{}},b);
 return {d:a.d,s:Math.max(+a.s||0,+b.s||0),g:Object.assign({},b.g||{},a.g||{}),oly:(a.oly||b.oly)?1:0,rq:((a.rq&&a.rq.at||0)>=(b.rq&&b.rq.at||0)?a.rq:b.rq)||null,ra:Math.max(+a.ra||0,+b.ra||0),t:Math.max(a.t||0,b.t||0)}}
function limitSec(o){const g=Object.values(o.g||{});if(g.some(x=>x<0))return Infinity;return (ST_MAX+g.reduce((a,x)=>a+(+x||0),0))*60}
const SYNC={};
async function sSync(k,push){try{const d=await ld(k);let srv=null;try{srv=JSON.parse((d||{}).gearscr||'null')}catch(e){}
  const m=merge(sGet(k),srv);sPutL(k,m);if(push||!srv||srv.s!==m.s||JSON.stringify(srv.g||{})!==JSON.stringify(m.g||{})||(srv.oly||0)!==m.oly||(srv.rq&&srv.rq.at||0)!==(m.rq&&m.rq.at||0)||(+srv.ra||0)!==m.ra)await sv(k,'gearscr',JSON.stringify(m));SYNC[k]=Date.now();return m}catch(e){return sGet(k)}}
window.ydScrSync=sSync;
function exempt(){const n=getNav()||{},v=n.v||'';
 if(['hw','sched','routine','class','home','admin','ftimer'].indexOf(v)>=0)return true;
 if(v==='talk'&&/^(check|homework|hwplan|class)/.test(String(n.mode||(typeof MODE!=='undefined'?MODE:''))))return true;
 if(v.indexOf('oly')===0&&CHILD&&sGet(CHILD.id).oly)return true;
 return false}
window.ydScrExempt=exempt;
function css(){if($q('#ydScrCss'))return;const s=document.createElement('style');s.id='ydScrCss';s.textContent=
 '#ydScrChip{position:fixed;top:60px;left:50%;transform:translateX(-50%);white-space:nowrap;z-index:9000;background:#EDE7F6;color:#4527A0;border:2px solid #B39DDB;border-radius:999px;padding:3px 10px;font-size:13px;font-weight:800;box-shadow:0 1px 4px #0002;cursor:pointer}'+
 '#ydScrChip.warn{background:#FFF3E0;color:#E65100;border-color:#FFB74D}#ydScrChip.free{background:#E8F5E9;color:#2E7D32;border-color:#A5D6A7}'+
 '#ydLock{position:fixed;inset:0;z-index:99990;background:linear-gradient(180deg,#311B92,#7E57C2);display:flex;align-items:center;justify-content:center;padding:18px}'+
 '#ydLock .lk{background:#fff;border-radius:22px;padding:22px 18px;max-width:420px;width:100%;text-align:center;box-shadow:0 6px 24px #0005}'+
 '#ydLock button{width:100%;margin-top:10px;min-height:52px;font-size:18px}#ydLock input{width:100%;box-sizing:border-box;font-size:22px;text-align:center;letter-spacing:6px;padding:10px;border-radius:12px;border:2px solid #B39DDB}'+
 '#ydPin{position:fixed;inset:0;z-index:99995;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box}#ydPin .lk{background:#fff;border-radius:20px;padding:16px;width:100%;max-width:440px;max-height:92vh;overflow-y:auto;box-sizing:border-box}#ydPin .lk .x{width:auto!important;min-height:0!important;margin:0!important;padding:4px 12px;font-size:18px}#ydPin .hd{display:flex;justify-content:space-between;align-items:center;gap:8px}'+
 '#ydPin button{width:100%;margin-top:8px;min-height:48px;font-size:17px}#ydPin input{width:100%;box-sizing:border-box;font-size:22px;text-align:center;letter-spacing:6px;padding:10px;border-radius:12px;border:2px solid #B39DDB}';
 document.head.appendChild(s)}
function chip(o,ex){css();let c=$q('#ydScrChip');const k=kidNow();if(!k){if(c)c.remove();return}
 if(!c){c=document.createElement('div');c.id='ydScrChip';c.onclick=()=>ammaSheet();document.body.appendChild(c)}
 const lim=limitSec(o),left=Math.max(0,lim-o.s);c.className='';
 if(ex){c.textContent='⏸ not counting';c.className='free'}
 else if(lim===Infinity){c.textContent='⏱ open for today';c.className='free'}
 else{const m=Math.ceil(left/60);c.textContent='⏱ '+m+' min left'+(pend(o)?' · 🙏 asked':' · ＋');if(m<=5)c.className='warn'}}
function stopAll(){try{Voice.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}try{if(typeof Live!=='undefined'&&Live.on)Live.stop()}catch(e){}try{if(typeof PLAYING!=='undefined'&&PLAYING&&PLAYING.pause)PLAYING.pause()}catch(e){}
 try{if(typeof STV!=='undefined'&&STV){STV.tok=0;STV.paused=true}}catch(e){}try{if(typeof EXV!=='undefined'&&EXV){EXV.tok=0;EXV.auto=false}}catch(e){}try{if(typeof QG!=='undefined'&&QG&&typeof qStop==='function')qStop()}catch(e){}}
function lockShow(){css();if($q('#ydLock'))return;stopAll();const k=kidNow();if(!k)return;
 const d=document.createElement('div');d.id='ydLock';
 const mins=Math.floor(sGet(k.id).s/60);d.innerHTML=`<div class="lk"><div style="font-size:64px">⏰</div><div style="font-size:24px;font-weight:900;margin-top:4px">Time's up for today.</div>
 <div class="muted" style="margin-top:8px;font-size:14px">${esc(k.name.split(' ')[0])} · ${mins} minutes done today</div>
 <button class="primary" onclick="ydAmma()">🙏 Ask Amma for more time</button>
 <button class="green" onclick="ydLockHw()">📝 Homework (does not count)</button>
 <button class="ghost" style="border:2px solid #DDE3EE" onclick="ydLockHome()">🏠 Home</button></div>`;
 document.body.appendChild(d);try{sayFree("Time's up for today.",'en')}catch(e){}}
function lockHide(){const d=$q('#ydLock');if(d)d.remove()}
window.ydLockHome=function(){lockHide();try{goHome()}catch(e){}};
window.ydLockHw=function(){lockHide();try{openHomework()}catch(e){}};
window.ydAmma=function(){const k=kidNow();if(k&&!pend(sGet(k.id)))return ydReqMore();ammaSheet()};
/* W30: the child asks for 10 more minutes → it opens only after Gowthami types her time PIN (here, or on her own phone in Parents → Today); every next 10 minutes needs the PIN again.
   The PIN is never in the app's files: only a salted, one-way code of it is on the family record (row "gearpin" of yuvaan). No PIN made yet → the Parents password works. */
const XTRA=10,PTRY=5,PWAIT=5*60000;
async function pinHash(pin,salt){const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(pin),'PBKDF2',false,['deriveBits']);
 const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('ydtime:'+salt),iterations:200000},k,256);return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function pinGot(d){try{const x=(d||{}).gearpin;if(x)localStorage.setItem('ydTimePin',x);return JSON.parse(x||'null')}catch(e){return null}}
const pinCache=()=>{try{return JSON.parse(localStorage.getItem('ydTimePin')||'null')}catch(e){return null}};
async function pinRow(){try{return pinGot(await ld('yuvaan'))||pinCache()}catch(e){const c=pinCache();if(c)return c;throw e}}
const tryGet=()=>{try{return JSON.parse(localStorage.getItem('ydPinTry')||'null')||{n:0,u:0}}catch(e){return {n:0,u:0}}},tryPut=x=>{try{localStorage.setItem('ydPinTry',JSON.stringify(x))}catch(e){}};
/* 5 wrong tries on a phone → 5 minutes wait (a changed clock does not make it longer than 5 minutes) */
function tryLeft(){const t=tryGet(),l=t.u-Date.now();return l>0&&l<=PWAIT?l:0}
let PBUSY=false;
function pinSay(inp,m){toast(m);if(!inp||!inp.isConnected)return;let e=inp.nextElementSibling;if(!e||!e.classList.contains('ydPinMsg')){e=document.createElement('div');e.className='ydPinMsg';e.setAttribute('role','alert');e.style.cssText='color:#B3261E;font-weight:800;text-align:center;margin:6px 0';inp.after(e)}e.textContent=m}
async function timePin(inp){const pin=(inp&&inp.value||'').trim();if(PBUSY)return false;const l=tryLeft();if(l){if(inp)inp.value='';pinSay(inp,'Too many wrong tries. Wait '+Math.ceil(l/60000)+' min');return false}
 if(!pin){pinSay(inp,'Type the PIN');return false}PBUSY=true;try{let row;try{row=await pinRow()}catch(e){pinSay(inp,'Please check the internet');return false}
  let ok=false;if(row&&row.h)ok=(await pinHash(pin,row.s))===row.h;
  else{try{const r=await api('adminLogin','gowthami',pin);ok=!!(r&&r.ok)}catch(e){pinSay(inp,'Please check the internet');return false}}
  if(ok){tryPut({n:0,u:0});return true}
  const t=tryGet(),n=(t.u&&t.u<=Date.now()?0:t.n)+1;tryPut(n>=PTRY?{n:0,u:Date.now()+PWAIT}:{n,u:0});if(inp)inp.value='';pinSay(inp,n>=PTRY?'5 wrong tries. Wait 5 minutes':'Wrong PIN');return false}finally{PBUSY=false}}
/* Parents → Today → 🔑 Create / Change time PIN (needs Gowthami's Parents password) */
window.ydTimePinSheet=async function(){css();let has=false;try{has=!!(await pinRow())}catch(e){return toast('Please check the internet')}let p=$q('#ydPin');if(p)p.remove();p=document.createElement('div');p.id='ydPin';
 p.innerHTML=`<div class="lk"><div class="hd"><b style="font-size:19px">🔑 ${has?'Change':'Create'} time PIN</b><button class="ghost x" aria-label="Close" onclick="document.getElementById('ydPin').remove()">✕</button></div>
 <div class="muted" style="margin:4px 0 8px">This PIN only gives the children 10 more minutes.</div>
 <div style="font-weight:800;margin:8px 0 4px">New PIN (4 to 8 numbers)</div><input id="ydTp1" type="password" inputmode="numeric" maxlength="8" autocomplete="off">
 <div style="font-weight:800;margin:8px 0 4px">New PIN once more</div><input id="ydTp2" type="password" inputmode="numeric" maxlength="8" autocomplete="off">
 <div style="font-weight:800;margin:8px 0 4px">Gowthami's Parents password</div><input id="ydTp3" type="password" inputmode="numeric" autocomplete="off">
 <button class="green" onclick="ydTimePinSave(this)">Save the PIN</button></div>`;document.body.appendChild(p)};
window.ydTimePinSave=async function(b){const a=$q('#ydTp1').value.trim(),c=$q('#ydTp2').value.trim();if(!/^\d{4,8}$/.test(a))return toast('The PIN needs 4 to 8 numbers');if(a!==c)return toast('The two PINs are not the same');
 if(/^(\d)\1+$/.test(a)||'0123456789'.includes(a)||'9876543210'.includes(a))return toast('Too easy to guess. Take another PIN');
 if(b)b.disabled=true;try{if(!await pinOk($q('#ydTp3')))return;const s=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join(''),v=JSON.stringify({s,h:await pinHash(a,s),at:Date.now()});
  try{await sv('yuvaan','gearpin',v)}catch(e){return toast('Not saved – please check the internet')}try{localStorage.setItem('ydTimePin',v)}catch(e){}tryPut({n:0,u:0});const p=$q('#ydPin');if(p)p.remove();toast('Time PIN saved ✓');scrFill()}finally{if(b)b.disabled=false}};
const pend=o=>o&&o.rq&&(+o.rq.at||0)>(+o.ra||0)?o.rq:null;window.ydScrPend=pend;
function ammaSheet(){const k=kidNow();if(!k)return;css();let p=$q('#ydPin');if(p)p.remove();p=document.createElement('div');p.id='ydPin';
 const o=sGet(k.id),used=Math.floor(o.s/60),lim=limitSec(o),nm=esc(k.name.split(' ')[0]),rq=pend(o);
 p.innerHTML=`<div class="lk"><div class="hd"><b style="font-size:19px">⏱ ${rq?nm+' asks for more time':'More time'}</b><button class="ghost x" aria-label="Close" onclick="document.getElementById('ydPin').remove()">✕</button></div>
 <div class="muted" style="margin:4px 0 8px">${nm}: ${used} min used today${lim===Infinity?' · open for the rest of today':' of '+Math.round(lim/60)}</div>
 <div id="ydPinStep">${rq?`<div style="background:#FFF8E1;border-radius:14px;padding:12px;font-size:20px;font-weight:900;text-align:center">🙏 +${XTRA} minutes</div><div style="margin:10px 0 4px;font-weight:800">Amma, type your ${pinCache()?'time PIN':'password'} to accept</div><input id="ydPinIn" type="password" inputmode="numeric" autocomplete="off" placeholder="${pinCache()?'PIN':'Password'}"><button class="green" onclick="ydPinGo('time')">✅ Accept +${XTRA} min</button><button class="ghost" style="border:2px solid #DDE3EE" onclick="ydReqNo()">✕ Cancel the request</button>`
 :`<button class="primary" onclick="ydReqMore()">🙏 Ask for +${XTRA} minutes</button><div class="muted" style="margin-top:8px;font-size:14px;text-align:center">It opens only after Amma accepts.</div><button class="ghost" style="border:2px solid #DDE3EE" onclick="ydOlyAsk()">${o.oly?'✅ Olympiad test released today':'🏆 Amma: release Olympiad test today'}</button>`}</div></div>`;
 document.body.appendChild(p);const i=$q('#ydPinIn');if(i)i.onkeydown=e=>{if(e.key==='Enter')ydPinGo('time')};
 if(rq&&!pinCache())pinRow().then(r=>{const f=$q('#ydPinIn');if(r&&f&&!f.value)ammaSheet()}).catch(()=>{})}
window.ydReqMore=function(){const k=kidNow();if(!k)return;const o=sGet(k.id);o.rq={m:XTRA,at:Date.now()};sPutL(k.id,o);SYNC[k.id]=Date.now();sSync(k.id,true);ammaSheet();try{sayFree('Please ask Amma to accept.','en')}catch(e){}};
window.ydReqNo=function(){const k=kidNow();if(!k)return;const o=sGet(k.id);o.ra=Date.now();sPutL(k.id,o);sSync(k.id,true);const p=$q('#ydPin');if(p)p.remove()};
window.ydOlyAsk=function(){const st=$q('#ydPinStep');if(!st)return;const k=kidNow();if(k&&sGet(k.id).oly)return toast('Already released today');st.innerHTML='<div style="margin:10px 0 4px;font-weight:800">🏆 Amma, type your password to release the Olympiad test</div><input id="ydPinIn" type="password" inputmode="numeric" autocomplete="off" placeholder="Password"><button class="primary" onclick="ydPinGo(\'oly\')">Release</button>'};
async function pinOk(inp){const pin=(inp&&inp.value||'').trim();if(!pin){toast('Type the password');return false}
 let ok=false;try{const r=await api('adminLogin','gowthami',pin);ok=!!(r&&r.ok)}catch(e){toast('Please check the internet');return false}
 if(!ok){if(inp)inp.value='';toast('Wrong password');return false}return true}
window.ydPinGo=async function(what){if(!await (what==='oly'?pinOk:timePin)($q('#ydPinIn')))return;const k=kidNow();if(!k)return;if(what==='oly')return ydOlyRel();const rq=pend(sGet(k.id));if(rq)return ydGrant(XTRA);const p=$q('#ydPin');if(p)p.remove()};
const give=(o,m)=>{o.g=o.g||{};o.g['G'+Date.now().toString(36)]=m;o.ra=Date.now();return o};
const ydGrant=async function(m){const k=kidNow();if(!k)return;const o=give(sGet(k.id),m);sPutL(k.id,o);
 const p=$q('#ydPin');if(p)p.remove();lockHide();WARN[k.id]=0;tick(true);toast('+'+m+' minutes ✓');await sSync(k.id,true)};
const ydOlyRel=async function(){const k=kidNow();if(!k)return;const o=sGet(k.id);o.oly=1;sPutL(k.id,o);const p=$q('#ydPin');if(p)p.remove();toast('Olympiad test released for today ✓');tick(true);await sSync(k.id,true)};
/* Parents → Today: both children's minutes, and a waiting request with Accept */
const PK=[['yuvaan','Yuvaan'],['ditya','Ditya']];
window.ydScrCard=()=>{setTimeout(scrFill,60);return '<div class="card" id="ydScrBox"><b>⏱ Screen time today</b><div class="muted">…</div></div>'};
async function scrFill(){const out=[];let any=0;for(const [id,n] of PK){let o=null;try{const d=await ld(id)||{};if(id==='yuvaan')pinGot(d);o=JSON.parse(d.gearscr||'null')}catch(e){}if(!o||o.d!==today())o=blank();const rq=pend(o),lim=limitSec(o);if(rq)any=1;
   out.push(`<div style="margin-top:8px;border-top:1px solid #EEF1F7;padding-top:8px"><div class="row" style="justify-content:space-between"><b>${n}</b><span class="muted">${Math.floor((+o.s||0)/60)} of ${lim===Infinity?'∞':Math.round(lim/60)} min</span></div>${rq?`<div style="background:#FFF8E1;border-radius:12px;padding:10px;margin-top:6px"><b>🙏 ${n} asks for +${XTRA} minutes</b><input id="ydPa_${id}" type="password" inputmode="numeric" autocomplete="off" placeholder="${pinCache()?'Time PIN':'Gowthami\'s password'}" style="margin-top:6px"><div class="grid2" style="margin-top:6px"><button class="green" onclick="ydParGive('${id}',1)">✅ Accept</button><button class="ghost" onclick="ydParGive('${id}',0)">✕ Not now</button></div></div>`:''}</div>`)}
 const b=$q('#ydScrBox');if(b)b.innerHTML='<b>⏱ Screen time today</b>'+out.join('')+(PK.length?`<button class="ghost" style="width:100%;margin-top:10px;border:2px solid #DDE3EE" onclick="ydTimePinSheet()">🔑 ${pinCache()?'Change':'Create'} time PIN</button>`:'');
 if(b&&!any)setTimeout(()=>{if($q('#ydScrBox')===b&&document.visibilityState==='visible')scrFill()},20000)}
window.ydParGive=async function(id,yes){if(yes&&!await timePin($q('#ydPa_'+id)))return;let o=null;try{o=JSON.parse((await ld(id)||{}).gearscr||'null')}catch(e){return toast('Please check the internet')}
 const rq=pend(o);if(!rq){toast('No request waiting');return scrFill()}if(yes)give(o,XTRA);else o.ra=Date.now();o.t=Date.now();try{await sv(id,'gearscr',JSON.stringify(o));toast(yes?'+'+XTRA+' minutes ✓':'Not now ✓')}catch(e){toast('Not saved – please check the internet')}scrFill()};
/* while a request waits, the child's phone looks every 10 s if Amma accepted on her own phone */
setInterval(async()=>{const k=kidNow();if(!k||document.visibilityState!=='visible')return;const o=sGet(k.id),rq=pend(o);if(!rq)return;const n0=Object.keys(o.g||{}).length;const m=await sSync(k.id);
 if(!pend(m)){const p=$q('#ydPin');if(p)p.remove();if(Object.keys(m.g||{}).length>n0){lockHide();WARN[k.id]=0;tick(true);toast('Amma said yes: +'+XTRA+' minutes ✓')}else toast('Amma said: not now')}},10000);
const WARN={};let LASTKID=null,LASTT=Date.now(),LOADING=false;
async function onKid(k){LOADING=true;try{await sSync(k)}finally{LOADING=false}tick(true)}
function tick(noCount){const now=Date.now(),dt=Math.min(5,Math.max(0,(now-LASTT)/1000));LASTT=now;
 const k=kidNow();if(!k){LASTKID=null;lockHide();chip(null);return}
 if(LASTKID!==k.id){LASTKID=k.id;onKid(k.id)}
 let o=sGet(k.id);const ex=exempt(),vis=document.visibilityState==='visible';
 if(ex){lockHide();chip(o,true);return}
 const lim=limitSec(o);
 if(!noCount&&vis&&!LOADING&&!$q('#ydLock')&&o.s<lim){o.s+=dt;sPutL(k.id,o);if(!SYNC[k.id]||now-SYNC[k.id]>60000){SYNC[k.id]=now;sSync(k.id)}}
 chip(o,false);
 if(lim!==Infinity&&o.s>=ST_WARN*60&&o.s<lim&&lim-o.s<=5*60+1&&!WARN[k.id]){WARN[k.id]=1;toast('5 minutes left');try{sayFree('5 minutes left.','en')}catch(e){}}
 if(o.s>=lim)lockShow();else lockHide()}
setInterval(()=>{try{tick(false)}catch(e){}},1000);
document.addEventListener('visibilitychange',()=>{LASTT=Date.now();const k=kidNow();if(k){if(document.visibilityState==='visible')onKid(k.id);else sSync(k.id,true)}});
setInterval(()=>{if(rqQ().length)rqFlush()},120000);setTimeout(rqFlush,4000);
window.ydScr={get:sGet,limit:limitSec,tick,merge};
})();
