/* 🏠 Home Games engine – loaded by home.js (hgLoad) the first time any Home Game is opened.
   Start, countdown, targets, hits, camera motion, drawing loop and the end screen; each game's own questions and drawings are in home/g_<game>.js. */
/* ===== the games =====
   bubbles · dino · answer (v190) + hop · piano · fish · goal · mole (v202) + shapes · stars · spell + match · traffic + odd · next + clock · money + tel · pizza + move · map + beat · opp + build · cmp + cal · spot + sound · bin + tool · order + pack · clue + blocks · mirror + gear · lift + bag · rail + ring · stick + pyr · fold + share · line + bus · fsum + dice · path + graph · hide + ruler · turn + jug · area + legs · saw + net · age + cook · beam + who · bulb + cmap · race + rtow · dom + chart · stone + cups · pile + cut · pass + pen · xo + jam · lad + bal · flip + mach · swap + combo · shad + est · olay.
   Every target stands still while it can be hit (camera never mistakes the projected picture for a child). */
const HG_COL=['#E53935','#1E88E5','#43A047','#FDD835','#FB8C00','#8E24AA','#EC407A','#00ACC1'];
const HG_CN={'#E53935':['red','ఎరుపు'],'#1E88E5':['blue','నీలం'],'#43A047':['green','ఆకుపచ్చ'],'#FDD835':['yellow','పసుపు'],'#FB8C00':['orange','నారింజ'],'#8E24AA':['purple','ఊదా'],'#EC407A':['pink','గులాబీ'],'#00ACC1':['sky blue','ఆకాశ నీలం']};
const HG_BG={est:'#2A2416',olay:'#16233A',combo:'#1F2236',shad:'#2A2A1C',mach:'#16233A',swap:'#2A1C2C',bal:'#1D2430',flip:'#141A2A',jam:'#1A2228',lad:'#1B2620',pen:'#1C2433',xo:'#1E2A24',cut:'#2A2118',pass:'#14282A',cups:'#13283A',pile:'#2A2330',chart:'#1A2238',stone:'#1F2620',rtow:'#1E2233',dom:'#1F2B26',cmap:'#1A2630',race:'#1B2A1F',who:'#1C2A22',bulb:'#151A2E',cook:'#2A2116',beam:'#0F1724',net:'#1E2633',age:'#2A1A26',legs:'#2B2416',saw:'#16263A',jug:'#12283A',area:'#1B2E1B',ruler:'#1E2A30',turn:'#22203A',graph:'#14263A',hide:'#2A2414',dice:'#1B2236',path:'#1E2B1E',bus:'#1A2433',fsum:'#2A1A1E',share:'#2B1F2E',line:'#1C2B2A',pyr:'#2A1D17',fold:'#1A2A3A',ring:'#1E2236',stick:'#1F2A24',bag:'#2A1E33',rail:'#1E2A1A',gear:'#262A33',lift:'#1B2B3A',blocks:'#232B1A',mirror:'#1A2242',pack:'#2B2A14',clue:'#14233A',tool:'#1E2B33',order:'#26213A',sound:'#2A1B3D',bin:'#16301C',cal:'#3A1C1C',spot:'#1C2E3A',build:'#2A2138',cmp:'#14302B',beat:'#2A1530',opp:'#14283F',move:'#123B2A',map:'#173418',tel:'#2B1A33',pizza:'#3A1F12',clock:'#1B2A41',money:'#203A1E',odd:'#2A1B3D',next:'#0F2B3A',match:'#16213E',traffic:'#1B1F24',dino:'#0B2A12',fish:'#06324A',goal:'#0D3B16',mole:'#2E1B0E',piano:'#111',hop:'#1A1A2E',shapes:'#13204A',stars:'#070B24',spell:'#0B3B4A'};
const HG_QG=['shapes','stars','spell','match','traffic','odd','next','clock','money','tel','pizza','move','map','beat','opp','build','cmp','cal','spot','sound','bin','tool','order','pack','clue','blocks','mirror','gear','lift','bag','rail','ring','stick','pyr','fold','share','line','bus','fsum','dice','path','graph','hide','ruler','turn','jug','area','legs','saw','net','age','cook','beam','who','bulb','cmap','race','rtow','dom','chart','stone','cups','pile','cut','pass','pen','xo','jam','lad','bal','flip','mach','swap','combo','shad','est','olay'];   // question games added later: one hit per camera frame, pause between questions
const HG_SAY={bubbles:['Pop the bubbles!','బుడగలను పగలగొట్టు!'],dino:['Catch the dinos!','డైనోలను పట్టు!'],fish:['Catch the fish when they stop!','చేపలు ఆగినప్పుడు పట్టు!'],goal:['Kick the ball at the targets!','బంతిని గుర్తుల మీదకు తన్ను!']};
const hgPick=(a,n)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)};
const HG_NOTES=[262,294,330,349,392,440,494,523],HG_NN=['Sa','Ri','Ga','Ma','Pa','Dha','Ni','Sa'];
async function hgStartRun(game){hgStop();const kid=CHILD.id==='ditya';++NAVSEQ;Voice.stop();setNav({v:'hgPlay',id:CHILD.id,g:game});
 const st=hgStage('#000'),cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';st.appendChild(cv);
 const bar=document.createElement('div');bar.style.cssText='position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;padding:10px 16px;color:#fff;font:800 22px system-ui;pointer-events:none;z-index:2';
 bar.style.flexWrap='wrap';bar.innerHTML=`<span id="hgScore">⭐ 0</span><span id="hgQ" style="flex:1;min-width:0;text-align:center;font-size:26px;line-height:1.2;overflow-wrap:anywhere"></span><span id="hgTime"></span>`;st.appendChild(bar);
 const why=document.createElement('div');why.id='hgWhy';why.style.cssText='position:absolute;left:12px;right:80px;bottom:12px;display:none;padding:10px 14px;border-radius:16px;background:#000000b3;border:2px solid #FFD54F;color:#FFF8E1;font:800 22px system-ui,"Noto Sans Telugu";line-height:1.3;text-align:center;overflow-wrap:anywhere;pointer-events:none;z-index:2';st.appendChild(why);
 new MutationObserver(hgFitQ).observe(bar.querySelector('#hgQ'),{childList:true,characterData:true,subtree:true});
 const x=document.createElement('button');x.textContent='✕';x.style.cssText='position:absolute;right:12px;bottom:12px;z-index:3;width:56px;height:56px;border-radius:50%;border:0;background:#fff3;color:#fff;font-size:26px';x.onclick=()=>{hgStop();openHomeGames()};st.appendChild(x);
 HG={game,kid,st,cv,ctx:cv.getContext('2d'),items:[],fx:[],score:0,miss:0,t0:0,dur:game==='piano'?120000:kid?60000:90000,mode:hgMode(),H:(hgCal()||{}).H||null,sens:hgSens(),q:null,last:0};
 window.addEventListener('keydown',hgKey);
 const fit=()=>{if(!HG)return;cv.width=st.clientWidth*devicePixelRatio;cv.height=st.clientHeight*devicePixelRatio;hgFitQ()};fit();HG.fit=fit;window.addEventListener('resize',fit);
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
 else if(g==='odd')hgOddQ();else if(g==='next')hgNextQ();
 else if(g==='clock')hgClockQ();else if(g==='money')hgMoneyQ();
 else if(g==='tel')hgTelQ();else if(g==='pizza')hgPizzaQ();
 else if(g==='move')hgMoveQ();else if(g==='map')hgMapQ();
 else if(g==='beat')hgBeatQ();else if(g==='opp')hgOppQ();
 else if(g==='build')hgBuildQ();else if(g==='cmp')hgCmpQ();
 else if(g==='cal')hgCalQ();else if(g==='spot')hgSpotQ();else if(g==='sound')hgSoundQ();else if(g==='bin')hgBinQ();
 else if(g==='tool')hgToolQ();else if(g==='order')hgOrderQ();
 else if(g==='pack')hgPackQ();else if(g==='clue')hgClueQ();
 else if(g==='blocks')hgBlkQ();else if(g==='mirror')hgMirQ();
 else if(g==='gear')hgGearQ();else if(g==='lift')hgLiftQ();
 else if(g==='bag')hgBagQ();else if(g==='rail')hgRailQ();
 else if(g==='ring')hgRingQ();else if(g==='stick')hgStickQ();
 else if(g==='pyr')hgPyrQ();else if(g==='fold')hgFoldQ();
 else if(g==='share')hgShareQ();else if(g==='line')hgLineQ();
 else if(g==='bus')hgBusQ();else if(g==='fsum')hgFsumQ();
 else if(g==='dice')hgDiceQ();else if(g==='path')hgPathQ();
 else if(g==='graph')hgGraphQ();else if(g==='hide')hgHideQ();
 else if(g==='ruler')hgRulerQ();else if(g==='turn')hgTurnQ();
 else if(g==='jug')hgJugQ();else if(g==='area')hgAreaQ();
 else if(g==='legs')hgLegsQ();else if(g==='saw')hgSawQ();
 else if(g==='net')hgNetQ();else if(g==='age')hgAgeQ();
 else if(g==='cook')hgCookQ();else if(g==='beam')hgBeamQ();
 else if(g==='who')hgWhoQ();else if(g==='bulb')hgBulbQ();
 else if(g==='cmap')hgCmapQ();else if(g==='race')hgRaceQ();
 else if(g==='rtow')hgRtowQ();else if(g==='dom')hgDomQ();
 else if(g==='chart')hgChartQ();else if(g==='stone')hgStoneQ();
 else if(g==='cups')hgCupsQ();else if(g==='pile')hgPileQ();
 else if(g==='cut')hgCutQ();else if(g==='pass')hgPassQ();
 else if(g==='pen')hgPenQ();else if(g==='xo')hgXoQ();
 else if(g==='jam')hgJamQ();else if(g==='lad')hgLadQ();
 else if(g==='bal')hgBalQ();else if(g==='flip')hgFlipQ();
 else if(g==='mach')hgMachQ();else if(g==='swap')hgSwapQ();
 else if(g==='combo')hgComboQ();else if(g==='shad')hgShadQ();
 else if(g==='est')hgEstQ();else if(g==='olay')hgOlayQ();
 else sayFree(hgT(HG_SAY[g][0],HG_SAY[g][1]),LLANG);
 HG.raf=requestAnimationFrame(hgLoop)}
