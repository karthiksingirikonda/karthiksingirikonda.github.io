/* 🏠 Home Game "build" – loaded on demand by home.js (needs home/hg.js first). */
/* 🧱 Build the Number: Ditya counts the things in a ten-frame (rows of 5) and stomps how many · Yuvaan reads place-value blocks (▦ hundreds, ▮ tens, ▪ ones): read the number, swap 10 ones for a ten, or add the gold block. Traps: swapped digits, a missing zero, forgetting to carry. */
const HG_BLK=['🍎','🐥','⭐','🌸','🚗','🍌','🐟','🎈','🥭','🐞'];
function hgBuildQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let right,opts,q,why,bl=null,cnt=null;const s=new Set();
 if(kid){const n=hgRnd(1,10),e=hgPick(HG_BLK,1)[0];cnt={n,e};right=String(n);s.add(right);for(const d of hgPick([1,-1,2,-2],4))if(s.size<3&&n+d>0)s.add(String(n+d));opts=hgPick([...s],3);
  q=hgT('How many? Count them!','ఎన్ని ఉన్నాయి? లెక్కపెట్టు!');why=n>5?hgT('Yes! '+n+' – 5 in the top row and '+(n-5)+' more.','అవును! '+n+' – పై వరుసలో 5, ఇంకా '+(n-5)+'.'):hgT('Yes! '+n+'.','అవును! '+n+'.')}
 else{const t=Math.random();let h,te,o,add=0;
  if(t<.45){h=hgRnd(0,3);te=Math.random()<.25?0:hgRnd(1,9);o=hgRnd(0,9);if(!h&&te<2)te=hgRnd(2,9);const N=100*h+10*te+o;right=String(N);s.add(right);
   const tr=[100*h+10*o+te,te===0&&h?h*10+o:N+100,N+10,N-10,N+1,N-1,100*te+10*h+o];for(const v of tr)if(s.size<4&&v>0&&v!==N)s.add(String(v));
   q=hgT('What number do the blocks make?','ఈ బ్లాకులు ఏ సంఖ్య?');why=hgT(h+' hundreds + '+te+' tens + '+o+' ones = '+N+'.',h+' వందలు + '+te+' పదులు + '+o+' ఒకట్లు = '+N+'.')}
  else if(t<.75){h=hgRnd(0,2);te=hgRnd(1,6);o=hgRnd(10,15);const N=100*h+10*te+o;right=String(N);s.add(right);
   const tr=[N-10,h?N+100:te*100+o,N+10,N+1];for(const v of tr)if(s.size<4&&v>0&&v!==N)s.add(String(v));
   q=hgT('Too many ones! What number is it?','ఒకట్లు ఎక్కువ! ఇది ఏ సంఖ్య?');why=hgT(o+' ones = 1 ten and '+(o-10)+' ones. So '+h+' hundreds, '+(te+1)+' tens, '+(o-10)+' ones = '+N+'.',o+' ఒకట్లు = 1 పది, '+(o-10)+' ఒకట్లు. కాబట్టి '+h+' వందలు, '+(te+1)+' పదులు, '+(o-10)+' ఒకట్లు = '+N+'.')}
  else{h=hgRnd(1,3);te=hgRnd(0,8);o=hgRnd(0,9);add=Math.random()<.5?10:100;if(add===100&&h>2)h=2;const N=100*h+10*te+o,A=N+add;right=String(A);s.add(right);
   const tr=[N+1,N+(add===10?100:10),N,A+add];for(const v of tr)if(s.size<4&&v>0&&v!==A)s.add(String(v));
   q=add===10?hgT('Add the gold ten. What number now?','బంగారు పది కలుపు. ఇప్పుడు ఏ సంఖ్య?'):hgT('Add the gold hundred. What number now?','బంగారు వంద కలుపు. ఇప్పుడు ఏ సంఖ్య?');
   why=hgT(N+' + '+add+' = '+A+'. Only the '+(add===10?'tens':'hundreds')+' digit changes.',N+' + '+add+' = '+A+'. '+(add===10?'పదుల':'వందల')+' అంకె మాత్రమే మారుతుంది.')}
  bl={h,t:te,o,add};opts=hgPick([...s],4)}
 const n=opts.length;HG.items=kid?opts.map((o,i)=>({x:.05+(i+.5)*.9/n,y:.82,w:.9/n-.03,h:.15,c:HG_COL[(i+2)%8],l:o,born:now,life:1e9,ans:o}))
  :opts.map((o,i)=>({x:i%2?.74:.26,y:i<2?.73:.85,w:.44,h:.1,c:HG_COL[(i+2)%8],l:o,born:now,life:1e9,ans:o}));   // 2nd row ends above the ✕
 HG.q={right,why,bl,cnt,wait:0};document.getElementById('hgQ').textContent='🧱 '+q;sayFree(q,LLANG)}
