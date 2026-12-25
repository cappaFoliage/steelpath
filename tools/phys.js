// ===== FIZYKA JAZDY GRACZA: cztery koła, poślizg wzdłużny i boczny, przenoszenie ciężaru, silnik, sprzęgło, szpera =====
// wf: ciężar z przodu, h: wysokość środka ciężkości, t: rozstaw kół, rf: udział przodu w przechyle, C: krzywa momentu [obr/min, Nm]
CARS[0].ph={m:1479,wf:.42,h:.43,t:1.70,I:1750,mu:1.45,sy:.115,rf:.50,clf:1.15,clr:1.85,lk:.56,bf:5200,br:3300,hb:3600,Ie:.11,Iw:1.5,lag:.16,na:.55,pre:60,lock:.35,eb:16,launch:3600,E:[440,255e3],
C:[[0,115],[1000,423],[1500,521],[2000,642],[2850,812],[4500,835],[6000,825],[7000,853],[7500,863],[8000,804],[8500,710],[9000,561],[9200,449]]}
CARS[1].ph={m:1625,wf:.51,h:.52,t:1.56,I:2500,mu:1.06,sy:.13,rf:.56,clf:.02,clr:.08,lk:.60,bf:3900,br:1900,hb:2300,Ie:.16,Iw:1.2,lag:.28,na:.5,pre:15,lock:.03,eb:18,launch:2600,
C:[[0,90],[1000,240],[1300,400],[5000,400],[5800,370],[6400,320],[7000,250]]}
CARS[3].ph={m:1375,wf:.50,h:.47,t:1.50,I:1950,mu:1.10,sy:.135,rf:.60,clf:.05,clr:.12,lk:.82,bf:3300,br:1700,hb:3000,Ie:.15,Iw:1.1,lag:.42,na:.38,pre:120,lock:.55,eb:20,launch:3400,
C:[[0,110],[1000,185],[1500,235],[2000,290],[2500,365],[3000,480],[3500,570],[4000,586],[4500,580],[5000,500],[5500,500],[6000,480],[6500,484],[7000,392],[7500,300],[8000,100]]}
for(let i of [0,1,3])CARS[i].ph.T=pch(CARS[i].ph.C)
// drift: ręczny w skręcie, gaz w ostrym zakręcie albo uślizg z gazem. Kierownica ustala kąt, kontra prostuje albo przerzuca auto na drugą stronę
// raz zaczęty drift trwa, dopóki auto naprawdę jedzie bokiem: puszczenie gazu, skrętu albo hamulec nie oddają przyczepności od razu
function drift(c,k,dt,gas,rev){let V=hypot(c.u,c.v),b=c.u>.5?atan2(c.v,c.u):0,ok=c.tc!==false&&!rev&&c.u>.5&&V>2.6&&abs(b)<1.5,st=abs(k.st),was=(c.df||0)>.3;c.dq=ok&&gas>.6&&st>.6&&V<28?(c.dq||0)+dt:0
let on=ok&&(k.hb&&st>.3||abs(b)>.2&&gas>.3&&V>5||c.dq>.3||was&&abs(b)>.1&&V>3.5)&&!(c.brk>.5&&!was),d=c.df||0;d+=((on?1:0)-d)*(1-Math.exp(-dt*(on?7:gas<.1||c.brk>.5?3:1.8)));if(!ok)d*=Math.exp(-dt*4)
if(abs(b)>.09)c.dd=-Math.sign(b);else if(st>.3)c.dd=Math.sign(k.st);c.dd||=1;c.di=(c.di||0)+(k.st*c.dd-(c.di||0))*(1-Math.exp(-dt*5))
// kąt bez trzymania skrętu: z gazem zostaje, bez gazu powoli się domyka, kontra domyka go szybko
let a=clamp(-b*c.dd,0,.75);if(st>.2&&k.st*c.dd>0)c.dh=a;else c.dh=min(c.dh||0,a+.06)*Math.exp(-dt*(k.st*c.dd<-.2?3.2:c.brk>.3?1.6:.22+(1-gas)*1.2))
let w=clamp((.09+.58*c.di)*(.62+.38*gas)+(k.hb?.14:0),-.25,.85)*clamp(1.35-V/85,.55,1)*clamp(V/9,.5,1);c.dT=k.st*c.dd<-.2?w+c.dh*.5:max(w,c.dh);c.dm=max(d,(c.dm||0)-dt*.8);return c.df=d<.01?0:d}
const TB=2.32,TCx=1.35,SX0=.09
function carStep(c,k,dt){let s=c.s,p=s.ph;if(k.ai||!p)return carStepAI(c,k,dt)
let W=c.wh;if(!W||c.wt!==1){let q=c.u/s.rr;W=c.wh=[c.u/s.rf,c.u/s.rf,q,q];c.wt=1;c.fy=[0,0,0,0];c.bo=0;c.axp=c.ayp=0}
let m=p.m,lf=s.wb*(1-p.wf),lr=s.wb*p.wf,xo=lf-s.wb/2,esc=c.tc!==false&&!k.hb,n=Math.ceil(dt*500),h=dt/n,f=dir(c.a),rx=cos(c.a),rz=-sin(c.a)
// gaz zawsze napędza do przodu, także w locie bokiem i tyłem; wsteczny włącza się dopiero, gdy auto naprawdę stoi
if(k.th>0)c.rev=false;else if(k.th<0&&abs(c.u)<1.2&&(abs(c.v)<1.5||c.rev)&&!(abs(W[2])*s.rr>4))c.rev=true
let rev=c.rev,gas=rev?max(0,-k.th):max(0,k.th),brk=rev?max(0,k.th):max(0,-k.th);c.gas=gas;c.brk=brk
let df=drift(c,k,dt,gas,rev),dm=c.dm||0,mk=dm*.24,side=!rev&&hypot(c.u,c.v)>2.5?clamp((abs(atan2(c.v,max(c.u,.01)))-.3)/.4,0,1):0,sg_=min(1,abs(k.st)*gas),spin=k.bo?3:.04+sg_*.2*clamp(1.6-abs(c.u)/22,0,1)+gas*.3*clamp(1-abs(c.u)/7,0,1)+max(df*.75,side*1.15*gas)
let su=[0,1,2,3].map(i=>{let a=i<2?s.wb/2:-s.wb/2,b=(i%2?.5:-.5)*p.t;return rideSurf(c.x+f.x*a+rx*b,c.z+f.z*a+rz*b)?1:.52}),off=su.filter(v=>v<1).length
let slope=(height(c.x+f.x*1.5,c.z+f.z*1.5)-height(c.x-f.x*1.5,c.z-f.z*1.5))/3
// skrzynia: automat patrzy na prędkość auta, nie na buksujące koła
let gr=s.gears,rw=abs(W[2]+W[3])/2*9.549,rv=abs(c.u)/s.rr*9.549;c.shiftT=max(0,c.shiftT-dt);c.gear=clamp(c.gear,1,gr.length)
if(!c.shiftT&&!rev){if(c.man){let g=clamp(c.gear+(k.sh||0),1,gr.length);if(g>c.gear||g<c.gear&&rv*gr[g-1]<s.red*1.02){c.gear=g;c.shiftT=s.shift;c.shifted=1}}
else if(df>.3&&(c.gh=(c.gh||0)-dt)>0){}
else if(rw*gr[c.gear-1]>s.red*.975&&c.gear<gr.length&&rv*gr[c.gear]>s.red*(df>.3?.5:.42)){c.gear++;c.gh=.7;c.shiftT=s.shift;c.shifted=1}
else if(c.gear>1&&rv*gr[c.gear-2]<s.red*(gas>.6?.80:brk?.62:.46)&&!(df>.3&&rw*gr[c.gear-1]>s.red*.42)){c.gear--;c.gh=.7;c.shiftT=s.shift*.7}}
if(rev)c.gear=1
let R=[s.rf,s.rf,s.rr,s.rr],ws=0,tcn=0,al=[0,0],Fz0=m*G9/4
for(let q=0;q<n;q++){let u=c.u,v=c.v,w=c.w,av=abs(u),V2=hypot(u,v)
// kierownica: pełny skręt klawiszem to najlepszy kąt opony, w poślizgu kontra pomaga
let be=av>4?atan2(v+lf*w*.4,av):0,lk=p.lk+df*.14,mx=min(p.lk,Math.atan(s.wb*p.mu*G9/max(V2*V2,1))+p.sy*(esc?.75:1)),want=clamp(k.st*mx+be*(esc?.75+.15*df:.9),-lk,lk),rate=((k.st?3.3:4.8)+df*4.5)/(1+V2*.010);c.st+=clamp(want-c.st,-rate*h,rate*h)
let aF=p.clf*u*u,aR=p.clr*u*u,lo=m*c.axp*p.h/s.wb,la=m*c.ayp*p.h/p.t,FF=max(0,m*G9*lr/s.wb-lo+aF)/2,FR=max(0,m*G9*lf/s.wb+lo+aR)/2,Z=[FF-la*p.rf,FF+la*p.rf,FR-la*(1-p.rf),FR+la*(1-p.rf)]
for(let i of [0,2]){let a=Z[i],b=Z[i+1];if(a<0){Z[i+1]=b+a;Z[i]=0}if(b<0){Z[i]=a+b;Z[i+1]=0}}
// silnik
let G=gr[c.gear-1]*(rev?.95:1),wa=(W[2]+W[3])/2,rpmW=max(0,(rev?-wa:wa)*G*9.549),la_=900+gas*(p.launch-900),on=!c.shiftT,eng=on&&rpmW>la_-150,tg=on?max(rpmW,la_):max(900,c.rpm-9000*h);c.rpm+=(min(s.red*1.02,tg)-c.rpm)*(1-Math.exp(-h*30))
let sp=clamp((c.rpm-1100)/1900,0,1);c.bo+=(gas*sp-c.bo)*h/(c.bo<gas*sp?p.lag:.12)
let lim=c.rpm>s.red||rev&&av>11?0:1,Te=on?p.T(c.rpm)*(p.na+(1-p.na)*c.bo)*gas*lim*(1+df*.45):0;if(p.E&&on&&lim)Te+=min(p.E[0],p.E[1]*9.549/max(c.rpm,900))*gas
let Tb=on&&rpmW>1000?p.eb*rpmW/1000*(1-gas):0,Td=(Te*.90-Tb)*G*(rev?-1:1)/2,I2=p.Iw+(eng?p.Ie*G*G/2:0)
let dl=clamp((W[2]-W[3])*420,-(p.pre+p.lock*abs(Td)),p.pre+p.lock*abs(Td)),X=0,Y=0,M=0
for(let i=0;i<4;i++){let F=i<2,x=F?lf:-lr,y=(i%2?-.5:.5)*p.t,vx=u-w*y,vy=v+w*x,cs=F?cos(c.st):1,sn=F?sin(c.st):0,vl=vx*cs+vy*sn,vs=-vx*sn+vy*cs,r=R[i],N=Z[i],mu=p.mu*su[i]*(F?1+df*.12:1-mk)*clamp(1.09-.09*N/Fz0,.72,1.15),mN=mu*N+1,de=max(abs(vl),3)
let left=Math.sqrt(max(.09,1-min(1,abs(c.fy[i])/mN)**2)),t=0,J=F?p.Iw:I2,b=brk*(F?p.bf:p.br)+(F&&gas&&!rev&&u<-1?gas*p.bf*.7:0)
if(!F){t=Td+(i===2?-dl:dl);if(c.tc!==false&&Te){let sl=((rev?-1:1)*(W[i]*r-vl))/de-spin,q2=mN*r*(left+(1-left)*max(df,spin>1?1:sg_*.6))*(.96+spin*.8)*clamp(1.9-sl*9,0,1);if(abs(t)>q2)tcn++;t=clamp(t,-q2,q2)}if(k.hb)b+=p.hb;if(k.bo)b=0}else if(k.bo)b=p.bf*2
if(b&&!k.bo&&!(k.hb&&!F)&&V2>2)b=min(b,mN*r*left*.97*clamp(1.9-(vl-W[i]*r)/de*Math.sign(vl)*9,0,1))
let sx=(W[i]*r-vl)/de,sy=vs/de,rho=hypot(sx/SX0,sy/p.sy)+1e-6,P=mN*sin(TCx*Math.atan(TB*rho))/rho,kx=P/SX0,D=J+h*kx*r*r/de
let o=(W[i]*J+h*(t+kx*vl/de*r))/D,d=h*b/D;o=abs(o)<=d?0:o-Math.sign(o)*d;W[i]=o
let fx=clamp(kx*(o*r-vl)/de,-mN,mN),fy=-P/p.sy*sy;c.fy[i]=fy;let bx=fx*cs-fy*sn,by=fx*sn+fy*cs;X+=bx;Y+=by;M+=x*by-y*bx
if(!F)ws=max(ws,abs(o*r-vl));al[F?0:1]=max(al[F?0:1]*.9,abs(atan2(vs,max(abs(vl),2))))}
let dr=s.k*u*av+m*G9*.012*Math.sign(u)*min(1,av)+off*.25*m*1.1*Math.sign(u)*min(1,av/2)
if(esc&&V2>4){let ref=clamp(u*Math.tan(c.st-be*.75)/s.wb,-p.mu*G9*.95/V2,p.mu*G9*.95/V2),e=ref-w,sl=abs(atan2(v,av));if(abs(e)>.05||sl>.09){M+=(1-dm)*clamp(e*p.I*5,-m*4.2,m*4.2);if(sl>.09)dr+=(1-dm)*(1-side*gas)*m*min(3,(sl-.09)*16)*Math.sign(u)}}
let px=0,py=0;if(df>.02&&V2>4&&u>0){let b=atan2(v,u),g=c.ayp/max(V2,5),q=clamp(g+3.4*(b+c.dT*c.dd),-2.7,2.7);M+=p.I*df*clamp(7*(q-w),-17,17);let z=df*gas*1.5*(1+1.2*clamp(1-V2/9,0,1))*clamp((34-V2)/8,0,1);px=z*u/V2;py=z*v/V2;let y=df*c.dd*max(0,c.di)*(.4+.6*gas)*5.2*clamp(V2/14,.3,1);px-=y*v/V2;py+=y*u/V2}
let ax=(X-dr)/m-G9*slope+px,ay=Y/m+py;c.u+=(ax+w*v)*h;c.v+=(ay-w*u)*h;c.w+=M/p.I*h
let kf=1-Math.exp(-h*14);c.axp+=(X/m-c.axp)*kf;c.ayp+=(ay-c.ayp)*kf;c.ax+=(ax-c.ax)*h*9;c.ay+=(-ay-c.ay)*h*9
if(V2<.6&&!gas){let q2=1-Math.exp(-h*(brk||k.hb?20:4));c.u-=c.u*q2;c.v-=c.v*q2;c.w-=c.w*q2}
c.a+=c.w*h;let sa=sin(c.a),ca=cos(c.a),vo=c.v+c.w*xo;c.x+=(-sa*c.u-ca*vo)*h;c.z+=(-ca*c.u+sa*vo)*h}
c.tcA=tcn>n*.5;{let q=ws>1?min(14,ws):0;c.ws=q>.01||(c.ws||0)>.3?(c.ws||0)+(q-(c.ws||0))*(1-Math.exp(-dt*(q>(c.ws||0)?14:6))):0}c.lock=!!k.hb&&abs(c.u)>2;c.slip=hypot(c.u,c.v)>4?max(al[1],al[0]*.7):0;c.yr=0;c.x=clamp(c.x,-955,955);c.z=clamp(c.z,-955,955)}
