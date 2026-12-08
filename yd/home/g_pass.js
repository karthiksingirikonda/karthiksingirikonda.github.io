/* 🏠 Home Game "pass" – loaded on demand by home.js (needs home/hg.js first). */
/* 🏐 Pass the Ball: animal friends sit in a ring and pass a ball, always the way the arrow goes.
   Ditya (4 or 5 friends): the ball is passed 1–5 times – who gets it? (traps: counting the friend who has it as 1, going the wrong way),
   and how many passes until it comes back to the first friend? (= the number of friends). The choices are read out.
   Yuvaan (5 or 6 friends, clockwise or anticlockwise): after a big number of passes, who has it? (every round of N passes brings it
   back, so only the left-over passes count – traps: off by one, wrong way), passes that skip one friend each time (each pass jumps
   2 places), who never gets the ball when 4 or 6 friends skip one (only every second friend gets it), and counting back: after k passes
   this friend has it – who started? (trap: counting forwards). After the answer each friend shows the pass numbers that landed there. */
const HG_PSA=[['🐰','rabbit','కుందేలు','కుందేలుకి'],['🐱','cat','పిల్లి','పిల్లికి'],['🐶','dog','కుక్క','కుక్కకి'],['🐻','bear','ఎలుగుబంటి','ఎలుగుబంటికి'],['🐵','monkey','కోతి','కోతికి'],['🐯','tiger','పులి','పులికి'],['🐘','elephant','ఏనుగు','ఏనుగుకి'],['🦊','fox','నక్క','నక్కకి'],['🐼','panda','పాండా','పాండాకి'],['🐸','frog','కప్ప','కప్పకి'],['🦁','lion','సింహం','సింహానికి'],['🦉','owl','గుడ్లగూబ','గుడ్లగూబకి']];
const HG_PSK=['#E53935','#1E88E5','#43A047','#FB8C00','#8E24AA','#EC407A'];
const hgPsMod=(a,n)=>((a%n)+n)%n;
const hgPsTimes=k=>hgT(k===1?'once':k+' times',k===1?'ఒక్కసారి':k+' సార్లు');
function hgPassQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<200&&!Q;tries++){
  const ty=kid?(rr<.7?'pass':'round'):rr<.32?'big':rr<.56?'skip':rr<.76?'never':'back';
  const n=kid?hgRnd(4,5):ty==='never'?(Math.random()<.35?4:6):ty==='skip'?5:hgRnd(5,6),d=kid&&ty==='round'?1:Math.random()<.55?1:-1,s=hgRnd(0,n-1);
  const A=hgPick(HG_PSA,n),col=hgPick(HG_PSK,n),seat=i=>hgPsMod(i,n);
  const nm=(i,cap)=>{const w=A[seat(i)];return hgT(cap?w[1][0].toUpperCase()+w[1].slice(1):w[1],w[2])},dat=i=>A[seat(i)][3],opt=i=>({l:A[seat(i)][0]+' '+nm(i,1),ans:'s'+seat(i),c:col[seat(i)]});
  const way=d>0?hgT('clockwise, the way a clock\'s hands turn','సవ్య దిశలో – గడియారం ముల్లు తిరిగే వైపు'):hgT('anticlockwise, against a clock\'s hands','అపసవ్య దిశలో – గడియారం ముల్లుకు ఎదురు వైపు');
  const base={ty,n,d,s,A,col,jump:ty==='skip'||ty==='never'?2:1};
  /* "1 cat, 2 dog, 3 bear" – the friend each pass lands on */
  const walk=(from,k,dir,j)=>[...Array(k).keys()].map(i=>(i+1)+' '+nm(from+dir*j*(i+1))).join(', ');
  const pick=(a,tr)=>{const o=[a];tr.forEach(t=>{t=seat(t);if(o.indexOf(t)<0&&o.length<3)o.push(t)});return o.length===3?hgPick(o,3).map(opt):null};
  if(ty==='pass'){const k=Math.random()<.15?n:hgRnd(1,n-1),a=seat(s+d*k),opts=pick(a,[s+d*(k-1),s-d*k,s+d*(k+1),s+d*(k+2)]);if(!opts)continue;
   Q=Object.assign(base,{k,a,opts,right:'s'+a,lan:[...Array(k).keys()].map(i=>seat(s+d*(i+1))),
    q:hgT('Who gets the ball?','బంతి ఎవరికి వస్తుంది?'),
    say:hgT(nm(s,1)+' has the ball. It is passed '+hgPsTimes(k)+', the way the arrow goes. Who gets the ball?',nm(s)+' దగ్గర బంతి ఉంది. బాణం చూపే వైపు బంతిని '+hgPsTimes(k)+' అందిస్తారు. బంతి ఎవరికి వస్తుంది?'),
    why:hgT('Count the passes: '+walk(s,k,d,1)+'. '+(a===s?'It is back with '+nm(a)+'!':nm(a,1)+' has the ball!'),'అందింపులు లెక్కపెట్టు: '+walk(s,k,d,1)+'. '+(a===s?'బంతి మళ్ళీ '+nm(a)+' దగ్గరికే వచ్చింది!':'బంతి '+nm(a)+' దగ్గర ఉంది!')),
    dt:hgT(nm(a,1)+' has the ball',nm(a)+' దగ్గర బంతి')})}
  else if(ty==='round'){const o=hgPick([n,n-1,n+1],3);
   Q=Object.assign(base,{k:n,a:s,opts:o.map(v=>({l:String(v),ans:String(v)})),right:String(n),lan:[...Array(n).keys()].map(i=>seat(s+d*(i+1))),
    q:hgT('How many passes to get back to '+nm(s)+'?','బంతి మళ్ళీ '+nm(s)+' దగ్గరికి రావాలంటే ఎన్ని సార్లు?'),
    say:hgT(nm(s,1)+' has the ball. Every friend gets it once, the way the arrow goes. How many passes until it is back with '+nm(s)+'?',nm(s)+' దగ్గర బంతి ఉంది. బాణం చూపే వైపు ప్రతి స్నేహితుడికీ ఒక్కసారి వస్తుంది. ఎన్ని సార్లు అందిస్తే బంతి మళ్ళీ '+nm(s)+' దగ్గరికి వస్తుంది?'),
    why:hgT('There are '+n+' friends: '+walk(s,n,d,1)+'. '+n+' passes!','మొత్తం '+n+' మంది స్నేహితులు: '+walk(s,n,d,1)+'. '+n+' సార్లు!'),
    dt:hgT(n+' passes – back to '+nm(s),n+' సార్లు – మళ్ళీ '+nm(s)+' దగ్గరికి')})}
  else if(ty==='big'){const k=hgRnd(n+1,3*n+2),r=k%n,a=seat(s+d*k),opts=pick(a,[s+d*(k-1),s-d*k,s+d*(k+1)]);if(!opts)continue;
   const parts=[...Array(Math.floor(k/n)).fill(n)].concat(r?[r]:[]).join(' + ');
   Q=Object.assign(base,{k,a,opts,right:'s'+a,lan:[...Array(k).keys()].map(i=>seat(s+d*(i+1))),
    q:hgT('After '+k+' passes, who has the ball?',k+' సార్లు అందించాక బంతి ఎవరి దగ్గర?'),
    say:hgT(nm(s,1)+' has the ball. It goes round the ring '+way+'. After '+k+' passes, who has the ball?',nm(s)+' దగ్గర బంతి ఉంది. బంతి '+way+' తిరుగుతుంది. '+k+' సార్లు అందించాక బంతి ఎవరి దగ్గర ఉంటుంది?'),
    why:hgT('Every '+n+' passes the ball is back with '+nm(s)+'. '+k+' = '+parts+(r?', so only the last '+r+' '+(r===1?'pass counts':'passes count')+': '+walk(s,r,d,1)+'. '+nm(a,1)+' has it!':', so it is back with '+nm(s)+'!'),
     'ప్రతి '+n+' సార్లకు బంతి మళ్ళీ '+nm(s)+' దగ్గరికి వస్తుంది. '+k+' = '+parts+(r?', కాబట్టి చివరి '+hgPsTimes(r)+' మాత్రమే లెక్క: '+walk(s,r,d,1)+'. బంతి '+nm(a)+' దగ్గర ఉంది!':', కాబట్టి బంతి మళ్ళీ '+nm(s)+' దగ్గరికే వచ్చింది!')),
    dt:hgT(nm(a,1)+' has the ball',nm(a)+' దగ్గర బంతి')})}
  else if(ty==='skip'){const k=hgRnd(2,4),a=seat(s+2*d*k),opts=pick(a,[s+d*k,s+d*(2*k-1),s-2*d*k,s+2*d*(k+1)]);if(!opts||a===s)continue;
   Q=Object.assign(base,{k,a,opts,right:'s'+a,lan:[...Array(k).keys()].map(i=>seat(s+2*d*(i+1))),
    q:hgT('Skip one each time – who has it after '+k+' passes?','ఒకరిని దాటి – '+hgPsTimes(k)+' తర్వాత ఎవరి దగ్గర?'),
    say:hgT(nm(s,1)+' has the ball. Each friend throws it '+way+', skipping the next friend. After '+k+' passes, who has the ball?',nm(s)+' దగ్గర బంతి ఉంది. ప్రతి ఒక్కరూ పక్కనున్న స్నేహితుడిని దాటి, '+way+' విసురుతారు. '+hgPsTimes(k)+' విసిరాక బంతి ఎవరి దగ్గర ఉంటుంది?'),
    why:hgT('Skipping one means every pass jumps 2 places: '+walk(s,k,d,2)+'. '+nm(a,1)+' has it!','ఒకరిని దాటడం అంటే ప్రతిసారీ 2 స్థానాలు ముందుకు: '+walk(s,k,d,2)+'. బంతి '+nm(a)+' దగ్గర ఉంది!'),
    dt:hgT(nm(a,1)+' has the ball',nm(a)+' దగ్గర బంతి')})}
  else if(ty==='never'){const odd=[...Array(n).keys()].filter(i=>i%2).map(i=>seat(s+i)),even=[...Array(n).keys()].filter(i=>i&&!(i%2)).map(i=>seat(s+i)),a=hgPick(odd,1)[0];
   const ev=hgPick([s].concat(even),2);if(ev.length<2)continue;const opts=hgPick([a].concat(ev),3).map(opt);
   const gets=[...Array(n/2).keys()].map(i=>nm(s+2*d*i)).join(', ');
   Q=Object.assign(base,{k:n,a,opts,right:'s'+a,lan:[...Array(n).keys()].map(i=>seat(s+2*d*(i+1))),
    q:hgT('Skip one each time – who never gets the ball?','ఒకరిని దాటి విసిరితే – ఎవరికి బంతి ఎప్పటికీ రాదు?'),
    say:hgT(nm(s,1)+' has the ball. Each friend throws it '+way+', skipping the next friend. They play for a long time. Who never gets the ball?',nm(s)+' దగ్గర బంతి ఉంది. ప్రతి ఒక్కరూ పక్కనున్న స్నేహితుడిని దాటి, '+way+' విసురుతారు. చాలా సేపు ఆడతారు. ఎవరికి బంతి ఎప్పటికీ రాదు?'),
    why:hgT('With '+n+' friends, jumping 2 places goes '+gets+', and then back to '+nm(s)+' again. Only every second friend gets it – '+nm(a)+' never does!','మొత్తం '+n+' మంది, ప్రతిసారీ 2 స్థానాలు ముందుకు: '+gets+', తర్వాత మళ్ళీ '+nm(s)+'. రెండో ప్రతి స్నేహితుడికే వస్తుంది – '+dat(a)+' ఎప్పటికీ రాదు!'),
    dt:hgT(nm(a,1)+' never gets it',dat(a)+' బంతి రాదు')})}
  else{/* back: who started? */const k=hgRnd(2,n+2),f=seat(s+d*k),opts=pick(s,[f+d*k,s+d,s-d,f-d*(k-1)]);if(!opts||f===s)continue;
   const r=k%n||n,full=k>n;
   Q=Object.assign(base,{k,a:s,f,opts,right:'s'+s,lan:[...Array(k).keys()].map(i=>seat(s+d*(i+1))),
    q:hgT('Who had the ball at the start?','మొదట బంతి ఎవరి దగ్గర ఉంది?'),
    say:hgT('The ball was passed '+k+' times '+way+'. Now '+nm(f)+' has it. Who had the ball at the start?','బంతిని '+way+' '+k+' సార్లు అందించారు. ఇప్పుడు అది '+nm(f)+' దగ్గర ఉంది. మొదట బంతి ఎవరి దగ్గర ఉంది?'),
    why:(full?hgT(k+' = '+n+' + '+r+': '+n+' passes go all the way round, so count back just '+r+'. ',k+' = '+n+' + '+r+': '+n+' సార్లు పూర్తిగా ఒక చుట్టు, అందుకే వెనక్కి '+r+' మాత్రమే లెక్కపెట్టు. '):'')+
     hgT('Count back the other way from '+nm(f)+': '+walk(f,r,-d,1)+'. '+nm(s,1)+' started!',nm(f)+' నుంచి ఎదురు వైపు వెనక్కి లెక్కపెట్టు: '+walk(f,r,-d,1)+'. మొదట '+nm(s)+' దగ్గర ఉంది!'),
    dt:hgT(nm(s,1)+' started',nm(s)+' దగ్గర మొదలైంది')})}}
 if(!Q){HG.tm=setTimeout(hgPassQ,50);return}
 HG.items=hgPads(Q.opts,kid,0);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,psq:Q,wait:0};document.getElementById('hgQ').textContent='🏐 '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l.replace(/^\S+ /,'')).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgPassDraw(c,W,H,M){const q=HG.q;if(!q||!q.psq)return;const Q=q.psq,y0=H*.14,bh=H*.5,done=!!q.done,n=Q.n;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const cx=W/2,cy=y0+bh*.46,R=Math.min(W*.33,bh*.34),r=Math.min(R*.36,M*.075),P=i=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+R*Math.cos(a),cy+R*Math.sin(a),a]};
 /* the ring and the way the ball goes */
 c.strokeStyle='#ffffff55';c.lineWidth=M*.006;c.setLineDash([M*.014,M*.012]);c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();c.setLineDash([]);
 for(let i=0;i<n;i++){const a=-Math.PI/2+(i+.5)*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),t=a+Q.d*Math.PI/2,h=M*.022;
  c.fillStyle='#FFD54F';c.beginPath();c.moveTo(x+h*Math.cos(t),y+h*Math.sin(t));c.lineTo(x+h*Math.cos(t+2.4),y+h*Math.sin(t+2.4));c.lineTo(x+h*Math.cos(t-2.4),y+h*Math.sin(t-2.4));c.closePath();c.fill()}
 /* big curved arrow in the middle */
 const rr=R*.42,a0=Q.d>0?-2.2:-0.94,a1=a0+Q.d*4.2;c.strokeStyle='#FFD54F';c.lineWidth=M*.012;c.beginPath();c.arc(cx,cy,rr,Q.d>0?a0:a1,Q.d>0?a1:a0);c.stroke();
 {const x=cx+rr*Math.cos(a1),y=cy+rr*Math.sin(a1),t=a1+Q.d*Math.PI/2,h=M*.03;c.fillStyle='#FFD54F';c.beginPath();c.moveTo(x+h*Math.cos(t),y+h*Math.sin(t));c.lineTo(x+h*Math.cos(t+2.3),y+h*Math.sin(t+2.3));c.lineTo(x+h*Math.cos(t-2.3),y+h*Math.sin(t-2.3));c.closePath();c.fill()}
 if(Q.jump===2){/* a skip: one jump drawn from the first friend over the next one */const from=Q.ty==='never'||Q.ty==='skip'?Q.s:Q.s,[x1,y1]=P(from),[x2,y2]=P(from+2*Q.d),[xm,ym]=P(from+Q.d);
  const kx=cx+(xm-cx)*1.5,ky=cy+(ym-cy)*1.5;c.strokeStyle='#80DEEA';c.lineWidth=M*.008;c.setLineDash([M*.016,M*.01]);c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(kx,ky,x2,y2);c.stroke();c.setLineDash([])}
 const hold=done?(Q.ty==='never'||Q.ty==='round'?Q.s:Q.ty==='back'?Q.f:Q.a):Q.ty==='back'?Q.f:Q.s;
 for(let i=0;i<n;i++){const[x,y,a]=P(i),glow=done&&i===Q.a;
  c.fillStyle=Q.col[i];c.beginPath();c.arc(x,y,r,0,7);c.fill();c.lineWidth=M*.007;c.strokeStyle=glow?'#FFD54F':'#fff';c.stroke();
  if(glow){c.setLineDash([M*.02,M*.014]);c.lineWidth=M*.012;c.strokeStyle='#FFD54F';c.beginPath();c.arc(x,y,r*1.28,0,7);c.stroke();c.setLineDash([])}
  if(done&&Q.ty==='never'&&!Q.lan.includes(i)){c.fillStyle='#00000088';c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  c.font=`${Math.round(r*1.15)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#000';c.fillText(Q.A[i][0],x,y+r*.06);
  if(i===hold){const bx=x-(x-cx)/R*r*1.25,by=y-(y-cy)/R*r*1.25;c.font=`${Math.round(r*.7)}px system-ui,"Noto Color Emoji"`;c.fillText('🏐',bx,by)}
  if(done){/* the pass numbers that landed on this friend */let t;
   if(Q.ty==='never')t=Q.lan.includes(i)||i===Q.s?'✓':'✗';
   else if(Q.ty==='back'){const k=Q.lan.indexOf(i);t=i===Q.a?hgT('start','మొదలు'):''}
   else{const L=Q.lan.map((x,k)=>x===i?k+1:0).filter(Boolean);t=L.length>3?L.slice(0,1).join('·')+'…'+L[L.length-1]:L.join('·')}
   if(t){const ox=x+(x-cx)/R*r*1.55,oy=y+(y-cy)/R*r*1.55,fs=Math.max(11,r*.5);c.font=`900 ${Math.round(fs)}px system-ui,"Noto Sans Telugu"`;const w=c.measureText(t).width+fs*.7;
    c.fillStyle='#1F2A44dd';hgRR(c,ox-w/2,oy-fs*.75,w,fs*1.5,fs*.5);c.fill();c.fillStyle=t==='✗'?'#FF8A80':'#FFF59D';c.fillText(t,ox,oy+fs*.05)}}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='pass'?hgT('👆 Count each pass on your fingers','👆 ప్రతి అందింపునూ వేళ్ళ మీద లెక్కపెట్టు'):Q.ty==='round'?hgT('👆 Count the friends','👆 స్నేహితులను లెక్కపెట్టు')
  :Q.ty==='big'?hgT('🤔 '+n+' passes = one whole round','🤔 '+n+' సార్లు = ఒక పూర్తి చుట్టు'):Q.ty==='back'?hgT('↩️ Count back the other way','↩️ ఎదురు వైపు వెనక్కి లెక్కపెట్టు')
  :hgT('🦘 Each pass jumps over one friend','🦘 ప్రతిసారీ ఒకరిని దాటి వెళ్తుంది');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.042:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
