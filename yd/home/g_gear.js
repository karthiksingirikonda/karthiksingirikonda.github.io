/* 🏠 Home Game "gear" – loaded on demand by home.js (needs home/hg.js first). */
/* ⚙️ Gear Spin: the red gear is turned by hand (the yellow arrow shows which way). Which way does the ⭐ gear turn? Stomp the answer.
   Ditya: 2 or 3 gears in a row, or a gear that is not touching – "like a clock", "the other way" or "does not move" (the choices are read out).
   Yuvaan: long chains of big and small gears (size never changes the direction), belts (straight keeps the turn, crossed flips it),
   a ring of 4 (works) and a ring of 3 (jams – nobody can turn), and a gap in the chain. Traps: counting wrong, thinking size matters, a ring that fights itself.
   After the right answer the gears really turn on the board (teeth meshed), or shake if they are jammed. */
const HG_GRC=['#1E88E5','#43A047','#FDD835','#FB8C00','#8E24AA','#EC407A','#00ACC1'],HG_GRU=.1,HG_GRH=.11;   // gear colours after the red one · radius = teeth × 0.1 · tooth height
/* layout: gears [{x,y,n}] and links [{a,b,t:'m'|'s'|'x'}] (mesh, straight belt, crossed belt); the ring gears touch, others are kept clear */
function hgGrR(g){return g.n*HG_GRU}
function hgGrOk(G,L){for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){const d=Math.hypot(G[i].x-G[j].x,G[i].y-G[j].y),lk=L.find(l=>(l.a===i&&l.b===j)||(l.a===j&&l.b===i));
 if(lk)continue;if(d<hgGrR(G[i])+hgGrR(G[j])+.8)return false}return true}
function hgGrBox(G){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;G.forEach((g,i)=>{const r=hgGrR(g)+HG_GRH+(i?0:.45);x0=Math.min(x0,g.x-r);x1=Math.max(x1,g.x+r);y0=Math.min(y0,g.y-r);y1=Math.max(y1,g.y+r)});return[x0,y0,x1-x0,y1-y0]}
/* a chain of gears that winds about, picked so it fills this screen's board best (wide projector or upright phone) */
function hgGrChain(ns,gap,spread){const GP=HG.kid?1.1:.9,st=HG.st,asp=st.clientWidth*.86/(st.clientHeight*.4);let best=null,bs=-1;
 for(let t=0;t<160;t++){const G=[{x:0,y:0,n:ns[0]}],L=[];let hd=Math.random()*.6-.3,ok=true;
  for(let i=1;i<ns.length;i++){hd+=(Math.random()*2-1)*spread;const d=hgGrR(G[i-1])+(ns[i]*HG_GRU)+(gap===i?GP:0);G.push({x:G[i-1].x+Math.cos(hd)*d,y:G[i-1].y+Math.sin(hd)*d,n:ns[i]});if(gap!==i)L.push({a:i-1,b:i,t:'m'})}
  if(!hgGrOk(G,L.concat(gap?[{a:gap-1,b:gap,t:'g'}]:[])))continue;const[,,bw,bh]=hgGrBox(G),s=Math.min(asp/bw,1/bh);if(s>bs){bs=s;best={G,L}}}
 if(!best){const G=[],L=[];let x=0;ns.forEach((n,i)=>{if(i)x+=hgGrR(G[i-1])+n*HG_GRU+(gap===i?GP:0);G.push({x,y:0,n});if(i&&gap!==i)L.push({a:i-1,b:i,t:'m'})});best={G,L}}
 return best}
/* which way each gear turns: 1 = clockwise, -1 = anticlockwise, 0 = not moving; jam = the links fight each other */
function hgGrSolve(G,L,d0){const dir=G.map(()=>0);dir[0]=d0;let jam=false;const Q=[0];
 while(Q.length){const i=Q.shift();L.forEach(l=>{if(l.a!==i&&l.b!==i)return;const j=l.a===i?l.b:l.a,want=l.t==='s'?dir[i]:-dir[i];if(!dir[j]){dir[j]=want;Q.push(j)}else if(dir[j]!==want)jam=true})}
 return{dir,jam}}
