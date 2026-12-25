# Auto z GLB albo OBJ -> mods/<id>.bin (zapis jak tools/gtacar.py). Użycie: python -I tools/meshcar.py tools/gtacar.py cls63|f90 model KATALOG_TEKSTUR wynik.bin
import sys,struct,json,math,os,re
from collections import Counter,defaultdict
SRC,CAR,F,TX,OUT=sys.argv[1:6];C={'lot':24000};W=(255,255,255)
info={k.lower().rsplit('.',1)[0]:v for k,v in json.load(open(TX+'/info.json')).items() if isinstance(v,list)}
P_=[] # (część, materiał, punkty, normalne, uv, indeksy); przód -z, kierowca po stronie -x
if F.endswith('.glb'):
    b=open(F,'rb').read();n=struct.unpack_from('<I',b,12)[0];J=json.loads(b[20:20+n]);B=b[28+n:];AC=J['accessors'];BV=J['bufferViews'];ND=J['nodes']
    def acc(i):
        a=AC[i];v=BV[a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];z='<%d%s'%(n,{5126:'f',5125:'I',5123:'H',5121:'B'}[a['componentType']]);s=v.get('byteStride') or struct.calcsize(z)
        return [struct.unpack_from(z,B,o+k*s) for k in range(a['count'])]
    def mul(a,b):return [sum(a[k*4+r]*b[c*4+k] for k in range(4)) for c in range(4) for r in range(4)]
    def loc(n):
        if 'matrix' in n:return n['matrix']
        x,y,z,w=n.get('rotation',[0,0,0,1]);s=n.get('scale',[1]*3);t=n.get('translation',[0]*3);R=[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)]
        return [*(q*s[0] for q in R[:3]),0,*(q*s[1] for q in R[3:6]),0,*(q*s[2] for q in R[6:]),0,*t,1]
    def go(i,M):
        n=ND[i];M=mul(M,loc(n))
        if 'mesh' in n:
            for p in J['meshes'][n['mesh']]['primitives']:
                at=p['attributes'];I=[x[0] for x in acc(p['indices'])];P=[tuple(M[r]*x+M[4+r]*y+M[8+r]*z+M[12+r] for r in range(3)) for x,y,z in acc(at['POSITION'])];N=[]
                for x,y,z in acc(at['NORMAL']):q=[M[r]*x+M[4+r]*y+M[8+r]*z for r in range(3)];l=math.hypot(*q) or 1;N.append(tuple(v/l for v in q))
                P_.append((n.get('name',''),J['materials'][p['material']]['name'],P,N,acc(at['TEXCOORD_0']) if 'TEXCOORD_0' in at else [(0,0)]*len(P),I))
        for c in n.get('children',[]):go(c,M)
    for r in J['scenes'][J.get('scene',0)]['nodes']:go(r,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])
else:
    V=[];N=[];T=[];g=m='';cur=None
    for l in open(F,'rb'):
        h=l[:2]
        if h==b'v ':x,y,z=map(float,l.split()[1:4]);V.append((z,y,-x))
        elif h==b'vn':x,y,z=map(float,l.split()[1:4]);N.append((z,y,-x))
        elif h==b'vt':T.append(tuple(map(float,l.split()[1:3])))
        elif h==b'g ':g=l[2:].strip().decode();cur=None
        elif l[:7]==b'usemtl ':m=l[7:].strip().decode();cur=None
        elif h==b'f ':
            if cur is None:cur=(g,m,[],[],[],[]);P_.append(cur);mp={}
            ix=[]
            for t in l.split()[1:]:
                if t not in mp:
                    a=[int(q) if q else 1 for q in t.split(b'/')];mp[t]=len(cur[2]);cur[2].append(V[a[0]-1]);cur[4].append(T[a[1]-1] if T else (0,0));cur[3].append(N[a[2]-1])
                ix.append(mp[t])
            for k in range(1,len(ix)-1):cur[5].extend((ix[0],ix[k],ix[k+1]))
