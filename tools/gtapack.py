# Model W1 z paczki GTA V (yft/ytd) na plik .bin gry. Użycie: python -I tools/gtapack.py tools/yft.py folder_z_yft folder_tekstur wynik
import sys,struct,json,os,importlib.util as u
sp=u.spec_from_file_location('yft',sys.argv[1]);y=u.module_from_spec(sp);sp.loader.exec_module(y);U=struct.unpack_from
P,TX,OUT=sys.argv[2:5];R=y.Res(P+'/mw1_hi.yft');Q=y.Res(P+'/mw1.yft');info=json.load(open(TX+'/info.json'))
def avg(n):v=info.get((n or '').lower()+'.dds');return tuple(v[2:5]) if v else (60,60,60)
TAIL={'taillight_ems_gradient':'tail','taillight_c_op15':'brk','emissive_rect_spec':'lens','reflector_taillight_lighter_mp':'refl','dashboard':'dash','carbon_main':'carbon','int_fabric_dm':'fab','int_fabric_bm':'fab2','alcantara_main':'alc','seatbelt_1':'belt','tire_tex':'tyre','brakes_04_dm':'disc'}
SKIP={'white_ems_transparent_op15','orange_ems_round_op15','w1_buttons_trsp','script_rt_dials_race','glass_interior','blue_ems_rect'}
W=(255,255,255)
def cls(s):
    t=[(x or '').lower() for x in s['tx']];a,sp=t[0],t[-1]
    if a in SKIP or a=='' or 'plate' in ''.join(t[2:3]):return None
    if 'mw1_sign_1' in t:return 'paint',W,.3,.3
    if a in TAIL:return TAIL[a],W,.5,0
    if a=='glass':return 'glass',W,.1,0
    if a=='vehicle_generic_smallspecmap':
        d=[v for v in s['v'] if v[0]==2 and v[1] in(4,7)];return ('rim',W,.3,.8) if d and d[0][1]==4 else ('flat',(236,92,10),.32,.1)
    c=avg(a);q={'metal_ext':(.2,.25),'alu_spec':(.34,.9),'plastic_spec_3':(.55,0),'carbon_mesh_shader_spec':(.38,.1),'leather_spec':(.7,0),'dinghyblack_spec':(.5,.2),'vehicle_generic_smallspecmap':(.4,.1)}.get(sp,(.5,0))
    return ('flat',c,*q)
G={}
def add(x,g,s,pre,f,fn=None):
    c=cls(s)
    if not c:return
    n,col,ro,me=c;L=g['L'];A=g['vd'];st=g['st'];V=[]
    for j in range(g['nv']):
        a=A+j*st;p=U('<3f',x.d,a+L['pos'][0]);m=U('<3f',x.d,a+L['nrm'][0]);k=x.d[a+L['c0'][0]]/255 if n not in('glass','lens','tail','brk') else 1;t=U('<2f',x.d,a+L['t0'][0]);l=sum(v*v for v in m)**.5 or 1
        V.append((*f(p),*f([v/l for v in m],True),*t,*(int(v*(.25+.75*k)) for v in col),int(ro*255),int(me*255)))
    I=U('<%dH'%g['ni'],x.d,g['ip']);B={}
    for i in range(0,len(I)-2,3):
        T=I[i:i+3]
        if T[0]==T[1] or T[1]==T[2] or T[0]==T[2]:continue
        k=fn(n,[V[v] for v in T]) if fn else n
        q,mp=B.setdefault(k,(G.setdefault(pre+k,{'v':[],'i':[]}),{}))
        for v in T:
            if v not in mp:mp[v]=len(q['v']);q['v'].append(V[v])
            q['i'].append(mp[v])
WZ,WR=-.205,.34;up=WR-WZ;yc=(1.33-1.35)/2
def body(p,n=False):return (p[0],p[2],-p[1]) if n else (p[0],p[2]+up,-(p[1]-yc))
def wheel(p,n=False):return (-p[0],p[2],-p[1])
def split(n,T):
    z=sum(v[2] for v in T)/3
    return 'clear' if n=='glass' and abs(z)>1.5 else n
