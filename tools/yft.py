# Czytnik modeli GTA V (.yft/.ytd, zwykły kontener RSC7)
import struct,zlib
U=struct.unpack_from
class Res:
    def __init__(s,p):
        r=open(p,'rb').read();m,s.ver,sf,gf=U('<4sIII',r);assert m==b'RSC7',m
        def sz(f):
            return (0x200<<(f&15))*((f>>27&1)+((f>>26&1)<<1)+((f>>25&1)<<2)+((f>>24&1)<<3)+((f>>17&127)<<4)+((f>>11&63)<<5)+((f>>7&15)<<6)+((f>>5&3)<<7)+((f>>4&1)<<8))
        s.sz=(sz(sf),sz(gf));d=zlib.decompressobj(-15);s.d=d.decompress(r[16:]);s.v=s.sz[0]
    def o(s,p):
        k=p>>28;a=p&0xfffffff
        return a if k==5 else a+s.v if k==6 else None
    def p(s,a):return s.o(U('<Q',s.d,a)[0])
    def str(s,a):
        return s.d[a:s.d.index(b'\0',a)].decode('latin1') if a else ''
    def lst(s,a):
        q=s.p(a);n=U('<H',s.d,a+8)[0];return [s.p(q+8*i) for i in range(n)] if q is not None else []
SEM=['pos','bw','bi','nrm','c0','c1']+['t%d'%i for i in range(8)]+['tan','bin'];FM={1:'2e',2:'f',3:'4e',5:'2f',6:'3f',7:'4f',8:'4B',9:'4B',10:'4b'}
def bones(r,sk):
    q=r.p(sk+0x20);n=U('<H',r.d,sk+0x5e)[0];o=[]
    for i in range(n):
        a=q+80*i;o.append(dict(q=U('<4f',r.d,a),t=U('<3f',r.d,a+16),s=U('<3f',r.d,a+32),par=U('<h',r.d,a+0x32)[0],name=r.str(r.p(a+0x38))))
    return o
def shaders(r,sg):
    q=r.p(sg+0x10);n=U('<H',r.d,sg+0x18)[0];o=[]
    for i in range(n):
        a=r.p(q+8*i);pp=r.p(a);c=r.d[a+16];h,=U('<I',r.d,a+8);f,=U('<I',r.d,a+0x18);tx=[];vals=[]
        for j in range(c):
            t=r.d[pp+16*j];d=r.p(pp+16*j+8)
            if t==0:tx.append(r.str(r.p(d+0x28)) if d is not None else None)
            elif d is not None:vals.append([round(v,3) for v in U('<4f',r.d,d)])
        o.append(dict(h=h,f=f,b=r.d[a+17],tx=tx,v=vals))
    return o
def geos(r,dr,lod=0):
    a=r.p(dr+0x50+8*lod)
    if a is None:return
    for m in r.lst(a):
        gp=r.p(m+8);n,=U('<H',r.d,m+0x10);sm=r.p(m+0x20);bd,=U('<I',r.d,m+0x28);mask,=U('<H',r.d,m+0x2c)
        for i in range(n):
            g=r.p(gp+8*i);vb=r.p(g+0x18);ib=r.p(g+0x38);ni,=U('<I',r.d,g+0x58);st,=U('<H',r.d,vb+8);vc,=U('<I',r.d,vb+0x18);vd=r.p(vb+0x10);de=r.p(vb+0x30);fl,dst=U('<IH',r.d,de);ty,=U('<Q',r.d,de+8);ip=r.p(ib+0x10)
            L={};o=0
            for k in range(16):
                if fl>>k&1:
                    f=FM[(ty>>(4*k))&15];L[SEM[k]]=(o,f);o+=struct.calcsize('<'+f)
            bp=r.p(g+0x68);bn,=U('<H',r.d,g+0x72)
            yield dict(sh=U('<H',r.d,sm+2*i)[0] if sm is not None else 0,bone=bd>>24,skin=(bd>>8)&255,mask=mask,nv=vc,st=st,vd=vd,L=L,ni=ni,ip=ip,ids=list(U('<%dH'%bn,r.d,bp)) if bp is not None and bn else None)
def texs(r,a=0):
    q=r.p(a+0x30);n,=U('<H',r.d,a+0x38);o={}
    for i in range(n):
        t=r.p(q+8*i);w,h,dp,s=U('<4H',r.d,t+0x50);o[r.str(r.p(t+0x28))]=(w,h,U('<I',r.d,t+0x58)[0],r.d[t+0x5d],r.p(t+0x70),s)
    return o
