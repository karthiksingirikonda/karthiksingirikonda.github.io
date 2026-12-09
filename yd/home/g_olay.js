/* 🏠 Home Game "olay" – loaded on demand by home.js (needs home/hg.js first). */
/* 🪟 See-through Cards: cards you can see through are laid one on top of the other – what do you see? Stomp the answer.
   Ditya (2 × 2 cards with pictures): put card 2 on card 1 – which picture? (traps: card 2's picture missing, card 2's picture in
   the wrong square), and card 1 + which card makes the big picture? (traps: a different picture, the right picture in the wrong square).
   Yuvaan (3 × 3 cards with marks: dot, /, \, –, |): stack two cards (traps: card 2 turned over, a mark missing, a mark moved – and
   / on \ makes X), turn card 2 over like a page first (traps: not turned, turned top to bottom), and which card was added to card 1?
   (traps: a mark missing, a mark moved, the card turned over). After the answer card 1's marks show yellow and card 2's blue. */
const HG_OLI=[['⭐','star','నక్షత్రం'],['🍎','apple','ఆపిల్'],['🐟','fish','చేప'],['🌸','flower','పువ్వు'],['🎈','balloon','బెలూన్'],['🐞','ladybird','అక్షింతల పురుగు'],['🚗','car','కారు'],['🌙','moon','చంద్రుడు']];
/* a Yuvaan card = 9 strings of marks: d dot · s / · b \ · h – · v | (sorted) ; a Ditya card = 4 cells, each an emoji or '' */
const hgOlNorm=c=>c.map(s=>s.split('').sort().join(''));
const hgOlU=(a,b)=>hgOlNorm(a.map((s,i)=>[...new Set((s+b[i]).split(''))].join('')));
const hgOlSw=s=>s.replace(/[sb]/g,m=>m==='s'?'b':'s');
const hgOlLR=a=>hgOlNorm(a.map((s,i)=>hgOlSw(a[Math.floor(i/3)*3+2-i%3])));
const hgOlUD=a=>hgOlNorm(a.map((s,i)=>hgOlSw(a[(2-Math.floor(i/3))*3+i%3])));
const hgOlEq=(a,b)=>a.join('|')===b.join('|');
function hgOlCard3(n){const c=['','','','','','','','',''];let k=0;while(k<n){const i=hgRnd(0,8),m='dsbhv'[hgRnd(0,4)];if(c[i].indexOf(m)>=0||(c[i].length&&(m==='d'||c[i]==='d')))continue;c[i]+=m;k++}return hgOlNorm(c)}
/* one stroke of card b taken out / moved to another cell (where it changes the picture) */
function hgOlDrop(a,b){const L=[];b.forEach((s,i)=>s.split('').forEach(m=>{if(a[i].indexOf(m)<0)L.push([i,m])}));if(!L.length)return null;const[i,m]=hgPick(L,1)[0],r=b.slice();r[i]=r[i].replace(m,'');return hgOlNorm(r)}
function hgOlMove(a,b){const L=[];b.forEach((s,i)=>s.split('').forEach(m=>{if(a[i].indexOf(m)<0)L.push([i,m])}));if(!L.length)return null;const[i,m]=hgPick(L,1)[0];
 const to=hgPick([0,1,2,3,4,5,6,7,8].filter(j=>j!==i&&!a[j]&&!b[j]),1)[0];if(to==null)return null;const r=b.slice();r[i]=r[i].replace(m,'');r[to]=m;return hgOlNorm(r)}
