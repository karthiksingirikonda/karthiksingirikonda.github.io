/* W-count – family voices count the seconds in the timers (Wed 23/12/26).
   4 minutes: Nanna in Hindi, Ditya in English, Amma in Telugu, Yuvaan in English – 1 to 59, then "1 minute over"; after 4 minutes it repeats.
   voices.bin is locked (encrypted). The family code that opens it is typed once by a parent (Parents → Today) and kept on the private family record. */
(function(){
const KID='ditya',KEY='gearvoicekey',LS='ydCVkey',FILE='voices.bin?v=2';
const CV=window.CV={ready:false,buf:null,m:null,ctx:null,run:null};
const $$=s=>document.querySelector(s);
const off=w=>{try{return localStorage.getItem('ydCVoff_'+w)==='1'}catch(e){return false}};
function store(v){try{v?localStorage.setItem(LS,v):localStorage.removeItem(LS)}catch(e){}}
function ctx(){if(!CV.ctx)CV.ctx=new (window.AudioContext||window.webkitAudioContext)();if(CV.ctx.state==='suspended')CV.ctx.resume().catch(()=>{});return CV.ctx}
let bin=null;
async function use(code){code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==25)throw new Error('code');
 if(!bin){const f=await fetch(FILE);if(!f.ok)throw new Error('net');bin=new Uint8Array(await f.arrayBuffer())}
 const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('yd-voices:'+code)),k=await crypto.subtle.importKey('raw',h,'AES-GCM',false,['decrypt']);
 let d;try{d=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:bin.slice(0,12)},k,bin.slice(12)))}catch(e){throw new Error('code')}
 const n=new DataView(d.buffer).getUint32(0),head=JSON.parse(new TextDecoder().decode(d.slice(4,4+n)));
 const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;CV.buf=await new O(1,1,48000).decodeAudioData(d.slice(4+n).buffer);CV.v=head.v;CV.ready=true;bin=null;return code}
CV.sync=async function(){let l='';try{l=localStorage.getItem(LS)||''}catch(e){}
 if(l)try{await use(l)}catch(e){if(e.message==='code'){store('');l=''}}
 try{const d=await api('gameLoad',KID)||{};const k=d[KEY]||'';CV.none=!k&&!l;if(k&&(k!==l||!CV.ready)){await use(k);store(k)}else if(d[KEY]===''&&l){store('');CV.ready=false}}catch(e){}};
/* Fri 25/12/26: slow internet at the first moment left the voices out for the whole visit – now it tries again, and brushing waits for them */
let EN=null;CV.ensure=function(){if(CV.ready)return Promise.resolve(true);return EN=EN||(async()=>{for(let k=0;k<5&&!CV.ready;k++){if(k)await new Promise(z=>setTimeout(z,1200*k));await CV.sync();if(CV.ready||CV.none)break}EN=null;return CV.ready})()};
/* parents: type the code once / remove */
CV.save=async function(){const i=$$('#cvCode');let c;try{c=await use(i&&i.value)}catch(e){return toast(e.message==='code'?'This code is not right – please check it':'Please check internet and try again')}
 try{await api('gameSave',KID,KEY,c);store(c);toast('Saved ✓ – the timers now count in your voices')}catch(e){toast('Not saved – please check internet')}cvCard()};
CV.clear=async function(){if(!confirm('Are you sure? This removes the counting voices from all devices.'))return;try{await api('gameSave',KID,KEY,'');store('');CV.ready=false;CV.stop();toast('Removed');cvCard()}catch(e){toast('Not saved – please check internet')}};
CV.test=function(i){CV.start('test',Date.now()-i*60000,()=>{},i*60+5);setTimeout(()=>{if(CV.run&&CV.run.w==='test')CV.stop()},6000)};
window.cvCard=function(){const b=$$('#cvBox');if(b)b.innerHTML=inner()};
function inner(){return `<b>🔢 Counting voices for timers</b><div class="muted" style="font-size:13px">${CV.ready?'On: Nanna (Hindi) → Ditya (English) → Amma (Telugu) → Yuvaan (English), one minute each.':'Type the family voice code once. All family devices then get the voices.'}</div>
 ${CV.ready?`<div class="grid2" style="margin-top:8px">${CV.v.map((v,i)=>`<button class="ghost" onclick="CV.test(${i})">▶ ${v.who}</button>`).join('')}</div><button class="ghost" style="width:100%;margin-top:8px" onclick="CV.clear()">Remove voices</button>`:`<div class="row" style="margin-top:8px"><input id="cvCode" placeholder="Voice code" autocomplete="off" style="flex:1;min-width:0"><button class="primary" onclick="CV.save()">Save</button></div>`}`}
