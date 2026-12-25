import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ydharness as H
from back_voice_test import UA
from playwright.sync_api import sync_playwright
r=[]
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch();E=[]
    c=b.new_context(viewport={'width':360,'height':640},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e.stack)[:300]));g.set_default_timeout(9000);g.goto(url);g.wait_for_timeout(2500)
    A=lambda:g.inner_text('#app');V=lambda:g.evaluate("getNav().v")
    g.evaluate("LLANG='en';openChild('yuvaan')");g.wait_for_timeout(300)
    for bad in('null','abc','[null]','{','5','[{"id":"x","k":"zz"}]'):
        g.evaluate("b=>{localStorage.setItem('ydMK_yuvaan',b);localStorage.setItem('ydGoal_yuvaan',b);localStorage.setItem('ydEdu_yuvaan',b);localStorage.setItem('ydRem_yuvaan',b)}",bad);g.evaluate("YDMake.hub()");g.wait_for_timeout(250);ck('hub with '+bad,V()=='mk' and g.locator('#app .kt').count()==13);g.evaluate("openGoal()");g.wait_for_timeout(500);ck('goal with '+bad,V()=='goalp',V())
        g.evaluate("ADMIN={token:'t'};adminHome('lrn')");g.wait_for_function("document.querySelector('#lrnOut')&&!/Opening/.test(document.querySelector('#lrnOut').innerText)");ck('report with '+bad,'check the internet' not in g.inner_text('#lrnOut'));g.evaluate("ADMIN=null;openChild('yuvaan')");g.wait_for_timeout(150)
    g.evaluate("localStorage.setItem('ydRem_yuvaan','{\"b\":{},\"h\":5}');ADMIN={token:'t'};adminHome('lrn')");g.wait_for_function("document.querySelector('#lrnOut')&&!/Opening/.test(document.querySelector('#lrnOut').innerText)");ck('report h:5','check the internet' not in g.inner_text('#lrnOut'))
    g.evaluate("YDRep.img()");g.evaluate("goBack()");ck('Back closes the picture',g.locator('#lrnOv').count()==0 and g.locator('#lrnOut').count()==1);g.evaluate("ADMIN=null;['ydMK_','ydGoal_','ydEdu_','ydRem_'].forEach(k=>localStorage.removeItem(k+'yuvaan'));openChild('yuvaan')");g.wait_for_timeout(200)
    # pairs with the same answer
    g.evaluate("YDMake.demo('pairs')");g.wait_for_timeout(300)
    n=g.evaluate("""(()=>{const C=YDMake.R.dbg.C,B=[...document.querySelectorAll('#mkP [data-i]')],a=C.findIndex(c=>c[1]==='2 × 6'),b=C.findIndex((c,i)=>c[1]==='12'&&c[0]!==C[a][0]);const l=YDMake.R.life;B[a].click();B[b].click();return [b>=0,B[a].dataset.ok,l===YDMake.R.life]})()""");ck('the other 12 is right too',n==[True,'1',True],n)
    g.evaluate("""(async()=>{for(let k=0;k<6;k++){const C=YDMake.R&&YDMake.R.dbg.C;if(!C)return;const B=[...document.querySelectorAll('#mkP [data-i]')],P={'2 × 3':'6','2 × 6':'12','2 × 8':'16','3 × 4':'12','3 × 7':'21','3 × 9':'27'};const a=C.findIndex((c,i)=>P[c[1]]&&!B[i].dataset.ok);if(a<0)return;const b=C.findIndex((c,i)=>c[1]===P[C[a][1]]&&!B[i].dataset.ok);B[a].click();B[b].click();await new Promise(z=>setTimeout(z,60))}})()""");g.wait_for_timeout(1000);ck('pairs can still be finished','🏆' in A(),A()[:60])
    # quiz typing kept
    g.evaluate("YDMake.start('quiz')");g.fill('#mkQ','What is 2+2?');g.fill('#mkA','4');g.evaluate("YDMake.set_hero('🐱')");ck('typed question stays',g.input_value('#mkQ')=='What is 2+2?' and g.input_value('#mkA')=='4');g.fill('#mkB','5');g.fill('#mkC','6');g.evaluate("YDMake.addq()");ck('then empty',g.input_value('#mkQ')=='' and g.evaluate("YDMake.G.qs.length")==1)
    g.fill('#mkN','ABCDEFGHIJKLMNOPQRSTUVWX');g.evaluate("YDMake.save()");g.wait_for_timeout(200);ck('long name fits',g.evaluate("[...document.querySelectorAll('#app button')].every(b=>b.getBoundingClientRect().right<=document.documentElement.clientWidth+7)"))
    # double tap on remove
    g.evaluate("YDMake.edit(JSON.parse(localStorage.getItem('ydMK_yuvaan'))[0].id);(()=>{const b=[...document.querySelectorAll('#app button')].pop();b.click();b.click()})()");ck('double tap does not remove',g.evaluate("JSON.parse(localStorage.getItem('ydMK_yuvaan')).length")==1);g.wait_for_timeout(700);g.evaluate("[...document.querySelectorAll('#app button')].pop().click()");g.wait_for_timeout(150);ck('second tap removes',g.evaluate("JSON.parse(localStorage.getItem('ydMK_yuvaan')).length")==0)
    # rules
    g.evaluate("YDMake.start('dodge');YDMake.set_hit('back');YDMake.test()");g.wait_for_timeout(200);g.evaluate("(()=>{const r=YDMake.R;r.pts=4;r.dbg.hx=.5;r.dbg.it.push({x:.5,y:.89,bad:true})})()");g.wait_for_timeout(300);ck('back to start: no life goes',g.evaluate("[YDMake.R.life,YDMake.R.pts]")==[3,0],g.evaluate("YDMake.R&&[YDMake.R.life,YDMake.R.pts]"))
    g.evaluate("YDMake.start('maze');YDMake.set_win('60');YDMake.test()");g.wait_for_timeout(200);ck('1 minute rule',g.evaluate("(()=>{const r=YDMake.R;Object.keys(r.dbg.dots).forEach(k=>{if(k!=='2,1')delete r.dbg.dots[k]});return 1})()"));g.keyboard.press('ArrowRight');g.wait_for_timeout(1200);ck('eating all does not end it',g.evaluate("!!YDMake.R"))
    g.evaluate("YDMake.start('spell');YDMake.set_ws('own')");g.fill('#mkW','because friend school');g.evaluate("YDMake.test()");ck('spaces are fine',V()=='mkp');g.evaluate("YDMake.hub()")
    # storage full
    g.evaluate("window.__si=Storage.prototype.setItem;Storage.prototype.setItem=function(k){if(/^yd(MK|Goal)/.test(k))throw new Error('full');return __si.apply(this,arguments)};YDMake.start('snake');YDMake.save()");g.wait_for_timeout(200);ck('storage full: game still there','Growing snake' in A() and '📁' in A());g.evaluate("YDGoal.show('pilot')");g.wait_for_timeout(300);g.evaluate("YDGoal.mine()");ck('storage full: goal kept','This week' in A());g.evaluate("Storage.prototype.setItem=__si;0")
    g.evaluate("YDFind.show('!!!')");g.wait_for_timeout(300);g.evaluate("YDFind.show('"+'x'*200+"')");g.wait_for_timeout(300);ck('search notes clean',g.evaluate("exGet().req.every(x=>x&&x.length<=40)"),g.evaluate("exGet().req"))
    g.evaluate("ADMIN={token:'t'};adminHome('prt')");g.wait_for_selector('#prtBox button');g.evaluate("YDPrint.set('k','ws')")
    for w,ok in(('international, championship',0),('తెలుగు, పాఠం',0),('cat, dog, international',1)):
        g.fill('#prtW',w);g.evaluate("YDPrint.own(document.querySelector('#prtW').value);YDPrint.make()");g.wait_for_timeout(500);ck('words '+w,(g.locator('#prtOut img').count()==2)==bool(ok),g.inner_text('#prtOut')[:80])
    print(sum(r),'/',len(r),'errors',[e for e in E if 'hwrFetch' not in e and 'clrFetch' not in e][:3])