const hgOlA=w=>(/^[aeiou]/.test(w)?'an ':'a ')+w;
function hgOlayQ(){if(!HG)return;const kid=HG.kid,rr=Math.random(),L=['A','B','C'];let Q=null;
 for(let tries=0;tries<400&&!Q;tries++){
  if(kid){const it=hgPick(HG_OLI,3),cells=hgPick([0,1,2,3],4);
   if(rr<.55){/* stack: which picture? */const two=Math.random()<.4,c1=['','','',''],c2=['','','',''];c1[cells[0]]=it[0][0];if(two)c1[cells[1]]=it[1][0];const j=two?2:1;c2[cells[j]]=it[2][0];
    const R=c1.map((v,i)=>v||c2[i]),miss=c1.slice(),mov=c1.slice(),to=cells.filter(i=>!R[i])[0];mov[to]=it[2][0];
    const o=hgPick([{f:R,k:'r'},{f:miss,k:'m'},{f:mov,k:'w'}],3),li=k=>L[o.findIndex(x=>x.k===k)],ok=li('r');
    Q={ty:'add',c1,c2,o,R,right:ok,opts:L.map(l=>({l,ans:l})),
     q:hgT('Put card 2 on card 1. What do you see?','కార్డు 2ని కార్డు 1 మీద పెట్టు. ఏం కనిపిస్తుంది?'),
     say:hgT('These cards are see-through, like a window. Put card 2 on card 1. Which picture do you see? A, B or C?','ఈ కార్డులు కిటికీ అద్దంలా పారదర్శకం. కార్డు 2ని కార్డు 1 మీద పెట్టు. ఏ బొమ్మ కనిపిస్తుంది? A, B లేదా C?'),
     why:hgT(ok+'! You can see through the top card, so both pictures show, each in its own place. '+li('m')+' has the '+it[2][1]+' missing; in '+li('w')+' it is in the wrong place.',
      ok+'! పై కార్డులోంచి కింది కార్డు కనిపిస్తుంది, కాబట్టి బొమ్మలన్నీ తమ చోట్లోనే కనిపిస్తాయి. '+li('m')+'లో '+it[2][2]+' లేదు; '+li('w')+'లో అది తప్పు చోట ఉంది.'),dt:ok}}
   else{/* which card was added? */const c1=['','','',''],c2=['','','',''];c1[cells[0]]=it[0][0];c2[cells[1]]=it[1][0];const R=c1.map((v,i)=>v||c2[i]);
    const wr=['','','',''];wr[cells[1]]=it[2][0];const wp=['','','',''];wp[cells[2]]=it[1][0];
    const o=hgPick([{f:c2,k:'r'},{f:wr,k:'d'},{f:wp,k:'w'}],3),li=k=>L[o.findIndex(x=>x.k===k)],ok=li('r');
    Q={ty:'miss',c1,c2,o,R,right:ok,opts:L.map(l=>({l,ans:l})),
     q:hgT('Which card makes this picture?','ఏ కార్డు పెడితే ఈ బొమ్మ వస్తుంది?'),
     say:hgT('Card 1 and one more see-through card make the big picture. Which card is it? A, B or C?','కార్డు 1, ఇంకో పారదర్శక కార్డు కలిస్తే పెద్ద బొమ్మ వస్తుంది. ఆ కార్డు ఏది? A, B లేదా C?'),
     why:hgT(ok+'! It has the '+it[1][1]+' in the right place. '+li('d')+' has '+hgOlA(it[2][1])+' instead, and '+li('w')+' has the '+it[1][1]+' in the wrong place.',
      ok+'! దాంట్లో '+it[1][2]+' సరైన చోట ఉంది. '+li('d')+'లో '+it[2][2]+' ఉంది, '+li('w')+'లో '+it[1][2]+' తప్పు చోట ఉంది.'),dt:ok}}}
  else{
   if(rr<.36){/* stack two cards */const c1=hgOlCard3(3),c2=hgOlCard3(3),R=hgOlU(c1,c2);if(!c1.some((s,i)=>s&&c2[i]&&s!==c2[i]))continue;
    const T=[['f',hgOlU(c1,hgOlLR(c2))],['m',hgOlDrop(c1,c2)],['w',hgOlMove(c1,c2)]].filter(t=>t[1]).map(t=>[t[0],t[0]==='f'?t[1]:hgOlU(c1,t[1])]).filter(t=>!hgOlEq(t[1],R));
    const tr=[];T.forEach(t=>{if(tr.length<2&&tr.every(x=>!hgOlEq(x[1],t[1])))tr.push(t)});if(tr.length<2)continue;
    const o=hgPick([{f:R,k:'r'}].concat(tr.map(t=>({f:t[1],k:t[0]}))),3),li=k=>L[o.findIndex(x=>x.k===k)],ok=li('r');
    const nm={f:hgT('has card 2 turned over','లో కార్డు 2 తిరగబడి ఉంది'),m:hgT('misses a mark','లో ఒక గుర్తు లేదు'),w:hgT('has a mark in the wrong place','లో ఒక గుర్తు తప్పు చోట ఉంది')};
    const X=R.some(s=>s.indexOf('b')>=0&&s.indexOf('s')>=0)||R.some(s=>s.indexOf('h')>=0&&s.indexOf('v')>=0);
    Q={ty:'add',c1,c2,o,R,right:ok,opts:L.map(l=>({l,ans:l})),
     q:hgT('Put card 2 on card 1. What do you see?','కార్డు 2ని కార్డు 1 మీద పెట్టు. ఏం కనిపిస్తుంది?'),
     say:hgT('Both cards are see-through. Put card 2 exactly on top of card 1. Which picture do you see? A, B or C?','రెండు కార్డులూ పారదర్శకం. కార్డు 2ని సరిగ్గా కార్డు 1 మీద పెట్టు. ఏ బొమ్మ కనిపిస్తుంది? A, B లేదా C?'),
     why:hgT(ok+'! Every mark of both cards shows, in the same place'+(X?' – two lines that cross make an X or a +':'')+'. '+tr.map(t=>li(t[0])+' '+nm[t[0]]).join('; ')+'.',
      ok+'! రెండు కార్డుల గుర్తులన్నీ అవే చోట్లలో కనిపిస్తాయి'+(X?' – దాటే రెండు గీతలు X లేదా + అవుతాయి':'')+'. '+tr.map(t=>li(t[0])+nm[t[0]]).join('; ')+'.'),dt:ok}}
   else if(rr<.68){/* turn card 2 over first */const c1=hgOlCard3(3),c2=hgOlCard3(3),F=hgOlLR(c2);if(hgOlEq(F,c2)||hgOlEq(F,hgOlUD(c2)))continue;
    const R=hgOlU(c1,F),A=hgOlU(c1,c2),U=hgOlU(c1,hgOlUD(c2));if(hgOlEq(R,A)||hgOlEq(R,U)||hgOlEq(A,U))continue;
    const o=hgPick([{f:R,k:'r'},{f:A,k:'n'},{f:U,k:'u'}],3),li=k=>L[o.findIndex(x=>x.k===k)],ok=li('r');
    Q={ty:'flip',c1,c2,o,R,right:ok,opts:L.map(l=>({l,ans:l})),
     q:hgT('Turn card 2 over, then put it on card 1.','కార్డు 2ని తిరగేసి, కార్డు 1 మీద పెట్టు.'),
     say:hgT('Turn card 2 over like the page of a book, so left goes to right. Then put it on card 1. Which picture do you see? A, B or C?','కార్డు 2ని పుస్తకం పేజీలా తిరగేయి – ఎడమది కుడికి వెళ్తుంది. తర్వాత కార్డు 1 మీద పెట్టు. ఏ బొమ్మ కనిపిస్తుంది? A, B లేదా C?'),
     why:hgT(ok+'! Turning a card over like a page swaps left and right, and / becomes \\. '+li('n')+' forgot to turn it; '+li('u')+' turned it top to bottom.',
      ok+'! పేజీలా తిరగేస్తే ఎడమ-కుడి మారతాయి, / కాస్తా \\ అవుతుంది. '+li('n')+'లో తిరగేయలేదు; '+li('u')+'లో పై-కింద తిరగేశారు.'),dt:ok}}
   else{/* which card was added? */const c1=hgOlCard3(3),c2=hgOlCard3(3);if(c2.some((s,i)=>s&&c1[i]))continue;const R=hgOlU(c1,c2);
    const T=[['m',hgOlDrop(c1,c2)],['w',hgOlMove(c1,c2)],['f',hgOlLR(c2)]].filter(t=>t[1]&&!hgOlEq(hgOlU(c1,t[1]),R)&&!hgOlEq(t[1],c2));
    const tr=[];T.forEach(t=>{if(tr.length<2&&tr.every(x=>!hgOlEq(x[1],t[1])))tr.push(t)});if(tr.length<2)continue;
    const o=hgPick([{f:c2,k:'r'}].concat(tr.map(t=>({f:t[1],k:t[0]}))),3),li=k=>L[o.findIndex(x=>x.k===k)],ok=li('r');
    const nm={f:hgT('is turned over','తిరగబడి ఉంది'),m:hgT('leaves a mark out','లో ఒక గుర్తు తక్కువ'),w:hgT('puts a mark in the wrong place','లో ఒక గుర్తు తప్పు చోట ఉంది')};
    Q={ty:'miss',c1,c2,o,R,right:ok,opts:L.map(l=>({l,ans:l})),
     q:hgT('Which card makes this picture?','ఏ కార్డు పెడితే ఈ బొమ్మ వస్తుంది?'),
     say:hgT('Card 1 and one more see-through card make the big picture. Which card is it? A, B or C?','కార్డు 1, ఇంకో పారదర్శక కార్డు కలిస్తే పెద్ద బొమ్మ వస్తుంది. ఆ కార్డు ఏది? A, B లేదా C?'),
     why:hgT(ok+'! It adds exactly the marks card 1 is missing. '+tr.map(t=>li(t[0])+' '+nm[t[0]]).join('; ')+'.',
      ok+'! కార్డు 1లో లేని గుర్తులు సరిగ్గా దాంట్లోనే ఉన్నాయి. '+tr.map(t=>li(t[0])+(t[0]==='f'?' ':'')+nm[t[0]]).join('; ')+'.'),dt:ok}}}}
 if(!Q){HG.tm=setTimeout(hgOlayQ,50);return}
 HG.items=hgPads(Q.opts,kid,4);Q.kid=kid;HG.q={right:Q.right,why:Q.why,olq:Q,wait:0};document.getElementById('hgQ').textContent='🪟 '+Q.q;
 Q.read=Q.say;sayFree(Q.read,LLANG)}
