/* ---------- 🎮 Game makers (Wed 2/12/26) – Yuvaan's Games screen, next to "Build your 2D level":
   🎮 Build your 2D coding level – make a real 2D game with blocks (hero, things that fall/fly, score, lives, win/lose), play it with buttons.
   🧊 Build your 3D level – paint a level on a grid (walls, boxes to jump, gems, enemies, goal) and play it in 3D.
   🤖 Build your 3D coding level – the 3D Maze course (15 levels + 🚀 Boost up) and his own 3D levels solved with code blocks.
   Uses coding.js (blocks library, helper beside, 🎤/➕). 3D drawing library loads only when a 3D screen opens.
   Saved on the phone: ydCODE_<kid>_g2d (games), _l3d (3D levels). ---------- */
const SG={run:null,raf:0,keys:{},ws:null};
function sgList(k){return cdLsGet(k)||[]}
function sgPutList(k,v){cdLsPut(k,v)}

/* ---------- 2D game blocks ---------- */
const SG_HERO=['🚀','🧺','🐱','🤖','🐸','🚗','🦄','🐧','⚽','🐶','🦖','🧙'];
const SG_EMO={coin:['⭐','🪙','🍎','💎','🍩','🎈'],enemy:['💣','☄️','👾','🦈','🐝','🌵'],goal:['🏁','🏆','🚪','🌈'],wall:['🧱','🪨','🌳','🧊']};
function sgDefine(){if(Blockly.Blocks.g_start)return;const st={previousStatement:null,nextStatement:null},C='#F08A24',E='#E8533D',T='#2E6FD8',S='#1E9E55';
 const num=(name,v,min,max,prec)=>({type:'field_number',name,value:v,min,max,precision:prec||1});const DO={type:'input_statement',name:'DO'};
 Blockly.common.defineBlocksWithJsonArray([
  {type:'g_start',message0:'🏁 when game starts',message1:'%1',args1:[DO],colour:E},
  {type:'g_key',message0:'when %1 pressed',args0:[{type:'field_dropdown',name:'K',options:[['⬅️ left','L'],['➡️ right','R'],['⬆️ up','U'],['⬇️ down','D'],['👆 tap / space','T']]}],message1:'%1',args1:[DO],colour:E},
  {type:'g_every',message0:'⏱ every %1 seconds',args0:[num('N',1,0.2,30,0.1)],message1:'%1',args1:[DO],colour:E},
  {type:'g_touch',message0:'💥 when hero touches %1',args0:[{type:'field_dropdown',name:'K',options:[['⭐ a coin','coin'],['👾 an enemy','enemy'],['🏁 the goal','goal'],['🧱 a wall','wall']]}],message1:'%1',args1:[DO],colour:E},
  {type:'g_reach',message0:'🎯 when score reaches %1',args0:[num('N',10,1,999)],message1:'%1',args1:[DO],colour:E},
  {type:'g_hero',message0:'🦸 hero is %1',args0:[{type:'field_dropdown',name:'E',options:SG_HERO.map(e=>[e,e])}],...st,colour:T},
  {type:'g_heroat',message0:'put hero at %1',args0:[{type:'field_dropdown',name:'P',options:[['bottom middle','bm'],['middle','mm'],['left middle','lm'],['top middle','tm']]}],...st,colour:T},
  {type:'g_move',message0:'move hero %1 by %2',args0:[{type:'field_dropdown',name:'D',options:[['⬅️ left','L'],['➡️ right','R'],['⬆️ up','U'],['⬇️ down','D']]},num('N',30,1,200)],...st,colour:T},
  {type:'g_jump',message0:'🦘 hero jumps',...st,colour:T,tooltip:'Jumps up and falls back (use with gravity)'},
  {type:'g_gravity',message0:'🌍 gravity %1',args0:[{type:'field_dropdown',name:'G',options:[['off','0'],['on (falls down)','1']]}],...st,colour:T},
  {type:'g_bg',message0:'🖼️ background %1',args0:[{type:'field_dropdown',name:'B',options:[['🌤️ sky','sky'],['🌳 grass','grass'],['🌌 space','space'],['🌊 sea','sea'],['🌙 night','night'],['🏜️ desert','desert']]}],...st,colour:S},
  {type:'g_make',message0:'make %1 %2',args0:[{type:'field_dropdown',name:'K',options:[['a coin','coin'],['an enemy','enemy'],['the goal','goal'],['a wall','wall']]},{type:'field_dropdown',name:'E',options:[].concat(...Object.values(SG_EMO)).map(e=>[e,e])}],
   message1:'at %1 moving %2 speed %3',args1:[{type:'field_dropdown',name:'P',options:[['random top','top'],['random right side','right'],['random place','any'],['middle','mid'],['top middle','tmid']]},{type:'field_dropdown',name:'D',options:[['⬇️ down','D'],['⬅️ left','L'],['⬆️ up','U'],['➡️ right','R'],['not moving','N'],['🎯 towards hero','H']]},num('S',3,0,20)],...st,colour:S},
  {type:'g_remove',message0:'✨ remove the thing touched',...st,colour:S},
  {type:'g_clear',message0:'🧹 remove all %1',args0:[{type:'field_dropdown',name:'K',options:[['coins','coin'],['enemies','enemy'],['walls','wall'],['things','all']]}],...st,colour:S},
  {type:'g_score',message0:'⭐ change score by %1',args0:[num('N',1,-100,100)],...st,colour:C},
  {type:'g_lives',message0:'❤️ change lives by %1',args0:[num('N',-1,-10,10)],...st,colour:C},
  {type:'g_setlives',message0:'❤️ lives = %1',args0:[num('N',3,1,20)],...st,colour:C},
  {type:'g_ifscore',message0:'❓ if score ≥ %1',args0:[num('N',10,0,999)],message1:'%1',args1:[DO],...st,colour:'#2E6FD8'},
  {type:'g_say',message0:'💬 hero says %1',args0:[{type:'field_input',name:'T',text:'Yay!'}],...st,colour:C},
  {type:'g_sound',message0:'🔔 play sound %1',args0:[{type:'field_dropdown',name:'S',options:[['ding','ding'],['boom','boom'],['pop','pop'],['win','win']]}],...st,colour:C},
  {type:'g_win',message0:'🏆 you win!',previousStatement:null,colour:'#B8860B'},
  {type:'g_lose',message0:'💥 game over',previousStatement:null,colour:'#B91C1C'}])}
const SG_TYPES=['g_start','g_key','g_every','g_touch','g_reach','g_hero','g_heroat','g_move','g_jump','g_gravity','g_bg','g_make','g_remove','g_clear','g_score','g_lives','g_setlives','g_ifscore','g_say','g_sound','g_win','g_lose','cd_repeat'];
function sgToolbox(){const cat=(name,colour,types)=>({kind:'category',name,colour,contents:[{kind:'button',text:'➕ Make my own block',callbackKey:'cdMk'}].concat(types.map(type=>({kind:'block',type})))});
 return {kind:'categoryToolbox',contents:[cat('When…','#E8533D',['g_start','g_key','g_every','g_touch','g_reach']),cat('Hero','#2E6FD8',['g_hero','g_heroat','g_move','g_jump','g_gravity']),
  cat('Things','#1E9E55',['g_bg','g_make','g_remove','g_clear']),cat('Score','#F08A24',['g_score','g_lives','g_setlives','g_ifscore','g_say','g_sound','g_win','g_lose']),cat('Loops','#E2468E',['cd_repeat']),
  {kind:'category',name:'Functions',colour:'#8E55C8',custom:'PROCEDURE'},{kind:'category',name:'⭐ My blocks',colour:'#C2367C',custom:'CDMINE'}]}}

