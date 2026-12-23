// ===== KRÓL WZGÓRZA =====
const HILL=[[0,0],[0,0],[0,0],[-6,2],[-8,0]],HR_=16,CAPT=60,TNAME=['Niebiescy','Czerwoni'],TCOL=['#7fb4ff','#e8705a']
let K=null,NAV=null,KO=null,BR=null,KS={level:3,team:0,size:5,diff:1,pts:180,period:0}
try{Object.assign(KS,JSON.parse(localStorage.getItem('zs-koth')||'{}'))}catch{}
const saveKoth=()=>{try{localStorage.setItem('zs-koth',JSON.stringify(KS))}catch{}}
const BOTN=['Wilk','Grom','Kosa','Bizon','Szarża','Orlik','Tur','Sokół','Rdza','Młot','Żubr','Piorun','Lis','Kuna','Jastrząb','Dzik']
const koth=()=>pvp&&!!K,hill=()=>HILL[level],inHill=o=>hypot(o.x-hill()[0],o.z-hill()[1])<HR_
const ucol=o=>pvp&&NET.teams?TCOL[o.team||0]:foe(me,o)?hot:'#7fb4ff'
function kothInit(){K={o:-1,c:-1,p:0,s:[0,0],x:0};BR=null;NAV=null;let [hx,hz]=hill();goalObj.visible=false;KO={g:group(scene)};let y=height(hx,hz);mesh(KO.g,cyl,0x42413a,hx,y+5,hz,.09,10,.09)
let mt=new T.MeshStandardMaterial({color:0xd8d6cc,roughness:.8,side:T.DoubleSide}),fg=new T.PlaneGeometry(3.6,2.1,14,4);KO.f=new T.Mesh(fg,mt);KO.f.position.set(hx+1.85,y+8.8,hz);KO.f.castShadow=true;KO.f.userData.own=1;KO.g.add(KO.f)
let P=[],I=[],n=128;for(let i=0;i<=n;i++){let a=i/n*2*PI;for(let r of [HR_-.22,HR_+.22]){let x=hx+r*sin(a),z=hz+r*cos(a);P.push(x,height(x,z)+.09,z)}if(i<n){let k=i*2;I.push(k,k+1,k+2,k+2,k+1,k+3)}}let g=new T.BufferGeometry;g.setIndex(I);g.setAttribute('position',new T.Float32BufferAttribute(P,3));KO.r=new T.Mesh(g,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));KO.r.userData.own=1;KO.r.frustumCulled=false;KO.g.add(KO.r)
if(NET.host){navBuild();BR=[0,1].map(t=>({t,plan:'attack',next:.5+t*.5,seen:new Map,ord:null,go:0}))}}
function kothFlag(){if(!KO)return;let p=KO.f.geometry.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i)+1.8;p.setZ(i,sin(x*1.9-age*5.5)*.16*x*.5)}p.needsUpdate=true;let c=K.x?0xd9ae49:K.p>0?[0x3f86ff,0xe0402c][K.c]:K.o>=0?[0x3f86ff,0xe0402c][K.o]:0xd8d6cc,k=period===2?.35:period?.8:1.5;KO.f.material.color.set(K.o>=0?[0x2f6fe0,0xc4301e][K.o]:0xd8d6cc);KO.r.material.color.set(c).multiplyScalar(k)}
function kothTick(dt){ // tylko host
if(!K||NET.over)return;let n=[0,0];for(let o of [me,...bots])if(o.hp>0&&!o.wait&&inHill(o))n[o.team]++
if((K.rt=(K.rt||0)+dt)>1){K.rt=0;for(let p of NET.players.values())if(p.hp>0&&p.hp<700&&age-(p.hitAt||0)>8){p.hp=min(700,p.hp+30);let q={t:'hp',id:p.id,hp:p.hp,rep:1};NET.cast(q);NET.apply(q)}}
K.n=n;K.x=n[0]&&n[1]?1:0;let t=n[0]&&!n[1]?0:n[1]&&!n[0]?1:-1
if(t>=0){if(K.o===t)K.p=max(0,K.p-dt*3);else if(K.c===t||K.p<=0){K.c=t;K.p+=dt;if(K.p>=CAPT){K.o=t;K.p=0;NET.kothSay(t,'cap')}}else K.p=max(0,K.p-dt*3)}else if(!K.x)K.p=max(0,K.p-dt*.5)
if(K.o>=0&&!(t>=0&&t!==K.o)){K.s[K.o]+=dt;if(K.s[K.o]>=NET.cfg.pts)NET.finish()}}
Object.assign(NET,{solo:false,
kothSay(t,k){let q={t:'ks',team:t,k};this.cast(q);this.apply(q)},
teamSay(t,n,k){let q={t:'ts',team:t,n,k};this.cast(q);this.apply(q)},
humans(){return [...this.players.values()].filter(p=>!p.bot)},
fill(){let c=this.cfg;if(c.mode!=='koth')return;for(let t of [0,1]){let l=[...this.players.values()].filter(p=>p.team===t);for(let n=l.length;n<c.size;n++){let id=101;while(this.players.has(id))id++;let used=[...this.players.values()].map(p=>p.nick),nm=BOTN.filter(x=>!used.includes(x));this.players.set(id,{id,nick:nm[Math.random()*nm.length|0]||'Bot '+id,type:ROSTER[Math.random()*ROSTER.length|0],k:0,d:0,hp:0,team:t,bot:1})}}},
unbot(t){let b=[...this.players.values()].filter(p=>p.bot&&p.team===t)[0];if(b){let q={t:'bye',id:b.id,q:1};this.cast(q);this.apply(q)}},
rebot(){if(!pvp||this.over||this.cfg.mode!=='koth')return;let a=new Set(this.players.keys());this.fill();this.cast({t:'pl',a:this.pub()});for(let p of [...this.players.values()])if(!a.has(p.id))this.spawn(p)},
pick(){let c=[0,0],l=this.humans();for(let p of l)if(p.pick>=0){p.team=p.pick;c[p.team]++}for(let p of l)if(!(p.pick>=0)){p.team=c[0]<=c[1]?0:1;c[p.team]++}},
start1(){this.reset();this.host=true;this.solo=true;this.id=1;this.players.set(1,{id:1,nick:this.nick(),type:selected,k:0,d:0,pick:KS.team});this.begin({level:KS.level,period:KS.period,mode:'koth',limit:999,mins:20,size:KS.size,diff:KS.diff,pts:KS.pts})}})
// ---- siatka przejść i zasłon
const NC=4,NN=80,NQ=160;const nx_=x=>clamp((x+160)/NC|0,0,NN-1),nw=i=>i*NC-160+NC/2
function navBuild(){let B=new Uint8Array(NN*NN),C=new Float32Array(NN*NN).fill(1),S=new Uint8Array(NQ*NQ),L=LV[level],hit=(s,x,z,m)=>{let dx=x-s.x,dz=z-s.z,c=s.rot?s.cos:1,n=s.rot?s.sin:0,X=max(0,abs(dx*c+dz*n)-s.w),Z=max(0,abs(-dx*n+dz*c)-s.d);return hypot(X,Z)<m}
for(let j=0;j<NN;j++)for(let i=0;i<NN;i++){let x=nw(i),z=nw(j),k=j*NN+i;if(abs(x)>L.lx-4||abs(z)>L.lz-4){B[k]=1;continue}for(let s of solids){if(abs(s.x-x)>s.w+s.d+6||abs(s.z-z)>s.w+s.d+6)continue;if(hit(s,x,z,2.5)){B[k]=1;break}if(hit(s,x,z,4.6))C[k]=1.7}if(!B[k]&&rdist(x,z)>1)C[k]+=.35}
for(let t of trees)if(!t.fence&&t.h>4&&abs(t.x)<158&&abs(t.z)<158)C[nx_(t.z)*NN+nx_(t.x)]+=.9
for(let s of solids){if((s.h??9)<2.3)continue;let r=s.w+s.d;for(let j=max(0,(s.z-r+160)/2|0);j<=min(NQ-1,(s.z+r+160)/2|0);j++)for(let i=max(0,(s.x-r+160)/2|0);i<=min(NQ-1,(s.x+r+160)/2|0);i++)if(hit(s,i*2-159,j*2-159,.6))S[j*NQ+i]=1}NAV={B,C,S}}
function gLos(ax,az,bx,bz){let L=hypot(bx-ax,bz-az),n=Math.ceil(L/1.6);for(let i=1;i<n;i++){let x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n,X=(x+160)/2|0,Z=(z+160)/2|0;if(X>=0&&Z>=0&&X<NQ&&Z<NQ&&NAV.S[Z*NQ+X])return false}return true}
function gFree(ax,az,bx,bz){let L=hypot(bx-ax,bz-az),n=Math.ceil(L/2);for(let i=1;i<=n;i++)if(NAV.B[nx_(az+(bz-az)*i/n)*NN+nx_(ax+(bx-ax)*i/n)])return false;return true}
function freeCell(x,z,r=20){let i0=nx_(x),j0=nx_(z),b=null,m=1e9;for(let j=-6;j<7;j++)for(let i=-6;i<7;i++){let a=i0+i,c=j0+j;if(a<0||c<0||a>=NN||c>=NN||NAV.B[c*NN+a])continue;let d=hypot(nw(a)-x,nw(c)-z);if(d<m){m=d;b=[nw(a),nw(c)]}}return b||[x,z]}
const pG=new Float32Array(NN*NN),pF=new Int32Array(NN*NN),pD=new Uint8Array(NN*NN)
function route(ax,az,bx,bz,av){ // A* z karą za pola widziane przez wroga
let [sx,sz]=freeCell(ax,az),[tx,tz]=freeCell(bx,bz),s=nx_(sz)*NN+nx_(sx),t=nx_(tz)*NN+nx_(tx),H=[];pG.fill(1e9);pD.fill(0);pG[s]=0;pF[s]=-1;let ti=t%NN,tj=t/NN|0,h=k=>{let a=abs(k%NN-ti),b=abs((k/NN|0)-tj);return max(a,b)+.414*min(a,b)}
let push=(f,k)=>{let i=H.length;H.push([f,k]);while(i){let p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},pop=()=>{let r=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let a=2*i+1,b=a+1,m=i;if(a<H.length&&H[a][0]<H[m][0])m=a;if(b<H.length&&H[b][0]<H[m][0])m=b;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return r[1]}
push(h(s),s);while(H.length){let k=pop();if(k===t)break;if(pD[k])continue;pD[k]=1;let i=k%NN,j=k/NN|0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){if(!a&&!b)continue;let I=i+a,J=j+b,q=J*NN+I;if(I<0||J<0||I>=NN||J>=NN||NAV.B[q]||pD[q]||a&&b&&(NAV.B[j*NN+I]||NAV.B[J*NN+i]))continue
let c=NAV.C[q];if(av)for(let e of av){let d=hypot(nw(I)-e.x,nw(J)-e.z);if(d<e.r)c+=e.k*(1-d/e.r)}let g=pG[k]+c*(a&&b?1.414:1);if(g<pG[q]){pG[q]=g;pF[q]=k;push(g+h(q),q)}}}
if(pG[t]>1e8)return [[tx,tz]];let P=[];for(let k=t;k>=0;k=pF[k])P.push([nw(k%NN),nw(k/NN|0)]);P.reverse();let o=[],i=0;while(i<P.length-1){let j=min(P.length-1,i+9);while(j>i+1&&!gFree(...P[i],...P[j]))j--;o.push(P[j]);i=j}return o.length?o:[[tx,tz]]}
// ---- dowódca drużyny: raz na sekundę wspólny plan
const DIF=[{re:1.15,e0:.050,em:.013,v:.62},{re:.65,e0:.032,em:.0060,v:.8},{re:.32,e0:.020,em:.0028,v:1}]
function findSpot(o,f,cx,cz,r0,r1,n=70){let b=null,m=-1e9;for(let i=0;i<n;i++){let a=Math.random()*6.283,r=r0+(r1-r0)*Math.sqrt(Math.random()),x=cx+r*sin(a),z=cz+r*cos(a);if(NAV.B[nx_(z)*NN+nx_(x)]||abs(x)>LV[level].lx-6||abs(z)>LV[level].lz-6)continue;let s=f(x,z);if(s>m){m=s;b=[x,z]}}return b||freeCell(cx,cz)}
function brain(B,dt){if((B.next-=dt)>0)return;B.next=1
let t=B.t,all=[me,...bots].filter(o=>o.hp>0&&!o.wait),A=all.filter(o=>o.team===t),E=all.filter(o=>o.team!==t),bs=A.filter(o=>o.ai),[hx,hz]=hill(),side=t?-1:1,n=bs.length;for(let [e,s] of B.seen)if(!(e.hp>0)||age-s.t>9)B.seen.delete(e)
let known=[...B.seen].map(([e,s])=>({e,...s})),mine=K.o===t,en=1-t,crit=K.c===en&&K.p>28||K.o===en&&NET.cfg.pts-K.s[en]<45,ord=B.ord&&B.ord.e>age?B.ord:null
let near=A.filter(o=>hypot(o.x-hx,o.z-hz)<62).length,old=B.plan,plan=mine?'defend':'attack';if(!mine&&!crit&&A.length<E.length*.62&&K.c!==t)plan='regroup';if(crit)plan='allin';if(ord)plan=ord.k==='attack'?'allin':ord.k==='defend'?'defend':'follow'
if(plan!==old||!B.roles){B.plan=plan;B.go=0;B.since=age;if(plan!==old&&n&&!ord){let sp=bs[Math.random()*n|0];NET.teamSay(t,sp.nick,plan)}B.roles=1;for(let o of bs)o.ai.role=null}
// wspólny cel
B.focus=null;let fs=-1e9;for(let k of known){if(age-k.t>3)continue;let ob=bs.filter(o=>o.ai.vis?.has(k.e)).length;if(!ob)continue;let s=(1-k.e.hp/1000)*2.2+ob*.55+(inHill(k.e)?.9:0)-hypot(k.x-hx,k.z-hz)/90+(B.lastF===k.e?.5:0);if(s>fs){fs=s;B.focus=k.e}}B.lastF=B.focus
let th=known.length?[known.reduce((s,k)=>s+k.x,0)/known.length,known.reduce((s,k)=>s+k.z,0)/known.length]:[hx,hz-side*70];B.th=th
// role
let need=plan==='attack'?{over:n>=4?max(1,n*.25|0):0,fl:n>=3?1:0,fr:n>=5?1:0}:plan==='defend'?{point:max(1,Math.round(n*.4)),over:n>=4?1:0}:{};let cnt={};for(let o of bs){let r=o.ai.role;if(r)cnt[r]=(cnt[r]||0)+1}
let sl=[...bs].sort((a,b)=>ph(a)[1]/ph(a)[0]-ph(b)[1]/ph(b)[0]) // ciężkie osłaniają, szybkie flankują
for(let o of sl){let a=o.ai;if(a.role)continue;let r=plan==='attack'?'push':plan==='defend'?'ring':plan==='allin'?'push':plan;if(plan==='attack'||plan==='defend')for(let k of plan==='attack'?['over','push','fl','fr']:['over','point'])if(need[k]&&(cnt[k]||0)<need[k]&&(k!=='push')){if((k==='fl'||k==='fr')&&sl.indexOf(o)<n-2)continue;r=k;break}
a.role=r;a.goal=null;cnt[r]=(cnt[r]||0)+1}
for(let o of bs){let a=o.ai,hurt=o.hp<300&&plan!=='allin'&&A.length>2&&!inHill(o);if(a.role==='back'&&(o.hp>560||A.length<3||plan==='allin')){a.role='push';a.goal=null}if(hurt&&a.role!=='back'){a.role='back';a.goal=null;NET.teamSay(t,o.nick,'back')}
if(a.goal&&!(a.till<age))continue;a.till=age+R(9,15);let c=(x,z)=>known.reduce((s,k)=>s+(gLos(x,z,k.x,k.z)?1:0),0),spread=(x,z)=>bs.reduce((s,q)=>q!==o&&q.ai.goal&&hypot(q.ai.goal[0]-x,q.ai.goal[1]-z)<11?s-2.5:s,0)
if(a.role==='over')a.goal=findSpot(o,(x,z)=>(gLos(x,z,hx,hz)?4:0)+(gLos(x,z,...th)?1:0)-abs(hypot(x-hx,z-hz)-58)/16+(z-hz)*side/40+spread(x,z)-NAV.C[nx_(z)*NN+nx_(x)]*.2,hx,hz,34,88)
else if(a.role==='push'){let hold=plan==='attack'&&!B.go;a.goal=hold?findSpot(o,(x,z)=>-c(x,z)*1.6+(gLos(x,z,hx,hz)?-.8:.6)-abs(hypot(x-hx,z-hz)-40)/10+(z-hz)*side/16+spread(x,z),hx,hz+side*30,0,38):findSpot(o,(x,z)=>-c(x,z)*1.1+spread(x,z)+(gLos(x,z,...th)?.4:0),hx,hz,1,HR_-3);a.hold=hold;if(hold)a.till=age+30}
else if(a.role==='fl'||a.role==='fr'){let s=a.role==='fl'?-1:1;if(!a.st){a.st=1;a.goal=freeCell(clamp(hx+s*66,-LV[level].lx+14,LV[level].lx-14),hz+side*8);a.till=age+40}else if(a.st===1){a.st=2;a.goal=findSpot(o,(x,z)=>(gLos(x,z,hx,hz)?3:0)-c(x,z)*.5+spread(x,z)-abs(hypot(x-hx,z-hz)-34)/14,hx+s*34,hz-side*20,0,26);a.till=age+22}else{a.goal=findSpot(o,(x,z)=>-c(x,z)+spread(x,z),hx,hz,1,HR_-3)}}
else if(a.role==='point')a.goal=findSpot(o,(x,z)=>-c(x,z)*1.3+spread(x,z)+Math.random()*.5,hx,hz,1,HR_-3)
else if(a.role==='ring')a.goal=findSpot(o,(x,z)=>(gLos(x,z,hx,hz)?1.6:0)+(gLos(x,z,...th)?1:0)-c(x,z)*.35+spread(x,z)-((x-hx)*(hx-th[0])+(z-hz)*(hz-th[1]))/1600,hx,hz,14,40)
else if(a.role==='regroup')a.goal=findSpot(o,(x,z)=>-c(x,z)*2+spread(x,z)*.6-hypot(x-hx,z-hz-side*68)/14,hx,hz+side*66,0,30)
else if(a.role==='follow'){let L=ord&&all.find(q=>q.id===ord.by);a.goal=L?findSpot(o,(x,z)=>spread(x,z)-abs(hypot(x-L.x,z-L.z)-13)/5-((x-L.x)*-sin(L.a)+(z-L.z)*-cos(L.a))/20,L.x,L.z,8,22,40):[hx,hz];a.till=age+3.5}
else if(a.role==='back')a.goal=findSpot(o,(x,z)=>-c(x,z)*3-hypot(x-o.x,z-o.z)/22+(z-hz)*side/30+(gLos(x,z,hx,hz)?.4:0),(o.x+hx)/2,o.z+side*22,0,46),a.till=age+25
a.path=null}
// szturm rusza dopiero, gdy grupa jest zebrana
if(plan==='attack'&&!B.go){let p=bs.filter(o=>o.ai.role==='push'),r=p.filter(o=>o.ai.goal&&hypot(o.ai.goal[0]-o.x,o.ai.goal[1]-o.z)<11).length;if(!p.length||r>=Math.ceil(p.length*.65)||age-B.since>26){B.go=1;for(let o of p){o.ai.goal=null;o.ai.till=0}if(p.length)NET.teamSay(t,p[0].nick,'go')}}}
// ---- załoga jednego czołgu
function aiStep(o,dt){let a=o.ai,D=DIF[NET.cfg.diff??1],B=BR[o.team],n=age;a.vis||=new Set
if(n>(a.lookT||0)){a.lookT=n+.22+Math.random()*.08;let E=[me,...bots].filter(e=>e.hp>0&&!e.wait&&e.team!==o.team);a.vis.clear();for(let e of E){let d=dist(o,e);if(d<175&&(d<26||gLos(o.x,o.z,e.x,e.z))&&visible(o,e)){a.vis.add(e);B.seen.set(e,{x:e.x,z:e.z,t:n});e.spotT=n+2.5}}
let best=null,bs=-1e9;for(let e of a.vis){let d=dist(o,e),s=(B.focus===e?1.1:0)-d/70+(1-e.hp/1000)*.9+(e.tgt===o?.5:0)+(o.tgt===e?.6:0)-abs(diff(bearing(o,e)-o.u))*.45;if(s>bs){bs=s;best=e}}
if(best!==a.t){a.t=best;if(best&&!(a.mem===best&&n-a.memT<4))a.t0=n;if(best){a.mem=best}}if(best){a.memT=n;o.tgt=best}}
let e=a.t&&a.t.hp>0?a.t:null,gx,gz
// wieża
let last=!e&&B.seen.size?[...B.seen].sort((p,q)=>hypot(p[1].x-o.x,p[1].z-o.z)-hypot(q[1].x-o.x,q[1].z-o.z))[0]?.[1]:null,aimA=e?bearing(o,e):last?bearing(o,last):a.mv?o.a:atan2(o.x-B.th?.[0]||0,o.z-B.th?.[1]||0)
let er=e?D.e0*Math.exp(-(n-a.t0)/1.1)+D.em*(1+abs(o.velocity||0)*.13):0;if(n>(a.erT||0)){a.erT=n+.35;a.ex=R(-1,1);a.ey=R(-1,1)}
o.u+=clamp(diff(aimA+(a.ex||0)*er*.7-o.u),-dt*1.12*D.v,dt*1.12*D.v);if(e){let c=center(e),m=center(o);o.p=clamp(atan2(c.y-m.y-.35,hypot(c.x-m.x,c.z-m.z))+(a.ey||0)*er*.35,-.2,.35)}
if(e&&!o.cd&&n-a.t0>D.re&&!(K?.co&&n<10)&&abs(diff(aimA-o.u))<.012+er&&!(DEV.hold&&!pvp)){let d=dist(o,e),bl=[me,...bots].some(q=>{if(q===o||q===e||!(q.hp>0)||q.team!==o.team)return false;let dq=dist(o,q);return dq<d&&abs(sin(diff(bearing(o,q)-o.u)))*dq<2.6&&cos(diff(bearing(o,q)-o.u))>0});if(!bl){o.am=d<70&&Math.random()<.25?1:0;shoot(o)}else a.jog=n+1.2}
// ruch: przeładowanie za zasłoną, potem wychylenie
let R_=o.cd,inRole=a.role==='push'||a.role==='allin';if(e&&R_>1.8&&!a.hide&&!(inRole&&!inHill(o)&&!a.hold)&&n>(a.hideT||0)){a.hideT=n+2.5;let ks=[...a.vis],b=null,m=1e9;for(let r=6;r<=18&&!b;r+=4)for(let i=0;i<12;i++){let q=i*PI/6+r,x=o.x+r*sin(q),z=o.z+r*cos(q);if(NAV.B[nx_(z)*NN+nx_(x)]||!gFree(o.x,o.z,x,z)||(a.role==='point'||inRole)&&hypot(x-hill()[0],z-hill()[1])>HR_-1)continue;if(ks.some(k=>gLos(x,z,k.x,k.z)))continue;let c=abs(sin(diff(atan2(o.x-x,o.z-z)-o.a)))*6+r;if(c<m){m=c;b=[x,z]}}if(b){a.hide=b;a.peek=[o.x,o.z]}}
if(a.hide){let to=R_>1.1?a.hide:a.peek;[gx,gz]=to;if(R_<=1.1&&hypot(gx-o.x,gz-o.z)<2.4||n>a.hideT+9){a.hide=null}}
else if(a.goal){let d=hypot(a.goal[0]-o.x,a.goal[1]-o.z);if(d>3.6){if(!a.path||n>(a.pathT||0)){a.pathT=n+3+Math.random()*2;a.path=route(o.x,o.z,...a.goal,a.role==='fl'||a.role==='fr'||a.role==='back'?[...B.seen.values()].map(s=>({x:s.x,z:s.z,r:46,k:3})):null)}
while(a.path.length>1&&hypot(a.path[0][0]-o.x,a.path[0][1]-o.z)<5)a.path.shift();[gx,gz]=a.path[0]}}
let vm=min(13,ph(o)[2]/3.6*.62),v=0,want=null;a.mv=false
if(gx!==undefined){let d=hypot(gx-o.x,gz-o.z),h=atan2(o.x-gx,o.z-gz),df=diff(h-o.a),rev=(a.hide||e)&&abs(df)>1.75&&d<26;if(rev)df=diff(h+PI-o.a);want=o.a+df;a.mv=d>1.6;v=a.mv?vm*(rev?-.5:1)*clamp(1.15-abs(df)*1.1,0,1)*clamp(d/7,.3,1):0;if(e&&!a.hide&&!inRole&&R_<.6&&d<40&&!(a.role==='fl'&&a.st<2))v*=.25;if(e&&inRole&&R_<.4)v*=.45
let f=dir(o.a+(v<0?PI:0));for(let q of [me,...bots]){if(q===o||q.wait)continue;let dx=q.x-o.x,dz=q.z-o.z,k=dx*f.x+dz*f.z,s=dx*cos(o.a)-dz*sin(o.a);if(k>0&&k<10&&abs(s)<3.4){want+=(s>0?1:-1)*.7*(v<0?-1:1);v*=(q.hp>0&&q.id<o.id||k<7)?.35:.75;break}}}
else{let th=e||last;if(th){let b=bearing(o,th);want=b+.42*((o.id%2)*2-1)}if(a.jog>n)v=3}
if(a.rev>0){a.rev-=dt;v=-5;want=o.a+a.rs*.6}
if(want!==null){let r=max(.35,.86-abs(o.sp||0)*.021)*clamp(ph(o)[1]/ph(o)[0]/24,.7,1.12);o.a+=clamp(diff(want-o.a),-dt*r,dt*r)}
let ac=clamp(ph(o)[1]/ph(o)[0]*.11,1.6,3.4);o.sp=(o.sp||0)+clamp(v-(o.sp||0),-dt*6,dt*ac)
if(abs(o.sp)>.05){if(!move(o,o.sp,dt)){a.stk=(a.stk||0)+dt;o.sp*=.6}else a.stk=max(0,(a.stk||0)-dt*.5);if(a.stk>.9){a.stk=0;a.rev=1.3;a.rs=Math.random()<.5?1:-1;a.path=null;a.hide=null}}
pose(o)}
function kothStep(dt){if(!K)return;kothFlag();if(NET.host&&!NET.over){kothTick(dt);for(let b of BR)brain(b,dt)}}
const ORD={KeyZ:'attack',KeyX:'defend',KeyV:'follow'}
function kothKey(e){let k=ORD[e.code];if(!k||!koth())return false;NET.send({t:'ord',k});return true}
const TSAY={attack:'Zbieramy się przed atakiem',defend:'Bronimy flagi',regroup:'Czekamy na resztę drużyny',allin:'Wszyscy na flagę!',follow:'Jedziemy za tobą',back:'Mocno oberwałem, wycofuję się',go:'Szturm! Ruszamy razem',oattack:'Wszyscy na flagę!',odefend:'Bronić flagi!',ofollow:'Za mną!'}
function kothHud(x){let [hx,hz]=hill(),r=NET.rank(),s=K.s,pt=NET.cfg.pts,mt=me.team||0;rect(x-210,16,420,64,bg);let t=max(0,NET.left|0);label((t/60|0)+':'+String(t%60).padStart(2,'0'),x,36,13,dim)
for(let i of [0,1]){let q=i?1:-1;label(RAW+Math.floor(s[i]),x+q*178,45,24,TCOL[i]);rect(i?x+40:x-150,33,110,7,'#48555b');let w=110*min(1,s[i]/pt);rect(i?x+40:x-40-w,33,w,7,TCOL[i]);label(TNAME[i],x+q*95,57,12,i===mt?white:dim)}
c.lineWidth=5;c.strokeStyle='#48555b';c.beginPath();c.arc(x,58,0,0,0);c.stroke();let st=K.x?'Walka o flagę':K.p>0?tr(TNAME[K.c])+': '+tr('przejmowanie')+' '+Math.floor(K.p)+' / 60 s':K.o>=0?tr('Flaga')+': '+tr(TNAME[K.o]):'Flaga niczyja';label(K.p>0&&!K.x||K.o>=0&&!K.x?RAW+st:st,x,72,12,K.x?gold:K.p>0?TCOL[K.c]:K.o>=0?TCOL[K.o]:white);c.lineWidth=2
if(K.p>0)rect(x-210,80,420*K.p/CAPT,4,K.x?gold:TCOL[K.c])
let g=screen(V(hx,height(hx,hz)+12,hz));if(g.ok){let col=K.o>=0?TCOL[K.o]:white,gx=clamp(g.x,40,W-40),gy=clamp(g.y,100,H-60);label('⚑',gx,gy,24,col);label(RAW+Math.round(hypot(me.x-hx,me.z-hz))+' m',gx,gy+18,13,white)}
if(age<16)label('Rozkazy dla botów: Z atak, X obrona, V za mną',x,H-26,14,white);return r}
function kothMap(f){let [x,z]=hill();c.fillStyle=(K.o>=0?TCOL[K.o]:'#ecebe4')+'44';c.beginPath();c.arc(x*f,z*f,HR_*f,0,7);c.fill();c.lineWidth=2;c.strokeStyle=K.o>=0?TCOL[K.o]:'#ecebe4';c.stroke();label('⚑',x*f,z*f+4,14,white)}
// ---- menu
function kothUi(){$('kmap').value=KS.level;for(let b of $('kteam').children)b.classList.toggle('active',+b.value===KS.team);$('ksize').value=KS.size;$('kdiff').value=KS.diff;$('kpts').value=KS.pts;for(let b of $('ktime').children)b.classList.toggle('active',+b.value===KS.period)}
$('kothb').onclick=()=>{kothUi();$('kothm').hidden=false;if(level!==KS.level){loadLevel(KS.level)}$('kothm').hidden=false};$('kback').onclick=()=>{$('kothm').hidden=true}
$('kgo').onclick=()=>{$('kothm').hidden=true;NET.start1()}
for(let [i,k] of [['kmap','level'],['ksize','size'],['kdiff','diff'],['kpts','pts']])$(i).onchange=e=>{KS[k]=+e.target.value;saveKoth();if(k==='level')loadLevel(KS.level);e.target.blur()}
$('kteam').onclick=e=>{if(e.target.value!==undefined&&e.target.tagName==='BUTTON'){KS.team=+e.target.value;saveKoth();kothUi()}};$('ktime').onclick=e=>{if(e.target.tagName==='BUTTON'){KS.period=period=+e.target.value;saveKoth();loadLevel(level);kothUi()}}
function modeUi(){let m=$('cmode').value;for(let e of document.querySelectorAll('#mpcfg [data-m]'))e.hidden=!e.dataset.m.split(' ').includes(m);$('ccopsl').hidden=m!=='ride'||$('mpcfg').hidden}
$('cmode').onchange=modeUi;$('mpteam').onchange=e=>{NET.send({t:'team',v:+e.target.value});e.target.blur()}
