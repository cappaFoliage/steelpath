// ===== WŁASNE MODELE AUT: wszystko liczone tutaj, bez żadnych plików z paczek. Przód to -z, x>=0 to połowa, druga powstaje z odbicia =====
// punkty kontrolne siatki -> gładka powierzchnia (splajn w obu kierunkach)
function owTan(h,s,i,n){return i===0?s(0):i===n-1?s(n-2):(s(i-1)*h[i]+s(i)*h[i-1])/(h[i-1]+h[i])}
function owGrid(rows,ts,us){let R=rows.length,K=rows[0].length,hT=[],hU=[],d3=(a,b)=>hypot(hypot(a[0]-b[0],a[1]-b[1]),a[2]-b[2])
for(let i=0;i<R-1;i++){let s=0;for(let j=0;j<K;j++)s+=d3(rows[i][j],rows[i+1][j]);hT.push(s/K)}
for(let j=0;j<K-1;j++){let s=0;for(let i=0;i<R;i++)s+=d3(rows[i][j],rows[i][j+1]);hU.push(s/R)}
let TT=rows.map((_,i)=>rows[i].map((_,j)=>[0,1,2].map(c=>owTan(hT,k=>(rows[k+1][j][c]-rows[k][j][c])/hT[k],i,R))))
let H=(a,b,ta,tb,h,t)=>{let t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*a+(t3-2*t2+t)*h*ta+(3*t2-2*t3)*b+(t3-t2)*h*tb}
let nt=ts.length,nu=us.length,P=new Float32Array(nt*nu*3),N=new Float32Array(nt*nu*3),Q=new Float32Array(nt*nu*2),I=[]
for(let a=0;a<nt;a++){let t=ts[a],i=min(R-2,Math.floor(t)),f=t-i,C=[];for(let j=0;j<K;j++)C.push([0,1,2].map(c=>H(rows[i][j][c],rows[i+1][j][c],TT[i][j][c],TT[i+1][j][c],hT[i],f)))
let hh=[hU[0],...hU],CC=[[-C[1][0],C[1][1],C[1][2]],...C],tu=C.map((_,j)=>[0,1,2].map(c=>owTan(hh,k=>(CC[k+1][c]-CC[k][c])/hh[k],j+1,K+1)))
for(let b=0;b<nu;b++){let u=us[b],j=min(K-2,Math.floor(u)),g=u-j,o=(a*nu+b)*3;for(let c=0;c<3;c++)P[o+c]=H(C[j][c],C[j+1][c],tu[j][c],tu[j+1][c],hU[j],g);Q[(a*nu+b)*2]=t;Q[(a*nu+b)*2+1]=u}}
for(let a=0;a<nt-1;a++)for(let b=0;b<nu-1;b++){let q=a*nu+b;I.push(q,q+nu,q+1,q+1,q+nu,q+nu+1)}
let m={P,N,Q,I,nt,nu};owNrm(m);return m}
function owNrm({P,N,nt,nu}){for(let a=0;a<nt;a++)for(let b=0;b<nu;b++){let q=a*nu+b,A=max(0,a-1)*nu+b,B=min(nt-1,a+1)*nu+b,C=a*nu+max(0,b-1),D=a*nu+min(nu-1,b+1),t=[0,1,2].map(c=>P[B*3+c]-P[A*3+c]),u=[0,1,2].map(c=>P[D*3+c]-P[C*3+c])
if(b===0){u[1]=u[2]=0;t[0]=0}
let n=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],l=hypot(hypot(n[0],n[1]),n[2])||1;for(let c=0;c<3;c++)N[q*3+c]=n[c]/l}}
const owOff=(m,d)=>{let P=new Float32Array(m.P);for(let i=0;i<P.length;i++)P[i]+=m.N[i]*d;return {...m,P}}
// przycięcie: zostaje f<0, krawędź cięcia dokładnie na f=0
function owClip(m,f){let n=m.P.length/3,P=Array.from(m.P),N=Array.from(m.N),Q=Array.from(m.Q),I=[],S=[],E=new Map,F=new Float64Array(n);for(let i=0;i<n;i++)F[i]=f(P[i*3],P[i*3+1],P[i*3+2],Q[i*2],Q[i*2+1])
let cut=(a,b)=>{let k=a<b?a*n+b:b*n+a,e=E.get(k);if(e!==undefined)return e;let t=F[a]/(F[a]-F[b]);e=P.length/3;for(let c=0;c<3;c++){P.push(P[a*3+c]+(P[b*3+c]-P[a*3+c])*t);N.push(N[a*3+c]+(N[b*3+c]-N[a*3+c])*t)}for(let c=0;c<2;c++)Q.push(Q[a*2+c]+(Q[b*2+c]-Q[a*2+c])*t);E.set(k,e);return e}
for(let i=0;i<m.I.length;i+=3){let q=[m.I[i],m.I[i+1],m.I[i+2]],w=q.map(j=>F[j]<0),k=w[0]+w[1]+w[2];if(!k)continue;if(k===3){I.push(...q);continue}
let r=k===1?w.indexOf(true):w.indexOf(false),[a,b,c]=[q[r],q[(r+1)%3],q[(r+2)%3]],x=cut(a,b),y=cut(a,c);if(k===1){I.push(a,x,y);S.push(x,y)}else{I.push(x,b,c,x,c,y);S.push(y,x)}}
return {P,N,Q,I,S}}
// grubość blachy: ścianka od krawędzi cięcia w głąb
function owWall(m,d){let o={P:[],N:[],Q:[],I:[]};for(let i=0;i<m.S.length;i+=2){let a=m.S[i]*3,b=m.S[i+1]*3,k=o.P.length/3,A=[0,1,2].map(c=>m.P[a+c]),B=[0,1,2].map(c=>m.P[b+c]),n=[0,1,2].map(c=>m.N[a+c]),e=B.map((v,c)=>v-A[c]),x=[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],l=hypot(hypot(x[0],x[1]),x[2]);if(l<1e-9)continue
o.P.push(...A,...B,...[0,1,2].map(c=>m.P[b+c]-m.N[b+c]*d),...A.map((v,c)=>v-n[c]*d));for(let j=0;j<4;j++){o.N.push(...x.map(v=>v/l));o.Q.push(0,0)}o.I.push(k,k+1,k+2,k,k+2,k+3)}return o}
// zbieranie części: jedna geometria na materiał
class OwB{constructor(){this.g={}}
q(n){return this.g[n]||={P:[],N:[],C:[],M:[],I:[]}}
add(n,m,c=0xffffff,r=.5,mt=0,mir=true){let k=new T.Color(c);for(let s of mir?[1,-1]:[1]){let g=this.q(n),J=new Map;for(let t=0;t<m.I.length;t+=3)for(let j of s>0?[0,1,2]:[0,2,1]){let i=m.I[t+j],e=J.get(i);if(e===undefined){e=g.P.length/3;J.set(i,e);g.P.push(m.P[i*3]*s,m.P[i*3+1],m.P[i*3+2]);g.N.push(m.N[i*3]*s,m.N[i*3+1],m.N[i*3+2]);g.C.push(k.r,k.g,k.b);g.M.push(r,mt)}g.I.push(e)}}return this}
geo(n,q,M=null){let g=this.q(n),o=g.P.length/3,p=q.attributes.position,v=V(),nm=M&&new T.Matrix3().getNormalMatrix(M);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);if(M)v.applyMatrix4(M);g.P.push(v.x,v.y,v.z);v.fromBufferAttribute(q.attributes.normal,i);if(M)v.applyMatrix3(nm).normalize();g.N.push(v.x,v.y,v.z);if(q.attributes.color){g.C.push(q.attributes.color.getX(i),q.attributes.color.getY(i),q.attributes.color.getZ(i));g.M.push(q.attributes.aM.getX(i),q.attributes.aM.getY(i))}else{g.C.push(1,1,1);g.M.push(.5,0)}}
for(let i=0,I=q.index?.array,l=I?I.length:p.count;i<l;i+=3){let F=M&&M.determinant()<0;for(let j of F?[0,2,1]:[0,1,2])g.I.push(o+(I?I[i+j]:i+j))}return this}
out(n){let q=this.g[n],g=new T.BufferGeometry;g.setIndex(q.I);for(let [k,a,s] of [['position',q.P,3],['normal',q.N,3],['color',q.C,3],['aM',q.M,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,s));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(q.P.length/3*2),2));g.computeBoundingSphere();return g}}
// zamknięty przekrój [[y,z],...] ciągnięty wzdłuż x; ostre krawędzie między ściankami, gładko wzdłuż
function owSwp(x0,x1,n,sec,cap=true){let S=Array.from({length:n+1},(_,i)=>{let x=x0+(x1-x0)*i/n;return sec(x).map(([y,z,dx=0])=>[x+dx,y,z])}),K=S[0].length,P=[],N=[],I=[],nr=(a,b,c)=>{let u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]),e=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=hypot(hypot(e[0],e[1]),e[2])||1;return e.map(v=>v/l)}
for(let k=0;k<K;k++){let q=(k+1)%K,o=P.length/3;for(let i=0;i<=n;i++){let a=max(0,i-1),b=min(n,i+1),e=nr(S[a][k],S[b][k],S[a][q].map((v,c)=>v+S[i][q][c]-S[i][k][c]-(S[a][q][c]-S[a][k][c])));P.push(...S[i][k],...S[i][q]);N.push(...e,...e)}for(let i=0;i<n;i++){let a=o+i*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}}
if(cap)for(let [i,s] of [[0,-1],[n,1]]){let o=P.length/3;for(let p of S[i]){P.push(...p);N.push(s,0,0)}for(let k=1;k<K-1;k++)I.push(o,o+k,o+k+1)}
let g=new T.BufferGeometry;g.setIndex(I);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g}
const owSwap=new T.Matrix4().set(0,0,1,0, 0,1,0,0, 1,0,0,0, 0,0,0,1) // przekrój [y,x] ciągnięty wzdłuż z
const owPl=(x,w,P)=>owSwp(x-w/2,x+w/2,1,()=>P.map(([z,y])=>[y,z]))
// profil skrzydła: cięciwa c, grubość h, wygięcie k, pochylenie a
const owFoil=(y,z,c,h,k,a,n=9)=>{let L=[];for(let s of [1,-1])for(let i=0;i<=n;i++){if(s<0&&(i===0||i===n))continue;let t=s>0?i/n:1-i/n,x=(t*t*(3-2*t)-.5)*c,e=h*2.2*(Math.sqrt(t)*.9-t*.55-t*t*.35)*.5,m=-k*4*t*(1-t);L.push([y+m+s*max(.0012,e)+x*sin(a),z+x*cos(a)])}return L}
const rbS=(a,b,A,B,r)=>{let x=abs(a)-A+r,y=abs(b)-B+r;return hypot(max(x,0),max(y,0))+min(max(x,y),0)-r}
const OW_GLSL=`varying vec3 oP;float ln(float d,float w){float a=fwidth(d)*.75+1e-5;return 1.-smoothstep(w-a,w+a,abs(d));}`
const owBit=()=>{let m=patch(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}),{vp:'attribute vec2 aM;varying vec2 vM2;',vb:'vM2=aM;',fp:'varying vec2 vM2;',rough:'roughnessFactor=vM2.x;'}),f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=vM2.y;')};m.customProgramCacheKey=()=>'owbit';return m}
const owGl=(c,a,r=.04)=>patch(new T.MeshStandardMaterial({color:c,transparent:true,opacity:a,roughness:r,metalness:.1,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.3}),{})
// włókno węglowe: splot skośny liczony z położenia, z daleka przechodzi w równy kolor
function owCarbon(gap,key){let m=patch(new T.MeshPhysicalMaterial({color:0x16171a,roughness:.5,metalness:.2,clearcoat:.75,clearcoatRoughness:.13,envMapIntensity:.8,side:T.DoubleSide}),{vp:'varying vec3 oP,oN;',vb:'oP=position;oN=normal;',fp:'varying vec3 oN;'+OW_GLSL,
col:`{vec3 n=abs(normalize(oN)),p=oP;vec2 w=(n.y>.62?p.xz:n.x>.6?p.zy:p.xy)*170.;vec2 i=floor(w),f=fract(w)-.5;float k=mod(i.x+i.y,4.),up=step(k,1.5),e=1.-smoothstep(.2,1.1,max(fwidth(w.x),fwidth(w.y)));float t=up>.5?1.-1.3*f.x*f.x*2.:.55-1.1*f.y*f.y*2.;diffuseColor.rgb*=mix(.78,.35+t*.95,e);float x=abs(p.x),gap=0.;${gap}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.002),gap);}`});m.customProgramCacheKey=()=>'owc-'+key;return m}
function owPaint(gap,key){let C=new Map;return color=>{if(C.has(color))return C.get(color);let m=patch(new T.MeshPhysicalMaterial({color,roughness:.30,metalness:.38,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:1.08,side:T.DoubleSide}),{vp:'varying vec3 oP;',vb:'oP=position;',fp:OW_GLSL,
col:`{vec3 p=oP;float x=abs(p.x),gap=0.;${gap}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004),gap*.95);}`});m.customProgramCacheKey=()=>'owp-'+key;C.set(color,m);return m}}
// koło: opona z bieżnikiem i napisem, obręcz z pięcioma podwójnymi ramionami, tarcza, zacisk
function owWheel(G,pre,R,W,q=1){let b=new OwB,h=W/2,rot=new T.Matrix4().makeRotationZ(-PI/2),seg=q<1?32:84,lat=(n,p,c,r,m,sg=seg)=>{let g=new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),sg).applyMatrix4(rot),B=new Bits().add(g,ckI(),c,r,m).geo();{let N=g.attributes.normal,ix=g.index.array;for(let i=0;i<ix.length;i++)B.attributes.normal.setXYZ(i,N.getX(ix[i]),N.getY(ix[i]),N.getZ(ix[i]))}b.geo(n,B)},rim=R-.088
let tr=[];for(let x of [-.62,-.24,.24,.62]){let a=x*h;tr.push([R,a-.006],[R-.008,a-.0045],[R-.008,a+.0045],[R,a+.006])}
lat('tyre',[[rim-.004,-h+.022],[rim+.004,-h+.006],[rim+.022,-h-.003],[R-.045,-h-.006],[R-.024,-h+.001],[R-.009,-h+.014],[R-.002,-h+.032],...tr,[R-.002,h-.032],[R-.009,h-.014],[R-.024,h-.001],[R-.036,h+.006],[R-.040,h+.0045],[rim+.026,h+.004],[rim+.022,h+.0015],[rim+.004,h-.006],[rim-.004,h-.022]],0x111112,.88,0)
if(q===1){let B=new Bits,n=44;for(let i=0;i<n;i++)for(let s of [-1,1]){let a=(i+(s>0?.5:0))/n*2*PI,g=new T.BoxGeometry(h*.34,.004,.0045);B.add(g,new T.Matrix4().makeRotationX(a).multiply(mat4(s*h*.80,R-.0035,0,1,1,1,0,s*.35,0)),0x050505,.95)}b.geo('tyre',B.geo())}
lat('rim',[[rim-.026,-h+.02],[rim-.004,-h+.006],[rim+.004,-h+.012],[rim-.012,-h+.03],[rim-.03,0],[rim-.030,h-.075],[rim-.014,h-.035],[rim-.010,h-.012],[rim+.002,h-.004],[rim+.006,h-.010]],0xffffff,.3,.9)
lat('rim',[[.001,h-.050],[.024,h-.050],[.030,h-.055],[.058,h-.062],[.070,h-.085],[.072,h-.12]],0xffffff,.3,.9,40)
{let L=rim-.012,n=q<1?3:9;for(let i=0;i<5;i++)for(let s of [-1,1]){let P=[],I=[],K=[[-1,-.9],[-.55,.55],[0,1],[.55,.55],[1,-.9]],m=K.length;for(let j=0;j<=n;j++){let t=j/n,r=.050+(L-.050)*t,a=i/5*2*PI+s*(.17+.13*t*t),w=.0165-.0055*sin(t*PI)+.006*t*t*t,x=h-.062+.044*t*t-.004,d=.013-.003*t;for(let [e,k] of K){let ta=a+e*w/r;P.push(x+(k>0?k*d:-.022),r*cos(ta),r*sin(ta))}}
for(let j=0;j<n;j++)for(let k=0;k<m;k++){let a=j*m+k,c=j*m+(k+1)%m;I.push(a,c,a+m,c,c+m,a+m)}let g=new T.BufferGeometry;g.setIndex(I);g.setAttribute('position',new T.Float32BufferAttribute(P,3));let z=g.toNonIndexed();z.computeVertexNormals();b.geo('rim',z)}
if(q===1)for(let i=0;i<5;i++){let a=(i+.5)/5*2*PI,B=new Bits;B.c(0xffffff,h-.052,cos(a)*.040,sin(a)*.040,.0065,.012,'x',.3,.9);b.geo('hub',B.geo())}
let B=new Bits;B.c(0x202225,h-.047,0,0,.020,.006,'x',.25,.8);B.c(0xe0701c,h-.0435,0,0,.0145,.003,'x',.3,.3);b.geo('hub',B.geo())}
let dr=rim-.040,dx=h-.135;lat('disc',[[.085,dx-.014],[dr,dx-.014],[dr,dx-.005],[dr-.006,dx-.004],[dr-.006,dx+.004],[dr,dx+.005],[dr,dx+.014],[.085,dx+.014]],0x8b8d90,.38,.75,q<1?24:64);lat('disc',[[.03,dx+.03],[.075,dx+.03],[.088,dx+.014]],0x2a2b2d,.5,.6,32)
if(q===1){let g=new T.CylinderGeometry(.0042,.0042,.0295,7),B=new Bits;for(let i=0;i<30;i++)for(let k=0;k<3;k++){let a=(i+k*.33)/30*2*PI,r=.115+k*(dr-.135)/2.1;B.add(g,mat4(dx,cos(a)*r,sin(a)*r,1,1,1,0,0,PI/2),0x060606,.9)}b.geo('disc',B.geo())
let c=new Bits,w=.075;for(let j=-3;j<=3;j++){let a=j*.125,r=dr-.028;c.add(ckRb(w,.062,r*.135,.012),new T.Matrix4().makeRotationX(a).multiply(mat4(dx,0,(r+.012),1,1,1,PI/2,0,0)),0xe0481a,.32,.1)}b.geo('cal',c.geo())}
for(let n in b.g)G[pre+n]=b.out(n)}
// ---- McLaren W1
const W1B=[ // wiersze od nosa do ogona; kolumny: oś, maska, dolina, grzbiet błotnika, bark, bok góra, bok środek, bok dół, próg
[[0,.405,-2.47],[.30,.405,-2.452],[.55,.41,-2.385],[.76,.425,-2.25],[.885,.445,-2.07],[.945,.45,-1.92],[.955,.36,-1.87],[.955,.25,-1.85],[.95,.14,-1.83]],
[[0,.475,-2.43],[.30,.478,-2.405],[.55,.485,-2.325],[.75,.515,-2.17],[.885,.545,-1.985],[.957,.52,-1.86],[.967,.39,-1.80],[.965,.25,-1.785],[.96,.13,-1.77]],
[[0,.548,-2.20],[.30,.552,-2.18],[.54,.565,-2.11],[.735,.62,-1.97],[.885,.645,-1.83],[.968,.575,-1.75],[.980,.42,-1.725],[.977,.26,-1.72],[.965,.12,-1.72]],
[[0,.632,-1.80],[.30,.642,-1.79],[.54,.665,-1.75],[.735,.742,-1.69],[.885,.735,-1.63],[.975,.62,-1.60],[.987,.44,-1.59],[.982,.26,-1.59],[.965,.12,-1.59]],
[[0,.722,-1.38],[.30,.730,-1.38],[.54,.738,-1.36],[.745,.812,-1.34],[.888,.788,-1.34],[.978,.66,-1.34],[.987,.47,-1.34],[.982,.28,-1.34],[.965,.12,-1.34]],
[[0,.772,-1.05],[.30,.775,-1.05],[.54,.772,-1.04],[.728,.812,-1.02],[.868,.780,-1.02],[.952,.655,-1.02],[.945,.47,-1.02],[.945,.28,-1.02],[.945,.12,-1.02]],
[[0,.775,-.65],[.30,.775,-.65],[.55,.772,-.65],[.722,.782,-.65],[.842,.742,-.65],[.895,.625,-.65],[.835,.46,-.65],[.850,.28,-.65],[.925,.12,-.65]],
[[0,.78,-.15],[.30,.78,-.15],[.55,.778,-.15],[.725,.785,-.15],[.840,.745,-.15],[.882,.635,-.15],[.800,.47,-.15],[.835,.28,-.15],[.930,.12,-.15]],
[[0,.80,.30],[.30,.80,.30],[.55,.80,.30],[.725,.825,.30],[.862,.785,.30],[.912,.66,.30],[.850,.48,.30],[.878,.28,.30],[.940,.12,.30]],
[[0,.835,.75],[.30,.835,.75],[.53,.835,.75],[.722,.888,.75],[.888,.845,.75],[.972,.69,.75],[.962,.49,.75],[.955,.28,.75],[.945,.12,.75]],
[[0,.84,1.34],[.30,.835,1.34],[.52,.835,1.34],[.738,.932,1.34],[.905,.870,1.34],[.990,.70,1.34],[.990,.50,1.34],[.985,.30,1.34],[.960,.15,1.34]],
[[0,.795,1.75],[.30,.795,1.75],[.52,.805,1.75],[.740,.905,1.75],[.900,.838,1.76],[.975,.69,1.76],[.970,.50,1.76],[.955,.33,1.76],[.930,.22,1.76]],
[[0,.735,2.06],[.30,.738,2.06],[.52,.752,2.05],[.735,.838,2.03],[.882,.782,2.00],[.940,.665,1.98],[.932,.50,1.97],[.915,.37,1.96],[.890,.29,1.95]]]
const W1C=[ // kabina: oś, szyba, bok szyby, słupek, okno, podstawa
[[0,.762,-1.38],[.25,.762,-1.345],[.46,.762,-1.235],[.625,.764,-1.05],[.70,.760,-.88],[.742,.738,-.72]],
[[0,.862,-1.12],[.24,.860,-1.095],[.435,.856,-1.0],[.585,.846,-.85],[.668,.812,-.70],[.735,.742,-.55]],
[[0,1.002,-.78],[.225,.998,-.76],[.405,.985,-.69],[.542,.950,-.58],[.648,.865,-.47],[.735,.748,-.35]],
[[0,1.112,-.45],[.21,1.107,-.44],[.385,1.088,-.39],[.515,1.035,-.31],[.636,.910,-.23],[.734,.755,-.14]],
[[0,1.168,-.06],[.20,1.163,-.05],[.372,1.140,-.03],[.502,1.075,0],[.628,.935,.02],[.732,.772,.06]],
[[0,1.176,.30],[.195,1.170,.30],[.36,1.142,.30],[.488,1.075,.31],[.612,.945,.32],[.715,.790,.33]],
[[0,1.140,.66],[.180,1.133,.66],[.332,1.100,.66],[.45,1.035,.66],[.558,.935,.66],[.655,.815,.66]],
[[0,1.070,1.02],[.150,1.060,1.02],[.275,1.025,1.02],[.372,.970,1.02],[.462,.900,1.02],[.55,.815,1.02]],
[[0,.970,1.40],[.105,.962,1.40],[.195,.936,1.40],[.272,.900,1.40],[.350,.855,1.40],[.43,.810,1.40]],
[[0,.862,1.74],[.060,.857,1.74],[.118,.845,1.74],[.178,.828,1.74],[.245,.805,1.74],[.31,.770,1.74]]]
const W1GAP=`gap=max(gap,ln(p.z+.800+.42*(p.y-.70)*step(p.y,.70),.0028)*step(.17,p.y)*step(x,1.1)*step(.70,x));
gap=max(gap,ln(p.z-.155-.55*(p.y-.62),.0028)*step(.17,p.y)*step(.70,x));gap=max(gap,ln(p.y-.175,.0026)*step(-.86,p.z)*step(p.z,.0)*step(.7,x));
gap=max(gap,ln(x-.615-.055*sin(p.z*2.4+.2),.0026)*step(p.z,-1.02)*step(-1.93,p.z)*step(.55,p.y));gap=max(gap,ln(p.z+1.935+.20*x*x*(1.+.6*x),.0026)*step(x,.60)*step(.5,p.y));
gap=max(gap,ln(p.z-.80-.3*(p.y-.8),.0026)*step(.80,p.y)*step(.66,x));gap=max(gap,ln(p.y-.200-.42*max(0.,p.z-1.72),.0026)*step(1.72,p.z)*step(.86,x));`
// kabina w środku liczona z tych samych punktów co szyby
{let k=CARS[0].cab,e=.985;k.z0=-1.34;k.z1=1.72;k.R=pch(W1C.map(r=>[r[0][2],r[0][1]*e]));k.B=pch([[-1.36,.755],[-.9,.75],[-.55,.735],[.06,.765],[.33,.785],[.66,.81],[1.02,.81],[1.72,.77]]);k.W=pch([[-1.36,.10],[-1.335,.22],[-1.22,.45],[-1.05,.61],[-.88,.69],[-.70,.725],[-.35,.722],[.06,.718],[.33,.70],[.66,.64],[1.02,.535],[1.4,.415],[1.72,.30]].map(([z,x])=>[z,x*e]));CKC.w1.dk=0x24262a;k.S=curve2([[0,1],[.27,.988],[.51,.93],[.686,.765],[.858,.41],[1,0],[1.02,-.25]]);CARS[0].W=()=>.79}
function ownW1(){let s=CARS[0],G={},q0=1,range=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)
let Lf=pch([[-2.5,.36],[-2.1,.40],[-1.9,.445],[-1.72,.49],[-1.34,.53],[-1.0,.585],[-.6,.665],[-.1,.712],[.25,.742],[.6,.77]]),Lr=pch([[-.3,.165],[.9,.165],[1.05,.19],[1.72,.34],[1.9,.40],[2.1,.47]]),Dx=pch([[.15,.62],[.42,.655],[.8,.625],[1.4,.575],[2.1,.60]]),Fz=pch([[0,-1.36],[.25,-1.325],[.46,-1.215],[.625,-1.03],[.70,-.86],[.735,-.62]]),Cb=pch([[-1.36,0],[-1.335,.22],[-1.22,.45],[-1.05,.61],[-.88,.69],[-.70,.725],[-.35,.722],[.06,.718],[.33,.70],[.66,.64],[1.02,.535],[1.4,.415],[1.72,.30]])
let dia=(y,z)=>{let ax=-.10,ay=.17,bx=.50,by=.745,L=hypot(bx-ax,by-ay);return -((z-ax)*(by-ay)-(y-ay)*(bx-ax))/L+.045*sin(clamp((y-.17)/.575,0,1)*PI)}
let F={
paint:(x,y,z)=>max(min(Lf(z)-y,max(dia(y,z),Lr(z)-y)),z>.12?Dx(z)-x:-1),
hood:(x,y,z)=>{let w=.155+.125*clamp((z+2.03)/.44,0,1);return y<.5?1:max(rbS(x,z+1.81,w,.215,.05),y-1)},
lamp:(t,u)=>rbS(t-1.40-.05*(u-3.2),(u-3.28)*.42,clamp(.10+.16*(u-2.1),.05,.33),.42,.07),
intk:(x,y,z)=>x<.7?1:rbS(z-.37-.55*(y-.66),y-.655-.22*(z-.36),.165,.050,.045),
vent:(x,y,z)=>x<.7?1:rbS(z+.895-.22*(y-.44),y-.44,.030,.17,.028),
arch:(x,y,z)=>x<.45?-1:max(s.Ra[0]-hypot(z-s.zf,y-s.rf),s.Ra[1]-hypot(z-s.zr,y-s.rr)),
cab:(x,y,z)=>y<.6||z<-1.37||z>1.72?-1:Cb(z)-.028-x,
glassW:(t,u)=>max(rbS(t-1.62,u,1.50,2.87,.35),-t+.12),
glassS:(t,u)=>rbS(t-2.72-.25*(u-4),(u-4.02)*1.0,1.58-.40*max(0,4.1-u),.86,.28)}
let shape=(m)=>{let P=m.P;for(let i=0;i<P.length;i+=3){let x=P[i],y=P[i+1],z=P[i+2];if(x<.5)continue;for(let [zw,r,R] of [[s.zf,s.rf,s.Ra[0]],[s.zr,s.rr,s.Ra[1]]]){let d=hypot(z-zw,y-r)-R;if(y<.78)P[i]+=.016*Math.exp(-d*d/.0045)}
let g=.5*(z+1.0),k=Math.exp(-(((y-.30-.10*(z+.4))/.055)**2))*clamp((z+.92)/.25,0,1)*clamp((.28-z)/.4,0,1);P[i]+=.030*k}owNrm(m);return m}
for(let lod of ['hi','lo']){let q=lod==='hi'?1:.36,B=new OwB,b=new Bits,hi=q===1,K0=0x0b0c0d,K1=0x050505
let ts=[...range(0,1,16*q|0),...range(1,2,22*q|0).slice(1),...range(2,12,150*q|0).slice(1)],m=shape(owGrid(W1B,ts,range(0,8,88*q|0)))
let all=owClip(owClip(m,F.arch),F.cab),holes=f=>(x,y,z,t,u)=>max(-F.hood(x,y,z)-f,-F.intk(x,y,z)-f,-F.vent(x,y,z)-f,-F.lamp(t,u)-f)
let pt=owClip(owClip(all,F.paint),holes(0));B.add('paint',pt)
let inn=owClip(owClip(all,(x,y,z)=>-F.paint(x,y,z)-.05),holes(-.002)),ci=owOff(inn,-.014);B.add('carbon',ci)
if(hi){B.add('paint',owWall(pt,.017));B.add('flat',owWall({...ci,S:inn.S},.03),K1,.8)
// lampy: ciemna obudowa, świecący pas w kształcie haka, druga cienka linia, klosz
let hs=f=>owClip(m,(x,y,z,t,u)=>f(t,u));let hz=hs((t,u)=>F.lamp(t,u)-.02);B.add('flat',owOff(hz,-.045),0x08090a,.35,.2)
B.add('clear',owOff(hs(F.lamp),-.004))
let L1=(t,u)=>min(rbS(t-1.165-.035*(u-3.2),(u-3.20)*.42,.062,.375,.05),rbS(t-1.36-.05*(u-3.2),(u-4.03)*.42,.245,.040,.035)),lz=hs(L1);B.add('lens',owOff(lz,-.020));B.add('flat',owWall(owOff(lz,-.020),.022),0x9fa4a8,.25,.8)
for(let [u,t] of [[2.95,1.45],[3.30,1.50],[3.62,1.56]]){let c=hs((a,b)=>rbS(a-t,(b-u)*.42,.070,.045,.035));B.add('flat',owOff(c,-.026),0x30343a,.08,.9);B.add('flat',owWall(owOff(c,-.026),.018),0x1a1c1e,.4,.6)}
// za wlotami: ciemne wnęki z żebrami
for(let [f,d] of [[F.intk,.13],[F.vent,.10]]){let c=owClip(m,(x,y,z)=>f(x,y,z)-.03);B.add('flat',owOff(c,-d),0x030303,.95);B.add('flat',owWall(owOff(owClip(m,f),-.012),d),0x0a0a0b,.7)}
}else{let c=owClip(m,(x,y,z,t,u)=>-holes(0)(x,y,z,t,u));for(let f of [F.intk,F.vent])B.add('flat',owOff(owClip(m,f),-.05),K1,.9);B.add('flat',owOff(owClip(m,(x,y,z,t,u)=>F.lamp(t,u)),-.02),0x08090a,.35);B.add('lens',owOff(owClip(m,(x,y,z,t,u)=>rbS(t-1.165-.035*(u-3.2),(u-3.20)*.42,.07,.375,.05)),-.010))}
// kanał w masce: dno schodzi w głąb pod nos
{let n=10,w=z=>.155+.125*clamp((z+2.03)/.44,0,1),top=z=>.548+(z+2.20)*.205,P=[],N=[],I=[];let S=new Bits;for(let sd of [-1,1])S.add(owSwp(0,1,1,x=>[[.40,-2.05],[.63,-2.05],[.70,-1.56],[.62,-1.56]]),new T.Matrix4().makeShear(0,0,0,0,0,0).multiply(mat4(sd*.27,0,0,.004,1,1)),K0,.6)
let fl=owSwp(-.275,.275,1,()=>[[.42,-2.04],[.47,-1.92],[.585,-1.72],[.668,-1.585],[.64,-1.585],[.40,-1.95]]);b.add(fl,ckI(),0x101113,.45,.2);b.b(K1,0,.50,-2.045,.56,.16,.01,0,0,0,.9);if(hi)for(let x of [-.14,-.047,.047,.14])b.add(owPl(x,.005,[[-2.03,.44],[-1.70,.60],[-1.66,.632],[-1.90,.55],[-2.03,.52]]),ckI(),0x0d0e0f,.4,.2)
for(let sd of [-1,1])b.add(owSwp(0,.005,1,()=>[[.40,-2.05],[.555,-2.03],[.655,-1.58],[.60,-1.58]]),mat4(sd*.165,0,0,1,1,1).multiply(new T.Matrix4().set(1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1)),K1,.7)}
// przód: splitter, wnęka, żebra, środkowe skrzydełko
let zf=pch([[0,-2.47],[.30,-2.452],[.55,-2.385],[.76,-2.25],[.885,-2.07],[.96,-1.88]]),nx=hi?44:14
B.geo('carbon',owSwp(-.96,.96,nx,x=>{let z=zf(abs(x))-.012+.03*Math.exp(-((x/.16)**2));return [[.092,z],[.104,z+.004],[.118,z+.10],[.118,-1.70],[.092,-1.70]]}))
b.add(owSwp(-.945,.945,nx,x=>{let z=zf(abs(x));return [[.11,z+.26],[.415,z+.20],[.415,z+.24],[.11,z+.30]]}),ckI(),K1,.95)
b.add(owSwp(-.94,.94,nx,x=>{let z=zf(abs(x));return [[.404,z+.004],[.394,z+.012],[.372,z+.21],[.40,z+.21]]}),ckI(),0x0e0f10,.5)
B.geo('carbon',owSwp(-.60,.60,nx,x=>{let z=zf(abs(x))+.045,y=.262-.030*(x/.6)**2;return [[y,z],[y+.010,z+.004],[y+.030,z+.13],[y+.018,z+.13]]}))
for(let sd of [-1,1]){for(let [x,a] of [[.61,.20],[.80,.34]])b.add(owSwp(-.007,.007,1,()=>[[.112,-.02],[.112,.24],[.40,.22],[.405,.03]]),new T.Matrix4().makeTranslation(sd*x,0,zf(x)).multiply(new T.Matrix4().makeRotationY(-sd*a)),0x111214,.35,.3)
for(let y of [.20,.295])b.add(ckRb(.17,.014,.12,.006),mat4(sd*.715,y,zf(.715)+.10,1,1,1,.16,-sd*.55),0x15161a,.35,.3)
B.geo('carbon',owSwp(-.006,.006,1,()=>[[.13,-.05],[.13,.22],[.33,.20],[.29,.02]]),new T.Matrix4().makeTranslation(sd*.965,0,-1.93).multiply(new T.Matrix4().makeRotationY(-sd*.12)))}
if(hi){for(let i=0;i<9;i++)b.add(owSwp(-.58,.58,16,x=>{let z=zf(abs(x))+.185,y=.135+i*.029;return [[y,z],[y+.004,z],[y+.004,z+.012],[y,z+.012]]},false),ckI(),0x1d1f22,.4,.5);for(let i=-14;i<=14;i++)b.b(0x1a1c1f,i*.04,.255,zf(abs(i*.04))+.188,.003,.25,.008,0,0,0,.4,.5)}
// progi i płyta podłogi
{let sec=z=>{let k=clamp((z+.98)/.10,0,1)*clamp((.98-z)/.06,0,1),x=.955+.045*sin(clamp((z+.98)/1.96,0,1)*PI*.5);return [[.088,.72],[.088,x-.01],[.094,x],[.106,x-.002],[.112,x-.03],[.150,.90],[.150,.72]]},g=owSwp(-.965,.965,hi?24:6,sec);for(let sd of [1,-1]){let M=owSwap.clone();if(sd<0)M.premultiply(new T.Matrix4().makeScale(-1,1,1));B.geo('carbon',g,M);if(hi)B.geo('carbon',owSwp(-.005,.005,1,()=>[[.10,.66],[.10,.955],[.215,.965],[.20,.90],[.125,.78]]),mat4(sd*.985,0,0,1,1,1))}}
b.b(K1,0,.125,-.05,1.60,.03,3.5,0,0,0,.95);b.b(K1,0,.33,-1.34,.95,.40,.80,0,0,0,.95);b.b(K1,0,.36,1.35,.98,.46,1.0,0,0,0,.95)
for(let sd of [-1,1])for(let [z,r,R] of [[s.zf,s.rf,s.Ra[0]],[s.zr,s.rr,s.Ra[1]]]){b.add(new T.CylinderGeometry(R+.003,R+.003,.46,hi?48:20,1,true),mat4(sd*.735,r,z,1,1,1,0,0,PI/2),0x050505,.95);b.add(new T.CircleGeometry(R,hi?40:16),mat4(sd*.50,r,z,1,1,1,0,sd*PI/2,0),0x040404,.95)}
// kabina: szyby i węglowa skorupa z jednej powierzchni
let c=owGrid(W1C,range(0,9,120*q|0),range(0,5,50*q|0)),gl=(x,y,z,t,u)=>min(F.glassW(t,u),F.glassS(t,u)),fr=owClip(c,(x,y,z,t,u)=>-gl(x,y,z,t,u));B.add('carbon',fr)
let gg=owOff(owClip(c,gl),-.004);B.add('glass',gg);if(hi){B.add('flat',owWall(fr,.012),0x070708,.5);B.add('flat',owOff(owClip(fr,(x,y,z,t,u)=>gl(x,y,z,t,u)-.10),.0012),0x060607,.22)}
// chrapa na dachu i grzbiet
{let sc=pch([[.10,0],[.22,.030],[.45,.046],[.9,.040],[1.35,.012],[1.5,0]]),sw=pch([[.10,.10],[.30,.135],[.9,.10],[1.5,.035]]),yr=pch(W1C.map(r=>[r[0][2],r[0][1]])),rows=range(.16,1.5,12).map(z=>[0,.35,.7,.92,1].map(u=>[sw(z)*u*1.05,yr(z)-.006+sc(z)*Math.sqrt(max(0,1-u**3.2))-.05*(sw(z)*u)**2*12*.15-(u===1?.02:0),z]));B.add('carbon',owGrid(rows,range(0,12,40*q|0),range(0,4,14*q|0)))
b.add(new T.CircleGeometry(1,20),mat4(0,yr(.158)+.002,.156,.10,.032,1,0,PI,0),K1,.9)
B.geo('carbon',owPl(0,.006,[[1.0,1.08],[1.25,1.045],[1.72,.955],[1.80,.945],[1.80,.84],[1.4,.95]]))}
// pokrywa silnika: żaluzje po bokach grzbietu
let topY=(x,z)=>{let w=0,d=9,P=m.P;for(let i=0;i<P.length;i+=3){if(P[i+1]<.6)continue;let e=(P[i]-x)**2+(P[i+2]-z)**2;if(e<d){d=e;w=P[i+1]}}return w}
if(hi)for(let sd of [-1,1]){for(let i=0;i<7;i++){let z=.98+i*.105,x0=Cb(z)+.015,x1=Dx(z)-.030;b.add(ckRb(x1-x0,.010,.075,.004),mat4(sd*(x0+x1)/2,topY((x0+x1)/2,z)+.010,z,1,1,1,-.32,0,0),0x17181b,.4,.3)}
b.add(owSwp(0,1,1,x=>[0,1].map(k=>[.838,k?1.68:.92])),ckI(),K1)}
// tył: ciemna ściana, siatka, wydechy, listwa, dyfuzor z płetwami
let yt=pch([[0,.735],[.30,.738],[.52,.752],[.735,.838],[.882,.782],[.935,.68]]),ze=pch([[0,2.06],[.52,2.05],[.735,2.03],[.882,2.00],[.94,1.97]])
b.add(owSwp(-.93,.93,hi?40:14,x=>{let a=abs(x),z=ze(a),y=yt(a);return [[.30,z-.09],[y-.050,z-.10],[y-.012,z-.004],[y-.002,z-.004],[y-.004,z-.14],[.30,z-.14]]}),ckI(),0x070708,.6)
B.geo('carbon',owSwp(-.935,.935,hi?44:14,x=>{let a=abs(x)/.935,z=2.155-.13*a*a,y=.415+.055*a**3;return [[y-.022,z-.02],[y-.012,z],[y+.012,z],[y+.030,z-.03],[y+.034,z-.17],[y-.022,z-.17]]}))
B.geo('carbon',owSwp(-.86,.86,hi?20:8,x=>[[.128,1.42],[.21,1.78],[.345,2.10],[.360,2.10],[.30,1.90],[.15,1.42]]))
for(let x of [.09,.29,.49,.70])for(let sd of [-1,1])B.geo('carbon',owPl(sd*x,.009,[[1.55,.150],[1.55,.105],[2.02,.095],[2.15,.13],[2.175,.24],[2.10,.350]]))
for(let sd of [-1,1]){B.geo('carbon',owSwp(-.007,.007,1,()=>[[.105,1.78],[.13,2.06],[.30,2.13],[.47,2.07],[.40,1.80]]),mat4(sd*.905,0,0,1,1,1))
for(let [r,z,c2,ro,mt] of [[.066,2.035,0x8a8076,.22,.95]]){let g=new T.LatheGeometry([[r-.008,-.16],[r-.006,.0],[r-.001,.010],[r+.004,.004],[r+.003,-.03],[r+.002,-.16]].map(a=>new T.Vector2(...a)),hi?40:14).applyMatrix4(mat4(sd*.088,.600,z,1,1,1,PI/2));b.add(g,ckI(),c2,ro,mt);b.add(new T.CircleGeometry(r,24),mat4(sd*.088,.600,z-.12,1,1,1),0x020202,.95)}}
b.add(owSwp(-.20,.20,10,x=>{let k=Math.sqrt(max(0,1-(x/.205)**2)),y=.600;return [[y-.045-.055*k,2.012],[y+.045+.055*k,2.012],[y+.04+.05*k,1.94],[y-.04-.05*k,1.94]]}),ckI(),0x101113,.35,.4)
if(hi){for(let i=0;i<9;i++){let y=.475+i*.026;b.add(owSwp(-.80,.80,20,x=>{let z=ze(abs(x))-.072;return [[y,z],[y+.004,z],[y+.004,z+.010],[y,z+.010]]},false),ckI(),0x1c1e21,.4,.5)}for(let i=-20;i<=20;i++)if(abs(i)>4)b.b(0x191b1e,i*.04,.578,ze(abs(i*.04))-.070,.003,.23,.008,0,0,0,.4,.5)}
// światła tylne: wąski pas pod krawędzią, stop poniżej
let rib=(n,x0,x1,dy,h,dz)=>{for(let sd of [-1,1]){let g=owSwp(x0,x1,hi?18:5,x=>{let z=ze(x)+dz,y=yt(x)+dy;return [[y,z-.02],[y,z],[y+h,z],[y+h,z-.02]]});B.geo(n,g,sd<0?new T.Matrix4().makeScale(-1,1,1):null)}}
rib('tail',.42,.915,-.034,.013,.006);rib('brk',.44,.905,-.058,.009,.002);rib('flat',.40,.925,-.066,.052,-.004)
{let g=B.g.flat;for(let i=g.C.length/3-1;i>=0&&g.C[i*3]===1;i--){g.C[i*3]=g.C[i*3+1]=g.C[i*3+2]=.004;g.M[i*2]=.25}}
b.b(0xd9dbd6,0,.345,2.150,.44,.095,.006,-.12,0,0,.45);b.b(0x2a4fb0,-.205,.345,2.1535,.028,.095,.005,-.12,0,0,.45);b.c(0x5a0a08,0,.455,2.162,.016,.01,'z',.2)
// lusterka
for(let sd of [-1,1]){for(let q of ckTube([[sd*.80,.765,-.70],[sd*.87,.835,-.70],[sd*.955,.872,-.685]],t=>.016-.004*t,10,8))b.add(q,new T.Matrix4,K0,.35);let h=new T.SphereGeometry(1,hi?28:10,hi?18:8);{let p=h.attributes.position;for(let i=0;i<p.count;i++){let z=p.getZ(i);if(z>.25)p.setZ(i,.25+(z-.25)*.12);let x=p.getX(i),y=p.getY(i);p.setXYZ(i,Math.sign(x)*abs(x)**.78,Math.sign(y)*abs(y)**.72,p.getZ(i))}h.computeVertexNormals()}B.geo('carbon',h,mat4(sd*1.000,.895,-.690,.105,.058,.115,0,-sd*.12));b.add(new T.PlaneGeometry(.17,.088),mat4(sd*1.002,.895,-.6525,1,1,1,0,-sd*.12),0xaab4bd,.02,1)}
// drobiazgi: wycieraczka, klamki, wlew
if(hi){for(let t of ckTube([[-.42,.800,-1.215],[-.12,.836,-1.195],[.22,.868,-1.09]],.0055,14,6))b.add(t,ckI(),0x0a0a0b,.6);for(let sd of [-1,1])b.add(ckRb(.012,.018,.13,.005),mat4(sd*.876,.655,-.02,1,1,1,0,0,sd*.2),0x101113,.3,.4)}
// wnętrze: to samo, które widzi kierowca
if(hi){let K={...CKC.w1},g=new T.Group,st=group(g),wo=group(g),wi=group(wo);wo.position.set(...K.wh);wo.rotation.x=-K.tl;ckCabin({s},K,st);ckWheel(K,wi,s);g.updateMatrixWorld(true);g.traverse(e=>{if(e.isMesh)B.geo('int',e.geometry,e.matrixWorld)})}
B.geo('flat',b.geo())
// ruchome skrzydło
{let w=new OwB,X=.885,fz=x=>1.915-.085*(x/X)**2,fy=x=>.935+.012*(1-(x/X)**2);w.geo('carbon',owSwp(-X,X,hi?46:12,x=>owFoil(fy(x),fz(x),.30-.045*(x/X)**2,.030,.014,-.10,hi?10:4)));for(let sd of [-1,1]){w.geo('carbon',owSwp(-.005,.005,1,()=>[[.900,1.70],[.915,1.98],[.975,2.00],[.960,1.76]]),mat4(sd*X,0,0,1,1,1));w.geo('carbon',owPl(sd*.40,.012,[[1.74,.73],[1.86,.73],[1.97,.93],[1.86,.93]]))}
(ownW1.w||={})[lod]=[[w.out('carbon'),'carbon']]}
for(let n in B.g)G[lod+'.'+n]=B.out(n)}
owWheel(G,'f.',s.rf,s.tf);owWheel(G,'r.',s.rr,s.tr)
let st=o=>patch(new T.MeshStandardMaterial({side:T.DoubleSide,...o}),{}),flat=owBit(),M={flat,int:owBit(),carbon:owCarbon(W1GAP,'w1'),glass:owGl(0x05070a,.42),clear:owGl(0xb9c4cc,.14),rim:st({color:0x1c1d20,roughness:.26,metalness:.92}),tyre:flat,disc:flat,cal:flat,hub:flat}
let D={G,M,H:{info:{}},X:{},paint:new Map,own:owPaint(W1GAP,'w1'),wing:ownW1.w};return D}
const OWN={w1:ownW1},OWNC={},ownOn=()=>SET.own===1
function modOf(id){return MOD[id]&&!(OWN[id]&&ownOn())?MOD[id]:OWN[id]?OWNC[id]||=OWN[id]():MOD[id]}
// ---- własny kierowca: ciało z widoku z kabiny plus kask
const OWD={}
function owDriver(c){let id=c.s.id,L=OWD[id];if(!L){let k0=CK;ckBuild(c);let k=CK;CK=k0;c.body.updateMatrixWorld(true);let I=new T.Matrix4().copy(c.body.matrixWorld).invert(),J=new Map;k.dr.traverse(e=>{if(!e.isMesh||!e.visible)return;let M=new T.Matrix4().multiplyMatrices(I,e.matrixWorld),m=e.material;if(!J.has(m))J.set(m,new OwB);let g=e.geometry.clone();g.morphAttributes={};J.get(m).geo('a',g,M)})
let b=new Bits,[x,y,z]=k.K.eye;y-=.005;z-=.03;let h=new T.SphereGeometry(1,36,26),p=h.attributes.position;for(let i=0;i<p.count;i++){let Y=p.getY(i),Z=p.getZ(i);if(Y<-.55)p.setY(i,-.55+(Y+.55)*.35);if(Z<-.2&&Y<-.05)p.setZ(i,Z*1.10)}h.computeVertexNormals();b.add(h,mat4(x,y,z,.118,.130,.138),0xd9dbdc,.22)
let v=new T.SphereGeometry(1,28,8,PI*1.12,PI*.76,PI*.40,PI*.17);b.add(v,mat4(x,y,z,.1215,.1335,.1425),0x07080a,.05,.4);let s=new T.SphereGeometry(1,28,3,0,2*PI,PI*.36,PI*.025);b.add(s,mat4(x,y,z,.1195,.1315,.1395),0xe0701c,.3)
b.add(ckRb(.13,.09,.13,.04),mat4(x,y-.145,z+.02,1,1,1),0x1b1d20,.8)
L=OWD[id]=[...J].map(([m,B])=>[B.out('a'),m]);L.push([b.geo(),bitM()]);c.body.remove(k.g)}
let g=c.drv=group(c.body);for(let [q,m] of L){let e=new T.Mesh(q,m);e.castShadow=e.receiveShadow=true;g.add(e)}}
// ---- własny dźwięk V8: impulsy ośmiu cylindrów puszczone przez rezonanse wydechu, osobno dla pięciu zakresów obrotów, z gazem i bez
const OWR=[1100,2200,3800,5900,8300],owS=[]
const owSndOn=c=>c.s.id==='w1'&&(!SND.w1||ownOn())
function owSynth(i,on){let k=i*2+on;if(owS[k])return owS[k];let sr=audio.sampleRate,R_=OWR[i],cy=120/R_,n=Math.max(4,Math.round(.95/cy)),len=Math.round(n*cy*sr),x=new Float32Array(len),seed=77+k*13,rnd=()=>(seed=seed*16807%2147483647)/2147483647
let cyl=[1,.90,1.05,.94,1.02,.88,1.07,.96],t1=.00042,t2=on?.0021:.0030,w=Math.round(sr*.012)
for(let c=0;c<n;c++)for(let j=0;j<8;j++){let at=(c+(j+(j%2?.035:0))/8)*cy*sr+(rnd()-.5)*sr*cy*.004,A=cyl[j]*(on?1+.14*(rnd()-.5):.55+.7*rnd()*rnd()),s=Math.floor(at);for(let q=0;q<w;q++){let t=(q-(at-s))/sr;if(t<0)continue;let e=Math.exp(-t/t2)-Math.exp(-t/t1);x[(s+q)%len]+=A*e*(1+(on?.55:.8)*(rnd()-.5))-A*.34*Math.exp(-(((t-.0045)/.0016)**2))}}
let m=0;for(let v of x)m+=v;m/=len;for(let q=0;q<len;q++)x[q]-=m
// rezonanse stałe w hercach: dlatego brzmienie nie robi się „myszowate” na wysokich obrotach
let y=new Float32Array(len),F=on?[[88,2.2,1.1],[168,2.6,1.25],[315,3,1.0],[560,3.2,.85],[980,3.5,.72],[1720,3.2,.50],[2900,2.6,.34],[4700,2,.17]]:[[82,2.4,1.2],[155,2.8,1.1],[290,3,.8],[520,3.2,.45],[900,3.4,.25],[1500,3,.12]]
for(let [f,Q,a] of F){let o=2*PI*f/sr,al=sin(o)/(2*Q),b0=al/(1+al),a1=-2*cos(o)/(1+al),a2=(1-al)/(1+al),x1=0,x2=0,y1=0,y2=0;for(let p=0;p<2;p++)for(let q=0;q<len;q++){let v=b0*(x[q]-x2)-a1*y1-a2*y2;x2=x1;x1=x[q];y2=y1;y1=v;if(p)y[q]+=v*a}}
for(let q=0;q<len;q++)y[q]+=x[q]*(on?.16:.05);let e=0;for(let v of y)e+=v*v;e=Math.sqrt(e/len)||1;let B=audio.createBuffer(1,len,sr),d=B.getChannelData(0),z=0;for(let q=0;q<len;q++){let v=y[q]/e;d[q]=Math.tanh(v*(on?.62:.42))*.52;z+=d[q]*d[q]}z=Math.sqrt(z/len);for(let q=0;q<len;q++)d[q]*=.24/z;return owS[k]=B}
function owVoice(){let g=audio.createGain(),l=audio.createBiquadFilter(),b=audio.createBiquadFilter(),p=audio.createStereoPanner(),N=[];l.type='lowpass';l.Q.value=.5;b.type='lowshelf';b.frequency.value=170;b.gain.value=5;g.gain.value=0;g.connect(b);b.connect(l);l.connect(p);p.connect(RA.g)
for(let i=0;i<OWR.length;i++)for(let on of [0,1]){let s=audio.createBufferSource(),v=audio.createGain();s.buffer=owSynth(i,on);s.loop=true;v.gain.value=0;s.connect(v);v.connect(g);s.start(0,Math.random()*.5);N.push({s,v,i,on})}
let s={stop(){for(let q of N)try{q.s.stop()}catch{}g.disconnect();p.disconnect()}};RA.n.push(s);return {ow:N,g,l,p,s,gs:0}}
function owMix(c,e,own,d,g,r){let L=Math.log(r),n=OWR.length,dp=own?1:1+clamp((c.dv||0)/340,-.2,.2);e.gs+=(g-e.gs)*.35;for(let q of e.ow){let a=Math.log(OWR[q.i]),lo=q.i?Math.log(OWR[q.i-1]):-9,hi=q.i<n-1?Math.log(OWR[q.i+1]):99,w=L<a?clamp((L-lo)/(a-lo),0,1):clamp((hi-L)/(hi-a),0,1);if(!q.i&&L<a||q.i===n-1&&L>a)w=1;w=sin(w*PI/2)*(q.on?Math.sqrt(e.gs):Math.sqrt(1-e.gs)*.72);approach(q.v.gain,w,.03);approach(q.s.playbackRate,r*dp/OWR[q.i],.02)}
let k=own&&inCar();approach(e.l.frequency,(k?1500:3800)+e.gs*(k?2600:9500)*(.35+r/9000),.05);approach(e.g.gain,OWV*(own?k?.85:1:.9/(1+(d/16)**1.6))*(.60+.40*e.gs)*(.75+r/24000),.05)}
let OWV=1
