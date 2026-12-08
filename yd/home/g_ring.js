/* 🏠 Home Game "ring" – loaded on demand by home.js (needs home/hg.js first). */
/* ⭕ Sorting Rings: two rings that overlap (a Venn picture). Things that fit ring A go in A, things that fit ring B go in B,
   things that fit BOTH go in the middle, and things that fit neither stay outside. Stomp the answer.
   Ditya: coloured circles, squares and hearts – a colour ring and a shape ring: where does this one go? which one goes in the middle?
   and the secret rule of a ring (look inside AND outside). Choices are read out.
   Yuvaan: number rings (even, more than 20, 3 times table, has a 7…) and animal rings (can fly / lays eggs – the bat and the penguin are traps),
   which number goes in the middle (the others fit only one ring), and the secret rule – one rule fits everything inside but ALSO something outside (trap!).
   After the answer the thing slides into its place in the rings and glows. */
const HG_RGC=[['red','ఎరుపు','Red'],['blue','నీలం','Blue'],['green','ఆకుపచ్చ','Green'],['yellow','పసుపు','Yellow']];
const HG_RGS=[['circle','గుండ్రం','Circles','గుండ్రాలు'],['square','చతురస్రం','Squares','చతురస్రాలు'],['heart','గుండె బొమ్మ','Hearts','గుండె బొమ్మలు']];
const HG_RGE=[['🔴','🟥','❤️'],['🔵','🟦','💙'],['🟢','🟩','💚'],['🟡','🟨','💛']];   // [colour][shape]
/* Ditya's things: {c,s} → emoji and name */
const hgRgE=o=>HG_RGE[o.c][o.s],hgRgN=o=>hgT(HG_RGC[o.c][0]+' '+HG_RGS[o.s][0],HG_RGC[o.c][1]+' '+HG_RGS[o.s][1]);
/* a Ditya rule: {k:'c'|'s',v} */
const hgRgDL=R=>R.k==='c'?hgT(HG_RGC[R.v][2],HG_RGC[R.v][1]+' రంగు'):hgT(HG_RGS[R.v][2],HG_RGS[R.v][3]),hgRgDF=(R,o)=>o[R.k]===R.v;
/* Yuvaan's number rules: fit, ring label, and a sentence for "yes" / "no" (read out, so no emoji) */
const HG_RGN={
 even:{f:n=>n%2===0,l:['Even numbers','సరి సంఖ్యలు'],y:n=>[n+' is even',n+' సరి సంఖ్య'],no:n=>[n+' is odd',n+' బేసి సంఖ్య']},
 odd:{f:n=>n%2===1,l:['Odd numbers','బేసి సంఖ్యలు'],y:n=>[n+' is odd',n+' బేసి సంఖ్య'],no:n=>[n+' is even',n+' సరి సంఖ్య']},
 gt20:{f:n=>n>20,l:['More than 20','20 కంటే ఎక్కువ'],y:n=>[n+' is more than 20',n+', 20 కంటే ఎక్కువ'],no:n=>n===20?['20 is not MORE than 20 – it is equal','20, 20 కంటే ఎక్కువ కాదు – సమానం']:[n+' is less than 20',n+', 20 కంటే తక్కువ']},
 lt30:{f:n=>n<30,l:['Less than 30','30 కంటే తక్కువ'],y:n=>[n+' is less than 30',n+', 30 కంటే తక్కువ'],no:n=>n===30?['30 is not LESS than 30 – it is equal','30, 30 కంటే తక్కువ కాదు – సమానం']:[n+' is more than 30',n+', 30 కంటే ఎక్కువ']},
 m3:{f:n=>n%3===0,l:['3 times table','3 ఎక్కంలోనివి'],y:n=>[n+' = 3 × '+n/3,n+' = 3 × '+n/3],no:n=>[n+' is not in the 3 times table',n+', 3 ఎక్కంలో లేదు']},
 m4:{f:n=>n%4===0,l:['4 times table','4 ఎక్కంలోనివి'],y:n=>[n+' = 4 × '+n/4,n+' = 4 × '+n/4],no:n=>[n+' is not in the 4 times table',n+', 4 ఎక్కంలో లేదు']},
 m5:{f:n=>n%5===0,l:['5 times table','5 ఎక్కంలోనివి'],y:n=>[n+' = 5 × '+n/5,n+' = 5 × '+n/5],no:n=>[n+' is not in the 5 times table',n+', 5 ఎక్కంలో లేదు']},
 m10:{f:n=>n%10===0,l:['Ends in 0','చివర 0 ఉన్నవి'],y:n=>[n+' ends in 0',n+' చివర 0 ఉంది'],no:n=>[n+' does not end in 0',n+' చివర 0 లేదు']},
 d7:{f:n=>String(n).indexOf('7')>=0,l:['Has the digit 7','7 అంకె ఉన్నవి'],y:n=>[n+' has a 7 in it',n+' లో 7 అంకె ఉంది'],no:n=>n%7===0?[n+' is in the 7 times table, but it has no 7 digit',n+' 7 ఎక్కంలో ఉంది, కానీ దానిలో 7 అంకె లేదు']:[n+' has no 7 in it',n+' లో 7 అంకె లేదు']}};
