/* 🏠 Home Game "age" – loaded on demand by home.js (needs home/hg.js first). */
/* 🎂 How Old?: birthdays, candles and ages. Stomp the answer.
   Ditya: a birthday cake with candles – how old on the next birthday / how old last year? (traps: the age today, two years on),
   and two children with their cakes – who is older? (count the candles; trap: the bigger child is often the younger one; sometimes the same age).
   The choices are read out.
   Yuvaan: a child and a grown-up – when the child is f, how old is the grown-up? / how old was the grown-up when the child was born?
   (everyone gets older by the same years, the gap never changes; traps: adding the child's new age, the age now),
   two children's ages added together in t years / t years ago (traps: only t added once – both grow), and
   "x years ago she was p – how old in y years?" (find the age now first; traps: jumping from p straight to the future, the age now).
   After the answer the board shows the working. */
/* children: [emoji, name, తెలుగు name, తెలుగు "to" (…కి)]; grown-ups: [emoji, name, తెలుగు, …కి, youngest age, oldest age] */
const HG_AGK=[['👦','Kiran','కిరణ్','కిరణ్‌కి'],['👦','Ravi','రవి','రవికి'],['👧','Sita','సీత','సీతకి'],['👧','Anu','అను','అనుకి'],['🧒','Chinnu','చిన్ను','చిన్నుకి'],['👧','Meena','మీనా','మీనాకి']];
const HG_AGG=[['👩','Amma','అమ్మ','అమ్మకి',28,40],['👨','Nanna','నాన్న','నాన్నకి',30,42],['🧔','Mamayya','మామయ్య','మామయ్యకి',26,38],['👵','Ammamma','అమ్మమ్మ','అమ్మమ్మకి',55,70],['👴','Tatayya','తాతయ్య','తాతయ్యకి',58,72]];
const hgAgN=p=>hgT(p[1],p[2]),hgAgY=n=>n+' '+hgT(n===1?'year':'years',n===1?'ఏడాది':'ఏళ్ళు');
function hgAgOpts(r,tr){const o=[r];tr.forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});for(let d=1;o.length<3;d++)[r+d,r-d].forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgAgeQ(){if(!HG)return;const kid=HG.kid,r=Math.random();let Q;
 if(kid){
  if(r<.5){const P=hgPick(HG_AGK,1)[0],nx=Math.random()<.65,N=nx?hgRnd(2,7):hgRnd(3,8),R=nx?N+1:N-1,nm=hgAgN(P),nd=hgT(P[1],P[3]);
   Q={ty:'cake',P,N,nx,right:String(R),opts:hgAgOpts(R,nx?[N,N+2]:[N,N+1]),
    q:nx?hgT(nm+' is '+N+' today. How old on the next birthday?','ఈరోజు '+nd+' '+N+' ఏళ్ళు. తర్వాతి పుట్టినరోజుకి ఎన్ని ఏళ్ళు?'):hgT(nm+' is '+N+' today. How old was '+nm+' last year?','ఈరోజు '+nd+' '+N+' ఏళ్ళు. పోయిన ఏడాది ఎన్ని ఏళ్ళు?'),
    say:hgT('It is '+nm+'\'s birthday! Count the candles on the cake. '+(nx?'How old will '+nm+' be on the next birthday?':'How old was '+nm+' last year?'),'ఈరోజు '+nm+' పుట్టినరోజు! కేక్ మీద కొవ్వొత్తులు లెక్కపెట్టు. '+(nx?'తర్వాతి పుట్టినరోజుకి '+nd+' ఎన్ని ఏళ్ళు వస్తాయి?':'పోయిన ఏడాది '+nd+' ఎన్ని ఏళ్ళు?')),
    why:nx?hgT('Every birthday we get 1 year older: '+N+' + 1 = '+R+'. One more candle next year!','ప్రతి పుట్టినరోజుకి 1 ఏడాది పెద్దవుతాం: '+N+' + 1 = '+R+'. వచ్చే ఏడాది ఇంకో కొవ్వొత్తి!')
     :hgT('Last year is one birthday back: '+N+' − 1 = '+R+'. One candle less!','పోయిన ఏడాది అంటే ఒక పుట్టినరోజు వెనక్కి: '+N+' − 1 = '+R+'. ఒక కొవ్వొత్తి తక్కువ!'),dt:N+(nx?' + 1 = ':' − 1 = ')+R}}
  else{const[A,B]=hgPick(HG_AGK,2),same=Math.random()<.2;let a,b;do{a=hgRnd(2,8);b=same?a:hgRnd(2,8)}while(!same&&a===b);
   const R=a===b?'s':a>b?'a':'b',old=R==='a'?A:B,yng=R==='a'?B:A,big=R!=='s'&&Math.random()<.6?yng:hgPick([A,B],1)[0],fool=R!=='s'&&big===yng;
   Q={ty:'older',A,B,a,b,big,right:R,opts:[{l:hgAgN(A),ans:'a',c:'#1E88E5'},{l:hgAgN(B),ans:'b',c:'#EC407A'},{l:hgT('Same age','ఒకే వయసు'),ans:'s',c:'#43A047'}],noShuf:1,q:hgT('Who is older?','ఎవరు పెద్ద?'),
    say:hgT('Count the candles on each cake. Who is older?','ఒక్కో కేక్ మీద కొవ్వొత్తులు లెక్కపెట్టు. ఎవరు పెద్ద?'),
    why:R==='s'?hgT('Both cakes have '+a+' candles – they are the same age, like twins!','రెండు కేకుల మీదా '+a+' కొవ్వొత్తులు – ఇద్దరిదీ ఒకే వయసు, కవలల్లాగా!')
     :hgT(hgAgN(A)+' has '+a+' candles and '+hgAgN(B)+' has '+b+'. '+Math.max(a,b)+' is more, so '+hgAgN(old)+' is older'+(fool?' – looking bigger does not make you older!':'!'),
      A[3]+' '+a+' కొవ్వొత్తులు, '+B[3]+' '+b+'. '+Math.max(a,b)+' ఎక్కువ, అందుకే '+old[2]+' పెద్ద'+(fool?' – పెద్దగా కనిపిస్తే పెద్దవాళ్ళు కాదు!':'!')),
    dt:a+(a===b?' = ':a>b?' > ':' < ')+b}}}
 else{const t=r<.36?'gap':r<.68?'sum':'then';
  if(t==='gap'){const K=hgPick(HG_AGK,1)[0],G=hgPick(HG_AGG,1)[0],k=hgRnd(5,12);let g;do{g=hgRnd(G[4],G[5])}while(g-k<18);const born=Math.random()<.4,y=hgRnd(3,12),f=k+y,gp=g-k,kn=hgAgN(K),gn=hgAgN(G),kd=hgT(K[1],K[3]),gd=hgT(G[1],G[3]);
   const hs=hgT(kn+' is '+k+' years old and '+gn+' is '+g+'. ',kd+' '+k+' ఏళ్ళు, '+gd+' '+g+' ఏళ్ళు. ');
   if(born)Q={ty:t,K,G,k,g,born,right:String(gp),opts:hgAgOpts(gp,[g,g+k,k]),q:hgT('How old was '+gn+' when '+kn+' was born?',K[2]+' పుట్టినప్పుడు '+gd+' ఎన్ని ఏళ్ళు?'),
    say:hs+hgT('How old was '+gn+' when '+kn+' was born?',K[2]+' పుట్టినప్పుడు '+gd+' ఎన్ని ఏళ్ళు?'),
    why:hgT(kn+' was born '+k+' years ago. '+gn+' was '+k+' years younger then: '+g+' − '+k+' = '+gp+'. The age gap never changes!',K[2]+' పుట్టి '+k+' ఏళ్ళు అయింది. అప్పుడు '+gd+' '+k+' ఏళ్ళు తక్కువ: '+g+' − '+k+' = '+gp+'. వయసు తేడా ఎప్పటికీ మారదు!'),dt:g+' − '+k+' = '+gp};
   else Q={ty:t,K,G,k,g,f,y,born,right:String(g+y),opts:hgAgOpts(g+y,[g+f,gp,g]),q:hgT('When '+kn+' is '+f+', how old is '+gn+'?',kd+' '+f+' ఏళ్ళు వచ్చినప్పుడు '+gd+' ఎన్ని ఏళ్ళు?'),
    say:hs+hgT('When '+kn+' is '+f+', how old will '+gn+' be?',kd+' '+f+' ఏళ్ళు వచ్చినప్పుడు '+gd+' ఎన్ని ఏళ్ళు ఉంటాయి?'),
    why:hgT(kn+' grows from '+k+' to '+f+': that is '+f+' − '+k+' = '+y+' years. '+gn+' also grows '+y+' years: '+g+' + '+y+' = '+(g+y)+'. The gap stays '+gp+' years!',
     K[2]+' వయసు '+k+' నుంచి '+f+' అవుతుంది: '+f+' − '+k+' = '+y+' ఏళ్ళు. '+gd+' కూడా '+y+' ఏళ్ళు పెరుగుతాయి: '+g+' + '+y+' = '+(g+y)+'. ఇద్దరి తేడా ఎప్పుడూ '+gp+' ఏళ్ళే!'),dt:g+' + '+y+' = '+(g+y)}}
  else if(t==='sum'){const[A,B]=hgPick(HG_AGK,2),a=hgRnd(4,12),b=hgRnd(3,12),fw=Math.random()<.72,y=fw?hgRnd(2,6):hgRnd(2,Math.min(a,b)-1),S=a+b,R=fw?S+2*y:S-2*y,an=hgAgN(A),bn=hgAgN(B);
   Q={ty:t,A,B,a,b,y,fw,S,right:String(R),opts:hgAgOpts(R,fw?[S+y,S]:[S-y,S]),q:hgT('Together now '+S+'. Together '+(fw?'in '+y+' years?':y+' years ago?'),'ఇప్పుడు కలిపి '+S+'. '+(fw?y+' ఏళ్ళ తర్వాత':y+' ఏళ్ళ క్రితం')+' కలిపి ఎన్ని?'),
    say:hgT(an+' is '+a+' and '+bn+' is '+b+'. Together they are '+S+' years old. '+(fw?'How old will they be together in '+y+' years?':'How old were they together '+y+' years ago?'),
     A[3]+' '+a+' ఏళ్ళు, '+B[3]+' '+b+' ఏళ్ళు. ఇద్దరూ కలిపి '+S+' ఏళ్ళు. '+(fw?y+' ఏళ్ళ తర్వాత ఇద్దరూ కలిపి ఎన్ని ఏళ్ళు?':y+' ఏళ్ళ క్రితం ఇద్దరూ కలిపి ఎన్ని ఏళ్ళు?')),
    why:fw?hgT('In '+y+' years, both grow '+y+' years: '+a+' + '+y+' = '+(a+y)+' and '+b+' + '+y+' = '+(b+y)+'. Together '+(a+y)+' + '+(b+y)+' = '+R+'. That is '+S+' + '+y+' + '+y+'!',
      y+' ఏళ్ళలో ఇద్దరూ '+y+' ఏళ్ళు పెరుగుతారు: '+a+' + '+y+' = '+(a+y)+', '+b+' + '+y+' = '+(b+y)+'. కలిపి '+(a+y)+' + '+(b+y)+' = '+R+'. అంటే '+S+' + '+y+' + '+y+'!')
     :hgT(y+' years ago, both were '+y+' years younger: '+a+' − '+y+' = '+(a-y)+' and '+b+' − '+y+' = '+(b-y)+'. Together '+(a-y)+' + '+(b-y)+' = '+R+'.',
      y+' ఏళ్ళ క్రితం ఇద్దరూ '+y+' ఏళ్ళు చిన్నవాళ్ళు: '+a+' − '+y+' = '+(a-y)+', '+b+' − '+y+' = '+(b-y)+'. కలిపి '+(a-y)+' + '+(b-y)+' = '+R+'.'),
    dt:S+(fw?' + ':' − ')+y+(fw?' + ':' − ')+y+' = '+R}}
  else{const A=hgPick(HG_AGK,1)[0],x=hgRnd(2,6),p=hgRnd(2,9),y=hgRnd(2,8),n=p+x,R=n+y,an=hgAgN(A),ad=hgT(A[1],A[3]);
   Q={ty:t,A,x,p,y,n,right:String(R),opts:hgAgOpts(R,[p+y,n,R+x]),q:hgT(x+' years ago '+an+' was '+p+'. How old '+y+' years from now?',x+' ఏళ్ళ క్రితం '+ad+' '+p+' ఏళ్ళు. ఇప్పటి నుంచి '+y+' ఏళ్ళకి ఎన్ని?'),
    say:hgT(x+' years ago, '+an+' was '+p+' years old. How old will '+an+' be '+y+' years from now?',x+' ఏళ్ళ క్రితం '+ad+' '+p+' ఏళ్ళు. ఇప్పటి నుంచి '+y+' ఏళ్ళ తర్వాత '+ad+' ఎన్ని ఏళ్ళు?'),
    why:hgT('First find the age now: '+p+' + '+x+' = '+n+'. Then '+y+' years later: '+n+' + '+y+' = '+R+'. Do not jump from '+p+' straight to the future!','ముందు ఇప్పటి వయసు కనిపెట్టు: '+p+' + '+x+' = '+n+'. తర్వాత '+y+' ఏళ్ళకి: '+n+' + '+y+' = '+R+'. '+p+' నుంచి నేరుగా భవిష్యత్తుకు దూకకు!'),
    dt:p+' + '+x+' + '+y+' = '+R}}}
 if(!Q.noShuf)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,6);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,aq:Q,wait:0};document.getElementById('hgQ').textContent='🎂 '+Q.q;
 sayFree(Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* a cake with n candles centred at x, its top at y, width w; add = one new glowing candle, drop = the last candle crossed out */
function hgAgCake(c,x,y,w,n,M,add,drop){const h=w*.42,tot=n+(add?1:0),cw=Math.max(2,w*.035),ch=w*.2,gap=w*.8/Math.max(tot,1);
 c.fillStyle='#F8BBD0';hgRR(c,x-w/2,y,w,h*.55,w*.06);c.fill();c.fillStyle='#8D6E63';hgRR(c,x-w/2,y+h*.45,w,h*.55,w*.04);c.fill();
 c.fillStyle='#FFF';for(let i=0;i<6;i++){c.beginPath();c.arc(x-w/2+w*(i+.5)/6,y+h*.52,w*.045,0,7);c.fill()}
 for(let i=0;i<tot;i++){const cx=x-w*.4+gap*(i+.5),nw=add&&i===tot-1,dr=drop&&i===tot-1;c.globalAlpha=dr?.35:1;
  c.fillStyle=nw?'#FFD54F':['#42A5F5','#66BB6A','#EF5350','#AB47BC'][i%4];c.fillRect(cx-cw/2,y-ch,cw,ch);
  c.fillStyle='#FFB300';c.beginPath();c.ellipse(cx,y-ch-cw*1.1,cw*.8,cw*1.5,0,0,7);c.fill();c.globalAlpha=1;
  if(nw){c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.004);c.beginPath();c.arc(cx,y-ch*.6,ch*.75,0,7);c.stroke()}
  if(dr){c.strokeStyle='#FF5252';c.lineWidth=Math.max(2,M*.006);c.beginPath();c.moveTo(cx-ch*.4,y-ch*1.3);c.lineTo(cx+ch*.4,y);c.moveTo(cx+ch*.4,y-ch*1.3);c.lineTo(cx-ch*.4,y);c.stroke()}}}
