/* 🏠 Home Game "stars" – loaded on demand by home.js (needs home/hg.js first). */
/* 🌟 star catcher: stars fall, land and stand still – catch the right ones (Ditya: the number · Yuvaan: the times table, ☄️ to avoid) */
const HG_SKY=Array.from({length:60},(_,i)=>[(i*97%101)/101,(i*53%89)/89,(i%3)+1]);
function hgStarQ(){if(!HG)return;const kid=HG.kid,t=kid?1+Math.floor(Math.random()*9):3+Math.floor(Math.random()*7);
 HG.q={t,got:0,need:3};HG.items=[];hgStarBar();sayFree(kid?hgT('Catch the stars with number '+t,'అంకె '+t+' ఉన్న నక్షత్రాలు పట్టు'):hgT('Catch the stars from the '+t+' times table','ఎక్కం '+t+' లోని నక్షత్రాలు పట్టు'),LLANG)}
function hgStarBar(){const q=HG.q,el=document.getElementById('hgQ');if(!el||!q)return;el.textContent=(HG.kid?hgT('Catch ','పట్టు: ')+'⭐'+q.t:hgT('Catch the ','పట్టు: ')+q.t+hgT(' times table',' ఎక్కం'))+'  ('+q.got+'/'+q.need+')'}
function hgStarOk(n){const t=HG.q.t;return HG.kid?n===t:n%t===0}
function hgStarSpawn(now){const q=HG.q;if(!q||q.wait)return;const kid=HG.kid,max=kid?3:4;if(HG.items.length>=max||now-HG.last<(kid?1300:900))return;
 let p=null;for(let t=0;t<40&&!p;t++){const x=.1+Math.random()*.8,y=.3+Math.random()*.55;if(hgOffX(x,y)&&HG.items.every(i=>Math.abs(i.x-x)>hgR()*2.3))p=[x,y]}if(!p)return;HG.last=now;   // its own column: a falling star never crosses a landed one
 const it={x:p[0],y:p[1],sx:p[0],sy:-.08,swim:1200,born:now+1200,life:(kid?5500:3800)+1200,e:'⭐',c:'#FDD835'};
 if(!kid&&Math.random()<.15){it.bad=1;it.e='☄️';it.c='#B71C1C'}
 else{const hasRight=HG.items.some(i=>!i.bad&&hgStarOk(i.n));let n;
  if(!hasRight&&Math.random()<.6)n=kid?q.t:q.t*(1+Math.floor(Math.random()*10));
  else if(kid)n=1+Math.floor(Math.random()*9);
  else{n=q.t*(1+Math.floor(Math.random()*10));if(Math.random()<.6){for(let k=0;k<20;k++){const w=2+Math.floor(Math.random()*60);if(w%q.t){n=w;break}}}}
  it.n=n;it.l=String(n)}
 HG.items.push(it)}
