// ===== NISZCZENIE W MIASTACH: budynki siedzą we wspólnych kaflach, a pękają dopiero trafione =====
const dsOn=()=>level<5||BLD.length>0
const slotFree=[]
function sgDel(b){let r=hypot(b.w,b.d);for(let i=Math.floor((b.x-r)/32);i<=Math.floor((b.x+r)/32);i++)for(let j=Math.floor((b.z-r)/32);j<=Math.floor((b.z+r)/32);j++){let l=SG.get(i*1000+j),k=l?l.indexOf(b):-1;if(k>=0)l.splice(k,1)}}
// oznacza trójkąty domu z mapy; rs = prostokąty rzutu (stropy i ściany działowe)
function cityTag(G,B,o,fn){if(ride_||!inCity(o.x,o.z,40)){fn();return null}let i0=G.I.length;fn();let b={rg:[[i0,G.I.length]],kind:'geo',a:0,geo:true,n:BLD.length,...o};BLD.push(b);(B.ds||=[]).push(b);return b}
// kafel z wieloma budynkami: trójkąty jednego domu znikają, gdy dom przechodzi w bryły
class TileRef{constructor(m,a,n){this.m=m;this.a=a;this.n=n}
get geometry(){let s=this.m.geometry,ix=s.index.array.slice(this.a,this.a+this.n),mp=new Map,o=[],I=new Uint32Array(this.n);for(let i=0;i<this.n;i++){let v=ix[i],k=mp.get(v);if(k===undefined){mp.set(v,k=o.length);o.push(v)}I[i]=k}let g=new T.BufferGeometry;g.setIndex(new T.BufferAttribute(I,1));for(let [k,c] of [['position',3],['normal',3],['uvm',2],['color',3],['aL',1]]){let A=s.attributes[k].array,f=new Float32Array(o.length*c);for(let i=0;i<o.length;i++)for(let j=0;j<c;j++)f[i*c+j]=A[o[i]*c+j];g.setAttribute(k,new T.BufferAttribute(f,c))}return g}
set visible(v){if(v)return;let x=this.m.geometry.index;x.array.fill(0,this.a,this.a+this.n);x.addUpdateRange(this.a,this.n);x.needsUpdate=true}}
function cityBuild(G){if(!BLD.length){if(G.I.length)G.build(worldMat,GEO?160:130);return}
dsCommon();let I=G.I,P=G.P,used=new Uint8Array(I.length/3),M=new Map
for(let b of BLD){b.rg||=[[b.i0,b.i1]];let q=b.box=new T.Box3;b.L=[];for(let [a,e] of b.rg)for(let i=a;i<e;i++){used[i/3|0]=1;let k=I[i]*3;b.L.push(I[i]);q.min.x=min(q.min.x,P[k]);q.max.x=max(q.max.x,P[k]);q.min.y=min(q.min.y,P[k+1]);q.max.y=max(q.max.y,P[k+1]);q.min.z=min(q.min.z,P[k+2]);q.max.z=max(q.max.z,P[k+2])}
if(!b.L.length)continue;let k=Math.floor(b.x/120)*1000+Math.floor(b.z/120);M.has(k)?M.get(k).push(b):M.set(k,[b])}
let rest=[];for(let t=0;t<used.length;t++)if(!used[t])rest.push(I[t*3],I[t*3+1],I[t*3+2])
for(let l of M.values()){let A=[];for(let b of l){b.t0=A.length;for(let v of b.L)A.push(v)}let m=G.part(worldMat,A);for(let b of l){b.mesh=new TileRef(m,b.t0,b.L.length);b.L=null}}
BLD=BLD.filter(b=>b.mesh);G.I=rest;if(rest.length)G.build(worldMat,GEO?160:130);if(!GEO)dsLink()}
// najdalszy przygotowany na zapas budynek oddaje miejsce następnym
function dsEvict(){let w=null,m=90;for(let b of BLD)if(b.done&&!b.act){let d=dist(b,me);if(d>m){m=d;w=b}}if(!w)return false;for(let o of w.K)slotFree.push(o.k);w.G2.dispose();w.G2=w.K=w.gen=null;w.done=false;preN=max(0,preN-1);return true}
// szyldy spadają razem ze ścianą, na której wisiały
function signDrop(b){for(let s of b.signs||[]){if(s.off||!s.g)continue;let near=1e9,on=false;for(let o of b.K){let d=(o.x-s.x)**2+(o.y-s.y-s.h/2)**2+(o.z-s.z)**2;if(d<near){near=d;on=o.on}}if(on)continue;s.off=true;let x=s.g.index;x.array.fill(0,s.io,s.io+6);x.needsUpdate=true}}
// trafiony dom, który jeszcze nie jest przeliczony, pęka po kilku klatkach zamiast zacinać grę
let wkQ=[]
function wkStep(){if(!wkQ.length)return;let t=performance.now();while(wkQ.length){let b=wkQ[0];if(!b.done){let g=b.gen||=fracG(b);while(!g.next().done)if(performance.now()-t>9)return}wkQ.shift();let q=b.q;b.q=null;for(let [m,s] of q)wreckB(b,m,s);farSoon();if(performance.now()-t>9)return}}
// dom na celowniku liczy się pierwszy
function aimBld(){if(level<5||!playing||!me.hp)return null;let o=center(me),d=V(-sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch));geoTrace(o,d,330);let b=geoTrace.b?.b;return b&&!b.done?b:null}
const B_lv=(b,H)=>b.lv&&H/b.lv>2.3&&H/b.lv<6.8?b.lv:max(1,Math.round(H/3.05))
