/* 🏠 Home Game "fsum" – loaded on demand by home.js (needs home/hg.js first). */
/* 🍎 Fruit Sums: every fruit stands for a secret number – the same fruit is always the same number. Stomp the answer.
   Ditya: "one apple is 2, one banana is 3 – apple plus banana?" (dots help her count; trap: only one of the fruits), and
   "two apples together are 6 – how much is one apple?" (trap: all 6). The choices are read out.
   Yuvaan: a fruit code of 3 lines and a last line to work out (trap: missing that a line has TWO bananas), "two apples are 8,
   apple × banana is 12" (trap: 12 − 4), "apple + banana = 9, apple − banana = 1" (add the two lines; trap: the banana), and
   "apple + banana = 10, two bananas = 6" (trap: 10 − 6). After the answer the value of every fruit is shown under the board. */
/* [emoji, en one, en many, te one, te many] */
const HG_FS=[['🍎','apple','apples','ఆపిల్','ఆపిల్‌లు'],['🍌','banana','bananas','అరటిపండు','అరటిపండ్లు'],['🥭','mango','mangoes','మామిడిపండు','మామిడిపండ్లు'],['🍊','orange','oranges','నారింజ','నారింజలు'],
 ['🍐','pear','pears','బేరిపండు','బేరిపండ్లు'],['🥥','coconut','coconuts','కొబ్బరికాయ','కొబ్బరికాయలు'],['🍓','strawberry','strawberries','స్ట్రాబెర్రీ','స్ట్రాబెర్రీలు'],['🍋','lemon','lemons','నిమ్మకాయ','నిమ్మకాయలు']];
