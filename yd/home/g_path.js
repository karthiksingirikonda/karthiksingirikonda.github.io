/* 🏠 Home Game "path" – loaded on demand by home.js (needs home/hg.js first). */
/* 🛣️ Short Cut: which way is the shortest? Stomp the answer.
   Ditya: three stone paths from the bunny to the carrot – which path has the fewest stones? (trap: the straight path in the middle LOOKS
   shortest but often has more stones), and two paths lined up – how many more stones on one? (trap: the bigger count). The choices are read out.
   Yuvaan: a road map from home to school – the straight road, a way with 2 roads and a way with 3 roads, each road with its km.
   Which way is the shortest? (trap: fewest roads is not always fewest km), how many km is the shortest way?, how many km do you save
   instead of the straight road? (trap: the km of the shortest way), and on a cycle 1 km takes some minutes – how long does the shortest way take?
   After the answer every way's total is shown and the shortest way glows. */
const HG_PTP=[['🌳','park','పార్కు'],['🏪','shop','దుకాణం'],['🛕','temple','గుడి'],['🏥','hospital','ఆసుపత్రి'],['🏦','bank','బ్యాంకు'],['🏞️','lake','చెరువు'],['⛲','fountain','ఫౌంటెన్'],['🏟️','stadium','స్టేడియం']];
const HG_PTC=[['#E53935','Red','ఎరుపు'],['#1E88E5','Blue','నీలం'],['#43A047','Green','ఆకుపచ్చ']];
function hgPtOpts(r,tr){const o=[r];tr.concat([r+1,r-1,r+2,r+3]).forEach(t=>{if(o.length<3&&t>0&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgPathQ(){if(!HG)return;const kid=HG.kid;let Q;const r=Math.random();
 if(kid){const C=hgPick([0,1,2],3);
  if(r<.55){/* three paths: fewest stones */
   let n=hgPick([3,4,5,6,7,8],3);const mi=n.indexOf(Math.min(...n));if(mi===1&&Math.random()<.75){const j=Math.random()<.5?0:2;[n[1],n[j]]=[n[j],n[1]]}
   const best=n.indexOf(Math.min(...n)),P=C.map(k=>HG_PTC[k]),nm=i=>hgT(P[i][1]+' path',P[i][2]+' దారి'),list=[0,1,2].map(i=>hgT(P[i][1].toLowerCase()+' '+n[i],P[i][2]+' '+n[i])).join(', ');
   Q={ty:'steps',n,P,best,right:String(best),opts:[0,1,2].map(i=>({l:nm(i),ans:String(i),c:P[i][0]})),q:hgT('Which path has the fewest stones?','ఏ దారిలో తక్కువ రాళ్ళు ఉన్నాయి?'),
    say:hgT('Three paths go from the bunny to the carrot. Count the stones. Which path has the fewest stones?','కుందేలు నుంచి క్యారెట్ దాకా మూడు దారులు ఉన్నాయి. రాళ్ళు లెక్కపెట్టు. ఏ దారిలో తక్కువ రాళ్ళు ఉన్నాయి?'),
    why:hgT('Stones: '+list+'. The '+P[best][1].toLowerCase()+' path has the fewest – only '+n[best]+' hops!','రాళ్ళు: '+list+'. '+P[best][2]+' దారిలో తక్కువ – '+n[best]+' గెంతులే!')}}
  else{/* two paths lined up: how many more? */
   const a=hgRnd(3,6),d=hgRnd(1,Math.min(3,8-a)),b=a+d,P=[HG_PTC[C[0]],HG_PTC[C[1]]],big=Math.random()<.5?0:1,cnt=big?[a,b]:[b,a];
   Q={ty:'more',P,cnt,big,d,right:String(d),opts:hgPtOpts(d,[b,d+1]),q:hgT('How many more stones on the '+P[big][1].toLowerCase()+' path?',P[big][2]+' దారిలో ఎన్ని రాళ్ళు ఎక్కువ?'),
    say:hgT('How many more stones are on the '+P[big][1].toLowerCase()+' path than on the '+P[1-big][1].toLowerCase()+' path?',P[1-big][2]+' దారి కంటే '+P[big][2]+' దారిలో ఎన్ని రాళ్ళు ఎక్కువ ఉన్నాయి?'),
    why:hgT(P[big][1]+' '+b+', '+P[1-big][1].toLowerCase()+' '+a+'. Line them up: '+b+' − '+a+' = '+d+' more!',P[big][2]+' '+b+', '+P[1-big][2]+' '+a+'. ఎదురెదురుగా పెట్టి చూడు: '+b+' − '+a+' = '+d+' ఎక్కువ!')}}}
 else{const[A,B,C2]=hgPick(HG_PTP,3),ty=r<.3?'short':r<.55?'dist':r<.78?'save':'time',want=ty==='save'?hgPick(['top','bot'],1)[0]:hgPick(['top','bot','top','bot','mid'],1)[0];
  let a,b,d,T;do{d=hgRnd(6,14);a=[hgRnd(2,8),hgRnd(2,8)];b=[hgRnd(1,6),hgRnd(1,6),hgRnd(1,6)];T={top:a[0]+a[1],mid:d,bot:b[0]+b[1]+b[2]}}
  while(new Set([T.top,T.mid,T.bot]).size<3||Math.min(T.top,T.mid,T.bot)!==T[want]||(want!=='mid'&&T.mid-T[want]>5));
  const mn=T[want],k=hgRnd(2,5),lab={top:hgT('By the '+A[1],A[2]+' మీదుగా'),mid:hgT('The straight road','నేరు రోడ్డు'),bot:hgT('By the '+B[1]+' and '+C2[1],B[2]+', '+C2[2]+' మీదుగా')};
  const sums=hgT('By the '+A[1]+': '+a.join(' + ')+' = '+T.top+' km. Straight road: '+d+' km. By the '+B[1]+' and '+C2[1]+': '+b.join(' + ')+' = '+T.bot+' km.',
   A[2]+' మీదుగా: '+a.join(' + ')+' = '+T.top+' కి.మీ. నేరు రోడ్డు: '+d+' కి.మీ. '+B[2]+', '+C2[2]+' మీదుగా: '+b.join(' + ')+' = '+T.bot+' కి.మీ.');
  const tell=hgT('Three ways go from home to school. The straight road is '+d+' km. By the '+A[1]+': '+a[0]+' km and '+a[1]+' km. By the '+B[1]+' and the '+C2[1]+': '+b.join(', ')+' km. ',
   'ఇంటి నుంచి బడికి మూడు దారులు ఉన్నాయి. నేరు రోడ్డు '+d+' కి.మీ. '+A[2]+' మీదుగా: '+a[0]+' కి.మీ, '+a[1]+' కి.మీ. '+B[2]+', '+C2[2]+' మీదుగా: '+b.join(', ')+' కి.మీ. ');
  const trap=want!=='mid'?hgT(' The straight road has the fewest roads, but not the fewest km!',' నేరు రోడ్డులో రోడ్లు తక్కువ, కానీ కి.మీ తక్కువ కాదు!'):hgT(' This time the straight road really is the shortest.',' ఈసారి నిజంగానే నేరు రోడ్డు దగ్గర.');
  const others=['top','mid','bot'].filter(x=>x!==want).map(x=>T[x]);
  Q={ty,want,A,B,C:C2,a,b,d,T,k};
  if(ty==='short')Object.assign(Q,{right:want,opts:['top','mid','bot'].map(x=>({l:lab[x],ans:x})),q:hgT('Which way is the shortest?','ఏ దారి అన్నిటికంటే దగ్గర?'),
   say:tell+hgT('Which way is the shortest?','ఏ దారి అన్నిటికంటే దగ్గర?'),why:sums+trap});
  else if(ty==='dist')Object.assign(Q,{right:String(mn),opts:hgPtOpts(mn,others),q:hgT('How many km is the shortest way?','అతి దగ్గరి దారి ఎన్ని కి.మీ?'),
   say:tell+hgT('How many kilometres is the shortest way?','అతి దగ్గరి దారి ఎన్ని కిలోమీటర్లు?'),why:sums+hgT(' The shortest is '+mn+' km.',' అతి దగ్గరిది '+mn+' కి.మీ.')+trap});
  else if(ty==='save')Object.assign(Q,{right:String(d-mn),opts:hgPtOpts(d-mn,[mn,d]),q:hgT('How many km do you save?','ఎన్ని కి.మీ మిగులుతాయి?'),
   say:tell+hgT('How many kilometres do you save if you take the shortest way instead of the straight road?','నేరు రోడ్డుకు బదులు అతి దగ్గరి దారిలో వెళ్తే ఎన్ని కిలోమీటర్లు మిగులుతాయి?'),
   why:sums+hgT(' Shortest: '+mn+' km. Straight road: '+d+' km. '+d+' − '+mn+' = '+(d-mn)+' km saved.',' అతి దగ్గరిది: '+mn+' కి.మీ. నేరు రోడ్డు: '+d+' కి.మీ. '+d+' − '+mn+' = '+(d-mn)+' కి.మీ మిగులు.')});
  else Object.assign(Q,{right:String(mn*k),opts:hgPtOpts(mn*k,others.map(x=>x*k).concat([mn*k+k])),q:hgT('How many minutes on the shortest way?','అతి దగ్గరి దారిలో ఎన్ని నిమిషాలు?'),
   say:tell+hgT('On a cycle, 1 kilometre takes '+k+' minutes. How many minutes does the shortest way take?','సైకిల్ మీద 1 కిలోమీటరుకు '+k+' నిమిషాలు పడుతుంది. అతి దగ్గరి దారిలో ఎన్ని నిమిషాలు పడుతుంది?'),
   why:sums+hgT(' Shortest: '+mn+' km. '+mn+' × '+k+' = '+mn*k+' minutes.',' అతి దగ్గరిది: '+mn+' కి.మీ. '+mn+' × '+k+' = '+mn*k+' నిమిషాలు.')})}
 const opts=Q.ty==='short'?Q.opts:hgPick(Q.opts,3);HG.items=hgPads(opts,kid,3);HG.items.forEach((it,i)=>{if(opts[i].c)it.c=opts[i].c});
 HG.q={right:Q.right,why:Q.why,pq:Q,wait:0};document.getElementById('hgQ').textContent='🛣️ '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
function hgPtEm(c,e,x,y,s){c.fillStyle='#000';c.font=`${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y)}
/* a point on the quadratic curve p0 → p2 bent by p1 */
const hgPtQ=(p0,p1,p2,t)=>[(1-t)*(1-t)*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0],(1-t)*(1-t)*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]];
function hgPathDraw(c,W,H,M){const q=HG.q;if(!q||!q.pq)return;const Q=q.pq,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now(),gl=.55+.45*Math.sin(now/160);
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';let tt;
 if(Q.ty==='steps'){const yc=y0+bh*.47,p0=[W*.14,yc],p2=[W*.86,yc],es=Math.min(bh*.13,W*.1),sr=Math.min(bh*.04,W*.032),
   ctl=[[W*.5,2*(y0+bh*.12)-yc],[W*.5,yc],[W*.5,2*(y0+bh*.82)-yc]];
  ctl.forEach((p1,i)=>{const col=Q.P[i][0],win=done&&i===Q.best;c.strokeStyle=col+(win?'':'66');c.lineWidth=Math.max(2,M*(win?.008:.004));c.setLineDash([M*.012,M*.012]);c.beginPath();c.moveTo(p0[0],p0[1]);c.quadraticCurveTo(p1[0],p1[1],p2[0],p2[1]);c.stroke();c.setLineDash([]);
   const n=Q.n[i];for(let j=0;j<n;j++){const[x,y]=hgPtQ(p0,p1,p2,(j+1)/(n+1));if(win){c.globalAlpha=gl;c.fillStyle='#FFD54F66';c.beginPath();c.arc(x,y,sr*1.7,0,7);c.fill();c.globalAlpha=1}
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,sr*1.15,sr*.85,0,0,7);c.fill();c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#ffffffaa';c.stroke();
    if(win){c.fillStyle='#fff';c.font=`900 ${Math.round(sr*1.2)}px system-ui`;c.fillText(String(j+1),x,y+sr*.05)}}});
  hgPtEm(c,'🐰',W*.09,yc,es);hgPtEm(c,'🥕',W*.91,yc,es);
  tt=done?'✅ '+Q.n[Q.best]+' '+hgT('stones','రాళ్ళు'):hgT('👀 Count the stones on each path','👀 ఒక్కో దారిలో రాళ్ళు లెక్కపెట్టు')}
 else if(Q.ty==='more'){const sp=W*.7/8.5,sr=Math.min(sp*.36,bh*.06),es=Math.min(bh*.12,W*.09),rows=[y0+bh*.32,y0+bh*.64],x0=W*.2;
  rows.forEach((y,i)=>{const n=Q.cnt[i],col=Q.P[i][0];hgPtEm(c,'🐰',W*.1,y,es);
   for(let j=0;j<n;j++){const x=x0+(j+.5)*sp,extra=done&&i===Q.big&&j>=Q.cnt[1-i];
    if(extra){c.globalAlpha=gl;c.fillStyle='#FFD54F66';c.beginPath();c.arc(x,y,sr*1.7,0,7);c.fill();c.globalAlpha=1}
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,sr*1.15,sr*.85,0,0,7);c.fill();c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#ffffffaa';c.stroke();
    if(extra){c.fillStyle='#FFD54F';c.font=`900 ${Math.round(sr*1.3)}px system-ui`;c.fillText('+'+(j-Q.cnt[1-i]+1),x,y-sr*2.2)}}
   const cn=hgT(Q.P[i][1].toLowerCase(),Q.P[i][2]);c.fillStyle=col;hgFitF(c,cn,sr*1.3,W*.16,800);c.fillText(cn,W*.1,y+es*.85)});
  if(done){c.strokeStyle='#ffffff55';c.lineWidth=Math.max(1,M*.003);c.setLineDash([M*.01,M*.01]);const xe=x0+Math.min(...Q.cnt)*sp;c.beginPath();c.moveTo(xe,rows[0]-sr*2);c.lineTo(xe,rows[1]+sr*2);c.stroke();c.setLineDash([])}
  tt=done?'✅ '+Q.right+' '+hgT('more','ఎక్కువ'):hgT('👀 Match the stones one by one','👀 రాళ్ళను ఒక్కొక్కటిగా జత చేయి')}
 else{/* Yuvaan: the road map */
  const yc=y0+bh*.48,Hm=[W*.12,yc],S=[W*.88,yc],Ap=[W*.5,y0+bh*.16],Bp=[W*.34,y0+bh*.76],Cp=[W*.66,y0+bh*.76],es=Math.min(bh*.12,W*.1),fs=Math.min(bh*.055,W*.045);
  const R={top:[[Hm,Ap,Q.a[0]],[Ap,S,Q.a[1]]],mid:[[Hm,S,Q.d]],bot:[[Hm,Bp,Q.b[0]],[Bp,Cp,Q.b[1]],[Cp,S,Q.b[2]]]};
  for(const key of ['top','mid','bot']){const win=done&&key===Q.want;for(const[p,q2]of R[key]){
   if(win){c.globalAlpha=gl;c.strokeStyle='#FFD54F';c.lineWidth=M*.03;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q2[0],q2[1]);c.stroke();c.globalAlpha=1}
   c.strokeStyle='#78909C';c.lineWidth=M*.016;c.lineCap='round';c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q2[0],q2[1]);c.stroke();
   c.strokeStyle='#ffffffaa';c.lineWidth=Math.max(1,M*.003);c.setLineDash([M*.012,M*.01]);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q2[0],q2[1]);c.stroke();c.setLineDash([])}}
  for(const key of ['top','mid','bot'])for(const[p,q2,km]of R[key]){const mx=(p[0]+q2[0])/2,my=(p[1]+q2[1])/2+(key==='mid'?-fs*1.1:0),t=km+' km';
   c.font=`900 ${Math.round(fs)}px system-ui`;const w=c.measureText(t).width+fs*.6;c.fillStyle=done&&key===Q.want?'#FFD54F':'#FFFFFF';hgRR(c,mx-w/2,my-fs*.72,w,fs*1.44,fs*.3);c.fill();c.fillStyle='#1F2A44';c.fillText(t,mx,my+fs*.04)}
  const place=(p,e,nm,dy)=>{c.fillStyle='#ffffffdd';c.beginPath();c.arc(p[0],p[1],es*.62,0,7);c.fill();hgPtEm(c,e,p[0],p[1]+es*.04,es*.8);c.fillStyle='#ffffffcc';hgFitF(c,nm,fs*.85,W*.2,800);c.fillText(nm,p[0],p[1]+dy)};
  place(Hm,'🏠',hgT('home','ఇల్లు'),es*.95);place(S,'🏫',hgT('school','బడి'),es*.95);place(Ap,Q.A[0],hgT(Q.A[1],Q.A[2]),-es*.9);place(Bp,Q.B[0],hgT(Q.B[1],Q.B[2]),es*.92);place(Cp,Q.C[0],hgT(Q.C[1],Q.C[2]),es*.92);
  if(done)tt='✅ '+Q.T.top+' · '+Q.T.mid+' · '+Q.T.bot+' km'+(Q.ty==='time'?'  →  '+Q.right+' '+hgT('min','ని.'):Q.ty==='save'?'  →  '+Q.right+' km':'');
  else tt=Q.ty==='time'?hgT('🤔 Shortest way first, then the minutes','🤔 ముందు దగ్గరి దారి, తర్వాత నిమిషాలు'):hgT('🤔 Add the km of every road on a way','🤔 ఒక దారిలోని ప్రతి రోడ్డు కి.మీ కలుపు')}
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
