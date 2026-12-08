/* 🏠 Home Game "rail" – loaded on demand by home.js (needs home/hg.js first). */
/* 🛤️ Train Tracks: a train starts at the top; at every coloured switch the track splits and the arrow shows which way it is set. Stomp the answer.
   Ditya: 2 switches, 3 stations – follow the arrows (where does the train go?) or "the train must reach 🏥 – which switch must change, or none?" (choices read out).
   Yuvaan: 3 switches, 4 stations – follow, fix (only switches ON the way matter – a wrong-looking switch off the way is a trap),
   and flip switches: every switch flips after a train goes over it – where does train 2 go? (trap: where train 1 went, or flipping only the first switch).
   After the answer the switches change if needed and the train rides there on the board. */
const HG_RLS=[['🏠','Home','ఇల్లు','home','ఇంటికి'],['🏫','School','బడి','the school','బడికి'],['🏥','Hospital','ఆసుపత్రి','the hospital','ఆసుపత్రికి'],['🌳','Park','పార్కు','the park','పార్కుకు'],['🐘','Zoo','జూ','the zoo','జూకి'],['🛕','Temple','గుడి','the temple','గుడికి'],['🏖️','Beach','బీచ్','the beach','బీచ్‌కి'],['🎡','Fair','జాతర','the fair','జాతరకు'],['🚜','Farm','పొలం','the farm','పొలానికి']];
const HG_RLC=[['#FDD835','🟡','Yellow','పసుపు'],['#1E88E5','🔵','Blue','నీలం'],['#43A047','🟢','Green','ఆకుపచ్చ']];   // switch colours, top switch first
const hgRlCN=i=>hgT(HG_RLC[i][2].toLowerCase(),HG_RLC[i][3]),hgRlSN=s=>hgT(HG_RLS[s][1],HG_RLS[s][2]),hgRlTo=s=>hgT(HG_RLS[s][3],HG_RLS[s][4]);
/* a track tree: switches {s:1,d,L,R,i} and stations {st,d}; grown by turning a random station into a switch until there are nsw switches */
function hgRlTree(nsw,maxD){const root={s:1,d:0};root.L={d:1,p:root,side:'L'};root.R={d:1,p:root,side:'R'};let sw=1;
 const leaves=n=>n.s?leaves(n.L).concat(leaves(n.R)):[n];
 while(sw<nsw){const cand=leaves(root).filter(l=>l.d<=maxD);const l=cand[hgRnd(0,cand.length-1)],n={s:1,d:l.d};n.L={d:l.d+1,p:n,side:'L'};n.R={d:l.d+1,p:n,side:'R'};l.p[l.side]=n;n.p=l.p;n.side=l.side;sw++}
 const SW=[],q=[root];while(q.length){const n=q.shift();if(n.s){n.i=SW.length;SW.push(n);q.push(n.L,n.R)}}
 const LV=leaves(root),st=hgPick(HG_RLS.map((x,i)=>i),LV.length);LV.forEach((l,i)=>{l.st=st[i];l.x=(i+.5)/LV.length});
 const px=n=>n.s?(n.x=(px(n.L)+px(n.R))/2):n.x;px(root);return{root,SW,LV,D:Math.max(...LV.map(l=>l.d))}}
