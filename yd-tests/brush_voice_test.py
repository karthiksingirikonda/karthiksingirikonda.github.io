"""Brushing: the count is always heard – family voices at once, family voices that come late, no family voices, slow or broken internet."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ydharness as H
from playwright.sync_api import sync_playwright
FAKE="""()=>{const c=new OfflineAudioContext(1,48000*60,48000),b=c.createBuffer(1,48000*60,48000),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.sin(i/20)*.2;CV.buf=b;CV.v=['Nanna','Ditya','Amma','Yuvaan'].map(w=>({who:w,lang:'x',m:Object.fromEntries([...Array(61).keys()].map(n=>[n,[Math.max(0,n-1)*.9,.8]]))}));CV.ready=true}"""
SPY="window.__n=[];speechSynthesis.speak=u=>{if(/^\\d+$/.test(u.text))__n.push(+u.text)};speechSynthesis.cancel=()=>{}"
REAL="window.Audio=function(s){const a=document.createElement('audio');if(s)a.src=s;return a}"
r=[]
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    def dev(kid='yuvaan'):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block');H.install(c);g=c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)[:200]));g.goto(url);g.wait_for_timeout(2500);g.evaluate(SPY);g.evaluate(REAL);g.evaluate(f"openChild('{kid}')");return g
    go="openRoutine('brushing')";st="document.querySelector('#brG').click()"
    # 1 voices ready
    g=dev();g.evaluate(FAKE);g.evaluate(go);g.wait_for_timeout(300);g.evaluate(st);g.wait_for_function("YDBrush.run()",timeout=15000);ck('ready: family track',g.evaluate("!!YDBrush.get().a&&YDBrush.get().v===true"));g.evaluate("YDBrush.seek(12)");g.wait_for_timeout(2500);ck('ready: no phone numbers on top',g.evaluate("__n.length")==0 and 'Nanna' in g.inner_text('#brW'),g.evaluate('__n'));ck('sound is really in the track',g.evaluate("(async()=>{const x=new OfflineAudioContext(1,16000,16000),d=(await x.decodeAudioData(await (await fetch(YDBrush.get().a.src)).arrayBuffer())).getChannelData(0);let m=0;for(let i=16000*11;i<16000*12;i++)m=Math.max(m,Math.abs(d[i]));return m})()")>.1);ck('1 errors',not g.er,g.er)
    # 2 no family voices at all → the phone says the numbers
    for kid in('yuvaan','ditya'):
        g=dev(kid);g.evaluate(go);g.wait_for_timeout(300);g.evaluate(st);g.wait_for_function("YDBrush.run()",timeout=15000);g.evaluate("YDBrush.seek(10.5)");g.wait_for_timeout(4300);n=g.evaluate('__n');ck(kid+': phone counts',len(n)>=3 and n==list(range(n[0],n[0]+len(n))),n);ck('screen = voice',str(n[-1]) in g.inner_text('#rtCount'),(n,g.inner_text('#rtCount')))
    # 3 the family voices come while brushing
    g.evaluate("window.__p0=YDBrush.pos();window.__t0=performance.now()");g.evaluate(FAKE);g.wait_for_function("YDBrush.get().v===true",timeout=15000);g.wait_for_timeout(1500);k=g.evaluate("__n.length");d=g.evaluate("(YDBrush.pos()-__p0)-(performance.now()-__t0)/1000");ck('late: changes over at the same second',abs(d)<1.6,d);g.wait_for_timeout(2500);ck('late: phone numbers stop',g.evaluate("__n.length")==k,(k,g.evaluate("__n.length")));ck('late: only one sound',g.evaluate("!YDBrush.get().a.paused"));g.evaluate("YDBrush.seek(219)");g.wait_for_timeout(2500);ck('finishes with the star','అయిపోయింది' in g.inner_text('#app'),g.inner_text('#app')[:80]);ck('2-3 errors',not g.er,g.er)
    # 4 internet fails twice, then works
    g=dev();g.evaluate("""f=>{CV.ready=false;CV.none=false;let k=0;CV.sync=async()=>{k++;window.__k=k;if(k>=3)(0,eval)('('+f+')')()}}""",FAKE);g.evaluate(go);g.evaluate(st);g.wait_for_function("YDBrush.run()",timeout=20000);ck('retry: family voices',g.evaluate("YDBrush.get().v===true&&__k===3"),g.evaluate("[YDBrush.get().v,__k]"))
    # 5 the sound track cannot be made: still counted
    g=dev();g.evaluate(FAKE);g.evaluate("window.OfflineAudioContext=window.webkitOfflineAudioContext=function(){throw new Error('no')};window.__c=[];CV.say=(n,i)=>{__c.push(n);return true}");g.evaluate(go);g.evaluate(st);g.wait_for_function("YDBrush.run()",timeout=20000);g.evaluate("YDBrush.seek(10.2)");g.wait_for_timeout(3500);ck('no track: family voice live',len(g.evaluate('__c'))>=2,g.evaluate('__c'))
    # 6 pause, go on, voice switched off
    g=dev();g.evaluate(FAKE);g.evaluate(go);g.wait_for_timeout(300);g.evaluate(st);g.wait_for_function("YDBrush.run()",timeout=15000);g.evaluate("YDBrush.seek(20)");g.wait_for_timeout(600);g.evaluate(st);g.wait_for_timeout(300);a=g.evaluate("YDBrush.pos()");g.wait_for_timeout(1200);ck('pause holds',abs(g.evaluate("YDBrush.pos()")-a)<.3);g.evaluate(st);g.wait_for_function("YDBrush.run()");g.wait_for_timeout(1200);ck('goes on',g.evaluate("YDBrush.pos()")>a+.6)
    # 7 the sound stands still → the count goes on and is heard
    g=dev();g.evaluate(FAKE);g.evaluate(go);g.wait_for_timeout(300);g.evaluate(st);g.wait_for_function("YDBrush.run()",timeout=15000);g.evaluate("YDBrush.seek(20)");g.wait_for_timeout(500);g.evaluate("window.__c=[];const o=CV.say;CV.say=(n,i)=>{__c.push(n);return o(n,i)};const a=YDBrush.get().a;a.onpause=null;a.pause();window.__q=YDBrush.pos()");g.wait_for_timeout(6500);ck('stuck: goes on',g.evaluate("YDBrush.pos()-__q")>1.5,g.evaluate("YDBrush.pos()-__q"));ck('stuck: heard',g.evaluate("__c.length>0||!YDBrush.get().a.paused"))
    # 8 voice switched off by the family → quiet on purpose
    g=dev();g.evaluate(FAKE);g.evaluate("localStorage.setItem('ydCVoff_routine','1')");g.evaluate(go);g.wait_for_timeout(300);ck('off: button shown','🔇' in g.inner_text('#app'));g.evaluate(st);g.wait_for_function("YDBrush.run()",timeout=15000);g.evaluate("YDBrush.seek(11)");g.wait_for_timeout(2500);ck('off: quiet',g.evaluate('__n.length')==0)
    # 9 the ⏲️ Timer without family voices: the phone counts; with them: no phone numbers
    g=dev();g.evaluate("openFTimer();ftStart()");g.wait_for_timeout(4300);n=g.evaluate('__n');ck('timer: phone counts',n[:3]==[1,2,3],n);g.evaluate(FAKE);g.wait_for_timeout(1200);k=g.evaluate('__n.length');g.wait_for_timeout(2500);ck('timer: family voices take over',g.evaluate('__n.length')==k and g.evaluate('CV.run.src.length')>0);g.evaluate('ftStop()');g.wait_for_timeout(1500);ck('timer: stops',g.evaluate('__n.length')==k);ck('9 errors',not g.er,g.er)
    print(sum(r),'/',len(r))
