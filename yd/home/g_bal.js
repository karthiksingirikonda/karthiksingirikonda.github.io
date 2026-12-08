/* 🏠 Home Game "bal" – loaded on demand by home.js (needs home/hg.js first). */
/* 🎁 Balance Clues: coloured boxes (each with a secret thing inside) sit on pan balances. The heavier pan goes DOWN; a level balance
   means the two boxes weigh the same. Only the balances tell the weights – the colour or the place on the picture tells nothing.
   Ditya (3 boxes, 2 balances that make a chain): which box is the heaviest? which is the lightest? (trap: the middle box is DOWN on
   one balance and UP on the other). The choices are read out.
   Yuvaan (4 boxes, 3 balances, sometimes a level one): which box is the heaviest / 2nd heaviest / 2nd lightest / lightest?, which is
   heavier – two boxes that never sit on the same balance – or "Can't tell"?, and how many boxes are heavier than this one?
   Every answer is worked out only from what the balances say (chains of "heavier than"); after the answer the boxes line up from
   heaviest to lightest with > and =, and a ? where the balances cannot tell. */
const HG_BLC=[['#E53935','red','ఎరుపు'],['#1E88E5','blue','నీలం'],['#43A047','green','ఆకుపచ్చ'],['#FB8C00','orange','నారింజ'],['#8E24AA','purple','ఊదా'],['#EC407A','pink','గులాబీ']];
const hgBlN=b=>hgT('the '+b[1]+' box',b[2]+' పెట్టె');
const hgBlCap=s=>LLANG==='te'?s:s[0].toUpperCase()+s.slice(1);
const hgBlPad=b=>hgT(b[1][0].toUpperCase()+b[1].slice(1)+' box',b[2]+' పెట్టె');
const hgBlList=a=>LLANG==='te'?a.join(', '):a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
/* what the balances tell: gt[i][j] = box i is surely heavier than box j; ge[i][j] = surely at least as heavy */
function hgBlKnow(n,B){const ge=[...Array(n)].map((_,i)=>[...Array(n)].map((_,j)=>i===j)),gt=[...Array(n)].map(()=>Array(n).fill(false));
 B.forEach(b=>{ge[b.h][b.l]=true;if(b.eq)ge[b.l][b.h]=true});
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(ge[i][k]&&ge[k][j])ge[i][j]=true;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)gt[i][j]=B.some(b=>!b.eq&&ge[i][b.h]&&ge[b.l][j]);return{ge,gt}}
/* one balance as words */
function hgBlFact(C,b){return b.eq?hgT(hgBlCap(hgBlN(C[b.h]))+' weighs the same as '+hgBlN(C[b.l]),hgBlN(C[b.h])+', '+hgBlN(C[b.l])+' సమాన బరువు')
 :hgT(hgBlCap(hgBlN(C[b.h]))+' is heavier than '+hgBlN(C[b.l]),hgBlN(C[b.h])+' '+hgBlN(C[b.l])+' కంటే బరువైనది')}
const hgBlFacts=(C,B)=>{const f=B.map((b,i)=>{const t=hgBlFact(C,b);return i&&LLANG!=='te'?t[0].toLowerCase()+t.slice(1):t});
 return LLANG==='te'||f.length<2?f.join(', ')+'.':f.slice(0,-1).join(', ')+(f.length>2?',':'')+' and '+f[f.length-1]+'.'};
/* the balances on the way from box x to box y (the 3 balances join all 4 boxes, so there is one way) */
function hgBlPath(n,B,x,y){const prev={[x]:null},q=[x];while(q.length){const u=q.shift();if(u===y)break;B.forEach(b=>{const v=b.h===u?b.l:b.l===u?b.h:-1;if(v>=0&&!(v in prev)){prev[v]={u,b};q.push(v)}})}
 const out=[];let v=y;while(prev[v]){out.unshift(prev[v].b);v=prev[v].u}return out}
