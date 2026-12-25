# Dowolny pojazd z GTA V (yft, także zapis Enhanced) -> mods/<id>.bin. Użycie: python -I tools/gtacar.py tools/yft.py przepis.json wynik.bin
# przepis: {hi, lo:[plik,lod], tex, extra:[yft...], drop:[kości], col:{numer lakieru:[r,g,b,szorstkość,metal]}, force:{tekstura:klasa}, skip:[tekstury], rimtex:[], up, swR}
import sys,struct,json,math,os,importlib.util as u
from collections import Counter,defaultdict
sp=u.spec_from_file_location('yft',sys.argv[1]);y=u.module_from_spec(sp);sp.loader.exec_module(y);U=struct.unpack_from
C=json.load(open(sys.argv[2],encoding='utf8'));OUT=sys.argv[3];TX=C['tex'];info={k.lower().rsplit('.',1)[0]:v for k,v in json.load(open(TX+'/info.json')).items() if isinstance(v,list)}
NAME={y.jh(n):n for n in ['vehicle_'+a for a in 'paint1 paint2 paint3 paint4 paint5 paint6 paint7 paint8 paint9 paint1_enveff paint2_enveff paint3_enveff paint3_lvr paint4_enveff paint4_emissive paint5_enveff paint6_enveff paint7_enveff mesh mesh_enveff mesh2_enveff tire tire_emissive interior interior2 lightsemissive lightsemissive_siren vehglass vehglass_inner badges decal decal2 shuts licenseplate dash_emissive dash_emissive_opaque basic blurredrotor blurredrotor_emissive cloth cloth2 cutout detail detail2 emissive_opaque emissive_alpha generic nosplash track track_ammo track_emissive track_siren'.split()]}
COL={1:None,2:[20,20,22,.4,.2],3:[60,62,66,.3,.8],4:[96,98,102,.28,.85],5:[30,30,32,.4,.2],6:[26,26,28,.8,0],7:[40,40,43,.6,0]};COL.update({int(k):v for k,v in C.get('col',{}).items()})
safe=lambda n:''.join(c if c.isalnum() or c in '_-+' else '_' for c in (n or '').lower())
W=(255,255,255);MATS={};USE=set();SR=set();LT=defaultdict(Counter)
FORCE={k.lower():v for k,v in C.get('force',{}).items()};SKIP=[s.lower() for s in C.get('skip',[])]
def look(s):
    # szorstkość i metal z nazw tekstur i połysku
    a=' '.join(safe(x) for x in s['tx']);d=safe(s['tx'][0])
    if any(k in d for k in('chrom','mirror')):return .10,.95
    if any(k in d for k in('alu','metal','steel','brake','disc','disk','rotor','engine','exh')):return .38,.7
    if any(k in d for k in('carbon',)):return .28,.15
    if any(k in d for k in('leath','skora','seat','fabric','cloth','alcan','carpet','int')):return .82,0
    if any(k in d for k in('tyre','tire','rubber')):return .9,0
    return .5,0
