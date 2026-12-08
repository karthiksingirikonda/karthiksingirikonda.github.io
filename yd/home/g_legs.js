/* 🏠 Home Game "legs" – loaded on demand by home.js (needs home/hg.js first). */
/* 🐔 Count the Legs: hens and ducks have 2 legs, cows, goats and dogs 4, ants 6, spiders 8. Stomp the answer.
   Ditya: a few farm animals with the key on top – how many legs altogether? (traps: counting the animals, every animal taken as 4 legs),
   and birds hiding behind a wall with only their feet showing – how many birds? (count the feet in twos; trap: the number of feet). The choices are read out.
   Yuvaan: three rows of animals incl. ants or spiders – legs altogether (rows × legs; traps: the animals, forgetting a row), heads-and-legs
   (only 2-legged and 4-legged animals; give everyone 2 legs first, the extra legs make the 4-legged ones; traps: the other kind, forgetting ÷ 2),
   and some animals known, the rest hiding – how many are hiding? (take away the known legs, then share; traps: forgetting to share, all legs shared).
   After the answer the board shows the working. */
/* [emoji, one, many, తెలుగు one, తెలుగు many, తెలుగు "to one" (…కి), తెలుగు "of many" (…ల), legs] */
const HG_LGA={hen:['🐔','hen','hens','కోడి','కోళ్ళు','కోడికి','కోళ్ళ',2],duck:['🦆','duck','ducks','బాతు','బాతులు','బాతుకి','బాతుల',2],
 cow:['🐄','cow','cows','ఆవు','ఆవులు','ఆవుకి','ఆవుల',4],goat:['🐐','goat','goats','మేక','మేకలు','మేకకి','మేకల',4],dog:['🐕','dog','dogs','కుక్క','కుక్కలు','కుక్కకి','కుక్కల',4],
 ant:['🐜','ant','ants','చీమ','చీమలు','చీమకి','చీమల',6],spider:['🕷️','spider','spiders','సాలీడు','సాలీళ్ళు','సాలీడుకి','సాలీళ్ళ',8]};
