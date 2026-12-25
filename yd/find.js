/* W27 (Fri 25/12/26) – 🔍 one search over everything in Learn, and 📅 "Today for you": four picks a day for each child.
   Nothing new is stored here except today's picks; the ticks come from what the child really opened. */
(function(){
'use strict';
const T=(te,en)=>stT(te,en),$i=s=>document.querySelector(s),dit=()=>CHILD&&CHILD.id==='ditya';
/* Telugu vowel signs must stay (they are marks, not letters) */
const nz=s=>String(s||'').toLowerCase().replace(/[\u200b-\u200d]/g,'').replace(/[^\p{L}\p{N}\p{M}\s]/gu,' ').replace(/\s+/g,' ').trim(),SYN={fridge:'refrigerator',refrigerator:'fridge',plane:'aeroplane',airplane:'aeroplane',tv:'television',bike:'motorcycle',phone:'mobile',cab:'taxi',ship:'boat'};
let Q='',ON=false,IX={},SH=30;
const KIND={ex:['🧭',['అన్వేషణ','Explore']],st:['🌙',['కథల సమయం','Story time']],htw:['🔭',['ఎలా పనిచేస్తుంది?','How things work']],stories:['🌟',['నీతి కథలు','Good stories']],epics:['🏹',['రామాయణం & మహాభారతం','Ramayana & Mahabharata']],history:['🏰',['భారత చరిత్ర','Indian history']],proverbs:['🗣️',['సామెతల కథలు','Proverb stories']],clash:['🚀',['ఎదుగుదల & పోటీలు','Rise & Rivals']],edu:['🎓',['చదువు','Education']],goal:['🎯',['ఉద్యోగాలు','Jobs']],hm:['🧰',['ఇంట్లో తయారీ','Home made']]};
const kn=k=>T(KIND[k][1][0],KIND[k][1][1]);
/* ---------- the list of everything ---------- */
async function all(){const id=CHILD.id;if(IX[id])return IX[id];const A=[],add=(k,ic,te,en,more,open,seen)=>A.push({k,ic:ic||KIND[k][0],te:te||en||'',en:en||te||'',w:more||[],open,seen});
 const safe=p=>Promise.resolve(p).catch(()=>null),[ex,st,ed,gl,ti]=await Promise.all([safe(exIndex()),safe(stIndex()),safe(eduIdx()),safe(fetch('learn/goal/index.json').then(r=>r.json())),safe(fetch('learn/titles.json?v='+encodeURIComponent(APPVER)).then(r=>r.json()))]);
 if(ex)Object.values(ex.items).forEach(x=>{if(exVis(x))add('ex',x.ic,x.t_te,x.t_en,x.alias,`exOpen('${x.id}')`,()=>!!exGet().u[x.id])});
 if(st){const hw=k=>/^hw\d/.test(st.s[k].c),ks=st.order.concat(Object.keys(st.s).filter(k=>hw(k)&&!st.s[k].hide&&!st.order.includes(k)));ks.forEach(k=>{const s=st.s[k];if(!s||s.hide)return;const c=(st.cols||[]).find(c=>c.id===s.c)||{};add(hw(k)?'htw':'st',s.ic,s.tte,s.ten,[c.te,c.en],`F10.st('${k}')`,()=>!!stGet().u[k])})}
 ['stories','epics','history','proverbs','clash'].forEach(s=>{if(s==='clash'&&dit())return;const d=ti&&ti[s];if(d)d.forEach((x,i)=>{if(x.hide||(x.nf||[]).includes(CHILD.id)||(x.yo&&dit())||(dit()&&s==='stories'&&!x.a))return;add(s,x.ic,x.te,x.en,x.grp?[x.grp.en,x.grp.te]:[],`openLearnItem('${s}',${i})`,()=>!!F10.get().seen[s+':'+x.id])})});
 if(ed)ed.ch.forEach(c=>{const cn=(ed.classes.find(z=>z.id===c.cl)||{}).n;c.ls.forEach(l=>{add('edu','',l.t_te,l.t,[l.kw,c.n,c.n_te,cn],`openEduLesson('${l.id}')`,()=>!!(eduSt().done||{})[l.id]);A[A.length-1].cl=cn;A[A.length-1].c=c.cl;A[A.length-1].id=l.id})});
 if(gl)gl.forEach(g=>g[1].forEach(x=>add('goal',x[1],x[2],x[3],['job','ఉద్యోగం'],`YDGoal.show('${x[0]}')`,()=>false)));
 try{HM_ITEMS.forEach(x=>add('hm',x.ic,x.n[1],x.n[0],[],`openHomeMadeItem('${x.id}')`,()=>hmDone(x.id)))}catch(e){}
 if(ex&&st&&ed&&ti)IX[id]=A;return A}
/* ---------- finding ---------- */
const STOP=new Set('a an the of in on is are was do does did what why how when where who which tell me about show i want to know please story lesson book read open గురించి చెప్పు అంటే ఏమిటి ఏంటి ఎలా ఎందుకు ఒక కథ పాఠం పుస్తకం చూపించు కావాలి నాకు చదువు తెరువు'.split(' '));
/* the plain words are made only at the first search, so opening Learn stays quick */
function plain(A){for(const x of A)if(x.h==null){x.ne=nz(x.en);x.nt=nz(x.te);const m=x.w.map(nz);x.al=x.k==='edu'?[]:m;x.h=x.nt+' '+x.ne+' '+m.join(' ')}}
function look(A,q){plain(A);q=nz(q);const w0=q.split(' ').filter(Boolean);let w=w0.filter(x=>!STOP.has(x));if(!w.length)w=w0;if(!w.length)return [];
 const wb=(h,x)=>h.startsWith(x)||h.includes(' '+x),run=(W,any)=>{const R=[];for(const x of A){let n=0;for(const y of W)if(y.length<3?(' '+x.h+' ').includes(' '+y+' '):wb(x.h,y))n++;if(any?!n:n<W.length)continue;const p=W.join(' ');R.push([(x.ne===p||x.nt===p?0:x.al.includes(p)?.5:wb(x.ne,p)||wb(x.nt,p)?1:W.every(y=>wb(x.ne,y)||wb(x.nt,y))?2:3)-(any?n:0)+(x.k==='edu'?.4:0)+Math.min(.3,x.ne.length/400),x])}return R.sort((a,b)=>a[0]-b[0]).map(r=>r[1])};
 let r=run(w);const y=w.map(x=>SYN[x]||x);if(y.join()!==w.join()){const z=run(y);r=r.concat(z.filter(x=>!r.includes(x)))}if(r.length)return r;
 const cut=w.map(x=>/[\u0c00-\u0c7f]/.test(x)?(x.length>4?x.slice(0,-2):x):x.length>4?x.replace(/(ies|es|s|ing)$/,''):x);r=run(cut);if(r.length)return r;
 return w.length>1?run(cut.filter(x=>x.length>2),1):[]}
const rowH=(x,go)=>`<button class="card" style="width:100%;text-align:left;display:flex;gap:12px;align-items:center;margin-top:8px" onclick="${go}"><span style="font-size:30px">${x.ic}</span><span style="flex:1;min-width:0"><b>${esc(T(x.te,x.en))}</b><span class="muted" style="display:block;font-size:13px">${KIND[x.k][0]} ${esc(kn(x.k))}${x.cl?' · '+esc(x.cl):''}</span></span><span>${x.seen()?'✅':'›'}</span></button>`;
let RES=[],FL='';
async function show(q,keep){if(CHILD&&RESTING[CHILD.id])return showRest();if(q!=null)Q=String(q).trim();if(!Q)return YDH.open('learn');if(!keep){FL='';SH=30}++NAVSEQ;const S=NAVSEQ;Voice.stop();ON=false;setNav({v:'find',id:CHILD.id,q:Q});
 if(!IX[CHILD.id])render(`<div class="muted" style="padding:24px;font-size:18px">🔍 …</div>`,true);const A=await all();if(S!==NAVSEQ)return;RES=look(A,Q);
 const by={};RES.forEach(x=>by[x.k]=(by[x.k]||0)+1);const L=FL?RES.filter(x=>x.k===FL):RES;
 if(!RES.length){try{const o=exGet(),n=nz(Q).slice(0,40);if(n&&o.req.indexOf(n)<0){o.req.push(n);exPut(o)}}catch(e){}}
 render(box(Q)+(RES.length?`<div class="muted" style="margin:8px 2px 0;font-weight:800">${RES.length} ${T('దొరికాయి','found')}</div><div style="display:flex;gap:8px;overflow-x:auto;padding:8px 0">${Object.keys(by).length>1?Object.keys(KIND).filter(k=>by[k]).map(k=>`<button onclick="YDFind.only('${k}')" style="flex:none;padding:8px 12px;border-radius:14px;font-size:14px;background:${FL===k?'#2A5FD6':'#EEF3FF'};color:${FL===k?'#fff':'#1F2A44'}">${KIND[k][0]} ${esc(kn(k))} ${by[k]}</button>`).join(''):''}</div>`+L.slice(0,SH).map(x=>rowH(x,`YDFind.go(${RES.indexOf(x)})`)).join('')+(L.length>SH?`<button class="ghost" style="width:100%;margin-top:12px" onclick="YDFind.more()">＋ ${T('ఇంకా చూపించు','Show more')}</button>`:''):`<div class="card" style="background:#FFF8E1;margin-top:12px;font-size:18px">📮 ${T('ఇది దొరకలేదు. వేరే మాటతో వెతుకు. నీ కోసం గుర్తు పెట్టుకున్నాం.','Not found. Try another word. We have noted it for you.')}</div>`),true);wire()}
function go(i){const x=RES[i];if(!x)return;ON=true;YDH.from('learn');(0,eval)(x.open)}
/* ---------- the search box (type or say) ---------- */
const box=v=>`<div id="ydF" style="display:flex;gap:8px;margin:8px 0 0"><input id="ydFQ" type="search" enterkeyhint="search" autocomplete="off" value="${esc(v||'')}" placeholder="🔍 ${T('ఏదైనా వెతుకు…','Search everything…')}" style="flex:1;min-width:0;font-size:18px;padding:12px 14px;border-radius:16px;border:2px solid #C5CAE9;margin:0"><button id="ydFM" aria-label="Say it" style="flex:none;width:58px;font-size:24px;padding:0;background:#EDE7FF">🎤</button></div><div id="ydFMsg" class="muted" style="text-align:center;font-size:14px"></div><div id="ydFS"></div>`;
/* while typing: the first few matches show at once under the box */
let SUG=[],TY=0;async function hint(q){const my=++TY,v=q.value.trim(),b=$i('#ydFS');if(!b)return;if(v.length<3||v===Q&&(getNav()||{}).v==='find'){b.innerHTML='';return}await new Promise(z=>setTimeout(z,350));if(my!==TY)return;const A=await all();if(my!==TY||!b.isConnected)return;const L=look(A,v);SUG=L.slice(0,6);
 b.innerHTML=SUG.map((x,i)=>rowH(x,`YDFind.sug(${i})`)).join('')+(L.length>6?`<button class="ghost" style="width:100%;margin-top:8px" onclick="YDFind.show(document.querySelector('#ydFQ').value)">🔍 ${T('అన్నీ చూపించు','Show all')} (${L.length})</button>`:'')}
function wire(){const q=$i('#ydFQ'),m=$i('#ydFM'),g=$i('#ydFMsg');if(!q)return;q.oninput=()=>hint(q);q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();q.blur();show(q.value)}};q.onsearch=()=>{if(q.value.trim()&&q.value.trim()!==Q)show(q.value)};
 if(!(window.SpeechRecognition||window.webkitSpeechRecognition)||!window.ydMic){m.textContent='🔍';m.setAttribute('aria-label','Search');m.onclick=()=>show(q.value);return}
 m.onclick=()=>{if(q.value.trim()&&q.value.trim()!==Q)return show(q.value);const S=NAVSEQ;ydMic.listen(LLANG,{on(){g.textContent='👂 '+T('వింటున్నాను… చెప్పు','Listening… speak now');m.style.background='#FDE2E4'},off(){m.style.background='#EDE7FF';g.textContent=''},live(t){q.value=t},heard(a){if(S===NAVSEQ){q.value=a[0];show(a[0])}},fail(e){g.textContent=/not-allowed/.test(e)?T('మైక్ అనుమతి లేదు. టైప్ చేయి.','The mic is not allowed. Please type.'):T('వినపడలేదు. మళ్ళీ నొక్కి చెప్పు.','I could not hear. Tap and say it again.')}})}}
