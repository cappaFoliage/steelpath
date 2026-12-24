// ===== ZALEW: strome brzegi, tama, ściana krzaków, topienie =====
const DAM={x:606.5,z:-291.3,d:[.6,.8],n:[-.8,.6],y:4.35}
// zmiana siatki terenu przy wczytaniu mapy (identyczna u wszystkich graczy)
function lakeCarve(E){let w=E.wat[2],p=w?.p;if(!p||w.b[1]-w.b[0]<150)return;let g=E.gn,h=E.ws/2,near=(x,z)=>{let m=1e9;for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length],X=b[0]-a[0],Z=b[1]-a[1],t=clamp(((x-a[0])*X+(z-a[1])*Z)/(X*X+Z*Z||1),0,1);m=min(m,hypot(a[0]+X*t-x,a[1]+Z*t-z))}return m},st=(x,z)=>E.str.some(s=>{for(let i=1;i<s.p.length;i++){let a=s.p[i-1],b=s.p[i],X=b[0]-a[0],Z=b[1]-a[1],t=clamp(((x-a[0])*X+(z-a[1])*Z)/(X*X+Z*Z||1),0,1);if(hypot(a[0]+X*t-x,a[1]+Z*t-z)<7)return true}return false}),road=(x,z)=>E.rr.some(r=>r.p.some(q=>hypot(q[0]-x,q[1]-z)<14))
for(let j=0;j<g;j++)for(let i=0;i<g;i++){let x=i*E.c-h,z=j*E.c-h,k=j*g+i;if(x<w.b[0]-20||x>w.b[1]+20||z<w.b[2]-20||z>w.b[3]+20)continue;let q=near(x,z),u=(gInside(p,x,z)?-q:q)+.9,v=w.y+clamp(u*.62,-4,1.25);if(u<.9)E.H[k]=v;else if(q<8&&!st(x,z)&&!road(x,z))E.H[k]=max(E.H[k],v)
let X=x-DAM.x,Z=z-DAM.z,a=X*DAM.d[0]+Z*DAM.d[1],c=X*DAM.n[0]+Z*DAM.n[1];if(abs(a)<12&&abs(c)<7.5)E.H[k]=DAM.y}}
function lakeBuild(put,at){if(!GEO?.pl)return;let G=new Geo,A=atan2(DAM.d[1],DAM.d[0]),cn=NATW[3],dk=col(.03,.03,.032),rl=col(.16,.19,.18),y=DAM.y;G.at(DAM.x,0,DAM.z,A)
// układ: x wzdłuż ścieżki, z w dół rzeki
G.box(0,y-.5,0,17,.56,4.8,LAY.concrete,cn);G.box(0,y-3.4,-2.75,17,3.52,.7,LAY.concrete,cn.clone().multiplyScalar(.85));G.box(0,y-3.4,2.65,17,3.42,.5,LAY.concrete,cn.clone().multiplyScalar(.9));for(let s of [-1,1])G.box(s*8.3,y,-2.75,.5,.5,.8,LAY.concrete,cn)
// wlot z zasuwą i ramą wyciągu
G.box(0,y-2.6,-4.9,5.6,2.66,3.8,LAY.concrete,cn);for(let s of [-1,1]){G.box(s*1.5,y,-5.9,.3,2.5,.3,LAY.concrete,cn);G.box(s*2.7,y-.2,-4.9,.35,.75,3.8,LAY.concrete,cn)}G.box(0,y+2.4,-5.9,3.5,.28,.45,LAY.concrete,cn);G.box(0,y-1.2,-6.75,2.7,2.1,.12,LAY.metal,col(.10,.12,.11));for(let s of [-.35,.35])G.box(s,y+.8,-6.6,.07,1.9,.07,LAY.metal,dk);G.at(DAM.x,0,DAM.z,A);G.tube(0,y+2.68,-5.9,.05,.05,.35,LAY.metal,dk,8);G.tube(0,y+3.0,-5.9,.36,.36,.05,LAY.metal,col(.30,.05,.03),16)
// zrzut po stronie rzeki: mury boczne schodzą razem ze skarpą
for(let s of [-1,1])for(let i=0;i<7;i++){let c=3.3+i*1.5,[wx,wz]=[DAM.x+DAM.d[0]*s*2.3+DAM.n[0]*c,DAM.z+DAM.d[1]*s*2.3+DAM.n[1]*c],g=geoH(wx,wz);G.box(s*2.3,g-1.2,c,.4,1.95-i*.08,1.56,LAY.concrete,cn)}
G.quad([-1.3,y-1.5,2.92],[1,0,0],[0,1,0],2.6,1.2,LAY.flat,col(.012,.016,.016))
// balustrada z rur po obu stronach
for(let z of [-2.2,2.2])for(let i=0;i<=8;i++){let x=-8+i*2;G.box(x,y,z,.07,1.12,.07,LAY.metal,rl);if(i<8)for(let h of [.55,1.06])G.box(x+1,y+h,z,2,.055,.055,LAY.metal,rl)}
let m=G.part(worldMat,G.I);m.castShadow=m.receiveShadow=true;let cs=cos(A),sn=sin(A);for(let z of [-2.35,2.35])sgAdd({x:DAM.x+DAM.n[0]*z,z:DAM.z+DAM.n[1]*z,w:8.3,d:.1,rot:true,cos:cs,sin:sn,low:1})
// ściana krzaków po prawej stronie ścieżki, od ulicy aż do rzeki
let P=GEO.ex.filter(e=>e.k===6).map(e=>e.p).find(p=>p.some(q=>hypot(q[0]-605,q[1]+294)<6));if(!P)return;P=P.slice();if(P[0][1]>P.at(-1)[1])P.reverse();let acc=0;for(let i=1;i<P.length;i++){let [a,b]=P[i-1],[c,d]=P[i];if(d>-297)break;let L=hypot(c-a,d-b),ux=(c-a)/L,uz=(d-b)/L;for(;acc<L;acc+=.95){let X=a+ux*acc,Z=b+uz*acc;for(let r=0;r<5;r++){let o=2.7+r*1.25+range(-.2,.2),t=range(-.3,.3),x=X-uz*o+ux*t,z=Z+ux*o+uz*t;if(at(x,z)&13||inSolid(x,z,.6))continue;plant(rand()<.62?'bushA':'bushB',x,z,(r===0?1.9:r<4?2.7:2.2)*range(.85,1.18),new T.Color(range(.5,.78),range(.66,.9),range(.38,.52)))}}acc-=L
sgAdd({x:(a+c)/2-uz*4.4,z:(b+d)/2+ux*4.4,w:L/2,d:1.5,rot:true,cos:ux,sin:uz,low:1})}}
// ---- topienie: woda nad pokrywą silnika gasi silnik, po 10 sekundach załoga nie żyje
const DRT=10;let waterEye=false
function drownStep(dt){if(!GEO)return;for(let o of [me,...bots]){if(!(o.hp>0)||o.wait){o.drw=0;continue}let w=geoWater(o.x,o.z),d=w?w.y-o.body.position.y:0,mine=o.own||o.ai&&(!pvp||NET.host)||!pvp;o.wd_=d
if(d>.35){let k=Math.exp(-dt*min(2.6,d*1.1));if(o.own){speed*=k;if(d>o.fit.deck+.15)speed*=Math.exp(-dt*4)}else o.sp=(o.sp||0)*k;let v=abs(o.own?speed:o.velocity||o.sp||0);if(v>1.2&&dist(o,me)<200&&Math.random()<dt*30)emit(0,V(o.x+R(-1.8,1.8),w.y+.15,o.z+R(-1.8,1.8)).addScaledVector(dir(o.a),R(-3,3.6)),V(R(-1.5,1.5),R(1,3)*min(1,v/6),R(-1.5,1.5)),{s0:.3,s1:R(1,2.2),life:R(.4,1),c:0xb9c4c6,a:.35,dr:1.2})}
if(d>o.fit.deck+.15){o.drw=(o.drw||0)+dt;if(dist(o,me)<120&&Math.random()<dt*22)emit(0,V(o.x+R(-1,1),w.y+.05,o.z+R(-1.6,1.6)),V(0,R(.3,.9),0),{s0:.12,s1:R(.4,.9),life:R(.4,.9),c:0xc9d4d6,a:.4,dr:1});if(o.drw>DRT&&mine&&!(o.own&&!pvp&&DEV.god)&&!(o.drS>age)){o.drS=age+3;if(pvp)o.ai?NET.hostMsg({t:'sink'},o.id):NET.send({t:'sink'});else{o.hp=0;kill(o);if(o.own)tell('Czołg utonął')}}}else o.drw=max(0,(o.drw||0)-dt*2.5)}
// zniszczony czołg opada na dno po cichu
}
const drownIn=()=>me.hp>0&&me.drw>0&&me.wd_>me.fit.deck?max(0,Math.ceil(DRT-me.drw)):null
