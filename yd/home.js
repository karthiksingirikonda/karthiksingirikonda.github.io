/* ---------- 🏠 Home Games (projector / screen + camera) and 🛠️ Home made experiments ----------
   Home Games: the camera watches the play area; when a child jumps on / touches a target, it pops.
   Targets never move once they appear (so the camera never mistakes the projected picture for a child).
   Works with a projector (laptop by HDMI, or phone cast), on a TV / laptop screen, or by tapping (no camera).
   Home made: step-by-step build guides with materials, pictures, safety and a ⭐ when done. All free, no server.
   Split (Tue 8/12/26): this file is the small core the phone loads at start – menus, settings, camera, projector set-up and the
   Home made list. Each game's code is in home/g_<game>.js (plus the shared engine home/hg.js) and each Home made project's
   full guide is in home/p_<id>.js; they load only when opened (hgLoad). To add a game: new home/g_<id>.js + its id in HG_OWN +
   its tile in openHomeGames + its branches in home/hg.js. To add a Home made project: new home/p_<id>.js (hmReg({...full item...}))
   + its short line (id, ic, bg, n, time, cost, level) in HM_ITEMS below. */
const hgT=(en,te)=>(typeof LLANG!=='undefined'&&LLANG==='te'&&te)?te:en;
let HG=null;

