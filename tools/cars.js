// ===== SAMOCHODY: powierzchnie z przekrojów, przód to -z =====
const pch=k=>z=>{let n=k.length;if(z<=k[0][0])return k[0][1];if(z>=k[n-1][0])return k[n-1][1];let i=0;while(z>k[i+1][0])i++
let s=j=>(k[j+1][1]-k[j][1])/(k[j+1][0]-k[j][0]),m=j=>{if(j<=0)return s(0);if(j>=n-1)return s(n-2);let a=s(j-1),b=s(j);return a*b<=0?0:2*a*b/(a+b)}
let h=k[i+1][0]-k[i][0],t=(z-k[i][0])/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*k[i][1]+(t3-2*t2+t)*h*m(i)+(3*t2-2*t3)*k[i+1][1]+(t3-t2)*h*m(i+1)}
const curve2=p=>{let L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));let T=L[L.length-1];let X=pch(p.map((q,i)=>[L[i]/T,q[0]])),Y=pch(p.map((q,i)=>[L[i]/T,q[1]]));return u=>[X(u),Y(u)]}
const CARS=[
{id:'w1',name:'McLaren W1',info:['V8 4,0 l biturbo, hybryda','1275 KM','350 km/h','1,4 t'],wb:2.68,z0:-2.40,z1:2.235,rf:.334,rr:.355,tf:.265,tr:.335,wx:[.86,.845],Ra:[.372,.392],
w:[[-2.40,.52],[-2.33,.74],[-2.2,.88],[-1.95,.965],[-1.55,1.0],[-1.0,.965],[-.3,.945],[.35,.955],[.9,1.005],[1.4,1.03],[1.85,1.0],[2.1,.95],[2.235,.86]],
top:[[-2.40,.415],[-2.3,.475],[-2.05,.575],[-1.7,.69],[-1.34,.765],[-1.0,.765],[-.5,.70],[0,.70],[.5,.765],[1.0,.875],[1.4,.925],[1.8,.915],[2.1,.885],[2.235,.85]],
bot:[[-2.40,.20],[-2.2,.12],[-1.8,.10],[1.7,.11],[2.05,.20],[2.235,.34]],
sec:[[0,.90],[.28,.90],[.52,.945],[.70,.995],[.82,1],[.91,.955],[.965,.83],[.99,.68],[1,.55],[.985,.38],[.955,.2],[.95,.08],[.94,0]],
cab:{z0:-1.16,z1:1.72,roof:[[-1.16,.66],[-.95,.77],[-.6,.955],[-.25,1.105],[.02,1.17],[.25,1.18],[.55,1.145],[.95,1.05],[1.35,.95],[1.72,.855]],base:[[-1.16,.60],[-.6,.66],[0,.70],[.6,.76],[1.1,.84],[1.72,.84]],w:[[-1.16,.40],[-1.0,.58],[-.6,.70],[0,.74],[.5,.70],[1.0,.54],[1.4,.36],[1.72,.2]],
sec:[[0,1],[.3,.993],[.52,.965],[.66,.89],[.75,.76],[.86,.42],[1,0],[1.02,-.25]]},
m:1500,P:938e3,Tm:1340,red:9200,vmax:97.3,mu:1.5,k:.62,cl:2.6,gears:[16.4,12.2,9.4,7.4,6.0,4.9,4.05,3.36],cyl:8,shift:.05,colors:[['Pomarańczowy',0xff5a00],['Srebrny',0x9aa3aa],['Czarny',0x0b0c0e],['Niebieski',0x0a3fae],['Zielony',0x1c4a2c],['Biały',0xe4e5e3]]},
{id:'f36',name:'BMW 435i F36',info:['R6 3,0 l turbo','306 KM','250 km/h','1,6 t'],wb:2.81,z0:-2.181,z1:2.457,rf:.332,rr:.335,tf:.225,tr:.255,wx:[.785,.79],Ra:[.366,.37],
w:[[-2.181,.56],[-2.13,.70],[-2.02,.80],[-1.8,.872],[-1.4,.905],[-.7,.898],[0,.900],[.8,.908],[1.4,.915],[1.85,.898],[2.2,.862],[2.39,.80],[2.457,.72]],
top:[[-2.181,.705],[-2.08,.755],[-1.8,.83],[-1.4,.90],[-1.0,.955],[-.8,.975],[0,.985],[1,1.02],[1.7,1.055],[2.2,1.06],[2.39,1.055],[2.457,1.0]],
bot:[[-2.181,.25],[-2.05,.19],[-1.7,.17],[1.8,.18],[2.2,.25],[2.457,.36]],
sec:[[0,1],[.35,.997],[.62,.985],[.79,.955],[.90,.90],[.955,.82],[.982,.71],[1,.56],[.995,.42],[.975,.24],[.965,.1],[.93,0]],
cab:{z0:-.95,z1:2.12,roof:[[-.95,.93],[-.8,1.0],[-.45,1.175],[-.1,1.325],[.2,1.38],[.45,1.389],[.85,1.365],[1.25,1.285],[1.65,1.175],[2.12,1.035]],base:[[-.95,.90],[0,.935],[1.2,.965],[2.12,.98]],w:[[-.95,.60],[-.75,.735],[-.3,.80],[.3,.825],[1.0,.80],[1.6,.71],[2.12,.60]],
sec:[[0,1],[.32,.995],[.56,.968],[.69,.90],[.765,.77],[.875,.40],[1,0],[1.015,-.2]]},
m:1620,P:225e3,Tm:400,red:7000,vmax:69.5,mu:1.08,k:.42,cl:.15,gears:[13.2,8.8,5.92,4.69,3.62,2.81,2.36,1.88],cyl:6,shift:.12,colors:[['Niebieski',0x0b3f9c],['Biały',0xe4e5e3],['Czarny',0x0b0c0e],['Srebrny',0x8a9298],['Czerwony',0x8e0f12],['Szary',0x3a3f44]]}]
CARS.push({...CARS[1],id:'cop',name:'Radiowóz',P:330e3,Tm:600,vmax:80,mu:1.28,cl:.6,colors:[['Srebrny',0xb9bfc4]]})
for(let s of CARS){s.W=pch(s.w);s.T=pch(s.top);s.B=pch(s.bot);s.S=curve2(s.sec);let k=s.cab;k.R=pch(k.roof);k.B=pch(k.base);k.W=pch(k.w);k.S=curve2(k.sec);s.zf=-s.wb/2;s.zr=s.wb/2;s.fit={w:s.id==='w1'?1.02:.91,l:(s.z1-s.z0)/2}}
function hullP(s,z,u){let [X,Y]=s.S(u),w=s.W(z),t=s.T(z),b=s.B(z),x=X*w,y=b+Y*(t-b)
for(let [zw,r,R] of [[s.zf,s.rf,s.Ra[0]],[s.zr,s.rr,s.Ra[1]]]){let d=hypot(z-zw,y-r)-R;if(u>.35)x+=.022*Math.exp(-d*d/.006)}
if(s.id==='w1'&&u>.4){let a=clamp((z-.02)/.75,0,1)*clamp((1.0-z)/.14,0,1),q=Math.exp(-(((y-.50)/.13)**4));x-=.17*a*q;let f=clamp((z+1.0)/.2,0,1)*clamp((.1-z)/.9,0,1);x-=.055*f*Math.exp(-(((y-.42)/.13)**2))}
return [x,y,z]}
function cabP(s,z,u){let k=s.cab,[X,Y]=k.S(u),b=k.B(z);return [X*k.W(z),b+Y*(k.R(z)-b),z]}
function surf(P,I,A,fn,zs,nu,part){for(let sd of [1,-1]){let o=P.length/3;for(let z of zs)for(let j=0;j<=nu;j++){let u=j/nu,p=fn(z,u);P.push(p[0]*sd,p[1],p[2]);A.push(u,part)}
for(let i=0;i<zs.length-1;i++)for(let j=0;j<nu;j++){let a=o+i*(nu+1)+j,b=a+nu+1;sd>0?I.push(a,b,a+1,b,b+1,a+1):I.push(a,a+1,b,b,a+1,b+1)}}}
function carBody(s,q=1){let P=[],I=[],A=[],n=110*q|0,nu=44*q|0,zs=Array.from({length:n+1},(_,i)=>{let t=i/n;t=t<.5?.5*Math.pow(2*t,1.25):1-.5*Math.pow(2-2*t,1.25);return s.z0+(s.z1-s.z0)*t})
surf(P,I,A,(z,u)=>hullP(s,z,u),zs,nu,0)
// zaokrąglone zakończenia przodu i tyłu
for(let [z,dz] of [[s.z0,-1],[s.z1,1]]){let c=[0,(s.T(z)*.55+s.B(z)*.45)],rg=[[1,0],[.985,.012],[.94,.026],[.8,.04],[.4,.05],[0,.052]]
for(let sd of [1,-1]){let o=P.length/3;for(let [k,d] of rg)for(let j=0;j<=nu;j++){let p=hullP(s,z,j/nu);P.push((c[0]+(p[0]-c[0])*k)*sd,c[1]+(p[1]-c[1])*k,z+dz*d);A.push(j/nu,2)}
for(let i=0;i<rg.length-1;i++)for(let j=0;j<nu;j++){let a=o+i*(nu+1)+j,b=a+nu+1;(sd*dz>0)?I.push(a,b,a+1,b,b+1,a+1):I.push(a,a+1,b,b,a+1,b+1)}}}
let k=s.cab,m=64*q|0;surf(P,I,A,(z,u)=>cabP(s,z,u),Array.from({length:m+1},(_,i)=>k.z0+(k.z1-k.z0)*i/m),30*q|0,1)
let g=new T.BufferGeometry;g.setIndex(I);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('aU',new T.Float32BufferAttribute(A,2));g.computeVertexNormals()
// środek auta: normalne bez szwu
let N=g.attributes.normal,p=g.attributes.position;for(let i=0;i<p.count;i++)if(abs(p.getX(i))<1e-5){let y=N.getY(i),z=N.getZ(i),l=hypot(y,z)||1;N.setXYZ(i,0,y/l,z/l)}
return g}
// części dokładane do nadwozia: jedna geometria z kolorem i parametrami materiału
class Bits{constructor(){this.P=[];this.N=[];this.C=[];this.M=[];this.I=[]}
add(g,m,c,rough=.5,metal=0){let q=g.index?g.toNonIndexed():g,p=q.attributes.position.clone().applyMatrix4(m),nm=new T.Matrix3().getNormalMatrix(m),n=q.attributes.normal.clone().applyNormalMatrix(nm),o=this.P.length/3,k=new T.Color(c),fl=m.determinant()<0
for(let i=0;i<p.count;i++){this.P.push(p.getX(i),p.getY(i),p.getZ(i));this.N.push(n.getX(i),n.getY(i),n.getZ(i));this.C.push(k.r,k.g,k.b);this.M.push(rough,metal)}
for(let i=0;i<p.count;i+=3)fl?this.I.push(o+i,o+i+2,o+i+1):this.I.push(o+i,o+i+1,o+i+2);return this}
b(c,x,y,z,w,h,d,a=0,b=0,j=0,r=.5,mt=0){return this.add(box,mat4(x,y,z,w,h,d,a,b,j),c,r,mt)}
c(c,x,y,z,r,l,ax='x',ro=.5,mt=0,r2=r){return this.add(r2===r?cyl:new T.CylinderGeometry(1,r2/r,1,24),mat4(x,y,z,r,l,r,ax==='z'?PI/2:0,0,ax==='x'?PI/2:0),c,ro,mt)}
geo(){let g=new T.BufferGeometry;g.setIndex(this.I);for(let [n,a,s] of [['position',this.P,3],['normal',this.N,3],['color',this.C,3],['aM',this.M,2]])g.setAttribute(n,new T.Float32BufferAttribute(a,s));return g}}
const mat4=(x,y,z,w,h,d,a=0,b=0,j=0)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(a,b,j,'YXZ')),V(w,h,d))
let bitMat_
const bitM=()=>{if(bitMat_)return bitMat_;let m=patch(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}),{vp:"attribute vec2 aM;varying vec2 vM2;",vb:"vM2=aM;",fp:"varying vec2 vM2;",rough:"roughnessFactor=vM2.x;"}),b=m.onBeforeCompile;m.onBeforeCompile=s=>{b(s);s.fragmentShader=s.fragmentShader.replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>\nmetalnessFactor=vM2.y;")};return bitMat_=m}
function wheelGeo(R,W,style){let b=new Bits,rim=R-(style==='w1'?.098:.092),h=W/2,I4=new T.Matrix4,rot=new T.Matrix4().makeRotationZ(-PI/2)
let lat=(p,c,r,m,seg=48)=>b.add(new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),seg),rot,c,r,m)
lat([[rim-.005,-h+.012],[rim+.02,-h],[R-.03,-h-.004],[R-.008,-h+.016],[R,-h+.035],[R,h-.035],[R-.008,h-.016],[R-.03,h+.004],[rim+.02,h],[rim-.005,h-.012]],0x0c0c0d,.86,0)
lat([[rim-.03,-h+.02],[rim-.022,0],[rim-.03,h-.05],[rim-.008,h-.014],[rim+.004,h-.012]],0x303236,.35,.9);lat([[.001,h-.055],[.04,h-.05],[.062,h-.062],[.066,h-.09]],0x26282b,.35,.85,24)
let n=style==='w1'?10:5,Y=style==='w1';for(let i=0;i<n;i++)for(let q of Y?[0]:[-.17,.17]){let a=i/n*2*PI+q*.55,L=rim-.05,c=Y?0x1a1b1e:0x9ea3a8,g=new T.BoxGeometry(1,1,1,1,4,1),p=g.attributes.position;for(let k=0;k<p.count;k++){let t=p.getY(k)+.5,wd=Y?.030+.012*t:.046-.012*t,y=.045+t*(L-.02);p.setXYZ(k,h-.075+.045*t*t+p.getX(k)*(.03-.008*t),y,p.getZ(k)*wd+(Y?.05*t*t:0))}g.computeVertexNormals();b.add(g,new T.Matrix4().makeRotationX(a+(Y?0:q)),c,.28,.92)}
b.c(0x55585c,h-.12,0,0,rim-.055,.026,'x',.38,.9);b.c(0x1c1d1f,h-.10,0,0,rim*.42,.05,'x',.5,.7)
return b.geo()}
function glyph(w,h,draw){let e=document.createElement('canvas');e.width=w;e.height=h;draw(e.getContext('2d'),w,h);let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=maxAniso;return t}
// łatka leżąca na powierzchni nadwozia
function onHull(s,side,z0,z1,u0,u1,off=.004,nz=10,nu=6,byY=false){let P=[],U=[],I=[],at=(z,u)=>{let p=hullP(s,z,u),a=hullP(s,z+.004,u),b=hullP(s,z,min(1,u+.004)),c=hullP(s,z,u-.004),e=[a[0]-p[0],a[1]-p[1],a[2]-p[2]],f=[b[0]-c[0],b[1]-c[1],0],n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],l=hypot(...n)||1;if(n[0]<0)l=-l;return p.map((v,i)=>v+n[i]/l*off)}
let uy=(z,y)=>{let a=.35,b=1;for(let i=0;i<18;i++){let m=(a+b)/2;hullP(s,z,m)[1]>y?a=m:b=m}return a}
for(let i=0;i<=nz;i++)for(let j=0;j<=nu;j++){let z=z0+(z1-z0)*i/nz,t=j/nu,u=byY?uy(z,u0+(u1-u0)*t):typeof u0==='function'?u0(i/nz)+(u1(i/nz)-u0(i/nz))*t:u0+(u1-u0)*t,p=at(z,u);P.push(p[0]*side,p[1],p[2]);U.push(side>0?1-i/nz:i/nz,1-t)}
for(let i=0;i<nz;i++)for(let j=0;j<nu;j++){let a=i*(nu+1)+j,b=a+nu+1;side>0?I.push(a,b,a+1,b,b+1,a+1):I.push(a,a+1,b,b,a+1,b+1)}
let g=new T.BufferGeometry;g.setIndex(I);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.computeVertexNormals();return g}
function join(l){let P=[],N=[],I=[];for(let g of l){let o=P.length/3;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);let ix=g.index?g.index.array:Array.from({length:g.attributes.position.count},(_,i)=>i);for(let i of ix)I.push(i+o)}let g=new T.BufferGeometry;g.setIndex(I);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g}
const boxAt=(x,y,z,w,h,d,a=0,b=0,j=0)=>box.clone().applyMatrix4(mat4(x,y,z,w,h,d,a,b,j))
const PAINT_FP=`varying vec3 oP;varying vec2 oU;uniform vec4 ax;uniform vec2 ar;float pR,pM,pC,pL;
float ln(float d,float w){float a=fwidth(d)*.75+1e-5;return 1.-smoothstep(w-a,w+a,abs(d));}
float rb(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float fil(float d){float a=fwidth(d)*.75+1e-5;return 1.-smoothstep(-a,a,d);}
float hp(vec2 p,vec2 a,vec2 b){vec2 d=normalize(b-a);return dot(p-a,vec2(-d.y,d.x));}`
const PAINT={
w1:`if(oU.y<.5||oU.y>1.5){
float dk=fil(p.y-.165-.03*smoothstep(-1.,1.6,p.z));
dk=max(dk,fil(max(max(p.z+2.12-.25*(1.-x),x-.36),p.y-.33)));
dk=max(dk,fil(max(rb(vec2(x-.70,p.y-.31),vec2(.20,.085),.05),p.z+1.98)));
dk=max(dk,fil(max(max(rb(vec2(x-.40-.10*(p.z+1.42),p.z+1.42),vec2(.17,.20),.07),.45-n.y),p.z+.9)));
dk=max(dk,fil(max(max(-hp(vec2(p.z,p.y),vec2(.08,.44),vec2(.98,.70)),hp(vec2(p.z,p.y),vec2(.08,.42),vec2(.98,.36))),p.z-.985)));
dk=max(dk,fil(max(max(1.98-p.z,p.y-.72),.30-p.y)));
dk=max(dk,fil(max(max(1.52-p.z,x-.46),.55-n.y))*step(.45,fract(p.z*17.)));
gap=max(ln(p.z+.74+.30*(p.y-.4),.003)*step(.2,p.y),ln(p.z-.30-.5*(p.y-.7),.003)*step(.66,p.y));gap=max(gap,ln(x-.60-.10*sin(p.z*2.),.003)*step(.6,n.y)*step(p.z,-1.0));
c=mix(c,vec3(.011),dk);pR=mix(pR,.42,dk);pC*=1.-dk;
}else{float gl=fil(max(oU.x-.60,p.z-.02+.18*oU.x));gl=max(gl,fil(max(max(max(.655-oU.x,oU.x-.965),p.z-.52+.9*(p.y-.80)),-p.z-.78+1.0*(p.y-.72))));gl=max(gl,fil(max(max(oU.x-.36,.62-p.z),p.z-1.12)));
float lv=fil(max(max(oU.x-.42,1.16-p.z),p.z-1.6))*step(.4,fract(p.z*15.));c=mix(c,vec3(.010),max(lv,fil(.5-p.z)*fil(max(oU.x-.60,p.z-.42))));pR=mix(pR,.45,lv);
gap=ln(p.z-.56+.9*(p.y-.80),.003)*step(.62,oU.x);c=mix(c,vec3(.006,.007,.008),gl);pR=mix(pR,.04,gl);pM*=1.-gl;}`,
f36:`if(oU.y<.5||oU.y>1.5){
float dk=fil(p.y-.215);
dk=max(dk,fil(max(rb(vec2(x,p.y-.335),vec2(.50,.062),.04),p.z+1.99)));
dk=max(dk,fil(max(rb(vec2(x-.665-.12*(p.y-.36),p.y-.37),vec2(.105,.075),.035),p.z+1.93)));
float kd=rb(vec2(x-.158,p.y-.60),vec2(.138,.082),.045);float kf=step(p.z,-2.02);
dk=max(dk,fil(kd+.012)*kf*step(.35,fract(x*46.)));float cr=max(fil(kd)-fil(kd+.012),0.)*kf;
dk=max(dk,fil(max(max(2.26-p.z,p.y-.40),x-.62)));
gap=ln(p.z+.60+.10*(p.y-.6),.0028)*step(.27,p.y);gap=max(gap,ln(p.z-.36-.03*(p.y-.6),.0028)*step(.27,p.y));gap=max(gap,ln(p.z-1.38+.62*smoothstep(.86,.35,p.y),.0028)*step(.27,p.y)*step(.6,p.z));gap*=step(.5,abs(n.x));
gap=max(gap,ln(p.y-.27,.0028)*step(abs(p.z-.2),.85)*step(.5,abs(n.x)));
gap=max(gap,ln(x-.665-.06*(p.z+1.),.0028)*step(p.z,-.86)*step(-2.0,p.z)*step(.55,n.y));gap=max(gap,ln(p.z+2.02-.12*x*x,.0028)*step(x,.62)*step(.4,n.y));
gap=max(gap,ln(p.y-.80,.0028)*step(2.2,p.z)*step(x,.60)*step(.5,n.z));
c=mix(c,vec3(.012),dk);pR=mix(pR,.5,dk);pC*=1.-dk;c=mix(c,vec3(.75),cr);pM=mix(pM,1.,cr);pR=mix(pR,.12,cr);
}else{float gl=fil(max(max(oU.x-.615,p.z+.10-.12*oU.x*oU.x),-p.z-.90));
float dl=max(max(.70-oU.x,.995+.012*p.z-p.y),max(hp(vec2(p.z,p.y),vec2(-.80,.99),vec2(-.06,1.30)),hp(vec2(p.z,p.y),vec2(1.0,1.29),vec2(1.58,1.06))));dl=max(dl,p.z-1.46-.25*(p.y-1.0));
float ch=max(fil(dl-.014)-fil(dl),0.);gl=max(gl,fil(dl));gl=max(gl,fil(max(max(oU.x-.58,1.02-p.z+.12*oU.x*oU.x),p.z-1.86)));
float pil=ln(p.z-.37,.035)*fil(dl);c=mix(c,vec3(.006,.007,.008),gl);pR=mix(pR,mix(.04,.3,pil),gl);pM*=1.-gl;c=mix(c,vec3(.012),ch);pR=mix(pR,.25,ch);}`}
PAINT.cop=PAINT.f36+`if(oU.y<.5&&abs(n.x)>.35){float st=fil(abs(p.y-.70)-.105);c=mix(c,vec3(.004,.035,.26),st);float ye=ln(p.y-.575,.014)+ln(p.y-.825,.014);c=mix(c,vec3(.75,.70,.02),min(ye,1.));}`
const paints=new Map
function paintMat(s,color){let k=s.id+color;if(paints.has(k))return paints.get(k)
let m=patch(new T.MeshPhysicalMaterial({color,roughness:.34,metalness:.35,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.05,side:T.DoubleSide}),{u:{ax:{value:new T.Vector4(s.zf,s.rf,s.zr,s.rr)},ar:{value:new T.Vector2(...s.Ra)}},vp:'attribute vec2 aU;varying vec3 oP;varying vec2 oU;varying vec3 oN;',vb:'oP=position;oU=aU;oN=normal;',fp:'varying vec3 oN;'+PAINT_FP,
col:`vec3 p=oP,n=normalize(oN);float x=abs(p.x),gap=0.;vec3 c=diffuseColor.rgb;pR=.34;pM=.35;pC=1.;
if(oU.y<.5&&x>.42){float d1=length(p.zy-ax.xy)-ar.x,d2=length(p.zy-ax.zw)-ar.y;if(min(d1,d2)<0.)discard;gap=max(gap,ln(min(d1,d2),.004)*.6);}
${PAINT[s.id]}
c=mix(c,vec3(.004),gap*.93);pC*=1.-gap;pR=mix(pR,.8,gap);if(!gl_FrontFacing){c=vec3(.004);pC=0.;pR=.95;pM=0.;}diffuseColor.rgb=c;`,rough:'roughnessFactor=pR;'})
let b=m.onBeforeCompile;m.onBeforeCompile=q=>{b(q);q.fragmentShader=q.fragmentShader.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=pM;').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat*=pC;')}
m.customProgramCacheKey=()=>'paint-'+s.id;paints.set(k,m);return m}
const carGeo={}
function carParts(s){if(carGeo[s.id])return carGeo[s.id];let b=new Bits,g={body:carBody(s),lo:carBody(s,.4),wf:wheelGeo(s.rf,s.tf,s.id==='w1'?'w1':'m'),wr:wheelGeo(s.rr,s.tr,s.id==='w1'?'w1':'m')},K=0x0a0b0c,D=0x141517
// nadkola i podłoga
for(let sd of [-1,1])for(let [z,r,R] of [[s.zf,s.rf,s.Ra[0]],[s.zr,s.rr,s.Ra[1]]]){let q=new T.CylinderGeometry(R+.004,R+.004,.42,40,1,true),W=s.W(z);b.add(q,mat4(sd*(W-.245),r,z,1,1,1,0,0,PI/2),0x050505,.95);b.add(new T.CircleGeometry(R,32),mat4(sd*(W-.45),r,z,1,1,1,0,sd*PI/2,0),0x040404,.95)}
b.b(K,0,.185,0,s.fit.w*1.55,.09,s.wb-.75,0,0,0,.9);b.b(K,0,.24,0,s.fit.w*1.1,.12,s.z1-s.z0-.45,0,0,0,.9)
let lens=[],tail=[],brk=[],ind=[],rev=[]
if(s.id==='w1'){
for(let sd of [-1,1]){lens.push(onHull(s,sd,-2.26,-2.02,t=>.52+.05*t,t=>.55+.075*t,.006,12,3));b.add(onHull(s,sd,-2.30,-1.98,t=>.50+.04*t,t=>.60+.07*t,.0035,14,5),new T.Matrix4,0x060607,.12)
tail.push(boxAt(sd*.60,.775,2.255,.50,.014,.05,0,sd*.10));brk.push(boxAt(sd*.60,.752,2.255,.48,.010,.05,0,sd*.10));
b.b(D,sd*.945,.13,-.05,.10,.022,2.0,0,0,0,.45);b.b(D,sd*.52,.125,-2.10,.66,.018,.26,0,sd*.16,0,.45)
b.b(K,sd*.80,.19,1.98,.016,.12,.46,0,0,0,.5);for(let i of [.18,.42,.64])b.b(K,sd*i,.22,2.04,.012,.12,.38,0,0,0,.5)
// lusterka
b.b(K,sd*.82,.80,-.62,.26,.026,.06,0,sd*.2,sd*.3,.4);b.add(new T.SphereGeometry(1,20,12),mat4(sd*.925,.865,-.60,.095,.056,.075),K,.25)
b.b(K,sd*.46,.955,2.02,.022,.20,.20,-.25,0,0,.4)}
// skrzydło i dyfuzor
let wing=(y,z,ch,w,a,c)=>{let n=14,g=new T.CylinderGeometry(1,1,1,20),p=g.attributes.position;for(let i=0;i<p.count;i++){let X=p.getX(i),Z=p.getZ(i),Y=p.getY(i);p.setXYZ(i,Y*w,Z*(.045*(1-X)*.5+.006)+.03*(X*X-1)*-.6,X*ch/2)}g.computeVertexNormals();b.add(g,mat4(0,y,z,1,1,1,a,0,0),c,.3)}
wing(1.0,2.12,.30,1.60,.10,0x101113);for(let sd of [-1,1])b.b(D,sd*.805,.985,2.12,.014,.09,.32,0,0,0,.4)
b.b(K,0,.20,2.02,1.5,.02,.52,-.28,0,0,.5);b.b(0x07080a,0,.60,2.235,1.36,.26,.07,0,0,0,.6);for(let i=0;i<9;i++)b.b(0x1b1c1f,0,.49+i*.028,2.275,1.30,.006,.01,0,0,0,.4)
for(let sd of [-1,1])b.c(0x77797d,sd*.10,.66,2.28,.058,.12,'z',.25,.95),b.c(0x020202,sd*.10,.66,2.30,.05,.09,'z',.9)
}else{
for(let sd of [-1,1]){b.add(onHull(s,sd,-2.165,-1.80,t=>.415+.05*t,t=>.575-.03*t,.004,16,6),new T.Matrix4,0x0a0c0f,.07);
for(let [z,u] of [[-2.10,.485],[-1.985,.495]]){let p=hullP(s,z,u),q=new T.TorusGeometry(.047,.0065,8,28);lens.push(q.applyMatrix4(mat4(p[0]*sd+sd*.004,p[1]-.004,p[2]-.020,1,1,1,-.12,-sd*.42,0)))}
lens.push(onHull(s,sd,-2.13,-1.87,t=>.424+.05*t,t=>.434+.05*t,.007,10,2))
b.add(onHull(s,sd,2.20,2.445,t=>.37-.02*t,t=>.545-.015*t,.0035,10,5),new T.Matrix4,0x3a0304,.1)
tail.push(onHull(s,sd,2.215,2.44,t=>.515,t=>.532,.007,8,2),onHull(s,sd,2.225,2.255,t=>.40,t=>.53,.007,3,6));brk.push(onHull(s,sd,2.28,2.43,t=>.41,t=>.445,.007,8,2))
b.b(0x3a0304,sd*.565,.875,2.484,.24,.105,.03,0,sd*.10,0,.12);tail.push(boxAt(sd*.565,.835,2.501,.23,.012,.008,0,sd*.10));brk.push(boxAt(sd*.565,.885,2.501,.21,.02,.008,0,sd*.10))
for(let [z,y] of [[.12,.855],[1.10,.87]]){let p=hullP(s,z,.46);b.b(0x6b7074,sd*(s.W(z)*.992),y,z,.022,.024,.19,0,0,sd*.12,.22,.6)}
b.b(K,sd*.84,.975,-.60,.16,.03,.07,0,0,sd*.12,.5);b.add(new T.SphereGeometry(1,22,14),mat4(sd*.945,1.03,-.585,.105,.068,.075),K,.22)
b.c(0x8d9195,sd*.44,.335,2.37,.044,.16,'z',.2,.95);b.c(0x020202,sd*.44,.335,2.385,.036,.14,'z',.9);b.b(K,sd*.905,.205,-.02,.05,.05,1.95,0,0,0,.6)}
b.b(0xd9dbd6,0,.655,2.512,.50,.108,.008,0,0,0,.45);b.b(0x2a4fb0,-.235,.655,2.514,.03,.108,.008,0,0,0,.45);b.b(0xd9dbd6,0,.44,-2.235,.50,.105,.008,0,0,0,.45)
for(let z of [-2.235,2.5]){b.c(0xc9ced2,0,z<0?.715:.80,z,.036,.012,'z',.15,.9);b.c(0x0a4ea8,0,z<0?.715:.80,z+(z<0?-.004:.004),.024,.012,'z',.3)}
b.b(K,0,1.062,2.40,1.12,.012,.07,.12,0,0,.3)}
if(s.id==='cop'){b.b(0x101113,0,1.42,.30,1.12,.05,.26,0,0,0,.4);b.b(0x0a1a3c,0,1.468,.30,1.10,.075,.24,0,0,0,.08);b.b(0x101113,0,1.47,.30,.16,.08,.25,0,0,0,.4)}
g.bits=b.geo();g.lens=join(lens);g.tail=join(tail);g.brk=join(brk);return carGeo[s.id]=g}
let polTex
function carMake(type,color=0){let s=CARS[type],g=carParts(s),o=group(scene),body=group(o),m=(q,t,p=body)=>{let e=new T.Mesh(q,t);p.add(e);return e},B=c=>new T.MeshBasicMaterial({color:c})
let shell=m(g.body,paintMat(s,s.colors[color%s.colors.length][1])),bits=m(g.bits,bitM());for(let e of [shell,bits])e.castShadow=e.receiveShadow=true
let car={type,color,s,o,body,shell,g,bits,fit:s.fit,lensM:m(g.lens,B(0xffffff)),tailM:m(g.tail,B(0xff0000)),brkM:m(g.brk,B(0x300000)),wheels:[],x:0,z:0,a:0,u:0,v:0,w:0,st:0,rpm:900,gear:1,spin:0,pit:0,rol:0,ax:0,ay:0,slip:0,y:0,thr:0,shiftT:0}
for(let [i,z] of [s.zf,s.zr].entries())for(let sd of [-1,1]){let h=group(o),w=m(i?g.wr:g.wf,bitM(),h);w.scale.x=sd;w.castShadow=w.receiveShadow=true;h.position.set(sd*s.wx[i],i?s.rr:s.rf,z);car.wheels.push({h,w,f:!i})}
if(type===2){polTex??=glyph(512,128,(c,w,h)=>{c.fillStyle='#fff';c.font='700 104px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('POLICE',w/2,h/2+6)})
let t=new T.MeshStandardMaterial({map:polTex,transparent:true,roughness:.4,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});for(let sd of [-1,1])m(onHull(s,sd,-.35,.95,.795,.605,.004,20,4,true),t).receiveShadow=true
car.bar=[-1,1].map(sd=>{let e=m(box,B(0x001040));e.position.set(sd*.33,1.47,.30);e.scale.set(.42,.06,.225);let h=new T.Sprite(new T.SpriteMaterial({map:haloMap,color:0x2050ff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));h.position.set(sd*.36,1.52,.30);h.scale.set(3,3,1);body.add(h);return [e,h]})}
if(period){car.halo=[];for(let sd of [-1,1])for(let [z,y,c,k] of [[s.z0-.05,type?.68:.52,0xdfe8ff,1.1],[s.z1+.08,type?.88:.77,0xff1808,.42]]){let h=new T.Sprite(new T.SpriteMaterial({map:haloMap,color:c,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));h.position.set(sd*.62,y,z);h.scale.set(k,k,1);body.add(h);car.halo.push(h)}}
return car}
function carDrop(c){scene.remove(c.o);c.o.traverse(e=>{if(e.isSprite||e.material?.isMeshBasicMaterial)e.material.dispose()})}
function carPose(c,dt,brake=false){let s=c.s,far=hypot(camera.position.x-c.x,camera.position.z-c.z)>42;c.shell.geometry=far?c.g.lo:c.g.body;let f=dir(c.a),r=V(cos(c.a),0,-sin(c.a)),H=(a,b)=>rideY(c.x+f.x*a+r.x*b,c.z+f.z*a+r.z*b),A=s.wb/2,t=.75,hf=(H(A,-t)+H(A,t))/2,hr=(H(-A,-t)+H(-A,t))/2,hl=(H(A,-t)+H(-A,-t))/2,hh=(H(A,t)+H(-A,t))/2
let y=(hf+hr)/2;c.y=dt?c.y+(y-c.y)*(1-Math.exp(-dt*18)):y;let k=1-Math.exp(-dt*7);c.pit+=(clamp(c.ax*.0022,-.028,.024)-c.pit)*k;c.rol+=(clamp(c.ay*(c.type?.0032:.0014),-.045,.045)-c.rol)*k
c.o.position.set(c.x,c.y,c.z);c.o.rotation.set(atan2(hf-hr,s.wb),c.a,atan2(hh-hl,1.5),'YXZ');c.body.rotation.set(c.pit,0,c.rol,'YXZ')
c.spin-=c.u*dt/s.rf;c.spin2=(c.spin2||0)-(c.lock?0:c.u+(c.ws||0))*dt/s.rr;for(let w of c.wheels){w.h.rotation.y=w.f?c.st:0;w.w.rotation.x=w.f?c.spin:c.spin2}
c.brkM.material.color.setRGB(...(brake?[7,.12,.08]:period?[.35,.004,.002]:[.10,.002,.002]));c.tailM.material.color.setRGB(...(period?[2.6,.03,.02]:[.55,.008,.006]));c.lensM.material.color.setScalar(period?7:3.2)}
// ===== HELIKOPTER =====
function heliMake(){let o=group(scene),body=group(o),b=new Bits,I4=new T.Matrix4
let sh=(st,c,r=.3)=>{let P=[],I=[],n=28;for(let [z,w,h,y] of st)for(let j=0;j<=n;j++){let a=j/n*2*PI,cx=Math.sign(cos(a))*Math.pow(abs(cos(a)),.8),sy=Math.sign(sin(a))*Math.pow(abs(sin(a)),.8);P.push(cx*w,y+sy*h,z)}for(let i=0;i<st.length-1;i++)for(let j=0;j<n;j++){let a=i*(n+1)+j,q=a+n+1;I.push(a,a+1,q,q,a+1,q+1)}let g=new T.BufferGeometry;g.setIndex(I);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();return g}
let F=[[-2.95,.05,.05,1.02],[-2.85,.30,.22,1.05],[-2.6,.52,.42,1.14],[-2.2,.68,.62,1.28],[-1.6,.76,.76,1.42],[-.8,.78,.80,1.48],[.4,.78,.80,1.50],[1.2,.70,.68,1.60],[1.9,.46,.44,1.78],[2.5,.26,.26,1.90],[4,.19,.20,1.98],[5.6,.13,.15,2.06],[6.2,.06,.10,2.1]]
b.add(sh(F),I4,0xb9bfc4,.3,.2);b.add(sh([[-1.4,.10,.05,2.2],[-1.0,.42,.17,2.26],[0,.50,.25,2.34],[1.0,.44,.23,2.32],[1.8,.2,.12,2.16],[2.0,.05,.05,2.1]]),I4,0x0a2f7a,.35)
b.add(sh([[-2.79,.34,.18,1.26],[-2.6,.50,.30,1.36],[-2.2,.665,.44,1.52],[-1.6,.770,.50,1.66],[-1.05,.792,.50,1.72],[-.95,.785,.48,1.72]]),I4,0x07090b,.05)
for(let sd of [-1,1]){b.b(0x07090b,sd*.775,1.72,-.25,.03,.48,.85,0,0,0,.05);b.b(0x07090b,sd*.765,1.72,.62,.03,.44,.6,0,0,0,.05);b.b(0x0a2f7a,sd*.785,1.28,-.2,.015,.18,2.2,0,0,0,.35)
b.c(0x202224,sd*1.05,.06,-.35,.045,3.4,'z',.5,.4);for(let z of [-1.3,.6])b.b(0x202224,sd*.80,.42,z,.05,.86,.06,0,0,sd*.62,.5);b.c(0x2c2e30,sd*.30,2.30,1.75,.09,.5,'z',.4,.7)}
b.add(new T.TorusGeometry(.62,.10,10,36),mat4(0,2.35,6.45,1,1,1,0,PI/2,0),0x0a2f7a,.35);b.b(0xb9bfc4,0,3.25,6.75,.07,1.0,.5,.35,0,0,.35);b.c(0x101113,0,2.35,6.45,.11,.2,'x',.5);b.b(0xb9bfc4,0,2.08,5.0,1.9,.05,.36,0,0,0,.35)
b.c(0x222426,0,2.72,0,.09,.5,'y',.4,.6);b.c(0x15171a,0,.62,-1.9,.17,.18,'y',.3)
let m=new T.Mesh(b.geo(),bitM());m.castShadow=m.receiveShadow=true;body.add(m);let r=new Bits;for(let i=0;i<4;i++){let a=i*PI/2;r.b(0x131416,sin(a)*2.75,0,cos(a)*2.75,.27,.03,5.0,0,a,0,.6)}r.c(0x222426,0,0,0,.24,.13,'y',.5,.5)
let rot=new T.Mesh(r.geo(),bitM());rot.position.y=2.98;rot.castShadow=true;body.add(rot)
let e=new Bits;for(let i=0;i<8;i++){let a=i*PI/4;e.b(0x1c1e20,0,sin(a)*.32,cos(a)*.32,.04,.10,.52,-a,0,0,.6)}let tr=new T.Mesh(e.geo(),bitM());tr.position.set(0,2.35,6.45);body.add(tr)
let nav=[[-.82,1.2,-.9,0xff2010],[.82,1.2,-.9,0x10ff40],[0,3.8,6.9,0xffffff]].map(([x,y,z,c])=>{let h=new T.Sprite(new T.SpriteMaterial({map:haloMap,color:c,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));h.position.set(x,y,z);h.scale.set(1.4,1.4,1);body.add(h);return h})
return {o,body,rot,tr,nav,x:0,y:60,z:0,vx:0,vy:0,vz:0,a:0,tx:0,tz:0}}
