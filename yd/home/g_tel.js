/* 🏠 Home Game "tel" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔤 Telugu letters: Ditya sees a picture + its Telugu word and stomps the first letter (shapes are all different) · Yuvaan sees only the picture and must think of its Telugu name (look-alike letters as traps), or finds the next letter in అ ఆ ఇ / క ఖ గ order */
const HG_TW=[['అ','అరటిపండు','🍌','banana'],['ఆ','ఆవు','🐄','cow'],['ఇ','ఇల్లు','🏠','house'],['ఈ','ఈగ','🪰','fly'],['ఉ','ఉడుత','🐿️','squirrel'],['ఎ','ఎలుక','🐭','mouse'],['ఏ','ఏనుగు','🐘','elephant'],['ఒ','ఒంటె','🐫','camel'],['ఓ','ఓడ','🚢','ship'],
 ['క','కప్ప','🐸','frog'],['క','కలం','🖊️','pen'],['గ','గంట','🔔','bell'],['గ','గడియారం','🕐','clock'],['చ','చందమామ','🌙','moon'],['త','తలుపు','🚪','door'],['న','నక్క','🦊','fox'],['ప','పడవ','⛵','boat'],['బ','బంతి','⚽','ball'],['బ','బల్లి','🦎','lizard'],['మ','మంచం','🛏️','bed'],['స','సబ్బు','🧼','soap'],['హ','హంస','🦢','swan']];
const HG_TV='అ ఆ ఇ ఈ ఉ ఊ ఋ ఎ ఏ ఐ ఒ ఓ ఔ'.split(' '),HG_TC='క ఖ గ ఘ ఙ చ ఛ జ ఝ ఞ ట ఠ డ ఢ ణ త థ ద ధ న ప ఫ బ భ మ య ర ల వ శ ష స హ'.split(' ');
const HG_TL={'అ':'ఆ','ఆ':'అ','ఇ':'ఈ','ఈ':'ఇ','ఉ':'ఊ','ఎ':'ఏ','ఏ':'ఎ','ఒ':'ఓ','ఓ':'ఒ','క':'ఖ','గ':'ఘ','చ':'ఛ','త':'థ','న':'వ','ప':'ష','బ':'భ','మ':'య','స':'శ','హ':'ఈ'};
function hgTelQ(){if(!HG)return;const kid=HG.kid,now=performance.now(),firsts=[...new Set(HG_TW.map(w=>w[0]))];let right,opts,q,why,w=null,seq=null;
 if(kid||Math.random()<.6){w=hgPick(HG_TW,1)[0];right=w[0];const s=new Set([right]);
  if(kid){for(const l of hgPick(firsts,firsts.length))if(s.size<3&&l!==HG_TL[right]&&HG_TL[l]!==right)s.add(l);q=hgT('Find the first letter','మొదటి అక్షరం వెతుకు');why=hgT('Yes! '+w[1]+' starts with '+right+'.','అవును! '+w[1]+' '+right+' తో మొదలవుతుంది.')}
  else{if(HG_TL[right])s.add(HG_TL[right]);for(const l of hgPick(firsts,firsts.length))if(s.size<4)s.add(l);q=hgT('Its Telugu name starts with?','దీని తెలుగు పేరు ఏ అక్షరంతో మొదలవుతుంది?');why=hgT('Yes! '+w[1]+' ('+w[3]+') starts with '+right+'.','అవును! '+w[1]+' '+right+' తో మొదలవుతుంది.')}
  opts=hgPick([...s],s.size)}
 else{const L=Math.random()<.45?HG_TV:HG_TC,i=hgRnd(0,L.length-5);seq=L.slice(i,i+3);right=L[i+3];const s=new Set([right,L[i+4]]);if(HG_TL[right])s.add(HG_TL[right]);
  for(const l of hgPick(L,L.length))if(s.size<4&&seq.indexOf(l)<0)s.add(l);opts=hgPick([...s],4);q=hgT('Which letter comes next?','తర్వాత ఏ అక్షరం వస్తుంది?');why=hgT('Yes! '+seq.join(' ')+' '+right+' – that is the order.','అవును! '+seq.join(' ')+' '+right+' – ఇదే వరుస.')}
 const n=opts.length,wd=.9/n-.03;HG.items=opts.map((o,i)=>({x:.05+(i+.5)*.9/n,y:.8,w:wd,h:.15,c:HG_COL[(i+5)%8],l:o,born:now,life:1e9,ans:o}));
 HG.q={right,why,w,seq,wait:0};document.getElementById('hgQ').textContent='🔤 '+q;
 if(w&&kid)sayFree(LLANG==='te'?w[1]+'. మొదటి అక్షరం ఏది?':w[1],'te');else sayFree(q,LLANG)}
function hgTelDraw(c,W,H,M){const q=HG.q;if(!q)return;c.fillStyle='#ffffff14';hgRR(c,W*.04,H*.13,W*.92,H*.52,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const fit=(t,fs,mw,wt)=>{c.font=`${wt||900} ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`;const w=c.measureText(t).width;if(w>mw){fs*=mw/w;c.font=`${wt||900} ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`}return fs};
 if(q.seq){const t=q.seq.join('  ')+'  '+(q.done?q.right:'?');fit(t,M*.14,W*.86);c.fillStyle=q.done?'#FFD54F':'#fff';c.fillText(t,W/2,H*.39);return}
 if(!q.w)return;c.fillStyle='#fff';c.font=`${Math.round(Math.min(M*.2,H*.17))}px system-ui,"Noto Color Emoji"`;c.fillText(q.w[2],W/2,H*.3);
 if(HG.kid||q.done){fit(q.w[1],M*.1,W*.8,800);c.fillStyle=q.done?'#FFD54F':'#fff';c.fillText(q.w[1],W/2,H*.53)}}
