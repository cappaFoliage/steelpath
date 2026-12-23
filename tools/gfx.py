# ===== WYGLĄD: światło, niebo, powietrze, roślinność i obraz jak z kamery =====
# --- słońce niżej: długie cienie i ciepłe światło
sub("if(!period)sunDir.set(.78,snow?.42:.52,-.62).normalize()","if(!period)sunDir.set(.86,snow?.34:.40,-.50).normalize()")
sub("let si=[[snow?0xfff0de:0xffe6c4,snow?7.6:9.6],[0xffa262,7.4],[0x9dbdff,.80]][period]","let si=[[snow?0xffecd6:0xffdcae,snow?7.8:10.6],[0xffae78,8.0],[0x9dbdff,.72]][period]")
sub("expo=[snow?.50:.74,1.0,2.9][period]","expo=[snow?.60:.92,1.05,3.5][period]")
# --- chmury: ostrzejsze kłęby, drobny szczegół, wysokie pierzaste
sub("const n=48,d=new Uint8Array(n*n*n*4)","const n=64,d=new Uint8Array(n*n*n*4)")
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);sub(s[i:j],new)
cut("float dens(vec3 p,float hi){float h=(p.y-1400.)/1900.;","float hg(float c,float g)","""uniform float sd;
float dens(vec3 p,float hi){float h=(p.y-1400.)/1900.;if(h<0.||h>1.)return 0.;
float wm=texture(n3,vec3(p.xz*.000050,sd)).r*.62+texture(n3,vec3(p.xz*.000125+.3,sd+.4)).r*.38;
float cv=smoothstep(.70-cover*.55,.86-cover*.42,wm);if(cv<=0.)return 0.;
float top=.22+.78*cv;float pr=smoothstep(0.,.05,h)*(1.-smoothstep(top*.45,top,h));
vec4 b=texture(n3,p*vec3(.00019,.00023,.00019));float sh=b.r*.42+b.g*.58;
float d=sh-(1.-pr*mix(.55,.86,cv));if(d<=0.)return 0.;d*=2.6;
if(hi>.5){vec4 c=texture(n3,p*.00105+.21);float e=1.-(c.g*.6+c.b*.4);d-=e*.62*(1.-min(d,1.)*.75);if(d>0.){vec4 f=texture(n3,p*.0047+.43);d-=(1.-(f.g*.6+f.b*.4))*.34*(1.-min(d,1.)*.8);}}
else d-=.22;
return clamp(d*2.2,0.,1.);}
""")
cut("float n=84.,dt=(t1-t0)/n;","L=mix(hz*(1.-T0)","""vec2 cp=d.xz*(9500./max(d.y,.05))+sd*30000.;vec2 wr=vec2(texture(n3,vec3(cp*.000018,.6)).r,texture(n3,vec3(cp*.000018+.4,.1)).r)*9000.;vec2 cq=mat2(.8,-.6,.6,.8)*cp+wr;
float ci=texture(n3,vec3(cq*vec2(.000022,.000075),.3)).r*.5+texture(n3,vec3(cq*vec2(.00006,.00026)+.2,.7)).r*.3+texture(n3,vec3(cq*vec2(.00019,.0008),.5)).r*.2;ci=smoothstep(.46,.78,ci)*smoothstep(.06,.35,d.y)*(tod>1.5?.08:.38);c=mix(c,sl*(.05+.10*hg(dot(d,sun),.6))+up*.6,ci);
float ds=(t1-t0)/80.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
vec3 L=vec3(0.);float mu=dot(d,sun),t=t0+ds*j,fs=ds*.22;float p1=hg(mu,.78)*.75+hg(mu,-.15)*.35,p2=hg(mu,.40),p3=.0796;bool inn=false;float em=0.;
for(int i=0;i<260;i++){if(t>t1||T0<.015)break;vec3 x=d*t;x.xz+=vec2(3400.,9100.)+sd*41000.;float de=dens(x,inn?1.:0.);
if(!inn){if(de>0.){inn=true;em=0.;t=max(t0,t-ds*.8);}else t+=ds;continue;}
if(de<.003){em+=1.;t+=fs;if(em>7.)inn=false;continue;}em=0.;
float od=0.,ls=45.,lt=0.;for(int k=0;k<6;k++){lt+=ls;od+=dens(x+sun*lt,k<2?1.:0.)*ls;ls*=1.8;}od*=.022;
float h=(x.y-1400.)/1900.;float ext=de*.024;
vec3 S=sl*3.3*(exp(-od)*p1*(1.-.55*exp(-de*5.))+.55*exp(-od*.28)*p2+.42*exp(-od*.07)*p3)+up*(.26+.70*h)*(tod>1.5?.5:.85)+hz*.10;
float a=exp(-ext*fs);L+=T0*S*(1.-a);T0*=a;t+=fs;}
""")
sub("const skyU={n3:{value:null},","const skyU={n3:{value:null},sd:{value:0},")
sub("skyU.cover.value=L.cover;","skyU.cover.value=L.cover;skyU.sd.value=(level*.173+period*.31+.05)%1;")
sub("vec2(x,y)*sp*1.2)*float((2-abs(x))*(2-abs(y)))/16.","vec2(x,y)*sp*.55)*float((2-abs(x))*(2-abs(y)))/16.")
# --- cienie chmur na ziemi i budynkach (te same dla wszystkich: tylko z pozycji)
sub("float sunSh(){vec3 e=","""float cH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);}
float cN(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*u*(u*(u*6.-15.)+10.);return mix(mix(cH(i),cH(i+vec2(1,0)),u.x),mix(cH(i+vec2(0,1)),cH(i+1.),u.x),u.y);}
float cloudSh(){vec3 w=transpose(mat3(viewMatrix))*(-vViewPosition)+cameraPosition;vec2 p=w.xz*.0105+3.7;float n=cN(p)*.6+cN(p*2.3+9.)*.28+cN(p*5.1)*.12;return mix(.40,1.,smoothstep(.30,.46,n));}
float sunSh0(){vec3 e=""")
sub("""smoothstep(.86,1.,k));
return r;}
#endif""","""smoothstep(.86,1.,k));
return r;}
float sunSh(){float r=sunSh0();return r>.004?r*cloudSh():r;}
#endif""")
# --- powietrze: dal niebieska, nie biała; promienie słońca dłuższe
sub("F+=1.-exp(-od-fogP.z*l);}\nc=mix(c,hz,F*.2);}","F+=1.-exp(-od-fogP.z*l);}\nF*.2;float ff=F*.2;vec3 T3=pow(vec3(1.-ff),vec3(.80,1.,1.32));float hl2=dot(hz,vec3(.3,.5,.2));hz=mix(vec3(hl2),hz,1.05)*mix(vec3(.80,.93,1.10),vec3(1.12,1.,.82),pow(mu,3.));c=c*T3+hz*(1.-T3)*.80;}".replace("F*.2;float","float"))
sub("L=min(D,150.);vec3 d=w/D;const float n=36.;","L=min(D,230.);vec3 d=w/D;const float n=40.;")
sub("a/150.,min(D,9000.)","a/190.,min(D,9000.)")
sub("c+=sunCol*v*(.003+.034*pow(mu,9.)+.007*mu*mu)","c+=sunCol*v*(.0028+.055*pow(mu,10.)+.011*mu*mu)")
sub("const LOOK=[{cover:.39,fog:[.0009,.03,.00022]},{cover:.46,fog:[.0021,.030,.00035]},{cover:.45,fog:[.0017,.02,.0004]},{cover:.44,fog:[.0016,.03,.0003]},{cover:.36,fog:[.0010,.03,.00022]}]","const LOOK=[{cover:.41,fog:[.0013,.055,.00020]},{cover:.50,fog:[.0022,.045,.00030]},{cover:.52,fog:[.0017,.03,.00036]},{cover:.47,fog:[.0017,.04,.00026]},{cover:.40,fog:[.0014,.055,.00020]}]")
# --- ziemia: mniej jaskrawa zieleń, więcej ziemi i suchej trawy
sub("c0*=mix(vec3(.62,.80,.50),vec3(1.05,.98,.70),smoothstep(.35,.65,m2));c1*=vec3(.82,.84,.62);","c0*=mix(vec3(.60,.70,.46),vec3(1.08,.95,.68),smoothstep(.30,.60,m2*.7+m1*.3));c1*=vec3(.88,.82,.62);float dry=smoothstep(.52,.70,m2*.55+m3*.45);c0=mix(c0,c0*vec3(1.22,1.02,.72),dry);")
# --- trawa: kępy, różna wysokość, suche źdźbła, kłosy i kwiaty
sub("float dens=smoothstep(.36,.62,cl*.55+m2*.5);if(wheat>.5)dens=1.;\nfloat h=(.10+.30*dens*(.5+r1)+.13*step(.93,r2))*(1.+.35*far*dens);","float dens=smoothstep(.36,.62,cl*.55+m2*.5),tall=smoothstep(.54,.72,cl*.4+m1*.35+m2*.3);if(wheat>.5){dens=1.;tall=0.;}\nfloat stalk=step(.955,r2)*step(.3,dens),flw=step(.982,r3)*step(.25,dens)*(1.-stalk);\nfloat h=(.085+.30*dens*(.45+r1)+.30*tall*(.4+r1)+.34*stalk+.10*flw)*(1.+.30*far*dens);")
sub("vec3 lo=vec3(.030,.044,.010),hi=mix(vec3(.105,.150,.028),vec3(.235,.205,.075),smoothstep(.42,.7,m1*.6+r2*.35+lev*.2));hi=mix(hi,vec3(.36,.29,.15),step(.9,r2)*.7);","vec3 lo=vec3(.058,.060,.022),hi=mix(vec3(.088,.112,.032),vec3(.225,.182,.078),smoothstep(.36,.66,m1*.5+r2*.38+tall*.18+lev*.2));hi=mix(hi,vec3(.33,.255,.135),step(.84,r1)*.75);hi=mix(hi,vec3(.40,.31,.17)*smoothstep(.2,.8,t),stalk);if(flw>.5&&lev<2.){float k=fract(r1*7.);hi=mix(hi,k<.4?vec3(.75,.73,.64):k<.75?vec3(.62,.44,.06):vec3(.30,.20,.46),smoothstep(.80,.86,t));}")
sub("wdt*=1.+smoothstep(8.,40.,d)*1.7;","wdt*=1.+smoothstep(8.,40.,d)*1.7;if(wheat<.5){wdt*=1.+2.0*stalk*smoothstep(.62,.72,t)*(1.-smoothstep(.93,1.,t));wdt*=1.+3.6*flw*smoothstep(.80,.84,t)*(1.-far);}")
# --- cienie kontaktowe z głębi obrazu: trawa, koła, płoty
sub("uniform vec2 vpx;uniform float useVol;${G_SKYUV}\nvoid main(){vec3 c=texture(src,q).rgb;float z=texture(dep,q).r;vec3 w=wpos(q,z)-cam;float L=length(w);vec3 d=w/L;","""uniform vec2 vpx;uniform float useVol,cs;uniform mat4 vpm;${G_SKYUV}
void main(){vec3 c=texture(src,q).rgb;float z=texture(dep,q).r;vec3 w=wpos(q,z)-cam;float L=length(w);vec3 d=w/L;
if(cs>.5&&L<70.&&L>1.2){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),R=.16+L*.012,o=0.;for(int i=0;i<9;i++){vec3 p=w+sunDir*R*(float(i)+j+.35)/9.;vec4 h=vpm*vec4(p+cam,1.);vec2 u=h.xy/h.w*.5+.5;if(any(greaterThan(abs(u-.5),vec2(.5))))break;float l=length(wpos(u,texture(dep,u).r)-cam),e=length(p)-l;if(e>.012+L*.0012&&e<.22+L*.012){o=1.-float(i)/12.;break;}}c*=1.-.42*o*smoothstep(70.,35.,L);}""")
sub("vpx:{value:new T.Vector2},useVol:{value:1}})","vpx:{value:new T.Vector2},useVol:{value:1},cs:{value:1},vpm:{value:new T.Matrix4}})")
sub("f.useVol.value=QT().vol;","f.useVol.value=QT().vol;f.cs.value=+(QT().ao>1&&period<2);f.vpm.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);")
# --- obraz: lokalna ekspozycja, miękka krzywa filmowa, stonowane kolory, poświata
sub("uniform sampler2D src,blo;uniform vec2 px;uniform float expo,t,scoped,sharp,hurt;","uniform sampler2D src,blo,loc;uniform vec2 px;uniform float expo,t,scoped,sharp,hurt,nig,sno;")
sub("c=mix(c,texture(blo,q).rgb,.045);\nc*=expo*(1.-.62*dot(e,e))*tint;c=aces(c*1.35);","""vec3 bl=texture(blo,q).rgb;c=mix(c,bl,.055);c+=max(bl-1.6/expo,0.)*vec3(.05,.030,.016);
float ll=dot(texture(loc,q).rgb,vec3(.25,.6,.15))*expo;c*=clamp(pow(mix(.36,.60,sno)/max(ll,.02),mix(.22,.10,nig)),.68,1.42);
c*=expo*(1.-.38*dot(e,e))*tint*mix(vec3(1.),vec3(.95,1.,1.07),sno);c=aces(c*1.36);""")
sub("c=mix(vec3(y),c,1.12);c=mix(c*vec3(.96,1.,1.035),c*vec3(1.02,1.,.965),smoothstep(.1,.7,y));","c=mix(vec3(y),c,mix(1.0,.86,nig));float gr=clamp((c.g-max(c.r,c.b))*5.,0.,1.);c=mix(c,vec3(y)*vec3(1.05,1.02,.84),gr*.20);c=mix(c*vec3(.95,1.0,1.05),c*vec3(1.035,1.,.94),smoothstep(.06,.55,y));c=c*.985+vec3(.0022,.0026,.0034);")
sub("-.5)*.012;\no=vec4(c,1.);}`,{src:{value:null},blo:{value:null},","-.5)*(.020-.010*y);\no=vec4(c,1.);}`,{src:{value:null},blo:{value:null},loc:{value:null},nig:{value:0},sno:{value:0},")
sub("u.blo.value=RT.blo[0].texture;u.px.value.set(1/RT.w,1/RT.h);","u.blo.value=RT.blo[0].texture;u.loc.value=RT.blo[min(4,RT.blo.length-1)].texture;u.nig.value=+(period===2);u.sno.value=U.snow.value*(period<2);u.px.value.set(1/RT.w,1/RT.h);")

