"""The ✦ Ask button must never cover anything a child can tap.

At phone size 390x844, on: home, Explore shelf, an Explore book scene (English + Telugu), a Story time page,
an Olympiad question, a Learn story page and the Guess-the-picture screen, for both kids where the screen exists:
the Ask button's box must not overlap any other visible clickable element - at the top of the page and after
scrolling to the bottom.

Run:  python3 yd-tests/ask_button_test.py
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ydharness import serve, install
from back_voice_test import PRE, UA

SCREENS = [
    ('home', ['-'], ["goHome()"]),
    ('explore_shelf', ['yuvaan', 'ditya'], ["openExplore()"]),
    ('explore_category', ['yuvaan', 'ditya'], ["(async()=>{const ix=await exIndex();openExCat(ix.cats[0].id)})()"]),
    ('explore_book_scene', ['yuvaan', 'ditya'], ["(async()=>{await exPlay(await __exBook(false));exPauseT()})()"]),
    ('story_time_page', ['yuvaan', 'ditya'], ["(async()=>{await stPlay(await __stKey(false));stPause()})()"]),
    ('olympiad_question', ['yuvaan'], ["olyPQ('lr-alpha')"]),
    ('learn_story', ['yuvaan', 'ditya'], ["openLearnItem('epics',0)"]),
    ('guess_picture', ['yuvaan', 'ditya'], ["openGuess(GUESS_GAMES[0].id,0)"]),
    ('education_lesson', ['yuvaan'], ["openEduLesson('c4-ti1')"]),
]

OVERLAP_JS = r"""(()=>{const f=document.getElementById('askFab');if(!f)return {err:'no button'};const cs=getComputedStyle(f);
 if(f.classList.contains('hidden')||cs.display==='none'||cs.visibility==='hidden')return {hidden:true,hits:[]};
 const r=f.getBoundingClientRect();const hits=[];const hd=document.querySelector('header'),hr=hd?hd.getBoundingClientRect():null;const inHd=!!hr&&r.top>=hr.top&&r.bottom<=hr.bottom;
 const vis=e=>{const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)return false;const b=e.getBoundingClientRect();return b.width>0&&b.height>0};
 /* page content scrolled up under the sticky top bar is hidden by the bar itself, not by the button */
 document.querySelectorAll('button,a,input,select,textarea,[onclick],.exOpt,.kt,.card[onclick]').forEach(e=>{if(e===f||f.contains(e)||e.contains(f)||!vis(e))return;if(inHd&&!hd.contains(e))return;
  const b=e.getBoundingClientRect();if(b.right<=r.left||b.left>=r.right||b.bottom<=r.top||b.top>=r.bottom)return;
  const x=Math.max(b.left,r.left),y=Math.max(b.top,r.top),x2=Math.min(b.right,r.right),y2=Math.min(b.bottom,r.bottom);
  if((x2-x)*(y2-y)<1)return;hits.push((e.innerText||e.getAttribute('aria-label')||e.tagName).replace(/\s+/g,' ').slice(0,30))});
 return {hidden:false,box:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],hits}})()"""


def main():
    from playwright.sync_api import sync_playwright
    srv, url = serve()
    rows = []
    shots = os.environ.get('YD_SHOTS')
    with sync_playwright() as p:
        b = p.chromium.launch()
        for name, kids, steps in SCREENS:
            for kid in kids:
                for lang in ['en', 'te']:
                    ctx = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', user_agent=UA, is_mobile=True, has_touch=True)
                    install(ctx)
                    ctx.add_init_script("try{localStorage.setItem('ydLearnLang','%s')}catch(e){}" % lang)
                    pg = ctx.new_page(); errs = []
                    pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
                    pg.goto(url)
                    pg.wait_for_function("typeof openChild==='function' && document.getElementById('app').innerText.length>10", timeout=15000)
                    pg.evaluate(PRE)
                    if kid != '-':
                        pg.evaluate("openChild('%s')" % kid); pg.wait_for_timeout(600)
                    pg.evaluate("LLANG='%s'" % lang)
                    for s in steps:
                        pg.evaluate("(async()=>{try{await Promise.race([Promise.resolve(%s),new Promise(r=>setTimeout(r,6000))])}catch(e){}})()" % s)
                    pg.wait_for_timeout(1800)
                    top = pg.evaluate(OVERLAP_JS)
                    if shots:
                        pg.screenshot(path=os.path.join(shots, '%s_%s_%s.png' % (name, kid, lang)))
                    pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); pg.wait_for_timeout(400)
                    bot = pg.evaluate(OVERLAP_JS)
                    ok = not top.get('err') and not top['hits'] and not bot['hits'] and not errs
                    rows.append((ok, name, kid, lang, top, bot, errs))
                    ctx.close()
        b.close()
    srv.shutdown()
    for ok, name, kid, lang, top, bot, errs in rows:
        print('%s %-20s %-6s %s top=%s bottom=%s %s' % ('PASS' if ok else 'FAIL', name, kid, lang, top, bot['hits'], errs[:1]))
    n = sum(1 for r in rows if r[0])
    print('\nTOTAL %d screens: %d pass, %d fail' % (len(rows), n, len(rows) - n))
    sys.exit(0 if n == len(rows) else 1)


if __name__ == '__main__':
    main()
