/* 🏠 Home Game "pizza" – loaded on demand by home.js (needs home/hg.js first). */
/* 🍕 pizza fractions: Ditya counts the slices with toppings (or all the slices) · Yuvaan names the fraction, finds a fraction of a number, or picks the bigger fraction before the pizzas are shown */
const HG_PZT=[['🟠','laddus','లడ్డూలు'],['🍪','biscuits','బిస్కెట్లు'],['🍬','sweets','స్వీట్లు'],['🥭','mangoes','మామిడిపండ్లు'],['🍌','bananas','అరటిపండ్లు']];
function hgPizzaQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let right,opts,q,why,pz=null,lines=null,two=null;const s=new Set();
 if(kid){const n=hgRnd(2,6),k=hgRnd(1,n),all=Math.random()<.3;pz=[n,k];right=String(all?n:k);s.add(right);for(const d of hgPick([1,-1,2,-2],4))if(s.size<3&&+right+d>0)s.add(String(+right+d));opts=hgPick([...s],3);
  q=all?hgT('How many slices in all?','మొత్తం ఎన్ని ముక్కలు?'):hgT('How many slices have toppings?','టాపింగ్ ఉన్న ముక్కలు ఎన్ని?');why=all?hgT('Yes! '+n+' slices in all.','అవును! మొత్తం '+n+' ముక్కలు.'):hgT(k>1?'Yes! '+k+' slices have toppings.':'Yes! 1 slice has toppings.','అవును! '+k+' ముక్కలకు టాపింగ్ ఉంది.')}
 else{const t=Math.random();
  if(t<.4){const n=hgRnd(3,8),k=hgRnd(1,n-1);pz=[n,k];right=k+'/'+n;s.add(right);for(const o of [n+'/'+k,(n-k)+'/'+n,k+'/'+(n-k),k+'/'+(n+1),(k+1)+'/'+n,k+'/'+(n-1)])if(s.size<4&&o.split('/')[1]!=='0'&&o.split('/')[1]!=='1')s.add(o);
   q=hgT('What fraction has toppings?','టాపింగ్ ఉన్న భాగం ఎంత?');why=hgT(k+' out of '+n+' equal slices = '+k+'/'+n+'.',n+' సమాన ముక్కల్లో '+k+' = '+k+'/'+n+'.')}
  else if(t<.7){const b=hgPick([2,3,4,5],1)[0],a=hgRnd(1,b-1),m=hgRnd(2,6),N=b*m,it=hgPick(HG_PZT,1)[0],r=a*m;right=String(r);s.add(right);for(const v of [m,N-r,r+1,r-1,r+m,N])if(s.size<4&&v>0)s.add(String(v));
   lines=[hgT(a+'/'+b+' of '+N+' '+it[1],N+' '+it[2]+' లో '+a+'/'+b),it[0].repeat(Math.min(N,12))+(N>12?' …':''),'= ?'];q=hgT('How many is that?','అది ఎన్ని?');
   why=hgT(N+' ÷ '+b+' = '+m+' in each part. '+a+' × '+m+' = '+r+'.',N+' ÷ '+b+' = '+m+' ఒక్కో భాగంలో. '+a+' × '+m+' = '+r+'.')}
  else{const u=Math.random(),same=hgT('Same','సమానం');let A,B;
   if(u<.35){const[x,y]=hgPick([2,3,4,5,6,8],2);A=[1,x];B=[1,y];const big=x<y?A:B;right='1/'+big[1];why=hgT('1/'+big[1]+' is bigger – fewer slices means each slice is bigger.','1/'+big[1]+' పెద్దది – ముక్కలు తక్కువైతే ఒక్కో ముక్క పెద్దది.')}
   else if(u<.7){const n=hgRnd(4,8),[x,y]=hgPick(Array.from({length:n-1},(_,i)=>i+1),2);A=[x,n];B=[y,n];right=Math.max(x,y)+'/'+n;why=hgT('Same size slices – '+Math.max(x,y)+' slices is more than '+Math.min(x,y)+'.','ఒకే సైజు ముక్కలు – '+Math.max(x,y)+' ముక్కలు '+Math.min(x,y)+' కంటే ఎక్కువ.')}
   else{const e=hgPick([[1,2,2,4],[1,2,3,6],[1,3,2,6],[2,3,4,6],[3,4,6,8],[1,4,2,8]],1)[0];A=[e[0],e[1]];B=[e[2],e[3]];if(Math.random()<.5)[A,B]=[B,A];right=same;
    why=hgT(A.join('/')+' and '+B.join('/')+' are the same amount of pizza!',A.join('/')+', '+B.join('/')+' – ఒకే అంత పిజ్జా!')}
   two=[A,B];opts=[A.join('/'),B.join('/'),same];q=hgT('Which is more pizza?','ఏది ఎక్కువ పిజ్జా?')}
  if(!opts)opts=hgPick([...s],4)}
 const n=opts.length,wd=.9/n-.03;HG.items=opts.map((o,i)=>({x:.05+(i+.5)*.9/n,y:.82,w:wd,h:.13,c:HG_COL[(i+4)%8],l:o,born:now,life:1e9,ans:o}));
 HG.q={right,why,pz,lines,two,wait:0};document.getElementById('hgQ').textContent='🍕 '+q;sayFree(q,LLANG)}
