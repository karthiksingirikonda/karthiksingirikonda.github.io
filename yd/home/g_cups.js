/* 🏠 Home Game "cups" – loaded on demand by home.js (needs home/hg.js first). */
/* 🫗 Which Cup Fills? Water pours from the tap into the top cup. When a cup is full, the extra water runs out through its pipes – but only
   through a pipe whose tap is open (green ✓); a closed tap (red ✕) lets nothing through. Water going into two open pipes splits half and half.
   Ditya: one of three taps is closed – which cup stays empty? And: follow the open taps – which bottom cup gets water? (traps: the cup behind a
   closed tap, and a cup whose own tap is open but whose cup above gets no water). The choices are read out.
   Yuvaan (the tap fills 1 small cup a minute; a big cup ×2 holds 2 small cups): which bottom cup is full first? (a closed tap sends all the
   water the other way, a split halves it, a big cup takes twice as long), which is full last, and which cup stays empty for ever (trap: its own
   tap is open, but a tap higher up is closed). Fill times are worked out exactly: each cup starts to fill when the cup above it is full.
   Before the answer the cups are empty; after it the water stands as it is at that minute (or at the end), the right cup glows and Yuvaan
   sees each bottom cup's minutes. */
const HG_CUK=['#E53935','#1E88E5','#43A047','#FB8C00','#8E24AA','#EC407A'];
/* the cups: 0 = the top cup. "three": A, B, C right under it (Ditya). "six": A, B in the middle row, C, D under A and E, F under B. */
function hgCuTree(k){const R={p:-1,x:.5,lv:0,sz:1,open:1};
 if(k===3)return[R,{p:0,x:.2,lv:1,sd:'l',L:'A'},{p:0,x:.5,lv:1,sd:'m',L:'B'},{p:0,x:.8,lv:1,sd:'r',L:'C'}];
 return[R,{p:0,x:.28,lv:1,sd:'l',L:'A'},{p:0,x:.72,lv:1,sd:'r',L:'B'},{p:1,x:.14,lv:2,sd:'l',L:'C'},{p:1,x:.4,lv:2,sd:'r',L:'D'},{p:2,x:.6,lv:2,sd:'l',L:'E'},{p:2,x:.86,lv:2,sd:'r',L:'F'}]}
const hgCuOpenK=(N,p)=>N.filter(m=>m.p===p&&m.open).length;
/* minute each cup is full (Infinity = never) and how much water a minute runs into it once the cup above is full */
function hgCuTimes(N){const t=[],r=[];N.forEach((n,i)=>{if(n.p<0){r[i]=1;t[i]=n.sz;return}
  if(!n.open||!isFinite(t[n.p])){r[i]=0;t[i]=Infinity}else{r[i]=r[n.p]/hgCuOpenK(N,n.p);t[i]=t[n.p]+n.sz/r[i]}});return{t,r}}
function hgCuLvl(N,F,T,i){const n=N[i];if(n.p<0)return Math.min(1,T/n.sz);if(!F.r[i])return 0;return Math.max(0,Math.min(1,(T-F.t[n.p])*F.r[i]/n.sz))}
const hgCuEnd=F=>Math.max(...F.t.filter(isFinite));
const hgCuNm=(N,i,cap)=>i===0?hgT(cap?'The top cup':'the top cup','పై కప్పు'):hgT((cap?'Cup ':'cup ')+N[i].L,N[i].L+' కప్పు');
const hgCuOpt=(N,i)=>({l:N[i].L,ans:'n'+i,c:HG_CUK[(i-1)%6],i});
function hgCuSix(big){const N=hgCuTree(6);N.forEach((n,i)=>{n.sz=1;if(i)n.open=Math.random()<.68?1:0});
 if(big)hgPick([0,1,2,3,4,5,6],hgRnd(1,2)).forEach(i=>N[i].sz=2);if(!N[1].open&&!N[2].open)N[hgRnd(1,2)].open=1;return N}
