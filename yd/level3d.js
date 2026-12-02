/* ---------- 🧊 Build your 3D level (Wed 2/12/26) – Karthik: "same to same as Build your 2D level, but the game is 3D".
   The 2D builder's screens (list, ➕ new level, name, game type, world, enemy, how hard, draw your maze, chest riddle, save,
   test play once, share with Ditya / Amma / Nanna, scores, game-time rules) are COPIED here at start-up from the 2D code
   itself, so they always stay exactly the same; only the names, the saved rows (lv3mine, lv3p_<who>) and the game change:
   every game type plays in 3D (g3Start). Ditya's 🎁 page and the Parents "Levels" page also list shared 3D levels. ---------- */
var LV3D=null,LV3E=null,LV3TOOL='#',LV3PLAY=null;
(function lv3Clone(){try{
 const names=['openLevels','lvLoad','lvSaveMine','lvSavePlay','lvScore','lvShare','lvDel','lvBlankGrid','lvNew','lvEdit','lvChips','lvSet','lvKeep','lvGridHtml','lvTap','lvTool','lvFind','lvPathOk','lvPathMsg','lvEditor','lvSave','lvShared','lvAdminBody','lvPlay','lvEnd','lvPick','lvAfter'];
 const fnMap={openLevels:'lv3Open'};names.forEach(n=>{if(n!=='openLevels')fnMap[n]='lv3'+n.slice(2)});
 let src=names.map(n=>{const f=window[n];if(typeof f!=='function')throw new Error('missing '+n);return f.toString()}).join('\n');
 src=src.replace(/\b(openLevels|lv(?:Load|SaveMine|SavePlay|Score|Share|Del|BlankGrid|New|Edit|Chips|Set|Keep|GridHtml|Tap|Tool|Find|PathOk|PathMsg|Editor|Save|Shared|AdminBody|Play|End|Pick|After))\b/g,m=>fnMap[m]||m)
  .replace(/\bLVD\b/g,'LV3D').replace(/\bLVE\b/g,'LV3E').replace(/\bLVTOOL\b/g,'LV3TOOL').replace(/\bLVPLAY\b/g,'LV3PLAY')
  .replace(/'ydLVP_'/g,"'ydLV3P_'").replace(/'ydLV'/g,"'ydLV3'").replace(/'lvmine'/g,"'lv3mine'").replace(/\.lvmine\b/g,'.lv3mine').replace(/'lvp_'/g,"'lv3p_'").replace(/\['lvp_'\+/g,"['lv3p_'+")
  .replace(/v:'lvl'/g,"v:'code3Ll'").replace(/v:'lvedit'/g,"v:'code3Le'").replace(/v:'lvplay'/g,"v:'code3Lp'")
  .replace('🛠️ Build your 2D level','🧊 Build your 3D level').replace('Make your own level, play it once','Make your own 3D level, play it once').replace("sayFree('Build your own level!','en')","sayFree('Build your own 3D level!','en')")
  .replace('🎁 Levels made by Yuvaan','🧊 3D levels made by Yuvaan').replace('<b>🛠️ Levels made by Yuvaan</b>','<b>🧊 3D levels made by Yuvaan</b>')
  .replace(/<canvas id="qCv"[^>]*><\/canvas>/,'<div id="q3Box" style="width:100%;max-width:900px;height:min(58vh,520px);margin:0 auto;border-radius:14px;overflow:hidden;background:#0F172A"></div>')
  .replace(/\(\{grid:gGrid,[^}]*\}\)\[l\.game\]\(QG\)/,'g3Start(QG)');
 if(src.indexOf('g3Start(QG)')<0||src.indexOf('q3Box')<0)throw new Error('play screen not found');
 (0,eval)(src);
 /* Ditya's 🎁 page and the Parents page: add the shared 3D levels under the 2D ones */
 const _sh=window.lvShared;window.lvShared=async function(who){await _sh(who);try{await lv3Load();const L=LV3D.mine.levels.filter(l=>l.tested&&l.share&&l.share[who]);if(L.length&&(getNav()||{}).v==='lvl')$('#app').insertAdjacentHTML('beforeend',`<button class="kt" style="width:100%;margin-top:14px;background:#E6FFFA;padding:14px" onclick="lv3Shared('${who}')"><span style="font-size:34px">🧊</span><b style="font-size:19px">3D levels made by Yuvaan (${L.length})</b></button>`)}catch(e){}};
 const _ab=window.lvAdminBody;window.lvAdminBody=async function(){const a=await _ab();let b='';try{b=await lv3AdminBody()}catch(e){}return a+b};
 window.LV3OK=true}catch(e){window.LV3OK=false;console.warn('3D level builder not ready',e)}})();
