/* 🏠 Home Game "lad" – loaded on demand by home.js (needs home/hg.js first). */
/* 🌉 Bridge Paths: every animal at the top slides down its own road. Whenever a road meets a bridge, you MUST cross the bridge to the
   next road, then keep going down. At the bottom each road ends at a treat.
   Ditya (3 roads, 2–3 bridges): which treat does the animal get? and who gets this treat? (go UP from the treat – it works too!).
   The choices are read out.
   Yuvaan (4 roads, 4–7 bridges): who gets this treat? (trap: the animal straight above it), which ONE new bridge (A, B or C) takes
   the animal to the treat? and which ONE bridge to take away so the animal gets the treat? Every answer is traced on the ladder,
   and the other two choices are traced too in the explanation.
   After the answer the path is drawn in yellow. */
const HG_LDA=[['🐰','bunny','కుందేలు','కుందేలుకు'],['🐶','puppy','కుక్కపిల్ల','కుక్కపిల్లకు'],['🐱','kitten','పిల్లి','పిల్లికి'],['🐵','monkey','కోతి','కోతికి'],['🐼','panda','పాండా','పాండాకు'],['🐭','mouse','ఎలుక','ఎలుకకు']];
const HG_LDT=[['🥕','carrot','క్యారెట్'],['🦴','bone','ఎముక'],['🐟','fish','చేప'],['🍌','banana','అరటిపండు'],['🍎','apple','ఆపిల్'],['🌽','corn cob','మొక్కజొన్న కంకి']];
const HG_LDK=['#E53935','#1E88E5','#43A047'];
const hgLdAn=a=>hgT('the '+a[1],a[2]),hgLdTr=t=>hgT('the '+t[1],t[2]);
const hgLdCap=s=>LLANG==='te'?s:s[0].toUpperCase()+s.slice(1);
const hgLdFar=(a,b)=>a.j!==b.j||Math.abs(a.s-b.s)>=2;   // two lettered bridges never sit on top of each other
const hgLdBr=n=>hgT(n===1?'1 bridge':n+' bridges',n===1?'1 వంతెన':n+' వంతెనలు');
/* follow a road down (up=1: from the bottom upwards) through the bridges; returns the end road and the turns taken (+1 right, -1 left) */
function hgLdRun(L,s,up){const R=L.r.slice().sort((a,b)=>up?b.s-a.s:a.s-b.s),t=[];let p=s;
 R.forEach(b=>{if(b.j===p){p++;t.push(1)}else if(b.j+1===p){p--;t.push(-1)}});return{end:p,t}}
