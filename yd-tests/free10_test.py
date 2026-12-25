"""10 free in every Learn section, in all (not every day); then one listening opens one item."""
import sys,json
import ydharness as H
from back_voice_test import PRE,UA
from playwright.sync_api import sync_playwright
DB={}
def bo(name,a):
    if name=='gameSave': DB.setdefault(a[0],{})[a[1]]=a[2]; return {}
    if name=='gameLoad': return DB.get(a[0],{})
    return _b(name,a)
_b=H.backoffice; H.backoffice=bo
ok=bad=0
def ck(n,c,x=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1; print('FAIL',n,str(x)[:300])
SHOT=sys.argv[1] if len(sys.argv)>1 else ''
with sync_playwright() as p:
    srv,url=H.serve(); b=p.chromium.launch(); errs=[]
    def page(kid,seed=None):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True); H.install(c)
        if seed: c.add_init_script("if(!localStorage.getItem('ydF10_%s'))localStorage.setItem('ydF10_%s',%s)"%(kid,kid,json.dumps(json.dumps(seed))))
        g=c.new_page(); g.on('pageerror',lambda e:errs.append(str(e)[:200])); g.goto(url); g.wait_for_function("typeof openChild==='function'&&typeof F10==='object'&&document.getElementById('app').innerText.length>10"); g.evaluate(PRE); g.evaluate(f"openChild('{kid}')"); g.wait_for_timeout(500); return g
    J=lambda g,s:g.evaluate("(async()=>{return await (%s)})()"%s)
    txt=lambda g:g.inner_text('#app'); nav=lambda g:g.evaluate("getNav().v"); left=lambda g,t:g.evaluate(f"F10.left('{t}')")
    wide=lambda g:g.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    def shot(g,n):
        if SHOT: g.screenshot(path=f'{SHOT}/{n}.png')
    def listen(g,tag):
        """goes through the key; returns the kind (0 moral, 1 Mahabharata, 2 shloka)"""
        g.wait_for_selector('#f10N',timeout=6000); k=g.evaluate("F10.get().ky.step"); t=txt(g); ck(tag+' key text',len(t)>60 and 'undefined' not in t and wide(g),t); ck(tag+' no button before the listening',g.query_selector('#f10N .ydNext') is None)
        g.wait_for_selector('#f10N .ydNext',timeout=180000); shot(g,tag+f'_key{k}'); g.evaluate("document.querySelector('#f10N .ydNext').click()"); g.wait_for_timeout(300)
        if k!=1:
            for _ in range(14):
                r=g.evaluate("""()=>{const bs=[...document.querySelectorAll('#f10Q .ydO')];const re=document.querySelector('#f10Q #ydRe');if(re){re.click();return 're'}
                  const q=document.querySelector('#f10Q .card div');if(!bs.length)return 'gone';const qt=q.textContent.replace('❓ ','');const x=STQ.find(z=>z.q&&(z.q.q_en===qt||z.q.q_te===qt));if(!x)return 'noq';const o=(LLANG==='te'?x.q.o_te:x.q.o_en)||x.q.o_en;const b=bs.find(b=>b.textContent===o[x.q.ai]);if(b){b.click();return 'ok'}bs[0].click();return 'wrong'}"""); g.wait_for_timeout(900)
                if r in('ok','gone'): break
            ck(tag+' question answered',r in('ok','gone'),r)
        g.wait_for_selector('.ydNext[onclick*="F10.go"]',timeout=5000); return k
    for kid in('yuvaan','ditya'):
        DB.clear(); g=page(kid,{'d':'2026-12-24','n':{'ex_animals':10},'k':{'ex_animals':1},'seen':{'history:indus':5},'c':{'p':3},'ky':{'tab':'st','step':2},'t':1})
        o=g.evaluate('F10.get()'); ck(kid+' old daily count starts fresh, opened things stay',left(g,'ex_animals')==10 and o['seen'].get('history:indus')==5 and o['c']['p']==3 and not o['ky'],o)
        J(g,"openExplore()"); g.wait_for_timeout(400); t=txt(g); ck(kid+' new words on Explore','every day' not in t and ('10 books are free' in t or '10 పుస్తకాలు ఫ్రీ' in t),t[:300]); shot(g,kid+'_explore')
        J(g,"openExCat('animals')"); g.wait_for_timeout(200); ck(kid+' bar 10','10 more free here' in txt(g) or 'ఇంకా 10 ఫ్రీ' in txt(g)); shot(g,kid+'_shelf10')
        ids=J(g,"exIndex().then(ix=>ix.order.filter(i=>ix.items[i].cat==='animals').slice(0,40))")
        for i in range(6): J(g,f"exOpen('{ids[i]}')"); g.wait_for_timeout(50)
        ck(kid+' 4 left',left(g,'ex_animals')==4)
        g.evaluate("window.stDay=()=>'2027-1-1'"); ck(kid+' next day: still 4, not 10',left(g,'ex_animals')==4)
        for i in range(6,10): J(g,f"exOpen('{ids[i]}')"); g.wait_for_timeout(50)
        ck(kid+' 10 opened',left(g,'ex_animals')==0 and nav(g)=='exPlay')
        J(g,"openExCat('animals')"); g.wait_for_timeout(200); ck(kid+' bar asks to listen','one new one opens' in txt(g) or 'ఒకటి తెరుచుకుంటుంది' in txt(g)); ck(kid+' width',wide(g)); shot(g,kid+'_shelf0')
        J(g,f"exOpen('{ids[3]}')"); g.wait_for_timeout(100); ck(kid+' old one free',nav(g)=='exPlay'); ck(kid+' other topic 10',left(g,'ex_space')==10)
        kinds=[]
        for n in range(3):
            g.evaluate("LLANG='%s'"%('te' if n==1 else 'en')); tgt=ids[10+n]; g.evaluate(f"exOpen('{tgt}')"); g.wait_for_timeout(400); ck(f'{kid} item {11+n} asks to listen',nav(g)=='f10')
            if n==0:   # leaving half way opens nothing
                g.evaluate('goBack()'); g.wait_for_timeout(300); ck(kid+' back = shelf',nav(g)=='exCat'); ck(kid+' nothing opened',left(g,'ex_animals')==0 and not J(g,f"exGet().u['{tgt}']")); g.evaluate(f"exOpen('{tgt}')"); g.wait_for_timeout(300)
            kinds.append(listen(g,f'{kid}_{11+n}')); ck(f'{kid} one open',left(g,'ex_animals')==1)
            if n==1: g.reload(); g.wait_for_timeout(1500); g.evaluate(PRE) if False else None
            if n==1:
                if nav(g)!='f10': g.evaluate(f"exOpen('{tgt}')")
                g.wait_for_timeout(300); g.evaluate("window.YDMORAL&&(YDMORAL.length=0)"); g.evaluate(f"exOpen('{tgt}')"); g.wait_for_timeout(500); ck(kid+' after closing the app the opened one is still his',nav(g)=='exPlay' and left(g,'ex_animals')==0,g.evaluate("JSON.stringify(getNav())"))
            else:
                g.evaluate("document.querySelector('.ydNext').click()"); g.wait_for_timeout(500); ck(f'{kid} opens that book',g.evaluate("getNav().v+getNav().b")=='exPlay'+tgt and left(g,'ex_animals')==0,g.evaluate("JSON.stringify(getNav())"))
        ck(kid+' shloka, moral, Mahabharata in turn',kinds==[2,0,1],kinds); g.evaluate("LLANG='en'")
        ks=J(g,"stIndex().then(ix=>ix.order.filter(k=>!/^hw/.test(ix.s[k].c)).slice(0,11))")
        for k in ks: J(g,f"F10.st('{k}')"); g.wait_for_timeout(50)
        ck(kid+' 11th story asks',nav(g)=='f10'); g.evaluate('goBack()'); g.wait_for_timeout(300); ck(kid+' back = stories',nav(g)=='st')
        hk=J(g,"stIndex().then(ix=>ix.order.concat(Object.keys(ix.s)).filter((k,i,a)=>a.indexOf(k)===i&&/^hw/.test(ix.s[k].c)&&!ix.s[k].hide).slice(0,11))")
        for k in hk: J(g,f"F10.st('{k}')"); g.wait_for_timeout(50)
        ck(kid+' 11th how-things-work asks',nav(g)=='f10',nav(g))
        for sec in('history','epics','stories','proverbs')+(('clash',) if kid=='yuvaan' else ()):
            J(g,f"openLearnSec('{sec}')"); g.wait_for_timeout(250); ck(f'{kid} {sec} bar',g.evaluate("document.querySelectorAll('.f10bar').length")==1 and wide(g))
            L=g.evaluate("[...document.querySelectorAll('#app [onclick^=\"openLearnItem\"]')].map(b=>b.getAttribute('onclick'))"); L=[x for i,x in enumerate(L) if x not in L[:i]][:12]
            for x in L: J(g,x); g.wait_for_timeout(50)
            ck(f'{kid} {sec} asks after 10',(nav(g)=='f10')==(len(L)>10+(sec=='history')),(nav(g),len(L)))
        g.wait_for_timeout(300); g.evaluate("localStorage.removeItem('ydF10_'+CHILD.id)"); g.reload(); g.wait_for_timeout(1200); g.evaluate(f"openChild('{kid}')"); g.wait_for_timeout(300); J(g,"openST()"); g.wait_for_timeout(300); ck(kid+' same count on another phone',left(g,'st')==0,g.evaluate("F10.get()"))
        g.context.close()
    ck('no script errors',not errs,errs); b.close()
print('ok',ok,'bad',bad); sys.exit(bad>0)
