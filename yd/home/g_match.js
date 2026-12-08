/* 🏠 Home Game "match" – loaded on demand by home.js (needs home/hg.js first). */
/* 🃏 memory match: cards lie still face-down – jump on two to turn them over and find the pairs (Ditya: same pictures, 6 cards · Yuvaan: a sum and its answer, 12 cards) */
const HG_MP=['🐘','🦁','🐟','🦋','🐢','🐰','🦜','🐮','🐶','🐱'];
function hgNewMatch(){if(!HG)return;const kid=HG.kid,now=performance.now(),cols=kid?3:4,rows=kid?2:3,np=cols*rows/2;let faces=[];
 if(kid)hgPick(HG_MP,np).forEach((e,i)=>{faces.push({k:i,l:e,e:1},{k:i,l:e,e:1})});
 else{const used=new Set();let i=0;while(faces.length<np*2){const a=3+Math.floor(Math.random()*7),b=2+Math.floor(Math.random()*8),p=a*b;if(used.has(p))continue;used.add(p);faces.push({k:i,l:a+'×'+b},{k:i,l:String(p)});i++}}
 faces=hgPick(faces,faces.length);const cw=.92/cols,ch=.6/rows;
 HG.items=faces.map((f,i)=>({x:.04+cw*(i%cols+.5),y:.27+ch*(Math.floor(i/cols)+.5),w:cw-.03,h:ch-.04,card:1,k:f.k,l:f.l,em:f.e,c:HG_COL[(i>>1)%8],born:now,life:1e9}));
 HG.q={open:[],pairs:0,np,wait:0};hgMatchBar();sayFree(kid?hgT('Find the pairs! Jump on two cards.','జతలు వెతుకు! రెండు కార్డుల మీద దూకు.'):hgT('Find each sum and its answer!','ప్రతి లెక్కకు దాని జవాబు వెతుకు!'),LLANG)}
function hgMatchBar(){const q=HG.q,el=document.getElementById('hgQ');if(!el||!q)return;el.textContent='🃏 '+hgT('Pairs','జతలు')+' '+q.pairs+'/'+q.np}
function hgMatchHit(it,now){const q=HG.q;if(!q||q.wait||it.open||it.done)return;it.open=1;it.glow=now;hgBeep(660,.12);q.open.push(it);
 if(q.open.length<2)return;const[a,b]=q.open;q.wait=1;q.open=[];
 if(a.k===b.k){a.done=b.done=1;q.pairs++;HG.score+=2;hgBeep(880,.15);hgBeep(1320,.2);HG.fx.push({x:a.x,y:a.y,t:now,good:true},{x:b.x,y:b.y,t:now,good:true});hgMatchBar();
  if(q.pairs>=q.np){HG.score+=3;sayFree(hgT('All pairs found!','అన్ని జతలు దొరికాయి!'),LLANG);HG.tm=setTimeout(hgNewMatch,1500)}else HG.tm=setTimeout(()=>{if(HG&&HG.q===q)q.wait=0},450)}
 else{hgBeep(200,.3,'square');HG.tm=setTimeout(()=>{if(!HG||HG.q!==q)return;const t=performance.now();a.open=b.open=0;a.born=b.born=t;a.shake=b.shake=t;q.wait=0},HG.kid?1300:900)}}