/* "Cup D is full after 5 minutes, C after 7 and F gets no water." – the options from first to last */
function hgCuTimesTxt(N,F,op){const s=op.slice().sort((x,y)=>F.t[x]===F.t[y]?0:F.t[x]<F.t[y]?-1:1);
 const en=s.map((i,k)=>isFinite(F.t[i])?(k?'cup '+N[i].L+' after '+F.t[i]:'Cup '+N[i].L+' is full after '+F.t[i]+' minutes'):'cup '+N[i].L+' gets no water');
 const te=s.map((i,k)=>isFinite(F.t[i])?(k?N[i].L+' కప్పు '+F.t[i]+' నిమిషాల్లో':N[i].L+' కప్పు '+F.t[i]+' నిమిషాల్లో నిండుతుంది'):N[i].L+' కప్పుకి నీళ్ళే రావు');
 return hgT(en.slice(0,-1).join(', ')+' and '+en[en.length-1]+'.',te.join(', ')+'.')}
/* what speeds the water to cup i (fast) or slows it down */
function hgCuWhy(N,i,fast){const P=N[i].p,R=[],n=j=>N[j].L;
 if(fast){if(hgCuOpenK(N,0)===1)R.push(hgT("All the top cup's water goes to cup "+n(P)+' – its other tap is closed.','పై కప్పు నీళ్ళన్నీ '+n(P)+' కప్పుకి వెళ్తాయి – దాని రెండో కుళాయి మూసి ఉంది.'));
  if(hgCuOpenK(N,P)===1)R.push(hgT("All of cup "+n(P)+"'s water goes to cup "+n(i)+' – cup '+n(P)+"'s other tap is closed.",n(P)+' కప్పు నీళ్ళన్నీ '+n(i)+' కప్పుకి వెళ్తాయి – '+n(P)+' రెండో కుళాయి మూసి ఉంది.'))}
 else{const big=j=>hgT('Cup '+n(j)+' is a big cup – it needs 2 small cups of water.',n(j)+' పెద్ద కప్పు – దానికి 2 చిన్న కప్పుల నీళ్ళు కావాలి.');
  if(N[i].sz>1)R.push(big(i));if(N[P].sz>1)R.push(big(P));
  if(hgCuOpenK(N,P)===2)R.push(hgT('Cup '+n(P)+"'s water splits two ways, so cup "+n(i)+' gets only half.',n(P)+' కప్పు నీళ్ళు రెండు వైపులకు చీలుతాయి, అందుకే '+n(i)+' కప్పుకి సగమే వస్తుంది.'));
  if(!R.length&&hgCuOpenK(N,0)===2)R.push(hgT("The top cup's water splits two ways.",'పై కప్పు నీళ్ళు రెండు వైపులకు చీలుతాయి.'))}
 return R}
function hgCupsQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<300&&!Q;tries++){
  if(kid&&rr<.45){/* one of the three taps is closed: which cup stays empty? */
   const N=hgCuTree(3),k=hgRnd(1,3);N.forEach((n,i)=>{n.sz=1;if(i)n.open=i===k?0:1});const F=hgCuTimes(N),L=N[k].L,oth=[1,2,3].filter(i=>i!==k).map(i=>N[i].L);
   Q={ty:'empty3',N,F,a:k,T:hgCuEnd(F),right:'n'+k,opts:[1,2,3].map(i=>hgCuOpt(N,i)),noShuf:1,
    q:hgT('Which cup stays empty?','ఏ కప్పు ఖాళీగా ఉంటుంది?'),
    say:hgT('Water goes only through an open tap. Which cup stays empty?','నీళ్ళు తెరిచిన కుళాయి గుండానే వెళ్తాయి. ఏ కప్పు ఖాళీగా ఉంటుంది?'),
    why:hgT('The tap on the pipe to cup '+L+' is closed, so no water can go into cup '+L+'. Cups '+oth.join(' and ')+' have open taps – they fill up.',
     L+' కప్పుకి వెళ్ళే పైపు కుళాయి మూసి ఉంది, అందుకే '+L+' కప్పులోకి నీళ్ళు వెళ్ళవు. '+oth.join(', ')+' కప్పుల కుళాయిలు తెరిచి ఉన్నాయి – అవి నిండుతాయి.'),
    dt:hgT('Cup '+L+' stays empty',L+' కప్పు ఖాళీగా ఉంది')}}
  else if(kid){/* follow the open taps: which bottom cup gets water? */
   const N=hgCuTree(6);N.forEach(n=>n.sz=1);const X=hgRnd(1,2),Y=3-X;N[X].open=1;N[Y].open=0;
   const xc=X===1?[3,4]:[5,6],yc=Y===1?[3,4]:[5,6],a=hgPick(xc,1)[0],cl=xc.find(i=>i!==a),tr=hgPick(yc,1)[0];
   N[a].open=1;N[cl].open=0;yc.forEach(i=>N[i].open=1);const F=hgCuTimes(N),l=i=>N[i].L;
   Q={ty:'reach',N,F,a,T:hgCuEnd(F),right:'n'+a,opts:hgPick([a,cl,tr],3).map(i=>hgCuOpt(N,i)),
    q:hgT('Which bottom cup gets water?','కింద ఏ కప్పుకి నీళ్ళు వస్తాయి?'),
    say:hgT('Follow the water from the top cup, only through open taps. Which bottom cup gets water?','పై కప్పు నుంచి నీళ్ళ దారి చూడు – తెరిచిన కుళాయిల గుండానే. కింద ఏ కప్పుకి నీళ్ళు వస్తాయి?'),
    why:hgT('Follow the open taps: the top cup, then cup '+l(X)+', then cup '+l(a)+'. The tap to cup '+l(cl)+' is closed. The tap to cup '+l(Y)+' is closed too, so cup '+l(tr)+' stays empty, even though its own tap is open.',
     'తెరిచిన కుళాయిల దారి: పై కప్పు, తర్వాత '+l(X)+' కప్పు, తర్వాత '+l(a)+' కప్పు. '+l(cl)+' కప్పుకి వెళ్ళే కుళాయి మూసి ఉంది. '+l(Y)+' కప్పుకి వెళ్ళే కుళాయి కూడా మూసి ఉంది, అందుకే '+l(tr)+' కప్పు కుళాయి తెరిచి ఉన్నా అది ఖాళీగానే ఉంటుంది.'),
    dt:hgT('The water reaches cup '+l(a),l(a)+' కప్పుకి నీళ్ళు వచ్చాయి')}}
  else if(rr<.7){/* which bottom cup is full first / last? */
   const last=rr>=.4,N=hgCuSix(Math.random()<.55),F=hgCuTimes(N),B=[3,4,5,6],fin=B.filter(i=>isFinite(F.t[i]));if(fin.length<(last?3:2))continue;
   const ex=(last?Math.max:Math.min)(...fin.map(i=>F.t[i])),w=fin.filter(i=>F.t[i]===ex);if(w.length!==1)continue;const a=w[0];
   let oth=hgPick(fin.filter(i=>i!==a),2);if(oth.length<2)oth=oth.concat(hgPick(B.filter(i=>i!==a&&oth.indexOf(i)<0),2-oth.length));
   const op=[a].concat(oth);let R=hgCuWhy(N,a,!last);
   if(!last){const ru=oth.filter(i=>isFinite(F.t[i])).sort((x,y)=>F.t[x]-F.t[y])[0];if(R.length<2&&ru!=null)R=R.concat(hgCuWhy(N,ru,0))}
   if(!R.length)continue;
   Q={ty:last?'last':'first',N,F,a,T:F.t[a],right:'n'+a,opts:hgPick(op,3).map(i=>hgCuOpt(N,i)),
    q:last?hgT('Which bottom cup is full last?','కింది కప్పుల్లో చివరగా ఏది నిండుతుంది?'):hgT('Which bottom cup is full first?','కింది కప్పుల్లో ముందుగా ఏది నిండుతుంది?'),
    say:hgT('The tap fills 1 small cup a minute, and a big cup holds 2 small cups. '+(last?'Count only the cups that get water. Which bottom cup is full last?':'Which bottom cup is full first?'),
     'కుళాయి నిమిషానికి 1 చిన్న కప్పు నింపుతుంది, పెద్ద కప్పులో 2 చిన్న కప్పుల నీళ్ళు పడతాయి. '+(last?'నీళ్ళు వచ్చే కప్పులనే లెక్కపెట్టు. కింది కప్పుల్లో చివరగా ఏది నిండుతుంది?':'కింది కప్పుల్లో ముందుగా ఏది నిండుతుంది?')),
    why:hgCuTimesTxt(N,F,op)+' '+R.slice(0,2).join(' '),
    dt:last?hgT('Cup '+N[a].L+' is full last – after '+F.t[a]+' minutes',N[a].L+' చివరగా నిండింది – '+F.t[a]+' నిమిషాల్లో'):hgT('Cup '+N[a].L+' is full first – after '+F.t[a]+' minutes',N[a].L+' ముందుగా నిండింది – '+F.t[a]+' నిమిషాల్లో')}}
  else{/* which cup stays empty for ever? (its own tap is open – a tap higher up is closed) */
   const N=hgCuSix(Math.random()<.4);if(N[1].open&&N[2].open)N[hgRnd(1,2)].open=0;const P=N[1].open?2:1,O=3-P,pc=P===1?[3,4]:[5,6],oc=O===1?[3,4]:[5,6];
   const a=hgPick(pc,1)[0];N[a].open=1;if(!oc.some(i=>N[i].open))N[hgPick(oc,1)[0]].open=1;const F=hgCuTimes(N);
   const fin=[O].concat(oc).filter(i=>isFinite(F.t[i])),oth=hgPick(fin,2);if(oth.length<2)continue;const l=i=>N[i].L;
   Q={ty:'empty',N,F,a,T:hgCuEnd(F),right:'n'+a,opts:hgPick([a].concat(oth),3).map(i=>hgCuOpt(N,i)),
    q:hgT('Which cup stays empty for ever?','ఏ కప్పు ఎప్పటికీ ఖాళీగా ఉంటుంది?'),
    say:hgT('The water runs for a long, long time. Which of these cups never gets any water?','నీళ్ళు చాలా చాలా సేపు వస్తూనే ఉంటాయి. ఈ కప్పుల్లో దేనికి ఎప్పటికీ నీళ్ళు రావు?'),
    why:hgT('Cup '+l(a)+"'s own tap is open, but the tap to cup "+l(P)+' is closed – no water ever reaches cup '+l(P)+', so cup '+l(a)+' stays empty. Cups '+l(oth[0])+' and '+l(oth[1])+' get water.',
     l(a)+' కప్పు కుళాయి తెరిచే ఉంది, కానీ '+l(P)+' కప్పుకి వెళ్ళే కుళాయి మూసి ఉంది – '+l(P)+' కప్పుకి ఎప్పటికీ నీళ్ళు రావు, అందుకే '+l(a)+' కప్పు ఖాళీగానే ఉంటుంది. '+l(oth[0])+', '+l(oth[1])+' కప్పులకు నీళ్ళు వస్తాయి.'),
    dt:hgT('Cup '+l(a)+' stays empty',l(a)+' కప్పు ఖాళీగానే ఉంది')}}}
 if(!Q){HG.tm=setTimeout(hgCupsQ,50);return}
 HG.items=hgPads(Q.opts,kid,0);HG.items.forEach((it,i)=>{it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,cuq:Q,wait:0};document.getElementById('hgQ').textContent='🫗 '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>hgCuNm(Q.N,o.i,1)).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgCupsDraw(c,W,H,M){const q=HG.q;if(!q||!q.cuq)return;const Q=q.cuq,N=Q.N,F=Q.F,y0=H*.14,bh=H*.5,done=!!q.done,T=done?Q.T:0,three=N.length===4,kid=Q.kid;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(String(t),x,y)};
 const bw=Math.min(W*(kid?.13:.11),bh*.2),bhh=bh*(kid?.15:.13),bot=[.31,three?.72:.58,.85];
 const G=N.map(n=>{const w=bw*(n.sz>1?1.5:1),h=bhh*(n.sz>1?1.25:1),b=y0+bh*bot[n.lv];return{x:n.x*W,w,h,b,t:b-h}});
 /* a tap on a pipe: green ✓ open, red ✕ closed */
 const valve=(x,y,r,open)=>{c.fillStyle=open?'#2E7D32':'#C62828';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.lineWidth=Math.max(2,r*.18);c.strokeStyle='#fff';c.stroke();c.lineCap='round';c.lineWidth=Math.max(2,r*.24);c.beginPath();
  if(open){c.moveTo(x-r*.45,y);c.lineTo(x-r*.1,y+r*.38);c.lineTo(x+r*.48,y-r*.36)}else{c.moveTo(x-r*.38,y-r*.38);c.lineTo(x+r*.38,y+r*.38);c.moveTo(x+r*.38,y-r*.38);c.lineTo(x-r*.38,y+r*.38)}c.stroke();c.lineCap='butt'};
 /* the tap at the top and its stream into the top cup */
 const g0=G[0],tx=W/2,ty=y0+bh*.06;c.fillStyle='#B0BEC5';hgRR(c,tx-M*.07,ty-bh*.035,M*.1,bh*.05,M*.01);c.fill();c.fillRect(tx-M*.012,ty,M*.024,bh*.03);
 c.strokeStyle='#4FC3F7';c.lineWidth=M*.012;c.beginPath();c.moveTo(tx,ty+bh*.03);c.lineTo(tx,g0.b-g0.h*.05);c.stroke();
 /* pipes (behind the cups) */
 const V=[];N.forEach((n,i)=>{if(!i)return;const g=G[n.p],k=G[i],flow=done&&F.r[i]>0&&T>F.t[n.p];let pts;
  if(n.sd==='m')pts=[[g.x,g.b],[k.x,k.t-3]];else{const sy=g.t+g.h*.28,sx=g.x+(n.sd==='l'?-1:1)*g.w*.465;pts=[[sx,sy],[k.x,sy],[k.x,k.t-3]]}
  c.lineJoin='round';c.lineWidth=M*.018;c.strokeStyle=flow?'#4FC3F7':'#78909C';c.beginPath();pts.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
  const a=pts[pts.length-2],b=pts[pts.length-1];V.push([k.x,(a[1]+b[1])/2,n.open])});
 /* the cups */
 N.forEach((n,i)=>{const g=G[i],poly=()=>{c.beginPath();c.moveTo(g.x-g.w/2,g.t);c.lineTo(g.x+g.w/2,g.t);c.lineTo(g.x+g.w*.375,g.b);c.lineTo(g.x-g.w*.375,g.b);c.closePath()};
  const gl=done&&i===Q.a,f=hgCuLvl(N,F,T,i);poly();c.fillStyle='#ffffff1c';c.fill();
  if(f>0){c.save();poly();c.clip();c.fillStyle='#29B6F6';c.fillRect(g.x-g.w,g.b-f*g.h,g.w*2,f*g.h);c.restore()}
  poly();c.lineWidth=gl?M*.016:M*.008;c.strokeStyle=gl?'#FFD54F':i?HG_CUK[(i-1)%6]:'#ECEFF1';c.stroke();
  if(i){const fs=Math.min(g.w,g.h)*.5;c.font=`900 ${Math.round(fs)}px system-ui`;c.lineWidth=Math.max(2,fs*.16);c.strokeStyle='#000000aa';c.strokeText(n.L,g.x,g.t+g.h*.55);c.fillStyle='#fff';c.fillText(n.L,g.x,g.t+g.h*.55)}
  if(n.sz>1)txt('×2',g.x+(n.x>.5?-1:1)*g.w*.42,g.t-g.h*.16,g.h*.3,g.w*.6,'#FFD54F',900);
  if(done&&!kid&&(Q.ty==='first'||Q.ty==='last')&&n.lv===2)txt(isFinite(F.t[i])?F.t[i]+hgT(' min',' ని.'):'–',g.x,g.b+bh*.035,bh*.042,W*.2,i===Q.a?'#FFD54F':'#CFD8DC',800)});
 V.forEach(v=>valve(v[0],v[1],Math.min(M*.026,bh*.04),v[2]));
 /* bottom line: the rule before the answer, the answer after */
 const yb=y0+bh*.955;
 if(done){c.fillStyle='#FFD54F';hgFitF(c,'✅ '+Q.dt,M*.045,W*.84,800);c.fillText('✅ '+Q.dt,W/2,yb)}
 else if(kid){const fs=Math.min(M*.04,bh*.05),r=fs*.55,a=hgT('open','తెరిచి ఉంది'),b=hgT('closed','మూసి ఉంది');c.font=`800 ${Math.round(fs)}px system-ui,"Noto Sans Telugu"`;
  const wa=c.measureText(a).width,wb=c.measureText(b).width,gap=fs*1.4,tot=2*(r*2+fs*.35)+wa+wb+gap;let x=W/2-tot/2;c.textAlign='left';
  valve(x+r,yb,r,1);x+=r*2+fs*.35;c.fillStyle='#C8E6C9';c.fillText(a,x,yb);x+=wa+gap;valve(x+r,yb,r,0);x+=r*2+fs*.35;c.fillStyle='#FFCDD2';c.fillText(b,x,yb);c.textAlign='center'}
 else{const t=hgT('Tap: 1 small cup a minute · ×2 = big cup','కుళాయి: నిమిషానికి 1 చిన్న కప్పు · ×2 = పెద్ద కప్పు');c.fillStyle='#B3E5FC';hgFitF(c,t,M*.038,W*.86,800);c.fillText(t,W/2,yb)}}
