/* 🏠 Home Game "odd" – loaded on demand by home.js (needs home/hg.js first). */
/* 🧩 odd one out: 3 pads belong together, 1 does not – stomp the odd one (Ditya: 3 of a kind + 1 from another group · Yuvaan: a number rule or a science fact, the reason is said after) */
const HG_ODK=[['fruits','పండ్లు',['🍎','🍌','🍇','🍓','🍊','🥭','🍉']],['animals','జంతువులు',['🐶','🐱','🐮','🐘','🦁','🐰','🐵']],['vehicles','వాహనాలు',['🚗','🚌','🚲','🚂','✈️','🚜','🛵']],['flowers','పువ్వులు',['🌸','🌻','🌹','🌷','🌼','🌺']]];
const HG_ODY=[[['🐝','🦋','🐞'],'🕷️','The spider has 8 legs – insects have 6.','సాలీడుకు 8 కాళ్ళు – కీటకాలకు 6 కాళ్ళు.'],[['🐬','🐳','🦭'],'🦈','The shark is a fish – the others come up to breathe air, like us.','సొరచేప ఒక చేప – మిగతావి మనలాగే పైకి వచ్చి గాలి పీలుస్తాయి.'],
 [['🥕','🥔','🧅'],'🍎','The apple grows on a tree – the others grow under the ground.','ఆపిల్ చెట్టు మీద కాస్తుంది – మిగతావి నేల లోపల పెరుగుతాయి.'],[['☀️','⭐','💡'],'🌙','The Moon makes no light of its own – it shines with sunlight.','చంద్రుడికి సొంత వెలుగు లేదు – సూర్యకాంతితో మెరుస్తాడు.'],
 [['🐧','🐔','🦚'],'🦇','The bat is not a bird – it is a mammal, like a cow or a dog.','గబ్బిలం పక్షి కాదు – ఆవు, కుక్క లాగా అది క్షీరదం.'],[['🌵','🐪','🦂'],'🐧','The penguin lives in icy cold places – the others live in the desert.','పెంగ్విన్ మంచు చలి ప్రదేశాల్లో ఉంటుంది – మిగతావి ఎడారిలో ఉంటాయి.'],
 [['🚗','🚌','🚲'],'🚤','The boat goes on water – the others go on the road.','పడవ నీటి మీద వెళ్తుంది – మిగతావి రోడ్డు మీద వెళ్తాయి.']];
function hgOddQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let opts,right,why;
 if(kid){const[A,B]=hgPick(HG_ODK,2),three=hgPick(A[2],3);right=hgPick(B[2],1)[0];opts=hgPick(three.concat([right]),4);why=hgT('Yes! The others are all '+A[0]+'.','అవును! మిగతావన్నీ '+A[1]+'.')}
 else if(Math.random()<.4){const f=hgPick(HG_ODY,1)[0];right=f[1];opts=hgPick(f[0].concat([right]),4);why=hgT(f[2],f[3])}
 else{const t=Math.random();let three,x;
  if(t<.5){const k=hgRnd(3,9);three=hgPick([2,3,4,5,6,7,8,9,10],3).map(i=>i*k);do{x=k*hgRnd(2,10)+(Math.random()<.5?1:-1)}while(three.indexOf(x)>=0);why=hgT(x+' is not in the '+k+' times table.',x+' '+k+' ఎక్కంలో లేదు.')}
  else if(t<.75){const ev=Math.random()<.5;three=[];while(three.length<3){const n=hgRnd(10,99);if(n%2===(ev?0:1)&&three.indexOf(n)<0)three.push(n)}x=hgRnd(10,99);if(x%2===(ev?0:1))x++;
   why=ev?hgT(x+' is odd – the others are even.',x+' బేసి సంఖ్య – మిగతావి సరి సంఖ్యలు.'):hgT(x+' is even – the others are odd.',x+' సరి సంఖ్య – మిగతావి బేసి సంఖ్యలు.')}
  else{three=hgPick([4,9,16,25,36,49,64,81],3);do{x=hgRnd(10,90)}while([16,25,36,49,64,81].indexOf(x)>=0);why=hgT(x+' is not a square number. Squares are like 4 = 2×2 and 9 = 3×3.',x+' వర్గ సంఖ్య కాదు. 4 = 2×2, 9 = 3×3 లాంటివి వర్గ సంఖ్యలు.')}
  right=String(x);opts=hgPick(three.map(String).concat([right]),4)}
 const n=opts.length,em=kid||!/^\d+$/.test(right);
 HG.items=opts.map((o,i)=>({x:(i+.5)/n,y:.6+(i%2?.1:-.04),c:HG_COL[(i+2)%8],e:em?o:null,l:em?null:o,born:now,life:1e9,ans:o}));
 HG.q={right,why,wait:0};const q=kid?hgT('Which one is different?','ఏది వేరుగా ఉంది?'):hgT('Stomp the odd one out!','వేరుగా ఉన్నదాన్ని తొక్కు!');
 document.getElementById('hgQ').textContent='🧩 '+q;sayFree(q,LLANG)}
