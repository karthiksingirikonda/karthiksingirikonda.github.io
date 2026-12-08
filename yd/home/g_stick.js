/* 🏠 Home Game "stick" – loaded on demand by home.js (needs home/hg.js first). */
/* 🥢 Stick Puzzles: numbers made of sticks, like the numbers on a lift or a microwave (7 sticks make an 8). Stomp the answer.
   Ditya: which number do the sticks make (look-alikes 6 / 8 / 9), take away the red stick – which number is left?,
   put one more stick on the dashed line – which number do you get? (choices are read out).
   Yuvaan: move ONE stick to make the sum right (traps: other true sums that need two moves), and
   "move one stick inside this number – which new number?" (trap: numbers that need a stick added or taken away – moving keeps the count).
   After the answer the sticks change on the board: the moved stick glows. */
const HG_SKD=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];   // segments a top, b top-right, c bottom-right, d bottom, e bottom-left, f top-left, g middle
const hgSkN=s=>HG_SKD.indexOf(s.split('').sort().join(''));   // segment set → digit (or -1)
const hgSkS=(s,add,rem)=>s.split('').filter(x=>x!==rem).concat(add?[add]:[]).sort().join('');
/* one-stick changes inside a digit: take away (−1 stick), add (+1), move (same count) */
function hgSkOne(d){const s=HG_SKD[d],t=[],a=[],m=[];for(const x of s){const r=hgSkN(hgSkS(s,'',x));if(r>=0)t.push([r,x])}
 for(const y of 'abcdefg')if(s.indexOf(y)<0){const r=hgSkN(hgSkS(s,y));if(r>=0)a.push([r,y])}
 for(const x of s)for(const y of 'abcdefg')if(s.indexOf(y)<0){const r=hgSkN(hgSkS(s,y,x));if(r>=0&&r!==d&&!m.some(z=>z[0]===r))m.push([r,x,y])}return{t,a,m}}
const hgSkCnt=d=>HG_SKD[d].length;
/* an equation [a, op, b, c] (= is fixed): op '+' is sticks h+v, '−' is h. All the ways to move exactly one stick. */
const hgSkEl=E=>[HG_SKD[E[0]],E[1]==='+'?'hv':'h',HG_SKD[E[2]],HG_SKD[E[3]]];
function hgSkVal(el){const v=el.map((s,i)=>i===1?(s==='hv'?'+':s==='h'?'−':null):hgSkN(s));return v.some(x=>x===null||x===-1)?null:v}
const hgSkTrue=E=>(E[1]==='+'?E[0]+E[2]:E[0]-E[2])===E[3],hgSkStr=E=>E[0]+' '+E[1]+' '+E[2]+' = '+E[3];
function hgSkMoves(E){const el=hgSkEl(E),out=[];
 el.forEach((s,i)=>{for(const x of s){const el2=el.slice();el2[i]=s.split('').filter(z=>z!==x).join('');
  el2.forEach((s2,j)=>{const pool=j===1?'hv':'abcdefg';for(const y of pool)if(s2.indexOf(y)<0&&!(i===j&&y===x)){const el3=el2.slice();el3[j]=(s2+y).split('').sort().join('');const v=hgSkVal(el3);if(v)out.push({E:v,i,x,j,y})}})}});return out}