def cls(s,bone,wheel):
    k=NAME.get(s['h'],'?');d=safe(s['tx'][0]);v=info.get(d);sl=int(s['mc'][1]) if s['mc'] and s['mc'][0]==2 and s['mc'][1]==s['mc'][2] else 0
    if d in SKIP or 'blur' in k or 'script_rt' in d and C.get('noscr'):return None
    if d in FORCE:
        f=FORCE[d]
        if f is None:return None
        if isinstance(f,list):return ('flat',tuple(f[:3]),f[3],f[4])
        if f!='tex':return (f,W,.3,.3)
        v=v or [512]*2+[128]*4
    if 'script_rt' in d:return 'dials',W,.5,0
    if k=='vehicle_licenseplate':return 'm_PLATE',W,.5,0
    if k.startswith('vehicle_paint') and not wheel and sl in(0,1) or sl==1 and not wheel:return 'paint',W,.3,.3
    if sl and COL.get(sl):
        c=COL[sl]
        if not v or max(v[0],v[1])<=64 or 'generic' in d or 'nodam' in d or 'white' in d or k.startswith('vehicle_paint'):return ('rim' if wheel else 'flat'),tuple(c[:3]),c[3],c[4]
    if k=='vehicle_vehglass_inner':return None
    if k=='vehicle_vehglass':
        if v and v[5]>=250 and max(v[0],v[1])>64 and 'glass' not in d and 'red' not in d:pass
        elif 'red' in d or 'tail' in d or 'rear' in d and 'light' in d:return 'redglass',W,.05,0
        elif 'orange' in d or 'amber' in d:return 'orange',W,.05,0
        else:return ('clear' if any(q in bone for q in('light','indicator')) or 'light' in d or 'clear' in d or 'head' in d else 'glass'),W,.05,0
    lam=None
    if 'emissive' in k and 'dash' not in k:
        lam={'headli':'lens','taillight':'tail','brakelight':'brk'}.get(bone[:6] if bone.startswith('headli') else bone[:-2])
        if lam:LT[lam][d]+=1
    if lam:return lam+':'+d,W,.4,0
    if s['b']==1 and v and v[5]<6:return None
    ro,me=look(s)
    if not v:return 'flat',(48,48,50),ro,me
    e='EMISSIVE' if 'emissive' in k else ''
    if max(v[0],v[1])<=64 and not e or d in('black','white','grey','gray','chrome') or 'generic_smallspec' in d or 'nodamage' in d and v[5]>=250 and max(v[2:5])-min(v[2:5])<14:
        c=v[2:5]
        if 'generic_smallspec' in d:c=(26,26,28)
        return ('rim' if wheel and me>.5 else 'flat'),tuple(max(6,int(x)) for x in c),ro,me
    key='m_'+e+safe(d).replace('-','_').replace('+','_')+('_T' if s['b'] in(1,2) and v[5]<250 else '_C' if s['b']==3 else '')
    if key not in MATS:
        f=d;o={'roughness':ro,'metalness':me,'color':0xffffff}
        if key[-2:] in('_T','_C') and os.path.exists(TX+'/'+f+'.a.webp'):f+='.a'
        if not os.path.exists(TX+'/'+f+'.webp'):return 'flat',tuple(int(x) for x in v[2:5]),ro,me
        o['map']=f;n=safe(s.get('nm'))
        if n and n not in('blank_normal','') and os.path.exists(TX+'/'+n+'.webp') and info.get(n,[0,0])[0]>=128:o['normalMap']=n;USE.add(n)
        if key.endswith('_T'):o.update(transparent=True,depthWrite=False)
        elif key.endswith('_C'):o['alphaTest']=.4
        if not e:o['vertexColors']=True
        MATS[key]=['st',o];USE.add(f);SR.add(f)
    return key,W,ro,me
def qr(q,v):
    x,y_,z,w=q;a,b,c=v;tx=2*(y_*c-z*b);ty=2*(z*a-x*c);tz=2*(x*b-y_*a);return (a+w*tx+y_*tz-z*ty,b+w*ty+z*tx-x*tz,c+w*tz+x*ty-y_*tx)
def absb(B):
    o=[]
    for b in B:
        if b['par']>=0:
            p=o[b['par']];t=qr(p[1],b['t']);x,y1,z,w=p[1];a,c,d,e=b['q'];o.append(([p[0][i]+t[i] for i in range(3)],(w*a+x*e+y1*d-z*c,w*c-x*d+y1*e+z*a,w*d+x*c-y1*a+z*e,w*e-x*a-y1*c-z*d)))
        else:o.append((list(b['t']),b['q']))
    return o