/* follow the switches (S[i] 0 = left, 1 = right) from the top: the list of switches passed and the station reached */
function hgRlRoute(T,S){let n=T.root;const sw=[];while(n.s){sw.push([n.i,S[n.i]]);n=S[n.i]?n.R:n.L}return{sw,st:n.st,leaf:n}}
/* the turns in words: "left at yellow, right at blue" */
function hgRlTurns(r){return r.sw.map(([i,s])=>hgT((s?'right':'left')+' at '+hgRlCN(i),hgRlCN(i)+' దగ్గర '+(s?'కుడికి':'ఎడమకు'))).join(', ')}
/* which switches on the way to a station point the wrong way */
function hgRlWrong(T,S,leaf){const w=[];let n=leaf;while(n.p){if(S[n.p.i]!==(n.side==='R'?1:0))w.push(n.p.i);n=n.p}return w}
function hgRlOn(leaf){const o=[];let n=leaf;while(n.p){o.push(n.p.i);n=n.p}return o}
function hgRailQ(){if(!HG)return;const kid=HG.kid;let T,S,Q;
 const stOpt=s=>({l:HG_RLS[s][0]+' '+hgRlSN(s),ans:'s'+s}),swOpt=i=>({l:HG_RLC[i][1]+' '+hgT(HG_RLC[i][2],HG_RLC[i][3]),ans:'w'+i,c:HG_RLC[i][0]}),none={l:'✋ '+hgT('None','ఏదీ వద్దు'),ans:'none'};
 const r=Math.random(),ty=kid?(r<.55?'go':'fix'):(r<.25?'go':r<.6?'fix':'flip');
 for(let t=0;t<60;t++){T=kid?hgRlTree(2,1):hgRlTree(3,2);S=T.SW.map(()=>hgRnd(0,1));if(ty!=='fix')break;
  const ok=T.LV.filter(l=>hgRlWrong(T,S,l).length<=1);if(ok.length)break}
 const R1=hgRlRoute(T,S);
 if(ty==='go'){const li=R1.sw[R1.sw.length-1][0],Rt=hgRlRoute(T,S.map((v,i)=>i===li?1-v:v)),others=T.LV.filter(l=>l!==R1.leaf&&l!==Rt.leaf),pick=[Rt.leaf].concat(hgPick(others,1));   // trap: one wrong turn at the last switch
  Q={ty,T,S,S2:S,right:'s'+R1.st,opts:[R1.leaf].concat(pick).map(l=>stOpt(l.st)),
   q:hgT('Follow the arrows. Where does the 🚂 go?','బాణాలు చూడు. 🚂 ఎక్కడికి వెళ్తుంది?'),
   say:hgT('Follow the arrow at each switch. Where does the train go?','ప్రతి స్విచ్ దగ్గర బాణం చూడు. రైలు ఎక్కడికి వెళ్తుంది?'),
   why:hgT('The train goes '+hgRlTurns(R1)+' – it reaches '+hgRlTo(R1.st)+'!','రైలు '+hgRlTurns(R1)+' వెళ్తుంది – '+hgRlTo(R1.st)+' చేరుతుంది!')}}
 else if(ty==='fix'){const ok=T.LV.filter(l=>hgRlWrong(T,S,l).length<=1),zero=ok.filter(l=>!hgRlWrong(T,S,l).length),one=ok.filter(l=>hgRlWrong(T,S,l).length===1);
  const tg=(Math.random()<.3&&zero.length)||!one.length?zero[hgRnd(0,zero.length-1)]:one[hgRnd(0,one.length-1)],wr=hgRlWrong(T,S,tg),on=hgRlOn(tg),S2=S.slice();wr.forEach(i=>S2[i]=1-S2[i]);
  const right=wr.length?'w'+wr[0]:'none',all=T.SW.map(n=>swOpt(n.i)).concat([none]),off=all.filter(o=>o.ans[0]==='w'&&on.indexOf(+o.ans.slice(1))<0);
  const rest=all.filter(o=>o.ans!==right),opts=kid?all.slice(0,3):[all.find(o=>o.ans===right)].concat(off.length?[off[0]]:[],hgPick(rest.filter(o=>o!==off[0]),2)).slice(0,3);
  const R2=hgRlRoute(T,S2),offW=off.length&&!kid?hgT(' The '+hgRlCN(+off[0].ans.slice(1))+' switch is not on the way, so it does not matter.',' '+hgRlCN(+off[0].ans.slice(1))+' స్విచ్ దారిలో లేదు, అందుకే అది ముఖ్యం కాదు.'):'';
  Q={ty,T,S,S2,tg:tg.st,right,opts,
   q:hgT('The 🚂 must reach '+HG_RLS[tg.st][0]+' '+hgRlSN(tg.st)+'. Which switch must change?','🚂 '+HG_RLS[tg.st][0]+' '+hgRlTo(tg.st)+' వెళ్ళాలి. ఏ స్విచ్ మార్చాలి?'),
   say:hgT('The train must reach '+hgRlTo(tg.st)+'. Which switch must you change? Or none?','రైలు '+hgRlTo(tg.st)+' వెళ్ళాలి. ఏ స్విచ్ మార్చాలి? లేదా ఏదీ వద్దా?'),
   why:wr.length?hgT('To reach '+hgRlTo(tg.st)+' the train must go '+hgRlTurns(R2)+'. The '+hgRlCN(wr[0])+' switch points the wrong way – change it!'+offW,hgRlTo(tg.st)+' వెళ్ళాలంటే రైలు '+hgRlTurns(R2)+' వెళ్ళాలి. '+hgRlCN(wr[0])+' స్విచ్ తప్పు వైపు చూపిస్తోంది – దాన్ని మార్చు!'+offW)
    :hgT('The arrows already go '+hgRlTurns(R2)+' – the train reaches '+hgRlTo(tg.st)+'. No switch needs to change!'+offW,'బాణాలు ఇప్పటికే '+hgRlTurns(R2)+' చూపిస్తున్నాయి – రైలు '+hgRlTo(tg.st)+' చేరుతుంది. ఏ స్విచ్ మార్చక్కర్లేదు!'+offW)}}
 else{const S2=S.slice();R1.sw.forEach(([i])=>S2[i]=1-S2[i]);const R2=hgRlRoute(T,S2),S3=S.slice();S3[0]=1-S3[0];const R3=hgRlRoute(T,S3);
  const pick=[R2.leaf,R1.leaf];if(pick.indexOf(R3.leaf)<0)pick.push(R3.leaf);hgPick(T.LV,T.LV.length).forEach(l=>{if(pick.length<3&&pick.indexOf(l)<0)pick.push(l)});
  const fl=R1.sw.map(([i])=>hgRlCN(i)),FL=fl.length>1?fl.slice(0,-1).join(', ')+hgT(' and ',', ')+fl[fl.length-1]:fl[0],many=fl.length>1;
  Q={ty,T,S,S2,R1,right:'s'+R2.st,opts:pick.map(l=>stOpt(l.st)),
   q:hgT('Each switch flips after a train. Where does train 2 go?','రైలు వెళ్ళాక ప్రతి స్విచ్ మారుతుంది. 2వ రైలు ఎక్కడికి?'),
   say:hgT('Every switch flips the other way after a train goes over it. Train 1 goes first. Where does train 2 go?','రైలు దాటిన ప్రతి స్విచ్ వెంటనే అటువైపు మారిపోతుంది. ముందు 1వ రైలు వెళ్తుంది. 2వ రైలు ఎక్కడికి వెళ్తుంది?'),
   why:hgT('Train 1 goes '+hgRlTurns(R1)+' – it reaches '+hgRlTo(R1.st)+'. Then '+FL+(many?' flip':' flips')+'. Train 2 goes '+hgRlTurns(R2)+' – it reaches '+hgRlTo(R2.st)+'!',
    '1వ రైలు '+hgRlTurns(R1)+' వెళ్ళి '+hgRlTo(R1.st)+' చేరుతుంది. తర్వాత '+FL+' మారతాయి. 2వ రైలు '+hgRlTurns(R2)+' వెళ్ళి '+hgRlTo(R2.st)+' చేరుతుంది!')}}
 const opts=Q.ty==='fix'&&kid?Q.opts:hgPick(Q.opts,3);HG.items=hgPads(opts,kid,4);HG.items.forEach((it,i)=>{if(opts[i].c)it.c=opts[i].c});
 HG.q={right:Q.right,why:Q.why,rq:Q,wait:0};document.getElementById('hgQ').textContent='🛤️ '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l.replace(/^\S+\s/,'')).join(', ')+'?':''),LLANG)}
