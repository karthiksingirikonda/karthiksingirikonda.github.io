/* 🏠 Home Game "combo" – loaded on demand by home.js (needs home/hg.js first). */
/* 👕 How Many Ways?: count every mix – none missed, none counted twice. Stomp the answer.
   Ditya (Teddy's shirts and shorts, drawn): the outfits on the line are all different but one is missing – which one, A, B or C?
   (traps: an outfit already on the line, an outfit with a colour Teddy does not have), and how many different outfits can Teddy make?
   (2 × 2 or 2 × 3 – trap: adding the clothes). The choices are read out.
   Yuvaan: shirts × shorts (× caps) – trap: adding; friends who each shake hands once (trap: counting every handshake twice);
   gold and silver from n runners – the order matters (trap: the handshake count); how many orders for k children in a line
   (trap: k × k). After the answer every outfit / every handshake line / every order is drawn (or the multiplication when there are too many). */
const HG_CBC=['#E53935','#1E88E5','#43A047','#FDD835','#FB8C00','#8E24AA','#EC407A','#00ACC1'];
const hgCbN=i=>hgT(HG_CN[HG_CBC[i]][0],HG_CN[HG_CBC[i]][1]);
const hgCbFit=(a,b)=>hgT(hgCbN(a)+' shirt with '+hgCbN(b)+' shorts',hgCbN(a)+' చొక్కా, '+hgCbN(b)+' నిక్కరు');
function hgComboQ(){if(!HG)return;const kid=HG.kid,rr=Math.random(),L=['A','B','C'];let Q=null;
 for(let tries=0;tries<300&&!Q;tries++){
  if(kid){
   if(rr<.55){/* which outfit is missing? */const ns=2,np=hgRnd(2,3),cols=hgPick([0,1,2,3,4,5,6,7],ns+np+1),S=cols.slice(0,ns),P=cols.slice(ns,ns+np),X=cols[ns+np];
    const all=[];S.forEach(a=>P.forEach(b=>all.push([a,b])));const mi=hgRnd(0,all.length-1),miss=all[mi],shown=hgPick(all.filter((v,i)=>i!==mi),all.length-1);
    const rep=hgPick(shown,1)[0],odd=Math.random()<.5?[X,miss[1]]:[miss[0],X];
    const o=hgPick([{f:miss,k:'r'},{f:rep,k:'d'},{f:odd,k:'x'}],3),li=k=>L[o.findIndex(y=>y.k===k)],ok=li('r');
    Q={ty:'miss',S,P,shown,o,miss,right:ok,opts:L.map(l=>({l,ans:l})),
     q:hgT('One outfit is missing. Which one?','ఒక జత లేదు. ఏది?'),
     say:hgT('Teddy makes every outfit he can, all different. One is missing. Which one?','టెడ్డీ తన బట్టలతో వీలైన అన్ని జతలూ వేసుకుంటాడు, అన్నీ వేరువేరు. ఒక జత లేదు. ఏది?')+' '+o.map((x,i)=>L[i]+': '+hgCbFit(x.f[0],x.f[1])).join('. ')+'.',
     why:hgT(ok+' – '+hgCbFit(miss[0],miss[1])+' is not on the line yet. '+li('d')+' is already there, and Teddy has no '+hgCbN(X)+' clothes for '+li('x')+'.',
      ok+' – '+hgCbFit(miss[0],miss[1])+' జత ఇంకా వరుసలో లేదు. '+li('d')+' ఇప్పటికే ఉంది, '+li('x')+' కోసం టెడ్డీ దగ్గర '+hgCbN(X)+' బట్టలు లేవు.'),dt:ok}}
   else{/* how many outfits? */const ns=2,np=hgRnd(2,3),cols=hgPick([0,1,2,3,4,5,6,7],ns+np),S=cols.slice(0,ns),P=cols.slice(ns),m=ns*np;
    const nums=[m,ns+np,np];if(new Set(nums).size<3){nums[1]=m-1;nums[2]=m+2}if(new Set(nums).size<3)continue;
    Q={ty:'count',S,P,C:[],m,right:'n'+m,opts:hgPick(nums,3).map(v=>({l:String(v),ans:'n'+v})),
     q:hgT('How many different outfits?','ఎన్ని వేరువేరు జతలు?'),
     say:hgT('Teddy has '+ns+' shirts and '+np+' shorts. Each shirt can go with any of the shorts. How many different outfits can he make?','టెడ్డీ దగ్గర '+ns+' చొక్కాలు, '+np+' నిక్కర్లు ఉన్నాయి. ప్రతి చొక్కానూ ప్రతి నిక్కరుతో వేసుకోవచ్చు. ఎన్ని వేరువేరు జతలు చేయగలడు?'),
     why:hgT('Each shirt makes '+np+' outfits: '+np+' + '+np+' = '+m+'. Adding the clothes, '+ns+' + '+np+', is not the same!','ఒక్కో చొక్కాతో '+np+' జతలు: '+np+' + '+np+' = '+m+'. బట్టలను కూడితే ('+ns+' + '+np+') సరిపోదు!'),dt:m+' '+hgT('outfits','జతలు')}}}
  else{
   if(rr<.3){/* shirts × shorts (× caps) */const ns=hgRnd(2,5),np=hgRnd(2,4),nc=Math.random()<.4?hgRnd(2,3):0,m=ns*np*(nc||1),add=ns+np+nc;
    if(add===m)continue;const nums=[m,add];[nc?ns*np:m+ns,m-np,m+np].forEach(v=>{if(v>0&&nums.indexOf(v)<0&&nums.length<3)nums.push(v)});if(nums.length<3)continue;
    const cols=hgPick([0,1,2,3,4,5,6,7],8),S=cols.slice(0,ns),P=hgPick(cols,np),C=nc?hgPick(cols,nc):[];
    Q={ty:'count',S,P,C,m,right:'n'+m,opts:hgPick(nums,3).map(v=>({l:String(v),ans:'n'+v})),
     q:nc?hgT('Shirt, shorts and cap – how many outfits?','చొక్కా, నిక్కరు, టోపీ – ఎన్ని జతలు?'):hgT('How many different outfits?','ఎన్ని వేరువేరు జతలు?'),
     say:nc?hgT('You have '+ns+' shirts, '+np+' shorts and '+nc+' caps. An outfit is one of each. How many different outfits?','నీ దగ్గర '+ns+' చొక్కాలు, '+np+' నిక్కర్లు, '+nc+' టోపీలు ఉన్నాయి. ఒక్కొక్కటి ఒకటి వేసుకుంటే ఒక జత. ఎన్ని వేరువేరు జతలు?')
      :hgT('You have '+ns+' shirts and '+np+' shorts. How many different outfits can you make?','నీ దగ్గర '+ns+' చొక్కాలు, '+np+' నిక్కర్లు ఉన్నాయి. ఎన్ని వేరువేరు జతలు చేయగలవు?'),
     why:nc?hgT(ns+' × '+np+' = '+(ns*np)+' shirt-and-shorts pairs, and each one goes with '+nc+' caps: '+(ns*np)+' × '+nc+' = '+m+'. Adding ('+add+') counts clothes, not outfits!',ns+' × '+np+' = '+(ns*np)+' చొక్కా-నిక్కరు జతలు, ఒక్కోదానితో '+nc+' టోపీలు: '+(ns*np)+' × '+nc+' = '+m+'. కూడితే ('+add+') బట్టలు లెక్కవుతాయి, జతలు కాదు!')
      :hgT('Every shirt goes with all the shorts: '+ns+' × '+np+' = '+m+'. Adding ('+add+') counts clothes, not outfits!','ప్రతి చొక్కా ప్రతి నిక్కరుతో: '+ns+' × '+np+' = '+m+'. కూడితే ('+add+') బట్టలు లెక్కవుతాయి, జతలు కాదు!'),
     dt:(nc?ns+' × '+np+' × '+nc:ns+' × '+np)+' = '+m}}
   else if(rr<.55){/* handshakes */const n=hgRnd(4,7),m=n*(n-1)/2,two=n*(n-1);const nums=[m,two];[n*n,m+n,m-1].forEach(v=>{if(nums.indexOf(v)<0&&nums.length<3)nums.push(v)});
    Q={ty:'hand',n,m,right:'n'+m,opts:hgPick(nums,3).map(v=>({l:String(v),ans:'n'+v})),
     q:hgT(n+' friends – how many handshakes?',n+' మంది స్నేహితులు – ఎన్ని కరచాలనాలు?'),
     say:hgT(n+' friends meet. Every two of them shake hands once. How many handshakes in all?',n+' మంది స్నేహితులు కలిశారు. ప్రతి ఇద్దరూ ఒక్కసారి కరచాలనం చేస్తారు. మొత్తం ఎన్ని కరచాలనాలు?'),
     why:hgT('Each friend shakes '+(n-1)+' hands: '+n+' × '+(n-1)+' = '+two+'. But that counts every handshake twice – once for each hand – so '+two+' ÷ 2 = '+m+'. Count the lines!',
      'ప్రతి స్నేహితుడూ '+(n-1)+' మందితో: '+n+' × '+(n-1)+' = '+two+'. కానీ అలా ప్రతి కరచాలనం రెండుసార్లు లెక్కవుతుంది – ఇద్దరి వైపు నుంచీ – కాబట్టి '+two+' ÷ 2 = '+m+'. గీతలు లెక్కపెట్టు!'),dt:m+' 🤝'}}
   else if(rr<.8){/* gold and silver – order matters */const n=hgRnd(3,6),m=n*(n-1),half=m/2;const nums=[m,half];[n+n-1,n*n,m+1].forEach(v=>{if(nums.indexOf(v)<0&&nums.length<3)nums.push(v)});
    Q={ty:'prize',n,m,right:'n'+m,opts:hgPick(nums,3).map(v=>({l:String(v),ans:'n'+v})),
     q:hgT(n+' runners – how many ways for 🥇 and 🥈?',n+' మంది పరుగు – 🥇, 🥈 ఎన్ని విధాలుగా?'),
     say:hgT(n+' runners race. One gets the gold medal and another gets the silver. In how many different ways can the two medals go?',n+' మంది పరుగు పందెంలో ఉన్నారు. ఒకరికి బంగారు పతకం, ఇంకొకరికి వెండి పతకం. రెండు పతకాలు ఎన్ని రకాలుగా వెళ్ళవచ్చు?'),
     why:hgT('Gold can go to any of the '+n+' runners, then silver to any of the other '+(n-1)+': '+n+' × '+(n-1)+' = '+m+'. Here the order matters – 1 gold, 2 silver is not 2 gold, 1 silver – so we do NOT halve it like handshakes ('+half+').',
      'బంగారం '+n+' మందిలో ఎవరికైనా, తర్వాత వెండి మిగిలిన '+(n-1)+' మందిలో ఎవరికైనా: '+n+' × '+(n-1)+' = '+m+'. ఇక్కడ వరుస ముఖ్యం – 1కి బంగారం, 2కి వెండి అనేది 2కి బంగారం, 1కి వెండి కాదు – కాబట్టి కరచాలనాల్లా సగం చేయం ('+half+').'),dt:n+' × '+(n-1)+' = '+m}}
   else{/* children in a line */const k=hgRnd(3,4),m=k===3?6:24;const nums=[m,k*k,k===3?3:12];
    Q={ty:'line',k,m,cols:hgPick([0,1,2,4,5,7],k),right:'n'+m,opts:hgPick(nums,3).map(v=>({l:String(v),ans:'n'+v})),
     q:hgT(k+' children in a line – how many orders?',k+' మంది పిల్లలు వరుసలో – ఎన్ని రకాలుగా?'),
     say:hgT(k+' children stand in a line for a photo. In how many different orders can they stand?',k+' మంది పిల్లలు ఫోటో కోసం వరుసలో నిలబడతారు. ఎన్ని వేరువేరు వరుసల్లో నిలబడవచ్చు?'),
     why:k===3?hgT('3 children can stand first, then 2 are left for the middle, then 1 for the end: 3 × 2 × 1 = 6. Look – all 6 orders are different!','మొదట 3 మందిలో ఎవరైనా, మధ్యలో మిగిలిన 2లో ఒకరు, చివర 1: 3 × 2 × 1 = 6. చూడు – 6 వరుసలూ వేరువేరు!')
      :hgT('4 choices for the first place, 3 for the second, 2 for the third, 1 for the last: 4 × 3 × 2 × 1 = 24. That is 4 × 3 = 12 for the first two places, and the last two can still swap!','మొదటి చోటికి 4, రెండో చోటికి 3, మూడో చోటికి 2, చివరి చోటికి 1: 4 × 3 × 2 × 1 = 24. మొదటి రెండు చోట్లకు 4 × 3 = 12, చివరి ఇద్దరూ ఇంకా చోట్లు మార్చుకోగలరు!'),
     dt:(k===3?'3 × 2 × 1':'4 × 3 × 2 × 1')+' = '+m}}}}
 if(!Q){HG.tm=setTimeout(hgComboQ,50);return}
 HG.items=hgPads(Q.opts,kid,6);Q.kid=kid;HG.q={right:Q.right,why:Q.why,cbq:Q,wait:0};document.getElementById('hgQ').textContent='👕 '+Q.q;
 Q.read=Q.say+(kid&&Q.ty!=='miss'?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
/* a shirt (T shape) and shorts, s = width */
function hgCbShirt(c,x,y,s,col){const h=s*.8;c.fillStyle=HG_CBC[col];c.beginPath();c.moveTo(x-s*.22,y-h/2);c.lineTo(x-s*.5,y-h*.3);c.lineTo(x-s*.38,y-h*.02);c.lineTo(x-s*.28,y-h*.1);c.lineTo(x-s*.28,y+h/2);
 c.lineTo(x+s*.28,y+h/2);c.lineTo(x+s*.28,y-h*.1);c.lineTo(x+s*.38,y-h*.02);c.lineTo(x+s*.5,y-h*.3);c.lineTo(x+s*.22,y-h/2);c.quadraticCurveTo(x,y-h*.25,x-s*.22,y-h/2);c.closePath();c.fill();c.lineWidth=Math.max(1,s*.04);c.strokeStyle='#ffffffcc';c.stroke()}
function hgCbShorts(c,x,y,s,col){const h=s*.6;c.fillStyle=HG_CBC[col];c.beginPath();c.moveTo(x-s*.36,y-h/2);c.lineTo(x+s*.36,y-h/2);c.lineTo(x+s*.42,y+h/2);c.lineTo(x+s*.06,y+h/2);c.lineTo(x,y-h*.05);c.lineTo(x-s*.06,y+h/2);c.lineTo(x-s*.42,y+h/2);c.closePath();c.fill();c.lineWidth=Math.max(1,s*.04);c.strokeStyle='#ffffffcc';c.stroke()}
function hgCbCap(c,x,y,s,col){c.fillStyle=HG_CBC[col];c.beginPath();c.arc(x,y+s*.12,s*.32,Math.PI,0);c.closePath();c.fill();c.fillRect(x,y+s*.08,s*.5,s*.08);c.lineWidth=Math.max(1,s*.04);c.strokeStyle='#ffffffcc';c.beginPath();c.arc(x,y+s*.12,s*.32,Math.PI,0);c.closePath();c.stroke()}
const hgCbFitDraw=(c,f,x,y,s)=>{hgCbShirt(c,x,y-s*.42,s,f[0]);hgCbShorts(c,x,y+s*.34,s,f[1])};
function hgComboDraw(c,W,H,M){const q=HG.q;if(!q||!q.cbq)return;const Q=q.cbq,done=!!q.done,y0=H*.14,bh=H*.5,lw=Math.max(2,M*.005),L=['A','B','C'];
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();
 const lab=(t,x,y,fs,col)=>{c.fillStyle=col||'#ffffffaa';hgFitF(c,t,fs,W*.84,800);c.fillText(t,x,y)};
 if(Q.ty==='miss'){/* Teddy's clothes · the line of outfits · A B C */const s1=Math.min(W*.1,bh*.12);lab('🧸',W*.1,y0+bh*.1,s1*1.1);
  Q.S.forEach((v,i)=>hgCbShirt(c,W*(.25+i*.12),y0+bh*.1,s1,v));Q.P.forEach((v,i)=>hgCbShorts(c,W*(.56+i*.12),y0+bh*.1,s1,v));
  const n=Q.shown.length+1,sp=W*.84/n,s2=Math.min(sp*.6,bh*.13),yl=y0+bh*.36;c.strokeStyle='#ffffff55';c.lineWidth=lw;c.beginPath();c.moveTo(W*.08,yl-s2*.95);c.lineTo(W*.92,yl-s2*.95);c.stroke();
  Q.shown.forEach((f,i)=>hgCbFitDraw(c,f,W*.08+sp*(i+.5),yl,s2));const xm=W*.08+sp*(n-.5);
  if(done)hgCbFitDraw(c,Q.miss,xm,yl,s2);else{c.setLineDash([5,4]);c.strokeStyle='#FFD54F';c.strokeRect(xm-s2*.6,yl-s2*.85,s2*1.2,s2*1.7);c.setLineDash([]);lab('?',xm,yl,s2*.7,'#FFD54F')}
  const s3=Math.min(W*.16,bh*.17),yo=y0+bh*.72;Q.o.forEach((x,i)=>{const cx=W*(.2+i*.3),ok=x.k==='r';c.globalAlpha=done&&!ok?.35:1;hgCbFitDraw(c,x.f,cx,yo,s3);
   c.fillStyle=done&&ok?'#B2FF59':'#fff';hgFitF(c,L[i],s3*.45,s3,900);c.fillText(L[i],cx-s3*.75,yo-s3*.55);c.globalAlpha=1})}
 else if(Q.ty==='count'){const rows=[[Q.S,hgCbShirt],[Q.P,hgCbShorts]].concat(Q.C.length?[[Q.C,hgCbCap]]:[]),m=Q.m;
  const showAll=done&&!Q.C.length&&m<=20;
  if(!showAll){const s=Math.min(W*.13,bh*.16);rows.forEach(([a,f],r)=>{const y=y0+bh*(.14+r*.22),sp=Math.min(W*.16,W*.8/a.length);a.forEach((v,i)=>f(c,W/2+(i-(a.length-1)/2)*sp,y,s,v))});
   if(done)lab('✅ '+Q.dt,W/2,y0+bh*.86,M*.04,'#FFD54F');else lab(hgT('🤔 Each shirt goes with all the shorts','🤔 ప్రతి చొక్కా ప్రతి నిక్కరుతో'),W/2,y0+bh*.86,M*.036)}
  else{/* every outfit: a row for each shirt */const ns=Q.S.length,np=Q.P.length,sx=W*.8/np,sy=bh*.9/ns,s=Math.min(sx*.55,sy*.5);
   Q.S.forEach((a,i)=>Q.P.forEach((b,j)=>hgCbFitDraw(c,[a,b],W*.1+sx*(j+.5),y0+bh*.05+sy*(i+.5),s)))}}
 else if(Q.ty==='hand'){const n=Q.n,cx=W/2,cy=y0+bh*.46,R=Math.min(W*.34,bh*.36),P=[...Array(n)].map((v,i)=>[cx+R*Math.cos(-Math.PI/2+i*2*Math.PI/n),cy+R*Math.sin(-Math.PI/2+i*2*Math.PI/n)]);
  if(done){c.strokeStyle='#FFD54F';c.lineWidth=lw;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){c.beginPath();c.moveTo(P[i][0],P[i][1]);c.lineTo(P[j][0],P[j][1]);c.stroke()}}
  const r=Math.min(R*.22,M*.05);P.forEach(([x,y],i)=>{c.fillStyle=HG_CBC[i%8];c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#fff';hgFitF(c,String(i+1),r*1.1,r*1.6,900);c.fillText(String(i+1),x,y)});
  lab(done?'✅ '+Q.m+' '+hgT('lines','గీతలు'):hgT('🤔 1 line = 1 handshake','🤔 1 గీత = 1 కరచాలనం'),W/2,y0+bh*.95,M*.036,done?'#FFD54F':null)}
 else if(Q.ty==='prize'){const n=Q.n,s=Math.min(W*.8/n,bh*.16),y=y0+bh*.68;
  [...Array(n)].forEach((v,i)=>{const x=W/2+(i-(n-1)/2)*s*1.15;c.fillStyle=HG_CBC[i%8];c.beginPath();c.arc(x,y,s*.4,0,7);c.fill();c.fillStyle='#fff';hgFitF(c,String(i+1),s*.45,s*.6,900);c.fillText(String(i+1),x,y);hgFitF(c,'🏃',s*.5,s,900);c.fillText('🏃',x,y-s*.75)});
  const pw=Math.min(W*.22,bh*.3),py=y0+bh*.3;[['🥇',W*.36,n],['🥈',W*.64,n-1]].forEach(([e,x,k],i)=>{c.fillStyle=i?'#B0BEC5':'#FFD54F';hgRR(c,x-pw/2,py-bh*.12,pw,bh*.24,M*.02);c.fill();
   c.fillStyle='#1F2A44';hgFitF(c,e,bh*.08,pw,900);c.fillText(e,x,py-bh*.04);if(done){hgFitF(c,k+' '+hgT('ways','విధాలు'),bh*.06,pw*.9,900);c.fillText(k+' '+hgT('ways','విధాలు'),x,py+bh*.06)}});
  if(done)lab('×',W/2,py,bh*.1,'#FFD54F');lab(done?'✅ '+Q.dt:hgT('🤔 Gold first, then silver','🤔 ముందు బంగారం, తర్వాత వెండి'),W/2,y0+bh*.93,M*.036,done?'#FFD54F':null)}
 else{const k=Q.k;if(done&&k===3){const per=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],r=Math.min(bh*.035,W*.03);
   per.forEach((p,i)=>{const col=i%2,row=Math.floor(i/2),x0=W*(col?.62:.38),y=y0+bh*(.15+row*.25);p.forEach((v,j)=>{c.fillStyle=HG_CBC[Q.cols[v]];c.beginPath();c.arc(x0+(j-1)*r*2.6,y,r,0,7);c.fill()})})}
  else{const s=Math.min(W*.7/k,bh*.2);[...Array(k)].forEach((v,i)=>{const x=W/2+(i-(k-1)/2)*s*1.2,y=y0+bh*.42;c.fillStyle=HG_CBC[Q.cols[i]];c.beginPath();c.arc(x,y,s*.4,0,7);c.fill();
    c.fillStyle='#fff';hgFitF(c,'🙂',s*.5,s*.6,900);c.fillText('🙂',x,y);if(done){c.fillStyle='#FFD54F';hgFitF(c,String(k-i),s*.4,s,900);c.fillText(String(k-i),x,y+s*.7)}})}
  lab(done?'✅ '+Q.dt:hgT('🤔 Who can stand first? Then who?','🤔 మొదట ఎవరు నిలబడవచ్చు? తర్వాత?'),W/2,y0+bh*.93,M*.036,done?'#FFD54F':null)}}
