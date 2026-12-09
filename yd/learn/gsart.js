/* Good stories – picture-book drawings for Ditya (Fri 4/12/26). Original flat drawings, ₹0, no files to load.
   A page picture = list of parts: [name, x, y, scale, opts] drawn on a 400×260 board.
   opts: {f:1 flip, m:'happy|sad|angry|scared|calm|surprised|cry', a:'bob|sway|walk|shake|pulse|ride|glow'} */
(function(){
const SK='#f1c27d',SK2='#d9a066',HAIR='#3b2a1a',OUT='#4a3426';
const MOUTH={happy:'M-5 4 Q0 9 5 4',calm:'M-4 5 Q0 7 4 5',sad:'M-5 7 Q0 2 5 7',angry:'M-5 7 L5 6',scared:'M-3 5 Q0 1 3 5 Q0 9 -3 5Z',surprised:'M-2.5 5a2.5 3 0 1 0 5 0a2.5 3 0 1 0 -5 0',cry:'M-5 7 Q0 2 5 7'};
function face(m,skin){m=m||'calm';const brow=m==='angry'?'<path d="M-9 -7 L-3 -4 M9 -7 L3 -4" stroke="'+OUT+'" stroke-width="1.8"/>':m==='sad'||m==='cry'||m==='scared'?'<path d="M-9 -4 L-3 -6 M9 -4 L3 -6" stroke="'+OUT+'" stroke-width="1.5"/>':'<path d="M-9 -6 Q-6 -8 -3 -6 M9 -6 Q6 -8 3 -6" stroke="'+OUT+'" stroke-width="1.3" fill="none"/>';
 const eyes=m==='happy'?'<path d="M-8 -1 Q-6 -4 -4 -1 M8 -1 Q6 -4 4 -1" stroke="#222" stroke-width="1.6" fill="none"/>':'<circle cx="-6" cy="-1" r="1.8" fill="#222"/><circle cx="6" cy="-1" r="1.8" fill="#222"/>';
 const tear=m==='cry'?'<path d="M-7 2 q-1.5 4 0 5 q1.5 -1 0 -5z" fill="#6ec6ff"/>':'';
 const cheek=m==='happy'?'<circle cx="-9" cy="4" r="2.5" fill="#f19c9c" opacity=".6"/><circle cx="9" cy="4" r="2.5" fill="#f19c9c" opacity=".6"/>':'';
 return brow+eyes+tear+cheek+'<path d="'+MOUTH[m]+'" stroke="#7a2e2e" stroke-width="1.8" fill="'+(m==='scared'||m==='surprised'?'#7a2e2e':'none')+'" stroke-linecap="round"/>'}
function head(o,skin){return '<circle r="15" fill="'+(skin||SK)+'" stroke="'+OUT+'" stroke-width="1.2"/>'+face(o.m,skin)}
/* person body: robe colour, height ~90 from feet (0) to head top (-95) */
function person(o,c){const arm=o.arm||'down';
 const arms=arm==='up'?'<path d="M-14 -52 L-26 -78 M14 -52 L26 -78" stroke="'+c.robe+'" stroke-width="7" stroke-linecap="round"/><circle cx="-26" cy="-80" r="4" fill="'+(c.skin||SK)+'"/><circle cx="26" cy="-80" r="4" fill="'+(c.skin||SK)+'"/>':
  arm==='point'?'<path d="M-14 -52 L-20 -30 M14 -52 L34 -58" stroke="'+c.robe+'" stroke-width="7" stroke-linecap="round"/><circle cx="36" cy="-58" r="4" fill="'+(c.skin||SK)+'"/>':
  arm==='hold'?'<path d="M-14 -52 L-4 -38 M14 -52 L4 -38" stroke="'+c.robe+'" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-37" r="4.5" fill="'+(c.skin||SK)+'"/>':
  arm==='namaste'?'<path d="M-14 -52 L-2 -46 M14 -52 L2 -46" stroke="'+c.robe+'" stroke-width="7" stroke-linecap="round"/><path d="M-2 -52 L0 -40 L2 -52Z" fill="'+(c.skin||SK)+'"/>':
  '<path d="M-14 -52 L-18 -28 M14 -52 L18 -28" stroke="'+c.robe+'" stroke-width="7" stroke-linecap="round"/><circle cx="-18" cy="-26" r="4" fill="'+(c.skin||SK)+'"/><circle cx="18" cy="-26" r="4" fill="'+(c.skin||SK)+'"/>';
 return '<rect x="-10" y="-12" width="7" height="12" fill="#6d4c41"/><rect x="3" y="-12" width="7" height="12" fill="#6d4c41"/>'+
  '<path d="M-16 -58 Q0 -64 16 -58 L22 -10 Q0 -4 -22 -10Z" fill="'+c.robe+'" stroke="'+OUT+'" stroke-width="1.2"/>'+(c.sash?'<path d="M-15 -34 L17 -38 L17 -31 L-15 -27Z" fill="'+c.sash+'"/>':'')+arms+
  '<g transform="translate(0,-76)">'+head(o,c.skin)+(c.hat||'')+(c.extra||'')+'</g>'}
const P={};
P.akbar=o=>person(o,{robe:'#7b3fa0',sash:'#f2c14e',hat:'<path d="M-15 -8 L-14 -24 L-7 -16 L0 -28 L7 -16 L14 -24 L15 -8Z" fill="#f2c14e" stroke="#b8860b" stroke-width="1"/><circle cy="-20" r="2.5" fill="#e53935"/>',extra:'<path d="M-12 9 Q-6 12 0 11 Q6 12 12 9 Q8 22 0 24 Q-8 22 -12 9Z" fill="'+HAIR+'"/><path d="M-7 2.5 Q0 0.5 7 2.5" stroke="'+HAIR+'" stroke-width="2.2" fill="none"/>'});
P.birbal=o=>person(o,{robe:'#f6efe1',sash:'#e67e22',hat:'<path d="M-16 -6 Q-17 -22 0 -24 Q17 -22 16 -6 Q0 -12 -16 -6Z" fill="#e67e22" stroke="#a0521d" stroke-width="1"/><circle cx="0" cy="-17" r="3" fill="#fff59d"/>',extra:'<path d="M-8 3 Q-4 0 0 3 Q4 0 8 3" stroke="'+HAIR+'" stroke-width="2.5" fill="none"/>'});
P.guard=o=>person(Object.assign({arm:'hold'},o),{robe:'#3949ab',sash:'#c62828',hat:'<path d="M-15 -6 Q0 -26 15 -6Z" fill="#c62828"/>',extra:'<path d="M-8 3 Q0 0 8 3" stroke="'+HAIR+'" stroke-width="3" fill="none"/>'})+'<line x1="0" y1="0" x2="0" y2="-118" stroke="#6d4c41" stroke-width="3"/><path d="M-5 -116 L0 -130 L5 -116Z" fill="#b0bec5"/>';
P.doctor=o=>person(o,{robe:'#ffffff',sash:'#26a69a',hat:'<path d="M-15 -8 Q0 -22 15 -8Z" fill="#26a69a"/>',extra:'<path d="M-10 8 Q0 18 10 8" stroke="#eee" stroke-width="4" fill="none"/>'});
P.villager=o=>person(o,{robe:o.c||'#8d6e63',skin:SK2,sash:o.c2||'#43a047',hat:'<path d="M-15 -9 Q0 -20 15 -9" stroke="#2e7d32" stroke-width="5" fill="none"/>'});
P.villager2=o=>person(o,{robe:o.c||'#ef6c00',skin:SK2,sash:'#fdd835',hat:'<path d="M-15 -4 Q-14 -22 0 -21 Q14 -22 15 -4 Q8 -14 0 -14 Q-8 -14 -15 -4Z" fill="'+HAIR+'"/><circle cx="10" cy="-14" r="4" fill="#e91e63"/>'});
P.oldman=o=>person(Object.assign({arm:'hold'},o),{robe:'#a1887f',skin:SK2,hat:'<path d="M-14 -8 Q0 -22 14 -8" stroke="#eee" stroke-width="5" fill="none"/>',extra:'<path d="M-11 6 Q0 26 11 6 Q8 15 0 17 Q-8 15 -11 6Z" fill="#eceff1"/>'})+'<line x1="20" y1="0" x2="16" y2="-60" stroke="#795548" stroke-width="4" stroke-linecap="round"/>';
P.mother=o=>person(o,{robe:'#d81b60',sash:'#ffd54f',hat:'<path d="M-15 -4 Q-14 -22 0 -21 Q14 -22 15 -4 Q8 -14 0 -14 Q-8 -14 -15 -4Z" fill="'+HAIR+'"/>'});
P.boy=o=>'<g transform="scale(.8)">'+person(o,{robe:'#29b6f6',sash:'#fff',hat:'<path d="M-15 -6 Q-12 -20 0 -20 Q12 -20 15 -6 Q6 -12 -15 -6Z" fill="'+HAIR+'"/>'})+'</g>';
P.horse=o=>'<path d="M-40 -40 Q-10 -55 30 -44 L44 -62 Q52 -70 58 -60 L56 -44 Q46 -40 42 -30 L40 -28 Q10 -20 -36 -24 Q-48 -30 -40 -40Z" fill="#8d5524" stroke="'+OUT+'" stroke-width="1.5"/><path d="M44 -66 L40 -76 L48 -68Z" fill="#8d5524"/><circle cx="50" cy="-58" r="2" fill="#222"/><path d="M42 -64 Q30 -60 34 -48" stroke="#3e2723" stroke-width="5" fill="none"/><path d="M-40 -38 Q-56 -30 -52 -14" stroke="#3e2723" stroke-width="5" fill="none"/>'+
 '<g class="gsLeg"><rect x="-34" y="-26" width="7" height="26" fill="#6d3b16"/><rect x="24" y="-28" width="7" height="28" fill="#6d3b16"/></g><g class="gsLeg2"><rect x="-22" y="-26" width="7" height="26" fill="#6d3b16"/><rect x="12" y="-28" width="7" height="28" fill="#6d3b16"/></g><path d="M-14 -46 Q0 -52 14 -46 L12 -38 L-12 -38Z" fill="#c62828"/>';
P.rider=o=>P.horse(o)+'<g transform="translate(-2,-24) scale(.82)">'+P.akbar({m:o.m,arm:'hold'})+'</g><path d="M-22 -50 Q0 -58 22 -50 L20 -34 L-20 -34Z" fill="#c62828" stroke="#f2c14e" stroke-width="2"/><path d="M-8 -36 L-12 -22 M8 -36 L12 -22" stroke="#7b3fa0" stroke-width="6" stroke-linecap="round"/>';
P.deer=o=>'<path d="M-24 -26 Q0 -36 22 -28 L30 -42 Q36 -48 40 -40 L36 -30 Q30 -24 24 -18 Q0 -12 -22 -16Z" fill="'+(o.c||'#c68642')+'"/><path d="M33 -46 l-4 -10 m4 10 l4 -10 m-2 4 l4 -2" stroke="#6d4c41" stroke-width="2"/><circle cx="36" cy="-38" r="1.6" fill="#222"/><g fill="#fff" opacity=".8"><circle cx="-6" cy="-26" r="2"/><circle cx="4" cy="-28" r="2"/><circle cx="-14" cy="-22" r="2"/></g><g class="gsLeg"><rect x="-18" y="-18" width="4" height="18" fill="#8d5524"/><rect x="16" y="-20" width="4" height="20" fill="#8d5524"/></g><g class="gsLeg2"><rect x="-10" y="-18" width="4" height="18" fill="#8d5524"/><rect x="8" y="-20" width="4" height="20" fill="#8d5524"/></g>';
P.tree=o=>'<rect x="-7" y="-60" width="14" height="60" fill="#795548"/><circle cy="-80" r="34" fill="'+(o.c||'#2e7d32')+'"/><circle cx="-24" cy="-62" r="22" fill="'+(o.c||'#388e3c')+'"/><circle cx="24" cy="-62" r="22" fill="'+(o.c||'#43a047')+'"/>';
P.bush=o=>'<circle cx="-16" cy="-12" r="16" fill="#558b2f"/><circle cx="6" cy="-18" r="20" fill="#689f38"/><circle cx="24" cy="-10" r="13" fill="#558b2f"/>';
P.bird=o=>'<path d="M-10 0 Q0 -10 10 0 Q0 -4 -10 0Z" fill="'+(o.c||'#29b6f6')+'"/><circle cx="8" cy="-4" r="4" fill="'+(o.c||'#29b6f6')+'"/><path d="M12 -4 l5 1 l-5 1Z" fill="#ffa000"/><circle cx="9" cy="-5" r="1" fill="#222"/><path d="M-4 -2 Q-2 -12 4 -4" fill="#0288d1"/>';
P.hut=o=>'<rect x="-34" y="-46" width="68" height="46" fill="#d7a86e" stroke="'+OUT+'"/><path d="M-46 -44 L0 -82 L46 -44Z" fill="#a1887f" stroke="'+OUT+'"/><rect x="-10" y="-30" width="20" height="30" fill="#5d4037"/>';
P.drum=o=>'<g class="gsShake"><rect x="-14" y="-26" width="28" height="26" rx="4" fill="#c62828"/><ellipse cy="-26" rx="14" ry="5" fill="#ffe0b2"/><path d="M-14 -18 L14 -8 M14 -18 L-14 -8" stroke="#ffd54f" stroke-width="2"/></g>';
P.diya=o=>'<path d="M-12 0 Q0 8 12 0 Q10 -6 -10 -6Z" fill="#a0522d"/><path d="M0 -6 Q-5 -16 0 -24 Q5 -16 0 -6Z" fill="#ffb300" class="gsGlow"/>';
P.flowers=o=>'<g>'+[[-12,0,'#ff7043'],[0,-6,'#ffca28'],[12,0,'#ec407a'],[-6,6,'#ffa726'],[6,6,'#fdd835']].map(f=>'<circle cx="'+f[0]+'" cy="'+f[1]+'" r="5" fill="'+f[2]+'"/>').join('')+'</g>';
P.garland=o=>'<path d="M-14 0 Q0 22 14 0" stroke="#ff9800" stroke-width="6" fill="none" stroke-dasharray="2 3"/>';
P.apple=o=>'<circle r="12" fill="#e53935"/><path d="M0 -12 q2 -6 6 -6" stroke="#5d4037" stroke-width="2" fill="none"/><path d="M2 -14 q8 -6 10 2 q-8 2 -10 -2Z" fill="#43a047"/>';
P.knife=o=>'<rect x="-14" y="-2.5" width="12" height="5" rx="2" fill="#6d4c41"/><path d="M-2 -3 L20 -1 L20 1 L-2 3Z" fill="#cfd8dc"/>';
P.hand=o=>'<path d="M-20 10 L-10 -10 Q0 -14 6 -8 L20 -20 Q26 -22 26 -16 L14 0 Q10 12 -4 14Z" fill="'+SK+'" stroke="'+OUT+'"/>'+(o.band?'<rect x="14" y="-22" width="12" height="9" rx="3" transform="rotate(-40 20 -17)" fill="#fff" stroke="#bbb"/>':'<circle cx="23" cy="-15" r="3" fill="#e53935"/>');
P.bars=o=>'<rect x="-50" y="-110" width="100" height="110" fill="none" stroke="#546e7a" stroke-width="5"/>'+[-30,-10,10,30].map(x=>'<line x1="'+x+'" y1="-110" x2="'+x+'" y2="0" stroke="#546e7a" stroke-width="5"/>').join('');
P.coins=o=>'<path d="M-16 0 Q-20 -22 -6 -26 L6 -26 Q20 -22 16 0Z" fill="#8d6e63"/><path d="M-6 -26 L0 -32 L6 -26" stroke="#5d4037" stroke-width="2" fill="none"/><g fill="#ffd54f" stroke="#c49000"><circle cx="20" cy="-4" r="5"/><circle cx="26" cy="-2" r="5"/><circle cx="23" cy="-9" r="5"/></g>';
P.throne=o=>'<rect x="-26" y="-70" width="52" height="70" rx="6" fill="#b71c1c" stroke="#f2c14e" stroke-width="3"/><path d="M-26 -70 Q0 -96 26 -70" fill="#f2c14e"/>';
P.heart=o=>'<path d="M0 6 L-12 -6 Q-16 -14 -8 -16 Q-2 -16 0 -10 Q2 -16 8 -16 Q16 -14 12 -6Z" fill="#e53935"/>';
P.bulb=o=>'<circle cy="-14" r="14" fill="#fff59d" stroke="#f9a825" stroke-width="2" class="gsGlow"/><rect x="-6" y="0" width="12" height="8" fill="#9e9e9e"/>';
P.sun=o=>'<circle r="20" fill="#ffca28"/>'+[0,45,90,135,180,225,270,315].map(a=>'<line x1="0" y1="-26" x2="0" y2="-34" stroke="#ffca28" stroke-width="4" transform="rotate('+a+')"/>').join('');
P.moon=o=>'<path d="M8 -18 A20 20 0 1 0 8 18 A15 15 0 1 1 8 -18Z" fill="#fff9c4"/>';
P.ring=o=>'<circle r="8" fill="none" stroke="#ffc107" stroke-width="4"/><circle cy="-9" r="4" fill="#e53935"/>';
P.stick=o=>'<line x1="-20" y1="0" x2="20" y2="-30" stroke="#795548" stroke-width="5" stroke-linecap="round"/>';
P.road=o=>'<path d="M-200 0 L200 0" stroke="none"/>';
P.cat=o=>'<ellipse cx="0" cy="-14" rx="22" ry="14" fill="#9e9e9e"/><circle cx="20" cy="-30" r="12" fill="#9e9e9e"/><path d="M12 -38 L10 -54 L18 -42 M28 -38 L30 -54 L22 -42" fill="#9e9e9e" stroke="#9e9e9e" stroke-width="3"/><circle cx="16" cy="-31" r="1.8" fill="#222"/><circle cx="24" cy="-31" r="1.8" fill="#222"/><path d="M-22 -14 Q-36 -30 -28 -40" stroke="#9e9e9e" stroke-width="5" fill="none"/>';
P.vulture=o=>'<ellipse cy="-24" rx="18" ry="24" fill="#6d4c41"/><circle cy="-52" r="10" fill="#f48fb1"/><path d="M8 -52 l10 4 l-10 2Z" fill="#ffb300"/><circle cx="4" cy="-54" r="1.6" fill="#222"/><path d="M-6 -44 Q0 -38 6 -44" stroke="#fff" stroke-width="5" fill="none"/>';
P.nest=o=>'<path d="M-22 0 Q0 14 22 0 Q14 -8 -14 -8Z" fill="#8d6e63" stroke="#5d4037"/>'+(o.empty?'':'<circle cx="-6" cy="-8" r="6" fill="#fff59d"/><circle cx="6" cy="-8" r="6" fill="#fff59d"/>');
P.feather=o=>'<path d="M0 0 Q-6 -14 0 -26 Q6 -14 0 0Z" fill="#b0bec5"/><line x1="0" y1="2" x2="0" y2="-24" stroke="#78909c"/>';
P.grass=o=>'<path d="M-40 0 Q-20 -30 0 0 Q20 -30 40 0Z" fill="#e6c36a"/>';
P.cart=o=>'<rect x="-30" y="-30" width="60" height="20" fill="#a1887f"/><circle cx="-18" cy="-8" r="9" fill="#5d4037"/><circle cx="18" cy="-8" r="9" fill="#5d4037"/>';
P.incense=o=>'<line x1="0" y1="0" x2="0" y2="-26" stroke="#6d4c41" stroke-width="2"/><path d="M0 -28 q-6 -8 0 -14 q6 -8 0 -16" stroke="#bdbdbd" stroke-width="2" fill="none" class="gsSway"/>';
P.necklace=o=>'<path d="M-16 -10 Q0 16 16 -10" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="1 5" stroke-linecap="round"/>';
P.dreambubble=o=>'<ellipse rx="44" ry="30" fill="#fff" opacity=".9"/><circle cx="-34" cy="34" r="7" fill="#fff" opacity=".9"/><circle cx="-44" cy="46" r="4" fill="#fff" opacity=".9"/>';
P.tooth=o=>'<path d="M-8 -10 Q0 -14 8 -10 L6 8 L2 4 L0 10 L-2 4 L-6 8Z" fill="#fff" stroke="#90a4ae"/>';
P.text=o=>'<text font-size="'+(o.size||28)+'" text-anchor="middle" font-weight="800" fill="'+(o.c||'#fff')+'" stroke="#0006" stroke-width=".6">'+(o.t||'')+'</text>';
P.chakra=o=>'<g class="gsSpin"><circle r="10" fill="none" stroke="#fff" stroke-width="2"/></g>';
/* backgrounds 400×260 */
const B={};
B.palace='<rect width="400" height="260" fill="#f3e5f5"/><rect y="190" width="400" height="70" fill="#d7b98e"/><path d="M0 190 L400 190" stroke="#b08d57" stroke-width="3"/>'+[30,110,290,370].map(x=>'<rect x="'+(x-10)+'" y="30" width="20" height="160" fill="#e1bee7" stroke="#ba68c8"/><rect x="'+(x-16)+'" y="24" width="32" height="10" fill="#ba68c8"/>').join('')+'<path d="M140 40 Q200 0 260 40 L260 190 L140 190Z" fill="#fce4ec" stroke="#ba68c8"/><rect x="0" y="0" width="400" height="14" fill="#8e24aa"/><g fill="#f2c14e">'+[50,100,150,200,250,300,350].map(x=>'<path d="M'+x+' 14 l8 12 l-16 0Z"/>').join('')+'</g>';
B.court=B.palace;
B.forest='<rect width="400" height="260" fill="#c8e6c9"/><rect y="200" width="400" height="60" fill="#7cb342"/>'+[[20,200,1.1,'#1b5e20'],[90,205,.9,'#2e7d32'],[330,200,1.2,'#1b5e20'],[390,205,.8,'#2e7d32'],[250,210,.7,'#33691e']].map(t=>'<g transform="translate('+t[0]+','+t[1]+') scale('+t[2]+')" opacity=".9">'+P.tree({c:t[3]})+'</g>').join('');
B.village='<rect width="400" height="260" fill="#fff3e0"/><circle cx="340" cy="50" r="24" fill="#ffca28"/><rect y="195" width="400" height="65" fill="#c5a572"/><g transform="translate(60,195) scale(.9)">'+P.hut({})+'</g><g transform="translate(345,195) scale(.8)">'+P.hut({})+'</g><g transform="translate(200,198) scale(.6)">'+P.tree({})+'</g>';
B.jail='<rect width="400" height="260" fill="#cfd8dc"/><rect y="200" width="400" height="60" fill="#90a4ae"/>'+[0,1,2,3,4,5,6,7].map(i=>'<rect x="'+(i*50)+'" y="0" width="50" height="200" fill="none" stroke="#b0bec5"/>').join('')+'<rect x="150" y="40" width="40" height="30" fill="#455a64"/>';
B.garden='<rect width="400" height="260" fill="#e3f2fd"/><rect y="190" width="400" height="70" fill="#9ccc65"/><circle cx="60" cy="50" r="26" fill="#ffca28"/>'+[[40,195],[360,195]].map(t=>'<g transform="translate('+t[0]+','+t[1]+') scale(.8)">'+P.tree({})+'</g>').join('')+[90,150,250,310].map(x=>'<g transform="translate('+x+',220) scale(.7)">'+P.flowers({})+'</g>').join('');
B.night='<rect width="400" height="260" fill="#1a237e"/><rect y="200" width="400" height="60" fill="#283593"/>'+[[40,30],[120,60],[200,20],[280,50],[360,30],[330,90],[80,100]].map(s=>'<circle cx="'+s[0]+'" cy="'+s[1]+'" r="2" fill="#fff" class="gsTw"/>').join('')+'<g transform="translate(340,50)">'+P.moon({})+'</g>';
B.room='<rect width="400" height="260" fill="#ffe0b2"/><rect y="195" width="400" height="65" fill="#a1887f"/><rect x="40" y="40" width="70" height="60" fill="#81d4fa" stroke="#6d4c41" stroke-width="5"/><line x1="75" y1="40" x2="75" y2="100" stroke="#6d4c41" stroke-width="4"/>';
B.darkroom='<rect width="400" height="260" fill="#263238"/><rect y="200" width="400" height="60" fill="#37474f"/>';
B.river='<rect width="400" height="260" fill="#e1f5fe"/><rect y="170" width="400" height="90" fill="#4fc3f7"/><path d="M0 190 Q50 180 100 190 T200 190 T300 190 T400 190" stroke="#fff" stroke-width="3" fill="none" class="gsSway"/>';
B.sky='<rect width="400" height="260" fill="#90caf9"/><ellipse cx="80" cy="60" rx="40" ry="16" fill="#fff"/><ellipse cx="300" cy="90" rx="50" ry="18" fill="#fff"/>';
const CSS='<style>.gsBob{animation:gsBob 2.4s ease-in-out infinite}.gsSwayA{animation:gsSw 3s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom center}.gsWalk{animation:gsWalk 6s ease-in-out infinite}.gsRide .gsLeg,.gsWalk .gsLeg{animation:gsLg .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:top}.gsRide .gsLeg2,.gsWalk .gsLeg2{animation:gsLg .5s ease-in-out infinite alternate-reverse;transform-box:fill-box;transform-origin:top}.gsRide{animation:gsRide 5s ease-in-out infinite}.gsShakeA,.gsShake{animation:gsSh .35s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}.gsPulse{animation:gsPu 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.gsGlow{animation:gsGl 1.2s ease-in-out infinite alternate}.gsTw{animation:gsGl 1.8s ease-in-out infinite alternate}.gsSway{animation:gsSw 3s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom}'+
 '@keyframes gsBob{50%{transform:translateY(-5px)}}@keyframes gsSw{50%{transform:rotate(3deg)}}@keyframes gsWalk{0%,100%{transform:translateX(-14px)}50%{transform:translateX(14px)}}@keyframes gsRide{0%,100%{transform:translate(-18px,0)}25%{transform:translate(-6px,-3px)}50%{transform:translate(10px,0)}75%{transform:translate(18px,-3px)}}@keyframes gsLg{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}@keyframes gsSh{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}@keyframes gsPu{50%{transform:scale(1.12)}}@keyframes gsGl{from{opacity:.55}to{opacity:1}}'+
 '@media (prefers-reduced-motion:reduce){[class*=gs]{animation:none!important}}</style>';
const AN={bob:'gsBob',sway:'gsSwayA',walk:'gsWalk',ride:'gsRide',shake:'gsShakeA',pulse:'gsPulse',glow:'gsGlow'};
/* more parts (Fri 4/12/26 batch 2): kings, people, animals, things for all Good stories */
const CROWN=c=>'<path d="M-14 -9 L-13 -25 L-6 -17 L0 -29 L6 -17 L13 -25 L14 -9Z" fill="'+(c||'#f2c14e')+'" stroke="#b8860b" stroke-width="1"/><circle cy="-20" r="2.5" fill="#1e88e5"/>';
const MUST='<path d="M-7 2.5 Q0 0.5 7 2.5" stroke="'+HAIR+'" stroke-width="2.2" fill="none"/>';
P.king=o=>person(o,{robe:o.c||'#c62828',sash:'#f2c14e',hat:CROWN(),extra:MUST});
P.queen=o=>person(o,{robe:o.c||'#ec407a',sash:'#f2c14e',hat:'<path d="M-15 -4 Q-20 18 -14 26 L-10 0Z M15 -4 Q20 18 14 26 L10 0Z" fill="'+HAIR+'"/><path d="M-15 -8 Q0 -22 15 -8 Q0 -14 -15 -8Z" fill="'+HAIR+'"/><g transform="translate(0,2) scale(.8)">'+CROWN('#ffd54f')+'</g>',extra:'<circle cy="-7" r="1.6" fill="#e53935"/>'});
P.man=o=>person(o,{robe:o.c||'#8d6e63',sash:o.c2||null,skin:o.dark?SK2:SK,hat:o.bald?'':'<path d="M-15 -6 Q-15 -18 0 -19 Q15 -18 15 -6 Q0 -11 -15 -6Z" fill="'+(o.t||'#f5f5f5')+'" stroke="#9e9e9e" stroke-width=".8"/>',extra:o.beard?'<path d="M-12 8 Q0 28 12 8 Q0 14 -12 8Z" fill="'+(o.beard===2?'#eee':HAIR)+'"/>':MUST});
P.woman=o=>person(o,{robe:o.c||'#e91e63',sash:o.c2||'#ffca28',skin:o.dark?SK2:SK,hat:'<path d="M-15 -4 Q-18 -18 0 -19 Q18 -18 15 -4 Q8 -12 0 -12 Q-8 -12 -15 -4Z" fill="'+(o.grey?'#bdbdbd':HAIR)+'"/><circle cx="13" cy="-12" r="6" fill="'+(o.grey?'#bdbdbd':HAIR)+'"/>',extra:'<circle cy="-7" r="1.6" fill="#e53935"/>'});
P.girl=o=>'<g transform="scale(.72)">'+person(o,{robe:o.c||'#ab47bc',sash:'#fff59d',hat:'<path d="M-15 -4 Q-17 -19 0 -19 Q17 -19 15 -4 Q0 -12 -15 -4Z" fill="'+HAIR+'"/><path d="M-15 -2 Q-22 10 -18 18 M15 -2 Q22 10 18 18" stroke="'+HAIR+'" stroke-width="5" fill="none" stroke-linecap="round"/>'})+'</g>';
P.sage=o=>person(Object.assign({arm:'namaste'},o),{robe:o.c||'#ef6c00',skin:SK2,hat:'<path d="M-14 -6 Q0 -30 14 -6 Q0 -14 -14 -6Z" fill="'+(o.c2||'#eeeeee')+'"/><path d="M-4 -10 h8" stroke="#fff" stroke-width="2"/>',extra:'<path d="M-12 7 Q0 34 12 7 Q0 13 -12 7Z" fill="#eeeeee"/><path d="M-7 2.5 Q0 0.5 7 2.5" stroke="#eee" stroke-width="2.4" fill="none"/>'});
P.soldier=o=>P.guard(o);
P.demon=o=>person(Object.assign({arm:'up'},o),{robe:'#4e342e',sash:'#d32f2f',skin:'#66bb6a',hat:'<path d="M-12 -10 L-18 -28 L-6 -14Z M12 -10 L18 -28 L6 -14Z" fill="#fff8e1" stroke="#8d6e63"/><path d="M-14 -6 Q0 -20 14 -6" stroke="#1b1b1b" stroke-width="5" fill="none"/>',extra:'<path d="M-4 6 l1 5 l1 -5 M2 6 l1 5 l1 -5" fill="#fff" stroke="#fff"/>'});
P.ghost=o=>'<path d="M-24 -10 Q-26 -70 0 -76 Q26 -70 24 -10 L16 -18 L8 -6 L0 -18 L-8 -6 L-16 -18Z" fill="#e8eaf6" stroke="#7986cb" stroke-width="1.5" opacity=".95"/><path d="M-22 -40 Q-36 -50 -40 -38 M22 -40 Q36 -50 40 -38" stroke="#c5cae9" stroke-width="7" stroke-linecap="round" fill="none"/><g transform="translate(0,-54)">'+face(o.m||'happy','#e8eaf6')+'</g><path d="M-14 -66 Q0 -80 14 -66" stroke="#9fa8da" stroke-width="4" fill="none"/>';
P.baby=o=>'<ellipse cx="0" cy="-8" rx="16" ry="9" fill="#fff9c4" stroke="#fbc02d"/><circle cx="14" cy="-14" r="8" fill="'+SK+'"/><path d="M11 -14 q1.5 1.5 3 0 M15 -14 q1.5 1.5 3 0" stroke="#222" stroke-width="1" fill="none"/>';
P.cradle=o=>'<path d="M-30 -36 Q0 0 30 -36" fill="#a1887f" stroke="#6d4c41" stroke-width="2"/><path d="M-30 -36 L-30 -70 M30 -36 L30 -70 M-30 -70 L30 -70" stroke="#6d4c41" stroke-width="3"/><g transform="translate(0,-30) scale(.9)">'+P.baby({})+'</g>';
/* animals – face right, feet on y=0 */
const LEGS=(xs,top,h,c)=>'<g class="gsLeg">'+xs.filter((x,i)=>i%2==0).map(x=>'<rect x="'+x+'" y="'+top+'" width="6" height="'+h+'" fill="'+c+'"/>').join('')+'</g><g class="gsLeg2">'+xs.filter((x,i)=>i%2==1).map(x=>'<rect x="'+x+'" y="'+top+'" width="6" height="'+h+'" fill="'+c+'"/>').join('')+'</g>';
const EYE=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="2" fill="#222"/>';
P.buffalo=o=>LEGS([-30,-20,18,26],-22,22,'#37474f')+'<ellipse cx="0" cy="-36" rx="40" ry="22" fill="#455a64"/><path d="M-40 -40 q-12 6 -8 22" stroke="#37474f" stroke-width="4" fill="none"/><ellipse cx="44" cy="-40" rx="14" ry="12" fill="#546e7a"/><path d="M38 -50 Q20 -70 6 -56 M50 -50 Q70 -66 72 -48" stroke="#d7ccc8" stroke-width="5" fill="none" stroke-linecap="round"/>'+EYE(48,-44)+'<ellipse cx="54" cy="-34" rx="5" ry="3" fill="#90a4ae"/>';
P.bull=o=>LEGS([-30,-20,18,26],-22,22,'#e0e0e0')+'<ellipse cx="0" cy="-38" rx="40" ry="20" fill="#f5f5f5" stroke="#bdbdbd"/><path d="M-8 -58 q10 -12 20 0" fill="#f5f5f5" stroke="#bdbdbd"/><ellipse cx="44" cy="-44" rx="13" ry="11" fill="#fafafa" stroke="#bdbdbd"/><path d="M38 -53 L34 -66 M50 -53 L54 -66" stroke="#8d6e63" stroke-width="4" stroke-linecap="round"/>'+EYE(48,-46)+'<path d="M-40 -40 q-12 6 -8 22" stroke="#bdbdbd" stroke-width="3" fill="none"/>';
P.monkey=o=>'<path d="M-14 -20 Q-34 -24 -30 -48 Q-28 -58 -20 -54" stroke="#8d6e63" stroke-width="4" fill="none"/><ellipse cx="0" cy="-24" rx="14" ry="16" fill="#8d6e63"/><path d="M-8 -10 l-4 10 M8 -10 l4 10" stroke="#6d4c41" stroke-width="5" stroke-linecap="round"/><path d="M-10 -34 L-22 '+(o.arm==='up'?'-56':'-20')+' M10 -34 L22 '+(o.arm==='up'?'-56':'-20')+'" stroke="#6d4c41" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-50" r="13" fill="#8d6e63"/><circle cx="-13" cy="-52" r="5" fill="#a1887f"/><circle cx="13" cy="-52" r="5" fill="#a1887f"/><ellipse cx="0" cy="-47" rx="9" ry="8" fill="#ffe0b2"/>'+EYE(-4,-50)+EYE(4,-50)+'<path d="M-4 -44 Q0 -41 4 -44" stroke="#5d4037" stroke-width="1.5" fill="none"/>';
P.lion=o=>LEGS([-26,-16,14,22],-20,20,'#f9a825')+'<ellipse cx="-2" cy="-34" rx="34" ry="17" fill="#fbc02d"/><path d="M-34 -36 Q-50 -40 -48 -56" stroke="#f9a825" stroke-width="4" fill="none"/><circle cx="-48" cy="-56" r="4" fill="#8d4f12"/><circle cx="34" cy="-46" r="20" fill="#bf6f1f"/><circle cx="38" cy="-44" r="12" fill="#fdd835"/>'+EYE(42,-47)+'<path d="M42 -38 q4 3 7 0" stroke="#5d4037" stroke-width="1.5" fill="none"/>';
P.jackal=o=>LEGS([-22,-14,12,18],-16,16,'#a1887f')+'<ellipse cx="0" cy="-26" rx="26" ry="11" fill="#bcaaa4"/><path d="M-24 -28 Q-40 -26 -42 -14" stroke="#bcaaa4" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M20 -30 L40 -44 L50 -32 L28 -24Z" fill="#bcaaa4"/><path d="M30 -40 L28 -54 L36 -44Z" fill="#a1887f"/>'+EYE(38,-38)+'<circle cx="50" cy="-33" r="2" fill="#222"/>'+(o.mane?'<circle cx="28" cy="-34" r="13" fill="#bf6f1f" opacity=".85"/>':'');
P.mongoose=o=>LEGS([-16,-10,10,14],-10,10,'#8d6e63')+'<ellipse cx="0" cy="-16" rx="22" ry="8" fill="#a1887f"/><path d="M-20 -16 Q-40 -12 -44 -4" stroke="#a1887f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M18 -20 L34 -22 L22 -12Z" fill="#a1887f"/>'+EYE(26,-20)+'<circle cx="34" cy="-22" r="1.6" fill="#222"/>';
P.snake=o=>'<path d="M-40 -6 Q-28 -18 -16 -6 T8 -6 T24 -20 L24 -34" stroke="#43a047" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="28" cy="-38" rx="10" ry="7" fill="#43a047"/>'+EYE(31,-40)+'<path d="M38 -38 l6 -2 m-6 2 l6 2" stroke="#e53935" stroke-width="1.5"/>';
P.swan=o=>'<path d="M-30 -10 Q-34 -34 -6 -30 Q16 -28 18 -14 Q10 -2 -18 -4Z" fill="'+(o.c||'#fff8e1')+'" stroke="#e0c068" stroke-width="1.5"/><path d="M14 -20 Q22 -46 10 -54 Q4 -58 6 -50" stroke="'+(o.c||'#fff8e1')+'" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M4 -54 l-8 2 l8 3Z" fill="#ff8f00"/>'+EYE(8,-54)+(o.gold?'<path d="M-24 -18 Q-6 -24 8 -16" stroke="#ffca28" stroke-width="3" fill="none"/>':'');
P.elephant=o=>LEGS([-28,-16,14,26],-26,26,'#78909c')+'<ellipse cx="0" cy="-48" rx="42" ry="28" fill="#90a4ae"/><circle cx="40" cy="-58" r="20" fill="#90a4ae"/><ellipse cx="30" cy="-56" rx="10" ry="14" fill="#78909c"/><path d="M56 -52 Q66 -28 58 -8" stroke="#90a4ae" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M50 -44 l10 4" stroke="#fff" stroke-width="3"/>'+EYE(46,-62);
P.parrot=o=>'<ellipse cx="0" cy="-18" rx="9" ry="15" fill="#43a047"/><path d="M-4 -4 L-10 14 L2 2Z" fill="#2e7d32"/><circle cx="2" cy="-34" r="8" fill="#43a047"/><path d="M8 -36 q8 2 4 8 q-2 -4 -4 -3Z" fill="#e53935"/>'+EYE(4,-36);
P.myna=o=>'<ellipse cx="0" cy="-18" rx="9" ry="14" fill="#5d4037"/><path d="M-4 -4 L-10 12 L2 2Z" fill="#3e2723"/><circle cx="2" cy="-33" r="8" fill="#212121"/><path d="M9 -34 l7 1 l-7 3Z" fill="#fbc02d"/><circle cx="4" cy="-34" r="3" fill="#fbc02d"/>'+EYE(4,-34);
P.tiger=o=>P.lion(o).replace(/#fbc02d/g,'#ff9800').replace('#bf6f1f','#ff9800')+'<g stroke="#3e2723" stroke-width="3"><path d="M-20 -48 l4 10 M-6 -50 l3 12 M8 -50 l2 12"/></g>';
P.cow=o=>P.bull(o).replace('<path d="M-8 -58 q10 -12 20 0" fill="#f5f5f5" stroke="#bdbdbd"/>','')+'<circle cx="-10" cy="-40" r="7" fill="#8d6e63"/><circle cx="12" cy="-32" r="5" fill="#8d6e63"/>';
/* things */
P.pot=o=>'<path d="M-16 -30 Q-26 -10 -14 0 L14 0 Q26 -10 16 -30Z" fill="'+(o.c||'#bf5f2a')+'" stroke="#6d3b1f" stroke-width="1.5"/><rect x="-12" y="-36" width="24" height="7" rx="3" fill="'+(o.c||'#bf5f2a')+'" stroke="#6d3b1f"/>'+(o.water?'<ellipse cy="-34" rx="10" ry="2.5" fill="#4fc3f7"/>':'');
P.bigpot=o=>'<path d="M-40 -60 L-34 0 L34 0 L40 -60Z" fill="#5d4037" stroke="#3e2723" stroke-width="2"/><ellipse cy="-60" rx="40" ry="8" fill="#ffb300"/>'+[-24,-6,12].map(x=>'<circle cx="'+x+'" cy="-66" r="4" fill="#fff59d" class="gsPulse"/>').join('');
P.fire=o=>'<g class="gsGlow"><path d="M-14 0 Q-18 -20 -4 -34 Q-6 -18 4 -22 Q2 -36 12 -44 Q20 -24 14 0Z" fill="#ff7043"/><path d="M-6 0 Q-8 -12 2 -20 Q2 -10 8 -10 Q10 -4 6 0Z" fill="#ffeb3b"/></g>';
P.rock=o=>'<path d="M-34 0 Q-38 -26 -14 -34 Q10 -44 26 -26 Q38 -14 34 0Z" fill="#9e9e9e" stroke="#616161" stroke-width="2"/>';
P.stone=o=>'<ellipse cx="0" cy="-6" rx="9" ry="7" fill="#9e9e9e" stroke="#616161"/>';
P.pit=o=>'<ellipse cx="0" cy="0" rx="60" ry="16" fill="#4e342e"/><ellipse cx="0" cy="-2" rx="48" ry="10" fill="#261a15"/>';
P.mountain=o=>'<path d="M-90 0 L-20 -110 L10 -70 L40 -100 L100 0Z" fill="#8d9db6"/><path d="M-36 -84 L-20 -110 L-6 -88 Q-20 -80 -36 -84Z M30 -86 L40 -100 L50 -84Z" fill="#fff"/>';
P.sword=o=>'<path d="M0 0 L0 -50" stroke="#cfd8dc" stroke-width="5"/><path d="M-9 -8 L9 -8" stroke="#8d6e63" stroke-width="4"/><rect x="-2" y="-8" width="4" height="10" fill="#6d4c41"/>';
P.bow=o=>'<path d="M0 -50 Q22 -25 0 0" stroke="#8d6e63" stroke-width="4" fill="none"/><path d="M0 -50 L0 0" stroke="#eee" stroke-width="1"/>';
P.arrow=o=>'<path d="M-30 0 L30 0" stroke="#6d4c41" stroke-width="3"/><path d="M30 -5 L40 0 L30 5Z" fill="#78909c"/><path d="M-30 0 l-6 -5 M-30 0 l-6 5" stroke="#e53935" stroke-width="3"/>';
P.mango=o=>'<path d="M0 -2 Q-12 -6 -9 -18 Q-4 -26 6 -20 Q12 -12 0 -2Z" fill="'+(o.c||'#ffb300')+'" stroke="#e65100"/><path d="M2 -21 q4 -6 10 -4" stroke="#43a047" stroke-width="3" fill="none"/>';
P.basket=o=>'<path d="M-22 -18 L-16 0 L16 0 L22 -18Z" fill="#c69c6d" stroke="#8d6e63" stroke-width="2"/><path d="M-22 -18 Q0 -46 22 -18" stroke="#8d6e63" stroke-width="3" fill="none"/>'+(o.fruit?'<circle cx="-8" cy="-22" r="6" fill="#ff7043"/><circle cx="6" cy="-23" r="6" fill="#ffca28"/>':'');
P.bowl=o=>'<path d="M-18 -12 Q0 12 18 -12Z" fill="#bcaaa4" stroke="#8d6e63"/><ellipse cy="-12" rx="18" ry="4" fill="'+(o.c||'#fff8e1')+'"/>';
P.boat=o=>'<path d="M-60 -20 L60 -20 L44 0 L-44 0Z" fill="#8d6e63" stroke="#5d4037" stroke-width="2"/><path d="M0 -20 L0 -90" stroke="#5d4037" stroke-width="4"/><path d="M2 -88 L48 -30 L2 -30Z" fill="#fff" stroke="#bdbdbd"/>';
P.bed=o=>'<rect x="-50" y="-24" width="100" height="14" rx="4" fill="#90caf9" stroke="#5c6bc0"/><rect x="-50" y="-10" width="100" height="6" fill="#8d6e63"/><rect x="-50" y="-4" width="6" height="4" fill="#8d6e63"/><rect x="44" y="-4" width="6" height="4" fill="#8d6e63"/><ellipse cx="-38" cy="-28" rx="11" ry="6" fill="#fff"/>';
P.scroll=o=>'<rect x="-16" y="-30" width="32" height="26" fill="#fff8e1" stroke="#d7b98e" stroke-width="2"/><g stroke="#bcaaa4" stroke-width="2"><path d="M-10 -24 h20 M-10 -18 h20 M-10 -12 h14"/></g><rect x="-19" y="-33" width="38" height="5" rx="2" fill="#a1887f"/><rect x="-19" y="-6" width="38" height="5" rx="2" fill="#a1887f"/>';
P.bag=o=>'<path d="M-14 0 Q-20 -18 -8 -24 L8 -24 Q20 -18 14 0Z" fill="#a1887f" stroke="#6d4c41"/><path d="M-8 -24 L-4 -30 L4 -30 L8 -24" stroke="#6d4c41" stroke-width="2" fill="none"/>';
P.axe=o=>'<path d="M0 0 L0 -44" stroke="#8d6e63" stroke-width="4"/><path d="M0 -44 Q16 -46 16 -32 L0 -34Z" fill="#90a4ae"/>';
P.wood=o=>'<g fill="#a1887f" stroke="#6d4c41">'+[0,1,2].map(i=>'<rect x="-26" y="'+(-8-i*8)+'" width="52" height="8" rx="4"/>').join('')+'</g>';
P.star=o=>'<path d="M0 -14 L4 -4 L14 -4 L6 2 L9 12 L0 6 L-9 12 L-6 2 L-14 -4 L-4 -4Z" fill="#ffd54f" class="gsGlow"/>';
P.house=o=>'<rect x="-40" y="-50" width="80" height="50" fill="#ffe0b2" stroke="#8d6e63" stroke-width="2"/><path d="M-50 -48 L0 -84 L50 -48Z" fill="#d84315"/><rect x="-10" y="-30" width="20" height="30" fill="#8d6e63"/>';
P.well=o=>'<ellipse cx="0" cy="-20" rx="30" ry="8" fill="#455a64"/><rect x="-30" y="-20" width="60" height="20" fill="#9e9e9e" stroke="#616161"/><path d="M-26 -20 L-26 -60 M26 -20 L26 -60 M-30 -60 L30 -60" stroke="#6d4c41" stroke-width="4"/>';
P.flag=o=>'<path d="M0 0 L0 -70" stroke="#6d4c41" stroke-width="3"/><path d="M0 -70 L30 -62 L0 -54Z" fill="'+(o.c||'#ff7043')+'" class="gsSwayA"/>';
P.tent=o=>'<path d="M-50 0 L0 -70 L50 0Z" fill="#fff3e0" stroke="#e65100" stroke-width="2"/><path d="M0 -70 L-12 0 L12 0Z" fill="#ffcc80"/>';
P.bubble=o=>'<path d="M-50 -60 Q-50 -90 0 -90 Q50 -90 50 -60 Q50 -34 0 -34 L-16 -20 L-10 -34 Q-50 -34 -50 -60Z" fill="#fff" stroke="#9e9e9e" stroke-width="1.5"/>'+(o.t?'<text x="0" y="-56" text-anchor="middle" font-size="26">'+o.t+'</text>':'');
P.splash=o=>'<g stroke="#4fc3f7" stroke-width="3" fill="none"><path d="M-20 0 Q-24 -16 -14 -22 M0 0 L0 -24 M20 0 Q24 -16 14 -22"/></g><ellipse cx="0" cy="2" rx="30" ry="5" fill="#81d4fa"/>';
P.mud=o=>'<ellipse cx="0" cy="-2" rx="40" ry="9" fill="#6d4c41"/><circle cx="-20" cy="-10" r="4" fill="#6d4c41"/><circle cx="18" cy="-12" r="3" fill="#6d4c41"/>';
B.mountain='<rect width="400" height="260" fill="#e3f2fd"/><g transform="translate(110,200)">'+P.mountain({})+'</g><g transform="translate(300,200) scale(.8)">'+P.mountain({})+'</g><rect y="195" width="400" height="65" fill="#8bc34a"/>';
B.sea='<rect width="400" height="260" fill="#bbdefb"/><rect y="150" width="400" height="110" fill="#1e88e5"/><path d="M0 170 Q40 160 80 170 T160 170 T240 170 T320 170 T400 170" stroke="#e3f2fd" stroke-width="3" fill="none" class="gsSway"/><path d="M0 210 Q40 200 80 210 T160 210 T240 210 T320 210 T400 210" stroke="#90caf9" stroke-width="3" fill="none"/>';
B.nightforest=B.night.replace('#1a237e','#0d1b3e').replace('#283593','#1b2a1b')+[[30,205,1.1],[110,205,.9],[300,205,1.1],[380,205,.9]].map(t=>'<g transform="translate('+t[0]+','+t[1]+') scale('+t[2]+')" opacity=".75">'+P.tree({c:'#1b3a1b'})+'</g>').join('');
B.field='<rect width="400" height="260" fill="#fff8e1"/><circle cx="60" cy="50" r="24" fill="#ffca28"/><rect y="180" width="400" height="80" fill="#cddc39"/>'+[20,70,120,170,220,270,320,370].map(x=>'<path d="M'+x+' 200 l0 -24 M'+(x+8)+' 205 l0 -20" stroke="#827717" stroke-width="2"/>').join('');
B.house=B.room;
B.cave='<rect width="400" height="260" fill="#5d4037"/><path d="M0 0 L400 0 L400 260 L0 260Z M40 260 Q40 60 200 50 Q360 60 360 260Z" fill="#3e2723" fill-rule="evenodd"/><rect y="215" width="400" height="45" fill="#4e342e"/>';

P.temple=o=>'<rect x="-40" y="-50" width="80" height="50" fill="#ffe082" stroke="#e65100" stroke-width="2"/><path d="M-30 -50 L-24 -80 L24 -80 L30 -50Z M-20 -80 L-14 -104 L14 -104 L20 -80Z M-10 -104 L0 -122 L10 -104Z" fill="#ffb74d" stroke="#e65100" stroke-width="1.5"/><rect x="-10" y="-30" width="20" height="30" fill="#6d4c41"/><circle cy="-126" r="4" fill="#ffd54f"/>';
P.goddess=o=>'<circle cy="-50" r="50" fill="#fff59d" opacity=".55" class="gsGlow"/>'+person(Object.assign({arm:'up'},o),{robe:o.c||'#e53935',sash:'#ffd54f',hat:'<path d="M-15 -4 Q-18 -18 0 -19 Q18 -18 15 -4 Q0 -12 -15 -4Z" fill="'+HAIR+'"/>'+CROWN('#ffd54f'),extra:'<circle cy="-7" r="2" fill="#e53935"/>'});
P.lotus=o=>'<ellipse cx="0" cy="0" rx="22" ry="5" fill="#43a047"/><path d="M0 -2 Q-14 -10 -8 -24 Q0 -14 0 -2Z M0 -2 Q14 -10 8 -24 Q0 -14 0 -2Z M0 -2 Q-6 -18 0 -30 Q6 -18 0 -2Z" fill="#f48fb1" stroke="#ad1457" stroke-width="1"/>';
P.cloud=o=>'<g fill="'+(o.c||'#90a4ae')+'"><circle cx="-24" cy="-10" r="16"/><circle cx="0" cy="-20" r="22"/><circle cx="26" cy="-10" r="16"/><rect x="-40" y="-12" width="80" height="14" rx="7"/></g>'+(o.rain?'<g stroke="#4fc3f7" stroke-width="3" class="gsGlow">'+[-30,-14,2,18,34].map(x=>'<path d="M'+x+' 8 l-4 14"/>').join('')+'</g>':'');
P.wall=o=>'<rect x="-60" y="-90" width="120" height="90" fill="#bcaaa4" stroke="#6d4c41" stroke-width="2"/><g stroke="#8d6e63" stroke-width="1">'+[-70,-50,-30,-10].map(y=>'<path d="M-60 '+y+' H60"/>').join('')+'</g>'+(o.hole?'<circle cx="0" cy="-50" r="12" fill="#3e2723"/>':'');
B.temple='<rect width="400" height="260" fill="#fff8e1"/><rect y="200" width="400" height="60" fill="#d7b98e"/><g transform="translate(200,200) scale(1.3)">'+P.temple({})+'</g>';
B.pond='<rect width="400" height="260" fill="#e8f5e9"/><ellipse cx="200" cy="210" rx="210" ry="60" fill="#4fc3f7"/>';
P.ant=o=>'<g fill="#3e2723"><circle cx="-8" cy="-4" r="3"/><circle cx="0" cy="-4" r="3.5"/><circle cx="9" cy="-5" r="4"/></g><path d="M-6 -2 l-3 4 M0 -2 l0 4 M6 -2 l3 4 M11 -8 l4 -5" stroke="#3e2723" stroke-width="1.2"/>';
P.leaf=o=>'<path d="M-24 0 Q0 -22 24 0 Q0 10 -24 0Z" fill="#66bb6a" stroke="#2e7d32"/><path d="M-20 0 L20 0" stroke="#2e7d32"/>';
P.camel=o=>LEGS([-22,-12,14,22],-30,30,'#c8a165')+'<path d="M-30 -30 Q-26 -64 -8 -50 Q2 -72 16 -48 Q22 -36 26 -34 L26 -30Z" fill="#d7b47a"/><path d="M22 -36 Q34 -60 40 -64" stroke="#d7b47a" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="-64" rx="10" ry="6" fill="#d7b47a"/>'+EYE(46,-66);
P.turmeric=o=>'<g fill="#fbc02d">'+[-40,-20,0,20,40].map(x=>'<circle cx="'+x+'" cy="-2" r="3"/>').join('')+'</g>';

/* W29 (Mon 7/12/26): more animals, places and emoji props for Story time */
P.dog=o=>LEGS([-20,-12,12,20],-18,18,o.c2||'#8d6e63')+'<ellipse cx="0" cy="-26" rx="24" ry="11" fill="'+(o.c||'#a1887f')+'"/><path d="M-22 -30 Q-34 -40 -30 -48" stroke="'+(o.c||'#a1887f')+'" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="26" cy="-38" r="12" fill="'+(o.c||'#a1887f')+'"/><ellipse cx="38" cy="-34" rx="7" ry="5" fill="'+(o.c||'#a1887f')+'"/><circle cx="44" cy="-35" r="2.5" fill="#222"/><path d="M18 -46 Q12 -34 18 -28" stroke="'+(o.c2||'#6d4c41')+'" stroke-width="6" fill="none" stroke-linecap="round"/>'+EYE(30,-41);
P.donkey=o=>LEGS([-24,-15,14,23],-24,24,'#757575')+'<ellipse cx="0" cy="-34" rx="30" ry="14" fill="#9e9e9e"/><path d="M-28 -36 Q-38 -30 -36 -16" stroke="#9e9e9e" stroke-width="4" fill="none"/><path d="M22 -40 L34 -64 L48 -58 L36 -36Z" fill="#9e9e9e"/><ellipse cx="46" cy="-56" rx="9" ry="7" fill="#bdbdbd"/><path d="M34 -62 L30 -84 L38 -66Z M38 -62 L40 -84 L44 -64Z" fill="#9e9e9e" stroke="#616161" stroke-width="1"/>'+EYE(41,-62)+(o.load?'<rect x="-18" y="-60" width="34" height="18" rx="4" fill="#d7b47a" stroke="#8d6e63"/>':'');
P.rabbit=o=>'<ellipse cx="0" cy="-12" rx="16" ry="12" fill="'+(o.c||'#f5f5f5')+'" stroke="#bdbdbd"/><circle cx="14" cy="-24" r="9" fill="'+(o.c||'#f5f5f5')+'" stroke="#bdbdbd"/><path d="M10 -32 Q6 -54 12 -54 Q16 -46 14 -32Z M16 -32 Q18 -54 24 -52 Q24 -44 18 -31Z" fill="'+(o.c||'#f5f5f5')+'" stroke="#bdbdbd"/><path d="M12 -48 Q12 -40 13 -34" stroke="#f8bbd0" stroke-width="2"/>'+EYE(17,-25)+'<circle cx="23" cy="-22" r="1.6" fill="#f48fb1"/><circle cx="-16" cy="-14" r="4" fill="#fff"/>';
P.mouse=o=>'<ellipse cx="0" cy="-8" rx="13" ry="8" fill="#9e9e9e"/><path d="M-12 -8 Q-26 -6 -28 -16" stroke="#bdbdbd" stroke-width="2" fill="none"/><path d="M10 -12 L22 -6 L10 -2Z" fill="#9e9e9e"/><circle cx="8" cy="-15" r="5" fill="#bdbdbd"/><circle cx="8" cy="-15" r="2.5" fill="#f8bbd0"/>'+EYE(15,-9)+'<circle cx="22" cy="-6" r="1.5" fill="#f48fb1"/>';
P.fish=o=>'<path d="M-20 0 Q0 -16 20 0 Q0 16 -20 0Z" fill="'+(o.c||'#ff9800')+'"/><path d="M-18 0 L-30 -10 L-30 10Z" fill="'+(o.c||'#ff9800')+'"/>'+EYE(10,-3);
P.tortoise=o=>LEGS([-16,-8,6,12],-6,6,'#8d6e63')+'<path d="M-22 -6 Q0 -36 22 -6Z" fill="#558b2f" stroke="#33691e" stroke-width="1.5"/><path d="M-10 -10 L0 -24 L10 -10" stroke="#33691e" fill="none"/><ellipse cx="28" cy="-10" rx="8" ry="6" fill="#8d6e63"/>'+EYE(31,-12);
P.goat=o=>LEGS([-18,-11,10,17],-18,18,'#6d4c41')+'<ellipse cx="0" cy="-26" rx="22" ry="11" fill="'+(o.c||'#efebe9')+'" stroke="#a1887f"/><path d="M16 -30 L28 -48 L38 -42 L28 -26Z" fill="'+(o.c||'#efebe9')+'" stroke="#a1887f"/><path d="M28 -46 Q20 -60 14 -54 M32 -46 Q30 -60 24 -58" stroke="#795548" stroke-width="2.5" fill="none"/><path d="M34 -40 L34 -32 L37 -38Z" fill="#a1887f"/>'+EYE(30,-42);
P.sheep=o=>LEGS([-16,-9,8,15],-14,14,'#424242')+'<g fill="#fafafa" stroke="#bdbdbd">'+[-16,-6,4,14].map(x=>'<circle cx="'+x+'" cy="-24" r="10"/>').join('')+'<ellipse cx="0" cy="-20" rx="22" ry="10"/></g><ellipse cx="26" cy="-26" rx="8" ry="10" fill="#424242"/>'+'<circle cx="28" cy="-28" r="1.8" fill="#fff"/>';
P.frog=o=>'<ellipse cx="0" cy="-10" rx="18" ry="11" fill="#66bb6a" stroke="#2e7d32"/><circle cx="-8" cy="-20" r="6" fill="#66bb6a" stroke="#2e7d32"/><circle cx="8" cy="-20" r="6" fill="#66bb6a" stroke="#2e7d32"/><circle cx="-8" cy="-21" r="2.5" fill="#222"/><circle cx="8" cy="-21" r="2.5" fill="#222"/><path d="M-8 -6 Q0 0 8 -6" stroke="#1b5e20" fill="none" stroke-width="1.5"/><path d="M-18 -2 l-8 2 M18 -2 l8 2" stroke="#2e7d32" stroke-width="4" stroke-linecap="round"/>';
P.crab=o=>'<ellipse cx="0" cy="-10" rx="18" ry="10" fill="#e53935"/><path d="M-16 -6 l-10 6 M-14 -2 l-8 8 M16 -6 l10 6 M14 -2 l8 8" stroke="#c62828" stroke-width="2.5"/><path d="M-14 -16 Q-26 -28 -18 -32 M14 -16 Q26 -28 18 -32" stroke="#c62828" stroke-width="3" fill="none"/><circle cx="-19" cy="-33" r="5" fill="#e53935"/><circle cx="19" cy="-33" r="5" fill="#e53935"/><circle cx="-5" cy="-18" r="2" fill="#222"/><circle cx="5" cy="-18" r="2" fill="#222"/>';
P.owl=o=>'<ellipse cx="0" cy="-20" rx="14" ry="20" fill="#8d6e63"/><ellipse cx="0" cy="-14" rx="9" ry="12" fill="#d7ccc8"/><circle cx="-6" cy="-30" r="6" fill="#fff"/><circle cx="6" cy="-30" r="6" fill="#fff"/><circle cx="-6" cy="-30" r="3" fill="#222"/><circle cx="6" cy="-30" r="3" fill="#222"/><path d="M-2 -26 L0 -22 L2 -26Z" fill="#ffa000"/><path d="M-12 -38 L-8 -46 L-4 -38 M12 -38 L8 -46 L4 -38" fill="#8d6e63"/>';
P.hen=o=>'<path d="M0 -2 L-4 0 M4 -2 L8 0" stroke="#ffa000" stroke-width="2"/><ellipse cx="0" cy="-14" rx="15" ry="12" fill="'+(o.c||'#fafafa')+'" stroke="#bdbdbd"/><path d="M-14 -16 Q-24 -30 -12 -24" fill="'+(o.c||'#fafafa')+'" stroke="#bdbdbd"/><circle cx="12" cy="-26" r="7" fill="'+(o.c||'#fafafa')+'" stroke="#bdbdbd"/><path d="M8 -32 Q12 -40 16 -32Z" fill="#e53935"/><path d="M18 -26 L24 -24 L18 -22Z" fill="#ffa000"/>'+EYE(14,-27);
P.chick=o=>'<circle cx="0" cy="-8" r="8" fill="#fff176"/><circle cx="6" cy="-15" r="5" fill="#fff176"/><path d="M10 -15 L14 -14 L10 -12Z" fill="#ffa000"/>'+EYE(7,-16);
P.bear=o=>LEGS([-20,-11,10,19],-20,20,'#4e342e')+'<ellipse cx="0" cy="-32" rx="28" ry="18" fill="#5d4037"/><circle cx="28" cy="-44" r="14" fill="#5d4037"/><circle cx="22" cy="-56" r="5" fill="#5d4037"/><circle cx="34" cy="-56" r="5" fill="#5d4037"/><ellipse cx="38" cy="-40" rx="6" ry="5" fill="#a1887f"/><circle cx="42" cy="-41" r="2" fill="#222"/>'+EYE(31,-47);
P.croc=o=>'<path d="M-50 -6 Q-20 -18 20 -14 L56 -10 L56 -4 L20 -2 Q-20 2 -50 -6Z" fill="#558b2f" stroke="#33691e" stroke-width="1.5"/><path d="M22 -8 L54 -7" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/>'+[-30,-15,0].map(x=>'<path d="M'+x+' -14 l4 -6 l4 6" fill="#33691e"/>').join('')+'<circle cx="20" cy="-17" r="4" fill="#c5e1a5"/>'+EYE(21,-17);
P.bee=o=>'<ellipse cx="0" cy="0" rx="9" ry="6" fill="#fdd835" stroke="#222" stroke-width="1"/><path d="M-3 -5 v10 M3 -5 v10" stroke="#222" stroke-width="2"/><ellipse cx="-2" cy="-9" rx="5" ry="4" fill="#e3f2fd" opacity=".9"/><ellipse cx="4" cy="-9" rx="5" ry="4" fill="#e3f2fd" opacity=".9"/>';
P.peacock=o=>'<g>'+[-60,-40,-20,0,20,40,60].map(a=>'<g transform="rotate('+a+')"><path d="M0 -10 Q-8 -50 0 -64 Q8 -50 0 -10Z" fill="#2e7d32"/><circle cy="-56" r="6" fill="#1565c0"/><circle cy="-56" r="3" fill="#fdd835"/></g>').join('')+'</g><ellipse cx="0" cy="-14" rx="10" ry="16" fill="#1565c0"/><circle cx="4" cy="-34" r="7" fill="#1565c0"/><path d="M4 -41 l-2 -7 M6 -41 l2 -7" stroke="#1565c0" stroke-width="1.5"/><path d="M10 -34 L16 -32 L10 -30Z" fill="#ffa000"/>'+EYE(6,-35)+'<path d="M-4 0 v4 M4 0 v4" stroke="#8d6e63" stroke-width="2"/>';
P.crane=o=>'<path d="M-4 0 L-2 -34 M6 0 L4 -34" stroke="#8d6e63" stroke-width="2.5"/><ellipse cx="0" cy="-42" rx="18" ry="10" fill="'+(o.c||'#eceff1')+'" stroke="#90a4ae"/><path d="M-18 -42 L-30 -36 L-16 -38Z" fill="#546e7a"/><path d="M12 -46 Q20 -64 14 -78" stroke="'+(o.c||'#eceff1')+'" stroke-width="5" fill="none"/><circle cx="14" cy="-80" r="6" fill="'+(o.c||'#eceff1')+'" stroke="#90a4ae"/><path d="M19 -81 L40 -78 L19 -77Z" fill="#ffa000"/><circle cx="15" cy="-82" r="1.6" fill="#222"/><path d="M10 -84 L4 -86" stroke="#c62828" stroke-width="2"/>';
P.em=o=>'<text x="0" y="0" text-anchor="middle" font-size="'+(o.s||40)+'">'+(o.t||'')+'</text>';
P.cheer=o=>'<text x="0" y="0" text-anchor="middle" font-size="22" class="gsBob">'+(o.t||'')+'</text>';
B.market='<rect width="400" height="260" fill="#fff3e0"/><rect y="200" width="400" height="60" fill="#d7b98e"/>'+[50,150,250,350].map((x,i)=>'<g transform="translate('+x+',150)"><rect x="-40" y="0" width="80" height="45" fill="#ffe0b2" stroke="#8d6e63"/><path d="M-46 0 L46 0 L40 -22 L-40 -22Z" fill="'+['#e53935','#43a047','#1e88e5','#fb8c00'][i]+'"/><path d="M-40 -22 v22 M40 -22 v22" stroke="#6d4c41"/></g>').join('');
B.school='<rect width="400" height="260" fill="#e3f2fd"/><rect x="60" y="40" width="280" height="120" fill="#ffecb3" stroke="#8d6e63" stroke-width="2"/><rect x="90" y="60" width="220" height="70" fill="#2e7d32" stroke="#6d4c41" stroke-width="4"/><rect y="200" width="400" height="60" fill="#bcaaa4"/>';
B.desert='<rect width="400" height="260" fill="#fff8e1"/><circle cx="330" cy="50" r="26" fill="#ffca28"/><path d="M0 200 Q100 160 200 190 Q300 160 400 195 L400 260 L0 260Z" fill="#ffcc80"/>';
B.battlefield='<rect width="400" height="260" fill="#ffe0b2"/><rect y="195" width="400" height="65" fill="#a1887f"/>'+[40,360].map(x=>'<g transform="translate('+x+',195)">'+P.flag({c:'#e53935'})+'</g>').join('');
B.bank='<rect width="400" height="260" fill="#e1f5fe"/><rect y="140" width="400" height="62" fill="#4fc3f7"/><path d="M0 165 Q40 158 80 165 T160 165 T240 165 T320 165 T400 165" stroke="#fff" stroke-width="2" fill="none" class="gsSway"/><rect y="200" width="400" height="60" fill="#8bc34a"/>';
B.beach='<rect width="400" height="260" fill="#bbdefb"/><rect y="120" width="400" height="82" fill="#1e88e5"/><path d="M0 150 Q40 142 80 150 T160 150 T240 150 T320 150 T400 150" stroke="#e3f2fd" stroke-width="3" fill="none" class="gsSway"/><path d="M0 200 Q200 188 400 200 L400 260 L0 260Z" fill="#ffe0b2"/>';
B.space='<rect width="400" height="260" fill="#0d1b3e"/>'+[[30,30],[90,80],[160,20],[230,60],[300,30],[370,90],[60,160],[340,170],[200,120]].map(a=>'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="1.8" fill="#fff"/>').join('')+'<circle cx="300" cy="200" r="70" fill="#1e88e5"/><path d="M250 170 Q290 160 300 200 Q270 220 250 200Z" fill="#43a047"/>';




/* W31 (Mon 7/12/26): Ramayana & Mahabharata characters */
const BLUE='#6f9fe6',WBOW='<path d="M28 -96 Q48 -58 28 -18" stroke="#6d4c41" stroke-width="3.5" fill="none"/><path d="M28 -96 L28 -18" stroke="#eee" stroke-width="1"/>',
 WMACE='<rect x="25" y="-72" width="4" height="48" fill="#8d6e63"/><circle cx="27" cy="-78" r="10" fill="#fbc02d" stroke="#b8860b" stroke-width="1.5"/>',
 FEATHER='<g transform="translate(0,-76)"><path d="M7 -22 Q16 -42 5 -48 Q-1 -36 7 -22Z" fill="#2e7d32"/><circle cx="7" cy="-39" r="3.2" fill="#1565c0"/><circle cx="7" cy="-39" r="1.4" fill="#fdd835"/></g>',
 FLUTE2='<rect x="-6" y="-68" width="40" height="4" rx="2" fill="#8d6e63" transform="rotate(-8)"/>',
 LONGHAIR='<path d="M-15 -4 Q-20 18 -14 26 L-10 0Z M15 -4 Q20 18 14 26 L10 0Z" fill="'+HAIR+'"/><path d="M-15 -8 Q0 -22 15 -8 Q0 -14 -15 -8Z" fill="'+HAIR+'"/>',
 SMCROWN=c=>'<g transform="translate(0,2) scale(.8)">'+CROWN(c||'#ffd54f')+'</g>',
 WBEARD='<path d="M-12 8 Q0 30 12 8 Q0 14 -12 8Z" fill="#eee"/>';
const WPN=(o,def)=>{const w=o.w===undefined?def:o.w;return w==='bow'?WBOW:w==='mace'?WMACE:w==='flute'?FLUTE2:''};
P.rama=o=>person(o,{robe:o.c||'#fbc02d',sash:'#e53935',skin:BLUE,hat:CROWN(),extra:''})+WPN(o,'bow');
P.lakshmana=o=>person(o,{robe:o.c||'#ff7043',sash:'#ffd54f',hat:SMCROWN(),extra:''})+WPN(o,'bow');
P.bharata=o=>person(o,{robe:o.c||'#8e24aa',sash:'#ffd54f',hat:SMCROWN(),extra:''})+WPN(o,'');
P.sita=o=>person(o,{robe:o.c||'#e53935',sash:'#ffd54f',hat:LONGHAIR+SMCROWN(),extra:'<circle cy="-7" r="1.6" fill="#e53935"/>'});
P.ravana=o=>{let h='';[-34,-22,22,34].forEach((x,i)=>{h+='<g transform="translate('+x+','+(-78+Math.abs(x)/4)+') scale(.62)"><circle r="15" fill="#a1887f" stroke="'+OUT+'"/><circle cx="-5" cy="-1" r="1.8" fill="#222"/><circle cx="5" cy="-1" r="1.8" fill="#222"/><path d="M-6 7 Q0 4 6 7" stroke="#7a2e2e" stroke-width="2" fill="none"/>'+CROWN()+'</g>'});return h+person(Object.assign({m:'angry'},o),{robe:'#263238',sash:'#c62828',skin:'#a1887f',hat:CROWN(),extra:MUST})+WPN(o,'')};
P.hanuman=o=>(o.w===undefined||o.w==='mace'?WMACE.replace('x="25"','x="20"').replace('cx="27"','cx="22"'):'')+P.monkey(o).replace(/#8d6e63/g,'#ef6c00').replace(/#6d4c41/g,'#e65100').replace(/#a1887f/g,'#ffb74d')+'<g transform="translate(0,-60) scale(.7)">'+CROWN()+'</g>';
P.vanara=o=>P.monkey(o)+(o.crown?'<g transform="translate(0,-60) scale(.7)">'+CROWN()+'</g>':'');
P.krishna=o=>person(o,{robe:o.c||'#fdd835',sash:'#e53935',skin:BLUE,hat:SMCROWN(),extra:''})+FEATHER+WPN(o,'flute');
P.arjuna=o=>person(o,{robe:o.c||'#1565c0',sash:'#ffd54f',hat:SMCROWN(),extra:MUST})+WPN(o,'bow');
P.bhima=o=>person(o,{robe:o.c||'#5d4037',sash:'#ffd54f',skin:SK2,hat:SMCROWN(),extra:MUST})+WPN(o,'mace');
P.yudhishthira=o=>person(o,{robe:o.c||'#fafafa',sash:'#ffd54f',hat:CROWN(),extra:MUST})+WPN(o,'');
P.draupadi=o=>person(o,{robe:o.c||'#7b1fa2',sash:'#ffd54f',skin:SK2,hat:LONGHAIR+SMCROWN(),extra:'<circle cy="-7" r="1.6" fill="#e53935"/>'});
P.kunti=o=>person(o,{robe:o.c||'#f5f5f5',sash:'#90a4ae',hat:LONGHAIR,extra:''});
P.bhishma=o=>person(o,{robe:o.c||'#fafafa',sash:'#ffd54f',hat:'<path d="M-14 -8 Q0 -22 14 -8" stroke="#eee" stroke-width="5" fill="none"/>'+SMCROWN(),extra:WBEARD})+WPN(o,'bow');
P.drona=o=>person(o,{robe:o.c||'#ef6c00',skin:SK2,hat:'<path d="M-14 -6 Q0 -30 14 -6 Q0 -14 -14 -6Z" fill="#eee"/>',extra:WBEARD})+WPN(o,'bow');
P.karna=o=>person(o,{robe:o.c||'#ff8f00',sash:'#ffd54f',hat:SMCROWN(),extra:'<circle cx="-15" cy="4" r="3" fill="#ffd54f"/><circle cx="15" cy="4" r="3" fill="#ffd54f"/>'})+'<path d="M-15 -56 L15 -56 L18 -30 L-18 -30Z" fill="#ffca28" opacity=".85"/>'+WPN(o,'bow');
P.duryodhana=o=>person(Object.assign({m:'angry'},o),{robe:o.c||'#b71c1c',sash:'#212121',hat:CROWN(),extra:MUST})+WPN(o,'mace');
P.dasharatha=o=>person(o,{robe:o.c||'#c62828',sash:'#f2c14e',hat:CROWN(),extra:WBEARD});
P.kaikeyi=o=>person(o,{robe:o.c||'#4a148c',sash:'#f2c14e',hat:LONGHAIR+SMCROWN(),extra:''});
P.vibhishana=o=>person(o,{robe:o.c||'#2e7d32',sash:'#ffd54f',skin:'#a1887f',hat:CROWN(),extra:MUST});
P.shabari=o=>person(Object.assign({arm:'hold'},o),{robe:o.c||'#a1887f',skin:SK2,hat:'<path d="M-15 -4 Q-18 -18 0 -19 Q18 -18 15 -4" fill="#eee"/>',extra:''});
P.chariot=o=>'<path d="M-40 -16 L30 -16 L36 -46 L-34 -46Z" fill="#ffca28" stroke="#b8860b" stroke-width="1.5"/><circle cx="-14" cy="-12" r="14" fill="none" stroke="#6d4c41" stroke-width="4"/><circle cx="-14" cy="-12" r="3" fill="#6d4c41"/><path d="M30 -30 L60 -24" stroke="#6d4c41" stroke-width="3"/><path d="M-30 -46 L-30 -90" stroke="#6d4c41" stroke-width="2"/><path d="M-30 -90 L-8 -84 L-30 -78Z" fill="'+(o.c||'#e53935')+'"/>';
P.mountainp=o=>'<path d="M-50 0 L-10 -70 L10 -50 L30 -80 L60 0Z" fill="#8d6e63" stroke="#5d4037" stroke-width="1.5"/><path d="M-10 -70 L-2 -56 L10 -50Z M30 -80 L38 -64 L22 -66Z" fill="#a5d6a7"/>';
P.lac=o=>P.house(o)+'<g transform="translate(-10,-50)">'+P.fire({})+'</g><g transform="translate(18,-40) scale(.7)">'+P.fire({})+'</g>';

/* W30 (Mon 7/12/26): everyday objects for Story time */
P.drop=o=>'<path d="M0 -40 Q-18 -14 -14 -6 Q0 10 14 -6 Q18 -14 0 -40Z" fill="#4fc3f7" stroke="#0288d1" stroke-width="1.5"/><ellipse cx="-5" cy="-14" rx="3" ry="6" fill="#e1f5fe"/>';
P.gift=o=>'<rect x="-20" y="-34" width="40" height="34" fill="#e53935"/><rect x="-24" y="-42" width="48" height="10" fill="#ef5350"/><rect x="-4" y="-42" width="8" height="42" fill="#ffd54f"/><path d="M0 -42 Q-16 -58 -12 -44Z M0 -42 Q16 -58 12 -44Z" fill="#ffd54f"/>';
P.rope=o=>'<g fill="none" stroke="#a1887f" stroke-width="5"><ellipse cx="0" cy="-12" rx="22" ry="9"/><ellipse cx="0" cy="-18" rx="18" ry="7"/><ellipse cx="0" cy="-24" rx="13" ry="5"/></g>';
P.bucket=o=>'<path d="M-18 -34 L18 -34 L13 0 L-13 0Z" fill="#90a4ae" stroke="#546e7a" stroke-width="1.5"/><path d="M-18 -34 Q0 -60 18 -34" fill="none" stroke="#546e7a" stroke-width="2"/><ellipse cx="0" cy="-34" rx="18" ry="4" fill="#4fc3f7"/>';
P.box=o=>'<rect x="-22" y="-34" width="44" height="34" fill="#d7a86e" stroke="#8d6e63" stroke-width="1.5"/><path d="M-22 -34 L-14 -44 L30 -44 L22 -34Z" fill="#e0b97f" stroke="#8d6e63"/><path d="M22 -34 L30 -44 L30 -10 L22 0Z" fill="#c49358" stroke="#8d6e63"/><path d="M-6 -34 v10" stroke="#8d6e63" stroke-width="3"/>';
P.milk=o=>'<path d="M-12 0 L-12 -30 Q-12 -40 -4 -44 L-4 -50 L4 -50 L4 -44 Q12 -40 12 -30 L12 0Z" fill="#fafafa" stroke="#9e9e9e" stroke-width="1.5"/><rect x="-12" y="-24" width="24" height="10" fill="#4fc3f7"/>';
P.wind=o=>'<g fill="none" stroke="#90a4ae" stroke-width="4" stroke-linecap="round" class="gsSwayA"><path d="M-40 -30 H10 Q24 -30 24 -40 Q24 -50 12 -48"/><path d="M-30 -16 H30 Q42 -16 42 -6 Q42 4 30 2"/><path d="M-44 -2 H0"/></g>';
P.bell=o=>'<path d="M-18 -10 Q-18 -44 0 -46 Q18 -44 18 -10 L22 -4 L-22 -4Z" fill="#fbc02d" stroke="#f57f17" stroke-width="1.5"/><circle cy="0" r="5" fill="#f57f17"/><rect x="-3" y="-54" width="6" height="8" fill="#f57f17"/>';
P.scales=o=>'<rect x="-2" y="-60" width="4" height="60" fill="#8d6e63"/><rect x="-16" y="-4" width="32" height="4" fill="#8d6e63"/><path d="M-34 -56 H34" stroke="#ffb300" stroke-width="3"/><path d="M-34 -56 L-44 -30 M-34 -56 L-24 -30 M34 -56 L24 -30 M34 -56 L44 -30" stroke="#ffb300"/><path d="M-46 -30 Q-34 -20 -22 -30Z M22 -30 Q34 -20 46 -30Z" fill="#ffca28"/>';
P.crown=o=>'<g transform="scale(1.8)">'+CROWN('#ffd54f')+'</g>';
P.banana=o=>'<path d="M-22 -30 Q-20 0 20 -4 Q4 -12 -14 -34Z" fill="#ffeb3b" stroke="#f9a825" stroke-width="1.5"/><path d="M-22 -30 l-3 -5" stroke="#6d4c41" stroke-width="3"/>';
P.sweet=o=>'<circle cy="-12" r="11" fill="#ec407a"/><path d="M-11 -12 L-22 -20 L-22 -4Z M11 -12 L22 -20 L22 -4Z" fill="#f48fb1"/><path d="M-6 -18 Q0 -12 6 -18" stroke="#fff" stroke-width="2" fill="none"/>';
P.thread=o=>'<rect x="-12" y="-34" width="24" height="34" rx="3" fill="#8d6e63"/><rect x="-10" y="-30" width="20" height="26" fill="#e53935"/><path d="M-10 -26 h20 M-10 -20 h20 M-10 -14 h20 M-10 -8 h20" stroke="#b71c1c"/><path d="M10 -16 Q30 -10 26 4" stroke="#e53935" fill="none" stroke-width="1.5"/>';
P.trident=o=>'<rect x="-2" y="-80" width="4" height="80" fill="#8d6e63"/><path d="M-18 -90 Q-18 -70 0 -70 Q18 -70 18 -90 M0 -96 L0 -70" stroke="#b0bec5" stroke-width="4" fill="none"/><path d="M-21 -88 L-18 -96 L-15 -88Z M15 -88 L18 -96 L21 -88Z M-3 -94 L0 -102 L3 -94Z" fill="#b0bec5"/>';
P.flute=o=>'<g transform="rotate(-20)"><rect x="-34" y="-34" width="68" height="7" rx="3" fill="#a1887f" stroke="#6d4c41"/>'+[-20,-10,0,10].map(x=>'<circle cx="'+x+'" cy="-30.5" r="1.6" fill="#3e2723"/>').join('')+'<path d="M28 -34 q6 -10 0 -18" stroke="#ab47bc" stroke-width="2" fill="none"/></g>';
P.music=o=>'<g fill="#5e35b1" class="gsBob"><circle cx="-10" cy="-8" r="5"/><rect x="-6" y="-34" width="2.5" height="26"/><circle cx="12" cy="-14" r="5"/><rect x="16" y="-40" width="2.5" height="26"/><path d="M-6 -34 L18.5 -40 L18.5 -34 L-6 -28Z"/></g>';
P.pen=o=>'<g transform="rotate(30)"><rect x="-3" y="-44" width="6" height="34" fill="#1e88e5"/><path d="M-3 -10 L0 0 L3 -10Z" fill="#424242"/></g><path d="M-30 -2 Q-20 -10 -10 -2 Q0 6 10 -2" stroke="#424242" fill="none" stroke-width="1.5"/>';
P.bolt=o=>'<path d="M6 -60 L-14 -24 L0 -24 L-8 0 L16 -34 L2 -34 L12 -60Z" fill="#ffeb3b" stroke="#f9a825" stroke-width="1.5" class="gsGlow"/>';
P.book=o=>'<path d="M0 -6 Q-16 -14 -32 -8 L-32 -40 Q-16 -46 0 -38Z" fill="#fff" stroke="#5d4037" stroke-width="1.5"/><path d="M0 -6 Q16 -14 32 -8 L32 -40 Q16 -46 0 -38Z" fill="#fafafa" stroke="#5d4037" stroke-width="1.5"/><path d="M-26 -30 h20 M-26 -24 h20 M6 -30 h20 M6 -24 h20" stroke="#bdbdbd"/>'+(o.n?'<rect x="-26" y="-4" width="52" height="8" fill="#c62828"/><rect x="-24" y="4" width="48" height="8" fill="#1565c0"/>':'');
P.door=o=>'<rect x="-22" y="-80" width="44" height="80" fill="#8d6e63" stroke="#5d4037" stroke-width="2"/><rect x="-16" y="-72" width="32" height="30" fill="#a1887f"/><rect x="-16" y="-36" width="32" height="30" fill="#a1887f"/><circle cx="14" cy="-40" r="3" fill="#ffd54f"/>';
P.wheel=o=>'<circle cy="-26" r="24" fill="none" stroke="#6d4c41" stroke-width="5"/><circle cy="-26" r="4" fill="#6d4c41"/>'+[0,45,90,135].map(a=>'<path d="M0 -26 l'+(22*Math.cos(a*Math.PI/180)).toFixed(1)+' '+(22*Math.sin(a*Math.PI/180)).toFixed(1)+' M0 -26 l'+(-22*Math.cos(a*Math.PI/180)).toFixed(1)+' '+(-22*Math.sin(a*Math.PI/180)).toFixed(1)+'" stroke="#6d4c41" stroke-width="3"/>').join('');
P.lantern=o=>'<rect x="-2" y="-62" width="4" height="8" fill="#5d4037"/><rect x="-12" y="-54" width="24" height="6" fill="#5d4037"/><rect x="-10" y="-48" width="20" height="36" fill="#ffe082" stroke="#5d4037" stroke-width="2" class="gsGlow"/><path d="M0 -40 q-5 8 0 14 q5 -6 0 -14Z" fill="#ff7043"/><rect x="-12" y="-12" width="24" height="6" fill="#5d4037"/>';
const VEH=(c,w,h,extra)=>'<rect x="'+(-w/2)+'" y="'+(-h-10)+'" width="'+w+'" height="'+h+'" rx="8" fill="'+c+'" stroke="#37474f" stroke-width="1.5"/>'+(extra||'')+'<circle cx="'+(-w/2+16)+'" cy="-8" r="9" fill="#37474f"/><circle cx="'+(w/2-16)+'" cy="-8" r="9" fill="#37474f"/><circle cx="'+(-w/2+16)+'" cy="-8" r="4" fill="#bdbdbd"/><circle cx="'+(w/2-16)+'" cy="-8" r="4" fill="#bdbdbd"/>';
P.bus=o=>VEH(o.c||'#e53935',110,44,[-40,-18,4,26].map(x=>'<rect x="'+x+'" y="-48" width="16" height="14" fill="#bbdefb"/>').join(''));
P.car=o=>VEH(o.c||'#1e88e5',80,24,'<path d="M-24 -34 L-14 -50 L16 -50 L26 -34Z" fill="'+(o.c||'#1e88e5')+'" stroke="#37474f"/><path d="M-18 -35 L-11 -46 L0 -46 L0 -35Z M4 -35 L4 -46 L14 -46 L20 -35Z" fill="#bbdefb"/>');
P.truck=o=>VEH('#fb8c00',100,40,'<rect x="20" y="-62" width="30" height="20" fill="#ffb74d" stroke="#37474f"/><rect x="26" y="-58" width="18" height="10" fill="#bbdefb"/>');
P.auto=o=>VEH('#43a047',70,34,'<path d="M-35 -44 Q0 -66 35 -44Z" fill="#fdd835" stroke="#37474f"/>');
P.bike=o=>'<circle cx="-24" cy="-12" r="12" fill="none" stroke="#37474f" stroke-width="3"/><circle cx="24" cy="-12" r="12" fill="none" stroke="#37474f" stroke-width="3"/><path d="M-24 -12 L-6 -34 L16 -34 L24 -12 M-6 -34 L0 -12 L16 -34 M16 -34 L14 -44 L22 -44" stroke="'+(o.c||'#e53935')+'" stroke-width="3" fill="none"/><path d="M-10 -38 h10" stroke="#37474f" stroke-width="4"/>';
P.scooter=o=>'<circle cx="-22" cy="-10" r="10" fill="#37474f"/><circle cx="22" cy="-10" r="10" fill="#37474f"/><path d="M-30 -14 Q-30 -34 -6 -32 L10 -32 L14 -14Z" fill="'+(o.c||'#fbc02d')+'" stroke="#37474f"/><path d="M14 -14 L22 -50 L30 -50" stroke="#37474f" stroke-width="4" fill="none"/>';
P.web=o=>'<g stroke="#9e9e9e" fill="none" stroke-width="1">'+[0,45,90,135].map(a=>'<path d="M'+(-30*Math.cos(a*Math.PI/180)).toFixed(1)+' '+(-40-30*Math.sin(a*Math.PI/180)).toFixed(1)+' L'+(30*Math.cos(a*Math.PI/180)).toFixed(1)+' '+(-40+30*Math.sin(a*Math.PI/180)).toFixed(1)+'"/>').join('')+[10,20,28].map(r=>'<circle cy="-40" r="'+r+'"/>').join('')+'</g><circle cy="-40" r="4" fill="#212121"/>';
P.bread=o=>'<path d="M-24 0 L-24 -24 Q-24 -40 0 -40 Q24 -40 24 -24 L24 0Z" fill="#d7a35b" stroke="#8d6e63" stroke-width="1.5"/><path d="M-18 -4 L-18 -24 Q-18 -34 0 -34 Q18 -34 18 -24 L18 -4Z" fill="#ffe0b2"/>';
P.bat=o=>'<g transform="rotate(30)"><rect x="-6" y="-70" width="12" height="50" rx="5" fill="#d7b47a" stroke="#8d6e63"/><rect x="-2.5" y="-20" width="5" height="18" fill="#5d4037"/></g><circle cx="22" cy="-6" r="6" fill="#e53935"/>';
P.trolley=o=>'<path d="M-30 -44 L-22 -44 L-14 -14 L24 -14 L30 -38 L-18 -38" stroke="#546e7a" stroke-width="3" fill="#cfd8dc"/><circle cx="-10" cy="-6" r="5" fill="#37474f"/><circle cx="20" cy="-6" r="5" fill="#37474f"/>';
P.globe=o=>'<circle cy="-30" r="26" fill="#42a5f5" stroke="#1565c0" stroke-width="1.5"/><path d="M-16 -46 Q-4 -50 0 -40 Q-6 -30 -16 -32Z M4 -24 Q16 -30 20 -20 Q12 -10 2 -14Z" fill="#66bb6a"/><rect x="-14" y="-4" width="28" height="4" fill="#8d6e63"/>';
P.flagin=o=>'<path d="M0 0 L0 -80" stroke="#6d4c41" stroke-width="3"/><g class="gsSwayA"><rect x="0" y="-80" width="44" height="10" fill="#ff9933"/><rect x="0" y="-70" width="44" height="10" fill="#fff"/><rect x="0" y="-60" width="44" height="10" fill="#138808"/><circle cx="22" cy="-65" r="3.5" fill="none" stroke="#000080" stroke-width="1"/></g>';
P.ballot=o=>'<rect x="-22" y="-36" width="44" height="36" fill="#90a4ae" stroke="#455a64" stroke-width="1.5"/><rect x="-10" y="-40" width="20" height="4" fill="#263238"/><rect x="-8" y="-58" width="16" height="20" fill="#fff" stroke="#9e9e9e"/><path d="M-4 -48 l3 3 l6 -7" stroke="#2e7d32" stroke-width="2" fill="none"/>';
P.bang=o=>'<path d="M0 -60 L8 -40 L28 -48 L16 -30 L34 -20 L14 -16 L18 4 L2 -10 L-12 6 L-10 -16 L-32 -20 L-14 -30 L-24 -48 L-6 -40Z" fill="#ffca28" stroke="#ff7043" stroke-width="2"/>';
P.eggplant=o=>'<ellipse cx="0" cy="-16" rx="12" ry="18" fill="#6a1b9a" transform="rotate(25 0 -16)"/><path d="M-6 -34 L4 -40 L10 -32Z" fill="#43a047"/>';
P.doll=o=>'<ellipse cy="-16" rx="14" ry="16" fill="#e53935"/><circle cy="-40" r="11" fill="#e53935"/><circle cy="-40" r="7" fill="#ffe0b2"/><circle cx="-2.5" cy="-41" r="1.2" fill="#222"/><circle cx="2.5" cy="-41" r="1.2" fill="#222"/><path d="M-8 -16 Q0 -8 8 -16" stroke="#ffd54f" stroke-width="3" fill="none"/>';
P.salt=o=>'<rect x="-10" y="-30" width="20" height="30" rx="4" fill="#eceff1" stroke="#90a4ae" stroke-width="1.5"/><path d="M-10 -30 Q0 -42 10 -30Z" fill="#b0bec5"/><circle cx="-3" cy="-36" r="1" fill="#455a64"/><circle cx="3" cy="-36" r="1" fill="#455a64"/>';
P.broom=o=>'<rect x="-2" y="-80" width="4" height="56" fill="#8d6e63"/><path d="M-4 -26 L-20 0 L20 0 L4 -26Z" fill="#d7b47a" stroke="#a1887f"/>';
P.rainbow=o=>[['#e53935',60],['#fb8c00',52],['#fdd835',44],['#43a047',36],['#1e88e5',28],['#8e24aa',20]].map(c=>'<path d="M'+(-c[1])+' 0 A'+c[1]+' '+c[1]+' 0 0 1 '+c[1]+' 0" fill="none" stroke="'+c[0]+'" stroke-width="8"/>').join('');
P.kite=o=>'<path d="M0 -60 L22 -30 L0 0 L-22 -30Z" fill="#e91e63" stroke="#880e4f"/><path d="M0 -60 V0 M-22 -30 H22" stroke="#880e4f"/><path d="M0 0 Q10 20 -6 34 Q10 46 0 60" stroke="#880e4f" fill="none" class="gsSwayA"/>';
P.timer=o=>'<path d="M-14 -50 H14 M-14 0 H14 M-12 -50 Q-12 -32 0 -25 Q12 -32 12 -50 M-12 0 Q-12 -18 0 -25 Q12 -18 12 0" stroke="#6d4c41" stroke-width="2.5" fill="#fff8e1"/><path d="M-6 -6 L6 -6 L0 -20Z" fill="#ffca28"/>';
P.shirt=o=>'<path d="M-10 -44 L-28 -36 L-22 -22 L-16 -26 L-16 0 L16 0 L16 -26 L22 -22 L28 -36 L10 -44 Q0 -36 -10 -44Z" fill="'+(o.c||'#29b6f6')+'" stroke="#455a64" stroke-width="1.5"/>';
P.shell=o=>'<path d="M0 -4 L-22 -24 Q0 -46 22 -24Z" fill="#ffccbc" stroke="#bf360c" stroke-width="1.5"/><path d="M0 -4 L-12 -34 M0 -4 L0 -38 M0 -4 L12 -34" stroke="#bf360c"/>';
P.honey=o=>'<path d="M-14 0 L-16 -28 Q-16 -36 0 -36 Q16 -36 16 -28 L14 0Z" fill="#ffb300" stroke="#e65100" stroke-width="1.5"/><rect x="-14" y="-44" width="28" height="8" fill="#a1887f"/><rect x="-10" y="-24" width="20" height="10" fill="#fff8e1"/>';
P.tomato=o=>'<circle cy="-12" r="12" fill="#e53935"/><path d="M-6 -24 L0 -20 L6 -24 L2 -26 L0 -30 L-2 -26Z" fill="#43a047"/>';
P.factory=o=>'<path d="M-50 0 L-50 -40 L-30 -54 L-30 -40 L-10 -54 L-10 -40 L10 -54 L10 -40 L50 -40 L50 0Z" fill="#b0bec5" stroke="#455a64" stroke-width="1.5"/><rect x="26" y="-80" width="12" height="40" fill="#78909c"/><g fill="#cfd8dc" class="gsSwayA"><circle cx="34" cy="-88" r="7"/><circle cx="40" cy="-98" r="9"/></g>'+[-40,-20,0].map(x=>'<rect x="'+x+'" y="-28" width="12" height="12" fill="#ffe082"/>').join('');
P.ladder=o=>'<path d="M-14 0 L-10 -80 M14 0 L10 -80" stroke="#8d6e63" stroke-width="4"/>'+[-12,-26,-40,-54,-68].map(y=>'<path d="M-12 '+y+' H12" stroke="#8d6e63" stroke-width="3"/>').join('');
P.window=o=>'<rect x="-24" y="-60" width="48" height="48" fill="#81d4fa" stroke="#6d4c41" stroke-width="4"/><path d="M0 -60 V-12 M-24 -36 H24" stroke="#6d4c41" stroke-width="3"/>';
P.bridge=o=>'<path d="M-70 0 L-70 -20 Q0 -60 70 -20 L70 0" fill="none" stroke="#8d6e63" stroke-width="6"/><rect x="-74" y="-24" width="148" height="6" fill="#a1887f"/>'+[-50,-25,0,25,50].map(x=>'<path d="M'+x+' -24 V'+(-24-Math.round(26*(1-(x/70)*(x/70))))+'" stroke="#8d6e63" stroke-width="2"/>').join('');
P.phone=o=>'<rect x="-14" y="-50" width="28" height="50" rx="5" fill="#263238"/><rect x="-11" y="-45" width="22" height="36" fill="#4fc3f7"/><circle cy="-5" r="2.5" fill="#90a4ae"/>';
P.house2=o=>P.house(o);

/* W29: Story time scene from its emoji list (no loose emoji) – fromEmoji(list, bg, collection) */
const EM={};const em=(list,v)=>list.split(' ').forEach(k=>EM[k]=v);
em('👦 👦🏽 🧒 🧒🏽 🧑‍🎓',['c','boy']);em('👧 👧🏽 💃',['c','girl']);em('👨 👨🏽 🧑 🤵🏽 🧑‍🎨 🤵',['c','man']);em('🧔 🧔🏽',['c','man',{beard:1}]);
em('👴 👴🏽 🧓 👨🏽‍🦳 👨‍🦳',['c','oldman']);em('👵 👵🏽',['c','woman',{c:'#8e7cc3'}]);em('👩 👩🏽 🙋‍♀️',['c','woman']);em('🧘 🧙',['c','sage']);
em('🧑‍🌾 👨‍🌾',['c','villager']);em('💂 👮 🥷',['c','guard']);em('🧑‍⚖️ 👨‍⚖️',['c','man',{c:'#37474f',t:'#fff'}]);em('👩‍💼',['c','woman',{c:'#455a64'}]);em('🧑‍💼 👨‍💼',['c','man',{c:'#455a64',t:'#263238'}]);
em('🧑‍🍳',['c','man',{c:'#fafafa',t:'#fff'}]);em('👨‍🏫',['c','man',{c:'#5d4037'}]);em('👩‍🏫 👩🏽‍🏫',['c','woman',{c:'#00897b'}]);em('👷',['c','man',{t:'#fdd835',c:'#fb8c00'}]);
em('🦹',['c','man',{c:'#212121',t:'#212121'}]);em('👶 🍼',['c','baby']);em('👹 🧌 👺 🐉',['c','demon']);em('👻',['c','ghost']);em('🧚',['c','goddess',{c:'#ec407a'}]);
em('🤴',['c','king']);em('👸',['c','queen']);em('👳 👳🏽',['c','man',{t:'#ff9800',c:'#795548'}]);em('🚶 🚶‍♂️ 🏃',['c','man',{},'walk']);em('🙇',['c','man',{arm:'namaste'}]);em('🙋',['c','boy',{arm:'up'}]);
em('👨‍👩‍👧 👨‍👩‍👧‍👦',['fam']);em('👥 👬 👭',['crowd']);
em('🐘',['a','elephant',{},0,1.05]);em('🐒 🐵',['a','monkey',{},0,1.2]);em('🦁',['a','lion',{},0,1.15]);em('🦊 🐺',['a','jackal',{},0,1.3]);em('🐯 🐅',['a','tiger',{},0,1.1]);em('🐍',['a','snake',{},0,1.3]);
em('🐄 🐮',['a','cow',{},0,1.05]);em('🐂',['a','bull',{},0,1.05]);em('🐃',['a','buffalo',{},0,1.05]);em('🐎 🐴',['a','horse',{},0,1]);em('🦌',['a','deer',{},0,1.3]);em('🐈 🐱 🐈‍⬛',['a','cat',{},0,1.3]);
em('🐜',['a','ant',{},0,2]);em('🐪 🐫',['a','camel',{},0,1]);em('🦚',['a','peacock',{},0,1]);em('🫏',['a','donkey',{},0,1]);em('🐇 🐰',['a','rabbit',{},0,1.4]);em('🐭 🐁',['a','mouse',{},0,1.7]);
em('🐕 🐶',['a','dog',{},0,1.3]);em('🐢',['w','tortoise',{},0,1.6]);em('🐐',['a','goat',{},0,1.3]);em('🐑 🐏',['a','sheep',{},0,1.4]);em('🐸',['w','frog',{},0,1.5]);em('🦀',['w','crab',{},0,1.5]);
em('🐟 🐠 🐡',['w','fish',{},0,1.6]);em('🐊',['w','croc',{},0,1.2]);em('🦢 🦆',['w','swan',{},0,1.3]);em('🐔 🐓',['a','hen',{},0,1.5]);em('🐣',['a','chick',{},0,1.7]);em('🥚',['p','nest',{},1.8]);em('🐻',['a','bear',{},0,1.1]);
em('🐿️ 🦦',['a','mongoose',{},0,1.4]);em('🦉',['f','owl',{},0,1.4]);em('🦜',['f','parrot',{},0,1.5]);em('🐦',['f','bird',{},0,2.2]);em('🐦‍⬛',['f','bird',{c:'#263238'},0,2.2]);em('🕊️',['f','bird',{c:'#fafafa'},0,2.2]);
em('🦅',['f','bird',{c:'#6d4c41'},0,2.8]);em('🐝',['f','bee',{},0,2]);
em('🌳 🌲 🌴',['b','tree',{},0,1.7]);em('🏠 🏡 🏘️ 🏚️',['b','house',{},0,1.3]);em('🛖',['b','hut',{},0,1.4]);em('🛕',['b','temple',{},0,1]);em('⛰️ 🏔️ 🏞️ 🌋',['b','mountain',{},0,.9]);em('⛺',['b','tent',{},0,1]);
em('☀️ 🌞 🌅 🌄',['k','sun']);em('🌙 🌕 🌑 🌛 🌜',['k','moon']);em('☁️',['k','cloud']);em('🌧️ ⛈️ 🌦️',['k','cloud',{rain:1}]);em('⭐ 🌟',['k','star']);
em('🌸 🌼 🌻 💐 🌷 🌺 🥀',['p','flowers',{},1.6]);em('🌱 🌿 🍃 🍂 🌾',['p','grass',{},1.6]);em('🪨',['p','rock',{},1]);em('🕳️',['p','pit',{},1]);em('🔥',['p','fire',{},1.3]);em('🪷',['p','lotus',{},1.4]);
em('🏺 🫙',['p','pot',{},1.3]);em('📜 📄 🧾 📝',['p','scroll',{},1.6]);em('💰 👛',['p','bag',{},1.5]);em('🪙 💵 💎',['p','coins',{},1.5]);em('🍚 🥣 🍲 🍛 🍽️ 🍱',['p','bowl',{},1.6]);em('🪵',['p','wood',{},1.3]);
em('🪓',['p','axe',{},1.4]);em('🏹',['p','bow',{},1.3]);em('⚔️ 🗡️',['p','sword',{},1.3]);em('🥭',['p','mango',{},2]);em('🍎',['p','apple',{},2]);em('🧺',['p','basket',{},1.5]);em('🛏️',['p','bed',{},1.1]);
em('🪔',['p','diya',{},2]);em('🥁',['p','drum',{},1.6]);em('📿',['p','necklace',{},1.6]);em('💍',['p','ring',{},2]);em('⛵ 🛶 🚣',['w','boat',{},0,1]);em('🔪',['p','knife',{},1.6]);em('🌳',['b','tree',{},0,1.7]);
em('❤️ 💛 💙 💖 💕 💗 🧡 💚',['p','heart',{a:'pulse'},2,'sky']);em('🏛️ 🏰 🏯',['b','palacebld']);em('🔱',['p','em',{t:'🔱',s:46},1]);
em('😂 😄 😆 😊 🙂 😇 😋 😌 🤗 😁 😃 😀 🥳 🤩 😍 🥰 😎 🤑 😏 🤭',['m','happy']);em('😢 😭',['m','cry']);em('😔 😞 😟 😓 😰 🥺 🤧 🥶 😩 😫 😥',['m','sad']);em('😠 😤 😡 🤬',['m','angry']);
em('😲 😮 😳 😯 🤯 😵',['m','surprised']);em('😱 😨 😬',['m','scared']);em('🤔 🧐 🤨',['m','calm','❓']);em('😴 💤 🥱',['m','calm','💤']);em('🤫 🤐 😶',['m','calm']);
em('🙏',['g','namaste']);em('🤕 🤒 😣 🤢 😖 😷 🥵 😕',['m','sad']);em('🤤 😉 🤣 😅 🥸 😺',['m','happy']);em('🧑‍⚕️ 👩‍⚕️ 👨‍⚕️',['c','doctor']);em('👩‍🌾',['c','woman',{c:'#7cb342'}]);em('👰 🧕',['c','woman',{c:'#e91e63'}]);em('🧍 🧗 🤷 🙅 👋 👍 ✌️ 🖐️',['c','man']);em('👨‍👦 👩‍👧 🧑‍🤝‍🧑',['crowd']);em('🧑‍🏫',['c','man',{c:'#5d4037'}]);em('🧑‍✈️ 🧑‍🔧',['c','man',{c:'#1565c0',t:'#1565c0'}]);em('🐀',['a','mouse',{},0,1.7]);em('🐷',['a','em',{t:'🐷',s:44}]);em('🪹',['p','nest',{empty:1},1.8]);em('✋ ☝️ 👉 👆 🫵',['g','point']);em('🙌 💪 👏 🎉 ✊ 🎊',['g','up']);em('🤝',['g','meet']);
em('💡',['i','bulb']);em('🪺',['p','nest',{},1.8]);em('🍌',['p','em',{t:'🍌',s:40},1]);em('❓ ❔ 💭',['q']);em('💬 🗣️ 📢 📣',['say']);em('🌊',['h','river']);
em('🔴 🟥 🟢 ⚫ 🟠 🔘 🔤 9️⃣ 🔟 ⬇️ ⬆️ ➡️ 🔄 🔀 ♻️ 🚫 ⚠️ 〰️ 💫 💢 🔺 🗯️',['x']);em('✨ ⭕ ✅ ❌ 🔵 🟡 🟤 🟫 ⚪ 👣 🐾 👀 👂 👁️ 👃 👄 🦶 🤲 🔢 ➕ ➖ 🔁 ⏩',['x']);

em('💧',['p','drop',{},1]);em('💦',['p','splash',{},1.2]);em('🎁',['p','gift',{},1.2]);em('🪢',['p','rope',{},1.2]);em('🪣',['p','bucket',{},1.2]);em('📦 🗄️ 🧳',['p','box',{},1.2]);em('🥛 🍶 🧃 🥤',['p','milk',{},1.3]);
em('💨 🌬️ 🌪️ 🌀',['p','wind',{},1,'sky']);em('🔔',['p','bell',{},1.1]);em('⚖️',['p','scales',{},1.1]);em('👑',['p','crown',{},1.2]);em('🍌',['p','banana',{},1.3]);em('🍬 🍭 🍫 🍮 🍩 🍪 🍰 🎂',['p','sweet',{},1.4]);
em('🧵 🪡 🧶',['p','thread',{},1.3]);em('🔱',['p','trident',{},1]);em('🪈',['p','flute',{},1.3]);em('🎶 🎵 🎼',['p','music',{},1.3,'sky']);em('✍️ ✏️ 🖊️ ✒️ 📝',['p','pen',{},1.2]);em('⚡',['p','bolt',{},1.2,'sky']);
em('📚',['p','book',{n:1},1.2]);em('📖 📘 📒',['p','book',{},1.2]);em('🚪',['b','door',{},0,1]);em('🛞',['p','wheel',{},1.2]);em('🏮',['p','lantern',{},1.2]);em('🚌 🚐',['p','bus',{},.9]);em('🚗 🚕',['p','car',{},1]);
em('🚚 🚛',['p','truck',{},.9]);em('🛺',['p','auto',{},1]);em('🚲',['p','bike',{},1.1]);em('🛵 🏍️',['p','scooter',{},1.1]);em('🕸️',['p','web',{},1.1,'sky']);em('🍞 🫓',['p','bread',{},1.2]);em('🏏',['p','bat',{},1]);
em('🛒',['p','trolley',{},1.2]);em('🌍 🌏 🌎 🗺️ 🗺',['p','globe',{},1.1]);em('🇮🇳',['p','flagin',{},1]);em('🗳️',['p','ballot',{},1.2]);em('💥',['p','bang',{},1]);em('🍆',['p','eggplant',{},1.5]);em('🪆',['p','doll',{},1.4]);
em('🧂',['p','salt',{},1.4]);em('🧹',['p','broom',{},1]);em('🌈',['k','rainbow']);em('🪁',['p','kite',{},1,'sky']);em('⏳ ⌛',['p','timer',{},1.2]);em('👕 👗 🧥 👚',['p','shirt',{},1.2]);em('🐚',['p','shell',{},1.4]);
em('🍯',['p','honey',{},1.4]);em('🍅',['p','tomato',{},1.6]);em('🏭',['b','factory',{},0,1]);em('🪜',['b','ladder',{},0,1]);em('🪟',['b','window',{},0,1]);em('🌉',['b','bridge',{},0,1]);em('📱 📞 ☎️',['p','phone',{},1.2]);em('🪶',['p','feather',{},2]);em('🦴',['p','em',{t:'🦴',s:40},1]);
const CAST={birbal:{'🤴':['c','akbar'],'👳':['c','birbal'],'👳🏽':['c','birbal']},tenali:{'👳':['c','man',{t:'#fff',c:'#ffb74d',beard:0}],'🧑':['c','man',{t:'#fff',c:'#ffb74d'}]},
 mulla:{'🧔':['c','man',{beard:1,t:'#fff',c:'#2e7d32'}],'👳':['c','man',{beard:1,t:'#fff',c:'#2e7d32'}]},ramanna:{'🧑‍⚖️':['c','man',{t:'#ff9800',c:'#fff8e1'}],'👨‍⚖️':['c','man',{t:'#ff9800',c:'#fff8e1'}]},
 krishna:{'👦':['c','boy'],'👦🏽':['c','boy']},bhoja:{'👳':['c','man',{t:'#fff',c:'#ffcc80'}]},betal:{'👻':['c','ghost'],'🧟':['c','ghost']}};
const SKY={rainbow:[200,110,1],sun:[330,48,1],moon:[330,48,1.4],cloud:[90,55,1],star:[200,40,1.2]};
const NIGHT={bank:'night',beach:'night',forest:'nightforest',village:'night',palace:'night',garden:'night',house:'room',river:'night',market:'night',mountain:'night',temple:'night',field:'night'};
const BGMAP={river:'bank',sea:'beach',pond:'bank',house:'room',night:'night',sky:'sky',space:'space'};
function fromEmoji(list,bg,col){const S=String.fromCharCode(0xFE0F);let B2=BGMAP[bg]||bg||'village';if(!B[B2])B2='village';
 const ground=[],back=[],sky=[],moods=[],gest=[],sig=[];let water=0;const cast=CAST[col]||{};
 (list||[]).forEach(e0=>{const e=e0.replace(new RegExp(S,'g'),''),e1=e.replace(/[\u{1F3FB}-\u{1F3FF}]/gu,'');const r=cast[e0]||cast[e]||cast[e1]||EM[e0]||EM[e]||EM[e+S]||EM[e1]||EM[e1+S];
  if(!r){if(e==='👑'&&list.some(z=>/🤴|👸/.test(z)))return;ground.push(['em',{t:e0,s:44},1,'p']);return}
  const k=r[0];
  if(k==='c'||k==='a'||k==='w'||k==='f')ground.push([r[1],Object.assign({},r[2]||{}),r[4]||(k==='c'?.95:1),k,r[3]]);
  else if(k==='fam'){ground.push(['man',{},.95,'c']);ground.push(['woman',{},.95,'c']);ground.push(['girl',{},.95,'c'])}
  else if(k==='crowd')sig.push('crowd');
  else if(k==='b')back.push([r[1],r[4]||1]);
  else if(k==='k')sky.push([r[1],r[2]||{}]);
  else if(k==='p')ground.push([r[1],Object.assign({},r[2]||{}),r[3]||1.4,'p',r[4]]);
  else if(k==='m')moods.push([r[1],r[2]]);
  else if(k==='g')gest.push(r[1]);
  else if(k==='i')sig.push('bulb');else if(k==='q')sig.push('q');else if(k==='say')sig.push('say');
  else if(k==='h'){water=1}});
 if(water&&B2!=='bank'&&B2!=='beach')B2='bank';
 if(sky.some(x=>x[0]==='moon')&&NIGHT[B2])B2=NIGHT[B2];
 if(B2==='night'||B2==='nightforest')sky.forEach(x=>{if(x[0]==='sun')x[0]='moon'});
 const ppl=ground.filter(g=>g[3]==='c');
 if(sig.includes('crowd')&&ppl.length<2){ground.push(['villager',{},.85,'c']);ground.push(['villager2',{},.85,'c'])}
 const G=ground.slice(0,5),n=G.length,gy=B2==='bank'||B2==='beach'?225:B2==='room'?215:205,out=[];
 back.slice(0,2).forEach((b,i)=>{if(b[0]==='palacebld'){if(B2!=='palace'&&B2!=='night'&&B2!=='court')out.push(['temple',i?80:320,gy-5,.9]);return}
  const x=i?70:330;out.push([b[0],x,b[0]==='mountain'?gy+5:gy-2,b[1]*(n>3?.85:1),{}])});
 if(/^(field|garden|village|desert)$/.test(B2))for(let j=sky.length-1;j>=0;j--)if(sky[j][0]==='sun')sky.splice(j,1);
 sky.slice(0,2).forEach((k,i)=>{const d=SKY[k[0]]||[200,50,1];out.push([k[0],i?70:d[0],d[1],d[2],k[1]])});
 const xs=n===1?[200]:n===2?[135,265]:n===3?[95,200,305]:n===4?[70,160,250,335]:[55,130,200,270,345];
 let pi=0,first=null,firstAny=null;
 G.forEach((g,i)=>{const x=xs[i],o=g[1];let y=gy;const k=g[3];const setAny=()=>{if(!firstAny&&k!=='p')firstAny={x,y,k}};
  if(k==='f'){const perch=back.some(b=>b[0]==='tree');y=perch?gy-95+((i%2)*14):gy-110+((i%2)*20)}
  if(k==='w'&&(B2==='bank'||B2==='beach'))y=g[0]==='boat'?190:178;
  if(g[4]==='sky')y=70;
  if(k==='p')y=gy+4;
  if(k==='c'){const m=moods[pi];if(m)o.m=m[0];if(gest[pi]&&gest[pi]!=='meet')o.arm=gest[pi];if(!first)first={x,y,o};pi++}
  if(k==='c'&&!o.a)o.a=g[4]==='walk'?'walk':(pi===1?'bob':'');
  if((k==='a'||k==='w'||k==='f'||k==='c')&&x>200&&!(k==='c'&&!o.arm))o.f=1;
  if(k==='c'&&gest.includes('meet')&&x>200)o.f=1;
  if(!o.m&&k==='c')o.m='calm';
  setAny();out.push([g[0],x,y,g[2],o])});
 const mood0=moods.find(m=>m[1])||(!ppl.length&&moods[0]?[moods[0][0],{happy:'😊',cry:'😢',sad:'😢',angry:'😠',surprised:'😲',scared:'😨',calm:''}[moods[0][0]]]:null);
 const anchor=first?Object.assign({k:'c'},first):firstAny||(G.length?{x:xs[0],y:gy,k:'p'}:null);
 if(anchor){const bx=Math.min(330,Math.max(70,anchor.x+(anchor.x>200?-55:55))),by=Math.max(70,anchor.y-(anchor.k==='c'?95:anchor.k==='f'?25:60));
  if(sig.includes('bulb'))out.push(['bulb',anchor.x,by-10,1.3,{a:'pulse'}]);
  else if(mood0&&mood0[1])out.push(['bubble',bx,by+10,.8,{t:mood0[1]}]);
  else if(sig.includes('q'))out.push(['bubble',bx,by+10,.8,{t:'❓'}])}
 return {bg:B2,p:out}}

function draw(pic){if(!pic||!pic.bg)return '';let s='<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block" role="img" aria-hidden="true">'+CSS+(B[pic.bg]||B.palace);
 (pic.p||[]).forEach(it=>{const n=it[0],x=it[1],y=it[2],sc=it[3]||1,o=it[4]||{};const f=P[n];if(!f)return;
  s+='<g transform="translate('+x+','+y+') scale('+(o.f?-sc:sc)+','+sc+')"><g class="'+(AN[o.a]||'')+'">'+f(o)+'</g></g>'});
 return s+'</svg>'}
window.GSART={draw,fromEmoji,parts:Object.keys(P),bgs:Object.keys(B)};
})();
