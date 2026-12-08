/* 🏠 Home Game "shad" – loaded on demand by home.js (needs home/hg.js first). */
/* 🌞 Where's the Shadow?: a shadow is the dark place where a thing blocks the light. Stomp the answer.
   Ditya: which shadow belongs to this thing – A, B or C? (traps: two things of the same kind with a different outline), a lamp shines
   on a toy from one side – where does its shadow fall? (traps: the lamp's own side, both sides), and a torch moves nearer to / farther from
   a toy – does the shadow on the wall get bigger or smaller? (trap: the same size). The choices are read out.
   Yuvaan: morning sun in the east / evening sun in the west – which way does your shadow point? and the other way round, which time is it?
   (traps: the sun's own side, noon), which of three suns makes the longest / shortest shadow? (trap: the high sun), and a stick and a pole
   side by side at the same time – how long is the pole's shadow, or how tall is the tree? (traps: adding the difference, the same number).
   After the answer the shadows are drawn. */
const HG_SHG=[[['🐘','elephant','ఏనుగు'],['🐄','cow','ఆవు'],['🐖','pig','పంది'],['🐎','horse','గుర్రం'],['🦒','giraffe','జిరాఫీ'],['🐐','goat','మేక']],
 [['🐓','hen','కోడి'],['🦆','duck','బాతు'],['🦜','parrot','చిలుక'],['🦉','owl','గుడ్లగూబ']],
 [['🚲','cycle','సైకిల్'],['🛵','scooter','స్కూటర్'],['🚗','car','కారు'],['🚌','bus','బస్సు']],
 [['☂️','umbrella','గొడుగు'],['🍄','mushroom','పుట్టగొడుగు'],['🌴','palm tree','తాటి చెట్టు'],['🌳','tree','చెట్టు']],
 [['🐈','cat','పిల్లి'],['🐕','dog','కుక్క'],['🐇','rabbit','కుందేలు'],['🐿️','squirrel','ఉడుత']],
 [['🔑','key','తాళంచెవి'],['🔨','hammer','సుత్తి'],['✂️','scissors','కత్తెర'],['🥄','spoon','చెంచా']]];
const HG_SHT=[['🧸','teddy','టెడ్డీ'],['🪴','plant','మొక్క'],['🥤','cup','కప్పు'],['🏠','toy house','బొమ్మ ఇల్లు']];
const HG_SDD={E:['East','తూర్పు'],W:['West','పడమర'],N:['North','ఉత్తరం'],S:['South','దక్షిణం']};
const hgShDn=d=>hgT(HG_SDD[d][0],HG_SDD[d][1]);
const hgShM=v=>v+hgT(' m',v===1?' మీటరు':' మీటర్లు');
/* an emoji's shadow: drawn once on a small canvas, then filled dark */
const HG_SHC={};
function hgShSil(e,s){s=Math.max(16,Math.round(s));const k=e+s;if(HG_SHC[k])return HG_SHC[k];const cv=document.createElement('canvas');cv.width=cv.height=s;const x=cv.getContext('2d');
 x.textAlign='center';x.textBaseline='middle';x.font=`${Math.round(s*.78)}px "Noto Color Emoji",system-ui`;x.fillText(e,s/2,s/2+s*.03);x.globalCompositeOperation='source-in';x.fillStyle='#101418';x.fillRect(0,0,s,s);return HG_SHC[k]=cv}
