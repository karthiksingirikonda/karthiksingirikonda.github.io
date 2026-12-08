/* 🏠 Home Game "spell" – loaded on demand by home.js (needs home/hg.js first). */
/* 🪨 spelling stones: hop on the stones in the river to spell the picture (Ditya: 3-letter words shown · Yuvaan: picture only + 2 wrong stones) */
const HG_WK=[['CAT','🐱'],['DOG','🐶'],['SUN','☀️'],['BUS','🚌'],['HEN','🐔'],['CUP','☕'],['COW','🐄'],['EGG','🥚'],['BAT','🦇'],['PIG','🐷'],['ANT','🐜'],['BEE','🐝'],['OWL','🦉'],['FOX','🦊']];
const HG_WY=[['FROG','🐸'],['FISH','🐟'],['KITE','🪁'],['LION','🦁'],['TRAIN','🚆'],['APPLE','🍎'],['TIGER','🐯'],['HOUSE','🏠'],['MANGO','🥭'],['ROBOT','🤖'],['CAMEL','🐫'],['ZEBRA','🦓'],['CLOCK','🕐'],['SNAKE','🐍'],['BREAD','🍞'],['PLANET','🪐'],['ROCKET','🚀'],['PENCIL','✏️'],['GRAPES','🍇'],['TURTLE','🐢']];
function hgNewSpell(){if(!HG)return;const kid=HG.kid,now=performance.now(),[w,pic]=hgPick(kid?HG_WK:HG_WY,1)[0];let ls=w.split('');
 if(!kid)ls=ls.concat(hgPick('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter(c=>w.indexOf(c)<0),2));
 const cols=kid?3:4,cells=hgPick(Array.from({length:cols*2},(_,i)=>[i%cols,Math.floor(i/cols)]),ls.length),cw=kid?.27:.21,ch=Math.min(kid?.3:.27,cw*(HG.cv.width/HG.cv.height)*1.1),sc=['#90A4AE','#A1887F','#B0BEC5','#8D9BA6'];
 HG.items=ls.map((l,i)=>{const[c,r]=cells[i];return{x:(c+.5)/cols,y:.4+r*(ch+.08),w:cw,h:ch,stone:1,c:sc[i%4],l,born:now,life:1e9}});
 HG.q={w,pic,next:0};hgSpellBar();sayFree(kid?hgT('Hop '+ls.join(', ')+'. '+w,ls.join(', ')+' – అక్షరాలు వరుసగా దూకు'):hgT('Spell '+w.toLowerCase(),w.toLowerCase()+' – స్పెల్ చేయి'),LLANG)}
function hgSpellBar(){const q=HG.q,el=document.getElementById('hgQ');if(!el||!q)return;const sh=q.w.split('').map((c,i)=>i<q.next?c:'_').join(' ');el.textContent=q.pic+' '+(HG.kid?q.w+'  ·  ':'')+sh}
