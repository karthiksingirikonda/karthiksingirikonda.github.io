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
          good=n('stories',True),proverbs=n('proverbs',True),epics=n('epics'),history=n('history'),clash=n('clash'),lessons=sum(len(c['ls']) for c in ed['ch']),tp=len(W['tp']),ep=len(W['ep']),tw=len(W['tw']),words=len(W['tp'])+len(W['ep'])+len(W['tw']),oly=0)
    return out
if __name__=='__main__':
    o=make();json.dump(o,open(R+'learn/counts.json','w'));print(o)
