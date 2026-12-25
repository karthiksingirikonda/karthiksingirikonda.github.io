/* ---------- 🎓 Education (Tue 1/12/26): class-wise lessons LKG – Class 10 (ICSE), two characters explain while the board builds step by step.
   Open for every child: no lock, no daily limit, no wisdom key. Data: edu/index.json + edu/l/<chapter>.json. Characters: edu/chars.js.
   Nothing moves on by itself; free phone voice only. ---------- */
let EDUIX=null,EDUL={},EDV=null;
const eT=(en,te)=>(typeof LLANG!=='undefined'&&LLANG==='te'&&te)?te:en;
function eduCss(){if(document.getElementById('eduCss'))return;document.head.insertAdjacentHTML('beforeend',`<style id="eduCss">
.eduChips{display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}.eduChips button{flex:0 0 auto;min-height:44px;padding:0 14px;border-radius:999px;border:2px solid #CBD5E1;background:#fff;font-weight:800;font-size:16px;color:#1F2A44}
.eduChips button.on{background:#1F2A44;color:#fff;border-color:#1F2A44}
.eduRow{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border:0;border-radius:18px;padding:12px 14px;margin:8px 0;box-shadow:0 2px 8px #0001;font-size:17px;font-weight:800;color:#1F2A44;min-height:64px}
.eduRow .ic{font-size:30px}.eduRow small{display:block;font-size:13px;font-weight:700;color:#64748B}.eduRow.off{opacity:.55}
.eduLs{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:14px;padding:10px 12px;margin:6px 0;font-size:16px;font-weight:700;color:#1F2A44;min-height:52px}
.eduLs .tk{margin-left:auto;font-size:20px}
.eduTop{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.eduTop span{background:#EEF2FF;color:#3730A3;border-radius:999px;padding:4px 10px;font-size:13px;font-weight:800}
.eduBoard{position:relative;background:#16263A;border:6px solid #8B5E34;border-radius:16px;min-height:210px;padding:18px 10px 14px;color:#F8FAFC;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;font-family:'Comic Sans MS','Chalkboard SE',system-ui,sans-serif;cursor:pointer;overflow:hidden}
.eduBoard{max-width:100%;box-sizing:border-box}.eduBoard .r{max-width:100%;font-size:clamp(24px,7.6vw,46px);font-weight:800;line-height:1.15;animation:eduIn .45s both;word-break:break-word}
.eduBoard .r.sm{font-size:clamp(16px,4.6vw,22px);font-weight:700;opacity:.85}
.eduBoard .x{color:#F87171;text-decoration:line-through;text-decoration-thickness:4px}.eduBoard .bx{border:3px solid #FACC15;border-radius:10px;padding:0 8px;display:inline-block}
.eduBoard .an{color:#4ADE80}.eduBoard .hl{color:#FB923C}.eduBoard svg.es{width:min(46vw,190px);height:auto;vertical-align:middle}.eduBoard .r svg.es.sm2{width:1.2em}
.eduBoard .lab{position:absolute;top:6px;left:10px;font-size:13px;font-weight:800;color:#FDE68A}.eduBoard .cnt{position:absolute;top:6px;right:10px;font-size:13px;font-weight:800;color:#94A3B8}
@keyframes eduIn{0%{opacity:0;transform:translateY(10px) scale(.96)}100%{opacity:1;transform:none}}
.eduStage{display:flex;align-items:flex-end;gap:6px;margin-top:8px}.eduC{width:84px;flex:0 0 84px;text-align:center;transition:transform .2s}.eduC svg{width:84px;height:auto;display:block}
.eduC b{display:block;font-size:12px;color:#475569}.eduC.dim{opacity:.55;transform:scale(.92)}.eduC.talk{animation:eduBob .45s infinite alternate}.eduC.talk .mo{animation:eduMo .18s infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes eduBob{0%{transform:translateY(0)}100%{transform:translateY(-4px)}}@keyframes eduMo{0%{transform:scaleY(.35)}100%{transform:scaleY(1.5)}}
.eduCap{flex:1;min-width:0;overflow-wrap:anywhere;background:#fff;border-radius:18px;padding:10px 12px;font-size:20px;font-weight:800;line-height:1.3;color:#1F2A44;box-shadow:0 2px 8px #0001;min-height:70px;display:flex;align-items:center}
.eduCap.k{font-size:23px}.eduCap .hl{color:#EA580C}
.eduNav{display:flex;gap:8px;margin-top:8px}.eduNav button{flex:1;min-height:56px;border-radius:16px;font-size:18px;font-weight:800}
.eduBtns{margin-bottom:84px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.eduBtns button{min-height:62px;border:0;border-radius:16px;font-size:15px;font-weight:800;color:#1F2A44;background:#EEF2FF;line-height:1.15;padding:4px}
.eduBtns button.on{background:#1F2A44;color:#fff}.eduBtns button.glow{box-shadow:0 0 0 4px #FDE047,0 0 18px 6px #FACC15}
.eduOpt{display:block;width:100%;min-height:58px;margin:8px 0;border-radius:16px;border:3px solid #CBD5E1;background:#fff;font-size:20px;font-weight:800;color:#1F2A44}
.eduOpt.ok{background:#DCFCE7;border-color:#22C55E}.eduOpt.no{background:#FEE2E2;border-color:#EF4444;animation:eduShake .35s}
@keyframes eduShake{0%,100%{transform:none}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.eduHome{background:#FFF7ED;border-radius:16px;padding:12px 14px;font-size:17px;line-height:1.4}.eduHome li{margin:4px 0}.eduGU{background:#FEE2E2;color:#991B1B;border-radius:12px;padding:8px 10px;font-weight:800;margin-top:8px}
.eduSearch{width:100%;min-height:50px;border-radius:14px;border:2px solid #CBD5E1;padding:0 14px;font-size:17px;box-sizing:border-box}
.eduCont{background:linear-gradient(90deg,#DBEAFE,#E0F2FE);}
</style>`)}
const EDU_SVG={
 circle:'<svg class="es" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#F87171" stroke="#fff" stroke-width="4"/></svg>',
 square:'<svg class="es" viewBox="0 0 100 100"><rect x="12" y="12" width="76" height="76" fill="#60A5FA" stroke="#fff" stroke-width="4"/></svg>',
 triangle:'<svg class="es" viewBox="0 0 100 100"><path d="M50 10 L92 88 L8 88Z" fill="#FACC15" stroke="#fff" stroke-width="4"/></svg>',
 plant:'<svg class="es" viewBox="0 0 200 160"><circle cx="30" cy="28" r="18" fill="#FACC15"/><g stroke="#FACC15" stroke-width="4"><line x1="52" y1="40" x2="82" y2="60"/><line x1="48" y1="52" x2="74" y2="78"/></g>'
  +'<rect x="70" y="128" width="60" height="26" rx="4" fill="#B45309"/><path d="M100 128 C100 100 100 80 100 60" stroke="#16A34A" stroke-width="6" fill="none"/>'
  +'<path d="M100 92 C76 84 66 66 70 56 C86 58 98 72 100 92Z" fill="#22C55E"/><path d="M100 76 C124 68 136 50 132 40 C116 42 104 56 100 76Z" fill="#22C55E"/><path d="M100 60 C92 46 96 34 104 28 C110 40 108 52 100 60Z" fill="#4ADE80"/>'
  +'<text x="150" y="70" font-size="15" fill="#E2E8F0" font-family="sans-serif">CO₂ →</text><text x="140" y="100" font-size="15" fill="#86EFAC" font-family="sans-serif">← O₂</text><text x="106" y="150" font-size="13" fill="#BAE6FD" font-family="sans-serif">💧 water</text></svg>'};
