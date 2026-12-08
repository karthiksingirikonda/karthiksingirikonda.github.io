/* 🏠 Home Game "turn" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔄 Turn It!: turn a picture in your head. Stomp the answer.
   Ditya: which of A, B, C is the same picture, only turned? (traps: one square moved, one square too many), and a big arrow does a
   half turn or a quarter turn the clock way – where does it point now? (traps: it did not turn, it turned the other way). The choices are read out.
   Yuvaan: same picture only turned – NOT flipped (both traps are mirror pictures), a quarter turn the clock way (traps: the other way, flipped),
   3 quarter turns the clock way = 1 quarter turn back (traps: 1 turn, 2 turns), and a robot seen from above turns right and left
   (trap: the robot's right is not your right when it faces down). After the answer the picture turns slowly into place. */
const HG_TNC=['#FFD54F','#4DD0E1','#F48FB1','#AED581','#FF8A65'];
const HG_TND=[['up','పైకి','↑'],['right','కుడి వైపు','→'],['down','కిందికి','↓'],['left','ఎడమ వైపు','←']];
const hgTnR=g=>g.map((r,i)=>r.map((v,j)=>g[g.length-1-j][i])),hgTnRk=(g,k)=>{for(let i=0;i<((k%4)+4)%4;i++)g=hgTnR(g);return g},hgTnF=g=>g.map(r=>r.slice().reverse()),hgTnK=g=>JSON.stringify(g);
const hgTnAll=g=>[0,1,2,3].map(k=>hgTnK(hgTnRk(g,k)));
/* a joined-up shape of n squares in a 3 × 3 grid; cols colours (1 = one colour) */
function hgTnShape(n,cols){const g=[[0,0,0],[0,0,0],[0,0,0]],on=[[hgRnd(0,2),hgRnd(0,2)]];
 while(on.length<n){const[a,b]=on[hgRnd(0,on.length-1)],[da,db]=hgPick([[0,1],[1,0],[0,-1],[-1,0]],1)[0],p=[a+da,b+db];if(p[0]<0||p[0]>2||p[1]<0||p[1]>2||on.some(x=>x[0]===p[0]&&x[1]===p[1]))continue;on.push(p)}
 const c1=hgRnd(1,HG_TNC.length);let c2=c1;while(cols>1&&c2===c1)c2=hgRnd(1,HG_TNC.length);
 on.forEach((p,i)=>{g[p[0]][p[1]]=cols>1&&(i===1||(i>1&&Math.random()<.4))?c2:c1});return g}
function hgTnMove(g){const f=[],e=[];g.forEach((r,i)=>r.forEach((v,j)=>(v?f:e).push([i,j])));const a=f[hgRnd(0,f.length-1)],b=e[hgRnd(0,e.length-1)],o=g.map(r=>r.slice());o[b[0]][b[1]]=o[a[0]][a[1]];o[a[0]][a[1]]=0;return o}
function hgTnAdd(g){const e=[];g.forEach((r,i)=>r.forEach((v,j)=>{if(!v&&[[0,1],[1,0],[0,-1],[-1,0]].some(([a,b])=>g[i+a]&&g[i+a][j+b]))e.push([i,j])}));const p=e[hgRnd(0,e.length-1)],o=g.map(r=>r.slice());
 o[p[0]][p[1]]=g.flat().find(v=>v);return o}
