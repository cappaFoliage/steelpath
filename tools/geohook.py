# ===== PRAWDZIWE MIEJSCA: zaczepy dla map 6 i 7 =====
import base64 as _b
# dane map
_d='const GEOD={6:'+rd('tools/geo/dob.json')+',7:'+rd('tools/geo/hoch.json')+'},GEOJ={'+','.join(f"{k}:'data:image/jpeg;base64,{_b.b64encode(open(os.path.join(R,'tools/geo',n+'.jpg'),'rb').read()).decode()}'" for k,n in((6,'dob'),(7,'hoch')))+'}\n'
sub("// ===== PRAWDZIWE MIEJSCA: Dobrodzień (6) i Hochdorf (7) =====\n","// ===== PRAWDZIWE MIEJSCA: Dobrodzień (6) i Hochdorf (7) =====\n"+_d)
# wspólny kształt terenu w shaderach
sub("uS:{value:540}" if "uS:{value:540}" in s else "wS:{value:540},","wS:{value:540},hT:{value:null},gm:{value:null},hW:{value:new T.Vector2(540,2)},")
sub("const G_HK=`uniform float hk,hr;float hG(vec2 p){float x=p.x,z=p.y;","""const G_HK=`uniform float hk,hr;uniform highp sampler2D hT;uniform vec2 hW;
float hGeo(vec2 p){float n=hW.y-1.;vec2 q=clamp((p/hW.x+.5)*n,vec2(0.),vec2(n-.001)),f=fract(q);ivec2 i=ivec2(q);float b=texelFetch(hT,i+ivec2(0,1),0).r,d=texelFetch(hT,i+ivec2(1,0),0).r;if(f.x+f.y<1.){float a=texelFetch(hT,i,0).r;return a+(d-a)*f.x+(b-a)*f.y;}float c=texelFetch(hT,i+ivec2(1,1),0).r;return c+(b-c)*(1.-f.x)+(d-c)*(1.-f.y);}
float hG(vec2 p){if(hk>6.)return hGeo(p);float x=p.x,z=p.y;""")
_n=s.count("hk:U.hk,");s=s.replace("hk:U.hk,","hk:U.hk,hT:U.hT,hW:U.hW,gm:U.gm,");print('hk uniform',_n)
sub("function height(x,z){if(level===5)","function height(x,z){if(level>5)return geoH(x,z);if(level===5)")
sub("const baseH=(x,z)=>{","const baseH=(x,z)=>{if(level>5)return geoH(x,z);")
sub("k=clamp((r-(WS>540?1080:300))/1500,0,1)","k=clamp((r-(level>5?WS*.72:WS>540?1080:300))/1500,0,1)")
sub("return s*(a-.55)*(","if(level>5){let e=GX[level],q=1;if(e.lake){let t=clamp((.35*x-z)/r*1.2+(x<0?.1:-.6),0,1);q=x<200&&z<0?1-t:x<0?.45:1}return s*max(-.05,a-.35)*e.far*q}\nreturn s*(a-.55)*(")
sub("new T.PlaneGeometry(WS,WS,tier?440:300,tier?440:300)","new T.PlaneGeometry(WS,WS,GEO?GEO.gn-1:tier?440:300,GEO?GEO.gn-1:tier?440:300)")
# teren: kolor pól ze zdjęcia lotniczego, struktura z gry
sub("uniform float snowA,lev,wS;varying vec3 wP,wN;","uniform float snowA,lev,wS,hk;uniform sampler2D gm;varying vec3 wP,wN;")
sub("U.lev,wS:U.wS,dT:U.dT,Lk:","U.lev,wS:U.wS,hk:U.hk,gm:U.gm,dT:U.dT,Lk:")
sub("[0,1,3,2],[0,1,3,2]][level]","[0,1,3,2],[0,1,3,2],[0,1,3,2],[0,1,3,2]][level]")
sub("float h=dot(vec4(n0.z,n1.z,n2.z,n3.z),w);","""if(hk>6.){vec3 ph=texture2D(gm,wP.xz/wS+.5).rgb;float lm=dot(c,vec3(.3,.55,.15)),crp=smoothstep(.2,.6,ct.b)*step(ct.r,.3);vec3 tn=ph*mix(vec3(.80,.86,.72),vec3(1.02,.98,.90),smoothstep(.08,.3,ph.r))*1.12;vec3 k2=tn*clamp(lm/.105,.35,2.1);
float fur=sin((wP.x*.93+wP.z*.36+2.*m2)*5.2);k2*=1.+crp*.13*fur*(1.-smoothstep(25.,110.,dc));c=mix(c,k2,.80*(1.-al*.75)*(1.-rd*.55));}
float h=dot(vec4(n0.z,n1.z,n2.z,n3.z),w);""")
sub("c*=1.-.45*wet;c=mix(c,c*.45,pud);","if(hk>6.){wet*=.25;pud=0.;}c*=1.-.45*wet;c=mix(c,c*.45,pud);")
sub("diffuseColor.rgb=c;gR=.95;","if(hk>6.){float e=max(abs(wP.x),abs(wP.z))-wS*.5;vec3 ph=texture2D(gm,clamp(wP.xz/wS+.5,.004,.996)).rgb;c=mix(ph*vec3(.88,.92,.78)*1.1,c,smoothstep(-20.,160.,e+m3*60.));}diffuseColor.rgb=c;gR=.95;")
# trawa: kolor łąki z podłoża, zboże na polach, krótko tam, gdzie goła ziemia
sub("uniform float time,L,far,lev,wS;","uniform float time,L,far,lev,wS;uniform sampler2D gm;")
sub("float d=distance(root,c);float ed=","float gst=1.;vec3 gph=vec3(.1);if(hk>6.){gph=texture2D(gm,root/wS+.5).rgb;float gn=(gph.g-max(gph.r*.93,gph.b*.95))/max(gph.g,.02);gst=smoothstep(-.09,.07,gn);wheat=step(.35,ct.b)*step(ct.r,.12)*step(.5,gst);}\nfloat d=distance(root,c);float ed=")
sub("h*=ed*(1.-smoothstep(.10,.45,","if(hk>6.){h*=mix(.16,1.,gst)*mix(1.,.30,smoothstep(.05,.13,ct.b)*(1.-smoothstep(.2,.3,ct.b)));if(wheat>.5)h*=.72;}h*=ed*(1.-smoothstep(.10,.45,")
sub("gC=mix(lo,hi,smoothstep(0.,.75,t))*(.8+.45*r1);","if(hk>6.){vec3 q=gph*vec3(1.0,1.12,.72);if(wheat>.5){lo=q*.55;hi=q*1.7*(.75+.5*r1);}else{hi=mix(hi,q*1.9,.55);lo=mix(lo,q*.7,.5);}}gC=mix(lo,hi,smoothstep(0.,.75,t))*(.8+.45*r1);")
# większa mapa podłoża
sub("el.width=el.height=ctlS*2;let g=el.getContext('2d',{willReadFrequently:true}),S=ctlS*2","el.width=el.height=ctlS*(GEO&&tier?4:2);let g=el.getContext('2d',{willReadFrequently:true}),S=el.width")
sub("if(level===5)rideCtl(g);","if(GEO)geoCtl(g);else if(level===5)rideCtl(g);")
# świat
sub("level===5?{left:-380,","level>4?{left:-380,")
sub("(level===3||level===5))for","(level===3||level>4))for")
sub("if(level===5)rideTown(G,put);","if(GEO)geoTown(G,put);else if(level===5)rideTown(G,put);")
sub("if(level===5){if(G.I.length)G.build(worldMat,130)}","if(level>4){if(G.I.length)G.build(worldMat,GEO?160:130)}")
sub("level=i;WS=U.wS.value=i===5?RW:540;","level=i;if(i>4)rideMap(i);else GEO=null;WS=U.wS.value=i>4?RW:540;")
for _a in ["if(level===5||!ground)return;if(pvp","if(level===5||!ground)return;preFrac()","if(level===5)return null;let g={x,z,r,kind","if(level===5||bldDepth)"]: sub(_a,_a.replace("level===5","level>4"))
sub("loadLevel(level===5?0:level)","loadLevel(level>4?0:level)")
# nawierzchnie dróg
sub("if(ty>2.5)mk=max(","if(ty>2.5&&ty<4.5)mk=max(")
sub("mk*=ty>2.5?1.:off;","mk*=ty>2.5?1.:off;if(ty>4.5)mk=0.;")
sub("rRo=mix(.80+.14*n2-.10*tr,.62,mk);diffuseColor.rgb=c;","""rRo=mix(.80+.14*n2-.10*tr,.62,mk);
if(ty>5.5){float f1=1.-smoothstep(25.,90.,dc);
if(ty<6.5){if(W<50.&&ax>W-.45+(n2-.5)*1.3)discard;c=texture(gA,vec3(u*.42,4.)).rgb*mix(vec3(.95,.90,.80),vec3(1.15,1.08,.95),n1)*(1.-.22*tr);rRo=.95;}
else if(ty<7.5){vec2 b=vR.w>1.5?u*vec2(5.,10.):vec2(u.x*.97+u.y*.14,-u.x*.14+u.y*.97)/2.4;if(vR.w>1.5)b.x+=.5*mod(floor(b.y),2.);vec2 g2=abs(fract(b)-.5);float jw=vR.w>1.5?.44:.485;float j=max(smoothstep(jw,.5,g2.x),smoothstep(jw,.5,g2.y))*(vR.w>1.5?f1:1.);c=mix(vec3(.24,.235,.225),vec3(.33,.32,.30),n1)*(.86+.28*h21(floor(b))*(vR.w>1.5?f1:1.)+.14*(n2-.5));c*=1.-.45*j;rRo=.85;}
else if(ty<8.5){float e=min(abs(ax-.62)-.34,9.);if(e>(n2-.5)*.55)discard;c=mix(vec3(.10,.075,.048),vec3(.17,.13,.085),n1)*(.7+.6*n2);rRo=.97;}
else if(ty<9.5){if(fract(vQ.x*.95+.25)>.5)discard;c=(vR.w>1.5?vec3(.62,.40,.03):vec3(.60,.60,.56))*(.55+.5*smoothstep(.25,.6,n2+n1*.3));rRo=.6;}
else if(ty<10.5){if(ax>W-.2+(n2-.5)*.9)discard;c=texture(gA,vec3(u*.55,4.)).rgb*vec3(.78,.72,.66);float sl=step(ax,1.25)*(1.-smoothstep(.24,.27,mod(vQ.y,.62)));c=mix(c,vec3(.20,.19,.175)*(.7+.6*n2),sl);rRo=.93;}
else if(ty<11.5){c=texture(gA,vec3(u*.31,0.)).rgb*vec3(.62,.95,.42)*(.92+.16*step(.5,fract(u.x*.11)));rRo=.95;}
else if(ty<12.5){c=mix(vec3(.24,.075,.045),vec3(.28,.09,.055),n1)*(.85+.3*n2);rRo=.9;}
else if(ty<13.5){c=vec3(.02,.05,.055)*(.8+.4*n1);rRo=.10;}
else c=vec3(.34,.335,.32)*(.75+.5*n2);}
diffuseColor.rgb=c;""")
# ruch: ulice jednokierunkowe
sub("let j=o.length?o[Math.random()*o.length|0]:c.n0;","if(GEO&&o.length>1){let w=o.filter(j=>!B.e.find(e=>e[0]===j)[2]);if(w.length)o=w}let j=o.length?o[Math.random()*o.length|0]:c.n0;")
sub("let n=NODES[i],j=n.e[Math.random()*n.e.length|0][0],m=NODES[j]","let n=NODES[i],we=n.e.filter(e=>!e[2]),j=(we.length?we:n.e)[Math.random()*(we.length||n.e.length)|0][0],m=NODES[j]")
sub("c.x=clamp(c.x,-955,955);c.z=clamp(c.z,-955,955)}","c.x=clamp(c.x,45-RW/2,RW/2-45);c.z=clamp(c.z,45-RW/2,RW/2-45);if(GEO)geoSplash(c,dt)}",2)
sub("(abs(h.x)<240&&abs(h.z)<240?66:44)","(!GEO&&abs(h.x)<240&&abs(h.z)<240?66:44)")
sub("if(home){let a=[...NODES.keys()].filter(i=>NODES[i].k===1&&NODES[i].e.length===2);","if(home){let a=[...NODES.keys()].filter(i=>NODES[i].e.length===2&&(GEO?NODES[i].k===2&&NODES[i].w>=3.5&&hypot(NODES[i].x-(GEO.ch?-40:-60),NODES[i].z-(GEO.ch?700:-150))<230:NODES[i].k===1));")
# wyścigi, warsztaty, fotoradary, przedmioty
sub("function nfInit(){GARS=[","function nfInit(){if(GEO){GARS=GEO.gar.map(p=>{let n=NODES[nearNode(...p)];return {x:n.x,z:n.z}});RACES=GEO.races}else{GARS=[")
sub("pts:[[225,-135],[400,-330],[650,-430],[830,300],[430,80],[225,45]]}]","pts:[[225,-135],[400,-330],[650,-430],[830,300],[430,80],[225,45]]}]}")
sub("TRAPS=[[-820,-120],[560,745],[812,120],[-45,90],[135,-60],[-430,-30],[600,-760]].map(([x,z],i)=>{","TRAPS=(GEO?GEO.traps:[[-820,-120],[560,745],[812,120],[-45,90],[135,-60],[-430,-30],[600,-760]]).map(([x,z],i)=>{if(GEO)i+=(level-5)*100;")
sub("lim:n.k===0?180:n.k===1?90:110,t:0}","lim:GEO?(nr_(n.x,n.z)?50:90):n.k===0?180:n.k===1?90:110,t:0}")
sub("function nfInit(){","const nr_=(x,z)=>GEO.nr(x,z)\nfunction nfInit(){")
# mapa i menu
sub("g.lineCap=g.lineJoin='round';g.fillStyle='#8d8b80';for(let b of solids)","g.lineCap=g.lineJoin='round';if(GEO)geoMap(g);g.fillStyle='#8d8b80';for(let b of solids)")
sub("r.p.forEach(q=>g.lineTo(...q));g.stroke()}return mapCv=e}","r.p.forEach(q=>g.lineTo(...q));g.stroke()}if(GEO)geoNames(g);return mapCv=e}")
sub("S=1600;e.width=e.height=S;let g=e.getContext('2d');g.setTransform(S/RW","S=GEO?2600:1600;e.width=e.height=S;let g=e.getContext('2d');g.setTransform(S/RW")
sub("function rideLoad(){loadLevel(5);","const RMAPS=[5,6,7],rmapOf=v=>RMAPS.includes(+v)?+v:5\nfunction rideLoad(l=RT_.map){loadLevel(rmapOf(l));")
sub("function rideUi(){$('rcar').value=RT_.type;","function rideUi(){$('rmap').value=rmapOf(RT_.map);$('rsrc').hidden=!GEO;$('rsrc').textContent=GEO?(GEO.ch?'© OpenStreetMap contributors, © swisstopo':'© OpenStreetMap contributors, GUGiK (geoportal.gov.pl)'):'';$('rcar').value=RT_.type;")
sub("$('rcops').onchange=","$('rmap').onchange=e=>{RT_.map=+e.target.value;saveRide();rideLoad();rideUi();$('menu').style.display='none';$('ridem').hidden=false;e.target.blur()};$('mprmap').onchange=e=>{RT_.map=+e.target.value;saveRide()};$('rcops').onchange=")
sub("level:$('cmode').value==='ride'?5:","level:$('cmode').value==='ride'?rmapOf($('mprmap').value):")
sub("pvp=true;rideLoad();me.id=NET.id;","pvp=true;rideLoad(m.cfg.level);me.id=NET.id;")
sub("$('mpcar').value=RT_.type;let s=$('mpcol')","$('mprmf').hidden=m!=='ride'||NET.on&&!NET.host;$('mprmap').value=rmapOf(RT_.map);$('mpcar').value=RT_.type;let s=$('mpcol')")
# nazwa ulicy przy minimapie
sub("nfHud(now);if(age<14","nfHud(now);if(GEO&&!keys.KeyM){if(now>(GEO.nt||0)){GEO.nt=now+500;let n=NODES[nearNode(RC.x,RC.z)];GEO.st=hypot(n.x-RC.x,n.z-RC.z)<14?n.n:''}if(GEO.st)label(RAW+GEO.st,132,H-250,15,white)}if(age<14")
# zamieszkane miasto: ściany bez wojennych zacieków
sub("else{c*=.70+.60*g1;c*=.80+.40*g2;","else{float cl=hk>6.?.28:1.;c*=mix(1.,.70+.60*g1,cl);c*=mix(1.,.80+.40*g2,cl);")
sub("c*=1.-.34*up1*smoothstep(.50,.72,st);","c*=1.-.34*cl*up1*smoothstep(.50,.72,st);")
sub("vec3(.012,.009,.006),dm*.80);","vec3(.012,.009,.006),dm*.80*(cl*.6+.4));")
sub("(.7+.6*st),ms*.55);}","(.7+.6*st),ms*.55*cl);}")
# blacha trapezowa bez rdzy
sub("vec3 bc=diffuseColor.rgb;lit=vec3(0.);","if(hk>6.&&L==5){float rbx=bU.x*SC[5]*3.2,q=fract(rbx),e=smoothstep(.0,.1,q)-smoothstep(.45,.55,q),fw=1.-smoothstep(.15,.5,fwidth(rbx));t=mean[5]*mix(1.,.86+.22*e,fw)*(.92+.16*texture2D(dT,bU*.4).g);nh=vec3(.5+(smoothstep(.1,.0,abs(q-.05))-smoothstep(.1,.0,abs(q-.5)))*.22*fw,.5,.95);}\nvec3 bc=diffuseColor.rgb;lit=vec3(0.);")
# więcej aut na dużych mapach, kamera nad lustrem wody
sub("if(TRAF.length<(tier?10:6)&&","if(TRAF.length<(tier?GEO?16:10:6)&&")
sub("let q=shake+(sp>55?(sp-55)*.00022:0);","if(GEO){let p=camera.position,w=surfMap[(clamp(p.z,-RW/2+1,RW/2-1)+RW/2|0)*RW+(clamp(p.x,-RW/2+1,RW/2-1)+RW/2|0)]&4?geoWater(p.x,p.z):null;if(w)p.y=max(p.y,w.y+.7)}let q=shake+(sp>55?(sp-55)*.00022:0);")
# dym i kurz tuż przed kamerą auta nie zasłaniają całego ekranu
sub(":Math.pow(1-t,.85))",":Math.pow(1-t,.85))*(ride&&f.k===0?clamp((f.p.distanceTo(camera.position)-s*.6)/6,.04,1):1)")
