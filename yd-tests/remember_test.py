import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ydharness as H
from back_voice_test import UA
from playwright.sync_api import sync_playwright
r=[];O=os.environ.get('SHOT','/tmp/')
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch();E=[]
    for kid,lang in(('yuvaan','en'),('ditya','te')):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e.stack)[:300]));g.set_default_timeout(9000);g.goto(url);g.wait_for_timeout(2500)
        V=lambda:g.evaluate("getNav().v");A=lambda:g.inner_text('#app')
        g.evaluate(f"LLANG='{lang}';openChild('{kid}')");g.wait_for_timeout(200);g.evaluate("YDH.open('learn')");g.wait_for_selector('#ydToday .card');ck('no old books, no line','YDRem' not in g.inner_html('#ydToday'))
        ids=['bd_peacock','m_winch','a_stoat','s_io','p_protea','e_mesa','o_tarpon']
        g.evaluate("ids=>{const o=exGet();ids.forEach((x,i)=>o.u[x]={n:1,s:2,at:Date.now()-864e5*(i+2)});o.u['b_hair']={n:1,s:1,at:Date.now()};exPut(o)}",ids)
        ck('opened today is not asked','b_hair' not in g.evaluate("YDRem.due()") and g.evaluate("YDRem.due().length")==7,g.evaluate("YDRem.due()"))
        g.evaluate("YDH.open('learn')");g.wait_for_selector('#ydToday [onclick="YDRem.start()"]');g.screenshot(path=O+f'rem_l_{kid}.png');g.click('#ydToday [onclick="YDRem.start()"]')
        def ans(right):
            g.wait_for_selector('#remQ .ydO');g.wait_for_timeout(150)
            i=g.evaluate("YDRem.Q.i");a=g.evaluate("(()=>{const q=YDRem.Q.L[YDRem.Q.i].q;return (LLANG==='te'&&q.q_te&&q.o_te?q.o_te:q.o)[q.a]})()")
            for t in range(4):
                g.wait_for_timeout(150);L=g.evaluate("[...document.querySelectorAll('#remQ .ydO')].map(b=>b.textContent)")
                if right and a in L:g.evaluate("t=>[...document.querySelectorAll('#remQ .ydO')].find(b=>b.textContent===t).click()",a);break
                if right:   # "None of these" asked for the answer in words
                    g.evaluate("[...document.querySelectorAll('#remQ .ydO')].pop().click()");g.wait_for_timeout(150);g.fill('#remQ #ydTi',a);g.click('#remQ #ydTb');break
                g.evaluate("t=>[...document.querySelectorAll('#remQ .ydO')].find(b=>b.textContent!==t).click()",a);g.wait_for_selector('#remQ #ydRe',timeout=3000);g.click('#remQ #ydRe');g.wait_for_timeout(200)
                if t==1:break
            g.wait_for_function("i=>!YDRem.Q||YDRem.Q.i>i",arg=i,timeout=6000)
        if True:
            g.wait_for_selector('#remQ .ydO');g.screenshot(path=O+f'rem_q_{kid}.png');ck('width',g.evaluate('document.documentElement.scrollWidth<=391'))
            for k in range(5):ans(k!=1)
            g.wait_for_timeout(200);t=A();ck('score 4/5','4 / 5' in t,t[:80]);ck('book to read again',g.locator('#app button.card').count()==1);g.screenshot(path=O+f'rem_e_{kid}.png')
            o=g.evaluate("YDRem.get()");ck('steps',sorted(x[0] for x in o['b'].values())==[0,1,1,1,1],o);ck('next days',g.evaluate("(()=>{const d=Math.floor((Date.now()+198e5)/864e5);return Object.values(YDRem.get().b).every(x=>x[1]-d===(x[0]?3:1))})()"));ck('day line',o['h'][-1][1:]==[4,5])
            g.click('#app button.card');g.wait_for_timeout(700);ck('opens the book',V()=='exPlay');g.evaluate('ydBack()');g.wait_for_timeout(400);g.evaluate('ydBack()') if V()!='hub' else 0;g.wait_for_timeout(400);ck('back to learn',V() in('hub','ex'),V())
            g.evaluate("YDH.open('learn')");g.wait_for_selector('#ydToday .card');g.wait_for_timeout(300);ck('done for today','✅ 4 / 5' in g.inner_text('#ydToday'),g.inner_text('#ydToday')[-60:]);ck('two still due',g.evaluate("YDRem.due().length")==2,g.evaluate("YDRem.due()"))
            g.evaluate("YDRem.start()");g.wait_for_timeout(400);g.evaluate('ydBack()');g.wait_for_timeout(300);ck('back',V()=='hub',V())
    print(sum(r),'/',len(r),'errors',len(E),E[:3])