function hgShadQ(){if(!HG)return;const kid=HG.kid,rr=Math.random(),L=['A','B','C'];let Q=null;
 for(let tries=0;tries<200&&!Q;tries++){
  if(kid){
   if(rr<.4){const g=hgPick(HG_SHG,1)[0],three=hgPick(g,3),t=three[0],o=hgPick(three,3),ok=L[o.indexOf(t)],nm=x=>hgT('the '+x[1],x[2]);
    Q={ty:'whose',t,o,right:ok,opts:L.map(l=>({l,ans:l})),
     q:hgT('Which is the '+t[1]+'\'s shadow?',t[2]+' నీడ ఏది?'),
     say:hgT('Here is '+nm(t)+'. Which shadow is the '+t[1]+'\'s? A, B or C?','ఇదిగో '+t[2]+'. '+t[2]+' నీడ ఏది? A, B లేదా C?'),
     why:hgT(ok+'! A shadow shows only the outline. '+hgShCap(nm(t))+'\'s outline fits '+ok+'. The others are '+o.filter(x=>x!==t).map(nm).join(' and ')+'.',ok+'! నీడలో అంచు ఆకారం మాత్రమే కనిపిస్తుంది. '+t[2]+' ఆకారం '+ok+'కి సరిపోతుంది. మిగిలినవి '+o.filter(x=>x!==t).map(x=>x[2]).join(', ')+'.'),dt:ok}}
   else if(rr<.7){const side=Math.random()<.5?'L':'R',t=hgPick(HG_SHT,1)[0],away=side==='L'?'R':'L',lab={L:hgT('⬅️ Left side','⬅️ ఎడమ వైపు'),R:hgT('➡️ Right side','➡️ కుడి వైపు'),B:hgT('↔️ Both sides','↔️ రెండు వైపులా')};
    Q={ty:'side',side,t,right:away,opts:hgPick(['L','R','B'],3).map(k=>({l:lab[k],ans:k})),
     q:hgT('Where does the shadow fall?','నీడ ఎటు పడుతుంది?'),
     say:hgT('The lamp shines on the '+t[1]+' from the '+(side==='L'?'left':'right')+'. Where does the shadow fall?','దీపం '+(side==='L'?'ఎడమ':'కుడి')+' వైపు నుంచి '+t[2]+' మీద వెలుగుతోంది. నీడ ఎటు పడుతుంది?'),
     why:hgT('The '+t[1]+' blocks the light, so the dark shadow falls on the other side – the '+(away==='L'?'left':'right')+' side, away from the lamp.',t[2]+' వెలుగును అడ్డుకుంటుంది, కాబట్టి నీడ అవతలి వైపు – దీపానికి దూరంగా '+(away==='L'?'ఎడమ':'కుడి')+' వైపు పడుతుంది.'),dt:lab[away]}}
   else{const near=Math.random()<.55,t=hgPick(HG_SHT,1)[0],lab={B:hgT('🔼 Bigger','🔼 పెద్దది'),S:hgT('🔽 Smaller','🔽 చిన్నది'),N:hgT('⏺️ Same size','⏺️ అంతే ఉంటుంది')},r=near?'B':'S';
    Q={ty:'big',near,t,right:r,opts:hgPick(['B','S','N'],3).map(k=>({l:lab[k],ans:k})),
     q:near?hgT('Torch moves NEARER. The shadow gets…?','టార్చ్ దగ్గరికి వస్తే నీడ…?'):hgT('Torch moves AWAY. The shadow gets…?','టార్చ్ దూరం జరిగితే నీడ…?'),
     say:hgT('The torch shines on the '+t[1]+' and makes a shadow on the wall. Now the torch moves '+(near?'nearer to':'farther from')+' the '+t[1]+'. Does the shadow get bigger, smaller, or stay the same?','టార్చ్ '+t[2]+' మీద వెలిగి, గోడ మీద నీడ పడుతుంది. ఇప్పుడు టార్చ్ '+t[2]+'కి '+(near?'దగ్గరగా':'దూరంగా')+' జరుగుతుంది. నీడ పెద్దదవుతుందా, చిన్నదవుతుందా, అంతే ఉంటుందా?'),
     why:near?hgT('Near the torch, the '+t[1]+' blocks much more of the light – so the shadow grows bigger!','టార్చ్ దగ్గర '+t[2]+' ఇంకా ఎక్కువ వెలుగును అడ్డుకుంటుంది – అందుకే నీడ పెద్దదవుతుంది!')
      :hgT('Far from the torch, the '+t[1]+' blocks less of the light – so the shadow gets smaller.','టార్చ్‌కి దూరంగా '+t[2]+' తక్కువ వెలుగును అడ్డుకుంటుంది – అందుకే నీడ చిన్నదవుతుంది.'),dt:lab[r]}}}
  else{
   if(rr<.35){const morn=Math.random()<.5,sun=morn?'E':'W',sh=morn?'W':'E',when={M:hgT('🌅 Morning','🌅 ఉదయం'),N:hgT('☀️ Noon','☀️ మధ్యాహ్నం'),V:hgT('🌇 Evening','🌇 సాయంత్రం')};
    if(Math.random()<.55){const third=hgPick(['N','S'],1)[0];
     Q={ty:'dir',back:0,sun,sh,morn,right:sh,opts:hgPick([sh,sun,third],3).map(d=>({l:hgShDn(d),ans:d})),
      q:morn?hgT('Morning sun – where does your shadow point?','ఉదయం ఎండ – నీ నీడ ఏ దిక్కుకు?'):hgT('Evening sun – where does your shadow point?','సాయంత్రం ఎండ – నీ నీడ ఏ దిక్కుకు?'),
      say:morn?hgT('It is early morning. The sun is in the east. Which way does your shadow point?','తెల్లవారి ఉదయం. సూర్యుడు తూర్పున ఉన్నాడు. నీ నీడ ఏ దిక్కుకు పడుతుంది?'):hgT('It is evening. The sun is in the west. Which way does your shadow point?','సాయంత్రం అయింది. సూర్యుడు పడమరన ఉన్నాడు. నీ నీడ ఏ దిక్కుకు పడుతుంది?'),
      why:hgT('Your shadow always points away from the sun. The sun is in the '+HG_SDD[sun][0].toLowerCase()+', so the shadow points '+HG_SDD[sh][0].toLowerCase()+'.','నీడ ఎప్పుడూ సూర్యుడికి వ్యతిరేక దిక్కుకు పడుతుంది. సూర్యుడు '+HG_SDD[sun][1]+'న ఉన్నాడు, కాబట్టి నీడ '+HG_SDD[sh][1]+' వైపు.'),dt:hgShDn(sh)}}
    else{const r=morn?'M':'V';
     Q={ty:'dir',back:1,sun,sh,morn,right:r,opts:hgPick(['M','N','V'],3).map(k=>({l:when[k],ans:k})),
      q:hgT('Shadow points '+HG_SDD[sh][0].toLowerCase()+' – what time?','నీడ '+HG_SDD[sh][1]+' వైపు – ఏ సమయం?'),
      say:hgT('Your long shadow points to the '+HG_SDD[sh][0].toLowerCase()+'. Is it morning, noon or evening?','నీ పొడవాటి నీడ '+HG_SDD[sh][1]+' వైపు పడుతోంది. ఇది ఉదయమా, మధ్యాహ్నమా, సాయంత్రమా?'),
      why:hgT('The shadow points away from the sun, so the sun is in the '+HG_SDD[sun][0].toLowerCase()+'. The sun is in the east in the morning and in the west in the evening – so it is '+(morn?'morning':'evening')+'. At noon the shadow is short, not long.',
       'నీడ సూర్యుడికి వ్యతిరేకంగా పడుతుంది, కాబట్టి సూర్యుడు '+HG_SDD[sun][1]+'న ఉన్నాడు. ఉదయం సూర్యుడు తూర్పున, సాయంత్రం పడమరన ఉంటాడు – కాబట్టి ఇది '+(morn?'ఉదయం':'సాయంత్రం')+'. మధ్యాహ్నం నీడ పొట్టిగా ఉంటుంది, పొడవుగా కాదు.'),dt:when[r]}}}
   else if(rr<.65){const ang=hgPick([14,32,62],3),longest=Math.random()<.6,tgt=longest?Math.min(...ang):Math.max(...ang),ok=L[ang.indexOf(tgt)];
    Q={ty:'len',ang,longest,right:ok,opts:L.map(l=>({l,ans:l})),
     q:longest?hgT('Which sun makes the LONGEST shadow?','ఏ సూర్యుడు అతి పొడవైన నీడ ఇస్తాడు?'):hgT('Which sun makes the SHORTEST shadow?','ఏ సూర్యుడు అతి పొట్టి నీడ ఇస్తాడు?'),
     say:hgT('The sun can be low or high in the sky. Which sun, A, B or C, makes the '+(longest?'longest':'shortest')+' shadow of the stick?','సూర్యుడు ఆకాశంలో కిందగా లేదా ఎత్తుగా ఉండొచ్చు. A, B, C లో ఏ సూర్యుడు కర్రకు అతి '+(longest?'పొడవైన':'పొట్టి')+' నీడ ఇస్తాడు?'),
     why:longest?hgT(ok+' – the lowest sun! Low light slides past the stick and lands far away, so the shadow is long. That is why morning and evening shadows are long.',ok+' – అన్నిటికంటే కిందగా ఉన్న సూర్యుడు! వాలుగా వచ్చే వెలుగు కర్రను దాటి దూరంగా పడుతుంది, అందుకే నీడ పొడవు. ఉదయం, సాయంత్రం నీడలు పొడవుగా ఉండేది అందుకే.')
      :hgT(ok+' – the highest sun! Light from high up lands close to the stick, so the shadow is short. Around midday, shadows are the shortest.',ok+' – అన్నిటికంటే ఎత్తున ఉన్న సూర్యుడు! పై నుంచి వచ్చే వెలుగు కర్ర దగ్గరే పడుతుంది, అందుకే నీడ పొట్టి. మధ్యాహ్నం వేళ నీడలు అతి పొట్టిగా ఉంటాయి.'),dt:ok}}
   else{const kk=hgPick([2,3,.5],1)[0],a=kk===.5?2:1,b=a*kk,p=kk===.5?hgPick([4,6,8,10],1)[0]:hgRnd(2,5),s=p*kk,back=Math.random()<.45,nums=[];
    const ans=back?p:s,given=back?s:p,tr=[back?s-(b-a):p+(b-a),given,ans+1,ans*2,ans-1];nums.push(ans);tr.forEach(v=>{if(v>0&&nums.indexOf(v)<0&&nums.length<3)nums.push(v)});if(nums.length<3)continue;
    const rule=kk===.5?hgT('the shadow is half as long as the thing','నీడ ఆ వస్తువులో సగం పొడవు'):hgT('the shadow is '+kk+' times as long as the thing','నీడ ఆ వస్తువు కంటే '+kk+' రెట్లు పొడవు');
    Q={ty:'ratio',a,b,p,s,back,kk,right:'n'+ans,opts:hgPick(nums,3).map(v=>({l:hgShM(v),ans:'n'+v})),
     q:back?hgT('The tree\'s shadow is '+hgShM(s)+'. How tall is the tree?','చెట్టు నీడ '+hgShM(s)+'. చెట్టు ఎత్తు ఎంత?'):hgT('How long is the pole\'s shadow?','స్తంభం నీడ పొడవు ఎంత?'),
     say:hgT('A stick '+hgShM(a)+' tall has a shadow '+hgShM(b)+' long. ','ఒక '+hgShM(a)+' ఎత్తు కర్ర నీడ '+hgShM(b)+' పొడవు. ')+(back?hgT('At the same time, a tree has a shadow '+hgShM(s)+' long. How tall is the tree?','అదే సమయంలో ఒక చెట్టు నీడ '+hgShM(s)+' పొడవు. చెట్టు ఎత్తు ఎంత?'):hgT('At the same time, a pole is '+hgShM(p)+' tall. How long is its shadow?','అదే సమయంలో ఒక స్తంభం ఎత్తు '+hgShM(p)+'. దాని నీడ పొడవు ఎంత?')),
     why:hgT('At the same time, '+rule+' ('+hgShM(a)+' → '+hgShM(b)+'). '+(back?'So the tree is '+hgShM(p)+' tall.':'So the pole\'s shadow is '+hgShM(s)+'.')+' Adding the difference does not work – the shadow grows in step with the height.',
      'ఒకే సమయంలో '+rule+' ('+hgShM(a)+' → '+hgShM(b)+'). '+(back?'కాబట్టి చెట్టు ఎత్తు '+hgShM(p)+'.':'కాబట్టి స్తంభం నీడ '+hgShM(s)+'.')+' తేడాను కూడితే సరిపోదు – ఎత్తుతో పాటే నీడ అదే లెక్కలో పెరుగుతుంది.'),
     dt:back?'🌳 '+hgShM(p):hgShM(s)}}}}
 if(!Q){HG.tm=setTimeout(hgShadQ,50);return}
 HG.items=hgPads(Q.opts,kid,7);Q.kid=kid;HG.q={right:Q.right,why:Q.why,shq:Q,wait:0};document.getElementById('hgQ').textContent='🌞 '+Q.q;
 Q.read=Q.say+(kid&&Q.ty!=='whose'?' '+Q.opts.map(o=>o.l.replace(/^\S+ /,'')).join(', ')+'?':'');sayFree(Q.read,LLANG)}
const hgShCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function hgShSun(c,x,y,r){c.fillStyle='#FFD54F';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='#FFD54F';c.lineWidth=Math.max(1,r*.15);for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3);c.lineTo(x+Math.cos(a)*r*1.7,y+Math.sin(a)*r*1.7);c.stroke()}}
function hgShadDraw(c,W,H,M){const q=HG.q;if(!q||!q.shq)return;const Q=q.shq,done=!!q.done,y0=H*.14,bh=H*.5,lw=Math.max(2,M*.005),L=['A','B','C'];
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();
 const lab=(t,x,y,fs,col)=>{c.fillStyle=col||'#ffffffaa';hgFitF(c,t,fs,W*.84,800);c.fillText(t,x,y)};
 if(Q.ty==='whose'){const s1=Math.min(bh*.34,W*.32);c.fillStyle='#fff';c.font=`${Math.round(s1*.8)}px "Noto Color Emoji",system-ui`;c.fillText(Q.t[0],W/2,y0+bh*.24);
  const s2=Math.min(bh*.3,W*.27);Q.o.forEach((x,i)=>{const cx=W*(.2+i*.3),cy=y0+bh*.7,ok=x===Q.t;c.fillStyle=done&&ok?'#FFF59D':'#E0E0E0';hgRR(c,cx-s2*.55,cy-s2*.55,s2*1.1,s2*1.1,s2*.1);c.fill();
   c.globalAlpha=done&&!ok?.35:1;c.drawImage(hgShSil(x[0],s2),cx-s2/2,cy-s2/2,s2,s2);c.globalAlpha=1;c.fillStyle=done&&ok?'#B2FF59':'#fff';hgFitF(c,L[i],s2*.3,s2,900);c.fillText(L[i],cx-s2*.42,cy-s2*.72)})}
 else if(Q.ty==='side'){const gy=y0+bh*.72,ox=W/2,s=Math.min(bh*.28,W*.24),lx=Q.side==='L'?W*.16:W*.84;
  c.strokeStyle='#ffffff66';c.lineWidth=lw;c.beginPath();c.moveTo(W*.06,gy);c.lineTo(W*.94,gy);c.stroke();
  /* the lamp on a stand */c.strokeStyle='#B0BEC5';c.lineWidth=lw*2;c.beginPath();c.moveTo(lx,gy);c.lineTo(lx,gy-s*.9);c.stroke();c.fillStyle='#FFF59D';c.beginPath();c.arc(lx,gy-s*.95,s*.16,0,7);c.fill();
  c.strokeStyle='#FFF59D88';c.lineWidth=lw;c.setLineDash([6,5]);[-.3,0,.3].forEach(k=>{c.beginPath();c.moveTo(lx,gy-s*.95);c.lineTo(ox,gy-s*(.45+k));c.stroke()});c.setLineDash([]);
  if(done){const dir=Q.side==='L'?1:-1;c.fillStyle='#00000099';c.beginPath();c.ellipse(ox+dir*s*.85,gy+s*.03,s*.7,s*.09,0,0,7);c.fill()}
  c.fillStyle='#fff';c.font=`${Math.round(s*.8)}px "Noto Color Emoji",system-ui`;c.fillText(Q.t[0],ox,gy-s*.45);
  if(!done){lab('?',W*.33,gy+bh*.12,M*.05,'#FFD54F');lab('?',W*.67,gy+bh*.12,M*.05,'#FFD54F')}else lab('✅ '+Q.dt,W/2,gy+bh*.14,M*.04,'#FFD54F')}
 else if(Q.ty==='big'){const gy=y0+bh*.8,wx=W*.86,tx=W*.56,s=Math.min(bh*.2,W*.16),f0=W*.32,f1=Q.near?W*.42:W*.14,fx=done?f1:f0,now=performance.now();
  c.fillStyle='#ffffff22';c.fillRect(wx-W*.04,y0+bh*.06,W*.1,gy-y0-bh*.06);lab(hgT('wall','గోడ'),wx+W*.01,y0+bh*.03,M*.028);
  const sh=s*.7*(wx-fx)/(tx-fx);c.globalAlpha=.85;c.drawImage(hgShSil(Q.t[0],sh),wx+W*.01-sh/2,gy-bh*.3-sh/2,sh,sh);c.globalAlpha=1;
  c.fillStyle='#fff';c.font=`${Math.round(s*.7)}px "Noto Color Emoji",system-ui`;c.fillText(Q.t[0],tx,gy-bh*.3);
  c.fillStyle='#FFF59D';c.beginPath();c.moveTo(fx,gy-bh*.3);c.lineTo(fx-s*.5,gy-bh*.3-s*.18);c.lineTo(fx-s*.5,gy-bh*.3+s*.18);c.closePath();c.fill();c.fillStyle='#90A4AE';c.fillRect(fx-s*1.1,gy-bh*.3-s*.12,s*.62,s*.24);
  if(!done){c.strokeStyle='#FFD54F';c.lineWidth=lw*1.4;const a=Q.near?1:-1,x1=f0-s*.6,x2=x1+a*W*.1,yy=gy-bh*.08;c.beginPath();c.moveTo(x1,yy);c.lineTo(x2,yy);c.lineTo(x2-a*M*.02,yy-M*.015);c.moveTo(x2,yy);c.lineTo(x2-a*M*.02,yy+M*.015);c.stroke()}
  lab(done?'✅ '+Q.dt:(Q.near?hgT('🔦 ➡️ nearer','🔦 ➡️ దగ్గరికి'):hgT('🔦 ⬅️ farther','🔦 ⬅️ దూరానికి')),W*.4,y0+bh*.95,M*.036,done?'#FFD54F':null)}
 else if(Q.ty==='dir'){const cx=W/2,cy=y0+bh*.46,R=Math.min(W*.36,bh*.38);
  c.strokeStyle='#ffffff33';c.lineWidth=lw;c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();
  [['N',0,-1],['S',0,1],['E',1,0],['W',-1,0]].forEach(([d,dx,dy])=>{c.fillStyle='#ffffffcc';hgFitF(c,hgShDn(d),M*.032,W*.2,800);c.fillText(hgShDn(d),cx+dx*(R+W*.0)*.78,cy+dy*R*.82)});
  const showSun=!Q.back||done,showSh=Q.back||done,sx=Q.sun==='E'?1:-1;
  if(showSh){c.fillStyle='#000000aa';c.beginPath();c.ellipse(cx-sx*R*.32,cy,R*.32,R*.07,0,0,7);c.fill()}
  if(showSun)hgShSun(c,cx+sx*R*1.02,cy-R*.35,R*.1);
  c.fillStyle='#fff';c.font=`${Math.round(R*.3)}px "Noto Color Emoji",system-ui`;c.fillText('🧍',cx,cy-R*.12);
  lab(done?'✅ '+Q.dt:hgT('🤔 A shadow points away from the sun','🤔 నీడ సూర్యుడికి వ్యతిరేక దిక్కుకు'),W/2,y0+bh*.95,M*.034,done?'#FFD54F':null)}
 else if(Q.ty==='len'){const gy=y0+bh*.78,sx0=W*.3,hs=bh*.2,R=Math.min(W*.5,bh*.6),cols=['#FFD54F','#FF8A65','#81D4FA'];
  c.strokeStyle='#ffffff66';c.lineWidth=lw;c.beginPath();c.moveTo(W*.06,gy);c.lineTo(W*.94,gy);c.stroke();
  Q.ang.forEach((a,i)=>{const t=a*Math.PI/180,x=sx0-Math.cos(t)*R*.42,y=gy-hs-Math.sin(t)*R*.75;hgShSun(c,Math.max(W*.08,x),y,M*.03);c.fillStyle='#1F2A44';hgFitF(c,L[i],M*.034,M*.05,900);c.fillText(L[i],Math.max(W*.08,x),y);
   if(done){const len=Math.min(W*.6,hs/Math.tan(t));c.strokeStyle=cols[i];c.lineWidth=lw*2.2;c.globalAlpha=Q.right===L[i]?1:.45;c.beginPath();c.moveTo(sx0,gy+lw*(i*2.2-2));c.lineTo(sx0+len,gy+lw*(i*2.2-2));c.stroke();c.globalAlpha=1;
    c.fillStyle=cols[i];hgFitF(c,L[i],M*.03,M*.05,900);c.fillText(L[i],Math.min(W*.92,sx0+len+M*.025),gy+bh*.05+i*M*.035)}});
  c.strokeStyle='#A1887F';c.lineWidth=lw*2.4;c.beginPath();c.moveTo(sx0,gy);c.lineTo(sx0,gy-hs);c.stroke();
  lab(done?'✅ '+Q.dt:hgT('🤔 Low sun or high sun?','🤔 కింద సూర్యుడా, ఎత్తు సూర్యుడా?'),W/2,y0+bh*.96,M*.034,done?'#FFD54F':null)}
 else{/* stick and pole/tree with their shadows, drawn to scale */const gy=y0+bh*.8,mx=Math.max(Q.p,Q.s,Q.a,Q.b),u=Math.min(bh*.6/Math.max(Q.p,Q.a),W*.36/Math.max(Q.s,Q.b));
  hgShSun(c,W*.1,y0+bh*.1,M*.03);c.strokeStyle='#ffffff66';c.lineWidth=lw;c.beginPath();c.moveTo(W*.06,gy);c.lineTo(W*.94,gy);c.stroke();
  const one=(x,h,s,hk,sk,tree)=>{c.fillStyle='#00000099';c.fillRect(x,gy-lw,s*u,lw*2.4);c.strokeStyle=tree?'#66BB6A':'#A1887F';c.lineWidth=lw*2.4;c.beginPath();c.moveTo(x,gy);c.lineTo(x,gy-h*u);c.stroke();
   if(tree){c.fillStyle='#66BB6A';c.beginPath();c.arc(x,gy-h*u,Math.max(6,h*u*.12),0,7);c.fill()}
   c.fillStyle=hk?'#FFD54F':'#fff';hgFitF(c,hk?'?':hgShM(h),M*.034,W*.14,900);c.fillText(hk?'?':hgShM(h),x-W*.06,gy-h*u/2);
   c.fillStyle=sk?'#FFD54F':'#fff';hgFitF(c,sk?'?':hgShM(s),M*.034,W*.16,900);c.fillText(sk?'?':hgShM(s),x+s*u/2,gy+bh*.06)};
  one(W*.14,Q.a,Q.b,0,0,0);one(W*.5,Q.p,Q.s,Q.back&&!done,!Q.back&&!done,Q.back);
  lab(done?'✅ '+Q.dt:hgT('🤔 Same time, same sun','🤔 ఒకే సమయం, ఒకే సూర్యుడు'),W/2,y0+bh*.95,M*.034,done?'#FFD54F':null)}}
