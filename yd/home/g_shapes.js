/* 🏠 Home Game "shapes" – loaded on demand by home.js (needs home/hg.js first). */
/* 🎈 balloon shapes: stomp the balloon with the named shape (Ditya: shape names · Yuvaan: sides and corners, 💣 to avoid) */
const HG_SHP={circle:['circle','వృత్తం','●'],square:['square','చతురస్రం','■'],triangle:['triangle','త్రిభుజం','▲'],star:['star','నక్షత్రం','★'],heart:['heart','హార్ట్','♥'],
 rect:['rectangle','దీర్ఘచతురస్రం','▬'],pentagon:['pentagon','పంచభుజి','⬟'],hexagon:['hexagon','షడ్భుజి','⬢']};
const HG_SHPQ=[['triangle','the shape with 3 sides','3 భుజాలు ఉన్న ఆకారం'],['square','the shape with 4 equal sides','4 సమాన భుజాలు ఉన్న ఆకారం'],['rect','the shape with 2 long and 2 short sides','2 పొడవు, 2 పొట్టి భుజాలు ఉన్న ఆకారం'],
 ['pentagon','the shape with 5 sides','5 భుజాలు ఉన్న ఆకారం'],['hexagon','the shape with 6 sides','6 భుజాలు ఉన్న ఆకారం'],['circle','the shape with no corners','మూలలు లేని ఆకారం'],['star','the shape with 5 points','5 కొనలు ఉన్న ఆకారం']];
function hgShapeQ(){if(!HG)return;let q,say,right,pool;
 if(HG.kid){pool=['circle','square','triangle','star','heart'];right=hgPick(pool,1)[0];const s=HG_SHP[right];q=hgT('Stomp the ','తొక్కు: ')+s[2]+' '+hgT(s[0],s[1]);say=hgT('Stomp the '+s[0]+'!',s[1]+' తొక్కు!')}
 else{const p=hgPick(HG_SHPQ,1)[0];right=p[0];pool=['circle','square','triangle','star','rect','pentagon','hexagon'];q=hgT('Stomp '+p[1],p[2]+' తొక్కు');say=q}
 HG.q={q,right,pool};HG.items=[];document.getElementById('hgQ').textContent=q;sayFree(say,LLANG)}
function hgShapeSpawn(now){const q=HG.q;if(!q||q.wait)return;const kid=HG.kid,max=kid?4:5;if(HG.items.length>=max||now-HG.last<(kid?1000:700))return;const p=hgFree();if(!p)return;HG.last=now;
 const it={x:p[0],y:p[1],born:now,life:kid?6000:3800,c:HG_COL[Math.floor(Math.random()*6)]};
 if(!kid&&Math.random()<.15){it.bad=1;it.e='💣';it.c='#424242'}
 else{const hasRight=HG.items.some(i=>i.shp===q.right);it.shp=!hasRight&&Math.random()<.55?q.right:q.pool[Math.floor(Math.random()*q.pool.length)]}
 HG.items.push(it)}
function hgShapeDraw(c,k,x,y,s){c.beginPath();
 if(k==='circle')c.arc(x,y,s*.9,0,7);
 else if(k==='square')c.rect(x-s*.78,y-s*.78,s*1.56,s*1.56);
 else if(k==='rect')c.rect(x-s*1.05,y-s*.55,s*2.1,s*1.1);
 else if(k==='heart'){y+=s*.1;c.moveTo(x,y+s*.85);c.bezierCurveTo(x-s*1.35,y-s*.05,x-s*.7,y-s*1.1,x,y-s*.45);c.bezierCurveTo(x+s*.7,y-s*1.1,x+s*1.35,y-s*.05,x,y+s*.85)}
 else{const n={triangle:3,pentagon:5,hexagon:6,star:10}[k]||3;if(k==='triangle')y+=s*.2;for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n,rr=(k==='star'&&i%2?s*.45:s)*1.05;i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}}
 c.closePath()}