R=y.Res(C['hi']);D=R.p(0x30);BN=y.bones(R,R.p(D+0x18));AB=absb(BN);BI={b['name'].lower():i for i,b in enumerate(BN)};bp=lambda n:AB[BI[n]][0]
bike='wheel_lr' in BI and 'wheel_rf' not in BI and 'handlebars' in BI
G=defaultdict(lambda:{'v':[],'i':[]});SW={};SCR=[];SCT=[]
DROP=[x.lower() for x in C.get('drop',[])]
def rd(x,g,SH):
    L=g['L'];A=g['vd'];st=g['st'];V=[];nf=L['nrm'][1]
    for j in range(g['nv']):
        a=A+j*st;p=U('<3f',x.d,a+L['pos'][0]);m=U('<'+{'3f':'3f','4f':'3f'}.get(nf,'3f'),x.d,a+L['nrm'][0]);k=x.d[a+L['c0'][0]]/255 if 'c0' in L else 1
        f=L.get('t0',(0,'x'));t=U('<'+f[1],x.d,a+f[0]) if f[1] in('2f','2e') else (0,0);b=0
        if 'bi' in L and g['skin']:
            w=x.d[a+L['bw'][0]:a+L['bw'][0]+4] if 'bw' in L else b'\xff\0\0\0';b=x.d[a+L['bi'][0]+max(range(4),key=lambda i:w[i])]
        elif not g['skin']:b=g['bone']
        l=math.sqrt(m[0]**2+m[1]**2+m[2]**2) or 1;V.append((p,(m[0]/l,m[1]/l,m[2]/l),t,k,b))
    return V,U('<%dH'%g['ni'],x.d,g['ip'])
def par(i,B):
    n=[]
    while i>=0:n.append(B[i]['name'].lower());i=B[i]['par']
    return n
def run(x,lod,pre,f,wheel=False,skel=True):
    d0=x.p(0x30) if wheel is False else wheel;SH=y.shaders(x,x.p(d0+0x10)) if wheel is False else WSH
    B=BN
    if wheel is False and skel:
        k=x.p(d0+0x18)
        if k is not None:B=y.bones(x,k)
    A=absb(B);PN=[par(i,B) for i in range(len(B))];tn=0
    for g in y.geos(x,d0,lod):
        s=SH[g['sh']];V,I=rd(x,g,SH);mp={}
        for i in range(0,len(I)-2,3):
            T=I[i:i+3]
            if T[0]==T[1] or T[1]==T[2] or T[0]==T[2]:continue
            b=V[T[0]][4];nm=PN[b] if wheel is False and b<len(PN) else ['']
            if any(q in DROP or q.startswith('wheel') and wheel is False and not bike for q in nm):continue
            ck=(b,);c=mp.get(ck)
            if c is None:
                r=cls(s,nm[0],wheel is not False);sw='steeringwheel' in nm or 'steering' in nm;c=mp[ck]=(r,sw,{},not g['skin'] and g['bone'] and wheel is False)
            r,sw,ix,loc=c
            if not r:continue
            key,col,ro,me=r
            if key=='dials':
                if pre=='hi.':SCR.extend(V[t][0] for t in T);SCT.append([(V[t][0],V[t][2],V[t][1]) for t in T])
                continue
            if sw and pre!='hi.':continue
            p2='sw.' if sw else pre
            if bike and 'forks_u' in nm+['x'] and pre=='hi.' or bike and pre=='hi.' and any(q in('forks_u','handlebars') for q in nm):p2='fk.'
            q=G[p2+key]
            for t in T:
                if t not in ix:
                    P,N,uv,ao,_=V[t]
                    if loc:P=qr(A[b][1],P);P=tuple(P[z]+A[b][0][z] for z in range(3));N=qr(A[b][1],N)
                    ix[t]=len(q['v']);k=1 if key in('glass','clear','redglass','orange') or ':' in key else .3+.7*ao;q['v'].append((*f(P),*f(N,1),*uv,*(int(z*k) for z in col),int(ro*255),int(me*255)))
                q['i'].append(ix[t])
            tn+=1
    return tn
