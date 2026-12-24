import sys,os,json,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ydharness as H
from back_voice_test import UA
from playwright.sync_api import sync_playwright
r=[];O=os.environ.get('SHOT','/tmp/');STORE={}
_b=H.backoffice
def back(name,args):
    if name=='gameSave':STORE.setdefault(args[0],{})[args[1]]=args[2];return True
    if name=='gameLoad':return dict(STORE.get(args[0],{}))
    return _b(name,args)
H.backoffice=back
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch();E=[]
    def dev():
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e.stack)[:300]));g.set_default_timeout(9000);g.goto(url);g.wait_for_timeout(2500);return g
    g=dev();now=int(time.time()*1000)
    g.evaluate("openChild('yuvaan')");g.wait_for_timeout(300)
    g.evaluate("""async()=>{const ix=await exIndex(),ids=ix.order.slice(0,4),o=exGet();ids.forEach((x,i)=>o.u[x]={n:1,s:i?2:0,at:Date.now()-i*864e5*4});exPut(o);await eduIdx();const L=EDUIX.ch.find(c=>c.cl==='c4').ls;const st=eduSt();st.done={[L[0].id]:Date.now(),[L[1].id]:Date.now()-864e5*20};st.last=L[0].id;eduSave(st)}""")
    g.evaluate("openLearnItem('history',0)");g.wait_for_timeout(500);g.evaluate("F10.mgo()");g.wait_for_timeout(700);ck('history opened',g.evaluate("getNav().v")=='learnItem',g.evaluate("getNav().v"));ck('time kept',g.evaluate("F10.get().seen['history:indus']>1e12"))
    g.evaluate("YDGoal.show('pilot')");g.wait_for_timeout(400);g.evaluate("YDGoal.mine();YDGoal.done()")
    g.evaluate("YDMake.start('snake');YDMake.save()");g.wait_for_timeout(300)
    ck('rows kept',{'gearedu','gearfree','geargoal','gearmk'}<=set(STORE.get('yuvaan',{})),list(STORE.get('yuvaan',{})))
    # another device: nothing stored there
    n0=len(json.loads(STORE['yuvaan']['gearex_yuvaan'])['u'])
    h=dev();h.evaluate("openChild('yuvaan')");h.wait_for_timeout(200);h.evaluate("openEdu('c4')");h.wait_for_timeout(900);ck('lesson ticks reach another device',h.evaluate("Object.keys(eduSt().done||{}).length")==2 and h.evaluate("getNav().v")=='edu')
    h.evaluate("openChild('yuvaan')");h.wait_for_timeout(200);h.evaluate("openExplore()");h.wait_for_timeout(900);ck('a new phone keeps the opened books',n0==4 and h.evaluate("Object.keys(exGet().u).length")==4 and len(json.loads(STORE['yuvaan']['gearex_yuvaan'])['u'])==4,(n0,h.evaluate("Object.keys(exGet().u).length")))
    h.evaluate("ADMIN={token:'t'};ADMIN_VIEW&&0;adminHome('lrn')");h.wait_for_selector('#lrnOut summary',timeout=15000);t=h.inner_text('#lrnOut');print(t[:700])
    ck('two kids','Yuvaan' in t and 'Ditya' in t);ck('goal','Pilot' in t);ck('width',h.evaluate('document.documentElement.scrollWidth<=391'));h.screenshot(path=O+'rep.png',full_page=True)
    x=h.evaluate('YDRep.text()');print(x);ck('28 wide',max(map(len,x.split('\n')))<=28,max(map(len,x.split('\n'))));ck('copy counts','Explore books' in x)
    h.evaluate('YDRep.img()');h.wait_for_timeout(300);h.screenshot(path=O+'rep_img.png');h.evaluate("document.querySelector('#lrnX').click()");ck('closed',h.locator('#lrnImg').count()==0)
    n7=h.evaluate("document.querySelector('#lrnOut summary b').textContent");h.evaluate('YDRep.set(30)');h.wait_for_selector('#lrnOut summary',timeout=15000);h.wait_for_timeout(300);n30=h.evaluate("document.querySelector('#lrnOut summary b').textContent");ck('30 days more',int(n30)>int(n7),(n7,n30));h.evaluate('YDRep.set(1)');h.wait_for_selector('#lrnOut summary',timeout=15000);ck('today',h.evaluate("document.querySelector('#lrnOut summary b').textContent")=='1')
    print(sum(r),'/',len(r),'errors',len(E),E[:3])
