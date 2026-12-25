# Dźwięk diesla z pętli bez cykli (box_van) -> mods/<id>snd.bin: wolne obroty i dwie warstwy jazdy, wysokość z obrotów
# użycie: python -I tools/vanpack.py tools/awc.py plik.awc dawca_snd.bin wynik.bin
import sys,struct,json,array,math,importlib.util as u
sp=u.spec_from_file_location('awc',sys.argv[1]);A=u.module_from_spec(sp);sp.loader.exec_module(A);d,fl,E=A.load(sys.argv[2]);B=dict(E);S=[];blob=bytearray()
def add(a,hz,ch=1):S.append([len(blob),len(a)//ch,hz,ch]);blob.extend(a.tobytes());return len(S)-1
def lp(i,lv):
    o,n=B[i][0x55];a=array.array('h');a.frombytes(d[o:o+n//2*2]);hz=A.info(d,B[i])['hz'];r=math.sqrt(sum(float(x)*x for x in a[::3])/len(a[::3]));g=lv/max(1,r);F=min(len(a)//8,1500);m=len(a)-F
    k=1-math.exp(-2*math.pi*2300/hz);z=0.;b=[]
    for v in a:z+=k*(v-z);b.append(z)
    a=b;r2=math.sqrt(sum(x*x for x in a[::3])/len(a[::3]));g=lv/max(1,r2);y=[a[j]*g for j in range(m)]
    for j in range(F):w=j/F;y[j]=a[j]*g*math.sqrt(w)+a[m+j]*g*math.sqrt(1-w)
    return add(array.array('h',(int(max(-32767,min(32767,v))) for v in y)),hz)
ID,RU,NO=lp(0x9956ab3,4200),lp(0x12132c57,6800),lp(0x1547ee79,5200)
try:RX=lp(0x195308ea,6800)
except KeyError:RX=RU
L=lambda s,k,r,c,v=0:{'s':[s],'r':[['rpms',*r]],'v':v,'p':0,'l':1,'k':k,'a':'rpms','c':c,'b':['m']};SR,SF=-.254,.254
def ev(run,q):return {'i':[L(ID,1000,(0,2100),[['rpms',4,[[1150,1.,SF],[2050,0.,0.]]]],q),L(run,2000,(1100,7000),[['rpms',4,[[1150,0.,SR],[2050,1.,0.],[4800,1.15,0.]]],['throttle',4,[[0.,.42,SR],[.6,1.,0.],[1.,1.,0.]]]],q),L(NO,2100,(1100,7000),[['rpms',4,[[1200,0.,SR],[2400,1.,0.]]],['throttle',4,[[0.,0.,SR],[1.,1.,0.]]]],q-4)],'b':{'m':[0.,[],[]]}}
EV={'engine_int':ev(RU,-2),'engine_ext':ev(RX,0)}
q=open(sys.argv[3],'rb').read();n,=struct.unpack_from('<I',q,4);H=json.loads(q[8:8+n]);o0=8+n;mp={}
for k,v in H['ev'].items():
    if k.startswith(('engine','backfire')) or k=='turbo':continue
    for it in v['i']:
        for z,s in enumerate(it['s']):
            if s not in mp:o,c,hz,ch=H['s'][s][:4];mp[s]=add(array.array('h',q[o0+o:o0+o+c*ch*2]),hz,ch)
            it['s'][z]=mp[s]
    EV[k]=v
while len(blob)%4:blob.append(0)
j=json.dumps({'ev':EV,'s':S},separators=(',',':')).encode();j+=b' '*((-len(j))%4);open(sys.argv[4],'wb').write(b'SPS1'+struct.pack('<I',len(j))+j+blob);print({k:len(v['i']) for k,v in EV.items()},len(blob))
