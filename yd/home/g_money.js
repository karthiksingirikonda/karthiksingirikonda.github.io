/* 🏠 Home Game "money" – loaded on demand by home.js (needs home/hg.js first). */
/* 🪙 rupee shop: count coins or work out shop sums (Ditya: ₹1 and ₹2 coins · Yuvaan: totals, change from a note, many of one thing, how many coins) */
const HG_SHOP=[['✏️','a pencil','పెన్సిల్'],['📒','a notebook','నోట్‌బుక్'],['🍫','a chocolate','చాక్లెట్'],['🧃','a juice','జ్యూస్'],['⚽','a ball','బంతి'],['🎈','a balloon','బెలూన్'],['🍌','bananas','అరటిపండ్లు'],['🧁','a cupcake','కప్‌కేక్'],['🪁','a kite','గాలిపటం'],['🖍️','crayons','క్రేయాన్లు']];
function hgMoneyQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let right,opts,q,why,lines=null,coins=null;const s=new Set();
 if(kid){const two=Math.random()<.4?1:0,ones=two?hgRnd(1,4):hgRnd(2,7),tot=ones+2*two;coins=hgPick(Array(ones).fill(1).concat(Array(two).fill(2)),ones+two);right=String(tot);s.add(right);
  for(const d of hgPick([1,-1,2,-2],4))if(s.size<3&&tot+d>0)s.add(String(tot+d));opts=hgPick([...s],3);q=hgT('How many rupees?','ఎన్ని రూపాయలు?');
  why=two?hgT('Yes! The ₹2 coin counts as 2. Altogether ₹'+tot+'.','అవును! ₹2 నాణెం అంటే 2. మొత్తం ₹'+tot+'.'):hgT('Yes! ₹'+tot+' altogether.','అవును! మొత్తం ₹'+tot+'.')}
 else{const t=Math.random();let r,cnt=0;
  if(t<.3){const[a,b]=hgPick(HG_SHOP,2),pa=hgRnd(5,45),pb=hgRnd(5,45);r=pa+pb;lines=[a[0]+' ₹'+pa+'   +   '+b[0]+' ₹'+pb,hgT('Total','మొత్తం')+' = ?'];q=hgT('Total cost?','మొత్తం ఎంత?');why=hgT(pa+' + '+pb+' = '+r+' rupees.',pa+' + '+pb+' = '+r+' రూపాయలు.')}
  else if(t<.6){const a=hgPick(HG_SHOP,1)[0],p=hgRnd(11,95),note=p<50&&Math.random()<.6?50:100;r=note-p;lines=[a[0]+' ₹'+p,hgT('You pay','నువ్వు ఇచ్చేది')+' 💵 ₹'+note,hgT('Change','చిల్లర')+' = ?'];q=hgT('How much change?','ఎంత చిల్లర?');why=hgT(note+' − '+p+' = '+r+' rupees change.',note+' − '+p+' = '+r+' రూపాయల చిల్లర.')}
  else if(t<.8){const a=hgPick(HG_SHOP,1)[0],k=hgRnd(2,6),p=hgRnd(3,12);r=k*p;lines=[k+' × '+a[0]+' ₹'+p+' '+hgT('each','ఒక్కొక్కటి'),hgT('Total','మొత్తం')+' = ?'];q=hgT('Total cost?','మొత్తం ఎంత?');why=hgT(k+' × '+p+' = '+r+' rupees.',k+' × '+p+' = '+r+' రూపాయలు.')}
  else{const cv=hgPick([2,5,10],1)[0],k=hgRnd(3,10);r=k;cnt=1;lines=['₹'+cv*k+' = ? × 🪙 ₹'+cv];q=hgT('How many coins?','ఎన్ని నాణేలు?');why=hgT(k+' coins × ₹'+cv+' = ₹'+cv*k+'.',k+' నాణేలు × ₹'+cv+' = ₹'+cv*k+'.')}
  const f=v=>cnt?String(v):'₹'+v;right=f(r);s.add(right);for(const d of [1,-1,10,-10,5,2])if(s.size<4&&r+d>0)s.add(f(r+d));opts=hgPick([...s],4)}
 const n=opts.length,w=.9/n-.03;HG.items=opts.map((o,i)=>({x:.05+(i+.5)*.9/n,y:.8,w,h:.13,c:HG_COL[(i+2)%8],l:o,born:now,life:1e9,ans:o}));
 HG.q={right,why,lines,coins,wait:0};document.getElementById('hgQ').textContent='🪙 '+q;sayFree(q,LLANG)}
function hgMoneyDraw(c,W,H,M){const q=HG.q;if(!q)return;c.fillStyle='#ffffff14';hgRR(c,W*.04,H*.15,W*.92,H*.5,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(q.coins){const n=q.coins.length,per=Math.min(4,n),rows=Math.ceil(n/per),r=Math.min(W*.9/per/2.5,H*.44/rows/2.5);
  q.coins.forEach((v,i)=>{const row=Math.floor(i/per),inRow=Math.min(per,n-row*per),col=i%per,x=W/2+(col-(inRow-1)/2)*r*2.5,y=H*.4+(row-(rows-1)/2)*r*2.5,rr=v===2?r*1.12:r;
   c.fillStyle=v===2?'#CFD8DC':'#FFCA28';c.beginPath();c.arc(x,y,rr,0,7);c.fill();c.lineWidth=rr*.12;c.strokeStyle=v===2?'#78909C':'#F57F17';c.stroke();
   c.fillStyle='#3E2723';c.font=`900 ${Math.round(rr*.7)}px system-ui`;c.fillText('₹'+v,x,y+rr*.04)});
  if(q.done){c.fillStyle='#FFD54F';c.font=`900 ${Math.round(M*.07)}px system-ui`;c.fillText('= ₹'+q.right,W/2,H*.6)}return}
 const L=q.lines||[],fs0=Math.min(M*.085,H*.42/L.length/1.5);L.forEach((t,i)=>{if(q.done)t=t.replace('?',q.right);let fs=fs0;c.font=`900 ${fs}px system-ui,"Noto Color Emoji"`;const w=c.measureText(t).width;if(w>W*.86){fs*=W*.86/w;c.font=`900 ${fs}px system-ui,"Noto Color Emoji"`}
  c.fillStyle=i===L.length-1?(q.done?'#FFD54F':'#fff'):'#E3F2FD';c.fillText(t,W/2,H*.4+(i-(L.length-1)/2)*fs0*1.6)})}