function hgFsOpts(r,tr){const o=[r];tr.concat([r+1,r-1,r+2,r+3]).forEach(t=>{if(o.length<3&&t>0&&o.indexOf(t)<0)o.push(t)});return o.map(v=>({l:String(v),ans:String(v)}))}
function hgFsumQ(){if(!HG)return;const kid=HG.kid;let Q;const r=Math.random(),F=hgPick(HG_FS,3),[A,B,C]=F,o=x=>hgT(x[1][0].toUpperCase()+x[1].slice(1),x[3]);
 /* a line = [tokens, right-hand side, dots]; a token is a fruit (array) or '+', '−', '×' */
 if(kid){
  if(r<.32){/* A + B with a key for each */
   let a=hgRnd(1,4),b=hgRnd(1,4);if(a===b)b=a<4?a+1:a-1;const n=a+b;
   Q={ty:'add',L:[[[A],a,1],[[B],b,1],[[A,'+',B],'?']],val:[[A,a],[B,b]],right:String(n),opts:hgFsOpts(n,[a,b]),q:hgT('How much is '+A[1]+' plus '+B[1]+'?',A[3]+' ప్లస్ '+B[3]+' ఎంత?'),
    say:hgT('One '+A[1]+' is '+a+'. One '+B[1]+' is '+b+'. How much is '+A[1]+' plus '+B[1]+'?','ఒక '+A[3]+' = '+a+'. ఒక '+B[3]+' = '+b+'. '+A[3]+' ప్లస్ '+B[3]+' ఎంత?'),
    why:hgT(a+' and '+b+' make '+n+'. '+o(A)+' plus '+B[1]+' is '+n+'!',a+', '+b+' కలిపితే '+n+'. '+A[3]+' ప్లస్ '+B[3]+' = '+n+'!')}}
  else if(r<.62){/* A + A */
   const a=hgRnd(1,4),n=2*a;
   Q={ty:'add',L:[[[A],a,1],[[A,'+',A],'?']],val:[[A,a]],right:String(n),opts:hgFsOpts(n,[a,n+1]),q:hgT('How much are two '+A[2]+'?','రెండు '+A[4]+' ఎంత?'),
    say:hgT('One '+A[1]+' is '+a+'. How much are two '+A[2]+' together?','ఒక '+A[3]+' = '+a+'. రెండు '+A[4]+' కలిపితే ఎంత?'),
    why:hgT(a+' and '+a+' make '+n+'. Two '+A[2]+' are '+n+'!',a+', '+a+' కలిపితే '+n+'. రెండు '+A[4]+' = '+n+'!')}}
  else{/* A + A = n – how much is one? */
   const h=hgRnd(1,4),n=2*h;
   Q={ty:'half',L:[[[A,'+',A],n,1],[[A],'?']],val:[[A,h]],h,right:String(h),opts:hgFsOpts(h,[n,h+1]),q:hgT('How much is one '+A[1]+'?','ఒక '+A[3]+' ఎంత?'),
    say:hgT('Two '+A[2]+' together are '+n+'. Both are the same. How much is one '+A[1]+'?','రెండు '+A[4]+' కలిపితే '+n+'. రెండూ సమానం. ఒక '+A[3]+' ఎంత?'),
    why:hgT(n+' shared equally by 2: '+h+' and '+h+'. One '+A[1]+' is '+h+'!',n+' ని 2 సమాన భాగాలు చేస్తే: '+h+', '+h+'. ఒక '+A[3]+' = '+h+'!')}}}
 else{const crack=hgT('Crack the code – find the hidden number!','కోడ్ విప్పు – దాగిన సంఖ్య కనిపెట్టు!');
  if(r<.3){/* the fruit chain */
   const a=hgRnd(2,9),b=hgRnd(3,9),c=hgRnd(1,b-1),n=a+b+c;
   Q={ty:'chain',L:[[[A,'+',A,'+',A],3*a],[[A,'+',B,'+',B],a+2*b],[[B,'−',C],b-c],[[C,'+',A,'+',B],'?']],val:[[A,a],[B,b],[C,c]],right:String(n),opts:hgFsOpts(n,[a+3*b+c,a+2*b-c]),
    q:hgT('Crack the code: what is the last line?','కోడ్ విప్పు: ఆఖరి లైన్ ఎంత?'),
    say:hgT('Three '+A[2]+' make '+3*a+'. One '+A[1]+' and two '+B[2]+' make '+(a+2*b)+'. One '+B[1]+' take away one '+C[1]+' is '+(b-c)+'. How much is '+C[1]+' plus '+A[1]+' plus '+B[1]+'?',
     'మూడు '+A[4]+' = '+3*a+'. ఒక '+A[3]+', రెండు '+B[4]+' కలిపి '+(a+2*b)+'. ఒక '+B[3]+' నుంచి ఒక '+C[3]+' తీసేస్తే '+(b-c)+'. '+C[3]+' ప్లస్ '+A[3]+' ప్లస్ '+B[3]+' ఎంత?'),
    why:hgT('3 '+A[2]+' = '+3*a+', so 1 '+A[1]+' = '+a+'. Then 2 '+B[2]+' = '+(a+2*b)+' − '+a+' = '+2*b+', so 1 '+B[1]+' = '+b+'. '+o(B)+' − '+C[1]+' = '+(b-c)+', so 1 '+C[1]+' = '+c+'. Last line: '+c+' + '+a+' + '+b+' = '+n+'.',
     '3 '+A[4]+' = '+3*a+', కాబట్టి 1 '+A[3]+' = '+a+'. తర్వాత 2 '+B[4]+' = '+(a+2*b)+' − '+a+' = '+2*b+', కాబట్టి 1 '+B[3]+' = '+b+'. '+B[3]+' − '+C[3]+' = '+(b-c)+', కాబట్టి 1 '+C[3]+' = '+c+'. ఆఖరి లైన్: '+c+' + '+a+' + '+b+' = '+n+'.')}}
  else if(r<.53){/* times */
   const a=hgRnd(2,6),b=hgRnd(2,9),p=a*b;
   Q={ty:'times',L:[[[A,'+',A],2*a],[[A,'×',B],p],[[B],'?']],val:[[A,a],[B,b]],right:String(b),opts:hgFsOpts(b,[p-a,a]),q:crack,
    say:hgT('Two '+A[2]+' make '+2*a+'. '+o(A)+' times '+B[1]+' is '+p+'. How much is one '+B[1]+'?','రెండు '+A[4]+' = '+2*a+'. '+A[3]+' ఇంటూ '+B[3]+' = '+p+'. ఒక '+B[3]+' ఎంత?'),
    why:hgT('2 '+A[2]+' = '+2*a+', so 1 '+A[1]+' = '+a+'. Then '+a+' × '+B[1]+' = '+p+', and '+a+' × '+b+' = '+p+', so 1 '+B[1]+' = '+b+'.','2 '+A[4]+' = '+2*a+', కాబట్టి 1 '+A[3]+' = '+a+'. తర్వాత '+a+' × '+B[3]+' = '+p+', '+a+' × '+b+' = '+p+', కాబట్టి 1 '+B[3]+' = '+b+'.')}}
  else if(r<.77){/* sum and difference */
   const a=hgRnd(4,9),b=hgRnd(1,a-1);
   Q={ty:'mix',L:[[[A,'+',B],a+b],[[A,'−',B],a-b],[[A],'?']],val:[[A,a],[B,b]],right:String(a),opts:hgFsOpts(a,[b,2*b]),q:crack,
    say:hgT(o(A)+' plus '+B[1]+' is '+(a+b)+'. '+o(A)+' take away '+B[1]+' is '+(a-b)+'. How much is one '+A[1]+'?',A[3]+' ప్లస్ '+B[3]+' = '+(a+b)+'. '+A[3]+' నుంచి '+B[3]+' తీసేస్తే '+(a-b)+'. ఒక '+A[3]+' ఎంత?'),
    why:hgT('Put the two lines together: the '+B[1]+' is added once and taken away once, so 2 '+A[2]+' = '+(a+b)+' + '+(a-b)+' = '+2*a+'. One '+A[1]+' = '+a+' (and the '+B[1]+' is '+b+').','రెండు లైన్లు కలుపు: '+B[3]+'\u200cను ఒకసారి కలిపాం, ఒకసారి తీసేశాం, కాబట్టి 2 '+A[4]+' = '+(a+b)+' + '+(a-b)+' = '+2*a+'. ఒక '+A[3]+' = '+a+' ('+B[3]+' = '+b+').')}}
  else{/* swap in */
   const a=hgRnd(4,9),b=hgRnd(1,a-1);
   Q={ty:'swap',L:[[[A,'+',B],a+b],[[B,'+',B],2*b],[[A],'?']],val:[[A,a],[B,b]],right:String(a),opts:hgFsOpts(a,[a-b,b]),q:crack,
    say:hgT(o(A)+' plus '+B[1]+' is '+(a+b)+'. Two '+B[2]+' make '+2*b+'. How much is one '+A[1]+'?',A[3]+' ప్లస్ '+B[3]+' = '+(a+b)+'. రెండు '+B[4]+' = '+2*b+'. ఒక '+A[3]+' ఎంత?'),
    why:hgT('2 '+B[2]+' = '+2*b+', so 1 '+B[1]+' = '+b+'. Then 1 '+A[1]+' = '+(a+b)+' − '+b+' = '+a+'.','2 '+B[4]+' = '+2*b+', కాబట్టి 1 '+B[3]+' = '+b+'. తర్వాత 1 '+A[3]+' = '+(a+b)+' − '+b+' = '+a+'.')}}}
 const opts=hgPick(Q.opts,3);HG.items=hgPads(opts,kid,7);
 HG.q={right:Q.right,why:Q.why,fq:Q,wait:0};document.getElementById('hgQ').textContent='🍎 '+Q.q;
 sayFree(Q.say+(kid?' '+opts.map(x=>x.l).join(', ')+'?':''),LLANG)}