const HG_RGNUM=Array.from({length:50},(x,i)=>i+1);
/* Yuvaan's animal rings: A can fly, B lays eggs. [emoji, en, te, fly, eggs, extra en, extra te] */
const HG_RGA=[['🦜','A parrot','చిలుక',1,1],['🦅','An eagle','గద్ద',1,1],['🦉','An owl','గుడ్లగూబ',1,1],['🦢','A swan','హంస',1,1],['🦋','A butterfly','సీతాకోకచిలుక',1,1],['🕊️','A dove','పావురం',1,1],
 ['🦇','A bat','గబ్బిలం',1,0,'Baby bats are born, not hatched, and drink milk.','గబ్బిలం పిల్లలు గుడ్డు నుంచి కాదు, నేరుగా పుట్టి పాలు తాగుతాయి.'],
 ['🐧','A penguin','పెంగ్విన్',0,1,'Penguins swim instead of flying.','పెంగ్విన్లు ఎగరవు, ఈదుతాయి.'],['🐊','A crocodile','మొసలి',0,1],['🐢','A turtle','తాబేలు',0,1],['🐸','A frog','కప్ప',0,1],['🐌','A snail','నత్త',0,1],
 ['🐶','A dog','కుక్క',0,0],['🐄','A cow','ఆవు',0,0],['🐘','An elephant','ఏనుగు',0,0],['🐱','A cat','పిల్లి',0,0],['🐒','A monkey','కోతి',0,0]];
/* regions: 'a' only A, 'b' only B, 'ab' both (middle), 'o' outside */
const hgRgReg=(a,b)=>a&&b?'ab':a?'a':b?'b':'o';
const HG_RGRC={a:'#FB8C00',b:'#8E24AA',ab:'#43A047',o:'#607D8B'};
function hgRgPad(r,kid,A,B){const L={a:hgT('⬅️ Only '+(kid?A[0].toLowerCase()+A.slice(1):'A'),'⬅️ '+(kid?A:'A')+' మాత్రమే'),b:hgT('➡️ Only '+(kid?B[0].toLowerCase()+B.slice(1):'B'),'➡️ '+(kid?B:'B')+' మాత్రమే'),
  ab:kid?hgT('🤝 Middle – both','🤝 మధ్యలో – రెండూ'):hgT('🤝 A and B – middle','🤝 A, B రెండూ – మధ్యలో'),o:kid?hgT('🚫 Outside','🚫 బయట'):hgT('🚫 Neither – outside','🚫 దేనిలోనూ కాదు – బయట')}[r];return{l:L,ans:r,c:HG_RGRC[r]}}
