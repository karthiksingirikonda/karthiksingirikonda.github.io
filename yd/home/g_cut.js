/* 🏠 Home Game "cut" – loaded on demand by home.js (needs home/hg.js first). */
/* ✂️ Cut It Up! A roti (round) or a cake (square) is cut along straight lines that go right across it.
   Ditya: how many pieces? (1–3 cuts: cuts that cross make more pieces, cuts side by side or that meet outside make fewer) and which of three
   cuts makes 2 pieces the same size (only the cut through the middle). The choices are read out.
   Yuvaan: how many pieces after 3 or 4 cuts? (traps: "cuts + 1", every cut crossing every other, and three cuts through one point),
   which new dashed cut makes the most pieces? (trap: a cut through a crossing point, or the longest cut), and the fewest straight cuts for
   N pieces (traps: strips need N − 1 cuts, pizza cuts need N ÷ 2). The rule: every cut adds 1 piece, plus 1 for every place where it
   crosses an earlier cut. The pieces are worked out exactly (each piece is the shape clipped by one side of every cut), each piece is
   big enough to see, crossing points are clearly inside or clearly outside, and two crossing points are either the same or clearly apart.
   After the answer every piece gets its own colour and number. */
const HG_CTC=['#FFCDD2','#C8E6C9','#BBDEFB','#FFF59D','#E1BEE7','#FFE0B2','#B2EBF2','#F8BBD0','#DCEDC8','#D1C4E9','#FFECB3','#B3E5FC'];
const HG_CTK=['#E53935','#1E88E5','#43A047'];
const hgCtNm=(sh,cap)=>sh==='roti'?hgT(cap?'The roti':'the roti','రొట్టె'):hgT(cap?'The cake':'the cake','కేక్');
const hgCtN=(n,en1,en,te,te1)=>n+' '+hgT(n===1?en1:en,n===1&&te1?te1:te);
const hgCtTe=(sh,k)=>sh==='roti'?{o:'రొట్టెను',d:'రొట్టెకు'}[k]:{o:'కేక్‌ను',d:'కేక్‌కు'}[k];
/* the shape as a polygon in a 1 × 1 box, and how deep a point is inside it (negative = outside) */
function hgCtShape(sh){if(sh==='roti'){const P=[];for(let i=0;i<96;i++){const a=i/96*Math.PI*2;P.push([.5+.46*Math.cos(a),.5+.46*Math.sin(a)])}return P}
 return[[.08,.08],[.92,.08],[.92,.92],[.08,.92]]}
const hgCtDep=(sh,p)=>sh==='roti'?.46-Math.hypot(p[0]-.5,p[1]-.5):Math.min(p[0]-.08,.92-p[0],p[1]-.08,.92-p[1]);
/* a straight cut: angle a (0…π) through point p; side(q) = n·q − c */
function hgCtLine(p,a){a=((a%Math.PI)+Math.PI)%Math.PI;const n=[-Math.sin(a),Math.cos(a)];return{a,n,c:n[0]*p[0]+n[1]*p[1]}}
const hgCtSide=(l,q)=>l.n[0]*q[0]+l.n[1]*q[1]-l.c;
function hgCtClip(P,l,s){const o=[];for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length],da=s*hgCtSide(l,A),db=s*hgCtSide(l,B);
  if(da>=0)o.push(A);if(da*db<0){const t=da/(da-db);o.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}return o}
function hgCtArea(P){let a=0,x=0,y=0;for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length],k=A[0]*B[1]-B[0]*A[1];a+=k;x+=(A[0]+B[0])*k;y+=(A[1]+B[1])*k}
 return a?{a:Math.abs(a/2),c:[x/(3*a),y/(3*a)]}:{a:0,c:[0,0]}}
/* every piece: the shape on one side of each cut */
function hgCtRegions(P,Ls){const R=[];for(let m=0;m<(1<<Ls.length);m++){let Q=P;for(let i=0;i<Ls.length&&Q.length>2;i++)Q=hgCtClip(Q,Ls[i],(m>>i)&1?1:-1);
  if(Q.length>2){const A=hgCtArea(Q);if(A.a>1e-7)R.push({P:Q,a:A.a,c:A.c})}}return R}