function lv3Go(){if(!window.LV3OK)return toast('3D builder could not start – please update the app');lv3Open()}
document.addEventListener('keydown',e=>{if(!QG||QG.over||(getNav()||{}).v!=='code3Lp')return;QG.keys[e.key]=1;if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault()});
document.addEventListener('keyup',e=>{if(QG&&(getNav()||{}).v==='code3Lp')QG.keys[e.key]=0});

/* ---------- the 3D games: every 2D game type, made in 3D ---------- */
const G3W={forest:[0xBFE8B0,0x6FAE55,0x3F7D2F],sky:[0xCFE8FF,0xE8F4FF,0x7FB2E5],jungle:[0x9CCB7A,0x4D7C0F,0x2F5D0A],space:[0x0B0B2A,0x2A2A55,0x6C5CE7],castle:[0xD7DCE3,0x8A919C,0x5B616B],volcano:[0x3A1410,0x5A2A20,0xB23A1E],ocean:[0x8FD3E8,0x0E7490,0x0B5368],desert:[0xFBE3B0,0xD6A75C,0xA0703D],city:[0xC9D3DE,0x64748B,0x334155]};
function g3Emoji(e,s){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.font='100px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(e,64,72);const t=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true}));sp.scale.set(s||1,s||1,1);return sp}
function g3Bot(col){const T=THREE,g=new T.Group();const b=new T.Mesh(new T.BoxGeometry(0.55,0.5,0.55),new T.MeshLambertMaterial({color:col||0xFFB300}));b.position.y=0.3;g.add(b);const h=new T.Mesh(new T.BoxGeometry(0.42,0.3,0.42),new T.MeshLambertMaterial({color:0xECEFF1}));h.position.y=0.7;g.add(h);
 [-0.1,0.1].forEach(dx=>{const e=new T.Mesh(new T.SphereGeometry(0.05,8,8),new T.MeshBasicMaterial({color:0x111111}));e.position.set(dx,0.74,-0.22);g.add(e)});return g}
async function g3Start(g){const box=$('#q3Box');if(!box)return;box.innerHTML='<div style="color:#fff;padding:20px;text-align:center">Loading 3D…</div>';
 try{await sg3Load()}catch(e){box.innerHTML='<div style="color:#fff;padding:20px">Could not load 3D – check internet.</div>';return}if(g.over)return;
 const T=THREE,W=G3W[g.lv.world]||G3W.castle;const w=box.clientWidth||600,h=box.clientHeight||400;const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.setSize(w,h);box.innerHTML='';box.appendChild(ren.domElement);
 const sc=new T.Scene();sc.background=new T.Color(W[0]);sc.fog=new T.Fog(W[0],18,60);sc.add(new T.HemisphereLight(0xffffff,0x555555,0.95));const sun=new T.DirectionalLight(0xffffff,0.6);sun.position.set(5,12,8);sc.add(sun);
 const cam=new T.PerspectiveCamera(55,w/h,0.1,200);const E={T,ren,sc,cam,W,g,box,t:0,hits:0,maxHits:3,
  end(win){if(g.ended)return;g.over=true;cancelAnimationFrame(g.raf);setTimeout(()=>{try{ren.dispose()}catch(e){}},50);lv3End(win)},
  hurt(){E.hits++;try{sgBeep('boom')}catch(e){}if(E.hits>=E.maxHits)E.end(false)}};
 const mode={grid:g3Grid,maze:g3DotMaze,jumper:g3Runner,race:g3Race,jet:g3Jet,shooter:g3Shooter,bubble:g3Bubble,brick:g3Brick,match:g3Match}[g.lv.game]||g3Grid;const step=mode(E)||(()=>{});
 let last=performance.now();const loop=now=>{if(g.over)return;const dt=Math.min(3,(now-last)/16.7);last=now;E.t+=dt;if(!g.paused)step(dt,now);ren.render(sc,cam);g.raf=requestAnimationFrame(loop)};g.raf=requestAnimationFrame(loop)}
const g3K=(g,...k)=>qKey(g,...k);
function g3Ground(E,w,d,x,z,col){const m=new E.T.Mesh(new E.T.BoxGeometry(w,0.2,d),new E.T.MeshLambertMaterial({color:col||E.W[1]}));m.position.set(x||0,-0.1,z||0);E.sc.add(m);return m}
/* 🧱 My maze: his drawn grid as a 3D maze – reach the 🧰 chest, enemies chase */
function g3Grid(E){const g=E.g,T=E.T,G=g.lv.grid||lvBlankGrid();qPadBtns([['ArrowLeft','◀'],['ArrowUp','▲'],['ArrowDown','▼'],['ArrowRight','▶']]);
 const H=G.length,Wd=G[0].length;g3Ground(E,Wd,H,(Wd-1)/2,(H-1)/2);const wall=G.map(r=>r.split('').map(v=>v==='#'));const P={x:1,z:1};const foes=[];let C=null;
 G.forEach((r,z)=>r.split('').forEach((v,x)=>{if(v==='#'){const m=new T.Mesh(new T.BoxGeometry(1,1.2,1),new T.MeshLambertMaterial({color:E.W[2]}));m.position.set(x,0.6,z);E.sc.add(m)}if(v==='S'){P.x=x;P.z=z}if(v==='E'){const s=g3Emoji(g.lv.foe,0.9);s.position.set(x,0.5,z);E.sc.add(s);foes.push({s,c:x,r:z,d:[1,0],x,z})}if(v==='C'){C=g3Emoji('🧰',0.9);C.position.set(x,0.5,z);E.sc.add(C)}}));
 const bot=g3Bot();E.sc.add(bot);const ok=(c,r)=>c>=0&&c<Wd&&r>=0&&r<H&&!wall[r][c];let inv=0,tick=0;
 return dt=>{tick+=dt;const sp=0.075*dt;let dx=0,dz=0;if(g3K(g,'ArrowLeft','a'))dx=-sp;else if(g3K(g,'ArrowRight','d'))dx=sp;else if(g3K(g,'ArrowUp','w'))dz=-sp;else if(g3K(g,'ArrowDown','s'))dz=sp;
  const free=(x,z)=>[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].every(([a,b])=>ok(Math.round(x+a),Math.round(z+b)));if(dx&&free(P.x+dx,P.z))P.x+=dx;if(dz&&free(P.x,P.z+dz))P.z+=dz;if(dx||dz)bot.rotation.y=Math.atan2(-dx,-dz);bot.position.set(P.x,0,P.z);
  const every=Math.max(9,Math.round(30-g.d*2));if(tick>=every){tick=0;foes.forEach(e=>{const opts=[[1,0],[-1,0],[0,1],[0,-1]].filter(d=>ok(e.c+d[0],e.r+d[1]));if(!opts.length)return;let d=opts.find(o=>o[0]===e.d[0]&&o[1]===e.d[1]);
   if(!d||Math.random()<0.3){const pc=Math.round(P.x),pr=Math.round(P.z);const toward=opts.slice().sort((a,b)=>(Math.abs(e.c+a[0]-pc)+Math.abs(e.r+a[1]-pr))-(Math.abs(e.c+b[0]-pc)+Math.abs(e.r+b[1]-pr)));d=Math.random()<0.25+g.d*0.06?toward[0]:opts[Math.floor(Math.random()*opts.length)]}e.c+=d[0];e.r+=d[1];e.d=d})}
  foes.forEach(e=>{e.x+=(e.c-e.x)*0.2;e.z+=(e.r-e.z)*0.2;e.s.position.set(e.x,0.5+Math.sin(E.t/8)*0.05,e.z);if(!inv&&Math.hypot(e.x-P.x,e.z-P.z)<0.6){inv=60;E.hurt()}});if(inv>0)inv-=dt;
  if(C&&C.visible&&Math.hypot(C.position.x-P.x,C.position.z-P.z)<0.6)return E.end(true);
  E.cam.position.lerp(new T.Vector3(P.x,7,P.z+5),0.1);E.cam.lookAt(P.x,0,P.z-1);qHud('❤️ '+(E.maxHits-E.hits)+'   Reach the 🧰 chest!')}}
/* 🌀 Dot maze: collect the gems in a maze, enemies chase */
function g3DotMaze(E){const g=E.g,T=E.T;const m=cdMaze(Math.floor(Math.random()*1e9),7,5).map(r=>r.replace(/[>vG^<]/g,'.'));const grid=m.map(r=>r.replace(/\./g,'.'));const st=grid.map(r=>r.split(''));st[1][1]='S';
 const cells=[];st.forEach((r,z)=>r.forEach((v,x)=>{if(v==='.'&&(x+z)%2===0)cells.push([x,z])}));const pick=cells.sort(()=>Math.random()-0.5);const need=Math.min(pick.length,12+g.d);const gems=[];
 const nE=1+Math.floor(g.d/3);pick.slice(need,need+nE).forEach(([x,z])=>st[z][x]='E');pick.slice(0,need).forEach(([x,z])=>gems.push([x,z]));const far=pick[pick.length-1];st[far[1]][far[0]]='C';
 g.lv=Object.assign({},g.lv,{grid:st.map(r=>r.join(''))});const step=g3Grid(E);const sp=[];gems.forEach(([x,z])=>{const s=new T.Mesh(new T.OctahedronGeometry(0.18),new T.MeshLambertMaterial({color:0xFFD54F,emissive:0x332200}));s.position.set(x,0.45,z);E.sc.add(s);sp.push(s)});
 const chest=E.sc.children.find(o=>o.isSprite&&o.position.x===far[0]&&o.position.z===far[1]);if(chest)chest.visible=false;
 return dt=>{const bot=E.sc.children.find(o=>o.isGroup);for(let i=sp.length-1;i>=0;i--){sp[i].rotation.y+=0.05*dt;if(bot&&Math.hypot(sp[i].position.x-bot.position.x,sp[i].position.z-bot.position.z)<0.45){E.sc.remove(sp[i]);sp.splice(i,1);try{sgBeep('ding')}catch(e){}}}
  if(chest)chest.visible=!sp.length;if(sp.length)return step(dt)&&0||qHud('❤️ '+(E.maxHits-E.hits)+'   💎 left: '+sp.length);step(dt)}}
/* lanes: 🏎️ race, 🦘 jumper, ✈️ jet share one track */
function g3Track(E,o){const g=E.g,T=E.T;const len=o.len;g3Ground(E,o.wide||5,len+40,0,-len/2+10);
 for(let i=0;i<len;i+=6){[-1,1].forEach(sd=>{const d=g3Emoji(o.deco||'🌳',1.2);d.position.set(sd*((o.wide||5)/2+1),0.6,-i);E.sc.add(d)})}
 const fin=new T.Mesh(new T.BoxGeometry(o.wide||5,0.1,0.6),new T.MeshLambertMaterial({color:0xffffff}));fin.position.set(0,0.06,-len);E.sc.add(fin);const flag=g3Emoji('🏁',1.4);flag.position.set(0,1.4,-len);E.sc.add(flag);
 const foes=[];for(let z=14;z<len-4;z+=Math.max(4,12-g.d)+Math.random()*4){const s=g3Emoji(g.lv.foe,o.foeS||1);const lane=o.lanes?[-1.5,0,1.5][Math.floor(Math.random()*3)]:0;s.position.set(lane,o.air?0.8+Math.random()*2:0.5,-z);E.sc.add(s);foes.push(s)}return {foes,len}}
function g3Race(E){const g=E.g,T=E.T;qPadBtns([['ArrowLeft','◀'],['ArrowRight','▶']]);const tr=g3Track(E,{len:120+g.d*10,lanes:1,deco:{desert:'🌵',space:'🪐',ocean:'🐚',city:'🏢',volcano:'🔥'}[g.lv.world]||'🌳'});
 const car=g3Emoji('🏎️',1.1);E.sc.add(car);const P={z:0,lane:0,x:0,cool:0};let inv=0;
 return dt=>{const sp=(0.18+g.d*0.012)*dt;P.z-=sp;if(P.cool>0)P.cool-=dt;if(P.cool<=0){if(g3K(g,'ArrowLeft','a')&&P.lane>-1){P.lane--;P.cool=12}if(g3K(g,'ArrowRight','d')&&P.lane<1){P.lane++;P.cool=12}}P.x+=(P.lane*1.5-P.x)*0.25;car.position.set(P.x,0.5,P.z);
  if(inv>0)inv-=dt;tr.foes.forEach(f=>{if(f.visible&&!inv&&Math.abs(f.position.z-P.z)<0.6&&Math.abs(f.position.x-P.x)<0.8){inv=40;f.visible=false;E.hurt()}});
  E.cam.position.set(P.x*0.5,3.2,P.z+5.5);E.cam.lookAt(P.x*0.5,0.5,P.z-4);if(-P.z>=tr.len)return E.end(true);qHud('❤️ '+(E.maxHits-E.hits)+'   🏁 '+Math.round(100*-P.z/tr.len)+'%')}}
function g3Runner(E){const g=E.g,T=E.T;qPadBtns([['ArrowUp','🦘 Jump']]);const tr=g3Track(E,{len:110+g.d*10,wide:3,deco:{jungle:'🌴',desert:'🌵',space:'🪐',castle:'🏰',ocean:'🐚'}[g.lv.world]||'🌳'});const bot=g3Bot();E.sc.add(bot);const P={z:0,y:0,vy:0};let inv=0;
 return dt=>{P.z-=(0.15+g.d*0.01)*dt;if((g3K(g,'ArrowUp','w',' '))&&P.y<=0.001)P.vy=0.24;P.vy-=0.014*dt;P.y=Math.max(0,P.y+P.vy*dt);if(P.y===0)P.vy=Math.max(0,P.vy);bot.position.set(0,P.y,P.z);bot.rotation.y=0;
  if(inv>0)inv-=dt;tr.foes.forEach(f=>{if(f.visible&&!inv&&Math.abs(f.position.z-P.z)<0.5&&P.y<0.7){inv=40;f.visible=false;E.hurt()}});
  E.cam.position.set(2.6,2.6,P.z+4.5);E.cam.lookAt(0,0.6,P.z-3);if(-P.z>=tr.len)return E.end(true);qHud('❤️ '+(E.maxHits-E.hits)+'   Jump over '+g.lv.foe+'  🏁 '+Math.round(100*-P.z/tr.len)+'%')}}
function g3Jet(E){const g=E.g,T=E.T;qPadBtns([['ArrowLeft','◀'],['ArrowUp','▲'],['ArrowDown','▼'],['ArrowRight','▶']]);E.sc.background=new T.Color(G3W.sky[0]);const tr=g3Track(E,{len:130+g.d*10,wide:7,air:1,lanes:1,foeS:1.2,deco:'☁️'});
 tr.foes.forEach(f=>f.position.x=(Math.random()-0.5)*5);const jet=g3Emoji('✈️',1.2);E.sc.add(jet);const P={z:0,x:0,y:1.5};let inv=0;
 return dt=>{P.z-=(0.2+g.d*0.012)*dt;const s=0.06*dt;if(g3K(g,'ArrowLeft','a'))P.x=Math.max(-3,P.x-s);if(g3K(g,'ArrowRight','d'))P.x=Math.min(3,P.x+s);if(g3K(g,'ArrowUp','w'))P.y=Math.min(3.2,P.y+s);if(g3K(g,'ArrowDown','s'))P.y=Math.max(0.5,P.y-s);jet.position.set(P.x,P.y,P.z);
  if(inv>0)inv-=dt;tr.foes.forEach(f=>{if(f.visible&&!inv&&Math.abs(f.position.z-P.z)<0.6&&Math.hypot(f.position.x-P.x,f.position.y-P.y)<0.9){inv=40;f.visible=false;E.hurt()}});
  E.cam.position.set(P.x*0.6,P.y+1.2,P.z+5);E.cam.lookAt(P.x*0.6,P.y,P.z-4);if(-P.z>=tr.len)return E.end(true);qHud('❤️ '+(E.maxHits-E.hits)+'   ✈️ '+Math.round(100*-P.z/tr.len)+'%')}}
/* 🔫 Shooter: enemies come at you – move and fire */
function g3Shooter(E){const g=E.g,T=E.T;qPadBtns([['ArrowLeft','◀'],[' ','🔫 Fire'],['ArrowRight','▶']]);g3Ground(E,12,40,0,-14);const bot=g3Bot();E.sc.add(bot);const P={x:0},foes=[],shots=[];let need=8+g.d,got=0,cool=0,spawn=0;
 E.cam.position.set(0,4,6);E.cam.lookAt(0,0.5,-8);
 return dt=>{const s=0.09*dt;if(g3K(g,'ArrowLeft','a'))P.x=Math.max(-5,P.x-s);if(g3K(g,'ArrowRight','d'))P.x=Math.min(5,P.x+s);bot.position.set(P.x,0,1.5);cool-=dt;
  if(g3K(g,' ','ArrowUp')&&cool<=0){cool=14;const b=new T.Mesh(new T.SphereGeometry(0.12,8,8),new T.MeshBasicMaterial({color:0xFFEB3B}));b.position.set(P.x,0.6,1);E.sc.add(b);shots.push(b);try{sgBeep('pop')}catch(e){}}
  spawn-=dt;if(spawn<=0&&foes.length<3+Math.floor(g.d/3)){spawn=Math.max(25,90-g.d*6);const f=g3Emoji(g.lv.foe,1.1);f.position.set((Math.random()-0.5)*9,0.6,-30);E.sc.add(f);foes.push(f)}
  shots.forEach(b=>b.position.z-=0.5*dt);foes.forEach(f=>f.position.z+=(0.06+g.d*0.008)*dt);
  for(let i=foes.length-1;i>=0;i--){const f=foes[i];const hit=shots.findIndex(b=>b.position.distanceTo(f.position)<0.7);if(hit>=0){E.sc.remove(shots[hit]);shots.splice(hit,1);E.sc.remove(f);foes.splice(i,1);got++;continue}if(f.position.z>1.3){E.sc.remove(f);foes.splice(i,1);E.hurt()}}
  for(let i=shots.length-1;i>=0;i--)if(shots[i].position.z<-34){E.sc.remove(shots[i]);shots.splice(i,1)}if(got>=need)return E.end(true);qHud('❤️ '+(E.maxHits-E.hits)+'   '+g.lv.foe+' '+got+' / '+need)}}
/* 🫧 Bubbles: tap the rising bubbles before they fly away */
function g3Bubble(E){const g=E.g,T=E.T;qPadBtns([]);E.cam.position.set(0,2,8);E.cam.lookAt(0,2.5,0);const bs=[];let need=10+g.d,got=0,lost=0,spawn=0;const ray=new T.Raycaster(),v=new T.Vector2();
 E.ren.domElement.addEventListener('pointerdown',ev=>{const r=E.ren.domElement.getBoundingClientRect();v.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);ray.setFromCamera(v,E.cam);const hit=ray.intersectObjects(bs.map(b=>b.ball))[0];if(hit){const b=bs.find(x=>x.ball===hit.object);E.sc.remove(b.grp);bs.splice(bs.indexOf(b),1);got++;try{sgBeep('pop')}catch(e){}}});
 return dt=>{spawn-=dt;if(spawn<=0){spawn=Math.max(30,80-g.d*5);const grp=new T.Group();const ball=new T.Mesh(new T.SphereGeometry(0.7,20,16),new T.MeshLambertMaterial({color:0x7FD3FF,transparent:true,opacity:0.55}));grp.add(ball);const s=g3Emoji(g.lv.foe,0.8);grp.add(s);grp.position.set((Math.random()-0.5)*7,-1,(Math.random()-0.5)*2);E.sc.add(grp);bs.push({grp,ball,sp:0.02+Math.random()*0.02+g.d*0.003})}
  for(let i=bs.length-1;i>=0;i--){const b=bs[i];b.grp.position.y+=b.sp*dt;b.grp.position.x+=Math.sin((E.t+i*20)/30)*0.01;if(b.grp.position.y>6.5){E.sc.remove(b.grp);bs.splice(i,1);lost++;if(lost>=3+Math.floor((9-g.d)/3))return E.end(false)}}
  if(got>=need)return E.end(true);qHud('👆 Tap the bubbles!   '+got+' / '+need+'   missed '+lost)}}
