/* 🏠 Home Game "chart" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔢 Number Chart: the numbers sit in rows of 10 – one step right is 1 more, one row down is 10 more. Stomp the answer.
   Ditya (a chart of 1 to 20): which number is hiding? (traps: the number next to it, the number above or below it), and which number is
   under this one? (traps: the number next to it, and the same two digits the other way round). The choices are read out.
   Yuvaan (pieces cut from the 1 to 100 chart): what is the number at the "?" on this piece? (trap: mixing up rows and steps), what is on
   the corner? (down and right together is +11, down and left is +9 – traps: only one of the two moves), and which piece really comes
   from the chart? (traps: the row below just counting on, rows and columns swapped, and a piece that runs off the end of a row).
   Before the answer the empty places are blank and the hidden one shows "?"; after it every number appears and the right one glows. */
const HG_CHL=['A','B','C'];
const hgChRC=n=>[Math.floor((n-1)/10),(n-1)%10];          // row, column on the 1–100 chart
const hgChN=(r,c)=>r*10+c+1;
const hgChOk=n=>n>=1&&n<=100;
/* "2 rows down" / "1 step left" – spoken words for a move */
const hgChRows=(d)=>hgT((Math.abs(d)===1?'1 row ':Math.abs(d)+' rows ')+(d>0?'down':'up'),Math.abs(d)+' వరుస'+(Math.abs(d)===1?' ':'లు ')+(d>0?'కిందికి':'పైకి'));
const hgChCols=(d)=>hgT((Math.abs(d)===1?'1 step ':Math.abs(d)+' steps ')+(d>0?'right':'left'),Math.abs(d)+' అడుగు'+(Math.abs(d)===1?' ':'లు ')+(d>0?'కుడికి':'ఎడమకి'));
const hgChSg=v=>(v>0?'+ ':'− ')+Math.abs(v);
function hgChOpts(ans,tr){const o=[ans];tr.forEach(t=>{if(o.length<3&&hgChOk(t)&&o.indexOf(t)<0)o.push(t)});return o.length===3?o:null}
function hgChartQ(){if(!HG)return;const kid=HG.kid,rr=Math.random();let Q=null;
 for(let tries=0;tries<400&&!Q;tries++){
  if(kid&&rr<.5){/* which number is hiding? (chart 1–20) */
   const t=hgRnd(2,19),[r,c]=hgChRC(t),nb=c>0?t-1:t+1,ud=r===0?t+10:t-10,nx=c>0?t+1:t-1;
   if(nx<1||nx>20)continue;
   const opts=hgChOpts(t,hgPick([nx,ud],2));if(!opts)continue;
   const hid=hgPick([...Array(20).keys()].map(i=>i+1).filter(n=>n!==t&&n!==nb&&n!==nx&&n!==ud&&Math.abs(n-t)>1),2);
   const how=c>0?hgT('After '+nb+' comes '+t+'.',nb+' తర్వాత '+t+' వస్తుంది.'):hgT('Just before '+nb+' comes '+t+'.',nb+' కి ముందు '+t+' వస్తుంది.');
   const tr=opts.filter(o=>o!==t).map(o=>o===ud?(r===0?hgT(o+' is the number under it.',o+' దాని కింద ఉండే సంఖ్య.'):hgT(o+' is the number above it.',o+' దాని పైన ఉండే సంఖ్య.')):hgT(o+' is next to it.',o+' దాని పక్కన ఉంటుంది.'));
   Q={ty:'gap',top:20,t,hid,nb,right:String(t),opts,
    q:hgT('Which number is hiding?','ఏ సంఖ్య దాక్కుంది?'),
    say:hgT('Look at the numbers next to the question mark. Which number is hiding?','ప్రశ్న గుర్తు పక్కన ఉన్న సంఖ్యలు చూడు. ఏ సంఖ్య దాక్కుంది?'),
    why:how+' '+tr.join(' '),
    dt:hgT(t+' was hiding',t+' దాక్కుంది')}}
  else if(kid){/* which number is under this one? */
   const x=hgRnd(2,9),t=x+10,sw=x*10+1;
   const opts=hgPick([t,x+1,sw],3);
   Q={ty:'down',top:20,t,x,right:String(t),opts,noShuf:1,
    q:hgT('Which number is under '+x+'?',x+' కింద ఏ సంఖ్య ఉంది?'),
    say:hgT('In the chart, the number under another is 10 more. Which number is under '+x+'?','చార్ట్‌లో ఒక సంఖ్య కింద ఉండే సంఖ్య 10 ఎక్కువ. '+x+' కింద ఏ సంఖ్య ఉంది?'),
    why:hgT('The number under '+x+' is 10 more: '+x+' and 10 make '+t+'. '+(x+1)+' is next to '+x+'. '+sw+' has the 1 and the '+x+' the other way round.',
     x+' కింద ఉండే సంఖ్య 10 ఎక్కువ: '+x+' కి 10 కలిపితే '+t+'. '+(x+1)+' అయితే '+x+' పక్కన ఉంటుంది. '+sw+' లో 1, '+x+' తిరగబడ్డాయి.'),
    dt:hgT(t+' is under '+x,x+' కింద '+t)}}
  else if(rr<.36){/* a piece of the chart: what is at the "?" */
   const a=hgRnd(1,100),[r,c]=hgChRC(a),dr=hgRnd(-2,2),dc=hgRnd(-2,2);if(Math.abs(dr)+Math.abs(dc)<2||!dr||!dc&&Math.abs(dr)<2)continue;
   const r2=r+dr,c2=c+dc;if(r2<0||r2>9||c2<0||c2>9)continue;const ans=hgChN(r2,c2);
   const vf=Math.random()<.5,cells=[[r,c]];let rc=r,cc=c;   // the path: rows first or steps first
   const stepR=()=>{while(rc!==r2){rc+=Math.sign(dr);cells.push([rc,cc])}},stepC=()=>{while(cc!==c2){cc+=Math.sign(dc);cells.push([rc,cc])}};if(vf){stepR();stepC()}else{stepC();stepR()}
   const ex=[];cells.forEach(([y,x])=>[[1,0],[-1,0],[0,1],[0,-1]].forEach(([u,v])=>{const y2=y+u,x2=x+v;if(y2>=0&&y2<=9&&x2>=0&&x2<=9&&!cells.concat(ex).some(p=>p[0]===y2&&p[1]===x2))ex.push([y2,x2])}));
   const more=hgPick(ex,hgRnd(0,2));
   const sw=a+dc*10+dr,tr=[sw].concat(hgPick([ans+1,ans-1,ans+10,ans-10,a+dr+dc].filter(v=>v!==sw),5));const opts=hgChOpts(ans,tr);if(!opts||sw===ans||opts.indexOf(sw)<0)continue;
   const mid=vf?a+dr*10:a+dc;
   const p1=vf?hgChRows(dr)+' ('+hgChSg(dr*10)+')':hgChCols(dc)+' ('+hgChSg(dc)+')',p2=vf?hgChCols(dc)+' ('+hgChSg(dc)+')':hgChRows(dr)+' ('+hgChSg(dr*10)+')';
   const why=dc?hgT('From '+a+': '+p1+' is '+mid+', then '+p2+' is '+ans+'. '+sw+' mixes up rows and steps.',a+' నుంచి: '+p1+' అంటే '+mid+', తర్వాత '+p2+' అంటే '+ans+'. '+sw+' లో వరుసలూ అడుగులూ తారుమారయ్యాయి.')
    :hgT('From '+a+': '+hgChRows(dr)+' is '+hgChSg(dr*10)+', so '+ans+'. '+sw+' counts steps, not rows.',a+' నుంచి: '+hgChRows(dr)+' అంటే '+hgChSg(dr*10)+', అందుకే '+ans+'. '+sw+' అడుగులు లెక్కపెట్టింది, వరుసలు కాదు.');
   Q={ty:'piece',a,ans,cells:cells.concat(more),tg:[r2,c2],right:String(ans),opts,
    q:hgT('A piece of the 100 chart: what is at the ?','100 చార్ట్ ముక్క: ? దగ్గర ఏ సంఖ్య?'),
    say:hgT('This piece is cut from the 1 to 100 chart. One step right is 1 more, one row down is 10 more. What number is at the question mark?','ఈ ముక్క 1 నుంచి 100 చార్ట్ నుంచి కత్తిరించింది. కుడికి ఒక అడుగు అంటే 1 ఎక్కువ, కిందికి ఒక వరుస అంటే 10 ఎక్కువ. ప్రశ్న గుర్తు దగ్గర ఏ సంఖ్య ఉంది?'),
    why,dt:hgT('? = '+ans,'? = '+ans)}}
  else if(rr<.7){/* the corner: down-right +11, down-left +9 … */
   const a=hgRnd(1,100),[r,c]=hgChRC(a),k=Math.random()<.75?1:2,dr=(Math.random()<.6?1:-1)*k,dc=(Math.random()<.5?1:-1)*k;
   const r2=r+dr,c2=c+dc;if(r2<0||r2>9||c2<0||c2>9)continue;const ans=hgChN(r2,c2),jump=dr*10+dc;
   const tr=hgPick([a+dr*10,a+dc,a+dr*10-dc],3);const opts=hgChOpts(ans,tr);if(!opts)continue;
   const cells=[];for(let y=Math.min(r,r2);y<=Math.max(r,r2);y++)for(let x=Math.min(c,c2);x<=Math.max(c,c2);x++)cells.push([y,x]);
   const trw=opts.filter(o=>o!==ans).map(o=>o===a+dr*10?hgT(o+' only goes '+(dr>0?'down':'up')+'.',o+' '+(dr>0?'కిందికి':'పైకి')+' మాత్రమే వెళ్ళింది.'):o===a+dc?hgT(o+' only goes '+(dc>0?'right':'left')+'.',o+' '+(dc>0?'కుడికి':'ఎడమకి')+' మాత్రమే వెళ్ళింది.'):hgT(o+' goes the wrong way across.',o+' పక్కకి తప్పు వైపు వెళ్ళింది.'));
   Q={ty:'diag',a,ans,cells,tg:[r2,c2],k,right:String(ans),opts,
    q:hgT('Corner to corner: what is at the ?','మూల నుంచి మూలకి: ? దగ్గర ఏ సంఖ్య?'),
    say:hgT('This piece is cut from the 1 to 100 chart. The question mark is on the other corner from '+a+'. What number is it?','ఈ ముక్క 1 నుంచి 100 చార్ట్ నుంచి కత్తిరించింది. ప్రశ్న గుర్తు '+a+' కి ఎదురు మూలలో ఉంది. అది ఏ సంఖ్య?'),
    why:hgT(hgChRows(dr)+' is '+hgChSg(dr*10)+' and '+hgChCols(dc)+' is '+hgChSg(dc)+'. Together '+hgChSg(jump)+': '+a+' '+hgChSg(jump)+' = '+ans+'. '+trw.join(' '),
     hgChRows(dr)+' అంటే '+hgChSg(dr*10)+', '+hgChCols(dc)+' అంటే '+hgChSg(dc)+'. రెండూ కలిపి '+hgChSg(jump)+': '+a+' '+hgChSg(jump)+' = '+ans+'. '+trw.join(' ')),
    dt:hgT('? = '+ans,'? = '+ans)}}
  else{/* which piece is really from the chart? */
   const good=()=>{let b;do b=hgRnd(1,89);while(b%10===0);return b};
   const mk={ok:b=>[b,b+1,b+10,b+11],row:b=>[b,b+1,b+2,b+3],flip:b=>[b,b+10,b+1,b+11],edge:b=>[b,b+1,b+10,b+11],odd:b=>[b,b+1,b+10,b+12]};
   const wt=hgPick(['row','flip','edge','odd'],2),P=[{ty:'ok',b:good()}].concat(wt.map(t=>({ty:t,b:t==='edge'?hgRnd(1,8)*10:good()})));
   P.forEach(p=>p.v=mk[p.ty](p.b));if(P.some(p=>p.v.some(v=>!hgChOk(v))))continue;
   if(new Set(P.map(p=>Math.floor(p.b/10))).size<3)continue;   // three different decades – no look-alike pieces
   const O=hgPick(P,3),w=O.findIndex(p=>p.ty==='ok');
   const tell=(p,i)=>{const X=HG_CHL[i],b=p.b;return p.ty==='row'?hgT(X+' puts '+(b+2)+' under '+b+', but under is always 10 more.',X+' లో '+b+' కింద '+(b+2)+' ఉంది, కానీ కింద ఉండేది ఎప్పుడూ 10 ఎక్కువ.')
    :p.ty==='flip'?hgT(X+' puts '+(b+10)+' next to '+b+', but next to is 1 more – 10 more is under.',X+' లో '+b+' పక్కన '+(b+10)+' ఉంది, కానీ పక్కన ఉండేది 1 ఎక్కువ – 10 ఎక్కువ కింద ఉంటుంది.')
    :p.ty==='edge'?hgT(X+': '+b+' is at the end of a row, so '+(b+1)+' is not next to it – '+(b+1)+' starts the next row.',X+': '+b+' వరుస చివర ఉంది, అందుకే '+(b+1)+' దాని పక్కన ఉండదు – '+(b+1)+' తర్వాతి వరుసలో మొదలవుతుంది.')
    :hgT(X+': under '+(b+1)+' must be '+(b+11)+', not '+(b+12)+'.',X+': '+(b+1)+' కింద '+(b+11)+' ఉండాలి, '+(b+12)+' కాదు.')};
   const ok=O[w].b;
   Q={ty:'which',O,w,right:'o'+w,opts:O.map((p,i)=>({l:HG_CHL[i],ans:'o'+i})),
    q:hgT('Which piece is from the 100 chart?','ఏ ముక్క 100 చార్ట్‌ది?'),
    say:hgT('Only one of these pieces is really cut from the 1 to 100 chart. Which one?','ఈ ముక్కల్లో ఒక్కటే నిజంగా 1 నుంచి 100 చార్ట్ నుంచి కత్తిరించింది. ఏది?'),
    why:hgT('Piece '+HG_CHL[w]+': '+(ok+1)+' is next to '+ok+' and '+(ok+10)+' is under it – it fits. ',HG_CHL[w]+' ముక్క: '+ok+' పక్కన '+(ok+1)+', కింద '+(ok+10)+' – సరిపోయింది. ')+O.map((p,i)=>i===w?'':tell(p,i)).filter(Boolean).join(' '),
    dt:hgT('Piece '+HG_CHL[w]+' fits the chart',HG_CHL[w]+' ముక్క చార్ట్‌లో సరిపోతుంది')}}}
 if(!Q){HG.tm=setTimeout(hgChartQ,50);return}
 if(!Q.opts[0].l)Q.opts=Q.opts.map(v=>({l:String(v),ans:String(v)}));
 if(!Q.noShuf&&Q.ty!=='which')Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,1);
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,chq:Q,wait:0};document.getElementById('hgQ').textContent='🔢 '+Q.q;
 Q.read=Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':'');sayFree(Q.read,LLANG)}
