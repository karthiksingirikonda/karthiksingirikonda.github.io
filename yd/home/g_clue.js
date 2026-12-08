/* 🏠 Home Game "clue" – loaded on demand by home.js (needs home/hg.js first). */
/* 🕵️ Number Detective: the clues describe one secret number – stomp it. Every wrong choice fits some clues but breaks one, so all clues must be checked.
   Ditya: numbers 1 to 10 – "bigger than 3, smaller than 5", "one more than the apples here" (count the pictures), "just after 6"; the clues are read out ·
   Yuvaan: numbers 10 to 99 with 3 clues (even / odd, between, tens digit, ones digit, digits add up to, times table); the clues together fit only one number. */
const HG_CLP=[['🍎','apples','ఆపిళ్ళు'],['🐥','chicks','కోడిపిల్లలు'],['⭐','stars','నక్షత్రాలు'],['🎈','balloons','బెలూన్లు'],['🐟','fish','చేపలు'],['🌸','flowers','పూలు']];
/* Yuvaan clue kinds: each makes {t:test(n), en, te, no:(x)=>[why x fails en, te]} */
function hgClueKinds(n){const t=Math.floor(n/10),o=n%10,s=t+o,K=[],ev=n%2===0,lo=n-hgRnd(1,9);
 K.push({k:'par',t:x=>x%2===n%2,en:ev?'I am an even number.':'I am an odd number.',te:ev?'నేను సరి సంఖ్యను.':'నేను బేసి సంఖ్యను.',no:x=>x%2?[x+' is odd',x+' బేసి సంఖ్య']:[x+' is even',x+' సరి సంఖ్య']});
 if(lo>=10&&lo+10<=99)K.push({k:'btw',t:x=>x>lo&&x<lo+10,en:'I am between '+lo+' and '+(lo+10)+'.',te:'నేను '+lo+', '+(lo+10)+' మధ్యలో ఉంటాను.',no:x=>[x+' is not between '+lo+' and '+(lo+10),x+' అనేది '+lo+', '+(lo+10)+' మధ్యలో లేదు']});
 K.push({k:'ten',t:x=>Math.floor(x/10)===t,en:'My tens digit is '+t+'.',te:'నా పదుల స్థానంలో '+t+' ఉంది.',no:x=>[x+' has '+Math.floor(x/10)+' tens',x+' లో పదులు '+Math.floor(x/10)]});
 K.push({k:'one',t:x=>x%10===o,en:'My ones digit is '+o+'.',te:'నా ఒకట్ల స్థానంలో '+o+' ఉంది.',no:x=>[x+' ends in '+(x%10),x+' చివర '+(x%10)+' ఉంది']});
 K.push({k:'sum',t:x=>Math.floor(x/10)+x%10===s,en:'My two digits add up to '+s+'.',te:'నా రెండు అంకెలను కలిపితే '+s+'.',no:x=>{const a=Math.floor(x/10),b=x%10;return[a+' + '+b+' = '+(a+b),a+' + '+b+' = '+(a+b)]}});
 [3,4,5].forEach(m=>{if(n%m===0)K.push({k:'tab'+m,t:x=>x%m===0,en:'I am in the '+m+' times table.',te:'నేను '+m+' ఎక్కంలో ఉంటాను.',no:x=>[x+' is not in the '+m+' times table',x+' అనేది '+m+' ఎక్కంలో లేదు']})});
 return K}
function hgClueY(){for(let a=0;a<300;a++){const n=hgRnd(12,98);if(n%10===0||(HG.cused||[]).indexOf(n)>=0)continue;const K=hgPick(hgClueKinds(n),3),ks=K.map(k=>k.k);
  if(ks.indexOf('ten')>=0&&ks.indexOf('one')>=0)continue;if(ks.indexOf('btw')>=0&&ks.indexOf('ten')>=0)continue;   // too easy: the number is given away
  const fit=[];for(let x=10;x<=99;x++)if(K.every(k=>k.t(x)))fit.push(x);if(fit.length!==1)continue;
  const near=[];for(let x=10;x<=99;x++){if(x===n)continue;const bad=K.filter(k=>!k.t(x));if(bad.length===1)near.push({x,b:bad[0]})}
  const tr=[];hgPick(near.filter(v=>Math.abs(v.x-n)<=25),near.length).forEach(v=>{if(tr.length<2&&tr.every(w=>w.b!==v.b))tr.push(v)});if(tr.length<2)continue;
  HG.cused=(HG.cused||[]).concat(n).slice(-12);return{n,K,tr}}
 return null}