/* board positions: x across the board, one row per level (start, switches, stations at the bottom) */
function hgRlXY(Q,n,W,H){const y0=H*.14,bh=H*.5,rows=Q.T.D+1,rh=bh*.62/rows,wide=W>H*1.2,bx=W*(wide?.2:.08),bw=W*(wide?.6:.84);
 return[bx+n.x*bw,y0+bh*.08+(n.s?n.d+1:rows)*rh]}
/* the points of the ride from the top to the station, for these switch settings */
function hgRlPts(Q,S,W,H){const P=[],T=Q.T,[rx,ry]=hgRlXY(Q,T.root,W,H),rh=ry-(H*.14+H*.5*.08);P.push([rx,ry-rh*.85],[rx,ry]);let n=T.root;
 while(n.s){const c=S[n.i]?n.R:n.L,[px,py]=hgRlXY(Q,n,W,H),[cx,cy]=hgRlXY(Q,c,W,H);P.push([cx,py+rh*.7],[cx,cy]);n=c}return P}
function hgRlAt(P,f){const L=[];let tot=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);L.push(d);tot+=d}let s=tot*Math.max(0,Math.min(1,f));
 for(let i=1;i<P.length;i++){if(s<=L[i-1]){const k=L[i-1]?s/L[i-1]:0;return[P[i-1][0]+(P[i][0]-P[i-1][0])*k,P[i-1][1]+(P[i][1]-P[i-1][1])*k]}s-=L[i-1]}return P[P.length-1]}