function hgPizzaPie(c,cx,cy,R,n,k,show){c.fillStyle='#D9A15B';c.beginPath();c.arc(cx,cy,R,0,7);c.fill();c.fillStyle='#FFE082';c.beginPath();c.arc(cx,cy,R*.86,0,7);c.fill();
 if(!show){c.fillStyle='#8D6E63';c.font=`900 ${Math.round(R*.7)}px system-ui`;c.fillText('?',cx,cy);return}
 const a0=-Math.PI/2,st=2*Math.PI/n;for(let i=0;i<k;i++){c.fillStyle='#EF5350';c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R*.86,a0+i*st,a0+(i+1)*st);c.closePath();c.fill();
  c.fillStyle='#B71C1C';const am=a0+(i+.5)*st;for(const d of [.35,.62]){c.beginPath();c.arc(cx+Math.cos(am)*R*d,cy+Math.sin(am)*R*d,R*.07,0,7);c.fill()}}
 c.strokeStyle='#6D4C41';c.lineWidth=Math.max(2,R*.035);if(n>1)for(let i=0;i<n;i++){const a=a0+i*st;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.stroke()}}
function hgPizzaDraw(c,W,H,M){const q=HG.q;if(!q)return;c.fillStyle='#ffffff14';hgRR(c,W*.04,H*.13,W*.92,H*.56,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(q.pz){hgPizzaPie(c,W/2,H*.42,Math.min(W*.3,H*.22),q.pz[0],q.pz[1],1);if(q.done&&!HG.kid){c.fillStyle='#FFD54F';c.font=`900 ${Math.round(M*.07)}px system-ui`;c.fillText(q.right,W/2,H*.66)}return}
 if(q.two){const R=Math.min(W*.19,H*.16);q.two.forEach((f,i)=>{const cx=W*(i?.73:.27),cy=H*.46;c.fillStyle='#fff';c.font=`900 ${Math.round(M*.08)}px system-ui`;c.fillText(f.join('/'),cx,H*.22);hgPizzaPie(c,cx,cy,R,f[1],f[0],q.done)});return}
 const L=q.lines||[],fs0=Math.min(M*.085,H*.44/L.length/1.5);L.forEach((t,i)=>{if(q.done)t=t.replace('?',q.right);let fs=fs0;c.font=`900 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`;const w=c.measureText(t).width;if(w>W*.86){fs*=W*.86/w;c.font=`900 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`}
  c.fillStyle=i===L.length-1?(q.done?'#FFD54F':'#fff'):'#FFF3E0';c.fillText(t,W/2,H*.41+(i-(L.length-1)/2)*fs0*1.6)})}
