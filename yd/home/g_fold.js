/* 🏠 Home Game "fold" – loaded on demand by home.js (needs home/hg.js first). */
/* 📄 Fold & Punch: a square paper is folded, holes are punched through all the layers, then it is opened. Stomp the answer.
   Ditya: folded once (2 layers) or twice (4 layers) – open it, how many holes? (trap: the holes she can see now; the choices are read out).
   Yuvaan: folded 1, 2 or 3 times – each hole in the middle goes through every layer (holes × layers), but a hole punched ON the fold opens as one
   round hole across the fold, so it makes only half as many (trap: holes × layers for every hole); and backwards: the opened paper shows the holes –
   how many were punched? (holes ÷ layers; trap: dividing by the number of folds). The strip on top shows every fold; after the answer the paper opens and the holes glow. */
/* folds: list of 'x' (right half onto the left) / 'y' (bottom half onto the top). The piece left after folding, as [x0, x1, y0, y1] of the 1 × 1 paper */
function hgFdPieces(F){const P=[[0,1,0,1]];F.forEach(a=>{const p=P[P.length-1].slice();if(a==='x')p[1]=(p[0]+p[1])/2;else p[3]=(p[2]+p[3])/2;P.push(p)});return P}
/* open the paper: every fold, last first, mirrors the holes across its fold line; a hole on a fold line lands on itself, so it stays one hole */
function hgFdOpen(F,pts){const P=hgFdPieces(F);let s=pts.map(p=>p.slice());for(let i=F.length-1;i>=0;i--){const p=P[i],c=F[i]==='x'?(p[0]+p[1])/2:(p[2]+p[3])/2,add=[];
  s.forEach(q=>{const m=F[i]==='x'?[2*c-q[0],q[1]]:[q[0],2*c-q[1]];if(!s.concat(add).some(z=>Math.abs(z[0]-m[0])<1e-6&&Math.abs(z[1]-m[1])<1e-6))add.push(m)});s=s.concat(add)}return s}
/* n holes on the folded piece; edge: how many sit on a fold edge (right edge after an x fold, bottom edge after a y fold), corner: one on both */
function hgFdHoles(F,n,edge,corner){const P=hgFdPieces(F),[x0,x1,y0,y1]=P[P.length-1],w=x1-x0,h=y1-y0,ru=hgFdRu(F),fx=F.indexOf('x')>=0,fy=F.indexOf('y')>=0;
 const inner=[];[.3,.7].forEach(a=>[.22,.5,.78].forEach(b=>inner.push([x0+a*w,y0+b*h])));const ed=[];if(fx)[.3,.7].forEach(b=>ed.push([x1,y0+b*h]));if(fy)[.3,.7].forEach(a=>ed.push([x0+a*w,y1]));
 for(let t=0;t<200;t++){const out=[];if(corner)out.push([x1,y1]);hgPick(ed,edge).forEach(p=>out.push(p));hgPick(inner,6).forEach(p=>{if(out.length<n&&out.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>ru*2.6))out.push(p)});
  if(out.length===n&&out.every((p,i)=>out.every((q,j)=>i===j||Math.hypot(q[0]-p[0],q[1]-p[1])>ru*2.6)))return out}
 return inner.slice(0,n)}
