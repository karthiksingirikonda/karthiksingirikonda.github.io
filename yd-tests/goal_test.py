import sys,json
sys.path.insert(0,'/home/claude/karthiksingirikonda.github.io/yd-tests')
import ydharness as H
from back_voice_test import UA
from playwright.sync_api import sync_playwright
r=[];O='/home/claude/runner/tmp_sale/'
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
IX=json.load(open('/home/claude/karthiksingirikonda.github.io/yd/learn/goal/index.json'));ids=[x for g in IX for x in g[1]]
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch();E=[]
    for kid in('yuvaan','ditya'):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e.stack)[:300]));g.set_default_timeout(8000)
        g.goto(url);g.wait_for_timeout(2500);A=lambda:g.inner_text('#app');W=lambda:g.evaluate('document.documentElement.scrollWidth<=391');V=lambda:g.evaluate("getNav().v")
        for lang in('en','te'):
            g.evaluate(f"LLANG='{lang}';openChild('{kid}')");g.wait_for_timeout(300);
            if lang=='en':g.screenshot(path=O+f'gl_home_{kid}.png',full_page=True)
            g.evaluate("[...document.querySelectorAll('#app .kt')].find(b=>/openGoal/.test(b.getAttribute('onclick'))).click()");g.wait_for_timeout(700)
            if lang=='te':ck('chosen opens',V()=='goal' and 'ఇదే' not in A());g.evaluate('YDGoal.list()');g.wait_for_timeout(200)
            ck('list',V()=='goalp' and g.locator('#app .kt').count()==41 and W(),V());g.screenshot(path=O+f'gl_list_{kid}_{lang}.png',full_page=True)
            for i,ic,te,en in ids:
                g.evaluate(f"YDGoal.show('{i}')");g.wait_for_function(f"YDGoal.G&&YDGoal.G.id==='{i}'&&getNav().j==='{i}'");t=A();ck(i,V()=='goal' and W() and 'undefined' not in t and (te if lang=='te' else en) in t and g.locator('#app li').count()>=14,t[:80])
                if i in('doctor','singer'):g.screenshot(path=O+f'gl_{i}_{kid}_{lang}.png',full_page=True)
                g.evaluate('ydBack()');g.wait_for_timeout(120);ck(i+' back',V()==('child' if lang=='te' and i=='doctor' else 'goalp'),V())
                if lang=='te' and i=='doctor':g.evaluate('YDGoal.list()');g.wait_for_timeout(60)
            if lang=='en':
                g.evaluate("YDGoal.show('doctor')");g.wait_for_timeout(300);g.evaluate("YDGoal.mine()");g.wait_for_timeout(100);ck('mine','My goal' in A() and "This week" in A())
                g.evaluate("YDGoal.done()");ck('step','1 steps done' in A() and 'Well done' in A())
                g.evaluate("YDGoal.check()")
                for k in range(5):
                    g.wait_for_selector('#gq0');g.evaluate("(()=>{const q=YDGoal.G.q[%d][1][0][0];[...document.querySelectorAll('[id^=gq]')].find(b=>b.textContent===(LLANG==='te'?YDGoal.G.q[%d][1][0][0]:YDGoal.G.q[%d][1][0][1])).click()})()"%(k,k,k));g.wait_for_timeout(1650)
                ck('quiz 5/5','5 / 5' in A(),A()[:60]);g.evaluate('ydBack()');g.wait_for_timeout(200);ck('back to job',V()=='goal');ck('kept','Last time' in A())
        g.evaluate("YDGoal.show('pilot')");g.wait_for_timeout(200);g.reload();g.wait_for_timeout(2600);ck('after reload same job',V()=='goal' and ('పైలట్' in A() or 'Pilot' in A()),V())
    print(sum(r),'/',len(r),'errors',len(E),E[:3])
