/* W20 (Thu 24/12/26) – one question, new way. "None of these" can be answered by speaking (Telugu or English) or typing.
   If it does not match, the options come back with the right one inside: "Is this what you meant?" A wrong tap gets one more try, then the answer. */
(function(){
'use strict';
/* ---------- does what the child said fit the answer? Telugu, English, and Telugu written in English letters ---------- */
const CO={క:'k',ఖ:'k',గ:'g',ఘ:'g',ఙ:'n',చ:'ch',ఛ:'ch',జ:'j',ఝ:'j',ఞ:'n',ట:'t',ఠ:'t',డ:'d',ఢ:'d',ణ:'n',త:'t',థ:'t',ద:'d',ధ:'d',న:'n',ప:'p',ఫ:'p',బ:'b',భ:'b',మ:'m',య:'y',ర:'r',ఱ:'r',ల:'l',ళ:'l',వ:'v',శ:'s',ష:'s',స:'s',హ:'h'},
 VO={అ:'a',ఆ:'a',ఇ:'i',ఈ:'i',ఉ:'u',ఊ:'u',ఋ:'ru',ఎ:'e',ఏ:'e',ఐ:'ai',ఒ:'o',ఓ:'o',ఔ:'au'},MA={'ా':'a','ి':'i','ీ':'i','ు':'u','ూ':'u','ృ':'ru','ె':'e','ే':'e','ై':'ai','ొ':'o','ో':'o','ౌ':'au'};
function rom(s){let r='';const a=Array.from(String(s||'').replace(/[\u200b-\u200d]/g,''));for(let i=0;i<a.length;i++){const c=a[i],n=a[i+1];if(CO[c]){r+=CO[c];if(MA[n]){r+=MA[n];i++}else if(n==='్')i++;else r+='a'}else if(VO[c])r+=VO[c];else if(c==='ం')r+='n';else if(c==='ః')r+='h';else r+=c}return r}
const fold=s=>rom(s).toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/ph/g,'p').replace(/([bcdgjkt])h/g,'$1').replace(/c(?!h)/g,'k').replace(/sh/g,'s').replace(/w/g,'v').replace(/z/g,'j').replace(/m(?=[bpkgtdcjs])/g,'n').replace(/ee/g,'i').replace(/oo/g,'u').replace(/([a-z])\1+/g,'$1').replace(/\s+/g,' ').trim();
function dist(a,b){const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const near=(a,b)=>a===b||(Math.max(a.length,b.length)>=4&&dist(a,b)<=Math.floor(Math.max(a.length,b.length)*.26));
const STOP=new Set(['the','and','for','with','your','you','its','are','was','from','that','this','they','them','an','of','to','in','is','it','on','at','by','or','a']);
function fits(said,A){const s=stNorm(said);if(!s)return false;const S=fold(said).split(' ').filter(Boolean),J=S.join('');
 return A.filter(Boolean).some(x=>{const n=stNorm(x);if(!n)return false;if(n===s)return true;const W=fold(x).split(' ').filter(w=>w&&(!STOP.has(w)||/\d/.test(w)));if(!W.length)return false;
  if(near(J,W.join('')))return true;const N=W.filter(w=>/^\d+$/.test(w));if(N.length&&N.every(w=>S.includes(w)))return true;const long=W.filter(w=>w.length>=3||/^\d+$/.test(w)),L=long.length?long:W,hit=L.filter(w=>S.some(y=>near(y,w))).length;return hit>=Math.max(1,Math.ceil(L.length*(L.length>3?.5:.6)))})}
window.ydFits=fits;
/* ---------- the phone's own listening (free) ---------- */
let RC=null;
function stopMic(){const r=RC;RC=null;if(r)try{r.onend=null;r.abort()}catch(e){}}
function listen(lang,ui){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return ui.fail('none');stopMic();Voice.stop();try{speechSynthesis.cancel()}catch(e){}try{Wake.stop()}catch(e){}try{releaseMic()}catch(e){}
 const r=RC=new SR();let got=null,err='',last='';r.lang=lang==='te'?'te-IN':'en-IN';r.continuous=false;r.interimResults=true;r.maxAlternatives=5;
 r.onresult=e=>{const x=e.results[e.results.length-1];last=x[0].transcript;ui.live(last);if(x.isFinal)got=Array.from(x).map(z=>z.transcript)};
 r.onerror=e=>{err=e.error||'x'};
 r.onend=()=>{if(RC===r)RC=null;ui.off();if(!got&&last)got=[last];got?ui.heard(got):ui.fail(err||'no-speech')};
 ui.on();try{r.start()}catch(e){RC=null;ui.off();ui.fail('x')}
 setTimeout(()=>{if(RC===r)try{r.stop()}catch(e){}},9000)}
window.ydMic={listen,stop:stopMic};
const HAS=()=>!!(window.SpeechRecognition||window.webkitSpeechRecognition);
/* two mic buttons + a text line; done(list of possible words) */
window.ydMicBox=function(box,inp,done,fail){if(!HAS()){box.innerHTML='';return}const first=LLANG==='te'?'te':'en',L=[first,first==='te'?'en':'te'];
 box.innerHTML=`<div style="display:flex;gap:8px">${L.map((l,i)=>`<button type="button" class="${i?'ghost':'primary'}" data-l="${l}" style="flex:${i?1:2};min-height:58px;font-size:${i?16:20}px">🎤 ${l==='te'?'తెలుగులో చెప్పు':'Say in English'}</button>`).join('')}</div><div class="muted" data-m style="text-align:center;min-height:22px;margin-top:4px"></div>`;
 const m=box.querySelector('[data-m]');box.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(RC){stopMic();m.textContent='';return}listen(b.dataset.l,{on(){m.textContent='👂 '+stT('వింటున్నాను… చెప్పు','Listening… speak now')},off(){m.textContent=''},live(t){inp.value=t},heard(a){inp.value=a[0];done(a)},
  fail(e){if(e==='not-allowed'||e==='service-not-allowed'){m.textContent=stT('మైక్ అనుమతి లేదు. టైప్ చేయి, లేదా కింద ఆప్షన్లు చూడు.','The mic is not allowed here. Type it, or see the options below.')}else m.textContent=stT('వినపడలేదు. మళ్ళీ నొక్కి చెప్పు.','I could not hear. Tap and say it again.');fail&&fail(e)}})})};