const hgLdTurns=t=>t.map(d=>d>0?hgT('right','కుడికి'):hgT('left','ఎడమకి')).join(', ');
/* a random ladder: n roads, S slots (one bridge at most per slot), k bridges */
function hgLdMake(n,S,k){const sl=hgPick([...Array(S).keys()],k);return{n,S,r:sl.map(s=>({s,j:hgRnd(0,n-2)}))}}
function hgLadQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<400&&!Q;tries++){
  const ty=kid?(rr<.5?'where':'who'):rr<.34?'who':rr<.67?'add':'rem',n=kid?3:4,S=kid?6:10;
  const L=hgLdMake(n,S,kid?hgRnd(2,3):ty==='add'?hgRnd(4,5):ty==='rem'?hgRnd(5,6):hgRnd(5,7)),A=hgPick(HG_LDA,n),T=hgPick(HG_LDT,n);
  const end=[...Array(n).keys()].map(s=>hgLdRun(L,s).end);
  if(ty==='where'){const s=hgRnd(0,n-1),r=hgLdRun(L,s);if(!r.t.length||r.end===s)continue;
   Q={ty,L,A,T,s,path:r,opts:T.map((t,i)=>({l:hgLdCap(hgT(t[1],t[2])),ans:'t'+i})),right:'t'+r.end,
    q:hgT('Which treat for the '+A[s][0]+'?',A[s][0]+' → ఏ తినుబండారం?'),
    say:hgT('Slide down from '+hgLdAn(A[s])+'. Every time you meet a bridge, you must cross it. Which treat do you reach?',hgLdAn(A[s])+' నుంచి కిందికి జారు. వంతెన వచ్చిన ప్రతిసారీ దాన్ని దాటాలి. ఏ తినుబండారం దగ్గరికి చేరుతావు?'),
    why:hgT('Go down from '+hgLdAn(A[s])+' and cross '+hgLdBr(r.t.length)+': '+hgLdTurns(r.t)+'. '+hgLdCap(hgLdAn(A[s]))+' gets '+hgLdTr(T[r.end])+'!',hgLdAn(A[s])+' నుంచి కిందికి వెళ్తూ '+hgLdBr(r.t.length)+' దాటు: '+hgLdTurns(r.t)+'. '+A[s][3]+' '+T[r.end][2]+' వస్తుంది!'),
    dt:hgT(hgLdCap(hgLdAn(A[s]))+' gets '+hgLdTr(T[r.end]),A[s][3]+' '+T[r.end][2])}}
  else if(ty==='who'){const e=hgRnd(0,n-1),r=hgLdRun(L,e,1),s=r.end;if(r.t.length<(kid?1:2)||s===e)continue;
   const others=[...Array(n).keys()].filter(i=>i!==s),sel=kid?[...Array(n).keys()]:[s,e].concat(hgPick(others.filter(i=>i!==e),1));if(new Set(sel).size!==3)continue;
   Q={ty,L,A,T,s,e,path:hgLdRun(L,s),up:r,opts:hgPick(sel,3).map(i=>({l:hgLdCap(hgT(A[i][1],A[i][2])),ans:'a'+i})),right:'a'+s,
    q:hgT('Who gets the '+T[e][0]+'?',T[e][0]+' ఎవరికి వస్తుంది?'),
    say:hgT('Who gets '+hgLdTr(T[e])+'? Every time a road meets a bridge, it must cross it.','ఎవరికి '+T[e][2]+' వస్తుంది? దారిలో వంతెన వచ్చిన ప్రతిసారీ దాన్ని దాటాలి.'),
    why:hgT('Start at '+hgLdTr(T[e])+' and go UP, crossing every bridge: '+hgLdTurns(r.t)+'. You reach '+hgLdAn(A[s])+' – so '+hgLdAn(A[s])+' gets '+hgLdTr(T[e])+'! '+(kid?'Going up works too.':'Not '+hgLdAn(A[e])+' straight above it.'),
     T[e][2]+' నుంచి పైకి వెళ్తూ ప్రతి వంతెనా దాటు: '+hgLdTurns(r.t)+'. '+hgLdAn(A[s])+' దగ్గరికి చేరుతావు – కాబట్టి '+A[s][3]+' '+T[e][2]+' వస్తుంది! '+(kid?'పైకి వెళ్ళినా పని చేస్తుంది.':'దాని నేరుగా పైన ఉన్న '+hgLdAn(A[e])+' కాదు.')),
    dt:hgT(hgLdCap(hgLdAn(A[s]))+' gets '+hgLdTr(T[e]),A[s][3]+' '+T[e][2])}}
  else{const s=hgRnd(0,n-1),cur=end[s];let C,res;
   if(ty==='add'){const used=L.r.map(b=>b.s),free=[...Array(S).keys()].filter(x=>used.indexOf(x)<0),cand=[];
     free.forEach(x=>{for(let j=0;j<n-1;j++)cand.push({s:x,j})});
     const out=cand.map(b=>hgLdRun({r:L.r.concat([b])},s).end);
     const goal=hgPick([...new Set(out)].filter(e=>e!==cur),1)[0];if(goal==null)continue;
     const good=cand.filter((b,i)=>out[i]===goal),bad=cand.filter((b,i)=>out[i]!==goal);if(!good.length||bad.length<2)continue;
     /* the wrong choices end at two different treats, and no two choices share a slot */
     const g=hgPick(good,1)[0],b1=hgPick(bad.filter(b=>b.s!==g.s&&hgLdFar(b,g)),1)[0];if(!b1)continue;const b2=hgPick(bad.filter(b=>b.s!==g.s&&b.s!==b1.s&&hgLdFar(b,g)&&hgLdFar(b,b1)&&hgLdRun({r:L.r.concat([b])},s).end!==hgLdRun({r:L.r.concat([b1])},s).end),1)[0];if(!b2)continue;
     C=hgPick([g,b1,b2],3);res=C.map(b=>hgLdRun({r:L.r.concat([b])},s));
     const k=C.indexOf(g),o=[0,1,2].filter(i=>i!==k),nm=i=>'ABC'[i];
     Q={ty,L,A,T,s,goal,C,k,path:res[k],opts:C.map((b,i)=>({l:hgT('Bridge ','వంతెన ')+nm(i),ans:'b'+i,c:HG_LDK[i]})),right:'b'+k,
      q:hgT('Add ONE bridge: '+A[s][0]+' → '+T[goal][0],'ఒక్క వంతెన కలుపు: '+A[s][0]+' → '+T[goal][0]),
      say:hgT('Now '+hgLdAn(A[s])+' gets '+hgLdTr(T[cur])+'. Add just one new bridge – A, B or C. Which one takes '+hgLdAn(A[s])+' to '+hgLdTr(T[goal])+'?','ఇప్పుడు '+A[s][3]+' '+T[cur][2]+' వస్తుంది. ఒక్క కొత్త వంతెన కలుపు – A, B లేదా C. ఏది '+hgLdAn(A[s])+'ని '+T[goal][2]+' దగ్గరికి తీసుకెళ్తుంది?'),
      why:hgT('With bridge '+nm(k)+' '+hgLdAn(A[s])+' crosses '+hgLdTurns(res[k].t)+' and gets '+hgLdTr(T[goal])+'! With '+nm(o[0])+' it gets '+hgLdTr(T[res[o[0]].end])+', with '+nm(o[1])+' '+hgLdTr(T[res[o[1]].end])+'.',
       'వంతెన '+nm(k)+'తో '+hgLdAn(A[s])+' '+hgLdTurns(res[k].t)+' దాటి '+T[goal][2]+' దగ్గరికి చేరుతుంది! '+nm(o[0])+'తో '+T[res[o[0]].end][2]+', '+nm(o[1])+'తో '+T[res[o[1]].end][2]+'.'),
      dt:hgT('Bridge '+nm(k)+': '+hgLdAn(A[s])+' gets '+hgLdTr(T[goal]),'వంతెన '+nm(k)+': '+A[s][3]+' '+T[goal][2])}}
   else{/* rem */const out=L.r.map(b=>hgLdRun({r:L.r.filter(x=>x!==b)},s).end);
     const goal=hgPick([...new Set(out)].filter(e=>e!==cur),1)[0];if(goal==null)continue;
     const good=L.r.filter((b,i)=>out[i]===goal&&hgLdRun({r:L.r.filter(x=>x!==b)},s).t.length),bad=L.r.filter((b,i)=>out[i]!==goal);if(!good.length||bad.length<2)continue;
     const g=hgPick(good,1)[0],b1=hgPick(bad.filter(b=>hgLdFar(b,g)),1)[0];if(!b1)continue;const ok2=bad.filter(b=>b!==b1&&hgLdFar(b,g)&&hgLdFar(b,b1)),b2=hgPick(ok2.filter(b=>out[L.r.indexOf(b)]!==out[L.r.indexOf(b1)]),1)[0]||hgPick(ok2,1)[0];if(!b2)continue;
     C=hgPick([g,b1,b2],3);res=C.map(b=>hgLdRun({r:L.r.filter(x=>x!==b)},s));
     const k=C.indexOf(g),o=[0,1,2].filter(i=>i!==k),nm=i=>'ABC'[i];
     const tell=i=>res[i].end===cur?hgT('it still gets '+hgLdTr(T[cur]),'ఇంకా '+T[cur][2]+' వస్తుంది'):hgT('it gets '+hgLdTr(T[res[i].end]),T[res[i].end][2]+' వస్తుంది');
     Q={ty,L,A,T,s,goal,C,k,path:res[k],opts:C.map((b,i)=>({l:hgT('Bridge ','వంతెన ')+nm(i),ans:'b'+i,c:HG_LDK[i]})),right:'b'+k,
      q:hgT('Take away ONE bridge: '+A[s][0]+' → '+T[goal][0],'ఒక్క వంతెన తీసేయి: '+A[s][0]+' → '+T[goal][0]),
      say:hgT('Now '+hgLdAn(A[s])+' gets '+hgLdTr(T[cur])+'. Take away just one bridge – A, B or C. Which one sends '+hgLdAn(A[s])+' to '+hgLdTr(T[goal])+'?','ఇప్పుడు '+A[s][3]+' '+T[cur][2]+' వస్తుంది. ఒక్క వంతెన తీసేయి – A, B లేదా C. ఏది తీసేస్తే '+hgLdAn(A[s])+' '+T[goal][2]+' దగ్గరికి వెళ్తుంది?'),
      why:hgT('Without bridge '+nm(k)+' '+hgLdAn(A[s])+' crosses '+hgLdTurns(res[k].t)+' and gets '+hgLdTr(T[goal])+'! Without '+nm(o[0])+' '+tell(o[0])+'; without '+nm(o[1])+' '+tell(o[1])+'.',
       'వంతెన '+nm(k)+' లేకపోతే '+hgLdAn(A[s])+' '+hgLdTurns(res[k].t)+' దాటి '+T[goal][2]+' దగ్గరికి చేరుతుంది! '+nm(o[0])+' లేకపోతే '+tell(o[0])+'; '+nm(o[1])+' లేకపోతే '+tell(o[1])+'.'),
      dt:hgT('Without bridge '+nm(k)+': '+hgLdAn(A[s])+' gets '+hgLdTr(T[goal]),'వంతెన '+nm(k)+' లేకుండా: '+A[s][3]+' '+T[goal][2])}}}}
 if(!Q){HG.tm=setTimeout(hgLadQ,50);return}
 HG.items=hgPads(Q.opts,kid,0);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,ldq:Q,wait:0};document.getElementById('hgQ').textContent='🌉 '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgLadDraw(c,W,H,M){const q=HG.q;if(!q||!q.ldq)return;const Q=q.ldq,L=Q.L,n=L.n,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const bw=Math.min(W*.8,bh*1.25),X=j=>W/2+(j-(n-1)/2)*bw/(n-1)*(n===3?.8:1),yT=y0+bh*.09,yA=y0+bh*.17,yB=y0+bh*.75,yE=y0+bh*.84,
  Y=s=>yA+(s+.75)*(yB-yA)/(L.S+.5),lw=Math.max(3,M*.008),es=Math.min(bh*.12,bw/(n-1)*.55);
 /* the bridges that are there now (after the answer: with the new one / without the taken one) */
 let R=L.r.slice();if(done&&Q.ty==='add')R=R.concat([Q.C[Q.k]]);if(done&&Q.ty==='rem')R=R.filter(b=>b!==Q.C[Q.k]);
 c.lineCap='round';c.strokeStyle='#B0BEC5';c.lineWidth=lw;for(let j=0;j<n;j++){c.beginPath();c.moveTo(X(j),yA);c.lineTo(X(j),yB);c.stroke()}
 c.strokeStyle='#FFB74D';c.lineWidth=lw*1.5;R.forEach(b=>{c.beginPath();c.moveTo(X(b.j),Y(b.s));c.lineTo(X(b.j+1),Y(b.s));c.stroke()});
 /* the path after the answer: down from the animal, across every bridge */
 if(done&&Q.path){const P=R.slice().sort((a,b)=>a.s-b.s);let p=Q.s,y=yA;c.strokeStyle='#FFD54F';c.lineWidth=lw*2.2;c.globalAlpha=.85;c.beginPath();c.moveTo(X(p),yA);
  P.forEach(b=>{if(b.j===p||b.j+1===p){c.lineTo(X(p),Y(b.s));p=b.j===p?p+1:p-1;c.lineTo(X(p),Y(b.s))}});c.lineTo(X(p),yB);c.stroke();c.globalAlpha=1}
 /* A, B, C: new bridges (dashed) or bridges that may be taken away */
 if(Q.C)Q.C.forEach((b,i)=>{if(done&&i!==Q.k)return;const x=(X(b.j)+X(b.j+1))/2,y=Y(b.s),r=Math.min(Math.max(11,M*.03),(yB-yA)/(L.S+.5)*.95);
  if(Q.ty==='add'&&!done){c.strokeStyle=HG_LDK[i];c.lineWidth=lw*1.5;c.setLineDash([lw*2,lw*1.6]);c.beginPath();c.moveTo(X(b.j),y);c.lineTo(X(b.j+1),y);c.stroke();c.setLineDash([])}
  if(Q.ty==='rem'&&done){c.strokeStyle='#FF8A80';c.lineWidth=lw;c.setLineDash([lw*1.5,lw*1.5]);c.beginPath();c.moveTo(X(b.j),y);c.lineTo(X(b.j+1),y);c.stroke();c.setLineDash([])}
  c.fillStyle=HG_LDK[i];c.beginPath();c.arc(x,y,r,0,7);c.fill();c.lineWidth=Math.max(1.5,M*.004);c.strokeStyle='#fff';c.stroke();
  c.fillStyle='#fff';c.font=`900 ${Math.round(r*1.2)}px system-ui`;c.fillText(done&&Q.ty==='rem'?'✗':'ABC'[i],x,y+r*.06)});
 /* animals on top, treats at the bottom; the asked one gets a yellow ring */
 c.font=`${Math.round(es)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.globalAlpha=1;
 for(let j=0;j<n;j++){const ringA=(Q.ty!=='who'&&j===Q.s)||(done&&Q.ty==='who'&&j===Q.s),ringT=(Q.ty==='who'&&j===Q.e)||(Q.goal===j)||(done&&Q.ty==='where'&&j===Q.path.end);
  if(ringA){c.strokeStyle='#FFD54F';c.lineWidth=lw;c.beginPath();c.arc(X(j),yT,es*.66,0,7);c.stroke()}
  if(ringT){c.strokeStyle='#FFD54F';c.lineWidth=lw;c.beginPath();c.arc(X(j),yE,es*.66,0,7);c.stroke()}
  c.fillStyle='#fff';c.fillText(Q.A[j][0],X(j),yT);c.fillText(Q.T[j][0],X(j),yE)}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='where'?hgT('👇 Go down – cross every bridge!','👇 కిందికి వెళ్ళు – ప్రతి వంతెనా దాటు!'):Q.ty==='who'?hgT('👆 Start at the treat and go up!','👆 తినుబండారం నుంచి పైకి వెళ్ళు!')
  :Q.ty==='add'?hgT('🤔 Try each new bridge in your head','🤔 ప్రతి కొత్త వంతెనతో మనసులో వెళ్ళి చూడు'):hgT('🤔 Take each bridge away in your head','🤔 ఒక్కో వంతెన తీసేసి మనసులో వెళ్ళి చూడు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.042:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
