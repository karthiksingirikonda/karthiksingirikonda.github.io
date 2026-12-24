"""YD "Back + voice" test.

For every screen that talks, for both kids, in English and Telugu, at phone size 390x844:
  open the flow -> make sure its voice started -> leave with the app Back arrow, with the phone Back
  (browser history back) or by switching to the other child's screen -> check:
    1. the voice is stopped (speech cancelled / clip paused, nothing still playing),
    2. no new speech or clip starts for 5 seconds after leaving,
    3. three taps on the new screen do not move the old flow on (its page counter stays) and do not
       change the new screen,
    4. no page errors.
Voice is recorded by stubs (headless has no sound): speechSynthesis.speak/cancel and Audio play/pause.

Run:  python3 yd-tests/back_voice_test.py            (all flows, 4 workers)
      python3 yd-tests/back_voice_test.py explore     (only flows whose name contains "explore")
"""
import sys, os, json, time
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ydharness import serve, install

UA = 'Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'

# Each flow: (name, kids, steps). A step is JS (awaited) or 'click:<selector>' or 'wait:<ms>'.
# Helper JS available in the page: __pick(...) defined in PRE below.
PRE = r"""
if (window.YDMORAL) window.YDMORAL.length = 0;   // the one good line before a new item has its own test
window.__stKey = async (hw) => { const ix = await stIndex(); return ix.order.concat(Object.keys(ix.s)).find(k => ix.s[k] && !ix.s[k].hide && (hw ? /^hw\d/.test(ix.s[k].c) : !/^hw\d/.test(ix.s[k].c))); };
window.__exBook = async (withCk) => { const ix = await exIndex(); for (const id of ix.order) { const it = ix.items[id]; if (!it || it.cat === 'safety') continue; try { const C = await exCat(it.cat); const b = C.find(x => x.id === id); if (!b) continue; const L = b.lv[exPickLv(b)]; if (!L) continue; if (withCk && !(L.ck && L.ck.length)) continue; return id; } catch (e) {} } };
window.__full = tab => { const o = F10.get(); o.n[tab] = 10; o.t = Date.now(); localStorage.setItem("ydF10_" + CHILD.id, JSON.stringify(o)); };
window.__epic = async (pre) => { const d = await lLoad('epics'); return d.items.findIndex(x => !x.hide && x.id && x.id[0] === pre); };
"""

# Olympiad has no LKG pack yet, so its flows run for Yuvaan only.
FLOWS = [
    ('story_time', ['yuvaan', 'ditya'], ["(async()=>stPlay(await __stKey(false)))()"]),
    ('story_wisdom_item', ['yuvaan', 'ditya'], ["(async()=>{__full('st');F10.st(await __stKey(false))})()"]),
    ('how_things_work', ['yuvaan', 'ditya'], ["(async()=>stPlay(await __stKey(true)))()"]),
    ('good_stories', ['ditya'], ["openLearnItem('stories',3)"]),
    ('good_stories', ['yuvaan'], ["openLearnItem('stories',3)", 'wait:1200', 'click:#lpBtn']),
    ('ramayana', ['yuvaan', 'ditya'], ["(async()=>openLearnItem('epics',await __epic('c')))()", 'wait:1500', 'click:#lpBtn']),
    ('mahabharata', ['yuvaan', 'ditya'], ["(async()=>openLearnItem('epics',await __epic('m')))()", 'wait:1500', 'click:#lpBtn']),
    ('indian_history', ['yuvaan', 'ditya'], ["openLearnItem('history',0)", 'wait:1200', 'click:#lpBtn']),
    ('telugu_proverbs', ['yuvaan'], ["openLearnItem('proverbs',0)", 'wait:1500', 'click:#lpBtn']),
    ('words_proverb', ['yuvaan', 'ditya'], ["openWords('tp',0)"]),
    ('words_twister', ['yuvaan', 'ditya'], ["openWords('tw',0)", 'wait:1200', "click:#app button.primary"]),
    ('explore_book', ['yuvaan', 'ditya'], ["(async()=>exPlay(await __exBook(false)))()"]),
    ('explore_check', ['yuvaan', 'ditya'], ["(async()=>{await exPlay(await __exBook(true));const V=EXV;const ck=V.L.ck[0];V.i=ck.after;Voice.stop();V.tok=0;exCheck(ck,ck.after)})()"]),
    ('explore_quiz', ['yuvaan', 'ditya'], ["(async()=>{await exPlay(await __exBook(false));EXV.tok=0;Voice.stop();exQuiz(0)})()"]),
    ('explore_wisdom_key', ['yuvaan', 'ditya'], ["(async()=>{const id=await __exBook(false);__full('ex_'+(await exIndex()).items[id].cat);exOpen(id)})()"]),
    ('education_lesson', ['yuvaan'], ["openEduLesson('c4-ti1')", 'wait:1500', "click:#app button[onclick='eduSay()']"]),
    ('education_lesson', ['ditya'], ["(async()=>{await openEdu('lkg');const b=document.querySelector('#app [onclick^=\"openEduSubj\"]');b&&b.click()})()", 'wait:1200',
                                    "document.querySelector('#app [onclick^=\"openEduLesson\"]').click()", 'wait:1500', "click:#app button[onclick='eduSay()']"]),
    ('big_ideas_lesson', ['yuvaan'], ["openEduLesson('c4-bi-dim')", 'wait:1500', "click:#eduBoard", 'wait:300', "click:#app button[onclick='eduSay()']"]),
    ('big_ideas_lesson', ['ditya'], ["openEduLesson('lkg-bi-dot')", 'wait:1500', "click:#eduBoard", 'wait:300', "click:#app button[onclick='eduSay()']"]),
    ('olympiad_learn', ['yuvaan'], ["olyTopic('lr-alpha')", 'wait:1500', "click:#app button[onclick='olyTSay()']"]),
    ('olympiad_practice', ['yuvaan'], ["olyPQ('lr-alpha')", 'wait:1500', "(()=>{const b=document.querySelector('#app [onclick*=\"olySay\"],#app [onclick*=\"Say(\"]');if(b)b.click();else olySay(OLQ.q.q[0],'en')})()"]),
    ('olympiad_exam', ['yuvaan'], ["olyExamGo()", 'wait:1500', "olySay('Question one. Read it carefully and pick the answer.','en')"]),
    ('olympiad_mistakes', ['yuvaan'], ["olyMistakes()", 'wait:1200', "olySay('Here are the questions to fix. Let us look at each one slowly.','en')"]),
    ('guess_picture', ['yuvaan', 'ditya'], ["openGuess(GUESS_GAMES[0].id,0)", 'wait:800', "guessShow()", 'wait:300', "guessSay()"]),
    ('home_made', ['yuvaan', 'ditya'], ["openHomeMade()", 'wait:800', "(()=>{const b=document.querySelector('#app [onclick^=\"openHomeMadeItem\"]');b.click()})()", 'wait:1000',
                                       "click:#app button.ghost[onclick*='sayFree']"]),
    ('coding_level', ['yuvaan'], ["cdOpen({c:'maze',i:0})", 'wait:1500', "click:#app button[onclick*='sayFree']"]),
]