function hgFdRu(F){const P=hgFdPieces(F),p=P[P.length-1];return Math.min(.045,.18*Math.min(p[1]-p[0],p[3]-p[2]))}
const hgFdOn=(F,p)=>{const P=hgFdPieces(F),q=P[P.length-1];return(F.indexOf('x')>=0&&Math.abs(p[0]-q[1])<1e-6?1:0)+(F.indexOf('y')>=0&&Math.abs(p[1]-q[3])<1e-6?1:0)};
const hgFdTimes=k=>hgT(k===1?'once':k===2?'two times':'three times',k===1?'ఒకసారి':k===2?'రెండుసార్లు':'మూడుసార్లు');
function hgFdOpts(r,tr){const o=[r];tr.concat([r+1,r-1,r+2]).forEach(t=>{if(o.length<3&&t>0&&t===Math.round(t)&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgFoldQ(){if(!HG)return;const kid=HG.kid;let Q;const r=Math.random(),ax=()=>Math.random()<.5?'x':'y';
 if(kid){
  if(r<.7){const F=[ax()],n=hgRnd(1,3),H2=hgFdHoles(F,n,0,0),T=n*2;
   Q={ty:'count',F,holes:H2,open:hgFdOpen(F,H2),right:String(T),opts:hgFdOpts(T,[n,n+1]),q:hgT('Open it – how many holes?','తెరిస్తే ఎన్ని రంధ్రాలు?'),
    say:hgT('The paper is folded once and '+(n>1?n+' holes are':'1 hole is')+' punched. Open it. How many holes?','కాగితం ఒకసారి మడిచి '+n+(n>1?' రంధ్రాలు':' రంధ్రం')+' చేశాం. తెరిస్తే ఎన్ని రంధ్రాలు?'),
    why:hgT('Folded once means 2 layers. '+n+(n>1?' holes':' hole')+' × 2 = '+T+' holes!','ఒకసారి మడిస్తే 2 పొరలు. '+n+(n>1?' రంధ్రాలు':' రంధ్రం')+' × 2 = '+T+' రంధ్రాలు!')}}
  else{const F=hgPick(['x','y'],2),H2=hgFdHoles(F,1,0,0);
   Q={ty:'count',F,holes:H2,open:hgFdOpen(F,H2),right:'4',opts:hgFdOpts(4,[1,2]),q:hgT('Open it – how many holes?','తెరిస్తే ఎన్ని రంధ్రాలు?'),
    say:hgT('The paper is folded two times and 1 hole is punched. Open it. How many holes?','కాగితం రెండుసార్లు మడిచి 1 రంధ్రం చేశాం. తెరిస్తే ఎన్ని రంధ్రాలు?'),
    why:hgT('Folded two times means 4 layers. The one hole goes through all 4, so you see 4 holes!','రెండుసార్లు మడిస్తే 4 పొరలు. ఆ ఒక్క రంధ్రం 4 పొరల్లోనూ పడుతుంది, అందుకే 4 రంధ్రాలు!')}}}
 else{
  if(r<.72){/* how many holes when opened? holes on a fold count half */
   const k=r<.16?3:hgRnd(1,2),F=k===1?[ax()]:k===2?hgPick(['x','y'],2):hgPick(['x','y'],2).concat([ax()]),L=1<<k,fx=F.indexOf('x')>=0,fy=F.indexOf('y')>=0;
   const corner=k>=2&&fx&&fy&&Math.random()<.18?1:0,n=k===3?hgRnd(1,2):hgRnd(corner?2:1,3),edge=Math.min(n-corner,Math.random()<.6?hgRnd(1,2):0),H2=hgFdHoles(F,n,edge,corner),O=hgFdOpen(F,H2),T=O.length;
   const ni=H2.filter(p=>!hgFdOn(F,p)).length,ne=H2.filter(p=>hgFdOn(F,p)===1).length,nc=H2.filter(p=>hgFdOn(F,p)===2).length;
   const w=[hgT('Folded '+hgFdTimes(k)+' = '+L+' layers.',hgFdTimes(k)+' మడిస్తే '+L+' పొరలు.')];
   if(ni)w.push(hgT(ni===1?'The hole in the middle goes through all '+L+' layers: '+L+' holes.':'Each hole in the middle goes through all '+L+' layers: '+ni+' × '+L+' = '+ni*L+'.',ni===1?'మధ్యలో ఉన్న రంధ్రం '+L+' పొరల్లోనూ పడుతుంది: '+L+' రంధ్రాలు.':'మధ్యలో ఉన్న ప్రతి రంధ్రం '+L+' పొరల్లోనూ పడుతుంది: '+ni+' × '+L+' = '+ni*L+'.'));
   if(ne)w.push(hgT('A hole on the fold opens as ONE round hole across the fold, so it makes only '+L/2+(ne>1?' each: '+ne+' × '+L/2+' = '+ne*L/2+'.':'.'),'మడత మీద చేసిన రంధ్రం తెరిస్తే మడతకు అటూ ఇటూ కలిసి ఒకే గుండ్రని రంధ్రం అవుతుంది, అందుకే అది '+L/2+(ne>1?' మాత్రమే – ఒక్కోటి: '+ne+' × '+L/2+' = '+ne*L/2+'.':' మాత్రమే.')));
   if(nc)w.push(hgT('The hole on the corner of both folds makes only '+L/4+'.','రెండు మడతలు కలిసే మూలలోని రంధ్రం '+L/4+' మాత్రమే.'));
   w.push(hgT('In all: '+T+' holes.','మొత్తం: '+T+' రంధ్రాలు.'));
   Q={ty:'count',F,holes:H2,open:O,right:String(T),opts:hgFdOpts(T,[n*L,n*L/2,n+L,n*k]),q:hgT('Open it – how many holes?','తెరిస్తే ఎన్ని రంధ్రాలు?'),
    say:hgT('The paper is folded '+hgFdTimes(k)+', then '+n+(n>1?' holes are':' hole is')+' punched. When you open it, how many holes will there be?','కాగితం '+hgFdTimes(k)+' మడిచి, '+n+(n>1?' రంధ్రాలు':' రంధ్రం')+' చేశాం. తెరిస్తే ఎన్ని రంధ్రాలు ఉంటాయి?'),why:w.join(' ')}}
  else{/* backwards: the opened paper shows the holes – how many were punched? */
   const k=hgRnd(1,3),F=k===1?[ax()]:k===2?hgPick(['x','y'],2):hgPick(['x','y'],2).concat([ax()]),L=1<<k,n=k===3?hgRnd(1,2):hgRnd(1,3),H2=hgFdHoles(F,n,0,0),O=hgFdOpen(F,H2),T=O.length;
   Q={ty:'back',F,holes:H2,open:O,right:String(n),opts:hgFdOpts(n,[T/k,T/2,T-L,T-k]),q:hgT('How many holes were punched?','ఎన్ని రంధ్రాలు చేశారు?'),
    say:hgT('The paper was folded '+hgFdTimes(k)+' and punched. Opened, it has '+T+' holes. How many holes were punched in the folded paper?','కాగితం '+hgFdTimes(k)+' మడిచి రంధ్రాలు చేశారు. తెరిస్తే '+T+' రంధ్రాలు ఉన్నాయి. మడిచిన కాగితంలో ఎన్ని రంధ్రాలు చేశారు?'),
    why:hgT('Folded '+hgFdTimes(k)+' = '+L+' layers, so every hole punched makes '+L+' holes. '+T+' ÷ '+L+' = '+n+'.',hgFdTimes(k)+' మడిస్తే '+L+' పొరలు, అందుకే చేసిన ప్రతి రంధ్రం '+L+' రంధ్రాలు అవుతుంది. '+T+' ÷ '+L+' = '+n+'.')}}}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,6);
 HG.q={right:Q.right,why:Q.why,fq:Q,wait:0};document.getElementById('hgQ').textContent='📄 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* one piece of paper: p = [x0,x1,y0,y1] drawn in a box (bx,by,size) – layers as shadows, fold edges darker, a dashed line for the next fold, holes */
function hgFdPaper(c,p,bx,by,sz,o){const w=p[1]-p[0],h=p[3]-p[2],s=sz/Math.max(w,h),pw=w*s,ph=h*s,x=bx+(sz-pw)/2,y=by+(sz-ph)/2,M=Math.min(c.canvas.width,c.canvas.height),L=Math.min(3,(o.layers||1)-1);
 for(let i=L;i>=1;i--){c.fillStyle=i%2?'#D7CCB4':'#E8E0CC';c.fillRect(x+i*sz*.025,y+i*sz*.025,pw,ph)}
 c.fillStyle='#FFFDF6';c.fillRect(x,y,pw,ph);c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#BCAAA4';c.strokeRect(x,y,pw,ph);
 if(o.fx){c.lineWidth=Math.max(2,M*.007);c.strokeStyle='#8D6E63';c.beginPath();c.moveTo(x+pw,y);c.lineTo(x+pw,y+ph);c.stroke()}
 if(o.fy){c.lineWidth=Math.max(2,M*.007);c.strokeStyle='#8D6E63';c.beginPath();c.moveTo(x,y+ph);c.lineTo(x+pw,y+ph);c.stroke()}
 if(o.next){c.fillStyle='#90CAF944';if(o.next==='x')c.fillRect(x+pw/2,y,pw/2,ph);else c.fillRect(x,y+ph/2,pw,ph/2);c.setLineDash([Math.max(3,sz*.06),Math.max(2,sz*.04)]);c.lineWidth=Math.max(2,M*.005);c.strokeStyle='#1E88E5';c.beginPath();
  if(o.next==='x'){c.moveTo(x+pw/2,y-sz*.04);c.lineTo(x+pw/2,y+ph+sz*.04)}else{c.moveTo(x-sz*.04,y+ph/2);c.lineTo(x+pw+sz*.04,y+ph/2)}c.stroke();c.setLineDash([])}
 if(o.lines)o.lines.forEach(([a,v])=>{c.setLineDash([Math.max(3,sz*.03),Math.max(2,sz*.025)]);c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#90A4AE';c.beginPath();if(a==='x'){c.moveTo(x+(v-p[0])*s,y);c.lineTo(x+(v-p[0])*s,y+ph)}else{c.moveTo(x,y+(v-p[2])*s);c.lineTo(x+pw,y+(v-p[2])*s)}c.stroke();c.setLineDash([])});
 if(o.holes){c.save();c.beginPath();c.rect(x,y,pw,ph);c.clip();o.holes.forEach(q=>{const hx=x+(q[0]-p[0])*s,hy=y+(q[1]-p[2])*s,rr=o.ru*s;
   if(o.glow){c.fillStyle='#FFD54F88';c.beginPath();c.arc(hx,hy,rr*1.7,0,7);c.fill()}c.fillStyle=o.bg;c.beginPath();c.arc(hx,hy,rr,0,7);c.fill();c.lineWidth=Math.max(1,M*.003);c.strokeStyle=o.glow?'#FFD54F':'#5D4037';c.stroke()});c.restore()}
 if(o.q){c.fillStyle='#ffffffcc';c.fillRect(x,y,pw,ph);c.fillStyle='#1E88E5';c.font=`900 ${Math.round(Math.min(pw,ph)*.5)}px system-ui`;c.fillText('?',x+pw/2,y+ph/2)}}
function hgFoldDraw(c,W,H,M){const q=HG.q;if(!q||!q.fq)return;const Q=q.fq,y0=H*.14,bh=H*.5,done=!!q.done,P=hgFdPieces(Q.F),k=Q.F.length,L=1<<k,ru=hgFdRu(Q.F),bg=HG_BG.fold;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 /* the fold strip: paper → fold → fold … with the layers under each */
 const ns=k+1,ms=Math.min(W*.88/ns*.62,bh*.2),slot=Math.min(W*.88/ns,ms*2.4),sx=W/2-slot*ns/2,sy=y0+bh*.05;
 P.forEach((p,i)=>{const cx=sx+slot*(i+.5),F=Q.F.slice(0,i);hgFdPaper(c,p,cx-ms/2,sy,ms,{layers:1<<i,fx:F.indexOf('x')>=0,fy:F.indexOf('y')>=0,next:Q.F[i]});
  c.fillStyle='#ffffffcc';hgFitF(c,hgT((1<<i)+((1<<i)>1?' layers':' layer'),(1<<i)+' పొర'+((1<<i)>1?'లు':'')),Math.min(M*.034,18),slot*.95,800);c.fillText(hgT((1<<i)+((1<<i)>1?' layers':' layer'),(1<<i)+' పొర'+((1<<i)>1?'లు':'')),cx,sy+ms+Math.max(10,M*.025));
  if(i<k){c.fillStyle='#90CAF9';c.font=`900 ${Math.round(Math.min(ms*.4,M*.05))}px system-ui`;c.fillText('→',sx+slot*(i+1),sy+ms/2)}});
 /* the big papers: folded piece ↔ opened paper */
 const ps=Math.min(W*.32,bh*.44),gp=Math.max(ps*.3,M*.09),py=y0+bh*.4,lx=W/2-gp-ps,rx=W/2+gp,fp=P[k],fo={layers:L,fx:Q.F.indexOf('x')>=0,fy:Q.F.indexOf('y')>=0,ru,bg},lines=[];
 P.slice(0,k).forEach((p,i)=>{const a=Q.F[i];let vs=[a==='x'?(p[0]+p[1])/2:(p[2]+p[3])/2];for(let j=i-1;j>=0;j--)if(Q.F[j]===a){const pj=P[j],cj=a==='x'?(pj[0]+pj[1])/2:(pj[2]+pj[3])/2;vs=vs.concat(vs.map(v=>2*cj-v))}vs.forEach(v=>lines.push([a,v]))});   // every crease on the opened paper
 const openO={ru,bg,lines,glow:done},foldO=Object.assign({},fo);
 if(Q.ty==='count'){hgFdPaper(c,fp,lx,py,ps,Object.assign(foldO,{holes:Q.holes}));hgFdPaper(c,[0,1,0,1],rx,py,ps,Object.assign(openO,done?{holes:Q.open}:{q:1}))}
 else{hgFdPaper(c,[0,1,0,1],lx,py,ps,Object.assign(openO,{holes:Q.open,glow:false}));hgFdPaper(c,fp,rx,py,ps,Object.assign(foldO,done?{holes:Q.holes,glow:1}:{q:1}))}
 c.fillStyle='#FFD54F';c.font=`900 ${Math.round(Math.min(M*.06,ps*.25))}px system-ui`;c.fillText(Q.ty==='count'?'➜':'⬅',W/2,py+ps/2-M*.02);
 c.fillStyle='#ffffffcc';hgFitF(c,Q.ty==='count'?hgT('open','తెరువు'):hgT('fold','మడువు'),Math.min(M*.032,16),W*.16,800);c.fillText(Q.ty==='count'?hgT('open','తెరువు'):hgT('fold','మడువు'),W/2,py+ps/2+M*.035);
 const tt=done?'✅ '+Q.right:HG.kid?hgT('👀 Count the layers too!','👀 పొరలు కూడా లెక్కపెట్టు!'):Q.ty==='back'?hgT('🤔 Every hole made one per layer','🤔 ప్రతి రంధ్రం ఒక్కో పొరకు ఒకటి'):hgT('🤔 Holes on the fold – careful!','🤔 మడత మీద రంధ్రాలు – జాగ్రత్త!');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.06:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