MATS={};USE={'light'};SR={'light'};G=defaultdict(lambda:{'v':[],'i':[]});SCR=[];SCT=[];BI={};bike=False;H={'lamps':{'lens':'light','tail':'light','brk':'light'}}
def tex(t,ro,me):
    k='m_'+t
    if k not in MATS:MATS[k]=['st',{'roughness':ro,'metalness':me,'color':0xffffff,'map':t,'vertexColors':True}];USE.add(t);SR.add(t)
    return k,W,ro,me
def fl(c,ro,me=0):return 'flat',(c,)*3 if isinstance(c,int) else c,ro,me
def rm(c,ro,me=0):return 'rim',(c,)*3 if isinstance(c,int) else c,ro,me
if CAR=='cls63':
    WBT=2.874;tyre=lambda g,m:m=='TIRES';wheel=lambda g,m:m.startswith('WHEELS') or m in('TIRES','BRAKES');SWG='Vol_tex';EX=[[-.58,.33,2.42],[-.42,.33,2.42],[.42,.33,2.42],[.58,.33,2.42]]
    def cls(g,m,c,q):
        if m=='TIRES':return fl(20,.92)
        if m=='BRAKES':return ('cal',(120,122,126),.35,.5) if 'caliper' in g else rm(112,.42,.8)
        if m.startswith('WHEELS'):return rm({'FACE':168,'METAL':150,'CHROME':205,'BLACK':16}[m[7:]],.26,.85 if m[7:]!='BLACK' else .2)
        if m=='PAINT':return 'paint',W,.3,.3
        if m=='GLASS':
            if c[2]<-1.5:return 'clear',W,.05,0
            if c[2]>1.55 and q[1][1]<1.13:return 'redglass',W,.05,0
            return 'glass',W,.05,0
        if m=='LIGHTS':return (('lens' if c[2]<0 else 'brk' if abs(c[0])<.62 else 'tail'),W,.4,0) if abs(c[2])>1.3 else fl((196,150,96),.2)
        if m=='MCLS_tex':return tex('mcls',.68,.05)
        return {'PLASTIC':fl(22,.62),'SOLID_BLACK':fl(8,.8),'RUBBER':fl(13,.9),'METAL_SATIN':fl(176,.28,.9),'METAL_PIANO':fl(9,.12,.2),'METAL_GREY':fl(122,.32,.85),'METAL_CHROME':fl(214,.07,.96),'CARBON':fl(26,.2,.15),'GRILLE':fl(14,.5,.2),'Gar_alu':fl(130,.4,.7),'Material_44':fl(16,.6)}[m]
