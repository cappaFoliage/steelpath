import re,io,collections
s=io.open('game/index.html',encoding='utf-8').read();s=s[s.rindex('<script>',0,s.index('const T=THREE,$=')):]
c=collections.Counter()
for l in s.split('\n'):
    m=re.match(r'(?:async )?function (\w+)',l)
    if m:c[m[1]]+=1;continue
    m=re.match(r'(?:let|const|var) (.*)',l)
    if m:
        d=0;t='';q=None
        for i,ch in enumerate(m[1]):
            if q:
                if ch==q and m[1][i-1]!='\\':q=None
                continue
            if ch in '\'"`':q=ch;continue
            if ch in '([{':d+=1
            elif ch in ')]}':d-=1
            if ch==';' and d==0:break
            if d==0:t+=ch
        for p in t.split(','):
            n=re.match(r'\s*(\w+)\s*(=|$)',p)
            if n:c[n[1]]+=1
print([k for k,v in c.items() if v>1])
