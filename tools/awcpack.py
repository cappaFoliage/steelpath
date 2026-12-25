# Dźwięk silnika z AWC (GTA V) -> mods/<id>snd.bin. Użycie: python -X utf8 -I tools/awcpack.py tools/awc.py plik.awc dawca_snd.bin wynik.bin obr_max [idle] [poziom wydechu dB]
# Nagranie rozpędzania jest pocięte na cykle silnika. Fragment wokół danych obrotów prostuję do stałej wysokości i zapętlam na pełnych cyklach.
import sys,struct,json,array,math,os,importlib.util as u
sp=u.spec_from_file_location('awc',sys.argv[1]);A=u.module_from_spec(sp);sp.loader.exec_module(A);U=struct.unpack_from
P,DON,OUT=sys.argv[2:5];RED=float(sys.argv[5]);IDL=float(sys.argv[6]) if len(sys.argv)>6 else 900
d,fl,E=A.load(P);N={0x1f7402aa:'ea',0x03ab9171:'xa',0x18648298:'ed',0x0e804842:'xd',0x1d18b9a1:'ei',0x179ddcaa:'xi'}
B={}
for i,c in E:B[i]=c
def pcm(c):
    o,n=c[0x55];a=array.array('h');a.frombytes(d[o:o+n//2*2]);return a
def grains(c):
    if 0x5a not in c:return []
    o,n=c[0x5a];return [U('<If',d,o+12*i) for i in range(n//12)]
S=[];blob=bytearray();EV={};lev={}
def snd(a,hz,ch=1,name=''):
    S.append([len(blob),len(a)//ch,hz,ch]);blob.extend(a.tobytes());return len(S)-1
def rms(a):return math.sqrt(sum(float(x)*x for x in a[::3])/max(1,len(a[::3])))
RP=[1300,1800,2400,3100,3900,4800,5800,6900,8100,9400,10800,12300,13900];K=RED/7000
def loop(c,g0,n):
    # n cykli od g0, każdy przeciągnięty do tej samej długości, plus zakładka
    i=A.info(d,c);x=X[id(c)];G=GR[id(c)];hz=i['hz'];g0=max(0,min(g0,len(G)-n-3));L=[G[k][0] for k in range(g0,g0+n+3)];Pm=(L[n]-L[0])/n;p=int(round(Pm));tot=p*n;fd=p*2;y=[]
    for k in range(n+2):
        a,b=L[k],L[k+1];s=(b-a)/p
        for j in range(p):
            t=a+j*s;q=int(t);f=t-q
            y.append(x[q]*(1-f)+x[q+1]*f if q+1<len(x) else 0.)
    o=y[:tot]
    for j in range(fd):
        w=j/fd;o[j]=y[j]*math.sqrt(w)+y[tot+j]*math.sqrt(1-w)
    return o,hz,hz/p*120
X={};GR={}
for k,n in N.items():
    if k in B:c=B[k];X[id(c)]=pcm(c);g=[z for z in grains(c) if 4<z[1]<400 and z[0]<len(X[id(c)])];GR[id(c)]=sorted(g)
fmax=max(z[1] for k in N if k in B for z in GR[id(B[k])]);sc=RED/(fmax*120);print(os.path.basename(P),'najwyższe obroty nagrania',round(fmax*120),'skala',round(sc,3))
def build(cn,on):
    k=next((k for k,v in N.items() if v==cn),None)
    if k not in B or len(GR[id(B[k])])<30:return []
    c=B[k];G=GR[id(c)];o=[];lo=min(z[1] for z in G);hi=max(z[1] for z in G);T=[]
    f=lo*1.12
    while f<hi*.95:T.append(f);f*=1.26
    T.append(hi*.965)
    if len(T)>1 and T[-1]/T[-2]<1.10:T.pop(-2)
    for f in T:
        j=min(range(len(G)),key=lambda q:abs(G[q][1]-f));n=max(10,min(int(.75*f),44,len(G)-4));y,hz,r=loop(c,j-n//2,n);o.append((r*sc,y,hz))
    o.sort(key=lambda z:z[0]);return o
def idle(cn):
    k=next((k for k,v in N.items() if v==cn),None)
    if k not in B:return None
    c=B[k];G=GR[id(c)];i=A.info(d,c)
    if len(G)<12:return None
    n=len(G)-4;y,hz,r=loop(c,0,min(n,40));return r,y,hz
IT={'engine_int':[],'engine_ext':[]};allp=[]
SR=-.254;SF=.254
def src(y,hz,g):return snd(array.array('h',(max(-32767,min(32767,int(v*g))) for v in y)),hz)
for nm in('ea','xa','ed','xd'):
    b=build(nm,nm[1]=='a')
    if not b:continue
    mx=max(rms(z[1]) for z in b);g=7600/mx;on=nm[1]=='a';eng=nm[0]=='e';R0=[z[0] for z in b];Q=[]
    for j,(r,y,hz) in enumerate(b):
        # najcichsze zakresy lekko podniesione, żeby silnik nie znikał przy niskich obrotach
        gg=g*min(2.2,(mx/max(1,rms(y)))**.35);s=src(y,hz,gg);Q.append((r,s))
    for j,(r,s) in enumerate(Q):
        a=Q[j-1][0] if j else IDL*.6;c=Q[j+1][0] if j+1<len(Q) else RED*1.35;pts=[]
        if j:pts.append([a,0.,SR])
        else:pts.append([IDL*1.05,0.,SR])
        pts.append([max(r,pts[0][0]+60) if j==0 else r,1.,SF])
        if j+1<len(Q):pts.append([c,0.,0.])
        th=[[0.,.0,SR],[.45,1.,0.],[1.,1.,0.]] if on else [[0.,1.,SF],[.45,0.,0.]]
        for ev,v in(('engine_int',0 if eng else -6),('engine_ext',-7 if eng else 0)):
            IT[ev].append({'s':[s],'r':[['rpms',pts[0][0],c]],'v':v+(0 if on else -4.5),'p':0,'l':1,'k':round(r,1),'a':'rpms','c':[['rpms',4,pts],['throttle',4,th]],'b':['m']})
    print(nm,[round(z) for z in R0])
f0=min(min(z['k'] for z in IT[e]) for e in IT)
for nm in('ei','xi'):
    q=idle(nm)
    if not q:continue
    r,y,hz=q;s=src(y,hz,3900/max(1,rms(y)));eng=nm[0]=='e'
    for ev,v in(('engine_int',0 if eng else -6),('engine_ext',-7 if eng else 0)):IT[ev].append({'s':[s],'r':[['rpms',0,max(f0,IDL*1.9)]],'v':v,'p':0,'l':1,'k':IDL,'a':'rpms','c':[['rpms',4,[[IDL*1.05,1.,SF],[max(f0,IDL*1.9),0.,0.]]]],'b':['m']})
    print(nm,round(r))
EV={k:{'i':v,'b':{'m':[0.,[],[]]}} for k,v in IT.items()}
# strzały z wydechu i zawór upustowy z tej samej paczki
PA=[0xb00f5f,0x456569d,0x7cb9d89,0xac7e38f,0xe70aae0,0x15b9b967,0x1d2ac855];PB=[0x2dc3bd9,0x4b66449,0x50c0c5d,0x51fcc9c,0x98fd564,0xb5ada7b,0x1a1537ef,0x1f0f41e5];PC=[0x8d3f9ba,0xe83c51b,0x1706d620,0x1cac216c]
def shot(l,v,g=9000):
    o=[]
    for i in l:
        if i not in B or 0x55 not in B[i]:continue
        a=pcm(B[i]);m=max(map(abs,a)) or 1
        if len(a)<400:continue
        o.append(snd(array.array('h',(int(x*min(4,18000/m)) for x in a)),A.info(d,B[i])['hz']))
    return {'i':[{'s':o,'r':[],'v':v,'p':0,'l':0,'k':0,'a':None,'c':[],'b':['m']}],'b':{'m':[0.,[],[]]}} if o else None
for l in(PA,PB,PC):
    e=shot(l,-3)
    if e:EV['backfire_ext']=e;EV['backfire_int']=json.loads(json.dumps(e));EV['backfire_int']['i'][0]['v']=-10;break
DV=next(k for k in N if 1);import itertools
def jh(s):
    h=0
    for c in s.lower().encode():h=(h+c)&0xffffffff;h=(h+(h<<10))&0xffffffff;h^=h>>6
    h=(h+(h<<3))&0xffffffff;h^=h>>11;return (h+(h<<15))&0x1fffffff
e=shot([jh('dump_valve')],-7)
if e:EV['dump']=e
# opony, skrzynia, wiatr z wcześniejszej paczki
if DON!='-':
    q=open(DON,'rb').read();n,=U('<I',q,4);H=json.loads(q[8:8+n]);o0=8+n;mp={}
    for k,v in H['ev'].items():
        if k in EV or k.startswith('engine') or k=='turbo':continue
        v=json.loads(json.dumps(v))
        for it in v['i']:
            for z,s in enumerate(it['s']):
                if s not in mp:
                    o,c,hz,ch=H['s'][s][:4];mp[s]=snd(array.array('h',q[o0+o:o0+o+c*ch*2]),hz,ch)
                it['s'][z]=mp[s]
        EV[k]=v
for k in EV:EV[k].setdefault('b',{})
while len(blob)%4:blob.append(0)
j=json.dumps({'ev':EV,'s':S},separators=(',',':')).encode();j+=b' '*((-len(j))%4);open(OUT,'wb').write(b'SPS1'+struct.pack('<I',len(j))+j+blob);print({k:len(v['i']) for k,v in EV.items()},os.path.getsize(OUT))