/* 🧱 Bricks: bounce the ball and break every brick */
function g3Brick(E){const g=E.g,T=E.T;qPadBtns([['ArrowLeft','◀'],['ArrowRight','▶']]);E.cam.position.set(0,9,7);E.cam.lookAt(0,0,-1);g3Ground(E,10,12,0,-1,E.W[1]);
 const pad=new T.Mesh(new T.BoxGeometry(1.8,0.3,0.4),new T.MeshLambertMaterial({color:0xFFB300}));pad.position.set(0,0.15,4);E.sc.add(pad);const ball=new T.Mesh(new T.SphereGeometry(0.18,12,10),new T.MeshLambertMaterial({color:0xffffff}));E.sc.add(ball);
 const bricks=[];const rows=2+Math.floor(g.d/3);for(let r=0;r<rows;r++)for(let c=0;c<7;c++){const b=new T.Mesh(new T.BoxGeometry(1.1,0.4,0.5),new T.MeshLambertMaterial({color:[0xEF5350,0xFFA726,0x66BB6A,0x42A5F5][r%4]}));b.position.set(-3.6+c*1.2,0.2,-5+r*0.7);E.sc.add(b);bricks.push(b)}
 const B={x:0,z:3.5,vx:0.05,vz:-0.08-g.d*0.004};const reset=()=>{B.x=pad.position.x;B.z=3.5;B.vx=0.05;B.vz=-Math.abs(B.vz)};
 return dt=>{const s=0.13*dt;if(g3K(g,'ArrowLeft','a'))pad.position.x=Math.max(-4,pad.position.x-s);if(g3K(g,'ArrowRight','d'))pad.position.x=Math.min(4,pad.position.x+s);
  B.x+=B.vx*dt;B.z+=B.vz*dt;if(B.x<-4.6||B.x>4.6)B.vx*=-1;if(B.z<-6.6)B.vz=Math.abs(B.vz);if(B.z>3.75&&B.z<4.25&&Math.abs(B.x-pad.position.x)<1&&B.vz>0){B.vz=-Math.abs(B.vz);B.vx=(B.x-pad.position.x)*0.08}
  if(B.z>5){E.hurt();reset()}for(let i=bricks.length-1;i>=0;i--){const b=bricks[i];if(Math.abs(B.x-b.position.x)<0.65&&Math.abs(B.z-b.position.z)<0.35){E.sc.remove(b);bricks.splice(i,1);B.vz*=-1;try{sgBeep('pop')}catch(e){}break}}
  ball.position.set(B.x,0.2,B.z);if(!bricks.length)return E.end(true);qHud('❤️ '+(E.maxHits-E.hits)+'   Bricks left: '+bricks.length)}}
