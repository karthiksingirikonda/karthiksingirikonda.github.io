/* 🏠 Home Game "map" – loaded on demand by home.js (needs home/hg.js first). */
/* 🗺️ Map Walk: a town map grid (north at the top) · Ditya: which way to the place next to her (up / down / left / right) · Yuvaan: follow compass steps, name the direction (incl. NE / SW), or count the steps */
const HG_PL=[['🏫','school','బడి'],['🏥','hospital','ఆసుపత్రి'],['🛕','temple','గుడి'],['🏪','shop','దుకాణం'],['🌳','park','పార్కు'],['🏦','bank','బ్యాంకు'],['🚉','station','స్టేషన్'],['🍦','ice-cream cart','ఐస్‌క్రీమ్ బండి'],['🏠','house','ఇల్లు'],['📮','post box','పోస్ట్ డబ్బా']];
const HG_KD={up:[-1,0,'⬆️','Up','పైకి'],down:[1,0,'⬇️','Down','కిందికి'],left:[0,-1,'⬅️','Left','ఎడమకు'],right:[0,1,'➡️','Right','కుడికి']};
const HG_CD={N:['North','ఉత్తరం'],S:['South','దక్షిణం'],E:['East','తూర్పు'],W:['West','పడమర'],NE:['North-East','ఈశాన్యం'],NW:['North-West','వాయువ్యం'],SE:['South-East','ఆగ్నేయం'],SW:['South-West','నైరుతి']};
function hgMapQ(){if(!HG)return;const kid=HG.kid,now=performance.now(),n=kid?3:5;let right,opts,q,why,me,pl=[],lab;
 const all=[];for(let r=0;r<n;r++)for(let c=0;c<n;c++)all.push([r,c]);const pn=p=>hgT('the '+p[1],p[2]);
 if(kid){me=[1,1];const d=hgPick(Object.keys(HG_KD),1)[0],D=HG_KD[d],ps=hgPick(HG_PL,3),free=hgPick(all.filter(([r,c])=>!(r===1&&c===1)&&!(r===1+D[0]&&c===1+D[1])&&(Math.abs(r-1)+Math.abs(c-1))>1),2);
  pl=[{r:1+D[0],c:1+D[1],p:ps[0],t:1},{r:free[0][0],c:free[0][1],p:ps[1]},{r:free[1][0],c:free[1][1],p:ps[2]}];right=d;opts=hgPick([d].concat(hgPick(Object.keys(HG_KD).filter(k=>k!==d),2)),3);
  q=hgT('Which way to the '+ps[0][1]+' '+ps[0][0]+'?',ps[0][2]+' '+ps[0][0]+' కి ఏ వైపు?');why=hgT('Yes! Go '+D[3].toLowerCase()+' to reach the '+ps[0][1]+'.','అవును! '+ps[0][2]+' కి '+D[4]+' వెళ్ళు.');lab=o=>HG_KD[o][2]+' '+hgT(HG_KD[o][3],HG_KD[o][4])}
 else{me=hgPick(all,1)[0];const ps=hgPick(HG_PL,4),t=Math.random(),cells=hgPick(all.filter(([r,c])=>r!==me[0]||c!==me[1]),40);let tg;
  if(t<.35)tg=cells.find(([r,c])=>r!==me[0]&&c!==me[1]);else if(t<.7)tg=cells.find(([r,c])=>Math.random()<.5?(r===me[0]||c===me[1]):(Math.abs(r-me[0])===Math.abs(c-me[1])))||cells[0];else tg=cells.find(([r,c])=>Math.abs(r-me[0])+Math.abs(c-me[1])>=3)||cells[0];
  const rest=cells.filter(([r,c])=>r!==tg[0]||c!==tg[1]).slice(0,3);pl=[{r:tg[0],c:tg[1],p:ps[0],t:1}].concat(rest.map((x,i)=>({r:x[0],c:x[1],p:ps[i+1]})));
  const dr=tg[0]-me[0],dc=tg[1]-me[1],ns=dr<0?'N':'S',ew=dc>0?'E':'W';
  if(t<.35){const a=Math.abs(dc),b=Math.abs(dr),first=Math.random()<.5,s1=first?[a,ew]:[b,ns],s2=first?[b,ns]:[a,ew],st=(x)=>x[0]+' '+hgT(x[0]>1?'steps':'step','అడుగు'+(x[0]>1?'లు':''))+' '+hgT(HG_CD[x[1]][0],HG_CD[x[1]][1]);
   q=hgT('Walk ','నడువు: ')+st(s1)+hgT(', then ',', తర్వాత ')+st(s2)+hgT('. Where are you?','. ఎక్కడ ఉన్నావు?');right=ps[0][0];opts=hgPick(ps.map(p=>p[0]),4);why=hgT('Yes! You reach the '+ps[0][1]+'.','అవును! నువ్వు '+ps[0][2]+' చేరుకున్నావు.');lab=o=>o}
  else if(t<.7){const d=(dr&&dc)?ns+ew:(dr?ns:ew);right=d;const s=new Set([d]);const opp={N:'S',S:'N',E:'W',W:'E',NE:'SW',SW:'NE',NW:'SE',SE:'NW'};s.add(opp[d]);
   for(const k of hgPick(Object.keys(HG_CD),8))if(s.size<4)s.add(k);opts=hgPick([...s],4);q=hgT('Which way is the '+ps[0][1]+' '+ps[0][0]+' from you?',ps[0][2]+' '+ps[0][0]+' నీకు ఏ దిక్కులో ఉంది?');
   why=hgT('Yes! It is '+HG_CD[d][0]+(d.length>1?' – part North or South, part East or West.':' – North is at the top of the map.'),'అవును! అది '+HG_CD[d][1]+' దిక్కులో ఉంది.');lab=o=>hgT(HG_CD[o][0],HG_CD[o][1])}
  else{const r=Math.abs(dr)+Math.abs(dc);right=String(r);const s=new Set([right]);for(const v of [r+1,r-1,r+2,Math.max(Math.abs(dr),Math.abs(dc)),r-2])if(s.size<4&&v>0)s.add(String(v));opts=hgPick([...s],4);
   q=hgT('Steps to the '+ps[0][1]+' '+ps[0][0]+'? (no slanting steps)',ps[0][2]+' '+ps[0][0]+' కి ఎన్ని అడుగులు? (వాలుగా కాదు)');
   why=hgT(Math.abs(dc)+' across + '+Math.abs(dr)+' up or down = '+r+' steps.',Math.abs(dc)+' అడ్డంగా + '+Math.abs(dr)+' పైకి/కిందికి = '+r+' అడుగులు.');lab=o=>o}}
 const k=opts.length,wd=.9/k-.03;HG.items=opts.map((o,i)=>({x:.05+(i+.5)*.9/k,y:.84,w:wd,h:.12,c:HG_COL[(i+3)%8],l:lab(o),born:now,life:1e9,ans:o}));
 HG.q={right,why,n,me,pl,wait:0};document.getElementById('hgQ').textContent='🗺️ '+(kid?q:hgT('Map Walk','మ్యాప్ నడక'));HG.q.txt=kid?null:q;sayFree(q,LLANG)}
