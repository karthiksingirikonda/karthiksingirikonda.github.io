/* ---------- 🏠 Home Games (projector / screen + camera) and 🛠️ Home made experiments ----------
   Home Games: the camera watches the play area; when a child jumps on / touches a target, it pops.
   Targets never move once they appear (so the camera never mistakes the projected picture for a child).
   Works with a projector (laptop by HDMI, or phone cast), on a TV / laptop screen, or by tapping (no camera).
   Home made: step-by-step build guides with materials, pictures, safety and a ⭐ when done. All free, no server. */
const hgT=(en,te)=>(typeof LLANG!=='undefined'&&LLANG==='te'&&te)?te:en;
let HG=null;

/* ===== Home Games menu ===== */
function openHomeGames(){if(CHILD&&RESTING[CHILD.id])return showRest();++NAVSEQ;Voice.stop();hgStop();setNav({v:'hg',id:CHILD.id});
 const k=CHILD.id==='ditya',best=g=>{try{return +localStorage.getItem('ydHGbest_'+CHILD.id+'_'+g)||0}catch(e){return 0}};
 const cal=hgCal(),mode=hgMode();
 const T=(bg,ic,label,g,sub)=>`<button class="kt" style="background:${bg}" onclick="hgStart('${g}')"><span>${ic}</span>${label}<small style="font-size:12px;font-weight:700;opacity:.7">${best(g)?'⭐ '+hgT('Best','బెస్ట్')+' '+best(g):sub}</small></button>`;
 render(`<b style="font-size:22px">🏠 ${hgT('Home Games','ఇంటి ఆటలు')}</b>`+lLangSeg('openHomeGames()')+
 `<div class="muted" style="margin:4px 0 6px">${hgT('Jump on the pictures on the floor or wall to pop them!','నేల మీద లేదా గోడ మీద బొమ్మల మీద దూకి వాటిని పగలగొట్టు!')}</div>
 <div class="kgrid">`+T('#E0F2FE','🫧',hgT('Bubble Pop','బుడగలు'),'bubbles',hgT('Pop them all','అన్నీ పగలగొట్టు'))+T('#E9F7E2','🦖',hgT('Dino Catch','డైనో పట్టు'),'dino',hgT('Catch the dinos','డైనోలను పట్టు'))+T('#FFF3E0','🎯',hgT('Jump on the answer','జవాబు మీద దూకు'),'answer',k?hgT('Colours & numbers','రంగులు, అంకెలు'):hgT('Maths & more','లెక్కలు'))
 +T('#F3EEFF','🐸',hgT('Floor Hopscotch','తొక్కుడు బిళ్ళ'),'hop',k?hgT('Letters in order','అక్షరాలు వరుసగా'):hgT('Tables in order','ఎక్కాలు వరుసగా'))+T('#FDEBF3','🎹',hgT('Floor Piano','నేల పియానో'),'piano',hgT('Copy the tune','పాట అనుకరించు'))+T('#E0F7FA','🐟',hgT('Pond Fish Catch','చేపలు పట్టు'),'fish',hgT('Catch when they stop','ఆగినప్పుడు పట్టు'))
 +T('#E9F7E2','⚽',hgT('Wall Goal Kick','గోల్ కిక్'),'goal',hgT('Kick a soft ball','మెత్తని బంతి తన్ను'))+T('#FFF6D6','🔨',hgT('Maths Whack-a-Mole','ఎలుకను కొట్టు'),'mole',k?hgT('Find the number','అంకె వెతుకు'):hgT('Stomp the answer','జవాబు తొక్కు'))
 +T('#FDEBF3','🎈',hgT('Balloon Shapes','బెలూన్ ఆకారాలు'),'shapes',k?hgT('Find the shape','ఆకారం వెతుకు'):hgT('Sides & corners','భుజాలు, మూలలు'))+T('#EDE7F6','🌟',hgT('Star Catcher','నక్షత్రాలు పట్టు'),'stars',k?hgT('Catch the number','అంకె పట్టు'):hgT('Times tables','ఎక్కాలు'))+T('#E0F7FA','🪨',hgT('Spelling Stones','స్పెల్లింగ్ రాళ్ళు'),'spell',k?hgT('Hop the letters','అక్షరాలు దూకు'):hgT('Spell the picture','బొమ్మ పేరు స్పెల్ చేయి'))
 +T('#E8EAF6','🃏',hgT('Memory Match','జతలు వెతుకు'),'match',k?hgT('Find the same pictures','ఒకే బొమ్మలు వెతుకు'):hgT('Sum and answer pairs','లెక్క, జవాబు జతలు'))+T('#E9F7E2','🚦',hgT('Traffic Light','ట్రాఫిక్ లైట్'),'traffic',k?hgT('Go on green, freeze on red','ఆకుపచ్చకు దూకు, ఎరుపుకు ఆగు'):hgT('Number rules + freeze','సంఖ్యల నియమం + ఆగు'))+`</div>
 <div class="card" style="margin-top:12px"><b>${hgT('How to play','ఎలా ఆడాలి')}</b>
 <div class="row" style="gap:6px;margin:8px 0;flex-wrap:wrap">${[['cam','📷 '+hgT('Camera','కెమెరా')],['tap','👆 '+hgT('Tap only','టచ్ మాత్రమే')]].map(([m,l])=>`<button class="${mode===m?'primary':''}" onclick="hgSetMode('${m}')">${l}</button>`).join('')}</div>
 ${mode==='cam'?`<div class="muted" style="font-size:14px;line-height:1.5">${cal?'✅ '+hgT('Floor / wall set up. Pictures line up with the camera.','నేల / గోడ సెట్ అయింది.'):'🖥️ '+hgT('Screen mode: stand in front of the camera and wave or jump at the pictures (like a mirror).','స్క్రీన్ మోడ్: కెమెరా ముందు నిలబడి బొమ్మల వైపు చేయి ఊపు లేదా దూకు (అద్దంలా).')}</div>
 <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button onclick="hgCalibrate()">📐 ${hgT('Set up projector','ప్రొజెక్టర్ సెట్ చేయి')}</button>${cal?`<button class="ghost" onclick="hgCalClear()">↺ ${hgT('Back to screen mode','స్క్రీన్ మోడ్‌కి')}</button>`:''}</div>
 <div class="row" style="gap:6px;margin-top:8px;align-items:center;flex-wrap:wrap"><span class="muted" style="font-size:14px">${hgT('Camera feel','కెమెరా సెన్సిటివిటీ')}:</span>${[['1',hgT('Soft','తక్కువ')],['2',hgT('Normal','మామూలు')],['3',hgT('Strong','ఎక్కువ')]].map(([v,l])=>`<button class="${hgSens()==+v?'primary':''}" onclick="hgSetSens(${v})">${l}</button>`).join('')}</div>`:`<div class="muted" style="font-size:14px">${hgT('Tap the pictures on the screen with your finger.','స్క్రీన్ మీద బొమ్మలను వేలితో తాకు.')}</div>`}
 </div>
 <details class="card" style="margin-top:10px"><summary style="font-weight:800">📽️ ${hgT('Grown-ups: projector set-up','పెద్దవాళ్ళకి: ప్రొజెక్టర్ సెటప్')}</summary><ol style="line-height:1.6;padding-left:20px;font-size:15px">
 <li>${hgT('Connect the laptop to the projector with the HDMI cable (or cast the phone screen to it).','ల్యాప్‌టాప్‌ని HDMI కేబుల్‌తో ప్రొజెక్టర్‌కి కలపండి (లేదా ఫోన్ స్క్రీన్ కాస్ట్ చేయండి).')}</li>
 <li>${hgT('Point the projector at the floor (or a wall). Lights off, curtains closed.','ప్రొజెక్టర్‌ని నేల (లేదా గోడ) వైపు తిప్పండి. లైట్లు ఆపండి, కర్టెన్లు వేయండి.')}</li>
 <li>${hgT('Put the laptop / phone camera next to the projector so it sees the whole picture.','ల్యాప్‌టాప్ / ఫోన్ కెమెరా ప్రొజెక్టర్ పక్కన పెట్టండి – బొమ్మ మొత్తం కనిపించాలి.')}</li>
 <li>${hgT('Tap "Set up projector" and touch the 4 coloured corners in the small camera picture.','"ప్రొజెక్టర్ సెట్ చేయి" నొక్కి, చిన్న కెమెరా బొమ్మలో 4 రంగుల మూలలను తాకండి.')}</li>
 <li>${hgT('Start a game. Children jump on the pictures. Keep the camera still.','ఆట మొదలుపెట్టండి. పిల్లలు బొమ్మల మీద దూకుతారు. కెమెరా కదపకండి.')}</li></ol></details>`,true)}
function hgMode(){try{return localStorage.getItem('ydHGmode')||'cam'}catch(e){return 'cam'}}
function hgSetMode(m){try{localStorage.setItem('ydHGmode',m)}catch(e){}openHomeGames()}
function hgSens(){try{return +localStorage.getItem('ydHGsens')||2}catch(e){return 2}}
function hgSetSens(v){try{localStorage.setItem('ydHGsens',String(v))}catch(e){}openHomeGames()}
function hgCal(){try{const c=JSON.parse(localStorage.getItem('ydHGcal')||'null');return c&&c.H?c:null}catch(e){return null}}
function hgCalClear(){try{localStorage.removeItem('ydHGcal')}catch(e){}openHomeGames()}

/* ===== homography: screen (0..1) -> camera (0..1) from 4 point pairs ===== */
function hgHomography(src,dst){const A=[],b=[];for(let i=0;i<4;i++){const[x,y]=src[i],[u,v]=dst[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}
 const n=8;for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];[b[c],b[p]]=[b[p],b[c]];if(Math.abs(A[c][c])<1e-12)return null;
  for(let r=0;r<n;r++){if(r===c)continue;const f=A[r][c]/A[c][c];for(let k=c;k<n;k++)A[r][k]-=f*A[c][k];b[r]-=f*b[c]}}
 const h=b.map((v,i)=>v/A[i][i]);return[h[0],h[1],h[2],h[3],h[4],h[5],h[6],h[7],1]}
function hgMap(H,x,y){const w=H[6]*x+H[7]*y+H[8];return[(H[0]*x+H[1]*y+H[2])/w,(H[3]*x+H[4]*y+H[5])/w]}

/* ===== camera ===== */
async function hgCamOpen(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('nocam');
 const s=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:'user'},audio:false});
 const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.srcObject=s;await v.play();return{s,v}}
function hgCamClose(c){try{c&&c.s&&c.s.getTracks().forEach(t=>t.stop())}catch(e){}}

/* ===== projector set-up (4 corners) ===== */
async function hgCalibrate(){hgStop();const st=hgStage('#fff');let cam;
 try{cam=await hgCamOpen()}catch(e){st.remove();toast(hgT('Camera not allowed – using tap mode','కెమెరా అనుమతి లేదు'));hgSetMode('tap');return}
 const cols=['#E53935','#1E88E5','#43A047','#FDD835'],names=[hgT('red','ఎరుపు'),hgT('blue','నీలం'),hgT('green','ఆకుపచ్చ'),hgT('yellow','పసుపు')],pos=[[0,0],[1,0],[1,1],[0,1]];
 st.innerHTML=pos.map((p,i)=>`<div style="position:absolute;${p[0]?'right':'left'}:0;${p[1]?'bottom':'top'}:0;width:14vmin;height:14vmin;background:${cols[i]}"></div>`).join('')+
 `<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,70vw);text-align:center;font-family:inherit"><div id="hgCalMsg" style="font-size:20px;font-weight:800;color:#1F2A44;margin-bottom:8px"></div><div id="hgCalBox" style="position:relative;display:inline-block;border:3px solid #1F2A44;border-radius:8px;overflow:hidden;cursor:crosshair"></div><div style="margin-top:10px"><button onclick="hgCalUndo()">↶ ${hgT('Undo','వెనక్కి')}</button> <button class="ghost" onclick="hgStop();openHomeGames()">✕ ${hgT('Close','మూసివేయి')}</button></div></div>`;
 cam.v.style.cssText='display:block;width:100%;max-height:48vh';const box=st.querySelector('#hgCalBox');box.appendChild(cam.v);
 HG={cal:1,cam,st,pts:[],cols,names};hgCalMsg();
 box.addEventListener('pointerdown',e=>{const r=cam.v.getBoundingClientRect();const vw=cam.v.videoWidth,vh=cam.v.videoHeight;const sc=Math.min(r.width/vw,r.height/vh),ox=(r.width-vw*sc)/2,oy=(r.height-vh*sc)/2;
  const x=(e.clientX-r.left-ox)/(vw*sc),y=(e.clientY-r.top-oy)/(vh*sc);if(x<0||x>1||y<0||y>1)return;HG.pts.push([x,y]);
  const d=document.createElement('div');d.className='hgdot';d.style.cssText=`position:absolute;left:${ox+x*vw*sc-9}px;top:${oy+y*vh*sc-9}px;width:18px;height:18px;border-radius:50%;background:${cols[HG.pts.length-1]};border:3px solid #fff;box-shadow:0 0 0 2px #000;pointer-events:none`;box.appendChild(d);
  if(HG.pts.length===4){const H=hgHomography(pos,HG.pts);if(!H){toast(hgT('Try again – corners too close','మళ్ళీ ప్రయత్నించండి'));hgCalUndo(4);return}
   try{localStorage.setItem('ydHGcal',JSON.stringify({H,t:Date.now()}))}catch(x){}toast('✅ '+hgT('Projector set up','ప్రొజెక్టర్ సెట్ అయింది'));sayFree(hgT('All set! Now pick a game.','అంతా సిద్ధం! ఇప్పుడు ఆట ఎంచుకో.'),LLANG);hgStop();openHomeGames()}else hgCalMsg()})}
function hgCalMsg(){const m=document.getElementById('hgCalMsg');if(m&&HG)m.textContent=hgT('In the camera picture, tap the ','కెమెరా బొమ్మలో ఈ మూలను తాకండి: ')+HG.names[HG.pts.length]+hgT(' corner',' మూల')+' ('+(HG.pts.length+1)+'/4)'}
function hgCalUndo(n){if(!HG||!HG.cal)return;n=n||1;while(n--&&HG.pts.length){HG.pts.pop();const d=HG.st.querySelectorAll('.hgdot');d.length&&d[d.length-1].remove()}hgCalMsg()}

/* ===== stage (full screen, dark for the projector) ===== */
function hgStage(bg){const d=document.createElement('div');d.id='hgStage';d.style.cssText=`position:fixed;inset:0;z-index:50;background:${bg||'#000'};overflow:hidden;touch-action:none;user-select:none`;document.body.appendChild(d);
 try{(d.requestFullscreen||d.webkitRequestFullscreen||function(){}).call(d)}catch(e){}return d}
function hgStop(){if(!HG)return;try{cancelAnimationFrame(HG.raf)}catch(e){}clearTimeout(HG.tm);hgCamClose(HG.cam);try{HG.st&&HG.st.remove()}catch(e){}
 try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}window.removeEventListener('keydown',hgKey);HG=null}
function hgKey(e){if(e.key==='Escape'){hgStop();openHomeGames()}}
let HGAC=null;function hgBeep(f,d,type){try{HGAC=HGAC||new (window.AudioContext||window.webkitAudioContext)();const o=HGAC.createOscillator(),g=HGAC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.25,HGAC.currentTime);g.gain.exponentialRampToValueAtTime(.001,HGAC.currentTime+(d||.15));o.connect(g).connect(HGAC.destination);o.start();o.stop(HGAC.currentTime+(d||.15))}catch(e){}}

/* ===== the games =====
   bubbles · dino · answer (v190) + hop · piano · fish · goal · mole (v202) + shapes · stars · spell + match · traffic.
   Every target stands still while it can be hit (camera never mistakes the projected picture for a child). */
