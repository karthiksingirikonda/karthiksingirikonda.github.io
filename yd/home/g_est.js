/* 🏠 Home Game "est" – loaded on demand by home.js (needs home/hg.js first). */
/* 🫙 About How Many?: when there are too many to count one by one, count a small part and multiply. Stomp the answer.
   Ditya: three jars of sweets – which has the most / the fewest? (trap: the biggest jar holds big sweets, so fewer fit; the smallest
   jar holds tiny ones – count, don't just look at the jar), and a cup holds 2 or 5 sweets, Teddy pours 2 or 3 cups into the jar –
   how many sweets? (traps: the number of cups, adding). The choices are read out.
   Yuvaan: a night sky in equal boxes – one box is counted, about how many stars in all? (traps: adding, one row of boxes only);
   a cup holds about n peanuts, the jar takes k cups (traps: adding, ten times too many); words in a line × lines on a page × pages
   (traps: stopping at one page, adding). After the answer every star / cup / page is counted and the real count is shown. */
const HG_ESC=['#EC407A','#FFB300','#66BB6A','#29B6F6','#AB47BC','#FF7043'];
/* n balls in a w × h box, packed from the bottom: the best grid, then the centres */
function hgEsPack(n,w,h){let best=null;for(let cols=1;cols<=n;cols++){const rows=Math.ceil(n/cols),s=Math.min(w/cols,h/rows);if(!best||s>best.s)best={cols,rows,s}}
 const P=[];for(let i=0;i<n;i++){const r=Math.floor(i/best.cols),inRow=Math.min(best.cols,n-r*best.cols),c=i%best.cols;P.push([(w-inRow*best.s)/2+(c+.5)*best.s,h-(r+.5)*best.s])}return{P,r:best.s*.42}}
