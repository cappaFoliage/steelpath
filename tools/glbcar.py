# Auto z pliku glTF/GLB -> mods/<id>.bin w tym samym zapisie co tools/gtacar.py
# użycie: python -I tools/glbcar.py tools/gtacar.py model.glb|scene.gltf KATALOG_TEKSTUR wynik.bin
# model: przód +z, kierowca po lewej; koła i zaciski jako osobne siatki
import sys,struct,json,math,os
from collections import Counter,defaultdict
SRC=sys.argv[1];F=sys.argv[2];TX=sys.argv[3];OUT=sys.argv[4];C={'lot':24000};WBT=2.72
info={k.lower().rsplit('.',1)[0]:v for k,v in json.load(open(TX+'/info.json')).items() if isinstance(v,list)}
b=open(F,'rb').read()
if b[:4]==b'glTF':n=struct.unpack_from('<I',b,12)[0];J=json.loads(b[20:20+n]);B=b[28+n:]
else:J=json.loads(b);B=open(os.path.join(os.path.dirname(F),J['buffers'][0]['uri']),'rb').read()
AC=J['accessors'];BV=J['bufferViews'];ND=J['nodes']
def acc(i):
    a=AC[i];v=BV[a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];t={5126:'f',5125:'I',5123:'H',5121:'B'}[a['componentType']];z='<%d%s'%(n,t);s=v.get('byteStride') or struct.calcsize(z)
    return [struct.unpack_from(z,B,o+k*s) for k in range(a['count'])]
def mul(a,b):return [sum(a[k*4+r]*b[c*4+k] for k in range(4)) for c in range(4) for r in range(4)]
def loc(n):
    if 'matrix' in n:return n['matrix']
    x,y,z,w=n.get('rotation',[0,0,0,1]);s=n.get('scale',[1]*3);t=n.get('translation',[0]*3);R=[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)]
    return [*(q*s[0] for q in R[:3]),0,*(q*s[1] for q in R[3:6]),0,*(q*s[2] for q in R[6:]),0,*t,1]
P_=[]
def go(i,M):
    n=ND[i];M=mul(M,loc(n))
    if 'mesh' in n:
        for p in J['meshes'][n['mesh']]['primitives']:
            at=p['attributes'];I=[x[0] for x in acc(p['indices'])];P=[tuple(M[r]*x+M[4+r]*y+M[8+r]*z+M[12+r] for r in range(3)) for x,y,z in acc(at['POSITION'])];N=[]
            for x,y,z in acc(at['NORMAL']):
                q=[M[r]*x+M[4+r]*y+M[8+r]*z for r in range(3)];l=math.hypot(*q) or 1;N.append(tuple(v/l for v in q))
            P_.append((J['materials'][p['material']]['name'],P,N,acc(at['TEXCOORD_0']) if 'TEXCOORD_0' in at else [(0,0)]*len(P),I))
    for c in n.get('children',[]):go(c,M)
for r in J['scenes'][J.get('scene',0)]['nodes']:go(r,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])
isW=lambda m:'Wheel1A' in m
# osie z kół: środek siatek po każdej stronie i na każdym końcu
def box(ps):return [[min(p[k] for p in ps) for k in range(3)],[max(p[k] for p in ps) for k in range(3)]]
raw={}
for e in(1,-1):raw[e]=box([p for m,P,N,T,I in P_ if isW(m) for p in P if p[2]*e>0 and p[0]>0])
cz={e:(q[0][2]+q[1][2])/2 for e,q in raw.items()};s=WBT/(cz[1]-cz[-1]);zc=(cz[1]+cz[-1])/2
r_={e:(q[1][1]-q[0][1])/2*s for e,q in raw.items()};gy=min(q[0][1] for q in raw.values())*s;cx={e:(q[0][0]+q[1][0])/2*s for e,q in raw.items()}
cy={e:(q[0][1]+q[1][1])/2*s-gy for e,q in raw.items()}
print('skala',round(s,4),'osie',r_,cx,cy)
bod=lambda p:(-p[0]*s,p[1]*s-gy,-(p[2]-zc)*s);bn=lambda n:(-n[0],n[1],-n[2])
G=defaultdict(lambda:{'v':[],'i':[]});MATS={};USE=set();SR=set();SCT=[];SCR=[];BI={};bike=False;W=(255,255,255);H={'lamps':{'lens':'light','tail':'light','brk':'light'}};USE.add('light');SR.add('light')
def tex(t,ro,me,suf='',cut=0):
    k='m_'+t+suf
    if k not in MATS:
        o={'roughness':ro,'metalness':me,'color':0xffffff,'map':t,'vertexColors':True};USE.add(t);SR.add(t)
        if t+'_n' in info:o['normalMap']=t+'_n';USE.add(t+'_n')
        MATS[k]=['st',o]
    return k
