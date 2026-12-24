// ===== WJAZD NAD ZALEWEM: płot, żywopłot, brama i siatka według nagrania =====
// układ: u wzdłuż ulicy na wschód, v od osi jezdni w głąb działki
const YD={o:[536.6,-414.9],a:-.362,g0:12.9,g1:16.9,seg:[],m:null}
const yw=(u,v)=>{let c=cos(YD.a),s=sin(YD.a);return [YD.o[0]+u*c+v*s,YD.o[1]+u*s-v*c]}
// ganek z drzwiami i schodami przy domu; rysowany razem z domem, więc wali się razem z nim
function yardPorch(G,B){let [x,z]=yw(11.6,18.2),A=(X,Y,Z)=>G.at(X,Y,Z,YD.a);A(x,B.y,z);let f=2.3,wh=col(.50,.48,.44),dk=col(.035,.03,.028),st=NATW[3],rl=col(.10,.105,.11)
G.box(-.05,.62,f+.02,1.36,2.28,.05,LAY.flat,wh);G.quad([-.57,.66,f+.055],[1,0,0],[0,1,0],1.04,2.1,LAY.flat,col(.42,.40,.37));G.quad([-.2,1.35,f+.065],[1,0,0],[0,1,0],.3,1.1,LAY.win,period?col(1.5,1.3,1):NATW[6],0,0,true);G.box(.38,1.62,f+.08,.05,.2,.05,LAY.metal,dk);G.box(-.05,3.0,f+.5,2.3,.1,1.1,LAY.flat,dk)
for(let i=0;i<4;i++)G.box(-.05,-.6,f+.45+i*.3,1.9,1.18-i*.15,.92-i*.05,LAY.concrete,st)
for(let s of [-1,1]){for(let i=0;i<3;i++)G.box(s*.9-.05,.45-i*.17,f+.2+i*.55,.035,.95,.035,LAY.metal,rl);G.poly([[s*.9-.07,1.38,f+.2],[s*.9-.03,1.38,f+.2],[s*.9-.03,1.04,f+1.32],[s*.9-.07,1.04,f+1.32]],[[0,0],[.1,0],[.1,1],[0,1]],LAY.metal,rl)}
// czerwona rura spustowa na rogu
let [rx,rz]=yw(10.3,12.52);A(rx,B.y,rz);G.box(0,.2,.05,.11,B.rc[0].e-.3,.11,LAY.metal,col(.20,.045,.03));G.box(.05,-.1,.12,.16,.35,.2,LAY.metal,col(.20,.045,.03))}
function yardBuild(put){YD.seg=[];YD.m=null;if(!GEO?.pl)return;let G=new Geo,{g0,g1}=YD,VF=7.75,Y=(u,v)=>geoH(...yw(u,v)),J=(x,z)=>{let u=(x-YD.o[0])*cos(YD.a)+(z-YD.o[1])*sin(YD.a),v=(x-YD.o[0])*sin(YD.a)-(z-YD.o[1])*cos(YD.a);return [u,v]}
trees=trees.filter(t=>{let [u,v]=J(t.x,t.z);return !(u>-7&&u<38&&v>6.8&&v<10.5||u>g0-1.2&&u<g1+1.2&&v>6&&v<38)})
let at=(u,v,q=0)=>{let [x,z]=yw(u,v);G.at(x,geoH(x,z),z,YD.a+q)},conc=NATW[3].clone().multiplyScalar(.95),br=col(.135,.052,.034),gal=col(.46,.48,.49),gate=col(.25,.30,.34),mesh=col(.20,.21,.21)
// odcinek z własnym zakresem trójkątów: czołg może go zmieść
let seg=(u0,v0,u1,v1,fn)=>{let i0=G.I.length;fn();let [x0,z0]=yw(u0,v0),[x1,z1]=yw(u1,v1),l=hypot(x1-x0,z1-z0)||1,s={x:(x0+x1)/2,z:(z0+z1)/2,w:l/2,d:.1,rot:true,cos:(x1-x0)/l,sin:(z1-z0)/l,low:1};sgAdd(s);YD.seg.push({rg:[[i0,G.I.length]],s,up:true,y:1})}
let post=(u,v,h,w,c,l)=>{at(u,v);G.box(0,-.6,0,w,h+.6,w,l,c)}
let line=(y0,y1,L,h,t,d,c,l)=>{let a=y0+h,b=y1+h;for(let e of [1,-1])G.poly(e>0?[[0,a,d/2],[L,b,d/2],[L,b+t,d/2],[0,a+t,d/2]]:[[L,b,-d/2],[0,a,-d/2],[0,a+t,-d/2],[L,b+t,-d/2]],[[0,-h],[L,-h],[L,-h-t],[0,-h-t]],l,c);G.poly([[0,a+t,d/2],[L,b+t,d/2],[L,b+t,-d/2],[0,a+t,-d/2]],[[0,0],[L,0],[L,d],[0,d]],l,c)}
// płot ze sztachet na betonowej podmurówce, słupki z betonu
{let u0=-5.6,n=6,L=(g0-u0)/n;for(let i=0;i<n;i++){let a=u0+i*L;seg(a,VF,a+L,VF,()=>{let ya=Y(a,VF),yb=Y(a+L,VF),[x,z]=yw(a,VF);post(a,VF,1.5,.2,conc,LAY.concrete);G.at(x,ya,z,YD.a);let e=yb-ya;line(-.5,e-.5,L,0,.78,.16,conc,LAY.concrete);line(0,e,L,.5,.045,.03,br,LAY.metal);line(0,e,L,1.3,.045,.03,br,LAY.metal);let m=Math.round((L-.2)/.125);for(let j=1;j<m;j++){let t=.1+(L-.2)*j/m;G.box(t,e*t/L+.32,.03,.042,1.16,.018,LAY.metal,br)}})}}
// brama: dwa skrzydła otwarte do środka, pręty z grotami, górą po łuku
for(let s of [0,1]){let u=s?g1:g0,q=s?1.70:1.42,W=(g1-g0)/2-.12;let [hx,hz]=yw(u,VF),[ex_,ez]=[hx+cos(YD.a-q)*W,hz+sin(YD.a-q)*W],E=J(ex_,ez);seg(u,VF,E[0],E[1],()=>{post(u,VF,1.55,.13,gal,LAY.metal);G.box(0,.95,0,.17,.03,.17,LAY.metal,gal);G.at(hx,Y(u,VF)+.06,hz,YD.a-q);let top=t=>1.12+.26*sin(t/W*PI/2)*(1);for(let [a,b] of [[.12,.16],[W-.04,W]]){G.box((a+b)/2,0,0,.05,top(b)+.1,.05,LAY.metal,gate)}
for(let h of [.12,.62])G.box(W/2+.06,h,0,W-.12,.045,.03,LAY.metal,gate);for(let k of [0,-.2])for(let i=0;i<8;i++){let a=.12+(W-.12)*i/8,b=.12+(W-.12)*(i+1)/8,ya=top(a)+k,yb=top(b)+k;for(let f of [1,-1]){let p=[[a,ya,.016*f],[b,yb,.016*f],[b,yb+.04,.016*f],[a,ya+.04,.016*f]];G.poly(f>0?p:[p[1],p[0],p[3],p[2]],[[0,0],[.2,0],[.2,.1],[0,.1]],LAY.metal,gate)}}
for(let t=.27;t<W-.05;t+=.145){let h=top(t)+.13;G.box(t,.12,0,.024,h-.12,.024,LAY.metal,gate);G.tube(t,h,0,.03,.002,.12,LAY.metal,gate,5,false);G.tube(t,h-.02,0,.012,.03,.02,LAY.metal,gate,5,false)}
if(!s)for(let f of [1,-1])G.quad([f>0?W-.52:W-.24,.98,.03*f],[f,0,0],[0,1,0],.28,.2,LAY.flat,col(.55,.50,.30))})}
// siatka na betonowych słupkach, dalej wzdłuż ulicy i w głąb przy podjeździe
let net=(u0,v0,u1,v1)=>{let D=hypot(u1-u0,v1-v0),n=max(1,Math.round(D/2.6)),L=D/n,q=atan2(-(v1-v0),u1-u0);for(let i=0;i<n;i++){let a=[u0+(u1-u0)*i/n,v0+(v1-v0)*i/n],b=[u0+(u1-u0)*(i+1)/n,v0+(v1-v0)*(i+1)/n];seg(...a,...b,()=>{let ya=Y(...a),e=Y(...b)-ya,[x,z]=yw(...a);post(...a,1.62,.15,conc,LAY.concrete);if(i===n-1)post(...b,1.62,.15,conc,LAY.concrete);G.at(x,ya,z,YD.a+q);for(let h of [.08,.75,1.42])line(0,e,L,h,.012,.012,mesh,LAY.metal)
let H=1.36,p=.13,r=.0045;for(let s of [1,-1])for(let t=-H;t<L;t+=p){let t0=max(0,t),t1=min(L,t+H);if(t1-t0<.03)continue;let X=v=>s>0?v:L-v,y=v=>.07+v-t+e*X(v)/L,P=[[X(t0),y(t0)-r,0],[X(t1),y(t1)-r,0],[X(t1),y(t1)+r,0],[X(t0),y(t0)+r,0]],uv=[[0,0],[1,0],[1,.02],[0,.02]];G.poly(P,uv,LAY.metal,mesh);G.poly([P[1],P[0],P[3],P[2]],uv,LAY.metal,mesh)}})}}
net(g1+.25,VF,37.5,VF);net(g1+.9,VF+2.6,g1+.9,33)
// znak zakazu wyprzedzania przed płotem, przodem do jadących od wschodu
{let u=-1.2,v=7.2;at(u,v);G.tube(0,-.4,0,.032,.032,3.05,LAY.metal,col(.42,.43,.43),10);let [x,z]=yw(u,v),y=geoH(x,z)+2.35,disc=(r0,d,c,back)=>{let F=[];for(let i=0;i<28;i++){let t=i/28*6.2832;F.push([sin(t)*-r0,cos(t)*r0,d])}G.poly(back?F.reverse():F,F.map(()=>[0,0]),LAY.flat,c)};G.at(x,y,z,YD.a-PI/2);let f=p=>G.poly(p.map(([a,b])=>[a,b,.052]),p.map(()=>[0,0]),LAY.flat,cc),cc;disc(.36,-.035,col(.30,.31,.31),true);disc(.36,.04,col(.46,.018,.018));disc(.30,.045,col(.66,.66,.64))
for(let [o,k] of [[-.125,col(.46,.018,.018)],[.125,col(.012,.012,.012)]]){cc=k;f([[o-.1,-.05],[o+.1,-.05],[o+.1,.02],[o-.1,.02]]);f([[o-.085,.02],[o+.085,.02],[o+.058,.085],[o-.058,.085]]);for(let s of [-1,1])f([[o+s*.075-.02,-.085],[o+s*.075+.02,-.085],[o+s*.075+.02,-.05],[o+s*.075-.02,-.05]])}}
// żywopłot z rdzawymi liśćmi i trawa pod siatką
let hed=b=>b?new T.Color(range(.42,.55),range(.40,.50),range(.42,.5)):new T.Color(range(.95,1.2),range(.42,.55),range(.34,.44));for(let u=-5.4;u<g0-1;u+=.85)for(let [v,h] of [[8.75,2.1],[9.75,2.8]]){let b=rand()<.3;plant(b?'bushB':'bushA',...yw(u+range(-.15,.15),v+range(-.12,.12)),h*range(.94,1.08),hed(b))};for(let v=11;v<12.2;v+=.9)plant('bushA',...yw(11.3,v),range(1,1.25),new T.Color(.95,.9,.5))
let rg=reedGeo();for(let u=g1+.6;u<37;u+=.22){let [x,z]=yw(u,VF-.05+range(-.45,.4)),s=range(.35,.62);put(rg,[0x9a8b58,0x8b8450,0xa89a68][rand()*3|0],x,geoH(x,z),z,s,s*range(.8,1.25),s,range(-.08,.08),range(0,6.28))}
let m=G.part(worldMat,G.I);YD.m=m;m.castShadow=m.receiveShadow=true}
// czołg przejeżdża przez płot: odcinek znika, zostają odłamki
function segGone(g){if(!g.up)return;g.up=false;sgDel(g.s);let m=g.y?YD.m:YD.m2,x=m.geometry.index;for(let [a,b] of g.rg){x.array.fill(0,a,b);x.addUpdateRange(a,b-a)}x.needsUpdate=true;let y=geoH(g.s.x,g.s.z);for(let i=0;i<14;i++){let t=R(-1,1)*g.s.w;if(brkM)brickBit(V(g.s.x+g.s.cos*t,y+R(.2,g.h||1.2),g.s.z+g.s.sin*t),rv(2.2,1.5).add(V(0,1.5,0)),R(.05,.16),new T.Color(.2,.17,.15));if(i<4)puff(V(g.s.x+g.s.cos*t,y+.5,g.s.z+g.s.sin*t),rv(.8,.5),R(.4,.9),0x9a9080,1.2)}}
function yardStep(){if(!YD.m||!GEO?.pl||level<5||ride_)return;for(let o of [me,...bots]){if(!o.hp||o.wait||o.x<210||o.x>900||o.z>-240)continue;let T_=null;for(let g of YD.seg){if(!g.up||abs(g.s.x-o.x)>9||abs(g.s.z-o.z)>9||!mtv(T_||=tankRect(o,o.x,o.z),g.s))continue;segGone(g);if(o.own){speed*=.94;shake=max(shake,.06)}}}}
// wybuch też zmiata płot, barierkę i słup
function segBlast(x,z,r){if(YD.m&&GEO?.pl&&!ride_)for(let g of YD.seg)if(g.up&&abs(g.s.x-x)<9&&abs(g.s.z-z)<9){let X=x-g.s.x,Z=z-g.s.z,u=max(0,abs(X*g.s.cos+Z*g.s.sin)-g.s.w);if(hypot(u,-X*g.s.sin+Z*g.s.cos)<r)segGone(g)}}
const yardIn=(x,z)=>{if(!GEO?.pl)return false;let c=cos(YD.a),s=sin(YD.a),X=x-YD.o[0],Z=z-YD.o[1],u=X*c+Z*s,v=X*s-Z*c;return u>-7&&u<39&&v>5&&v<34}
