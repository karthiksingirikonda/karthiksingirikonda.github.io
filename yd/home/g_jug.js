/* 🏠 Home Game "jug" – loaded on demand by home.js (needs home/hg.js first). */
/* 🪣 Fill It Up!: litres, millilitres, mugs and buckets. Stomp the answer.
   Ditya: a bucket is split into equal parts and one mug fills one part – some parts are full already: how many more mugs? (traps: all the
   parts, only the full ones), and a tall bottle and a round pot were filled with cups – which holds more? (trap: the tall one looks bigger;
   count the cups, sometimes they are the same). The choices are read out.
   Yuvaan: read a measuring jug where only some lines have numbers (traps: the next number up, every line taken as 100 ml or 50 ml),
   how many glasses from a 1–3 litre bottle (1 L = 1000 ml; traps: only 1 litre, 1 L taken as 500 ml), juice left after pouring glasses
   (traps: what was poured, only one glass taken away), and the fewest full pours of a jug and a mug to fill a tub exactly
   (trap: using the big jug as often as it fits – the rest may not fit the mug). After the answer the board shows the working. */
const hgJgMl=v=>v+' '+hgT('ml','మి.లీ'),hgJgLt=(L,tel)=>tel?(L===1?'1 లీటరు':L+' లీటర్ల'):(L===1?'1 litre':L+' litres');
/* answer + traps (numbers > 0, no repeats); fills up with ± steps if a trap is the same as the answer */
function hgJgOpts(r,tr,f,st){const o=[r];tr.forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0&&Number.isInteger(t))o.push(t)});st=st||1;
 for(let d=st;o.length<3;d+=st)[r+d,r-d].forEach(t=>{if(o.length<3&&o.indexOf(t)<0&&t>0)o.push(t)});return o.map(v=>({l:f?f(v):String(v),ans:String(v)}))}
