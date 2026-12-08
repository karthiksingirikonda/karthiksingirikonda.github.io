/* 🏠 Home Game "cmap" – loaded on demand by home.js (needs home/hg.js first). */
/* 🖍️ Colour the Map: parts (countries) that share a side must have different colours; parts that meet only at a corner may match. Stomp the answer.
   Ditya: a little map with one empty part – it touches two colours, so which colour must it be? (trap: a neighbour's colour),
   and how many parts touch the ⭐ part? (trap: counting every part on the map). The choices are read out.
   Yuvaan: two white countries X and Y side by side – Y is forced first, then X (trap: the colour that looks free for X if you forget Y),
   the fewest colours that colour the whole map (trap: corners do not count – a chessboard needs only 2), and a coloured map with one
   mistake – which two neighbours match? (trap: a same-colour pair that meets only at a corner).
   Before the answer the map shows only the question; after it the missing colours are filled and the parts asked about glow. */
const HG_MCC=[['#E53935','red','ఎరుపు'],['#1E88E5','blue','నీలం'],['#43A047','green','ఆకుపచ్చ'],['#FB8C00','orange','నారింజ']];
/* maps drawn on a grid: the same letter = the same part */
const HG_MCD=[['AABB','ACCB','DDEE'],['ABBC','ADDC','EEDC'],['AABC','DDBC','DEEE'],['ABBB','ACDD','ECCD'],['ABCC','ABDD','EEED'],['AABB','CDDB','CCEE']];
const HG_MCY=[['AABCC','AABCC','DDBEE','DDFFE'],['AABBC','AABBC','DDEEC','DDEEC'],['ABBCC','ABDDC','AEEDF','GGEFF'],['AABBC','DDEBC','DFEEG','HFFGG'],
 ['ABBCC','ABDDC','EEDFF','GEHHF'],['AABCC','DDBEE','DDFEE','GGFHH'],['ABBCC','AABCD','EEFFD','EGGFD'],['AABCC','AABCC','DEEFF','DEEFF'],['AABBB','CABDD','CCEED','FFEGG'],
 ['AABBC','AABBC','DDEEF','DDEEF'],['AABBB','AABBB','CCDDD','CCDDD'],['AABB','CCDD','EEFF'],['ABC','DEF','GHI'],
 ['AAAAA','BEEEC','BEEEC','BBBCC','FFGGG'],['ABBBB','AEEEC','AEEEC','AAACC','DDFFF'],['AAAAA','BEEEC','BEEEC','BBBCC']];
const hgMcCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const HG_MCM={};
/* a map: cells → part numbers, side neighbours (nb), corner-only touches (cor), a label cell for every part, its fewest colours (chi) */
function hgMcMap(t){if(Math.random()<.5)t=t.slice().reverse();if(Math.random()<.5)t=t.map(r=>r.split('').reverse().join(''));const key=t.join('/');if(HG_MCM[key])return HG_MCM[key];
 const R=t.length,C=t[0].length,ids={},cell=[];let n=0;for(let r=0;r<R;r++){cell.push([]);for(let c=0;c<C;c++){const ch=t[r][c];if(!(ch in ids))ids[ch]=n++;cell[r].push(ids[ch])}}
 const adj=[...Array(n)].map(()=>Array(n).fill(0)),cor=[...Array(n)].map(()=>Array(n).fill(0));
 for(let r=0;r<R;r++)for(let c=0;c<C;c++){const a=cell[r][c];
  [[0,1],[1,0]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;if(rr<R&&cc<C&&cell[rr][cc]!==a)adj[a][cell[rr][cc]]=adj[cell[rr][cc]][a]=1});
  [[1,1],[1,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;if(rr<R&&cc>=0&&cc<C&&cell[rr][cc]!==a)cor[a][cell[rr][cc]]=cor[cell[rr][cc]][a]=1})}
 const lab=[];for(let i=0;i<n;i++){const cs=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++)if(cell[r][c]===i)cs.push([r+.5,c+.5]);
  const mr=cs.reduce((a,x)=>a+x[0],0)/cs.length,mc=cs.reduce((a,x)=>a+x[1],0)/cs.length;lab.push(cs.slice().sort((a,b)=>Math.hypot(a[0]-mr,a[1]-mc)-Math.hypot(b[0]-mr,b[1]-mc))[0])}
 const m={R,C,n,cell,adj,lab,nb:[...Array(n).keys()].map(i=>[...Array(n).keys()].filter(j=>adj[i][j])),cor:[...Array(n).keys()].map(i=>[...Array(n).keys()].filter(j=>cor[i][j]&&!adj[i][j]))};
 m.chi=1;while(!hgMcCols(m,m.chi).length)m.chi++;return HG_MCM[key]=m}