const HG_BLR=[['the heaviest','అన్నిటికంటే బరువైనది'],['the 2nd heaviest','బరువులో 2వది'],['the 2nd lightest','తేలికలో 2వది'],['the lightest','అన్నిటికంటే తేలికైనది']];
function hgBalQ(){if(!HG)return;const kid=HG.kid,rr=Math.random(),kk=hgRnd(0,3);let Q=null;   // kk: the rank / the count asked (chosen first, so middle ones come as often as the ends)
 for(let tries=0;tries<400&&!Q;tries++){
  const n=kid?3:4,C=hgPick(HG_BLC,n),ty=kid?(rr<.5?'most':'least'):rr<.34?'rank':rr<.67?'pair':'count';
  /* weights: box 0 is not always the heaviest – the boxes are shuffled, then weighed */
  const w=hgPick([...Array(n).keys()].map(i=>(i+1)*10),n);if(!kid&&Math.random()<.3){const [a,b]=hgPick([...Array(n).keys()],2);w[b]=w[a]}
  let B;
  if(kid){const o=[...Array(n).keys()].sort((a,b)=>w[b]-w[a]);B=hgPick([{h:o[0],l:o[1]},{h:o[1],l:o[2]}],2)}
  else{const p=hgPick([...Array(n).keys()],n);B=[];for(let i=1;i<n;i++){const u=p[i],v=p[hgRnd(0,i-1)];B.push(w[u]>=w[v]?{h:u,l:v,eq:w[u]===w[v]}:{h:v,l:u})}B=hgPick(B,B.length)}
  B.forEach(b=>b.left=Math.random()<.5?'h':'l');
  const K=hgBlKnow(n,B),gt=K.gt,ge=K.ge,up=x=>[...Array(n).keys()].filter(y=>gt[y][x]),dn=x=>[...Array(n).keys()].filter(y=>gt[x][y]);
  const direct=(x,y)=>B.some(b=>(b.h===x&&b.l===y)||(b.h===y&&b.l===x));
  const base={ty,C,B,w,n,kid};
  if(ty==='most'||ty==='least'){const o=[...Array(n).keys()].sort((a,b)=>w[b]-w[a]),x=ty==='most'?o[0]:o[2];
   Q=Object.assign(base,{x,right:'b'+x,opts:hgPick([...Array(n).keys()],n).map(i=>({l:hgBlPad(C[i]),ans:'b'+i,c:C[i][0]})),
    q:ty==='most'?hgT('Which box is the heaviest?','ఏ పెట్టె అన్నిటికంటే బరువైనది?'):hgT('Which box is the lightest?','ఏ పెట్టె అన్నిటికంటే తేలికైనది?'),
    say:hgT('The heavier box goes down. ','బరువైన పెట్టె కిందికి దిగుతుంది. ')+(ty==='most'?hgT('Which box is the heaviest?','ఏ పెట్టె అన్నిటికంటే బరువైనది?'):hgT('Which box is the lightest?','ఏ పెట్టె అన్నిటికంటే తేలికైనది?')),
    why:hgT(hgBlCap(hgBlN(C[o[0]]))+' is heavier than '+hgBlN(C[o[1]])+', and '+hgBlN(C[o[1]])+' is heavier than '+hgBlN(C[o[2]])+' – so '+hgBlN(C[x])+' is '+(ty==='most'?'the heaviest!':'the lightest!'),
     hgBlN(C[o[0]])+' '+hgBlN(C[o[1]])+' కంటే బరువైనది, '+hgBlN(C[o[1]])+' '+hgBlN(C[o[2]])+' కంటే బరువైనది – కాబట్టి '+hgBlN(C[x])+' '+(ty==='most'?'అన్నిటికంటే బరువైనది!':'అన్నిటికంటే తేలికైనది!')),
    dt:hgT(hgBlCap(hgBlN(C[x]))+' is '+(ty==='most'?'the heaviest':'the lightest'),hgBlN(C[x])+' '+(ty==='most'?'అన్నిటికంటే బరువైనది':'అన్నిటికంటే తేలికైనది'))})}
  else if(ty==='rank'){const k=kk,xs=[...Array(n).keys()].filter(x=>up(x).length===k&&dn(x).length===n-1-k);if(xs.length!==1)continue;const x=xs[0];
   if([...Array(n).keys()].every(y=>y===x||direct(x,y)))continue;   // must need a chain, not only its own balances
   /* traps: a box that is DOWN on a balance (for heavy) / UP on a balance (for light), then any */
   const others=[...Array(n).keys()].filter(y=>y!==x),lure=others.filter(y=>B.some(b=>!b.eq&&(k<2?b.h===y:b.l===y)));
   const d1=hgPick(lure.length?lure:others,1)[0],d2=hgPick(others.filter(y=>y!==d1),1)[0],sel=hgPick([x,d1,d2],3);
   const R=HG_BLR[k],ord=[...Array(n).keys()].sort((a,b)=>w[b]-w[a]);
   Q=Object.assign(base,{x,k,right:'b'+x,opts:sel.map(i=>({l:hgBlPad(C[i]),ans:'b'+i,c:C[i][0]})),
    q:hgT('Which box is '+R[0]+'?','ఏ పెట్టె '+R[1]+'?'),
    say:hgT('The heavier box goes down, and a level balance means the same weight. Which box is '+R[0]+'?','బరువైన పెట్టె కిందికి దిగుతుంది, త్రాసు సమంగా ఉంటే సమాన బరువు. ఏ పెట్టె '+R[1]+'?'),
    why:hgBlFacts(C,B.slice().sort((a,b)=>ord.indexOf(a.h)-ord.indexOf(b.h)))+' '+hgT('So '+hgBlN(C[x])+' is '+R[0]+'!','కాబట్టి '+hgBlN(C[x])+' '+R[1]+'!'),
    dt:hgT(hgBlCap(hgBlN(C[x]))+' is '+R[0],hgBlN(C[x])+' '+R[1])})}
  else if(ty==='pair'){const prs=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!direct(a,b))prs.push([a,b]);if(!prs.length)continue;
   const [x,y]=hgPick(hgPick(prs,1)[0],2),rel=gt[x][y]?'x':gt[y][x]?'y':'?';if(ge[x][y]&&ge[y][x])continue;
   /* about half the time the balances cannot tell */
   if((rel==='?')!==(Math.random()<.45))continue;
   const P=hgBlPath(n,B,x,y),f=hgBlFacts(C,P),hv=rel==='x'?x:y,lt=rel==='x'?y:x;
   Q=Object.assign(base,{x,y,rel,P,right:rel==='?'?'cant':'b'+hv,opts:[{l:hgBlPad(C[x]),ans:'b'+x,c:C[x][0]},{l:hgBlPad(C[y]),ans:'b'+y,c:C[y][0]},{l:hgT("Can't tell",'చెప్పలేము'),ans:'cant',c:'#546E7A'}],
    q:hgT('Which is heavier – '+hgBlN(C[x])+' or '+hgBlN(C[y])+'?','ఏది ఎక్కువ బరువు – '+hgBlN(C[x])+'నా, '+hgBlN(C[y])+'నా?'),
    say:hgT('No balance has '+hgBlN(C[x])+' and '+hgBlN(C[y])+' together. Which is heavier – or can\'t we tell?',hgBlN(C[x])+', '+hgBlN(C[y])+' ఒకే త్రాసు మీద లేవు. ఏది ఎక్కువ బరువు – లేదా చెప్పలేమా?'),
    why:f+' '+(rel==='?'?hgT('That never tells us which of '+hgBlN(C[x])+' and '+hgBlN(C[y])+' is heavier – we can\'t tell!','దీని వల్ల '+hgBlN(C[x])+', '+hgBlN(C[y])+' లో ఏది బరువో తెలియదు – చెప్పలేము!')
     :hgT('So '+hgBlN(C[hv])+' is heavier than '+hgBlN(C[lt])+'!','కాబట్టి '+hgBlN(C[hv])+' '+hgBlN(C[lt])+' కంటే బరువైనది!')),
    dt:rel==='?'?hgT("Can't tell – no chain joins them",'చెప్పలేము – వాటిని కలిపే గొలుసు లేదు'):hgT(hgBlCap(hgBlN(C[hv]))+' is heavier',hgBlN(C[hv])+' ఎక్కువ బరువు')})}
  else{/* count */const x=hgRnd(0,n-1);if(up(x).length+dn(x).length+[...Array(n).keys()].filter(y=>y!==x&&ge[x][y]&&ge[y][x]).length!==n-1)continue;
   if([...Array(n).keys()].every(y=>y===x||direct(x,y)))continue;
   const c=up(x).length;if(c!==kk)continue;const naive=B.filter(b=>!b.eq&&b.l===x).length,nums=[c];if(naive!==c)nums.push(naive);
   hgPick([0,1,2,3].filter(v=>nums.indexOf(v)<0),3-nums.length).forEach(v=>nums.push(v));
   const lab=v=>hgT(v===1?'1 box':v+' boxes',v===1?'1 పెట్టె':v+' పెట్టెలు'),H=up(x).sort((a,b)=>w[b]-w[a]).map(i=>hgBlN(C[i]));
   const ord=[...Array(n).keys()].sort((a,b)=>w[b]-w[a]);
   Q=Object.assign(base,{x,c,right:'n'+c,opts:hgPick(nums,3).map(v=>({l:lab(v),ans:'n'+v})),
    q:hgT('How many boxes are heavier than '+hgBlN(C[x])+'?',hgBlN(C[x])+' కంటే ఎన్ని పెట్టెలు బరువైనవి?'),
    say:hgT('Follow every chain of balances. How many boxes are heavier than '+hgBlN(C[x])+'?','త్రాసుల ప్రతి గొలుసునూ చూడు. '+hgBlN(C[x])+' కంటే ఎన్ని పెట్టెలు బరువైనవి?'),
    why:hgBlFacts(C,B.slice().sort((a,b)=>ord.indexOf(a.h)-ord.indexOf(b.h)))+' '+(c===0?hgT('So no box is heavier than '+hgBlN(C[x])+'!','కాబట్టి '+hgBlN(C[x])+' కంటే బరువైన పెట్టె ఏదీ లేదు!')
     :hgT('So '+(c===1?'only 1 box is':c+' boxes are')+' heavier than '+hgBlN(C[x])+': '+hgBlList(H)+'!','కాబట్టి '+hgBlN(C[x])+' కంటే '+(c===1?'1 పెట్టె మాత్రమే':c+' పెట్టెలు')+' బరువైనవి: '+hgBlList(H)+'!')),
    dt:hgT((c===1?'1 box is':c+' boxes are')+' heavier than '+hgBlN(C[x]),hgBlN(C[x])+' కంటే '+lab(c)+' బరువు')})}}
 if(!Q){HG.tm=setTimeout(hgBalQ,50);return}
 HG.items=hgPads(Q.opts,kid,4);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 HG.q={right:Q.right,why:Q.why,blq:Q,wait:0};document.getElementById('hgQ').textContent='🎁 '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
