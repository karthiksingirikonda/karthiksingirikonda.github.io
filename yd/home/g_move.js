/* 🏠 Home Game "move" – loaded on demand by home.js (needs home/hg.js first). */
/* 🤸 Move & Think: Ditya sees an animal and stomps how it moves, then moves like it · Yuvaan hears a science sentence and jumps LEFT on TRUE or RIGHT on FALSE (reason said after) */
const HG_MVW={hop:['Hop','గెంతు','⤴️','hop 3 times like a X','X లా 3 సార్లు గెంతు','గెంతుతుంది'],fly:['Fly','ఎగురు','☁️','flap your arms like a X','X లా చేతులు ఆడించు','ఎగురుతుంది'],swim:['Swim','ఈదు','🌊','swim with your arms like a X','X లా చేతులతో ఈదు','ఈదుతుంది'],
 slither:['Slither','పాకు','〰️','wiggle on the floor like a X','X లా నేల మీద మెలికలు తిరుగు','పాకుతుంది'],run:['Run','పరుగు','💨','run on the spot like a X','X లా ఉన్నచోటే పరుగెత్తు','పరుగెత్తుతుంది']};
const HG_MVA=[['🐸','frog','కప్ప','hop',['swim']],['🦘','kangaroo','కంగారూ','hop',['run']],['🐇','rabbit','కుందేలు','hop',['run']],['🦅','eagle','గద్ద','fly',[]],['🦋','butterfly','సీతాకోకచిలుక','fly',[]],['🐝','bee','తేనెటీగ','fly',[]],
 ['🐟','fish','చేప','swim',[]],['🐬','dolphin','డాల్ఫిన్','swim',[]],['🐙','octopus','ఆక్టోపస్','swim',['slither']],['🐍','snake','పాము','slither',['swim']],['🪱','worm','వానపాము','slither',[]],['🐎','horse','గుర్రం','run',['hop']],['🐆','cheetah','చిరుత','run',[]]];
