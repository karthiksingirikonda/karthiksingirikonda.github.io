/* 🏠 Home Game "pen" – loaded on demand by home.js (needs home/hg.js first). */
/* ✏️ One-Line Drawing: dots joined by lines – can the picture be drawn in one go, without lifting the pencil and without going over a
   line twice? Every place where lines cross or meet has a dot.
   Ditya: how many lines touch the ⭐ dot? (count each line once) and which of three coloured dots has the most lines? The choices are read out.
   Yuvaan: can it be drawn in one go? (yes from any dot / yes but only from 2 special dots / no), where must you start? (trap: the busiest
   dot), which of three pictures can NOT be drawn, and which one new line makes it possible (traps: a line from an odd dot to an even dot,
   or between two even dots). The rule: count the lines at every dot – 0 odd dots: start anywhere and finish where you started; 2 odd dots:
   start at one, finish at the other; 4 or more: impossible. After the answer the lines at each dot are counted on the picture and a
   drawable picture shows the order to draw it (1, 2, 3 …). */
/* pictures in a 0–1 box: p = dots, e = lines (pairs of dots); tr = may be turned on its side */
const HG_PNT=[
 {k:'tri',p:[[.5,.06],[.06,.94],[.94,.94]],e:[[0,1],[1,2],[2,0]]},
 {k:'sq',p:[[.1,.1],[.9,.1],[.9,.9],[.1,.9]],e:[[0,1],[1,2],[2,3],[3,0]]},
 {k:'hex',p:[[.28,.06],[.72,.06],[.96,.5],[.72,.94],[.28,.94],[.04,.5]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]},
 {k:'bow',p:[[.06,.1],[.06,.9],[.5,.5],[.94,.1],[.94,.9]],e:[[0,1],[0,2],[1,2],[2,3],[2,4],[3,4]]},
 {k:'sqd',p:[[.1,.1],[.9,.1],[.9,.9],[.1,.9]],e:[[0,1],[1,2],[2,3],[3,0],[0,2]]},
 {k:'house',p:[[.15,.95],[.85,.95],[.15,.45],[.85,.45],[.5,.05]],e:[[0,1],[0,2],[1,3],[2,3],[2,4],[3,4]]},
 {k:'nik',p:[[.15,.95],[.85,.95],[.15,.45],[.85,.45],[.5,.05],[.5,.7]],e:[[0,1],[0,2],[1,3],[2,3],[2,4],[3,4],[0,5],[1,5],[2,5],[3,5]]},
 {k:'dom',p:[[.04,.22],[.5,.22],[.96,.22],[.04,.78],[.5,.78],[.96,.78]],e:[[0,1],[1,2],[3,4],[4,5],[0,3],[1,4],[2,5]],tr:1},
 {k:'trim',p:[[.5,.06],[.06,.92],[.94,.92],[.5,.92]],e:[[0,1],[0,2],[1,3],[3,2],[0,3]]},
 {k:'flag',p:[[.3,.06],[.9,.06],[.9,.46],[.3,.46],[.3,.96]],e:[[0,1],[1,2],[2,3],[3,0],[3,4]]},
 {k:'zig',p:[[.04,.2],[.28,.8],[.5,.2],[.72,.8],[.96,.2]],e:[[0,1],[1,2],[2,3],[3,4]]},
 {k:'dia',p:[[.5,.05],[.1,.5],[.9,.5],[.5,.95]],e:[[0,1],[0,2],[1,2],[1,3],[2,3]]},
 {k:'env',p:[[.1,.1],[.9,.1],[.9,.9],[.1,.9],[.5,.5]],e:[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]]},
 {k:'kite',p:[[.5,.04],[.94,.5],[.5,.96],[.06,.5],[.5,.5]],e:[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]]},
 {k:'tri3',p:[[.5,.06],[.06,.94],[.94,.94],[.5,.64]],e:[[0,1],[1,2],[2,0],[0,3],[1,3],[2,3]]},
 {k:'row3',p:[[.03,.25],[.35,.25],[.65,.25],[.97,.25],[.03,.75],[.35,.75],[.65,.75],[.97,.75]],e:[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[1,5],[2,6],[3,7]],tr:1},
 {k:'win',p:[[.06,.06],[.5,.06],[.94,.06],[.06,.5],[.5,.5],[.94,.5],[.06,.94],[.5,.94],[.94,.94]],e:[[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[0,3],[3,6],[1,4],[4,7],[2,5],[5,8]]},
 {k:'wheel',p:[[.28,.06],[.72,.06],[.96,.5],[.72,.94],[.28,.94],[.04,.5],[.5,.5]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6]]}];
