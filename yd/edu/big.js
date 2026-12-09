/* ---------- 🎓 Education · 🌌 Big ideas, made easy (Wed 9/12/26)
   A curious child (Yuvaan or Ditya – the real poses in chars/) walks with a calm guide, Tara aunty, through quiet places
   (white room, street, living room, big banyan tree, glass bridge over the clouds, seashore, starry sky) while she explains
   one hard idea a picture at a time. Loaded by edu.js only when a lesson has "big":1. The lesson data carries everything:
   steps[i] = {w:'y'|'d'|'k', en, te, bg, pic (SVG markup), k_en, k_te (key words under the picture), p (child pose)}.
   bg / pic carry on to the next steps until a step brings a new one. No timers, no listeners, nothing moves by itself. ---------- */
(function(){
const BIG_PLACE={room:['🤍','White room','తెల్లని గది'],street:['🛣️','Street','వీధి'],living:['🛋️','Living room','ఇంటి హాల్'],tree:['🌳','Big banyan tree','పెద్ద మర్రిచెట్టు'],
 bridge:['🌉','Glass bridge over the clouds','మేఘాల పైన గాజు వంతెన'],shore:['🌊','Seashore','సముద్ర తీరం'],space:['✨','Starry sky','నక్షత్రాల ఆకాశం']};
const V='<svg class="bgS" viewBox="0 0 360 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';
const BIG_BG={
 room:V+'<rect width="360" height="250" fill="#F8FAFC"/><path d="M0 0 L70 40 L70 180 L0 250Z" fill="#EEF2F7"/><path d="M360 0 L290 40 L290 180 L360 250Z" fill="#EEF2F7"/>'
  +'<path d="M70 180 L290 180 L360 250 L0 250Z" fill="#E2E8F0"/><path d="M70 40 L290 40 L360 0 L0 0Z" fill="#FFFFFF"/>'
  +'<g stroke="#CBD5E1" stroke-width="1"><line x1="180" y1="180" x2="180" y2="250"/><line x1="125" y1="180" x2="90" y2="250"/><line x1="235" y1="180" x2="270" y2="250"/><line x1="0" y1="215" x2="360" y2="215" opacity=".5"/></g>'
  +'<rect x="300" y="70" width="34" height="100" rx="3" fill="#fff" stroke="#E2E8F0"/><circle cx="328" cy="122" r="2.5" fill="#CBD5E1"/><ellipse cx="180" cy="40" rx="60" ry="10" fill="#FEF9C3" opacity=".6"/></svg>',
 street:V+'<defs><linearGradient id="bgSt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BAE6FD"/><stop offset="1" stop-color="#F0F9FF"/></linearGradient></defs>'
  +'<rect width="360" height="250" fill="url(#bgSt)"/><circle cx="300" cy="40" r="18" fill="#FDE68A" opacity=".9"/>'
  +'<g><rect x="0" y="95" width="62" height="90" fill="#FCA5A5"/><path d="M-4 98 L31 70 L66 98Z" fill="#B91C1C" opacity=".75"/><rect x="20" y="140" width="20" height="45" fill="#7C2D12" opacity=".6"/>'
  +'<rect x="70" y="80" width="70" height="105" fill="#FDE68A"/><g fill="#fff" opacity=".85"><rect x="80" y="95" width="16" height="16"/><rect x="112" y="95" width="16" height="16"/><rect x="80" y="125" width="16" height="16"/><rect x="112" y="125" width="16" height="16"/></g>'
  +'<rect x="220" y="88" width="66" height="97" fill="#A7F3D0"/><path d="M216 90 L253 64 L290 90Z" fill="#047857" opacity=".7"/><rect x="292" y="100" width="68" height="85" fill="#C4B5FD"/></g>'
  +'<rect x="150" y="70" width="6" height="115" fill="#64748B"/><path d="M153 72 q22 0 22 14" stroke="#64748B" stroke-width="5" fill="none"/><ellipse cx="175" cy="88" rx="7" ry="4" fill="#FEF08A"/>'
  +'<circle cx="196" cy="140" r="24" fill="#4ADE80"/><rect x="193" y="150" width="6" height="35" fill="#92400E"/>'
  +'<rect x="0" y="185" width="360" height="12" fill="#E5E7EB"/><rect x="0" y="197" width="360" height="53" fill="#94A3B8"/><g fill="#F8FAFC"><rect x="10" y="221" width="30" height="5"/><rect x="80" y="221" width="30" height="5"/><rect x="150" y="221" width="30" height="5"/><rect x="220" y="221" width="30" height="5"/><rect x="290" y="221" width="30" height="5"/></g></svg>',
 living:V+'<rect width="360" height="250" fill="#FDEBD3"/><rect x="0" y="188" width="360" height="62" fill="#D6A77A"/><g stroke="#C08B5C" stroke-width="1" opacity=".6"><line x1="0" y1="205" x2="360" y2="205"/><line x1="0" y1="225" x2="360" y2="225"/></g>'
  +'<rect x="20" y="40" width="70" height="80" rx="4" fill="#BAE6FD" stroke="#fff" stroke-width="6"/><line x1="55" y1="40" x2="55" y2="120" stroke="#fff" stroke-width="4"/>'
  +'<circle cx="300" cy="62" r="20" fill="#fff" stroke="#92400E" stroke-width="4"/><line x1="300" y1="62" x2="300" y2="50" stroke="#1F2937" stroke-width="3"/><line x1="300" y1="62" x2="309" y2="66" stroke="#1F2937" stroke-width="2.5"/>'
  +'<rect x="110" y="140" width="150" height="45" rx="12" fill="#2563EB" opacity=".75"/><rect x="100" y="125" width="170" height="30" rx="14" fill="#3B82F6" opacity=".7"/><rect x="118" y="180" width="8" height="12" fill="#78350F"/><rect x="244" y="180" width="8" height="12" fill="#78350F"/>'
  +'<ellipse cx="185" cy="225" rx="120" ry="16" fill="#F59E0B" opacity=".35"/><rect x="300" y="120" width="6" height="68" fill="#78350F"/><path d="M286 120 L320 120 L312 96 L294 96Z" fill="#FDE68A"/></svg>',
 tree:V+'<defs><linearGradient id="bgTr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9F99D"/><stop offset="1" stop-color="#F7FEE7"/></linearGradient></defs>'
  +'<rect width="360" height="250" fill="url(#bgTr)"/><rect x="0" y="200" width="360" height="50" fill="#86EFAC"/>'
  +'<g fill="#7C4A1E"><path d="M150 205 C155 150 150 110 140 80 L220 80 C210 110 205 150 212 205Z"/></g>'
  +'<g stroke="#8B5A2B" stroke-width="3" opacity=".8"><line x1="40" y1="70" x2="42" y2="205"/><line x1="80" y1="70" x2="78" y2="205"/><line x1="285" y1="70" x2="287" y2="205"/><line x1="325" y1="70" x2="322" y2="205"/></g>'
  +'<g fill="#16A34A"><ellipse cx="180" cy="40" rx="200" ry="55"/></g><g fill="#22C55E" opacity=".9"><ellipse cx="60" cy="55" rx="80" ry="30"/><ellipse cx="300" cy="55" rx="80" ry="30"/><ellipse cx="180" cy="70" rx="90" ry="22"/></g>'
  +'<g fill="#4ADE80" opacity=".7"><circle cx="110" cy="30" r="14"/><circle cx="250" cy="24" r="12"/><circle cx="190" cy="16" r="10"/></g></svg>',
 bridge:V+'<defs><linearGradient id="bgBr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C7D2FE"/><stop offset=".6" stop-color="#FCE7F3"/><stop offset="1" stop-color="#FFF7ED"/></linearGradient></defs>'
  +'<rect width="360" height="250" fill="url(#bgBr)"/><g fill="#fff" opacity=".95"><ellipse cx="40" cy="200" rx="70" ry="24"/><ellipse cx="140" cy="214" rx="80" ry="26"/><ellipse cx="260" cy="206" rx="90" ry="26"/><ellipse cx="350" cy="214" rx="60" ry="22"/><ellipse cx="200" cy="236" rx="200" ry="26"/></g>'
  +'<g fill="#fff" opacity=".7"><ellipse cx="70" cy="60" rx="40" ry="10"/><ellipse cx="300" cy="44" rx="34" ry="8"/></g>'
  +'<path d="M120 120 L240 120 L360 196 L0 196Z" fill="#BFDBFE" opacity=".55" stroke="#93C5FD" stroke-width="2"/><path d="M120 120 L0 196 L0 172 L120 104Z" fill="#E0F2FE" opacity=".5"/><path d="M240 120 L360 196 L360 172 L240 104Z" fill="#E0F2FE" opacity=".5"/>'
  +'<g stroke="#93C5FD" stroke-width="2" opacity=".9"><line x1="120" y1="104" x2="0" y2="172"/><line x1="240" y1="104" x2="360" y2="172"/><line x1="160" y1="120" x2="120" y2="196"/><line x1="200" y1="120" x2="240" y2="196"/></g></svg>',
 shore:V+'<defs><linearGradient id="bgSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBCFE8"/><stop offset=".55" stop-color="#FDE68A"/><stop offset="1" stop-color="#FEF3C7"/></linearGradient></defs>'
  +'<rect width="360" height="250" fill="url(#bgSh)"/><circle cx="290" cy="42" r="16" fill="#F8FAFC"/><circle cx="296" cy="38" r="14" fill="#FBCFE8" opacity=".55"/>'
  +'<rect x="0" y="120" width="360" height="70" fill="#38BDF8"/><g stroke="#E0F2FE" stroke-width="3" fill="none" opacity=".9"><path d="M10 140 q15 -8 30 0 t30 0"/><path d="M150 152 q15 -8 30 0 t30 0"/><path d="M260 136 q15 -8 30 0 t30 0"/></g>'
  +'<path d="M0 185 Q90 170 180 182 T360 178 L360 250 L0 250Z" fill="#FCD34D"/><path d="M0 185 Q90 170 180 182 T360 178" stroke="#fff" stroke-width="4" fill="none" opacity=".85"/>'
  +'<g fill="#F59E0B" opacity=".5"><circle cx="60" cy="220" r="3"/><circle cx="200" cy="230" r="3"/><circle cx="310" cy="214" r="3"/></g></svg>',
 space:V+'<defs><radialGradient id="bgSp" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#312E81"/><stop offset="1" stop-color="#0B1026"/></radialGradient></defs>'
  +'<rect width="360" height="250" fill="url(#bgSp)"/><g fill="#fff"><circle cx="20" cy="30" r="1.4"/><circle cx="70" cy="80" r="1"/><circle cx="120" cy="20" r="1.6"/><circle cx="160" cy="60" r="1"/><circle cx="220" cy="25" r="1.3"/><circle cx="260" cy="90" r="1"/><circle cx="320" cy="40" r="1.6"/><circle cx="340" cy="120" r="1"/><circle cx="30" cy="150" r="1.2"/><circle cx="90" cy="200" r="1"/><circle cx="300" cy="200" r="1.3"/><circle cx="200" cy="140" r=".9"/></g>'
  +'<path d="M0 250 Q180 196 360 250Z" fill="#1E3A8A" opacity=".8"/><path d="M0 250 Q180 202 360 250" stroke="#60A5FA" stroke-width="3" fill="none" opacity=".6"/></svg>'};

/* Tara aunty – the calm guide (own drawing: grown-up in a teal kurta with a yellow stole, hair in a bun; mouth = class "mo") */
const BIG_GUIDE='<svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">'
 +'<rect x="38" y="112" width="9" height="16" rx="3" fill="#8D5B3C"/><rect x="53" y="112" width="9" height="16" rx="3" fill="#8D5B3C"/><ellipse cx="42" cy="127" rx="7" ry="3" fill="#7C2D12"/><ellipse cx="58" cy="127" rx="7" ry="3" fill="#7C2D12"/>'
 +'<path d="M50 50 L74 58 L80 116 L20 116 L26 58Z" fill="#0F766E"/><path d="M50 52 L50 116" stroke="#115E59" stroke-width="1.5"/><path d="M36 100 L64 100" stroke="#FCD34D" stroke-width="2" opacity=".8"/>'
 +'<path d="M30 56 C40 66 58 78 76 60 L78 70 C60 90 38 76 28 64Z" fill="#FBBF24"/>'
 +'<rect x="16" y="60" width="11" height="34" rx="5.5" fill="#0F766E"/><rect x="73" y="60" width="11" height="34" rx="5.5" fill="#0F766E"/><circle cx="21.5" cy="96" r="5.5" fill="#B07850"/><circle cx="78.5" cy="96" r="5.5" fill="#B07850"/>'
 +'<rect x="44" y="42" width="12" height="10" rx="4" fill="#A86E48"/>'
 +'<circle cx="50" cy="12" r="10" fill="#1F1410"/><circle cx="50" cy="30" r="20" fill="#B07850"/><path d="M30 30 C28 10 72 10 70 30 C66 20 58 15 50 16 C42 15 34 20 30 30Z" fill="#1F1410"/>'
 +'<circle cx="30.5" cy="35" r="2.2" fill="#FBBF24"/><circle cx="69.5" cy="35" r="2.2" fill="#FBBF24"/><path d="M57 9 l2 4 4 .5 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -.5z" fill="#FDE68A"/>'
 +'<path d="M38 31 q4 -3 8 0" stroke="#1F2A44" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M54 31 q4 -3 8 0" stroke="#1F2A44" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
 +'<circle cx="37" cy="38" r="3" fill="#E8826B" opacity=".45"/><circle cx="63" cy="38" r="3" fill="#E8826B" opacity=".45"/>'
 +'<path d="M44 40 q6 4 12 0" stroke="#7F1D1D" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse class="mo" cx="50" cy="41.5" rx="4" ry="1.6" fill="#7F1D1D"/></svg>';
window.BIG_GUIDE=BIG_GUIDE;

function bigCss(){if(document.getElementById('bigCss'))return;document.head.insertAdjacentHTML('beforeend',`<style id="bigCss">
.bigScene{position:relative;height:292px;border-radius:18px;overflow:hidden;cursor:pointer;box-shadow:0 2px 10px #0002;background:#F8FAFC}
.bigScene .bgS{position:absolute;inset:0;width:100%;height:100%}
.bigScene .pl{position:absolute;top:8px;left:8px;background:#ffffffD9;color:#1F2A44;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:800;max-width:60%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bigScene .cnt{position:absolute;top:8px;right:8px;background:#1F2A44CC;color:#fff;border-radius:999px;padding:3px 9px;font-size:12px;font-weight:800}
.bigScene .pic{position:absolute;left:0;right:0;margin:0 auto;top:34px;width:min(70%,250px);animation:eduIn .45s both}
.bigScene .pic svg{width:100%;height:auto;display:block;filter:drop-shadow(0 3px 8px #0003)}
.bigScene .kw{position:absolute;left:80px;right:80px;bottom:8px;background:#1F2A44E6;color:#fff;border-radius:12px;padding:5px 10px;font-size:16px;font-weight:800;text-align:center;line-height:1.25}
.bigScene .kw .hl{color:#FDBA74}
.bigKid{position:relative;width:74px;height:96px;margin:0 auto}.bigKid img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.bigKid img.t{opacity:0}.eduC.talk .bigKid img.p{opacity:0}
.eduC.talk .bigKid img.ta{animation:bigTA .4s steps(1) infinite}.eduC.talk .bigKid img.tb{animation:bigTB .4s steps(1) infinite}
@keyframes bigTA{0%{opacity:1}50%{opacity:0}}@keyframes bigTB{0%{opacity:0}50%{opacity:1}}
.bigG svg{width:74px;height:96px}.bigScene .eduC{position:absolute;bottom:4px;width:76px;flex:none;margin:0}.bigScene .eduC.dim{opacity:.9;transform:scale(.94)}.bigScene #eduCk{right:4px}.bigScene .bigL{left:4px}.bigScene .eduC b{display:inline-block;background:#ffffffD9;border-radius:999px;padding:0 6px;font-size:11px;color:#1F2A44}.bigCap{margin-top:8px;min-height:64px}.bigCap .who{font-size:.8em}.bigCap .who.g{color:#0F766E}.bigCap .who.c{color:#2563EB}.bigCap.sm{font-size:17px}
.bigHome{background:#FFF7ED;border-radius:16px;padding:12px 14px;font-size:17px;line-height:1.4;margin-top:8px}.bigHome li{margin:4px 0}.bigHome li.gu{color:#991B1B;font-weight:800}
@media (prefers-reduced-motion: reduce){.eduC.talk .bigKid img.ta,.eduC.talk .bigKid img.tb{animation:none}}
</style>`)}
const T=(o,f)=>{const te=typeof LLANG!=='undefined'&&LLANG==='te';return te&&o[f+'_te']!=null?o[f+'_te']:o[f==='k'?'k_en':f]};
function kidHTML(kid,pose){const n=kid==='d'?'ditya':'yuvaan',p=pose||'idle';
 return `<div class="bigKid"><img class="p" src="chars/${n}_${p}.png" alt=""><img class="t ta" src="chars/${n}_talkA.png" alt=""><img class="t tb" src="chars/${n}_talkB.png" alt=""></div>`}
function carry(L,i,f){for(let k=Math.min(i,L.length-1);k>=0;k--)if(L[k]&&L[k][f]!=null)return L[k][f];return null}
function sceneHTML(bg,pic,kw,cnt,who){const P=BIG_PLACE[bg]||BIG_PLACE.room;
 return `<div class="bigScene" id="eduBoard" onclick="eduStep(1)">${BIG_BG[bg]||BIG_BG.room}<div class="pl">${P[0]} ${esc(eT(P[1],P[2]))}</div>${cnt?`<div class="cnt">${cnt}</div>`:''}
 ${pic?`<div class="pic">${pic}</div>`:''}${who||''}${kw?`<div class="kw">${eduCapHTML(kw)}</div>`:''}</div>`}
/* the middle of the lesson screen for a "big" lesson (every section but ✅ Check me, which edu.js draws) */
window.eduBigMid=function(E){bigCss();const l=E.l,kid=l.kid==='d'?'d':'y',dit=CHILD&&CHILD.id==='ditya';
 if(E.sec==='home'&&l.home){const h=l.home,stp=T(h,'steps')||[],need=T(h,'need')||[];
  return sceneHTML(h.bg||'living',h.pic||null,'🔬 '+T(h,'t'),'')+`<div class="bigHome"><b>${eT('You need','కావాల్సినవి')}:</b><ul>${need.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><b>${eT('Steps','చేసే విధానం')}:</b><ol>${stp.map(x=>`<li${/^👨‍👩‍👧/.test(x)?' class="gu"':''}>${esc(x)}</li>`).join('')}</ol>
  <div class="eduGU">👨‍👩‍👧 ${esc(T(h,'grownup')||eT('Do it with a grown-up nearby.','పెద్దవాళ్ళు దగ్గర ఉండగా చేయి.'))}</div></div>`}
 const L=eduLines(),s=L[E.i]||{},last=E.i>=L.length-1,bg=carry(L,E.i,'bg')||carry(l.steps||[],99,'bg')||'room',pic=carry(L,E.i,'pic'),kw=s.k_en?T(s,'k'):'';
 const kn=kid==='d'?'Ditya':'Yuvaan',kn_te=kid==='d'?'దిత్య':'యువాన్',pose=s.p||(s.w===kid?'think':'idle');
 const cap=eT(s.en,s.te)||'',who=`<div class="eduC bigL${s.w===kid?'':' dim'}" id="eduC${kid}">${kidHTML(kid,pose)}<b>${eT(kn,kn_te)}</b></div><div class="eduC bigG${s.w==='k'?'':' dim'}" id="eduCk">${BIG_GUIDE}<b>${eT('Tara aunty','తార ఆంటీ')}</b></div>`;
 return sceneHTML(bg,pic,kw,`${E.i+1} / ${L.length}`,who)
 +`<div class="eduCap bigCap${dit?' k':''}${cap.length>150?' sm':''}" id="eduCap"><span><b class="who ${s.w==='k'?'g':'c'}">${s.w==='k'?eT('Tara aunty','తార ఆంటీ'):eT(kn,kn_te)}:</b> ${eduCapHTML(cap)}</span></div>
 <div class="eduNav"><button class="ghost" onclick="eduStep(-1)" ${E.i?'':'disabled'}>◀ ${eT('Back','వెనక్కి')}</button>${last?(E.sec==='steps'?`<button class="primary" onclick="eduGo('check')">✅ ${eT('Check me','నన్ను పరీక్షించు')}</button>`:`<button class="primary" onclick="eduGo('steps')">↩ ${eT('Lesson','పాఠం')}</button>`):`<button class="primary" onclick="eduStep(1)">${eT('Next step','తర్వాత')} ▶</button>`}</div>`};
/* ▶ Listen on the Try-at-home page: title + steps, in the chosen language */
window.eduBigHomeSay=function(){const E=EDV;if(!E)return;const h=E.l.home,te=LLANG==='te'&&h.t_te;return eduSpeak([T(h,'t')].concat(T(h,'steps')||[]).join('. ').replace(/👨‍👩‍👧/g,''),null,te?'te':'en')};
})();