/* dots spread inside a box (fractions 0..1), kept apart */
function hgEsDots(n){const P=[];for(let i=0;i<n;i++){let p=null;for(let t=0;t<200;t++){const q=[.1+Math.random()*.8,.1+Math.random()*.8];if(P.every(o=>Math.hypot(o[0]-q[0],o[1]-q[1])>.17)){p=q;break}if(!p)p=q}P.push(p)}return P}
const hgEsNum=n=>String(n);
function hgEstQ(){if(!HG)return;const kid=HG.kid,rr=Math.random(),L=['A','B','C'];let Q=null;
 for(let tries=0;tries<300&&!Q;tries++){
  if(kid){
   if(rr<.5){/* which jar has the most / fewest? */const most=Math.random()<.6;let cs=hgPick([4,5,6,7,8,9,10,11,12,13,14],3).sort((a,b)=>a-b);if(cs[1]-cs[0]<3||cs[2]-cs[1]<3)continue;
    const sz=[.62,.8,1],cnt=[0,0,0];/* trap: the biggest jar is not the fullest (most) / the smallest jar is not the emptiest (fewest) */
    if(most){cnt[2]=Math.random()<.5?cs[0]:cs[1];const rest=cs.filter(v=>v!==cnt[2]),sw=Math.random()<.5;cnt[0]=rest[sw?0:1];cnt[1]=rest[sw?1:0]}
    else{cnt[0]=Math.random()<.5?cs[2]:cs[1];const rest=cs.filter(v=>v!==cnt[0]),sw=Math.random()<.5;cnt[1]=rest[sw?0:1];cnt[2]=rest[sw?1:0]}
    const ord=hgPick([0,1,2],3),cols=hgPick(HG_ESC,3),jars=ord.map((j,i)=>({sz:sz[j],n:cnt[j],col:cols[i]})),tgt=most?Math.max(...cnt):Math.min(...cnt),ok=L[jars.findIndex(j=>j.n===tgt)];
    const bi=jars.findIndex(j=>j.sz===1),si=jars.findIndex(j=>j.sz===.62),bL=L[bi],sL=L[si];
    Q={ty:'more',most,jars,right:ok,opts:L.map(l=>({l,ans:l})),
     q:most?hgT('Which jar has the MOST sweets?','ఏ సీసాలో ఎక్కువ స్వీట్లు ఉన్నాయి?'):hgT('Which jar has the FEWEST sweets?','ఏ సీసాలో తక్కువ స్వీట్లు ఉన్నాయి?'),
     say:most?hgT('Count the sweets in each jar. Which jar has the most sweets? A, B or C?','ప్రతి సీసాలో స్వీట్లు లెక్కపెట్టు. ఏ సీసాలో ఎక్కువ స్వీట్లు ఉన్నాయి? A, B లేదా C?')
      :hgT('Count the sweets in each jar. Which jar has the fewest sweets? A, B or C?','ప్రతి సీసాలో స్వీట్లు లెక్కపెట్టు. ఏ సీసాలో తక్కువ స్వీట్లు ఉన్నాయి? A, B లేదా C?'),
     why:most?hgT(ok+' – '+tgt+' sweets! Jar '+bL+' is the biggest, but its sweets are big, so only '+jars[bi].n+' fit. Count – don\'t just look at the jar!',ok+' – '+tgt+' స్వీట్లు! '+bL+' సీసా అన్నిటికంటే పెద్దది, కానీ దాని స్వీట్లు పెద్దవి, అందుకే '+jars[bi].n+' మాత్రమే పట్టాయి. సీసా చూసి కాదు, లెక్కపెట్టి చెప్పు!')
      :hgT(ok+' – only '+tgt+' sweets! Jar '+sL+' is the smallest, but its sweets are tiny, so '+jars[si].n+' fit in it. Count – don\'t just look at the jar!',ok+' – '+tgt+' స్వీట్లే! '+sL+' సీసా అన్నిటికంటే చిన్నది, కానీ దాని స్వీట్లు చిన్నవి, అందుకే '+jars[si].n+' పట్టాయి. సీసా చూసి కాదు, లెక్కపెట్టి చెప్పు!'),dt:ok}}
   else{/* cups into a jar */const n=hgPick([2,5],1)[0],k=n===2?3:hgRnd(2,3),m=n*k,nums=[m,k,n+k];if(new Set(nums).size<3)continue;
    Q={ty:'unit',n,k,m,item:'s',right:'n'+m,opts:hgPick(nums,3).map(v=>({l:hgEsNum(v),ans:'n'+v})),
     q:hgT('How many sweets in the jar?','సీసాలో ఎన్ని స్వీట్లు?'),
     say:hgT('One cup holds '+n+' sweets. Teddy pours '+k+' cups into the jar. How many sweets are in the jar?','ఒక కప్పులో '+n+' స్వీట్లు పడతాయి. టెడ్డీ సీసాలో '+k+' కప్పులు పోశాడు. సీసాలో ఎన్ని స్వీట్లు ఉన్నాయి?'),
     why:hgT(k+' cups of '+n+': '+Array(k).fill(n).join(' + ')+' = '+m+'. '+k+' is only the cups, not the sweets!',n+' చొప్పున '+k+' కప్పులు: '+Array(k).fill(n).join(' + ')+' = '+m+'. '+k+' అంటే కప్పులే, స్వీట్లు కాదు!'),dt:m+' 🍬'}}}
  else{
   if(rr<.4){/* count one box of the sky, multiply */const lay=hgPick([[2,3],[2,4],[3,3],[2,5],[3,4]],1)[0],R=lay[0],C=lay[1],B=R*C,c=hgRnd(8,14),hi=hgRnd(0,B-1);
    const per=[...Array(B)].map((v,i)=>i===hi?c:c+hgRnd(-1,1)),tot=per.reduce((a,b)=>a+b,0),m=c*B,nums=[m,c+B,c*C];if(new Set(nums).size<3)continue;
    Q={ty:'box',R,C,B,c,hi,per,tot,dots:per.map(hgEsDots),m,right:'n'+m,opts:hgPick(nums,3).map(v=>({l:hgEsNum(v),ans:'n'+v})),
     q:hgT('About how many stars in all?','మొత్తం సుమారు ఎన్ని నక్షత్రాలు?'),
     say:hgT('The sky is split into '+B+' equal boxes. The yellow box has '+c+' stars, and the other boxes look about as full. About how many stars are there in all?','ఆకాశాన్ని '+B+' సమాన గడులుగా విభజించాం. పసుపు గడిలో '+c+' నక్షత్రాలు ఉన్నాయి, మిగిలిన గడులూ దాదాపు అంతే నిండుగా ఉన్నాయి. మొత్తం సుమారు ఎన్ని నక్షత్రాలు?'),
     why:hgT(c+' in one box, '+B+' boxes about the same: '+c+' × '+B+' = '+m+'. Counting every star gives '+tot+' – very close! '+c+' × '+C+' is only one row of boxes.',
      'ఒక గడిలో '+c+', అలాంటి గడులు '+B+': '+c+' × '+B+' = '+m+'. ఒక్కొక్కటీ లెక్కపెడితే '+tot+' – చాలా దగ్గర! '+c+' × '+C+' అంటే ఒక్క వరుస గడులే.'),
     dt:c+' × '+B+' = '+m}}
   else if(rr<.7){/* cups of peanuts into a jar */const n=hgPick([10,20,25,50],1)[0],k=hgRnd(3,9),m=n*k,nums=[m,n+k,m*10];
    Q={ty:'unit',n,k,m,item:'p',right:'n'+m,opts:hgPick(nums,3).map(v=>({l:hgEsNum(v),ans:'n'+v})),
     q:hgT('About how many peanuts in the jar?','సీసాలో సుమారు ఎన్ని వేరుశనగలు?'),
     say:hgT('A cup holds about '+n+' peanuts. The jar is filled with '+k+' cups. About how many peanuts are in the jar?','ఒక కప్పులో సుమారు '+n+' వేరుశనగలు పడతాయి. సీసాను '+k+' కప్పులతో నింపారు. సీసాలో సుమారు ఎన్ని వేరుశనగలు ఉన్నాయి?'),
     why:hgT(k+' cups of about '+n+': '+n+' × '+k+' = '+m+'. Adding ('+(n+k)+') is far too few, and '+(m*10)+' would need '+(k*10)+' cups!',n+' చొప్పున '+k+' కప్పులు: '+n+' × '+k+' = '+m+'. కూడితే ('+(n+k)+') చాలా తక్కువ; '+(m*10)+' కావాలంటే '+(k*10)+' కప్పులు కావాలి!'),
     dt:n+' × '+k+' = '+m}}
   else{/* words in a book: two steps */const w=hgPick([6,8,10],1)[0],l=hgPick([5,8,10],1)[0],p=hgPick([4,5,10],1)[0],pg=w*l,m=pg*p,nums=[m,pg,w+l+p];if(new Set(nums).size<3)continue;
    Q={ty:'book',w,l,p,pg,m,right:'n'+m,opts:hgPick(nums,3).map(v=>({l:hgEsNum(v),ans:'n'+v})),
     q:hgT('About how many words in the book?','పుస్తకంలో సుమారు ఎన్ని పదాలు?'),
     say:hgT('A storybook has '+p+' pages. Each page has about '+l+' lines, and each line has about '+w+' words. About how many words are in the whole book?','ఒక కథల పుస్తకంలో '+p+' పేజీలు ఉన్నాయి. ప్రతి పేజీలో సుమారు '+l+' వరుసలు, ప్రతి వరుసలో సుమారు '+w+' పదాలు. పుస్తకం మొత్తంలో సుమారు ఎన్ని పదాలు?'),
     why:hgT('One page: '+w+' × '+l+' = '+pg+' words. '+p+' pages: '+pg+' × '+p+' = '+m+'. '+pg+' is just one page – don\'t stop half-way!','ఒక పేజీ: '+w+' × '+l+' = '+pg+' పదాలు. '+p+' పేజీలు: '+pg+' × '+p+' = '+m+'. '+pg+' అంటే ఒక్క పేజీయే – సగంలో ఆపకు!'),
     dt:w+' × '+l+' × '+p+' = '+m}}}}
 if(!Q){HG.tm=setTimeout(hgEstQ,50);return}
 HG.items=hgPads(Q.opts,kid,2);Q.kid=kid;HG.q={right:Q.right,why:Q.why,esq:Q,wait:0};document.getElementById('hgQ').textContent='🫙 '+Q.q;
 Q.read=Q.say+(kid&&Q.ty!=='more'?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
/* a jar: body x..x+w, y..y+h, with a lid */
function hgEsJar(c,x,y,w,h,lw){c.fillStyle='#ffffff14';hgRR(c,x,y,w,h,w*.12);c.fill();c.strokeStyle='#E3F2FDcc';c.lineWidth=lw;hgRR(c,x,y,w,h,w*.12);c.stroke();
 c.fillStyle='#A1887F';hgRR(c,x+w*.12,y-h*.08,w*.76,h*.08,w*.04);c.fill()}
function hgEsBall(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#ffffff66';c.beginPath();c.arc(x-r*.3,y-r*.3,r*.3,0,7);c.fill()}
function hgEsCup(c,x,y,w,h,lw){c.fillStyle='#ffffff22';c.beginPath();c.moveTo(x-w/2,y-h/2);c.lineTo(x+w/2,y-h/2);c.lineTo(x+w*.36,y+h/2);c.lineTo(x-w*.36,y+h/2);c.closePath();c.fill();c.strokeStyle='#FFE0B2';c.lineWidth=lw;c.stroke()}
function hgEsStar(c,x,y,r){c.fillStyle='#FFF59D';c.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill()}
function hgEstDraw(c,W,H,M){const q=HG.q;if(!q||!q.esq)return;const Q=q.esq,done=!!q.done,y0=H*.14,bh=H*.5,lw=Math.max(2,M*.005),L=['A','B','C'];
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();
 const lab=(t,x,y,fs,col,mw)=>{c.fillStyle=col||'#ffffffaa';hgFitF(c,t,fs,mw||W*.84,800);c.fillText(t,x,y)};
 if(Q.ty==='more'){const base=y0+bh*.8,mh=bh*.6,mw=Math.min(W*.25,bh*.34);
  Q.jars.forEach((j,i)=>{const cx=W*(.2+i*.3),w=mw*j.sz,h=mh*j.sz,x=cx-w/2,y=base-h,ok=L[i]===Q.right;c.globalAlpha=done&&!ok?.4:1;hgEsJar(c,x,y,w,h,lw);
   const pk=hgEsPack(j.n,w*.9,h*.92);pk.P.forEach(([px,py])=>hgEsBall(c,x+w*.05+px,y+h*.04+py,pk.r,j.col));
   c.fillStyle=done&&ok?'#B2FF59':'#fff';hgFitF(c,L[i],M*.05,W*.1,900);c.fillText(L[i],cx,y-h*.08-M*.035);
   if(done){c.fillStyle=ok?'#FFD54F':'#ffffffcc';hgFitF(c,String(j.n),M*.045,W*.12,900);c.fillText(String(j.n),cx,base+bh*.08)}c.globalAlpha=1});
  if(!done)lab(hgT('🤔 Count – big jar, big sweets?','🤔 లెక్కపెట్టు – పెద్ద సీసా, పెద్ద స్వీట్లా?'),W/2,y0+bh*.93,M*.034)}
 else if(Q.ty==='unit'){const col=Q.item==='p'?'#D7A86E':'#EC407A',cw=Math.min(W*.24,bh*.3),cy=y0+bh*.3,cx=W*.22;
  hgEsCup(c,cx,cy,cw,cw*.8,lw);
  if(Q.n<=10){const pk=hgEsPack(Q.n,cw*.62,cw*.6);pk.P.forEach(([px,py])=>hgEsBall(c,cx-cw*.31+px,cy-cw*.32+py,pk.r,col))}
  else lab(Q.item==='p'?'🥜':'🍬',cx,cy,cw*.4,'#fff');
  lab((Q.n>10?'≈ ':'')+Q.n,cx,cy+cw*.62,M*.045,'#FFD54F',W*.3);lab(hgT('1 cup','1 కప్పు'),cx,cy+cw*.95,M*.034,null,W*.3);
  const jx=W*.5,jw=Math.min(W*.36,bh*.5),jh=bh*.8,jy=y0+bh*.12,bandH=jh/Q.k;hgEsJar(c,jx,jy,jw,jh,lw);
  for(let i=0;i<Q.k;i++){const by=jy+jh-(i+1)*bandH;c.strokeStyle='#ffffff55';c.lineWidth=lw*.7;c.setLineDash([5,4]);c.beginPath();c.moveTo(jx,by);c.lineTo(jx+jw,by);c.stroke();c.setLineDash([]);
   hgEsCup(c,jx+jw+W*.06,by+bandH/2,Math.min(W*.07,bandH*.6),Math.min(W*.056,bandH*.48),lw*.7);
   if(done){if(Q.n<=10){const pk=hgEsPack(Q.n,jw*.86,bandH*.86);pk.P.forEach(([px,py])=>hgEsBall(c,jx+jw*.07+px,by+bandH*.07+py,pk.r,col))}else lab('≈ '+Q.n,jx+jw/2,by+bandH/2,Math.min(M*.04,bandH*.5),'#FFD54F',jw*.9)}
   else lab('?',jx+jw/2,by+bandH/2,Math.min(M*.05,bandH*.6),'#ffffff66',jw)}
  lab(done?'✅ '+Q.dt:hgT('🤔 How many cups? How much in each?','🤔 ఎన్ని కప్పులు? ఒక్కోదాంట్లో ఎంత?'),W/2,y0+bh*.97,M*.032,done?'#FFD54F':null)}
 else if(Q.ty==='box'){const gx=W*.08,gy=y0+bh*.04,gw=W*.84,gh=bh*.82,bw=gw/Q.C,bhh=gh/Q.R,sr=Math.max(2.5,Math.min(bw,bhh)*.06);
  c.fillStyle='#0D1433';c.fillRect(gx,gy,gw,gh);
  for(let i=0;i<Q.B;i++){const r=Math.floor(i/Q.C),cc=i%Q.C,x=gx+cc*bw,y=gy+r*bhh;Q.dots[i].forEach(([fx,fy])=>hgEsStar(c,x+fx*bw,y+fy*bhh,sr));
   if(done){c.fillStyle=i===Q.hi?'#FFD54F':'#B3E5FC';hgFitF(c,String(Q.per[i]),Math.min(bw,bhh)*.2,bw*.4,900);c.fillText(String(Q.per[i]),x+bw*.82,y+bhh*.14)}}
  c.strokeStyle='#ffffff55';c.lineWidth=lw*.7;for(let i=1;i<Q.C;i++){c.beginPath();c.moveTo(gx+i*bw,gy);c.lineTo(gx+i*bw,gy+gh);c.stroke()}for(let i=1;i<Q.R;i++){c.beginPath();c.moveTo(gx,gy+i*bhh);c.lineTo(gx+gw,gy+i*bhh);c.stroke()}
  const hr=Math.floor(Q.hi/Q.C),hc=Q.hi%Q.C;c.strokeStyle='#FFD54F';c.lineWidth=lw*1.6;c.strokeRect(gx+hc*bw+lw,gy+hr*bhh+lw,bw-lw*2,bhh-lw*2);
  if(!done){c.fillStyle='#FFD54F';hgFitF(c,String(Q.c),Math.min(bw,bhh)*.3,bw*.5,900);c.fillText(String(Q.c),gx+hc*bw+bw*.8,gy+hr*bhh+bhh*.17)}
  lab(done?'✅ '+Q.dt+' · '+hgT('counted','లెక్కిస్తే')+' '+Q.tot:hgT('🤔 One box counted – how many boxes?','🤔 ఒక గడి లెక్కించాం – ఎన్ని గడులు?'),W/2,y0+bh*.94,M*.032,done?'#FFD54F':null)}
 else{/* the book: p pages in a row, one page opened up with l lines of w words */const pw=Math.min(W*.42,bh*.6),ph=bh*.66,px=W*.08,py=y0+bh*.1;
  c.fillStyle='#FFFDF6';hgRR(c,px,py,pw,ph,M*.012);c.fill();const lh=ph*.86/Q.l,ww=pw*.84/Q.w;
  for(let i=0;i<Q.l;i++)for(let j=0;j<Q.w;j++){c.fillStyle=i===0&&!done?'#E53935':'#455A64';c.fillRect(px+pw*.08+j*ww,py+ph*.07+i*lh+lh*.35,ww*.72,Math.max(1.5,lh*.28))}
  lab(Q.w+' '+hgT('words','పదాలు')+' →',px+pw/2,py-bh*.05,M*.03,'#FFCDD2',pw);
  c.save();c.translate(px+pw+W*.04,py+ph/2);c.rotate(-Math.PI/2);lab('← '+Q.l+' '+hgT('lines','వరుసలు'),0,0,M*.03,'#B3E5FC',ph);c.restore();
  const sx=W*.66,sw=W*.26,n=Q.p,cols=n>5?5:n,rows=Math.ceil(n/cols),tw=sw/cols*.8,th=Math.min(tw*1.3,bh*.5/rows*.85);
  for(let i=0;i<n;i++){const r=Math.floor(i/cols),cc=i%cols,x=sx+cc*sw/cols,y=py+bh*.04+r*th*1.15;c.fillStyle=done?'#FFF59D':'#FFFDF6';c.fillRect(x,y,tw,th);c.strokeStyle='#8D6E63';c.lineWidth=1;c.strokeRect(x,y,tw,th)}
  lab(Q.p+' '+hgT('pages','పేజీలు'),sx+sw/2,py+bh*.04+rows*th*1.15+bh*.06,M*.032,'#FFF59D',sw*1.1);
  lab(done?'✅ '+Q.dt:hgT('🤔 One page first, then all the pages','🤔 ముందు ఒక పేజీ, తర్వాత అన్ని పేజీలు'),W/2,y0+bh*.94,M*.032,done?'#FFD54F':null)}}