/* one pan balance in the box (cx, cy, cw, ch): the heavier side is lower */
function hgBlDraw1(c,M,Q,b,cx,cy,cw,ch,hi){const L=cw*.6,a=b.eq?0:(b.left==='h'?-1:1)*.2,py=cy-ch*.12,lw=Math.max(2,M*.005),s=Math.min(cw*.2,ch*.24);
 const lb=b.left==='h'?b.h:b.l,rb=b.left==='h'?b.l:b.h;
 c.fillStyle=hi?'#ffffff1c':'#ffffff0d';hgRR(c,cx-cw*.47,cy-ch*.47,cw*.94,ch*.94,M*.02);c.fill();
 c.fillStyle='#8D6E63';c.beginPath();c.moveTo(cx,py);c.lineTo(cx-cw*.09,cy+ch*.38);c.lineTo(cx+cw*.09,cy+ch*.38);c.closePath();c.fill();
 c.fillRect(cx-cw*.2,cy+ch*.37,cw*.4,ch*.05);
 const ex=Math.cos(a)*L/2,ey=Math.sin(a)*L/2,ends=[[cx-ex,py-ey,lb],[cx+ex,py+ey,rb]];
 c.strokeStyle='#D7CCC8';c.lineWidth=lw*1.6;c.lineCap='round';c.beginPath();c.moveTo(cx-ex,py-ey);c.lineTo(cx+ex,py+ey);c.stroke();
 c.fillStyle='#FFD54F';c.beginPath();c.arc(cx,py,lw*1.6,0,7);c.fill();
 ends.forEach(([x,y,bi])=>{const pyn=y+ch*.2;c.strokeStyle='#B0BEC5';c.lineWidth=lw*.7;c.beginPath();c.moveTo(x,y);c.lineTo(x-s*.7,pyn);c.moveTo(x,y);c.lineTo(x+s*.7,pyn);c.stroke();
  c.strokeStyle='#ECEFF1';c.lineWidth=lw*1.4;c.beginPath();c.moveTo(x-s*.8,pyn);c.quadraticCurveTo(x,pyn+s*.35,x+s*.8,pyn);c.stroke();
  c.fillStyle=Q.C[bi][0];hgRR(c,x-s/2,pyn-s*1.02,s,s,s*.15);c.fill();c.lineWidth=lw;c.strokeStyle='#fff';c.stroke();
  c.fillStyle='#ffffffdd';c.fillRect(x-s*.06,pyn-s*1.02,s*.12,s);c.fillRect(x-s/2,pyn-s*.58,s,s*.12)});
 if(b.eq){c.fillStyle='#FFD54F';hgFitF(c,'=',ch*.16,cw*.2,900);c.fillText('=',cx,py-ch*.13)}}