/* tiny block builder for the ready-made starter games */
function sgB(type,fields,inputs,next){const b={type,fields:fields||undefined};if(inputs)b.inputs=Object.fromEntries(Object.entries(inputs).map(([k,v])=>[k,{block:v}]));if(next)b.next={block:next};return b}
function sgChain(...bs){bs=bs.filter(Boolean);for(let i=0;i<bs.length-1;i++)bs[i].next={block:bs[i+1]};return bs[0]}
function sgTpl(kind){const top=(b,x,y)=>Object.assign(b,{x,y});const ws=blocks=>({blocks:{languageVersion:0,blocks}});
 if(kind==='catch')return ws([top(sgB('g_start',0,{DO:sgChain(sgB('g_bg',{B:'sky'}),sgB('g_hero',{E:'🧺'}),sgB('g_heroat',{P:'bm'}),sgB('g_setlives',{N:3}))}),20,20),
  top(sgB('g_key',{K:'L'},{DO:sgB('g_move',{D:'L',N:30})}),20,200),top(sgB('g_key',{K:'R'},{DO:sgB('g_move',{D:'R',N:30})}),20,300),
  top(sgB('g_every',{N:1},{DO:sgB('g_make',{K:'coin',E:'⭐',P:'top',D:'D',S:3})}),300,20),top(sgB('g_every',{N:2.5},{DO:sgB('g_make',{K:'enemy',E:'💣',P:'top',D:'D',S:4})}),300,140),
  top(sgB('g_touch',{K:'coin'},{DO:sgChain(sgB('g_score',{N:1}),sgB('g_sound',{S:'ding'}),sgB('g_remove'))}),300,260),
  top(sgB('g_touch',{K:'enemy'},{DO:sgChain(sgB('g_lives',{N:-1}),sgB('g_sound',{S:'boom'}),sgB('g_remove'))}),300,400),top(sgB('g_reach',{N:10},{DO:sgB('g_win')}),20,420)]);
 if(kind==='dodge')return ws([top(sgB('g_start',0,{DO:sgChain(sgB('g_bg',{B:'space'}),sgB('g_hero',{E:'🚀'}),sgB('g_heroat',{P:'bm'}),sgB('g_setlives',{N:3}))}),20,20),
  top(sgB('g_key',{K:'L'},{DO:sgB('g_move',{D:'L',N:35})}),20,200),top(sgB('g_key',{K:'R'},{DO:sgB('g_move',{D:'R',N:35})}),20,300),
  top(sgB('g_every',{N:0.8},{DO:sgChain(sgB('g_make',{K:'enemy',E:'☄️',P:'top',D:'D',S:5}),sgB('g_score',{N:1}))}),300,20),
  top(sgB('g_touch',{K:'enemy'},{DO:sgChain(sgB('g_lives',{N:-1}),sgB('g_sound',{S:'boom'}),sgB('g_remove'))}),300,160),top(sgB('g_reach',{N:30},{DO:sgB('g_win')}),20,420)]);
 if(kind==='chase')return ws([top(sgB('g_start',0,{DO:sgChain(sgB('g_bg',{B:'grass'}),sgB('g_hero',{E:'🐱'}),sgB('g_heroat',{P:'mm'}),sgB('g_make',{K:'goal',E:'🏁',P:'any',D:'N',S:0}),sgB('g_make',{K:'enemy',E:'🐝',P:'any',D:'H',S:1}))}),20,20),
  ...['L','R','U','D'].map((k,i)=>top(sgB('g_key',{K:k},{DO:sgB('g_move',{D:k,N:25})}),20,230+i*90)),
  top(sgB('g_touch',{K:'goal'},{DO:sgB('g_win')}),320,20),top(sgB('g_touch',{K:'enemy'},{DO:sgB('g_lose')}),320,120)]);
 if(kind==='jump')return ws([top(sgB('g_start',0,{DO:sgChain(sgB('g_bg',{B:'desert'}),sgB('g_hero',{E:'🦖'}),sgB('g_heroat',{P:'lm'}),sgB('g_gravity',{G:'1'}),sgB('g_setlives',{N:3}))}),20,20),
  top(sgB('g_key',{K:'T'},{DO:sgB('g_jump')}),20,230),top(sgB('g_key',{K:'U'},{DO:sgB('g_jump')}),20,310),
  top(sgB('g_every',{N:1.6},{DO:sgChain(sgB('g_make',{K:'enemy',E:'🌵',P:'right',D:'L',S:5}),sgB('g_score',{N:1}))}),320,20),
  top(sgB('g_touch',{K:'enemy'},{DO:sgChain(sgB('g_lives',{N:-1}),sgB('g_sound',{S:'boom'}),sgB('g_remove'))}),320,160),top(sgB('g_reach',{N:15},{DO:sgB('g_win')}),20,420)]);
 return ws([top(sgB('g_start',0,{DO:sgChain(sgB('g_bg',{B:'sky'}),sgB('g_hero',{E:'🚀'}),sgB('g_heroat',{P:'mm'}))}),20,20)])}

/* ---------- 2D game screens ---------- */
function openGame2D(){if(!CHILD)return;if(typeof RESTING!=='undefined'&&RESTING[CHILD.id])return showRest();++NAVSEQ;try{Voice.stop()}catch(e){}cdStop();sgStop();cdCss();setNav({v:'code2H',id:CHILD.id});
 const gs=sgList('g2d');const T=(e,n,d,k)=>`<button onclick="sgNew('${k}')"><div style="font-size:30px">${e}</div>${n}<div style="font-size:12px;opacity:.7;margin-top:3px">${d}</div></button>`;
 render(`<b style="font-size:22px">🎮 Build your 2D coding level</b><div class="muted" style="margin-top:4px">Make your own 2D game with code blocks – a hero, things that fall or fly, score, lives, win or game over. Then play it!</div>
 <div class="cdmind" style="margin-top:8px"><b>💭 What game is in your mind?</b><div class="cdfield ta"><textarea id="sgIdea" placeholder="e.g. a frog catching flies, a car dodging rocks, a cat running to a door…"></textarea>${cdTools('sgIdea')}</div><div id="sgIdea_att"></div><button class="cdbtn p" onclick="sgIdeaGo()">✨ Build it with ${esc(cdHelper())}</button></div>
 <div style="font-weight:800;margin-top:12px">Start from a ready game (then change it!)</div>
 <div class="cdlv">${T('🧺','Catch the stars','catch ⭐, dodge 💣','catch')+T('🚀','Space dodge','dodge the rocks','dodge')+T('🐱','Chase','reach 🏁, run from 🐝','chase')+T('🦖','Jump game','jump over 🌵','jump')+T('✨','Empty game','start from nothing','empty')}</div>
 <div style="font-weight:800;margin-top:12px">My games (${gs.length})</div>
 <div class="cdlv">${gs.map(g=>`<button onclick="sgOpen('${g.id}')">${esc(g.e||'🎮')} ${esc(g.n)}<div style="font-size:12px;opacity:.6;margin-top:4px">${g.best?'🏅 best '+g.best:'not played yet'}</div></button>`).join('')||'<div class="muted">No games yet.</div>'}</div>`,true)}
function sgNew(kind,idea,pic){const gs=sgList('g2d');const names={catch:'Catch the stars',dodge:'Space dodge',chase:'Chase',jump:'Jump game',empty:'My game'};
 const g={id:'g'+Date.now().toString(36),n:idea?idea.slice(0,30):(names[kind]||'My game')+' '+(gs.length+1),idea:idea||'',pic:pic||'',k:kind,e:{catch:'🧺',dodge:'🚀',chase:'🐱',jump:'🦖'}[kind]||'🎮',ts:Date.now()};
 gs.unshift(g);sgPutList('g2d',gs.slice(0,30));cdLsPut('ws_g2d_'+g.id,sgTpl(kind));sgOpen(g.id,!!idea)}
