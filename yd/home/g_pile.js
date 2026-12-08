/* 🏠 Home Game "pile" – loaded on demand by home.js (needs home/hg.js first). */
/* 🗂️ Paper Pile: coloured cards were put down one by one, each new one on top. Look where they cover each other.
   Ditya (3 cards): which card is on top? which card is at the bottom? The choices (colours) are read out.
   Yuvaan (4 or 5 cards): which card was put down first? (trap: a card buried under many others that still lies over one card), which card was
   put down 2nd / 3rd / 4th? (only when the whole order can be seen – traps: the cards just before and after), and how many cards lie over
   this one? (trap: counting the cards that touch it from underneath too).
   Every layout is checked with exact areas: cards are either clearly apart or clearly overlapping, each card shows at least a third of itself, and wherever two cards overlap you can see which one is
   over the other – so the order is only worked out from what the eye can see. After the answer the right card glows and, when the whole
   order is known, every card gets its number (1 = put down first). */
const HG_PLC=[['#E53935','red','ఎరుపు'],['#1E88E5','blue','నీలం'],['#43A047','green','ఆకుపచ్చ'],['#FB8C00','orange','నారింజ'],['#8E24AA','purple','ఊదా'],['#EC407A','pink','గులాబీ']];
const hgPlOrd=k=>hgT(k+(k===1?'st':k===2?'nd':k===3?'rd':'th'),k+'వ');
/* n cards at random; null unless every overlap can be seen. S[i][j]=1 → card j lies over card i (j was put down later). vp = a visible spot on each card */
function hgPlMake(n){const R=[],big=n<5,gap=(a,b)=>[Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)];
 /* each new card goes down near a card already there; two cards are either clearly apart or clearly overlapping – never just touching */
 for(let i=0;i<n;i++){let ok=false;for(let t=0;t<40&&!ok;t++){const w=big?.3+Math.random()*.2:.27+Math.random()*.15,h=big?.27+Math.random()*.17:.25+Math.random()*.13;let x,y;
   if(!i){x=Math.random()*(1-w);y=Math.random()*(1-h)}else{const p=R[hgRnd(0,i-1)],an=Math.random()*Math.PI*2,d=.45+Math.random()*.4;x=p.x+p.w/2+Math.cos(an)*p.w*d-w/2;y=p.y+p.h/2+Math.sin(an)*p.h*d-h/2}
   if(x<0||y<0||x+w>1||y+h>1)continue;const c={x,y,w,h};
   if(R.some(b=>{const[ix,iy]=gap(b,c);return ix>-.03&&iy>-.03&&!(ix>.07&&iy>.07)}))continue;R.push(c);ok=true}
  if(!ok)return null}
 /* exact areas: cut the board along every card edge – inside each little cell the same cards lie on top of each other */
 const xs=[...new Set([0,1].concat(...R.map(r=>[r.x,r.x+r.w])))].sort((p,q)=>p-q),ys=[...new Set([0,1].concat(...R.map(r=>[r.y,r.y+r.h])))].sort((p,q)=>p-q),cells=[];
 for(let a=0;a+1<xs.length;a++)for(let b=0;b+1<ys.length;b++){const cx=(xs[a]+xs[a+1])/2,cy=(ys[b]+ys[b+1])/2,L=R.map((r,i)=>i).filter(i=>cx>R[i].x&&cx<R[i].x+R[i].w&&cy>R[i].y&&cy<R[i].y+R[i].h);
  if(L.length)cells.push({L,A:(xs[a+1]-xs[a])*(ys[b+1]-ys[b]),cx,cy,w:xs[a+1]-xs[a],h:ys[b+1]-ys[b]})}
 const area=R.map(r=>r.w*r.h),vis=R.map(()=>0);cells.forEach(k=>vis[k.L[k.L.length-1]]+=k.A);
 if(vis.some((v,i)=>v<area[i]*.34))return null;
 const ov=R.map(()=>R.map(()=>0)),seen=R.map(()=>R.map(()=>0));
 cells.forEach(k=>{const L=k.L,t=L[L.length-1];for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){ov[L[a]][L[b]]+=k.A;if(t===L[b])seen[L[a]][L[b]]+=k.A}});
 const S=R.map(()=>R.map(()=>0));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(ov[i][j]){if(seen[i][j]<.09*Math.min(area[i],area[j]))return null;S[i][j]=1}
 /* every card touches the pile */
 const got=new Set([0]),st=[0];while(st.length){const i=st.pop();for(let j=0;j<n;j++)if((S[i][j]||S[j][i])&&!got.has(j)){got.add(j);st.push(j)}}if(got.size!==n)return null;
 /* a spot for the order number: the middle of the biggest piece that can be seen of each card */
 const vp=R.map((r,i)=>{let b=null;cells.forEach(k=>{if(k.L[k.L.length-1]===i&&(!b||Math.min(k.w,k.h*.8)>Math.min(b.w,b.h*.8)))b=k});return[b.cx,b.cy]});
 return{R,S,vp}}
