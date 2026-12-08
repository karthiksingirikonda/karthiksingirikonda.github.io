/* 🏠 Home Game "saw" – loaded on demand by home.js (needs home/hg.js first). */
/* 🛝 Seesaw: a seesaw with marks 1 to 5 on each side of the middle. Stomp the answer.
   Ditya: same blocks on both sides – which side goes down? (same number of blocks but one pair far out at the end – the far side wins;
   more blocks at the same place; or the same – it stays level), and how many more blocks make it level? (trap: all the red blocks). The choices are read out.
   Yuvaan: people with their weight in kg sit on marks – weight × mark on each side: which side goes down? (trap: the heavier person
   often goes UP, sometimes it stays level), where must the second person sit to balance? (trap: the same mark), and how heavy must the box
   be to balance? (trap: the same weight as the person). After the answer the seesaw tips or levels and the sums show. */
const HG_SWC={r:'#E53935',b:'#1E88E5',s:'#43A047'};
/* [emoji, name, తెలుగు name, kg] */
const HG_SWP=[['👨','Nanna','నాన్న',60],['👩','Amma','అమ్మ',50],['👦','Kiran','కిరణ్',40],['👦','Ravi','రవి',30],['👧','Sita','సీత',25],['👧','Anu','అను',20],['🧒','Chinnu','చిన్ను',15]];
const hgSwKg=v=>v+' '+hgT('kg','కిలోలు'),hgSwMk=d=>hgT('mark '+d,d+'వ గుర్తు'),hgSwNm=p=>hgT(p[1],p[2]),hgSwSide=k=>k==='r'?hgT('red','ఎరుపు'):hgT('blue','నీలం');
function hgSwOpts(r,tr,f){const o=[r];tr.forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0&&Number.isInteger(t))o.push(t)});for(let d=1;o.length<3;d++)[r+d,r-d].forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});return o.map(v=>({l:f?f(v):String(v),ans:String(v)}))}
function hgSawQ(){if(!HG)return;const kid=HG.kid,r=Math.random(),seq=(a,b)=>[...Array(b-a)].map((x,i)=>a+i+1).join(', '),bl=n=>n+' '+(n===1?hgT('block','బ్లాక్'):hgT('blocks','బ్లాకులు'));let Q;
 const SIDES=[{l:hgT('Red side','ఎరుపు వైపు'),ans:'r'},{l:hgT('Blue side','నీలం వైపు'),ans:'b'},{l:hgT('Stays level','సమానంగా ఉంటుంది'),ans:'s'}];
 const sideAsk=hgT(' Which side goes down: the red side, the blue side, or does it stay level?',' ఏ వైపు కిందికి వెళ్తుంది: ఎరుపు వైపా, నీలం వైపా, లేక సమానంగా ఉంటుందా?');
 if(kid){
  if(r<.6){const t=Math.random();let a,b,da,db,R,why;
   if(t<.4){a=b=hgRnd(1,3);const far=Math.random()<.5?'r':'b';da=far==='r'?5:2;db=far==='r'?2:5;R=far;
    why=hgT('Both sides have '+bl(a)+', but the '+hgSwSide(far)+' '+(a===1?'block is':'blocks are')+' far out at the end. Far from the middle pushes down harder – so the '+hgSwSide(far)+' side goes down!',
     'రెండు వైపులా '+bl(a)+' ఉన్నాయి, కానీ '+hgSwSide(far)+' '+(a===1?'బ్లాక్':'బ్లాకులు')+' చివర్లో, మధ్య నుంచి దూరంగా ఉన్నాయి. మధ్య నుంచి దూరంగా ఉంటే ఎక్కువ బలంగా నొక్కుతాయి – అందుకే '+hgSwSide(far)+' వైపు కిందికి వెళ్తుంది!')}
   else if(t<.75){do{a=hgRnd(1,5);b=hgRnd(1,5)}while(a===b);da=db=5;R=a>b?'r':'b';
    why=hgT('Red has '+bl(a)+' and blue has '+bl(b)+', both at the end. '+Math.max(a,b)+' is more, so the '+hgSwSide(R)+' side goes down!','ఎరుపు వైపు '+bl(a)+', నీలం వైపు '+bl(b)+' – రెండూ చివర్లోనే. '+Math.max(a,b)+' ఎక్కువ, అందుకే '+hgSwSide(R)+' వైపు కిందికి వెళ్తుంది!')}
   else{a=b=hgRnd(1,4);da=db=Math.random()<.5?5:2;R='s';
    why=hgT('Both sides have '+bl(a)+' at the same place – so it stays level!','రెండు వైపులా ఒకే చోట '+bl(a)+' – అందుకే సమానంగా ఉంటుంది!')}
   Q={ty:'down',a,b,da,db,right:R,opts:hgPick(SIDES,3),noRead:1,q:hgT('Which side goes down?','ఏ వైపు కిందికి వెళ్తుంది?'),
    say:hgT('All the blocks weigh the same. Look how many there are, and where they sit.','అన్ని బ్లాకుల బరువు ఒకటే. ఎన్ని ఉన్నాయో, ఎక్కడ ఉన్నాయో చూడు.')+sideAsk,why,
    dt:R==='s'?hgT('Stays level','సమానంగా ఉంటుంది'):(R==='r'?hgT('Red side','ఎరుపు వైపు'):hgT('Blue side','నీలం వైపు'))+' ⬇️'}}
  else{const a=hgRnd(3,6),b=hgRnd(1,a-1),e=a-b;
   Q={ty:'add',a,b,da:5,db:5,e,right:String(e),opts:hgSwOpts(e,[a,b,e+1]),q:hgT('How many more blue blocks to make it level?','సమానం కావాలంటే ఇంకా ఎన్ని నీలం బ్లాకులు?'),
    say:hgT('The red side has '+bl(a)+' and the blue side has '+bl(b)+'. How many more blocks must we put on the blue side to make it level?','ఎరుపు వైపు '+bl(a)+', నీలం వైపు '+bl(b)+' ఉన్నాయి. సమానం కావాలంటే నీలం వైపు ఇంకా ఎన్ని బ్లాకులు పెట్టాలి?'),
    why:hgT('Count on from '+b+' to '+a+': '+seq(b,a)+'. That is '+bl(e)+' more – then both sides have '+a+'!',b+' నుంచి '+a+' దాకా లెక్కపెట్టు: '+seq(b,a)+'. అంటే ఇంకా '+bl(e)+' – అప్పుడు రెండు వైపులా '+a+'!'),
    dt:b+' + '+e+' = '+a}}}
 else{const t=r<.4?'which':r<.7?'where':'weight',P=HG_SWP;
  if(t==='which'){const u=Math.random(),cat=u<.45?'trap':u<.7?'level':'plain';let A,B,da,db,tl,tr;
   for(let z=0;z<2000;z++){[A,B]=hgPick(P,2);da=hgRnd(1,5);db=hgRnd(1,5);tl=A[3]*da;tr=B[3]*db;
    const c2=tl===tr?'level':(tl>tr)===(A[3]>B[3])?'plain':'trap';if(c2===cat&&!(c2==='plain'&&da===db&&Math.random()<.5))break}
   const R=tl===tr?'s':tl>tr?'r':'b',hv=A[3]>B[3]?A:B;
   const sums=hgT('Red: ','ఎరుపు: ')+A[3]+' × '+da+' = '+tl+'. '+hgT('Blue: ','నీలం: ')+B[3]+' × '+db+' = '+tr+'. ';
   Q={ty:t,A,B,da,db,tl,tr,right:R,opts:hgPick(SIDES,3),q:hgT('Which side goes down?','ఏ వైపు కిందికి వెళ్తుంది?'),
    say:hgT('Red side: '+hgSwNm(A)+', '+A[3]+' kg, at mark '+da+'. Blue side: '+hgSwNm(B)+', '+B[3]+' kg, at mark '+db+'.','ఎరుపు వైపు: '+hgSwNm(A)+', '+A[3]+' కిలోలు, '+da+'వ గుర్తు దగ్గర. నీలం వైపు: '+hgSwNm(B)+', '+B[3]+' కిలోలు, '+db+'వ గుర్తు దగ్గర.')+sideAsk,
    why:hgT('Weight × mark on each side. ','ప్రతి వైపు బరువు × గుర్తు గుణించు. ')+sums+(R==='s'?hgT('Both are '+tl+' – the seesaw stays level!','రెండూ '+tl+' – సీ-సా సమానంగా ఉంటుంది!')
     :hgT(Math.max(tl,tr)+' is more, so the '+hgSwSide(R)+' side goes down'+((R==='r')!==(hv===A)?' – even though '+hgSwNm(hv)+' is heavier!':'.'),Math.max(tl,tr)+' ఎక్కువ, అందుకే '+hgSwSide(R)+' వైపు కిందికి వెళ్తుంది'+((R==='r')!==(hv===A)?' – '+hgSwNm(hv)+' బరువు ఎక్కువైనా సరే!':'.'))),
    dt:tl+(tl===tr?' = ':tl>tr?' > ':' < ')+tr}}
  else if(t==='where'){const all=[];P.forEach(A=>P.forEach(B=>{if(A===B)return;for(let da=1;da<=5;da++)for(let db=1;db<=5;db++)if(da!==db&&A[3]*da===B[3]*db)all.push([A,B,da,db])}));
   const[A,B,da,db]=hgPick(all,1)[0],m=A[3]*da,tr2=B[3]*da/A[3];
   Q={ty:t,A,B,da,db,m,right:String(db),opts:[db,da].concat(Number.isInteger(tr2)&&tr2>=1&&tr2<=5&&tr2!==db&&tr2!==da?[tr2]:hgPick([1,2,3,4,5].filter(x=>x!==db&&x!==da),1)).map(v=>({l:hgT('Mark '+v,v+'వ గుర్తు'),ans:String(v)})),
    q:hgT('Where must '+hgSwNm(B)+' sit to make it level?','సమానం కావాలంటే '+hgSwNm(B)+' ఎక్కడ కూర్చోవాలి?'),
    say:hgT(hgSwNm(A)+', '+A[3]+' kg, sits at mark '+da+' on the red side. '+hgSwNm(B)+' weighs '+B[3]+' kg. At which mark on the blue side must '+hgSwNm(B)+' sit to make the seesaw level?','ఎరుపు వైపు '+da+'వ గుర్తు దగ్గర '+hgSwNm(A)+', '+A[3]+' కిలోలు. '+hgSwNm(B)+' బరువు '+B[3]+' కిలోలు. సీ-సా సమానం కావాలంటే నీలం వైపు ఏ గుర్తు దగ్గర కూర్చోవాలి?'),
    why:hgT('Red: '+A[3]+' × '+da+' = '+m+'. Blue must make '+m+' too: '+B[3]+' × '+db+' = '+m+'. So mark '+db+'! '+(B[3]<A[3]?'The lighter one sits further out.':'The heavier one sits nearer the middle.'),
     'ఎరుపు: '+A[3]+' × '+da+' = '+m+'. నీలం కూడా '+m+' కావాలి: '+B[3]+' × '+db+' = '+m+'. కాబట్టి '+db+'వ గుర్తు! '+(B[3]<A[3]?'తేలికైనవాళ్ళు దూరంగా కూర్చోవాలి.':'బరువైనవాళ్ళు మధ్యకు దగ్గరగా కూర్చోవాలి.')),
    dt:A[3]+' × '+da+' = '+B[3]+' × '+db}}
  else{const all=[];P.forEach(A=>{for(let da=1;da<=5;da++)for(let db=1;db<=5;db++){const w=A[3]*da/db;if(db!==da&&Number.isInteger(w)&&w%5===0&&w<=120&&w>=10)all.push([A,da,db,w])}});
   const[A,da,db,w]=hgPick(all,1)[0],m=A[3]*da,tw=A[3]*db/da;
   Q={ty:t,A,da,db,w,m,right:String(w),opts:hgSwOpts(w,[A[3],Number.isInteger(tw)?tw:0,w+10,w-10,w+5],hgSwKg),q:hgT('How heavy must the box be to make it level?','సమానం కావాలంటే పెట్టె బరువు ఎంత ఉండాలి?'),
    say:hgT(hgSwNm(A)+', '+A[3]+' kg, sits at mark '+da+' on the red side. A box of mangoes sits at mark '+db+' on the blue side. How heavy must the box be to make the seesaw level?','ఎరుపు వైపు '+da+'వ గుర్తు దగ్గర '+hgSwNm(A)+', '+A[3]+' కిలోలు. నీలం వైపు '+db+'వ గుర్తు దగ్గర మామిడిపండ్ల పెట్టె. సీ-సా సమానం కావాలంటే పెట్టె బరువు ఎంత ఉండాలి?'),
    why:hgT('Red: '+A[3]+' × '+da+' = '+m+'. The box must make '+m+' too: '+m+' ÷ '+db+' = '+w+' kg. '+(db>da?'The box is further out, so it can be lighter.':'The box is nearer the middle, so it must be heavier.'),
     'ఎరుపు: '+A[3]+' × '+da+' = '+m+'. పెట్టె కూడా '+m+' చేయాలి: '+m+' ÷ '+db+' = '+w+' కిలోలు. '+(db>da?'పెట్టె దూరంగా ఉంది, అందుకే తేలికగా ఉంటే చాలు.':'పెట్టె మధ్యకు దగ్గరగా ఉంది, అందుకే బరువుగా ఉండాలి.')),
    dt:A[3]+' × '+da+' = '+w+' × '+db}}}
 if(!Q.noRead&&Q.ty!=='which')Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,4);
 if(Q.ty==='down'||Q.ty==='which')HG.items.forEach(it=>{it.c=HG_SWC[it.ans]});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,sq:Q,wait:0};document.getElementById('hgQ').textContent='🛝 '+Q.q;
 sayFree(Q.say+(kid&&!Q.noRead?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
function hgSawDraw(c,W,H,M){const q=HG.q;if(!q||!q.sq)return;const Q=q.sq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)};
 const px=W/2,py=y0+bh*.6,Lh=W*.4,bt=Math.max(4,M*.018),X=d=>d*Lh/5.25,tilt=.15,es=Math.min(W*.1,bh*.14),fsm=Math.min(M*.034,W*.035);
 let a=0;if(Q.ty==='down'||Q.ty==='which'){if(done)a=Q.right==='r'?-tilt:Q.right==='b'?tilt:0}else if(Q.ty==='add'||Q.ty==='where'){if(!done)a=-tilt}
 /* the stand and the ground (they do not tip) */
 c.fillStyle='#8D6E63';c.beginPath();c.moveTo(px,py+bt*.4);c.lineTo(px-W*.06,py+bh*.24);c.lineTo(px+W*.06,py+bh*.24);c.closePath();c.fill();
 c.strokeStyle='#A5D6A7';c.lineWidth=Math.max(2,M*.006);c.beginPath();c.moveTo(W*.06,py+bh*.24);c.lineTo(W*.94,py+bh*.24);c.stroke();
 c.save();c.translate(px,py);c.rotate(a);
 c.fillStyle='#D7CCC8';hgRR(c,-Lh,-bt/2,2*Lh,bt,bt/2);c.fill();c.fillStyle=HG_SWC.r;c.fillRect(-Lh,-bt/2,Lh*.12,bt);c.fillStyle=HG_SWC.b;c.fillRect(Lh*.88,-bt/2,Lh*.12,bt);
 for(let d=1;d<=5;d++)[-1,1].forEach(sg=>{c.fillStyle='#5D4037';c.fillRect(sg*X(d)-1,-bt/2,2,bt);txt(String(d),sg*X(d),bt/2+fsm*.9,fsm,Lh*.18,'#ECEFF1',800)});
 c.fillStyle='#FFD54F';c.beginPath();c.arc(0,0,bt*.45,0,7);c.fill();
 const blocks=(n,x,col,from,lit)=>{const s=Math.min(W*.065,bh*.075);for(let i=0;i<n;i++){const y=-bt/2-(i+1)*s,isNew=i>=from;c.fillStyle=isNew?'#90CAF9':col;c.fillRect(x-s/2+1,y+1,s-2,s-2);c.strokeStyle=isNew?'#FFD54F':'#ffffff88';c.lineWidth=Math.max(1,M*.004);c.strokeRect(x-s/2+1,y+1,s-2,s-2);
   if(lit)txt(String(i+1),x,y+s/2,s*.55,s*.8,'#fff')}};
 const person=(p,x,kg,lit)=>{c.fillStyle='#fff';c.font=`900 ${Math.round(es)}px system-ui,"Noto Color Emoji"`;c.fillText(p[0],x,-bt/2-es*.55);txt(kg,x,-bt/2-es*1.3,fsm*1.1,Lh*.36,lit?'#FFD54F':'#FFF59D',800)};
 if(Q.ty==='down'||Q.ty==='add'){blocks(Q.a,-X(Q.da),HG_SWC.r,99,done);blocks(Q.ty==='add'&&done?Q.a:Q.b,X(Q.db),HG_SWC.b,Q.ty==='add'?Q.b:99,done)}
 else if(Q.ty==='which'){person(Q.A,-X(Q.da),hgSwKg(Q.A[3]),done);person(Q.B,X(Q.db),hgSwKg(Q.B[3]),done)}
 else if(Q.ty==='where'){person(Q.A,-X(Q.da),hgSwKg(Q.A[3]),done);if(done)person(Q.B,X(Q.db),hgSwKg(Q.B[3]),true)}
 else{person(Q.A,-X(Q.da),hgSwKg(Q.A[3]),done);c.fillStyle='#fff';c.font=`900 ${Math.round(es*.9)}px system-ui,"Noto Color Emoji"`;c.fillText('📦',X(Q.db),-bt/2-es*.5);txt(done?hgSwKg(Q.w):'? '+hgT('kg','కిలోలు'),X(Q.db),-bt/2-es*1.25,fsm*1.1,Lh*.36,done?'#FFD54F':'#FFF59D',800)}
 c.restore();
 if(Q.ty==='where'&&!done){const x=W*.84,y=y0+bh*.14;c.fillStyle='#fff';c.font=`900 ${Math.round(es)}px system-ui,"Noto Color Emoji"`;c.fillText(Q.B[0],x,y);c.textAlign='right';txt(hgSwNm(Q.B)+' '+hgSwKg(Q.B[3])+' → ?',x-es*.7,y,fsm*1.2,W*.62,'#FFF59D',800);c.textAlign='center'}
 if(done&&(Q.ty==='which'||Q.ty==='where'||Q.ty==='weight')){const R=Q.ty==='which'?[Q.tl,Q.tr]:[Q.m,Q.m],L1=Q.A[3]+' × '+Q.da+' = '+R[0],L2=(Q.ty==='weight'?Q.w:Q.B[3])+' × '+Q.db+' = '+R[1];
  txt(L1,W*.27,y0+bh*.1,fsm*1.3,W*.42,'#EF9A9A',800);txt(L2,W*.73,y0+bh*.1,fsm*1.3,W*.42,'#90CAF9',800)}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='down'?hgT('👀 Count the blocks – and look where they sit!','👀 బ్లాకులు లెక్కపెట్టు – అవి ఎక్కడ ఉన్నాయో చూడు!'):Q.ty==='add'?hgT('🤔 Make both sides the same','🤔 రెండు వైపులా సమానం చేయి')
  :hgT('🤔 Weight × mark on each side','🤔 ప్రతి వైపు బరువు × గుర్తు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
