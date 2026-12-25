# Przerabia otwarty bank dźwięków Assetto Corsa na plik gry. Użycie: python -I tools/bankpack.py ev.py bank GUIDs.txt nazwa_auta wynik
import sys,struct,re,json,array,math,importlib.util as u
sp=u.spec_from_file_location('ev',sys.argv[1]);ev=u.module_from_spec(sp);sp.loader.exec_module(ev);f=struct.unpack_from
bank,gu,car,out=sys.argv[2:6];d,O=ev.load(bank)
i=d.find(b'FSB5');_,ns,sh,nt,ds,m=f('<6I',d,i+4);assert m==2;nb=i+60+sh;data=nb+nt;q=i+60;SM=[]
for s in range(ns):
    w=f('<Q',d,q)[0];q+=8;nx=w&1;ch=[1,2,6,8][(w>>5)&3];hz={8:44100,9:48000}[(w>>1)&15]
    while nx:z=f('<I',d,q)[0];q+=4+((z>>1)&0xffffff);nx=z&1
    a=nb+f('<I',d,nb+4*s)[0];SM.append((d[a:d.index(b'\0',a)].decode('latin1'),((w>>7)&0x7ffffff)*32,w>>34,hz,ch))
MAX=float(sys.argv[6]) if len(sys.argv)>6 else 6
blob=bytearray();smp={}
def sample(k,loop):
    if (k,loop) in smp:return smp[k,loop]
    n,o,c,hz,ch=SM[k];a=array.array('h');a.frombytes(d[data+o:data+o+c*ch*2]);L=int(MAX*hz)
    if loop and c>L*1.4: # długie stałe nagranie: typowy wycinek, zapętlony przejściem o stałej mocy
        X=int(.25*hz);st=hz//2;blk=[math.sqrt(sum(v*v for v in a[j*ch:(j+st)*ch:7])/(st*ch/7)) for j in range(0,c-st,st)];avg=sum(blk)/len(blk);W=int((L+X)/st)+1
        j=min(range(1,max(2,len(blk)-W)),key=lambda j:abs(sum(blk[j:j+W])/W-avg)+sum(abs(b-avg) for b in blk[j:j+W])/W*.5)*st
        r=a[j*ch:(j+L)*ch];t=a[(j+L)*ch:(j+L+X)*ch]
        for x in range(X):
            g=math.sin(x/X*math.pi/2);h=math.cos(x/X*math.pi/2)
            for y in range(ch):r[x*ch+y]=max(-32768,min(32767,int(r[x*ch+y]*g+t[x*ch+y]*h)))
        a=r
    p=len(blob);blob.extend(a.tobytes());e=[p,len(a)//ch,hz,ch,n];smp[k,loop]=len(smp);S_.append(e);return smp[k,loop]
S_=[];EV={};W={k:v for k,v in O['wav'].items()}
WB={a:x['wav'] for a,x in O['inst'].items() if x['kind']=='WAIT'}
def curves(o,P,props):return [[P[p],t,[[round(v,4) for v in y[:3]] for y in O['crv'][c]]] for ob,p,c,t in O['ctl'] if ob==o and p in P and props(t) and c in O['crv']]
def fx(k,P):
    r=[]
    for e,(t,p) in O['fx'].items():
        if e.hex() not in O['bus'][k]['b']:continue
        t>>=24;v=[f('<f',p,8+8*j)[0] for j in range((len(p)-4)//8)]
        if t==3:r.append(['lp',v[0],v[1],curves(e,P,lambda t:t==1000)])
        elif t==5:r.append(['hp',v[0],v[1],[]])
        elif t==28:r.append(['eq']+v[:5])
        elif t!=27:print('  pominięty efekt',t,[round(x,2) for x in v[:8]])
    return r
raw=open(bank,'rb').read() if 0 else None
for l in open(gu,encoding='utf-8-sig'):
    m=re.match(r'(\{.*?\}) event:/cars/'+car+r'/(\w+)',l.strip())
    if not m or m[2] in('door','horn','bodywork','wheel'):continue
    b=O['evt'].get(ev.guid(m[1]))
    if not b:continue
    P={k:v[0] for k,v in O['prm'].items() if k in b};I={};
    for bb,pn in [(O['tl'][t],None) for t in O['tl'] if t in b]+[(O['pml'][k][0],P[k]) for k in P if k in O['pml']]:
        for a in O['inst']:
            j=bb.find(a)
            if j>=0:
                e=I.setdefault(a,[])
                if pn:s,n=f('<ff',bb,j+16);e.append([pn,round(s,3),round(s+n,3)])
    L=[];B={}
    for a,rg in I.items():
        x=O['inst'][a];ws=x['wav'] if x['kind']=='WAIT' else [w for g in x['pl'] for w in WB.get(g,[])];lp=x['loop']!=0
        ks=[sample(W[w],lp) for w in ws if w in W]
        if not ks:continue
        c=x['bus'];chain=[]
        while c in O['bus'] and c not in chain:chain.append(c);c=O['bus'][c]['par']
        for c in chain:
            if c.hex()[:6] not in B:B[c.hex()[:6]]=[round(f('<f',bytes.fromhex(O['bus'][c]['b']),len(O['bus'][c]['b'])//2-16)[0],2),curves(c,P,lambda t:t==0),fx(c,P)]
        L.append(dict(s=ks,r=rg,v=round(x['vol'],2),p=round(x['pitch'],3),l=int(lp),k=x['root'] if x['ap'] in P else 0,a=P.get(x['ap']),c=curves(a,P,lambda t:t in(0,4)),b=[c.hex()[:6] for c in chain]))
    if L:EV[m[2]]=dict(i=L,b=B);print(m[2],len(L),'instr.',B and [ (k,v[0],len(v[1]),v[2]) for k,v in B.items()])
M=max(O_:=[len(v) for v in EV.values()])
j=json.dumps(dict(ev=EV,s=S_),separators=(',',':')).encode();j+=b' '*(-len(j)%4);open(out,'wb').write(b'SPS1'+struct.pack('<I',len(j))+j+blob);print(len(S_),'próbek',len(blob)//1048576,'MB',[s[4] for s in S_])