function hgFsEm(c,e,x,y,s){c.fillStyle='#000';c.font=`${Math.round(s)}px system-ui,"Noto Color Emoji"`;c.fillText(e,x,y)}
/* v dots in rows of 4, centred at (x, y), gap d; split → two equal rows (the second one gold): one row for each fruit */
function hgFsDots(c,v,x,y,d,col,split){const per=split?v/2:4,rows=Math.ceil(v/per);for(let i=0;i<v;i++){const row=Math.floor(i/per),k=i%per,inRow=Math.min(per,v-row*per);
 c.fillStyle=split&&row?'#FFD54F':col;c.beginPath();c.arc(x+(k-(inRow-1)/2)*d,y+(row-(rows-1)/2)*d,d*.38,0,7);c.fill()}}
function hgFsumDraw(c,W,H,M){const q=HG.q;if(!q||!q.fq)return;const Q=q.fq,y0=H*.14,bh=H*.5,done=!!q.done,now=performance.now(),gl=.55+.45*Math.sin(now/160);
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const L=Q.L,n=L.length,kid=HG.kid,area=bh*(kid?.74:.78),rh=Math.min(area/n,bh*.26),top=y0+bh*.06+(area-n*rh)/2,U=ln=>ln[0].reduce((t,k)=>t+(typeof k==='string'?.62:1),0)+.62+1.4+(ln[2]?1.45:0);
 const s=Math.min(rh*.66,W*.86/Math.max(...L.map(U)),M*.12);
 L.forEach((ln,j)=>{const y=top+rh*(j+.5),ask=ln[1]==='?',w=U(ln)*s;let x=W/2-w/2;
  if(ask){c.fillStyle='#ffffff10';hgRR(c,W*.06,y-rh*.46,W*.88,rh*.92,rh*.2);c.fill()}
  for(const k of ln[0]){if(typeof k==='string'){c.fillStyle='#fff';c.font=`900 ${Math.round(s*.62)}px system-ui`;c.fillText(k,x+s*.31,y);x+=s*.62}else{hgFsEm(c,k[0],x+s*.5,y,s*.9);x+=s}}
  c.fillStyle='#fff';c.font=`900 ${Math.round(s*.62)}px system-ui`;c.fillText('=',x+s*.31,y);x+=s*.62;
  const rv=ask?(done?Q.right:'?'):String(ln[1]);
  if(ask&&done){c.globalAlpha=gl;c.fillStyle='#FFD54F55';c.beginPath();c.arc(x+s*.7,y,s*.6,0,7);c.fill();c.globalAlpha=1}
  c.fillStyle=ask?'#FFD54F':'#FFE082';hgFitF(c,rv,s*.72,s*1.35,900);c.fillText(rv,x+s*.7,y);x+=s*1.4;
  if(ln[2])hgFsDots(c,+ln[1],x+s*.7,y,s*.32,'#81D4FA',Q.ty==='half'&&done)
  if(ask&&done&&kid&&Q.ty==='add'){/* the dots of each fruit under the answer line */
   let xx=W/2-w/2;for(const k of ln[0]){if(typeof k==='string'){xx+=s*.62;continue}const v=(Q.val.find(p=>p[0]===k)||[0,0])[1];hgFsDots(c,v,xx+s*.5,y+s*.66,s*.24,'#81D4FA');xx+=s}}});
 let tt;if(done)tt='✅ '+Q.val.map(p=>p[0][0]+' = '+p[1]).join('   ');
 else if(kid)tt=Q.ty==='half'?hgT('👀 Both are the same – share the dots','👀 రెండూ సమానం – చుక్కలు పంచు'):hgT('👀 Count the dots of each fruit','👀 ఒక్కో పండు చుక్కలు లెక్కపెట్టు');
 else tt=Q.ty==='chain'?hgT('🤔 Start with the line of one kind of fruit','🤔 ఒకే రకం పండ్లు ఉన్న లైన్‌తో మొదలుపెట్టు'):hgT('🤔 Same fruit = same number','🤔 ఒకే పండు = ఒకే సంఖ్య');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.055:M*.042,W*.84,800);c.fillText(tt,W/2,y0+bh*.93)}
