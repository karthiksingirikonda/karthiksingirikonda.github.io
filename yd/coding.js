/* ---------- 💻 Coding (Wed 2/12/26) – last tile inside 🎮 Games, its own file so it never touches the other game code.
   Yuvaan: 🧭 Maze (15 levels + Surprise maze that never runs out), 🎨 Artist (13 levels), 🛠️ Free build projects.
   Ditya: 🐰 Bunny path (8 levels) and 🖍️ Draw (4 levels + free draw) with big picture blocks and very simple English.
   💭 "What's in your mind?" box on the Coding home and on top of every coding screen: the idea goes to the
   helper (Buddy / Chocolatey) who sits beside the blocks and guides ONE small step at a time (never the whole answer).
   ➕ at the top of every block group = make my own block (name, emoji, colour, blocks inside) → ⭐ My blocks.
   Blocks: drag-and-snap (Blockly, files in coding/, loaded only when Coding opens).
   Saved: progress + my blocks + projects in game row 'code' (keys start with _ so the server merge keeps them);
   each level's blocks on the phone (ydCODE_<kid>_<level>). ---------- */
const CD={ws:null,lv:null,run:0,chat:[],idea:'',busy:false,mk:null,spd:1};
const cdY=()=>!!(CHILD&&CHILD.id!=='ditya');
const cdHelper=()=>(CHILD&&CHILD.helperName)||(cdY()?'Buddy':'Chocolatey');
const cdName=()=>(CHILD&&CHILD.name)||'';
function cdSt(){const s=(typeof srGet==='function'?srGet('code'):{})||{};return Object.assign({done:{},mine:[],proj:[],seed:0},s._s||{})}
function cdPut(st){try{srPut('code',{_s:st})}catch(e){}}
function cdLsK(k){return 'ydCODE_'+(CHILD?CHILD.id:'x')+'_'+k}
function cdLsGet(k){try{return JSON.parse(localStorage.getItem(cdLsK(k))||'null')}catch(e){return null}}
function cdLsPut(k,v){try{localStorage.setItem(cdLsK(k),JSON.stringify(v))}catch(e){}}

/* ---------- maps ---------- */
function cdSpiral(m,cw){/* square spiral corridor, start bottom corner facing up, goal in the middle */
 const n=m+2,g=[...Array(n)].map(()=>Array(n).fill('#'));let x=cw?1:m,y=m,d=0;const DX=[0,1,0,-1],DY=[-1,0,1,0];g[y][x]='^';
 let a=m-1,seq=[];seq.push(a,a,a);for(let L=a-2;L>0;L-=2)seq.push(L,L);
 seq.forEach((L,i)=>{if(i>0)d=cw?(d+1)%4:(d+3)%4;for(let k=0;k<L;k++){x+=DX[d];y+=DY[d];g[y][x]='.'}});g[y][x]='G';return g.map(r=>r.join(''))}
function cdSnake(w,rows){const H=rows*2+1,g=[...Array(H)].map(()=>Array(w).fill('#'));
 for(let r=0;r<rows;r++){const y=1+r*2;for(let x=1;x<w-1;x++)g[y][x]='.';if(r<rows-1)g[y+1][r%2?1:w-2]='.'}
 g[1][1]='>';const ly=1+(rows-1)*2;g[ly][(rows-1)%2?1:w-2]='G';return g.map(r=>r.join(''))}
function cdStairs(k){const n=k+3,g=[...Array(n)].map(()=>Array(n+1).fill('#'));let x=1,y=n-2;g[y][x]='>';x++;g[y][x]='.';
 for(let i=0;i<k;i++){y--;g[y][x]='.';x++;g[y][x]='.'}g[y][x]='G';return g.map(r=>r.join(''))}
function cdMirror(m){return m.map(r=>r.split('').reverse().map(c=>c==='>'?'<':c==='<'?'>':c).join(''))}
function cdRnd(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647}
function cdMaze(seed,w,h){/* perfect maze (one way between any two cells) – the hug-the-wall program always finds the 💎 */
 const R=cdRnd(seed),W=w*2+1,H=h*2+1,g=[...Array(H)].map(()=>Array(W).fill('#'));const st=[[0,0]],seen={'0,0':1};g[1][1]='.';
 let far=[0,0],fd=0;const dep={'0,0':0};
 while(st.length){const [cx,cy]=st[st.length-1];const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[cx+a,cy+b]).filter(([a,b])=>a>=0&&b>=0&&a<w&&b<h&&!seen[a+','+b]);
  if(!nb.length){st.pop();continue}const [nx,ny]=nb[Math.floor(R()*nb.length)];seen[nx+','+ny]=1;g[cy*2+1+(ny-cy)][cx*2+1+(nx-cx)]='.';g[ny*2+1][nx*2+1]='.';
  dep[nx+','+ny]=dep[cx+','+cy]+1;if(dep[nx+','+ny]>fd){fd=dep[nx+','+ny];far=[nx,ny]}st.push([nx,ny])}
 g[1][1]=g[1][2]==='.'?'>':'v';g[far[1]*2+1][far[0]*2+1]='G';return g.map(r=>r.join(''))}

/* ---------- levels ----------
   maze: m = map rows ('#' tree, '.' path, 'G' goal, ^ > v < start), b = blocks allowed, max = blocks for ⭐⭐⭐
   art: s = [x,y,angle] start (0 = up), sol = the picture to copy (m move, b back, t turn right, j jump, jb jump back, r repeat, c circle, f function) */
const MZ=['mz_fwd','mz_turn','cd_repeat','mz_until','mz_if','mz_ifelse','mz_while'];
const ARB=['ar_move','ar_turn','ar_jump','cd_repeat','ar_color','ar_width','ar_pen','ar_circle','ar_stamp','ar_say','ar_wait','ar_speed'];
const KDB=['kd_go','kd_left','kd_right','kd_rep'];
const CD_COURSES={
 maze:{t:'Maze',ic:'🧭',kid:'y',w:'maze',lv:[
  {t:'First steps',g:'Help the robot reach the 💎. Drag ⬆️ move forward blocks under ▶ when run.',m:['#######','#>...G#','#######'],b:['mz_fwd'],max:4},
  {t:'One turn',g:'Move, then turn, then move again.',m:['######','#>..##','###.##','###G##','######'],b:['mz_fwd','mz_turn'],max:5},
  {t:'Zig-zag',g:'Lots of turns! Look where the path goes after each step.',m:['#######','#>.####','##..###','###..##','####.G#','#######'],b:['mz_fwd','mz_turn'],max:13},
  {t:'Long road',g:'9 steps is a lot of blocks. Use 🔁 repeat to move 9 times with only 2 blocks.',m:['############','#>........G#','############'],b:['mz_fwd','cd_repeat'],max:2},
  {t:'Stairs with repeat',g:'The zig-zag again – but now with 🔁 repeat. Find the part that happens again and again.',m:['#######','#>.####','##..###','###..##','####.G#','#######'],b:['mz_fwd','mz_turn','cd_repeat'],max:6},
  {t:'Around the park',g:'Go round 3 sides. Try a repeat inside a repeat!',m:['#######','#>....#','#####.#','#####.#','#####.#','#G....#','#######'],b:['mz_fwd','mz_turn','cd_repeat'],max:4},
  {t:'Repeat until',g:'You do not need to count! 🔁 repeat until 🏁 keeps going till the robot reaches the 💎.',m:['###############','#>...........G#','###############'],b:['mz_fwd','mz_until'],max:2},
  {t:'Spiral (left)',g:'Use repeat until + "if path to the left → turn left". Only 4 blocks!',m:cdSpiral(7,false),b:['mz_fwd','mz_turn','mz_until','mz_if'],max:4},
  {t:'Spiral (right)',g:'Same idea, other way round.',m:cdSpiral(7,true),b:['mz_fwd','mz_turn','mz_until','mz_if'],max:4},
  {t:'If … else',g:'If the path is ahead, move. Else, turn. A bigger spiral!',m:cdSpiral(9,false),b:['mz_fwd','mz_turn','mz_until','mz_ifelse'],max:4},
  {t:'Snake road',g:'Some corners turn left, some turn right. Check ahead first, then left, else right.',m:cdSnake(9,4),b:['mz_fwd','mz_turn','mz_until','mz_ifelse'],max:6},
  {t:'While path ahead',g:'🔁 while path ahead keeps moving as long as the road goes straight.',m:['########','#>.....#','######.#','######.#','######G#','########'],b:['mz_fwd','mz_turn','mz_while'],max:4},
  {t:'Make a function',g:'Long stairs! Make a 🧩 function for one step (move, turn, move, turn) and use it again and again.',m:cdStairs(5),b:['mz_fwd','mz_turn','fn'],max:11},
  {t:'Real maze',g:'Hug the wall! If there is a path to the right, turn right and move. Else if ahead is clear, move. Else turn left.',m:cdMaze(4242,5,3),b:['mz_fwd','mz_turn','mz_until','mz_if','mz_ifelse'],max:8},
  {t:'🎲 Surprise maze',g:'A new maze every time you win! Your wall-hugging program from the last level works here too. ⭐ My blocks work here.',m:'rand',b:MZ.concat(['fn','mine']),max:8}]},
 art:{t:'Artist',ic:'🎨',kid:'y',w:'art',lv:[
  {t:'A straight line',g:'Draw the grey line. Use move forward and change the number.',s:[200,300,0],sol:[['m',150]],b:['ar_move'],max:1},
  {t:'A corner',g:'Move, turn right 90 degrees, move again.',s:[150,250,0],sol:[['m',100],['t',90],['m',100]],b:['ar_move','ar_turn'],max:3},
  {t:'A square',g:'4 sides, each 100 pixels. Turn 90 degrees at each corner.',s:[150,250,0],sol:[['m',100],['t',90],['m',100],['t',90],['m',100],['t',90],['m',100]],b:['ar_move','ar_turn'],max:8},
  {t:'Square with repeat',g:'The same square with only 3 blocks.',s:[150,250,0],sol:[['r',4,[['m',100],['t',90]]]],b:['ar_move','ar_turn','cd_repeat'],max:3},
  {t:'Triangle',g:'3 sides of 120 pixels. Turn LEFT by 120 degrees.',s:[140,270,90],sol:[['r',3,[['m',120],['t',-120]]]],b:['ar_move','ar_turn','cd_repeat'],max:3},
  {t:'Hexagon',g:'6 sides of 70. 360 ÷ 6 = ? degrees.',s:[165,140,90],sol:[['r',6,[['m',70],['t',60]]]],b:['ar_move','ar_turn','cd_repeat'],max:3},
  {t:'Stairs',g:'Up 40, right 40 – 4 times.',s:[100,300,0],sol:[['r',4,[['m',40],['t',90],['m',40],['t',-90]]]],b:['ar_move','ar_turn','cd_repeat'],max:5},
  {t:'Star function',g:'Make a 🧩 function called "star": 8 arms of 50, turn 45. Then use it.',s:[200,200,0],sol:[['r',8,[['m',50],['b',50],['t',45]]]],b:['ar_move','ar_turn','cd_repeat','fn'],max:7},
  {t:'Three squares',g:'Draw a square, jump 100 to the right, again and again. Jumping does not draw.',s:[50,230,0],sol:[['r',3,[['r',4,[['m',60],['t',90]]],['t',90],['j',100],['t',-90]]]],b:['ar_move','ar_turn','ar_jump','cd_repeat','fn'],max:9},
  {t:'Flower',g:'Draw a square, turn 45, 8 times.',s:[200,200,0],sol:[['r',8,[['r',4,[['m',60],['t',90]]],['t',45]]]],b:['ar_move','ar_turn','cd_repeat','ar_color'],max:5},
  {t:'Circle',g:'Tiny steps and tiny turns make a circle: move 10, turn 10, 36 times.',s:[130,200,0],sol:[['r',36,[['m',10],['t',10]]]],b:['ar_move','ar_turn','cd_repeat'],max:3},
  {t:'House',g:'A square of 120, then the roof: move up 120, turn 30, roof side, turn 120, roof side.',s:[140,320,0],sol:[['r',4,[['m',120],['t',90]]],['m',120],['t',30],['m',120],['t',120],['m',120]],b:['ar_move','ar_turn','cd_repeat'],max:8},
  {t:'Sun',g:'A ⭕ circle, then 12 rays: jump out, draw, come back, turn 30.',s:[200,200,0],sol:[['c',45],['r',12,[['j',55],['m',35],['b',35],['jb',55],['t',30]]]],b:['ar_move','ar_turn','ar_jump','cd_repeat','ar_circle','ar_color'],max:8}]},
 bun:{t:'Bunny path',ic:'🐰',kid:'d',w:'maze',lv:[
  {t:'Go, bunny!',g:'Help bunny get the carrot. Put ⬆️ Go under ▶.',m:['#####','#>.G#','#####'],b:['kd_go'],max:2},
  {t:'Go more',g:'The carrot is far. Go, go, go!',m:['######','#>..G#','######'],b:['kd_go'],max:3},
  {t:'Turn right',g:'Go, turn right, go, go.',m:['####','#>.#','##.#','##G#','####'],b:['kd_go','kd_right'],max:4},
  {t:'Turn left',g:'Go, turn left, go, go.',m:['####','##G#','##.#','#>.#','####'],b:['kd_go','kd_left'],max:4},
  {t:'Up the hill',g:'Left and right turns.',m:['#####','###G#','##..#','#>.##','#####'],b:['kd_go','kd_left','kd_right'],max:7},
  {t:'Do it again',g:'🔁 Do 5 times – Go. Only 2 blocks!',m:['########','#>....G#','########'],b:['kd_go','kd_rep'],max:2},
  {t:'Go and turn',g:'Go 3 times, turn right, go 3 times.',m:['######','#>...#','####.#','####.#','####G#','######'],b:['kd_go','kd_right','kd_rep'],max:5},
  {t:'Big stairs',g:'Go, left, go, right … 4 times!',m:['#######','#####G#','####..#','###..##','##..###','#>.####','#######'],b:['kd_go','kd_left','kd_right','kd_rep'],max:5}]},
 kdraw:{t:'Draw',ic:'🖍️',kid:'d',w:'kart',lv:[
  {t:'A line',g:'Put ⬆️ Go under ▶ to draw a line.',s:[200,280,0],sol:[['m',60]],b:['kd_go'],max:1},
  {t:'A corner',g:'Go, turn right, go.',s:[170,260,0],sol:[['m',60],['t',90],['m',60]],b:['kd_go','kd_right'],max:3},
  {t:'A box',g:'Go and turn right, 4 times.',s:[170,230,0],sol:[['m',60],['t',90],['m',60],['t',90],['m',60],['t',90],['m',60]],b:['kd_go','kd_right'],max:8},
  {t:'Box with 🔁',g:'🔁 Do 4 times: Go, turn right.',s:[170,230,0],sol:[['r',4,[['m',60],['t',90]]]],b:['kd_go','kd_right','kd_rep','ar_color'],max:3}]}
};
CD_COURSES.m3d=Object.assign({},CD_COURSES.maze,{t:'3D Maze',ic:'🤖',d3:1});
const CD_FREE={art:{t:'Free build',g:'Draw anything you like! Colours, stamps, your own pictures, circles, say words – make your idea come alive.',s:[200,200,0],free:1,b:ARB.concat(['ar_pic','fn','mine'])},
 kart:{t:'Free draw',g:'Draw anything! Go, turn, colours, stickers and your pictures.',s:[200,200,0],free:1,b:KDB.concat(['ar_color','ar_stamp','ar_pic','mine'])}};


