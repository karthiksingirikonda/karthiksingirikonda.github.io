/* 🏠 Home Game "race" – loaded on demand by home.js (needs home/hg.js first). */
/* 🏁 Animal Race: animals race along a track of squares to the flag; every turn each one moves its own number of squares. Stomp the answer.
   Ditya: three animals, each with its step (+1, +2, +3) and its start – who reaches the flag first? (trap: the one nearest the flag
   or the fastest one is not always first), and a frog that jumps the same number of squares every hop – how many hops to the flag?
   (trap: counting squares instead of hops). The choices are read out.
   Yuvaan: three animals with head starts and steps – who wins? (squares left ÷ step, rounded up; trap: the fastest or the nearest),
   a fast animal behind a slow one – after how many turns are they level? (gap ÷ how much closer each turn; trap: gap ÷ the fast step),
   and after some turns – how many squares ahead is the fast one? (trap: forgetting the head start).
   Before the answer the animals stand at the start; after it they move to where the answer puts them. */
const HG_RCA=[['🐰','rabbit','కుందేలు'],['🐢','tortoise','తాబేలు'],['🐸','frog','కప్ప'],['🐌','snail','నత్త'],['🐿️','squirrel','ఉడుత'],['🦆','duck','బాతు'],['🐘','elephant','ఏనుగు'],['🐕','dog','కుక్క']];
/* animals that really hop, for the "how many hops" question */
const HG_RCJ=[['🐸','frog','కప్ప'],['🐰','rabbit','కుందేలు'],['🦘','kangaroo','కంగారూ']];
const hgRcCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const hgRcT=n=>hgT(n===1?'1 turn':n+' turns',n===1?'1 వంతు':n+' వంతులు');
const hgRcIn=n=>hgT(n===1?'in 1 turn':'in '+n+' turns',n===1?'1 వంతులో':n+' వంతుల్లో');
const hgRcS=n=>hgT(n===1?'1 square':n+' squares',n===1?'1 గడి':n+' గడులు');
const hgRcH=n=>hgT(n===1?'1 hop':n+' hops',n===1?'1 గెంతు':n+' గెంతులు');
function hgRcOpts(r,tr){const o=[r];tr.forEach(t=>{if(o.length<3&&t>=1&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgRaceQ(){if(!HG)return;const kid=HG.kid,r=Math.random();let Q=null;
 const an=a=>hgT(a[1],a[2]),AN=a=>hgT(hgRcCap(a[1]),a[2]);
 for(let tries=0;tries<400&&!Q;tries++){
  if(kid&&r<.5||!kid&&r<.4){/* who reaches the flag first? */
   const A=hgPick(HG_RCA,3),L=kid?hgRnd(6,9):hgRnd(12,18),v=[0,1,2].map(()=>kid?hgRnd(1,3):hgRnd(2,5)),s=[0,1,2].map(()=>kid?hgRnd(0,3):hgRnd(0,7));
   const t=[0,1,2].map(i=>Math.ceil((L-s[i])/v[i])),mn=Math.min(...t);if(mn<2||t.filter(x=>x===mn).length!==1||Math.max(...t)>(kid?5:6))continue;
   const w=t.indexOf(mn),near=s[w]===Math.max(...s)&&s.filter(x=>x===s[w]).length===1,fast=v[w]===Math.max(...v)&&v.filter(x=>x===v[w]).length===1;if(near&&fast)continue;
   if(new Set(A.map(a=>a[1])).size<3)continue;const o=[0,1,2].filter(i=>i!==w);
   const why=kid?hgT('The '+A[w][1]+' gets to the flag '+hgRcIn(mn)+'. The '+A[o[0]][1]+' needs '+hgRcT(t[o[0]])+' and the '+A[o[1]][1]+' needs '+hgRcT(t[o[1]])+'.',
     A[w][2]+' '+hgRcIn(mn)+' జెండా చేరుతుంది. '+o.map(i=>A[i][2]+'కి '+hgRcT(t[i])).join(', ')+' కావాలి.')
    :hgT('Turns to the flag – '+[0,1,2].map(i=>A[i][1]+': '+(L-s[i])+' squares, '+v[i]+' a turn = '+hgRcT(t[i])).join('; ')+'. The '+A[w][1]+' wins!',
     'జెండాకు వంతులు – '+[0,1,2].map(i=>A[i][2]+': '+(L-s[i])+' గడులు, వంతుకు '+v[i]+' = '+hgRcT(t[i])).join('; ')+'. '+A[w][2]+' గెలుస్తుంది!');
   Q={ty:kid?'first':'win',A,L,v,s,t,w,T:mn,right:'a'+w,opts:A.map((a,i)=>({l:AN(a),ans:'a'+i})),noShuf:1,
    q:hgT('Who reaches the flag first?','జెండాను ముందు ఎవరు చేరుతారు?'),
    say:hgT('Each turn, every animal moves its own number of squares. Who reaches the flag first?','ప్రతి వంతులో ప్రతి జంతువూ తన సంఖ్య అన్ని గడులు ముందుకు వెళ్తుంది. జెండాను ముందు ఎవరు చేరుతారు?'),
    why,dt:hgT('The '+A[w][1]+' wins '+hgRcIn(mn),A[w][2]+' '+hgRcIn(mn)+' గెలుస్తుంది')}}
  else if(kid){/* how many hops? */
   const A=[hgPick(HG_RCJ,1)[0]],v=hgRnd(2,3),n=hgRnd(2,v===3?3:4),s=hgRnd(0,2),L=s+v*n;if(L>10)continue;
   const seq=[...Array(n).keys()].map(k=>s+v*(k+1));
   Q={ty:'hops',A,L,v:[v],s:[s],n,right:String(n),opts:hgRcOpts(n,[L-s,n+1,n-1,L]),
    q:hgT('How many hops to the flag?','జెండా చేరడానికి ఎన్ని గెంతులు?'),
    say:hgT('The '+A[0][1]+' jumps '+v+' squares in every hop. How many hops to reach the flag?',A[0][2]+' ప్రతి గెంతులో '+v+' గడులు దూకుతుంది. జెండా చేరడానికి ఎన్ని గెంతులు?'),
    why:hgT((s?'From square '+s+' the ':'From the start the ')+A[0][1]+' hops to '+seq.join(', ')+' – '+hgRcH(n)+' to the flag!',(s?'గడి '+s+' నుంచి ':'మొదటి గీత నుంచి ')+A[0][2]+' '+seq.join(', ')+' కి గెంతుతుంది – జెండా చేరడానికి '+hgRcH(n)+'!'),
    dt:hgRcH(n)+' – '+seq.join(', ')}}
  else if(r<.7){/* level after how many turns? */
   const A=hgPick(HG_RCA,2),b=hgRnd(1,3),a=b+hgRnd(1,3),d=a-b,ans=hgRnd(2,6),g=d*ans,L=a*ans+hgRnd(1,3);if(L>18||g>12)continue;
   const tr=[Math.ceil(g/a),Math.round(g/b),ans+1,ans-1,g];
   Q={ty:'catch',A,L,v:[a,b],s:[0,g],d,g,ans,T:ans,right:String(ans),opts:hgRcOpts(ans,tr),
    q:hgT('After how many turns are they level?','ఎన్ని వంతుల తర్వాత రెండూ ఒకే గడిలో ఉంటాయి?'),
    say:hgT('The '+A[1][1]+' starts '+g+' squares ahead. Each turn the '+A[0][1]+' moves '+hgRcS(a)+' and the '+A[1][1]+' moves '+hgRcS(b)+'. After how many turns are they on the same square?',
     A[1][2]+' '+g+' గడులు ముందు నుంచి మొదలవుతుంది. ప్రతి వంతులో '+A[0][2]+' '+hgRcS(a)+', '+A[1][2]+' '+hgRcS(b)+' వెళ్తాయి. ఎన్ని వంతుల తర్వాత రెండూ ఒకే గడిలో ఉంటాయి?'),
    why:hgT('Each turn the '+A[0][1]+' gets '+a+' − '+b+' = '+hgRcS(d)+' closer. The gap is '+g+', so '+g+' ÷ '+d+' = '+hgRcT(ans)+'.',
     'ప్రతి వంతులో '+A[0][2]+' '+a+' − '+b+' = '+hgRcS(d)+' దగ్గరవుతుంది. తేడా '+g+' గడులు, అందుకే '+g+' ÷ '+d+' = '+hgRcT(ans)+'.'),
    dt:hgT('Level '+hgRcIn(ans)+', on square '+a*ans,hgRcIn(ans)+' గడి '+a*ans+' దగ్గర కలుస్తాయి')}}
  else{/* how many squares ahead after N turns? */
   const A=hgPick(HG_RCA,2),a=hgRnd(3,5),b=hgRnd(1,2),h=hgRnd(2,8),N=hgRnd(3,5),gain=(a-b)*N,diff=gain-h,L=a*N+hgRnd(1,3);if(diff<1||diff>12||L>18)continue;
   Q={ty:'ahead',A,L,v:[a,b],s:[0,h],N,h,gain,diff,T:N,right:String(diff),opts:hgRcOpts(diff,[gain,gain+h,diff+b]),
    q:hgT('After '+hgRcT(N)+', how many squares ahead is the '+A[0][1]+'?',N+' వంతుల తర్వాత '+A[0][2]+' ఎన్ని గడులు ముందు ఉంటుంది?'),
    say:hgT('The '+A[1][1]+' starts '+h+' squares ahead. Each turn the '+A[0][1]+' moves '+hgRcS(a)+' and the '+A[1][1]+' moves '+hgRcS(b)+'. After '+hgRcT(N)+', how many squares ahead is the '+A[0][1]+'?',
     A[1][2]+' '+h+' గడులు ముందు నుంచి మొదలవుతుంది. ప్రతి వంతులో '+A[0][2]+' '+hgRcS(a)+', '+A[1][2]+' '+hgRcS(b)+' వెళ్తాయి. '+N+' వంతుల తర్వాత '+A[0][2]+' ఎన్ని గడులు ముందు ఉంటుంది?'),
    why:hgT('In '+hgRcT(N)+' the '+A[0][1]+' moves '+a*N+' and the '+A[1][1]+' '+b*N+' – the '+A[0][1]+' gains '+gain+'. Take away the '+A[1][1]+'\'s '+h+'-square start: '+gain+' − '+h+' = '+hgRcS(diff)+' ahead.',
     N+' వంతుల్లో '+A[0][2]+' '+a*N+', '+A[1][2]+' '+b*N+' గడులు వెళ్తాయి – '+A[0][2]+' '+gain+' గడులు ముందుకు వస్తుంది. '+A[1][2]+' ముందు ఉన్న '+h+' గడులు తీసేయి: '+gain+' − '+h+' = '+hgRcS(diff)+' ముందు.'),
    dt:hgT(hgRcS(diff)+' ahead',hgRcS(diff)+' ముందు')}}}
 if(!Q){HG.tm=setTimeout(hgRaceQ,50);return}
 if(!Q.noShuf)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,3);
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,rcq:Q,wait:0};document.getElementById('hgQ').textContent='🏁 '+Q.q;
 sayFree(Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
function hgRaceDraw(c,W,H,M){const q=HG.q;if(!q||!q.rcq)return;const Q=q.rcq,y0=H*.14,bh=H*.5,done=!!q.done,n=Q.A.length;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)},
  tx0=W*.07,tx1=W*.93,cw=(tx1-tx0)/(Q.L+1),X=k=>tx0+(k+.5)*cw,lh=Math.min(bh*.84/n,bh*.3),top=y0+bh*.04+(bh*.84-lh*n)/2,
  em=(e,x,y,sz,a)=>{c.globalAlpha=a||1;c.save();c.translate(x,y);c.scale(-1,1);c.font=`900 ${Math.round(sz)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(e,0,0);c.restore();c.globalAlpha=1};
 /* where each animal stands now: at the start before the answer, after T turns once it is answered */
 const pos=i=>{if(!done)return Q.s[i];if(Q.ty==='hops')return Q.L;return Math.min(Q.L,Q.s[i]+Q.v[i]*Q.T)};
 for(let i=0;i<n;i++){const ly=top+i*lh,ty=ly+lh*.64,ch=Math.min(cw*1.05,lh*.42),es=Math.min(lh*.4,Math.max(cw*1.5,M*.04));
  for(let k=0;k<=Q.L;k++){c.fillStyle=k===0?'#A5D6A7':k===Q.L?'#FFF59D':k%2?'#ECEFF1':'#CFD8DC';c.fillRect(X(k)-cw/2+.5,ty-ch/2,cw-1,ch);
   if(Q.kid||k%5===0)txt(String(k),X(k),ty+ch*.3,Math.min(ch*.34,cw*.62),cw*.9,'#455A64',800)}
  c.font=`900 ${Math.round(ch*.75)}px system-ui,"Noto Color Emoji"`;c.fillText('🏁',X(Q.L),ty-ch*.9);
  /* the step for every turn, above the lane on the left */
  c.textAlign='left';txt((Q.ty==='hops'?hgT('+'+Q.v[i]+' every hop','ప్రతి గెంతుకు +'+Q.v[i]):hgT('+'+Q.v[i]+' every turn','ప్రతి వంతుకు +'+Q.v[i])),tx0,ly+lh*.14,Math.min(lh*.2,M*.04),W*.5,'#B3E5FC',800);c.textAlign='center';
  const p=pos(i),s0=Q.s[i];
  if(done&&p!==s0){em(Q.A[i][0],X(s0),ty-ch*.12,es*.8,.3);
   /* hops: arcs from square to square; else one long arrow */
   c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.005);const step=Q.v[i],to=Q.ty==='hops'?Q.L:p;
   for(let k=s0;k<to;k+=step){const e=Math.min(to,k+step);c.beginPath();c.moveTo(X(k),ty-ch*.55);c.quadraticCurveTo((X(k)+X(e))/2,ty-ch*1.6,X(e),ty-ch*.55);c.stroke()}}
  if(done&&(Q.ty==='first'||Q.ty==='win')&&i===Q.w||done&&Q.ty==='catch'){c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.006);c.beginPath();c.arc(X(p),ty-ch*.12,es*.62,0,7);c.stroke()}
  em(Q.A[i][0],X(p),ty-ch*.12,es)}
 if(done&&Q.ty==='ahead'){const a=pos(0),b=pos(1),yy=top+lh*1.02;c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.006);c.beginPath();c.moveTo(X(b),yy);c.lineTo(X(a),yy);c.stroke();
  txt('+'+Q.diff,(X(a)+X(b))/2,yy-Math.min(lh*.1,M*.03),Math.min(lh*.2,M*.045),W*.3,'#FFD54F',900)}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='first'?hgT('👀 Count the turns for every animal','👀 ప్రతి జంతువుకి వంతులు లెక్కపెట్టు'):Q.ty==='hops'?hgT('👀 Jump along the squares','👀 గడుల మీద గెంతుతూ లెక్కపెట్టు')
  :Q.ty==='win'?hgT('🤔 Squares left ÷ squares a turn','🤔 మిగిలిన గడులు ÷ వంతుకు గడులు'):Q.ty==='catch'?hgT('🤔 How much closer every turn?','🤔 ప్రతి వంతులో ఎంత దగ్గర?'):hgT('🤔 Don\'t forget the head start!','🤔 ముందు ఉన్న గడులు మర్చిపోకు!');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.045:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
