/* W28 (Fri 25/12/26) – 📚 Learning report for parents: what each child opened, finished and made, for today, 7 days or 30 days.
   Everything is read from what the app already keeps for each child. Education progress is now also kept on the family record (row "gearedu"). */
(function(){
'use strict';
const $r=s=>document.querySelector(s);
/* ---------- Education progress on the family record ---------- */
const ob=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:null,lse=id=>{try{return ob(JSON.parse(localStorage.getItem('ydEdu_'+id)||'{}'))||{}}catch(e){return {}}};
const mrg=(a,b)=>{const r=Object.assign({},a||{});Object.keys(b||{}).forEach(k=>{r[k]=Math.max(+r[k]||0,+b[k]||0)});return r};
const par=v=>{try{return typeof v==='string'?JSON.parse(v):v||null}catch(e){return null}};
let sy={};
async function eduSync(id){if(!id||(sy[id]&&Date.now()-sy[id]<60000))return;sy[id]=Date.now();try{const d=await api('gameLoad',id);if(!d)return;const s=par(d.gearedu)||{},l=lse(id),done=mrg(l.done,s.done),n=Object.keys(done).length;
 if(n>Object.keys(l.done||{}).length){l.done=done;if(!l.last&&s.last)l.last=s.last;localStorage.setItem('ydEdu_'+id,JSON.stringify(l));const v=(getNav()||{}).v;if(CHILD&&CHILD.id===id&&v==='edu')openEdu((getNav()||{}).cl)}
 if(n>Object.keys(s.done||{}).length)push(id,done,l.last)}catch(e){}}
const push=(id,done,last)=>{try{Promise.resolve(api('gameSave',id,'gearedu',JSON.stringify({done,last:last||'',t:Date.now()}))).catch(()=>{})}catch(e){}};
const _es=eduSave;eduSave=function(o){const id=CHILD.id,b=Object.keys(lse(id).done||{}).length;_es.apply(this,arguments);if(Object.keys(o.done||{}).length>b)push(id,o.done,o.last)};
const _oe=openEdu;openEdu=function(){if(CHILD)eduSync(CHILD.id);return _oe.apply(this,arguments)};
/* ---------- gather ---------- */
const DAY=864e5,ds=t=>{const d=new Date(t);return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)+'/'+String(d.getFullYear()).slice(2)};
let D=7,R=null;
const from=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()-(D-1)*DAY};
const SEC={stories:'Good stories',epics:'Ramayana & Mahabharata',history:'Indian history',proverbs:'Proverb stories',clash:'Rise & Rivals'};
async function gather(){const was=CHILD,safe=p=>Promise.resolve(p).catch(()=>null),kids=(BOOT.children||[]),since=from();
 const [ex,ed,gl,...rows]=await Promise.all([safe(exIndex()),safe(eduIdx()),safe(fetch('learn/goal/index.json').then(r=>r.json()))].concat(kids.map(k=>safe(api('gameLoad',k.id)))));const st=await safe(stJ('index.json')),L={};
 const ti=await safe(fetch('learn/titles.json?v='+encodeURIComponent(APPVER)).then(r=>r.json()));for(const s in SEC){L[s]={};((ti||{})[s]||[]).forEach(x=>L[s][x.id]=x.en)}
 const EL={};if(ed)ed.ch.forEach(c=>{const S=((ed.subj[c.cl]||[]).find(x=>x.id===c.sj)||{}).n||'';c.ls.forEach(l=>EL[l.id]=[l.t,S])});const YR=rows[kids.findIndex(k=>k.id==='yuvaan')]||{};
 const newer=(a,b)=>{a=ob(a);b=ob(b);return !a?b:!b?a:(+a.t||0)>=(+b.t||0)?a:b},loc=k=>par(localStorage.getItem(k));
 const out=kids.map((k,i)=>{const row=rows[i]||{},g={name:k.name,id:k.id,sec:[],made:[],weak:[],all:{}};
  const e=newer(loc('ydEX_'+k.id),par(YR['gearex_'+k.id]))||{u:{}},s=newer(loc(k.id==='ditya'?'ydST_d':'ydST'),par(row.gearstory))||{u:{}},f=ob(par(row.gearfree))||{},fl=ob(loc('ydF10_'+k.id))||{},seen=mrg(f.seen,fl.seen),du=mrg(lse(k.id).done,(ob(par(row.gearedu))||{}).done),go=newer(loc('ydGoal_'+k.id),par(row.geargoal))||{},mk=loc('ydMK_'+k.id)||par(row.gearmk)||[];
  const add=(n,A)=>{A=A.filter(x=>x[0]>=since).sort((a,b)=>b[0]-a[0]);if(A.length)g.sec.push([n,A.map(x=>x[1])])};
  const eu=Object.entries(e.u||{});add('Explore books',eu.map(([id,v])=>[v.at||0,(ex&&ex.items[id]&&ex.items[id].t_en)||id,v.s]));eu.filter(([id,v])=>(v.at||0)>=since&&v.s===0).slice(0,6).forEach(([id])=>g.weak.push((ex&&ex.items[id]&&ex.items[id].t_en)||id));
  add('Lessons',Object.entries(du).map(([id,t])=>[t,EL[id]?EL[id][1]+': '+EL[id][0]:id]));const nm=k2=>st&&st.s[k2]?st.s[k2].ten:k2,hw=k2=>st&&st.s[k2]&&/^hw/.test(st.s[k2].c);
  add('Story time',Object.entries(s.u||{}).filter(x=>!hw(x[0])).map(([a,v])=>[v.at||0,nm(a)]));add('How things work',Object.entries(s.u||{}).filter(x=>hw(x[0])).map(([a,v])=>[v.at||0,nm(a)]));
  for(const q in SEC)add(SEC[q],Object.entries(seen).filter(([a,t])=>a.indexOf(q+':')===0&&t>1).map(([a,t])=>[t,L[q][a.slice(q.length+1)]||a]));
  g.req=(Array.isArray(e.req)?e.req:[]).filter(x=>x&&String(x).trim()).map(x=>String(x).slice(0,40)).slice(-12).reverse();g.all={ex:eu.length,ed:Object.keys(du).length,st:Object.keys(s.u||{}).length+Object.keys(seen).length};
  const rm=newer(loc('ydRem_'+k.id),par(row.gearrem));if(rm&&Array.isArray(rm.h)){const f0=Math.floor((since+198e5)/DAY),H=rm.h.filter(x=>x[0]>=f0),q=H.reduce((a,x)=>a+x[2],0);if(q)g.rem=[H.reduce((a,x)=>a+x[1],0),q]}
  if(go.g&&gl){const j=gl.flatMap(x=>x[1]).find(x=>x[0]===go.g),jo=(go.j||{})[go.g]||{};g.goal=[j?j[3]:go.g,jo.n||0,jo.ck?jo.ck.r+' / 5':'']}
  g.made=(Array.isArray(mk)?mk:[]).filter(x=>x&&parseInt(String(x.id).slice(1),36)>=since).map(x=>x.name||x.k);return g});CHILD=was;return {since,d:D,kids:out}}
