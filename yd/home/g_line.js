/* 🏠 Home Game "line" – loaded on demand by home.js (needs home/hg.js first). */
/* 🚶 Line Up: people (or animals) stand in a line – the front is at the counter on the left. Stomp the answer.
   Ditya: animals waiting at the ice-cream cart – who is 2nd in the line? (count from the cart; trap: counting from the back), and
   how many animals are in front of the one with the star? (trap: counting the starred one too). The choices are read out.
   Yuvaan: 4th from the front and 7th from the back – how many in the line? (the child is counted twice; trap: 4 + 7),
   15 in the line and 6th from the front – which place from the back? (trap: 15 − 6), how many stand between the 3rd and the 9th?
   (trap: 9 − 3), and a child who moves 3 places back with 6 behind – how many in the line? (trap: forgetting the move).
   Before the answer the line is a rope with only the named children; after it every person appears as a dot and the counted ones glow. */
const HG_LNA=[['🐘','elephant','ఏనుగు'],['🐰','rabbit','కుందేలు'],['🐶','dog','కుక్క'],['🐱','cat','పిల్లి'],['🐸','frog','కప్ప'],['🐵','monkey','కోతి'],['🦁','lion','సింహం'],['🐢','turtle','తాబేలు'],['🐼','panda','పాండా'],['🦒','giraffe','జిరాఫీ']];
/* [en, te, te "-ni", m/f] */
const HG_LNN=[['Ravi','రవి','రవిని','m'],['Arjun','అర్జున్','అర్జున్‌ని','m'],['Kiran','కిరణ్','కిరణ్‌ని','m'],['Raju','రాజు','రాజుని','m'],['Anu','అను','అనుని','f'],['Sita','సీత','సీతని','f'],['Meena','మీనా','మీనాని','f'],['Lakshmi','లక్ష్మి','లక్ష్మిని','f']];
const HG_LNTE=['','మొదటి','రెండో','మూడో','నాలుగో','ఐదో'];
const hgOrd=n=>hgT(n+((n%100>=11&&n%100<=13)?'th':(['th','st','nd','rd'][n%10]||'th')),n+'వ');
function hgLnOpts(r,tr,f){const o=[r];tr.concat([r+1,r-1,r+2,r+3]).forEach(t=>{if(o.length<3&&t>0&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:f?f(v):String(v),ans:String(v)}))}
function hgLineQ(){if(!HG)return;const kid=HG.kid,te=LLANG==='te';let Q;const r=Math.random();
 if(kid){const n=hgRnd(4,5),A=hgPick(HG_LNA,n),nm=a=>te?a[2]:a[1];
  if(r<.5){/* who is k-th? */
   const k=hgRnd(1,n-1),a=A[k-1],tr=A[n-k],other=A.filter(x=>x!==a&&x!==tr),pool=[a,tr===a?other[1]:tr,other[0]],cnt=Array.from({length:k},(_,i)=>i+1).join(', ');
   Q={ty:'nth',A,n,k,ask:k,right:a[1],opts:pool.map(x=>({l:x[0]+' '+nm(x),ans:x[1]})),q:hgT('Who is '+hgOrd(k)+' in the line?','వరుసలో '+HG_LNTE[k]+' స్థానంలో ఎవరు?'),
    say:hgT('The animals are waiting in a line for ice cream. The front is next to the ice-cream cart. Who is '+hgOrd(k)+' in the line?','జంతువులు ఐస్‌క్రీమ్ కోసం వరుసలో నిలబడ్డాయి. ఐస్‌క్రీమ్ బండి దగ్గర ఉన్నది ముందు. వరుసలో '+HG_LNTE[k]+' స్థానంలో ఎవరు?'),
    why:hgT('Count from the cart: '+cnt+' – the '+a[1]+' is '+hgOrd(k)+'!','బండి దగ్గర నుంచి లెక్కపెట్టు: '+cnt+' – '+a[2]+' '+HG_LNTE[k]+' స్థానంలో ఉంది!')}}
  else{/* how many in front of the starred one? */
   const p=hgRnd(2,n),a=A[p-1],m=p-1,cnt=Array.from({length:m},(_,i)=>i+1).join(', '),an=v=>v===1?hgT('animal','జంతువు'):hgT('animals','జంతువులు');
   Q={ty:'front',A,n,k:p,ask:p,right:String(m),opts:hgLnOpts(m,[p,n-p]),q:hgT('How many in front of the '+a[1]+'?',a[2]+' ముందు ఎన్ని?'),
    say:hgT('The animals are waiting in a line for ice cream. How many animals are in front of the '+a[1]+' with the star?','జంతువులు ఐస్‌క్రీమ్ కోసం వరుసలో నిలబడ్డాయి. నక్షత్రం ఉన్న '+a[2]+' ముందు ఎన్ని జంతువులు ఉన్నాయి?'),
    why:hgT('In front of the '+a[1]+' means nearer the cart: '+cnt+' – '+m+' '+an(m)+'. We do not count the '+a[1]+' itself!',a[2]+' ముందు అంటే బండికి దగ్గరగా: '+cnt+' – '+m+' '+an(m)+'. '+a[2]+'ని మాత్రం లెక్కపెట్టకూడదు!')}}}
 else{const P=hgPick(HG_LNN,2),N=P.map(x=>te?x[1]:x[0]),f0=P[0][3]==='f',is=hgT('is',f0?'ఉంది':'ఉన్నాడు');
  if(r<.27){/* from the front and from the back: counted twice */
   const f=hgRnd(2,9),b=hgRnd(2,9),n=f+b-1;
   Q={ty:'total',n,pos:[f],right:String(n),opts:hgLnOpts(n,[f+b,n-1]),f,b,nm:N[0],q:hgT('How many in the line?','వరుసలో ఎంత మంది?'),
    say:hgT('People are standing in a line at the ticket counter. '+N[0]+' is '+hgOrd(f)+' from the front and '+hgOrd(b)+' from the back. How many people are in the line?','టికెట్ కౌంటర్ దగ్గర మనుషులు వరుసలో నిలబడ్డారు. '+N[0]+' ముందు నుంచి '+f+'వ స్థానంలో, వెనక నుంచి '+b+'వ స్థానంలో '+is+'. వరుసలో మొత్తం ఎంత మంది ఉన్నారు?'),
    why:hgT('Counting from the front and from the back, '+N[0]+' is counted twice. '+f+' + '+b+' = '+(f+b)+', take away '+N[0]+' once: '+n+' people.','ముందు నుంచీ వెనక నుంచీ లెక్కపెడితే '+P[0][2]+' రెండు సార్లు లెక్కపెట్టాం. '+f+' + '+b+' = '+(f+b)+', '+P[0][2]+' ఒకసారి తీసేస్తే: '+n+' మంది.')}}
  else if(r<.52){/* place from the back */
   const n=hgRnd(9,20),f=hgRnd(2,n-1),bk=n-f,ans=bk+1,his=hgT(f0?'her':'his',f0?'ఆమె':'అతని');
   Q={ty:'back',n,pos:[f],right:String(ans),opts:hgLnOpts(ans,[bk,ans+1],hgOrd),f,nm:N[0],q:hgT('Which place from the back?','వెనక నుంచి ఎన్నో స్థానం?'),
    say:hgT('There are '+n+' people in the line. '+N[0]+' is '+hgOrd(f)+' from the front. What is '+his+' place from the back?','వరుసలో '+n+' మంది ఉన్నారు. '+N[0]+' ముందు నుంచి '+f+'వ స్థానంలో '+is+'. వెనక నుంచి '+his+' స్థానం ఎంత?'),
    why:hgT((f-1)+' '+(f===2?'person stands':'people stand')+' in front of '+N[0]+', so '+n+' − '+f+' = '+bk+' stand behind. '+N[0]+' comes right after them: '+bk+' + 1 = '+hgOrd(ans)+' from the back.',N[0]+' ముందు '+(f-1)+' మంది, కాబట్టి వెనక '+n+' − '+f+' = '+bk+' మంది. వాళ్ళ తర్వాతే '+N[0]+': '+bk+' + 1 = వెనక నుంచి '+ans+'వ స్థానం.')}}
  else if(r<.76){/* how many between? */
   const a=hgRnd(2,6),c=a+hgRnd(3,9),n=c+hgRnd(1,4),m=c-a-1;
   Q={ty:'between',n,pos:[a,c],right:String(m),opts:hgLnOpts(m,[c-a,m+2]),a,c,nm:N[0],nm2:N[1],q:hgT('How many in between?','మధ్యలో ఎంత మంది?'),
    say:hgT(N[0]+' is '+hgOrd(a)+' from the front and '+N[1]+' is '+hgOrd(c)+' from the front. How many people stand between them?',N[0]+' ముందు నుంచి '+a+'వ స్థానంలో, '+N[1]+' ముందు నుంచి '+c+'వ స్థానంలో ఉన్నారు. వాళ్ళిద్దరి మధ్యలో ఎంత మంది ఉన్నారు?'),
    why:hgT(c+' − '+a+' = '+(c-a)+', but that counts '+N[1]+' too. The people between stand at places '+(a+1)+' to '+(c-1)+': '+m+' people.',c+' − '+a+' = '+(c-a)+', కానీ అందులో '+N[1]+' కూడా లెక్కలోకి వచ్చారు. మధ్యలో ఉన్నవాళ్ళు '+(a+1)+'వ నుంచి '+(c-1)+'వ స్థానం దాకా: '+m+' మంది.')}}
  else{/* moves back, then counts behind */
   const f=hgRnd(3,8),mv=hgRnd(2,4),bk=hgRnd(3,9),nf=f+mv,n=nf+bk,he=hgT(f0?'She':'He',f0?'ఆమె':'అతను'),him=hgT(f0?'her':'him',f0?'ఆమె':'అతని'),went=hgT('moves',f0?'వెళ్ళింది':'వెళ్ళాడు');
   Q={ty:'move',n,pos:[nf],old:f,mv,bk,right:String(n),opts:hgLnOpts(n,[f+bk,n-1]),nm:N[0],q:hgT('How many in the line?','వరుసలో ఎంత మంది?'),
    say:hgT(N[0]+' is '+hgOrd(f)+' from the front. '+he+' moves '+mv+' places back. Now '+bk+' people are behind '+him+'. How many people are in the line?',N[0]+' ముందు నుంచి '+f+'వ స్థానంలో '+is+'. '+he+' '+mv+' స్థానాలు వెనక్కి '+went+'. ఇప్పుడు '+him+' వెనక '+bk+' మంది ఉన్నారు. వరుసలో మొత్తం ఎంత మంది?'),
    why:hgT('After moving '+mv+' places back, '+N[0]+' is '+f+' + '+mv+' = '+hgOrd(nf)+' from the front. '+nf+' people up to '+N[0]+', and '+bk+' behind: '+nf+' + '+bk+' = '+n+'.',mv+' స్థానాలు వెనక్కి వెళ్ళాక '+N[0]+' ముందు నుంచి '+f+' + '+mv+' = '+nf+'వ స్థానం. '+N[0]+' దాకా '+nf+' మంది, వెనక '+bk+' మంది: '+nf+' + '+bk+' = '+n+'.')}}
  Q.g=P.map(x=>x[3])}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,5);
 HG.q={right:Q.right,why:Q.why,lq:Q,wait:0};document.getElementById('hgQ').textContent='🚶 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l.replace(/^\S+ /,'')).join(', ')+'?':''),LLANG)}
