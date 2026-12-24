/* 🏠 Home Game "spot" – loaded on demand by home.js (needs home/hg.js first). */
/* 🔍 Spot the Difference: the top picture is the "before", the bottom one is the same picture with ONE thing changed – stomp the changed square in the bottom picture (Ditya: 6 squares, a different thing · Yuvaan: 12 squares, a look-alike swap like 🍊 → 🍋). The changed square lights up after. */
const HG_SPK=['🐶','🐱','🍎','🌸','🚗','⭐','🐟','🎈','🍌','🐘','⚽','🌙','🦋','🐸','🍦','🚲'];
const HG_SPY=[['🍊','🍋','orange','నారింజ','lemon','నిమ్మకాయ'],['🍎','🍅','apple','ఆపిల్','tomato','టమాటా'],['🌕','🌙','full moon','పౌర్ణమి చంద్రుడు','crescent moon','నెలవంక'],['🚗','🚙','car','కారు','jeep','జీపు'],['🐟','🐠','fish','చేప','striped fish','చారల చేప'],
 ['🏠','🏡','house','ఇల్లు','house with a garden','తోట ఉన్న ఇల్లు'],['🌸','🌺','blossom','పువ్వు','hibiscus','మందార'],['⚽','🏀','football','ఫుట్‌బాల్','basketball','బాస్కెట్‌బాల్'],['🐔','🐤','hen','కోడి','chick','కోడిపిల్ల'],['🐘','🦏','elephant','ఏనుగు','rhino','ఖడ్గమృగం'],
 ['✏️','🖊️','pencil','పెన్సిల్','pen','పెన్'],['⭐','🌟','star','నక్షత్రం','glowing star','మెరిసే నక్షత్రం'],['🐢','🦎','turtle','తాబేలు','lizard','బల్లి'],['🍇','🫐','grapes','ద్రాక్ష','blueberries','బ్లూబెర్రీలు'],['🚌','🚎','bus','బస్సు','trolley bus','ట్రాలీ బస్సు'],['🐝','🪰','bee','తేనెటీగ','fly','ఈగ']];
function hgSpotGeo(){const kid=HG.kid,cols=kid?3:4,rows=kid?2:3,cw=.9/cols,rh=.32/rows;return{cols,rows,cw,rh,w:cw-(kid?.03:.02),h:rh-(kid?.02:.015)}}
function hgSpotQ(){if(!HG)return;const kid=HG.kid,now=performance.now(),g=hgSpotGeo(),N=g.cols*g.rows;let top,bot,dif=hgRnd(0,N-1),why;
 if(kid){top=hgPick(HG_SPK,N);const nw=hgPick(HG_SPK.filter(e=>top.indexOf(e)<0),1)[0];bot=top.slice();bot[dif]=nw;why=hgT('Yes! The '+top[dif]+' changed into a '+nw+'.','అవును! '+top[dif]+' బదులు '+nw+' వచ్చింది.')}
 else{const P=hgUnused(HG_SPY,'spy'),fl=Math.random()<.5,A=fl?[P[1],P[4],P[5]]:[P[0],P[2],P[3]],B=fl?[P[0],P[2],P[3]]:[P[1],P[4],P[5]];
  const rest=hgPick(HG_SPY.filter(x=>x!==P).map(x=>x[Math.random()<.5?0:1]),N-1);top=rest.slice(0,dif).concat([A[0]],rest.slice(dif));bot=top.slice();bot[dif]=B[0];
  why=hgT('Yes! The '+A[1]+' '+A[0]+' became '+(/(grapes|blueberries)$/.test(B[1])?'':/^[aeiou]/.test(B[1])?'an ':'a ')+B[1]+' '+B[0]+'. Look closely at the small things!','అవును! '+A[2]+' '+A[0]+' బదులు '+B[2]+' '+B[0]+' వచ్చింది. చిన్న తేడాలను జాగ్రత్తగా చూడు!')}
 HG.items=bot.map((e,i)=>({x:.05+g.cw*(i%g.cols+.5),y:.52+g.rh*(Math.floor(i/g.cols)+.5),w:g.w,h:g.h,c:'#455A64',l:e,born:now,life:1e9,ans:String(i)}));   // bottom picture ends at .84 – clear of the ✕
 HG.q={right:String(dif),why,top,wait:0};const q=hgT('Find the difference! What changed below?','తేడా కనిపెట్టు! కింద ఏది మారింది?');document.getElementById('hgQ').textContent='🔍 '+q;sayFree(q,LLANG)}
function hgSpotDraw(c,W,H,M){const q=HG.q;if(!q||!q.top)return;const g=hgSpotGeo();c.fillStyle='#ffffff14';hgRR(c,W*.03,H*.135,W*.94,H*.345,M*.03);c.fill();
 c.fillStyle='#ffffff10';hgRR(c,W*.03,H*.505,W*.94,H*.345,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 q.top.forEach((e,i)=>{const x=(.05+g.cw*(i%g.cols+.5))*W,y=(.15+g.rh*(Math.floor(i/g.cols)+.5))*H,w=g.w*W,h=g.h*H,hit=q.done&&String(i)===q.right;
  c.fillStyle=hit?'#FFD54F':'#455A64CC';hgRR(c,x-w/2,y-h/2,w,h,M*.03);c.fill();c.lineWidth=M*.01;c.strokeStyle='#fff';c.stroke();
  c.font=`900 ${Math.round(Math.min(w,h)*.5)}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(e,x,y)});
 c.font=`800 ${Math.round(Math.max(12,M*.035))}px system-ui,"Noto Sans Telugu"`;c.fillStyle='#ffffffaa';c.fillText('⬇ '+hgT('Stomp the changed one','మారిన దాన్ని తొక్కు')+' ⬇',W/2,H*.492)}
