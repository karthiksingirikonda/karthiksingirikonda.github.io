/* 🏠 Home Game "area" – loaded on demand by home.js (needs home/hg.js first). */
/* 🟩 Garden Squares: squares inside (area) and the fence all round (perimeter). Stomp the answer.
   Ditya: a garden of green squares in a box of grey squares – how many green squares? (trap: counting the grey ones too), and a long thin
   garden next to a short wide one – which has more squares? (trap: the longer one looks bigger; sometimes they are the same). The choices are read out.
   Yuvaan: tiles laid only along two edges of a floor – how many tiles for the whole floor? (rows × tiles in a row; traps: only the tiles he can see,
   the fence), fence all round a garden with only two sides marked (traps: the area, only the two marked sides), fence round a garden with gaps cut
   into its sides (every gap adds 2 m; trap: the full rectangle's fence, 4 sides for every square), and two gardens – same squares but which needs
   more fence, same fence but which holds more, or the same garden only turned (all the same). After the answer the squares are numbered or the fence glows. */
const HG_ARC={r:['#E53935','#EF9A9A'],b:['#1E88E5','#90CAF9'],g:['#43A047','#A5D6A7'],t:['#D84315','#FFAB91']};
const hgArRect=(w,h)=>{const o=[];for(let r=0;r<h;r++)for(let c=0;c<w;c++)o.push([r,c]);return o};
const hgArHas=(cs,r,c)=>cs.some(x=>x[0]===r&&x[1]===c);
const hgArPer=cs=>cs.reduce((s,[r,c])=>s+[[0,1],[1,0],[0,-1],[-1,0]].filter(([a,b])=>!hgArHas(cs,r+a,c+b)).length,0);
function hgArJoined(cs){if(!cs.length)return false;const seen=[cs[0]];for(let i=0;i<seen.length;i++){const[r,c]=seen[i];[[0,1],[1,0],[0,-1],[-1,0]].forEach(([a,b])=>{if(hgArHas(cs,r+a,c+b)&&!hgArHas(seen,r+a,c+b))seen.push([r+a,c+b])})}return seen.length===cs.length}
/* n joined squares inside C columns × R rows, moved to the top-left corner */
function hgArBlob(n,C,R){for(let z=0;z<500;z++){const on=[[hgRnd(0,R-1),hgRnd(0,C-1)]];let k=0;
  while(on.length<n&&k++<300){const[a,b]=on[hgRnd(0,on.length-1)],[da,db]=hgPick([[0,1],[1,0],[0,-1],[-1,0]],1)[0],p=[a+da,b+db];if(p[0]<0||p[0]>=R||p[1]<0||p[1]>=C||hgArHas(on,p[0],p[1]))continue;on.push(p)}
  if(on.length<n)continue;const r0=Math.min(...on.map(x=>x[0])),c0=Math.min(...on.map(x=>x[1]));return on.map(([r,c])=>[r-r0,c-c0])}return hgArRect(2,2)}
