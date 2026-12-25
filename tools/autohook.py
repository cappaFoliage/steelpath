# ===== AUTA 2.17: światła, kierowca, wysuwane skrzydło W1, E92, gotowe modele z Assetto Corsa =====
sub("// ===== FIZYKA JAZDY GRACZA:",rd('tools/auto.js')+"\n// ===== FIZYKA JAZDY GRACZA:")
# lampy
sub("if(period){car.halo=[];for(let sd of [-1,1])for(let [z,y,c,k] of [[s.z0-.05,type?.68:.52,0xdfe8ff,1.1],[s.z1+.08,type?.88:.77,0xff1808,.42]]){let h=new T.Sprite(new T.SpriteMaterial({map:haloMap,color:c,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));h.position.set(sd*.62,y,z);h.scale.set(k,k,1);body.add(h);car.halo.push(h)}}","carLamps(car,g.lens,g.tail);if(g.wing){let e=m(g.wing,bitM());e.castShadow=true;car.wing=[e]}")
sub("if(period){car.halo=[];for(let sd of [-1,1])for(let [x,y,z,c,k] of [[.60,.545,-2.0,0xdfe8ff,1],[.66,.67,2.30,0xff1808,.4]]){let h=new T.Sprite(new T.SpriteMaterial({map:haloMap,color:c,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));h.position.set(sd*x,y,z);h.scale.set(k,k,1);body.add(h);car.halo.push(h)}}","carLamps(car,D.G['hi.lens'],D.G['hi.tail']);wingAdd(car,D);if(s.id==='cop')copBar(car)")
sub("c.lensM.material.color.setScalar(period?7:3.2)}","c.lensM.material.color.setScalar(period?c.mod?.H.lamp?5:7:c.mod?.H.lamp?1.1:3.2);if(c.mod&&!c.drv)driverAdd(c);if(c.drv)c.drv.visible=!far&&!(CK&&CK.c===c&&CK.on);glowStep(c,brake);if(c.wing)wingStep(c,dt,brake)}")
sub("(brake?[7,.12,.08]:period?[.35,.004,.002]:[.10,.002,.002])","(brake?[7,.12,.08]:period?[.35,.004,.002]:[.10,.002,.002])");sub("(period?[2.6,.03,.02]:[.55,.008,.006])","(brake?[5.5,.09,.06]:period?[2.4,.03,.02]:[.55,.008,.006])")
sub("rideSpot=new T.SpotLight(0xe6ecff,period===2?1500:1700,110,.52,.7,1.5);","rideSpot=new T.SpotLight(0xeef1ff,period===2?1150:1300,125,.62,.35,1);rideSpot.map=beamT||=beamMap();")
sub("let f=dir(RC.a),h=RC.type?.72:.62;rideSpot.position.set(RC.x+f.x*2.4,RC.y+h,RC.z+f.z*2.4);rideSpot.target.position.set(RC.x+f.x*30,RC.y+h-1.6+sin(RC.o.rotation.x)*27,RC.z+f.z*30)","let f=dir(RC.a),h=RC.lp.f[1],q=.12-RC.s.z0,p=RC.o.rotation.x;rideSpot.position.set(RC.x+f.x*q,RC.y+h+sin(p)*q,RC.z+f.z*q);rideSpot.target.position.set(RC.x+f.x*(q+30),RC.y+h+sin(p)*(q+30),RC.z+f.z*(q+30))")
sub("new T.SpriteMaterial({map:haloMap,color:new T.Color(3,1.1,.1),transparent:true,opacity:.9,","new T.SpriteMaterial({map:glowT,color:new T.Color(3.4,1.15,.1),transparent:true,opacity:.9,")
sub("h.position.set(s*(c.fit.w-.12),i<2?.6:.72,i<2?-c.fit.l+.22:c.fit.l-.06).applyMatrix4(c.body.matrixWorld)","{let q=i<2?c.lp.f:c.lp.r;h.position.set(s*(q[0]+.09),q[1],q[2]+(i<2?-.10:.10)).applyMatrix4(c.body.matrixWorld)}")
# skrzydło zapasowego (rysowanego) W1 też jedzie do tyłu
sub("g.lens=join(lens);","if(wb_)g.wing=wb_.geo();g.lens=join(lens);")
sub("let lens=[],tail=[],brk=[],ind=[],rev=[]","let lens=[],tail=[],brk=[],ind=[],rev=[],wb_=null")
sub("g.computeVertexNormals();b.add(g,mat4(0,y,z,1,1,1,a,0,0),c,.3)}","g.computeVertexNormals();(wb_||=new Bits).add(g,mat4(0,y,z,1,1,1,a,0,0),c,.3)}")
sub("for(let sd of [-1,1])b.b(D,sd*.805,.985,2.12,.014,.09,.32,0,0,0,.4)","for(let sd of [-1,1])wb_.b(D,sd*.805,.985,2.12,.014,.09,.32,0,0,0,.4),wb_.b(D,sd*.46,.95,1.92,.03,.03,.44,0,0,0,.4)")
# modele: md = z którego pliku
sub("if(MOD[CARS[type].id])return modMake(type,color)","if(MOD[CARS[type].md||CARS[type].id])return modMake(type,color)")
sub("let s=CARS[type],D=MOD[s.id],o=group(scene)","let s=CARS[type],D=MOD[s.md||s.id],o=group(scene)")
sub("P=modPaint(D,s.colors[color%s.colors.length][1])","P=modPaint(D,s.colors[color%s.colors.length][1],s.id==='cop')")
sub("B=c=>new T.MeshBasicMaterial({color:c}),L={lens:","B=c=>new T.MeshBasicMaterial({color:c,map:D.H.lamp?D.X[D.H.lamp]:null}),L={lens:")
sub("function modPaint(m,color){if(m.paint.has(color))return m.paint.get(color);","function modPaint(m,color,cop){let key=color+(cop?'c':'');if(m.paint.has(key))return m.paint.get(key);")
sub("side:T.DoubleSide}),{});p.customProgramCacheKey=()=>'modpaint'+(m.X.body_ao?1:0);m.paint.set(color,p);return p}","""side:T.DoubleSide}),{u:cop?{cT:{value:copTex()}}:{},vp:cop?'varying vec3 copP,copN;':'',vb:cop?'copP=position;copN=normal;':'',fp:cop?'varying vec3 copP,copN;uniform sampler2D cT;':'',
col:(m.H.pm?'{float mk=smoothstep(.55,.95,diffuseColor.a);diffuseColor.rgb=mix(diffuseColor.rgb/max(diffuse,vec3(.001)),diffuseColor.rgb,mk);diffuseColor.a=1.;}':'')+(cop?'if(abs(copN.x)>.45){float a=fwidth(copP.y)+1e-4,b=1.-smoothstep(.10-a,.10+a,abs(copP.y-.66)),y=1.-smoothstep(.012-a,.012+a,min(abs(copP.y-.545),abs(copP.y-.775)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004,.035,.26),b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.70,.02),y);vec2 q=vec2((copP.x>0.?.62-copP.z:copP.z+.42)/1.04,(copP.y-.58)/.17);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9),texture2D(cT,q).r);}':'')});p.customProgramCacheKey=()=>'modpaint'+(m.X.body_ao?1:0)+(m.H.pm?'m':'')+(cop?'c':'');m.paint.set(key,p);return p}""")
sub("M.glass=gl(0x05070a,.55)}\nMOD[id]={G,M,H,X,paint:new Map};for(let c of RALL)if(c===RC&&CARS[c.type].id===id)rideCar()}","M.glass=gl(0x05070a,.40)}\nfor(let k in M)if(/PLATE/i.test(k))M[k].map=plateTex(),M[k].normalMap=null\nlet D={G,M,H,X,paint:new Map};if(H.auto)autoSpec(id,D);if(id==='w1')wingCut(D);MOD[id]=D;for(let c of RALL)if(c===RC&&(c.s.md||c.s.id)===id)rideCar()}")
sub("glass:gl(0x05070a,.62)","glass:gl(0x05070a,.42)")
sub("for(let m of ['e36','w1'])modLoad(m)","for(let m of ['driver','e36','w1','e92','f36'])modLoad(m)")
sub("let id=CKC[c.s.id]?c.s.id:'f36',K=","let id=CKC[c.s.md||c.s.id]?c.s.md||c.s.id:'f36',K=")
sub("if(D&&id==='e36'&&D.G['ck.int'])","if(D?.H.auto){for(let k in D.G){let [w,n]=k.split('.');if(w==='ck')mesh(D.G[k],D.M[n],st);else if(w==='sw')mesh(D.G[k],D.M[n],wi).rotation.x=K.tl}if(D.H.info.nr){let I=D.H.info,L=NDL[id]||NDL.e92;CK.nd=['nr','ns'].map((w,i)=>{let h=group(st),[p,z]=I[w],q=group(h);h.position.set(...p);for(let k in D.G)if(k.startsWith(w+'.'))mesh(D.G[k],D.M[k.slice(3)],q);return {q,ax:v3(z).normalize().negate(),L:L[i]}})}CK.ownInt=1}\nelse if(D&&id==='e36'&&D.G['ck.int'])")
# E92
sub("PAINT.e36=PAINT.f36\n","""PAINT.e36=PAINT.f36
CARS.push({...CARS[1],id:'e92',name:'BMW M3 E92',info:['V8 4,0 l','420 KM','250 km/h','1,66 t'],m:1655,P:309e3,Tm:400,red:8400,vmax:72,mu:1.12,k:.42,cl:.12,cyl:8,gears:[15.06,9.24,6.78,5.29,4.38,3.79,3.15],shift:.08,colors:[['Biały',0xe4e5e3],['Niebieski',0x123f8f],['Czarny',0x0b0c0e],['Czerwony',0x9c0f12],['Srebrny',0x8f979d],['Pomarańczowy',0xd8500a],['Żółty',0xe0a800]]})
PAINT.e92=PAINT.f36;CARS[2].md='e92'
""")
sub("for(let i of [0,1,3])CARS[i].ph.T=","""CARS[4].ph={m:1655,wf:.515,h:.49,t:1.54,I:2350,mu:1.12,sy:.125,rf:.57,clf:.04,clr:.10,lk:.62,bf:4100,br:2050,hb:2600,Ie:.13,Iw:1.2,lag:.05,na:1,pre:60,lock:.35,eb:20,launch:3600,
C:[[0,90],[1000,250],[2000,340],[3000,376],[3900,400],[5000,398],[6000,392],[7000,385],[8000,366],[8400,345],[8700,180]]}
for(let i of [0,1,3,4])CARS[i].ph.T=""")
sub('<option value="3" class="raw">BMW E36</option>','<option value="3" class="raw">BMW E36</option><option value="4" class="raw">BMW M3 E92</option>',2)
sub("RT_.type=[3,0,,1][RT_.type]??0","RT_.type=[3,0,,4,1][RT_.type]??0")
sub("carAt(1,Math.random()*6|0,0,0,0)","carAt(trafT(),Math.random()*6|0,0,0,0)")
sub("let t=[1,3,1,3][q]","let t=[1,3,4,3][q]")
sub("let w=[0,1,2,3].map(t=>carAt(","let w=[0,1,2,3,4].map(t=>carAt(")
# krzaki przy zejściu nad zalew: pierwsze 11 m od ulicy zostaje wolne
sub("P.reverse();let acc=0;","P.reverse();let acc=0,s0=0;")
sub("for(;acc<L;acc+=.95){let X=a+ux*acc","for(;acc<L;acc+=.95){if(s0+acc<11)continue;let X=a+ux*acc")
sub("sgAdd({x:(a+c)/2-uz*4.4,z:(b+d)/2+ux*4.4,w:L/2,d:1.5,rot:true,cos:ux,sin:uz,low:1})}}","{let k0=clamp(11-s0,0,L);if(L-k0>.5)sgAdd({x:a+ux*(L+k0)/2-uz*4.4,z:b+uz*(L+k0)/2+ux*4.4,w:(L-k0)/2,d:1.5,rot:true,cos:ux,sin:uz,low:1})}s0+=L}}")
sub("if(CK.nd){let s=hypot(c.u,c.v)*3.6;","if(CK.nd?.[0].L){let q=[c.rpm/1000,hypot(c.u,c.v)*3.6];CK.nd.forEach((n,i)=>n.q.quaternion.setFromAxisAngle(n.ax,ndlAt(n.L,q[i])))}else if(CK.nd){let s=hypot(c.u,c.v)*3.6;")
sub("J=ckCloth(0x46525c),N=ckCloth(0x2c3850),gl=patch(new T.MeshStandardMaterial({color:0x3a2f27,","J=ckCloth(c.mod?0x1b1d20:0x46525c),N=ckCloth(c.mod?0x1b1d20:0x2c3850),gl=patch(new T.MeshStandardMaterial({color:c.mod?0x151617:0x3a2f27,")
sub("for(let k in M)if(/PLATE/i.test(k))","for(let k in M)if(/EMISSIVE|INTdisplay|red_?indicator/i.test(k)&&M[k].map){M[k].emissive=new T.Color(0xffffff);M[k].emissiveMap=M[k].map;M[k].emissiveIntensity=period?.9:1.6}\nfor(let k in M)if(/PLATE/i.test(k))")
# prawdziwe silniki E92 i M4 (F36 ma tę samą rzędową szóstkę turbo co rodzeństwo)
sub("sndLoad('e36');sndLoad('w1');if(RA)return;","for(let q of ['e36','w1','e92','f36'])sndLoad(q);if(RA)return;")
sub("sndLoad(CARS[RT_.type].id);sndLoad('w1');sndLoad('e36');","for(let q of [CARS[RT_.type].id,'w1','e36','e92','f36'])sndLoad(q);")
sub("SLV={e36:.30,w1:.36}","SLV={e36:.30,w1:.36,e92:.32,f36:.32,cop:.32}")
sub('SND[id]=H',"SND[id]=H;if(id==='e92')SND.cop=SND.e92")
sub("c.type===1?[.52,.34,2.28]:[.5,.33,2.25]","c.type===1?c.mod?[.42,.33,2.33]:[.52,.34,2.28]:c.type===4?[.36,.33,2.36]:[.5,.33,2.25]")
# W1: kierownica i pedały odcięte od wnętrza raz, przy wczytaniu - wgniecenia i naprawa nie przywrócą starej
sub("else if(D&&id==='w1'){let C=D.cut;if(!C){C=D.cut={};for(let n of","else if(D&&id==='w1'){let C=D.cut")
import re as _re
_i=s.index("else if(D&&id==='w1'){let C=D.cut")+len("else if(D&&id==='w1'){let C=D.cut");_j=s.index("if(a||b)C[n]={...a,...b}}}",_i)
_cut=s[_i:_j]+"if(a||b){C[n]={...a,...b};D.G['hi.'+n]=C[n].rest}}}"
s=s[:_i]+s[_j+len("if(a||b)C[n]={...a,...b}}}"):]
sub("function driverAdd(c){","function wheelCut(D){let K=CKC.w1,C=D.cut={};{for(let n of"+_cut+"}\nfunction wheelAdd(car,D){if(!D.cut)return;let g=car.swg=group(car.body);for(let n in D.cut)for(let k of ['w','p0','p1','g','b'])if(D.cut[n][k]){let e=new T.Mesh(D.cut[n][k],D.M[n]);e.receiveShadow=true;g.add(e)}}\nfunction driverAdd(c){")
sub("for(let e of c.hi.children){let n=Object.keys(D.G).find(k=>k.startsWith('hi.')&&(D.G[k]===e.geometry||D.G[k]===e.geometry.userData.src))?.slice(3),q=C[n];if(!q)continue;if(!e.geometry.userData.src)e.geometry=q.rest","for(let n in C){let q=C[n],e={material:D.M[n]}")
sub("if(id==='w1')wingCut(D);","if(id==='w1'){wingCut(D);wheelCut(D)}")
sub("wingAdd(car,D);","wingAdd(car,D);wheelAdd(car,D);")
sub("glowStep(c,brake);","if(c.swg)c.swg.visible=!far&&!(CK&&CK.c===c&&CK.on);glowStep(c,brake);")
# kokpit i tekstury wszystkich aut gotowe jeszcze na ekranie ładowania
sub("if(RT.main)renderer.setRenderTarget(RT.main);renderer.compile(scene,camera);renderer.setRenderTarget(null);for(let p of renderer.info.programs)p.getUniforms();skids.count=0;","CK=null;ckBuild(RC);ckShow(true);for(let k in MOD)for(let x in MOD[k].X)renderer.initTexture(MOD[k].X[x]);if(RT.main)renderer.setRenderTarget(RT.main);renderer.compile(scene,camera);renderer.render(scene,camera);renderer.setRenderTarget(null);for(let p of renderer.info.programs)p.getUniforms();ckShow(false);skids.count=0;")
