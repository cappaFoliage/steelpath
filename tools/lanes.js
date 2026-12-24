// ===== PASY RUCHU, KIERUNKI ULIC, RUCH DROGOWY I LINIA WYŚCIGOWA (2.19) =====
// znakowanie jezdni: 10 dwukierunkowa, 11 jeden pas w jedną stronę, 12 dwa pasy w jedną stronę, 13 bez strzałek; +4 z liniami przy krawędzi
function laneFl(r){if(r.w<2.25)return 0;let m=r.p[r.p.length>>1],e=GEO.nr(m[0],m[1])?0:4;if(!r.o)return 10+(r.w<3?0:e);return (lane2(r)?12:11)+e}
function lane2(r){return r.o&&r.w>=3.5&&r.w<5&&/[a-z]{3}/.test(r.n)&&!isRing(r)&&!(r.n==='Plac Wolności'&&r.w>3.9)}
const isRing=r=>r.o&&hypot(r.p[0][0]-r.p.at(-1)[0],r.p[0][1]-r.p.at(-1)[1])<1
// ---- znaki przy ulicach jednokierunkowych: D-3 na wjeździe, B-2 od strony zakazanej
function oneWaySigns(put){let ring=new Set;for(let r of RR)if(isRing(r))for(let p of r.p)ring.add(Math.round(p[0])+','+Math.round(p[1]));let isR=n=>ring.has(Math.round(n.x)+','+Math.round(n.z))
for(let n of NODES){if(n.e.length<3||isR(n)||!n.e.some(e=>!e[2]&&!e[3]))continue;for(let e of n.e){if(!e[2]&&!e[3])continue;let m=NODES[e[0]];if(isR(m))continue;let L=hypot(m.x-n.x,m.z-n.z)||1;put(n,m,(m.x-n.x)/L,(m.z-n.z)/L,!!e[2])}}}
// ---- ruch: trasa z węzłów, a z niej tor środkiem własnego pasa
function edgeOf(i,j){return NODES[i].e.find(e=>e[0]===j)}
function laneOff(i,j,c){let A=NODES[i],B=NODES[j],e=edgeOf(i,j);if(A.k===0&&B.k===0)return 6.7;let w=min(A.w,B.w);if(e&&(e[3]||e[2]))return e[3]===2?w*.5*(c.ln??=Math.random()<.7?1:-1):0;return w*.5}
function trafNext(a,b){let A=NODES[a],B=NODES[b],o=B.e.filter(e=>e[0]!==a&&!e[2]&&!e[4]);if(!o.length)return a;if(o.length===1)return o[0][0]
let L=hypot(B.x-A.x,B.z-A.z)||1,fx=(B.x-A.x)/L,fz=(B.z-A.z)/L,W_=o.map(e=>{let q=NODES[e[0]],l=e[1]||1,d=((q.x-B.x)*fx+(q.z-B.z)*fz)/l;return d<-.45?.001:(1+max(0,d))*(q.k===2&&level>4?1.7:1)*(q.e.length===1?.1:1)}),r=Math.random()*W_.reduce((a,b)=>a+b,0),i=0
while(i<o.length-1&&(r-=W_[i])>0)i++;return o[i][0]}
// na mapach czołgowych gruz i zapory zagradzają część ulic: takimi odcinkami ruch nie jeździ
function trafBlock(){if(level>4||NODES.chk===solids.length)return;NODES.chk=solids.length;let hit=(x,z)=>solids.some(b=>{if(b.low&&b.w<.3)return false;let dx=x-b.x,dz=z-b.z,c=b.rot?b.cos:1,s=b.rot?b.sin:0;return abs(dx)<b.w+b.d+2&&abs(dz)<b.w+b.d+2&&abs(dx*c+dz*s)<b.w+1.25&&abs(-dx*s+dz*c)<b.d+1.25});for(let i=0;i<NODES.length;i++)for(let e of NODES[i].e){let A=NODES[i],B=NODES[e[0]],l=e[1]||1,x=(B.x-A.x)/l,z=(B.z-A.z)/l,o=laneOff(i,e[0],{ln:1}),bad=0;for(let t=0;t<=l;t+=1.5)if(hit(A.x+x*t-z*o,A.z+z*t+x*o))bad=1;e[4]=bad}}
function trafFind(c){let i=nearNode(c.x,c.z),f=dir(c.a),b=-9,n=NODES[i],R=null;for(let e of n.e){let m=NODES[e[0]],l=e[1]||1,d=((m.x-n.x)*f.x+(m.z-n.z)*f.z)/l;if(!e[2]&&d>b){b=d;R=[i,e[0]]}if(!e[3]&&-d>b){b=-d;R=[e[0],i]}}c.rt=R||[i,n.e[0][0]];c.tp=null}
function trafPath(c){let R=c.rt,L=0;for(let i=1;i<R.length;i++)L+=edgeOf(R[i-1],R[i])?.[1]||1;while(L<85&&R.length<40){let a=R[R.length-2],b=R[R.length-1],n=trafNext(a,b);R.push(n);L+=edgeOf(b,n)?.[1]||1}
let q=[],n=R.length;for(let i=0;i<n;i++){let N=NODES[R[i]],a=i?NODES[R[i-1]]:c.pn!=null&&c.pn!==R[1]?NODES[c.pn]:N,b=i<n-1?NODES[R[i+1]]:N,l0=hypot(N.x-a.x,N.z-a.z),l1=hypot(b.x-N.x,b.z-N.z),ux=l0?(N.x-a.x)/l0:0,uz=l0?(N.z-a.z)/l0:0,vx=l1?(b.x-N.x)/l1:ux,vz=l1?(b.z-N.z)/l1:uz;if(!l0){ux=vx;uz=vz}
let o0=i?laneOff(R[i-1],R[i],c):laneOff(R[0],R[1],c),o1=i<n-1?laneOff(R[i],R[i+1],c):o0,cs=ux*vx+uz*vz
if(cs<-.6){q.push([N.x-uz*o0,N.z+ux*o0,i],[N.x-vz*o1,N.z+vx*o1,i]);continue}
if(cs<.9){let ov=Math.abs(ux*vz-uz*vx)>.25?1:0,px=N.x-uz*o0,pz=N.z+ux*o0,qx=N.x-vz*o1,qz=N.z+vx*o1,D=ux*vz-uz*vx,t=ov?((qx-px)*vz-(qz-pz)*vx)/D:0;t=clamp(t,-9,9);q.push(ov?[px+ux*t,pz+uz*t,i]:[(px+qx)/2,(pz+qz)/2,i]);continue}
let o=(o0+o1)/2,tx=ux+vx,tz=uz+vz,l=hypot(tx,tz)||1;q.push([N.x-tz/l*o,N.z+tx/l*o,i])}
// zakręt na skrzyżowaniu: łuk zamiast kantu
let T_=[];for(let i=0;i<q.length;i++){let a=q[i-1],p=q[i],b=q[i+1];if(!a||!b){T_.push(p);continue}let ax=a[0]-p[0],az=a[1]-p[1],bx=b[0]-p[0],bz=b[1]-p[1],la=hypot(ax,az),lb=hypot(bx,bz);if(la<.3||lb<.3||(ax*bx+az*bz)/(la*lb)<-.94){T_.push(p);continue}
let k=min(5.5,la*.5),h=min(5.5,lb*.5),P0=[p[0]+ax/la*k,p[1]+az/la*k],P1=[p[0]+bx/lb*h,p[1]+bz/lb*h];for(let t of [0,.25,.5,.75,1])T_.push([P0[0]*(1-t)**2+2*p[0]*t*(1-t)+P1[0]*t*t,P0[1]*(1-t)**2+2*p[1]*t*(1-t)+P1[1]*t*t,p[2]])}
let s=0;T_.forEach((p,i)=>{if(i)s+=hypot(p[0]-T_[i-1][0],p[1]-T_[i-1][1]);p[3]=s});for(let i=0;i<T_.length;i++){let a=i-1,b=i+1;while(a>0&&T_[i][3]-T_[a][3]<2.2)a--;while(b<T_.length-1&&T_[b][3]-T_[i][3]<2.2)b++;let A=T_[max(0,a)],P=T_[i],B=T_[min(b,T_.length-1)],x=P[0]-A[0],z=P[1]-A[1],u=B[0]-P[0],w=B[1]-P[1],la=hypot(x,z),lb=hypot(u,w);T_[i][4]=la>.2&&lb>.2?abs(atan2(x*w-z*u,x*u+z*w))/((la+lb)/2):0}
c.tp=T_;c.tq=R.length}
function onSeg(a,b,x,z){let dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz||1e-6,t=clamp(((x-a[0])*dx+(z-a[1])*dz)/l,0,1);return [t,hypot(a[0]+dx*t-x,a[1]+dz*t-z)]}
function pathAt(P,s,i=0){while(i<P.length-2&&P[i+1][3]<s)i++;let a=P[i],b=P[i+1]||a,l=b[3]-a[3]||1,t=clamp((s-a[3])/l,0,3);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/l,(b[1]-a[1])/l]}
const trImp=i=>NODES[i].k*10+NODES[i].w
function traffic(c,dt){ // jedzie środkiem swojego pasa, patrzy na trasę przed sobą i ustępuje pierwszeństwa
if(c.hurt>0){c.hurt-=dt;carStep(c,{th:abs(c.u)>1?-Math.sign(c.u)*.5:0,st:0,hb:c.u<1,ai:1},dt);return}
if(!c.rt||c.rt[0]!==c.n0||c.rt[1]!==c.n1){if(c.n0==null||c.n1==null||!NODES[c.n0]||!NODES[c.n1]||!edgeOf(c.n0,c.n1))trafFind(c);else{c.rt=[c.n0,c.n1];c.tp=null}c.pn=null;c.n0=c.rt[0];c.n1=c.rt[1]}
if(!c.tp)trafPath(c);let P=c.tp,bi=0,bd=1e9,bs=0;for(let i=0;i<P.length-1&&P[i][3]<26;i++){let [t,d]=onSeg(P[i],P[i+1],c.x,c.z);if(d<bd-.05){bd=d;bi=i;bs=P[i][3]+(P[i+1][3]-P[i][3])*t}}
if(bd>17){c.rt=null;c.n0=null;c.ofT=(c.ofT||0)+dt;if(c.ofT>6)c.stuck=2;trafFind(c);c.n0=c.rt[0];c.n1=c.rt[1];c.pn=null;trafPath(c);P=c.tp;bi=0;bs=0}else c.ofT=0
// węzły za plecami odpadają, trasa dopisuje się z przodu
let past=P[bi][2]+(bi&&P[bi+1]&&P[bi+1][2]>P[bi][2]?0:0),ch=0;while(past>0&&c.rt.length>2&&P[bi][2]>0&&bs>P.find(p=>p[2]===1)[3]+1.5){c.pn=c.rt.shift();ch=1;break}
if(ch){c.n0=c.rt[0];c.n1=c.rt[1];trafPath(c);P=c.tp;bd=1e9;for(let i=0;i<P.length-1&&P[i][3]<26;i++){let [t,d]=onSeg(P[i],P[i+1],c.x,c.z);if(d<bd-.05){bd=d;bi=i;bs=P[i][3]+(P[i+1][3]-P[i][3])*t}}}
let A=NODES[c.n0],B=NODES[c.n1],u=max(0,c.u),lim=level>5?GEO.nr(c.x,c.z)?(min(A.w,B.w)<2.8?10:13.2):A.k===2?(A.w>5?24:20):13:A.k===0&&B.k===0?24:A.k===2?15:11,v=lim*(c.pc??=R(.9,1.05)),fr=2.6*min(1,wGrip()*1.15),go=c.goT>0;c.goT=max(0,(c.goT||0)-dt)
for(let i=bi;i<P.length;i++){let d=P[i][3]-bs;if(d>70)break;if(P[i][4]>.004){let q=2.7*min(1,wGrip()*1.1)/P[i][4];v=min(v,Math.sqrt(max(11,q)+2*fr*max(0,d-1)))}}
let stop=(d,s=0)=>{v=min(v,d<=.3?s:Math.sqrt(s*s+2*fr*(d-.3)))},blk=null
// skrzyżowanie: ważniejsza droga i prawa strona mają pierwszeństwo
let ji=-1;for(let i=1;i<c.rt.length;i++)if(NODES[c.rt[i]].j){let k=P.findIndex(p=>p[2]===i);if(k<0)break;let d=P[k][3]-bs;if(d>1){if(d<30)ji=i;break}}
if(ji>0&&!go){let n=NODES[c.rt[ji]],pr=c.rt[ji-1],nx=c.rt[ji+1],d=P[P.findIndex(p=>p[2]===ji)][3]-bs-n.w-2.6,me_=edgeOf(pr,c.rt[ji])?.[3]?50:trImp(pr),pn=NODES[pr],l=hypot(n.x-pn.x,n.z-pn.z)||1,hx=(n.x-pn.x)/l,hz=(n.z-pn.z)/l,q=NODES[nx]||n,left=hx*(q.z-n.z)-hz*(q.x-n.x)<-2
if(d>-1.5)for(let o of RALL){if(o===c||o.gone)continue;let dx=n.x-o.x,dz=n.z-o.z,D=hypot(dx,dz);if(D>42)continue;let f=dir(o.a),os=max(0,o.u||0),ap=(dx*f.x+dz*f.z)/(D||1),same=f.x*hx+f.z*hz;if(D<n.w+2){if(same<.6){stop(d);blk=o}continue}
if(ap<.5||os<1.2||D/os>3.4)continue;if(same>.7)continue;if(same<-.75){if(left&&D/os<3){stop(d);blk=o}continue}
let oi=o.traffic&&o.n0!=null&&NODES[o.n0]?edgeOf(o.n0,o.n1)?.[3]?50:trImp(o.n0):99,right=hx*(o.z-n.z)-hz*(o.x-n.x)>0;if(oi>me_+.7||abs(oi-me_)<=.7&&right){stop(d);blk=o}}}
// auta przed maską, mierzone wzdłuż własnego toru
let see=10+u*2.4;for(let o of RALL){if(o===c||o.gone)continue;let D=hypot(o.x-c.x,o.z-c.z);if(D>see+6||c.byp===o)continue;let s=-1;for(let i=bi;i<P.length-1&&P[i][3]-bs<see;i++){let [t,d]=onSeg(P[i],P[i+1],o.x,o.z);if(d<1.75){s=P[i][3]+(P[i+1][3]-P[i][3])*t-bs;break}}if(s<2)continue
let f=dir(o.a),q=pathAt(P,bs+s,bi),along=max(0,(o.u||0)*(f.x*q[2]+f.z*q[3]));stop(s-(c.fit.l+(o.fit?.l||2.3))-1.6,along);if(along<1)blk=o}
// stoi ktoś na środku: po chwili objazd lewą stroną, jeśli nikt nie jedzie z przeciwka
if(blk&&u<.8){c.waitT=(c.waitT||0)+dt;if(c.waitT>3.5){let f=dir(c.a),clear=!RALL.some(o=>o!==c&&o!==blk&&(o.u||0)>2&&hypot(o.x-c.x,o.z-c.z)<45&&dir(o.a).x*f.x+dir(o.a).z*f.z<-.3);if((clear||c.waitT>9)&&!ridePlayers().some(p=>p!==blk&&hypot(p.x-c.x,p.z-c.z)<6)){c.goT=3;c.waitT=0;if(abs(blk.u||0)<1){c.byp=blk;c.bypT=4.5}}}}else if(u>1.5)c.waitT=0
if(c.bypT>0){c.bypT-=dt;v=min(v,6);if(c.bypT<=0)c.byp=null}
// coś stoi na pasie: po cofnięciu próba bokiem, a gdy i to nie pomaga, zawrócenie; daleko od gracza auto wraca na pas
if(c.back>0){if(!c.bk){c.bk=1;c.jm=(c.jm||0)+1;c.avT=7;c.av=c.jm%2?-2.4:1.5;if(c.jm>4){c.jm=0;c.avT=0;let a=c.rt[0],b=c.rt[1];if(!edgeOf(b,a)?.[2]){c.rt=[b,a];c.n0=b;c.n1=a;c.pn=null;trafPath(c);P=c.tp;bs=0;bi=0}}}}else c.bk=0;if(u>6)c.jm=max(0,(c.jm||0)-dt*.3);if(c.avT>0){c.avT-=dt;v=min(v,7)}
c.offT=bd>4||c.jm>3?(c.offT||0)+dt:0;if(c.offT>6&&!ridePlayers().some(p=>hypot(p.x-c.x,p.z-c.z)<70)){c.offT=0;c.jm=0;let q=pathAt(P,bs+9,bi);if(!RALL.some(o=>o!==c&&hypot(o.x-q[0],o.z-q[1])<8)){c.x=q[0];c.z=q[1];c.a=atan2(-q[2],-q[3]);c.u=4;c.v=c.w=0;c.back=c.stuck=0;c.y=rideY(c.x,c.z);if(c.dyn)c.dyn=null;return}}
let sh=c.byp?-3.1:c.avT>0?c.av:c.yield>0?1.9:0;if(c.yield>0){c.yield-=dt;v*=.55}c.sh=(c.sh||0)+clamp(sh-(c.sh||0),-dt*2.4,dt*2.4)
let T1=pathAt(P,bs+4.2+u*.45,bi);aiDrive(c,T1[0]-T1[3]*c.sh,T1[1]+T1[2]*c.sh,v,dt)}
function trafSpawnOk(i){return NODES[i].e.some(e=>!e[2]&&!e[4])}
function trafClear(){for(let c of TRAF)carDrop(c);TRAF=[];if(!RP.on){for(let c of COPS)carDrop(c);COPS=[]}rideAt=performance.now()+1500}
// trwa wyścig? W sieci gospodarz może w nim nie jechać, więc sam pilnuje, kto jeszcze jest na trasie
let raceOn_=null
function racing(){if(NR)return true;let r=raceOn_;if(!r)return false;let n=performance.now();if(n>r.end||n>r.min&&!r.ids.some(i=>{let c=RCARS.get(i);return c&&r.P.some((p,k)=>k%3===0&&hypot(p.x-c.x,p.z-c.z)<45)}))raceOn_=null;return !!raceOn_}
// trasa zgodna ze znakami i bez zawracania: punkt pomocniczy, na którym trzeba by nawrócić, odpada
function raceTurn(P){for(let i=P.closed?0:1,n=P.length;i<n-(P.closed?0:1);i++){let a=P[(i-1+n)%n],b=P[i],c=P[(i+1)%n],x=b.x-a.x,z=b.z-a.z,p=c.x-b.x,q=c.z-b.z;if((x*p+z*q)/(hypot(x,z)*hypot(p,q)||1)<-.94)return b}return null}
function raceRoute(r){let go=pts=>{let P=nfPath(pts,!!r.closed),L0=P.len,t;for(let k=0;k<6&&pts.length>3&&(t=raceTurn(P));k++){let b=0,m=1e9;pts.forEach((p,i)=>{if(!i&&!r.closed||i===pts.length-1&&!r.closed)return;let d=hypot(p[0]-t.x,p[1]-t.z);if(d<m){m=d;b=i}});pts=pts.filter((_,i)=>i!==b);let Q=nfPath(pts,!!r.closed);if(Q.len<L0*.45)break;P=Q}P.bad=raceTurn(P)?1:0;return P},P=go(r.pts);if(r.closed){let Q=go([r.pts[0],...r.pts.slice(1).reverse()]);if(Q.bad<P.bad||Q.bad===P.bad&&P.len>Q.len*1.01&&P.len-Q.len<P.len*.3)P=Q}return P}
// ---- LINIA WYŚCIGOWA: najmniejsza krzywizna, jaka mieści się w jezdni, więc szeroko, do wierzchołka i znów szeroko
const RLD=4
function raceLine(P){if(P.rl)return P.rl;let c=P.closed,src=P.map((p,i)=>({x:p.x,z:p.z,w:p.w,pi:i})).filter((p,i)=>!i||hypot(p.x-P[i-1].x,p.z-P[i-1].z)>.4),S=[0],n0=src.length;for(let i=1;i<=(c?n0:n0-1);i++){let a=src[i-1],b=src[i%n0];S.push(S[i-1]+hypot(b.x-a.x,b.z-a.z))}
let len=S.at(-1),n=max(12,Math.round(len/RLD)),ds=c?len/n:len/(n-1),L=[],j=0;for(let i=0;i<n;i++){let s=i*ds;while(j<S.length-2&&S[j+1]<s)j++;let a=src[j%n0],b=src[(j+1)%n0],t=clamp((s-S[j])/(S[j+1]-S[j]||1),0,1);L.push({cx:a.x+(b.x-a.x)*t,cz:a.z+(b.z-a.z)*t,w:a.w+(b.w-a.w)*t,o:0,pi:t>.5?b.pi:a.pi})}
let at=i=>c?L[(i%n+n)%n]:L[clamp(i,0,n-1)]
for(let i=0;i<n;i++){let a=at(i-1),b=at(i+1),x=b.cx-a.cx,z=b.cz-a.cz,l=hypot(x,z)||1;L[i].nx=-z/l;L[i].nz=x/l;L[i].m=max(.25,min(at(i-1).w,L[i].w,at(i+1).w)-1.3)}
for(let i=0;i<n;i++){let p=L[i];p.x=p.cx;p.z=p.cz}
for(let k of [32,16,8,4,2,1]){if(k*4>n)continue;for(let it=0;it<(k===1?120:60);it++)for(let i=c?0:k;i<(c?n:n-k);i+=k){let p=L[i],a=at(i-k),b=at(i+k),a2=at(i-2*k),b2=at(i+2*k),x=(4*(a.x+b.x)-a2.x-b2.x)/6,z=(4*(a.z+b.z)-a2.z-b2.z)/6;let o=clamp((x-p.cx)*p.nx+(z-p.cz)*p.nz,-p.m,p.m);p.o+=(o-p.o)*.9;p.x=p.cx+p.nx*p.o;p.z=p.cz+p.nz*p.o}
if(k>1)for(let i=0;i<n;i+=k){let a=L[i],b=at(i+k);for(let q=1;q<k&&i+q<n;q++){let p=L[i+q];p.o=clamp(a.o+(b.o-a.o)*q/k,-p.m,p.m);p.x=p.cx+p.nx*p.o;p.z=p.cz+p.nz*p.o}}}
let kk=[];for(let i=0;i<n;i++){let a=at(i-2),p=L[i],b=at(i+2),x=p.x-a.x,z=p.z-a.z,u=b.x-p.x,w=b.z-p.z,l=hypot(b.x-a.x,b.z-a.z)*hypot(x,z)*hypot(u,w);kk.push(l>.01?2*(x*w-z*u)/l:0)}
for(let i=0;i<n;i++){let q=j=>kk[c?(j%n+n)%n:clamp(j,0,n-1)];L[i].k=(q(i-1)+2*q(i)+q(i+1))/4;let b=at(i+1);L[i].d=hypot(b.x-L[i].x,b.z-L[i].z)||.01}
// spadek i garb drogi: z górki hamuje się dłużej, a na szczycie auto lżej trzyma
let H=L.map(p=>height(p.x,p.z));for(let i=0;i<n;i++){let g=j=>H[c?(j%n+n)%n:clamp(j,0,n-1)];L[i].sl=(g(i+2)-g(i-1))/(3*RLD);L[i].kz=clamp((g(i+3)-2*g(i)+g(i-3))/(9*RLD*RLD),-.02,0)}
L.at=at;L.n=n;L.closed=c;return P.rl=L}
// prędkości dla konkretnego auta: przyczepność w łuku, a wstecz droga hamowania z tym, co zostaje po skręcaniu
function raceSpeed(L,s,g){let mu=s.mu*g,al=mu*G9*.90,cl=mu*s.cl*.6/s.m*.9,n=L.n,V_=new Float32Array(n);for(let i=0;i<n;i++){let k=abs(L[i].k),q=k-cl-mu*L[i].kz;V_[i]=min(s.vmax,q>1e-4?Math.sqrt(al/q):s.vmax)}
for(let r=0;r<(L.closed?2:1);r++)for(let i=n-1;i>=0;i--){let j=i+1;if(j>=n){if(!L.closed)continue;j=0}let v=V_[j],a=al+cl*v*v,ay=min(1,v*v*abs(L[j].k)/a),ab=.80*a*Math.sqrt(max(.06,1-ay*ay))+s.k/s.m*v*v*.5+G9*min(0,L[i].sl);V_[i]=min(V_[i],Math.sqrt(v*v+2*max(1,ab)*L[i].d))}return V_}
function raceStart(c){let L=raceLine(NR.P),b=1e9;for(let i=0;i<L.n;i++){let p=L[i],d=hypot(p.cx-c.x,p.cz-c.z);if(d<b){b=d;c.li=i}}let p=L[c.li];c.lo=(c.x-p.x)*p.nx+(c.z-p.z)*p.nz;c.lw=0;c.vg=0}
function raceDrive(c,dt){let L=raceLine(NR.P),at=L.at,n=L.n,s=c.s;if(c.li===undefined)raceStart(c);let g=wGrip();if(!c.vp||abs(c.vg-g)>.02||c.vpL!==L){c.vp=raceSpeed(L,s,g);c.vg=g;c.vpL=L}
let b=1e9,li=c.li;for(let j=-3;j<14;j++){let i=c.li+j;if(!L.closed&&(i<0||i>=n))continue;let p=at(i),d=(p.x-c.x)**2+(p.z-c.z)**2;if(d<b){b=d;li=(i%n+n)%n}}c.li=li;let p=L[li],q=at(li+1),tx=(q.x-p.x)/p.d,tz=(q.z-p.z)/p.d,ex=c.x-p.x,ez=c.z-p.z,al=ex*tx+ez*tz,u=max(0,c.u),V0=hypot(c.u,c.v),off=(c.x-p.cx)*p.nx+(c.z-p.cz)*p.nz
if(b>15*15){c.lostR=(c.lostR||0)+dt;if(c.lostR>2.6){c.x=p.x;c.z=p.z;c.a=atan2(-tx,-tz);c.u=9;c.v=c.w=0;c.lostR=0;c.lo=0;c.stuck=c.back=0;return}}else c.lostR=0
c.stuck=u<1.2&&!(c.back>0)?(c.stuck||0)+dt*(c.hold?.35:1):max(0,(c.stuck||0)-dt*2);if(c.stuck>1.2){c.stuck=0;c.back=c.hold?1.9:1.1;c.jam=(c.jam||0)+1;if(c.jam>3){c.jam=0;c.lostR=9;c.x=p.x;c.z=p.z;c.a=atan2(-tx,-tz);c.u=8;c.v=c.w=0;c.back=0;c.lo=0;return}}if(u>9)c.jam=0
// ile zwalniać: skala toru, drobna różnica między kierowcami i lekkie pilnowanie odstępu
let gap=nfProg(RC)-nfProg(c),sk=min(1.02,c.skl*(1+.012*sin(li*.06+c.riv*2.1))*(1+clamp(gap/1500,-.07,.035))),sv=i=>c.vp[L.closed?(i%n+n)%n:clamp(i,0,n-1)],ah=(al+u*.10)/RLD,i0=Math.floor(ah),v=(sv(li+i0)+(sv(li+i0+1)-sv(li+i0))*(ah-i0))*sk
// inni na torze: najpierw miejsce obok, a jak go nie ma, jazda za zderzakiem
let want=0,near=0,f=dir(c.a);c.hold=0;for(let o of RALL){if(o===c||o.gone)continue;let dx=o.x-c.x,dz=o.z-c.z;if(abs(dx)>60||abs(dz)>60)continue;let a=dx*f.x+dz*f.z,oo=(o.x-p.cx)*p.nx+(o.z-p.cz)*p.nz,lat=dx*-f.z+dz*f.x,ou=max(0,o.u||0),cl=u-ou;if(a>0&&a<6.5&&abs(lat)<2.4&&ou<2&&u<3)c.hold=1
if(abs(a)<5.2&&abs(lat)<2.7){near=1;let r=lat>0?-1:1,t=clamp(off+r*(2.7-abs(lat)),-p.m-.35,p.m+.35);want=t-p.o;if(a>1.5&&abs(lat)<1.7)v=min(v,ou-.5);continue}
if(a>0&&a<8+u*.55+max(0,cl)*1.6&&abs(lat)<2.2&&cl>-1.2){let m=at(li+Math.round(a/RLD)),oc=(o.x-m.cx)*m.nx+(o.z-m.cz)*m.nz,C=[oc-2.55,oc+2.55].filter(t=>abs(t)<m.m+.4);if(C.length){C.sort((x,y)=>abs(x-off)-abs(y-off));let s_=c.side&&C.find(t=>Math.sign(t-oc)===c.side);let t=s_??C[0];c.side=Math.sign(t-oc);want=t-m.o;near=1;if(a<7.5)v=min(v,ou+1.5)}else v=min(v,max(4,ou+(a-7)*.6))}}
if(!near)c.side=0;c.lo+=clamp(want-c.lo,-1,1)*min(abs(want-c.lo),dt*(near?3.4:1.8)*min(1,u/8))
// poza optymalnym torem promień jest ciaśniejszy
v*=1-min(.09,abs(c.lo)*.03);let er=abs(off-p.o-c.lo);if(er>1.6)v*=max(.72,1-(er-1.6)*.07)
let Ld=clamp(4.2+u*.27,5,19),h=(al+Ld)/RLD,h0=Math.floor(h),A=at(li+h0),B=at(li+h0+1),t=h-h0,m=min(A.m,B.m)+.35,lx=c.lo,nx=A.nx+(B.nx-A.nx)*t,nz=A.nz+(B.nz-A.nz)*t,ao=A.o+(B.o-A.o)*t;lx=clamp(ao+lx,-m,m)-ao;let xt=L.closed?0:max(0,(li+h-(n-1))*RLD),X=A.x+(B.x-A.x)*t+nx*lx,Z=A.z+(B.z-A.z)*t+nz*lx;if(xt){let e=L[n-2],g=L[n-1];X=g.x+(g.x-e.x)/e.d*xt;Z=g.z+(g.z-e.z)/e.d*xt}let e=diff(atan2(c.x-X,c.z-Z)-c.a)
if(c.back>0){c.back-=dt;carStep(c,{th:-.8,st:-Math.sign(e||1),ai:1},dt);return}if(abs(e)>.9)v=min(v,7)
if(c.hold)v=min(v,2.5);let D=v-u,th=D>0?clamp(.22+D*.6,0,1):D<-.35?-clamp(-D*.5,.08,1):0,K=2*sin(clamp(e,-1.5,1.5))/max(4,hypot(X-c.x,Z-c.z))
carStep(c,{th,sa:Math.atan(s.wb*K*(1+u*u*.00022)),ai:1,boost:1.12*(1+clamp(gap/300,-.16,.34))},dt)}
function nfRivals(dt){if(!NR)return;for(let c of RIV){if(NR.t<0){c.li=undefined;carStep(c,{th:0,st:0,hb:1,ai:1},dt);continue}
if(c.done){let L=NR.P.closed;if(L){let k=c.skl;c.skl=.6;raceDrive(c,dt);c.skl=k}else carStep(c,{th:c.u>4?-.5:0,st:0,hb:c.u<4,ai:1},dt);continue}raceDrive(c,dt)}}
// miejsca startowe leżą na samej trasie, także gdy droga za linią skręca
function gridSlot(P,n){let w=2.4,b=5+(n>>1)*8,s=P.closed?P.len-b:max(1,23-b),i=0;while(i<P.length-1&&P[i+1].s<=s)i++;let p=P[i],q=P[(i+1)%P.length],l=p.L||1,t=clamp((s-p.s)/l,0,1),x=(q.x-p.x)/l,z=(q.z-p.z)/l,o=(n%2?1:-1)*min(w,min(p.w,q.w)-1.15);return [p.x+(q.x-p.x)*t-z*o,p.z+(q.z-p.z)*t+x*o,atan2(-x,-z)]}
function sqOut(x,z){let I=GEO.tcI??=tcIdx({rr:RR.filter(r=>!r.vd)});for(let k=0;k<4;k++){let n=I(x,z);if(!n||n[0]>.3)break;let d=n[0]+n[3].w,s=d<1&&n[2]<0?-1:1;x+=n[1]*(s*(n[3].w+.45)-d);z+=n[2]*(s*(n[3].w+.45)-d)}return [x,z]}