def cls(m,c,q):
    # c: środek kawałka w układzie auta, q: jego skrzynka
    has=lambda *a:any(x in m for x in a)
    if has('Paint_Material.002'):return 'rim',(20,20,22),.22,.35
    if has('Paint'):return 'paint',W,.3,.3
    if has('Badge'):return tex('badge',.2,.3),W,.2,.3
    if has('Base_'):return 'flat',(9,9,10),.85,0
    if has('Carbon'):return 'flat',(32,32,34),.16,.1
    if has('Coloured'):return 'flat',(44,44,46),.35,.1
    if has('Grille'):return tex('grille'+m[m.index('Grille')+6],.6,.2),W,.6,.2
    if has('InteriorT'):return tex('intil',.85,0),W,.85,0
    if has('InteriorA'):return tex('interior',.62,0),W,.62,0
    if has('LicensePlate'):return None
    if has('ManufacturerPlate'):return 'm_PLATE',W,.5,0
    if has('LightA'):
        if c[2]<-.6:return 'lens',W,.4,0
        return ('brk' if c[1]>.92 else 'tail'),W,.4,0
    if has('phong1'):return 'flat',(236,178,0),.2,0
    if has('phong2'):return 'flat',(10,10,11),.2,0
    if has('SeatBelt'):return 'flat',(120,14,16),.8,0
    if has('WindowInside'):return None
    if has('Window'):return ('glass' if c[1]>.75 and -1.1<c[2]<1.5 else 'clear'),W,.05,0
    if has('Calliper'):return 'cal',(150,12,14),.35,.1
    return 'flat',(40,40,42),.5,0
k_=s/.7864 # drugi zapis modelu ma inną jednostkę
bx=lambda a,b:[[min(p[i],q[i]) for i in range(3)] for p,q in [(BB(a),BB(b))]]+[[max(p[i],q[i]) for i in range(3)] for p,q in [(BB(a),BB(b))]]
BB=lambda p:(-p[0]*.7864,p[1]*.7864-GY0,-(p[2]-ZC0)*.7864)
GY0,ZC0=0.0009,(2.258+2.175)/2*0+0.0415
SWX=bx((.27,.69,-.18),(.76,1.06,.05));GAUGE=bx((.44,.90,.150),(.59,1.05,.152))
cnt=Counter()
for m,P,N,T,I in P_:
    # spójne kawałki, żeby wyciąć kierownicę i podzielić lampy
    par=list(range(len(P)));w={}
    def fd(a):
        while par[a]!=a:par[a]=par[par[a]];a=par[a]
        return a
    for i,q in enumerate(P):
        k=tuple(round(z*4e3/ (1 if s<10 else .01)) for z in q)
        if k in w:par[fd(i)]=fd(w[k])
        else:w[k]=i
    for t in range(0,len(I),3):par[fd(I[t+1])]=fd(I[t]);par[fd(I[t+2])]=fd(I[t])
    X=[bod(q) for q in P];BX={}
    for i,p in enumerate(X):
        q=BX.setdefault(fd(i),[list(p),list(p)])
        for k in range(3):q[0][k]=min(q[0][k],p[k]);q[1][k]=max(q[1][k],p[k])
    wh=isW(m) or 'Calliper' in m or 'Paint_Material.002' in m;mp={}
    for t in range(0,len(I),3):
        a=I[t];R=fd(a);e=mp.get(R)
        if e is None:
            q=BX[R];c=[(q[0][k]+q[1][k])/2 for k in range(3)];r=cls(m,c,q);pre='hi.'
            if wh:
                e_=1 if c[2]<0 else -1
                if c[0]>0:r=None   # tylko lewa strona, prawa to jej odbicie
                pre=('f.' if e_>0 else 'r.')
                if isW(m):
                    r=r and (tex('wheel',.75,0),W,.75,0)
            elif SWX and all(q[0][k]>=SWX[0][k]-.004 and q[1][k]<=SWX[1][k]+.004 for k in range(3)):pre='sw.'
            e=mp[R]=(r,pre,{},(1 if c[2]<0 else -1) if wh else 0)
        r,pre,ix,ax=e
        if not r:continue
        key,col,ro,me=r;g=G[pre+key]
        for j in I[t:t+3]:
            if j not in ix:
                p=X[j];n=bn(N[j])
                if ax:p=(-(p[0]+cx[ax]),p[1]-cy[ax],p[2]-(-(cz[ax]-zc)*s));n=(-n[0],n[1],n[2])
                ix[j]=len(g['v']);g['v'].append((*p,*n,*((T[j][0],1-T[j][1]) if key=='m_PLATE' else T[j]),*col,int(ro*255),int(me*255)))
            g['i'].append(ix[j])
        cnt[pre]+=1
    if not mp:pass
print(dict(cnt))
I={'wb':WBT,'wx':[cx[1],cx[-1]],'r':[r_[1],r_[-1]]};C2=GAUGE
SCR=[];I['scr']=C2;BN=[];AB=[]
bp=body=None
src=open(SRC,encoding='utf8').read();a=src.index('# kierownica: płaszczyzna');src=src[a:].replace("I['ex']=[[round","I['ex']=EX or [[round").replace('H.update({',"H.update({")
EX=[[-.50,.42,2.12],[.50,.42,2.12]];A1,A2=0,1
exec(compile(src.replace("for k in ('int','rim','flat'):","for k in ('int','rim','flat','cal'):"),'tail','exec'))