/* ---------- 🚀 Boost up: every course has 15 levels; when all are done, Boost up adds 15 more (as many times as he wants).
   New levels are made here from patterns (no internet, ₹0), each one is checked to be solvable; they get bigger batch by batch. ---------- */
function cdNum(c){const st=cdSt();return 15*(1+((st.boost||{})[c]||0))}
function cdLv(c,i){const C=CD_COURSES[c];return i<C.lv.length?C.lv[i]:cdGen(c,i)}
function cdTok(ts){return ts.replace(/[\[\]]/g,' ').trim().split(/\s+/).filter(Boolean).length}
function cdOpsTs(ops){return ops.map(o=>o[0]==='r'?'r'+o[1]+'['+cdOpsTs(o[2])+']':o[0]==='m'?'m'+o[1]:o[0]==='b'?'b'+o[1]:o[0]==='j'?'j'+o[1]:o[0]==='jb'?'k'+o[1]:o[0]==='c'?'c'+o[1]:o[1]<0?'l'+(-o[1]):'t'+o[1]).join(' ')}
function cdFit(ops,a0){/* place the picture in the middle of the page */const W={x:0,y:0,a:a0||0,pen:true,col:'#000',wd:4,items:[]};const run=o=>o.forEach(q=>{if(q[0]==='r'){for(let i=0;i<q[1];i++)run(q[2])}else cdArtOp(W,q[0],q[1])});run(ops);
 let x1=0,y1=0,x2=0,y2=0;W.items.forEach(l=>{x1=Math.min(x1,l.x1,l.x2);x2=Math.max(x2,l.x1,l.x2);y1=Math.min(y1,l.y1,l.y2);y2=Math.max(y2,l.y1,l.y2)});
 return {s:[Math.round(200-(x1+x2)/2),Math.round(200-(y1+y2)/2),a0||0],fits:(x2-x1)<=360&&(y2-y1)<=360}}
function cdWalk(R,turns,maxSeg){/* corridor path that never touches itself */
 for(let tries=0;tries<400;tries++){let x=0,y=0,d=1;const cells=[[0,0]],seen={'0,0':1};const ts=['F'];let ok=true;const tl=[];
  for(let k=0;k<=turns&&ok;k++){if(k>0){const L=R()<.5;d=L?(d+3)%4:(d+1)%4;tl.push(L?'L':'R')}const n=1+Math.floor(R()*maxSeg);
   for(let j=0;j<n;j++){const nx=x+DX[d],ny=y+DY[d];if(seen[nx+','+ny]){ok=false;break}
    const bad=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const q=(nx+a)+','+(ny+b);return seen[q]&&q!==x+','+y});if(bad){ok=false;break}x=nx;y=ny;seen[x+','+y]=1;cells.push([x,y]);tl.push('F')}}
  if(!ok)continue;const xs=cells.map(c=>c[0]),ys=cells.map(c=>c[1]);const mx=Math.min(...xs)-1,my=Math.min(...ys)-1,w=Math.max(...xs)-mx+2,h=Math.max(...ys)-my+2;if(w>13||h>11)continue;
  const g=[...Array(h)].map(()=>Array(w).fill('#'));cells.forEach(([a,b])=>g[b-my][a-mx]='.');g[-my][-mx]='>';const e=cells[cells.length-1];g[e[1]-my][e[0]-mx]='G';
  return {m:g.map(r=>r.join('')),ts:tl.join(' ')}}
 return {m:['#######','#>...G#','#######'],ts:'F F F F'}}
function cdRing(s){const n=s+2,g=[...Array(n)].map(()=>Array(n).fill('#'));for(let i=1;i<=s;i++){g[1][i]='.';g[i][s]='.';g[s][i]='.'}g[1][1]='>';g[s][1]='G';return g.map(r=>r.join(''))}
function cdGen(c,i){const C=CD_COURSES[c],base=C.lv.length;const k=i-base;const R=cdRnd(1+((c.charCodeAt(0)*7919+(c==='m3d'?777:0)+i*104729)%2147483000));const ri=(a,b)=>a+Math.floor(R()*(b-a+1));const pick=a=>a[Math.floor(R()*a.length)];
 const T=15,b=Math.floor((i)/T);/* batch number: bigger and harder each batch */
 let L;
 if(c==='maze'||c==='m3d'){const t=i%T,g=b;
  const odd=n=>n%2?n:n+1;
  const P=[()=>{const w=cdWalk(R,2+Math.min(4,g),2+Math.min(2,g));return {t:'Path puzzle',g:'Follow the road to the 💎. Count the steps before each turn.',m:w.m,ts:w.ts,b:['mz_fwd','mz_turn']}},
   ()=>{const w=cdWalk(R,3+Math.min(5,g),2);return {t:'Twisty road',g:'Lots of turns – look carefully which way.',m:w.m,ts:w.ts,b:['mz_fwd','mz_turn']}},
   ()=>{const n=ri(6,10+g);return {t:'Long road '+n,g:'Use 🔁 repeat. How many steps?',m:['#'.repeat(n+3),'#>'+'.'.repeat(n-1)+'G#','#'.repeat(n+3)],ts:'r'+n+'[F]',b:['mz_fwd','cd_repeat']}},
   ()=>{const k=ri(3,4+Math.min(3,g));return {t:'Stairs × '+k,g:'Find the part that repeats and use 🔁 repeat.',m:cdStairs(k),ts:'F r'+k+'[L F R F]',b:['mz_fwd','mz_turn','cd_repeat']}},
   ()=>{const sd=ri(4,6+Math.min(2,g));return {t:'Park walk',g:'Three sides of the park – a repeat inside a repeat.',m:cdRing(sd),ts:'r3[r'+(sd-1)+'[F] R]',b:['mz_fwd','mz_turn','cd_repeat']}},
   ()=>{const n=ri(10,12+g);return {t:'Until the end',g:'🔁 repeat until 🏁 – no counting!',m:['#'.repeat(n+3),'#>'+'.'.repeat(n-1)+'G#','#'.repeat(n+3)],ts:'u[F]',b:['mz_fwd','mz_until','cd_repeat']}},
   ()=>({t:'Spiral (left)',g:'Repeat until + if path to the left.',m:cdSpiral(odd(ri(7,9+Math.min(4,g*2))),false),ts:'u[F iL[L]]',b:['mz_fwd','mz_turn','mz_until','mz_if']}),
   ()=>({t:'Spiral (right)',g:'Repeat until + if path to the right.',m:cdSpiral(odd(ri(7,9+Math.min(4,g*2))),true),ts:'u[F iR[R]]',b:['mz_fwd','mz_turn','mz_until','mz_if']}),
   ()=>({t:'If … else spiral',g:'If the path is ahead, move. Else turn.',m:cdSpiral(odd(ri(9,11+Math.min(2,g*2))),R()<.5),ts:null,b:['mz_fwd','mz_turn','mz_until','mz_ifelse']}),
   ()=>({t:'Snake road',g:'Ahead? Left? Else right.',m:cdSnake(ri(7,11),ri(3,4+Math.min(1,g))),ts:'u[eF[F][eL[L][R]]]',b:['mz_fwd','mz_turn','mz_until','mz_ifelse']}),
   ()=>({t:'While path ahead',g:'🔁 while path ahead, then turn – again and again.',m:cdSpiral(odd(ri(7,11)),true),ts:'u[wF[F] R]',b:['mz_fwd','mz_turn','mz_until','mz_while']}),
   ()=>{const k=ri(5,6+Math.min(3,g));return {t:'Function stairs',g:'Make a 🧩 function for one step, use it '+k+' times.',m:cdStairs(k),ts:'D[L F R F] F'+' C'.repeat(k),b:['mz_fwd','mz_turn','fn']}},
   ()=>{const k=ri(5,8);return {t:'Function + repeat',g:'A 🧩 function for one step inside a 🔁 repeat.',m:cdStairs(k),ts:'D[L F R F] F r'+k+'[C]',b:['mz_fwd','mz_turn','cd_repeat','fn']}},
   ()=>({t:'Real maze',g:'Hug the right wall to find the 💎.',m:cdMaze(R()*1e9|0,4+Math.min(4,g),3+Math.min(3,g)),ts:'u[eR[R F][eF[F][L]]]',b:['mz_fwd','mz_turn','mz_until','mz_if','mz_ifelse']}),
   ()=>({t:'Big maze',g:'A bigger maze. Same wall-hugging idea – or your own!',m:cdMaze(R()*1e9|0,6+Math.min(3,g),4+Math.min(2,g)),ts:'u[eR[R F][eF[F][L]]]',b:MZ.concat(['fn','mine'])})];
  L=P[t]();if(!L.ts){const cw=L.m.join('').indexOf('^')>=0&&L.m.some(r=>r.indexOf('^')===1);L.ts=cw?'u[eF[F][R]]':'u[eF[F][L]]'}L.max=cdTok(L.ts)}
 else if(c==='bun'){const t=k%7;
  const P=[()=>{const w=cdWalk(R,1+Math.min(2,b),2);return {t:'Hop hop',g:'Help bunny get the carrot!',m:w.m,ts:w.ts.replace(/F/g,'G'),b:['kd_go','kd_left','kd_right']}},
   ()=>{const n=ri(3,6);return {t:'Do it again',g:'🔁 Do '+n+' times – Go!',m:['#'.repeat(n+3),'#>'+'.'.repeat(n-1)+'G#','#'.repeat(n+3)],ts:'r'+n+'[G]',b:['kd_go','kd_rep']}},
   ()=>{const w=cdWalk(R,2+Math.min(2,b),2);return {t:'Twisty path',g:'Look where the path turns.',m:w.m,ts:w.ts.replace(/F/g,'G'),b:['kd_go','kd_left','kd_right']}},
   ()=>{const k2=ri(2,4);return {t:'Stairs',g:'Go, left, go, right … again!',m:cdStairs(k2),ts:'G r'+k2+'[L G R G]',b:['kd_go','kd_left','kd_right','kd_rep']}},
   ()=>{const sd=ri(3,5);return {t:'Round the garden',g:'Go, go, turn right … 3 times.',m:cdRing(sd),ts:'r3[r'+(sd-1)+'[G] R]',b:['kd_go','kd_right','kd_rep']}},
   ()=>{const w=cdWalk(R,3,1);return {t:'Zig zag',g:'Small steps and many turns.',m:w.m,ts:w.ts.replace(/F/g,'G'),b:['kd_go','kd_left','kd_right']}},
   ()=>{const a=ri(2,4),c2=ri(2,4);return {t:'Go and turn',g:'Go '+a+' times, turn, go '+c2+' times.',m:(()=>{const g=[...Array(c2+3)].map(()=>Array(a+3).fill('#'));for(let x=1;x<=a+1;x++)g[1][x]='.';for(let y=1;y<=c2+1;y++)g[y][a+1]='.';g[1][1]='>';g[c2+1][a+1]='G';return g.map(r=>r.join(''))})(),ts:'r'+a+'[G] R r'+c2+'[G]',b:['kd_go','kd_right','kd_rep']}}];
  L=P[t]();L.max=cdTok(L.ts)}
 else{/* drawing courses */const kid=c==='kdraw';let ops,tt,gg,bb,fn=false;
  if(kid){const t=k%8;const G=['m',60],Rt=['t',90],Lt=['t',-90];
   const P=[()=>[[['r',4,[G,Rt]]],'Box','Go, turn right – 4 times.'],()=>[[['r',2,[G,G,Rt,G,Rt]]],'Long box','Go, go, turn, go, turn – 2 times.'],()=>[[['r',ri(2,3),[G,Lt,G,Rt]]],'Stairs','Go, left, go, right … again.'],()=>[[G,G,Rt,G],'Letter L','Go, go, turn right, go.'],
    ()=>[[G,Rt,G,Rt,G],'Letter U','Go, turn, go, turn, go.'],()=>[[['r',4,[G,G,Rt]]],'Big box','Go, go, turn right – 4 times.'],()=>[[['r',2,[['r',4,[G,Rt]]]]] ,'Box twice','Draw a box, then the same again!'],()=>[[['r',3,[G,Rt,G,Lt]]],'Steps down','Go, right, go, left … 3 times.']];
   [ops,tt,gg]=P[t]();bb=['kd_go','kd_left','kd_right','kd_rep','ar_color']}
  else{const t=k%13,g=b;const N=pick([3,4,5,6,8,9,10,12]),Ls=Math.round((pick([60,70,80,90])*(N<=4?1.4:N<=6?1:0.6)));const poly=(n,l,s)=>['r',n,[['m',l],['t',s*Math.round(360/n)]]];
   const P=[()=>[[poly(N,Ls,1)],N+'-sided shape','Sides of '+Ls+'. Turn 360 ÷ '+N+' = '+(360/N)+' degrees.',[]],
    ()=>[[['r',5,[['m',ri(14,18)*10],['t',144]]]],'5-point star','Move, turn right 144 – 5 times.',[]],
    ()=>{const n=pick([6,8,10,12]),l=ri(5,8)*10;return [[['r',n,[['m',l],['b',l],['t',360/n]]]],'Star burst','Make a 🧩 function: '+n+' arms of '+l+'.',[],1]},
    ()=>{const n=pick([3,4,5,6]),p=pick([6,8,10,12]),l=Math.round(200/n/1.2/5)*5;return [[['r',p,[poly(n,l,1),['t',360/p]]]],'Flower','Draw a shape, turn '+(360/p)+' – '+p+' times.',['ar_color']]},
    ()=>{const n=pick([3,4,6]),k2=3,l=n===6?30:50;return [[['r',k2,[poly(n,l,1),['t',90],['j',l*(n===6?2.4:1.6)|0],['t',-90]]]],'Row of shapes','Shape, jump to the right, again.',['ar_jump'],1]},
    ()=>{const k2=ri(4,6),a=ri(3,5)*10;return [[['r',k2,[['m',a],['t',90],['m',a],['t',-90]]]],'Stairs '+k2,'Up '+a+', right '+a+' – '+k2+' times.',[]]},
    ()=>{const st2=pick([8,10,12]);return [[['r',36,[['m',st2],['t',10]]]],'Big circle','Move '+st2+', turn 10 – 36 times.',[]]},
    ()=>{const k2=ri(3,5),l=ri(4,6)*10;return [[['r',k2,[['m',l],['t',120],['m',l],['t',-120]]]],'Zig-zag','Move, turn right 120, move, turn left 120 …',[]]},
    ()=>{const n=pick([3,4,5,6]);return [[['r',2,[poly(n,Ls>120?100:Ls,1),['t',Math.round(180/n)]]]],'Double shape','Draw it, turn a little, draw it again.',[]]},
    ()=>{const r=ri(3,5)*10,n=pick([8,12]);return [[['c',r],['r',n,[['j',r+10],['m',30],['b',30],['jb',r+10],['t',360/n]]]],'Sun','Circle, then rays: jump out, draw, come back, turn.',['ar_circle','ar_jump','ar_color']]},
    ()=>{const r=ri(5,8)*10,n=pick([6,8]);return [[['c',r],['r',n,[['m',r],['b',r],['t',360/n]]]],'Wheel','A circle and '+n+' spokes.',['ar_circle']]},
    ()=>{const n=pick([3,4,6]),p=pick([4,6,8]),l=pick([40,50,60]);return [[['r',p,[poly(n,l,-1),['t',360/p]]]],'Shape flower (function)','Make a 🧩 function for the shape, use it in a repeat.',['ar_color'],1]},
    ()=>{const w=ri(8,12)*10;return [[['r',4,[['m',w],['t',90]]],['m',w],['t',30],['m',w],['t',120],['m',w]],'House','Square walls, then the roof.',[]]}];
   const q=P[t]();[ops,tt,gg]=q;bb=['ar_move','ar_turn','cd_repeat'].concat(q[3]);fn=!!q[4];if(fn)bb.push('fn')}
  const f=cdFit(ops,0);L={t:tt,g:gg,s:f.s,sol:ops,b:bb};let ts=cdOpsTs(ops);if(fn){/* function = the shape inside the repeat, or the whole picture */const o0=ops[ops.length-1];if(ops.length===1&&o0[0]==='r'&&o0[2][0][0]==='r'){const inner=cdOpsTs(o0[2].slice(0,1));const rest=cdOpsTs(o0[2].slice(1));ts='D['+inner+'] r'+o0[1]+'['+'C'+(rest?' '+rest:'')+']'}else ts='D['+ts+'] C'}
  if(kid)ts=ts.replace(/m60/g,'G').replace(/t90/g,'R').replace(/l90/g,'L');L.ts=ts;L.max=cdTok(ts)}
 L.t=L.t+(b>0?' ⚡'+b:'');L.gen=1;return L}