const HG_SKOP={'+':['plus sign','కూడిక గుర్తు'],'−':['minus sign','తీసివేత గుర్తు']};
function hgStickQ(){if(!HG)return;const kid=HG.kid;let Q;const r=Math.random();
 if(kid){
  if(r<.3){/* which number is this? look-alikes */
   const d=hgPick([0,2,3,5,6,8,9,4,7],1)[0],near=[0,1,2,3,4,5,6,7,8,9].filter(x=>x!==d).sort((p,q)=>hgSkDiff(d,p)-hgSkDiff(d,q)),o=[d].concat(hgPick(near.slice(0,4),2));
   Q={ty:'read',G:[{d}],right:String(d),opts:o.map(x=>({l:String(x),ans:String(x)})),q:hgT('Which number do the sticks make?','పుల్లలతో ఏ అంకె చేశారు?'),
    say:hgT('Look at the sticks. Which number is it?','పుల్లలను చూడు. ఇది ఏ అంకె?'),
    why:hgT('These '+hgSkCnt(d)+' sticks make the number '+d+'!','ఈ '+hgSkCnt(d)+' పుల్లలు '+d+' అంకెను చేస్తాయి!')}}
  else if(r<.65){/* take away the red stick */
   const ds=[0,1,2,3,4,5,6,7,8,9].filter(x=>hgSkOne(x).t.length),d=ds[hgRnd(0,ds.length-1)],T=hgSkOne(d).t,[y,x]=T[hgRnd(0,T.length-1)],o=[y,d].concat(hgPick([0,1,2,3,4,5,6,7,8,9].filter(z=>z!==y&&z!==d),1));
   Q={ty:'take',G:[{d,rem:x}],after:[{d:y,gone:x}],right:String(y),opts:o.map(z=>({l:String(z),ans:String(z)})),q:hgT('Take away the 🔴 red stick. Which number is left?','🔴 ఎర్ర పుల్ల తీసేయి. ఏ అంకె మిగులుతుంది?'),
    say:hgT('Take away the red stick. Which number is left?','ఎర్ర పుల్ల తీసేయి. ఏ అంకె మిగులుతుంది?'),
    why:hgT('Take away that stick and the '+d+' becomes '+y+'!','ఆ పుల్ల తీసేస్తే '+d+' కాస్తా '+y+' అవుతుంది!')}}
  else{/* add a stick on the dashed line */
   const ds=[0,1,2,3,4,5,6,7,8,9].filter(x=>hgSkOne(x).a.length),d=ds[hgRnd(0,ds.length-1)],A=hgSkOne(d).a,[y,x]=A[hgRnd(0,A.length-1)],o=[y,d].concat(hgPick([0,1,2,3,4,5,6,7,8,9].filter(z=>z!==y&&z!==d),1));
   Q={ty:'add',G:[{d,dash:x}],after:[{d:y,glow:x}],right:String(y),opts:o.map(z=>({l:String(z),ans:String(z)})),q:hgT('Put one stick on the dashed line. Which number?','గీతల దగ్గర ఒక పుల్ల పెట్టు. ఏ అంకె వస్తుంది?'),
    say:hgT('Put one more stick on the dashed line. Which number do you get?','గీతల దగ్గర ఇంకో పుల్ల పెట్టు. ఏ అంకె వస్తుంది?'),
    why:hgT('Put one more stick there and the '+d+' becomes '+y+'!','అక్కడ ఇంకో పుల్ల పెడితే '+d+' కాస్తా '+y+' అవుతుంది!')}}}
 else if(r<.58){/* move ONE stick to make the sum right – exactly one true answer, traps are true sums that need more moves */
  let F,T,mv,traps;
  for(let t=0;t<400;t++){const op=Math.random()<.5?'+':'−',a=hgRnd(0,9),b=hgRnd(0,9),c=op==='+'?a+b:a-b;if(c<0||c>9)continue;const T0=[a,op,b,c];
   const back=hgSkMoves(T0).filter(m=>!hgSkTrue(m.E));if(!back.length)continue;const F0=back[hgRnd(0,back.length-1)].E,fw=hgSkMoves(F0),good=fw.filter(m=>hgSkTrue(m.E)),gs=new Set(good.map(m=>hgSkStr(m.E)));
   if(gs.size!==1||!gs.has(hgSkStr(T0)))continue;
   /* traps: true sums that look close (one number changed from the shown sum) but need more than one stick move */
   const one=new Set(fw.map(m=>hgSkStr(m.E))),cand=[];
   for(let i=0;i<4;i++){if(i===1)continue;for(let v=0;v<10;v++){const X=F0.slice();X[i]=v;if(hgSkTrue(X)&&hgSkStr(X)!==hgSkStr(T0)&&!one.has(hgSkStr(X)))cand.push(X)}}
   {const X=F0.slice();X[1]=X[1]==='+'?'−':'+';if(hgSkTrue(X)&&!one.has(hgSkStr(X))&&hgSkStr(X)!==hgSkStr(T0))cand.push(X)}
   const uq=[...new Map(cand.map(X=>[hgSkStr(X),X])).values()];if(uq.length<2)continue;
   F=F0;T=T0;mv=good[0];traps=hgPick(uq,2);break}
  if(!F){F=[6,'+',3,5];T=[6,'−',3,3];mv=hgSkMoves(F).find(m=>hgSkStr(m.E)==='6 − 3 = 3');traps=[[2,'+',3,5],[6,'−',1,5]]}
  const nm=(k,E)=>k===1?hgT(HG_SKOP[E[1]][0],HG_SKOP[E[1]][1]):String(E[k]),nmT=(k)=>k===1?hgT(HG_SKOP[T[1]][0],HG_SKOP[T[1]][1]):String(T[k]);
  const why=mv.i===mv.j?hgT('Move one stick inside the '+nm(mv.i,F)+' – it becomes '+nmT(mv.i)+'. Now '+hgSkStr(T)+' is right!',nm(mv.i,F)+' లోపలే ఒక పుల్ల కదుపు – అది '+nmT(mv.i)+' అవుతుంది. ఇప్పుడు '+hgSkStr(T)+' సరైనది!')
   :hgT('Take one stick from the '+nm(mv.i,F)+' – it becomes '+nmT(mv.i)+'. Put it on the '+nm(mv.j,F)+' – it becomes '+nmT(mv.j)+'. Now '+hgSkStr(T)+' is right! '+hgSkStr(traps[0])+' is right too, but it needs more than one move.',
    nm(mv.i,F)+' నుంచి ఒక పుల్ల తీయి – అది '+nmT(mv.i)+' అవుతుంది. దాన్ని '+nm(mv.j,F)+' మీద పెట్టు – అది '+nmT(mv.j)+' అవుతుంది. ఇప్పుడు '+hgSkStr(T)+' సరైనది! '+hgSkStr(traps[0])+' కూడా సరైనదే, కానీ దానికి ఒకటి కంటే ఎక్కువ పుల్లలు కదపాలి.');
  Q={ty:'eq',F,T,mv,right:hgSkStr(T),opts:[T].concat(traps).map(X=>({l:hgSkStr(X),ans:hgSkStr(X)})),q:hgT('Move ONE stick to make the sum right!','ఒక్క పుల్లే కదిపి లెక్క సరిచేయి!'),
   say:hgT('This sum is wrong. Move just one stick to make it right. Which sum do you get?','ఈ లెక్క తప్పు. ఒక్క పుల్లే కదిపి దాన్ని సరిచేయి. ఏ లెక్క వస్తుంది?'),why}}
 else{/* move one stick inside a number – the count of sticks stays the same */
  const ds=[0,1,2,3,4,5,6,7,8,9].filter(x=>hgSkOne(x).m.length),d=ds[hgRnd(0,ds.length-1)],O=hgSkOne(d),[y,x,z]=O.m[hgRnd(0,O.m.length-1)];
  const bad=[...O.t.map(v=>v[0]),...O.a.map(v=>v[0])].filter((v,i,a)=>a.indexOf(v)===i&&!O.m.some(m=>m[0]===v)&&v!==d),tr=hgPick(bad,2);
  while(tr.length<2){const v=hgRnd(0,9);if(v!==d&&v!==y&&!O.m.some(m=>m[0]===v)&&tr.indexOf(v)<0)tr.push(v)}
  const n=hgSkCnt(d),t0=tr[0],tw=hgSkCnt(t0)>n?hgT(t0+' needs '+hgSkCnt(t0)+' sticks – that is adding one, not moving!',t0+' కి '+hgSkCnt(t0)+' పుల్లలు కావాలి – అది కలపడం, కదపడం కాదు!')
   :hgSkCnt(t0)<n?hgT(t0+' has only '+hgSkCnt(t0)+' sticks – that is taking one away, not moving!',t0+' లో '+hgSkCnt(t0)+' పుల్లలే – అది తీసేయడం, కదపడం కాదు!'):hgT(t0+' needs more than one move.',t0+' కి ఒకటి కంటే ఎక్కువ పుల్లలు కదపాలి.');
  Q={ty:'move',G:[{d}],after:[{d:y,gone:x,glow:z}],right:String(y),opts:[y].concat(tr).map(v=>({l:String(v),ans:String(v)})),q:hgT('Move ONE stick inside the '+d+'. Which new number?','ఒక్క పుల్లే కదిపితే '+d+' ఏ కొత్త అంకె అవుతుంది?'),
   say:hgT('Move just one stick inside this '+d+'. Which new number can you make?','ఈ '+d+' లోపల ఒక్క పుల్లే కదుపు. ఏ కొత్త అంకె చేయగలవు?'),
   why:hgT(d+' has '+n+' sticks. Moving one keeps '+n+' sticks: the '+d+' becomes '+y+'. ',d+' లో '+n+' పుల్లలు. ఒకటి కదిపినా '+n+' పుల్లలే ఉంటాయి: '+d+' కాస్తా '+y+' అవుతుంది. ')+tw}}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,5);
 HG.q={right:Q.right,why:Q.why,kq:Q,wait:0};document.getElementById('hgQ').textContent='🥢 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
