/* 🏠 Home Game "mach" – loaded on demand by home.js (needs home/hg.js first). */
/* 🎛️ Number Machine: a number goes IN, the machine does its secret job and a new number comes OUT. Stomp the answer.
   Ditya (numbers up to 10, with dots to count): two examples, then "this number goes in – what comes out?" (traps: the same number,
   another job's answer), and "what does the machine do?" – 1, 2 or 3 more, 1 or 2 less, or double. The choices are read out.
   Yuvaan: two examples where the FIRST one also fits a wrong rule (2 → 4 is + 2 or × 2) – what comes out? (trap: the rule that fits only
   the first example), find the secret rule from two examples (same trap), work backwards – what went in? (traps: undoing only one step,
   running the machine forwards), and two machines in a row (traps: the wrong order, stopping after the first machine).
   Every rule is a straight-line rule (× then + or −), so two examples fix it; the answer is checked against every example.
   After the answer the machine shows its rule. */
const hgMcF=(r,x)=>r.k==='add'?x+r.a:r.k==='sub'?x-r.a:r.k==='mul'?x*r.a:r.k==='ma'?x*r.a+r.b:x*r.a-r.b;
const hgMcEq=(r,s)=>[1,2,3].every(x=>hgMcF(r,x)===hgMcF(s,x));
const hgMcSym=r=>r.k==='add'?'+ '+r.a:r.k==='sub'?'− '+r.a:r.k==='mul'?'× '+r.a:r.k==='ma'?'× '+r.a+' + '+r.b:'× '+r.a+' − '+r.b;
/* the rule in words (for the voice) */
const hgMcSay=r=>r.k==='add'?hgT('add '+r.a,r.a+' కలుపు'):r.k==='sub'?hgT('take away '+r.a,r.a+' తీసివేయి'):r.k==='mul'?hgT('multiply by '+r.a,r.a+'తో గుణించు')
 :r.k==='ma'?hgT('multiply by '+r.a+', then add '+r.b,r.a+'తో గుణించి, '+r.b+' కలుపు'):hgT('multiply by '+r.a+', then take away '+r.b,r.a+'తో గుణించి, '+r.b+' తీసివేయి');
/* Ditya's names for the jobs */
const hgMcQ=r=>'‘'+hgMcSym(r)+'’';
const hgMcKid=r=>r.k==='mul'?hgT('double','రెట్టింపు'):r.k==='add'?hgT(r.a+' more',r.a+' ఎక్కువ'):hgT(r.a+' less',r.a+' తక్కువ');
const hgMcDoes=r=>r.k==='mul'?hgT('doubles every number','ప్రతి అంకెనూ రెట్టింపు చేస్తుంది'):r.k==='add'?hgT('makes every number '+r.a+' more','ప్రతి అంకెనూ '+r.a+' ఎక్కువ చేస్తుంది'):hgT('makes every number '+r.a+' less','ప్రతి అంకెనూ '+r.a+' తక్కువ చేస్తుంది');
const HG_MCK=[{k:'add',a:1},{k:'add',a:2},{k:'add',a:3},{k:'sub',a:1},{k:'sub',a:2},{k:'mul',a:2}];
/* every rule Yuvaan's machine may have */
const HG_MCY=(()=>{const L=[];for(let a=1;a<=12;a++)L.push({k:'add',a});for(let a=1;a<=8;a++)L.push({k:'sub',a});for(let a=2;a<=6;a++)L.push({k:'mul',a});
 for(let a=2;a<=5;a++){for(let b=1;b<=6;b++)L.push({k:'ma',a,b});for(let b=1;b<=4;b++)L.push({k:'ms',a,b})}return L})();