/* tooth phases so meshed teeth slot into each other (also while they turn) */
function hgGrPhase(G,L){G[0].ph=0;const Q=[0],seen={0:1};
 while(Q.length){const i=Q.shift();L.forEach(l=>{if(l.t!=='m'||(l.a!==i&&l.b!==i))return;const j=l.a===i?l.b:l.a;if(seen[j])return;seen[j]=1;Q.push(j);
  const A=G[i],B=G[j],th=Math.atan2(B.y-A.y,B.x-A.x),pA=2*Math.PI/A.n,pB=2*Math.PI/B.n,f=(((th-A.ph)%pA)+pA)%pA/pA;B.ph=th+Math.PI+(f-.5)*pB})}
 G.forEach(g=>{if(g.ph==null)g.ph=Math.random()})}
function hgGearQ(){if(!HG)return;const kid=HG.kid,d0=Math.random()<.5?1:-1;let G,L,ty,ti,lay;
 if(kid){const k=Math.random();ty=k<.35?'two':k<.7?'three':'gap';
  if(ty==='two'){lay=hgGrChain([10,10],0,.5)}else if(ty==='three'){lay=hgGrChain([10,10,10],0,.7)}else{const n=hgRnd(2,3);lay=hgGrChain(Array(n).fill(10),n-1,.6)}
  G=lay.G;L=lay.L;ti=G.length-1}
 else{const k=Math.random(),sz=()=>[8,10,12,14,16][hgRnd(0,4)];
  if(k<.3){ty='chain';const n=hgRnd(4,6);lay=hgGrChain(Array.from({length:n},sz),0,1.1);G=lay.G;L=lay.L;ti=hgRnd(Math.max(2,n-2),n-1)}
  else if(k<.5){ty='belt';const cr=Math.random()<.5,three=Math.random()<.6;   // red –belt– gear 2 (–touching– gear 3)
   for(let t=0;t<50;t++){const a=sz(),b=sz(),c=sz(),dx=a*HG_GRU+b*HG_GRU+2.6;G=[{x:0,y:0,n:a},{x:dx,y:0,n:b}];L=[{a:0,b:1,t:cr?'x':'s'}];
    if(three){const an=(Math.random()<.5?-1:1)*(Math.PI/2+(Math.random()-.5)*.8),d=b*HG_GRU+c*HG_GRU;G.push({x:dx+Math.cos(an)*d,y:Math.sin(an)*d,n:c});L.push({a:1,b:2,t:'m'})}
    if(hgGrOk(G,L))break}ti=G.length-1}
  else if(k<.65){ty='ring3';const r=1,s=2*r;G=[{x:0,y:0,n:10},{x:s,y:0,n:10},{x:s/2,y:-s*Math.sqrt(3)/2,n:10}];if(Math.random()<.5)G.forEach(g=>g.y=-g.y);L=[{a:0,b:1,t:'m'},{a:1,b:2,t:'m'},{a:2,b:0,t:'m'}];ti=hgRnd(1,2)}
  else if(k<.8){ty='ring4';G=[{x:0,y:0,n:10},{x:2,y:0,n:10},{x:2,y:2,n:10},{x:0,y:2,n:10}];L=[{a:0,b:1,t:'m'},{a:1,b:2,t:'m'},{a:2,b:3,t:'m'},{a:3,b:0,t:'m'}];ti=hgRnd(1,3)}
  else{ty='gap';const n=hgRnd(4,5);lay=hgGrChain(Array.from({length:n},sz),n-1,1);G=lay.G;L=lay.L;ti=n-1}}
 hgGrPhase(G,L);const S=hgGrSolve(G,L,d0),res=S.jam?'stop':S.dir[ti]===1?'cw':S.dir[ti]===-1?'acw':'stop';
 G.forEach((g,i)=>g.c=i?HG_GRC[(i-1)%HG_GRC.length]:'#E53935');
 /* words for the turn (the voice reads words, not arrows) */
 const W1=d=>kid?(d===1?hgT('like a clock','గడియారంలా'):hgT('the other way','వ్యతిరేకంగా')):(d===1?hgT('clockwise','సవ్య దిశలో'):hgT('anticlockwise','అపసవ్య దిశలో'));
 const ar=d0===1?'↻':'↺',q=hgT('Red turns '+ar+'. Which way does ⭐ turn?','ఎరుపు '+ar+' తిరుగుతుంది. ⭐ ఎటు తిరుగుతుంది?');
 const opts=kid?[{l:'↻ '+hgT('Like a clock','గడియారంలా'),ans:'cw'},{l:'↺ '+hgT('The other way','వ్యతిరేకంగా'),ans:'acw'},{l:'✋ '+hgT('Does not move','కదలదు'),ans:'stop'}]
  :[{l:'↻ '+hgT('Clockwise','సవ్య దిశ'),ans:'cw'},{l:'↺ '+hgT('Anticlockwise','అపసవ్య దిశ'),ans:'acw'},{l:'✋ '+hgT("It can't turn",'తిరగదు'),ans:'stop'}];
 /* the why */
 const steps=[];if(!S.jam&&res!=='stop'){const pv={0:-1},pt={},Qq=[0];while(Qq.length){const i=Qq.shift();L.forEach(l=>{if(l.a!==i&&l.b!==i)return;const j=l.a===i?l.b:l.a;if(pv[j]==null){pv[j]=i;pt[j]=l.t;Qq.push(j)}})}for(let j=ti;j>0;j=pv[j])steps.unshift(pt[j])}
 const td=S.dir[ti];let why;
 if(kid){if(ty==='two')why=hgT('Touching gears always turn opposite ways! Red turns '+W1(d0)+', so the star gear turns '+W1(td)+'.','తాకుతున్న చక్రాలు ఎప్పుడూ వ్యతిరేకంగా తిరుగుతాయి! ఎరుపు '+W1(d0)+' తిరిగితే, నక్షత్రం చక్రం '+W1(td)+' తిరుగుతుంది.');
  else if(ty==='three')why=hgT('Red turns '+W1(d0)+', the middle one turns '+W1(-d0)+', so the star gear turns '+W1(td)+' – the same as red!','ఎరుపు '+W1(d0)+', మధ్యది '+W1(-d0)+', కాబట్టి నక్షత్రం చక్రం '+W1(td)+' – ఎరుపులాగే!');
  else why=hgT('The star gear is not touching the others. Nothing pushes its teeth, so it does not move!','నక్షత్రం చక్రం మిగతావాటిని తాకట్లేదు. దాని పళ్ళను ఏదీ నెట్టదు, అందుకే అది కదలదు!')}
 else if(ty==='ring3')why=hgT('Three gears in a ring fight! Gear 2 must turn the other way to gear 1, gear 3 the other way to gear 2 – but gear 3 also touches gear 1 and would turn the same way. They jam, so nobody can turn.','మూడు చక్రాల వలయం పోట్లాడుతుంది! చక్రం 2 చక్రం 1కి వ్యతిరేకంగా, చక్రం 3 చక్రం 2కి వ్యతిరేకంగా తిరగాలి – కానీ చక్రం 3 చక్రం 1ని కూడా తాకుతుంది, దానిలాగే తిరగాల్సి వస్తుంది. ఇరుక్కుపోతాయి, ఏదీ తిరగదు.');
 else if(ty==='gap')why=hgT('Look closely – there is a gap before the star gear. Its teeth touch nothing, so it can\'t turn, however fast the others spin.','జాగ్రత్తగా చూడు – నక్షత్రం చక్రం ముందు ఖాళీ ఉంది. దాని పళ్ళు దేనినీ తాకవు, మిగతావి ఎంత వేగంగా తిరిగినా అది తిరగదు.');
 else if(ty==='ring4')why=hgT('A ring of 4 gears works! Gears 1 and 3 turn one way, gears 2 and 4 the other way – every touching pair turns opposite. The star gear is gear '+(ti+1)+', so it turns '+W1(td)+'.','4 చక్రాల వలయం పని చేస్తుంది! చక్రాలు 1, 3 ఒక వైపు, చక్రాలు 2, 4 ఇంకో వైపు – తాకే ప్రతి జత వ్యతిరేకంగా తిరుగుతుంది. నక్షత్రం చక్రం '+(ti+1)+'వది, కాబట్టి '+W1(td)+' తిరుగుతుంది.');
 else{const meshN=steps.filter(t=>t!=='s').length,bits=[];steps.forEach(t=>bits.push(t==='m'?hgT('touching gears flip it','తాకే చక్రాలు దిశ మారుస్తాయి'):t==='s'?hgT('a straight belt keeps it','నేరు బెల్ట్ దిశ మార్చదు'):hgT('a crossed belt flips it','అడ్డంగా తిప్పిన బెల్ట్ దిశ మారుస్తుంది')));
  if(ty==='belt')why=hgT('Red turns '+W1(d0)+'. '+bits.map(b=>b[0].toUpperCase()+b.slice(1)).join('. ')+'. So the star gear turns '+W1(td)+'.','ఎరుపు '+W1(d0)+'. '+bits.join('. ')+'. కాబట్టి నక్షత్రం చక్రం '+W1(td)+'.');
  else why=hgT('Each touching gear flips the turn. Going to the star gear there are '+meshN+' flips – '+(meshN%2?'an odd number, so it turns the other way to red':'an even number, so it turns the same way as red')+': '+W1(td)+'. Big or small does not change the way – only the speed!','తాకే ప్రతి చక్రం దిశ మారుస్తుంది. నక్షత్రం చక్రం వరకు '+meshN+' మార్పులు – '+(meshN%2?'బేసి సంఖ్య, కాబట్టి ఎరుపుకి వ్యతిరేకంగా':'సరి సంఖ్య, కాబట్టి ఎరుపులాగే')+': '+W1(td)+'. పెద్దదైనా చిన్నదైనా దిశ మారదు – వేగం మాత్రమే మారుతుంది!')}
 HG.items=hgPads(opts,kid,2);
 HG.q={right:res,why,gq:{G,L,ti,d0,dir:S.dir,jam:S.jam,ty},wait:0};document.getElementById('hgQ').textContent='⚙️ '+q;
 sayFree((kid?hgT('The red gear turns '+W1(d0)+'. Which way does the star gear turn? Like a clock, the other way, or does it not move?','ఎరుపు చక్రం '+W1(d0)+' తిరుగుతుంది. నక్షత్రం చక్రం ఎటు తిరుగుతుంది? గడియారంలా, వ్యతిరేకంగా, లేదా కదలదా?')
  :hgT('The red gear turns '+W1(d0)+'. Which way does the star gear turn?','ఎరుపు చక్రం '+W1(d0)+' తిరుగుతుంది. నక్షత్రం చక్రం ఎటు తిరుగుతుంది?')),LLANG)}
