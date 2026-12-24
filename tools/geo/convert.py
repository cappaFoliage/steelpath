# Dane mapy (OpenStreetMap, modele wysokości, ortofoto) -> tools/geo/<nazwa>.json + kolor podłoża
# użycie: python -I convert.py dob|hoch <katalog danych> <katalog wyniku>
import json,math,struct,array,sys,os,base64,time,random
from bisect import bisect
who,D,OUT=sys.argv[1:4];T0=time.time();say=lambda *a:print(f'{time.time()-T0:5.1f}s',*a,flush=True)
HO=who=='hoch';BX=who=='dobx';WS=3960 if HO else 6075 if BX else 2700;HW=WS/2;HZ=2025 if BX else HW;LZ=HZ-12;OX,OZ=(-675,337.5) if BX else (0,0)   # BX: większy Dobrodzień, dokładany do dob0.json
random.seed(7)
if HO:
    E0,N0=2664556,1224989
    def loc(lat,lon):
        p=(lat*3600-169028.66)/1e4;l=(lon*3600-26782.5)/1e4
        e=2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3;n=1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
        return e-E0,-(n-N0)
else:
    def pl92(lat,lon):
        a=6378137.0;f=1/298.257222101;e2=f*(2-f);ep=e2/(1-e2);p=math.radians(lat);l=math.radians(lon-19)
        N=a/math.sqrt(1-e2*math.sin(p)**2);t=math.tan(p)**2;c=ep*math.cos(p)**2;A=l*math.cos(p)
        M=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p));k=.9993
        return k*(M+N*math.tan(p)*(A*A/2+(5-t+9*c+4*c*c)*A**4/24))-5300000,k*N*(A+(1-t+c)*A**3/6)+500000
    X0,Y0=pl92(50.7266,18.4463)
    def loc(lat,lon):
        n,e=pl92(lat,lon);return e-Y0-OX,-(n-X0)-OZ
# ---- rastry: wartość w punkcie (x wschód, z południe)
class Ras:
    def __init__(s,cell):s.cell=cell;s.n=int(WS/cell);s.a=array.array('f',bytes(4*s.n*s.n))
    def __call__(s,x,z):
        u=(x+HW)/s.cell-.5;v=(z+HW)/s.cell-.5;n=s.n-1;u=min(max(u,0),n-1e-4);v=min(max(v,0),n-1e-4);i=int(u);j=int(v);u-=i;v-=j;k=j*s.n+i;a=s.a
        return (a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+s.n]*(1-u)+a[k+s.n+1]*u)*v
def load(kind):
    cell=2 if HO else (4 if kind=='t' else 1);R=Ras(cell);n=R.n
    if HO:
        for f in os.listdir(D+'/h'):
            k,e,nn=f[:-4].split('_')
            if k!=kind:continue
            b=open(f'{D}/h/{f}','rb').read();W,H=struct.unpack('<II',b[:8]);v=array.array('f',b[8:]);x0=int(e)*1000-E0+HW;z0=-(int(nn)*1000+1000-N0)+HW
            for r in range(H):
                j=int((z0+r*2+1)/2)
                if 0<=j<n:
                    i0=int(math.floor(x0/2+.001));a=max(0,-i0);q=min(W,n-i0)
                    if q>a:R.a[j*n+i0+a:j*n+i0+q]=v[r*W+a:r*W+q]
    else:
        for I in range(4):
            for J in range(4):
                L=open(f'{D}/h/{kind}{I}{J}.asc',encoding='latin1').read().split('\n');k=next(i for i,l in enumerate(L) if l.startswith('ncols'));hd={}
                while L[k][:1].isalpha() or L[k][:1]=='N':
                    q=L[k].split();hd[q[0].lower()]=float(q[1]);k+=1
                nc,nr,cs=int(hd['ncols']),int(hd['nrows']),hd.get('cellsize',hd.get('dx',1));V=array.array('f',map(float,' '.join(L[k:]).split('--')[0].split()))
                m=int(675/cell+.01)
                if I==J==0:say(kind,nc,nr,cs,len(V),V[0],V[len(V)//2])
                for jj in range(int((3-I)*675/cell+.5),min(n,int((4-I)*675/cell+.5)+1)):
                    zz=(jj+.5)*cell-(3-I)*675;r=min(nr-1,max(0,int(zz/cs)))
                    for ii in range(int(J*675/cell+.5),min(n,int((J+1)*675/cell+.5)+1)):
                        c=min(nc-1,max(0,int(((ii+.5)*cell-J*675)/cs)));R.a[jj*n+ii]=V[r*nc+c]
    bad=0
    for i,v in enumerate(R.a):
        if not 50<v<3000:R.a[i]=R.a[i-1];bad+=1
    say(kind,'min/max',min(R.a),max(R.a),'bad',bad);return R
def dec(b,g,m):   # siatka wysokości zapisana w json
    b=base64.b64decode(b);o=0;q=[0]*(g*m)
    for j in range(m):
        for i in range(g):
            k=j*g+i;e=q[k-1]+q[k-g]-q[k-g-1] if i and j else q[k-1] if i else q[k-g] if j else 0;d=b[o]-256 if b[o]>127 else b[o];o+=1
            if d==-128:d=struct.unpack_from('<h',b,o)[0];o+=2
            q[k]=e+d
    return [v/50 for v in q]
if BX:
    OLD=json.load(open(OUT+'/dob0.json',encoding='utf-8'));OH=dec(OLD['h'],449,449);GC=675/112
    class Node:   # węzły siatki gry
        a=array.array('f')
        def __call__(s,x,z):
            u=min(max((x+HW)/GC,0),1007.999);v=min(max((z+HZ)/GC,0),671.999);i=int(u);j=int(v);u-=i;v-=j;k=j*1009+i;a=s.a
            return (a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+1009]*(1-u)+a[k+1010]*u)*v
    DT=Node();DT.a.frombytes(open(D+'/dtm.bin','rb').read())
    for j in range(1,448):
        for i in range(1,448):DT.a[(j+56)*1009+i+392]=OH[j*449+i]+228
    for k in range(len(DT.a)):
        if DT.a[k]!=DT.a[k]:
            q=[DT.a[k+d] for d in(1,2,3,-1,-2,-3,1009,-1009,2018,-2018) if 0<=k+d<len(DT.a) and DT.a[k+d]==DT.a[k+d]];DT.a[k]=sum(q)/len(q) if q else DT.a[k-1]
    say('dtm',min(DT.a),max(DT.a))
    class Surf:   # model pokrycia 1 m, 0 = brak pomiaru
        a=array.array('f',bytes(4*6075*4050))
        def __call__(s,x,z):
            i=min(6074,max(0,int(x+HW)));j=min(4049,max(0,int(z+HZ)));return s.a[j*6075+i]
    DS=Surf()
    def asc(f,x0,x1,z0,z1):   # prostokąt w układzie starej mapy
        L=open(f,encoding='latin1').read().split('\n');k=next(i for i,l in enumerate(L) if l.startswith('ncols'));hd={}
        while L[k][:1].isalpha() or L[k][:1]=='N':
            q=L[k].split();hd[q[0].lower()]=float(q[1]);k+=1
        nc,nr=int(hd['ncols']),int(hd['nrows']);V=array.array('f',map(float,' '.join(L[k:]).split('--')[0].split()));a=int(x0-OX+HW);b=int(x1-OX+HW);c=int(z0-OZ+HZ);d=int(z1-OZ+HZ)
        for j in range(max(0,c),min(4050,d+1)):
            r_=min(nr-1,max(0,int((j+.5+OZ-HZ-z0)/(z1-z0)*nr)))*nc
            for i in range(max(0,a),min(6075,b+1)):
                v=V[r_+min(nc-1,max(0,int((i+.5+OX-HW-x0)/(x1-x0)*nc)))]
                if 50<v<3000:DS.a[j*6075+i]=v
    for I in range(4):
        for J in range(4):asc(f'{D}/../dob/h/s{I}{J}.asc',J*675-1350,J*675-675,1350-675*I-675,1350-675*I)
    HAVE=0
    for l in open(D+'/list.txt'):
        q=l.split();f=f'{D}/h/s{q[1]}.asc'
        if q[0]=='s' and os.path.exists(f) and os.path.getsize(f)>1e5:
            a,b,c,d=map(float,q[2:6]);asc(f,c-460931,d-460931,317882-b,317882-a);HAVE+=1
    say('dsm',HAVE);chm0=lambda x,z:(v-DT(x,z) if (v:=DS(x,z)) else 0)
else:DT=load('t');DS=load('s')
chm=chm0 if BX else lambda x,z:DS(x,z)-DT(x,z)
# ---- zdjęcie, 1 m na piksel
PN=WS;PH=bytearray(PN*int(2*HZ)*3)
if BX:
    b=open(D+'/all.bmp','rb').read();o=struct.unpack('<I',b[10:14])[0];w,h=struct.unpack('<ii',b[18:26]);st=(w*3+3)&~3;assert w==6075 and abs(h)==4050
    for r in range(4050):
        y=r if h<0 else 4049-r;PH[y*w*3:(y+1)*w*3]=b[o+r*st:o+r*st+w*3]
for I in () if BX else (0,1):
    for J in 0,1:
        b=open(f'{D}/o{I}{J}.bmp','rb').read();o=struct.unpack('<I',b[10:14])[0];w,h=struct.unpack('<ii',b[18:26]);st=(w*3+3)&~3
        for r in range(abs(h)):
            y=r if h<0 else h-1-r;t=((1-I)*w+y)*PN+J*w;PH[t*3:(t+w)*3]=b[o+r*st:o+r*st+w*3]
def rgb(x,z):
    i=min(PN-1,max(0,int(x+HW)));j=min(int(2*HZ)-1,max(0,int(z+HZ)));k=(j*PN+i)*3;return PH[k+2],PH[k+1],PH[k]
say('photo')
# ---- OSM
EL=json.load(open(D+'/osm.json',encoding='utf-8'))['elements'];way={};LIM=HW-12
def pts(g):return [loc(p['lat'],p['lon']) for p in g if p]
def area(p):return sum(p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1] for i in range(len(p)))/2
def inside(p,x,z):
    r=False;a,b=p[-1]
    for c,d in p:
        if (d>z)!=(b>z) and x<(a-c)*(z-d)/(b-d)+c:r=not r
        a,b=c,d
    return r