/* every order of putting the cards down that fits what is seen */
function hgPlExt(n,S){const out=[],used=[],p=[];const go=()=>{if(p.length===n){out.push(p.slice());return}
  for(let i=0;i<n;i++){if(used[i])continue;let ok=true;for(let x=0;x<n;x++)if(S[x][i]&&!used[x])ok=false;if(ok){used[i]=1;p.push(i);go();p.pop();used[i]=0}}};go();return out}
function hgPileQ(){if(!HG)return;const kid=HG.kid,rr=Math.random(),n=kid?3:rr>=.4&&rr<.7?4:(Math.random()<.5?4:5);let Q=null;
 for(let tries=0;tries<4000&&!Q;tries++){
  const Lay=hgPlMake(n);if(!Lay)continue;const S=Lay.S,E=hgPlExt(n,S),K=[...Array(n).keys()];
  const col=hgPick([0,1,2,3,4,5],n),nm=(i,cap)=>{const s=HG_PLC[col[i]][1];return hgT(cap?s[0].toUpperCase()+s.slice(1):s,HG_PLC[col[i]][2])};
  const opt=i=>({l:nm(i,1),ans:'k'+i,c:HG_PLC[col[i]][0]}),ups=i=>K.filter(j=>S[i][j]),downs=i=>K.filter(j=>S[j][i]);
  const list=a=>hgT(a.length===1?nm(a[0]):a.slice(0,-1).map(i=>nm(i)).join(', ')+' and '+nm(a[a.length-1]),a.map(i=>nm(i)).join(', '));
  const cap=t=>t.charAt(0).toUpperCase()+t.slice(1),ord=E.length===1?E[0]:null,base={n,R:Lay.R,vp:Lay.vp,col,ord};
  if(kid){/* which card is on top / at the bottom? */
   const top=rr<.5,set=new Set(E.map(o=>top?o[n-1]:o[0]));if(set.size!==1)continue;const a=[...set][0];
   const rels=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(S[i][j])rels.push(hgT(nm(j,1)+' lies over '+nm(i)+'.',nm(j)+' కార్డు '+nm(i)+' కార్డు మీద ఉంది.'));
   Q=Object.assign(base,{ty:top?'top':'bottom',a,right:'k'+a,opts:hgPick(K,3).map(opt),
    q:top?hgT('Which card is on top?','పైన ఉన్న కార్డు ఏది?'):hgT('Which card is at the bottom?','అన్నిటికంటే కింద ఉన్న కార్డు ఏది?'),
    say:hgT('Look where the cards cover each other. '+(top?'Which card is on top?':'Which card is at the bottom?'),'కార్డులు ఒకదాన్ని ఒకటి ఎక్కడ కప్పుతున్నాయో చూడు. '+(top?'పైన ఉన్న కార్డు ఏది?':'అన్నిటికంటే కింద ఉన్న కార్డు ఏది?')),
    why:rels.join(' ')+' '+(top?hgT('Nothing lies over '+nm(a)+' – '+nm(a)+' is on top.',nm(a)+' మీద ఏ కార్డూ లేదు – '+nm(a)+' కార్డే అన్నిటికంటే పైన ఉంది.')
     :hgT('Nothing lies under '+nm(a)+' – '+nm(a)+' is at the bottom.',nm(a)+' కింద ఏ కార్డూ లేదు – '+nm(a)+' కార్డే అన్నిటికంటే కింద ఉంది.')),
    dt:top?hgT(nm(a,1)+' is on top',nm(a)+' కార్డు పైన ఉంది'):hgT(nm(a,1)+' is at the bottom',nm(a)+' కార్డు కింద ఉంది')})}
  else if(rr<.4){/* which card went down first? */
   const set=new Set(E.map(o=>o[0]));if(set.size!==1)continue;const a=[...set][0];
   const tr=K.filter(i=>i!==a&&ups(i).length&&downs(i).length).sort((x,y)=>ups(y).length-ups(x).length);if(!tr.length)continue;const t=tr[0];
   const third=hgPick(K.filter(i=>i!==a&&i!==t),1)[0],U=ups(t),D=downs(t);
   Q=Object.assign(base,{ty:'first',a,t,right:'k'+a,opts:hgPick([a,t,third],3).map(opt),
    q:hgT('Which card was put down first?','ముందు ఏ కార్డు పెట్టారు?'),
    say:hgT('These cards were put down one by one, each new card on top. Which card was put down first?','ఈ కార్డులను ఒక్కొక్కటిగా, కొత్తది పైన పెట్టారు. ముందు ఏ కార్డు పెట్టారు?'),
    why:hgT('Every card that touches '+nm(a)+' lies over it – so '+nm(a)+' went down first. '+cap(nm(t))+' is under '+list(U)+', but '+nm(t)+' lies over '+list(D)+'.',
     nm(a)+' కార్డుని తాకే ప్రతి కార్డూ దాని మీదే ఉంది – అందుకే '+nm(a)+' కార్డుని ముందు పెట్టారు. '+nm(t)+' కార్డు '+list(U)+' కింద ఉంది, కానీ అది '+list(D)+' మీద ఉంది.'),
    dt:hgT(nm(a,1)+' went down first',nm(a)+' కార్డుని ముందు పెట్టారు')})}
  else if(rr<.7){/* which card went down 2nd / 3rd / 4th? (only when the whole order is clear) */
   if(!ord)continue;const k=hgRnd(2,n-1),a=ord[k-1];
   Q=Object.assign(base,{ty:'nth',a,k,right:'k'+a,opts:hgPick([a,ord[k-2],ord[k]],3).map(opt),
    q:hgT('Which card was put down '+hgPlOrd(k)+'?',hgPlOrd(k)+' కార్డు ఏది?'),
    say:hgT('These cards were put down one by one, each new card on top. Which card was put down '+hgPlOrd(k)+'?','ఈ కార్డులను ఒక్కొక్కటిగా, కొత్తది పైన పెట్టారు. '+hgPlOrd(k)+'సారి పెట్టిన కార్డు ఏది?'),
    why:hgT('From the bottom: '+ord.map(i=>nm(i)).join(', ')+'. '+cap(nm(a))+' went down '+hgPlOrd(k)+'.','కింది నుంచి వరుస: '+ord.map(i=>nm(i)).join(', ')+'. '+nm(a)+' కార్డు '+hgPlOrd(k)+'ది.'),
    dt:hgT(nm(a,1)+' went down '+hgPlOrd(k),nm(a)+' కార్డు '+hgPlOrd(k)+'ది')})}
  else{/* how many cards lie over this one? */
   const xs=K.filter(i=>ups(i).length&&downs(i).length);if(!xs.length)continue;const x=hgPick(xs,1)[0],U=ups(x),D=downs(x),ans=U.length,tot=U.length+D.length;
   const third=hgPick([ans+1,tot+1,ans-1].filter(v=>v>=0&&v!==ans&&v!==tot),1)[0];
   Q=Object.assign(base,{ty:'count',a:x,x,right:String(ans),opts:hgPick([ans,tot,third],3).map(v=>({l:String(v),ans:String(v)})),
    q:hgT('How many cards lie over '+nm(x)+'?',nm(x)+' కార్డు మీద ఎన్ని కార్డులు ఉన్నాయి?'),
    say:hgT('Count only the cards that lie over the '+nm(x)+' card, not the ones under it. How many?',nm(x)+' కార్డు మీద ఉన్న కార్డులనే లెక్కపెట్టు, దాని కింద ఉన్నవాటిని కాదు. ఎన్ని?'),
    why:hgT((U.length===1?cap(nm(U[0]))+' lies over '+nm(x)+' – 1 card.':cap(list(U))+' lie over '+nm(x)+' – '+ans+' cards.')+' '+(D.length===1?cap(nm(D[0]))+' touches '+nm(x)+' too, but it lies under '+nm(x)+'.':cap(list(D))+' touch '+nm(x)+' too, but they lie under '+nm(x)+'.'),
     (U.length===1?nm(U[0])+' కార్డు '+nm(x)+' కార్డు మీద ఉంది – 1 కార్డు.':list(U)+' కార్డులు '+nm(x)+' కార్డు మీద ఉన్నాయి – '+ans+' కార్డులు.')+' '+(D.length===1?nm(D[0])+' కార్డు కూడా '+nm(x)+' కార్డుని తాకుతోంది, కానీ అది '+nm(x)+' కింద ఉంది.':list(D)+' కార్డులు కూడా '+nm(x)+' కార్డుని తాకుతున్నాయి, కానీ అవి '+nm(x)+' కింద ఉన్నాయి.')),
    dt:hgT(ans===1?'1 card lies over '+nm(x):ans+' cards lie over '+nm(x),nm(x)+' మీద '+ans+(ans===1?' కార్డు':' కార్డులు'))})}}
 if(!Q){HG.tm=setTimeout(hgPileQ,50);return}
 HG.items=hgPads(Q.opts,kid,0);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,plq:Q,wait:0};document.getElementById('hgQ').textContent='🗂️ '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgPileDraw(c,W,H,M){const q=HG.q;if(!q||!q.plq)return;const Q=q.plq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const bx=W*.08,by=y0+bh*.05,bw=W*.84,bb=bh*.8,rad=M*.016;
 const box=r=>[bx+r.x*bw,by+r.y*bb,r.w*bw,r.h*bb];
 Q.R.forEach((r,i)=>{const[x,y,w,h]=box(r);c.fillStyle='#00000066';hgRR(c,x+M*.008,y+M*.01,w,h,rad);c.fill();
  c.fillStyle=HG_PLC[Q.col[i]][0];hgRR(c,x,y,w,h,rad);c.fill();c.lineWidth=M*.008;c.strokeStyle='#fff';c.stroke();
  c.strokeStyle='#ffffff44';c.lineWidth=M*.006;c.beginPath();c.moveTo(x+w*.12,y+h*.2);c.lineTo(x+w*.6,y+h*.2);c.moveTo(x+w*.12,y+h*.34);c.lineTo(x+w*.45,y+h*.34);c.stroke()});
 if(done){const r=Q.R[Q.a],[x,y,w,h]=box(r);c.setLineDash([M*.02,M*.014]);c.lineWidth=M*.012;c.strokeStyle='#FFD54F';hgRR(c,x,y,w,h,rad);c.stroke();c.setLineDash([]);
  if(Q.ord)Q.ord.forEach((i,k)=>{const p=Q.vp[i],px=bx+p[0]*bw,py=by+p[1]*bb,rr=Math.min(M*.034,bh*.06);c.fillStyle=i===Q.a&&Q.ty!=='count'?'#FFD54F':'#fff';c.beginPath();c.arc(px,py,rr,0,7);c.fill();c.lineWidth=M*.005;c.strokeStyle='#1F2A44';c.stroke();
   c.fillStyle='#1F2A44';c.font=`900 ${Math.round(rr*1.2)}px system-ui`;c.fillText(String(k+1),px,py+rr*.06)})}
 let tt;if(done)tt='✅ '+Q.dt+(Q.ord?hgT(' · 1 = first down',' · 1 = ముందు పెట్టింది'):'');
 else tt=Q.ty==='top'?hgT('👀 Which card has nothing over it?','👀 ఏ కార్డు మీద ఏమీ లేదు?'):Q.ty==='bottom'?hgT('👀 Which card has nothing under it?','👀 ఏ కార్డు కింద ఏమీ లేదు?')
  :Q.ty==='first'?hgT('🤔 It lies under every card it touches','🤔 తాకే ప్రతి కార్డు కిందా అదే ఉంటుంది'):Q.ty==='nth'?hgT('🤔 Find the bottom card, then the next one','🤔 ముందు కింది కార్డు, తర్వాత దాని పైది')
  :hgT('🤔 Over it or under it? Check every edge','🤔 పైనా, కిందా? ప్రతి అంచూ చూడు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.042:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
