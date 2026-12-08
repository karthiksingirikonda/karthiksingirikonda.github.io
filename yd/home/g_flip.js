/* 🏠 Home Game "flip" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔘 Flip the Lights: a row of lights, each with its own button under it. A button flips its OWN light AND the lights right next to it
   (a light that is on goes dark, a dark light comes on). A light at the end has only one neighbour. Stomp the answer.
   Ditya (3 or 4 lights): which ONE button lights up every light? (the button whose 2 or 3 lights are exactly the dark ones), and
   press this button – how many lights are on now? (trap: only its own light flips). The choices are read out.
   Yuvaan (5 lights): which ONE button lights up every light?, press these buttons one after another – how many lights are on now?
   (sometimes a button is pressed twice – the second press flips the same lights back, as if it was never pressed), and the fewest
   presses that light up every light (trap: counting the dark lights – but one press flips 2 or 3 lights). Every answer is checked by
   trying every set of presses; after the answer the lights show the result and the pressed buttons get a ring. */
const HG_FLC=['#E53935','#1E88E5','#43A047','#FB8C00','#8E24AA','#00ACC1'];
const hgFlEff=(n,k)=>[k-1,k,k+1].filter(i=>i>=0&&i<n);   // the lights button k flips (0-based)
const hgFlPress=(s,k)=>{const t=s.slice();hgFlEff(s.length,k).forEach(i=>t[i]=1-t[i]);return t};
const hgFlOn=s=>s.filter(v=>v).length;
const hgFlLab=v=>hgT(v===1?'1 light':v+' lights',v===1?'1 లైట్':v+' లైట్లు');
const hgFlBtn=k=>hgT('Button ','బటన్ ')+(k+1);
const hgFlJoin=a=>LLANG==='te'||a.length<2?a.join(', '):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const hgFlLights=a=>hgT((a.length===1?'light ':'lights ')+hgFlJoin(a.map(i=>i+1)),'లైట్'+(a.length===1?' ':'లు ')+hgFlJoin(a.map(i=>i+1)));
/* what one press does, in words: "Button 2 flips lights 1, 2 and 3: lights 1 and 3 come on, light 2 goes dark." */
function hgFlSays(s,k){const e=hgFlEff(s.length,k),on=e.filter(i=>!s[i]),off=e.filter(i=>s[i]),p=[];
 if(on.length)p.push(hgT(hgFlLights(on)+(on.length===1?' comes on':' come on'),hgFlLights(on)+(on.length===1?' వెలుగుతుంది':' వెలుగుతాయి')));
 if(off.length)p.push(hgT(hgFlLights(off)+(off.length===1?' goes dark':' go dark'),hgFlLights(off)+(off.length===1?' ఆరిపోతుంది':' ఆరిపోతాయి')));
 return hgT(hgFlBtn(k)+' flips '+hgFlLights(e)+': '+p.join(', '),hgFlBtn(k)+' నొక్కితే '+hgFlLights(e)+' మారుతాయి: '+p.join(', '))}
const hgFlLc=t=>LLANG==='te'?t:t[0].toLowerCase()+t.slice(1);
const hgFlNow=(c,n)=>c===n?hgT('Now all '+n+' lights are on!','ఇప్పుడు '+n+' లైట్లూ వెలుగుతున్నాయి!'):c===0?hgT('Now every light is dark.','ఇప్పుడు ఒక్క లైట్ కూడా వెలగడం లేదు.')
 :c===1?hgT('Now 1 light is on.','ఇప్పుడు 1 లైట్ వెలుగుతోంది.'):hgT('Now '+c+' lights are on.','ఇప్పుడు '+c+' లైట్లు వెలుగుతున్నాయి.');
/* the fewest presses (any order – order does not matter) that turn state s into all-on: tries every set of buttons */
function hgFlBest(s){const n=s.length;let best=null;for(let m=0;m<1<<n;m++){let t=s.slice();const P=[];for(let k=0;k<n;k++)if(m>>k&1){t=hgFlPress(t,k);P.push(k)}
  if(hgFlOn(t)===n&&(!best||P.length<best.length))best=P}return best}
function hgFlipQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 const RULE=hgT('Each button flips its own light and the lights right next to it.','ప్రతి బటన్ దాని సొంత లైట్‌నీ, దాని పక్కనే ఉన్న లైట్లనూ మారుస్తుంది.');
 for(let tries=0;tries<400&&!Q;tries++){
  const ty=kid?(rr<.5?'one':'after'):rr<.34?'one':rr<.67?'two':'few',n=kid?hgRnd(3,4):5,all=Array(n).fill(1);
  const btnOpts=(k,pref)=>{const o=[...Array(n).keys()].filter(j=>j!==k),p=pref.filter(j=>j!==k),d1=hgPick(p.length?p:o,1)[0],d2=hgPick(o.filter(j=>j!==d1),1)[0];
   return hgPick([k,d1,d2],3).map(j=>({l:hgFlBtn(j),ans:'k'+j,c:HG_FLC[j]}))};
  if(ty==='one'){const k=hgRnd(0,n-1),s=hgFlPress(all,k);
   /* trap: another button standing under a dark light */
   Q={ty,n,s,P:[k],end:all,right:'k'+k,opts:btnOpts(k,[...Array(n).keys()].filter(j=>!s[j])),
    q:hgT('Which ONE button lights up every light?','ఏ ఒక్క బటన్ అన్ని లైట్లనూ వెలిగిస్తుంది?'),
    say:RULE+' '+hgT('Press just one button. Which one lights up every light?','ఒక్క బటన్ మాత్రమే నొక్కాలి. ఏది అన్ని లైట్లనూ వెలిగిస్తుంది?'),
    why:hgT(hgFlBtn(k)+' flips '+hgFlLights(hgFlEff(n,k))+' – exactly the dark ones! ',hgFlBtn(k)+' నొక్కితే '+hgFlLights(hgFlEff(n,k))+' మారుతాయి – సరిగ్గా ఆరిపోయినవే! ')+hgFlNow(n,n),
    dt:hgT(hgFlBtn(k)+' lights them all',hgFlBtn(k)+' అన్నిటినీ వెలిగిస్తుంది')}}
  else if(ty==='after'){const s=[...Array(n)].map(()=>Math.random()<.5?1:0);if(hgFlOn(s)===n)continue;const k=hgRnd(0,n-1),e=hgFlPress(s,k),c=hgFlOn(e);
   const own=s.slice();own[k]=1-own[k];const nums=[c];[hgFlOn(own),hgFlOn(s)].forEach(v=>{if(nums.indexOf(v)<0&&nums.length<3)nums.push(v)});
   hgPick([...Array(n+1).keys()].filter(v=>nums.indexOf(v)<0),3-nums.length).forEach(v=>nums.push(v));
   Q={ty,n,s,P:[k],end:e,right:'n'+c,ask:[k],opts:hgPick(nums,3).map(v=>({l:hgFlLab(v),ans:'n'+v})),
    q:hgT('Press button '+(k+1)+'. How many lights are on?','బటన్ '+(k+1)+' నొక్కితే ఎన్ని లైట్లు వెలుగుతాయి?'),
    say:RULE+' '+hgT('Press button '+(k+1)+'. How many lights are on now?','బటన్ '+(k+1)+' నొక్కితే, ఇప్పుడు ఎన్ని లైట్లు వెలుగుతాయి?'),
    why:hgFlSays(s,k)+'. '+hgFlNow(c,n),dt:hgFlNow(c,n).replace(/[.!]$/,'')}}
  else if(ty==='two'){const s=[...Array(n)].map(()=>Math.random()<.5?1:0);if(hgFlOn(s)===n)continue;let P;
   if(Math.random()<.45){const [a,b]=hgPick([...Array(n).keys()],2);P=[a,b,a]}else P=hgPick([...Array(n).keys()],hgRnd(2,3));
   let e=s;P.forEach(k=>e=hgFlPress(e,k));const c=hgFlOn(e),twice=P.length===3&&P[0]===P[2];
   /* traps: stopping after the first press, forgetting the last press */
   const nums=[c];[hgFlOn(hgFlPress(s,P[0])),hgFlOn(P.slice(0,-1).reduce(hgFlPress,s))].forEach(v=>{if(nums.indexOf(v)<0&&nums.length<3)nums.push(v)});
   hgPick([...Array(n+1).keys()].filter(v=>nums.indexOf(v)<0),3-nums.length).forEach(v=>nums.push(v));
   const seq=P.map(k=>k+1).join(', ');
   let why;if(twice)why=hgT('Button '+(P[0]+1)+' is pressed twice – the second press flips the same lights back, as if it was never pressed. So only button '+(P[1]+1)+' counts: ','బటన్ '+(P[0]+1)+' రెండుసార్లు నొక్కాం – రెండోసారి అవే లైట్లు మళ్ళీ మారి వెనక్కి వస్తాయి, నొక్కనట్టే. కాబట్టి బటన్ '+(P[1]+1)+' మాత్రమే లెక్క: ')+hgFlLc(hgFlSays(s,P[1]))+'. '+hgFlNow(c,n);
   else{let t=s;const ws=P.map((k,i)=>{const w=hgFlSays(t,k);t=hgFlPress(t,k);return i?hgFlLc(w):w});why=ws.join(hgT('. Then ','. తర్వాత '))+'. '+hgFlNow(c,n);if(why.length>200)why=hgT('One press at a time: '+P.map(k=>'button '+(k+1)+' flips '+hgFlLights(hgFlEff(n,k))).join('; ')+'. ','ఒక్కో నొక్కుకి: '+P.map(k=>'బటన్ '+(k+1)+' నొక్కితే '+hgFlLights(hgFlEff(n,k))).join('; ')+' మారుతాయి. ')+hgFlNow(c,n)}
   Q={ty,n,s,P,end:e,twice,right:'n'+c,ask:P,opts:hgPick(nums,3).map(v=>({l:hgFlLab(v),ans:'n'+v})),
    q:hgT('Press '+seq+'. How many lights are on?',seq+' నొక్కితే ఎన్ని లైట్లు వెలుగుతాయి?'),
    say:RULE+' '+hgT('Press the buttons '+seq+', one after another. How many lights are on now?','బటన్లు '+seq+' ఒకదాని తర్వాత ఒకటి నొక్కు. ఇప్పుడు ఎన్ని లైట్లు వెలుగుతాయి?'),
    why,dt:hgFlNow(c,n).replace(/[.!]$/,'')}}
  else{/* few */const S=hgPick([...Array(n).keys()],hgRnd(2,3));let s=all;S.forEach(k=>s=hgFlPress(s,k));const B=hgFlBest(s);if(!B||B.length<2)continue;
   const m=B.length,dark=n-hgFlOn(s),nums=[m];if(dark!==m&&dark>0)nums.push(dark);
   hgPick([1,2,3,4,5].filter(v=>nums.indexOf(v)<0),3-nums.length).forEach(v=>nums.push(v));
   const lab=v=>hgT(v===1?'1 press':v+' presses',v===1?'1 సారి':v+' సార్లు');
   Q={ty,n,s,P:B,end:all,right:'n'+m,dark,opts:hgPick(nums,3).map(v=>({l:lab(v),ans:'n'+v})),
    q:hgT('Fewest presses to light every light?','అన్నీ వెలగడానికి తక్కువలో తక్కువ ఎన్ని నొక్కులు?'),
    say:RULE+' '+hgT('What is the fewest number of presses that lights up every light?','అన్ని లైట్లూ వెలగడానికి తక్కువలో తక్కువ ఎన్నిసార్లు నొక్కాలి?'),
    why:hgT('Press '+hgFlJoin(B.map(k=>'button '+(k+1)))+' – every light comes on with '+m+' presses!','బటన్ '+hgFlJoin(B.map(k=>k+1))+' నొక్కు – '+m+' సార్లు నొక్కితే అన్ని లైట్లూ వెలుగుతాయి!')+
     (dark!==m?hgT(' Counting the '+dark+' dark lights does not work – one press flips 2 or 3 lights.',' '+dark+' ఆరిన లైట్లను లెక్కపెడితే సరిపోదు – ఒక్క నొక్కు 2 లేదా 3 లైట్లను మారుస్తుంది.'):''),
    dt:hgT(m+' presses: '+hgFlJoin(B.map(k=>'button '+(k+1))),m+' సార్లు: బటన్ '+hgFlJoin(B.map(k=>k+1)))}}}
 if(!Q){HG.tm=setTimeout(hgFlipQ,50);return}
 HG.items=hgPads(Q.opts,kid,4);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,flq:Q,wait:0};document.getElementById('hgQ').textContent='🔘 '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgFlipDraw(c,W,H,M){const q=HG.q;if(!q||!q.flq)return;const Q=q.flq,n=Q.n,y0=H*.14,bh=H*.5,done=!!q.done,st=done?Q.end:Q.s;
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();
 const dx=Math.min(W*.84/n,bh*.42),X=i=>W/2+(i-(n-1)/2)*dx,r=Math.min(dx*.3,bh*.11),yN=y0+bh*.08,yL=y0+bh*.3,yB=y0+bh*.62,bs=Math.min(dx*.62,bh*.17),lw=Math.max(2,M*.005);
 /* the wire from each button up to the lights it flips (the asked buttons are bright) */
 const ask=Q.ask||[];
 for(let k=0;k<n;k++){const e=hgFlEff(n,k),hot=ask.indexOf(k)>=0&&!done;c.strokeStyle=hot?HG_FLC[k]:'#ffffff22';c.lineWidth=hot?lw*1.4:lw*.7;
  c.beginPath();e.forEach(i=>{c.moveTo(X(k),yB-bs/2);c.lineTo(X(i),yL+r*1.25)});c.stroke()}
 for(let i=0;i<n;i++){const on=!!st[i],x=X(i);
  if(on){c.save();c.shadowColor='#FFD54F';c.shadowBlur=r*1.2;c.fillStyle='#FFE082';c.beginPath();c.arc(x,yL,r,0,7);c.fill();c.restore();
   c.strokeStyle='#FFD54F';c.lineWidth=lw;for(let a=0;a<8;a++){const an=a*Math.PI/4;c.beginPath();c.moveTo(x+Math.cos(an)*r*1.2,yL+Math.sin(an)*r*1.2);c.lineTo(x+Math.cos(an)*r*1.5,yL+Math.sin(an)*r*1.5);c.stroke()}}
  else{c.fillStyle='#37474F';c.beginPath();c.arc(x,yL,r,0,7);c.fill();c.strokeStyle='#78909C';c.lineWidth=lw;c.stroke()}
  c.fillStyle='#90A4AE';c.fillRect(x-r*.35,yL+r*.9,r*.7,r*.35);
  c.fillStyle='#ffffffaa';hgFitF(c,String(i+1),r*.8,dx*.8,800);c.fillText(String(i+1),x,yN);
  /* the button */
  const pr=done&&Q.P.indexOf(i)>=0;c.fillStyle=HG_FLC[i];hgRR(c,x-bs/2,yB-bs/2,bs,bs,bs*.22);c.fill();c.lineWidth=lw;c.strokeStyle=pr?'#FFD54F':'#ffffffcc';c.stroke();
  if(pr){c.lineWidth=lw*1.6;c.strokeStyle='#FFD54F';c.beginPath();c.arc(x,yB,bs*.82,0,7);c.stroke()}
  c.fillStyle='#fff';hgFitF(c,String(i+1),bs*.6,bs*.8,900);c.fillText(String(i+1),x,yB+bs*.03)}
 /* the order of the presses (Yuvaan's button list) under the buttons */
 if(Q.ty==='two'){const seq=Q.P.map(k=>k+1).join(' → ');c.fillStyle='#ffffffcc';hgFitF(c,'👆 '+seq,M*.04,W*.8,800);c.fillText('👆 '+seq,W/2,y0+bh*.79)}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='one'?hgT('🤔 Which button flips just the dark lights?','🤔 ఏ బటన్ ఆరిన లైట్లనే మారుస్తుంది?'):Q.ty==='few'?hgT('🤔 Every press flips 2 or 3 lights','🤔 ప్రతి నొక్కు 2 లేదా 3 లైట్లను మారుస్తుంది')
  :hgT('💡 A button flips its light AND the next ones','💡 బటన్ తన లైట్‌నీ, పక్క లైట్లనూ మారుస్తుంది');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.04:M*.036,W*.84,800);c.fillText(tt,W/2,y0+bh*.92)}
