/* W46 (Wed 30/12/26) – Ditya thinks for herself in every game: nothing shines, nothing is told first.
   Wrong = the reason, a few seconds to think, then try again; after 2 wrong tries (3 when there are more choices) the answer comes with the explanation, and the question comes back later.
   💡 Clue only helps her think. Every wrong try and clue is counted for the parents' Learning report (row "think": one line per game per day). */
const TK={W:4000,N:{babies:'Animal babies',partsKid:'My body',namesKid:'What is it?',actionsKid:'Guess the action',bub:'Bubble letters',col:'Colour match',race:'Little Racer',word:'Word game',fruit:'Fruit Garden',chess:'Chess star game',groups:'Animal groups',parts:'Name the part',alike:'Look-alikes',names:"What's it called?",actions:'Guess the action',wordY:'Word game',chessP:'Chess puzzles',chessG:'Chess games',adv:'Adventure game'}};
window.TKN=TK.N;
/* one line per game per day and phone: q questions, f right the first time, w wrong tries, h clues, m the missed ones, s step count (the higher one wins when two copies meet) */
function tkLog(g,o){if(!CHILD)return;let dv='';try{dv=localStorage.getItem('ydDevT')||'';if(!dv){dv=Math.random().toString(36).slice(2,6);localStorage.setItem('ydDevT',dv)}}catch(e){}
 const s=srGet('think'),l=s._log||[],d=Math.floor((Date.now()+198e5)/864e5);let x=l.find(y=>y.g===g&&y.d===d&&y.v===dv);if(!x){x={t:Date.now(),d,g,v:dv,q:0,f:0,w:0,h:0,s:0,m:[]};while(l.some(y=>y.t===x.t))x.t++;l.push(x)}
 ['q','f','w','h'].forEach(k=>x[k]+=o[k]||0);x.s++;if(o.m){x.m=x.m.filter(y=>y!==o.m).concat([o.m]).slice(-5)}s._log=l.slice(-250);srPut('think',s)}
/* the "Wrong" card: reason, then the button opens after a few seconds */
function tkWrong(slot,why,speak,next,last,te){const T=(t,e)=>te?t:e;const el=$(slot);if(!el)return;const seq=NAVSEQ;TK.next=()=>{const b=$('#tkB');if(!b||b.disabled)return;el.innerHTML='';next()};
 el.innerHTML=`<div class="card" style="background:#FFF1F1;text-align:center;margin:8px 0"><b style="font-size:21px;color:#C62828">${T('✗ ఇది కాదు','✗ Wrong')}</b><div style="font-size:19px;margin-top:6px">${why}</div>${last?`<div style="background:#DDF5E3;border-radius:14px;padding:10px;margin-top:10px;font-size:20px"><b style="color:#1E7A3C">${T('✓ జవాబు','✓ The answer')}</b><div>${last[0]}</div></div>`:''}<button id="tkB" class="primary" disabled style="width:100%;min-height:60px;font-size:20px;margin-top:10px" onclick="TK.next()">${last?T('👀 చూడు, విను…','👀 Look and listen…'):T('🤔 ఆలోచించు…','🤔 Think…')}</button></div>`;
 try{el.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}sayFree(T('ఇది కాదు. ','This is wrong. ')+speak+(last?T(' ఇప్పుడు జవాబు చూడు. ',' Now see the answer. ')+last[1]+(last[2]?'':T(' గుర్తు పెట్టుకో.',' Remember it. It will come back.')):T(' ఆలోచించి మళ్ళీ చెప్పు.',' Think, and try again.')),te?'te':'en');
 setTimeout(()=>{const b=$('#tkB');if(seq===NAVSEQ&&b){b.disabled=false;b.textContent=last?(last[3]||T('▶ తర్వాత','▶ Next one')):T('🤔 ఆలోచించాను. మళ్ళీ చెప్తా','🤔 I thought. Try again')}},TK.W)}
