/* 🏠 Home Game "mole" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔨 whack-a-mole: 6 holes */
const HG_HOLES=[[.2,.42],[.5,.42],[.8,.42],[.2,.75],[.5,.75],[.8,.75]];
function hgMoleQ(){if(!HG)return;let q,right,pool;
 if(HG.kid){const n=1+Math.floor(Math.random()*9);right=String(n);pool=[1,2,3,4,5,6,7,8,9].map(String);q=hgT('Stomp the mole with ','ఈ అంకె ఉన్న ఎలుకను తొక్కు: ')+n}
 else{const m=hgMathQ(5);q=m.q;right=m.right;pool=m.opts.map(String)}
 HG.q={q,right,pool};HG.items=[];document.getElementById('hgQ').textContent=q;hgSayQ(q)}
function hgMoleSpawn(now){const q=HG.q;if(!q)return;const max=HG.kid?3:4;if(HG.items.length>=max||now-HG.last<(HG.kid?900:650))return;
 const free=HG_HOLES.map((h,i)=>i).filter(i=>!HG.items.some(it=>it.hole===i));if(!free.length)return;const hole=free[Math.floor(Math.random()*free.length)];
 const hasRight=HG.items.some(it=>it.l===q.right),l=!hasRight&&Math.random()<.5?q.right:q.pool[Math.floor(Math.random()*q.pool.length)];
 HG.last=now;HG.items.push({x:HG_HOLES[hole][0],y:HG_HOLES[hole][1]-.06,hole,e:'🐹',l,c:'#6D4C41',born:now,life:HG.kid?4000:2600,ans:l})}
