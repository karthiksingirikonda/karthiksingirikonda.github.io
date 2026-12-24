"""Book files stay on the phone: opened once → never downloaded again, not even after an update, unless the file itself changed; and they open with no internet."""
import sys,os,shutil,tempfile,json,re,http.server,threading,functools,subprocess
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ydharness as H
from back_voice_test import UA
from playwright.sync_api import sync_playwright
HITS=[];r=[]
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
T=tempfile.mkdtemp();shutil.copytree(os.path.join(H.ROOT,'yd'),T+'/yd');shutil.copytree(os.path.join(H.ROOT,'yd-tests'),T+'/yd-tests')
class Q(http.server.SimpleHTTPRequestHandler):
    def do_GET(s):HITS.append(s.path);super().do_GET()
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=T));threading.Thread(target=sv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{sv.server_address[1]}/yd/'
def bump(n):
    for f,a,b in(('index.html',r"APPVER='v\d+",f"APPVER='v{n}"),('sw.js',r'yd-v\d+',f'yd-v{n}')):
        p=T+'/yd/'+f;s=open(p,encoding='utf8').read();open(p,'w',encoding='utf8').write(re.sub(a,b,s))
hit=lambda x:[h for h in HITS if x in h]
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844},user_agent=UA);H.install(c);g=c.new_page()
    def go():
        g.goto(U);g.wait_for_timeout(2500);g.wait_for_function("navigator.serviceWorker.controller",timeout=20000);g.evaluate("openChild('yuvaan')");g.wait_for_timeout(300)
    def book(x='bd_peacock'):
        g.evaluate("x=>exPlay(x)",x);g.wait_for_timeout(900);return g.evaluate("!!(EXV&&EXV.L)")
    go();g.reload();go();HITS.clear()
    ck('book opens',book());n=len(hit('ex/birds.json'));ck('downloaded once',n==1 and '?v=h' in hit('ex/birds.json')[0],hit('ex/birds.json'))
    go();HITS.clear();ck('opens again',book());ck('no second download',not hit('ex/birds.json') and not hit('ex/index.json'),HITS[-5:])
    # an update where no book changed
    bump(9990);subprocess.run([sys.executable,T+'/yd-tests/counts.py'],capture_output=True);go();g.wait_for_timeout(1500);go();ck('new version runs',g.evaluate('APPVER').startswith('v9990'),g.evaluate('APPVER'));ck('fingerprints match',g.evaluate('YDVER.av===APPVER'));HITS.clear();ck('opens after update',book());ck('update did not download the books again',not hit('ex/birds.json'),HITS[-5:])
    # an update where this shelf changed
    f=T+'/yd/learn/ex/birds.json';s=open(f,encoding='utf8').read();open(f,'w',encoding='utf8').write(s+'\n');bump(9991);subprocess.run([sys.executable,T+'/yd-tests/counts.py'],capture_output=True);go();g.wait_for_timeout(1500);go();HITS.clear();ck('opens changed',book());ck('changed file downloaded',len(hit('ex/birds.json'))==1,HITS[-5:])
    ck('only one copy kept',g.evaluate("caches.open('yd-books').then(c=>c.keys()).then(k=>k.filter(x=>x.url.includes('birds.json')).length)")==1)
    # a wrong file from the net is never kept
    f2=T+'/yd/learn/ex/ocean.json';s=open(f2,encoding='utf8').read();open(f2,'w',encoding='utf8').write(s+' ');ck('unlisted change still opens',book('o_bluewhale') or book(g.evaluate("exIndex().then(i=>i.order.find(x=>i.items[x].cat==='ocean'))")));ck('not kept',g.evaluate("caches.open('yd-books').then(c=>c.keys()).then(k=>k.filter(x=>x.url.includes('ocean.json')).length)")==0)
    # a release that forgot ver.js: old way
    bump(9992);go();g.wait_for_timeout(1500);go();HITS.clear();ck('opens the old way',book());ck('old address',hit('ex/birds.json') and '?v=h' not in hit('ex/birds.json')[0],hit('ex/birds.json'))
    c.set_offline(True);g.goto(U);g.wait_for_timeout(2500);g.evaluate("openChild('yuvaan')");g.wait_for_timeout(300);ck('opens with no internet',book())
    print(sum(r),'/',len(r))
shutil.rmtree(T)
