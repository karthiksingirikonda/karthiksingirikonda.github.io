/* 🏠 Home Game "beam" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔦 Mirror Light: a torch shines into a grid of boxes; a mirror standing on its corner (╱ or ╲) turns the light. Stomp the answer.
   Ditya: one mirror in the light's row – who gets the light? (traps: straight on, the turn the other way),
   and an empty box – which mirror sends the light to the named animal? (╱ turns it up, ╲ turns it down, no mirror = straight on).
   The choices are read out.
   Yuvaan: follow the light past 2–4 mirrors – which letter does it reach? (traps: a mirror read the wrong way round, a mirror missed),
   the ❓ mirror – which way must it lean (or no mirror) so the light reaches the ⭐? (all three choices send the light to different places),
   and how many mirrors does the light touch on its way to the ⭐? (trap: counting the mirrors that are not on its path).
   The light moves box by box; a ╱ mirror turns right→up, up→right, left→down, down→left; a ╲ mirror turns right→down, down→right, left→up, up→left.
   After the answer the whole path of the light is drawn. */
const HG_BMA=[['🐶','dog','కుక్క'],['🐱','cat','పిల్లి'],['🐰','rabbit','కుందేలు'],['🐼','panda','పాండా'],['🐵','monkey','కోతి'],['🐸','frog','కప్ప']];
const HG_BMC=['#1E88E5','#EC407A','#43A047'];
/* follow the light: torch on the left of row r0, mirrors {"r,c":"/" or "\\"}; returns the boxes passed, the mirrors touched (in order) and where it leaves the grid */
function hgBmTrace(R,C,r0,m){let r=r0,c=-1,dr=0,dc=1;const path=[],hits=[],dirs=[[dr,dc]];
 for(let n=0;n<200;n++){r+=dr;c+=dc;if(r<0||r>=R||c<0||c>=C)return{path,hits,dirs,ex:c<0?'L'+r:c>=C?'R'+r:r<0?'T'+c:'B'+c,end:[r,c]};
  path.push([r,c]);const k=r+','+c,t=m[k];if(t){hits.push(k);if(t==='/'){const x=dr;dr=-dc;dc=-x}else{const x=dr;dr=dc;dc=x}dirs.push([dr,dc])}}
 return null}