const hgRgEnd=r=>({ab:hgT('Both rings – the middle!','రెండు వలయాల్లోనూ – మధ్యలో!'),a:hgT('Only A!','A మాత్రమే!'),b:hgT('Only B!','B మాత్రమే!'),o:hgT('Neither ring – outside!','ఏ వలయంలోనూ కాదు – బయట!')})[r];
/* the 2 wrong regions: the ones next to the right one first (one rule changed) */
function hgRgWrong(r){const nb={ab:['a','b'],a:['ab','o'],b:['ab','o'],o:['a','b']}[r];return hgPick(nb,2)}
/* a Yuvaan pair of number rules where every region has at least 2 numbers (so no rule hides inside the other) */
function hgRgPair(){const ks=Object.keys(HG_RGN);for(let t=0;t<200;t++){const[a,b]=hgPick(ks,2),A=HG_RGN[a],B=HG_RGN[b],reg={a:[],b:[],ab:[],o:[]};
  HG_RGNUM.forEach(n=>reg[hgRgReg(A.f(n),B.f(n))].push(n));if(Object.values(reg).every(x=>x.length>=2))return{a,b,A,B,reg}}return null}
function hgRingQ(){if(!HG)return;const kid=HG.kid;let Q;const r=Math.random();
 if(kid){
  if(r<.45){/* where does this one go? colour ring + shape ring */
   const A={k:'c',v:hgRnd(0,3)},B={k:'s',v:hgRnd(0,2)},want=hgPick(['ab','a','b','o'],1)[0],inA=want==='ab'||want==='a',inB=want==='ab'||want==='b';
   const it={c:inA?A.v:(A.v+hgRnd(1,3))%4,s:inB?B.v:(B.v+hgRnd(1,2))%3};
   const reg=hgRgReg(hgRgDF(A,it),hgRgDF(B,it)),AL=hgRgDL(A),BL=hgRgDL(B),Bs=HG_RGS[B.v],Cn=HG_RGC[A.v],nm=hgRgN(it);
   const ex=hgRgDEx(A,B,[it]),opts=['a','b','ab','o'].filter(x=>x===reg||hgRgWrong(reg).indexOf(x)>=0).map(x=>hgRgPad(x,kid,AL,BL));
   Q={ty:'where',A,B,AL,BL,it,reg,ex,right:reg,opts,q:hgT('Where does '+hgRgE(it)+' go?',hgRgE(it)+' ఎక్కడికి వెళ్తుంది?'),
    say:hgT('Where does the '+nm+' go?','ఈ '+nm+' ఎక్కడికి వెళ్తుంది?'),
    why:reg==='ab'?hgT('It is '+Cn[0]+' AND it is a '+Bs[0]+' – so it goes in both rings: the middle!','అది '+Cn[1]+' రంగు, '+Bs[1]+' కూడా – అందుకే రెండు వలయాల్లోనూ: మధ్యలో!')
     :reg==='a'?hgT('It is '+Cn[0]+', but it is not a '+Bs[0]+' – so only the '+Cn[0]+' ring!','అది '+Cn[1]+' రంగు, కానీ '+Bs[1]+' కాదు – అందుకే '+Cn[1]+' వలయంలో మాత్రమే!')
     :reg==='b'?hgT('It is a '+Bs[0]+', but it is not '+Cn[0]+' – so only the '+Bs[2].toLowerCase()+' ring!','అది '+Bs[1]+', కానీ '+Cn[1]+' రంగు కాదు – అందుకే '+Bs[3]+' వలయంలో మాత్రమే!')
     :hgT('It is not '+Cn[0]+' and it is not a '+Bs[0]+' – so it stays outside both rings!','అది '+Cn[1]+' రంగు కాదు, '+Bs[1]+' కూడా కాదు – అందుకే రెండు వలయాల బయటే!')}}
  else if(r<.7){/* which one goes in the middle? */
   const A={k:'c',v:hgRnd(0,3)},B={k:'s',v:hgRnd(0,2)},both={c:A.v,s:B.v},oa={c:A.v,s:(B.v+hgRnd(1,2))%3},ob={c:(A.v+hgRnd(1,3))%4,s:B.v},AL=hgRgDL(A),BL=hgRgDL(B),Bs=HG_RGS[B.v],Cn=HG_RGC[A.v];
   const pad=(o,k)=>({l:hgRgE(o)+' '+hgRgN(o).replace(/^./,ch=>ch.toUpperCase()),ans:k});
   Q={ty:'middle',A,B,AL,BL,it:both,reg:'ab',ex:hgRgDEx(A,B,[both,oa,ob],1),right:'m',opts:[pad(both,'m'),pad(oa,'x'),pad(ob,'y')],
    q:hgT('Which one goes in the MIDDLE?','మధ్యలో ఏది వెళ్తుంది?'),say:hgT('Which one goes in the middle of the two rings?','రెండు వలయాల మధ్యలో ఏది వెళ్తుంది?'),
    why:hgT('The '+hgRgN(both)+' is '+Cn[0]+' AND a '+Bs[0]+' – it fits both rings, so it goes in the middle!','ఆ '+hgRgN(both)+' '+Cn[1]+' రంగు, '+Bs[1]+' కూడా – రెండు వలయాలకూ సరిపోతుంది, అందుకే మధ్యలో!')}}
  else{/* the secret rule: everything inside fits, nothing outside does */
   const k=Math.random()<.5?'c':'s',R={k,v:k==='c'?hgRnd(0,3):hgRnd(0,2)},ok='cs'.replace(k,''),ov=hgPick(ok==='c'?[0,1,2,3]:[0,1,2],3);
   const ins=ov.map(v=>({[k]:R.v,[ok]:v}));let outs=[];for(let t=0;t<80&&outs.length<3;t++){const o={c:hgRnd(0,3),s:hgRnd(0,2)};if(!hgRgDF(R,o)&&!outs.some(x=>x.c===o.c&&x.s===o.s))outs.push(o)}
   const T1={k:ok,v:ins[hgRnd(0,2)][ok]},o2=outs[hgRnd(0,outs.length-1)],T2=k==='c'?{k:'c',v:o2.c}:{k:'s',v:o2.s};   // T1 fits one inside thing, T2 fits an outside thing
   const RN=R.k==='c'?[HG_RGC[R.v][0],HG_RGC[R.v][1]+' రంగు']:[HG_RGS[R.v][2].toLowerCase(),HG_RGS[R.v][3]];
   Q={ty:'rule',R,ins,outs,right:'r',opts:[[R,'r'],[T1,'t1'],[T2,'t2']].map(([x,a])=>({l:'🤔 '+hgRgDL(x),ans:a})),q:hgT('What is the secret rule of the ring?','వలయం రహస్య నియమం ఏమిటి?'),
    say:hgT('Look at the things inside the ring and outside it. What is the secret rule?','వలయం లోపల ఉన్నవీ, బయట ఉన్నవీ చూడు. రహస్య నియమం ఏమిటి?'),
    why:hgT('Everything inside is '+RN[0]+', and nothing outside is '+RN[0]+'. The rule is '+hgRgDL(R)+'!','లోపల ఉన్నవన్నీ '+RN[1]+', బయట ఏదీ '+RN[1]+' కాదు. నియమం: '+hgRgDL(R)+'!')}}}
 else{
  if(r<.3){/* where does this number go? */
   const P=hgRgPair(),want=hgPick(['ab','a','b','o'],1)[0],pool=P.reg[want],trap=pool.filter(n=>n===20||n===30||(P.a==='d7'||P.b==='d7')&&n%7===0&&String(n).indexOf('7')<0);
   const n=trap.length&&Math.random()<.5?trap[hgRnd(0,trap.length-1)]:pool[hgRnd(0,pool.length-1)],ia=P.A.f(n),ib=P.B.f(n),sa=(ia?P.A.y:P.A.no)(n),sb=(ib?P.B.y:P.B.no)(n);
   Q={ty:'where',num:1,P,AL:hgT(P.A.l[0],P.A.l[1]),BL:hgT(P.B.l[0],P.B.l[1]),it:n,reg:want,ex:hgRgNEx(P,[n]),right:want,opts:['a','b','ab','o'].filter(x=>x===want||hgRgWrong(want).indexOf(x)>=0).map(x=>hgRgPad(x,kid)),
    q:hgT('Where does '+n+' go?',n+' ఎక్కడికి వెళ్తుంది?'),say:hgT('Ring A is '+P.A.l[0]+'. Ring B is '+P.B.l[0]+'. Where does '+n+' go?','A వలయం: '+P.A.l[1]+'. B వలయం: '+P.B.l[1]+'. '+n+' ఎక్కడికి వెళ్తుంది?'),
    why:hgT(sa[0]+(ia?', so it is in A. ':', so it is not in A. ')+sb[0]+(ib?', so it is in B. ':', so it is not in B. ')+hgRgEnd(want),
     sa[1]+(ia?', కాబట్టి A లో ఉంది. ':', కాబట్టి A లో లేదు. ')+sb[1]+(ib?', కాబట్టి B లో ఉంది. ':', కాబట్టి B లో లేదు. ')+hgRgEnd(want))}}
  else if(r<.5){/* animals: can fly / lays eggs */
   const want=hgPick(['ab','a','b','o','a','b'],1)[0],pool=HG_RGA.filter(x=>hgRgReg(x[3],x[4])===want),it=pool[hgRnd(0,pool.length-1)];
   Q={ty:'where',ani:1,AL:hgT('Can fly','ఎగరగలవి'),BL:hgT('Lays eggs','గుడ్లు పెట్టేవి'),it,reg:want,ex:hgRgAEx(it),right:want,opts:['a','b','ab','o'].filter(x=>x===want||hgRgWrong(want).indexOf(x)>=0).map(x=>hgRgPad(x,kid)),
    q:hgT('Where does '+it[0]+' go?',it[0]+' ఎక్కడికి వెళ్తుంది?'),say:hgT('Ring A is animals that can fly. Ring B is animals that lay eggs. Where does '+it[1].toLowerCase()+' go?','A వలయం: ఎగరగల జంతువులు. B వలయం: గుడ్లు పెట్టే జంతువులు. '+it[2]+' ఎక్కడికి వెళ్తుంది?'),
    why:hgT(it[1]+(it[3]?' can fly, so it is in A. ':' cannot fly, so it is not in A. ')+(it[4]?'It lays eggs, so it is in B. ':'It does not lay eggs, so it is not in B. ')+(it[5]?it[5]+' ':'')+hgRgEnd(want),
     it[2]+(it[3]?' ఎగరగలదు, కాబట్టి A లో ఉంది. ':' ఎగరలేదు, కాబట్టి A లో లేదు. ')+(it[4]?'అది గుడ్లు పెడుతుంది, కాబట్టి B లో ఉంది. ':'అది గుడ్లు పెట్టదు, కాబట్టి B లో లేదు. ')+(it[6]?it[6]+' ':'')+hgRgEnd(want))}}
  else if(r<.68){/* which number goes in the middle? the others fit only one ring */
   const P=hgRgPair(),m=P.reg.ab[hgRnd(0,P.reg.ab.length-1)],x=P.reg.a[hgRnd(0,P.reg.a.length-1)],y=P.reg.b[hgRnd(0,P.reg.b.length-1)];
   Q={ty:'middle',num:1,P,AL:hgT(P.A.l[0],P.A.l[1]),BL:hgT(P.B.l[0],P.B.l[1]),it:m,reg:'ab',ex:hgRgNEx(P,[m,x,y],1),right:String(m),opts:[m,x,y].map(n=>({l:String(n),ans:String(n)})),
    q:hgT('Which number goes in the MIDDLE?','మధ్యలో ఏ సంఖ్య వెళ్తుంది?'),say:hgT('Ring A is '+P.A.l[0]+'. Ring B is '+P.B.l[0]+'. Which number goes in the middle?','A వలయం: '+P.A.l[1]+'. B వలయం: '+P.B.l[1]+'. మధ్యలో ఏ సంఖ్య వెళ్తుంది?'),
    why:hgT(P.A.y(m)[0]+' and '+P.B.y(m)[0]+' – both rings, the middle! But '+P.B.no(x)[0]+', and '+P.A.no(y)[0]+'.',
     P.A.y(m)[1]+', '+P.B.y(m)[1]+' కూడా – రెండు వలయాలూ, మధ్యలో! కానీ '+P.B.no(x)[1]+'; '+P.A.no(y)[1]+'.')}}
  else{/* the secret rule: one wrong rule fits everything inside, but ALSO a number outside */
   const ks=Object.keys(HG_RGN);let R='m4',T1='even',T2='odd',ins=[8,16,40],outs=[6,9,25];
   for(let t=0;t<300;t++){const[r1,t1]=hgPick(ks,2),F=HG_RGN[r1].f,G=HG_RGN[t1].f,ip=HG_RGNUM.filter(n=>F(n)&&G(n)),tp=HG_RGNUM.filter(n=>!F(n)&&G(n)),op=HG_RGNUM.filter(n=>!F(n));
    if(ip.length<3||!tp.length)continue;const i2=hgPick(ip,3).sort((a,b)=>a-b),tr=tp[hgRnd(0,tp.length-1)],o2=[tr].concat(hgPick(op.filter(n=>n!==tr),2));
    const bad=k=>i2.some(n=>!HG_RGN[k].f(n))||o2.some(n=>HG_RGN[k].f(n)),c2=ks.filter(k=>k!==r1&&k!==t1&&bad(k));if(!c2.length)continue;R=r1;T1=t1;T2=c2[hgRnd(0,c2.length-1)];ins=i2;outs=hgPick(o2,3);break}
   const tr=outs.find(n=>HG_RGN[T1].f(n)),RL=HG_RGN[R].l,TL=HG_RGN[T1].l;
   Q={ty:'rule',num:1,R,ins,outs,right:R,opts:[R,T1,T2].map(k=>({l:'🤔 '+hgT(HG_RGN[k].l[0],HG_RGN[k].l[1]),ans:k})),q:hgT('What is the secret rule of the ring?','వలయం రహస్య నియమం ఏమిటి?'),
    say:hgT('Look at the numbers inside the ring and outside it. What is the secret rule?','వలయం లోపల ఉన్న సంఖ్యలూ, బయట ఉన్నవీ చూడు. రహస్య నియమం ఏమిటి?'),
    why:hgT('Inside: '+ins.join(', ')+' – every one fits '+RL[0]+'. Outside: none fits. Careful: '+tr+' fits '+TL[0]+' too, but it is outside – so that is not the rule!',
     'లోపల: '+ins.join(', ')+' – అన్నీ '+RL[1]+'. బయట: ఏదీ కాదు. జాగ్రత్త: '+tr+' కూడా '+TL[1]+', కానీ అది బయట ఉంది – కాబట్టి అది నియమం కాదు!')}}}
 const opts=Q.ty==='where'?Q.opts:hgPick(Q.opts,3);HG.items=hgPads(opts,kid,2);HG.items.forEach((it,i)=>{if(opts[i].c)it.c=opts[i].c});
 HG.q={right:Q.right,why:Q.why,gq:Q,wait:0};document.getElementById('hgQ').textContent='⭕ '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(o=>o.l.replace(/^\S+\s/,'')).join(', ')+'?':''),LLANG)}