/* ---------- load blocks library + define blocks ---------- */
let CDLOAD=null;
function cdLoad(){if(window.Blockly&&Blockly.libraryBlocks&&Blockly.Blocks.cd_start)return Promise.resolve();if(CDLOAD)return CDLOAD;
 const s=src=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=no;document.head.appendChild(e)});
 CDLOAD=(window.Blockly?Promise.resolve():s('coding/blockly_compressed.js?v=11')).then(()=>s('coding/msg_en.js?v=11')).then(()=>s('coding/blocks_compressed.js?v=11')).then(cdDefine).catch(e=>{CDLOAD=null;throw e});return CDLOAD}
const CD_COL={move:'#13A89E',turn:'#13A89E',loop:'#E2468E',logic:'#2E6FD8',draw:'#1E9E55',fun:'#F08A24',kid:'#7B5BD6',mine:'#C2367C',fn:'#8E55C8'};
const CD_COLOURS=[['🔴 red','#E53935'],['🟠 orange','#FB8C00'],['🟡 yellow','#FDD835'],['🟢 green','#43A047'],['🔵 blue','#1E88E5'],['🟣 purple','#8E24AA'],['🟤 brown','#795548'],['⚫ black','#222222'],['⚪ white','#FFFFFF'],['🌈 rainbow','rainbow']];
const CD_STAMPS=['⭐','🌸','❤️','🐱','🐶','🚀','🌳','🏠','🦋','☀️','🌙','🍎','⚽','🚗','🐟','🎈'];
function cdDefine(){const B=Blockly;
 Object.assign(B.Msg,{PROCEDURES_DEFNORETURN_TITLE:'🧩 my function',PROCEDURES_DEFNORETURN_PROCEDURE:'step',PROCEDURES_CALLNORETURN_HELPURL:'',PROCEDURES_DEFNORETURN_COMMENT:'',PROCEDURES_BEFORE_PARAMS:'with:'});
 const st={previousStatement:null,nextStatement:null};
 const num=(name,v,min,max)=>({type:'field_number',name,value:v,min,max,precision:1});
 B.common.defineBlocksWithJsonArray([
  {type:'cd_start',message0:'▶ when run',nextStatement:null,colour:'#E8533D',tooltip:'Your program starts here'},
  {type:'mz_fwd',message0:'⬆️ move forward',...st,colour:CD_COL.move},
  {type:'mz_turn',message0:'turn %1',args0:[{type:'field_dropdown',name:'D',options:[['left ↺','L'],['right ↻','R']]}],...st,colour:CD_COL.turn},
  {type:'cd_repeat',message0:'🔁 repeat %1 times',args0:[num('N',4,1,100)],message1:'%1',args1:[{type:'input_statement',name:'DO'}],...st,colour:CD_COL.loop},
  {type:'mz_until',message0:'🔁 repeat until 🏁',message1:'%1',args1:[{type:'input_statement',name:'DO'}],previousStatement:null,colour:CD_COL.loop},
  {type:'mz_while',message0:'🔁 while path %1',args0:[{type:'field_dropdown',name:'P',options:[['ahead ⬆️','F'],['to the left ↺','L'],['to the right ↻','R']]}],message1:'%1',args1:[{type:'input_statement',name:'DO'}],...st,colour:CD_COL.loop},
  {type:'mz_if',message0:'❓ if path %1',args0:[{type:'field_dropdown',name:'P',options:[['ahead ⬆️','F'],['to the left ↺','L'],['to the right ↻','R']]}],message1:'%1',args1:[{type:'input_statement',name:'DO'}],...st,colour:CD_COL.logic},
  {type:'mz_ifelse',message0:'❓ if path %1',args0:[{type:'field_dropdown',name:'P',options:[['ahead ⬆️','F'],['to the left ↺','L'],['to the right ↻','R']]}],message1:'%1',args1:[{type:'input_statement',name:'DO'}],message2:'else %1',args2:[{type:'input_statement',name:'ELSE'}],...st,colour:CD_COL.logic},
  {type:'kd_go',message0:'⬆️ Go',...st,colour:CD_COL.kid},
  {type:'kd_left',message0:'↩️ Turn left',...st,colour:'#13A89E'},
  {type:'kd_right',message0:'↪️ Turn right',...st,colour:'#13A89E'},
  {type:'kd_rep',message0:'🔁 Do %1 times',args0:[{type:'field_dropdown',name:'N',options:[['2','2'],['3','3'],['4','4'],['5','5'],['6','6']]}],message1:'%1',args1:[{type:'input_statement',name:'DO'}],...st,colour:CD_COL.loop},
  {type:'ar_move',message0:'✏️ move %1 by %2 pixels',args0:[{type:'field_dropdown',name:'D',options:[['forward','F'],['backward','B']]},num('N',100,0,400)],...st,colour:CD_COL.draw},
  {type:'ar_turn',message0:'turn %1 by %2 degrees',args0:[{type:'field_dropdown',name:'D',options:[['right ↻','R'],['left ↺','L']]},num('N',90,0,360)],...st,colour:CD_COL.turn},
  {type:'ar_jump',message0:'🦘 jump %1 by %2 pixels',args0:[{type:'field_dropdown',name:'D',options:[['forward','F'],['backward','B']]},num('N',100,0,400)],...st,colour:CD_COL.draw},
  {type:'ar_color',message0:'🎨 colour %1',args0:[{type:'field_dropdown',name:'C',options:CD_COLOURS}],...st,colour:CD_COL.fun},
  {type:'ar_width',message0:'🖌️ pen size %1',args0:[num('N',4,1,30)],...st,colour:CD_COL.fun},
  {type:'ar_pen',message0:'pen %1',args0:[{type:'field_dropdown',name:'D',options:[['down ✏️','D'],['up 🚫','U']]}],...st,colour:CD_COL.fun},
  {type:'ar_circle',message0:'⭕ circle, size %1',args0:[num('N',40,2,190)],...st,colour:CD_COL.draw},
  {type:'ar_stamp',message0:'stamp %1',args0:[{type:'field_dropdown',name:'E',options:CD_STAMPS.map(e=>[e,e])}],...st,colour:CD_COL.fun},
  {type:'ar_say',message0:'💬 say %1',args0:[{type:'field_input',name:'T',text:'Hello!'}],...st,colour:CD_COL.fun},
  {type:'ar_wait',message0:'⏱ wait %1 seconds',args0:[num('N',1,0,5)],...st,colour:CD_COL.fun},
  {type:'ar_speed',message0:'speed %1',args0:[{type:'field_dropdown',name:'S',options:[['🐢 slow','0.4'],['🚶 normal','1'],['🚀 fast','3']]}],...st,colour:CD_COL.fun},
  {type:'cd_mydef',message0:'🧩 my block does:',message1:'%1',args1:[{type:'input_statement',name:'DO'}],colour:CD_COL.mine}]);
 B.Blocks.ar_pic={init(){this.appendDummyInput().appendField('🖼️ show my picture').appendField(new B.FieldDropdown(()=>{const p=cdPics();return p.length?p.map(x=>[x.n,x.id]):[['(add one with ➕)','none']]}),'P').appendField('size').appendField(new B.FieldNumber(120,20,400,1),'N');this.setPreviousStatement(true);this.setNextStatement(true);this.setColour(CD_COL.fun);this.setTooltip('Put your own picture on the drawing')}};
 cdState().mine.forEach(cdRegMine)}
function cdState(){return cdSt()}
function cdRegMine(m){Blockly.Blocks['my_'+m.id]={init(){this.jsonInit({message0:(m.e||'⭐')+' '+m.n,previousStatement:null,nextStatement:null,colour:m.c||CD_COL.mine,tooltip:'My own block'})}}}

/* ---------- styles ---------- */
function cdCss(){if(document.getElementById('cdCss'))return;const s=document.createElement('style');s.id='cdCss';s.textContent=`
#app:has(.cdwrap){max-width:1500px!important;width:auto}
.cdhub{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:10px}
.cdmind{background:linear-gradient(135deg,#F3E8FF,#E0F2FE);border-radius:20px;padding:14px;box-shadow:0 2px 8px #0001}
.cdmind b{font-size:19px}.cdmind textarea{width:100%;box-sizing:border-box;border:2px solid #C4B5FD;border-radius:14px;padding:10px;font:inherit;font-size:16px;min-height:64px;margin:8px 0;resize:vertical}
.cdbtn{border:0;border-radius:14px;padding:10px 14px;font:inherit;font-weight:800;font-size:16px;background:#2A5FD6;color:#fff;cursor:pointer}
.cdbtn.g{background:#1E9E55}.cdbtn.o{background:#F08A24}.cdbtn.w{background:#fff;color:#1F2A44;border:2px solid #CBD5E1}.cdbtn.p{background:#8E55C8}
.cdlv{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}
.cdlv button{border:3px solid #F2A900;border-radius:16px;padding:12px 8px;background:#fff;box-shadow:0 2px 6px #0001;font:inherit;font-weight:800;text-align:left;min-height:74px}
.cdlv button.dn{background:#E9F7E2}.cdlv button.lk{opacity:.45}
.cdtop{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cdgoal{background:#FFF8E1;border-radius:14px;padding:8px 12px;margin:6px 0;font-weight:700;font-size:15px}
.cdbar{display:flex;gap:6px;align-items:center;background:#F3E8FF;border-radius:14px;padding:6px 8px;margin:6px 0}
.cdbar input{flex:1;min-width:0;border:2px solid #C4B5FD;border-radius:10px;padding:8px;font:inherit;font-size:15px}
.cdwrap{display:flex;gap:8px;align-items:flex-start}
.cdstage{width:340px;flex:none}.cdstage canvas{width:100%;aspect-ratio:1;background:#fff;border-radius:16px;box-shadow:0 2px 8px #0002;touch-action:none}
.cdws{flex:1;height:68vh;min-height:360px;border-radius:16px;overflow:hidden;box-shadow:0 2px 8px #0002;background:#fff}
.cdrow{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;align-items:center}
.cdcount{font-weight:800;font-size:14px;padding:6px 10px;border-radius:10px;background:#EEF2FF}.cdcount.over{background:#FDE2E2;color:#B91C1C}
.cdmsg{margin-top:6px;border-radius:14px;padding:10px 12px;font-weight:800;font-size:16px}
.cdmsg.ok{background:#E9F7E2;color:#166534}.cdmsg.bad{background:#FFF1E6;color:#9A3412}
.cdh{width:320px;flex:none;height:68vh;min-height:360px;background:#fff;border-radius:16px;box-shadow:0 2px 10px #0003;display:flex;flex-direction:column;overflow:hidden}
.cdh.hid{display:none}.cdhh{background:#8E55C8;color:#fff;padding:10px 12px;font-weight:800;display:flex;align-items:center;gap:8px}
.cdhm{flex:1;overflow:auto;padding:10px;display:flex;flex-direction:column;gap:8px;background:#FAF7FF}
.cdhm .me{align-self:flex-end;background:#2A5FD6;color:#fff;border-radius:14px 14px 4px 14px;padding:8px 10px;max-width:85%}
.cdhm .hp{align-self:flex-start;background:#fff;border:1px solid #E9D5FF;border-radius:14px 14px 14px 4px;padding:8px 10px;max-width:90%}
.cdhi{display:flex;gap:6px;padding:8px;border-top:1px solid #eee}.cdhi input{flex:1;min-width:0;border:2px solid #C4B5FD;border-radius:10px;padding:8px;font:inherit}
.cdov{position:fixed;inset:0;background:#0006;z-index:70;display:flex;align-items:center;justify-content:center;padding:10px}
.cdovb{background:#fff;border-radius:20px;padding:14px;width:min(760px,100%);max-height:94vh;overflow:auto}
.cdpick{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.cdpick button{border:2px solid #E5E7EB;background:#fff;border-radius:10px;font-size:20px;padding:4px 8px;min-width:40px}
.cdpick button.on{border-color:#2A5FD6;background:#EEF2FF}
.cdfield{flex:1;min-width:0;display:flex;align-items:center;gap:0;border:2px solid #C4B5FD;border-radius:12px;background:#fff;padding-right:4px;box-sizing:border-box}
.cdfield.ta{align-items:flex-end;margin:8px 0;padding-bottom:4px}
.cdfield input,.cdfield textarea{flex:1;min-width:0;border:0!important;outline:none;background:transparent;margin:0!important;padding:9px 10px!important;box-shadow:none!important;font:inherit;font-size:16px}
.cdfield textarea{min-height:64px;resize:vertical}
.cdtl{flex:none;border:0;background:none;box-shadow:none;width:36px;height:36px;padding:0;display:flex;align-items:center;justify-content:center;font-size:20px;line-height:1;border-radius:10px;cursor:pointer}
.cdtl:active{background:#F3E8FF}.cdtl.on{background:#C62828;color:#fff}
.cdatt .cdfield{border-width:1px}
.cdmenu{position:fixed;z-index:80;background:#fff;border-radius:16px;box-shadow:0 8px 30px #0004;padding:6px;display:flex;flex-direction:column;min-width:210px}
.cdmenu button{border:0;background:none;text-align:left;padding:10px 12px;font:inherit;font-weight:800;font-size:16px;border-radius:10px}.cdmenu button:hover{background:#F3E8FF}
.cdatt{display:flex;align-items:center;gap:8px;background:#fff;border:2px dashed #C4B5FD;border-radius:12px;padding:6px;margin:4px 0}.cdatt img{height:56px;border-radius:8px}.cdatt input{flex:1;min-width:0;border:1px solid #ddd;border-radius:8px;padding:6px;font:inherit}
@media (max-width:820px){.cdwrap{flex-direction:column}.cdstage{width:100%;max-width:360px;margin:0 auto}.cdws{width:100%;height:62vh;flex:none}
 .cdh{width:auto;height:auto;min-height:0;max-height:42vh;margin:6px 0}.cdhm{min-height:70px}}
.blocklyToolboxCategory{padding:4px 0}.blocklyTreeLabel{font-family:Nunito,sans-serif;font-weight:800;font-size:15px}
`;document.head.appendChild(s)}