function sgIdeaGo(){let t=(($('#sgIdea')||{}).value||'').trim();const at=cdAttTake('sgIdea');if(!t&&at)t='a game with my picture '+at.n;if(!t)return toast('Type or say your game idea 💭');CD.firstAtt=at;sgNew('empty',t,at?at.id:'')}
async function sgOpen(id,first){++NAVSEQ;const SEQ=NAVSEQ;cdStop();sgStop();cdCss();const g=sgList('g2d').find(x=>x.id===id);if(!g)return openGame2D();setNav({v:'code2P',id:CHILD.id,g:id});
 CD.lv={key:'g2d_'+g.id,t:g.n,g:'Make your own 2D game and play it',w:'game2d',free:1,b:SG_TYPES.concat(['fn']),proj:{idea:g.idea,pic:g.pic},
  scr:'2D GAME MAKER: canvas 400x400. Event blocks: when game starts, when ⬅️➡️⬆️⬇️/tap pressed, every N seconds, when hero touches coin/enemy/goal/wall, when score reaches N. Actions: hero is (emoji), put hero at, move hero, hero jumps, gravity on/off, background, make coin/enemy/goal/wall (emoji, place, direction, speed), remove the thing touched, remove all, change score, change lives, lives =, if score ≥, hero says, play sound, you win, game over. Lives reaching 0 ends the game by itself.',
  bdesc:'event blocks (when game starts / key pressed / every N seconds / hero touches / score reaches), hero blocks, make things, score, lives, sounds, win and game over, repeat, functions, my own blocks (➕)'};
 CD.lastRes='';CD.chat=cdLsGet('chat_'+CD.lv.key)||[];const L=CD.lv;
 render(`<div class="cdtop"><b style="font-size:19px">🎮 ${esc(g.n)}</b><button class="cdbtn w" style="padding:4px 10px;font-size:14px" onclick="sgRename('${g.id}')">✏️</button><span style="flex:1"></span><button class="cdbtn w" onclick="cdHelpOpen()">💡 ${esc(cdHelper())}</button></div>
 ${g.idea?`<div class="cdgoal">${g.pic&&cdPic(g.pic)?`<img src="${cdPic(g.pic).src}" style="height:54px;border-radius:8px;vertical-align:middle;margin-right:6px">`:''}💭 My idea: ${esc(g.idea)}</div>`:''}
 <div class="cdbar">💭<div class="cdfield"><input id="cdMind" placeholder="What's in your mind? Ask ${esc(cdHelper())}…" onkeydown="if(event.key==='Enter')cdMindGo()">${cdTools('cdMind')}</div><button class="cdbtn p" style="padding:8px 10px" onclick="cdMindGo()">Ask</button></div><div id="cdMind_att"></div><div id="cdSlotM"></div>
 <div class="cdwrap"><div class="cdstage"><canvas id="sgCv" width="400" height="400" style="width:100%;aspect-ratio:1;border-radius:16px;box-shadow:0 2px 8px #0002;background:#cfe8ff;touch-action:none"></canvas>
  <div class="cdrow"><button class="cdbtn g" id="sgPlayB" onclick="sgPlay()">▶ Play</button><button class="cdbtn w" onclick="sgStop(1)">⏹ Stop</button><span class="cdcount" id="sgHud">⭐ 0 · ❤️ 3</span></div>
  <div class="sgpad"><button ontouchstart="sgKey('L',1,event)" ontouchend="sgKey('L',0,event)" onmousedown="sgKey('L',1,event)" onmouseup="sgKey('L',0,event)">⬅️</button><button ontouchstart="sgKey('U',1,event)" ontouchend="sgKey('U',0,event)" onmousedown="sgKey('U',1,event)" onmouseup="sgKey('U',0,event)">⬆️</button><button ontouchstart="sgKey('D',1,event)" ontouchend="sgKey('D',0,event)" onmousedown="sgKey('D',1,event)" onmouseup="sgKey('D',0,event)">⬇️</button><button ontouchstart="sgKey('R',1,event)" ontouchend="sgKey('R',0,event)" onmousedown="sgKey('R',1,event)" onmouseup="sgKey('R',0,event)">➡️</button><button ontouchstart="sgKey('T',1,event)" ontouchend="sgKey('T',0,event)" onmousedown="sgKey('T',1,event)" onmouseup="sgKey('T',0,event)">👆</button></div>
  <div id="cdMsg"></div></div><div class="cdws" id="cdWs"><div class="card muted" style="margin:20px;text-align:center">Loading blocks…</div></div><div id="cdSlotD" style="display:contents"></div></div>`,true);
 sgCss();sgDraw(sgNewGame());
 try{await cdLoad();sgDefine()}catch(e){if(SEQ===NAVSEQ)$('#cdWs').innerHTML='<div class="card muted" style="margin:20px">Could not load blocks – check internet and open again.</div>';return}if(SEQ!==NAVSEQ)return;
 cdInject(Object.assign({},L,{b:SG_TYPES}));CD.ws.updateToolbox(sgToolbox());
 if(first){const at=CD.firstAtt;CD.firstAtt=null;cdAsk(`(My idea) I want to make this game: ${g.idea}. Help me start.`,1,at)}}
function sgCss(){if($('#sgCss'))return;const s=document.createElement('style');s.id='sgCss';s.textContent=`.sgpad{display:flex;gap:6px;justify-content:center;margin-top:8px}.sgpad button{flex:1;max-width:64px;height:54px;border:0;border-radius:14px;background:#fff;box-shadow:0 2px 6px #0002;font-size:24px;touch-action:none;user-select:none}.sgpad button:active{background:#E0E7FF}`;document.head.appendChild(s)}
function sgRename(id){const gs=sgList('g2d');const g=gs.find(x=>x.id===id);if(!g)return;const n=prompt('Name of your game',g.n);if(!n)return;g.n=n.trim().slice(0,30)||g.n;sgPutList('g2d',gs);sgOpen(id)}

/* ---------- 2D game engine ---------- */
const SG_BG={sky:['#9BD3FF','#E6F5FF'],grass:['#9BE07A','#E8FAD9'],space:['#0B0F2E','#2A2160'],sea:['#1E88E5','#9FDBFF'],night:['#101B3D','#3B4A7A'],desert:['#F6D28B','#FFF3D6']};
function sgNewGame(){return {hero:{x:200,y:340,e:'🚀',vy:0},things:[],score:0,lives:3,bg:'sky',say:'',sayT:0,over:0,t:0,grav:0,touched:null,reached:{}}}
function sgParse(json){const tops=(json&&json.blocks&&json.blocks.blocks)||[];const H={start:[],key:{},every:[],touch:{},reach:[],procs:{}};
 tops.forEach(b=>{const f=b.fields||{},d=b.inputs&&b.inputs.DO&&b.inputs.DO.block;if(b.type==='g_start')H.start.push(d);else if(b.type==='g_key')(H.key[f.K]=H.key[f.K]||[]).push(d);else if(b.type==='g_every')H.every.push({n:Math.max(.2,+f.N||1),d,last:0});
  else if(b.type==='g_touch')(H.touch[f.K]=H.touch[f.K]||[]).push(d);else if(b.type==='g_reach')H.reach.push({n:+f.N||1,d,done:0});else if(b.type==='procedures_defnoreturn')H.procs[f.NAME]=b.inputs&&b.inputs.STACK&&b.inputs.STACK.block});return H}
