// ===== NISZCZENIE: budynek pęka na bryły Woronoja, bryły trzymają się podpór, reszta spada jako ciała sztywne i zostaje =====
let BLD=[],bldDepth=0,BD=[],PROP=[],PG=null,dmMat=null,dmDepth=null,KTEX=null,KN=0,KD=null,kDirty=false,rubG=null,rubOn=false,RB=[],settled=new Map,brkM=null,bitS=[],bitI=0,navAt=0,navDirty=false,shAt=0,DLOG=[],dsT=0,groundAt=null
const KW=510,KR=300,RC_=.8,RN=500,RO=200
const rubAt=(x,z)=>{if(!rubOn)return 0;let u=(x+RO)/RC_-.5,v=(z+RO)/RC_-.5,i=Math.floor(u),j=Math.floor(v);if(i<0||j<0||i>RN-2||j>RN-2)return 0;u-=i;v-=j;let k=j*RN+i;return (rubG[k]*(1-u)+rubG[k+1]*u)*(1-v)+(rubG[k+RN]*(1-u)+rubG[k+RN+1]*u)*v}
const gY=(x,z)=>height(x,z)+rubAt(x,z)
function rubAdd(x,z,r,h){let a=max(0,(x-r+RO)/RC_|0),b=min(RN-1,(x+r+RO)/RC_|0),c=max(0,(z-r+RO)/RC_|0),d=min(RN-1,(z+r+RO)/RC_|0);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){let q=hypot((i+.5)*RC_-RO-x,(j+.5)*RC_-RO-z)/r;if(q>=1)continue;let k=j*RN+i;rubG[k]=clamp(rubG[k]+h*(1-q*q),-.7,3.4)}rubOn=true}
// ---- znakowanie: które trójkąty należą do którego budynku
function bldTag(G,kind,x,z,a,W,D,h,fn){if(level===5||bldDepth){return fn()}
bldDepth++;let i0=G.I.length;fn();bldDepth--;BLD.push({i0,i1:G.I.length,kind,x,z,a:a||0,W,D,h,y:height(x,z),n:BLD.length})}
{let o=cottage;cottage=function(G,x,z,a=0,w=11,d=9,h=4.6){bldTag(G,'house',x,z,a,w,d,h,()=>o(G,x,z,a,w,d,h))}}
{let o=works;works=function(G,x,z){bldTag(G,'works',x,z,0,23,14,9,()=>o(G,x,z))}}
{let o=tenement;tenement=function(G,x,z,y,W,D,h,a){bldTag(G,'ten',x,z,a,W,D,h,()=>o(G,x,z,y,W,D,h,a))}}
{let o=ruin;ruin=function(G,p,x,z,W,D,h,a){bldTag(G,'ruin',x,z,a,W,D,h,()=>o(G,p,x,z,W,D,h,a))}}
{let o=church;church=function(G,x,z,a){bldTag(G,'church',x,z,a,12,33,11,()=>o(G,x,z,a))}}
{let o=townhall;townhall=function(G,x,z,a){bldTag(G,'ten',x,z,a,20,13,11,()=>o(G,x,z,a))}}
{let o=mill;mill=function(G,x,z){bldTag(G,'mill',x,z,0,8,8,14,()=>o(G,x,z))}}
function propGroup(x,z,r,kind){if(level===5)return null;let g={x,z,r,kind,parts:[],up:true,s0:solids.length};PROP.push(g);return g}
{let o=sandbags;sandbags=function(p,x,z,a,n){let g=PG=propGroup(x,z,n*.32,'bags');o(p,x,z,a,n);PG=null;if(g)g.solid=solids.at(-1)}}
{let o=hedgehog;hedgehog=function(p,x,z){let g=PG=propGroup(x,z,.9,'hog');o(p,x,z);PG=null;if(g)g.solid=solids.at(-1)}}
function dsReset(){BLD=[];BD=[];preB=null;preN=0;preAt=0;PROP=[];PG=null;KN=0;RB=[];settled=new Map;bitS=[];bitI=0;navDirty=false;DLOG=[];dsT=0;rubOn=false;(rubG||=new Float32Array(RN*RN)).fill(0)
KD||=new Float32Array(KW*KR*4);KD.fill(0);if(!KTEX){KTEX=new T.DataTexture(KD,KW,KR,T.RGBAFormat,T.FloatType);KTEX.minFilter=KTEX.magFilter=T.NearestFilter;KTEX.generateMipmaps=false}KTEX.needsUpdate=true}
const KGL=`attribute float aK;uniform highp sampler2D kT;vec3 kqr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
vec4 kf(int n){float r=floor((aK+.5)/170.);return texelFetch(kT,ivec2(int(aK+.5-r*170.)*3+n,int(r)),0);}
`,KMV='{vec4 k0=kf(0),k1=kf(1);transformed=k0.w>.5?kqr(kf(2),position-k0.xyz)+k1.xyz:vec3(0.,-900.,0.);}\n'
function dmMats(){if(dmMat)return
dmMat=wallMat(false);let b=dmMat.onBeforeCompile;dmMat.onBeforeCompile=s=>{b(s);s.uniforms.kT={value:KTEX};s.vertexShader=KGL+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=kqr(kf(2),objectNormal);\n').replace('#include <begin_vertex>','#include <begin_vertex>\n'+KMV).replace('vWN=normal;','vWN=objectNormal;').replace('wP=transformed;','wP=position;')}
dmDepth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});dmDepth.onBeforeCompile=s=>{s.uniforms.kT={value:KTEX};s.vertexShader=KGL+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+KMV)}}
function bldBuild(G,cell){ // każdy budynek jako osobna siatka, reszta w kaflach
dmMats();{let g=new T.BufferGeometry;for(let [k,s] of [['position',3],['normal',3],['uvm',2],['color',3],['aL',1],['aK',1]])g.setAttribute(k,new T.Float32BufferAttribute(new Float32Array(3*s),s));let o=new T.Mesh(g,dmMat);o.customDepthMaterial=dmDepth;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.userData.own=1;scene.add(o)}
brkM=new T.InstancedMesh(box,instBits(),900);brkM.count=0;brkM.frustumCulled=false;brkM.castShadow=brkM.receiveShadow=true;scene.add(brkM)
let I=G.I,rest=[],p=0;for(let b of BLD){for(;p<b.i0;p++)rest.push(I[p]);if(b.i1>b.i0){b.mesh=G.part(worldMat,I.slice(b.i0,b.i1));let g=b.mesh.geometry;g.computeBoundingBox();b.box=g.boundingBox}p=b.i1}for(;p<I.length;p++)rest.push(I[p])
BLD=BLD.filter(b=>b.mesh);G.I=rest;if(rest.length)G.build(worldMat,cell)
for(let s of solids){if(s.w*s.d<9&&!(s.h>12))continue;let m=null,bd=1e9;for(let b of BLD){let q=b.box;if(s.x<q.min.x||s.x>q.max.x||s.z<q.min.z||s.z>q.max.z)continue;let d=hypot(s.x-b.x,s.z-b.z);if(d<bd){bd=d;m=b}}if(m&&bd<(m.kind==='church'?22:3))s.b=m}
for(let g of PROP)if(g.solid)g.solid.g=g}
let instBits_=null;const instBits=()=>instBits_||=new T.MeshStandardMaterial({roughness:.95})
// ---- pękanie
function hs3(i,j,k,s){let h=Math.imul(i,374761393)^Math.imul(j,668265263)^Math.imul(k,2147483647)^Math.imul(s,1274126177);h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296}
function kclip(P,nx,ny,nz,d){let o=[],cut=false,n=P.length;for(let i=0;i<n;i++){let A=P[i],B=P[(i+1)%n],a=A[0]*nx+A[1]*ny+A[2]*nz-d,b=B[0]*nx+B[1]*ny+B[2]*nz-d
if(a<=0){o.push(A);if(b>0){let t=a/(a-b),I=A.map((v,q)=>v+(B[q]-v)*t);I[8]=1;o.push(I);cut=true}}else if(b<=0){let t=a/(a-b),I=A.map((v,q)=>v+(B[q]-v)*t);I[8]=A[8];o.push(I);cut=true}}
return [o,cut]}
const THK={0:.34,1:.34,2:.13,3:.3,4:.12,5:.07,7:.5}
function fracture(b){if(b.act)return b.K;let g=b.gen||=fracG(b);while(!g.next().done);bldAct(b);return b.K}
// w tle liczy pęknięcia najbliższych budynków, po ułamku klatki, żeby pierwszy strzał nie zacinał
let preB=null,preAt=0,preN=0
function preFrac(){if(!preB){if(age<preAt||preN>16)return;preAt=age+.25;let d=75;for(let b of BLD){if(b.done)continue;let q=min(dist(b,me),lock?dist(b,lock)+15:1e9);if(q<d){d=q;preB=b}}if(!preB)return}
if(preB.done){preB=null;return}let g=preB.gen||=fracG(preB),t=performance.now();while(performance.now()-t<1.6)if(g.next().done){preB=null;preN++;break}}
function*fracG(b){let g=b.mesh.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,Uv=g.attributes.uvm.array,C=g.attributes.color.array,L=g.attributes.aL.array,ix=g.index.array
let q=b.box,sx=q.max.x-q.min.x,sy=q.max.y-max(q.min.y,b.y-.6),sz=q.max.z-q.min.z,c=clamp(Math.cbrt(b.W*b.D*min(sy,24)/400),1.5,2.7),ox=b.x-60,oy=b.y-20,oz=b.z-60,sd=b.n*7+level*131+5
let S=new Map,seedOf=(i,j,k)=>{let K=i*1048576+j*1024+k,s=S.get(K);if(!s)S.set(K,s=[(i+.5+(hs3(i,j,k,sd)-.5)*.86)*c,(j+.5+(hs3(i,j,k,sd+1)-.5)*.7)*c,(k+.5+(hs3(i,j,k,sd+2)-.5)*.86)*c,K]);return s}
let near_=(x,y,z)=>{let i=Math.floor(x/c),j=Math.floor(y/c),k=Math.floor(z/c),m=1e9,r=null;for(let a=-1;a<2;a++)for(let e=-1;e<2;e++)for(let f=-1;f<2;f++){let s=seedOf(i+a,j+e,k+f),d=(s[0]-x)**2+(s[1]-y)**2+(s[2]-z)**2;if(d<m){m=d;r=s}}return r}
let ch=new Map,LK=new Map,cell=s=>{let k=ch.get(s[3]);if(!k)ch.set(s[3],k={P:[],N:[],U:[],C:[],L:[],m:0,cx:0,cy:0,cz:0,A:0,hz:0,up:0,win:0,lk:new Set,s});return k}
let put=(k,vs,l,col,th,rl,rc)=>{ // wielokąt + grubość
let tri=(a,b2,d,nn,l2,c2)=>{for(let v of [a,b2,d]){k.P.push(v[0]+ox,v[1]+oy,v[2]+oz);let m=nn||v;k.N.push(nn?m[0]:v[3],nn?m[1]:v[4],nn?m[2]:v[5]);k.U.push(v[6],v[7]);k.C.push(c2[0],c2[1],c2[2]);k.L.push(l2)}}
let ar=0,A=vs[0];for(let i=2;i<vs.length;i++){let B=vs[i-1],D=vs[i],ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=D[0]-A[0],vy=D[1]-A[1],vz=D[2]-A[2],t=.5*hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx);if(t<1e-5)continue;tri(A,B,D,null,l,col);ar+=t;k.cx+=t*(A[0]+B[0]+D[0])/3;k.cy+=t*(A[1]+B[1]+D[1])/3;k.cz+=t*(A[2]+B[2]+D[2])/3}
k.A+=ar;k.m+=ar*(th||.03)*1.9;k.hz+=ar*abs(A[4]);if(l===6)k.win+=ar
if(!th||ar<.01)return;let nx=A[3],ny=A[4],nz=A[5],bk=vs.map(v=>[v[0]-nx*th,v[1]-ny*th,v[2]-nz*th,-nx,-ny,-nz,v[6],v[7]]),bn=[-nx,-ny,-nz]
for(let i=2;i<bk.length;i++)tri(bk[0],bk[i],bk[i-1],bn,rl,rc)
for(let i=0;i<vs.length;i++)if(vs[i][8]){let j=(i+1)%vs.length,a=vs[i],b2=vs[j],ex=b2[0]-a[0],ey=b2[1]-a[1],ez=b2[2]-a[2],l2=hypot(ex,ey,ez);if(l2<.02)continue;let rn=[(ey*nz-ez*ny)/l2,(ez*nx-ex*nz)/l2,(ex*ny-ey*nx)/l2],B2=[...b2],A2=[...a],Ab=[...bk[i]],Bb=[...bk[j]];A2[6]=Ab[6]=0;B2[6]=Bb[6]=l2;A2[7]=B2[7]=0;Ab[7]=Bb[7]=th;tri(B2,A2,Ab,rn,rl,rc);tri(B2,Ab,Bb,rn,rl,rc)}}
let poly=(vs,l,col,th)=>{let rl=l===0||l===7?LAY.brick:l,m=l===0?NATW[1]:l===7?NATW[3]:null,rc=m?[m.r*.8,m.g*.8,m.b*.8]:[col[0]*.7,col[1]*.7,col[2]*.7],F=vs.map(v=>near_(v[0],v[1],v[2]))
if(F.every(f=>f===F[0])){put(cell(F[0]),vs,l,col,th,rl,rc);return}
let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let v of vs)for(let a=0;a<3;a++){lo[a]=min(lo[a],v[a]);hi[a]=max(hi[a],v[a])}
let [i0,j0,k0]=lo.map(v=>Math.floor(v/c)-1),[i1,j1,k1]=hi.map(v=>Math.floor(v/c)+1),nn=vs[0]
for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)for(let k=k0;k<=k1;k++){let s=seedOf(i,j,k);if(abs((s[0]-nn[0])*nn[3]+(s[1]-nn[1])*nn[4]+(s[2]-nn[2])*nn[5])>c*1.9)continue
let Q=vs,cuts=[];for(let a=-2;a<3&&Q.length>2;a++)for(let e=-2;e<3&&Q.length>2;e++)for(let f=-2;f<3;f++){if(!a&&!e&&!f||abs(a)+abs(e)+abs(f)>3)continue;let t=seedOf(i+a,j+e,k+f),nx=t[0]-s[0],ny=t[1]-s[1],nz=t[2]-s[2],d=(nx*(t[0]+s[0])+ny*(t[1]+s[1])+nz*(t[2]+s[2]))/2,r=kclip(Q,nx,ny,nz,d);Q=r[0];if(r[1])cuts.push([t,nx,ny,nz,d]);if(Q.length<3)break}
if(Q.length<3)continue;let me_=cell(s);put(me_,Q,l,col,th,rl,rc);for(let [t,nx,ny,nz,d] of cuts){let on=0;for(let v of Q)if(abs(v[0]*nx+v[1]*ny+v[2]*nz-d)<1e-3*c*c)on++;if(on>1)me_.lk.add(t[3])}}}
let V3=(i)=>[P[i*3]-ox,P[i*3+1]-oy,P[i*3+2]-oz,N[i*3],N[i*3+1],N[i*3+2],Uv[i*2],Uv[i*2+1],0]
for(let i=0;i<ix.length;i+=3){let A=ix[i],B=ix[i+1],D=ix[i+2],a=V3(A),e=V3(B),f=V3(D),ux=e[0]-a[0],uy=e[1]-a[1],uz=e[2]-a[2],vx=f[0]-a[0],vy=f[1]-a[1],vz=f[2]-a[2],ar=.5*hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx);if(ar<1e-5||max(P[A*3+1],P[B*3+1],P[D*3+1])<b.y-.7)continue;let l=L[A],mn=min(hypot(ux,uy,uz),hypot(vx,vy,vz),hypot(vx-ux,vy-uy,vz-uz));if(i%24===0)yield;poly([a,e,f],l,[C[A*3],C[A*3+1],C[A*3+2]],ar>.35&&mn>.5&&N[A*3+1]>-.3?THK[l]||0:0)}
{let cs=cos(b.a),sn=sin(b.a),W=b.W/2-.3,D=b.D/2-.3,y0=20,wp=(u,v,w)=>[60+cs*u-sn*w,y0+v,60+sn*u+cs*w],quad=(p,nx,ny,nz,l,m,th,uw,vw)=>{let n=[cs*nx-sn*nz,ny,sn*nx+cs*nz],o=p.map((e,i)=>[...wp(...e),...n,[0,uw,uw,0][i],[0,0,vw,vw][i],0]),c3=[m.r,m.g,m.b];poly([o[0],o[1],o[2]],l,c3,th);poly([o[0],o[2],o[3]],l,c3,th)}
let fl=(y,l)=>quad([[-W,y,D],[W,y,D],[W,y,-D],[-W,y,-D]],0,1,0,l,NATW[l],.24,2*W,2*D),wl=(u,y,h)=>quad([[u,y,D],[u,y,-D],[u,y+h,-D],[u,y+h,D]],1,0,0,LAY.plaster,col(.36,.34,.30),.2,2*D,h)
if(b.kind==='house'){fl(.45,LAY.wood);fl(b.h-.05,LAY.wood);wl(.6,.45,b.h-.6)}
if(b.kind==='works'){fl(.7,LAY.concrete);fl(4.7,LAY.concrete);for(let u of [-3.8,3.8])wl(u,.7,8.1)}
if(b.kind==='ten'){let n=max(2,Math.round((b.h-3.6)/3.1)),fh=(b.h-3.6)/n;fl(.6,LAY.concrete);for(let i=0;i<=n;i++)fl(3.55+i*fh,i<n?LAY.wood:LAY.concrete);for(let u of [-W*.36,W*.36])wl(u,.6,b.h-.8)}}
yield;let K=[],id=new Map;for(let [k,o] of ch){if(o.A<.02||KN>=KW/3*KR-3)continue;o.k=KN++;o.i=K.length;id.set(k,o.i);K.push(o)}
let cs=cos(b.a),sn=sin(b.a);for(let o of K){let A=o.A;o.x=o.cx/A+ox;o.y=o.cy/A+oy;o.z=o.cz/A+oz;let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<o.P.length;i+=3){let dx=o.P[i]-o.x,dz=o.P[i+2]-o.z,u=dx*cs+dz*sn,w=-dx*sn+dz*cs,v=o.P[i+1]-o.y;lo[0]=min(lo[0],u);hi[0]=max(hi[0],u);lo[1]=min(lo[1],v);hi[1]=max(hi[1],v);lo[2]=min(lo[2],w);hi[2]=max(hi[2],w)}
o.lo=lo;o.hi=hi;o.r=hypot(max(-lo[0],hi[0]),max(-lo[1],hi[1]),max(-lo[2],hi[2]));o.fl=o.hz/A>.72;o.hp=22+min(90,o.m*26);o.on=true;o.gr=o.y+lo[1]<b.y+.75;o.nb=[...o.lk].map(t=>id.get(t)).filter(t=>t!==undefined)}
for(let o of K)for(let j of o.nb)if(!K[j].nb.includes(o.i))K[j].nb.push(o.i)
yield;b.K=K;b.M0=K.reduce((s,o)=>s+o.m,0)
for(let it=0;it<40;it++){let v=reachK(b),L_=K.filter(o=>!v[o.i]);if(!L_.length)break;let m=1e9,p=null;for(let o of L_)for(let e of K)if(v[e.i]){let d=(o.x-e.x)**2+(o.y-e.y)**2+(o.z-e.z)**2;if(d<m){m=d;p=[o,e]}}if(!p){L_.forEach(o=>o.gr=true);break}p[0].nb.push(p[1].i);p[1].nb.push(p[0].i)
}
yield;b.nl=Math.max(1,Math.ceil((q.max.y-b.y)/2));let c0=costs(b);for(let o of K)o.lim=max(3.6,c0[o.i]*1.2+1.7);b.S0=stories(b)
yield;for(let o of K)kSet(o,o.x,o.y,o.z,0,0,0,1,1)
let F={P:3,N:3,U:2,C:3,L:1},tot=K.reduce((s,o)=>s+o.L.length,0),G2=new T.BufferGeometry,ak=new Float32Array(tot),nm={P:'position',N:'normal',U:'uvm',C:'color',L:'aL'}
for(let f in F){let a=new Float32Array(tot*F[f]),n=0;for(let o of K){a.set(o[f],n);n+=o[f].length}yield;G2.setAttribute(nm[f],new T.BufferAttribute(a,F[f]))}
{let n=0;for(let o of K){ak.fill(o.k,n,n+o.L.length);n+=o.L.length;o.P=new Float32Array(o.P);o.N=o.U=o.C=o.L=null}}G2.setAttribute('aK',new T.BufferAttribute(ak,1))
G2.boundingSphere=new T.Sphere(V((q.min.x+q.max.x)/2,b.y+sy/2,(q.min.z+q.max.z)/2),hypot(sx,sy,sz)/2+22)
b.G2=G2;b.done=true}
function bldAct(b){b.act=true;let o=b.fm=new T.Mesh(b.G2,dmMat);o.customDepthMaterial=dmDepth;o.castShadow=o.receiveShadow=true;o.userData.own=1;scene.add(o);b.mesh.visible=false
// cele i przeszkody: zamiast pudła prawdziwe ściany z dziurami
for(let s of solids)if(s.b===b&&s.t)targets=targets.filter(t=>t!==s.t);let t=new BldHit(b);scene.add(t);targets.push(t);b.hit=t;bldSolids(b)}
class BldHit extends T.Object3D{constructor(b){super();this.b=b;this.matrixAutoUpdate=false}
raycast(rc,out){let b=this.b,q=b.box,r=rc.ray;if(!r.intersectsBox(q))return;let best=rc.far,hit=null,o=r.origin,d=r.direction
for(let k of b.K){if(!k.on)continue;let dx=k.x-o.x,dy=k.y-o.y,dz=k.z-o.z,t=dx*d.x+dy*d.y+dz*d.z;if(t<-k.r||t-k.r>best||dx*dx+dy*dy+dz*dz-t*t>k.r*k.r)continue
let P=k.P;for(let i=0;i<P.length;i+=9){let ax=P[i],ay=P[i+1],az=P[i+2],e1x=P[i+3]-ax,e1y=P[i+4]-ay,e1z=P[i+5]-az,e2x=P[i+6]-ax,e2y=P[i+7]-ay,e2z=P[i+8]-az,px=d.y*e2z-d.z*e2y,py=d.z*e2x-d.x*e2z,pz=d.x*e2y-d.y*e2x,D=e1x*px+e1y*py+e1z*pz;if(abs(D)<1e-9)continue;let tx=o.x-ax,ty=o.y-ay,tz=o.z-az,u=(tx*px+ty*py+tz*pz)/D;if(u<0||u>1)continue;let qx=ty*e1z-tz*e1y,qy=tz*e1x-tx*e1z,qz=tx*e1y-ty*e1x,v=(d.x*qx+d.y*qy+d.z*qz)/D;if(v<0||u+v>1)continue;let s=(e2x*qx+e2y*qy+e2z*qz)/D;if(s>.001&&s<best){best=s;hit=k}}}
if(hit)out.push({distance:best,point:o.clone().addScaledVector(d,best),object:this,chunk:hit})}}
function kSet(o,x,y,z,a,b,c,w,vis){let k=o.k,i=((k/170|0)*KW+(k%170)*3)*4;KD[i]=o.x;KD[i+1]=o.y;KD[i+2]=o.z;KD[i+3]=vis;KD[i+4]=x;KD[i+5]=y;KD[i+6]=z;KD[i+8]=a;KD[i+9]=b;KD[i+10]=c;KD[i+11]=w;kDirty=true}
function bldSolids(b){solids=solids.filter(s=>s.b!==b);for(let o of b.K){if(!o.on)continue;let lo=o.y+o.lo[1]-b.y,hi=o.y+o.hi[1]-b.y;if(lo>2||hi<.95||o.fl&&hi-lo<.7||o.A<.5)continue;let cs=cos(b.a),sn=sin(b.a),u=(o.lo[0]+o.hi[0])/2,w=(o.lo[2]+o.hi[2])/2;solids.push({x:o.x+u*cs-w*sn,z:o.z+u*sn+w*cs,w:max(.08,(o.hi[0]-o.lo[0])/2),d:max(.08,(o.hi[2]-o.lo[2])/2),h:hi,rot:true,cos:cs,sin:sn,b,k:o})}navDirty=true}
// ---- statyka: droga do podpory i nośność kondygnacji
function reachK(b){let v=new Uint8Array(b.K.length),q=[];for(let o of b.K)if(o.on&&o.gr){v[o.i]=1;q.push(o.i)}while(q.length){for(let j of b.K[q.pop()].nb)if(!v[j]&&b.K[j].on){v[j]=1;q.push(j)}}return v}
function costs(b){let K=b.K,c=new Float64Array(K.length).fill(1e9),H=[];for(let o of K)if(o.on&&o.gr){c[o.i]=0;H.push(o.i)}
for(let h=0;h<H.length;h++){let i=H[h],a=K[i];a.q=0;for(let j of a.nb){let e=K[j];if(!e.on)continue;let dy=e.y-a.y,dh=hypot(e.x-a.x,e.z-a.z),k=dy>.45*dh?c[i]*.88+dh*.35:c[i]+dh+max(0,-dy)*1.3;if(k<c[j]-1e-6){c[j]=k;if(!e.q){e.q=1;H.push(j)}}}if(H.length>60000)break}for(let o of K)o.q=0;return c}
function stories(b){let S=Array.from({length:b.nl},()=>[0,0,0,0]),cs=cos(b.a),sn=sin(b.a);for(let o of b.K){if(!o.on||o.fl||o.win>o.A*.7)continue;let dx=o.x-b.x,dz=o.z-b.z,u=dx*cs+dz*sn,w=-dx*sn+dz*cs,q=(u>0?1:0)+(w>0?2:0),a=max(0,Math.floor((o.y+o.lo[1]-b.y)/2)),e=min(b.nl-1,Math.floor((o.y+o.hi[1]-b.y)/2));for(let l=a;l<=e;l++)S[l][q]+=o.m/(e-a+1)}return S}
function collapse(b){let K=b.K,F=[],cs=cos(b.a),sn=sin(b.a);for(let it=0;it<14;it++){let c=costs(b),dn=[];for(let o of K)if(o.on&&c[o.i]>o.lim)dn.push([o,0,0])
if(!dn.length){let S=stories(b);for(let l=0;l<b.nl&&!dn.length;l++){let s0=b.S0[l].reduce((x,y)=>x+y,0),s=S[l].reduce((x,y)=>x+y,0);if(s0<b.M0*.012)continue;let f=S[l].map((v,q)=>b.S0[l][q]>.01?v/b.S0[l][q]:1),all=s<s0*(b.kind==='mill'||b.kind==='church'?.60:.52);let lx=(f[1]+f[3]-f[0]-f[2]),lz=(f[2]+f[3]-f[0]-f[1]);for(let o of K){if(!o.on||o.y<b.y+l*2+(all?.3:1.2))continue;let dx=o.x-b.x,dz=o.z-b.z,u=dx*cs+dz*sn,w=-dx*sn+dz*cs,q=(u>0?1:0)+(w>0?2:0);if(all||f[q]<.30)dn.push([o,-lx,-lz])}}}
if(!dn.length)break;for(let [o,lx,lz] of dn){o.on=false;let L=hypot(lx,lz)||1,k=min(1,L);F.push({o,wx:(lx*cs-lz*sn)/L*k,wz:(lx*sn+lz*cs)/L*k,it})}}
// ciężar z góry przebija stropy pod spodem
let m=F.reduce((s,f)=>s+f.o.m,0);if(m>b.M0*.16){let y=min(...F.map(f=>f.o.y));for(let o of K)if(o.on&&o.fl&&o.y<y&&o.y>b.y+1.2&&F.some(f=>hypot(f.o.x-o.x,f.o.z-o.z)<2.2)){o.on=false;F.push({o,wx:0,wz:0,it:3})}}
return F}
// ---- zdarzenie zniszczenia; identyczne u wszystkich graczy
function wreckEv(m,silent){if(level===5||!ground)return;if(pvp&&NET.host&&!silent)DLOG.push(m);let [x,y,z]=m.p,r=m.r,big=r>1.5,P=V(x,y,z),D=m.d?V(...m.d):V(),any=false
for(let b of BLD){let q=b.box;if(x<q.min.x-r||x>q.max.x+r||y<q.min.y-r||y>q.max.y+r||z<q.min.z-r||z>q.max.z+r)continue;if(!b.act&&!b.done&&KN>KW/3*KR-1400)continue;let K=fracture(b),cs=cos(b.a),sn=sin(b.a),out=[]
for(let o of K){if(!o.on)continue;let d=1e9;for(let e of m.o===undefined?[0]:[-1.7,-.85,0,.85,1.7]){let dx=x+D.z*e-o.x,dz=z-D.x*e-o.z,u=dx*cs+dz*sn,w=-dx*sn+dz*cs,v=y-o.y;d=min(d,hypot(max(o.lo[0]-u,0,u-o.hi[0]),max(o.lo[1]-v,0,v-o.hi[1]),max(o.lo[2]-w,0,w-o.hi[2])))}if(m.o!==undefined&&(o.fl||o.y+o.lo[1]>b.y+3.2))continue;if(d>r*1.5)continue;if(d<r*.42)o.hp=0;else o.hp-=m.k*(1-d/(r*1.5));if(o.win>o.A*.5&&d<r*1.3)o.hp=0;if(o.hp<=0){o.on=false;out.push(o)}}
if(!out.length)continue;any=true;let F=collapse(b),n=RB.length
for(let o of out){let v=V(o.x-x,o.y-y,o.z-z),L=v.length()||1,e=(m.o!==undefined?2:4.5)*r/(1+L*.5);v.multiplyScalar(e/L).addScaledVector(D,m.o!==undefined?4:3+r).add(rv(1.2)).add(V(0,m.o!==undefined?.4:1.8,0));chunkFall(b,o,v,rv(3.5),0,silent,L<r*.5&&o.m<.7);if(!silent)crumble(V(o.x,o.y,o.z),o)}
let y0=F.length?min(...F.map(f=>f.o.y)):0;for(let f of F){let o=f.o,h=o.y-y0;chunkFall(b,o,V(f.wx*h*.17,0,f.wz*h*.17).add(rv(.25)),V(f.wz*.17,0,-f.wx*.17).add(rv(.12)),f.it*.10+h*.012,silent)}
if(F.length&&!silent){let M=F.reduce((s,f)=>s+f.o.m,0);b.dust=max(b.dust||0,min(2.6,M*.035));let Dn=dist(b,me);if(M>6){rumble(min(1,M/60)/(1+Dn/60),M);if(Dn<70)shake=max(shake,min(.55,M*.006)/(1+Dn/22))}}
bldSolids(b);if(!b.half&&K.filter(o=>o.on).length<K.length*.6){b.half=true;let i=spinners.findIndex(s=>s.isObject3D&&hypot(s.position.x-b.x,s.position.z-b.z)<7);if(i>=0){let s=spinners[i];spinners.splice(i,1);bodyAdd({p:s.position.clone(),q:s.quaternion.clone(),c:cor8(1.2,8,.3),I:20,m:3,r:8,v:V(0,0,2),w:V(0,0,.4),t:.2,set(){s.position.copy(this.p);s.quaternion.copy(this.q)}},silent)}}}
if(big&&m.o===undefined){for(let t of [...trees,...props]){if(t.f)continue;let d=hypot(t.x-x,t.z-z);if(d<r+(t.fence?1.2:t.h<4?.8:.1)&&abs((t.y||0)-y)<3){t.f=.02;t.v=1.5+r/(1+d);t.fa=t.fence?t.fa:atan2(t.x-x,t.z-z);t.top=t.fence?1.5:t.h<3.5?1.42:1.5;falling.push(t)}}
if(!any&&y-gY(x,z)<.8)dig(x,z,r)}
for(let g of PROP)if(g.up&&hypot(g.x-x,g.z-z)<r+g.r&&y<height(g.x,g.z)+(g.kind==='pole'?9:g.kind==='lamp'?6:2.5))propBreak(g,P,r*2.6,silent)
if(any)farSoon()}
function dig(x,z,r){let h=min(.42,r*.16);rubAdd(x,z,r*.95,-h);rubAdd(x,z,r*1.7,h*.28);let a=ground.geometry.attributes.position,n=tier?441:301,s=WS/(n-1),R2=r*2+s;for(let j=max(0,Math.floor((z+WS/2-R2)/s));j<=min(n-1,Math.ceil((z+WS/2+R2)/s));j++)for(let i=max(0,Math.floor((x+WS/2-R2)/s));i<=min(n-1,Math.ceil((x+WS/2+R2)/s));i++){let k=j*n+i,X=a.getX(k),Z=a.getZ(k);if(hypot(X-x,Z-z)>R2)continue;let c=min(0,rubAt(X,Z))||max(0,rubAt(X,Z))*.0;a.setY(k,landH(X,Z)+c)}a.needsUpdate=true}
// ---- ciała sztywne: 8 naroży o podłoże i gruz
const cor8=(w,h,d)=>{let o=[];for(let i=0;i<8;i++)o.push(V(i&1?w:-w,i&2?h:-h,i&4?d:-d));return o}
function chunkFall(b,o,v,w,t,silent,dust){let cs=cos(b.a),sn=sin(b.a),c=[];for(let i=0;i<8;i++){let u=(i&1?o.hi:o.lo)[0]*.9,y=(i&2?o.hi:o.lo)[1]*.9,k=(i&4?o.hi:o.lo)[2]*.9;c.push(V(u*cs-k*sn,y,u*sn+k*cs))}
if(dust||o.win>o.A*.7){kSet(o,0,0,0,0,0,0,1,0);if(o.win>o.A*.3&&!silent)glassFx(V(o.x,o.y,o.z));if(o.m>.2)rubAdd(o.x,o.z,1.2,.10);return}
let e=[0,1,2].map(i=>o.hi[i]-o.lo[i]);bodyAdd({o,b,p:V(o.x,o.y,o.z),q:new T.Quaternion,c,r:o.r,m:max(.05,o.m),I:max(.08,(e[0]**2+e[1]**2+e[2]**2)/18),vol:o.m/1.9,v,w,t,set(){let q=this.q,p=this.p;kSet(this.o,p.x,p.y,p.z,q.x,q.y,q.z,q.w,1)}},silent)}
function bodyAdd(B,silent){B.t||=0;B.sl=0;B.age=0;if(silent||RB.length>850){B.p.x+=R(-1.5,1.5);B.p.z+=R(-1.5,1.5);let n=V(0,1,0),a=R(0,6.28);B.q.premultiply(new T.Quaternion().setFromAxisAngle(V(cos(a),0,sin(a)),R(1.2,1.8)));settle(B,true);return}RB.push(B)}
const sKey=(x,z)=>Math.floor(x/4)*1000+Math.floor(z/4)
function settle(B,snap){if(snap){let lo=1e9;for(let c of B.c){let v=c.clone().applyQuaternion(B.q);lo=min(lo,v.y)}B.p.y=gY(B.p.x,B.p.z)-lo-.06}B.set();B.y=B.p.y;if(B.vol){let r=clamp(B.r*.95,.9,2.2),h=clamp(B.vol*2.1/(r*r*1.57),.02,.55);B.rh=h;B.rr=r;rubAdd(B.p.x,B.p.z,r,h)}let k=sKey(B.p.x,B.p.z),l=settled.get(k);if(!l)settled.set(k,l=[]);l.push(B);B.key=k}
function wake(B,v){let l=settled.get(B.key),i=l?l.indexOf(B):-1;if(i<0)return;l.splice(i,1);if(B.rh)rubAdd(B.p.x,B.p.z,B.rr,-B.rh*.8);B.v.copy(v);B.w.set(R(-2,2),R(-2,2),R(-2,2));B.sl=0;B.age=0;B.t=0;RB.push(B)}
const _r=V(),_cr=V(),_vv=V(),_dq=new T.Quaternion
function bodyStep(B,h){B.v.y-=9.81*h;let vL=B.v.length();if(vL>40)B.v.multiplyScalar(40/vL);B.p.addScaledVector(B.v,h);let W=B.w,q=B.q;_dq.set(W.x*h*.5,W.y*h*.5,W.z*h*.5,0).multiply(q);q.x+=_dq.x;q.y+=_dq.y;q.z+=_dq.z;q.w+=_dq.w;q.normalize()
let g0=gY(B.p.x,B.p.z);if(B.p.y-B.r>g0+.3)return 0;let nx=gY(B.p.x-.5,B.p.z)-gY(B.p.x+.5,B.p.z),nz=gY(B.p.x,B.p.z-.5)-gY(B.p.x,B.p.z+.5),nl=1/hypot(nx,1,nz),ny=nl;nx=clamp(nx*nl,-.7,.7);nz=clamp(nz*nl,-.7,.7);let pen=0,hit=0,im=1/B.m,iI=1/(B.I*B.m)
for(let c of B.c){_r.copy(c).applyQuaternion(q);let d=g0-((_r.x*nx+_r.z*nz)/ny)-(B.p.y+_r.y);if(d<=0)continue;pen=max(pen,d);let vx=B.v.x+W.y*_r.z-W.z*_r.y,vy=B.v.y+W.z*_r.x-W.x*_r.z,vz=B.v.z+W.x*_r.y-W.y*_r.x,vn=vx*nx+vy*ny+vz*nz;if(vn>=0)continue;hit=max(hit,-vn)
let cx=_r.y*nz-_r.z*ny,cy=_r.z*nx-_r.x*nz,cz=_r.x*ny-_r.y*nx,j=-(1+(vn<-2?.12:0))*vn/(im+(cx*cx+cy*cy+cz*cz)*iI)*.5,tx=vx-vn*nx,ty=vy-vn*ny,tz=vz-vn*nz,tl=hypot(tx,ty,tz),f=tl>1e-4?min(.75*j,tl/(im+_r.lengthSq()*iI)*.5)/tl:0,Jx=j*nx-tx*f,Jy=j*ny-ty*f,Jz=j*nz-tz*f
B.v.x+=Jx*im;B.v.y+=Jy*im;B.v.z+=Jz*im;W.x+=(_r.y*Jz-_r.z*Jy)*iI;W.y+=(_r.z*Jx-_r.x*Jz)*iI;W.z+=(_r.x*Jy-_r.y*Jx)*iI}
if(pen>0){B.p.y+=min(.12,pen*.45);W.multiplyScalar(1-2.2*h);B.v.x*=1-.8*h;B.v.z*=1-.8*h}return hit}
function dsStep(dt){if(level===5||!ground)return;preFrac();if(BLD.length&&!RB.length&&!bitS.some(b=>!b.d)&&!BLD.some(b=>b.dust>0)){pushRub(dt);dsFlush();return}
dsT=min(.05,dsT+dt);let h=1/90,n=0;while(dsT>=h&&n<5){dsT-=h;n++;for(let i=RB.length-1;i>=0;i--){let B=RB[i];if(B.t>0){B.t-=h;continue}B.age+=h;let hit=bodyStep(B,h);if(hit>2.5&&!(B.hx>age)){B.hx=age+.35;thud(B,hit)}
if(B.v.lengthSq()<.10&&B.w.lengthSq()<.16&&hit<.6||B.age>9){B.sl+=h;if(B.sl>.22||B.age>9){RB[i]=RB[RB.length-1];RB.pop();settle(B);continue}}else B.sl=0}}
for(let B of RB){for(let o of [me,...bots]){if(o.wait)continue;let dx=B.p.x-o.x,dz=B.p.z-o.z;if(abs(dx)>7||abs(dz)>7)continue;let cs=cos(o.a),sn=sin(o.a),u=dx*cs-dz*sn,w=dx*sn+dz*cs,top=o.body.position.y+o.fit.deck+(hypot(u,w)<1.7?.8:.1),r=B.r*.45;if(abs(u)<o.fit.w+r&&abs(w)<o.fit.l+r&&B.p.y-r<top){let pu=o.fit.w+r-abs(u),pw=o.fit.l+r-abs(w);if(B.p.y>o.body.position.y+1.1&&B.v.y<-.5){B.v.y*=-.18;B.v.x+=dx*.9;B.v.z+=dz*.9;B.p.y=max(B.p.y,top+r*.8);if(B.m>.8&&!(o.dbT>age)){o.dbT=age+.5;if(o===me){shake=max(shake,.25);boomAt(B.p,.14)}if(o===me||!pvp||o.ai)modDeal(null,o,[[5,18],[3,12]])}}
else{let s=pu<pw?[Math.sign(u)*pu,0]:[0,Math.sign(w)*pw],X=s[0]*cs+s[1]*sn,Z=-s[0]*sn+s[1]*cs;B.p.x+=X;B.p.z+=Z;let v=velOf(o);B.v.x+=X*3-sin(o.a)*v*.25;B.v.z+=Z*3-cos(o.a)*v*.25}}}B.set()}
for(let b of bitS){if(b.d)continue;b.v.y-=9.8*dt;b.p.addScaledVector(b.v,dt);b.r+=dt*b.v.length()*1.5;let g=gY(b.p.x,b.p.z)+b.s*.4;if(b.p.y<g){b.p.y=g;if(b.v.y<-1.5){b.v.y*=-.3;b.v.x*=.6;b.v.z*=.6}else b.d=1}bitSet(b)}if(bitS.length)brkM.instanceMatrix.needsUpdate=true
for(let b of BLD)if(b.dust>0){b.dust-=dt;let k=min(1,b.dust);for(let i=0;i<2;i++)if(Math.random()<dt*46*k){let a=b.a,u=R(-.6,.6)*b.W,w=R(-.6,.6)*b.D,x=b.x+u*cos(a)-w*sin(a),z=b.z+u*sin(a)+w*cos(a);emit(0,V(x,gY(x,z)+R(.3,3.5),z),V((x-b.x)*.35+R(-1,1),R(.4,2),(z-b.z)*.35+R(-1,1)),{s0:R(1.4,2.4),s1:R(5,9),life:R(3.5,8),c:isSnow()?0xc4c4c4:0x8b8782,a:.5,dr:.9,up:.08,fs:6})}}
pushRub(dt);dsFlush()}
function dsFlush(){if(kDirty){KTEX.needsUpdate=true;kDirty=false;if(performance.now()>shAt){farSoon()}}
if(navDirty&&K&&NAV&&age>navAt){navAt=age+3;navDirty=false;navBuild()}}
function farSoon(){shAt=performance.now()+(tier>2?160:350);if(farLight)farLight.shadow.needsUpdate=true}
// czołgi rozpychają i ugniatają gruz, łamią drobne przeszkody
function pushRub(dt){for(let o of [me,...bots]){if(o.wait||!o.hp)continue;let v=velOf(o),av=abs(v);if(av<.7)continue;let f=dir(o.a),s=Math.sign(v),n=0
if(settled.size)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){let l=settled.get(sKey(o.x+i*4,o.z+j*4));if(l)for(let B of [...l]){let dx=B.p.x-o.x,dz=B.p.z-o.z,k=(dx*f.x+dz*f.z)*s,w=dx*cos(o.a)-dz*sin(o.a);if(B.m>4||k<o.fit.l-1.2||k>o.fit.l+B.r*.5+.2||abs(w)>o.fit.w+.2||n>3)continue;n++;let e=min(1,1.2/B.m);wake(B,V(f.x*v*.8*e+cos(o.a)*Math.sign(w)*1.1,R(.4,1.4)*e,f.z*v*.8*e-sin(o.a)*Math.sign(w)*1.1));if(o.own){speed*=1-min(.05,B.m*.02);if(av>3&&Math.random()<.3)rattle(B.p)}}}
if(rubOn)for(let e of [-1,1])for(let q of [-1.8,1.8]){let x=o.x+f.x*q+cos(o.a)*e*o.fit.offset,z=o.z+f.z*q-sin(o.a)*e*o.fit.offset;if(rubAt(x,z)>.35)rubAdd(x,z,1.1,-dt*.16)}
for(let g of PROP)if(g.up&&g.kind!=='hog'&&abs(g.x-o.x)<9&&abs(g.z-o.z)<9){let c=mtv(tankRect(o,o.x+f.x*s*.35,o.z+f.z*s*.35),{x:g.x,z:g.z,w:g.kind==='bags'?g.r:.25,d:.3,cos:1,sin:0});if(c&&av>1){propBreak(g,V(o.x-f.x*s,g.kind==='bags'?height(g.x,g.z)-.4:height(g.x,g.z)+1,o.z-f.z*s),2+av*.35);if(o.own)speed*=g.kind==='bags'?.8:.93}}}}
function propBreak(g,p,k,silent){if(!g.up)return;g.up=false;if(g.solid){solids=solids.filter(s=>s!==g.solid);if(g.solid.t)targets=targets.filter(t=>t!==g.solid.t);navDirty=true}
for(let q of g.wires||[]){q.o.setMatrixAt(q.i,_m.makeScale(0,0,0));q.o.instanceMatrix.needsUpdate=true}
if(g.lamp)for(let e of g.lamp)e.visible=false;let P=g.parts,one=g.kind==='pole'||g.kind==='lamp'
if(one){let a=P[0];if(!a)return;let pos=V(),q=new T.Quaternion,s=V();a.m.decompose(pos,q,s);let rel=P.map(e=>a.m.clone().invert().multiply(e.m)),base=new T.Matrix4,sc=s.clone(),L=s.y/2,v=pos.clone().sub(p).setY(0).normalize();bodyAdd({p:pos,q,c:cor8(.12,L,.12),I:L*L/3,m:.4,r:L,v:v.clone().multiplyScalar(k*.35),w:V(v.z,0,-v.x).multiplyScalar(.5+k*.12),set(){base.compose(this.p,this.q,sc);P.forEach((e,i)=>{e.o.setMatrixAt(e.i,_m.multiplyMatrices(base,rel[i]));e.o.instanceMatrix.needsUpdate=true})}},silent);return}
for(let e of P){let pos=V(),q=new T.Quaternion,s=V();e.m.decompose(pos,q,s);let h=e.o.geometry.boundingBox||(e.o.geometry.computeBoundingBox(),e.o.geometry.boundingBox),x=h.max.x*s.x,y=h.max.y*s.y,z=h.max.z*s.z,v=pos.clone().sub(p),L=v.length()||1;v.multiplyScalar(k/(L*(1+L*.35))).add(V(R(-.5,.5),k*.22,R(-.5,.5)));bodyAdd({p:pos,q,c:cor8(x,y,z),I:max(.02,(x*x+y*y+z*z)/3),m:g.kind==='hog'?.3:.06,r:hypot(x,y,z),v,w:rv(3),set(){e.o.setMatrixAt(e.i,_m.compose(this.p,this.q,s));e.o.instanceMatrix.needsUpdate=true}},silent)}
if(!silent)for(let i=0;i<8;i++)puff(V(g.x+R(-1,1),height(g.x,g.z)+R(.2,1),g.z+R(-1,1)),rv(1.4,.8),R(.5,1),0x9a8767,1.3)}
// ---- drobny gruz, pył, dźwięk
function bitSet(b){_q.setFromEuler(_eu.set(b.r,b.r*.7+b.e,b.r*.4));brkM.setMatrixAt(b.i,_m.compose(b.p,_q,_s.set(b.s,b.s*.55,b.s*.7)))}
const _eu=new T.Euler
function brickBit(p,v,s,c){let i=bitI++%900,b=bitS[i]={i,p:p.clone(),v,s,r:R(0,6),e:R(0,6),d:0};brkM.setColorAt(i,c);brkM.count=min(900,bitI);brkM.instanceColor.needsUpdate=true}
function crumble(p,o){let n=min(12,3+o.m*4|0),br=new T.Color(.21,.10,.07),pl=new T.Color(.36,.33,.28);for(let i=0;i<n;i++)brickBit(p.clone().add(rv(.6)),rv(3.2,2).add(V(0,2.2,0)),R(.07,.26),(Math.random()<.6?br:pl).clone().multiplyScalar(R(.7,1.25)));for(let i=0;i<4;i++)emit(0,p.clone().add(rv(.6)),rv(2,1),{s0:R(.6,1.1),s1:R(2.4,4.2),life:R(1.6,3.6),c:isSnow()?0xc9c9c9:0x94908a,a:.52,dr:1.5})}
function glassFx(p){for(let i=0;i<9;i++)emit(2,p.clone().add(rv(.5)),rv(3,2),{s0:.018,l:.05,life:R(.4,.9),c:0xbfd8e6,a:.5,g:9});sfx('glass',.5,p,t=>(Math.random()-.5)*Math.exp(-t*9)*(.4+.6*sin(t*31000*(1+.3*sin(t*90)))),.32)}
function sfx(k,len,p,f,vol){if(!audio||!playing)return;let d=hypot(p.x-me.x,p.z-me.z),n=performance.now(),q=sfx[k]||0;if(n-q<45)return;sfx[k]=n;let s=audio.createBufferSource(),g=audio.createGain(),a=audio.createStereoPanner();s.buffer=buffer(k,len,f);s.playbackRate.value=R(.85,1.18);g.gain.value=vol/(1+(d/28)**1.3);a.pan.value=d<6?0:sin(yaw-atan2(me.x-p.x,me.z-p.z))*.7;s.connect(g);g.connect(a);a.connect(master);s.start()}
function thud(B,v){if(B.m<.12)return;sfx('thud',.5,B.p,t=>sin(t*(330-t*260))*Math.exp(-t*11)*.6+(Math.random()-.5)*Math.exp(-t*20)*.7,min(.6,B.m*v*.035));if(Math.random()<.4)emit(0,V(B.p.x,gY(B.p.x,B.p.z)+.2,B.p.z),rv(1.4,.4),{s0:.6,s1:R(1.8,3.4),life:R(1.4,2.8),c:isSnow()?0xd2d2d2:0x918d86,a:.4,dr:1.6})}
function rattle(p){sfx('rattle',.22,p,t=>(Math.random()-.5)*Math.exp(-t*16)*(sin(t*140)>0?1:.3),.22)}
function rumble(v,M){if(!audio||!playing)return;let lo=0,s=audio.createBufferSource(),g=audio.createGain();s.buffer=buffer('collapse',4,t=>{lo=.965*lo+.035*(Math.random()*2-1);return Math.tanh(lo*7*(1+.7*sin(t*23+sin(t*7)*4)))*min(1,t*5)*Math.exp(-t*.95)+(Math.random()<.004?R(-.6,.6)*Math.exp(-t):0)});s.playbackRate.value=clamp(1.25-M*.003,.75,1.25);g.gain.value=v*.95;s.connect(g);g.connect(master);s.start()}
// ---- wejścia: pocisk w teren lub budynek, taran ściany
function sendWreck(o,m){m.p=m.p.map(r2);if(m.d)m.d=m.d.map(r2);m.r=r2(m.r);m.k=r2(m.k);if(!pvp){wreckEv(m);return}m.t='dm';o.ai?NET.hostMsg(m,o.id):NET.send(m)}
function shellWreck(s,h,d){let mm=fleet[s.o.type].mm/120,am=s.am,b=h.obj?.b||null,q=[[.85,60],[1.35,95],[2.5,130]][am];if(!b&&h.unit&&h.unit.hp!==undefined&&am<2)return;if(!b&&am===0&&h.chunk===undefined&&!h.box&&h.p0)return
sendWreck(s.o,{p:h.point.toArray(),r:q[0]*mm,k:q[1]*mm,d:d.toArray()})}
function wallRam(o,v,s,m){let b=s.b;if(!b||pvp&&!o.own&&!o.ai)return false;let f=dir(o.a),c=-(v*f.x*m.nx+v*f.z*m.nz);if((o.rwT||0)>age)return c>.05;if(c<.02)return false;let ms=ph(o)[0],E=.5*ms*c*c,hard=c<1.9||s.k&&E<s.k.m*22;if(hard){if(age-(o.psT||0)>.25)o.psS=age;o.psT=age;if(age-o.psS<.7)return false;o.psS=age}o.rwT=age+.14
let sg=Math.sign(v),x=o.x+f.x*sg*(o.fit.l+.25),z=o.z+f.z*sg*(o.fit.l+.25);if(abs(-f.x*m.nx-f.z*m.nz)<.5){x=o.x-m.nx*(o.fit.w+.2);z=o.z-m.nz*(o.fit.w+.2)}
sendWreck(o,{p:[x,height(o.x,o.z)+1.25,z],r:1.7,k:80+c*11,d:[f.x*sg,0,f.z*sg],o:1});let l=hard?0:clamp(260/(E+260),.05,.5)*.5;if(o.own){speed*=1-l;shake=max(shake,.2);boomAt(o.body.position,.2)}else o.sp*=1-l;return !pvp||NET.host}