/* example things already in the rings (one per region, never the same as the ones asked about); noMid: keep the middle empty */
function hgRgDEx(A,B,skip,noMid){const ex={};['a','b','ab','o'].forEach(r=>{if(noMid&&r==='ab')return;const c=[];for(let ci=0;ci<4;ci++)for(let si=0;si<3;si++){const o={c:ci,s:si};
  if(hgRgReg(hgRgDF(A,o),hgRgDF(B,o))===r&&!skip.some(x=>x.c===ci&&x.s===si))c.push(o)}if(c.length)ex[r]=[hgRgE(c[hgRnd(0,c.length-1)])]});return ex}
function hgRgNEx(P,skip,noMid){const ex={};['a','b','ab','o'].forEach(r=>{if(noMid&&r==='ab')return;const c=P.reg[r].filter(n=>skip.indexOf(n)<0);if(c.length)ex[r]=[String(c[hgRnd(0,c.length-1)])]});return ex}
function hgRgAEx(it){const ex={};['a','b','ab','o'].forEach(r=>{const c=HG_RGA.filter(x=>x!==it&&hgRgReg(x[3],x[4])===r);if(c.length)ex[r]=[c[hgRnd(0,c.length-1)][0]]});return ex}
/* the board: two overlapping rings (or one big ring for the secret rule), labels above, examples in their places; the thing asked about waits in a box */
function hgRingDraw(c,W,H,M){const q=HG.q;if(!q||!q.gq)return;const Q=q.gq,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now(),wide=W>H*1.2;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const r=Math.min(W*.24,bh*.3),cy=y0+bh*.88-r,cx=wide?W*.56:W/2,fs=Math.min(r*.4,M*.075);   // rings end above the hint line at the bottom of the board
 const thing=(t,x,y,glow)=>{c.fillStyle=glow?'#FFD54F55':'#ffffff1c';c.beginPath();c.arc(x,y,fs*(glow?.95*(1+.06*Math.sin(now/160)):.7),0,7);c.fill();
  const num=/^\d+$/.test(t);c.font=`${num?900:400} ${Math.round(num?fs*.95:fs)}px system-ui,"Noto Color Emoji"`;if(num){c.lineWidth=Math.max(2,M*.006);c.strokeStyle='#1F2A44';c.strokeText(t,x,y)}c.fillStyle='#fff';c.fillText(t,x,y)};
 const tt=done?'✅ '+(Q.ty==='rule'?(Q.num?hgT(HG_RGN[Q.R].l[0],HG_RGN[Q.R].l[1]):hgRgDL(Q.R)):{ab:hgT('Middle – both rings','మధ్యలో – రెండు వలయాలూ'),a:hgT('Only ring A','A వలయం మాత్రమే'),b:hgT('Only ring B','B వలయం మాత్రమే'),o:hgT('Outside both rings','రెండు వలయాల బయట')}[Q.reg])
  :Q.ty==='rule'?hgT('🤔 Check inside AND outside!','🤔 లోపలా, బయటా రెండూ చూడు!'):HG.kid?hgT('👀 Check both rings','👀 రెండు వలయాలూ చూడు'):hgT('🤔 Test it against both rings!','🤔 రెండు నియమాలతోనూ పరీక్షించు!');
 if(Q.ty==='rule'){const R=r*1.2,cy=y0+bh*.86-R,lab=done?(Q.num?hgT(HG_RGN[Q.R].l[0],HG_RGN[Q.R].l[1]):hgRgDL(Q.R)):'?';
  c.fillStyle=done?'#43A04733':'#ffffff10';c.beginPath();c.arc(W/2,cy,R,0,7);c.fill();c.lineWidth=Math.max(3,M*.01);c.strokeStyle=done?'#FFD54F':'#FFB300';c.stroke();
  c.fillStyle=done?'#FFD54F':'#FFE0B2';hgLines(c,lab,W/2,cy-R-Math.max(14,M*.035),W*.8,Math.min(M*.05,30),1);
  const ins=Q.num?Q.ins.map(String):Q.ins.map(hgRgE),outs=Q.num?Q.outs.map(String):Q.outs.map(hgRgE),ip=[[0,-.45],[-.45,.3],[.45,.3]];
  ins.forEach((t,i)=>thing(t,W/2+ip[i][0]*R,cy+ip[i][1]*R,done));
  const ox=Math.min(R+Math.max(M*.09,fs*1.2),W*.42),op=[[-ox,-R*.45],[ox,-R*.45],[-ox,R*.55],[ox,R*.55]];outs.forEach((t,i)=>thing(t,W/2+op[i][0],cy+op[i][1],false));
  c.fillStyle='#ffffff88';c.font=`800 ${Math.round(Math.min(M*.03,16))}px system-ui,"Noto Sans Telugu"`;c.fillText(hgT('inside','లోపల'),W/2,cy+R*.78);
  c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.055:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.95);return}
 const xa=cx-r*.6,xb=cx+r*.6;
 [[xa,'#FB8C00'],[xb,'#8E24AA']].forEach(([x,col])=>{c.fillStyle=col+'26';c.beginPath();c.arc(x,cy,r,0,7);c.fill()});
 [[xa,'#FFB74D'],[xb,'#CE93D8']].forEach(([x,col])=>{c.lineWidth=Math.max(3,M*.009);c.strokeStyle=col;c.beginPath();c.arc(x,cy,r,0,7);c.stroke()});
 const ly=cy-r-Math.max(16,M*.04),lw=r*1.35,lf=Math.min(M*.042,24);
 c.fillStyle='#FFB74D';hgLines(c,(HG.kid?'':'A: ')+Q.AL,xa-r*.25,ly,lw,lf,2);c.fillStyle='#CE93D8';hgLines(c,(HG.kid?'':'B: ')+Q.BL,xb+r*.25,ly,lw,lf,2);
 /* places in each region: slot 0 for the example, slot 1 for the answer */
 const oxL=Math.max(W*.1,xa-r*1.05),oxR=Math.min(W*.9,xb+r*1.05),S={a:[[xa-r*.5,cy-r*.32],[xa-r*.48,cy+r*.36]],b:[[xb+r*.5,cy-r*.32],[xb+r*.48,cy+r*.36]],ab:[[cx,cy-r*.42],[cx,cy+r*.3]],o:wide?[[xa-r*1.4,cy+r*.45],[xb+r*1.4,cy+r*.45]]:[[oxL,cy+r*.88],[oxR,cy+r*.88]]};
 Object.keys(Q.ex).forEach(k=>Q.ex[k].forEach((t,i)=>thing(t,S[k][i][0],S[k][i][1],false)));
 const T=Q.num?String(Q.it):Q.ani?Q.it[0]:hgRgE(Q.it);
 if(done){if(!q.t1)q.t1=now;const k=Math.min(1,(now-q.t1)/700),[tx,ty]=S[Q.reg][Q.ex[Q.reg]?1:0],bx=Q.ty==='middle'?tx:wide?W*.15:W/2,by=Q.ty==='middle'?ty:wide?cy:y0+bh*.12;thing(T,bx+(tx-bx)*k,by+(ty-by)*k,true)}
 else if(Q.ty==='middle'){c.setLineDash([M*.01,M*.008]);c.lineWidth=Math.max(2,M*.005);c.strokeStyle='#FFD54F';c.beginPath();c.arc(S.ab[0][0],S.ab[0][1],fs*.8,0,7);c.stroke();c.setLineDash([]);c.fillStyle='#FFD54F';c.font=`900 ${Math.round(fs*.8)}px system-ui`;c.fillText('?',S.ab[0][0],S.ab[0][1])}
 else{const bx=wide?W*.15:W/2,by=wide?cy:y0+bh*.12,bs=fs*1.7;c.fillStyle='#ffffff1f';hgRR(c,bx-bs/2,by-bs/2,bs,bs,M*.02);c.fill();c.lineWidth=Math.max(2,M*.006);c.strokeStyle='#FFD54F';c.stroke();thing(T,bx,by,false)}
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.055:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