# --- daleka trawa: cieńsze źdźbła, więcej i dalej; w lunecie bez pogrubiania
sub("let L=far?150:56,N=Math.round((far?30000:52000)","let L=far?210:56,N=Math.round((far?46000:60000)")
sub("let blades=far?5:7,seg=far?1:3","let blades=far?7:7,seg=far?1:3")
sub("(wheat>.5?.017:.027)","(wheat>.5?.014:.017)")
sub("wdt*=1.+smoothstep(8.,40.,d)*1.7;if","wdt*=1.+(smoothstep(8.,40.,d)*1.7+smoothstep(40.,105.,d)*1.6)*clamp(1.9/projectionMatrix[1][1],.12,1.);if")
# --- liście: spokojniejsza jesień
sub("diffuseColor.rgb*=mix(.55,1.,vA);","diffuseColor.rgb*=mix(.50,1.,vA);diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.80);")
sub("diffuseColor=vec4(ia.rgb*ia.rgb*vC.rgb,ia.a*1.25);","diffuseColor=vec4(ia.rgb*ia.rgb*vC.rgb,ia.a*1.25);diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.80);")

# --- ziemia z bliska: opadłe liście, zaspy, mokry bruk
sub("gNm=normalize(normalize(wN)+vec3(nm.x,0.,nm.y)*(1.-pud));","""vec3 lfn=vec3(0.);if(snowA<.5&&dc<45.){float den=smoothstep(.38,.66,m2*.6+m1*.4)*(lev>2.5&&lev<3.5?.16:.55)*(1.-.6*rut);for(int k=0;k<2;k++){vec2 g=u*(k==0?7.3:11.1)+float(k)*31.7,id=floor(g);float r=h21(id+.5);if(r<den){float an=r*157.,q=h21(id+9.1);vec2 e=fract(g)-.5-(vec2(h21(id+3.3),q)-.5)*.45;e=mat2(cos(an),-sin(an),sin(an),cos(an))*e;float s=length(e*vec2(1.,1.75+q))-.24*(.6+.5*q)*(1.-.35*abs(e.x)*2.);float al2=smoothstep(.03,-.03,s)*smoothstep(45.,18.,dc)*(1.-pud);vec3 lc=mix(vec3(.20,.085,.025),vec3(.32,.20,.055),q);lc=mix(lc,vec3(.085,.055,.032),step(.55,fract(q*7.)));c=mix(c,lc*(.75+.5*smoothstep(.0,.05,abs(e.y))),al2*.9);lfn+=vec3(e.x,0.,e.y)*al2*1.6;}}}
if(snowA>.5){vec2 du=u*vec2(.050,.085);float e0=texture2D(dT,du).g,ex=texture2D(dT,du+vec2(.006,0.)).g,ey=texture2D(dT,du+vec2(0.,.006)).g;lfn+=vec3(e0-ex,0.,e0-ey)*2.6*(w.x+w.y);c*=mix(vec3(1.),vec3(.97,1.,1.04),w.x+w.y);}
gNm=normalize(normalize(wN)+vec3(nm.x,0.,nm.y)*(1.-pud)+lfn);""")
sub("(lev<.5?.92:lev<1.5?.55:lev<2.5?.35:.62)","(lev<.5?.92:lev<1.5?.70:lev<2.5?.35:.86)")
# --- mury: wilgoć i błoto przy ziemi, zacieki, spłowiały tynk
sub("fp:`uniform sampler2DArray wA,wN,gA,gN;uniform sampler2D dT;","fp:`${G_HK}uniform sampler2DArray wA,wN,gA,gN;uniform sampler2D dT;")
sub("wA:U.wA,wN:U.wN,gA:U.gA,gN:U.gN,dT:U.dT,snowA:U.snow,mean:{value:mean}","hk:U.hk,hr:{value:HR()},wA:U.wA,wN:U.wN,gA:U.gA,gN:U.gN,dT:U.dT,snowA:U.snow,mean:{value:mean}")
sub("else{c*=.74+.52*g1;c*=.84+.32*g2;}","""else{c*=.70+.60*g1;c*=.80+.40*g2;vec3 wq=normalize(vWN);float up1=1.-abs(wq.y),ha=wP.y-hG(wP.xz);
float st=texture2D(dT,vec2((abs(wq.x)>abs(wq.z)?wP.z:wP.x)*.23,wP.y*.018)).g;c*=1.-.34*up1*smoothstep(.50,.72,st);
float dm=up1*smoothstep(1.5+g1*1.6,.05,ha);c=mix(c,c*vec3(.50,.44,.36)+vec3(.012,.009,.006),dm*.80);bR=mix(bR,.62,dm*.5);
float ms=smoothstep(.50,.70,g1*.6+g2*.5)*(up1*smoothstep(2.6,.2,ha)+.6*max(wq.y,0.));if(snowA<.5)c=mix(c,vec3(.050,.062,.022)*(.7+.6*st),ms*.55);}""")
sub("ao:'reflectedLight.indirectDiffuse*=mix(.35,1.,gT);'","ao:'reflectedLight.indirectDiffuse*=mix(.55,1.,gT);'")
