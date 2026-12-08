/* 🏠 Home Game "piano" – loaded on demand by home.js (needs home/hg.js first). */
/* 🎹 floor piano: 8 keys, copy the tune */
function hgPianoSetup(){const now=performance.now();HG.items=HG_NOTES.map((f,i)=>({x:(i+.5)/8,y:.62,w:1/8-.012,h:.6,key:1,c:i%2?'#F5F5F5':'#FFFFFF',l:HG_NN[i],n:i,born:now,life:1e9}));
 HG.q={tune:[],pos:0,len:HG.kid?2:3,listen:true};hgPianoTune()}
function hgPianoTune(){if(!HG)return;const q=HG.q;q.tune=Array.from({length:q.len},()=>Math.floor(Math.random()*(HG.kid?5:8)));q.pos=0;q.listen=true;
 document.getElementById('hgQ').textContent=hgT('Listen…','విను…');let i=0;
 const play=()=>{if(!HG)return;if(i>=q.tune.length){q.listen=false;document.getElementById('hgQ').textContent=hgT('Your turn! Step the same keys','నీ వంతు! అవే మెట్లు తొక్కు');return}
  const k=HG.items[q.tune[i]];hgBeep(HG_NOTES[k.n],.45,'triangle');k.glow=performance.now();i++;HG.tm=setTimeout(play,700)};HG.tm=setTimeout(play,800)}
