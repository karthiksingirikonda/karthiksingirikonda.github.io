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
    g=dev();W=4300
    H1=lambda:g.evaluate("document.querySelector('#app').innerHTML")
    said=lambda:' '.join(x['x'] for x in g.evaluate("__V"))
    log=lambda k:(lambda L:L[0] if L else {})([x for x in (g.evaluate("srGet('think')._log")or[]) if x['g']==k])
    g.evaluate("openChild('ditya')")
    for k in ['babies','partsKid','namesKid','actionsKid']:
        g.evaluate(f"openQuiz('{k}')");g.wait_for_timeout(250);h=H1();a=g.evaluate("QZ.it[0]")
        ck(k+' asks first, no answer card',"Let's learn" not in h and 'qo2' in h and g.evaluate("QZ.opts.length")==3)
        if k=='babies':g.screenshot(path=O+'q1.png')
        bad=g.evaluate("QZ.opts.map((o,i)=>o===QZ.it[0]?-1:i).filter(i=>i>=0)");ai=g.evaluate("QZ.opts.indexOf(QZ.it[0])")
        g.evaluate("tkQzClue()");ck(k+' clue is not the answer','It starts with' in H1() and '<b>'+a+'</b>' not in H1())
        g.evaluate(f"qzPick({bad[0]})");g.wait_for_timeout(100);h=H1();ck(k+' wrong + why','✗ Wrong' in h and 'This is <b>' in h and '#DDF5E3' not in h)
        if k=='babies':g.screenshot(path=O+'q2.png')
        g.evaluate(f"qzPick({ai});TK.next()");ck(k+' cannot keep touching',not g.evaluate("QZ.done"))
        g.wait_for_timeout(W);g.evaluate("TK.next()")
        if k=='babies':
            g.evaluate(f"qzPick({bad[1]})");ck('two wrong: answer with why','✓ The answer' in H1() and a in H1() and 'See' not in H1());g.wait_for_timeout(200);g.screenshot(path=O+'ans_q.png');g.wait_for_timeout(W);g.evaluate("TK.next()");g.wait_for_timeout(100)
            ck('another question',g.evaluate("QZ.it[0]")!=a);seen=[]
            for n in range(3):
                seen.append(g.evaluate("QZ.it[0]"));g.evaluate("qzPick(QZ.opts.indexOf(QZ.it[0]))");g.evaluate("openQuiz('babies')");g.wait_for_timeout(60)
            ck('it comes back',a in seen,(a,seen));L=log('babies');ck('log babies',(L['q'],L['f'],L['w'],L['h'])==(4,3,2,1) and L['m']==[a],L)
        else:
            g.evaluate(f"qzPick({ai})");L=log(k);ck('log '+k,(L['q'],L['f'],L['w'],L['h'])==(1,0,1,1),L)
    # letters and colours
    for k,op,cl,pre,tap in [('bub','openBubbles','tkBubClue','dtb','dtBubTap'),('col','openColourMatch','tkColClue','dtc','dtColTap')]:
        g.evaluate(op+"()");g.wait_for_timeout(200);T=g.evaluate("DT.T[0]");h=H1();ck(k+' nothing shines','dtglow' not in h and '#FDE047' not in h);
        if k=='bub':ck('letter not printed','Pop the letter' not in h and 'for '+g.evaluate("DT.T[1]") not in h)
        g.screenshot(path=O+k+'.png');g.evaluate(cl+"()");ck(k+' clue','💡' in H1())
        opts=g.evaluate(f"[...document.querySelectorAll('[id^={pre}]')].map(b=>b.getAttribute('onclick').match(/'(.*?)'/)[1])");B=[(i,o) for i,o in enumerate(opts) if o!=T]
        g.evaluate(f"{tap}({B[0][0]},'{B[0][1]}')");g.wait_for_timeout(1500);g.screenshot(path=O+k+'_wrong.png');ck(k+' why','✗ Wrong' in H1());g.evaluate(f"{tap}({opts.index(T)},'{T}')");ck(k+' wait',g.evaluate("DT.T[0]")==T and g.evaluate("DT.qw")==1)
        g.wait_for_timeout(W-1400);g.evaluate("TK.next()");g.evaluate(f"{tap}({B[1][0]},'{B[1][1]}')");g.wait_for_timeout(300);ck(k+' answer after two','✓ The answer' in H1());g.screenshot(path=O+'ans_'+k+'.png');g.wait_for_timeout(W);g.evaluate("TK.next()");ck(k+' next, not the same',g.evaluate("DT.T[0]")!=T and T not in g.evaluate(f"JSON.parse(localStorage.getItem('ydDTs_{k}'))"))
        L=log(k);ck('log '+k,(L['q'],L['f'],L['w'],L['h'])==(1,0,2,1),L)
        for n in range(5):
            T=g.evaluate("DT.T[0]");i=g.evaluate(f"[...document.querySelectorAll('[id^={pre}]')].findIndex(b=>b.getAttribute('onclick').includes(\"'\"+DT.T[0]+\"'\"))");g.evaluate(f"{tap}({i},'{T}')");g.wait_for_timeout(1500)
        ck(k+' five alone','You did 5 on your own' in H1(),H1()[:200]);g.evaluate("DT.next()")
    # racer
    g.evaluate("openRacer()");g.wait_for_timeout(200);T=g.evaluate("DT.row.T.k");ck('no shining gate',not g.evaluate("DT.row.glow"));g.evaluate("DT.lane=DT.row.opts.findIndex(o=>o!==DT.row.T);DT.row.y=499");g.wait_for_timeout(300);ck('gate wrong + why','✗ Wrong' in H1());g.screenshot(path=O+'race.png');g.wait_for_timeout(W);g.evaluate("TK.next()");g.evaluate("window._T=DT.row.T.k");ck('same gate again',g.evaluate("DT.row.T.k")==T and g.evaluate("DT.row.y")<100)
    g.evaluate("DT.lane=DT.row.opts.indexOf(DT.row.T);DT.row.y=499");g.wait_for_timeout(1600);L=log('race');ck('log race',(L['q'],L['f'],L['w'])==(1,0,1),L)
    g.evaluate("(()=>{const s=dtSt('race');s.lv=2;dtPut('race',s)})()");ok=0
    for n in range(12):
        g.evaluate("dtrRow()");ok+=g.evaluate("DT.row.num&&!/\\d/.test(document.querySelector('#dtrQ').textContent)")or 0
    ck('number in words',ok>0)
    # word game
    g.evaluate("wgNew(3)");w=g.evaluate("WG.word");ck('word not spelled',w not in said().upper().split() and "Let's learn" not in H1());g.evaluate("tkWordClue()");ck('clue letters jumbled',len(g.evaluate("WG.clueL").split())==5);x=w[0]+('ZZ' if w[1:]!='ZZ' else 'QQ')
    def typ(q):
        g.evaluate("WG.cur=WG.word[0]")
        for c in q[1:]:g.evaluate(f"wgKey('{c}')")
        g.evaluate("wgKey('ENTER')")
    typ(x);g.wait_for_timeout(500);ck('word why',' is right' in said());g.screenshot(path=O+'word.png')
    for n in range(2):typ(x)
    ck('word told after three','✓ The answer is '+' '.join(w) in H1() and 'will come back' in H1());g.screenshot(path=O+'ans_word.png');L=log('word');ck('log word',(L['q'],L['f'],L['w'],L['h'])==(1,0,3,1),L)
    # chess
    g.evaluate("ckPractice(0)");ck('no green dots','#FFE27A' not in H1());g.evaluate("(()=>{const b=CK.stars.find(s=>s[0]!==CK.good[0]||s[1]!==CK.good[1]);ckTap(b[0],b[1])})()");h=H1();ck('chess why','goes only straight' in h and '#FFE27A' not in h);g.screenshot(path=O+'chess.png');g.wait_for_timeout(W);g.evaluate("TK.next()");g.evaluate("ckTap(CK.good[0],CK.good[1])");g.wait_for_timeout(1000);L=log('chess');ck('log chess',(L['q'],L['f'],L['w'])==(1,0,1),L)
    g.evaluate("ckPractice(1)")
    for n in range(2):
        g.evaluate("(()=>{const b=CK.stars.find(s=>s[0]!==CK.good[0]||s[1]!==CK.good[1]);ckTap(b[0],b[1])})()")
        if n==1:ck('chess answer after two','✓ The answer' in H1() and '#7BD992' in H1());g.screenshot(path=O+'ans_chess.png')
        g.wait_for_timeout(W);g.evaluate("TK.next()")
    ck('chess next round',g.evaluate("CK.busy")==False and '#7BD992' not in H1())
    ck('chess reasons true',g.evaluate("""(()=>{const m={rook:0,bishop:1,queen:2};let bad=0;for(let k=0;k<400;k++)for(const p in m){const r=k%8,c=(k>>3)%8,a=(k*7)%8,b=(k*5+3)%8;if(a===r&&b===c)continue;if(ckMoves(p,r,c).some(x=>x[0]===a&&x[1]===b))continue;const w=tkChessWhy(p,r,c,a,b);if((p==='rook'&&/is on a straight/.test(w))||(p==='bishop'&&/is on a slant/.test(w))||(p==='queen'&&!/not on a straight/.test(w)))bad++}return bad})()""")==0)
    ck('fruit reasons',g.evaluate("FC_RULES.every(R=>FC_ITEMS.every(i=>R[2](i)||tkFruitWhy(R,i).length>8))"))
    # saved for the right child even when the child is changed at once
    g.evaluate("openGames();tkLog('chess',{h:1});openChild('yuvaan')");g.wait_for_timeout(3200);ck('saved under Ditya','think' in STORE.get('ditya',{}) and 'think' not in STORE.get('yuvaan',{}),list(STORE))
    g.evaluate("openQuiz('partsKid'==='x'?'':'parts')");g.wait_for_timeout(200);ck('Yuvaan: his own quiz',g.evaluate("QZ.test")==True and 'tkQz' not in H1());g.evaluate("(()=>{const b=QZ.opts.findIndex(o=>o!==QZ.it[0]);qzPick(b)})()");ck('his reason first','✗ Wrong' in H1() and 'The answer' not in H1())
    # report
    g.evaluate("document.querySelector('#app').innerHTML=YDRep.body()");g.wait_for_timeout(3000);h=H1();ck('report games','Animal babies' in h and '3 / 4' in h and 'Chess star game' in h and 'how she did' in h,h[:900]);y=h[h.index('Yuvaan'):h.index('Ditya')];ck('Yuvaan has none of her games','Animal babies' not in y,y[:500]);g.screenshot(path=O+'rep.png',full_page=True)
    E=[e for e in E if 'hwrFetch' not in e and 'clrFetch' not in e];ck('no page errors',not E,E)
print(sum(r),'/',len(r))
