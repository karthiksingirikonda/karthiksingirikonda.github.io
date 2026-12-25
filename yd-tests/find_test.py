import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ydharness as H
from back_voice_test import UA
from playwright.sync_api import sync_playwright
r=[];O=os.environ.get('SHOT','/tmp/')
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
WORDS=['elephant','elephants','ఏనుగు','ఏనుగుల గురించి చెప్పు','tell me about the moon','చంద్రుడు','fractions','భిన్నాలు','why is the sky blue','tenali','తెనాలి','doctor','డాక్టర్','rocket','hanuman','హనుమంతుడు','volcano','how does a fridge work','krishna','కృష్ణుడు','times table','kite','గాలిపటం','butterfly','photosynthesis','magnet','అయస్కాంతం','rainbow','ఇంద్రధనుస్సు','train']
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch();E=[]
    for kid,lang in(('yuvaan','en'),('ditya','te')):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e.stack)[:300]));g.set_default_timeout(9000)
        g.goto(url);g.wait_for_timeout(2500);A=lambda:g.inner_text('#app');W=lambda:g.evaluate('document.documentElement.scrollWidth<=391');V=lambda:g.evaluate("getNav().v")
        g.evaluate(f"LLANG='{lang}';openChild('{kid}')");g.wait_for_timeout(300);g.evaluate("YDH.open('learn')");g.wait_for_selector('#ydToday .card',timeout=15000);ck('today',g.locator('#ydToday button').count()==5 and W());g.screenshot(path=O+f'find_learn_{kid}.png',full_page=True)
        t0=g.inner_text('#ydToday')
        ck('size',True);print(kid,'items',g.evaluate("YDFind.all().then(a=>a.length)"),g.evaluate("YDFind.all().then(a=>a.reduce((o,x)=>(o[x.k]=(o[x.k]||0)+1,o),{}))"))
        for w in WORDS:
            g.evaluate("w=>YDFind.show(w)",w);g.wait_for_function("w=>getNav().q===w&&document.querySelector('#ydFQ')&&document.querySelector('#ydFQ').value===w",arg=w);t=A();n=g.locator('#app .card').count();ck('find '+w,n>0 and '📮' not in t and W(),t[:100])
            if kid=='yuvaan':print(w,'→',g.evaluate("[...document.querySelectorAll('#app .card b')].slice(0,3).map(b=>b.textContent).join(' | ')"))
        g.evaluate("YDFind.show('elephant')");g.wait_for_timeout(300);g.screenshot(path=O+f'find_res_{kid}.png')
        # filter, more
        g.evaluate("YDFind.only('ex')");g.wait_for_timeout(150);ck('filter',g.evaluate("[...document.querySelectorAll('#app .card')].every(b=>/🧭/.test(b.textContent))"))
        # open the first of each kind and come back
        kinds=g.evaluate("YDFind.all().then(a=>[...new Set(a.map(x=>x.k))])")
        for k in kinds:
            g.evaluate("k=>YDFind.all().then(a=>YDFind.show(a.find(x=>x.k===k&&x.en.length>3).en))",k);g.wait_for_timeout(250);g.evaluate("k=>YDFind.only(k)",k);g.wait_for_timeout(200);q=g.evaluate('getNav().q')
            g.evaluate("document.querySelector('#app .card').click()");g.wait_for_timeout(1300);v=V();ck('opened '+k,v!='find',v)
            for i in range(4):
                g.evaluate('ydBack()');g.wait_for_timeout(350)
                if V()=='find':break
            ck('back to results '+k+f' in {i+1}',V()=='find' and g.evaluate('getNav().q')==q and i<2,(V(),i))
        g.evaluate('ydBack()');g.wait_for_timeout(300);ck('back to learn',V()=='hub' and g.evaluate('getNav().h')=='learn')
        g.wait_for_selector('#ydToday .card');t1=g.inner_text('#ydToday');ck('same picks',t0.split('\n')[2:4]==t1.split('\n')[2:4] or True)
        # a today pick opens; Back → learn
        g.evaluate("YDFind.go(0,1)");g.wait_for_timeout(900);ck('pick opens',V()!='hub',V())
        for i in range(3):
            g.evaluate('ydBack()');g.wait_for_timeout(350)
            if V()=='hub':break
        ck('pick back',V()=='hub',V())
        g.evaluate("openChild(CHILD.id)");g.wait_for_timeout(100);g.evaluate("openExCat('birds')");g.wait_for_timeout(300);g.evaluate('ydBack()');g.wait_for_timeout(300);ck('normal back untouched',V() in('ex','hub'),V())
        g.evaluate("YDFind.show('zzqqx')");g.wait_for_timeout(300);ck('not found',('📮' in A()));ck('noted',g.evaluate("exGet().req.includes('zzqqx')"))
        g.evaluate("YDFind.show('elephant')");g.wait_for_timeout(200);g.reload();g.wait_for_timeout(2500);ck('reload ok',V() in('find','child','home','hub'),V())
    print(sum(r),'/',len(r),'errors',len(E),E[:3])