# Where app Back / phone Back must land for each flow (screen name saved in ydNav.v)
BACK_TO = {'story_time': 'st', 'story_wisdom_item': 'st', 'how_things_work': 'htwL', 'good_stories': 'learnSec', 'ramayana': 'learnSec',
           'mahabharata': 'learnSec', 'indian_history': 'learnSec', 'telugu_proverbs': 'learnSec', 'words_proverb': 'htw', 'words_twister': 'htw',
           'explore_book': 'exCat', 'explore_check': 'exCat', 'explore_quiz': 'exCat', 'explore_wisdom_key': 'exCat', 'education_lesson': 'eduS', 'big_ideas_lesson': 'eduS',
           'olympiad_learn': 'olyL', 'olympiad_practice': 'olyP', 'olympiad_exam': 'oly', 'olympiad_mistakes': 'oly', 'guess_picture': 'guess',
           'home_made': 'hm', 'coding_level': 'codeC'}

LEAVES = ['app', 'phone', 'switch']   # switch = open the other child's screen without Back
LANGS = ['en', 'te']

# old-flow state that taps must not change
STATE_JS = r"""(()=>{const g=s=>{try{return eval(s)}catch(e){return 'x'}};return JSON.stringify({
 st:g("STV&&[STV.i,STV.k]"), stp:g("STP&&STP.it&&STP.it.id"), ex:g("EXV&&[EXV.i,EXV.qj,EXV.ended]"), lp:g("LPLAY"),
 edu:g("typeof EDV!=='undefined'&&EDV&&EDV.i"), oly:g("typeof OLQ!=='undefined'&&OLQ&&OLQ.n"),
 nav:(JSON.parse(localStorage.getItem('ydNav')||'{}')||{}).v, app:document.getElementById('app').innerText.length})})()"""


