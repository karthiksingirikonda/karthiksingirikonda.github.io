/* W30 (Fri 25/12/26) – 🔁 Do you remember? Five questions a day from the books the child has already opened.
   Right → the book comes back later (1, 3, 7, 16, 35 days); wrong → it comes back tomorrow. Kept per child: b[id] = [step, next day], h = [day, right, asked]. */
(function(){
'use strict';
const T=(te,en)=>stT(te,en),GAP=[1,3,7,16,35,70],N=5;
const day=()=>Math.floor((Date.now()+198e5)/864e5),key=()=>'ydRem_'+CHILD.id;
const get=()=>{try{const o=JSON.parse(localStorage.getItem(key())||'null');if(o&&o.b&&typeof o.b==='object'&&Array.isArray(o.h))return o}catch(e){}return {b:{},h:[],t:0}};
const put=o=>{o.t=Date.now();o.h=o.h.slice(-90);const s=JSON.stringify(o);try{localStorage.setItem(key(),s)}catch(e){}try{Promise.resolve(api('gameSave',CHILD.id,'gearrem',s)).catch(()=>{})}catch(e){}};
let sy={};async function sync(){const id=CHILD.id;if(sy[id])return;sy[id]=1;try{const d=await Promise.race([api('gameLoad',id),new Promise(z=>setTimeout(()=>z(null),3000))]),s=d&&d.gearrem?JSON.parse(d.gearrem):null;if(s&&(+s.t||0)>(+get().t||0))localStorage.setItem('ydRem_'+id,JSON.stringify(s))}catch(e){}}
/* books that are due today: the longest waiting first */
function due(){const u=exGet().u||{},o=get(),D=day();return Object.keys(u).map(id=>{const r=o.b[id],op=Math.floor(((+u[id].at||0)+198e5)/864e5);return [id,r?r[1]:op+1]}).filter(x=>x[1]<=D).sort((a,b)=>a[1]-b[1]).map(x=>x[0])}
const did=()=>{const h=get().h,l=h[h.length-1];return l&&l[0]===day()?l:null};
/* the line inside "Today for you" */
async function row(){await sync();const d=did();if(d)return `<div style="margin-top:8px;padding:12px;border-radius:16px;background:#DDF5E3;font-size:16px;font-weight:800">🔁 ${T('గుర్తుందా?','Do you remember?')} ✅ ${d[1]} / ${d[2]}</div>`;const n=due().length;if(n<3)return '';
 return `<button onclick="YDRem.start()" style="width:100%;margin-top:8px;padding:12px;border-radius:16px;background:#EDE7FF;font-size:17px;text-align:left">🔁 ${T('గుర్తుందా?','Do you remember?')} <span style="float:right">${Math.min(N,n)} ${T('ప్రశ్నలు','questions')} ›</span></button>`}
let Q=null;
const opened=(b)=>b.lv[exPickLv(b)];
async function start(){if(CHILD&&RESTING[CHILD.id])return showRest();++NAVSEQ;const S=NAVSEQ;Voice.stop();setNav({v:'rem',id:CHILD.id});YDH.from('learn');render(`<div class="muted" style="padding:24px;font-size:18px">🔁 …</div>`,true);await sync();
 const L=[];try{const ix=await exIndex();for(const id of due()){if(L.length>=N)break;const it=ix.items[id];if(!it)continue;const C=await exCat(it.cat);if(S!==NAVSEQ)return;const b=C.find(x=>x.id===id),l=b&&opened(b),qs=l&&l.qz||[];if(!qs.length)continue;L.push({id,it,l,q:qs[Math.floor(Math.random()*qs.length)]})}}catch(e){if(S===NAVSEQ)render(`<div class="card">${T('ఇంటర్నెట్ చూసి మళ్ళీ ప్రయత్నించు.','Please check the internet and try again.')}</div>`,true);return}
 if(S!==NAVSEQ)return;if(!L.length)return YDH.open('learn');Q={L,i:0,ok:0,bad:[]};ask()}
function ask(){if(!Q)return YDH.open('learn');++NAVSEQ;const S=NAVSEQ;Voice.stop();setNav({v:'rem',id:CHILD.id});const x=Q.L[Q.i];if(!x)return end();const q=x.q,te=LLANG==='te'&&q.q_te&&q.o_te;
 render(`<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:20px">🔁 ${T('గుర్తుందా?','Do you remember?')}</b><b>${Q.i+1} / ${Q.L.length} · ⭐ ${Q.ok}</b></div><div class="card" style="background:#EDE7FF;margin-top:8px;padding:10px 14px"><span style="font-size:26px">${x.it.ic}</span> <b>${esc(exT(x.it,'t'))}</b></div><div id="remQ"></div>`,true);
 const ans=q.o[q.a],ks=typeof ydKeys==='function'?ydKeys(ans):[],sc=(x.l.sc||[]).find(s=>ks.some(w=>String(s.en||'').toLowerCase().includes(w))),re=sc?(te?sc.te:sc.en):'';
 ydAsk({q:te?q.q_te:q.q,o:te?q.o_te:q.o,a:q.a,keys:[ans].concat(q.o_te?[q.o_te[q.a]]:[]),re:re?T('పుస్తకంలో ఇది గుర్తు తెచ్చుకో: ','Remember this from the book: ')+re:''},document.querySelector('#remQ'),first=>{if(S!==NAVSEQ||!Q)return;const o=get(),r=o.b[x.id]||[0,0],st=first?Math.min(GAP.length-1,(+r[0]||0)+1):0;o.b[x.id]=[st,day()+(first?GAP[st]:1)];
  let h=o.h[o.h.length-1];if(!h||h[0]!==day()){h=[day(),0,0];o.h.push(h)}h[2]++;if(first){h[1]++;Q.ok++}else Q.bad.push(x);put(o);Q.i++;ask()})}
function end(){const R=Q;Q=null;++NAVSEQ;setNav({v:'rem',id:CHILD.id});const all=R.ok===R.L.length;
 render(`<div class="card" style="text-align:center;margin-top:16px;background:${all?'#E9F7E2':'#FFF8E1'}"><div style="font-size:66px">${all?'🏆':'🌟'}</div><div style="font-size:30px;font-weight:900">${R.ok} / ${R.L.length}</div><div style="font-size:19px;margin-top:6px">${all?T('అన్నీ గుర్తున్నాయి! భలే!','You remembered everything!'):T('బాగా ప్రయత్నించావు. తప్పినవి రేపు మళ్ళీ అడుగుతా.','Good try. I will ask the missed ones again tomorrow.')}</div></div>${R.bad.length?`<div style="font-weight:800;margin:14px 2px 0">📖 ${T('ఒకసారి మళ్ళీ చూడు','Look once more')}</div>`+R.bad.map(x=>`<button class="card" style="width:100%;text-align:left;margin-top:8px;display:flex;gap:12px;align-items:center" onclick="YDH.from('learn');exPlay('${x.id}')"><span style="font-size:30px">${x.it.ic}</span><b style="flex:1">${esc(exT(x.it,'t'))}</b><span>›</span></button>`).join(''):''}<button class="primary" style="width:100%;margin-top:14px" onclick="YDH.open('learn')">📚 ${T('నేర్చుకుందాం','Learn')}</button>`,true);
 Voice.stop();sayFree(all?T('అన్నీ గుర్తున్నాయి! భలే!','You remembered everything!'):T('బాగా ప్రయత్నించావు!','Good try!'),LLANG)}
window.YDRem={row,start,due,get,sync,get Q(){return Q}};
const _g=goBack;goBack=function(){const n=getNav()||{};if(CHILD&&n.v==='rem'){++NAVSEQ;Voice.stop();try{ydMic.stop()}catch(e){}Q=null;return YDH.open('learn')}return _g.apply(this,arguments)};
})();
