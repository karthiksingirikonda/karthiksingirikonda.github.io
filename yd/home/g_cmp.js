/* 🏠 Home Game "cmp" – loaded on demand by home.js (needs home/hg.js first). */
/* ⚖️ Heavier or Longer?: Ditya sees two things and stomps the heavier / lighter / longer / shorter one · Yuvaan compares units (kg & g, m & cm, km & m, cm & mm) and trick pairs – "Same" is a real answer. The balance tips or the bars grow after the answer. */
const HG_CPK=[['🐘','elephant','ఏనుగు','🐭','mouse','ఎలుక','w'],['🍉','watermelon','పుచ్చకాయ','🍋','lemon','నిమ్మకాయ','w'],['🚌','bus','బస్సు','🚲','bicycle','సైకిల్','w'],['🐄','cow','ఆవు','🐔','hen','కోడి','w'],
 ['🪨','rock','బండరాయి','🪶','feather','ఈక','w'],['🎃','pumpkin','గుమ్మడికాయ','🍓','strawberry','స్ట్రాబెర్రీ','w'],['🐻','bear','ఎలుగుబంటి','🐝','bee','తేనెటీగ','w'],
 ['🚂','train','రైలు','🚗','car','కారు','l'],['🐊','crocodile','మొసలి','🦎','lizard','బల్లి','l'],['🐍','snake','పాము','🐛','caterpillar','గొంగళి పురుగు','l'],['🚢','ship','ఓడ','🛶','canoe','చిన్న పడవ','l'],
 ['🐋','whale','తిమింగలం','🐟','fish','చేప','l'],['🥒','cucumber','దోసకాయ','🥜','peanut','వేరుశనగ','l']];
const HG_CPY=[['w','🪶','1 kg of cotton','1 kg దూది','🔩','1 kg of iron','1 kg ఇనుము','S','Both are 1 kg – the same! Cotton just takes up much more space.','రెండూ 1 kg – సమానం! దూది ఎక్కువ చోటు ఆక్రమిస్తుంది, అంతే.'],
 ['w','🐳','a blue whale','నీలి తిమింగలం','🐘','an elephant','ఏనుగు','A','A blue whale weighs about as much as 20 or more elephants put together!','నీలి తిమింగలం సుమారు 20 కంటే ఎక్కువ ఏనుగులంత బరువు ఉంటుంది!'],
 ['w','💧','1 litre of water','1 లీటర్ నీళ్ళు','🫗','1 litre of oil','1 లీటర్ నూనె','A','Water is heavier – that is why oil floats on top of water.','నీళ్ళు బరువు – అందుకే నూనె నీటి పైన తేలుతుంది.'],
 ['w','🏖️','a bucket of sand','ఒక బకెట్ ఇసుక','🍿','a bucket of popcorn','ఒక బకెట్ పాప్‌కార్న్','A','Same bucket, but sand packs tightly with no air gaps – so it is much heavier.','ఒకే బకెట్, కానీ ఇసుక గట్టిగా, ఖాళీ లేకుండా నిండుతుంది – అందుకే చాలా బరువు.'],
 ['l','👐','your arm span','నీ చేతుల వెడల్పు','🧍','your height','నీ ఎత్తు','S','For most people they are about the same! Stretch your arms and ask a grown-up to measure.','చాలామందికి ఇవి దాదాపు సమానం! చేతులు చాపి, పెద్దవాళ్ళను కొలవమను.']];
function hgCmpGen(){const w=Math.random()<.5,t=Math.random(),sm=Math.random()<.2;let a,b,A,B,ua,ub,base,tag;
 if(w){if(t<.6){a=hgRnd(1,5);base=1000;ua='kg';ub='g';A=a+' kg'}else{a=1;const g=hgRnd(1,9)*100;base=1000;ua='kg';ub='g';A='1 kg '+g+' g';a=1+g/1000}tag='w'}
 else{const k=hgRnd(0,2);if(k===0){a=hgRnd(1,5);base=100;ua='m';ub='cm'}else if(k===1){a=hgRnd(1,3);base=1000;ua='km';ub='m'}else{a=hgRnd(1,9);base=10;ua='cm';ub='mm'}A=a+' '+ua;tag='l'}
 const big=Math.round(a*base);let bv;if(sm)bv=big;else{const st=base===10?1:base===100?10:100;do{bv=big+hgRnd(-5,5)*st}while(bv===big||bv<=0)}
 B=bv+' '+ub;const r=bv===big?'S':big>bv?'A':'B',fl=Math.random()<.5;
 return{tag,A:fl?B:A,B:fl?A:B,right:r==='S'?'S':(r==='A')!==fl?'A':'B',big,bv,ua,ub,base,a,Araw:A,Braw:B}}
function hgCmpQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let right,opts,q,why,P,low=Math.random()<.35;
 const W_=[['Which is heavier?','ఏది బరువు?'],['Which is lighter?','ఏది తేలిక?']],L_=[['Which is longer?','ఏది పొడవు?'],['Which is shorter?','ఏది పొట్టి?']];
 if(kid){const p=hgUnused(HG_CPK,'cpk'),fl=Math.random()<.5,X={e:p[0],t:hgT(p[1],p[2])},Y={e:p[3],t:hgT(p[4],p[5])};P={tag:p[6],L:fl?Y:X,R:fl?X:Y,big:fl?'B':'A'};
  right=low?(P.big==='A'?'B':'A'):P.big;const QQ=p[6]==='w'?W_:L_;q=hgT(QQ[low?1:0][0],QQ[low?1:0][1]);
  const win=right==='A'?P.L:P.R,lose=right==='A'?P.R:P.L,adj=p[6]==='w'?(low?['lighter','తేలిక']:['heavier','బరువు']):(low?['shorter','పొట్టి']:['longer','పొడవు']);
  why=hgT('Yes! The '+win.t+' is '+adj[0]+' than the '+lose.t+'.','అవును! '+lose.t+' కంటే '+win.t+' '+adj[1]+'.');opts=['A','B']}
 else if(Math.random()<.3){const f=hgUnused(HG_CPY,'cpy');P={tag:f[0],L:{e:f[1],t:hgT(f[2],f[3])},R:{e:f[4],t:hgT(f[5],f[6])},big:f[7]};low=0;right=f[7];why=hgT(f[8],f[9]);q=hgT(f[0]==='w'?'Which is heavier?':'Which is longer?',f[0]==='w'?'ఏది బరువు?':'ఏది పొడవు?');opts=['A','B','S']}
 else{const g=hgCmpGen();if(g.right==='S')low=0;P={tag:g.tag,L:{t:g.A},R:{t:g.B},big:g.right,vals:1};right=g.right==='S'?'S':low?(g.right==='A'?'B':'A'):g.right;
  const QQ=g.tag==='w'?W_:L_;q=hgT(QQ[low?1:0][0],QQ[low?1:0][1]);const conv=hgT('1 '+g.ua+' = '+g.base+' '+g.ub+'. ','1 '+g.ua+' = '+g.base+' '+g.ub+'. ');
  why=g.right==='S'?hgT(conv+g.Araw+' = '+g.big+' '+g.ub+' – the same as '+g.Braw+'!',conv+g.Araw+' = '+g.big+' '+g.ub+' – '+g.Braw+' కి సమానం!')
   :hgT(conv+'So compare '+g.big+' '+g.ub+' and '+g.bv+' '+g.ub+'.',conv+'కాబట్టి '+g.big+' '+g.ub+', '+g.bv+' '+g.ub+' పోల్చు.');opts=['A','B','S']}
 const lab=o=>o==='S'?'🟰 '+hgT('Same','సమానం'):((o==='A'?P.L:P.R).e?(o==='A'?P.L:P.R).e+' ':'')+(o==='A'?P.L:P.R).t;
 const n=opts.length,wd=.9/n-.03;HG.items=opts.map((o,i)=>Object.assign(kid?{x:.05+(i+.5)*.9/n,y:.82,w:wd,h:.15}:{x:i<2?(i?.74:.26):.5,y:i<2?.73:.85,w:.44,h:.1},{c:HG_COL[(i+1)%8],l:lab(o),born:now,life:1e9,ans:o}));
 HG.q={right,why,P,wait:0};document.getElementById('hgQ').textContent=(P.tag==='w'?'⚖️ ':'📏 ')+q;sayFree(q+(kid?'':' '+P.L.t+', '+P.R.t),LLANG)}
function hgCmpDraw(c,W,H,M){const q=HG.q;if(!q||!q.P)return;const P=q.P;c.fillStyle='#ffffff14';hgRR(c,W*.04,H*.14,W*.92,H*.52,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const fit=(t,fs,mw)=>{c.font=`900 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`;const w=c.measureText(t).width;if(w>mw){fs*=mw/w;c.font=`900 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`}};
 const es=Math.round(Math.min(M*.15,H*.09));
 if(P.tag==='w'){const tilt=q.done?(P.big==='A'?1:P.big==='B'?-1:0)*.14:0,cx=W/2,cy=H*.5,L=W*.27,dx=Math.cos(tilt)*L,dy=Math.sin(tilt)*L,pts=[[cx-dx,cy+dy],[cx+dx,cy-dy]];
  c.fillStyle='#8D6E63';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx-M*.05,H*.64);c.lineTo(cx+M*.05,H*.64);c.closePath();c.fill();
  c.strokeStyle='#D7CCC8';c.lineWidth=M*.014;c.lineCap='round';c.beginPath();c.moveTo(pts[0][0],pts[0][1]);c.lineTo(pts[1][0],pts[1][1]);c.stroke();
  [P.L,P.R].forEach((s,i)=>{const[x,y]=pts[i];c.fillStyle='#FFD54F';c.beginPath();c.ellipse(x,y+M*.012,W*.13,M*.02,0,0,7);c.fill();
   let yy=y-M*.03;if(s.e){c.font=`${es}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(s.e,x,yy-es*.5);yy-=es*1.2}
   fit(s.t,Math.round(Math.min(M*.065,H*.045)),W*.42);c.fillStyle='#fff';c.fillText(s.t,x,yy-M*.035)});
  if(!q.done){c.font=`900 ${Math.round(M*.06)}px system-ui`;c.fillStyle='#FFD54F';c.fillText('?',cx,cy-M*.06)}return}
 [P.L,P.R].forEach((s,i)=>{const y=H*(i?.47:.27);let x=W*.1;if(s.e){c.font=`${es}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(s.e,x+es*.5,y);x+=es*1.15}
  c.textAlign='left';fit(s.t,Math.round(Math.min(M*.065,H*.045)),W*.9-x);c.fillStyle='#fff';c.fillText(s.t,x,y);c.textAlign='center';
  const win=P.big==='S'||(P.big==='A')===(i===0),bw=q.done?W*.8*(P.big==='S'||win?1:.45):W*.8;c.fillStyle=q.done?(win?'#FFD54F':'#90A4AE'):'#ffffff22';hgRR(c,W*.1,y+H*.045,bw,H*.03,H*.015);c.fill()});
 if(!q.done){c.font=`900 ${Math.round(M*.06)}px system-ui`;c.fillStyle='#FFD54F';c.fillText('?',W*.9,H*.37)}}
