/* 🏠 Home Game "mirror" – loaded on demand by home.js (needs home/hg.js first). */
/* 🪞 Mirror Magic: half a picture of coloured squares sits next to a mirror line – which of A, B, C finishes it like a mirror? Stomp that letter.
   Ditya: small 2 × 3 half, one colour; traps: the same half only copied (not flipped) and a mirror with one square moved. The choices are read out.
   Yuvaan: 3 × 4 halves with two colours, and the mirror line can go up-down or across (like a lake); traps: copied, and flipped the wrong way. */
const HG_MRC=['#FFD54F','#4DD0E1','#F48FB1','#AED581'];
const hgMrLR=g=>g.map(r=>r.slice().reverse()),hgMrTB=g=>g.slice().reverse().map(r=>r.slice()),hgMrK=g=>JSON.stringify(g);
function hgMrMove(g){const f=[],e=[];g.forEach((r,i)=>r.forEach((v,j)=>(v?f:e).push([i,j])));const a=f[hgRnd(0,f.length-1)],b=e[hgRnd(0,e.length-1)],o=g.map(r=>r.slice());o[b[0]][b[1]]=o[a[0]][a[1]];o[a[0]][a[1]]=0;return o}
function hgMirQ(){if(!HG)return;const kid=HG.kid;let L,ax,R,T1,T2,why;
 for(let a=0;a<300;a++){
  if(kid){ax='v';const r=3,c=2,cells=hgPick([0,1,2,3,4,5],3),col=hgRnd(1,4);L=Array.from({length:r},(v,i)=>Array.from({length:c},(w,j)=>cells.indexOf(i*c+j)>=0?col:0));R=hgMrLR(L);T1=L;T2=hgMrMove(R)}
  else{ax=Math.random()<.5?'v':'h';const r=ax==='v'?4:3,c=ax==='v'?3:4,n=r*c,cells=hgPick([...Array(n).keys()],hgRnd(5,6)),c1=hgRnd(1,4);let c2=hgRnd(1,4);while(c2===c1)c2=hgRnd(1,4);
   L=Array.from({length:r},(v,i)=>Array.from({length:c},(w,j)=>{const k=cells.indexOf(i*c+j);return k<0?0:k%2?c2:c1}));
   R=ax==='v'?hgMrLR(L):hgMrTB(L);T1=L;T2=ax==='v'?hgMrTB(L):hgMrLR(L)}
  const ks=[hgMrK(R),hgMrK(T1),hgMrK(T2)];if(new Set(ks).size===3)break}
 const o=hgPick([{g:R,k:'r'},{g:T1,k:'c'},{g:T2,k:'w'}],3),Lt=['A','B','C'],li=k=>Lt[o.findIndex(x=>x.k===k)],ok=li('r'),cp=li('c'),wr=li('w');
 if(kid)why=hgT(ok+' is right! In a mirror, the squares next to the line stay next to the line. '+cp+' is only copied – not flipped.',ok+' సరైనది! అద్దంలో, గీత పక్కనున్న చతురస్రాలు గీత పక్కనే ఉంటాయి. '+cp+' కేవలం నకలు – తిప్పలేదు.');
 else if(ax==='v')why=hgT(ok+'! Every square is just as far from the mirror line on the other side. '+cp+' is only copied, and '+wr+' is flipped upside down.',ok+'! ప్రతి చతురస్రం అవతలి వైపు కూడా అద్దం గీతకు అంతే దూరంలో ఉంటుంది. '+cp+' కేవలం నకలు, '+wr+' తలకిందులుగా తిప్పారు.');
 else why=hgT(ok+'! Like a tree in a lake, the top row comes next to the line. '+cp+' is only copied, and '+wr+' is flipped left to right – but this mirror line goes across.',ok+'! చెరువులో చెట్టు నీడలా, పై వరుస గీత పక్కకు వస్తుంది. '+cp+' కేవలం నకలు, '+wr+' ఎడమ-కుడి తిప్పారు – కానీ ఈ అద్దం గీత అడ్డంగా ఉంది.');
 const q=kid?hgT('Which one finishes the picture?','బొమ్మను ఏది పూర్తి చేస్తుంది?'):hgT('Which half is the mirror image?','అద్దంలో కనిపించే సగం ఏది?');
 HG.items=hgPads(Lt.map(l=>({l,ans:l})),kid,0);
 HG.q={right:ok,why,mq:{L,R,ax,o},wait:0};document.getElementById('hgQ').textContent='🪞 '+q;
 sayFree(hgT('Mirror magic! ','అద్దం మ్యాజిక్! ')+q+' '+(kid?hgT('A, B or C?','A, B లేదా C?'):ax==='v'?hgT('The mirror line goes up and down.','అద్దం గీత పైనుంచి కిందికి ఉంది.'):hgT('The mirror line goes across, like a lake.','అద్దం గీత చెరువులా అడ్డంగా ఉంది.')),LLANG)}
