/* W16 (Thu 24/12/26) – 10 free every day in every Learn icon.
   Each icon (each Explore topic, Story time, How things work, Good stories, Epics, History, Proverbs, Rise & Rivals): 10 NEW items a day open freely.
   Things opened once always open free. For the 11th: one moral, one Mahabharata story, one shloka and one small activity → 5 more open in that icon.
   Kept per child on the phone and on the family record (row "gearfree"). Screen time stays in access.js. */
(function(){
'use strict';
const FREE=10,MORE=5;
const $q=s=>document.querySelector(s);
const kid=()=>(CHILD&&CHILD.id)||'x',lsk=k=>'ydF10_'+(k||kid());
const blank=()=>({d:stDay(),n:{},k:{},seen:{},c:{},ky:null,t:0});
function get(k){let o=null;try{o=JSON.parse(localStorage.getItem(lsk(k))||'null')}catch(e){}if(!o)o=blank();['n','k','seen','c'].forEach(f=>{if(!o[f])o[f]={}});if(o.d!==stDay()){o.d=stDay();o.n={};o.k={};o.ky=null}return o}
function putL(o,k){try{localStorage.setItem(lsk(k),JSON.stringify(o))}catch(e){}}
function put(o){o.t=Date.now();const k=kid();putL(o,k);try{Promise.resolve(api('gameSave',k,'gearfree',JSON.stringify(o))).catch(()=>{})}catch(e){}}
const mx=(a,b)=>{const r=Object.assign({},a||{});Object.keys(b||{}).forEach(x=>{r[x]=Math.max(+r[x]||0,+b[x]||0)});return r};
let SY={};
async function sync(){const k=kid();if(SY[k]&&Date.now()-SY[k]<60000)return;SY[k]=Date.now();
 try{const d=await Promise.race([api('gameLoad',k),new Promise((_,j)=>setTimeout(()=>j('slow'),4000))]);const s=d&&d.gearfree?JSON.parse(d.gearfree):null;if(!s)return;
  const o=get(k);o.seen=mx(o.seen,s.seen);o.c=mx(o.c,s.c);if(s.d===o.d){o.n=mx(o.n,s.n);o.k=mx(o.k,s.k);if(!o.ky)o.ky=s.ky||null}putL(o,k)}catch(e){}}
const left=(tab,o)=>{o=o||get();return Math.max(0,FREE+MORE*(o.k[tab]||0)-(o.n[tab]||0))};
function take(tab,sid){const o=get();o.n[tab]=(o.n[tab]||0)+1;if(sid)o.seen[sid]=Date.now();put(o)}
const T=(te,en)=>stT(te,en);
function bar(tab){const n=left(tab);return `<div class="card f10bar" style="background:${n?'#E8F5E9':'#FFF3E0'};padding:10px 14px"><b>${n?'🎁 '+T(`ఈ రోజు ఇంకా ${n} కొత్తవి ఫ్రీ`,`${n} more new ones free today`):'🔑 '+T('ఈ రోజు 10 కొత్తవి చూసేశావు!','You have opened 10 new ones today!')}</b><div class="muted" style="font-size:13px">${n?T('ఏదైనా నొక్కు. పాతవి ఎప్పుడూ ఫ్రీ.','Tap any one. Old ones are always free.'):T('నాలుగు చిన్న పనులు చేస్తే ఇంకో 5 తెరుచుకుంటాయి. పాతవి ఎప్పుడూ ఫ్రీ.','Do four small things and 5 more open. Old ones are always free.')}</div></div>`}
const ic=(tab,seen)=>seen?'▶':(left(tab)?'🆕':'🔑');

/* open something new: free, or through the key */
function need(tab,it,ref){if(left(tab)>0)return moral(tab,it,ref);
 if(/^ex_/.test(tab)&&typeof olyXtra==='function'&&olyXtra(ref.id))return run(ref);
 const o=get();if(!o.ky||o.ky.tab!==tab)o.ky={tab,step:0};o.ky.it=it;o.ky.ref=ref;put(o);keyShow()}
/* W18: one short good line first, then the new item opens (not counted if the child goes back) */
let MV=null;
async function moral(tab,it,ref){const L=window.YDMORAL||[],go=()=>{MV=null;take(tab,ref.sid);return run(ref)};if(!L.length)return go();
 const o=get(),m=L[(+o.c.v||0)%L.length];++NAVSEQ;const SEQ=NAVSEQ,alive=()=>SEQ===NAVSEQ;Voice.stop();STV=null;EXV=null;setNav({v:'f10',id:kid(),tab,ref,it:{te:it.te,en:it.en,ic:it.ic}});MV={go:()=>{if(!alive())return;const p=get();p.c.v=(+p.c.v||0)+1;putL(p);go()}};
 render(`<div class="card" style="text-align:center;background:#FFF8E1;padding:22px 16px"><div style="font-size:56px">🌱</div><div class="muted" style="font-weight:800">${T('ముందు ఒక మంచి మాట','First, one good line')}</div><div style="font-size:${kid()==='ditya'?27:24}px;font-weight:900;line-height:1.45;margin-top:10px;color:#333">${esc(T(m[0],m[1]))}</div><div id="f10M" style="margin-top:18px;min-height:56px"><span class="muted">🔊 ${T('విను…','Listen…')}</span></div></div><div class="muted" style="text-align:center;margin-top:8px">${T('తర్వాత:','Next:')} <b>${esc(it.ic||'📖')} ${esc(T(it.te,it.en))}</b></div>`,true);
 if(!await ydRead(T(m[0],m[1]),LLANG,alive))return;const b=$q('#f10M');if(b&&alive())b.innerHTML=ydNextBtn('F10.mgo()',(it.ic||'📖')+' '+T('తెరువు','Open it'));ydIdleArm()}
function run(r){if(r.t==='ex')return exStart(r.id);if(r.t==='st')return stOpenNew(r.id);if(r.t==='ls')return openLearnItem0(r.sec,r.i)}

/* ---------- the key: moral → Mahabharata → shloka → activity ---------- */
const ACT=[
 [30,'10 సార్లు పైకి గెంతు','Jump up 10 times'],[40,'కిటికీ దగ్గరకు వెళ్ళి దూరంగా ఉన్న 3 వస్తువుల పేర్లు చెప్పు','Go to the window and name 3 things far away'],
 [40,'ఇంట్లో 5 గుండ్రని వస్తువులు వెతుకు','Find 5 round things at home'],[30,'ఒక గ్లాసు మంచినీళ్ళు మెల్లగా తాగు','Drink a glass of water slowly'],
 [40,'అమ్మకో నాన్నకో ఈ శ్లోకం గురించి ఒక్క మాట చెప్పు','Tell Amma or Nanna one thing about this shloka'],[30,'ఒంటి కాలి మీద 10 లెక్కపెట్టు, తర్వాత రెండో కాలు','Stand on one leg and count to 10, then the other leg'],
 [60,'ఇప్పుడు విన్న మహాభారత కథలో నచ్చిన బొమ్మ గీయి','Draw your favourite part of the Mahabharata story'],[30,'5 సార్లు మెల్లగా లోతుగా శ్వాస తీసుకో','Take 5 slow, deep breaths'],
 [40,'నీ బొమ్మలు లేదా పుస్తకాలు 3 వాటి చోట్లో పెట్టు','Put 3 of your toys or books back in their place'],[40,'ఇంట్లో ఎవరికైనా ఒక చిన్న సాయం చేయి','Do one small helpful thing for someone at home'],
 [30,'10 చప్పట్లు: ఒకటి గట్టిగా, ఒకటి మెల్లగా','Clap 10 times: one loud, one soft'],[30,'ఏనుగులా నెమ్మదిగా, కుందేలులా గెంతుతూ నడువు','Walk slowly like an elephant, then hop like a rabbit'],
 [40,'ఎరుపు, ఆకుపచ్చ, నీలం రంగు వస్తువులు ఒక్కొక్కటి తాకు','Touch one red, one green and one blue thing'],[40,'ఈ రోజు జరిగిన ఒక మంచి విషయం ఎవరికైనా చెప్పు','Tell someone one good thing that happened today'],
 [30,'చేతులు పైకెత్తి సాగదీయి, తర్వాత కాలి వేళ్ళు తాకు – 5 సార్లు','Stretch your arms up, then touch your toes – 5 times'],[40,'కళ్ళు మూసుకుని వినిపించే 4 శబ్దాలు చెప్పు','Close your eyes and name 4 sounds you hear'],
 [30,'నీ పేరులోని అక్షరాలు గాలిలో వేలితో రాయి','Write your name in the air with your finger'],[40,'ఇంట్లో పెద్దవాళ్ళకు నమస్కారం చేసి "థాంక్యూ" చెప్పు','Do namaste to an elder at home and say thank you'],
 [30,'అద్దంలో చూసి సంతోషం, ఆశ్చర్యం, కోపం ముఖాలు చేయి','Make a happy, a surprised and an angry face in the mirror'],[40,'1 నుంచి 20 దాకా ముందుకు, 10 నుంచి 1 దాకా వెనక్కి లెక్కపెట్టు','Count 1 to 20, then back from 10 to 1']];
let MB=null,K=null;
async function load(){const P=await stPool();if(!MB){const d=await lLoad('epics');MB=((d&&d.items)||[]).filter(x=>/^m\d/.test(x.id)&&!x.hide)}return P}
const isMoral=x=>/Vemana|Sumat|Kumar|Bhaskara|proverb/i.test(x.src_en),isShl=x=>/Gita|Ramayana|Bhagavatam/i.test(x.src_en)&&x.sa;
const nxt=(L,c)=>L.length?L[(+c||0)%L.length]:null;
const STEPS=[['🌱','నీతి','Moral'],['🏹','మహాభారతం','Mahabharata'],['📜','శ్లోకం','Shloka'],['🤸','చిన్న పని','Activity']];
const dots=s=>`<div style="display:flex;gap:6px;margin:8px 0">${STEPS.map((x,i)=>`<div style="flex:1;text-align:center;border-radius:12px;padding:6px 2px;font-size:12px;font-weight:800;background:${i<s?'#C8E6C9':i===s?'#FFE082':'#EEE'};color:#333"><div style="font-size:20px">${i<s?'✅':x[0]}</div>${T(x[1],x[2])}</div>`).join('')}</div>`;
async function keyShow(){const o=get(),ky=o.ky;if(!ky||!ky.ref)return openLearn();++NAVSEQ;const SEQ=NAVSEQ;Voice.stop();STV=null;EXV=null;K=null;setNav({v:'f10',id:kid(),tab:ky.tab});
 let P;try{P=await load()}catch(e){return render(`<div class="card">${T('ఇంటర్నెట్ చూసి మళ్ళీ ప్రయత్నించు.','Please check the internet and try again.')}</div>`,true)}if(SEQ!==NAVSEQ)return;
 const s=ky.step||0,alive=()=>SEQ===NAVSEQ;
 const head=`<b style="font-size:22px">🔑 ${T('ఇంకో 5 తెరిచే తాళం','The key to 5 more')}</b><div class="muted">${T('తర్వాత తెరుచుకునేది:','Opens next:')} <b>${esc(ky.it.ic||'📖')} ${esc(T(ky.it.te,ky.it.en))}</b></div>`+lLangSeg('F10.key()')+dots(s);
 if(s===3){const a=nxt(ACT,o.c.a),sec=a[0];render(head+`<div class="card" style="text-align:center;background:#E3F2FD"><div style="font-size:60px">🤸</div><div style="font-size:23px;font-weight:900;line-height:1.4">${esc(T(a[1],a[2]))}</div><div class="muted" style="margin-top:6px">${T('ఫోన్ పక్కన పెట్టి చేయి.','Put the phone down and do it.')}</div><div id="f10T" style="font-size:40px;font-weight:900;margin-top:10px">${sec}</div><div id="f10N"></div></div>`,true);
  sayFree(T(a[1],a[2]),LLANG);let n=sec;const iv=setInterval(()=>{if(!alive())return clearInterval(iv);n--;const e=$q('#f10T');if(!e)return clearInterval(iv);if(n>0){e.textContent=n;return}clearInterval(iv);e.textContent='👏';const b=$q('#f10N');if(b)b.innerHTML=ydNextBtn('F10.next()','✅ '+T('చేసేశాను','I did it'))},1000);return}
 let t,src,sa='',q=null,say2='';
 if(s===1){const m=nxt(MB,o.c.m);if(!m)return next();const l=LLANG==='te'?'te':'en',y=m.y[l]||m.y.en;src=m.ic+' '+lN(m);t=kid()==='ditya'?lN(m.d):y.story;say2=kid()==='ditya'?'':y.kids}
 else{const it=nxt(P.filter(s===0?isMoral:isShl),s===0?o.c.p:o.c.s);if(!it)return next();src=T(it.src_te,it.src_en);sa=it.sa||'';t=T(it.te,it.en);q=it.q;K={it}}
 render(head+`<div class="card"><div style="font-weight:800;color:#3949AB">${STEPS[s][0]} ${esc(src)}</div>${sa?`<div style="white-space:pre-line;font-size:17px;line-height:1.6;margin:8px 0;background:#FFF8E7;color:#6B4E16;border-radius:12px;padding:10px">${esc(sa)}</div>`:''}<div style="font-size:${kid()==='ditya'?21:18}px;line-height:1.6;margin-top:6px">${esc(t)}</div>${say2?`<div style="margin-top:10px;font-weight:800;font-size:18px">💡 ${esc(say2)}</div>`:''}</div><div id="f10N" style="text-align:center"><span class="muted">🔊 ${T('విను…','Listen…')}</span></div>`,true);ydIdleArm();
 if(sa&&!await ydRead(sa.replace(/\n/g,'. ').replace(/[।॥|]+[\d.]*[।॥|]*/g,'. '),ydTe(sa)?'te':/[ऀ-ॿ]/.test(sa)?'hi':'en',alive))return;
 if(!await ydRead(t+(say2?' '+say2:''),LLANG,alive))return;
 const b=$q('#f10N');if(b)b.innerHTML=`<button onclick="F10.key()">🔁 ${T('మళ్ళీ విను','Listen again')}</button> `+ydNextBtn(q?'F10.ask()':'F10.next()',q?'❓ '+T('ప్రశ్న','Question'):undefined);ydIdleArm()}
function ask(){if(!K)return next();const it=K.it,q=it.q,SEQ=NAVSEQ,s=(get().ky||{}).step||0;render(`<b style="font-size:22px">🔑 ${T(STEPS[s][1],STEPS[s][2])}</b>${dots(s)}<div id="f10Q"></div>`,true);
 ydAsk({q:T(q.q_te,q.q_en)||q.q_en,o:(LLANG==='te'?q.o_te:q.o_en)||q.o_en,a:q.ai,keys:(q.k||[]).concat([q.a_en,q.a_te]),re:T(it.te,it.en)},$q('#f10Q'),first=>{if(SEQ!==NAVSEQ)return;
  try{const st=stGet();st.l=st.l||{};const r=st.l[it.id]||(st.l[it.id]={h:0,w:0});r.h=(r.h||0)+1;r.a=Date.now();if(first){r.w=0;st.s=(st.s||0)+2}else r.w=1;stPut(st)}catch(e){}next()})}
function next(){Voice.stop();const o=get(),ky=o.ky;if(!ky)return openLearn();const s=ky.step||0,c=['p','m','s','a'][s];o.c[c]=(+o.c[c]||0)+1;ky.step=s+1;
 if(ky.step<4){put(o);return keyShow()}
 const tab=ky.tab,ref=ky.ref,it=ky.it;o.ky=null;o.k[tab]=(o.k[tab]||0)+1;put(o);++NAVSEQ;setNav({v:'f10',id:kid(),tab});window.F10._r={tab,ref};
 render(`<div class="card" style="text-align:center;background:#E9F7E2"><div style="font-size:60px">🌟</div><div style="font-size:26px;font-weight:900">${T('భలే! ఇంకో 5 తెరుచుకున్నాయి','Well done! 5 more are open')}</div><div style="font-size:20px;margin-top:8px">${esc(it.ic||'📖')} ${esc(T(it.te,it.en))}</div><div style="margin-top:16px">${ydNextBtn('F10.go()','📖 '+T('తెరువు','Open it'))}</div></div>`,true);sayFree(T('భలే! ఇంకో అయిదు తెరుచుకున్నాయి.','Well done! Five more are open.'),LLANG)}
function go(){const r=window.F10._r;if(!r)return openLearn();window.F10._r=null;take(r.tab,r.ref.sid);run(r.ref)}
window.F10={again:n=>{const o=get();return o.ky&&o.ky.ref?keyShow():n.ref&&n.it?moral(n.tab,n.it,n.ref):openLearn()},mgo:()=>MV&&MV.go(),bar,ic,left,get,need,key:keyShow,ask,next,go,sync,FREE,MORE};

/* ---------- Explore ---------- */
exOpen=async function(id){const ix=await exIndex(),it=ix.items[id];if(!it)return;await sync();if(exGet().u[id])return exPlay(id);need('ex_'+it.cat,{ic:it.ic,te:it.t_te||it.t_en,en:it.t_en},{t:'ex',id})};
exKeyItem=exOpen;
const _oe=openExplore;openExplore=async function(){await sync();return _oe.apply(this,arguments)};

/* ---------- Story time (stories) and How things work ---------- */
function stOpenNew(k){const o=stGet();if(!o.u[k]){o.u[k]={p:0,at:Date.now()};const d=stDay();o.d[d]=(o.d[d]||0)+1;
  if(o.last!==d){const y=new Date(Date.now()-864e5),yd=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();o.st=o.last===yd?(o.st||0)+1:1;o.last=d}}
 o.gate=null;stPut(o);return stPlay(k)}
const isHw=c=>/^hw\d/.test(c||'');
async function stTap(k){const ix=await stIndex(),s=ix.s[k];if(!s)return;await sync();if(stGet().u[k])return stReplay(k);need(isHw(s.c)?'htw':'st',{ic:s.ic||'📖',te:s.tte,en:s.ten},{t:'st',id:k})}
F10.st=stTap;stStartNew=function(k){return k?stTap(k):openST()};
const row=(k,s,o,tab)=>{const u=o.u[k];return `<button class="card" style="width:100%;text-align:left;display:flex;gap:10px;align-items:center;margin-top:6px" onclick="F10.st('${k}')"><span style="font-size:28px">${s.ic||'📖'}</span><span style="flex:1"><b>${esc(T(s.tte,s.ten))}</b>${s.tr?`<span class="muted" style="display:block;font-size:13px">🧪 ${esc(s.tr)}</span>`:''}</span><span>${ic(tab,u)}</span></button>`};
openST=async function(){++NAVSEQ;const SEQ=NAVSEQ;Voice.stop();setNav({v:'st',id:CHILD.id});render(`<div class="muted" style="padding:20px">…</div>`,true);await Promise.all([stSync(),sync()]);
 let ix;try{ix=await stIndex()}catch(e){if(SEQ===NAVSEQ)render(`<div class="card">${T('ఇంటర్నెట్ చూసి మళ్ళీ ప్రయత్నించండి.','Please check the internet and try again.')}</div>`,true);return}if(SEQ!==NAVSEQ)return;
 const o=stGet();if(o.gate){o.gate=null;stPut(o)}
 const L=ix.order.filter(k=>!isHw(ix.s[k].c)),by={};L.forEach(k=>{const c=ix.s[k].c;(by[c]=by[c]||[]).push(k)});
 const C=ix.cols.filter(c=>by[c.id]),op=(()=>{try{return localStorage.getItem('ydF10c')||''}catch(e){return ''}})();
 const old=L.filter(k=>o.u[k]).sort((a,b)=>(o.u[b].at||0)-(o.u[a].at||0)).slice(0,5),fresh=L.filter(k=>!o.u[k]).slice(0,3);
 const sec=(id,t,n,body)=>`<details ${op===id?'open':''} style="margin-top:8px" ontoggle="if(this.open)try{localStorage.setItem('ydF10c','${id}')}catch(e){}"><summary class="card" style="cursor:pointer;font-weight:800;font-size:17px;list-style:none">${t} <span class="muted" style="float:right">${n} ▾</span></summary>${body}</details>`;
 render(`<div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:22px">🌙 ${T('కథల సమయం','Story time')}</b><span style="font-weight:800">🔥 ${o.st||0} · ⭐ ${o.s||0}</span></div>`+lLangSeg('openST()')+bar('st')+
  (fresh.length?`<div style="font-weight:800;margin:12px 0 2px">🎁 ${T('ఈ రోజు ఇవి ప్రయత్నించు','Try these today')}</div>`+fresh.map(k=>row(k,ix.s[k],o,'st')).join(''):'')+
  (old.length?`<div style="font-weight:800;margin:14px 0 2px">🔁 ${T('ఈమధ్య విన్నవి','Heard lately')}</div>`+old.map(k=>row(k,ix.s[k],o,'st')).join(''):'')+
  `<div style="font-weight:800;margin:14px 0 2px">📚 ${T('అన్ని కథలు','All stories')} (${L.length})</div>`+C.map(c=>sec(c.id,`${c.ic||'📖'} ${esc(T(c.te,c.en))}`,by[c.id].filter(k=>o.u[k]).length+' / '+by[c.id].length,by[c.id].map(k=>row(k,ix.s[k],o,'st')).join(''))).join(''),true)};
openHTWLevel=async function(c){++NAVSEQ;const SEQ=NAVSEQ;Voice.stop();setNav({v:'htwL',id:CHILD.id,c});const ix=await stIndex();await sync();if(SEQ!==NAVSEQ)return;const o=stGet(),C=ix.cols.find(x=>x.id===c);if(!C)return openHTW();
 const ks=Object.keys(ix.s).filter(k=>ix.s[k].c===c&&!ix.s[k].hide).sort((a,b)=>ix.s[a].i-ix.s[b].i);
 render(`<b style="font-size:22px">${C.ic} ${esc(T(C.te,C.en))}</b>`+lLangSeg(`openHTWLevel('${c}')`)+bar('htw')+ks.map(k=>row(k,ix.s[k],o,'htw')).join(''),true)};
/* the words list leaves out proverbs that are already in Learn → Telugu proverbs */
const _sw=stWords;stWords=async function(){const W=await _sw();if(!W._f){W._f=1;['tp','ep','tw'].forEach(t=>{if(W[t])W[t]=W[t].filter(x=>!x.hide)})}return W};

/* ---------- Good stories, epics, history, proverbs, Rise & Rivals ---------- */
const openLearnItem0=openLearnItem;
openLearnItem=async function(sec,i){const d=await lLoad(sec),it=d&&d.items[i];if(!it)return openLearnItem0(sec,i);
 if(kid()==='ditya'&&GSECS.includes(sec)&&!(it.dk&&it.dk.au))return openLearnItem0(sec,i);
 const sid=sec+':'+it.id;if(get().seen[sid])return openLearnItem0(sec,i);await sync();if(get().seen[sid])return openLearnItem0(sec,i);
 need(sec,{ic:it.ic,te:it.te,en:it.en},{t:'ls',sec,i,sid})};
const _ols=openLearnSec;openLearnSec=async function(sec){if(['explore','storytime','htw'].includes(sec))return _ols(sec);await sync();await _ols.apply(this,arguments);
 const n=getNav()||{};if(n.v!=='learnSec'||n.sec!==sec)return;const a=$q('#app');if(!a||a.querySelector('.f10bar'))return;const rows=a.querySelectorAll('.row'),r=rows[rows.length>1&&sec==='clash'?1:0];if(r)r.insertAdjacentHTML('afterend',bar(sec))};

/* ---------- Back ---------- */
const _gb=goBack;goBack=function(){const n=getNav()||{};if(CHILD&&!ADMIN_VIEW()){
  if(n.v==='f10'){ydLeave(n,n);++NAVSEQ;Voice.stop();const t=n.tab||'';return t.indexOf('ex_')===0?openExCat(t.slice(3)):t==='st'?openST():t==='htw'?openHTW():t?openLearnSec(t):openLearn()}
  if(n.v==='stPlay'&&/^hw\d/.test(n.k||'')&&STI&&STI.s[n.k]){ydLeave(n,n);++NAVSEQ;Voice.stop();try{speechSynthesis.cancel()}catch(e){}STV=null;STP=null;return openHTWLevel(STI.s[n.k].c)}}
 return _gb.apply(this,arguments)};
})();