function sgExec(G,H,blk,depth){const st=cdSt();for(let b=blk;b&&!G.over;b=b.next&&b.next.block){const f=b.fields||{},t=b.type;
  if(t==='g_hero')G.hero.e=f.E||'🚀';else if(t==='g_heroat'){const p={bm:[200,350],mm:[200,200],lm:[60,330],tm:[200,50]}[f.P]||[200,200];G.hero.x=p[0];G.hero.y=p[1]}
  else if(t==='g_move'){const n=+f.N||0;G.hero.x+=f.D==='L'?-n:f.D==='R'?n:0;G.hero.y+=f.D==='U'?-n:f.D==='D'?n:0;G.hero.x=Math.max(16,Math.min(384,G.hero.x));G.hero.y=Math.max(16,Math.min(384,G.hero.y))}
  else if(t==='g_jump'){if(!G.grav)G.hero.y=Math.max(16,G.hero.y-60);else if(G.hero.y>=G.floor-1)G.hero.vy=-12}
  else if(t==='g_gravity'){G.grav=f.G==='1';G.floor=Math.max(G.hero.y,330)}
  else if(t==='g_bg')G.bg=f.B||'sky';
  else if(t==='g_make'){const k=f.K||'coin',s=(+f.S||0)*0.9;let x=200,y=200;const R=Math.random;if(f.P==='top'){x=20+R()*360;y=-10}else if(f.P==='right'){x=410;y=G.grav?G.floor:30+R()*340}else if(f.P==='any'){for(let i=0;i<20;i++){x=30+R()*340;y=30+R()*300;if(Math.hypot(x-G.hero.x,y-G.hero.y)>120)break}}else if(f.P==='tmid'){x=200;y=40}
   const v={D:[0,s],U:[0,-s],L:[-s,0],R:[s,0],N:[0,0],H:[0,0]}[f.D||'D'];if(G.things.length<80)G.things.push({k,e:f.E||'⭐',x,y,vx:v[0],vy:v[1],h:f.D==='H'?s:0})}
  else if(t==='g_remove'){if(G.touched){G.things=G.things.filter(x=>x!==G.touched);G.touched=null}}
  else if(t==='g_clear')G.things=f.K==='all'?[]:G.things.filter(x=>x.k!==f.K);
  else if(t==='g_score'){G.score+=+f.N||0;sgReach(G,H)}else if(t==='g_lives'){G.lives+=+f.N||0;if(G.lives<=0){G.lives=0;G.over='lose'}}else if(t==='g_setlives')G.lives=Math.max(1,+f.N||3);
  else if(t==='g_ifscore'){if(G.score>=(+f.N||0))sgExec(G,H,b.inputs&&b.inputs.DO&&b.inputs.DO.block,depth)}
  else if(t==='g_say'){G.say=String(f.T||'').slice(0,40);G.sayT=G.t+120}else if(t==='g_sound')sgBeep(f.S);
  else if(t==='g_win')G.over='win';else if(t==='g_lose')G.over='lose';
  else if(t==='cd_repeat'){for(let i=0;i<Math.min(50,+f.N||0)&&!G.over;i++)sgExec(G,H,b.inputs&&b.inputs.DO&&b.inputs.DO.block,depth)}
  else if(t==='procedures_callnoreturn'){const nm=(b.extraState||{}).name;if(depth<15&&H.procs[nm])sgExec(G,H,H.procs[nm],depth+1)}
  else if(t.indexOf('my_')===0){const m=st.mine.find(x=>'my_'+x.id===t);if(m&&depth<15)sgExec(G,H,m.body,depth+1)}}}
function sgReach(G,H){H.reach.forEach(r=>{if(!r.done&&G.score>=r.n){r.done=1;sgExec(G,H,r.d,0)}})}
let SGAC=null;function sgBeep(k){try{SGAC=SGAC||new (window.AudioContext||window.webkitAudioContext)();const o=SGAC.createOscillator(),g=SGAC.createGain();o.connect(g);g.connect(SGAC.destination);const n=SGAC.currentTime;
 const f={ding:[880,1320],boom:[160,60],pop:[600,900],win:[523,1047]}[k]||[600,600];o.type=k==='boom'?'sawtooth':'sine';o.frequency.setValueAtTime(f[0],n);o.frequency.exponentialRampToValueAtTime(f[1],n+.18);g.gain.setValueAtTime(.18,n);g.gain.exponentialRampToValueAtTime(.001,n+.3);o.start(n);o.stop(n+.32)}catch(e){}}
function sgDraw(G){const cv=$('#sgCv');if(!cv)return;const g=cv.getContext('2d');const c=SG_BG[G.bg]||SG_BG.sky;const gr=g.createLinearGradient(0,0,0,400);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);g.fillStyle=gr;g.fillRect(0,0,400,400);
 if(G.bg==='space'||G.bg==='night'){g.fillStyle='#fff';for(let i=0;i<40;i++){g.fillRect((i*97)%400,(i*53+((G.t/3)|0))%400,2,2)}}
 if(G.grav){g.fillStyle='#00000022';g.fillRect(0,G.floor+18,400,400)}
 g.textAlign='center';g.textBaseline='middle';g.font='32px serif';G.things.forEach(x=>g.fillText(x.e,x.x,x.y));g.font='40px serif';g.fillText(G.hero.e,G.hero.x,G.hero.y);
 if(G.say&&G.t<G.sayT){g.font='bold 16px Nunito,sans-serif';const w=Math.min(260,g.measureText(G.say).width+20),bx=Math.max(4,Math.min(396-w,G.hero.x-w/2)),by=Math.max(4,G.hero.y-62);g.fillStyle='#fff';g.fillRect(bx,by,w,28);g.fillStyle='#1F2A44';g.fillText(G.say,bx+w/2,by+14)}
 g.font='bold 18px Nunito,sans-serif';g.fillStyle='#ffffffcc';g.fillRect(6,6,140,28);g.fillStyle='#1F2A44';g.textAlign='left';g.fillText('⭐ '+G.score+'   ❤️ '+G.lives,14,21);
 if(G.over){g.fillStyle='#000a';g.fillRect(0,140,400,120);g.fillStyle='#fff';g.textAlign='center';g.font='bold 30px Nunito,sans-serif';g.fillText(G.over==='win'?'🏆 You win!':'💥 Game over',200,185);g.font='bold 18px Nunito,sans-serif';g.fillText('Score '+G.score+'  ·  tap ▶ Play to play again',200,225)}
 const h=$('#sgHud');if(h)h.textContent='⭐ '+G.score+' · ❤️ '+G.lives}