/* ---------- show ---------- */
const span=()=>D===1?ds(Date.now()):ds(R.since)+' – '+ds(Date.now()),sum=g=>g.sec.reduce((a,x)=>a+x[1].length,0);
const pl=(n,w)=>n+' '+w+(n===1?'':'s');
function body(){setTimeout(load,30);return `<div class="card"><b>📚 Learning report</b><div class="muted">What each child opened, finished and made.</div><div style="display:flex;gap:8px;margin-top:10px">${[[1,'Today'],[7,'7 days'],[30,'30 days']].map(x=>`<button class="${D===x[0]?'primary':'ghost'}" style="flex:1" onclick="YDRep.set(${x[0]})">${x[1]}</button>`).join('')}</div></div><div id="lrnOut"><div class="card muted">Opening…</div></div>`}
async function load(){const S=NAVSEQ;let x=null;try{x=await gather()}catch(e){}const o=$r('#lrnOut');if(!o||S!==NAVSEQ)return;if(!x)return o.innerHTML='<div class="card muted">Please check the internet and try again.</div>';R=x;
 o.innerHTML=R.kids.map(g=>`<div class="card"><div style="display:flex;justify-content:space-between"><b style="font-size:19px">${esc(g.name)}</b><b>${sum(g)}</b></div><div class="muted">${span()}</div>${g.sec.map(s=>`<details style="margin-top:10px"><summary style="display:flex;justify-content:space-between;font-size:17px;cursor:pointer;list-style:none"><span>▸ ${esc(s[0])}</span><b>${s[1].length}</b></summary><ul style="margin:6px 0 0;padding-left:20px;line-height:1.5">${s[1].slice(0,60).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>`).join('')||'<div style="margin-top:10px">Nothing opened in these days.</div>'}${g.rem?`<div style="margin-top:12px;display:flex;justify-content:space-between"><span>🔁 Remembered from old books</span><b>${g.rem[0]} / ${g.rem[1]}</b></div>`:''}${g.goal?`<div style="margin-top:12px;display:flex;justify-content:space-between"><span>🎯 Goal: ${esc(g.goal[0])}</span><b>${pl(g.goal[1],'step')}</b></div>`:''}${g.made.length?`<div style="margin-top:8px">🕹️ Own games made: <b>${g.made.map(esc).join(', ')}</b></div>`:''}${g.weak.length?`<div style="margin-top:8px;color:#A12828">Read again: ${g.weak.map(esc).join(' · ')}</div>`:''}${g.req.length?`<div style="margin-top:8px;overflow-wrap:anywhere">🔍 Searched, not there yet: <b>${g.req.map(esc).join(', ')}</b></div>`:''}<div class="muted" style="margin-top:10px">All till now: ${pl(g.all.ex,'Explore book')} · ${pl(g.all.ed,'lesson')} · ${g.all.st} ${g.all.st===1?'story':'stories'}</div></div>`).join('')+
 `<div style="display:flex;gap:8px;margin-top:12px"><button class="green" style="flex:1" onclick="YDRep.copy()">Copy for WhatsApp</button><button class="primary" style="flex:1" onclick="YDRep.img()">Image</button></div>`}
/* names on the left, numbers under each other on the right, 28 letters a line */
function text(){const ln=(a,n)=>{a=String(a).slice(0,23);n=String(n);return a+' '+'.'.repeat(Math.max(1,28-a.length-n.length-2))+' '+n};
 return '```\nLearning report\n'+span()+'\n'+R.kids.map(g=>'\n'+g.name.toUpperCase()+'\n'+(g.sec.map(s=>ln(s[0],s[1].length)).join('\n')||'Nothing opened')+(g.sec.length?'\n'+ln('Total',sum(g)):'')+(g.rem?'\n'+ln('Remembered',g.rem[0]+'/'+g.rem[1]):'')+(g.goal?'\n'+ln('Goal steps',g.goal[1])+'\nGoal: '+g.goal[0]:'')+(g.made.length?'\n'+ln('Own games made',g.made.length):'')).join('\n')+'\n```'}
async function copy(){if(!R)return;const t=text();try{await navigator.clipboard.writeText(t);toast('Copied ✓')}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();toast('Copied ✓')}}
function img(){if(!R)return;const W=900,p=30,c=document.createElement('canvas'),x=c.getContext('2d'),A=[['h','Learning report',span()]];
 R.kids.forEach(g=>{A.push(['k',g.name,'']);g.sec.forEach(s=>A.push(['r',s[0],s[1].length]));if(!g.sec.length)A.push(['r','Nothing opened','']);else A.push(['t','Total',sum(g)]);if(g.rem)A.push(['r','Remembered from old books',g.rem[0]+' / '+g.rem[1]]);if(g.goal)A.push(['r','Goal: '+g.goal[0],pl(g.goal[1],'step')]);if(g.made.length)A.push(['r','Own games made',g.made.length]);if(g.weak.length)A.push(['w','Read again: '+g.weak.slice(0,2).join(', '),''])});
 const H={h:74,k:58,r:48,t:50,w:48};c.width=W;c.height=p*2+A.reduce((a,l)=>a+H[l[0]],0);x.fillStyle='#fff';x.fillRect(0,0,W,c.height);let y=p;x.textBaseline='middle';
 const fit=(t,f,w)=>{x.font=f;t=String(t);while(t.length>3&&x.measureText(t).width>w)t=t.slice(0,-2);return t};
 A.forEach(l=>{const h=H[l[0]];if(l[0]==='h'){x.fillStyle='#1F2A44';x.fillRect(p,y,W-2*p,h);x.fillStyle='#fff'}else if(l[0]==='k'){x.fillStyle='#DCE6FB';x.fillRect(p,y,W-2*p,h);x.fillStyle='#1F2A44'}else if(l[0]==='t'){x.fillStyle='#F1F5F9';x.fillRect(p,y,W-2*p,h);x.fillStyle='#1F2A44'}else x.fillStyle=l[0]==='w'?'#C62828':'#1F2A44';
  const f=(l[0]==='r'||l[0]==='w'?'':'bold ')+(l[0]==='h'?30:l[0]==='k'?28:26)+'px system-ui';x.textAlign='right';x.font=l[0]==='h'?'22px system-ui':f;const rw=x.measureText(String(l[2])).width;x.fillText(String(l[2]),W-p-16,y+h/2);x.textAlign='left';x.fillText(fit(l[1],f,W-2*p-50-rw),p+16,y+h/2);x.strokeStyle='#9AA8C2';x.lineWidth=1.5;x.strokeRect(p,y,W-2*p,h);y+=h});
 const u=c.toDataURL('image/png'),o=document.createElement('div');o.id='lrnOv';o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;gap:10px';
 o.innerHTML=`<img id="lrnImg" src="${u}" style="max-width:100%;max-height:75vh;border-radius:8px;background:#fff"><div class="row" style="gap:10px"><a download="Learning-report.png" href="${u}"><button class="green">Download image</button></a><button id="lrnX">Close</button></div>`;document.body.appendChild(o);o.querySelector('#lrnX').onclick=()=>o.remove()}
const _gb=goBack;goBack=function(){const o=$r('#lrnOv');if(o){o.remove();return}return _gb.apply(this,arguments)};
window.YDRep={body,set:d=>{D=d;adminHome('lrn')},copy,img,text,gather,eduSync};
ATABS.splice(7,0,['lrn','📚 Learning']);
})();
