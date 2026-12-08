/* 🏠 Home Game "who" – loaded on demand by home.js (needs home/hg.js first). */
/* 🧐 Who Has Which?: clues that say "has" or "does not have" – find who has what. Stomp the answer.
   Ditya: a toy hides in one of 3 or 4 coloured boxes – "it is not in the red box, not in the blue box" – which box? (trap: a box named in a clue),
   and 3 children with 3 pets – two children's pets are told – who has the last pet (or which pet does the last child have)? The choices are read out.
   Yuvaan: 3 children, 3 pets, each child one pet, all different. 2–3 clues, then "who has the …?" or "which pet does … have?".
   The choices are the answer, a tempting wrong one and "Can't tell" – sometimes the clues fit two ways and "Can't tell" is right.
   Before the answer the grid shows only what the clues say (✓ / ✗); after it the grid is filled the way the clues force it, and the "why" walks the steps. */
const HG_WHN=[['Anu','అను','👧'],['Ravi','రవి','👦'],['Sita','సీత','👧'],['Arjun','అర్జున్','👦'],['Meena','మీనా','👧'],['Kiran','కిరణ్','👦']];
const HG_WHP=[['🐶','dog','కుక్క'],['🐱','cat','పిల్లి'],['🐟','fish','చేప'],['🐰','rabbit','కుందేలు'],['🦜','parrot','చిలుక'],['🐢','turtle','తాబేలు']];
const HG_WHT=[['🧸','teddy','టెడ్డీ బొమ్మ'],['⚽','ball','బంతి'],['🚗','toy car','బొమ్మ కారు'],['🦆','rubber duck','రబ్బరు బాతు']];
const HG_WHB=[['#E53935','red','ఎరుపు'],['#1E88E5','blue','నీలం'],['#43A047','green','ఆకుపచ్చ'],['#FB8C00','orange','నారింజ'],['#8E24AA','purple','ఊదా']];
const hgWhCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* every way to give 3 pets to 3 children: p[i] = the pet of child i */
const HG_WHPERM=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function hgWhFits(cl,p){return cl.every(c=>c.pos?p[c.i]===c.j:p[c.i]!==c.j)}
/* what the asked fact can be: ask {k:'c',j} = who has pet j; {k:'p',i} = which pet child i has */
function hgWhVals(cl,ask){const s=new Set();HG_WHPERM.forEach(p=>{if(hgWhFits(cl,p))s.add(ask.k==='c'?p.indexOf(ask.j):p[ask.i])});return[...s]}
/* the grid way of thinking: mark the clues, then "only one box left in a row or a column → ✓" – the steps until the asked fact is found */
function hgWhSolve(cl,ask){const X=[[0,0,0],[0,0,0],[0,0,0]],steps=[],yes=(i,j)=>{X[i][j]=1;for(let k=0;k<3;k++){if(k!==j&&X[i][k]!==1)X[i][k]=-1;if(k!==i&&X[k][j]!==1)X[k][j]=-1}};
 cl.forEach(c=>{if(c.pos)yes(c.i,c.j);else X[c.i][c.j]=-1});
 const done=()=>ask.k==='c'?X.some(r=>r[ask.j]===1):X[ask.i].indexOf(1)>=0;
 for(let n=0;n<9&&!done();n++){let got=0;
  for(let i=0;i<3&&!got;i++){if(X[i].indexOf(1)>=0)continue;const left=[0,1,2].filter(j=>X[i][j]!==-1);if(left.length===1){yes(i,left[0]);steps.push({t:'r',i,j:left[0]});got=1}}
  for(let j=0;j<3&&!got;j++){if(X.some(r=>r[j]===1))continue;const left=[0,1,2].filter(i=>X[i][j]!==-1);if(left.length===1){yes(left[0],j);steps.push({t:'c',i:left[0],j});got=1}}
  if(!got)break}
 return{X,steps,ok:done()}}
