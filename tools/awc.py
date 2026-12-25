# Czytnik otwartych plików dźwiękowych AWC (GTA V). Zaszyfrowane pomija.
import struct,sys,array
U=struct.unpack_from
def load(p):
    d=open(p,'rb').read();m,ver,fl,n,do=U('<IHHII'.replace('IHH','IHH'),d)
    if m!=0x54414441:raise SystemExit('AWC zaszyfrowany albo inny format: '+hex(m))
    o=16+(2*n if fl&1 else 0);S=[]
    for i in range(n):v,=U('<I',d,o+4*i);S.append((v&0x1fffffff,v>>29))
    q=o+4*n;R=[]
    for i,(id,c) in enumerate(S):
        ch={}
        for j in range(c):
            v,=U('<Q',d,q);q+=8;ch[v>>56]=(v&0xfffffff,(v>>28)&0xfffffff)
        R.append((id,ch))
    return d,fl,R
def info(d,ch):
    f=ch.get(0xFA) or ch.get(0x48)
    if not f:return None
    if 0xFA in ch:
        a=f[0];n,lp,hz,hd,ls,le,le2,pb,co=U('<IiHhHHHBB',d,a);return dict(n=n,loop=lp,hz=hz,hd=hd,ls=ls,le=le,codec=co)
    return None
IDX=[-1,-1,-1,-1,2,4,6,8]*2
ST=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767]
def adpcm(b,n):
    o=array.array('h');p=0;pr=0;ix=0
    for i in range(0,len(b)):
        if i%2048==0:
            pass
        if i%2048<4:
            if i%2048==0:ix=b[i];
            if i%2048==2:pr=U('<h',b,i)[0]
            continue
        for k in(b[i]&15,b[i]>>4):
            s=ST[ix];df=s>>3
            if k&4:df+=s
            if k&2:df+=s>>1
            if k&1:df+=s>>2
            pr=pr-df if k&8 else pr+df;pr=32767 if pr>32767 else -32768 if pr<-32768 else pr
            ix+=IDX[k];ix=0 if ix<0 else 88 if ix>88 else ix;o.append(pr)
            if len(o)>=n:return o
    return o
if __name__=='__main__':
    for p in sys.argv[1:]:
        d,fl,R=load(p);print('==',p[-60:],'flags',fl,len(R))
        for id,ch in R:
            i=info(d,ch);print('  %08x'%id,i,{hex(k):v[0] for k,v in ch.items()})