def rings(e):
    if e['type']=='way':return [pts(e['geometry'])] if e.get('geometry') else []
    S=[pts(m['geometry']) for m in e['members'] if m.get('role')!='inner' and m.get('geometry')];o=[]
    while S:
        c=S.pop()
        while math.dist(c[0],c[-1])>.5:
            k=next((i for i,q in enumerate(S) if math.dist(q[0],c[-1])<.5 or math.dist(q[-1],c[-1])<.5),None)
            if k is None:break
            q=S.pop(k);c+=(q if math.dist(q[0],c[-1])<.5 else q[::-1])[1:]
        o.append(c)
    return o
def clip(p,L=None):
    L0=L or HW
    for ax,s in ((0,1),(0,-1),(1,1),(1,-1)):
        L=L0-ax*(HW-HZ)
        o=[]
        for i in range(len(p)):
            a,b=p[i-1],p[i];u,v=a[ax]*s<=L,b[ax]*s<=L
            if u!=v:
                t=(L*s-a[ax])/(b[ax]-a[ax]);o.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))
            if v:o.append(b)
        p=o
        if not p:return p
    return p
def simp(p,e):
    if len(p)<3:return p
    a,b=p[0],p[-1];L=math.dist(a,b);m=0;k=0
    for i in range(1,len(p)-1):
        d=abs((b[0]-a[0])*(a[1]-p[i][1])-(a[0]-p[i][0])*(b[1]-a[1]))/L if L>.01 else math.dist(a,p[i])
        if d>m:m=d;k=i
    return simp(p[:k+1],e)[:-1]+simp(p[k:],e) if m>e else [a,b]
def ring(p,e=.3):
    if math.dist(p[0],p[-1])<.05:p=p[:-1]
    if len(p)<4:return p
    k=max(range(len(p)),key=lambda i:math.dist(p[0],p[i]));return simp(p[:k+1],e)[:-1]+simp(p[k:]+[p[0]],e)[:-1]
