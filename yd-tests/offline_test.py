"""Offline check: after one online visit, the app files (incl. guess.js) are in the offline store and
Guess the picture opens with the network switched off.

Run:  python3 yd-tests/offline_test.py
"""
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ydharness import serve, install, ROOT
from back_voice_test import UA


def main():
    from playwright.sync_api import sync_playwright
    srv, url = serve()
    sw = open(os.path.join(ROOT, 'yd', 'sw.js'), encoding='utf-8').read()
    want = re.findall(r"'([^']+\.js)'", sw)
    ok = True
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, user_agent=UA)   # service worker allowed
        install(ctx)
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
        pg.goto(url)
        pg.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.controller", timeout=20000)
        keys = pg.evaluate("(async()=>{const ks=await caches.keys();const c=await caches.open(ks.find(k=>/^yd-v/.test(k)));return (await c.keys()).map(r=>new URL(r.url).pathname+new URL(r.url).search)})()")
        missing = [f for f in want if not any(k.endswith('/yd/' + f) for k in keys)]
        print('offline store has %d files; missing from it: %s' % (len(keys), missing or 'none'))
        if 'guess.js' not in want:
            print('FAIL guess.js is not in the sw.js list'); ok = False
        if missing:
            ok = False
        # go offline straight after the first visit and reload: Guess the picture must still open
        ctx.set_offline(True)
        pg.reload(); pg.wait_for_timeout(2500)
        has = pg.evaluate("typeof openGuess==='function'")
        if has:
            pg.evaluate("openChild('yuvaan')"); pg.wait_for_timeout(800)
            pg.evaluate("openGuess()"); pg.wait_for_timeout(1200)
            txt = pg.evaluate("document.getElementById('app').innerText")
            has = 'Guess the picture' in txt or 'బొమ్మ' in txt
        print('%s Guess the picture opens offline' % ('PASS' if has else 'FAIL'))
        ok = ok and has
        b.close()
    srv.shutdown()
    print('\nRESULT', 'PASS' if ok else 'FAIL')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
