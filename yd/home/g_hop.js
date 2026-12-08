/* 🏠 Home Game "hop" – loaded on demand by home.js (needs home/hg.js first). */
/* 🐸 hopscotch: hop on the squares in order */
function hgNewHop(){if(!HG)return;const kid=HG.kid,now=performance.now();let seq,q;
 if(kid){const s=Math.floor(Math.random()*20);seq=Math.random()<.5?'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(s,s+5).split(''):[1,2,3,4,5].map(String);q=hgT('Hop in order: ','వరుసగా దూకు: ')+seq.join(' → ')}
 else{const st=[2,3,4,5,10][Math.floor(Math.random()*5)],a=st*(1+Math.floor(Math.random()*4));seq=[0,1,2,3,4,5].map(i=>String(a+i*st));q=hgT('Hop the ','దూకు: ')+st+hgT(' times table up: ',' ఎక్కం పైకి: ')+seq[0]+' → …'}
 const cells=hgPick([[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],seq.length),cw=1/3.2,ch=.3;
 HG.items=seq.map((l,i)=>{const[c,r]=cells[i];return{x:.5+(c-1)*(cw+.02),y:.33+r*(ch+.04),w:cw,h:ch,sq:1,c:HG_COL[i%8],l,born:now,life:1e9,ord:i}});
 HG.q={seq,next:0};document.getElementById('hgQ').textContent=q;hgSayQ(q.replace(/→/g,', '))}