def run_case(args):
    flow_i, kid, lang, leave = args
    name, kids, steps = FLOWS[flow_i]
    from playwright.sync_api import sync_playwright
    srv, url = serve()
    res = {'flow': name, 'kid': kid, 'lang': lang, 'leave': leave, 'ok': False, 'why': ''}
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', user_agent=UA, is_mobile=True, has_touch=True)
            install(ctx)
            ctx.add_init_script("try{localStorage.setItem('ydLearnLang','%s')}catch(e){}" % lang)
            pg = ctx.new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            pg.goto(url)
            pg.wait_for_function("typeof openChild==='function' && document.getElementById('app').innerText.length>10", timeout=15000)
            pg.evaluate(PRE)
            pg.evaluate("openChild('%s')" % kid)
            pg.wait_for_timeout(700)
            pg.evaluate("LLANG='%s'" % lang)
            t_open = pg.evaluate("performance.now()")
            for s in steps:
                if s.startswith('wait:'):
                    pg.wait_for_timeout(int(s[5:]))
                elif s.startswith('click:'):
                    pg.locator(s[6:]).first.click(timeout=5000)
                else:
                    pg.evaluate("(async()=>{try{await Promise.race([Promise.resolve(%s),new Promise(r=>setTimeout(r,6000))])}catch(e){window.__stepErr=String(e)}})()" % s)
            # wait for the voice to start
            started = False
            for _ in range(40):
                if pg.evaluate("__V.some(x=>x.t>%f&&(x.k==='speak'||x.k==='play'))" % t_open):
                    started = True; break
                pg.wait_for_timeout(200)
            if not started:
                res['why'] = 'voice never started (setup) ' + str(pg.evaluate("window.__stepErr||''")) + ' nav=' + str(pg.evaluate("localStorage.getItem('ydNav')"))
                res['skip'] = True
                b.close(); return res
            pg.wait_for_timeout(700)   # mid-sentence
            nav_before = pg.evaluate("localStorage.getItem('ydNav')")
            t_leave = pg.evaluate("performance.now()")
            if leave == 'app':
                pg.locator('#backBtn').click(timeout=5000)
            elif leave == 'phone':
                pg.go_back()
            else:
                pg.evaluate("openChild('%s')" % ('ditya' if kid == 'yuvaan' else 'yuvaan'))
            pg.wait_for_timeout(700)
            busy = pg.evaluate("__voiceBusy()")
            nav_after = pg.evaluate("localStorage.getItem('ydNav')")
            st1 = pg.evaluate(STATE_JS)
            # taps on the new screen (neutral spots: title + empty space at the very bottom)
            for _ in range(3):
                pg.mouse.click(200, 26)
                pg.wait_for_timeout(150)
                pg.evaluate("(()=>{const a=document.getElementById('app');['pointerdown','pointerup','click'].forEach(k=>a.dispatchEvent(new MouseEvent(k,{bubbles:true})));document.body.dispatchEvent(new MouseEvent('click',{bubbles:true}))})()")
                pg.wait_for_timeout(250)
            rest = 5000 - 700 - 3 * 400
            pg.wait_for_timeout(max(rest, 0) + 300)
            st2 = pg.evaluate(STATE_JS)
            late = pg.evaluate("__V.filter(x=>x.t>%f&&(x.k==='speak'||x.k==='play')).map(x=>x.k+':'+x.x.slice(0,40)+' @'+x.nav)" % (t_leave + 400))
            busy_end = pg.evaluate("__voiceBusy()")
            problems = []
            va = json.loads(nav_after or '{}').get('v')
            if nav_after == nav_before and leave != 'switch':
                problems.append('did not leave (%s)' % nav_after)
            elif leave != 'switch' and BACK_TO.get(name) and va != BACK_TO[name]:
                problems.append('Back went to %s, expected %s' % (va, BACK_TO[name]))
            elif leave == 'switch' and va != 'child':
                problems.append('switch went to %s' % va)
            if pg.evaluate("document.getElementById('app').innerText.trim().length") < 5:
                problems.append('new screen is empty')
            if busy:
                problems.append('voice still playing after leaving')
            if late:
                problems.append('spoke after leaving: %s' % late[:3])
            if busy_end:
                problems.append('voice playing at the end')
            if st1 != st2:
                problems.append('taps changed state %s -> %s' % (st1, st2))
            if errs:
                problems.append('page errors: %s' % errs[:2])
            res['ok'] = not problems
            res['why'] = '; '.join(problems)
            res['nav'] = '%s->%s' % (json.loads(nav_before or '{}').get('v'), json.loads(nav_after or '{}').get('v'))
            b.close()
    except Exception as e:
        res['why'] = 'test error: %s' % str(e)[:300]
    finally:
        srv.shutdown()
    return res


def main():
    filt = sys.argv[1] if len(sys.argv) > 1 else ''
    cases = []
    for i, (name, kids, steps) in enumerate(FLOWS):
        if filt and filt not in name:
            continue
        for kid in kids:
            for lang in LANGS:
                for lv in LEAVES:
                    cases.append((i, kid, lang, lv))
    t0 = time.time()
    with Pool(int(os.environ.get('YD_WORKERS', '4'))) as pool:
        results = pool.map(run_case, cases, chunksize=1)
    npass = sum(1 for r in results if r['ok'])
    nskip = sum(1 for r in results if r.get('skip'))
    nfail = len(results) - npass - nskip
    for r in results:
        tag = 'PASS' if r['ok'] else ('SKIP' if r.get('skip') else 'FAIL')
        print('%s %-20s %-6s %s %-5s %s %s' % (tag, r['flow'], r['kid'], r['lang'], r['leave'], r.get('nav', ''), r['why']))
    print('\nTOTAL %d cases: %d pass, %d fail, %d could not start (%.0fs)' % (len(results), npass, nfail, nskip, time.time() - t0))
    sys.exit(1 if (nfail or nskip) else 0)


if __name__ == '__main__':
    main()