function hgBalDraw(c,W,H,M){const q=HG.q;if(!q||!q.blq)return;const Q=q.blq,y0=H*.14,bh=H*.5,done=!!q.done,m=Q.B.length;
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();
 const top=y0+bh*.03,ah=bh*.7,wide=W>bh*1.7,cells=[];
 if(wide){const cw=Math.min(W*.9/m,ah*1.5),ch=Math.min(ah,cw*.95);for(let i=0;i<m;i++)cells.push([W/2+(i-(m-1)/2)*cw,top+ah/2,cw,ch])}
 else if(m===2){const ch=ah/2,cw=Math.min(W*.86,ch*1.9);cells.push([W/2,top+ch/2,cw,ch],[W/2,top+ch*1.5,cw,ch])}   // upright phone: one balance under the other
 else{const ch=ah/2,cw=Math.min(W*.45,ch*1.5);cells.push([W/2-cw*.52,top+ch/2,cw,ch],[W/2+cw*.52,top+ch/2,cw,ch],[W/2,top+ch*1.5,cw,ch])}
 /* after the answer the balances that explain it are lit up a little */
 const hi=b=>done&&(Q.ty==='pair'?Q.P.indexOf(b)>=0:true);
 Q.B.forEach((b,i)=>hgBlDraw1(c,M,Q,b,cells[i][0],cells[i][1],cells[i][2],cells[i][3],hi(b)));
 const ly=y0+bh*.9;
 if(!done){const tt=Q.kid?hgT('👇 The heavier box goes down','👇 బరువైన పెట్టె కిందికి దిగుతుంది'):hgT('🔗 Join the balances into chains','🔗 త్రాసులను గొలుసులా కలిపి ఆలోచించు');
  c.fillStyle='#ffffffaa';hgFitF(c,tt,M*.038,W*.84,800);c.fillText(tt,W/2,ly);return}
 /* the boxes in order, heaviest first: > known, = same, ? the balances cannot tell */
 const K=hgBlKnow(Q.n,Q.B),o=[...Array(Q.n).keys()].sort((a,b)=>Q.w[b]-Q.w[a]||a-b),s=Math.min(bh*.085,W*.84/(Q.n*2.1)),gap=s*1.05,x0=W/2-((Q.n-1)*(s+gap))/2;
 o.forEach((bi,i)=>{const x=x0+i*(s+gap);c.fillStyle=Q.C[bi][0];hgRR(c,x-s/2,ly-s/2,s,s,s*.15);c.fill();c.lineWidth=Math.max(1.5,M*.004);c.strokeStyle=(Q.x===bi||Q.y===bi)?'#FFD54F':'#fff';c.stroke();
  if(i<o.length-1){const nb=o[i+1],sg=K.gt[bi][nb]?'>':K.ge[bi][nb]&&K.ge[nb][bi]?'=':'?';c.fillStyle=sg==='?'?'#FF8A80':'#FFD54F';hgFitF(c,sg,s*.9,gap*.9,900);c.fillText(sg,x+s/2+gap/2,ly)}});
 const tt='✅ '+Q.dt;c.fillStyle='#FFD54F';hgFitF(c,tt,M*.034,W*.86,800);c.fillText(tt,W/2,y0+bh*.78)}