else:
    WBT=2.982;tyre=lambda g,m:g.startswith('Meshestires');wheel=lambda g,m:g.startswith(('Meshes','Hub'));SWG='Steeringwheel';EX=[[-.62,.32,2.42],[-.50,.32,2.42],[.50,.32,2.42],[.62,.32,2.42]]
    SK=re.compile(r'VehicleMobile|Meshpart|Part[1-8]$|A1$|APart|Minion|60gal|Engineblock|Chassis0061|Chassis0031')
    BR=(150,112,62)
    def cls(g,m,c,q):
        if SK.match(g):return None
        if 'Color' in g:return 'paint',W,.3,.3
        if g.startswith(('Window','Windscreen')):return 'glass',W,.05,0
        if g.startswith('Meshes'):
            k=re.sub(r'\d+$','',g[6:])
            if k=='tires':return fl(20,.92)
            return {'aurum':rm(BR,.3,.85),'chrome':rm(170,.2,.9),'rotor':rm(118,.42,.8),'white':rm(215,.3),'crimson':rm((150,10,14),.3),'blue':rm((20,90,170),.3),'cyan':rm((60,150,210),.3)}.get(k,rm(14,.4))
        if g.startswith('Hub'):return 'cal',(150,12,14),.35,.1
        if re.match('LicensePlate[24]$',g):return 'm_PLATE',W,.5,0
        if g=='StarRoof1':return fl((10,10,13),.12)
        if g=='Bodyshell1':return fl(16,.18,.1)
        if g=='Misca0021':return 'lens',W,.4,0
        if g in('Miscb1','Miscb20051'):return ('clear' if c[2]<0 else 'redglass'),W,.05,0
        if g=='Miscb0011':return 'lens',W,.4,0
        if g in('Misca1','Boot0071'):return 'tail',W,.4,0
        if g in('Brakelightm1','Boot0051'):return 'brk',W,.4,0
        if g.startswith('Indicator'):return 'orange',W,.05,0
        if g in('Part11','Part12'):return fl((190,196,204),.25,.3)
        if g in('Part9','Part10','RoundedRectangleMesh1','RoundedRectangleMesh2'):return fl(12,.4)
        if g in('Seats0011','Miscseatbelts0021','Miscseatbelts0011'):return fl((112,10,14),.7)
        if g.startswith(('Seats','Interior','Doorp','Doord','Miscdash','Miscseat')):
            return fl({'Interior0061':(150,152,156),'Doorpsidef0031':18}.get(g,30 if g.startswith('Interior0011') else 24),.74)
        if g.startswith('Grill'):return fl(11,.35,.1)
        if g.startswith('Miscdoor'):return fl(12,.25)
        return fl(17,.6)
def box(ps):return [[min(p[k] for p in ps) for k in range(3)],[max(p[k] for p in ps) for k in range(3)]]
tz=[p[2] for g,m,P,N,T,I in P_ if tyre(g,m) for p in P];zm=(min(tz)+max(tz))/2;tx=[p[0] for g,m,P,N,T,I in P_ if tyre(g,m) for p in P];xm=(min(tx)+max(tx))/2
raw={e:box([p for g,m,P,N,T,I in P_ if tyre(g,m) for p in P if (zm-p[2])*e>0 and p[0]<xm]) for e in(1,-1)}
czr={e:(q[0][2]+q[1][2])/2 for e,q in raw.items()};s=WBT/(czr[-1]-czr[1]);zc=(czr[1]+czr[-1])/2;gy=min(q[0][1] for q in raw.values())*s
r_={e:(q[1][1]-q[0][1])/2*s for e,q in raw.items()};cx={e:-((q[0][0]+q[1][0])/2-xm)*s for e,q in raw.items()};cy={e:(q[0][1]+q[1][1])/2*s-gy for e,q in raw.items()}
print('skala',round(s,4),'kola',r_,cx,cy);bod=lambda p:((p[0]-xm)*s,p[1]*s-gy,(p[2]-zc)*s)
AL=box([bod(p) for g,m,P,N,T,I in P_ if not wheel(g,m) for p in P]);print('nadwozie',[[round(v,2) for v in q] for q in AL])
GAUGE=[];cnt=Counter()
for gn,m,P,N,T,I in P_:
    par=list(range(len(P)));w={};X=[bod(q) for q in P]
    def fd(a):
        while par[a]!=a:par[a]=par[par[a]];a=par[a]
        return a
    for i,q in enumerate(X):
        k=tuple(round(z*2e3) for z in q)
        if k in w:par[fd(i)]=fd(w[k])
        else:w[k]=i
    for t in range(0,len(I),3):par[fd(I[t+1])]=fd(I[t]);par[fd(I[t+2])]=fd(I[t])
    BX={}
    for i,p in enumerate(X):
        q=BX.setdefault(fd(i),[list(p),list(p)])
        for k in range(3):q[0][k]=min(q[0][k],p[k]);q[1][k]=max(q[1][k],p[k])
    wh=wheel(gn,m);mp={}
    if gn=='Dashsc1':GAUGE+=X
    if CAR=='cls63' and gn.startswith('Int_tex'):
        for t in range(0,len(I),3):
            if all(.255<T[j][0]<.62 and .385<1-T[j][1]<.555 for j in I[t:t+3]):GAUGE+=[X[j] for j in I[t:t+3]]
    for t in range(0,len(I),3):
        a=I[t];R=fd(a);e=mp.get(R)
        if e is None:
            q=BX[R];c=[(q[0][k]+q[1][k])/2 for k in range(3)];r=cls(gn,m,c,q);pre='hi.';e_=0
            if wh:
                e_=1 if c[2]<0 else -1;pre='f.' if e_>0 else 'r.'
                if c[0]>0:r=None
            elif gn.startswith(SWG):pre='sw.'
            e=mp[R]=(r,pre,{},e_)
        r,pre,ix,ax=e
        if not r:continue
        key,col,ro,me=r;g=G[pre+key]
        A_,B_,C_=(X[j] for j in I[t:t+3]);e1=[B_[k]-A_[k] for k in range(3)];e2=[C_[k]-A_[k] for k in range(3)];fn=(e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]);nn=N[I[t]];o=I[t:t+3]
        if fn[0]*nn[0]+fn[1]*nn[1]+fn[2]*nn[2]<0:o=[o[0],o[2],o[1]];cnt['odwrocone']+=1
        if ax:o=o[::-1]
        for j in o:
            if j not in ix:
                p=X[j];n=N[j]
                if ax:p=(-(p[0]+cx[ax]),p[1]-cy[ax],p[2]-(czr[ax]-zc)*s);n=(-n[0],n[1],n[2])
                ix[j]=len(g['v']);g['v'].append((*p,*n,T[j][0],1-T[j][1],*col,int(ro*255),int(me*255)))
            g['i'].append(ix[j])
        cnt[pre]+=1
