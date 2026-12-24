// ===== MASA I ZAWIESZENIE: kadłub wisi na kołach, a nie leży na ziemi =====
// Wzór: hydropneumatyka Strv 103. Każde z 14 kół to sprężyna gazowa (im głębiej, tym twardsza) z tłumikiem,
// który umie tylko pchać. Gdy ziemia ucieka szybciej, niż koło opada, wóz leci i spada z własną masą.
const DZ=[-2.55,-1.7,-.85,0,.85,1.7,2.55],DZ2=2.89,GV=()=>9.81*(pvp?1:DEV.grav)
// w powietrzu wóz ciągnie w dół mocniej niż zwykła grawitacja: skok krótki i ciężki, jak w strzelankach
const AIRG=1.3
const dynT=o=>{let q=clamp(ph(o)[0]/58,.6,1.25);return o.dynT?.t===o.type?o.dynT:o.dynT={t:o.type,q,D0:.15*Math.sqrt(q),J:.27,cc:.78/q,cr:1.9*q,ky:(o.fit.l*2)**2/12*.95+.4,kx:(o.fit.w*2)**2/12+.5,hc:1.15}}
function dynRaw(o,D){let c=cos(o.a),s=sin(o.a),f=o.fit?.offset??1.4,R=D.raw;for(let i=0;i<14;i++){let e=i<7?-f:f,z=DZ[i%7];R[i]=gY(o.x+e*c+z*s,o.z-e*s+z*c)}
// gąsienica napina się między kołami i wygładza progi
let H=D.nx;for(let i=0;i<14;i++){let k=i%7;H[i]=(R[k?i-1:i]+2*R[i]+R[k<6?i+1:i])/4}
let y=0,p=0,r=0;for(let i=0;i<14;i++){y+=H[i];p-=H[i]*DZ[i%7];r+=i<7?-H[i]:H[i]}D.gy=y/14;D.gs=p/(14*DZ2);D.gr=r/(14*f)}
function dynSnap(o){let D=o.dyn||={raw:new Float64Array(14),nx:new Float64Array(14),h:new Float64Array(14),f:new Float64Array(14)};dynRaw(o,D);D.h.set(D.nx);D.y=D.cy=D.gy;D.p=D.gs;D.r=D.gr;D.vy=D.vp=D.vr=D.vf=D.ac=D.air=D.imp=0;D.ld=1;D.x=o.x;D.z=o.z;D.a=o.a;return D}
function dynStep(o,dt){let D=o.dyn;if(!dt)return;if(!D||hypot(o.x-D.x,o.z-D.z)>6||hypot(o.x-camera.position.x,o.z-camera.position.z)>330){dynSnap(o);return}
let P=dynT(o),g=GV(),f=dir(o.a),vf=((o.x-D.x)*f.x+(o.z-D.z)*f.z)/dt,w=diff(o.a-D.a)/dt,off=o.fit.offset,L=hypot(o.x-D.x,o.z-D.z)/dt
D.ac+=(clamp((vf-D.vf)/dt,-14,14)-D.ac)*(1-Math.exp(-dt/(o.net?.16:.07)));D.vf=vf;D.x=o.x;D.z=o.z;D.a=o.a;dynRaw(o,D)
let N=D.nx,H=D.h,F=D.f,n=Math.ceil(min(dt,.06)*240),h=min(dt,.06)/n,up=(L*.95+1.2)*dt,sum=0,hit=0;F.fill(0);for(let i=0;i<14;i++)N[i]=min(N[i],H[i]+up)
let tx=clamp(-vf*w,-9,9)*P.hc/P.kx;for(let k=0;k<n;k++){let ay=0,tp=0,tr=0,t=(k+1)/n;for(let i=0;i<14;i++){let z=DZ[i%7],e=i<7?-off:off,hd=(N[i]-H[i])/dt,x=P.D0+H[i]+(N[i]-H[i])*t-(D.y-z*D.p+e*D.r);if(x<=0)continue
let xd=hd-(D.vy-z*D.vp+e*D.vr),u=x/P.D0,q=u+(u>1?.3*(u-1)**2:0)+(x>P.D0+P.J?(x-P.D0-P.J)*34/P.D0*(xd>0?1:.05):0)+(xd>0?P.cc:P.cr)*xd/(1+abs(xd)*(xd>0?.45:.25));q=clamp(q,0,7);if(q>0&&xd>hit)hit=xd;F[i]+=q/n;ay+=q;tp-=z*q;tr+=e*q}
let l=ay/14,aw=1-min(1,l*3),gd=min(1,l*1.4);sum+=l;D.vy+=(l*9.81-g*(1+AIRG*aw))*h;if(D.vy>1.5&&aw>.5)D.vy-=(D.vy-1.5)*min(1,h*14);D.vp*=1-h*(aw*2.2+gd*3.4);D.vr*=1-h*(aw*2.2+gd*3.4);D.vp+=(tp/14*9.81+min(1.2,l)*(D.ac+g*D.gs)*P.hc)/P.ky*h;D.vr+=(tr/14*9.81/P.kx+min(1.2,l)*tx)*h
D.y+=D.vy*h;D.p=clamp(D.p+D.vp*h,-1.1,1.1);D.r=clamp(D.r+D.vr*h,-1,1)}
H.set(N);D.ld=sum/n;let lo=D.gy-.34;if(D.y<lo){D.y=lo;D.vy=max(D.vy,0)}
if(D.ld<.04)D.air+=dt;else{if(D.air>.12&&hit>1.5)dynLand(o,hit*.68,D.air);D.air=0}
D.cy+=(D.y-D.cy)*(1-Math.exp(-dt*9))}
// lądowanie: huk i kurz rosną z masą i prędkością opadania, twarde lądowanie psuje gąsienice
function dynLand(o,v,air){let D=o.dyn,t=ph(o)[0],e=v*v*t/60;D.imp=v;D.lastAir=air;if(o.own){speed*=1-clamp((v-2)*.035,0,.28);shake=max(shake,min(.5,.05+v*.05))}else o.sp=(o.sp||0)*(1-clamp((v-2)*.035,0,.28))
if(dist(o,me)<160){landThud(o,v,t);for(let i=0;i<14;i++)if(D.f[i]>.2){let s=i<7?-1:1,z=DZ[i%7],p=V(o.x+s*o.fit.offset*cos(o.a)+z*sin(o.a),D.raw[i]+.2,o.z-s*o.fit.offset*sin(o.a)+z*cos(o.a));for(let k=0;k<min(4,1+e*.12);k++)emit(0,p,V(cos(o.a)*s*R(1,3+v*.5),R(.3,1+v*.2),-sin(o.a)*s*R(1,3+v*.5)),{s0:.5,s1:R(1.6,3)*(1+v*.06),life:R(1.1,2.4),c:isSnow()?0xe4e9f0:0x8d7c5e,a:.42,dr:1.7});if(v>3.5&&i%3===0)emit(5,p,V(R(-2,2),R(2,4.5),R(-2,2)),{s0:.14,s1:.45,life:R(.4,.8),c:isSnow()?0xd9dee6:0x3f3122,a:.85,g:10,in:.02})}}
if(v>6.8&&!o.net)modDeal(null,o,[[0,(v-6.3)*17*Math.sqrt(t/58)*R(.8,1.2)],[1,(v-6.3)*17*Math.sqrt(t/58)*R(.8,1.2)]])}
function landThud(o,v,t){if(!audio)return;let l=0,b=buffer('thud'+(t>1?t>55?'h':'m':'c'),1.1,x=>{let n=Math.random()*2-1,big=t>1;l+=(big?.05:.14)*(n-l);return Math.tanh((sin(2*PI*((big?34:62)+(big?38:60)*Math.exp(-x*24))*x)*Math.exp(-x*(big?6.5:13))*1.3+l*(big?3.6:2)*Math.exp(-x*9)+(big?ring(x,.012,[[181,.5,9],[427,.4,11],[913,.24,15],[1630,.15,20]],1):ring(x,.01,[[310,.25,24],[760,.16,30]],1)))*1.1)*min(1,(1.1-x)*6)});playAt(b,o,clamp(.10+v*.12,0,1),.12)}
function hullSet(o){let D=o.dyn,K=o.kick;o.body.position.set(o.x,D.y+.02,o.z);o.body.rotation.set(Math.atan(D.p)+(K?.p||0),o.a,Math.atan(D.r)+(K?.r||0),'YXZ')}
const dynQ=new T.Quaternion
function pose(o){let D=o.dyn;if(!D||!playing||hypot(o.x-D.x,o.z-D.z)>6)dynSnap(o);hullSet(o);o.gun.position.z=-1.24+o.recoil
if(o.hp===0){D=o.dyn;D.set=age+4;o.tur.rotation.y=o.u-o.a;o.gun.rotation.x=o.p;return}
// stabilizacja: kadłub się buja, lufa trzyma kierunek
let d=dir(o.u,o.p).applyQuaternion(dynQ.copy(o.body.quaternion).conjugate());o.tur.rotation.y=atan2(-d.x,-d.z);o.gun.rotation.x=clamp(Math.asin(clamp(d.y,-1,1)),-.34,.52)}
function wreckFall(o,dt){let D=o.dyn;if(!D||age>max((o.died||0)+6,D.set||0))return;dynStep(o,dt);hullSet(o)}