function hgLnEm(c,e,x,y,s){c.fillStyle='#000';c.font=`${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y)}
/* a bracket from x1 to x2 at height y with its ticks towards the rope (dir 1 = ticks down) and a label beyond it */
function hgLnBr(c,x1,x2,y,dir,t,col,M){const tk=M*.018;c.strokeStyle=col;c.lineWidth=Math.max(2,M*.005);c.beginPath();c.moveTo(x1,y+dir*tk);c.lineTo(x1,y);c.lineTo(x2,y);c.lineTo(x2,y+dir*tk);c.stroke();
 c.fillStyle=col;const mw=Math.max(Math.abs(x2-x1)+M*.25,M*.36);hgFitF(c,t,M*.042,Math.min(mw,c.canvas.width*.86),800);let cx=(x1+x2)/2;const w=c.measureText(t).width,W=c.canvas.width;cx=Math.max(W*.06+w/2,Math.min(W*.94-w/2,cx));c.fillText(t,cx,y-dir*M*.035)}
function hgLineDraw(c,W,H,M){const q=HG.q;if(!q||!q.lq)return;const Q=q.lq,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now(),gl=.55+.45*Math.sin(now/160);
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(Q.A){/* Ditya: the cart at the front, the animals in a row */
  const n=Q.n,cx=W*.13,x0=W*.27,sp=(W*.9-x0)/(n-.5),s=Math.min(sp*.78,bh*.28),y=y0+bh*.42;
  hgLnEm(c,'🍦',cx,y,s*1.1);c.fillStyle='#FFE082';hgFitF(c,hgT('front','ముందు'),M*.04,W*.2,800);c.fillText(hgT('front','ముందు'),cx,y+s*.85);
  Q.A.forEach((a,i)=>{const x=x0+i*sp,p=i+1,hi=done&&(Q.ty==='nth'?p===Q.k:p===Q.k);
   if(hi||(!done&&Q.ty==='front'&&p===Q.k)){c.globalAlpha=done?gl:1;c.fillStyle='#FFD54F55';c.beginPath();c.arc(x,y,s*.62,0,7);c.fill();c.globalAlpha=1}
   if(Q.ty==='front'&&p===Q.k)hgLnEm(c,'⭐',x,y-s*.78,s*.4);
   if(done&&Q.ty==='front'&&p<Q.k){c.globalAlpha=gl;c.fillStyle='#81C78466';c.beginPath();c.arc(x,y,s*.6,0,7);c.fill();c.globalAlpha=1}
   hgLnEm(c,a[0],x,y,s);
   if(done&&p<=(Q.ty==='nth'?Q.k:Q.k-1)){c.fillStyle='#FFD54F';c.font=`900 ${Math.round(s*.42)}px system-ui`;c.fillText(String(p),x,y+s*.82)}});
  const tt=done?'✅ '+(Q.ty==='nth'?Q.A[Q.k-1][0]+' '+hgOrd(Q.k):Q.right):Q.ty==='nth'?hgT('👀 Start counting at the cart','👀 బండి దగ్గర నుంచి లెక్కపెట్టు'):hgT("👀 Don't count the one with the star",'👀 నక్షత్రం ఉన్నదాన్ని లెక్కపెట్టకు');
  c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.06:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.9);return}
 /* Yuvaan: the ticket counter at the front, the line as a rope; named children on it */
 const n=Q.n,cx=W*.11,x1=W*.2,x2=W*.92,yr=y0+bh*.5,X=p=>x1+(p-.5)*(x2-x1)/n,s=Math.min(M*.085,bh*.14),col='#FFE082',col2='#80DEEA';
 hgLnEm(c,'🎫',cx,yr,s);c.fillStyle='#FFE082';hgFitF(c,hgT('front','ముందు'),M*.036,W*.16,800);c.fillText(hgT('front','ముందు'),cx,yr+s*.8);
 if(!done){c.fillStyle='#ffffff30';hgRR(c,x1,yr-s*.12,x2-x1,s*.24,s*.12);c.fill();
  if(Q.ty==='back'){c.fillStyle='#fff';hgFitF(c,n+' '+hgT('people','మంది'),M*.045,W*.5,800);c.fillText(n+' '+hgT('people','మంది'),(x1+x2)/2,y0+bh*.1)}
  else if(Q.ty!=='between'){c.fillStyle='#FFD54F';c.font=`900 ${Math.round(M*.06)}px system-ui`;c.fillText('?',(x1+x2)/2,y0+bh*.1)}
  const kid=(p,i,fade)=>{const x=X(p);c.globalAlpha=fade?.4:1;hgLnEm(c,(Q.g&&Q.g[i]==='f')?'👧':'👦',x,yr-s*.05,s);c.globalAlpha=1;if(fade)return;c.fillStyle='#fff';hgFitF(c,i?Q.nm2:Q.nm,M*.036,M*.3,800);c.fillText(i?Q.nm2:Q.nm,x,yr+s*.78)};
  if(Q.ty==='total'){kid(Q.f,0);hgLnBr(c,x1,X(Q.f),yr-s*.85,1,'← '+hgOrd(Q.f)+' '+hgT('from the front','ముందు నుంచి'),col,M);hgLnBr(c,X(Q.f),x2,yr+s*1.35,-1,hgOrd(Q.b)+' '+hgT('from the back','వెనక నుంచి')+' →',col2,M)}
  else if(Q.ty==='back'){kid(Q.f,0);hgLnBr(c,x1,X(Q.f),yr-s*.85,1,'← '+hgOrd(Q.f)+' '+hgT('from the front','ముందు నుంచి'),col,M);hgLnBr(c,X(Q.f),x2,yr+s*1.35,-1,'? '+hgT('from the back','వెనక నుంచి')+' →',col2,M)}
  else if(Q.ty==='between'){kid(Q.a,0);kid(Q.c,1);hgLnBr(c,x1,X(Q.a),yr-s*.85,1,hgOrd(Q.a),col,M);hgLnBr(c,x1,X(Q.c),y0+bh*.1,1,hgOrd(Q.c)+' '+hgT('from the front','ముందు నుంచి'),col2,M);
   c.fillStyle='#FFD54F';c.font=`900 ${Math.round(s*.7)}px system-ui`;c.fillText('?',(X(Q.a)+X(Q.c))/2,yr)}
  else{kid(Q.old,0,1);kid(Q.pos[0],0);const ya=yr-s*.85;c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.006);c.beginPath();c.moveTo(X(Q.old),ya);c.lineTo(X(Q.pos[0]),ya);c.stroke();
   c.beginPath();c.moveTo(X(Q.pos[0]),ya);c.lineTo(X(Q.pos[0])-M*.02,ya-M*.015);c.moveTo(X(Q.pos[0]),ya);c.lineTo(X(Q.pos[0])-M*.02,ya+M*.015);c.stroke();
   c.fillStyle='#FFD54F';hgFitF(c,Q.mv+' '+hgT('back','వెనక్కి'),M*.04,W*.4,800);c.fillText(Q.mv+' '+hgT('back','వెనక్కి'),(X(Q.old)+X(Q.pos[0]))/2,ya-M*.04);
   hgLnBr(c,X(Q.pos[0]+1)-(x2-x1)/n*.4,x2,yr+s*1.35,-1,Q.bk+' '+hgT('behind','వెనక'),col2,M);
   c.fillStyle='#ffffffaa';hgFitF(c,'← '+hgOrd(Q.old)+' '+hgT('from the front','ముందు నుంచి'),M*.036,W*.6,700);c.fillText('← '+hgOrd(Q.old)+' '+hgT('from the front','ముందు నుంచి'),Math.max(W*.3,X(Q.old)),y0+bh*.22)}}
 else{/* the answer: everybody as a dot; named children gold, the counted ones glow */
  const r=Math.min((x2-x1)/n*.36,s*.32),named=Q.pos;
  for(let p=1;p<=n;p++){const x=X(p),nm=named.indexOf(p)>=0;let g=false;
   if(Q.ty==='back')g=p>=Q.f;else if(Q.ty==='between')g=p>Q.a&&p<Q.c;else if(Q.ty==='move')g=p>Q.pos[0];
   if(g){c.globalAlpha=gl;c.fillStyle='#FFD54F66';c.beginPath();c.arc(x,yr,r*1.6,0,7);c.fill();c.globalAlpha=1}
   c.fillStyle=nm?'#FFD54F':'#B3E5FC';c.beginPath();c.arc(x,yr,nm?r*1.25:r,0,7);c.fill();
   if(nm){c.fillStyle='#fff';const t=Q.ty==='between'&&p===Q.c?Q.nm2:Q.nm;hgFitF(c,t,M*.034,M*.3,800);c.fillText(t,x,yr-r*3)}}
  const lab=Q.ty==='back'?hgOrd(n-Q.f+1)+' '+hgT('from the back','వెనక నుంచి'):Q.ty==='between'?Q.right+' '+hgT('in between','మధ్యలో'):n+' '+hgT('people','మంది');
  c.fillStyle='#ffffffcc';hgFitF(c,lab,M*.045,W*.8,800);c.fillText(lab,(x1+x2)/2,yr+s*1.2)}
 if(done){c.fillStyle='#FFD54F';const tt='✅ '+(Q.ty==='back'?hgOrd(+Q.right):Q.right);hgFitF(c,tt,M*.06,W*.84,800);c.fillText(tt,W/2,y0+bh*.92)}
 else{const tt=Q.ty==='total'?hgT('🤔 Who gets counted twice?','🤔 రెండుసార్లు ఎవరిని లెక్కపెట్టాం?'):Q.ty==='back'?hgT('🤔 Count the ones behind, then add one','🤔 వెనక ఉన్నవాళ్ళను లెక్కపెట్టి, ఒకటి కలుపు'):Q.ty==='between'?hgT('🤔 Between means not the two of them','🤔 మధ్యలో అంటే ఆ ఇద్దరూ కాదు'):hgT('🤔 Where does the child stand now?','🤔 ఇప్పుడు ఎక్కడ నిలబడ్డారు?');
  c.fillStyle='#ffffffaa';hgFitF(c,tt,M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.92)}}