function hgSkDiff(p,q){const a=HG_SKD[p],b=HG_SKD[q];let n=0;for(const x of 'abcdefg')if((a.indexOf(x)<0)!==(b.indexOf(x)<0))n++;return n}
/* draw sticks: each a wooden stick with rounded ends; st: 'n' normal, 'r' red (to take away), 'g' glowing gold (new), 'd' dashed place, 'x' faded (taken away) */
function hgSkStick(c,x1,y1,x2,y2,u,st){const L=Math.hypot(x2-x1,y2-y1),k=u*.09/L,ax=x1+(x2-x1)*k,ay=y1+(y2-y1)*k,bx=x2-(x2-x1)*k,by=y2-(y2-y1)*k;c.lineCap='round';
 if(st==='d'){c.setLineDash([u*.09,u*.07]);c.lineWidth=Math.max(2,u*.05);c.strokeStyle='#FFD54F';c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();c.setLineDash([]);return}
 if(st==='x'){c.setLineDash([u*.06,u*.08]);c.lineWidth=Math.max(1,u*.03);c.strokeStyle='#ffffff55';c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();c.setLineDash([]);return}
 const glow=st==='g'||st==='r';if(glow){c.lineWidth=u*.3;c.strokeStyle=st==='g'?'#FFD54F66':'#FF525266';c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()}
 c.lineWidth=u*.17;c.strokeStyle=st==='r'?'#C62828':'#8D5A2B';c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();
 c.lineWidth=u*.11;c.strokeStyle=st==='r'?'#EF5350':st==='g'?'#FFE082':'#E0B07A';c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()}
