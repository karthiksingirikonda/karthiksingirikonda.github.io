/* 🏠 Home Game "cook" – loaded on demand by home.js (needs home/hg.js first). */
/* 🍲 Cook for Everyone: the same food for more (or fewer) people. Stomp the answer.
   Ditya: plates that all get the same – only the first plate is filled; how many for all the plates? (traps: one plate's share, the number of plates),
   and two pots for two groups of children – which pot needs more rice? (count the children; trap: the bigger pot is often for fewer children; sometimes the same).
   The choices are read out.
   Yuvaan: a recipe for some people – how much for 2 or 3 times as many people? (trap: adding the extra people instead of multiplying),
   for a number that is not a double or triple (find 1 person's share first; traps: adding, 1 person's share),
   and "we have this much – how many people can we feed?" (traps: the number of times we can cook it, everything we have).
   After the answer the board shows the working. */
/* plate food: [emoji, one, many, తెలుగు one, తెలుగు many] */
const HG_CKF=[['🍌','banana','bananas','అరటిపండు','అరటిపండ్లు'],['🍪','biscuit','biscuits','బిస్కెట్','బిస్కెట్లు'],['🍊','orange','oranges','నారింజపండు','నారింజపండ్లు'],['🍎','apple','apples','ఆపిల్ పండు','ఆపిల్ పండ్లు'],['🥕','carrot','carrots','క్యారెట్','క్యారెట్లు'],['🍓','strawberry','strawberries','స్ట్రాబెర్రీ','స్ట్రాబెర్రీలు']];
/* recipes: [dish emoji, dish, తెలుగు dish, …కి (for the dish), ingredient emoji, one, many, తెలుగు one, తెలుగు many] */
const HG_CKR=[['🍋','lemon juice','నిమ్మరసం','నిమ్మరసానికి','🍋','lemon','lemons','నిమ్మకాయ','నిమ్మకాయలు'],
 ['🥗','fruit salad','ఫ్రూట్ సలాడ్','ఫ్రూట్ సలాడ్‌కి','🍌','banana','bananas','అరటిపండు','అరటిపండ్లు'],
 ['🥕','carrot halwa','క్యారెట్ హల్వా','క్యారెట్ హల్వాకి','🥕','carrot','carrots','క్యారెట్','క్యారెట్లు'],
 ['🍮','payasam','పాయసం','పాయసానికి','🥛','cup of milk','cups of milk','కప్పు పాలు','కప్పుల పాలు'],
 ['🍛','potato curry','బంగాళదుంప కూర','బంగాళదుంప కూరకి','🥔','potato','potatoes','బంగాళదుంప','బంగాళదుంపలు'],
 ['🍚','tomato rice','టమాటా అన్నం','టమాటా అన్నానికి','🍅','tomato','tomatoes','టమాటా','టమాటాలు']];
const HG_CKK=['🧒','👧','👦','🧒','👧','👦'];
/* "4 lemons" / "4 నిమ్మకాయలు" (1 → one); people: "4 people" / "4 మందికి" */
const hgCkN=(n,R)=>n+' '+hgT(n===1?R[5]:R[6],n===1?R[7]:R[8]),hgCkFN=(n,F)=>n+' '+hgT(n===1?F[1]:F[2],n===1?F[3]:F[4]),
 hgCkP=n=>hgT(n===1?'1 person':n+' people',n===1?'ఒక్కరికి':n+' మందికి');
