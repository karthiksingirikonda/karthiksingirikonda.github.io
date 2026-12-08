/* 🏠 Home Game "cal" – loaded on demand by home.js (needs home/hg.js first). */
/* 📅 Days & Months: Ditya finds the missing day in a week strip or the day that comes after · Yuvaan: month order, days in a month (knuckle trick), "in N days it will be…", the Nth month. Traps: the day before, one day too many. */
const HG_DY=[['Sunday','ఆదివారం','Sun','ఆది'],['Monday','సోమవారం','Mon','సోమ'],['Tuesday','మంగళవారం','Tue','మంగళ'],['Wednesday','బుధవారం','Wed','బుధ'],['Thursday','గురువారం','Thu','గురు'],['Friday','శుక్రవారం','Fri','శుక్ర'],['Saturday','శనివారం','Sat','శని']];
const HG_MO=[['January','జనవరి',31],['February','ఫిబ్రవరి',28],['March','మార్చి',31],['April','ఏప్రిల్',30],['May','మే',31],['June','జూన్',30],['July','జూలై',31],['August','ఆగస్టు',31],['September','సెప్టెంబర్',30],['October','అక్టోబర్',31],['November','నవంబర్',30],['December','డిసెంబర్',31]];
const hgDy=i=>hgT(HG_DY[(i%7+7)%7][0],HG_DY[(i%7+7)%7][1]),hgMo=i=>hgT(HG_MO[(i%12+12)%12][0],HG_MO[(i%12+12)%12][1]);
function hgCalQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let right,opts,q,why,cells=null,big=null,lab=o=>o;const s=new Set();
 if(kid){const d=hgRnd(0,6);
  if(Math.random()<.5){const st=hgRnd(0,3),miss=hgRnd(1,2);cells=[0,1,2,3].map(k=>k===miss?'?':hgT(HG_DY[(d+k)%7][2],HG_DY[(d+k)%7][3]));right=String((d+miss)%7);
   q=hgT('Which day is missing?','ఏ రోజు తప్పిపోయింది?');why=hgT('Yes! '+hgDy(d+miss-1)+', then '+hgDy(d+miss)+', then '+hgDy(d+miss+1)+'.','అవును! '+hgDy(d+miss-1)+', తర్వాత '+hgDy(d+miss)+', తర్వాత '+hgDy(d+miss+1)+'.')}
  else{big='📅 '+hgDy(d);right=String((d+1)%7);q=hgT('Which day comes after '+HG_DY[d][0]+'?',HG_DY[d][1]+' తర్వాత ఏ రోజు?');why=hgT('Yes! After '+hgDy(d)+' comes '+hgDy(d+1)+'.','అవును! '+hgDy(d)+' తర్వాత '+hgDy(d+1)+'.')}
  const r=+right;s.add(right);s.add(String((r+6)%7));s.add(String((r+1)%7));opts=hgPick([...s],3);lab=o=>hgDy(+o)}
 else{const t=Math.random();
  if(t<.25){const m=hgRnd(0,11),af=Math.random()<.6,r=(m+(af?1:11))%12;big='🗓️ '+hgMo(m);right=String(r);s.add(right);s.add(String((m+(af?11:1))%12));s.add(String((r+(af?1:11))%12));s.add(String((m+6)%12));
   q=af?hgT('Which month comes after '+HG_MO[m][0]+'?',HG_MO[m][1]+' తర్వాత ఏ నెల?'):hgT('Which month comes before '+HG_MO[m][0]+'?',HG_MO[m][1]+' ముందు ఏ నెల?');
   why=hgT(hgMo(af?m:r)+' → '+hgMo(af?r:m)+'. '+(m===11&&af?'After December a new year starts with January!':m===0&&!af?'Before January is December of the year before!':''),hgMo(af?m:r)+' → '+hgMo(af?r:m)+'. '+(m===11&&af?'డిసెంబర్ తర్వాత జనవరితో కొత్త సంవత్సరం మొదలవుతుంది!':m===0&&!af?'జనవరికి ముందు పోయిన సంవత్సరం డిసెంబర్!':''));lab=o=>hgMo(+o)}
  else if(t<.5){const m=hgUnused(HG_MO.map((x,i)=>i),'mo'),D=HG_MO[m][2];big='🗓️ '+hgMo(m);right=String(D);opts=hgPick(['28','30','31'],3);lab=o=>o==='28'?hgT('28 or 29','28 లేదా 29'):hgT(o+' days',o+' రోజులు');
   q=hgT('How many days in '+HG_MO[m][0]+'?',HG_MO[m][1]+' లో ఎన్ని రోజులు?');
   why=D===28?hgT('February has 28 days – and 29 in a leap year, once every 4 years.','ఫిబ్రవరిలో 28 రోజులు – లీప్ సంవత్సరంలో (4 ఏళ్ళకు ఒకసారి) 29.'):hgT('Count on your knuckles: a month on a knuckle has 31 days, a month in a dip has 30. '+hgMo(m)+' has '+D+'.','పిడికిలి మెటికల మీద లెక్కపెట్టు: మెటిక మీద పడే నెలకు 31, గుంటలో పడే నెలకు 30. '+hgMo(m)+' కి '+D+'.')}
  else if(t<.8){const d=hgRnd(0,6),n=hgPick([2,3,4,5,7,8,9,10,14],1)[0],r=(d+n)%7;big='📅 '+hgDy(d)+' + '+n;right=String(r);s.add(right);s.add(String((r+6)%7));s.add(String((r+1)%7));s.add(String(n===7||n===14?(d+1)%7:d));let k=0;while(s.size<4&&k++<20)s.add(String(hgRnd(0,6)));
   q=hgT('Today is '+HG_DY[d][0]+'. What day in '+n+' days?','ఈరోజు '+HG_DY[d][1]+'. '+n+' రోజుల తర్వాత ఏ రోజు?');
   why=n%7===0?hgT('Every 7 days the same day comes back – so it is '+hgDy(d)+' again!','ప్రతి 7 రోజులకు అదే రోజు మళ్ళీ వస్తుంది – అందుకే మళ్ళీ '+hgDy(d)+'!'):n>7?hgT(n+' days = 7 days + '+(n-7)+'. 7 days brings '+hgDy(d)+' back, then count '+(n-7)+' more: '+hgDy(r)+'.',n+' రోజులు = 7 + '+(n-7)+'. 7 రోజులకు మళ్ళీ '+hgDy(d)+', ఇంకా '+(n-7)+' లెక్కపెట్టు: '+hgDy(r)+'.'):hgT('Count on from '+hgDy(d)+': '+[1,2,3,4,5,6].slice(0,n).map(k=>hgDy(d+k)).join(', ')+'.',hgDy(d)+' నుంచి లెక్కపెట్టు: '+[1,2,3,4,5,6].slice(0,n).map(k=>hgDy(d+k)).join(', ')+'.');lab=o=>hgDy(+o)}
  else{const n=hgRnd(2,11);big='🗓️ '+n+hgT(['th','st','nd','rd'][n>3?0:n],'వ');right=String(n-1);s.add(right);s.add(String(n));s.add(String(n-2));s.add(String((n+1)%12));
   q=hgT('Which is month number '+n+' of the year?','సంవత్సరంలో '+n+'వ నెల ఏది?');why=hgT('January is 1, February is 2… so month '+n+' is '+hgMo(n-1)+'.','జనవరి 1, ఫిబ్రవరి 2… కాబట్టి '+n+'వ నెల '+hgMo(n-1)+'.');lab=o=>hgMo(+o)}
  if(!opts)opts=hgPick([...s].slice(0,4),4)}
 const n=opts.length;HG.items=kid?opts.map((o,i)=>({x:.05+(i+.5)*.9/n,y:.82,w:.9/n-.03,h:.15,c:HG_COL[(i+4)%8],l:lab(o),born:now,life:1e9,ans:o}))
  :opts.map((o,i)=>({x:n===3&&i===2?.5:i%2?.74:.26,y:i<2?.73:.85,w:.44,h:.1,c:HG_COL[(i+4)%8],l:lab(o),born:now,life:1e9,ans:o}));   // 2nd row ends above the ✕
 HG.q={right,why,cells,big,lab,wait:0};document.getElementById('hgQ').textContent='📅 '+q;sayFree(q,LLANG)}
