/* 🏠 Home Game "next" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔁 what comes next: a pattern is shown – stomp what comes next (Ditya: picture patterns AB, AAB, ABC · Yuvaan: number patterns, the rule is said after) */
const HG_NXP=['🍎','🍌','🍇','🐶','🐱','🐸','⭐','🌙','🚗','🎈','🌸','⚽'];
function hgNextQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let seq,right,opts,why;
 if(kid){const[a,b,c,x]=hgPick(HG_NXP,4),ty=hgPick(['AB','AAB','ABC','ABB'],1)[0],unit={AB:[a,b],AAB:[a,a,b],ABC:[a,b,c],ABB:[a,b,b]}[ty],len=unit.length*2+hgRnd(0,unit.length-1);
  const full=[];while(full.length<len+1)full.push(...unit);seq=full.slice(0,len);right=full[len];opts=hgPick([right].concat(hgPick([...new Set(unit.concat([x]))].filter(e=>e!==right),2)),3);
  why=hgT('Yes! The pattern goes on.','అవును! వరుస అలాగే కొనసాగుతుంది.')}
 else{const t=Math.random();let st;
  if(t<.25){const a=hgRnd(1,20),k=hgRnd(2,9);seq=[0,1,2,3].map(i=>a+i*k);right=a+4*k;st=k;why=hgT('Add '+k+' each time.','ప్రతిసారి '+k+' కలుపు.')}
  else if(t<.45){const k=hgRnd(3,9),a=hgRnd(5*k,99);seq=[0,1,2,3].map(i=>a-i*k);right=a-4*k;st=k;why=hgT('Take away '+k+' each time.','ప్రతిసారి '+k+' తీసివేయి.')}
  else if(t<.65){const a=hgRnd(1,5);seq=[0,1,2,3].map(i=>a*2**i);right=a*16;st=a*8;why=hgT('Double it each time.','ప్రతిసారి రెట్టింపు చేయి.')}
  else if(t<.85){const a=hgRnd(1,10);seq=[a,a+1,a+3,a+6];right=a+10;st=4;why=hgT('Add 1, then 2, then 3, then 4.','1, తర్వాత 2, తర్వాత 3, తర్వాత 4 కలుపు.')}
  else{const a=hgRnd(2,10),u=hgRnd(3,6),d=hgRnd(1,u-1);seq=[a,a+u,a+u-d,a+2*u-d,a+2*u-2*d];right=a+3*u-2*d;st=u;why=hgT('Add '+u+', take away '+d+', again and again.',u+' కలుపు, '+d+' తీసివేయి – మళ్ళీ మళ్ళీ.')}
  const s=new Set([right]);for(const w of [right+st,right-st,right+1,right-1,right+2,right+10,right-10])if(s.size<4&&w>0&&seq.indexOf(w)<0)s.add(w);
  right=String(right);opts=hgPick([...s].map(String),4);seq=seq.map(String)}
 const n=opts.length;HG.items=opts.map((o,i)=>({x:(i+.5)/n,y:.66+(i%2?.08:-.02),c:HG_COL[(i+3)%8],e:kid?o:null,l:kid?null:o,born:now,life:1e9,ans:o}));
 HG.q={seq,right,why,wait:0};const q=hgT('What comes next?','తర్వాత ఏది వస్తుంది?');document.getElementById('hgQ').textContent='🔁 '+q;sayFree(q,LLANG)}
function hgNextDraw(c,W,H,M){const q=HG.q;if(!q||!q.seq)return;const parts=q.seq.concat([q.done?q.right:'?']),txt=parts.join(HG.kid?' ':', ');
 let fs=M*.11;c.font=`900 ${fs}px system-ui,"Noto Color Emoji"`;const w=c.measureText(txt).width;if(w>W*.9){fs*=W*.9/w;c.font=`900 ${fs}px system-ui,"Noto Color Emoji"`}
 c.fillStyle='#ffffff14';hgRR(c,W*.03,H*.25,W*.94,fs*1.8,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';c.fillStyle=q.done?'#FFD54F':'#fff';c.fillText(txt,W/2,H*.25+fs*.9)}
