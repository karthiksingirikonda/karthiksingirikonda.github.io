/* 🏠 Home Game "rtow" – loaded on demand by home.js (needs home/hg.js first). */
/* 🗼 Ring Tower: rings of different sizes on three poles. Move one ring at a time, only the ring on top, and never a big ring on a small one. Stomp the answer.
   Ditya: which ring can you pick up? (only a top ring – trap: the big ring at the bottom), and where can this ring go? (trap: a pole with a smaller
   ring on top; sometimes it can go nowhere and must wait). The choices are read out.
   Yuvaan: the best next move to get every ring to the 🏁 pole (trap: a move that is allowed but takes longer, or a big ring on a small one),
   the fewest moves left to finish (the answer lists the best moves), and N rings from start to finish (trap: 2 × N – the real way is
   move the smaller rings away, move the biggest, move them back: twice the moves for one ring fewer, plus 1).
   Before the answer the rings stand still; after it the moved ring shows where it goes. */
const HG_RTP=[['Left','ఎడమ','ఎడమకి'],['Middle','మధ్య','మధ్యకి'],['Right','కుడి','కుడికి']];
const hgRtPole=p=>hgT(HG_RTP[p][0],HG_RTP[p][1]);
const hgRtTo=p=>hgT(HG_RTP[p][0],HG_RTP[p][2]);   // "to Right" / "కుడికి" (after "the red ring")
const hgRtCN=c=>hgT(HG_CN[HG_COL[c]][0],HG_CN[HG_COL[c]][1]);
const hgRtM=n=>hgT(n===1?'1 move':n+' moves',n===1?'1 కదలిక':n+' కదలికలు');
const hgRtRg=n=>hgT(n===1?'1 ring':n+' rings',n===1?'1 రింగు':n+' రింగులు');
/* a state: st[r] = the pole of ring r (ring 0 = the smallest). tops[p] = the ring on top of pole p (-1 = empty) */
function hgRtTops(st){const t=[-1,-1,-1];for(let r=st.length-1;r>=0;r--)t[st[r]]=r;return t}
function hgRtMoves(st){const t=hgRtTops(st),m=[];for(let p=0;p<3;p++)if(t[p]>=0)for(let q=0;q<3;q++)if(q!==p&&(t[q]<0||t[q]>t[p]))m.push({r:t[p],f:p,to:q});return m}
const hgRtKey=st=>st.join('');
const hgRtDo=(st,m)=>st.map((p,r)=>r===m.r?m.to:p);
/* fewest moves from every state to "all rings on pole T" (n rings) */
const HG_RTD={};
function hgRtDist(n,T){const k=n+'_'+T;if(HG_RTD[k])return HG_RTD[k];const D={},g=Array(n).fill(T),qu=[g];D[hgRtKey(g)]=0;
 for(let i=0;i<qu.length;i++){const s=qu[i];for(const m of hgRtMoves(s)){const s2=hgRtDo(s,m),k2=hgRtKey(s2);if(!(k2 in D)){D[k2]=D[hgRtKey(s)]+1;qu.push(s2)}}}
 return HG_RTD[k]=D}