const hgLgN=(k,n)=>n+' '+hgT(n===1?HG_LGA[k][1]:HG_LGA[k][2],n===1?HG_LGA[k][3]:HG_LGA[k][4]),hgLgP=k=>hgT(HG_LGA[k][2],HG_LGA[k][4]),hgLgL=k=>HG_LGA[k][7];
/* answer + traps (whole numbers > 0, no repeats); ± steps if a trap is the same as the answer */
function hgLgOpts(r,tr){const o=[r];tr.forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0&&Number.isInteger(t))o.push(t)});for(let d=1;o.length<3;d++)[r+d,r-d].forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgLegsQ(){if(!HG)return;const kid=HG.kid,r=Math.random(),lg=hgT('legs','కాళ్ళు');let Q;
 if(kid){
  if(r<.55){let an,T;do{an=[...Array(hgRnd(2,3))].map(()=>hgPick(['hen','duck','cow','goat','dog'],1)[0]);T=an.reduce((s,k)=>s+hgLgL(k),0)}while(T>10||!an.some(k=>hgLgL(k)===2)||!an.some(k=>hgLgL(k)===4));
   const n=an.length,ks=an.filter((k,i)=>an.indexOf(k)===i),sum=an.map(hgLgL).join(' + ');
   Q={ty:'all',an,ks,T,right:String(T),opts:hgLgOpts(T,[n,n*4,n*2]),q:hgT('How many legs altogether?','మొత్తం ఎన్ని కాళ్ళు?'),
    say:ks.map(k=>hgT('A '+HG_LGA[k][1]+' has '+hgLgL(k)+' legs.',HG_LGA[k][5]+' '+hgLgL(k)+' కాళ్ళు.')).join(' ')+' '+hgT('Count all the legs. How many legs altogether?','అన్ని కాళ్ళూ లెక్కపెట్టు. మొత్తం ఎన్ని కాళ్ళు?'),
    why:hgT(sum+' = '+T+' legs. Count the legs, not the animals!',sum+' = '+T+' కాళ్ళు. జంతువులను కాదు, కాళ్ళను లెక్కపెట్టు!'),dt:sum+' = '+T}}
  else{const kd=hgPick(['hen','duck'],1)[0],k=hgRnd(2,4),F=2*k,tw=[...Array(k)].map((x,i)=>2*(i+1)).join(', ');
   Q={ty:'wall',kd,k,F,right:String(k),opts:hgLgOpts(k,[F,k+1,k-1]),q:hgT('How many '+hgLgP(kd)+' behind the wall?','గోడ వెనక ఎన్ని '+hgLgP(kd)+'?'),
    say:hgT('Some '+hgLgP(kd)+' are hiding behind the wall. We can only see their feet. Each '+HG_LGA[kd][1]+' has 2 feet. How many '+hgLgP(kd)+'?','గోడ వెనక కొన్ని '+hgLgP(kd)+' దాక్కున్నాయి. వాటి పాదాలే కనిపిస్తున్నాయి. ఒక్కో '+HG_LGA[kd][5]+' 2 పాదాలు. ఎన్ని '+hgLgP(kd)+'?'),
    why:hgT('Count the feet in twos: '+tw+'. That is '+hgLgN(kd,k)+'. Not '+F+' – that is the feet!','పాదాలను రెండేసి లెక్కపెట్టు: '+tw+'. అంటే '+hgLgN(kd,k)+'. '+F+' కాదు – అవి పాదాలు!'),
    dt:F+' '+hgT('feet','పాదాలు')+' = '+hgLgN(kd,k)}}}
 else{const t=r<.34?'sum':r<.7?'heads':'miss';
  if(t==='sum'){const rows=[[hgPick(['hen','duck'],1)[0],hgRnd(1,4)],[hgPick(['cow','goat','dog'],1)[0],hgRnd(1,4)],[hgPick(['ant','spider'],1)[0],hgRnd(1,3)]],
    sub=rows.map(([k,n])=>n*hgLgL(k)),T=sub.reduce((a,b)=>a+b,0),n=rows.reduce((s,x)=>s+x[1],0),mk=rows[2][0];
   Q={ty:t,rows,sub,T,mk,right:String(T),opts:hgLgOpts(T,[n,T-sub[2],n*4,T-sub[0]]),q:hgT('How many legs altogether?','మొత్తం ఎన్ని కాళ్ళు?'),
    say:hgT('Count the legs of all these animals. '+(mk==='ant'?'An ant':'A spider')+' has '+hgLgL(mk)+' legs. How many legs altogether?','ఈ జంతువులన్నింటి కాళ్ళు లెక్కపెట్టు. '+HG_LGA[mk][5]+' '+hgLgL(mk)+' కాళ్ళు. మొత్తం ఎన్ని కాళ్ళు?'),
    why:rows.map(([k,c],i)=>hgLgN(k,c)+' × '+hgLgL(k)+' = '+sub[i]).join(', ')+'. '+sub.join(' + ')+' = '+T+' '+lg+'.',dt:sub.join(' + ')+' = '+T}}
  else if(t==='heads'){const two=hgPick(['hen','duck'],1)[0],four=hgPick(['cow','goat'],1)[0],Hd=hgRnd(4,9),c=hgRnd(1,Hd-1),h=Hd-c,L=2*h+4*c,ac=Math.random()<.5,ans=ac?c:h,x=L-2*Hd;
   const chk=hgT(' Check: ',' సరిచూడు: ')+h+' × 2 + '+c+' × 4 = '+L+'.';
   Q={ty:t,two,four,Hd,c,h,L,ac,right:String(ans),opts:hgLgOpts(ans,[ac?h:c,x,Math.round(L/4),Math.round(L/2)]),
    q:hgT(Hd+' heads, '+L+' legs. How many '+hgLgP(ac?four:two)+'?',Hd+' తలలు, '+L+' కాళ్ళు. ఎన్ని '+hgLgP(ac?four:two)+'?'),
    say:hgT('On a farm there are only '+hgLgP(two)+' and '+hgLgP(four)+'. Together they have '+Hd+' heads and '+L+' legs. How many '+hgLgP(ac?four:two)+' are there?','ఒక పొలంలో '+hgLgP(two)+', '+hgLgP(four)+' మాత్రమే ఉన్నాయి. అన్నీ కలిపి '+Hd+' తలలు, '+L+' కాళ్ళు. '+hgLgP(ac?four:two)+' ఎన్ని?'),
    why:hgT('Give every animal 2 legs first: '+Hd+' × 2 = '+2*Hd+'. '+L+' − '+2*Hd+' = '+x+' legs are left. Each '+HG_LGA[four][1]+' needs 2 more, so '+x+' ÷ 2 = '+hgLgN(four,c)+(ac?'.':', and '+Hd+' − '+c+' = '+hgLgN(two,h)+'.'),
     'ముందు ప్రతి జంతువుకి 2 కాళ్ళు ఇవ్వు: '+Hd+' × 2 = '+2*Hd+'. '+L+' − '+2*Hd+' = '+x+' కాళ్ళు మిగిలాయి. ఒక్కో '+HG_LGA[four][5]+' ఇంకా 2 కావాలి, కాబట్టి '+x+' ÷ 2 = '+hgLgN(four,c)+(ac?'.':', '+Hd+' − '+c+' = '+hgLgN(two,h)+'.'))+chk,
    dt:h+' '+HG_LGA[two][0]+' + '+c+' '+HG_LGA[four][0]}}
  else{const up=Math.random()<.5,K=up?hgPick(['cow','goat','dog'],1)[0]:hgPick(['hen','duck'],1)[0],X=up?hgPick(['hen','duck'],1)[0]:hgPick(['cow','goat','dog'],1)[0],
    n=up?hgRnd(1,4):hgRnd(2,5),m=up?hgRnd(2,6):hgRnd(1,4),lk=hgLgL(K),lx=hgLgL(X),kn=n*lk,L=kn+m*lx,rest=L-kn;
   Q={ty:t,K,X,n,m,L,right:String(m),opts:hgLgOpts(m,[rest,Math.round(L/lx),m+1]),
    q:hgT(hgLgN(K,n)+' and some '+hgLgP(X)+': '+L+' legs. How many '+hgLgP(X)+'?',hgLgN(K,n)+', కొన్ని '+hgLgP(X)+': '+L+' కాళ్ళు. ఎన్ని '+hgLgP(X)+'?'),
    say:hgT('There '+(n===1?'is ':'are ')+hgLgN(K,n)+' and some '+hgLgP(X)+'. Together they have '+L+' legs. How many '+hgLgP(X)+' are there?','ఇక్కడ '+hgLgN(K,n)+', కొన్ని '+hgLgP(X)+' ఉన్నాయి. అన్నీ కలిపి '+L+' కాళ్ళు. '+hgLgP(X)+' ఎన్ని?'),
    why:hgT('The '+hgLgN(K,n)+(n===1?' has ':' have ')+n+' × '+lk+' = '+kn+' legs. '+L+' − '+kn+' = '+rest+' legs belong to the '+hgLgP(X)+'. Each '+HG_LGA[X][1]+' has '+lx+', so '+rest+' ÷ '+lx+' = '+hgLgN(X,m)+'.',
     n+' '+HG_LGA[K][n===1?3:6]+' కాళ్ళు: '+n+' × '+lk+' = '+kn+'. '+L+' − '+kn+' = '+rest+' కాళ్ళు '+HG_LGA[X][6]+'వి. ఒక్కో '+HG_LGA[X][5]+' '+lx+' కాళ్ళు, కాబట్టి '+rest+' ÷ '+lx+' = '+hgLgN(X,m)+'.'),
    dt:L+' − '+kn+' = '+rest+', '+rest+' ÷ '+lx+' = '+m}}}
 Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,2);
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,lq:Q,wait:0};document.getElementById('hgQ').textContent='🐔 '+Q.q;
 sayFree(Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* an emoji animal at (x, y), size s */
function hgLgEm(c,e,x,y,s){c.fillStyle='#fff';c.font=`900 ${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y)}
/* a bird foot: three toes from the ankle down */
function hgLgFoot(c,x,y,s,M){c.strokeStyle='#FFB74D';c.lineWidth=Math.max(2,M*.007);c.lineCap='round';c.beginPath();c.moveTo(x,y-s);c.lineTo(x,y);
 [-1,0,1].forEach(d=>{c.moveTo(x,y);c.lineTo(x+d*s*.45,y+s*.35)});c.stroke();c.lineCap='butt'}
function hgLegsDraw(c,W,H,M){const q=HG.q;if(!q||!q.lq)return;const Q=q.lq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)},lg=hgT('legs','కాళ్ళు'),
  dot=(x,y,r,t)=>{c.fillStyle='#FFD54F';c.beginPath();c.arc(x,y,r,0,7);c.fill();txt(t,x,y+r*.05,r*1.2,r*1.7,'#3E2723')};
 if(Q.ty==='all'){txt(Q.ks.map(k=>HG_LGA[k][0]+' '+hgLgL(k)+' '+lg).join('  ·  '),W/2,y0+bh*.1,M*.05,W*.84,'#FFF59D',800);
  const n=Q.an.length,s=Math.min(W*.8/n*.62,bh*.3);Q.an.forEach((k,i)=>{const x=W*.1+(i+.5)*W*.8/n,y=y0+bh*.45;hgLgEm(c,HG_LGA[k][0],x,y,s);
   if(done)dot(x,y+s*.78,Math.min(s*.22,M*.045),String(hgLgL(k)))});
  if(done)txt(Q.dt,W/2,y0+bh*.8,M*.06,W*.84,'#FFD54F')}
 else if(Q.ty==='wall'){const wt=y0+bh*.2,wb=y0+bh*.58,gy=y0+bh*.8,k=Q.k,cw=W*.8/k,fs=Math.min(cw*.2,bh*.09);
  if(done)for(let i=0;i<k;i++){const x=W*.1+(i+.5)*cw;hgLgEm(c,HG_LGA[Q.kd][0],x,wt-Math.min(cw*.2,bh*.07),Math.min(cw*.45,bh*.16))}
  c.fillStyle='#8D6E63';c.fillRect(W*.07,wt,W*.86,wb-wt);c.strokeStyle='#5D4037';c.lineWidth=Math.max(1,M*.004);
  const rh=(wb-wt)/4;for(let r=0;r<4;r++){const y=wt+r*rh;c.beginPath();c.moveTo(W*.07,y);c.lineTo(W*.93,y);c.stroke();for(let x=W*.07+(r%2?W*.05:W*.1);x<W*.93;x+=W*.1){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+rh);c.stroke()}}
  c.strokeStyle='#A5D6A7';c.lineWidth=Math.max(2,M*.006);c.beginPath();c.moveTo(W*.06,gy);c.lineTo(W*.94,gy);c.stroke();
  for(let i=0;i<k;i++){const x=W*.1+(i+.5)*cw,g=Math.min(cw*.16,M*.045);hgLgFoot(c,x-g,gy-fs*.35,fs,M);hgLgFoot(c,x+g,gy-fs*.35,fs,M);
   if(done)dot(x,gy+bh*.08,Math.min(cw*.12,M*.035),String(i+1))}}
 else if(Q.ty==='sum'){const mk=Q.mk;txt(HG_LGA[mk][0]+' '+hgLgL(mk)+' '+lg,W/2,y0+bh*.08,M*.048,W*.8,'#FFF59D',800);
  const rh=bh*.24,s=Math.min(rh*.75,W*.5/4.4);Q.rows.forEach(([k,n],i)=>{const y=y0+bh*(.27+i*.24);c.fillStyle='#ffffff10';hgRR(c,W*.06,y-rh*.45,W*.88,rh*.9,M*.02);c.fill();
   for(let j=0;j<n;j++)hgLgEm(c,HG_LGA[k][0],W*.13+j*s*1.1,y,s);
   if(done){c.textAlign='right';txt('× '+hgLgL(k)+' = '+Q.sub[i],W*.92,y,Math.min(s*.6,M*.055),W*.36,'#FFD54F');c.textAlign='center'}})}
 else if(Q.ty==='heads'){const fy=y0+bh*.5,n=Q.Hd,cw=W*.8/n,s=Math.min(cw*.8,bh*.17);
  txt(Q.Hd+' '+hgT('heads','తలలు'),W*.3,y0+bh*.1,M*.055,W*.4,'#FFF59D');txt(Q.L+' '+lg,W*.7,y0+bh*.1,M*.055,W*.4,'#FFF59D');
  for(let i=0;i<n;i++){const x=W*.1+(i+.5)*cw,y=fy-s*.55;if(done)hgLgEm(c,HG_LGA[i<Q.h?Q.two:Q.four][0],x,y,s);
   else{c.fillStyle='#BCAAA4';c.beginPath();c.arc(x,y,s*.4,0,7);c.fill();txt('?',x,y+s*.03,s*.5,s*.6,'#3E2723')}}
  c.fillStyle='#A1887F';c.fillRect(W*.07,fy,W*.86,bh*.07);for(let x=W*.09;x<W*.93;x+=W*.06)c.fillRect(x,fy-bh*.015,W*.025,bh*.25);c.fillRect(W*.07,fy+bh*.14,W*.86,bh*.05);
  if(done)txt(Q.Hd+' × 2 = '+2*Q.Hd+'  ·  '+(Q.L-2*Q.Hd)+' ÷ 2 = '+Q.c,W/2,y0+bh*.8,M*.05,W*.84,'#FFD54F')}
 else{const s=Math.min(W*.8/6,bh*.17),kx=W*.1,y1=y0+bh*.24,y2=y0+bh*.55;
  for(let i=0;i<Q.n;i++)hgLgEm(c,HG_LGA[Q.K][0],kx+(i+.5)*s*1.05,y1,s);
  if(done){c.textAlign='left';txt('= '+Q.n*hgLgL(Q.K)+' '+lg,kx+Q.n*s*1.05+W*.02,y1,M*.045,W*.92-(kx+Q.n*s*1.05+W*.02),'#FFD54F',800);c.textAlign='center'}
  if(done)for(let i=0;i<Q.m;i++)hgLgEm(c,HG_LGA[Q.X][0],kx+(i+.5)*s*1.05,y2,s);
  else{c.fillStyle='#ffffff22';hgRR(c,kx,y2-s*.55,W*.8,s*1.1,s*.3);c.fill();txt('? '+HG_LGA[Q.X][0],W/2,y2,s*.8,W*.7,'#FFD54F')}
  txt(hgT('Altogether','మొత్తం')+': '+Q.L+' '+lg,W/2,y0+bh*.8,M*.055,W*.84,'#FFF59D')}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='all'?hgT('👀 Count the legs, not the animals!','👀 జంతువులను కాదు, కాళ్ళను లెక్కపెట్టు!'):Q.ty==='wall'?hgT('👀 Count the feet in twos!','👀 పాదాలను రెండేసి లెక్కపెట్టు!')
  :Q.ty==='sum'?hgT('🤔 How many legs in each row?','🤔 ఒక్కో వరుసలో ఎన్ని కాళ్ళు?'):Q.ty==='heads'?hgT('🤔 Give every animal 2 legs first','🤔 ముందు ప్రతి జంతువుకి 2 కాళ్ళు ఇవ్వు'):hgT('🤔 Take away the legs you know','🤔 తెలిసిన కాళ్ళు తీసేయి');
 if(done&&Q.ty==='all')return;
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
