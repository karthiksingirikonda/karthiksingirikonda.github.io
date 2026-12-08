/* 🏠 Home Game "bulb" – loaded on demand by home.js (needs home/hg.js first). */
/* 💡 Light It Up!: a bulb lights only when the electricity can go all the way round – out of the battery, through the bulb and back. Stomp the answer.
   Ditya: three little circuits – which bulb lights up? (traps: a broken wire, a switch that is off, both wires on the same end of the battery),
   and a gap in the wire – which thing closes the gap? (only the metal one; traps: paper, cloth, wood, plastic, rubber, wax). The choices are read out.
   Yuvaan: a battery with switch 1 on its own wire and 2–3 bulbs side by side, each with its own switches.
   Which bulb lights up? (trap: a bulb with one switch on and one off), how many bulbs light up? (trap: switch 1 is off – then none),
   which switch turns off all the bulbs? (switch 1; trap: a bulb's own switch), and which switch must be turned on to light a bulb? (trap: an off switch on another bulb's path).
   Before the answer every bulb is dark; after it the lit bulbs glow and the path of the electricity shines.
   Safety is said at the start: play only with small batteries, never with plug points. */
const HG_BUC=[['#1E88E5','blue','నీలం'],['#EC407A','pink','గులాబీ'],['#43A047','green','ఆకుపచ్చ']];
/* things for the gap: [emoji, name, తెలుగు, metal?] */
const HG_BUM=[['🔑','key','తాళంచెవి',1],['🥄','steel spoon','స్టీల్ చెంచా',1],['🪙','coin','నాణెం',1],['📎','paper clip','పేపర్ క్లిప్',1]];
const HG_BUN=[['🧦','sock','సాక్స్',0],['🪵','wooden stick','చెక్క పుల్ల',0],['🎈','balloon','బెలూన్',0],['📄','paper','కాగితం',0],['🖍️','crayon','క్రేయాన్',0],['🥤','plastic straw','ప్లాస్టిక్ స్ట్రా',0]];
const hgBuCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* "switches 1 and 3" / "స్విచ్ 1, 3" */
const hgBuSwL=a=>hgT(a.length===1?'switch '+a[0]:'switches '+a.slice(0,-1).join(', ')+' and '+a[a.length-1],'స్విచ్ '+a.join(', '));
/* a battery with switch 1 on its own wire, and k bulbs side by side (A, B, C), each with 1–2 switches; on(s) = 1 for ON */
function hgBuMake(k,ms,st){let n=2;const br=[];for(let b=0;b<k;b++){const sw=[];for(let m=0;m<ms[b];m++)sw.push({n:n++,on:st(b,m)});br.push({b:'ABC'[b],sw})}return br}
const hgBuLit=(Q,b)=>Q.M&&b.sw.every(s=>s.on);
function hgBulbQ(){if(!HG)return;const kid=HG.kid,r=Math.random();let Q;HG.buN=(HG.buN||0)+1;
 if(kid){
  if(r<.5){const lit=hgRnd(0,2),fl=hgPick(['gap','off','same'],2),f=[0,1,2].map(i=>i===lit?'none':fl.shift()),cn=i=>hgT(HG_BUC[i][1],HG_BUC[i][2]),
    fw=i=>f[i]==='gap'?hgT('the '+HG_BUC[i][1]+' bulb has a broken wire',cn(i)+' బల్బు తీగ తెగిపోయింది'):f[i]==='off'?hgT('the '+HG_BUC[i][1]+' bulb\'s switch is off',cn(i)+' బల్బు స్విచ్ ఆఫ్‌లో ఉంది')
     :hgT('the '+HG_BUC[i][1]+' bulb has both wires on the same end of the battery',cn(i)+' బల్బు రెండు తీగలూ బ్యాటరీ ఒకే చివరకు వెళ్ళాయి'),o=[0,1,2].filter(i=>i!==lit);
   Q={ty:'loop',f,lit,right:'k'+lit,opts:[0,1,2].map(i=>({l:hgT(hgBuCap(HG_BUC[i][1])+' bulb',HG_BUC[i][2]+' బల్బు'),ans:'k'+i,c:HG_BUC[i][0]})),noShuf:1,
    q:hgT('Which bulb lights up?','ఏ బల్బు వెలుగుతుంది?'),
    say:hgT('Electricity needs a full circle to light a bulb: out of the battery, through the bulb and back. Which bulb lights up?','బల్బు వెలగాలంటే కరెంటుకు పూర్తి వలయం కావాలి: బ్యాటరీ నుంచి బయలుదేరి, బల్బు గుండా, మళ్ళీ బ్యాటరీకి. ఏ బల్బు వెలుగుతుంది?'),
    why:hgT('The '+HG_BUC[lit][1]+' bulb lights up – its wires make a full circle from the battery, through the bulb and back! '+hgBuCap(fw(o[0]))+', and '+fw(o[1])+'.',
     cn(lit)+' బల్బు వెలుగుతుంది – దాని తీగలు బ్యాటరీ నుంచి బల్బు గుండా మళ్ళీ బ్యాటరీకి పూర్తి వలయం చేస్తాయి! '+fw(o[0])+', '+fw(o[1])+'.'),
    dt:hgT('The '+HG_BUC[lit][1]+' bulb lights up',cn(lit)+' బల్బు వెలుగుతుంది')}}
  else{const m=hgPick(HG_BUM,1)[0],nn=hgPick(HG_BUN,2),it=hgPick([m].concat(nn),3),nm=x=>hgT(x[1],x[2]);
   Q={ty:'fill',it,m,right:'i'+HG_BUM.indexOf(m),opts:it.map((x,i)=>({l:hgT(hgBuCap(x[1]),x[2]),ans:x[3]?'i'+HG_BUM.indexOf(m):'n'+HG_BUN.indexOf(x),c:HG_BUC[i][0]})),noShuf:1,
    q:hgT('What can close the gap and light the bulb?','ఖాళీలో ఏది పెడితే బల్బు వెలుగుతుంది?'),
    say:hgT('There is a gap in the wire, so the bulb is dark. What can we put in the gap to light the bulb?','తీగలో ఖాళీ ఉంది, అందుకే బల్బు వెలగడం లేదు. ఖాళీలో ఏది పెడితే బల్బు వెలుగుతుంది?'),
    why:hgT('The '+m[1]+' is made of metal. Electricity can go through metal, so the circle is full and the bulb lights up! The '+nn[0][1]+' and the '+nn[1][1]+' stop the electricity.',
     m[2]+' లోహంతో చేసింది. కరెంటు లోహం గుండా వెళ్తుంది, అందుకే వలయం పూర్తయి బల్బు వెలుగుతుంది! '+nn[0][2]+', '+nn[1][2]+' కరెంటును ఆపేస్తాయి.'),
    dt:hgT('The '+m[1]+' – metal!',m[2]+' – లోహం!')}}}
 else{const t=r<.32?'which':r<.64?'count':'switch';
  if(t==='which'){const lit=hgRnd(0,2),ms=[0,1,2].map(()=>hgRnd(1,2)),off={};[0,1,2].forEach(b=>{if(b!==lit)off[b]=hgRnd(0,ms[b]-1)});
   /* the dark bulbs: one switch is surely off; with 2 switches, sometimes the other one is on (the trap) */
   const br=hgBuMake(3,ms,(b,m)=>b===lit?1:m===off[b]?0:Math.random()<.7?1:0),M=1,L=br[lit],path=[1].concat(L.sw.map(s=>s.n)),dark=br.filter((b,i)=>i!==lit);
   Q={ty:t,M,br,right:'b'+lit,opts:br.map((b,i)=>({l:hgT('Bulb '+b.b,'బల్బు '+b.b),ans:'b'+i})),noShuf:1,q:hgT('Which bulb lights up?','ఏ బల్బు వెలుగుతుంది?'),
    say:hgT('Look at every switch on each bulb\'s path. A switch with a gap is OFF. Which bulb lights up?','ప్రతి బల్బు దారిలోని ప్రతి స్విచ్ చూడు. ఖాళీ ఉన్న స్విచ్ ఆఫ్. ఏ బల్బు వెలుగుతుంది?'),
    why:hgT('Bulb '+L.b+' lights up – '+hgBuSwL(path)+' on its path '+(path.length===2?'are both':'are all')+' ON. '+dark.map(b=>'Bulb '+b.b+' has switch '+b.sw.find(s=>!s.on).n+' OFF').join(' and ')+'.',
     'బల్బు '+L.b+' వెలుగుతుంది – దాని దారిలోని '+hgBuSwL(path)+' '+(path.length===2?'రెండూ':'అన్నీ')+' ఆన్‌లో ఉన్నాయి. '+dark.map(b=>'బల్బు '+b.b+' దారిలో స్విచ్ '+b.sw.find(s=>!s.on).n+' ఆఫ్').join(', ')+'.'),
    dt:hgT('Bulb '+L.b+' lights up','బల్బు '+L.b+' వెలుగుతుంది')}}
  else if(t==='count'){const k=hgRnd(2,3),M=Math.random()<.25?0:1,br=hgBuMake(k,[0,1,2].slice(0,k).map(()=>hgRnd(1,2)),()=>Math.random()<.62?1:0),Q0={M},
    L=br.filter(b=>hgBuLit(Q0,b)),U=br.filter(b=>!hgBuLit(Q0,b)),n=L.length,ifOn=br.filter(b=>b.sw.every(s=>s.on)).length,o=[n];
   [ifOn,k,br.reduce((a,b)=>a+b.sw.filter(s=>s.on).length,0),n+1,n-1,n+2].forEach(v=>{if(o.length<3&&v>=0&&v<=k+1&&o.indexOf(v)<0)o.push(v)});
   const bl=a=>hgT((a.length===1?'Bulb ':'Bulbs ')+a.map(b=>b.b).join(' and '),'బల్బు '+a.map(b=>b.b).join(', ')),nb=v=>v+' '+hgT(v===1?'bulb':'bulbs',v===1?'బల్బు':'బల్బులు'),
    offs=U.filter(b=>b.sw.some(s=>!s.on)).map(b=>hgT('Bulb '+b.b+' has switch '+b.sw.find(s=>!s.on).n+' OFF','బల్బు '+b.b+' దారిలో స్విచ్ '+b.sw.find(s=>!s.on).n+' ఆఫ్'));
   let why;
   if(!M)why=hgT('Switch 1 is on the battery\'s own wire, and it is OFF – no bulb gets any electricity. 0 bulbs light!','స్విచ్ 1 బ్యాటరీ తీగ మీదే ఉంది, అది ఆఫ్‌లో ఉంది – ఏ బల్బుకూ కరెంటు అందదు. 0 బల్బులు వెలుగుతాయి!');
   else if(!n)why=hgT('Switch 1 is ON, but every bulb has an OFF switch on its path – 0 bulbs light.','స్విచ్ 1 ఆన్‌లో ఉంది, కానీ ప్రతి బల్బు దారిలో ఒక ఆఫ్ స్విచ్ ఉంది – 0 బల్బులు వెలుగుతాయి.');
   else why=hgT('Switch 1 is ON. '+bl(L)+(n===1?' has':' have')+' every switch ON – '+nb(n)+(n===1?' lights.':' light.'),'స్విచ్ 1 ఆన్‌లో ఉంది. '+bl(L)+(n===1?' దారిలో':' దారుల్లో')+' అన్ని స్విచ్‌లూ ఆన్ – '+nb(n)+(n===1?' వెలుగుతుంది.':' వెలుగుతాయి.'))+(offs.length?' '+hgT(offs.join(' and ')+'.',offs.join(', ')+'.'):'');
   Q={ty:t,M,br,right:String(n),opts:o.map(v=>({l:String(v),ans:String(v)})),q:hgT('How many bulbs light up?','ఎన్ని బల్బులు వెలుగుతాయి?'),
    say:hgT('Follow each bulb\'s path back to the battery. A switch with a gap is OFF. How many bulbs light up?','ప్రతి బల్బు దారిని బ్యాటరీ వరకు చూడు. ఖాళీ ఉన్న స్విచ్ ఆఫ్. ఎన్ని బల్బులు వెలుగుతాయి?'),why,
    dt:nb(n)+' '+hgT(n===1?'lights':'light',n===1?'వెలుగుతుంది':'వెలుగుతాయి')}}
  else if(Math.random()<.45){const k=hgRnd(2,3),br=hgBuMake(k,[0,1,2].slice(0,k).map(()=>hgRnd(1,2)),()=>1),M=1,all=[].concat(...br.map(b=>b.sw)),tr=hgPick(all,2),b0=br.find(b=>b.sw.indexOf(tr[0])>=0);
   Q={ty:'all',M,br,right:'1',opts:[{n:1}].concat(tr).sort((a,b)=>a.n-b.n).map(s=>({l:hgT('Switch '+s.n,'స్విచ్ '+s.n),ans:String(s.n)})),noShuf:1,
    q:hgT('Which switch turns off ALL the bulbs?','ఏ స్విచ్ ఆపితే అన్ని బల్బులూ ఆరిపోతాయి?'),
    say:hgT('Every switch is ON, so every bulb is lit. Which one switch turns off all the bulbs?','అన్ని స్విచ్‌లూ ఆన్‌లో ఉన్నాయి, అందుకే అన్ని బల్బులూ వెలుగుతున్నాయి. ఏ ఒక్క స్విచ్ ఆపితే అన్ని బల్బులూ ఆరిపోతాయి?'),
    why:hgT('Switch 1 is on the battery\'s own wire – the electricity for every bulb goes through it. Switch '+tr[0].n+' turns off only bulb '+b0.b+'.',
     'స్విచ్ 1 బ్యాటరీ తీగ మీదే ఉంది – ప్రతి బల్బుకీ కరెంటు దాని గుండానే వెళ్తుంది. స్విచ్ '+tr[0].n+' బల్బు '+b0.b+' ని మాత్రమే ఆపుతుంది.'),dt:hgT('Switch 1','స్విచ్ 1')}}
  else{let br,X,s,T,tb;for(let tries=0;tries<200;tries++){const ms=[0,1,2].map(()=>hgRnd(1,2));X=hgRnd(0,2);const xo=hgRnd(0,ms[X]-1);
    br=hgBuMake(3,ms,(b,m)=>b===X?(m===xo?0:1):Math.random()<.5?0:1);s=br[X].sw[xo];const offO=[].concat(...br.filter((b,i)=>i!==X).map(b=>b.sw.filter(x=>!x.on)));if(!offO.length)continue;
    T=hgPick(offO,1)[0];tb=br.find(b=>b.sw.indexOf(T)>=0);break}
   const third=br[X].sw.find(x=>x!==s)||{n:1},B=br[X].b,opt=[s,T,third].sort((a,b)=>a.n-b.n);
   Q={ty:'on',M:1,br,X,s,right:String(s.n),opts:opt.map(x=>({l:hgT('Switch '+x.n,'స్విచ్ '+x.n),ans:String(x.n)})),noShuf:1,
    q:hgT('Which switch must be turned ON to light bulb '+B+'?','బల్బు '+B+' వెలగాలంటే ఏ స్విచ్ ఆన్ చేయాలి?'),
    say:hgT('Bulb '+B+' is dark. Which switch must we turn on to light it?','బల్బు '+B+' వెలగడం లేదు. అది వెలగాలంటే ఏ స్విచ్ ఆన్ చేయాలి?'),
    why:hgT('Bulb '+B+'\'s path has switch '+s.n+' OFF – turn it ON and '+B+' lights! Switch '+T.n+' is on bulb '+tb.b+'\'s path, not '+B+'\'s.',
     'బల్బు '+B+' దారిలో స్విచ్ '+s.n+' ఆఫ్‌లో ఉంది – దాన్ని ఆన్ చేస్తే '+B+' వెలుగుతుంది! స్విచ్ '+T.n+' బల్బు '+tb.b+' దారిలో ఉంది, '+B+' దారిలో కాదు.'),dt:hgT('Switch '+s.n,'స్విచ్ '+s.n)}}}
 if(!Q.noShuf)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,5);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,buq:Q,wait:0};document.getElementById('hgQ').textContent='💡 '+Q.q;
 sayFree((HG.buN===1?hgT('Play only with small batteries – never with plug points! ','చిన్న బ్యాటరీలతోనే ఆడాలి – ప్లగ్ పాయింట్లతో ఎప్పుడూ వద్దు! '):'')+Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* drawing helpers: wire, a battery lying down (+ on the left), a picture bulb, a switch on a straight piece of wire */
function hgBuWire(c,pts,lw,col){c.strokeStyle=col||'#B0BEC5';c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
function hgBuBat(c,x,y,w,h){c.fillStyle='#37474F';hgRR(c,x-w/2,y-h/2,w,h,h*.25);c.fill();c.fillStyle='#FFB300';hgRR(c,x-w/2,y-h/2,w*.34,h,h*.25);c.fill();
 c.fillStyle='#90A4AE';c.fillRect(x-w/2-h*.22,y-h*.22,h*.22,h*.44);c.fillStyle='#fff';c.font=`900 ${Math.round(h*.7)}px system-ui`;c.fillText('+',x-w*.32,y+h*.04);c.fillText('−',x+w*.3,y+h*.04);
 return[[x-w/2-h*.22,y],[x+w/2,y]]}
function hgBuBulb(c,x,y,r,lit){if(lit){c.fillStyle='#FFF59D44';c.beginPath();c.arc(x,y,r*1.9,0,7);c.fill();c.strokeStyle='#FFEB3B';c.lineWidth=Math.max(2,r*.1);c.lineCap='round';
  for(let a=0;a<8;a++){const an=a*Math.PI/4;c.beginPath();c.moveTo(x+Math.cos(an)*r*1.3,y+Math.sin(an)*r*1.3);c.lineTo(x+Math.cos(an)*r*1.7,y+Math.sin(an)*r*1.7);c.stroke()}}
 c.fillStyle=lit?'#FFEB3B':'#ECEFF1';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='#78909C';c.lineWidth=Math.max(1.5,r*.08);c.stroke();
 c.fillStyle='#90A4AE';c.fillRect(x-r*.45,y+r*.82,r*.9,r*.5);c.strokeStyle=lit?'#E65100':'#90A4AE';c.lineWidth=Math.max(1.5,r*.09);c.beginPath();c.moveTo(x-r*.3,y+r*.8);c.lineTo(x-r*.3,y);c.lineTo(x-r*.15,y-r*.25);c.lineTo(x,y);c.lineTo(x+r*.15,y-r*.25);c.lineTo(x+r*.3,y);c.lineTo(x+r*.3,y+r*.8);c.stroke();
 return[[x-r*.3,y+r*1.32],[x+r*.3,y+r*1.32]]}
/* switch between a and b: wire to two contacts; ON = the lever joins them, OFF = the lever lifts away (a gap) */
function hgBuSw(c,a,b,on,lw,lab,col){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,p1=[a[0]+ux*L*.25,a[1]+uy*L*.25],p2=[a[0]+ux*L*.75,a[1]+uy*L*.75];
 hgBuWire(c,[a,p1],lw,col);hgBuWire(c,[p2,b],lw,col);const an=on?0:-.6,ca=Math.cos(an),sa=Math.sin(an),ex=[p1[0]+(ux*ca-uy*sa)*L*.5,p1[1]+(uy*ca+ux*sa)*L*.5];
 c.strokeStyle=on?'#66BB6A':'#EF5350';c.lineWidth=lw*1.3;c.lineCap='round';c.beginPath();c.moveTo(p1[0],p1[1]);c.lineTo(ex[0],ex[1]);c.stroke();
 [p1,p2].forEach(p=>{c.fillStyle='#ECEFF1';c.beginPath();c.arc(p[0],p[1],lw*1.1,0,7);c.fill()});
 if(lab){const r=Math.max(9,lw*2.6),lx=(p1[0]+p2[0])/2-uy*r*1.9,ly=(p1[1]+p2[1])/2+ux*r*1.9;c.fillStyle='#FFF8E1';c.beginPath();c.arc(lx,ly,r,0,7);c.fill();c.fillStyle='#1F2A44';c.font=`900 ${Math.round(r*1.2)}px system-ui`;c.fillText(lab,lx,ly+r*.06)}}
function hgBulbDraw(c,W,H,M){const q=HG.q;if(!q||!q.buq)return;const Q=q.buq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)},em=(e,x,y,s)=>{c.font=`900 ${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(e,x,y)},
  ring=(x,y,r)=>{c.setLineDash([M*.01,M*.007]);c.strokeStyle='#FF5252';c.lineWidth=Math.max(2,M*.005);c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.setLineDash([])};
 /* one picture circuit: bulb at the top, battery at the bottom, switch on the right wire; fault: none / gap / off / same / hole (the ? gap for the "fill" question) */
 const pic=(x,w,f,col,lit,fillE)=>{const r=Math.min(w*.19,bh*.1),by=y0+bh*.25,bt=y0+bh*.74,bw=w*.56,bhh=Math.min(bh*.11,w*.2),lw=Math.max(3,M*.009),xl=x-w*.36,xr=x+w*.36;
  if(col){c.strokeStyle=col;c.lineWidth=Math.max(2,M*.005);hgRR(c,x-w*.47,y0+bh*.06,w*.94,bh*.8,M*.02);c.stroke()}
  const bc=hgBuBulb(c,x,by,r,lit),bt2=hgBuBat(c,x,bt,bw,bhh),P=bt2[0],N=bt2[1],cy=bc[0][1]+bh*.03,wc=lit?'#FFEB3B':'#B0BEC5';
  /* left wire: bulb → + end */
  if(f==='gap'){const g1=cy+(bt-cy)*.42,g2=cy+(bt-cy)*.6;hgBuWire(c,[bc[0],[xl,cy],[xl,g1]],lw,wc);hgBuWire(c,[[xl,g2],[xl,bt],P],lw,wc);
   c.fillStyle='#FF8A65';[g1,g2].forEach(g=>{c.beginPath();c.arc(xl,g,lw*1.2,0,7);c.fill()});if(done)ring(xl,(g1+g2)/2,(g2-g1)*.9)}
  else if(f==='hole'){const g1=cy+(bt-cy)*.3,g2=cy+(bt-cy)*.72,hw=w*.2;hgBuWire(c,[bc[0],[xl,cy],[xl,g1]],lw,wc);hgBuWire(c,[[xl,g2],[xl,bt],P],lw,wc);
   if(fillE)em(fillE,xl,(g1+g2)/2,Math.min(hw,(g2-g1))*.8);else{c.setLineDash([M*.01,M*.008]);c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.004);c.strokeRect(xl-hw/2,g1+2,hw,g2-g1-4);c.setLineDash([]);txt('?',xl,(g1+g2)/2,Math.min(hw,g2-g1)*.6,hw,'#FFD54F')}}
  else hgBuWire(c,[bc[0],[xl,cy],[xl,bt],P],lw,wc);
  /* right wire: bulb → switch → − end (or, wrongly, round to the + end) */
  const s1=cy+(bt-cy)*.25,s2=cy+(bt-cy)*.62;hgBuWire(c,[bc[1],[xr,cy],[xr,s1]],lw,wc);hgBuSw(c,[xr,s2],[xr,s1],f!=='off',lw,'',wc);   // drawn from the bottom up, so an OFF lever lifts inwards
  if(f==='same'){const yy=bt+bhh*1.05;hgBuWire(c,[[xr,s2],[xr,yy],[P[0]+bhh*.5,yy],[P[0]+bhh*.5,P[1]+bhh*.5]],lw,wc);if(done)ring(P[0]+bhh*.2,P[1],bhh*1.1)}
  else hgBuWire(c,[[xr,s2],[xr,bt],N],lw,wc);
  if(f==='off'&&done)ring(xr,(s1+s2)/2,(s2-s1)*.75)};
 if(Q.ty==='loop'){const w=W*.88/3;for(let i=0;i<3;i++){const x=W/2+(i-1)*w;pic(x,w*.96,Q.f[i],HG_BUC[i][0],done&&i===Q.lit);txt(hgT(hgBuCap(HG_BUC[i][1]),HG_BUC[i][2]),x,y0+bh*.9,M*.036,w*.9,HG_BUC[i][0],800)}}
 else if(Q.ty==='fill'){pic(W*.34,W*.52,'hole',null,done,done?Q.m[0]:null);
  Q.it.forEach((x,i)=>{const yy=y0+bh*(.2+i*.24),xx=W*.78,s=Math.min(W*.12,bh*.14);c.strokeStyle=HG_BUC[i][0];c.lineWidth=Math.max(3,M*.007);c.beginPath();c.arc(xx,yy,s*.62,0,7);c.stroke();
   c.globalAlpha=done&&!x[3]?.35:1;em(x[0],xx,yy,s*.7);c.globalAlpha=1;txt(hgT(hgBuCap(x[1]),x[2]),xx,yy+s*.82,M*.03,W*.3,'#fff',800)})}
 else{/* the ladder: battery on the left; switch 1 on the top wire; each bulb on its own wire between the top and the bottom wire */
  const k=Q.br.length,yt=y0+bh*.12,yb=y0+bh*.86,xb=W*.13,xs=Q.br.map((b,i)=>W*(k===3?.38+i*.22:.45+i*.3)),xm=(xb+xs[0])/2,lw=Math.max(2,M*.006),sl=Math.min(W*.13,(yb-yt)*.16),
   rb=Math.min(W*.055,(yb-yt)*.085),G='#FFEB3B',
   /* after the answer the board shows what happens: the asked switch turned ON ("on"), or switch 1 turned OFF ("all") */
   sOn=s=>s.on||(done&&Q.ty==='on'&&s===Q.s),Mon=done&&Q.ty==='all'?0:Q.M,on=b=>Mon&&b.sw.every(sOn),lit=b=>done&&on(b),anyLit=done&&Q.br.some(on),far=anyLit?Math.max(...Q.br.map((b,i)=>on(b)?xs[i]:0)):0;
  /* battery standing up, + at the top */
  const bw=Math.min(W*.075,bh*.09),bH=(yb-yt)*.3,bcy=(yt+yb)/2;
  hgBuWire(c,[[xb,bcy-bH/2],[xb,yt],[xm-sl/2,yt]],lw,anyLit?G:null);hgBuSw(c,[xm-sl/2,yt],[xm+sl/2,yt],Mon,lw,'1',anyLit?G:null);
  hgBuWire(c,[[xm+sl/2,yt],[xs[k-1],yt]],lw);hgBuWire(c,[[xb,bcy+bH/2],[xb,yb],[xs[k-1],yb]],lw);if(anyLit){hgBuWire(c,[[xm+sl/2,yt],[far,yt]],lw,G);hgBuWire(c,[[xb,bcy+bH/2],[xb,yb],[far,yb]],lw,G)}
  c.fillStyle='#37474F';hgRR(c,xb-bw/2,bcy-bH/2,bw,bH,bw*.25);c.fill();c.fillStyle='#FFB300';hgRR(c,xb-bw/2,bcy-bH/2,bw,bH*.34,bw*.25);c.fill();c.fillStyle='#90A4AE';c.fillRect(xb-bw*.22,bcy-bH/2-bw*.22,bw*.44,bw*.22);
  c.fillStyle='#fff';c.font=`900 ${Math.round(bw*.7)}px system-ui`;c.fillText('+',xb,bcy-bH*.32);c.fillText('−',xb,bcy+bH*.3);
  Q.br.forEach((b,i)=>{const x=xs[i],m=b.sw.length,L=lit(b),col=L?G:null,sy=m===1?[yt+(yb-yt)*.24]:[yt+(yb-yt)*.14,yt+(yb-yt)*.4],bcY=yt+(yb-yt)*.74;let y=yt;
   b.sw.forEach((s,j)=>{const a=sy[j];hgBuWire(c,[[x,y],[x,a]],lw,col);hgBuSw(c,[x,a],[x,a+sl],sOn(s),lw,String(s.n),col);y=a+sl});
   hgBuWire(c,[[x,y],[x,bcY-rb]],lw,col);hgBuWire(c,[[x,bcY+rb],[x,yb]],lw,col);
   if(L){c.fillStyle='#FFF59D44';c.beginPath();c.arc(x,bcY,rb*1.9,0,7);c.fill()}
   c.fillStyle=L?G:'#ECEFF1';c.beginPath();c.arc(x,bcY,rb,0,7);c.fill();c.strokeStyle='#78909C';c.lineWidth=Math.max(1.5,rb*.1);c.stroke();
   c.strokeStyle=L?'#E65100':'#90A4AE';c.lineWidth=Math.max(1.5,rb*.1);c.beginPath();c.moveTo(x,bcY-rb);c.lineTo(x-rb*.35,bcY-rb*.1);c.lineTo(x+rb*.35,bcY+rb*.1);c.lineTo(x,bcY+rb);c.stroke();
   txt(b.b,x+rb*1.75,bcY,rb*1.2,rb*2,Q.ty==='on'&&i===Q.X?'#FFD54F':'#B3E5FC')})}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='loop'?hgT('👀 Look for a full circle','👀 పూర్తి వలయం ఎక్కడ ఉంది?'):Q.ty==='fill'?hgT('👀 Which one is made of metal?','👀 ఏది లోహంతో చేసింది?')
  :Q.ty==='which'?hgT('🤔 A switch with a gap is OFF','🤔 ఖాళీ ఉన్న స్విచ్ ఆఫ్'):hgT('🤔 Follow each bulb\'s path back to the battery','🤔 ప్రతి బల్బు దారిని బ్యాటరీ వరకు చూడు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.045:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
