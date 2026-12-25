# ===== NISZCZENIE W MIASTACH: zaczepy =====
sub("// ===== WSZYSTKIE MAPY W OBU TRYBACH",rd('tools/citydestr.js')+"// ===== WSZYSTKIE MAPY W OBU TRYBACH")
# gruz: siatka z przesuwanym środkiem i rozmiarem pola walki
sub("RC_=.8,RN=500,RO=200","RC_=.8;let RN=500,RO=200,RX=0,RZ=0")
sub("let u=(x+RO)/RC_-.5,v=(z+RO)/RC_-.5,","let u=(x-RX+RO)/RC_-.5,v=(z-RZ+RO)/RC_-.5,")
sub("function rubAdd(x,z,r,h){let a=","function rubAdd(x,z,r,h){x-=RX;z-=RZ;let a=")
sub("rubOn=false;(rubG||=new Float32Array(RN*RN)).fill(0)","rubOn=false;slotFree.length=0;{let q=level>4&&!ride_?CITY[level]:null;RO=q?q.h+20:200;RN=Math.round(RO*2/RC_);RX=q?q.c[0]:0;RZ=q?q.c[1]:0}if(rubG?.length!==RN*RN)rubG=new Float32Array(RN*RN);else rubG.fill(0)")
# znakowanie
sub("function bldTag(G,kind,x,z,a,W,D,h,fn){if(level>4||bldDepth){return fn()}","function bldTag(G,kind,x,z,a,W,D,h,fn){if(level>5||level>4&&(ride_||!inCity(x,z,40))||bldDepth){return fn()}")
sub("{let o=mill;mill=function","{let o=office;office=function(G,x,z,W,D,h,a){return bldTag(G,'ten',x,z,a,W,D,h,()=>o(G,x,z,W,D,h,a))}}\n{let o=mill;mill=function")
sub("if(level>4){if(G.I.length)G.build(worldMat,GEO?160:130)}else{bldBuild(G,60);shedInit()}","if(level>4){cityBuild(G);if(!ride_)shedInit()}else{bldBuild(G,60);shedInit()}")
_a=s.index("dmMats();{let g=new T.BufferGeometry;for");_b=s.index("let I=G.I,rest=[],p=0;for(let b of BLD)",_a);_t=s[_a:_b]
s=s[:_a]+"dsCommon()\n"+s[_b:]
_a=s.index("for(let s of solids){if(s.w*s.d<9&&!(s.h>12))continue;let m=null");_b=s.index("for(let g of PROP)if(g.solid)g.solid.g=g}",_a);_l=s[_a:_b]
s=s[:_a]+"dsLink()\n"+s[_b:]
sub("function bldBuild(G,cell){","function dsCommon(){"+_t+"}\nfunction dsLink(){"+_l+"}\nfunction bldBuild(G,cell){")
# domy z mapy: każda bryła osobno
sub("if(B.parts)B.parts.forEach((q,i)=>gHouse(G,B,q,i===0));else gFlat(G,B)\nfor(let q of B.rs||B.rc)if(min(q.L,q.Q)>1.2)solids.push({","""B.ds=null;if(B.parts)B.parts.forEach((q,i)=>{q.ds=cityTag(G,B,{x:q.x,z:q.z,a:q.a,W:q.L,D:q.Q,h:q.e,y:B.y,lv:B.lv,rs:[q]},()=>gHouse(G,B,q,i===0))});else{let q=B.rc.reduce((a,b)=>b.L*b.Q>a.L*a.Q?b:a,B.rc[0]);if(q){let [x0,x1,z0,z1]=B.p.reduce((a,v)=>[min(a[0],v[0]),max(a[1],v[0]),min(a[2],v[1]),max(a[3],v[1])],[1e9,-1e9,1e9,-1e9]);cityTag(G,B,{x:(x0+x1)/2,z:(z0+z1)/2,a:q.a,W:max(q.L,(x1-x0)*.7),D:max(q.Q,(z1-z0)*.7),h:B.h,y:B.y,lv:B.lv,rs:B.rc,hall:B.c===3||B.c===5},()=>gFlat(G,B))}else gFlat(G,B)}
for(let q of B.rs||B.rc)if(min(q.L,q.Q)>1.2)solids.push({b:B.parts?q.ds||undefined:B.ds?.[0],""")
sub("y:B.y+(s.h?s.h-h/2:2.75),w,h,U:[ux,uz],st})}}","y:B.y+(s.h?s.h-h/2:2.75),w,h,U:[ux,uz],st});if(B.ds){let q=SI.at(-1);q.b=B.ds[0];(B.ds[0].signs||=[]).push(q)}}}")
sub("for(let t of X.towers)gTower(G,t)","""for(let t of X.towers){let i0=G.I.length,n0=solids.length,b=t.up?nearB(t.x,t.z)?.ds?.[0]:null;if(t.up){gTower(G,t);if(b)b.rg.push([i0,G.I.length])}else{let y=geoH(t.x,t.z),n=nearB(t.x,t.z),q=cityTag(G,{},{x:t.x,z:t.z,a:n?n.rc[0].a:0,W:t.w,D:t.w,h:t.h*.56,y,rs:[],tow:1},()=>gTower(G,t));if(q&&solids.length>n0)solids.at(-1).b=q}}""")
sub("o.userData.own=1;scene.add(o)}\nfunction geoTown(","o.userData.own=1;scene.add(o);L.forEach((s,i)=>{s.g=b;s.io=i*6})}\nfunction geoTown(")
# pękanie
sub("if(o.A<.02||KN>=KW/3*KR-3)continue;o.k=KN++;","if(o.A<.02||!slotFree.length&&KN>=KW/3*KR-3)continue;o.k=slotFree.length?slotFree.pop():KN++;")
sub("c=clamp(Math.cbrt(b.W*b.D*min(sy,24)/400),1.5,2.7)","c=clamp(Math.cbrt(b.W*b.D*min(sy,24)/400),1.5,level>4?4.2:2.7)")
sub("let rl=l===0||l===7?LAY.brick:l,m=l===0?NATW[1]:","let rl=l===0||l===7||l===8&&b.geo?LAY.brick:l,m=l===0||l===8&&b.geo?NATW[1]:")
sub("N[A*3+1]>-.3?THK[l]||0:0)}","N[A*3+1]>-.3?THK[l]||(b.geo&&l===8&&ar>.9&&mn>.8?.32:0):0)}")
sub("if(b.kind==='works'){fl(.7","""if(b.kind==='geo'&&!b.tow)for(let r of b.rs){let c=cos(r.a),k=sin(r.a),w2=r.L/2-.35,d2=r.Q/2-.35;if(w2<1||d2<1)continue;let q=(p,nx,ny,nz,l,m,th,uw,vw)=>{let n=[c*nx-k*nz,ny,k*nx+c*nz],o=p.map((e,i)=>[60+r.x-b.x+c*e[0]-k*e[2],y0+e[1],60+r.z-b.z+k*e[0]+c*e[2],...n,[0,uw,uw,0][i],[0,0,vw,vw][i],0]),c3=[m.r,m.g,m.b];poly([o[0],o[1],o[2]],l,c3,th);poly([o[0],o[2],o[3]],l,c3,th)}
let H=r.e||b.h,n=b.hall?1:max(1,Math.round(H/2.8)),F=(y,l)=>q([[-w2,y,d2],[w2,y,d2],[w2,y,-d2],[-w2,y,-d2]],0,1,0,l,NATW[l],.24,2*w2,2*d2);F(.35,LAY.concrete);if(!b.hall)for(let i=1;i<=n;i++)F(i*H/n-.05,b.h>8?LAY.concrete:LAY.wood);if(r.L*r.Q>34){let m=b.hall?Math.floor(r.L/14):max(1,Math.floor(r.L/7));for(let i=1;i<=m;i++){let u=-w2+2*w2*i/(m+1);q([[u,.35,d2],[u,.35,-d2],[u,H-.1,-d2],[u,H-.1,d2]],1,0,0,LAY.plaster,col(.36,.34,.30),.2,2*d2,H-.45);yield}}}
if(b.kind==='works'){fl(.7""")
sub("if(age<preAt||preN>16)return;preAt=age+.25;let d=75;","if(age<preAt||preN>(level>4?45:16)&&!(level>4&&dsEvict()))return;preAt=age+.25;let d=75;")
sub("if(!b.act&&!b.done&&KN>KW/3*KR-1400)continue;","if(!b.act&&!b.done&&KN-slotFree.length>KW/3*KR-1400&&!(level>4&&dsEvict()))continue;")
sub("bldSolids(b);if(!b.half&&","bldSolids(b);signDrop(b);if(!b.half&&")
sub("function bldSolids(b){solids=solids.filter(s=>s.b!==b);","function bldSolids(b){let sg=level>4;if(sg)for(let s of solids)if(s.b===b)sgDel(s);solids=solids.filter(s=>s.b!==b);")
sub("h:hi,rot:true,cos:cs,sin:sn,b,k:o})}navDirty=true}","h:hi,rot:true,cos:cs,sin:sn,b,k:o});if(sg)sgAdd(solids.at(-1))}navDirty=true}")
sub("function wreckEv(m,silent){if(level>4||!ground)return;","function wreckEv(m,silent){if(!dsOn()||!ground)return;")
sub("function dsStep(dt){if(level>4||!ground)return;","function dsStep(dt){if(!dsOn()||!ground)return;")
sub("if(!any&&y-gY(x,z)<.8)dig(x,z,r)}","if(!any&&level<5&&y-gY(x,z)<.8)dig(x,z,r)}")