# ---- drogi
CL={'motorway':(5,2),'trunk':(4.6,2),'primary':(4.2,2),'secondary':(3.9,2),'tertiary':(3.5,2),'unclassified':(3,2),'residential':(3,1),'living_street':(2.8,1),'pedestrian':(3,5),'service':(2.2,3),'track':(1.7,4),'footway':(.9,5),'path':(.7,6),'cycleway':(1.2,5),'primary_link':(3,2),'secondary_link':(3,2),'tertiary_link':(3,2),'steps':(.8,5)}
WST={};raw=[];rail=[];BR=[];SWK=[];TAG=[]
# prawdziwe szerokości jezdni: Polska z BDOT10k (atrybut szerNawierzchni), Szwajcaria z klas swissTLM3D
RWID={int(k):v for k,v in json.load(open(D+('/../dob' if BX else '')+'/width.json')).items()} if not HO else {}
class Seg:   # odcinki w siatce 40 m
    def __init__(s):s.m={}
    def add(s,a,b,v):
        L=math.dist(a,b)
        if L<.05:return
        q=(a,b,L,v)
        for k in {(int((a[0]+(b[0]-a[0])*i/8)//40),int((a[1]+(b[1]-a[1])*i/8)//40)) for i in range(9)}:s.m.setdefault(k,[]).append(q)
    def near(s,x,z,R):
        i=int(x//40);j=int(z//40);o={}
        for I in(-1,0,1):
            for J in(-1,0,1):
                for q in s.m.get((i+I,j+J),()):
                    a,b,L,v=q;ux,uz=(b[0]-a[0])/L,(b[1]-a[1])/L;t=(x-a[0])*ux+(z-a[1])*uz
                    if -1<t<L+1:
                        d=(x-a[0])*-uz+(z-a[1])*ux
                        if abs(d)<R:o[id(q)]=(abs(d),d,ux,uz,v)
        return sorted(o.values(),key=lambda q:q[0])
TLM=Seg()
if HO:
    for o,G_ in json.load(open(D+'/tlm.json')):
        if o in(8,20,9,10,11):
            for l in G_:
                q=[(c[0]-E0,-(c[1]-N0)) for c in l]
                for a,b in zip(q,q[1:]):TLM.add(a,b,{8:11,20:9.2,9:7.2,10:5.2,11:3.5}[o])
def real(i,p,h):
    if not HO:return RWID.get(i) or {'tertiary':6.6,'secondary':7,'residential':5.3,'unclassified':5}.get(h,0)
    v=[]
    for a,b in zip(p,p[1:]):
        L=math.dist(a,b)
        for t in(.2,.5,.8):
            for d,_,ux,uz,w in TLM.near(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,5):
                if abs(ux*(b[0]-a[0])+uz*(b[1]-a[1]))>.85*L:v+=[w]*max(1,int(L/8));break
    return sorted(v)[len(v)//2] if v else 0
for e in EL:
    t=e.get('tags',{});
    if e['type']!='way' or not e.get('geometry'):continue
    if t.get('railway') in('rail',):rail.append(pts(e['geometry']));continue
    h=t.get('highway')
    if h not in CL or t.get('area')=='yes' or t.get('tunnel') in('yes','building_passage','culvert') or str(t.get('layer','0')).startswith('-'):continue
    w,k=CL[h];one=t.get('oneway')=='yes' or t.get('junction')=='roundabout'
    if one and w>2.5:w=2.6 if t.get('lanes')!='2' else 3.4
    if t.get('lanes')=='3':w+=1.4
    if h=='service' and t.get('service')=='parking_aisle':w=2.6
    if h=='track' and t.get('surface')=='asphalt':k=3
    if h=='track' and t.get('surface') in('grass','ground','dirt'):k=6
    if h in('footway','path') and t.get('surface') in('ground','dirt','grass','unpaved'):k=6
    p=pts(e['geometry'])
    if HO and t.get('footway')=='sidewalk':SWK.append(p);continue
    if k<5:
        rw=real(e['id'],p,h);w0=w
        if k<3:w=round(max(w,rw/2)+.25,2);TAG.append((p,{q:v for q,v in t.items() if q.startswith('sidewalk')}))
        else:w=round(max(w,min(rw/2,3.5)),2)
        WST.setdefault((h,k),[]).append((rw,w*2))
    if t.get('bridge') and k<5:BR.append(p)
    cur=[]
    for q in p+[None]:
        if q and abs(q[0])<LIM and abs(q[1])<LZ:cur.append((round(q[0],1),round(q[1],1)))
        else:
            if len(cur)>1:raw.append(dict(p=cur,w=w,k=k,o=int(one),n=t.get('name') or t.get('ref') or '',g=int(k in(1,2))))
            cur=[]
# krótkie, wąskie dojazdy osiedlowe z nazwą też należą do sieci
for r in raw:
    if r['k']==3 and r['n']:r['g']=1;r['k']=1;r['w']=2.7
def merge(R):
    ch=True
    while ch:
        ch=False;E={}
        for r in R:
            if r.get('x'):continue
            for q in(r['p'][0],r['p'][-1]):E.setdefault(q,[]).append(r)
        deg={}
        for r in R:
            if r.get('x'):continue
            for i,q in enumerate(r['p']):deg[q]=deg.get(q,0)+(1 if i in(0,len(r['p'])-1) else 2)
        for q,l in E.items():
            if len(l)!=2 or deg[q]!=2 or l[0] is l[1] or l[0].get('x') or l[1].get('x'):continue
            a,b=l
            if (a['k'],a['o'],a['g'])!=(b['k'],b['o'],b['g']) or abs(a['w']-b['w'])>1.5:continue
            if a['p'][-1]!=q:
                if a['o']:a,b=b,a
                if a['p'][-1]!=q:a['p'].reverse()
            if a['p'][-1]!=q:continue
            if b['p'][0]!=q:
                if b['o']:continue
                b['p'].reverse()
            if b['p'][0]!=q:continue
            a['w']=max(a['w'],b['w']);a['p']+=b['p'][1:];a['n']=a['n'] or b['n'];b['x']=1;ch=True
        R=[r for r in R if not r.get('x')]
    return R
net=merge([r for r in raw if r['g']]);oth=merge([r for r in raw if not r['g'] and r['k']==3])+merge([r for r in raw if r['k'] in(4,6)])+merge([r for r in raw if r['k']==5])
# największa spójna część sieci ulic
par={}
def fd(a):
    while par.setdefault(a,a)!=a:par[a]=par[par[a]];a=par[a]
    return a
for r in net:
    for a,b in zip(r['p'],r['p'][1:]):par[fd(a)]=fd(b)
cnt={}
for r in net:cnt[fd(r['p'][0])]=cnt.get(fd(r['p'][0]),0)+len(r['p'])
best=max(cnt,key=cnt.get);lost=[r for r in net if fd(r['p'][0])!=best];net=[r for r in net if fd(r['p'][0])==best]
for r in lost:r['g']=0;r['k']=3 if r['k']==1 else r['k'];oth.append(r)
use={}
for r in net+oth:
    for i,q in enumerate(r['p']):use[q]=use.get(q,0)+(1 if i in(0,len(r['p'])-1) else 2)
def dens(p,step,close):
    o=[p[0]]
    for a,b in zip(p,p[1:]):
        n=max(1,math.ceil(math.dist(a,b)/step))
        for i in range(1,n+1):o.append((round(a[0]+(b[0]-a[0])*i/n,1),round(a[1]+(b[1]-a[1])*i/n,1)) if i<n else b)
    return o
def smooth(r):
    p=r['p']
    for _ in range(2):
        o=[p[0]]
        for i in range(1,len(p)-1):
            a,b,c=p[i-1],p[i],p[i+1];u=(b[0]-a[0],b[1]-a[1]);v=(c[0]-b[0],c[1]-b[1]);lu,lv=math.hypot(*u),math.hypot(*v)
            if use.get(b,0)>2 or lu<.5 or lv<.5:o.append(b);continue
            an=abs(math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1]))
            if an<.1 or min(lu,lv)<3:o.append(b);continue
            d=min(lu,lv)*.3;d=min(d,9);o+=[(round(b[0]-u[0]/lu*d,1),round(b[1]-u[1]/lu*d,1)),(round(b[0]+v[0]/lv*d,1),round(b[1]+v[1]/lv*d,1))]
        o.append(p[-1]);p=o
    q=[p[0]]
    for a in p[1:]:
        if math.dist(a,q[-1])>1.2 or use.get(a,0)>2:q.append(a)
    if q[-1]!=p[-1]:q.append(p[-1])
    r['p']=dens(q,11,0) if r['g'] else q
for r in net+oth:smooth(r)
say('roads',len(net),len(oth),'nodes',len({q for r in net for q in r['p']}),'km',round(sum(math.dist(a,b) for r in net for a,b in zip(r['p'],r['p'][1:]))/1000,1),'lost',len(lost))
# maska 1 m: 1 droga, 2 budynek, 4 woda, 8 chodnik/parking
MK=bytearray(WS*WS)
def paint(p,w,v):
    for a,b in zip(p,p[1:]):
        L=math.dist(a,b)
        if L<.01:continue
        nx,nz=-(b[1]-a[1])/L,(b[0]-a[0])/L
        for i in range(int(L)+2):
            t=min(1,i/L);cx,cz=a[0]+(b[0]-a[0])*t+HW,a[1]+(b[1]-a[1])*t+HW;s=-w
            while s<=w+.01:
                x=int(cx+nx*s);z=int(cz+nz*s);s+=.7
                if 0<=x<WS and 0<=z<WS:MK[z*WS+x]|=v
def fill(p,v,grow=0):
    ys=[q[1] for q in p]
    for z in range(max(0,int(min(ys)+HW)),min(WS,int(max(ys)+HW)+1)):
        zz=z-HW+.5;xs=[]
        for i in range(len(p)):
            (a,b),(c,d)=p[i-1],p[i]
            if (b>zz)!=(d>zz):xs.append(a+(c-a)*(zz-b)/(d-b))
        xs.sort()
        for i in range(0,len(xs)-1,2):
            for x in range(max(0,int(xs[i]+HW+.5)),min(WS,int(xs[i+1]+HW+.5))):MK[z*WS+x]|=v
    if grow:paint(p+[p[0]],grow,v)
at=lambda x,z:MK[min(WS-1,max(0,int(z+HW)))*WS+min(WS-1,max(0,int(x+HW)))]
for r in net+oth:
    if r['k']!=6:paint(r['p'],r['w'],1 if r['k']<5 else 8)
for p in rail:paint([q for q in p],2,1)
# ---- woda
WAT=[];STR=[]
for e in EL:
    t=e.get('tags',{})
    if e['type']=='way' and t.get('waterway') in('stream','river','ditch','canal','drain') and not t.get('tunnel') and e.get('geometry'):
        cur=[]
        for q in pts(e['geometry'])+[(9e9,0)]:
            if abs(q[0])<LIM and abs(q[1])<LZ:cur.append(q)
            else:
                if len(cur)>1:STR.append((cur,1.5 if t['waterway'] in('stream','river') else .7))
                cur=[]
    if e['type']!='node' and (t.get('natural')=='water' or t.get('landuse') in('basin','reservoir')):
        for p in rings(e):
            p=clip(ring(p,.6 if len(p)<400 else 3),3200)
            if len(p)<3 or max(min(q[0] for q in p),-max(q[0] for q in p),min(q[1] for q in p)+HW-HZ,-max(q[1] for q in p)+HW-HZ)>HW:continue
            if len(p)<3 or abs(area(p))<60:continue
            xs=[q[0] for q in p];zs=[q[1] for q in p];S=sorted(DT(x,z) for x,z in ((random.uniform(max(-HW,min(xs)),min(HW,max(xs))),random.uniform(max(-HZ,min(zs)),min(HZ,max(zs)))) for _ in range(1500)) if inside(p,x,z))
            if not S:continue
            WAT.append((p,S[len(S)//4]+.05,e['id'],t.get('name','')));fill(p,4)
WAT.sort(key=lambda w:-abs(area(w[0])))
say('water',[(w[2],w[3],round(abs(area(w[0]))),round(w[1],1)) for w in WAT],'streams',len(STR))
# ---- wysokości na siatce gry
GN=1009 if BX else 449;GR=673 if BX else GN;C=WS/(GN-1);H=[0.]*(GN*GR)
BASE=475 if HO else 228
for j in range(GR):
    for i in range(GN):
        x,z=i*C-HW,j*C-HZ;q=C*.3;H[j*GN+i]=(DT(x,z)*2+DT(x-q,z-q)+DT(x+q,z-q)+DT(x-q,z+q)+DT(x+q,z+q))/6-BASE
# mosty i przepusty: teren pod jezdnią wyrównany między przyczółkami
for p in BR:
    a,b=p[0],p[-1];L=math.dist(a,b)
    if L<3 or L>90:continue
    ux,uz=(b[0]-a[0])/L,(b[1]-a[1])/L;A,B=a[0]-ux*8,a[1]-uz*8;L2=L+16;ha=DT(A,B)-BASE;hb=DT(b[0]+ux*8,b[1]+uz*8)-BASE
    for j in range(max(0,int((min(a[1],b[1])+HZ)/C)-3),min(GR,int((max(a[1],b[1])+HZ)/C)+5)):
        for i in range(max(0,int((min(a[0],b[0])+HW)/C)-3),min(GN,int((max(a[0],b[0])+HW)/C)+5)):
            x,z=i*C-HW-A,j*C-HZ-B;t=x*ux+z*uz;s=abs(-x*uz+z*ux)
            if -C<t<L2+C and s<4+C:H[j*GN+i]=max(H[j*GN+i],ha+(hb-ha)*min(1,max(0,t/L2)))
def segd(p,x,z):
    m=1e9
    for i in range(len(p)):
        (a,b),(c,d)=p[i-1],p[i];X,Z=c-a,d-b;k=min(1,max(0,((x-a)*X+(z-b)*Z)/(X*X+Z*Z or 1)));m=min(m,math.hypot(x-a-k*X,z-b-k*Z))
    return m
for p,lv,_,_ in WAT:
    lv-=BASE;xs=[q[0] for q in p];zs=[q[1] for q in p]
    for j in range(max(0,int((min(zs)+HZ)/C)-2),min(GR,int((max(zs)+HZ)/C)+4)):
        for i in range(max(0,int((min(xs)+HW)/C)-2),min(GN,int((max(xs)+HW)/C)+4)):
            x,z=i*C-HW,j*C-HZ;d=segd(p,x,z);k=j*GN+i
            edge=abs(x)>HW-1 or abs(z)>HZ-1
            if inside(p,x,z):H[k]=lv-min(2.6,.5+d*.16) if not edge or d>30 else H[k]
            elif d<C*1.2:H[k]=max(H[k],lv+.45)
if BX:   # stara część co do milimetra taka sama
    for j in range(1,448):
        for i in range(1,448):H[(j+56)*GN+i+392]=OH[j*449+i]
say('terrain',round(min(H),1),round(max(H),1))
def enc(v):
    o=bytearray();q=[round(h*50) for h in v];pr=0
    for j in range(GR):
        for i in range(GN):
            k=j*GN+i;e=(q[k-1] if i else (q[k-GN] if j else 0))
            if i and j:e=q[k-1]+q[k-GN]-q[k-GN-1]
            d=q[k]-e
            if -128<d<128:o+=struct.pack('b',d)
            else:o+=struct.pack('<bh',-128,d)
    return base64.b64encode(bytes(o)).decode()
# ---- budynki
def mbr(p):
    b=None
    for i in range(len(p)):
        a,c=p[i-1],p[i];L=math.dist(a,c)
        if L<1.5:continue
        ux,uz=(c[0]-a[0])/L,(c[1]-a[1])/L;U=[q[0]*ux+q[1]*uz for q in p];V=[-q[0]*uz+q[1]*ux for q in p];A=(max(U)-min(U))*(max(V)-min(V))
        if not b or A<b[0]-.01:b=(A,ux,uz,min(U),max(U),min(V),max(V))
    return b
def med(l):l=sorted(l);return l[len(l)//2]
BLD=[];stat={}
POI=[(loc(e['lat'],e['lon']),e['tags']) for e in EL if e['type']=='node' and 'tags' in e and 'lat' in e]
def cat(t,A):
    b=t.get('building','yes')
    if b in('church','chapel','cathedral') or (t.get('amenity')=='place_of_worship' and b!='monastery'):return 5
    if b in('industrial','warehouse','retail','supermarket','commercial','hangar','storage_tank','farm_auxiliary','barn','transportation','service','greenhouse','kiosk') or t.get('shop') in('supermarket','mall','doityourself','furniture'):return 3
    if b in('roof','carport'):return 6
    if b in('garage','garages','shed','hut','roof','carport','cabin') or A<32:return 4
    if b in('apartments','school','office','government','public','hospital','kindergarten','monastery','train_station','hotel','residential') and A>200 or A>420:return 2
    return 1
for e in EL:
    t=e.get('tags',{})
    if e['type']=='node' or 'building' not in t or t['building'] in('no','ruins'):continue
    for p in rings(e):
        p=ring(p,.25)
        if len(p)<3 or any(abs(a)>HW-20 or abs(b)>HZ-20 for a,b in p):continue
        A=abs(area(p))
        if A<9:continue
        if area(p)<0:p=p[::-1]
        m=mbr(p)
        if not m:continue
        _,ux,uz,u0,u1,v0,v1=m;W,Dp=u1-u0,v1-v0;S=[];col=[];st=max(.8,math.sqrt(A)/28)
        u=u0+st/2
        while u<u1:
            v=v0+st/2
            while v<v1:
                x,z=u*ux-v*uz,u*uz+v*ux
                if inside(p,x,z):S.append((u,v,chm(x,z)));col.append(rgb(x,z))
                v+=st
            u+=st
        if len(S)<3:continue
        hs=sorted(q[2] for q in S);n=len(hs);lo,hi=hs[int(n*.18)],hs[int(n*.95)];md=hs[n//2]
        c=cat(t,A);lv=0
        try:lv=float(t.get('building:levels',0))
        except ValueError:pass
        if md<1.9:   # nowy budynek, którego nie ma w pomiarze wysokości
            lo=(lv*3 if lv else {1:4.4,2:7,3:5.5,4:2.5,5:8,6:4}[c]);hi=lo+(3 if c==1 else .2);md=lo
        # nachylenie połaci w obu osiach
        gu=gv=.01;ku=kv=1
        for u,v,h in S:
            x,z=u*ux-v*uz,u*uz+v*ux;d=1.2
            if u0+2<u<u1-2 and v0+2<v<v1-2:
                a=abs(chm(x+ux*d,z+uz*d)-chm(x-ux*d,z-uz*d));b=abs(chm(x-uz*d,z+ux*d)-chm(x+uz*d,z-ux*d))
                if a<4:gu+=a;ku+=1
                if b<4:gv+=b;kv+=1
        gu/=ku*2.4;gv/=kv*2.4
        if BX and not DS(p[0][0],p[0][1]) and not DS(S[0][0]*ux-S[0][1]*uz,S[0][0]*uz+S[0][1]*ux) and c in(1,2,4) and min(W,Dp)>3.5:   # bez pomiaru: dach dwuspadowy z proporcji domu
            sp=min(W,Dp);e_=(lv*2.8 if lv else 2.5 if c==4 else 5.6 if A>150 else 3.4);rs=sp*(.36 if c==1 else .2);mu,mv=(u0+u1)/2,(v0+v1)/2;S=[(a,b,e_+rs*(1-abs((b-mv) if W>=Dp else (a-mu))/(sp/2))) for a,b,_ in S];hs=sorted(q[2] for q in S);n=len(hs);lo,hi,md=hs[int(n*.18)],hs[int(n*.95)],hs[n//2];gu,gv=(.01,rs/sp*2) if W>=Dp else (rs/sp*2,.01)
        big=max(gu,gv)
        r,g,b=(med([q[i] for q in col]) for i in range(3))
        flat=hi-lo<1.3 or big<.13 or c==3 and hi-lo<2.6 or A>1500 and c!=5
        roof=0
        if not flat:roof=2 if min(gu,gv)>.62*big and min(W,Dp)>5 else 1
        elif md>1.9 and c==1 and A<260 and hi-lo>1.1 and big>.10:roof=1
        ax=0 if gu<=gv else 1      # kalenica wzdłuż u (0) lub v (1)
        if abs(gu-gv)<.05*big:ax=0 if W>=Dp else 1
        parts=[]
        if 1:
            # rozkład na prostokąty w osiach budynku
            q=.5 if A<900 else 1;nu,nv=max(1,round(W/q)),max(1,round(Dp/q));qu,qv=W/nu,Dp/nv;gd=[[inside(p,(u0+(i+.5)*qu)*ux-(v0+(j+.5)*qv)*uz,(u0+(i+.5)*qu)*uz+(v0+(j+.5)*qv)*ux) for i in range(nu)] for j in range(nv)];left=sum(map(sum,gd));tot=left
            for _ in range(4 if roof else 7):
                bst=(0,);ht=[0]*nu
                for j in range(nv):
                    ht=[ht[i]+1 if gd[j][i] else 0 for i in range(nu)];sk=[]
                    for i in range(nu+1):
                        h=ht[i] if i<nu else 0;s=i
                        while sk and sk[-1][1]>=h:
                            s,hh=sk.pop();a=hh*(i-s)
                            if a>bst[0]:bst=(a,s,i,j-hh+1,j+1)
                        sk.append((s,h))
                if bst[0]<max(tot*.09,5/(qu*qv)) :break
                a,i0,i1,j0,j1=bst;parts.append((u0+i0*qu,u0+i1*qu,v0+j0*qv,v0+j1*qv))
                for j in range(j0,j1):
                    for i in range(i0,i1):gd[j][i]=0
                left-=a
                if left<tot*.06:break
            if left>tot*.25:roof=0
            if c==6 or t.get('name') in ('Dom Kultury','Brauiturm'):roof=0   # płaskie dachy ze zdjęć
        d10=lambda v:max(-32768,min(32767,round(v*10)))
        rc=[r,g,b];rec=dict(c=c,col=rc,id=e['id'],t=t,A=A,p=p,W=W,D=Dp,hi=hi,md=md,ctr=((u0+u1)/2*ux-(v0+v1)/2*uz,(u0+u1)/2*uz+(v0+v1)/2*ux),ang=math.atan2(uz,ux))
        if roof:
            rec['parts']=[]
            for k,(a,b_,cc,dd) in enumerate(parts):
                q=[s[2] for s in S if a<=s[0]<=b_ and cc<=s[1]<=dd] or [md];q.sort();n=len(q);rh=q[int(n*.95)]
                w,dp=b_-a,dd-cc;axx=ax
                if k and max(w,dp)>1.25*min(w,dp):axx=0 if w>dp else 1
                span=dp if axx==0 else w;rh=min(rh,q[n//2]+span*.33+.6,30 if c!=5 else 22)   # kalenica z pomiaru; korony drzew nad dachem jej nie podnoszą
                ev=max(2.1,q[int(n*.08)]) if n>8 else max(2.1,rh-span*.3)
                pitch=max(gu,gv);rise=min(rh-2,max(.12*span,min(span*.62,pitch*span/2*1.05)));ev=max(2.1,rh-rise) if rise>.7 else ev;rh=max(rh,ev+.6)
                u,v=(a+b_)/2,(cc+dd)/2;an=math.atan2(uz,ux);L,Q=(w,dp)
                if axx:an+=math.pi/2;L,Q=dp,w
                rec['parts'].append([d10(u*ux-v*uz),d10(u*uz+v*ux),d10(L),d10(Q),round(an*1000),d10(ev),d10(rh),roof if k==0 or roof==2 else 1])
        else:
            rec['h']=max(2.2,md if c!=5 else hs[int(n*.6)]) if c!=6 else max(3,min(6,md));an=math.atan2(uz,ux);rec['rc']=[[d10((a+q)/2*ux-(e_+f_)/2*uz),d10((a+q)/2*uz+(e_+f_)/2*ux),d10(q-a),d10(f_-e_),round(an*1000)] for a,q,e_,f_ in parts]
        BLD.append(rec);fill(p,2);stat[(c,roof)]=stat.get((c,roof),0)+1
say('buildings',len(BLD),'cat/roof',sorted(stat.items()))
for b in BLD:
    if b['c']==5 or b['hi']>16:print('   high',b['id'],b['t'].get('name'),b['t'].get('building'),'A',round(b['A']),'hi',round(b['hi'],1),'md',round(b['md'],1),[round(v) for v in b['ctr']],round(b['W']),round(b['D']))
# budynek wchodzący w poszerzoną jezdnię odsunięty o brakujący kawałek
NS=Seg();mv=0
for r in net:
    for a,b in zip(r['p'],r['p'][1:]):NS.add(a,b,r['w'])
for b in BLD:
    if b['c'] in(5,6):continue
    X=Z=0
    for _ in range(3):
        best=(0,)
        P_=b['p'];Q_=[]
        for i in range(len(P_)):
            a,c=P_[i-1],P_[i];n=max(1,int(math.dist(a,c)/3));Q_+=[(a[0]+(c[0]-a[0])*k/n+X,a[1]+(c[1]-a[1])*k/n+Z) for k in range(n)]
        for x,z in Q_:
            for d,sd,ux,uz,w in NS.near(x,z,8):
                if w+.6-d>best[0]:best=(w+.6-d,(-uz if sd>0 else uz),(ux if sd>0 else -ux))
        if best[0]<.05:break
        X+=best[1]*best[0];Z+=best[2]*best[0]
    m=math.hypot(X,Z)
    if m<.1 or m>3.2:continue
    mv+=1;b['p']=[(x+X,z+Z) for x,z in b['p']];b['ctr']=(b['ctr'][0]+X,b['ctr'][1]+Z)
    for q in b.get('parts') or b['rc']:q[0]+=round(X*10);q[1]+=round(Z*10)
MK=bytearray(v&~2 for v in MK)
for b in BLD:fill(b['p'],2)
say('moved buildings',mv,'widths',{k:(len(v),sorted(a for a,_ in v)[len(v)//2],round(sum(c for _,c in v)/len(v),1)) for k,v in WST.items()})
# ---- chodniki: szerokość po każdej stronie jezdni w każdym punkcie sieci
if not HO and not BX:
    TL=[[open(f'{D}/sharp/p{I}{J}.bmp','rb').read() for J in range(4)] for I in range(4)]
    def px(x,z):
        u=int((x+HW)*4);v=int((z+HW)*4)
        if not(0<=u<10800 and 0<=v<10800):return None
        b=TL[3-v//2700][u//2700];k=54+(2699-v%2700)*8100+(u%2700)*3;return b[k+2],b[k+1],b[k]
else:px=lambda x,z:rgb(x,z)
def pav(x,z):   # 1 utwardzone, 0 zieleń lub ziemia, None nie widać
    if chm(x,z)>2.2:return None
    c=px(x,z)
    if not c:return 0
    r,g,b=c;s=r+g+b+1
    return 0 if (2*g-r-b)/s>.035 or (r-b)/s>.115 else 1
SG_=Seg();TS=Seg()
for i,p in enumerate(SWK):
    for a,b in zip(p,p[1:]):SG_.add(a,b,i)
for p,t in TAG:
    for a,b in zip(p,p[1:]):TS.add(a,b,t)
BN={}
for b in BLD:
    if b['c']<4:
        for i in range(-2,3):
            for j in range(-2,3):BN[(int(b['ctr'][0]//20)+i,int(b['ctr'][1]//20)+j)]=1
WK=[];stw=[0,0,0]
for r in net:
    p=r['p'];n=len(p);res=[[0]*n,[0]*n]
    for i in range(n):
        a,b=p[max(0,i-1)],p[min(n-1,i+1)];L=math.dist(a,b) or 1;ux,uz=(b[0]-a[0])/L,(b[1]-a[1])/L;x,z=p[i]
        for q,s in((0,-1),(1,1)):
            nx,nz=-uz*s,ux*s;flag=0;wd=0
            if HO:
                for d,sd,vx,vz,t in TS.near(x,z,1.5)[:1]:
                    side='right' if s*(1 if ux*vx+uz*vz>0 else -1)>0 else 'left'
                    if t.get('sidewalk') in('both',side) or t.get('sidewalk:both')=='yes' or t.get('sidewalk:'+side)=='yes':flag=2.
                for d,sd,vx,vz,k in SG_.near(x,z,r['w']+5):
                    if abs(ux*vx+uz*vz)<.8:continue
                    sg=sd*(1 if ux*vx+uz*vz>0 else -1)*-1   # po której stronie drogi leży linia chodnika
                    if sg*s>0 and d>r['w']-1:flag=max(1.8,min(2.6,(d-r['w'])*2 if d>r['w'] else 2));break
            elif (int(x//20),int(z//20)) not in BN and not r['n']:continue
            if HO and not flag:continue
            e=.35;ok=0
            while e<3.6:
                S=[pav(x+ux*t+nx*(r['w']+e),z+uz*t+nz*(r['w']+e)) for t in(-4,-2.6,-1.3,0,1.3,2.6,4)];K=[v for v in S if v is not None]
                bd=sum(at(x+ux*t+nx*(r['w']+e),z+uz*t+nz*(r['w']+e))&2>0 for t in(-3,0,3))
                if bd>1 or (len(K)>2 and sum(K)<len(K)*.55):break
                ok=e;e+=.4
            if HO:wd=max(flag,min(3.4,ok)) if ok>.7 or flag else 0
            else:wd=min(3.4,ok+.2) if ok>=1.0 else 0
            if not HO and wd and (int(x//20),int(z//20)) not in BN:wd=0
            res[q][i]=wd
    for q in(0,1):
        R_=res[q]
        if not HO:   # pojedyncze dziury i pojedyncze trafienia to wjazdy i cienie, nie chodnik
            c=[1 if v else 0 for v in R_];m=[int(sum(c[max(0,i-2):i+3])*2>=len(c[max(0,i-2):i+3])+1) for i in range(n)];g=sorted(v for v in R_ if v);md=g[len(g)//2] if g else 0
            R_=[(R_[i] or md) if m[i] else 0 for i in range(n)]
        R_=[round((R_[max(0,i-1)]+R_[i]*2+R_[min(n-1,i+1)])/4 if R_[max(0,i-1)] and R_[min(n-1,i+1)] else v,1) if (v:=R_[i]) else 0 for i in range(n)]
        res[q]=R_;stw[0]+=sum(math.dist(p[i],p[i+1]) for i in range(n-1) if R_[i] and R_[i+1])
    for i in range(n):WK+=[round(res[0][i]*10),round(res[1][i]*10)]
_k=0
for r in net:   # żeby drzewa z modelu koron nie stały na środku chodnika
    p=r['p']
    for i in range(len(p)-1):
        for q,s in((0,-1),(1,1)):
            w=min(WK[_k+i*2+q],WK[_k+i*2+2+q])/10
            if w:
                L=math.dist(p[i],p[i+1]) or 1;nx,nz=-(p[i+1][1]-p[i][1])/L*s,(p[i+1][0]-p[i][0])/L*s
                for e in(.6,1.2):paint([(a+nx*(r['w']+e),b+nz*(r['w']+e)) for a,b in(p[i],p[i+1])],.4,16)
    _k+=len(p)*2
# osobne chodniki, których nie zastąpił pas przy jezdni
for l in SWK:
    cur=[]
    for a,b in zip(l,l[1:]):
        k=max(1,int(math.dist(a,b)/6))
        for i in range(k):
            x=a[0]+(b[0]-a[0])*i/k;z=a[1]+(b[1]-a[1])*i/k;far=abs(x)<LIM and abs(z)<LZ and not any(d<w+5 for d,_,ux,uz,w in NS.near(x,z,11) if abs(ux*(b[0]-a[0])+uz*(b[1]-a[1]))>.8*math.dist(a,b)) and not(at(x,z)&3)
            if far:cur.append((round(x,1),round(z,1)))
            else:
                if len(cur)>2:oth.append(dict(p=cur,w=1.1,k=5,o=0,n='',g=0));stw[1]+=1
                cur=[]
    if len(cur)>2:oth.append(dict(p=cur,w=1.1,k=5,o=0,n='',g=0));stw[1]+=1
say('pavement km',round(stw[0]/1000,1),'separate',stw[1])
# ---- stacje paliw
FU=[]
for e in EL:
    t=e.get('tags',{})
    if t.get('amenity')!='fuel':continue
    if e['type']=='node':q=loc(e['lat'],e['lon'])
    else:
        R_=rings(e)
        if not R_:continue
        q=(sum(a[0] for a in R_[0])/len(R_[0]),sum(a[1] for a in R_[0])/len(R_[0]))
    if abs(q[0])>LIM-40 or abs(q[1])>LZ-40 or any(math.dist(q,f[:2])<45 for f in FU):continue
    ca=[b for b in BLD if b['c']==6 and math.dist(b['ctr'],q)<45 and b['A']>35];ca.sort(key=lambda b:math.dist(b['ctr'],q))
    FU.append([round(q[0],1),round(q[1],1),t.get('brand') or t.get('name') or '',*( [round(ca[0]['ctr'][0],1),round(ca[0]['ctr'][1],1),round(ca[0]['ang'],3),round(ca[0]['W'],1),round(ca[0]['D'],1)] if ca else [])])
say('fuel',FU)
# ---- drzewa z modelu koron
TR=[];st=2;n=WS//st;CH=array.array('f',(max(0,chm(i*st-HW+1,j*st-HW+1)) if abs(j*st-HW+1)<HZ else 0 for j in range(n) for i in range(n)));say('chm');cand=[]
for j in range(2,n-2):
    r=j*n
    for i in range(2,n-2):
        h=CH[r+i]
        if h<2.4 or h>45:continue
        if h<CH[r+i-1] or h<CH[r+i+1] or h<CH[r+i-n] or h<CH[r+i+n] or h<CH[r+i-n-1] or h<CH[r+i+n+1] or h<CH[r+i-n+1] or h<CH[r+i+n-1]:continue
        x,z=i*st-HW+1,j*st-HW+1
        if any(at(x+a,z+b)&23 for a,b in((0,0),(1.4,0),(-1.4,0),(0,1.4),(0,-1.4))):continue
        if BX and abs(x+OX)<1348 and abs(z+OZ)<1348:continue
        cand.append((h,x+random.uniform(-.7,.7),z+random.uniform(-.7,.7)))
cand.sort(reverse=True);occ={};MX=24000 if BX else 15000 if HO else 13000;FOR=[]
for e in EL:
    t=e.get('tags',{})
    if e['type']!='node' and (t.get('landuse')=='forest' or t.get('natural')=='wood'):FOR+=[q for q in(clip(ring(p,2)) for p in rings(e)) if len(q)>2]
FM=bytearray((WS//10)**2);fn=WS//10
for p in FOR:
    xs=[q[0] for q in p];zs=[q[1] for q in p]
    for j in range(max(0,int((min(zs)+HW)/10)),min(fn,int((max(zs)+HW)/10)+1)):
        for i in range(max(0,int((min(xs)+HW)/10)),min(fn,int((max(xs)+HW)/10)+1)):
            if inside(p,i*10-HW+5,j*10-HW+5):FM[j*fn+i]=1
isf=lambda x,z:FM[min(fn-1,max(0,int((z+HW)/10)))*fn+min(fn-1,max(0,int((x+HW)/10)))]
if BX:   # tam, gdzie nie ma pomiaru wysokości: las z obrysu, pojedyncze drzewa ze zdjęcia (ciemna, nierówna zieleń)
    nz_=lambda x,z:(math.sin(x*.013+1.7)+math.sin(z*.017+.4)+math.sin((x+z)*.009))/3;ad=[0,0];st5=5
    for j in range(2,int(2*HZ)//st5-2):
        for i in range(2,WS//st5-2):
            x=i*st5-HW+random.uniform(0,4);z=j*st5-HZ+random.uniform(0,4)
            if DS(x,z) or abs(x+OX)<1348 and abs(z+OZ)<1348 or at(x,z)&23:continue
            if isf(x,z):cand.append((17+3.5*nz_(x,z)+random.uniform(-2,2),x,z));ad[0]+=1;continue
            q=[rgb(x+a,z+b) for a in(-3,-1,1,3) for b in(-3,-1,1,3)];L=[(r+g+b)/3 for r,g,b in q];m=sum(L)/16;v=math.sqrt(sum((l-m)**2 for l in L)/16);g=sum(c[1]*2-c[0]-c[2] for c in q)/16
            if m<72 and v>11.5 and g>2:cand.append((5+min(6,v*.28)+random.uniform(-1,1.5),x,z));ad[1]+=1
    cand.sort(reverse=True);say('trees without height data: forest',ad[0],'photo',ad[1])
RM=bytearray(fn*fn);RNG=(-3,-2,-1,0,1,2,3) if BX else (-2,-1,0,1,2)
if BX:
    for r_ in net:   # przy drogach leśnych gęściej, bo tam las widać z bliska
        for (a,b),(c,d) in zip(r_['p'],r_['p'][1:]):
            for q in range(int(math.dist((a,b),(c,d))//20)+1):
                t=min(1,q*20/(math.dist((a,b),(c,d)) or 1));i0=int((a+(c-a)*t+HW)/10);j0=int((b+(d-b)*t+HW)/10)
                for J in range(max(0,j0-4),min(fn,j0+5)):
                    for I in range(max(0,i0-4),min(fn,i0+5)):RM[J*fn+I]=1
for pas in(0,1):
    if BX and pas:random.shuffle(cand)   # las: równo wszędzie, a nie od najwyższych
    for h,x,z in cand:
        f=isf(x,z)
        if f!=pas:continue
        if len(TR)>=MX:break
        # w głębi lasu rzadziej, bo i tak go nie widać; na skraju i w mieście każde drzewo
        deep=f and all(isf(x+a,z+b) for a,b in((45,0),(-45,0),(0,45),(0,-45)));m=max(2.1 if h<4 else 3.2,min(8,h*.23))*((1.7 if RM[min(fn-1,int((z+HW)/10))*fn+min(fn-1,int((x+HW)/10))] else 3.4) if deep and BX else 1.9 if deep else 1.15 if f else 1);k=(int(x//8),int(z//8))
        if any(math.hypot(a-x,b-z)<m for I in RNG for J in RNG for a,b in occ.get((k[0]+I,k[1]+J),())):continue
        occ.setdefault(k,[]).append((x,z));r,g,b=rgb(x,z);lum=(r+g+b)/3
        con=(lum<62 if f else lum<50) if h>7 else 0;kk=(random.choice((0,1)) if con else 2+random.choice((0,0,1,1,2,3,4)) if h>4.5 else 7+random.choice((0,0,1)));TR.append((x,z,h,kk))
say('trees',len(TR),'of',len(cand),'conifer',sum(t[3]<2 for t in TR))
# ---- powierzchnie
LND=[];FEN=[]
KN={'farmland':1,'forest':2,'cemetery':3,'allotments':4,'orchard':4,'meadow':5,'grass':5}
for e in EL:
    t=e.get('tags',{})
    if e['type']=='node':continue
    k=KN.get(t.get('landuse'))
    if t.get('natural')=='wood':k=2
    if t.get('amenity')=='parking' and t.get('parking')!='underground':k=6
    if t.get('leisure')=='pitch':k=7+(t.get('sport')=='soccer' or t.get('surface')=='grass')
    if t.get('leisure')=='playground':k=9
    if (t.get('highway')=='pedestrian' or t.get('place')=='square') and (t.get('area')=='yes' or e['type']=='relation'):k=10
    if t.get('railway')=='platform':k=11
    if t.get('leisure')=='swimming_pool':k=12
    if k:
        for p in rings(e):
            p=clip(ring(p,.5 if k>5 else 2),HW-2)
            if len(p)>2 and abs(area(p))>8:LND.append((k,p if area(p)>0 else p[::-1]))
    if e['type']=='way' and t.get('barrier') in('fence','wall','hedge','retaining_wall') and e.get('geometry'):
        p=simp(pts(e['geometry']),.3) if math.dist(*[loc(e['geometry'][i]['lat'],e['geometry'][i]['lon']) for i in(0,-1)])>.1 else pts(e['geometry'])
        if all(abs(q[0])<LIM and abs(q[1])<LZ for q in p):FEN.append(({'fence':0,'wall':1,'retaining_wall':1,'hedge':2}[t['barrier']],p))
say('land',len(LND),'fences',len(FEN))
# ---- kolor podłoża: piksele budynków, drzew i jezdni zastąpione kolorem otoczenia
TW=bytearray((WS//10)**2);tn=WS//10   # przy domach liczy się tylko zieleń, nie kostka i dachy sąsiadów
def lvl(b):   # prawdziwa liczba kondygnacji z mapy (0 = nieznana)
    try:return max(0,min(30,round(float(b['t'].get('building:levels',0)))))
    except ValueError:return 0
for b in BLD:
    if b['c']<5:
        for i in range(-3,4):
            for j in range(-3,4):
                a_=int((b['ctr'][0]+HW)/10)+i;c_=int((b['ctr'][1]+HW)/10)+j
                if 0<=a_<tn and 0<=c_<tn:TW[c_*tn+a_]=1
town=lambda x,z:TW[min(tn-1,max(0,int((z+HW)/10)))*tn+min(tn-1,max(0,int((x+HW)/10)))]
PS=2048 if BX else 1024;f=WS/PS;fz=2*HZ/PS;acc=[[0.]*(PS*PS) for _ in range(4)]
for j in range(PS):
    for i in range(PS):
        k=j*PS+i;x=(i+.5)*f-HW;z=(j+.5)*fz-HZ
        for a,b in((-.3,-.3),(.3,.3),(.3,-.3),(-.3,.3)):
            X,Z=x+a*f,z+b*fz
            if at(X,Z)&7 or CH[min(n-1,int((Z+HW)/st))*n+min(n-1,int((X+HW)/st))]>.9:continue
            r,g,b_=rgb(X,Z)
            if town(X,Z) and g<max(r,b_)*1.04:continue
            acc[0][k]+=r;acc[1][k]+=g;acc[2][k]+=b_;acc[3][k]+=1
lev=[acc];m=PS
while m>1:
    m//=2;p=lev[-1];q=[[0.]*(m*m) for _ in range(4)];M=m*2
    for c in range(4):
        P,Q=p[c],q[c]
        for j in range(m):
            for i in range(m):k=j*2*M+i*2;Q[j*m+i]=P[k]+P[k+1]+P[k+M]+P[k+M+1]
    w=q[3]
    lev.append(q)
cur=[[lev[-1][c][0]/max(1,lev[-1][3][0])] for c in range(3)]
for L in range(len(lev)-2,-1,-1):
    m=PS>>L;q=lev[L];w=q[3];new=[[0.]*(m*m) for _ in range(3)];h=m//2;full=4**(L+1)
    for c in range(3):
        P,Q,N=cur[c],q[c],new[c]
        for j in range(m):
            for i in range(m):
                k=j*m+i;W=w[k];
                if W>=full*.6:N[k]=Q[k]/W
                else:
                    jj=j>>1;ii=i>>1;j2=min(h-1,max(0,jj+(1 if j&1 else -1)));i2=min(h-1,max(0,ii+(1 if i&1 else -1)));u=.5625*P[jj*h+ii]+.1875*(P[jj*h+i2]+P[j2*h+ii])+.0625*P[j2*h+i2];t=W/(full*.6);N[k]=u+(Q[k]/W-u)*t if W else u
    cur=new
bm=bytearray()
for j in range(PS-1,-1,-1):
    for i in range(PS):
        k=j*PS+i;bm+=bytes(min(255,max(0,round(cur[c][k]))) for c in(2,1,0))
open(f'{OUT}/{"dob" if BX else who}.bmp','wb').write(b'BM'+struct.pack('<IHHI',54+len(bm),0,0,54)+struct.pack('<IiiHHIIiiII',40,PS,PS,1,24,0,len(bm),2835,2835,0,0)+bm)
say('ground colour')
# ---- zapis
I16=lambda l:base64.b64encode(array.array('h',l).tobytes()).decode();dm=lambda v:round(v*10)
def P(l):return [dm(v) for q in l for v in q]
def lines(L):   # [nagłówek..., liczba punktów, punkty...]
    o=[]
    for hd,p in L:o+=[*hd,len(p)]+P(p)
    return I16(o)
names=sorted({r['n'] for r in net if r['n']});ni={n:i for i,n in enumerate(names)}
B=[];bn={}
for i,b in enumerate(BLD):
    r,g,bb=b['col'];pk=(r>>3)<<10|(g>>3)<<5|bb>>3;pk=pk-65536 if pk>32767 else pk
    nm=b['t'].get('name');
    if not nm:
        for (x,z),t in POI:
            if t.get('name') and ('shop' in t or t.get('amenity') in('restaurant','bank','fuel','pharmacy','cafe','post_office','fast_food','townhall','police','fire_station','library','pub') or t.get('tourism') in('hotel',)) and math.dist((x,z),b['ctr'])<40 and inside(b['p'],x,z):nm=t['name'];b['t']={**t,**b['t']};break
    if nm:bn[i]=[nm,b['t'].get('shop') or b['t'].get('amenity') or b['t'].get('tourism') or b['t'].get('building')]
    if b.get('parts'):
        B+=[b['c']|lvl(b)<<4,pk,-len(b['parts'])]
        for q in b['parts']:B+=q
    else:
        B+=[b['c']|lvl(b)<<4,pk,len(b['p']),dm(b['h'])]+P(b['p'])+[len(b['rc'])]
        for q in b['rc']:B+=q
t4=[]
for x,z,h,k in TR:t4+=[dm(x),dm(z),dm(h)*16+k if dm(h)*16<32000 else 31984+k]
poi=[[dm(x),dm(z),{k:t[k] for k in('name','amenity','historic','tourism','shop','natural','man_made','railway','highway','emergency','leisure') if k in t}] for (x,z),t in POI if abs(x)<LIM and abs(z)<LZ and (t.get('historic') or t.get('amenity') in('fountain','fuel','shelter') or t.get('highway') in('bus_stop','crossing','street_lamp') or t.get('railway')=='level_crossing' or t.get('tourism') in('artwork','attraction') or t.get('man_made'))]
if BX:   # stare domy, drzewa, wody i chodniki zostają; nowe dochodzą na końcu, więc numery domów się nie zmieniają
    rd=lambda k:array.array('h',base64.b64decode(OLD[k]));dx,dz=round(-OX*10),round(-OZ*10)
    a=rd('b');i=0;OB=[];oc=[];no=0
    while i<len(a):
        hd=a[i:i+3];OB+=hd;n=hd[2];i+=3;no+=1
        if n<0:
            q0=a[i];q1=a[i+1]
            for _ in range(-n):q=list(a[i:i+8]);q[0]+=dx;q[1]+=dz;OB+=q;i+=8
        else:
            OB.append(a[i]);i+=1;q0=a[i];q1=a[i+1]
            for _ in range(n):OB+=[a[i]+dx,a[i+1]+dz];i+=2
            m=a[i];OB.append(m);i+=1
            for _ in range(m):q=list(a[i:i+5]);q[0]+=dx;q[1]+=dz;OB+=q;i+=5
        oc.append((q0/10,q1/10))
    assert no==OLD['nb']
    NB=[];nbn={**OLD['bn']};i=0;kept=0
    for bi,b in enumerate(BLD):
        k0=i;n=B[i+2];i+=3
        if n<0:i+=8*-n
        else:i+=1+2*n;i+=1+5*B[i]
        X,Z=b['ctr'][0]+OX,b['ctr'][1]+OZ
        if abs(X)<1329 and abs(Z)<1329 and all(abs(q[0]+OX)<1330 and abs(q[1]+OZ)<1330 for q in b['p']):continue
        if any(abs(q[0]-X)<4 and abs(q[1]-Z)<4 for q in oc):continue
        if bi in bn:nbn[str(no+kept)]=bn[bi]
        kept+=1;NB+=B[k0:i]
    assert i==len(B);say('buildings old',no,'new',kept);B=OB+NB;bn=nbn;nb=no+kept
    a=rd('tr');t4=[v for i in range(0,len(a),3) for v in(a[i]+dx,a[i+1]+dz,a[i+2])]+t4;say('trees all',len(t4)//3)
    a=rd('wat');i=0;OW=[]
    while i<len(a):n=a[i+1];OW.append(([(a[i+2+2*k]/10-OX,a[i+3+2*k]/10-OZ) for k in range(n)],a[i]/100+BASE,0,''));i+=2+2*n
    WAT=OW+[w for w in WAT if not any(inside(o[0],*v) for o in OW for v in w[0][::3]) and not any(inside(w[0],*v) for o in OW for v in o[0][::3])];say('water old',len(OW),'all',len(WAT))
    # chodniki w starej części: z dokładnego pomiaru, który już był
    a=rd('road');w=rd('wk');i=k=0;G_={}
    while i<len(a):
        n=a[i+4];p=[(a[i+5+2*j]/10-OX,a[i+6+2*j]/10-OZ) for j in range(n)];i+=5+2*n
        for j in range(n):
            u,v=p[max(0,j-1)],p[min(n-1,j+1)];G_.setdefault((int(p[j][0]//12),int(p[j][1]//12)),[]).append((*p[j],v[0]-u[0],v[1]-u[1],w[k],w[k+1]));k+=2
    k=hit=0
    for r in net:
        p=r['p']
        for j,q in enumerate(p):
            if abs(q[0]+OX)<1325 and abs(q[1]+OZ)<1325:
                u,v=p[max(0,j-1)],p[min(len(p)-1,j+1)];X,Z=v[0]-u[0],v[1]-u[1];L_=math.hypot(X,Z) or 1;c=[]
                for I in(-1,0,1):
                    for J in(-1,0,1):
                        for o in G_.get((int(q[0]//12)+I,int(q[1]//12)+J),()):
                            d=math.dist(q,o[:2]);t=(X*o[2]+Z*o[3])/L_/(math.hypot(o[2],o[3]) or 1)
                            if d<12:c.append((d+(6 if abs(t)<.7 else 0),t,o))
                if c:
                    _,t,o=min(c,key=lambda c:c[0]);WK[k],WK[k+1]=(o[4],o[5]) if t>0 else (o[5],o[4]);hit+=1
            k+=2
    say('walks kept',hit,'of',k//2);FU=[[f[0]-OX,f[1]-OZ,f[2],*([f[3]-OX,f[4]-OZ,*f[5:]] if len(f)>3 else [])] for f in OLD['fuel']]+[f for f in FU if abs(f[0]+OX)>1300 or abs(f[1]+OZ)>1300]
    FU=[[f[0]+OX,f[1]+OZ,f[2],*([f[3]+OX,f[4]+OZ,*f[5:]] if len(f)>3 else [])] for f in FU]
else:nb=len(BLD)
out=dict(ws=WS,**(dict(wd=4050,gr=GR,wx=OX,wz=OZ) if BX else {}),gn=GN,base=BASE,h=enc(H),nb=nb,names=names,road=lines([((r['k'],dm(r['w']),r['o'],ni.get(r['n'],-1)),r['p']) for r in net]),ex=lines([((r['k'],dm(r['w'])),r['p']) for r in oth]),
 rail=lines([((0,),s) for s in ([q for q in p if abs(q[0])<LIM and abs(q[1])<LZ] for p in rail) if len(s)>1]),wat=lines([((round((l-BASE)*100),),p) for p,l,_,_ in WAT]),str=lines([((dm(w),),simp(p,.4)) for p,w in STR]),land=lines([((k,),p) for k,p in LND]),fen=lines([((k,),p) for k,p in FEN]),b=I16(B),bn=bn,tr=I16(t4),poi=poi,wk=I16(WK),fuel=FU)
json.dump(out,open(f'{OUT}/{"dob" if BX else who}.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
say('saved',os.path.getsize(f'{OUT}/{"dob" if BX else who}.json'),{k:len(v) for k,v in out.items() if isinstance(v,str)})
for r in rail[:0]:pass
if not BX:print('named',[(v[0],v[1],[round(q) for q in BLD[i]['ctr']]) for i,v in list(bn.items())[:200]])