/* ---------- today for you ---------- */
const day=()=>Math.floor((Date.now()+198e5)/864e5),tk=()=>'ydToday_'+CHILD.id;
function pickOf(L,seed){return L.length?L[(seed*7919+L.length*31)%L.length]:null}
async function today(){const A=await all(),d=day();let o=null;try{o=JSON.parse(localStorage.getItem(tk())||'null')}catch(e){}
 if(!o||o.d!==d||!(o.p||[]).length){const free=k=>A.filter(x=>x.k===k&&!x.seen()),cl=dit()?'lkg':'c4';
  const les=A.filter(x=>x.k==='edu'&&x.c===cl&&!x.seen()),oth=dit()?['proverbs','htw']:['history','htw','proverbs','stories'],k4=oth[d%oth.length];
  const p=[pickOf(free('ex'),d),dit()?free('st')[0]:pickOf(free(d%2?'st':'epics'),d),pickOf(les,d),pickOf(free(k4),d)].filter(Boolean).map(x=>x.open);if(p.length<3)return null;o={d,p};try{localStorage.setItem(tk(),JSON.stringify(o))}catch(e){}}
 return o.p.map(f=>A.find(x=>x.open===f)).filter(Boolean)}
async function fill(S){let L=null;try{L=await today()}catch(e){}let rm='';try{rm=window.YDRem?await YDRem.row():''}catch(e){}const b=$i('#ydToday');if(!b||S!==NAVSEQ||!L)return;RES=L;const n=L.filter(x=>x.seen()).length;
 b.innerHTML=`<div class="card" style="background:#FFF8E1;margin-top:10px;padding:12px"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">📅 ${T('ఈ రోజు నీ కోసం','Today for you')}</b><span style="display:flex;gap:10px;align-items:center"><b style="color:#1E7F57">${n===L.length?'🏆 ':''}${n} / ${L.length}</b><button aria-label="${T('విను','Listen')}" onclick="YDFind.read()" style="min-width:46px;min-height:42px;padding:4px 10px">🔊</button></span></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">${L.map((x,i)=>`<button onclick="YDFind.go(${i},1)" style="text-align:left;padding:10px;border-radius:16px;background:${x.seen()?'#DDF5E3':'#fff'};min-height:74px;display:flex;gap:8px;align-items:center"><span style="font-size:26px;flex:none">${x.ic}</span><span style="min-width:0;font-size:14px;line-height:1.3;overflow-wrap:anywhere">${x.seen()?'✅ ':''}${esc(T(x.te,x.en))}</span></button>`).join('')}</div>${rm}</div>`}