/* ---------- screens ---------- */
function cdStop(){CD.run++;CD.busy=false;try{if(CDREC){CDREC.want=false;CDREC.r&&CDREC.r.stop();CDREC=null}}catch(e){}try{if(typeof CD3!=='undefined'&&CD3){CD3.dispose();CD3=null}}catch(e){}try{if(CD.ws){CD.ws.dispose();CD.ws=null}}catch(e){CD.ws=null}const h=document.getElementById('cdHelp');h&&h.remove();cdMkClose()}
function openCoding(){if(!CHILD)return;if(typeof RESTING!=='undefined'&&RESTING[CHILD.id])return showRest();++NAVSEQ;try{Voice.stop()}catch(e){}cdStop();cdCss();setNav({v:'codeH',id:CHILD.id});
 const st=cdSt(),y=cdY();const T=(bg,ic,label,sub,fn)=>`<button class="kt" style="background:${bg}" onclick="${fn}"><span>${ic}</span>${label}<small style="font-weight:700;font-size:12px;opacity:.75">${sub}</small></button>`;
 const prog=c=>{const L=cdNum(c);let d=0;for(let i=0;i<L;i++)if(st.done[c+i])d++;return d+' / '+L+' done'};
 const tiles=y?T('#E0F2FE','🧭','Maze',prog('maze'),"cdCourse('maze')")+T('#E9F7E2','🎨','Artist',prog('art'),"cdCourse('art')")+T('#FFF3E0','🛠️','Free build',(st.proj.filter(p=>p.k!=='kart').length||0)+' projects',"cdProjects()")+T('#FDEBF3','⭐','My blocks',st.mine.filter(m=>m.w==='art'||m.w==='maze').length+' made',"cdMineList()")
  :T('#E0F2FE','🐰','Bunny path',prog('bun'),"cdCourse('bun')")+T('#FFF6D6','🖍️','Draw',prog('kdraw'),"cdCourse('kdraw')")+T('#E9F7E2','🎨','Free draw','draw anything',"cdFree('kart')")+T('#FDEBF3','⭐','My blocks',st.mine.filter(m=>m.w==='kart'||m.w==='kmaze').length+' made',"cdMineList()");
 render(`<b style="font-size:22px">💻 Coding</b>
 <div class="cdmind" style="margin-top:8px"><b>💭 ${y?"What's in your mind?":'What do you want to make?'}</b><div class="muted" style="font-size:14px">${y?'Type your idea – a game, a drawing, a story. '+cdHelper()+' will sit next to you and help you build it, one step at a time.':'Tell '+cdHelper()+'! We will make it together.'}</div>
 <div class="cdfield ta"><textarea id="cdIdea" placeholder="${y?'I want to make… (a rocket flying to the moon, a robot maze, a flower garden…)':'I want… (a house, a sun, a flower…)'}"></textarea>${cdTools('cdIdea')}</div><div id="cdIdea_att"></div>
 <button class="cdbtn p" onclick="cdIdeaGo()">✨ ${y?'Build it with ':'Make it with '}${esc(cdHelper())}</button></div>
 <div class="kgrid gm">${tiles}</div>`,true)}
function cdIdeaGo(){let t=(($('#cdIdea')||{}).value||'').trim();const at=cdAttTake('cdIdea');if(!t&&at)t='Something with my picture: '+at.n;if(!t)return toast(cdY()?'Type your idea first ✍️':'Type what you want 🖍️');const st=cdSt();const k=cdY()?'art':'kart';
 const p={id:'p'+Date.now(),n:t.slice(0,40),idea:t,k,ts:Date.now(),pic:at?at.id:''};st.proj.unshift(p);st.proj=st.proj.slice(0,30);cdPut(st);CD.firstAtt=at;cdOpen({p:p.id,first:1})}
function cdCourse(c){++NAVSEQ;cdStop();cdCss();setNav({v:'codeC',id:CHILD.id,c});const C=CD_COURSES[c],st=cdSt();
 const btn=(L,i)=>{const dn=st.done[c+i],lk=i>0&&!st.done[c+(i-1)]&&!dn;return `<button class="${dn?'dn':''} ${lk?'lk':''}" onclick="${lk?"toast('Finish the level before this one first 🔒')":`cdOpen({c:'${c}',i:${i}})`}"><div style="font-size:13px;opacity:.7">Level ${i+1}</div>${esc(L.t)}<div style="font-size:14px;margin-top:4px">${dn?'⭐'.repeat(dn):lk?'🔒':'▶ play'}</div></button>`};
 const N=cdNum(c);const all=[];for(let i=0;i<N;i++)all.push(btn(cdLv(c,i),i));let done=0;for(let i=0;i<N;i++)if(st.done[c+i])done++;
 render(`<b style="font-size:22px">${C.ic} ${C.t}</b> <span class="muted">${done} / ${N} done</span><div class="cdlv">${all.join('')}</div>
 <div style="margin:16px 0 30px;text-align:center">${done>=N?`<button class="cdbtn" id="cdBoostB" style="background:#1E6BFF;font-size:19px;padding:14px 22px;box-shadow:0 0 0 4px #BFD4FF" onclick="cdBoost('${c}')">🚀 Boost up – 15 more levels</button>`:`<div class="muted" style="font-weight:700">🚀 Finish all ${N} levels to unlock <b style="color:#1E6BFF">Boost up</b> – 15 more levels each time!</div>`}</div>`,true);
 setTimeout(()=>{const f=[...document.querySelectorAll('.cdlv button')].find(x=>!x.classList.contains('dn')&&!x.classList.contains('lk'));const t=f||document.getElementById('cdBoostB');t&&t.scrollIntoView({block:'center'})},50)}
function cdBoost(c){const st=cdSt();st.boost=st.boost||{};const N=cdNum(c);for(let i=0;i<N;i++)if(!st.done[c+i])return toast('Finish all levels first');st.boost[c]=(st.boost[c]||0)+1;cdPut(st);toast('🚀 15 new levels added!');sayFree(cdY()?'Boost up! 15 new levels!':'Yay! 15 new levels!','en');cdCourse(c);
 setTimeout(()=>{const b=[...document.querySelectorAll('.cdlv button')][N];b&&b.scrollIntoView({block:'center'})},120)}
function cdProjects(){++NAVSEQ;cdStop();cdCss();setNav({v:'codeJ',id:CHILD.id});const st=cdSt();const ps=st.proj.filter(p=>p.k==='art');
 render(`<b style="font-size:22px">🛠️ Free build</b><div class="cdrow"><button class="cdbtn g" onclick="cdFree('art')">➕ New empty project</button></div>
 <div class="cdlv">${ps.map(p=>`<button onclick="cdOpen({p:'${p.id}'})">💭 ${esc(p.n)}<div style="font-size:12px;opacity:.6;margin-top:4px">${new Date(p.ts).toLocaleDateString('en-IN')}</div></button>`).join('')||'<div class="muted">No projects yet. Type an idea in 💭 What\'s in your mind? on the Coding page.</div>'}</div>`,true)}
function cdFree(k){const st=cdSt();const p={id:'p'+Date.now(),n:(k==='kart'?'My drawing ':'My project ')+(st.proj.filter(x=>x.k===k).length+1),idea:'',k,ts:Date.now()};st.proj.unshift(p);st.proj=st.proj.slice(0,30);cdPut(st);cdOpen({p:p.id})}

/* level object for a screen */
function cdLevel(o){if(o.l3){const l=(typeof sgList==='function'?sgList('l3d'):[]).find(x=>x.id===o.l3);if(!l)return null;return {key:'l3c_'+l.id,t:l.n,g:'Code the robot 🤖 to the 💎 in your own 3D level!',m:l3ToMaze(l),b:MZ.concat(['fn','mine']),max:999,w:'maze',d3:1,th:l.th,l3:l.id}}
 if(o.p){const st=cdSt(),p=st.proj.find(x=>x.id===o.p);if(!p)return null;const F=CD_FREE[p.k];return Object.assign({},F,{key:'proj_'+p.id,w:p.k,t:p.n,proj:p})}
 const C=CD_COURSES[o.c];if(!C||o.i==null||o.i>=cdNum(o.c))return null;const L=Object.assign({},cdLv(o.c,o.i),{key:o.c+o.i,c:o.c,i:o.i,w:C.w,d3:C.d3});
 if(L.m==='rand'){const st=cdSt();if(!st.seed){st.seed=1+Math.floor(Math.random()*1e9);cdPut(st)}L.m=cdMaze(st.seed,7,5)}return L}
async function cdOpen(o){++NAVSEQ;const SEQ=NAVSEQ;cdStop();cdCss();const L=cdLevel(o);if(!L)return openCoding();CD.lv=L;CD.lastRes='';CD.chat=cdLsGet('chat_'+L.key)||[];
 setNav({v:'codeP',id:CHILD.id,c:o.c,i:o.i,p:o.p,l3:o.l3});const y=cdY();
 render(`<div class="cdtop"><b style="font-size:19px">${L.proj?'🛠️':L.l3?'🧊':CD_COURSES[L.c].ic} ${esc(L.t)}</b>${L.c?`<span class="muted">Level ${L.i+1}</span>`:''}<span style="flex:1"></span><button class="cdbtn w" onclick="cdHelpOpen()">💡 ${esc(cdHelper())}</button></div>
 ${L.proj&&L.proj.idea?`<div class="cdgoal">${L.proj.pic&&cdPic(L.proj.pic)?`<img src="${cdPic(L.proj.pic).src}" style="height:54px;border-radius:8px;vertical-align:middle;margin-right:6px">`:''}💭 My idea: ${esc(L.proj.idea)}</div>`:`<div class="cdgoal">🎯 ${esc(L.g)} <button class="cdbtn w" style="padding:2px 8px;font-size:14px" onclick="sayFree(${esc(JSON.stringify(L.g))},'en')">🔊</button></div>`}
 <div class="cdbar">💭<div class="cdfield"><input id="cdMind" placeholder="${y?"What's in your mind? Ask "+esc(cdHelper())+'…':'Ask '+esc(cdHelper())+'…'}" onkeydown="if(event.key==='Enter')cdMindGo()">${cdTools('cdMind')}</div><button class="cdbtn p" style="padding:8px 10px" onclick="cdMindGo()">Ask</button></div><div id="cdMind_att"></div><div id="cdSlotM"></div>
 <div class="cdwrap"><div class="cdstage">${L.d3?'<div id="cd3" style="width:100%;aspect-ratio:1;border-radius:16px;overflow:hidden;box-shadow:0 2px 8px #0002;background:#BFE6FF"></div>':'<canvas id="cdCv" width="400" height="400"></canvas>'}
  <div class="cdrow"><button class="cdbtn g" id="cdRunB" onclick="cdRunGo()">▶ Run</button><button class="cdbtn w" onclick="cdReset()">⟲ Reset</button>${L.max?`<span class="cdcount" id="cdCount"></span>`:''}</div>
  <div id="cdMsg"></div></div><div class="cdws" id="cdWs"><div class="card muted" style="margin:20px;text-align:center">Loading blocks…</div></div><div id="cdSlotD" style="display:contents"></div></div>`,true);
 if(L.d3){try{await sg3Load();if(SEQ===NAVSEQ){CD3=sg3Make($('#cd3'),L.m,L.th||'grass')}}catch(e){toast('Could not load 3D')}}
 cdDraw(cdWorld(L));
 try{await cdLoad()}catch(e){if(SEQ===NAVSEQ)$('#cdWs').innerHTML='<div class="card muted" style="margin:20px">Could not load blocks – check internet and open again.</div>';return}
 if(SEQ!==NAVSEQ)return;cdInject(L);if(o.first&&L.proj){const at=CD.firstAtt;CD.firstAtt=null;cdAsk(`(My idea) I want to make: ${L.proj.idea}. Help me start.`,1,at)}
 else if(!y&&L.c&&L.i===0)setTimeout(()=>{if(SEQ===NAVSEQ)sayFree(L.g,'en')},600)}
function cdToolbox(L){const has=t=>L.b.indexOf(t)>=0;const cats=[],y=cdY();
 const add=(name,col,types,key)=>{const t=types.filter(has);if(!t.length)return;cats.push({kind:'category',name,colour:col,contents:[{kind:'button',text:'➕ Make my own block',callbackKey:'cdMk'},...t.map(type=>({kind:'block',type}))]})};
 add(y?'Move':'Move',CD_COL.move,['mz_fwd','mz_turn','kd_go','kd_left','kd_right','ar_move','ar_turn','ar_jump']);
 add(y?'Loops':'Again',CD_COL.loop,['cd_repeat','kd_rep','mz_until','mz_while']);
 add('If',CD_COL.logic,['mz_if','mz_ifelse']);
 add('Draw',CD_COL.draw,['ar_circle','ar_pen','ar_width']);
 add('Fun',CD_COL.fun,['ar_color','ar_stamp','ar_pic','ar_say','ar_wait','ar_speed']);
 if(has('fn'))cats.push({kind:'category',name:'Functions',colour:CD_COL.fn,custom:'PROCEDURE'});
 cats.push({kind:'category',name:'⭐ My blocks',colour:CD_COL.mine,custom:'CDMINE'});
 return {kind:'categoryToolbox',contents:cats}}
