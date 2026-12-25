# Konwerter niezaszyfrowanych modeli KN5 (Assetto Corsa) na plik .bin gry. Użycie: python -I tools/kn5pack.py folder_modu folder_kn5py folder_tekstur wynik
import sys,struct,json,importlib.util as u,os
P,R,TX,OUT=sys.argv[1:5];sp=u.spec_from_file_location('kn5',R+'/kn5.py');m=u.module_from_spec(sp);sp.loader.exec_module(m)
A=m.K(P+'/bmw_e36_m3.kn5');B=m.K(P+'/bmw_e36_m3_lod_b.kn5');C=m.K(P+'/bmw_e36_m3_lod_c.kn5')
info=json.load(open(TX+'/info.json'))
G={'Skinbody':'paint','tyres':'tyre','rim_1':'rim','Rotors':'disc','EXT_Logo':'logo','ext_plate_rear':'plate','Glass_EXT':'glass','HL_Glass':'clear','TL_Glass':'clear','TL_Glass_NM_Red':'redglass','TL_Glass_NM_Turns':'orange','HL_Glass_NM_Turns':'orange','RefracRED':'tail','RefracBRAKE':'brk','RefracTURN':'orange','RefracREVERS':'white','EXT_FrontligntCyrcle':'lens','HL_Glass_NM_Lowbeam':'lens2','HL_Glass_NM_Highbeam':'lens2','Glass_NM_Fogs':'clear'}
SKIP={'Glass_INT','Glass_Stick','EM_Lights','R_Plate_Lights','INT_Glass_Cluster','Gauges_Glass','Needles_Clear','signs_bmw_glow','INT_Cluster_EM','INT_Panel_Logo','ind_pad','INT_Seat_Logo','Caliper_Logo','TL_Glass_NM_Reverse','INT_Stitch','INT_Shifter_Stitch_Skin','Cluster_Display','E36INT_EMISSIVE_BADGE'}
def cls(k,i):
    a=k.mat[i];n=a['name']
    if n in SKIP:return None
    if n in G:return G[n],(255,255,255),.5,0
    d=a['t'].get('txDiffuse','').lower();t=(a['t'].get('txDetail') or '').lower() if a['p'].get('useDetail') else ''
    base=info.get(t or d,[0,0,60,60,60])[2:5]
    r=a['p'].get('ksDiffuse',.2);f=a['p'].get('fresnelMaxLevel',0);chrome='chrome' in t or 'chrome' in d
    g='ext' if d=='ext_ao.dds' else 'int' if d=='int_ao.dds' else 'flat'
    q=min(1,.45+r*1.6);col=tuple(int(v*q) for v in base)
    if chrome:return g,col,.16 if f>.5 else .3,1.
    if n=='Calipers':col=(26,26,28)
    if n in('EXT_Black','Exhaust_Black'):col=(6,6,7)
    return g,col,.42 if a['p'].get('ksSpecular',0)>.4 else .72,.0
def mul(a,b):return tuple(sum(a[r*4+k]*b[k*4+c] for k in range(4)) for r in range(4) for c in range(4))
I=(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1);sets={}
def add(S,g,k,n,M,o,col,ro,me):
    q=S.setdefault(g,{'v':[],'i':[]});b=len(q['v'])
    for j in range(n['nv']):
        x,y,z,a,c,d,s,t=struct.unpack_from('<8f',k.d,n['vo']+j*n['st'])
        X=x*M[0]+y*M[4]+z*M[8]+M[12]-o[0];Y=x*M[1]+y*M[5]+z*M[9]+M[13]-o[1];Z=x*M[2]+y*M[6]+z*M[10]+M[14]-o[2]
        N=(a*M[0]+c*M[4]+d*M[8],a*M[1]+c*M[5]+d*M[9],a*M[2]+c*M[6]+d*M[10]);l=(N[0]**2+N[1]**2+N[2]**2)**.5 or 1
        q['v'].append((-X,Y,-Z,-N[0]/l,N[1]/l,-N[2]/l,s,t,*col,int(ro*255),int(me*255)))
    q['i']+=[b+w for w in struct.unpack_from('<%dH'%n['ni'],k.d,n['io'])]
WH={}
def walk(k,n,M,S,flt,wh=None,path=''):
    path+='/'+n['name']
    if n['c']==1:
        M=mul(n['m'],M)
        if n['name'].startswith(('WHEEL_','__DISC_')):wh=n['name'][-2:]
        if n['name'] in('CINTURE_ON','COCKPIT_HR') or not n['act']:return
        if wh and n['name'].startswith('WHEEL_'):WH[wh]=M[12:15]
    elif n['c']==2 and n['act'] and n['ren']:
        c=cls(k,n['mat'])
        if c and flt(path,c[0],wh):
            if wh:
                if wh in('RF','RR') and S is not None and 'W' in S:add(S['W'].setdefault(wh,{}),c[0],k,n,M,WC[wh],*c[1:])
            else:add(S['B'],c[0],k,n,M,(0,0,0),*c[1:])
    for x in n['ch']:walk(k,x,M,S,flt,wh,path)
