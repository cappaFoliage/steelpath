// ===== AUTA: nitro, drift, wyścigi, ulepszenia, uszkodzenia, rekwizyty uliczne, blokady =====
let NF={cash:1500,up:{},best:{},cam:{}},nfFlash=0,nfMsg=[],nfPop=0,GARS=[],TRAPS=[],RACES=[],RIV=[],NR=null,SPK=null,nfMk=[],nfWasOn=0,nfChaseT=0,nfBlockT=0,nfInd=0,nfLight=1,nfHorn=null,NFI=null,nfSave_=0,flames=null,nfAsk=null,nfJet=[]
try{Object.assign(NF,JSON.parse(localStorage.getItem('zs-nfs')||'{}'))}catch{}
const nfSave=()=>{nfSave_=0;try{localStorage.setItem('zs-nfs',JSON.stringify(NF))}catch{}}
const NFUP=[['eng','Silnik',[4000,9000,18000]],['tyr','Opony',[3000,7000,14000]],['brk','Hamulce',[2000,5000,9000]],['wgt','Odchudzenie',[3000,8000,16000]],['nos','Nitro',[2500,6000,12000]]]
const nfUp=(t,k)=>NF.up[CARS[t].id]?.[k]||0
function nfApply(c){let p=c.s.ph;if(!p)return c;let g=k=>nfUp(c.type,k),w=1-g('wgt')*.045;c.pw0=1+g('eng')*.12;c.phx={...p,m:p.m*w,I:p.I*w,mu:p.mu*(1+g('tyr')*.05),bf:p.bf*(1+g('brk')*.12),br:p.br*(1+g('brk')*.12)};c.nosMax=3+g('nos')*1.3;c.nosP=.42+g('nos')*.07;c.nos??=1;c.dmg??=0;c.flat??=[0,0,0,0];c.pull??=0;c.dr={p:0,m:1,t:0};return c}
function nfPay(n,why){n=Math.round(n);NF.cash=max(0,NF.cash+n);if(why)nfNote(tr(why)+'  '+(n<0?'−':'+')+'$'+abs(n));nfSave_||=performance.now()+1500}
function nfNote(t){nfMsg.unshift({t,l:3.4});nfMsg.length=min(4,nfMsg.length)}
const nfUsd=n=>'$'+String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,' ')
// ---- rekwizyty: bryły sztywne, zostają tam, gdzie upadły
let NP=[],NPM={},NPG=new Map,NPA=[]
const npk=(x,z)=>Math.floor(x/12)*4096+Math.floor(z/12)
// r: półwymiary, m: masa, brk: ile prędkości trzeba, żeby zerwać
const NPK={lamp:{h:[.12,2.7,.12],m:85,v:4.5,parts:[['c',.07,5.4,.07,0,0,0,0x353639],['b',.08,.08,1.5,0,2.7,.7,0x353639],['b',.3,.12,.7,0,2.66,1.3,0x2a2927],['c',.13,.5,.13,0,-2.45,0,0x2c2d30]]},
cone:{h:[.18,.36,.18],m:3,v:0,parts:[['k',.16,.68,.16,0,.02,0,0xd9480f],['c',.115,.12,.115,0,.02,0,0xe8e6de],['b',.38,.05,.38,0,-.335,0,0x1b1b1c]]},
bin:{h:[.28,.5,.28],m:22,v:1.5,parts:[['c',.26,.9,.26,0,-.05,0,0x2f4a37],['c',.29,.08,.29,0,.44,0,0x1f2f25],['c',.2,.03,.2,0,.49,0,0x101211]]},
hyd:{h:[.16,.42,.16],m:60,v:3.5,parts:[['c',.13,.68,.13,0,-.06,0,0xa3231a],['c',.16,.1,.16,0,.3,0,0xa3231a],['c',.06,.09,.06,0,.39,0,0xb9b39c],['b',.42,.13,.13,0,.08,0,0xb9b39c],['c',.18,.06,.18,0,-.39,0,0x7a1a14]]},
bench:{h:[.85,.42,.3],m:48,v:2.5,parts:[['b',1.7,.05,.42,0,0,0,0x6d4a2b],['b',1.7,.32,.05,0,.26,.2,0x6d4a2b],['b',.07,.42,.42,-.7,-.21,0,0x26282a],['b',.07,.42,.42,.7,-.21,0,0x26282a]]},
crate:{h:[.42,.36,.42],m:16,v:0,parts:[['b',.84,.72,.84,0,0,0,0x8a6b43],['b',.88,.09,.88,0,.3,0,0x6b5132],['b',.88,.09,.88,0,-.3,0,0x6b5132]]},
barr:{h:[.75,.5,.18],m:24,v:0,parts:[['b',1.5,.2,.05,0,.36,0,0xd8d5ca],['b',.36,.2,.055,-.5,.36,0,0xb3271b],['b',.36,.2,.055,.2,.36,0,0xb3271b],['b',1.5,.2,.05,0,-.02,0,0xd8d5ca],['b',.36,.2,.055,-.2,-.02,0,0xb3271b],['b',.36,.2,.055,.5,-.02,0,0xb3271b],['b',.06,1,.34,-.66,0,0,0x7d7f80],['b',.06,1,.34,.66,0,0,0x7d7f80]]},
sign:{h:[.05,1.25,.05],m:18,v:2,parts:[['c',.035,2.5,.035,0,0,0,0x8b8f90],['c',.32,.03,.32,0,1.0,.05,0xe9e7df,1.5708],['c',.25,.034,.25,0,1.0,.052,0xb3271b,1.5708],['b',.34,.09,.05,0,1.0,.058,0xe9e7df]]},
speed:{h:[.2,1.5,.2],m:120,v:6,parts:[['c',.08,2.6,.08,0,-.2,0,0x55595a],['b',.5,.62,.4,0,1.2,0,0x9a9d98],['c',.12,.05,.12,0,1.28,.2,0x0b0d10,1.5708],['b',.3,.12,.03,0,1.02,.2,0xe8e6de]]}}
function npGeo(parts){let P=[],N=[],C=[],q=new T.Color,v=new T.Vector3,M=new T.Matrix4,E=new T.Euler,Q=new T.Quaternion;for(let [k,sx,sy,sz,x,y,z,c,rx=0] of parts){let g=(k==='b'?new T.BoxGeometry(sx,sy,sz):k==='k'?new T.CylinderGeometry(sx*.22,sx,sy,14):new T.CylinderGeometry(sx,sx,sy,14)).toNonIndexed();M.compose(new T.Vector3(x,y,z),Q.setFromEuler(E.set(rx,0,0)),new T.Vector3(1,1,1));g.applyMatrix4(M);P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);q.setHex(c);for(let i=0;i<g.attributes.position.count;i++)C.push(q.r,q.g,q.b)}
let g=new T.BufferGeometry;for(let [k,a] of [['position',P],['normal',N],['color',C]])g.setAttribute(k,new T.Float32BufferAttribute(a,3));return g}
function npAdd(kind,x,z,a=0,dy=0,xt=null){let k=NPK[kind],p={kind,k,x,y:rideY(x,z)+k.h[1]+dy,z,q:new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),a),v:new T.Vector3,w:new T.Vector3,up:true,live:false,i:0,xt};NP.push(p);let g=npk(x,z);p.g=g;NPG.has(g)?NPG.get(g).push(p):NPG.set(g,[p]);return p}
function npReset(){NP=[];NPM={};NPG=new Map;NPA=[]}
function npPlace(){ // ulice, plac i place budowy
let clear=(x,z)=>!inSolid(x,z,.4)
for(let i=-2;i<3;i++)for(let j=-2;j<3;j++){let cx=i*90,cz=j*90;for(let s of [-1,1])for(let ax of [0,1]){let at=(t,e)=>ax?[cx+s*e,cz+t]:[cx+t,cz+s*e],face=ax?(s>0?PI/2:-PI/2):(s>0?0:PI),add=(k,t,e,a=face)=>{let [x,z]=at(t,e);if(clear(x,z))npAdd(k,x,z,a)}
add('hyd',-34.5+(ax*3),37.4);if(rand()<.8)add('bin',-20+range(-3,3),37.2);if(rand()<.8)add('bin',21+range(-2,2),37.2);if(rand()<.55)add('bench',range(4,14),36.6,face+PI);if(rand()<.5)add('sign',35.5,38.1);if(rand()<.4)for(let q=0;q<3;q++)add('crate',-9+q*.95,36.7,face+range(-.2,.2))}}
let [x0,x1,z0,z1]=PADX;for(let i=0;i<9;i++)for(let s of [-1,1])npAdd('cone',x0+22+i*11,(z0+z1)/2+s*(16+8*sin(i*.9)));for(let i=0;i<4;i++)for(let j=0;j<4-i;j++)npAdd('crate',x1-14+j*.9+i*.45,z0+14,0,i*.725)
for(let [a,b] of [[-225,-90],[90,225],[0,-135]])for(let i=0;i<4;i++){npAdd('barr',a+(i-1.5)*1.7,b+4.9,0);npAdd('cone',a-4+i*.1,b+2-i*2.6)}}
function npBuild(){let n={};for(let p of NP)n[p.kind]=(n[p.kind]||0)+1;let m=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:.1}),{})
for(let k in n){let o=NPM[k]=new T.InstancedMesh(npGeo(NPK[k].parts),m,n[k]+(k==='barr'?40:0));o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.userData.own=1;o.count=0;scene.add(o)}
for(let p of NP){p.i=NPM[p.kind].count++;npSet(p)}}
const npM=new T.Matrix4,npS=new T.Vector3(1,1,1),npV=new T.Vector3,npQ=new T.Quaternion
function npSet(p){let o=NPM[p.kind];npM.compose(npV.set(p.x,p.y,p.z),p.q,npS);o.setMatrixAt(p.i,npM);o.instanceMatrix.needsUpdate=true}
function npMove(p){let g=npk(p.x,p.z);if(g===p.g)return;let a=NPG.get(p.g);a.splice(a.indexOf(p),1);p.g=g;NPG.has(g)?NPG.get(g).push(p):NPG.set(g,[p])}
function npHitCar(c){let sp=hypot(c.u,c.v);if(sp<.4)return;let X=c.x,Z=c.z,w=c.fit.w,l=c.fit.l,ca=cos(c.a),sa=sin(c.a)
for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){let L=NPG.get(npk(X+i*12,Z+j*12));if(L)for(let p of L){let dx=p.x-X,dz=p.z-Z;if(abs(dx)>5||abs(dz)>5)continue;let lx=dx*ca-dz*sa,lz=dx*sa+dz*ca,r=p.up?max(p.k.h[0],p.k.h[2])*.8:max(...p.k.h)*.45,ox=w+r-abs(lx),oz=l+r-abs(lz);if(ox<=0||oz<=0||p.y-c.y>1.6+p.k.h[1])continue
let nx,nz;if(ox<oz){let s=Math.sign(lx)||1;nx=s*ca;nz=-s*sa;}else{let s=Math.sign(lz)||1;nx=s*sa;nz=s*ca;ox=oz}
let vx=-sa*c.u-ca*c.v+c.w*dz,vz=-ca*c.u+sa*c.v-c.w*dx,vn=(vx-p.v.x)*nx+(vz-p.v.z)*nz;if(vn<=0)continue
let m=c.s.m,pm=p.k.m
if(p.up&&sp<p.k.v){c.x-=nx*ox;c.z-=nz*ox;c.u*=.3;c.v*=.3;continue}
let J=vn*1.25*pm*m/(pm+m),f=dir(c.a);if(p.up){J*=1.5;npBreak(p,c,vn)}
c.u-=J/m*(nx*f.x+nz*f.z);c.v-=J/m*(nx*ca-nz*sa);p.v.x+=nx*J/pm;p.v.z+=nz*J/pm;p.v.y+=min(5,vn*(p.kind==='lamp'?.05:.22)*R(.6,1.3))
let k=min(9,vn*.55)/(p.k.h[1]+.4);p.w.set(nz*k+R(-1,1),R(-2,2)*k*.4,-nx*k+R(-1,1));if(!p.live){p.live=true;NPA.push(p)}p.t=0
if(vn>4&&!c.net){let t=performance.now();if(!(p.snd>t)){p.snd=t+300;rideSfx('hit',min(.7,vn/40+pm/260),p.x,p.z);if(pm>50){shake=c===RC?max(shake,min(.16,vn*.006)):shake;nfHit(c,p.x,p.z,vn*pm/420)}}}}}}
function npBreak(p,c,v){p.up=false
if(p.kind==='lamp'){let e=p.xt;if(e){lamps=lamps.filter(l=>l!==e.l);if(e.pts){e.pts.setY(e.i,-90);e.pts.needsUpdate=true}for(let b of [e.s])for(let [,l] of SG){let i=l.indexOf(b);if(i>=0)l.splice(i,1)}}for(let i=0;i<9;i++)emit(2,V(p.x,p.y+2.4,p.z),V(R(-2,2),R(-1,2),R(-2,2)),{s0:.014,l:.1,life:R(.3,.8),c:0xffd9a0,up:-.3,dr:.5})}
if(p.kind==='hyd')nfJet.push({x:p.x,z:p.z,y:rideY(p.x,p.z),t:26})
if(p.kind==='speed'&&c===RC){nfPay(-500,'Zniszczony fotoradar');if(!pvp||NET.host){chaseOn()}}}
function npStep(dt){if(!NPA.length)return;let n=Math.ceil(dt/.012),h=dt/n
NPA=NPA.filter(p=>{p.t+=dt;let H=p.k.h,C=npC(p);for(let s=0;s<n;s++){p.v.y-=9.81*h;p.x+=p.v.x*h;p.y+=p.v.y*h;p.z+=p.v.z*h;let a=p.w.length();if(a>.001)p.q.premultiply(npQ.setFromAxisAngle(npV.copy(p.w).divideScalar(a),a*h)).normalize()
for(let b of rideSolids(p.x,p.z)){if(b.low)continue;let q=mtv({x:p.x,z:p.z,w:.2,d:.2,cos:1,sin:0},b);if(q){p.x+=q.nx*q.p;p.z+=q.nz*q.p;let d=p.v.x*q.nx+p.v.z*q.nz;if(d<0){p.v.x-=1.35*d*q.nx;p.v.z-=1.35*d*q.nz}}}
// podłoże: osiem rogów, impuls z tarciem
let m=1/p.k.m,I=3/(H[0]**2+H[1]**2+H[2]**2)*m*1.6,deep=0,gy=rideY(p.x,p.z);for(let c of C){let r=npV.copy(c).applyQuaternion(p.q),y=p.y+r.y-gy;if(y>=0)continue;deep=min(deep,y);let vx=p.v.x+p.w.y*r.z-p.w.z*r.y,vy=p.v.y+p.w.z*r.x-p.w.x*r.z,vz=p.v.z+p.w.x*r.y-p.w.y*r.x;if(vy>0)continue;let rx=r.x,ry=r.y,rz=r.z,jn=-vy*(vy<-1.2?1.28:1)/(m+I*(rx*rx+rz*rz)),t=hypot(vx,vz)+1e-6,jt=min(.55*jn,t/(m+I*(ry*ry+(rx*rx+rz*rz)*.5))),jx=-vx/t*jt,jz=-vz/t*jt;p.v.x+=jx*m;p.v.y+=jn*m;p.v.z+=jz*m;p.w.x+=(ry*jz-rz*jn)*I;p.w.y+=(rz*jx-rx*jz)*I;p.w.z+=(rx*jn-ry*jx)*I}
p.y-=deep*.6;p.w.multiplyScalar(1-h*(deep?1.6:.2))}
npSet(p);npMove(p);if(p.t>.6&&p.v.length()+p.w.length()*.3<.16||p.t>14){p.live=false;p.v.set(0,0,0);p.w.set(0,0,0);return false}return true})}
const npC=p=>p.k.C||=[-1,1].flatMap(a=>[-1,1].flatMap(b=>[-1,1].map(c=>new T.Vector3(a*p.k.h[0],b*p.k.h[1],c*p.k.h[2]))))
// ---- uszkodzenia: mechaniczne i wgniecenia blach
function nfHit(c,x,z,v,o){let now=performance.now();if(c.net&&!c.cop||v<2.2||now<(c.hitT||0))return;c.hitT=now+130
let dx=x-c.x,dz=z-c.z,sa=sin(c.a),ca=cos(c.a),lx=dx*ca-dz*sa,lz=dx*sa+dz*ca,e=Math.pow(max(0,v-3),1.45)*.0042
if(c===RC){c.dmg=min(1,(c.dmg||0)+e);if(lz<-.9)c.pull=clamp((c.pull||0)+Math.sign(lx||1)*e*R(0,.12),-.05,.05);if(v>5&&c.dr?.p){c.dr={p:0,m:1,t:0};nfNote(tr('Drift stracony'))}if(c.dmg>=1&&!c.dead){c.dead=1;nfNote(tr('Silnik ledwo działa. Jedź do warsztatu'))}}
else if(c.cop||c.riv){c.dmg=min(1,(c.dmg||0)+e*(c.cop?1.5:.5));if(c.cop&&c.dmg>=1&&!c.wreck){c.wreck=now;if(o===RC||RP.on)nfPay(400,'Radiowóz wyłączony')}}
if(hypot(c.x-camera.position.x,c.z-camera.position.z)<90&&v>3)nfDent(c,lx,lz,min(.24,.02+v*.0085))}
function nfDent(c,lx,lz,d){let w=c.fit.w,l=c.fit.l,ex=abs(lx)/w>abs(lz)/l;lx=clamp(lx,-w,w);lz=clamp(lz,-l,l);let nx=ex?-Math.sign(lx):0,nz=ex?0:-Math.sign(lz),r=.45+d*2.2,ly=.55,ms=c.mod?c.hi.children:[c.shell]
for(let m of ms){let g=c.mod?m.geometry:c.g.body,o=g.userData.src||g;if(!g.userData.src){let n=new T.BufferGeometry;n.index=g.index;for(let k in g.attributes)n.attributes[k]=k==='position'||k==='normal'?g.attributes[k].clone():g.attributes[k];n.boundingSphere=g.boundingSphere;n.groups=g.groups;n.userData.src=g;(c.own||=[]).push(n);g=n;if(c.mod)m.geometry=n;else{c.g={...c.g,body:n};m.geometry=n}}
let P=g.attributes.position,A=P.array,B=o.attributes.position.array,N=g.attributes.normal.array,q=N instanceof Int8Array?127:1,hit=0
for(let i=0;i<A.length;i+=3){let x=A[i]-lx,z=A[i+2]-lz;if(x>r||x<-r||z>r||z<-r)continue;let y=(A[i+1]-ly)*.8,t=(x*x+y*y+z*z)/(r*r);if(t>=1)continue;let k=(1-t)*(1-t)*d,n=sin(B[i]*17+B[i+2]*11)*sin(B[i+1]*19+B[i+2]*7)+.25*sin(B[i]*31+B[i+1]*19)*sin(B[i+2]*23),s=k*(.85+.38*n);A[i]=clamp(A[i]+nx*s+.12*k*n*nz,B[i]-.34,B[i]+.34);A[i+1]=clamp(A[i+1]+k*.16*n,B[i+1]-.07,B[i+1]+.07);A[i+2]=clamp(A[i+2]+nz*s+.12*k*n*nx,B[i+2]-.34,B[i+2]+.34)
let a=N[i]/q+x/r*k*3+n*k*1.5,b=N[i+1]/q+y/r*k*3,e=N[i+2]/q+z/r*k*3+n*k*1.2,L=hypot(a,b,e)||1;N[i]=a/L*q;N[i+1]=b/L*q;N[i+2]=e/L*q;hit=1}
if(hit){P.needsUpdate=true;g.attributes.normal.needsUpdate=true}}
if(d>.10&&lz<-l*.6)c.noLens=1;if(d>.12&&lz>l*.6)c.noTail=1}
function nfFree(c){for(let g of c.own||[])g.dispose();c.own=null}
function nfFix(c){let n=carAt(c.type,c.color,c.x,c.z,c.a);n.i=c.i;n.u=c.u;n.nos=1;carDrop(c);RC=nfApply(n);RA?.eng.get(c)?.s.stop();RA?.eng.delete(c)}
function nfWear(c,dt){if(c.noLens)c.lensM.material.color.setScalar(.03);else if(c===RC&&!nfLight)c.lensM.material.color.setScalar(.25);if(c.noTail){c.tailM.material.color.setRGB(.05,.004,.004);c.brkM.material.color.setRGB(.05,.004,.004)}
let d=c.dmg||0;if(d>.5&&hypot(c.x-camera.position.x,c.z-camera.position.z)<150&&Math.random()<dt*(d-.4)*34){let f=dir(c.a),k=c.type===0?1.3:-1.5,p=V(c.x-f.x*k,c.y+.8,c.z-f.z*k);emit(0,p,V(R(-.4,.4),R(.9,1.7),R(-.4,.4)),{s0:.25,s1:R(1.2,2.4),life:R(.9,1.8),c:d>.85?0x1c1b1a:0x8b8a88,a:clamp(d*.55,.2,.5),dr:.6,up:.7})}
if(c.flat)for(let i=0;i<4;i++)if(c.flat[i]&&hypot(c.u,c.v)>5&&Math.random()<dt*26){let s=c.s,f=dir(c.a),a=i<2?s.wb/2:-s.wb/2,b=(i%2?1:-1)*.8;emit(2,V(c.x+f.x*a+cos(c.a)*b,c.y+.06,c.z+f.z*a-sin(c.a)*b),V(-f.x*c.u*.3+R(-1,1),R(.6,2),-f.z*c.u*.3+R(-1,1)),{s0:.012,l:.12,life:R(.2,.5),c:0xffb35a,up:-.3,dr:.6})}}
// ---- nitro, drift, tunel powietrzny, mijanki
function nfDrive(c,k,dt){let sp=hypot(c.u,c.v),want=(keys.ShiftLeft||keys.ShiftRight)&&k.th>0&&!c.rev&&c.nos>0&&sp>2&&!(c.nosLock>0);if(c.nos<=0)c.nosLock=1.2;c.nosLock=max(0,(c.nosLock||0)-dt);c.nosOn=want?1:0
if(want)c.nos=max(0,c.nos-dt/c.nosMax);else c.nos=min(1,c.nos+dt*.018)
c.nk=(c.nk||0)+((want?1:0)-(c.nk||0))*(1-Math.exp(-dt*(want?7:4)));c.pw=(c.pw0||1)*(1-.62*max(0,(c.dmg||0)-.25)/.75)*(1+c.nk*(c.nosP||.4));c.push=c.nk*(2.2+(c.nosP||.4)*2.6)
let be=sp>8&&c.u>3?abs(atan2(c.v,c.u)):0,D=c.dr;if(be>.17&&be<1.5&&rideSurf(c.x,c.z)){D.p+=sp*be*dt*9;D.t=1.1;D.k=(D.k||0)+dt;D.m=min(5,1+(D.k/1.6|0));c.nos=min(1,c.nos+dt*be*.22)}else if(D.p&&(D.t-=dt)<=0){let s=D.p*D.m;if(s>60){nfPay(s*.5,'Drift');nfPop=1}c.dr={p:0,m:1,t:0}}
c.draft=0;if(sp>22){let f=dir(c.a);for(let o of RALL){if(o===c)continue;let dx=o.x-c.x,dz=o.z-c.z,a=dx*f.x+dz*f.z,b=abs(dx*f.z-dz*f.x);if(a>4&&a<26&&b<1.6&&o.u>15){c.draft=1-a/30;c.nos=min(1,c.nos+dt*.07)}
if((o.traffic||o.cop)&&abs(a)<3.4&&b<3.3&&b>1.75){let q=hypot(-sin(o.a)*o.u-f.x*sp,-cos(o.a)*o.u-f.z*sp);if(q>14&&performance.now()>(o.nearT||0)){o.nearT=performance.now()+4000;c.nos=min(1,c.nos+.08);nfPay(20+q*2,'Blisko!')}}}}}
// ---- światła i kierunkowskazy
function nfFlames(dt){let c=RC;if(!flames){let m=new T.MeshBasicMaterial({color:new T.Color(.5,1.6,6),transparent:true,opacity:.75,alphaMap:nfFade(),blending:T.AdditiveBlending,depthWrite:false}),g=new T.ConeGeometry(.055,1,12,1,true);g.rotateX(PI/2);g.translate(0,0,.5);flames=[0,1].map(()=>{let e=new T.Mesh(g,m);e.userData.own=1;scene.add(e);return e})
NFI=[0,1,2,3].map(()=>{let h=new T.Sprite(new T.SpriteMaterial({map:haloMap,color:new T.Color(3,1.1,.1),transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));h.scale.set(.55,.55,1);h.visible=false;scene.add(h);return h})}
let P=c.type===0?[.12,.62,2.26]:c.type===1?[.52,.34,2.28]:[.5,.33,2.25];c.o.updateMatrixWorld(true);flames.forEach((e,i)=>{e.visible=c.nk>.08&&rideCam!==2;if(!e.visible)return;e.position.set((i?1:-1)*P[0],P[1],P[2]).applyMatrix4(c.body.matrixWorld);e.quaternion.setFromRotationMatrix(c.body.matrixWorld);e.scale.set(1+c.nk*.5,1+c.nk*.5,c.nk*R(.55,1.05))})
let on=nfInd&&performance.now()%760<400;if(nfInd&&on!==nfIndS){nfIndS=on;nfClick(on)}NFI.forEach((h,i)=>{let s=i%2?1:-1;h.visible=!!on&&s===nfInd&&!(rideCam===2);if(h.visible)h.position.set(s*(c.fit.w-.12),i<2?.6:.72,i<2?-c.fit.l+.22:c.fit.l-.06).applyMatrix4(c.body.matrixWorld)})
if(nfInd&&abs(c.st)>.09&&Math.sign(c.st)===-nfInd)nfTurned=1;if(nfInd&&nfTurned&&abs(c.st)<.02){nfInd=0;nfTurned=0}
if(rideSpot){rideSpot.visible=!!nfLight&&!c.noLens}}
let nfIndS=false,nfTurned=0
function nfClick(a){if(!audio)return;let s=audio.createBufferSource(),g=audio.createGain();s.buffer=buffer('tick',.03,t=>Math.exp(-t*240)*sin(t*9000));s.playbackRate.value=a?1.1:.85;g.gain.value=.14;s.connect(g);g.connect(master);s.start()}
function nfHonk(on){if(!audio||!RA)return;if(on&&!nfHorn){let g=audio.createGain(),f=audio.createBiquadFilter();g.gain.value=0;f.type='lowpass';f.frequency.value=2600;f.connect(g);g.connect(RA.g);let os=(RC.type?[392,494]:[440,554]).map(q=>{let o=audio.createOscillator();o.type='sawtooth';o.frequency.value=q;o.connect(f);o.start();return o});g.gain.setTargetAtTime(.17,audio.currentTime,.012);nfHorn={g,os}}
else if(!on&&nfHorn){let h=nfHorn;nfHorn=null;h.g.gain.setTargetAtTime(0,audio.currentTime,.03);h.os.forEach(o=>o.stop(audio.currentTime+.25))}
if(on){let f=dir(RC.a);for(let t of TRAF){let dx=t.x-RC.x,dz=t.z-RC.z,a=dx*f.x+dz*f.z;if(a>0&&a<38&&abs(dx*f.z-dz*f.x)<4)t.yield=2.6}}}
// ---- trasa i wyścigi
function nfPath(pts,closed){let o=[],I=pts.map(p=>nearNode(...p));if(closed)I.push(I[0]);for(let s=1;s<I.length;s++){let {N}=flood(I[s]),i=I[s-1],g=0;while(i!==I[s]&&i>=0&&g++<900){o.push(i);i=N[i]}}if(!closed)o.push(I[I.length-1])
let P=o.map(i=>({x:NODES[i].x,z:NODES[i].z,w:NODES[i].w,k:NODES[i].k})),n=P.length,at=i=>closed?P[(i+n)%n]:P[clamp(i,0,n-1)],s=0;P.forEach((p,i)=>{p.s=s;let q=at(i+1);p.L=hypot(q.x-p.x,q.z-p.z);s+=p.L;let a=at(i-1),A=atan2(a.x-p.x,a.z-p.z),B=atan2(p.x-q.x,p.z-q.z),d=(i||closed)&&(i<n-1||closed)?abs(diff(B-A)):0,r=max(min(p.L,hypot(a.x-p.x,a.z-p.z)),13)/max(d,.02);p.v=d>.9?11.5:Math.sqrt(11.5*r);p.d=d})
for(let r=0;r<(closed?2:1);r++)for(let i=n-1;i>=0;i--){let p=P[i],q=at(i+1);if(q!==p)p.v=min(p.v,Math.sqrt(q.v*q.v+2*8.5*p.L))}
P.len=s;P.closed=closed;P.gates=[];let acc=0;P.forEach((p,i)=>{acc+=p.L;if(i&&(p.d>.5&&acc>40||acc>190)){P.gates.push(i);acc=0}});if(!closed)P.gates.push(n-1);return P}
function nfInit(){GARS=[[-180,45],[220,45],[345,-330],[20,-610]].map(p=>{let n=nearNode(...p);return {x:p[0]===345?345:NODES[n].x,z:p[0]===345?-330:NODES[n].z}})
RACES=[{id:'city',name:'Runda po mieście',laps:3,win:3000,pts:[[-150,-225],[45,-225],[45,-45],[225,-45],[225,135],[-45,135],[-45,45],[-225,45],[-225,-225]],closed:1},{id:'ring',name:'Obwodnica',laps:1,win:6000,pts:[[-800,250],[-250,800],[300,790],[700,680],[830,300],[790,-150],[820,-480],[150,-820],[-350,-780],[-680,-640]],closed:1},{id:'wood',name:'Leśna serpentyna',laps:1,win:3500,pts:[[-225,-45],[-430,-30],[-530,405],[-640,640],[-250,800]]},{id:'east',name:'Wschodni sprint',laps:1,win:4000,pts:[[225,-135],[400,-330],[650,-430],[830,300],[430,80],[225,45]]}]
for(let r of RACES){r.P=nfPath(r.pts,!!r.closed);r.x=r.P[0].x;r.z=r.P[0].z;r.a=atan2(r.P[0].x-r.P[1].x,r.P[0].z-r.P[1].z)}
TRAPS=[[-820,-120],[560,745],[812,120],[-45,90],[135,-60],[-430,-30],[600,-760]].map(([x,z],i)=>{let n=NODES[nearNode(x,z)],m=NODES[n.e[0][0]],L=hypot(m.x-n.x,m.z-n.z)||1,q=[-(m.z-n.z)/L,(m.x-n.x)/L],e=n.w+(n.k===1?1.4:1.1);return {i,x:n.x,z:n.z,px:n.x+q[0]*e,pz:n.z+q[1]*e,a:atan2(q[0],q[1])+PI,lim:n.k===0?180:n.k===1?90:110,t:0}})
for(let t of TRAPS)t.p=npAdd('speed',t.px,t.pz,t.a)}
function nfRing(x,z,col,r=5){let g=new T.CylinderGeometry(r,r,1.6,40,1,true),m=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.17,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,alphaMap:nfFade()}),o=new T.Mesh(g,m);o.position.set(x,rideY(x,z)+.8,z);o.userData.own=1;scene.add(o);return o}
let nfFadeT=null
function nfFade(){if(nfFadeT)return nfFadeT;let e=document.createElement('canvas');e.width=4;e.height=64;let g=e.getContext('2d'),q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#000');q.addColorStop(1,'#fff');g.fillStyle=q;g.fillRect(0,0,4,64);return nfFadeT=new T.CanvasTexture(e)}
function nfLoad(){NF.up||={};RIV=[];NR=null;SPK=null;nfMk=[];flames=null;NFI=null;nfJet=[];nfMsg=[];nfWasOn=0;nfInd=0;nfApply(RC);npBuild();for(let g of GARS)nfMk.push(nfRing(g.x,g.z,0x2f9d57,4.4));for(let r of RACES)nfMk.push(nfRing(r.x,r.z,0xd9ae49,5))
let geo=npGeo([['b',.9,.05,.32,0,0,0,0x202224],...Array.from({length:18},(_,i)=>['k',.022,.09,.022,-.4+i%9*.1,.05,i<9?-.07:.07,0xb9bdc0])]);SPK={o:new T.InstancedMesh(geo,patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.5}),{}),12),on:false};SPK.o.frustumCulled=false;SPK.o.userData.own=1;SPK.o.count=0;scene.add(SPK.o)
nfGate=[0,1].map(()=>{let g=new T.CylinderGeometry(.35,.35,9,14,1,true),o=new T.Mesh(g,new T.MeshBasicMaterial({color:new T.Color(1.9,1.35,.35),transparent:true,opacity:.6,depthWrite:false,side:T.DoubleSide,alphaMap:nfFade(),blending:T.AdditiveBlending}));o.visible=false;o.userData.own=1;scene.add(o);return o})}
let nfGate=[]
function nfClean(){nfHonk(false);RIV=[];NR=null;SPK=null;nfMk=[];nfGate=[];flames=null;NFI=null;npReset();nfJet=[];if(nfSave_)nfSave()}
function nfRace(i,ids=null,seedT=0){let r=RACES[i];nfEnd();let P=r.P,f=dir(r.a),slot=n=>{let b=5+(n>>1)*8,s=(n%2?1:-1)*2.4;return [r.x-f.x*b+cos(r.a)*s,r.z-f.z*b-sin(r.a)*s]},n=ids?ids.length:5,mine=ids?ids.indexOf(NET.id):4
let put=(c,q)=>{let [x,z]=slot(q);c.x=x;c.z=z;c.a=r.a;c.u=c.v=c.w=c.st=0;c.wt=0;c.y=rideY(x,z);c.rk=0;c.lap=0;c.done=0;c.slot=q}
if(mine<0)return;put(RC,mine);RY.a=RC.a;RY.y=0
if(!ids)for(let q=0;q<4;q++){let t=[1,3,1,3][q],c=carAt(t,1+(q*2+i)%5,0,0,0);c.riv=q+1;c.nick=['Kasia','Tomek','Olek','Magda'][q];put(c,q);c.off=(q%2?.62:.38);c.skl=[1.03,.99,.95,.90][q];RIV.push(c)}
NR={r,i,P,t:-3.6,ids,laps:r.laps,order:[],pos:mine+1,n,res:null,last:9};for(let c of [...TRAF]){if(min(dist(c,RC),hypot(c.x-r.x,c.z-r.z))<70){let j=spawnNode(130,330);if(j>=0)onNode(c,j)}}}
function nfEnd(){for(let c of RIV)carDrop(c);RIV=[];NR=null;for(let g of nfGate)g.visible=false}
const nfProg=c=>(c.lap||0)*NR.P.len+NR.P[c.rk||0].s
function nfTrack(c){let P=NR.P,n=P.length,b=c.rk||0,m=1e9;for(let j=-2;j<14;j++){let i=(c.rk||0)+j;if(P.closed)i=(i+n)%n;else if(i<0||i>=n)continue;let d=hypot(P[i].x-c.x,P[i].z-c.z);if(d<m){m=d;b=i;c.dj=j}}if(m>26)return;if(P.closed){if(c.rk>n-16&&b<16)c.lap++;else if(c.rk<16&&b>n-16)c.lap--}c.rk=b
let end=P.closed?c.lap>=NR.laps:b>=n-1;if(end&&!c.done){c.done=NR.t;NR.order.push(c);if(c===RC)nfDone()}}
function nfCars(){return NR?NR.ids?[RC,...NR.ids.filter(i=>i!==NET.id).map(i=>RCARS.get(i)).filter(Boolean)]:[RC,...RIV]:[]}
function nfDone(){let p=NR.order.length,r=NR.r,t=NR.t,b=NF.best[r.id],w=NR.n<2?0:[1,.5,.25,.1,0][p-1]*r.win*(NR.ids?.6:1),rec=!b||t<b;if(rec)NF.best[r.id]=Math.round(t*100)/100;NR.res={p,t,w,rec,l:9};if(w)nfPay(w);nfSave()}
function nfTime(t){t=max(0,t);return (t/60|0)+':'+(t%60).toFixed(2).padStart(5,'0')}
function nfRaceStep(dt){if(!NR)return;let R_=NR;R_.t+=dt;let s=Math.ceil(-R_.t);if(s!==R_.last&&s>=0&&s<=3){R_.last=s;nfBeep(s?440:880,s?.12:.4)}
if(R_.t<0)return;let C=nfCars();for(let c of C)if(!c.done)nfTrack(c);let me_=nfProg(RC);R_.pos=RC.done?R_.order.indexOf(RC)+1:1+C.filter(c=>c!==RC&&(c.done||nfProg(c)>me_)).length
if(R_.res&&(R_.res.l-=dt)<0){nfEnd();return}
let g=nfNext();nfGate.forEach((o,i)=>{o.visible=!!g;if(g){let p=R_.P[g[0]],q=R_.P[max(0,g[0]-1)],L=hypot(p.x-q.x,p.z-q.z)||1,e=(p.w+.6)*(i?1:-1),x=p.x-(p.z-q.z)/L*e,z=p.z+(p.x-q.x)/L*e;o.position.set(x,rideY(x,z)+4.4,z)}})}
function nfNext(){if(!NR||RC.done)return null;let G=NR.P.gates,i=G.find(g=>g>(RC.rk||0)+1);if(i===undefined){if(!NR.P.closed)return [NR.P.length-1,1];i=G[0];if((RC.rk||0)>=G[G.length-1]&&RC.lap>=NR.laps-1)return [0,1]}return [i,0]}
function nfRivals(dt){if(!NR)return;let P=NR.P,n=P.length,at=i=>P.closed?P[(i+n)%n]:P[min(i,n-1)],mp=nfProg(RC);for(let c of RIV){if(NR.t<0){carStep(c,{th:0,st:0,hb:1,ai:1},dt);continue}
if(c.done){carStep(c,{th:c.u>4?-.5:0,st:0,hb:c.u<4,ai:1},dt);continue}
let look=7+c.u*.42,d=0,i=c.rk,v=99;for(let q=0;q<40;q++){let p=at(i);if(q&&d>=look)break;d+=p.L;i++}for(let q=0,e=0;q<5;q++){v=min(v,at(c.rk+q).v+e*.1);e+=at(c.rk+q).L}
let p=at(i),b=at(i-1),L=hypot(p.x-b.x,p.z-b.z)||1,o=p.w*(p.d>.5?.12:c.off*.62),tx=p.x-(p.z-b.z)/L*o,tz=p.z+(p.x-b.x)/L*o,gap=mp-nfProg(c),boost=1+clamp(gap/260,-.22,.65);v*=c.skl*(1+clamp(gap/900,-.10,.12));let f=dir(c.a)
for(let q of RALL){if(q===c)continue;let dx=q.x-c.x,dz=q.z-c.z,a=dx*f.x+dz*f.z,s=dx*cos(c.a)-dz*sin(c.a);if(a>0&&a<6+c.u*.8&&abs(s)<2.3&&q.u<c.u+1){let w=(s>0?-1:1)*3;tx+=cos(c.a)*w;tz-=sin(c.a)*w;if(a<8)v=min(v,max(6,q.u+3));break}}
if(c.stuck>.9&&c.back>0)c.jam=(c.jam||0)+dt;if(hypot(at(c.rk).x-c.x,at(c.rk).z-c.z)>28){c.lostR=(c.lostR||0)+dt;if(c.lostR>4){let p=at(c.rk),q=at(c.rk+1);c.x=p.x;c.z=p.z;c.a=atan2(p.x-q.x,p.z-q.z);c.u=8;c.v=c.w=0;c.lostR=0}}else c.lostR=0
aiDrive(c,tx,tz,v,dt,boost*1.12)}}
function nfBeep(f,d){if(!audio)return;let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(.22,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start();o.stop(t+d)}
// ---- blokady i kolczatki
function nfBlock(){let P=ridePlayers();if(!RP.on||RP.heat<2||SPK.on||performance.now()<nfBlockT)return;let t=P[Math.random()*P.length|0];if(hypot(t.u,t.v)<14)return;nfBlockT=performance.now()+2500
let i=nearNode(t.x,t.z),f=dir(t.a),pv=-1,d=0;for(let s=0;s<60&&d<190;s++){let n=NODES[i],b=-1,m=-2;for(let [j,L] of n.e){if(j===pv)continue;let q=NODES[j],k=((q.x-n.x)*f.x+(q.z-n.z)*f.z)/L;if(k>m){m=k;b=j}}if(b<0||m<-.2)return;let q=NODES[b],L=hypot(q.x-n.x,q.z-n.z);f={x:(q.x-n.x)/L,z:(q.z-n.z)/L};d+=L;pv=i;i=b}
let n=NODES[i];if(d<120||n.j||n.e.length!==2||P.some(p=>dist(p,n)<110))return;let px=-f.z,pz=f.x,a=atan2(-f.x,-f.z),W_=n.w,free=COPS.filter(c=>!c.block&&!c.wreck&&min(...P.map(p=>dist(p,c)))>70),C=[]
for(let q=0;q<2;q++){let c=free.pop()||(COPS.length<11?carAt(2,0,0,0,0):null);if(!c)return;if(!COPS.includes(c)){c.cop=true;c.role=COPS.length;COPS.push(c)}c.chase=true;C.push(c)}
let spike=RP.heat>=3,side=Math.random()<.5?1:-1,e=spike?[W_*.30*side,W_*.82*side]:[-W_*.52,W_*.52];C.forEach((c,q)=>{let o=e[q],s=q?1:-1;Object.assign(c,{x:n.x+px*o+f.x*q*1.5,z:n.z+pz*o+f.z*q*1.5,a:a+PI/2*s+R(-.2,.2),u:0,v:0,w:0,block:1,stuck:0,back:0});c.y=rideY(c.x,c.z)})
SPK.on=true;SPK.x=n.x;SPK.z=n.z;SPK.t=26;SPK.s=spike?[n.x-px*W_*.42*side,n.z-pz*W_*.42*side,atan2(f.x,f.z),W_*.95]:0;SPK.C=C;nfSpikes(SPK.s);for(let q of [-1,1])for(let k=0;k<2;k++)if(NPM.barr&&NPM.barr.count<NPM.barr.instanceMatrix.count){let o=W_*(.25+.6*k)*q,b=npAdd('barr',n.x+px*o-f.x*11,n.z+pz*o-f.z*11,a);b.i=NPM.barr.count++;npSet(b)}
rideTell('Blokada na drodze')}
function nfSpikes(s){let o=SPK.o;if(!s){o.count=0;SPK.sp=0;return}SPK.sp=s;let [x,z,a,w]=s,n=min(12,Math.round(w/.9));o.count=n;for(let i=0;i<n;i++){let e=(i-(n-1)/2)*.9,X=x+cos(a)*e,Z=z-sin(a)*e;dummy.position.set(X,rideY(X,Z)+.04,Z);dummy.rotation.set(0,a,0);dummy.scale.set(1,1,1);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix)}o.instanceMatrix.needsUpdate=true}
function nfBlockStep(dt){if(!SPK.on)return;SPK.t-=dt;let P=ridePlayers(),gone=P.every(p=>{let f=dir(p.a);return (SPK.x-p.x)*f.x+(SPK.z-p.z)*f.z<-14&&dist(p,SPK)>14});if(gone||SPK.t<0||!RP.on){for(let c of SPK.C)c.block=0;SPK.C=[];if(P.every(p=>dist(p,SPK)>60)||!RP.on){SPK.on=false;nfSpikes(0);nfBlockT=performance.now()+16000/(.5+RP.heat*.25)}}}
function nfPop4(c){let s=SPK?.sp;if(!s||!c.phx&&!c.cop)return;let [x,z,a,w]=s,f=dir(c.a);if(hypot(c.x-x,c.z-z)>w/2+4)return;for(let i=0;i<4;i++){if(c.flat?.[i])continue;let A=i<2?c.s.wb/2:-c.s.wb/2,b=(i%2?1:-1)*.8,X=c.x+f.x*A+cos(c.a)*b-x,Z=c.z+f.z*A-sin(c.a)*b-z,e=X*cos(a)-Z*sin(a),d=X*sin(a)+Z*cos(a);if(abs(e)<w/2&&abs(d)<.3+abs(c.u)*.012){(c.flat||=[0,0,0,0])[i]=1;rideSfx('pop',1,c.x,c.z);if(c===RC)nfNote(tr('Przebita opona'))}}}
// ---- główny krok
function nfStep(dt){let c=RC,now=performance.now(),sp=hypot(c.u,c.v)
for(let q of RALL)if(q!==c||!q.gone){if(abs(q.x-c.x)<220&&abs(q.z-c.z)<220)npHitCar(q);nfPop4(q)}npStep(dt)
if(rideHost()){nfBlock();nfBlockStep(dt)}nfRaceStep(dt)
for(let j of nfJet)if((j.t-=dt)>0&&hypot(j.x-c.x,j.z-c.z)<160)for(let i=0;i<2;i++)emit(0,V(j.x,j.y+.1,j.z),V(R(-.5,.5),R(7,10)*min(1,j.t/4),R(-.5,.5)),{s0:.10,s1:.75,life:R(.9,1.5),c:0xcfdde4,a:.34,dr:.35,up:-1.15});nfJet=nfJet.filter(j=>j.t>0)
if(RP.on){nfWasOn=1;nfChaseT+=dt;c.heatM=max(c.heatM||0,RP.heat)}else if(nfWasOn){nfWasOn=0;if(!(rideEnd>0)&&nfChaseT>8)nfPay(nfChaseT*10*(c.heatM||1),'Ucieczka przed policją');nfChaseT=0;c.heatM=0}
for(let q of COPS)if(q.wreck&&!q.net&&now-q.wreck>26e3&&dist(q,c)>60){carDrop(q);COPS=COPS.filter(o=>o!==q)}
for(let t of TRAPS)if(t.p.up&&hypot(t.x-c.x,t.z-c.z)<11&&now>t.t){t.t=now+9000;let v=Math.round(sp*3.6);if(v>t.lim){let b=NF.cam[t.i]||0;nfFlash=1;NF.cam[t.i]=max(b,v);nfPay((v-t.lim)*4+(v>b?250:0));nfNote(tr('Fotoradar')+'  '+v+' km/h'+(v>b?'  '+tr('rekord'):''));if(RT_.cops&&v>t.lim*1.5&&rideHost()&&COPS.some(q=>dist(q,c)<220))chaseOn()}}
nfAsk=null;if(!NR&&sp<4){let g=GARS.find(g=>hypot(g.x-c.x,g.z-c.z)<5.5),r=RACES.findIndex(r=>hypot(r.x-c.x,r.z-c.z)<7);if(g)nfAsk={g,cost:nfCost(c)};else if(r>=0)nfAsk={r}}
if(nfSave_&&now>nfSave_)nfSave()}
const nfCost=c=>Math.round(((c.dmg||0)*1400+(c.flat||[]).filter(Boolean).length*120+(c.own||c.noLens||c.noTail?90:0))/10)*10
function nfUse(){let a=nfAsk;if(NR){if(NR.res||!NR.ids)nfEnd();return}if(!a)return
if(a.g){if(RP.on&&RP.lost<1){nfNote(tr('Najpierw zgub policję'));return}if(a.cost){let p=min(NF.cash,a.cost);nfFix(RC);nfPay(-p,'Naprawa');rideSfx('bov',.6)}if(RP.on&&rideHost()){RP.grace=performance.now()+9000;chaseOff('Policja straciła trop')}else if(!a.cost&&!pvp)nfShop()}
else if(pvp){if(NET.host)nfNet(a.r);else NET.send({t:'nr',i:a.r})}else nfRace(a.r)}
function nfNet(i){let r=RACES[i];if(NR)return;let ids=[NET.id,...RCARS.keys()].filter(id=>{let c=id===NET.id?RC:RCARS.get(id);return c&&hypot(c.x-r.x,c.z-r.z)<60}),m={t:'nrs',i,ids};NET.cast(m);nfRace(i,ids)}
function nfShop(){playing=false;mode='garage';hush();freeMouse();clearInput();nfHonk(false);$('ridem').hidden=false;rideUi()}
function nfUi(){let e=$('rup');if(!e)return;e.textContent='';let t=RT_.type;$('rcash').textContent=nfUsd(NF.cash);for(let [k,n,pr] of NFUP){let l=nfUp(t,k),s=document.createElement('span'),b=document.createElement('button'),i=document.createElement('i');s.textContent=tr(n);i.innerHTML=[0,1,2].map(q=>`<u class="${q<l?'on':''}"></u>`).join('');b.textContent=l>2?tr('Komplet'):nfUsd(pr[l]);b.disabled=l>2||NF.cash<pr[l];b.onclick=()=>{NF.cash-=pr[l];(NF.up[CARS[t].id]||={})[k]=l+1;nfSave();if(RC)nfApply(RC);nfUi()};e.append(s,i,b)}}
// ---- HUD
function nfHud(now){let x=W/2,c_=RC,big=!!keys.KeyM,X=W-196,Y=H-168;if(nfFlash>0){c.fillStyle='rgba(255,255,255,'+nfFlash*.7+')';c.fillRect(0,0,W,H);nfFlash-=.09}
label(RAW+nfUsd(NF.cash),W-24,SET.fps?46:34,20,white,'right');nfMsg.forEach((m,i)=>{m.l-=1/max(30,fps||60);c.globalAlpha=clamp(m.l*2,0,1);label(RAW+m.t,W-24,(SET.fps?46:34)+26+i*22,15,i?dim:gold,'right');c.globalAlpha=1});nfMsg=nfMsg.filter(m=>m.l>0)
if(!big){rect(X-26,Y+146,172,7,bg);rect(X-26,Y+146,172*c_.nos,7,c_.nk>.1?'#8fd0ff':'#4f9de8');label('Nitro',X-34,Y+154,12,dim,'right');if(c_.dmg>.03){rect(X-26,Y+158,172,4,bg);rect(X-26,Y+158,172*(1-c_.dmg),4,c_.dmg>.6?hot:'#b9bbb2')}
if(nfInd&&performance.now()%760<400)label(RAW+(nfInd<0?'◀':'▶'),X+60+nfInd*46,Y-12,18,green);if(c_.draft>.1)label('Tunel powietrzny',X+60,Y-52,12,'#8fd0ff')}
let D=c_.dr;if(D?.p>40){label(RAW+Math.round(D.p)+(D.m>1?'  ×'+D.m:''),x,H*.72,30,white);label('Drift',x,H*.72+22,14,gold)}
if(NR){let r=NR.r;if(NR.t<0)label(RAW+Math.ceil(-NR.t),x,H*.36,64,white);else if(NR.t<.9)label('Start!',x,H*.36,54,gold)
rect(24,24,226,NR.laps>1?86:64,bg);label(RAW+NR.pos+' / '+NR.n,40,56,28,white,'left');label(r.name,236,46,12,dim,'right');label(RAW+nfTime(NR.res?.t??NR.t),236,68,16,white,'right');if(NR.laps>1)label(RAW+tr('Okrążenie')+' '+clamp((c_.lap||0)+1,1,NR.laps)+' / '+NR.laps,40,94,14,dim,'left')
let g=nfNext();if(g&&NR.t>0){let p=NR.P[g[0]],q=screen(V(p.x,rideY(p.x,p.z)+7,p.z));if(q.ok)label(RAW+(g[1]?tr('Meta')+'  ':'')+Math.round(dist(p,c_))+' m',clamp(q.x,60,W-60),clamp(q.y,130,H-200),14,gold)}
if(NR.res){let q=NR.res;rect(x-190,H*.26,380,150,bg);label(NR.n<2?'Koniec wyścigu':q.p===1?'Wygrana!':RAW+q.p+'. '+tr('miejsce'),x,H*.26+42,30,q.p===1?gold:white);label(RAW+nfTime(q.t)+(q.rec?'   '+tr('rekord'):''),x,H*.26+74,18,white);if(q.w)label(RAW+'+'+nfUsd(q.w),x,H*.26+102,18,green);label('Enter: zamknij',x,H*.26+132,13,dim)}}
else if(nfAsk){let a=nfAsk,t=a.g?(a.cost?RAW+'Enter: '+tr('napraw auto')+'  '+nfUsd(a.cost):RP.on&&RP.lost>1?'Enter: zmień lakier i zgub policję':pvp?'Auto jest sprawne':'Enter: warsztat i ulepszenia'):RAW+'Enter: '+tr(RACES[a.r].name)+'   '+tr('nagroda')+' '+nfUsd(RACES[a.r].win)+(NF.best[RACES[a.r].id]?'   '+tr('rekord')+' '+nfTime(NF.best[RACES[a.r].id]):'');label(t,x,H*.66,18,white)}}
function nfMap(z,cx,cz,dot,big,m){if(NR&&!RC.done){c.strokeStyle='#d9ae49';c.lineWidth=big?3:4;c.beginPath();NR.P.forEach((p,i)=>c.lineTo((p.x-cx)*z,(p.z-cz)*z));if(NR.P.closed)c.closePath();c.stroke()}
if(!NR)for(let r of RACES)dot(r,gold,5);for(let g of GARS)dot(g,'#4cc27a',5);for(let t of TRAPS)if(t.p.up)dot(t,'#c9ccd0',3);for(let q of RIV)dot(q,'#ff9d5c',4.5)}
function nfKey(e){switch(e.code){case 'Enter':case 'NumpadEnter':nfUse();return true
case 'KeyB':return true
case 'KeyL':nfLight=nfLight?0:1;nfClick(1);return true
case 'KeyZ':nfInd=nfInd===-1?0:-1;nfTurned=0;return true
case 'KeyC':nfInd=nfInd===1?0:1;nfTurned=0;return true
case 'Backspace':if(NR)nfEnd();return true}return false}
