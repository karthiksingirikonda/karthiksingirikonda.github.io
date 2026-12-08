/* 🏠 Home Game "jam" – loaded on demand by home.js (needs home/hg.js first). */
/* 🚗 Car Park Jam: a car park seen from above. Cars and trucks can slide only forwards and backwards (along their length), any number
   of squares, never through another car. The red car wants to drive out of the gap on the right.
   Ditya (5×5): which car is in the red car's way? and which way can the ⭐ car move – up or down, left or right, or not at all?
   The choices are read out.
   Yuvaan (6×6): the fewest moves to get the red car out (trap: just counting the cars in the way – one of them may be stuck behind
   another car), which move gets the ⭐ truck out of the red car's row (traps: too short, off the board, bumping into a car), and
   which car can NOT move at all. Every answer is checked by trying all the moves (a search), and the shortest way is shown with
   numbered arrows after the answer. */
const HG_JMC=['#1E88E5','#43A047','#FDD835','#FB8C00','#8E24AA','#EC407A','#00ACC1'];
const HG_JMR=2;   // the red car's row (the way out is at its right end)
/* a car: o 'h' (lies left–right) or 'v' (stands up–down), r/c = top-left square, n = 2 (car) or 3 (truck), col, red */
const hgJmCells=k=>[...Array(k.n).keys()].map(i=>k.o==='h'?[k.r,k.c+i]:[k.r+i,k.c]);
function hgJmOcc(N,K,skip){const g=Array(N*N).fill(-1);K.forEach((k,i)=>{if(i!==skip)hgJmCells(k).forEach(([r,c])=>g[r*N+c]=i)});return g}
const hgJmPos=k=>k.o==='h'?k.c:k.r,hgJmSet=(k,p)=>Object.assign({},k,k.o==='h'?{c:p}:{r:p});
/* every slide of car i: [{d (+ = right/down), p (new position)}] */
function hgJmSlides(N,K,i){const k=K[i],g=hgJmOcc(N,K,i),out=[],p0=hgJmPos(k),at=(p)=>k.o==='h'?g[k.r*N+p]:g[p*N+k.c];
 for(let p=p0-1;p>=0&&at(p)<0;p--)out.push({d:p-p0,p});for(let p=p0+k.n;p<N&&at(p)<0;p++)out.push({d:p-k.n+1-p0,p:p-k.n+1});return out}
/* fewest moves (the last one is the red car reaching the way out); returns the list of moves [[car, new position]] or null */
function hgJmSolve(N,K,maxD){const ri=K.findIndex(k=>k.red),key=S=>S.join(','),S0=K.map(hgJmPos),seen=new Map([[key(S0),null]]);let fr=[S0];
 for(let d=0;d<maxD&&fr.length;d++){const nx=[];for(const S of fr){const Kc=K.map((k,i)=>hgJmSet(k,S[i]));for(let i=0;i<K.length;i++)for(const m of hgJmSlides(N,Kc,i)){
   const T=S.slice();T[i]=m.p;const kk=key(T);if(seen.has(kk))continue;seen.set(kk,[key(S),i,m.p]);
   if(i===ri&&m.p===N-2){const path=[];let cur=kk;while(seen.get(cur)){const[pk,ci,p]=seen.get(cur);path.unshift([ci,p]);cur=pk}return path}nx.push(T)}}fr=nx}return null}
/* cars in the red car's row between it and the way out */
const hgJmBlock=(N,K)=>{const R=K.find(k=>k.red),g=hgJmOcc(N,K,K.indexOf(R)),s=new Set();for(let c=R.c+2;c<N;c++){const i=g[HG_JMR*N+c];if(i>=0)s.add(i)}return[...s]};
const hgJmNm=k=>{const cn=HG_CN[k.col]||['red','ఎరుపు'];return hgT(cn[0]+' '+(k.n===3?'truck':'car'),cn[1]+' '+(k.n===3?'లారీ':'కారు'))};
const hgJmNmC=k=>{const w=hgJmNm(k);return LLANG==='te'?w:w[0].toUpperCase()+w.slice(1)};
const hgJmDir=(k,d)=>k.o==='h'?(d>0?hgT('right','కుడికి'):hgT('left','ఎడమకి')):(d>0?hgT('down','కిందికి'):hgT('up','పైకి'));
const hgJmWays=k=>k.o==='h'?hgT('left or right','ఎడమకో కుడికో'):hgT('up or down','పైకో కిందికో');
/* what is next to car k at its two ends (along its length): a wall or a car */
function hgJmEnds(N,K,i){const k=K[i],g=hgJmOcc(N,K,i),p0=hgJmPos(k),at=p=>p<0||p>=N?-2:k.o==='h'?g[k.r*N+p]:g[p*N+k.c];
 return[at(p0-1),at(p0+k.n)].map(x=>x===-2?hgT('the wall','గోడ'):x>=0?hgT('the '+hgJmNm(K[x]),hgJmNm(K[x])):null)}