const HG_SKP={a:[0,0,1,0],b:[1,0,1,.5],c:[1,.5,1,1],d:[0,1,1,1],e:[0,.5,0,1],f:[0,0,0,.5],g:[0,.5,1,.5]};
/* one digit at (x,y) width u, height 2u: sticks it has, plus extra marks {rem, dash, glow, gone} */
function hgSkDigit(c,g,x,y,u){const s=HG_SKD[g.d];for(const k of 'abcdefg'){const p=HG_SKP[k],X1=x+p[0]*u,Y1=y+p[1]*2*u,X2=x+p[2]*u,Y2=y+p[3]*2*u;
  if(s.indexOf(k)>=0)hgSkStick(c,X1,Y1,X2,Y2,u,k===g.rem?'r':k===g.glow?'g':'n');else if(k===g.dash)hgSkStick(c,X1,Y1,X2,Y2,u,'d');else if(k===g.gone)hgSkStick(c,X1,Y1,X2,Y2,u,'x')}}
function hgSkOp(c,s,x,y,u,mk){const cx=x+u*.4,cy=y+u,w=u*.8;   // + is h and v; − is h; = is two h
 if(s==='=') {hgSkStick(c,x,cy-u*.22,x+w,cy-u*.22,u,'n');hgSkStick(c,x,cy+u*.22,x+w,cy+u*.22,u,'n');return}
 hgSkStick(c,x,cy,x+w,cy,u,mk.h||'n');if(s==='hv'||mk.v)hgSkStick(c,cx,cy-w/2,cx,cy+w/2,u,s==='hv'?(mk.v||'n'):mk.v)}
function hgStickDraw(c,W,H,M){const q=HG.q;if(!q||!q.kq)return;const Q=q.kq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(Q.ty==='eq'){const E=done?Q.T:Q.F,el=hgSkEl(E),mv=Q.mv;   // 4 digits-or-sign + '=': widths in units of u
  const wsum=1+.8+1+.8+1+4*.55,u=Math.min(W*.78/wsum,bh*.62/2),gap=u*.55,top=y0+bh*.44-u;let x=W/2-wsum*u/2;
  const mark=(k)=>{const g={};if(done){if(mv.j===k)g.glow=mv.y;if(mv.i===k)g.gone=mv.x;if(mv.i===k&&mv.j===k){g.glow=mv.y;g.gone=mv.x}}return g};
  [0,1,2,'=',3].forEach(k=>{if(k==='='){hgSkOp(c,'=',x,top,u,{});x+=u*.8+gap;return}
   if(k===1){const m={};if(done&&mv.j===1)m[mv.y]='g';if(done&&mv.i===1)m[mv.x]='x';hgSkOp(c,el[1],x,top,u,m);x+=u*.8+gap;return}
   const g=Object.assign({d:E[k]},mark(k));hgSkDigit(c,g,x,top,u);x+=u+gap})}
 else{const g=done&&Q.after?Q.after[0]:Q.G[0],u=Math.min(W*.3,bh*.62/2),x=W/2-u/2,top=y0+bh*.44-u;hgSkDigit(c,g,x,top,u)}
 const tt=done?'✅ '+Q.right:Q.ty==='eq'?hgT('🤔 One stick only – check every number!','🤔 ఒక్క పుల్లే – ప్రతి అంకె చూడు!'):Q.ty==='move'?hgT('🤔 Moving keeps the same number of sticks!','🤔 కదిపినా పుల్లల సంఖ్య మారదు!'):hgT('👀 Look at every stick','👀 ప్రతి పుల్లనూ చూడు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.06:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.93)}
