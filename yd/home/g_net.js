/* 🏠 Home Game "net" – loaded on demand by home.js (needs home/hg.js first). */
/* 📦 Make a Box: a flat shape of squares (a "net") folds up into a closed box with 6 sides. Stomp the answer.
   Ditya: a box shape with some squares missing (dashed) – how many more squares close the box? (traps: the squares already there, all 6),
   and a cross with the brown bottom in the middle – fold up the sides: which colour is the lid? (trap: a wall – the lid is the one square
   that does not touch the bottom). The choices are read out.
   Yuvaan: which of A, B, C folds into a box? (traps: 6 squares that look right, but two of them fold onto the same side), when it is folded,
   which colour is opposite the ★? (traps: a square that does not touch the ★ in the flat shape but is a wall next to it in the box), and
   which dashed spot must the 6th square go in? (traps: spots that make two squares land on one side).
   The fold check rolls a box over the squares: every square must land on a different side. After the answer the board shows the working. */
const HG_NTC=[['#E53935','red','ఎరుపు'],['#1E88E5','blue','నీలం'],['#43A047','green','ఆకుపచ్చ'],['#8E24AA','purple','ఊదా'],['#FB8C00','orange','నారింజ'],['#EC407A','pink','గులాబీ']];
const hgNtCol=k=>hgT(k[1],k[2]);
/* roll a box over the squares (cells [[row, col]…]): which side of the box lands on each square */
const HG_NTM={E:[[0,0,1],[0,1,0],[-1,0,0]],W:[[0,0,-1],[0,1,0],[1,0,0]],S:[[1,0,0],[0,0,1],[0,-1,0]],N:[[1,0,0],[0,0,-1],[0,1,0]]},HG_NTD={E:[0,1],W:[0,-1],S:[1,0],N:[-1,0]};
function hgNtFold(cs){const at=(r,c)=>cs.findIndex(x=>x[0]===r&&x[1]===c),R=cs.map(()=>null),f=[],q=[0],mul=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j]));R[0]=[[1,0,0],[0,1,0],[0,0,1]];
 while(q.length){const i=q.shift();f[i]=R[i][2].map(v=>-v).join();for(const d in HG_NTD){const j=at(cs[i][0]+HG_NTD[d][0],cs[i][1]+HG_NTD[d][1]);if(j>=0&&!R[j]){R[j]=mul(HG_NTM[d],R[i]);q.push(j)}}}return f}
