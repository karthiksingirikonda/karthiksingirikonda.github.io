/* 🏠 Home Game "ruler" – loaded on demand by home.js (needs home/hg.js first). */
/* 📏 How Long?: measure things with blocks and a ruler. Stomp the answer.
   Ditya: a pencil (or worm, ribbon…) lies on a row of blocks – how many blocks long? (trap: it does NOT start at the first block, so counting
   from the first block gives too many), and a toy ruler from 0 – how long? (trap: counting the lines, not the jumps – one too many). The choices are read out.
   Yuvaan: a real ruler – the thing does not start at 0 (end − start; traps: the end number, counting lines), ends at a half (½ cm),
   millimetres (1 cm = 10 mm; traps: only the cm, cm + mm added), and two things on the same ruler – how much longer?
   (trap: comparing only the ends – the shorter one may reach further because it starts later). After the answer the jumps are counted on the ruler. */
const HG_RUO=[['pencil','పెన్సిల్','#FDD835','p'],['crayon','క్రేయాన్','#E53935','p'],['worm','వానపాము','#9CCC65','w'],['ribbon','రిబ్బన్','#EC407A','r'],['straw','స్ట్రా','#29B6F6','r']];
const hgRuH=x=>x%1?(Math.floor(x)?Math.floor(x)+'½':'½'):String(x);   // 5.5 → "5½"
const hgRuCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function hgRuOpts(r,tr){const o=[String(r)];tr.forEach(t=>{t=String(t);if(o.length<3&&o.indexOf(t)<0&&parseFloat(t)>0)o.push(t)});return o.map(v=>({l:v,ans:v}))}
function hgRulerQ(){if(!HG)return;const kid=HG.kid,r=Math.random(),cm=hgT('cm','సెం.మీ'),mm=hgT('mm','మి.మీ');let Q;
 const nm=o=>hgT(o[0],o[1]),seq=n=>[...Array(n)].map((x,i)=>i+1).join(', ');
 if(kid){const o=hgPick(HG_RUO,1)[0],n=nm(o);
  if(r<.5){const N=8,L=hgRnd(2,5),s=Math.random()<.75?hgRnd(1,N-L):0;
   Q={ty:'blocks',N,s,L,obj:[{o,a:s,b:s+L}],right:String(L),opts:hgRuOpts(L,[s+L,L+1,L-1,L+2]),q:hgT('How many blocks long is the '+n+'?',n+' పొడవు ఎన్ని బ్లాకులు?'),
    say:hgT('Count the blocks under the '+n+'. How many blocks long is it?',n+' కింద ఉన్న బ్లాకులు లెక్కపెట్టు. దాని పొడవు ఎన్ని బ్లాకులు?'),
    why:s?hgT('Count only the blocks under the '+n+': '+seq(L)+'. It is '+L+' blocks long. It starts at block '+(s+1)+', so the first '+(s===1?'block does':s+' blocks do')+' not count!',
      n+' కింద ఉన్న బ్లాకులే లెక్కపెట్టు: '+seq(L)+'. దాని పొడవు '+L+' బ్లాకులు. అది '+(s+1)+'వ బ్లాకు దగ్గర మొదలవుతుంది, కాబట్టి ముందున్న '+(s===1?'బ్లాకు లెక్కలోకి రాదు!':s+' బ్లాకులు లెక్కలోకి రావు!'))
     :hgT('Count the blocks under the '+n+': '+seq(L)+'. It is '+L+' blocks long!',n+' కింద ఉన్న బ్లాకులు లెక్కపెట్టు: '+seq(L)+'. దాని పొడవు '+L+' బ్లాకులు!'),
    dt:L+' '+hgT('blocks','బ్లాకులు')}}
  else{const L=hgRnd(2,9);
   Q={ty:'zero',M:10,tk:'c',obj:[{o,a:0,b:L}],right:String(L),opts:hgRuOpts(L,[L+1,L-1,L+2]),q:hgT('How long is the '+n+'?',n+' పొడవు ఎంత?'),
    say:hgT('The '+n+' starts at 0. Where does it end? How long is it?',n+' 0 దగ్గర మొదలవుతుంది. ఎక్కడ ఆగుతుంది? దాని పొడవు ఎంత?'),
    why:hgT('It starts at 0 and ends at '+L+'. Count the jumps, not the lines: '+seq(L)+'. The '+n+' is '+L+' centimetres long!','అది 0 దగ్గర మొదలై '+L+' దగ్గర ఆగుతుంది. గీతలు కాదు, గెంతులు లెక్కపెట్టు: '+seq(L)+'. '+n+' పొడవు '+L+' సెంటీమీటర్లు!'),
    dt:L+' '+cm}}}
 else{const t=r<.3?'start':r<.5?'half':r<.72?'mm':'diff';
  if(t==='diff'){const[o1,o2]=hgPick(HG_RUO,2),n1=nm(o1),n2=nm(o2);let L1,L2,a1,a2,b1,b2,d;
   do{L1=hgRnd(5,9);L2=hgRnd(2,L1-1);a1=hgRnd(0,4);a2=hgRnd(a1+1,15-L2);b1=a1+L1;b2=a2+L2;d=L1-L2}while(b1>15||Math.abs(b1-b2)===d);
   Q={ty:'diff',M:15,tk:'c',obj:[{o:o1,a:a1,b:b1},{o:o2,a:a2,b:b2}],L1,L2,d,right:String(d),opts:hgRuOpts(d,[Math.abs(b1-b2),L1,d+1,L2,d+2]),
    q:hgT('How many cm longer is the '+n1+' than the '+n2+'?',n2+' కంటే '+n1+' ఎన్ని సెం.మీ ఎక్కువ పొడవు?'),
    say:hgT('Both are on the same ruler. How many centimetres longer is the '+n1+' than the '+n2+'?','రెండూ ఒకే స్కేలు మీద ఉన్నాయి. '+n2+' కంటే '+n1+' ఎన్ని సెంటీమీటర్లు ఎక్కువ పొడవు?'),
    why:hgT(hgRuCap(n1)+': '+b1+' − '+a1+' = '+L1+' cm. '+hgRuCap(n2)+': '+b2+' − '+a2+' = '+L2+' cm. '+L1+' − '+L2+' = '+d+' cm longer.'+(b2>b1?' The '+n2+' reaches further, but it starts later!':''),
     n1+': '+b1+' − '+a1+' = '+L1+' సెం.మీ. '+n2+': '+b2+' − '+a2+' = '+L2+' సెం.మీ. '+L1+' − '+L2+' = '+d+' సెం.మీ ఎక్కువ.'+(b2>b1?' '+n2+' ఇంకా దూరం దాకా ఉంది, కానీ అది తర్వాత మొదలవుతుంది!':'')),
    dt:L1+' − '+L2+' = '+d+' '+cm}}
  else{const o=hgPick(HG_RUO,1)[0],n=nm(o);
   if(t==='start'){const L=hgRnd(3,9),a=hgRnd(1,Math.min(6,15-L)),b=a+L;
    Q={ty:t,M:15,tk:'c',obj:[{o,a,b}],right:String(L),opts:hgRuOpts(L,[b,L+1,L-1]),q:hgT('How many cm long is the '+n+'?',n+' పొడవు ఎన్ని సెం.మీ?'),
     say:hgT('The '+n+' does not start at 0! Look at both ends. How many centimetres long is it?',n+' 0 దగ్గర మొదలవలేదు! రెండు చివర్లూ చూడు. దాని పొడవు ఎన్ని సెంటీమీటర్లు?'),
     why:hgT('The '+n+' starts at '+a+' and ends at '+b+'. '+b+' − '+a+' = '+L+' cm. Not '+b+' – it does not start at 0!',n+' '+a+' దగ్గర మొదలై '+b+' దగ్గర ఆగుతుంది. '+b+' − '+a+' = '+L+' సెం.మీ. '+b+' కాదు – అది 0 దగ్గర మొదలవలేదు!'),
     dt:b+' − '+a+' = '+L+' '+cm}}
   else if(t==='half'){const a=hgRnd(1,5),L=hgRnd(2,7),b=a+L+.5,R=hgRuH(L+.5);
    Q={ty:t,M:15,tk:'h',obj:[{o,a,b}],right:R,opts:hgRuOpts(R,[hgRuH(b),String(L),hgRuH(L+1.5),String(L+1),hgRuH(L-.5)]),q:hgT('How many cm long is the '+n+'?',n+' పొడవు ఎన్ని సెం.మీ?'),
     say:hgT('Look at both ends – one end is between two numbers. How many centimetres long is the '+n+'?','రెండు చివర్లూ చూడు – ఒక చివర రెండు అంకెల మధ్యలో ఉంది. '+n+' పొడవు ఎన్ని సెంటీమీటర్లు?'),
     why:hgT('The '+n+' goes from '+a+' to '+hgRuH(b)+'. '+hgRuH(b)+' − '+a+' = '+R+' cm. The middle line between two numbers is a half.',n+' '+a+' నుంచి '+hgRuH(b)+' దాకా ఉంది. '+hgRuH(b)+' − '+a+' = '+R+' సెం.మీ. రెండు అంకెల మధ్యలోని గీత సగం.'),
     dt:hgRuH(b)+' − '+a+' = '+R+' '+cm}}
   else{const x=hgRnd(2,7),y=hgRnd(1,9),N=10*x+y;
    Q={ty:t,M:8,tk:'m',obj:[{o,a:0,b:x+y/10}],x,y,right:String(N),opts:hgRuOpts(N,[10*x,x+y,N+10]),q:hgT('How many mm long is the '+n+'?',n+' పొడవు ఎన్ని మి.మీ?'),
     say:hgT('Look at the tiny lines. How many millimetres long is the '+n+'?','చిన్న చిన్న గీతలు చూడు. '+n+' పొడవు ఎన్ని మిల్లీమీటర్లు?'),
     why:hgT('1 cm = 10 mm. '+x+' cm = '+10*x+' mm, and '+y+' more tiny '+(y===1?'line':'lines')+' = '+y+' mm. '+10*x+' + '+y+' = '+N+' mm.','1 సెం.మీ = 10 మి.మీ. '+x+' సెం.మీ = '+10*x+' మి.మీ, ఇంకా '+y+' చిన్న '+(y===1?'గీత':'గీతలు')+' = '+y+' మి.మీ. '+10*x+' + '+y+' = '+N+' మి.మీ.'),
     dt:10*x+' + '+y+' = '+N+' '+mm}}}}
 Q.opts=hgPick(Q.opts,3);HG.items=hgPads(Q.opts,kid,4);
 Q.kid=kid;HG.q={right:Q.right,why:Q.why,rq:Q,wait:0};document.getElementById('hgQ').textContent='📏 '+Q.q;
 sayFree(Q.say+(kid?' '+Q.opts.map(o=>o.l).join(', ')+'?':''),LLANG)}