function hgJugQ(){if(!HG)return;const kid=HG.kid,r=Math.random(),seq=n=>[...Array(n)].map((x,i)=>i+1).join(', ');let Q;
 if(kid){
  if(r<.55){const N=hgRnd(4,7),k=hgRnd(1,N-2),e=N-k;
   Q={ty:'bucket',N,k,e,right:String(e),opts:hgJgOpts(e,[N,k,e+1,e-1]),q:hgT('How many more mugs to fill the bucket?','బకెట్ నిండాలంటే ఇంకా ఎన్ని మగ్గులు?'),
    say:hgT('One mug of water fills one part of the bucket. '+(k===1?'One part is':k+' parts are')+' full already. How many more mugs to fill it to the top?','ఒక మగ్గు నీళ్ళు బకెట్‌లో ఒక భాగం నింపుతాయి. ఇప్పటికే '+k+' '+(k===1?'భాగం నిండింది':'భాగాలు నిండాయి')+'. పై దాకా నిండాలంటే ఇంకా ఎన్ని మగ్గులు?'),
    why:hgT('Count only the empty parts: '+seq(e)+'. So '+e+' more mugs! The full '+(k===1?'part does':'parts do')+' not need more water.','ఖాళీ భాగాలే లెక్కపెట్టు: '+seq(e)+'. ఇంకా '+e+' మగ్గులు! నిండిన '+(k===1?'భాగానికి':'భాగాలకు')+' ఇంకా నీళ్ళు అక్కర్లేదు.'),
    dt:e+' '+hgT('mugs','మగ్గులు')}}
  else{const t=Math.random();let cb,cp;
   if(t<.25){cb=cp=hgRnd(3,6)}else if(t<.75){cb=hgRnd(2,5);cp=hgRnd(cb+1,7)}else{cp=hgRnd(2,5);cb=hgRnd(cp+1,7)}
   const R=cb===cp?'s':cp>cb?'p':'b',bn=hgT('tall bottle','పొడవు సీసా'),pn=hgT('round pot','గుండ్రని కుండ');
   Q={ty:'more',cb,cp,right:R,opts:hgPick([{l:hgT('Tall bottle','పొడవు సీసా'),ans:'b'},{l:hgT('Round pot','గుండ్రని కుండ'),ans:'p'},{l:hgT('Both the same','రెండూ సమానం'),ans:'s'}],3),
    q:hgT('Which one holds more water?','ఏది ఎక్కువ నీళ్ళు పడుతుంది?'),noRead:1,
    say:hgT('We filled both with cups of water. Count the cups under each one. Which holds more: the tall bottle, the round pot, or both the same?','రెండింటినీ కప్పులతో నీళ్ళు పోసి నింపాం. ఒక్కోదాని కింద కప్పులు లెక్కపెట్టు. ఏది ఎక్కువ పడుతుంది: పొడవు సీసానా, గుండ్రని కుండనా, లేక రెండూ సమానమా?'),
    why:R==='s'?hgT('Both took '+cb+' cups, so they hold the same! One is tall and thin, the other is short and wide.','రెండూ '+cb+' కప్పులు పట్టాయి, కాబట్టి రెండూ సమానం! ఒకటి పొడవుగా సన్నగా, ఇంకొకటి పొట్టిగా వెడల్పుగా ఉంది.')
     :R==='p'?hgT('The pot took '+cp+' cups and the bottle took '+cb+'. '+cp+' is more, so the round pot holds more – even though the bottle is taller!','కుండ '+cp+' కప్పులు పట్టింది, సీసా '+cb+' కప్పులు. '+cp+' ఎక్కువ, కాబట్టి గుండ్రని కుండ ఎక్కువ పడుతుంది – సీసా పొడవుగా ఉన్నా సరే!')
     :hgT('The bottle took '+cb+' cups and the pot took '+cp+'. '+cb+' is more, so the tall bottle holds more. Count the cups – don\'t just look!','సీసా '+cb+' కప్పులు పట్టింది, కుండ '+cp+' కప్పులు. '+cb+' ఎక్కువ, కాబట్టి పొడవు సీసా ఎక్కువ పడుతుంది. కప్పులు లెక్కపెట్టు – చూసి చెప్పకు!'),
    dt:R==='s'?hgT('Both','రెండూ')+': '+cb+' = '+cp:(R==='b'?bn:pn)+': '+(R==='b'?cb:cp)+' > '+(R==='b'?cp:cb)}}}
 else{const t=r<.3?'read':r<.55?'glasses':r<.75?'left':'pours';
  if(t==='read'){const[cap,maj,mn]=hgPick([[1000,200,50],[1000,250,50],[2000,500,100],[1000,200,100],[500,100,25]].filter(x=>x[2]!==25||Math.random()<.4),1)[0];let lv;
   do{lv=mn*hgRnd(1,cap/mn-1)}while(lv%maj===0||lv<maj);
   const lo=Math.floor(lv/maj)*maj,n=(lv-lo)/mn,alt=mn===50||mn===25?100:50,up=lo+maj;
   Q={ty:t,cap,maj,mn,lv,lo,n,right:String(lv),opts:hgJgOpts(lv,[up,lo+n*alt,lv+mn,lv-mn],hgJgMl,mn),q:hgT('How many ml of water are in the jug?','జగ్గులో ఎన్ని మి.లీ నీళ్ళు ఉన్నాయి?'),
    say:hgT('Look where the water stops. Not every line has a number – first work out what one small line is worth!','నీళ్ళు ఎక్కడ ఆగాయో చూడు. ప్రతి గీతకీ అంకె లేదు – ముందు ఒక చిన్న గీత విలువ ఎంతో కనిపెట్టు!'),
    why:hgT('From '+lo+' to '+up+' there are '+maj/mn+' small steps, so one small step is '+mn+' ml. The water is '+n+' '+(n===1?'step':'steps')+' above '+lo+': '+lo+' + '+n*mn+' = '+lv+' ml.',
     lo+' నుంచి '+up+' వరకు '+maj/mn+' చిన్న అడుగులు ఉన్నాయి, కాబట్టి ఒక్కో చిన్న అడుగు '+mn+' మి.లీ. నీళ్ళు '+lo+' పైన '+n+' '+(n===1?'అడుగు':'అడుగులు')+' ఉన్నాయి: '+lo+' + '+n*mn+' = '+lv+' మి.లీ.'),
    dt:lo+' + '+n*mn+' = '+hgJgMl(lv)}}
  else if(t==='glasses'){const[g,L]=hgPick([[100,1],[100,2],[200,2],[200,3],[250,2],[250,3],[500,2],[500,3],[200,1],[250,1]],1)[0],per=1000/g,n=per*L;
   Q={ty:t,g,L,per,n,right:String(n),opts:hgJgOpts(n,[L>1?per:n*2,n/2,n+L,n-1]),q:hgT('How many '+g+' ml glasses can you fill?',g+' మి.లీ గ్లాసులు ఎన్ని నింపవచ్చు?'),
    say:hgT('The bottle has '+hgJgLt(L)+' of juice. Each glass takes '+g+' ml. How many glasses can you fill?','సీసాలో '+hgJgLt(L,1)+' జ్యూస్ ఉంది. ఒక్కో గ్లాసులో '+g+' మి.లీ పడుతుంది. ఎన్ని గ్లాసులు నింపవచ్చు?'),
    why:hgT('1 litre = 1000 ml. '+per+' glasses of '+g+' ml make 1 litre'+(L>1?', and there are '+L+' litres: '+per+' × '+L+' = '+n+' glasses!':'. So '+n+' glasses!'),
     '1 లీటరు = 1000 మి.లీ. '+g+' మి.లీ గ్లాసులు '+per+' కలిస్తే 1 లీటరు'+(L>1?', మొత్తం '+L+' లీటర్లు ఉన్నాయి: '+per+' × '+L+' = '+n+' గ్లాసులు!':'. కాబట్టి '+n+' గ్లాసులు!')),
    dt:L*1000+' ÷ '+g+' = '+n}}
  else if(t==='left'){const L=hgRnd(1,2),g=hgPick([100,200,250],1)[0],k=hgRnd(2,Math.min(5,L*1000/g-1)),T=L*1000,out=k*g,lf=T-out;
   Q={ty:t,L,g,k,T,lf,right:String(lf),opts:hgJgOpts(lf,[out,T-g,lf+g,lf-g],hgJgMl,g),q:hgT('How much juice is left in the bottle?','సీసాలో ఇంకా ఎంత జ్యూస్ మిగిలింది?'),
    say:hgT('A '+L+' litre bottle is full of juice. You pour '+k+' glasses of '+g+' ml each. How many ml are left in the bottle?',(L===1?'1 లీటరు':L+' లీటర్ల')+' సీసా నిండా జ్యూస్ ఉంది. ఒక్కోటి '+g+' మి.లీ చొప్పున '+k+' గ్లాసులు పోశావు. సీసాలో ఇంకా ఎన్ని మి.లీ మిగిలాయి?'),
    why:hgT(k+' × '+g+' = '+out+' ml poured out. '+L+' L = '+T+' ml. '+T+' − '+out+' = '+lf+' ml left'+(lf>1000?' – that is 1 L '+(lf-1000)+' ml.':lf===1000?' – exactly 1 litre.':'.'),
     k+' × '+g+' = '+out+' మి.లీ పోశాం. '+L+' లీ = '+T+' మి.లీ. '+T+' − '+out+' = '+lf+' మి.లీ మిగిలింది'+(lf>1000?' – అంటే 1 లీ '+(lf-1000)+' మి.లీ.':lf===1000?' – సరిగ్గా 1 లీటరు.':'.')),
    dt:T+' − '+out+' = '+hgJgMl(lf)}}
  else{let a,b,N,x,y,m,fq,rm,gw,ok=0;
   for(let z=0;z<300&&!ok;z++){[a,b]=hgPick([[5,2],[4,3],[5,3],[3,2],[7,3],[7,2],[6,4]],1)[0];N=hgRnd(7,16);m=1e9;
    for(let i=0;i*a<=N;i++)if((N-i*a)%b===0&&i+(N-i*a)/b<m){m=i+(N-i*a)/b;x=i;y=(N-i*a)/b}
    if(m===1e9||m<2||N%a===0)continue;fq=Math.floor(N/a);rm=N-fq*a;gw=fq+Math.ceil(rm/b);ok=rm%b!==0||Math.random()<.25}
   const fill=Array(x).fill(a).concat(Array(y).fill(b)),sm=Math.ceil(N/b),bad=rm%b!==0&&fq>0;
   Q={ty:t,a,b,N,x,y,m,fq,rm,right:String(m),opts:hgJgOpts(m,[gw,sm,m+1,m-1]),q:hgT('Fill the '+N+' L tub exactly. Fewest pours?',N+' లీ తొట్టిని సరిగ్గా నింపాలి. అతి తక్కువ ఎన్ని సార్లు పోయాలి?'),
    say:hgT('You have a '+a+' litre jug and a '+b+' litre mug. Every pour must be a full jug or a full mug. What is the fewest number of pours to fill the '+N+' litre tub exactly?',
     'నీ దగ్గర '+a+' లీటర్ల జగ్గు, '+b+' లీటర్ల మగ్గు ఉన్నాయి. ప్రతిసారీ నిండు జగ్గు లేదా నిండు మగ్గే పోయాలి. '+N+' లీటర్ల తొట్టి సరిగ్గా నిండాలంటే అతి తక్కువ ఎన్ని సార్లు పోయాలి?'),
    why:hgT(fill.join(' + ')+' = '+N+'. That is '+m+' pours.'+(bad?' Careful: the '+a+' L jug '+fq+' '+(fq===1?'time':'times')+' leaves '+rm+' L, and the '+b+' L mug can\'t pour exactly '+rm+' L!':''),
     fill.join(' + ')+' = '+N+'. అంటే '+m+' సార్లు.'+(bad?' జాగ్రత్త: '+a+' లీ జగ్గు '+fq+' '+(fq===1?'సారి':'సార్లు')+' పోస్తే '+rm+' లీ మిగులుతుంది, '+b+' లీ మగ్గుతో సరిగ్గా '+rm+' లీ పోయలేం!':'')),
    dt:fill.join(' + ')+' = '+N+' → '+m}}}
 if(!Q.noRead)Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,2);
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,jq:Q,wait:0};document.getElementById('hgQ').textContent='🪣 '+Q.q;
 sayFree(Q.say+(kid&&!Q.noRead?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
const HG_JW='#29B6F6',HG_JW2='#81D4FA';
/* a jug / bottle / glass outline: kind 'j' jug with handle, 'b' bottle with neck, 'g' glass, 'm' mug, 'p' round pot; x = centre, yb = bottom */
function hgJgPot(c,k,x,yb,w,h,fr,M,lab){const lw=Math.max(1.5,M*.005);c.save();c.lineWidth=lw;c.strokeStyle='#ECEFF1';
 const path=()=>{c.beginPath();if(k==='b'){const nw=w*.4,sh=h*.25;c.moveTo(x-nw/2,yb-h);c.lineTo(x-nw/2,yb-h+sh*.5);c.quadraticCurveTo(x-w/2,yb-h+sh*.6,x-w/2,yb-h+sh);c.lineTo(x-w/2,yb);c.lineTo(x+w/2,yb);c.lineTo(x+w/2,yb-h+sh);c.quadraticCurveTo(x+w/2,yb-h+sh*.6,x+nw/2,yb-h+sh*.5);c.lineTo(x+nw/2,yb-h)}
  else if(k==='p'){c.moveTo(x-w*.3,yb-h);c.quadraticCurveTo(x-w*.62,yb-h*.55,x-w*.38,yb);c.lineTo(x+w*.38,yb);c.quadraticCurveTo(x+w*.62,yb-h*.55,x+w*.3,yb-h)}
  else if(k==='g'){c.moveTo(x-w/2,yb-h);c.lineTo(x-w*.38,yb);c.lineTo(x+w*.38,yb);c.lineTo(x+w/2,yb-h)}
  else{c.moveTo(x-w/2,yb-h);c.lineTo(x-w/2,yb);c.lineTo(x+w/2,yb);c.lineTo(x+w/2,yb-h)}};
 if(fr>0){c.save();path();c.closePath();c.clip();const wy=yb-h*Math.min(1,fr)*(k==='b'?1:.97);c.fillStyle=HG_JW;c.fillRect(x-w,wy,w*2,yb-wy+lw);c.fillStyle='#ffffff40';c.fillRect(x-w,wy,w*2,Math.max(1,h*.02));c.restore()}
 path();c.stroke();
 if(k==='j'||k==='m'){c.beginPath();c.moveTo(x+w/2,yb-h*.8);c.bezierCurveTo(x+w/2+w*(k==='m'?.4:.3),yb-h*.8,x+w/2+w*(k==='m'?.4:.3),yb-h*.3,x+w/2,yb-h*.3);c.stroke()}
 if(lab){c.fillStyle='#fff';hgFitF(c,lab,Math.min(h*.3,w*.4,M*.05),w*.9,900);c.fillText(lab,x,yb-h*(k==='b'?.38:.42))}c.restore()}
function hgJugDraw(c,W,H,M){const q=HG.q;if(!q||!q.jq)return;const Q=q.jq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const lw=Math.max(1.5,M*.005),txt=(t,x,y,fs,mw,col,wt)=>{c.fillStyle=col||'#fff';hgFitF(c,t,fs,mw,wt||900);c.fillText(t,x,y)};
 if(Q.ty==='bucket'){const cx=W*.38,yb=y0+bh*.86,hh=bh*.7,wb=Math.min(W*.3,bh*.5),wt=wb*1.4,N=Q.N,xe=t=>wb/2+(wt-wb)/2*t;
  const seg=(i,col)=>{const t0=i/N,t1=(i+1)/N,ya=yb-hh*t0,yb2=yb-hh*t1;c.fillStyle=col;c.beginPath();c.moveTo(cx-xe(t0),ya);c.lineTo(cx+xe(t0),ya);c.lineTo(cx+xe(t1),yb2);c.lineTo(cx-xe(t1),yb2);c.closePath();c.fill()};
  for(let i=0;i<Q.k;i++)seg(i,HG_JW);if(done)for(let i=Q.k;i<N;i++){seg(i,HG_JW2+'aa');txt(String(i-Q.k+1),cx,yb-hh*(i+.5)/N,Math.min(hh/N*.6,M*.06),wb,'#0D47A1')}
  c.lineWidth=lw;c.strokeStyle='#ECEFF1';c.beginPath();c.moveTo(cx-xe(1),yb-hh);c.lineTo(cx-xe(0),yb);c.lineTo(cx+xe(0),yb);c.lineTo(cx+xe(1),yb-hh);c.stroke();
  c.setLineDash([M*.012,M*.008]);for(let i=1;i<N;i++){const t=i/N,y=yb-hh*t;c.beginPath();c.moveTo(cx-xe(t),y);c.lineTo(cx+xe(t),y);c.stroke()}c.setLineDash([]);
  c.beginPath();c.ellipse(cx,yb-hh,xe(1)*.9,Math.min(hh*.2,bh*.11),0,Math.PI*1.05,Math.PI*1.95);c.stroke();
  const mx=W*.78,mw=Math.min(W*.13,bh*.16);hgJgPot(c,'m',mx-mw*.15,y0+bh*.42,mw,mw*1.1,.85,M);
  c.fillStyle='#fff';hgLines(c,hgT('1 mug fills 1 part','1 మగ్గు = 1 భాగం'),mx,y0+bh*.56,W*.3,Math.min(M*.045,bh*.06),2)}
 else if(Q.ty==='more'){const yb=y0+bh*.52,bx=W*.28,px=W*.72,bwid=Math.min(W*.13,bh*.16),pw=Math.min(W*.34,bh*.5);
  const win=Q.right,gb=done&&(win==='b'||win==='s'),gp=done&&(win==='p'||win==='s');
  hgJgPot(c,'b',bx,yb,bwid,bh*.42,.9,M);hgJgPot(c,'p',px,yb,pw,bh*.2,.85,M);
  [[bx,Q.cb,gb],[px,Q.cp,gp]].forEach(([x,n,g])=>{const per=4,cs=Math.min(W*.4/4.8,bh*.085),rows=Math.ceil(n/per);
   for(let i=0;i<n;i++){const r=Math.floor(i/per),inRow=Math.min(per,n-r*per),cx2=x+((i%per)-(inRow-1)/2)*cs*1.15,cy=yb+bh*.06+cs+r*cs*1.15;
    hgJgPot(c,'g',cx2,cy,cs*.8,cs*.85,.8,M);if(done){txt(String(i+1),cx2,cy-cs*.4,cs*.42,cs*.8,'#0D47A1')}}
   if(done){c.strokeStyle=g?'#FFD54F':'#ffffff44';c.lineWidth=M*(g?.01:.005);hgRR(c,x-W*.21,y0+bh*.03,W*.42,bh*.55+cs*(1.2+(rows-1)*1.15),M*.02);c.stroke()}})}
 else if(Q.ty==='read'){const jx=W*.5,yb=y0+bh*.9,jh=bh*.8,jw=Math.min(W*.28,bh*.42),X0=jx-jw/2,steps=Q.cap/Q.mn,u=jh*.92/steps,Y=v=>yb-v/Q.mn*u;
  hgJgPot(c,'j',jx,yb,jw,jh,Q.lv/Q.cap*.92/.97,M);
  c.strokeStyle='#ECEFF1';for(let i=1;i<=steps;i++){const v=i*Q.mn,big=v%Q.maj===0,half=!big&&v%(Q.maj/2)===0&&Q.maj/Q.mn%2===0;c.lineWidth=big?lw*1.4:lw;c.beginPath();c.moveTo(X0,Y(v));c.lineTo(X0+jw*(big?.3:half?.2:.12),Y(v));c.stroke();
   if(big)txt(String(v),X0-W*.07,Y(v),Math.min(u*Q.maj/Q.mn*.5,M*.042),W*.12,'#fff',800)}
  txt(hgT('ml','మి.లీ'),X0-W*.07,Y(Q.cap)-Math.min(bh*.05,M*.04),M*.035,W*.12,'#B0BEC5',800);
  if(done){c.strokeStyle='#FFD54F';c.lineWidth=lw*1.6;c.beginPath();c.moveTo(X0-W*.01,Y(Q.lv));c.lineTo(X0+jw+W*.02,Y(Q.lv));c.stroke();
   for(let i=1;i<=Q.n;i++){const y=Y(Q.lo+i*Q.mn);c.fillStyle='#FFD54F';c.beginPath();c.arc(X0+jw*.2,y,Math.max(2,M*.008),0,7);c.fill();txt(String(i),X0+jw*.34,y,Math.min(u*.9,M*.035),jw*.2,'#FFD54F')}
   c.textAlign='left';txt(hgJgMl(Q.lv),X0+jw+W*.09,Y(Q.lv),M*.045,W*.95-(X0+jw+W*.09),'#FFD54F');c.textAlign='center'}}
 else if(Q.ty==='glasses'){const bwid=Math.min(W*.16,bh*.22),bht=bh*.36,yb=y0+bh*.43;hgJgPot(c,'b',W*.3,yb,bwid,bht,.92,M,Q.L+' '+hgT('L','లీ'));
  txt('÷',W*.47,yb-bht*.4,M*.07,W*.1,'#FFD54F');const gw=Math.min(W*.1,bh*.14);hgJgPot(c,'g',W*.62,yb,gw,gw*1.3,.85,M);txt(hgJgMl(Q.g),W*.62,yb+bh*.05,M*.04,W*.3,'#B0BEC5',800);
  if(!done)txt('= ?',W*.8,yb-bht*.4,M*.07,W*.18,'#FFD54F');
  else{const gs=Math.min(W*.74/(Q.per*1.02+.4),bh*.38/(Q.L*1.35)),top=y0+bh*.53;for(let l=0;l<Q.L;l++){const ry=top+l*gs*1.35;c.fillStyle='#ffffff12';hgRR(c,W*.06,ry-gs*.1,W*.88,gs*1.25,gs*.2);c.fill();
    c.textAlign='left';txt('1 '+hgT('L','లీ'),W*.07,ry+gs*.55,gs*.5,W*.08,'#FFD54F');c.textAlign='center';
    for(let i=0;i<Q.per;i++){const gx=W*.17+(i+.5)*gs*1.02;hgJgPot(c,'g',gx,ry+gs*1.05,gs*.7,gs*.85,.85,M);txt(String(l*Q.per+i+1),gx,ry+gs*.62,gs*.36,gs*.7,'#0D47A1')}}}}
 else if(Q.ty==='left'){const bwid=Math.min(W*.18,bh*.25),bht=bh*.62,yb=y0+bh*.78,bx=W*.22;hgJgPot(c,'b',bx,yb,bwid,bht,done?Q.lf/Q.T:0,M);
  txt(Q.L+' '+hgT('L','లీ'),bx,yb+bh*.06,M*.045,W*.3,'#B0BEC5',800);if(!done)txt('?',bx,yb-bht*.4,bht*.25,bwid,'#FFD54F');else{txt(hgJgMl(Q.lf),bx,yb-bht*.42,M*.042,bwid*1.6,'#FFD54F')}
  c.strokeStyle='#FFD54F';c.lineWidth=lw*1.4;c.beginPath();c.moveTo(W*.36,y0+bh*.35);c.lineTo(W*.44,y0+bh*.35);c.lineTo(W*.42,y0+bh*.33);c.moveTo(W*.44,y0+bh*.35);c.lineTo(W*.42,y0+bh*.37);c.stroke();
  const gs=Math.min(W*.46/Math.min(Q.k,3)/1.15,bh*.2);for(let i=0;i<Q.k;i++){const r=Math.floor(i/3),inRow=Math.min(3,Q.k-r*3),gx=W*.7+((i%3)-(inRow-1)/2)*gs*1.15,gyb=y0+bh*.18+gs*1.05+r*gs*1.55;
   hgJgPot(c,'g',gx,gyb,gs*.8,gs,.85,M);txt(hgJgMl(Q.g),gx,gyb+gs*.25,gs*.3,gs*1.1,'#B0BEC5',800)}}
 else{const yb=y0+bh*.86,tw=Math.min(W*.8,bh*1.2),th=bh*.36,tx=W/2-tw/2,u=tw/Q.N;
  hgJgPot(c,'j',W*.3,y0+bh*.4,Math.min(W*.16,bh*.2),bh*.26,.9,M,Q.a+' '+hgT('L','లీ'));hgJgPot(c,'m',W*.66,y0+bh*.4,Math.min(W*.11,bh*.14),bh*.16,.9,M,Q.b+' '+hgT('L','లీ'));
  c.lineWidth=lw;c.strokeStyle='#ECEFF1';c.strokeRect(tx,yb-th,tw,th);c.setLineDash([M*.006,M*.008]);c.strokeStyle='#ffffff44';for(let i=1;i<Q.N;i++){c.beginPath();c.moveTo(tx+i*u,yb-th);c.lineTo(tx+i*u,yb);c.stroke()}c.setLineDash([]);
  txt(Q.N+' '+hgT('L','లీ'),W/2,yb-th-bh*.05,M*.045,W*.4,'#B0BEC5',800);
  if(done){let p=0;const fill=Array(Q.x).fill(Q.a).concat(Array(Q.y).fill(Q.b));fill.forEach((v,i)=>{c.fillStyle=v===Q.a&&i<Q.x?'#29B6F6':'#26A69A';c.fillRect(tx+p*u+1,yb-th*.9,v*u-2,th*.9-1);
    txt(String(v),tx+(p+v/2)*u,yb-th*.5,Math.min(th*.4,v*u*.6),v*u*.9,'#fff');txt(String(i+1),tx+(p+v/2)*u,yb-th*1.0+Math.min(th*.12,M*.02),Math.min(th*.18,v*u*.4),v*u*.9,'#FFD54F');p+=v})}
  else txt('?',W/2,yb-th/2,th*.5,tw,'#FFD54F')}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='bucket'?hgT('👀 Count only the empty parts!','👀 ఖాళీ భాగాలే లెక్కపెట్టు!'):Q.ty==='more'?hgT('👀 Count the cups – don\'t just look!','👀 కప్పులు లెక్కపెట్టు – చూసి చెప్పకు!')
  :Q.ty==='read'?hgT('🤔 What is one small line worth?','🤔 ఒక చిన్న గీత విలువ ఎంత?'):Q.ty==='pours'?hgT('🤔 Every pour is a full jug or a full mug','🤔 ప్రతిసారీ నిండు జగ్గు లేదా నిండు మగ్గు'):hgT('🤔 1 L = 1000 ml','🤔 1 లీ = 1000 మి.లీ');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
