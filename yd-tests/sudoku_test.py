import sys,os,json,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ydharness as H
from back_voice_test import UA
from playwright.sync_api import sync_playwright
r=[];O=os.environ.get('SHOT','/tmp/');STORE={};STAR=[]
_b=H.backoffice
def back(name,args):
    if name in('claimStar','questKid') and (name=='claimStar' or 'earn' in args):STAR.append(args)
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
    g=dev();st="srGet('sudoku')"
    g.evaluate("openChild('ditya');srPut('sudoku',{_sd:{stage:6,good:2},_tm:{mode:'teach',ok:0,bad:0}})");g.evaluate("openSudoku()");g.wait_for_timeout(300)
    ck('restart at level 3',g.evaluate("sdState().stage")==2);g.evaluate("sdNew()");g.wait_for_timeout(200)
    H1=lambda:g.evaluate("document.querySelector('#app')?document.querySelector('#app').innerHTML:document.body.innerHTML")
    ck('no box chosen, no pad',g.evaluate("SD.sel===null") and 'sdPut(1)' not in H1())
    def tap():return g.evaluate("(()=>{for(let r=0;r<SD.N;r++)for(let c=0;c<SD.N;c++)if(!SD.cur[r][c]){sdTap(r,c);return [r,c,SD.sol[r][c]]}})()")
    r0,c0,a=tap();h=H1();ck('answer not shown','#2E9E4F' not in h and '#E9F7E2' not in h and h.count('sdPut(')==g.evaluate('SD.N'))
    bad=a%g.evaluate('SD.N')+1;g.evaluate(f"sdPut({bad})");g.wait_for_timeout(300);h=H1();ck('wrong explained','Wrong – look at the red boxes' in h and '#FFB3B3' in h,h[:300]);g.screenshot(path=O+'sud_wrong.png')
    g.evaluate("sdPut(1);sdPut(2);sdPut(3);sdAgain()");ck('cannot keep touching',g.evaluate("SD.miss")==1 and g.evaluate("!!SD.wait"))
    ck('says why',any('This is wrong' in x['x'] for x in g.evaluate("__V")));g.wait_for_timeout(5400);ck('think button opens','Try again' in H1());g.evaluate("sdAgain()")
    g.evaluate("sdHint()");h=H1();ck('hint shows where only','#CFE3FF' in h or 'More than one' in h);g.screenshot(path=O+'sud_hint.png')
    g.evaluate(f"sdPut({a})");ck('right after wrong is not first time',g.evaluate("SD.first")==0)
    while not g.evaluate("SD.done"):
        x=tap();g.evaluate(f"sdPut({x[2]})");g.wait_for_timeout(50)
    L=g.evaluate("srGet('sudoku')._log");ck('log',len(L)==1 and L[0]['w']==1 and L[0]['h']==1 and L[0]['f']==L[0]['b']-1 and L[0]['d']==1,L);g.screenshot(path=O+'sud_done.png')
    # touch everything: many wrong -> no star, no level; three wrong in one box -> another box first
    g.evaluate("sdNew()");good0=g.evaluate("sdState().good||0");x=tap();n=g.evaluate('SD.N');bb=[v for v in range(1,n+1) if v!=x[2]]
    for i in range(g.evaluate('sdTries()')):g.evaluate(f"sdPut({bb[i%len(bb)]})");g.wait_for_timeout(5400);g.evaluate("sdAgain()")
    ck('answer after tries',g.evaluate(f"SD.cur[{x[0]}][{x[1]}]===SD.sol[{x[0]}][{x[1]}]") and 'The answer is' in H1() and g.evaluate('SD.first')==0,H1()[-400:]);g.screenshot(path=O+'ans_sud.png');g.wait_for_timeout(300)
    STAR.clear()
    while not g.evaluate("SD.done"):
        x=tap();g.evaluate(f"sdPut({x[2]})");g.wait_for_timeout(50)
    ck('no star for touching',len(STAR)==0 and g.evaluate("sdState().good||0")==good0,(len(STAR),good0));ck('says so','right the first time' in H1() and 'Finished' in H1())
    # every wrong pick on every level gives a reason, marked boxes are real
    bad=g.evaluate("""(()=>{let bad=0,none=0,t=0;for(let s=0;s<10;s++)for(let k=0;k<15;k++){const m=sdMake(...SD_KID[s]);SD={N:SD_KID[s][0],sol:m.sol,puz:m.puz,cur:m.puz.map(r=>r.slice()),nums:false};for(let r=0;r<SD.N;r++)for(let c=0;c<SD.N;c++)if(!SD.cur[r][c])for(let v=1;v<=SD.N;v++)if(v!==SD.sol[r][c]){t++;const y=sdWhy(r,c,v);if(!y.msg||!y.say)bad++;if(!y.cells.length)none++;if(/already/.test(y.msg)&&!y.cells.every(q=>{const[a,b]=q.split('_');return SD.cur[a][b]===v}))bad++}}return[bad,none,t]})()""");print('reasons',bad);ck('reasons',bad[0]==0)
    g.evaluate("openChild('yuvaan')");g.evaluate("sdSaveState({lv:'easy'});sdNew('easy')");x=tap();g.evaluate(f"sdPut({x[2]%9+1})");ck('Yuvaan: a reason','✗ Wrong' in g.inner_text('#app'));g.wait_for_timeout(2700);g.click('#sdThink');g.evaluate(f"sdTap({x[0]},{x[1]});sdPut({x[2]})");x=tap();g.evaluate(f"sdPut({x[2]})");L=g.evaluate("srGet('sudoku')._log");ck('Yuvaan log',L[0]['w']==1 and L[0]['f']==1,L)
    g.wait_for_timeout(2800);m=g.evaluate("srMerge({_log:[{t:1,s:5},{t:2,s:1}]},{_log:[{t:2,s:9},{t:3,s:1}]})._log");ck('two phones join',[q['s'] for q in m]==[5,9,1],m)
    ck('saved on the family record','_log' in str(STORE.get('ditya',{}).get('sudoku','')));k=dev();k.evaluate("ADMIN={token:'t'};adminHome('lrn')");k.wait_for_selector('#lrnOut summary',timeout=15000);k.wait_for_timeout(300);T=k.inner_text('#lrnOut');ck('report shows it','Sudoku solved' in T and 'Wrong tries' in T and 'Hints taken' in T,T[:600]);k.evaluate("document.querySelectorAll('#lrnOut details').forEach(d=>d.open=true)");k.screenshot(path=O+'sud_rep.png',full_page=True)
    x=k.evaluate('YDRep.text()');print(x);ck('28 wide',max(map(len,x.split('\n')))<=28);k.evaluate('YDRep.img()');k.wait_for_timeout(300)
    # colouring, tracing, letters, colours: a new one every time
    g=dev();g.evaluate("openChild('ditya')");names=[]
    for i in range(50):
        g.evaluate("openColour()");g.wait_for_timeout(20);names.append(g.evaluate("getNav().i"))
        if i==0:g.evaluate("colourDone(0)");ck('white picture is not done',g.evaluate("getNav().i")==0 and g.evaluate("srGet('colour')._n||0")==0);g.screenshot(path=O+'col.png')
        g.evaluate("document.querySelector('#pic .r').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
    ck('48 different pictures, then again',len(set(names[:48]))==48 and names[48]==names[0],names)
    g.evaluate("document.querySelectorAll('#pic .r').forEach(e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})))");was=g.evaluate("getNav().i");g.evaluate("colourDone(getNav().i)");g.wait_for_timeout(3500);ck('Done brings the next',g.evaluate("getNav().i")==was+1,g.evaluate("getNav().i"))
    g.evaluate("openTrace('en')");ck('starts at A',g.evaluate("TR.i")==0);g.evaluate("trMove(1)");g.evaluate("openGames()");g.evaluate("openTrace('en')");ck('then B',g.evaluate("TR.i")==1);g.evaluate("openTrace('te')");ck('Telugu apart',g.evaluate("TR.i")==0)
    z=g.evaluate("[...Array(8)].map(()=>dtNew('bub',DT_LET.slice(0,8))[0])");ck('letters all once',len(set(z))==8,z)
    for q in range(6):g.evaluate("openColourMatch()");g.evaluate("openBubbles()")
    E=[e for e in E if 'hwrFetch' not in e and 'clrFetch' not in e];ck('no page errors',not E,E);b.close();print(sum(r),'/',len(r))
