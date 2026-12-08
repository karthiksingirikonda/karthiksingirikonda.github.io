/* 🏠 Home Game "blocks" – loaded on demand by home.js (needs home/hg.js first). */
/* 🏗️ Block Towers: blocks are stacked in piles – stomp the answer.
   Ditya: towers seen from the front – "how many blocks in all?" (count one by one) or "which tower has 3 / is the tallest / the shortest?" (the tower colours are read out) ·
   Yuvaan: piles drawn in 3D where the lower blocks are hidden – "how many blocks in all?" (blocks can't float, so every pile counts from the floor up)
   or "how many more to fill the box?" (full box = length × width × height, minus the blocks already there). Traps: counting only the tops, counting what is there instead of what is missing, ±1. */
const HG_BKC=[['#E53935','🟥','red','ఎరుపు'],['#1E88E5','🟦','blue','నీలం'],['#43A047','🟩','green','ఆకుపచ్చ'],['#FDD835','🟨','yellow','పసుపు'],['#FB8C00','🟧','orange','నారింజ'],['#8E24AA','🟪','purple','ఊదా']];
/* 3D pile colours: [top, right side, left side] */
const HG_BK3=[['#90CAF9','#42A5F5','#1E6FC2'],['#A5D6A7','#66BB6A','#2E7D32'],['#FFE082','#FFCA28','#E09800'],['#F48FB1','#EC407A','#AD1457'],['#CE93D8','#AB47BC','#6A1B9A']];
function hgBlkOpts(right,traps){const s=[right];traps.forEach(t=>{if(s.length<3&&t>0&&s.indexOf(t)<0)s.push(t)});for(let d=1;s.length<3;d++){[right+d,right-d].forEach(t=>{if(s.length<3&&t>0&&s.indexOf(t)<0)s.push(t)})}return s}
/* piles never get taller towards the front, so every pile's top (and every gap) can be seen – only the blocks under the tops are hidden */
function hgBlkStep(h){for(let x=0;x<h.length;x++)for(let y=0;y<h[0].length;y++)h[x][y]=Math.min(h[x][y],x?h[x-1][y]:9,y?h[x][y-1]:9);return h}
function hgBlkQ(){if(!HG)return;const kid=HG.kid;let Q;
 if(kid){const ty=hgRnd(0,1);
  if(ty===0){let hs;do{hs=Array.from({length:hgRnd(2,3)},()=>hgRnd(1,4))}while(hs.reduce((a,b)=>a+b,0)<3||hs.reduce((a,b)=>a+b,0)>9);
   const t=hs.reduce((a,b)=>a+b,0),cs=hgPick(HG_BKC,hs.length),seq=Array.from({length:t},(v,i)=>i+1).join(', ');
   Q={ty:'all',hs,cs,n:t,q:hgT('How many blocks in all?','మొత్తం ఎన్ని బ్లాకులు?'),opts:hgBlkOpts(t,[t-1,t+1]).map(v=>({l:String(v),ans:String(v)})),
    why:hgT('Count them one by one: '+seq+'. '+t+' blocks!','ఒక్కొక్కటిగా లెక్కపెట్టు: '+seq+'. '+t+' బ్లాకులు!')}}
  else{const hs=hgPick([1,2,3,4,5],3),cs=hgPick(HG_BKC,3),k=hgRnd(0,2),mx=hs.indexOf(Math.max(...hs)),mn=hs.indexOf(Math.min(...hs));let i,q,why;
   const nm=j=>hgT(cs[j][2],cs[j][3]);
   if(k===0){i=hgRnd(0,2);const n=hs[i],seq=Array.from({length:n},(v,j)=>j+1).join(', ');q=hgT('Which tower has '+n+' blocks?',n+' బ్లాకులు ఉన్న గోపురం ఏది?');why=hgT('The '+cs[i][2]+' tower has '+n+' blocks: '+seq+'!',nm(i)+' గోపురంలో '+n+' బ్లాకులు: '+seq+'!')}
   else if(k===1){i=mx;q=hgT('Which tower is the tallest?','ఏ గోపురం అన్నిటికంటే ఎత్తు?');why=hgT('The '+cs[i][2]+' tower has '+hs[i]+' blocks – more than the others, so it is the tallest!',nm(i)+' గోపురంలో '+hs[i]+' బ్లాకులు – మిగతావాటి కంటే ఎక్కువ, అందుకే అదే ఎత్తైనది!')}
   else{i=mn;q=hgT('Which tower is the shortest?','ఏ గోపురం అన్నిటికంటే పొట్టి?');why=hgT('The '+cs[i][2]+' tower has only '+hs[i]+(hs[i]>1?' blocks':' block')+' – fewer than the others, so it is the shortest!',nm(i)+' గోపురంలో '+hs[i]+' బ్లాకులే – మిగతావాటి కంటే తక్కువ, అందుకే అదే పొట్టిది!')}
   Q={ty:'which',hs,cs,i,n:hs[i],q,opts:[0,1,2].map(j=>({l:cs[j][1]+' '+nm(j),ans:cs[j][2]})),right:cs[i][2],why}}}
 else{const ty=hgRnd(0,1),dims=[[2,2],[2,3],[3,2],[3,3]];
  if(ty===0){let gx,gy,h,t,tops;for(let a=0;a<200;a++){[gx,gy]=dims[hgRnd(0,3)];h=hgBlkStep(Array.from({length:gx},()=>Array.from({length:gy},()=>hgRnd(0,3))));t=0;tops=0;h.forEach(r=>r.forEach(v=>{t+=v;if(v)tops++}));
    if(t>=6&&t<=15&&tops>=3&&t>tops+1)break}
   const piles=[];for(let y=0;y<gy;y++)for(let x=0;x<gx;x++)if(h[x][y])piles.push(h[x][y]);
   Q={ty:'3d',gx,gy,h,n:t,q:hgT('How many blocks in all?','మొత్తం ఎన్ని బ్లాకులు?'),opts:hgBlkOpts(t,[tops,Math.random()<.5?t-1:t+1]).map(v=>({l:String(v),ans:String(v)})),
    why:hgT('Count each pile from the floor up: '+piles.join(' + ')+' = '+t+'. The blocks under the top ones are hidden – but they must be there, blocks can\'t float!','ప్రతి కుప్పను నేల నుంచి పైకి లెక్కపెట్టు: '+piles.join(' + ')+' = '+t+'. పై బ్లాకుల కింద ఉన్నవి కనిపించవు – కానీ అవి ఉండాల్సిందే, బ్లాకులు గాలిలో తేలవు!')}}
  else{const B=[[2,2,2],[3,2,2],[2,3,2],[2,2,3],[3,3,2]][hgRnd(0,4)],[gx,gy,gz]=B,full=gx*gy*gz;let h,t;
   let m;do{m=hgRnd(2,6)}while(m>full-3||m===full-m);h=Array.from({length:gx},()=>Array.from({length:gy},()=>gz));   // full box, then take m blocks off the front / top (a pile never ends taller than the one behind it)
   for(let r=0;r<m;r++){const can=[];for(let x=0;x<gx;x++)for(let y=0;y<gy;y++)if(h[x][y]>0&&(x===gx-1||h[x+1][y]<h[x][y])&&(y===gy-1||h[x][y+1]<h[x][y]))can.push([x,y]);const[x,y]=can[hgRnd(0,can.length-1)];h[x][y]--}
   t=full-m;
   Q={ty:'fill',gx,gy,gz,h,n:m,t,q:hgT('How many more to fill the box?','పెట్టె నిండడానికి ఇంకా ఎన్ని?'),opts:hgBlkOpts(m,[t,Math.random()<.5?m-1:m+1]).map(v=>({l:String(v),ans:String(v)})),
    why:hgT('A full box is '+gx+' × '+gy+' × '+gz+' = '+full+' blocks. There are '+t+' now, so '+full+' − '+t+' = '+m+' more.','నిండు పెట్టెలో '+gx+' × '+gy+' × '+gz+' = '+full+' బ్లాకులు. ఇప్పుడు '+t+' ఉన్నాయి, అందుకే '+full+' − '+t+' = '+m+' ఇంకా కావాలి.')}}}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,1);
 HG.q={right:Q.right||String(Q.n),why:Q.why,bq:Q,wait:0};document.getElementById('hgQ').textContent='🏗️ '+Q.q;
 sayFree(Q.q+(kid?' '+opts.map(o=>Q.ty==='which'?o.l.replace(/^\S+ /,''):o.l).join(', ')+'?':''),LLANG)}