function hgR(){return (HG.kid?0.11:0.085)*(HG.game==='goal'?1.2:1)}
function hgRad(it){return it.r||hgR()}
function hgFree(top){for(let t=0;t<40;t++){const x=.12+Math.random()*.76,y=top?.16+Math.random()*.42:.18+Math.random()*.7;if(hgOffX(x,y)&&HG.items.every(i=>Math.hypot(i.x-x,(i.y-y)*.6)>hgR()*2.4))return[x,y]}return null}
/* a round target never sits under the ✕ button (bottom-right 56px + 12px margin + a gap) */
function hgOffX(x,y){const st=HG.st,W=st.clientWidth,H=st.clientHeight,r=hgR()*Math.min(W,H);return x*W+r<W-80||y*H+r<H-80}
/* region of a target in screen share (half width, half height) */
function hgBox(it){const W=HG.cv.width,H=HG.cv.height;if(it.w)return[it.w/2,it.h/2];const rp=hgRad(it)*Math.min(W,H);return[rp/W,rp/H]}
function hgSpawn(now){const g=HG.game,kid=HG.kid;if(['answer','hop','piano','spell','match','odd','next','clock','money','tel','pizza','move','map','beat','opp','build','cmp','cal','spot','sound','bin','tool','order','pack','clue','blocks','mirror','gear','lift','bag','rail','ring','stick','pyr','fold','share','line','bus','fsum','dice','path','graph','hide','ruler','turn','jug','area','legs','saw','net','age','cook','beam','who','bulb','cmap','race','rtow','dom','chart','stone','cups','pile','cut','pass','pen','xo','jam','lad','bal','flip','mach','swap','combo','shad','est','olay'].indexOf(g)>=0)return;if(g==='traffic')return hgTrafficSpawn(now);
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
/* helpers shared by several games */
const hgRnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function hgUnused(list,key){HG.used=HG.used||{};let u=HG.used[key]||[];if(u.length>=list.length-1)u=[];const pool=list.map((x,i)=>i).filter(i=>u.indexOf(i)<0),i=pool[Math.floor(Math.random()*pool.length)];u.push(i);HG.used[key]=u;return list[i]}
function hgWrapText(c,t,mw){const ws=t.split(' '),L=[];let cur='';for(const w of ws){const s=cur?cur+' '+w:w;if(c.measureText(s).width>mw&&cur){L.push(cur);cur=w}else cur=s}if(cur)L.push(cur);return L}
const hgFitF=(c,t,fs,mw,wt)=>{const F=`${wt||900} ${Math.round(fs)}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`;c.font=F;const w=c.measureText(t).width;if(w>mw)c.font=`${wt||900} ${Math.floor(fs*mw/w)}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`};
/* answer pads for word answers (tool · order): 3 across at the bottom on a wide screen / projector; on a narrow upright phone they stack full-width
   so long words stay big – the pads end left of the ✕ (bottom-right) and under the board. list: [{l,ans}] */
function hgPads(list,kid,ci){const now=performance.now(),st=HG.st,nar=st.clientWidth<640&&st.clientWidth<st.clientHeight,n=list.length;
 return list.map((o,i)=>Object.assign(nar?{x:.41,y:.705+i*.1,w:.72,h:.085}:{x:.05+(i+.5)*.9/n,y:.82,w:.9/n-.03,h:kid?.15:.13},{c:HG_COL[(i+ci)%8],l:o.l,born:now,life:1e9,ans:o.ans}))}
/* text in up to `max` lines around (x, cy): the font shrinks until it fits in that many lines; left=1 → left-aligned at x */
function hgLines(c,t,x,cy,mw,fs,max,left){let L;fs=Math.round(fs);do{c.font=`800 ${fs}px system-ui,"Noto Sans Telugu","Noto Color Emoji"`;L=hgWrapText(c,t,mw);fs--}while((L.length>max||L.some(l=>c.measureText(l).width>mw))&&fs>9);
 const lh=(fs+1)*1.2;L.slice(0,max).forEach((l,i,a)=>c.fillText(l,x,cy+(i-(a.length-1)/2)*lh))}
function hgPickHit(it,now){const q=HG.q,g=HG.game;if(!q||q.wait)return;
 if(String(it.ans)===String(q.right)){q.wait=1;q.done=1;HG.items=HG.items.filter(i=>i!==it);HG.fx.push({x:it.x,y:it.y,t:now,c:it.c,good:true});HG.score+=HG.kid?2:3;hgBeep(880,.15);hgBeep(1320,.2);
  HG.items=[];const el=document.getElementById('hgQ');if(el)el.textContent='✅ '+hgT('Right!','సరైనది!');hgWhyShow(q.why);sayFree(q.why,LLANG);const nx=window[{odd:'hgOddQ',next:'hgNextQ',clock:'hgClockQ',money:'hgMoneyQ',tel:'hgTelQ',pizza:'hgPizzaQ',move:'hgMoveQ',map:'hgMapQ',beat:'hgBeatQ',opp:'hgOppQ',build:'hgBuildQ',cmp:'hgCmpQ',cal:'hgCalQ',spot:'hgSpotQ',sound:'hgSoundQ',bin:'hgBinQ',tool:'hgToolQ',order:'hgOrderQ',pack:'hgPackQ',clue:'hgClueQ',blocks:'hgBlkQ',mirror:'hgMirQ',gear:'hgGearQ',lift:'hgLiftQ',bag:'hgBagQ',rail:'hgRailQ',ring:'hgRingQ',stick:'hgStickQ',pyr:'hgPyrQ',fold:'hgFoldQ',share:'hgShareQ',line:'hgLineQ',bus:'hgBusQ',fsum:'hgFsumQ',dice:'hgDiceQ',path:'hgPathQ',graph:'hgGraphQ',hide:'hgHideQ',ruler:'hgRulerQ',turn:'hgTurnQ',jug:'hgJugQ',area:'hgAreaQ',legs:'hgLegsQ',saw:'hgSawQ',net:'hgNetQ',age:'hgAgeQ',cook:'hgCookQ',beam:'hgBeamQ',who:'hgWhoQ',bulb:'hgBulbQ',cmap:'hgCmapQ',race:'hgRaceQ',rtow:'hgRtowQ',dom:'hgDomQ',chart:'hgChartQ',stone:'hgStoneQ',cups:'hgCupsQ',pile:'hgPileQ',cut:'hgCutQ',pass:'hgPassQ',pen:'hgPenQ',xo:'hgXoQ',jam:'hgJamQ',lad:'hgLadQ',bal:'hgBalQ',flip:'hgFlipQ',mach:'hgMachQ',swap:'hgSwapQ',combo:'hgComboQ',shad:'hgShadQ',est:'hgEstQ',olay:'hgOlayQ'}[g]||'hgNextQ'];HG.tm=setTimeout(()=>{hgWhyHide();nx()},g==='move'?(HG.kid?4500:3800):HG.kid?2000:2800)}
 else{hgBeep(180,.3,'square');it.shake=now;it.born=now;HG.fx.push({x:it.x,y:it.y,t:now,good:false});if(!HG.kid)HG.score=Math.max(0,HG.score-1);if(g==='beat'){q.listen=1;HG.tm=setTimeout(()=>hgBeatPlay(q),700)}}}
function hgHit(it,now){const g=HG.game;if(HG_QG.indexOf(g)>=0&&HG.q&&HG.q.wait)return;
 if(g==='piano'){if(HG.q.listen||(it.hitAt&&now-it.hitAt<450))return;it.hitAt=now;it.glow=now;hgBeep(HG_NOTES[it.n],.45,'triangle');const q=HG.q;
  if(it.n===q.tune[q.pos]){q.pos++;if(q.pos>=q.tune.length){HG.score+=q.len;q.len=Math.min(8,q.len+1);sayFree(hgT('Well played!','బాగా వాయించావు!'),LLANG);q.listen=true;HG.tm=setTimeout(hgPianoTune,1300)}}
  else{hgBeep(150,.3,'square');q.len=Math.max(HG.kid?2:3,q.len-1);q.listen=true;sayFree(hgT('Listen again','మళ్ళీ విను'),LLANG);HG.tm=setTimeout(hgPianoTune,1300)}return}
 if(g==='match')return hgMatchHit(it,now);if(g==='traffic')return hgTrafficHit(it,now);if(g==='beat'&&HG.q&&HG.q.listen)return;if(g==='odd'||g==='next'||g==='clock'||g==='money'||g==='tel'||g==='pizza'||g==='move'||g==='map'||g==='beat'||g==='opp'||g==='build'||g==='cmp'||g==='cal'||g==='spot'||g==='sound'||g==='bin'||g==='tool'||g==='order'||g==='pack'||g==='clue'||g==='blocks'||g==='mirror'||g==='gear'||g==='lift'||g==='bag'||g==='rail'||g==='ring'||g==='stick'||g==='pyr'||g==='fold'||g==='share'||g==='line'||g==='bus'||g==='fsum'||g==='dice'||g==='path'||g==='graph'||g==='hide'||g==='ruler'||g==='turn'||g==='jug'||g==='area'||g==='legs'||g==='saw'||g==='net'||g==='age'||g==='cook'||g==='beam'||g==='who'||g==='bulb'||g==='cmap'||g==='race'||g==='rtow'||g==='dom'||g==='chart'||g==='stone'||g==='cups'||g==='pile'||g==='cut'||g==='pass'||g==='pen'||g==='xo'||g==='jam'||g==='lad'||g==='bal'||g==='flip'||g==='mach'||g==='swap'||g==='combo'||g==='shad'||g==='est'||g==='olay')return hgPickHit(it,now);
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
 if(g==='traffic')hgTrafficTick(now);hgSpawn(now);if(['answer','hop','piano','spell','match','odd','next','clock','money','tel','pizza','move','map','beat','opp','build','cmp','cal','spot','sound','bin','tool','order','pack','clue','blocks','mirror','gear','lift','bag','rail','ring','stick','pyr','fold','share','line','bus','fsum','dice','path','graph','hide','ruler','turn','jug','area','legs','saw','net','age','cook','beam','who','bulb','cmap','race','rtow','dom','chart','stone','cups','pile','cut','pass','pen','xo','jam','lad','bal','flip','mach','swap','combo','shad','est','olay'].indexOf(g)<0)HG.items=HG.items.filter(it=>{if(now-it.born>it.life-(it.swim||0)){if(!it.bad&&g!=='mole')HG.miss++;return false}return true});
 if(HG.mode==='cam'&&now-(HG.lm||0)>66){HG.lm=now;try{hgMotion(now)}catch(e){}}
 const c=HG.ctx,W=HG.cv.width,H=HG.cv.height,M=Math.min(W,H),r0=hgR()*M;c.fillStyle=HG_BG[g]||'#000';c.fillRect(0,0,W,H);
 if(g==='goal'){c.strokeStyle='#ffffff55';c.lineWidth=M*.006;c.strokeRect(W*.06,H*.1,W*.88,H*.56);for(let i=1;i<12;i++){c.beginPath();c.moveTo(W*(.06+i*.88/12),H*.1);c.lineTo(W*(.06+i*.88/12),H*.66);c.stroke()}}
 if(g==='mole'){c.fillStyle='#1A0F07';for(const h of HG_HOLES){c.beginPath();c.ellipse(h[0]*W,h[1]*H+r0*.55,r0*1.25,r0*.45,0,0,7);c.fill()}}
 if(g==='stars'){c.fillStyle='#ffffff55';for(const s of HG_SKY){c.beginPath();c.arc(s[0]*W,s[1]*H,M*.002*s[2],0,7);c.fill()}}   // still sky: nothing moves where a star can be caught
 if(g==='fish'||g==='spell'){c.strokeStyle='#ffffff18';c.lineWidth=M*.004;for(let i=0;i<6;i++){c.beginPath();for(let x=0;x<=W;x+=W/40)c.lineTo(x,H*(.2+i*.14)+Math.sin(x/W*12+now/900+i)*M*.01);c.stroke()}}
 if(g==='traffic')hgTrafficDraw(c,W,H,M);
 if(g==='next')hgNextDraw(c,W,H,M);
 if(g==='clock')hgClockDraw(c,W,H,M);
 if(g==='money')hgMoneyDraw(c,W,H,M);
 if(g==='tel')hgTelDraw(c,W,H,M);
 if(g==='pizza')hgPizzaDraw(c,W,H,M);
 if(g==='move')hgMoveDraw(c,W,H,M);
 if(g==='map')hgMapDraw(c,W,H,M);
 if(g==='beat')hgBeatDraw(c,W,H,M,now);
 if(g==='opp')hgOppDraw(c,W,H,M);
 if(g==='build')hgBuildDraw(c,W,H,M);
 if(g==='cmp')hgCmpDraw(c,W,H,M);
 if(g==='cal')hgCalDraw(c,W,H,M);
 if(g==='spot')hgSpotDraw(c,W,H,M);
 if(g==='sound')hgSoundDraw(c,W,H,M);
 if(g==='bin')hgBinDraw(c,W,H,M);
 if(g==='tool')hgToolDraw(c,W,H,M);
 if(g==='order')hgOrderDraw(c,W,H,M);
 if(g==='pack')hgPackDraw(c,W,H,M);
 if(g==='clue')hgClueDraw(c,W,H,M);
 if(g==='blocks')hgBlkDraw(c,W,H,M);
 if(g==='mirror')hgMirDraw(c,W,H,M);
 if(g==='gear')hgGearDraw(c,W,H,M);
 if(g==='lift')hgLiftDraw(c,W,H,M);
 if(g==='bag')hgBagDraw(c,W,H,M);
 if(g==='rail')hgRailDraw(c,W,H,M);
 if(g==='ring')hgRingDraw(c,W,H,M);
 if(g==='stick')hgStickDraw(c,W,H,M);
 if(g==='pyr')hgPyrDraw(c,W,H,M);
 if(g==='fold')hgFoldDraw(c,W,H,M);
 if(g==='share')hgShareDraw(c,W,H,M);
 if(g==='line')hgLineDraw(c,W,H,M);
 if(g==='bus')hgBusDraw(c,W,H,M);
 if(g==='fsum')hgFsumDraw(c,W,H,M);
 if(g==='dice')hgDiceDraw(c,W,H,M);
 if(g==='path')hgPathDraw(c,W,H,M);
 if(g==='graph')hgGraphDraw(c,W,H,M);
 if(g==='hide')hgHideDraw(c,W,H,M);
 if(g==='ruler')hgRulerDraw(c,W,H,M);
 if(g==='turn')hgTurnDraw(c,W,H,M);
 if(g==='jug')hgJugDraw(c,W,H,M);
 if(g==='area')hgAreaDraw(c,W,H,M);
 if(g==='legs')hgLegsDraw(c,W,H,M);
 if(g==='saw')hgSawDraw(c,W,H,M);
 if(g==='net')hgNetDraw(c,W,H,M);
 if(g==='age')hgAgeDraw(c,W,H,M);
 if(g==='cook')hgCookDraw(c,W,H,M);
 if(g==='beam')hgBeamDraw(c,W,H,M);
 if(g==='who')hgWhoDraw(c,W,H,M);
 if(g==='bulb')hgBulbDraw(c,W,H,M);
 if(g==='cmap')hgCmapDraw(c,W,H,M);
 if(g==='race')hgRaceDraw(c,W,H,M);
 if(g==='rtow')hgRtowDraw(c,W,H,M);
 if(g==='dom')hgDomDraw(c,W,H,M);
 if(g==='chart')hgChartDraw(c,W,H,M);
 if(g==='stone')hgStoneDraw(c,W,H,M);
 if(g==='cups')hgCupsDraw(c,W,H,M);
 if(g==='pile')hgPileDraw(c,W,H,M);
 if(g==='cut')hgCutDraw(c,W,H,M);
 if(g==='pass')hgPassDraw(c,W,H,M);
 if(g==='pen')hgPenDraw(c,W,H,M);
 if(g==='xo')hgXoDraw(c,W,H,M);
 if(g==='jam')hgJamDraw(c,W,H,M);
 if(g==='lad')hgLadDraw(c,W,H,M);
 if(g==='bal')hgBalDraw(c,W,H,M);
 if(g==='flip')hgFlipDraw(c,W,H,M);
 if(g==='mach')hgMachDraw(c,W,H,M);
 if(g==='swap')hgSwapDraw(c,W,H,M);
 if(g==='combo')hgComboDraw(c,W,H,M);
 if(g==='shad')hgShadDraw(c,W,H,M);
 if(g==='est')hgEstDraw(c,W,H,M);
 if(g==='olay')hgOlayDraw(c,W,H,M);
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
   else{c.fillStyle=it.c+'CC';hgRR(c,px-w/2,py-h/2,w,h,M*.03);c.fill();c.lineWidth=M*.01;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';let fs=Math.round(Math.min(w,h)*.5);c.font=`900 ${fs}px system-ui`;const tw=c.measureText(it.l).width;if(tw>w*.86){fs=Math.floor(fs*w*.86/tw);c.font=`900 ${fs}px system-ui`}c.fillText(it.l,px,py)}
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
