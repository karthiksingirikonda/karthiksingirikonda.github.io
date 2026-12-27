"""30 minutes a day; each next 10 minutes only with Gowthami's time PIN (test numbers only)."""
import sys,json
import ydharness as H
from back_voice_test import UA
from playwright.sync_api import sync_playwright
DB={}; OFF=[0]
def bo(name,a):
    if name=='gameSave': DB.setdefault(a[0],{})[a[1]]=a[2]; return {}
    if name=='gameLoad': return DB.get(a[0],{})
    if name=='adminLogin': return {'ok':a[1]=='556677','role':'gowthami','token':'x'}
    return _b(name,a)
_b=H.backoffice; H.backoffice=bo
ok=bad=0
def ck(n,c,x=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1; print('FAIL',n,str(x)[:300])
SHOT=sys.argv[1] if len(sys.argv)>1 else ''
PIN='908172'; PIN2='4471'
with sync_playwright() as p:
    srv,url=H.serve(); b=p.chromium.launch(); errs=[]
    def page(kid=None):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True); H.install(c)
        g=c.new_page(); g.on('pageerror',lambda e:errs.append(str(e)[:200])); g.goto(url); g.wait_for_function("typeof openChild==='function'&&typeof ydScr==='object'")
        g.wait_for_timeout(600)
        if kid: g.evaluate(f"openChild('{kid}')"); g.wait_for_timeout(700)
        return g
    J=lambda g,s:g.evaluate("(async()=>{return await (%s)})()"%s)
    body=lambda g:g.evaluate("document.body.innerText")
    def shot(g,n):
        if SHOT: g.screenshot(path=f'{SHOT}/{n}.png')
    def use(g,kid,sec): g.evaluate("([k,s])=>{const o=ydScr.get(k);o.s=s;localStorage.setItem('ydScr_'+k,JSON.stringify(o))}",[kid,sec])
    lim=lambda g,kid:g.evaluate(f"ydScr.limit(ydScr.get('{kid}'))")
    locked=lambda g:g.evaluate("!!document.querySelector('#ydLock')")
    def pin(g,x):
        g.fill('#ydPinIn',x); g.evaluate("ydPinGo('time')"); g.wait_for_timeout(1300)
    # --- before a PIN is made: the Parents password works, a wrong one does not
    g=page('ditya'); J(g,"openExplore()"); use(g,'ditya',1800); g.wait_for_timeout(1500); ck('locks at 30',locked(g)); shot(g,'1_lock')
    g.click('#ydLock button.primary'); g.wait_for_timeout(500); t=body(g); ck('one tap asks for +10','+10 minutes' in t and '+15' not in t); ck('wording: password','type your password' in t)
    pin(g,'111'); ck('wrong password stays',locked(g) and lim(g,'ditya')==1800); pin(g,'556677'); ck('no PIN yet: password opens 10',not locked(g) and lim(g,'ditya')==2400,lim(g,'ditya'))
    # --- Parents → create the PIN
    a=page(); a.evaluate("document.querySelector('#app').innerHTML=ydScrCard()"); a.wait_for_timeout(900); ck('create button','Create time PIN' in body(a)); a.evaluate("ydTimePinSheet()"); a.wait_for_timeout(400)
    def make(x,y,pw): a.fill('#ydTp1',x); a.fill('#ydTp2',y); a.fill('#ydTp3',pw); a.evaluate("ydTimePinSave()"); a.wait_for_timeout(1200)
    make('12','12','556677'); ck('short refused','gearpin' not in DB.get('yuvaan',{})); make('1234','1234','556677'); ck('easy refused','gearpin' not in DB.get('yuvaan',{})); make(PIN,'908171','556677'); ck('mismatch refused','gearpin' not in DB.get('yuvaan',{})); make(PIN,PIN,'999'); ck('wrong password refused','gearpin' not in DB.get('yuvaan',{}))
    a.fill('#ydTp1',PIN); a.fill('#ydTp2',PIN); shot(a,'2_create'); make(PIN,PIN,'556677'); row=DB['yuvaan'].get('gearpin',''); ck('saved, not readable',row and PIN not in row,row); a.wait_for_timeout(500); ck('button now Change','Change time PIN' in body(a)); shot(a,'3_parents')
    # --- the child, three times in a row, each needs the PIN
    for kid in('ditya','yuvaan'):
        if kid=='yuvaan': g=page('yuvaan'); J(g,"openExplore()")
        base=lim(g,kid)
        for n in range(3):
            use(g,kid,base+n*600); g.wait_for_timeout(1500); ck(f'{kid} locks again {n}',locked(g))
            g.click('#ydLock button.primary'); g.wait_for_timeout(700); t=body(g); ck(f'{kid} asks PIN {n}','type your time PIN' in t,t[-300:]); 
            if n==0: shot(g,'4_pin_'+kid); ck(kid+' fits',g.evaluate('document.documentElement.scrollWidth<=innerWidth+1')); pin(g,'556677'); ck(kid+' password no more',locked(g)); 
            pin(g,PIN); ck(f'{kid} +10 only {n}',not locked(g) and lim(g,kid)==base+(n+1)*600,lim(g,kid))
        ck(kid+' saved on the family record',len(json.loads(DB[kid]['gearscr'])['g'])==(4 if kid=='ditya' else 3))
    # --- 5 wrong tries → wait, even the right PIN waits
    use(g,'yuvaan',99999); g.wait_for_timeout(1500); g.click('#ydLock button.primary'); g.wait_for_timeout(600); L=lim(g,'yuvaan')
    for i in range(5): pin(g,'10%03d'%i)
    pin(g,PIN); ck('5 wrong → right PIN waits',lim(g,'yuvaan')==L); ck('says wait inside the box','Wait 5 min' in (g.inner_text('#ydPin .ydPinMsg') if g.query_selector('#ydPin .ydPinMsg') else '')); shot(g,'5_wait')
    g.evaluate("localStorage.setItem('ydPinTry',JSON.stringify({n:0,u:Date.now()-1}))"); pin(g,PIN); ck('after the wait it opens',lim(g,'yuvaan')==L+600)
    # --- accept on Gowthami's own phone
    use(g,'yuvaan',L+600+99999); g.wait_for_timeout(1500); g.click('#ydLock button.primary'); g.wait_for_timeout(800)
    a.evaluate("document.querySelector('#app').innerHTML=ydScrCard()"); a.wait_for_timeout(900); ck('request on her phone','Yuvaan asks for +10' in body(a)); shot(a,'6_her_phone'); a.fill('#ydPa_yuvaan','000'); a.evaluate("ydParGive('yuvaan',1)"); a.wait_for_timeout(1000); ck('her phone: wrong PIN no',len(json.loads(DB['yuvaan']['gearscr'])['g'])==4)
    a.fill('#ydPa_yuvaan',PIN); a.evaluate("ydParGive('yuvaan',1)"); a.wait_for_timeout(1500); ck('her phone: +10',len(json.loads(DB['yuvaan']['gearscr'])['g'])==5); g.wait_for_timeout(11000); ck('child phone gets it',lim(g,'yuvaan')==L+1200,lim(g,'yuvaan'))
    # --- change the PIN → old one stops
    a.evaluate("ydTimePinSheet()"); a.wait_for_timeout(500); ck('change sheet','Change time PIN' in body(a)); make(PIN2,PIN2,'556677')
    g.wait_for_timeout(300); g.evaluate("ydReqMore()"); g.wait_for_timeout(500); L=lim(g,'yuvaan'); pin(g,PIN); ck('old PIN stops',lim(g,'yuvaan')==L); pin(g,PIN2); ck('new PIN works',lim(g,'yuvaan')==L+600)
    # --- homework is never locked, Olympiad release still with the Parents password
    use(g,'yuvaan',999999); J(g,"openHomework()"); g.wait_for_timeout(1500); ck('homework open',not locked(g))
    g.evaluate("ydAmma&&document.querySelector('#ydPin')&&document.querySelector('#ydPin').remove()"); g.evaluate("(()=>{const c=document.querySelector('#ydScrChip');c&&c.click()})()"); g.wait_for_timeout(300); g.evaluate("ydOlyAsk()"); g.fill('#ydPinIn',PIN2); g.evaluate("ydPinGo('oly')"); g.wait_for_timeout(600); ck('olympiad: time PIN no',not g.evaluate("ydScr.get('yuvaan').oly")); g.fill('#ydPinIn','556677'); g.evaluate("ydPinGo('oly')"); g.wait_for_timeout(600); ck('olympiad: password yes',g.evaluate("ydScr.get('yuvaan').oly")==1)
    ck('no page errors',not errs,errs); b.close()
print(f'time PIN: {ok} passed, {bad} failed')
