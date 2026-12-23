// ===== JAZDA SWOBODNA: miasto, obwodnica i drogi =====
let RW=2000;HK[5]=6
LOOK[5]={cover:.36,fog:[.0006,.02,.00016]}
missions[5]=['Jazda swobodna','Miasto, obwodnica i kręta droga przez las. Policja reaguje na szybką jazdę obok radiowozu.',0xffe2b9,0x748c42,[]]
function crom(p,closed,step=9){let n=p.length,o=[],at=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];for(let i=0;i<(closed?n:n-1);i++){let a=at(i-1),b=at(i),c=at(i+1),d=at(i+2),L=hypot(c[0]-b[0],c[1]-b[1]),m=max(1,Math.round(L/step));for(let k=0;k<m;k++){let t=k/m,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}if(!closed)o.push([...p[n-1]]);else o.push([...o[0]]);return o}
let RR=(()=>{let R=[],ring=crom([[-820,-300],[-800,250],[-640,640],[-250,800],[300,790],[700,680],[830,300],[790,-150],[820,-480],[600,-760],[150,-820],[-350,-780],[-680,-640]],true,10),snap=(x,z)=>{let b=ring[0],m=1e9;for(let q of ring){let d=hypot(q[0]-x,q[1]-z);if(d<m){m=d;b=q}}return [...b]}
let grid=[-225,-135,-45,45,135,225],seq=Array.from({length:31},(_,i)=>-225+i*15);for(let g of grid){R.push({w:6,k:1,p:seq.map(t=>[g,t])});R.push({w:6,k:1,p:seq.map(t=>[t,g])})}
let S=(w,k,...p)=>{let q=crom(p,false,9);R.push({w,k,p:q});return q}
S(4.6,2,[225,45],[300,46],[430,80],[640,20],snap(812,50));let west=S(4.6,2,[-225,-45],[-300,-46],[-430,-30],[-620,-140],snap(-815,-150))
S(4.6,2,[-45,-225],[-46,-300],[-80,-430],[20,-610],snap(20,-815));S(4.6,2,[45,225],[46,300],[20,430],[95,620],snap(105,800))
let mid=west.reduce((b,q)=>hypot(q[0]+430,q[1]+30)<hypot(b[0]+430,b[1]+30)?q:b)
S(4,2,[...mid],[-475,60],[-405,150],[-520,235],[-400,320],[-530,405],[-440,500],[-560,575],snap(-640,640))
S(4.6,2,[225,-135],[300,-150],[352,-250],[400,-330]);S(4.6,2,[400,-330],[520,-350],[650,-430],snap(815,-440))
R.push({w:9.5,k:0,p:ring});return R})()
LV[5]={lx:960,lz:960,spawn:[0,0],goal:[0,0],roads:RR}
let PADX=[330,470,-385,-275] // plac: x0,x1,z0,z1
let NODES=[];const RKEY=new Map
{let id=(x,z)=>{let k=Math.round(x/3)+','+Math.round(z/3);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){let i=RKEY.get(Math.round(x/3)+a+','+(Math.round(z/3)+b));if(i!==undefined&&hypot(NODES[i].x-x,NODES[i].z-z)<3)return i}RKEY.set(k,NODES.length);NODES.push({x,z,e:[],w:0,k:0});return NODES.length-1}
for(let r of RR){let q=-1;for(let [x,z] of r.p){let i=id(x,z);NODES[i].w=max(NODES[i].w,r.w);NODES[i].k=r.k;if(q>=0&&q!==i&&!NODES[q].e.some(e=>e[0]===i)){let L=hypot(NODES[q].x-x,NODES[q].z-z);NODES[q].e.push([i,L]);NODES[i].e.push([q,L])}q=i}}
for(let n of NODES)n.j=n.e.length>2}
let JN=NODES.filter(n=>n.j)
let surfMap=null
function rideBake(){if(surfMap)return;surfMap=new Uint8Array(1e6);let set=(x,z,v)=>{let i=(x+1000)/2|0,j=(z+1000)/2|0;if(i>=0&&j>=0&&i<1000&&j<1000)surfMap[j*1000+i]=v}
for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)for(let x=-39;x<=39;x+=1)for(let z=-39;z<=39;z+=1)set(i*90+x,j*90+z,2)
for(let r of RR)for(let i=1;i<r.p.length;i++){let [a,b]=r.p[i-1],[c,d]=r.p[i],L=hypot(c-a,d-b)||1,nx=-(d-b)/L,nz=(c-a)/L;for(let s=0;s<=L;s+=1)for(let t=-r.w;t<=r.w;t+=1)set(a+(c-a)*s/L+nx*t,b+(d-b)*s/L+nz*t,1)}
for(let x=PADX[0];x<PADX[1];x++)for(let z=PADX[2];z<PADX[3];z++)set(x,z,1)}
const rideSurf=(x,z)=>{if(GEO)return geoSurf(x,z);let i=(x+1000)/2|0,j=(z+1000)/2|0;return i<0||j<0||i>999||j>999?0:surfMap[j*1000+i]}
const rideY=(x,z)=>height(x,z)+[0,.05,.15][rideSurf(x,z)]
let SG=new Map;const sgk=(x,z)=>Math.floor(x/32)*1000+Math.floor(z/32)
function sgAdd(b){let r=hypot(b.w,b.d);for(let i=Math.floor((b.x-r)/32);i<=Math.floor((b.x+r)/32);i++)for(let j=Math.floor((b.z-r)/32);j<=Math.floor((b.z+r)/32);j++){let k=i*1000+j,l=SG.get(k);l?l.push(b):SG.set(k,[b])}}
const rideSolids=(x,z)=>SG.get(sgk(x,z))||[]
const inSolid=(x,z,m=0)=>rideSolids(x,z).some(b=>{let dx=x-b.x,dz=z-b.z,c=b.rot?b.cos:1,s=b.rot?b.sin:0;return !b.low&&abs(dx*c+dz*s)<b.w+m&&abs(-dx*s+dz*c)<b.d+m})
function rideLos(ax,az,bx,bz){let L=hypot(bx-ax,bz-az),n=Math.ceil(L/5);for(let i=1;i<n;i++)if(inSolid(ax+(bx-ax)*i/n,az+(bz-az)*i/n))return false;return true}
function rideCtl(g){g.fillStyle='#ff0000';g.fillRect(-233,-233,466,466);g.fillRect(PADX[0]-2,PADX[2]-2,PADX[1]-PADX[0]+4,PADX[3]-PADX[2]+4)
for(let r of RR){for(let [w,c] of [[r.w*2+2,'#ff0000'],[r.w*2+6,'#300000']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();r.p.forEach(q=>g.lineTo(...q));g.stroke()}}
for(let i=0;i<2600;i++){let x=range(-980,980),z=range(-980,980);if(vnJS(x*.006+9,z*.006)<.5||abs(x)<250&&abs(z)<250)continue;let r=range(8,22),q=g.createRadialGradient(x,z,0,x,z,r);q.addColorStop(0,'rgba(0,90,0,.8)');q.addColorStop(1,'rgba(0,90,0,0)');g.fillStyle=q;g.fillRect(x-r,z-r,r*2,r*2)}}
let roadMat_
function roadMat(){return roadMat_??=patch(new T.MeshStandardMaterial({roughness:.9,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8,envMapIntensity:.9}),{u:{dT:U.dT,gA:U.gA},
vp:'attribute vec4 aR;varying vec4 vR;varying vec2 vQ;varying vec3 wP;',vb:'vR=aR;vQ=uv;',vw:'wP=(modelMatrix*vec4(transformed,1.)).xyz;',
fp:`uniform sampler2D dT;uniform sampler2DArray gA;varying vec4 vR;varying vec2 vQ;varying vec3 wP;float rRo;
float sg(float d,float w){float a=fwidth(d)*.8+1e-4;return (1.-smoothstep(w-a,w+a,abs(d)))*min(1.,w/a*1.2);}
float ds(float y,float p,float l){float a=fwidth(y)*.8+1e-4,k=mod(y,p);float s=smoothstep(-a,a,k)*(1.-smoothstep(l-a,l+a,k));return mix(s,l/p,smoothstep(p*.4,p*1.2,fwidth(y)*2.));}`,
col:`float ax=abs(vQ.x),W=vR.x,ty=vR.y,dj=vR.z;vec2 u=wP.xz;
float n1=texture2D(dT,u*.035).g,n2=texture2D(dT,u*.21).r,n3=texture2D(dT,u*1.3).a,n4=texture2D(dT,u*.009+.3).g;
float dc=length(cameraPosition-wP);vec3 c=mix(vec3(.052,.053,.056),vec3(.085,.083,.080),n4*.8+n1*.3);c*=.82+.3*n2;c*=1.+(n3-.5)*.9*(1.-smoothstep(12.,60.,dc));
float tr=0.;for(int i=0;i<2;i++){float lx=ty<.5?(i==0?2.6:6.6):W*.5;tr=max(tr,exp(-pow(abs(ax-lx)-.8,2.)*9.));}c*=1.-.20*tr*(.6+.6*n1);
float cr=1.-smoothstep(.0,.018,abs(texture2D(dT,u*.045+.13).r-.52));c*=1.-.35*cr*smoothstep(.45,.6,n4)*(1.-smoothstep(20.,70.,dc));
c=mix(c,c*vec3(1.25,1.2,1.1),smoothstep(W-.7,W,ax));
float mk=0.;float off=step(W+(ty<.5?4.:ty<1.5?2.2:3.),dj);
if(ty<.5){mk=max(sg(ax-.18,.07),sg(ax-(W-.75),.10));mk=max(mk,sg(ax-4.55,.07)*ds(vQ.y,12.,4.));}
else if(ty<1.5){mk=sg(ax,.07)*ds(vQ.y,6.,2.6);float zb=step(W+2.6,dj)*step(dj,W+5.4);mk=mix(mk,step(ax,W-.6)*ds(vQ.x+20.,1.,.5),zb);mk=max(mk,sg(dj-(W+6.4),.16)*step(ax,W-.5)*step(0.,vQ.x*sign(vR.w)));}
else{mk=max(sg(ax,.07)*ds(vQ.y,9.,3.),sg(ax-(W-.35),.07));}
if(ty>2.5)mk=max(sg(mod(vQ.x+1.5,3.)-1.5,.06)*step(abs(abs(vQ.y)-32.),5.),sg(ax-W+1.,.08));
mk*=ty>2.5?1.:off;mk*=.62+.38*smoothstep(.30,.55,n2+n1*.4);c=mix(c,vec3(.62,.61,.56),mk*.9);rRo=mix(.80+.14*n2-.10*tr,.62,mk);diffuseColor.rgb=c;`,
rough:'roughnessFactor=rRo;',nrm:'{float e=texture2D(dT,wP.xz*1.3).a,f=texture2D(dT,wP.xz*1.3+vec2(.004,0.)).a,g=texture2D(dT,wP.xz*1.3+vec2(0.,.004)).a;normal=normalize(normal+(viewMatrix*vec4((e-f),0.,(e-g),0.)).xyz*.55*(1.-smoothstep(8.,45.,length(vViewPosition))));}'})}
function roadMesh(){let P=[],N=[],Q=[],A=[],I=[]
RR.forEach((r,ri)=>{let p=[],y0=[.05,.045,.04][r.k]+(ri%2)*.003;for(let i=0;i<r.p.length-1;i++){let [a,b]=r.p[i],[c,d]=r.p[i+1],m=max(1,Math.ceil(hypot(c-a,d-b)/(r.k===1?5:4)));for(let k=0;k<m;k++)p.push([a+(c-a)*k/m,b+(d-b)*k/m])}p.push(r.p[r.p.length-1])
let cl=r.k===0,n=p.length,s=0,o=P.length/3,m=r.k===1?1:4
for(let i=0;i<n;i++){let a=p[i?i-1:cl?n-2:0],b=p[i<n-1?i+1:cl?1:n-1],tx=b[0]-a[0],tz=b[1]-a[1],L=hypot(tx,tz)||1;tx/=L;tz/=L;if(i)s+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
let dj=99,sg=1;for(let j of JN){let d=hypot(j.x-p[i][0],j.z-p[i][1]);if(d<dj){dj=d;sg=(j.x-p[i][0])*tx+(j.z-p[i][1])*tz>0?1:-1}}
for(let k=0;k<=m;k++){let u=(k/m*2-1)*r.w,x=p[i][0]-tz*u,z=p[i][1]+tx*u;P.push(x,height(x,z)+y0,z);let e=1.5,hx=height(x+e,z)-height(x-e,z),hz=height(x,z+e)-height(x,z-e),l=hypot(hx,2*e,hz);N.push(-hx/l,2*e/l,-hz/l);Q.push(u,s);A.push(r.w,r.k,dj,sg)}}
for(let i=0;i<n-1;i++)for(let k=0;k<m;k++){let a=o+i*(m+1)+k,b=a+m+1;I.push(a,a+1,b,b,a+1,b+1)}})
{let [x0,x1,z0,z1]=PADX,o=P.length/3,n=28,m=22;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){let x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*j/m;P.push(x,height(x,z)+.035,z);N.push(0,1,0);Q.push(x-(x0+x1)/2,z-(z0+z1)/2);A.push((x1-x0)/2,3,99,1)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){let a=o+j*(n+1)+i,b=a+n+1;I.push(a,b,a+1,b,b+1,a+1)}}
let g=new T.BufferGeometry;g.setIndex(I);for(let [k,a,s] of [['position',P,3],['normal',N,3],['uv',Q,2],['aR',A,4]])g.setAttribute(k,new T.Float32BufferAttribute(a,s))
let o=new T.Mesh(g,roadMat());o.receiveShadow=true;o.userData.own=1;scene.add(o)}
const SHOPC=[[.30,.05,.04],[.04,.10,.22],[.05,.17,.09],[.32,.22,.04],[.10,.10,.11],[.24,.09,.02]]
function office(G,x,z,W,D,h,a){let y=0;G.at(x,y,z,a);let X=W/2,Z=D/2,st=rand()*3|0,nt=period>0,l=[LAY.concrete,LAY.brick,LAY.plaster][st],c=[NATW[3].clone().multiplyScalar(range(.8,1.25)),NATW[1].clone().multiplyScalar(range(.8,1.2)),col(.42,.40,.36)][st];if(st===2)c=col(...[[.44,.41,.36],[.38,.29,.21],[.33,.36,.36],[.46,.38,.26]][rand()*4|0])
let gf=4.2,fl=max(1,Math.round((h-gf)/3.3)),H=gf+fl*3.3,tr=c.clone().multiplyScalar(st===1?1.5:.72),tl=st===1?LAY.concrete:l,S=[[[-X,0,Z],[1,0,0],W,1],[[X,0,-Z],[-1,0,0],W,1],[[X,0,Z],[0,0,-1],D,0],[[-X,0,-Z],[0,0,1],D,0]],off=(o,U,d,t,yy)=>[o[0]-U[2]*d+U[0]*t,yy,o[2]+U[0]*d+U[2]*t]
let n0=max(3,Math.round(W/2.3)),sc=SHOPC[rand()*6|0]
for(let [o,U,w,mn] of S){G.quad(o,U,[0,1,0],w,H,l,c,o[0]*.3,0);let n=max(2,Math.round(w/2.3)),s=w/n
for(let f=0;f<fl;f++){let yy=gf+f*3.3+.85,i=0;while(i<n){let k=min(n-i,1+(rand()*(nt?3:6)|0)),on=nt&&rand()<(period===2?.20:.32);let p=(t,v)=>off(o,U,.03,t,v);G.poly([p(i*s+.35,yy),p((i+k)*s-.35,yy),p((i+k)*s-.35,yy+1.75),p(i*s+.35,yy+1.75)],[[0,1],[k,1],[k,0],[0,0]],LAY.win,on?col(2,2,2):NATW[6]);i+=k}}
for(let i=0;i<=n;i++){let q=off(o,U,.07,clamp(i*s,.3,w-.3),0);G.box(q[0],i%2&&st?gf:0,q[2],U[0]?.5:.3,H-(i%2&&st?gf:0),U[0]?.3:.5,tl,tr)}
let k=max(2,Math.round(w/4.6)),e=w/k;for(let i=0;i<k;i++){let p=(t,v,d=.05)=>off(o,U,d,t,v);if(!mn&&i%2)continue;let on=nt&&rand()<.55;G.poly([p(i*e+.45,.5),p((i+1)*e-.45,.5),p((i+1)*e-.45,3.1),p(i*e+.45,3.1)],[[0,1],[2,1],[2,0],[0,0]],LAY.win,on?col(2,2,2):NATW[6])}
if(mn)G.slab(off(o,U,.1,.5,3.2),U,[-U[2],0,U[0]],w-1,.7,.28,LAY.flat,col(...sc))}
for(let f=0;f<=fl;f++)G.box(0,gf+f*3.3-.18,0,W+.44,.32,D+.44,tl,tr)
G.box(0,H,0,W+.1,1,.35,l,c);for(let s of [-1,1]){G.box(0,H,s*(Z-.1),W+.2,.9,.3,l,c);G.box(s*(X-.1),H,0,.3,.9,D+.2,l,c)}
G.box(range(-X/3,X/3),H,range(-1,1),3.4,2.6,3,LAY.concrete,tr);for(let i=0;i<3;i++)G.box(range(-X+2,X-2),H,range(-Z+2,Z-2),range(1,2),range(.8,1.4),range(1,1.8),LAY.metal,NATW[5].clone().multiplyScalar(1.1));return H}
function rideTown(G,put){
rideBake();SG=new Map;roadMesh();let lampPts=[]
let B=(x,z,W,D,h,a)=>{let ten=rand()<.2&&W<20;if(ten){h=min(h,16);tenement(G,x,z,.1,W,D,h,a)}else office(G,x,z,W,D,h,a);solidRot(x,z,W,D,h+1,a)}
for(let i=-2;i<3;i++)for(let j=-2;j<3;j++){let cx=i*90,cz=j*90,r=max(abs(i),abs(j)),hb=[0,30,17][r],pv=NATW[3].clone().multiplyScalar(1.05)
G.at(cx,0,cz,0);G.box(0,-.6,0,77.4,.74,77.4,LAY.concrete,pv);for(let s of [-1,1]){G.box(0,-.6,s*38.85,78,.76,.3,LAY.concrete,pv.clone().multiplyScalar(1.45));G.box(s*38.85,-.6,0,.3,.76,77.4,LAY.concrete,pv.clone().multiplyScalar(1.45))}
for(let s of [-1,1])for(let t of [-24,0,24]){lampPts.push([cx+t,cz+s*37.6,0,s]);if(t)lampPts.push([cx+s*37.6,cz+t,s,0])}
if(!i&&!j){townhall(G,0,-20,0);let y=.14;G.at(0,y,16,0);G.tube(0,-.5,0,5,5,1.15,LAY.ashlar,NATW[7],32);G.tube(0,.1,0,4.6,4.6,.35,LAY.flat,col(.02,.035,.04),32);G.tube(0,.4,0,.5,.4,2.4,LAY.ashlar,NATW[7],16);solidRot(0,16,9,9,1.4,0)
for(let k=0;k<34;k++){let x=range(-34,34),z=range(-34,34);if(abs(x)<14&&z<-8||hypot(x,z-16)<9)continue;plant(['oakA','ashA','oakB'][rand()*3|0],x,z,range(7,11),new T.Color(range(.8,1.1),range(.75,.95),range(.5,.7)))}continue}
if(i===2&&j===-1){ // skwer
for(let k=0;k<46;k++){let x=cx+range(-34,34),z=cz+range(-34,34);plant(['oakA','ashA','oakB','aspA'][rand()*4|0],x,z,range(8,13),new T.Color(range(.8,1.1),range(.75,.95),range(.5,.7)))}continue}
for(let [ax,s] of [[0,-1],[0,1],[1,-1],[1,1]]){let L=ax?70-26:70,t=-L/2;while(t<L/2-7){let W=range(12,24);if(L/2-t-W<9)W=L/2-t;let D=range(11.5,13),h=clamp(hb*range(.55,1.65),10,60),m=t+W/2,e=35-D/2;if(rand()<.93)ax?B(cx+s*e,cz+m,W-.1,D,h,s>0?-PI/2:PI/2):B(cx+m,cz+s*e,W-.1,D,h,s>0?0:PI);t+=W+(rand()<.15?range(4,7):0)}}
for(let k=0;k<7;k++){let x=cx+range(-16,16),z=cz+range(-16,16);plant('oakA',x,z,range(7,11),new T.Color(range(.8,1.1),range(.75,.95),range(.5,.7)))}
for(let s of [-1,1])for(let t of [-30,-12,12,30])if(rand()<.55)plant('ashA',cx+t,cz+s*36.6,range(5,7),new T.Color(.95,.85,.62))}
for(let [x,z,dx,dz] of lampPts){lamps.push({x,z,y:.4});put(cyl,0x353639,x,2.7,z,.07,5.4,.07);put(box,0x353639,x+dx*.7,5.4,z+dz*.7,dx?1.5:.08,.08,dz?1.5:.08);put(box,0x2a2927,x+dx*1.3,5.36,z+dz*1.3,dx?.7:.3,.12,dz?.7:.3);sgAdd({x,z,w:.12,d:.12,rot:true,cos:1,sin:0,low:1})}
if(period){let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(lampPts.flatMap(([x,z,a,b])=>[x+a*1.3,5.2,z+b*1.3]),3));let o=new T.Points(g,new T.PointsMaterial({map:haloMap,color:new T.Color(0xffb663).multiplyScalar(period===2?.8:.7),size:2.2,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));o.frustumCulled=false;o.userData.own=1;scene.add(o)}
// domy i zakłady przy drogach wylotowych
let free=(x,z,m)=>rdist(x,z)>m&&!solids.some(s=>abs(s.x-x)<s.w+13&&abs(s.z-z)<s.d+13)&&!(x>PADX[0]-16&&x<PADX[1]+16&&z>PADX[2]-16&&z<PADX[3]+16)
for(let r of RR){if(r.k!==2)continue;for(let i=6;i<r.p.length-6;i+=3){let [a,b]=r.p[i],[c,d]=r.p[i+1],L=hypot(c-a,d-b),s=rand()<.5?1:-1,e=r.w+range(11,17),x=a-(d-b)/L*e*s,z=b+(c-a)/L*e*s;if(rand()<.45||hypot(x,z)<345||!free(x,z,r.w<4.5?9:8))continue;let an=atan2(d-b,c-a)+(s>0?PI:0);cottage(G,x,z,an);solidRot(x,z,11.4,9.4,7,an)}}
for(let [x,z] of [[300,-250],[290,-290],[500,-290],[300,-350]])if(free(x,z,9)){works(G,x,z);solidRot(x,z,23,14,10,0)}
// barierki obwodnicy
let ring=RR[RR.length-1].p,rail=[],L0=0;for(let s of [-1,1]){let prev=null;for(let i=0;i<ring.length-1;i++){let [a,b]=ring[i],[c,d]=ring[i+1],L=hypot(c-a,d-b),nx=-(d-b)/L,nz=(c-a)/L,x=(a+c)/2+nx*s*11,z=(b+d)/2+nz*s*11;if(JN.some(j=>hypot(j.x-x,j.z-z)<22))continue
let an=atan2(d-b,c-a),y=height(x,z);put(box,0x9aa0a2,x,y+.62,z,L+.5,.30,.05,0,-an,0);put(box,0x7e8486,x,y+.62,z,L+.5,.07,.10,0,-an,0);for(let t of [-.25,.25]){let X=x+(c-a)*t,Z=z+(d-b)*t;put(box,0x6d7274,X+nx*s*.1,height(X,Z)+.35,Z+nz*s*.1,.08,.95,.12,0,-an,0)}
sgAdd({x,z,w:L/2+.3,d:.12,rot:true,cos:cos(an),sin:sin(an),low:1})}}
for(let r of RR)if(r.k===2)for(let i=4;i<r.p.length-3;i+=4)for(let s of [-1,1]){let [a,b]=r.p[i],[c,d]=r.p[i+1],L=hypot(c-a,d-b),x=a-(d-b)/L*(r.w+.9)*s,z=b+(c-a)/L*(r.w+.9)*s;if(rdist(x,z)<.5)continue;let y=height(x,z);put(box,0xd8d8d0,x,y+.5,z,.10,1,.05,0,atan2(c-a,d-b));put(box,s>0?0xb02010:0xe0e0e0,x,y+.8,z,.11,.12,.06,0,atan2(c-a,d-b))}
for(let b of solids)sgAdd(b)
// lasy
let sp=(x,z,h)=>{let n=vnJS(x*.012,z*.012),k=n<.45?['pineA','pineB'][rand()*2|0]:n<.62?['oakA','oakB'][rand()*2|0]:['aspA','aspB','ashA'][rand()*3|0];plant(k,x,z,h*(k[0]==='p'?1.25:1),new T.Color(range(.75,1.1),range(.72,.92),range(.55,.8)))}
let ok=(x,z,m)=>!(abs(x)<242&&abs(z)<242)&&!(x>PADX[0]-8&&x<PADX[1]+8&&z>PADX[2]-8&&z<PADX[3]+8)&&rdist(x,z)>m&&!inSolid(x,z,5)
for(let i=0;i<9000;i++){let x=range(-985,985),z=range(-985,985),n=vnJS(x*.006+9,z*.006);if(n<.5&&rand()<.93||!ok(x,z,5.5))continue;sp(x,z,range(9,18))}
for(let i=0;i<700;i++){let x=range(-900,900),z=range(-900,900);if(!ok(x,z,3.5))continue;plant(rand()<.6?'bushA':'bushB',x,z,range(1.1,2.9),new T.Color(range(.8,1.1),range(.7,.9),.6))}
for(let i=0;i<1500;i++){let a=range(0,6.283),r=990+range(0,1)**1.4*600,x=r*sin(a),z=r*cos(a);if(max(abs(x),abs(z))<990||vnJS(x*.008+4,z*.008)<.36)continue;sp(x,z,range(12,20))}
for(let t of trees)if(t.h>4&&abs(t.x)<985&&abs(t.z)<985)sgAdd({x:t.x,z:t.z,w:.22,d:.22,rot:true,cos:1,sin:0,low:1,tree:t})}
