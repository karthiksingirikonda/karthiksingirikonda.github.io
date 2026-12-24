import sys,os,base64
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
    c=b.new_context(viewport={'width':390,'height':844},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e.stack)[:300]));g.set_default_timeout(20000);g.goto(url);g.wait_for_timeout(2500)
    g.evaluate("ADMIN={token:'t'};adminHome('prt')");g.wait_for_selector('#prtBox button');g.screenshot(path=O+'prt.png',full_page=True)
    ks=g.evaluate("Object.keys(YDPrint.S)")
    for k in ks:
        kid=g.evaluate("k=>YDPrint.S[k].k",k);g.evaluate("k=>YDPrint.set('kid',k)",kid);g.evaluate("k=>YDPrint.set('k',k)",k)
        for l in range(3):
            g.evaluate("l=>YDPrint.set('l',l)",l);g.evaluate("YDPrint.make()");n=g.evaluate("YDPrint.pages.length");ck(f'{k} {l}',n>=(1 if k in('lin','abc','abs','tel','num') else 2) and n<=5 and g.locator('#prtOut img').count()==n,(n,g.inner_text('#prtOut')[:80]))
            for i in range(n):open(f'{O}pr_{k}_{l}_{i}.png','wb').write(base64.b64decode(g.evaluate("i=>{const s=YDPrint.pages[i],c=document.createElement('canvas');c.width=620;c.height=877;c.getContext('2d').drawImage(s,0,0,620,877);return c.toDataURL('image/png').split(',')[1]}",i)))
    ck('width',g.evaluate('document.documentElement.scrollWidth<=391'))
    # sudoku has one answer, maze has a way, words fit, story sums are whole numbers
    ck('sudoku',g.evaluate("""()=>{const solve=(a,n,bw,bh)=>{const can=(i,v)=>{const r=Math.floor(i/n),c=i%n;for(let k=0;k<n;k++)if(a[r*n+k]===v||a[k*n+c]===v)return false;const br=r-r%bh,bc=c-c%bw;for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)if(a[(br+y)*n+bc+x]===v)return false;return true};let s=0;const go=()=>{let b=-1,bo=null;for(let i=0;i<n*n;i++)if(!a[i]){const o=[];for(let v=1;v<=n;v++)if(can(i,v))o.push(v);if(b<0||o.length<bo.length){b=i;bo=o}}if(b<0){s++;return}for(const v of bo){a[b]=v;go();a[b]=0;if(s>1)return}};go();return s};for(const [n,l] of [[6,14],[9,30],[9,28],[4,6]])for(let t=0;t<4;t++){const z=YDPrint.sud(n,l);if(solve(z.q.slice(),n,z.bw,z.bh)!==1)return false}return true}"""))
    ck('maze',g.evaluate("[6,8,11].every(n=>{for(let t=0;t<20;t++){const m=YDPrint.maze(n);if(m.way[0]!==0||m.way[m.way.length-1]!==n*n-1)return false}return true})"))
    ck('story sums',g.evaluate("YDPrint.WP.every(f=>{for(let t=0;t<200;t++)for(let l=0;l<3;l++){const q=f(l);if(/NaN|undefined|-\\d|\\./.test(q[1]))return false}return true})"))
    g.evaluate("YDPrint.set('kid','yuvaan');YDPrint.set('k','ws')");g.fill('#prtW','telugu, hindi, english, maths, science');g.evaluate("YDPrint.make()");ck('own words',g.locator('#prtOut img').count()==2)
    g.evaluate("window.__pr=0;YDPrint.print()");g.wait_for_timeout(900);ck('print frame',g.evaluate("document.querySelector('#prtF').contentDocument.images.length")==2)
    print(sum(r),'/',len(r),'errors',len([e for e in E if 'print.js' in e]),E[:2])