walk(B,B.root,I,{'B':{}},lambda *a:False);WC={k:WH[k] for k in('RF','RR')};print(WH)
hi={'B':{},'W':{}};lo={'B':{}}
ext={'paint','ext','flat','glass','clear','redglass','orange','tail','brk','white','lens','lens2','logo','plate'}
k_name=lambda k,p:not p.split('/')[-1].startswith(('R_Knuckles','R_Arms','R_Susp'))
walk(A,A.root,I,hi,lambda p,g,w:not w and g in ext and 'COCKPIT' not in p and not any(t in p for t in('SUSP','Suspension','Caliper','knuckle','Spring','DISC','tierod','Damper','Shock')) and k_name(A,p))
walk(B,B.root,I,hi,lambda p,g,w:bool(w) or 'COCKPIT_LR' in p or '__SUSP' in p)
walk(C,C.root,I,lo,lambda p,g,w:not w and 'COCKPIT' not in p and '__SUSP' not in p)
# ---- kokpit z pierwszej osoby: osobno kierownica, wskazówki, dźwignia i pedały
CKT={'light_interieur_GAUGES':'gau','INT_Cluster_Lights_Icons':None,'Defi_Oil_Press_Decal':'defi1','Volt_Decal':'defi2','Defi_Turbo_Decal':'defi3','INT_Steer':'steer','Material #3032':'red','rpm_emissive':'red'}
CS={k:{} for k in('ck','sw','nr','ns','sh','pd')};PV={}
def cwalk(k,n,M,part=None,inn=False):
    nm=n['name']
    if n['c']==1:
        M=mul(n['m'],M)
        if nm in('CINTURE_ON','CINTURE_OFF') or not n['act']:return
        if nm=='COCKPIT_HR':inn=True
        q={'STEER_HR':'sw','ARROW_RPM':'nr','ARROW_SPEED':'ns','SHIFT_Handle':'sh'}.get(nm)
        if inn and q:part=q;PV[q]=(M[12:15],M[8:11])
    elif n['c']==2 and n['act'] and (inn or k.mat[n['mat']]['name']=='INT_Pedals'):
        a=k.mat[n['mat']];m0=a['name'];pt=part or('pd' if m0=='INT_Pedals' else 'ck')
        if m0=='INT_Pedals':PV['pd']=((0,0,0),(0,0,1))
        c=(CKT[m0],(255,255,255),.6,0) if m0 in CKT else cls(k,n['mat'])
        if c and c[0]:add(CS[pt],c[0],k,n,M,PV[pt][0] if pt in PV else (0,0,0),*c[1:])
    for x in n['ch']:cwalk(k,x,M,part,inn)
cwalk(A,A.root,I)
zc=(WC['RF'][2]+WC['RR'][2])/2;blob=bytearray();H={'groups':{},'tex':{},'info':{}}
def put(b):
    global blob
    while len(blob)%4:blob+=b'\0'
    o=len(blob);blob+=b;return [o,len(b)]
def pack(name,q,sh):
    v=q['v'];ix=q['i'];neg=0
    for t in range(0,min(len(ix),6000),3):
        a,b,c=(v[ix[t+j]] for j in range(3));e=[b[i]-a[i] for i in range(3)];f=[c[i]-a[i] for i in range(3)];n=(e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]);neg+=1 if n[0]*a[3]+n[1]*a[4]+n[2]*a[5]<0 else -1
    if neg>0:
        for t in range(0,len(ix),3):ix[t+1],ix[t+2]=ix[t+2],ix[t+1]
    P=bytearray();N=bytearray();U=bytearray();K=bytearray();mn=[1e9]*3;mx=[-1e9]*3
    for a in v:
        p=(a[0],a[1]+sh[1],a[2]+sh[2])
        for i in range(3):mn[i]=min(mn[i],p[i]);mx[i]=max(mx[i],p[i])
        P+=struct.pack('<3f',*p);N+=struct.pack('<4b',*(int(max(-1,min(1,x))*127) for x in a[3:6]),0);U+=struct.pack('<2e',a[6],a[7]);K+=bytes(a[8:13])[:3]+b'\xff'+bytes(a[11:13])+b'\0\0'
    H['groups'][name]={'n':len(v),'t':len(ix)//3,'flip':neg>0,'p':put(P),'nn':put(N),'u':put(U),'c':put(K),'i':put(struct.pack('<%dI'%len(ix),*ix)),'box':[[round(x,3) for x in mn],[round(x,3) for x in mx]]};print(name,len(v),len(ix)//3,neg>0,H['groups'][name]['box'])
rad={w:max(abs(a[1]) for a in hi['W'][w]['tyre']['v']) for w in WC};H['info']={'wb':WC['RF'][2]-WC['RR'][2],'wx':[abs(WC[w][0]) for w in('RF','RR')],'r':[rad['RF'],rad['RR']],'h':[WC[w][1] for w in('RF','RR')]};print(H['info'])
dy=-((WC['RF'][1]-rad['RF'])+(WC['RR'][1]-rad['RR']))/2
for g,q in hi['B'].items():pack('hi.'+g,q,(0,dy,zc))
for g,q in lo['B'].items():pack('lo.'+g,q,(0,dy,zc))
for w,s in CS.items():
    for g,q in s.items():pack(w+'.'+g,q,(0,dy,zc) if w in('ck','pd') else (0,0,0))
H['info']['ck']={w:[[-p[0],p[1]+dy,-p[2]+zc],[-z[0],z[1],-z[2]]] for w,(p,z) in PV.items()};print(H['info'])
for w,s in hi['W'].items():
    for g,q in s.items():pack(('f.' if w=='RF' else 'r.')+g,q,(0,0,0))
for f in sorted(os.listdir(TX+'/webp')):H['tex'][f[:-5]]=put(open(TX+'/webp/'+f,'rb').read())
for k,f in {'gau':'signs_bmw_glow','defi1':'defi_oil_press','defi2':'defi_volts','defi3':'defi_turbo_press','steer':'steer'}.items():H['tex'][k]=put(open(TX+'/../cktex/'+f+'.dds.jpg','rb').read())
H['srgb']=['tyre','disk','bmwlogo','plate_d','gau','defi1','defi2','defi3','steer']
j=json.dumps(H,separators=(',',':')).encode();j+=b' '*((-len(j))%4);open(OUT,'wb').write(b'SPM1'+struct.pack('<I',len(j))+j+blob);print(os.path.getsize(OUT))