/* 🍬 Match-3: tap a gem, then a gem next to it, to swap – make lines of 3 */
function g3Match(E){const g=E.g,T=E.T;qPadBtns([]);const N=6,cols=[0xEF5350,0xFFCA28,0x66BB6A,0x42A5F5,0xAB47BC];E.cam.position.set(2.5,8,6.5);E.cam.lookAt(2.5,0,2.2);g3Ground(E,7,7,2.5,2.5,E.W[1]);
 const geo=[new T.SphereGeometry(0.38,16,12),new T.OctahedronGeometry(0.42),new T.BoxGeometry(0.6,0.6,0.6),new T.ConeGeometry(0.4,0.7,5),new T.TorusGeometry(0.28,0.12,8,16)];
 const B=[...Array(N)].map(()=>Array(N).fill(0));const M=[...Array(N)].map(()=>Array(N).fill(null));const need=20+g.d*3;let score=0,moves=20,sel=null;
 const put=(x,z,k)=>{if(M[z][x])E.sc.remove(M[z][x]);B[z][x]=k;const m=new T.Mesh(geo[k],new T.MeshLambertMaterial({color:cols[k]}));m.position.set(x,0.45,z);m.userData={x,z};E.sc.add(m);M[z][x]=m};
 for(let z=0;z<N;z++)for(let x=0;x<N;x++){let k;do{k=Math.floor(Math.random()*5)}while((x>1&&B[z][x-1]===k&&B[z][x-2]===k)||(z>1&&B[z-1][x]===k&&B[z-2][x]===k));put(x,z,k)}
 const find=()=>{const hit=new Set();for(let z=0;z<N;z++)for(let x=0;x<N-2;x++)if(B[z][x]===B[z][x+1]&&B[z][x]===B[z][x+2])[0,1,2].forEach(i=>hit.add(z+','+(x+i)));for(let x=0;x<N;x++)for(let z=0;z<N-2;z++)if(B[z][x]===B[z+1][x]&&B[z][x]===B[z+2][x])[0,1,2].forEach(i=>hit.add((z+i)+','+x));return [...hit]};
 const clear=()=>{let h=find(),n=0;while(h.length&&n<10){n++;score+=h.length;h.forEach(k=>{const [z,x]=k.split(',').map(Number);put(x,z,Math.floor(Math.random()*5))});h=find()}return n};
 const ray=new T.Raycaster(),v=new T.Vector2();E.ren.domElement.addEventListener('pointerdown',ev=>{if(g.over)return;const r=E.ren.domElement.getBoundingClientRect();v.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);ray.setFromCamera(v,E.cam);
  const hit=ray.intersectObjects(M.flat())[0];if(!hit)return;const {x,z}=hit.object.userData;if(!sel){sel={x,z};hit.object.scale.set(1.3,1.3,1.3);return}
  const a=sel;M[a.z][a.x]&&M[a.z][a.x].scale.set(1,1,1);sel=null;if(Math.abs(a.x-x)+Math.abs(a.z-z)!==1)return;const ka=B[a.z][a.x],kb=B[z][x];put(a.x,a.z,kb);put(x,z,ka);
  if(!find().length){put(a.x,a.z,ka);put(x,z,kb);try{sgBeep('boom')}catch(e){}return}moves--;clear();try{sgBeep('ding')}catch(e){}if(score>=need)E.end(true);else if(moves<=0)E.end(false)});
 return dt=>{M.flat().forEach(m=>{if(m)m.rotation.y+=0.01*dt});qHud('👆 Tap two gems next to each other to swap   ⭐ '+score+' / '+need+'   moves '+moves)}}