function sgStop(user){cancelAnimationFrame(SG.raf);SG.raf=0;if(SG.run&&user&&!SG.run.over){SG.run.over='stop'}SG.run=null;SG.keys={};const b=$('#sgPlayB');if(b)b.textContent='▶ Play';window.removeEventListener('keydown',sgKb);window.removeEventListener('keyup',sgKb)}
function sgKb(e){const k={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D',' ':'T',a:'L',d:'R',w:'U',s:'D'}[e.key];if(!k||!SG.run)return;if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;e.preventDefault();sgKey(k,e.type==='keydown'?1:0)}
function sgKey(k,down,ev){if(ev&&ev.cancelable)ev.preventDefault();if(!SG.run)return;if(down){if(!SG.keys[k]){SG.keys[k]=1;sgFireKey(k)}}else delete SG.keys[k]}
function sgFireKey(k){const R=SG.run;if(!R||R.G.over)return;(R.H.key[k]||[]).forEach(d=>sgExec(R.G,R.H,d,0));R.held[k]=R.G.t}
function sgPlay(){if(!CD.ws)return;sgStop();const json=Blockly.serialization.workspaces.save(CD.ws);const H=sgParse(json);const G=sgNewGame();SG.run={G,H,held:{}};
 const b=$('#sgPlayB');if(b)b.textContent='⟲ Restart';H.start.forEach(d=>sgExec(G,H,d,0));if(G.grav)G.floor=Math.max(G.hero.y,300);
 window.addEventListener('keydown',sgKb);window.addEventListener('keyup',sgKb);const R=SG.run;let last=performance.now();
 const step=now=>{if(SG.run!==R)return;const dt=Math.min(3,(now-last)/16.7);last=now;G.t+=dt;
  if(!G.over){Object.keys(SG.keys).forEach(k=>{if(G.t-(R.held[k]||0)>8)sgFireKey(k)});
   H.every.forEach(e=>{if(G.t-e.last>=e.n*60){e.last=G.t;sgExec(G,H,e.d,0)}});
   if(G.grav){G.hero.vy+=0.7*dt;G.hero.y+=G.hero.vy*dt;if(G.hero.y>G.floor){G.hero.y=G.floor;G.hero.vy=0}}
   G.things.forEach(x=>{if(x.h){const dx=G.hero.x-x.x,dy=G.hero.y-x.y,d=Math.hypot(dx,dy)||1;x.vx=dx/d*x.h;x.vy=dy/d*x.h}x.x+=x.vx*dt;x.y+=x.vy*dt});
   G.things=G.things.filter(x=>x.x>-40&&x.x<440&&x.y>-60&&x.y<440);
   for(const x of G.things.slice()){if(G.over)break;if(G.things.indexOf(x)<0)continue;if(Math.hypot(x.x-G.hero.x,x.y-G.hero.y)<30){const hs=H.touch[x.k]||[];if(!hs.length){if(x.k==='coin'){G.score++;G.things=G.things.filter(y=>y!==x);sgReach(G,H)}else if(x.k==='enemy'){G.lives--;G.things=G.things.filter(y=>y!==x);if(G.lives<=0){G.lives=0;G.over='lose'}}else if(x.k==='goal')G.over='win';continue}
     G.touched=x;hs.forEach(d=>sgExec(G,H,d,0));if(G.touched===x&&x.k!=='wall'&&x.k!=='goal'){x.vx=x.vx;/* left in place: child decides */}if(G.touched===x&&(x.k==='enemy'||x.k==='coin'))G.things=G.things.filter(y=>y!==x);G.touched=null}}}
  sgDraw(G);if(G.over&&G.over!=='stop'){sgBeep(G.over==='win'?'win':'boom');const gs=sgList('g2d'),me=gs.find(x=>'g2d_'+x.id===(CD.lv||{}).key);if(me){me.best=Math.max(me.best||0,G.score);sgPutList('g2d',gs)}
   if(G.over==='win')sayFree(cdY()?'You win! Great game, '+cdName()+'!':'You win!','en');CD.lastRes=G.over==='win'?'Played: won with score '+G.score:'Played: game over at score '+G.score;SG.run=null;const b2=$('#sgPlayB');if(b2)b2.textContent='▶ Play';return}
  SG.raf=requestAnimationFrame(step)};SG.raf=requestAnimationFrame(step)}

/* ---------- 3D: library + scene for coding mazes ---------- */
let SG3LOAD=null;function sg3Load(){if(window.THREE)return Promise.resolve();if(SG3LOAD)return SG3LOAD;SG3LOAD=new Promise((ok,no)=>{const e=document.createElement('script');e.src='coding/three.min.js?v=149';e.onload=ok;e.onerror=()=>{SG3LOAD=null;no()};document.head.appendChild(e)});return SG3LOAD}
const SG3TH={grass:{floor:0xD9C79A,wall:0x3F8F3A,sky:0xBFE6FF,low:0xA0703D},space:{floor:0x30304A,wall:0x6C5CE7,sky:0x0B0F2E,low:0x8888AA},ice:{floor:0xEAF6FF,wall:0x7EC8E3,sky:0xDDF3FF,low:0xB0D8F0},lava:{floor:0x4A3B36,wall:0x8B2E16,sky:0x2B1410,low:0xC0582E},candy:{floor:0xFFE4F1,wall:0xFF7AB6,sky:0xFFF0F8,low:0xFFC04D}};
function sg3Make(el,map,theme,opt){opt=opt||{};const T=THREE,th=SG3TH[theme]||SG3TH.grass;const H=map.length,W=map[0].length;const w=el.clientWidth||340,h=el.clientHeight||340;
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));ren.setSize(w,h);el.innerHTML='';el.appendChild(ren.domElement);ren.domElement.style.borderRadius='16px';ren.domElement.style.width='100%';ren.domElement.style.height='100%';
 const sc=new T.Scene();sc.background=new T.Color(th.sky);sc.add(new T.HemisphereLight(0xffffff,0x666666,0.9));const sun=new T.DirectionalLight(0xffffff,0.7);sun.position.set(W*0.3,12,H*0.8);sc.add(sun);
 const cam=new T.PerspectiveCamera(45,w/h,0.1,200);const cx=(W-1)/2,cz=(H-1)/2,span=Math.max(W,H);cam.position.set(cx,span*0.95+2,cz+span*0.75+1);cam.lookAt(cx,0,cz+0.5);
 const box=(x,z,hh,col)=>{const m=new T.Mesh(new T.BoxGeometry(1,hh,1),new T.MeshLambertMaterial({color:col}));m.position.set(x,hh/2,z);sc.add(m);return m};
 const fl=new T.Mesh(new T.BoxGeometry(W,0.2,H),new T.MeshLambertMaterial({color:th.floor}));fl.position.set(cx,-0.1,cz);sc.add(fl);
 const objs={gems:[],enemies:[],goal:null,start:[0,0,1]};
 const tg=new T.BoxGeometry(0.96,0.04,0.96),tA=new T.MeshLambertMaterial({color:th.floor}),tB=new T.MeshLambertMaterial({color:new T.Color(th.floor).multiplyScalar(0.86)});
 map.forEach((r,z)=>r.split('').forEach((c,x)=>{if(c!=='#'){const t=new T.Mesh(tg,(x+z)%2?tA:tB);t.position.set(x,0.02,z);sc.add(t)}if(c==='#')box(x,z,opt.wallH||1,th.wall);else if(c==='b')box(x,z,0.5,th.low);
  else if(c==='G'||c==='F'){const g=new T.Mesh(c==='G'&&!opt.flag?new T.OctahedronGeometry(0.32):new T.ConeGeometry(0.3,0.7,4),new T.MeshLambertMaterial({color:c==='G'&&!opt.flag?0x29B6F6:0xF44336,emissive:0x112233}));g.position.set(x,0.55,z);sc.add(g);objs.goal=g}
  else if(c==='*'){const g=new T.Mesh(new T.OctahedronGeometry(0.2),new T.MeshLambertMaterial({color:0xFFD54F,emissive:0x332200}));g.position.set(x,0.5,z);sc.add(g);objs.gems.push(g)}
  else if(c==='e'){const g=new T.Mesh(new T.SphereGeometry(0.3,16,12),new T.MeshLambertMaterial({color:0x9C27B0}));g.position.set(x,0.3,z);g.userData={dir:1};sc.add(g);objs.enemies.push(g)}
  const k='^>v<'.indexOf(c);if(k>=0)objs.start=[x,z,k];if(c==='S')objs.start=[x,z,1]}));
 const bot=new T.Group();const bd=new T.Mesh(new T.BoxGeometry(0.55,0.5,0.55),new T.MeshLambertMaterial({color:0xFFB300}));bd.position.y=0.3;bot.add(bd);
 const hd=new T.Mesh(new T.BoxGeometry(0.42,0.3,0.42),new T.MeshLambertMaterial({color:0xECEFF1}));hd.position.y=0.7;bot.add(hd);
 [-0.1,0.1].forEach(dx=>{const e=new T.Mesh(new T.SphereGeometry(0.05,8,8),new T.MeshBasicMaterial({color:0x111111}));e.position.set(dx,0.74,-0.22);bot.add(e)});
 const ant=new T.Mesh(new T.CylinderGeometry(0.02,0.02,0.22),new T.MeshLambertMaterial({color:0x555555}));ant.position.y=0.95;bot.add(ant);sc.add(bot);
 const S={ren,sc,cam,bot,objs,W,H,anim:null,t:0,dispose(){cancelAnimationFrame(S.raf);try{ren.dispose()}catch(e){}el.innerHTML=''},
  place(x,z,d){bot.position.set(x,0,z);bot.rotation.y=-d*Math.PI/2},
  go(x,z,d,ms){const f={x:bot.position.x,z:bot.position.z,r:bot.rotation.y},tr=-d*Math.PI/2;let r=tr;while(r-f.r>Math.PI)r-=2*Math.PI;while(r-f.r<-Math.PI)r+=2*Math.PI;S.anim={f,to:{x,z,r},t0:performance.now(),ms:ms||300}}};
 const loop=now=>{S.t=now;if(S.anim){const a=S.anim,k=Math.min(1,(now-a.t0)/a.ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;bot.position.x=a.f.x+(a.to.x-a.f.x)*e;bot.position.z=a.f.z+(a.to.z-a.f.z)*e;bot.rotation.y=a.f.r+(a.to.r-a.f.r)*e;if(k>=1)S.anim=null}
  if(objs.goal)objs.goal.rotation.y=now/500;objs.gems.forEach(g=>g.rotation.y=now/400);if(opt.onFrame)opt.onFrame(now);ren.render(sc,cam);S.raf=requestAnimationFrame(loop)};S.raf=requestAnimationFrame(loop);
 S.place(objs.start[0],objs.start[1],objs.start[2]);return S}
/* coding.js calls this when a 3D coding level draws a step */
let CD3=null;
function cd3Draw(W,fr){if(!CD3)return;const p=fr||{x:W.x,y:W.y,d:W.d};if(!fr){CD3.place(p.x,p.y,p.d);CD3.bot.rotation.z=0;return}CD3.go(p.x,p.y,p.d,260);CD3.bot.rotation.z=fr.crash?0.4:0;if(fr.win&&CD3.objs.goal)CD3.objs.goal.scale.set(1.6,1.6,1.6)}

/* ---------- 🤖 Make your 3D coding level (hub) ---------- */
function open3DCode(){if(!CHILD)return;if(typeof RESTING!=='undefined'&&RESTING[CHILD.id])return showRest();++NAVSEQ;cdStop();sgStop();cdCss();setNav({v:'code3H',id:CHILD.id});const st=cdSt();
 const N=cdNum('m3d');let d=0;for(let i=0;i<N;i++)if(st.done['m3d'+i])d++;const mine=sgList('l3d');
 render(`<b style="font-size:22px">🤖 Build your 3D coding level</b><div class="muted" style="margin-top:4px">Code the robot in a 3D world. Play the 3D course, or build your own 3D level and solve it with code blocks.</div>${l3IdeaBox('code')}
 <div class="kgrid gm"><button class="kt" style="background:#E0F2FE" onclick="cdCourse('m3d')"><span>🤖</span>3D Maze course<small style="font-weight:700;font-size:12px;opacity:.75">${d} / ${N} done</small></button>
 <button class="kt" style="background:#FFF3E0" onclick="l3New('code')"><span>🛠️</span>Build a 3D coding level<small style="font-weight:700;font-size:12px;opacity:.75">draw it, then code it</small></button></div>
 <div style="font-weight:800;margin-top:12px">My 3D levels (${mine.length})</div><div class="cdlv">${mine.map(l=>`<button onclick="l3Edit('${l.id}')">🧊 ${esc(l.n)}<div style="font-size:12px;opacity:.6;margin-top:4px">${l.won?'🎮 won':''} ${l.coded?'🤖 coded ⭐'+l.coded:''}</div></button>`).join('')||'<div class="muted">None yet.</div>'}</div>`,true)}

/* ---------- 🧊 Build your 3D level: paint the grid ---------- */
const L3W=14,L3H=10;const L3T=[['#','🧱','Wall'],['.','⬜','Floor'],['b','📦','Box (jump on it)'],['*','💎','Gem'],['e','👾','Enemy'],['F','🏁','Goal'],['S','🙂','Start']];
let L3=null;
function open3DBuild(){if(!CHILD)return;if(typeof RESTING!=='undefined'&&RESTING[CHILD.id])return showRest();++NAVSEQ;cdStop();sgStop();l3Stop();cdCss();setNav({v:'code3B',id:CHILD.id});const mine=sgList('l3d');
 render(`<b style="font-size:22px">🧊 Build your 3D level</b><div class="muted" style="margin-top:4px">Paint walls, boxes, gems, enemies and a goal – then play it in 3D! You can also solve it with code.</div>${l3IdeaBox('play')}
 <div class="cdrow"><button class="cdbtn g" onclick="l3New('play')">➕ New 3D level</button></div>
 <div class="cdlv">${mine.map(l=>`<button onclick="l3Edit('${l.id}')">🧊 ${esc(l.n)}<div style="font-size:12px;opacity:.6;margin-top:4px">${{grass:'🌳',space:'🌌',ice:'🧊',lava:'🌋',candy:'🍭'}[l.th]||''} ${l.won?'🎮 won':'not won yet'}${l.coded?' · 🤖 ⭐'+l.coded:''}</div></button>`).join('')||'<div class="muted">No 3D levels yet.</div>'}</div>`,true)}
function l3New(mode){const mine=sgList('l3d');const m=[...Array(L3H)].map((_,y)=>[...Array(L3W)].map((_,x)=>(y===0||x===0||y===L3H-1||x===L3W-1)?'#':'.').join(''));
 const r=m.map(x=>x.split(''));r[1][1]='S';r[L3H-2][L3W-2]='F';if(mode==='play'){r[3][5]='*';r[6][8]='*';r[5][3]='b'}
 const l={id:'l'+Date.now().toString(36),n:'My 3D level '+(mine.length+1),th:'grass',m:r.map(x=>x.join('')),ts:Date.now()};mine.unshift(l);sgPutList('l3d',mine.slice(0,30));l3Edit(l.id,mode)}
function l3Edit(id,mode){++NAVSEQ;cdStop();sgStop();l3Stop();cdCss();const l=sgList('l3d').find(x=>x.id===id);if(!l)return open3DBuild();setNav({v:'code3E',id:CHILD.id,l:id});L3={l:JSON.parse(JSON.stringify(l)),tool:'#'};
 render(`<div class="cdtop"><b style="font-size:19px">🧊</b><div class="cdfield" style="max-width:320px"><input id="l3N" value="${esc(l.n)}" onchange="l3Name(this.value)">${cdTools('l3N')}</div></div><div id="l3N_att" style="display:none"></div>
 <div class="cdbar">💭<div class="cdfield"><input id="l3Mind" placeholder="What 3D level is in your mind? Ask ${esc(cdHelper())} to build it…" onkeydown="if(event.key==='Enter')l3MindGo()">${cdTools('l3Mind')}</div><button class="cdbtn p" style="padding:8px 10px" onclick="l3MindGo()">✨ Ask</button></div><div id="l3Mind_att"></div><div id="l3Ans" style="font-weight:700;margin:2px 0 6px"></div>
 <div class="cdpick" id="l3Tools">${L3T.map(t=>`<button title="${t[2]}" class="${t[0]==='#'?'on':''}" onclick="l3Tool('${t[0]}',this)">${t[1]}<div style="font-size:11px;font-weight:700">${t[2].split(' ')[0]}</div></button>`).join('')}</div>
 <div class="cdpick">${Object.keys(SG3TH).map(k=>`<button class="${l.th===k?'on':''}" onclick="l3Theme('${k}',this)" style="font-size:15px">${{grass:'🌳 Grass',space:'🌌 Space',ice:'🧊 Ice',lava:'🌋 Lava',candy:'🍭 Candy'}[k]}</button>`).join('')}</div>
 <canvas id="l3Cv" width="560" height="400" style="width:100%;max-width:560px;border-radius:14px;box-shadow:0 2px 8px #0002;touch-action:none;background:#fff"></canvas>
 <div class="cdrow"><button class="cdbtn g" onclick="l3Play()">🎮 Play in 3D</button><button class="cdbtn" onclick="l3Code()">🤖 Solve with code</button><button class="cdbtn w" onclick="l3Save(1)">💾 Save</button><button class="cdbtn w" style="color:#B91C1C" onclick="l3Del()">🗑️</button></div>
 <div class="muted" style="font-size:13px;margin-top:4px">Tap or drag on the grid to paint. 🙂 = where you start, 🏁 = goal. For 🤖 code, only walls, start and goal count.</div>`,true);
 l3Draw();const cv=$('#l3Cv');let down=false;const at=e=>{const r=cv.getBoundingClientRect(),p=e.touches?e.touches[0]:e;const x=Math.floor((p.clientX-r.left)/r.width*L3W),y=Math.floor((p.clientY-r.top)/r.height*L3H);return [x,y]};
 const paint=e=>{const [x,y]=at(e);if(x<0||y<0||x>=L3W||y>=L3H)return;const g=L3.l.m.map(r=>r.split(''));if(L3.tool==='S'||L3.tool==='F')g.forEach(r=>r.forEach((c,i)=>{if(c===L3.tool)r[i]='.'}));g[y][x]=L3.tool;L3.l.m=g.map(r=>r.join(''));l3Draw()};
 cv.addEventListener('pointerdown',e=>{down=true;paint(e)});cv.addEventListener('pointermove',e=>{if(down&&L3.tool!=='S'&&L3.tool!=='F')paint(e)});window.addEventListener('pointerup',()=>{if(down){down=false;l3Save()}})}
function l3Tool(t,el){L3.tool=t;el.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));el.classList.add('on')}
function l3Theme(t,el){L3.l.th=t;el.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));el.classList.add('on');l3Save()}
function l3Name(n){L3.l.n=String(n||'').trim().slice(0,30)||L3.l.n;l3Save()}
function l3Save(msg){if(!L3)return;const mine=sgList('l3d');const i=mine.findIndex(x=>x.id===L3.l.id);if(i>=0)mine[i]=Object.assign(mine[i],L3.l);sgPutList('l3d',mine);if(msg)toast('💾 Saved')}
function l3Del(){if(!L3||!confirm('Delete this 3D level?'))return;sgPutList('l3d',sgList('l3d').filter(x=>x.id!==L3.l.id));L3=null;open3DBuild()}
function l3Draw(){const cv=$('#l3Cv');if(!cv||!L3)return;const g=cv.getContext('2d'),cw=560/L3W,ch=400/L3H;g.clearRect(0,0,560,400);g.textAlign='center';g.textBaseline='middle';
 L3.l.m.forEach((r,y)=>r.split('').forEach((c,x)=>{g.fillStyle=c==='#'?'#5B7F4A':'#F5EFE0';g.fillRect(x*cw+1,y*ch+1,cw-2,ch-2);const t=L3T.find(q=>q[0]===c);if(t&&c!=='.'){g.font=Math.floor(ch*.62)+'px serif';g.fillText(t[1],x*cw+cw/2,y*ch+ch/2+1)}}))}
