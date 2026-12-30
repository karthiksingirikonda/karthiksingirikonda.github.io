/* W26 (Fri 25/12/26) – one Learn screen. Everything to read or study is inside 📚 Learn; every icon says how many are inside.
   Nothing was removed: icons only moved. Home: Learn · Class & homework · Games · Make your own · Talk · My day · Songs & videos · Timer · Stars. */
(function(){
'use strict';
const T=(te,en)=>stT(te,en),big=()=>CHILD&&CHILD.id!=='ditya';let CN=null;
const F=n=>Number(n||0).toLocaleString('en-IN');
async function counts(){if(CN)return CN;try{CN=await (await fetch('learn/counts.json?v='+encodeURIComponent(APPVER))).json()}catch(e){CN={yuvaan:{},ditya:{}}}return CN}
const tile=(bg,ic,l,sub,fn,glow)=>`<button class="kt${glow?' clsnow':''}" style="background:${bg}" onclick="${fn}"><span>${ic}</span>${esc(l)}${sub?`<small style="display:block;font-size:12px;line-height:1.25;color:#4B5563;font-weight:700">${esc(sub)}</small>`:''}</button>`;
const css=document.createElement('style');css.textContent='.kgrid.hubg{gap:12px}.kgrid.hubg .kt{height:auto!important;aspect-ratio:auto!important;min-height:118px;padding:10px 4px!important;justify-content:center}.kgrid.hubg .kt>span{font-size:36px;line-height:1.15}';document.head.appendChild(css);
/* go(…): remembers from which screen the child went in, so Back comes to the same place */
const from=v=>{try{if(v===undefined)return sessionStorage.getItem('ydHub')||'';v?sessionStorage.setItem('ydHub',v):sessionStorage.removeItem('ydHub')}catch(e){return ''}};
const hr=()=>{const h=new Date().getHours();return h<12?'morning':h>=15?'evening':''};
const H={
 learn:{ic:'📚',t:()=>T('నేర్చుకుందాం','Learn'),up:'',L:c=>[
  ['#E8EAF6','🧭',T('అన్వేషణ','Explore'),F(c.topics)+' '+T('అంశాలు','topics')+' · '+F(c.explore)+' '+T('పుస్తకాలు','books'),"openLearnSec('explore')"],
  ['#EDE7FF','📖',T('కథలు','Stories'),F(c.story+c.good+c.epics+(c.adv||0))+' '+T('కథలు','stories'),"YDH.open('stories')"],
  ['#E4F7EC','🎓',T('చదువు','Education'),F(c.lessons)+' '+T('పాఠాలు','lessons'),'openEdu()'],
  ['#E0F7FA','🔭',T('ఎలా పనిచేస్తుంది?','How things work'),F(c.htw)+' '+T('పుస్తకాలు','books'),"openLearnSec('htw')"],
  ['#FFF1C2','🏆',T('ఒలింపియాడ్','Olympiad'),c.oly?F(c.oly)+' '+T('ప్రశ్నలు','questions'):'','openOly()'],
  ['#FFF3D6','🏰',T('భారత చరిత్ర','Indian history'),F(c.history)+' '+T('కాలాలు','times'),"openLearnSec('history')"]]
  .concat(big()?[['#FFE6D9','🚀',T('ఎదుగుదల & పోటీలు','Rise & Rivals'),F(c.clash)+' '+T('అధ్యాయాలు','chapters'),"openLearnSec('clash')"]]:[])
  .concat([['#FFF0E0','💬',T('సామెతలు & మాటలు','Proverbs & word fun'),'4 '+T('రకాలు','kinds')+' · '+F(c.proverbs+c.words),"YDH.open('words')"],
  ['#FFEFE3','✍️',T('రాయడం','Writing'),'3 '+T('భాషలు','languages'),"YDH.open('write')"]])},
 stories:{ic:'📖',t:()=>T('కథలు','Stories'),up:'learn',L:c=>[
  ['#EDE7FF','🌙',T('కథల సమయం','Story time'),F(c.story)+' '+T('కథలు','stories'),"openLearnSec('storytime')"],
  ['#F6ECFF','🌟',T('నీతి కథలు','Good stories'),F(c.good)+' '+T('కథలు','stories'),"openLearnSec('stories')"],
  ['#E9F7E2','🏹',T('రామాయణం & మహాభారతం','Ramayana & Mahabharata'),F(c.epics)+' '+T('కథలు','stories'),"openLearnSec('epics')"]].concat(window.openAdv?[['#E3F2FD','🗺️',T('సాహస ఆట','Adventure game'),F(c.adv)+' '+T('కథలు','stories'),'openAdv()']]:[])},
 words:{ic:'💬',t:()=>T('సామెతలు & మాటలు','Proverbs & word fun'),up:'learn',L:c=>[
  ['#FFF0E0','🗣️',T('కథతో సామెతలు','Proverbs with a story'),F(c.proverbs),"openLearnSec('proverbs')"],
  ['#FFF8E1','📜',T('తెలుగు సామెతలు','Telugu proverbs'),F(c.tp),"openWords('tp')"],
  ['#E3F2FD','💬',T('ఇంగ్లీష్ సామెతలు','English proverbs'),F(c.ep),"openWords('ep')"],
  ['#FDEBF3','👅',T('నాలుక తిరగని మాటలు','Tongue twisters'),F(c.tw),"openWords('tw')"]]},
 write:{ic:'✍️',t:()=>T('రాయడం','Writing'),up:'learn',L:()=>(big()?[['wen','English'],['wte','తెలుగు'],['whi','हिंदी']]:[['en','ABC'],['te','అ ఆ'],['hi','अ आ']]).map((x,i)=>[['#FFEFE3','#EAF8EE','#F6ECFF'][i],'✏️',x[1],F(LETTERS[x[0]].length)+' '+(big()?T('మాటలు','words'):T('అక్షరాలు','letters')),`openTrace('${x[0]}')`])},
 cls:{ic:'🎒',t:()=>T('తరగతి & హోంవర్క్','Class & homework'),up:'',L:()=>[['#EFEAFB','📚',T('హోంవర్క్','Homework'),'','openHomework()']]
  .concat(big()?[['#FFF4D6','🌅',T('ఉదయం తరగతి','Morning class'),'',"openBuddyHub('class|morning')",hr()==='morning'],['#FFE6D9','🌇',T('సాయంత్రం తరగతి','Evening class'),'',"openBuddyHub('class|evening')",hr()==='evening']]:[])
  .concat([['#EEF3FF','🗣️',T('ఇంగ్లీష్ మాట్లాడదాం','English talk'),'',"openBuddyHub('speakEn')"],['#FFF0E0','🗣️',T('హిందీ మాట్లాడదాం','हिंदी talk'),'',"openBuddyHub('speakHi')"]])},
 day:{ic:'☀️',t:()=>T('నా రోజు','My day'),up:'',L:()=>[['#E3F2FD','🪥',T('బ్రషింగ్','Brushing'),'',"openRoutine('brushing')"],['#E8F7EC','🚿',T('స్నానాల గది','Washroom'),'',"openRoutine('washroom')"],['#FDEBF3','👕',T('తయారవడం','Get ready'),'',"openRoutine('ready')"],['#FFF3E0','🧘',T('వ్యాయామం','Exercise'),'',"openRoutine('exercise')"]].concat(big()?[['#EEF3FF','📅',T('నా షెడ్యూల్','Schedule'),'','openSchedule()']]:[])},
 media:{ic:'🎵',t:()=>T('పాటలు & వీడియోలు','Songs & videos'),up:'',L:()=>[['#F3E8FF','🎵',T('పాటలు','Songs'),'','openSongs()'],['#FFE4E6','🎬',T('వీడియోలు','Videos'),'','openVideos()']]},
 make:{ic:'🛠️',t:()=>T('నువ్వే తయారు చేయి','Make your own'),up:'',L:()=>(window.YDMake?YDMake.tiles():[]).concat(big()?[
  ['#E0F2FE','🧱',T('2D లెవెల్','2D level'),'','openLevels()'],['#E6FFFA','🧊',T('3D లెవెల్','3D level'),'','lv3Go()'],['#FFF0E0','🎮',T('2D కోడింగ్ లెవెల్','2D coding level'),'','openGame2D()'],['#EDE7FF','🤖',T('3D కోడింగ్ లెవెల్','3D coding level'),'','open3DCode()']]:[])
  .concat([['#EDE7FF','💻',T('కోడింగ్','Coding'),'','openCoding()'],['#FFF8E1','🧰',T('ఇంట్లో తయారీ','Home made'),'','openHomeMade()']])}
};
async function open(k){const h=H[k];if(!h)return openChild(CHILD.id);if(CHILD&&RESTING[CHILD.id]&&!/^(cls|day)$/.test(k))return showRest();++NAVSEQ;const SEQ=NAVSEQ;Voice.stop();from(h.up);setNav({v:'hub',id:CHILD.id,h:k});
 const c=(await counts())[CHILD.id]||{};if(SEQ!==NAVSEQ)return;
 render(`<b style="font-size:22px">${h.ic} ${esc(h.t())}</b>`+lLangSeg(`YDH.open('${k}')`)+(k==='learn'&&window.YDFind?YDFind.top():'')+`<div class="kgrid ygrid hubg"${k==='learn'?' style="margin-top:12px"':''}>${h.L(c).map(x=>tile(x[0],x[1],x[2],x[3],/^YDH\./.test(x[4])?x[4]:`YDH.go('${k}',()=>{${x[4]}})`,x[5])).join('')}</div>`,true)}
window.YDH={open,go:(k,f)=>{from(k);f()},from};
openLearn=function(){return open('learn')};
/* the home screens */
const home=(t,pink)=>`<div class="row" style="align-items:center;justify-content:space-between"><div style="font-size:26px;font-weight:800">Hi ${esc(CHILD.name)}! ${pink?'🌸':'🚀'}</div><span class="tag" style="background:#FFF1C9;color:#8A5A00;font-size:15px">⭐ ${t.starsApproved}</span></div>
 ${CHILD.introDone?'':`<button class="card big" style="background:#FFF1C9" onclick="openTalk('intro')"><span style="font-size:34px">&#128075;</span><div><div style="font-size:19px;font-weight:800">Meet your helper</div></div></button>`}<div class="kgrid ygrid hubg">`+
 [['#E6F0FF','📚',T('నేర్చుకుందాం','Learn'),"YDH.open('learn')"],['#EFEAFB','🎒',T('తరగతి & హోంవర్క్','Class & homework'),"YDH.open('cls')",!pink&&hr()],['#E9F7E2','🎮',T('ఆటలు','Games'),'openGames()'],
  ['#FFF0E0','🛠️',T('నువ్వే తయారు చేయి','Make your own'),"YDH.open('make')"],['#E8F1FF','💬',pink?T('మాట్లాడదాం','Talk'):T('మాట్లాడదాం','Talk to '+CHILD.helperName),`openBuddyHub('${pink?'chat':defaultMode(t)}')`],['#FFF4D6','☀️',T('నా రోజు','My day'),"YDH.open('day')"],
  ['#F3E8FF','🎵',T('పాటలు & వీడియోలు','Songs & videos'),"YDH.open('media')"],['#E3F7F7','⏲️',T('టైమర్','Timer'),'openFTimer()'],['#FFE9D6','🎯',T('నా లక్ష్యం','My goal'),'openGoal()'],['#FFF8E1','⭐',T('నా నక్షత్రాలు','My stars'),'openStars()'],['#FFF6D6','💡',T('నా కోరికలు','My requests'),'YDReq.open()']]
 .concat(pink?[['#FFE4E6','🎤',T('నా కథ','My story'),"openTalk('tellstory')"]]:[]).filter(x=>(x[3]!=='openGoal()'||window.openGoal)&&(x[3]!=='YDReq.open()'||window.YDReq)).map(x=>tile(x[0],x[1],x[2],'',x[3],x[4])).join('')+`</div>`;
yuvaanHome=function(t){setTimeout(clsPrefetch,400);from('');return home(t,false)};
dityaHome=function(t){from('');return home(t,true)};
/* Games: only games. The builders, coding and craft moved to Make your own */
const _og=openGames;openGames=function(){const r=_og.apply(this,arguments);from('');try{document.querySelectorAll('#app .kgrid.gm .kt').forEach(b=>{if(/openHomeMade\(|openLevels\(|openGame2D\(|lv3Go\(|open3DCode\(|openCoding\(/.test(b.getAttribute('onclick')||''))b.remove()})}catch(e){}return r};
/* Back: from inside → the screen it was opened from */
const _gb=goBack;goBack=function(){const n=getNav()||{};if(!CHILD||ADMIN_VIEW())return _gb.apply(this,arguments);
 if(n.v==='hub'){++NAVSEQ;Voice.stop();const up=(H[n.h]||{}).up;return up?open(up):openChild(CHILD.id)}
 const f=from();if(!f)return _gb.apply(this,arguments);
 let hit=0;const sv=[openChild,openLearn,openGames,openHTW],stop=()=>{hit=1};
 openChild=openLearn=stop;if(f==='make')openGames=stop;if(n.v==='words'&&n.i==null)openHTW=stop;
 let r;try{r=_gb.apply(this,arguments)}finally{[openChild,openLearn,openGames,openHTW]=sv}
 if(n.v==='words'&&n.i!=null)return openWords(n.t);
 return hit?open(f):r};
const _rn=restoreNav;restoreNav=function(){const n=getNav()||{};let fresh=true;try{fresh=!sessionStorage.getItem('ydAlive')}catch(e){}
 if(!fresh&&n.v==='hub'&&H[n.h]){const k=(BOOT.children||[]).find(c=>c.id===n.id);if(k){CHILD=k;return open(n.h)}}return _rn.apply(this,arguments)};
/* the page may already be on the screen before this file loads */
setTimeout(()=>{const n=getNav()||{};try{if(typeof BOOT!=='undefined'&&BOOT&&CHILD&&n.v==='child')openChild(CHILD.id)}catch(e){}},0);
})();