# promień oddaje trafiony dom; trafienia w nieprzygotowane domy czekają w kolejce
sub("if(b.y0!==undefined)S.add(b)}\nfor(let b of S){","if(b.y0!==undefined)S.add(b)}geoTrace.b=null\nfor(let b of S){")
sub("if(t0<=t1&&t0<best)best=t0}return best}","if(t0<=t1&&t0<best){best=t0;geoTrace.b=b}}return best}")
sub("distance:gl,box:1}","distance:gl,box:1,bl:GEO?geoTrace.b?.b:null}")
sub("am=s.am,b=h.obj?.b||null,q=[[.85","am=s.am,b=h.obj?.b||h.bl||null,q=[[.85")
_a=s.index("if(!b.act&&!b.done&&KN-slotFree.length>KW/3*KR-1400");_b=s.index("if(big&&m.o===undefined){for(let t of [...trees",_a);_t=s[_a:_b].rstrip()
assert _t.endswith('}')
_t=_t[:-1]
_h=_t.index("let K=fracture(b)")
_body=_t[_h:]
_body=_body.replace("if(!out.length)continue;any=true;","if(!out.length)return false;",1)
_call="if(level>4&&!b.done){(b.q||(wkQ.push(b),b.q=[])).push([m,silent]);any=true;continue}if(wreckB(b,m,silent))any=true}\n"
s=s[:_a]+_t[:_h]+_call+s[_b:]
sub("function wreckEv(m,silent){","function wreckB(b,m,silent){let [x,y,z]=m.p,r=m.r,D=m.d?V(...m.d):V();"+_body+"return true}\nfunction wreckEv(m,silent){")
sub("function dsStep(dt){if(!dsOn()||!ground)return;","function dsStep(dt){if(!dsOn()||!ground)return;wkStep();")
sub("slotFree.length=0;","slotFree.length=0;wkQ=[];")
sub("preAt=age+.25;let d=75;","preAt=age+.25;preB=aimBld();let d=preB?0:75;")

