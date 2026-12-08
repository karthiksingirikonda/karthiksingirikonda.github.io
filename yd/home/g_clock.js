/* 🏠 Home Game "clock" – loaded on demand by home.js (needs home/hg.js first). */
/* 🕐 clock time: a big clock is shown – stomp the right time (Ditya: o'clock only, 12 as a trap for the long hand · Yuvaan: 5-minute times, "after N minutes" and "minutes to the next o'clock") */
const hgTm=(h,m)=>h+':'+String(m).padStart(2,'0'),hgH12=h=>((h-1)%12+12)%12+1;
function hgClockQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let h,m,right,opts,q,why;
 if(kid){h=hgRnd(1,12);m=0;right=String(h);const s=new Set([h]);if(h!==12&&Math.random()<.5)s.add(12);while(s.size<3)s.add(hgRnd(1,12));opts=hgPick([...s].map(String),3);
  q=hgT("What o'clock is it?",'ఇప్పుడు ఎన్ని గంటలు?');why=hgT("Yes! The short hand shows "+h+" – it is "+h+" o'clock.",'అవును! చిన్న ముల్లు '+h+' చూపిస్తోంది – ఇప్పుడు '+h+' గంటలు.')}
 else{const t=Math.random();h=hgRnd(1,12);m=Math.random()<.5?hgPick([0,15,30,45],1)[0]:5*hgRnd(1,11);const s=new Set();
  if(t<.5){right=hgTm(h,m);s.add(right);s.add(hgTm(m?m/5:12,(h%12)*5));if(m>=30)s.add(hgTm(hgH12(h+1),m));else s.add(hgTm(hgH12(h-1),m));s.add(hgTm(h,(m+5)%60));
   q=hgT('What time is it?','ఇప్పుడు సమయం ఎంత?');const ph=m===15?' – quarter past '+h:m===30?' – half past '+h:m===45?' – quarter to '+hgH12(h+1):'';
   why=hgT('Yes! It is '+right+ph+'.','అవును! సమయం '+right+'.')}
  else if(t<.8){const add=hgPick([15,20,30,40,45],1)[0],tot=h*60+m+add,rh=hgH12(Math.floor(tot/60)),rm=tot%60;right=hgTm(rh,rm);s.add(right);
   s.add(hgTm(h,(m+add)%60));s.add(hgTm(rh,(rm+10)%60));s.add(hgTm(hgH12(rh+1),rm));
   q=hgT('Time after '+add+' minutes?',add+' నిమిషాల తర్వాత సమయం?');why=hgT(hgTm(h,m)+' plus '+add+' minutes is '+right+'.',hgTm(h,m)+' + '+add+' నిమిషాలు = '+right+'.')}
  else{if(!m)m=5*hgRnd(1,11);const nx=hgH12(h+1),r=60-m;right=r+' min';s.add(right);[r+5,r-5,m,r+10].forEach(v=>{if(v>0&&v<60&&s.size<4)s.add(v+' min')});
   q=hgT('Minutes to '+nx+":00?",nx+':00 కి ఎన్ని నిమిషాలు?');why=hgT('The long hand is on '+m+' minutes. 60 − '+m+' = '+r+' minutes to go.','పెద్ద ముల్లు '+m+' నిమిషాల దగ్గర ఉంది. 60 − '+m+' = '+r+' నిమిషాలు.')}
  let k=0;while(s.size<4&&k++<50)s.add(hgTm(hgRnd(1,12),5*hgRnd(0,11)));opts=hgPick([...s].slice(0,4),4)}
 const n=opts.length,w=.9/n-.03;HG.items=opts.map((o,i)=>({x:.05+(i+.5)*.9/n,y:.8,w,h:.13,c:HG_COL[(i+1)%8],l:o,born:now,life:1e9,ans:o}));
 HG.q={h,m,right,why,wait:0};document.getElementById('hgQ').textContent='🕐 '+q;sayFree(q,LLANG)}
function hgClockDraw(c,W,H,M){const q=HG.q;if(!q||q.h==null)return;const R=Math.min(W*.32,H*.2),cx=W/2,cy=H*.43;
 c.fillStyle='#FFFDF6';c.beginPath();c.arc(cx,cy,R,0,7);c.fill();c.lineWidth=R*.06;c.strokeStyle=q.done?'#FFD54F':'#90CAF9';c.stroke();
 c.fillStyle='#1F2A44';c.textAlign='center';c.textBaseline='middle';c.font=`900 ${Math.round(R*.19)}px system-ui`;
 for(let i=1;i<=12;i++){const a=i*Math.PI/6-Math.PI/2;c.fillText(String(i),cx+Math.cos(a)*R*.8,cy+Math.sin(a)*R*.8)}
 c.strokeStyle='#90A4AE';for(let i=0;i<60;i++){if(i%5===0)continue;const a=i*Math.PI/30;c.lineWidth=R*.015;c.beginPath();c.moveTo(cx+Math.cos(a)*R*.93,cy+Math.sin(a)*R*.93);c.lineTo(cx+Math.cos(a)*R*.98,cy+Math.sin(a)*R*.98);c.stroke()}
 const hand=(ang,len,wd,col)=>{c.strokeStyle=col;c.lineWidth=wd;c.lineCap='round';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ang)*len,cy+Math.sin(ang)*len);c.stroke()};
 hand(((q.h%12)+q.m/60)*Math.PI/6-Math.PI/2,R*.48,R*.09,'#1F2A44');hand(q.m*Math.PI/30-Math.PI/2,R*.74,R*.05,'#E53935');
 c.fillStyle='#1F2A44';c.beginPath();c.arc(cx,cy,R*.06,0,7);c.fill()}
