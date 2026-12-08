/* 🏠 Home Game "bus" – loaded on demand by home.js (needs home/hg.js first). */
/* 🚌 Bus Ride: people get on and off a bus at the stops. Stomp the answer.
   Ditya: children are in the bus windows – 2 more get on at the stop: how many now? (trap: only the new ones), and
   the children with ↓ get off at the park: how many are still on the bus? (trap: all of them). The choices are read out.
   Yuvaan: 3 stops with people getting off (red) and on (green) – how many now? (trap: forgetting the last stop or the ones who got off),
   how many got off in all? (only the red ones; trap: the people on the bus now), work backwards from the end to the start
   (undo every stop; trap: doing the stops forwards again), and a bus with 30 seats – how many must stand? (trap: the empty seats).
   Before the answer the road shows only the stops; after it the running totals appear and the counted ones glow. */
const HG_BSK=['🧒','👧','👦','👧','🧒','👦','👧','🧒'];
const HG_BSP=[['🌳','park','పార్కు'],['🏫','school','బడి'],['🛕','temple','గుడి'],['🏪','market','మార్కెట్'],['🦁','zoo','జూ']];
function hgBsOpts(r,tr){const o=[r];tr.concat([r+1,r-1,r+2,r+3]).forEach(t=>{if(o.length<3&&t>0&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
const hgBsTn=n=>n===1?'ఒకరు':n+' మంది',hgBsPp=n=>n===1?'1 person':n+' people';
/* stops for Yuvaan: n stops, each: some get off (never more than are on the bus), then some get on */
function hgBsStops(s,n){const st=[];let cur=s;for(let i=0;i<n;i++){const off=hgRnd(1,Math.min(7,cur-1)),on=hgRnd(1,7);cur=cur-off+on;st.push({off,on,after:cur})}return st}
function hgBusQ(){if(!HG)return;const kid=HG.kid,te=LLANG==='te';let Q;const r=Math.random();
 if(kid){const P=HG_BSP[hgRnd(0,HG_BSP.length-1)];
  if(r<.5){/* more get on */
   const a=hgRnd(2,5),b=hgRnd(1,Math.min(3,8-a)),n=a+b;
   Q={ty:'on',a,b,P,right:String(n),opts:hgBsOpts(n,[b,a]),q:hgT('How many on the bus now?','ఇప్పుడు బస్సులో ఎంత మంది?'),
    say:hgT(a+' children are on the bus. At the '+P[1]+' stop, '+(b===1?'1 more child gets on':b+' more children get on')+'. How many children are on the bus now?','బస్సులో '+a+' మంది పిల్లలు ఉన్నారు. '+P[2]+' స్టాప్‌లో ఇంకా '+hgBsTn(b)+' ఎక్కారు. ఇప్పుడు బస్సులో ఎంత మంది ఉన్నారు?'),
    why:hgT(a+' on the bus and '+b+' more '+(b===1?'gets':'get')+' on: '+a+' + '+b+' = '+n+' children!','బస్సులో '+a+' మంది, ఇంకా '+hgBsTn(b)+' ఎక్కారు: '+a+' + '+b+' = '+n+' మంది!')}}
  else{/* some get off */
   const a=hgRnd(3,8),b=hgRnd(1,Math.min(3,a-2)),n=a-b;
   Q={ty:'off',a,b,P,right:String(n),opts:hgBsOpts(n,[a,a+b]),q:hgT('How many are still on the bus?','ఇంకా బస్సులో ఎంత మంది?'),
    say:hgT(a+' children are on the bus. At the '+P[1]+', '+(b===1?'1 child gets off':b+' children get off')+'. How many are still on the bus?','బస్సులో '+a+' మంది పిల్లలు ఉన్నారు. '+P[2]+' దగ్గర '+hgBsTn(b)+' దిగారు. ఇంకా బస్సులో ఎంత మంది ఉన్నారు?'),
    why:hgT(a+' on the bus, '+b+' '+(b===1?'gets':'get')+' off: '+a+' − '+b+' = '+n+' are still on the bus.','బస్సులో '+a+' మంది, '+hgBsTn(b)+' దిగారు: '+a+' − '+b+' = '+n+' మంది ఇంకా బస్సులో ఉన్నారు.')}}}
 else{const tell=(st,past)=>st.map((x,i)=>hgT('At stop '+(i+1)+', '+hgBsPp(x.off)+' '+(past?'got':x.off===1?'gets':'get')+' off and '+x.on+' '+(past?'got':x.on===1?'gets':'get')+' on.',(i+1)+'వ స్టాప్‌లో '+hgBsTn(x.off)+' దిగారు, '+hgBsTn(x.on)+' ఎక్కారు.')).join(' ');
  if(r<.5){/* three stops: how many now / how many got off in all */
   const s=hgRnd(8,20),st=hgBsStops(s,3),f=st[2].after,sOff=st.reduce((t,x)=>t+x.off,0),sOn=st.reduce((t,x)=>t+x.on,0),start=hgT('The bus starts with '+s+' people. ','బస్సు '+s+' మందితో బయలుదేరింది. ');
   if(r<.27){const chain=st.map((x,i)=>(i?st[i-1].after:s)+' − '+x.off+' + '+x.on+' = '+x.after);
    Q={ty:'now',s,st,right:String(f),opts:hgBsOpts(f,[st[1].after,s+sOn]),q:hgT('How many on the bus now?','ఇప్పుడు బస్సులో ఎంత మంది?'),
     say:start+tell(st)+hgT(' How many people are on the bus now?',' ఇప్పుడు బస్సులో ఎంత మంది ఉన్నారు?'),
     why:hgT('Stop 1: '+chain[0]+'. Stop 2: '+chain[1]+'. Stop 3: '+chain[2]+'. '+f+' people!','1వ స్టాప్: '+chain[0]+'. 2వ స్టాప్: '+chain[1]+'. 3వ స్టాప్: '+chain[2]+'. మొత్తం '+f+' మంది!')}}
   else{const add=st.map(x=>x.off).join(' + ');
    Q={ty:'offall',s,st,right:String(sOff),opts:hgBsOpts(sOff,[f,sOn]),q:hgT('How many got off in all?','మొత్తం ఎంత మంది దిగారు?'),
     say:start+tell(st)+hgT(' How many people got off the bus in all?',' మొత్తం ఎంత మంది బస్సు దిగారు?'),
     why:hgT('Add only the people who got off: '+add+' = '+sOff+'. ('+f+' is how many are on the bus now – a different question!)','దిగినవాళ్ళను మాత్రమే కలుపు: '+add+' = '+sOff+'. ('+f+' అంటే ఇప్పుడు బస్సులో ఉన్నవాళ్ళు – అది వేరే ప్రశ్న!)')}}}
  else if(r<.76){/* backwards: how many at the start? */
   let s,st,f;do{s=hgRnd(5,15);st=hgBsStops(s,2);f=st[1].after}while(f===s||2*f-s<1);
   const c1=st[0].after;
   Q={ty:'start',s,st,f,right:String(s),opts:hgBsOpts(s,[2*f-s,f]),q:hgT('How many at the start?','మొదట ఎంత మంది?'),
    say:hgT('Some people were on the bus. ','బస్సులో కొంత మంది ఉన్నారు. ')+tell(st,1)+hgT(' Now there are '+f+' people on the bus. How many were on the bus at the start?',' ఇప్పుడు బస్సులో '+f+' మంది ఉన్నారు. మొదట బస్సులో ఎంత మంది ఉన్నారు?'),
    why:hgT('Undo the stops backwards – take away the ones who got on, put back the ones who got off. Stop 2: '+f+' − '+st[1].on+' + '+st[1].off+' = '+c1+'. Stop 1: '+c1+' − '+st[0].on+' + '+st[0].off+' = '+s+'. '+s+' people at the start!','స్టాపులను వెనక నుంచి రద్దు చేయి – ఎక్కినవాళ్ళను తీసేయి, దిగినవాళ్ళను మళ్ళీ కలుపు. 2వ స్టాప్: '+f+' − '+st[1].on+' + '+st[1].off+' = '+c1+'. 1వ స్టాప్: '+c1+' − '+st[0].on+' + '+st[0].off+' = '+s+'. మొదట '+s+' మంది!')}}
  else{/* seats: how many must stand? */
   const S=[20,30,40][hgRnd(0,2)],x=hgRnd(S-12,S-3),e=S-x,sd=hgRnd(2,6),g=e+sd;
   Q={ty:'stand',S,x,e,g,sd,right:String(sd),opts:hgBsOpts(sd,[e,g]),q:hgT('How many must stand?','ఎంత మంది నిలబడాలి?'),
    say:hgT('The bus has '+S+' seats. '+x+' people are sitting. At the stop, '+g+' more people get on. Everyone sits down if there is a seat. How many people must stand?','బస్సులో '+S+' సీట్లు ఉన్నాయి. '+x+' మంది కూర్చున్నారు. స్టాప్‌లో ఇంకా '+g+' మంది ఎక్కారు. సీటు ఉంటే అందరూ కూర్చుంటారు. ఎంత మంది నిలబడాలి?'),
    why:hgT(S+' − '+x+' = '+e+' seats are empty. '+e+' of the '+g+' new people sit down, so '+g+' − '+e+' = '+sd+' must stand.',S+' − '+x+' = '+e+' సీట్లు ఖాళీ. కొత్తగా ఎక్కిన '+g+' మందిలో '+e+' మంది కూర్చుంటారు, కాబట్టి '+g+' − '+e+' = '+sd+' మంది నిలబడాలి.')}}}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,6);
 HG.q={right:Q.right,why:Q.why,bq:Q,wait:0};document.getElementById('hgQ').textContent='🚌 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* one emoji, centred at (x,y), size s (an opaque fill first – a see-through fillStyle fades colour emoji) */
function hgBsEm(c,e,x,y,s){c.fillStyle='#000';c.font=`${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y)}
/* a small round chip with a number: red for "got off", green for "got on" */
function hgBsChip(c,x,y,t,col,s,glow){if(glow){c.globalAlpha=glow;c.fillStyle='#FFD54F';c.beginPath();c.arc(x,y,s*.62,0,7);c.fill();c.globalAlpha=1}
 c.fillStyle=col;hgRR(c,x-s*.5,y-s*.3,s,s*.6,s*.3);c.fill();c.fillStyle='#fff';hgFitF(c,t,s*.42,s*.9,900);c.fillText(t,x,y+s*.02)}
function hgBusDraw(c,W,H,M){const q=HG.q;if(!q||!q.bq)return;const Q=q.bq,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now(),gl=.55+.45*Math.sin(now/160);
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(Q.ty==='on'||Q.ty==='off'){/* Ditya: a big bus with 8 windows; the stop on the ground */
  const bx=W*.08,bw=W*.84,by=y0+bh*.08,bb=bh*.46,ww=bw*.88/4,wh=bb*.34,es=Math.min(ww*.72,wh*.85),yg=y0+bh*.8;
  c.fillStyle='#FDD835';hgRR(c,bx,by,bw,bb,M*.03);c.fill();c.fillStyle='#F9A825';c.fillRect(bx,by+bb*.86,bw,bb*.08);
  c.fillStyle='#37474F';for(const k of [.2,.8]){c.beginPath();c.arc(bx+bw*k,by+bb,bb*.13,0,7);c.fill()}
  c.fillStyle='#ffffff55';c.fillRect(W*.04,yg+es*.5,W*.92,Math.max(2,M*.005));
  const inside=Q.ty==='on'?(done?Q.a+Q.b:Q.a):(done?Q.a-Q.b:Q.a),win=i=>[bx+bw*.06+(i%4+.5)*ww,by+bb*.1+wh/2+Math.floor(i/4)*(wh+bb*.06)];
  for(let i=0;i<8;i++){const[x,y]=win(i);c.fillStyle='#B3E5FC';hgRR(c,x-ww*.41,y-wh/2,ww*.82,wh,M*.012);c.fill()}
  for(let i=0;i<inside;i++){const[x,y]=win(i);hgBsEm(c,HG_BSK[i%8],x,y,es);
   if(!done&&Q.ty==='off'&&i>=Q.a-Q.b){c.fillStyle='#E53935';c.font=`900 ${Math.round(es*.6)}px system-ui`;c.fillText('↓',x+ww*.3,y-wh*.18)}
   if(done){c.fillStyle='#FFD54F';c.strokeStyle='#000';c.lineWidth=Math.max(2,M*.005);c.font=`900 ${Math.round(es*.42)}px system-ui`;c.strokeText(String(i+1),x,y+wh*.38);c.fillText(String(i+1),x,y+wh*.38)}}
  if(Q.ty==='on'){hgBsEm(c,'🚏',W*.12,yg,es);if(!done)for(let i=0;i<Q.b;i++){const x=W*.3+i*es*1.05;hgBsEm(c,HG_BSK[(Q.a+i)%8],x,yg,es);c.fillStyle='#43A047';c.font=`900 ${Math.round(es*.5)}px system-ui`;c.fillText('↑',x,yg-es*.75)}}
  else{hgBsEm(c,Q.P[0],W*.88,yg,es);if(done)for(let i=0;i<Q.b;i++){const x=W*.72-i*es*1.05;c.globalAlpha=gl;c.fillStyle='#FFD54F55';c.beginPath();c.arc(x,yg,es*.55,0,7);c.fill();c.globalAlpha=1;hgBsEm(c,HG_BSK[(Q.a-Q.b+i)%8],x,yg,es)}}
  const tt=done?'✅ '+Q.right:Q.ty==='on'?hgT('👀 Who is on the bus after the stop?','👀 స్టాప్ తర్వాత బస్సులో ఎవరు?'):hgT('👀 The ones with ↓ get off','👀 ↓ ఉన్నవాళ్ళు దిగుతారు');
  c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.06:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.94);return}
 if(Q.ty==='stand'){/* the seats in rows of 10: sitting people blue, empty seats outlined; the new people wait at the stop */
  const S=Q.S,rows=S/10,cs=Math.min(W*.84/10,bh*.5/rows),gx=W/2-5*cs,gy=y0+bh*.1;
  c.fillStyle='#FFE082';hgFitF(c,S+' '+hgT('seats','సీట్లు'),M*.045,W*.6,800);c.fillText(S+' '+hgT('seats','సీట్లు'),W/2,gy);
  for(let i=0;i<S;i++){const x=gx+(i%10+.5)*cs,y=gy+cs*.9+Math.floor(i/10)*cs,full=i<Q.x,nw=done&&!full;
   if(nw){c.globalAlpha=gl;c.fillStyle='#FFD54F55';c.fillRect(x-cs*.46,y-cs*.46,cs*.92,cs*.92);c.globalAlpha=1}
   c.strokeStyle='#ffffff88';c.lineWidth=Math.max(1,M*.003);c.strokeRect(x-cs*.38,y-cs*.38,cs*.76,cs*.76);
   if(full||nw){c.fillStyle=full?'#4FC3F7':'#FFD54F';c.beginPath();c.arc(x,y,cs*.28,0,7);c.fill()}}
  const wy=gy+cs*.9+rows*cs+cs*.4,ws=Math.min(cs*.9,W*.7/Math.max(Q.g,1)),n=done?Q.sd:Q.g;
  hgBsEm(c,'🚏',W*.1,wy,cs*1.1);c.fillStyle=done?'#FFD54F':'#81C784';hgFitF(c,done?hgT('standing','నిలబడినవాళ్ళు'):'+'+Q.g,M*.04,W*.2,900);c.fillText(done?hgT('standing','నిలబడినవాళ్ళు'):'+'+Q.g,W*.1,wy+cs*.85);
  for(let i=0;i<n;i++){const x=W*.22+(i+.5)*ws;if(done){c.globalAlpha=gl;c.fillStyle='#FFD54F55';c.beginPath();c.arc(x,wy,ws*.5,0,7);c.fill();c.globalAlpha=1}c.fillStyle=done?'#FFD54F':'#81C784';c.beginPath();c.arc(x,wy,ws*.3,0,7);c.fill()}
  if(done){c.fillStyle='#FFD54F';const tt='✅ '+Q.right;hgFitF(c,tt,M*.06,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
  else{c.fillStyle='#ffffffaa';const tt=hgT('🤔 First find the empty seats','🤔 ముందు ఖాళీ సీట్లు కనిపెట్టు');hgFitF(c,tt,M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}return}
 /* Yuvaan: the road with the stops; red = got off, green = got on */
 const st=Q.st,n=st.length,x0=W*.13,xe=W*.87,X=i=>x0+(i+1)*(xe-x0)/(n+1),yr=y0+bh*.38,s=Math.min(M*.13,bh*.17,(xe-x0)/(n+1)*.75),cs=Math.min(s*1.05,(xe-x0)/(n+1)*.8);
 c.fillStyle='#ffffffaa';const lg=hgT('red = got off · green = got on','ఎరుపు = దిగారు · ఆకుపచ్చ = ఎక్కారు');hgFitF(c,lg,M*.036,W*.84,700);c.fillText(lg,W/2,y0+bh*.07);
 c.fillStyle='#455A64';c.fillRect(W*.06,yr+s*.5,W*.88,s*.32);c.strokeStyle='#fff';c.lineWidth=Math.max(1,M*.003);c.setLineDash([s*.25,s*.2]);c.beginPath();c.moveTo(W*.07,yr+s*.66);c.lineTo(W*.93,yr+s*.66);c.stroke();c.setLineDash([]);
 hgBsEm(c,'🚌',x0,yr,s);hgBsEm(c,'🏁',xe,yr,s*.85);
 const num=(t,x,y,col,g)=>{if(g){c.globalAlpha=gl;c.fillStyle='#FFD54F55';c.beginPath();c.arc(x,y,s*.5,0,7);c.fill();c.globalAlpha=1}c.fillStyle=col;hgFitF(c,t,s*.55,s*1.4,900);c.fillText(t,x,y)};
 const ys=yr+s*1.35;
 num(Q.ty==='start'?(done?String(Q.s):'?'):String(Q.s),x0,ys,Q.ty==='start'?'#FFD54F':'#fff',Q.ty==='start'&&done);
 if(Q.ty==='start')num(String(Q.f),xe,ys,'#fff');else if(Q.ty==='now')num(done?String(st[n-1].after):'?',xe,ys,'#FFD54F',done);
 st.forEach((x,i)=>{const sx=X(i);hgBsEm(c,'🚏',sx,yr,s*.85);c.fillStyle='#fff';c.beginPath();c.arc(sx+s*.48,yr-s*.5,s*.2,0,7);c.fill();c.fillStyle='#1F2A44';c.font=`900 ${Math.round(s*.28)}px system-ui`;c.fillText(String(i+1),sx+s*.48,yr-s*.48);
  hgBsChip(c,sx,yr+s*1.3,'−'+x.off,'#E53935',cs,done&&Q.ty==='offall'?gl:0);hgBsChip(c,sx,yr+s*2.05,'+'+x.on,'#43A047',cs,0);
  if(done&&Q.ty!=='offall'){c.fillStyle='#FFE082';hgFitF(c,'= '+x.after,s*.42,cs*1.3,800);c.fillText('= '+x.after,sx,yr-s*1.05)}});
 let tt;if(done)tt='✅ '+(Q.ty==='offall'?st.map(x=>x.off).join(' + ')+' = '+Q.right:Q.right);
 else tt=Q.ty==='now'?hgT('🤔 Do every stop, one by one','🤔 ప్రతి స్టాప్ ఒక్కొక్కటిగా చేయి'):Q.ty==='offall'?hgT('🤔 Only the ones who got off','🤔 దిగినవాళ్ళు మాత్రమే'):hgT('🤔 Start at the end and go back','🤔 చివర నుంచి వెనక్కి వెళ్ళు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.06:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.93)}