/* one thing to measure, from x1 to x2 exactly (the tip is inside that length) */
function hgRuObj(c,o,x1,x2,y,h){const col=o[2],k=o[3],w=x2-x1;c.save();c.lineWidth=Math.max(1,h*.06);c.strokeStyle='#00000066';
 if(k==='p'){const tp=Math.min(h*1.1,w*.3);c.fillStyle=col;c.fillRect(x1,y-h/2,w-tp,h);c.strokeRect(x1,y-h/2,w-tp,h);
  c.fillStyle='#F5DEB3';c.beginPath();c.moveTo(x2-tp,y-h/2);c.lineTo(x2,y);c.lineTo(x2-tp,y+h/2);c.closePath();c.fill();c.stroke();
  c.fillStyle=o[0]==='pencil'?'#37474F':col;c.beginPath();c.moveTo(x2-tp*.3,y-h*.15);c.lineTo(x2,y);c.lineTo(x2-tp*.3,y+h*.15);c.closePath();c.fill();
  if(o[0]==='pencil'){c.fillStyle='#F48FB1';c.fillRect(x1,y-h/2,Math.min(h*.6,w*.15),h)}else{c.fillStyle='#ffffff55';c.fillRect(x1+w*.15,y-h/2,w*.08,h);c.fillRect(x1+w*.45,y-h/2,w*.08,h)}}
 else if(k==='w'){c.fillStyle=col;hgRR(c,x1,y-h/2,w,h,h/2);c.fill();c.stroke();c.strokeStyle='#558B2F';for(let i=1;i<6;i++){const x=x1+w*i/6;c.beginPath();c.moveTo(x,y-h*.4);c.lineTo(x,y+h*.4);c.stroke()}
  c.fillStyle='#fff';c.beginPath();c.arc(x2-h*.45,y-h*.1,h*.17,0,7);c.fill();c.fillStyle='#000';c.beginPath();c.arc(x2-h*.42,y-h*.1,h*.08,0,7);c.fill()}
 else{c.fillStyle=col;hgRR(c,x1,y-h/2,w,h,h*.25);c.fill();c.stroke();c.save();hgRR(c,x1,y-h/2,w,h,h*.25);c.clip();c.strokeStyle='#ffffff77';c.lineWidth=h*.18;
  for(let x=x1-h;x<x2+h;x+=h*.8){c.beginPath();c.moveTo(x,y+h/2);c.lineTo(x+h,y-h/2);c.stroke()}c.restore()}
 c.restore()}