function hgMapDraw(c,W,H,M){const q=HG.q;if(!q||!q.pl)return;c.textAlign='center';c.textBaseline='middle';let top=H*.13;
 if(q.txt){let fs=M*.05,L;for(let k=0;k<6;k++){c.font=`900 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`;L=hgWrapText(c,q.txt,W*.9);if(L.length<=2)break;fs*=.9}
  c.fillStyle='#fff';L.forEach((s,i)=>c.fillText(s,W/2,top+fs*.7+i*fs*1.25));top+=fs*1.25*L.length+fs*.4}
 const S=Math.min(W*.86,H*.72-top-M*.05),cs=S/q.n,x0=(W-S)/2,y0=top+M*.05;
 if(!HG.kid){c.font=`900 ${Math.round(M*.035)}px system-ui,"Noto Sans Telugu"`;c.fillStyle='#FFD54F';c.fillText('▲ '+hgT('N','ఉ'),x0+S-M*.04,y0-M*.022)}
 for(let r=0;r<q.n;r++)for(let k=0;k<q.n;k++){c.fillStyle=(r+k)%2?'#2E7D3255':'#43A04755';hgRR(c,x0+k*cs+2,y0+r*cs+2,cs-4,cs-4,cs*.12);c.fill()}
 const at=(r,k)=>[x0+(k+.5)*cs,y0+(r+.5)*cs];c.font=`${Math.round(cs*.58)}px system-ui,"Noto Color Emoji"`;
 for(const p of q.pl){const[x,y]=at(p.r,p.c);if(p.t&&q.done){c.lineWidth=M*.01;c.strokeStyle='#FFD54F';c.beginPath();c.arc(x,y,cs*.44,0,7);c.stroke()}c.fillStyle='#fff';c.fillText(p.p[0],x,y)}
 const[mx,my]=at(q.me[0],q.me[1]);c.fillStyle='#1E88E5AA';c.beginPath();c.arc(mx,my,cs*.42,0,7);c.fill();c.fillStyle='#fff';c.fillText('🧒',mx,my)}