/* a random car park: red car on its row, `blk` cars standing across its way, then `oth` more cars that never lie in the red car's row */
function hgJmMake(N,rc,blk,oth){const K=[{o:'h',r:HG_JMR,c:rc,n:2,col:'#E53935',red:1}],cols=hgPick(HG_JMC,HG_JMC.length);let ci=0;
 const fits=k=>{if(k.r<0||k.c<0)return false;const cs=hgJmCells(k);if(cs.some(([r,c])=>r>=N||c>=N))return false;const g=hgJmOcc(N,K,-1);return cs.every(([r,c])=>g[r*N+c]<0)};
 const xs=hgPick([...Array(N-rc-2).keys()].map(i=>i+rc+2),blk);
 for(const c of xs){let ok=false;for(let t=0;t<20&&!ok;t++){const n=Math.random()<.5?3:2,k={o:'v',r:hgRnd(Math.max(0,HG_JMR-n+1),Math.min(HG_JMR,N-n)),c,n,col:cols[ci]};if(fits(k)){K.push(k);ci++;ok=true}}if(!ok)return null}
 for(let a=0,t=0;a<oth&&t<60;t++){const n=Math.random()<.35?3:2,o=Math.random()<.5?'h':'v',k={o,r:hgRnd(0,N-1),c:hgRnd(0,N-1),n,col:cols[ci]};
  if(o==='h'&&k.r===HG_JMR)continue;if(o==='v'&&k.c>=rc+2&&k.r<=HG_JMR&&k.r+n-1>=HG_JMR)continue;if(fits(k)){K.push(k);ci++;a++}}
 return K}
function hgJamQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<500&&!Q;tries++){
  const ty=kid?(rr<.5?'block':'way'):rr<.36?'moves':rr<.7?'clear':'stuck',N=kid?5:6;
  if(ty==='block'){const K=hgJmMake(N,0,1,hgRnd(2,3));if(!K||K.length<4)continue;const b=hgJmBlock(N,K);if(b.length!==1)continue;
   const sel=hgPick([b[0]].concat(hgPick(K.map((k,i)=>i).filter(i=>i&&i!==b[0]),2)),3),k=K[b[0]];
   Q={ty,N,K,b:b[0],sel,opts:sel.map(i=>({l:hgJmNmC(K[i]),ans:'k'+i,c:K[i].col})),right:'k'+b[0],
    q:hgT('Which car is in the red car\'s way?','ఎరుపు కారుకు ఏది అడ్డం?'),
    say:hgT('The red car wants to drive out of the gap on the right. Which car is in its way?','ఎరుపు కారు కుడి వైపు ఖాళీ నుంచి బయటికి వెళ్ళాలి. దానికి ఏ బండి అడ్డంగా ఉంది?'),
    why:hgT('Look along the red car\'s row to the gap: only the '+hgJmNm(k)+' stands in it. It must move first!','ఎరుపు కారు వరుసలో ఖాళీ దాకా చూడు: అందులో '+hgJmNm(k)+' మాత్రమే ఉంది. అదే ముందు కదలాలి!'),
    dt:hgT('The '+hgJmNm(k)+' is in the way',hgJmNm(k)+' అడ్డంగా ఉంది')}}
  else if(ty==='way'){const K=hgJmMake(N,hgRnd(0,1),hgRnd(1,2),hgRnd(2,4));if(!K)continue;const want=hgPick(['ud','lr','no'],1)[0];
   const fit=K.map((k,i)=>i).filter(i=>{if(!i)return false;const k=K[i],mv=hgJmSlides(N,K,i).length>0;return want==='no'?!mv:mv&&(want==='ud')===(k.o==='v')});if(!fit.length)continue;
   const t=hgPick(fit,1)[0],k=K[t],[e0,e1]=hgJmEnds(N,K,t),gap=e0===null?(k.o==='h'?hgT('on its left','దాని ఎడమ వైపు'):hgT('above it','దాని పైన')):(k.o==='h'?hgT('on its right','దాని కుడి వైపు'):hgT('below it','దాని కింద'));
   const side=(e,a)=>k.o==='h'?(a?hgT('on its right','కుడి వైపు'):hgT('on its left','ఎడమ వైపు')):(a?hgT('below it','కింద'):hgT('above it','పైన'));
   Q={ty,N,K,t,want,opts:[{l:hgT('Up or down','పైకి లేదా కిందికి'),ans:'ud'},{l:hgT('Left or right','ఎడమకి లేదా కుడికి'),ans:'lr'},{l:hgT('It can\'t move','కదలలేదు'),ans:'no'}],right:want,
    q:hgT('Which way can the ⭐ car go?','⭐ బండి ఎటు కదలగలదు?'),
    say:hgT('Look at the car with the star. Cars only drive forwards and backwards. Which way can it move?','నక్షత్రం ఉన్న బండిని చూడు. బండ్లు ముందుకీ వెనక్కీ మాత్రమే వెళ్తాయి. అది ఎటు కదలగలదు?'),
    why:want==='no'?hgT('The '+hgJmNm(k)+' can only go '+hgJmWays(k)+'. But '+side(e0,0)+' is '+e0+' and '+side(e1,1)+' is '+e1+'. No gap – it can\'t move!',hgJmNm(k)+' '+hgJmWays(k)+' మాత్రమే వెళ్ళగలదు. కానీ '+side(e0,0)+' '+e0+', '+side(e1,1)+' '+e1+' ఉన్నాయి. ఖాళీ లేదు – కదలలేదు!')
     :hgT('The '+hgJmNm(k)+' '+(k.o==='v'?'stands up and down':'lies left to right')+', so it can only go '+hgJmWays(k)+' – and there is a gap '+gap+'!',hgJmNm(k)+' '+(k.o==='v'?'నిలువుగా':'అడ్డంగా')+' ఉంది, కాబట్టి '+hgJmWays(k)+' మాత్రమే వెళ్తుంది – '+gap+' ఖాళీ కూడా ఉంది!'),
    dt:want==='no'?hgT('No gap – it can\'t move','ఖాళీ లేదు – కదలలేదు'):want==='ud'?hgT('Up or down','పైకి లేదా కిందికి'):hgT('Left or right','ఎడమకి లేదా కుడికి')}}
  else if(ty==='moves'){const K=hgJmMake(N,hgRnd(0,1),hgRnd(1,2),hgRnd(4,6));if(!K)continue;const nb=hgJmBlock(N,K).length,S=hgJmSolve(N,K,5);if(!S||S.length<3||S.length>5||S.length<=nb+1)continue;
   const m=S.length,set=[m,nb+1];[m+1,m-1,m+2].forEach(v=>{if(set.length<3&&v>=1&&set.indexOf(v)<0)set.push(v)});
   let Kc=K.map(k=>Object.assign({},k));const steps=S.map(([i,p])=>{const k=Kc[i],d=p-hgJmPos(k);Kc[i]=hgJmSet(k,p);return k.red?hgT('red car out','ఎరుపు కారు బయటికి'):hgJmNm(k)+' '+hgJmDir(k,d)+' '+Math.abs(d)});
   Q={ty,N,K,S,nb,opts:hgPick(set,3).map(v=>({l:String(v),ans:String(v)})),right:String(m),
    q:hgT('Fewest moves to get the red car out?','ఎరుపు కారు బయటికి – కనీసం ఎన్ని కదలికలు?'),
    say:hgT('A move is one slide of one car, any number of squares, and the red car driving out is a move too. What is the fewest number of moves to get the red car out?','ఒక బండి ఒకసారి ఎన్ని గడులైనా జరగడం ఒక కదలిక; ఎరుపు కారు బయటికి వెళ్ళడం కూడా ఒక కదలికే. ఎరుపు కారు బయటికి రావడానికి కనీసం ఎన్ని కదలికలు కావాలి?'),
    why:hgT('The shortest way: '+steps.map((s,i)=>(i+1)+' – '+s).join(', ')+'. That is '+m+' moves. Careful: a car in the way can be stuck behind another car, which must move first!','అతి చిన్న దారి: '+steps.map((s,i)=>(i+1)+' – '+s).join(', ')+'. మొత్తం '+m+' కదలికలు. జాగ్రత్త: అడ్డంగా ఉన్న బండి ఇంకో బండి వెనక ఇరుక్కుని ఉండొచ్చు – అది ముందు కదలాలి!'),
    dt:hgT(m+' moves',m+' కదలికలు')}}
  else if(ty==='clear'){const K=hgJmMake(N,hgRnd(0,1),1,hgRnd(3,5));if(!K)continue;const b=hgJmBlock(N,K);if(b.length!==1)continue;const t=b[0],k=K[t],g=hgJmOcc(N,K,t);
   const C=[-3,-2,-1,1,2,3].map(d=>{const nr=k.r+d,inG=nr>=0&&nr+k.n<=N,lo=Math.min(k.r,nr),hi=Math.max(k.r,nr)+k.n-1;let hit=-1;
     if(inG)for(let r=lo;r<=hi;r++)if(g[r*N+k.c]>=0){hit=g[r*N+k.c];break}
     return{d,inG,hit,clr:!(nr<=HG_JMR&&HG_JMR<=nr+k.n-1),l:(d<0?hgT('↑ Up ','↑ పైకి '):hgT('↓ Down ','↓ కిందికి '))+Math.abs(d)}});
   const ok=C.filter(x=>x.inG&&x.hit<0&&x.clr),short=C.filter(x=>x.inG&&x.hit<0&&!x.clr),bad=C.filter(x=>x.clr&&(!x.inG||x.hit>=0));
   if(!ok.length||!short.length||!bad.length)continue;const R=hgPick(ok,1)[0],w=[hgPick(short,1)[0],hgPick(bad,1)[0]];
   const tell=x=>x.hit>=0?hgT(x.l.slice(2)+' bumps into the '+hgJmNm(K[x.hit]),x.l.slice(2)+' – '+hgJmNm(K[x.hit])+'కి తగులుతుంది'):!x.inG?hgT(x.l.slice(2)+' goes off the board',x.l.slice(2)+' – బోర్డు దాటిపోతుంది'):hgT(x.l.slice(2)+' still leaves it in the row',x.l.slice(2)+' – ఇంకా వరుసలోనే ఉంటుంది');
   Q={ty,N,K,t,R,opts:hgPick([R].concat(w),3).map(x=>({l:x.l,ans:'d'+x.d})),right:'d'+R.d,
    q:hgT('Get the ⭐ '+(k.n===3?'truck':'car')+' out of the way!','⭐ '+(k.n===3?'లారీ':'కారు')+'ని అడ్డం నుంచి తీయి!'),
    say:hgT('The '+hgJmNm(k)+' with the star is in the red car\'s way. It can slide only up or down. Which move takes it right out of the red car\'s row?','నక్షత్రం ఉన్న '+hgJmNm(k)+' ఎరుపు కారుకు అడ్డంగా ఉంది. అది పైకో కిందికో మాత్రమే జరుగుతుంది. ఏ కదలికతో అది ఎరుపు కారు వరుస నుంచి పూర్తిగా బయటికి వస్తుంది?'),
    why:hgT(R.l.slice(2)+' works: the '+hgJmNm(k)+' is '+k.n+' squares long, and now no part of it is in the red car\'s row. '+tell(w[0])+', and '+tell(w[1])+'.',R.l.slice(2)+' సరైనది: '+hgJmNm(k)+' పొడవు '+k.n+' గడులు, ఇప్పుడు దానిలో ఏ భాగమూ ఎరుపు కారు వరుసలో లేదు. '+tell(w[0])+'; '+tell(w[1])+'.'),
    dt:R.l.slice(2)+hgT(' – the way is clear',' – దారి ఖాళీ')}}
  else{/* stuck */const K=hgJmMake(N,hgRnd(0,1),hgRnd(1,2),hgRnd(4,6));if(!K)continue;const mv=K.map((k,i)=>hgJmSlides(N,K,i));
   const st=K.map((k,i)=>i).filter(i=>i&&!mv[i].length),fr=K.map((k,i)=>i).filter(i=>i&&mv[i].length);if(!st.length||fr.length<2)continue;
   const s=hgPick(st,1)[0],o=hgPick(fr,2),sel=hgPick([s].concat(o),3),k=K[s],[e0,e1]=hgJmEnds(N,K,s);
   const can=i=>{const m=mv[i][0];return hgT('the '+hgJmNm(K[i])+' can go '+hgJmDir(K[i],m.d),hgJmNm(K[i])+' '+hgJmDir(K[i],m.d)+' వెళ్ళగలదు')};
   Q={ty,N,K,s,sel,opts:sel.map(i=>({l:hgJmNmC(K[i]),ans:'k'+i,c:K[i].col})),right:'k'+s,
    q:hgT('Which one can NOT move at all?','ఏ బండి అసలు కదలలేదు?'),
    say:hgT('Cars and trucks slide only forwards and backwards. Which one of these three can not move at all?','కార్లు, లారీలు ముందుకీ వెనక్కీ మాత్రమే జరుగుతాయి. ఈ మూడింటిలో ఏది అసలు కదలలేదు?'),
    why:hgT('The '+hgJmNm(k)+' can only go '+hgJmWays(k)+': at one end is '+e0+', at the other end is '+e1+'. No room! But '+can(o[0])+', and '+can(o[1])+'.',hgJmNm(k)+' '+hgJmWays(k)+' మాత్రమే వెళ్తుంది: ఒక చివర '+e0+', ఇంకో చివర '+e1+'. చోటు లేదు! కానీ '+can(o[0])+'; '+can(o[1])+'.'),
    dt:hgT('The '+hgJmNm(k)+' is stuck',hgJmNm(k)+' ఇరుక్కుపోయింది')}}}
 if(!Q){HG.tm=setTimeout(hgJamQ,50);return}
 HG.items=hgPads(Q.opts,kid,0);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,jmq:Q,wait:0};document.getElementById('hgQ').textContent='🚗 '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