# budynki według zdjęć
sub("// ===== NISZCZENIE W MIASTACH: budynki siedzą",rd('tools/landmarks.js')+"// ===== NISZCZENIE W MIASTACH: budynki siedzą")
sub("return GCACHE[l]=E}","return GCACHE[l]=lmFix(E)}")
sub("S.rl=LAY.tile}return S}","S.rl=LAY.tile}return lmStyle(B,S)}")
sub("()=>gHouse(G,B,q,i===0))","()=>{gHouse(G,B,q,i===0);lmRoof(G,B,q,i===0)})")
sub("fh:99,fr:col(.5,.47,.4)})","fh:99,fr:col(.5,.47,.4),arch:1})")
sub("LAY.win,on?col(2,2,2):NATW[6],0,0,true);G.quad(P(x-ww/2-.12,y-.13,.12)","LAY.win,on?col(2,2,2):NATW[6],0,0,true);if(opt.arch){G.poly(arcP(P,x,y+wh,ww/2+.08,.022),Array(9).fill([0,0]),LAY.flat,fr);G.poly(arcP(P,x,y+wh-.02,ww/2,.04),Array(9).fill([.3,.5]),LAY.win,NATW[6])}G.quad(P(x-ww/2-.12,y-.13,.12)")
sub("tr=col(.50,.47,.40),cu=GEO.ch?col(.06,.05,.045):col(.10,.17,.145),top=t.h-(t.up||0);G.at(t.x,y,t.z,a)","tr=t.tr?hexc(t.tr).multiplyScalar(.74):col(.50,.47,.40),cu=t.cu?hexc(t.cu):GEO.ch?col(.06,.05,.045):col(.10,.17,.145),top=t.h-(t.up||0),tl=t.l??LAY.flat;if(t.br)c=hexc(BRK_).multiplyScalar(.85);G.at(t.x,y,t.z,a);if(TOW[t.k]){t.y0=y;t.a=a;TOW[t.k](G,t,w,top,c,tr,cu);G.at(t.x,y,t.z,a);if(t.k!=='flat')G.box(0,top-.4,0,.06,1.5,.06,LAY.metal,col(.45,.35,.10));if(!t.up)solids.push({y0:y,h:top,x:t.x,z:t.z,w:w/2,d:w/2,rot:true,cos:cos(a),sin:sin(a)});return}")
sub("G.box(0,-3,0,w,hb+3,w,LAY.flat,c);for(let f of [.34","G.box(0,-3,0,w,hb+3,w,tl,c);if(!t.nc)for(let f of [.34")
sub("for(let s of [-1,1])for(let u of [-1,1])G.box(s*(w/2-.3),0,u*(w/2-.3),.8,hb,.8,LAY.concrete,tr)","if(!t.nc)for(let s of [-1,1])for(let u of [-1,1])G.box(s*(w/2-.3),0,u*(w/2-.3),.8,hb,.8,tl===LAY.flat?LAY.concrete:tl,tl===LAY.flat?tr:c)")
sub("if(w>4){G.quad([-.75,hb*.74","if(w>4&&!t.nc){G.quad([-.75,hb*.74")
sub("G.tube(0,hb+H*y0,0,r0*w,r1*w,H*h,LAY.metal,cu,8,true)","G.tube(0,hb+H*y0,0,r0*w,r1*w,H*h,t.l??LAY.metal,cu,8,true)")
sub("G.tube(0,hb,0,q,q*.62,H*.13,LAY.tile,cu,4,false)","G.tube(0,hb,0,q,q*.62,H*.13,LAY.metal,cu,4,false)")
sub("towers:[{x:-224.3,z:-205.5,w:6.6,h:50,k:'helm',c:0xe4dcc6},{x:-472.2,z:-326,w:5.6,h:25,k:'helm',c:0xe9e3d2},{x:-454,z:-268.4,w:3,h:20,k:'spire',c:0xd9d2c0,up:9},{x:-101.7,z:-179.8,w:4.2,h:22.5,k:'helm',c:0xe2d2ae,up:9}]",
 "towers:[{x:-224.3,z:-205.5,w:6.6,h:50,k:'oct',c:0xe2e0d9,tr:0xb4b2ac,cu:0x3b4046},{x:-472.2,z:-326,w:5.6,h:25,k:'spire',c:0xffffff,br:1,l:1,cu:0x35393d},{x:-454,z:-268.4,w:4.2,h:20,k:'helm',c:0x4f3828,l:4,cu:0x55402e,nc:1},{x:-101.7,z:-179.8,w:2.7,h:22.5,k:'turret',c:0x6f7d80,tr:0x59676a,cu:0x4b5558,up:12.5}]")