/* every way to colour the map with k colours so that no two side neighbours match; fix[i] ≥ 0 keeps a part's colour */
function hgMcCols(m,k,fix){const out=[],col=Array(m.n).fill(-1);
 (function go(i){if(out.length>4000)return;if(i===m.n){out.push(col.slice());return}const f=fix&&fix[i]>=0?[fix[i]]:[...Array(k).keys()];
  for(const x of f){if(m.nb[i].some(j=>j<i&&col[j]===x))continue;col[i]=x;go(i+1)}col[i]=-1})(0);return out}
const hgMcL=i=>'ABCDEFGHI'[i];
/* "red and blue" / "ఎరుపు, నీలం" */
const hgMcList=a=>hgT(a.length===1?a[0][0]:a.slice(0,-1).map(x=>x[0]).join(', ')+' and '+a[a.length-1][0],a.map(x=>x[1]).join(', '));
const hgMcLet=a=>hgT(a.length===1?a[0]:a.slice(0,-1).join(', ')+' and '+a[a.length-1],a.join(', '));
function hgCmapQ(){if(!HG)return;const kid=HG.kid,r=Math.random(),want=[2,3,3,4][hgRnd(0,3)];let Q=null;
 const CN=i=>hgT(HG_MCC[i][1],HG_MCC[i][2]),CW=i=>[HG_MCC[i][1],HG_MCC[i][2]],col3=[0,1,2].map(i=>({l:hgT(hgMcCap(HG_MCC[i][1]),HG_MCC[i][2]),ans:'k'+i,c:HG_MCC[i][0]}));
 for(let tries=0;tries<300&&!Q;tries++){
  if(kid){const m=hgMcMap(hgPick(HG_MCD,1)[0]),P=hgPick(hgMcCols(m,3),1)[0];
   if(r<.5){const cand=[...Array(m.n).keys()].filter(b=>new Set(m.nb[b].map(j=>P[j])).size===2);if(!cand.length)continue;
    const b=hgPick(cand,1)[0],nc=[...new Set(m.nb[b].map(j=>P[j]))].sort();
    Q={ty:'fill',m,P,b,nc,right:'k'+P[b],opts:col3,noShuf:1,q:hgT('Which colour for the empty part?','ఖాళీ భాగానికి ఏ రంగు?'),
     say:hgT('Parts that touch along a side must not have the same colour. Which colour can the empty part have?','పక్కపక్కనే ఆనుకుని ఉన్న భాగాలకు ఒకే రంగు ఉండకూడదు. ఖాళీ భాగానికి ఏ రంగు వేయొచ్చు?'),
     why:hgT('The empty part touches '+hgMcList(nc.map(CW))+' parts, so it must be '+CN(P[b])+'!','ఖాళీ భాగం '+hgMcList(nc.map(CW))+' భాగాలను ఆనుకుని ఉంది – అందుకే దానికి '+CN(P[b])+' రంగే వేయాలి!'),
     dt:hgT(hgMcCap(HG_MCC[P[b]][1])+' – it matches no neighbour',CN(P[b])+' – ఏ పక్క భాగంతోనూ కలవదు')}}
   else{const cand=[...Array(m.n).keys()].filter(b=>m.nb[b].length>=2&&m.nb[b].length<=4),s=hgPick(cand,1)[0],n=m.nb[s].length,o=[n];
    [m.n-1,n+1,n-1,n+2].forEach(v=>{if(o.length<3&&v>=1&&o.indexOf(v)<0)o.push(v)});
    Q={ty:'count',m,P,s,n,right:String(n),opts:o.map(v=>({l:String(v),ans:String(v)})),q:hgT('How many parts touch the star part?','నక్షత్రం భాగాన్ని ఎన్ని భాగాలు ఆనుకుని ఉన్నాయి?'),
     say:hgT('Count the parts that touch the star part along a side. How many parts?','నక్షత్రం ఉన్న భాగాన్ని పక్కగా ఆనుకుని ఉన్న భాగాలను లెక్కపెట్టు. ఎన్ని భాగాలు?'),
     why:hgT(n+' parts touch the star part along a side'+(m.n-1>n?' – the '+(m.n-1-n===1?'other part does':'other parts do')+' not touch it.':'.'),
      'నక్షత్రం భాగాన్ని '+n+' భాగాలు పక్కగా ఆనుకుని ఉన్నాయి'+(m.n-1>n?' – మిగతావి దాన్ని ఆనుకోవు.':'.')),
     dt:hgT(n+' parts touch it',n+' భాగాలు ఆనుకుని ఉన్నాయి')}}}
  else{const t=r<.36?'chain':r<.68?'min':'pair',mk=()=>hgMcMap(hgPick(HG_MCY,1)[0]);
   if(t==='chain'){const m=mk();if(m.chi>3)continue;const P=hgPick(hgMcCols(m,3),1)[0],pr=[];
    for(let x=0;x<m.n;x++)for(const y of m.nb[x]){const Sy=new Set(m.nb[y].filter(j=>j!==x).map(j=>P[j])),Sx=new Set(m.nb[x].filter(j=>j!==y).map(j=>P[j]));
     if(Sy.size===2&&Sx.size===1&&!Sx.has(P[y]))pr.push([x,y])}
    if(!pr.length)continue;const[x,y]=hgPick(pr,1)[0],fix=P.map((v,i)=>i===x||i===y?-1:v);if(hgMcCols(m,3,fix).length!==1)continue;
    const sy=[...new Set(m.nb[y].filter(j=>j!==x).map(j=>P[j]))].sort(),sx=[...new Set(m.nb[x].filter(j=>j!==y).map(j=>P[j]))];
    Q={ty:t,m,P,x,y,sy,sx,right:'k'+P[x],opts:col3,noShuf:1,q:hgT('What colour must X be?','X ఏ రంగులో ఉండాలి?'),
     say:hgT('Countries that share a side must have different colours. X and Y are still white. What colour must X be?','పక్కపక్కనే ఆనుకుని ఉన్న దేశాలకు వేర్వేరు రంగులు ఉండాలి. X, Y ఇంకా తెల్లగానే ఉన్నాయి. X ఏ రంగులో ఉండాలి?'),
     why:hgT('Y touches '+hgMcList(sy.map(CW))+', so Y must be '+CN(P[y])+'. X touches '+CN(sx[0])+' – and Y, which is '+CN(P[y])+' – so X must be '+CN(P[x])+'!',
      'Y '+hgMcList(sy.map(CW))+' దేశాలను ఆనుకుని ఉంది – అందుకే Y '+CN(P[y])+'. X '+CN(sx[0])+' దేశాన్నీ, '+CN(P[y])+' Y నీ ఆనుకుని ఉంది – అందుకే X '+CN(P[x])+'!'),
     dt:hgT('Y is '+CN(P[y])+', so X is '+CN(P[x]),'Y '+CN(P[y])+', అందుకే X '+CN(P[x]))}}
   else if(t==='min'){const m=mk();if(m.chi!==want)continue;const S=hgPick(hgMcCols(m,want),1)[0];let why;
    if(want===2){const g=[0,1].map(k=>[...Array(m.n).keys()].filter(i=>S[i]===k).map(hgMcL)),cr=[...Array(m.n).keys()].some(i=>m.cor[i].some(j=>S[j]===S[i]));
     why=hgT('Just 2 colours are enough: '+hgMcLet(g[0])+' '+(g[0].length===1?'is':'are')+' '+CN(0)+', '+hgMcLet(g[1])+' '+(g[1].length===1?'is':'are')+' '+CN(1)+'. No two neighbours match'+(cr?' – countries that meet only at a corner may share a colour.':'.'),
      '2 రంగులు చాలు: '+hgMcLet(g[0])+' '+CN(0)+', '+hgMcLet(g[1])+' '+CN(1)+'. ఏ రెండు పక్క దేశాలూ ఒకే రంగులో లేవు'+(cr?' – మూలలో మాత్రమే కలిసే దేశాలకు ఒకే రంగు ఉండొచ్చు.':'.'))}
    else{let best=null;const ix=[...Array(m.n).keys()];
     if(want===3){for(const a of ix)for(const b of m.nb[a])for(const c of m.nb[b])if(a<b&&b<c&&m.adj[a][c])best=best||[a,b,c]}
     else{for(const a of ix)for(const b of m.nb[a])for(const c of m.nb[b])for(const d of m.nb[c])if(a<b&&b<c&&c<d&&m.adj[a][c]&&m.adj[a][d]&&m.adj[b][d])best=best||[a,b,c,d]}
     if(!best)continue;const L=best.map(hgMcL);
     why=want===3?hgT(hgMcLet(L)+' all touch each other, so 2 colours are not enough – but 3 colours do the job!',hgMcLet(L)+' మూడూ ఒకదానికొకటి ఆనుకుని ఉన్నాయి – అందుకే 2 రంగులు సరిపోవు, కానీ 3 రంగులు సరిపోతాయి!')
      :hgT(hgMcLet(L)+' all touch each other, so they need 4 different colours!',hgMcLet(L)+' నాలుగూ ఒకదానికొకటి ఆనుకుని ఉన్నాయి – అందుకే 4 వేర్వేరు రంగులు కావాలి!')}
    Q={ty:t,m,S,want,right:String(want),opts:['2','3','4'].map(v=>({l:v,ans:v})),noShuf:1,q:hgT('Fewest colours so that no neighbours match?','పక్క దేశాలు ఒకే రంగులో ఉండకూడదు – కనీసం ఎన్ని రంగులు?'),
     say:hgT('Countries that share a side need different colours. Countries that meet only at a corner may match. What is the fewest colours we need?','పక్కపక్కనే ఆనుకుని ఉన్న దేశాలకు వేర్వేరు రంగులు కావాలి. మూలలో మాత్రమే కలిసే దేశాలకు ఒకే రంగు ఉండొచ్చు. కనీసం ఎన్ని రంగులు కావాలి?'),
     why,dt:hgT(want+' colours','కనీసం '+want+' రంగులు')}}
   else{const m=mk();if(m.chi>3||!m.cor.some(a=>a.length))continue;const P0=hgPick(hgMcCols(m,3),1)[0],E=[];for(let u=0;u<m.n;u++)m.nb[u].forEach(v=>E.push([u,v]));
    const[u,v]=hgPick(E,1)[0],P=P0.slice();P[v]=P0[u];if(m.nb[v].some(w=>w!==u&&P[w]===P[v]))continue;
    const ix=[...Array(m.n).keys()],CS=[];ix.forEach(a=>m.cor[a].forEach(b=>{if(a<b&&P[a]===P[b])CS.push([a,b])}));if(!CS.length)continue;
    const far=[];ix.forEach(a=>ix.forEach(b=>{if(a<b&&!m.adj[a][b]&&m.cor[a].indexOf(b)<0&&P[a]===P[b])far.push([a,b])}));
    const dif=[];ix.forEach(a=>m.nb[a].forEach(b=>{if(a<b&&P[a]!==P[b])dif.push([a,b])}));
    const tr=hgPick(CS,1)[0],t2=hgPick(far.length&&Math.random()<.6?far:dif,1)[0];if(!t2)continue;
    const pl=p=>{const s=p.slice().sort((a,b)=>a-b);return{l:hgT(hgMcL(s[0])+' and '+hgMcL(s[1]),hgMcL(s[0])+', '+hgMcL(s[1])),ans:'p'+s[0]+'_'+s[1]}},R=pl([u,v]),Tr=pl(tr),
     a=[u,v].sort((x,y)=>x-y).map(hgMcL),b=tr.map(hgMcL);
    Q={ty:t,m,P,u,v,tr,right:R.ans,opts:[R,Tr,pl(t2)],q:hgT('Which two neighbours have the same colour?','ఏ రెండు పక్క దేశాలు ఒకే రంగులో ఉన్నాయి?'),
     say:hgT('Someone made one mistake: two countries that share a side have the same colour. Countries that meet only at a corner are allowed to match. Which two?','ఎవరో ఒక పొరపాటు చేశారు: పక్కపక్కనే ఆనుకుని ఉన్న రెండు దేశాలకు ఒకే రంగు వేశారు. మూలలో మాత్రమే కలిసే దేశాలకు ఒకే రంగు ఉండొచ్చు. ఆ రెండు ఏవి?'),
     why:hgT(a[0]+' and '+a[1]+' share a side and are both '+CN(P[u])+' – that is the mistake! '+b[0]+' and '+b[1]+' are both '+CN(P[tr[0]])+' too, but they only meet at a corner, and that is allowed.',
      a[0]+', '+a[1]+' పక్కపక్కనే ఆనుకుని ఉన్నాయి, రెండూ '+CN(P[u])+' రంగులో ఉన్నాయి – అదే పొరపాటు! '+b[0]+', '+b[1]+' కూడా '+CN(P[tr[0]])+' రంగులోనే ఉన్నాయి, కానీ అవి మూలలో మాత్రమే కలుస్తాయి – అది తప్పు కాదు.'),
     dt:hgT(a[0]+' and '+a[1]+' share a side',a[0]+', '+a[1]+' పక్కపక్కనే ఉన్నాయి')}}}}
 if(!Q){HG.tm=setTimeout(hgCmapQ,50);return}
 if(!Q.noShuf)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,2);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,mcq:Q,wait:0};document.getElementById('hgQ').textContent='🖍️ '+Q.q;
 sayFree(Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
function hgCmapDraw(c,W,H,M){const q=HG.q;if(!q||!q.mcq)return;const Q=q.mcq,m=Q.m,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const aw=W*.84,ah=bh*.8,s=Math.min(aw/m.C,ah/m.R),ox=W/2-s*m.C/2,oy=y0+bh*.05+(ah-s*m.R)/2,WH='#ECEFF1',GR='#B0BEC5',
  fc=i=>{const P=Q.P;if(Q.ty==='fill')return i===Q.b&&!done?WH:HG_MCC[P[i]][0];if(Q.ty==='chain')return(i===Q.x||i===Q.y)&&!done?WH:HG_MCC[P[i]][0];
   if(Q.ty==='min')return done?HG_MCC[Q.S[i]][0]:GR;return HG_MCC[P[i]][0]};
 for(let r=0;r<m.R;r++)for(let cc=0;cc<m.C;cc++){c.fillStyle=fc(m.cell[r][cc]);c.fillRect(ox+cc*s-.5,oy+r*s-.5,s+1,s+1)}
 /* borders: thick dark lines between different parts and round the outside */
 const lw=Math.max(2,s*.07),edge=(f,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();
  for(let r=0;r<m.R;r++)for(let cc=0;cc<m.C;cc++){const a=m.cell[r][cc],x=ox+cc*s,y=oy+r*s,o=(rr,c2)=>rr<0||c2<0||rr>=m.R||c2>=m.C?-1:m.cell[rr][c2];
   if(!f(a))continue;[[o(r-1,cc),x,y,x+s,y],[o(r+1,cc),x,y+s,x+s,y+s],[o(r,cc-1),x,y,x,y+s],[o(r,cc+1),x+s,y,x+s,y+s]].forEach(([b,x1,y1,x2,y2])=>{if(b!==a&&(f===hgMcAll||!f(b))){c.moveTo(x1,y1);c.lineTo(x2,y2)}})}c.stroke()};
 edge(hgMcAll,'#263238',lw);
 let glow=[];if(done){if(Q.ty==='count')glow=m.nb[Q.s];else if(Q.ty==='pair')glow=[Q.u,Q.v];else if(Q.ty==='chain')glow=[Q.x,Q.y];else if(Q.ty==='fill')glow=[Q.b]}
 glow.forEach(g=>edge(a=>a===g,'#FFD54F',lw*1.5));
 const badge=(i,t,bg,fg,k)=>{const L=m.lab[i],x=ox+L[1]*s,y=oy+L[0]*s,rr=Math.min(s*.3,M*.05)*(k||1);c.fillStyle=bg;c.beginPath();c.arc(x,y,rr,0,7);c.fill();
  c.fillStyle=fg;c.font=`900 ${Math.round(rr*1.25)}px system-ui,"Noto Color Emoji"`;c.fillText(t,x,y+rr*.06)};
 if(Q.ty==='fill'&&!done)badge(Q.b,'?','#FFD54F','#1F2A44');
 else if(Q.ty==='count'){badge(Q.s,'⭐','#ffffffcc','#1F2A44',1.1);if(done)m.nb[Q.s].forEach((j,k)=>badge(j,String(k+1),'#FFFDF6','#1F2A44'))}
 else if(Q.ty==='chain'){badge(Q.x,'X','#FFFDF6','#1F2A44');badge(Q.y,'Y','#FFFDF6','#1F2A44')}
 else if(Q.ty==='min'||Q.ty==='pair')for(let i=0;i<m.n;i++)badge(i,hgMcL(i),'#FFFDF6','#1F2A44',.85);
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='fill'?hgT('👀 Look at the colours next to it','👀 పక్కన ఉన్న రంగులు చూడు'):Q.ty==='count'?hgT('👀 Count the parts that share a side','👀 పక్కగా ఆనుకున్న భాగాలు లెక్కపెట్టు')
  :Q.ty==='chain'?hgT('🤔 Which one can you colour first – X or Y?','🤔 ముందు దేనికి రంగు తెలుస్తుంది – X కా, Y కా?'):hgT('🤔 A corner touch does not count','🤔 మూలలో తాకడం లెక్కలోకి రాదు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.045:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
function hgMcAll(){return true}
