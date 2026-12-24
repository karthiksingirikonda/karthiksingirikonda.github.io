/* W17 (Thu 24/12/26) – ⏲️ Timer: one tap, counts up till Stop. The four family voices count minute by minute, round and round;
   the top shows "5 minutes over", "6 minutes over"… After the 4th minute the phone voice says the minute, because the recordings only say "1 minute over". */
(function(){
'use strict';
const $q=s=>document.querySelector(s);let LOCK=null;
const mins=s=>Math.floor(s/60),word=m=>m+(m===1?' minute':' minutes')+' over';
async function awake(on){try{if(on){if(!LOCK&&navigator.wakeLock)LOCK=await navigator.wakeLock.request('screen')}else if(LOCK){LOCK.release();LOCK=null}}catch(e){LOCK=null}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&SW&&SW.ft){LOCK=null;awake(true)}});
const who=s=>{try{return CV.ready&&CV.on('timer')?'🗣️ '+CV.v[CV.who(s)].who+' · '+CV.v[CV.who(s)].lang:''}catch(e){return ''}};
function show(n,s){const m=mins(s);const p=$q('#ftN');
 if(p){const b=$q('#bigTimer');if(b)b.remove();p.textContent=n;$q('#ftM').textContent=m?word(m):'Go!';$q('#ftT').textContent=mmss(s);$q('#ftW').textContent=who(s)}
 else bigBox('<div style="font-size:16px">'+(m?word(m):'Timer')+'</div><span>'+n+'</span><div style="font-size:13px">⏲️ '+mmss(s)+' · tap</div>')}
window.openFTimer=function(){++NAVSEQ;Voice.stop();setNav({v:'ftimer',id:CHILD.id});tmClose();const on=SW&&SW.ft;
 render(`<b style="font-size:22px">⏲️ Timer</b><div class="card" style="text-align:center;background:linear-gradient(180deg,#1F2A44,#3F51B5);color:#fff;padding:22px 12px;margin-top:8px">
 <div id="ftM" style="font-size:34px;font-weight:900;line-height:1.2;min-height:42px;color:#FFE082">${on?'':'Ready'}</div><div id="ftN" style="font-size:110px;font-weight:900;line-height:1.1;font-variant-numeric:tabular-nums">0</div><div id="ftT" style="font-size:26px;font-weight:800">0:00</div><div id="ftW" style="font-size:16px;min-height:22px;margin-top:4px"></div></div>
 <button id="ftB" class="${on?'':'green'}" style="width:100%;min-height:72px;font-size:26px;font-weight:900;margin-top:14px;${on?'background:#E53935;color:#fff':''}" onclick="${on?'ftStop()':'ftStart()'}">${on?'⏹ Stop':'▶ Start'}</button>
 ${window.CV?CV.btn('timer'):''}`,true);if(on){const s=Math.floor((Date.now()-SW.t0)/1000);show(CV.num(s),s)}};
window.ftStart=function(){if(TM){clearInterval(TM.i);TM=null}if(SW){clearInterval(SW.i);SW=null}const t0=Date.now();SW={t0,i:0,ft:1};CV.start('timer',t0,show);awake(true);openFTimer()};
window.ftStop=function(){if(!SW)return openFTimer();const s=Math.floor((Date.now()-SW.t0)/1000);SW=null;CV.stop('timer');awake(false);const b=$q('#bigTimer');if(b)b.remove();
 try{if(CHILD)api('logTimer',CHILD.id,'stopwatch','',s)}catch(e){}openFTimer();$q('#ftM').textContent='Total time';$q('#ftN').textContent=mmss(s);$q('#ftN').style.fontSize='80px';$q('#ftT').textContent='👏 Well done!';
 const m=mins(s),r=s%60;sayFree((m?m+(m===1?' minute ':' minutes '):'')+(r||!m?r+' seconds':'')+'. Well done!','en')};
const _stop=stopStopwatch;stopStopwatch=function(){if(SW&&SW.ft)return ftStop();return _stop.apply(this,arguments)};
})();
