// ===== JAZDA SWOBODNA: fizyka, policja, dźwięk, HUD =====
let ride=false,RC=null,RT_={type:0,color:0,cops:true},RCARS=new Map,COPS=[],TRAF=[],HELI=null,rideSpot=null,heliSpot=null,rideCam=0,rideShow=0,RP={heat:0,on:false,lost:0,bust:0,t:0,next:0},RY={y:0,p:0,ly:0,lp:0,idle:9,a:0,d:6,f:60},rideNet=0,rideAt=0,dField=null,dAt=0,skids=null,skidI=0,rideEnd=0
try{Object.assign(RT_,JSON.parse(localStorage.getItem('zs-ride')||'{}'))}catch{}
const saveRide=()=>{try{localStorage.setItem('zs-ride',JSON.stringify(RT_))}catch{}}
const G9=9.81
function carStep(c,k,dt){ // k: gaz -1..1, st kąt 0..1, hb ręczny
let s=c.s,lf=s.wb*.5,lr=s.wb*.5,m=s.m,I=m*lf*lr*1.08,sf=rideSurf(c.x,c.z),mu=s.mu*(sf?1:.52),n=Math.ceil(dt*150),h=dt/n,x0=c.u,l0=c.v
let va=abs(c.u),mx=min(.58,Math.atan(s.wb*mu*G9*1.02/max(va*va,1))+.055),esc=(c.tc!==false||k.ai)&&!k.hb,want=k.sa!==undefined?clamp(k.sa,-mx,mx):clamp(k.st,-1,1)*mx,rate=(abs(want)<abs(c.st)?5.5:3.6)*(k.ai?1.6:1)
let fwd=k.th,rev=c.rev;if(va<1.2){if(fwd<0)rev=true;if(fwd>0)rev=false}c.rev=rev
let gas=rev?max(0,-fwd):max(0,fwd),brk=rev?max(0,fwd):max(0,-fwd);c.gas=gas;c.brk=brk
let ty=dir(c.a),slope=(height(c.x-ty.x*-1.5,c.z-ty.z*-1.5)-height(c.x-ty.x*1.5,c.z-ty.z*1.5))/3
// skrzynia
let gr=s.gears,G=gr[c.gear-1],rps=va/s.rr*60/(2*PI);c.shiftT=max(0,c.shiftT-dt)
if(!c.shiftT){if(rps*G>s.red*.985&&c.gear<gr.length){c.gear++;c.shiftT=s.shift;c.shifted=1}else if(c.gear>1&&rps*gr[c.gear-2]<s.red*(gas>.6?.80:.48)){c.gear--;c.shiftT=s.shift*.8}}
let target=max(900,rps*gr[c.gear-1]+(gas*(va<4?2600:0)));c.rpm+=(min(s.red,target)-c.rpm)*(1-Math.exp(-dt*14))
for(let i=0;i<n;i++){c.st+=clamp(want-c.st,-rate*h,rate*h)
let u=c.u,av=abs(u),down=s.cl*.6*u*u,N=m*G9+down,tr=clamp(c.ax*.42*m/s.wb,-N*.28,N*.28),Nf=N*.5-tr,Nr=N*.5+tr
let P=s.P*.86*(k.boost||1),F=gas&&!c.shiftT?min(P/max(av,3),s.Tm*gr[c.gear-1]/s.rr*(k.boost||1))*gas:0;if(av>(rev?13:s.vmax))F=0
let lim=mu*Nr*(esc?Math.sqrt(max(.03,.93-min(1,abs(c.yr||0)/(mu*Nr)*1.12)**2)):1);c.ws=0;if(F>lim){c.ws=min(14,(F-lim)/m*1.4)*(esc?.12:1);F=lim}
let sg=Math.sign(u),Bf=0,Br=0;if(brk){Bf=mu*Nf*.93*brk;Br=mu*Nr*.72*brk}if(k.hb){Br=mu*Nr*.92}c.lock=!!k.hb&&av>2
let Fx=(rev?-F:F),drag=s.k*u*av+m*G9*.012*sg*min(1,av)+(sf?0:m*.9*sg*min(1,av/2))
let stop=Bf+Br;if(stop&&av<.4&&!F){c.u*=.5;c.v*=.5;c.w*=.5}
let ff=av>2.5?1:av/2.5,bf=atan2(c.v+lf*c.w,max(av,2))-c.st*(sg||1),br=atan2(c.v-lr*c.w,max(av,2)),cr=(N2,fx)=>Math.sqrt(max(.04,1-(fx/(mu*N2))**2))
let Yf=-mu*Nf*sin(1.38*Math.atan(9.5*bf))*cr(Nf,min(Bf,mu*Nf*.95)*.75),Yr=-mu*1.12*Nr*sin(1.38*Math.atan(11*br))*cr(Nr,min(mu*Nr*.99,abs(F)+(k.hb?Br:Br*.7)))
c.yr=Yr;let ax=(Fx-(Bf+Br)*sg*min(1,av/.6)-drag-Yf*sin(c.st))/m-G9*slope,ay=(Yf*cos(c.st)+Yr)/m
c.u+=(ax+c.w*c.v)*h;c.v+=(ay-c.w*c.u)*h;c.w+=(lf*Yf*cos(c.st)-lr*Yr)/I*h
if(ff<1){let q=1-Math.exp(-h*22*(1-ff));c.w+=(c.u*Math.tan(c.st)/s.wb-c.w)*q;c.v-=c.v*q}
if(esc&&av>3){let r=clamp(c.u*Math.tan(c.st)/s.wb,-mu*G9*.98/av,mu*G9*.98/av),q=1-Math.exp(-h*5);c.w+=(r-c.w)*q;let mv=.09*av+.4;if(abs(c.v)>mv)c.v-=(c.v-Math.sign(c.v)*mv)*q}
c.w*=1-h*.35;c.slip=max(abs(br),abs(bf)*.6)*(av>4?1:0);c.ax+=(ax-c.ax)*h*9;c.ay+=(-ay-c.ay)*h*9
c.a+=c.w*h;let sa=sin(c.a),ca=cos(c.a);c.x+=(-sa*c.u-ca*c.v)*h;c.z+=(-ca*c.u+sa*c.v)*h}
c.x=clamp(c.x,-955,955);c.z=clamp(c.z,-955,955)}
const carBox=c=>({x:c.x,z:c.z,w:c.fit.w,d:c.fit.l,cos:cos(c.a),sin:-sin(c.a)})
function carHit(c,nx,nz,p,o,share,mu2=.35){ // impuls w punkcie styku; o = drugi samochód albo null
c.x+=nx*p*share;c.z+=nz*p*share;if(o&&!o.net){o.x-=nx*p*(1-share);o.z-=nz*p*(1-share)}
let W=q=>{let s=sin(q.a),k=cos(q.a);return [-s*q.u-k*q.v,-k*q.u+s*q.v]},A=carBox(c),best=1e9,rx=0,rz=0,nn=0;for(let i of [-1,1])for(let j of [-1,1]){let X=A.cos*A.w*i-A.sin*A.d*j,Z=A.sin*A.w*i+A.cos*A.d*j,d=X*nx+Z*nz;if(d<best-.25){best=d;rx=X;rz=Z;nn=1}else if(d<best+.25){rx+=X;rz+=Z;nn++}}rx/=nn;rz/=nn
if(o&&nn>1){let t=clamp((o.x-c.x-rx)*-nz+(o.z-c.z-rz)*nx,-A.w,A.w);rx+=-nz*t;rz+=nx*t}
let [vx,vz]=W(c),[ox,oz]=o?W(o):[0,0],m=c.s.m,I=m*c.s.wb**2*.27,qx=o?c.x+rx-o.x:0,qz=o?c.z+rz-o.z:0,m2=o?o.s.m:1e9,I2=o?m2*o.s.wb**2*.27:1e9
let wx=vx+c.w*rz-(ox+(o?o.w*qz:0)),wz=vz-c.w*rx-(oz-(o?o.w*qx:0)),vn=wx*nx+wz*nz;if(vn>=0)return 0
let q=rz*nx-rx*nz,q2=qz*nx-qx*nz,j=-(1.18)*vn/(1/m+q*q/I+(o?1/m2+q2*q2/I2:0)),tx=-nz,tz=nx,vt=wx*tx+wz*tz,jt=clamp(-vt*m*.4,-mu2*j,mu2*j),Jx=nx*j+tx*jt,Jz=nz*j+tz*jt
let put=(b,x,z,rX,rZ,mm,II,X0,Z0)=>{X0+=x/mm;Z0+=z/mm;b.w=clamp(b.w+(rZ*x-rX*z)/II,-5,5);let s=sin(b.a),k=cos(b.a);b.u=-s*X0-k*Z0;b.v=-k*X0+s*Z0}
put(c,Jx,Jz,rx,rz,m,I,vx,vz);if(o&&!o.net)put(o,-Jx,-Jz,qx,qz,m2,I2,ox,oz)
let imp=-vn;if(imp>1.5)crash(c.x+rx,c.z+rz,imp,c,o);return imp}
function crash(x,z,v,c,o){let y=rideY(x,z)+.5,n=min(22,v*1.6)|0;if(hypot(x-camera.position.x,z-camera.position.z)>160)return
for(let i=0;i<n;i++)emit(2,V(x,y,z),V(R(-1,1),R(.4,2.4),R(-1,1)).multiplyScalar(1.6+v*.12),{s0:.014,l:.10,life:R(.25,.7),c:0xffb35a,up:-.2,dr:.6});if(v>5)for(let i=0;i<4;i++)emit(0,V(x,y,z),V(R(-1,1),.8,R(-1,1)),{s0:.4,s1:1.8,life:1.1,c:0x8d8a84,a:.3,dr:1})
rideSfx('hit',min(1,v/16),x,z);if(c===RC||o===RC)shake=max(shake,min(.30,v*.013))}
function carCollide(c,all){let R0=hypot(c.fit.w,c.fit.l)
for(let pass=0;pass<2;pass++){let near=new Set;for(let i of [-1,1])for(let j of [-1,1])for(let b of rideSolids(c.x+i*R0,c.z+j*R0))near.add(b)
for(let b of near){if(b.tree?.f)continue;let r=b.r??=hypot(b.w,b.d);if(abs(b.x-c.x)>r+R0||abs(b.z-c.z)>r+R0)continue;let q=mtv(carBox(c),b);if(!q)continue
if(b.tree&&b.tree.h<7&&hypot(c.u,c.v)>9){let t=b.tree;t.f=.02;t.v=1.4;t.fa=atan2(t.x-c.x,t.z-c.z);t.top=1.5;falling.push(t);c.u*=.72;crash(t.x,t.z,6,c);continue}
let v=carHit(c,q.nx,q.nz,q.p*1.002,null,1,b.low&&!b.tree?.12:.35);if(v>3&&c===RC&&RP.on)RP.heat=min(5,RP.heat+.02)}}
for(let o of all){if(o===c||c.i>o.i&&!o.net)continue;if(hypot(o.x-c.x,o.z-c.z)>6)continue;let q=mtv(carBox(c),carBox(o));if(!q)continue;let v=carHit(c,q.nx,q.nz,q.p*1.002,o,o.net?1:.5)
if(v>2.5){if(o.cop||c.cop){let me_=c.cop?o:c;if(!me_.traffic&&!me_.cop){if(!RP.on)chaseOn();else if(performance.now()>(RP.hitT||0)){RP.heat=min(5,RP.heat+min(.3,v*.03));RP.hitT=performance.now()+800}}}
for(let t of [c,o])if(t.traffic)t.hurt=3}}}
// ---- AI kierowców
function aiDrive(c,tx,tz,vt,dt,boost=1){let want=atan2(c.x-tx,c.z-tz),e=diff(want-c.a),u=c.u
c.stuck=(u<1.2&&vt>3&&!(c.back>0)?(c.stuck||0)+dt:max(0,(c.stuck||0)-dt*2));if(c.stuck>1.1){c.stuck=0;c.back=1.3}
if(c.back>0){c.back-=dt;carStep(c,{th:-.8,st:-Math.sign(e||1),ai:1},dt);return}
let slow=abs(e)>.9?min(vt,7):vt,th=u<slow?clamp((slow-u)*.5,.12,1):u>slow+1.2?-clamp((u-slow)*.22,.1,1):0;carStep(c,{th,sa:Math.atan(2*c.s.wb*sin(clamp(e,-1.5,1.5))/max(4,min(hypot(tx-c.x,tz-c.z),40))),ai:1,boost},dt)}
function nearNode(x,z){let b=0,m=1e9;for(let i=0;i<NODES.length;i++){let n=NODES[i],d=(n.x-x)**2+(n.z-z)**2;if(d<m){m=d;b=i}}return b}
function flood(src){let D=new Float64Array(NODES.length).fill(1e9),N=new Int16Array(NODES.length).fill(-1),H=[[0,src]];D[src]=0
let up=i=>{while(i){let p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},down=()=>{let i=0;for(;;){let a=2*i+1,b=a+1,m=i;if(a<H.length&&H[a][0]<H[m][0])m=a;if(b<H.length&&H[b][0]<H[m][0])m=b;if(m===i)return;[H[m],H[i]]=[H[i],H[m]];i=m}}
while(H.length){let [d,i]=H[0],l=H.pop();if(H.length){H[0]=l;down()}if(d>D[i])continue;for(let [j,L] of NODES[i].e){let e=d+L;if(e<D[j]){D[j]=e;N[j]=i;H.push([e,j]);up(H.length-1)}}}return {D,N}}
function chain(c,N,look){let i=nearNode(c.x,c.z),f=dir(c.a);if(N[i]>=0){let n=NODES[i],q=NODES[N[i]];if((q.x-n.x)*(c.x-n.x)+(q.z-n.z)*(c.z-n.z)>0)i=N[i]}
let v=99,px=c.x,pz=c.z,d=0,ang=null,tg=null,mu=c.s.mu*G9*.72;for(let s=0;s<34&&i>=0;s++){let n=NODES[i],L=hypot(n.x-px,n.z-pz);if(L>.5){let a=atan2(px-n.x,pz-n.z);if(ang!==null){let da=abs(diff(a-ang));if(da>.02){let r=max(L,13)/da,vc=da>.9?10.5:Math.sqrt(mu*r);v=min(v,Math.sqrt(vc*vc+2*mu*.8*max(0,d-4)))}}ang=a}d+=L;px=n.x;pz=n.z;if(!tg&&d>=look)tg=n;if(d>150)break;i=N[i]}
return {t:tg||{x:px,z:pz},v}}
function traffic(c,dt){ // jedzie swoim pasem, na skrzyżowaniu wybiera drogę
if(c.hurt>0){c.hurt-=dt;carStep(c,{th:abs(c.u)>1?-Math.sign(c.u)*.5:0,st:0,hb:c.u<1,ai:1},dt);return}
let A=NODES[c.n0],B=NODES[c.n1],L=hypot(B.x-A.x,B.z-A.z)||1,t=((c.x-A.x)*(B.x-A.x)+(c.z-A.z)*(B.z-A.z))/L
if(t>L-5||hypot(B.x-c.x,B.z-c.z)<6){let o=B.e.map(e=>e[0]).filter(j=>j!==c.n0);if(B.j&&o.length>1){let f=dir(c.a);o=o.filter(j=>{let q=NODES[j];return (q.x-B.x)*f.x+(q.z-B.z)*f.z>-4})}let j=o.length?o[Math.random()*o.length|0]:c.n0;c.n0=c.n1;c.n1=j;return traffic2(c,dt)}traffic2(c,dt)}
function traffic2(c,dt){let A=NODES[c.n0],B=NODES[c.n1],L=hypot(B.x-A.x,B.z-A.z)||1,tx=(B.x-A.x)/L,tz=(B.z-A.z)/L,k=A.k===0&&B.k===0?0:1,off=k?min(A.w,B.w)*.5:6.7,t=clamp((c.x-A.x)*tx+(c.z-A.z)*tz,0,L),q=t+9+abs(c.u)*.35,X=A.x+tx*q-tz*off,Z=A.z+tz*q+tx*off
let v=k?A.k===2?15:11:24;if(B.j&&L-t<16)v=min(v,k?7.5:20);let f=dir(c.a);for(let o of RALL){if(o===c)continue;let dx=o.x-c.x,dz=o.z-c.z,a=dx*f.x+dz*f.z;if(a>0&&a<9+c.u*1.3&&abs(dx*f.z-dz*f.x)<2){v=min(v,a<7?0:max(0,o.u||0)*.8);break}}
aiDrive(c,X,Z,v,dt)}
let RALL=[],carN=1
function carAt(type,color,x,z,a){let c=carMake(type,color);Object.assign(c,{x,z,a,i:carN++});c.y=rideY(x,z);carPose(c,0);return c}
function onNode(c,i){let n=NODES[i],j=n.e[Math.random()*n.e.length|0][0],m=NODES[j],L=hypot(m.x-n.x,m.z-n.z)||1,off=n.k===0?6.7:n.w*.5;c.n0=i;c.n1=j;c.a=atan2(n.x-m.x,n.z-m.z);c.x=n.x-(m.z-n.z)/L*off;c.z=n.z+(m.x-n.x)/L*off;c.u=8;c.v=c.w=0;c.y=rideY(c.x,c.z);c.hurt=0;c.stuck=0;c.back=0}
function spawnNode(lo,hi,ahead){let P=ridePlayers(),t=P[Math.random()*P.length|0],b=-1,s=-1e9;for(let k=0;k<60;k++){let i=Math.random()*NODES.length|0,n=NODES[i],d=min(...P.map(p=>hypot(p.x-n.x,p.z-n.z)));if(d<lo||d>hi||n.e.length!==2||RALL.some(c=>hypot(c.x-n.x,c.z-n.z)<14))continue
let q=Math.random();if(ahead&&t.u>12){let f=dir(t.a);q+=((n.x-t.x)*f.x+(n.z-t.z)*f.z)/d*1.5}let vis=P.some(p=>hypot(p.x-n.x,p.z-n.z)<220&&rideLos(p.x,p.z,n.x,n.z));if(vis)q-=4;if(q>s){s=q;b=i}}return b}
const ridePlayers=()=>[...(RC?[RC]:[]),...[...RCARS.values()]].filter(p=>!p.gone)
const rideHost=()=>!pvp||NET.host
function chaseOn(){if(RP.on||!RT_.cops&&!pvp)return;RP.on=true;RP.heat=max(1,RP.heat);RP.lost=0;RP.t=0;rideTell('Policja cię ściga')}
function chaseOff(m){RP.on=false;RP.heat=0;RP.lost=0;rideTell(m);for(let c of COPS)c.chase=false}
function rideTell(m){tell(m);timer=3.2;if(pvp&&NET.host)NET.cast({t:'rt',m})}
function policeStep(dt){let P=ridePlayers(),on=pvp?NET.cfg.cops!==false:RT_.cops
if(!on){for(let c of COPS)carDrop(c);COPS=[];if(HELI){scene.remove(HELI.o);HELI=null}RP.on=false;RP.heat=0;return}
let want=RP.on?min(8,2+Math.round(RP.heat)+(P.length>1?1:0)):2
if(performance.now()>RP.next){RP.next=performance.now()+(RP.on?900:2500)
let far=COPS.filter(c=>min(...P.map(p=>dist(p,c)))>(RP.on?330:520))[0]
if(COPS.length<want){let i=spawnNode(RP.on?130:90,RP.on?320:380,RP.on);if(i>=0){let c=carAt(2,0,0,0,0);onNode(c,i);c.cop=true;c.chase=RP.on;c.role=COPS.length;COPS.push(c)}}
else if(far){let i=spawnNode(RP.on?130:120,RP.on?300:380,RP.on);if(i>=0){onNode(far,i);if(RP.on)far.u=16}}
else if(COPS.length>want&&!RP.on){let c=COPS.find(c=>min(...P.map(p=>dist(p,c)))>200);if(c){carDrop(c);COPS=COPS.filter(q=>q!==c)}}}
let seen=false,now=performance.now()
if(RP.on&&now>dAt){dAt=now+400;dField=P.map(p=>[p,flood(nearNode(p.x+dir(p.a).x*max(0,p.u)*.6,p.z+dir(p.a).z*max(0,p.u)*.6))])}
COPS.forEach((c,ci)=>{let t=P[0],d=1e9;for(let p of P){let q=dist(p,c);if(q<d){d=q;t=p}}
if(now>(c.losT||0)){c.losT=now+180+ci*13;c.los=d<130&&rideLos(c.x,c.z,t.x,t.z)}
if(!RP.on){if(d<65&&c.los&&hypot(t.u,t.v)>27.8&&now>(RP.grace||0)){chaseOn();c.chase=true}traffic(c,dt);return}
c.chase=true;if(c.los)seen=true
let boost=1+clamp((d-60)/200,0,.8)+RP.heat*.06,tv=hypot(t.u,t.v)
if(c.los&&d<55){let f=dir(t.a),r=V(cos(t.a),0,-sin(t.a)),lead=min(1.1,d/max(12,c.u)),px=t.x+f.x*t.u*lead,pz=t.z+f.z*t.u*lead,k=c.role%4,o=[[-1,0],[1.5,-3.2],[1.5,3.2],[8,0]][k]
if(tv<4&&d<13){o=[[-5.5,0],[0,-2.9],[0,2.9],[5.5,0]][k];let X=t.x+f.x*o[0]+r.x*o[1],Z=t.z+f.z*o[0]+r.z*o[1];if(d<7.5){carStep(c,{th:c.u>.6?-1:0,st:0,hb:1,ai:1},dt);return}aiDrive(c,X,Z,min(9,hypot(X-c.x,Z-c.z)*1.4),dt);return}
aiDrive(c,px+f.x*o[0]+r.x*o[1],pz+f.z*o[0]+r.z*o[1],max(tv+4+clamp(d-8,0,24)*.7,9),dt,boost)}
else{let F=dField?.find(q=>q[0]===t)?.[1];if(!F)return;let q=chain(c,F.N,7+c.u*.48),v=q.v*(1+RP.heat*.03),f=dir(c.a),tx=q.t.x,tz=q.t.z;for(let o of RALL){if(o===c||o===t)continue;let dx=o.x-c.x,dz=o.z-c.z,k=dx*f.x+dz*f.z,s=dx*cos(c.a)-dz*sin(c.a);if(k>0&&k<7+c.u*.9&&abs(s)<2.5){let w=s>0?-3.1:3.1;tx+=cos(c.a)*w;tz-=sin(c.a)*w;if(k<9)v=min(v,max(5,o.u+4));break}}aiDrive(c,tx,tz,v,dt,boost)}})
// helikopter
if(RP.on&&RP.heat>=1.6&&!HELI){HELI=heliMake();let t=P[0],a=Math.random()*6.28;Object.assign(HELI,{x:t.x+260*sin(a),z:t.z+260*cos(a),y:95});rideTell('Helikopter w powietrzu')}
if(HELI)heliStep(dt,P);if(HELI&&RP.on){let t=HELI.tg;if(t&&hypot(HELI.x-t.x,HELI.z-t.z)<120)seen=true}
if(RP.on){RP.t+=dt;RP.heat=min(5,RP.heat+dt*.014);RP.lost=seen?0:RP.lost+dt;if(RP.lost>9+RP.heat*2){RP.grace=now+9000;chaseOff('Pościg zgubiony')}
for(let p of P){let close=COPS.some(c=>dist(c,p)<7.5),stop=hypot(p.u,p.v)<1.8;p.bust=close&&stop?(p.bust||0)+dt:max(0,(p.bust||0)-dt*2);if(p.bust>3.2){p.bust=0;if(P.length<2){RP.grace=now+9000;chaseOff('Zatrzymany');}if(p===RC)rideArrest();else NET.cast({t:'bust',id:p.id})}}}}
function rideArrest(){rideEnd=2.6;tell('Zatrzymany');timer=3}
function rideReset(home){let c=RC;if(!c)return;rideEnd=0;let i=home?nearNode(0,NODES[0].z*0+45):nearNode(c.x,c.z);if(home){let a=[...NODES.keys()].filter(i=>NODES[i].k===1&&NODES[i].e.length===2);i=a[(NET.on?NET.id*37:7)%a.length]}onNode(c,i);c.u=0;c.st=0;RY.a=c.a;RY.idle=9;carPose(c,0)}
function heliStep(dt,P){let h=HELI,t=P[0];if(P.length>1){let b=1e9;for(let p of P){let d=hypot(p.x-h.x,p.z-h.z)-(p===h.tg?40:0);if(d<b){b=d;t=p}}}h.tg=t;h.ang=(h.ang||0)+dt*.16
let gx=t.x+34*sin(h.ang),gz=t.z+34*cos(h.ang),gy=max(height(h.x,h.z),height(t.x,t.z))+(abs(h.x)<240&&abs(h.z)<240?66:44);if(!RP.on){gx=h.x+300;gz=h.z+200;gy=140;h.away=(h.away||0)+dt;if(h.away>14){scene.remove(h.o);HELI=null;return}}else h.away=0
let f=dir(t.a),tx=(gx-h.x)*.9+f.x*t.u,tz=(gz-h.z)*.9+f.z*t.u,L=hypot(tx,tz),M=92;if(L>M){tx*=M/L;tz*=M/L}let k=1-Math.exp(-dt*1.1),ox=h.vx,oz=h.vz;h.vx+=(tx-h.vx)*k;h.vz+=(tz-h.vz)*k;h.vy+=((gy-h.y)*.7-h.vy)*(1-Math.exp(-dt*1.6));h.x+=h.vx*dt;h.z+=h.vz*dt;h.y+=h.vy*dt
let v=hypot(h.vx,h.vz),want=v>9?atan2(-h.vx,-h.vz):atan2(h.x-t.x,h.z-t.z);h.a+=clamp(diff(want-h.a),-dt*1.2,dt*1.2);let g=dir(h.a),fv=h.vx*g.x+h.vz*g.z,sv=h.vx*cos(h.a)-h.vz*sin(h.a);h.pi=(h.pi||0)+(clamp(-fv*.0045,-.32,.2)-(h.pi||0))*k*1.6;h.ro=(h.ro||0)+(clamp(-sv*.008,-.35,.35)-(h.ro||0))*k*1.6
h.tx+=((t.x+f.x*t.u*.1)-h.tx)*(1-Math.exp(-dt*7));h.tz+=((t.z+f.z*t.u*.1)-h.tz)*(1-Math.exp(-dt*7))}
function heliDraw(dt,now){let h=HELI;if(heliSpot)heliSpot.intensity=0;if(!h)return;h.o.position.set(h.x,h.y,h.z);h.o.rotation.set(h.pi||0,h.a,h.ro||0,'YXZ');h.rot.rotation.y+=dt*34;h.tr.rotation.x+=dt*60;h.nav[2].visible=now%1100<90;h.nav[0].visible=h.nav[1].visible=period>0
if(heliSpot&&period&&RP.on){heliSpot.intensity=period===2?1500:2600;heliSpot.position.set(h.x,h.y-.8,h.z);heliSpot.target.position.set(h.tx,rideY(h.tx,h.tz),h.tz)}}
// ---- opony, ślady, światła
function skidInit(){let g=new T.PlaneGeometry(1,1);g.rotateX(-PI/2);skids=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:0x050505,transparent:true,opacity:.5,depthWrite:false,roughness:.8,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-14}),1600);skids.count=0;skids.frustumCulled=false;skids.renderOrder=2;skids.receiveShadow=true;skids.userData.own=1;scene.add(skids);skidI=0}
function tyres(c,dt){let sp=hypot(c.u,c.v),s=c.s,ws=c.ws||0,on=ws>2.5||sp>3&&(c.slip>.16||c.lock||c.brk>.9&&sp>14&&c===RC&&c.s.mu<1.3),surf=rideSurf(c.x,c.z);if(hypot(c.x-camera.position.x,c.z-camera.position.z)>130){c.sk=null;return}
let q=[-1,1].map(d=>{let ca=cos(c.a),sa=sin(c.a);return [c.x+sa*s.zr+ca*s.wx[1]*d,c.z+ca*s.zr-sa*s.wx[1]*d]})
if(on&&surf){if(c.sk&&hypot(c.sk[0][0]-q[0][0],c.sk[0][1]-q[0][1])>.45){q.forEach(([x,z],i)=>{let [a,b]=c.sk[i],L=hypot(x-a,z-b);if(L>4)return;dummy.position.set((x+a)/2,rideY((x+a)/2,(z+b)/2)+.012,(z+b)/2);dummy.rotation.set(0,atan2(x-a,z-b),0);dummy.scale.set(s.tr*.85,1,L*1.06);dummy.updateMatrix();skids.setMatrixAt(skidI,dummy.matrix);skidI=(skidI+1)%1600;skids.count=min(1600,skids.count+1);skids.instanceMatrix.needsUpdate=true});c.sk=q}c.sk||=q
let hv=clamp((c.df||0)*.6+ws*.09+c.slip*.5,0,1);if(Math.random()<dt*(16+c.slip*40+hv*34)*(sp<4?.45:1)){let f=dir(c.a);for(let [x,z] of q)emit(0,V(x+R(-.12,.12),rideY(x,z)+.13,z+R(-.12,.12)),V(R(-.5,.5)*(sp<4?3.2:1)-f.x*ws*(sp<4?.08:.22),R(.25,.8)+hv*.35,R(-.5,.5)*(sp<4?3.2:1)-f.z*ws*(sp<4?.08:.22)),{s0:.32+hv*.12,s1:(R(1.6,2.8)+hv*2.2)*(sp<4?.7:1),life:R(.9,1.7)+hv*1.3,c:0xd6d7d8,a:clamp(.12+c.slip*.4+hv*.26,.12,sp<4?.19:.5),dr:1.1,up:.22+hv*.12})}}else c.sk=null
if(!surf&&sp>5&&Math.random()<dt*sp*1.1)for(let [x,z] of q)emit(0,V(x,height(x,z)+.2,z),V(R(-.5,.5),R(.4,1.1),R(-.5,.5)),{s0:.4,s1:R(1.8,3),life:R(1,2),c:0x8d7c5e,a:.26,dr:1})}
function copLights(c,now){if(!c.bar)return;let on=c.chase;c.bar.forEach(([e,h],i)=>{let f=on&&((now/75|0)%8<4)===!i&&(now/75|0)%2===0;e.material.color.setRGB(...(f?[.6,2,26]:[.004,.02,.12]));h.material.opacity=f?.95:0})}
// ---- dźwięk
let RA=null
const engBuf=t=>{let s=CARS[t],n=s.cyl,cyc=6,B=3000,f=B/60*n/2,cl=1/(B/120),dur=cyc*cl,fr=[],r=0;for(let i=0;i<n*cyc;i++)fr.push(i/f*1+(n===8?(i%2)*.0009:0));let amp=Array.from({length:n},(_,i)=>1-(n===8?.16:.05)*((i*5)%n)/n)
return buffer('eng'+t,dur,(x)=>{let y=0;for(let j=-9;j<=0;j++){let i=Math.floor(x*f)+j,k=((i%n)+n)%n,d=x-i/f-(n===8&&(((i%2)+2)%2)?.0009:0);if(d<0)continue;let e=Math.exp(-d*(n===8?260:210));y+=amp[k]*e*(sin(2*PI*d*(n===8?182:148))*1.0+.55*sin(2*PI*d*(n===8?395:310))*Math.exp(-d*160)+(n===8?.34:.20)*sin(2*PI*d*(n===8?910:640))*Math.exp(-d*330))}
let ph=2*PI*x*f;return Math.tanh(y*.95+.20*sin(ph)+.09*sin(ph*2)+(n===6?.13*sin(ph*.5)+.08*sin(ph*1.5):.10*sin(ph*.25)))*.6})}
const nz=()=>Math.random()*2-1
function rideAudio(){initAudio();if(RA)return;let g=audio.createGain();g.gain.value=0;g.connect(master);RA={g,n:[],v:new Map};let L=(b,type,f,q=.8)=>{let s=audio.createBufferSource(),v=audio.createGain(),l=audio.createBiquadFilter();s.buffer=b;s.loop=true;l.type=type;l.frequency.value=f;l.Q.value=q;v.gain.value=0;s.connect(l);l.connect(v);v.connect(g);s.start(0,Math.random()*b.duration);RA.n.push(s);return {s,v,l}};RA.L=L
let N=buffer('white',2,nz);RA.wind=L(N,'lowpass',600);RA.road=L(N,'bandpass',180,.6);RA.sq=L(N,'bandpass',980,7);RA.turbo=L(N,'bandpass',5200,9);RA.grass=L(N,'lowpass',320)
let q=0;RA.heli=L(buffer('rotor',1,t=>{let p=t*18%1;q=.9*q+.1*nz();return Math.exp(-p*7)*(.7*sin(2*PI*58*p/18*1.0)+q*1.6)+q*.25}),'lowpass',900);RA.whine=L(buffer('hwh',1,t=>.2*sin(2*PI*1180*t)+.12*sin(2*PI*2310*t)),'lowpass',3000)
RA.eng=new Map;RA.si=[0,1].map(i=>{let o=audio.createOscillator(),v=audio.createGain(),f=audio.createBiquadFilter(),p=audio.createStereoPanner();o.type='square';f.type='lowpass';f.frequency.value=1900;v.gain.value=0;o.connect(f);f.connect(v);v.connect(p);p.connect(g);o.start();RA.n.push(o);return {o,v,p}})}
function rideHush(){if(!RA)return;for(let n of RA.n)try{n.stop()}catch{};RA.g.disconnect();RA=null}
function engVoice(c){let e=RA.eng.get(c);if(e)return e;let L=RA.L(engBuf(c.type),'lowpass',900,.7),p=audio.createStereoPanner();L.v.disconnect();L.v.connect(p);p.connect(RA.g);e={...L,p};RA.eng.set(c,e);return e}
function rideMix(){if(!RA)return;let on=playing;approach(RA.g.gain,on?.9:0,.06);if(!on||!RC)return
let cs=[RC,...RALL.filter(c=>c!==RC).map(c=>[dist(c,RC),c]).sort((a,b)=>a[0]-b[0]).slice(0,5).filter(q=>q[0]<110).map(q=>q[1])];for(let [c,e] of RA.eng)if(!cs.includes(c)){e.s.stop();e.p.disconnect();RA.n=RA.n.filter(n=>n!==e.s);RA.eng.delete(c)}
let cam=camera.position,pan=(x,z)=>sin(yaw-atan2(cam.x-x,cam.z-z))*-1*.7
for(let c of cs){let e=engVoice(c),own=c===RC,g=c.gas??.4,d=own?0:dist(c,RC),r=clamp(c.rpm||1500,900,9300);approach(e.s.playbackRate,r/3000*(own?1:1+clamp((c.dv||0)/340,-.2,.2)),.03);approach(e.l.frequency,(420+r*.22+g*(c.type?1900:3000)*(r/7000+.35)),.05);approach(e.v.gain,(own?.36:.30/(1+(d/16)**1.6))*(.42+.58*g)*(.7+r/14000),.05);approach(e.p.pan,own?0:pan(c.x,c.z),.05)}
let sp=hypot(RC.u,RC.v),s=rideSurf(RC.x,RC.z),r=RC.rpm/RC.s.red;approach(RA.wind.v.gain,min(.30,sp*sp*.000045));approach(RA.wind.l.frequency,300+sp*14);approach(RA.road.v.gain,s?min(.24,sp*.0055):0);approach(RA.grass.v.gain,s?0:min(.6,sp*.03))
let sl=s?clamp((RC.slip-.12)*2.4+(RC.lock?.35:0)+(RC.ws>2.5?.34:0),0,1)*min(1,max(sp,RC.ws)/6):0;approach(RA.sq.v.gain,sl*.9,.05);approach(RA.sq.l.frequency,820+sl*260+sp*3,.05);approach(RA.turbo.v.gain,RC.gas*r*r*(RC.type?.30:.36),.18);approach(RA.turbo.l.frequency,2600+r*4600,.2)
if(RC.shifted){RC.shifted=0;if(RC.gas>.5)rideSfx('pop',RC.type?.5:.75)}if(RA.gas>.7&&RC.gas<.1&&r>.5)rideSfx('bov',.5);RA.gas=RC.gas
let hd=HELI?hypot(HELI.x-cam.x,HELI.z-cam.z,HELI.y-cam.y):999,hv=HELI?1/(1+(hd/55)**2):0;approach(RA.heli.v.gain,hv*1.3,.1);approach(RA.whine.v.gain,hv*.10,.1)
let cp=COPS.filter(c=>c.chase).map(c=>[dist(c,RC),c]).sort((a,b)=>a[0]-b[0]),t=audio.currentTime;RA.si.forEach((q,i)=>{let c=cp[i];approach(q.v.gain,c&&c[0]<320?.055/(1+(c[0]/38)**1.5):0,.1);if(c){let k=((t*(i?.29:.25)+c[1].role*.37)%1),w=c[1].role%3===1&&c[0]<60;q.o.frequency.setTargetAtTime(w?(t*7%1<.5?720:1250):620+720*sin(PI*k)**1.3,t,.02);approach(q.p.pan,pan(c[1].x,c[1].z))}})}
function rideSfx(k,v,x,z){if(!audio||!playing)return;let b=k==='hit'?buffer('crash',.7,t=>Math.exp(-t*9)*(.7*nz()*Math.exp(-t*14)+.5*sin(t*420)*Math.exp(-t*16)+.3*sin(t*2900)*Math.exp(-t*22)+.22*nz())):k==='pop'?buffer('pop',.2,t=>Math.exp(-t*30)*(sin(t*620)+.5*nz())):buffer('bov',.45,t=>.5*nz()*Math.exp(-t*8)*(1-Math.exp(-t*90)))
let s=audio.createBufferSource(),g=audio.createGain();s.buffer=b;s.playbackRate.value=R(.85,1.15);g.gain.value=v*.5/(1+(x===undefined?0:hypot(x-RC.x,z-RC.z)/28));s.connect(g);g.connect(master);s.start()}
// ---- kamera
function rideView(dt,now){let c=RC,sp=hypot(c.u,c.v)
if(!playing&&mode!=='pause'){let a=rideShow+=dt*.12;camera.position.set(c.x+sin(a)*6.4,c.y+1.55,c.z+cos(a)*6.4);camera.fov=40;camera.updateProjectionMatrix();let r=V(cos(a),0,-sin(a));camera.lookAt(c.x-r.x*1.5,c.y+.62,c.z-r.z*1.5);yaw=a;camera.updateMatrixWorld();return}
if(rideCam===3){ckView(dt,now);return}
let dy=yaw-RY.ly,dp=pitch-RY.lp;if(abs(dy)+abs(dp)>1e-6){RY.y=diff(RY.y+dy);RY.p=clamp(RY.p+dp,-.6,.35);RY.idle=0}else RY.idle+=dt;if(RY.idle>1.4&&sp>3){let k=Math.exp(-dt*2.6);RY.y*=k;RY.p*=k}
let mv=sp>4&&c.u>0?diff(atan2(c.v,max(c.u,1))*.55):0;if(c.u<-3)mv=PI;RY.a+=diff(c.a+mv-RY.a)*(1-Math.exp(-dt*(4.2+sp*.05)))
let y=RY.a+RY.y,p=-.13+RY.p,hood=rideCam===2,D=[5.3,7.6][rideCam]||0,b=dir(y,p);RY.f+=((hood?66:57)+min(20,sp*.21)-RY.f)*(1-Math.exp(-dt*3));D*=1+clamp(c.ax*.006,-.06,.10)
if(hood){let f=dir(c.a);camera.position.set(c.x+f.x*.55,c.y+(c.type?1.30:1.02),c.z+f.z*.55);y=c.a+RY.y;p=RY.p-.03+c.o.rotation.x}
else{let hx=c.x,hy=c.y+1.12,hz=c.z,d=D;for(let t=1;t<=D;t+=.35)if(inSolid(hx-b.x*t,hz-b.z*t,.3)){d=max(1.6,t-.4);break}camera.position.set(hx-b.x*d,max(hy-b.y*d+.1,rideY(hx-b.x*d,hz-b.z*d)+.45),hz-b.z*d)}
let q=shake+(sp>55?(sp-55)*.00022:0);camera.position.y+=q*(Math.random()-.5)*.5;camera.rotation.set(p+q*(Math.random()-.5)*.03,y,0,'YXZ');camera.fov=RY.f;camera.updateProjectionMatrix();camera.updateMatrixWorld()
yaw=RY.ly=y;pitch=RY.lp=clamp(p,-.5,.3);c.o.visible=!hood}
function rideFrame(dt,now){if(!RC)return;let live_=playing;age+=dt;timer-=dt;shake=max(0,shake-dt*.7);red=0
if(live_){if(pvp)NET.tick(dt);if(!playing)return
let k=keys,busy=rideEnd>0||!$('sys').hidden,mine={th:busy?-1:(+!!k.KeyW)-(+!!k.KeyS),st:busy?0:(+!!k.KeyA)-(+!!k.KeyD),hb:busy||k.Space};if(busy&&RC.u<1)mine.th=0;if(!busy&&k.KeyW&&k.KeyS&&abs(RC.u)<4){mine.th=1;mine.bo=1}
RC.tc=RT_.tc;RALL=[RC,...RCARS.values(),...COPS,...TRAF];if(rideEnd>0&&(rideEnd-=dt)<=0)rideReset(true)
let N=Math.ceil(dt/.02);for(let i=0;i<N;i++){let h=dt/N;carStep(RC,mine,h);if(rideHost()){for(let c of TRAF)traffic(c,h);policeStep(h)}
RALL=[RC,...RCARS.values(),...COPS,...TRAF];for(let c of RALL)if(!c.net)carCollide(c,RALL)}
if(rideHost())trafficStep();else{for(let c of [...COPS,...TRAF])rideLerp(c,dt);if(HELI)heliLerp(dt)}for(let c of RCARS.values())rideLerp(c,dt)
for(let c of RALL){carPose(c,dt,c===RC?c.brk>.05||c.lock:c.brk>.2);tyres(c,dt);copLights(c,now)}
if(falling.length)falling=falling.filter(t=>{t.v+=dt*3*sin(t.f+.12)*2;t.f=min(t.top,t.f+t.v*dt);if(t.f>=t.top){lodPos=null;return false}return true})
heliDraw(dt,now);me.x=RC.x;me.z=RC.z;me.body.position.set(RC.x,RC.y,RC.z)}
ckFrame(live_?dt:0,now);rideView(dt,now);if(rideSpot){let f=dir(RC.a),h=RC.type?.72:.62;rideSpot.position.set(RC.x+f.x*2.4,RC.y+h,RC.z+f.z*2.4);rideSpot.target.position.set(RC.x+f.x*30,RC.y+h-1.6+sin(RC.o.rotation.x)*27,RC.z+f.z*30)}
if(hypot(farLight.target.position.x-RC.x,farLight.target.position.z-RC.z)>90){farAim(RC.x+dir(RC.a).x*60,RC.z+dir(RC.a).z*60)}
scene.updateMatrixWorld();fxStep(dt);rideMix();if(live_)rideHud(now)}
function farAim(x,z){farLight.target.position.set(x,0,z);farLight.position.copy(farLight.target.position).addScaledVector(sunDir,600);farLight.updateMatrixWorld();farLight.target.updateMatrixWorld();farLight.shadow.needsUpdate=true}
function trafficStep(){let P=ridePlayers();if(TRAF.length<(tier?10:6)&&performance.now()>rideAt){rideAt=performance.now()+250;let i=spawnNode(50,330);if(i>=0){let c=carAt(1,Math.random()*6|0,0,0,0);onNode(c,i);c.traffic=true;TRAF.push(c)}}
for(let c of TRAF){let d=min(...P.map(p=>dist(p,c)));if((d>430||c.stuck>.9&&d>80)&&performance.now()>(c.reT||0)){c.reT=performance.now()+1500;let i=spawnNode(130,330);if(i>=0)onNode(c,i)}}}
// ---- HUD
let mapCv=null
function mapDraw(){if(mapCv)return mapCv;let e=document.createElement('canvas'),S=1600;e.width=e.height=S;let g=e.getContext('2d');g.setTransform(S/RW,0,0,S/RW,S/2,S/2);g.lineCap=g.lineJoin='round';g.fillStyle='#8d8b80';for(let b of solids){g.save();g.translate(b.x,b.z);if(b.rot)g.rotate(atan2(b.sin,b.cos));g.fillRect(-b.w,-b.d,b.w*2,b.d*2);g.restore()}g.fillStyle='#55554e';g.fillRect(PADX[0],PADX[2],PADX[1]-PADX[0],PADX[3]-PADX[2])
for(let [w,c] of [[5,'#1a1d1b'],[1,'']])for(let r of RR){g.strokeStyle=c||(r.k===0?'#d9ae49':'#c9c8be');g.lineWidth=r.w*2+(c?w:r.k===2?4:0);g.beginPath();r.p.forEach(q=>g.lineTo(...q));g.stroke()}return mapCv=e}
function rideHud(now){let x=W/2,c_=RC,sp=hypot(c_.u,c_.v)*3.6;c.clearRect(0,0,W,H)
if(pvp)for(let [id,o] of RCARS){let p=screen(V(o.x,o.y+2,o.z)),n=NET.players.get(id);if(p.ok&&n)label(RAW+n.nick+'  '+Math.round(dist(o,c_))+' m',p.x,p.y,13,'#7fb4ff')}
let X=W-196,Y=H-168,big=!!keys.KeyM;if(!big){let r=clamp(c_.rpm/c_.s.red,0,1),a0=PI*.75,a1=PI*2.25;c.lineCap='butt';c.lineWidth=9;let A=(f,t,k)=>{c.strokeStyle=k;c.beginPath();c.arc(X+60,Y+44,84,a0+(a1-a0)*f,a0+(a1-a0)*t);c.stroke()};A(0,1,bg);A(.9,1,'rgba(232,112,90,.55)');A(0,r,r>.9?hot:white);label(RAW+Math.round(sp),X+60,Y+54,44,white);label(RAW+'km/h',X+60,Y+78,13,dim);label(RAW+(c_.rev?'R':sp<2&&!c_.gas?'N':c_.gear),X+60,Y+4,18,gold);label(RAW+c_.s.name,X+60,Y+112,12,dim);if(RT_.tc===false)label('Kontrola trakcji wyłączona',X+60,Y+132,12,gold)}
if(RP.on){let n=COPS.length,t='Pościg: '+n;rect(x-150,18,300,54,bg);label(RP.lost>1?'Szukają cię':'Pościg',x,40,16,RP.lost>1?gold:(now/300|0)%2?hot:'#7fb4ff');for(let i=0;i<5;i++)rect(x-62+i*25,51,21,7,i<Math.ceil(RP.heat)?hot:'#48555b');if(RP.lost>1){let f=1-RP.lost/(9+RP.heat*2);rect(x-150,72,300*max(0,f),3,gold)}
if(c_.bust>.4){label('Zatrzymują cię! Odjedź',x,H*.3,20,hot);rect(x-90,H*.3+12,180,6,bg);rect(x-90,H*.3+12,180*min(1,c_.bust/3.2),6,hot)}}
if(timer>0)label(msg,x,H*.24,20,white);if(SET.fps)label(fps+' FPS',W-14,16,11,fps<40?hot:'#9fb0a8','right')
if(freeT&&performance.now()-freeT>900)label('Kliknij, żeby przejąć mysz',x,H*.6,14,gold);if(age<14&&!RP.on)label('H: policja   V: kamera   X: auto   R: na drogę   T: kontrola trakcji   G: skrzynia   E/Q: biegi',x,H-26,14,white)
let m=big?min(W*.84,H*.84):216,u=big?x:m/2+24,v=big?H/2:H-m/2-24,z=big?m/RW:m/430,im=mapDraw();c.save();c.translate(u,v);c.beginPath();big?c.rect(-m/2,-m/2,m,m):c.arc(0,0,m/2,0,7);c.fillStyle='rgba(30,36,30,.86)';c.fill();c.clip();let rot=big?0:yaw,cx=big?0:c_.x,cz=big?0:c_.z;c.rotate(rot);c.drawImage(im,(-RW/2-cx)*z,(-RW/2-cz)*z,RW*z,RW*z)
let dot=(o,k,r)=>{let a=(o.x-cx)*z,b=(o.z-cz)*z;if(!big){let l=hypot(a,b),q=m/2-7;if(l>q){if(!o.cop&&o!==HELI)return;a*=q/l;b*=q/l}}circle(a,b,r+1.6,'#101211',true);circle(a,b,r,k,true)}
for(let o of COPS)if(o.chase||big||dist(o,c_)<150)dot(o,o.chase?((now/250|0)%2?'#e8503a':'#4f8dff'):'#8fb7ff',4.5);for(let o of RCARS.values())dot(o,green,5);if(HELI){dot(HELI,'#fff',4);c.strokeStyle='#ffffff55';c.lineWidth=1.5;c.beginPath();c.arc((HELI.x-cx)*z,(HELI.z-cz)*z,60*z,0,7);c.stroke()}
c.translate((c_.x-cx)*z,(c_.z-cz)*z);c.rotate(-c_.a);c.beginPath();c.moveTo(0,-9);c.lineTo(6,7);c.lineTo(0,4);c.lineTo(-6,7);c.closePath();c.fillStyle='#fff';c.fill();c.lineWidth=1.5;c.strokeStyle='#101211';c.stroke();c.restore();c.lineWidth=2}
// ---- start, wyjście, menu
function rideClean(){ride=false;CK=null;camera.near=.18;rideHush();RC=null;RCARS.clear();COPS=[];TRAF=[];HELI=null;rideSpot=heliSpot=skids=null;RALL=[];mapCv=null;$('ridem').hidden=true;document.body.classList.remove('riding')}
function rideLoad(){loadLevel(5);ride=true;document.body.classList.add('riding');me.body.visible=false;goalObj.visible=false;hush();Object.assign(RP,{heat:0,on:false,lost:0,t:0,next:0,grace:0});RY.y=RY.p=0;age=0;skidInit()
if(period){rideSpot=new T.SpotLight(0xe6ecff,period===2?1500:1700,110,.52,.7,1.5);heliSpot=new T.SpotLight(0xeaf2ff,0,240,.085,.45,1.35);scene.add(rideSpot,rideSpot.target,heliSpot,heliSpot.target)}
rideCam=[0,1,2,3].includes(RT_.cam)?RT_.cam:0;RC=carAt(RT_.type,RT_.color,0,0,0);rideReset(true);me.x=RC.x;me.z=RC.z;farAim(RC.x,RC.z);mode='ride'
let w=[0,1,2].map(t=>carAt(t,0,RC.x+6,RC.z+t*7,0)),h=heliMake();renderer.compile(scene,camera);w.forEach(carDrop);scene.remove(h.o)}
function rideCar(){let c=RC;if(!c)return;let n=carAt(RT_.type,RT_.color,c.x,c.z,c.a);n.u=c.u;n.i=c.i;carDrop(c);RC=n;RA?.eng.get(c)?.s.stop();RA?.eng.delete(c)}
function rideGo(){$('ridem').hidden=true;$('menu').style.display='none';sysHide();playing=true;mode='ride';age=0;clearInput();RY.a=RC.a;RY.ly=yaw;RY.lp=pitch;RY.y=RY.p=0;rideAudio();lockMouse()}
function rideOpen(){if(!ride)rideLoad();$('menu').style.display='none';$('ridem').hidden=false;rideUi()}
function rideUi(){$('rcar').value=RT_.type;let s=$('rcol');s.textContent='';CARS[RT_.type].colors.forEach(([n],i)=>s.add(new Option(n,i)));if(RT_.color>=CARS[RT_.type].colors.length)RT_.color=0;s.value=RT_.color;$('rcops').checked=RT_.cops;for(let b of $('rtime').children)b.classList.toggle('active',+b.value===period);$('rinfo').innerHTML=['Silnik','Moc','Prędkość maks.','Masa'].map((a,i)=>`<span>${a}</span><b>${CARS[RT_.type].info[i]}</b>`).join('');$('mpcar').value=RT_.type}
$('rideb').onclick=rideOpen;$('rback').onclick=()=>loadLevel(0);$('rgo').onclick=rideGo
$('rcar').onchange=e=>{RT_.type=+e.target.value;RT_.color=0;saveRide();rideCar();rideUi();e.target.blur()};$('rcol').onchange=e=>{RT_.color=+e.target.value;saveRide();rideCar();e.target.blur()}
$('mpcar').onchange=e=>{RT_.type=+e.target.value;RT_.color=0;saveRide()}
$('rcops').onchange=e=>{RT_.cops=e.target.checked;saveRide()};$('rtime').onclick=e=>{if(!e.target.matches('button'))return;period=+e.target.value;Array.from($('time').children).forEach((el,i)=>el.classList.toggle('active',period===i));rideLoad();rideUi();$('menu').style.display='none';$('ridem').hidden=false}
function rideKey(e){switch(e.code){
case 'KeyV':rideCam=[3,0,1,2][rideCam];RY.y=RY.p=0;RT_.cam=rideCam;saveRide();return true
case 'KeyR':if(!rideEnd)rideReset(false);return true
case 'KeyT':RT_.tc=RT_.tc===false;saveRide();tell(RT_.tc===false?'Kontrola trakcji wyłączona':'Kontrola trakcji włączona');timer=2;return true
case 'KeyH':if(!RP.on){if(rideHost())chaseOn();else NET.send({t:'rh'})}return true
case 'KeyX':if(abs(RC.u)<6){RT_.type=1-RT_.type;RT_.color=0;saveRide();rideCar()}else{tell('Zwolnij, żeby zmienić auto');timer=2}return true
case 'Escape':case 'KeyF':case 'KeyG':return false}return true}
// ---- pokój
const rideState=()=>[RC.x,RC.z,RC.a,RC.u,RC.st,RC.type,RC.color,RC.brk>.05?1:0,RC.v,RC.rpm,RC.gas||0,RC.ws||0]
function rideJoin(m){NET.cfg=m.cfg;NET.left=1e7;NET.teams=false;NET.over=false;devReset();period=m.cfg.period;pvp=true;rideLoad();me.id=NET.id;me.wait=false;$('mp').hidden=true;$('endbox').hidden=true;rideGo()}
function rideUnit(id,s){let o=RCARS.get(id);if(!s)return o;if(o&&(o.type!==s[5]||o.color!==s[6])){carDrop(o);RCARS.delete(id);o=null}if(!o){o=carAt(CARS[s[5]]?s[5]:0,s[6]|0,s[0],s[1],s[2]);o.net=true;o.id=id;o.buf=[];RCARS.set(id,o)}return o}
function rideLerp(c,dt){let B=c.buf;if(!B?.length)return;let n=performance.now()-120,i=B.length-1;while(i>0&&B[i].n>n)i--;let a=B[i],b=B[i+1],s=a.s,q;if(b){let k=clamp((n-a.n)/(b.n-a.n||1),0,1);q=s.map((v,j)=>typeof v!=='number'?v:j===2?v+diff(b.s[2]-v)*k:v+(b.s[j]-v)*k)}else{let e=clamp((n-a.n)/1000,0,.2);q=[...s];q[0]-=s[3]*e*sin(s[2]);q[1]-=s[3]*e*cos(s[2])}
[c.x,c.z,c.a,c.u,c.st]=q;c.brk=q[7]||0;c.v=q[8]||0;c.rpm=q[9]||1500+abs(c.u)*90;c.gas=q[10]??.4;c.ws=c.cop||c.traffic?0:q[11]||0;c.w=0;c.ax=c.ay=0;c.lock=false;c.slip=abs(c.v)/max(6,abs(c.u))}
const r2=v=>Math.round(v*100)/100
function rideCast(){let f=c=>[c.x,c.z,c.a,c.u,c.st].map(r2).concat(c.type,c.color,c.brk>.2?1:0,r2(c.v),0,.5,c.i,c.chase?1:0);NET.cast({t:'rw',c:COPS.map(f),v:TRAF.map(f),h:HELI?[HELI.x,HELI.y,HELI.z,HELI.a,HELI.pi||0,HELI.ro||0,HELI.tx,HELI.tz].map(r2):0,p:[RP.on?1:0,r2(RP.heat),r2(RP.lost)],b:[...RCARS].map(([i,c])=>[i,r2(c.bust||0)])})}
function rideWorldIn(m){let n=performance.now(),S=(A,l)=>{let ids=new Set(l.map(s=>s[11]));for(let c of A)if(!ids.has(c.i))carDrop(c);A=A.filter(c=>ids.has(c.i));for(let s of l){let c=A.find(c=>c.i===s[11]);if(!c){c=carAt(s[5],s[6],s[0],s[1],s[2]);c.i=s[11];c.net=true;c.buf=[];c.cop=s[5]===2;c.role=A.length;A.push(c)}c.chase=!!s[12];c.buf.push({n,s});if(c.buf.length>10)c.buf.shift()}return A}
COPS=S(COPS,m.c);TRAF=S(TRAF,m.v);RP.on=!!m.p[0];RP.heat=m.p[1];RP.lost=m.p[2];RC.bust=m.b.find(b=>b[0]===NET.id)?.[1]||0;if(!m.h){if(HELI){scene.remove(HELI.o);HELI=null}}else{if(!HELI){HELI=heliMake();[HELI.x,HELI.y,HELI.z,HELI.a]=m.h}HELI.to=m.h}}
function heliLerp(dt){let h=HELI,t=h.to;if(!t)return;let k=1-Math.exp(-dt*9);h.x+=(t[0]-h.x)*k;h.y+=(t[1]-h.y)*k;h.z+=(t[2]-h.z)*k;h.a+=diff(t[3]-h.a)*k;h.pi=(h.pi||0)+(t[4]-(h.pi||0))*k;h.ro=(h.ro||0)+(t[5]-(h.ro||0))*k;h.tx+=(t[6]-h.tx)*k;h.tz+=(t[7]-h.tz)*k}