const hgNtOk=cs=>cs.length===6&&new Set(hgNtFold(cs)).size===6;
/* the first two squares that land on the same side (for the red marks after the answer) */
function hgNtClash(cs){const f=hgNtFold(cs);for(let j=1;j<f.length;j++){const i=f.indexOf(f[j]);if(i<j)return[i,j]}return null}
const hgNtNorm=cs=>{const r0=Math.min(...cs.map(c=>c[0])),c0=Math.min(...cs.map(c=>c[1]));return cs.map(c=>[c[0]-r0,c[1]-c0]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const hgNtDim=cs=>[Math.max(...cs.map(c=>c[0]))+1,Math.max(...cs.map(c=>c[1]))+1];
const hgNtHas=(cs,r,c)=>cs.some(x=>x[0]===r&&x[1]===c);
/* every 6-square shape that fits in 3 rows × 5 columns (each turn and flip once), with its fold result – worked out once */
let HG_NTALL=null;
function hgNtAll(){if(HG_NTALL)return HG_NTALL;const seen={},L=[];
 for(let m=0;m<32768;m++){let n=0;for(let b=0;b<15;b++)if(m>>b&1)n++;if(n!==6)continue;const cs=[];for(let b=0;b<15;b++)if(m>>b&1)cs.push([Math.floor(b/5),b%5]);
  const sn=[0],st=[0];while(st.length){const i=st.pop();cs.forEach((c,j)=>{if(sn.indexOf(j)<0&&Math.abs(c[0]-cs[i][0])+Math.abs(c[1]-cs[i][1])===1){sn.push(j);st.push(j)}})}if(sn.length<6)continue;
  const nc=hgNtNorm(cs),k=JSON.stringify(nc);if(seen[k])continue;seen[k]=1;
  const blk=nc.some(([r,c])=>hgNtHas(nc,r,c+1)&&hgNtHas(nc,r+1,c)&&hgNtHas(nc,r+1,c+1)),five=nc.some(([r,c])=>[1,2,3,4].every(d=>hgNtHas(nc,r,c+d)));
  L.push({cs:nc,ok:hgNtOk(nc),hard:!blk&&!five})}
 return HG_NTALL=L}
/* the cross: brown bottom in the middle, 4 walls round it, the lid on the end of one arm */
function hgNtCross(){const cs=[[1,1],[0,1],[2,1],[1,0],[1,2]];cs.push([[-1,1],[3,1],[1,-1],[1,3]][hgRnd(0,3)]);return cs}
function hgNtOpts(r,tr){const o=[r];tr.forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0&&t<=6)o.push(t)});for(let d=1;o.length<3;d++)[r+d,r-d].forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0&&t<=6)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgNetQ(){if(!HG)return;const kid=HG.kid,r=Math.random(),A=hgNtAll(),okL=A.filter(x=>x.ok),sq=n=>n+' '+(n===1?hgT('square','చతురస్రం'):hgT('squares','చతురస్రాలు'));let Q;
 if(kid){
  if(r<.5){const N=hgPick(okL,1)[0].cs,k=hgRnd(2,5),st=hgRnd(0,5),ord=[st],m=6-k;
   while(ord.length<6){const i=ord[Math.floor(Math.random()*ord.length)],nb=N.map((c,j)=>j).filter(j=>ord.indexOf(j)<0&&Math.abs(N[j][0]-N[i][0])+Math.abs(N[j][1]-N[i][1])===1);if(nb.length)ord.push(hgPick(nb,1)[0])}
   const seq=[...Array(m)].map((x,i)=>k+i+1).join(', ');
   Q={ty:'count',cs:N,have:ord.slice(0,k),k,m,right:String(m),opts:hgNtOpts(m,[k,6]),q:hgT('How many more squares to close the box?','పెట్టె మూయడానికి ఇంకా ఎన్ని చతురస్రాలు?'),
    say:hgT('A closed box has 6 sides. We have '+sq(k)+'. The dashed ones are missing. How many more squares do we need?','మూసిన పెట్టెకు 6 వైపులు. మన దగ్గర '+sq(k)+' ఉన్నాయి. గీతల చతురస్రాలు లేవు. ఇంకా ఎన్ని చతురస్రాలు కావాలి?'),
    why:hgT('A box has 6 sides. Count on from '+k+': '+seq+'. That is '+sq(m)+' more!','పెట్టెకు 6 వైపులు. '+k+' నుంచి ముందుకు లెక్కపెట్టు: '+seq+'. అంటే ఇంకా '+sq(m)+'!'),dt:k+' + '+m+' = 6'}}
  else{const cs=hgNtCross(),cl=hgPick(HG_NTC,5),lid=cl[4];   // cells: 0 bottom, 1-4 walls, 5 lid (on the end of wall arm)
   const armW=[1,2,3,4][[[-1,1],[3,1],[1,-1],[1,3]].findIndex(e=>e[0]===cs[5][0]&&e[1]===cs[5][1])],walls=[1,2,3,4],tr=[armW].concat(hgPick(walls.filter(i=>i!==armW),1));
   const col=[null,cl[0],cl[1],cl[2],cl[3],lid],o=hgPick([5].concat(tr),3).map(i=>({l:hgNtCol(col[i]),ans:String(i),c:col[i][0]}));
   Q={ty:'lid',cs,col,right:'5',opts:o,q:hgT('Fold up the sides – which colour is the lid?','వైపులు పైకి మడిస్తే – మూత ఏ రంగు?'),
    say:hgT('The brown square is the bottom of the box. Fold up the squares around it to make the walls. Which colour becomes the lid on top?','గోధుమ రంగు చతురస్రం పెట్టె అడుగు. దాని చుట్టూ ఉన్నవి పైకి మడిస్తే గోడలు అవుతాయి. పైన మూత ఏ రంగు అవుతుంది?'),
    why:hgT('The 4 squares touching the brown bottom fold up into walls. The '+lid[1]+' square does not touch the bottom – it folds over the top. It is the lid!','గోధుమ రంగు అడుగును తాకే 4 చతురస్రాలు పైకి మడిస్తే గోడలు. '+lid[2]+' చతురస్రం అడుగును తాకదు – అది పైన మూసుకుంటుంది. అదే మూత!'),
    dt:hgT('Lid','మూత')+': '+hgNtCol(lid)}}}
 else{const t=r<.36?'cube':r<.7?'opp':'fix',Lt=['A','B','C'];
  if(t==='cube'){const ok=hgPick(okL,1)[0],bad=A.filter(x=>!x.ok),hard=bad.filter(x=>x.hard),pick=[];
   while(pick.length<2){const p=hgPick(Math.random()<.75?hard:bad,1)[0];if(pick.indexOf(p)<0)pick.push(p)}
   const nets=hgPick([ok].concat(pick),3),ri=nets.indexOf(ok),wl=Lt.filter((x,i)=>i!==ri);
   Q={ty:t,nets:nets.map(x=>x.cs),clash:nets.map(x=>x.ok?null:hgNtClash(x.cs)),ri,right:Lt[ri],opts:Lt.map(l=>({l,ans:l})),noShuf:1,q:hgT('Which one folds into a closed box?','ఏది మడిస్తే మూసిన పెట్టె అవుతుంది?'),
    say:hgT('Each shape has 6 squares. Fold them in your mind. Which one, A, B or C, makes a closed box?','ప్రతి ఆకారంలో 6 చతురస్రాలు ఉన్నాయి. మనసులో మడిచి చూడు. A, B, C లో ఏది మూసిన పెట్టె అవుతుంది?'),
    why:hgT(Lt[ri]+' folds into a box: choose one square as the bottom and fold the others up – every square becomes a different side. In '+wl.join(' and ')+', two squares fold onto the same side (marked red), so one side stays open.',
     Lt[ri]+' మడిస్తే పెట్టె అవుతుంది: ఒక చతురస్రాన్ని అడుగుగా తీసుకుని మిగతావి పైకి మడువు – ప్రతి చతురస్రం వేరే వైపు అవుతుంది. '+wl.join(', ')+' లో రెండు చతురస్రాలు ఒకే వైపుకు వస్తాయి (ఎరుపు గుర్తు), అందుకే ఒక వైపు తెరిచే ఉంటుంది.'),dt:Lt[ri]+' = 📦'}}
  else if(t==='opp'){let N,f,s,o,line;for(let z=0;z<200;z++){N=hgPick(okL,1)[0].cs;f=hgNtFold(N);s=hgRnd(0,5);const neg=f[s].split(',').map(v=>String(-v)).join().replace(/-0/g,'0');o=f.findIndex(x=>x.replace(/-0/g,'0')===neg);
     const far=N.map((c,j)=>j).filter(j=>j!==s&&j!==o&&Math.abs(N[j][0]-N[s][0])+Math.abs(N[j][1]-N[s][1])>1);if(far.length||Math.random()<.2)break}
   const a=N[s],b=N[o];line=(a[0]===b[0]&&Math.abs(a[1]-b[1])===2&&hgNtHas(N,a[0],(a[1]+b[1])/2))||(a[1]===b[1]&&Math.abs(a[0]-b[0])===2&&hgNtHas(N,(a[0]+b[0])/2,a[1]));
   const walls=N.map((c,j)=>j).filter(j=>j!==s&&j!==o),far=walls.filter(j=>Math.abs(N[j][0]-a[0])+Math.abs(N[j][1]-a[1])>1),near=walls.filter(j=>far.indexOf(j)<0);
   const tr=hgPick(far,Math.min(far.length,Math.random()<.7?2:1));while(tr.length<2)tr.push(hgPick(near.filter(j=>tr.indexOf(j)<0),1)[0]);
   const cl=hgPick(HG_NTC,3),col=N.map(()=>null);col[o]=cl[0];col[tr[0]]=cl[1];col[tr[1]]=cl[2];const oc=cl[0];
   Q={ty:t,cs:N,s,o,line,col,right:String(o),opts:hgPick([o,tr[0],tr[1]],3).map(i=>({l:hgNtCol(col[i]),ans:String(i),c:col[i][0]})),q:hgT('Fold it into a box. Which colour is opposite the ★?','పెట్టెగా మడిస్తే ★ కి ఎదురుగా ఏ రంగు?'),
    say:hgT('Fold this shape into a box in your mind. Which coloured square ends up on the side opposite the star square?','ఈ ఆకారాన్ని మనసులో పెట్టెగా మడువు. నక్షత్రం చతురస్రానికి ఎదురు వైపు ఏ రంగు చతురస్రం వస్తుంది?'),
    why:(line?hgT('In a straight row of three squares, the two end squares are opposite – the middle one folds up between them. So the '+oc[1]+' square is opposite the star.','వరుసగా ఉన్న మూడు చతురస్రాల్లో, రెండు చివరివి ఎదురెదురుగా వస్తాయి – మధ్యది వాటి మధ్యలో పైకి మడుస్తుంది. కాబట్టి '+oc[2]+' చతురస్రం నక్షత్రానికి ఎదురుగా.')
     :hgT('The star square and the '+oc[1]+' square are the two ends of a Z shape (a stretched Z works too) – the ends of a Z fold round to face each other. So the '+oc[1]+' square is opposite the star.','నక్షత్రం చతురస్రం, '+oc[2]+' చతురస్రం ఒక Z ఆకారానికి రెండు చివర్లు (సాగిన Z అయినా సరే) – Z చివర్లు మడిస్తే ఎదురెదురుగా వస్తాయి. కాబట్టి '+oc[2]+' చతురస్రం నక్షత్రానికి ఎదురుగా.'))
     +hgT(' The other squares become walls next to the star.',' మిగతావి నక్షత్రం పక్కన గోడలు అవుతాయి.'),dt:'★ ↔ '+hgNtCol(oc)}}
  else{let N,five,spots,good,bad;for(let z=0;z<400;z++){N=hgPick(okL,1)[0].cs;const k=hgRnd(0,5);five=N.filter((c,i)=>i!==k);
    const sn=[0],st=[0];while(st.length){const i=st.pop();five.forEach((c,j)=>{if(sn.indexOf(j)<0&&Math.abs(c[0]-five[i][0])+Math.abs(c[1]-five[i][1])===1){sn.push(j);st.push(j)}})}if(sn.length<5)continue;
    const cand={};five.forEach(([r0,c0])=>[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const p=[r0+dr,c0+dc];if(!hgNtHas(five,p[0],p[1]))cand[p.join()]=p}));
    spots=Object.values(cand);good=spots.filter(p=>hgNtOk(five.concat([p])));bad=spots.filter(p=>good.indexOf(p)<0);if(good.length&&bad.length>=2)break}
   const g=hgPick(good,1)[0],sp=hgPick([g].concat(hgPick(bad,2)),3),r0=Math.min(...five.concat(sp).map(c=>c[0])),c0=Math.min(...five.concat(sp).map(c=>c[1]));
   const sh=p=>[p[0]-r0,p[1]-c0],fv=five.map(sh),sps=sp.map(sh),ri=sp.indexOf(g),bn=[0,1,2].filter(i=>i!==ri).map(i=>i+1),spot=n=>hgT('spot '+n,n+'వ చోటు');
   Q={ty:t,cs:fv,sps,ri,right:String(ri+1),opts:[0,1,2].map(i=>({l:hgT('Spot '+(i+1),(i+1)+'వ చోటు'),ans:String(i+1)})),noShuf:1,q:hgT('Where must the 6th square go to make a box?','పెట్టె కావాలంటే 6వ చతురస్రం ఎక్కడ పెట్టాలి?'),
    say:hgT('There are 5 squares. Which dashed spot, 1, 2 or 3, needs the 6th square to fold into a closed box?','5 చతురస్రాలు ఉన్నాయి. మూసిన పెట్టె కావాలంటే 6వ చతురస్రం 1, 2, 3 లో ఏ గీతల చోటులో పెట్టాలి?'),
    why:hgT('At '+spot(ri+1)+', every square folds onto its own side – a closed box! At '+spot(bn[0])+' and '+spot(bn[1])+', two squares would land on the same side.',spot(ri+1)+' లో పెడితే ప్రతి చతురస్రం తన సొంత వైపుకు మడుస్తుంది – మూసిన పెట్టె! '+spot(bn[0])+', '+spot(bn[1])+' లో పెడితే రెండు చతురస్రాలు ఒకే వైపుకు వస్తాయి.'),
    dt:hgT('Spot ','')+(ri+1)+hgT('','వ చోటు')+' = 📦'}}}
 if(!Q.noShuf)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,3);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,nq:Q,wait:0};document.getElementById('hgQ').textContent='📦 '+Q.q;
 sayFree(Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* one net: cells drawn from (ox, oy) with square size s; st(i) → {f fill, d dashed (dc colour), t text, tc text colour, x red edge, h yellow edge} */
function hgNtGrid(c,cs,ox,oy,s,M,st){cs.forEach((p,i)=>{const o=st(i)||{},x=ox+p[1]*s,y=oy+p[0]*s,g=Math.max(1,s*.04);
 if(o.d){c.setLineDash([s*.12,s*.1]);c.strokeStyle=o.dc||'#ffffffcc';c.lineWidth=Math.max(1.5,M*.004);c.strokeRect(x+g,y+g,s-2*g,s-2*g);c.setLineDash([])}
 else{c.fillStyle=o.f||'#ECEFF1';c.fillRect(x+g,y+g,s-2*g,s-2*g);c.strokeStyle=o.x?'#FF5252':o.h?'#FFD54F':'#ffffff';c.lineWidth=o.x||o.h?Math.max(2,s*.09):Math.max(1,M*.003);c.strokeRect(x+g,y+g,s-2*g,s-2*g)}
 if(o.t){c.fillStyle=o.tc||'#fff';hgFitF(c,o.t,s*.5,s*.86,900);c.fillText(o.t,x+s/2,y+s/2+s*.03)}})}
function hgNetDraw(c,W,H,M){const q=HG.q;if(!q||!q.nq)return;const Q=q.nq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)},put=(cs,cx,cy,aw,ah,st,s0)=>{const[R,C]=hgNtDim(cs),s=s0||Math.min(aw/C,ah/R);hgNtGrid(c,cs,cx-C*s/2,cy-R*s/2,s,M,st);return s};
 if(Q.ty==='count'){const box=Math.min(W*.16,bh*.16);c.fillStyle='#fff';c.font=`900 ${Math.round(box)}px system-ui,"Noto Color Emoji"`;c.fillText('📦',W*.16,y0+bh*.13);txt('= 6 '+hgT('sides','వైపులు'),W*.16+box*1.6,y0+bh*.13,M*.045,W*.4,'#FFF59D',800);
  let n=0;put(Q.cs,W/2,y0+bh*.55,W*.8,bh*.62,i=>{const h=Q.have.indexOf(i);if(h>=0)return{f:HG_NTC[h%6][0]};n++;return done?{f:'#FFD54F',t:String(Q.k+n),tc:'#3E2723'}:{d:1}})}
 else if(Q.ty==='lid'){const cs=Q.cs,r0=Math.min(...cs.map(p=>p[0])),c0=Math.min(...cs.map(p=>p[1])),nc=cs.map(p=>[p[0]-r0,p[1]-c0]);
  put(nc,W/2,y0+bh*.47,W*.8,bh*.72,i=>i===0?{f:'#8D6E63',t:hgT('bottom','అడుగు')}:{f:Q.col[i][0],t:done&&i===5?hgT('lid','మూత'):'',h:done&&i===5})}
 else if(Q.ty==='cube'){const nar=W<H*.9,S=Math.min(...Q.nets.map(cs=>{const[R,C]=hgNtDim(cs);return nar?Math.min(W*.66/C,bh*.27/R):Math.min(W*.26/C,bh*.6/R)}));
  Q.nets.forEach((cs,k)=>{const cx=nar?W*.57:W*(.2+k*.3),cy=nar?y0+bh*(.17+k*.29):y0+bh*.5,cl=Q.clash[k],okk=k===Q.ri;
   txt(['A','B','C'][k],nar?W*.12:cx,nar?cy:y0+bh*.12,M*.07,W*.12,done?(okk?'#69F0AE':'#FF8A80'):'#FFF59D');
   put(cs,cx,cy,0,0,i=>({f:done?(okk?'#A5D6A7':(cl&&cl.indexOf(i)>=0?'#EF9A9A':'#ECEFF1')):'#FFE0B2',x:done&&cl&&cl.indexOf(i)>=0}),S)})}
 else if(Q.ty==='opp')put(Q.cs,W/2,y0+bh*.47,W*.8,bh*.72,i=>i===Q.s?{f:'#FFD54F',t:'★',tc:'#E65100'}:Q.col[i]?{f:Q.col[i][0],h:done&&i===Q.o,t:done&&i===Q.o?'★':'',tc:'#ffffff88'}:{f:'#B0BEC5'});
 else{const all=Q.cs.concat(Q.sps);const[R,C]=hgNtDim(all),s=Math.min(W*.8/C,bh*.72/R),ox=W/2-C*s/2,oy=y0+bh*.47-R*s/2;
  hgNtGrid(c,Q.cs,ox,oy,s,M,()=>({f:'#FFE0B2'}));
  hgNtGrid(c,Q.sps,ox,oy,s,M,i=>done?{f:i===Q.ri?'#69F0AE':'#EF9A9A',t:String(i+1),tc:'#1F2A44',x:i!==Q.ri}:{d:1,dc:'#FFD54F',t:String(i+1),tc:'#FFD54F'})}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='count'?hgT('👀 Count the dashed squares','👀 గీతల చతురస్రాలు లెక్కపెట్టు'):Q.ty==='lid'?hgT('🤔 Which one does not touch the bottom?','🤔 అడుగును తాకనిది ఏది?')
  :Q.ty==='opp'?hgT('🤔 Opposite sides never touch','🤔 ఎదురెదురు వైపులు ఎప్పుడూ తాకవు'):hgT('🤔 Every square needs its own side','🤔 ప్రతి చతురస్రానికి సొంత వైపు కావాలి');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