const hgTnWay=k=>[hgT('no turn','తిరగలేదు'),hgT('a quarter turn the clock way','గడియారం దిశలో పావు తిరుగుడు'),hgT('a half turn','సగం తిరుగుడు'),hgT('a quarter turn the other way','వ్యతిరేక దిశలో పావు తిరుగుడు')][k];
function hgTurnQ(){if(!HG)return;const kid=HG.kid,r=Math.random(),L=['A','B','C'];let Q;
 const dn=d=>hgT(HG_TND[d][0],HG_TND[d][1]),dpad=d=>({l:HG_TND[d][2]+' '+hgT(hgTnCap(HG_TND[d][0]),HG_TND[d][1]),ans:String(d)});
 const ty=kid?(r<.55?'same':'way'):(r<.3?'same':r<.55?'cw':r<.75?'three':'dir');
 if(ty==='way'||ty==='dir'){
  if(ty==='way'){const d0=hgRnd(0,3),t=Math.random()<.5?2:1,R=(d0+t)%4,tr=[d0,t===2?(d0+1)%4:(d0+3)%4];
   Q={ty,d0,turns:[t],R,right:String(R),opts:hgPick([R].concat(tr),3).map(dpad),
    q:t===2?hgT('Half turn! Where does the arrow point now?','సగం తిరుగుడు! బాణం ఇప్పుడు ఎటు చూపిస్తుంది?'):hgT('Quarter turn, the clock way! Where does it point now?','గడియారం ముల్లులా పావు తిరుగుడు! ఇప్పుడు ఎటు చూపిస్తుంది?'),
    say:hgT('The arrow points '+dn(d0)+'. It does '+(t===2?'a half turn':'a quarter turn, the way a clock hand goes')+'. Where does it point now?','బాణం '+dn(d0)+' చూపిస్తోంది. అది '+(t===2?'సగం తిరుగుడు':'గడియారం ముల్లులా పావు తిరుగుడు')+' తిరుగుతుంది. ఇప్పుడు ఎటు చూపిస్తుంది?'),
    why:t===2?hgT('The arrow pointed '+dn(d0)+'. A half turn goes all the way round to the other side, so now it points '+dn(R)+'!','బాణం '+dn(d0)+' చూపించింది. సగం తిరుగుడు అంటే అవతలి వైపుకు, అందుకే ఇప్పుడు '+dn(R)+' చూపిస్తుంది!')
     :hgT('Like the clock hand going from 12 to 3: a quarter turn the clock way. It pointed '+dn(d0)+', now it points '+dn(R)+'!','గడియారం ముల్లు 12 నుంచి 3కి వెళ్ళినట్టు: గడియారం దిశలో పావు తిరుగుడు. ముందు '+dn(d0)+' చూపించింది, ఇప్పుడు '+dn(R)+' చూపిస్తుంది!'),
    dt:HG_TND[R][2]+' '+dn(R)}}
  else{let tu,R,tr,d0;
   for(let a=0;a<200;a++){d0=hgRnd(0,3);tu=[...Array(hgRnd(2,3))].map(()=>Math.random()<.55?1:3);R=(d0+tu.reduce((x,y)=>x+y,0))%4;
    const skip=(d0+tu.slice(0,-1).reduce((x,y)=>x+y,0))%4,scr=tu[tu.length-1]===1?1:3;tr=[...new Set([scr,skip,(R+2)%4])].filter(x=>x!==R);
    if(tr.length>=2&&tr[0]===scr)break}
   let d=d0;const st=tu.map(t=>{d=(d+t)%4;return hgT((t===1?'Turn right':'Turn left')+': now '+dn(d)+'.',(t===1?'కుడికి తిరిగితే':'ఎడమకు తిరిగితే')+': ఇప్పుడు '+dn(d)+'.')});
   const t2=tr.slice(0,2);
   Q={ty,d0,turns:tu,R,right:String(R),opts:hgPick([R].concat(t2),3).map(dpad),q:hgT('Which way does the robot face at the end?','చివరికి రోబో ఎటు వైపు చూస్తుంది?'),
    say:hgT('Seen from above, the robot faces '+dn(d0)+'. It turns '+tu.map(t=>t===1?'right':'left').join(', then ')+'. Which way does it face at the end?','పై నుంచి చూస్తే రోబో '+dn(d0)+' చూస్తోంది. అది '+tu.map(t=>t===1?'కుడికి':'ఎడమకు').join(', తర్వాత ')+' తిరుగుతుంది. చివరికి ఎటు వైపు చూస్తుంది?'),
    why:hgT('Turning right is a quarter turn the clock way, from the robot\'s own side. Start: '+dn(d0)+'. '+st.join(' ')+' Your right and the robot\'s right are the same only when it faces up!','కుడికి తిరగడం అంటే రోబో వైపు నుంచి గడియారం దిశలో పావు తిరుగుడు. మొదట: '+dn(d0)+'. '+st.join(' ')+' రోబో పైకి చూస్తున్నప్పుడే నీ కుడి, రోబో కుడి ఒకటే!'),
    dt:HG_TND[R][2]+' '+dn(R)}}}
 else{let g,k,o,why,q,say;
  for(let a=0;a<400;a++){
   if(ty==='same'&&kid){g=hgTnShape(hgRnd(3,4),1);k=hgRnd(1,3);const R=hgTnRk(g,k),all=hgTnAll(g).concat(hgTnAll(hgTnF(g))),M1=hgTnMove(R),M2=hgTnAdd(R);
    if(hgTnK(R)===hgTnK(g)||all.indexOf(hgTnK(M1))>=0)continue;o=[{g:R,k:'r'},{g:M1,k:'m'},{g:M2,k:'a'}];break}
   g=hgTnShape(5,2);const rots=hgTnAll(g);if(new Set(rots).size<4)continue;
   if(ty==='same'){k=hgRnd(1,3);const k2=hgRnd(0,3),k3=(k2+hgRnd(1,3))%4,F1=hgTnF(hgTnRk(g,k2)),F2=hgTnF(hgTnRk(g,k3));
    if(rots.indexOf(hgTnK(F1))>=0)continue;o=[{g:hgTnRk(g,k),k:'r'},{g:F1,k:'f'},{g:F2,k:'g'}];break}
   if(ty==='cw'){k=1;const F=hgTnF(hgTnR(g));if(rots.indexOf(hgTnK(F))>=0)continue;o=[{g:hgTnR(g),k:'r'},{g:hgTnRk(g,3),k:'o'},{g:F,k:'f'}];break}
   if(ty==='three'){k=3;o=[{g:hgTnRk(g,3),k:'r'},{g:hgTnR(g),k:'1'},{g:hgTnRk(g,2),k:'2'}];break}}
  o=hgPick(o,3);const li=x=>L[o.findIndex(y=>y.k===x)],ok=li('r');
  if(ty==='same'&&kid){q=hgT('Which one is the same picture, only turned?','ఏది అదే బొమ్మ – గుండ్రంగా తిప్పినది?');say=q+' '+hgT('A, B or C?','A, B లేదా C?');
   why=hgT(ok+' is the same picture, only turned. '+li('m')+' has one square moved, and '+li('a')+' has one square too many.',ok+' అదే బొమ్మ, గుండ్రంగా తిప్పారు అంతే. '+li('m')+'లో ఒక చతురస్రం జరిగింది, '+li('a')+'లో ఒక చతురస్రం ఎక్కువ ఉంది.')}
  else if(ty==='same'){q=hgT('Same picture, only turned – not flipped?','అదే బొమ్మ, గుండ్రంగా తిప్పినది – తిరగేసినది కాదు?');say=hgT('Which one is the same picture, only turned? Careful – two of them are flipped like in a mirror.','ఏది అదే బొమ్మను గుండ్రంగా తిప్పినది? జాగ్రత్త – రెండు బొమ్మలు అద్దంలాగా తిరగేసినవి.');
   why=hgT(ok+'! Give it '+hgTnWay(k)+' and it fits exactly. '+li('f')+' and '+li('g')+' are mirror pictures – you would have to flip the paper over to get them.',ok+'! దానికి '+hgTnWay(k)+' ఇస్తే సరిగ్గా సరిపోతుంది. '+li('f')+', '+li('g')+' అద్దం బొమ్మలు – వాటి కోసం కాగితాన్ని తిరగేయాలి.')}
  else if(ty==='cw'){q=hgT('A quarter turn the clock way – which one?','గడియారం దిశలో పావు తిరుగుడు – ఏది?');say=hgT('The picture does a quarter turn, the way a clock hand goes. Which one is it now?','బొమ్మ గడియారం ముల్లులా పావు తిరుగుడు తిరుగుతుంది. ఇప్పుడు ఏది?');
   why=hgT(ok+'! A quarter turn the clock way: the top row moves to the right side. '+li('o')+' turned the other way, and '+li('f')+' is flipped.',ok+'! గడియారం దిశలో పావు తిరుగుడు: పై వరుస కుడి వైపుకు వెళ్తుంది. '+li('o')+' వ్యతిరేక దిశలో తిరిగింది, '+li('f')+' అద్దంలా తిరగేసింది.')}
  else{q=hgT('3 quarter turns the clock way – which one?','గడియారం దిశలో 3 పావు తిరుగుళ్ళు – ఏది?');say=hgT('The picture does 3 quarter turns, the way a clock hand goes. Which one is it now?','బొమ్మ గడియారం ముల్లులా 3 పావు తిరుగుళ్ళు తిరుగుతుంది. ఇప్పుడు ఏది?');
   why=hgT(ok+'! 3 quarter turns the clock way is the same as 1 quarter turn the other way. '+li('1')+' is only 1 turn, and '+li('2')+' is 2 turns – a half turn.',ok+'! గడియారం దిశలో 3 పావు తిరుగుళ్ళు అంటే వ్యతిరేక దిశలో 1 పావు తిరుగుడు. '+li('1')+' 1 తిరుగుడు మాత్రమే, '+li('2')+' 2 తిరుగుళ్ళు – సగం తిరుగుడు.')}
  Q={ty,g,k,o,right:ok,q,say,why,dt:ok}}
 HG.items=Q.opts?hgPads(Q.opts,kid,3):hgPads(L.map(l=>({l,ans:l})),kid,0);
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,tq:Q,wait:0};document.getElementById('hgQ').textContent='🔄 '+Q.q;
 sayFree(Q.say+(kid&&Q.opts?' '+Q.opts.map(x=>x.l.slice(2)).join(', ')+'?':''),LLANG)}
const hgTnCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function hgTnGrid(c,g,x,y,s,M){g.forEach((r,i)=>r.forEach((v,j)=>{c.fillStyle=v?HG_TNC[v-1]:'#ffffff12';c.fillRect(x+j*s+1,y+i*s+1,s-2,s-2)}));c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#ffffff40';c.strokeRect(x,y,3*s,3*s)}
/* a round "turn the clock way" arrow around (x, y): fr = how much of a full turn */
function hgTnArc(c,x,y,r,a0,fr,col,M){const a1=a0+fr*Math.PI*2;c.strokeStyle=col;c.fillStyle=col;c.lineWidth=Math.max(2,M*.008);c.beginPath();c.arc(x,y,r,a0,a1);c.stroke();
 const hx=x+Math.cos(a1)*r,hy=y+Math.sin(a1)*r,t=a1+Math.PI/2,s=Math.max(6,M*.022);c.beginPath();c.moveTo(hx+Math.cos(t)*s,hy+Math.sin(t)*s);c.lineTo(hx+Math.cos(t+2.3)*s,hy+Math.sin(t+2.3)*s);c.lineTo(hx+Math.cos(t-2.3)*s,hy+Math.sin(t-2.3)*s);c.closePath();c.fill()}
function hgTnBot(c,x,y,R,ang,robot){c.save();c.translate(x,y);c.rotate(ang);
 if(robot){c.fillStyle='#90A4AE';hgRR(c,-R*.8,-R*.8,R*1.6,R*1.6,R*.3);c.fill();c.lineWidth=R*.08;c.strokeStyle='#ECEFF1';c.stroke();c.fillStyle='#FFD54F';c.beginPath();c.moveTo(-R*.35,-R*.8);c.lineTo(0,-R*1.25);c.lineTo(R*.35,-R*.8);c.closePath();c.fill();
  c.fillStyle='#fff';[-1,1].forEach(s=>{c.beginPath();c.arc(s*R*.32,-R*.38,R*.16,0,7);c.fill()});c.fillStyle='#263238';[-1,1].forEach(s=>{c.beginPath();c.arc(s*R*.32,-R*.44,R*.08,0,7);c.fill()});
  c.fillStyle='#E53935';hgRR(c,R*.8,-R*.55,R*.22,R*1.1,R*.08);c.fill()}
 else{c.fillStyle='#FFD54F';c.beginPath();c.moveTo(0,-R);c.lineTo(R*.62,-R*.2);c.lineTo(R*.24,-R*.2);c.lineTo(R*.24,R*.85);c.lineTo(-R*.24,R*.85);c.lineTo(-R*.24,-R*.2);c.lineTo(-R*.62,-R*.2);c.closePath();c.fill();c.lineWidth=R*.05;c.strokeStyle='#F57F17';c.stroke()}
 c.restore()}
function hgTurnDraw(c,W,H,M){const q=HG.q;if(!q||!q.tq)return;const Q=q.tq,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now();
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(done&&!Q.t1)Q.t1=now;const el=done?now-Q.t1:0;
 if(Q.ty==='way'||Q.ty==='dir'){const robot=Q.ty==='dir',cx=W/2,cy=y0+bh*(robot?.56:.5),R=Math.min(bh*(robot?.2:.26),W*.2);
  c.fillStyle='#ffffff10';c.beginPath();c.arc(cx,cy,R*1.45,0,7);c.fill();
  /* how far it has turned: step by step after the answer */
  let quarters=0;if(done){const per=650;let t=el;for(const tq of Q.turns){const st=tq===3?-1:tq;const f=Math.min(1,Math.max(0,t/per));quarters+=st*f;t-=per}}
  hgTnBot(c,cx,cy,R,(Q.d0+quarters)*Math.PI/2,robot);
  if(!robot){const t=Q.turns[0];hgTnArc(c,cx,cy,R*1.3,-Math.PI/2+.15,t/4-.06,'#80DEEA',M);c.fillStyle='#80DEEA';hgFitF(c,t===2?'½':'¼',R*.45,R,900);c.fillText(t===2?'½':'¼',cx+R*1.55,cy-R*1.15)}
  else{const n=Q.turns.length,cw=Math.min(W*.27,W*.84/n),ch=bh*.11,ty=y0+bh*.12;Q.turns.forEach((t,i)=>{const x=W/2+(i-(n-1)/2)*cw;c.fillStyle=t===1?'#43A047':'#1E88E5';hgRR(c,x-cw*.45,ty-ch/2,cw*.9,ch,ch*.3);c.fill();
    c.fillStyle='#fff';const l=(i+1)+'. '+(t===1?hgT('Right','కుడికి'):hgT('Left','ఎడమకు'));hgFitF(c,l,ch*.5,cw*.82,900);c.fillText(l,x,ty+ch*.04);
    if(done&&el>(i+1)*650){let d=Q.d0;for(let j=0;j<=i;j++)d=(d+Q.turns[j])%4;c.fillStyle='#FFD54F';hgFitF(c,HG_TND[d][2],ch*.7,cw*.5,900);c.fillText(HG_TND[d][2],x,ty+ch*1.05)}})}
 }
 else{const wide=W>H*1.2,FW=wide?W*.42:W,FH=wide?bh*.78:bh*.42,FX=wide?W*.06:0,s=Math.min(FW*.34/3,FH*.86/3),gx=FX+FW*.42-1.5*s,gy=y0+bh*.05+(FH-3*s)/2;
  /* the picture (turns into place after the answer) and the turn sign */
  const ang=done?Math.min(1,el/(Q.k*500))*Q.k*Math.PI/2:0;c.save();c.translate(gx+1.5*s,gy+1.5*s);c.rotate(ang);hgTnGrid(c,Q.g,-1.5*s,-1.5*s,s,M);c.restore();
  const ax=gx+3*s+s*1.1,ay=gy+1.5*s,ar=s*.75;
  hgTnArc(c,ax,ay,ar,-Math.PI/2+.2,.22,'#80DEEA',M);c.fillStyle='#80DEEA';const t=Q.ty==='same'?'?':Q.ty==='three'?'¼ × 3':'¼';hgFitF(c,t,s*.55,s*1.6,900);c.fillText(t,ax,ay+ar*1.75)
  const ox=wide?W*.5:W*.08,ow=(wide?W*.46:W*.84)/3,oy=wide?y0+bh*.12:y0+bh*.5,lh=bh*.075,os=Math.min(ow*.8/3,((wide?bh*.68:bh*.32)-lh)/3);
  Q.o.forEach((op,i)=>{const cx=ox+(i+.5)*ow,gw=3*os,g2x=cx-gw/2,g2y=oy+lh,col=HG_COL[i%8],good=done&&op.k==='r';
   c.fillStyle=col;c.beginPath();c.arc(cx,oy+lh*.45,lh*.45,0,7);c.fill();c.fillStyle='#fff';c.font=`900 ${Math.round(lh*.62)}px system-ui`;c.fillText('ABC'[i],cx,oy+lh*.48);
   c.globalAlpha=done&&!good?.35:1;hgTnGrid(c,op.g,g2x,g2y,os,M);c.lineWidth=M*(good?.012:.007);c.strokeStyle=good?'#FFD54F':col;c.strokeRect(g2x-M*.008,g2y-M*.008,gw+M*.016,gw+M*.016);c.globalAlpha=1})}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='dir'?hgT('🤔 Red side = the robot\'s right','🤔 ఎరుపు వైపు = రోబో కుడి వైపు'):Q.ty==='way'?hgT('👀 Turn it in your head','👀 మనసులో తిప్పి చూడు'):HG.kid?hgT('👇 Stomp the letter','👇 అక్షరం మీద దూకు'):hgT('🤔 Turn it in your head – no flipping!','🤔 మనసులో గుండ్రంగా తిప్పు – తిరగేయకు!');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
