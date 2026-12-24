// ===== LAMPY: poświata z miejsca lampy, widoczna tylko od strony, w którą lampa świeci =====
const glowT=(()=>{let e=document.createElement('canvas');e.width=e.height=128;let g=e.getContext('2d'),d=g.createImageData(128,128);for(let y=0;y<128;y++)for(let x=0;x<128;x++){let r=min(1,hypot(x-63.5,y-63.5)/63),v=(.62*Math.exp(-r*r*42)+.38*Math.exp(-r*5.2))*(1-r)*(1-r),i=(y*128+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=255;d.data[i+3]=v*255}g.putImageData(d,0,0);return new T.CanvasTexture(e)})()
function lampAt(g){if(!g)return null;let u=g.userData;if(u.lp)return u.lp;let p=g.attributes.position,s=[0,0,0],n=0;for(let i=0;i<p.count;i++)if(p.getX(i)>.25){s[0]+=p.getX(i);s[1]+=p.getY(i);s[2]+=p.getZ(i);n++}return u.lp=n?s.map(v=>v/n):null}
function carLamps(car,F,R_){let f=lampAt(F)||[.62,.6,car.s.z0+.1],r=lampAt(R_)||[.62,.8,car.s.z1-.1];car.lp={f,r};if(!period)return;car.halo=[];for(let sd of [-1,1])for(let [P,s,c,k,o] of [[f,-1,0xe4ebff,.95,.75],[r,1,0xff1206,.62,.42]]){let h=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}));h.userData={p:V(sd*P[0],P[1],P[2]),s,k,o};h.visible=false;car.body.add(h);car.halo.push(h)}}
const glM=new T.Matrix4,glL=new T.Vector3,glD=new T.Vector3
function glowStep(c,brake){if(!c.halo)return;glL.copy(camera.position).applyMatrix4(glM.copy(c.body.matrixWorld).invert());let off=c.noLens||c===RC&&!nfLight
for(let h of c.halo){let u=h.userData,L=glD.subVectors(glL,u.p).length(),f=clamp(glD.z*u.s/L,0,1),a=(u.s<0?off:c.noTail)?0:u.o*f**1.6*(u.s>0&&brake?1.9:1);h.visible=a>.012&&L>.5;if(!h.visible)continue;h.position.copy(u.p).addScaledVector(glD,min(.32,L*.2)/L);h.scale.setScalar(u.k*(.72+.28*f)*(1+min(L,140)*.014));h.material.opacity=min(1,a)}}
// światła mijania: ostra górna granica, wyższa po prawej, słabiej tuż przed maską
function beamMap(){let n=512,e=document.createElement('canvas');e.width=e.height=n;let g=e.getContext('2d'),d=g.createImageData(n,n),A=Math.tan(.62),R2=57.2958;for(let y=0;y<n;y++)for(let x=0;x<n;x++){let u=(x+.5-n/2)/(n/2)*A,w=(n/2-y-.5)/(n/2)*A,a=atan2(u,1)*R2,b=atan2(w,hypot(u,1))*R2,cut=-.55+1.9*clamp((a-1)/9,0,1),q=b-cut,k=clamp(.5-q/1.1,0,1);k=k*k*(3-2*k)
let v=k*Math.pow(1/(1+max(0,-q)/1.5),1.75)*(.62*Math.exp(-((a/21)**2))+.38*Math.exp(-((a/8)**2)))+.012*Math.exp(-((a/20)**2)-((b/9)**2)),r=hypot(u,w)/A;v*=clamp((1-r)*5,0,1);let i=(y*n+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=255*Math.pow(v,1/2.2);d.data[i+3]=255}g.putImageData(d,0,0);let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t}
let beamT=null
// ===== W1: skrzydło wysuwa się do tyłu na dwóch ramionach, nie do góry =====
const WINGX=.30
function wingCut(D){D.wing={hi:[],lo:[]};for(let q of ['hi','lo'])for(let [m,f] of [['carbon',o=>o.b[0]-o.a[0]>1.5&&o.b[2]>1.98&&o.a[2]>1.6],['flat',o=>o.a[2]>1.90&&o.a[1]>.78&&o.b[0]-o.a[0]<.05]]){let r=D.G[q+'.'+m]&&ckCut(D.G[q+'.'+m],[-.93,.70,1.60,.93,.96,2.2],o=>f(o)?'w':null);if(r?.w){D.wing[q].push([r.w,m]);D.G[q+'.'+m]=r.rest}}}
function wingAdd(car,D){if(!D.wing?.hi.length)return;car.wing=[];for(let [q,p] of [['hi',car.hi],['lo',car.lo]])for(let [g,m] of D.wing[q]){let e=new T.Mesh(g,D.M[m]);e.castShadow=e.receiveShadow=true;p.add(e);car.wing.push(e)}
if(!D.arms){let b=new Bits;for(let s of [-1,1])b.add(ckRb(.050,.026,.46,.010),mat4(s*.36,.752,1.72,1,1,1),0x1b1c1f,.28,.55);D.arms=b.geo()}
let e=car.arms=new T.Mesh(D.arms,bitM());e.castShadow=true;car.hi.add(e)}
function wingStep(c,dt,brake){let sp=abs(c.u||0);c.wOn=sp>(c.wOn?17:25);c.wk=clamp((c.wk||0)+(c.wOn?1:-1)*dt/.85,0,1);let k=c.wk*c.wk*(3-2*c.wk),t=c.wOn&&brake&&sp>20?1:0;c.wb_=(c.wb_||0)+(t-(c.wb_||0))*(1-Math.exp(-dt*9));for(let e of c.wing){e.position.set(0,-.012*k,WINGX*k)}
if(c.arms){c.arms.visible=k>.04;c.arms.position.set(0,-.012*k,WINGX*k)}
let e=c.wing[0],a=-c.wb_*.16*k;for(e of c.wing){e.rotation.x=a;if(a){e.position.y-=1.9*sin(a)*-1;e.position.z+=.84*-sin(a)}}}
// ===== KIEROWCA: ta sama figura w każdym aucie, posadzona w jego fotelu =====
function driverAdd(c){let D=MOD.driver,id=c.s.md||c.s.id;if(!D||!c.mod||!D.H.info[id]||c.drv)return;let q=id+(c.traffic||c.cop||c===undefined?'_lo.':'_hi.'),g=c.drv=group(c.body);for(let k in D.G)if(k.startsWith(q)){let e=new T.Mesh(D.G[k],D.M[k.slice(q.length)]);e.castShadow=e.receiveShadow=true;g.add(e)}}
// tablica rejestracyjna zamiast reklamy z gry
let plT=null
const plateTex=()=>plT||=(()=>{let t=glyph(512,128,(c,w,h)=>{c.fillStyle='#15171a';c.fillRect(0,0,w,h);c.fillStyle='#e9eae6';c.fillRect(8,8,w-16,h-16);c.fillStyle='#1c46a8';c.fillRect(8,8,52,h-16);c.fillStyle='#fff';c.font='700 30px Arial,sans-serif';c.textAlign='center';c.fillText('PL',34,h-24);c.fillStyle='#111';c.font='700 88px Arial Narrow,Arial,sans-serif';c.textBaseline='middle';c.fillText('OOL 2170',w/2+26,h/2+5)});t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;return t})()
// wymiary, koła, oś kierownicy i oczy kierowcy prosto z modelu
function autoSpec(id,D){let I=D.H.info,P=D.G['hi.paint'];P.computeBoundingBox();let B=P.boundingBox;for(let s of CARS)if((s.md||s.id)===id){s.wb=I.wb;s.zf=-I.wb/2;s.zr=I.wb/2;s.rf=I.r[0];s.rr=I.r[1];s.wx=I.wx;s.z0=B.min.z;s.z1=B.max.z;s.fit={w:.92,l:(B.max.z-B.min.z)/2}}
let w=I.sw,h=I.eye||[w.p[0],w.p[1]+.25,w.p[2]+.47],[x,y,z]=w.p;CKC[id]={eye:h,wh:w.p,tl:atan2(-w.ax[1],-w.ax[2]),R:w.R-.012,r:.0165,k:7.4,hip:[h[1]-.655,h[2]-.16],pd:[x+.114,x+.017,x-.108,y-.477,z-.517,y-.562]}}
const TRT=[1,3,4],trafT=()=>{let L=TRT.filter(t=>MOD[CARS[t].md||CARS[t].id]);return L.length?L[Math.random()*L.length|0]:1}
function copBar(car){let b=new Bits,y=1.392,z=.24;b.b(0x101113,0,y,z,1.12,.05,.26,0,0,0,.4);b.b(0x0a1a3c,0,y+.048,z,1.10,.075,.24,0,0,0,.08);b.b(0x101113,0,y+.05,z,.16,.08,.25,0,0,0,.4);let m=new T.Mesh(copBar.g||=b.geo(),bitM());m.castShadow=true;car.body.add(m)
car.bar=[-1,1].map(sd=>{let e=new T.Mesh(box,new T.MeshBasicMaterial({color:0x001040}));e.position.set(sd*.33,y+.05,z);e.scale.set(.42,.06,.225);let h=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x2050ff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));h.position.set(sd*.36,y+.10,z);h.scale.set(3.4,3.4,1);car.body.add(e,h);return [e,h]})}
const copTex=()=>copTex.t||=glyph(512,128,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='700 104px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('POLICJA',w/2,h/2+6)})
// wskazówki: [wartość, stopnie od położenia spoczynkowego] - podziałka licznika nie jest równa
const NDL={e92:[[[0,0],[9,260]],[[0,0],[100,104.4],[150,143.6],[330,261]]],f36:[[[0,20.4],[8.4,227]],[[0,0],[330,237]]]}
const ndlAt=(L,x)=>{for(let i=1;i<L.length;i++)if(x<=L[i][0]||i===L.length-1){let [a,b]=[L[i-1],L[i]];return -(b[1]*(min(x,b[0])-a[0])+a[1]*(b[0]-min(x,b[0])))/(b[0]-a[0])*PI/180}return 0}
