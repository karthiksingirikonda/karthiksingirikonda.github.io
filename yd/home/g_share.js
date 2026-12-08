/* 🏠 Home Game "share" – loaded on demand by home.js (needs home/hg.js first). */
/* 🍬 Fair Share: things are shared out equally (the same for everyone). Stomp the answer.
   Ditya: put the laddus on 2 or 3 plates, the same on each – how many on each plate? (trap: all of them), and
   "the red plate has 2, the blue plate has 5 – how many more for red, to make it fair?" (trap: the bigger number). The choices are read out.
   Yuvaan: sharing with something left over – how many autos are needed (the children left over need ONE MORE auto; trap: forgetting them),
   how many boxes are filled full (the left-over laddus can't fill a box; trap: one too many), how many are left over (always less than the
   number of friends; trap: how many each got), and backwards: each got 6 and 3 were left – how many at the start? (trap: forgetting the 3).
   Before the answer the things lie in plain rows of 10; after it they jump into their groups and the left-over ones glow. */
const HG_SHK=[['🟠','laddus','లడ్డూలు'],['🍪','biscuits','బిస్కెట్లు'],['🍌','bananas','అరటిపండ్లు'],['🍬','sweets','స్వీట్లు'],['🥭','mangoes','మామిడిపండ్లు'],['🍓','strawberries','స్ట్రాబెర్రీలు']];
/* Yuvaan's stories. up: a ride – the left-over people need one more; [vehicle emoji, en one, en many, te "in each", te "how many", te "in q", te "one more", k choices, en trip, te trip] */
const HG_SHU=[['🛺','auto','autos','ఒక్కో ఆటోలో','ఎన్ని ఆటోలు','ఆటోల్లో','ఇంకో ఆటో',[3],'children are going to the park','మంది పిల్లలు పార్కుకు వెళ్తున్నారు','children','మంది'],
 ['🚣','boat','boats','ఒక్కో పడవలో','ఎన్ని పడవలు','పడవల్లో','ఇంకో పడవ',[4,5,6],'people are going on a boat ride','మంది పడవ సవారీకి వెళ్తున్నారు','people','మంది'],
 ['🚗','car','cars','ఒక్కో కారులో','ఎన్ని కార్లు','కార్లలో','ఇంకో కారు',[4],'children are going to a birthday party','మంది పిల్లలు పుట్టినరోజు పార్టీకి వెళ్తున్నారు','children','మంది'],
 ['🎡','giant-wheel seat','giant-wheel seats','ఒక్కో రాట్నం సీటులో','ఎన్ని రాట్నం సీట్లు','సీట్లలో','ఇంకో సీటు',[4,6],'children want a giant-wheel ride','మంది పిల్లలు రంగుల రాట్నం ఎక్కాలనుకుంటున్నారు','children','మంది']];
/* down: fill full – the left-over things are not enough for one more; [thing emoji, holder emoji, en story(N,k), te story(N,k), en q, te q, en holders, te holders, en things, te things, k choices] */
const HG_SHD=[['🟠','📦',(N,k)=>'Amma made '+N+' laddus. She puts '+k+' laddus in each box. How many boxes are filled full?',(N,k)=>'అమ్మ '+N+' లడ్డూలు చేసింది. ఒక్కో పెట్టెలో '+k+' లడ్డూలు పెడుతుంది. ఎన్ని పెట్టెలు పూర్తిగా నిండుతాయి?','How many full boxes?','ఎన్ని పెట్టెలు నిండుతాయి?','boxes','పెట్టెలు','laddus','లడ్డూలు',[4,6]],
 ['🌼','💐',(N,k)=>'Ammamma has '+N+' flowers. Each garland needs '+k+' flowers. How many full garlands can she make?',(N,k)=>'అమ్మమ్మ దగ్గర '+N+' పువ్వులు ఉన్నాయి. ఒక్కో దండకు '+k+' పువ్వులు కావాలి. ఎన్ని పూర్తి దండలు చేయగలదు?','How many full garlands?','ఎన్ని పూర్తి దండలు?','garlands','దండలు','flowers','పువ్వులు',[5,6]],
 ['🥚','🧺',(N,k)=>'The shop has '+N+' eggs. Each tray holds '+k+' eggs. How many trays are filled full?',(N,k)=>'కొట్టులో '+N+' గుడ్లు ఉన్నాయి. ఒక్కో ట్రేలో '+k+' గుడ్లు పడతాయి. ఎన్ని ట్రేలు పూర్తిగా నిండుతాయి?','How many full trays?','ఎన్ని ట్రేలు నిండుతాయి?','trays','ట్రేలు','eggs','గుడ్లు',[6]]];