const HG_TF=[[1,'The Sun is a star.','సూర్యుడు ఒక నక్షత్రం.','True! The Sun is a star – the closest one to us.','నిజమే! సూర్యుడు ఒక నక్షత్రం – మనకు అతి దగ్గరి నక్షత్రం.'],
 [1,'A bat is a mammal.','గబ్బిలం ఒక క్షీరదం.','True! Bat mothers feed their babies milk, like cows do.','నిజమే! ఆవుల లాగే గబ్బిలం తల్లులు పిల్లలకు పాలు ఇస్తాయి.'],
 [1,'Ice floats on water.','మంచు ముక్క నీటిపై తేలుతుంది.','True! Ice is lighter than the same amount of water, so it floats.','నిజమే! అంతే నీటి కంటే మంచు తేలిక, అందుకే తేలుతుంది.'],
 [1,'We see lightning before we hear thunder.','ఉరుము వినిపించే ముందే మెరుపు కనిపిస్తుంది.','True! Light travels much faster than sound.','నిజమే! కాంతి శబ్దం కంటే చాలా వేగంగా ప్రయాణిస్తుంది.'],
 [1,'Plants make their food using sunlight.','మొక్కలు సూర్యకాంతితో తమ ఆహారం తయారు చేసుకుంటాయి.','True! Leaves use sunlight, air and water to make food.','నిజమే! ఆకులు ఎండ, గాలి, నీటితో ఆహారం తయారు చేస్తాయి.'],
 [1,'A whale breathes air.','తిమింగలం గాలి పీలుస్తుంది.','True! A whale comes up to breathe through a blowhole on top of its head.','నిజమే! తిమింగలం తల పైన ఉన్న రంధ్రంతో గాలి పీల్చడానికి పైకి వస్తుంది.'],
 [1,'Frogs begin life as tadpoles.','కప్పలు మొదట తోకకప్పలుగా (టాడ్‌పోల్స్) పుడతాయి.','True! Tadpoles live in water and slowly grow legs.','నిజమే! తోకకప్పలు నీటిలో ఉంటూ మెల్లగా కాళ్ళు పెంచుకుంటాయి.'],
 [1,'Mercury is the planet closest to the Sun.','సూర్యుడికి అతి దగ్గరి గ్రహం బుధుడు.','True! Mercury is first, then Venus, then Earth.','నిజమే! మొదట బుధుడు, తర్వాత శుక్రుడు, తర్వాత భూమి.'],
 [1,'A magnet pulls iron nails.','అయస్కాంతం ఇనుప మేకులను ఆకర్షిస్తుంది.','True! A magnet pulls iron, but not wood or plastic.','నిజమే! అయస్కాంతం ఇనుమును ఆకర్షిస్తుంది, చెక్కను, ప్లాస్టిక్‌ను కాదు.'],
 [1,'The heart is a muscle.','గుండె ఒక కండరం.','True! It squeezes all day and all night to pump blood.','నిజమే! అది రాత్రింబవళ్ళు సంకోచిస్తూ రక్తాన్ని పంపుతుంది.'],
 [1,'A tomato is a fruit.','టమాటా ఒక పండు.','True! It grows from a flower and has seeds inside.','నిజమే! అది పువ్వు నుంచి పెరుగుతుంది, లోపల గింజలు ఉంటాయి.'],
 [1,'Sound cannot travel in empty space.','ఖాళీ అంతరిక్షంలో శబ్దం ప్రయాణించదు.','True! Sound needs air (or water, or something) to travel through – space is silent.','నిజమే! శబ్దం ప్రయాణించడానికి గాలి లాంటిది కావాలి – అంతరిక్షం నిశ్శబ్దం.'],
 [0,'A spider is an insect.','సాలీడు ఒక కీటకం.','False! A spider has 8 legs – insects have 6.','తప్పు! సాలీడుకి 8 కాళ్ళు – కీటకాలకు 6.'],
 [0,'The Moon makes its own light.','చంద్రుడు సొంతంగా వెలుగు ఇస్తాడు.','False! The Moon shines because sunlight bounces off it.','తప్పు! సూర్యకాంతి చంద్రుడి మీద పడి తిరిగి రావడం వల్లే మెరుస్తాడు.'],
 [0,'A whale is a fish.','తిమింగలం ఒక చేప.','False! A whale is a mammal – it breathes air and feeds its baby milk.','తప్పు! తిమింగలం క్షీరదం – గాలి పీలుస్తుంది, పిల్లకు పాలు ఇస్తుంది.'],
 [0,'All birds can fly.','అన్ని పక్షులూ ఎగరగలవు.','False! Ostriches and penguins cannot fly.','తప్పు! ఉష్ట్రపక్షి, పెంగ్విన్ ఎగరలేవు.'],
 [0,'The Sun goes round the Earth.','సూర్యుడు భూమి చుట్టూ తిరుగుతాడు.','False! The Earth goes round the Sun, once a year.','తప్పు! భూమే సూర్యుడి చుట్టూ ఏడాదికి ఒకసారి తిరుగుతుంది.'],
 [0,'Sound travels faster than light.','శబ్దం కాంతి కంటే వేగంగా వెళ్తుంది.','False! Light is much faster – that is why we see lightning first.','తప్పు! కాంతి చాలా వేగం – అందుకే మెరుపు ముందు కనిపిస్తుంది.'],
 [0,'Bats are blind.','గబ్బిలాలు గుడ్డివి.','False! Bats can see. Many also use echoes to find their way in the dark.','తప్పు! గబ్బిలాలకు కళ్ళు కనిపిస్తాయి. చాలావి చీకట్లో ప్రతిధ్వనితో కూడా దారి కనుక్కుంటాయి.'],
 [0,'An octopus has 6 arms.','ఆక్టోపస్‌కి 6 చేతులు ఉంటాయి.','False! An octopus has 8 arms.','తప్పు! ఆక్టోపస్‌కి 8 చేతులు ఉంటాయి.'],
 [0,'Mars is the hottest planet.','అంగారకుడు అత్యంత వేడి గ్రహం.','False! Venus is the hottest – its thick clouds trap the heat.','తప్పు! శుక్రుడు అత్యంత వేడి – దాని దట్టమైన మేఘాలు వేడిని బంధిస్తాయి.'],
 [0,'Plants get their food by eating soil.','మొక్కలు మట్టి తిని ఆహారం పొందుతాయి.','False! Plants make food in their leaves with sunlight. Roots take in water.','తప్పు! మొక్కలు ఆకుల్లో ఎండతో ఆహారం తయారు చేస్తాయి. వేర్లు నీళ్ళు పీలుస్తాయి.'],
 [0,'Heavy things always sink.','బరువైనవి ఎప్పుడూ మునిగిపోతాయి.','False! A huge ship is very heavy, but it floats.','తప్పు! పెద్ద ఓడ చాలా బరువు, అయినా తేలుతుంది.'],
 [0,'A shark is a mammal.','సొరచేప ఒక క్షీరదం.','False! A shark is a fish – it breathes with gills.','తప్పు! సొరచేప ఒక చేప – మొప్పలతో శ్వాస తీసుకుంటుంది.']];
function hgMoveQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let right,opts,q,why,an=null,tf=null,items;
 if(kid){an=hgUnused(HG_MVA,'mv');const mv=an[3],w=HG_MVW[mv];right=mv;opts=hgPick([mv].concat(hgPick(Object.keys(HG_MVW).filter(k=>k!==mv&&an[4].indexOf(k)<0),2)),3);
  q=hgT('How does the '+an[1]+' move?',an[2]+' ఎలా కదులుతుంది?');const A=/^[aeiou]/.test(an[1])?'An ':'A ',a=A.toLowerCase();why=hgT('Yes! '+A+an[1]+' can '+w[0].toLowerCase()+'. Now '+w[3].replace('a X',a+an[1])+'!','అవును! '+an[2]+' '+w[5]+'. ఇప్పుడు '+w[4].replace('X',an[2])+'!');
  const n=opts.length,wd=.9/n-.03;items=opts.map((o,i)=>({x:.05+(i+.5)*.9/n,y:.8,w:wd,h:.15,c:HG_COL[(i+1)%8],l:HG_MVW[o][2]+' '+hgT(HG_MVW[o][0],HG_MVW[o][1]),ans:o}))}
 else{tf=hgUnused(HG_TF,'tf');right=tf[0]?'T':'F';q=hgT('True or false?','నిజమా, తప్పా?');why=hgT(tf[3],tf[4]);
  items=[{x:.26,y:.8,w:.42,h:.18,c:'#43A047',l:'✅ '+hgT('TRUE','నిజం'),ans:'T'},{x:.74,y:.8,w:.42,h:.18,c:'#E53935',l:'❌ '+hgT('FALSE','తప్పు'),ans:'F'}]}
 HG.items=items.map(it=>Object.assign(it,{born:now,life:1e9}));HG.q={right,why,an,tf,wait:0};
 document.getElementById('hgQ').textContent=(kid?'🤸 ':'🤔 ')+q;sayFree(kid?q:hgT(tf[1],tf[2])+' '+q,LLANG)}
function hgMoveDraw(c,W,H,M){const q=HG.q;if(!q)return;c.fillStyle='#ffffff14';hgRR(c,W*.04,H*.14,W*.92,H*.52,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 if(q.an){c.font=`${Math.round(Math.min(M*.26,H*.2))}px system-ui,"Noto Color Emoji"`;c.fillStyle='#fff';c.fillText(q.an[0],W/2,H*.34);
  c.font=`900 ${Math.round(M*.08)}px system-ui,"Noto Sans Telugu"`;c.fillStyle=q.done?'#FFD54F':'#fff';c.fillText(hgT(q.an[1],q.an[2])+(q.done?' · '+hgT(HG_MVW[q.right][0],HG_MVW[q.right][1])+'!':''),W/2,H*.56);return}
 if(!q.tf)return;const t=hgT(q.tf[1],q.tf[2]);let fs=M*.085,L;for(let k=0;k<8;k++){c.font=`900 ${fs}px system-ui,"Noto Sans Telugu"`;L=hgWrapText(c,t,W*.82);if(L.length*fs*1.35<H*.4)break;fs*=.88}
 c.fillStyle=q.done?'#FFD54F':'#fff';L.forEach((s,i)=>c.fillText(s,W/2,H*.4+(i-(L.length-1)/2)*fs*1.35));
 c.font=`800 ${Math.round(M*.04)}px system-ui,"Noto Sans Telugu"`;c.fillStyle='#ffffffaa';c.fillText(hgT('⬅ jump left = TRUE · jump right = FALSE ➡','⬅ ఎడమకు దూకు = నిజం · కుడికి దూకు = తప్పు ➡'),W/2,H*.63)}
