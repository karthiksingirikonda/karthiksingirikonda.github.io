/* 🏠 Home Game "hide" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔲 Hidden Shapes: count the shapes – the small ones, the big ones and the ones hiding inside. Stomp the answer.
   Ditya: a jumble of shapes – how many triangles / squares / circles? (traps: an upside-down triangle is still a triangle; a long rectangle is
   NOT a square; an egg-shaped oval is NOT a circle; colour and size do not matter), and a paper or a chapati is cut along dotted lines –
   how many pieces? (trap: the number of lines – 2 straight cuts can make 3 or 4 pieces). The choices are read out.
   Yuvaan: squares in a grid (trap: only the small ones), triangles in a fan of lines from one corner (trap: only the small ones),
   rectangles in a bar of boxes, and triangles in a triangle made of small triangles (traps: the upside-down ones, the big one).
   After the answer the shapes light up size by size, with the count of each size. */
const HG_HDN={tri:['triangles','త్రిభుజాలు'],sq:['squares','చతురస్రాలు'],circ:['circles','వృత్తాలు']};
function hgHdOpts(r,tr){const o=[r];tr.concat([r+1,r-1,r+2,r+3]).forEach(t=>{if(o.length<3&&t>0&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
/* Ditya's cuts: unit square / circle (0..1); lines; where each piece's middle is */
const HG_HDC=[
 {f:'sq',L:[[[.5,0],[.5,1]]],P:[[.25,.5],[.75,.5]]},
 {f:'sq',L:[[[0,0],[1,1]]],P:[[.72,.28],[.28,.72]]},
 {f:'sq',L:[[[.5,0],[.5,1]],[[0,.5],[1,.5]]],P:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]]},
 {f:'sq',L:[[[1/3,0],[1/3,1]],[[2/3,0],[2/3,1]]],P:[[1/6,.5],[.5,.5],[5/6,.5]]},
 {f:'sq',L:[[[0,0],[1,1]],[[1,0],[0,1]]],P:[[.5,.2],[.8,.5],[.5,.8],[.2,.5]]},
 {f:'sq',L:[[[0,.25],[1,.25]],[[0,.5],[1,.5]],[[0,.75],[1,.75]]],P:[[.5,.125],[.5,.375],[.5,.625],[.5,.875]]},
 {f:'sq',L:[[[.5,0],[.5,1]],[[0,1/3],[1,1/3]],[[0,2/3],[1,2/3]]],P:[[.25,1/6],[.75,1/6],[.25,.5],[.75,.5],[.25,5/6],[.75,5/6]]},
 {f:'ci',L:[[[0,.5],[1,.5]]],P:[[.5,.27],[.5,.73]]},
 {f:'ci',L:[[[.5,0],[.5,1]],[[0,.5],[1,.5]]],P:[[.3,.3],[.7,.3],[.3,.7],[.7,.7]]},
 {f:'ci',L:[0,60,120].map(a=>{const r=a*Math.PI/180;return[[.5+.5*Math.cos(r),.5+.5*Math.sin(r)],[.5-.5*Math.cos(r),.5-.5*Math.sin(r)]]}),P:[30,90,150,210,270,330].map(a=>[.5+.31*Math.cos(a*Math.PI/180),.5+.31*Math.sin(a*Math.PI/180)])},
 {f:'ci',L:[[[.35,.5-Math.sqrt(.25-.0225)],[.35,.5+Math.sqrt(.25-.0225)]],[[.65,.5-Math.sqrt(.25-.0225)],[.65,.5+Math.sqrt(.25-.0225)]]],P:[[.19,.5],[.5,.5],[.81,.5]]}];
const hgHdSum=a=>a.reduce((x,y)=>x+y,0);
function hgHideQ(){if(!HG)return;const kid=HG.kid;let Q;const r=Math.random();
 if(kid){
  if(r<.55){/* a jumble of shapes */
   const tg=hgPick(['tri','sq','circ'],1)[0],n=hgRnd(2,5),tot=hgRnd(Math.max(6,n+2),8),slots=hgPick([0,1,2,3,4,5,6,7],tot),col=()=>HG_COL[hgRnd(0,7)];
   const S=[];let tricky=0,L=0;
   for(let i=0;i<n;i++){let rot=0,sz=.65+Math.random()*.35;if(tg==='tri'){rot=i===0?hgPick([Math.PI,Math.PI/2,Math.PI*1.5],1)[0]:hgPick([0,0,Math.PI,.4],1)[0];if(rot)tricky++}S.push({k:tg,rot,sz,c:col(),t:1})}
   const look=tg==='sq'?'rect':tg==='circ'?'oval':null;if(look){L=hgRnd(1,Math.min(2,tot-n-1));for(let i=0;i<L;i++)S.push({k:look,rot:Math.random()<.5?0:Math.PI/2,sz:.8+Math.random()*.2,c:col()})}
   const oth=['tri','sq','circ'].filter(x=>x!==tg).concat(tg==='tri'?['rect']:[]);while(S.length<tot)S.push({k:hgPick(oth,1)[0],rot:0,sz:.65+Math.random()*.35,c:col()});
   const sh=hgPick(S,S.length);sh.forEach((s,i)=>s.slot=slots[i]);
   const N=HG_HDN[tg],why={tri:hgT('Triangles: '+n+'. '+(tricky?'The upside-down and tipped-over ones are triangles too – ':'')+'3 sides and 3 corners make a triangle!','త్రిభుజాలు: '+n+'. '+(tricky?'తలకిందులైనవీ, వాలినవీ కూడా త్రిభుజాలే – ':'')+'3 భుజాలు, 3 మూలలు ఉంటే త్రిభుజం!'),
    sq:hgT('Squares: '+n+'. The long ones are rectangles, not squares – a square has 4 equal sides. Big or small, any colour, it is still a square!','చతురస్రాలు: '+n+'. పొడవాటివి దీర్ఘచతురస్రాలు, చతురస్రాలు కావు – చతురస్రానికి 4 సమాన భుజాలు. పెద్దదైనా, చిన్నదైనా, ఏ రంగైనా చతురస్రమే!'),
    circ:hgT('Circles: '+n+'. The egg shapes are ovals, not circles – a circle is round the same all the way. Big or small, it is still a circle!','వృత్తాలు: '+n+'. గుడ్డు ఆకారాలు అండాకారాలు, వృత్తాలు కావు – వృత్తం అన్ని వైపులా ఒకేలా గుండ్రంగా ఉంటుంది. పెద్దదైనా, చిన్నదైనా వృత్తమే!')}[tg];
   Q={ty:'kind',tg,n,sh,right:String(n),opts:hgHdOpts(n,[look?n+L:n-tricky,n+1,n-1]),q:hgT('How many '+N[0]+'?','ఎన్ని '+N[1]+'?'),
    say:hgT('Look at all the shapes. How many '+N[0]+' can you find?','ఆకారాలన్నీ చూడు. ఎన్ని '+N[1]+' ఉన్నాయి?'),why}}
  else{/* cut along the dotted lines: how many pieces? */
   const C=hgPick(HG_HDC,1)[0],Lc=C.L.length,P=C.P.length,ro=C.f==='ci';
   Q={ty:'cut',C,right:String(P),opts:hgHdOpts(P,[Lc,P+1,P-1]),q:hgT('How many pieces?','ఎన్ని ముక్కలు?'),
    say:ro?hgT('We cut the chapati along the dotted lines. How many pieces will there be?','చపాతీని చుక్కల గీతల వెంబడి కోస్తాం. ఎన్ని ముక్కలు అవుతాయి?'):hgT('We cut the paper along the dotted lines. How many pieces will there be?','కాగితాన్ని చుక్కల గీతల వెంబడి కత్తిరిస్తాం. ఎన్ని ముక్కలు అవుతాయి?'),
    why:hgT((Lc===1?'1 cut makes ':Lc+' cuts make ')+P+' pieces – count the pieces, not the lines!',Lc+' గీత'+(Lc===1?'':'ల')+'తో '+P+' ముక్కలు – గీతలు కాదు, ముక్కలు లెక్కపెట్టు!')}}}
 else{let G=[],tot,smallOnly;const ty=r<.28?'grid':r<.52?'fan':r<.74?'strip':'tgrid';Q={ty};
  if(ty==='grid'){const[n,m]=hgPick([[2,2],[2,3],[3,3],[2,4],[3,4],[3,3]],1)[0];Q.n=n;Q.m=m;
   for(let s=1;s<=Math.min(n,m);s++){const P=[];for(let i=0;i+s<=n;i++)for(let j=0;j+s<=m;j++)P.push([[j,i],[j+s,i],[j+s,i+s],[j,i+s]]);G.push({l:[s+' × '+s,s+' × '+s],P})}
   tot=hgHdSum(G.map(g=>g.P.length));smallOnly=n*m;
   Object.assign(Q,{right:String(tot),opts:hgHdOpts(tot,[n*m,n*m+1,tot-1]),q:hgT('How many squares in all?','మొత్తం ఎన్ని చతురస్రాలు?'),
    say:hgT('Count every square – the small ones and the big ones. How many squares are there in all?','ప్రతి చతురస్రం లెక్కపెట్టు – చిన్నవీ, పెద్దవీ. మొత్తం ఎన్ని చతురస్రాలు ఉన్నాయి?'),
    why:hgT(G.map((g,i)=>(i?g.l[0]:'1 × 1 squares')+': '+g.P.length).join(', ')+'. '+G.map(g=>g.P.length).join(' + ')+' = '+tot+'. Not just the '+smallOnly+' small ones!',
     G.map((g,i)=>(i?g.l[1]:'1 × 1 చతురస్రాలు')+': '+g.P.length).join(', ')+'. '+G.map(g=>g.P.length).join(' + ')+' = '+tot+'. '+smallOnly+' చిన్నవి మాత్రమే కాదు!')})}
  else if(ty==='fan'){const Lc=hgRnd(1,4);let cu;do{cu=[...Array(Lc)].map(()=>.12+Math.random()*.76).sort((a,b)=>a-b)}while([0].concat(cu,[1]).some((x,i,a)=>i&&x-a[i-1]<.13));
   const B=[0].concat(cu,[1]),P=Lc+1;Q.B=B;
   for(let s=1;s<=P;s++){const T=[];for(let i=0;i+s<=P;i++)T.push([[.5,0],[B[i],1],[B[i+s],1]]);G.push({l:[s===1?'1 part':s+' parts',s===1?'1 భాగం':s+' భాగాలు'],P:T})}
   tot=hgHdSum(G.map(g=>g.P.length));
   Object.assign(Q,{right:String(tot),opts:hgHdOpts(tot,[P,P+1,tot-1]),q:hgT('How many triangles in all?','మొత్తం ఎన్ని త్రిభుజాలు?'),
    say:hgT('Lines go from the top corner down to the bottom line. Count every triangle, small and big. How many triangles in all?','పై మూల నుంచి కింది గీత దాకా గీతలు ఉన్నాయి. చిన్నవీ, పెద్దవీ – ప్రతి త్రిభుజం లెక్కపెట్టు. మొత్తం ఎన్ని త్రిభుజాలు?'),
    why:hgT('The bottom line has '+P+' parts. '+G.map((g,i)=>(i?'with ':'Triangles with ')+g.l[0]+': '+g.P.length).join(', ')+'. '+G.map(g=>g.P.length).join(' + ')+' = '+tot+'.',
     'కింది గీతకు '+P+' భాగాలు. '+G.map(g=>g.l[1]+' ఉన్నవి: '+g.P.length).join(', ')+'. '+G.map(g=>g.P.length).join(' + ')+' = '+tot+'.')})}
  else if(ty==='strip'){const n=hgRnd(3,6);Q.n=n;
   for(let s=1;s<=n;s++){const P=[];for(let i=0;i+s<=n;i++)P.push([[i,0],[i+s,0],[i+s,1],[i,1]]);G.push({l:[s===1?'1 box':s+' boxes',s===1?'1 గడి':s+' గడులు'],P})}
   tot=hgHdSum(G.map(g=>g.P.length));
   Object.assign(Q,{right:String(tot),opts:hgHdOpts(tot,[n,2*n-1,tot-1]),q:hgT('How many rectangles in all?','మొత్తం ఎన్ని దీర్ఘచతురస్రాలు?'),
    say:hgT('A bar is cut into '+n+' boxes. Every box is a rectangle, and boxes side by side make bigger rectangles. How many rectangles in all?','ఒక పట్టీ '+n+' గడులుగా ఉంది. ప్రతి గడి ఒక దీర్ఘచతురస్రం, పక్కపక్కన ఉన్న గడులు కలిస్తే పెద్ద దీర్ఘచతురస్రాలు. మొత్తం ఎన్ని దీర్ఘచతురస్రాలు?'),
    why:hgT(G.map((g,i)=>(i?'with ':'Rectangles with ')+g.l[0]+': '+g.P.length).join(', ')+'. '+G.map(g=>g.P.length).join(' + ')+' = '+tot+'. Not just the '+n+' boxes!',
     G.map(g=>g.l[1]+' ఉన్నవి: '+g.P.length).join(', ')+'. '+G.map(g=>g.P.length).join(' + ')+' = '+tot+'. '+n+' గడులు మాత్రమే కాదు!')})}
  else{const S=hgPick([2,3,3,3,2,4],1)[0];Q.S=S;const pt=(i,j)=>[j-i/2,i*.866];
   const lab=(s,dn)=>dn?(s===1?['small upside-down ones','తలకిందులైన చిన్నవి']:['upside-down ones made of '+s*s+' small',''+s*s+' చిన్నవాటితో తలకిందులైనవి'])
    :(s===1?['small ones pointing up','పైకి చూసే చిన్నవి']:s===S?['the big one','పెద్దది']:['made of '+s*s+' small',s*s+' చిన్నవాటితో']);
   for(let s=1;s<=S;s++){const U=[],D=[];for(let i=0;i+s<=S;i++)for(let j=0;j<=i;j++)U.push([pt(i,j),pt(i+s,j),pt(i+s,j+s)]);
    for(let i=0;i+s<=S;i++)for(let j=0;j+s<=i;j++)D.push([pt(i,j),pt(i,j+s),pt(i+s,j+s)]);
    G.push({l:lab(s,0),P:U});if(D.length)G.push({l:lab(s,1),P:D})}
   tot=hgHdSum(G.map(g=>g.P.length));
   Object.assign(Q,{right:String(tot),opts:hgHdOpts(tot,[S*S,tot-1,S*S+1]),q:hgT('How many triangles in all?','మొత్తం ఎన్ని త్రిభుజాలు?'),
    say:hgT('A big triangle is made of small triangles. Count every triangle, small and big. How many triangles in all?','ఒక పెద్ద త్రిభుజం చిన్న త్రిభుజాలతో ఉంది. చిన్నవీ, పెద్దవీ – ప్రతి త్రిభుజం లెక్కపెట్టు. మొత్తం ఎన్ని త్రిభుజాలు?'),
    why:hgT(hgGrCapH(G.map(g=>g.l[0]+': '+g.P.length).join(', '))+'. '+G.map(g=>g.P.length).join(' + ')+' = '+tot+'.',G.map(g=>g.l[1]+': '+g.P.length).join(', ')+'. '+G.map(g=>g.P.length).join(' + ')+' = '+tot+'.')})}
  Q.G=G}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,4);
 HG.q={right:Q.right,why:Q.why,hq:Q,wait:0};document.getElementById('hgQ').textContent='🔲 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
const hgGrCapH=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* one shape for Ditya's jumble: centre (x, y), radius r */
function hgHdShape(c,k,x,y,r,rot,col,M){c.save();c.translate(x,y);c.rotate(rot||0);c.beginPath();
 if(k==='tri'){for(let i=0;i<3;i++){const a=-Math.PI/2+i*2*Math.PI/3;i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r+r*.12):c.moveTo(Math.cos(a)*r,Math.sin(a)*r+r*.12)}c.closePath()}
 else if(k==='sq')c.rect(-r*.72,-r*.72,r*1.44,r*1.44);
 else if(k==='rect')c.rect(-r,-r*.42,r*2,r*.84);
 else if(k==='circ')c.arc(0,0,r*.8,0,7);
 else c.ellipse(0,0,r,r*.55,0,0,7);
 c.fillStyle=col;c.fill();c.lineWidth=Math.max(1.5,M*.004);c.strokeStyle='#ffffffcc';c.stroke();c.restore()}
function hgHdPoly(c,P,f){c.beginPath();P.forEach((p,i)=>{const[x,y]=f(p);i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath()}
function hgHideDraw(c,W,H,M){const q=HG.q;if(!q||!q.hq)return;const Q=q.hq,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now(),gl=.55+.45*Math.sin(now/160);
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';let tt,f;const lw=Math.max(2,M*.006);
 if(Q.ty==='kind'){const rr=Math.min(bh*.15,W*.085);let k=0;
  for(const s of Q.sh){const j=s.slot%4,r2=Math.floor(s.slot/4),x=W*(.16+.227*j),y=y0+bh*(.31+.38*r2),R=rr*s.sz;
   if(done&&s.t){c.globalAlpha=gl;c.fillStyle='#FFD54F55';c.beginPath();c.arc(x,y,rr*1.18,0,7);c.fill();c.globalAlpha=1}
   hgHdShape(c,s.k,x,y,R,s.rot,s.c,M);if(done&&s.t){k++;c.fillStyle='#FFD54F';c.font=`900 ${Math.round(rr*.5)}px system-ui`;c.fillText(String(k),x+rr*.95,y-rr*.85)}}
  tt=done?'✅ '+Q.n+' '+hgT(HG_HDN[Q.tg][0],HG_HDN[Q.tg][1]):hgT('👀 Turned, big or small – look closely!','👀 తిరిగినా, పెద్దదైనా, చిన్నదైనా – బాగా చూడు!')}
 else if(Q.ty==='cut'){const C=Q.C,S=Math.min(bh*.66,W*.5),ox=W/2-S/2,oy=y0+bh*.46-S/2;f=p=>[ox+p[0]*S,oy+p[1]*S];
  c.fillStyle=C.f==='ci'?'#E2B46B':'#FFF59D';c.beginPath();if(C.f==='ci')c.arc(W/2,oy+S/2,S/2,0,7);else c.rect(ox,oy,S,S);c.fill();c.lineWidth=lw;c.strokeStyle=C.f==='ci'?'#A1702F':'#F9A825';c.stroke();
  if(C.f==='ci'){c.fillStyle='#A1702F55';for(let i=0;i<9;i++){const a=i*2.4,rd=S*(.12+.3*((i*37)%10)/10);c.beginPath();c.arc(W/2+Math.cos(a)*rd,oy+S/2+Math.sin(a)*rd,S*.025,0,7);c.fill()}}
  c.strokeStyle=done?'#C62828':'#1F2A44';c.lineWidth=done?lw*1.4:lw;c.setLineDash(done?[]:[M*.018,M*.012]);for(const[a,b]of C.L){const p=f(a),e=f(b);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(e[0],e[1]);c.stroke()}c.setLineDash([]);
  if(!done){const[a,b]=C.L[0],p=f(a);c.fillStyle='#000';c.font=`${Math.round(S*.14)}px system-ui,"Noto Color Emoji"`;c.fillText('✂️',p[0],p[1]-S*.06)}
  else C.P.forEach((p,i)=>{const[x,y]=f(p);c.fillStyle='#1F2A44';c.beginPath();c.arc(x,y,S*.075,0,7);c.fill();c.fillStyle='#FFD54F';c.font=`900 ${Math.round(S*.09)}px system-ui`;c.fillText(String(i+1),x,y+S*.005)});
  tt=done?'✅ '+C.P.length+' '+hgT('pieces','ముక్కలు'):hgT('🤔 Count the pieces, not the lines','🤔 గీతలు కాదు, ముక్కలు లెక్కపెట్టు')}
 else{/* Yuvaan's figures: f maps the figure's own units to the screen */
  const cy=y0+bh*.5;
  if(Q.ty==='grid'){const cs=Math.min(bh*.62/Q.n,W*.6/Q.m),gx=W/2-cs*Q.m/2,gy=cy-cs*Q.n/2;f=p=>[gx+p[0]*cs,gy+p[1]*cs]}
  else if(Q.ty==='strip'){const cw=Math.min(W*.8/Q.n,bh*.5*.6),h=cw/.6,gx=W/2-cw*Q.n/2,gy=cy-h/2;f=p=>[gx+p[0]*cw,gy+p[1]*h]}
  else if(Q.ty==='fan'){const ay=y0+bh*.16,yb=y0+bh*.84,bw=Math.min(W*.76,(yb-ay)*1.4),xl=W/2-bw/2;f=p=>[xl+p[0]*bw,ay+p[1]*(yb-ay)]}
  else{const a=Math.min(W*.66/Q.S,bh*.66/(Q.S*.866)),top=y0+bh*.17;f=p=>[W/2+p[0]*a,top+p[1]*a]}
  const base=Q.G[0].P;
  if(Q.ty==='fan'){hgHdPoly(c,Q.G[Q.G.length-1].P[0],f);c.fillStyle='#ffffff10';c.fill()}
  for(const P of Q.ty==='fan'?Q.G[Q.G.length-1].P.concat(base):base){hgHdPoly(c,P,f);if(Q.ty!=='fan'){c.fillStyle='#ffffff10';c.fill()}c.lineWidth=lw;c.strokeStyle='#ECEFF1';c.stroke()}
  if(done){q.dt=q.dt||now;const gi=Math.floor((now-q.dt)/850)%Q.G.length,g=Q.G[gi];
   g.P.forEach((P,i)=>{hgHdPoly(c,P,f);c.fillStyle='#FFD54F33';c.fill();c.lineWidth=lw*1.6;c.strokeStyle='#FFD54F';c.stroke()});
   const lab=hgT(g.l[0],g.l[1])+': '+g.P.length;c.fillStyle='#FFD54F';hgFitF(c,lab,Math.min(bh*.07,W*.055),W*.84,900);c.fillText(lab,W/2,y0+bh*.07)}
  tt=done?'✅ '+Q.G.map(g=>g.P.length).join(' + ')+' = '+Q.right:hgT('🤔 Small ones, big ones – count them all!','🤔 చిన్నవీ, పెద్దవీ – అన్నీ లెక్కపెట్టు!')}
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
