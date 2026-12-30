"""My requests, Projects, brushing without instructions, exercise songs, Yuvaan's games (reason, 2–3 tries, answer, comes back, report)."""
import sys,os,json,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ydharness as H
from back_voice_test import UA
from brush_fake import FAKE
from playwright.sync_api import sync_playwright
r=[];O=os.environ.get('SHOT','/tmp/')
NOW=int(time.time()*1000)
STORE={'yuvaan':{'gearreq':json.dumps([{'id':'b1a819f0','at':'2026-11-23T10:00:00Z','day':'Mon 23/11/26','by':'Yuvaan','text':'projects section'},{'id':'Rmy5qwkaef1x','at':'2026-12-26T10:00:00Z','day':'Sat 26/12/26','by':'Yuvaan','text':'adventure game please'},{'id':'Rmy5qwve4tiu','at':'2026-12-26T10:05:00Z','day':'Sat 26/12/26','by':'Yuvaan','text':'uh the the'},{'id':'G1','at':'2026-12-20T10:00:00Z','day':'Sun 20/12/26','by':'Gowthami','text':'from amma'}])}};OPT=[]
_b=H.backoffice
def back(name,args):
    if name=='gameSave':STORE.setdefault(args[0],{})[args[1]]=args[2];return True
    if name=='gameLoad':return dict(STORE.get(args[0],{}))
    if name=='getRoutine' and args[1]=='exercise':return {'steps':[],'music':None,'options':OPT}
    if name=='getRoutine':return {'steps':[],'music':None,'options':[]}
    if name=='adminHome' or name=='adminToday':return {'children':H.KIDS,'waitingStars':[],'yuvaan':{'starsApproved':0,'starsWaiting':0},'ditya':{'starsApproved':0,'starsWaiting':0}}
    return _b(name,args)
H.backoffice=back
def ck(n,o,x=''):
    r.append(bool(o))
    if not o:print('FAIL',n,x)
