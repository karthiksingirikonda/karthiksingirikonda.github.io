/* 🏠 Home Game "swap" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔀 Swap to Sort: number cards stand in a mixed-up row; a swap = two cards change places. Put them in order, smallest first. Stomp the answer.
   Ditya (3 or 4 cards, 1 to 4, with dots): which TWO cards swap to make 1, 2, 3, 4? (traps: two neighbours that are the wrong way round,
   but swapping them does not finish it), and "the red card and the blue card swap – which number is first now?" (trap: the old first card).
   The choices are read out.
   Yuvaan (5 cards with any numbers up to 9): which ONE swap puts them in order?, the fewest swaps when ANY two cards may swap
   (each swap sends a card home, some send two at once – trap: counting the cards out of place), and the fewest swaps when only
   cards side by side may swap (= the pairs that are the wrong way round – traps: the other two counts). Every answer is checked by search.
   Before the answer the goal row is shown faintly; after it the cards stand in the finished row and the swaps are listed. */
const HG_SWC=['#E53935','#1E88E5','#43A047','#FB8C00','#8E24AA'];
const HG_SWN=[['red','ఎరుపు'],['blue','నీలం'],['green','ఆకుపచ్చ'],['orange','నారింజ'],['purple','ఊదా']];
const hgSwSorted=a=>a.every((v,i)=>!i||a[i-1]<v);
const hgSwInv=a=>{let n=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])n++;return n};
const hgSwOut=a=>{const s=a.slice().sort((x,y)=>x-y);return a.filter((v,i)=>v!==s[i]).length};
/* the fewest swaps of any two cards, and one way to do it: put the right card in each place from the left */
function hgSwPlan(a){const s=a.slice().sort((x,y)=>x-y),t=a.slice(),P=[];for(let i=0;i<t.length;i++)if(t[i]!==s[i]){const j=t.indexOf(s[i]);P.push([t[i],t[j]]);[t[i],t[j]]=[t[j],t[i]]}return P}
const hgSwJoin=a=>LLANG==='te'||a.length<2?a.join(', '):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const hgSwPairL=(x,y)=>{const[a,b]=x<y?[x,y]:[y,x];return hgT(a+' and '+b,a+', '+b)};
const hgSwLab=v=>hgT(v===1?'1 swap':v+' swaps',v===1?'1 మార్పు':v+' మార్పులు');
const hgSwRow=a=>a.join(', ');
function hgSwapQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<400&&!Q;tries++){
  if(kid){const n=hgRnd(3,4),id=[...Array(n)].map((v,i)=>i+1),cols=hgPick([0,1,2,3,4],n);
   if(rr<.55){/* pair: one swap mends it */const [i,j]=hgPick([...Array(n).keys()],2).sort((x,y)=>x-y),a=id.slice();[a[i],a[j]]=[a[j],a[i]];
    const right=[a[i],a[j]].sort((x,y)=>x-y).join('-'),cand=[];
    for(let p=0;p+1<n;p++)if(a[p]>a[p+1])cand.push([a[p],a[p+1]]);   // trap: neighbours the wrong way round
    for(let p=0;p<n;p++)for(let q=p+1;q<n;q++)cand.push([a[p],a[q]]);
    const opts=[[a[i],a[j]]];cand.forEach(c=>{const k=c.slice().sort((x,y)=>x-y).join('-');if(opts.length<3&&!opts.some(o=>o.slice().sort((x,y)=>x-y).join('-')===k))opts.push(c)});if(opts.length<3)continue;
    Q={ty:'pair',n,a,cols,end:id,sw:[[a[i],a[j]]],right:'p'+right,opts:hgPick(opts,3).map(o=>({l:hgSwPairL(o[0],o[1]),ans:'p'+o.slice().sort((x,y)=>x-y).join('-')})),
     q:hgT('Which two cards swap to make '+hgSwRow(id)+'?',hgSwRow(id)+' రావాలంటే ఏ రెండు కార్డులు మారాలి?'),
     say:hgT('Two cards swap places. Which two cards make them '+hgSwRow(id)+'?','రెండు కార్డులు చోట్లు మార్చుకుంటాయి. ఏ రెండు కార్డులు మారితే '+hgSwRow(id)+' వరుసగా వస్తాయి?'),
     why:hgT('Swap '+hgSwPairL(a[i],a[j])+' – now it reads '+hgSwRow(id)+'!',hgSwPairL(a[i],a[j])+' చోట్లు మార్చు – ఇప్పుడు '+hgSwRow(id)+' వరుసగా ఉన్నాయి!'),
     dt:hgSwRow(id)}}
   else{/* after: two coloured cards swap – which number is first now? */let a;do{a=hgPick(id,n)}while(hgSwSorted(a));
    const i=Math.random()<.7?0:hgRnd(1,n-2),j=hgRnd(i+1,n-1),e=a.slice();[e[i],e[j]]=[e[j],e[i]];
    const nums=[e[0]];if(nums.indexOf(a[0])<0)nums.push(a[0]);hgPick(id.filter(v=>nums.indexOf(v)<0),3-nums.length).forEach(v=>nums.push(v));
    const cn=k=>hgT(HG_SWN[cols[k]][0],HG_SWN[cols[k]][1]);
    Q={ty:'after',n,a,cols,end:e,sw:[[a[i],a[j]]],si:[i,j],right:'n'+e[0],opts:hgPick(nums,3).map(v=>({l:String(v),ans:'n'+v})),
     q:hgT('Swap '+cn(i)+' and '+cn(j)+'. Which number is first?',cn(i)+', '+cn(j)+' మారితే మొదట ఏ అంకె?'),
     say:hgT('The '+cn(i)+' card and the '+cn(j)+' card swap places. Which number is first now?',cn(i)+' కార్డు, '+cn(j)+' కార్డు చోట్లు మార్చుకుంటాయి. ఇప్పుడు మొదట ఏ అంకె ఉంది?'),
     why:i===0?hgT('The '+cn(i)+' card ('+a[i]+') and the '+cn(j)+' card ('+a[j]+') swap places. Now '+e[0]+' is first.',cn(i)+' కార్డు ('+a[i]+'), '+cn(j)+' కార్డు ('+a[j]+') చోట్లు మార్చుకున్నాయి. ఇప్పుడు మొదట '+e[0]+' ఉంది.')
      :hgT('The '+cn(i)+' and '+cn(j)+' cards swap, but the first card does not move – '+e[0]+' is still first.',cn(i)+', '+cn(j)+' కార్డులు మారాయి, కానీ మొదటి కార్డు కదలలేదు – ఇంకా '+e[0]+' మొదట ఉంది.'),
     dt:hgSwRow(e)}}}
  else{const n=5,vals=hgPick([1,2,3,4,5,6,7,8,9],n),id=vals.slice().sort((x,y)=>x-y),cols=hgPick([0,1,2,3,4],n);
   if(rr<.3){const [i,j]=hgPick([...Array(n).keys()],2).sort((x,y)=>x-y);if(j-i<2)continue;const a=id.slice();[a[i],a[j]]=[a[j],a[i]];
    const cand=[];for(let p=0;p+1<n;p++)if(a[p]>a[p+1])cand.push([a[p],a[p+1]]);hgPick([...Array(n).keys()],n).forEach(p=>{const q=hgRnd(0,n-1);if(q!==p)cand.push([a[p],a[q]])});
    const key=o=>o.slice().sort((x,y)=>x-y).join('-'),opts=[[a[i],a[j]]];cand.forEach(c=>{if(opts.length<3&&!opts.some(o=>key(o)===key(c)))opts.push(c)});if(opts.length<3)continue;
    Q={ty:'pair',n,a,cols,end:id,sw:[[a[i],a[j]]],right:'p'+key([a[i],a[j]]),opts:hgPick(opts,3).map(o=>({l:hgSwPairL(o[0],o[1]),ans:'p'+key(o)})),
     q:hgT('Which ONE swap puts them in order?','ఏ ఒక్క మార్పు వరుసలో పెడుతుంది?'),
     say:hgT('Put the cards in order, smallest first. Which ONE swap does it?','కార్డులను చిన్నదాని నుంచి పెద్దదాని దాకా వరుసలో పెట్టాలి. ఏ ఒక్క మార్పుతో అవుతుంది?'),
     why:hgT('Smallest first is '+hgSwRow(id)+'. Only '+a[i]+' and '+a[j]+' are in the wrong places – swap them!','చిన్నదాని నుంచి వరుస: '+hgSwRow(id)+'. '+a[i]+', '+a[j]+' మాత్రమే తప్పు చోట్లలో ఉన్నాయి – వాటిని మార్చు!'),
     dt:hgSwRow(id)}}
   else if(rr<.65){/* any two cards may swap */const a=hgPick(vals,n),P=hgSwPlan(a),m=P.length,out=hgSwOut(a),inv=hgSwInv(a);if(m<2||m>4)continue;
    const nums=[m,out];if(nums.indexOf(inv)<0)nums.push(inv);[m+1,m-1].forEach(v=>{if(v>0&&nums.indexOf(v)<0&&nums.length<3)nums.push(v)});
    Q={ty:'any',n,a,cols,end:id,sw:P,out,right:'n'+m,opts:hgPick(nums.slice(0,3),3).map(v=>({l:hgSwLab(v),ans:'n'+v})),
     q:hgT('Any two may swap. Fewest swaps?','ఏ రెండైనా మారొచ్చు. తక్కువలో తక్కువ ఎన్ని మార్పులు?'),
     say:hgT('Put the cards in order, smallest first. Any two cards may swap places. What is the fewest number of swaps?','కార్డులను చిన్నదాని నుంచి వరుసలో పెట్టాలి. ఏ రెండు కార్డులైనా చోట్లు మార్చుకోవచ్చు. తక్కువలో తక్కువ ఎన్ని మార్పులు కావాలి?'),
     why:hgT(m+' swaps: '+hgSwJoin(P.map(p=>p[0]+' with '+p[1]))+'. Counting the '+out+' cards out of place is too many – some swaps send TWO cards home at once!',
      m+' మార్పులు: '+P.map(p=>p[0]+' తో '+p[1]).join(', ')+'. తప్పు చోట్లలో ఉన్న '+out+' కార్డులను లెక్కపెడితే ఎక్కువవుతుంది – కొన్ని మార్పులు ఒకేసారి రెండు కార్డులను సరైన చోటికి పంపుతాయి!'),
     dt:hgSwRow(id)}}
   else{/* only side-by-side swaps */const a=hgPick(vals,n),inv=hgSwInv(a);if(inv<2||inv>5)continue;const m=hgSwPlan(a).length,out=hgSwOut(a);
    const nums=[inv];[out,m,inv+1,inv-1].forEach(v=>{if(v>0&&nums.indexOf(v)<0&&nums.length<3)nums.push(v)});
    const prs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(a[i]>a[j])prs.push([a[i],a[j]]);
    Q={ty:'nb',n,a,cols,end:id,prs,right:'n'+inv,opts:hgPick(nums,3).map(v=>({l:hgSwLab(v),ans:'n'+v})),
     q:hgT('Only side-by-side swaps. Fewest?','పక్కపక్కనవే మారాలి. తక్కువలో తక్కువ ఎన్ని?'),
     say:hgT('Put the cards in order, smallest first. Only two cards side by side may swap. What is the fewest number of swaps?','కార్డులను చిన్నదాని నుంచి వరుసలో పెట్టాలి. పక్కపక్కనే ఉన్న రెండు కార్డులు మాత్రమే మారొచ్చు. తక్కువలో తక్కువ ఎన్ని మార్పులు కావాలి?'),
     why:hgT('Each side-by-side swap mends one pair that is the wrong way round: '+hgSwJoin(prs.map(p=>p[0]+' before '+p[1]))+'. That is '+inv+' pairs, so '+inv+' swaps.',
      'పక్కపక్క మార్పు ఒక్కోసారి తారుమారైన ఒక జతను సరిచేస్తుంది: '+prs.map(p=>p[1]+' కంటే ముందు '+p[0]).join(', ')+'. అవి '+inv+' జతలు, కాబట్టి '+inv+' మార్పులు.'),
     dt:hgSwRow(id)}}}}
 if(!Q){HG.tm=setTimeout(hgSwapQ,50);return}
 HG.items=hgPads(Q.opts,kid,5);Q.kid=kid;HG.q={right:Q.right,why:Q.why,swq:Q,wait:0};document.getElementById('hgQ').textContent='🔀 '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgSwapDraw(c,W,H,M){const q=HG.q;if(!q||!q.swq)return;const Q=q.swq,n=Q.n,done=!!q.done,y0=H*.14,bh=H*.5,lw=Math.max(2,M*.005);
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();
 const dx=Math.min(W*.84/n,bh*.3),cw=dx*.8,ch=Math.min(cw*1.3,bh*.3),X=i=>W/2+(i-(n-1)/2)*dx,col=v=>HG_SWC[Q.cols[Q.a.indexOf(v)]];
 const card=(v,x,y,dim,ring)=>{c.globalAlpha=dim?.3:1;c.fillStyle=col(v);hgRR(c,x-cw/2,y-ch/2,cw,ch,cw*.16);c.fill();c.lineWidth=lw;c.strokeStyle=ring?'#FFD54F':'#ffffffcc';if(ring)c.lineWidth=lw*2;c.stroke();
  c.fillStyle='#fff';hgFitF(c,String(v),ch*(Q.kid?.42:.5),cw*.8,900);c.fillText(String(v),x,y-(Q.kid?ch*.12:0));
  if(Q.kid){const s=Math.min(cw*.06,ch*.05);c.fillStyle='#ffffffdd';for(let k=0;k<v;k++){const cx=x+(k%2-.5)*s*3*(v>1?1:0),cy=y+ch*.2+(Math.floor(k/2)-(Math.ceil(v/2)-1)/2)*s*2.6;c.beginPath();c.arc(cx,cy,s,0,7);c.fill()}}c.globalAlpha=1};
 const yT=y0+bh*.27,yB=y0+bh*.7;
 /* the start row; the asked swap (Ditya's coloured cards) gets a double arrow over it */
 Q.a.forEach((v,i)=>card(v,X(i),yT,0,Q.ty==='after'&&!done&&Q.si.indexOf(i)>=0));
 if(Q.ty==='after'&&!done){const[i,j]=Q.si,xa=X(i),xb=X(j),yy=yT-ch/2-bh*.02;c.strokeStyle='#FFD54F';c.lineWidth=lw*1.4;c.beginPath();c.moveTo(xa,yy);c.quadraticCurveTo((xa+xb)/2,yy-bh*.1,xb,yy);c.stroke();
  [[xa,-1],[xb,1]].forEach(([x,s])=>{c.beginPath();c.moveTo(x,yy);c.lineTo(x-s*M*.012,yy-M*.02);c.moveTo(x,yy);c.lineTo(x+s*M*.016,yy-M*.012);c.stroke()})}
 /* "first" marker at the left end */
 c.fillStyle='#ffffff99';const fl=hgT('first','మొదట');hgFitF(c,fl,M*.026,dx,800);c.fillText(fl,X(0),yT+ch/2+bh*.04);
 /* the goal row (faint) – or, after the answer, the finished row */
 c.fillStyle='#ffffffaa';const gl=done?'⬇':'🎯';hgFitF(c,gl,M*.04,W*.2,800);c.fillText(gl,W/2,(yT+yB)/2+bh*.01);
 const show=Q.end;if(Q.ty!=='after'||done)show.forEach((v,i)=>card(v,X(i),yB,!done,0));else{c.fillStyle='#ffffff55';hgFitF(c,'?',ch*.5,W*.3,900);c.fillText('?',W/2,yB)}
 let tt;if(done)tt='✅ '+(Q.ty==='nb'?Q.prs.map(p=>p[0]+' > '+p[1]).join(' · '):Q.sw.map(p=>p[0]+' ↔ '+p[1]).join(' · '));
 else tt=Q.ty==='after'?hgT('🤔 Only the two cards with the arrow move','🤔 బాణం ఉన్న రెండు కార్డులే కదులుతాయి'):Q.ty==='pair'?hgT('🤔 Which cards are in the wrong place?','🤔 ఏ కార్డులు తప్పు చోట్లో ఉన్నాయి?')
  :Q.ty==='any'?hgT('🤔 One swap can send two cards home','🤔 ఒక్క మార్పు రెండు కార్డులను సరిచేయగలదు'):hgT('🤔 A card moves only one step at a time','🤔 కార్డు ఒక్కసారికి ఒక్క అడుగే కదులుతుంది');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.04:M*.034,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
