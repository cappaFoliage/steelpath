# ===== WYSOKOŚĆ W ZDERZENIACH (2.24.1): pojazd na wiadukcie nie blokuje przejazdu pod nim =====
sub("function carHit(c,nx,nz,p,o,share",r'''// dwa pojazdy na różnych poziomach; z odległością próg rośnie, żeby zwykłe wzniesienie nie liczyło się jako most
const yOf=o=>o.dyn?.y??o.y??o.body?.position.y??0
const hApart=(a,b,D=0)=>abs(yOf(a)-yOf(b))>max(2.6,min(4.2,D*.12))
function carHit(c,nx,nz,p,o,share''')
sub("if(hypot(o.x-c.x,o.z-c.z)>6)continue;let q=mtv(carBox(c),carBox(o))","if(hypot(o.x-c.x,o.z-c.z)>6||hApart(o,c))continue;let q=mtv(carBox(c),carBox(o))")
sub("if(b===o||b.wait||hypot(b.x-x,b.z-z)>R0+5)continue;let m=mtv(T,tankRect(b,b.x,b.z))","if(b===o||b.wait||hypot(b.x-x,b.z-z)>R0+5||hApart(b,o))continue;let m=mtv(T,tankRect(b,b.x,b.z))")
# ruch uliczny: skrzyżowanie i auto przed maską
sub("D=hypot(dx,dz);if(D>42)continue;let f=dir(o.a),os=","D=hypot(dx,dz);if(D>42||hApart(o,c,D))continue;let f=dir(o.a),os=")
sub("if(D>see+6||c.byp===o)continue","if(D>see+6||c.byp===o||hApart(o,c,D))continue")
# rywale i radiowozy
sub("if(abs(dx)>60||abs(dz)>60)continue;let a=dx*f.x+dz*f.z,oo=","if(abs(dx)>60||abs(dz)>60||hApart(o,c,hypot(dx,dz)))continue;let a=dx*f.x+dz*f.z,oo=")
sub("if(k>0&&k<7+c.u*.9&&abs(s)<2.5){let w=s>0","if(k>0&&k<7+c.u*.9&&abs(s)<2.5&&!hApart(o,c,k)){let w=s>0")
sub("!c.wreck&&dist(c,p)<7.5)","!c.wreck&&dist(c,p)<7.5&&!hApart(c,p))")
# tunel aerodynamiczny za innym autem i słupki pod mostem
sub("if(a>4&&a<26&&b<1.6&&o.u>15){","if(a>4&&a<26&&b<1.6&&o.u>15&&!hApart(o,c,a)){")
sub("p.y-c.y>1.6+p.k.h[1])continue","p.y-c.y>1.6+p.k.h[1]||c.y-p.y>1.6+p.k.h[1])continue")
# --- pod wiaduktem: granicą górnej jezdni jest prawdziwa ściana przyczółka, a nie prosta przez środek mostu (dolna droga bywa przesunięta o kilka metrów)
sub("return VY>v.y-2.2||abs(-dx*v.lz+dz*v.lx)>v.lw+3.4?v.y+v.sl*s:null","return VY>v.y-2.2||(v.ab?s>v.ab[1]+2.5||s<-v.ab[0]-2.5:abs(-dx*v.lz+dz*v.lx)>v.lw+3.4)?v.y+v.sl*s:null")
sub("for(let [W,k] of [[w+3.4,0],[w+1.3,1]]){let lz_=min(VLH-1,max(lw,sIn(q,W),sIn(q,-W))),","for(let [W,k] of [[w+3.4,0],[w+1.3,1]]){let lz_=min(VLH-1,max(lw,sIn(q,W),sIn(q,-W)));if(!v.wt){v.ab||=[0,0];let j=q>0?1:0;v.ab[j]=max(v.ab[j],lz_)}let ")
# wał nie wchodzi na dolną drogę: liczy się odległość od jej osi
sub("let M=new Map;for(let q=-204;","let lowD=(X,Z)=>{if(!v.r)return abs(-(X-v.x)*v.lz+(Z-v.z)*v.lx);let m=1e9,P=v.r.p;for(let i=1;i<P.length;i++){if(abs(P[i][0]-X)>200&&abs(P[i-1][0]-X)>200)continue;m=min(m,onSeg(P[i-1],P[i],X,Z)[1])}return min(m,abs(-(X-v.x)*v.lz+(Z-v.z)*v.lx))};let M=new Map;for(let q=-204;")
sub("if(abs(-(X-v.x)*v.lz+(Z-v.z)*v.lx)<W&&hypot(X-v.x,Z-v.z)<80)return;","if(hypot(X-v.x,Z-v.z)<80&&lowD(X,Z)<W)return;")
# wysokość auta stawianego na trasie: jadący wzdłuż górnej drogi trafia na most, a nie pod niego
sub("function vdAt(x,z){",r'''const vdIn=(x,z)=>GEO?.vd?.find(v=>abs(x-v.x)<40&&abs(z-v.z)<40&&abs((x-v.x)*v.ux+(z-v.z)*v.uz)<VLH&&abs(-(x-v.x)*v.uz+(z-v.z)*v.ux)<v.w+1.1)
function spawnY(x,z,a){let v=vdIn(x,z);if(!v)return rideY(x,z);let f=dir(a);return vdUp(abs(f.x*v.ux+f.z*v.uz)>abs(f.x*v.lx+f.z*v.lz)?1e9:v.y0,()=>rideY(x,z))}
// najbliższy węzeł drogi na tym samym poziomie co auto
function carNode(c){let v=GEO?.vd?.find(v=>hypot(c.x-v.x,c.z-v.z)<60);if(!v)return nearNode(c.x,c.z);if(!v.nu){v.nu=[];v.nl=[];NODES.forEach((n,i)=>{let [s,l]=vdLocal(v,n.x,n.z);if(abs(s)<VLH+70&&abs(l)<100)(abs(s)<VLH+2&&abs(l)<1.5&&!v.r?.p.some(p=>hypot(p[0]-n.x,p[1]-n.z)<.5)?v.nu:v.nl).push(i)})}
let [s,l]=vdLocal(v,c.x,c.z),up=abs(s)<VLH&&abs(l)<v.w+1.6&&yOf(c)>v.y-2.2,b=-1,m=1e9;if(!up&&abs(s)>=VLH)return nearNode(c.x,c.z);for(let i of up?v.nu:v.nl){let n=NODES[i],d=hypot(n.x-c.x,n.z-c.z);if(d<m){m=d;b=i}}return b<0?nearNode(c.x,c.z):b}
function vdAt(x,z){''')
sub("Object.assign(c,{x,z,a,i:carN++});c.y=rideY(x,z)","Object.assign(c,{x,z,a,i:carN++});c.y=spawnY(x,z,a)")
sub("c.u=8;c.v=c.w=0;c.y=rideY(c.x,c.z)","c.u=8;c.v=c.w=0;c.dyn=null;c.y=spawnY(c.x,c.z,c.a)")
sub("c.back=c.stuck=0;c.y=rideY(c.x,c.z);","c.back=c.stuck=0;c.y=spawnY(c.x,c.z,c.a);")
sub("c.wt=0;c.y=rideY(x,z);c.rk=0","c.wt=0;c.dyn=null;c.y=spawnY(x,z,a);c.rk=0")
sub("RC.dyn=null;RC.y=rideY(RC.x,RC.z)","RC.dyn=null;RC.y=spawnY(RC.x,RC.z,RC.a)")
sub("function trafFind(c){let i=nearNode(c.x,c.z)","function trafFind(c){let i=carNode(c)")
sub("function chain(c,N,look){let i=nearNode(c.x,c.z)","function chain(c,N,look){let i=carNode(c)")
# auto z sieci po przeskoku na inne miejsce
sub("[c.x,c.z,c.a,c.u,c.st]=q;","let far_=hypot(c.x-q[0],c.z-q[1])>25;[c.x,c.z,c.a,c.u,c.st]=q;if(far_){c.dyn=null;c.y=spawnY(c.x,c.z,c.a)}")
# latarnie nie stoją na skarpie przy przyczółku, bo tam teren jest niżej niż narysowany nasyp
sub("if(at(x,z)&9||lampPts.some(l=>abs(l[0]-x)<16&&abs(l[1]-z)<16))continue;lampPts.push([x,z,-q.nx,-q.nz])","if(at(x,z)&9||X.vd?.some(v=>{let [s,l]=vdLocal(v,x,z);return abs(s)<VLH+1&&abs(l)<v.w+11})||lampPts.some(l=>abs(l[0]-x)<16&&abs(l[1]-z)<16))continue;lampPts.push([x,z,-q.nx,-q.nz])")
# ekrany akustyczne bez przerwy: przez most i nad przyczółkami
sub("for(let s=VLH+4;s<VLH+76;s+=4){let a=vdRoad(v,q*s),b=vdRoad(v,q*(s+4));if(!a||!b)continue;let o=v.w+2.3,A=[a[0]-a[3]*k*o,a[1]+a[2]*k*o],B=[b[0]-b[3]*k*o,b[1]+b[2]*k*o],","for(let s=0;s<VLH+76;s+=4){let a=vdRoad(v,q*s),b=vdRoad(v,q*(s+4));if(!a||!b)continue;let of=t=>v.w+1.12+1.18*clamp((t-VLH)/8,0,1),dk=s<VLH,o=of(s),o2=of(s+4),A=[a[0]-a[3]*k*o,a[1]+a[2]*k*o],B=[b[0]-b[3]*k*o2,b[1]+b[2]*k*o2],")
sub("y=min(geoH(...A),geoH(...B));G.at((A[0]+B[0])/2,y,","y=dk?v.y+v.sl*q*(s+2)+.12:min(geoH(...A),geoH(...B));G.at((A[0]+B[0])/2,y,")
sub("w:L/2,d:.12,rot:true,cos:(B[0]-A[0])/L,sin:(B[1]-A[1])/L})}}","w:L/2,d:.12,rot:true,cos:(B[0]-A[0])/L,sin:(B[1]-A[1])/L,...dk?{vd:v.y,vr:1}:{}})}}")