/* one car: a rounded box with a roof and windows (a truck gets a longer back) */
function hgJmCar(c,k,x,y,w,h,cs,a){c.globalAlpha=a==null?1:a;const p=cs*.1;c.fillStyle=k.col;hgRR(c,x+p,y+p,w-2*p,h-2*p,cs*.18);c.fill();c.lineWidth=Math.max(1.5,cs*.05);c.strokeStyle='#ffffffcc';c.stroke();
 const hz=k.o==='h',L=hz?w:h,s=cs*.22;c.fillStyle='#ffffffb0';
 if(hz){c.fillRect(x+L-cs*.62,y+s,cs*.16,h-2*s);if(k.n===3){c.fillStyle='#00000030';c.fillRect(x+cs*.3,y+s,L-cs*1.15,h-2*s)}}
 else{c.fillRect(x+s,y+cs*.46,w-2*s,cs*.16);if(k.n===3){c.fillStyle='#00000030';c.fillRect(x+s,y+cs*.85,w-2*s,L-cs*1.15)}}
 c.globalAlpha=1}
function hgJamDraw(c,W,H,M){const q=HG.q;if(!q||!q.jmq)return;const Q=q.jmq,N=Q.N,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const g=Math.min(W*.7,bh*.8),cs=g/N,x0=W/2-g/2-cs*.25,yb=y0+bh*.05,XY=(r,cc)=>[x0+cc*cs,yb+r*cs];
 c.fillStyle='#37474F';c.fillRect(x0-cs*.12,yb-cs*.12,g+cs*.24,g+cs*.24);c.fillStyle='#546E7A';c.fillRect(x0,yb,g,g);
 c.strokeStyle='#ffffff22';c.lineWidth=1;for(let i=1;i<N;i++){c.beginPath();c.moveTo(x0+i*cs,yb);c.lineTo(x0+i*cs,yb+g);c.stroke();c.beginPath();c.moveTo(x0,yb+i*cs);c.lineTo(x0+g,yb+i*cs);c.stroke()}
 /* the way out: a gap in the right wall with an arrow */
 const[ex,ey]=XY(HG_JMR,N);c.fillStyle='#546E7A';c.fillRect(ex-1,ey,cs*.16,cs);c.fillStyle='#A5D6A7';c.beginPath();c.moveTo(ex+cs*.2,ey+cs*.2);c.lineTo(ex+cs*.55,ey+cs*.5);c.lineTo(ex+cs*.2,ey+cs*.8);c.closePath();c.fill();
 /* the red car's row is lit up for the questions about it */
 if(Q.ty==='block'||Q.ty==='clear'||(done&&Q.ty==='moves')){const R=Q.K[0],[rx,ry]=XY(HG_JMR,R.c+2);c.fillStyle=done?'#FFD54F22':'#ffffff14';c.fillRect(rx,ry,ex-rx,cs)}
 let K=Q.K;
 /* after the answer: the shortest way as numbered arrows, the cleared truck in its new place */
 if(done&&Q.ty==='clear')K=K.map((k,i)=>i===Q.t?hgJmSet(k,k.r+Q.R.d):k);
 K.forEach((k,i)=>{const[x,y]=XY(k.r,k.c),w=k.o==='h'?k.n*cs:cs,h=k.o==='h'?cs:k.n*cs;hgJmCar(c,k,x,y,w,h,cs);
  const ring=(Q.ty==='way'&&i===Q.t)||(Q.ty==='clear'&&i===Q.t)||(done&&((Q.ty==='block'&&i===Q.b)||(Q.ty==='stuck'&&i===Q.s)));
  if(ring){c.strokeStyle='#FFD54F';c.lineWidth=Math.max(3,cs*.09);hgRR(c,x+cs*.04,y+cs*.04,w-cs*.08,h-cs*.08,cs*.2);c.stroke()}
  if((Q.ty==='way'||Q.ty==='clear')&&i===Q.t){c.font=`${Math.round(cs*.5)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText('⭐',x+w/2,y+h/2)}});
 if(done&&Q.ty==='clear'){const k=Q.K[Q.t],[x,y]=XY(k.r,k.c),w=cs,h=k.n*cs;c.globalAlpha=.35;c.setLineDash([cs*.12,cs*.1]);c.strokeStyle='#fff';c.lineWidth=2;hgRR(c,x+cs*.1,y+cs*.1,w-cs*.2,h-cs*.2,cs*.18);c.stroke();c.setLineDash([]);c.globalAlpha=1}
 if(done&&Q.ty==='moves'){let Kc=Q.K.map(k=>Object.assign({},k));const fs=Math.max(10,cs*.34);
  Q.S.forEach(([i,p],n)=>{const k=Kc[i],a=hgJmCells(k),cA=[(a[0][1]+a[a.length-1][1]+1)/2,(a[0][0]+a[a.length-1][0]+1)/2];Kc[i]=hgJmSet(k,p);const b=hgJmCells(Kc[i]);
   let cB=[(b[0][1]+b[b.length-1][1]+1)/2,(b[0][0]+b[b.length-1][0]+1)/2];if(k.red)cB=[N+.6,HG_JMR+.5];
   const A=[x0+cA[0]*cs,yb+cA[1]*cs],B=[x0+cB[0]*cs,yb+cB[1]*cs],an=Math.atan2(B[1]-A[1],B[0]-A[0]),hd=cs*.22;
   c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2.5,cs*.08);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.lineTo(B[0]-hd*Math.cos(an-.5),B[1]-hd*Math.sin(an-.5));c.moveTo(B[0],B[1]);c.lineTo(B[0]-hd*Math.cos(an+.5),B[1]-hd*Math.sin(an+.5));c.stroke();
   c.fillStyle='#1F2A44';c.beginPath();c.arc(A[0],A[1],fs*.75,0,7);c.fill();c.lineWidth=2;c.stroke();c.strokeStyle='#FFD54F';c.stroke();c.fillStyle='#FFF59D';c.font=`900 ${Math.round(fs)}px system-ui`;c.fillText(String(n+1),A[0],A[1]+fs*.05)})}
 if(done&&Q.ty==='way'&&Q.want!=='no'){const k=Q.K[Q.t],[x,y]=XY(k.r,k.c),w=k.o==='h'?k.n*cs:cs,h=k.o==='h'?cs:k.n*cs;c.fillStyle='#FFD54F';c.font=`900 ${Math.round(cs*.5)}px system-ui`;
  if(k.o==='h'){c.fillText('⇆',x+w/2,y-cs*.05<yb?y+h+cs*.2:y-cs*.2)}else{c.fillText('⇅',x+w+cs*.25>x0+g?x-cs*.25:x+w+cs*.25,y+h/2)}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='block'?hgT('👀 Look along the red car\'s row','👀 ఎరుపు కారు వరుసలో చూడు'):Q.ty==='way'?hgT('🚗 Cars go only forwards or backwards','🚗 బండ్లు ముందుకో వెనక్కో మాత్రమే')
  :Q.ty==='moves'?hgT('🤔 Is a car in the way stuck too?','🤔 అడ్డంగా ఉన్న బండీ ఇరుక్కుందా?'):Q.ty==='clear'?hgT('📏 How long is it? Is there room?','📏 దాని పొడవు ఎంత? చోటు ఉందా?'):hgT('🔍 Check both ends of each one','🔍 ప్రతి బండి రెండు చివరలూ చూడు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.042:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