function hgCkOpts(r,tr){const o=[r];tr.forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});for(let d=1;o.length<3;d++)[r+d,r-d].forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgCookQ(){if(!HG)return;const kid=HG.kid,r=Math.random();let Q;
 if(kid){
  if(r<.55){const F=hgPick(HG_CKF,1)[0],N=hgRnd(2,4),k=hgRnd(1,3),R=N*k,run=[...Array(N)].map((x,i)=>k*(i+1)).join(', ');
   Q={ty:'plates',F,N,k,right:String(R),opts:hgCkOpts(R,[k,N,N+k]),q:hgT('Every plate gets the same. How many '+F[2]+' for '+N+' plates?','ప్రతి ప్లేట్‌కి ఒకేలా. '+N+' ప్లేట్లకు ఎన్ని '+F[4]+'?'),
    say:hgT('Every plate gets '+hgCkFN(k,F)+'. Look at the first plate. How many '+F[2]+' do we need for all '+N+' plates?','ప్రతి ప్లేట్‌కి '+hgCkFN(k,F)+'. మొదటి ప్లేట్ చూడు. '+N+' ప్లేట్లకు మొత్తం ఎన్ని '+F[4]+' కావాలి?'),
    why:k===1?hgT('1 on every plate and '+N+' plates, so we need '+R+' '+F[2]+'!','ప్రతి ప్లేట్‌కి ఒక్కటి, '+N+' ప్లేట్లు, అందుకే '+R+' '+F[4]+' కావాలి!')
     :hgT(k+' on every plate. Count on for each plate: '+run+'. We need '+R+' '+F[2]+'!','ప్రతి ప్లేట్‌కి '+k+'. ఒక్కో ప్లేట్‌కి ముందుకు లెక్కపెట్టు: '+run+'. మొత్తం '+R+' '+F[4]+' కావాలి!'),
    dt:[...Array(N)].map(()=>k).join(' + ')+' = '+R}}
  else{const same=Math.random()<.2;let a,b;do{a=hgRnd(2,6);b=same?a:hgRnd(2,6)}while(!same&&a===b);
   const R=a===b?'s':a>b?'a':'b',big=R==='s'?(Math.random()<.5?'a':'b'):(Math.random()<.6?(R==='a'?'b':'a'):R),fool=R!=='s'&&big!==R,
    bl=hgT('blue pot','నీలం గిన్నె'),pk=hgT('pink pot','గులాబీ గిన్నె');
   Q={ty:'pots',a,b,big,right:R,opts:[{l:hgT('Blue pot','నీలం గిన్నె'),ans:'a',c:'#1E88E5'},{l:hgT('Pink pot','గులాబీ గిన్నె'),ans:'b',c:'#EC407A'},{l:hgT('Same','సమానం'),ans:'s',c:'#43A047'}],noShuf:1,
    q:hgT('Which pot needs more rice?','ఏ గిన్నెకు ఎక్కువ బియ్యం కావాలి?'),
    say:hgT('Each pot cooks rice for the children above it. Count the children. Which pot needs more rice?','ఒక్కో గిన్నె దాని పైన ఉన్న పిల్లల కోసం అన్నం వండుతుంది. పిల్లలను లెక్కపెట్టు. ఏ గిన్నెకు ఎక్కువ బియ్యం కావాలి?'),
    why:R==='s'?hgT('Both pots cook for '+a+' children – the same number of children, the same rice!','రెండు గిన్నెలూ '+a+' మంది పిల్లల కోసమే – పిల్లలు సమానం, బియ్యం కూడా సమానం!')
     :hgT('The blue pot is for '+a+' children and the pink pot for '+b+'. '+Math.max(a,b)+' is more, so the '+(R==='a'?bl:pk)+' needs more rice'+(fool?' – a big pot does not mean more children!':'!'),
      'నీలం గిన్నె '+a+' మంది పిల్లల కోసం, గులాబీ గిన్నె '+b+' మంది కోసం. '+Math.max(a,b)+' ఎక్కువ, అందుకే '+(R==='a'?bl:pk)+'కు ఎక్కువ బియ్యం కావాలి'+(fool?' – పెద్ద గిన్నె అంటే ఎక్కువ పిల్లలు కాదు!':'!')),
    dt:a+(a===b?' = ':a>b?' > ':' < ')+b}}}
 else{const t=r<.36?'up':r<.7?'unit':'back',R0=hgPick(HG_CKR,1)[0],dn=hgT(R0[1],R0[2]),dd=hgT(R0[1],R0[3]);
  if(t==='up'){const n1=hgRnd(2,4),u=hgRnd(2,3),q=n1*u,m=n1>3?2:hgRnd(2,3),n2=n1*m,R=q*m;
   Q={ty:t,R0,n1,qt:q,n2,m,right:String(R),opts:hgCkOpts(R,[q+(n2-n1),q*n2,q]),q:hgT(hgCkCap(dn)+' for '+n1+' people needs '+hgCkN(q,R0)+'. For '+n2+' people?',n1+' మందికి '+dd+' '+hgCkN(q,R0)+' కావాలి. '+n2+' మందికి ఎన్ని?'),
    say:hgT('To make '+dn+' for '+n1+' people, we need '+hgCkN(q,R0)+'. How many '+R0[6]+' for '+n2+' people?',n1+' మందికి '+dd+' '+hgCkN(q,R0)+' కావాలి. '+n2+' మందికి ఎన్ని '+R0[8]+' కావాలి?'),
    why:hgT(n2+' people is '+m+' times as many as '+n1+', so we need '+m+' times as much: '+q+' × '+m+' = '+R+'. Adding '+(n2-n1)+' does not work – everyone needs a share!',
     n2+' మంది అంటే '+n1+' మందికి '+m+' రెట్లు, అందుకే '+m+' రెట్లు కావాలి: '+q+' × '+m+' = '+R+'. '+(n2-n1)+' కలిపితే సరిపోదు – ప్రతి ఒక్కరికీ వాటా కావాలి!'),dt:q+' × '+m+' = '+R}}
  else if(t==='unit'){const n1=hgRnd(2,4),u=hgRnd(1,3),q=n1*u;let n2;do{n2=hgRnd(2,9)}while(n2===n1||n2%n1===0);const R=u*n2;
   Q={ty:t,R0,n1,qt:q,n2,u,right:String(R),opts:hgCkOpts(R,[q+(n2-n1),u,q+n2]),q:hgT(hgCkCap(dn)+' for '+n1+' people needs '+hgCkN(q,R0)+'. For '+n2+' people?',n1+' మందికి '+dd+' '+hgCkN(q,R0)+' కావాలి. '+n2+' మందికి ఎన్ని?'),
    say:hgT('To make '+dn+' for '+n1+' people, we need '+hgCkN(q,R0)+'. How many '+R0[6]+' for '+n2+' people?',n1+' మందికి '+dd+' '+hgCkN(q,R0)+' కావాలి. '+n2+' మందికి ఎన్ని '+R0[8]+' కావాలి?'),
    why:hgT('First find 1 person\'s share: '+q+' ÷ '+n1+' = '+hgCkN(u,R0)+' each. Then for '+n2+' people: '+u+' × '+n2+' = '+R+'.',
     'ముందు ఒక్కరి వాటా కనిపెట్టు: '+q+' ÷ '+n1+' = ఒక్కొక్కరికి '+hgCkN(u,R0)+'. తర్వాత '+n2+' మందికి: '+u+' × '+n2+' = '+R+'.'),dt:q+' ÷ '+n1+' × '+n2+' = '+R}}
  else{const n1=hgRnd(2,4),q=hgRnd(2,5),k=hgRnd(2,4),Q2=q*k,R=n1*k;
   Q={ty:t,R0,n1,qt:q,k,have:Q2,right:String(R),opts:hgCkOpts(R,[k,Q2,n1,Q2-q]),q:hgT(hgCkCap(dn)+' for '+n1+' people needs '+hgCkN(q,R0)+'. We have '+Q2+'. For how many people?',n1+' మందికి '+dd+' '+hgCkN(q,R0)+' కావాలి. మన దగ్గర '+Q2+' ఉన్నాయి. ఎంత మందికి?'),
    say:hgT('To make '+dn+' for '+n1+' people, we need '+hgCkN(q,R0)+'. We have '+hgCkN(Q2,R0)+'. How many people can we make it for?',n1+' మందికి '+dd+' '+hgCkN(q,R0)+' కావాలి. మన దగ్గర '+hgCkN(Q2,R0)+' ఉన్నాయి. ఎంత మందికి చేయగలం?'),
    why:hgT(hgCkN(Q2,R0)+' is '+Q2+' ÷ '+q+' = '+k+' times the recipe. Each time feeds '+n1+' people, so '+k+' × '+n1+' = '+R+' people!',
     hgCkN(Q2,R0)+' అంటే '+Q2+' ÷ '+q+' = '+k+' సార్లు వండొచ్చు. ఒక్కోసారి '+n1+' మందికి, అందుకే '+k+' × '+n1+' = '+R+' మందికి!'),dt:Q2+' ÷ '+q+' × '+n1+' = '+R}}}
 if(!Q.noShuf)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,2);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,ckq:Q,wait:0};document.getElementById('hgQ').textContent='🍲 '+Q.q;
 sayFree(Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
const hgCkCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* n copies of emoji e laid out in a grid inside the box (x, y = top-left, w, h) */
function hgCkIcons(c,e,n,x,y,w,h,alpha){if(!(n>=1))return;let best=null;for(let cols=1;cols<=n;cols++){const rows=Math.ceil(n/cols),s=Math.min(w/cols,h/rows);if(!best||s>best.s)best={cols,rows,s}}
 const{cols,rows,s}=best;c.font=`900 ${Math.round(s*.8)}px system-ui,"Noto Color Emoji"`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.globalAlpha=alpha||1;
 for(let i=0;i<n;i++){const rr=Math.floor(i/cols),cc=i%cols,inRow=rr===rows-1?n-rr*cols:cols;c.fillText(e,x+w/2+(cc-(inRow-1)/2)*s,y+h/2+(rr-(rows-1)/2)*s)}c.globalAlpha=1}
function hgCookDraw(c,W,H,M){const q=HG.q;if(!q||!q.ckq)return;const Q=q.ckq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)},
  tag=(t,x,y,fs,col,bg)=>{c.font=`900 ${Math.round(fs)}px system-ui,"Noto Sans Telugu"`;const w=c.measureText(t).width+fs*.8;c.fillStyle=bg||'#00000066';hgRR(c,x-w/2,y-fs*.7,w,fs*1.4,fs*.4);c.fill();c.fillStyle=col||'#FFF59D';c.fillText(t,x,y)};
 if(Q.ty==='plates'){const N=Q.N,pw=Math.min(W*.86/N,bh*.5),cy=y0+bh*.45;
  for(let i=0;i<N;i++){const x=W/2+(i-(N-1)/2)*pw;c.fillStyle='#ECEFF1';c.beginPath();c.ellipse(x,cy,pw*.44,pw*.34,0,0,7);c.fill();c.fillStyle='#CFD8DC';c.beginPath();c.ellipse(x,cy,pw*.32,pw*.24,0,0,7);c.fill();
   if(i===0||done)hgCkIcons(c,Q.F[0],Q.k,x-pw*.3,cy-pw*.22,pw*.6,pw*.44);
   else{c.setLineDash([M*.01,M*.008]);c.strokeStyle='#78909C';c.lineWidth=Math.max(2,M*.004);c.beginPath();c.ellipse(x,cy,pw*.22,pw*.15,0,0,7);c.stroke();c.setLineDash([]);txt('?',x,cy,pw*.2,pw*.3,'#546E7A')}
   if(done)txt(String(Q.k*(i+1)),x,cy+pw*.5,M*.045,pw*.8,'#FFD54F')}
  txt(hgT(N+' plates',N+' ప్లేట్లు'),W/2,y0+bh*.12,M*.045,W*.6,'#B3E5FC',800)}
 else if(Q.ty==='pots'){[['a',Q.a,W*.3,'#1E88E5','#90CAF9'],['b',Q.b,W*.7,'#EC407A','#F8BBD0']].forEach(([k,n,x,col,lt])=>{const bw=W*.38;
   c.fillStyle=col+'33';hgRR(c,x-bw/2,y0+bh*.05,bw,bh*.4,M*.02);c.fill();hgCkIcons(c,HG_CKK[n%6],n,x-bw*.45,y0+bh*.07,bw*.9,bh*.36);
   const s=Math.min(W*.24,bh*.3)*(Q.big===k&&Q.a!==Q.b?1.25:Q.a===Q.b?1:.75);c.font=`900 ${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText('🍲',x,y0+bh*.66);
   c.strokeStyle=col;c.lineWidth=Math.max(3,M*.008);c.beginPath();c.moveTo(x-s*.45,y0+bh*.66+s*.48);c.lineTo(x+s*.45,y0+bh*.66+s*.48);c.stroke();
   if(done)txt(String(n),x,y0+bh*.9,M*.06,W*.3,'#FFD54F');else txt(k==='a'?hgT('Blue','నీలం'):hgT('Pink','గులాబీ'),x,y0+bh*.9,M*.042,W*.3,lt,800)})}
 else{const R0=Q.R0,xl=W*.08,col1=W*.3,col2=W*.68,r1=y0+bh*.34,r2=y0+bh*.66,iw=W*.3,ih=bh*.22;
  c.font=`900 ${Math.round(Math.min(bh*.12,W*.1))}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(R0[0],W*.14,y0+bh*.1);txt(hgCkCap(hgT(R0[1],R0[2])),W*.56,y0+bh*.1,M*.045,W*.66,'#FFF59D',800);
  c.strokeStyle='#ffffff55';c.lineWidth=Math.max(1,M*.003);[[col1,'👥'],[col2,R0[4]]].forEach(([x,e])=>{c.fillStyle='#fff';c.font=`900 ${Math.round(M*.05)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y0+bh*.19)});
  const row=(y,np,ni,pq,iq,hl)=>{if(pq)tag(pq,xl+W*.02,y,M*.04,'#B3E5FC');
   if(np!=null)hgCkIcons(c,'🧑',np,col1-iw/2,y-ih/2,iw,ih);else tag('?',col1,y,M*.06,'#FFF59D');
   c.strokeStyle='#ffffffaa';c.lineWidth=Math.max(2,M*.004);c.beginPath();c.moveTo(W*.47,y);c.lineTo(W*.51,y);c.moveTo(W*.51,y);c.lineTo(W*.49,y-M*.01);c.moveTo(W*.51,y);c.lineTo(W*.49,y+M*.01);c.stroke();
   if(ni!=null)hgCkIcons(c,R0[4],ni,col2-iw/2,y-ih/2,iw,ih);else tag('?',col2,y,M*.06,'#FFF59D');
   if(iq)tag(iq,W*.9,y,M*.045,hl?'#1F2A44':'#FFF59D',hl?'#FFD54F':'#00000066')};
  if(Q.ty==='back'){row(r1,Q.n1,Q.qt,String(Q.n1),String(Q.qt));row(r2,done?+Q.right:null,Q.have,done?q.right:'?',String(Q.have),false)}
  else{row(r1,Q.n1,Q.qt,String(Q.n1),String(Q.qt));row(r2,Q.n2,done?+Q.right:null,String(Q.n2),done?q.right:'?',done)}
  if(Q.ty==='unit'&&done){tag(hgT('1 person → ','ఒక్కరికి → ')+Q.u,W/2,y0+bh*.5,M*.04,'#1F2A44','#FFD54F')}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='plates'?hgT('👀 Every plate gets the same','👀 ప్రతి ప్లేట్‌కి ఒకేలా'):Q.ty==='pots'?hgT('👀 Count the children – not the pot size!','👀 పిల్లలను లెక్కపెట్టు – గిన్నె సైజు కాదు!')
  :Q.ty==='up'?hgT('🤔 How many times as many people?','🤔 ఎన్ని రెట్లు ఎక్కువ మంది?'):Q.ty==='unit'?hgT('🤔 First find 1 person\'s share','🤔 ముందు ఒక్కరి వాటా కనిపెట్టు'):hgT('🤔 How many times can we make it?','🤔 ఎన్ని సార్లు చేయగలం?');
 if(done&&Q.ty==='plates')return;
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