function l3Check(code){const s=L3.l.m.join('');if(s.indexOf('S')<0)return 'Put 🙂 Start somewhere';if(s.indexOf('F')<0)return 'Put a 🏁 Goal somewhere';return ''}

/* ---------- play the 3D level ---------- */
let L3P=null;function l3Stop(){if(L3P){try{L3P.S.dispose()}catch(e){}window.removeEventListener('keydown',L3P.kb);window.removeEventListener('keyup',L3P.kb)}L3P=null}
async function l3Play(){const e=l3Check();if(e)return toast(e);l3Save();++NAVSEQ;const SEQ=NAVSEQ;const l=L3.l;setNav({v:'code3G',id:CHILD.id,l:l.id});
 render(`<div class="cdtop"><b style="font-size:19px">🎮 ${esc(l.n)}</b><span style="flex:1"></span><span class="cdcount" id="l3Hud">💎 0 · ❤️ 3</span></div>
 <div id="l3Box" style="width:100%;max-width:640px;height:min(70vh,520px);margin:6px auto;position:relative"></div>
 <div class="sgpad" style="max-width:420px;margin:6px auto"><button data-k="L">⬅️</button><button data-k="U">⬆️</button><button data-k="D">⬇️</button><button data-k="R">➡️</button><button data-k="J" style="max-width:90px">🦘 Jump</button></div><div id="l3Msg" style="text-align:center"></div>`,true);sgCss();
 try{await sg3Load()}catch(x){$('#l3Box').innerHTML='<div class="card muted">Could not load 3D – check internet and open again.</div>';return}if(SEQ!==NAVSEQ)return;l3Stop();
 const map=l.m.map(r=>r.replace('S','S'));const P={x:0,z:0,y:0,vy:0,lives:3,gems:0,keys:{},t0:performance.now(),won:0};
 const S=sg3Make($('#l3Box'),map,l.th,{wallH:1.4,flag:1,onFrame:now=>l3Tick(now)});P.x=S.objs.start[0];P.z=S.objs.start[1];S.bot.rotation.y=-Math.PI/2;
 const total=S.objs.gems.length;const kb=e=>{const k={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D',' ':'J',a:'L',d:'R',w:'U',s:'D'}[e.key];if(!k)return;e.preventDefault();if(e.type==='keydown')P.keys[k]=1;else delete P.keys[k]};
 window.addEventListener('keydown',kb);window.addEventListener('keyup',kb);L3P={S,P,kb,map,total,last:performance.now(),l};
 document.querySelectorAll('.sgpad button').forEach(b=>{const k=b.dataset.k;const on=ev=>{ev.preventDefault();P.keys[k]=1},off=ev=>{ev.preventDefault();delete P.keys[k]};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)});
 l3Hud()}
function l3Cell(x,z){const m=L3P.map;const c=(m[Math.round(z)]||'')[Math.round(x)];return c===undefined?'#':c}
function l3Hud(){const h=$('#l3Hud');if(h&&L3P)h.textContent='💎 '+L3P.P.gems+' / '+L3P.total+' · ❤️ '+L3P.P.lives}
function l3Tick(now){const R=L3P;if(!R)return;const P=R.P,S=R.S;const dt=Math.min(3,(now-R.last)/16.7);R.last=now;if(P.won||P.lives<=0)return;
 const sp=0.07*dt;let dx=0,dz=0;if(P.keys.L)dx-=sp;if(P.keys.R)dx+=sp;if(P.keys.U)dz-=sp;if(P.keys.D)dz+=sp;
 const blocked=(x,z)=>{for(const [ox,oz] of [[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]]){const c=l3Cell(x+ox,z+oz);if(c==='#')return true;if(c==='b'&&P.y<0.45)return true}return false};
 if(dx&&!blocked(P.x+dx,P.z))P.x+=dx;if(dz&&!blocked(P.x,P.z+dz))P.z+=dz;if(dx||dz)S.bot.rotation.y=Math.atan2(-dx,-dz);
 const onBox=[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]].some(([a,b])=>l3Cell(P.x+a,P.z+b)==='b');const ground=onBox?0.5:0;
 if(P.keys.J&&P.y<=ground+0.001)P.vy=0.19;P.vy-=0.012*dt;P.y+=P.vy*dt;if(P.y<ground){P.y=ground;P.vy=0}
 S.bot.position.set(P.x,P.y,P.z);const cam=S.cam;cam.position.lerp(new THREE.Vector3(P.x,8.5,P.z+5),0.12);cam.lookAt(P.x,0,P.z-1);
 S.objs.gems=S.objs.gems.filter(g=>{if(Math.hypot(g.position.x-P.x,g.position.z-P.z)<0.5&&P.y<1){S.sc.remove(g);P.gems++;sgBeep('ding');l3Hud();return false}return true});
 S.objs.enemies.forEach(e=>{const nx=e.position.x+e.userData.dir*0.03*dt;if(l3Cell(nx+e.userData.dir*0.32,e.position.z)==='#'||l3Cell(nx+e.userData.dir*0.32,e.position.z)==='b')e.userData.dir*=-1;else e.position.x=nx;
  if(Math.hypot(e.position.x-P.x,e.position.z-P.z)<0.55&&P.y<0.6){P.lives--;sgBeep('boom');l3Hud();P.x=S.objs.start[0];P.z=S.objs.start[1];P.y=0;if(P.lives<=0){$('#l3Msg').innerHTML=`<div class="cdmsg bad">💥 Game over! <button class="cdbtn g" onclick="l3Play()">⟲ Play again</button> <button class="cdbtn w" onclick="l3Edit('${R.l.id}')">✏️ Change level</button></div>`}}});
 const g=S.objs.goal;if(g&&Math.hypot(g.position.x-P.x,g.position.z-P.z)<0.55){if(P.gems<R.total){if(!R.warn||now-R.warn>2000){R.warn=now;toast('Collect all 💎 first! ('+P.gems+' / '+R.total+')')}}else{P.won=1;sgBeep('win');const sec=Math.round((now-P.t0)/1000);
  const mine=sgList('l3d'),me=mine.find(x=>x.id===R.l.id);if(me){me.won=1;me.best=Math.min(me.best||9999,sec);sgPutList('l3d',mine)}sayFree(cdY()?'You did it, '+cdName()+'!':'Yay!','en');
  $('#l3Msg').innerHTML=`<div class="cdmsg ok">🏆 You did it in ${sec} seconds! <button class="cdbtn g" onclick="l3Play()">⟲ Again</button> <button class="cdbtn w" onclick="l3Edit('${R.l.id}')">✏️ Change level</button></div>`}}}