function cdMineFor(L){const ok=cdMineOk(L);return cdSt().mine.filter(ok)}
function cdKw(w){return cdY()?w:(w==='maze'||w==='kmaze'?'kmaze':'kart')}
function cdMineOk(L){const all=t=>t.every(x=>L.b.indexOf(x)>=0||(x.indexOf('my_')===0));const w=cdKw(L.w);
 return m=>m.w===w&&all(cdTypes(m.body))}
function cdTypes(b,out){out=out||[];for(let x=b;x;x=x.next&&x.next.block){out.push(x.type);Object.values(x.inputs||{}).forEach(i=>i.block&&cdTypes(i.block,out))}return out}
function cdInject(L){const div=$('#cdWs');div.innerHTML='';const y=cdY();
 const ws=Blockly.inject(div,{toolbox:cdToolbox(L),media:'coding/media/',renderer:'zelos',trashcan:true,sounds:true,
  zoom:{controls:true,wheel:false,startScale:y?0.8:1.1,maxScale:2,minScale:0.4},move:{scrollbars:true,drag:true,wheel:true},theme:Blockly.Themes.Classic});
 CD.ws=ws;ws.registerButtonCallback('cdMk',()=>cdMkOpen(L));
 ws.registerToolboxCategoryCallback('CDMINE',()=>[{kind:'button',text:'➕ Make my own block',callbackKey:'cdMk'}].concat(cdMineFor(L).map(m=>({kind:'block',type:'my_'+m.id}))).concat(cdMineFor(L).length?[]:[{kind:'label',text:'No blocks yet – tap ➕'}]));
 const saved=cdLsGet('ws_'+L.key);let ok=false;if(saved){try{Blockly.serialization.workspaces.load(saved,ws);ok=L.w==='game2d'?ws.getTopBlocks(false).length>0:ws.getBlocksByType('cd_start',false).length>0}catch(e){ws.clear()}}
 if(!ok){ws.clear();if(L.w==='game2d'&&typeof sgTpl==='function')Blockly.serialization.workspaces.load(sgTpl('empty'),ws);else{const b=ws.newBlock('cd_start');b.initSvg();b.render();b.moveBy(30,30)}}
 ws.getBlocksByType('cd_start',false).forEach(b=>b.setDeletable(false));
 ws.addChangeListener(e=>{if(e.isUiEvent)return;cdCount();clearTimeout(CD.svT);CD.svT=setTimeout(()=>{try{if(CD.ws===ws)cdLsPut('ws_'+L.key,Blockly.serialization.workspaces.save(ws))}catch(x){}},400)});
 cdCount();window.addEventListener('resize',cdResize);setTimeout(cdResize,50)}
function cdResize(){try{CD.ws&&Blockly.svgResize(CD.ws)}catch(e){}}
function cdCount(){const el=$('#cdCount');if(!el||!CD.ws||!CD.lv)return;const n=cdBlocksUsed();el.textContent='🧱 '+n+' / '+CD.lv.max+' blocks';el.classList.toggle('over',n>CD.lv.max)}
function cdBlocksUsed(){const st=cdSt();let n=0;CD.ws.getAllBlocks(false).forEach(b=>{if(b.type==='cd_start'||b.isShadow())return;if(b.type.indexOf('my_')===0){const m=st.mine.find(x=>'my_'+x.id===b.type);n+=m?cdTypes(m.body).length:1}else n++});return n}

/* ---------- worlds ---------- */
const DX=[0,1,0,-1],DY=[-1,0,1,0];
function cdWorld(L){if(L.w==='maze'){const m=L.m.map(r=>r.split(''));let sx=0,sy=0,sd=1;m.forEach((r,y)=>r.forEach((c,x)=>{const k='^>v<'.indexOf(c);if(k>=0){sx=x;sy=y;sd=k;m[y][x]='.'}}));
  return {w:'maze',m,x:sx,y:sy,d:sd,win:false,crash:false,L}}
 const s=L.s||[200,200,0];return {w:L.w,x:s[0],y:s[1],a:s[2],pen:true,col:'#2A5FD6',wd:L.w==='kart'?6:4,items:[],say:'',L,tgt:L.sol?cdTarget(L):null}}
function cdTarget(L){const W={x:L.s[0],y:L.s[1],a:L.s[2],pen:true,col:'#000',wd:4,items:[]};const run=ops=>ops.forEach(o=>{if(o[0]==='r'){for(let i=0;i<o[1];i++)run(o[2])}else cdArtOp(W,o[0],o[1])});run(L.sol);return W.items.filter(i=>i.k==='l')}
function cdArtOp(W,op,v){const r=W.a*Math.PI/180;if(op==='m'||op==='b'||op==='j'||op==='jb'){const d=(op==='b'||op==='jb')?-v:v;const nx=W.x+Math.sin(r)*d,ny=W.y-Math.cos(r)*d;
  if(W.pen&&(op==='m'||op==='b'))W.items.push({k:'l',x1:W.x,y1:W.y,x2:nx,y2:ny,c:W.col==='rainbow'?'hsl('+((W.items.length*37)%360)+',85%,50%)':W.col,w:W.wd});W.x=nx;W.y=ny}
 else if(op==='t')W.a=(W.a+v+3600)%360;
 else if(op==='c'){const N=36;for(let i=0;i<N;i++){const a1=i/N*2*Math.PI,a2=(i+1)/N*2*Math.PI;W.items.push({k:'l',x1:W.x+Math.cos(a1)*v,y1:W.y+Math.sin(a1)*v,x2:W.x+Math.cos(a2)*v,y2:W.y+Math.sin(a2)*v,c:W.col==='rainbow'?'hsl('+(i*10)+',85%,50%)':W.col,w:W.wd})}}}
/* ---------- run the blocks (works on the saved block tree, makes a list of frames, then plays them) ---------- */
function cdExec(json,W){const tops=(json&&json.blocks&&json.blocks.blocks)||[];const procs={};tops.forEach(b=>{if(b.type==='procedures_defnoreturn')procs[(b.fields||{}).NAME]=b.inputs&&b.inputs.STACK&&b.inputs.STACK.block});
 const start=tops.find(b=>b.type==='cd_start');const frames=[];const st=cdSt();let steps=0,err='';const LIMIT=3000;
 const snap=(id)=>{if(W.w==='maze')frames.push({id,x:W.x,y:W.y,d:W.d,crash:W.crash,win:W.win});else frames.push({id,n:W.items.length,x:W.x,y:W.y,a:W.a,say:W.say,wait:W.wait||0,spd:W.spd||0});W.wait=0;W.spd=0};
 const done=()=>W.win||W.crash||err;
 const path=p=>{const d=p==='F'?W.d:p==='L'?(W.d+3)%4:(W.d+1)%4;const nx=W.x+DX[d],ny=W.y+DY[d];const c=(W.m[ny]||[])[nx];return c!==undefined&&c!=='#'};
 const fwd=()=>{const nx=W.x+DX[W.d],ny=W.y+DY[W.d];const c=(W.m[ny]||[])[nx];if(c===undefined||c==='#'){W.crash=true;return}W.x=nx;W.y=ny;if(c==='G')W.win=true};
 const F=b=>(b.fields||{});const IN=(b,k)=>b.inputs&&b.inputs[k]&&b.inputs[k].block;
 const run=(blk,hl,depth)=>{for(let b=blk;b&&!done();b=b.next&&b.next.block){if(++steps>LIMIT){err='loop';return}const id=hl||b.id,f=F(b),t=b.type;
  if(W.w==='maze'){
   if(t==='mz_fwd'||t==='kd_go'){fwd();snap(id)}
   else if(t==='mz_turn'||t==='kd_left'||t==='kd_right'){const L=t==='kd_left'||(t==='mz_turn'&&f.D==='L');W.d=L?(W.d+3)%4:(W.d+1)%4;snap(id)}}
  else{const kid=W.w==='kart';
   if(t==='kd_go'){cdArtOp(W,'m',60);snap(id)}else if(t==='kd_left'){cdArtOp(W,'t',-90);snap(id)}else if(t==='kd_right'){cdArtOp(W,'t',90);snap(id)}
   else if(t==='ar_move'){cdArtOp(W,f.D==='B'?'b':'m',+f.N||0);snap(id)}else if(t==='ar_jump'){cdArtOp(W,f.D==='B'?'jb':'j',+f.N||0);snap(id)}
   else if(t==='ar_turn'){cdArtOp(W,'t',(f.D==='L'?-1:1)*(+f.N||0));snap(id)}else if(t==='ar_circle'){cdArtOp(W,'c',+f.N||10);snap(id)}
   else if(t==='ar_color'){W.col=f.C||'#000'}else if(t==='ar_width'){W.wd=+f.N||4}else if(t==='ar_pen'){W.pen=f.D!=='U'}
   else if(t==='ar_stamp'){W.items.push({k:'s',x:W.x,y:W.y,e:f.E||'⭐'});snap(id)}else if(t==='ar_pic'){if(f.P&&f.P!=='none')W.items.push({k:'p',x:W.x,y:W.y,p:f.P,z:+f.N||120});snap(id)}else if(t==='ar_say'){W.say=String(f.T||'').slice(0,60);snap(id)}
   else if(t==='ar_wait'){W.wait=Math.min(5,+f.N||0);snap(id)}else if(t==='ar_speed'){W.spd=+f.S||1;snap(id)}}
  if(t==='cd_repeat'||t==='kd_rep'){const n=Math.min(200,+f.N||0);for(let i=0;i<n&&!done();i++)run(IN(b,'DO'),hl,depth)}
  else if(t==='mz_until'){let k=0;if(!IN(b,'DO')){err='loop';return}while(!done()&&W.w==='maze'){if(++k>400){err='loop';break}run(IN(b,'DO'),hl,depth)}}
  else if(t==='mz_while'){let k=0;while(!done()&&path(f.P)){if(++k>400){err='loop';break}run(IN(b,'DO'),hl,depth)}}
  else if(t==='mz_if'){if(path(f.P))run(IN(b,'DO'),hl,depth);else snap(id)}
  else if(t==='mz_ifelse'){run(path(f.P)?IN(b,'DO'):IN(b,'ELSE'),hl,depth)}
  else if(t==='procedures_callnoreturn'){const nm=(b.extraState||{}).name||F(b).NAME;if(depth>20){err='deep';return}if(procs[nm])run(procs[nm],hl,depth+1)}
  else if(t.indexOf('my_')===0){if(depth>20){err='deep';return}const m=st.mine.find(x=>'my_'+x.id===t);if(m&&m.body)run(m.body,id,depth+1)}}};
 if(start)run(start.next&&start.next.block,null,0);return {frames,err}}
function cdDraw(W,fr,hl){if(W.L&&W.L.d3){if(typeof cd3Draw==='function')cd3Draw(W,fr);return}const cv=$('#cdCv');if(!cv)return;const g=cv.getContext('2d');g.clearRect(0,0,400,400);const y=cdY();
 if(W.w==='maze'){const m=W.m,H=m.length,Wd=m[0].length,c=Math.floor(Math.min(400/Wd,400/H)),ox=(400-c*Wd)/2,oy=(400-c*H)/2;
  g.fillStyle=y?'#2E7D32':'#81C784';g.fillRect(0,0,400,400);g.textAlign='center';g.textBaseline='middle';
  m.forEach((r,yy)=>r.forEach((ch,xx)=>{const X=ox+xx*c,Y=oy+yy*c;if(ch==='#'){g.font=Math.floor(c*.8)+'px serif';g.fillText(y?'🌲':'🌷',X+c/2,Y+c/2)}else{g.fillStyle=y?'#F3E9D2':'#FFF3C4';g.fillRect(X+1,Y+1,c-2,c-2);if(ch==='G'){g.font=Math.floor(c*.7)+'px serif';g.fillText(y?'💎':'🥕',X+c/2,Y+c/2)}}}));
  const p=fr||{x:W.x,y:W.y,d:W.d};const X=ox+p.x*c+c/2,Y=oy+p.y*c+c/2;
  g.save();g.translate(X,Y);g.rotate(p.d*Math.PI/2);g.fillStyle=p.crash?'#E53935':'#FFB300';g.beginPath();g.moveTo(0,-c*.52);g.lineTo(-c*.16,-c*.34);g.lineTo(c*.16,-c*.34);g.closePath();g.fill();g.restore();
  g.font=Math.floor(c*.72)+'px serif';g.fillText(p.crash?'💥':(p.win?'🥳':(y?'🤖':'🐰')),X,Y+2);return}
 g.fillStyle='#FFFFFF';g.fillRect(0,0,400,400);
 if(W.tgt){g.lineCap='round';W.tgt.forEach(s=>{g.strokeStyle='#DADDE3';g.lineWidth=12;g.beginPath();g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2);g.stroke()})}
 const n=fr?fr.n:W.items.length;g.lineCap='round';g.textAlign='center';g.textBaseline='middle';
 for(let i=0;i<n;i++){const it=W.items[i];if(it.k==='l'){g.strokeStyle=it.c;g.lineWidth=it.w;g.beginPath();g.moveTo(it.x1,it.y1);g.lineTo(it.x2,it.y2);g.stroke()}else if(it.k==='p'){const im=cdImg(it.p);if(im&&im.complete&&im.naturalWidth){const k=it.z/Math.max(im.naturalWidth,im.naturalHeight);g.drawImage(im,it.x-im.naturalWidth*k/2,it.y-im.naturalHeight*k/2,im.naturalWidth*k,im.naturalHeight*k)}}else{g.font='30px serif';g.fillText(it.e,it.x,it.y)}}
 const p=fr||{x:W.x,y:W.y,a:W.a,say:W.say};g.save();g.translate(p.x,p.y);g.rotate((p.a||0)*Math.PI/180);g.fillStyle='#FFB300';g.beginPath();g.moveTo(0,-16);g.lineTo(-9,6);g.lineTo(9,6);g.closePath();g.fill();g.restore();
 g.font='26px serif';g.fillText(y?'🧑‍🎨':'🐰',p.x,p.y+18);
 if(p.say){g.font='bold 16px Nunito,sans-serif';const tw=Math.min(300,g.measureText(p.say).width+20),bx=Math.max(4,Math.min(396-tw,p.x-tw/2)),by=Math.max(4,p.y-70);g.fillStyle='#fff';g.strokeStyle='#8E55C8';g.lineWidth=2;g.beginPath();g.roundRect?g.roundRect(bx,by,tw,30,10):g.rect(bx,by,tw,30);g.fill();g.stroke();g.fillStyle='#1F2A44';g.fillText(p.say,bx+tw/2,by+15)}}
