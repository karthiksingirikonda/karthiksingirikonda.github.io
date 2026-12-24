import sys
sys.path.insert(0,'/home/claude/karthiksingirikonda.github.io/yd-tests')
import ydharness as H
from back_voice_test import UA
from playwright.sync_api import sync_playwright
r=[];O='/home/claude/runner/tmp_sale/'
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch();E=[]
    KS=('maze','snake','dodge','brick','jump','shoot','whack','race','spell','tale','quiz','pairs','pop')
    BOT={'jump':"()=>{window.__b=setInterval(()=>{const r=YDMake.R;if(!r||!r.dbg)return;r.safe=Date.now()+9e3;const o=r.dbg.it.find(o=>!o.g&&o.x>3&&o.x<5.2);if(o)r.dbg.go()},30)}",
     'shoot':"()=>{window.__b=setInterval(()=>{const r=YDMake.R;if(!r||!r.dbg)return;const f=r.dbg.F.slice().sort((a,b)=>b.y-a.y)[0];if(f)r.dbg.hx=f.x},30)}",
     'whack':"()=>{window.__b=setInterval(()=>{const r=YDMake.R;if(!r||!r.dbg)return;if(!r.dbg.bad)document.querySelector('#mkP [data-i=\"'+r.dbg.on+'\"]').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))},150)}",
     'race':"()=>{window.__b=setInterval(()=>{const r=YDMake.R;if(!r||!r.dbg)return;const b=document.querySelector('#mkQn [data-v=\"'+r.dbg.v+'\"]');b&&b.click()},200)}",
     'spell':"()=>{window.__b=setInterval(()=>{const r=YDMake.R;if(!r||!r.dbg)return;const n=[...document.querySelectorAll('#mkS span')].filter(x=>x.textContent).length,b=[...document.querySelectorAll('#mkP [data-c]')].find(b=>!b.disabled&&b.dataset.c===r.dbg.w[n]);b&&b.click()},120)}",
     'tale':"()=>{window.__b=setInterval(()=>{const b=document.querySelector('#mkP [data-w]');b&&b.click()},300)}"}
    for kid,lang in(('yuvaan','en'),('ditya','te')):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e.stack)[:300]));g.set_default_timeout(8000)
        g.goto(url);g.wait_for_timeout(2500);g.evaluate(f"LLANG='{lang}';openChild('{kid}')");g.wait_for_timeout(400);g.evaluate("YDMake.hub()");g.wait_for_timeout(1900)
        V=lambda:g.evaluate("getNav().v");A=lambda:g.inner_text('#app');W=lambda:g.evaluate('document.documentElement.scrollWidth<=391')
        ck('hub 13',g.locator('#app .kt').count()==13 and W());g.screenshot(path=O+f'mk2_hub_{lang}.png',full_page=True)
        for k in BOT:
            g.evaluate(f"YDMake.how('{k}')");g.wait_for_timeout(100);ck(k+' how',V()=='mkh' and W() and 'undefined' not in A())
            g.evaluate(f"YDMake.demo('{k}')");g.wait_for_timeout(900);ck(k+' demo',V()=='mkp' and W());g.evaluate('ydBack()');g.wait_for_timeout(150);ck(k+' back',V()=='mkh' and g.evaluate('YDMake.R===null'),V())
            g.evaluate(f"YDMake.start('{k}')");g.wait_for_timeout(200);ck(k+' build',V()=='mkb' and W() and 'undefined' not in A(),A()[:90]);g.screenshot(path=O+f'mk2_b_{k}_{lang}.png',full_page=True)
            if k in('jump','shoot','whack'):g.evaluate("YDMake.set_wn2('10');YDMake.set_lv('2');YDMake.set_sp('1')")
            if k=='shoot':g.evaluate("YDMake.set_nf('4')")
            if k=='jump':g.evaluate("YDMake.set_eat('2')")
            if k=='spell':
                g.evaluate("YDMake.set_ws('own')");g.evaluate("YDMake.test()");ck('needs words',V()=='mkb');g.fill('#mkW','because, friend,  tree , 9x');g.wait_for_timeout(50)
            if k=='tale':
                g.evaluate("YDMake.addpg()");g.evaluate("YDMake.test()");ck('empty page refused',V()=='mkb');g.fill('[data-pt="3"]','The end <b>of all</b>');g.fill('[data-pc="1-0"]','Go on');g.select_option('[data-pg="1-0"]','4');g.evaluate("YDMake.set_pic('3|🐉')");ck('kept text','The end' in g.input_value('[data-pt="3"]') and g.evaluate('JSON.stringify(YDMake.G.pg[1].c)')=='[["Go on",4]]',g.evaluate('JSON.stringify(YDMake.G.pg)'))
                g.evaluate("YDMake.delpg(2)");ck('page removed, ways moved',g.evaluate('JSON.stringify([YDMake.G.pg[1].c,YDMake.G.pg[0].c.length])')=='[[["Go on",3]],1]',g.evaluate('JSON.stringify(YDMake.G.pg.map(p=>p.c))'))
            g.fill('#mkN','N '+k);g.evaluate('YDMake.save()');g.wait_for_timeout(250);ck(k+' saved','N '+k in A());gid=g.evaluate("JSON.parse(localStorage.getItem('ydMK_'+CHILD.id)).slice(-1)[0].id")
            g.evaluate(f"YDMake.play('{gid}')");g.wait_for_timeout(1200);g.evaluate(BOT[k]);g.wait_for_timeout(1500 if k!='tale' else 100);g.screenshot(path=O+f'mk2_p_{k}_{lang}.png')
            if k in('jump','shoot','whack'):
                try:g.wait_for_function("document.querySelector('[onclick=\"YDMake.next()\"]')",timeout=60000)
                except Exception:ck(k+' level 1 won',0,A()[:120]);g.evaluate("clearInterval(__b)");continue
                g.screenshot(path=O+f'mk2_lv_{lang}.png');sv=g.evaluate('YDMake.G.sp');g.evaluate('YDMake.next()');g.wait_for_timeout(300);ck(k+' level 2','2/2' in g.inner_text('#mkH'),g.inner_text('#mkH'))
            try:g.wait_for_function("!YDMake.R&&!document.querySelector('[onclick=\"YDMake.next()\"]')",timeout=90000);ck(k+' won',('📖' if k=='tale' else '🏆') in A(),A()[:90])
            except Exception:ck(k+' ends',0,A()[:120])
            g.evaluate("clearInterval(__b)");ck(k+' game unchanged after levels',g.evaluate("YDMake.G.sp")==(1 if k in("jump","shoot","whack") else 0) and (k!='shoot' or g.evaluate("YDMake.G.nf")==4),g.evaluate("[YDMake.G.sp,YDMake.G.nf]"))
            g.evaluate('YDMake.hub()');g.wait_for_timeout(200)
        # lose on purpose
        g.evaluate("YDMake.demo('race')");g.wait_for_function("!YDMake.R",timeout=90000);ck('race can be lost','💪' in A())
        # the other child sees the games
        o='ditya' if kid=='yuvaan' else 'yuvaan';g.evaluate(f"openChild('{o}')");g.wait_for_timeout(300);g.evaluate("YDMake.hub()");g.wait_for_timeout(1900);ck('sibling games','🎁' in A() and 'N tale' in A(),A()[:150]);g.evaluate("document.querySelector('[onclick^=\"YDMake.sibplay\"]').click()");g.wait_for_timeout(500);ck('sibling plays',V()=='mkp');g.evaluate('ydBack()');g.wait_for_timeout(200);ck('back to hub',V()=='mk',V())
        # an old saved game (without levels) still opens
        g.evaluate("localStorage.setItem('ydMK_'+CHILD.id,JSON.stringify([{id:'old1',k:'brick',name:'Old',hero:'😀',foe:'👻',food:'🟡',bg:0,sp:0,nf:1,hit:'life',eat:'1',win:'all',wn2:'20',rows:3,map:[],mi:0,qs:[],set:'x2',own:[],sum:'x2'}]));YDMake.edit('old1')");g.wait_for_timeout(200);ck('old game edits','undefined' not in A() and V()=='mkb');g.evaluate("YDMake.play('old1')");g.wait_for_timeout(400);ck('old game plays',V()=='mkp');g.evaluate("YDMake.hub()")
    print(sum(r),'/',len(r),'errors',len(E),E[:3])