function hgMrGrid(c,g,x,y,s,M,q){g.forEach((r,i)=>r.forEach((v,j)=>{c.fillStyle=v?HG_MRC[v-1]:'#ffffff14';c.fillRect(x+j*s+1,y+i*s+1,s-2,s-2)}));c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#ffffff55';
 for(let i=0;i<=g.length;i++){c.beginPath();c.moveTo(x,y+i*s);c.lineTo(x+g[0].length*s,y+i*s);c.stroke()}for(let j=0;j<=g[0].length;j++){c.beginPath();c.moveTo(x+j*s,y);c.lineTo(x+j*s,y+g.length*s);c.stroke()}
 if(q){c.fillStyle='#ffffff88';c.font=`900 ${Math.round(Math.min(g.length,g[0].length)*s*.45)}px system-ui`;c.fillText('?',x+g[0].length*s/2,y+g.length*s/2)}}
function hgMirDraw(c,W,H,M){const q=HG.q;if(!q||!q.mq)return;const Q=q.mq,y0=H*.14,bh=H*.5,r=Q.L.length,cc=Q.L[0].length,v=Q.ax==='v';c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 /* the picture: known half + mirror line + the empty half (filled in once answered) */
 const wide=W>H*1.2,FW=wide?W*.42:W,FH=wide?bh*.8:bh*.44,FX=wide?W*.06:0;   // projector / laptop: picture on the left, choices on the right (both bigger)
 const fs=v?Math.min(FW*.6/(2*cc),FH*.95/r):Math.min(FW*.5/cc,FH*.95/(2*r)),fw=v?2*cc*fs:cc*fs,fh=v?r*fs:2*r*fs,fx=FX+FW/2-fw/2,fy=y0+bh*.04+(FH-fh)/2;
 hgMrGrid(c,Q.L,fx,fy,fs,M,false);const bx=v?fx+cc*fs:fx,by=v?fy:fy+r*fs;hgMrGrid(c,q.done?Q.R:Q.L.map(rw=>rw.map(()=>0)),bx,by,fs,M,!q.done);
 c.strokeStyle='#FFD54F';c.lineWidth=M*.008;c.setLineDash([M*.015,M*.01]);c.beginPath();if(v){c.moveTo(bx,fy-fs*.25);c.lineTo(bx,fy+fh+fs*.25)}else{c.moveTo(fx-fs*.25,by);c.lineTo(fx+fw+fs*.25,by)}c.stroke();c.setLineDash([]);
 c.font=`${Math.round(Math.min(fs*.8,M*.06))}px system-ui,"Noto Color Emoji"`;c.fillText('🪞',v?bx:fx-fs*.7,v?fy-fs*.55:by);
 /* the three choices, each framed in its pad's colour with its letter */
 const ox=wide?W*.5:W*.08,ow=(wide?W*.46:W*.84)/3,oy=wide?y0+bh*.12:y0+bh*.52,lh=bh*.075,os=Math.min(ow*.8/cc,((wide?bh*.68:bh*.3)-lh)/r);
 Q.o.forEach((op,i)=>{const cx=ox+(i+.5)*ow,gw=cc*os,gh=r*os,gx=cx-gw/2,gy=oy+lh,col=HG_COL[i%8],good=q.done&&op.k==='r';
  c.fillStyle=col;c.beginPath();c.arc(cx,oy+lh*.45,lh*.45,0,7);c.fill();c.fillStyle='#fff';c.font=`900 ${Math.round(lh*.62)}px system-ui`;c.fillText('ABC'[i],cx,oy+lh*.48);
  c.globalAlpha=q.done&&!good?.35:1;hgMrGrid(c,op.g,gx,gy,os,M,false);c.lineWidth=M*(good?.012:.007);c.strokeStyle=good?'#FFD54F':col;c.strokeRect(gx-M*.008,gy-M*.008,gw+M*.016,gh+M*.016);c.globalAlpha=1});
 const t=q.done?'✅ '+q.right:HG.kid?hgT('👇 Stomp the letter','👇 అక్షరం మీద దూకు'):hgT('🤔 Flip it in your head!','🤔 మనసులో తిప్పి చూడు!');c.fillStyle=q.done?'#FFD54F':'#ffffffaa';hgFitF(c,t,q.done?M*.07:M*.045,W*.84,800);c.fillText(t,W/2,y0+bh*.95)}
