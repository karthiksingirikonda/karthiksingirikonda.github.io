"""Makes yd/learn/counts.json (the numbers under the icons of the Learn screen). Run before every release: python3 yd-tests/counts.py"""
import json,os,re,glob
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../yd/');J=lambda p:json.load(open(R+p,encoding='utf8'))
def make():
    ix=J('learn/ex/index.json');st=J('learn/st/index.json');W=J('learn/st/words.json');ed=J('edu/index.json');hid=set(st.get('hide') or [])
    ex=[x for x in ix['items'].values() if x['cat']!='safety'];L=[k for k in st['s'] if k not in hid]
    out={}
    for kid in('yuvaan','ditya'):
        vis=lambda x:not(x.get('hide') or (x.get('yo') and kid=='ditya') or kid in (x.get('nf') or []))
        ok=lambda x:kid!='ditya' or bool((x.get('dk') or {}).get('au'))
        n=lambda f,g=False:sum(1 for x in J(f'learn/{f}.json')['items'] if vis(x) and (ok(x) or not g))
        out[kid]=dict(topics=len({x['cat'] for x in ex}),explore=len(ex),story=sum(1 for k in L if not re.match(r'hw\d',st['s'][k]['c'])),htw=sum(1 for k in L if re.match(r'hw\d',st['s'][k]['c'])),
          good=n('stories',True),proverbs=n('proverbs',True),epics=n('epics'),history=n('history'),clash=n('clash'),lessons=sum(len(c['ls']) for c in ed['ch']),tp=len(W['tp']),ep=len(W['ep']),tw=len(W['tw']),adv=len(J('learn/adv/index.json')),words=len(W['tp'])+len(W['ep'])+len(W['tw']),oly=0)
    return out
if __name__=='__main__':
    o=make();json.dump(o,open(R+'learn/counts.json','w'));print(o)

# learn/titles.json – only the names, for the one search (the full files are heavy)
import json as _j,os as _o
_y=_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..','yd','learn')
_t={}
for _s in('stories','epics','history','proverbs','clash'):
    _t[_s]=[{k:v for k,v in(('id',x['id']),('ic',x.get('ic')),('te',x.get('te')),('en',x.get('en')),('grp',x.get('grp')),('hide',1 if x.get('hide') else 0),('nf',x.get('nf')),('yo',x.get('yo')),('a',1 if (x.get('dk') or {}).get('au') else 0)) if v} for x in _j.load(open(f'{_y}/{_s}.json',encoding='utf8'))['items']]
_j.dump(_t,open(_y+'/titles.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))


def ver():
    """ver.js – a fingerprint of every data file, so an unchanged book file is never downloaded twice. Run last, after APPVER is set."""
    import hashlib
    y=_o.path.normpath(_o.path.join(_y,'..'));h={}
    for d in('learn','edu','oly'):
        for r,_,fs in _o.walk(_o.path.join(y,d)):
            for f in fs:
                if f.endswith('.json'):
                    p=_o.path.join(r,f);h[_o.path.relpath(p,y).replace(_o.sep,'/')]=hashlib.sha1(open(p,'rb').read()).hexdigest()[:10]
    av=re.search(r"const APPVER='([^']*)'",open(y+'/index.html',encoding='utf8').read())[1]
    open(y+'/ver.js','w',encoding='utf8').write("""/* Made at every release: the fingerprint of each data file. Same file, same address, so the phone keeps it and does not download it again.
   If a release forgot this file (av differs), everything loads the old way. */
(function(){'use strict';const V="""+_j.dumps({'av':av,'h':dict(sorted(h.items()))},ensure_ascii=False,separators=(',',':'))+""";
const f=window.fetch;window.fetch=function(u,o){try{if(typeof u==='string'&&V.av===APPVER){const m=u.match(/^((?:learn|edu|oly)\\/[^?]+\\.json)(?:\\?|$)/),x=m&&V.h[m[1]];if(x)u=m[1]+'?v=h'+x}}catch(e){}return f.call(this,u,o)};window.YDVER=V})();
""")
if __name__=='__main__': ver()
