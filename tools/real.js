// ===== ODBICIE PŁASKIE: drugi widok spod tafli najbliższej widocznej wody =====
const WU={mT:{value:null},mM:{value:new T.Matrix4},mY:{value:-1e4},mOn:{value:0}}
let WSEE=[],MR={rt:null,cam:new T.PerspectiveCamera,f:0,t:0}
// karta graficzna sama mówi, czy tafla jest widoczna; za domem lub wzgórzem odbicie nie jest liczone
function waterSee(m,w){let g=gl2,q=g.createQuery(),o={m,w,vis:false,at:-9,busy:false,open:false};WSEE.push(o)
m.onBeforeRender=(r,s,c)=>{if(c!==camera||o.open)return;if(o.busy&&g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE)){o.vis=!!g.getQueryParameter(q,g.QUERY_RESULT);o.busy=false;o.at=MR.f}if(!o.busy){g.beginQuery(g.ANY_SAMPLES_PASSED_CONSERVATIVE,q);o.open=true}}
m.onAfterRender=(r,s,c)=>{if(!o.open)return;g.endQuery(g.ANY_SAMPLES_PASSED_CONSERVATIVE);o.open=false;o.busy=true}
m.geometry.addEventListener('dispose',()=>{g.deleteQuery(q);WSEE=WSEE.filter(e=>e!==o)})}
function mirror(){MR.f++;let k=QT().mir,best=null,bd=650,p=camera.position
if(k)for(let o of WSEE){if(!o.vis||MR.f-o.at>8||p.y<o.w.y+.08)continue;let b=o.w.b,d=hypot(max(b[0]-p.x,0,p.x-b[1]),max(b[2]-p.z,0,p.z-b[3]));if(d<bd){bd=d;best=o}}
if(!best){WU.mOn.value=0;return}
let w=max(64,Math.round(RT.w*k)),h=max(64,Math.round(RT.h*k));if(!MR.rt||MR.rt.width!==w||MR.rt.height!==h){MR.rt?.dispose();MR.rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});WU.mT.value=MR.rt.texture}
// kamera odbita w poziomej płaszczyźnie: ten sam rzut, spojrzenie z dołu do góry
let y=best.w.y,c=MR.cam,e=camera.matrixWorld.elements,f=V(-e[8],-e[9],-e[10]),u=V(e[4],e[5],e[6]);c.position.set(p.x,2*y-p.y,p.z);c.up.set(u.x,-u.y,u.z);c.lookAt(p.x+f.x,2*y-p.y-f.y,p.z+f.z);c.up.negate();c.near=camera.near;c.far=camera.far;c.updateMatrixWorld()
c.projectionMatrix.copy(camera.projectionMatrix)
// c.lookAt z odwróconą osią góry obraca obraz; macierz tekstury liczona z tej samej kamery to znosi
WU.mM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse)
// przycięcie wszystkiego poniżej tafli przez skośną bliską płaszczyznę
let P=new T.Plane().setFromNormalAndCoplanarPoint(V(0,1,0),V(0,y-.04,0)).applyMatrix4(c.matrixWorldInverse),q=new T.Vector4(P.normal.x,P.normal.y,P.normal.z,P.constant),M=c.projectionMatrix.elements,a=new T.Vector4((Math.sign(q.x)+M[8])/M[0],(Math.sign(q.y)+M[9])/M[5],-1,(1+M[10])/M[14]);q.multiplyScalar(2/q.dot(a));M[2]=q.x;M[6]=q.y;M[10]=q.z+1;M[14]=q.w;c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
let hid=[...grassObj,...WSEE.map(o=>o.m),wthM].filter(o=>o&&o.visible);for(let o of hid)o.visible=false
let au=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;skyBall.position.copy(c.position)
renderer.setRenderTarget(MR.rt);renderer.render(scene,c)
renderer.shadowMap.autoUpdate=au;skyBall.position.copy(p);for(let o of hid)o.visible=true
WU.mY.value=y;WU.mOn.value=1}
// ===== WODA: fale, załamanie, dno z kaustykami, barwa zależna od głębokości =====
const WATER_FP=()=>`${G_HK}${G_SKYUV}
uniform sampler2D dT,sky,mT;uniform float time,mY,mOn;uniform mat4 mM;uniform vec3 sunDir,sunCol;varying vec3 wP;
const vec4 WV[6]=vec4[6](vec4(.86,.51,2.9,.034),vec4(-.34,.94,4.7,.030),vec4(.97,-.24,7.3,.026),vec4(.42,.91,11.3,.022),vec4(-.80,.60,17.,.017),vec4(.11,-.99,24.,.013));
vec2 wWarp(vec2 p){return p+(texture2D(dT,p*.017+time*.0011).rg-.5)*3.2+(texture2D(dT,p*.071).gr-.5)*.9;}
// nachylenie fal; drobne fale gasną, gdy są mniejsze od piksela
vec2 wSlope(vec2 p,float px){vec2 g=vec2(0.);for(int i=0;i<6;i++){vec4 w=WV[i];float f=exp(-pow(w.z*px*.45,2.));g-=w.xy*w.w*f*sin(dot(w.xy,p)*w.z+sqrt(9.81*w.z)*time*.55);}return g;}
// kaustyki: krzywizna fal działa jak soczewka, jasność to odwrotność pola, na które rozchodzi się wiązka
float wCau(vec2 p,float d,float s){vec3 h=vec3(0.);for(int i=0;i<5;i++){vec4 w=WV[i];float c=w.w*w.z*cos(dot(w.xy,p)*w.z+sqrt(9.81*w.z)*time*.55);h-=vec3(w.x*w.x,w.y*w.y,w.x*w.y)*c;}
float f=s*min(.55+d*.75,1.9);float q=(1.-f*h.x)*(1.-f*h.y)-f*f*h.z*h.z;return min(1./(abs(q)+.16),5.)*.72;}
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2
float sunSh();
#endif
float wSun(){
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2
return sunSh();
#else
return 1.;
#endif
}`
const WATER_NRM=`float wD=length(vViewPosition);vec2 wp2=wWarp(wP.xz);float wk=.35+.65*smoothstep(.35,.65,texture2D(dT,wP.xz*.021+time*.0021).g);vec2 wS_=wSlope(wp2,max(fwidth(wP.x),fwidth(wP.z)))*wk/(1.+wD*.006);
normal=normalize((viewMatrix*vec4(-wS_.x,1.,-wS_.y,0.)).xyz);`
const WATER_EMI=`{vec3 V_=normalize(cameraPosition-wP),N_=normalize(vec3(-wS_.x,1.,-wS_.y));float nv=clamp(dot(N_,V_),0.,1.);
bool in_=hk>6.&&all(lessThan(abs((wP.xz-hW.zw)/hW.xy),vec2(.497)));float d0=in_?wP.y-hG(wP.xz):3.,dd=clamp(d0,0.,4.);
vec3 T_=refract(-V_,N_,.752);float ty=max(-T_.y,.35);vec2 bp=wP.xz+T_.xz/ty*dd;if(in_){dd=clamp(mix(dd,wP.y-hG(bp),.7),.02,4.);bp=wP.xz+T_.xz/ty*dd;}
float pl=dd/ty,sh=wSun(),sy=max(sunDir.y,.0);const vec3 ex=vec3(.74,.50,.66);
vec3 am=min(textureLod(sky,skyUv(vec3(.2,.95,.1)),5.).rgb,vec3(4.))*.75,sl=sunCol*sh*sy*.318;
float n1=texture2D(dT,bp*.21).g,n2=texture2D(dT,bp*1.3).a,n3=texture2D(dT,bp*.047+.3).g;
vec3 al=mix(vec3(.20,.165,.105),vec3(.105,.098,.055),smoothstep(.42,.62,n3*.6+n1*.4))*(.55+.5*n1+.6*(n2-.3));
float cf=smoothstep(60.,18.,wD);vec2 cp=wWarp(bp+sunDir.xz*dd*.6);vec3 cu=vec3(1.);if(cf>.01&&sh>.01)cu=mix(vec3(1.),vec3(wCau(cp,dd,1.9),wCau(cp,dd,2.0),wCau(cp,dd,2.1)),cf*smoothstep(0.,.16,dd));
vec3 bt=al*(sl*cu*exp(-ex*dd*1.15)+am*exp(-ex*dd))*exp(-ex*pl);
vec3 sc=vec3(.024,.036,.026)*(.75+.5*n3)*(sl*1.5+am)*(1.-exp(-ex*pl));
sc+=vec3(.010,.030,.018)*sunCol*sh*pow(max(dot(-V_,normalize(sunDir*vec3(1.,.2,1.))),0.),4.)*smoothstep(.0,.09,length(wS_))*(1.-nv);
vec3 R_=reflect(-V_,N_);vec3 rf=min(textureLod(sky,skyUv(vec3(R_.x,max(R_.y,.02),R_.z)),1.5).rgb,vec3(5.));rf=mix(rf*vec3(.16,.18,.13),rf,smoothstep(.0,.16,R_.y));
if(mOn>.5&&abs(wP.y-mY)<.06){vec4 q=mM*vec4(wP,1.);vec2 u=q.xy/q.w,k=vec2(wS_.x*viewMatrix[0][0]+wS_.y*viewMatrix[2][0],wS_.x*viewMatrix[0][2]+wS_.y*viewMatrix[2][2]);u+=vec2(-k.x*.45,k.y*.80)*smoothstep(0.,6.,wD);
vec2 e=min(u,1.-u);float in2=smoothstep(-.02,.03,min(e.x,e.y));u=clamp(u,.002,.998);float lo=1.2*smoothstep(8.,160.,wD);vec3 pr=textureLod(mT,u,lo).rgb*.5+textureLod(mT,u+vec2(0.,.006),lo+.7).rgb*.25+textureLod(mT,u-vec2(0.,.006),lo+.7).rgb*.25;rf=mix(rf,min(pr,vec3(5.)),in2);}
float F=.02+.98*pow(1.-nv,5.);totalEmissiveRadiance+=mix(bt+sc,rf,F);
diffuseColor.a=smoothstep(-.01,.07,d0+(n1-.5)*.05);}`
function waterMake(){return patch(new T.MeshStandardMaterial({color:0,roughness:.09,metalness:0,envMapIntensity:0,transparent:true}),{u:{...WU,time:U.time,dT:U.dT,sky:U.sky,sunDir:U.sunDir,sunCol:U.sunCol,hk:U.hk,hr:U.hr,hT:U.hT,hW:U.hW},vp:'varying vec3 wP;',vw:'wP=transformed;',fp:WATER_FP(),nrm:WATER_NRM,emi:WATER_EMI})}
