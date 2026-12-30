"""Adventure game: every scene of every story, both children, both languages (picture inside the box, nothing cut, no missing picture), every way through each story, wrong answers, the backpack, the kept place."""
import sys,os,json,glob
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
ST={os.path.basename(f)[:-5]:json.load(open(f,encoding='utf8')) for f in glob.glob(H.ROOT+'/yd/learn/adv/?_*.json')}
LOOK="""()=>{const bad=[],B=document.querySelector('.advS').getBoundingClientRect();
 document.querySelectorAll('.advO').forEach(o=>{const n=o.dataset.n,x=+o.getAttribute('x'),y=+o.getAttribute('y'),w=+o.getAttribute('width'),h=+o.getAttribute('height');if(x<0||y<0||x+w>100.001||y+h>62.001||w<3)bad.push('outside '+n);if(!o.innerHTML.replace(/<g[^>]*><\\/g>/,'').trim())bad.push('missing '+n);const r=o.getBoundingClientRect();if(r.width<4)bad.push('small '+n)});
 document.querySelectorAll('#app .advX').forEach(o=>{if(!o.innerHTML.trim())bad.push('icon missing')});
 if(document.documentElement.scrollWidth>384)bad.push('wide '+document.documentElement.scrollWidth);
 document.querySelectorAll('#app button,#app .card,#app b,#app span,#app .advBag').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;if(r.right>384.5||r.left<-.5)bad.push('cut '+e.textContent.slice(0,30));if(e.scrollWidth>e.clientWidth+2&&e.clientWidth&&getComputedStyle(e).display!=='inline')bad.push('over '+e.textContent.slice(0,30))});
 if(/undefined|null|NaN/.test(document.querySelector('#app').innerText))bad.push('undefined');return bad}"""
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch();E=[]
    c=b.new_context(viewport={'width':384,'height':832},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e.stack)[:300]));g.set_default_timeout(9000);g.goto(url);g.wait_for_timeout(2500)
    ck('8 stories',len(ST)==8 and len(json.load(open(H.ROOT+'/yd/learn/adv/index.json')))==8)
    ck('all backgrounds drawn',{s['bg'] for j in ST.values() for s in j['sc'].values()}|set('forest river cave beach sea hill village market night fort snow desert room sky under tunnel field rain school station'.split())==set(g.evaluate('Object.keys(YDAdv.BG)')))
    # from the Stories screen
    for kid in('yuvaan','ditya'):
        g.evaluate(f"openChild('{kid}')");g.wait_for_timeout(200);g.evaluate("YDH.open('stories')");g.wait_for_timeout(400);ck(kid+' tile',g.locator('text=Adventure game').count()==1);g.screenshot(path=O+f'stories_{kid}.png');g.click('text=Adventure game');g.wait_for_timeout(700);ck(kid+' list',g.locator('#app button.card').count()==8,g.inner_text('#app')[:300])
        ck(kid+' list fits',g.evaluate('document.documentElement.scrollWidth')<=384);g.screenshot(path=O+f'adv_list_{kid}.png')
    n=0
    for kid in('yuvaan','ditya'):
        g.evaluate(f"openChild('{kid}')");g.wait_for_timeout(200)
        for sid,j in ST.items():
            g.evaluate(f"openAdv('{sid}')");g.wait_for_function(f"YDAdv.get()&&YDAdv.get().id==='{sid}'&&document.querySelector('.advS')")
            for lg in('en','te'):
                g.evaluate(f"LLANG='{lg}'")
                for k,s in j['sc'].items():
                    bad=g.evaluate(f"k=>{{YDAdv.get().bag=Object.keys(YDAdv.get().J.items);YDAdv.scene(k);return ({LOOK})()}}",k);n+=1
                    if 'q' in s:
                        g.evaluate("YDAdv.get().ok=true;YDAdv.on()") if s.get('go') else 0
                    t=g.inner_text('#app');want=(s['d_te'] if lg=='te' else s['d']) if kid=='ditya' else (s['te'] if lg=='te' else s['en'])
                    ck(f'{kid} {sid} {k} {lg}',not bad and want[:40] in t,bad or t[:100])
    print('scenes looked at',n)
    # every way through (all choices, all needs) – played with the real buttons, on the kept rules
    g.evaluate("LLANG='en';TK.W=0;window.sayFree=async()=>{};openChild('yuvaan')")
    for sid,j in ST.items():
        res=g.evaluate("""async id=>{await openAdv(id);const J=YDAdv.get().J,seen={},ends={},stuck=[],q=[[J.start,[]]];let n=0;
          while(q.length&&n<6000){const [k,bag]=q.shift(),key=k+'|'+bag.slice().sort();if(seen[key])continue;seen[key]=1;n++;const A=YDAdv.get();A.bag=bag.slice();YDAdv.scene(k);const s=J.sc[k],now=YDAdv.get().bag.slice();
            if(s.end){ends[k]=s.end;continue}
            if(s.q){YDAdv.pick(YDAdv.get().or.indexOf(0));if(!YDAdv.get().ok)stuck.push('q '+k);YDAdv.on();if(!s.go){q.push([YDAdv.get().k,now]);continue}}
            if(s.go){let ok=0;s.go.forEach((x,i)=>{YDAdv.get().bag=now.slice();YDAdv.scene(k);if(s.q)YDAdv.get().ok=true;YDAdv.go(i);const m=YDAdv.get().k!==k||x.to===k;if(m){ok++;q.push([x.to,now])}else if(!x.need||now.includes(x.need))stuck.push('go '+k+i);else if(!document.querySelector('#advR').textContent.includes(x.no.slice(0,20)))stuck.push('no reason '+k)});if(!ok)stuck.push('dead end '+k+' '+now)}
            else if(!s.q){YDAdv.to();q.push([YDAdv.get().k,now])}}
          const all=Object.keys(J.sc).filter(k=>!Object.keys(seen).some(x=>x.split('|')[0]===k));return {n,ends,stuck:stuck.slice(0,5),all,want:Object.keys(J.sc).filter(k=>J.sc[k].end).length}}""",sid)
        ck('played '+sid,not res['stuck'] and not res['all'] and len(res['ends'])==res['want'] and sorted(res['ends'].values())[-1]==3,res);print(sid,'ways',res['n'],'endings',res['ends'])
    # wrong answers: Yuvaan
    g.evaluate("TK.W=600;srPut('think',{});openChild('yuvaan')")
    sid='b_snow';k=[k for k,s in ST[sid]['sc'].items() if 'q' in s][0];s=ST[sid]['sc'][k]
    def at(kid,k):
        g.evaluate(f"openChild('{kid}')");g.wait_for_timeout(100);g.evaluate(f"openAdv('{sid}')");g.wait_for_timeout(300);g.evaluate("k=>YDAdv.scene(k)",k);g.wait_for_timeout(100)
    at('yuvaan',k);g.screenshot(path=O+'adv_q_yuvaan.png',full_page=True);H1=lambda:g.inner_text('#app')
    log=lambda:[x for x in g.evaluate("srGet('think')._log")or[] if x['g']=='adv'][0]
    w=lambda j:g.click(f"#advo{g.evaluate('YDAdv.get().or')  .index(j)}")
    w(1);g.wait_for_timeout(100);h=H1();ck('reason',s['q']['w'][1] in h and '✗ Wrong' in h and s['q']['ex'] not in h);g.screenshot(path=O+'adv_wrong.png',full_page=True);g.wait_for_timeout(700);g.click('#tkB');w(2);g.wait_for_timeout(100);h=H1();ck('answer after two',s['q']['ex'] in h and s['q']['o'][0] in h,h[-400:]);g.wait_for_timeout(700);g.click('#tkB');g.wait_for_timeout(100);ck('story goes on',g.evaluate('YDAdv.get().k')==s.get('to',k));L=log();ck('log',(L['q'],L['f'],L['w'])==(1,0,2),L)
    at('ditya',k);g.wait_for_timeout(300);h=H1();ck('Ditya has her question',s['q']['k']['q'] in h and s['q']['q'] not in h);g.screenshot(path=O+'adv_q_ditya.png',full_page=True);w(1);g.wait_for_timeout(100);ck('Ditya reason',s['q']['k']['w'][1] in H1());g.wait_for_timeout(700);g.click('#tkB');w(0);g.wait_for_timeout(100);ck('Ditya right with why',s['q']['k']['ex'] in H1());L=log();ck('Ditya log',(L['q'],L['f'],L['w'])==(1,0,1),L)
    # voice: Ditya hears it by itself, Yuvaan only on tap, Telugu in Telugu
    c2=b.new_context(viewport={'width':384,'height':832},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c2);v=c2.new_page();v.goto(url);v.wait_for_timeout(2500)
    said=lambda:' '.join(x['x'] for x in v.evaluate("__V.filter(x=>x.k==='speak')"))
    v.evaluate("openChild('ditya')");v.wait_for_timeout(1500);v.evaluate("LLANG='te';__V.length=0;openAdv('b_snow')");v.wait_for_timeout(2500);ck('Ditya hears it',ST[sid]['sc'][ST[sid]['start']]['d_te'][:12] in said(),said())
    v.evaluate("openChild('yuvaan')");v.wait_for_timeout(1500);v.evaluate("window.__L=[];const o=speechSynthesis.speak;speechSynthesis.speak=u=>{__L.push(u.lang);o(u)};__V.length=0;openAdv('b_snow')");v.wait_for_timeout(1200);ck('Yuvaan: quiet',said()=='',said());v.click('text=విను');v.wait_for_timeout(700);ck('Yuvaan: on tap, Telugu voice',ST[sid]['sc'][ST[sid]['start']]['te'][:12] in said() and v.evaluate('__L[0]')=='te-IN',said())
    # the place is kept: reload, Back one step, another phone
    v.evaluate("LLANG='en';localStorage.setItem('ydLearnLang','en');YDH.open('stories')");v.wait_for_timeout(400);v.click('text=Adventure game');v.wait_for_timeout(600);v.click('text=The snow mountain post');v.wait_for_timeout(500);v.click('#advg0');v.wait_for_timeout(300);k1=v.evaluate('YDAdv.get().k');v.wait_for_timeout(3000);v.reload();v.wait_for_timeout(3500);ck('reload keeps the place',v.evaluate("getNav().v==='advPlay'&&YDAdv.get()&&YDAdv.get().k")==k1 and v.evaluate('YDAdv.get().bag')==['letter'],v.evaluate('getNav()'))
    v.evaluate('ydBack()');v.wait_for_timeout(500);ck('Back 1: the list',v.evaluate('getNav().v')=='adv' and 'Go on from your place' in v.inner_text('#app'));v.evaluate('ydBack()');v.wait_for_timeout(500);ck('Back 2: Stories',v.evaluate('getNav()').get('h')=='stories',v.evaluate('getNav()'));v.evaluate('ydBack()');v.wait_for_timeout(400);ck('Back 3: Learn',v.evaluate('getNav()').get('h')=='learn')
    ck('on the family record','b_snow' in json.loads(STORE['yuvaan']['gearadv']))
    c3=b.new_context(viewport={'width':384,'height':832},service_workers='block',user_agent=UA);H.install(c3);z=c3.new_page();z.goto(url);z.wait_for_timeout(2500);z.evaluate("openChild('yuvaan')");z.evaluate("openAdv()");z.wait_for_timeout(1500);ck('another phone goes on','Go on from your place' in z.inner_text('#app'))
    # ending
    e3=[k for k,s in ST[sid]['sc'].items() if s.get('end')==3][0];z.evaluate("openAdv('b_snow')");z.wait_for_timeout(500);z.evaluate("k=>YDAdv.scene(k)",e3);z.wait_for_timeout(100);t=z.inner_text('#app');ck('ending','⭐⭐⭐' in t and 'Play again another way' in t);z.screenshot(path=O+'adv_end.png',full_page=True);z.click('text=Play again another way');z.wait_for_timeout(300);ck('again from the start, empty backpack',z.evaluate('YDAdv.get().k')==ST[sid]['start']);z.evaluate('ydBack()');z.wait_for_timeout(300);ck('endings counted','1 of 4 endings' in z.inner_text('#app'))
    g.evaluate("TK.W=0;openChild('yuvaan')");g.wait_for_timeout(1500);g.evaluate("document.querySelector('#app').innerHTML=YDRep.body()");g.wait_for_timeout(3000);ck('in the Learning report','Adventure game' in g.inner_text('#lrnOut'),g.inner_text('#lrnOut')[:300])
    E=[e for e in E if 'hwrFetch' not in e and 'clrFetch' not in e];ck('no page errors',not E,E[:3])
print(sum(r),'/',len(r))
sys.exit(0 if all(r) else 1)
