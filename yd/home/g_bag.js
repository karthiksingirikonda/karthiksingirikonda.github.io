/* 🏠 Home Game "bag" – loaded on demand by home.js (needs home/hg.js first). */
/* 🛍️ Lucky Bag: a see-through bag of coloured balls – you pick one ball without looking. What can happen? Stomp the answer.
   Ditya: which colour will most likely come (one colour clearly has the most), which colour can never come (it is not in the bag),
   and "will you get red?" – Sure / Maybe / Never (the choices are read out).
   Yuvaan: certain, likely, unlikely or impossible (1 red in 10 is unlikely, NOT impossible), most or least likely when the counts are close,
   and two bags – which gives the better chance? (the bag with MORE red balls can be the worse one, if it has even more of the other colour).
   After the right answer the balls of that colour light up and the counts show under the bag. */
const HG_BGB=[['#E53935','🔴','red','ఎరుపు'],['#1E88E5','🔵','blue','నీలం'],['#43A047','🟢','green','ఆకుపచ్చ'],['#FDD835','🟡','yellow','పసుపు'],['#8E24AA','🟣','purple','ఊదా'],['#FB8C00','🟠','orange','నారింజ']];
const hgBgN=k=>hgT(HG_BGB[k][2],HG_BGB[k][3]),hgBgU=s=>s[0].toUpperCase()+s.slice(1);
/* a bag: counts [[colour,n],…] → the balls in a mixed-up order, each with a small fixed wobble so it looks poured in */
function hgBgBag(cnt){const b=[];cnt.forEach(([k,n])=>{for(let i=0;i<n;i++)b.push({k,jx:(Math.random()-.5)*.22,jy:(Math.random()-.5)*.22})});return{cnt,balls:hgPick(b,b.length),n:b.length}}
const hgBgC=(bag,k)=>(bag.cnt.find(x=>x[0]===k)||[0,0])[1];
/* the counts in words for the "why" (read out, so no emoji): "red 5, blue 4, green 3" */
const hgBgList=bag=>bag.cnt.filter(x=>x[1]).map(([k,n])=>hgBgN(k)+' '+n).join(', ');
const HG_BGW={certain:['💯','Certain','ఖచ్చితం'],likely:['👍','Likely','ఎక్కువ అవకాశం'],unlikely:['🤏','Unlikely','తక్కువ అవకాశం'],impossible:['🚫','Impossible','అసాధ్యం']};
function hgBagQ(){if(!HG)return;const kid=HG.kid;let Q;const cols=hgPick([0,1,2,3,4,5],4),cp=k=>({l:HG_BGB[k][1]+' '+hgBgU(hgBgN(k)),ans:String(k),c:HG_BGB[k][0]});
 if(kid){const r=Math.random();
  if(r<.36){const[a,b,d]=cols,top=hgRnd(4,6),bag=hgBgBag([[a,top],[b,hgRnd(1,Math.min(3,top-2))],[d,hgRnd(1,Math.min(3,top-2))]]);
   Q={ty:'most',bags:[bag],hl:a,right:String(a),opts:[a,b,d].map(cp),q:hgT('Eyes shut, pick one. Which colour will most likely come?','కళ్ళు మూసి ఒకటి తీయి. ఏ రంగు ఎక్కువగా రావచ్చు?'),
    say:hgT('Close your eyes and pick one ball. Which colour will most likely come?','కళ్ళు మూసుకుని ఒక బంతి తీయి. ఏ రంగు ఎక్కువగా రావచ్చు?'),
    why:hgT('There are '+top+' '+hgBgN(a)+' balls – more than any other colour. More balls, more chances!',hgBgN(a)+' బంతులు '+top+' ఉన్నాయి – అన్నిటికంటే ఎక్కువ. ఎక్కువ బంతులు, ఎక్కువ అవకాశాలు!')}}
  else if(r<.68){const[a,b,d]=cols,bag=hgBgBag([[a,hgRnd(2,5)],[b,hgRnd(2,5)]]);
   Q={ty:'never',bags:[bag],hl:-1,right:String(d),opts:[a,b,d].map(cp),q:hgT('Which colour can NEVER come out?','ఏ రంగు ఎప్పటికీ రాదు?'),
    say:hgT('You pick one ball from this bag. Which colour can never come out?','ఈ సంచిలో నుంచి ఒక బంతి తీస్తావు. ఏ రంగు ఎప్పటికీ రాదు?'),
    why:hgT('There is no '+hgBgN(d)+' ball in the bag, so '+hgBgN(d)+' can never come out!','సంచిలో '+hgBgN(d)+' బంతి ఒక్కటి కూడా లేదు, అందుకే '+hgBgN(d)+' ఎప్పటికీ రాదు!')}}
  else{const[t,b,d]=cols,w=Math.random(),ty=w<.33?'sure':w<.66?'maybe':'never',
    bag=hgBgBag(ty==='sure'?[[t,hgRnd(3,6)]]:ty==='maybe'?[[t,hgRnd(1,4)],[b,hgRnd(1,4)]]:[[b,hgRnd(2,4)],[d,hgRnd(1,3)]]),T=hgBgN(t);
   Q={ty:'sure',bags:[bag],hl:t,right:ty,tk:t,opts:[{l:'✅ '+hgT('Sure','ఖచ్చితంగా'),ans:'sure'},{l:'🤔 '+hgT('Maybe','రావచ్చు'),ans:'maybe'},{l:'❌ '+hgT('Never','ఎప్పటికీ రాదు'),ans:'never'}],
    q:hgT('Pick one. Will you get '+HG_BGB[t][1]+' '+T+'?','ఒకటి తీయి. '+HG_BGB[t][1]+' '+T+' వస్తుందా?'),
    say:hgT('You pick one ball. Will you get a '+T+' one? Sure, maybe, or never?','ఒక బంతి తీస్తావు. '+T+' బంతి వస్తుందా? ఖచ్చితంగా వస్తుందా, రావచ్చా, లేక ఎప్పటికీ రాదా?'),
    why:ty==='sure'?hgT('Every ball in the bag is '+T+', so you will surely get '+T+'!','సంచిలో ప్రతి బంతీ '+T+', అందుకే ఖచ్చితంగా '+T+' వస్తుంది!')
     :ty==='maybe'?hgT('There are '+T+' balls and '+hgBgN(b)+' balls. You may get '+T+', or you may get '+hgBgN(b)+'!','సంచిలో '+T+' బంతులూ ఉన్నాయి, '+hgBgN(b)+' బంతులూ ఉన్నాయి. '+T+' రావచ్చు, '+hgBgN(b)+' కూడా రావచ్చు!')
     :hgT('There is no '+T+' ball in the bag, so '+T+' can never come!','సంచిలో '+T+' బంతి ఒక్కటి కూడా లేదు, అందుకే '+T+' ఎప్పటికీ రాదు!')}}}
 else{const r=Math.random();
  if(r<.4){const[t,b,d]=cols,w=Math.random(),ty=w<.18?'certain':w<.36?'impossible':w<.64?'likely':'unlikely';let bag,n,k;
   if(ty==='certain'){n=hgRnd(5,10);bag=hgBgBag([[t,n]]);k=n}
   else if(ty==='impossible'){const x=hgRnd(3,6),y=hgRnd(2,5);bag=hgBgBag([[b,x],[d,y]]);n=x+y;k=0}
   else{n=hgRnd(6,12);do{k=ty==='likely'?hgRnd(Math.floor(n/2)+1,n-1):(Math.random()<.45?1:hgRnd(1,Math.ceil(n/2)-1))}while(k*2===n);const o=n-k,o1=o>2&&Math.random()<.5?hgRnd(1,o-1):o;bag=hgBgBag([[t,k],[b,o1],[d,o-o1]])}
   const T=hgBgN(t),trap={certain:'likely',likely:'certain',unlikely:'impossible',impossible:'unlikely'}[ty],rest=hgPick(Object.keys(HG_BGW).filter(x=>x!==ty&&x!==trap),1);
   Q={ty:'word',bags:[bag],hl:t,tk:t,right:ty,opts:[ty,trap,rest[0]].map(x=>({l:HG_BGW[x][0]+' '+hgT(HG_BGW[x][1],HG_BGW[x][2]),ans:x})),
    q:hgT('Pick one ball. Getting '+HG_BGB[t][1]+' '+T+' is…?','ఒక బంతి తీస్తే '+HG_BGB[t][1]+' '+T+' రావడం…?'),
    say:hgT('You pick one ball without looking. Getting '+T+' is certain, likely, unlikely or impossible?','చూడకుండా ఒక బంతి తీస్తావు. '+T+' రావడం ఖచ్చితమా, ఎక్కువ అవకాశమా, తక్కువ అవకాశమా, లేక అసాధ్యమా?'),
    why:ty==='certain'?hgT('All '+n+' balls are '+T+'. Whatever you pick is '+T+' – certain!','మొత్తం '+n+' బంతులూ '+T+'. ఏది తీసినా '+T+' – ఖచ్చితం!')
     :ty==='impossible'?hgT('Not one ball is '+T+'. It can never happen – impossible!','ఒక్క బంతి కూడా '+T+' కాదు. అది ఎప్పటికీ జరగదు – అసాధ్యం!')
     :ty==='likely'?hgT(k+' of the '+n+' balls are '+T+' – more than half. It will happen most times: likely!',n+' బంతుల్లో '+k+' '+T+' – సగం కంటే ఎక్కువ. చాలాసార్లు జరుగుతుంది: ఎక్కువ అవకాశం!')
     :k===1?hgT('Only 1 of the '+n+' balls is '+T+' – but it CAN still come, so it is not impossible. Unlikely!',n+' బంతుల్లో ఒక్కటే '+T+' – కానీ అది రావచ్చు, అందుకే అసాధ్యం కాదు. తక్కువ అవకాశం!')
     :hgT(k+' of the '+n+' balls are '+T+' – less than half, but not zero. It can happen, just not often: unlikely!',n+' బంతుల్లో '+k+' '+T+' – సగం కంటే తక్కువ, కానీ సున్నా కాదు. జరగొచ్చు, కానీ తక్కువసార్లు: తక్కువ అవకాశం!')}}
  else if(r<.7){const three=cols.slice(0,3);let ns;do{ns=[hgRnd(2,6),hgRnd(2,6),hgRnd(2,6)]}while(new Set(ns).size<3||ns.reduce((a,b)=>a+b)>13);
   const bag=hgBgBag(three.map((k,i)=>[k,ns[i]])),most=Math.random()<.55,mi=ns.indexOf(most?Math.max(...ns):Math.min(...ns)),a=three[mi];
   Q={ty:'ml',most,bags:[bag],hl:a,right:String(a),opts:three.map(cp),q:most?hgT('Which colour is MOST likely to come?','ఏ రంగు రావడానికి ఎక్కువ అవకాశం?'):hgT('Which colour is LEAST likely to come?','ఏ రంగు రావడానికి తక్కువ అవకాశం?'),
    say:most?hgT('You pick one ball without looking. Which colour is most likely to come?','చూడకుండా ఒక బంతి తీస్తావు. ఏ రంగు రావడానికి ఎక్కువ అవకాశం ఉంది?'):hgT('You pick one ball without looking. Which colour is least likely to come?','చూడకుండా ఒక బంతి తీస్తావు. ఏ రంగు రావడానికి తక్కువ అవకాశం ఉంది?'),
    why:most?hgT('Count them: '+hgBgList(bag)+'. '+hgBgU(hgBgN(a))+' has the most balls, so it is most likely!','లెక్కపెట్టు: '+hgBgList(bag)+'. '+hgBgN(a)+' బంతులే ఎక్కువ, అందుకే దానికే ఎక్కువ అవకాశం!')
     :hgT('Count them: '+hgBgList(bag)+'. '+hgBgU(hgBgN(a))+' has the fewest balls, so it is least likely!','లెక్కపెట్టు: '+hgBgList(bag)+'. '+hgBgN(a)+' బంతులే తక్కువ, అందుకే దానికే తక్కువ అవకాశం!')}}
  else{const[t,o]=cols,T=hgBgN(t),O=hgBgN(o),A=hgT('Bag A','సంచి A'),B=hgT('Bag B','సంచి B');let a,b,ty,why;
   if(Math.random()<.3){let x,y,m;do{x=hgRnd(1,3);y=hgRnd(1,3);m=hgRnd(2,3)}while(x===y&&Math.random()<.7||(x+y)*m>12);const s=[[x,y],[x*m,y*m]];if(Math.random()<.5)s.reverse();[a,b]=s;ty='same';
    const sm=a[0]<b[0]?a:b,bg=a[0]<b[0]?b:a,BIG=a[0]<b[0]?B:A,SM=a[0]<b[0]?A:B,tw=m===2?hgT('two','రెండు'):hgT('three','మూడు');
    why=hgT(BIG+' is just '+SM+' '+tw+' times over: in both bags there '+(sm[0]>1?'are ':'is ')+sm[0]+' '+T+' for every '+sm[1]+' '+O+'. Same chance!',BIG+' అంటే '+SM+' '+tw+' రెట్లు: రెండు సంచుల్లోనూ ప్రతి '+sm[1]+' '+O+' బంతులకు '+sm[0]+' '+T+'. అవకాశం సమానం!')}
   else{let w,l;for(let i=0;i<300;i++){w=[hgRnd(2,5),hgRnd(1,4)];l=[hgRnd(2,6),hgRnd(2,7)];if(w[0]>w[1]&&l[0]<=l[1]&&w[0]+w[1]<=8&&l[0]+l[1]<=12&&(l[0]>w[0]||i>200))break}
    if(!(w[0]>w[1]&&l[0]<=l[1]&&l[0]+l[1]<=12)){w=[3,1];l=[4,5]}
    const wa=Math.random()<.5;[a,b]=wa?[w,l]:[l,w];ty=wa?'A':'B';const WN=wa?A:B,LN=wa?B:A,half=l[0]===l[1]?hgT('exactly half','సరిగ్గా సగం'):hgT('less than half','సగం కంటే తక్కువ');
    why=hgT(WN+': '+w[0]+' of '+(w[0]+w[1])+' are '+T+' – more than half. '+LN+': '+l[0]+' of '+(l[0]+l[1])+' – '+half+'. '+WN+' is better'+(l[0]>w[0]?', even with fewer '+T+' balls!':'!'),
     WN+': '+(w[0]+w[1])+'లో '+w[0]+' '+T+' – సగం కంటే ఎక్కువ. '+LN+': '+(l[0]+l[1])+'లో '+l[0]+' – '+half+'. '+WN+' మంచిది'+(l[0]>w[0]?', '+T+' బంతులు తక్కువ ఉన్నా!':'!'))}
   Q={ty:'two',bags:[hgBgBag([[t,a[0]],[o,a[1]]]),hgBgBag([[t,b[0]],[o,b[1]]])],hl:t,tk:t,right:ty,
    opts:[{l:'👜 '+A,ans:'A'},{l:'👜 '+B,ans:'B'},{l:'🟰 '+hgT('Same chance','సమాన అవకాశం'),ans:'same'}],
    q:hgT('Which bag gives a better chance of '+HG_BGB[t][1]+' '+T+'?',HG_BGB[t][1]+' '+T+' రావడానికి ఏ సంచి మంచిది?'),
    say:hgT('You want a '+T+' ball. Which bag gives you a better chance: bag A, bag B, or the same?',T+' బంతి కావాలి. ఏ సంచిలో అవకాశం ఎక్కువ: సంచి A, సంచి B, లేక సమానమా?'),why}}}
 const opts=Q.ty==='sure'||Q.ty==='two'?Q.opts:hgPick(Q.opts,3);HG.items=hgPads(opts,kid,1);HG.items.forEach((it,i)=>{if(opts[i].c)it.c=opts[i].c});
 HG.q={right:Q.right,why:Q.why,bq:Q,wait:0};document.getElementById('hgQ').textContent='🛍️ '+Q.q;
 sayFree(Q.say+(kid&&Q.ty!=='sure'?' '+opts.map(o=>hgBgU(o.l.replace(/^\S+\s/,''))).join(', ')+'?':''),LLANG)}