const hgMcArrow=(a,b)=>a+' → '+b;
const hgMcLab=v=>String(v);
function hgMachQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<500&&!Q;tries++){
  if(kid){const ty=rr<.55?'fw':'rule',r=hgPick(HG_MCK,1)[0],lo=r.k==='sub'?r.a+1:1,hi=r.k==='mul'?5:r.k==='add'?10-r.a:10;
   const xs=hgPick([...Array(hi-lo+1)].map((v,i)=>lo+i),3);if(xs.length<3)continue;const ex=xs.slice(0,2).map(x=>[x,hgMcF(r,x)]);
   /* the two examples must fit no other job */
   if(HG_MCK.some(s=>!hgMcEq(s,r)&&ex.every(([x,y])=>hgMcF(s,x)===y)))continue;
   const xq=xs[2],y=hgMcF(r,xq),exT=ex.map(([x,y])=>hgMcArrow(x,y)).join(', ');
   const exS=ex.map(([x,y])=>hgT(x+' goes in, '+y+' comes out.',x+' లోపలికి వెళ్తే, '+y+' బయటికి వస్తుంది.')).join(' ');
   if(ty==='fw'){const nums=[y,xq];hgPick(HG_MCK.filter(s=>!hgMcEq(s,r)),6).forEach(s=>{const v=xq>=1?hgMcF(s,xq):-1;if(v>=0&&v<=12&&nums.indexOf(v)<0&&nums.length<3)nums.push(v)});if(nums.length<3)continue;
    Q={ty,r,ex,xq,y,right:'n'+y,opts:hgPick(nums,3).map(v=>({l:hgMcLab(v),ans:'n'+v})),
     q:hgT(xq+' goes in. What comes out?',xq+' లోపలికి వెళ్తే, బయటికి ఏం వస్తుంది?'),
     say:hgT('Look at the machine. ','యంత్రాన్ని చూడు. ')+exS+' '+hgT('Now '+xq+' goes in. What comes out?','ఇప్పుడు '+xq+' లోపలికి వెళ్తుంది. బయటికి ఏం వస్తుంది?'),
     why:hgT('The machine '+hgMcDoes(r)+': '+exT+'. So '+xq+' goes in and '+y+' comes out!','యంత్రం '+hgMcDoes(r)+': '+exT+'. కాబట్టి '+xq+' లోపలికి వెళ్తే '+y+' బయటికి వస్తుంది!'),
     dt:hgMcArrow(xq,y)}}
   else{const others=hgPick(HG_MCK.filter(s=>!hgMcEq(s,r)),2),all=hgPick([r].concat(others),3);
    Q={ty,r,ex,right:'r'+HG_MCK.findIndex(s=>hgMcEq(s,r)),opts:all.map(s=>({l:hgMcKid(s),ans:'r'+HG_MCK.findIndex(t=>hgMcEq(t,s))})),
     q:hgT('What does the machine do?','యంత్రం ఏం చేస్తుంది?'),
     say:hgT('Look at the machine. ','యంత్రాన్ని చూడు. ')+exS+' '+hgT('What does the machine do?','యంత్రం ఏం చేస్తుంది?'),
     why:hgT('The machine '+hgMcDoes(r)+': '+exT+'.','యంత్రం '+hgMcDoes(r)+': '+exT+'.'),dt:hgMcKid(r)}}}
  else{const ty=rr<.3?'fw2':rr<.55?'rule':rr<.8?'back':'two';
   if(ty==='fw2'||ty==='rule'){const r=hgPick(HG_MCY.filter(s=>s.k!=='sub'&&s.a<=(s.k==='add'?9:5)),1)[0],x1=hgRnd(2,6),y1=hgMcF(r,x1);
    /* the trap: a simple rule that fits the first example too */
    const alts=HG_MCY.filter(s=>(s.k==='add'||s.k==='mul'||s.k==='sub')&&!hgMcEq(s,r)&&hgMcF(s,x1)===y1);if(!alts.length||y1<1)continue;const r2=hgPick(alts,1)[0];
    const x2=hgPick([...Array(9)].map((v,i)=>i+2).filter(x=>x!==x1&&hgMcF(r,x)!==hgMcF(r2,x)&&hgMcF(r,x)>0&&hgMcF(r,x)<=60),1)[0];if(!x2)continue;const y2=hgMcF(r,x2);
    const ex=[[x1,y1],[x2,y2]],exT=ex.map(([x,y])=>hgMcArrow(x,y)).join(hgT(' and ',', '));
    const fitsBoth=s=>ex.every(([x,y])=>hgMcF(s,x)===y);
    if(ty==='fw2'){const xq=hgPick([...Array(9)].map((v,i)=>i+2).filter(x=>x!==x1&&x!==x2&&hgMcF(r,x)!==hgMcF(r2,x)&&hgMcF(r,x)>0&&hgMcF(r,x)<=60),1)[0];if(!xq)continue;
     const y=hgMcF(r,xq),t2=hgMcF(r2,xq),nums=[y];if(t2>0&&nums.indexOf(t2)<0)nums.push(t2);const ad=xq+(y2-x2);if(ad>0&&nums.indexOf(ad)<0)nums.push(ad);
     [y+1,y-1,y+2,y+r.a].forEach(v=>{if(v>0&&nums.indexOf(v)<0&&nums.length<3)nums.push(v)});if(nums.length<3||t2<=0)continue;
     Q={ty,r,r2,ex,xq,y,right:'n'+y,opts:hgPick(nums.slice(0,3),3).map(v=>({l:hgMcLab(v),ans:'n'+v})),
      q:hgT(xq+' goes in. What comes out?',xq+' లోపలికి వెళ్తే, బయటికి ఏం వస్తుంది?'),
      say:hgT('The machine has a secret rule. '+x1+' goes in, '+y1+' comes out. '+x2+' goes in, '+y2+' comes out. Now '+xq+' goes in. What comes out?',
       'యంత్రానికి ఒక రహస్య నియమం ఉంది. '+x1+' లోపలికి వెళ్తే '+y1+' బయటికి వస్తుంది. '+x2+' లోపలికి వెళ్తే '+y2+' బయటికి వస్తుంది. ఇప్పుడు '+xq+' లోపలికి వెళ్తుంది. బయటికి ఏం వస్తుంది?'),
      why:hgT('Check BOTH examples! '+hgMcArrow(x1,y1)+' could be '+hgMcQ(r2)+' or '+hgMcQ(r)+', but '+hgMcArrow(x2,y2)+' fits only '+hgMcQ(r)+'. So '+xq+' '+hgMcSym(r)+' = '+y+'.',
       'రెండు ఉదాహరణలూ చూడు! '+hgMcArrow(x1,y1)+' అంటే '+hgMcQ(r2)+' కావచ్చు, '+hgMcQ(r)+' కావచ్చు, కానీ '+hgMcArrow(x2,y2)+' కి '+hgMcQ(r)+' మాత్రమే సరిపోతుంది. కాబట్టి '+xq+' '+hgMcSym(r)+' = '+y+'.'),
      dt:hgMcArrow(xq,y)+' ('+hgMcSym(r)+')'}}
    else{/* rule: the third choice fits only the second example (or is another rule) */
     let r3=hgPick(HG_MCY.filter(s=>(s.k==='add'||s.k==='mul'||s.k==='sub')&&!hgMcEq(s,r)&&!hgMcEq(s,r2)&&hgMcF(s,x2)===y2),1)[0];
     if(!r3)r3=hgPick(HG_MCY.filter(s=>!hgMcEq(s,r)&&!hgMcEq(s,r2)&&!fitsBoth(s)&&s.k!=='sub'),1)[0];
     const opts=[r,r2,r3];if(new Set(opts.map(hgMcSym)).size<3||fitsBoth(r2)||fitsBoth(r3))continue;
     Q={ty,r,r2,r3,ex,right:'r'+hgMcSym(r),opts:hgPick(opts,3).map(s=>({l:hgMcSym(s),ans:'r'+hgMcSym(s)})),
      q:hgT('What is the secret rule?','రహస్య నియమం ఏమిటి?'),
      say:hgT('The machine has a secret rule. '+x1+' goes in, '+y1+' comes out. '+x2+' goes in, '+y2+' comes out. What is the secret rule?',
       'యంత్రానికి ఒక రహస్య నియమం ఉంది. '+x1+' లోపలికి వెళ్తే '+y1+' బయటికి వస్తుంది. '+x2+' లోపలికి వెళ్తే '+y2+' బయటికి వస్తుంది. రహస్య నియమం ఏమిటి?'),
      why:hgT('Test the rule on every example: '+hgMcQ(r)+' fits '+exT+'. '+hgMcQ(r2)+' fits only '+hgMcArrow(x1,y1)+'.',
       'ప్రతి ఉదాహరణ మీదా నియమం పరీక్షించు: '+hgMcQ(r)+' నియమం '+exT+' రెండింటికీ సరిపోతుంది. '+hgMcQ(r2)+' నియమం '+hgMcArrow(x1,y1)+' కి మాత్రమే సరిపోతుంది.'),
      dt:hgMcSym(r)}}}
   else if(ty==='back'){const r=hgPick(HG_MCY.filter(s=>s.k==='ma'||s.k==='ms'||(s.k==='mul'&&s.a<=5)),1)[0],x=hgRnd(2,9),y=hgMcF(r,x);if(y<2||y>50)continue;
    const nums=[x],t1=r.k==='ma'?y-r.b:r.k==='ms'?y+r.b:y-r.a,t2=hgMcF(r,y);[t1,t2,x+1,x-1].forEach(v=>{if(v>0&&v<=200&&nums.indexOf(v)<0&&nums.length<3)nums.push(v)});
    const undo=r.k==='ma'?hgT('take away '+r.b+': '+y+' − '+r.b+' = '+(y-r.b)+', then divide by '+r.a+': '+(y-r.b)+' ÷ '+r.a+' = '+x,r.b+' తీసివేయి: '+y+' − '+r.b+' = '+(y-r.b)+', తర్వాత '+r.a+'తో భాగించు: '+(y-r.b)+' ÷ '+r.a+' = '+x)
     :r.k==='ms'?hgT('add '+r.b+': '+y+' + '+r.b+' = '+(y+r.b)+', then divide by '+r.a+': '+(y+r.b)+' ÷ '+r.a+' = '+x,r.b+' కలుపు: '+y+' + '+r.b+' = '+(y+r.b)+', తర్వాత '+r.a+'తో భాగించు: '+(y+r.b)+' ÷ '+r.a+' = '+x)
     :hgT('divide by '+r.a+': '+y+' ÷ '+r.a+' = '+x,r.a+'తో భాగించు: '+y+' ÷ '+r.a+' = '+x);
    Q={ty,r,ex:[],x,y,right:'n'+x,opts:hgPick(nums,3).map(v=>({l:hgMcLab(v),ans:'n'+v})),
     q:hgT(y+' came out. What went in?',y+' బయటికి వచ్చింది. లోపలికి ఏం వెళ్ళింది?'),
     say:hgT('This machine will '+hgMcSay(r)+'. '+y+' came out. What number went in?','ఈ యంత్రం నియమం: '+hgMcSay(r)+'. '+y+' బయటికి వచ్చింది. లోపలికి ఏ సంఖ్య వెళ్ళింది?'),
     why:hgT('Work backwards – undo the last step first: ','వెనక్కి లెక్కించు – చివరి పనిని ముందు రద్దు చేయి: ')+undo+'. '+hgT('Check: ','సరిచూడు: ')+x+' '+hgMcSym(r)+' = '+y+'.',
     dt:hgMcArrow(x,y)}}
   else{/* two machines in a row: one multiplies, the other adds or takes away – the order matters */
    const m={k:'mul',a:hgRnd(2,4)},p=Math.random()<.65?{k:'add',a:hgRnd(1,6)}:{k:'sub',a:hgRnd(1,4)},A=Math.random()<.5?[m,p]:[p,m],x=hgRnd(2,9);
    const mid=hgMcF(A[0],x),y=hgMcF(A[1],mid),wrong=hgMcF(A[0],hgMcF(A[1],x));if(mid<1||y<1||wrong<1||y>60)continue;
    const nums=[y,wrong,mid];if(new Set(nums).size<3)continue;
    Q={ty,r:A[0],A,x,mid,y,ex:[],right:'n'+y,opts:hgPick(nums,3).map(v=>({l:hgMcLab(v),ans:'n'+v})),
     q:hgT(x+' goes in. What comes out at the end?',x+' లోపలికి వెళ్తే, చివరికి ఏం వస్తుంది?'),
     say:hgT('Two machines stand in a row. The first one will '+hgMcSay(A[0])+'. The second one will '+hgMcSay(A[1])+'. '+x+' goes in. What comes out at the end?',
      'రెండు యంత్రాలు వరుసగా ఉన్నాయి. మొదటిది: '+hgMcSay(A[0])+'. రెండోది: '+hgMcSay(A[1])+'. '+x+' లోపలికి వెళ్తుంది. చివరికి ఏం బయటికి వస్తుంది?'),
     why:hgT('First machine: '+x+' '+hgMcSym(A[0])+' = '+mid+'. Then the second: '+mid+' '+hgMcSym(A[1])+' = '+y+'. The other order gives '+wrong+' – the order matters!',
      'మొదటి యంత్రం: '+x+' '+hgMcSym(A[0])+' = '+mid+'. తర్వాత రెండోది: '+mid+' '+hgMcSym(A[1])+' = '+y+'. వేరే వరుసలో అయితే '+wrong+' వస్తుంది – వరుస ముఖ్యం!'),
     dt:x+' → '+mid+' → '+y}}}}
 if(!Q){HG.tm=setTimeout(hgMachQ,50);return}
 HG.items=hgPads(Q.opts,kid,2);Q.kid=kid;HG.q={right:Q.right,why:Q.why,mcq:Q,wait:0};document.getElementById('hgQ').textContent='🎛️ '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
