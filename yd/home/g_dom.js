/* 🏠 Home Game "dom" – loaded on demand by home.js (needs home/hg.js first). */
/* 🚂 Domino Train: dominoes join only where the touching halves have the same number of dots; a domino may be turned round. Stomp A, B or C.
   Ditya: which domino can join the train? (trap: a domino with that many dots IN ALL but no half with them), and which domino has N dots in all?
   (trap: a domino with N on one half – add both halves). The choices are read out.
   Yuvaan: which domino joins the train AND makes S dots in all? (traps: one that fits but makes the wrong total, one with the right total that
   does not fit), which domino fills the gap in a line? (it must match on both sides – traps match only one side; sometimes it must be turned
   round), and which domino is missing from a set of 10? (trap: a domino that is there, only turned round).
   Before the answer the empty place shows "?"; after it the right domino moves in and glows. */
const HG_DMP=[[],[[.5,.5]],[[.27,.27],[.73,.73]],[[.25,.25],[.5,.5],[.75,.75]],[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],[[.27,.22],[.27,.5],[.27,.78],[.73,.22],[.73,.5],[.73,.78]]];
const HG_DML=['A','B','C'];
const hgDmS=d=>d[0]+hgT(' and ',', ')+d[1];          // "3 and 5" (spoken, no signs)
const hgDmSame=(a,b)=>a[0]===b[0]&&a[1]===b[1]||a[0]===b[1]&&a[1]===b[0];
const hgDmD=n=>hgT(n===1?'1 dot':n+' dots',n+' చుక్కలు');
/* a domino lying flat: halves a | b, each half a square of side s, centre (x, y) */
function hgDmDraw(c,x,y,s,d,o){o=o||{};const w=s*2,h=s;c.globalAlpha=o.a||1;
 c.fillStyle=o.ghost?'#ffffff14':'#FFFDF6';hgRR(c,x-w/2,y-h/2,w,h,s*.14);c.fill();c.lineWidth=o.glow?Math.max(3,s*.09):Math.max(1.5,s*.04);c.strokeStyle=o.glow?'#FFD54F':o.ghost?'#ffffff88':'#90A4AE';
 if(o.ghost)c.setLineDash([s*.12,s*.1]);c.stroke();c.setLineDash([]);
 if(o.ghost){c.fillStyle='#ffffffcc';c.font=`900 ${Math.round(s*.6)}px system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText('?',x,y+s*.03);c.globalAlpha=1;return}
 c.strokeStyle='#90A4AE';c.lineWidth=Math.max(1,s*.035);c.beginPath();c.moveTo(x,y-h*.4);c.lineTo(x,y+h*.4);c.stroke();
 c.fillStyle='#1F2A44';[0,1].forEach(k=>{const x0=x-w/2+k*s;HG_DMP[d[k]].forEach(p=>{c.beginPath();c.arc(x0+p[0]*s,y-h/2+p[1]*h,s*.085,0,7);c.fill()})});c.globalAlpha=1}
const hgDmFlip=d=>[d[1],d[0]];
const hgDmTot=d=>d[0]+d[1];
function hgDomQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<400&&!Q;tries++){
  if(kid&&rr<.55){/* which domino can join the train? */
   const a0=hgRnd(1,6),m=hgRnd(1,6),a=hgRnd(2,6),tr=[[a0,m],[m,a]],x=hgRnd(1,6),ok=Math.random()<.5?[a,x]:[x,a];
   const sp=[];for(let p=1;p<a;p++)if(p!==a&&a-p!==a)sp.push([p,a-p]);if(!sp.length)continue;const t1=hgPick(sp,1)[0];
   const no=[];for(let i=1;i<=6;i++)for(let j=i;j<=6;j++)if(i!==a&&j!==a&&i+j!==a)no.push([i,j]);const t2=hgPick(no,1)[0];
   if(hgDmSame(t1,t2))continue;const O=hgPick([{d:ok,ok:1},{d:t1,ty:'sum'},{d:t2}],3),w=O.findIndex(o=>o.ok),ts=O.findIndex(o=>o.ty==='sum');
   const turn=ok[1]===a&&ok[0]!==a;
   Q={ty:'join',tr,O,w,end:a,right:'o'+w,turn,
    q:hgT('Which domino can join the train?','ఏ డొమినో రైలుకి కలుస్తుంది?'),
    say:hgT('The touching halves must have the same dots. Which domino can join the train?','తగిలే సగాల్లో ఒకే అన్ని చుక్కలు ఉండాలి. ఏ డొమినో రైలుకి కలుస్తుంది?'),
    why:hgT('Domino '+HG_DML[w]+' has '+hgDmD(a)+' on one half'+(turn?' – turn it round so it touches the '+a+' at the end.':' – it fits next to the '+a+' at the end.')+' Domino '+HG_DML[ts]+' has '+hgDmD(a)+' in all, but no half with '+a+'.',
     HG_DML[w]+' డొమినో ఒక సగంలో '+hgDmD(a)+' ఉన్నాయి'+(turn?' – చివరన ఉన్న '+a+' కి తగిలేలా దాన్ని తిప్పు.':' – చివరన ఉన్న '+a+' పక్కన సరిపోతుంది.')+' '+HG_DML[ts]+' లో మొత్తం '+hgDmD(a)+' ఉన్నాయి, కానీ '+a+' చుక్కల సగం లేదు.'),
    dt:hgT(HG_DML[w]+' – a '+a+' touches the '+a,HG_DML[w]+' – '+a+' కి '+a+' తగిలింది')}}
  else if(kid){/* which domino has N dots in all? */
   const N=hgRnd(3,9),sp=[];for(let p=1;p<=6;p++)if(N-p>=1&&N-p<=6&&p<=N-p)sp.push([p,N-p]);if(!sp.length)continue;let ok=hgPick(sp,1)[0];if(Math.random()<.5)ok=hgDmFlip(ok);
   let t1;if(N<=6){const y=hgRnd(1,6);t1=[N,y]}else{const s=N+(Math.random()<.5?1:-1),q=[];for(let p=1;p<=6;p++)if(s-p>=1&&s-p<=6)q.push([p,s-p]);t1=hgPick(q,1)[0]}
   const s2=N+hgPick([-2,-1,1,2],1)[0],q2=[];for(let p=1;p<=6;p++)if(s2-p>=1&&s2-p<=6)q2.push([p,s2-p]);if(!q2.length)continue;const t2=hgPick(q2,1)[0];
   if(hgDmTot(t1)===N||hgDmTot(t2)===N||hgDmSame(t1,t2)||hgDmSame(t1,ok)||hgDmSame(t2,ok))continue;if(Math.random()<.5)t1.reverse();
   const O=hgPick([{d:ok,ok:1},{d:t1,ty:'half'},{d:t2}],3),w=O.findIndex(o=>o.ok),th=O.findIndex(o=>o.ty==='half'),T1=O[th].d;
   const half=N<=6&&(T1[0]===N||T1[1]===N);
   Q={ty:'tot',O,w,N,right:'o'+w,
    q:hgT('Which domino has '+N+' dots in all?','ఏ డొమినోలో మొత్తం '+N+' చుక్కలు ఉన్నాయి?'),
    say:hgT('Count the dots on both halves. Which domino has '+N+' dots in all?','రెండు సగాల్లోని చుక్కలూ లెక్కపెట్టు. ఏ డొమినోలో మొత్తం '+N+' చుక్కలు ఉన్నాయి?'),
    why:hgT('Domino '+HG_DML[w]+': '+hgDmS(ok)+' make '+N+'. '+(half?'Domino '+HG_DML[th]+' has '+N+' on one half, but '+hgDmS(T1)+' make '+hgDmTot(T1)+'.':'Domino '+HG_DML[th]+': '+hgDmS(T1)+' make '+hgDmTot(T1)+'.'),
     HG_DML[w]+' డొమినో: '+hgDmS(ok)+' కలిపి '+N+'. '+(half?HG_DML[th]+' లో ఒక సగంలో '+N+' ఉన్నాయి, కానీ '+hgDmS(T1)+' కలిపి '+hgDmTot(T1)+'.':HG_DML[th]+': '+hgDmS(T1)+' కలిపి '+hgDmTot(T1)+'.')),
    dt:hgT(HG_DML[w]+': '+ok[0]+' + '+ok[1]+' = '+N,HG_DML[w]+': '+ok[0]+' + '+ok[1]+' = '+N)}}
  else if(rr<.4){/* join the train AND make S dots in all */
   const v=[hgRnd(0,6)];for(let i=0;i<6;i++)v.push(hgRnd(0,6));const tr=[[v[0],v[1]],[v[1],v[2]],[v[2],v[3]]],a=v[3],T0=tr.reduce((s,d)=>s+hgDmTot(d),0);
   const b=hgRnd(0,6),ok=[a,b],S=T0+a+b;let c2=hgRnd(0,6);if(c2===b)continue;const t1=[a,c2];
   const q=[];for(let p=0;p<=6;p++){const r=a+b-p;if(r>=p&&r<=6&&p!==a&&r!==a)q.push([p,r])}if(!q.length)continue;const t2=hgPick(q,1)[0];
   if(Math.random()<.4)ok.reverse();if(Math.random()<.5)t1.reverse();if(Math.random()<.5)t2.reverse();
   const O=hgPick([{d:ok,ok:1},{d:t1,ty:'fit'},{d:t2,ty:'tot'}],3),w=O.findIndex(o=>o.ok),f=O.findIndex(o=>o.ty==='fit'),t=O.findIndex(o=>o.ty==='tot');
   Q={ty:'sum',tr,O,w,end:a,S,right:'o'+w,
    q:hgT('Which domino joins the train and makes '+hgDmD(S)+' in all?','ఏ డొమినో రైలుకి కలిసి, మొత్తం '+S+' చుక్కలు చేస్తుంది?'),
    say:hgT('The new domino must touch the end of the train, and all the dots together must make '+S+'. Which domino?','కొత్త డొమినో రైలు చివరకి తగలాలి, అన్ని చుక్కలూ కలిపి '+S+' అవ్వాలి. ఏ డొమినో?'),
    why:hgT('The train ends with a '+a+', so the new domino needs a '+a+'. The train has '+hgDmD(T0)+'; '+HG_DML[w]+' adds '+(a+b)+': '+T0+' + '+(a+b)+' = '+S+'. '+HG_DML[f]+' has a '+a+' but makes '+(T0+hgDmTot(t1))+'. '+HG_DML[t]+' makes '+S+' but has no '+a+'.',
     'రైలు చివర '+a+' ఉంది, అందుకే కొత్త డొమినోకి '+a+' కావాలి. రైలులో '+T0+' చుక్కలు; '+HG_DML[w]+' '+(a+b)+' కలుపుతుంది: '+T0+' + '+(a+b)+' = '+S+'. '+HG_DML[f]+' లో '+a+' ఉంది కానీ '+(T0+hgDmTot(t1))+' అవుతుంది. '+HG_DML[t]+' తో '+S+' అవుతుంది కానీ దానిలో '+a+' లేదు.'),
    dt:hgT(HG_DML[w]+': '+T0+' + '+(a+b)+' = '+S,HG_DML[w]+': '+T0+' + '+(a+b)+' = '+S)}}
  else if(rr<.7){/* fill the gap */
   const v=[];for(let i=0;i<5;i++)v.push(hgRnd(0,6));const line=[0,1,2,3].map(i=>[v[i],v[i+1]]),g=hgRnd(1,2),x=v[g],y=v[g+1];
   let ok=[x,y];const turn=Math.random()<.45&&x!==y;if(turn)ok=[y,x];
   const zs=[0,1,2,3,4,5,6].filter(z=>z!==y&&z!==x),z1=hgPick(zs,1)[0],z2=hgPick(zs,1)[0];let t1=[x,z1],t2=[z2,y];if(hgDmSame(t1,t2))continue;
   if(Math.random()<.5)t1.reverse();if(Math.random()<.5)t2.reverse();
   const O=hgPick([{d:ok,ok:1},{d:t1,ty:'l'},{d:t2,ty:'r'}],3),w=O.findIndex(o=>o.ok),l=O.findIndex(o=>o.ty==='l'),r=O.findIndex(o=>o.ty==='r');
   Q={ty:'gap',line,g,O,w,right:'o'+w,turn,
    q:hgT('Which domino fills the gap?','ఖాళీలో ఏ డొమినో సరిపోతుంది?'),
    say:hgT('Every touching pair must match. Which domino fills the gap?','తగిలే ప్రతి జత సరిపోవాలి. ఖాళీలో ఏ డొమినో సరిపోతుంది?'),
    why:hgT('The gap is between a '+x+' and a '+y+', so the domino needs a '+x+' and a '+y+': '+HG_DML[w]+(turn?', turned round':'')+'. '+HG_DML[l]+' has only the '+x+'; '+HG_DML[r]+' has only the '+y+'.',
     'ఖాళీ '+x+', '+y+' మధ్యలో ఉంది, అందుకే డొమినోలో '+x+', '+y+' రెండూ కావాలి: '+HG_DML[w]+(turn?' (తిప్పి పెట్టాలి)':'')+'. '+HG_DML[l]+' లో '+x+' మాత్రమే; '+HG_DML[r]+' లో '+y+' మాత్రమే.'),
    dt:hgT(HG_DML[w]+': '+x+' and '+y,HG_DML[w]+': '+x+', '+y)}}
  else{/* which domino is missing from the set? */
   const lo=hgRnd(0,1),hi=lo+3,all=[];for(let i=lo;i<=hi;i++)for(let j=i;j<=hi;j++)all.push([i,j]);
   const mi=hgRnd(0,all.length-1),miss=all[mi],has=all.filter((d,i)=>i!==mi).map(d=>Math.random()<.5?hgDmFlip(d):d.slice()),grid=hgPick(has,9);
   const nd=grid.filter(d=>d[0]!==d[1]);if(!nd.length)continue;const t1g=hgPick(nd,1)[0],t1=hgDmFlip(t1g),t2=hgPick(grid.filter(d=>d!==t1g),1)[0].slice();
   const ok=Math.random()<.5?hgDmFlip(miss):miss.slice();
   const O=hgPick([{d:ok,ok:1},{d:t1,ty:'turn',g:t1g},{d:t2}],3),w=O.findIndex(o=>o.ok),tu=O.findIndex(o=>o.ty==='turn');
   const m=miss[0],before=[];for(let i=lo;i<m;i++)before.push(i);const row=[];for(let j=m;j<miss[1];j++)row.push(j);
   const be=before.length?hgT('Every domino with '+(before.length>1?before.slice(0,-1).join(', ')+' or '+before[before.length-1]:before[0])+' is there. ',''+before.join(', ')+' ఉన్న డొమినోలన్నీ ఉన్నాయి. '):'';
   const rw=row.length?hgT('With '+m+': '+row.map(j=>m+' and '+j).join(', ')+' are there, but ',m+' తో: '+row.map(j=>m+', '+j).join('; ')+' ఉన్నాయి, కానీ '):hgT('With '+m+': ',m+' తో: ');
   Q={ty:'miss',grid,O,w,lo,hi,right:'o'+w,
    q:hgT('A set of 10: which domino is missing?','10 డొమినోల సెట్: ఏది తప్పిపోయింది?'),
    say:hgT('A full set from '+lo+' and '+lo+' to '+hi+' and '+hi+' has 10 dominoes. Only 9 are here. Which one is missing?',lo+', '+lo+' నుంచి '+hi+', '+hi+' వరకు పూర్తి సెట్‌లో 10 డొమినోలు ఉంటాయి. ఇక్కడ 9 మాత్రమే ఉన్నాయి. ఏది తప్పిపోయింది?'),
    why:hgT('Go number by number. '+be+rw+'no '+miss[0]+' and '+miss[1]+' – that is '+HG_DML[w]+'. '+HG_DML[tu]+' is '+hgDmS(t1g)+' turned round – it is already there.',
     'ఒక్కో సంఖ్యగా చూడు. '+be+rw+miss[0]+', '+miss[1]+' లేదు – అదే '+HG_DML[w]+'. '+HG_DML[tu]+' అంటే '+hgDmS(t1g)+' తిప్పి పెట్టింది – అది ఇప్పటికే ఉంది.'),
    dt:hgT(HG_DML[w]+': '+miss[0]+' and '+miss[1]+' was missing',HG_DML[w]+': '+miss[0]+', '+miss[1]+' తప్పిపోయింది')}}}
 if(!Q){HG.tm=setTimeout(hgDomQ,50);return}
 HG.items=hgPads(Q.O.map((o,i)=>({l:HG_DML[i],ans:'o'+i})),kid,1);
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,dmq:Q,wait:0};document.getElementById('hgQ').textContent='🚂 '+Q.q;
 sayFree(Q.say+(kid?' '+hgT('A, B or C?','A, B లేదా C?'):''),LLANG)}
function hgDomDraw(c,W,H,M){const q=HG.q;if(!q||!q.dmq)return;const Q=q.dmq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)};
 const ok=Q.O[Q.w].d;
 /* the answer domino turned the way it must lie in the train / line */
 const fitTrain=(end)=>ok[0]===end?ok:hgDmFlip(ok);
 /* the three choices, A B C, in a row */
 const opt=(cy,s)=>{const gap=s*.7,tw=3*2*s+2*gap;Q.O.forEach((o,i)=>{const x=W/2-tw/2+s+i*(2*s+gap);hgDmDraw(c,x,cy,s,o.d,{glow:done&&i===Q.w,a:done&&i!==Q.w?.45:1});
  txt(HG_DML[i],x,cy-s*.95,s*.5,s*1.5,HG_COL[(i+1)%8],900)})};
 if(Q.ty==='join'||Q.ty==='sum'){const k=Q.tr.length,s=Math.min(W*.86/(2*k+3.2+k*.12),bh*.2),gp=s*.06,tw=s*1.1+k*(2*s+gp)+2*s,x0=W/2-tw/2,cy=y0+bh*.2;
  c.font=`900 ${Math.round(s*.95)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.save();c.translate(x0+s*.5,cy);c.scale(-1,1);c.fillText('🚂',0,0);c.restore();
  Q.tr.forEach((d,i)=>hgDmDraw(c,x0+s*1.1+i*(2*s+gp)+s,cy,s,d));
  const xs=x0+s*1.1+k*(2*s+gp)+s;if(done)hgDmDraw(c,xs,cy,s,fitTrain(Q.end),{glow:1});else hgDmDraw(c,xs,cy,s,[0,0],{ghost:1});
  if(Q.ty==='sum')txt(hgT('🎯 '+hgDmD(Q.S)+' in all','🎯 మొత్తం '+Q.S+' చుక్కలు'),W/2,y0+bh*.4,Math.min(bh*.075,M*.055),W*.8,'#FFD54F',900);
  opt(y0+bh*.66,Math.min(W*.86/7.4,bh*.15))}
 else if(Q.ty==='tot'){txt(hgT('🎯 '+hgDmD(Q.N)+' in all','🎯 మొత్తం '+Q.N+' చుక్కలు'),W/2,y0+bh*.2,Math.min(bh*.09,M*.065),W*.8,'#FFD54F',900);opt(y0+bh*.56,Math.min(W*.86/7.4,bh*.2))}
 else if(Q.ty==='gap'){const s=Math.min(W*.86/8.5,bh*.17),gp=s*.12,tw=4*2*s+3*gp,cy=y0+bh*.22;
  Q.line.forEach((d,i)=>{const x=W/2-tw/2+s+i*(2*s+gp);if(i===Q.g){if(done)hgDmDraw(c,x,cy,s,[d[0],d[1]],{glow:1});else hgDmDraw(c,x,cy,s,[0,0],{ghost:1})}else hgDmDraw(c,x,cy,s,d)});
  opt(y0+bh*.62,Math.min(W*.86/7.4,bh*.15))}
 else{const s=Math.min(W*.86/7.2,bh*.1),gp=s*.6,rows=3,cols=3,tw=cols*2*s+(cols-1)*gp;
  Q.grid.forEach((d,i)=>{const x=W/2-tw/2+s+(i%cols)*(2*s+gp),y=y0+bh*.1+Math.floor(i/cols)*s*1.35;hgDmDraw(c,x,y,s,d,{glow:done&&Q.O.some((o,k)=>o.ty==='turn'&&o.g===d)})});
  opt(y0+bh*.7,Math.min(W*.86/7.4,bh*.13))}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='join'?hgT('👀 Look at the end of the train','👀 రైలు చివర చూడు'):Q.ty==='tot'?hgT('👀 Add both halves','👀 రెండు సగాలూ కలుపు')
  :Q.ty==='sum'?hgT('🤔 It must fit AND make the total','🤔 సరిపోవాలి, మొత్తమూ రావాలి'):Q.ty==='gap'?hgT('🤔 Match both sides – you may turn it','🤔 రెండు వైపులా సరిపోవాలి – తిప్పవచ్చు'):hgT('🤔 Go number by number','🤔 ఒక్కో సంఖ్యగా చూడు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.045:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