const HG_PNK=['#E53935','#1E88E5','#43A047'];
/* one picture: mirrored and/or turned, dots named A, B, C … from the top left, lines counted at every dot */
function hgPnFig(t){const mx=Math.random()<.5,tr=t.tr&&Math.random()<.4;
 const p=t.p.map(([x,y])=>{if(tr)[x,y]=[y,x];return[mx?1-x:x,y]}),n=p.length,e=t.e.map(a=>a.slice()),deg=p.map((_,i)=>e.filter(l=>l[0]===i||l[1]===i).length);
 const ord=p.map((_,i)=>i).sort((a,b)=>Math.abs(p[a][1]-p[b][1])>.05?p[a][1]-p[b][1]:p[a][0]-p[b][0]),lab=[];ord.forEach((i,r)=>lab[i]='ABCDEFGHI'[r]);
 return{k:t.k,p,e,n,deg,lab,odd:p.map((_,i)=>i).filter(i=>deg[i]%2)}}
/* the order to draw it in one go (start must be an odd dot when there are 2) – each step is a line index */
function hgPnPath(f,s){const used=f.e.map(()=>0),st=[[s,-1]],out=[];
 while(st.length){const[v]=st[st.length-1],j=f.e.findIndex((l,k)=>!used[k]&&(l[0]===v||l[1]===v));
  if(j<0){out.push(st.pop());continue}used[j]=1;const l=f.e[j];st.push([l[0]===v?l[1]:l[0],j])}
 return out.reverse().slice(1).map(x=>x[1])}
