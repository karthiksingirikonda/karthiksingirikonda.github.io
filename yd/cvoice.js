/* W-count – Ditya's own voice counts the seconds 1–100 in the timers (Wed 23/12/26).
   The voice is private: it is never in this public folder. A parent adds the file once (Parents → Today),
   it is kept on the family record (same place as the home photos) and each family device keeps a copy. */
(function(){
const KID='ditya',MAX=100,PART=45000,LS='ydCV';
const CV=window.CV={ready:false,buf:null,m:null,ctx:null,run:null};
const $$=s=>document.querySelector(s);
const off=w=>{try{return localStorage.getItem('ydCVoff_'+w)==='1'}catch(e){return false}};
function store(v){try{v?localStorage.setItem(LS,v):localStorage.removeItem(LS)}catch(e){}}
function ctx(){if(!CV.ctx)CV.ctx=new (window.AudioContext||window.webkitAudioContext)();if(CV.ctx.state==='suspended')CV.ctx.resume().catch(()=>{});return CV.ctx}
async function use(txt){const d=JSON.parse(txt);if(d.yd!=='count-voice'||!d.a||!Array.isArray(d.m)||d.m.length!==MAX+1)throw new Error('not the voice file');
 const b=atob(d.a),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
 const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;CV.buf=await new O(1,1,48000).decodeAudioData(u.buffer);CV.m=d.m;CV.ready=true}
CV.sync=async function(){let l='';try{l=localStorage.getItem(LS)||''}catch(e){}
 if(l)try{await use(l)}catch(e){store('');l=''}
 try{const d=await api('gameLoad',KID)||{};const h=d.gearvoice?JSON.parse(d.gearvoice):null;
  if(!h||!h.n){if(d.gearvoice!==undefined&&l){store('');CV.ready=false}return}
  let s='';for(let i=1;i<=h.n;i++)s+=d['gearvoice'+i]||'';
  if(s.length===h.len&&s!==l){await use(s);store(s)}}catch(e){}};
/* parents: add / remove */
CV.pick=async function(inp){const f=inp.files&&inp.files[0];if(!f)return;let s='';try{s=(await f.text()).trim();await use(s)}catch(e){return toast('This is not the numbers voice file')}
 const n=Math.ceil(s.length/PART);toast('Saving…');
 try{for(let i=1;i<=n;i++)await api('gameSave',KID,'gearvoice'+i,s.slice((i-1)*PART,i*PART));await api('gameSave',KID,'gearvoice',JSON.stringify({n:n,len:s.length,at:Date.now()}));store(s);toast('Saved ✓ – the timers now count in Ditya’s voice');cvCard()}catch(e){toast('Not saved – please check internet')}};
CV.clear=async function(){if(!confirm('Remove Ditya’s counting voice from all devices?'))return;try{await api('gameSave',KID,'gearvoice','{"n":0}');for(let i=1;i<=4;i++)await api('gameSave',KID,'gearvoice'+i,'');store('');CV.ready=false;CV.stop();toast('Removed');cvCard()}catch(e){toast('Not saved – please check internet')}};
CV.test=function(){CV.start('test',Date.now(),()=>{},10);setTimeout(()=>{if(CV.run&&CV.run.w==='test')CV.stop()},11000)};
window.cvCard=function(){const b=$$('#cvBox');if(b)b.innerHTML=inner()};
function inner(){return `<b>🔢 Counting voice for timers</b><div class="muted" style="font-size:13px">${CV.ready?'Ditya’s voice is on: 1 to 100, one number every second.':'Add the numbers voice file once. It stays private in the family record.'}</div>
 <div class="grid2" style="margin-top:8px">${CV.ready?'<button class="ghost" onclick="CV.test()">▶ Hear 1 to 10</button><button class="ghost" onclick="CV.clear()">Remove</button>':''}<label class="ghost" style="display:block;text-align:center;padding:12px;border-radius:12px;border:1px solid #D5DCEB;cursor:pointer">${CV.ready?'Change file':'📎 Add voice file'}<input type="file" accept=".json,application/json,text/plain" style="display:none" onchange="CV.pick(this)"></label></div>`}
CV.card=()=>`<div class="card" id="cvBox">${inner()}</div>`;
/* one number */
function play(k,at){const c=ctx(),e=CV.m[k],s=c.createBufferSource();s.buffer=CV.buf;s.connect(c.destination);s.start(Math.max(at,c.currentTime),e[0],e[1]);return s}
CV.say=function(k){if(!CV.ready||k<1||k>MAX||off('routine'))return false;try{window.speechSynthesis&&speechSynthesis.cancel();play(k,0);return true}catch(e){return false}};
/* second k after t0 → number k; after 100 it starts again at 1 */
CV.num=s=>s<1?0:((s-1)%MAX)+1;
const quiet=()=>{try{if(speechSynthesis.speaking)return true}catch(e){}const v=(getNav()||{}).v;return (CV.run&&CV.run.w==='timer'&&/^(talk|hw|hwItem|class|routine)/.test(v||''))};
CV.on=w=>CV.ready&&!off(w);
CV.start=function(w,t0,show,max){CV.stop();const r=CV.run={w:w,t0:t0,next:Math.floor((Date.now()-t0)/1000)+1,shown:-1,src:[],show:show};try{ctx()}catch(e){}
 r.i=setInterval(()=>{if(w==='routine'&&!document.getElementById('rtCount')){CV.stop();try{clearInterval(RT.timer);RT.audio&&RT.audio.pause()}catch(e){}return}const el=Date.now()-t0,s=Math.floor(el/1000);
  if(s!==r.shown){r.shown=s;show(CV.num(s),s)}
  if(r.next<=s)r.next=s+1;                                           // came back from the background: carry on with the right number
  if(CV.ready&&(!max||r.next<=max)&&(w==='test'||!off(w))&&r.next*1000-el<260){const k=CV.num(r.next),wait=(r.next*1000-el)/1000;r.next++;if(!quiet())try{const c=ctx();r.src=r.src.slice(-2);r.src.push(play(k,c.currentTime+wait))}catch(e){}}},40);return r};
CV.stop=function(w){const r=CV.run;if(!r||(w&&r.w!==w))return;clearInterval(r.i);r.src.forEach(s=>{try{s.stop()}catch(e){}});CV.run=null};
CV.btn=w=>CV.ready?`<button class="ghost" style="width:100%;margin-top:8px" onclick="CV.flip('${w}',this)">${off(w)?'🔇 Counting voice is off – tap to turn on':'🔊 Counting voice is on – tap to turn off'}</button>`:'';
CV.flip=function(w,b){const o=!off(w);try{localStorage.setItem('ydCVoff_'+w,o?'1':'0')}catch(e){}if(o&&CV.run)CV.run.src.forEach(s=>{try{s.stop()}catch(e){}});if(b)b.textContent=o?'🔇 Counting voice is off – tap to turn on':'🔊 Counting voice is on – tap to turn off'};
document.addEventListener('pointerdown',()=>{if(CV.ready)try{ctx()}catch(e){}},{passive:true});
let tries=0;(function go(){if(typeof BOOT!=='undefined'&&BOOT)return CV.sync();if(tries++<60)setTimeout(go,1000)})();
})();