function eduTok(row){let s=esc(String(row));
 s=s.replace(/\{svg:(\w+)\}/g,(m,n)=>EDU_SVG[n]||'').replace(/~([^~]+)~/g,'<span class="x">$1</span>').replace(/\[([^\]]+)\]/g,'<span class="bx">$1</span>').replace(/\*([^*]+)\*/g,'<span class="an">$1</span>').replace(/\^([^^]+)\^/g,'<span class="hl">$1</span>');
 return s}
function eduCapHTML(t){return esc(String(t)).replace(/\*([^*]+)\*/g,'<span class="hl">$1</span>')}
const eduPlain=t=>String(t||'').replace(/[*~^]/g,'').replace(/\[|\]/g,'');
async function eduIdx(){if(EDUIX)return EDUIX;const r=await fetch('edu/index.json?v='+encodeURIComponent(APPVER));if(!r.ok)throw 0;return EDUIX=await r.json()}
async function eduCh(id){if(EDUL[id])return EDUL[id];const r=await fetch('edu/l/'+id+'.json?v='+encodeURIComponent(APPVER));if(!r.ok)throw 0;return EDUL[id]=await r.json()}
function eduSt(){try{return JSON.parse(localStorage.getItem('ydEdu_'+CHILD.id)||'{}')}catch(e){return{}}}
function eduSave(o){try{localStorage.setItem('ydEdu_'+CHILD.id,JSON.stringify(o))}catch(e){}}
function eduMyCl(){const c=String((CHILD&&(CHILD.cls||CHILD.class||CHILD.grade))||'').toLowerCase();if(/ukg/.test(c))return 'ukg';if(/nursery|^nur|playgroup/.test(c)&&EDUIX&&EDUIX.classes.some(x=>x.id==='nur'))return 'nur';if(/lkg|nur|pre|play/.test(c))return 'lkg';const n=parseInt(c.replace(/\D/g,''),10);return n>=1&&n<=10?'c'+n:(CHILD&&CHILD.id==='ditya'?'lkg':'c4')}
function eduFind(id){for(const c of EDUIX.ch){const k=c.ls.findIndex(l=>l.id===id);if(k>=0)return{c,k}}return null}
function eduClN(cl){const c=(EDUIX.classes||[]).find(x=>x.id===cl);return c?c.n:cl}
function eduSjOf(cl,sj){return (EDUIX.subj[cl]||[]).find(s=>s.id===sj)||{n:sj,ic:'📘'}}
/* 🌌 Big ideas lessons ("big":1) use the picture-walk player in edu/big.js – loaded only when such a lesson opens */
let EDUBIG=null;function eduBigLoad(){return EDUBIG=EDUBIG||new Promise(r=>{const s=document.createElement('script');s.src='edu/big.js?v='+encodeURIComponent(APPVER);s.onload=()=>r(true);s.onerror=()=>{EDUBIG=null;s.remove();r(false)};document.head.appendChild(s)})}
function eduStop(){++NAVSEQ;try{Voice.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(EDV)EDV.tok++;EDV=null;window.YD_RATE=0}

/* ===== Home ===== */
async function openEdu(cl,q){if(CHILD&&typeof RESTING!=='undefined'&&RESTING[CHILD.id])return showRest();eduStop();const SEQ=NAVSEQ;eduCss();
 let ix;try{ix=await eduIdx()}catch(e){render(`<div class="card" style="text-align:center;padding:26px">🎓<br>${eT('Could not open – check the internet and try again.','తెరవలేకపోయాం – మళ్ళీ ప్రయత్నించు.')}</div>`,true);return}if(SEQ!==NAVSEQ)return;
 const st=eduSt();cl=cl||st.cl||eduMyCl();st.cl=cl;eduSave(st);setNav({v:'edu',id:CHILD.id,cl});
 const done=st.done||{};
 let cont='';if(st.last&&!done[st.last]){const f=eduFind(st.last);if(f)cont=`<button class="eduRow eduCont" onclick="openEduLesson('${f.c.ls[f.k].id}')"><span class="ic">▶️</span><span>${eT('Continue','కొనసాగించు')}: ${esc(eT(f.c.ls[f.k].t,f.c.ls[f.k].t_te))}<small>${esc(eduClN(f.c.cl))} · ${esc(eduSjOf(f.c.cl,f.c.sj).n)}</small></span></button>`}
 const chips=ix.classes.map(c=>`<button class="${c.id===cl?'on':''}" onclick="openEdu('${c.id}')">${esc(c.n)}</button>`).join('');
 const rows=(ix.subj[cl]||[]).map(s=>{const chs=ix.ch.filter(c=>c.cl===cl&&c.sj===s.id),nl=chs.reduce((a,c)=>a+c.ls.length,0),nd=chs.reduce((a,c)=>a+c.ls.filter(l=>done[l.id]).length,0);
  return `<button class="eduRow${nl?'':' off'}" ${nl?`onclick="openEduSubj('${cl}','${s.id}')"`:''}><span class="ic">${s.ic}</span><span>${esc(eT(s.n,s.n_te))}<small>${nl?`${chs.length} ${chs.length>1?eT('chapters','అధ్యాయాలు'):eT('chapter','అధ్యాయం')} · ${nl} ${eT('lessons','పాఠాలు')}${nd?` · ✅ ${nd}`:''}`:eT('Coming soon','త్వరలో')}</small></span></button>`}).join('');
 render(`<b style="font-size:22px">🎓 ${eT('Education','చదువు')}</b>${/^(nur|lkg|ukg)$/.test(cl)?lLangSeg(`openEdu('${cl}')`):''}
 <input id="eduQ" class="eduSearch" type="search" placeholder="🔍 ${eT('Search: percentage, magnet, LCM …','వెతుకు …')}" value="${esc(q||'')}" oninput="eduSearchRun(this.value)">
 <div id="eduRes"></div><div id="eduMain">${cont}<div class="eduChips" id="eduChips">${chips}</div>${rows}</div>`,true);
 setTimeout(()=>{const o=document.querySelector('#eduChips .on');if(o)o.scrollIntoView({inline:'center',block:'nearest'})},50);
 if(q)eduSearchRun(q)}
function eduSearchRun(q){const box=$('#eduRes'),main=$('#eduMain');if(!box)return;q=String(q||'').trim().toLowerCase();
 if(q.length<2){box.innerHTML='';main.style.display='';return}main.style.display='none';
 const ws=q.split(/\s+/),hit=[];for(const c of EDUIX.ch){const S=eduSjOf(c.cl,c.sj);for(const l of c.ls){const hay=(l.t+' '+(l.t_te||'')+' '+l.kw+' '+c.n+' '+(c.sub||'')+' '+S.n).toLowerCase();if(ws.every(w=>hay.indexOf(w)>=0))hit.push({c,l,S})}}
 if(!hit.length){box.innerHTML=`<div class="card" style="text-align:center;padding:18px">🔍 ${eT('Not found yet – more lessons are coming.','ఇంకా లేదు – త్వరలో వస్తాయి.')}</div>`;try{const k='ydEduMiss';const a=JSON.parse(localStorage.getItem(k)||'[]');if(a.indexOf(q)<0){a.push(q);localStorage.setItem(k,JSON.stringify(a.slice(-50)))}}catch(e){}return}
 const g={};for(const h of hit){const k=h.c.cl+'|'+h.c.sj;(g[k]=g[k]||[]).push(h)}const done=eduSt().done||{};
 box.innerHTML=`<div class="muted" style="margin:6px 0">${hit.length} ${eT('lessons found','పాఠాలు దొరికాయి')}</div>`+Object.keys(g).sort((a,b)=>EDUIX.classes.findIndex(x=>x.id===a.split('|')[0])-EDUIX.classes.findIndex(x=>x.id===b.split('|')[0])).map(k=>{const L=g[k],S=L[0].S;
  return `<div style="font-weight:800;margin:10px 0 2px">${esc(eduClN(L[0].c.cl))} · ${S.ic} ${esc(S.n)} (${L.length})</div>`+L.map(h=>`<button class="eduLs" onclick="openEduLesson('${h.l.id}')">${esc(eT(h.l.t,h.l.t_te))}<small style="color:#64748B;font-weight:700">· ${esc(eT(h.c.n,h.c.n_te))}</small><span class="tk">${done[h.l.id]?'✅':''}</span></button>`).join('')}).join('')}

/* ===== Subject → chapters → lessons ===== */
async function openEduSubj(cl,sj){eduStop();const SEQ=NAVSEQ;eduCss();await eduIdx();if(SEQ!==NAVSEQ)return;setNav({v:'eduS',id:CHILD.id,cl,sj});
 const S=eduSjOf(cl,sj),done=eduSt().done||{},chs=EDUIX.ch.filter(c=>c.cl===cl&&c.sj===sj);
 render(`<div class="eduTop"><span>🎓 ${eT('Education','చదువు')}</span><span>${esc(eduClN(cl))}</span></div><b style="font-size:22px">${S.ic} ${esc(eT(S.n,S.n_te))}</b>
 <div class="muted">${chs.length} ${eT('chapters','అధ్యాయాలు')} · ${chs.reduce((a,c)=>a+c.ls.length,0)} ${eT('lessons','పాఠాలు')}</div>`+
 chs.map((c,ci)=>`<div class="card" style="margin-top:10px"><div style="font-size:18px;font-weight:800">${ci+1}. ${esc(eT(c.n,c.n_te))}</div>${c.sub?`<div class="muted" style="font-size:13px">${esc(c.sub)}</div>`:''}
 <div class="muted" style="font-size:13px">${c.ls.filter(l=>done[l.id]).length} / ${c.ls.length} ✅</div>`+c.ls.map((l,i)=>`<button class="eduLs" onclick="openEduLesson('${l.id}')">${i+1}. ${esc(eT(l.t,l.t_te))}<span class="tk">${done[l.id]?'✅':'›'}</span></button>`).join('')+`</div>`).join(''),true)}

/* ===== Lesson player ===== */
async function openEduLesson(id,sec){eduStop();const SEQ=NAVSEQ;eduCss();await eduIdx();const f=eduFind(id);if(!f)return openEdu();let ch;try{ch=await eduCh(f.c.id)}catch(e){toast(eT('Could not open the lesson','పాఠం తెరవలేకపోయాం'));return}if(SEQ!==NAVSEQ)return;
 const l=ch.ls.find(x=>x.id===id);if(l&&l.big&&typeof eduBigMid!=='function'){const ok=await eduBigLoad();if(SEQ!==NAVSEQ)return;if(!ok){toast(eT('Could not open the lesson','పాఠం తెరవలేకపోయాం'));return}}setNav({v:'eduL',id:CHILD.id,l:id});const st=eduSt();st.last=id;st.cl=f.c.cl;eduSave(st);
 EDV={l,c:f.c,sec:sec||'steps',i:0,tok:0,chk:null};eduDraw();eduSay()}
function eduLines(){return EDV.l[EDV.sec]||[]}
function eduBoardRows(){const L=eduLines();let rows=[];for(let k=0;k<=EDV.i&&k<L.length;k++){if(L[k].b)rows=L[k].b.slice();if(L[k].a)rows=rows.concat(L[k].a)}return rows}
function eduHomeL(h){const te=LLANG==='te'&&h.t_te&&h.steps_te;return te?{t:h.t_te,need:h.need_te||h.need,steps:h.steps_te,grownup:h.grownup?(h.grownup_te||h.grownup):'',lang:'te'}:{t:h.t,need:h.need,steps:h.steps,grownup:h.grownup,lang:'en'}}
function eduHasTe(){const l=EDV.l;return (l.steps||[]).some(s=>s.te)}
const EDU_SEC={steps:['📖','Lesson','పాఠం'],trick:['🧠','Memory trick','గుర్తుంచుకునే ట్రిక్'],why:['💡','Why it works','ఎందుకు ఇలా'],beyond:['🚀','Beyond the book','పుస్తకం దాటి']};
function eduDraw(){const E=EDV;if(!E)return;const l=E.l,c=E.c,S=eduSjOf(c.cl,c.sj),k=CHILD.id==='ditya';const L=eduLines(),s=L[E.i]||{},last=E.i>=L.length-1;
 const top=`<div class="eduTop"><span>🎓 ${eT('Education','చదువు')}</span><span>${esc(eduClN(c.cl))}</span><span>${S.ic} ${esc(eT(S.n,S.n_te))}</span></div><b style="font-size:20px">${esc(eT(l.t,l.t_te))}</b>${eduHasTe()?lLangSeg('eduDraw();eduSay()'):''}`;
 let mid='';
 if(E.sec==='check'){mid=eduChkHTML()}
 else if(l.big&&typeof eduBigMid==='function'){mid=eduBigMid(E)}
 else if(E.sec==='home'){const h=eduHomeL(l.home);mid=`<div class="eduBoard" style="cursor:default"><div class="lab">🔬 ${eT('Try at home','ఇంట్లో ప్రయత్నించు')}</div><div class="r sm" style="font-size:22px">${esc(h.t)}</div></div>
  <div class="eduHome" style="margin-top:8px"><b>${eT('You need','కావాల్సినవి')}:</b><ul>${h.need.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><b>${eT('Steps','చేసే విధానం')}:</b><ol>${h.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
  <div class="eduGU">👨‍👩‍👧 ${esc(h.grownup||eT('Do it with a grown-up nearby.','పెద్దవాళ్ళు దగ్గర ఉండగా చేయి.'))}</div></div>`}
 else{const rows=eduBoardRows(),sec=EDU_SEC[E.sec];const cap=eT(s.en,s.te);const lab=y=>k?`<b>${y==='b'?'Yuvaan':'Ditya'}</b>`:'';
  mid=`<div class="eduBoard" id="eduBoard" onclick="eduStep(1)"><div class="lab">${sec[0]} ${eT(sec[1],sec[2])}</div><div class="cnt">${E.i+1} / ${L.length}</div>${rows.map(r=>{const sm=String(r).charAt(0)==='_';return `<div class="r${sm?' sm':''}">${eduTok(sm?String(r).slice(1):r)}</div>`}).join('')}</div>
  <div class="eduStage"><div class="eduC${s.w==='b'?'':' dim'}" id="eduCb">${(window.EDU_CHARS||{}).b||'🧒'}${lab('b')}</div><div class="eduCap${k?' k':''}" id="eduCap"><span>${eduCapHTML(cap)}</span></div><div class="eduC${s.w==='g'?'':' dim'}" id="eduCg">${(window.EDU_CHARS||{}).g||'👧'}${lab('g')}</div></div>
  <div class="eduNav"><button class="ghost" onclick="eduStep(-1)" ${E.i?'':'disabled'}>◀ ${eT('Back','వెనక్కి')}</button>${last?(E.sec==='steps'?`<button class="primary" onclick="eduGo('check')">✅ ${eT('Check me','నన్ను పరీక్షించు')}</button>`:`<button class="primary" onclick="eduGo('steps')">↩ ${eT('Lesson','పాఠం')}</button>`):`<button class="primary" onclick="eduStep(1)">${eT('Next step','తర్వాత')} ▶</button>`}</div>`}
 const B=(id,ic,en,te,fn,extra)=>`<button class="${E.sec===id?'on':''}${extra||''}" onclick="${fn}">${ic}<br>${eT(en,te)}</button>`;
 const btns=`<div class="eduBtns">${B('listen','▶',' Listen',' విను','eduSay()')}${B('trick','🧠','Memory trick','ట్రిక్',"eduGo('trick')")}${l.why?B('why','💡','Why it works','ఎందుకు',"eduGo('why')"):''}${B('check','✅','Check me','పరీక్ష',"eduGo('check')",E.sec==='steps'&&E.i>=(l.steps.length-1)?' glow':'')}${l.home?B('home','🔬','Try at home','ఇంట్లో',"eduGo('home')"):''}${B('beyond','🚀','Beyond','ఇంకా',"eduGo('beyond')")}${B('next','›','Next lesson','తర్వాతి పాఠం','eduNext()')}</div>`;
 render(top+mid+btns,true)}
function eduStep(d){const E=EDV;if(!E)return;const n=E.i+d,L=eduLines();if(n<0)return;if(n>=L.length){if(E.sec==='steps')return eduGo('check');return}E.i=n;eduDraw();eduSay()}
function eduGo(sec){const E=EDV;if(!E)return;E.tok++;try{speechSynthesis.cancel()}catch(e){}if(sec==='check'){E.sec='check';E.chk={i:0,st:null};eduDraw();eduChkSay();return}E.sec=sec;E.i=0;eduDraw();if(sec!=='home')eduSay()}
async function eduSay(){const E=EDV;if(!E)return;if(E.sec==='check')return eduChkSay();if(E.sec==='home'){if(E.l.big&&typeof eduBigHomeSay==='function')return eduBigHomeSay();const h=eduHomeL(E.l.home);return eduSpeak([h.t].concat(h.steps).join('. '),null,h.lang)}const s=eduLines()[E.i];if(!s)return;
 const te=LLANG==='te'&&s.te;await eduSpeak(te?s.te:s.en,s.w,te?'te':'en')}
async function eduSpeak(text,who,lang){const E=EDV;if(!E)return;const tok=++E.tok;try{speechSynthesis.cancel()}catch(e){}
 const C=who?$('#eduC'+who):null;if(C)C.classList.add('talk');window.YD_RATE=.8;
 try{const parts=(eduPlain(text).match(/(?:[^.!?।]|\.(?=\d))+[.!?।]*\s*/g)||[eduPlain(text)]).map(x=>x.trim()).filter(Boolean);
  for(const p of parts){if(!EDV||EDV.tok!==tok)break;await Promise.race([sayFree(p,lang||'en').catch(()=>{}),new Promise(r=>setTimeout(r,p.split(/\s+/).length*650+5000))]);if(!EDV||EDV.tok!==tok)break;await new Promise(r=>setTimeout(r,350))}}
 finally{window.YD_RATE=0;const C2=who?$('#eduC'+who):null;if(C2&&(!EDV||EDV.tok===tok))C2.classList.remove('talk')}}

/* ===== Check me: 3 tap questions, wrong → simpler words → try again ===== */
function eduQ(){const q=EDV.l.check[EDV.chk.i],te=LLANG==='te'&&q.q_te;return{q:te?q.q_te:q.q,o:te&&q.o_te?q.o_te:q.o,re:te&&q.re_te?q.re_te:q.re,a:q.a,te}}
function eduOrder(){const C=EDV.chk,n=EDV.l.check[C.i].o.length;if(!C.od||C.odi!==C.i||C.od.length!==n){const o=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}C.od=o;C.odi=C.i}return C.od}
function eduChkHTML(){const C=EDV.chk,n=EDV.l.check.length;
 if(C.i>=n)return `<div class="eduBoard" style="cursor:default"><div class="r">🎉</div><div class="r">${eT('Lesson done!','పాఠం పూర్తి!')}</div><div class="r sm">⭐⭐⭐</div></div>
  <div class="eduNav"><button class="ghost" onclick="eduGo('steps')">🔁 ${eT('See again','మళ్ళీ చూడు')}</button><button class="primary" onclick="eduNext()">${eT('Next lesson','తర్వాతి పాఠం')} ›</button></div>`;
 const Q=eduQ(),ord=eduOrder();
 return `<div class="eduBoard" style="cursor:default;min-height:150px"><div class="lab">✅ ${eT('Check me','పరీక్ష')}</div><div class="cnt">${C.i+1} / ${n}</div><div class="r" style="font-size:clamp(22px,6.4vw,32px)">${esc(Q.q)}</div></div>
 ${C.st==='no'?`<div class="eduCap" style="margin-top:8px;background:#FFF7ED"><span>💡 ${esc(Q.re)} ${eT('Try again!','మళ్ళీ ప్రయత్నించు!')}</span></div>`:''}
 <div style="margin-top:6px">${ord.map(i=>`<button class="eduOpt${C.st==='ok'&&i===Q.a?' ok':''}${C.st==='no'&&i===C.pick?' no':''}" data-i="${i}" onclick="eduPick(${i})" ${C.st==='ok'?'disabled':''}>${esc(Q.o[i])}</button>`).join('')}</div>
 ${C.st==='ok'?`<div class="eduNav"><button class="primary" onclick="eduChkNext()">${C.i+1<n?eT('Next question','తర్వాతి ప్రశ్న'):eT('Finish','పూర్తి')} ›</button></div>`:''}`}