const HG_COL=['#E53935','#1E88E5','#43A047','#FDD835','#FB8C00','#8E24AA','#EC407A','#00ACC1'];
const HG_CN={'#E53935':['red','ఎరుపు'],'#1E88E5':['blue','నీలం'],'#43A047':['green','ఆకుపచ్చ'],'#FDD835':['yellow','పసుపు'],'#FB8C00':['orange','నారింజ'],'#8E24AA':['purple','ఊదా'],'#EC407A':['pink','గులాబీ'],'#00ACC1':['sky blue','ఆకాశ నీలం']};
const HG_BG={match:'#16213E',traffic:'#1B1F24',dino:'#0B2A12',fish:'#06324A',goal:'#0D3B16',mole:'#2E1B0E',piano:'#111',hop:'#1A1A2E',shapes:'#13204A',stars:'#070B24',spell:'#0B3B4A'};
const HG_QG=['shapes','stars','spell','match','traffic'];   // question games added later: one hit per camera frame, pause between questions
const HG_SAY={bubbles:['Pop the bubbles!','బుడగలను పగలగొట్టు!'],dino:['Catch the dinos!','డైనోలను పట్టు!'],fish:['Catch the fish when they stop!','చేపలు ఆగినప్పుడు పట్టు!'],goal:['Kick the ball at the targets!','బంతిని గుర్తుల మీదకు తన్ను!']};
const hgPick=(a,n)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)};
const HG_NOTES=[262,294,330,349,392,440,494,523],HG_NN=['Sa','Ri','Ga','Ma','Pa','Dha','Ni','Sa'];
async function hgStart(game){hgStop();const kid=CHILD.id==='ditya';++NAVSEQ;Voice.stop();setNav({v:'hgPlay',id:CHILD.id,g:game});
 const st=hgStage('#000'),cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';st.appendChild(cv);
 const bar=document.createElement('div');bar.style.cssText='position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;padding:10px 16px;color:#fff;font:800 22px system-ui;pointer-events:none;z-index:2';
 bar.innerHTML=`<span id="hgScore">⭐ 0</span><span id="hgQ" style="flex:1;text-align:center;font-size:26px"></span><span id="hgTime"></span>`;st.appendChild(bar);
 const x=document.createElement('button');x.textContent='✕';x.style.cssText='position:absolute;right:12px;bottom:12px;z-index:3;width:56px;height:56px;border-radius:50%;border:0;background:#fff3;color:#fff;font-size:26px';x.onclick=()=>{hgStop();openHomeGames()};st.appendChild(x);
 HG={game,kid,st,cv,ctx:cv.getContext('2d'),items:[],fx:[],score:0,miss:0,t0:0,dur:game==='piano'?120000:kid?60000:90000,mode:hgMode(),H:(hgCal()||{}).H||null,sens:hgSens(),q:null,last:0};
 window.addEventListener('keydown',hgKey);
 const fit=()=>{if(!HG)return;cv.width=st.clientWidth*devicePixelRatio;cv.height=st.clientHeight*devicePixelRatio};fit();HG.fit=fit;window.addEventListener('resize',fit);
 if(HG.mode==='cam'){try{HG.cam=await hgCamOpen();if(!HG)return;HG.sm=document.createElement('canvas');HG.sm.width=160;HG.sm.height=120;HG.smx=HG.sm.getContext('2d',{willReadFrequently:true})}
  catch(e){if(!HG)return;HG.mode='tap';toast(hgT('Camera not allowed – tap the pictures','కెమెరా లేదు – బొమ్మలను తాకు'))}}
 if(!HG)return;
 cv.addEventListener('pointerdown',e=>{if(!HG)return;const r=cv.getBoundingClientRect();hgTouchAt((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)});
 hgCountdown(3)}
function hgCountdown(n){if(!HG)return;const q=document.getElementById('hgQ');q.textContent=n?String(n):hgT('Go!','మొదలు!');hgBeep(n?520:880,.2);
 if(n){HG.tm=setTimeout(()=>hgCountdown(n-1),900);return}
 HG.t0=performance.now();const g=HG.game;q.textContent='';
 if(g==='answer')hgNewQ();else if(g==='hop')hgNewHop();else if(g==='piano')hgPianoSetup();else if(g==='mole')hgMoleQ();
 else if(g==='shapes')hgShapeQ();else if(g==='stars')hgStarQ();else if(g==='spell')hgNewSpell();
 else if(g==='match')hgNewMatch();else if(g==='traffic')hgTrafficStart();
 else sayFree(hgT(HG_SAY[g][0],HG_SAY[g][1]),LLANG);
 HG.raf=requestAnimationFrame(hgLoop)}
function hgR(){return (HG.kid?0.11:0.085)*(HG.game==='goal'?1.2:1)}
function hgRad(it){return it.r||hgR()}
function hgFree(top){for(let t=0;t<40;t++){const x=.12+Math.random()*.76,y=top?.16+Math.random()*.42:.18+Math.random()*.7;if(HG.items.every(i=>Math.hypot(i.x-x,(i.y-y)*.6)>hgR()*2.4))return[x,y]}return null}
/* region of a target in screen share (half width, half height) */
function hgBox(it){const W=HG.cv.width,H=HG.cv.height;if(it.w)return[it.w/2,it.h/2];const rp=hgRad(it)*Math.min(W,H);return[rp/W,rp/H]}
function hgSpawn(now){const g=HG.game,kid=HG.kid;if(['answer','hop','piano','spell','match'].indexOf(g)>=0)return;if(g==='traffic')return hgTrafficSpawn(now);
 if(g==='mole')return hgMoleSpawn(now);if(g==='shapes')return hgShapeSpawn(now);if(g==='stars')return hgStarSpawn(now);
 const max=g==='fish'?(kid?3:4):g==='goal'?3:kid?3:5,el=(now-HG.t0)/HG.dur,gap=g==='goal'?2200:kid?1300:Math.max(450,1000-el*500);
 if(HG.items.length>=max||now-HG.last<gap)return;const p=hgFree(g==='goal');if(!p)return;HG.last=now;
 let it={x:p[0],y:p[1],born:now,life:kid?6000:Math.max(1800,3500-el*1500)};
 if(g==='bubbles'){it.c=HG_COL[Math.floor(Math.random()*6)];if(!kid&&Math.random()<.2){it.bad=1;it.e='💣'}}
 else if(g==='dino'){it.e=['🦖','🦕','🦖','🦕','🥚'][Math.floor(Math.random()*5)];it.c='#2E7D32';if(it.e==='🥚')it.pts=3;if(!kid&&Math.random()<.18){it.bad=1;it.e='🔥';it.c='#B71C1C'}}
 else if(g==='fish'){it.e=['🐟','🐠','🐡','🐟','🦀'][Math.floor(Math.random()*5)];it.c='#0277BD';it.pts=it.e==='🦀'?2:1;
  const fx=Math.random()<.5?-.1:1.1;it.sx=fx;it.sy=it.y+(Math.random()-.5)*.2;it.swim=1400;it.born=now+1400;it.life=(kid?5000:3500)+1400}
 else if(g==='goal'){const small=Math.random()<.35;it.e='🎯';it.c=small?'#C62828':'#F9A825';it.r=hgR()*(small?.7:1);it.pts=small?3:1;it.life=kid?6000:4000}
 HG.items.push(it)}
function hgNewQ(){if(!HG)return;const kid=HG.kid;let q,opts,right;
 if(kid){const t=Math.random();if(t<.5){const cs=hgPick(HG_COL.slice(0,6),3);right=cs[0];opts=cs.map(c=>({c,l:''}));q=hgT('Jump on ','దూకు: ')+hgT(HG_CN[right][0],HG_CN[right][1])}
  else{const ns=hgPick([1,2,3,4,5,6,7,8,9,10],3);right=String(ns[0]);opts=ns.map(n=>({c:HG_COL[n%8],l:String(n)}));q=hgT('Jump on number ','ఈ అంకె మీద దూకు: ')+right}}
 else{const m=hgMathQ();q=m.q;right=m.right;opts=m.opts.map((n,i)=>({c:HG_COL[i+1],l:String(n)}))}
 HG.items=[];HG.q={q,right};document.getElementById('hgQ').textContent=q;
 const n=opts.length,now=performance.now();opts.forEach((o,i)=>{const x=(i+.5)/n,y=.58+(i%2?.12:-.06);HG.items.push({x,y,c:o.c,l:o.l,born:now,life:1e9,ans:o.l||o.c})});
 hgSayQ(q)}
function hgSayQ(q){sayFree(q.replace('×',hgT(' times ',' ఇంటూ ')).replace('−',hgT(' minus ',' మైనస్ ')).replace('= ?',''),LLANG)}
function hgMathQ(n){n=n||4;const t=Math.random();let a,b,ans,q;
 if(t<.4){a=2+Math.floor(Math.random()*9);b=2+Math.floor(Math.random()*9);ans=a*b;q=a+' × '+b+' = ?'}
 else if(t<.7){a=10+Math.floor(Math.random()*80);b=5+Math.floor(Math.random()*40);ans=a+b;q=a+' + '+b+' = ?'}
 else{a=30+Math.floor(Math.random()*70);b=5+Math.floor(Math.random()*25);ans=a-b;q=a+' − '+b+' = ?'}
 const s=new Set([ans]);while(s.size<n){const w=ans+(Math.floor(Math.random()*11)-5)||ans+10;if(w>0)s.add(w)}return{q,right:String(ans),opts:hgPick([...s],n)}}
/* 🐸 hopscotch: hop on the squares in order */
function hgNewHop(){if(!HG)return;const kid=HG.kid,now=performance.now();let seq,q;
 if(kid){const s=Math.floor(Math.random()*20);seq=Math.random()<.5?'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(s,s+5).split(''):[1,2,3,4,5].map(String);q=hgT('Hop in order: ','వరుసగా దూకు: ')+seq.join(' → ')}
 else{const st=[2,3,4,5,10][Math.floor(Math.random()*5)],a=st*(1+Math.floor(Math.random()*4));seq=[0,1,2,3,4,5].map(i=>String(a+i*st));q=hgT('Hop the ','దూకు: ')+st+hgT(' times table up: ',' ఎక్కం పైకి: ')+seq[0]+' → …'}
 const cells=hgPick([[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],seq.length),cw=1/3.2,ch=.34;
 HG.items=seq.map((l,i)=>{const[c,r]=cells[i];return{x:.5+(c-1)*(cw+.02),y:.38+r*(ch+.05),w:cw,h:ch,sq:1,c:HG_COL[i%8],l,born:now,life:1e9,ord:i}});
 HG.q={seq,next:0};document.getElementById('hgQ').textContent=q;hgSayQ(q.replace(/→/g,', '))}
/* 🎹 floor piano: 8 keys, copy the tune */
function hgPianoSetup(){const now=performance.now();HG.items=HG_NOTES.map((f,i)=>({x:(i+.5)/8,y:.62,w:1/8-.012,h:.6,key:1,c:i%2?'#F5F5F5':'#FFFFFF',l:HG_NN[i],n:i,born:now,life:1e9}));
 HG.q={tune:[],pos:0,len:HG.kid?2:3,listen:true};hgPianoTune()}
function hgPianoTune(){if(!HG)return;const q=HG.q;q.tune=Array.from({length:q.len},()=>Math.floor(Math.random()*(HG.kid?5:8)));q.pos=0;q.listen=true;
 document.getElementById('hgQ').textContent=hgT('Listen…','విను…');let i=0;
 const play=()=>{if(!HG)return;if(i>=q.tune.length){q.listen=false;document.getElementById('hgQ').textContent=hgT('Your turn! Step the same keys','నీ వంతు! అవే మెట్లు తొక్కు');return}
  const k=HG.items[q.tune[i]];hgBeep(HG_NOTES[k.n],.45,'triangle');k.glow=performance.now();i++;HG.tm=setTimeout(play,700)};HG.tm=setTimeout(play,800)}
/* 🔨 whack-a-mole: 6 holes */
const HG_HOLES=[[.2,.42],[.5,.42],[.8,.42],[.2,.75],[.5,.75],[.8,.75]];
function hgMoleQ(){if(!HG)return;let q,right,pool;
 if(HG.kid){const n=1+Math.floor(Math.random()*9);right=String(n);pool=[1,2,3,4,5,6,7,8,9].map(String);q=hgT('Stomp the mole with ','ఈ అంకె ఉన్న ఎలుకను తొక్కు: ')+n}
 else{const m=hgMathQ(5);q=m.q;right=m.right;pool=m.opts.map(String)}
 HG.q={q,right,pool};HG.items=[];document.getElementById('hgQ').textContent=q;hgSayQ(q)}
function hgMoleSpawn(now){const q=HG.q;if(!q)return;const max=HG.kid?3:4;if(HG.items.length>=max||now-HG.last<(HG.kid?900:650))return;
 const free=HG_HOLES.map((h,i)=>i).filter(i=>!HG.items.some(it=>it.hole===i));if(!free.length)return;const hole=free[Math.floor(Math.random()*free.length)];
 const hasRight=HG.items.some(it=>it.l===q.right),l=!hasRight&&Math.random()<.5?q.right:q.pool[Math.floor(Math.random()*q.pool.length)];
 HG.last=now;HG.items.push({x:HG_HOLES[hole][0],y:HG_HOLES[hole][1]-.06,hole,e:'🐹',l,c:'#6D4C41',born:now,life:HG.kid?4000:2600,ans:l})}
/* 🎈 balloon shapes: stomp the balloon with the named shape (Ditya: shape names · Yuvaan: sides and corners, 💣 to avoid) */
const HG_SHP={circle:['circle','వృత్తం','●'],square:['square','చతురస్రం','■'],triangle:['triangle','త్రిభుజం','▲'],star:['star','నక్షత్రం','★'],heart:['heart','హార్ట్','♥'],
 rect:['rectangle','దీర్ఘచతురస్రం','▬'],pentagon:['pentagon','పంచభుజి','⬟'],hexagon:['hexagon','షడ్భుజి','⬢']};
const HG_SHPQ=[['triangle','the shape with 3 sides','3 భుజాలు ఉన్న ఆకారం'],['square','the shape with 4 equal sides','4 సమాన భుజాలు ఉన్న ఆకారం'],['rect','the shape with 2 long and 2 short sides','2 పొడవు, 2 పొట్టి భుజాలు ఉన్న ఆకారం'],
 ['pentagon','the shape with 5 sides','5 భుజాలు ఉన్న ఆకారం'],['hexagon','the shape with 6 sides','6 భుజాలు ఉన్న ఆకారం'],['circle','the shape with no corners','మూలలు లేని ఆకారం'],['star','the shape with 5 points','5 కొనలు ఉన్న ఆకారం']];
function hgShapeQ(){if(!HG)return;let q,say,right,pool;
 if(HG.kid){pool=['circle','square','triangle','star','heart'];right=hgPick(pool,1)[0];const s=HG_SHP[right];q=hgT('Stomp the ','తొక్కు: ')+s[2]+' '+hgT(s[0],s[1]);say=hgT('Stomp the '+s[0]+'!',s[1]+' తొక్కు!')}
 else{const p=hgPick(HG_SHPQ,1)[0];right=p[0];pool=['circle','square','triangle','star','rect','pentagon','hexagon'];q=hgT('Stomp '+p[1],p[2]+' తొక్కు');say=q}
 HG.q={q,right,pool};HG.items=[];document.getElementById('hgQ').textContent=q;sayFree(say,LLANG)}
function hgShapeSpawn(now){const q=HG.q;if(!q||q.wait)return;const kid=HG.kid,max=kid?4:5;if(HG.items.length>=max||now-HG.last<(kid?1000:700))return;const p=hgFree();if(!p)return;HG.last=now;
 const it={x:p[0],y:p[1],born:now,life:kid?6000:3800,c:HG_COL[Math.floor(Math.random()*6)]};
 if(!kid&&Math.random()<.15){it.bad=1;it.e='💣';it.c='#424242'}
 else{const hasRight=HG.items.some(i=>i.shp===q.right);it.shp=!hasRight&&Math.random()<.55?q.right:q.pool[Math.floor(Math.random()*q.pool.length)]}
 HG.items.push(it)}
function hgShapeDraw(c,k,x,y,s){c.beginPath();
 if(k==='circle')c.arc(x,y,s*.9,0,7);
 else if(k==='square')c.rect(x-s*.78,y-s*.78,s*1.56,s*1.56);
 else if(k==='rect')c.rect(x-s*1.05,y-s*.55,s*2.1,s*1.1);
 else if(k==='heart'){y+=s*.1;c.moveTo(x,y+s*.85);c.bezierCurveTo(x-s*1.35,y-s*.05,x-s*.7,y-s*1.1,x,y-s*.45);c.bezierCurveTo(x+s*.7,y-s*1.1,x+s*1.35,y-s*.05,x,y+s*.85)}
 else{const n={triangle:3,pentagon:5,hexagon:6,star:10}[k]||3;if(k==='triangle')y+=s*.2;for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n,rr=(k==='star'&&i%2?s*.45:s)*1.05;i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}}
 c.closePath()}
/* 🌟 star catcher: stars fall, land and stand still – catch the right ones (Ditya: the number · Yuvaan: the times table, ☄️ to avoid) */
const HG_SKY=Array.from({length:60},(_,i)=>[(i*97%101)/101,(i*53%89)/89,(i%3)+1]);
function hgStarQ(){if(!HG)return;const kid=HG.kid,t=kid?1+Math.floor(Math.random()*9):3+Math.floor(Math.random()*7);
 HG.q={t,got:0,need:3};HG.items=[];hgStarBar();sayFree(kid?hgT('Catch the stars with number '+t,'అంకె '+t+' ఉన్న నక్షత్రాలు పట్టు'):hgT('Catch the stars from the '+t+' times table','ఎక్కం '+t+' లోని నక్షత్రాలు పట్టు'),LLANG)}
function hgStarBar(){const q=HG.q,el=document.getElementById('hgQ');if(!el||!q)return;el.textContent=(HG.kid?hgT('Catch ','పట్టు: ')+'⭐'+q.t:hgT('Catch the ','పట్టు: ')+q.t+hgT(' times table',' ఎక్కం'))+'  ('+q.got+'/'+q.need+')'}
function hgStarOk(n){const t=HG.q.t;return HG.kid?n===t:n%t===0}
function hgStarSpawn(now){const q=HG.q;if(!q||q.wait)return;const kid=HG.kid,max=kid?3:4;if(HG.items.length>=max||now-HG.last<(kid?1300:900))return;
 let p=null;for(let t=0;t<40&&!p;t++){const x=.1+Math.random()*.8,y=.3+Math.random()*.55;if(HG.items.every(i=>Math.abs(i.x-x)>hgR()*2.3))p=[x,y]}if(!p)return;HG.last=now;   // its own column: a falling star never crosses a landed one
 const it={x:p[0],y:p[1],sx:p[0],sy:-.08,swim:1200,born:now+1200,life:(kid?5500:3800)+1200,e:'⭐',c:'#FDD835'};
 if(!kid&&Math.random()<.15){it.bad=1;it.e='☄️';it.c='#B71C1C'}
 else{const hasRight=HG.items.some(i=>!i.bad&&hgStarOk(i.n));let n;
  if(!hasRight&&Math.random()<.6)n=kid?q.t:q.t*(1+Math.floor(Math.random()*10));
  else if(kid)n=1+Math.floor(Math.random()*9);
  else{n=q.t*(1+Math.floor(Math.random()*10));if(Math.random()<.6){for(let k=0;k<20;k++){const w=2+Math.floor(Math.random()*60);if(w%q.t){n=w;break}}}}
  it.n=n;it.l=String(n)}
 HG.items.push(it)}
/* 🪨 spelling stones: hop on the stones in the river to spell the picture (Ditya: 3-letter words shown · Yuvaan: picture only + 2 wrong stones) */
const HG_WK=[['CAT','🐱'],['DOG','🐶'],['SUN','☀️'],['BUS','🚌'],['HEN','🐔'],['CUP','☕'],['COW','🐄'],['EGG','🥚'],['BAT','🦇'],['PIG','🐷'],['ANT','🐜'],['BEE','🐝'],['OWL','🦉'],['FOX','🦊']];
const HG_WY=[['FROG','🐸'],['FISH','🐟'],['KITE','🪁'],['LION','🦁'],['TRAIN','🚆'],['APPLE','🍎'],['TIGER','🐯'],['HOUSE','🏠'],['MANGO','🥭'],['ROBOT','🤖'],['CAMEL','🐫'],['ZEBRA','🦓'],['CLOCK','🕐'],['SNAKE','🐍'],['BREAD','🍞'],['PLANET','🪐'],['ROCKET','🚀'],['PENCIL','✏️'],['GRAPES','🍇'],['TURTLE','🐢']];
function hgNewSpell(){if(!HG)return;const kid=HG.kid,now=performance.now(),[w,pic]=hgPick(kid?HG_WK:HG_WY,1)[0];let ls=w.split('');
 if(!kid)ls=ls.concat(hgPick('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter(c=>w.indexOf(c)<0),2));
 const cols=kid?3:4,cells=hgPick(Array.from({length:cols*2},(_,i)=>[i%cols,Math.floor(i/cols)]),ls.length),cw=kid?.27:.21,ch=Math.min(kid?.3:.27,cw*(HG.cv.width/HG.cv.height)*1.1),sc=['#90A4AE','#A1887F','#B0BEC5','#8D9BA6'];
 HG.items=ls.map((l,i)=>{const[c,r]=cells[i];return{x:(c+.5)/cols,y:.4+r*(ch+.08),w:cw,h:ch,stone:1,c:sc[i%4],l,born:now,life:1e9}});
 HG.q={w,pic,next:0};hgSpellBar();sayFree(kid?hgT('Hop '+ls.join(', ')+'. '+w,ls.join(', ')+' – అక్షరాలు వరుసగా దూకు'):hgT('Spell '+w.toLowerCase(),w.toLowerCase()+' – స్పెల్ చేయి'),LLANG)}
function hgSpellBar(){const q=HG.q,el=document.getElementById('hgQ');if(!el||!q)return;const sh=q.w.split('').map((c,i)=>i<q.next?c:'_').join(' ');el.textContent=q.pic+' '+(HG.kid?q.w+'  ·  ':'')+sh}
/* 🃏 memory match: cards lie still face-down – jump on two to turn them over and find the pairs (Ditya: same pictures, 6 cards · Yuvaan: a sum and its answer, 12 cards) */
const HG_MP=['🐘','🦁','🐟','🦋','🐢','🐰','🦜','🐮','🐶','🐱'];
function hgNewMatch(){if(!HG)return;const kid=HG.kid,now=performance.now(),cols=kid?3:4,rows=kid?2:3,np=cols*rows/2;let faces=[];
 if(kid)hgPick(HG_MP,np).forEach((e,i)=>{faces.push({k:i,l:e,e:1},{k:i,l:e,e:1})});
 else{const used=new Set();let i=0;while(faces.length<np*2){const a=3+Math.floor(Math.random()*7),b=2+Math.floor(Math.random()*8),p=a*b;if(used.has(p))continue;used.add(p);faces.push({k:i,l:a+'×'+b},{k:i,l:String(p)});i++}}
 faces=hgPick(faces,faces.length);const cw=.92/cols,ch=.66/rows;
 HG.items=faces.map((f,i)=>({x:.04+cw*(i%cols+.5),y:.27+ch*(Math.floor(i/cols)+.5),w:cw-.03,h:ch-.04,card:1,k:f.k,l:f.l,em:f.e,c:HG_COL[(i>>1)%8],born:now,life:1e9}));
 HG.q={open:[],pairs:0,np,wait:0};hgMatchBar();sayFree(kid?hgT('Find the pairs! Jump on two cards.','జతలు వెతుకు! రెండు కార్డుల మీద దూకు.'):hgT('Find each sum and its answer!','ప్రతి లెక్కకు దాని జవాబు వెతుకు!'),LLANG)}
function hgMatchBar(){const q=HG.q,el=document.getElementById('hgQ');if(!el||!q)return;el.textContent='🃏 '+hgT('Pairs','జతలు')+' '+q.pairs+'/'+q.np}
function hgMatchHit(it,now){const q=HG.q;if(!q||q.wait||it.open||it.done)return;it.open=1;it.glow=now;hgBeep(660,.12);q.open.push(it);
 if(q.open.length<2)return;const[a,b]=q.open;q.wait=1;q.open=[];
 if(a.k===b.k){a.done=b.done=1;q.pairs++;HG.score+=2;hgBeep(880,.15);hgBeep(1320,.2);HG.fx.push({x:a.x,y:a.y,t:now,good:true},{x:b.x,y:b.y,t:now,good:true});hgMatchBar();
  if(q.pairs>=q.np){HG.score+=3;sayFree(hgT('All pairs found!','అన్ని జతలు దొరికాయి!'),LLANG);HG.tm=setTimeout(hgNewMatch,1500)}else HG.tm=setTimeout(()=>{if(HG&&HG.q===q)q.wait=0},450)}
 else{hgBeep(200,.3,'square');HG.tm=setTimeout(()=>{if(!HG||HG.q!==q)return;const t=performance.now();a.open=b.open=0;a.born=b.born=t;a.shake=b.shake=t;q.wait=0},HG.kid?1300:900)}}
/* 🚦 traffic light: stomp the pads on green, freeze on red! (Ditya: any fruit · Yuvaan: only numbers that fit the rule, shorter greens) */
const HG_TR=[['even','EVEN numbers','సరి సంఖ్యలు',n=>n%2===0],['odd','ODD numbers','బేసి సంఖ్యలు',n=>n%2===1],['m3','numbers in the 3 times table','3 ఎక్కంలోని సంఖ్యలు',n=>n%3===0],['m5','numbers in the 5 times table','5 ఎక్కంలోని సంఖ్యలు',n=>n%5===0],['big','numbers bigger than 50','50 కంటే పెద్ద సంఖ్యలు',n=>n>50]];
function hgTrafficStart(){if(!HG)return;HG.items=[];HG.q={ph:'red',until:0,rule:null};hgTrafficPhase('green',performance.now())}
function hgTrafficPhase(ph,now){const q=HG.q,kid=HG.kid,rnd=(a,b)=>a+Math.random()*(b-a);q.ph=ph;
 q.until=now+(ph==='green'?(kid?rnd(4500,6500):rnd(2500,5000)):ph==='yellow'?(kid?1300:800):(kid?rnd(2500,3500):rnd(1500,3800)));
 if(ph==='green'){if(!kid){const r=hgPick(HG_TR,1)[0];if(!q.rule||Math.random()<.5)q.rule=r;}
  hgBeep(880,.15);sayFree(kid?hgT('Green! Go go go!','ఆకుపచ్చ! దూకు దూకు!'):hgT('Green! Stomp '+q.rule[1].toLowerCase(),'ఆకుపచ్చ! '+q.rule[2]+' తొక్కు'),LLANG)}
 else if(ph==='yellow')hgBeep(600,.2);
 else{hgBeep(220,.4,'square');sayFree(hgT('Red! Freeze!','ఎరుపు! ఆగు!'),LLANG)}hgTrafficBar()}
function hgTrafficBar(){const q=HG.q,el=document.getElementById('hgQ');if(!el||!q)return;
 el.textContent=q.ph==='red'?'🔴 '+hgT('FREEZE!','ఆగు!'):q.ph==='yellow'?'🟡 '+hgT('Slow…','నెమ్మది…'):'🟢 '+(HG.kid?hgT('Go! Stomp the fruits','దూకు! పండ్లు తొక్కు'):hgT('Stomp '+q.rule[1],q.rule[2]+' తొక్కు'))}
function hgTrafficTick(now){const q=HG.q;if(!q||!q.ph||now<q.until)return;hgTrafficPhase(q.ph==='green'?'yellow':q.ph==='yellow'?'red':'green',now)}
function hgTrafficSpawn(now){const q=HG.q;if(!q||!q.ph)return;const kid=HG.kid,max=kid?3:4;if(HG.items.length>=max||now-HG.last<(kid?1100:750))return;
 let p=null;for(let t=0;t<40&&!p;t++){const x=.12+Math.random()*.76,y=.36+Math.random()*.52;if(HG.items.every(i=>Math.hypot(i.x-x,(i.y-y)*.6)>hgR()*2.4))p=[x,y]}if(!p)return;HG.last=now;
 const it={x:p[0],y:p[1],born:now,life:kid?7000:4500,c:HG_COL[Math.floor(Math.random()*6)]};
 if(kid)it.e=['🍎','🍌','🍇','🍓','🍊','🥭'][Math.floor(Math.random()*6)];
 else{const ok=q.rule?q.rule[3]:()=>true,hasRight=HG.items.some(i=>ok(i.n));let n=2+Math.floor(Math.random()*98);if(!hasRight||Math.random()<.5)for(let k=0;k<50&&!ok(n);k++)n=2+Math.floor(Math.random()*98);it.n=n;it.l=String(n)}
 HG.items.push(it)}
function hgTrafficHit(it,now){const q=HG.q,kid=HG.kid;if(!q||!q.ph)return;
 if(q.ph==='red'){HG.score=Math.max(0,HG.score-(kid?1:2));hgBeep(150,.35,'sawtooth');HG.fx.push({x:it.x,y:it.y,t:now,good:false});it.shake=now;it.born=now;if(!q.said||now-q.said>2500){q.said=now;sayFree(hgT('Red means freeze!','ఎరుపు అంటే ఆగాలి!'),LLANG)}return}
 if(!kid&&q.rule&&!q.rule[3](it.n)){HG.score=Math.max(0,HG.score-1);hgBeep(180,.3,'square');HG.fx.push({x:it.x,y:it.y,t:now,good:false});it.shake=now;it.born=now;return}
 HG.items=HG.items.filter(i=>i!==it);HG.fx.push({x:it.x,y:it.y,t:now,c:it.c,good:true});HG.score+=1;hgBeep(600+Math.random()*500,.12)}
function hgTrafficDraw(c,W,H,M){const q=HG.q;if(!q||!q.ph)return;const r=M*.035,cx=W/2,cy=H*.175;c.fillStyle='#263238';hgRR(c,cx-r*4.2,cy-r*1.35,r*8.4,r*2.7,r*.8);c.fill();
 [['red','#E53935'],['yellow','#FDD835'],['green','#43A047']].forEach(([p,col],i)=>{c.globalAlpha=q.ph===p?1:.18;c.fillStyle=col;c.beginPath();c.arc(cx+(i-1)*r*2.7,cy,r,0,7);c.fill()});c.globalAlpha=1}
function hgHit(it,now){const g=HG.game;if(HG_QG.indexOf(g)>=0&&HG.q&&HG.q.wait)return;
 if(g==='piano'){if(HG.q.listen||(it.hitAt&&now-it.hitAt<450))return;it.hitAt=now;it.glow=now;hgBeep(HG_NOTES[it.n],.45,'triangle');const q=HG.q;
  if(it.n===q.tune[q.pos]){q.pos++;if(q.pos>=q.tune.length){HG.score+=q.len;q.len=Math.min(8,q.len+1);sayFree(hgT('Well played!','బాగా వాయించావు!'),LLANG);q.listen=true;HG.tm=setTimeout(hgPianoTune,1300)}}
  else{hgBeep(150,.3,'square');q.len=Math.max(HG.kid?2:3,q.len-1);q.listen=true;sayFree(hgT('Listen again','మళ్ళీ విను'),LLANG);HG.tm=setTimeout(hgPianoTune,1300)}return}
 if(g==='match')return hgMatchHit(it,now);if(g==='traffic')return hgTrafficHit(it,now);
 HG.items=HG.items.filter(i=>i!==it);HG.fx.push({x:it.x,y:it.y,t:now,c:it.c,good:!it.bad});
 if(g==='answer'){if(String(it.ans)===String(HG.q.right)){HG.score+=2;hgBeep(880,.15);hgBeep(1320,.2);sayFree(hgT('Yes!','అవును!'),LLANG);HG.items=[];HG.tm=setTimeout(hgNewQ,900)}
  else{HG.miss++;hgBeep(180,.3,'square');it.shake=now;it.born=now;HG.items.push(it);HG.fx.pop()}return}
 if(g==='hop'){const q=HG.q;if(it.ord===q.next){q.next++;HG.score+=1;hgBeep(500+q.next*90,.15);if(q.next>=q.seq.length){HG.score+=2;sayFree(hgT('All done! Next one','అయిపోయింది! తర్వాతది'),LLANG);HG.tm=setTimeout(hgNewHop,1100)}}
  else{hgBeep(180,.3,'square');it.shake=now;it.born=now;HG.items.push(it);HG.fx.pop()}return}
 if(g==='mole'){if(String(it.ans)===String(HG.q.right)){HG.score+=2;hgBeep(880,.15);hgBeep(1320,.2);HG.items=[];HG.tm=setTimeout(hgMoleQ,700)}else{HG.score=Math.max(0,HG.score-1);hgBeep(180,.3,'square')}return}
 if(g==='shapes'){if(it.bad){HG.score=Math.max(0,HG.score-2);hgBeep(150,.35,'sawtooth');HG.fx[HG.fx.length-1].good=false;return}
  if(it.shp===HG.q.right){HG.score+=2;hgBeep(880,.15);hgBeep(1320,.2);sayFree(hgT('Yes!','అవును!'),LLANG);HG.q.wait=1;HG.items=[];HG.tm=setTimeout(hgShapeQ,900)}
  else{hgBeep(180,.3,'square');if(HG.kid){it.shake=now;it.born=now;HG.items.push(it);HG.fx.pop()}else{HG.score=Math.max(0,HG.score-1);HG.fx[HG.fx.length-1].good=false}}return}
 if(g==='stars'){const q=HG.q;if(it.bad){HG.score=Math.max(0,HG.score-2);hgBeep(150,.35,'sawtooth');HG.fx[HG.fx.length-1].good=false;return}
  if(hgStarOk(it.n)){q.got++;HG.score+=1;hgBeep(700+q.got*150,.15);if(q.got>=q.need){HG.score+=2;q.wait=1;HG.items=[];sayFree(hgT('Super catch!','సూపర్ క్యాచ్!'),LLANG);HG.tm=setTimeout(hgStarQ,1100)}}
  else{hgBeep(180,.3,'square');HG.fx[HG.fx.length-1].good=false;if(!HG.kid)HG.score=Math.max(0,HG.score-1)}hgStarBar();return}
 if(g==='spell'){const q=HG.q;if(it.l===q.w[q.next]){q.next++;HG.score+=1;hgBeep(500+q.next*90,.15);hgSpellBar();
   if(q.next>=q.w.length){HG.score+=HG.kid?2:3;q.wait=1;HG.items=[];sayFree(hgT('You spelled '+q.w.toLowerCase()+'!',q.w.toLowerCase()+' – బాగా చేశావు!'),LLANG);HG.tm=setTimeout(hgNewSpell,1300)}}
  else{hgBeep(180,.3,'square');it.shake=now;it.born=now;HG.items.push(it);HG.fx.pop();if(!HG.kid)HG.score=Math.max(0,HG.score-1)}return}
 if(it.bad){HG.score=Math.max(0,HG.score-2);hgBeep(150,.35,'sawtooth')}else{HG.score+=it.pts||1;hgBeep(600+Math.random()*500,.12)}}
function hgTouchAt(x,y){if(!HG||!HG.t0)return;const now=performance.now();
 for(const it of HG.items.slice().reverse()){if(now<it.born)continue;const[bx,by]=hgBox(it);
  if(it.w?(Math.abs(x-it.x)<bx&&Math.abs(y-it.y)<by):(Math.hypot((x-it.x)/bx,(y-it.y)/by)<1.15)){hgHit(it,now);return}}}
function hgMotion(now){const c=HG.cam;if(!c||!c.v.videoWidth)return;const W=160,H=120,x=HG.smx;
 x.drawImage(c.v,0,0,W,H);const d=x.getImageData(0,0,W,H).data,L=new Uint8Array(W*H);for(let i=0,j=0;i<L.length;i++,j+=4)L[i]=(d[j]*3+d[j+1]*6+d[j+2])/10;
 const P=HG.prev;HG.prev=L;if(!P)return;const th=[0,38,28,20][HG.sens]||28,need=[0,.32,.22,.14][HG.sens]||.22;
 let tot=0;for(let i=0;i<L.length;i+=7)if(Math.abs(L[i]-P[i])>th)tot++;if(tot/(L.length/7)>.45)return;   // whole picture changed (lights / camera bumped)
 for(const it of HG.items.slice()){if(now-it.born<700)continue;if(it.key&&it.glow&&now-it.glow<500)continue;   // a key that just lit up is not a step
  const[rX,rY]=hgBox(it);let pts;
  if(HG.H){const c0=hgMap(HG.H,it.x,it.y),cx1=hgMap(HG.H,it.x+rX,it.y),cy1=hgMap(HG.H,it.x,it.y+rY);pts=[c0[0],c0[1],Math.abs(cx1[0]-c0[0]),Math.abs(cy1[1]-c0[1])]}
  else pts=[1-it.x,it.y,rX,rY];
  if(it.key){pts[1]+=pts[3]*.4;pts[3]*=.5}  // piano: only the lower part of the key (where feet land)
  const[cx,cy,rx,ry]=pts,x0=Math.max(0,Math.floor((cx-rx)*W)),x1=Math.min(W-1,Math.ceil((cx+rx)*W)),y0=Math.max(0,Math.floor((cy-ry)*H)),y1=Math.min(H-1,Math.ceil((cy+ry)*H));
  let n=0,m=0;for(let yy=y0;yy<=y1;yy+=2)for(let xx=x0;xx<=x1;xx+=2){const i=yy*W+xx;n++;if(Math.abs(L[i]-P[i])>th)m++}
  if(n>4&&m/n>need){hgHit(it,now);if(['answer','hop','mole'].indexOf(HG.game)>=0||HG_QG.indexOf(HG.game)>=0)return}}}
function hgRR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function hgLoop(now){if(!HG)return;const left=HG.dur-(now-HG.t0);if(left<=0)return hgEnd();const g=HG.game;
 if(g==='traffic')hgTrafficTick(now);hgSpawn(now);if(['answer','hop','piano','spell','match'].indexOf(g)<0)HG.items=HG.items.filter(it=>{if(now-it.born>it.life-(it.swim||0)){if(!it.bad&&g!=='mole')HG.miss++;return false}return true});
 if(HG.mode==='cam'&&now-(HG.lm||0)>66){HG.lm=now;try{hgMotion(now)}catch(e){}}
 const c=HG.ctx,W=HG.cv.width,H=HG.cv.height,M=Math.min(W,H),r0=hgR()*M;c.fillStyle=HG_BG[g]||'#000';c.fillRect(0,0,W,H);
 if(g==='goal'){c.strokeStyle='#ffffff55';c.lineWidth=M*.006;c.strokeRect(W*.06,H*.1,W*.88,H*.56);for(let i=1;i<12;i++){c.beginPath();c.moveTo(W*(.06+i*.88/12),H*.1);c.lineTo(W*(.06+i*.88/12),H*.66);c.stroke()}}
 if(g==='mole'){c.fillStyle='#1A0F07';for(const h of HG_HOLES){c.beginPath();c.ellipse(h[0]*W,h[1]*H+r0*.55,r0*1.25,r0*.45,0,0,7);c.fill()}}
 if(g==='stars'){c.fillStyle='#ffffff55';for(const s of HG_SKY){c.beginPath();c.arc(s[0]*W,s[1]*H,M*.002*s[2],0,7);c.fill()}}   // still sky: nothing moves where a star can be caught
 if(g==='fish'||g==='spell'){c.strokeStyle='#ffffff18';c.lineWidth=M*.004;for(let i=0;i<6;i++){c.beginPath();for(let x=0;x<=W;x+=W/40)c.lineTo(x,H*(.2+i*.14)+Math.sin(x/W*12+now/900+i)*M*.01);c.stroke()}}
 if(g==='traffic')hgTrafficDraw(c,W,H,M);
 c.textAlign='center';c.textBaseline='middle';
 for(const it of HG.items){let px=it.x*W,py=it.y*H;const age=now-it.born;if(it.shake&&now-it.shake<400)px+=Math.sin(now/25)*12;
  if(it.swim&&age<0){const k=1+age/it.swim;px=(it.sx+(it.x-it.sx)*k)*W;py=(it.sy+(it.y-it.sy)*k)*H}
  if(it.w){const w=it.w*W,h=it.h*H,gl=it.glow&&now-it.glow<450;c.globalAlpha=1;
   if(it.stone){c.fillStyle='#00000055';c.beginPath();c.ellipse(px,py+h*.08,w/2,h/2.2,0,0,7);c.fill();c.fillStyle=it.c;c.beginPath();c.ellipse(px,py,w/2,h/2.2,0,0,7);c.fill();c.lineWidth=M*.008;c.strokeStyle='#ECEFF1';c.stroke();
    c.fillStyle='#1F2A44';c.font=`900 ${Math.round(Math.min(w,h)*.5)}px system-ui`;c.fillText(it.l,px,py+h*.03)}
   else if(it.card){const up=it.open||it.done;c.globalAlpha=it.done?.55:1;c.fillStyle=up?'#FFFDF6':it.c;hgRR(c,px-w/2,py-h/2,w,h,M*.025);c.fill();c.lineWidth=M*.008;c.strokeStyle=gl?'#FFD54F':'#fff';c.stroke();
    if(up){c.fillStyle='#1F2A44';c.font=`900 ${Math.round(Math.min(w,h)*(it.em?.55:it.l.length>3?.28:.36))}px system-ui,"Noto Color Emoji"`;c.fillText(it.l,px,py+h*.03)}else{c.fillStyle='#ffffffcc';c.font=`900 ${Math.round(Math.min(w,h)*.45)}px system-ui`;c.fillText('?',px,py+h*.03)}c.globalAlpha=1}
   else if(it.key){c.fillStyle=gl?'#FFD54F':it.c;hgRR(c,px-w/2,py-h/2,w,h,M*.02);c.fill();c.lineWidth=M*.006;c.strokeStyle='#333';c.stroke();c.fillStyle='#333';c.font=`900 ${Math.round(M*.05)}px system-ui`;c.fillText(it.l,px,py+h*.32);
    c.fillStyle=HG_COL[it.n%8];c.beginPath();c.arc(px,py+h*.12,M*.025,0,7);c.fill()}
   else{c.fillStyle=it.c+'CC';hgRR(c,px-w/2,py-h/2,w,h,M*.03);c.fill();c.lineWidth=M*.01;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font=`900 ${Math.round(Math.min(w,h)*.5)}px system-ui`;c.fillText(it.l,px,py)}
   continue}
  const r=hgRad(it)*M,grow=Math.max(.05,Math.min(1,(age+(it.swim||0)*0)/250)),gr=it.swim&&age<0?1:grow;
  const fade=it.life<1e8&&it.life-(it.swim||0)-age<800?Math.max(.25,(it.life-(it.swim||0)-age)/800):1;c.globalAlpha=fade;
  if(g==='stars'){if(age<0){c.strokeStyle='#FFF59D88';c.lineWidth=M*.012;c.lineCap='round';c.beginPath();c.moveTo(px,py-r*2.4);c.lineTo(px,py-r*.9);c.stroke()}
   else{c.strokeStyle='#ffffff99';c.lineWidth=M*.006;c.beginPath();c.arc(px,py,r*1.15,0,7);c.stroke()}
   c.font=`900 ${Math.round(r*1.8)}px system-ui,"Noto Color Emoji"`;c.fillText(it.e,px,py);
   if(it.l){c.font=`900 ${Math.round(r*(it.l.length>1?.72:.85))}px system-ui`;c.lineWidth=M*.01;c.strokeStyle='#fff';c.strokeText(it.l,px,py+r*.12);c.fillStyle='#1A237E';c.fillText(it.l,px,py+r*.12)}c.globalAlpha=1;continue}
  if(g==='shapes'){c.strokeStyle='#ffffff88';c.lineWidth=M*.004;c.beginPath();c.moveTo(px,py+r*gr);c.quadraticCurveTo(px+r*.25,py+r*1.3,px,py+r*1.6);c.stroke()}
  if(g==='fish'||g==='mole'){c.font=`900 ${Math.round(r*1.6)}px system-ui,"Noto Color Emoji"`;
   if(g==='fish'&&age>=0){c.strokeStyle='#ffffff99';c.lineWidth=M*.006;c.beginPath();c.arc(px,py,r*(1.1+.08*Math.sin(now/200)),0,7);c.stroke()}
   c.save();if(g==='fish'&&it.sx>1){c.translate(px,py);c.scale(-1,1);c.fillText(it.e,0,0)}else c.fillText(it.e,px,py);c.restore();
   if(it.l){c.fillStyle='#FFF';c.strokeStyle='#000';c.lineWidth=M*.008;c.font=`900 ${Math.round(r*.8)}px system-ui`;c.strokeText(it.l,px,py+r*1.05);c.fillText(it.l,px,py+r*1.05)}c.globalAlpha=1;continue}
  const gd=c.createRadialGradient(px-r*.3*gr,py-r*.3*gr,r*.05*gr,px,py,r*gr);gd.addColorStop(0,'#fff');gd.addColorStop(.35,it.c);gd.addColorStop(1,it.c+'88');c.fillStyle=gd;c.beginPath();c.arc(px,py,r*gr,0,7);c.fill();
  c.lineWidth=M*.008;c.strokeStyle='#ffffffaa';c.stroke();
  if(it.shp){c.fillStyle='#fff';hgShapeDraw(c,it.shp,px,py,r*.52*gr);c.fill();c.lineWidth=M*.005;c.strokeStyle='#00000066';c.stroke()}
  if(it.e||it.l){c.fillStyle='#fff';c.font=`900 ${Math.round(r*(it.e?1.1:.9))}px system-ui,"Noto Color Emoji"`;c.fillText(it.e||it.l,px,py+r*.04)}c.globalAlpha=1}
 HG.fx=HG.fx.filter(f=>now-f.t<500);for(const f of HG.fx){const k=(now-f.t)/500;c.globalAlpha=1-k;c.strokeStyle=f.good?'#fff':'#f44';c.lineWidth=M*.012;for(let a=0;a<8;a++){const an=a*Math.PI/4,r1=r0*(.6+k),r2=r0*(1+k*1.4);c.beginPath();c.moveTo(f.x*W+Math.cos(an)*r1,f.y*H+Math.sin(an)*r1);c.lineTo(f.x*W+Math.cos(an)*r2,f.y*H+Math.sin(an)*r2);c.stroke()}c.globalAlpha=1}
 const s=document.getElementById('hgScore'),t=document.getElementById('hgTime');if(s)s.textContent='⭐ '+HG.score;if(t)t.textContent='⏱ '+Math.ceil(left/1000);
 HG.raf=requestAnimationFrame(hgLoop)}
function hgEnd(){const g=HG.game,sc=HG.score,kid=HG.kid,who=CHILD.id;let best=0;try{best=+localStorage.getItem('ydHGbest_'+who+'_'+g)||0;if(sc>best)localStorage.setItem('ydHGbest_'+who+'_'+g,String(sc))}catch(e){}
 const stars=sc>=(kid?15:30)?3:sc>=(kid?8:15)?2:sc>0?1:0;cancelAnimationFrame(HG.raf);clearTimeout(HG.tm);hgCamClose(HG.cam);HG.cam=null;HG.items=[];
 HG.st.innerHTML=`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:system-ui;text-align:center;gap:14px"><div style="font-size:72px">${'⭐'.repeat(stars)||'🙂'}</div><div style="font-size:38px;font-weight:900">${hgT('Score','స్కోర్')} ${sc}</div>${sc>best?`<div style="font-size:24px;color:#FFD54F;font-weight:800">🏆 ${hgT('New best!','కొత్త రికార్డ్!')}</div>`:`<div style="font-size:20px;opacity:.8">${hgT('Best','బెస్ట్')} ${best}</div>`}
 <div style="display:flex;gap:12px;margin-top:10px"><button onclick="hgStart('${g}')" style="font-size:22px;padding:14px 26px;border-radius:16px;border:0;background:#43A047;color:#fff;font-weight:800">↻ ${hgT('Play again','మళ్ళీ ఆడు')}</button><button onclick="hgStop();openHomeGames()" style="font-size:22px;padding:14px 26px;border-radius:16px;border:0;background:#fff;color:#1F2A44;font-weight:800">${hgT('Done','అయిపోయింది')}</button></div></div>`;
 sayFree(sc>best?hgT('New best score! '+sc,'కొత్త రికార్డ్! '+sc):hgT('Well played! You got '+sc,'బాగా ఆడావు! '+sc+' పాయింట్లు'),LLANG)}

/* ===== 🛠️ Home made experiments ===== */
const HM_S=(body)=>`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:420px;display:block;margin:6px auto;background:#FFFDF6;border-radius:14px;border:2px solid #F0E6CC">${body}</svg>`;
const HM_E=(arr,cap)=>HM_S(arr.map((e,i)=>`<text x="${(i+.5)*320/arr.length}" y="${cap?95:105}" font-size="${arr.length>3?52:64}" text-anchor="middle">${e}</text>`).join('')+(cap?`<text x="160" y="160" font-size="16" font-weight="700" text-anchor="middle" fill="#5D4037">${cap}</text>`:''));
const BOX='#C69C6D',BOXD='#8D6E63';
const HM_CAR_PIC=[
 // 1 box with window + slot
 HM_S(`<polygon points="60,70 230,70 270,40 100,40" fill="#D7B48A" stroke="${BOXD}" stroke-width="2"/><rect x="60" y="70" width="170" height="80" fill="${BOX}" stroke="${BOXD}" stroke-width="2"/><polygon points="230,70 270,40 270,120 230,150" fill="#B08355" stroke="${BOXD}" stroke-width="2"/><polygon points="95,64 205,64 230,46 120,46" fill="#5D4037" stroke="#fff" stroke-dasharray="5 4" stroke-width="2"/><rect x="85" y="128" width="120" height="8" rx="4" fill="#5D4037"/><text x="160" y="28" font-size="14" font-weight="700" fill="#5D4037" text-anchor="middle">window on top · slot in front</text>`),
 // 2 road belt
 HM_S(`<rect x="20" y="60" width="280" height="60" rx="6" fill="#ECEFF1" stroke="#546E7A" stroke-width="2"/><line x1="113" y1="62" x2="113" y2="118" stroke="#FBC02D" stroke-width="3" stroke-dasharray="10 8"/><line x1="207" y1="62" x2="207" y2="118" stroke="#FBC02D" stroke-width="3" stroke-dasharray="10 8"/><g font-size="26"><text x="50" y="100">🚙</text><text x="150" y="85">🚕</text><text x="235" y="110">🚓</text><text x="85" y="118">🚌</text></g><text x="160" y="40" font-size="14" font-weight="700" fill="#5D4037" text-anchor="middle">3 lanes + paper cars · tape the ends into a loop</text><path d="M300 90 q14 0 14 -14 q0 -14 -14 -14" fill="none" stroke="#546E7A" stroke-width="2" marker-end="url(#a)"/>`),
 // 3 rollers side view
 HM_S(`<rect x="40" y="40" width="240" height="100" fill="none" stroke="${BOXD}" stroke-width="3" stroke-dasharray="8 5"/><circle cx="80" cy="90" r="16" fill="#FFB300" stroke="#E65100" stroke-width="3"/><circle cx="240" cy="90" r="16" fill="#FFB300" stroke="#E65100" stroke-width="3"/><path d="M80 74 L240 74 A16 16 0 0 1 240 106 L80 106 A16 16 0 0 1 80 74 Z" fill="none" stroke="#546E7A" stroke-width="5"/><text x="160" y="160" font-size="14" font-weight="700" fill="#5D4037" text-anchor="middle">2 pencils = rollers · road loop goes round both</text><text x="160" y="30" font-size="13" fill="#5D4037" text-anchor="middle">(box seen from the side)</text>`),
 // 4 motor on back roller
 HM_S(`<circle cx="120" cy="90" r="18" fill="#FFB300" stroke="#E65100" stroke-width="3"/><rect x="140" y="84" width="40" height="12" fill="#9E9E9E"/><rect x="180" y="62" width="70" height="56" rx="8" fill="#FDD835" stroke="#F57F17" stroke-width="3"/><circle cx="262" cy="90" r="12" fill="#B0BEC5" stroke="#455A64" stroke-width="2"/><text x="215" y="96" font-size="14" font-weight="800" fill="#5D4037" text-anchor="middle">motor</text><text x="160" y="150" font-size="14" font-weight="700" fill="#5D4037" text-anchor="middle">motor shaft pushed into the back roller</text>`),
 // 5 battery + switch
 HM_S(`<rect x="30" y="60" width="110" height="60" rx="6" fill="#263238"/><rect x="40" y="68" width="90" height="20" rx="8" fill="#43A047"/><rect x="40" y="92" width="90" height="20" rx="8" fill="#43A047"/><text x="85" y="140" font-size="13" font-weight="700" fill="#5D4037" text-anchor="middle">2 × AA holder</text><rect x="160" y="78" width="36" height="22" rx="4" fill="#fff" stroke="#37474F" stroke-width="2"/><rect x="178" y="81" width="14" height="16" rx="3" fill="#E53935"/><text x="178" y="120" font-size="13" font-weight="700" fill="#5D4037" text-anchor="middle">switch</text><rect x="230" y="62" width="70" height="56" rx="8" fill="#FDD835" stroke="#F57F17" stroke-width="3"/><text x="265" y="96" font-size="13" font-weight="800" fill="#5D4037" text-anchor="middle">motor</text><path d="M140 72 C150 60 155 70 160 84" stroke="#E53935" stroke-width="4" fill="none"/><path d="M196 88 C210 80 220 76 230 78" stroke="#E53935" stroke-width="4" fill="none"/><path d="M140 108 C190 150 220 130 232 104" stroke="#212121" stroke-width="4" fill="none"/>`),
 // 6 player car on stick + knob
 HM_S(`<rect x="40" y="110" width="240" height="10" rx="5" fill="#5D4037"/><rect x="155" y="60" width="10" height="70" fill="#E0C08A" stroke="#A1887F"/><text x="160" y="60" font-size="44" text-anchor="middle">🏎️</text><circle cx="160" cy="146" r="18" fill="#E53935" stroke="#B71C1C" stroke-width="3"/><path d="M110 146 L80 146 M210 146 L240 146" stroke="#37474F" stroke-width="3" marker-end="url(#a)"/><text x="62" y="150" font-size="22">⬅</text><text x="246" y="150" font-size="22">➡</text><text x="160" y="26" font-size="14" font-weight="700" fill="#5D4037" text-anchor="middle">your car on an ice-cream stick · slides in the slot</text>`),
 // 7 LEDs
 HM_S(`<rect x="70" y="70" width="180" height="60" rx="10" fill="${BOX}" stroke="${BOXD}" stroke-width="2"/><circle cx="100" cy="100" r="12" fill="#FFF9C4" stroke="#FBC02D" stroke-width="3"/><circle cx="220" cy="100" r="12" fill="#FFF9C4" stroke="#FBC02D" stroke-width="3"/><path d="M88 100 L30 80 M88 100 L30 120 M232 100 L290 80 M232 100 L290 120" stroke="#FFEB3B" stroke-width="4" opacity=".8"/><text x="160" y="160" font-size="14" font-weight="700" fill="#5D4037" text-anchor="middle">2 white LEDs = headlights (long leg to +)</text>`),
 // 8 play
 HM_S(`<rect x="60" y="40" width="200" height="110" rx="14" fill="#E53935" stroke="#B71C1C" stroke-width="3"/><rect x="85" y="52" width="150" height="66" rx="6" fill="#ECEFF1"/><line x1="135" y1="54" x2="135" y2="116" stroke="#FBC02D" stroke-width="2" stroke-dasharray="6 5"/><line x1="185" y1="54" x2="185" y2="116" stroke="#FBC02D" stroke-width="2" stroke-dasharray="6 5"/><g font-size="20"><text x="96" y="76">🚙</text><text x="148" y="98">🚕</text><text x="196" y="72">🚓</text><text x="148" y="118">🏎️</text></g><circle cx="160" cy="135" r="11" fill="#212121"/><circle cx="85" cy="47" r="6" fill="#FFF9C4"/><circle cx="235" cy="47" r="6" fill="#FFF9C4"/><text x="160" y="172" font-size="14" font-weight="700" fill="#5D4037" text-anchor="middle">switch on · steer · don't touch the cars!</text>`)];

const HM_ITEMS=[
{id:'car',ic:'🏎️',bg:'#FFE4E6',n:['Racing car game','రేసింగ్ కార్ ఆట'],time:['2 hours (2 days is fine)','2 గంటలు (2 రోజులు చేసినా సరే)'],cost:'₹150–250',level:['Yuvaan builds · Ditya decorates','యువాన్ తయారు చేస్తాడు · దిత్య అలంకరిస్తుంది'],
 about:['A cardboard car game like the toy in the video: a paper road with cars rolls down by a small motor, and you steer your car left and right to dodge them.','వీడియోలోని బొమ్మ లాంటి అట్టపెట్టె కార్ ఆట: చిన్న మోటార్‌తో కార్లు ఉన్న కాగితపు రోడ్డు తిరుగుతుంది, నువ్వు నీ కారును ఎడమ కుడి తిప్పి వాటిని తప్పించాలి.'],
 mat:[['Shoe box (or any strong cardboard box)','షూ బాక్స్ (లేదా గట్టి అట్టపెట్టె)','at home'],['2 sheets of A4 paper + tape','2 A4 కాగితాలు + టేప్','at home'],['2 round pencils (or 2 thin sticks) for rollers','రోలర్లకు 2 గుండ్రని పెన్సిళ్ళు (లేదా సన్న కర్రలు)','at home'],['Small DC motor 3–6V (a yellow "TT gear motor" is best)','చిన్న DC మోటార్ 3–6V (పసుపు "TT గేర్ మోటార్" బాగుంటుంది)','electronics shop / online ₹60–90'],['Battery holder for 2 AA cells, with a switch','2 AA బ్యాటరీల హోల్డర్ (స్విచ్‌తో)','₹30–50'],['2 AA cells','2 AA బ్యాటరీలు','₹40'],['Thin wire (red + black), about 1 metre','సన్న వైర్ (ఎరుపు + నలుపు), సుమారు 1 మీటర్','₹10'],['2 white LEDs (optional headlights)','2 తెల్ల LEDలు (హెడ్‌లైట్లు – ఐచ్ఛికం)','₹10'],['Ice-cream stick + bottle cap (steering knob)','ఐస్‌క్రీమ్ పుల్ల + బాటిల్ మూత (స్టీరింగ్)','at home'],['Sketch pens, glue, scissors; a cutter (grown-up only)','స్కెచ్ పెన్నులు, గ్లూ, కత్తెర; కట్టర్ (పెద్దవాళ్ళు మాత్రమే)','at home']],
 steps:[
  ['Make the box','పెట్టె సిద్ధం చేయి','A grown-up cuts a window on the top of the box (leave 2 cm on every side) and a long thin slot at the front-bottom, as long as the window. Close the box with tape.','పెద్దవాళ్ళు పెట్టె పైన కిటికీ కత్తిరిస్తారు (అన్ని వైపులా 2 సెం.మీ. వదలాలి), ముందు కింద కిటికీ అంత పొడవు సన్నని చీలిక కోస్తారు. పెట్టెను టేప్‌తో మూసేయి.'],
  ['Draw the road','రోడ్డు గీయి','Cut 2 long strips of A4 paper as wide as the window. Draw 3 lanes with dashed lines. Draw or stick small paper cars in different lanes, with gaps between them. Tape the two strips end to end, then into a loop.','కిటికీ వెడల్పు ఉన్న 2 పొడవాటి కాగితపు పట్టీలు కత్తిరించు. గీతలతో 3 లేన్లు గీయి. వేర్వేరు లేన్లలో చిన్న కాగితపు కార్లు గీయి లేదా అతికించు, మధ్యలో ఖాళీ ఉంచు. రెండు పట్టీలను కలిపి గుండ్రంగా (లూప్) అతికించు.'],
  ['Fit the rollers','రోలర్లు పెట్టు','A grown-up pokes 2 holes on each side of the box – one near the front, one near the back – at the same height. Put the road loop inside, push a pencil through each pair of holes so the loop goes round both pencils. The road should be a little tight.','పెద్దవాళ్ళు పెట్టె రెండు వైపులా ఒకే ఎత్తులో 2 రంధ్రాలు చేస్తారు – ఒకటి ముందు, ఒకటి వెనక. రోడ్డు లూప్‌ని లోపల పెట్టి, రెండు పెన్సిళ్ళు రంధ్రాల గుండా దూర్చు – లూప్ రెండు పెన్సిళ్ళ చుట్టూ ఉండాలి. రోడ్డు కొంచెం బిగుతుగా ఉండాలి.'],
  ['Fix the motor','మోటార్ బిగించు','Push the motor shaft into the end of the back pencil (wrap tape on the pencil end so it fits tight). Stick the motor to the side of the box with strong tape or glue so it does not turn by itself.','మోటార్ షాఫ్ట్‌ని వెనక పెన్సిల్ చివరలో దూర్చు (బిగుతుగా ఉండేలా పెన్సిల్ చివర టేప్ చుట్టు). మోటార్ తనంతట తాను తిరగకుండా పెట్టె పక్కకు గట్టి టేప్ లేదా గ్లూతో అతికించు.'],
  ['Connect the battery','బ్యాటరీ కలుపు','Join the battery holder wires to the 2 small metal tabs on the motor (twist and tape them). Put in 2 AA cells and switch on: the road should roll towards you. If it rolls the wrong way, swap the two wires on the motor.','బ్యాటరీ హోల్డర్ వైర్లను మోటార్ మీది 2 చిన్న లోహపు ముక్కలకు కలుపు (మెలిపెట్టి టేప్ వేయి). 2 AA బ్యాటరీలు వేసి స్విచ్ ఆన్ చేయి: రోడ్డు నీ వైపు తిరగాలి. వ్యతిరేకంగా తిరిగితే మోటార్ మీది రెండు వైర్లు మార్చు.'],
  ['Make your car','నీ కారు తయారు చేయి','Draw your race car on card, cut it out and stick it on top of an ice-cream stick. Push the stick up through the front slot so your car sits on the road. Glue a bottle cap on the stick under the box – that is your steering knob.','అట్ట మీద నీ రేస్ కారు గీసి, కత్తిరించి, ఐస్‌క్రీమ్ పుల్ల పైన అతికించు. పుల్లను ముందు చీలిక గుండా పైకి దూర్చు – నీ కారు రోడ్డు మీద ఉండాలి. పెట్టె కింద పుల్లకు బాటిల్ మూత అతికించు – అదే నీ స్టీరింగ్.'],
  ['Headlights (optional)','హెడ్‌లైట్లు (ఐచ్ఛికం)','Push 2 white LEDs through the front of the box. Join the long leg of each LED to the red (+) wire and the short leg to the black (−) wire, next to the motor. They light up when you switch on.','2 తెల్ల LEDలను పెట్టె ముందు భాగంలో దూర్చు. ప్రతి LED పొడవు కాలుని ఎరుపు (+) వైర్‌కి, పొట్టి కాలుని నలుపు (−) వైర్‌కి మోటార్ పక్కన కలుపు. స్విచ్ ఆన్ చేస్తే వెలుగుతాయి.'],
  ['Decorate and play!','అలంకరించి ఆడు!','Paint the box like a car, add a number and your name. Switch on and steer left and right – do not let any car touch yours! Count how long you last. Want it faster? Make the road loop tighter.','పెట్టెకు కారు లాగా రంగు వేయి, నంబర్, నీ పేరు రాయి. స్విచ్ ఆన్ చేసి ఎడమ కుడి తిప్పు – ఏ కారూ నీ కారుకు తగలకూడదు! ఎంతసేపు తప్పించుకుంటావో లెక్కపెట్టు. వేగం కావాలా? రోడ్డు లూప్‌ని బిగుతుగా చేయి.']],
 pics:HM_CAR_PIC,
 safe:['A grown-up does all cutting with the cutter and all poking of holes.','Only AA cells. Never use small round button cells – they are dangerous if swallowed.','Switch off when you stop playing. If the motor gets hot, switch off and let it cool.'],
 safe_te:['కట్టర్‌తో కోయడం, రంధ్రాలు చేయడం అన్నీ పెద్దవాళ్ళే చేయాలి.','AA బ్యాటరీలు మాత్రమే. చిన్న గుండ్రని బటన్ బ్యాటరీలు ఎప్పుడూ వాడవద్దు – మింగితే ప్రమాదం.','ఆడటం అయిపోగానే స్విచ్ ఆఫ్ చేయి. మోటార్ వేడెక్కితే ఆఫ్ చేసి చల్లబడనివ్వు.'],
 sci:['How it works: the battery pushes electricity through the wires, the motor turns, the pencil roller turns, and it pulls the paper road round and round. That is called a conveyor belt – airports use one for bags!','ఎలా పని చేస్తుంది: బ్యాటరీ వైర్ల ద్వారా కరెంట్‌ను పంపుతుంది, మోటార్ తిరుగుతుంది, పెన్సిల్ రోలర్ తిరిగి కాగితపు రోడ్డును చుట్టూ లాగుతుంది. దీన్ని కన్వేయర్ బెల్ట్ అంటారు – ఎయిర్‌పోర్ట్‌లో బ్యాగుల కోసం వాడతారు!']},
{id:'proj',ic:'📽️',bg:'#E0F2FE',n:['Shoebox phone projector','షూబాక్స్ ఫోన్ ప్రొజెక్టర్'],time:['45 minutes','45 నిమిషాలు'],cost:'₹100–150',level:['Both · grown-up helps','ఇద్దరూ · పెద్దవాళ్ళ సహాయంతో'],
 about:['Turn a shoebox and a magnifying glass into a projector that shows the phone screen big on the wall.','షూబాక్స్, భూతద్దంతో ఫోన్ స్క్రీన్‌ని గోడ మీద పెద్దగా చూపించే ప్రొజెక్టర్ తయారు చేయి.'],
 mat:[['Shoe box with lid','మూత ఉన్న షూ బాక్స్','at home'],['Magnifying glass (round lens)','భూతద్దం (గుండ్రని లెన్స్)','stationery shop ₹60–100'],['Black paper or black paint','నల్ల కాగితం లేదా నల్ల రంగు','₹10'],['Tape, pencil; cutter (grown-up only)','టేప్, పెన్సిల్; కట్టర్ (పెద్దవాళ్ళు మాత్రమే)','at home'],['A phone and a dark room','ఫోన్, చీకటి గది','at home']],
 steps:[['Black inside','లోపల నలుపు','Cover the inside of the box with black paper (or paint it black). Black stops light bouncing around, so the picture is sharp.','పెట్టె లోపల నల్ల కాగితం అతికించు (లేదా నల్ల రంగు వేయి). నలుపు వెలుతురు చెదరకుండా ఆపుతుంది, బొమ్మ స్పష్టంగా వస్తుంది.'],
  ['Hole for the lens','లెన్స్‌కి రంధ్రం','Put the lens on one short end of the box and draw round it. A grown-up cuts the circle out, a little smaller than the lens.','లెన్స్‌ని పెట్టె చిన్న వైపు పెట్టి చుట్టూ గీయి. పెద్దవాళ్ళు ఆ గుండ్రని భాగాన్ని లెన్స్ కంటే కొంచెం చిన్నగా కోస్తారు.'],
  ['Fix the lens','లెన్స్ బిగించు','Tape the lens over the hole from inside the box, with no gaps for light.','లెన్స్‌ని పెట్టె లోపల నుంచి రంధ్రం మీద టేప్ చేయి – వెలుతురు దూరే ఖాళీ ఉండకూడదు.'],
  ['Phone upside down','ఫోన్ తలకిందులుగా','Lock the phone screen rotation, turn brightness to full, and start a video or picture. Stand the phone UPSIDE DOWN inside the box facing the lens – the lens flips the picture back the right way!','ఫోన్ రొటేషన్ లాక్ చేసి, బ్రైట్‌నెస్ పూర్తిగా పెంచి, వీడియో లేదా బొమ్మ పెట్టు. ఫోన్‌ని పెట్టె లోపల లెన్స్ వైపు తలకిందులుగా నిలబెట్టు – లెన్స్ బొమ్మను మళ్ళీ సరిగ్గా తిప్పుతుంది!'],
  ['Focus in the dark','చీకట్లో ఫోకస్','Make the room dark, point the lens at a white wall, close the lid. Slide the phone nearer or further from the lens until the picture on the wall is sharp. Mark that spot.','గది చీకటి చేసి, లెన్స్‌ని తెల్ల గోడ వైపు తిప్పి, మూత మూసేయి. గోడ మీద బొమ్మ స్పష్టంగా వచ్చే వరకు ఫోన్‌ని లెన్స్‌కి దగ్గరగా లేదా దూరంగా జరుపు. ఆ చోటును గుర్తు పెట్టు.']],
 pics:[HM_E(['📦','⬛'],'black paper inside'),HM_E(['📦','⭕','✂️'],'circle hole on one end'),HM_E(['🔍','📦'],'lens taped over the hole'),HM_E(['📱','🙃','🔍'],'phone upside down, facing the lens'),HM_E(['📦','💡','🖼️'],'dark room · picture on the wall')],
 safe:['Never point the lens at the sun – it can start a fire or hurt your eyes.','A grown-up does the cutting.','Do not leave the phone inside for hours – it gets warm.'],
 safe_te:['లెన్స్‌ని ఎప్పుడూ సూర్యుడి వైపు పెట్టవద్దు – మంట రావచ్చు, కళ్ళకు హాని.','కోయడం పెద్దవాళ్ళు చేయాలి.','ఫోన్‌ని గంటల తరబడి లోపల ఉంచవద్దు – వేడెక్కుతుంది.'],
 sci:['How it works: a lens bends light. Light from each part of the phone screen crosses inside the lens and lands on the wall bigger – and upside down. That is why the phone goes in upside down.','ఎలా పని చేస్తుంది: లెన్స్ వెలుతురును వంచుతుంది. ఫోన్ స్క్రీన్ ప్రతి భాగం నుంచి వచ్చే వెలుతురు లెన్స్‌లో క్రాస్ అయి గోడ మీద పెద్దగా – తలకిందులుగా – పడుతుంది. అందుకే ఫోన్‌ని తలకిందులుగా పెడతాం.']},
{id:'balloon',ic:'🎈',bg:'#FEF3C7',n:['Balloon-powered car','బెలూన్ కారు'],time:['40 minutes','40 నిమిషాలు'],cost:'₹20',level:['Both','ఇద్దరూ'],
 about:['A car made of a bottle and caps that zooms forward when the balloon lets its air out.','బెలూన్ గాలి వదిలినప్పుడు ముందుకు దూసుకెళ్ళే బాటిల్, మూతల కారు.'],
 mat:[['Small plastic bottle (or a juice box)','చిన్న ప్లాస్టిక్ బాటిల్ (లేదా జ్యూస్ డబ్బా)','at home'],['4 bottle caps (wheels)','4 బాటిల్ మూతలు (చక్రాలు)','at home'],['2 straws + 2 wooden skewers','2 స్ట్రాలు + 2 చెక్క పుల్లలు','at home / ₹10'],['1 balloon + 1 more straw + rubber band','1 బెలూన్ + మరో స్ట్రా + రబ్బర్ బ్యాండ్','₹5'],['Tape','టేప్','at home']],
 steps:[['Axles','ఇరుసులు','Tape 2 straws across the bottom of the bottle – one near the front, one near the back. Push a skewer through each straw.','బాటిల్ కింద 2 స్ట్రాలను అడ్డంగా టేప్ చేయి – ఒకటి ముందు, ఒకటి వెనక. ప్రతి స్ట్రాలో ఒక పుల్ల దూర్చు.'],
  ['Wheels','చక్రాలు','A grown-up pokes a hole in the middle of each cap. Push a cap on each end of the skewers. Check the wheels spin freely.','పెద్దవాళ్ళు ప్రతి మూత మధ్యలో రంధ్రం చేస్తారు. పుల్లల రెండు చివర్లకు మూతలు దూర్చు. చక్రాలు సులభంగా తిరుగుతున్నాయో చూడు.'],
  ['Balloon engine','బెలూన్ ఇంజిన్','Put a straw into the balloon neck and wind a rubber band round it so no air leaks. Tape the straw on top of the bottle with the end sticking out at the back.','బెలూన్ మెడలో స్ట్రా పెట్టి, గాలి కారకుండా రబ్బర్ బ్యాండ్ చుట్టు. స్ట్రాని బాటిల్ పైన టేప్ చేయి – చివర వెనక బయటకు ఉండాలి.'],
  ['Blow and go!','ఊదు, వదులు!','Blow up the balloon through the straw, pinch the straw, put the car on a smooth floor and let go!','స్ట్రా ద్వారా బెలూన్ ఊది, స్ట్రాని నొక్కి పట్టుకో, కారుని నున్నని నేల మీద పెట్టి వదిలేయి!']],
 pics:[HM_E(['🍼','🥤','🥤'],'2 straws taped under the bottle'),HM_E(['⚪','🍼','⚪'],'caps on the skewers = wheels'),HM_E(['🎈','🥤','🍼'],'balloon on a straw, taped on top'),HM_E(['🎈','💨','🚗'],'air out the back → car goes forward')],
 safe:['A grown-up pokes holes in the caps.','Little children should not put balloons in their mouth without a grown-up; burst balloon pieces go in the bin at once.'],
 safe_te:['మూతల్లో రంధ్రాలు పెద్దవాళ్ళు చేయాలి.','చిన్న పిల్లలు పెద్దవాళ్ళు లేకుండా బెలూన్ నోట్లో పెట్టకూడదు; పగిలిన బెలూన్ ముక్కలు వెంటనే చెత్తబుట్టలో వేయాలి.'],
 sci:['How it works: the air rushes out backwards and pushes the car forwards. Every push has an equal push the other way – rockets fly the same way!','ఎలా పని చేస్తుంది: గాలి వెనక్కి దూసుకెళ్ళి కారును ముందుకు తోస్తుంది. ప్రతి తోపుకీ వ్యతిరేక దిశలో సమాన తోపు ఉంటుంది – రాకెట్లు కూడా ఇలాగే ఎగురుతాయి!']},
{id:'torch',ic:'🔦',bg:'#E9F7E2',n:['Make your own torch','నీ సొంత టార్చ్'],time:['30 minutes','30 నిమిషాలు'],cost:'₹60',level:['Yuvaan · Ditya with help','యువాన్ · దిత్య సహాయంతో'],
 about:['Build a real electric circuit: a battery, a switch made of foil and an LED light.','నిజమైన ఎలక్ట్రిక్ సర్క్యూట్ తయారు చేయి: బ్యాటరీ, ఫాయిల్ స్విచ్, LED లైట్.'],
 mat:[['Battery holder for 2 AA cells + 2 AA cells','2 AA బ్యాటరీ హోల్డర్ + 2 AA బ్యాటరీలు','₹50'],['1 white LED','1 తెల్ల LED','₹5'],['Thin wire, aluminium foil, a paper clip','సన్న వైర్, అల్యూమినియం ఫాయిల్, పేపర్ క్లిప్','at home'],['Toilet-roll tube or thick paper, tape','టాయిలెట్ రోల్ ట్యూబ్ లేదా మందం కాగితం, టేప్','at home']],
 steps:[['LED legs','LED కాళ్ళు','Look at the LED: one leg is longer. Long leg = plus (+), short leg = minus (−). LEDs work only one way round.','LED చూడు: ఒక కాలు పొడవుగా ఉంటుంది. పొడవు కాలు = ప్లస్ (+), పొట్టి కాలు = మైనస్ (−). LED ఒక వైపే పని చేస్తుంది.'],
  ['Join the circuit','సర్క్యూట్ కలుపు','Twist the red (+) wire of the battery holder to the long leg. Twist a new wire to the short leg. Tape every join.','బ్యాటరీ హోల్డర్ ఎరుపు (+) వైర్‌ని పొడవు కాలుకి మెలిపెట్టు. పొట్టి కాలుకి కొత్త వైర్ మెలిపెట్టు. ప్రతి జాయింట్‌కి టేప్ వేయి.'],
  ['Foil switch','ఫాయిల్ స్విచ్','Wrap foil round the end of the black (−) wire and round the end of the LED wire. Stick a paper clip on one of them. Press the two foil ends together – light! Let go – dark.','నలుపు (−) వైర్ చివర, LED వైర్ చివర ఫాయిల్ చుట్టు. ఒకదానికి పేపర్ క్లిప్ అతికించు. రెండు ఫాయిల్ చివరలు కలిపి నొక్కు – వెలుగు! వదిలితే – చీకటి.'],
  ['Torch body','టార్చ్ బాడీ','Put the battery holder in the tube, the LED peeping out at the front, and the foil switch on the side where your thumb can press it.','బ్యాటరీ హోల్డర్‌ని ట్యూబ్‌లో పెట్టు, LED ముందు బయటకు కనిపించాలి, ఫాయిల్ స్విచ్ నీ బొటనవేలు నొక్కగలిగే పక్కన ఉండాలి.']],
 pics:[HM_E(['💡','📏'],'long leg = +, short leg = −'),HM_E(['🔋','〰️','💡'],'battery → wire → LED'),HM_E(['✨','📎','✨'],'press the foil ends → light'),HM_E(['🧻','🔦'],'everything inside a tube')],
 safe:['Only AA cells – never button cells (very dangerous if swallowed).','Never connect the two battery wires straight to each other – the wires get hot.','Never play with wall sockets or plugs. Electricity from the wall can kill.'],
 safe_te:['AA బ్యాటరీలు మాత్రమే – బటన్ బ్యాటరీలు ఎప్పుడూ కాదు (మింగితే చాలా ప్రమాదం).','రెండు బ్యాటరీ వైర్లను నేరుగా ఒకదానికొకటి కలపవద్దు – వైర్లు వేడెక్కుతాయి.','గోడ సాకెట్లు, ప్లగ్‌లతో ఎప్పుడూ ఆడవద్దు. గోడ కరెంట్ ప్రాణం తీస్తుంది.'],
 sci:['How it works: electricity flows only round a complete loop – a circuit. The foil switch opens and closes the loop. Every light switch at home does the same thing!','ఎలా పని చేస్తుంది: కరెంట్ పూర్తి లూప్ – సర్క్యూట్ – చుట్టూ మాత్రమే ప్రవహిస్తుంది. ఫాయిల్ స్విచ్ ఆ లూప్‌ని తెరుస్తుంది, మూస్తుంది. ఇంట్లోని ప్రతి లైట్ స్విచ్ ఇదే చేస్తుంది!']},
{id:'basket',ic:'🏀',bg:'#FFEDD5',n:['Cardboard Basketball Arcade','అట్టపెట్టె బాస్కెట్‌బాల్'],time:['1 hour','1 గంట'],cost:'₹30',level:['Both','ఇద్దరూ'],
 about:['A table-top basketball game: a box with a ramp, a hoop made from a cup, and paper balls. Score points like at an arcade!','టేబుల్ మీద ఆడే బాస్కెట్‌బాల్: ర్యాంప్ ఉన్న పెట్టె, కప్పుతో హూప్, కాగితపు బంతులు. ఆర్కేడ్‌లో లాగా పాయింట్లు సంపాదించు!'],
 mat:[['A big cardboard box (open on top)','పెద్ద అట్టపెట్టె (పైన తెరిచి)','at home'],['1 paper cup (the hoop)','1 పేపర్ కప్పు (హూప్)','at home'],['Extra card for the ramp and backboard','ర్యాంప్, బోర్డ్ కోసం అదనపు అట్ట','at home'],['Old paper (balls), tape, glue, sketch pens','పాత కాగితం (బంతులు), టేప్, గ్లూ, స్కెచ్ పెన్నులు','at home'],['Scissors; cutter (grown-up only)','కత్తెర; కట్టర్ (పెద్దవాళ్ళు మాత్రమే)','at home']],
 steps:[['Backboard','బ్యాక్‌బోర్డ్','Stand a piece of card up at the far end of the box and tape it well. Draw a square on it like a real backboard.','పెట్టె చివర ఒక అట్ట ముక్కను నిలబెట్టి బాగా టేప్ చేయి. నిజమైన బోర్డ్ లాగా దాని మీద చతురస్రం గీయి.'],
  ['Hoop','హూప్','A grown-up cuts the bottom out of the paper cup. Tape the cup to the backboard, open end up, so a paper ball can drop through.','పెద్దవాళ్ళు పేపర్ కప్పు అడుగు కోస్తారు. కాగితపు బంతి దూరి పడేలా కప్పును బోర్డ్‌కి నోరు పైకి ఉండేలా టేప్ చేయి.'],
  ['Ramp','ర్యాంప్','Fold a long strip of card into a slope at the front so missed balls roll back to you.','ముందు భాగంలో పొడవాటి అట్ట పట్టీని వాలుగా మడిచి పెట్టు – తప్పిన బంతులు నీ దగ్గరకు తిరిగి దొర్లుతాయి.'],
  ['Balls and score','బంతులు, స్కోర్','Scrunch paper into 5 small tight balls and wrap them with tape. Make a score card: 2 points for a basket, 3 points from far away. Play in turns!','కాగితాన్ని 5 చిన్న గట్టి బంతులుగా నలిపి టేప్ చుట్టు. స్కోర్ కార్డ్ చేయి: బాస్కెట్‌కి 2, దూరం నుంచి 3 పాయింట్లు. వంతులవారీగా ఆడు!']],
 pics:[HM_E(['📦','🟧'],'backboard at the far end'),HM_E(['🥤','✂️','🏀'],'cup with no bottom = hoop'),HM_E(['📐','📦'],'slope so balls roll back'),HM_E(['🏀','📝','🏆'],'paper balls + score card')],
 safe:['A grown-up does the cutting.','Throw only paper balls – never at faces.'],safe_te:['కోయడం పెద్దవాళ్ళు చేయాలి.','కాగితపు బంతులు మాత్రమే విసరాలి – ముఖాల వైపు ఎప్పుడూ కాదు.'],
 sci:['How it works: a ball thrown upwards curves down in an arch – that curve is called a parabola. A higher arch drops into the hoop more easily!','ఎలా పని చేస్తుంది: పైకి విసిరిన బంతి వంపుగా కిందకు వస్తుంది – ఆ వంపును పారాబోలా అంటారు. ఎత్తైన వంపు హూప్‌లో సులభంగా పడుతుంది!']},
{id:'arm',ic:'🦾',bg:'#EDE7F6',n:['Syringe Robot Arm','సిరంజి రోబో చేయి'],time:['2 hours','2 గంటలు'],cost:'₹80',level:['Yuvaan · grown-up helps','యువాన్ · పెద్దవాళ్ళ సహాయంతో'],
 about:['A cardboard robot arm that moves up and down when you push water through syringes – real hydraulics, like a JCB!','సిరంజిల ద్వారా నీళ్ళు నెడితే పైకి కిందకు కదిలే అట్ట రోబో చేయి – JCB లాగా నిజమైన హైడ్రాలిక్స్!'],
 mat:[['4 plastic syringes (no needles!), 10 ml','4 ప్లాస్టిక్ సిరంజిలు (సూది లేనివి!), 10 ml','medical shop ₹40'],['1 metre of thin plastic tube that fits the syringes','సిరంజిలకు సరిపోయే 1 మీటర్ సన్న ప్లాస్టిక్ ట్యూబ్','aquarium shop ₹30'],['Thick card or ice-cream sticks, 3 paper fasteners or toothpicks','మందం అట్ట లేదా ఐస్‌క్రీమ్ పుల్లలు, 3 పేపర్ ఫాస్టెనర్లు లేదా టూత్‌పిక్‌లు','at home'],['Water with a drop of food colour, tape, glue','కొంచెం ఫుడ్ కలర్ కలిపిన నీళ్ళు, టేప్, గ్లూ','at home'],['A box for the base','బేస్ కోసం ఒక పెట్టె','at home']],
 steps:[['Cut the arm','చేయి కత్తిరించు','Cut 2 long strips of thick card (upper arm and lower arm) and a small claw. Join them with paper fasteners so they bend like an elbow.','మందం అట్టతో 2 పొడవాటి పట్టీలు (పై చేయి, కింది చేయి), ఒక చిన్న పంజా కత్తిరించు. మోచేయిలా వంగేలా పేపర్ ఫాస్టెనర్లతో కలుపు.'],
  ['Stand it up','నిలబెట్టు','Fix the bottom of the upper arm to the box with a fastener so it can lift up and down.','పై చేయి అడుగును పెట్టెకు ఫాస్టెనర్‌తో బిగించు – అది పైకి కిందకు కదలగలగాలి.'],
  ['Fill the pairs','జంటలు నింపు','Join 2 syringes with a piece of tube. Fill one with coloured water, push it in so the other one fills. No air bubbles! Make 2 such pairs.','2 సిరంజిలను ట్యూబ్ ముక్కతో కలుపు. ఒకదాంట్లో రంగు నీళ్ళు నింపి నెడితే రెండోది నిండుతుంది. గాలి బుడగలు ఉండకూడదు! ఇలాంటి 2 జంటలు చేయి.'],
  ['Fix the syringes','సిరంజిలు బిగించు','Tape one syringe of pair 1 under the upper arm (to lift it), and one syringe of pair 2 at the elbow (to bend it). Keep the other ends free – they are your controls.','1వ జంటలో ఒక సిరంజిని పై చేయి కింద (ఎత్తడానికి), 2వ జంటలో ఒకదాన్ని మోచేయి దగ్గర (వంచడానికి) టేప్ చేయి. మిగతా చివర్లు నీ కంట్రోల్స్.'],
  ['Pick something up!','ఏదైనా ఎత్తు!','Push and pull your control syringes to lift, bend and pick up a paper cup or a small ball.','కంట్రోల్ సిరంజిలను నెట్టి లాగి పేపర్ కప్పు లేదా చిన్న బంతిని ఎత్తు.']],
 pics:[HM_E(['📏','🔩','🦀'],'2 card strips + claw, joined'),HM_E(['📦','🦾'],'arm fixed on the box'),HM_E(['💉','〰️','💉'],'2 syringes + tube + water'),HM_E(['💉','🦾','💉'],'one syringe under the arm, one at the elbow'),HM_E(['🎮','🦾','🥤'],'push = lift, pull = lower')],
 safe:['Syringes WITHOUT needles only. If a needle comes in the pack, a grown-up throws it away safely.','Do this on a tray – water spills.'],safe_te:['సూది లేని సిరంజిలు మాత్రమే. ప్యాక్‌లో సూది వస్తే పెద్దవాళ్ళు జాగ్రత్తగా పారేయాలి.','ట్రేలో చేయి – నీళ్ళు ఒలుకుతాయి.'],
 sci:['How it works: water cannot be squeezed smaller. When you push one syringe, the water pushes the other one out with the same force. Diggers, lifts and car brakes all use this – it is called hydraulics.','ఎలా పని చేస్తుంది: నీటిని నొక్కి చిన్నగా చేయలేం. ఒక సిరంజి నెడితే నీళ్ళు రెండో దాన్ని అదే బలంతో బయటకు నెడతాయి. JCBలు, లిఫ్ట్‌లు, కార్ బ్రేకులు ఇదే వాడతాయి – దీన్ని హైడ్రాలిక్స్ అంటారు.']},
{id:'maze',ic:'🌀',bg:'#E0F2FE',n:['Marble Maze Box','గోలీల చిక్కుదారి'],time:['1 hour','1 గంట'],cost:'₹20',level:['Both','ఇద్దరూ'],
 about:['Build a maze in a box lid with straws and card walls, then tilt it to roll a marble from start to home.','పెట్టె మూతలో స్ట్రాలు, అట్ట గోడలతో చిక్కుదారి చేసి, వంచుతూ గోలీని మొదటి నుంచి ఇంటికి చేర్చు.'],
 mat:[['A shoe-box lid or tray','షూ బాక్స్ మూత లేదా ట్రే','at home'],['Straws or thin card strips (walls)','స్ట్రాలు లేదా సన్న అట్ట పట్టీలు (గోడలు)','at home'],['1 marble (or a small bead ball)','1 గోలీ (లేదా చిన్న పూస బంతి)','₹5'],['Glue, scissors, sketch pens','గ్లూ, కత్తెర, స్కెచ్ పెన్నులు','at home']],
 steps:[['Draw the path','దారి గీయి','With a pencil draw a winding path in the lid from START to HOME. Add a few dead ends to make it tricky.','పెన్సిల్‌తో మూతలో START నుంచి HOME వరకు వంకర దారి గీయి. కష్టంగా ఉండేలా కొన్ని మూసిన దారులు కూడా పెట్టు.'],
  ['Glue the walls','గోడలు అతికించు','Cut straws to size and glue them along both sides of the path. Let the glue dry for 15 minutes.','స్ట్రాలను సైజుకు కోసి దారి రెండు వైపులా అతికించు. గ్లూ 15 నిమిషాలు ఆరనివ్వు.'],
  ['Add traps','ఉచ్చులు పెట్టు','Draw a few red circles – if the marble stops there, start again! Decorate START and HOME.','కొన్ని ఎర్ర వృత్తాలు గీయి – గోలీ అక్కడ ఆగితే మళ్ళీ మొదలుపెట్టు! START, HOME అలంకరించు.'],
  ['Tilt and play','వంచి ఆడు','Put the marble at START and tilt the lid slowly. Time each other – who gets home fastest?','గోలీని STARTలో పెట్టి మూతను మెల్లగా వంచు. ఒకరికొకరు టైమ్ చూడండి – ఎవరు త్వరగా ఇంటికి చేరుస్తారు?']],
 pics:[HM_E(['✏️','〰️','🏠'],'winding path START → HOME'),HM_E(['🥤','🧴'],'straw walls glued down'),HM_E(['🔴','⚠️'],'red traps'),HM_E(['🔵','🌀','🏁'],'tilt slowly to roll the marble')],
 safe:['Marbles are a choking risk – Ditya plays with a grown-up watching, and the marble goes back in its box after play.'],safe_te:['గోలీలు గొంతులో ఇరుక్కోవచ్చు – దిత్య పెద్దవాళ్ళు చూస్తుండగా ఆడాలి, ఆట అయ్యాక గోలీ డబ్బాలో పెట్టాలి.'],
 sci:['How it works: gravity always pulls the marble down. Tilting the lid makes one side lower, so the marble rolls that way. Small tilts = slow, big tilts = fast!','ఎలా పని చేస్తుంది: గురుత్వాకర్షణ గోలీని ఎప్పుడూ కిందకు లాగుతుంది. మూత వంచితే ఒక వైపు కిందకు వెళ్తుంది, గోలీ అటు దొర్లుతుంది. కొంచెం వంపు = నెమ్మది, ఎక్కువ వంపు = వేగం!']},
{id:'hover',ic:'🛸',bg:'#F1F8E9',n:['CD Hovercraft','CD హోవర్‌క్రాఫ్ట్'],time:['30 minutes','30 నిమిషాలు'],cost:'₹10',level:['Both','ఇద్దరూ'],
 about:['An old CD, a push-pull bottle cap and a balloon make a hovercraft that floats on a cushion of air and glides across the floor.','పాత CD, పుష్-పుల్ బాటిల్ మూత, బెలూన్‌తో గాలి మెత్త మీద తేలుతూ నేల మీద జారే హోవర్‌క్రాఫ్ట్.'],
 mat:[['1 old CD or DVD','1 పాత CD లేదా DVD','at home'],['Push-pull cap from a water bottle','వాటర్ బాటిల్ పుష్-పుల్ మూత','at home'],['1 balloon','1 బెలూన్','₹5'],['Glue or strong tape (or a hot glue gun – grown-up only)','గ్లూ లేదా గట్టి టేప్ (లేదా హాట్ గ్లూ గన్ – పెద్దవాళ్ళు మాత్రమే)','at home']],
 steps:[['Seal the cap','మూత అతికించు','Glue the push-pull cap over the hole in the middle of the CD. No air should leak round the sides. Let it dry.','పుష్-పుల్ మూతను CD మధ్య రంధ్రం మీద అతికించు. పక్కల నుంచి గాలి కారకూడదు. ఆరనివ్వు.'],
  ['Close the cap','మూత మూసు','Push the cap closed (down) before you fit the balloon.','బెలూన్ పెట్టే ముందు మూతను మూసి (కిందకు) ఉంచు.'],
  ['Balloon on','బెలూన్ తొడుగు','Blow up the balloon, twist its neck so no air escapes, and stretch it over the cap.','బెలూన్ ఊది, గాలి పోకుండా మెడ మెలిపెట్టి, మూత మీద తొడుగు.'],
  ['Hover!','తేలు!','Put the CD on a smooth floor or table, pull the cap open and give it a tiny push. It glides with almost no rubbing!','CDని నున్నని నేల లేదా టేబుల్ మీద పెట్టి, మూత తెరిచి కొంచెం నెట్టు. దాదాపు రాపిడి లేకుండా జారుతుంది!']],
 pics:[HM_E(['💿','🧴'],'cap glued over the CD hole'),HM_E(['🧴','⬇️'],'cap pushed closed'),HM_E(['🎈','🧴','💿'],'balloon stretched over the cap'),HM_E(['🛸','💨','➡️'],'air cushion → glides')],
 safe:['A grown-up uses the hot glue gun.','Burst balloon pieces go in the bin at once – they are a choking risk for small children.'],safe_te:['హాట్ గ్లూ గన్ పెద్దవాళ్ళే వాడాలి.','పగిలిన బెలూన్ ముక్కలు వెంటనే చెత్తబుట్టలో వేయాలి – చిన్న పిల్లలకు గొంతులో ఇరుక్కోవచ్చు.'],
 sci:['How it works: air from the balloon spreads under the CD and lifts it a tiny bit, so it is not rubbing on the floor. Less rubbing (friction) = it slides much further. Real hovercraft carry people over water this way!','ఎలా పని చేస్తుంది: బెలూన్ గాలి CD కింద వ్యాపించి దాన్ని కొంచెం పైకి లేపుతుంది, అందుకే నేలకు రాసుకోదు. తక్కువ రాపిడి = చాలా దూరం జారుతుంది. నిజమైన హోవర్‌క్రాఫ్ట్‌లు ఇలాగే మనుషులను నీటి మీద మోస్తాయి!']},
{id:'shadow',ic:'🎭',bg:'#FCE4EC',n:['Shadow Puppet Theatre','నీడ బొమ్మలాట'],time:['1 hour','1 గంట'],cost:'₹0',level:['Both','ఇద్దరూ'],
 about:['A box theatre with a paper screen. Shine your torch from behind and move card puppets to tell a story – like our own tholu bommalata!','కాగితపు తెర ఉన్న పెట్టె థియేటర్. వెనక నుంచి టార్చ్ వేసి అట్ట బొమ్మలతో కథ చెప్పు – మన తోలుబొమ్మలాట లాగా!'],
 mat:[['A cardboard box','ఒక అట్టపెట్టె','at home'],['White paper or baking paper (the screen)','తెల్ల కాగితం లేదా బటర్ పేపర్ (తెర)','at home'],['Black card for puppets, ice-cream sticks or straws','బొమ్మలకు నల్ల అట్ట, ఐస్‌క్రీమ్ పుల్లలు లేదా స్ట్రాలు','at home'],['A torch (the one you built, or the phone torch)','టార్చ్ (నువ్వు తయారు చేసింది, లేదా ఫోన్ టార్చ్)','at home'],['Tape, scissors; cutter (grown-up only)','టేప్, కత్తెర; కట్టర్ (పెద్దవాళ్ళు మాత్రమే)','at home']],
 steps:[['Cut the stage','స్టేజ్ కత్తిరించు','A grown-up cuts a big window in the bottom of the box, leaving a frame. Stand the box on its side.','పెద్దవాళ్ళు పెట్టె అడుగున ఫ్రేమ్ మిగిలేలా పెద్ద కిటికీ కోస్తారు. పెట్టెను పక్కకు నిలబెట్టు.'],
  ['Add the screen','తెర పెట్టు','Tape white paper tightly over the window from the inside. Decorate the frame like a theatre.','తెల్ల కాగితాన్ని కిటికీ మీద లోపలి నుంచి బిగుతుగా టేప్ చేయి. ఫ్రేమ్‌ని థియేటర్ లాగా అలంకరించు.'],
  ['Make puppets','బొమ్మలు చేయి','Draw characters on black card – an animal, a king, a tree – cut them out and tape each one on a stick.','నల్ల అట్ట మీద పాత్రలు గీయి – జంతువు, రాజు, చెట్టు – కత్తిరించి ఒక్కొక్కటి పుల్లకు టేప్ చేయి.'],
  ['Show time!','ప్రదర్శన!','Turn off the room lights. Shine the torch at the screen from behind and hold the puppets between the torch and the screen. Tell a story to the family!','గది లైట్లు ఆపు. వెనక నుంచి తెర మీదకు టార్చ్ వేసి, టార్చ్‌కి తెరకి మధ్య బొమ్మలు పట్టుకో. కుటుంబానికి కథ చెప్పు!']],
 pics:[HM_E(['📦','✂️','🖼️'],'big window, keep a frame'),HM_E(['📄','🖼️'],'white paper screen'),HM_E(['🦁','👑','🌳'],'black card puppets on sticks'),HM_E(['🔦','🦁','⬜'],'torch → puppet → screen')],
 safe:['A grown-up does the cutter work.','Use a torch, never a candle or any flame near paper.'],safe_te:['కట్టర్ పని పెద్దవాళ్ళు చేయాలి.','టార్చ్ మాత్రమే వాడాలి – కాగితం దగ్గర కొవ్వొత్తి, మంట ఎప్పుడూ వద్దు.'],
 sci:['How it works: light travels in straight lines. The puppet blocks the light, so a dark shape – a shadow – falls on the screen. Move the puppet nearer the torch and the shadow grows bigger!','ఎలా పని చేస్తుంది: వెలుతురు సరళ రేఖలో ప్రయాణిస్తుంది. బొమ్మ వెలుతురును ఆపుతుంది, అందుకే తెర మీద నల్లని ఆకారం – నీడ – పడుతుంది. బొమ్మను టార్చ్‌కి దగ్గరగా జరిపితే నీడ పెద్దదవుతుంది!']},
{id:'mrun',ic:'🎢',bg:'#FFF3E0',n:['Cardboard Marble Run','అట్టపెట్టె గోలీల జారుడు దారి'],time:['1 hour','1 గంట'],cost:'₹0',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు'],
 about:['Tape cardboard tubes in a zig-zag on a big board. Drop a marble at the top and watch it race all the way down into a cup!','పెద్ద అట్ట మీద అట్ట గొట్టాలను జిగ్‌జాగ్‌గా అతికించు. పైన గోలీ వదిలితే అది జారుకుంటూ కిందకు వచ్చి కప్పులో పడుతుంది!'],
 mat:[['A big flat piece of cardboard (the side of a box)','పెద్ద చదునైన అట్ట ముక్క (పెట్టె పక్క భాగం)','at home'],['6–8 empty toilet-roll or kitchen-roll tubes','6–8 ఖాళీ టాయిలెట్ రోల్ లేదా కిచెన్ రోల్ గొట్టాలు','at home'],['Strong tape (cello tape or brown tape)','గట్టి టేప్ (సెల్లో టేప్ లేదా బ్రౌన్ టేప్)','at home'],['1 marble – or a ping-pong ball for Ditya','1 గోలీ – దిత్యకు పింగ్-పాంగ్ బంతి','at home'],['1 paper cup (the finish bucket)','1 పేపర్ కప్పు (చివరి బకెట్)','at home'],['Scissors (a grown-up cuts), sketch pens','కత్తెర (పెద్దవాళ్ళు కోస్తారు), స్కెచ్ పెన్నులు','at home']],
 steps:[['Make the chutes','జారుడు గొట్టాలు చేయి','A grown-up cuts half of the tubes in two the long way, so they become open chutes like a slide. Keep 2 tubes whole – they will be tunnels.','పెద్దవాళ్ళు సగం గొట్టాలను పొడవుగా రెండుగా కోస్తారు – అవి జారుడు బల్లల్లా తెరిచిన దారులు అవుతాయి. 2 గొట్టాలను పూర్తిగా ఉంచు – అవి సొరంగాలు.'],
  ['Stand the board','బోర్డ్ నిలబెట్టు','Lean the big cardboard against a wall, or tape it to the side of a box, so it stands up straight and does not wobble.','పెద్ద అట్టను గోడకు ఆనించు, లేదా ఒక పెట్టె పక్కకు టేప్ చేయి – కదలకుండా నిటారుగా నిలబడాలి.'],
  ['First chute','మొదటి జారుడు దారి','Tape the first chute near the top, sloping gently down to one side. Leave the low end open so the marble can drop out.','మొదటి గొట్టాన్ని పైన, ఒక వైపుకు కొంచెం వాలుగా టేప్ చేయి. గోలీ బయటకు పడేలా కింది చివర తెరిచి ఉంచు.'],
  ['Zig-zag down','జిగ్‌జాగ్‌గా కిందకు','Tape the next chute just under the end of the first one, sloping the other way, so the marble drops in and turns. Keep going down the board. Put in a whole tube as a tunnel.','తర్వాతి గొట్టాన్ని మొదటి దాని చివర కిందే, వ్యతిరేక వైపుకు వాలుగా టేప్ చేయి – గోలీ అందులో పడి మలుపు తిరుగుతుంది. బోర్డ్ కిందికి ఇలాగే కొనసాగించు. ఒక పూర్తి గొట్టాన్ని సొరంగంలా పెట్టు.'],
  ['Finish cup','చివరి కప్పు','Tape the paper cup at the bottom, under the last chute, to catch the marble. Write FINISH on it!','చివరి గొట్టం కింద పేపర్ కప్పును టేప్ చేయి – అది గోలీని పట్టుకుంటుంది. దాని మీద FINISH అని రాయి!'],
  ['Test and race','పరీక్షించి పోటీ పెట్టు','Drop the marble at the top. If it jumps out, make that chute less steep or tape on a card wall. Count how many seconds it takes. Can you make it slower with more turns?','పైన గోలీ వదులు. బయటకు దూకితే ఆ గొట్టం వాలు తగ్గించు లేదా అట్ట గోడ అతికించు. ఎన్ని సెకన్లు పడుతుందో లెక్కపెట్టు. ఎక్కువ మలుపులతో నెమ్మదిగా వచ్చేలా చేయగలవా?']],
 pics:(()=>{const ch=[[92,42,222,60],[228,78,98,96],[92,114,222,132]],run=(n,cup,cap)=>HM_S(`<rect x="70" y="14" width="180" height="146" rx="6" fill="#D7B48A" stroke="${BOXD}" stroke-width="2"/>`+ch.slice(0,n).map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#E65100" stroke-width="12" stroke-linecap="round"/><line x1="${a}" y1="${b-2}" x2="${c}" y2="${d-2}" stroke="#FFB74D" stroke-width="6" stroke-linecap="round"/>`).join('')+
   `<circle cx="96" cy="31" r="7" fill="#1E88E5" stroke="#0D47A1" stroke-width="2"/>`+(cup?`<path d="M226 140 L250 140 L246 160 L230 160 Z" fill="#fff" stroke="#546E7A" stroke-width="2"/><path d="M222 62 Q232 66 232 76 M100 98 Q90 104 92 112 M222 134 Q236 134 238 138" fill="none" stroke="#1E88E5" stroke-width="2" stroke-dasharray="3 3"/>`:'')+`<text x="160" y="176" font-size="13" font-weight="700" fill="#5D4037" text-anchor="middle">${cap}</text>`);
  return[HM_E(['🧻','✂️','🛝'],'tube cut the long way = chute'),HM_E(['📦','🧱'],'board stands against a wall'),run(1,0,'first chute slopes gently down'),run(3,0,'zig-zag: each chute under the last one'),run(3,1,'cup at the bottom catches the marble'),HM_E(['⚪','⏱️','🏁'],'drop it, time it, fix it')]})(),
 safe:['A grown-up does all the cutting.','Marbles can choke small children – Ditya uses a ping-pong ball, or plays only with a grown-up watching. Put the marble back in its box after play.','If you use a hot glue gun, only a grown-up holds it.'],
 safe_te:['కోయడం అంతా పెద్దవాళ్ళే చేయాలి.','గోలీలు చిన్న పిల్లల గొంతులో ఇరుక్కోవచ్చు – దిత్య పింగ్-పాంగ్ బంతి వాడాలి, లేదా పెద్దవాళ్ళు చూస్తుండగానే ఆడాలి. ఆట అయ్యాక గోలీని డబ్బాలో పెట్టు.','హాట్ గ్లూ గన్ వాడితే, పెద్దవాళ్ళు మాత్రమే పట్టుకోవాలి.'],
 sci:['How it works: at the top, the marble has stored-up energy because it is high. Gravity pulls it down and that energy turns into speed. Steep chutes make it faster; turns and rubbing (friction) slow it down. Roller coasters work the same way!','ఎలా పని చేస్తుంది: పైన ఉన్నప్పుడు గోలీకి ఎత్తు వల్ల దాచుకున్న శక్తి ఉంటుంది. గురుత్వాకర్షణ దాన్ని కిందకు లాగుతుంది, ఆ శక్తి వేగంగా మారుతుంది. ఏటవాలు గొట్టాలు వేగం పెంచుతాయి; మలుపులు, రాపిడి నెమ్మది చేస్తాయి. రోలర్ కోస్టర్లు కూడా ఇలాగే పని చేస్తాయి!']},
{id:'paddle',ic:'🛶',bg:'#E0F7FA',n:['Rubber-band Paddle Boat','రబ్బర్ బ్యాండ్ తెడ్డు పడవ'],time:['40 minutes','40 నిమిషాలు'],cost:'₹0',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు'],
 about:['A little boat made from a juice carton that paddles itself across a tub of water – the power comes from a twisted rubber band!','జ్యూస్ డబ్బాతో చేసిన చిన్న పడవ – నీళ్ళ టబ్‌లో తనంతట తానే తెడ్డు వేసుకుంటూ వెళ్తుంది. శక్తి మెలిపెట్టిన రబ్బర్ బ్యాండ్ నుంచి వస్తుంది!'],
 mat:[['An empty juice carton or small plastic bottle, washed and closed','ఖాళీ జ్యూస్ డబ్బా లేదా చిన్న ప్లాస్టిక్ బాటిల్ (కడిగి, మూసినది)','at home'],['2 ice-cream sticks or pencils','2 ఐస్‌క్రీమ్ పుల్లలు లేదా పెన్సిళ్ళు','at home'],['1 thick rubber band','1 మందమైన రబ్బర్ బ్యాండ్','at home'],['A plastic lid, or card wrapped in tape (the paddle)','ప్లాస్టిక్ మూత, లేదా టేప్ చుట్టిన అట్ట ముక్క (తెడ్డు)','at home'],['Strong tape','గట్టి టేప్','at home'],['A tub or bucket of water (with a grown-up)','నీళ్ళ టబ్ లేదా బకెట్ (పెద్దవాళ్ళతో)','at home']],
 steps:[['The boat','పడవ','Close the carton tightly and tape over the spout so no water gets in. Lay it flat – this is your boat.','డబ్బాను గట్టిగా మూసి, నీళ్ళు లోపలికి పోకుండా మూతి మీద టేప్ వేయి. దాన్ని పడుకోబెట్టు – ఇదే నీ పడవ.'],
  ['Two arms','రెండు చేతులు','Tape one stick on each side of the boat so they stick out about 6 cm behind the back, like two arms.','పడవ రెండు వైపులా ఒక్కో పుల్లను టేప్ చేయి – అవి వెనక వైపు సుమారు 6 సెం.మీ. బయటకు రెండు చేతుల్లా ఉండాలి.'],
  ['Rubber band','రబ్బర్ బ్యాండ్','Stretch the rubber band across the two stick ends at the back. Tape it so it cannot slip off.','వెనక రెండు పుల్లల చివర్ల మధ్య రబ్బర్ బ్యాండ్ లాగి తొడుగు. జారిపోకుండా టేప్ వేయి.'],
  ['The paddle','తెడ్డు','A grown-up cuts a small square from the plastic lid, a little narrower than the gap between the sticks. Slide it through the middle of the rubber band so the band holds it.','పెద్దవాళ్ళు ప్లాస్టిక్ మూత నుంచి చిన్న చతురస్రం కోస్తారు – పుల్లల మధ్య ఖాళీ కంటే కొంచెం సన్నగా. దాన్ని రబ్బర్ బ్యాండ్ మధ్యలో దూర్చు – బ్యాండ్ దాన్ని పట్టుకుంటుంది.'],
  ['Wind and go!','తిప్పి వదులు!','Turn the paddle round and round 15–20 times to twist the band. Hold it, put the boat on the water and let go! If it goes backwards, wind it the other way.','బ్యాండ్ మెలిపడేలా తెడ్డును 15–20 సార్లు గుండ్రంగా తిప్పు. పట్టుకుని, పడవను నీళ్ళ మీద పెట్టి వదిలేయి! వెనక్కి వెళ్తే వ్యతిరేక దిశలో తిప్పు.']],
 pics:(()=>{const boat=(n,cap)=>HM_S(`<rect x="0" y="0" width="320" height="180" fill="#E1F5FE"/><path d="M10 140 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#81D4FA" stroke-width="3"/><path d="M45 66 L185 66 L185 116 L45 116 L18 91 Z" fill="#fff" stroke="#455A64" stroke-width="3"/><text x="105" y="98" font-size="22" text-anchor="middle">🧃</text>`+
   (n>0?`<rect x="150" y="61" width="120" height="9" rx="3" fill="#E0C08A" stroke="#A1887F"/><rect x="150" y="112" width="120" height="9" rx="3" fill="#E0C08A" stroke="#A1887F"/>`:'')+(n>1?`<line x1="262" y1="64" x2="262" y2="118" stroke="#E53935" stroke-width="4"/>`:'')+(n>2?`<rect x="250" y="74" width="24" height="34" rx="3" fill="#42A5F5" stroke="#1565C0" stroke-width="2"/>`:'')+`<text x="160" y="168" font-size="13" font-weight="700" fill="#455A64" text-anchor="middle">${cap}</text><text x="160" y="30" font-size="12" fill="#455A64" text-anchor="middle">(seen from the top · front ⬅ · back ➡)</text>`);
  return[boat(0,'carton closed, spout taped = the boat'),boat(1,'2 sticks stick out at the back'),boat(2,'rubber band across the stick ends'),boat(3,'paddle held in the middle of the band'),HM_E(['🔄','🛶','💦'],'wind it, let go – it paddles!')]})(),
 safe:['Play with water only when a grown-up is with you – never go alone near a bucket, tank or pond.','A grown-up cuts the plastic lid.','Keep the twisted rubber band away from your eyes and face – it can snap.','Wipe up spilled water so nobody slips.'],
 safe_te:['పెద్దవాళ్ళు దగ్గర ఉన్నప్పుడే నీళ్ళతో ఆడాలి – బకెట్, ట్యాంక్, చెరువు దగ్గరకు ఎప్పుడూ ఒంటరిగా వెళ్ళకూడదు.','ప్లాస్టిక్ మూత పెద్దవాళ్ళు కోయాలి.','మెలిపెట్టిన రబ్బర్ బ్యాండ్‌ను కళ్ళకు, ముఖానికి దూరంగా ఉంచు – అది తెగి తగలవచ్చు.','ఒలికిన నీళ్ళు తుడిచేయి – ఎవరూ జారి పడకూడదు.'],
 sci:['How it works: twisting the rubber band stores energy in it. When you let go, it untwists and spins the paddle. The paddle pushes water backwards, and the water pushes the boat forwards. Old river steamboats had big paddle wheels that worked the same way!','ఎలా పని చేస్తుంది: రబ్బర్ బ్యాండ్‌ను మెలిపెడితే దాంట్లో శక్తి దాగుంటుంది. వదలగానే అది విప్పుకుంటూ తెడ్డును తిప్పుతుంది. తెడ్డు నీటిని వెనక్కి నెడుతుంది, నీళ్ళు పడవను ముందుకు నెడతాయి. పాత నదీ పడవలకు ఇలాగే పని చేసే పెద్ద తెడ్డు చక్రాలు ఉండేవి!']},
{id:'kaleido',ic:'🔮',bg:'#F3E8FF',n:['Kaleidoscope tube','కెలిడోస్కోప్ గొట్టం'],time:['45 minutes','45 నిమిషాలు'],cost:'₹30',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు'],
 about:['A tube with three shiny strips inside. Look through it at the light, turn it, and a few beads become a beautiful flower pattern that keeps changing!','లోపల మూడు మెరిసే పట్టీలు ఉన్న గొట్టం. వెలుతురు వైపు చూస్తూ తిప్పితే, కొన్ని పూసలే అందమైన పువ్వు ఆకారంగా మారుతూ ఉంటాయి!'],
 mat:[['1 empty kitchen-roll tube (or a chips tube)','1 ఖాళీ కిచెన్ రోల్ గొట్టం (లేదా చిప్స్ డబ్బా)','at home'],['Shiny silver card ("mirror board") – NOT a glass mirror','మెరిసే వెండి అట్ట ("మిర్రర్ బోర్డ్") – గాజు అద్దం కాదు','stationery shop ₹20'],['2 circles of clear plastic (from a box lid or packet)','2 పారదర్శక ప్లాస్టిక్ వృత్తాలు (డబ్బా మూత లేదా ప్యాకెట్ నుంచి)','at home'],['A few small beads, sequins or bits of coloured paper','కొన్ని చిన్న పూసలు, మెరుపు ముక్కలు లేదా రంగు కాగితం ముక్కలు','at home / ₹10'],['1 piece of tracing paper or butter paper','1 ట్రేసింగ్ పేపర్ లేదా బటర్ పేపర్ ముక్క','at home'],['Black paper, tape, glue, sketch pens; scissors and a cutter (grown-up only)','నల్ల కాగితం, టేప్, గ్లూ, స్కెచ్ పెన్నులు; కత్తెర, కట్టర్ (పెద్దవాళ్ళు మాత్రమే)','at home']],
 steps:[['Cut 3 shiny strips','3 మెరిసే పట్టీలు కోయి','A grown-up cuts 3 strips of the silver card, all the same size – as long as the tube and about 3 cm wide.','పెద్దవాళ్ళు వెండి అట్టతో 3 పట్టీలు కోస్తారు – అన్నీ ఒకే సైజు, గొట్టం అంత పొడవు, సుమారు 3 సెం.మీ. వెడల్పు.'],
  ['Make a triangle','త్రిభుజం చేయి','Lay the 3 strips side by side, shiny side down, with a tiny gap between them. Tape them together, then fold them into a long triangle with the shiny sides INSIDE. Tape it closed.','3 పట్టీలను మెరిసే వైపు కిందకు పక్కపక్కనే పెట్టు, మధ్యలో చిన్న ఖాళీ ఉంచు. వాటిని టేప్ చేసి, మెరిసే వైపులు లోపలికి ఉండేలా పొడవాటి త్రిభుజంగా మడువు. టేప్‌తో మూసేయి.'],
  ['Into the tube','గొట్టంలోకి','Slide the triangle into the tube. If it wobbles, stuff a little paper round it so it stays still in the middle.','త్రిభుజాన్ని గొట్టంలోకి దూర్చు. కదులుతుంటే, మధ్యలో కదలకుండా ఉండేలా దాని చుట్టూ కొంచెం కాగితం కూరు.'],
  ['The bead box','పూసల పెట్టె','Tape one plastic circle over one end of the tube. Put the beads on it, then make a short ring of card round the edge and tape the second plastic circle on top, so the beads are shut in but can still tumble. Cover the outside with tracing paper.','ఒక ప్లాస్టిక్ వృత్తాన్ని గొట్టం ఒక చివర టేప్ చేయి. దాని మీద పూసలు వేసి, అంచు చుట్టూ చిన్న అట్ట ఉంగరం చేసి, పైన రెండో ప్లాస్టిక్ వృత్తం టేప్ చేయి – పూసలు లోపలే ఉండి దొర్లుతూ ఉండాలి. బయట ట్రేసింగ్ పేపర్ అతికించు.'],
  ['The eye hole','కంటి రంధ్రం','Cover the other end with black paper. A grown-up pokes a small round hole in the middle, the size of a pencil. Decorate the tube!','ఇంకో చివరను నల్ల కాగితంతో మూసేయి. పెద్దవాళ్ళు మధ్యలో పెన్సిల్ అంత చిన్న రంధ్రం చేస్తారు. గొట్టాన్ని అలంకరించు!'],
  ['Look and turn','చూసి తిప్పు','Point the bead end at a bright window or a lamp (never the sun!). Look through the eye hole and slowly turn the tube. Every turn makes a new pattern – no two are the same!','పూసల చివరను వెలుగుతున్న కిటికీ లేదా దీపం వైపు పెట్టు (సూర్యుడి వైపు ఎప్పుడూ కాదు!). కంటి రంధ్రంలోంచి చూస్తూ గొట్టాన్ని నెమ్మదిగా తిప్పు. తిప్పిన ప్రతిసారి కొత్త ఆకారం – ఏ రెండూ ఒకేలా ఉండవు!']],
 pics:(()=>{const L='#5D4037',cap=t=>`<text x="160" y="170" font-size="14" font-weight="700" fill="${L}" text-anchor="middle">${t}</text>`,strip=(x,y)=>`<rect x="${x}" y="${y}" width="230" height="22" rx="3" fill="#CFD8DC" stroke="#78909C" stroke-width="2"/><line x1="${x+10}" y1="${y+6}" x2="${x+80}" y2="${y+6}" stroke="#fff" stroke-width="3"/>`;
  const flower=(()=>{let o='';const cols=['#E53935','#1E88E5','#FDD835','#43A047','#8E24AA','#FB8C00'];for(let i=0;i<6;i++){const a=i*60;o+=`<g transform="rotate(${a} 160 85)"><ellipse cx="160" cy="52" rx="13" ry="26" fill="${cols[i]}" opacity=".85"/><circle cx="160" cy="30" r="6" fill="${cols[(i+2)%6]}"/><polygon points="160,60 170,75 150,75" fill="#fff" opacity=".7"/></g>`}return o+`<circle cx="160" cy="85" r="10" fill="#FFF59D"/>`})();
  return[HM_S(strip(45,30)+strip(45,62)+strip(45,94)+`<text x="160" y="140" font-size="14" fill="${L}" text-anchor="middle">same size · as long as the tube · 3 cm wide</text>`+cap('3 shiny strips')),
   HM_S(`<polygon points="160,30 225,140 95,140" fill="#ECEFF1" stroke="#78909C" stroke-width="6"/><polygon points="160,48 210,132 110,132" fill="#FFFDF6"/><text x="160" y="112" font-size="13" font-weight="700" fill="#78909C" text-anchor="middle">shiny inside</text>`+cap('fold into a triangle (end view)')),
   HM_S(`<rect x="40" y="60" width="240" height="60" rx="30" fill="#D7B48A" stroke="#8D6E63" stroke-width="3"/><polygon points="60,74 270,74 270,106 60,106" fill="#CFD8DC" opacity=".8"/><text x="160" y="96" font-size="13" font-weight="700" fill="#455A64" text-anchor="middle">triangle inside</text>`+cap('slide the triangle into the tube')),
   HM_S(`<rect x="70" y="40" width="90" height="100" rx="8" fill="#E3F2FD" stroke="#64B5F6" stroke-width="3"/><rect x="170" y="40" width="90" height="100" rx="8" fill="#E3F2FD" stroke="#64B5F6" stroke-width="3"/><g font-size="18"><text x="190" y="80">🔴</text><text x="220" y="105">🟡</text><text x="195" y="125">🔵</text><text x="230" y="70">🟢</text></g><text x="115" y="95" font-size="13" font-weight="700" fill="#1565C0" text-anchor="middle">plastic</text>`+cap('beads shut in between 2 plastic circles')),
   HM_S(`<circle cx="160" cy="85" r="55" fill="#212121"/><circle cx="160" cy="85" r="8" fill="#FFF9C4"/><text x="245" y="60" font-size="13" font-weight="700" fill="#5D4037" text-anchor="start">black paper</text>`+cap('small eye hole in the middle')),
   HM_S(`<circle cx="160" cy="85" r="70" fill="#1A237E"/>`+flower+cap('turn it – a new pattern every time!'))]})(),
 safe:['Use shiny card only – never real glass mirrors, they can break and cut.','A grown-up does all cutting and poking.','Never look at the sun through it, or through anything – it can hurt your eyes.','Beads are a choking risk – Ditya makes the bead box with a grown-up, and spare beads go back in their box.'],
 safe_te:['మెరిసే అట్ట మాత్రమే వాడాలి – నిజమైన గాజు అద్దాలు ఎప్పుడూ వద్దు, పగిలి కోసుకుపోతాయి.','కోయడం, రంధ్రాలు చేయడం అన్నీ పెద్దవాళ్ళే చేయాలి.','దీని ద్వారా గానీ, దేని ద్వారా గానీ సూర్యుడిని ఎప్పుడూ చూడవద్దు – కళ్ళకు హాని.','పూసలు గొంతులో ఇరుక్కోవచ్చు – దిత్య పూసల పెట్టెను పెద్దవాళ్ళతో కలిసి చేయాలి, మిగిలిన పూసలు డబ్బాలో పెట్టాలి.'],
 sci:['How it works: light bounces off shiny surfaces – that is called reflection. The three strips bounce the picture of the beads back and forth many times, so you see it copied all the way round, like a flower. A scientist named David Brewster made the first kaleidoscope about 200 years ago. The name means "seeing beautiful shapes"!','ఎలా పని చేస్తుంది: వెలుతురు మెరిసే ఉపరితలాల మీద తగిలి వెనక్కి వస్తుంది – దాన్ని పరావర్తనం అంటారు. మూడు పట్టీలు పూసల బొమ్మను అటూ ఇటూ చాలాసార్లు తిప్పి పంపుతాయి, అందుకే అది చుట్టూ పువ్వులా కాపీ అయి కనిపిస్తుంది. డేవిడ్ బ్రూస్టర్ అనే శాస్త్రవేత్త సుమారు 200 ఏళ్ళ క్రితం మొదటి కెలిడోస్కోప్ తయారు చేశాడు. ఆ పేరుకు అర్థం "అందమైన ఆకారాలు చూడటం"!']},
{id:'launch',ic:'🥄',bg:'#FFF8E1',n:['Ice-cream stick launcher','ఐస్‌క్రీమ్ పుల్లల లాంచర్'],time:['30 minutes','30 నిమిషాలు'],cost:'₹20',level:['Both','ఇద్దరూ'],
 about:['Seven ice-cream sticks and rubber bands make a little launcher that flings paper balls into cups. Then play a target game!','ఏడు ఐస్‌క్రీమ్ పుల్లలు, రబ్బర్ బ్యాండ్లతో కాగితపు బంతులను కప్పుల్లోకి విసిరే చిన్న లాంచర్. తర్వాత గురి ఆట ఆడు!'],
 mat:[['7 ice-cream sticks','7 ఐస్‌క్రీమ్ పుల్లలు','at home / ₹10'],['4–5 rubber bands','4–5 రబ్బర్ బ్యాండ్లు','at home'],['1 plastic bottle cap','1 ప్లాస్టిక్ బాటిల్ మూత','at home'],['Glue or double-sided tape','గ్లూ లేదా డబుల్ సైడ్ టేప్','at home'],['Soft paper balls or cotton balls (the "ammo")','మెత్తని కాగితపు బంతులు లేదా దూది ఉండలు','at home'],['3 paper cups and a pen (targets)','3 పేపర్ కప్పులు, పెన్ (గురులు)','at home']],
 steps:[['The stack','పుల్లల దొంతర','Put 5 sticks in a pile. Wrap a rubber band tightly round each end so the pile is strong and does not slip.','5 పుల్లలను ఒకదాని మీద ఒకటి పెట్టు. దొంతర జారకుండా గట్టిగా ఉండేలా రెండు చివర్లకు రబ్బర్ బ్యాండ్ బిగుతుగా చుట్టు.'],
  ['The arm','చేయి','Put the last 2 sticks together and wrap a rubber band round ONE end only.','మిగిలిన 2 పుల్లలను కలిపి, ఒక్క చివరకు మాత్రమే రబ్బర్ బ్యాండ్ చుట్టు.'],
  ['Join them','కలుపు','Gently open the 2 sticks like a mouth and push the stack in between them, close to the banded end. Wrap a rubber band in a cross shape where they meet, to hold the stack in place.','2 పుల్లలను నోరులా మెల్లగా తెరిచి, దొంతరను వాటి మధ్యలో బ్యాండ్ ఉన్న చివర దగ్గరగా దూర్చు. అవి కలిసే చోట దొంతర కదలకుండా రబ్బర్ బ్యాండ్‌ను ఇంటూ (X) ఆకారంలో చుట్టు.'],
  ['The basket','బుట్ట','Glue the bottle cap on the free end of the top stick, open side up. Let it dry for a few minutes.','పై పుల్ల వదులుగా ఉన్న చివర బాటిల్ మూతను నోరు పైకి ఉండేలా అతికించు. కొన్ని నిమిషాలు ఆరనివ్వు.'],
  ['Launch!','విసురు!','Put a paper ball in the cap. Hold the bottom stick down on the table, press the cap down with one finger and let go. Whoosh!','మూతలో కాగితపు బంతి పెట్టు. కింది పుల్లను టేబుల్ మీద నొక్కి పట్టుకుని, మూతను ఒక వేలితో కిందకు నొక్కి వదిలేయి. ఝుమ్!'],
  ['Target game','గురి ఆట','Stand 3 cups at different distances and write 1, 2 and 3 points on them. Take turns – who scores the most with 5 balls? Try sliding the stack forwards or backwards: does the ball fly further?','3 కప్పులను వేర్వేరు దూరాల్లో పెట్టి వాటి మీద 1, 2, 3 పాయింట్లు రాయి. వంతులు వేసుకోండి – 5 బంతులతో ఎవరు ఎక్కువ స్కోర్ చేస్తారు? దొంతరను ముందుకు, వెనక్కి జరిపి చూడు: బంతి ఇంకా దూరం వెళ్తుందా?']],
 pics:(()=>{const L='#5D4037',cap=t=>`<text x="160" y="170" font-size="14" font-weight="700" fill="${L}" text-anchor="middle">${t}</text>`,stk=(x,y,w,a)=>`<rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="#E0C08A" stroke="#A1887F" stroke-width="1.5" ${a?`transform="rotate(${a} ${x} ${y+5})"`:''}/>`,band=(x,y,h)=>`<rect x="${x}" y="${y}" width="7" height="${h}" rx="2" fill="#E53935"/>`;
  const pile=(x,y)=>[0,1,2,3,4].map(i=>stk(x,y+i*10,110)).join('')+band(x+8,y-3,56)+band(x+95,y-3,56);
  return[HM_S(pile(105,55)+cap('5 sticks, a band round each end')),
   HM_S(stk(60,90,220)+stk(60,80,220)+band(64,74,28)+cap('2 sticks, a band at ONE end')),
   HM_S(stk(60,130,220)+`<rect x="60" y="118" width="220" height="10" rx="5" fill="#E0C08A" stroke="#A1887F" stroke-width="1.5" transform="rotate(-12 60 123)"/>`+band(64,113,28)+`<g>`+[0,1,2,3,4].map(i=>`<rect x="120" y="${82+i*9}" width="18" height="8" rx="2" fill="#D7B48A" stroke="#A1887F"/>`).join('')+`</g><path d="M114 96 l30 26 M114 122 l30 -26" stroke="#E53935" stroke-width="4"/><text x="129" y="74" font-size="12" font-weight="700" fill="${L}" text-anchor="middle">stack</text>`+cap('stack pushed between them, X band')),
   HM_S(stk(60,130,220)+`<rect x="60" y="118" width="220" height="10" rx="5" fill="#E0C08A" stroke="#A1887F" stroke-width="1.5" transform="rotate(-12 60 123)"/>`+`<path d="M246 66 h36 l-4 18 h-28 Z" fill="#1E88E5" stroke="#0D47A1" stroke-width="2"/><text x="264" y="58" font-size="12" font-weight="700" fill="${L}" text-anchor="middle">cap</text>`+cap('bottle cap glued on the top stick')),
   HM_E(['👇','🥄','💨','⚪'],'press the cap down, let go – whoosh!'),
   HM_E(['🥤','🥤','🥤','🏆'],'cups = 1, 2, 3 points')]})(),
 safe:['Launch only soft paper or cotton balls – never stones, marbles or anything hard.','Never aim at people, faces or animals – only at the cups.','Keep fingers out of the way when you let go – the stick snaps up fast.'],
 safe_te:['మెత్తని కాగితపు లేదా దూది ఉండలు మాత్రమే విసరాలి – రాళ్ళు, గోలీలు, గట్టి వస్తువులు ఎప్పుడూ వద్దు.','మనుషులు, ముఖాలు, జంతువుల వైపు ఎప్పుడూ గురి పెట్టవద్దు – కప్పుల వైపు మాత్రమే.','వదిలేటప్పుడు వేళ్ళు అడ్డం ఉంచకు – పుల్ల వేగంగా పైకి లేస్తుంది.'],
 sci:['How it works: the launcher is a lever – a stick that turns round a point called the fulcrum (here, the stack). When you press the arm down it bends and stores energy, like a spring. Let go and that energy turns into movement, flinging the ball. Moving the stack changes how far it flies!','ఎలా పని చేస్తుంది: లాంచర్ ఒక మీట (లీవర్) – ఒక బిందువు చుట్టూ తిరిగే పుల్ల, ఆ బిందువును ఆధారం (ఫల్క్రమ్) అంటారు (ఇక్కడ దొంతరే ఆధారం). చేయిని కిందకు నొక్కితే అది వంగి స్ప్రింగ్ లాగా శక్తిని దాచుకుంటుంది. వదలగానే ఆ శక్తి కదలికగా మారి బంతిని విసురుతుంది. దొంతరను జరిపితే బంతి వెళ్ళే దూరం మారుతుంది!']}];


function hmDone(id){try{return localStorage.getItem('ydHM_'+CHILD.id+'_'+id)==='1'}catch(e){return false}}
function openHomeMade(){if(CHILD&&RESTING[CHILD.id])return showRest();++NAVSEQ;Voice.stop();hgStop();setNav({v:'hm',id:CHILD.id});const L=LLANG==='te'?1:0;
 render(`<b style="font-size:22px">🧰 ${hgT('Home made experiments','ఇంట్లో తయారీలు')}</b>`+lLangSeg('openHomeMade()')+`<div class="muted" style="margin:4px 0 8px">${hgT('Build real things at home with a grown-up. Tick the materials, follow the pictures, get a ⭐!','పెద్దవాళ్ళతో కలిసి ఇంట్లో నిజమైనవి తయారు చేయి. సామాన్లు టిక్ చేయి, బొమ్మలు చూసి చేయి, ⭐ పొందు!')}</div>`+
 HM_ITEMS.map(it=>`<button class="card" style="width:100%;text-align:left;display:flex;gap:12px;align-items:center;background:${it.bg};margin-bottom:10px;border:0" onclick="openHomeMadeItem('${it.id}')"><span style="font-size:40px">${it.ic}</span><span style="flex:1"><b style="font-size:18px">${esc(it.n[L])}</b><span class="muted" style="display:block;font-size:13px">⏱ ${esc(it.time[L])} · ${esc(it.cost)} · ${esc(it.level[L])}</span></span><span style="font-size:26px">${hmDone(it.id)?'⭐':'›'}</span></button>`).join(''),true)}
function hmTick(id,i){const k='ydHMm_'+id;let s={};try{s=JSON.parse(localStorage.getItem(k)||'{}')}catch(e){}s[i]=!s[i];try{localStorage.setItem(k,JSON.stringify(s))}catch(e){}QUIET=true;openHomeMadeItem(id);QUIET=false}
function openHomeMadeItem(id){++NAVSEQ;Voice.stop();setNav({v:'hmItem',id:CHILD.id,it:id});const it=HM_ITEMS.find(x=>x.id===id)||HM_ITEMS[0],L=LLANG==='te'?1:0;let tk={};try{tk=JSON.parse(localStorage.getItem('ydHMm_'+id)||'{}')}catch(e){}
 const say=t=>`<button class="ghost" style="padding:4px 10px" onclick="Voice.stop();sayFree(${esc(JSON.stringify(t))},LLANG)">▶</button>`,have=it.mat.filter((m,i)=>tk[i]).length;
 render(`<div style="font-size:48px;text-align:center">${it.ic}</div><b style="font-size:22px;display:block;text-align:center">${esc(it.n[L])}</b>`+lLangSeg(`openHomeMadeItem('${id}')`)+
 `<div class="card" style="background:${it.bg}">${esc(it.about[L])} ${say(it.about[L])}<div class="muted" style="margin-top:6px;font-size:14px">⏱ ${esc(it.time[L])} · 💰 ${esc(it.cost)} · 👦👧 ${esc(it.level[L])}</div></div>
 <div class="card" style="margin-top:10px"><b>🧰 ${hgT('Materials','సామాన్లు')} (${have}/${it.mat.length})</b>`+it.mat.map((m,i)=>`<label style="display:flex;flex-direction:row;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px dashed #E6EAF2;font-size:16px;color:#1F2A44"><input type="checkbox" ${tk[i]?'checked':''} onchange="hmTick('${id}',${i})" style="width:22px;min-width:22px;height:22px;margin:2px 0 0;flex:none;display:inline-block"><span style="flex:1">${esc(m[L])}<span class="muted" style="display:block;font-size:12px">${esc(m[2])}</span></span></label>`).join('')+`</div>
 <div class="card" style="margin-top:10px;background:#FFF1F1"><b>⚠️ ${hgT('Safety first','ముందు జాగ్రత్త')}</b><ul style="margin:6px 0 0;padding-left:20px;line-height:1.5">${(L?it.safe_te:it.safe).map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`+
 it.steps.map((s,i)=>`<div class="card" style="margin-top:10px"><b style="font-size:18px">${hgT('Step','దశ')} ${i+1}: ${esc(s[L])}</b>${it.pics[i]||''}<div style="font-size:16px;line-height:1.55">${esc(s[2+L])} ${say(s[2+L])}</div></div>`).join('')+
 `<div class="card" style="margin-top:10px;background:#EEF3FF"><b>🔬 ${hgT('The science','దీని వెనక సైన్స్')}</b><div style="margin-top:4px;line-height:1.5">${esc(it.sci[L])} ${say(it.sci[L])}</div></div>
 <div class="card" style="margin-top:10px;text-align:center"><b>${hgT('Did it work?','పని చేసిందా?')}</b><div class="row" style="justify-content:center;gap:10px;margin-top:8px"><button class="primary" onclick="hmFinish('${id}',1)">✅ ${hgT('Yes! It works','అవును! పని చేసింది')}</button><button onclick="hmFinish('${id}',0)">🔧 ${hgT('Not yet','ఇంకా లేదు')}</button></div>${hmDone(id)?`<div style="margin-top:8px;font-size:20px">⭐ ${hgT('You made this!','నువ్వు తయారు చేశావు!')}</div>`:''}</div>`,true)}
function hmFinish(id,ok){if(ok){try{localStorage.setItem('ydHM_'+CHILD.id+'_'+id,'1')}catch(e){}hgBeep(880,.15);hgBeep(1320,.25);sayFree(hgT('Super! You built it yourself. You get a star!','సూపర్! నువ్వే తయారు చేశావు. నీకు ఒక స్టార్!'),LLANG);openHomeMadeItem(id)}
 else{sayFree(hgT('No problem. Check every join is tight, the battery is the right way round, and try again.','పర్వాలేదు. ప్రతి జాయింట్ గట్టిగా ఉందో, బ్యాటరీ సరైన వైపు ఉందో చూసి మళ్ళీ ప్రయత్నించు.'),LLANG);toast(hgT('Check every join, the battery direction, and try again 🔧','ప్రతి జాయింట్, బ్యాటరీ దిశ చూసి మళ్ళీ ప్రయత్నించు 🔧'))}}