function hgCalDraw(c,W,H,M){const q=HG.q;if(!q)return;c.fillStyle='#ffffff14';hgRR(c,W*.04,H*.14,W*.92,H*.52,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const fit=(t,fs,mw)=>{c.font=`900 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`;const w=c.measureText(t).width;if(w>mw){fs*=mw/w;c.font=`900 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`}};
 const pw=Math.min(W*.6,H*.3),px=W/2-pw/2,py=H*.19,ph=pw*.9;c.fillStyle='#FFFDF6';hgRR(c,px,py,pw,ph,M*.02);c.fill();c.fillStyle='#E53935';hgRR(c,px,py,pw,ph*.22,M*.02);c.fill();c.fillRect(px,py+ph*.12,pw,ph*.1);
 c.fillStyle='#fff';[.3,.7].forEach(k=>{c.beginPath();c.arc(px+pw*k,py+ph*.06,M*.012,0,7);c.fill()});
 if(q.cells){const n=q.cells.length,cw=Math.min(W*.86/n,M*.22),y=py+ph+H*.07,x0=W/2-cw*n/2;
  q.cells.forEach((t,i)=>{const miss=t==='?',lbl=miss&&q.done?hgT(HG_DY[+q.right][2],HG_DY[+q.right][3]):t;c.fillStyle=miss?(q.done?'#FFD54F':'#ffffff22'):'#ffffffdd';hgRR(c,x0+i*cw+4,y-cw*.32,cw-8,cw*.64,cw*.12);c.fill();
   if(miss&&!q.done){c.setLineDash([6,5]);c.strokeStyle='#FFD54F';c.lineWidth=M*.006;c.stroke();c.setLineDash([])}c.fillStyle=miss&&!q.done?'#FFD54F':'#1F2A44';fit(lbl,Math.round(cw*.3),cw-14);c.fillText(lbl,x0+i*cw+cw/2,y)});
  c.fillStyle='#1F2A44';fit('📅',Math.round(ph*.45),pw*.8);c.fillText('📅',W/2,py+ph*.6);return}
 const t=q.big||'';c.fillStyle='#1F2A44';fit(t,Math.round(ph*.2),pw*.9);c.fillText(t,W/2,py+ph*.6);
 if(q.done){c.fillStyle='#FFD54F';fit(q.lab(q.right),Math.round(Math.min(M*.09,H*.06)),W*.84);c.fillText(q.lab(q.right),W/2,py+ph+H*.07)}
 else{c.fillStyle='#FFD54F';c.font=`900 ${Math.round(M*.08)}px system-ui`;c.fillText('?',W/2,py+ph+H*.07)}}