function hgClueQ(){if(!HG)return;const kid=HG.kid,q=hgT('Who am I?','నేను ఎవరు?');let Q;
 if(kid){const ty=hgRnd(0,3);let n,cl,why,pic=null,opt;
  if(ty===0){const a=hgRnd(1,8);n=a+1;opt=[a,a+1,a+2];cl=[hgT('I am bigger than '+a+'.','నేను '+a+' కంటే ఎక్కువ.'),hgT('I am smaller than '+(a+2)+'.','నేను '+(a+2)+' కంటే తక్కువ.')];why=hgT(n+' is bigger than '+a+' and smaller than '+(a+2)+'.',n+' అనేది '+a+' కంటే ఎక్కువ, '+(a+2)+' కంటే తక్కువ.')}
  else if(ty===1){const k=hgRnd(2,8),p=HG_CLP[hgRnd(0,HG_CLP.length-1)];n=k+1;pic={e:p[0],k};opt=[k,k+1,k+2];cl=[hgT('Count the '+p[1]+'.',p[2]+' లెక్కపెట్టు.'),hgT('I am one more.','నేను ఒకటి ఎక్కువ.')];why=hgT('There are '+k+' '+p[1]+'. One more is '+n+'!',k+' '+p[2]+' ఉన్నాయి. ఒకటి ఎక్కువ అంటే '+n+'!')}
  else if(ty===2){const k=hgRnd(3,9),p=HG_CLP[hgRnd(0,HG_CLP.length-1)];n=k-1;pic={e:p[0],k};opt=[k-1,k,k+1];cl=[hgT('Count the '+p[1]+'.',p[2]+' లెక్కపెట్టు.'),hgT('I am one less.','నేను ఒకటి తక్కువ.')];why=hgT('There are '+k+' '+p[1]+'. One less is '+n+'!',k+' '+p[2]+' ఉన్నాయి. ఒకటి తక్కువ అంటే '+n+'!')}
  else{const a=hgRnd(2,8);n=a+1;opt=[a-1,a,a+1];cl=[hgT('I come just after '+a+'.','నేను '+a+' తర్వాత వెంటనే వస్తాను.')];why=hgT('Count: '+(a-1)+', '+a+', '+n+'! '+n+' comes just after '+a+'.','లెక్కపెట్టు: '+(a-1)+', '+a+', '+n+'! '+a+' తర్వాత '+n+' వస్తుంది.')}
  Q={n,cl,why,pic,opt,line:ty===0||ty===3}}
 else{const Y=hgClueY();if(!Y){HG.cused=[];return hgClueQ()}const n=Y.n,te=LLANG==='te';
  const fail=Y.tr.map(v=>{const r=v.b.no(v.x);return te?r[1]:r[0]}).join(te?'; ':'; ');
  Q={n,cl:Y.K.map(k=>hgT(k.en,k.te)),why:hgT(n+' fits all 3 clues. Not '+Y.tr[0].x+' or '+Y.tr[1].x+': '+fail+'.',n+' మూడు క్లూలకూ సరిపోతుంది. '+Y.tr[0].x+', '+Y.tr[1].x+' కాదు: '+fail+'.'),pic:null,opt:[n,Y.tr[0].x,Y.tr[1].x]}}
 const ord=hgPick(Q.opt,3);HG.items=hgPads(ord.map(v=>({l:String(v),ans:String(v)})),kid,4);
 HG.q={right:String(Q.n),why:Q.why,cq:Q,wait:0};document.getElementById('hgQ').textContent='🕵️ '+q;
 sayFree(q+' '+Q.cl.join(' ')+(kid?' '+ord.join(', ')+'?':''),LLANG)}
function hgClueDraw(c,W,H,M){const q=HG.q;if(!q||!q.cq)return;const Q=q.cq,y0=H*.14,bh=H*.5;c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 let top=y0+bh*.04;
 if(Q.pic){const k=Q.pic.k,per=k>5?Math.ceil(k/2):k,rows=Math.ceil(k/per),sz=Math.min(W*.8/per,bh*.36/rows)*.86;c.font=`${Math.round(sz)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';
  for(let i=0;i<k;i++){const r=Math.floor(i/per),cnt=Math.min(per,k-r*per),j=i-r*per;c.fillText(Q.pic.e,W/2+(j-(cnt-1)/2)*sz*1.14,top+sz*.6+r*sz*1.1)}top+=rows*sz*1.1+bh*.03}
 if(Q.line){const ly=y0+bh*.7,gw=W*.84/10,r=Math.min(gw*.42,bh*.07);for(let i=1;i<=10;i++){const x=W*.08+(i-.5)*gw,hi=q.done&&i===Q.n;c.fillStyle=hi?'#FFD54F':'#ffffff26';c.beginPath();c.arc(x,ly,r,0,7);c.fill();
  c.fillStyle=hi?'#1F2A44':'#fff';c.font=`900 ${Math.round(r*1.05)}px system-ui`;c.fillText(String(i),x,ly+r*.05)}}   // a number line to count along (Ditya)
 const n=Q.cl.length,avail=y0+bh*(Q.line?.58:.86)-top,ch=Math.min(avail/n,bh*.24);
 Q.cl.forEach((t,i)=>{const y=top+i*ch,h=ch*.86;c.fillStyle=q.done?'#43A04733':'#ffffff1f';hgRR(c,W*.07,y,W*.86,h,M*.02);c.fill();c.lineWidth=M*.005;c.strokeStyle=q.done?'#81C784':'#ffffff55';c.stroke();
  c.font=`${Math.round(Math.min(h*.5,M*.07))}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(q.done?'✅':'🔎',W*.07+W*.07,y+h/2);
  c.textAlign='left';c.fillStyle='#fff';hgLines(c,t,W*.07+W*.14,y+h/2,W*.86-W*.17,Math.min(h*.36,M*.058),2,1);c.textAlign='center'});
 const t=q.done?'✅ '+Q.n:HG.kid?hgT('👇 Stomp the secret number','👇 రహస్య సంఖ్య మీద దూకు'):hgT('🤔 Check every clue!','🤔 ప్రతి క్లూ చూడు!');c.fillStyle=q.done?'#FFD54F':'#ffffffaa';hgFitF(c,t,q.done?M*.07:M*.045,W*.84,800);c.fillText(t,W/2,y0+bh*.93)}
