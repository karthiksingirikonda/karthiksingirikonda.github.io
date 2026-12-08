/* 🏠 Home Game "lift" – loaded on demand by home.js (needs home/hg.js first). */
/* 🛗 Lift Ride: a tall building with a lift – where does the lift stop? Stomp the answer.
   Ditya: floors 1 to 6 – "floor 2, go up 3: which floor?" (count on the picture) or "Ammamma is on floor 5, you are on 2: up or down?" (the choices are read out).
   Yuvaan: floors B2, B1, G, 1 … 7 like a real lift – two moves in a row, "how many floors from 4 to B2?" and "it went down 5 and stopped at B1: where did it start?" (work backwards).
   Traps: forgetting that G is a floor too, going the wrong way, counting the start floor. After the answer the lift rides there on the board. */
const HG_LFP=[['👵','Ammamma','అమ్మమ్మ'],['🎂','the birthday party','పుట్టినరోజు పార్టీ'],['🐶','the puppy','కుక్కపిల్ల'],['👴','Thatha','తాతయ్య'],['🧸','your friend','నీ స్నేహితుడు']];
const hgLfL=f=>HG.kid?String(f):f===0?'G':f<0?'B'+(-f):String(f);
/* the floors passed on the way, one by one (G counted like any other floor) */
function hgLfSeq(a,b){const o=[],d=b>a?1:-1;for(let f=a+d;d>0?f<=b:f>=b;f+=d)o.push(hgLfL(f));return o.join(', ')}
/* where a child lands if they forget G: G is skipped, so one floor too far when the ride crosses it */
function hgLfSkipG(a,k,d){let f=a;for(let i=0;i<k;i++){f+=d;if(f===0)f+=d}return f}
function hgLfOpts(right,traps,lo,hi,lab){const s=[right];traps.forEach(t=>{if(s.length<3&&t>=lo&&t<=hi&&s.indexOf(t)<0)s.push(t)});for(let d=1;s.length<3;d++)[right+d,right-d].forEach(t=>{if(s.length<3&&t>=lo&&t<=hi&&s.indexOf(t)<0)s.push(t)});
 return s.map(v=>({l:lab(v),ans:String(v)}))}