/* one see-through bag with a tied neck; balls fill the body in neat rows (with a little wobble); hl = colour to light up after the answer */
function hgBgDraw1(c,bag,x,y,w,h,M,lit,hl,lab,win){const nk=w*.34,sh=h*.2;c.beginPath();c.moveTo(x+w/2-nk/2,y);c.lineTo(x+w/2+nk/2,y);c.quadraticCurveTo(x+w/2+nk/2,y+sh*.6,x+w,y+sh*1.2);
 c.lineTo(x+w,y+h-w*.16);c.quadraticCurveTo(x+w,y+h,x+w-w*.16,y+h);c.lineTo(x+w*.16,y+h);c.quadraticCurveTo(x,y+h,x,y+h-w*.16);c.lineTo(x,y+sh*1.2);c.quadraticCurveTo(x+w/2-nk/2,y+sh*.6,x+w/2-nk/2,y);c.closePath();
 c.fillStyle='#ffffff26';c.fill();c.lineWidth=Math.max(2,M*(win?.012:.006));c.strokeStyle=win?'#FFD54F':'#FFF8E1cc';c.stroke();
 c.strokeStyle='#FFB300';c.lineWidth=Math.max(2,M*.008);c.beginPath();c.moveTo(x+w/2-nk*.6,y+sh*.35);c.lineTo(x+w/2+nk*.6,y+sh*.35);c.stroke();   // the tie
 c.fillStyle='#FFB300';c.beginPath();c.ellipse(x+w/2-nk*.32,y+sh*.18,nk*.22,sh*.13,-.5,0,7);c.ellipse(x+w/2+nk*.32,y+sh*.18,nk*.22,sh*.13,.5,0,7);c.fill();
 if(lab){c.fillStyle='#FFF8E1';c.font=`900 ${Math.round(Math.min(w*.2,h*.14))}px system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText(lab,x+w*.13,y+sh*.25)}
 const n=bag.n,ix=x+w*.1,iy=y+sh*1.35,iw=w*.8,ih=h-sh*1.35-h*.05;let cols=1;while(cols<n&&Math.ceil(n/cols)*(iw/cols)>ih*1.05)cols++;
 const rows=Math.ceil(n/cols),cw=iw/cols,ch=Math.min(ih/rows,cw*1.1),r=Math.min(cw,ch)*.4,oy=iy+ih-rows*ch,now=performance.now();
 bag.balls.forEach((b,i)=>{const row=Math.floor(i/cols),col=i%cols,inRow=row===rows-1?n-row*cols:cols,ox=ix+(iw-inRow*cw)/2,bx=ox+(col+.5+b.jx)*cw,by=oy+(rows-1-row+.5+b.jy)*ch,on=lit&&b.k===hl;
  if(on){c.fillStyle='#FFD54F55';c.beginPath();c.arc(bx,by,r*(1.35+.08*Math.sin(now/180)),0,7);c.fill()}
  const g=c.createRadialGradient(bx-r*.35,by-r*.35,r*.1,bx,by,r);g.addColorStop(0,'#fff');g.addColorStop(.3,HG_BGB[b.k][0]);g.addColorStop(1,HG_BGB[b.k][0]);c.fillStyle=g;c.beginPath();c.arc(bx,by,r,0,7);c.fill();
  c.lineWidth=Math.max(1,M*.003);c.strokeStyle=on?'#FFD54F':'#00000055';c.stroke()})}
function hgBagDraw(c,W,H,M){const q=HG.q;if(!q||!q.bq)return;const Q=q.bq,y0=H*.14,bh=H*.5;c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const done=!!q.done,top=y0+bh*.05,BH=bh*.72;
 if(Q.ty==='two'){const w=Math.min(W*.4,BH*.85),h=BH*.92;['A','B'].forEach((L,i)=>{const cx=W*(i?.73:.27),bag=Q.bags[i],win=done&&(q.right===L||q.right==='same');
   hgBgDraw1(c,bag,cx-w/2,top,w,h,M,done,Q.hl,L,win);
   if(done){const k=hgBgC(bag,Q.tk),t=HG_BGB[Q.tk][1]+' '+k+' / '+bag.n;c.fillStyle=win?'#FFD54F':'#ffffffcc';hgFitF(c,t,M*.05,w,900);c.fillText(t,cx,top+h+bh*.06)}})}
 else{const w=Math.min(W*.62,BH*(W>H*1.2?1.05:.85)),h=BH*.95,x=W/2-w/2;hgBgDraw1(c,Q.bags[0],x,top,w,h,M,done,Q.hl,'',false)}
 const sum=Q.bags[0].cnt.filter(x=>x[1]).map(([k,n])=>HG_BGB[k][1]+' '+n).join('   '),
  tt=done?(Q.ty==='two'?'✅ '+(q.right==='same'?'🟰':q.right==='A'?hgT('Bag A','సంచి A'):hgT('Bag B','సంచి B')):Q.ty==='word'&&Q.right==='impossible'?'✅ '+HG_BGB[Q.tk][1]+' 0   '+sum:Q.ty==='never'?'✅ '+HG_BGB[+Q.right][1]+' 0   '+sum:'✅ '+sum)
  :HG.kid?hgT('👀 Look at the balls in the bag','👀 సంచిలో బంతులు చూడు'):Q.ty==='two'?hgT('🤔 Look at the other colour too!','🤔 వేరే రంగు బంతులూ చూడు!'):hgT('🤔 Count every ball!','🤔 ప్రతి బంతినీ లెక్కపెట్టు!');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.06:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.94)}