function eduPick(i){const C=EDV.chk,Q=eduQ();C.pick=i;if(i===Q.a){C.st='ok';eduDraw();eduSpeak(eT('Yes! Well done.','అవును! భలే.'),null,LLANG==='te'?'te':'en')}else{C.st='no';eduDraw();eduSpeak(Q.re+' '+eT('Try again!','మళ్ళీ ప్రయత్నించు!'),null,Q.te?'te':'en')}}
function eduChkNext(){const C=EDV.chk;C.i++;C.st=null;C.pick=null;if(C.i>=EDV.l.check.length){const st=eduSt();st.done=st.done||{};st.done[EDV.l.id]=Date.now();eduSave(st);eduDraw();eduSpeak(eT('Lesson done! Super!','పాఠం పూర్తి! సూపర్!'),null,LLANG==='te'?'te':'en');return}eduDraw();eduChkSay()}
function eduChkSay(){const C=EDV&&EDV.chk;if(!C||C.i>=EDV.l.check.length)return;const Q=eduQ();eduSpeak(Q.q,null,Q.te?'te':'en')}
async function eduNext(){const E=EDV;if(!E)return;const c=E.c,k=c.ls.findIndex(l=>l.id===E.l.id);if(k<c.ls.length-1)return openEduLesson(c.ls[k+1].id);
 const same=EDUIX.ch.filter(x=>x.cl===c.cl&&x.sj===c.sj),ci=same.indexOf(c);if(ci>=0&&ci<same.length-1)return openEduLesson(same[ci+1].ls[0].id);
 toast(eT('You finished this subject! 🎉','ఈ విషయం పూర్తి! 🎉'));openEduSubj(c.cl,c.sj)}

/* ===== hooks used by index.html ===== */
function eduBack(n){if(!n||!CHILD||!n.v||String(n.v).indexOf('edu')!==0)return false;if(typeof ADMIN_VIEW==='function'&&ADMIN_VIEW())return false;
 if(n.v==='eduL'){const f=EDUIX&&eduFind(n.l);eduStop();if(f)openEduSubj(f.c.cl,f.c.sj);else openEdu();return true}
 if(n.v==='eduS'){eduStop();openEdu(n.cl);return true}
 eduStop();openChild(CHILD.id);return true}
function eduRestore(n){if(n.v==='eduL')return openEduLesson(n.l);if(n.v==='eduS')return openEduSubj(n.cl,n.sj);return openEdu(n.cl)}