function hgBuildDraw(c,W,H,M){const q=HG.q;if(!q)return;c.fillStyle='#ffffff14';hgRR(c,W*.04,H*.14,W*.92,H*.52,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(q.cnt){const{n,e}=q.cnt,cs=Math.min(W*.84/5,H*.17),x0=W/2-cs*2.5,y0=H*.24;c.lineWidth=Math.max(2,M*.006);
  for(let i=0;i<10;i++){const x=x0+(i%5)*cs,y=y0+Math.floor(i/5)*cs;c.strokeStyle='#ffffff55';hgRR(c,x+3,y+3,cs-6,cs-6,cs*.15);c.stroke();
   if(i<n){c.font=`${Math.round(cs*.62)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(e,x+cs/2,y+cs/2)}}
  if(q.done){c.font=`900 ${Math.round(Math.min(M*.1,H*.07))}px system-ui`;c.fillStyle='#FFD54F';c.fillText(q.right,W/2,y0+cs*2+H*.06)}return}
 const b=q.bl;if(!b)return;const ex=b.add===100?1:0,et=b.add===10?1:0,nh=b.h+ex,nt=b.t+et,oc=Math.ceil(b.o/5)||0;
 const tU=Math.max(5,nt*1.5),oU=Math.max(5,oc*1.4),units=Math.max(1,nh)*11+tU+oU+3,s=Math.min(W*.86/units,H*.3/11),top=H*.22,x0=(W-units*s)/2;
 const cell=(x,y,col)=>{c.fillStyle=col;c.fillRect(x,y,s*.92,s*.92)};
 const lab=(t,x)=>{c.font=`800 ${Math.round(Math.max(11,Math.min(M*.035,s*2.2)))}px system-ui,"Noto Sans Telugu"`;c.fillStyle='#ffffffbb';c.fillText(t,x,top-s*1.6)};
 let x=x0;const hw=Math.max(1,nh)*11*s;lab(hgT('hundreds','వందలు'),x+hw/2);
 for(let i=0;i<nh;i++){const g=ex&&i===nh-1;for(let r=0;r<10;r++)for(let k=0;k<10;k++)cell(x+k*s,top+r*s,g?'#FFD54F':'#E57373');x+=11*s}if(!nh)x+=11*s;x+=1.5*s;
 lab(hgT('tens','పదులు'),x+tU*s/2);const tx=x+tU*s;x+=(tU-nt*1.5)*s/2;
 for(let i=0;i<nt;i++){const g=et&&i===nt-1;for(let r=0;r<10;r++)cell(x,top+r*s,g?'#FFD54F':'#64B5F6');x+=1.5*s}x=tx+1.5*s;
 lab(hgT('ones','ఒకట్లు'),x+oU*s/2);x+=(oU-oc*1.4)*s/2;for(let i=0;i<b.o;i++)cell(x+Math.floor(i/5)*1.4*s,top+(i%5)*1.4*s,'#81C784');
 if(q.done){c.font=`900 ${Math.round(Math.min(M*.1,H*.07))}px system-ui`;c.fillStyle='#FFD54F';c.fillText(q.right,W/2,top+11*s+H*.055)}}
