# ===== PROSTOKĄTNY ŚWIAT Z PRZESUNIĘTYM ŚRODKIEM: WS x WD wokół (WX, WZ); inne mapy zostają kwadratem wokół zera =====
import re as _re
sub("let WS=540,ctlData","let WS=540,WD=540,WX=0,WZ=0,RD=2000,ctlData")
sub("clamp((x/WS+.5)*ctlS|0,0,ctlS-1),j=clamp((z/WS+.5)*ctlS|0","clamp(((x-WX)/WS+.5)*ctlS|0,0,ctlS-1),j=clamp(((z-WZ)/WD+.5)*ctlS|0")
sub("g.setTransform(S/WS,0,0,S/WS,S/2,S/2)","g.setTransform(S/WS,0,0,S/WD,S/2-WX*S/WS,S/2-WZ*S/WD)")
sub("tramData=new Uint8Array(512*512)","TRS=WS>5e3?1024:512;tramData=new Uint8Array(TRS*TRS)");sub("new T.DataTexture(tramData,512,512,","new T.DataTexture(tramData,TRS,TRS,")
sub("function trample(x,z,r=1.9){let i=(x/WS+.5)*512,j=(z/WS+.5)*512,","let TRS=512\nfunction trample(x,z,r=1.9){let i=((x-WX)/WS+.5)*TRS,j=((z-WZ)/WD+.5)*TRS,")
sub("X>511||Y>511||hypot(a,b)>r)continue;let k=Y*512+X","X>=TRS||Y>=TRS||hypot(a,b)>r)continue;let k=Y*TRS+X")
# shadery: wS i hW niosą rozmiar i środek
sub("wS:{value:540}","wS:{value:new T.Vector4(540,540,0,0)}");sub("hW:{value:new T.Vector2(540,2)}","hW:{value:new T.Vector4(540,540,0,0)}")
sub("uniform vec4 Lk;uniform float snowA,lev,wS,hk;","uniform vec4 Lk,wS;uniform float snowA,lev,hk;")
sub("uniform float time,L,far,lev,wS;","uniform float time,L,far,lev;uniform vec4 wS;")
sub("max(abs(wP.x),abs(wP.z))-wS*.5","max(abs(wP.x-wS.z)-wS.x*.5,abs(wP.z-wS.w)-wS.y*.5)")
_n=s.count("wP.xz/wS+.5")+s.count("root/wS+.5");assert _n>=5,_n
s=s.replace("wP.xz/wS+.5","(wP.xz-wS.zw)/wS.xy+.5").replace("root/wS+.5","(root-wS.zw)/wS.xy+.5")
sub("uniform vec2 hW;","uniform vec4 hW;")
sub("float n=hW.y-1.;vec2 q=clamp((p/hW.x+.5)*n,vec2(0.),vec2(n-.001))","vec2 n=vec2(textureSize(hT,0))-1.;vec2 q=clamp(((p-hW.zw)/hW.xy+.5)*n,vec2(0.),n-.001)")
sub("U.hW.value.set(m.ws,m.gn)","U.hW.value.set(RW,RD,WX,WZ)")
sub("WS=U.wS.value=i>4?RW:540;","WS=i>4?RW:540;WD=i>4?RD:540;if(i<5)WX=WZ=0;U.wS.value.set(WS,WD,WX,WZ);")
# daleki teren
sub("k=clamp((r-(level>5?WS*.72:WS>540?1080:300))/1500,0,1)","k=clamp((WD!==WS&&level>5?hypot(max(0,abs(x-WX)-WS/2),max(0,abs(z-WZ)-WD/2))-420:r-(level>5?WS*.72:WS>540?1080:300))/1500,0,1)")
sub("R=3300,hs=WS/2,w=t=>Math.sign(t)*(hs*abs(t)*1.15+(R-hs*1.148)*Math.pow(abs(t),3))","ww=(t,hs)=>Math.sign(t)*(hs*abs(t)*1.15+(max(3300,hs*1.15+1500)-hs*1.148)*Math.pow(abs(t),3)),oe=(x,z)=>max(abs(x-WX)-WS/2,abs(z-WZ)-WD/2)")
sub("let x=w(i/n*2-1),z=w(j/n*2-1),inn=max(abs(x),abs(z));P.push(x,landH(x,z)-(inn<hs-8?7:inn<hs+1?.9:0),z)","let x=WX+ww(i/n*2-1,WS/2),z=WZ+ww(j/n*2-1,WD/2),inn=oe(x,z);P.push(x,landH(x,z)-(inn<-8?7:inn<1?.9:0),z)")
sub("every(k=>max(abs(P[k*3]),abs(P[k*3+2]))<hs-12)","every(k=>oe(P[k*3],P[k*3+2])<-12)")
sub("if(abs(t.x)>WS/2-20||abs(t.z)>WS/2-20)continue","if(abs(t.x-WX)>WS/2-20||abs(t.z-WZ)>WD/2-20)continue")
sub("new T.PlaneGeometry(WS,WS,GEO?GEO.gn-1:tier?440:300,GEO?GEO.gn-1:tier?440:300);g.rotateX(-PI/2)","new T.PlaneGeometry(WS,WD,GEO?GEO.gn-1:tier?440:300,GEO?GEO.gr-1:tier?440:300);g.rotateX(-PI/2);g.translate(WX,0,WZ)")
sub("max(abs(s.p.x),abs(s.p.z))>max(380,WS/2)","max(abs(s.p.x-WX)-max(380,WS/2),abs(s.p.z-WZ)-max(380,WD/2))>0")
sub("{let e=level>4?WS/2:260;DV.pos.x=clamp(DV.pos.x,-e,e);DV.pos.z=clamp(DV.pos.z,-e,e)}","{let e=level>4?WS/2:260,f=level>4?WD/2:260;DV.pos.x=clamp(DV.pos.x,WX-e,WX+e);DV.pos.z=clamp(DV.pos.z,WZ-f,WZ+f)}")
sub("c.x=clamp(c.x,45-RW/2,RW/2-45);c.z=clamp(c.z,45-RW/2,RW/2-45)","c.x=clamp(c.x,WX+45-RW/2,WX+RW/2-45);c.z=clamp(c.z,WZ+45-RD/2,WZ+RD/2-45)",2)
sub("surfMap[(clamp(p.z,-RW/2+1,RW/2-1)+RW/2|0)*RW+(clamp(p.x,-RW/2+1,RW/2-1)+RW/2|0)]","surfMap[(clamp(p.z-WZ,-RD/2+1,RD/2-1)+RD/2|0)*RW+(clamp(p.x-WX,-RW/2+1,RW/2-1)+RW/2|0)]")
# mapa: cała, w prawdziwych proporcjach
sub("S=GEO?2600:1600;e.width=e.height=S;let g=e.getContext('2d');g.setTransform(S/RW,0,0,S/RW,S/2,S/2)","S=GEO?RW>5e3?3900:2600:1600;e.width=S;e.height=S*RD/RW;let g=e.getContext('2d');g.setTransform(S/RW,0,0,S/RW,S/2-WX*S/RW,e.height/2-WZ*S/RW)")
sub("m=big?min(W*.92,H*.92):min(246,H*.325),u=big?W/2:W-m/2-22","m=big?level>4?min(W*.94,H*.92*RW/RD):min(W*.92,H*.92):min(246,H*.325),mh=big&&level>4?m*RD/RW:m,u=big?W/2:W-m/2-22")
sub("c.save();c.translate(u,v);rect(-m/2-3,-m/2-3,m+6,m+6,bg)","c.save();c.translate(u,v);rect(-m/2-3,-mh/2-3,m+6,mh+6,bg)")
sub("X=big?0:me.x,Z=big?0:me.z;c.beginPath();c.rect(-m/2,-m/2,m,m);c.clip();c.translate(-X*f,-Z*f);c.drawImage(mapDraw(),-RW/2*f,-RW/2*f,RW*f,RW*f)","X=big?WX:me.x,Z=big?WZ:me.z;c.beginPath();c.rect(-m/2,-mh/2,m,mh);c.clip();c.translate(-X*f,-Z*f);c.drawImage(mapDraw(),(WX-RW/2)*f,(WZ-RD/2)*f,RW*f,RD*f)")
sub("let m=big?min(W*.92,H*.92):216,","let m=big?min(W*.94,H*.92*RW/RD):216,mh=m*RD/RW,")
sub("big?c.rect(-m/2,-m/2,m,m):c.arc(0,0,m/2,0,7)","big?c.rect(-m/2,-mh/2,m,mh):c.arc(0,0,m/2,0,7)")
sub("cx=big?0:c_.x,cz=big?0:c_.z","cx=big?WX:c_.x,cz=big?WZ:c_.z")
sub("c.drawImage(im,(-RW/2-cx)*z,(-RW/2-cz)*z,RW*z,RW*z)","c.drawImage(im,(WX-RW/2-cx)*z,(WZ-RD/2-cz)*z,RW*z,RD*z)")
sub("let u=RW/1600;","let u=RD/1600;");sub("L>RW*.075&&","L>min(RW,RD)*.075&&")
# wczytanie: dane zapisane względem środka
sub("let E={l,ws:D.ws,gn:g,H,c:D.ws/(g-1),...GX[l],names:D.names,poi:D.poi.map(([x,z,t])=>({x:x/10,z:z/10,t})),","GOX=D.wx||0;GOZ=D.wz||0;let E={l,ws:D.ws,wd:D.wd||D.ws,wx:GOX,wz:GOZ,gn:g,gr:gR_,H,c:D.ws/(g-1),...GX[l],names:D.names,poi:D.poi.map(([x,z,t])=>({x:x/10+GOX,z:z/10+GOZ,t})),")
sub("g=D.gn,b=new DataView(b64(D.h)),q=new Int32Array(g*g),o=0,H=new Float32Array(g*g)\nfor(let j=0;j<g;j++)","g=D.gn,gR_=D.gr||g,b=new DataView(b64(D.h)),q=new Int32Array(g*gR_),o=0,H=new Float32Array(g*gR_)\nfor(let j=0;j<gR_;j++)")
sub("function gRead(b,hd,f){","let GOX=0,GOZ=0\nfunction gRead(b,hd,f){");sub("p.push([a[i]/10,a[i+1]/10]);o.push(f(h,p))","p.push([a[i]/10+GOX,a[i+1]/10+GOZ]);o.push(f(h,p))")
sub("B.parts=R(-n,8).map(q=>({x:q[0]/10,z:q[1]/10,","B.parts=R(-n,8).map(q=>({x:q[0]/10+GOX,z:q[1]/10+GOZ,")
sub("B.p=R(n,2).map(q=>[q[0]/10,q[1]/10]);let m=a[i++];B.rc=R(m,5).map(q=>({x:q[0]/10,z:q[1]/10,","B.p=R(n,2).map(q=>[q[0]/10+GOX,q[1]/10+GOZ]);let m=a[i++];B.rc=R(m,5).map(q=>({x:q[0]/10+GOX,z:q[1]/10+GOZ,")
sub("E.tr.push([a[i]/10,a[i+1]/10,","E.tr.push([a[i]/10+GOX,a[i+1]/10+GOZ,")
sub("RW=l>5?m.ws:m.rw;","RW=l>5?m.ws:m.rw;RD=l>5?m.wd:RW;WX=l>5?m.wx:0;WZ=l>5?m.wz:0;")
sub("{lx:RW/2-45,lz:RW/2-45,roads:RR","{lx:RW/2-45,lz:RD/2-45,roads:RR")
sub("new T.DataTexture(m.H,m.gn,m.gn,","new T.DataTexture(m.H,m.gn,m.gr,")
sub("u=clamp((x+RW/2)/G.c,0,n-1e-4),v=clamp((z+RW/2)/G.c,0,n-1e-4)","u=clamp((x-WX+RW/2)/G.c,0,n-1e-4),v=clamp((z-WZ+RD/2)/G.c,0,G.gr-1-1e-4)")
sub("let [a,b,c,d]=gBox(p),h=RW/2-1;a=max(a,-h);b=min(b,h);c=max(c,-h);d=min(d,h);","let [a,b,c,d]=gBox(p),h=RW/2-1,hz=RD/2-1;a=max(a,WX-h);b=min(b,WX+h);c=max(c,WZ-hz);d=min(d,WZ+hz);")
sub("let n=RW,M=surfMap=GEO.surf=new Uint8Array(n*n),ix=(x,z)=>{let i=x+n/2|0,j=z+n/2|0;return i<0||j<0||i>=n||j>=n?-1:j*n+i}","let n=RW,nd=RD,ox=n/2-WX,oz=nd/2-WZ,M=surfMap=GEO.surf=new Uint8Array(n*nd),ix=(x,z)=>{let i=x+ox|0,j=z+oz|0;return i<0||j<0||i>=n||j>=nd?-1:j*n+i}")
sub("let nb=GEO.near=new Uint8Array((n/20)**2),m=n/20;","let m=Math.ceil(n/20),mz=Math.ceil(nd/20),nb=GEO.near=new Uint8Array(m*mz);")
sub("let a=((b.x+n/2)/20|0)+i,e=((b.z+n/2)/20|0)+j;if(a>=0&&e>=0&&a<m&&e<m)","let a=((b.x+ox)/20|0)+i,e=((b.z+oz)/20|0)+j;if(a>=0&&e>=0&&a<m&&e<mz)")
sub("nb[clamp((z+n/2)/20|0,0,m-1)*m+clamp((x+n/2)/20|0,0,m-1)]","nb[clamp((z+oz)/20|0,0,mz-1)*m+clamp((x+ox)/20|0,0,m-1)]")
sub("let i=x+RW/2|0,j=z+RW/2|0;return i<0||j<0||i>=RW||j>=RW?0","let i=x-WX+RW/2|0,j=z-WZ+RD/2|0;return i<0||j<0||i>=RW||j>=RD?0")
sub("add(p,y0){let C=GEO.c,h=RW/2,cut=Drape.cut,[a,b,c,d]=gBox(p),i0=Math.floor((a+h)/C),i1=Math.floor((b+h)/C),j0=Math.floor((c+h)/C),j1=Math.floor((d+h)/C)","add(p,y0){let C=GEO.c,h=RW/2-WX,hz=RD/2-WZ,cut=Drape.cut,[a,b,c,d]=gBox(p),i0=Math.floor((a+h)/C),i1=Math.floor((b+h)/C),j0=Math.floor((c+hz)/C),j1=Math.floor((d+hz)/C)")
sub("let Z=j*C-h,r=j0===j1","let Z=j*C-hz,r=j0===j1")
sub("if(max(abs(x),abs(z))>RW/2-6||vnJS","if(abs(x-WX)>RW/2-6||abs(z-WZ)>RD/2-6||vnJS")
sub("abs(t.x)<RW/2-15&&abs(t.z)<RW/2-15","abs(t.x-WX)<RW/2-15&&abs(t.z-WZ)<RD/2-15")
sub("surfMap[(c.z+RW/2|0)*RW+(c.x+RW/2|0)]","surfMap[(c.z-WZ+RD/2|0)*RW+(c.x-WX+RW/2|0)]")
# lej po wybuchu w siatce terenu
_a=s.index("function dig(x,z,r){");_b=s.index("a.needsUpdate=true}",_a);d_=s[_a:_b]
for a,b in (("n=tier?441:301,s=WS/(n-1),R2=r*2+s","n=GEO?GEO.gn:tier?441:301,nz=GEO?GEO.gr:n,s=WS/(n-1),R2=r*2+s"),("(z+WS/2-R2)/s","(z-WZ+WD/2-R2)/s"),("j<=min(n-1,Math.ceil((z+WS/2+R2)/s))","j<=min(nz-1,Math.ceil((z-WZ+WD/2+R2)/s))"),("(x+WS/2-R2)/s","(x-WX+WS/2-R2)/s"),("(x+WS/2+R2)/s","(x-WX+WS/2+R2)/s")):
    assert d_.count(a)==1,a;d_=d_.replace(a,b)