function cdReset(){CD.run++;CD.busy=false;const b=$('#cdRunB');if(b){b.disabled=false;b.textContent='▶ Run'}try{CD.ws&&CD.ws.highlightBlock(null)}catch(e){}$('#cdMsg')&&($('#cdMsg').innerHTML='');if(CD.lv)cdDraw(cdWorld(CD.lv))}
async function cdRunGo(){if(!CD.ws||!CD.lv)return;if(CD.busy)return cdReset();const L=CD.lv,W=cdWorld(L);const json=Blockly.serialization.workspaces.save(CD.ws);const R=cdExec(json,W);
 const my=++CD.run;CD.busy=true;const b=$('#cdRunB');if(b)b.textContent='⏹ Stop';$('#cdMsg').innerHTML='';const y=cdY();let spd=y?1:0.6;
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 for(const f of R.frames){if(my!==CD.run)return;try{CD.ws.highlightBlock(f.id)}catch(e){}if(f.spd)spd=f.spd;cdDraw(W,f);await sleep(((W.w==='maze'?380:140)/spd)+(f.wait||0)*1000)}
 if(my!==CD.run)return;try{CD.ws.highlightBlock(null)}catch(e){}CD.busy=false;if(b)b.textContent='▶ Run';if(!R.frames.length)cdDraw(W);cdResult(L,W,R)}
function cdArtMatch(W){const tg=W.tgt||[],dr=W.items.filter(i=>i.k==='l');if(!dr.length)return false;
 const pts=segs=>{const p=[];segs.forEach(s=>{const L=Math.hypot(s.x2-s.x1,s.y2-s.y1),n=Math.max(1,Math.ceil(L/6));for(let i=0;i<=n;i++)p.push([s.x1+(s.x2-s.x1)*i/n,s.y1+(s.y2-s.y1)*i/n])});return p};
 const near=(p,segs)=>segs.some(s=>{const vx=s.x2-s.x1,vy=s.y2-s.y1,L2=vx*vx+vy*vy;let t=L2?((p[0]-s.x1)*vx+(p[1]-s.y1)*vy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(s.x1+vx*t-p[0],s.y1+vy*t-p[1])<=5});
 return pts(tg).every(p=>near(p,dr))&&pts(dr).every(p=>near(p,tg))}
function cdResult(L,W,R){const el=$('#cdMsg');const y=cdY(),nm=cdName();let ok=false,why='';
 if(R.err==='loop')why=y?'🔁 Your loop never stopped. Check what is inside it.':'Bunny got tired! Try again.';
 else if(R.err==='deep')why='Your blocks call themselves again and again. Change your block.';
 else if(L.free){ok=true}
 else if(W.w==='maze'){ok=W.win;if(!ok)why=W.crash?(y?'💥 Oops! The robot bumped into a tree. Look at the block that lit up last.':'Oops! Bunny bumped into a flower. Try again!'):(y?'The robot stopped before the 💎. Add more blocks.':'Bunny did not reach the carrot yet. Add more blocks!')}
 else{ok=cdArtMatch(W);if(!ok)why=y?'Almost! Your drawing is not the same as the grey picture yet. Check the numbers.':'Not yet! Look at the grey picture and try again.'}
 if(L.free){el.innerHTML='';return}
 if(ok){const n=cdBlocksUsed(),stars=n<=L.max?3:2;const st=cdSt();st.done[L.key]=Math.max(st.done[L.key]||0,stars);if(L.m&&L.c==='maze'&&L.i===CD_COURSES.maze.lv.length-1)st.seed=1+Math.floor(Math.random()*1e9);cdPut(st);
  const next=L.c&&L.i+1<cdNum(L.c);if(L.l3&&typeof sgList==='function'){const ls=sgList('l3d'),me=ls.find(x=>x.id===L.l3);if(me){me.coded=Math.max(me.coded||0,stars);sgPutList('l3d',ls)}}
  el.innerHTML=`<div class="cdmsg ok">🎉 ${y?'You did it, '+esc(nm)+'!':'Yay! Well done, '+esc(nm)+'!'} ${'⭐'.repeat(stars)}${stars<3?`<div style="font-size:14px;font-weight:700">You used ${n} blocks. Can you do it with ${L.max} for ⭐⭐⭐?</div>`:''}
  <div class="cdrow">${L.l3?`<button class="cdbtn g" onclick="l3Edit('${L.l3}')">✏️ Change my level</button>`:next?`<button class="cdbtn g" onclick="cdOpen({c:'${L.c}',i:${L.i+1}})">Next level ▶</button>`:L.c==='maze'&&L.m?`<button class="cdbtn g" onclick="cdOpen({c:'maze',i:${L.i}})">🎲 New maze</button>`:`<button class="cdbtn g" onclick="cdCourse('${L.c}')">All levels</button>`}<button class="cdbtn w" onclick="cdReset()">Stay here</button></div></div>`;
  sayFree(y?'You did it, '+nm+'!':'Yay! Well done, '+nm+'!','en');CD.lastRes='It worked!'}
 else{el.innerHTML=`<div class="cdmsg bad">${why}<div class="cdrow"><button class="cdbtn p" onclick="cdAsk('My program did not work. ${esc(why.replace(/[\'\"]/g,''))} Can you give me a hint?')">💡 Ask ${esc(cdHelper())} for a hint</button><button class="cdbtn w" onclick="cdReset()">⟲ Try again</button></div></div>`;
  if(!y)sayFree(why,'en');CD.lastRes=why}}

/* ---------- helper beside the blocks ---------- */
function cdHelpOpen(){let h=$('#cdHelp');const slot=$(matchMedia('(max-width:820px)').matches?'#cdSlotM':'#cdSlotD');if(!slot)return;if(h&&h.parentNode!==slot){h.remove();h=null}if(!h){slot.insertAdjacentHTML('beforeend',`<div class="cdh" id="cdHelp"><div class="cdhh">💡 ${esc(cdHelper())} <span style="font-weight:600;font-size:13px;opacity:.85">– your coding helper</span><span style="flex:1"></span><button class="cdbtn" style="background:#ffffff33;padding:4px 10px" onclick="cdHelpClose()">✕</button></div><div class="cdhm" id="cdHm"></div><div id="cdHin_att"></div><div class="cdhi"><div class="cdfield"><input id="cdHin" placeholder="Ask anything…" onkeydown="if(event.key==='Enter')cdHelpSend()">${cdTools('cdHin')}</div><button class="cdbtn p" onclick="cdHelpSend()">Send</button></div></div>`);h=$('#cdHelp')}
 h.classList.remove('hid');cdHelpDraw();setTimeout(cdResize,30)}
function cdHelpClose(){const h=$('#cdHelp');h&&h.classList.add('hid');setTimeout(cdResize,30)}
function cdHelpDraw(){const m=$('#cdHm');if(!m)return;const y=cdY();
 m.innerHTML=(CD.chat.length?'':`<div class="hp">Hi ${esc(cdName())}! 👋 ${y?"I'm right here. Tell me what you want to make, or ask me when you are stuck. I will help one small step at a time – you do the building!":"I'm here! Ask me anything."}</div>`)+
  CD.chat.map(x=>x.r==='me'?`<div class="me">${x.img&&cdPic(x.img)?`<img src="${cdPic(x.img).src}" style="display:block;max-width:160px;border-radius:10px;margin-bottom:4px">`:''}${esc(x.t)}</div>`:`<div class="hp">${esc(x.t)} <button style="border:0;background:none;font-size:16px;cursor:pointer" onclick="sayFree(${esc(JSON.stringify(x.t))},'en')">🔊</button></div>`).join('')+(CD.wait?'<div class="hp">• • •</div>':'');m.scrollTop=m.scrollHeight}
function cdHelpSend(){const i=$('#cdHin');const t=(i&&i.value||'').trim();const at=cdAttTake('cdHin');if(!t&&!at)return;i.value='';cdAsk(t,0,at)}
function cdMindGo(){const i=$('#cdMind');const t=(i&&i.value||'').trim();const at=cdAttTake('cdMind');if(at)return (i.value='',cdAsk(t,0,at));if(!t)return toast(cdY()?'Type what is in your mind 💭':'Type here 🖍️');i.value='';cdAsk(t)}
function cdProgText(){if(!CD.ws)return '(nothing yet)';const json=Blockly.serialization.workspaces.save(CD.ws);const st=cdSt();const lines=[];
 const nm=b=>{const f=b.fields||{};switch(b.type){case 'cd_start':return 'when run';case 'mz_fwd':return 'move forward';case 'mz_turn':return 'turn '+(f.D==='L'?'left':'right');case 'cd_repeat':return 'repeat '+f.N+' times';case 'mz_until':return 'repeat until goal';case 'mz_while':return 'while path '+f.P;case 'mz_if':return 'if path '+({F:'ahead',L:'left',R:'right'}[f.P]);case 'mz_ifelse':return 'if path '+({F:'ahead',L:'left',R:'right'}[f.P])+' / else';
  case 'kd_go':return 'Go';case 'kd_left':return 'Turn left';case 'kd_right':return 'Turn right';case 'kd_rep':return 'Do '+f.N+' times';case 'ar_move':return 'move '+(f.D==='B'?'backward':'forward')+' '+f.N;case 'ar_turn':return 'turn '+(f.D==='L'?'left':'right')+' '+f.N+' degrees';case 'ar_jump':return 'jump '+(f.D==='B'?'backward':'forward')+' '+f.N;
  case 'ar_color':return 'colour '+f.C;case 'ar_circle':return 'circle size '+f.N;case 'ar_stamp':return 'stamp '+f.E;case 'ar_pic':{const q=cdPic(f.P);return 'show my picture "'+(q?q.n:'?')+'"'}case 'ar_say':return 'say "'+f.T+'"';case 'ar_pen':return 'pen '+(f.D==='U'?'up':'down');case 'ar_width':return 'pen size '+f.N;case 'ar_wait':return 'wait '+f.N;case 'ar_speed':return 'speed';
  case 'procedures_defnoreturn':return 'function "'+f.NAME+'":';case 'procedures_callnoreturn':return 'use function "'+((b.extraState||{}).name||'')+'"';default:{const m=st.mine.find(x=>'my_'+x.id===b.type);return m?'my block "'+m.n+'"':b.type.replace(/^g_/,'')+' '+Object.values(f).join(' ')}}};
 const walk=(b,d)=>{for(let x=b;x;x=x.next&&x.next.block){lines.push('  '.repeat(d)+nm(x));Object.entries(x.inputs||{}).forEach(([k,i])=>{if(i.block){if(k==='ELSE')lines.push('  '.repeat(d)+'else:');walk(i.block,d+1)}})}};
 ((json.blocks||{}).blocks||[]).forEach(b=>walk(b,0));return lines.join('\n').slice(0,1500)||'(nothing yet)'}
async function cdAsk(text,auto,at){cdHelpOpen();const L=CD.lv;if(!L)return;const y=cdY();text=text||'Look at my picture!';CD.chat.push({r:'me',t:text.replace(/^\(My idea\)\s*/,'💭 '),img:at?at.id:''});if(at)text+=` (I added my picture "${at.n}". It is saved in my pictures; the 🖼️ show my picture block can put it on the drawing.)`;CD.wait=1;cdHelpDraw();const SEQ=NAVSEQ;
 const blocks=L.bdesc||[...new Set(L.b.filter(b=>b!=='mine'&&b!=='fn'))].map(b=>({mz_fwd:'move forward',mz_turn:'turn left/right',cd_repeat:'repeat N times',mz_until:'repeat until goal',mz_while:'while path',mz_if:'if path',mz_ifelse:'if path / else',kd_go:'Go',kd_left:'Turn left',kd_right:'Turn right',kd_rep:'Do N times',ar_move:'move forward/backward by pixels',ar_turn:'turn right/left by degrees',ar_jump:'jump (no line)',ar_color:'colour',ar_width:'pen size',ar_pen:'pen up/down',ar_circle:'circle',ar_stamp:'stamp a sticker emoji',ar_pic:'show my own picture (photos the child added with ➕)',ar_say:'say words',ar_wait:'wait',ar_speed:'speed'}[b]||b)).join(', ')+(L.b.indexOf('fn')>=0?', functions':'')+', my own blocks (➕)';
 const hist=CD.chat.slice(-9,-1).map(x=>(x.r==='me'?cdName():cdHelper())+': '+x.t).join('\n');
 const scr=L.scr||(L.free?'Free build: drawing canvas 400x400, the artist starts in the middle facing up.':(L.w==='maze'?`Maze puzzle "${L.t}": reach the goal. Map rows (# tree, . path, G goal, ^>v< start): ${L.m.join(' | ')}`:`Drawing puzzle "${L.t}": copy the grey picture.`)+` Task: ${L.g} Best answer uses ${L.max} blocks.`);
 const q=`(Coding helper) You are ${cdHelper()}, a kind coding helper sitting BESIDE ${cdName()} (${y?'age 10, Class 4':'age 5, LKG – use very short, very simple English words'}) while ${y?'he':'she'} builds a program with drag-and-drop blocks (like code.org) in the app's 💻 Coding section.
Screen: ${scr}
${L.proj&&L.proj.idea?'Child\'s idea for this project: '+L.proj.idea+'\n':''}Blocks on this screen: ${blocks}. The ➕ button at the top of every block group makes the child's own block.
Child's blocks now:
${cdProgText()}
Last run: ${CD.lastRes||'not run yet'}
${hist?'Talk so far:\n'+hist+'\n':''}${cdName()} says: "${text}"
Rules: reply in ${y?'2–4':'1–2'} short simple English sentences. Help ONE small next step only (which block to drag, which number to change, where to put it). Never write the whole program or the full answer – let the child build it, then say "Press ▶ Run". For a big idea, break it into tiny steps using only the blocks above and start with step 1. If something is wrong, point to the exact block and ask a question that makes them think. Praise trying. No names of companies or tools.`;
 let ans='';try{const r=await api('talk',CHILD.id,'story',q);ans=String(r&&(r.text||r.say)||'').trim()}catch(e){}
 CD.wait=0;if(!ans)ans=y?'Hmm, I could not hear you right now. Try again in a moment!':'Try again!';
 if(CD.lv===L){CD.chat.push({r:'hp',t:ans});CD.chat=CD.chat.slice(-30);cdLsPut('chat_'+L.key,CD.chat);if(SEQ===NAVSEQ){cdHelpDraw();if(!y)sayFree(ans,'en')}}}

/* ---------- ➕ make my own block ---------- */
function cdMkClose(){const o=$('#cdMk');if(o)o.remove();try{CD.mk&&CD.mk.ws&&CD.mk.ws.dispose()}catch(e){}CD.mk=null}
const CD_EMO=['⭐','🚀','🌀','🔺','🟦','🌸','🐍','⚡','🎯','🪜','🏃','🦘','🎨','💫','🔁','🐢'];
const CD_MKCOL=['#C2367C','#E8533D','#F08A24','#1E9E55','#13A89E','#2E6FD8','#8E55C8','#795548'];
async function cdMkOpen(L,edit){await cdLoad();cdMkClose();const y=cdY();const m=edit?Object.assign({},edit):{id:'b'+Date.now().toString(36),n:'',e:CD_EMO[0],c:CD_MKCOL[0],w:cdKw(L.w)};
 CD.mk={m,L};$('#app').insertAdjacentHTML('beforeend',`<div class="cdov" id="cdMk"><div class="cdovb">
 <b style="font-size:19px">➕ ${edit?'Change my block':'Make my own block'}</b>
 <div class="cdmind" style="padding:10px;margin-top:8px"><b>💭 ${y?'What block do you want to make? Ask '+esc(cdHelper()):'What should your block do? Tell '+esc(cdHelper())}</b>
 <div class="cdbar" style="margin:6px 0 0;background:#fff"><div class="cdfield"><input id="cdMkD" placeholder="${y?(L.w==='maze'?'e.g. move 3 steps and turn right':'e.g. draw a square, a star, a zig-zag'):'e.g. go 2 times and turn'}" onkeydown="if(event.key==='Enter')cdMkAI()">${cdTools('cdMkD')}</div><button class="cdbtn p" style="padding:8px 10px" onclick="cdMkAI()">✨ Ask</button></div><div id="cdMkD_att"></div><div id="cdMkAns" style="margin-top:6px;font-weight:700"></div></div>
 <div style="margin-top:8px;font-weight:800">1. Name</div><div class="cdbar" style="margin:4px 0;background:none;padding:0"><div class="cdfield"><input id="cdMkN" maxlength="24" value="${esc(m.n)}" placeholder="${y?'e.g. zig-zag, square, jump twice':'e.g. hop'}">${cdTools('cdMkN')}</div></div><div id="cdMkN_att" style="display:none"></div>
 <div style="margin-top:8px;font-weight:800">2. Picture</div><div class="cdpick" id="cdMkE">${CD_EMO.map(e=>`<button class="${e===m.e?'on':''}" onclick="cdMkPick('e','${e}',this)">${e}</button>`).join('')}</div>
 <div style="font-weight:800">3. Colour</div><div class="cdpick" id="cdMkC">${CD_MKCOL.map(c=>`<button class="${c===m.c?'on':''}" style="background:${c}" onclick="cdMkPick('c','${c}',this)">&nbsp;</button>`).join('')}</div>
 <div style="font-weight:800">4. What does it do?</div><div class="muted" style="font-size:14px">⬅️ Tap a group on the left (${y?'Move, Loops…':'Move, Again…'}) and drag blocks into <b>🧩 my block does</b> – or tell ${esc(cdHelper())} at the top and the blocks come in by themselves. You can change any block after.</div>
 <div id="cdMkWs" style="height:46vh;min-height:280px;border-radius:14px;overflow:hidden;box-shadow:0 1px 6px #0002;margin-top:6px"></div>
 <div class="cdrow" style="margin-top:10px"><button class="cdbtn g" onclick="cdMkSave()">✅ Save my block</button><button class="cdbtn w" onclick="cdMkClose()">Cancel</button>${edit?`<button class="cdbtn w" style="color:#B91C1C" onclick="cdMkDel('${m.id}')">🗑️ Delete</button>`:''}</div></div></div>`);
 const base=Object.assign({},L,{b:L.b.filter(x=>x!=='fn'&&x!=='mine')});const tb=(L.w==='game2d'&&typeof sgToolbox==='function')?sgToolbox():cdToolbox(base);tb.contents=tb.contents.filter(c=>!c.custom).map(c=>Object.assign({},c,{contents:c.contents.filter(i=>i.kind!=='button')}));
 const others=cdMineFor(L).filter(x=>x.id!==m.id);if(others.length)tb.contents.push({kind:'category',name:'⭐ My blocks',colour:CD_COL.mine,contents:others.map(x=>({kind:'block',type:'my_'+x.id}))});
 const ws=Blockly.inject($('#cdMkWs'),{toolbox:tb,media:'coding/media/',renderer:'zelos',trashcan:true,zoom:{controls:true,startScale:y?0.8:1.1},move:{scrollbars:true,drag:true,wheel:true}});CD.mk.ws=ws;
 const d=ws.newBlock('cd_mydef');d.initSvg();d.render();d.moveBy(20,20);d.setDeletable(false);
 if(m.body){try{const b=Blockly.serialization.blocks.append(m.body,ws);d.getInput('DO').connection.connect(b.previousConnection)}catch(e){}}}
function cdMkPick(k,v,el){if(!CD.mk)return;CD.mk.m[k]=v;el.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));el.classList.add('on')}
function cdMkSave(){const K=CD.mk;if(!K)return;const m=K.m;m.n=(($('#cdMkN')||{}).value||'').trim().slice(0,24);if(!m.n)return toast('Give your block a name ✍️');
 const d=K.ws.getBlocksByType('cd_mydef',false)[0];const first=d&&d.getInputTargetBlock('DO');if(!first)return toast('Put some blocks inside 🧩 my block does:');
 m.body=Blockly.serialization.blocks.save(first,{addCoordinates:false,addInputBlocks:true,addNextBlocks:true});const st=cdSt();const i=st.mine.findIndex(x=>x.id===m.id);if(i>=0)st.mine[i]=m;else st.mine.push(m);st.mine=st.mine.slice(-40);cdPut(st);
 delete Blockly.Blocks['my_'+m.id];cdRegMine(m);cdMkClose();
 if(CD.ws){try{const sv=Blockly.serialization.workspaces.save(CD.ws);CD.ws.clear();Blockly.serialization.workspaces.load(sv,CD.ws);CD.ws.getBlocksByType('cd_start',false).forEach(b=>b.setDeletable(false));CD.ws.getToolbox()&&CD.ws.getToolbox().refreshSelection()}catch(e){}}
 toast('⭐ Saved! Find "'+m.n+'" in ⭐ My blocks');if((getNav()||{}).v==='codeM')cdMineList()}
