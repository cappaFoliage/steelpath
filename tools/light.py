# poprawki oświetlenia 2.2.1; wykonywane w build.py
i=s.index("PP.vol=pass(");j=s.index("PP.fog=pass(",i)
s=s[:i]+r"""PP.vol=pass(`in vec2 q;out vec4 o;${G_POS}uniform sampler2D s0,s1;uniform mat4 m0,m1;
float up(vec4 v){return dot(v,vec4(255./256.)/vec4(256.*256.*256.,65536.,256.,1.));}
void main(){float z=texture(dep,q).r;vec3 w=wpos(q,z)-cam;float D=length(w),L=min(D,150.);vec3 d=w/D;const float n=36.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.;
for(float i=0.;i<n;i++){float k=(i+j)/n,t=L*k*k,dt=L*2.*k/n;vec3 p=cam+d*t;vec4 c=m0*vec4(p,1.);float s=1.;if(all(lessThan(abs(c.xy-.5),vec2(.49))))s=step(c.z-.001,up(textureLod(s0,c.xy,0.)));else{c=m1*vec4(p,1.);if(all(lessThan(abs(c.xy-.5),vec2(.49))))s=step(c.z-.002,up(textureLod(s1,c.xy,0.)));}
a+=s*exp(-max(p.y,0.)*.03)*(.1+.9*smoothstep(12.,80.,t))*dt;}
o=vec4(a/150.,min(D,9000.),0.,1.);}`,{...depU,...shU})
// rozmycie, które nie przechodzi przez krawędzie obiektów
PP.vblur=pass(`in vec2 q;out vec4 o;uniform sampler2D src;uniform vec2 dir;
void main(){ivec2 p=ivec2(gl_FragCoord.xy),m=textureSize(src,0)-1,e=ivec2(dir);vec2 c=texelFetch(src,p,0).rg;float a=0.,b=0.;
for(int i=-5;i<=5;i++){vec2 t=texelFetch(src,clamp(p+e*i,ivec2(0),m),0).rg;float w=exp(-float(i*i)*.07-abs(t.g-c.g)/(c.g*.06+.4));a+=t.r*w;b+=w;}
o=vec4(a/b,c.g,0.,1.);}`,{src:{value:null},dir:{value:new T.Vector2}})
"""+s[j:]
i=s.index("float v=0.;if(useVol>.5){");j=s.index("o=vec4(min(c,vec3(60.)),1.);}`",i)
s=s[:i]+"""float v=0.;if(useVol>.5){vec2 g=q/vpx-.5;ivec2 b=ivec2(floor(g)),m=textureSize(vol,0)-1;vec2 f=fract(g);float W=0.,D=min(L,9000.);
for(int i=0;i<4;i++){ivec2 k=ivec2(i&1,i>>1);vec2 t=texelFetch(vol,clamp(b+k,ivec2(0),m),0).rg,h=mix(1.-f,f,vec2(k));float w=(h.x*h.y+.001)*(exp(-abs(t.g-D)/(D*.06+.4))+1e-4);v+=t.r*w;W+=w;}v/=W;}else v=min(L,150.)/150.*.35;
c+=sunCol*v*(.003+.034*pow(mu,9.)+.007*mu*mu)*fogP.x*170.*fogP.w;
"""+s[j:]
sub("vol:new T.WebGLRenderTarget(w>>1,h>>1,o),","vol:new T.WebGLRenderTarget(w>>1,h>>1,o),vol2:new T.WebGLRenderTarget(w>>1,h>>1,o),")
sub("PP.vol.run(RT.vol)}","PP.vol.run(RT.vol);let b=PP.vblur.u;b.src.value=RT.vol.texture;b.dir.value.set(2,0);PP.vblur.run(RT.vol2);b.src.value=RT.vol2.texture;b.dir.value.set(0,2);PP.vblur.run(RT.vol)}")
# cień słońca: jedna ścieżka wyjścia, bez niezainicjowanej wartości
i=s.index("float sunSh(){");j=s.index("#endif",i)
s=s[:i]+"""float sunSh(){vec3 e=vDirectionalShadowCoord[0].xyz;vec2 a=abs(e.xy-.5)*2.;float k=max(a.x,a.y),r=1.;
if(k<1.)r=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
if(k>=.86)r=mix(r,farSh(),smoothstep(.86,1.,k));
return r;}
"""+s[j:]
# chmury: wygładzenie ziarna z próbkowania
sub("vec4 s=texture2D(sky,skyUv(vec3(d.x,max(d.y,.002),d.z)),.7);","vec2 su=skyUv(vec3(d.x,max(d.y,.002),d.z)),sp=1./vec2(textureSize(sky,0));vec4 s=vec4(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)s+=texture2D(sky,su+vec2(x,y)*sp*1.2)*float((2-abs(x))*(2-abs(y)))/16.;")
# noc: jaśniejszy teren, ciemniejsze chmury
sub("sl=vec3(.42,.52,.75)*.62;","sl=vec3(.42,.52,.75)*.30;")
sub("[0x9dbdff,.62]","[0x9dbdff,.80]");sub("1.0,2.4][period]","1.0,2.9][period]")
sub("gc:{value:new T.Color}}","gc:{value:new T.Color},ek:{value:1}}")
sub("uniform sampler2D sky;uniform vec3 gc;${G_SKYUV}","uniform sampler2D sky;uniform vec3 gc;uniform float ek;${G_SKYUV}")
sub("gl_FragColor=vec4(mix(c,gc,smoothstep(.02,-.06,d.y)),1.);","gl_FragColor=vec4(mix(c,gc,smoothstep(.02,-.06,d.y))*ek,1.);")
sub("uniforms.gc.value.copy(groundCol)","uniforms.gc.value.copy(groundCol);envScene.children[0].material.uniforms.ek.value=period===2?2.6:1")
# latarnie: świeci szyba w kształcie obudowy, nie kule
sub("lamp(scene,x,y+5.05,z,0xffb663,2.4,[.26,.36,.26])","lamp(scene,x,y+5.05,z,0xffb663,2.4,[.37,.5,.37],box)")
sub("function lamp(parent,x,y,z,color,size,scale){","function lamp(parent,x,y,z,color,size,scale,geo){")
sub("new T.Mesh(lampLens,new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(5)}))","new T.Mesh(geo||lampLens,new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(geo?(period===2?1.6:2.4):5)}))")
sub("new T.PointLight(0xffac54,95,24,1.8)","new T.PointLight(0xffb870,period===2?62:42,24,1.8)")
sub("new T.SpotLight(0xffedc4,1290,","new T.SpotLight(0xffedc4,period===2?950:1290,")
sub("textureLod(sky,skyUv(normalize(vec3(d.x,max(d.y,0.)*.6+.045,d.z))),4.2).rgb*fogP.w;","textureLod(sky,skyUv(normalize(vec3(d.x,max(d.y,0.)*.6+.045,d.z))),4.2).rgb;")
sub("L.fog[1],L.fog[2],1)}","L.fog[1],L.fog[2],[1,.6,1][period])}")
sub("if(zs[i]>.999999)l=2500.;","if(zs[i]>.999999)continue;")
# kolor mgły: szeroka średnia nieba niezależna od rozdzielczości, bez kształtów chmur
i=s.index("vec3 hz=textureLod(sky,skyUv(normalize(vec3(d.x,max(d.y,0.)*.6");j=s.index("float hf=fogP.y",i)
s=s[:i]+"""vec3 hz=vec3(0.);float hl=log2(float(textureSize(sky,0).x)/24.),hw=0.;for(int i=-4;i<=4;i++){float a=float(i)*.17,g=exp(-float(i*i)*.09);vec2 x=mat2(cos(a),sin(a),-sin(a),cos(a))*normalize(d.xz+1e-5);hz+=min(textureLod(sky,skyUv(normalize(vec3(x.x,max(d.y,0.)*.5+.09,x.y))),hl).rgb,vec3(6.))*g;hw+=g;}hz*=mix(.45,1.,smoothstep(.6,1.,fogP.w))/hw;
"""+s[j:]