s=s[:_a]+d_+s[_b:]
# park, drogi, zalew: siatka od rogu mapy
_a=s.index("function parkCarve(E){");_b=s.index("steep=(x,z)=>",_a);p_=s[_a:_b];assert p_.count("j<g;")==1 and p_.count("h=E.ws/2")==1 and p_.count("z=j*E.c-h")==1
s=s[:_a]+p_.replace("j<g;","j<E.gr;").replace("h=E.ws/2","h=E.ws/2-E.wx,hz=E.wd/2-E.wz").replace("z=j*E.c-h","z=j*E.c-hz")+s[_b:]
_a=s.index("function roadFlat(E){");_b=s.index("// ===== ZALEW",_a);p_=s[_a:_b]
for a,b,n in (("h=E.ws/2,","h=E.ws/2-E.wx,hz=E.wd/2-E.wz,gr=E.gr,",1),("v=clamp((z+h)/C,0,g-1.001)","v=clamp((z+hz)/C,0,gr-1.001)",1),("g*g","g*gr",5),("(w.b[2]+h)/C","(w.b[2]+hz)/C",1),("j<=min(g-1,Math.ceil((w.b[3]+h)/C))","j<=min(gr-1,Math.ceil((w.b[3]+hz)/C))",1),("j*C-h","j*C-hz",3),("(z-Rm+h)/C","(z-Rm+hz)/C",1),("j<=min(g-1,Math.floor((z+Rm+h)/C))","j<=min(gr-1,Math.floor((z+Rm+hz)/C))",1)):
    assert p_.count(a)==n,(a,p_.count(a));p_=p_.replace(a,b)