def run(x,lod,pre):
    D=x.p(0x30);SH=y.shaders(x,x.p(D+0x10))
    for g in y.geos(x,D,lod):add(x,g,SH[g['sh']],pre,body,split)
    return SH
SH=run(R,0,'hi.');run(Q,2,'lo.')
c=R.p(R.p(R.p(R.p(0xF0)+0x10)+0xD0)+8*4);d=R.p(c+0xA0)
for g in y.geos(R,d,0):
    k={38:'cal',39:'hub',40:'hub'}.get(g['sh'])
    add(R,g,SH[g['sh']],'f.',wheel,(lambda n,T,k=k:k) if k else (lambda n,T:'rim' if n=='flat' else n))
blob=bytearray();H={'groups':{},'tex':{},'info':{'wb':2.68,'wx':[.845,.82],'r':[WR,WR]},'one':1,
'srgb':['carbon','dash','fab','fab2','alc','belt','tyre','disc','refl'],
'mats':{'flat':['bit'],'hub':['bit'],'cal':['st',{'color':0xd8560a,'roughness':.35,'metalness':.1}],'rim':['st',{'color':0x4a4c50,'roughness':.24,'metalness':.92}],
'carbon':['st',{'map':'carbon','normalMap':'carbon_n','roughness':.3,'metalness':.25,'color':0xffffff}],'fab':['st',{'map':'fab','roughness':.9}],'fab2':['st',{'map':'fab2','roughness':.9}],'alc':['st',{'map':'alc','roughness':.95}],'belt':['st',{'map':'belt','roughness':.85}],
'refl':['st',{'map':'refl','roughness':.25,'color':0xffffff}],'dash':['ba',{'map':'dash'}],'tyre':['st',{'map':'tyre','normalMap':'tyre_n','roughness':.86,'color':0xffffff}],'disc':['st',{'map':'disc','roughness':.4,'metalness':.7}]}}
def put(b):
    while len(blob)%4:blob.append(0)
    o=len(blob);blob.extend(b);return [o,len(b)]
for name,q in G.items():
    v=q['v'];ix=q['i'];neg=0
    for t in range(0,min(len(ix),9000),3):
        a,b,c=(v[ix[t+j]] for j in range(3));e=[b[i]-a[i] for i in range(3)];f=[c[i]-a[i] for i in range(3)];n=(e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]);neg+=1 if n[0]*a[3]+n[1]*a[4]+n[2]*a[5]<0 else -1
    if neg>0:
        for t in range(0,len(ix),3):ix[t+1],ix[t+2]=ix[t+2],ix[t+1]
    X=bytearray();N=bytearray();T=bytearray();K=bytearray()
    for a in v:
        X+=struct.pack('<3f',*a[:3]);N+=struct.pack('<4b',*(int(max(-1,min(1,x))*127) for x in a[3:6]),0);T+=struct.pack('<2e',*(max(-60000,min(60000,z)) for z in a[6:8]));K+=bytes(max(0,min(255,z)) for z in a[8:11])+b'\xff'+bytes(a[11:13])+b'\0\0'
    H['groups'][name]={'n':len(v),'t':len(ix)//3,'p':put(X),'nn':put(N),'u':put(T),'c':put(K),'i':put(struct.pack('<%dI'%len(ix),*ix))}
    print(name,len(v),len(ix)//3,neg>0,[[round(f(a[i] for a in v),2) for i in range(3)] for f in(min,max)])
for k,f in {'carbon':'carbon_main','carbon_n':'carbon_main_n','dash':'dashboard','fab':'int_fabric_dm','fab2':'int_fabric_bm','alc':'alcantara_main','belt':'seatbelt_1','tyre':'tire_tex','tyre_n':'tire_nrm','disc':'brakes_04_dm','refl':'reflector_taillight_lighter_mp'}.items():H['tex'][k]=put(open(TX+'/'+f+'.webp','rb').read())
j=json.dumps(H,separators=(',',':')).encode();j+=b' '*((-len(j))%4);open(OUT,'wb').write(b'SPM1'+struct.pack('<I',len(j))+j+blob);print(os.path.getsize(OUT))