const top=()=>{ON=false;setTimeout(()=>{wire();const S=NAVSEQ;fill(S)},30);return box('')+'<div id="ydToday" style="min-height:0"></div>'};
let RD=0;async function read(){const my=++RD,s=NAVSEQ,b=[...document.querySelectorAll('#ydToday button[onclick*=",1)"]')];Voice.stop();for(let i=0;i<RES.length;i++){if(my!==RD||s!==NAVSEQ)return;b.forEach((x,k)=>x.style.outline=k===i?'4px solid #F4A11A':'');await sayFree(T(RES[i].te,RES[i].en),LLANG)}b.forEach(x=>x.style.outline='')}
window.YDFind={read,show,top,go:(i,t)=>{if(t){const x=RES[i];if(!x)return;ON='top';YDH.from('learn');return (0,eval)(x.open)}go(i)},sug:i=>{const x=SUG[i],q=$i('#ydFQ');if(!x)return;if(q)Q=q.value.trim();FL='';SH=30;ON=true;YDH.from('learn');(0,eval)(x.open)},only:k=>{FL=FL===k?'':k;SH=30;show(null,1)},more:()=>{SH+=30;const y=scrollY;show(null,1).then(()=>scrollTo(0,y))},all,look,today,get on(){return ON}};
/* Back from something opened by the search → the same results */
const LIST=/^(ex|exCat|exQ|st|htw|htwL|learnSec|edu|eduS|goalp|hm|hub|child|learn)$/;
const _g=goBack;goBack=function(){const n=getNav()||{};if(CHILD&&n.v==='find'){++NAVSEQ;Voice.stop();try{ydMic.stop()}catch(e){}ON=false;return YDH.open('learn')}
 const was=ON;if(was&&CHILD&&(n.v==='eduL'||n.v==='f10')){++NAVSEQ;ON=false;Voice.stop();try{n.v==='eduL'&&eduStop()}catch(e){}return was==='top'?YDH.open('learn'):show(Q,1)}
 const r=_g.apply(this,arguments);if(was&&CHILD&&LIST.test((getNav()||{}).v||'')){ON=false;was==='top'?YDH.open('learn'):show(Q,1)}return r};
/* a reload opens the same screen again */
const _rn=restoreNav;restoreNav=function(){const n=getNav()||{};let fresh=true;try{fresh=!sessionStorage.getItem('ydAlive')}catch(e){}const k=!fresh&&(BOOT.children||[]).find(c=>c.id===n.id),v=n.v||'';
 if(k){const go=/^mk/.test(v)?()=>YDMake.hub():v==='ftimer'?()=>openFTimer():v==='rem'?()=>YDRem.start():v==='find'?()=>show(n.q||''):v==='f10'?()=>YDH.open('learn'):null;if(go){CHILD=k;return go()}}return _rn.apply(this,arguments)};
const _s=setNav;setNav=function(o){if(o&&/^(hub|child|home)$/.test(o.v||''))ON=false;return _s.apply(this,arguments)};
})();