/* where the cut goes across the shape (two ends) */
function hgCtChord(l,P){const t=[Math.cos(l.a),Math.sin(l.a)],X=[];
 for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length],da=hgCtSide(l,A),db=hgCtSide(l,B);if(da*db<=0&&da!==db){const k=da/(da-db);X.push([A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k])}}
 if(X.length<2)return null;X.sort((p,q)=>(p[0]*t[0]+p[1]*t[1])-(q[0]*t[0]+q[1]*t[1]));return[X[0],X[X.length-1]]}
function hgCtMeet(l1,l2){const d=l1.n[0]*l2.n[1]-l1.n[1]*l2.n[0];if(Math.abs(d)<1e-9)return null;return[(l1.c*l2.n[1]-l2.c*l1.n[1])/d,(l1.n[0]*l2.c-l2.n[0]*l1.c)/d]}
/* null unless the picture is clear; else {ch, pts (crossing points inside), R (pieces), add (new pieces for each cut in order), xs (crossing places of each cut)} */
function hgCtCheck(sh,Ls,minA){const P=hgCtShape(sh),ch=Ls.map(l=>hgCtChord(l,P));if(ch.some(c=>!c||Math.hypot(c[1][0]-c[0][0],c[1][1]-c[0][1])<.3))return null;
 for(let i=0;i<Ls.length;i++)for(let j=i+1;j<Ls.length;j++)for(const p of ch[i])for(const q of ch[j])if(Math.hypot(p[0]-q[0],p[1]-q[1])<.06)return null;
 const pts=[];for(let i=0;i<Ls.length;i++)for(let j=i+1;j<Ls.length;j++){const s=Math.abs(Math.sin(Ls[i].a-Ls[j].a));
  if(s<1e-9){if(Math.abs(Ls[i].c-Ls[j].c)<.12)return null;continue}if(s<Math.sin(Math.PI/9))return null;
  const p=hgCtMeet(Ls[i],Ls[j]),d=hgCtDep(sh,p);if(d>=.06)pts.push({p,i,j});else if(d>-.025)return null}
 for(let a=0;a<pts.length;a++)for(let b=a+1;b<pts.length;b++){const d=Math.hypot(pts[a].p[0]-pts[b].p[0],pts[a].p[1]-pts[b].p[1]);if(d>1e-7&&d<.07)return null}
 const R=hgCtRegions(P,Ls),A=hgCtArea(P).a;if(minA&&R.some(r=>r.a<minA*A))return null;
 const xs=Ls.map((l,k)=>{const u=[];pts.filter(x=>x.j===k).forEach(x=>{if(!u.some(q=>Math.hypot(q[0]-x.p[0],q[1]-x.p[1])<1e-7))u.push(x.p)});return u.length}),add=xs.map(x=>x+1);
 if(1+add.reduce((s,x)=>s+x,0)!==R.length)return null;
 return{ch,pts,R,xs,add}}
/* L cuts: each new cut is at random, side by side with an earlier cut, or through a crossing point already there */
function hgCtGen(sh,L,par,thr,rad){const Ls=[];for(let k=0;k<L;k++){const r=Math.random();let l;
  if(k&&r<par){const o=Ls[hgRnd(0,k-1)],sh2=(Math.random()<.5?-1:1)*(.15+Math.random()*.15);l={a:o.a,n:o.n,c:o.c+sh2}}
  else if(k>=2&&r<par+thr){const X=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){const p=hgCtMeet(Ls[i],Ls[j]);if(p&&hgCtDep(sh,p)>=.1)X.push(p)}
   if(X.length)l=hgCtLine(X[hgRnd(0,X.length-1)],Math.random()*Math.PI)}
  if(!l){const an=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*(rad||.26);l=hgCtLine([.5+d*Math.cos(an),.5+d*Math.sin(an)],Math.random()*Math.PI)}
  Ls.push(l)}return Ls}