/* the box just outside the grid for a slot like "T2" / "R1" */
function hgBmSlot(s,R,C){const i=+s.slice(1);return s[0]==='T'?[-1,i]:s[0]==='B'?[R,i]:s[0]==='L'?[i,-1]:[i,C]}
function hgBmAll(R,C,r0){const o=[];for(let i=0;i<C;i++)o.push('T'+i,'B'+i);for(let i=0;i<R;i++){if(i!==r0)o.push('L'+i);o.push('R'+i)}return o}
const hgBmDir=(d,te)=>{const n=d[0]<0?['up','పైకి']:d[0]>0?['down','కిందికి']:d[1]>0?['right','కుడికి']:['left','ఎడమకి'];return te?n[1]:n[0]};
const hgBmLab=t=>t==='/'?hgT('╱ mirror','╱ అద్దం'):t==='\\'?hgT('╲ mirror','╲ అద్దం'):hgT('No mirror','అద్దం వద్దు');
function hgBeamQ(){if(!HG)return;const kid=HG.kid,r=Math.random();let Q;
 if(kid){const R=3,C=3,r0=1,mc=hgRnd(0,2),k=r0+','+mc,an=hgPick(HG_BMA,3),slots=['T'+mc,'R'+r0,'B'+mc],tgt={};slots.forEach((s,i)=>tgt[s]={e:an[i][0],n:hgT(an[i][1],an[i][2]),c:HG_BMC[i]});
  if(r<.55){const t=Math.random()<.5?'/':'\\',m={[k]:t},tr=hgBmTrace(R,C,r0,m),A=tgt[tr.ex],up=t==='/';
   Q={ty:'who',R,C,r0,m,tr,tgt,right:tr.ex,opts:slots.map(s=>({l:hgBmCap(tgt[s].n),ans:s,c:tgt[s].c})),noShuf:1,q:hgT('Who gets the light?','వెలుగు ఎవరికి చేరుతుంది?'),
    say:hgT('The torch shines to the right. The light hits the mirror. Who gets the light?','టార్చ్ కుడి వైపు వెలుగుతుంది. వెలుగు అద్దానికి తగులుతుంది. వెలుగు ఎవరికి చేరుతుంది?'),
    why:hgT('The light goes straight until it hits the mirror. This mirror turns it '+(up?'up':'down')+', so the '+A.n+' gets the light!','వెలుగు అద్దానికి తగిలే వరకు నేరుగా వెళ్తుంది. ఈ అద్దం దాన్ని '+(up?'పైకి':'కిందికి')+' తిప్పుతుంది, అందుకే '+A.n+'కి వెలుగు చేరుతుంది!'),
    dt:hgT('The '+A.n+' gets the light',A.n+'కి వెలుగు')}}
  else{const s=hgPick(slots,1)[0],ans=s[0]==='T'?'/':s[0]==='B'?'\\':'-',A=tgt[s],m=ans==='-'?{}:{[k]:ans},tr=hgBmTrace(R,C,r0,m);
   Q={ty:'which',R,C,r0,m,tr,tgt,ask:k,goal:s,right:ans,opts:[{l:hgBmLab('/'),ans:'/',c:'#FB8C00'},{l:hgBmLab('\\'),ans:'\\',c:'#8E24AA'},{l:hgBmLab('-'),ans:'-',c:'#00ACC1'}],noShuf:1,
    q:hgT('Which mirror sends the light to the '+A.n+'?','వెలుగు '+A.n+'కి చేరాలంటే ఏ అద్దం?'),
    say:hgT('Which mirror should go in the empty box so the light reaches the '+A.n+'?','వెలుగు '+A.n+'కి చేరాలంటే ఖాళీ గడిలో ఏ అద్దం పెట్టాలి?'),
    read:hgT('a mirror leaning up, a mirror leaning down, or no mirror','పైకి వాలిన అద్దం, కిందికి వాలిన అద్దం, లేదా అద్దం వద్దు'),
    why:ans==='-'?hgT('With no mirror, the light goes straight on to the '+A.n+'!','అద్దం లేకపోతే వెలుగు నేరుగా '+A.n+'కి వెళ్తుంది!')
     :hgT('A mirror leaning '+(ans==='/'?'up':'down')+' turns the light '+(ans==='/'?'up':'down')+' to the '+A.n+'!',(ans==='/'?'పైకి':'కిందికి')+' వాలిన అద్దం వెలుగును '+(ans==='/'?'పైకి':'కిందికి')+' తిప్పి '+A.n+'కి పంపుతుంది!'),
    dt:hgBmLab(ans)}}}
 else{const R=4,C=5,t=r<.4?'path':r<.7?'fix':'count',r0=hgRnd(0,R-1),cells=[];for(let i=0;i<R;i++)for(let j=0;j<C;j++)cells.push(i+','+j);
  const lay=n=>{const m={};hgPick(cells,n).forEach(k=>m[k]=Math.random()<.5?'/':'\\');return m},flip=t=>t==='/'?'\\':'/';
  for(let tries=0;tries<400&&!Q;tries++){
   if(t==='path'){const m=lay(hgRnd(3,4)),tr=hgBmTrace(R,C,r0,m);if(!tr||tr.hits.length<2||new Set(tr.hits).size<tr.hits.length)continue;
    const tp=[],add=s=>{if(s&&s!==tr.ex&&tp.indexOf(s)<0)tp.push(s)},var1=(k,v)=>{const m2=Object.assign({},m);if(v)m2[k]=v;else delete m2[k];const x=hgBmTrace(R,C,r0,m2);return x&&x.ex};
    add(var1(tr.hits[0],flip(m[tr.hits[0]])));add(var1(tr.hits[tr.hits.length-1],flip(m[tr.hits[tr.hits.length-1]])));add(var1(tr.hits[tr.hits.length-1],null));add(var1(tr.hits[0],null));
    hgPick(hgBmAll(R,C,r0),20).forEach(s=>{if(tp.length<2)add(s)});
    const sl=hgPick([tr.ex,tp[0],tp[1]],3),tgt={};sl.forEach((s,i)=>tgt[s]={e:'ABC'[i],n:'ABC'[i],c:HG_BMC[i]});
    const way=tr.dirs.map(d=>hgBmDir(d)).join(', '),wayT=tr.dirs.map(d=>hgBmDir(d,1)).join(', '),L=tgt[tr.ex].n;
    Q={ty:t,R,C,r0,m,tr,tgt,right:tr.ex,opts:sl.map(s=>({l:tgt[s].n,ans:s,c:tgt[s].c})),noShuf:1,q:hgT('Follow the light – which letter does it reach?','వెలుగు వెంట వెళ్ళు – ఏ అక్షరానికి చేరుతుంది?'),
     say:hgT('Follow the light from the torch. It turns at every mirror it touches. Which letter does it reach: A, B or C?','టార్చ్ నుంచి వెలుగు వెంట వెళ్ళు. తగిలిన ప్రతి అద్దం దగ్గర అది తిరుగుతుంది. A, B, C లో ఏ అక్షరానికి చేరుతుంది?'),
     why:hgT('The light goes '+way+' – it touches '+tr.hits.length+' mirrors and reaches '+L+'!','వెలుగు '+wayT+' వెళ్తుంది – '+tr.hits.length+' అద్దాలకు తగిలి '+L+' దగ్గరికి చేరుతుంది!'),dt:hgT('The light reaches ','వెలుగు చేరేది ')+L}}
   else if(t==='fix'){const m=lay(hgRnd(2,3)),tr=hgBmTrace(R,C,r0,m);if(!tr||!tr.hits.length||new Set(tr.hits).size<tr.hits.length)continue;
    const X=hgPick(tr.hits,1)[0],ch=['/','\\','-'],ex=ch.map(v=>{const m2=Object.assign({},m);if(v==='-')delete m2[X];else m2[X]=v;return hgBmTrace(R,C,r0,m2)});
    if(ex.some(x=>!x)||new Set(ex.map(x=>x.ex)).size<3)continue;const pick=hgRnd(0,2),ans=ch[pick],T=ex[pick],m2=pick===2?Object.assign({},m):Object.assign({},m,{[X]:ans});if(pick===2)delete m2[X];
    const n=tr.hits.indexOf(X),din=tr.dirs[n],dout=T.dirs[n+(pick===2?0:1)];
    Q={ty:t,R,C,r0,m,m2,tr:T,ask:X,goal:T.ex,tgt:{[T.ex]:{e:'⭐',n:'⭐',c:'#FDD835'}},right:ans,opts:[{l:hgBmLab('/'),ans:'/',c:'#FB8C00'},{l:hgBmLab('\\'),ans:'\\',c:'#8E24AA'},{l:hgBmLab('-'),ans:'-',c:'#00ACC1'}],noShuf:1,
     q:hgT('Which mirror goes in the ❓ box so the light reaches the ⭐?','వెలుగు ⭐ కి చేరాలంటే ❓ గడిలో ఏ అద్దం?'),
     say:hgT('The light must reach the star. Which mirror goes in the question box? Or no mirror at all?','వెలుగు నక్షత్రానికి చేరాలి. ప్రశ్న గడిలో ఏ అద్దం పెట్టాలి? లేక అద్దమే వద్దా?'),
     why:pick===2?hgT('The light comes in going '+hgBmDir(din)+' and must keep going '+hgBmDir(din)+' to reach the star – so no mirror there!','వెలుగు '+hgBmDir(din,1)+' వస్తోంది, నక్షత్రానికి చేరాలంటే '+hgBmDir(din,1)+' వెళ్తూనే ఉండాలి – అందుకే అక్కడ అద్దం వద్దు!')
      :hgT('The light comes in going '+hgBmDir(din)+' and must turn '+hgBmDir(dout)+' to reach the star – only this mirror turns it '+hgBmDir(dout)+'.','వెలుగు '+hgBmDir(din,1)+' వస్తోంది, నక్షత్రానికి చేరాలంటే '+hgBmDir(dout,1)+' తిరగాలి – ఈ అద్దం మాత్రమే దాన్ని '+hgBmDir(dout,1)+' తిప్పుతుంది.'),
     dt:hgBmLab(ans)}}
   else{const m=lay(hgRnd(4,5)),tr=hgBmTrace(R,C,r0,m),tot=Object.keys(m).length;if(!tr||tr.hits.length<2||tr.hits.length>=tot||new Set(tr.hits).size<tr.hits.length)continue;
    const h=tr.hits.length,o=tot-h;
    Q={ty:t,R,C,r0,m,tr,tot,tgt:{[tr.ex]:{e:'⭐',n:'⭐',c:'#FDD835'}},right:String(h),opts:hgBmOpts(h,[tot,h+1,h-1]),q:hgT('How many mirrors does the light touch?','వెలుగు ఎన్ని అద్దాలకు తగులుతుంది?'),
     say:hgT('Follow the light to the star. How many mirrors does it touch on the way?','నక్షత్రం వరకు వెలుగు వెంట వెళ్ళు. దారిలో అది ఎన్ని అద్దాలకు తగులుతుంది?'),
     why:hgT('The light touches '+h+' mirrors on its way to the star. The other '+(o===1?'mirror is':o+' mirrors are')+' not on its path, so '+(o===1?'it does':'they do')+' not count!','నక్షత్రానికి వెళ్ళే దారిలో వెలుగు '+h+' అద్దాలకు తగులుతుంది. మిగతా '+(o===1?'ఒక్క అద్దం':o+' అద్దాలు')+' దారిలో లేవు, అందుకే లెక్కలోకి రావు!'),
     dt:h+' '+hgT('mirrors','అద్దాలు')}}}}
 if(!Q){HG.tm=setTimeout(hgBeamQ,50);return}
 if(!Q.noShuf)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,3);HG.items.forEach((it,i)=>{if(Q.opts[i].c)it.c=Q.opts[i].c});
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,bmq:Q,wait:0};document.getElementById('hgQ').textContent='🔦 '+Q.q;
 sayFree(Q.say+(kid?' '+(Q.read||Q.opts.map(o=>o.l).join(', '))+'?':''),LLANG)}
const hgBmCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function hgBmOpts(r,tr){const o=[r];tr.forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});for(let d=1;o.length<3;d++)[r+d,r-d].forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgBeamDraw(c,W,H,M){const q=HG.q;if(!q||!q.bmq)return;const Q=q.bmq,y0=H*.14,bh=H*.5,done=!!q.done,R=Q.R,C=Q.C;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const cs=Math.min(W*.9/(C+2),bh*.9/(R+2)),gx=W/2-cs*C/2,gy=y0+bh*.46-cs*R/2,P=(r,cc)=>[gx+(cc+.5)*cs,gy+(r+.5)*cs];
 /* boxes */
 for(let i=0;i<R;i++)for(let j=0;j<C;j++){c.fillStyle=(i+j)%2?'#1F2B3D':'#243349';c.fillRect(gx+j*cs,gy+i*cs,cs,cs)}
 c.strokeStyle='#ffffff33';c.lineWidth=1;for(let i=0;i<=R;i++){c.beginPath();c.moveTo(gx,gy+i*cs);c.lineTo(gx+C*cs,gy+i*cs);c.stroke()}for(let j=0;j<=C;j++){c.beginPath();c.moveTo(gx+j*cs,gy);c.lineTo(gx+j*cs,gy+R*cs);c.stroke()}
 /* the light: before the answer only the first stretch (to the first mirror for Ditya, one box for Yuvaan); after it, the whole path */
 const tr=Q.tr,pts=[P(Q.r0,-1).map((v,i)=>i?v:v+cs*.18)];let upto;
 if(done)upto=tr.path.length;else if(Q.kid){const k=Q.ty==='which'?Q.ask:Object.keys(Q.m)[0];upto=tr.path.findIndex(p=>p[0]+','+p[1]===k)+1}else upto=1;
 tr.path.slice(0,upto).forEach(p=>pts.push(P(p[0],p[1])));if(done)pts.push(P(tr.end[0],tr.end[1]));
 c.lineCap='round';c.lineJoin='round';[[cs*.22,'#FFF59D44'],[cs*.08,'#FFEB3B']].forEach(([lw,col])=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()});
 if(!done&&pts.length>1){const a=pts[pts.length-1],b=pts[pts.length-2],an=Math.atan2(a[1]-b[1],a[0]-b[0]);if(!(Q.kid)){c.fillStyle='#FFEB3B';c.beginPath();c.moveTo(a[0]+Math.cos(an)*cs*.2,a[1]+Math.sin(an)*cs*.2);c.lineTo(a[0]+Math.cos(an+2.4)*cs*.2,a[1]+Math.sin(an+2.4)*cs*.2);c.lineTo(a[0]+Math.cos(an-2.4)*cs*.2,a[1]+Math.sin(an-2.4)*cs*.2);c.fill()}}
 /* mirrors */
 const mm=done&&Q.m2?Q.m2:Q.m;
 for(const k in mm){if(!done&&k===Q.ask)continue;const[r,cc]=k.split(',').map(Number),[x,y]=P(r,cc),d=cs*.36,s=mm[k]==='/'?-1:1;
  c.strokeStyle='#E1F5FE';c.lineWidth=cs*.12;c.lineCap='round';c.beginPath();c.moveTo(x-d,y-s*d);c.lineTo(x+d,y+s*d);c.stroke();c.strokeStyle='#4FC3F7';c.lineWidth=cs*.04;c.beginPath();c.moveTo(x-d*.8,y-s*d*.8);c.lineTo(x+d*.8,y+s*d*.8);c.stroke()}
 if(Q.ask&&!done){const[r,cc]=Q.ask.split(',').map(Number),[x,y]=P(r,cc);c.strokeStyle='#FFD54F';c.lineWidth=Math.max(2,cs*.06);c.setLineDash([cs*.1,cs*.07]);c.strokeRect(x-cs*.42,y-cs*.42,cs*.84,cs*.84);c.setLineDash([]);
  if(Q.ty==='fix'){c.fillStyle='#fff';c.font=`900 ${Math.round(cs*.5)}px system-ui,"Noto Color Emoji"`;c.fillText('❓',x,y)}}
 if(Q.ty==='count'&&done)tr.hits.forEach((k,i)=>{const[r,cc]=k.split(',').map(Number),[x,y]=P(r,cc);c.fillStyle='#FFD54F';c.beginPath();c.arc(x+cs*.3,y-cs*.3,cs*.17,0,7);c.fill();c.fillStyle='#1F2A44';c.font=`900 ${Math.round(cs*.24)}px system-ui`;c.fillText(String(i+1),x+cs*.3,y-cs*.3)});
 /* torch (drawn, shining to the right): grey body, metal head, bright lens with rays */
 {const[x,y]=P(Q.r0,-1);c.fillStyle='#78909C';hgRR(c,x-cs*.44,y-cs*.11,cs*.4,cs*.22,cs*.05);c.fill();c.fillStyle='#E53935';c.fillRect(x-cs*.28,y-cs*.15,cs*.1,cs*.05);
  c.fillStyle='#B0BEC5';c.beginPath();c.moveTo(x-cs*.05,y-cs*.12);c.lineTo(x+cs*.14,y-cs*.2);c.lineTo(x+cs*.14,y+cs*.2);c.lineTo(x-cs*.05,y+cs*.12);c.closePath();c.fill();
  c.fillStyle='#FFF59D';c.beginPath();c.ellipse(x+cs*.15,y,cs*.05,cs*.19,0,0,7);c.fill();
  c.strokeStyle='#FFEB3B';c.lineWidth=Math.max(2,cs*.035);c.lineCap='round';[-.5,0,.5].forEach(a=>{c.beginPath();c.moveTo(x+cs*.24,y+Math.sin(a)*cs*.18);c.lineTo(x+cs*.24+Math.cos(a)*cs*.12,y+Math.sin(a)*cs*.18+Math.sin(a)*cs*.12);c.stroke()})}
 /* targets */
 for(const s in Q.tgt){const T=Q.tgt[s],[r,cc]=hgBmSlot(s,R,C),[x,y]=P(r,cc),lit=done&&s===tr.ex,goal=Q.goal===s;
  if(lit){c.fillStyle='#FFF59D55';c.beginPath();c.arc(x,y,cs*.5,0,7);c.fill()}
  c.strokeStyle=T.c;c.lineWidth=Math.max(3,cs*.08);c.beginPath();c.arc(x,y,cs*.38,0,7);c.stroke();if(goal&&!done&&Q.kid){c.setLineDash([cs*.08,cs*.06]);c.strokeStyle='#FFD54F';c.beginPath();c.arc(x,y,cs*.47,0,7);c.stroke();c.setLineDash([])}
  if(/^[ABC]$/.test(T.e)){c.fillStyle=T.c;c.beginPath();c.arc(x,y,cs*.32,0,7);c.fill();c.fillStyle='#fff';c.font=`900 ${Math.round(cs*.42)}px system-ui`;c.fillText(T.e,x,y+cs*.02)}
  else{c.fillStyle='#fff';c.font=`900 ${Math.round(cs*.5)}px system-ui,"Noto Color Emoji"`;c.fillText(T.e,x,y+cs*.02)}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='who'?hgT('👀 The mirror turns the light','👀 అద్దం వెలుగును తిప్పుతుంది'):Q.ty==='which'?hgT('👀 Which way should the mirror lean?','👀 అద్దం ఏ వైపు వాలాలి?')
  :Q.ty==='path'?hgT('🤔 It turns at every mirror it touches','🤔 తగిలిన ప్రతి అద్దం దగ్గర తిరుగుతుంది'):Q.ty==='fix'?hgT('🤔 Try each choice in your head','🤔 ప్రతి జవాబును మనసులో ప్రయత్నించు'):hgT('🤔 Count only the mirrors on its path','🤔 దారిలో ఉన్న అద్దాలే లెక్కపెట్టు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.045:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