function hgGrPath(c,g,cx,cy,s,ang){const n=g.n,r=hgGrR(g)*s,ro=r+HG_GRH*s,ri=r-HG_GRH*s,p=2*Math.PI/n;c.beginPath();
 for(let k=0;k<n;k++){const a=ang+k*p,P=[[ri,a-.5*p],[ri,a-.27*p],[ro,a-.15*p],[ro,a+.15*p],[ri,a+.27*p]];P.forEach(([rr,aa],i)=>{const x=cx+Math.cos(aa)*rr,y=cy+Math.sin(aa)*rr;(k||i)?c.lineTo(x,y):c.moveTo(x,y)})}c.closePath()}
function hgGearDraw(c,W,H,M){const q=HG.q;if(!q||!q.gq)return;const Q=q.gq,y0=H*.14,bh=H*.5,now=performance.now();c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const[bx,by,bw,bhh]=hgGrBox(Q.G),BW=W*.86,BH=bh*.8,s=Math.min(BW/bw,BH/bhh),ox=W/2-(bx+bw/2)*s,oy=y0+bh*.06+BH/2-(by+bhh/2)*s,P=g=>[ox+g.x*s,oy+g.y*s];
 if(q.done&&!q.t1)q.t1=now;const spin=q.done&&!Q.jam?(now-q.t1)/1000*1.6:0;   // after the answer the gears turn (arc length in gear units); a jam only shakes
 const XY=Q.G.map((g,i)=>{const[x,y]=P(g);return[x+(q.done&&Q.jam?Math.sin(now/40+i*2)*M*.004:0),y]}),ANG=Q.G.map((g,i)=>g.ph+Q.dir[i]*spin/hgGrR(g));
 /* gears: teeth, body, spokes */
 Q.G.forEach((g,i)=>{const[cx,cy]=XY[i],ang=ANG[i],tg=i===Q.ti,r=hgGrR(g)*s;
  hgGrPath(c,g,cx,cy,s,ang);c.fillStyle=g.c;c.fill();c.lineWidth=tg?Math.max(3,M*.008):Math.max(1.5,M*.004);c.strokeStyle=tg?'#FFD54F':'#ffffffcc';c.stroke();
  c.fillStyle='#00000040';c.beginPath();c.arc(cx,cy,r*.66,0,7);c.fill();
  c.strokeStyle='#ffffff66';c.lineWidth=Math.max(1,r*.08);for(let k=0;k<4;k++){const a=ang+k*Math.PI/2;c.beginPath();c.moveTo(cx+Math.cos(a)*r*.3,cy+Math.sin(a)*r*.3);c.lineTo(cx+Math.cos(a)*r*.62,cy+Math.sin(a)*r*.62);c.stroke()}});
 /* belts run on a small wheel in the middle of each gear (so they never rub the teeth of a touching gear) */
 Q.L.forEach(l=>{if(l.t==='m')return;const[ax,ay]=XY[l.a],[bx2,by2]=XY[l.b],R1=hgGrR(Q.G[l.a])*s*.45,R2=hgGrR(Q.G[l.b])*s*.45,d=Math.hypot(bx2-ax,by2-ay),ph=Math.atan2(by2-ay,bx2-ax);
  [[ax,ay,R1],[bx2,by2,R2]].forEach(([x,y,R])=>{c.fillStyle='#8D6E63';c.beginPath();c.arc(x,y,R,0,7);c.fill()});
  c.strokeStyle='#3E2723';c.lineWidth=Math.max(3,M*.01);c.lineCap='round';
  if(l.t==='s'){const al=Math.acos((R1-R2)/d);[1,-1].forEach(sg=>{const a=ph+sg*al;c.beginPath();c.moveTo(ax+Math.cos(a)*R1,ay+Math.sin(a)*R1);c.lineTo(bx2+Math.cos(a)*R2,by2+Math.sin(a)*R2);c.stroke()});
   c.beginPath();c.arc(ax,ay,R1,ph+al,ph-al+2*Math.PI);c.stroke();c.beginPath();c.arc(bx2,by2,R2,ph-al,ph+al);c.stroke()}
  else{const al=Math.acos(Math.min(1,(R1+R2)/d));[1,-1].forEach(sg=>{const a=ph+sg*al;c.beginPath();c.moveTo(ax+Math.cos(a)*R1,ay+Math.sin(a)*R1);c.lineTo(bx2+Math.cos(a+Math.PI)*R2,by2+Math.sin(a+Math.PI)*R2);c.stroke()});
   c.beginPath();c.arc(ax,ay,R1,ph+al,ph-al+2*Math.PI);c.stroke();c.beginPath();c.arc(bx2,by2,R2,ph+Math.PI+al,ph+3*Math.PI-al);c.stroke()}});
 /* middles: number (Yuvaan) or ⭐, and after the answer ✋ (not moving) or 🔒 (jammed) */
 Q.G.forEach((g,i)=>{const[cx,cy]=XY[i],r=hgGrR(g)*s,tg=i===Q.ti;c.fillStyle='#FFFDF6';c.beginPath();c.arc(cx,cy,r*.3,0,7);c.fill();c.fillStyle='#1F2A44';
  if(tg){c.font=`${Math.round(r*.46)}px system-ui,"Noto Color Emoji"`;c.fillText('⭐',cx,cy+r*.03)}else if(!HG.kid){c.font=`900 ${Math.round(r*.36)}px system-ui`;c.fillText(String(i+1),cx,cy+r*.02)}
  if(q.done&&(Q.jam||!Q.dir[i])){c.font=`${Math.round(r*.5)}px system-ui,"Noto Color Emoji"`;c.fillText(Q.jam?'🔒':'✋',cx+r*.85,cy-r*.85)}});
 /* the yellow arrow on the red gear: which way a hand turns it */
 const g0=Q.G[0],[cx,cy]=XY[0],R=(hgGrR(g0)+HG_GRH+.22)*s,d=Q.d0,a0=-Math.PI*.85,a1=-Math.PI*.15,to=d>0?a1:a0;
 c.strokeStyle='#FFD54F';c.lineWidth=Math.max(3,M*.01);c.lineCap='round';c.beginPath();c.arc(cx,cy,R,a0,a1);c.stroke();
 const hx=cx+Math.cos(to)*R,hy=cy+Math.sin(to)*R,tx=-Math.sin(to)*d,ty=Math.cos(to)*d,ah=Math.max(8,M*.025);c.fillStyle='#FFD54F';c.beginPath();c.moveTo(hx+tx*ah,hy+ty*ah);c.lineTo(hx-ty*ah*.7,hy+tx*ah*.7);c.lineTo(hx+ty*ah*.7,hy-tx*ah*.7);c.closePath();c.fill();
 const tt=q.done?(q.right==='cw'?'✅ ↻':q.right==='acw'?'✅ ↺':'✅ ✋'):HG.kid?hgT('👀 Follow the teeth from red to ⭐','👀 ఎరుపు నుంచి ⭐ వరకు పళ్ళను చూడు'):hgT('🤔 Touching gears flip the turn','🤔 తాకే చక్రాలు దిశ మారుస్తాయి');
 c.fillStyle=q.done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,q.done?M*.07:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
