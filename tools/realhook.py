# ===== FOTOREALIZM 2.25: odbicia, kaustyki, miękkie cienie, przeświecanie, obrys, mgła =====
for a,b in [("lod:42,sky:768","lod:42,sky:768,mir:0,pcss:0"),("lod:58,sky:1280","lod:58,sky:1280,mir:.3,pcss:0"),("lod:78,sky:1792","lod:78,sky:1792,mir:.45,pcss:1"),("lod:110,sky:2048","lod:110,sky:2048,mir:.6,pcss:1")]: sub(a,b)
sub("let expo=1\nfunction drawWorld(now){",rd('tools/real.js')+"\nlet expo=1\nfunction drawWorld(now){")
sub("greenery(now);fxUpload()\nrenderer.setRenderTarget(RT.main)","greenery(now);fxUpload();mirror()\nrenderer.setRenderTarget(RT.main)")
# --- woda
i=s.index("function geoLake(){waterMat_??=patch(");j=s.index("for(let w of GEO.wat){let p=w.p,n=p.length,o=",i)
s=s[:i]+"function geoLake(){waterMat_??=waterMake()\n"+s[j:]
sub("g.setIndex(I);let m=new T.Mesh(g,waterMat_);m.receiveShadow=true;m.userData.own=1;scene.add(m)}}\n","g.setIndex(I);let m=new T.Mesh(g,waterMat_);m.receiveShadow=true;m.userData.own=1;scene.add(m);waterSee(m,w)}}\n")
# --- cienie: ostre przy styku, coraz bardziej miękkie z odległością od tego, co je rzuca
sub("float sunSh0(){vec3 e=vDirectionalShadowCoord[0].xyz;","""#ifndef HARDSH
float softSh(sampler2D m,vec2 sz,float bias,float R2,vec4 c){vec3 e=c.xyz/c.w;e.z+=bias;if(e.z>1.)return 1.;
vec2 gz=vec2(0.);float tl=.00012;
#ifndef FLAT_SHADED
vec3 L=directionalLights[0].direction,X=normalize(cross(viewMatrix[1].xyz,L)),Y=cross(L,X),n=normalize(vNormal);float nl=dot(n,L);tl=mix(.00055,.00012,smoothstep(.08,.45,abs(nl)));nl=abs(nl)<.10?(nl<0.?-.10:.10):nl;gz=vec2(dot(n,X),dot(n,Y))/nl*R2/399.;
#endif
float a0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,bz=0.,bn=0.,Rs=.45/R2;
for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*Rs,a=float(i)*2.39996+a0;vec2 o=vec2(cos(a),sin(a))*r;float z=unpackRGBAToDepth(textureLod(m,e.xy+o,0.));if(z<e.z+dot(gz,o)-tl){bz+=z;bn+=1.;}}
if(bn<.5)return 1.;
float pen=clamp((e.z-bz/bn)*399.*.016,0.,.45)/R2,tx=1./sz.x;if(pen<tx*2.)return getShadow(m,sz,bias,1.,c);
float v=0.;for(int i=0;i<16;i++){float r=sqrt((float(i)+.5)/16.)*pen,a=float(i)*2.39996+a0;vec2 o=vec2(cos(a),sin(a))*r;v+=step(e.z+dot(gz,o)-tl,unpackRGBAToDepth(textureLod(m,e.xy+o,0.)));}
return v/16.;}
#endif
float sunSh0(){vec3 e=vDirectionalShadowCoord[0].xyz;""")
sub("if(k<1.)r=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);","""if(k<1.){
#ifndef HARDSH
if(directionalLightShadows[0].shadowRadius>9.)r=softSh(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);else
#endif
r=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,1.,vDirectionalShadowCoord[0]);}
#ifndef HARDSH
{vec2 qd=mod(floor(gl_FragCoord.xy),2.)-.5;r-=dFdx(r)*qd.x;r-=dFdy(r)*qd.y;r=clamp(r,0.,1.);}
#endif""")
sub("let s=2*r/light.shadow.mapSize.x,rt=","light.shadow.radius=QT().pcss?2*r:1.6;let s=2*r/light.shadow.mapSize.x,rt=")
# --- światło przechodzące przez liście i trawę, obrys Fresnela, światło w głąb tkaniny i śniegu
sub("float vdl=pow(saturate(dot(-geometryViewDir,directLight.direction)),4.);reflectedLight.directDiffuse+=directLight.color*BRDF_Lambert(material.diffuseColor)*vdl*.6*vec3(1.,1.,.55);')","float vdl=pow(saturate(dot(-geometryViewDir,normalize(directLight.direction+geometryNormal*.30))),3.);vec3 thr=pow(max(material.diffuseColor,vec3(0.)),vec3(.82));reflectedLight.directDiffuse+=directLight.color*BRDF_Lambert(thr)*(vdl*.95+.07)*vec3(1.05,1.08,.38);')")
sub("let patchId=0\n","""const RIM_LIGHT=T.ShaderChunk.lights_physical_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );','float dotNL = saturate( dot( geometryNormal, directLight.direction ) );{float nl_=dot(geometryNormal,directLight.direction),rn=1.-saturate(dot(geometryNormal,geometryViewDir));reflectedLight.directSpecular+=directLight.color*RIMK*rn*rn*rn*rn*saturate(.45-.75*dot(geometryViewDir,directLight.direction))*smoothstep(-.45,.25,nl_);reflectedLight.directDiffuse+=directLight.color*BRDF_Lambert(material.diffuseColor)*SSSC*max((nl_+.40)/1.40-dotNL,0.);}')
if(!RIM_LIGHT.includes('RIMK'))console.error('rim patch')
let patchId=0
""")
sub("if(foli)f=f.replace('#include <lights_physical_pars_fragment>',FOLI_LIGHT);","if(foli)f='#define HARDSH\\n'+f.replace('#include <lights_physical_pars_fragment>',FOLI_LIGHT);else if(m.userData.rim||m.userData.sss||m.isMeshPhysicalMaterial)f='#define RIMK '+(m.userData.rim??.12).toFixed(3)+'\\n#define SSSC vec3('+(m.userData.sss||[0,0,0]).map(v=>v.toFixed(3))+')\\n'+f.replace('#include <lights_physical_pars_fragment>',RIM_LIGHT);if(foli);")
sub("let m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,metalness:1,envMapIntensity:1})","let m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,metalness:1,envMapIntensity:1,userData:{rim:.09}})")
sub("let m=new T.MeshStandardMaterial({roughness:1,metalness:0,envMapIntensity:1,userData:{sn:.98}})","let m=new T.MeshStandardMaterial({roughness:1,metalness:0,envMapIntensity:1,userData:{sn:.98,rim:.001,sss:isSnow()?[.30,.42,.62]:[.10,.07,.04]}})")
# --- chropowatość i drobna rzeźba powierzchni
sub("gR=mix(mix(.96,.55,wet),.045,pud);","gR=mix(mix(clamp(1.02-.34*smoothstep(.40,.95,h)+(m3-.5)*.20,.62,1.),.50,wet),.045,pud);")
sub("ao:'reflectedLight.indirectDiffuse*=gAo;'","ao:'reflectedLight.indirectDiffuse*=gAo;reflectedLight.indirectSpecular*=gAo*gAo;'")
sub("bN=(nh.xy*2.-1.)*vec2(1.,-1.)*(L==10?.4:1.15);","""if(L==8&&${inst?'false':'true'}){float fd=smoothstep(26.,5.,length(cameraPosition-wP))*smoothstep(.10,.22,dot(bc,vec3(.3,.6,.1)));if(fd>.01){vec2 q=bU*1.7;float e=.0035,a0=texture2D(dT,q).a*.65+texture2D(dT,q*3.7).a*.35;nh.xy+=vec2(a0-texture2D(dT,q+vec2(e,0.)).a*.65-texture2D(dT,q*3.7+vec2(e*3.7,0.)).a*.35,-(a0-texture2D(dT,q+vec2(0.,e)).a*.65-texture2D(dT,q*3.7+vec2(0.,e*3.7)).a*.35))*.75*fd;c*=mix(1.,.86+.28*a0,fd);}}
if(L!=6){float q_=dot(t,vec3(.3,.6,.1))/max(dot(mean[L],vec3(.3,.6,.1)),.02);bR=clamp(bR+(.55-nh.z)*.30-(q_-1.)*.16+(g1-.5)*.26,.26,1.);}
bN=(nh.xy*2.-1.)*vec2(1.,-1.)*(L==10?.4:1.15);""")
sub("ao:'reflectedLight.indirectDiffuse*=bA;'","ao:'reflectedLight.indirectDiffuse*=bA;reflectedLight.indirectSpecular*=bA;'")
sub("rough:'roughnessFactor=rRo;'","rough:'roughnessFactor=rRo<.2?rRo:clamp(rRo+(texture2D(dT,wP.xz*.62).g-.5)*.10+(texture2D(dT,wP.xz*2.9).a-.5)*.16,.42,1.);'")
sub("nrm:'normal=normalize(vNormal);'})\nlet dm=","nrm:'normal=normalize(vNormal);',rough:'roughnessFactor=clamp(.88-1.7*dot(diffuseColor.rgb,vec3(.33)),.44,.9);'})\nlet dm=")
sub("diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004),gap*.95);}`});m.customProgramCacheKey=()=>'owp-'+key","diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004),gap*.95);}`,rough:'{float q=vn3(oP*7.)*.6+vn3(oP*23.)*.4;roughnessFactor=clamp(roughnessFactor+(q-.5)*.14+.10*smoothstep(.45,.12,oP.y),.12,1.);}'});m.customProgramCacheKey=()=>'owp-'+key")
# --- mgła objętościowa: dryfujące kłęby przy ziemi, które przecina światło
sub("PP.vol=pass(`in vec2 q;out vec4 o;${G_POS}uniform sampler2D s0,s1;","PP.vol=pass(`precision highp sampler3D;in vec2 q;out vec4 o;${G_POS}uniform sampler3D n3;uniform float tm,gy;uniform sampler2D s0,s1;")
sub("float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.;\nfor(float i","float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.,b=0.;\nfor(float i")
sub("a+=s*exp(-max(p.y,0.)*.03)*(.1+.9*smoothstep(12.,80.,t))*dt;}\no=vec4(a/190.,min(D,9000.),0.,1.);}`,{...depU,...shU})","vec4 nz=textureLod(n3,p*vec3(.0085,.021,.0085)+vec3(tm*.0045,0.,tm*.0021),0.);float ms=smoothstep(.36,.70,nz.r*.7+nz.g*.3);a+=s*exp(-max(p.y,0.)*.03)*(.1+.9*smoothstep(12.,80.,t))*mix(.62,1.42,ms)*dt;b+=ms*exp(-max(p.y-gy,0.)*.17)*smoothstep(8.,60.,t)*dt;}\no=vec4(a/190.,min(D,9000.),b/190.,1.);}`,{...depU,...shU,n3:skyU.n3,tm:U.time,gy:{value:0}})")
sub("vec2 c=texelFetch(src,p,0).rg;float a=0.,b=0.;\nfor(int i=-5;i<=5;i++){vec2 t=texelFetch(src,clamp(p+e*i,ivec2(0),m),0).rg;float w=exp(-float(i*i)*.07-abs(t.g-c.g)/(c.g*.06+.4));a+=t.r*w;b+=w;}\no=vec4(a/b,c.g,0.,1.);}","vec2 c=texelFetch(src,p,0).rg;vec2 a=vec2(0.);float b=0.;\nfor(int i=-5;i<=5;i++){vec3 t=texelFetch(src,clamp(p+e*i,ivec2(0),m),0).rgb;float w=exp(-float(i*i)*.07-abs(t.g-c.g)/(c.g*.06+.4));a+=t.rb*w;b+=w;}\no=vec4(a.x/b,c.g,a.y/b,1.);}")
sub("float mu=max(dot(d,sunDir),0.);\nvec2 pq","float mu=max(dot(d,sunDir),0.),mi=0.;vec3 mz3=vec3(0.);\nvec2 pq")
sub("c=c*T3+hz*(1.-T3)*.80;}","c=c*T3+hz*(1.-T3)*.80;mz3=hz;}")
sub("vec2 t=texelFetch(vol,clamp(b+k,ivec2(0),m),0).rg,h=mix(1.-f,f,vec2(k));float w=(h.x*h.y+.001)*(exp(-abs(t.g-D)/(D*.06+.4))+1e-4);v+=t.r*w;W+=w;}v/=W;}","vec3 t=texelFetch(vol,clamp(b+k,ivec2(0),m),0).rgb;vec2 h=mix(1.-f,f,vec2(k));float w=(h.x*h.y+.001)*(exp(-abs(t.g-D)/(D*.06+.4))+1e-4);v+=t.r*w;mi+=t.b*w;W+=w;}v/=W;mi/=W;}")
sub("c+=sunCol*v*(.0028+","if(mz<.999999){float k=exp(-mi*190.*min(fogP.x,.004)*2.4);c=c*k+mz3*(1.-k)*.86;}\nc+=sunCol*v*(.0028+")
sub("u.m1.value.copy(farLight.shadow.matrix);PP.vol.run(RT.vol)","u.m1.value.copy(farLight.shadow.matrix);u.gy.value=height(camera.position.x,camera.position.z);PP.vol.run(RT.vol)")
# --- poświata tego, co naprawdę świeci: lampy, reflektory, słońce w szybie
sub("c+=max(bl-1.6/expo,0.)*vec3(.05,.030,.016);","{vec3 g=max(bl-mix(1.35,.75,nig)/expo,0.);c+=g/(1.+dot(g,vec3(.33))*.12*expo)*mix(vec3(.062,.043,.028),vec3(.085,.068,.050),nig);}")
# dalekie drzewa stoją przodem także w odbitym widoku
sub("bR=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));","bR=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]))*(viewMatrix[1][1]<0.?-1.:1.);")
# cienie kontaktowe nie padają na powierzchnię, z której wychodzą
sub("(float(i)+j+.35)/9.","(float(i)+j+1.1)/9.")
# kałuża ma gładką taflę także na skraju
sub("+vec3(nm.x,0.,nm.y)*(1.-pud)+lfn)","+vec3(nm.x,0.,nm.y)*(1.-smoothstep(.0,.45,pud))+lfn)")