req=lambda:json.loads(STORE['yuvaan']['gearreq'])
with sync_playwright() as p:
    srv,url=H.serve();b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);E=[]
    def dev():
        c=b.new_context(viewport={'width':384,'height':832},service_workers='block',user_agent=UA,is_mobile=True,has_touch=True);H.install(c);g=c.new_page();g.NET=[];g.on('request',lambda q:g.NET.append(q.url));g.on('pageerror',lambda e:E.append(str(e.stack)[:300]));g.set_default_timeout(9000);g.goto(url);g.wait_for_timeout(2500);return g
    def kid(g,k):g.evaluate(f"openChild('{k}')");g.wait_for_timeout(1500)
    fit=lambda g:g.evaluate("document.documentElement.scrollWidth")<=384 and not g.evaluate("[...document.querySelectorAll('#app button,#app .card,#app b,#app .tag')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>384.5||r.left<-.5||(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'))}).map(e=>e.textContent.slice(0,40))")
    g=dev();T=lambda:g.inner_text('#app');nav=lambda:g.evaluate('getNav()')
    # ---- 💡 My requests: the child
    kid(g,'yuvaan');g.screenshot(path=O+'home_yuvaan.png');g.click('text=My requests');g.wait_for_timeout(800);t=T()
    ck('his requests with status and answer','Completed' in t and 'Adventure game' in t and 'Not clear' in t and 'Ask it again' in t,t);ck('not of others','from amma' not in t);ck('fits',fit(g));g.screenshot(path=O+'req_list.png',full_page=True)
    g.click('text=Ask for something new');ck('step 1','Where in the app?' in T());g.click('text=Games');ck('step 2','What do you want?' in T());g.screenshot(path=O+'req_step.png')
    g.click('text=A new thing');ck('step 3','Say exactly what you want' in T());g.click('text=Next');ck('empty is not taken','Say exactly' in T());g.fill('#rqT','car game');g.click('text=Next');ck('too short is not taken','Say exactly' in T() and len(req())==4)
    g.fill('#rqT','I want a car race game where I answer questions to go faster');g.evaluate('ydBack()');ck('Back = one step','What do you want?' in T());g.click('text=A new thing');ck('text kept',g.input_value('#rqT').startswith('I want a car'));g.click('text=Next');ck('step 4','Is this right?' in T() and 'car race' in T());g.screenshot(path=O+'req_check.png')
    g.click('text=No, change it');ck('change it','Say exactly' in T());g.click('text=Next');g.click('text=Yes, tell Dad');g.wait_for_timeout(1200);t=T();ck('shown as Asked','car race game' in t and 'Asked 1' in t,t[:300]);R=req();ck('on the family record',len(R)==5 and R[-1]['st']=='ask' and R[-1]['by']=='Yuvaan' and 'Games' in R[-1]['wh'],R[-1])
    g.reload();g.wait_for_timeout(3500);ck('reload stays',nav()['v']=='req' and 'car race game' in T(),nav());g.evaluate('ydBack()');g.wait_for_timeout(500);ck('Back: home',nav()['v']=='child')
    # no internet: kept, sent later
    g.evaluate("YDReq.ask();YDReq.wh(0);YDReq.wt(2)");g.fill('#rqT','I tap the racer and then the screen stays white for long');g.evaluate("window._a=fetch;fetch=()=>Promise.reject(new Error('off'));YDReq.chk();YDReq.send()");g.wait_for_timeout(500);ck('offline: still seen','screen stays white' in T() and len(req())==5);g.evaluate("fetch=_a;YDReq.open()");g.wait_for_timeout(1200);ck('sent when the internet is back',len(req())==6 and g.evaluate("JSON.parse(localStorage.ydReqQ).length")==0)
    # Telugu, and Ditya
    kid(g,'ditya');ck('tile for Ditya','My requests' in T());g.screenshot(path=O+'home_ditya.png');g.evaluate("LLANG='te';YDReq.open()");g.wait_for_timeout(600);ck('Telugu list','కొత్తది అడుగు' in T() and 'ఇంకా ఏమీ అడగలేదు' in T(),T());ck('old answers in Telugu',g.evaluate("(()=>{const c=CHILD;CHILD=BOOT.children.find(x=>x.id==='yuvaan');YDReq.open();const t=document.querySelector('#app').innerText;CHILD=c;return /సాహస ఆట తెరువు/.test(t)&&!/Done!/.test(t)})()"));g.evaluate('YDReq.ask()');ck('Telugu steps','యాప్‌లో ఎక్కడ?' in T() and 'ఆటలు' in T() and fit(g));g.evaluate("YDReq.wh(5);YDReq.wt(0)");g.fill('#rqT','నాకు రోజూ కొత్త డాన్స్ పాటలు కావాలి ప్లీజ్');g.evaluate('YDReq.chk()');ck('Telugu check','ఇది సరిగ్గా ఉందా?' in T());g.evaluate('YDReq.send()');g.wait_for_timeout(1000);ck('Ditya saved',req()[-1]['by']=='Ditya' and req()[-1]['wh']=='🎵 Songs & videos',req()[-1])
    g.evaluate("LLANG='en';openChild('yuvaan')");g.wait_for_timeout(700);g.evaluate("kidAskOpen('yuvaan')");g.wait_for_timeout(300);ck('in the Ask panel','My requests · 6' in g.inner_text('#askPanel'),g.inner_text('#askPanel'));g.click('#askPanel >> text=My requests');g.wait_for_timeout(300);ck('opens from the panel',nav()['v']=='req' and g.evaluate("document.querySelector('#askPanel').classList.contains('hidden')"))
    # ---- the parents
    a=dev();a.evaluate("ADMIN={token:'t',role:'Nanna'};adminHome('req')");a.wait_for_timeout(1500);t=a.inner_text('#app');ck('parents see all','car race game' in t and 'డాన్స్' in t and '💡 Requests' in t and 'from amma' not in t,t[:400]);ck('parents fit',a.evaluate("document.documentElement.scrollWidth")<=384);a.screenshot(path=O+'req_parents.png')
    i=[x['id'] for x in req() if 'car race' in x['text']][0];j=[x['id'] for x in req() if 'white' in x['text']][0]
    a.fill('#ra_'+j,'half typed');a.click(f"#ra_{i} + div >> text=Not now");a.wait_for_timeout(300);ck('a reason is needed',[x for x in req() if x['id']==i][0]['st']=='ask');a.fill('#ra_'+i,'After the exams.');a.click(f"#ra_{i} + div >> text=Not now");a.wait_for_timeout(800);x=[x for x in req() if x['id']==i][0];ck('answer saved',x['st']=='later' and x['ans']=='After the exams.' and 'dr' not in x,x);ck('other typed answer kept',a.input_value('#ra_'+j)=='half typed')
    a.click('#ra_b1a819f0 + div >> text=Not clear');a.wait_for_timeout(600);g.evaluate('YDReq.open()');g.wait_for_timeout(900);t=T();ck('the child sees the answer','Not now' in t and 'After the exams.' in t);ck("the parents' later answer wins",'Completed 2' in t and 'Not clear 2' in t,t[:200]);a.reload();a.wait_for_timeout(500)
    # ---- 📁 Projects
    kid(g,'yuvaan')
    g.evaluate("""n=>{const c=(i,t,l,d)=>({id:i,t,ts:n-d,pin:false,tr:l});localStorage.setItem('ydBT_yuvaan',JSON.stringify([c('c1','How do rockets fly to the moon',[['Y','How do rockets fly to the moon'],['H','The engine pushes gas down.']],1),c('c2','Tell me about lions and tigers',[['Y','Tell me about lions and tigers']],2),c('c3','hello',[['H','Hi!']],3)]));localStorage.setItem('ydBT_yuvaan_speakEn',JSON.stringify([c('c4','My day at school',[['Y','I went to school']],4)]))}""",NOW)
    g.evaluate("openBuddyHub('chat')");g.wait_for_timeout(300);ck('button on Talk','Projects' in T() and fit(g),T());g.screenshot(path=O+'talk.png');g.click('text=Projects');g.wait_for_timeout(900);t=T();ck('by topic','Space & sky' in t and 'Animals & nature' in t and 'English talk' in t and 'New project' not in t,t);ck('projects fit',fit(g));g.screenshot(path=O+'projects.png')
    ck('on the family record',len(json.loads(STORE['yuvaan']['gearproj'])['l'])==3);g.click('text=Space & sky');g.wait_for_timeout(200);ck('open topic','How do rockets' in T());g.reload();g.wait_for_timeout(3500);ck('reload stays in the topic',nav().get('p')=='space' and 'How do rockets' in T(),nav())
    g.click('text=How do rockets');g.wait_for_timeout(700);ck('the talk opens',nav()['v']=='talk' and nav().get('bt')=='c1',nav());g.evaluate('ydBack()');g.wait_for_timeout(300);ck('Back: the same topic',nav()=={'v':'proj','id':'yuvaan','p':'space'},nav())
    g.click('[aria-label=Move]');ck('move sheet',g.locator('#pjMv').count()==1);g.screenshot(path=O+'proj_move.png');g.evaluate('ydBack()');ck('Back closes the sheet only',g.locator('#pjMv').count()==0 and nav()['v']=='proj');g.click('[aria-label=Move]');g.click('#pjMv >> text=Science & machines');g.wait_for_timeout(300);ck('moved','How do rockets' not in T());g.evaluate('ydBack()');ck('Back: all topics','Science & machines' in T() and nav()['p']=='')
    g.fill('#pjS','tiger');ck('search','lions' in g.inner_text('#pjR') and 'rockets' not in g.inner_text('#pjR'));g.evaluate('ydBack()');g.wait_for_timeout(400);ck('Back: home',nav()['v']=='child')
    h=dev();kid(h,'yuvaan');h.evaluate('YDProj.open()');h.wait_for_timeout(1200);ck('on another phone too','Animals & nature' in h.inner_text('#app') and h.evaluate("YDProj.list().length")==3,h.inner_text('#app'))
    g.evaluate("ydAskDelete=async()=>true;BTG='talk';btDel('c2','chat','not')");g.wait_for_timeout(900);h.reload();h.wait_for_timeout(3500);h.evaluate('YDProj.open()');h.wait_for_timeout(1200);ck('a deleted talk does not come back',h.evaluate("YDProj.list().map(c=>c.id).sort().join()")=='c1,c4',h.evaluate("YDProj.list().map(c=>c.id)"));g.evaluate("LLANG='te';YDProj.open()");g.wait_for_timeout(300);ck('Projects in Telugu','ప్రాజెక్టులు' in T() and fit(g));g.evaluate("LLANG='en'")
    # ---- brushing: skip instructions
    REAL="window.Audio=function(s){const a=document.createElement('audio');if(s)a.src=s;return a}"
    for v in(1,0):
        g=dev();T=lambda:g.inner_text('#app');g.evaluate(REAL)
        if v:g.evaluate(FAKE)
        kid(g,'yuvaan' if v else 'ditya');g.evaluate("openRoutine('brushing')");g.wait_for_timeout(500);ck('button there',g.locator('#brQ').count()==1 and fit(g))
        if v:g.screenshot(path=O+'brush.png')
        g.evaluate("__V.length=0");g.click('#brQ');g.wait_for_function("YDBrush.run()",timeout=15000);g.wait_for_timeout(3600);said=[x['x'] for x in g.evaluate("__V.filter(x=>x.k==='speak')")]
        ck('no instruction sentence',not any('Step one' in x or 'మొదటిది' in x for x in said),said);n=int(g.inner_text('#rtCount'));ck('counting starts after 2 seconds',1<=n<=3,n);ck('4 × (2 + 45)',g.evaluate('YDBrush.ALL')==188 and g.evaluate('YDBrush.GAP')==2)
        if v:ck('track has that length',abs(g.evaluate('YDBrush.get().a.duration')-188)<.5,g.evaluate('YDBrush.get().a.duration'))
        g.evaluate("YDBrush.seek(46.4)");g.wait_for_timeout(400);ck('step 1 to its 45th second','1.' in g.inner_text('#brT'),g.inner_text('#brT'));g.evaluate("YDBrush.seek(50.3)");g.wait_for_timeout(500);ck('step 2',g.inner_text('#brT').startswith('2.') and int(g.inner_text('#rtCount')) in(1,2),g.inner_text('#rtCount'))
        g.evaluate("YDBrush.seek(100)");g.wait_for_timeout(700);g.evaluate('ydBack()');g.wait_for_timeout(300);S=json.loads(g.evaluate("localStorage.getItem('ydBrushAt_'+CHILD.id)"));ck('place with the mode',S['q']==1 and S['pos']>=100,S);g.evaluate("openRoutine('brushing')");g.wait_for_timeout(300);ck('goes on in the same mode',g.evaluate('YDBrush.get().q')==1 and g.inner_text('#brT').startswith('3.') and g.inner_text('#rtCount').startswith(str(S['pos']-96)),(g.inner_text('#brT'),g.inner_text('#rtCount')));g.click('#brG');g.wait_for_function("YDBrush.run()",timeout=15000);ck('still short',g.evaluate('YDBrush.ALL')==188)
        g.evaluate("YDBrush.seek(187.2)");g.wait_for_function("document.querySelector('#rtCount').textContent==='★'",timeout=9000);ck('done',True);g.evaluate("openRoutine('brushing')");g.wait_for_timeout(200);ck('next time: choose again',g.evaluate('YDBrush.GAP')==10 and g.locator('#brQ').count()==1)
    # ---- exercise songs
    g=dev();T=lambda:g.inner_text('#app');yt=lambda:[u for u in g.NET if 'youtube' in u]
    kid(g,'yuvaan');g.evaluate("openRoutine('exercise')");g.wait_for_timeout(800);ck('song button','Telugu song' in T() and g.locator('#rtMusic iframe').count()==0 and not yt());g.click('text=Telugu song');ck('only the checked song',g.locator('#rtMusic button').count()==2 and 'Clap Clap Clap' in T() and not yt());g.screenshot(path=O+'exercise.png');g.click('text=Clap Clap Clap');g.wait_for_timeout(300);s=g.get_attribute('#rtMusic iframe','src');ck('normal player after the tap',s.startswith('https://www.youtube-nocookie.com/embed/leoVpvBZGLU?') and fit(g),s);g.screenshot(path=O+'exercise_song.png');g.click('text=Stop the song');ck('stops',g.locator('#rtMusic iframe').count()==0);g.click('#rtMusic >> text=Telugu song');g.click('text=Clap Clap Clap');g.evaluate('ydBack()');g.wait_for_timeout(300);ck('Back ends the song',g.locator('iframe').count()==0)
    OPT[:]=[{'id':'1','title':'My song','link':'https://youtu.be/ABCDEFGHIJK'},{'id':'2','title':'x','link':'https://www.youtube.com/watch?v=P4YYYWo2HZg'},{'id':'3','title':'off','link':'https://youtu.be/leoVpvBZGLU'}];A=g.evaluate("o=>YDSong.all(o).filter(x=>x.on).map(x=>x.id)",OPT);ck("the parents' options",A==['P4YYYWo2HZg','ABCDEFGHIJK'],A)
    a=dev();a.evaluate("ADMIN={token:'t',role:'Nanna'};adminHome('music')");a.wait_for_timeout(1200);t=a.inner_text('#sgA');ck('parents: 5 songs and the link',t.count('Watch')==6 and 'My song' in t,t);a.click("#sgA button[onclick*=\"sw('VMXHQRLRywY'\"]");a.wait_for_timeout(700);ck('switch kept',json.loads(STORE['yuvaan']['gearsong'])=={'VMXHQRLRywY':1},STORE['yuvaan'].get('gearsong'));a.click("#sgA button[onclick*=\"see('RsKnfdRWv3g'\"]");ck('watch first',a.locator('#sgA iframe').count()==1 and a.evaluate("document.documentElement.scrollWidth")<=384);a.screenshot(path=O+'songs_parents.png',full_page=True)
    kid(g,'ditya');g.evaluate("openRoutine('exercise')");g.wait_for_timeout(1200);g.click('text=Telugu song');A=g.evaluate("[...document.querySelectorAll('#rtMusic button[onclick*=play]')].map(b=>b.getAttribute('onclick'))");ck('child sees the switched songs',len(A)==3 and 'VMXHQRLRywY' in ''.join(A),A)
    # ---- Yuvaan's games
    g=dev();T=lambda:g.inner_text('#app');kid(g,'yuvaan');g.evaluate('TK.W=500');log=lambda k:([x for x in(g.evaluate("srGet('think')._log")or[]) if x['g']==k]or[{}])[0]
    for k in('groups','parts','alike','names','actions'):
        g.evaluate(f"openQuiz('{k}')");g.wait_for_timeout(150);a=g.evaluate('QZ.it[0]');B=g.evaluate("QZ.opts.map((o,i)=>o===QZ.it[0]?-1:i).filter(i=>i>=0)");n=3 if len(B)==3 else 2;ck(k+' starts plain',g.evaluate('QZ.test') and a and '✗' not in T())
        for t in range(n):
            g.evaluate(f"qzPick({B[min(t,len(B)-1)]})");g.wait_for_timeout(60);h=T()
            if t<n-1:ck(k+' reason, not the answer','✗ Wrong' in h and 'The answer' not in h,h[-300:]);g.evaluate("qzPick(QZ.opts.indexOf(QZ.it[0]))");ck(k+' thinks first',not g.evaluate('QZ.done'));k=='groups' and t==0 and g.screenshot(path=O+'quiz_yuvaan.png',full_page=True)
            else:ck(k+' answer with why','✓ The answer' in h and a in h and g.evaluate('QZ.it[2]')[:20] in h,h[-400:]);k=='groups' and g.screenshot(path=O+'quiz_yuvaan_ans.png',full_page=True)
            g.wait_for_timeout(650);g.evaluate('TK.next()');g.wait_for_timeout(60)
        seen=[]
        for t in range(4):seen.append(g.evaluate('QZ.it[0]'));g.evaluate("qzPick(QZ.opts.indexOf(QZ.it[0]))");g.evaluate(f"openQuiz('{k}')");g.wait_for_timeout(40)
        ck(k+' comes back later',seen[0]!=a and a in seen,(a,seen));L=log(k);ck(k+' log',L.get('w')==n and L.get('q')==5 and L.get('f')==4 and L.get('m')==[a],L)
    # typing (Hard)
    g.evaluate("(()=>{const s=qzSt();s.parts.lv='hard';s.parts.played=0;qzSave(s)})();openQuiz('parts')");g.wait_for_timeout(200);a=g.evaluate('QZ.it[0]')
    for t in range(3):
        g.fill('#qzIn','wheel');g.click('text=Check');g.wait_for_timeout(60);h=T();ck('typed wrong '+str(t),('✓ The answer' in h)==(t==2) and '✗ Wrong' in h,h[-300:]);g.wait_for_timeout(650);t<2 and g.evaluate('TK.next()')
    g.evaluate("(()=>{const s=qzSt();s.groups.lv='hard';s.groups.played=0;qzSave(s)})();const i=QZ_SETS.groups.items.find(x=>x[0]==='a tower of giraffes'),sp=srPick;srPick=()=>i[0];openQuiz('groups');srPick=sp;0");g.wait_for_timeout(150);g.fill('#qzIn','herd');g.click('text=Check');ck('another right word is not called wrong','too. Now find' in T() and '✗' not in T() and g.evaluate('QZ.tries')==0,T()[-300:]);g.fill('#qzIn','tower');g.click('text=Check');ck('typed right','Correct!' in T())
    # sudoku
    g.evaluate("sdSaveState({lv:'easy'});sdNew('easy')");g.wait_for_timeout(200)
    P=g.evaluate("(()=>{for(let r=0;r<9;r++)for(let c=0;c<9;c++)if(!SD.cur[r][c])for(let v=1;v<=9;v++)if(v!==SD.sol[r][c]&&sdPeers(9,r,c).some(p=>SD.cur[p[0]][p[1]]===v))return [r,c,v]})()");g.evaluate("p=>{sdTap(p[0],p[1]);sdPut(p[2])}",P);g.wait_for_timeout(100);h=T();ck('sudoku reason','✗ Wrong' in h and 'is already in this' in h,h);ck('sudoku fits',fit(g));g.screenshot(path=O+'sudoku_yuvaan.png');g.evaluate("sdPut(1)");g.wait_for_timeout(2700);g.click('#sdThink');ck('box is empty again',g.evaluate("p=>SD.cur[p[0]][p[1]]===0&&!SD.wait&&SD.sel[0]===p[0]",P))
    Q=g.evaluate("(()=>{let n=0,bad=[];for(let k=0;k<4;k++){sdNew('hard');for(let r=0;r<9;r++)for(let c=0;c<9;c++)if(!SD.cur[r][c])for(let v=1;v<=9;v++)if(v!==SD.sol[r][c]){const y=sdWhy(r,c,v);n++;if(/picture|apple|undefined/.test(y.msg+y.say)||!y.msg)bad.push(y.msg)}}return [n,bad.slice(0,3)]})()");ck('every reason speaks of numbers',Q[0]>500 and not Q[1],Q)
    g.evaluate("sdNew('test');(()=>{for(let r=0;r<9;r++)for(let c=0;c<9;c++)if(!SD.cur[r][c]){sdTap(r,c);sdPut(SD.sol[r][c]%9+1);return}})();sdGiveUp()");ck('give up works','Easy' in T() and 'Next puzzle' in T(),T()[-200:])
    # word game, chess
    g.evaluate("wgNew(4)");w=g.evaluate('WG.word')
    def typ(x):
        g.evaluate("WG.cur=''")
        for c in x:g.evaluate(f"wgKey('{c}')")
        g.evaluate("wgKey('ENTER')")
    typ(w[0]+'ZZZ');typ(w);L=log('wordY');ck('word log',(L['q'],L['f'],L['w'])==(1,1,1),L);g.evaluate("wgNew(3)");w=g.evaluate('WG.word')
    for t in range(5):typ(w[0]+'QZ')
    L=log('wordY');ck('word missed',(L['q'],L['f'],L['w'])==(2,1,6) and L['m']==[w.lower()],L)
    PLAY="ok=>{const L=CH.legal(CG.s),mate=m=>{const n=CH.make(CG.s,m);return CH.inCheck(n)&&!CH.legal(n).length},m=L.find(x=>mate(x)===ok);chPlay(m)}"
    g.evaluate("chPuzzle(0)");g.evaluate(PLAY,False);g.evaluate(PLAY,False);g.evaluate(PLAY,True);L=log('chessP');ck('chess puzzle log',(L['q'],L['f'],L['w'])==(1,0,2),L);g.evaluate("chPuzzle(1)");g.evaluate(PLAY,True);g.evaluate('chUndo()');g.evaluate(PLAY,True);L=log('chessP');ck('counted once',(L['q'],L['f'],L['w'])==(2,1,2),L)
    g.evaluate("chNew(1);CG.s=CH.parse(CH_PUZ[0][0])");g.evaluate(PLAY,True);L=log('chessG');ck('chess game won',(L['q'],L['f'])==(1,1),L)
    g.evaluate("document.querySelector('#app').innerHTML=YDRep.body()");g.wait_for_timeout(2500);h=g.inner_text('#lrnOut');ck('all in the report',all(x in h for x in('Animal groups','Name the part','Look-alikes','Guess the action','Word game','Chess puzzles','Chess games','1 / 1 won','1 / 2 found')),h);ck('report fits',g.evaluate("document.documentElement.scrollWidth")<=384);x=g.evaluate('YDRep.text()');ck('text 28 wide',max(map(len,x.split('\n')))<=28,x);g.screenshot(path=O+'report.png',full_page=True)
    E=[e for e in E if 'hwrFetch' not in e and 'clrFetch' not in e];ck('no page errors',not E,E[:4])
print(sum(r),'/',len(r))
sys.exit(0 if all(r) else 1)