/* a cube at (x, y, k) in the 3D view: x goes right-front, y left-front, k up */
function hgBlkCube(c,P,x,y,k,col,lw){const f=(pts,fill)=>{c.beginPath();pts.forEach((p,i)=>{const q=P(...p);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=lw;c.strokeStyle='#1B1B1B';c.stroke()};
 f([[x,y,k+1],[x+1,y,k+1],[x+1,y+1,k+1],[x,y+1,k+1]],col[0]);f([[x+1,y,k],[x+1,y+1,k],[x+1,y+1,k+1],[x+1,y,k+1]],col[1]);f([[x,y+1,k],[x+1,y+1,k],[x+1,y+1,k+1],[x,y+1,k+1]],col[2])}
function hgBlkDraw(c,W,H,M){const q=HG.q;if(!q||!q.bq)return;const Q=q.bq,y0=H*.14,bh=H*.5;c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(Q.ty==='all'||Q.ty==='which'){const n=Q.hs.length,mh=Math.max(...Q.hs),s=Math.min(W*.8/(n*1.7),bh*.66/mh),base=y0+bh*.82,gap=s*.7,x0=W/2-(n*s+(n-1)*gap)/2;let cnt=0;
  c.fillStyle='#ffffff40';c.fillRect(W*.08,base,W*.84,Math.max(2,M*.006));
  Q.hs.forEach((hh,i)=>{const x=x0+i*(s+gap);for(let k=0;k<hh;k++){const y=base-(k+1)*s;c.fillStyle=Q.cs[i][0];hgRR(c,x+s*.04,y+s*.04,s*.92,s*.92,s*.12);c.fill();c.lineWidth=M*.005;c.strokeStyle='#ffffffaa';c.stroke();cnt++;
    if(q.done&&(Q.ty==='all'||i===Q.i)){c.fillStyle='#fff';c.font=`900 ${Math.round(s*.5)}px system-ui`;c.lineWidth=M*.008;c.strokeStyle='#000';const t=String(Q.ty==='all'?cnt:k+1);c.strokeText(t,x+s/2,y+s/2);c.fillText(t,x+s/2,y+s/2)}}
   if(q.done&&Q.ty==='which'&&i===Q.i){c.font=`${Math.round(s*.6)}px system-ui,"Noto Color Emoji"`;c.fillText('✅',x+s/2,base-hh*s-s*.45)}})}
 else{const gx=Q.gx,gy=Q.gy,hm=Q.ty==='fill'?Q.gz:Math.max(...Q.h.flat()),a=Math.min(W*.8/(gx+gy),bh*.7/((gx+gy)/2+hm)),top=y0+bh*.06+(bh*.7-((gx+gy)/2+hm)*a)/2,ox=W/2-(gx-gy)/2*a,oy=top+hm*a,
   P=(x,y,z)=>[ox+(x-y)*a,oy+(x+y)*a/2-z*a],line=(p,r)=>{const A=P(...p),B=P(...r);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke()};
  c.lineWidth=M*.003;c.strokeStyle='#ffffff40';for(let x=0;x<=gx;x++)line([x,0,0],[x,gy,0]);for(let y=0;y<=gy;y++)line([0,y,0],[gx,y,0]);   // floor squares
  if(Q.ty==='fill'){c.setLineDash([M*.012,M*.01]);c.strokeStyle='#ffffff66';c.lineWidth=M*.004;const z=Q.gz;line([0,0,0],[0,0,z]);line([0,0,z],[gx,0,z]);line([0,0,z],[0,gy,z])}
  const cells=[];for(let x=0;x<gx;x++)for(let y=0;y<gy;y++)cells.push([x,y]);cells.sort((u,v)=>u[0]+u[1]-v[0]-v[1]);
  cells.forEach(([x,y],i)=>{const col=HG_BK3[(x*3+y*2)%HG_BK3.length];for(let k=0;k<Q.h[x][y];k++)hgBlkCube(c,P,x,y,k,col,M*.004)});
  if(Q.ty==='fill'){c.setLineDash([M*.012,M*.01]);c.strokeStyle='#FFD54F';c.lineWidth=M*.005;const z=Q.gz;line([gx,0,z],[gx,gy,z]);line([0,gy,z],[gx,gy,z]);line([gx,0,0],[gx,0,z]);line([gx,gy,0],[gx,gy,z]);line([0,gy,0],[0,gy,z]);line([0,0,z],[gx,0,z]);line([0,0,z],[0,gy,z]);c.setLineDash([])}
  if(q.done){c.font=`900 ${Math.round(a*.55)}px system-ui`;c.lineWidth=M*.01;c.strokeStyle='#000';c.fillStyle='#fff';
   for(let x=0;x<gx;x++)for(let y=0;y<gy;y++){const v=Q.h[x][y];if(!v&&Q.ty!=='fill')continue;const p=P(x+.5,y+.5,v),t=Q.ty==='fill'?(Q.gz-v?'+'+(Q.gz-v):''):String(v);if(!t)continue;c.strokeText(t,p[0],p[1]);c.fillText(t,p[0],p[1])}}}
 const t=q.done?'✅ '+(Q.ty==='which'?Q.cs[Q.i][1]+' '+hgT(Q.cs[Q.i][2],Q.cs[Q.i][3]):Q.n):HG.kid?(Q.ty==='which'?hgT('👇 Stomp the right tower','👇 సరైన గోపురం మీద దూకు'):hgT('👇 Count, then stomp the number','👇 లెక్కపెట్టి, అంకె మీద దూకు')):
  Q.ty==='fill'?hgT('🤔 How many fit in a full box?','🤔 నిండు పెట్టెలో ఎన్ని పడతాయి?'):hgT('🤔 Count the hidden ones too!','🤔 దాగినవీ లెక్కపెట్టు!');
 c.fillStyle=q.done?'#FFD54F':'#ffffffaa';hgFitF(c,String(t),q.done?M*.07:M*.045,W*.84,800);c.fillText(String(t),W/2,y0+bh*.94)}