s=s[:_a]+p_+s[_b:]
_a=s.index("function lakeCarve(E){");_b=s.index("function lakeBuild",_a);p_=s[_a:_b]
for a,b in (("h=E.ws/2,","h=E.ws/2-E.wx,hz=E.wd/2-E.wz,"),("for(let j=0;j<g;j++)","for(let j=0;j<E.gr;j++)"),("z=j*E.c-h","z=j*E.c-hz")):
    assert p_.count(a)==1,a;p_=p_.replace(a,b)
s=s[:_a]+p_+s[_b:]
# granice jazdy czołgów
sub("abs(X)<L.lx&&abs(Z)<L.lz&&","abs(X-WX)<L.lx&&abs(Z-WZ)<L.lz&&")
sub("x=clamp(x,-L.lx,L.lx);z=clamp(z,-L.lz,L.lz)","x=clamp(x,WX-L.lx,WX+L.lx);z=clamp(z,WZ-L.lz,WZ+L.lz)")
sub("-L.lx+4,L.lx-4),Z=","WX-L.lx+4,WX+L.lx-4),Z=");sub("-L.lz+4,L.lz-4)","WZ-L.lz+4,WZ+L.lz-4)")
sub("abs(x)>L.lx-4||abs(z)>L.lz-4","abs(x-WX)>L.lx-4||abs(z-WZ)>L.lz-4")
sub("abs(x)>LV[level].lx-6||abs(z)>LV[level].lz-6","abs(x-WX)>LV[level].lx-6||abs(z-WZ)>LV[level].lz-6")
sub("-LV[level].lx+14,LV[level].lx-14","WX-LV[level].lx+14,WX+LV[level].lx-14")