sub("{x:328,z:788.4,w:5,h:28,k:'spire',c:0xdcd8cc}]","{x:328,z:788.4,w:5,h:28,k:'flat',c:0xf2efe6,cu:0x35322f},{x:123,z:705,w:2.8,h:23.4,k:'turret',c:0x5a4636,tr:0x6f8a78,cu:0x6f8a78,up:14.6,nc:1}]")
sub("if(X.fountain){let [x,z]=X.fountain","lmLamps(G);if(X.fountain){let [x,z]=X.fountain")
sub("if(B.sg&&B.c!==5){","if(B.sg&&B.lm?.vs){let s=B.sg,c=cos(s.a),k=sin(s.a),ux=s.U[0]*c-s.U[2]*k,uz=s.U[0]*k+s.U[2]*c;[...B.lm.vs].forEach((t,i)=>{let q={t,x:s.x+s.o[0]*c-s.o[1]*k+ux*s.w*.5-uz*.12,z:s.z+s.o[0]*k+s.o[1]*c+uz*s.w*.5+ux*.12,y:B.y+B.h-2.6-i*1.55,w:1.3,h:1.3,U:[ux,uz],st:['#c9c8c4','#1b1c1e',0]};SI.push(q);if(B.ds){q.b=B.ds[0];(B.ds[0].signs||=[]).push(q)}})}else if(B.sg&&B.c!==5){")

# prawdziwa liczba pięter, okna rozłożone na całą ścianę
sub("let B={c:a[i],id:E.bld.length}","let B={c:a[i]&15,lv:a[i]>>4,id:E.bld.length}")
sub("fh=opt.fh||2.8,F=max(1,Math.floor((h-y0+.35)/fh))","F=opt.fh?max(1,Math.floor((h-y0+.35)/opt.fh)):opt.lv&&(h-y0)/opt.lv>2.3&&(h-y0)/opt.lv<6.8?opt.lv:max(1,Math.round((h-y0)/3.05)),fh=opt.fh||(h-y0)/F")
sub("wh=opt.wh||1.35;if(!n)return;","wh=opt.wh||min(2.1,1.35*max(1,fh/3.05));if(!n)return;")
sub("{door:main?n>>1:-1,dc:S.dc,sh:S.sh","{lv:B.lv,door:main?n>>1:-1,dc:S.dc,sh:S.sh")
sub("{door:main?m>>1:-1,dw:B.c===2","{lv:B.lv,door:main?m>>1:-1,dw:B.c===2")
sub("n=b.hall?1:max(1,Math.round(H/2.8))","n=b.hall?1:B_lv(b,H)")
sub("t*=.8+.4*texture2D(dT,bU*.7).g;}","t*=hk>6.?.95+.1*texture2D(dT,bU*.7).g:.8+.4*texture2D(dT,bU*.7).g;}")
