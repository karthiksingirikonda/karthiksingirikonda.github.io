"""Fri 25/12/26 – the ten faults of the second fresh tester stay fixed."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ydharness as H
from playwright.sync_api import sync_playwright
r=[]
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844},service_workers='block');H.install(c);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.goto(url);g.wait_for_timeout(2500)
    A=lambda:g.inner_text('#app');V=lambda:g.evaluate("(getNav()||{}).v");w=g.wait_for_timeout
    g.evaluate("openChild('yuvaan')")
    # 1 the right answer sits on every place, and stays there while the page redraws
    n=g.evaluate("""async()=>{const ix=await eduIdx(),L=ix.ch.filter(c=>c.cl==='c5').flatMap(c=>c.ls).slice(0,60),h=[0,0,0];let st=true;for(const l of L){await openEduLesson(l.id);for(let i=0;i<3;i++){EDV.sec='check';EDV.chk={i,st:null};const o=eduOrder().join();h[eduOrder().indexOf(EDV.l.check[i].a)]++;eduDraw();if(eduOrder().join()!==o)st=false}}return [h,st]}""");ck('places',min(n[0])>35 and n[1],n)
    # 2-3 reload keeps the screen
    lid=g.evaluate("(async()=>(await eduIdx()).ch.find(c=>c.id==='c4-evs-tum').ls[0].id)()")
    for nm,js,v in[('lesson',f"openEduLesson('{lid}')",'eduL'),('subject',"openEduSubj('c4','evs')",'eduS'),('class',"openEdu('c5')",'edu'),('make',"YDMake.hub()",'mk'),('timer',"openFTimer()",'ftimer'),('learn',"YDH.open('learn')",'hub'),('goal',"YDGoal.list()",'goalp'),('search',"YDFind.show('magnet')",'find'),('explore',"openExCat('body')",'exCat'),('games',"openGames()",'games'),('home',"openChild('yuvaan')",'child')]:
        g.evaluate(js);w(900);t=A()[:60];ck(nm+' opened',V()==v,V());g.reload();w(3000);ck(nm+' after reload',V()==v and len(A())>20 and "Who's learning" not in A(),(V(),A()[:80]))
    # 4 the step stays
    g.evaluate("YDGoal.show('pilot')");w(700);g.evaluate("YDGoal.mine()");w(500);s0=g.evaluate("YDGoal.G.step[0][1]||YDGoal.G.step[0]");s0=s0 if isinstance(s0,str) else s0[0];ck('step 1',s0[:20] in A(),s0);g.evaluate("YDGoal.done()");w(400);ck('same step after done',s0[:20] in A() and '1 step done' in A(),A()[200:500])
    g.evaluate("(()=>{const o=YDGoal.get();o.j.pilot.w=-1;for(const k of Object.keys(localStorage))if(/goal/i.test(k)&&localStorage[k].includes('pilot'))localStorage[k]=JSON.stringify(o)})()")
    # 6 one Back from "Today for you"
    g.evaluate("YDH.open('learn')");w(1800);k=g.locator('#ydToday button[onclick*=",1)"]').count();ck('today cards',k>=3,k)
    for i in range(k):
        g.locator('#ydToday button[onclick*=",1)"]').nth(i).click();w(1200);v=V();g.evaluate("goBack()");w(900);ck('today back '+str(i)+' '+str(v),V()=='hub' and 'Today for you' in A(),(v,V(),A()[:60]))
    # 10 hints while typing
    g.fill('#ydFQ','magn');w(1800);ck('hints',g.locator('#ydFS button').count()>=4,g.locator('#ydFS button').count());ck('focus kept',g.evaluate("document.activeElement.id")=='ydFQ');g.locator('#ydFS button').first.click();w(1000);v=V();g.evaluate("goBack()");w(1000);ck('hint back → results',V()=='find' and 'found' in A(),(v,V()))
    # 7
    ck('no 0 l',g.evaluate("fetch('print.js').then(r=>r.text()).then(t=>!/\\+' l '\\+/.test(t))"))
    # 5 offline section
    g.evaluate("YDH.open('learn')");w(500);g.evaluate("(()=>{const f=window.fetch;window.__f=f;window.fetch=(u,o)=>/history/.test(String(u))?Promise.reject(new Error('x')):f(u,o);for(const k in LDATA)delete LDATA[k]})()");g.evaluate("openLearnSec('history')");w(600);ck('offline words','internet' in A() and 'Coming soon' not in A(),A()[:100]);g.evaluate("window.fetch=window.__f");g.locator('#app button.primary').click();w(900);ck('try again works','internet' not in A() and len(A())>300)
    # 8 Telugu voice button
    g.evaluate("openChild('ditya');CV.ready=true;CV.v=[{who:'x'}]");ck('telugu button','లెక్కపెట్టే' in g.evaluate("CV.btn('routine')") );g.evaluate("CV.ready=false")
    ck('errors',not [e for e in er if 'hwrFetch' not in e],er[:3]);print(sum(r),'/',len(r))