/* ===== Home Games menu ===== */
function openHomeGames(){if(CHILD&&RESTING[CHILD.id])return showRest();++NAVSEQ;Voice.stop();hgStop();setNav({v:'hg',id:CHILD.id});
 const k=CHILD.id==='ditya',best=g=>{try{return +localStorage.getItem('ydHGbest_'+CHILD.id+'_'+g)||0}catch(e){return 0}};
 const cal=hgCal(),mode=hgMode();
 const T=(bg,ic,label,g,sub)=>`<button class="kt" style="background:${bg};min-width:0;overflow-wrap:anywhere;text-align:center" onclick="hgStart('${g}')"><span>${ic}</span>${label}<small style="font-size:12px;font-weight:700;opacity:.7">${best(g)?'⭐ '+hgT('Best','బెస్ట్')+' '+best(g):sub}</small></button>`;
 render(`<b style="font-size:22px">🏠 ${hgT('Home Games','ఇంటి ఆటలు')}</b>`+lLangSeg('openHomeGames()')+
 `<div class="muted" style="margin:4px 0 6px">${hgT('Jump on the pictures on the floor or wall to pop them!','నేల మీద లేదా గోడ మీద బొమ్మల మీద దూకి వాటిని పగలగొట్టు!')}</div>
 <div class="kgrid" style="grid-template-columns:repeat(3,minmax(0,1fr))">`+T('#E0F2FE','🫧',hgT('Bubble Pop','బుడగలు'),'bubbles',hgT('Pop them all','అన్నీ పగలగొట్టు'))+T('#E9F7E2','🦖',hgT('Dino Catch','డైనో పట్టు'),'dino',hgT('Catch the dinos','డైనోలను పట్టు'))+T('#FFF3E0','🎯',hgT('Jump on the answer','జవాబు మీద దూకు'),'answer',k?hgT('Colours & numbers','రంగులు, అంకెలు'):hgT('Maths & more','లెక్కలు'))
 +T('#F3EEFF','🐸',hgT('Floor Hopscotch','తొక్కుడు బిళ్ళ'),'hop',k?hgT('Letters in order','అక్షరాలు వరుసగా'):hgT('Tables in order','ఎక్కాలు వరుసగా'))+T('#FDEBF3','🎹',hgT('Floor Piano','నేల పియానో'),'piano',hgT('Copy the tune','పాట అనుకరించు'))+T('#E0F7FA','🐟',hgT('Pond Fish Catch','చేపలు పట్టు'),'fish',hgT('Catch when they stop','ఆగినప్పుడు పట్టు'))
 +T('#E9F7E2','⚽',hgT('Wall Goal Kick','గోల్ కిక్'),'goal',hgT('Kick a soft ball','మెత్తని బంతి తన్ను'))+T('#FFF6D6','🔨',hgT('Maths Whack-a-Mole','ఎలుకను కొట్టు'),'mole',k?hgT('Find the number','అంకె వెతుకు'):hgT('Stomp the answer','జవాబు తొక్కు'))
 +T('#FDEBF3','🎈',hgT('Balloon Shapes','బెలూన్ ఆకారాలు'),'shapes',k?hgT('Find the shape','ఆకారం వెతుకు'):hgT('Sides & corners','భుజాలు, మూలలు'))+T('#EDE7F6','🌟',hgT('Star Catcher','నక్షత్రాలు పట్టు'),'stars',k?hgT('Catch the number','అంకె పట్టు'):hgT('Times tables','ఎక్కాలు'))+T('#E0F7FA','🪨',hgT('Spelling Stones','స్పెల్లింగ్ రాళ్ళు'),'spell',k?hgT('Hop the letters','అక్షరాలు దూకు'):hgT('Spell the picture','బొమ్మ పేరు స్పెల్ చేయి'))
 +T('#E8EAF6','🃏',hgT('Memory Match','జతలు వెతుకు'),'match',k?hgT('Find the same pictures','ఒకే బొమ్మలు వెతుకు'):hgT('Sum and answer pairs','లెక్క, జవాబు జతలు'))+T('#E9F7E2','🚦',hgT('Traffic Light','ట్రాఫిక్ లైట్'),'traffic',k?hgT('Go on green, freeze on red','ఆకుపచ్చకు దూకు, ఎరుపుకు ఆగు'):hgT('Number rules + freeze','సంఖ్యల నియమం + ఆగు'))
 +T('#FFF3E0','🧩',hgT('Odd One Out','ఏది వేరు?'),'odd',k?hgT('Find the different one','వేరుగా ఉన్నది వెతుకు'):hgT('Rules & facts','నియమాలు, విషయాలు'))+T('#E0F7FA','🔁',hgT('What Comes Next?','తర్వాత ఏది?'),'next',k?hgT('Picture patterns','బొమ్మల వరుస'):hgT('Number patterns','సంఖ్యల వరుస'))
 +T('#FFF6D6','🕐',hgT('Clock Time','గడియారం సమయం'),'clock',k?hgT("What o'clock is it?",'ఎన్ని గంటలు?'):hgT('Read the clock','గడియారం చదువు'))+T('#E9F7E2','🪙',hgT('Rupee Shop','రూపాయి కొట్టు'),'money',k?hgT('Count the coins','నాణేలు లెక్కపెట్టు'):hgT('Shop & change','కొనుగోలు, చిల్లర'))
 +T('#FDEBF3','🔤',hgT('Telugu Letters','తెలుగు అక్షరాలు'),'tel',k?hgT('Find the first letter','మొదటి అక్షరం వెతుకు'):hgT('First letter & order','మొదటి అక్షరం, వరుస'))+T('#FFF3E0','🍕',hgT('Pizza Fractions','పిజ్జా భిన్నాలు'),'pizza',k?hgT('Count the slices','ముక్కలు లెక్కపెట్టు'):hgT('Name & compare','పేరు చెప్పు, పోల్చు'))
 +T('#E9F7E2','🤸',hgT('Move & Think','కదులు, ఆలోచించు'),'move',k?hgT('Move like the animal','జంతువులా కదులు'):hgT('True or false jump','నిజమా తప్పా దూకు'))+T('#E0F2FE','🗺️',hgT('Map Walk','మ్యాప్ నడక'),'map',k?hgT('Up, down, left, right','పైకి, కిందికి, ఎడమ, కుడి'):hgT('Compass directions','దిక్కులు'))
 +T('#FFF3E0','🥁',hgT('Drum Beats','డప్పు దరువులు'),'beat',k?hgT('Count the beats','దరువులు లెక్కపెట్టు'):hgT('Match the rhythm','లయ జత చేయి'))+T('#E8EAF6','🔄',hgT('Find the Opposite','వ్యతిరేక పదం'),'opp',k?hgT('Picture opposites','బొమ్మల వ్యతిరేకాలు'):hgT('Watch for look-alikes!','ఒకేలాంటి పదాలతో జాగ్రత్త!'))
 +T('#FFF6D6','🧱',hgT('Build the Number','సంఖ్య కట్టు'),'build',k?hgT('Count the things','వస్తువులు లెక్కపెట్టు'):hgT('Hundreds, tens, ones','వందలు, పదులు, ఒకట్లు'))+T('#E0F7FA','⚖️',hgT('Heavier or Longer?','ఏది బరువు? ఏది పొడవు?'),'cmp',k?hgT('Look and compare','చూసి పోల్చు'):hgT('kg, g, m, cm…','kg, g, m, cm…'))
 +T('#FDEBF3','📅',hgT('Days & Months','రోజులు, నెలలు'),'cal',k?hgT('Days of the week','వారంలో రోజులు'):hgT('Months & counting days','నెలలు, రోజుల లెక్క'))+T('#E0F2FE','🔍',hgT('Spot the Difference','తేడా కనిపెట్టు'),'spot',k?hgT('What changed?','ఏది మారింది?'):hgT('Look-alike swaps!','ఒకేలాంటివి – జాగ్రత్త!'))
 +T('#EDE7F6','🔊',hgT('Sound-alike Words','ఒకేలా వినిపించే పదాలు'),'sound',k?hgT('Picture rhymes','బొమ్మల ప్రాస'):hgT('Pick the right word','సరైన పదం ఎంచుకో'))+T('#E9F7E2','🗑️',hgT('Sort the Rubbish','చెత్త వేరు చేయి'),'bin',k?hgT('Wet or dry?','తడి లేదా పొడి?'):hgT('Wet, dry or danger?','తడి, పొడి, ప్రమాదం?'))
 +T('#FFF3E0','🔧',hgT('Right Tool','సరైన పనిముట్టు'),'tool',k?hgT('What do we use?','దేనితో చేస్తాం?'):hgT('Measure & fix – look-alikes!','కొలిచేవి, బాగుచేసేవి – జాగ్రత్త!'))+T('#E8EAF6','🪜',hgT('Steps in Order','వరుస క్రమం'),'order',k?hgT('Fill the missing picture','తప్పిన బొమ్మ వెతుకు'):hgT('Find the missing step','తప్పిన అడుగు వెతుకు'))
 +T('#FFF6D6','🧳',hgT('Pack the Bag','బ్యాగ్ సర్దు'),'pack',k?hgT('What do we take?','ఏం తీసుకెళ్దాం?'):hgT('Think about the place!','ఆ చోటు గురించి ఆలోచించు!'))+T('#E0F2FE','🕵️',hgT('Number Detective','సంఖ్య డిటెక్టివ్'),'clue',k?hgT('Find the secret number','రహస్య సంఖ్య వెతుకు'):hgT('Check every clue!','ప్రతి క్లూ చూడు!'))
 +T('#F1F8E9','🏗️',hgT('Block Towers','బ్లాకుల గోపురాలు'),'blocks',k?hgT('Count the blocks','బ్లాకులు లెక్కపెట్టు'):hgT('Count the hidden ones too!','దాగినవీ లెక్కపెట్టు!'))+T('#EDE7F6','🪞',hgT('Mirror Magic','అద్దం మ్యాజిక్'),'mirror',k?hgT('Finish the picture','బొమ్మ పూర్తి చేయి'):hgT('Flip it in your head!','మనసులో తిప్పి చూడు!'))
 +T('#ECEFF1','⚙️',hgT('Gear Spin','తిరిగే చక్రాలు'),'gear',k?hgT('Which way will it turn?','ఎటు తిరుగుతుంది?'):hgT('Chains, belts & jams!','గొలుసులు, బెల్టులు, ఇరుకులు!'))+T('#E3F2FD','🛗',hgT('Lift Ride','లిఫ్ట్ ప్రయాణం'),'lift',k?hgT('Up and down the floors','అంతస్తులు పైకి, కిందికి'):hgT("Don't forget G!",'G ని మర్చిపోకు!'))
 +T('#F3E5F5','🛍️',hgT('Lucky Bag','అదృష్ట సంచి'),'bag',k?hgT('Which colour will come?','ఏ రంగు వస్తుంది?'):hgT('Certain, likely or impossible?','ఖచ్చితమా, అవకాశమా, అసాధ్యమా?'))+T('#E8F5E9','🛤️',hgT('Train Tracks','రైలు పట్టాలు'),'rail',k?hgT('Follow the arrows','బాణాలతో వెళ్ళు'):hgT('Switches that flip!','మారిపోయే స్విచ్‌లు!'))
 +T('#FFF3E0','⭕',hgT('Sorting Rings','వలయాల్లో సర్దు'),'ring',k?hgT('Colour ring, shape ring','రంగు వలయం, ఆకారం వలయం'):hgT('Both, one or neither?','రెండూ, ఒకటా, ఏదీ కాదా?'))+T('#FFF8E1','🥢',hgT('Stick Puzzles','పుల్లల పజిల్స్'),'stick',k?hgT('Numbers made of sticks','పుల్లలతో అంకెలు'):hgT('Move just one stick!','ఒక్క పుల్లే కదుపు!'))
 +T('#FBE9E7','🔺',hgT('Number Pyramid','సంఖ్యల పిరమిడ్'),'pyr',k?hgT('Two bricks make the top','రెండు ఇటుకలు కలిస్తే పైది'):hgT('Find the missing brick!','తప్పిన ఇటుక కనిపెట్టు!'))+T('#E3F2FD','📄',hgT('Fold & Punch','మడిచి, రంధ్రం చేయి'),'fold',k?hgT('Open it – how many holes?','తెరిస్తే ఎన్ని రంధ్రాలు?'):hgT('Holes on the fold – careful!','మడత మీద రంధ్రాలు – జాగ్రత్త!'))
 +T('#FCE4EC','🍬',hgT('Fair Share','సమానంగా పంచు'),'share',k?hgT('The same on every plate','అన్ని ప్లేట్లలో సమానం'):hgT('What about the left-overs?','మిగిలినవాటి సంగతి?'))+T('#E0F2F1','🚶',hgT('Line Up','వరుసలో నిలబడు'),'line',k?hgT('Who is first in the line?','వరుసలో మొదట ఎవరు?'):hgT('Front, back and in between','ముందు, వెనక, మధ్యలో'))
 +T('#FFF8E1','🚌',hgT('Bus Ride','బస్సు ప్రయాణం'),'bus',k?hgT('Who gets on, who gets off?','ఎవరు ఎక్కారు, ఎవరు దిగారు?'):hgT('Stops, seats and going back','స్టాపులు, సీట్లు, వెనక్కి లెక్క'))+T('#FFEBEE','🍎',hgT('Fruit Sums','పండ్ల లెక్కలు'),'fsum',k?hgT('How much is each fruit?','ఒక్కో పండు ఎంత?'):hgT('Crack the fruit code!','పండ్ల కోడ్ విప్పు!'))+`</div>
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
/* top line fits above every board (phone 390×844 too): on a narrow screen the question gets its own full-width row under score + time, then the font shrinks until the bar ends above 12.5% of the screen. No sideways scroll, no overlap. */
function hgFitQ(){const el=document.getElementById('hgQ'),st=HG&&HG.st;if(!el||!st)return;const bar=el.parentNode,H=st.clientHeight,narrow=st.clientWidth<640;
 el.style.order=narrow?'3':'';el.style.flexBasis=narrow?'100%':'';el.style.marginTop=narrow?'2px':'';bar.style.fontSize=narrow?'18px':'22px';bar.style.padding=narrow?'8px 12px':'10px 16px';
 let fs=narrow?24:26;el.style.fontSize=fs+'px';const lim=Math.max(48,H*.125);while(fs>12&&bar.getBoundingClientRect().bottom-st.getBoundingClientRect().top>lim){fs--;el.style.fontSize=fs+'px'}}
/* the "why" after a right answer: shown in its own box under the board (bottom of the screen, clear of the ✕), the answer pads are cleared first, font shrinks to fit */
function hgWhyShow(t){const b=document.getElementById('hgWhy');if(!b||!HG)return;b.textContent='✅ '+t;b.style.display='block';const H=HG.st.clientHeight,lim=H*.25-12;let fs=22;b.style.fontSize=fs+'px';while(fs>12&&b.offsetHeight>lim){fs--;b.style.fontSize=fs+'px'}}
function hgWhyHide(){const b=document.getElementById('hgWhy');if(b)b.style.display='none'}
let HGAC=null;function hgBeep(f,d,type){try{HGAC=HGAC||new (window.AudioContext||window.webkitAudioContext)();const o=HGAC.createOscillator(),g=HGAC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.25,HGAC.currentTime);g.gain.exponentialRampToValueAtTime(.001,HGAC.currentTime+(d||.15));o.connect(g).connect(HGAC.destination);o.start();o.stop(HGAC.currentTime+(d||.15))}catch(e){}}

/* ===== on-demand loader: each file loads once (promise cache); "Loading…" only after 300 ms; offline + not cached → message + Retry ===== */
const HGF={},HGOK={};let HGRETRY=null;
function hgFile(f){if(HGF[f])return HGF[f];return HGF[f]=new Promise((ok,no)=>{const s=document.createElement('script');s.src='home/'+f+'.js?v='+encodeURIComponent(typeof APPVER!=='undefined'?APPVER:'');s.async=false;
 s.onload=()=>{HGOK[f]=1;ok()};s.onerror=()=>{delete HGF[f];s.remove();no(new Error('load '+f))};document.head.appendChild(s)})}
function hgLoad(fs,seq,retry){let shown=false;const tm=setTimeout(()=>{if(seq===NAVSEQ){shown=true;render(`<div class="card" style="text-align:center;padding:26px;margin-top:20px"><div style="font-size:40px">⏳</div><b style="font-size:20px">${hgT('Loading…','తెరుస్తోంది…')}</b></div>`,true)}},300);
 return Promise.all(fs.map(hgFile)).then(()=>{clearTimeout(tm);return true},()=>{clearTimeout(tm);if(seq===NAVSEQ){HGRETRY=retry;render(`<div class="card" style="text-align:center;padding:26px;margin-top:20px"><div style="font-size:40px">📶</div><b style="font-size:20px">${hgT('Could not open – no internet','తెరవలేకపోయాం – ఇంటర్నెట్ లేదు')}</b><div class="muted" style="margin:6px 0 14px">${hgT('Connect to the internet and try again.','ఇంటర్నెట్ కలిపి మళ్ళీ ప్రయత్నించు.')}</div><button class="primary" onclick="HGRETRY&&HGRETRY()">↻ ${hgT('Retry','మళ్ళీ ప్రయత్నించు')}</button></div>`,true)}return false})}
const HG_OWN=['hop','piano','mole','shapes','stars','spell','match','traffic','odd','next','clock','money','tel','pizza','move','map','beat','opp','build','cmp','cal','spot','sound','bin','tool','order','pack','clue','blocks','mirror','gear','lift','bag','rail','ring','stick','pyr','fold','share','line','bus','fsum'];   // games with their own file (bubbles, dino, answer, fish, goal live in hg.js)
function hgStart(game){const fs=['hg'].concat(HG_OWN.indexOf(game)>=0?['g_'+game]:[]);if(fs.every(f=>HGOK[f]))return hgStartRun(game);
 hgStop();++NAVSEQ;Voice.stop();setNav({v:'hgPlay',id:CHILD.id,g:game});const seq=NAVSEQ;
 return hgLoad(fs,seq,()=>hgStart(game)).then(ok=>{if(ok&&seq===NAVSEQ)return hgStartRun(game)})}

/* ===== 🛠️ Home made experiments ===== */
const HM_S=(body)=>`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:420px;display:block;margin:6px auto;background:#FFFDF6;border-radius:14px;border:2px solid #F0E6CC">${body}</svg>`;
const HM_E=(arr,cap)=>HM_S(arr.map((e,i)=>`<text x="${(i+.5)*320/arr.length}" y="${cap?95:105}" font-size="${arr.length>3?52:64}" text-anchor="middle">${e}</text>`).join('')+(cap?`<text x="160" y="160" font-size="16" font-weight="700" text-anchor="middle" fill="#5D4037">${cap}</text>`:''));
const BOX='#C69C6D',BOXD='#8D6E63';
/* the short list for the menu; the full guide (materials, safety, steps, pictures, science) is in home/p_<id>.js and is merged in by hmReg */
const HM_ITEMS=[
{id:'car',ic:'🏎️',bg:'#FFE4E6',n:['Racing car game','రేసింగ్ కార్ ఆట'],time:['2 hours (2 days is fine)','2 గంటలు (2 రోజులు చేసినా సరే)'],cost:'₹150–250',level:['Yuvaan builds · Ditya decorates','యువాన్ తయారు చేస్తాడు · దిత్య అలంకరిస్తుంది']},
{id:'proj',ic:'📽️',bg:'#E0F2FE',n:['Shoebox phone projector','షూబాక్స్ ఫోన్ ప్రొజెక్టర్'],time:['45 minutes','45 నిమిషాలు'],cost:'₹100–150',level:['Both · grown-up helps','ఇద్దరూ · పెద్దవాళ్ళ సహాయంతో']},
{id:'balloon',ic:'🎈',bg:'#FEF3C7',n:['Balloon-powered car','బెలూన్ కారు'],time:['40 minutes','40 నిమిషాలు'],cost:'₹20',level:['Both','ఇద్దరూ']},
{id:'torch',ic:'🔦',bg:'#E9F7E2',n:['Make your own torch','నీ సొంత టార్చ్'],time:['30 minutes','30 నిమిషాలు'],cost:'₹60',level:['Yuvaan · Ditya with help','యువాన్ · దిత్య సహాయంతో']},
{id:'basket',ic:'🏀',bg:'#FFEDD5',n:['Cardboard Basketball Arcade','అట్టపెట్టె బాస్కెట్‌బాల్'],time:['1 hour','1 గంట'],cost:'₹30',level:['Both','ఇద్దరూ']},
{id:'arm',ic:'🦾',bg:'#EDE7F6',n:['Syringe Robot Arm','సిరంజి రోబో చేయి'],time:['2 hours','2 గంటలు'],cost:'₹80',level:['Yuvaan · grown-up helps','యువాన్ · పెద్దవాళ్ళ సహాయంతో']},
{id:'maze',ic:'🌀',bg:'#E0F2FE',n:['Marble Maze Box','గోలీల చిక్కుదారి'],time:['1 hour','1 గంట'],cost:'₹20',level:['Both','ఇద్దరూ']},
{id:'hover',ic:'🛸',bg:'#F1F8E9',n:['CD Hovercraft','CD హోవర్‌క్రాఫ్ట్'],time:['30 minutes','30 నిమిషాలు'],cost:'₹10',level:['Both','ఇద్దరూ']},
{id:'shadow',ic:'🎭',bg:'#FCE4EC',n:['Shadow Puppet Theatre','నీడ బొమ్మలాట'],time:['1 hour','1 గంట'],cost:'₹0',level:['Both','ఇద్దరూ']},
{id:'mrun',ic:'🎢',bg:'#FFF3E0',n:['Cardboard Marble Run','అట్టపెట్టె గోలీల జారుడు దారి'],time:['1 hour','1 గంట'],cost:'₹0',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు']},
{id:'paddle',ic:'🛶',bg:'#E0F7FA',n:['Rubber-band Paddle Boat','రబ్బర్ బ్యాండ్ తెడ్డు పడవ'],time:['40 minutes','40 నిమిషాలు'],cost:'₹0',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు']},
{id:'kaleido',ic:'🔮',bg:'#F3E8FF',n:['Kaleidoscope tube','కెలిడోస్కోప్ గొట్టం'],time:['45 minutes','45 నిమిషాలు'],cost:'₹30',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు']},
{id:'launch',ic:'🥄',bg:'#FFF8E1',n:['Ice-cream stick launcher','ఐస్‌క్రీమ్ పుల్లల లాంచర్'],time:['30 minutes','30 నిమిషాలు'],cost:'₹20',level:['Both','ఇద్దరూ']},
{id:'feeder',ic:'🐦',bg:'#E8F5E9',n:['Bottle Bird Feeder','సీసా పక్షి దాణా పెట్టె'],time:['40 minutes','40 నిమిషాలు'],cost:'₹0',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు']},
{id:'windcup',ic:'🌬️',bg:'#E3F2FD',n:['Paper-cup Wind Meter','పేపర్ కప్పుల గాలి మీటర్'],time:['45 minutes','45 నిమిషాలు'],cost:'₹10',level:['Both · grown-up pins','ఇద్దరూ · పెద్దవాళ్ళు పిన్ గుచ్చుతారు']},
{id:'solar',ic:'☀️',bg:'#FFF8E1',n:['Pizza-box Solar Oven','పిజ్జా బాక్స్ సూర్య ఓవెన్'],time:['45 minutes + 30 minutes in the sun','45 నిమిషాలు + ఎండలో 30 నిమిషాలు'],cost:'₹40',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు']},
{id:'pinball',ic:'🕹️',bg:'#EDE7F6',n:['Cardboard Pinball','అట్టపెట్టె పిన్‌బాల్'],time:['1 hour 30 minutes','1 గంట 30 నిమిషాలు'],cost:'₹20',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు']},
{id:'buzz',ic:'🐝',bg:'#FFFDE7',n:['Buzz-wire Steady Hand Game','బజ్ వైర్ – నిలకడ చేతి ఆట'],time:['1 hour','1 గంట'],cost:'₹60',level:['Yuvaan · grown-up bends the wire','యువాన్ · పెద్దవాళ్ళు వైర్ వంచుతారు']},
{id:'boomer',ic:'🪃',bg:'#E8F5E9',n:['Card Boomerang','అట్ట బూమరాంగ్'],time:['20 minutes','20 నిమిషాలు'],cost:'₹0',level:['Both','ఇద్దరూ']},
{id:'peri',ic:'🔭',bg:'#E1F5FE',n:['Carton Periscope','అట్టపెట్టె పెరిస్కోప్'],time:['1 hour','1 గంట'],cost:'₹60',level:['Both · grown-up cuts','ఇద్దరూ · పెద్దవాళ్ళు కోస్తారు']},
{id:'reel',ic:'🧵',bg:'#FFF3E0',n:['Thread-reel Crawler','దారం రీల్ పాకే బొమ్మ'],time:['30 minutes','30 నిమిషాలు'],cost:'₹10',level:['Both · grown-up snaps the toothpick','ఇద్దరూ · పెద్దవాళ్ళు టూత్‌పిక్ విరుస్తారు']},
{id:'maraca',ic:'🎶',bg:'#FCE4EC',n:['Cardboard Maraca shaker','అట్ట మరాకా గిలక'],time:['30 minutes','30 నిమిషాలు'],cost:'₹0',level:['Both · Ditya pours, Yuvaan seals','ఇద్దరూ · దిత్య పోస్తుంది, యువాన్ మూస్తాడు']},
{id:'tower',ic:'🗼',bg:'#E3F2FD',n:['Newspaper Tower Challenge','వార్తాపత్రిక టవర్ సవాలు'],time:['45 minutes','45 నిమిషాలు'],cost:'₹0',level:['Both · team game with a grown-up','ఇద్దరూ · పెద్దవాళ్ళతో టీమ్ ఆట']},
{id:'scale',ic:'⚖️',bg:'#FFF8E1',n:['Coat-hanger Balance Scale','కోట్ హ్యాంగర్ త్రాసు'],time:['30 minutes','30 నిమిషాలు'],cost:'₹0',level:['Both · grown-up pokes the holes','ఇద్దరూ · పెద్దవాళ్ళు రంధ్రాలు చేస్తారు']},
{id:'pbox',ic:'🔐',bg:'#EDE7F6',n:['Secret-lock Puzzle Box','రహస్య తాళం పజిల్ పెట్టె'],time:['1 hour','1 గంట'],cost:'₹0',level:['Both · grown-up cuts and pokes','ఇద్దరూ · పెద్దవాళ్ళు కోసి, రంధ్రం చేస్తారు']},
{id:'lantern',ic:'🏮',bg:'#FFEBEE',n:['Paper Lantern with a battery light','బ్యాటరీ లైట్‌తో కాగితం లాంతరు'],time:['30 minutes','30 నిమిషాలు'],cost:'₹30',level:['Both · Ditya colours, Yuvaan cuts','ఇద్దరూ · దిత్య రంగులు, యువాన్ కత్తిరిస్తాడు']},
{id:'seedbm',ic:'🌱',bg:'#E8F5E9',n:['Seed-paper Bookmark that grows','మొలకెత్తే విత్తనాల కాగితం బుక్‌మార్క్'],time:['1 hour + 2 days to dry','1 గంట + ఆరడానికి 2 రోజులు'],cost:'₹0',level:['Both · grown-up runs the mixer','ఇద్దరూ · మిక్సీ పెద్దవాళ్ళు వేస్తారు']},
{id:'sockt',ic:'🧦',bg:'#E3F2FD',n:['Sock Ball & Target Game','సాక్స్ బంతి, గురి ఆట'],time:['30 minutes','30 నిమిషాలు'],cost:'₹0',level:['Both · grown-up cuts the holes','ఇద్దరూ · రంధ్రాలు పెద్దవాళ్ళు కత్తిరిస్తారు']},
{id:'stamp',ic:'🥔',bg:'#FFF3E0',n:['Potato Stamp Prints','బంగాళదుంప స్టాంప్ బొమ్మలు'],time:['40 minutes','40 నిమిషాలు'],cost:'₹0–20',level:['Both · grown-up cuts the potato','ఇద్దరూ · బంగాళదుంప పెద్దవాళ్ళు కోస్తారు']},
{id:'spincard',ic:'🎞️',bg:'#FFF8E1',n:['Magic Spinning Picture Card','మ్యాజిక్ తిరిగే బొమ్మల అట్ట'],time:['30 minutes','30 నిమిషాలు'],cost:'₹0',level:['Both · grown-up pokes the holes','ఇద్దరూ · రంధ్రాలు పెద్దవాళ్ళు చేస్తారు']},
{id:'bughotel',ic:'🐞',bg:'#F1F8E9',n:['Bottle Bug Hotel','సీసా కీటకాల హోటల్'],time:['45 minutes','45 నిమిషాలు'],cost:'₹0',level:['Both · grown-up cuts the bottle','ఇద్దరూ · సీసాను పెద్దవాళ్ళు కోస్తారు']},
{id:'popup',ic:'💌',bg:'#FCE4EC',n:['Pop-up Greeting Card','పాప్-అప్ శుభాకాంక్షల కార్డు'],time:['40 minutes','40 నిమిషాలు'],cost:'₹0',level:['Both · grown-up cuts the slits for Ditya','ఇద్దరూ · దిత్యకు గాట్లు పెద్దవాళ్ళు కోస్తారు']},
{id:'terra',ic:'🪴',bg:'#E8F5E9',n:['Jar Garden that waters itself','తనకు తానే నీళ్ళు పోసుకునే డబ్బా తోట'],time:['45 minutes','45 నిమిషాలు'],cost:'₹0–30',level:['Both · grown-up helps choose the plants','ఇద్దరూ · మొక్కలు పెద్దవాళ్ళతో కలిసి ఎంచుకోవాలి']},
{id:'coinsort',ic:'🪙',bg:'#FFF8E1',n:['Cardboard Coin Sorter','అట్టపెట్టె నాణేల వేరుచేసే యంత్రం'],time:['1 hour','1 గంట'],cost:'₹0',level:['Both · grown-up cuts the holes','ఇద్దరూ · రంధ్రాలు పెద్దవాళ్ళు కోస్తారు']},
{id:'pendart',ic:'🎨',bg:'#F3E5F5',n:['Swinging Cup Muggu Art','ఊగే కప్పు ముగ్గు బొమ్మ'],time:['45 minutes','45 నిమిషాలు'],cost:'₹0–20',level:['Both · grown-up pokes the holes','ఇద్దరూ · రంధ్రాలు పెద్దవాళ్ళు గుచ్చుతారు']},
{id:'hand',ic:'🖐️',bg:'#FFEBEE',n:['Cardboard Hand with String Tendons','దారం స్నాయువుల అట్ట చేయి'],time:['45 minutes','45 నిమిషాలు'],cost:'₹0',level:['Both · grown-up cuts the card and straws','ఇద్దరూ · అట్ట, స్ట్రాలు పెద్దవాళ్ళు కత్తిరిస్తారు']},
{id:'crank',ic:'🐦',bg:'#E0F7FA',n:['Crank Toy with Bobbing Birds','తిప్పితే ఎగిరే పక్షుల క్రాంక్ బొమ్మ'],time:['1 hour 30 minutes','1 గంట 30 నిమిషాలు'],cost:'₹0',level:['Yuvaan builds · Ditya draws the birds · grown-up pokes the holes','యువాన్ తయారు చేస్తాడు · దిత్య పక్షులు గీస్తుంది · రంధ్రాలు పెద్దవాళ్ళు చేస్తారు']},
{id:'wscrew',ic:'💧',bg:'#E1F5FE',n:['Bottle Water Lifter – a turning screw','సీసా నీటి స్క్రూ – తిప్పితే నీళ్ళు పైకి'],time:['45 minutes','45 నిమిషాలు'],cost:'₹20–40',level:['Both · grown-up cuts the tube','ఇద్దరూ · ట్యూబ్ పెద్దవాళ్ళు కత్తిరిస్తారు']},
{id:'jjack',ic:'🤸',bg:'#FCE4EC',n:['Pull-string Jumping Puppet','దారం లాగితే ఎగిరే బొమ్మ'],time:['45 minutes','45 నిమిషాలు'],cost:'₹0–10',level:['Both · Ditya draws · grown-up pokes the holes','ఇద్దరూ · దిత్య బొమ్మ గీస్తుంది · రంధ్రాలు పెద్దవాళ్ళు చేస్తారు']},
{id:'sandt',ic:'⏳',bg:'#FBE9E7',n:['Bottle Sand Timer','సీసాల ఇసుక గడియారం'],time:['40 minutes (+ 1 day for the bottles to dry)','40 నిమిషాలు (+ సీసాలు ఆరడానికి 1 రోజు)'],cost:'₹0',level:['Both · Ditya pours · grown-up pokes the hole','ఇద్దరూ · దిత్య పోస్తుంది · రంధ్రం పెద్దవాళ్ళు చేస్తారు']},
{id:'castle',ic:'🏰',bg:'#E8EAF6',n:['Cardboard Castle with a Lifting Drawbridge','పైకి లేచే వంతెనతో అట్టపెట్టె కోట'],time:['1 hour 15 minutes','1 గంట 15 నిమిషాలు'],cost:'₹0',level:['Both · Ditya decorates · grown-up cuts and pokes the holes','ఇద్దరూ · దిత్య అలంకరిస్తుంది · కోయడం, రంధ్రాలు పెద్దవాళ్ళు']},
{id:'ropeway',ic:'🚡',bg:'#E0F2F1',n:['Toy Ropeway – a cable car on a string','దారం మీద బొమ్మ రోప్‌వే'],time:['40 minutes','40 నిమిషాలు'],cost:'₹0',level:['Both · Ditya decorates the cabin · grown-up ties the rope','ఇద్దరూ · దిత్య క్యాబిన్ అలంకరిస్తుంది · తాడు పెద్దవాళ్ళు కడతారు']},
{id:'gwheel',ic:'🎡',bg:'#FFF3E0',n:['Paper-plate Giant Wheel','పేపర్ ప్లేట్ రంగుల రాట్నం'],time:['1 hour 15 minutes','1 గంట 15 నిమిషాలు'],cost:'₹0–30',level:['Both · Ditya colours and hangs the seats · grown-up pokes the holes','ఇద్దరూ · దిత్య రంగులు వేసి సీట్లు వేలాడదీస్తుంది · రంధ్రాలు పెద్దవాళ్ళు చేస్తారు']},
{id:'tangram',ic:'🔷',bg:'#E8EAF6',n:['Paper Tangram – 7 pieces, many pictures','కాగితం టాన్‌గ్రామ్ – 7 ముక్కలు, ఎన్నో బొమ్మలు'],time:['40 minutes','40 నిమిషాలు'],cost:'₹0',level:['Both · Yuvaan folds · Ditya colours and builds · grown-up cuts','ఇద్దరూ · యువాన్ మడుస్తాడు · దిత్య రంగులు వేసి బొమ్మలు కడుతుంది · పెద్దవాళ్ళు కత్తిరిస్తారు']},
{id:'bowl',ic:'🎳',bg:'#E1F5FE',n:['Bottle Bowling Alley','సీసాల బౌలింగ్ ఆట'],time:['30 minutes','30 నిమిషాలు'],cost:'₹0',level:['Both · Ditya numbers the bottles · grown-up fills the water','ఇద్దరూ · దిత్య సీసాలకు నంబర్లు వేస్తుంది · నీళ్ళు పెద్దవాళ్ళు నింపుతారు']},
{id:'solids',ic:'📐',bg:'#E8F5E9',n:['Straw Shapes – cube, pyramid and prism','స్ట్రా ఆకారాలు – ఘనం, పిరమిడ్, పట్టకం'],time:['45 minutes','45 నిమిషాలు'],cost:'₹0–20',level:['Both · Ditya rolls the dough balls · grown-up cuts the straws','ఇద్దరూ · దిత్య పిండి ఉండలు చేస్తుంది · స్ట్రాలు పెద్దవాళ్ళు కత్తిరిస్తారు']},
{id:'loom',ic:'🧶',bg:'#FFF3E0',n:['Cardboard Loom – weave a little mat','అట్ట మగ్గం – చిన్న చాప నేయి'],time:['1 hour','1 గంట'],cost:'₹0–30',level:['Both · Ditya weaves wide stripes · grown-up cuts the notches','ఇద్దరూ · దిత్య వెడల్పాటి చారలు నేస్తుంది · గాట్లు పెద్దవాళ్ళు కోస్తారు']}
];
function hmReg(o){const it=HM_ITEMS.find(x=>x.id===o.id);if(it)Object.assign(it,o);else HM_ITEMS.push(o)}
function hmDone(id){try{return localStorage.getItem('ydHM_'+CHILD.id+'_'+id)==='1'}catch(e){return false}}
function openHomeMade(){if(CHILD&&RESTING[CHILD.id])return showRest();++NAVSEQ;Voice.stop();hgStop();setNav({v:'hm',id:CHILD.id});const L=LLANG==='te'?1:0;
 render(`<b style="font-size:22px">🧰 ${hgT('Home made experiments','ఇంట్లో తయారీలు')}</b>`+lLangSeg('openHomeMade()')+`<div class="muted" style="margin:4px 0 8px">${hgT('Build real things at home with a grown-up. Tick the materials, follow the pictures, get a ⭐!','పెద్దవాళ్ళతో కలిసి ఇంట్లో నిజమైనవి తయారు చేయి. సామాన్లు టిక్ చేయి, బొమ్మలు చూసి చేయి, ⭐ పొందు!')}</div>`+
 HM_ITEMS.map(it=>`<button class="card" style="width:100%;text-align:left;display:flex;gap:12px;align-items:center;background:${it.bg};margin-bottom:10px;border:0" onclick="openHomeMadeItem('${it.id}')"><span style="font-size:40px">${it.ic}</span><span style="flex:1"><b style="font-size:18px">${esc(it.n[L])}</b><span class="muted" style="display:block;font-size:13px">⏱ ${esc(it.time[L])} · ${esc(it.cost)} · ${esc(it.level[L])}</span></span><span style="font-size:26px">${hmDone(it.id)?'⭐':'›'}</span></button>`).join(''),true)}
function hmTick(id,i){const k='ydHMm_'+id;let s={};try{s=JSON.parse(localStorage.getItem(k)||'{}')}catch(e){}s[i]=!s[i];try{localStorage.setItem(k,JSON.stringify(s))}catch(e){}QUIET=true;openHomeMadeItem(id);QUIET=false}
function openHomeMadeItem(id){const it0=HM_ITEMS.find(x=>x.id===id)||HM_ITEMS[0];if(!it0.steps){++NAVSEQ;Voice.stop();setNav({v:'hmItem',id:CHILD.id,it:id});const seq=NAVSEQ;return hgLoad(['p_'+it0.id],seq,()=>openHomeMadeItem(id)).then(ok=>{if(ok&&seq===NAVSEQ)openHomeMadeItem(id)})}
 ++NAVSEQ;Voice.stop();setNav({v:'hmItem',id:CHILD.id,it:id});const it=HM_ITEMS.find(x=>x.id===id)||HM_ITEMS[0],L=LLANG==='te'?1:0;let tk={};try{tk=JSON.parse(localStorage.getItem('ydHMm_'+id)||'{}')}catch(e){}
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
/* reload fix: the app's start-up can try to reopen a Home Games / Home made screen before this file has loaded (blank page).
   If that happened, open the screen now. */
(()=>{try{const a=document.getElementById('app'),n=getNav()||{};if(!a||a.innerHTML.trim()||typeof CHILD==='undefined'||!CHILD||CHILD.id!==n.id)return;
 if(n.v==='hg'||n.v==='hgPlay')openHomeGames();else if(n.v==='hm')openHomeMade();else if(n.v==='hmItem')openHomeMadeItem(n.it)}catch(e){}})();
