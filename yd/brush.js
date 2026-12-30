/* W23 (Thu 24/12/26) – Brushing: 4 steps of 45 seconds. The voice first tells what to do, then the counting starts.
   W24: goes on when the screen is locked, and never starts again from step 1.
   The next step comes only after the full 45 seconds. No Skip and no Back; only Pause. The star is given only when all 4 steps are done. */
(function(){
'use strict';
const SEC=45;
const S=[
 {p:'up',en:'Upper teeth – inside',te:'పై పళ్ళు – లోపలి వైపు',sen:'Step one. Upper teeth, the inside and the chewing side. Move the brush gently in small circles.',ste:'మొదటిది. పై పళ్ళు, లోపలి వైపు, నమిలే వైపు. బ్రష్‌ని చిన్న గుండ్రాలుగా మెల్లగా తిప్పు.'},
 {p:'lo',en:'Lower teeth – inside',te:'కింది పళ్ళు – లోపలి వైపు',sen:'Step two. Lower teeth, the inside and the chewing side. Small circles, gently.',ste:'రెండోది. కింది పళ్ళు, లోపలి వైపు, నమిలే వైపు. చిన్న గుండ్రాలుగా, మెల్లగా.'},
 {p:'fr',en:'Front teeth – up and down',te:'ముందు పళ్ళు – పైకి, కిందికి',sen:'Step three. Close your teeth. Brush the front and both cheek sides, up and down.',ste:'మూడోది. పళ్ళు కలిపి ఉంచు. ముందు వైపు, రెండు బుగ్గల వైపు, పైకి కిందికి తోము.'},
 {p:'to',en:'Tongue – then rinse',te:'నాలుక – తర్వాత నోరు కడుక్కో',sen:'Step four. Clean your tongue gently, from back to front. Then spit and rinse your mouth.',ste:'నాలుగోది. నాలుకని వెనక నుంచి ముందుకి మెల్లగా శుభ్రం చేయి. తర్వాత ఉమ్మేసి నోరు కడుక్కో.'}];
let B=null;const q=s=>document.querySelector(s);
const te=()=>CHILD&&CHILD.id==='ditya',T=(a,b)=>te()?b:a;
function teeth(y,n,up,on){let h='';for(let i=0;i<n;i++){const x=22+i*(156/n),w=156/n-3,m=(n-1)/2,c=Math.abs(i-m)/m,dy=(up?1:-1)*c*c*10;h+=`<rect x="${x}" y="${y+(up?-dy:-dy)}" width="${w}" height="24" rx="6" fill="${on?'#FFF59D':'#fff'}" stroke="${on?'#F9A825':'#B0BEC5'}" stroke-width="2"/>`}return h}
function pic(p){const up=p==='up'||p==='fr',lo=p==='lo'||p==='fr',shut=p==='fr',uy=shut?48:36,ly=shut?74:100;
 const move=p==='up'?`<animateMotion dur="1.6s" repeatCount="indefinite" path="M40,58 a10,7 0 1,1 .1,0 M80,54 a10,7 0 1,1 .1,0 M120,58 a10,7 0 1,1 .1,0"/>`:p==='lo'?`<animateMotion dur="1.6s" repeatCount="indefinite" path="M40,100 a10,7 0 1,1 .1,0 M80,104 a10,7 0 1,1 .1,0 M120,100 a10,7 0 1,1 .1,0"/>`:p==='fr'?`<animateMotion dur="4s" repeatCount="indefinite" path="M36,52 L36,86 L60,52 L60,86 L84,52 L84,86 L108,52 L108,86 L132,52 L132,86"/>`:`<animateMotion dur="1.8s" repeatCount="indefinite" path="M84,72 L84,104"/>`;
 return `<svg viewBox="0 0 200 160" width="100%" height="190" role="img"><ellipse cx="100" cy="80" rx="94" ry="66" fill="#E57373"/><ellipse cx="100" cy="80" rx="82" ry="54" fill="#8E2430"/>${shut?'':`<ellipse cx="100" cy="98" rx="40" ry="22" fill="${p==='to'?'#FF8A80':'#D9656B'}" stroke="${p==='to'?'#F9A825':'none'}" stroke-width="4"/>`}${teeth(uy,8,true,up)}${teeth(ly,8,false,lo)}<g>${move}<rect x="0" y="-5" width="30" height="9" rx="3" fill="#fff" stroke="#1E88E5" stroke-width="2"/><rect x="28" y="1" width="60" height="8" rx="4" fill="#1E88E5"/></g></svg>`}
const bars=()=>`<div style="display:flex;gap:6px;margin:4px 0 8px">${S.map((s,i)=>`<div style="flex:1;height:10px;border-radius:6px;background:${B&&i<B.i?'#43A047':B&&i===B.i?'#FFB300':'#E0E0E0'}"></div>`).join('')}</div>`;
/* The whole brushing is ONE sound track: for each step 10 seconds to hear what to do, then 45 counts. The track is the clock, so it goes on when the
   screen is locked, and the screen always shows the right place. The place is also saved, so a closed page goes on from there and never from step 1. */
/* W46 (Wed 30/12/26, asked by Yuvaan): "Skip instructions – start now" = 2 seconds between the steps and nothing is explained; each step is still 45 seconds.
   The mode (B.q) is part of the sound track and of the saved place. */
const GAPS=[10,2],RATE=16000,KEEP=20*60000,all=q=>(GAPS[q?1:0]+SEC)*S.length;let GAP,LEN,ALL;const mode=q=>{GAP=GAPS[q?1:0];LEN=GAP+SEC;ALL=all(q)};mode(0);
const skey=()=>'ydBrushAt_'+CHILD.id;
const saved=()=>{try{const o=JSON.parse(localStorage.getItem(skey())||'null');return o&&Date.now()-o.at<KEEP&&o.pos>3&&o.pos<all(o.q)-1?o:null}catch(e){return null}};
const keep=(p,left)=>{try{p==null?localStorage.removeItem(skey()):localStorage.setItem(skey(),JSON.stringify({pos:Math.floor(p),at:Date.now(),left:left?1:0,q:B&&B.q?1:0}))}catch(e){}};
let TR=null,MK=null;
/* one track at a time: a second call waits for the first one instead of making it twice (that was too slow on some phones, and then nothing was heard) */
function track(){const v=!!(window.CV&&CV.on('routine')&&CV.buf);const g=GAP;if(TR&&TR.v===v&&TR.g===g)return Promise.resolve(TR.url);if(MK&&MK.v===v&&MK.g===g)return MK.p;const m=MK={v,g};m.p=make(v,g).finally(()=>{if(MK===m)MK=null});return m.p}
async function make(v,GAP){const LEN=GAP+SEC,ALL=LEN*S.length;
 const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=new O(1,ALL*RATE,RATE);
 const ding=(t,f)=>[0,.22].forEach((d,k)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f*(k?1.33:1);g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.35,t+d+.02);g.gain.exponentialRampToValueAtTime(.001,t+d+.5);o.connect(g).connect(c.destination);o.start(t+d);o.stop(t+d+.55)});
 for(let i=0;i<S.length;i++){if(i)ding(i*LEN+.05,660);for(let n=1;n<=SEC;n++){const t=i*LEN+GAP+n-.05;if(v){const e=CV.v[i%CV.v.length].m[n],s=c.createBufferSource();s.buffer=CV.buf;s.connect(c.destination);s.start(t,e[0],e[1])}
   else{const o=c.createOscillator(),g=c.createGain();o.frequency.value=n>SEC-10?880:440;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.09)}}}
 const d=(await c.startRendering()).getChannelData(0),url=URL.createObjectURL(YDAwake.wav(ALL,RATE,i=>d[i]+(Math.random()-.5)*.003));TR={v,g:GAP,url};return url}
