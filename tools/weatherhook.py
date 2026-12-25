# ===== POGODA =====
sub('const U={','const U={wet:{value:0},sn2:{value:0},')
sub("function frame(now){\n",rd('tools/weather.js')+"function frame(now){\n")
sub("mouseStep(now);if(ride)rideFrame(dt,now);","mouseStep(now);wthStep(dt,now);if(ride)rideFrame(dt,now);")
sub("bakeSky(gc);scene.environment=envRT.texture\nscene.background=null","wth1(gc);bakeSky(gc);scene.environment=envRT.texture\nscene.background=null")
sub("multiplyScalar(P<2?.35+1.2*k:.05);bakeSky(gc);","multiplyScalar(P<2?.35+1.2*k:.05);wth1(gc);bakeSky(gc);")
sub("L.fog[2],[1,.6,1][period]);hourKeep()}","L.fog[2],[1,.6,1][period]);wth2(f);hourKeep()}")
sub("L.fog[2],P<2?.55+.45*k:1)\n","L.fog[2],P<2?.55+.45*k:1);wth2(f)\n")
sub("u.expo.value=expo","u.expo.value=expo*(1+WTHF)")
# siła cienia chmur jedzie w promieniu cienia dalekiej kaskady
sub("return mix(.40,1.,smoothstep(.30,.46,n));}","return mix(1.,mix(.40,1.,smoothstep(.30,.46,n)),clamp(directionalLightShadows[1].shadowRadius-1.,0.,1.));}")
# mokre powierzchnie i kałuże
sub("if(foli)f=f.replace('#include <lights_physical_pars_fragment>',FOLI_LIGHT)","if(foli)f=f.replace('#include <lights_physical_pars_fragment>',FOLI_LIGHT);else if(m.isMeshStandardMaterial){s.uniforms.wetW=U.wet;s.uniforms.snW=U.sn2;f='#define SNK '+(m.userData.sn||0).toFixed(2)+'\\nuniform float wetW,snW;float wtH(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);return mix(mix(h.x,h.y,u.x),mix(h.z,h.w,u.x),u.y);}\\n'+f;f=f.replace('#include <emissivemap_fragment>',WETF+'\\n#include <emissivemap_fragment>')}")
sub("function patch(m,{","const WETF=`\n#ifndef FLAT_SHADED\nif(wetW>.01){vec3 wu_=viewMatrix[1].xyz;float up_=dot(normalize(vNormal),wu_)*(gl_FrontFacing?1.:-1.),w_=wetW*smoothstep(.45,.95,up_);vec2 wp_=(transpose(mat3(viewMatrix))*(-vViewPosition)+cameraPosition).xz;float pd_=w_*smoothstep(.985,.998,up_)*smoothstep(.60,.74,wtH(wp_*.22)*.65+wtH(wp_*.9+7.)*.35);diffuseColor.rgb*=1.-.34*w_-.20*pd_;roughnessFactor=mix(roughnessFactor,min(roughnessFactor,.42),w_*.8);roughnessFactor=mix(roughnessFactor,.07,pd_);normal=normalize(mix(normal,normalize(vNormal),pd_*.92));}\nif(SNK>.01&&snW>.01){vec3 wu_=viewMatrix[1].xyz;float up_=abs(dot(normalize(vNormal),wu_));vec2 wp_=(transpose(mat3(viewMatrix))*(-vViewPosition)+cameraPosition).xz;float n_=wtH(wp_*.31)*.55+wtH(wp_*1.7)*.28+wtH(wp_*7.3)*.17,s_=snW*smoothstep(.45,.80,up_)*smoothstep(1.-SNK,1.35-SNK,n_);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.70,.74,.80)*(.90+.16*n_),s_);roughnessFactor=mix(roughnessFactor,.88,s_);}\n#endif`\nfunction patch(m,{")
# przyczepność
sub("if(c.gf)for(let i=0;i<4;i++)su[i]*=c.gf[i]","if(c.gf)for(let i=0;i<4;i++)su[i]*=c.gf[i];{let g=wGrip();if(g<1)for(let i=0;i<4;i++)su[i]*=g}")
sub("level===2?.40:.52)*(c.gl??1),n=","level===2?.40:.52)*(c.gl??1)*wGrip(),n=")
sub("let V=hypot(c.u,c.v),g=c.gl??1;if(V<3)return;","let V=hypot(c.u,c.v),g=(c.gl??1)*wGrip();if(V<3)return;")
# menu i gra przez internet
sub("sub_('Pora dnia',()=>","sub_('Pogoda',()=>Object.entries(WTHS).map(([k,w])=>({n:w.n,on:()=>WTH===k,fn:()=>wthSet(k)})),'Zmienia się od razu, bez wczytywania mapy.'),sub_('Pora dnia',()=>")
sub("period:+$('ctime').value,","period:+$('ctime').value,wx:$('cwx').value,")
sub("period=m.cfg.period;","wthSet(m.cfg.wx,1);period=m.cfg.period;",2)
# śnieg leży na polach, dachach i trawie, na jezdni tylko płatami
sub("let m=new T.MeshStandardMaterial({roughness:1,metalness:0,envMapIntensity:1})\npatch(m,","let m=new T.MeshStandardMaterial({roughness:1,metalness:0,envMapIntensity:1,userData:{sn:.98}})\npatch(m,")
sub("roadMat_??=patch(new T.MeshStandardMaterial({","roadMat_??=patch(new T.MeshStandardMaterial({userData:{sn:.62},")
sub("patch(m,{foli:true,u:{hk:U.hk,hT:U.hT,","patch(m,{foli:true,u:{sn2:U.sn2,hk:U.hk,hT:U.hT,")
sub("fp:'varying vec3 gC;varying float gT;',col:'diffuseColor.rgb=gC;'","fp:'uniform float sn2;varying vec3 gC;varying float gT;',col:'diffuseColor.rgb=mix(gC,vec3(.66,.70,.76),sn2*(.35+.5*gT));'")
