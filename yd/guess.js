/* ---------- 🖼️ Guess the picture (W33, Tue 8/12/26) – both kids ----------
   One game = 10 pictures. Screen 1 = a clue (black shadow, a close-up part, or a hint line).
   Screen 2 = the full picture + its word (English, Telugu under) + 1–2 simple lines.
   Yuvaan picks the word from 3 buttons (or taps Show me!); Ditya taps Show me! and the phone voice reads it.
   Pictures are simple code-drawn SVGs. More games = more entries in GUESS_GAMES (10 items each). No locks, no timers. */
(function(){
'use strict';
const gT=(en,te)=>(typeof LLANG!=='undefined'&&LLANG==='te'&&te)?te:en;

/* ===== Pictures (viewBox 0 0 200 200). class "bg" = background, hidden in the shadow clue ===== */
const PIC={
cat:`<path d="M140 168Q188 160 172 108" fill="none" stroke="#E8913A" stroke-width="13" stroke-linecap="round"/><ellipse cx="100" cy="140" rx="46" ry="50" fill="#F4A340"/><ellipse cx="100" cy="150" rx="24" ry="32" fill="#FFE0B2"/><polygon points="66,58 72,18 96,44" fill="#F4A340"/><polygon points="134,58 128,18 104,44" fill="#F4A340"/><polygon points="72,48 75,30 88,44" fill="#F8BBD0"/><polygon points="128,48 125,30 112,44" fill="#F8BBD0"/><circle cx="100" cy="76" r="38" fill="#F4A340"/><ellipse cx="85" cy="72" rx="7" ry="9" fill="#7CB342"/><ellipse cx="115" cy="72" rx="7" ry="9" fill="#7CB342"/><ellipse cx="85" cy="73" rx="2.5" ry="7" fill="#1F2A44"/><ellipse cx="115" cy="73" rx="2.5" ry="7" fill="#1F2A44"/><polygon points="94,86 106,86 100,93" fill="#EC407A"/><path d="M100 93Q94 100 88 96M100 93Q106 100 112 96" fill="none" stroke="#6D4C41" stroke-width="2"/><path d="M80 90L52 84M80 95L52 98M120 90L148 84M120 95L148 98" stroke="#6D4C41" stroke-width="2"/>`,
hat:`<ellipse cx="100" cy="132" rx="88" ry="26" fill="#E0B354"/><path d="M54 132Q54 58 100 58Q146 58 146 132Z" fill="#F2D27E"/><path d="M56 108Q100 120 144 108L145 126Q100 138 55 126Z" fill="#E53935"/><circle cx="128" cy="116" r="9" fill="#FFF"/><circle cx="128" cy="116" r="4" fill="#FFC107"/><path d="M70 80Q100 70 130 80" fill="none" stroke="#E0B354" stroke-width="3"/>`,
bat:`<g transform="rotate(-35 100 100)"><rect x="92" y="6" width="16" height="66" rx="6" fill="#37474F"/><path d="M92 20h16M92 32h16M92 44h16M92 56h16" stroke="#90A4AE" stroke-width="3"/><rect x="78" y="68" width="44" height="122" rx="10" fill="#F3D9A4" stroke="#C9A35F" stroke-width="3"/><path d="M100 80V180" stroke="#E3C27F" stroke-width="3"/></g><circle cx="162" cy="164" r="17" fill="#D32F2F"/><path d="M150 152Q162 164 150 176M174 152Q162 164 174 176" fill="none" stroke="#FFF" stroke-width="2"/>`,
goat:`<path d="M160 100Q178 88 172 80" fill="none" stroke="#8D6E63" stroke-width="6" stroke-linecap="round"/><rect x="70" y="128" width="11" height="48" rx="4" fill="#8D6E63"/><rect x="90" y="130" width="11" height="46" rx="4" fill="#795548"/><rect x="126" y="130" width="11" height="46" rx="4" fill="#795548"/><rect x="144" y="128" width="11" height="48" rx="4" fill="#8D6E63"/><ellipse cx="112" cy="112" rx="56" ry="32" fill="#F5F0E8"/><ellipse cx="128" cy="104" rx="18" ry="12" fill="#A1887F"/><path d="M62 104L56 70" stroke="#F5F0E8" stroke-width="20" stroke-linecap="round"/><path d="M40 52Q30 26 52 22" fill="none" stroke="#8D6E63" stroke-width="7" stroke-linecap="round"/><path d="M54 50Q50 24 70 22" fill="none" stroke="#8D6E63" stroke-width="7" stroke-linecap="round"/><ellipse cx="44" cy="66" rx="24" ry="17" transform="rotate(25 44 66)" fill="#F5F0E8"/><ellipse cx="70" cy="58" rx="16" ry="6" transform="rotate(30 70 58)" fill="#A1887F"/><polygon points="28,78 40,80 32,100" fill="#A1887F"/><circle cx="46" cy="60" r="4" fill="#1F2A44"/><circle cx="26" cy="72" r="2.5" fill="#6D4C41"/>`,
boat:`<path class="bg" d="M0 150Q25 140 50 150T100 150T150 150T200 150V200H0Z" fill="#4FC3F7"/><rect x="97" y="34" width="6" height="96" fill="#5D4037"/><polygon points="104,40 104,118 162,118" fill="#FFEB3B"/><polygon points="96,46 96,118 50,118" fill="#FFF59D"/><polygon points="103,34 103,22 122,28" fill="#E53935"/><path d="M18 122H182Q166 164 100 164Q34 164 18 122Z" fill="#8D5524"/><path d="M30 134H170" stroke="#6D3F18" stroke-width="3"/><path class="bg" d="M20 176Q40 168 60 176T100 176T140 176T180 176" fill="none" stroke="#B3E5FC" stroke-width="4"/>`,
bee:`<ellipse cx="88" cy="66" rx="22" ry="34" transform="rotate(-20 88 66)" fill="#B3E5FC" opacity=".85"/><ellipse cx="118" cy="66" rx="22" ry="34" transform="rotate(20 118 66)" fill="#B3E5FC" opacity=".85"/><polygon points="150,112 172,106 150,122" fill="#37474F"/><ellipse cx="106" cy="114" rx="50" ry="34" fill="#FFC107"/><ellipse cx="96" cy="114" rx="8" ry="33" fill="#37474F"/><ellipse cx="122" cy="114" rx="8" ry="30" fill="#37474F"/><circle cx="56" cy="108" r="24" fill="#37474F"/><circle cx="48" cy="102" r="7" fill="#FFF"/><circle cx="46" cy="102" r="3" fill="#1F2A44"/><path d="M50 86Q40 60 28 58M60 85Q60 60 72 54" fill="none" stroke="#37474F" stroke-width="3"/><circle cx="28" cy="58" r="4" fill="#37474F"/><circle cx="72" cy="54" r="4" fill="#37474F"/><path d="M44 118Q50 124 58 118" fill="none" stroke="#FFF" stroke-width="2"/>`,
tree:`<rect class="bg" x="0" y="176" width="200" height="24" fill="#AED581"/><path d="M88 182L92 110H108L112 182Z" fill="#795548"/><path d="M100 140L76 118M100 130L124 112" stroke="#795548" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="64" r="44" fill="#43A047"/><circle cx="62" cy="92" r="32" fill="#4CAF50"/><circle cx="138" cy="92" r="32" fill="#4CAF50"/><circle cx="100" cy="100" r="30" fill="#66BB6A"/><circle cx="74" cy="76" r="6" fill="#E53935"/><circle cx="124" cy="60" r="6" fill="#E53935"/><circle cx="110" cy="102" r="6" fill="#E53935"/><circle cx="146" cy="96" r="6" fill="#E53935"/><circle cx="58" cy="104" r="6" fill="#E53935"/>`,
drum:`<path d="M44 26L104 74M156 26L96 74" stroke="#8D6E63" stroke-width="7" stroke-linecap="round"/><circle cx="44" cy="26" r="9" fill="#FFF3E0" stroke="#8D6E63" stroke-width="3"/><circle cx="156" cy="26" r="9" fill="#FFF3E0" stroke="#8D6E63" stroke-width="3"/><path d="M40 82V166Q100 190 160 166V82Z" fill="#E53935"/><path d="M40 82L70 170M70 92L100 176M100 92L130 176M130 92L160 166M70 92L40 166M100 92L70 172M130 92L100 176M160 82L130 174" stroke="#FFD54F" stroke-width="3"/><ellipse cx="100" cy="82" rx="60" ry="16" fill="#FFF8E1" stroke="#BCAAA4" stroke-width="4"/><path d="M40 160Q100 182 160 160" fill="none" stroke="#B71C1C" stroke-width="6"/>`,
thumb:`<rect x="58" y="96" width="94" height="84" rx="24" fill="#F1C27D"/><path d="M64 118H146M64 138H146M64 158H146" stroke="#D9A066" stroke-width="3"/><rect x="62" y="30" width="34" height="86" rx="17" fill="#F1C27D"/><rect x="69" y="36" width="20" height="22" rx="8" fill="#FFE5D0" stroke="#D9A066" stroke-width="2"/><path d="M68 92Q80 98 96 92" fill="none" stroke="#D9A066" stroke-width="3"/><rect x="40" y="172" width="120" height="24" rx="8" fill="#42A5F5"/>`,
elephant:`<path d="M168 104Q182 116 176 130" fill="none" stroke="#78909C" stroke-width="4" stroke-linecap="round"/><rect x="64" y="130" width="22" height="50" rx="6" fill="#78909C"/><rect x="96" y="134" width="22" height="46" rx="6" fill="#90A4AE"/><rect x="130" y="134" width="22" height="46" rx="6" fill="#90A4AE"/><rect x="150" y="128" width="20" height="52" rx="6" fill="#78909C"/><ellipse cx="116" cy="108" rx="58" ry="42" fill="#90A4AE"/><path d="M42 92Q20 120 28 160Q30 172 40 166" fill="none" stroke="#90A4AE" stroke-width="18" stroke-linecap="round"/><circle cx="58" cy="78" r="34" fill="#90A4AE"/><ellipse cx="86" cy="84" rx="24" ry="32" fill="#B0BEC5" stroke="#78909C" stroke-width="3"/><path d="M44 104Q50 120 64 120" fill="none" stroke="#FFF" stroke-width="7" stroke-linecap="round"/><circle cx="48" cy="70" r="5" fill="#1F2A44"/><circle cx="49" cy="68" r="1.5" fill="#FFF"/>`
};

/* ===== Games: each one 10 items. clue k: shadow | part (vb = zoom box) | hint (en/te) ; r = rhyme group ===== */
const GUESS_GAMES=[{id:'g1',en:'Game 1',te:'ఆట 1',items:[
 {w:'cat',te:'పిల్లి',r:'at',k:'shadow',ex:'A cat is a pet. It says meow and has soft fur and long whiskers.',ex_te:'పిల్లి మియావ్ అంటుంది. దానికి మెత్తని బొచ్చు, పొడవాటి మీసాలు ఉంటాయి.'},
 {w:'hat',te:'టోపీ',r:'at',k:'part',vb:'35 62 90 90',ex:'A hat keeps the hot sun off your head.',ex_te:'టోపీ ఎండ నుండి మన తలను కాపాడుతుంది.'},
 {w:'bat',te:'బ్యాట్',r:'at',k:'hint',hint:'I am made of wood. You hit a ball with me in cricket.',hint_te:'నన్ను చెక్కతో చేస్తారు. క్రికెట్‌లో నాతో బంతిని కొడతారు.',ex:'We hit the ball with a bat when we play cricket.',ex_te:'క్రికెట్ ఆడేటప్పుడు బ్యాట్‌తో బంతిని కొడతాం.'},
 {w:'goat',te:'మేక',r:'oat',k:'part',vb:'14 16 76 76',ex:'A goat has horns and a little beard. It loves to eat leaves and grass.',ex_te:'మేకకు కొమ్ములు, చిన్న గడ్డం ఉంటాయి. ఆకులు, గడ్డి తింటుంది.'},
 {w:'boat',te:'పడవ',r:'oat',k:'shadow',ex:'A boat floats on water. Fishermen go out to sea in boats.',ex_te:'పడవ నీటి మీద తేలుతుంది. జాలర్లు పడవలో సముద్రానికి వెళ్తారు.'},
 {w:'bee',te:'తేనెటీగ',r:'ee',k:'hint',hint:'Bzzz! I fly from flower to flower and make sweet honey.',hint_te:'జ్జ్జ్! పువ్వు నుండి పువ్వుకు ఎగిరి తీయని తేనె చేస్తాను.',ex:'A bee makes honey. It buzzes from flower to flower.',ex_te:'తేనెటీగ తేనె చేస్తుంది. పువ్వు నుండి పువ్వుకు ఎగురుతుంది.'},
 {w:'tree',te:'చెట్టు',r:'ee',k:'shadow',ex:'A tree gives us shade, fruits and fresh air.',ex_te:'చెట్టు మనకు నీడ, పండ్లు, మంచి గాలి ఇస్తుంది.'},
 {w:'drum',te:'డోలు',r:'um',k:'hint',hint:'Dum, dum, dum! Hit me with sticks and I make music.',hint_te:'డం డం డం! నన్ను కర్రలతో కొడితే సంగీతం వస్తుంది.',ex:'A drum is a music instrument. Hit it and it goes dum dum!',ex_te:'డోలు ఒక సంగీత వాద్యం. కొడితే డం డం అని మోగుతుంది.'},
 {w:'thumb',te:'బొటనవేలు',r:'um',k:'part',vb:'50 22 60 60',ex:'The thumb is the short, thick finger on your hand. It helps you hold things.',ex_te:'బొటనవేలు చేతిలో పొట్టి, లావు వేలు. వస్తువులు పట్టుకోవడానికి సాయం చేస్తుంది.'},
 {w:'elephant',te:'ఏనుగు',k:'shadow',ex:'An elephant is the biggest animal on land. It uses its long trunk like a hand.',ex_te:'ఏనుగు నేల మీద అతి పెద్ద జంతువు. పొడవైన తొండాన్ని చేతిలా వాడుతుంది.'}
]}];
window.GUESS_GAMES=GUESS_GAMES;

/* ===== drawing ===== */
function svg(w,mode,vb){const box=mode==='part'&&vb?vb:'0 0 200 200';
 return `<svg class="gsP${mode==='shadow'?' gsh':''}" viewBox="${box}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${mode==='full'?w:'?'}">${PIC[w]||''}</svg>`}
function hintPic(){return `<svg class="gsP" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="?"><circle cx="100" cy="100" r="84" fill="#FFF3C4" stroke="#F2A900" stroke-width="6" stroke-dasharray="14 10"/><text x="100" y="138" text-anchor="middle" font-size="120" font-weight="900" fill="#F2A900" font-family="Arial,sans-serif">?</text></svg>`}
function css(){if(document.getElementById('gsCss'))return;const s=document.createElement('style');s.id='gsCss';s.textContent=
 '.gsCard{background:#fff;border-radius:22px;padding:12px;box-shadow:0 2px 10px #0001;text-align:center;overflow:hidden}'+
 '.gsHd{display:flex;align-items:center;gap:8px}.gsHd b{flex:1;text-align:left;font-size:20px}.gsX{min-height:40px;width:44px;padding:0;border-radius:50%;background:#F4F6FA;font-size:20px;border:0}'+
 '.gsDots{display:flex;gap:5px;justify-content:center;margin:6px 0 8px}.gsDots i{width:11px;height:11px;border-radius:50%;background:#E3E8F0}.gsDots i.d{background:#F2A900}.gsDots i.n{background:#2F6FED}'+
 '.gsFrame{width:min(72vw,270px);height:min(72vw,270px);margin:4px auto;border-radius:26px;background:#F1F8FF;border:4px solid #CFE3FF;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer}'+
 '.gsFrame.part{border-radius:50%;border:6px solid #2F6FED;background:#fff}.gsFrame.full{background:#FFFBEA;border-color:#FFE08A;animation:gsPop .45s ease}'+
 '.gsP{width:100%;height:100%;display:block}.gsh *{fill:#1F2A44!important;stroke:#1F2A44!important;opacity:1!important}.gsh .bg{display:none}'+
 '@keyframes gsPop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}'+
 '.gsQ{font-size:19px;font-weight:800;margin:8px 4px 2px;line-height:1.35}.gsQt{font-size:16px;color:#5B6476;margin:0 4px 4px}'+
 '.gsW{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}.gsW button{min-height:54px;font-size:24px;font-weight:900;border-radius:16px;background:#F4F6FA;border:3px solid #DDE3EE;color:#1F2A44}'+
 '.gsW button.no{background:#FFEBEE;border-color:#E57373;color:#B71C1C;animation:gsShake .35s}.gsW button.ok{background:#E8F5E9;border-color:#43A047}'+
 '@keyframes gsShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}'+
 '.gsBig{width:100%;min-height:62px;font-size:23px;font-weight:900;border-radius:18px;margin-top:10px}.gsWord{font-size:44px;font-weight:900;letter-spacing:1px;color:#1F2A44;line-height:1.1;margin-top:6px}'+
 '.gsTe{font-size:26px;font-weight:800;color:#3949AB}.gsEx{font-size:19px;line-height:1.45;margin:8px 4px 0;font-weight:600}.gsExT{font-size:15px;line-height:1.45;color:#5B6476;margin:4px 4px 0}'+
 '.gsRh{display:inline-block;margin-top:8px;background:#F3EEFF;color:#5E35B1;border-radius:999px;padding:4px 12px;font-weight:800;font-size:15px}'+
 '.gsRow{display:flex;gap:8px;margin-top:10px}.gsRow button{flex:1;min-height:54px;font-size:19px;font-weight:800;border-radius:16px}';
 document.head.appendChild(s)}

/* ===== state ===== */
let GS=null;
const kidD=()=>CHILD&&CHILD.id==='ditya';
function game(g){return GUESS_GAMES.find(x=>x.id===g)||GUESS_GAMES[0]}
function say(parts){try{Voice.stop()}catch(e){}const my=GS&&GS.tok;(async()=>{for(const p of parts){if(!p||!GS||GS.tok!==my)break;try{await sayFree(p.t,p.l)}catch(e){}}})()}
function dots(){const G=game(GS.g);return `<div class="gsDots">${G.items.map((_,k)=>`<i class="${k<GS.i?'d':k===GS.i?'n':''}"></i>`).join('')}</div>`}
function head(){return `<div class="gsHd"><b>🖼️ ${gT('Guess the picture','బొమ్మని ఊహించు')}</b><span class="muted" style="font-weight:800">${GS.i+1} / ${game(GS.g).items.length}</span><button class="gsX" aria-label="Close" onclick="guessClose()">✖</button></div>`}
function clueLine(it){if(it.k==='shadow')return ['Whose shadow is this?','ఇది ఎవరి నీడ?'];if(it.k==='part')return ['A close look! What is it?','దగ్గరగా చూడు! ఇది ఏమిటి?'];return [it.hint,it.hint_te]}
function choices(it){const G=game(GS.g),pool=G.items.filter(x=>x.w!==it.w);const rh=pool.filter(x=>it.r&&x.r===it.r),rest=pool.filter(x=>!(it.r&&x.r===it.r)).sort(()=>Math.random()-.5);
 const pick=rh.concat(rest).slice(0,2).map(x=>x.w);pick.push(it.w);return pick.sort(()=>Math.random()-.5)}

window.openGuess=function(g,i){if(CHILD&&typeof RESTING!=='undefined'&&RESTING[CHILD.id])return showRest();++NAVSEQ;try{Voice.stop()}catch(e){}css();
 const G=game(g);GS={g:G.id,i:Math.max(0,Math.min(+i||0,G.items.length-1)),first:0,tok:0};gsClue()};
function gsClue(){const it=game(GS.g).items[GS.i];GS.tok++;GS.miss=0;setNav({v:'guess',id:CHILD.id,g:GS.g,i:GS.i});
 const [en,te]=clueLine(it),d=kidD(),pic=it.k==='hint'?hintPic():svg(it.w,it.k,it.vb);
 const words=d?'':`<div class="gsW">${choices(it).map(w=>`<button onclick="guessPick('${w}',this)">${w}</button>`).join('')}</div>`;
 render(`<div class="gsCard">${head()}${dots()}<div class="gsFrame ${it.k==='part'?'part':''}" onclick="guessShow()">${pic}</div>
 <div class="gsQ">${it.k==='shadow'?'🌑 ':it.k==='part'?'🔍 ':'💡 '}${esc(en)}</div>${typeof LLANG!=='undefined'&&LLANG==='te'&&te?`<div class="gsQt">${esc(te)}</div>`:''}
 ${words}<button class="primary gsBig" id="gsShow" onclick="guessShow()">👀 ${gT('Show me!','చూపించు!')}</button></div>`,true);
 if(d){const p=[{t:en,l:'en'}];if(typeof LLANG!=='undefined'&&LLANG==='te'&&te)p.push({t:te,l:'te'});say(p)}}
window.guessPick=function(w,btn){if(!GS)return;const it=game(GS.g).items[GS.i];
 if(w===it.w){btn.classList.add('ok');btn.textContent+=' ✅';if(!GS.miss)GS.first++;setTimeout(()=>{if(GS&&game(GS.g).items[GS.i]===it&&document.querySelector('.gsW'))gsReveal(true)},500)}
 else{GS.miss=1;btn.classList.add('no');btn.disabled=true;try{toast(gT('Try again!','మళ్ళీ ప్రయత్నించు!'))}catch(e){}}};
window.guessShow=function(){if(!GS||document.querySelector('.gsWord'))return;GS.miss=1;gsReveal(false)};
function rhymes(it){if(!it.r)return '';const o=game(GS.g).items.filter(x=>x.r===it.r&&x.w!==it.w).map(x=>x.w);return o.length?`<div class="gsRh">🎵 ${gT(esc(it.w)+' rhymes with '+esc(o.join(' · ')),esc([it.w].concat(o).join(' · '))+' – ప్రాస పదాలు')}</div>`:''}
function gsReveal(right){const it=game(GS.g).items[GS.i],G=game(GS.g),last=GS.i>=G.items.length-1;GS.tok++;
 render(`<div class="gsCard">${head()}${dots()}<div class="gsFrame full">${svg(it.w,'full')}</div>
 ${right?`<div style="font-weight:900;color:#2E7D32;font-size:18px">✅ ${gT('Right!','సరిగ్గా!')}</div>`:''}
 <div class="gsWord">${esc(it.w)}</div><div class="gsTe">${esc(it.te)}</div>${rhymes(it)}
 <div class="gsEx">${esc(it.ex)}</div>${typeof LLANG!=='undefined'&&LLANG==='te'?`<div class="gsExT">${esc(it.ex_te)}</div>`:''}
 <div class="gsRow"><button class="ghost" style="border:2px solid #DDE3EE" onclick="guessSay()">🔊 ${gT('Listen','విను')}</button><button class="green" id="gsNext" onclick="guessNext()">${last?gT('Finish','ముగించు')+' ⭐':gT('Next','తర్వాత')+' ›'}</button></div></div>`,true);
 if(kidD())guessSay()}
window.guessSay=function(){if(!GS)return;const it=game(GS.g).items[GS.i];const p=[{t:it.w+'. '+it.ex,l:'en'}];if(typeof LLANG!=='undefined'&&LLANG==='te')p.push({t:it.te+'. '+it.ex_te,l:'te'});say(p)};
window.guessNext=function(){if(!GS)return;const G=game(GS.g);if(GS.i>=G.items.length-1)return gsEnd();GS.i++;gsClue()};
function gsEnd(){GS.tok++;setNav({v:'guess',id:CHILD.id,g:GS.g,i:0,end:1});const G=game(GS.g),n=G.items.length;
 render(`<div class="gsCard" style="padding:24px 14px"><div style="font-size:64px">🏆</div><div style="font-size:30px;font-weight:900">Well done! ⭐</div>${typeof LLANG!=='undefined'&&LLANG==='te'?'<div class="gsTe">శభాష్! ⭐</div>':''}
 <div class="muted" style="margin-top:6px;font-size:16px">${kidD()?gT(`You saw all ${n} pictures!`,`${n} బొమ్మలూ చూశావు!`):gT(`${GS.first} of ${n} right on the first try`,`${n}లో ${GS.first} మొదటిసారే సరిగ్గా`)}</div>
 <div style="font-size:30px;margin-top:8px;letter-spacing:2px">${'⭐'.repeat(Math.max(1,Math.min(5,Math.round((kidD()?n:GS.first)/2))))}</div>
 <button class="primary gsBig" id="gsAgain" onclick="openGuess('${G.id}',0)">🔁 ${gT('Play again','మళ్ళీ ఆడు')}</button>
 <button class="ghost gsBig" id="gsGames" style="border:2px solid #DDE3EE" onclick="guessClose()">🎮 ${gT('Back to Games','ఆటలకు వెళ్ళు')}</button></div>`,true);
 say([{t:kidD()?'Well done! You saw all the pictures.':'Well done!',l:'en'}])}
window.guessClose=function(){if(GS)GS.tok++;GS=null;try{Voice.stop()}catch(e){}openGames()};

/* ===== hooks: tile in 🎮 Games (both kids), phone Back, reload restore ===== */
const _openGames=openGames;openGames=function(){const r=_openGames.apply(this,arguments);try{const g=document.querySelector('#app .kgrid.gm');
 if(g&&!g.querySelector('[data-gs]')){const t=`<button class="kt" data-gs="1" style="background:#E8F0FF;min-width:0;overflow-wrap:anywhere;text-align:center" onclick="openGuess()"><span>🖼️</span>${gT('Guess the picture','బొమ్మని ఊహించు')}</button>`;
  const ref=g.children[1];if(ref)ref.insertAdjacentHTML('afterend',t);else g.insertAdjacentHTML('beforeend',t)}}catch(e){}return r};
const _goBack=goBack;goBack=function(){const n=getNav()||{};if(n.v==='guess'&&CHILD&&!ADMIN_VIEW()){++NAVSEQ;if(GS)GS.tok++;GS=null;try{Voice.stop()}catch(e){}return openGames()}return _goBack.apply(this,arguments)};
const _setNav=setNav;setNav=function(o){try{if(o&&o.v==='guess')sessionStorage.setItem('ydGuessNav',JSON.stringify(o));else sessionStorage.removeItem('ydGuessNav')}catch(e){}return _setNav.apply(this,arguments)};
const _restoreNav=restoreNav;restoreNav=function(){const n=getNav()||{};let kid=null;try{kid=n.id&&BOOT.children.find(c=>c.id===n.id)}catch(e){}
 if(n.v==='guess'&&kid){let fresh=false;try{fresh=!sessionStorage.getItem('ydAlive')}catch(e){}if(!fresh){try{sessionStorage.setItem('ydAlive','1')}catch(e){}CHILD=kid;return openGuess(n.g,n.end?0:n.i)}}
 return _restoreNav.apply(this,arguments)};
/* the app may have finished its own restore before this file loaded (fast start): reopen the game once if a reload left us mid-game */
try{const g=JSON.parse(sessionStorage.getItem('ydGuessNav')||'null'),n=getNav()||{};const kid=g&&typeof BOOT!=='undefined'&&BOOT&&BOOT.children&&BOOT.children.find(c=>c.id===g.id);
 if(kid&&n.v==='home'){CHILD=kid;openGuess(g.g,g.end?0:g.i)}}catch(e){}
})();
