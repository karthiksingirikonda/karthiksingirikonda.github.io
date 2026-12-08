/* 🏠 Home Game "stone" – loaded on demand by home.js (needs home/hg.js first). */
/* 🪨 Last Stone: you and Teddy 🧸 take turns to pick up stones – 1 or 2 at a time (Yuvaan sometimes 1, 2 or 3). Whoever picks up the
   last stone wins. Stomp how many to take.
   Ditya: 1 or 2 stones left – take them all and win (traps: taking fewer lets Teddy win; 3 is not allowed / not there), and 4 or 5 stones
   – take so that 3 are left for Teddy (whatever Teddy takes, you take the rest). The choices are read out.
   Yuvaan: how many to take so you are sure to win (leave Teddy a multiple of 3 when you may take 1 or 2, a multiple of 4 when you may take
   1, 2 or 3 – trap: 3 when only 1 or 2 is allowed), and which pile is the best one to leave for Teddy (trap: the number that works
   for the other rule).
   Before the answer the stones stand still; after it the stones you take fade and the ones left are shown in groups. */
const hgStS=n=>hgT(n===1?'1 stone':n+' stones',n===1?'1 రాయి':n+' రాళ్ళు');
const hgStTed=()=>hgT('Teddy','టెడ్డీ');
const hgStRule=m=>m===2?hgT('Take 1 or 2','1 లేదా 2 తీసుకో'):hgT('Take 1, 2 or 3','1, 2 లేదా 3 తీసుకో');
function hgStoneQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<200&&!Q;tries++){
  if(kid&&rr<.45){/* 1 or 2 left: take them all */
   const N=hgRnd(1,2),T=hgStTed();
   const w1=N===2?hgT('If you take 1, '+T+' takes the last one.','నువ్వు 1 తీసుకుంటే, చివరి రాయి '+T+' తీసుకుంటుంది.'):hgT('There is only 1 stone – you cannot take 2 or 3.','ఒక్క రాయే ఉంది – 2 గానీ 3 గానీ తీసుకోలేవు.');
   Q={ty:'grab',N,m:2,take:N,right:String(N),opts:['1','2','3'],
    q:hgT(hgStS(N)+' left. How many will you take?',hgStS(N)+(N===1?' మిగిలింది':' మిగిలాయి')+'. నువ్వు ఎన్ని తీసుకుంటావు?'),
    say:hgT('You may take 1 or 2 stones. Whoever takes the last stone wins. There '+(N===1?'is 1 stone':'are 2 stones')+' left. How many will you take?','నువ్వు 1 లేదా 2 రాళ్ళు తీసుకోవచ్చు. చివరి రాయి తీసుకున్నవాళ్ళే గెలుస్తారు. '+hgStS(N)+(N===1?' మిగిలింది':' మిగిలాయి')+'. నువ్వు ఎన్ని తీసుకుంటావు?'),
    why:hgT('Take '+N+' – that is the last stone, so you win! '+w1+(N===2?' And 3 is not allowed.':''),N+' తీసుకో – అదే చివరి రాయి, నువ్వే గెలిచావు! '+w1+(N===2?' 3 తీసుకోవడం కుదరదు.':'')),
    dt:hgT('You take '+N+' – you win! 🏆','నువ్వు '+N+' తీసుకున్నావు – గెలిచావు! 🏆')}}
  else if(kid){/* 4 or 5: leave 3 for Teddy */
   const N=hgRnd(4,5),t=N-3,T=hgStTed();
   Q={ty:'leave',N,m:2,take:t,right:String(t),opts:['1','2','3'],
    q:hgT(hgStS(N)+'. How many will you take?',hgStS(N)+'. నువ్వు ఎన్ని తీసుకుంటావు?'),
    say:hgT('You may take 1 or 2 stones. Whoever takes the last stone wins. Trick: leave 3 stones for '+T+'. There are '+N+' stones. How many will you take?','నువ్వు 1 లేదా 2 రాళ్ళు తీసుకోవచ్చు. చివరి రాయి తీసుకున్నవాళ్ళే గెలుస్తారు. చిట్కా: టెడ్డీకి 3 రాళ్ళు వదులు. '+N+' రాళ్ళు ఉన్నాయి. నువ్వు ఎన్ని తీసుకుంటావు?'),
    why:hgT('Take '+t+' and leave 3 for '+T+'. If '+T+' takes 1, you take 2. If '+T+' takes 2, you take 1. Either way you get the last stone!',t+' తీసుకుని టెడ్డీకి 3 వదులు. '+T+' 1 తీసుకుంటే, నువ్వు 2 తీసుకో. '+T+' 2 తీసుకుంటే, నువ్వు 1 తీసుకో. ఎలాగైనా చివరి రాయి నీదే!'),
    dt:hgT('Take '+t+' – 3 left for '+T,t+' తీసుకో – '+'టెడ్డీకి 3')}}
  else if(rr<.6){/* how many to take, so you are sure to win */
   const m=Math.random()<.5?2:3,k=m+1,N=hgRnd(m===2?4:5,m===2?14:15);if(N%k===0)continue;const t=N%k,L=N-t,T=hgStTed();
   const mult=m===2?hgT('3, 6, 9, 12','3, 6, 9, 12'):hgT('4, 8, 12','4, 8, 12');
   const no3=m===2&&t!==3?hgT(' And 3 is not allowed here.',' ఇక్కడ 3 తీసుకోవడం కుదరదు.'):'';
   Q={ty:'take',N,m,take:t,right:String(t),opts:['1','2','3'],
    q:hgT(hgStS(N)+' · '+hgStRule(m)+'. Take how many to win?',hgStS(N)+' · '+hgStRule(m)+'. గెలవాలంటే ఎన్ని తీసుకోవాలి?'),
    say:hgT('There are '+N+' stones. Each turn you may take '+(m===2?'1 or 2':'1, 2 or 3')+'. Whoever takes the last stone wins. It is your turn. How many should you take, so that you are sure to win?',
     N+' రాళ్ళు ఉన్నాయి. ఒక్కో వంతులో '+(m===2?'1 లేదా 2':'1, 2 లేదా 3')+' తీసుకోవచ్చు. చివరి రాయి తీసుకున్నవాళ్ళే గెలుస్తారు. ఇప్పుడు నీ వంతు. తప్పకుండా గెలవాలంటే ఎన్ని తీసుకోవాలి?'),
    why:hgT('Take '+t+' and leave '+L+' for '+T+' – leave '+mult+'. Whatever '+T+' takes, you take the rest of '+k+', so you always get the last stone.'+no3,
     t+' తీసుకుని '+'టెడ్డీకి '+L+' వదులు – '+mult+' వదలాలి. '+T+' ఎన్ని తీసుకున్నా, మీ ఇద్దరివీ కలిపి '+k+' అయ్యేలా మిగతావి నువ్వు తీసుకో – చివరి రాయి ఎప్పుడూ నీదే.'+no3),
    dt:hgT('Take '+t+' – '+L+' left for '+T,t+' తీసుకో – '+'టెడ్డీకి '+L)}}
  else{/* which pile is best to leave for Teddy? */
   const m=Math.random()<.5?2:3,k=m+1,o=m===2?4:3,K=k*hgRnd(2,4);
   const cand=[];for(let v=K-3;v<=K+3;v++)if(v>3&&v!==K&&v%k!==0)cand.push(v);
   const trap=cand.filter(v=>v%o===0),rest=cand.filter(v=>v%o!==0&&Math.abs(v-K)<=2);if(!trap.length||!rest.length)continue;
   const t1=hgPick(trap,1)[0],t2=hgPick(rest,1)[0],T=hgStTed();
   const bad=v=>{const g=v%k;return hgT('From '+v+', '+T+' takes '+g+' and leaves you '+(v-g)+'.',v+' నుంచి '+T+' '+g+' తీసుకుని నీకు '+(v-g)+' వదులుతుంది.')};
   Q={ty:'pile',m,K,t1,t2,right:String(K),opts:[String(K),String(t1),String(t2)],
    q:hgT(hgStRule(m)+': best pile to leave for '+T+'?',hgStRule(m)+': టెడ్డీకి ఎన్ని వదలడం మంచిది?'),
    say:hgT('Each turn you may take '+(m===2?'1 or 2':'1, 2 or 3')+' stones. Whoever takes the last stone wins. How many stones is the best pile to leave for '+T+'?',
     'ఒక్కో వంతులో '+(m===2?'1 లేదా 2':'1, 2 లేదా 3')+' రాళ్ళు తీసుకోవచ్చు. చివరి రాయి తీసుకున్నవాళ్ళే గెలుస్తారు. టెడ్డీకి ఎన్ని రాళ్ళు వదలడం మంచిది?'),
    why:hgT(K+' is '+(K/k)+' groups of '+k+'. Whatever '+T+' takes, you take the rest of the group – and the last stone is yours. '+bad(t1)+' '+t1+' works only when you may take '+(o===3?'1 or 2':'1, 2 or 3')+'.',
     K+' అంటే '+k+' చొప్పున '+(K/k)+' గుంపులు. '+T+' ఎన్ని తీసుకున్నా ఆ గుంపులో మిగతావి నువ్వు తీసుకో – చివరి రాయి నీదే. '+bad(t1)+' '+t1+' అయితే '+(o===3?'1 లేదా 2':'1, 2 లేదా 3')+' తీసుకునే ఆటలో మాత్రమే పని చేస్తుంది.'),
    dt:hgT('Leave '+K+' – '+(K/k)+' groups of '+k,K+' వదులు – '+k+' చొప్పున '+(K/k)+' గుంపులు')}}}
 if(!Q){HG.tm=setTimeout(hgStoneQ,50);return}
 Q.opts=Q.opts.map(v=>({l:v,ans:v}));if(Q.ty==='pile')Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,1);
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,stq:Q,wait:0};document.getElementById('hgQ').textContent='🪨 '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgStoneDraw(c,W,H,M){const q=HG.q;if(!q||!q.stq)return;const Q=q.stq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)};
 const k=Q.m+1;
 /* the rule line and the two players */
 txt(hgStRule(Q.m)+hgT(' · last stone wins 🏆',' · చివరి రాయి గెలుపు 🏆'),W/2,y0+bh*.08,Math.min(bh*.065,M*.05),W*.86,'#FFD54F',900);
 c.font=`900 ${Math.round(Math.min(bh*.1,M*.08))}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText('🧒',W*.14,y0+bh*.2);c.fillText('🧸',W*.86,y0+bh*.2);
 txt(hgT('You','నువ్వు'),W*.14,y0+bh*.3,Math.min(bh*.05,M*.04),W*.2,'#ECEFF1',800);txt(hgStTed(),W*.86,y0+bh*.3,Math.min(bh*.05,M*.04),W*.2,'#ECEFF1',800);
 /* one stone */
 const st=(x,y,r,o)=>{o=o||{};c.globalAlpha=o.a||1;c.fillStyle='#00000055';c.beginPath();c.ellipse(x,y+r*.15,r,r*.8,0,0,7);c.fill();
  c.fillStyle=o.col||'#B0BEC5';c.beginPath();c.ellipse(x,y,r,r*.8,0,0,7);c.fill();c.lineWidth=o.glow?Math.max(3,r*.18):Math.max(1,r*.06);c.strokeStyle=o.glow?'#FFD54F':'#ECEFF1';c.stroke();
  c.fillStyle='#ffffff66';c.beginPath();c.ellipse(x-r*.35,y-r*.3,r*.25,r*.14,-.5,0,7);c.fill();c.globalAlpha=1};
 if(Q.ty==='pile'){/* the pile: a big "?" before the answer, then the stones in groups of k */
  if(!done){txt('?',W/2,y0+bh*.55,Math.min(bh*.3,M*.25),W*.3,'#ffffffcc',900)}
  else{const g=Q.K/k,r=Math.min(W*.84/(g*(k*2.2)+(g-1)*1.2),bh*.07,M*.05),gw=k*2.2*r,tw=g*gw+(g-1)*r*1.2;
   for(let i=0;i<g;i++)for(let j=0;j<k;j++)st(W/2-tw/2+i*(gw+r*1.2)+r*1.1+j*2.2*r,y0+bh*.55,r,{col:HG_COL[(i+1)%8]+'CC'})}}
 else{/* the stones in a row (two rows when many): taken ones fade after the answer, the rest are shown in groups of k */
  const N=Q.N,per=N>8?Math.ceil(N/2):N,rows=Math.ceil(N/per),r=Math.min(W*.8/(per*2.3),bh*.075,M*.055),yy=y0+bh*(rows>1?.47:.55);
  for(let i=0;i<N;i++){const row=Math.floor(i/per),col=i%per,n=Math.min(per,N-row*per),x=W/2+(col-(n-1)/2)*r*2.3,y=yy+row*r*2.4,taken=done&&i>=N-Q.take;
   const left=N-Q.take,grp=Math.floor(i/k);st(x,y,r,taken?{a:.3,glow:1}:{col:done&&Q.ty==='take'&&i<left?HG_COL[(grp+1)%8]+'CC':undefined})}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='grab'?hgT('👀 Can you take the last stone now?','👀 చివరి రాయి ఇప్పుడే తీసుకోగలవా?'):Q.ty==='leave'?hgT('👀 Leave 3 for '+hgStTed(),'👀 '+hgStTed()+'కి 3 వదులు')
  :Q.ty==='take'?hgT('🤔 What will '+hgStTed()+' do next?','🤔 తర్వాత '+hgStTed()+' ఏం చేస్తుంది?'):hgT('🤔 Think in groups of '+k,'🤔 '+k+' చొప్పున గుంపులుగా ఆలోచించు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.045:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