function cdMkDel(id){const st=cdSt();st.mine=st.mine.filter(x=>x.id!==id);cdPut(st);cdMkClose();toast('Block deleted');if((getNav()||{}).v==='codeM')cdMineList()}
async function cdMineList(){++NAVSEQ;cdStop();cdCss();setNav({v:'codeM',id:CHILD.id});const y=cdY();const st=cdSt();const mine=st.mine.filter(m=>y?(m.w==='art'||m.w==='maze'||m.w==='game2d'):(m.w==='kart'||m.w==='kmaze'));
 render(`<b style="font-size:22px">⭐ My blocks</b><div class="muted" style="margin-top:4px">Blocks you made yourself. Tap one to change it.</div>
 <div class="cdrow"><button class="cdbtn g" onclick="cdMkNew('${y?'art':'kart'}')">➕ New ${y?'drawing':''} block</button>${y?`<button class="cdbtn" onclick="cdMkNew('maze')">➕ New maze block</button>`:''}</div>
 <div class="cdlv">${mine.map(m=>`<button style="background:${m.c};color:#fff" onclick="cdMkEdit('${m.id}')">${m.e} ${esc(m.n)}<div style="font-size:12px;opacity:.85;margin-top:4px">${m.w==='maze'?'🧭 maze':m.w==='game2d'?'🎮 2D game':'🎨 drawing'} · ${cdTypes(m.body).length} blocks inside</div></button>`).join('')||'<div class="muted">No blocks yet.</div>'}</div>`,true)}
function cdMkNew(w){cdMkOpen(w==='maze'?{w:'maze',b:MZ.slice()}:Object.assign({},CD_FREE[w],{w}))}
function cdMkEdit(id){const m=cdSt().mine.find(x=>x.id===id);if(!m)return;const L=m.w==='game2d'?{w:'game2d',b:SG_TYPES.slice()}:m.w==='maze'?{w:'maze',b:MZ.slice()}:Object.assign({},CD_FREE[m.w],{w:m.w});cdMkOpen(L,m)}

/* ---------- back + reopen after reload ---------- */
function codeBack(n){if(!n||!CHILD||!n.v||String(n.v).indexOf('code')!==0)return false;if(typeof ADMIN_VIEW==='function'&&ADMIN_VIEW())return false;if(typeof studioBack==='function'&&studioBack(n))return true;
 if($('#cdMk')){cdMkClose();return true}
 if(n.v==='codeH'){cdStop();openGames();return true}
 if(n.v==='codeC'&&n.c==='m3d'){cdStop();open3DCode();return true}
 if(n.v==='codeP'){if(n.l3){cdStop();l3Edit(n.l3);return true}if(n.c){cdCourse(n.c);return true}const st=cdSt(),p=st.proj.find(x=>x.id===n.p);if(p&&p.k==='art'){cdProjects();return true}openCoding();return true}
 openCoding();return true}
function codeRestore(n){if(/^code[23]/.test(n.v)&&typeof studioRestore==='function')return studioRestore(n);if(n.v==='codeC')return cdCourse(n.c);if(n.v==='codeP')return cdOpen({c:n.c,i:n.i,p:n.p,l3:n.l3});if(n.v==='codeJ')return cdProjects();if(n.v==='codeM')return cdMineList();return openCoding()}

/* ---------- 🎤 speak + ➕ pictures (beside every typing box: idea box, 💭 bar, helper chat) ---------- */
function cdTools(id){return `<button class="cdtl" id="${id}_mic" title="Speak" onclick="cdMic('${id}')">🎤</button><button class="cdtl" title="More" onclick="cdPlus('${id}',this)">➕</button>`}
function cdPics(){return cdLsGet('pics')||[]}
function cdPic(id){return cdPics().find(x=>x.id===id)}
const CDIMG={};function cdImg(id){if(CDIMG[id])return CDIMG[id];const p=cdPic(id);if(!p)return null;const im=new Image();im.onload=()=>{if(CD.lv&&!CD.busy)try{cdDraw(cdWorld(CD.lv))}catch(e){}};im.src=p.src;CDIMG[id]=im;return im}
let CDREC=null;
/* 🎤 voice typing – same way as the App changes mic: stop every other listener first, wait a moment, keep listening through pauses, tap again to stop */
function cdMicUI(id,on){const b=$('#'+id+'_mic');if(!b)return;b.classList.toggle('on',!!on);b.textContent=on?'■':'🎤';b.title=on?'Tap to stop':'Speak'}
function cdMic(id){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(CDREC){const was=CDREC;was.want=false;try{was.r&&was.r.stop()}catch(e){}CDREC=null;cdMicUI(was.id,0);return}
 if(!SR)return toast('Voice typing needs Chrome – open YD in Chrome on the phone or laptop');const el=$('#'+id);if(!el)return;
 try{Voice.stop()}catch(e){}try{Wake.stop()}catch(e){}try{Live.on&&Live.stop&&Live.stop()}catch(e){}try{if(typeof Ears!=='undefined'&&Ears.on)Ears.stop()}catch(e){}try{if(typeof TYPEREC!=='undefined'&&TYPEREC){TYPEREC.off=true;TYPEREC.abort()}}catch(e){}try{releaseMic()}catch(e){}
 const st={id,want:true,txt:el.value?el.value.trim():'',tries:0,net:0,r:null};CDREC=st;cdMicUI(id,1);toast(cdY()?'🎤 Speak now… tap ■ to stop':'🎤 Talk now!');setTimeout(()=>cdMicTurn(st),400)}