function hgRuGuide(c,x,y1,y2,M){c.save();c.strokeStyle='#FFD54Fcc';c.lineWidth=Math.max(1,M*.004);c.setLineDash([M*.012,M*.008]);c.beginPath();c.moveTo(x,y1);c.lineTo(x,y2);c.stroke();c.restore()}
/* little hops under the ruler, numbered 1, 2, 3… (a last half hop is marked ½) */
function hgRuHops(c,X,a,b,y,u,M,col){let n=0;c.strokeStyle=col;c.fillStyle=col;c.lineWidth=Math.max(1.5,M*.005);
 for(let p=a;p<b-1e-6;){const e=Math.min(b,p+1);n+=e-p;c.beginPath();c.arc((X(p)+X(e))/2,y,(X(e)-X(p))/2,0,Math.PI);c.stroke();
  const t=e-p<1?'½':String(n);hgFitF(c,t,Math.min(u*.5,M*.04),u*.95,900);c.fillText(t,(X(p)+X(e))/2,y+(X(e)-X(p))/2+Math.min(u*.3,M*.025));p=e}}
function hgRulerDraw(c,W,H,M){const q=HG.q;if(!q||!q.rq)return;const Q=q.rq,y0=H*.14,bh=H*.5,done=!!q.done;
 c.fillStyle='#ffffff14';hgRR(c,W*.04,y0,W*.92,bh,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const X0=W*.1,X1=W*.9,oh=Math.min(bh*.11,W*.075);
 if(Q.ty==='blocks'){const n=Q.N,u=(X1-X0)/n,bs=u*.9,by=y0+bh*.5,top=by-bs/2,oy=top-bh*.16;
  for(let i=0;i<n;i++){const x=X0+i*u+u*.05,under=i>=Q.s&&i<Q.s+Q.L;c.globalAlpha=done&&!under?.35:1;
   c.fillStyle=under&&done?'#FFD54F':'#64B5F6';c.fillRect(x,top,bs,bs);c.fillStyle='#ffffff55';c.fillRect(x,top,bs,bs*.18);c.lineWidth=Math.max(1,M*.004);c.strokeStyle='#0D47A1';c.strokeRect(x,top,bs,bs);
   if(done&&under){c.fillStyle='#1F2A44';hgFitF(c,String(i-Q.s+1),bs*.55,bs*.8,900);c.fillText(String(i-Q.s+1),x+bs/2,by+bs*.04)}}
  c.globalAlpha=1;const x1=X0+Q.s*u,x2=X0+(Q.s+Q.L)*u;hgRuObj(c,Q.obj[0].o,x1,x2,oy,oh);hgRuGuide(c,x1,oy+oh/2,top,M);hgRuGuide(c,x2,oy+oh/2,top,M)}
 else{const u=(X1-X0)/Q.M,X=v=>X0+v*u,ry=y0+bh*.44,rh=bh*.2,big=Q.ty==='zero';
  c.fillStyle='#FFE082';hgRR(c,X0-u*.45,ry,X1-X0+u*.9,rh,M*.01);c.fill();c.lineWidth=Math.max(1,M*.003);c.strokeStyle='#8D6E63';c.stroke();
  c.strokeStyle='#3E2723';for(let v=0;v<=Q.M*10+1e-6;v++){const cmT=v%10===0,hf=v%5===0;if(!cmT&&Q.tk==='c')continue;if(!cmT&&!hf&&Q.tk==='h')continue;
   const len=cmT?rh*.42:hf?rh*.28:rh*.16,x=X(v/10);c.lineWidth=Math.max(1,M*(cmT?.004:.0025));c.beginPath();c.moveTo(x,ry);c.lineTo(x,ry+len);c.stroke()}
  c.fillStyle='#3E2723';for(let v=0;v<=Q.M;v++){hgFitF(c,String(v),big?Math.min(u*.6,rh*.42):Math.min(u*.62,rh*.34),u*.95,800);c.fillText(String(v),X(v),ry+rh*.72)}
  c.fillStyle='#5D4037';hgFitF(c,Q.tk==='m'?'cm · mm':'cm',rh*.22,u*1.6,700);c.textAlign='left';c.fillText(Q.tk==='m'?'cm · mm':'cm',X0-u*.4,ry+rh*.22);c.textAlign='center';
  Q.obj.forEach((ob,i)=>{const oy=ry-bh*(Q.obj.length>1?(i?.12:.29):.15);hgRuObj(c,ob.o,X(ob.a),X(ob.b),oy,oh);hgRuGuide(c,X(ob.a),oy+oh/2,ry,M);hgRuGuide(c,X(ob.b),oy+oh/2,ry,M);
   if(done&&Q.ty==='diff'){const t=(i?Q.L2:Q.L1)+' '+hgT('cm','సెం.మీ');c.fillStyle='#FFD54F';hgFitF(c,t,oh*.8,W*.3,900);const tx=X(ob.a)>W*.35?X(ob.a)-M*.02:X(ob.b)+M*.02;c.textAlign=X(ob.a)>W*.35?'right':'left';c.fillText(t,tx,oy);c.textAlign='center'}});
  if(done&&Q.ty!=='diff'){const ob=Q.obj[0];if(Q.ty==='mm'){hgRuHops(c,X,0,Q.x,ry+rh+bh*.03,u,M,'#FFD54F');
    if(Q.y){const xa=X(Q.x),xb=X(ob.b),yb=ry+rh+bh*.15;c.strokeStyle='#80DEEA';c.lineWidth=Math.max(1.5,M*.005);c.beginPath();c.moveTo(xa,yb-bh*.02);c.lineTo(xa,yb);c.lineTo(xb,yb);c.lineTo(xb,yb-bh*.02);c.stroke();
     c.fillStyle='#80DEEA';const t=Q.y+' '+hgT('mm','మి.మీ');hgFitF(c,t,Math.min(bh*.05,M*.04),W*.3,900);c.fillText(t,Math.min(W*.86,Math.max(W*.14,(xa+xb)/2)),yb+bh*.05)}}
   else hgRuHops(c,X,ob.a,ob.b,ry+rh+bh*.03,u,M,'#FFD54F')}}
 let tt;if(done)tt='✅ '+Q.dt;
 else tt=Q.ty==='blocks'?hgT('👀 Count only the blocks under it!','👀 దాని కింద ఉన్న బ్లాకులే లెక్కపెట్టు!'):Q.ty==='zero'?hgT('👀 Count the jumps, not the lines!','👀 గీతలు కాదు, గెంతులు లెక్కపెట్టు!')
  :Q.ty==='mm'?hgT('🤔 1 cm = 10 mm','🤔 1 సెం.మీ = 10 మి.మీ'):hgT('🤔 Where does it start? Where does it end?','🤔 ఎక్కడ మొదలు? ఎక్కడ ముగింపు?');
 c.fillStyle=done?'#FFD54F':'#ffffffaa';hgFitF(c,tt,done?M*.05:M*.04,W*.84,800);c.fillText(tt,W/2,y0+bh*.95)}