CV.card=()=>`<div class="card" id="cvBox">${inner()}</div>`;
/* one number */
function play(k,at,vi){const c=ctx(),e=CV.v[vi].m[k],s=c.createBufferSource();s.buffer=CV.buf;s.connect(c.destination);s.start(Math.max(at,c.currentTime),e[0],e[1]);return s}
CV.say=function(k,vi){if(!CV.ready||k<1||k>59||off('routine'))return false;try{window.speechSynthesis&&speechSynthesis.cancel();play(k,0,(vi||0)%CV.v.length);return true}catch(e){return false}};
/* second s after the start → number 1–60 (60 = "1 minute over") and whose minute it is */
CV.num=s=>s<1?0:((s-1)%60)+1;
CV.who=s=>Math.floor(Math.max(0,s-1)/60)%4;
CV.line=s=>{const m=Math.floor(s/60),v=CV.v[CV.who(s)];return v.who+' · '+v.lang+(m?' · '+m+' min over':'')};
const quiet=()=>{try{if(speechSynthesis.speaking&&!(CV.run&&CV.run.own>Date.now()))return true}catch(e){}const v=(getNav()||{}).v;return (CV.run&&CV.run.w==='timer'&&/^(talk|hw|hwItem|class|routine)/.test(v||''))};
CV.on=w=>CV.ready&&!off(w);
CV.start=function(w,t0,show,max){CV.stop();if(!CV.ready&&!CV.none&&typeof BOOT!=='undefined'&&BOOT)CV.ensure();const r=CV.run={w:w,t0:t0,next:Math.floor((Date.now()-t0)/1000)+1,shown:-1,src:[],show:show};try{ctx()}catch(e){}
 r.i=setInterval(()=>{if(w==='routine'&&!document.getElementById('rtCount')){CV.stop();try{clearInterval(RT.timer);RT.audio&&RT.audio.pause()}catch(e){}return}const el=Date.now()-t0,s=Math.floor(el/1000);
  if(s!==r.shown){r.shown=s;show(CV.num(s),s);if(!CV.ready&&w==='timer'&&s>0&&!off(w)&&!/^(talk|hw|hwItem|class|routine)/.test((getNav()||{}).v||''))try{const k=CV.num(s),m=s/60,u=new SpeechSynthesisUtterance(k===60?m+(m===1?' minute over':' minutes over'):String(k));u.lang='en-IN';u.rate=k===60?1.15:1.25;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
  if(r.next<=s)r.next=s+1;                                           // came back from the background: carry on with the right number
  if(CV.ready&&(!max||r.next<=max)&&(w==='test'||!off(w))&&r.next*1000-el<260){const nn=r.next,k=CV.num(nn),vi=CV.who(nn),wait=(nn*1000-el)/1000;r.next++;if(k===60&&nn>240){if(w==='timer'&&!quiet())try{const u=new SpeechSynthesisUtterance((nn/60)+' minutes over');u.lang='en-IN';u.rate=1.15;r.own=Date.now()+1900;speechSynthesis.speak(u)}catch(e){}}else if(!quiet())try{const c=ctx();r.src=r.src.slice(-2);r.src.push(play(k,c.currentTime+wait,vi))}catch(e){}}},40);return r};
CV.stop=function(w){const r=CV.run;if(!r||(w&&r.w!==w))return;clearInterval(r.i);r.src.forEach(s=>{try{s.stop()}catch(e){}});CV.run=null};
const lab=o=>typeof CHILD!=='undefined'&&CHILD&&CHILD.id==='ditya'?(o?'🔇 లెక్కపెట్టే గొంతు ఆగింది – మళ్ళీ రావాలంటే నొక్కు':'🔊 లెక్కపెట్టే గొంతు వస్తోంది – ఆపాలంటే నొక్కు'):(o?'🔇 Counting voice is off – tap to turn on':'🔊 Counting voice is on – tap to turn off');
CV.btn=w=>CV.ready?`<button class="ghost" style="width:100%;margin-top:8px" onclick="CV.flip('${w}',this)">${lab(off(w))}</button>`:'';
CV.flip=function(w,b){const o=!off(w);try{localStorage.setItem('ydCVoff_'+w,o?'1':'0')}catch(e){}if(o&&CV.run)CV.run.src.forEach(s=>{try{s.stop()}catch(e){}});if(b)b.textContent=lab(o)};
/* internet is back, or YD is opened again → bring the voices if they are still missing */
const again=()=>{if(!CV.ready&&!CV.none&&typeof BOOT!=='undefined'&&BOOT)CV.ensure()};window.addEventListener('online',again);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')again()});
document.addEventListener('pointerdown',()=>{if(CV.ready)try{ctx()}catch(e){}},{passive:true});
let tries=0;(function go(){if(typeof BOOT!=='undefined'&&BOOT)return CV.ensure();if(tries++<60)setTimeout(go,1000)})();
})();