function cdMicTurn(st){if(CDREC!==st||!st.want)return;const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const r=new SR();st.r=r;r.lang='en-IN';r.continuous=true;r.interimResults=true;let fin='';
 r.onresult=e=>{let inter='';fin='';for(let i=0;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t+' ';else inter+=t}const el=$('#'+st.id);if(el)el.value=(st.txt+' '+fin+inter).replace(/\s+/g,' ').trim()};
 r.onerror=e=>{if(e.error==='aborted'||e.error==='no-speech')return;if(e.error==='network'){st.net++;return}
  if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'){st.want=false;CDREC=null;cdMicUI(st.id,0);try{micBlocked(false,()=>toast('Tap 🎤 again'),()=>toast('Voice typing is not working here now – please type'))}catch(x){toast('Please allow the microphone, then tap 🎤 again')}}};
 r.onend=()=>{if(fin.trim())st.txt=(st.txt+' '+fin.trim()).replace(/\s+/g,' ').trim();const el=$('#'+st.id);if(el&&st.txt)el.value=st.txt;if(CDREC!==st)return;
  if(st.want&&st.tries<40&&st.net<6){st.tries++;setTimeout(()=>cdMicTurn(st),st.net?700:250);return}
  CDREC=null;cdMicUI(st.id,0);if(st.net>=6)toast('Internet is weak – please type in the box')};
 try{r.start()}catch(e){setTimeout(()=>{if(CDREC===st)cdMicTurn(st)},500)}}
function cdMenuClose(){const m=$('#cdMenu');m&&m.remove()}
function cdPlus(id,btn){cdMenuClose();const r=btn.getBoundingClientRect();const pics=cdPics();
 document.body.insertAdjacentHTML('beforeend',`<div class="cdmenu" id="cdMenu"><button onclick="cdMenuClose();cdPick('${id}',1)">📷 Take a photo</button><button onclick="cdMenuClose();cdPick('${id}',0)">🖼️ Choose a picture</button><button onclick="cdMenuClose();cdMic('${id}')">🎤 Speak instead of typing</button>${pics.length?`<button onclick="cdMenuClose();cdMyPics('${id}')">🗂️ My pictures (${pics.length})</button>`:''}${CD.ws?`<button onclick="cdMenuClose();cdMkOpen(CD.lv)">🧩 Make my own block</button>`:''}</div>`);
 const m=$('#cdMenu');const mw=m.offsetWidth,mh=m.offsetHeight;m.style.left=Math.max(6,Math.min(innerWidth-mw-6,r.right-mw))+'px';m.style.top=(r.top-mh-6>6?r.top-mh-6:r.bottom+6)+'px';
 setTimeout(()=>document.addEventListener('pointerdown',function f(e){if(!e.target.closest('#cdMenu')){cdMenuClose();document.removeEventListener('pointerdown',f,true)}},true),0)}
function cdPick(id,cam){const inp=document.createElement('input');inp.type='file';inp.accept='image/*';if(cam)inp.capture='environment';inp.style.display='none';document.body.appendChild(inp);
 inp.onchange=async()=>{const f=inp.files&&inp.files[0];inp.remove();if(!f)return;try{const src=await new Promise((res,rej)=>{const img=new Image();img.onload=()=>{const k=Math.min(1,420/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);res(c.toDataURL('image/jpeg',0.72))};img.onerror=rej;img.src=URL.createObjectURL(f)});
  const ps=cdPics();const p={id:'i'+Date.now().toString(36),n:'Picture '+(ps.length+1),src};ps.push(p);while(ps.length>15)ps.shift();cdLsPut('pics',ps);cdAtt(id,p.id)}catch(e){toast('Could not open that picture')}};inp.click()}
function cdMyPics(id){cdMenuClose();const ps=cdPics();$('#app').insertAdjacentHTML('beforeend',`<div class="cdov" id="cdPicsOv" onclick="if(event.target===this)this.remove()"><div class="cdovb"><b style="font-size:19px">🗂️ My pictures</b><div class="muted">Tap one to use it. Use them in drawings with 🖼️ show my picture.</div>
 <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin-top:10px">${ps.map(p=>`<div style="text-align:center"><img src="${p.src}" style="width:100%;height:100px;object-fit:cover;border-radius:12px;cursor:pointer" onclick="$('#cdPicsOv').remove();cdAtt('${id}','${p.id}')"><div style="font-weight:800;font-size:13px">${esc(p.n)} <button style="border:0;background:none" onclick="cdPicDel('${id}','${p.id}')">🗑️</button></div></div>`).join('')}</div>
 <div class="cdrow"><button class="cdbtn w" onclick="$('#cdPicsOv').remove()">Close</button></div></div></div>`)}
function cdPicDel(id,pid){cdLsPut('pics',cdPics().filter(x=>x.id!==pid));delete CDIMG[pid];const o=$('#cdPicsOv');o&&o.remove();if(cdPics().length)cdMyPics(id)}
const CDATT={};
function cdAtt(id,pid){CDATT[id]=pid;const box=$('#'+id+'_att');const p=cdPic(pid);if(!box||!p)return;
 box.innerHTML=`<div class="cdatt"><img src="${p.src}"><div class="cdfield"><input id="${id}_attn" value="${esc(p.n)}" placeholder="What is it?" onchange="cdPicName('${pid}',this.value)"><button class="cdtl" id="${id}_attn_mic" onclick="cdMic('${id}_attn')">🎤</button></div><button class="cdtl" onclick="cdAttClear('${id}')">✕</button></div>`;toast(cdY()?'Picture added! Give it a name 🖼️':'Picture added! 🖼️')}
function cdPicName(pid,n){n=String(n||'').trim().slice(0,30);if(!n)return;const ps=cdPics();const p=ps.find(x=>x.id===pid);if(p){p.n=n;cdLsPut('pics',ps)}}
function cdAttClear(id){delete CDATT[id];const b=$('#'+id+'_att');if(b)b.innerHTML=''}
function cdAttTake(id){const pid=CDATT[id];if(!pid)return null;const ni=$('#'+id+'_attn');if(ni)cdPicName(pid,ni.value);cdAttClear(id);return cdPic(pid)||null}

/* ---------- ✨ block maker: say or type what the block should do → the helper writes it, the app turns it into real blocks ---------- */
function cdMkCmds(L){const has=t=>L.b.indexOf(t)>=0,kid=!cdY(),out=[];
 if(L.w==='game2d')return ['move hero left|right|up|down N','hero jumps','score +N   (or score -N)','lives +N   (or lives -N)','make coin|enemy|goal|wall EMOJI at top|right|any|middle moving down|left|up|right|none|hero speed N','remove the thing touched','hero says WORDS','sound ding|boom|pop|win','you win','game over','repeat N times {','}   (closes a repeat)'];
 if(L.w==='maze'){if(has('kd_go'))out.push('go');if(has('kd_left')||has('kd_right'))out.push('turn left','turn right');if(has('kd_rep'))out.push('do N times {  (N = 2 to 6)');
  if(has('mz_fwd'))out.push('move forward');if(has('mz_turn'))out.push('turn left','turn right');if(has('cd_repeat'))out.push('repeat N times {');if(has('mz_until'))out.push('repeat until goal {');if(has('mz_while'))out.push('while path ahead|left|right {');if(has('mz_if')||has('mz_ifelse'))out.push('if path ahead|left|right {','} else {')}
 else{if(has('kd_go'))out.push('go   (one step of 60)');if(has('kd_left'))out.push('turn left   (90)');if(has('kd_right'))out.push('turn right   (90)');if(has('kd_rep'))out.push('do N times {  (N = 2 to 6)');
  if(has('ar_move'))out.push('move forward N','move backward N');if(has('ar_turn'))out.push('turn right N','turn left N   (N in degrees)');if(has('ar_jump'))out.push('jump forward N','jump backward N');if(has('cd_repeat'))out.push('repeat N times {');
  if(has('ar_color'))out.push('colour red|orange|yellow|green|blue|purple|brown|black|white|rainbow');if(has('ar_width'))out.push('pen size N');if(has('ar_pen'))out.push('pen up','pen down');if(has('ar_circle'))out.push('circle N');if(has('ar_stamp'))out.push('stamp '+CD_STAMPS.join(' or '));if(has('ar_say'))out.push('say WORDS');if(has('ar_wait'))out.push('wait N')}
 out.push('}   (closes a repeat / if)');return [...new Set(out)]}
function cdParse(text,L){const has=t=>L.b.indexOf(t)>=0,maze=L.w==='maze';const root={list:[]};const st=[root];let id=0;const B=(type,fields)=>({type,id:'g'+Date.now().toString(36)+(++id),fields});
 const add=b=>st[st.length-1].list.push(b);const open=(b,key)=>{add(b);const f={list:[],b,key};st.push(f)};const pd=w=>({ahead:'F',left:'L',right:'R'}[w]||'F');
 const colours={red:'#E53935',orange:'#FB8C00',yellow:'#FDD835',green:'#43A047',blue:'#1E88E5',purple:'#8E24AA',brown:'#795548',black:'#222222',white:'#FFFFFF',rainbow:'rainbow'};
 String(text||'').split('\n').forEach(raw=>{let ln=raw.replace(/^[\s\-*•\d.)]+(?=[a-z}])/i,'').trim();const lo=ln.toLowerCase();let m;if(!lo||/^name\s*:/.test(lo))return;
  if(/^}\s*else\s*{?/.test(lo)){const f=st[st.length-1];if(st.length>1&&f.b&&(f.b.type==='mz_if'||f.b.type==='mz_ifelse')){f.b.inputs=f.b.inputs||{};if(f.list.length)f.b.inputs[f.key]={_l:f.list};if(has('mz_ifelse'))f.b.type='mz_ifelse';f.list=[];f.key='ELSE'}return}
  if(/^}/.test(lo)){if(st.length>1){const f=st.pop();if(f.b){f.b.inputs=f.b.inputs||{};if(f.list.length)f.b.inputs[f.key]={_l:f.list}}else st[st.length-1].list.push(...f.list)}return}
  const opener=/{\s*$/.test(lo);const flat=()=>{if(opener)st.push({list:[],b:null})};
  if((m=/^(?:repeat|do)\s+(\d+)/.exec(lo))&&opener){const n=+m[1];if(has('kd_rep'))open(B('kd_rep',{N:String(Math.max(2,Math.min(6,n)))}),'DO');else if(has('cd_repeat'))open(B('cd_repeat',{N:Math.max(1,Math.min(100,n))}),'DO');else flat();return}
  if(/^repeat until/.test(lo)&&opener){has('mz_until')?open(B('mz_until',{}),'DO'):flat();return}
  if((m=/^while path (ahead|left|right)/.exec(lo))&&opener){has('mz_while')?open(B('mz_while',{P:pd(m[1])}),'DO'):flat();return}
  if((m=/^if path (ahead|left|right)/.exec(lo))&&opener){has('mz_if')||has('mz_ifelse')?open(B(has('mz_if')?'mz_if':'mz_ifelse',{P:pd(m[1])}),'DO'):flat();return}
  if(opener){flat();return}
  if(/^(go|move forward|forward)$/.test(lo)||(maze&&/^move forward/.test(lo))){if(has('kd_go'))add(B('kd_go'));else if(has('mz_fwd'))add(B('mz_fwd'));else if(has('ar_move'))add(B('ar_move',{D:'F',N:100}));return}
  if((m=/^turn (left|right)\s*(\d+)?/.exec(lo))){const Lt=m[1]==='left';if(has('ar_turn')&&!maze)add(B('ar_turn',{D:Lt?'L':'R',N:+(m[2]||90)}));else if(has(Lt?'kd_left':'kd_right'))add(B(Lt?'kd_left':'kd_right'));else if(has('mz_turn'))add(B('mz_turn',{D:Lt?'L':'R'}));return}
  if((m=/^move (forward|backward)\s+(\d+)/.exec(lo))&&has('ar_move')){add(B('ar_move',{D:m[1]==='backward'?'B':'F',N:Math.min(400,+m[2])}));return}
  if((m=/^jump (forward|backward)\s+(\d+)/.exec(lo))&&has('ar_jump')){add(B('ar_jump',{D:m[1]==='backward'?'B':'F',N:Math.min(400,+m[2])}));return}
  if((m=/^colou?r\s+(\w+)/.exec(lo))&&has('ar_color')&&colours[m[1]]){add(B('ar_color',{C:colours[m[1]]}));return}
  if((m=/^pen size\s+(\d+)/.exec(lo))&&has('ar_width')){add(B('ar_width',{N:Math.min(30,+m[1])}));return}
  if((m=/^pen (up|down)/.exec(lo))&&has('ar_pen')){add(B('ar_pen',{D:m[1]==='up'?'U':'D'}));return}
  if((m=/^circle\s+(\d+)/.exec(lo))&&has('ar_circle')){add(B('ar_circle',{N:Math.max(2,Math.min(190,+m[1]))}));return}
  if((m=/^stamp\s+(\S+)/.exec(ln))&&has('ar_stamp')){add(B('ar_stamp',{E:CD_STAMPS.indexOf(m[1])>=0?m[1]:'⭐'}));return}
  if((m=/^say\s+(.+)/i.exec(ln))&&has('ar_say')){add(B('ar_say',{T:m[1].replace(/^["']|["']$/g,'').slice(0,40)}));return}
  if((m=/^wait\s+(\d+)/.exec(lo))&&has('ar_wait')){add(B('ar_wait',{N:Math.min(5,+m[1])}));return}
  if(L.w==='game2d'){if((m=/^move hero (left|right|up|down)\s*(\d+)?/.exec(lo))){add(B('g_move',{D:{left:'L',right:'R',up:'U',down:'D'}[m[1]],N:+(m[2]||30)}));return}
   if(/^hero jumps?/.test(lo)){add(B('g_jump'));return}if((m=/^score\s*([+-]?\s*\d+)/.exec(lo))){add(B('g_score',{N:+m[1].replace(/\s/g,'')}));return}if((m=/^lives\s*([+-]?\s*\d+)/.exec(lo))){add(B('g_lives',{N:+m[1].replace(/\s/g,'')}));return}
   if((m=/^make (coin|enemy|goal|wall)\s+(\S+)?\s*(?:at (top|right|any|middle))?\s*(?:moving (down|left|up|right|none|hero))?\s*(?:speed (\d+))?/.exec(ln.toLowerCase()))){const em=(/^make \w+\s+(\S+)/.exec(ln)||[])[1];add(B('g_make',{K:m[1],E:em&&/\p{Extended_Pictographic}/u.test(em)?em:SG_EMO[m[1]][0],P:{top:'top',right:'right',any:'any',middle:'mid'}[m[3]]||'top',D:{down:'D',left:'L',up:'U',right:'R',none:'N',hero:'H'}[m[4]]||'D',S:+(m[5]||3)}));return}
   if(/^remove the thing/.test(lo)){add(B('g_remove'));return}if((m=/^hero says\s+(.+)/i.exec(ln))){add(B('g_say',{T:m[1].replace(/^["']|["']$/g,'').slice(0,40)}));return}
   if((m=/^sound\s+(ding|boom|pop|win)/.exec(lo))){add(B('g_sound',{S:m[1]}));return}if(/^you win/.test(lo)){add(B('g_win'));return}if(/^game over/.test(lo)){add(B('g_lose'));return}}});
 while(st.length>1){const f=st.pop();if(f.b){f.b.inputs=f.b.inputs||{};if(f.list.length)f.b.inputs[f.key]={_l:f.list}}else st[st.length-1].list.push(...f.list)}
 const link=list=>{for(let i=0;i<list.length-1;i++)list[i].next={block:list[i+1]};return list[0]||null};
 /* inner lists were linked when they were stored as first-of-list only, so link every list as we go */
 const deep=list=>{list.forEach(b=>{Object.keys(b.inputs||{}).forEach(k=>{const v=b.inputs[k];if(v&&v._l)b.inputs[k]={block:deep(v._l)}})});return link(list)};
 return deep(root.list)}
async function cdMkAI(){const K=CD.mk;if(!K)return;const i=$('#cdMkD');let t=(i&&i.value||'').trim();const at=cdAttTake('cdMkD');if(at&&!t)t='something like my picture "'+at.n+'"';if(!t)return toast(cdY()?'Type or say what your block should do 💭':'Say what it should do 🎤');
 const y=cdY(),L=K.L,ans=$('#cdMkAns');if(ans)ans.textContent='💡 '+cdHelper()+' is making it…';
 const q=`(Block maker) ${cdName()} (${y?'age 10':'age 5'}) is making their OWN coding block in a ${L.w==='maze'?'maze game (a robot moves on a grid of squares)':L.w==='game2d'?'2D game maker (a hero, falling/flying things, score and lives)':'drawing game (an artist draws lines; page is 400 x 400, starts facing up)'}.
They want the block to: "${t}"
Write the block using ONLY these commands, one per line, nothing else:
${cdMkCmds(L).join('\n')}
Rules: first line "NAME: " + a short fun name (1–3 words). Then the commands, one per line. Use { and } for repeat/if exactly as shown. Keep it short and simple (under 15 lines). Numbers must be whole numbers. Last line: "SAY: " + one short friendly sentence for the child saying what the block does and that they can change any number.`;
 let r='';try{const x=await api('talk',CHILD.id,'story',q);r=String(x&&(x.text||x.say)||'')}catch(e){}if(CD.mk!==K)return;
 const body=cdParse(r.replace(/```\w*/g,''),L);if(!body){if(ans)ans.textContent=y?'Hmm, I could not make that one. Try saying it a different way, or drag the blocks yourself ⬅️':'Try again!';return}
 const nm=(/NAME:\s*(.+)/i.exec(r)||[])[1];const say=(/SAY:\s*(.+)/i.exec(r)||[])[1]||(y?'Here it is! Look at the blocks and change any number you like.':'Here it is!');
 const ni=$('#cdMkN');if(ni&&!ni.value.trim()&&nm)ni.value=nm.replace(/["*]/g,'').trim().slice(0,24);
 try{const d=K.ws.getBlocksByType('cd_mydef',false)[0];const old=d.getInputTargetBlock('DO');if(old)old.dispose(false);const b=Blockly.serialization.blocks.append(body,K.ws);d.getInput('DO').connection.connect(b.previousConnection)}catch(e){if(ans)ans.textContent='Could not put the blocks in – try again';return}
 if(ans)ans.textContent='💡 '+say.trim();if(!y)sayFree(say,'en')}