// ===== AUTA: cztery koła na własnych sprężynach =====
const carT=c=>{let s=c.s,m=(c.phx||s.ph)?.m||s.m||1500,w=s.id==='w1';return c.dT_?.s===s?c.dT_:c.dT_={s,m,D0:w?.046:.086*clamp(m/1500,.8,1.3),J:w?.062:.095,cc:w?.62:.42*clamp(1500/m,.7,1.2),cr:w?1.5:1.35*clamp(1500/m,.7,1.2),ky:s.wb**2*.27,kx:.42,hc:w?.40:.52,t:.78}}
function carDyn(c,dt){let P=carT(c),D=c.dyn,s=c.s,A=s.wb/2,f=dir(c.a),rx=cos(c.a),rz=-sin(c.a),new_=!D;D=c.dyn||={raw:[0,0,0,0],h:[0,0,0,0],n:[0,0,0,0]}
let mv=new_?0:hypot(c.x-D.x,c.z-D.z),far=hypot(c.x-camera.position.x,c.z-camera.position.z)>170,sp=dt?mv/dt:0,hw=.22+min(2.2,sp*.07),ca=c.a;D.x=c.x;D.z=c.z
for(let i=0;i<4;i++){let a=i<2?A:-A,b=i%2?P.t:-P.t,x=c.x+f.x*a+rx*b,z=c.z+f.z*a+rz*b,q=rideY(x,z);D.raw[i]=q;D.n[i]=far?q:(rideY(x+f.x*hw,z+f.z*hw)+2*q+rideY(x-f.x*hw,z-f.z*hw))/4}
let H=D.n,fit=()=>{D.y=(H[0]+H[1]+H[2]+H[3])/4;D.p=(H[0]+H[1]-H[2]-H[3])/(4*A);D.r=(H[1]+H[3]-H[0]-H[2])/(4*P.t)};D.gs=(H[0]+H[1]-H[2]-H[3])/(4*A)
if(new_||!dt||far||mv>8||!playing){fit();D.cy=D.y;D.vy=D.vp=D.vr=D.air=0;c.gf=null;c.gl=1;c.air=false;for(let i=0;i<4;i++)D.h[i]=H[i]}
else{let g=GV(),n=Math.ceil(min(dt,.06)*500),h=min(dt,.06)/n,up=(sp*.8+1.2)*dt,F=[0,0,0,0],hit=0,sum=0;for(let i=0;i<4;i++)H[i]=min(H[i],D.h[i]+up)
let dn=(((c.phx||s.ph)?.clf||0)+((c.phx||s.ph)?.clr||0))*sp*sp/P.m,ax=clamp(c.ax||0,-16,16),ay=clamp(c.ay||0,-16,16);for(let k=0;k<n;k++){let S=0,tp=0,tr=0,t=(k+1)/n;for(let i=0;i<4;i++){let a=i<2?A:-A,b=i%2?P.t:-P.t,x=P.D0+D.h[i]+(H[i]-D.h[i])*t-(D.y+a*D.p+b*D.r);if(x<=0)continue
let xd=(H[i]-D.h[i])/dt-(D.vy+a*D.vp+b*D.vr),u=x/P.D0,q=u+(u>1?.22*(u-1)**2:0)+(x>P.D0+P.J?(x-P.D0-P.J)*22/P.D0*(xd>0?1:.03):0)+(xd>0?P.cc:P.cr)*xd/(1+abs(xd)*(xd>0?.5:.12));q=clamp(q,0,6);if(q>0&&xd>hit)hit=xd;F[i]+=q/n;S+=q;tp+=a*q;tr+=b*q}
let l=S/4,m=min(1,l*1.5);sum+=l;D.vy+=(l*9.81-g-dn)*h;D.vp+=(tp/4*9.81+m*(ax+g*D.gs)*P.hc)/P.ky*h;D.vr+=(tr/4*9.81+m*ay*P.hc)/P.kx*h;D.y+=D.vy*h;D.p=clamp(D.p+D.vp*h,-1.2,1.2);D.r=clamp(D.r+D.vr*h,-1.2,1.2)}
for(let i=0;i<4;i++){D.h[i]=H[i];F[i]=clamp(F[i]*3,0,1)}c.gf=F;c.gl=clamp(sum/n,.02,1);c.air=sum/n<.04
let lo=(D.raw[0]+D.raw[1]+D.raw[2]+D.raw[3])/4-.12;if(D.y<lo){D.y=lo;D.vy=max(D.vy,0)}
if(c.air)D.air+=dt;else{if(D.air>.12&&hit>1.3)carLand(c,hit,D.air);D.air=0}D.cy+=(D.y-D.cy)*(1-Math.exp(-dt*11))}
c.y=D.y;c.cy=D.cy;c.o.position.set(c.x,c.y,c.z);c.o.rotation.set(Math.atan(D.p),c.a,Math.atan(D.r),'YXZ');c.body.rotation.set(0,0,0)
c.wheels.forEach((w,i)=>{w.y0??=w.h.position.y;let a=i<2?A:-A,b=i%2?P.t:-P.t;w.h.position.y=w.y0+clamp(D.raw[i]-(D.y+a*D.p+b*D.r),-P.D0,P.J)})}
function carLand(c,v,air){let D=c.dyn;D.imp=v;D.lastAir=air;let own=c===RC;if(own)shake=max(shake,min(.4,v*.05));if(hypot(c.x-camera.position.x,c.z-camera.position.z)<110){landThud(c===RC?me:c,v,1);let f=dir(c.a);for(let i=0;i<4;i++){let a=i<2?c.s.wb/2:-c.s.wb/2,b=i%2?.8:-.8,p=V(c.x+f.x*a+cos(c.a)*b,D.raw[i]+.1,c.z+f.z*a-sin(c.a)*b);for(let k=0;k<3;k++)emit(0,p,rv(1.6,.7),{s0:.25,s1:R(.9,1.8),life:R(.6,1.4),c:0x9a9184,a:.3,dr:1.8});if(v>3)for(let k=0;k<5;k++)emit(2,p,V(-f.x*c.u*.2+R(-3,3),R(.5,3),-f.z*c.u*.2+R(-3,3)),{s0:.015,l:.2,life:R(.15,.5),c:0xffb35a,g:8})}}
if(v>6&&!c.net)c.dmg=min(1,(c.dmg||0)+(v-5.5)*.05)}
