/* 🏠 Home Game "pyr" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔺 Number Pyramid: every brick is the two bricks under it added together. Stomp the missing brick.
   Ditya: two bricks and one on top, with dots to count – what goes on top? (put them together) and which number is hiding under? (how many more) – the choices are read out.
   Yuvaan: 3 rows – the top from the bottom row only (trap: a + b + c – the middle bottom brick goes into BOTH middle bricks, so it counts twice),
   a missing brick in the middle or at the bottom (going down = take away; trap: adding instead), and the hard one: only the top and the two bottom corners
   are given – take away the corners, then halve (trap: forgetting to halve). After the answer every brick fills in and the missing one glows. */
/* rows from the bottom: R[0] the bottom row, the last row is the top brick */
function hgPyMake(bot){const R=[bot.slice()];while(R[R.length-1].length>1){const p=R[R.length-1];R.push(p.slice(1).map((v,i)=>p[i]+v))}return R}
function hgPyOpts(r,tr){const o=[r];tr.concat([r+1,r-1,r+2,r-2,r+3]).forEach(t=>{if(o.length<3&&t>0&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgPyrQ(){if(!HG)return;const kid=HG.kid;let Q;const r=Math.random();
 if(kid){
  if(r<.55){/* what goes on top? */
   const a=hgRnd(1,5),b=hgRnd(1,5),R=hgPyMake([a,b]),t=a+b;
   Q={ty:'top',R,show:['0,0','0,1'],ask:'1,0',right:String(t),opts:hgPyOpts(t,[Math.max(a,b),t+1]),q:hgT('What goes on top?','పైన ఏ సంఖ్య వస్తుంది?'),
    say:hgT('The top brick is the two bricks under it put together. '+a+' and '+b+'. What goes on top?','పై ఇటుక = కింద ఉన్న రెండు ఇటుకలు కలిపితే. '+a+', '+b+'. పైన ఏ సంఖ్య వస్తుంది?'),
    why:hgT(a+' and '+b+' together make '+t+'. So '+t+' goes on top!',a+', '+b+' కలిపితే '+t+'. అందుకే పైన '+t+'!')}}
  else{/* which number is hiding under? */
   const t=hgRnd(3,8),a=hgRnd(1,t-1),b=t-a,side=hgRnd(0,1),R=hgPyMake(side?[a,b]:[b,a]);
   Q={ty:'under',R,show:['1,0',side?'0,0':'0,1'],ask:side?'0,1':'0,0',right:String(b),opts:hgPyOpts(b,[t,b+1]),q:hgT('Which number is hiding?','దాక్కున్న సంఖ్య ఏది?'),
    say:hgT('The top brick is '+t+'. One brick under it is '+a+'. Which number is hiding in the other brick?','పై ఇటుక '+t+'. దాని కింద ఒక ఇటుక '+a+'. రెండో ఇటుకలో దాక్కున్న సంఖ్య ఏది?'),
    why:hgT(a+' and '+b+' together make '+t+'. So the hiding number is '+b+'!',a+', '+b+' కలిపితే '+t+'. అందుకే దాక్కున్న సంఖ్య '+b+'!')}}}
 else{
  if(r<.3){/* the top from the bottom row only */
   const a=hgRnd(2,12),b=hgRnd(2,12),c=hgRnd(2,12),R=hgPyMake([a,b,c]),m1=a+b,m2=b+c,T=m1+m2,s=a+b+c;
   Q={ty:'top',R,show:['0,0','0,1','0,2'],ask:'2,0',right:String(T),opts:hgPyOpts(T,[s,T+b]),q:hgT('What is the top brick?','పై ఇటుక ఎంత?'),
    say:hgT('Every brick is the two bricks under it added together. The bottom row is '+a+', '+b+', '+c+'. What is the top brick?','ప్రతి ఇటుక = దాని కింద ఉన్న రెండు ఇటుకలు కలిపితే. కింది వరుస '+a+', '+b+', '+c+'. పై ఇటుక ఎంత?'),
    why:hgT(a+' + '+b+' = '+m1+' and '+b+' + '+c+' = '+m2+'. Then '+m1+' + '+m2+' = '+T+'. The middle '+b+' goes into both bricks, so '+a+' + '+b+' + '+c+' = '+s+' is not enough!',
     a+' + '+b+' = '+m1+', '+b+' + '+c+' = '+m2+'. తర్వాత '+m1+' + '+m2+' = '+T+'. మధ్యలో ఉన్న '+b+' రెండు ఇటుకల్లోకీ వెళ్తుంది, అందుకే '+a+' + '+b+' + '+c+' = '+s+' సరిపోదు!')}}
  else if(r<.55){/* a missing middle brick: top and the other middle are given */
   const R=hgPyMake([hgRnd(2,15),hgRnd(2,15),hgRnd(2,15)]),T=R[2][0],k=hgRnd(0,1),mk=R[1][k],m=R[1][1-k];
   Q={ty:'mid',R,show:['2,0','1,'+k],ask:'1,'+(1-k),right:String(m),opts:hgPyOpts(m,[T+mk,m+10]),q:hgT('Find the missing brick!','తప్పిన ఇటుక కనిపెట్టు!'),
    say:hgT('The top brick is '+T+'. One middle brick is '+mk+'. What is the other middle brick?','పై ఇటుక '+T+'. మధ్య వరుసలో ఒక ఇటుక '+mk+'. రెండో మధ్య ఇటుక ఎంత?'),
    why:hgT(mk+' + ? = '+T+', so ? = '+T+' − '+mk+' = '+m+'. Going down means take away – adding gives '+(T+mk)+', bigger than the top!',
     mk+' + ? = '+T+', కాబట్టి ? = '+T+' − '+mk+' = '+m+'. కిందికి వెళ్తే తీసివేయాలి – కలిపితే '+(T+mk)+', పై ఇటుక కంటే పెద్దది!')}}
  else if(r<.8){/* a missing bottom brick: the brick above it and the corner are given */
   const R=hgPyMake([hgRnd(2,15),hgRnd(2,15),hgRnd(2,15)]),k=hgRnd(0,1),cn=k?R[0][2]:R[0][0],m=R[1][k],b=R[0][1];
   Q={ty:'bot',R,show:['1,'+k,'0,'+(k?2:0),'2,0'],ask:'0,1',right:String(b),opts:hgPyOpts(b,[m+cn,m]),q:hgT('Find the missing brick!','తప్పిన ఇటుక కనిపెట్టు!'),
    say:hgT('The brick '+m+' sits on '+cn+' and a missing brick. What is the missing brick?','ఇటుక '+m+', '+cn+' మీదా తప్పిన ఇటుక మీదా ఉంది. తప్పిన ఇటుక ఎంత?'),
    why:hgT(cn+' + ? = '+m+', so ? = '+m+' − '+cn+' = '+b+'. A brick under '+m+' can never be bigger than '+m+'!',
     cn+' + ? = '+m+', కాబట్టి ? = '+m+' − '+cn+' = '+b+'. '+m+' కింద ఉన్న ఇటుక '+m+' కంటే ఎప్పుడూ పెద్దది కాదు!')}}
  else{/* only the top and the two bottom corners: the middle bottom brick counts twice */
   const a=hgRnd(1,9),b=hgRnd(2,9),c=hgRnd(1,9),R=hgPyMake([a,b,c]),T=R[2][0],d=T-a-c;
   Q={ty:'half',R,show:['2,0','0,0','0,2'],ask:'0,1',right:String(b),opts:hgPyOpts(b,[d,d-b+1]),q:hgT('Find the middle bottom brick!','కింది వరుస మధ్య ఇటుక ఎంత?'),
    say:hgT('The top is '+T+'. The bottom corners are '+a+' and '+c+'. What is the middle bottom brick? Think carefully!','పై ఇటుక '+T+'. కింది మూలలు '+a+', '+c+'. కింది మధ్య ఇటుక ఎంత? జాగ్రత్తగా ఆలోచించు!'),
    why:hgT('The middle bottom brick goes into both middle bricks, so the top is '+a+' + '+c+' + two of it. '+T+' − '+a+' − '+c+' = '+d+', and half of '+d+' is '+b+'.',
     'కింది మధ్య ఇటుక రెండు మధ్య ఇటుకల్లోకీ వెళ్తుంది, అందుకే పై ఇటుక = '+a+' + '+c+' + అది రెండు సార్లు. '+T+' − '+a+' − '+c+' = '+d+', '+d+' లో సగం '+b+'.')}}}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,3);
 HG.q={right:Q.right,why:Q.why,pq:Q,wait:0};document.getElementById('hgQ').textContent='🔺 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* the board: a pyramid of bricks – shown bricks have their number (Ditya: and dots to count), the others are empty, the missing one is a gold "?" */
function hgPyrDraw(c,W,H,M){const q=HG.q;if(!q||!q.pq)return;const Q=q.pq,y0=H*.14,bh=H*.5,done=!!q.done,kid=HG.kid,now=performance.now();
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const n=Q.R[0].length,rows=Q.R.length,bw=Math.min(W*.84/n,(kid?bh*.33:bh*.24)*(kid?1.55:1.7)),bhh=Math.min(bw/(kid?1.55:1.7),bh*.78/rows),base=y0+bh*.86;
 for(let r=0;r<rows;r++)for(let i=0;i<Q.R[r].length;i++){const k=r+','+i,v=Q.R[r][i],x=W/2-n*bw/2+r*bw/2+i*bw,y=base-(r+1)*bhh,ask=k===Q.ask,sh=Q.show.indexOf(k)>=0||done,p=bw*.04;
  if(ask&&done){c.fillStyle='#FFD54F55';hgRR(c,x-p,y-p,bw+2*p,bhh+2*p,M*.02);c.fill()}
  if(sh){c.fillStyle=ask?'#F9A825':'#B5532E';hgRR(c,x+p,y+p,bw-2*p,bhh-2*p,M*.015);c.fill();c.lineWidth=Math.max(2,M*.005);c.strokeStyle=ask?'#FFF59D':'#E8A27C';c.stroke();
   c.fillStyle='#fff';const fs=Math.min(bhh*(kid?.42:.5),bw*.42);c.font=`900 ${Math.round(fs)}px system-ui`;c.fillText(String(v),x+bw/2,y+bhh*(kid?.33:.53));
   if(kid){const dr=Math.min(bw*.045,bhh*.07),per=5,rws=Math.ceil(v/per);c.fillStyle='#FFF3E0';for(let d=0;d<v;d++){const row=Math.floor(d/per),col=d%per,inRow=Math.min(per,v-row*per);
     c.beginPath();c.arc(x+bw/2+(col-(inRow-1)/2)*dr*2.8,y+bhh*.68+(row-(rws-1)/2)*dr*2.6,dr,0,7);c.fill()}}}
  else{c.setLineDash([M*.012,M*.008]);c.lineWidth=Math.max(2,M*.005);c.strokeStyle=ask?'#FFD54F':'#ffffff55';c.fillStyle=ask?'#FFD54F22':'#ffffff0a';hgRR(c,x+p,y+p,bw-2*p,bhh-2*p,M*.015);c.fill();c.stroke();c.setLineDash([]);
   if(ask){c.fillStyle='#FFD54F';const fs=Math.min(bhh*.5,bw*.42)*(1+.05*Math.sin(now/180));c.font=`900 ${Math.round(fs)}px system-ui`;c.fillText('?',x+bw/2,y+bhh/2)}}}
 const tt=done?'✅ '+Q.right:kid?hgT('👀 Two bricks make the one on top','👀 కింది రెండు ఇటుకలు కలిస్తే పై ఇటుక'):hgT('🤔 Up = add · Down = take away','🤔 పైకి = కలుపు · కిందికి = తీసివేయి');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.06:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