const hgArBox=cs=>[Math.max(...cs.map(x=>x[1]))+1,Math.max(...cs.map(x=>x[0]))+1];
function hgArOpts(r,tr,f){const o=[r];tr.forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0&&Number.isInteger(t))o.push(t)});for(let d=1;o.length<3;d++)[r+d,r-d].forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});return o.map(v=>({l:f?f(v):String(v),ans:String(v)}))}
const hgArM=v=>v+' '+hgT('m','మీ');
function hgAreaQ(){if(!HG)return;const kid=HG.kid,r=Math.random(),seq=n=>[...Array(n)].map((x,i)=>i+1).join(', ');let Q;
 const RB=[{l:hgT(kid?'Red':'Red garden',kid?'ఎరుపు':'ఎరుపు తోట'),ans:'r'},{l:hgT(kid?'Blue':'Blue garden',kid?'నీలం':'నీలం తోట'),ans:'b'},{l:hgT(kid?'Both the same':'Same',kid?'రెండూ సమానం':'సమానం'),ans:'s'}];
 const cn=k=>k==='r'?hgT('red','ఎరుపు'):hgT('blue','నీలం');
 if(kid){
  if(r<.5){let cs,bw,bh2;do{cs=hgArBlob(hgRnd(4,8),5,3);[bw,bh2]=hgArBox(cs)}while(bw*bh2<=cs.length||bw*bh2>15);const n=cs.length;
   Q={ty:'count',cs,bw,bh2,n,right:String(n),opts:hgArOpts(n,[bw*bh2,n+1,n-1]),q:hgT('How many green squares in the garden?','తోటలో ఎన్ని ఆకుపచ్చ గడులు ఉన్నాయి?'),
    say:hgT('The garden is made of green squares. Count only the green ones. How many green squares?','తోట ఆకుపచ్చ గడులతో ఉంది. ఆకుపచ్చవే లెక్కపెట్టు. ఎన్ని ఆకుపచ్చ గడులు?'),
    why:hgT('Count only the green squares: '+seq(n)+'. The garden is '+n+' squares. The grey squares are not part of it!','ఆకుపచ్చ గడులే లెక్కపెట్టు: '+seq(n)+'. తోట '+n+' గడులు. బూడిద రంగు గడులు తోటలోవి కావు!'),
    dt:n+' '+hgT('squares','గడులు')}}
  else{const t=Math.random();let a,b;if(t<.2){a=b=hgRnd(4,6)}else if(t<.75){a=hgRnd(4,5);b=hgRnd(a+1,6)}else{b=hgRnd(3,4);a=hgRnd(b+1,6)}
   const lk=Math.random()<.5?'r':'b',ck=lk==='r'?'b':'r',L=[...Array(a)].map((x,i)=>[0,i]),C=hgArBlob(b,2,3),cnt={[lk]:a,[ck]:b},R=a===b?'s':a>b?lk:ck;
   Q={ty:'bigger',lk,ck,L,C,cnt,right:R,opts:hgPick(RB,3),noRead:1,q:hgT('Which garden has more squares?','ఏ తోటలో ఎక్కువ గడులు ఉన్నాయి?'),
    say:hgT('Count the squares in each garden. Which has more: the red garden, the blue garden, or both the same?','ప్రతి తోటలో గడులు లెక్కపెట్టు. దేనిలో ఎక్కువ: ఎరుపు తోటా, నీలం తోటా, లేక రెండూ సమానమా?'),
    why:R==='s'?hgT('Red has '+cnt.r+' squares and blue has '+cnt.b+' – the same! A longer garden is not always bigger.','ఎరుపులో '+cnt.r+', నీలంలో '+cnt.b+' గడులు – సమానం! పొడవైన తోట ఎప్పుడూ పెద్దది కాదు.')
     :hgT('Red has '+cnt.r+' squares and blue has '+cnt.b+'. '+cnt[R]+' is more, so the '+cn(R)+' garden is bigger'+(R===ck?' – even though the other one is longer!':'!'),
      'ఎరుపులో '+cnt.r+', నీలంలో '+cnt.b+' గడులు. '+cnt[R]+' ఎక్కువ, కాబట్టి '+cn(R)+' తోట పెద్దది'+(R===ck?' – ఇంకోటి పొడవుగా ఉన్నా సరే!':'!')),
    dt:hgT('Red','ఎరుపు')+' '+cnt.r+' · '+hgT('Blue','నీలం')+' '+cnt.b}}}
 else{const t=r<.25?'tiles':r<.5?'fence':r<.75?'shape':'two';
  if(t==='tiles'){let w,h,A;do{w=hgRnd(3,7);h=hgRnd(2,5);A=w*h}while(A===2*(w+h));
   Q={ty:t,w,h,A,right:String(A),opts:hgArOpts(A,[w+h-1,2*(w+h),w+h]),q:hgT('How many tiles cover the whole floor?','నేల మొత్తానికి ఎన్ని టైల్స్ కావాలి?'),
    say:hgT('The worker has put tiles only along two edges of the floor. Each tile is 1 metre by 1 metre. How many tiles will cover the whole floor?','పనివాళ్ళు నేల రెండు అంచుల వెంటే టైల్స్ వేశారు. ఒక్కో టైల్ 1 మీటరు × 1 మీటరు. నేల మొత్తం కప్పాలంటే ఎన్ని టైల్స్ కావాలి?'),
    why:hgT(h+' rows of '+w+' tiles: '+h+' × '+w+' = '+A+' tiles. Not '+(w+h-1)+' – the tiles still to come count too! The floor is '+A+' square metres.',
     h+' వరుసల్లో '+w+' చొప్పున: '+h+' × '+w+' = '+A+' టైల్స్. '+(w+h-1)+' కాదు – ఇంకా వేయాల్సినవీ లెక్కలోకే! నేల వైశాల్యం '+A+' చదరపు మీటర్లు.'),
    dt:h+' × '+w+' = '+A}}
  else if(t==='fence'){const w=hgRnd(3,9),h=hgRnd(2,6),P=2*(w+h);
   Q={ty:t,w,h,P,right:String(P),opts:hgArOpts(P,[w*h,w+h,2*w+h],hgArM),q:hgT('How many metres of fence go all round?','చుట్టూ కంచెకు ఎన్ని మీటర్లు కావాలి?'),
    say:hgT('The garden is '+w+' metres long and '+h+' metres wide. How many metres of fence do we need to go all the way round?','తోట పొడవు '+w+' మీటర్లు, వెడల్పు '+h+' మీటర్లు. చుట్టూ కంచె వేయాలంటే ఎన్ని మీటర్లు కావాలి?'),
    why:hgT('The fence goes all the way round: '+w+' + '+h+' + '+w+' + '+h+' = '+P+' m. The two sides with no numbers are as long as the sides across from them.','కంచె చుట్టూ తిరుగుతుంది: '+w+' + '+h+' + '+w+' + '+h+' = '+P+' మీ. అంకెలు లేని రెండు వైపులు, వాటి ఎదురు వైపులంత పొడవే.'),
    dt:w+' + '+h+' + '+w+' + '+h+' = '+hgArM(P)}}
  else if(t==='shape'){let w,h,cs,d,gone;
   for(let z=0;z<300;z++){w=hgRnd(4,6);h=hgRnd(3,4);d=hgRnd(1,2);const ed=[];for(let c=1;c<w-1;c++)ed.push([0,c],[h-1,c]);for(let r=1;r<h-1;r++)ed.push([r,0],[r,w-1]);
    gone=hgPick(ed,d);if(d===2&&Math.abs(gone[0][0]-gone[1][0])+Math.abs(gone[0][1]-gone[1][1])<3)continue;cs=hgArRect(w,h).filter(([r,c])=>!hgArHas(gone,r,c));if(hgArJoined(cs))break}
   const P=hgArPer(cs),bP=2*(w+h),n=cs.length;
   Q={ty:t,w,h,cs,d,P,bP,right:String(P),opts:hgArOpts(P,[bP,n,4*n,P-1],hgArM),q:hgT('How many metres of fence go all round this garden?','ఈ తోట చుట్టూ కంచెకు ఎన్ని మీటర్లు కావాలి?'),
    say:hgT('Each small square is 1 metre on every side. The fence goes along the outside edge, into the gaps and out again. How many metres of fence?','ఒక్కో చిన్న గడి ప్రతి వైపు 1 మీటరు. కంచె బయటి అంచు వెంట, ఖాళీల లోపలికి వెళ్ళి మళ్ళీ బయటికి వస్తుంది. ఎన్ని మీటర్ల కంచె కావాలి?'),
    why:hgT('Walk round the outside and count every square side that touches it: '+P+' m. A full '+w+' × '+h+' rectangle needs only '+bP+' m – each gap cut into a side adds 2 m more fence!',
     'బయటి అంచు వెంట నడుస్తూ, బయటికి తగిలే ప్రతి గడి వైపును లెక్కపెట్టు: '+P+' మీ. పూర్తి '+w+' × '+h+' దీర్ఘచతురస్రానికి '+bP+' మీ చాలు – వైపులో కోసిన ప్రతి ఖాళీ 2 మీ కంచెను పెంచుతుంది!'),
    dt:bP+' + '+2*d+' = '+hgArM(P)}}
  else{const u=Math.random(),sw=Math.random()<.5;let A,B,v,R,why,q,say,dt;
   if(u<.45){v='sameA';[A,B]=hgPick([[[6,1],[3,2]],[[8,1],[4,2]],[[6,2],[4,3]],[[8,2],[4,4]],[[8,3],[6,4]]],1)[0]}
   else if(u<.8){v='sameP';[A,B]=hgPick([[[4,4],[6,2]],[[3,3],[5,1]],[[4,3],[6,1]],[[5,4],[7,2]],[[4,2],[5,1]],[[5,3],[6,2]],[[4,4],[7,1]],[[4,3],[5,2]]],1)[0]}
   else{v='rot';const w=hgRnd(4,6),h=hgRnd(2,3);A=[w,h];B=[h,w]}
   if(sw&&v!=='rot')[A,B]=[B,A];
   const ar=A[0]*A[1],ba=B[0]*B[1],rp=2*(A[0]+A[1]),bp=2*(B[0]+B[1]);
   if(v==='sameA'){R=rp>bp?'r':'b';q=hgT('Both have '+ar+' squares. Which needs the longer fence?','రెండింట్లో '+ar+' గడులే. దేనికి పొడవైన కంచె కావాలి?');
    say=hgT('Both gardens have '+ar+' squares inside. Which garden needs the longer fence all round: red, blue, or the same?','రెండు తోటల్లోనూ లోపల '+ar+' గడులే ఉన్నాయి. చుట్టూ పొడవైన కంచె దేనికి కావాలి: ఎరుపా, నీలమా, లేక సమానమా?');
    why=hgT('Red: '+A[0]+' + '+A[1]+' + '+A[0]+' + '+A[1]+' = '+rp+' m. Blue: '+B[0]+' + '+B[1]+' + '+B[0]+' + '+B[1]+' = '+bp+' m. The long thin garden needs more fence, even with the same squares inside!',
     'ఎరుపు: '+A[0]+' + '+A[1]+' + '+A[0]+' + '+A[1]+' = '+rp+' మీ. నీలం: '+B[0]+' + '+B[1]+' + '+B[0]+' + '+B[1]+' = '+bp+' మీ. లోపల అవే గడులు ఉన్నా, పొడవుగా సన్నగా ఉన్న తోటకు ఎక్కువ కంచె కావాలి!');
    dt=hgT('Red','ఎరుపు')+' '+hgArM(rp)+' · '+hgT('Blue','నీలం')+' '+hgArM(bp)}
   else if(v==='sameP'){R=ar>ba?'r':'b';q=hgT('Both fences are '+rp+' m. Which garden holds more squares?','రెండు కంచెలూ '+rp+' మీ. ఏ తోటలో ఎక్కువ గడులు పడతాయి?');
    say=hgT('Both gardens have a fence of '+rp+' metres. Which garden has more squares inside: red, blue, or the same?','రెండు తోటల కంచె '+rp+' మీటర్లే. దేనిలో లోపల ఎక్కువ గడులు ఉన్నాయి: ఎరుపా, నీలమా, లేక సమానమా?');
    why=hgT('Red: '+A[0]+' × '+A[1]+' = '+ar+' squares. Blue: '+B[0]+' × '+B[1]+' = '+ba+' squares. With the same fence, the garden closer to a square shape holds more!',
     'ఎరుపు: '+A[0]+' × '+A[1]+' = '+ar+' గడులు. నీలం: '+B[0]+' × '+B[1]+' = '+ba+' గడులు. కంచె ఒకటే అయినా, చతురస్రానికి దగ్గరగా ఉన్న తోటలో ఎక్కువ పడతాయి!');
    dt=hgT('Red','ఎరుపు')+' '+ar+' · '+hgT('Blue','నీలం')+' '+ba}
   else{R='s';q=hgT('Which garden has more squares inside?','ఏ తోటలో లోపల ఎక్కువ గడులు ఉన్నాయి?');
    say=hgT('Look at the red garden and the blue garden. Which has more squares inside: red, blue, or the same?','ఎరుపు తోట, నీలం తోట చూడు. దేనిలో లోపల ఎక్కువ గడులు ఉన్నాయి: ఎరుపా, నీలమా, లేక సమానమా?');
    why=hgT('It is the same garden, only turned: '+A[0]+' × '+A[1]+' = '+ar+' squares, and '+B[0]+' × '+B[1]+' = '+ba+' squares. Turning a garden does not change its size!',
     'అదే తోట, తిప్పారు అంతే: '+A[0]+' × '+A[1]+' = '+ar+' గడులు, '+B[0]+' × '+B[1]+' = '+ba+' గడులు. తోటను తిప్పితే దాని పరిమాణం మారదు!');
    dt=ar+' = '+ba}
   Q={ty:t,v,A,B,ar,ba,rp,bp,right:R,opts:hgPick(RB,3),q,say,why,dt}}}
 if(!Q.noRead&&Q.ty!=='two')Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,5);
 if(Q.ty==='bigger'||Q.ty==='two')HG.items.forEach(it=>{it.c=HG_ARC[it.ans==='s'?'g':it.ans][0]});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,aq:Q,wait:0};document.getElementById('hgQ').textContent='🟩 '+Q.q;
 sayFree(Q.say+(kid&&!Q.noRead?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* squares at (ox, oy), size s; col [main, light]; nums → number them 1, 2, 3… */
function hgArCells(c,cs,ox,oy,s,col,M,nums){cs.forEach(([r,k],i)=>{const x=ox+k*s,y=oy+r*s;c.fillStyle=col[0];c.fillRect(x+1,y+1,s-2,s-2);c.fillStyle='#ffffff30';c.fillRect(x+1,y+1,s-2,s*.18);
  c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#00000055';c.strokeRect(x+1,y+1,s-2,s-2);
  if(nums){c.fillStyle='#fff';hgFitF(c,String(i+1),s*.5,s*.8,900);c.fillText(String(i+1),x+s/2,y+s*.54)}})}
/* the fence: every square side that touches the outside */
function hgArFence(c,cs,ox,oy,s,col,lw){c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();
 cs.forEach(([r,k])=>{const x=ox+k*s,y=oy+r*s;if(!hgArHas(cs,r-1,k)){c.moveTo(x,y);c.lineTo(x+s,y)}if(!hgArHas(cs,r+1,k)){c.moveTo(x,y+s);c.lineTo(x+s,y+s)}
  if(!hgArHas(cs,r,k-1)){c.moveTo(x,y);c.lineTo(x,y+s)}if(!hgArHas(cs,r,k+1)){c.moveTo(x+s,y);c.lineTo(x+s,y+s)}});c.stroke();c.lineCap='butt'}
function hgAreaDraw(c,W,H,M){const q=HG.q;if(!q||!q.aq)return;const Q=q.aq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const lw=Math.max(2,M*.008),txt=(t,x,y,fs,mw,col)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,900);c.fillText(t,x,y)};
 if(Q.ty==='count'){const s=Math.min(W*.8/Q.bw,bh*.72/Q.bh2),ox=W/2-Q.bw*s/2,oy=y0+bh*.45-Q.bh2*s/2;
  for(let r=0;r<Q.bh2;r++)for(let k=0;k<Q.bw;k++)if(!hgArHas(Q.cs,r,k)){c.fillStyle='#90A4AE55';c.fillRect(ox+k*s+1,oy+r*s+1,s-2,s-2);c.setLineDash([M*.008,M*.006]);c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#CFD8DC88';c.strokeRect(ox+k*s+3,oy+r*s+3,s-6,s-6);c.setLineDash([])}
  const ord=Q.cs.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);hgArCells(c,ord,ox,oy,s,HG_ARC.g,M,done)}
 else if(Q.ty==='bigger'){const s=Math.min(W*.8/6.3,bh*.17),cb=hgArBox(Q.C);
  [[Q.L,Q.lk,y0+bh*.24,6],[Q.C,Q.ck,y0+bh*.62,cb[0]]].forEach(([cs,k,cy,w])=>{const hh=hgArBox(cs)[1],ox=W/2-hgArBox(cs)[0]*s/2,oy=cy-hh*s/2,good=done&&(Q.right===k||Q.right==='s');
   hgArCells(c,cs,ox,oy,s,HG_ARC[k],M,done);if(done){c.strokeStyle=good?'#FFD54F':'#ffffff55';c.lineWidth=M*(good?.01:.005);hgRR(c,ox-s*.2,oy-s*.2,hgArBox(cs)[0]*s+s*.4,hh*s+s*.4,s*.2);c.stroke()}})}
 else if(Q.ty==='tiles'){const s=Math.min(W*.74/Q.w,bh*.7/Q.h),ox=W/2-Q.w*s/2,oy=y0+bh*.46-Q.h*s/2;
  c.fillStyle='#BCAAA4';c.fillRect(ox,oy,Q.w*s,Q.h*s);c.lineWidth=Math.max(1,M*.004);c.strokeStyle='#ECEFF1';c.strokeRect(ox,oy,Q.w*s,Q.h*s);
  const all=hgArRect(Q.w,Q.h),seen=all.filter(([r,k])=>r===0||k===0);
  if(done)hgArCells(c,all,ox,oy,s,HG_ARC.t,M,true);
  else{hgArCells(c,seen,ox,oy,s,HG_ARC.t,M,false);c.fillStyle='#5D4037';hgFitF(c,'?',Math.min((Q.w-1)*s,(Q.h-1)*s)*.5,(Q.w-1)*s,900);c.fillText('?',ox+s+(Q.w-1)*s/2,oy+s+(Q.h-1)*s/2)}}
 else if(Q.ty==='fence'||Q.ty==='shape'){const w=Q.w,h=Q.h,cs=Q.ty==='shape'?Q.cs:hgArRect(w,h),s=Math.min(W*.66/w,bh*.6/h),ox=W/2-w*s/2,oy=y0+bh*.47-h*s/2;
  hgArCells(c,cs,ox,oy,s,HG_ARC.g,M,false);const lf=Math.min(Math.max(s*.55,M*.04),M*.05);
  if(Q.ty==='fence'){txt(hgArM(w),W/2,oy-lf*.85,lf,w*s,'#FFF59D');c.textAlign='right';txt(hgArM(h),ox-M*.012,oy+h*s/2,lf,ox-W*.05,'#FFF59D');c.textAlign='center';
   if(done){txt(hgArM(w),W/2,oy+h*s+lf*.85,lf,w*s,'#FFD54F');c.textAlign='left';txt(hgArM(h),ox+w*s+M*.012,oy+h*s/2,lf,W*.95-(ox+w*s+M*.012),'#FFD54F');c.textAlign='center'}}
  else{c.textAlign='left';txt('▢ = 1 '+hgT('m','మీ'),W*.07,y0+bh*.07,M*.045,W*.4,'#FFF59D');c.textAlign='center'}
  hgArFence(c,cs,ox,oy,s,done?'#FFD54F':'#ffffff66',done?lw*1.3:lw*.6)}
 else{const ws=[Q.A[0],Q.B[0]],hs=[Q.A[1],Q.B[1]],s=Math.min(W*.6/Math.max(...ws),bh*.33/Math.max(...hs)),fs=Math.max(Math.min(s*.6,M*.045),M*.035);
  [[Q.A,'r',y0+bh*.24,Q.rp,Q.ar],[Q.B,'b',y0+bh*.66,Q.bp,Q.ba]].forEach(([D,k,cy,p,a])=>{const cs=hgArRect(D[0],D[1]),ox=W*.46-D[0]*s/2,oy=cy-D[1]*s/2,good=done&&(Q.right===k||Q.right==='s');
   hgArCells(c,cs,ox,oy,s,HG_ARC[k],M,false);hgArFence(c,cs,ox,oy,s,good?'#FFD54F':'#ffffff66',good?lw:lw*.5);
   txt(hgArM(D[0]),ox+D[0]*s/2,oy-fs*.9,fs,D[0]*s+s,'#FFF59D');c.textAlign='right';txt(hgArM(D[1]),ox-M*.01,oy+D[1]*s/2,fs,Math.max(W*.08,ox-W*.05),'#FFF59D');c.textAlign='left';
   if(done)txt(Q.v==='sameA'?hgArM(p):a+' ▢',ox+D[0]*s+M*.015,oy+D[1]*s/2,Math.min(s*.6,M*.05),W*.94-(ox+D[0]*s+M*.015),good?'#FFD54F':'#ECEFF1');c.textAlign='center'})}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='count'?hgT('👀 Count only the green squares!','👀 ఆకుపచ్చ గడులే లెక్కపెట్టు!'):Q.ty==='bigger'?hgT('👀 Count – don\'t just look at the length!','👀 లెక్కపెట్టు – పొడవు చూసి చెప్పకు!')
  :Q.ty==='tiles'?hgT('🤔 How many rows? How many in a row?','🤔 ఎన్ని వరుసలు? ఒక్కో వరుసలో ఎన్ని?'):Q.ty==='two'?hgT('🤔 Squares inside, or fence all round?','🤔 లోపలి గడులా, చుట్టూ కంచెనా?'):hgT('🤔 The fence goes all the way round','🤔 కంచె చుట్టూ తిరుగుతుంది');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