function hgAgEm(c,e,x,y,s){c.fillStyle='#fff';c.font=`900 ${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y)}
function hgAgeDraw(c,W,H,M){const q=HG.q;if(!q||!q.aq)return;const Q=q.aq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)},yr=hgT('years','ఏళ్ళు'),
  tag=(t,x,y,fs,col,bg)=>{c.font=`900 ${Math.round(fs)}px system-ui,"Noto Sans Telugu"`;const w=c.measureText(t).width+fs*.8;c.fillStyle=bg||'#00000066';hgRR(c,x-w/2,y-fs*.7,w,fs*1.4,fs*.4);c.fill();c.fillStyle=col||'#FFF59D';c.fillText(t,x,y)};
 if(Q.ty==='cake'){const w=Math.min(W*.62,bh*.9);hgAgEm(c,Q.P[0],W/2,y0+bh*.16,Math.min(bh*.2,W*.16));txt(hgAgN(Q.P),W/2,y0+bh*.31,M*.045,W*.5,'#FFF59D',800);
  hgAgCake(c,W/2,y0+bh*.55,w,Q.N,M,done&&Q.nx,done&&!Q.nx);if(done)txt(Q.dt,W/2,y0+bh*.86,M*.06,W*.84,'#FFD54F')}
 else if(Q.ty==='older'){[[Q.A,Q.a,W*.3,'#1E88E5'],[Q.B,Q.b,W*.7,'#EC407A']].forEach(([P,n,x,col])=>{const s=Math.min(W*.2,bh*.24)*(P===Q.big&&Q.a!==Q.b?1.25:.8),w=Math.min(W*.36,bh*.55);
   hgAgEm(c,P[0],x,y0+bh*.26,s);txt(hgAgN(P),x,y0+bh*.5,M*.045,W*.36,col==='#1E88E5'?'#90CAF9':'#F8BBD0',800);hgAgCake(c,x,y0+bh*.68,w,n,M);
   if(done)txt(String(n),x,y0+bh*.9,M*.06,W*.3,'#FFD54F')})}
 else if(Q.ty==='gap'){const s=Math.min(W*.13,bh*.16),xl=W*.3,xr=W*.72,r1=y0+bh*.36,r2=y0+bh*.68;
  txt(hgT('Now','ఇప్పుడు'),xl,y0+bh*.1,M*.045,W*.36,'#B3E5FC',800);txt(Q.born?hgT('When born','పుట్టినప్పుడు'):hgT('Later','తర్వాత'),xr,y0+bh*.1,M*.045,W*.36,'#B3E5FC',800);
  hgAgEm(c,Q.K[0],W*.12,r1,s);hgAgEm(c,Q.G[0],W*.12,r2,s);
  tag(String(Q.k),xl,r1,M*.05);tag(String(Q.g),xl,r2,M*.05);tag(Q.born?'0':String(Q.f),xr,r1,M*.05);tag(done?String(+Q.right):'?',xr,r2,M*.05,done?'#1F2A44':'#FFF59D',done?'#FFD54F':'#00000066');
  c.strokeStyle='#ffffff88';c.lineWidth=Math.max(2,M*.004);[r1,r2].forEach(y=>{c.beginPath();c.moveTo(xl+W*.08,y);c.lineTo(xr-W*.08,y);c.stroke();c.beginPath();c.moveTo(xr-W*.08,y);c.lineTo(xr-W*.11,y-M*.012);c.moveTo(xr-W*.08,y);c.lineTo(xr-W*.11,y+M*.012);c.stroke()});
  if(done){const d=(Q.born?'− ':'+ ')+(Q.born?Q.k:Q.y);txt(d,(xl+xr)/2,r1-M*.035,M*.04,W*.2,'#FFD54F',800);txt(d,(xl+xr)/2,r2-M*.035,M*.04,W*.2,'#FFD54F',800);
   txt(hgT('gap','తేడా')+' '+(Q.g-Q.k)+' '+yr,W/2,y0+bh*.86,M*.05,W*.8,'#FFD54F',800)}}
 else if(Q.ty==='sum'){const s=Math.min(W*.13,bh*.15),xl=W*.3,xr=W*.72,r1=y0+bh*.3,r2=y0+bh*.55;
  txt(hgT('Now','ఇప్పుడు'),xl,y0+bh*.1,M*.045,W*.36,'#B3E5FC',800);txt(Q.fw?hgT('In '+Q.y+' years',Q.y+' ఏళ్ళ తర్వాత'):hgT(Q.y+' years ago',Q.y+' ఏళ్ళ క్రితం'),xr,y0+bh*.1,M*.045,W*.4,'#B3E5FC',800);
  hgAgEm(c,Q.A[0],W*.12,r1,s);hgAgEm(c,Q.B[0],W*.12,r2,s);tag(String(Q.a),xl,r1,M*.05);tag(String(Q.b),xl,r2,M*.05);
  const d=Q.fw?Q.y:-Q.y;tag(done?String(Q.a+d):'?',xr,r1,M*.05);tag(done?String(Q.b+d):'?',xr,r2,M*.05);
  c.strokeStyle='#ffffff66';c.lineWidth=Math.max(1,M*.003);c.beginPath();c.moveTo(W*.1,y0+bh*.67);c.lineTo(W*.9,y0+bh*.67);c.stroke();
  txt(hgT('Together','కలిపి')+' '+Q.S,xl,y0+bh*.78,M*.045,W*.36,'#FFF59D',800);tag(done?q.right:'?',xr,y0+bh*.78,M*.055,done?'#1F2A44':'#FFF59D',done?'#FFD54F':'#00000066')}
 else{const yl=y0+bh*.55,xs=[W*.18,W*.5,W*.82],lab=[hgT(Q.x+' years ago',Q.x+' ఏళ్ళ క్రితం'),hgT('Now','ఇప్పుడు'),hgT('In '+Q.y+' years',Q.y+' ఏళ్ళ తర్వాత')],val=[String(Q.p),done?String(Q.n):'?',done?q.right:'?'];
  hgAgEm(c,Q.A[0],W/2,y0+bh*.17,Math.min(bh*.17,W*.14));txt(hgAgN(Q.A),W/2,y0+bh*.3,M*.042,W*.5,'#FFF59D',800);
  c.strokeStyle='#ffffffaa';c.lineWidth=Math.max(2,M*.005);c.beginPath();c.moveTo(W*.08,yl);c.lineTo(W*.92,yl);c.stroke();c.beginPath();c.moveTo(W*.92,yl);c.lineTo(W*.89,yl-M*.012);c.moveTo(W*.92,yl);c.lineTo(W*.89,yl+M*.012);c.stroke();
  xs.forEach((x,i)=>{c.fillStyle=i===1?'#FFD54F':'#fff';c.beginPath();c.arc(x,yl,M*.012,0,7);c.fill();txt(lab[i],x,yl-bh*.1,M*.036,W*.3,'#B3E5FC',800);
   tag(val[i],x,yl+bh*.12,M*.05,i===0||!done?'#FFF59D':'#1F2A44',i===0||!done?'#00000066':'#FFD54F')});
  if(done){txt('+ '+Q.x,(xs[0]+xs[1])/2,yl-bh*.2,M*.04,W*.2,'#FFD54F',800);txt('+ '+Q.y,(xs[1]+xs[2])/2,yl-bh*.2,M*.04,W*.2,'#FFD54F',800)}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='cake'?hgT('👀 Count the candles','👀 కొవ్వొత్తులు లెక్కపెట్టు'):Q.ty==='older'?hgT('👀 Count – do not just look at who is bigger!','👀 లెక్కపెట్టు – ఎవరు పెద్దగా కనిపిస్తున్నారో కాదు!')
  :Q.ty==='gap'?hgT('🤔 Everyone gets older by the same years','🤔 అందరూ ఒకే ఏళ్ళు పెరుగుతారు'):Q.ty==='sum'?hgT('🤔 Both of them grow!','🤔 ఇద్దరూ పెరుగుతారు!'):hgT('🤔 First find the age now','🤔 ముందు ఇప్పటి వయసు కనిపెట్టు');
 if(done&&(Q.ty==='cake'))return;
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