print(dict(cnt));PB={'f90':[]}.get(CAR,[])
if CAR=='f90':
    # tablice: napis z położenia, nie z odwróconego uv
    v=G['hi.m_PLATE']['v']
    for e in(1,-1):
        q=[p for p in v if p[2]*e>0];X0,X1=min(p[0] for p in q),max(p[0] for p in q);Y0,Y1=min(p[1] for p in q),max(p[1] for p in q)
        for i,p in enumerate(v):
            if p[2]*e>0:t=(p[0]-X0)/(X1-X0);v[i]=(*p[:6],t if e>0 else 1-t,1-(p[1]-Y0)/(Y1-Y0),*p[8:])
else:
    # tablice: model ich nie ma, płaska płytka oparta o zderzak i klapę
    for e,y in((-1,.47),(1,.80)):
        for x0,x1 in((-.26,.26),):
            z=max([p[2]*e for k,q in G.items() if k.startswith('hi.') for p in q['v'] if abs(p[0])<.27 and abs(p[1]-y)<.07] or [2.3])+.006
            q=G['hi.m_PLATE'];n=len(q['v'])
            for x,yy,u,v in((x0,y-.057,0,1),(x1,y-.057,1,1),(x1,y+.057,1,0),(x0,y+.057,0,0)):q['v'].append((x,yy,z*e,0,0,e,u if e>0 else 1-u,v,255,255,255,128,0))
            q['i']+=[n,n+1,n+2,n,n+2,n+3];print('tablica',e,round(z,3))
G['hi.int'];I={'wb':WBT,'wx':[cx[1],cx[-1]],'r':[r_[1],r_[-1]]}
if CAR=='f90':GAUGE=[[-.525,.815,-.525],[-.26,.915,-.500]]
if GAUGE:I['scr']=box(GAUGE);print('zegary',I['scr'])
BN=[];AB=[];bp=body=None;A1,A2=0,1
src=open(SRC,encoding='utf8').read();a=src.index('# kierownica: płaszczyzna');src=src[a:].replace("I['ex']=[[round","I['ex']=EX or [[round").replace("for k in ('int','rim','flat'):","for k in ('int','rim','flat','cal'):")
exec(compile(src,'tail','exec'))