function hgWhoQ(){if(!HG)return;const kid=HG.kid,r=Math.random();let Q;
 const nm=x=>hgT(x[0],x[1]),pn=x=>hgT(x[1],x[2]);
 if(kid){
  if(r<.5){const n=Math.random()<.3?4:3,bx=hgPick(HG_WHB,n),T=hgPick(HG_WHT,1)[0],at=hgRnd(0,n-1),not=hgPick([...Array(n).keys()].filter(i=>i!==at),n-1),
    tn=hgT(T[1],T[2]),bn=i=>hgT(bx[i][1],bx[i][2]),opt=[at].concat(hgPick(not,2)).sort((a,b)=>a-b),
    cl=not.map(i=>hgT('The '+T[1]+' is not in the '+bx[i][1]+' box.',tn+' '+bx[i][2]+' పెట్టెలో లేదు.'));
   Q={ty:'box',n,bx,T,at,not,right:'b'+at,opts:opt.map(i=>({l:hgT(hgWhCap(bx[i][1])+' box',bx[i][2]+' పెట్టె'),ans:'b'+i,c:bx[i][0]})),noShuf:1,
    q:hgT('Where is the '+T[1]+'?',tn+' ఏ పెట్టెలో ఉంది?'),
    say:hgT('The '+T[1]+' is hiding in one box. ',tn+' ఒక పెట్టెలో దాక్కుంది. ')+cl.join(' ')+' '+hgT('Where is the '+T[1]+'?',tn+' ఏ పెట్టెలో ఉంది?'),
    why:hgT(hgWhCap(not.map(i=>'not in the '+bx[i][1]+' box').join(', '))+' – so the '+T[1]+' is in the '+bx[at][1]+' box!',not.map(i=>bx[i][2]+' పెట్టెలో లేదు').join(', ')+' – అందుకే '+tn+' '+bx[at][2]+' పెట్టెలోనే ఉంది!'),
    dt:hgT('In the '+bx[at][1]+' box',bx[at][2]+' పెట్టెలో')}}
  else{const ch=hgPick(HG_WHN,3),pt=hgPick(HG_WHP,3),last=hgRnd(0,2),kn=hgPick([0,1,2].filter(i=>i!==last),2),askC=Math.random()<.5,pord=hgPick([0,1,2],3);
   /* child i has pet i */
   const cl=kn.map(i=>hgT(ch[i][0]+' has the '+pt[i][1]+'.',ch[i][1]+' దగ్గర '+pt[i][2]+' ఉంది.')),A=kn[0],B=kn[1];
   const q=askC?hgT('Who has the '+pt[last][1]+'?',pn(pt[last])+' ఎవరి దగ్గర ఉంది?'):hgT('Which pet does '+ch[last][0]+' have?',ch[last][1]+' దగ్గర ఏ జంతువు ఉంది?');
   Q={ty:'kids',ch,pt,last,kn,askC,pord,right:askC?'c'+last:'p'+last,opts:askC?[0,1,2].map(i=>({l:nm(ch[i]),ans:'c'+i})):pord.map(j=>({l:hgT(hgWhCap(pt[j][1]),pt[j][2]),ans:'p'+j})),noShuf:1,q,
    say:hgT('Every child has one pet. ','ప్రతి ఒక్కరి దగ్గర ఒక్కో జంతువు ఉంది. ')+cl.join(' ')+' '+q,
    why:hgT(ch[A][0]+' has the '+pt[A][1]+' and '+ch[B][0]+' has the '+pt[B][1]+', so '+(askC?'the '+pt[last][1]+' is with '+ch[last][0]:ch[last][0]+' has the '+pt[last][1])+'!',
     ch[A][1]+' దగ్గర '+pt[A][2]+', '+ch[B][1]+' దగ్గర '+pt[B][2]+' ఉన్నాయి – అందుకే '+(askC?pt[last][2]+' '+ch[last][1]+' దగ్గర ఉంది':ch[last][1]+' దగ్గర '+pt[last][2]+' ఉంది')+'!'),
    dt:hgT(ch[last][0]+' has the '+pt[last][1],ch[last][1]+' దగ్గర '+pt[last][2])}}}
 else{const ch=hgPick(HG_WHN,3),pt=hgPick(HG_WHP,3),t=r<.36?'neg':r<.7?'mix':'cant',CANT=hgT("Can't tell",'చెప్పలేం');
  const ctext=c=>c.pos?hgT(ch[c.i][0]+' has the '+pt[c.j][1]+'.',ch[c.i][1]+' దగ్గర '+pt[c.j][2]+' ఉంది.'):hgT(ch[c.i][0]+' does not have the '+pt[c.j][1]+'.',ch[c.i][1]+' దగ్గర '+pt[c.j][2]+' లేదు.');
  const stext=s=>{if(s.t==='r'){const o=[0,1,2].filter(j=>j!==s.j);return hgT(ch[s.i][0]+' does not have the '+pt[o[0]][1]+' or the '+pt[o[1]][1]+', so '+ch[s.i][0]+' has the '+pt[s.j][1]+'.',
     ch[s.i][1]+' దగ్గర '+pt[o[0]][2]+' లేదు, '+pt[o[1]][2]+' లేదు – అందుకే '+ch[s.i][1]+' దగ్గర '+pt[s.j][2]+' ఉంది.')}
   const o=[0,1,2].filter(i=>i!==s.i);return hgT('The '+pt[s.j][1]+' is not with '+ch[o[0]][0]+' or '+ch[o[1]][0]+', so it is with '+ch[s.i][0]+'.',
     pt[s.j][2]+' '+ch[o[0]][1]+' దగ్గర లేదు, '+ch[o[1]][1]+' దగ్గర లేదు – అందుకే '+ch[s.i][1]+' దగ్గర ఉంది.')};
  for(let tries=0;tries<400&&!Q;tries++){const p=hgPick(HG_WHPERM,1)[0],pos=[0,1,2].map(i=>({pos:1,i,j:p[i]})),neg=[];[0,1,2].forEach(i=>[0,1,2].forEach(j=>{if(j!==p[i])neg.push({pos:0,i,j})}));
   /* a "does not have" clue that only repeats what a "has" clue already says is left out */
   const P1=hgPick(pos,1)[0],newNeg=neg.filter(c=>c.i!==P1.i&&c.j!==P1.j);let cl;
   if(t==='neg')cl=hgPick(neg,hgRnd(2,3));else if(t==='mix')cl=hgPick([P1].concat(hgPick(newNeg,hgRnd(1,2))),3);
   else cl=Math.random()<.5?hgPick(neg,hgRnd(1,2)):hgPick([P1].concat(Math.random()<.5?[]:hgPick(newNeg,1)),2);
   const ask=Math.random()<.5?{k:'c',j:hgRnd(0,2)}:{k:'p',i:hgRnd(0,2)},vals=hgWhVals(cl,ask),S=hgWhSolve(cl,ask);
   if(cl.some(c=>c.pos&&(ask.k==='c'?c.j===ask.j:c.i===ask.i)))continue;   // a clue must not just say the answer
   if(t==='cant'){if(vals.length!==2)continue}
   else if(vals.length!==1||!S.ok||S.steps.length<(t==='neg'?2:1)||S.steps.length>2)continue;
   const who=v=>ask.k==='c'?nm(ch[v]):hgT(hgWhCap(pt[v][1]),pt[v][2]),key=v=>(ask.k==='c'?'c':'p')+v,
    q=ask.k==='c'?hgT('Who has the '+pt[ask.j][1]+'?',pt[ask.j][2]+' ఎవరి దగ్గర ఉంది?'):hgT('Which pet does '+ch[ask.i][0]+' have?',ch[ask.i][1]+' దగ్గర ఏ జంతువు ఉంది?');
   let opts,right,why,dt;
   if(t==='cant'){const v=hgPick(vals,2);opts=v.map(x=>({l:who(x),ans:key(x)})).concat([{l:CANT,ans:'x'}]);right='x';
    why=ask.k==='c'?hgT('The clues fit two ways: the '+pt[ask.j][1]+' could be with '+ch[v[0]][0]+' or with '+ch[v[1]][0]+'. So we can\'t tell!','క్లూలు రెండు విధాలుగా సరిపోతాయి: '+pt[ask.j][2]+' '+ch[v[0]][1]+' దగ్గర గానీ '+ch[v[1]][1]+' దగ్గర గానీ ఉండొచ్చు. అందుకే చెప్పలేం!')
     :hgT('The clues fit two ways: '+ch[ask.i][0]+' could have the '+pt[v[0]][1]+' or the '+pt[v[1]][1]+'. So we can\'t tell!','క్లూలు రెండు విధాలుగా సరిపోతాయి: '+ch[ask.i][1]+' దగ్గర '+pt[v[0]][2]+' గానీ '+pt[v[1]][2]+' గానీ ఉండొచ్చు. అందుకే చెప్పలేం!');
    dt=hgT("Can't tell – it fits two ways",'చెప్పలేం – రెండు విధాలుగా సరిపోతుంది')}
   else{const R=vals[0],others=[0,1,2].filter(x=>x!==R),direct=x=>cl.some(c=>!c.pos&&(ask.k==='c'?c.i===x&&c.j===ask.j:c.i===ask.i&&c.j===x)),soft=others.filter(x=>!direct(x)),
     tr=hgPick(soft.length?soft:others,1)[0];
    opts=hgPick([{l:who(R),ans:key(R)},{l:who(tr),ans:key(tr)}],2).concat([{l:CANT,ans:'x'}]);right=key(R);why=S.steps.map(stext).join(' ');
    dt=ask.k==='c'?hgT(ch[R][0]+' has the '+pt[ask.j][1],pt[ask.j][2]+' – '+ch[R][1]+' దగ్గర'):hgT(ch[ask.i][0]+' has the '+pt[R][1],ch[ask.i][1]+' దగ్గర '+pt[R][2])}
   Q={ty:t,ch,pt,cl,ask,vals,S,right,opts,noShuf:1,q,ctx:cl.map(ctext),
    say:hgT('Every child has one pet, and no two pets are the same. ','ప్రతి ఒక్కరి దగ్గర ఒక్కో జంతువు ఉంది, ఏ రెండూ ఒకటి కావు. ')+cl.map((c,i)=>hgT('Clue '+(i+1)+': ','క్లూ '+(i+1)+': ')+ctext(c)).join(' ')+' '+q,why,dt}}}
 if(!Q){HG.tm=setTimeout(hgWhoQ,50);return}
 if(!Q.noShuf)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,4);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,whq:Q,wait:0};document.getElementById('hgQ').textContent='🧐 '+Q.q;
 sayFree(Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
function hgWhoDraw(c,W,H,M){const q=HG.q;if(!q||!q.whq)return;const Q=q.whq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff12';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const em=(e,x,y,s)=>{c.font=`900 ${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(e,x,y)},
  txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)},
  /* ✗ / ✓ drawn as strokes, ? as text */
  mark=(m,x,y,s,a)=>{c.globalAlpha=a||1;c.lineCap='round';c.lineJoin='round';c.lineWidth=Math.max(2,s*.16);
   if(m==='x'){c.strokeStyle='#EF5350';c.beginPath();c.moveTo(x-s*.32,y-s*.32);c.lineTo(x+s*.32,y+s*.32);c.moveTo(x+s*.32,y-s*.32);c.lineTo(x-s*.32,y+s*.32);c.stroke()}
   else if(m==='v'){c.strokeStyle='#66BB6A';c.beginPath();c.moveTo(x-s*.34,y);c.lineTo(x-s*.08,y+s*.28);c.lineTo(x+s*.36,y-s*.3);c.stroke()}
   else txt('?',x,y,s*.8,s,'#FFD54F');c.globalAlpha=1};
 if(Q.ty==='box'){const n=Q.n,sp=W*.84/n,bw=Math.min(sp*.78,bh*.3),by=y0+bh*.64;
  /* clue cards: toy ✗ box */
  const cw=Math.min(W*.84/Q.not.length*.92,W*.3),chh=Math.min(bh*.2,cw*.62),cy=y0+bh*.2;
  Q.not.forEach((b,i)=>{const x=W/2+(i-(Q.not.length-1)/2)*(W*.84/Q.not.length);c.fillStyle='#FFFDF6';hgRR(c,x-cw/2,cy-chh/2,cw,chh,M*.02);c.fill();
   em(Q.T[0],x-cw*.3,cy,chh*.55);mark('x',x,cy,chh*.5);c.fillStyle=Q.bx[b][0];hgRR(c,x+cw*.18,cy-chh*.22,cw*.24,chh*.44,M*.008);c.fill()});
  for(let i=0;i<n;i++){const x=W/2+(i-(n-1)/2)*sp,col=Q.bx[i][0],open=done&&i===Q.at;
   c.fillStyle=col;c.fillRect(x-bw/2,by-bw*.32,bw,bw*.64);c.fillStyle='#00000033';c.fillRect(x-bw/2,by-bw*.32,bw,bw*.08);
   c.save();c.translate(x-bw*.55,by-bw*.32);if(open)c.rotate(-.5);c.fillStyle=col;c.fillRect(0,-bw*.14,bw*1.1,bw*.14);c.fillStyle='#ffffff55';c.fillRect(0,-bw*.14,bw*1.1,bw*.03);c.restore();
   if(open)em(Q.T[0],x,by-bw*.62,bw*.5);
   if(done&&i!==Q.at)mark('x',x,by,bw*.5);
   txt(hgT(hgWhCap(Q.bx[i][1]),Q.bx[i][2]),x,by+bw*.48,M*.038,sp*.92,'#fff',800)}}
 else if(Q.ty==='kids'){const sp=W*.84/3,s=Math.min(W*.13,bh*.15),py=y0+bh*.12,cy=y0+bh*.4,ny=y0+bh*.57,sy=y0+bh*.76;
  Q.pord.forEach((j,k)=>{const x=W/2+(k-1)*sp*.6;if(done&&j===Q.last){c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.006);c.beginPath();c.arc(x,py,s*.48,0,7);c.stroke()}em(Q.pt[j][0],x,py,s*.62)});
  for(let i=0;i<3;i++){const x=W/2+(i-1)*sp;em(Q.ch[i][2],x,cy,s);txt(hgT(Q.ch[i][0],Q.ch[i][1]),x,ny,M*.042,sp*.9,'#B3E5FC',800);
   c.strokeStyle='#ffffff55';c.lineWidth=Math.max(1,M*.003);c.beginPath();c.moveTo(x,ny+s*.22);c.lineTo(x,sy-s*.36);c.stroke();
   if(i!==Q.last)em(Q.pt[i][0],x,sy,s*.6);
   else if(done){c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.006);c.beginPath();c.arc(x,sy,s*.4,0,7);c.stroke();em(Q.pt[i][0],x,sy,s*.6)}
   else{c.setLineDash([M*.01,M*.008]);c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.004);c.beginPath();c.arc(x,sy,s*.36,0,7);c.stroke();c.setLineDash([]);mark('?',x,sy,s*.6)}}}
 else{const n=Q.cl.length,lh=bh*.3/n,gx=W*.08,gw=W*.84,nc=gw*.34,cw=(gw-nc)/3,gy=y0+bh*.36,rh=bh*.52/4,ms=Math.min(cw,rh)*.62;
  c.textAlign='left';Q.ctx.forEach((t,i)=>{c.fillStyle='#FFF8E1';hgLines(c,(i+1)+'. '+t,gx,y0+bh*.03+lh*(i+.5),gw,Math.min(lh*.62,M*.042),1)});c.textAlign='center';
  /* the grid: a row for each child, a column for each pet */
  c.fillStyle='#ffffff10';c.fillRect(gx,gy,gw,rh*4);c.strokeStyle='#ffffff44';c.lineWidth=1;
  for(let i=0;i<=4;i++){c.beginPath();c.moveTo(gx,gy+i*rh);c.lineTo(gx+gw,gy+i*rh);c.stroke()}
  [0,1,2,3].forEach(j=>{const x=gx+nc+j*cw;c.beginPath();c.moveTo(x,gy);c.lineTo(x,gy+rh*4);c.stroke()});
  for(let j=0;j<3;j++)em(Q.pt[j][0],gx+nc+(j+.5)*cw,gy+rh*.5,Math.min(cw,rh)*.6);
  for(let i=0;i<3;i++){const y=gy+(i+1.5)*rh;em(Q.ch[i][2],gx+nc*.16,y,rh*.55);c.textAlign='left';txt(hgT(Q.ch[i][0],Q.ch[i][1]),gx+nc*.32,y,M*.04,nc*.64,'#B3E5FC',800);c.textAlign='center'}
  /* the asked row / column */
  c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.005);c.setLineDash([M*.012,M*.008]);
  if(Q.ask.k==='c')c.strokeRect(gx+nc+Q.ask.j*cw+2,gy+2,cw-4,rh*4-4);else c.strokeRect(gx+2,gy+(Q.ask.i+1)*rh+2,gw-4,rh-4);c.setLineDash([]);
  const cx=j=>gx+nc+(j+.5)*cw,cy=i=>gy+(i+1.5)*rh,fromClue=(i,j)=>Q.cl.find(c=>c.i===i&&c.j===j);
  if(!done)Q.cl.forEach(cl=>mark(cl.pos?'v':'x',cx(cl.j),cy(cl.i),ms));
  else{for(let i=0;i<3;i++)for(let j=0;j<3;j++){const v=Q.S.X[i][j];if(v)mark(v>0?'v':'x',cx(j),cy(i),ms,fromClue(i,j)?1:.6)}
   if(Q.ty==='cant')Q.vals.forEach(v=>{const i=Q.ask.k==='c'?v:Q.ask.i,j=Q.ask.k==='c'?Q.ask.j:v;if(!Q.S.X[i][j])mark('?',cx(j),cy(i),ms)})}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='box'?hgT('👀 ✗ means "not in this box"','👀 ✗ అంటే "ఈ పెట్టెలో లేదు"'):Q.ty==='kids'?hgT('👀 Who is left? Which pet is left?','👀 ఎవరు మిగిలారు? ఏ జంతువు మిగిలింది?')
  :hgT('🤔 ✗ for "no" – one box left in a line gets ✓','🤔 "లేదు" కి ✗ – వరుసలో ఒక్క గడే మిగిలితే ✓');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.045:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