/* ---------- solve your own 3D level with code (uses the Maze coding screen in 3D) ---------- */
function l3Code(){const e=l3Check(1);if(e)return toast(e);l3Save();const l=L3.l;cdOpen({l3:l.id})}
function l3ToMaze(l){/* code mode: walls stay walls, everything else is path; 🙂 start faces right, 🏁 = goal */const m=l.m.map(r=>r.split('').map(c=>c==='#'?'#':c==='F'?'G':c==='S'?'>':'.').join(''));return m}

/* ---------- back + reopen ---------- */
function studioBack(n){if(!n||!CHILD||!n.v||!/^code(2|3)/.test(String(n.v)))return false;if(n.v==='code3Ll'){try{qStop()}catch(e){}openGames();return true}if(n.v==='code3Le'){lv3Open();return true}if(n.v==='code3Lp'){try{qStop()}catch(e){}const w=LV3PLAY&&LV3PLAY.who;if(w&&w!=='yuvaan')lv3Shared(w);else lv3Open();return true}if(n.v==='code2H'||n.v==='code3H'||n.v==='code3B'){sgStop();l3Stop();cdStop();openGames();return true}
 if(n.v==='code2P'){sgStop();cdStop();openGame2D();return true}if(n.v==='code3E'){l3Stop();open3DBuild();return true}if(n.v==='code3G'){l3Stop();l3Edit(n.l);return true}return false}