/* dots under a small number (Ditya counts them): rows of 5 */
function hgMcDots(c,v,x,y,s){if(v<1||v>12)return;const per=5,rows=Math.ceil(v/per);c.fillStyle='#FFE082';
 for(let i=0;i<v;i++){const rI=Math.floor(i/per),cI=i%per,n=Math.min(per,v-rI*per);c.beginPath();c.arc(x+(cI-(n-1)/2)*s*2.4,y+rI*s*2.4,s,0,7);c.fill()}return rows}
function hgMachDraw(c,W,H,M){const q=HG.q;if(!q||!q.mcq)return;const Q=q.mcq,done=!!q.done,y0=H*.14,bh=H*.5,lw=Math.max(2,M*.005);
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();
 /* a machine box: body, two knobs, a label */
 const box=(cx,cy,w,h,lab,col)=>{c.fillStyle=col;hgRR(c,cx-w/2,cy-h/2,w,h,h*.18);c.fill();c.lineWidth=lw;c.strokeStyle='#ffffffcc';c.stroke();
  c.fillStyle='#FFD54F';[-.32,.32].forEach(k=>{c.beginPath();c.arc(cx+w*k,cy-h/2-h*.08,h*.08,0,7);c.fill()});
  c.fillStyle='#1F2A44';hgRR(c,cx-w*.38,cy-h*.26,w*.76,h*.52,h*.1);c.fill();c.fillStyle=lab==='?'?'#FFD54F':'#B2FF59';hgFitF(c,lab,h*.36,w*.7,900);c.fillText(lab,cx,cy+h*.02)};
 const arrow=(x1,x2,y)=>{c.strokeStyle='#ffffffaa';c.lineWidth=lw*1.3;c.beginPath();c.moveTo(x1,y);c.lineTo(x2,y);c.moveTo(x2,y);c.lineTo(x2-M*.018,y-M*.014);c.moveTo(x2,y);c.lineTo(x2-M*.018,y+M*.014);c.stroke()};
 const num=(v,x,y,s,hot)=>{const t=String(v);c.fillStyle=hot?'#FFD54F':'#fff';hgFitF(c,t,s,s*2.4,900);c.fillText(t,x,y)};
 const IN=hgT('IN','లోపల'),OUT=hgT('OUT','బయట');
 if(Q.ty==='two'){const my=y0+bh*.36,bw=Math.min(W*.24,bh*.34),bh2=bh*.2,xa=W*.36,xb=W*.68;
  box(xa,my,bw,bh2,hgMcSym(Q.A[0]),'#5E35B1');box(xb,my,bw,bh2,hgMcSym(Q.A[1]),'#00897B');
  const xi=W*.12,xo=W*.9,fs=Math.min(M*.07,bh*.1);
  c.fillStyle='#ffffff99';hgFitF(c,IN,fs*.45,W*.12,800);c.fillText(IN,xi,my-bh*.11);hgFitF(c,OUT,fs*.45,W*.12,800);c.fillText(OUT,xo,my-bh*.11);
  num(Q.x,xi,my,fs,0);arrow(xi+fs*.7,xa-bw/2-M*.01,my);arrow(xa+bw/2+M*.01,xb-bw/2-M*.01,my);arrow(xb+bw/2+M*.01,xo-fs*.8,my);
  num(done?Q.y:'?',xo,my,fs,1);if(done){c.fillStyle='#B2FF59';hgFitF(c,String(Q.mid),fs*.6,W*.1,900);c.fillText(String(Q.mid),(xa+xb)/2,my-bh*.12)}
  c.fillStyle='#ffffffcc';const t1=hgT('1st','1వ'),t2=hgT('2nd','2వ');hgFitF(c,t1,fs*.45,bw,800);c.fillText(t1,xa,my+bh*.15);hgFitF(c,t2,fs*.45,bw,800);c.fillText(t2,xb,my+bh*.15)}
 else{const my=y0+bh*.2,bw=Math.min(W*.44,bh*.7),bh2=bh*.2,show=Q.ty==='back'||done;
  const lab=show?(Q.kid?hgMcKid(Q.r):hgMcSym(Q.r)):'?';box(W/2,my,bw,bh2,lab,'#3949AB');
  const fs=Math.min(M*.05,bh*.07);c.fillStyle='#ffffff99';hgFitF(c,IN,fs*.6,W*.14,800);c.fillText(IN,W*.14,my-bh*.05);hgFitF(c,OUT,fs*.6,W*.14,800);c.fillText(OUT,W*.86,my-bh*.05);
  arrow(W*.08,W/2-bw/2-M*.01,my+bh*.02);arrow(W/2+bw/2+M*.01,W*.93,my+bh*.02);
  /* the table: examples, then the asked row */
  const rows=Q.ex.map(([x,y])=>[x,y,0]);if(Q.ty==='fw'||Q.ty==='fw2')rows.push([Q.xq,done?Q.y:'?',1]);if(Q.ty==='back')rows.push([done?Q.x:'?',Q.y,1]);
  const top=y0+bh*.38,rh=Math.min(bh*.52/Math.max(rows.length,2),bh*.2),fn=Math.min(rh*.5,M*.08);
  rows.forEach(([a,b,hot],i)=>{const cy=top+rh*(i+.5)-(Q.kid?rh*.12:0);
   if(hot){c.strokeStyle='#FFD54F';c.lineWidth=lw;hgRR(c,W*.12,cy-rh*.45,W*.76,rh*.9+(Q.kid?rh*.2:0),rh*.15);c.stroke()}
   num(a,W*.3,cy,fn,hot&&a==='?');arrow(W*.4,W*.6,cy);num(b,W*.7,cy,fn,hot&&(b==='?'||done));
   if(Q.kid){const ds=Math.min(rh*.06,M*.01);if(a!=='?')hgMcDots(c,a,W*.3,cy+fn*.62,ds);if(b!=='?')hgMcDots(c,b,W*.7,cy+fn*.62,ds)}});}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='two'?hgT('🤔 Which machine works first?','🤔 ఏ యంత్రం ముందు పని చేస్తుంది?'):Q.ty==='back'?hgT('🤔 Undo the last step first','🤔 చివరి పనిని ముందు రద్దు చేయి')
  :Q.kid?hgT('🤔 What does the machine do each time?','🤔 ప్రతిసారీ యంత్రం ఏం చేస్తుంది?'):hgT('🤔 Does the rule fit EVERY example?','🤔 నియమం ప్రతి ఉదాహరణకూ సరిపోతుందా?');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.04:M*.036,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
