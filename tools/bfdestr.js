// ===== KONDYGNACJE I ŚCIANY: trafiony kwadrat siatki traci całą płytę ściany, a bez podpór siada całe piętro =====
// płyta = bryły ściany jednego kwadratu na jednym piętrze i jednej elewacji; liczona tak samo u wszystkich graczy
const PDM=[.05,.24,.62]
function pnInit(b){let cs=cos(b.a),sn=sin(b.a),P=b.pn=new Map,hw=b.gW/2,hd=b.gD/2;for(let o of b.K){o.pk=undefined;if(o.fl)continue;let eu=o.hi[0]-o.lo[0],ew=o.hi[2]-o.lo[2],eh=o.hi[1]-o.lo[1];if(eh<.35||min(eu,ew)>1.25)continue
let dx=o.x-b.x,dz=o.z-b.z,u=dx*cs+dz*sn,w=-dx*sn+dz*cs,q=o.cl??=cellOf(b,o.x,o.z),l=clamp(Math.floor((o.y-b.y)/b.lh),0,b.nl-1),i=q%b.nu,j=q/b.nu|0,ed=[hw+u,hw-u,hd+w,hd-w],f=-1
// ściana zewnętrzna: cienka w stronę najbliższej krawędzi rzutu
if(eu<=ew)f=ed[0]<ed[1]?0:1;else f=ed[2]<ed[3]?2:3
if(ed[f]>max(1.1,(f<2?b.gW/b.nu:b.gD/b.nw)*.45))continue
let k=l*4096+q*4+f,p=P.get(k);if(!p)P.set(k,p={k,l,q,f,os:[],m0:0,d:0});p.os.push(o);p.m0+=o.m;o.pk=k}}
// trafienie dokłada uszkodzenie płycie, w którą weszło
function pnHit(b,q,n,am,k){if(!b.pn)return;let cs=cos(b.a),sn=sin(b.a),best=null,m=2.6;for(let p of b.pn.values()){if(p.x)continue;for(let o of p.os){if(!o.on&&!o.hl&&o.hp>0&&o.win<o.A*.5)continue;let dx=q.x-o.x,dy=q.y-o.y,dz=q.z-o.z,u=dx*cs+dz*sn,w=-dx*sn+dz*cs,d=hypot(max(o.lo[0]-u,0,u-o.hi[0]),max(o.lo[1]-dy,0,dy-o.hi[1]),max(o.lo[2]-w,0,w-o.hi[2]));if(d<m){m=d;best=p}}}if(best)best.d+=PDM[am]*clamp(k/100,.7,1.4)}
// płyty, które nie wytrzymały: zostało mniej niż połowa muru albo suma trafień ją wyrwała
function pnFail(b){if(!b.pn)return [];let out=[];for(let p of b.pn.values()){if(p.x||p.m0<.25)continue;let m=0;for(let o of p.os)if(o.on)m+=o.m*(1-(o.cv||0));if(m/p.m0-p.d>=.5||m===p.m0&&!p.d)continue;p.x=1;let l=p.os.filter(o=>o.on);for(let o of l)o.on=false;if(l.length)out.push([p,l])}return out}
// ---- kilka brył jako jedna sztywna płyta; pęka dopiero przy uderzeniu
function slabMake(b,os){let M=0,x=0,y=0,z=0;for(let o of os){let m=max(.05,o.m);M+=m;x+=o.x*m;y+=o.y*m;z+=o.z*m}x/=M;y/=M;z/=M;let cs=cos(b.a),sn=sin(b.a),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let o of os){let dx=o.x-x,dz=o.z-z,u=dx*cs+dz*sn,w=-dx*sn+dz*cs,v=o.y-y;[u,v,w].forEach((e,i)=>{lo[i]=min(lo[i],e+o.lo[i]);hi[i]=max(hi[i],e+o.hi[i])})}
let c=[];for(let i=0;i<8;i++){let u=(i&1?hi:lo)[0]*.96,v=(i&2?hi:lo)[1]*.96,w=(i&4?hi:lo)[2]*.96;c.push(V(u*cs-w*sn,v,u*sn+w*cs))}
return {b,grp:os.map(o=>[o,V(o.x-x,o.y-y,o.z-z)]),p:V(x,y,z),q:new T.Quaternion,c,lo,hi,r:hypot(max(-lo[0],hi[0]),max(-lo[1],hi[1]),max(-lo[2],hi[2])),m:M,I:max(.3,((hi[0]-lo[0])**2+(hi[1]-lo[1])**2+(hi[2]-lo[2])**2)/14),v:V(),w:V(),t:0,
set(){let q=this.q;for(let [o,d] of this.grp){_vv.copy(d).applyQuaternion(q).add(this.p);kSet(o,_vv.x,_vv.y,_vv.z,q.x,q.y,q.z,q.w,1)}}}}
// szyby pękają od razu, reszta leci w całości
function slabGo(b,os,fn,silent){let l=[];for(let o of os){if(o.win>o.A*.7||silent)chunkFall(b,o,V(R(-.6,.6),0,R(-.6,.6)),rv(.4),0,silent);else l.push(o)}if(!l.length)return;if(RB.length>820){for(let o of l)chunkFall(b,o,V(),rv(.3),0,true);return}let B=slabMake(b,l);fn(B);bodyAdd(B,false);B.set()}
function slabSplit(B,hit){let b=B.b,n=B.grp.length,q=B.q;for(let [o,d] of B.grp){_vv.copy(d).applyQuaternion(q);let p=V(B.p.x+_vv.x,B.p.y+_vv.y,B.p.z+_vv.z),v=V(B.v.x+B.w.y*_vv.z-B.w.z*_vv.y,(B.v.y+B.w.z*_vv.x-B.w.x*_vv.z)*.35,B.v.z+B.w.x*_vv.y-B.w.y*_vv.x).multiplyScalar(.55).add(rv(min(1.6,.4+hit*.12)));if(o.m<.12&&RB.length>420){kSet(o,0,0,0,0,0,0,1,0);continue}
let k=RB.length;chunkFall(b,o,v,B.w.clone().multiplyScalar(.6).add(rv(1.1)),0,false);let e=RB[k];if(e&&e.o===o){e.p.copy(p);e.q.copy(q);if(B.fy!==undefined){e.fy=B.fy;e.fb=b}e.set()}}
let P=V(B.p.x,(B.fy??gY(B.p.x,B.p.z))+.3,B.p.z),D=dist(P,me),k=min(1,B.m/14);for(let i=0,c=Math.round(4+k*9);i<c;i++){let a=R(0,6.28),s=R(.6,2.6+k*2.5);emit(0,V(P.x+cos(a)*B.r*.6,P.y+R(0,.5),P.z+sin(a)*B.r*.6),V(cos(a)*s,R(.3,1.6),sin(a)*s),{s0:R(.8,1.6),s1:R(3.2,5+k*4),life:R(2.2,5),c:isSnow()?0xc4c4c4:0x8f8a83,a:.5,dr:1.1,up:.05})}
if(D<140&&hit>1.5){rumble(min(1,.18+k*.8)/(1+D/60),B.m);if(D<60)shake=max(shake,min(.4,B.m*.012)/(1+D/22))}}
// płyta najpierw obraca się na dolnej krawędzi, potem odrywa
function slabHinge(B,h){let H=B.hg,g=H.top;H.w+=1.5*9.81/(2*H.h)*sin(H.t)*h;H.t+=H.w*h;let s=sin(H.t),c=cos(H.t);B.p.set(H.x+H.n.x*(s*H.h),H.y+c*H.h,H.z+H.n.z*(s*H.h));B.q.setFromAxisAngle(H.ax,H.t);let v=H.w*H.h;B.v.set(H.n.x*c*v,-s*v,H.n.z*c*v);B.w.copy(H.ax).multiplyScalar(H.w)
if(H.t>.35){let lo=1e9;for(let e of B.c){_vv.copy(e).applyQuaternion(B.q);lo=min(lo,B.p.y+_vv.y-gY(B.p.x+_vv.x,B.p.z+_vv.z))}if(lo<.02&&(H.t>1.1||!H.up)){if(H.t>1.25||lo<-.25)return 1}}
if(H.up&&H.t>.95){B.hg=null;B.v.addScaledVector(H.n,.8)}return 0}
// podłoga ocalałego piętra zatrzymuje to, co spadło z góry
const fyIn=(B,x,z)=>{let b=B.fb;if(!b)return false;let cs=cos(b.a),sn=sin(b.a),dx=x-b.x,dz=z-b.z;return abs(dx*cs+dz*sn)<b.gW/2&&abs(-dx*sn+dz*cs)<b.gD/2}
const gB=(B,x,z)=>B.fy!==undefined&&fyIn(B,x,z)?max(B.fy,gY(x,z)):gY(x,z)
function fyDrop(b){for(let B of RB)if(B.fb===b)B.fy=undefined;let l=[];for(let a of settled.values())for(let B of a)if(B.fb===b&&B.fy!==undefined)l.push(B);for(let B of l){B.fy=undefined;wake(B,V(0,-.2,0));B.w.multiplyScalar(.3)}}
// krok jednej bryły; true = zniknęła z listy
function slabStep(B,h){if(B.hg){if(!slabHinge(B,h)&&B.age<6)return 0;return 2}let hit=bodyStep(B,h);if(B.sy!==undefined&&B.v.y<0&&B.p.y+B.lo[1]<=B.sy){B.fy=B.sy;B.fb=B.b;return max(2,-B.v.y)}return hit>.5||B.age>8?max(.6,hit):0}
// ---- co i jak spada: płyty ścian na zewnątrz, całe piętra w dół
function bfFall(b,pn,F,silent){let cs=cos(b.a),sn=sin(b.a),W=(u,w)=>V(u*cs-w*sn,0,u*sn+w*cs)
for(let [p,os] of pn){let N=[[-1,0],[1,0],[0,-1],[0,1]][p.f],n=W(...N),up=p.l>0;slabGo(b,os,B=>{let u=(B.lo[0]+B.hi[0])/2,h=max(.4,-B.lo[1]);B.hg={x:B.p.x,y:B.p.y-h,z:B.p.z,h,n,ax:V(n.z,0,-n.x),t:.03,w:.55,up};B.t=.04+(p.l*.05)},silent);if(!silent&&os.length)crumble(V(os[0].x,os[0].y,os[0].z),os[0])}
if(!F.length)return;let G=new Map,l0=1e9;for(let f of F){let o=f.o,l=clamp(Math.floor((o.y-b.y)/b.lh+.08),0,b.nl),q=o.cl??=cellOf(b,o.x,o.z),k=f.all?1e6+l:l*4096+q,g=G.get(k);if(!g)G.set(k,g={l,f,os:[]});g.os.push(o);l0=min(l0,l)}
// piętro pod spodem stoi, więc jest na czym wylądować
let base=b.y+l0*b.lh,fl=0,ft=0;if(l0>0)for(let o of b.K)if(o.fl&&abs(o.y-base)<.8){ft++;if(o.on)fl++}let sy=ft&&fl>ft*.5?base+.18:undefined
for(let g of G.values())slabGo(b,g.os,B=>{let d=g.l-l0,f=g.f,t=f.all?.02:.11;B.t=f.it*.12+d*.05;B.w.set(f.wz*t,0,-f.wx*t).add(rv(f.all?.015:.05));B.v.set(f.wx*(.12+d*.10),0,f.wz*(.12+d*.10));if(sy!==undefined)B.sy=sy},silent)}
