/* 🏠 Home Game "xo" – loaded on demand by home.js (needs home/hg.js first). */
/* ❌ Three in a Row (noughts and crosses): Teddy plays the crosses and always goes first; you play the circles.
   Ditya: make three circles in a row (one square wins) and stop Teddy's two crosses (one square blocks). The choices are read out by colour.
   Yuvaan: you can win AND Teddy can win – what now? (win first – trap: blocking), the trap move that makes two threats at once so Teddy
   can block only one (traps: moves that make just one threat), and whose turn is it? (count the crosses and circles – Teddy went first,
   so equal means Teddy; or the game is already over). Positions come from real alternate moves; every answer is checked on the board.
   After the answer the new circle is placed and the winning, blocked or two threat lines are drawn. */
const HG_XL=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const HG_XLN=[['top row','పై అడ్డ వరుస'],['middle row','మధ్య అడ్డ వరుస'],['bottom row','కింది అడ్డ వరుస'],['left column','ఎడమ నిలువు వరుస'],['middle column','మధ్య నిలువు వరుస'],['right column','కుడి నిలువు వరుస'],['diagonal','ఏటవాలు వరుస'],['diagonal','ఏటవాలు వరుస']];
const hgXoLn=i=>hgT(HG_XLN[i][0],HG_XLN[i][1]);
const hgXoN=(n,o)=>o?hgT(n===1?'1 circle':n+' circles',n===1?'1 సున్నా':n+' సున్నాలు'):hgT(n===1?'1 cross':n+' crosses',n===1?'1 ఇంటూ':n+' ఇంటూలు');
/* squares that finish a line for p, and the lines they finish */
function hgXoWins(b,p){const w={};HG_XL.forEach((l,i)=>{const m=l.filter(c=>b[c]===p).length,e=l.filter(c=>!b[c]);if(m===2&&e.length===1)(w[e[0]]=w[e[0]]||[]).push(i)});return w}
function hgXoWon(b){for(let i=0;i<8;i++){const l=HG_XL[i];if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[1]]===b[l[2]])return{p:b[l[0]],i}}return null}
/* m moves played in turn, crosses first; null if someone already made three in a row */
function hgXoPlay(m){const b=Array(9).fill('');for(let k=0;k<m;k++){const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0);b[hgPick(e,1)[0]]=k%2?'O':'X';if(k<m-1&&hgXoWon(b))return null}return b}
function hgXoQ(){if(!HG)return;const kid=HG.kid,rr=Math.random(),tk=hgRnd(0,2);let Q=null;
 const K=['#E53935','#1E88E5','#43A047'];
 for(let tries=0;tries<600&&!Q;tries++){
  const ty=kid?(rr<.5?'win':'block'):rr<.36?'both':rr<.7?'fork':'turn';
  if(ty==='turn'){const kind=tk;let b,who,R,why,dt;
   if(kind<2){b=hgXoPlay(hgPick(kind===0?[2,4,6]:[3,5,7],1)[0]);if(!b||hgXoWon(b))continue}
   else{const full=Math.random()<.3;b=hgXoPlay(full?9:hgPick([5,6,7],1)[0]);if(!b)continue;const w=hgXoWon(b);if(full?w:!w)continue;who=w}
   const nx=b.filter(v=>v==='X').length,no=b.filter(v=>v==='O').length;
   if(kind===2){R='t2';if(who){const by=who.p==='X'?hgT('Teddy has','టెడ్డీకి'):hgT('You have','నీకు');
     why=hgT('Look at the '+hgXoLn(who.i)+': '+by+' three in a row already. The game is over!',hgXoLn(who.i)+' చూడు: '+by+' ఇప్పటికే మూడు వరుసగా వచ్చాయి. ఆట అయిపోయింది!');dt=hgT('Game over – '+hgXoLn(who.i),'ఆట అయిపోయింది – '+hgXoLn(who.i))}
    else{why=hgT('All 9 squares are full and nobody has three in a row – the game is over. It is a draw!','9 గడులూ నిండాయి, ఎవరికీ మూడు వరుసగా రాలేదు – ఆట అయిపోయింది. ఎవరూ గెలవలేదు!');dt=hgT('Board full – a draw','గడులు నిండాయి – ఎవరూ గెలవలేదు')}}
   else if(nx===no){R='t0';why=hgT('Count them: '+hgXoN(nx)+' and '+hgXoN(no,1)+' – the same. Teddy goes first, so when they are equal it is Teddy\'s turn again!','లెక్కపెట్టు: '+hgXoN(nx)+', '+hgXoN(no,1)+' – సమానం. టెడ్డీ ముందు ఆడతాడు, కాబట్టి సమానంగా ఉంటే మళ్ళీ టెడ్డీ వంతు!');dt=hgT(nx+' and '+no+' – Teddy\'s turn',nx+', '+no+' – టెడ్డీ వంతు')}
   else{R='t1';why=hgT('Count them: '+hgXoN(nx)+' and '+hgXoN(no,1)+'. Teddy has had one more turn than you, so now it is your turn!','లెక్కపెట్టు: '+hgXoN(nx)+', '+hgXoN(no,1)+'. టెడ్డీ నీకంటే ఒక్కసారి ఎక్కువ ఆడాడు, కాబట్టి ఇప్పుడు నీ వంతు!');dt=hgT(nx+' and '+no+' – your turn',nx+', '+no+' – నీ వంతు')}
   Q={ty,b,R,who,nx,no,opts:[{l:hgT('❌ Teddy','❌ టెడ్డీ'),ans:'t0'},{l:hgT('⭕ You','⭕ నువ్వు'),ans:'t1'},{l:hgT('Game over','ఆట అయిపోయింది'),ans:'t2'}],right:R,
    q:hgT('Teddy ❌ went first. Whose turn is it?','టెడ్డీ ❌ ముందు ఆడాడు. ఇప్పుడు ఎవరి వంతు?'),
    say:hgT('Teddy plays the crosses and always goes first. You play the circles. Whose turn is it now?','టెడ్డీ ఇంటూలు వేస్తాడు, ఎప్పుడూ ముందు ఆడతాడు. నువ్వు సున్నాలు వేస్తావు. ఇప్పుడు ఎవరి వంతు?'),why,dt};continue}
  const b=hgXoPlay(hgPick(kid?[3,5]:ty==='both'?[5]:[3,5],1)[0]);if(!b||hgXoWon(b))continue;
  const wo=hgXoWins(b,'O'),wx=hgXoWins(b,'X'),ko=Object.keys(wo).map(Number),kx=Object.keys(wx).map(Number),emp=b.map((v,i)=>v?-1:i).filter(i=>i>=0);
  let R,tr=[],why,dt,show;
  if(ty==='win'){if(ko.length!==1||kx.length)continue;R=ko[0];show=wo[R][0];
   why=hgT('Put your circle there – now the '+hgXoLn(show)+' has three circles. You win!','నీ సున్నాను అక్కడ పెట్టు – ఇప్పుడు '+hgXoLn(show)+'లో మూడు సున్నాలు. నువ్వే గెలిచావు!');dt=hgT('Three circles in a row!','మూడు సున్నాలు వరుసగా!')}
  else if(ty==='block'){if(kx.length!==1||ko.length)continue;R=kx[0];show=wx[R][0];
   why=hgT('Teddy has two crosses in the '+hgXoLn(show)+' and one gap. Put your circle in the gap – now he can\'t make three there!','టెడ్డీకి '+hgXoLn(show)+'లో రెండు ఇంటూలు, ఒక ఖాళీ ఉన్నాయి. ఆ ఖాళీలో నీ సున్నా పెట్టు – ఇక అక్కడ అతనికి మూడు రావు!');dt=hgT('Blocked!','అడ్డుకున్నావు!')}
  else if(ty==='both'){if(ko.length!==1||kx.length!==1||ko[0]===kx[0])continue;R=ko[0];tr=[kx[0]];show=wo[R][0];
   why=hgT('Win first! Your circle there finishes the '+hgXoLn(show)+' – three in a row, and the game ends before Teddy can play. Blocking is only for when you can\'t win.','ముందు గెలుపు! అక్కడ నీ సున్నా పెడితే '+hgXoLn(show)+' పూర్తవుతుంది – మూడు వరుసగా, టెడ్డీ ఆడకముందే ఆట అయిపోతుంది. గెలవలేనప్పుడే అడ్డుకోవాలి.');dt=hgT('Win first – '+hgXoLn(show),'ముందు గెలుపు – '+hgXoLn(show))}
  else{/* fork */if(ko.length||kx.length)continue;const th=c=>{const n=b.slice();n[c]='O';return hgXoWins(n,'O')};
   const fk=emp.filter(c=>Object.keys(th(c)).length>=2),one=emp.filter(c=>Object.keys(th(c)).length===1),zero=emp.filter(c=>!Object.keys(th(c)).length);
   if(!fk.length||one.length+zero.length<2)continue;R=hgPick(fk,1)[0];tr=one.length?[hgPick(one,1)[0]]:[];tr=tr.concat(hgPick(one.concat(zero).filter(c=>tr.indexOf(c)<0),2-tr.length));if(tr.length<2)continue;
   const t=th(R),ls=Object.values(t).map(a=>a[0]).slice(0,2);show=ls;
   why=hgT('A circle there makes two lines with two circles each – the '+hgXoLn(ls[0])+' and the '+hgXoLn(ls[1])+'. Teddy can block only one, so you win with the other!','అక్కడ సున్నా పెడితే రెండు వరుసల్లో రెండేసి సున్నాలు వస్తాయి – '+hgXoLn(ls[0])+', '+hgXoLn(ls[1])+'. టెడ్డీ ఒక్కదాన్నే అడ్డుకోగలడు, రెండోదానితో నువ్వు గెలుస్తావు!');dt=hgT('Two threats at once!','ఒకేసారి రెండు ఎత్తులు!')}
  if(ty==='win'||ty==='block'){const o=emp.filter(c=>c!==R);if(o.length<2)continue;tr=hgPick(o,2)}
  else if(ty==='both'){const o=emp.filter(c=>c!==R&&c!==tr[0]);if(!o.length)continue;tr.push(hgPick(o,1)[0])}
  const sel=hgPick([R].concat(tr),3),cn=k=>hgT(HG_CN[K[k]][0],HG_CN[K[k]][1]),Cn=k=>{const w=cn(k);return LLANG==='te'?w:w[0].toUpperCase()+w.slice(1)};
  Q={ty,b,R,show,sel,opts:sel.map((c,k)=>({l:kid?hgT(Cn(k)+' square',cn(k)+' గడి'):'ABC'[k],ans:'x'+c,c:K[k]})),right:'x'+R,why,dt,
   q:ty==='win'?hgT('Make three ⭕ in a row!','మూడు ⭕ వరుసగా పెట్టు!'):ty==='block'?hgT('Stop Teddy\'s three ❌!','టెడ్డీ మూడు ❌ని ఆపు!'):ty==='both'?hgT('Your turn – the best move?','నీ వంతు – ఏది మంచి ఎత్తు?'):hgT('Which move wins for sure?','ఏ ఎత్తుతో గెలుపు ఖాయం?'),
   say:ty==='win'?hgT('You play the circles. Where do you put your circle to make three in a row?','నువ్వు సున్నాలు వేస్తావు. మూడు వరుసగా రావాలంటే నీ సున్నాను ఎక్కడ పెట్టాలి?')
    :ty==='block'?hgT('Teddy plays the crosses. He has two in a row! Where do you put your circle to stop him?','టెడ్డీ ఇంటూలు వేస్తాడు. అతనికి రెండు వరుసగా ఉన్నాయి! అతన్ని ఆపడానికి నీ సున్నాను ఎక్కడ పెట్టాలి?')
    :ty==='both'?hgT('You play the circles and it is your turn. Teddy plays the crosses. Which is the best move: A, B or C?','నువ్వు సున్నాలు వేస్తావు, ఇప్పుడు నీ వంతు. టెడ్డీ ఇంటూలు వేస్తాడు. ఏది మంచి ఎత్తు: A, B లేదా C?')
    :hgT('You play the circles and it is your turn. Nobody can win right now. Which move makes sure you win next turn: A, B or C?','నువ్వు సున్నాలు వేస్తావు, ఇప్పుడు నీ వంతు. ఇప్పుడే ఎవరూ గెలవలేరు. ఏ ఎత్తు వేస్తే తర్వాతి వంతులో గెలుపు ఖాయం: A, B లేదా C?')}}
 if(!Q){HG.tm=setTimeout(hgXoQ,50);return}
 HG.items=hgPads(Q.opts,kid,0);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,xoq:Q,wait:0};document.getElementById('hgQ').textContent=Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgXoDraw(c,W,H,M){const q=HG.q;if(!q||!q.xoq)return;const Q=q.xoq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const g=Math.min(W*.66,bh*.76),cs=g/3,x0=W/2-g/2,yb=y0+bh*.06,C=i=>[x0+(i%3+.5)*cs,yb+(Math.floor(i/3)+.5)*cs];
 const b=Q.b.slice();if(done&&Q.ty!=='turn')b[Q.R]='O';
 /* candidate squares in their pad colours (gone once answered, except the answer) */
 if(Q.sel)Q.sel.forEach((cl,k)=>{if(done&&cl!==Q.R)return;const[x,y]=C(cl);c.fillStyle=Q.opts[k].c+(done?'66':'AA');hgRR(c,x-cs*.44,y-cs*.44,cs*.88,cs*.88,cs*.12);c.fill();
  if(!done&&!Q.kid){c.fillStyle='#fff';c.font=`900 ${Math.round(cs*.42)}px system-ui`;c.fillText('ABC'[k],x,y+cs*.03)}});
 c.strokeStyle='#ECEFF1';c.lineWidth=Math.max(3,cs*.06);c.lineCap='round';
 for(let i=1;i<3;i++){c.beginPath();c.moveTo(x0+i*cs,yb+cs*.06);c.lineTo(x0+i*cs,yb+g-cs*.06);c.stroke();c.beginPath();c.moveTo(x0+cs*.06,yb+i*cs);c.lineTo(x0+g-cs*.06,yb+i*cs);c.stroke()}
 for(let i=0;i<9;i++){const[x,y]=C(i),r=cs*.28;if(b[i]==='X'){c.strokeStyle='#FF5252';c.lineWidth=cs*.1;c.beginPath();c.moveTo(x-r,y-r);c.lineTo(x+r,y+r);c.moveTo(x+r,y-r);c.lineTo(x-r,y+r);c.stroke()}
  else if(b[i]==='O'){const nw=done&&i===Q.R&&Q.ty!=='turn';c.strokeStyle=nw?'#FFD54F':'#40C4FF';c.lineWidth=cs*.1;c.beginPath();c.arc(x,y,r,0,7);c.stroke()}}
 /* lines after the answer: the win, the blocked line, the two threats, or the line that already won */
 const L=done?(Q.ty==='turn'?(Q.who?[Q.who.i]:[]):[].concat(Q.show)):[];
 L.forEach((li,k)=>{const l=HG_XL[li],[a,e]=[C(l[0]),C(l[2])],dx=(e[0]-a[0])*.12,dy=(e[1]-a[1])*.12;c.strokeStyle=Q.ty==='block'?'#FF8A80':'#FFD54F';c.lineWidth=cs*.07;
  if(Q.ty==='fork'||Q.ty==='block')c.setLineDash([cs*.16,cs*.12]);c.beginPath();c.moveTo(a[0]-dx,a[1]-dy);c.lineTo(e[0]+dx,e[1]+dy);c.stroke();c.setLineDash([])});
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='win'?hgT('👀 Look for two ⭕ in a line','👀 ఒకే వరుసలో రెండు ⭕ వెతుకు'):Q.ty==='block'?hgT('👀 Look for two ❌ in a line','👀 ఒకే వరుసలో రెండు ❌ వెతుకు')
  :Q.ty==='both'?hgT('🤔 Can you win right now?','🤔 ఇప్పుడే గెలవగలవా?'):Q.ty==='fork'?hgT('🤔 Make two threats at once!','🤔 ఒకేసారి రెండు ఎత్తులు వేయి!'):hgT('🔢 Count the ❌ and the ⭕','🔢 ❌, ⭕ లెక్కపెట్టు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.042:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