# koła
WSH=y.shaders(R,R.p(D+0x10));L=R.p(R.p(0xF0)+0x10);ch=R.p(L+0xD0);WD=[];nc=R.d[L+0x11e] if len(R.d)>L+0x11e else 0
for i in range(64):
    try:
        c=R.p(ch+8*i)
        if c is None:break
        d=R.p(c+0xA0);tg=U('<H',R.d,c+0x12)[0]
        if d is None:continue
        gs=list(y.geos(R,d,0));nt=sum(g['ni']//3 for g in gs)
        if nt<60:continue
        r=0
        for g in gs:
            for j in range(0,g['nv'],5):r=max(r,abs(U('<3f',R.d,g['vd']+j*g['st']+g['L']['pos'][0])[2]))
        WD.append((i,d,r,nt,tg));print('koło',i,tg,round(r,3),nt)
    except Exception as e:
        if i>40:break
wf=bp('wheel_lf');wr=bp('wheel_lr');A1=next((w for w in WD if w[4]==27922),WD[0]);A2=next((w for w in WD if w[4]==27902),A1)
sf=C.get('ws',1);rf,rr=A1[2]*sf,A2[2]*sf;up=C.get('up',rf-wf[2]);yc=(wf[1]+wr[1])/2
if abs((wf[2]-rf)-(wr[2]-rr))>.03:print('różnica wysokości osi',wf[2]-rf,wr[2]-rr)
body=lambda p,n=0:(p[0],p[2],-p[1]) if n else (p[0],p[2]+up,-(p[1]-yc))
wheel=lambda p,n=0:(-p[0],p[2],-p[1]) if n else (-p[0]*sf,p[2]*sf,-p[1]*sf)
print('hi',run(R,0,'hi.',body))
for x in C.get('extra',[]):print('dodatek',os.path.basename(x),run(y.Res(x),0,'hi.',body))
run(R,0,'f.',wheel,A1[1]);run(R,0,'r.',wheel,A2[1]) if A2 is not A1 else None
# lampy: jedna tekstura na klasę
LM={k:c.most_common(1)[0][0] for k,c in LT.items()};H={'lamps':{}}
for k in list(G):
    if ':' not in k:continue
    p,t=k.split(':');l=p.split('.')[1]
    q=G.pop(k)
    # ta sama klasa z inną teksturą też świeci, ale bez wzoru
    z=G[p]
    n=len(z['v']);z['v']+=q['v'] if t==LM[l] else [v[:6]+(0.,0.)+v[8:] for v in q['v']];z['i']+=[i+n for i in q['i']]
    if os.path.exists(TX+'/'+LM[l]+'.webp') and max(info[LM[l]][:2])>64:H['lamps'][l]=LM[l];USE.add(LM[l]);SR.add(LM[l])
I={'wb':abs(wf[1]-wr[1]),'wx':[abs(wf[0]),abs(wr[0])],'r':[rf,rr]}
# kierownica: płaszczyzna wieńca z najmniejszej osi rozrzutu
sw=[v for k,q in G.items() if k.startswith('sw.') for v in q['v']]
if sw and not bike:
    n=len(sw);c=[sum(v[i] for v in sw)/n for i in range(3)];sx=[v for v in sw];M=[[sum((v[i]-c[i])*(v[j]-c[j]) for v in sx)/n for j in range(3)] for i in range(3)]
    # najmniejsza wartość własna przez odwrotną iterację
    def solve(M,b):
        A=[r[:]+[b[i]] for i,r in enumerate(M)]
        for i in range(3):
            p=max(range(i,3),key=lambda r:abs(A[r][i]));A[i],A[p]=A[p],A[i]
            for r in range(3):
                if r!=i:
                    f=A[r][i]/A[i][i];A[r]=[a-f*b_ for a,b_ in zip(A[r],A[i])]
        return [A[i][3]/A[i][i] for i in range(3)]
    # oś z obręczy: skrajne punkty
    a=[0,-.3,-.95]
    for it in range(12):
        d=[math.dist(v[:3],c) for v in sw];mx=sorted(d)[int(len(d)*.985)];rim=[v for v,e in zip(sw,d) if e>mx*.86];n=len(rim);c2=[(min(v[i] for v in rim)+max(v[i] for v in rim))/2 for i in range(3)];cm=[sum(v[i] for v in rim)/n for i in range(3)]
        Mr=[[sum((v[i]-cm[i])*(v[j]-cm[j]) for v in rim)/n+(1e-9 if i==j else 0) for j in range(3)] for i in range(3)]
        for _ in range(6):a=solve(Mr,a);l=math.hypot(*a);a=[z/l for z in a]
        c=c2
    if a[2]>0:a=[-z for z in a]
    rad=sorted(math.dist(v[:3],c) for v in rim)[int(len(rim)*.98)];I['sw']={'p':c,'ax':a,'R':rad};print('kierownica',[round(z,3) for z in c],[round(z,3) for z in a],round(rad,3))
    # z zewnątrz kierownica stoi nieruchomo, w kabinie zastępuje ją ruchoma
    for k in [k for k in G if k.startswith('sw.')]:
        q=G[k];z=G['hi.int'];n=len(z['v']);dk=k[3:5]=='m_';z['v']+=[v[:8]+((22,22,24,200,0) if dk else v[8:]) for v in q['v']];z['i']+=[i+n for i in q['i']];q['v']=[(v[0]-c[0],v[1]-c[1],v[2]-c[2],*v[3:]) for v in q['v']]
if SCR:
    S=[body(p) for p in SCR];sx=I.get('sw',{}).get('p',[0,0,0])[0];S=[p for p in S if abs(p[0]-sx)<.32] if not bike else S
    if S:lo=[min(p[i] for p in S) for i in range(3)];hi=[max(p[i] for p in S) for i in range(3)];I['scr']=[lo,hi];print('zegary',[round(z,3) for z in lo+hi])
if SCT and not bike:
    # osobne tarcze zegarów: środek, promień, oś i miejsce w teksturze
    isl=[]
    for t in SCT:
        ks={tuple(round(z*2e3) for z in v[0]) for v in t};h=[q for q in isl if q[0]&ks]
        n=(set(ks),[t]);
        for q in h:n[0].update(q[0]);n[1].extend(q[1]);isl.remove(q)
        isl.append(n)
    I['dial']=[]
    for ks,ts in isl:
        P=[body(v[0]) for t in ts for v in t];T_=[v[1] for t in ts for v in t];lo=[min(p[i] for p in P) for i in range(3)];hi=[max(p[i] for p in P) for i in range(3)];n=body(ts[0][0][2],1)
        I['dial'].append([[round((lo[i]+hi[i])/2,4) for i in range(3)],[round(hi[0]-lo[0],4),round(math.hypot(hi[1]-lo[1],hi[2]-lo[2]),4)],[round(z,3) for z in n],[round(f(t[i] for t in T_),3) for f in(min,max) for i in(0,1)]]);print('tarcza',I['dial'][-1])
if bike:
    I['bike']=1
    for n in('forks_u','handlebars','seat_dside_f','wheel_lf','wheel_lr','swingarm','forks_l','engine','exhaust'):
        if n in BI:I[n]=[round(z,4) for z in body(bp(n))]
    q=AB[BI['forks_u' if 'forks_u' in BI else 'handlebars']][1];I['fkq']=[round(z,5) for z in q];I['fkz']=body(qr(q,(0,0,1)),1)
for n in('seat_dside_f',):
    if n in BI:I['seat']=[round(z,3) for z in body(bp(n))]
I['ex']=[[round(z,3) for z in body(bp(n))] for n in('exhaust','exhaust_2','exhaust_3','exhaust_4') if n in BI]
print(json.dumps(I)[:900])
# wersja z daleka: wierzchołki sklejone w siatce, wszystkie drobne materiały w jednym kolorze
def seen():
    # mapy głębi z dziewięciu kierunków: zostaje tylko to, co widać z zewnątrz (szyby nie zasłaniają)
    r2=.7071;DR=[(1,0,0),(-1,0,0),(0,1,0),(0,0,1),(0,0,-1),(r2,r2,0),(-r2,r2,0),(0,r2,r2),(0,r2,-r2),(.6,.35,.72),(-.6,.35,.72),(.6,.35,-.72),(-.6,.35,-.72)];ST=.026
    F=[]
    for d in DR:
        a=(-d[2],0,d[0]) if abs(d[1])<.9 else (1,0,0);l=math.hypot(*a);a=[z/l for z in a];b=(d[1]*a[2]-d[2]*a[1],d[2]*a[0]-d[0]*a[2],d[0]*a[1]-d[1]*a[0]);F.append((d,a,b,{}))
    CE={}
    for k,q in G.items():
        if not k.startswith(('hi.','fk.')):continue
        m=k[3:];V=q['v'];I_=q['i'];oc=not(m in('glass','clear','redglass','orange') or m.endswith('_T'));L_=CE[k]=[]
        for t in range(0,len(I_),3):
            A,B,D_=V[I_[t]],V[I_[t+1]],V[I_[t+2]];e=max(abs(A[0]-B[0])+abs(A[1]-B[1])+abs(A[2]-B[2]),abs(A[0]-D_[0])+abs(A[1]-D_[1])+abs(A[2]-D_[2]),abs(D_[0]-B[0])+abs(D_[1]-B[1])+abs(D_[2]-B[2]));n=min(40,int(e/ST)+1);c=((A[0]+B[0]+D_[0])/3,(A[1]+B[1]+D_[1])/3,(A[2]+B[2]+D_[2])/3);L_.append(c)
            if not oc:continue
            P=[c] if n==1 else [tuple(A[z]+(B[z]-A[z])*(i+.33)/n+(D_[z]-A[z])*(j+.33)/n for z in range(3)) for i in range(n) for j in range(n-i)]
            for d,a,b,M in F:
                for x,y1,z in P:
                    u_=(int((x*a[0]+y1*a[1]+z*a[2])/ST+500),int((x*b[0]+y1*b[1]+z*b[2])/ST+500));h=x*d[0]+y1*d[1]+z*d[2]
                    if h>M.get(u_,-9):M[u_]=h
    O={}
    for k,L_ in CE.items():
        o=bytearray(len(L_))
        for i,(x,y1,z) in enumerate(L_):
            for d,a,b,M in F:
                if x*d[0]+y1*d[1]+z*d[2]>M.get((int((x*a[0]+y1*a[1]+z*a[2])/ST+500),int((x*b[0]+y1*b[1]+z*b[2])/ST+500)),-9)-.035:o[i]=1;break
        O[k]=o
    return O
VIS=seen();print('widoczne',sum(map(sum,VIS.values())),'z',sum(map(len,VIS.values())))
def lowmake(cs):
    O={}
    for k,q in G.items():
        if not k.startswith(('hi.','fk.')) or k[3:] in('m_PLATE',):continue
        m=k[3:];tn='flat'
        if m in('paint','glass','lens','tail','brk'):tn=m
        elif m in('clear','redglass','orange') or m.endswith('_T'):continue
        c=info.get((MATS.get(m,[0,{}])[1].get('map') or '').replace('.a',''),None) if m[:2]=='m_' else None
        z=O.setdefault('lo.'+tn,{'v':[],'i':[],'m':{},'s':set()});V=q['v'];mp={}
        def idx(j):
            r=mp.get(j)
            if r is None:
                v=V[j];key=(round(v[0]/cs),round(v[1]/cs),round(v[2]/cs),*((round(v[3]),round(v[4]),round(v[5])) if tn=='paint' else (round(v[4]*.8),)));r=z['m'].get(key)
                if r is None:
                    r=z['m'][key]=len(z['v']);cc=v[8:11] if not c else tuple(int(x*y_/255) for x,y_ in zip(c[2:5],v[8:11]));z['v'].append((*v[:8],*cc,*v[11:13]))
                mp[j]=r
            return r
        I_=q['i'];vs=VIS[k]
        for t in range(0,len(I_),3):
            if not vs[t//3]:continue
            a,b,d=idx(I_[t]),idx(I_[t+1]),idx(I_[t+2])
            if a==b or b==d or a==d:continue
            key=tuple(sorted((a,b,d)))
            if key in z['s']:continue
            z['s'].add(key);z['i']+=[a,b,d]
    return O
cs=.022
while True:
    O=lowmake(cs);n=sum(len(q['i'])//3 for q in O.values())
    if n<C.get('lot',24000):break
    cs*=1.25
print('z daleka',n,round(cs,3));G.update(O)
k=C.get('sc',1)
if k!=1:
    for g in G.values():g['v']=[(v[0]*k,v[1]*k,v[2]*k,*v[3:]) for v in g['v']]
    m=lambda a:[m(z) for z in a] if isinstance(a,list) else a*k
    for q in('wb','wx','r','scr','seat','ex'):
        if q in I:I[q]=m(I[q])
    if 'sw' in I:I['sw']['p']=m(I['sw']['p']);I['sw']['R']*=k
    for q in I.get('dial',[]):q[0]=m(q[0]);q[1]=m(q[1])
blob=bytearray();H.update({'groups':{},'tex':{},'info':I,'mats':MATS})
def put(b):
    while len(blob)%4:blob.append(0)
    o=len(blob);blob.extend(b);return [o,len(b)]
tot=Counter()
for name,q in sorted(G.items()):
    v=q['v'];ix=q['i'];neg=0
    if not ix:continue
    for t in range(0,min(len(ix),9000),3):
        a,b,c=(v[ix[t+j]] for j in range(3));e=[b[i]-a[i] for i in range(3)];f=[c[i]-a[i] for i in range(3)];n=(e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]);neg+=1 if n[0]*a[3]+n[1]*a[4]+n[2]*a[5]<0 else -1
    if neg>0:
        for t in range(0,len(ix),3):ix[t+1],ix[t+2]=ix[t+2],ix[t+1]
    X=bytearray();N=bytearray();T=bytearray();K=bytearray()
    for a in v:
        X+=struct.pack('<3f',*a[:3]);N+=struct.pack('<4b',*(int(max(-1,min(1,z))*127) for z in a[3:6]),0);T+=struct.pack('<2e',*(max(-6e4,min(6e4,z)) for z in a[6:8]));K+=bytes(max(0,min(255,z)) for z in a[8:11])+b'\xff'+bytes(a[11:13])+b'\0\0'
    H['groups'][name]={'n':len(v),'t':len(ix)//3,'p':put(X),'nn':put(N),'u':put(T),'c':put(K),'i':put(struct.pack('<%dI'%len(ix),*ix))};tot[name[:3]]+=len(ix)//3
    if C.get('v'):print('%-40s %6d %s'%(name,len(ix)//3,[[round(f(a[i] for a in v),2) for i in range(3)] for f in(min,max)]))
MATS['m_PLATE']=['st',{'map':'','roughness':.5}];MATS.setdefault('int',['bit']);MATS.setdefault('rim',['bit'])
for k in ('int','rim','flat'):MATS[k]=['bit',{}]
used={k.split('.',1)[1] for k in G};[MATS.pop(k) for k in list(MATS) if k not in used and k not in('flat','int')]
USE={m[1].get(z) for m in MATS.values() for z in('map','normalMap')}|set(H['lamps'].values());USE.discard(None);USE.discard('')
for f in sorted(USE):H['tex'][f]=put(open(TX+'/'+f+'.webp','rb').read())
H['auto']=1;H['gta']=1;H['one']=0
if A1 is A2:H['one']=1
H['srgb']=sorted(SR);j=json.dumps(H,separators=(',',':')).encode();j+=b' '*((-len(j))%4);open(OUT,'wb').write(b'SPM1'+struct.pack('<I',len(j))+j+blob);print(dict(tot),'grup',len(H['groups']),'tekstur',len(USE),os.path.getsize(OUT))