/* no family voice yet → the phone's own voice says the numbers */
function count(b,n,i){if(n<1||n>SEC)return;if(b.wall&&window.CV&&CV.on('routine')&&CV.say(n,i))return;try{const u=new SpeechSynthesisUtterance(String(n));u.lang=te()?'te-IN':'en-IN';u.rate=1.25;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
/* the family voices came late → change to them at the same second */
async function swap(b){if(b.sw||!(window.CV&&CV.on('routine')&&CV.buf))return;b.sw=1;try{const u=await track();if(B!==b||!b.on)return;const a=new Audio(u),p=pos(b);a.preload='auto';a.currentTime=p;a.onpause=b.pz;await a.play();if(B!==b||b.paused){a.pause();return}const o=b.a;b.a=a;b.v=true;b.wall=0;a.currentTime=o&&!o.paused?o.currentTime:pos({a:null,on:b.on,paused:0,p0:b.p0,t0:b.t0,wall:1});if(o){o.onpause=null;o.pause()}try{speechSynthesis.cancel()}catch(e){}}catch(e){}finally{setTimeout(()=>{b.sw=0},4000)}}
/* clock: the track if it plays, else the phone's own clock */
const pos=b=>b.a&&!b.wall?b.a.currentTime:b.paused||!b.on?b.p0:b.p0+(Date.now()-b.t0)/1000;
function hush(b){clearInterval(b.iv);b.iv=0;try{speechSynthesis.cancel()}catch(e){}if(b.a){b.own=1;b.a.pause()}}
function free(){const b=B;if(!b)return;if(b.on)keep(pos(b),1);hush(b);b.on=0;B=null;window.YDAwake&&YDAwake.off();try{navigator.mediaSession&&(navigator.mediaSession.metadata=null)}catch(e){}}
const _or=openRoutine;
openRoutine=async function(name){if(name!=='brushing'){free();return _or.apply(this,arguments)}
 ++NAVSEQ;window.CV&&CV.stop('routine');if(RT){clearInterval(RT.timer);RT.cueSeq=(RT.cueSeq||0)+1;RT=null}free();setNav({v:'routine',id:CHILD.id,name});Voice.stop();
 const o=saved();mode(o&&o.q);const p=o?o.pos:0,i=Math.floor(p/LEN);B={q:o&&o.q?1:0,i,p0:p,t0:0,on:0,paused:0,shown:-1,said:-1,kid:CHILD.id};
 render(`<div style="font-size:24px;font-weight:900">🪥 ${T('Brushing','బ్రషింగ్')}</div><div class="muted">${T('4 steps, 45 seconds each','4 పనులు, ఒక్కొక్కటి 45 సెకన్లు')}</div><div id="brB">${bars()}</div>
 <div class="card" style="text-align:center"><div id="brP">${pic(S[i].p)}</div><div id="brT" style="font-size:24px;font-weight:900">${o?(i+1)+'. '+T(S[i].en,S[i].te):T('Brush and paste ready?','బ్రష్, పేస్ట్ సిద్ధమా?')}</div><div id="brX" class="muted" style="font-size:17px;line-height:1.4"></div><div id="rtCount" style="font-size:64px;font-weight:900;color:#2A5FD6;line-height:1.2">${o?Math.max(0,p-i*LEN-GAP):0}</div><div id="brW" class="muted" style="font-size:15px;min-height:22px">${o?T('You stopped here. Go on from here.','ఇక్కడ ఆగింది. ఇక్కడి నుంచే కొనసాగించు.'):''}</div></div>
 <button class="primary" id="brG" style="min-height:64px;font-size:22px;width:100%">▶ ${o?T('Go on','కొనసాగించు'):T('Start','మొదలుపెట్టు')}</button>${o?'':`<button class="ghost" id="brQ" style="width:100%;min-height:56px;margin-top:8px;font-size:18px;border:2px solid #DDE3EE;font-weight:800">⏩ ${T('Skip instructions – start now','సూచనలు వద్దు – ఇప్పుడే మొదలుపెట్టు')}</button>`}${o?`<button class="ghost" id="brN" style="width:100%;margin-top:8px">↻ ${T('Start again from step 1','మొదటి నుంచి మళ్ళీ')}</button>`:''}${window.CV?CV.btn('routine'):''}`,true);
 const g=q('#brG');g.onclick=tap;const k=q('#brQ');if(k)k.onclick=()=>{if(!B||B.on||B.busy)return;B.q=1;mode(1);tap()};const n=q('#brN');if(n)n.onclick=()=>{keep(null);openRoutine('brushing')};
 const mk=()=>track().catch(()=>{});if(window.CV&&!CV.ready&&CV.ensure)Promise.race([CV.ensure(),new Promise(z=>setTimeout(z,7000))]).then(()=>{if(B&&!B.on)mk()});else mk()};
async function tap(){const b=B;if(!b||b.busy)return;
 if(b.on&&!b.paused){b.p0=pos(b);b.paused=1;hush(b);keep(b.p0);YDAwake.off();q('#brG').textContent='▶ '+T('Go on','కొనసాగించు');q('#brW').textContent=T('Paused','ఆగింది');return}
 b.busy=1;['#brN','#brQ'].forEach(x=>{const n=q(x);if(n)n.remove()});YDAwake.on(true);q('#brW').textContent=T('Getting the voices ready…','గొంతులు సిద్ధం చేస్తున్నా…');if(window.CV&&!CV.ready&&CV.ensure&&!CV.none)await Promise.race([CV.ensure(),new Promise(z=>setTimeout(z,6000))]);if(B!==b)return;
 if(!b.a&&!b.wall){try{const u=await Promise.race([track(),new Promise((_,j)=>setTimeout(j,12000))]);if(B!==b)return;b.a=new Audio(u);b.v=!!(TR&&TR.v);b.a.preload='auto';
   b.a.onpause=b.pz=()=>{if(b.own||B!==b||b.a.ended)return;keep(b.a.currentTime);if(document.visibilityState==='visible')setTimeout(()=>{if(B===b&&!b.paused&&!b.own)b.a.play().catch(()=>{})},400)};b.a.currentTime=b.p0}catch(e){b.a=null}}
 b.own=0;if(b.a){try{b.a.currentTime=b.p0;await b.a.play()}catch(e){b.a=null}}
 if(B!==b){if(b.a)b.a.pause();return}
 if(!b.a)b.wall=1;b.t0=Date.now();b.on=1;b.paused=0;b.busy=0;b.said=-1;q('#brG').textContent='⏸ '+T('Pause','ఆపు');
 try{if(navigator.mediaSession){navigator.mediaSession.metadata=new MediaMetadata({title:T('Brushing','బ్రషింగ్'),artist:'YD'});['seekto','seekforward','seekbackward','stop','previoustrack','nexttrack'].forEach(x=>{try{navigator.mediaSession.setActionHandler(x,null)}catch(e){}});navigator.mediaSession.setActionHandler('pause',()=>{});navigator.mediaSession.setActionHandler('play',()=>{if(B===b&&!b.paused)b.a&&b.a.play().catch(()=>{})})}}catch(e){}
 clearInterval(b.iv);b.iv=setInterval(()=>tick(b),200);tick(b)}
function tick(b){if(B!==b||!b.on||b.paused)return clearInterval(b.iv);if(!q('#brP'))return free();
 let p=pos(b);if(p<ALL-1&&b.a&&!b.wall&&b.a.ended){b.p0=Math.max(p,b.shown,0);b.t0=Date.now();b.wall=1;p=pos(b)}if(p>=ALL-.3)return done(b);
 /* the sound stands still for 3 seconds → the clock and the live voice go on */
 if(b.a&&!b.wall&&document.visibilityState==='visible'){const w=Date.now();if(p!==b.lp){b.lp=p;b.lt=w}else if(w-b.lt>3000){b.p0=p;b.t0=w;b.wall=1;b.own=1;try{b.a.pause()}catch(e){}b.own=0}}else b.lt=Date.now();
 const i=Math.min(S.length-1,Math.floor(p/LEN)),x=p-i*LEN,s=S[i],n=Math.max(0,Math.min(SEC,Math.floor(x-GAP+.05)));
 if(i!==b.i||b.shown<0){b.i=i;q('#brB').innerHTML=bars();q('#brP').innerHTML=pic(s.p);q('#brT').textContent=(i+1)+'. '+T(s.en,s.te);q('#brX').textContent=T(s.sen,s.ste).replace(/^[^.]*\.\s*/,'')}
 if(b.said!==i){b.said=i;if(!b.q&&x<GAP-4)setTimeout(()=>{if(B===b&&!b.paused)Promise.resolve(sayFree(T(s.sen,s.ste),te()?'te':'en')).catch(()=>{})},i?700:0)}
 const k=Math.floor(p);if(k===b.shown)return;b.shown=k;keep(p);const cv=window.CV;
 if(x<GAP){q('#rtCount').textContent=b.q?'🪥':'👂';q('#brW').textContent=b.q?T('Get ready…','సిద్ధం…'):T('Listen first…','ముందు విను…')}
 else{q('#rtCount').textContent=n;if((b.wall||!b.v)&&!(b.quiet=window.CV&&CV.ready&&!CV.on('routine'))){count(b,n,i);swap(b)}q('#brW').textContent=(cv&&CV.on('routine')?CV.v[i%CV.v.length].who+' · ':'')+T((SEC-n)+' left','ఇంకా '+(SEC-n))}}
function done(b){hush(b);b.on=0;b.i=S.length;keep(null);YDAwake.off();
 q('#brB').innerHTML=bars();q('#brP').innerHTML='<div style="font-size:90px;line-height:190px">😁</div>';q('#brT').textContent=T('All done! Shining teeth!','అయిపోయింది! పళ్ళు మెరుస్తున్నాయి!');q('#brX').textContent='';q('#rtCount').textContent='★';q('#brW').textContent='';q('#brG').textContent='🏠 '+T('Finish','పూర్తి');q('#brG').onclick=()=>goBack();B=null;
 try{Promise.resolve(api('claimStar',b.kid,'Routine: brushing','')).catch(()=>{});Promise.resolve(api('logTimer',b.kid,'routine','brushing',SEC*S.length)).catch(()=>{})}catch(e){}
 sayFree(T('Super! All four steps are done!','సూపర్! నాలుగూ చేసేశావు!'),te()?'te':'en')}
/* the phone closed the page while it was locked → open straight on the brushing, at the same place */
function back(){const was=CHILD;try{const c=(BOOT&&BOOT.children||[]).find(k=>{CHILD=k;const o=saved();return o&&!o.left&&Date.now()-o.at<10*60000});if(c){CHILD=c;try{sessionStorage.setItem('ydAlive','1')}catch(e){}openRoutine('brushing');return true}}catch(e){}CHILD=was;return false}
const _rn=restoreNav;restoreNav=function(){return back()||_rn.apply(this,arguments)};
setTimeout(()=>{if(typeof BOOT!=='undefined'&&BOOT&&!B)back()},0);   // the home page may already be on the screen before this file loads
document.addEventListener('visibilitychange',()=>{const b=B;if(b&&b.on&&!b.paused&&document.visibilityState==='visible'){if(b.a&&b.a.paused&&!b.a.ended){b.own=0;b.a.play().catch(()=>{b.p0=pos(b);b.paused=1;q('#brG').textContent='▶ '+T('Go on','కొనసాగించు')})}b.shown=-1;tick(b)}});
const _gb=goBack;goBack=function(){free();return _gb.apply(this,arguments)};
window.YDBrush={SEC,get GAP(){return GAP},get ALL(){return ALL},get:()=>B,pos:()=>B?pos(B):0,seek:p=>{if(!B)return;if(B.a)B.a.currentTime=p;else{B.p0=p;B.t0=Date.now()}},run:()=>!!(B&&B.on&&!B.paused)};
})();
