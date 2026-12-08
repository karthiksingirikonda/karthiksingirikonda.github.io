/* 🏠 Home Game "graph" – loaded on demand by home.js (needs home/hg.js first). */
/* 📊 Picture Graph: read a picture graph. Stomp the answer.
   Ditya: one picture = one thing. Which row has the most / the fewest? (trap: the pictures in some rows are spread out, so the LONGEST row
   is not always the one with the most – count, don't just look), and how many in one row? (trap: another row's count, ±1). The choices are read out.
   Yuvaan: a key says what one picture stands for (2, 5 or 10), and half a picture is half of that. How many in one row? (trap: the number of
   pictures), how many more in one row than in another? (trap: the difference in pictures), how many in all? (trap: all the pictures) and
   how many pictures must we draw for a new number? (trap: the number itself). After the answer every row's number is shown. */
const HG_GRT=[
 {t:['Fruits sold at the shop','కొట్లో అమ్మిన పండ్లు'],kd:['fruits','పండ్లు'],v:['were sold','అమ్మారు'],nx:['The next day {n} {i} were sold.','తర్వాతి రోజు {n} {i} అమ్మారు.'],
  it:[['🍎','apples','ఆపిల్ పండ్లు'],['🍌','bananas','అరటి పండ్లు'],['🥭','mangoes','మామిడి పండ్లు'],['🍊','oranges','నారింజ పండ్లు'],['🍋','lemons','నిమ్మకాయలు']]},
 {t:['Birds seen in the garden','తోటలో కనిపించిన పక్షులు'],kd:['birds','పక్షులు'],v:['were seen','కనిపించాయి'],nx:['The next day {n} {i} were seen.','తర్వాతి రోజు {n} {i} కనిపించాయి.'],
  it:[['🐦','sparrows','పిచ్చుకలు'],['🦜','parrots','చిలుకలు'],['🕊️','pigeons','పావురాలు'],['🦚','peacocks','నెమళ్ళు'],['🦆','ducks','బాతులు']]},
 {t:['Vehicles that went past the school','బడి ముందు నుంచి వెళ్ళిన వాహనాలు'],kd:['vehicles','వాహనాలు'],v:['went past','వెళ్ళాయి'],nx:['The next day {n} {i} went past.','తర్వాతి రోజు {n} {i} వెళ్ళాయి.'],
  it:[['🚗','cars','కార్లు'],['🚌','buses','బస్సులు'],['🛺','autos','ఆటోలు'],['🚲','cycles','సైకిళ్ళు'],['🏍️','motorbikes','మోటార్‌బైకులు']]},
 {t:['Flowers in the garden','తోటలో పూలు'],kd:['flowers','పూలు'],v:['are there','ఉన్నాయి'],nx:['Another garden has {n} {i}.','ఇంకో తోటలో {n} {i} ఉన్నాయి.'],
  it:[['🌻','sunflowers','పొద్దుతిరుగుడు పూలు'],['🌹','roses','గులాబీలు'],['🌺','hibiscus flowers','మందార పూలు'],['🌼','marigolds','బంతి పూలు']]}];
const hgGrCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const hgGrOb=s=>s.replace(/ు$/,'');   // Telugu: "పండ్లు" → "పండ్ల" (before కంటే)
const hgGrPe=n=>n===1?'1 picture':n+' pictures',hgGrPt=n=>n+' బొమ్మ'+(n===1?'':'లు');
const hgGrH=(p,h)=>h?(p?p+'½':'½'):String(p);   // 3 and a half → "3½"
function hgGrOpts(r,tr){const o=[r];tr.concat([r+1,r-1,r+2]).forEach(t=>{if(o.length<3&&t>0&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgGraphQ(){if(!HG)return;const kid=HG.kid,th=hgUnused(HG_GRT,'grt');let Q;const r=Math.random();
 const nm=i=>hgT(Q.it[i][1],Q.it[i][2]);
 if(kid){Q={th,it:hgPick(th.it,3),k:1};
  let n;do{n=[hgRnd(2,7),hgRnd(2,7),hgRnd(2,7)]}while(new Set(n).size<3);Q.n=n;Q.h=[0,0,0];
  const list=[0,1,2].map(i=>nm(i)+' '+n[i]).join(', ');
  if(r<.6){const most=Math.random()<.6,a=n.indexOf(most?Math.max(...n):Math.min(...n));
   Object.assign(Q,{ty:most?'most':'least',a,right:String(a),opts:[0,1,2].map(i=>({l:hgGrCap(nm(i)),ans:String(i)})),
    q:most?hgT('Which row has the most?','ఏ వరుసలో ఎక్కువ ఉన్నాయి?'):hgT('Which row has the fewest?','ఏ వరుసలో తక్కువ ఉన్నాయి?'),
    say:hgT('Count the pictures in every row. Which row has the '+(most?'most':'fewest')+'?','ప్రతి వరుసలో బొమ్మలు లెక్కపెట్టు. ఏ వరుసలో '+(most?'ఎక్కువ':'తక్కువ')+' ఉన్నాయి?'),
    why:hgT(hgGrCap(list)+'. '+hgGrCap(nm(a))+' – '+n[a]+' is the '+(most?'most':'fewest')+'! Count them – a long row is not always the biggest.',
     list+'. '+nm(a)+' – '+n[a]+', అన్నిటికంటే '+(most?'ఎక్కువ':'తక్కువ')+'! లెక్కపెట్టు – పొడవైన వరుసలో ఎప్పుడూ ఎక్కువ ఉండవు.')})}
  else{const a=hgRnd(0,2),o=n.filter((x,i)=>i!==a);
   Object.assign(Q,{ty:'count',a,right:String(n[a]),opts:hgGrOpts(n[a],[o[0],n[a]+1,n[a]-1]),q:hgT('How many '+nm(a)+'?','ఎన్ని '+nm(a)+'?'),
    say:hgT('Count the '+nm(a)+'. How many '+nm(a)+' are there?',nm(a)+' లెక్కపెట్టు. ఎన్ని '+nm(a)+' ఉన్నాయి?'),
    why:hgT('Count them one by one: '+[...Array(n[a])].map((x,i)=>i+1).join(', ')+'. There are '+n[a]+' '+nm(a)+'!','ఒక్కొక్కటిగా లెక్కపెట్టు: '+[...Array(n[a])].map((x,i)=>i+1).join(', ')+'. '+n[a]+' '+nm(a)+' ఉన్నాయి!')})}}
 else{const k=hgPick([2,2,5,5,10],1)[0],half=k!==5;Q={th,it:hgPick(th.it,4),k};
  let p,h;do{p=[0,1,2,3].map(()=>hgRnd(1,7));h=p.map(()=>half&&Math.random()<.3?1:0)}while(new Set(p.map((x,i)=>x*2+h[i])).size<4);
  Q.n=p;Q.h=h;const v=p.map((x,i)=>x*k+h[i]*k/2);Q.v=v;
  const tell=i=>hgT(hgGrCap(nm(i))+': '+(h[i]?p[i]+' × '+k+' = '+p[i]*k+', ½ = '+k/2+', so '+p[i]*k+' + '+k/2+' = '+v[i]:p[i]+' × '+k+' = '+v[i])+'.',
   nm(i)+': '+(h[i]?p[i]+' × '+k+' = '+p[i]*k+', ½ = '+k/2+', కాబట్టి '+p[i]*k+' + '+k/2+' = '+v[i]:p[i]+' × '+k+' = '+v[i])+'.');
  const key=hgT('1 picture = '+k+(half?', so half a picture = '+k/2:'')+'.','1 బొమ్మ = '+k+(half?', కాబట్టి సగం బొమ్మ = '+k/2:'')+'.');
  const pics=i=>p[i]+h[i];   // what a child counts if he forgets the key (a half picture counted as one)
  const t2=r<.28?'val':r<.52?'diff':r<.76?'total':'draw';Q.ty=t2;
  if(t2==='val'){const a=hgRnd(0,3);
   Object.assign(Q,{a,right:String(v[a]),opts:hgGrOpts(v[a],[pics(a),v[a]+k,v[a]-k]),q:hgT('How many '+nm(a)+' '+th.v[0]+'?','ఎన్ని '+nm(a)+' '+th.v[1]+'?'),
    say:hgT('Look at the key. How many '+nm(a)+' '+th.v[0]+'?','కీ చూడు. ఎన్ని '+nm(a)+' '+th.v[1]+'?'),
    why:key+' '+tell(a)+(pics(a)!==v[a]?hgT(' Not '+pics(a)+' – each picture is '+k+'!',' '+pics(a)+' కాదు – ప్రతి బొమ్మ '+k+'!'):'')})}
  else if(t2==='diff'){let a,b;do{a=hgRnd(0,3);b=hgRnd(0,3)}while(a===b||v[a]<=v[b]);const d=v[a]-v[b],pd=pics(a)-pics(b);
   Object.assign(Q,{a,b,right:String(d),opts:hgGrOpts(d,[pd,v[a]+v[b],d+k,d-k]),q:hgT('How many more '+nm(a)+' than '+nm(b)+'?',hgGrOb(nm(b))+' కంటే '+nm(a)+' ఎన్ని ఎక్కువ?'),
    say:hgT('Look at the key. How many more '+nm(a)+' than '+nm(b)+' '+th.v[0]+'?','కీ చూడు. '+hgGrOb(nm(b))+' కంటే '+nm(a)+' ఎన్ని ఎక్కువ '+th.v[1]+'?'),
    why:key+' '+tell(a)+' '+tell(b)+' '+v[a]+' − '+v[b]+' = '+d+hgT(' more.',' ఎక్కువ.')})}
  else if(t2==='total'){const s=v.reduce((x,y)=>x+y,0),ps=[0,1,2,3].reduce((x,i)=>x+pics(i),0);
   Object.assign(Q,{right:String(s),opts:hgGrOpts(s,[ps,s+k,s-k]),q:hgT('How many '+th.kd[0]+' '+th.v[0]+' in all?','మొత్తం ఎన్ని '+th.kd[1]+' '+th.v[1]+'?'),
    say:hgT('Look at the key. How many '+th.kd[0]+' '+th.v[0]+' in all?','కీ చూడు. మొత్తం ఎన్ని '+th.kd[1]+' '+th.v[1]+'?'),
    why:key+' '+[0,1,2,3].map(i=>nm(i)+' '+v[i]).join(', ')+'. '+v.join(' + ')+' = '+s+'.'+(ps!==s?hgT(' Not '+ps+' – that is only the pictures!',' '+ps+' కాదు – అవి బొమ్మలు మాత్రమే!'):'')})}
  else{const a=hgRnd(0,3),f=hgRnd(2,7),hh=half&&Math.random()<.45?1:0,N=f*k+hh*k/2,R=hgGrH(f,hh);
   const alt=hh?[String(N),String(f),String(f+1)]:[String(N),String(f+1),String(f*2)],o=[R];alt.concat([String(f+2)]).forEach(t=>{if(o.length<3&&o.indexOf(t)<0)o.push(t)});
   Object.assign(Q,{a,N,f,hh,right:R,opts:o.map(x=>({l:x,ans:x})),q:hgT(N+' '+nm(a)+' – how many pictures?',N+' '+nm(a)+' – ఎన్ని బొమ్మలు?'),
    say:hgT(th.nx[0].replace('{n}',N).replace('{i}',nm(a))+' Look at the key. How many pictures must we draw?',th.nx[1].replace('{n}',N).replace('{i}',nm(a))+' కీ చూడు. ఎన్ని బొమ్మలు గీయాలి?'),
    why:hh?hgT(N+' = '+f*k+' + '+k/2+'. '+f*k+' ÷ '+k+' = '+hgGrPe(f)+', and '+k/2+' is half of '+k+' – half a picture. So '+R+' pictures.',N+' = '+f*k+' + '+k/2+'. '+f*k+' ÷ '+k+' = '+hgGrPt(f)+', '+k/2+' అనేది '+k+'లో సగం – సగం బొమ్మ. కాబట్టి '+R+' బొమ్మలు.')
     :hgT('1 picture = '+k+'. '+N+' ÷ '+k+' = '+f+', so we draw '+hgGrPe(f)+' – not '+N+'!','1 బొమ్మ = '+k+'. '+N+' ÷ '+k+' = '+f+', కాబట్టి '+hgGrPt(f)+' గీస్తాం – '+N+' కాదు!')})}}
 /* rows' spacing: Yuvaan – one even step (a real picture graph); Ditya – some rows spread out, so the longest row is often NOT the answer */
 if(kid){const sp=Q.n.map(()=>Math.random()),a=Q.ty==='count'?-1:Q.a,mx=Q.n.indexOf(Math.max(...Q.n)),mn=Q.n.indexOf(Math.min(...Q.n));
  if(Q.ty==='most'&&Math.random()<.8){sp[a]=0;sp[mn]=1}else if(Q.ty==='least'&&Math.random()<.8){sp[a]=1;sp[mx]=0}Q.sp=sp}
 const opts=Q.ty==='most'||Q.ty==='least'?Q.opts:hgPick(Q.opts,3);HG.items=hgPads(opts,kid,2);
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,gq:Q,wait:0};document.getElementById('hgQ').textContent='📊 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* one emoji, centred (an opaque fill first – a see-through fillStyle fades colour emoji); half=1 → only its left half */
function hgGrEm(c,e,x,y,s,half){c.save();if(half){c.beginPath();c.rect(x-s,y-s,s,s*2);c.clip()}c.fillStyle='#000';c.font=`${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y);c.restore()}
function hgGrChip(c,x,y,t,s,col){c.fillStyle=col||'#FFD54F';hgRR(c,x-s*.75,y-s*.5,s*1.5,s,s*.3);c.fill();c.fillStyle='#1F2A44';hgFitF(c,t,s*.62,s*1.35,900);c.fillText(t,x,y+s*.03)}
function hgGraphDraw(c,W,H,M){const q=HG.q;if(!q||!q.gq)return;const Q=q.gq,kid=!!Q.kid,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now(),gl=.55+.45*Math.sin(now/160);
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const m=Q.n.length,top=y0+bh*(kid?.14:.24),bot=y0+bh*.86,rh=(bot-top)/m,A=W*.68,x0=W*.255,s=Math.min(rh*.6,A/(kid?9.6:9.8)),es=Math.min(rh*.5,W*.07);
 c.fillStyle='#ffffffcc';hgFitF(c,hgT(Q.th.t[0],Q.th.t[1]),Math.min(bh*.055,W*.045),W*.84,800);c.fillText(hgT(Q.th.t[0],Q.th.t[1]),W/2,y0+bh*.065);
 if(!kid){const kt=hgT('🔑 1 picture = '+Q.k,'🔑 1 బొమ్మ = '+Q.k),fs=Math.min(bh*.06,W*.05);c.font=`900 ${Math.round(fs)}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`;
  const w=Math.min(c.measureText(kt).width+fs,W*.8);c.fillStyle='#FFD54F';hgRR(c,W/2-w/2,y0+bh*.155-fs*.75,w,fs*1.5,fs*.4);c.fill();c.fillStyle='#1F2A44';hgFitF(c,kt,fs,w-fs*.6,900);c.fillText(kt,W/2,y0+bh*.155+fs*.04)}
 const hit=i=>done&&(Q.ty==='total'||(Q.ty==='diff'&&(i===Q.a||i===Q.b))||(['most','least','count','val'].indexOf(Q.ty)>=0&&i===Q.a));
 for(let i=0;i<m;i++){const y=top+(i+.5)*rh,n=Q.n[i],hf=Q.h[i];
  if(hit(i)){c.globalAlpha=gl*.5;c.fillStyle='#FFD54F55';hgRR(c,W*.05,y-rh*.46,W*.9,rh*.92,rh*.2);c.fill();c.globalAlpha=1}
  c.fillStyle='#ffffff22';c.fillRect(W*.06,y+rh*.48,W*.88,Math.max(1,M*.002));
  hgGrEm(c,Q.it[i][0],W*.1,y-rh*.1,es);c.fillStyle='#ffffffcc';const lb=hgT(Q.it[i][1],Q.it[i][2]);hgFitF(c,lb,rh*.2,W*.13,800);c.fillText(lb,W*.1,y+rh*.33);
  const st=kid?(s*1.12+(A/n-s*1.12)*Q.sp[i]):A/8.1;
  for(let j=0;j<n+hf;j++){const x=x0+st*(j+.5);hgGrEm(c,Q.it[i][0],x,y,s,j>=n);
   if(done&&kid&&i===Q.a){c.fillStyle='#FFD54F';c.font=`900 ${Math.round(s*.42)}px system-ui`;c.fillText(String(j+1),x,y+s*.72)}}
  if(done){const vt=kid?String(n):String(Q.v[i]);hgGrChip(c,W*.19,y,vt,Math.min(rh*.4,W*.05))}}
 let tt;
 if(kid)tt=done?'✅ '+(Q.ty==='count'?Q.right+' '+hgT(Q.it[Q.a][1],Q.it[Q.a][2]):hgT(Q.it[Q.a][1],Q.it[Q.a][2])+' '+Q.n[Q.a]):hgT('👀 Count – don\'t just look at the length!','👀 పొడవు చూడకు – లెక్కపెట్టు!');
 else tt=done?'✅ '+(Q.ty==='draw'?Q.N+' ÷ '+Q.k+' = '+Q.right+' '+hgT('pictures','బొమ్మలు'):Q.right):hgT('🤔 Every picture is '+Q.k+' – look at the key!','🤔 ప్రతి బొమ్మ '+Q.k+' – కీ చూడు!');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