const hgCtMax=k=>1+k*(k+1)/2;
/* "Cut 1: 2 pieces. Cut 2 crosses at 1 place: +2 → 4." */
function hgCtSteps(K){return K.add.map((a,k)=>{const tot=1+K.add.slice(0,k+1).reduce((s,x)=>s+x,0);
 if(!k)return hgT('Cut 1: 2 pieces.','1వ కోత: 2 ముక్కలు.');
 return K.xs[k]?hgT('Cut '+(k+1)+' crosses at '+hgCtN(K.xs[k],'place','places','చోట్ల','చోట')+': '+a+' more makes '+tot+'.',(k+1)+'వ కోత '+hgCtN(K.xs[k],'','','చోట్ల','చోట')+' దాటుతుంది: ఇంకా '+a+', మొత్తం '+tot+'.')
  :hgT('Cut '+(k+1)+' crosses nothing inside: 1 more makes '+tot+'.',(k+1)+'వ కోత లోపల దేన్నీ దాటదు: ఇంకా 1, మొత్తం '+tot+'.')}).join(' ')}
const hgCtRule=()=>hgT('Every cut adds 1 piece, plus 1 for every place where it crosses an earlier cut.','ప్రతి కోత 1 ముక్క పెంచుతుంది, ముందు కోతను దాటిన ప్రతి చోటుకీ ఇంకో 1.');
function hgCutQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<3000&&!Q;tries++){const sh=Math.random()<.55?'roti':'cake',base={sh};
  if(kid&&rr<.62){/* Ditya: how many pieces? */
   const L=[1,2,2,2,3,3][hgRnd(0,5)],Ls=hgCtGen(sh,L,.4,.5,.22),K=hgCtCheck(sh,Ls,.06);if(!K||K.R.length>6)continue;const n=K.R.length,X=K.pts.length;
   const tr=[L+1,n+1,n-1,n+2].filter(v=>v>=2&&v!==n);const o=[n].concat([...new Set(tr)].slice(0,2)).sort((a,b)=>a-b);if(o.length<3)continue;
   Q=Object.assign(base,{ty:'count',Ls,K,right:String(n),opts:o.map(v=>({l:String(v),ans:String(v)})),
    q:hgT('How many pieces?','ఎన్ని ముక్కలు?'),
    say:hgT('We cut '+hgCtNm(sh)+' along the dark '+(L===1?'line':'lines')+'. How many pieces are there?',hgCtTe(sh,'o')+' నల్ల గీత'+(L===1?'':'ల')+' వెంట కోశాం. ఎన్ని ముక్కలు అయ్యాయి?'),
    why:(L===1?hgT('One cut makes 2 pieces.','ఒక్క కోతకి 2 ముక్కలు.')
     :X?hgT('The cuts cross inside, and crossing cuts make more pieces.','కోతలు లోపల దాటుకుంటున్నాయి – దాటే కోతలు ఎక్కువ ముక్కలు చేస్తాయి.')
     :hgT('The cuts do not cross inside, so '+L+' cuts make '+n+' pieces.','కోతలు లోపల దాటుకోవు, అందుకే '+L+' కోతలకు '+n+' ముక్కలు.'))+' '+hgT('Count them: ','లెక్కపెట్టు: ')+[...Array(n).keys()].map(i=>i+1).join(', ')+'.',
    dt:hgT(n+' pieces',n+' ముక్కలు')})}
  else if(kid){/* Ditya: which cut makes 2 pieces the same size? */
   const ri=hgRnd(0,2),Ls=[0,1,2].map(i=>{const a=Math.random()*Math.PI;if(i===ri)return hgCtLine([.5,.5],a);const d=.15+Math.random()*.13,b=Math.random()*Math.PI*2;return hgCtLine([.5+d*Math.cos(b),.5+d*Math.sin(b)],a)});
   const P=hgCtShape(sh),K=Ls.map(l=>{const R=hgCtRegions(P,[l]);return R.length===2?R:null});if(K.some(x=>!x))continue;
   if(K.some((R,i)=>i!==ri&&Math.min(R[0].a,R[1].a)>.36*(R[0].a+R[1].a)))continue;
   const nm=i=>hgT(HG_CN[HG_CTK[i]][0],HG_CN[HG_CTK[i]][1]);
   Q=Object.assign(base,{ty:'half',Ls,K,right:'c'+ri,a:ri,opts:[0,1,2].map(i=>({l:hgT(nm(i)[0].toUpperCase()+nm(i).slice(1),nm(i)),ans:'c'+i,c:HG_CTK[i]})),
    q:hgT('Which cut makes 2 pieces the same size?','ఏ కోత రెండు సమాన ముక్కలు చేస్తుంది?'),
    say:hgT('Look at the three '+(sh==='roti'?'rotis':'cakes')+'. Which cut makes 2 pieces the same size?','మూడు '+(sh==='roti'?'రొట్టెలు':'కేకులు')+' చూడు. ఏ కోత రెండు సమాన ముక్కలు చేస్తుంది?'),
    why:hgT('The '+nm(ri)+' cut goes right through the middle, so both pieces are the same size. The other cuts miss the middle – one piece is big and one is small.',nm(ri)+' కోత సరిగ్గా మధ్యలో నుంచి వెళ్తుంది, అందుకే రెండు ముక్కలూ సమానం. మిగతా కోతలు మధ్యను తప్పాయి – ఒక ముక్క పెద్దది, ఒకటి చిన్నది.'),
    dt:hgT('The '+nm(ri)+' cut – two same halves',nm(ri)+' కోత – రెండు సమాన సగాలు')})}
  else if(rr<.45){/* Yuvaan: how many pieces after 3 or 4 cuts? */
   const L=Math.random()<.55?3:4,Ls=hgCtGen(sh,L,.24,.3,.27),K=hgCtCheck(sh,Ls,.022);if(!K)continue;const n=K.R.length;
   const pair=1+L+K.pts.length,mx=hgCtMax(L);if(n===mx&&Math.random()<.65)continue;
   const tr=[pair,L+1,mx,n+1,n-1].filter(v=>v!==n&&v>=2),o=[n].concat([...new Set(tr)].slice(0,2)).sort((a,b)=>a-b);if(o.length<3)continue;
   Q=Object.assign(base,{ty:'count',Ls,K,right:String(n),opts:o.map(v=>({l:String(v),ans:String(v)})),
    q:hgT('How many pieces after these cuts?','ఈ కోతల తర్వాత ఎన్ని ముక్కలు?'),
    say:hgT(hgCtNm(sh,1)+' is cut along every dark line. How many pieces are there?',hgCtTe(sh,'o')+' ప్రతి నల్ల గీత వెంటా కోశాం. ఎన్ని ముక్కలు అయ్యాయి?'),
    why:hgCtRule()+' '+hgCtSteps(K)+(pair!==n?' '+hgT('Where three cuts meet at one point, that point counts only once.','మూడు కోతలు ఒకే చుక్క దగ్గర కలిస్తే, ఆ చోటు ఒక్కసారే లెక్క.'):''),
    dt:hgT(n+' pieces',n+' ముక్కలు')})}
  else if(rr<.78){/* Yuvaan: which new cut makes the most pieces? */
   const L0=Math.random()<.5?2:3,Ls=hgCtGen(sh,L0,.22,.2,.24),K0=hgCtCheck(sh,Ls,.03);if(!K0)continue;
   const X=K0.pts.map(x=>x.p),thru=X.length&&Math.random()<.7?hgRnd(0,2):-1;
   /* each dashed cut on its own must give a clear picture with the cuts already there */
   const C=[],KK=[];for(let i=0;i<3;i++)for(let t=0;t<60&&C.length===i;t++){let c;if(i===thru)c=hgCtLine(X[hgRnd(0,X.length-1)],Math.random()*Math.PI);
    else{const an=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*.3;c=hgCtLine([.5+d*Math.cos(an),.5+d*Math.sin(an)],Math.random()*Math.PI)}
    const k=hgCtCheck(sh,Ls.concat([c]),.014);if(k){C.push(c);KK.push(k)}}
   if(C.length<3)continue;
   /* the three dashed cuts must be easy to tell apart: ends apart, not nearly side by side, and not crossing each other right on a crossing point */
   const CE=KK.map(k=>k.ch[L0]);if(CE.some((e,i)=>CE.some((f,j)=>j>i&&(e.some(p=>f.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<.05))||Math.abs(Math.sin(C[i].a-C[j].a))<.26))))continue;
   if(C.some((c,i)=>C.some((e,j)=>{if(j<=i)return false;const m=hgCtMeet(c,e);return m&&hgCtDep(sh,m)>0&&KK[i].pts.concat(KK[j].pts).some(x=>Math.hypot(x.p[0]-m[0],x.p[1]-m[1])<.06)})))continue;
   const v=KK.map(k=>k.add[L0]),best=Math.max(...v);if(v.filter(x=>x===best).length!==1)continue;const a=v.indexOf(best);
   const len=KK.map(k=>{const c=k.ch[L0];return Math.hypot(c[1][0]-c[0][0],c[1][1]-c[0][1])}),longest=len.indexOf(Math.max(...len));
   const through=C.map((c,i)=>KK[i].xs[L0]<KK[i].pts.filter(p=>p.j===L0).length);if(!through.some(x=>x)&&longest===a)continue;
   const LT=['A','B','C'],tot=K0.R.length+best;
   const w=C.map((c,i)=>{const x=KK[i].xs[L0];return through[i]?hgT('Cut '+LT[i]+' goes through a crossing point, so it crosses at only '+hgCtN(x,'place','places','చోట్ల','చోట')+': '+v[i]+' more.',LT[i]+' కోత ఒక కలిసే చుక్క గుండా వెళ్తుంది, అందుకే '+hgCtN(x,'','','చోట్లనే','చోటనే')+' దాటుతుంది: ఇంకా '+v[i]+'.')
    :x?hgT('Cut '+LT[i]+' crosses at '+hgCtN(x,'place','places','చోట్ల','చోట')+': '+v[i]+' more.',LT[i]+' కోత '+hgCtN(x,'','','చోట్ల','చోట')+' దాటుతుంది: ఇంకా '+v[i]+'.'):hgT('Cut '+LT[i]+' crosses nothing inside: just 1 more.',LT[i]+' కోత లోపల దేన్నీ దాటదు: ఇంకా 1 మాత్రమే.')});
   Q=Object.assign(base,{ty:'best',Ls,K:K0,C,KK,v,a,right:'n'+a,opts:[0,1,2].map(i=>({l:LT[i],ans:'n'+i,c:HG_CTK[i]})),
    q:hgT('Which new cut makes the most pieces?','ఏ కొత్త కోత ఎక్కువ ముక్కలు చేస్తుంది?'),
    say:hgT(hgCtNm(sh,1)+' has '+hgCtN(L0,'cut','cuts','కోతలు')+' already. Which dashed cut, A, B or C, would make the most pieces?',hgCtTe(sh,'d')+' ఇప్పటికే '+L0+' కోతలు ఉన్నాయి. చుక్కల గీతల్లో A, B, C – ఏ కోత ఎక్కువ ముక్కలు చేస్తుంది?'),
    why:hgCtRule()+' '+w.join(' ')+' '+hgT('Cut '+LT[a]+' wins: '+tot+' pieces.',LT[a]+' కోత గెలిచింది: '+tot+' ముక్కలు.'),
    dt:hgT('Cut '+LT[a]+': '+tot+' pieces',LT[a]+' కోత: '+tot+' ముక్కలు')})}
  else{/* Yuvaan: fewest straight cuts for N pieces */
   const N=hgPick([5,6,7,7,8,9,10,11],1)[0];let c=1;while(hgCtMax(c)<N)c++;
   let Ls=null,K=null;for(let t=0;t<900&&!K;t++){Ls=hgCtGen(sh,c,.18,.12,.24);K=hgCtCheck(sh,Ls,.011);if(K&&K.R.length!==N)K=null}if(!K)continue;
   const tr=[N-1,Math.ceil(N/2),c+1,c-1,c+2].filter(v=>v!==c&&v>=1),o=[c].concat([...new Set(tr)].slice(0,2)).sort((a,b)=>a-b);
   Q=Object.assign(base,{ty:'fewest',N,c,Ls,K,right:String(c),opts:o.map(v=>({l:String(v),ans:String(v)})),
    q:hgT('Fewest straight cuts for '+N+' pieces?',N+' ముక్కలకు తక్కువలో తక్కువ ఎన్ని కోతలు?'),
    say:hgT('You want '+N+' pieces of '+hgCtNm(sh)+'. The pieces need not be the same size, and you may not stack them. What is the fewest number of straight cuts?','నీకు '+hgCtNm(sh)+' '+N+' ముక్కలు కావాలి. ముక్కలు సమానంగా ఉండక్కర్లేదు, ఒకదాని మీద ఒకటి పెట్టి కోయకూడదు. తక్కువలో తక్కువ ఎన్ని తిన్నని కోతలు కావాలి?'),
    why:hgT(hgCtN(c-1,'cut','cuts','కోతలు')+' make at most '+hgCtN(hgCtMax(c-1),'piece','pieces','ముక్కలు')+' – too few. With '+c+' cuts, each crossing all the others at different places, you can get up to '+hgCtMax(c)+' pieces, so '+N+' is easy. Cutting strips would need '+(N-1)+' cuts!',
     (c-1)+' కోతలతో గరిష్ఠంగా '+hgCtMax(c-1)+' ముక్కలే – సరిపోవు. '+c+' కోతలు ఒకదాన్ని ఒకటి వేర్వేరు చోట్ల దాటితే '+hgCtMax(c)+' ముక్కల వరకు వస్తాయి, అందుకే '+N+' సులువు. పట్టీలుగా కోస్తే '+(N-1)+' కోతలు కావాలి!'),
    dt:hgT(c+' cuts make '+N+' pieces',c+' కోతలతో '+N+' ముక్కలు')})}}
 if(!Q){HG.tm=setTimeout(hgCutQ,50);return}
 HG.items=hgPads(Q.opts,kid,0);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,ctq:Q,wait:0};document.getElementById('hgQ').textContent='✂️ '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgCutDraw(c,W,H,M){const q=HG.q;if(!q||!q.ctq)return;const Q=q.ctq,y0=H*.14,bh=H*.5,done=!!q.done,sh=Q.sh;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 /* one shape in a square of side S centred at (cx, cy) */
 const shape=(cx,cy,S)=>{const X=p=>[cx+(p[0]-.5)*S,cy+(p[1]-.5)*S];return{X,body:()=>{c.lineWidth=Math.max(2,S*.02);
   if(sh==='roti'){c.fillStyle='#E9B96E';c.beginPath();c.arc(cx,cy,S*.46,0,7);c.fill();c.strokeStyle='#B07A35';c.stroke();
    c.fillStyle='#A86B2D88';[[.3,.35],[.62,.28],[.7,.6],[.4,.68],[.5,.48]].forEach(p=>{const[x,y]=X(p);c.beginPath();c.arc(x,y,S*.022,0,7);c.fill()})}
   else{const[x,y]=X([.08,.08]);c.fillStyle='#F48FB1';c.fillRect(x,y,S*.84,S*.84);c.strokeStyle='#FCE4EC';c.lineWidth=Math.max(3,S*.035);c.strokeRect(x,y,S*.84,S*.84)}},
  pieces:(R,hi)=>R.forEach((r,i)=>{c.fillStyle=hi?hi(i):HG_CTC[i%HG_CTC.length];c.beginPath();r.P.forEach((p,k)=>{const[x,y]=X(p);k?c.lineTo(x,y):c.moveTo(x,y)});c.closePath();c.fill()}),
  nums:R=>R.forEach((r,i)=>{const[x,y]=X(r.c),fs=Math.max(11,Math.min(S*.09,Math.sqrt(r.a)*S*.45));c.font=`900 ${Math.round(fs)}px system-ui`;c.fillStyle='#1F2A44';c.fillText(String(i+1),x,y+fs*.05)}),
  cut:(ch,col,dash,w)=>{const[a,b]=[X(ch[0]),X(ch[1])];c.strokeStyle=col;c.lineWidth=w||Math.max(2.5,S*.016);c.setLineDash(dash?[S*.03,S*.022]:[]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([])},
  tag:(ch,t,col)=>{const d=[ch[0][0]-ch[1][0],ch[0][1]-ch[1][1]],L=Math.hypot(d[0],d[1]),p=X([ch[0][0]+d[0]/L*.06,ch[0][1]+d[1]/L*.06]),r=Math.max(9,S*.042);
   c.fillStyle=col;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill();c.lineWidth=2;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font=`900 ${Math.round(r*1.25)}px system-ui`;c.fillText(t,p[0],p[1]+r*.06)}}};
 const S=Math.min(W*.76,bh*.74),cx=W/2,cy=y0+bh*.46;
 if(Q.ty==='half'){const s=Math.min(W*.29,bh*.62);[0,1,2].forEach(i=>{const F=shape(W*(.2+.3*i),cy,s);F.body();
   if(done&&i===Q.a)F.pieces(Q.K[i],()=>'#FFF59D');else if(done)F.pieces(Q.K[i],k=>Q.K[i][k].a>Q.K[i][1-k].a?'#FFCDD2':'#BBDEFB');
   const ch=hgCtChord(Q.Ls[i],hgCtShape(sh));F.cut(ch,done&&i!==Q.a?HG_CTK[i]+'88':HG_CTK[i],0,Math.max(3,s*.035));
   if(done&&i===Q.a){c.strokeStyle='#FFD54F';c.lineWidth=M*.01;c.setLineDash([M*.02,M*.014]);c.beginPath();c.arc(W*(.2+.3*i),cy,s*.56,0,7);c.stroke();c.setLineDash([])}})}
 else{const F=shape(cx,cy,S);F.body();const sz=Math.max(11,S*.045);
  if(Q.ty==='fewest'&&!done){c.fillStyle='#3E2723';hgFitF(c,'? ✂️ → '+Q.N,S*.16,S*.8,900);c.fillText('? ✂️ → '+Q.N,cx,cy)}
  else{const Ls=Q.ty==='best'&&done?Q.Ls.concat([Q.C[Q.a]]):Q.Ls,K=Q.ty==='best'&&done?Q.KK[Q.a]:Q.K;
   if(done)F.pieces(K.R);
   K.ch.slice(0,Ls.length).forEach((ch,i)=>F.cut(ch,'#3E2723'));
   if(Q.ty==='best'){Q.C.forEach((l,i)=>{if(done&&i===Q.a)return;const ch=Q.KK[i].ch[Q.Ls.length];F.cut(ch,done?HG_CTK[i]+'66':HG_CTK[i],1,Math.max(3,S*.018));F.tag(ch,['A','B','C'][i],HG_CTK[i])});
    if(done)F.tag(Q.KK[Q.a].ch[Q.Ls.length],['A','B','C'][Q.a],HG_CTK[Q.a])}
   if(!Q.kid&&Q.ty!=='best')K.ch.forEach((ch,i)=>F.tag(ch,String(i+1),'#5D4037'));
   if(done)F.nums(K.R)}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='half'?hgT('👀 Look at both pieces of each one','👀 ప్రతి దాని రెండు ముక్కలూ చూడు'):Q.kid?hgT('👆 Count every piece','👆 ప్రతి ముక్కా లెక్కపెట్టు')
  :Q.ty==='count'?hgT('🤔 Where do the cuts cross – inside or outside?','🤔 కోతలు ఎక్కడ దాటుతున్నాయి – లోపలా, బయటా?'):Q.ty==='best'?hgT('🤔 Count where each dashed cut crosses','🤔 ప్రతి చుక్కల కోత ఎన్ని చోట్ల దాటుతుందో లెక్కపెట్టు')
  :hgT('🤔 Pieces may be different sizes','🤔 ముక్కలు వేర్వేరు సైజుల్లో ఉండొచ్చు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.042:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
