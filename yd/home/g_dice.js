/* 🏠 Home Game "dice" – loaded on demand by home.js (needs home/hg.js first). */
/* 🎲 Dice Detective: dice puzzles. Stomp the answer.
   Ditya: two dice – how many dots on both? (trap: only one die), and a little track – the bunny must land on the ⭐:
   what must the dice show? (trap: the number on the star's square, or counting the square the bunny stands on). The choices are read out.
   Yuvaan: on a real dice the opposite faces always add up to 7. One dice shows its top, front and side – what is on the bottom / back?
   (trap: a face you can see), a tower of 2 or 3 dice – how many dots are hidden? (trap: forgetting the top you can see),
   two dice on the table – the two bottom faces together? (trap: adding the tops), and which total can you NEVER roll? (trap: the smallest / biggest
   total that IS possible). After the answer the hidden numbers are shown. Each dice is drawn like a real one (1, 2, 3 round a corner the usual way). */
const hgDcD=n=>n===1?'1 dot':n+' dots',hgDcDt=n=>n===1?'1 చుక్క':n+' చుక్కలు';
function hgDcOpts(r,tr){const o=[r];tr.concat([r+1,r-1,r+2,r+3]).forEach(t=>{if(o.length<3&&t>0&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
/* a real dice: pick one face of each opposite pair (1|6, 2|5, 3|4) for a corner; 1-2-3 go anticlockwise round their corner (seen from outside),
   every swap to the opposite face flips the turn. Returns [top, front, side] – seen from the top-front-right corner. */
function hgDcCorner(){const a=Math.random()<.5?1:6,b=Math.random()<.5?2:5,c=Math.random()<.5?3:4,sw=(a===6)+(b===5)+(c===4);
 const ccw=sw%2?[a,c,b]:[a,b,c],k=hgRnd(0,2);return[ccw[k],ccw[(k+1)%3],ccw[(k+2)%3]]}
const HG_DCP={1:[[.5,.5]],2:[[.27,.27],[.73,.73]],3:[[.27,.27],[.5,.5],[.73,.73]],4:[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],5:[[.27,.27],[.73,.27],[.5,.5],[.27,.73],[.73,.73]],6:[[.27,.25],[.73,.25],[.27,.5],[.73,.5],[.27,.75],[.73,.75]]};
/* the dots of n on a face: origin o, edges u and v (the face is o + a·u + b·v); gold = the dots glow */
function hgDcPips(c,n,o,u,v,col){c.save();c.transform(u[0],u[1],v[0],v[1],o[0],o[1]);c.fillStyle=col||'#1F2A44';for(const[a,b]of HG_DCP[n]||[]){c.beginPath();c.arc(a,b,n===1?.12:.095,0,7);c.fill()}c.restore()}
/* a 3D dice: front face top-left (x, y), size s; faces [top, front, side] (0 = blank, top=null = not drawn – covered by the dice above) */
function hgDcCube(c,x,y,s,f,M,noTop){const dx=s*.42,dy=-s*.3,lw=Math.max(1.5,M*.004);c.lineJoin='round';c.strokeStyle='#546E7A';c.lineWidth=lw;
 const poly=(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();c.stroke()};
 if(!noTop){poly([[x,y],[x+s,y],[x+s+dx,y+dy],[x+dx,y+dy]],'#FFFFFF');if(f[0])hgDcPips(c,f[0],[x+dx,y+dy],[s,0],[-dx,-dy])}
 poly([[x+s,y],[x+s+dx,y+dy],[x+s+dx,y+s+dy],[x+s,y+s]],'#CFD8DC');if(f[2])hgDcPips(c,f[2],[x+s,y],[dx,dy],[0,s]);
 poly([[x,y],[x+s,y],[x+s,y+s],[x,y+s]],'#F5F5F5');if(f[1])hgDcPips(c,f[1],[x,y],[s,0],[0,s])}
/* a flat dice face (Ditya): centre (x, y), size s */
function hgDcFace(c,x,y,s,n,M,col){c.fillStyle='#FFFFFF';hgRR(c,x-s/2,y-s/2,s,s,s*.16);c.fill();c.lineWidth=Math.max(2,M*.005);c.strokeStyle='#90A4AE';c.stroke();if(n)hgDcPips(c,n,[x-s/2,y-s/2],[s,0],[0,s],col)}
function hgDiceQ(){if(!HG)return;const kid=HG.kid;let Q;const r=Math.random();
 if(kid){
  if(r<.5){/* two dice: how many dots? */
   const a=hgRnd(1,5),b=hgRnd(1,5),n=a+b;
   Q={ty:'sum',a,b,right:String(n),opts:hgDcOpts(n,[Math.max(a,b),n+1]),q:hgT('How many dots on both dice?','రెండు పాచికల మీద ఎన్ని చుక్కలు?'),
    say:hgT('Count all the dots on both dice. How many dots are there?','రెండు పాచికల మీది చుక్కలన్నీ లెక్కపెట్టు. ఎన్ని చుక్కలు ఉన్నాయి?'),
    why:hgT(hgDcD(a)+' and '+hgDcD(b)+': '+a+' + '+b+' = '+n+' dots!',hgDcDt(a)+', '+hgDcDt(b)+': '+a+' + '+b+' = '+n+' చుక్కలు!')}}
  else{/* the bunny and the star on a track */
   const p=hgRnd(1,3),d=hgRnd(2,5),g=p+d;
   Q={ty:'need',p,d,g,right:String(d),opts:hgDcOpts(d,[g,d+1]),q:hgT('What must the dice show?','పాచిక మీద ఎంత రావాలి?'),
    say:hgT('The bunny is on box '+p+'. It must land on the star. Count the hops. What must the dice show?','కుందేలు '+p+'వ గడిలో ఉంది. అది నక్షత్రం మీద దిగాలి. గెంతులు లెక్కపెట్టు. పాచిక మీద ఎంత రావాలి?'),
    why:hgT('Hop, hop… from box '+p+' to box '+g+' is '+d+' hops. The dice must show '+d+'!',p+'వ గడి నుంచి '+g+'వ గడికి '+d+' గెంతులు. పాచిక మీద '+d+' రావాలి!')}}}
 else{const rule=hgT('On a dice, opposite faces add up to 7.','పాచికలో ఎదురెదురు ముఖాలు కలిపితే 7.');
  if(r<.3){/* one dice: bottom or back */
   const f=hgDcCorner(),back=Math.random()<.35,ans=back?7-f[1]:7-f[0],seen=back?f[1]:f[0];
   Q={ty:'bottom',f,back,right:String(ans),opts:hgDcOpts(ans,[seen,back?7-f[0]:7-f[1],7-f[2]]),
    q:back?hgT('What is on the back face?','వెనక ముఖం మీద ఎంత?'):hgT('What is on the bottom face?','కింది ముఖం మీద ఎంత?'),
    say:back?hgT('Look at the dice. The front shows '+f[1]+'. What is on the back face, the one you cannot see?','పాచికను చూడు. ముందు ముఖం మీద '+f[1]+'. కనిపించని వెనక ముఖం మీద ఎంత ఉంది?')
     :hgT('Look at the dice. The top shows '+f[0]+'. What is on the bottom face, the one on the table?','పాచికను చూడు. పైన '+f[0]+'. బల్ల మీద ఆనిన కింది ముఖం మీద ఎంత ఉంది?'),
    why:hgT(rule+' '+(back?'Front ':'Top ')+seen+', so '+(back?'back':'bottom')+' = 7 − '+seen+' = '+ans+'.',rule+' '+(back?'ముందు ':'పైన ')+seen+', కాబట్టి '+(back?'వెనక':'కింద')+' = 7 − '+seen+' = '+ans+'.')}}
  else if(r<.55){/* a tower of dice: hidden dots */
   const k=hgRnd(2,3),D=[...Array(k)].map(hgDcCorner),t=D[k-1][0],n=7*k-t;
   Q={ty:'stack',D,k,t,right:String(n),opts:hgDcOpts(n,[7*k,7*(k-1)]),q:hgT('How many dots are hidden?','ఎన్ని చుక్కలు దాగి ఉన్నాయి?'),
    say:hgT(k+' dice stand in a tower on the table. How many dots are hidden – on the faces that touch each other and on the table?',k+' పాచికలు బల్ల మీద గోపురంలా ఉన్నాయి. ఒకదానికొకటి తాకే ముఖాల మీద, బల్ల మీద – మొత్తం ఎన్ని చుక్కలు దాగి ఉన్నాయి?'),
    why:hgT(rule+' Every dice has its top and bottom: '+k+' × 7 = '+7*k+'. You can see only the top '+t+', so hidden = '+7*k+' − '+t+' = '+n+'.',rule+' ప్రతి పాచికకు పై, కింది ముఖాలు: '+k+' × 7 = '+7*k+'. పైన '+t+' మాత్రమే కనిపిస్తుంది, కాబట్టి దాగినవి = '+7*k+' − '+t+' = '+n+'.')}}
  else if(r<.8){/* two dice: both bottoms */
   const D=[hgDcCorner(),hgDcCorner()],a=D[0][0],b=D[1][0],n=14-a-b;
   Q={ty:'pair',D,right:String(n),opts:hgDcOpts(n,[a+b,7-a,7-b]),q:hgT('Both bottom faces together?','రెండు కింది ముఖాలు కలిపి ఎంత?'),
    say:hgT('Two dice are on the table. The tops show '+a+' and '+b+'. Add the dots on the two bottom faces. How many?','రెండు పాచికలు బల్ల మీద ఉన్నాయి. పైన '+a+', '+b+'. రెండు కింది ముఖాల చుక్కలు కలుపు. ఎన్ని?'),
    why:hgT(rule+' Bottoms: 7 − '+a+' = '+(7-a)+' and 7 − '+b+' = '+(7-b)+'. '+(7-a)+' + '+(7-b)+' = '+n+'.',rule+' కింద: 7 − '+a+' = '+(7-a)+', 7 − '+b+' = '+(7-b)+'. '+(7-a)+' + '+(7-b)+' = '+n+'.')}}
  else{/* which total can you never roll? */
   const k=hgRnd(2,3),lo=k,hi=6*k,imp=hgPick(k===2?[1,13]:[2,19],1)[0],ok=hgPick([lo,hi,lo,hi,hgRnd(lo+1,hi-1)],5).filter((v,i,a)=>a.indexOf(v)===i).slice(0,2);
   Q={ty:'never',k,lo,hi,imp,right:String(imp),opts:[imp].concat(ok).map(v=>({l:String(v),ans:String(v)})),q:hgT('Which total can you NEVER roll?','ఏ మొత్తం ఎప్పటికీ రాదు?'),
    say:hgT('Roll '+k+' dice and add the dots. Which total can you never get?',k+' పాచికలు వేసి చుక్కలు కలుపు. ఏ మొత్తం ఎప్పటికీ రాదు?'),
    why:hgT('The smallest is '+(k===2?'1 + 1':'1 + 1 + 1')+' = '+lo+' and the biggest is '+(k===2?'6 + 6':'6 + 6 + 6')+' = '+hi+'. '+imp+' is '+(imp<lo?'less than '+lo:'more than '+hi)+', so it can never come.',
     'అతి తక్కువ '+(k===2?'1 + 1':'1 + 1 + 1')+' = '+lo+', అతి ఎక్కువ '+(k===2?'6 + 6':'6 + 6 + 6')+' = '+hi+'. '+imp+' అనేది '+(imp<lo?lo+' కంటే తక్కువ':hi+' కంటే ఎక్కువ')+', కాబట్టి అది ఎప్పటికీ రాదు.')}}}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,1);
 HG.q={right:Q.right,why:Q.why,dq:Q,wait:0};document.getElementById('hgQ').textContent='🎲 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* a small round gold chip with a number (the hidden faces after the answer) */
function hgDcChip(c,x,y,t,s,gl){c.globalAlpha=gl;c.fillStyle='#FFD54F55';c.beginPath();c.arc(x,y,s*.75,0,7);c.fill();c.globalAlpha=1;c.fillStyle='#FFD54F';c.beginPath();c.arc(x,y,s*.5,0,7);c.fill();c.fillStyle='#1F2A44';hgFitF(c,t,s*.62,s*.9,900);c.fillText(t,x,y+s*.03)}
function hgDiceDraw(c,W,H,M){const q=HG.q;if(!q||!q.dq)return;const Q=q.dq,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now(),gl=.55+.45*Math.sin(now/160);
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';let tt;
 if(Q.ty==='sum'){const s=Math.min(W*.34,bh*.5),yc=y0+bh*.42;
  hgDcFace(c,W*.3,yc,s,Q.a,M,done?'#F9A825':null);hgDcFace(c,W*.7,yc,s,Q.b,M,done?'#F9A825':null);
  c.fillStyle='#fff';c.font=`900 ${Math.round(s*.4)}px system-ui`;c.fillText('+',W/2,yc);
  tt=done?'✅ '+Q.a+' + '+Q.b+' = '+Q.right:hgT('👀 Count the dots on both','👀 రెండింటి చుక్కలూ లెక్కపెట్టు')}
 else if(Q.ty==='need'){const n=8,bw=W*.88/n,bx=W*.06,yb=y0+bh*.56,es=Math.min(bw*.8,bh*.2);
  for(let i=0;i<n;i++){const x=bx+i*bw,on=done&&i+1>Q.p&&i+1<=Q.g;c.fillStyle=on?'#FFD54F44':'#ffffff22';hgRR(c,x+bw*.06,yb-bw*.44,bw*.88,bw*.88,bw*.12);c.fill();c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#ffffff88';c.stroke();
   c.fillStyle='#ffffffcc';c.font=`800 ${Math.round(bw*.24)}px system-ui`;c.fillText(String(i+1),x+bw/2,yb+bw*.62)}
  const X=i=>bx+(i-.5)*bw;hgDcEm(c,'⭐',X(Q.g),yb,es);hgDcEm(c,'🐰',X(Q.p),yb,es);
  if(done){c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.006);for(let i=Q.p;i<Q.g;i++){c.beginPath();c.arc((X(i)+X(i+1))/2,yb-bw*.42,bw*.46,Math.PI*1.12,Math.PI*1.88);c.stroke();
    c.fillStyle='#FFD54F';c.font=`900 ${Math.round(bw*.3)}px system-ui`;c.fillText(String(i-Q.p+1),(X(i)+X(i+1))/2,yb-bw*1.02)}
   hgDcFace(c,W/2,y0+bh*.2,Math.min(bh*.24,W*.2),Q.d,M,'#F9A825')}
  tt=done?'✅ '+Q.right+' '+hgT('hops','గెంతులు'):hgT('👀 Count the hops to the ⭐','👀 ⭐ దాకా గెంతులు లెక్కపెట్టు')}
 else if(Q.ty==='bottom'){const s=Math.min(bh*.48,W*.36),dx=s*.42,dy=-s*.3,x=W/2-(s+dx)/2,y=y0+bh*.12-dy;
  c.fillStyle='#00000055';c.beginPath();c.ellipse(W/2,y+s+s*.04,s*.75,s*.12,0,0,7);c.fill();hgDcCube(c,x,y,s,Q.f,M);
  if(Q.back){c.fillStyle='#FFD54F';c.font=`900 ${Math.round(s*.22)}px system-ui`;c.fillText(hgT('back','వెనక'),x+s+dx+s*.28,y+dy*.6);c.fillText(done?String(Q.right):'?',x+s+dx+s*.28,y+dy*.6+s*.28)}
  else{const by=y+s+s*.3;if(done)hgDcChip(c,W/2,by,String(Q.right),s*.32,gl);else{c.fillStyle='#FFD54F';c.font=`900 ${Math.round(s*.3)}px system-ui`;c.fillText('?',W/2,by)}}
  tt=done?'✅ '+(Q.back?Q.f[1]:Q.f[0])+' + '+Q.right+' = 7':hgT('🤔 Opposite faces add up to 7','🤔 ఎదురెదురు ముఖాలు కలిపితే 7')}
 else if(Q.ty==='stack'){const k=Q.k,s=Math.min(bh*.7/(k+.35),W*.3),dx=s*.42,dy=-s*.3,x=W/2-(s+dx)/2,yb=y0+bh*.86-s;
  c.fillStyle='#ffffff44';c.fillRect(W*.1,yb+s,W*.8,Math.max(2,M*.005));
  for(let i=0;i<k;i++)hgDcCube(c,x,yb-i*s,s,Q.D[i],M,i<k-1);
  if(done){const cs=Math.min(s*.36,W*.08);for(let i=0;i<k;i++){const yj=yb-i*s+s;   // joint under dice i: its bottom (and the top of the one below)
    hgDcChip(c,x-cs*1.2,yj,String(7-Q.D[i][0]),cs,gl);if(i>0)hgDcChip(c,x-cs*2.7,yj,String(Q.D[i-1][0]),cs,gl)}}
  tt=done?'✅ '+k+' × 7 − '+Q.t+' = '+Q.right:hgT('🤔 Which faces can nobody see?','🤔 ఏ ముఖాలు ఎవరికీ కనిపించవు?')}
 else if(Q.ty==='pair'){const s=Math.min(bh*.42,W*.26),dx=s*.42,dy=-s*.3,yy=y0+bh*.16-dy;
  c.fillStyle='#ffffff44';c.fillRect(W*.08,yy+s,W*.84,Math.max(2,M*.005));
  [W*.28,W*.72].forEach((cx,i)=>{const x=cx-(s+dx)/2;hgDcCube(c,x,yy,s,Q.D[i],M);if(done)hgDcChip(c,cx-dx/2,yy+s+s*.32,String(7-Q.D[i][0]),s*.3,gl);else{c.fillStyle='#FFD54F';c.font=`900 ${Math.round(s*.28)}px system-ui`;c.fillText('?',cx-dx/2,yy+s+s*.32)}});
  tt=done?'✅ '+(7-Q.D[0][0])+' + '+(7-Q.D[1][0])+' = '+Q.right:hgT('🤔 First find each bottom','🤔 ముందు ఒక్కో కింది ముఖం కనిపెట్టు')}
 else{/* never: the dice show the smallest and the biggest roll */
  const k=Q.k,s=Math.min(bh*.2,W*.84/(2*k+1.5)),r1=y0+bh*.3,r2=y0+bh*.64;
  c.fillStyle='#ffffffcc';c.font=`800 ${Math.round(s*.36)}px system-ui,"Noto Sans Telugu"`;
  for(let i=0;i<k;i++){const x=W/2+(i-(k-1)/2)*s*1.25;hgDcFace(c,x,r1,s,done?1:0,M,done?'#F9A825':null);hgDcFace(c,x,r2,s,done?6:0,M,done?'#F9A825':null);
   if(!done){c.fillStyle='#90A4AE';c.font=`900 ${Math.round(s*.6)}px system-ui`;c.fillText('?',x,r1+s*.03);c.fillText('?',x,r2+s*.03)}}
  if(done){c.fillStyle='#FFE082';hgFitF(c,hgT('smallest ','అతి తక్కువ ')+Q.lo,s*.4,W*.22,800);c.fillText(hgT('smallest ','అతి తక్కువ ')+Q.lo,W*.16,r1);hgFitF(c,hgT('biggest ','అతి ఎక్కువ ')+Q.hi,s*.4,W*.22,800);c.fillText(hgT('biggest ','అతి ఎక్కువ ')+Q.hi,W*.16,r2)}
  tt=done?'✅ '+Q.lo+' … '+Q.hi:hgT('🤔 What is the smallest and the biggest?','🤔 అతి తక్కువ ఎంత, అతి ఎక్కువ ఎంత?')}
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.055:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
/* one emoji, centred (an opaque fill first – a see-through fillStyle fades colour emoji) */
function hgDcEm(c,e,x,y,s){c.fillStyle='#000';c.font=`${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y)}
