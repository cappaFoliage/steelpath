# ===== WSZYSTKIE MAPY W OBU TRYBACH, STACJE, NAPRAWY: zaczepy =====
import re as _re
sub("// ===== EKRAN STARTOWY: czołgi albo auta =====\n",rd('tools/maps.js')+"// ===== EKRAN STARTOWY: czołgi albo auta =====\n")
# --- auta na mapach czołgowych
sub("let ride=false,RC=null,","let ride_=false,chF=null,ride=false,RC=null,")
sub("const RMAPS=[5,6,7]","const RMAPS=[0,1,2,3,4,5,6,7]")
sub("RMAPS.includes(+v)?+v:5","v!=null&&RMAPS.includes(+v)?+v:5")
sub("loadLevel(rmapOf(l));ride=true;","ride_=true;try{loadLevel(rmapOf(l))}finally{ride_=false}ride=true;")
sub("level=i;if(i>4)rideMap(i);else GEO=null;","level=i;if(i>4||ride_)rideMap(i);else GEO=null;")
sub("bots=pvp?[]:missions[i][4].map(([x,z],k)=>{","bots=pvp||ride_?[]:missions[i][4].map(([x,z],k)=>{if(i>4)[x,z]=onRoad(x,z);")
sub("yaw=speed=cruise=shake=red=timer=capture=age=0;","yaw=speed=cruise=shake=red=timer=capture=age=0;chF=null;if(i>4&&!ride_){npBuild();farAim(me.x,me.z);let n=nearNode(...L.spawn),F=flood(nearNode(...L.goal)),j=F.N[n];me.x=NODES[n].x;me.z=NODES[n].z;if(j>=0)me.a=yaw=atan2(NODES[n].x-NODES[j].x,NODES[n].z-NODES[j].z)}")
sub("me.u=-.53;pose(me)\nmode='intro'","me.u=i>4?me.a:-.53;pose(me)\nmode='intro'")
sub("rideBake(){if(surfMap)return;surfMap=new Uint8Array(1e6);","rideBake(){if(surfMap)return;surfMap=TOWN.surf=new Uint8Array(1e6);")
sub("const rideSurf=(x,z)=>{if(GEO)return geoSurf(x,z);","const rideSurf=(x,z)=>{if(GEO)return geoSurf(x,z);if(level<5)return tmSurf(x,z);")
sub("const rideY=(x,z)=>height(x,z)+","const rideY=(x,z)=>level<5?gY(x,z):height(x,z)+")
sub("mu=s.mu*(sf?1:.52),","mu=s.mu*(sf?level===2?.5:1:level===2?.40:.52),")
sub("rx*b,c.z+f.z*a+rz*b)?1:.52})","rx*b,c.z+f.z*a+rz*b)?level===2?.5:1:level===2?.40:.52})")
sub("off=su.filter(v=>v<1).length","off=su.filter(v=>v<(level===2?.45:1)).length")
sub("for(let [geometry,list] of batches){let q=geometry.clone();","if(ride_&&level<5)tankRide();\nfor(let [geometry,list] of batches){let q=geometry.clone();")
sub("let t={x:x+cos(a)*1.1,z:z-sin(a)*1.1,y,f:0,v:0,fence:true,","let t={pa:a,x:x+cos(a)*1.1,z:z-sin(a)*1.1,y,f:0,v:0,fence:true,")
sub("if(falling.length)falling=falling.filter(t=>{t.v+=dt*3*sin(t.f+.12)*2;t.f=min(t.top,t.f+t.v*dt);if(t.f>=t.top){","if(falling.length)falling=falling.filter(t=>{t.v+=dt*3*sin(t.f+.12)*2;t.f=min(t.top,t.f+t.v*dt);if(t.fence)t.set();if(t.f>=t.top){if(t.fence)return false;")
sub(":NODES[i].k===1));i=a[",":NODES[i].k===1&&(level>4||max(abs(NODES[i].x),abs(NODES[i].z))<120)));i=a[")
sub("TRAF.length<(tier?GEO?16:10:6)","TRAF.length<(level<5?4:tier?GEO?16:10:6)")
# --- wyścigi, stacje i naprawy
sub("function nfInit(){if(GEO){","function nfInit(){staInit();if(level<5){GARS=[];RACES=(TRACE[level]||TRACE[0]).map(r=>({...r,id:r.id+(level<3?level:'')}))}else if(GEO){")
sub("TRAPS=(GEO?GEO.traps:[[-820,-120]","GARS=GARS.filter(g=>{let s=STA.find(s=>hypot(s.x-g.x,s.z-g.z)<95);if(s)s.shop=1;return !s});for(let s of STA)GARS.push({x:s.x,z:s.z,r:9,f:1,shop:s.shop||level<5});\nTRAPS=(level<5?TTRAP[level]||TTRAP[0]:GEO?GEO.traps:[[-820,-120]")
sub("if(GEO)i+=(level-5)*100;","if(level!==5)i+=(level<5?level+3:level-5)*100;")
sub("lim:GEO?(nr_(n.x,n.z)?50:90):","lim:level<5?60:GEO?(nr_(n.x,n.z)?50:90):")
sub("nfMk.push(nfRing(g.x,g.z,0x2f9d57,4.4))","nfMk.push(nfRing(g.x,g.z,g.f?0x2f7fd0:0x2f9d57,g.f?6.4:4.4))")
sub("let g=GARS.find(g=>hypot(g.x-c.x,g.z-c.z)<5.5)","let g=GARS.find(g=>hypot(g.x-c.x,g.z-c.z)<(g.r||5.5))")
sub("nfAsk=null;if(!NR&&sp<4){","nfAsk=null;if(NR&&NR.t>0&&!NR.res&&sp<4){let g=GARS.find(g=>g.f&&hypot(g.x-c.x,g.z-c.z)<g.r);if(g&&nfCost(c))nfAsk={g,cost:nfCost(c)}}if(!NR&&sp<4){")
sub("function nfUse(){let a=nfAsk;if(NR){","function nfUse(){let a=nfAsk;if(NR&&a?.g){let p=min(NF.cash,a.cost);nfRepair();nfPay(-p,'Naprawa');rideSfx('bov',.6);nfAsk=null;return}if(NR){")
sub("else if(!a.cost&&!pvp)nfShop()","else if(!a.cost&&!pvp&&(!a.g.f||a.g.shop))nfShop()")
sub("pvp?'Auto jest sprawne':'Enter: warsztat i ulepszenia'","pvp||a.g.f&&!a.g.shop?'Auto jest sprawne':'Enter: warsztat i ulepszenia'")
sub("else if(nfAsk){let a=nfAsk","if(nfAsk&&(!NR||nfAsk.g)){let a=nfAsk")
sub("for(let g of GARS)dot(g,'#4cc27a',5);","for(let g of GARS)g.f?staDot(g,z,cx,cz,big,m):dot(g,'#4cc27a',5);")
sub("function nfMap(z,cx,cz,dot,big,m){","""function staDot(g,z,cx,cz,big,m){let a=(g.x-cx)*z,b=(g.z-cz)*z;if(!big){let l=hypot(a,b),q=m/2-10;if(l>q){if(l>q*2.2)return;a*=q/l;b*=q/l}}c.save();c.translate(a,b);if(!big)c.rotate(-yaw);c.fillStyle='#101211';c.fillRect(-8,-8,16,16);c.fillStyle='#2f7fd0';c.fillRect(-7,-7,14,14);c.fillStyle='#fff';c.fillRect(-4,-5,6,10);c.fillStyle='#2f7fd0';c.fillRect(-3,-4,4,3);c.strokeStyle='#fff';c.lineWidth=1.2;c.beginPath();c.moveTo(2,-2);c.lineTo(4.4,-.5);c.lineTo(4.4,3.6);c.stroke();c.restore()}
function nfMap(z,cx,cz,dot,big,m){""")
sub("function nfRace(i,ids=null,seedT=0){let r=RACES[i];nfEnd();","function nfRace(i,ids=null,seedT=0){let r=RACES[i];nfEnd();if(!ids||ids.includes(NET.id))nfRepair();")
sub("function rideReset(home){let c=RC;if(!c)return;if(NR&&","function rideReset(home){if(!RC)return;if(home||NR&&NR.t>0)nfRepair(home);let c=RC;if(NR&&")
sub("if(ride){rideReset(true);if(RP.on)chaseOff('');play()}","if(ride){let r=NR&&!NR.ids&&!NR.res?NR.i:-1;if(RP.on)chaseOff('');if(r<0)nfEnd();RP.grace=performance.now()+9000;play();r<0?rideReset(true):nfRace(r)}")
sub("sysHide();loadLevel(ride?0:level)})","sysHide();if(ride){playing=false;hush();freeMouse();rideLoad();$('menu').style.display='none';$('ridem').hidden=false;rideUi()}else loadLevel(level)})")
# --- czołgi w miastach
sub("ray.set(origin,d);ray.far=limit\n","ray.set(origin,d);ray.far=limit;let gl=GEO?geoTrace(origin,d,limit):limit\n")
sub("l=hit?hit.distance:limit\nfor(let t=.5;","l=hit?hit.distance:limit;if(gl<l){hit=null;l=gl}\nfor(let t=.5;")
sub("obj:hit.object,chunk:hit.chunk,box:1}:{","obj:hit.object,chunk:hit.chunk,box:1}:gl<limit?{point:origin.clone().addScaledVector(d,gl),distance:gl,box:1}:{")
sub("for(let b of solids){let r=b.r??=hypot(b.w,b.d);if(abs(b.x-x)>r+R0","for(let b of tankSolids(x,z)){let r=b.r??=hypot(b.w,b.d);if(abs(b.x-x)>r+R0")
sub("&&!solids.some(s=>abs(s.x-X)<12+s.w&&abs(s.z-Z)<12+s.w&&mtv(t,s))","&&![...tankSolids(X,Z)].some(s=>abs(s.x-X)<12+s.w&&abs(s.z-Z)<12+s.w&&mtv(t,s))")
sub("max(abs(s.p.x),abs(s.p.z))>380","max(abs(s.p.x),abs(s.p.z))>max(380,WS/2)")
sub("knock(dt);for(let m of spinners)","knock(dt);cityStep(dt);for(let m of spinners)")
sub("if(!o.alert&&r>85)continue","if(level>4&&r<230)o.alert=true;if(!o.alert&&r>85)continue")
sub("o.a+=clamp(diff(a+steer-o.a)","let hd=seen?null:(age>(o.wy||0)?(o.wy=age+.4,o.wd=cityWay(o)):o.wd);o.a+=clamp(diff((hd??a)+steer-o.a)")
sub("spot(team){let L=LV[level],best,bs=-1;","spot(team){if(level>4)return citySpot(team);let L=LV[level],best,bs=-1;")
sub("a:atan2(x,z),type:p.type}","a:level>4?atan2(x-CITY[level].hill[0],z-CITY[level].hill[1]):atan2(x,z),type:p.type}")
sub("(level+1)%5","(level+1)%8",2)
sub("win:level==4?'Kampania","win:level==7?'Kampania");sub("win:level==4?'Zagraj","win:level==7?'Zagraj")
sub("const HILL=[[0,0],[0,0],[0,0],[-6,2],[-8,0]]","const HILL=[[0,0],[0,0],[0,0],[-6,2],[-8,0],[45,45],[-88,-200],[-34,670]]")
# mapa czołgu w mieście: wycinek wokół wozu
sub("f=m/(level>2?312:290)\n","f=m/(level>4?big?760:330:level>2?312:290)\n")
sub("c.lineCap=c.lineJoin='round';for(let r of level>2?LV[level].roads:[])","if(level>4){let q=CITY[level],X=big?q.c[0]:me.x,Z=big?q.c[1]:me.z;c.beginPath();c.rect(-m/2,-m/2,m,m);c.clip();c.translate(-X*f,-Z*f);c.drawImage(mapDraw(),-RW/2*f,-RW/2*f,RW*f,RW*f)}\nc.lineCap=c.lineJoin='round';for(let r of level>2&&level<5?LV[level].roads:[])")
sub("for(let o of solids){c.save();c.translate(o.x*f,o.z*f);","for(let o of level>4?[]:solids){c.save();c.translate(o.x*f,o.z*f);")
sub("if(K)kothMap(f);for(let j=-2;j<=2;j++){","if(K)kothMap(f);if(level<5)for(let j=-2;j<=2;j++){")
# siatka botów z przesuwanym środkiem
sub("const NC=4,NN=80,NQ=160;const nx_=x=>clamp((x+160)/NC|0,0,NN-1),nw=i=>i*NC-160+NC/2","const NC=4;let NN=80,NQ=160,NH=160,NX=0,NZ=0;const nx_=x=>clamp((x-NX+NH)/NC|0,0,NN-1),nz_=z=>clamp((z-NZ+NH)/NC|0,0,NN-1),nw=i=>i*NC-NH+NC/2+NX,nwz=i=>i*NC-NH+NC/2+NZ")
_i=s.index("function navBuild(){");_j=s.index("function gFree(",_i)
s=s[:_i]+"""function navBuild(){let q=CITY[level];NH=q?q.h:160;NX=q?q.c[0]:0;NZ=q?q.c[1]:0;NN=NH*2/NC;NQ=NH;let B=new Uint8Array(NN*NN),C=new Float32Array(NN*NN).fill(1),S=new Uint8Array(NQ*NQ),L=LV[level],hit=(s,x,z,m)=>{let dx=x-s.x,dz=z-s.z,c=s.rot?s.cos:1,n=s.rot?s.sin:0,X=max(0,abs(dx*c+dz*n)-s.w),Z=max(0,abs(-dx*n+dz*c)-s.d);return hypot(X,Z)<m}
for(let j=0;j<NN;j++)for(let i=0;i<NN;i++){let x=nw(i),z=nwz(j),k=j*NN+i;if(abs(x)>L.lx-4||abs(z)>L.lz-4||q&&(i<2||j<2||i>NN-3||j>NN-3)||GEO&&GEO.at(x,z)&4)B[k]=1}
for(let s of solids){let r=s.w+s.d+6,i0=max(0,(s.x-r-NX+NH)/NC|0),i1=min(NN-1,(s.x+r-NX+NH)/NC|0),j0=max(0,(s.z-r-NZ+NH)/NC|0),j1=min(NN-1,(s.z+r-NZ+NH)/NC|0);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){let k=j*NN+i,x=nw(i),z=nwz(j);if(hit(s,x,z,2.5))B[k]=1;else if(hit(s,x,z,4.6))C[k]=max(C[k],1.7)}
if((s.h??9)<2.3)continue;let e=s.w+s.d;for(let j=max(0,(s.z-e-NZ+NH)/2|0);j<=min(NQ-1,(s.z+e-NZ+NH)/2|0);j++)for(let i=max(0,(s.x-e-NX+NH)/2|0);i<=min(NQ-1,(s.x+e-NX+NH)/2|0);i++)if(hit(s,i*2+1-NH+NX,j*2+1-NH+NZ,.6))S[j*NQ+i]=1}
for(let j=0;j<NN;j++)for(let i=0;i<NN;i++){let k=j*NN+i;if(!B[k]){if(q){if(rideSurf(nw(i),nwz(j))!==1)C[k]+=1.1}else if(rdist(nw(i),nwz(j))>1)C[k]+=.35}}
for(let t of trees)if(!t.fence&&t.h>4&&abs(t.x-NX)<NH-2&&abs(t.z-NZ)<NH-2)C[nz_(t.z)*NN+nx_(t.x)]+=.9
NAV={B,C,S}}
function gLos(ax,az,bx,bz){let L=hypot(bx-ax,bz-az),n=Math.ceil(L/1.6);for(let i=1;i<n;i++){let x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n,X=(x-NX+NH)/2|0,Z=(z-NZ+NH)/2|0;if(X>=0&&Z>=0&&X<NQ&&Z<NQ&&NAV.S[Z*NQ+X])return false}return true}
"""+s[_j:]
_e=s.index("// ---- dowódca drużyny",_i);_t=s[_j:];_a,_b=s[:_j],s[_j:]
_b,_c=_re.subn(r"nx_\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)\*NN",lambda m:"nz_("+m[1]+")*NN",_b);print('nz_',_c);s=_a+_b
sub("j0=nx_(z)","j0=nz_(z)");sub("nw(c)-z)","nwz(c)-z)");sub("b=[nw(a),nw(c)]","b=[nw(a),nwz(c)]");sub("nw(J)-e.z","nwz(J)-e.z");sub("P.push([nw(k%NN),nw(k/NN|0)])","P.push([nw(k%NN),nwz(k/NN|0)])")
sub("const pG=new Float32Array(NN*NN),pF=new Int32Array(NN*NN),pD=new Uint8Array(NN*NN)","const pG=new Float32Array(32400),pF=new Int32Array(32400),pD=new Uint8Array(32400)")
# linie krawędziowe szerokiej drogi: za nimi zostaje pobocze
sub("mk=max(sg(ax,.07)*ds(vQ.y,9.,3.),sg(ax-(W-.35),.07));","mk=max(sg(ax,.07)*ds(vQ.y,9.,3.),sg(ax-(W>5.4?W-2.:W-.35),.07));")
# start sprintu przesuwa się do przodu, aż całe pole startowe stoi na wolnej drodze
sub("r.P=nfPath(r.pts,!!r.closed);r.x=","r.P=nfPath(r.pts,!!r.closed);if(!r.closed)for(let k=1,A=r.P;k<13&&A.length>30&&!gridFree(r.P);k++)r.P=nfPath([[A[k].x,A[k].z],...r.pts.slice(1)],false);r.x=")
