/* 🏠 Home Game "beat" – loaded on demand by home.js (needs home/hg.js first). */
/* 🥁 Drum Beats: the drum flashes (with a tap sound) – no audio files. Ditya counts the beats and stomps the number, then claps them back · Yuvaan watches a rhythm of beats (●) and rests (○) on a row of slots and stomps the matching pattern; near-miss patterns are the traps, rhythms get longer as he scores. A wrong stomp plays the rhythm again. */
function hgBeatQ(){if(!HG)return;const kid=HG.kid,now=performance.now();let right,opts,q,why,pat,lab;
 if(kid){const n=hgRnd(2,6);pat=Array(n).fill(1);right=String(n);const s=new Set([right]);for(const d of hgPick([1,-1,2,-2],4))if(s.size<3&&n+d>0)s.add(String(n+d));opts=hgPick([...s],3);
  q=hgT('Watch the drum! How many beats?','డప్పు చూడు! ఎన్ని దరువులు?');why=hgT('Yes! '+n+' beats. Now clap '+n+' times!','అవును! '+n+' దరువులు. ఇప్పుడు '+n+' సార్లు చప్పట్లు కొట్టు!');lab=o=>'🥁 '+o}
 else{const len=Math.min(7,4+Math.floor(HG.score/9)),key=a=>a.join('');do{pat=Array.from({length:len},(_,i)=>i===0?1:Math.random()<.6?1:0)}while(pat.reduce((a,b)=>a+b,0)<3||pat.every(x=>x));
  const S=new Map([[key(pat),pat]]),beats=pat.reduce((a,b)=>a+b,0);let k=0;
  while(S.size<4&&k++<60){const w=pat.slice(),t=Math.random();if(t<.5){const i=hgRnd(1,len-1);w[i]=1-w[i]}else if(t<.8){const i=hgRnd(1,len-2);[w[i],w[i+1]]=[w[i+1],w[i]]}else w.reverse();if(w[0]&&!S.has(key(w)))S.set(key(w),w)}
  right=key(pat);opts=hgPick([...S.keys()],S.size);q=hgT('Watch the rhythm. Which pattern was it?','లయ చూడు. ఏ వరుస వచ్చింది?');
  why=hgT(beats+' beats and '+(len-beats)+' rests: '+pat.map(x=>x?'beat':'rest').join(', ')+'.',beats+' దరువులు, '+(len-beats)+' విరామాలు: '+pat.map(x=>x?'దరువు':'విరామం').join(', ')+'.');lab=o=>o.split('').map(x=>+x?'●':'○').join(' ')}
 const n=opts.length;HG.items=[];HG.q={right,why,pat,opts,lab,n,wait:0,listen:1,beat:-1,flash:0};document.getElementById('hgQ').textContent='🥁 '+q;sayFree(q,LLANG);HG.tm=setTimeout(()=>hgBeatPlay(HG&&HG.q),1700)}
function hgBeatPads(){const q=HG.q,now=performance.now(),kid=HG.kid,n=q.n;
 HG.items=kid?q.opts.map((o,i)=>({x:.05+(i+.5)*.9/n,y:.82,w:.9/n-.03,h:.14,c:HG_COL[(i+5)%8],l:q.lab(o),born:now,life:1e9,ans:o}))
  :q.opts.map((o,i)=>({x:i%2?.74:.26,y:n>2&&i<2?.73:.85,w:.44,h:.1,c:HG_COL[(i+5)%8],l:q.lab(o),born:now,life:1e9,ans:o}))}
function hgBeatPlay(q){if(!HG||!q||HG.q!==q)return;q.listen=1;q.beat=-1;q.played=0;const kid=HG.kid,gap=kid?750:620;let i=0;
 const tick=()=>{if(!HG||HG.q!==q)return;if(i>=q.pat.length){q.beat=-1;q.listen=0;if(!HG.items.length)hgBeatPads();return}
  q.beat=i;if(q.pat[i]){q.played++;q.flash=performance.now();hgBeep(kid?330:300,.18,'triangle')}i++;HG.tm=setTimeout(tick,gap)};HG.tm=setTimeout(tick,300)}
function hgBeatDraw(c,W,H,M,now){const q=HG.q;if(!q||!q.pat)return;c.fillStyle='#ffffff14';hgRR(c,W*.04,H*.14,W*.92,H*.52,M*.03);c.fill();c.textAlign='center';c.textBaseline='middle';
 const f=q.flash&&now-q.flash<260?1-(now-q.flash)/260:0,R=Math.min(W*.22,H*.13)*(1+f*.18),cx=W/2,cy=H*.32;
 c.fillStyle=f?'#FFD54F':'#8E24AA';c.beginPath();c.arc(cx,cy,R*1.25,0,7);c.globalAlpha=f?.35+f*.4:.25;c.fill();c.globalAlpha=1;
 c.font=`${Math.round(R*1.5)}px system-ui,"Noto Color Emoji"`;c.fillText('🥁',cx,cy);
 const n=q.pat.length,sw=Math.min(W*.84/n,M*.12),y=H*.55,r=sw*.32;
 for(let i=0;i<n;i++){if(HG.kid&&!q.done&&i>=(q.played||0))continue;const x=W/2+(i-(n-1)/2)*sw,show=q.done||HG.kid;c.lineWidth=M*.006;c.strokeStyle=q.beat===i?'#FFD54F':'#ffffff66';
  c.beginPath();c.arc(x,y,r,0,7);if(show){c.fillStyle=q.done?'#FFD54F':'#fff';c.fill()}c.stroke();if(q.beat===i){c.beginPath();c.arc(x,y,r*1.35,0,7);c.stroke()}}
 if(q.listen&&q.beat<0&&!q.done){c.fillStyle='#ffffffaa';c.font=`800 ${Math.round(M*.045)}px system-ui,"Noto Sans Telugu"`;c.fillText(hgT('Get ready…','సిద్ధంగా ఉండు…'),W/2,H*.63)}}
