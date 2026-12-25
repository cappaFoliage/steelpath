# ===== DOBRODZIEŃ 2: mapa 8, świat wczytywany kawałkami =====
import os as _os
_dob=_os.path.join(R,'tools/geo2/dob2.bin')
import base64 as _b
_f64=lambda p:_b.b64encode(open(_os.path.join(R,p),'rb').read()).decode()
i=s.index('const GEOD={');j=s.index('\n',i)
s=s[:j+1]+"GEOD[8]='"+_f64('tools/geo2/dob2.bin')+"';GEOJ[8]='data:image/jpeg;base64,"+_f64('tools/geo2/dob2.jpg')+"'\n"+s[j+1:]
sub("async function boot(){",rd('tools/stream.js')+"async function boot(){")
sub("await st('Mapa',90);","await st('Mapa',90);await bigLoad();")
sub("for(let l of [6,7]){HK[l]=7;","for(let l of [6,7,8]){HK[l]=7;");sub("missions[l]=[GX[l].town,","missions[l]=[GX[l]?.town||'Dobrodzień 2',")
sub("function geoParse(l){if(GCACHE[l])return GCACHE[l];","function geoParse(l){if(GCACHE[l])return GCACHE[l];if(l===8)return GCACHE[l]=bigParse();")
# --- shadery: okno podłoża i chowanie dalekich drzew
sub("hW:{value:new T.Vector4(540,540,0,0)},","hW:{value:new T.Vector4(540,540,0,0)},cW:{value:new T.Vector4(540,540,0,0)},cC:{value:new T.Vector4(0,0,0,0)},")
sub("let TRS=512\n","let TRS=512,CW=new T.Vector4(540,540,0,0)\n")
sub("U.wS.value.set(WS,WD,WX,WZ);","U.wS.value.set(WS,WD,WX,WZ);CW.copy(U.wS.value);U.cW.value.copy(CW);")
sub("lev:U.lev,wS:U.wS,hk:U.hk,gm:U.gm","lev:U.lev,wS:U.wS,cW:U.cW,hk:U.hk,gm:U.gm")
sub("uniform vec4 Lk,wS;","uniform vec4 Lk,wS,cW;")
sub("texture2D(ctl,(wP.xz-wS.zw)/wS.xy+.5)","texture2D(ctl,(wP.xz-cW.zw)/cW.xy+.5)")
sub("lev:U.lev,wS:U.wS,L:{value:L}","lev:U.lev,wS:U.wS,cW:U.cW,L:{value:L}")
sub("uniform vec4 wS;uniform sampler2D gm;uniform vec4 wh;","uniform vec4 wS,cW;uniform sampler2D gm;uniform vec4 wh;")
sub("texture2D(ctl,(root-wS.zw)/wS.xy+.5)","texture2D(ctl,(root-cW.zw)/cW.xy+.5)");sub("texture2D(tram,(root-wS.zw)/wS.xy+.5)","texture2D(tram,(root-cW.zw)/cW.xy+.5)")
sub("[0,1,3,2],[0,1,3,2],[0,1,3,2],[0,1,3,2]][level]","[0,1,3,2],[0,1,3,2],[0,1,3,2],[0,1,3,2],[0,1,3,2]][level]")
sub("const ctlAt=(x,z,k)=>{","const ctlAt=(x,z,k)=>{if(GEO?.big)return k===0&&geoSurf(x,z)?1:0;")
sub("function controlMap(foot){","function controlMap(foot){if(GEO?.big){bigCtl(1);return}")
sub("function trample(x,z,r=1.9){let i=((x-WX)/WS+.5)*TRS,j=((z-WZ)/WD+.5)*TRS","function trample(x,z,r=1.9){let i=((x-CW.z)/CW.x+.5)*TRS,j=((z-CW.w)/CW.y+.5)*TRS")
sub("function geoCtl(g){","function geoCtl(g,X_){")
i=s.index("function geoCtl(g,X_){");j=s.index("let rideLast=0,geoWet=0",i);q=s[i:j]
assert q.count("X=GEO;")==1 and q.count("[...RR,...X.ex]")==1
s=s[:i]+q.replace("X=GEO;","X=X_||GEO;").replace("[...RR,...X.ex]","[...X.rrW||RR,...X.ex]")+s[j:]
# --- teren
sub("new T.PlaneGeometry(WS,WD,GEO?GEO.gn-1:tier?440:300,GEO?GEO.gr-1:tier?440:300)","new T.PlaneGeometry(WS,WD,GEO?.big?1:GEO?GEO.gn-1:tier?440:300,GEO?.big?1:GEO?GEO.gr-1:tier?440:300)")
sub("if(GEO)groundCut(g);scene.add(ground);farLand()","if(GEO?.big){ground.visible=false;bigInit();bigGround()}else if(GEO)groundCut(g);scene.add(ground);farLand()")
sub("if(level>5)return (GEO.vd?.length?vdAt(x,z):null)??geoH(x,z)","if(level>5)return (GEO.big?bgAt(x,z):GEO.vd?.length?vdAt(x,z):null)??geoH(x,z)")
sub("controlMap(solids);treesInit();gridInit();grass();decals()","controlMap(solids);treesInit();gridInit();grass();decals();if(GEO?.big)bigStart();else BS=null")
# --- drogi i zabudowa
sub("function geoRoads(){let D=new Drape,","function geoRoads(){let D=GEO.big?new DrapeQ:new Drape,")
sub("for(let r of GEO.ex)D.ribbon(","for(let r of GEO.ex)if(!r.vd)D.ribbon(")
i=s.index("for(let B of X.bld){B.sg=null;");e="if(B.ds){let q=SI.at(-1);q.b=B.ds[0];(B.ds[0].signs||=[]).push(q)}}}\n";j=s.index(e,i)+len(e);body=s[i:j]
assert body.count('continue')==1 and body.count("B.ds=null;")==1 and body.count("solids.push(")==1 and body.count("sgAdd(")==1
fn=body[len("for(let B of X.bld){"):].rstrip('\n')[:-1].replace('continue}','return}').replace("B.ds=null;","if(B.wet)B.di=0;else B.ds=null;").replace("for(let q of B.rs||B.rc)if(min(q.L,q.Q)>1.2)solids.push(","if(!B.wet)for(let q of B.rs||B.rc)if(min(q.L,q.Q)>1.2)solids.push(").replace("sgAdd(","B.wet||sgAdd(")
s=s[:i]+"if(X.big){bigPre();bigBld()}else for(let B of X.bld)geoHouse(G,B,SI,X)\n"+s[j:]
sub("function geoTown(G,put){","function geoHouse(G,B,SI,X){"+fn+"}\nfunction geoTown(G,put){")
sub("function cityTag(G,B,o,fn){","function cityTag(G,B,o,fn){if(B.wet!==undefined)return bigTag(G,B,o,fn);")
sub("b={rg:[[i0,G.I.length]],kind:'geo',a:0,geo:true,n:BLD.length,...o}","b={rg:[[i0,G.I.length]],kind:'geo',a:0,geo:true,n:(GEO?.big?9e6:0)+BLD.length,...o}")
sub("TF=[],fenc=(a,b,k)=>{","TF=[],fenc=X.big?bigFence:(a,b,k)=>{")
sub("if(X.pl)for(let r of RR){if(!r.n||/^\\d/.test(r.n)||r.o)continue;","if(X.pl||X.big)for(let r of RR){if(!r.n||/^[A-Z]*\\d/.test(r.n)||r.o||r.vd)continue;")
sub("if(lubl(x,z)||hypot(p[0]-x,p[1]-z)>4.5","if(X.pl&&lubl(x,z)||hypot(p[0]-x,p[1]-z)>4.5")
sub("for(let f of X.fen){let k=f.k===2?","for(let f of X.fen){let k=X.big?BFK[f.k]():f.k===2?")
sub("(s.b.signs||=[]).push(s);gSigns(SI);if(X.vd)vdBuild(G,put)","(s.b.signs||=[]).push(s);if(X.big)bigObj(G,SI);for(let i=0;i<SI.length;i+=480)gSigns(SI.slice(i,i+480));if(X.vd)vdBuild(G,put)")
sub("t+=big?1.5:1.1)","t+=big?1.5:X.big?2.2:1.1)")
sub("let sp=TREES;for(let [x,z,h,k] of X.tr){","let sp=TREES;for(let [x,z,h,k] of X.big?[]:X.tr){")
sub("function plant(k,x,z,h,tint){","function plant(k,x,z,h,tint){if(GEO?.big)return bigPlant(k,x,z,h,tint);")
# --- drzewa
sub("let n=trees.filter(t=>t.k===k).length;if(!n)continue;","let n=GEO?.big?420:trees.filter(t=>t.k===k).length;if(!n)continue;")
sub("let n=max(1,trees.length);for(let [k,s] of [['iP',4]","let n=GEO?.big?48000:max(1,trees.length);for(let [k,s] of [['iP',4]")
sub("let vp=`attribute vec4 iP,iC;","let vp=`uniform vec4 cC;attribute vec4 iP,iC;")
sub("transformed=iP.xyz+bR*position.x*iU.z*iP.w+vec3(0.,(position.y*1.04-.02)*iP.w,0.);`","float vs=iU.z<0.&&distance(iP.xz,cC.xy)<cC.z?0.:iP.w;transformed=iP.xyz+bR*position.x*abs(iU.z)*vs+vec3(0.,(position.y*1.04-.02)*vs,0.);`")
sub("u:{iA:{value:impA.texture},iN:{value:impN.texture},snowA:U.snow}","u:{iA:{value:impA.texture},iN:{value:impN.texture},snowA:U.snow,cC:U.cC}")
sub("s.uniforms.iA={value:impA.texture};","s.uniforms.iA={value:impA.texture};s.uniforms.cC=U.cC;")
sub("for(let t of trees){let dx=t.x-cx,dz=t.z-cz,d=hypot(dx,dz)\n","let big=GEO?.big;if(big&&BS)U.cC.value.set(cx,cz,BTR,BS.tr.R-190);for(let t of trees){let dx=t.x-cx,dz=t.z-cz,d=hypot(dx,dz);if(big&&(d>BTR||n>47000))continue\n")
sub("const gk=(x,z)=>Math.floor(x/8)*1000+Math.floor(z/8)","const gk=(x,z)=>Math.floor(x/8)*4096+Math.floor(z/8)")
sub("const sKey=(x,z)=>Math.floor(x/4)*1000+Math.floor(z/4)","const sKey=(x,z)=>Math.floor(x/4)*4096+Math.floor(z/4)")
s=s.replace("Math.floor(b.x/30)*1000+Math.floor(b.z/30)","Math.floor(b.x/30)*4096+Math.floor(b.z/30)").replace("HG_.m.get((i+a)*1000+j+b)","HG_.m.get((i+a)*4096+j+b)")
# --- zniszczenia
sub("const dsOn=()=>level<5||BLD.length>0","const dsOn=()=>level<5||BLD.length>0||level===8&&!ride")
sub("P=V(x,y,z),D=m.d?V(...m.d):V(),any=false\n","P=V(x,y,z),D=m.d?V(...m.d):V(),any=false;bigWreck(m,silent)\n")
# --- sieć dróg
sub("function nearNode(x,z){","function nearNode(x,z){if(GEO?.big)return bigNear(x,z);")
sub("for(let k=0;k<60;k++){let i=Math.random()*NODES.length|0,n=NODES[i],d=min(","for(let k=0;k<60;k++){let i=GEO?.big?bigNode(t.x,t.z,hi+40):Math.random()*NODES.length|0,n=NODES[i],d=min(")
sub("for(let i=0;i<400;i++){let n=NODES[Math.random()*NODES.length|0]","for(let i=0;i<400;i++){let n=NODES[GEO?.big?bigNode(...C.c,C.h):Math.random()*NODES.length|0]")
sub("(GEO?NODES[i].k===2&&NODES[i].w>=3.5&&","(GEO?.big?NODES[i].k===2&&NODES[i].w>=2.4&&hypot(NODES[i].x,NODES[i].z)<260:GEO?NODES[i].k===2&&NODES[i].w>=3.5&&")
sub("lim=level>5?GEO.nr(c.x,c.z)","lim=GEO?.big?bigLim(A,B,c.x,c.z):level>5?GEO.nr(c.x,c.z)")
sub("let stop=(d,s=0)=>{v=min(v,d<=.3?s:Math.sqrt(s*s+2*fr*(d-.3)))},blk=null\n","let stop=(d,s=0)=>{v=min(v,d<=.3?s:Math.sqrt(s*s+2*fr*(d-.3)))},blk=null;if(GEO?.sigs?.length)bigSig(c,P,bi,bs,stop)\n")
sub("o=B.e.filter(e=>e[0]!==a&&!e[2]&&!e[4]);if(!o.length)return a;","o=B.e.filter(e=>e[0]!==a&&!e[2]&&!e[4]);if(GEO?.ban&&o.length>1){let q=o.filter(e=>!GEO.ban.has(a+'|'+b+'|'+e[0]));if(q.length)o=q}if(!o.length)return a;")
sub("i+=(level<5?level+3:level-5)*100","i+=(level===8?9:level<5?level+3:level-5)*100")
# --- mapa w rogu i pełna
sub("S=GEO?RW>5e3?3900:2600:1600","S=GEO?RW>9e3?tier?5120:3900:RW>5e3?3900:2600:1600")
sub("if(L>min(RW,RD)*.075&&","if(L>(X.big?170:min(RW,RD)*.075)&&");sub("let u=RD/1600;g.font","let u=X.big?1.5:RD/1600;g.font")
sub("c.drawImage(im,(WX-RW/2-cx)*z,(WZ-RD/2-cz)*z,RW*z,RD*z)\n","c.drawImage(im,(WX-RW/2-cx)*z,(WZ-RD/2-cz)*z,RW*z,RD*z);if(GEO?.big){c.strokeStyle='#d9ae49aa';c.lineWidth=1.5;c.beginPath();c.arc(-cx*z,-cz*z,BGR*z,0,7);c.stroke();if(big)for(let [n,,p] of GEO.plc)if(hypot(...p)<BGR)label(RAW+n,(p[0]-cx)*z,(p[1]-cz)*z,13,white)}\n")
# --- menu i kampania
sub("[5,6,7].forEach((l,i)=>{missions[l][0]=N[i]","[5,6,7,8].forEach((l,i)=>{missions[l][0]=N[i]")
sub("'Zjedź od północy. Rozbij 6 wozów i zajmij centrum Hochdorfu.'],N=['Miasto i obwodnica','Dobrodzień','Hochdorf']","'Zjedź od północy. Rozbij 6 wozów i zajmij centrum Hochdorfu.','Miasto i okolica w promieniu 5 km. Rozbij 6 wozów i zajmij rynek. Dane mapy: © OpenStreetMap contributors, GUGiK.'],N=['Miasto i obwodnica','Dobrodzień','Hochdorf','Dobrodzień 2']")
sub("const RMAPS=[0,1,2,3,4,5,6,7]","const RMAPS=[0,1,2,3,4,5,6,7,8]")
sub("[-167,769],[-58,798]]}}","[-167,769],[-58,798]]},\n8:{c:[0,0],h:520,hill:[30,0],lv:{spawn:[156,541],goal:[30,0]},foes:[[144,343],[-45,213],[85,191],[10,-119],[-83,48],[-160,-89]]}}")
s,_n=__import__('re').subn(r"level==7\?","level==8?",s);assert _n>=2,_n
_n=s.count("(level+1)%8");assert _n==2,_n;s=s.replace("(level+1)%8","(level+1)%9")
s=s.replace('<option value="6" class="raw">Dobrodzień</option>','<option value="6" class="raw">Dobrodzień</option><option value="8" class="raw">Dobrodzień 2</option>')
_n=s.count('<option value="8" class="raw">');assert _n>=4,_n
# --- pętla i jazda
sub("devDraw();sunFollow();","devDraw();bigStep(dt);sunFollow();")
# przeszkoda pod pomostem nie może blokować jazdy górą
sub("function sgAdd(b){","function sgAdd(b){if(b.vd===undefined&&GEO?.big&&GEO.bd){let B=GEO.bg?.get(Math.floor(b.x/16)*4096+Math.floor(b.z/16));if(B)for(let q of B){let l=bgLoc(q,b.x,b.z);if(l&&!l[4]&&abs(l[1])<q.w+.8&&l[2]-geoH(b.x,b.z)>1.5){b.vd=l[2];break}}}")

# plac pod jezdnią, a nie na niej
sub("q.k===11?.35:q.k===10?.05:.03","q.k===11?.35:q.k===10?(GEO.big?.022:.05):.03")

# zerwany most: trasy szukają objazdu
sub("for(let [j,L,,f] of NODES[i].e){let e=d+(f?L*kw:L);","for(let [j,L,,f,z_] of NODES[i].e){let e=d+(f?L*kw:L)+(z_&&GEO?.big?6000:0);")
sub("[45,45],[-88,-200],[-34,670]]","[45,45],[-88,-200],[-34,670],[30,0]]")
