/* W23 (Thu 24/12/26) – Brushing: 4 steps of 45 seconds. The voice first tells what to do, then the counting starts.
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
function halt(){if(!B)return;B.tok++;window.CV&&CV.stop('routine');clearInterval(B.iv);try{speechSynthesis.cancel()}catch(e){}}
function free(){if(!B)return;halt();try{B.lock&&B.lock.release()}catch(e){}B=null}
const here=b=>B===b&&!!q('#brP');
const _or=openRoutine;
openRoutine=async function(name){if(name!=='brushing'){free();return _or.apply(this,arguments)}
 ++NAVSEQ;window.CV&&CV.stop('routine');if(RT){clearInterval(RT.timer);RT.cueSeq=(RT.cueSeq||0)+1;RT=null}free();setNav({v:'routine',id:CHILD.id,name});Voice.stop();
 B={i:0,done:0,tok:0,on:0,paused:0};
 render(`<div style="font-size:24px;font-weight:900">🪥 ${T('Brushing','బ్రషింగ్')}</div><div class="muted">${T('4 steps, 45 seconds each','4 పనులు, ఒక్కొక్కటి 45 సెకన్లు')}</div><div id="brB">${bars()}</div>
 <div class="card" style="text-align:center"><div id="brP">${pic('up')}</div><div id="brT" style="font-size:24px;font-weight:900">${T('Brush and paste ready?','బ్రష్, పేస్ట్ సిద్ధమా?')}</div><div id="brX" class="muted" style="font-size:17px;line-height:1.4"></div><div id="rtCount" style="font-size:64px;font-weight:900;color:#2A5FD6;line-height:1.2">0</div><div id="brW" class="muted" style="font-size:15px;min-height:22px"></div></div>
 <button class="primary" id="brG" style="min-height:64px;font-size:22px;width:100%">▶ ${T('Start','మొదలుపెట్టు')}</button>${window.CV?CV.btn('routine'):''}`,true);
 q('#brG').onclick=tap};
async function tap(){const b=B;if(!b)return;
 if(!b.on){b.on=1;try{if(navigator.wakeLock)b.lock=await navigator.wakeLock.request('screen')}catch(e){}return tell()}
 if(!b.paused){b.paused=1;halt();q('#brG').textContent='▶ '+T('Go on','కొనసాగించు');q('#brW').textContent=T('Paused','ఆగింది');return}
 b.paused=0;q('#brG').textContent='⏸ '+T('Pause','ఆపు');b.told?count():tell()}
async function tell(){const b=B,s=S[b.i],my=++b.tok;b.told=0;b.done=0;q('#brB').innerHTML=bars();q('#brP').innerHTML=pic(s.p);q('#brT').textContent=(b.i+1)+'. '+T(s.en,s.te);q('#brX').textContent=T(s.sen,s.ste).replace(/^[^.]*\.\s*/,'');q('#rtCount').textContent='👂';q('#brW').textContent=T('Listen first…','ముందు విను…');q('#brG').textContent='⏸ '+T('Pause','ఆపు');
 await Promise.race([Promise.resolve(sayFree(T(s.sen,s.ste),te()?'te':'en')).catch(()=>{}),new Promise(r=>setTimeout(r,14000))]);
 if(!here(b)||b.tok!==my||b.paused)return;await new Promise(r=>setTimeout(r,500));if(!here(b)||b.tok!==my||b.paused)return;b.told=1;count()}
/* t0 is moved by one minute per step, so each family voice counts one step (1 to 45) */
function count(){const b=B,i=b.i,my=++b.tok,t0=Date.now()-(i*60+b.done)*1000,cv=window.CV;const show=(n,x)=>{const s=Math.max(0,x-i*60);if(!here(b)||b.tok!==my)return;b.done=Math.min(SEC,s);q('#rtCount').textContent=b.done;q('#brW').textContent=(cv&&CV.on('routine')?CV.v[i%CV.v.length].who+' · ':'')+T((SEC-b.done)+' left','ఇంకా '+(SEC-b.done));
  if(!(cv&&CV.on('routine'))&&s===SEC-10&&!b['h'+i]){b['h'+i]=1;sayFree(T('Ten more!','ఇంకో పది!'),te()?'te':'en')}
  if(s>=SEC)setTimeout(()=>{if(here(b)&&b.tok===my)next()},900)};
 if(cv)CV.start('routine',t0,show,i*60+SEC);else{let l=-1;b.iv=setInterval(()=>{if(!here(b)||b.tok!==my)return clearInterval(b.iv);const s=Math.floor((Date.now()-t0)/1000);if(s!==l){l=s;show(0,s)}},100)}}
function next(){const b=B;halt();b.i++;if(b.i<S.length)return tell();
 q('#brB').innerHTML=bars();q('#brP').innerHTML='<div style="font-size:90px;line-height:190px">😁</div>';q('#brT').textContent=T('All done! Shining teeth!','అయిపోయింది! పళ్ళు మెరుస్తున్నాయి!');q('#brX').textContent='';q('#rtCount').textContent='★';q('#brW').textContent='';q('#brG').textContent='🏠 '+T('Finish','పూర్తి');q('#brG').onclick=()=>goBack();
 try{b.lock&&b.lock.release()}catch(e){}B=null;
 try{Promise.resolve(api('claimStar',CHILD.id,'Routine: brushing','')).catch(()=>{});Promise.resolve(api('logTimer',CHILD.id,'routine','brushing',SEC*S.length)).catch(()=>{})}catch(e){}
 sayFree(T('Super! All four steps are done!','సూపర్! నాలుగూ చేసేశావు!'),te()?'te':'en')}
const _gb=goBack;goBack=function(){free();return _gb.apply(this,arguments)};
window.YDBrush={SEC,get:()=>B};
})();