function hgLiftQ(){if(!HG)return;const kid=HG.kid;let Q;const UP=hgT('up','పైకి'),DN=hgT('down','కిందికి'),U=d=>d>0?UP:DN;
 if(kid){const lo=1,hi=6;
  if(Math.random()<.6){let s,k,d,f;do{s=hgRnd(lo,hi);k=hgRnd(1,3);d=Math.random()<.5?1:-1;f=s+d*k}while(f<lo||f>hi);
   Q={ty:'move',lo,hi,s,f,path:[s,f],mv:[[d,k]],q:hgT('Floor '+s+', go '+U(d)+' '+k+'. Which floor?',s+'వ అంతస్తు, '+k+' '+U(d)+'. ఏ అంతస్తు?'),
    say:hgT('The lift is on floor '+s+'. It goes '+U(d)+' '+k+(k>1?' floors':' floor')+'. Which floor now?','లిఫ్ట్ '+s+'వ అంతస్తులో ఉంది. '+k+' అంతస్తులు '+U(d)+' వెళ్తుంది. ఇప్పుడు ఏ అంతస్తు?'),
    opts:hgLfOpts(f,[s,f+d,s-d*k],lo,hi,String),right:String(f),
    why:hgT('Start at '+s+' and count '+U(d)+' '+k+': '+hgLfSeq(s,f)+'. Floor '+f+'!',s+' నుంచి '+k+' '+U(d)+' లెక్కపెట్టు: '+hgLfSeq(s,f)+'. '+f+'వ అంతస్తు!')}}
  else{const P=HG_LFP[hgRnd(0,HG_LFP.length-1)],s=hgRnd(lo,hi);let t=hgRnd(lo,hi);if(t===s&&Math.random()<.6)t=s>lo?s-1:s+1;const r=t>s?'up':t<s?'down':'stay';
   Q={ty:'dir',lo,hi,s,f:t,t,P,path:[s,t],mv:[],q:hgT(P[0]+' is on '+t+', you are on '+s+'. Up or down?',P[0]+' '+t+'లో, నువ్వు '+s+'లో. పైకా, కిందికా?'),
    say:hgT('You are on floor '+s+'. '+P[1][0].toUpperCase()+P[1].slice(1)+' is on floor '+t+'. Should the lift go up, go down, or stay here?','నువ్వు '+s+'వ అంతస్తులో ఉన్నావు. '+P[2]+' '+t+'వ అంతస్తులో. లిఫ్ట్ పైకి వెళ్ళాలా, కిందికా, లేదా ఇక్కడే ఉండాలా?'),
    opts:[{l:'⬆️ '+hgT('Up','పైకి'),ans:'up'},{l:'⬇️ '+hgT('Down','కిందికి'),ans:'down'},{l:'✋ '+hgT('Stay here','ఇక్కడే'),ans:'stay'}],right:r,
    why:r==='stay'?hgT(P[1][0].toUpperCase()+P[1].slice(1)+' is on floor '+t+' – the same floor as you. Stay here!',P[2]+' కూడా '+t+'వ అంతస్తులోనే – నువ్వున్న అంతస్తే. ఇక్కడే ఉండు!')
     :r==='up'?hgT(t+' is higher than '+s+', so the lift goes up: '+hgLfSeq(s,t)+'!',t+' అనేది '+s+' కంటే పైన, అందుకే లిఫ్ట్ పైకి: '+hgLfSeq(s,t)+'!')
     :hgT(t+' is lower than '+s+', so the lift goes down: '+hgLfSeq(s,t)+'!',t+' అనేది '+s+' కంటే కింద, అందుకే లిఫ్ట్ కిందికి: '+hgLfSeq(s,t)+'!')}}}
 else{const lo=-2,hi=7,L=hgLfL,k=Math.random(),G0=hgT(' G is a floor too!',' G కూడా ఒక అంతస్తే!');
  if(k<.4){let s=2,a=3,b=7,d=1,m=5,f=-2;for(let t=0;t<200;t++){const s1=hgRnd(lo,hi),a1=hgRnd(2,6),b1=hgRnd(3,8),d1=Math.random()<.5?1:-1,m1=s1+d1*a1,f1=m1-d1*b1;
    if(m1<lo||m1>hi||f1<lo||f1>hi||f1===s1)continue;if((Math.min(m1,f1)<0&&Math.max(m1,f1)>0)||(Math.min(s1,m1)<0&&Math.max(s1,m1)>0)||Math.random()<.15){[s,a,b,d,m,f]=[s1,a1,b1,d1,m1,f1];break}}
   const skip=hgLfSkipG(hgLfSkipG(s,a,d),b,-d);
   Q={ty:'trip',lo,hi,s,f,path:[s,m,f],mv:[[d,a],[-d,b]],q:hgT('From '+L(s)+': '+U(d)+' '+a+', then '+U(-d)+' '+b+'. Where does it stop?',L(s)+' నుంచి: '+a+' '+U(d)+', తర్వాత '+b+' '+U(-d)+'. ఎక్కడ ఆగుతుంది?'),
    say:hgT('The lift starts at '+L(s)+'. It goes '+U(d)+' '+a+', then '+U(-d)+' '+b+'. Where does it stop?','లిఫ్ట్ '+L(s)+' నుంచి మొదలవుతుంది. '+a+' '+U(d)+', తర్వాత '+b+' '+U(-d)+' వెళ్తుంది. ఎక్కడ ఆగుతుంది?'),
    opts:hgLfOpts(f,[skip,s+d*a+d*b,Math.random()<.5?f+1:f-1],lo,hi,L),right:String(f),
    why:hgT('Start at '+L(s)+'. '+U(d)[0].toUpperCase()+U(d).slice(1)+' '+a+': '+hgLfSeq(s,m)+'. Then '+U(-d)+' '+b+': '+hgLfSeq(m,f)+'. It stops at '+L(f)+'.'+G0,L(s)+' నుంచి. '+a+' '+U(d)+': '+hgLfSeq(s,m)+'. తర్వాత '+b+' '+U(-d)+': '+hgLfSeq(m,f)+'. '+L(f)+' దగ్గర ఆగుతుంది.'+G0)}}
  else if(k<.7){let a,b;do{a=hgRnd(lo,hi);b=hgRnd(lo,hi)}while(Math.abs(a-b)<3||!(Math.min(a,b)<0&&Math.max(a,b)>0));const n=Math.abs(a-b),d=b>a?1:-1;
   Q={ty:'count',lo,hi,s:a,f:b,path:[a,b],mv:[],q:hgT('From '+L(a)+' to '+L(b)+' – how many floors?',L(a)+' నుంచి '+L(b)+' వరకు – ఎన్ని అంతస్తులు?'),
    say:hgT('The lift goes from '+L(a)+' to '+L(b)+'. How many floors does it travel?','లిఫ్ట్ '+L(a)+' నుంచి '+L(b)+' వరకు వెళ్తుంది. ఎన్ని అంతస్తులు ప్రయాణిస్తుంది?'),
    opts:hgLfOpts(n,[n-1,Math.abs(Math.abs(a)-Math.abs(b)),n+1],1,12,String),right:String(n),
    why:hgT('Count each floor on the way: '+hgLfSeq(a,b)+' – that is '+n+'. '+Math.abs(a)+' to reach G, then '+Math.abs(b)+' more.'+G0,'దారిలో ప్రతి అంతస్తు లెక్కపెట్టు: '+hgLfSeq(a,b)+' – మొత్తం '+n+'. G చేరడానికి '+Math.abs(a)+', తర్వాత ఇంకా '+Math.abs(b)+'.'+G0)}}
  else{let e=-1,kk=5,d=-1,s=4;for(let t=0;t<200;t++){const e1=hgRnd(lo,hi),k1=hgRnd(3,7),d1=Math.random()<.5?1:-1,s1=e1-d1*k1;if(s1<lo||s1>hi)continue;if((Math.min(s1,e1)<0&&Math.max(s1,e1)>0)||Math.random()<.15){[e,kk,d,s]=[e1,k1,d1,s1];break}}
   const skip=hgLfSkipG(e,kk,-d);
   Q={ty:'back',lo,hi,s,f:e,path:[s,e],mv:[[d,kk]],q:hgT('It went '+U(d)+' '+kk+' and stopped at '+L(e)+'. Where did it start?',kk+' '+U(d)+' వెళ్ళి '+L(e)+' దగ్గర ఆగింది. ఎక్కడ మొదలైంది?'),
    say:hgT('The lift went '+U(d)+' '+kk+' floors and stopped at '+L(e)+'. Where did it start?','లిఫ్ట్ '+kk+' అంతస్తులు '+U(d)+' వెళ్ళి '+L(e)+' దగ్గర ఆగింది. ఎక్కడ మొదలైంది?'),
    opts:hgLfOpts(s,[skip,e+d*kk,s+(Math.random()<.5?1:-1)],lo,hi,L),right:String(s),
    why:hgT('Work backwards: from '+L(e)+' go '+U(-d)+' '+kk+': '+hgLfSeq(e,s)+'. It started at '+L(s)+'.'+G0,'వెనక్కి ఆలోచించు: '+L(e)+' నుంచి '+kk+' '+U(-d)+': '+hgLfSeq(e,s)+'. '+L(s)+' దగ్గర మొదలైంది.'+G0)}}}
 const opts=Q.ty==='dir'?Q.opts:hgPick(Q.opts,3);HG.items=hgPads(opts,kid,3);
 HG.q={right:Q.right,why:Q.why,lq:Q,wait:0};document.getElementById('hgQ').textContent='🛗 '+Q.q;
 sayFree(Q.say+(kid&&Q.ty==='move'?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* where the lift car is (in floors) while it rides after the answer: through the path, about a quarter second a floor */
function hgLfAt(Q,t){const P=Q.path;let f=P[0];for(let i=1;i<P.length;i++){const n=Math.abs(P[i]-P[i-1]),d=n*.25;if(t<=d)return P[i-1]+(P[i]-P[i-1])*(n?t/d:1);t-=d;f=P[i]}return f}
function hgLiftDraw(c,W,H,M){const q=HG.q;if(!q||!q.lq)return;const Q=q.lq,kid=HG.kid,y0=H*.14,bh=H*.5,now=performance.now();c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const nF=Q.hi-Q.lo+1,top=y0+bh*.05,BH=bh*.82,fh=BH/nF,wide=W>H*1.2,bx=W*(wide?.1:.07),bw=W*(wide?.3:.5),Y=f=>top+(Q.hi-f)*fh;   // Y(f) = top of floor f's row
 /* basement (under the ground) and the building */
 if(Q.lo<0){c.fillStyle='#4E342E';c.fillRect(bx-W*.02,Y(-1),bw+W*.04,(-Q.lo)*fh);c.fillStyle='#7CB342';c.fillRect(bx-W*.03,Y(-1)-Math.max(2,M*.006),bw+W*.06,Math.max(3,M*.008))}
 else{c.fillStyle='#7CB342';c.fillRect(bx-W*.03,Y(Q.lo)+fh,bw+W*.06,Math.max(3,M*.008))}
 c.fillStyle='#CFD8DC';c.fillRect(bx,top,bw,Y(Math.max(0,Q.lo))+fh-top);
 const sx=bx+bw*.62,sw=bw*.3,lb=bx+bw*.16,fs=Math.round(Math.min(fh*.55,M*.045));
 c.fillStyle='#37474F';c.fillRect(sx,top,sw,BH);   // the lift shaft
 for(let f=Q.lo;f<=Q.hi;f++){const y=Y(f);c.strokeStyle='#90A4AE';c.lineWidth=Math.max(1,M*.003);c.beginPath();c.moveTo(bx,y+fh);c.lineTo(bx+bw,y+fh);c.stroke();
  const hl=(Q.ty==='count'||Q.ty==='dir')&&(f===Q.s||f===Q.f);c.fillStyle=hl?'#FFD54F':f<0?'#BCAAA4':'#FFFFFF';c.beginPath();c.arc(lb,y+fh/2,Math.min(fh*.42,bw*.13),0,7);c.fill();c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#455A64';c.stroke();
  c.fillStyle='#1F2A44';c.font=`900 ${fs}px system-ui`;c.fillText(hgLfL(f),lb,y+fh/2+1);
  if(Q.ty==='dir'&&f===Q.t){c.font=`${Math.round(fh*.7)}px system-ui,"Noto Color Emoji"`;c.fillText(Q.P[0],bx+bw*.4,y+fh/2)}
  else if(f>=0){c.fillStyle='#4FC3F7aa';const ww=Math.min(fh*.45,bw*.1);c.fillRect(bx+bw*.4-ww/2,y+fh*.28,ww,fh*.44)}}
 /* the car: at the start until answered, then it rides */
 if(q.done&&!q.t1)q.t1=now;const at=q.done?hgLfAt(Q,(now-q.t1)/1000):Q.ty==='back'?Q.f:Q.s,cy=Y(at);
 if(q.done){c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.006);c.setLineDash([M*.01,M*.008]);c.beginPath();c.moveTo(sx-sw*.18,Y(Q.path[0])+fh/2);Q.path.slice(1).forEach(f=>c.lineTo(sx-sw*.18,Y(f)+fh/2));c.stroke();c.setLineDash([])}
 c.fillStyle='#FFB300';hgRR(c,sx+sw*.08,cy+fh*.08,sw*.84,fh*.84,M*.01);c.fill();c.font=`${Math.round(Math.min(fh*.62,sw*.7))}px system-ui,"Noto Color Emoji"`;c.fillText('🧒',sx+sw/2,cy+fh/2+1);
 /* the moves, big, on the right */
 const px=bx+bw+(W*.96-bx-bw)/2,pw=(W*.96-bx-bw)*.86,rows=[];
 const St=hgT('Start','మొదలు'),Sp=hgT('Stop','ఆగింది');
 if(Q.ty==='move')rows.push([St+' '+Q.s,'#fff'],[A2(Q.mv[0]),Q.mv[0][0]>0?'#81C784':'#E57373'],[q.done?'= '+Q.f:'= ?','#FFD54F']);
 else if(Q.ty==='dir')rows.push(['🧒 '+Q.s,'#fff'],[Q.P[0]+' '+Q.t,'#fff'],[q.done?(Q.t>Q.s?'⬆️':Q.t<Q.s?'⬇️':'✋'):'⬆️ ⬇️ ?','#FFD54F']);
 else if(Q.ty==='trip')rows.push([St+' '+hgLfL(Q.s),'#fff'],...Q.mv.map(m=>[A2(m),m[0]>0?'#81C784':'#E57373']),[q.done?'= '+hgLfL(Q.f):'= ?','#FFD54F']);
 else if(Q.ty==='count')rows.push([hgLfL(Q.s)+' → '+hgLfL(Q.f),'#fff'],[q.done?'= '+Math.abs(Q.s-Q.f):'= ?','#FFD54F']);
 else rows.push([St+' '+(q.done?hgLfL(Q.s):'?'),'#FFD54F'],[A2(Q.mv[0]),Q.mv[0][0]>0?'#81C784':'#E57373'],[Sp+' '+hgLfL(Q.f),'#fff']);
 const rh=Math.min(bh*.8/rows.length,M*.13);rows.forEach(([t,col],i)=>{c.fillStyle=col;hgFitF(c,t,rh*.62,pw,900);c.fillText(t,px,y0+bh*.45+(i-(rows.length-1)/2)*rh)});
 function A2(m){return(m[0]>0?'▲ ':'▼ ')+m[1]}
 const tt=q.done?'✅ '+(Q.ty==='dir'?(Q.right==='up'?hgT('Up!','పైకి!'):Q.right==='down'?hgT('Down!','కిందికి!'):hgT('Stay!','ఇక్కడే!')):Q.ty==='count'?Math.abs(Q.s-Q.f):hgLfL(+Q.right)):kid?hgT('👆 Count the floors on the picture','👆 బొమ్మలో అంతస్తులు లెక్కపెట్టు'):hgT('🤔 G is a floor too!','🤔 G కూడా ఒక అంతస్తే!');
 c.fillStyle=q.done?'#FFD54F':'#ffffffaa';hgFitF(c,String(tt),q.done?M*.065:M*.042,W*.84,800);c.fillText(String(tt),W/2,y0+bh*.95)}