function studioRestore(n){if(/^code3L/.test(n.v))return lv3Open();if(n.v==='code2H')return openGame2D();if(n.v==='code2P')return sgOpen(n.g);if(n.v==='code3H')return open3DCode();if(n.v==='code3B')return open3DBuild();if(n.v==='code3E'||n.v==='code3G')return l3Edit(n.l);return openGames()}

/* ---------- ✨ 3D level helper: say or type the level you want → the helper draws the grid for you (you can change any square after) ---------- */
function l3IdeaBox(mode){return `<div class="cdmind" style="margin-top:8px"><b>💭 What 3D level is in your mind?</b><div class="cdfield ta"><textarea id="l3Idea" placeholder="e.g. a big maze with 5 gems and 2 enemies, a space castle, an ice path with boxes to jump…"></textarea>${cdTools('l3Idea')}</div><div id="l3Idea_att"></div><button class="cdbtn p" onclick="l3IdeaGo('${mode}')">✨ Build it with ${esc(cdHelper())}</button></div>`}
function l3IdeaGo(mode){const t=(($('#l3Idea')||{}).value||'').trim();cdAttTake('l3Idea');if(!t)return toast('Type or say your level idea 💭');l3New(mode);L3.l.n=t.slice(0,30);l3Save();const i=$('#l3Mind');if(i)i.value=t;l3MindGo(mode)}
async function l3MindGo(mode){if(!L3)return;const i=$('#l3Mind');const t=(i&&i.value||'').trim();cdAttTake('l3Mind');if(!t)return toast('Type or say what level you want 💭');const ans=$('#l3Ans');if(ans)ans.textContent='💡 '+cdHelper()+' is building it…';const id=L3.l.id;
 const q=`(3D level builder) ${cdName()} (age 10) wants a 3D game level: "${t}". Draw it as a grid of exactly ${L3H} lines, each exactly ${L3W} characters, using only:
# wall   . floor   b box (low block to jump on)   * gem   e enemy (walks left-right)   S start (exactly one)   F goal (exactly one)
Rules: the outside border is all #. There must be a clear way from S to F (boxes b are OK – the player can jump on them). Put every gem where the player can reach it. Keep enemies away from S.
Reply with: line 1 "THEME: grass|space|ice|lava|candy", then the ${L3H} grid lines, then "SAY: " + one short friendly sentence for the child. No other words.`;
 let r='';try{const x=await api('talk',CHILD.id,'story',q);r=String(x&&(x.text||x.say)||'')}catch(e){}if(!L3||L3.l.id!==id)return;
 const g=l3FromText(r);if(!g){if(ans)ans.textContent='Hmm, I could not build that one. Try saying it another way, or paint it yourself 🖌️';return}
 L3.l.m=g;const th=(/THEME:\s*(grass|space|ice|lava|candy)/i.exec(r)||[])[1];if(th)L3.l.th=th.toLowerCase();l3Save();l3Edit(id);const say=(/SAY:\s*(.+)/i.exec(r)||[])[1]||'Here is your level! Change any square you like, then press Play.';const a2=$('#l3Ans');if(a2)a2.textContent='💡 '+say.trim()}
function l3FromText(r){const lines=String(r||'').replace(/```\w*/g,'').split('\n').map(x=>x.replace(/\s+$/,'')).filter(x=>/^[#.b*eSF ]{8,}$/.test(x.trim())).map(x=>x.trim().replace(/ /g,'.'));if(lines.length<5)return null;
 const g=[...Array(L3H)].map((_,y)=>[...Array(L3W)].map((_,x)=>{const c=((lines[y]||'')[x])||'#';return (y===0||x===0||y===L3H-1||x===L3W-1)?'#':('#.b*eSF'.indexOf(c)>=0?c:'.')}));
 const fix=(ch,dx,dy)=>{let first=null;g.forEach((r,y)=>r.forEach((c,x)=>{if(c===ch){if(first)r[x]='.';else first=[x,y]}}));if(!first){first=[dx,dy];g[dy][dx]=ch}return first};
 const S=fix('S',1,1),F=fix('F',L3W-2,L3H-2);
 /* make sure the goal can be reached: walk (boxes allowed); if not, open an L-shaped path from start to goal */
 const seen={},q=[S];seen[S]=1;while(q.length){const [x,y]=q.shift();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const nx=x+a,ny=y+b,c=(g[ny]||[])[nx];if(c&&c!=='#'&&!seen[[nx,ny]]){seen[[nx,ny]]=1;q.push([nx,ny])}})}
 if(!seen[F]){let x=S[0],y=S[1];while(x!==F[0]){x+=x<F[0]?1:-1;if(g[y][x]==='#')g[y][x]='.'}while(y!==F[1]){y+=y<F[1]?1:-1;if(g[y][x]==='#')g[y][x]='.'}g[F[1]][F[0]]='F'}
 const seen2={},q2=[S];seen2[S]=1;while(q2.length){const [x,y]=q2.shift();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const nx=x+a,ny=y+b,c=(g[ny]||[])[nx];if(c&&c!=='#'&&!seen2[[nx,ny]]){seen2[[nx,ny]]=1;q2.push([nx,ny])}})}
 g.forEach((r,y)=>r.forEach((c,x)=>{if(c==='*'&&!seen2[[x,y]])r[x]='.'}));
 return g.map(r=>r.join(''))}
