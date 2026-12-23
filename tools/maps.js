// ===== WSZYSTKIE MAPY W OBU TRYBACH, STACJE PALIW, NAPRAWY =====
// ---- miasta dla czołgów: c i h to środek i połowa boku pola walki, hill = flaga
const CITY={
5:{c:[0,0],h:300,hill:[45,45],lv:{spawn:[45,262],goal:[-45,-225]},foes:[[45,90],[-45,30],[135,-45],[-135,-45],[-20,-135],[45,-200]]},
6:{c:[-120,-120],h:360,hill:[-88,-200],lv:{spawn:[-14,330],goal:[-88,-200]},foes:[[-26,132],[-215,2],[-85,-20],[-160,-330],[-253,-163],[-330,-300]]},
7:{c:[-150,520],h:360,hill:[-34,670],lv:{spawn:[-267,206],goal:[-34,670]},foes:[[-205,430],[-330,560],[-60,520],[98,696],[-167,769],[-58,798]]}}
Object.assign(LV[5],CITY[5].lv)
{let B=['Śródmieście nowego miasta. Oczyść ulice z 6 wozów i zajmij skrzyżowanie na północy.','Jedź ulicą od południa. Rozbij 6 wozów i zajmij rynek w Dobrodzieniu.','Zjedź od północy. Rozbij 6 wozów i zajmij centrum Hochdorfu.'],N=['Miasto i obwodnica','Dobrodzień','Hochdorf'];[5,6,7].forEach((l,i)=>{missions[l][0]=N[i];missions[l][1]=B[i];missions[l][4]=CITY[l].foes;let b=document.createElement('button');b.textContent=N[i];let q=document.createElement('span');q.textContent='6 wozów';b.append(q);b.onclick=()=>loadLevel(l);$('levels').append(b)})}
const inCity=(x,z,m=0)=>{let c=CITY[level];return !c||abs(x-c.c[0])<c.h+m&&abs(z-c.c[1])<c.h+m}
const onRoad=(x,z)=>{let n=NODES[nearNode(x,z)];return [n.x,n.z]}
// ---- mapy czołgowe dla aut: sieć ulic z tych samych dróg, które rysuje podłoże
const TNET={}
function netLink(R){ // wspólne węzły na skrzyżowaniach i tam, gdzie droga dochodzi do innej
for(let A of R)for(let B of R){if(A===B)continue;for(let i=1;i<A.p.length;i++)for(let j=1;j<B.p.length;j++){let [a,b]=A.p[i-1],[c,d]=A.p[i],[e,f]=B.p[j-1],[g,h]=B.p[j],D=(c-a)*(h-f)-(d-b)*(g-e);if(abs(D)<1e-6)continue;let t=((e-a)*(h-f)-(f-b)*(g-e))/D,u=((e-a)*(d-b)-(f-b)*(c-a))/D;if(t<-1e-6||t>1+1e-6||u<-1e-6||u>1+1e-6)continue
let q=[a+(c-a)*t,b+(d-b)*t],put=(P,k,p)=>{if(hypot(P[k-1][0]-p[0],P[k-1][1]-p[1])<4)P[k-1]=p;else if(hypot(P[k][0]-p[0],P[k][1]-p[1])<4)P[k]=p;else P.splice(k,0,p)};put(A.p,i,q);put(B.p,j,[...q])}}
for(let r of R){let o=[r.p[0]];for(let i=1;i<r.p.length;i++){let [a,b]=r.p[i-1],[c,d]=r.p[i],n=max(1,Math.round(hypot(c-a,d-b)/9));for(let k=1;k<=n;k++)o.push([a+(c-a)*k/n,b+(d-b)*k/n])}r.p=o.map(q=>q.map(v=>Math.round(v*10)/10))}return R}
const TRACE={
0:[{id:'t0a',name:'Przez wieś na wschód',laps:1,win:1500,pts:[[0,165],[0,-27],[195,-27]]},{id:'t0b',name:'Szosa północ-południe',laps:1,win:1500,pts:[[0,-165],[0,185]]}],
3:[{id:'t3a',name:'Pętla wokół grodu',laps:3,win:2500,pts:[[72,-34],[66,-62],[-34,-78],[-88,14],[-64,62],[-6,84],[48,72],[84,30]],closed:1},{id:'t3b',name:'Przez rynek',laps:1,win:1500,pts:[[4,165],[-4,28],[-14,-26],[-44,-165]]}],
4:[{id:'t4a',name:'Polna szosa',laps:1,win:1500,pts:[[2,175],[-14,50],[10,-50],[190,-61]]},{id:'t4b',name:'Do cegielni',laps:1,win:1500,pts:[[-190,60],[-14,50],[10,-50],[-2,-185]]}]}
const TTRAP={0:[[0,70],[90,-27]],3:[[84,30],[-88,14]],4:[[-14,50],[60,-64]]}
function tankNet(l){if(TNET[l])return TNET[l];let R=[],E=205,cut=p=>{let o=[];for(let i=0;i<p.length;i++){let [a,b]=p[i],out=max(abs(a),abs(b))>E;if(!out){o.push([a,b]);continue}let q=p[i+1]&&max(abs(p[i+1][0]),abs(p[i+1][1]))<=E?p[i+1]:p[i-1]&&max(abs(p[i-1][0]),abs(p[i-1][1]))<=E?p[i-1]:null;if(!q)continue;let t=max((E-abs(q[0]))/max(1e-6,abs(a)-abs(q[0])),0),u=max((E-abs(q[1]))/max(1e-6,abs(b)-abs(q[1])),0),k=min(abs(a)>E?t:9,abs(b)>E?u:9);o.push([q[0]+(a-q[0])*k,q[1]+(b-q[1])*k])}return o}
if(l<3){let A=[],B=[];for(let t=-E;t<=E;t+=10){A.push([l===1?0:sin(t*.042)*13,t]);B.push([t,-27-sin(t*.04)*6])}R=[{w:4,k:1,p:A},{w:4,k:1,p:B}]}
else{R=LV[l].roads.filter(r=>r.p.length>2||r.w<9).map(r=>({w:r.w,k:1,p:cut(r.p.map(q=>[...q]))}));if(l===3)R.push({w:6,k:1,p:[[-4,28],[24,-3],[-14,-26],[-32,4],[-4,28]]})}
netLink(R);let N=netOf(R.map(r=>({...r,n:''})));return TNET[l]={rw:540,rr:R,nodes:N,jn:N.filter(n=>n.j),pad:[9e4,9e4,9e4,9e4],surf:null}}
const tmSurf=(x,z)=>{let i=x+270|0,j=z+270|0;return i<0||j<0||i>539||j>539?0:surfMap[j*540+i]}
// fizyka i kolizje aut na mapie czołgowej
function tankRide(){SG=new Map;npReset();if(!surfMap){surfMap=TNET[level].surf=new Uint8Array(540*540);for(let j=0;j<540;j++)for(let i=0;i<540;i++){let x=i-269.5,z=j-269.5;surfMap[j*540+i]=rdist(x,z)<.3?1:level===3&&max(abs(x),abs(z))<125?2:0}}
nfInit();for(let b of solids)sgAdd(b);staTrees();for(let t of trees)if(t.h>3&&max(abs(t.x),abs(t.z))<262)sgAdd({x:t.x,z:t.z,w:.22,d:.22,rot:true,cos:1,sin:0,low:1,tree:t})
for(let t of props)if(t.fence&&t.pa!==undefined){t.h=1;sgAdd({x:t.x,z:t.z,w:1.1,d:.08,rot:true,cos:cos(t.pa),sin:-sin(t.pa),low:1,tree:t})}}
// ---- stacje paliw: prawdziwe miejsca z mapy, na pozostałych mapach przy głównej drodze
let STA=[]
const STAT={0:[[0,95]],1:[[0,-75]],2:[[0,95]],3:[[70,100]],4:[[20,-52]],5:[[400,-330],[-430,-30],[430,80]]}
function staSpot(px,pz,R,name){let b=null,m=1e9,cl=(x,z)=>{if(GEO){let v=GEO.at(x,z);if(v&12)return false}if(level<5&&(max(abs(x),abs(z))>215||props.some(t=>t.fence&&hypot(t.x-x,t.z-z)<3)))return false;return !solids.some(s=>abs(s.x-x)<s.w+s.d+2&&abs(s.z-z)<s.w+s.d+2&&(()=>{let c=s.rot?s.cos:1,n=s.rot?s.sin:0,X=x-s.x,Z=z-s.z;return abs(X*c+Z*n)<s.w+1&&abs(-X*n+Z*c)<s.d+1})())}
let near=[];for(let r of RR)for(let i=1;i<r.p.length;i++){let [a,c]=r.p[i-1],[d,e]=r.p[i];if(min(abs(a-px),abs(d-px))<R+60&&min(abs(c-pz),abs(e-pz))<R+60)near.push([a,c,d,e,r.w])}
let rd=(x,z)=>{let q=99;for(let [a,c,d,e,w] of near){let X=d-a,Z=e-c,k=clamp(((x-a)*X+(z-c)*Z)/(X*X+Z*Z||1),0,1);q=min(q,hypot(x-a-k*X,z-c-k*Z)-w)}return q}
for(let n of NODES){let D=hypot(n.x-px,n.z-pz);if(D>R||n.e.length!==2)continue;let [i,j]=n.e.map(e=>NODES[e[0]]),L=hypot(i.x-j.x,i.z-j.z)||1,tx=(i.x-j.x)/L,tz=(i.z-j.z)/L;for(let s of [-1,1]){let nx=-tz*s,nz=tx*s,o=n.w+(GEO?9.2:7.4),x=n.x+nx*o,z=n.z+nz*o,ok=true,lo=1e9,hi=-1e9;for(let u=-8;ok&&u<=8;u+=4)for(let v=-5;v<=9;v+=3.5){let X=x+tx*u+nx*v,Z=z+tz*u+nz*v;if(v>-5&&rd(X,Z)<.6||!cl(X,Z)){ok=false;break}let y=height(X,Z);lo=min(lo,y);hi=max(hi,y)}
if(!ok)continue;let c=D+(hi-lo)*30;if(c<m){m=c;b={x,z,a:atan2(tz*s,tx*s),nx,nz,n:name,own:1,W:n.w}}}}return b}
function staInit(){STA=[];let ch=GEO?.ch;if(GEO){for(let [x,z,n,cx,cz,a,W_,D_] of GEO.fuel){if(cx!==undefined){let q=NODES[nearNode(cx,cz)],l=hypot(q.x-cx,q.z-cz)||1;STA.push({x:cx,z:cz,a:W_>=D_?a:a+PI/2,n,L:max(W_,D_),nx:(cx-q.x)/l,nz:(cz-q.z)/l,q});continue}let s=staSpot(x,z,60,n);if(s)STA.push(s)}}
else for(let [x,z] of STAT[level]||[]){let s=staSpot(x,z,level<5?260:90,'');if(s)STA.push(s)}
if(!STA.length)return;let G=new Geo,D=GEO?new Drape:null,SI=[],wh=col(.62,.62,.6),dk=col(.05,.055,.06),rd=[col(.42,.05,.04),col(.04,.16,.30),col(.05,.22,.10),col(.45,.30,.03)]
STA.forEach((s,k)=>{let tn=s.n||'Paliwa',c=cos(s.a),i=sin(s.a),w=(u,v)=>[s.x+u*c-v*i,s.z+u*i+v*c],H=rd[/moya/i.test(tn)?1:/shell|ruedi/i.test(tn)?3:/agrola|bliska/i.test(tn)?2:/coop|eni|tamoil/i.test(tn)?0:k%4],Y=(u,v)=>height(...w(u,v)),low=(u,v,a,b)=>{let [x,z]=w(u,v);sgAdd({x,z,w:a,d:b,rot:true,cos:c,sin:i,low:1})}
let y=-1e9;for(let u of [-7,0,7])for(let v of [-4,0,4])y=max(y,Y(u,v));y=s.own?y:Y(0,0);s.y=y
if(s.own){if(D)D.poly([[-9.5,-8],[9.5,-8],[9.5,10],[-9.5,10]].map(q=>w(...q)),.045,[60,5,99,1]);G.at(s.x,y,s.z,s.a);G.box(0,4.6,0,14,.75,8.4,LAY.flat,wh);G.box(0,4.72,4.23,14.06,.5,.06,LAY.flat,H);G.box(0,4.72,-4.23,14.06,.5,.06,LAY.flat,H);for(let q of [-1,1])G.box(q*7.03,4.72,0,.06,.5,8.46,LAY.flat,H);for(let u of [-5.6,5.6]){G.box(u,-1,0,.32,5.7,.32,LAY.flat,wh);low(u,0,.18,.18)}
// budynek z kasą
let kz=7.9;G.box(0,-1.5,kz,8.4,4.9,3.4,LAY.plaster,col(.44,.43,.40));G.box(0,3.4,kz,8.8,.3,3.8,LAY.flat,H);G.quad([3.9,.25,kz-1.73],[-1,0,0],[0,1,0],5.2,2.4,LAY.win,period?col(2,2,2):NATW[6],0,0,true);G.quad([-1.9,.05,kz-1.73],[-1,0,0],[0,1,0],1.2,2.5,LAY.flat,dk)
let [x,z]=w(0,kz);if(GEO){let b={x,z,w:4.2,d:1.7,rot:true,cos:c,sin:i,y0:y,h:3.7};solids.push(b);sgAdd(b)}else{solidRot(x,z,8.4,3.4,3.7,s.a);sgAdd(solids.at(-1))}
if(period)G.quad([-6.4,4.58,3.6],[1,0,0],[0,0,-1],12.8,7.2,LAY.flat,col(.9,.88,.8))}
else if(D)D.poly([[-1,-1],[1,-1],[1,1],[-1,1]].map(q=>w(q[0]*(s.L/2+2.5),q[1]*7.5)),.045,[60,5,99,1])
let P=s.own?[-3,3]:s.L>18?[-5,0,5]:[-3.2,3.2]
for(let u of P){let [px,pz]=w(u,0);G.at(px,height(px,pz),pz,s.a);G.box(0,-.3,0,2.6,.46,1,LAY.concrete,NATW[3]);G.box(0,.1,0,.9,1.75,.46,LAY.flat,wh);G.box(0,1.62,0,.94,.34,.5,LAY.flat,H);for(let q of [-1,1]){G.box(0,1.05,q*.235,.6,.42,.02,LAY.flat,dk);G.box(.32,.55,q*.25,.09,.5,.09,LAY.flat,dk)}low(u,0,1.3,.5)}
// pylon z cenami przy drodze
let q=s.own?NODES[nearNode(s.x,s.z)]:s.q,t=[-s.nz,s.nx],best=null;for(let o of [2.4,3.2,4.4])for(let e of s.own?[-9,9]:[-13,13,-18,18]){let x=(s.own?s.x-s.nx*((s.W||3)+9.2):q.x)+s.nx*(q.w+o+.6)+t[0]*e,z=(s.own?s.z-s.nz*((s.W||3)+9.2):q.z)+s.nz*(q.w+o+.6)+t[1]*e;if(!best&&!inSolid(x,z,.8)&&!(GEO&&GEO.at(x,z)&13)&&rideSurf(x,z)!==1)best=[x,z]}
if(best){let [x,z]=best,yy=height(x,z),a=atan2(t[1],t[0]);G.at(x,yy,z,a);G.box(0,-.5,0,.3,5.6,1.7,LAY.flat,wh);G.box(0,4.1,0,.36,1,1.76,LAY.flat,H);sgAdd({x,z,w:.2,d:.9,rot:true,cos:cos(a),sin:sin(a),low:1})
let pr=ch?[['95','1.79'],['98','1.89'],['Diesel','1.86']]:[['95','6,19'],['98','6,89'],['ON','6,29']];for(let f of [-1,1]){let U=[-s.nx*f,-s.nz*f],ox=t[0]*f*.19*-1,oz=t[1]*f*.19*-1,N=[-U[1],U[0]];SI.push({t:tn,x:x+N[0]*.2,z:z+N[1]*.2,y:yy+4.3,w:1.6,h:.55,U,st:['#'+H.getHexString(),'#ffffff',0]});pr.forEach(([n,v],j)=>SI.push({t:n+'   '+v,x:x+N[0]*.2,z:z+N[1]*.2,y:yy+3.4-j*.62,w:1.5,h:.5,U,st:['#14171a','#ffd98a',0]}))}}})
G.build(worldMat,GEO?200:130);D?.build(roadMat());gSigns(SI)}
function staTrees(){if(STA.length)trees=trees.filter(t=>!STA.some(s=>abs(t.x-s.x)<13&&abs(t.z-s.z)<13))}
// ---- darmowa naprawa: start i restart wyścigu, restart jazdy, powrót po zatrzymaniu
const nfWorn=c=>(c.dmg||0)>.001||!!c.own||!!c.noLens||!!c.noTail||!!c.dead||(c.flat||[]).some(Boolean)||abs(c.pull||0)>.0001
function nfRepair(full=true){let c=RC;if(!c||!ride)return;if(nfWorn(c)){let k={};for(let q of ['rk','lap','done','slot','v','w','st','wt','rev','gear','rpm','heatM','bust'])if(c[q]!==undefined)k[q]=c[q];nfFix(c);Object.assign(RC,k)}if(full)RC.nos=1}
// ---- pociski i kamera kontra domy z pomiarów (bez tysięcy siatek kolizji)
function geoTrace(o,d,lim){let best=lim,S=new Set,h=hypot(d.x,d.z),n=Math.ceil(lim*h/14)+1;for(let i=0;i<=n;i++){let t=lim*i/n;for(let b of rideSolids(o.x+d.x*t,o.z+d.z*t))if(b.y0!==undefined)S.add(b)}
for(let b of S){let c=b.cos,s=b.sin,X=o.x-b.x,Z=o.z-b.z,px=X*c+Z*s,pz=-X*s+Z*c,dx=d.x*c+d.z*s,dz=-d.x*s+d.z*c,t0=0,t1=best;for(let [p,v,a,e] of [[px,dx,-b.w,b.w],[pz,dz,-b.d,b.d],[o.y,d.y,b.y0-3,b.y0+b.h]]){if(abs(v)<1e-7){if(p<a||p>e){t1=-1;break}continue}let u=(a-p)/v,w=(e-p)/v;if(u>w)[u,w]=[w,u];t0=max(t0,u);t1=min(t1,w);if(t0>t1)break}if(t0<=t1&&t0<best)best=t0}return best}
const tankSolids=(x,z)=>{if(level<5)return solids;let S=new Set;for(let i of [-7,7])for(let j of [-7,7])for(let b of rideSolids(x+i,z+j))if(!b.low)S.add(b);return S}
// ---- czołg przewraca latarnie, kosze i ławki
function cityStep(dt){if(level<5)return;for(let o of [me,...bots]){if(!o.hp||o.wait)continue;let v=o.own?speed:o.velocity??(o.vx0===undefined?0:hypot(o.x-o.vx0,o.z-o.vz0)/max(dt,.001));o.vx0=o.x;o.vz0=o.z;if(abs(v)<.5||dist(o,me)>260)continue;npHitCar({x:o.x,z:o.z,y:o.body.position.y,a:o.a,u:min(v,18),v:0,w:o.turnRate||0,fit:o.fit,s:{m:ph(o)[0]*1000},net:true})}npStep(dt)
if(hypot(farLight.target.position.x-me.x,farLight.target.position.z-me.z)>90)farAim(me.x,me.z)}
// wrogowie w kampanii jadą ulicami
let chT=0
function cityWay(o){if(level<5)return null;let n=performance.now();if(!chF||n>chT||chF.l!==level){chT=n+1500;chF={l:level,...flood(nearNode(me.x,me.z))}}let i=nearNode(o.x,o.z),j=chF.N[i];if(j<0)return null;let N=NODES[j],q=NODES[i];if(hypot(q.x-o.x,q.z-o.z)>9)N=q;return atan2(o.x-N.x,o.z-N.z)}
function citySpot(team){let C=CITY[level],[hx,hz]=C.hill,b=null,bs=-1e9;for(let i=0;i<400;i++){let n=NODES[Math.random()*NODES.length|0],d=hypot(n.x-hx,n.z-hz);if(!inCity(n.x,n.z,-25)||d<(NET.teams?130:40)||inSolid(n.x,n.z,3.5))continue;if(NET.teams&&(n.z-hz)*(team?-1:1)<40)continue;let m=200;for(let q of NET.players.values())if(q.s&&q.hp>0)m=min(m,hypot(q.s[0]-n.x,q.s[1]-n.z)*(NET.teams&&q.team===team?6:1));if(m<9)continue;m+=Math.random()*20;if(NET.teams)m-=abs(d-210)*.6;if(m>bs){bs=m;b=[n.x,n.z]}}return b||LV[level].spawn}
// ---- wybór trybu z menu pod Esc
$('smode').onclick=()=>ask('Wyjść do wyboru trybu?',loss(),'Wybór trybu',()=>{sysHide();if(pvp||NET.on)NET.leave();playing=false;hush();freeMouse();$('mp').hidden=true;$('kothm').hidden=true;$('endbox').hidden=true;if(ride||level>4||mode!=='intro')loadLevel(level>4||ride?0:level);splitOpen()})
function gridFree(P){let a=atan2(P[0].x-P[1].x,P[0].z-P[1].z),f=dir(a);for(let n=0;n<5;n++){let b=5+(n>>1)*8,s=(n%2?1:-1)*2.4,x=P[0].x-f.x*b+cos(a)*s,z=P[0].z-f.z*b-sin(a)*s;for(let q of solids){let r=q.w+q.d+2;if(abs(q.x-x)>r||abs(q.z-z)>r)continue;let c=q.rot?q.cos:1,i=q.rot?q.sin:0,X=x-q.x,Z=z-q.z;if(abs(X*c+Z*i)<q.w+1.6&&abs(-X*i+Z*c)<q.d+1.6)return false}}return true}