function hgRailDraw(c,W,H,M){const q=HG.q;if(!q||!q.rq)return;const Q=q.rq,T=Q.T,y0=H*.14,bh=H*.5,now=performance.now(),done=!!q.done;c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(done&&!q.t1)q.t1=now;const S=done?Q.S2:Q.S,[rx,ry]=hgRlXY(Q,T.root,W,H),rh=ry-(y0+bh*.08),tw=Math.max(5,M*.026),tl=Math.max(2,M*.008);
 const seg=pts=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
 const branch=(n,ch)=>{const[px,py]=hgRlXY(Q,n,W,H),[cx,cy]=hgRlXY(Q,ch,W,H);return[[px,py],[cx,py+rh*.7],[cx,cy]]};
 /* all the tracks: a brown bed with a grey rail on top */
 c.lineCap='round';c.lineJoin='round';const all=[[[rx,ry-rh*.85],[rx,ry]]];T.SW.forEach(n=>{all.push(branch(n,n.L),branch(n,n.R))});
 c.strokeStyle='#6D4C41';c.lineWidth=tw;all.forEach(seg);c.strokeStyle='#B0BEC5';c.lineWidth=tl;all.forEach(seg);
 /* train 1's ride (flip question, after the answer): dashed */
 if(done&&Q.ty==='flip'){c.strokeStyle='#ffffff88';c.lineWidth=tl;c.setLineDash([M*.012,M*.01]);seg(hgRlPts(Q,Q.S,W,H));c.setLineDash([])}
 /* each switch: the set way glows with an arrow, the other way has a red stop bar */
 T.SW.forEach(n=>{const[px,py]=hgRlXY(Q,n,W,H),on=S[n.i]?n.R:n.L,off=S[n.i]?n.L:n.R,col=HG_RLC[n.i][0],ch=Q.ty==='fix'&&done&&Q.S[n.i]!==Q.S2[n.i];
  const[ox,oy]=hgRlXY(Q,on,W,H),ex=px+(ox-px)*.62,ey=py+rh*.7*.62,ang=Math.atan2(ey-py,ex-px),ah=Math.max(9,M*.03);
  c.strokeStyle=col;c.lineWidth=tw*.75;seg([[px,py],[ex,ey]]);c.fillStyle=col;c.beginPath();c.moveTo(ex+Math.cos(ang)*ah,ey+Math.sin(ang)*ah);c.lineTo(ex+Math.cos(ang+2.3)*ah,ey+Math.sin(ang+2.3)*ah);c.lineTo(ex+Math.cos(ang-2.3)*ah,ey+Math.sin(ang-2.3)*ah);c.closePath();c.fill();
  const[fx]=hgRlXY(Q,off,W,H),bx=px+(fx-px)*.4,by=py+rh*.7*.4,ba=Math.atan2(rh*.7,fx-px)+Math.PI/2,bl=tw*1.1;c.strokeStyle='#E53935';c.lineWidth=Math.max(3,M*.009);seg([[bx-Math.cos(ba)*bl,by-Math.sin(ba)*bl],[bx+Math.cos(ba)*bl,by+Math.sin(ba)*bl]]);
  const R=Math.max(9,M*.03)*(ch?1+.15*Math.sin(now/120):1);c.fillStyle=col;c.beginPath();c.arc(px,py,R,0,7);c.fill();c.lineWidth=Math.max(2,M*.006);c.strokeStyle=ch?'#fff':'#1F2A44';c.stroke()});
 /* stations */
 const sw=W*(W>H*1.2?.6:.84)/T.LV.length,es=Math.min(sw*.5,rh*.62,M*.085);T.LV.forEach(l=>{const[lx,ly]=hgRlXY(Q,l,W,H),hl=(Q.ty==='fix'&&l.st===Q.tg)||(done&&'s'+l.st===('s'+hgRlRoute(T,S).st));
  if(hl){c.fillStyle='#FFD54F44';c.beginPath();c.arc(lx,ly,es*.85,0,7);c.fill();c.lineWidth=Math.max(2,M*.006);c.strokeStyle='#FFD54F';c.stroke()}
  c.font=`${Math.round(es)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(HG_RLS[l.st][0],lx,ly);const nm=hgRlSN(l.st);c.fillStyle=hl?'#FFD54F':'#ffffffcc';hgFitF(c,nm,Math.min(M*.034,es*.42),sw*.92,800);c.fillText(nm,lx,ly+es*.78)});
 /* the train: waits at the top, rides after the answer (in a flip question this is train 2) */
 const P=hgRlPts(Q,S,W,H),[tx,ty]=done?hgRlAt(P,(now-q.t1)/1600):P[0];c.font=`${Math.round(Math.min(es*1.05,M*.08))}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText('🚂',tx,ty-es*.1);
 if(Q.ty==='flip'){c.font=`900 ${Math.round(M*.032)}px system-ui`;c.fillStyle='#FFD54F';c.fillText(done?'2':'1 → 2',tx+es*.75,ty-es*.45)}
 const tt=done?'✅ '+(q.right==='none'?'✋':q.right[0]==='w'?HG_RLC[+q.right.slice(1)][1]:HG_RLS[+q.right.slice(1)][0]+' '+hgRlSN(+q.right.slice(1)))
  :HG.kid?hgT('👆 Put your finger on 🚂 and follow the arrows','👆 🚂 మీద వేలు పెట్టి బాణాలతో వెళ్ళు'):Q.ty==='fix'?hgT('🤔 Only switches on the way matter!','🤔 దారిలో ఉన్న స్విచ్‌లే ముఖ్యం!'):Q.ty==='flip'?hgT('🤔 Train 1 first, then flip its switches!','🤔 ముందు 1వ రైలు, తర్వాత దాని స్విచ్‌లు మార్చు!'):hgT('👆 Follow the arrows from the top','👆 పై నుంచి బాణాలతో వెళ్ళు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.06:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
