"""Fri 25/12/26 – the faults of the third fresh tester stay fixed."""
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
    for kid in('yuvaan','ditya'):
        g.evaluate(f"openChild('{kid}')")
        n=g.evaluate("""()=>{const h=[0,0,0],d=document.createElement('div');document.body.appendChild(d);for(let i=0;i<1500;i++){ydAsk({q:'x',o:['aa','bb','cc'],a:0,re:''},d,()=>{});const t=[...d.querySelectorAll('.ydO')].map(b=>b.textContent.trim()),k=t.indexOf('aa');if(k>=0)h[k]++}d.remove();return h}""");ck(kid+' even places',max(n)-min(n)<sum(n)*.09,n)
        for nm,js,v in[('quest',"openQuest()",'quest'),('sudoku',"openSudoku()",'sudoku'),('book',"exPlay('m_heart')",'exPlay'),('story',"stPlay(Object.keys(STI.s).find(k=>!STI.s[k].hide&&!/^hw/.test(STI.s[k].c)))",'stPlay'),('how',"stPlay(Object.keys(STI.s).find(k=>!STI.s[k].hide&&/^hw/.test(STI.s[k].c)))",'stPlay')]+([('chess school',"openChessKid()",'ckid')] if kid=='ditya' else []):
            if nm=='book':js="exIndex().then(ix=>exPlay(ix.order.find(k=>exVis(ix.items[k]))))"
            g.evaluate("async()=>{await stIndex();return 1}");g.evaluate("()=>{"+js+"}");w(1300);ck(kid+' '+nm+' opened',V()==v,V());g.reload();w(3200);ck(kid+' '+nm+' reload',V()==v and (nm=='quest' or len(A())>10) and "Who's learning" not in A(),(V(),A()[:80]))
        # the good line and the key page
        g.evaluate("exIndex().then(ix=>{const o=exGet(),x=ix.order.find(k=>exVis(ix.items[k])&&!o.u[k]);return exOpen(x)})");w(1500);v=V()
        if v=='f10':t=A()[:40];g.reload();w(3200);ck(kid+' good line after reload',V()=='f10' and len(A())>30,(V(),A()[:80]))
    # hints: the line really holds the answer
    res=g.evaluate("""async()=>{const D=await stIndex();let n=0,hit=0,none=0;const d=await lLoad('stories');for(const k of Object.keys(D.s).slice(0,300)){const s=D.s[k];if(s.hide)continue;let c;try{c=await stCol(s.c)}catch(e){continue}const st=c[s.i];if(!st||!st.qz)continue;for(const q of st.qz){n++;const l=ydLine(st.sc,q.o_en[q.a],q.q_en);if(!l){none++;continue}const w=ydKeys(q.o_en[q.a]).filter(x=>!YDLS.has(x));if(!w.length||w.some(x=>stNorm(l).includes(x.slice(0,4))))hit++}}return [n,hit,none]}""");print('hints',res,g.evaluate("(async()=>{const D=await stIndex(),o=[];for(const k of Object.keys(D.s).slice(0,40)){const s=D.s[k],st=(await stCol(s.c))[s.i];(st&&st.qz||[]).slice(0,1).forEach(q=>o.push([q.q_en,q.o_en[q.a],ydLine(st.sc,q.o_en[q.a],q.q_en).slice(0,140)]))}return o.slice(0,14)})()"));ck('hints',res[0]>100 and res[1]>=.75*(res[0]-res[2]),res)
    # words in Telugu
    g.evaluate("openChild('yuvaan')");g.evaluate("LLANG='te';openExCat('body')");w(1200);t=A();ck('groups in Telugu','కండరాలు' in t and 'Muscles' not in t)
    g.evaluate("openHTW()");w(900);t=A();ck('how things in Telugu','ప్రెషర్' in t and 'water reaches' not in t,t[:200])
    for it in g.evaluate("HM_ITEMS.map(x=>x.id)")[::6]:
        g.evaluate(f"openHomeMadeItem('{it}')");w(450);t=A();ck('home made '+it,'at home' not in t and 'shop' not in t.split('📝')[0].lower(),t[:300])
    g.evaluate("openLearnItem('history',0)");w(700);ck('listen in Telugu','▶ Listen' not in A())
    g.evaluate("LLANG='en';openChild('ditya')");n0=g.evaluate("sgItems('old').length");g.evaluate("openSongBox('old')");w(500);i=g.evaluate("sgItems('old')[0].id");g.evaluate(f"songDel('old','{i}')");ck('one tap keeps',g.evaluate("sgItems('old').length")==n0);g.evaluate(f"songDel('old','{i}')");ck('two taps remove',g.evaluate("sgItems('old').length")==n0-1)
    ck('errors',not [e for e in er if 'hwrFetch' not in e and "reading 'map'" not in e],er[:4]);print(sum(r),'/',len(r))