function tkClue(slot,html,speak,g){const el=$(slot);if(!el||$('#tkB'))return;tkLog(g,{h:1});el.innerHTML=`<div class="card" style="background:#FFF6D6;text-align:center;margin:8px 0;font-size:20px;font-weight:800">💡 ${html}</div>`;sayFree(speak,'en')}
const tkSw=c=>`<span style="display:block;width:64px;height:64px;border-radius:50%;margin:6px auto;background:${c};border:3px solid #CBD5E1"></span>`,tkMax=p=>document.querySelectorAll('[id^='+p+']').length>3?3:2;
const TKBTN=f=>`<button style="min-height:52px" onclick="${f}">💡 Clue</button>`;
(function(){
/* the levels were reached with the answers shining: start these three again once */
try{if(!localStorage.getItem('ydTKfresh')){['bub','col','race'].forEach(g=>localStorage.removeItem('ydDT_'+g));localStorage.setItem('ydTKfresh','1')}}catch(e){}
/* ---------- picture quizzes: Animal babies, My body, What is it?, Guess the action ---------- */
const _o=openQuiz,_d=qzDraw,_p=qzPick,BACK={};
openQuiz=function(kind){if(CHILD&&CHILD.id==='ditya'&&kind==='actions')kind='actionsKid';const set=QZ_SETS[kind];if(!set||!set.kid)return bigOpen(kind);if(RESTING[CHILD.id])return showRest();
 const st=qzSt(),d=new Date().toDateString(),a=st[kind];if(a&&a.day===d&&a.played>=set.day)return _o(kind);
 ++NAVSEQ;Voice.stop();setNav({v:'quiz',id:CHILD.id,kind});if(!a||a.day!==d)st[kind]=Object.assign(a||{},{day:d,played:0});qzSave(st);
 const by={};set.items.forEach(x=>by[x[0]]=x);const bk=BACK[kind];let key;if(bk&&st[kind].played>=bk.at&&by[bk.k]){key=bk.k;delete BACK[kind]}else key=srPick(kind,set.items.map(x=>x[0]),x=>QSEG(by[x]));
 const it=by[key],seg=QSEG(it),nm=f=>[...new Set(set.items.filter(x=>x[0]!==it[0]&&f(x)).map(x=>x[0]))];
 const opts=sdShuffle(sdShuffle(nm(x=>QSEG(x)===seg)).concat(sdShuffle(nm(x=>QSEG(x)!==seg))).slice(0,set.n-1).concat([it[0]]));
 QZ={kind,set,it,opts,g:null,fmt:'kid',test:false,srg:kind,seg,told:false,teach:tmGet(kind).mode==='teach',done:false,tries:0,wait:false};
 phPreload(kind,set.items.map(x=>x[0]));qzDraw();sayFree((it[4]||set.ask)+' Is it '+opts.join(', or ')+'?','en');
 {const sv=srGet(kind);if(set.items.filter(x=>!sv[x[0]]).length<4)gmMore(kind,set.items.map(x=>x[0]))}};
qzDraw=function(){_d();if(QZ&&QZ.set.kid){const r=$('#qzRes');if(r)r.insertAdjacentHTML('beforebegin','<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px"><button style="min-height:52px" onclick="tkQzSay()">🔈 Hear again</button>'+TKBTN('tkQzClue()')+'</div>')}};
window.tkQzSay=()=>{if(QZ&&!QZ.wait)sayFree((QZ.it[4]||QZ.set.ask)+' Is it '+QZ.opts.join(', or ')+'?','en')};
window.tkQzClue=()=>{if(!QZ||QZ.done||QZ.wait)return;const w=QZ.it[0].replace(/^(a|an|the) /,'');tkClue('#qzRes','It starts with <b style="font-size:28px">'+esc(w[0].toUpperCase())+'</b>','Look at the picture. The word starts with '+w[0].toUpperCase()+'. Say the words slowly.',QZ.kind)};
qzPick=function(i){if(!QZ||!QZ.set.kid)return bigPick(i);if(QZ.done||QZ.wait)return;const o=QZ.opts[i],k=QZ.kind,A=QZ.it[0];QZ.tries++;
 if(o===A){tkLog(k,{q:1,f:QZ.tries===1?1:0});return qzFinish(true)}
 const b=$('#qo'+i),x=QZ.set.items.find(y=>y[0]===o)||[o,'',''],last=QZ.tries>=2;b.style.background='#FFD9D9';b.style.borderColor='#E57373';b.disabled=true;QZ.wait=true;tkLog(k,{w:1,q:last?1:0,m:A});
 if(last){srMark(k,A,false);tmNote(k,false);const st=qzSt();st[k].played=(st[k].played||0)+1;qzSave(st);BACK[k]={k:A,at:st[k].played+2};QZ.done=true}
 tkWrong('#qzRes',`${phImg(k,x[0],x[1],56)}<div>This is <b>${esc(o)}</b>. ${esc(x[2]||'')}</div><div style="margin-top:6px;font-weight:800">${last?'':'Look at the question picture again.'}</div>`,'That is '+o+'. '+(x[2]||'')+(last?'':' Look at the picture again.'),()=>{if(last)return openQuiz(k);QZ.wait=false},last&&[phImg(k,A,QZ.it[1],56)+`<b style="font-size:24px">${esc(A)}</b><div>${esc(QZ.it[2])}</div>`,'The answer is '+A+'. '+QZ.it[2]])};
/* ---------- Yuvaan: Animal groups, Name the part, Look-alikes, What's it called?, Guess the action – the same way ----------
   Wrong = why it is wrong; after 2 wrong tries (3 with 4 choices or when he types) the answer with the explanation; the same question comes back after 2 others. */
function bigOpen(kind){const bk=BACK[kind],a=qzSt()[kind];if(!(CHILD&&bk&&bk.c===CHILD.id&&a&&a.played>=bk.at&&QZ_SETS[kind]&&QZ_SETS[kind].items.some(x=>x[0]===bk.k)))return _o(kind);
 delete BACK[kind];const sp=srPick;srPick=()=>bk.k;try{return _o(kind)}finally{srPick=sp}}
const first1=t=>String(t||'').split(/(?<=[.!?”"])\s+(?=[A-Z][\w -]*:)/)[0];
function bigWhy(o){const k=QZ.kind,A=QZ.it[0],find=n=>QZ.set.items.find(y=>y[0].toLowerCase()===n);
 if(k==='alike'){const x=find(o);return [x?first1(x[2]):o+'.','Read the question again, slowly.']}
 if(k==='groups'){const w=(o.match(/^an? (\w+) of /)||[0,o])[1],x=QZ.set.items.find(y=>gParts(y[0]).w===w);return [x?'We say “'+x[0]+'”. '+x[2]:'“'+w+'” is not used for '+QZ.g.a+'.','Think about '+QZ.g.a+'.']}
 const x=find(o);return [x?'“'+x[0]+'” is something else. '+(x[2]||''):'“'+o+'” is not the word we want.','Look at the question again.']}
/* one wrong try: n = how many tries this question has */
function bigWrong(o,n,more){const k=QZ.kind,A=QZ.it[0],y=bigWhy(o),last=QZ.tries>=n,Z=k==='actionsKid'?'actions':k;QZ.wait=true;tkLog(k,{w:1,q:last?1:0,m:A});let L=null;
 if(last){qzFinish(false);BACK[k]={k:A,at:qzSt()[k].played+2,c:CHILD.id};const nt=QZ.note||'';L=[`<b style="font-size:23px">${esc(A)}</b><div>${esc(QZ.it[2])}</div>${nt?`<div style="font-weight:800;margin-top:6px">${esc(nt)}</div>`:''}<div class="muted" style="margin-top:4px">🔁 This one will come back later – remember it!</div>`,'The answer is '+A+'. '+QZ.it[2]]}
 tkWrong('#qzRes',`${esc(y[0])}<div style="margin-top:6px;font-weight:800">${last?'':esc(more||y[1])}</div>`,y[0]+(last?'':' '+(more||y[1])),()=>{if(last)return openQuiz(Z);QZ.wait=false;const i=$('#qzIn');if(i){i.disabled=false;i.focus()}},L)}
function bigPick(i){if(!QZ||QZ.done||QZ.wait)return;const o=QZ.opts[i],b=$('#qo'+i);if(o===QZ.it[0]){QZ.tries++;tkLog(QZ.kind,{q:1,f:QZ.tries===1?1:0});return qzFinish(true)}
 QZ.tries++;b.style.background='#FFD9D9';b.style.borderColor='#E57373';if(QZ.opts.length>2)b.disabled=true;bigWrong(o,QZ.opts.length>3?3:2)}
const _t=qzType;qzType=function(){if(!QZ||QZ.set.kid)return _t();if(QZ.done||QZ.wait)return;const inp=$('#qzIn'),raw=(inp.value||'').trim().toLowerCase().replace(/\s+/g,' ');if(!raw)return;
 const gr=QZ.kind==='groups',tgt=gr?QZ.g.w:QZ.it[0].toLowerCase(),v=gr?raw.replace(/^an? /,'').split(' ')[0]:raw.replace(/^(a|an|the) /,'');
 if(gr&&(GALSO[QZ.g.a]||[]).includes(v)){const m='Yes, people say “'+gPhrase(v,QZ.g.a)+'” too. Now find the special word.';$('#qzHint').textContent=m;inp.value='';sayFree(m,'en');return}
 QZ.tries++;inp.disabled=true;
 if(v===tgt){tkLog(QZ.kind,{q:1,f:QZ.tries===1?1:0});return qzFinish(true)}
 let n=0;while(n<v.length&&v[n]===tgt[n])n++;const near=n>=3&&Math.abs(v.length-tgt.length)<=2,clue='Clue: it starts with '+tgt[0].toUpperCase()+' and has '+tgt.length+' letters.';$('#qzHint').textContent=clue;inp.value='';
 bigWrong(gr?'a '+v+' of '+QZ.g.a:v,3,near?'The first '+n+' letters are right. Check the spelling.':clue)};
})();
/* chess for Yuvaan: k 1 = mate / game won, 0 = wrong move in a puzzle or game not won, 2 = hint. Every puzzle and every game is counted once */
function tkChess(k){if(!CG||!CHILD)return;const z=CG.puz!=null,g=z?'chessP':'chessG',m=z?CH_PUZ[CG.puz][1]:'',n=CG.lg;if(k===2){CG.hl=1;return tkLog(g,{h:1})}CG.lg=1;
 if(!z){if(!n)tkLog(g,{q:1,f:k})}else if(!k)tkLog(g,{w:1,q:n?0:1,m});else if(!n)tkLog(g,{q:1,f:CG.hl?0:1})}
/* ---------- Bubble letters, Colour match, Little Racer ---------- */
const TKCOL={red:'like a tomato',blue:'like the sky',green:'like the leaves',yellow:'like a banana',orange:'like a carrot',purple:'like a brinjal',pink:'like a lotus',black:'like a crow',white:'like milk',brown:'like chocolate'},TKNUM=['','one','two','three','four','five','six','seven','eight','nine','ten'];
/* end of one question: right the first time counts as right, anything else as practice; returns the mode change */
function tkDtEnd(g){const f=!DT.qw;tkLog(g,{q:1,f:f?1:0});return dtScore(g,f,false)}
function tkDtAside(g){DT.skip=DT.T[0];try{const k='ydDTs_'+g;localStorage.setItem(k,JSON.stringify(JSON.parse(localStorage.getItem(k)||'[]').filter(x=>x!==DT.skip)))}catch(e){}}
function tkBubClue(){if(!DT||DT.busy)return;const i=DT_LET.findIndex(x=>x[0]===DT.T[0]),a=DT_LET[i-1],b=DT_LET[i+1];tkClue('#tkS',`<span style="font-size:30px;letter-spacing:10px">${a?a[0]:''} ? ${b?b[0]:''}</span>`,a&&b?'It comes after '+a[0]+' and before '+b[0]+'.':a?'It comes after '+a[0]+'.':'It is the first letter. It comes before B.','bub')}
function tkColClue(){if(DT&&!DT.busy)tkClue('#tkS',esc(TKCOL[DT.T[0]]||''),DT.T[0]+'. '+(TKCOL[DT.T[0]]||''),'col')}
function tkRaceSay(){const R=DT&&DT.row;if(R&&!R.done)sayFree((R.num?'Drive to number ':'Drive to ')+R.T.k,'en')}
function tkRaceClue(){const R=DT&&DT.row;if(!R||R.done)return;if(R.num)tkClue('#tkS','Count: '+'●'.repeat(+R.T.k),'Count the dots.','race');else tkClue('#tkS',esc(TKCOL[R.T.k]),R.T.k+'. '+TKCOL[R.T.k],'race')}
/* ---------- Word game, Fruit Garden, Chess star game ---------- */
function tkWordClue(){if(!WG||WG.over)return;const L=WG.word.split(''),ex=sdShuffle('BDFGKLMNPRST'.split('').filter(c=>L.indexOf(c)<0)).slice(0,2);if(!WG.clueL){WG.clueL=sdShuffle(L.concat(ex)).join(' ');tkLog('word',{h:1})}WG.msg='💡 Use these letters: '+WG.clueL;wgDraw();sayFree('Look at the letters. Two of them are extra. Which ones make the word?','en')}
function tkWordWhy(g,s){const a=[],n=[],y=[];g.split('').forEach((c,i)=>(s[i]==='g'?a:s[i]==='y'?y:n).push(c));const J=x=>[...new Set(x)].join(', '),is=x=>new Set(x).size>1?' are':' is';return 'This is wrong. '+(a.length?J(a)+is(a)+' right. ':'')+(y.length?J(y)+is(y)+' in the word, but in another place. ':'')+(n.length?J(n)+is(n)+' not in the word. ':'')+'Think, and try again.'}
function tkFruitWhy(R,it){const N=it[1][0].toUpperCase()+it[1].slice(1);return R[0]==='fruit'?N+' is a vegetable':R[0]==='veg'?N+' is a fruit':R[0]==='red'||R[0]==='green'?N+' is '+it[3]:N+' starts with '+N[0]}
function tkChessWhy(p,r,c,a,b){const x=Math.abs(a-r),y=Math.abs(b-c),st=!x||!y,sl=x===y,T={rook:'The rook goes only straight. ',bishop:'The bishop goes only on the slants. ',queen:'The queen goes straight or on the slants. ',king:'The king goes only one step. ',knight:'The knight jumps like the letter L: two steps, then one step to the side. ',pawn:'The pawn goes only forward, one step. From its first place it can go two steps. '}[p];
 return T+(p==='king'?'That star is too far.':p==='knight'||p==='pawn'?'That star is in another place.':st?'That star is on a straight line.':sl?'That star is on a slant.':'That star is not on a straight line and not on a slant.')}
