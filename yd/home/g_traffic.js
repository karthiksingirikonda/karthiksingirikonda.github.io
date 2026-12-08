/* 🏠 Home Game "traffic" – loaded on demand by home.js (needs home/hg.js first). */
/* 🚦 traffic light: stomp the pads on green, freeze on red! (Ditya: any fruit · Yuvaan: only numbers that fit the rule, shorter greens) */
const HG_TR=[['even','EVEN numbers','సరి సంఖ్యలు',n=>n%2===0],['odd','ODD numbers','బేసి సంఖ్యలు',n=>n%2===1],['m3','numbers in the 3 times table','3 ఎక్కంలోని సంఖ్యలు',n=>n%3===0],['m5','numbers in the 5 times table','5 ఎక్కంలోని సంఖ్యలు',n=>n%5===0],['big','numbers bigger than 50','50 కంటే పెద్ద సంఖ్యలు',n=>n>50]];
function hgTrafficStart(){if(!HG)return;HG.items=[];HG.q={ph:'red',until:0,rule:null};hgTrafficPhase('green',performance.now())}
function hgTrafficPhase(ph,now){const q=HG.q,kid=HG.kid,rnd=(a,b)=>a+Math.random()*(b-a);q.ph=ph;
 q.until=now+(ph==='green'?(kid?rnd(4500,6500):rnd(2500,5000)):ph==='yellow'?(kid?1300:800):(kid?rnd(2500,3500):rnd(1500,3800)));
 if(ph==='green'){if(!kid){const r=hgPick(HG_TR,1)[0];if(!q.rule||Math.random()<.5)q.rule=r;}
  hgBeep(880,.15);sayFree(kid?hgT('Green! Go go go!','ఆకుపచ్చ! దూకు దూకు!'):hgT('Green! Stomp '+q.rule[1].toLowerCase(),'ఆకుపచ్చ! '+q.rule[2]+' తొక్కు'),LLANG)}
 else if(ph==='yellow')hgBeep(600,.2);
 else{hgBeep(220,.4,'square');sayFree(hgT('Red! Freeze!','ఎరుపు! ఆగు!'),LLANG)}hgTrafficBar()}
function hgTrafficBar(){const q=HG.q,el=document.getElementById('hgQ');if(!el||!q)return;
 el.textContent=q.ph==='red'?'🔴 '+hgT('FREEZE!','ఆగు!'):q.ph==='yellow'?'🟡 '+hgT('Slow…','నెమ్మది…'):'🟢 '+(HG.kid?hgT('Go! Stomp the fruits','దూకు! పండ్లు తొక్కు'):hgT('Stomp '+q.rule[1],q.rule[2]+' తొక్కు'))}
function hgTrafficTick(now){const q=HG.q;if(!q||!q.ph||now<q.until)return;hgTrafficPhase(q.ph==='green'?'yellow':q.ph==='yellow'?'red':'green',now)}
function hgTrafficSpawn(now){const q=HG.q;if(!q||!q.ph)return;const kid=HG.kid,max=kid?3:4;if(HG.items.length>=max||now-HG.last<(kid?1100:750))return;
 let p=null;for(let t=0;t<40&&!p;t++){const x=.12+Math.random()*.76,y=.36+Math.random()*.52;if(hgOffX(x,y)&&HG.items.every(i=>Math.hypot(i.x-x,(i.y-y)*.6)>hgR()*2.4))p=[x,y]}if(!p)return;HG.last=now;
 const it={x:p[0],y:p[1],born:now,life:kid?7000:4500,c:HG_COL[Math.floor(Math.random()*6)]};
 if(kid)it.e=['🍎','🍌','🍇','🍓','🍊','🥭'][Math.floor(Math.random()*6)];
 else{const ok=q.rule?q.rule[3]:()=>true,hasRight=HG.items.some(i=>ok(i.n));let n=2+Math.floor(Math.random()*98);if(!hasRight||Math.random()<.5)for(let k=0;k<50&&!ok(n);k++)n=2+Math.floor(Math.random()*98);it.n=n;it.l=String(n)}
 HG.items.push(it)}
function hgTrafficHit(it,now){const q=HG.q,kid=HG.kid;if(!q||!q.ph)return;
 if(q.ph==='red'){HG.score=Math.max(0,HG.score-(kid?1:2));hgBeep(150,.35,'sawtooth');HG.fx.push({x:it.x,y:it.y,t:now,good:false});it.shake=now;it.born=now;if(!q.said||now-q.said>2500){q.said=now;sayFree(hgT('Red means freeze!','ఎరుపు అంటే ఆగాలి!'),LLANG)}return}
 if(!kid&&q.rule&&!q.rule[3](it.n)){HG.score=Math.max(0,HG.score-1);hgBeep(180,.3,'square');HG.fx.push({x:it.x,y:it.y,t:now,good:false});it.shake=now;it.born=now;return}
 HG.items=HG.items.filter(i=>i!==it);HG.fx.push({x:it.x,y:it.y,t:now,c:it.c,good:true});HG.score+=1;hgBeep(600+Math.random()*500,.12)}
function hgTrafficDraw(c,W,H,M){const q=HG.q;if(!q||!q.ph)return;const r=M*.035,cx=W/2,cy=H*.175;c.fillStyle='#263238';hgRR(c,cx-r*4.2,cy-r*1.35,r*8.4,r*2.7,r*.8);c.fill();
 [['red','#E53935'],['yellow','#FDD835'],['green','#43A047']].forEach(([p,col],i)=>{c.globalAlpha=q.ph===p?1:.18;c.fillStyle=col;c.beginPath();c.arc(cx+(i-1)*r*2.7,cy,r,0,7);c.fill()});c.globalAlpha=1}
