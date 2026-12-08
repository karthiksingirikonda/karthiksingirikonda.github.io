"""Shared helpers for YD browser tests (local server + mocked back office + voice recorder).

Usage: from ydharness import Harness
Run from anywhere; serves the repo root on a free local port.
"""
import json, os, socket, threading, functools, http.server, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Records every speak / cancel / play / pause instead of real sound (headless has no audio).
VOICE_STUB = r"""
(() => {
  const LOG = window.__V = [];
  const now = () => performance.now();
  const rec = (k, x) => LOG.push({k, t: now(), x: String(x || '').slice(0, 80), nav: (() => { try { return (JSON.parse(localStorage.getItem('ydNav') || 'null') || {}).v || '' } catch (e) { return '' } })()});
  window.__rec = rec;
  // ---- speechSynthesis ----
  let cur = null, queue = [], timer = null;
  const voices = [['en-IN','English India'],['te-IN','Telugu India'],['hi-IN','Hindi India'],['en-US','English US']].map(([lang,name]) => ({lang, name, localService: true, default: lang==='en-IN', voiceURI: name}));
  function next() {
    if (cur || !queue.length) return;
    cur = queue.shift();
    const u = cur;
    setTimeout(() => { if (cur === u) { try { u.onstart && u.onstart({}) } catch (e) {} } }, 5);
    const ms = Math.max(400, Math.min(2500, String(u.text || '').length * 25));
    timer = setTimeout(() => { if (cur !== u) return; cur = null; try { u.onend && u.onend({}) } catch (e) {} next(); }, ms);
  }
  const SS = {
    speak(u) { rec('speak', u && u.text); queue.push(u); next(); },
    cancel() { rec('cancel'); const all = (cur ? [cur] : []).concat(queue); cur = null; queue = []; clearTimeout(timer); all.forEach((u, i) => setTimeout(() => { try { u.onerror && u.onerror({error: i ? 'canceled' : 'interrupted'}) } catch (e) {} }, 1)); },
    pause() { rec('spause'); }, resume() {},
    getVoices() { return voices; },
    get speaking() { return !!cur; }, get pending() { return queue.length > 0; }, get paused() { return false; },
    addEventListener() {}, removeEventListener() {}, onvoiceschanged: null
  };
  Object.defineProperty(window, 'speechSynthesis', {value: SS, configurable: true, writable: true});
  window.SpeechSynthesisUtterance = function (t) { this.text = t; this.lang = ''; this.voice = null; this.rate = 1; this.pitch = 1; this.volume = 1; };
  // ---- Audio clips ----
  const LIVE = window.__AUD = new Set();
  class FakeAudio {
    constructor(src) { this.src = src || ''; this.paused = true; this.ended = false; this.currentTime = 0; this.duration = 2; this.loop = false; this.playbackRate = 1; this.volume = 1; this._t = null; this._l = {}; }
    addEventListener(k, f) { (this._l[k] = this._l[k] || []).push(f); }
    removeEventListener(k, f) { this._l[k] = (this._l[k] || []).filter(x => x !== f); }
    _fire(k) { try { this['on' + k] && this['on' + k]({}) } catch (e) {} (this._l[k] || []).forEach(f => { try { f({}) } catch (e) {} }); }
    play() { rec('play', this.src); this.paused = false; this.ended = false; LIVE.add(this); clearTimeout(this._t);
      this._t = setTimeout(() => { if (this.paused) return; this.paused = true; this.ended = true; LIVE.delete(this); this._fire('ended'); }, 1500);
      return Promise.resolve(); }
    pause() { if (!this.paused) rec('pause', this.src); const was = !this.paused; this.paused = true; clearTimeout(this._t); LIVE.delete(this); if (was) this._fire('pause'); }
    load() {} canPlayType() { return 'maybe'; }
  }
  window.Audio = FakeAudio;
  // short UI click sounds of the block editor (coding/media/...) are not voice
  window.__voiceBusy = () => !!cur || queue.length > 0 || [...LIVE].some(a => !/\/media\//.test(a.src));
})();
"""


def _free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); p = s.getsockname()[1]; s.close(); return p


class _Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    port = _free_port()
    h = functools.partial(_Quiet, directory=ROOT)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d/yd/' % port


KIDS = [
    {'id': 'yuvaan', 'name': 'Yuvaan', 'helperName': 'Buddy', 'introDone': True, 'grade': 'Class 4', 'class': 4, 'cls': 'C4', 'photoUrl': ''},
    {'id': 'ditya', 'name': 'Ditya', 'helperName': 'Chocolatey', 'introDone': True, 'grade': 'LKG', 'class': 0, 'cls': 'K', 'photoUrl': ''},
]


def backoffice(name, args):
    if name == 'getBoot':
        return {'appName': 'YD Technologies', 'today': 'Tue 8/12', 'children': KIDS, 'morningEnd': '07:50'}
    if name == 'getToday':
        return {'slots': [], 'starsApproved': 3, 'starsWaiting': 0}
    if name in ('getHomework', 'getVideos', 'getRoutine'):
        return []
    if name == 'getStars':
        return {'today': [], 'total': 0}
    if name == 'getBundle':
        return {}
    if name == 'voiceReady':
        return {'gemini': False}
    if name == 'gameLoad':
        return None
    if name in ('kidThread', 'kidPulse'):
        return []
    return {}


def install(ctx):
    ctx.add_init_script(VOICE_STUB)
    ctx.add_init_script("try{localStorage.setItem('ydFam','testtoken')}catch(e){}")

    def route(r):
        try:
            body = json.loads(r.request.post_data or '{}')
        except Exception:
            body = {}
        name = body.get('name') or body.get('fn')
        r.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'data': backoffice(name, body.get('args') or [])}))
    ctx.route('**/script.google.com/**', route)
    # nothing else leaves the machine
    ctx.route(lambda u: not u.startswith('http://127.0.0.1') and 'script.google.com' not in u, lambda r: r.abort())