function hgChartDraw(c,W,H,M){const q=HG.q;if(!q||!q.chq)return;const Q=q.chq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff10';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(String(t),x,y)};
 const cap=(t,y)=>{c.fillStyle='#B3E5FC';hgLines(c,t,W/2,y,W*.84,Math.min(bh*.055,M*.042),2)};
 /* one square of the chart: v = number shown ('' = blank, '?' = hidden) */
 const cell=(x,y,s,v,o)=>{o=o||{};c.fillStyle=o.glow?'#FFF59D':o.q?'#FFE0B2':v===''?'#ECEFF1':'#FFFDF6';c.fillRect(x,y,s,s);
  c.lineWidth=o.glow?Math.max(3,s*.09):Math.max(1,s*.035);c.strokeStyle=o.glow?'#FFB300':'#78909C';c.strokeRect(x,y,s,s);
  if(v!=='')txt(v,x+s/2,y+s*.53,s*(String(v).length>2?.42:.52),s*.86,o.q?'#E65100':o.a?'#1565C0':'#1F2A44',900)};
 if(Q.top){/* Ditya: the chart 1–20, two rows of 10 */
  const s=Math.min(W*.88/10,bh*.24),x0=W/2-5*s,yy=y0+bh*.18;
  for(let n=1;n<=20;n++){const[r,cc]=hgChRC(n),x=x0+cc*s,y=yy+r*s*1.15;
   let v=n,o={};if(Q.ty==='gap'){if(n===Q.t){v=done?n:'?';o={q:!done,glow:done}}else if(Q.hid.indexOf(n)>=0)v=done?n:''}
   else{if(n===Q.t){v=done?n:'?';o={q:!done,glow:done}}else if(n>10&&n!==Q.t)v=done?n:'';if(n===Q.x)o={a:1}}
   cell(x,y,s,v,o)}
  if(Q.ty==='down'&&!done){const[r,cc]=hgChRC(Q.x),x=x0+cc*s+s/2,y=yy+s,s2=s*.28;c.fillStyle='#FFD54F';c.beginPath();c.moveTo(x,y+s*.1+s2);c.lineTo(x-s2*.8,y+s*.1);c.lineTo(x+s2*.8,y+s*.1);c.closePath();c.fill()}
  cap(hgT('Rows of 10: → 1 more · ↓ 10 more','10 చొప్పున వరుసలు: → 1 ఎక్కువ · ↓ 10 ఎక్కువ'),y0+bh*.7)}
 else if(Q.ty==='which'){/* three 2×2 pieces */
  const s=Math.min(W*.86/8.2,bh*.2),gap=s*.8,tw=3*2*s+2*gap,yy=y0+bh*.2;
  Q.O.forEach((p,i)=>{const x=W/2-tw/2+i*(2*s+gap),gl=done&&i===Q.w,dim=done&&i!==Q.w;c.globalAlpha=dim?.45:1;
   txt(HG_CHL[i],x+s,yy-s*.42,s*.55,s*2,HG_COL[(i+1)%8],900);
   p.v.forEach((v,k)=>cell(x+(k%2)*s,yy+Math.floor(k/2)*s,s,v,{glow:gl}));c.globalAlpha=1});
  cap(hgT('→ 1 more · ↓ 10 more · a row ends at 10, 20, 30…','→ 1 ఎక్కువ · ↓ 10 ఎక్కువ · వరుస 10, 20, 30… దగ్గర ముగుస్తుంది'),y0+bh*.72)}
 else{/* Yuvaan: a piece of the 1–100 chart */
  const rs=Q.cells.map(p=>p[0]),cs=Q.cells.map(p=>p[1]),r0=Math.min(...rs),c0=Math.min(...cs),nr=Math.max(...rs)-r0+1,nc=Math.max(...cs)-c0+1;
  const s=Math.min(W*.8/Math.max(nc,3),bh*.62/Math.max(nr,3),M*.16),x0=W/2-nc*s/2,yy=y0+bh*.06+(bh*.66-nr*s)/2;
  const[ar,ac]=hgChRC(Q.a);
  Q.cells.forEach(([r,cc])=>{const n=hgChN(r,cc),isT=r===Q.tg[0]&&cc===Q.tg[1],isA=r===ar&&cc===ac;
   cell(x0+(cc-c0)*s,yy+(r-r0)*s,s,isA||done?n:isT?'?':'',{q:isT&&!done,glow:isT&&done,a:isA})});
  cap(hgT('→ 1 more · ↓ 10 more','→ 1 ఎక్కువ · ↓ 10 ఎక్కువ'),y0+bh*.8)}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='gap'?hgT('👀 Look at its neighbours','👀 పక్కన ఉన్నవి చూడు'):Q.ty==='down'?hgT('👀 Under = 10 more','👀 కింద = 10 ఎక్కువ')
  :Q.ty==='piece'?hgT('🤔 Count the rows and the steps','🤔 వరుసలు, అడుగులు లెక్కపెట్టు'):Q.ty==='diag'?hgT('🤔 Down AND across – two moves in one','🤔 కిందికీ, పక్కకీ – ఒకేసారి రెండు కదలికలు'):hgT('🤔 Check every number in each piece','🤔 ప్రతి ముక్కలో ప్రతి సంఖ్య చూడు');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.045:M*.038,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