/* one card at (x, y) centre, size s: cells = 4 emoji (Ditya) or 9 mark strings (Yuvaan); hl = colour per cell source (done state) */
function hgOlCard(c,x,y,s,cells,src,lw,edge){const n=cells.length===4?2:3,cs=s/n,x0=x-s/2,y0=y-s/2;
 c.fillStyle='#B3E5FC2a';hgRR(c,x0,y0,s,s,s*.08);c.fill();c.strokeStyle=edge||'#E1F5FEcc';c.lineWidth=lw;hgRR(c,x0,y0,s,s,s*.08);c.stroke();
 c.strokeStyle='#E1F5FE33';c.lineWidth=Math.max(1,lw*.5);for(let i=1;i<n;i++){c.beginPath();c.moveTo(x0+i*cs,y0);c.lineTo(x0+i*cs,y0+s);c.stroke();c.beginPath();c.moveTo(x0,y0+i*cs);c.lineTo(x0+s,y0+i*cs);c.stroke()}
 cells.forEach((v,i)=>{if(!v)return;const cx=x0+(i%n+.5)*cs,cy=y0+(Math.floor(i/n)+.5)*cs;
  if(n===2){c.font=`${Math.round(cs*.62)}px "Noto Color Emoji",system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText(v,cx,cy+cs*.03);return}
  const k=cs*.3;c.lineCap='round';v.split('').forEach(m=>{c.strokeStyle=c.fillStyle=src?src(i,m):'#fff';c.lineWidth=Math.max(2,cs*.09);c.beginPath();
   if(m==='d'){c.arc(cx,cy,cs*.13,0,7);c.fill();return}
   if(m==='s'){c.moveTo(cx-k,cy+k);c.lineTo(cx+k,cy-k)}else if(m==='b'){c.moveTo(cx-k,cy-k);c.lineTo(cx+k,cy+k)}else if(m==='h'){c.moveTo(cx-k,cy);c.lineTo(cx+k,cy)}else{c.moveTo(cx,cy-k);c.lineTo(cx,cy+k)}c.stroke()})})}
function hgOlayDraw(c,W,H,M){const q=HG.q;if(!q||!q.olq)return;const Q=q.olq,done=!!q.done,y0=H*.14,bh=H*.5,lw=Math.max(2,M*.005),L=['A','B','C'];
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();
 const lab=(t,x,y,fs,col,mw)=>{c.fillStyle=col||'#ffffffaa';hgFitF(c,t,fs,mw||W*.84,800);c.fillText(t,x,y)};
 const s1=Math.min(W*.23,bh*.3),ty=y0+bh*.25,xs=[W*.17,W*.5,W*.83],Y1='#FFD54F',B2='#80DEEA';
 /* colour of a mark: from card 1 (yellow) or card 2 (blue) – shown once answered */
 const src=Q.c1.length===9&&done?(i,m)=>Q.c1[i].indexOf(m)>=0?Y1:B2:null;
 const card2=Q.c2,one=(t,x)=>lab(t,x,ty-s1*.68,M*.03,'#ffffffcc',W*.3);
 hgOlCard(c,xs[0],ty,s1,Q.c1,src&&((i,m)=>Y1),lw);one(hgT('card 1','కార్డు 1'),xs[0]);lab('+',(xs[0]+xs[1])/2,ty,M*.06,'#fff');
 if(Q.ty==='miss'){if(done)hgOlCard(c,xs[1],ty,s1,Q.c2,src&&((i,m)=>B2),lw);else{c.setLineDash([6,5]);c.strokeStyle='#FFD54F';c.lineWidth=lw;hgRR(c,xs[1]-s1/2,ty-s1/2,s1,s1,s1*.08);c.stroke();c.setLineDash([]);lab('?',xs[1],ty,s1*.5,'#FFD54F')}
  one('?',xs[1]);lab('=',(xs[1]+xs[2])/2,ty,M*.06,'#fff');hgOlCard(c,xs[2],ty,s1,Q.R,src,lw)}
 else{hgOlCard(c,xs[1],ty,s1,card2,src&&((i,m)=>B2),lw);one(Q.ty==='flip'?hgT('card 2 ↔ turn over','కార్డు 2 ↔ తిరగేయి'):hgT('card 2','కార్డు 2'),xs[1]);lab('=',(xs[1]+xs[2])/2,ty,M*.06,'#fff');
  if(done)hgOlCard(c,xs[2],ty,s1,Q.R,src,lw);else{c.setLineDash([6,5]);c.strokeStyle='#FFD54F';c.lineWidth=lw;hgRR(c,xs[2]-s1/2,ty-s1/2,s1,s1,s1*.08);c.stroke();c.setLineDash([]);lab('?',xs[2],ty,s1*.5,'#FFD54F')}}
 const s2=Math.min(W*.25,bh*.34),oy=y0+bh*.7;Q.o.forEach((x,i)=>{const cx=xs[i],ok=L[i]===Q.right;c.globalAlpha=done&&!ok?.35:1;hgOlCard(c,cx,oy,s2,x.f,null,lw,done&&ok?'#B2FF59':null);
  c.fillStyle=done&&ok?'#B2FF59':'#fff';hgFitF(c,L[i],s2*.24,s2*.5,900);c.fillText(L[i],cx-s2*.4,oy-s2*.64);c.globalAlpha=1});
 if(done&&Q.c1.length===9)lab(hgT('yellow = card 1 · blue = card 2','పసుపు = కార్డు 1 · నీలం = కార్డు 2'),W/2,y0+bh*.97,M*.03,'#FFD54F')}