/* ---------- the question ---------- */
ydAsk=function(Q,host,done){const kid=CHILD&&CHILD.id==='ditya',st={n:0,ok2:0},R=()=>host||document,put=h=>host?host.innerHTML=h:render(h,true);let over=0;
 const A=[Q.o[Q.a]].concat(Q.keys||[]);
 const btns=(L)=>L.map((z,k)=>`<button class="ydO" style="display:block;width:100%;text-align:left;margin-top:8px;font-size:${kid?20:17}px;padding:12px;border-radius:14px;border:3px solid #e4e6ef;background:#fff;color:#222;font-weight:700" data-k="${k}">${esc(z.x)}</button>`).join('');
 const mix=()=>Q.o.map((x,i)=>({x,i})).sort(()=>Math.random()-.5);
 const draw=()=>{stopMic();st.busy=0;st.mean=0;st.hide=!kid&&!st.n&&Q.o.length>=3&&Math.random()<.35;let L=mix();if(st.hide)L=L.filter(z=>z.i!==Q.a);if(!kid)L.push({x:stT(YD_NONE.te,YD_NONE.en),i:-1});st.shown=L;
  put(`<div class="card" style="margin:10px;color:#222"><div style="font-size:${kid?21:19}px;font-weight:800;line-height:1.4">❓ ${esc(Q.q)}</div>${btns(L)}<div id="ydTy" style="display:none;margin-top:12px;border-top:2px dashed #C5CAE9;padding-top:10px"><b style="font-size:18px">${stT('అయితే సరైన జవాబు ఏమిటి?','Then what is the right answer?')}</b><div id="ydMc" style="margin-top:8px"></div><input id="ydTi" style="width:100%;box-sizing:border-box;font-size:18px;padding:10px;border-radius:12px;border:2px solid #3949AB;margin-top:6px" placeholder="${stT('లేదా ఇక్కడ టైప్ చేయి','Or type it here')}" autocomplete="off"><div style="display:flex;gap:8px;margin-top:8px"><button class="primary" id="ydTb" style="flex:1;font-size:18px">✅ ${stT('చూడు','Check')}</button><button class="ghost" id="ydTo" style="flex:1;font-size:16px">${stT('ఆప్షన్లు చూపించు','Show me the options')}</button></div></div></div>`);
  R().querySelectorAll('.ydO').forEach(b=>b.onclick=()=>pick(+b.dataset.k,b));ydIdleArm();Voice.stop();if(Q.au)gsAskRead(Q,L);else ydRead(Q.q+' '+L.map(z=>z.x).join('. '),LLANG)};
 const ok=()=>{if(over)return;over=1;stopMic();sayFree(stT('సరిగ్గా!','Right!'),LLANG);setTimeout(()=>done(st.n===0),1300)};
 const good=e=>{if(st.busy)return;st.busy=1;if(e)e.style.borderColor='#2E7D32';ok()};
 /* not matched: never "wrong" – ask with the options */
 const mean=()=>{stopMic();st.busy=0;st.mean=1;const L=st.shown=mix();const t=stT('నువ్వు చెప్పాలనుకున్నది ఇందులో ఉందా?','Is this what you meant?');
  put(`<div class="card" style="margin:10px;color:#222;background:#FFF8E1"><div style="font-size:16px">❓ ${esc(Q.q)}</div><div style="font-size:21px;font-weight:900;margin-top:8px">🤔 ${t}</div>${btns(L)}</div>`);
  R().querySelectorAll('.ydO').forEach(b=>b.onclick=()=>pick(+b.dataset.k,b));ydIdleArm();Voice.stop();ydRead(t+' '+L.map(z=>z.x).join('. '),LLANG)};
 const pick=(k,b)=>{if(st.busy||over)return;const z=st.shown[k];Voice.stop();
  if(z.i===Q.a){b.style.background='#E8F5E9';b.textContent+=' ✅';return good(b)}
  if(z.i===-1&&st.hide){R().querySelectorAll('.ydO').forEach(x=>x.style.opacity=x===b?1:.5);b.style.borderColor='#3949AB';const t=R().querySelector('#ydTy');t.style.display='';const i=R().querySelector('#ydTi');
   const chk=list=>{if(st.busy||over)return;if(!list.some(x=>stNorm(x)))return toast(stT('ముందు జవాబు చెప్పు లేదా టైప్ చేయి','Say or type your answer first'));list.some(x=>fits(x,A))?good(i):mean()};
   ydMicBox(R().querySelector('#ydMc'),i,chk);R().querySelector('#ydTb').onclick=()=>{stopMic();chk([i.value])};i.onkeydown=e=>{if(e.key==='Enter')chk([i.value])};R().querySelector('#ydTo').onclick=mean;
   try{t.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}sayFree(HAS()?stT('అవును! అయితే సరైన జవాబు ఏమిటి? మైక్ నొక్కి చెప్పు.','Yes! Then what is the right answer? Tap the mic and say it.'):stT('సరైన జవాబు టైప్ చేయి.','Type the right answer.'),LLANG);return}
  b.style.borderColor='#C62828';b.style.background='#FFEBEE';st.busy=1;setTimeout(wrong,500)};
 const wrong=()=>{if(over)return;st.busy=0;st.n++;const last=st.n>=2,re=Q.re||stT('మళ్ళీ ఆలోచించు. ప్రశ్నను జాగ్రత్తగా విను.','Think again – listen to the question carefully.');
  put(`<div class="card" style="margin:10px;background:#FFF8E1;color:#222"><div style="font-size:20px;font-weight:800">💡 ${stT('ఇంకా సులభంగా','Let me say it simply')}</div><div style="font-size:18px;line-height:1.5;margin-top:6px">${esc(re)}</div>${last?`<div style="margin-top:8px;font-weight:800;font-size:18px">✅ ${esc(Q.o[Q.a])}</div>`:''}<button class="primary" id="ydRe" style="width:100%;margin-top:12px;font-size:18px">${last?stT('తర్వాత','Next')+' ›':'🔁 '+stT('మళ్ళీ ప్రయత్నించు','Try again')}</button></div>`);
  R().querySelector('#ydRe').onclick=()=>{Voice.stop();if(over)return;if(last){over=1;return done(false)}draw()};ydIdleArm();Voice.stop();ydRead(re+(last?' '+stT('సరైన జవాబు ','The right answer is ')+Q.o[Q.a]:''),LLANG)};
 draw()};
/* Olympiad: the same mic in its "None of the above" box */
if(typeof olyTypHTML==='function'){const _h=olyTypHTML;olyTypHTML=function(Q){setTimeout(()=>{const i=document.querySelector('#oTyp'),b=document.querySelector('#oMc');if(i&&b&&!b.innerHTML)ydMicBox(b,i,a=>{const q=OLQ&&OLQ.q,ra=q&&q.nota&&q.nota.ra,g=ra&&a.find(x=>olyMatch(x,ra)||fits(x,[ra.en,ra.te].filter(z=>z&&!/^\s*₹?[\d.,\s]+$/.test(z))));if(g&&!olyMatch(g,ra))i.value=ra.en;else if(g)i.value=g})},0);return _h(Q).replace('<input id="oTyp"','<div id="oMc" style="margin:6px 0"></div><input id="oTyp"')}}
const _gb=goBack;goBack=function(){stopMic();return _gb.apply(this,arguments)};
})();