/* a new straight line a–b may be added only if it is not there yet, passes no other dot and crosses no line */
function hgPnNewOk(f,a,b){if(f.e.some(l=>(l[0]===a&&l[1]===b)||(l[0]===b&&l[1]===a)))return false;const A=f.p[a],B=f.p[b];
 const dseg=(P)=>{const dx=B[0]-A[0],dy=B[1]-A[1],t=Math.max(0,Math.min(1,((P[0]-A[0])*dx+(P[1]-A[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(A[0]+t*dx-P[0],A[1]+t*dy-P[1])};
 if(f.p.some((P,i)=>i!==a&&i!==b&&dseg(P)<.07))return false;
 const cr=(p1,p2,p3,p4)=>{const d=(a,b,c)=>(c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]);const d1=d(p3,p4,p1),d2=d(p3,p4,p2),d3=d(p1,p2,p3),d4=d(p1,p2,p4);return d1*d2<0&&d3*d4<0};
 return!f.e.some(l=>l.indexOf(a)<0&&l.indexOf(b)<0&&cr(A,B,f.p[l[0]],f.p[l[1]]))}
const hgPnLines=n=>hgT(n===1?'1 line':n+' lines',n===1?'1 గీత':n+' గీతలు');
const hgPnList=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+hgT(' and ',', ')+a[a.length-1];
function hgPenQ(){if(!HG)return;const kid=HG.kid,rr=Math.random(),T=k=>HG_PNT.find(t=>t.k===k);let Q=null;
 const GOOD0=['tri','sq','hex','bow'],GOOD2=['sqd','house','nik','dom','trim','flag','zig','dia'],BAD=['env','kite','tri3','row3','win','wheel'];
 for(let tries=0;tries<300&&!Q;tries++){
  const ty=kid?(rr<.5?'count':'most'):rr<.3?'can':rr<.55?'start':rr<.78?'which':'fix';
  if(ty==='count'){const f=hgPnFig(T(hgPick(['tri','sq','sqd','house','bow','dom','trim','flag','dia','kite','env','zig','nik'],1)[0]));
   const s=hgPick(f.p.map((_,i)=>i).filter(i=>f.deg[i]>=2&&f.deg[i]<=4),1)[0];if(s==null)continue;const d=f.deg[s],o=[d];
   [d+1,d-1,d+2].forEach(v=>{if(v>=1&&o.length<3&&o.indexOf(v)<0)o.push(v)});
   Q={ty,f,s,opts:hgPick(o,3).map(v=>({l:String(v),ans:String(v)})),right:String(d),
    q:hgT('How many lines touch the ⭐ dot?','⭐ చుక్కను ఎన్ని గీతలు తాకుతున్నాయి?'),
    say:hgT('Look at the dot with the star. How many lines touch it?','నక్షత్రం ఉన్న చుక్కను చూడు. దాన్ని ఎన్ని గీతలు తాకుతున్నాయి?'),
    why:hgT('Touch each line at the star dot and count: '+[...Array(d).keys()].map(i=>i+1).join(', ')+'. That is '+hgPnLines(d)+'!','నక్షత్రం చుక్క దగ్గర ప్రతి గీతనూ తాకి లెక్కపెట్టు: '+[...Array(d).keys()].map(i=>i+1).join(', ')+'. మొత్తం '+hgPnLines(d)+'!'),
    dt:hgT(hgPnLines(d)+' touch the ⭐ dot','⭐ చుక్కను '+hgPnLines(d)+' తాకుతున్నాయి')}}
  else if(ty==='most'){const f=hgPnFig(T(hgPick(['bow','kite','env','win','flag','nik','house','trim','dia','sqd','wheel','dom'],1)[0]));
   const mxd=Math.max(...f.deg),top=hgPick(f.p.map((_,i)=>i).filter(i=>f.deg[i]===mxd),1)[0],low=hgPick(f.p.map((_,i)=>i).filter(i=>f.deg[i]<mxd),2);if(low.length<2)continue;
   const sel=hgPick([top].concat(low),3),col=hgPick(HG_PNK,3),cn=i=>{const c=HG_CN[col[sel.indexOf(i)]];return hgT(c[0],c[1])},Cn=i=>{const w=cn(i);return LLANG==='te'?w:w[0].toUpperCase()+w.slice(1)};
   Q={ty,f,sel,col,opts:sel.map((i,k)=>({l:hgT(Cn(i)+' dot',cn(i)+' చుక్క'),ans:'d'+i,c:col[k]})),right:'d'+top,
    q:hgT('Which dot has the most lines?','ఏ చుక్కకు ఎక్కువ గీతలు ఉన్నాయి?'),
    say:hgT('Look at the red, blue and green dots. Which dot has the most lines?','ఎరుపు, నీలం, ఆకుపచ్చ చుక్కలను చూడు. ఏ చుక్కకు ఎక్కువ గీతలు ఉన్నాయి?'),
    why:hgT('Count the lines at each coloured dot: '+sel.map(i=>cn(i)+' '+f.deg[i]).join(', ')+'. The '+cn(top)+' dot has the most – '+hgPnLines(mxd)+'!','ప్రతి రంగు చుక్క దగ్గర గీతలు లెక్కపెట్టు: '+sel.map(i=>cn(i)+' '+f.deg[i]).join(', ')+'. '+cn(top)+' చుక్కకే ఎక్కువ – '+hgPnLines(mxd)+'!'),
    dt:hgT('The '+cn(top)+' dot has '+hgPnLines(mxd),cn(top)+' చుక్కకు '+hgPnLines(mxd))}}
  else if(ty==='can'){const cl=hgRnd(0,2),f=hgPnFig(T(hgPick(cl===0?GOOD0:cl===1?GOOD2:BAD,1)[0])),no=f.odd.length,L=f.odd.map(i=>f.lab[i]).sort();
   const O=[{l:hgT('Yes – start at any dot','అవును – ఏ చుక్క నుంచైనా'),ans:'c0'},{l:hgT('Yes – but only from 2 dots','అవును – 2 చుక్కల నుంచే'),ans:'c2'},{l:hgT('No – it can\'t be done','కాదు – వీలు కాదు'),ans:'c4'}];
   const R=no===0?'c0':no===2?'c2':'c4';
   Q={ty,f,opts:O,right:R,
    q:hgT('Can you draw it in one go?','దీన్ని ఒకేసారి గీయగలవా?'),
    say:hgT('Can you draw this picture in one go – without lifting your pencil, and without going over any line twice?','ఈ బొమ్మను పెన్సిల్ ఎత్తకుండా, ఏ గీత మీదా రెండోసారి వెళ్ళకుండా ఒకేసారి గీయగలవా?'),
    why:no===0?hgT('Count the lines at every dot: each dot has an even number (2 or 4). So start at any dot – you will finish where you started!','ప్రతి చుక్క దగ్గర గీతలు లెక్కపెట్టు: ప్రతి చుక్కకూ సరి సంఖ్య (2 లేదా 4). కాబట్టి ఏ చుక్క నుంచైనా మొదలుపెట్టు – మొదలైన చోటే ముగుస్తావు!')
     :no===2?hgT('Count the lines at every dot. Only 2 dots have an odd number: '+hgPnList(L)+'. So yes – but start at '+L[0]+' or '+L[1]+', and you will finish at the other one!','ప్రతి చుక్క దగ్గర గీతలు లెక్కపెట్టు. బేసి సంఖ్య ఉన్నవి 2 చుక్కలే: '+L.join(', ')+'. కాబట్టి అవును – కానీ '+L[0]+' లేదా '+L[1]+' దగ్గర మొదలుపెట్టు, రెండోదాని దగ్గర ముగుస్తావు!')
     :hgT(no+' dots have an odd number of lines: '+hgPnList(L)+'. An odd dot must be where you start or where you stop, and one drawing has only one start and one stop. So it can\'t be done!',no+' చుక్కలకు బేసి సంఖ్యలో గీతలు: '+L.join(', ')+'. బేసి చుక్క దగ్గర మొదలవ్వాలి లేదా ముగియాలి, కానీ ఒక బొమ్మకు ఒకటే మొదలు, ఒకటే ముగింపు. అందుకే వీలు కాదు!'),
    dt:no===0?hgT('Yes – start at any dot','అవును – ఏ చుక్క నుంచైనా'):no===2?hgT('Yes – start at '+L[0]+' or '+L[1],'అవును – '+L[0]+' లేదా '+L[1]+' నుంచి'):hgT(no+' odd dots – no!',no+' బేసి చుక్కలు – వీలు కాదు!')}}
  else if(ty==='start'){const f=hgPnFig(T(hgPick(['sqd','house','nik','dom','trim','flag','dia'],1)[0]));if(f.odd.length!==2)continue;
   const a=hgPick(f.odd,1)[0],b=f.odd.find(i=>i!==a),ev=f.p.map((_,i)=>i).filter(i=>f.deg[i]%2===0).sort((x,y)=>f.deg[y]-f.deg[x]);if(ev.length<2)continue;
   const tr=[ev[0]].concat(hgPick(ev.slice(1),1)),sel=hgPick([a].concat(tr),3);
   Q={ty,f,a,b,opts:sel.map(i=>({l:f.lab[i],ans:'d'+i})),right:'d'+a,
    q:hgT('Where can you start to draw it in one go?','ఒకేసారి గీయాలంటే ఎక్కడ మొదలుపెట్టాలి?'),
    say:hgT('You want to draw this picture in one go, without lifting your pencil and without going over a line twice. Which dot can you start from?','ఈ బొమ్మను పెన్సిల్ ఎత్తకుండా, ఏ గీత మీదా రెండోసారి వెళ్ళకుండా ఒకేసారి గీయాలి. ఏ చుక్క దగ్గర మొదలుపెట్టగలవు?'),
    why:hgT('Count the lines at every dot. Only '+f.lab[a]+' and '+f.lab[b]+' have an odd number ('+f.deg[a]+' and '+f.deg[b]+'). Start at '+f.lab[a]+' – you will finish at '+f.lab[b]+'!','ప్రతి చుక్క దగ్గర గీతలు లెక్కపెట్టు. బేసి సంఖ్య ఉన్నవి '+f.lab[a]+', '+f.lab[b]+' మాత్రమే ('+f.deg[a]+', '+f.deg[b]+'). '+f.lab[a]+' దగ్గర మొదలుపెడితే '+f.lab[b]+' దగ్గర ముగుస్తావు!'),
    dt:hgT('Start at '+f.lab[a]+', finish at '+f.lab[b],f.lab[a]+' దగ్గర మొదలు, '+f.lab[b]+' దగ్గర ముగింపు')}}
  else if(ty==='which'){const bad=hgPick(BAD,1)[0],good=hgPick(GOOD0.concat(GOOD2),2),ks=hgPick([bad].concat(good),3),F=ks.map(k=>hgPnFig(T(k))),bi=ks.indexOf(bad),nb=F[bi].odd.length;
   const pic=i=>hgT('Picture '+(i+1),'బొమ్మ '+(i+1)),gd=[0,1,2].filter(i=>i!==bi);
   Q={ty,F,bi,opts:[0,1,2].map(i=>({l:pic(i),ans:'f'+i})),right:'f'+bi,
    q:hgT('Which one can NOT be drawn in one go?','ఏ బొమ్మను ఒకేసారి గీయలేం?'),
    say:hgT('Two of these pictures can be drawn in one go, without lifting your pencil and without going over a line twice. Which one can not?','ఈ బొమ్మల్లో రెండింటిని పెన్సిల్ ఎత్తకుండా, ఏ గీత మీదా రెండోసారి వెళ్ళకుండా ఒకేసారి గీయగలం. ఏ బొమ్మను గీయలేం?'),
    why:hgT(pic(bi)+' has '+nb+' dots with an odd number of lines. A drawing in one go can have only 2 odd dots (its start and its stop), or none. '+pic(gd[0])+' has '+F[gd[0]].odd.length+' and '+pic(gd[1]).toLowerCase()+' has '+F[gd[1]].odd.length+'.',pic(bi)+'లో '+nb+' చుక్కలకు బేసి సంఖ్యలో గీతలు ఉన్నాయి. ఒకేసారి గీసే బొమ్మలో బేసి చుక్కలు 2 (మొదలు, ముగింపు) లేదా అసలు ఉండవు. '+pic(gd[0])+'లో '+F[gd[0]].odd.length+', '+pic(gd[1])+'లో '+F[gd[1]].odd.length+'.'),
    dt:hgT(pic(bi)+': '+nb+' odd dots',pic(bi)+': '+nb+' బేసి చుక్కలు')}}
  else{/* fix: one new line between two odd dots leaves only 2 odd dots */const f=hgPnFig(T(hgPick(['row3','win'],1)[0]));if(f.odd.length!==4)continue;
   const P=[];for(let a=0;a<f.n;a++)for(let b=a+1;b<f.n;b++)if(hgPnNewOk(f,a,b))P.push([a,b]);
   const ok=P.filter(([a,b])=>f.deg[a]%2&&f.deg[b]%2),badP=P.filter(([a,b])=>!(f.deg[a]%2&&f.deg[b]%2));if(!ok.length||badP.length<2)continue;
   const r=hgPick(ok,1)[0],sel=hgPick([r].concat(hgPick(badP,2)),3),nm=([a,b])=>{const s=[f.lab[a],f.lab[b]].sort();return s[0]+' – '+s[1]},rest=f.odd.filter(i=>r.indexOf(i)<0).map(i=>f.lab[i]).sort();
   Q={ty,f,r,opts:sel.map(pr=>({l:nm(pr),ans:'n'+pr.join('_'),pr})),right:'n'+r.join('_'),
    q:hgT('Which ONE new line makes it work?','ఏ ఒక్క కొత్త గీత కలిపితే గీయగలం?'),
    say:hgT('This picture can not be drawn in one go. Which one new line would make it possible?','ఈ బొమ్మను ఒకేసారి గీయలేం. ఏ ఒక్క కొత్త గీత కలిపితే గీయగలం?'),
    why:hgT('The odd dots are '+hgPnList(f.odd.map(i=>f.lab[i]).sort())+' (3 lines each). A new line '+nm(r)+' gives '+f.lab[r[0]]+' and '+f.lab[r[1]]+' one more line each, so they become even. Only '+rest.join(' and ')+' stay odd – 2 odd dots, so now it works!','బేసి చుక్కలు '+f.odd.map(i=>f.lab[i]).sort().join(', ')+' (ఒక్కోదానికి 3 గీతలు). కొత్త గీత '+nm(r)+' వల్ల '+f.lab[r[0]]+', '+f.lab[r[1]]+'కి ఒక్కో గీత పెరిగి సరి సంఖ్య అవుతుంది. '+rest.join(', ')+' మాత్రమే బేసి – 2 బేసి చుక్కలు, ఇప్పుడు గీయగలం!'),
    dt:hgT('New line '+nm(r)+' – now only 2 odd dots','కొత్త గీత '+nm(r)+' – ఇప్పుడు 2 బేసి చుక్కలే')}}}
 if(!Q){HG.tm=setTimeout(hgPenQ,50);return}
 HG.items=hgPads(Q.opts,kid,0);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,pnq:Q,wait:0};document.getElementById('hgQ').textContent='✏️ '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
/* one picture in a box of side S centred at (cx, cy); o: {star, col:{dot:colour}, nums (line order), deg (badges), add:[a,b], lab} */
function hgPnDraw(c,f,cx,cy,S,M,o){const X=i=>[cx+(f.p[i][0]-.5)*S,cy+(f.p[i][1]-.5)*S],r=Math.max(5,S*(o.big?.045:.038));
 c.lineCap='round';c.strokeStyle='#ECEFF1';c.lineWidth=Math.max(3,S*.022);
 f.e.forEach((l,k)=>{const[a,b]=[X(l[0]),X(l[1])];c.strokeStyle=o.hi&&o.hi.indexOf(k)>=0?'#FFD54F':'#ECEFF1';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
 if(o.add){const[a,b]=[X(o.add[0]),X(o.add[1])];c.strokeStyle='#FFD54F';c.setLineDash([S*.04,S*.03]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([])}
 if(o.nums){const fs=Math.max(10,S*.065);c.font=`900 ${Math.round(fs)}px system-ui`;o.nums.forEach((k,n)=>{const l=f.e[k],[a,b]=[X(l[0]),X(l[1])],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
  c.fillStyle='#1F2A44';c.beginPath();c.arc(mx,my,fs*.72,0,7);c.fill();c.lineWidth=Math.max(1.5,S*.008);c.strokeStyle='#FFD54F';c.stroke();c.fillStyle='#FFF59D';c.fillText(String(n+1),mx,my+fs*.05)})}
 for(let i=0;i<f.n;i++){const[x,y]=X(i),cl=o.col&&o.col[i];c.fillStyle=cl||'#fff';c.beginPath();c.arc(x,y,cl?r*1.45:r,0,7);c.fill();c.lineWidth=Math.max(1.5,S*.01);c.strokeStyle='#1F2A44';c.stroke();
  if(o.ring&&o.ring.indexOf(i)>=0){c.strokeStyle='#FF8A80';c.lineWidth=Math.max(2,S*.016);c.beginPath();c.arc(x,y,r*2.1,0,7);c.stroke()}
  if(o.star===i){c.font=`${Math.round(r*3.2)}px system-ui,"Noto Color Emoji"`;c.fillText('⭐',x,y+r*.1)}
  const dx=x-cx,dy=y-cy,dd=Math.hypot(dx,dy)||1,ox=dd<S*.05?r*2.4:dx/dd*r*2.6,oy=dd<S*.05?-r*2.4:dy/dd*r*2.6;
  if(o.lab){const fs=Math.max(11,S*.07);c.font=`900 ${Math.round(fs)}px system-ui`;c.fillStyle='#FFF59D';c.fillText(f.lab[i],x+ox,y+oy)}
  if(o.deg){const d=f.deg[i]+(o.add&&o.add.indexOf(i)>=0?1:0),fs=Math.max(10,S*.06),bx=x-ox*.95,by=y-oy*.95;c.font=`900 ${Math.round(fs)}px system-ui`;
   c.fillStyle=d%2?'#C62828':'#2E7D32';c.beginPath();c.arc(bx,by,fs*.7,0,7);c.fill();c.fillStyle='#fff';c.fillText(String(d),bx,by+fs*.05)}}}
function hgPenDraw(c,W,H,M){const q=HG.q;if(!q||!q.pnq)return;const Q=q.pnq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const S=Math.min(W*.6,bh*.66),cx=W/2,cy=y0+bh*.44;
 if(Q.ty==='which'){const s=Math.min(W*.27,bh*.44);Q.F.forEach((f,i)=>{const x=W*(.19+i*.31),y=y0+bh*.46,bad=done&&i===Q.bi;
   hgPnDraw(c,f,x,y,s,M,{ring:bad?f.odd:null});const t=hgT('Picture ','బొమ్మ ')+(i+1)+(done?(bad?' ✗':' ✓'):'');c.fillStyle=bad?'#FF8A80':'#FFF59D';hgFitF(c,t,M*.04,W*.29,900);c.fillText(t,x,y0+bh*.12)})}
 else{const f=Q.f,o={lab:Q.ty!=='count'&&Q.ty!=='most',big:Q.kid};
  if(Q.ty==='count'){o.star=Q.s;if(done){o.hi=f.e.map((l,k)=>l.indexOf(Q.s)>=0?k:-1).filter(k=>k>=0)}}
  if(Q.ty==='most'){o.col={};Q.sel.forEach((i,k)=>o.col[i]=Q.col[k]);if(done)o.deg=1}
  if(Q.ty==='can'||Q.ty==='start'){if(done){o.deg=1;if(f.odd.length<=2)o.nums=hgPnPath(f,Q.ty==='start'?Q.a:f.odd.length?f.odd[0]:0);else o.ring=f.odd}}
  if(Q.ty==='fix'&&done){o.add=Q.r;o.deg=1}
  hgPnDraw(c,f,cx,cy,S,M,o);
  if(Q.ty==='count'&&done){const X=i=>[cx+(f.p[i][0]-.5)*S,cy+(f.p[i][1]-.5)*S],fs=Math.max(11,S*.07);c.font=`900 ${Math.round(fs)}px system-ui`;
   o.hi.forEach((k,n)=>{const l=f.e[k],[a,b]=[X(l[0]),X(l[1])],t=l[0]===Q.s?.3:.7,mx=a[0]+(b[0]-a[0])*t,my=a[1]+(b[1]-a[1])*t;c.fillStyle='#1F2A44';c.beginPath();c.arc(mx,my,fs*.75,0,7);c.fill();c.fillStyle='#FFF59D';c.fillText(String(n+1),mx,my+fs*.05)})}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='count'?hgT('👆 Touch each line at the ⭐ dot','👆 ⭐ చుక్క దగ్గర ప్రతి గీతనూ తాకు'):Q.ty==='most'?hgT('👆 Count the lines at each coloured dot','👆 ప్రతి రంగు చుక్క దగ్గర గీతలు లెక్కపెట్టు')
  :Q.ty==='can'?hgT('🤔 Count the lines at every dot – odd or even?','🤔 ప్రతి చుక్క దగ్గర గీతలు – బేసా, సరా?'):Q.ty==='start'?hgT('🤔 Which dots have an odd number of lines?','🤔 ఏ చుక్కలకు బేసి సంఖ్యలో గీతలు?')
  :Q.ty==='which'?hgT('🔍 Look for dots with 3 lines','🔍 3 గీతలున్న చుక్కల కోసం చూడు'):hgT('✏️ Which new line fixes the odd dots?','✏️ ఏ కొత్త గీత బేసి చుక్కలను సరి చేస్తుంది?');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.042:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