/* the ring sitting right on top of ring r (-1 if r is on top) */
function hgRtAbove(st,r){let a=-1;for(let x=0;x<r;x++)if(st[x]===st[r])a=x;return a}
const hgRtRand=n=>[...Array(n)].map(()=>hgRnd(0,2));
const hgRtLab=(Q,m)=>hgRtCN(Q.col[m.r])+' → '+hgRtPole(m.to);
const hgRtSay=(Q,m)=>hgT('the '+hgRtCN(Q.col[m.r])+' ring to '+HG_RTP[m.to][0],hgRtCN(Q.col[m.r])+' రింగు '+HG_RTP[m.to][2]);
function hgRtNumOpts(r,tr){const o=[r];tr.forEach(t=>{if(o.length<3&&t>=1&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgRtowQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<400&&!Q;tries++){
  const n0=kid?hgRnd(3,4):Math.random()<.65?3:4,col=hgPick([0,1,2,3,4,5],5),RN=r=>hgRtCN(col[r]);
  if(kid&&rr<.45){/* which ring can you pick up? */
   const n=n0,st=hgRtRand(n),t=hgRtTops(st),mv=hgRtMoves(st),top=t.filter(r=>r>=0&&mv.some(m=>m.r===r)),bur=[...Array(n).keys()].filter(r=>t.indexOf(r)<0);
   if(!top.length||bur.length<2)continue;const a=hgPick(top,1)[0];let b=hgPick(bur,2);
   if(bur.indexOf(n-1)>=0&&b.indexOf(n-1)<0)b=[n-1,b[0]];   // the big bottom ring is the trap when it is buried
   const R=hgPick([a].concat(b),3);
   const und=x=>hgT('the '+RN(x)+' ring is under the '+RN(hgRtAbove(st,x))+' ring',RN(x)+' రింగు '+RN(hgRtAbove(st,x))+' రింగు కింద ఉంది');
   Q={ty:'top',n,st,col,a,right:'r'+a,opts:R.map(r=>({l:hgRtCN(col[r]),ans:'r'+r,pc:col[r]})),noShuf:1,
    q:hgT('Which ring can you pick up?','ఏ రింగును తీయగలవు?'),
    say:hgT('Only the ring on the very top can move. Which ring can you pick up?','అన్నిటికంటే పైన ఉన్న రింగు మాత్రమే కదలగలదు. ఏ రింగును తీయగలవు?'),
    why:hgT('The '+RN(a)+' ring is on top, so it can move. '+hgRtCap(und(b[0]))+', and '+und(b[1])+'.',RN(a)+' రింగు పైన ఉంది, అందుకే అది కదలగలదు. '+und(b[0])+', '+und(b[1])+'.'),
    dt:hgT('The '+RN(a)+' ring is on top',RN(a)+' రింగు పైన ఉంది')}}
  else if(kid){/* where can this ring go? */
   const n=n0,st=hgRtRand(n),t=hgRtTops(st),a=hgPick(t.filter(r=>r>0),1)[0];if(a===undefined)continue;
   const oth=[0,1,2].filter(p=>p!==st[a]),ok=oth.filter(p=>t[p]<0||t[p]>a);if(ok.length>1)continue;
   const why1=p=>t[p]<0?hgT('the '+HG_RTP[p][0]+' pole is empty, so the '+RN(a)+' ring can go there',HG_RTP[p][1]+' కర్ర ఖాళీగా ఉంది, అందుకే '+RN(a)+' రింగు అక్కడికి వెళ్ళగలదు')
     :hgT('on the '+HG_RTP[p][0]+' pole the '+RN(t[p])+' ring is bigger, so the '+RN(a)+' ring can sit on it',HG_RTP[p][1]+' కర్ర మీద '+RN(t[p])+' రింగు పెద్దది, అందుకే '+RN(a)+' రింగు దాని మీద కూర్చోగలదు'),
    why0=p=>hgT('on the '+HG_RTP[p][0]+' pole the '+RN(t[p])+' ring is smaller',HG_RTP[p][1]+' కర్ర మీద '+RN(t[p])+' రింగు చిన్నది');
   const no=hgT('a big ring never sits on a small ring','చిన్న రింగు మీద పెద్ద రింగు ఎప్పుడూ కూర్చోదు');
   const right=ok.length?'p'+ok[0]:'x';
   const why=ok.length?hgRtCap(why1(ok[0]))+'. '+hgRtCap(why0(oth.find(p=>p!==ok[0])))+' – '+no+'.'
    :hgRtCap(why0(oth[0]))+hgT(', and ',', ')+why0(oth[1])+' – '+no+hgT('. The '+RN(a)+' ring has to wait.','. '+RN(a)+' రింగు ఆగాలి.');
   Q={ty:'where',n,st,col,a,dest:ok.length?ok[0]:-1,right,mv:ok.length?{r:a,f:st[a],to:ok[0]}:null,
    opts:oth.map(p=>({l:hgRtPole(p),ans:'p'+p})).concat([{l:hgT('Nowhere','ఎక్కడికీ కాదు'),ans:'x'}]),noShuf:1,
    q:hgT('Where can the '+RN(a)+' ring go?',RN(a)+' రింగు ఎక్కడికి వెళ్ళగలదు?'),
    say:hgT('A big ring can never sit on a small ring. Where can the '+RN(a)+' ring go?','చిన్న రింగు మీద పెద్ద రింగు ఎప్పుడూ కూర్చోదు. '+RN(a)+' రింగు ఎక్కడికి వెళ్ళగలదు?'),
    why,dt:ok.length?hgT('The '+RN(a)+' ring goes '+(t[ok[0]]<0?'to the empty pole':'on the bigger ring'),RN(a)+' రింగు '+(t[ok[0]]<0?'ఖాళీ కర్రకి':'పెద్ద రింగు మీదకి')+' వెళ్తుంది'):hgT('It must wait','అది ఆగాలి')}}
  else if(rr<.4){/* the best next move */
   const n=n0,T=Math.random()<.7?2:1,D=hgRtDist(n,T),st=hgRtRand(n),d=D[hgRtKey(st)];if(d<2||d>(n===3?7:11))continue;
   const mv=hgRtMoves(st).map(m=>Object.assign(m,{d:D[hgRtKey(hgRtDo(st,m))]})),best=mv.filter(m=>m.d===d-1);if(best.length!==1)continue;
   const t=hgRtTops(st),bad=[];for(let p=0;p<3;p++)if(t[p]>0)for(let q2=0;q2<3;q2++)if(q2!==p&&t[q2]>=0&&t[q2]<t[p])bad.push({r:t[p],f:p,to:q2,bad:1});
   const worse=mv.filter(m=>m.d>=d);if(!worse.length)continue;
   const w2=hgPick(worse,2),O=[best[0],w2[0]].concat(bad.length?hgPick(bad,1):w2.slice(1));if(O.length<3)continue;
   const L=O.map(m=>hgRtLab({col},m));if(new Set(L).size<3)continue;
   const tell=m=>m.bad?hgT(hgRtSay({col},m)+' is not allowed – big on small',hgRtSay({col},m)+' కుదరదు – చిన్నదాని మీద పెద్దది'):hgT(hgRtSay({col},m)+' would leave '+hgRtM(m.d),hgRtSay({col},m)+' అయితే '+hgRtM(m.d));
   Q={ty:'next',n,T,st,col,d,O,mv:best[0],right:'m0',opts:O.map((m,i)=>({l:L[i],ans:'m'+i,pc:col[m.r]})),
    q:hgT('Best next move to the 🏁 pole?','🏁 కర్రకి మంచి తర్వాతి కదలిక ఏది?'),
    say:hgT('Move all the rings to the flag pole, one at a time, never big on small. What is the best next move?','అన్ని రింగులను ఒక్కొక్కటిగా జెండా కర్రకి జరుపు – చిన్నదాని మీద పెద్దది ఎప్పుడూ వద్దు. మంచి తర్వాతి కదలిక ఏది?'),
    why:hgT(hgRtCap(hgRtSay({col},O[0]))+' leaves just '+(d-1)+(d-1===1?' more move':' more moves')+' – the fewest. '+hgRtCap(tell(O[1]))+'; '+tell(O[2])+'.',
     hgRtSay({col},O[0])+' తర్వాత ఇంకా '+hgRtM(d-1)+' మాత్రమే – అన్నిటికంటే తక్కువ. '+tell(O[1])+'; '+tell(O[2])+'.'),
    dt:hgT(hgRtLab({col},O[0])+' · '+hgRtM(d-1)+' left',hgRtLab({col},O[0])+' · ఇంకా '+hgRtM(d-1))}}
  else if(rr<.75){/* fewest moves left */
   const n=n0,T=Math.random()<.7?2:1,D=hgRtDist(n,T),st=hgRtRand(n),d=D[hgRtKey(st)];if(d<2||d>6)continue;
   const path=[];let s=st;while(D[hgRtKey(s)]>0){const m=hgRtMoves(s).find(m=>D[hgRtKey(hgRtDo(s,m))]===D[hgRtKey(s)]-1);path.push(m);s=hgRtDo(s,m)}
   const off=st.filter(p=>p!==T).length;
   Q={ty:'left',n,T,st,col,d,right:String(d),opts:hgRtNumOpts(d,[d+1,d-1,off,d+2,2**n-1]),
    q:hgT('Fewest moves to finish?','ముగించడానికి తక్కువలో తక్కువ ఎన్ని కదలికలు?'),
    say:hgT('How many moves, at the fewest, to get all the rings to the flag pole?','అన్ని రింగులను జెండా కర్రకి చేర్చడానికి తక్కువలో తక్కువ ఎన్ని కదలికలు కావాలి?'),
    why:hgT('Best way: '+path.map(m=>hgRtCN(col[m.r])+' to '+HG_RTP[m.to][0]).join(', ')+' – '+hgRtM(d)+'.','మంచి దారి: '+path.map(m=>hgRtCN(col[m.r])+' '+HG_RTP[m.to][2]).join(', ')+' – '+hgRtM(d)+'.'),
    dt:hgRtM(d)}}
  else{/* N rings from start to finish */
   const n=hgRnd(2,5),ans=2**n-1,M=2**(n-1)-1,T=2;
   const top=n===2?hgT('the small ring','చిన్న రింగును'):hgT('the top '+(n-1)+' rings','పైన ఉన్న '+(n-1)+' రింగులను'),back=n===2?top:hgT('those '+(n-1)+' rings','ఆ '+(n-1)+' రింగులను');
   Q={ty:'full',n,T,st:Array(n).fill(0),col,d:ans,right:String(ans),opts:hgRtNumOpts(ans,[2*n,n+1,ans+2,ans-2,n*n]),
    q:hgT(hgRtRg(n)+' – fewest moves?',n+' రింగులు – తక్కువలో తక్కువ ఎన్ని కదలికలు?'),
    say:hgT('All '+n+' rings are on the left pole. What is the fewest number of moves to put them all on the right pole?','అన్ని '+n+' రింగులు ఎడమ కర్ర మీద ఉన్నాయి. వాటన్నిటినీ కుడి కర్రకి జరపడానికి తక్కువలో తక్కువ ఎన్ని కదలికలు?'),
    why:hgT('First move '+top+' out of the way: '+hgRtM(M)+'. Then the biggest ring to Right: 1 move. Then '+back+' back on top of it: '+hgRtM(M)+'. '+M+' + 1 + '+M+' = '+ans+'.',
     'ముందు '+top+' పక్కకి జరుపు: '+hgRtM(M)+'. తర్వాత అతి పెద్ద రింగు కుడికి: 1 కదలిక. తర్వాత '+back+' మళ్ళీ దాని మీదకి: '+hgRtM(M)+'. '+M+' + 1 + '+M+' = '+ans+'.'),
    dt:hgRtM(ans)}}}
 if(!Q){HG.tm=setTimeout(hgRtowQ,50);return}
 if(Q.mv)Q.after=hgRtDo(Q.st,Q.mv);
 if(!Q.noShuf)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,1);HG.items.forEach((it,i)=>{if(Q.opts[i].pc!==undefined)it.c=HG_COL[Q.opts[i].pc]});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,rtq:Q,wait:0};document.getElementById('hgQ').textContent='🗼 '+Q.q;
 sayFree(Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
function hgRtCap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function hgRtowDraw(c,W,H,M){const q=HG.q;if(!q||!q.rtq)return;const Q=q.rtq,y0=H*.14,bh=H*.5,done=!!q.done,n=Q.n;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)};
 const PX=p=>W*(.2+p*.3),base=y0+bh*.76,ph=bh*.6,rh=Math.min(ph/(n+.7),M*.095),pw=W*.27,RW=r=>pw*(.34+.66*(r+1)/n);
 /* where a ring is drawn: its pole and its place from the bottom */
 const spot=(st,r)=>{let k=0;for(let x=r+1;x<n;x++)if(st[x]===st[r])k++;return[PX(st[r]),base-(k+.5)*rh]};
 const ring=(st,r,a,glow)=>{const[x,y]=spot(st,r),w=RW(r),h=rh*.84;c.globalAlpha=a||1;c.fillStyle=HG_COL[Q.col[r]];hgRR(c,x-w/2,y-h/2,w,h,h*.45);c.fill();
  c.lineWidth=glow?Math.max(4,M*.011):Math.max(1,M*.003);c.strokeStyle=glow?'#FFFFFF':'#ffffffaa';c.stroke();c.globalAlpha=1};
 c.fillStyle='#8D6E63';c.fillRect(W*.06,base,W*.88,Math.max(4,bh*.025));
 for(let p=0;p<3;p++){c.fillStyle='#BCAAA4';c.fillRect(PX(p)-Math.max(2,M*.007),base-ph,Math.max(4,M*.014),ph);
  txt(hgRtPole(p),PX(p),base+bh*.075,Math.min(bh*.06,M*.045),W*.28,'#ECEFF1',800)}
 if(Q.T!==undefined){c.font=`900 ${Math.round(Math.min(bh*.08,M*.07))}px system-ui,"Noto Color Emoji"`;c.fillText('🏁',PX(Q.T)+pw*.32,base-ph-bh*.02)}
 const st=done&&Q.after?Q.after:Q.st;
 for(let r=n-1;r>=0;r--){const glow=Q.ty==='where'&&r===Q.a||done&&Q.ty==='top'&&r===Q.a||done&&Q.mv&&r===Q.mv.r;ring(st,r,1,glow)}
 if(Q.ty==='where'&&!done){const[x,y]=spot(Q.st,Q.a),s=Math.min(rh*.5,M*.035),yy=y-rh*.55-s*.3;c.fillStyle='#FFFFFF';c.beginPath();c.moveTo(x,yy);c.lineTo(x-s*.8,yy-s*1.2);c.lineTo(x+s*.8,yy-s*1.2);c.closePath();c.fill()}
 if(done&&Q.after){const[x0,y0b]=spot(Q.st,Q.mv.r),[x1,y1]=spot(Q.after,Q.mv.r);ring(Q.st,Q.mv.r,.3,0);
  c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,M*.006);const top=base-ph-bh*.05;c.beginPath();c.moveTo(x0,y0b-rh*.5);c.bezierCurveTo(x0,top,x1,top,x1,y1-rh*.5);c.stroke();
  const hx=x1,hy=y1-rh*.5,hs=M*.02;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx-hs*.7,hy-hs);c.moveTo(hx,hy);c.lineTo(hx+hs*.7,hy-hs);c.stroke()}
 if(done&&Q.ty==='where'&&Q.dest<0){c.strokeStyle='#EF5350';c.lineWidth=Math.max(3,M*.008);[0,1,2].filter(p=>p!==Q.st[Q.a]).forEach(p=>{const x=PX(p),y=base-ph*.5,s=M*.04;c.beginPath();c.moveTo(x-s,y-s);c.lineTo(x+s,y+s);c.moveTo(x+s,y-s);c.lineTo(x-s,y+s);c.stroke()})}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='top'?hgT('👀 Only the top ring can move','👀 పైన ఉన్న రింగు మాత్రమే కదులుతుంది'):Q.ty==='where'?hgT('👀 Never a big ring on a small ring','👀 చిన్న రింగు మీద పెద్దది ఎప్పుడూ వద్దు')
  :Q.ty==='next'?hgT('🤔 Where must the biggest ring end up?','🤔 అతి పెద్ద రింగు చివరికి ఎక్కడ ఉండాలి?'):Q.ty==='left'?hgT('🤔 Play the best moves in your head','🤔 మంచి కదలికలను మనసులో ఆడు'):hgT('🤔 Smaller rings out of the way first','🤔 ముందు చిన్న రింగులను పక్కకి జరుపు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.045:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
