/* 🏠 Home Game "opp" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔄 Find the Opposite: Ditya sees a picture word (🐘 big) and stomps the picture of its opposite · Yuvaan sees a harder word and must avoid the look-alike trap (a word that means the SAME) */
const HG_OPK=[['🐘','big','పెద్ద','🐭','small','చిన్న'],['🔥','hot','వేడి','🧊','cold','చల్లని'],['☀️','day','పగలు','🌙','night','రాత్రి'],['😀','happy','సంతోషం','😢','sad','బాధ'],['🐆','fast','వేగం','🐢','slow','నెమ్మది'],
 ['⬆️','up','పైకి','⬇️','down','కిందికి'],['📖','open','తెరిచిన','📕','closed','మూసిన'],['😃','awake','మేలుకొని','😴','asleep','నిద్రలో'],['📢','loud','గట్టిగా','🤫','quiet','నిశ్శబ్దం'],['🦒','tall','పొడవు','🐧','short','పొట్టి']];
const HG_OPY=[['brave','ధైర్యమైన','cowardly','పిరికి','bold','సాహసమైన'],['ancient','ప్రాచీన','modern','ఆధునిక','old','పాత'],['arrive','చేరుకో','depart','బయలుదేరు','reach','చేరు'],['increase','పెంచు','decrease','తగ్గించు','grow','పెరుగు'],
 ['generous','ఉదారమైన','selfish','స్వార్థమైన','kind','దయగల'],['victory','విజయం','defeat','ఓటమి','win','గెలుపు'],['remember','గుర్తుంచుకో','forget','మరచిపో','recall','గుర్తుచేసుకో'],['permanent','శాశ్వత','temporary','తాత్కాలిక','lasting','నిలిచి ఉండే'],
 ['accept','అంగీకరించు','refuse','తిరస్కరించు','agree','ఒప్పుకో'],['difficult','కష్టమైన','easy','సులభమైన','hard','కఠినమైన'],['polite','మర్యాదగల','rude','మొరటు','gentle','సౌమ్యమైన'],['noisy','గోలగా ఉండే','silent','నిశ్శబ్దమైన','loud','బిగ్గరగా'],
 ['borrow','అప్పు తీసుకో','lend','అప్పు ఇవ్వు','take','తీసుకో'],['import','దిగుమతి','export','ఎగుమతి','bring in','లోపలికి తెచ్చు'],['float','తేలు','sink','మునుగు','drift','కొట్టుకుపోవు'],['natural','సహజ','artificial','కృత్రిమ','real','నిజమైన']];
function hgOppQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let right,opts,q,why,w,lab;
 if(kid){const P=hgUnused(HG_OPK,'opk'),flip=Math.random()<.5,A=flip?P.slice(3):P.slice(0,3),B=flip?P.slice(0,3):P.slice(3);w={e:A[0],t:hgT(A[1],A[2])};right=B[0];
  const others=hgPick(HG_OPK.filter(x=>x!==P),2).map(x=>x[Math.random()<.5?0:3]);opts=hgPick([right].concat(others),3);const nm={};HG_OPK.forEach(x=>{nm[x[0]]=hgT(x[1],x[2]);nm[x[3]]=hgT(x[4],x[5])});lab=o=>o+' '+nm[o];
  q=hgT('What is the opposite of '+A[1]+'?',A[2]+' కి వ్యతిరేకం ఏది?');why=hgT('Yes! '+A[1]+' and '+B[1]+' are opposites.','అవును! '+A[2]+', '+B[2]+' – వ్యతిరేకాలు.')}
 else{const P=hgUnused(HG_OPY,'opy');w={t:hgT(P[0],P[1])};right=P[2];const others=hgPick(HG_OPY.filter(x=>x!==P),2).map(x=>x[2]);opts=hgPick([right,P[4]].concat(others),4);const nm={};HG_OPY.forEach(x=>{nm[x[2]]=hgT(x[2],x[3]);nm[x[4]]=hgT(x[4],x[5])});lab=o=>nm[o];
  q=hgT('Opposite of this word?','ఈ పదానికి వ్యతిరేకం?');why=hgT(P[0]+' ↔ '+P[2]+'. "'+P[4]+'" means almost the SAME as '+P[0]+' – not the opposite!',P[1]+' ↔ '+P[3]+'. "'+P[5]+'" అంటే దాదాపు '+P[1]+' లాంటిదే – వ్యతిరేకం కాదు!')}
 const n=opts.length,wd=.9/n-.03;HG.items=opts.map((o,i)=>({x:.05+(i+.5)*.9/n,y:.82,w:wd,h:kid?.15:.13,c:HG_COL[(i+6)%8],l:lab(o),born:now,life:1e9,ans:o}));
 HG.q={right,why,w,wait:0};document.getElementById('hgQ').textContent='🔄 '+q;sayFree(kid?q:q+' '+w.t,LLANG)}
function hgOppDraw(c,W,H,M){const q=HG.q;if(!q||!q.w)return;c.fillStyle='#ffffff14';hgRR(c,W*.04,H*.14,W*.92,H*.52,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const fit=(t,fs,mw)=>{c.font=`900 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`;const w=c.measureText(t).width;if(w>mw){fs*=mw/w;c.font=`900 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`}};
 if(q.w.e){c.font=`${Math.round(Math.min(M*.26,H*.17))}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(q.w.e,W/2,H*.32);fit(q.w.t,M*.1,W*.8);c.fillStyle='#fff';c.fillText(q.w.t,W/2,H*.52);return}
 fit(q.w.t.toUpperCase(),M*.13,W*.84);c.fillStyle='#fff';c.fillText(q.w.t.toUpperCase(),W/2,H*.36);c.font=`800 ${Math.round(M*.045)}px system-ui,"Noto Sans Telugu"`;c.fillStyle='#ffffffaa';c.fillText('↔ ?',W/2,H*.52)}
