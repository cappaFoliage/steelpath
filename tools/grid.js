// ===== SEKCJE I POCISKI: rzut budynku dzieli się na kwadraty, które walą się osobno; APCR, HEAT i HE niszczą ściany po swojemu =====
const HPT=[2750,2700,2500,2750,2700,2450,1950,2750,2700,2450,2400,2300,2500,2200,2500,2450,2700,2650,2350,2400,2600,2550,2550,2600,2300,1900,2650,2400,2300,2400,2700,2500],DMT={105:320,120:450,125:480,130:520}
const hpOf=t=>HPT[t]||2500,shellDmg=(t,am,pen=0)=>DMT[fleet[t].mm]*AMMO[am].k*range(.75,1.25)*.92**pen
const HESH=[7,8,26,6,24,25],amName=(t,i)=>i===2&&HESH.includes(t)?'HESH':AMMO[i].n
// ---- siatka: bok kwadratu z krótszej ściany (dom 2×2, dłuższy 2×4, 2×6, blok i wieżowiec odpowiednio więcej)
function secInit(b,top){let W=b.W,D=b.kind==='church'?34:b.D,c=clamp(min(W,D)/2,3.2,7.5);b.nu=clamp(Math.round(W/c),2,24);b.nw=clamp(Math.round(D/c),2,24);b.gW=W;b.gD=D;b.nl=max(1,Math.round((top-b.y)/3));b.lh=(top-b.y)/b.nl;b.sx=new Float32Array(b.nl*b.nu*b.nw)}
const cellOf=(b,x,z)=>{let cs=cos(b.a),sn=sin(b.a),dx=x-b.x,dz=z-b.z,i=clamp(Math.floor((dx*cs+dz*sn)/b.gW*b.nu+b.nu/2),0,b.nu-1),j=clamp(Math.floor((-dx*sn+dz*cs)/b.gD*b.nw+b.nw/2),0,b.nw-1);return j*b.nu+i}
function stories(b){let n=b.nu*b.nw,S=Array.from({length:b.nl},()=>new Float64Array(n));for(let o of b.K){if(!o.on||o.fl||o.win>o.A*.7)continue;let q=o.cl??=cellOf(b,o.x,o.z),m=o.m*(1-(o.cv||0)),a=clamp(Math.floor((o.y+o.lo[1]-b.y)/b.lh),0,b.nl-1),e=clamp(Math.floor((o.y+o.hi[1]-b.y)/b.lh),a,b.nl-1);for(let l=a;l<=e;l++)S[l][q]+=m/(e-a+1)}return S}
function gridFall(b){let S=stories(b),{nu,nw}=b,n=nu*nw,cs=cos(b.a),sn=sin(b.a);for(let l=0;l<b.nl;l++){let s0=0,s1=0,gone=0,av,dead=new Uint8Array(n);for(let q=0;q<n;q++)s0+=b.S0[l][q];if(s0<b.M0*.012)continue;av=s0/n
for(let q=0;q<n;q++){let a=b.S0[l][q];s1+=S[l][q];if(a>av*.15&&S[l][q]/a-b.sx[l*n+q]<.40){dead[q]=1;gone+=a}}
if(!gone&&s1>s0*.5)continue
// kwadrat bez własnych ścian idzie za sąsiadami
for(let q=0;q<n;q++)if(!dead[q]&&b.S0[l][q]<=av*.15){let i=q%nu,j=q/nu|0,m=0,d=0;for(let [u,w] of [[1,0],[-1,0],[0,1],[0,-1]]){let x=i+u,y=j+w;if(x<0||y<0||x>=nu||y>=nw)continue;m++;d+=dead[y*nu+x]}if(m&&d>=m-.5)dead[q]=1}
let all=gone>s0*.62||s1<s0*(b.kind==='mill'||b.kind==='church'?.5:.36),out=[],y=b.y+l*b.lh;for(let o of b.K){if(!o.on||o.y<y+(all?.3:min(1.1,b.lh*.35)))continue;let q=o.cl??=cellOf(b,o.x,o.z);if(all||dead[q]){let i=q%nu,j=q/nu|0,u=i===0?-1:i===nu-1?1:0,w=j===0?-1:j===nw-1?1:0;out.push([o,u*.7,w*.7])}}
if(out.length)return out}return []}
// ---- okrągłe wyrwy: do sześciu na bryłę, wycinane w cieniowaniu i w promieniach
const HW=384,HRW=64;let HD=null,HTEX=null,HN=0
function holeReset(){HN=0;HD||=new Float32Array(HW*HRW*4);HD.fill(0);if(!HTEX){HTEX=new T.DataTexture(HD,HW,HRW,T.RGBAFormat,T.FloatType);HTEX.minFilter=HTEX.magFilter=T.NearestFilter;HTEX.generateMipmaps=false}HTEX.needsUpdate=true}
const HDEP=[[.6,1.1],[.7,.62],[.8,.62]]
function inHole(o,x,y,z){for(let h of o.hl||[]){let a=x-h.x,b=y-h.y,c=z-h.z,d=-(a*h.nx+b*h.ny+c*h.nz);if(d<-HDEP[h.t][0]||d>HDEP[h.t][1])continue;if(a*a+b*b+c*c-d*d<(h.r*.86)**2)return true}return false}
function holeAdd(o,x,y,z,n,r,t){let L=o.hl||=[],i=L.length;for(let k=0;k<L.length;k++){let h=L[k];if(hypot(h.x-x,h.y-y,h.z-z)<max(h.r,r)*.3){if(h.r>=r)return;i=k;break}}if(i>5){i=0;for(let k=1;k<6;k++)if(L[k].r<L[i].r)i=k;if(L[i].r>r)return}
if(!o.hw){if(HN>=HW/12*HRW)return;o.hw=++HN;KD[((o.k/170|0)*KW+(o.k%170)*3)*4+7]=o.hw;kDirty=true}
L[i]={x,y,z,nx:n.x,ny:n.y,nz:n.z,r,t};let h=o.hw-1,q=((h/32|0)*HW+(h%32)*12+i*2)*4;HD.set([x,y,z,r,n.x,n.y,n.z,t],q);HTEX.needsUpdate=true}
// ile ściany w bryle zostało wybite: próbki 7×7 na płaszczyźnie trafienia
function holeCover(b,o,n,q){let cs=cos(b.a),sn=sin(b.a),u=n.x*cs+n.z*sn,w=-n.x*sn+n.z*cs,ax=abs(n.y)>.7?1:abs(u)>abs(w)?0:2,[A,B]=[[1,2],[0,2],[0,1]][ax],M=(o.cm||=[0,0,0].map(()=>new Uint8Array(49)))[ax],s=0
for(let i=0;i<49;i++){if(!M[i]){let p=[0,0,0];p[A]=o.lo[A]+(o.hi[A]-o.lo[A])*((i%7+.5)/7);p[B]=o.lo[B]+(o.hi[B]-o.lo[B])*(((i/7|0)+.5)/7);let X=o.x+p[0]*cs-p[2]*sn-q.x,Y=o.y+p[1]-q.y,Z=o.z+p[0]*sn+p[2]*cs-q.z,d=X*n.x+Y*n.y+Z*n.z;if(X*X+Y*Y+Z*Z-d*d<q.r*q.r*.9)M[i]=1}s+=M[i]}
o.cv=max(o.cv||0,s/49)}
function chunkRay(b,o,d,far){let best=far,hit=null,nx=0,ny=0,nz=0;for(let k of b.K){if(!k.on)continue;let dx=k.x-o.x,dy=k.y-o.y,dz=k.z-o.z,t=dx*d.x+dy*d.y+dz*d.z;if(t<-k.r||t-k.r>best||dx*dx+dy*dy+dz*dz-t*t>k.r*k.r)continue
let P=k.P;for(let i=0;i<P.length;i+=9){let ax=P[i],ay=P[i+1],az=P[i+2],e1x=P[i+3]-ax,e1y=P[i+4]-ay,e1z=P[i+5]-az,e2x=P[i+6]-ax,e2y=P[i+7]-ay,e2z=P[i+8]-az,px=d.y*e2z-d.z*e2y,py=d.z*e2x-d.x*e2z,pz=d.x*e2y-d.y*e2x,D=e1x*px+e1y*py+e1z*pz;if(abs(D)<1e-9)continue;let tx=o.x-ax,ty=o.y-ay,tz=o.z-az,u=(tx*px+ty*py+tz*pz)/D;if(u<0||u>1)continue;let qx=ty*e1z-tz*e1y,qy=tz*e1x-tx*e1z,qz=tx*e1y-ty*e1x,v=(d.x*qx+d.y*qy+d.z*qz)/D;if(v<0||u+v>1)continue;let s=(e2x*qx+e2y*qy+e2z*qz)/D
if(s>.001&&s<best){if(k.hl&&inHole(k,o.x+d.x*s,o.y+d.y*s,o.z+d.z*s))continue;best=s;hit=k;nx=e1y*e2z-e1z*e2y;ny=e1z*e2x-e1x*e2z;nz=e1x*e2y-e1y*e2x}}}
if(!hit)return null;let n=V(nx,ny,nz).normalize();if(n.dot(d)>0)n.negate();return {s:best,k:hit,n,p:o.clone().addScaledVector(d,best)}}
// normalna ściany; wnęki okien i gzymsy liczą się jak ściana, na której siedzą
function wallN(b,n,D){let cs=cos(b.a),sn=sin(b.a),bn=null,bd=-2;for(let a of [V(cs,0,sn),V(-cs,0,-sn),V(-sn,0,cs),V(sn,0,-cs)]){let k=n&&-n.dot(D)>.25&&abs(n.y)<.35?a.dot(n):-a.dot(D);if(k>bd){bd=k;bn=a}}if(n&&-n.dot(D)>.25&&(abs(n.y)>=.35||bd<.9))return n;return bn}
// ---- trafienie pociskiem; zwraca bryły, które wypadają ze ściany
const SXK=[.05,.19,.3]
function shellB(b,m,silent){let D=V(...m.d).normalize(),P=V(...m.p),am=m.a,H=chunkRay(b,P.clone().addScaledVector(D,-1.2),D,am?4:7);if(!H&&am<2)return null
let q=H?H.p:P,n=wallN(b,H?.n,D),ax=am?n:D.clone().negate(),r=m.r,out=[],cs=cos(b.a),sn=sin(b.a),hit=0
for(let o of b.K){if(!o.on)continue;let dx=q.x-o.x,dy=q.y-o.y,dz=q.z-o.z;if(dx*dx+dy*dy+dz*dz>(o.r+r)**2)continue;let u=dx*cs+dz*sn,w=-dx*sn+dz*cs,d=hypot(max(o.lo[0]-u,0,u-o.hi[0]),max(o.lo[1]-dy,0,dy-o.hi[1]),max(o.lo[2]-w,0,w-o.hi[2]));if(d>r)continue
if(am===0){if(o!==H.k&&d>r*.7)continue}
else{// tylko warstwa przy powierzchni: wnętrze zostaje nietknięte
let near=1e9;for(let i=0;i<8;i++){let a=(i&1?o.hi:o.lo)[0],c=(i&4?o.hi:o.lo)[2],y=(i&2?o.hi:o.lo)[1];near=min(near,(dx-(a*cs-c*sn))*n.x+(dy-y)*n.y+(dz-(a*sn+c*cs))*n.z)}if(near>.45)continue}
hit++;if(o.win>o.A*.5){if(d<r*(am?1:.7)){o.on=false;out.push(o)}continue}
holeAdd(o,q.x,q.y,q.z,ax,r,am);holeCover(b,o,n,{x:q.x,y:q.y,z:q.z,r});if(o.cv>.7){o.on=false;out.push(o)}}
if(!hit)return null
let l=clamp(Math.floor((q.y-b.y)/b.lh),0,b.nl-1),N=b.nu*b.nw;b.sx[l*N+cellOf(b,q.x-n.x*.4,q.z-n.z*.4)]+=SXK[am]*clamp(m.k/100,.7,1.3)
// wybuch w środku, po wlocie przez wyrwę, rozpiera też sekcję, przez którą pocisk wpadł
if(am){let u=(q.x-b.x)*cs+(q.z-b.z)*sn,w=-(q.x-b.x)*sn+(q.z-b.z)*cs,du=-(D.x*cs+D.z*sn),dw=D.x*sn-D.z*cs,k=min(abs(du)>1e-4?((du>0?b.gW:-b.gW)/2-u)/du:1e9,abs(dw)>1e-4?((dw>0?b.gD:-b.gD)/2-w)/dw:1e9);if(k>1.5&&k<60){let y=q.y-D.y*k,e=clamp(Math.floor((y-b.y)/b.lh),0,b.nl-1);b.sx[e*N+cellOf(b,q.x-D.x*(k-.4),q.z-D.z*(k-.4))]+=SXK[am]*.8*clamp(m.k/100,.7,1.3)}}
if(!silent)shellFx(q,n,D,am,r);return out}
// cegły lecą od ściany na zewnątrz, APCR wyrywa odłamki też po drugiej stronie
function shellFx(q,n,D,am,r){let U=V(n.z,0,-n.x);if(U.lengthSq()<.01)U.set(1,0,0);U.normalize();let W=n.clone().cross(U),br=new T.Color(.21,.10,.07),pl=new T.Color(.36,.33,.28);for(let i=0,c=[7,20,52][am];i<c;i++){let a=R(0,6.28),k=Math.sqrt(Math.random())*r,p=q.clone().addScaledVector(U,cos(a)*k).addScaledVector(W,sin(a)*k).addScaledVector(n,.12),v=n.clone().multiplyScalar(R(1.5,am===2?7:5)).addScaledVector(U,cos(a)*R(0,2.5)).addScaledVector(W,sin(a)*R(0,2.5));if(!am&&i%2){p.addScaledVector(D,.7);v.copy(D).multiplyScalar(R(3,9)).add(rv(1.2))}v.y+=R(0,2);brickBit(p,v,R(.06,am===2?.26:.16),(Math.random()<.65?br:pl).clone().multiplyScalar(R(.7,1.25)))}
for(let i=0,c=[2,4,10][am];i<c;i++){let a=R(0,6.28),k=Math.random()*r;emit(0,q.clone().addScaledVector(U,cos(a)*k).addScaledVector(W,sin(a)*k),n.clone().multiplyScalar(R(1,3.5)).add(rv(.8,.6)),{s0:R(.4,.9),s1:R(1.6,am===2?4.4:2.8),life:R(1.2,3.2),c:isSnow()?0xc9c9c9:0x94908a,a:.5,dr:1.5})}}
const HGL=`uniform highp sampler2D hT2;flat in float vH;vec4 hf(float h,int j){float r=floor(h/32.);return texelFetch(hT2,ivec2(int(h-r*32.+.5)*12+j,int(r+.5)),0);}
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
`