function hgShOpts(r,tr){const o=[r];tr.concat([r+1,r-1,r+2,r+3]).forEach(t=>{if(o.length<3&&t>0&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgShareQ(){if(!HG)return;const kid=HG.kid,te=LLANG==='te';let Q;const r=Math.random();
 if(kid){const K=HG_SHK[hgRnd(0,HG_SHK.length-1)],nm=te?K[2]:K[1];
  if(r<.55){/* the same on every plate */
   const P=Math.random()<.6?2:3,e=hgRnd(1,P===2?5:3),N=P*e,parts=Array(P).fill(e);
   Q={ty:'each',ic:K[0],N,P,e,right:String(e),opts:hgShOpts(e,[N,e+1]),q:hgT('How many on each plate?','ఒక్కో ప్లేట్‌లో ఎన్ని?'),
    say:hgT('Here are '+N+' '+nm+'. Put them on '+P+' plates, the same on every plate. How many on each plate?','ఇక్కడ '+N+' '+nm+' ఉన్నాయి. వాటిని '+P+' ప్లేట్లలో, అన్నింట్లో సమానంగా పెట్టు. ఒక్కో ప్లేట్‌లో ఎన్ని వస్తాయి?'),
    why:hgT(N+' '+nm+' on '+P+' plates: '+e+' on each plate. '+parts.join(' and ')+' make '+N+'!',N+' '+nm+', '+P+' ప్లేట్లు: ఒక్కో ప్లేట్‌లో '+e+'. '+parts.join(', ')+' కలిపితే '+N+'!')}}
  else{/* how many more to make it fair? */
   const a=hgRnd(1,4),d=hgRnd(1,3),b=a+d,has=n=>n===1?hgT('has 1','లో 1 ఉంది'):hgT('has '+n,'లో '+n+' ఉన్నాయి');
   Q={ty:'match',ic:K[0],a,b,d,side:hgRnd(0,1),right:String(d),opts:hgShOpts(d,[b,a===d?d+1:a]),q:hgT('How many more for the red plate?','ఎరుపు ప్లేట్‌కి ఇంకా ఎన్ని?'),
    say:hgT('The red plate '+has(a)+'. The blue plate '+has(b)+'. How many more does the red plate need, so both are the same?','ఎరుపు ప్లేట్'+has(a)+'. నీలం ప్లేట్'+has(b)+'. రెండూ సమానం కావాలంటే ఎరుపు ప్లేట్‌కి ఇంకా ఎన్ని కావాలి?'),
    why:hgT(a+' and '+d+' more make '+b+'. Now both plates have '+b+' – fair!',a+', ఇంకా '+d+' కలిపితే '+b+'. ఇప్పుడు రెండు ప్లేట్లలో '+b+' – సమానం!')}}}
 else{const k0=()=>hgRnd(3,6);
  if(r<.28){/* one more for the left-over people */
   const S=HG_SHU[hgRnd(0,HG_SHU.length-1)],k=S[7][hgRnd(0,S[7].length-1)],q=hgRnd(3,8),rm=hgRnd(1,k-1),N=k*q+rm;
   Q={ty:'up',ic:'🧒',box:S[0],N,k,qq:q,rm,right:String(q+1),opts:hgShOpts(q+1,[q,q+2]),q:hgT('How many '+S[2]+' are needed?',S[4]+' కావాలి?'),
    say:hgT(N+' '+S[8]+'. Each '+S[1]+' takes '+k+' '+S[10]+'. How many '+S[2]+' are needed so that nobody is left behind?',N+' '+S[9]+'. '+S[3]+' '+k+' '+S[11]+' పడతారు. ఎవరూ మిగిలిపోకుండా '+S[4]+' కావాలి?'),
    why:hgT(k+' × '+q+' = '+k*q+', so '+q+' '+S[2]+' carry '+k*q+'. '+rm+' still '+(rm>1?'wait':'waits')+', so one more '+S[1]+': '+(q+1)+' '+S[2]+'!',k+' × '+q+' = '+k*q+', అంటే '+q+' '+S[5]+' '+k*q+' మంది వెళ్తారు. ఇంకా '+rm+' మంది మిగిలారు, అందుకే '+S[6]+': మొత్తం '+(q+1)+' '+S[4].replace('ఎన్ని ','')+'!')}}
  else if(r<.52){/* only the full ones count */
   const S=HG_SHD[hgRnd(0,HG_SHD.length-1)],k=S[10][hgRnd(0,S[10].length-1)],q=hgRnd(3,8),rm=hgRnd(1,k-1),N=k*q+rm;
   Q={ty:'down',ic:S[0],box:S[1],N,k,qq:q,rm,right:String(q),opts:hgShOpts(q,[q+1,rm===q?q+2:rm]),q:hgT(S[4],S[5]),say:hgT(S[2](N,k),S[3](N,k)),
    why:hgT(k+' × '+q+' = '+k*q+' fills '+q+' '+S[6]+'. The '+rm+' left over are not enough for one more, so '+q+' full '+S[6]+'.',k+' × '+q+' = '+k*q+' తో '+q+' '+S[7]+' నిండుతాయి. మిగిలిన '+rm+' '+S[9]+' ఇంకోదానికి సరిపోవు, అందుకే '+q+' '+S[7]+' మాత్రమే.')}}
  else if(r<.76){/* how many are left over? */
   const K=HG_SHK[hgRnd(0,HG_SHK.length-1)],nm=te?K[2]:K[1],k=k0(),q=hgRnd(3,8),rm=hgRnd(1,k-1),N=k*q+rm;
   Q={ty:'left',ic:K[0],box:'🧒',N,k,qq:q,rm,right:String(rm),opts:hgShOpts(rm,[q,k-rm===rm?rm+2:k-rm]),q:hgT('How many are left over?','ఎన్ని మిగులుతాయి?'),
    say:hgT(N+' '+nm+' are shared equally among '+k+' friends – each gets as many as possible. How many are left over?',N+' '+nm+' '+k+' మంది స్నేహితులకు సమానంగా పంచాలి – ఒక్కొక్కరికి వీలైనన్ని. ఎన్ని మిగులుతాయి?'),
    why:hgT(k+' × '+q+' = '+k*q+', so each friend gets '+q+'. '+N+' − '+k*q+' = '+rm+' left over. What is left over is always less than '+k+' – or everyone could get one more!',k+' × '+q+' = '+k*q+', అంటే ఒక్కొక్కరికి '+q+'. '+N+' − '+k*q+' = '+rm+' మిగులుతాయి. మిగిలేవి ఎప్పుడూ '+k+' కంటే తక్కువే – లేకపోతే అందరికీ ఇంకోటి ఇవ్వొచ్చు!')}}
  else{/* backwards: how many at the start? */
   const K=HG_SHK[hgRnd(0,HG_SHK.length-1)],nm=te?K[2]:K[1],k=hgRnd(3,5),q=hgRnd(3,7),rm=hgRnd(1,k-1),N=k*q+rm;
   Q={ty:'back',ic:K[0],box:'🧒',N,k,qq:q,rm,right:String(N),opts:hgShOpts(N,[k*q,k+q+rm]),q:hgT('How many at the start?','మొదట ఎన్ని ఉన్నాయి?'),
    say:hgT('Some '+nm+' were shared equally among '+k+' friends. Each friend got '+q+', and '+rm+' '+(rm>1?'were':'was')+' left over. How many '+nm+' were there at the start?','కొన్ని '+nm+' '+k+' మంది స్నేహితులకు సమానంగా పంచారు. ఒక్కొక్కరికి '+q+' వచ్చాయి, '+rm+' మిగిలాయి. మొదట ఎన్ని '+nm+' ఉన్నాయి?'),
    why:hgT(k+' friends × '+q+' each = '+k*q+'. Add the '+rm+' left over: '+k*q+' + '+rm+' = '+N+'.',k+' మంది × ఒక్కొక్కరికి '+q+' = '+k*q+'. మిగిలిన '+rm+' కలుపు: '+k*q+' + '+rm+' = '+N+'.')}}}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,4);
 HG.q={right:Q.right,why:Q.why,sq:Q,wait:0};document.getElementById('hgQ').textContent='🍬 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* one emoji, centred at (x,y), size s (an opaque fill first – a see-through fillStyle fades colour emoji) */
function hgShEm(c,e,x,y,s){c.fillStyle='#000';c.font=`${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y)}
/* a plate seen from the side: an ellipse with a coloured rim */
function hgShPlate(c,x,y,w,rim,M){c.fillStyle='#ECEFF1';c.beginPath();c.ellipse(x,y,w/2,w*.2,0,0,7);c.fill();c.lineWidth=Math.max(3,M*.009);c.strokeStyle=rim;c.stroke()}
function hgShareDraw(c,W,H,M){const q=HG.q;if(!q||!q.sq)return;const Q=q.sq,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now(),gl=.6+.4*Math.sin(now/160);
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(Q.ty==='each'){/* the things in a row on top; plates below – after the answer the things sit on the plates */
  const P=Q.P,pw=Math.min(W*.84/P*.86,bh*.6),py=y0+bh*.66,s=Math.min(W*.84/Math.max(Q.N,5),bh*.17,pw/Math.min(Q.e,3)*.8);
  for(let p=0;p<P;p++){const px=W/2+(p-(P-1)/2)*W*.84/P;hgShPlate(c,px,py,pw,HG_COL[[1,2,4][p]],M);
   if(done)for(let i=0;i<Q.e;i++){const cols=Math.min(Q.e,3),rr=Math.floor(i/cols),cc=i%cols,inRow=Math.min(cols,Q.e-rr*cols);hgShEm(c,Q.ic,px+(cc-(inRow-1)/2)*s*.95,py-s*.25-rr*s*.7,s)}}
  if(!done)for(let i=0;i<Q.N;i++)hgShEm(c,Q.ic,W/2+(i-(Q.N-1)/2)*Math.min(s*1.05,W*.84/Q.N),y0+bh*.24,s)}
 else if(Q.ty==='match'){/* red plate and blue plate; after the answer the missing ones glow on the red plate */
  const pw=Math.min(W*.36,bh*.62),py=y0+bh*.62,s=Math.min(pw/4.6,bh*.13),xs=[W*.27,W*.73],rx=xs[Q.side],bx=xs[1-Q.side];
  const pile=(x,n,from,gn)=>{for(let i=0;i<n;i++){const j=from+i,rr=Math.floor(j/4),cc=j%4,inRow=Math.min(4,Q.b-rr*4),px=x+(cc-(inRow-1)/2)*s*.95,py2=py-s*.25-rr*s*.72;
    if(gn){c.globalAlpha=gl;c.fillStyle='#FFD54F55';c.beginPath();c.arc(px,py2,s*.55,0,7);c.fill()}hgShEm(c,Q.ic,px,py2,s);c.globalAlpha=1}};
  hgShPlate(c,rx,py,pw,'#E53935',M);hgShPlate(c,bx,py,pw,'#1E88E5',M);pile(rx,Q.a,0);pile(bx,Q.b,0);if(done)pile(rx,Q.d,Q.a,1);
  c.fillStyle='#ffffffcc';hgFitF(c,'= ?',M*.06,W*.1,900);c.fillText(done?'=':'≠',W/2,py-s*.3)}
 else{/* Yuvaan: a card with the rule on top; the things in rows of 10, or after the answer in their groups */
  const k=Q.k,N=Q.N,qq=Q.qq,rm=Q.rm,ty=Q.ty,top=y0+bh*.09;
  const card=ty==='up'?Q.box+' = '+k+' 🧒':ty==='down'?Q.box+' = '+k+' '+Q.ic:ty==='left'?k+' 🧒 · '+hgT('same for all','అందరికీ సమానం'):k+' 🧒 × '+qq+' '+Q.ic+'  + '+rm+' '+hgT('left','మిగిలినవి');
  c.fillStyle='#FFE082';hgFitF(c,card,M*.055,W*.84,800);c.fillText(card,W/2,top);
  const gy=y0+bh*.19,gh=bh*.72;
  if(!done&&ty!=='back'){const cols=10,rows=Math.ceil(N/cols),s=Math.min(W*.84/cols,gh/rows,M*.075);
   for(let i=0;i<N;i++){const rr=Math.floor(i/cols),cc=i%cols;hgShEm(c,Q.ic,W/2+(cc-(cols-1)/2)*s,gy+s/2+rr*s,s*.86)}
   c.fillStyle='#ffffffaa';hgFitF(c,hgT('All together: ','మొత్తం: ')+N,M*.045,W*.84,800);c.fillText(hgT('All together: ','మొత్తం: ')+N,W/2,y0+bh*.94)}
  else if(!done){/* backwards: the friends with their share, the left-over pile, and a "?" for the start */
   const s=Math.min(W*.8/(k+1.6),gh*.3,M*.13);for(let i=0;i<k;i++){const x=W/2+(i-k/2)*s*1.15;hgShEm(c,'🧒',x,gy+gh*.25,s);c.fillStyle='#fff';hgFitF(c,qq+' '+Q.ic,s*.42,s*1.1,800);c.fillText(qq+' '+Q.ic,x,gy+gh*.25+s*.78)}
   const lx=W/2+(k/2)*s*1.15+s*.2;for(let i=0;i<rm;i++)hgShEm(c,Q.ic,lx,gy+gh*.12+i*s*.42,s*.45);
   c.fillStyle='#FFD54F';c.font=`900 ${Math.round(Math.min(gh*.3,M*.12))}px system-ui`;c.fillText('? '+Q.ic,W/2,gy+gh*.72)}
  else{/* the answer: one row per group (the holder at the left), the left-over row glows */
   const rows=qq+1,s=Math.min(W*.8/(k+1.6),gh/rows,M*.075),x0=W/2-(k+1.3)*s/2;
   for(let g=0;g<rows;g++){const y=gy+s/2+g*s,last=g===qq,n=last?rm:k,hx=x0+s*.5;
    if(last){c.globalAlpha=gl;c.setLineDash([s*.2,s*.12]);c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.005);hgRR(c,x0+s*1.1,y-s*.46,k*s+s*.1,s*.92,s*.2);c.stroke();c.setLineDash([]);c.globalAlpha=1}
    else{c.fillStyle='#ffffff18';hgRR(c,x0+s*1.1,y-s*.46,k*s+s*.1,s*.92,s*.2);c.fill()}
    if(!last||ty==='up')hgShEm(c,ty==='left'||ty==='back'?'🧒':Q.box,hx,y,s*.8);
    if(last&&ty!=='up'){c.fillStyle='#FFD54F';hgFitF(c,'+'+rm,s*.55,s*1,900);c.fillText('+'+rm,hx,y)}
    for(let i=0;i<n;i++)hgShEm(c,Q.ic,x0+s*1.15+(i+.5)*s,y,s*.8)}}}
 const tt=done?'✅ '+Q.right:HG.kid?(Q.ty==='each'?hgT('👀 The same on every plate','👀 అన్ని ప్లేట్లలో సమానంగా'):hgT('👀 Make both plates the same','👀 రెండు ప్లేట్లు సమానం చేయి')):null;
 if(tt&&(done||HG.kid)){c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.06:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}}
