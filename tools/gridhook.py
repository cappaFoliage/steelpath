# ===== SEKCJE, POCISKI, HP: zaczepy =====
sub("// ===== NISZCZENIE: budynek pęka",rd('tools/grid.js')+"// ===== NISZCZENIE: budynek pęka")
# stara statyka na ćwiartkach -> siatka
_a=s.index("function stories(b){let S=Array.from({length:b.nl},()=>[0,0,0,0])");_b=s.index("function collapse(b){",_a);s=s[:_a]+s[_b:]
_a=s.index("if(!dn.length){let S=stories(b);for(let l=0;");_b=s.index("if(!dn.length)break;for(let [o,lx,lz] of dn)",_a);s=s[:_a]+"if(!dn.length)dn=gridFall(b)\n"+s[_b:]
sub("yield;b.nl=Math.max(1,Math.ceil((q.max.y-b.y)/2));let c0","yield;secInit(b,q.max.y);let c0")
sub("for(let o of K)kSet(o,o.x,o.y,o.z,0,0,0,1,1)","for(let o of K){KD[((o.k/170|0)*KW+(o.k%170)*3)*4+7]=0;kSet(o,o.x,o.y,o.z,0,0,0,1,1)}")
sub("KD||=new Float32Array(KW*KR*4);","holeReset();KD||=new Float32Array(KW*KR*4);")
# promień: wspólna funkcja, przechodzi przez wyrwy
_a=s.index("raycast(rc,out){let b=this.b,q=b.box,r=rc.ray;");_b=s.index("function kSet(o,",_a)
s=s[:_a]+"raycast(rc,out){let r=rc.ray;if(!r.intersectsBox(this.b.box))return;let h=chunkRay(this.b,r.origin,r.direction,rc.far);if(h)out.push({distance:h.s,point:h.p,object:this,chunk:h.k})}}\n"+s[_b:]
# pocisk zamiast kuli
_a=s.index("for(let o of K){if(!o.on)continue;let d=1e9;for(let e of m.o===undefined");_b=s.index("if(!out.length)return false;",_a)
s=s[:_a]+"if(m.a!==undefined){out=shellB(b,m,silent);if(!out)return false}else "+s[_a:_b]+"if(!out.length&&m.a===undefined)return false;"+s[_b+len("if(!out.length)return false;"):]
sub("let v=V(o.x-x,o.y-y,o.z-z),L=v.length()||1,e=(m.o!==undefined?2:4.5)*r/(1+L*.5);v.multiplyScalar(e/L).addScaledVector(D,m.o!==undefined?4:3+r)","let v=V(o.x-x,o.y-y,o.z-z),L=v.length()||1,e=(m.o!==undefined?2:4.5)*r/(1+L*.5);v.multiplyScalar(e/L).addScaledVector(D,m.o!==undefined?4:m.a?-1.5-r*.6:3+r)")
# cieniowanie: wycięcie dziury, cegła na krawędzi, okopcenie
sub("KMV='{vec4 k0=kf(0),k1=kf(1);","KMV='{vec4 k0=kf(0),k1=kf(1);vH=k1.w;vR=position;")
sub("const KGL=`attribute float aK;","const KGL=`flat out float vH;out vec3 vR;attribute float aK;")
sub(".replace('wP=transformed;','wP=position;')}",""".replace('wP=transformed;','wP=position;');s.uniforms.hT2={value:HTEX};s.fragmentShader=s.fragmentShader.replace('void main()',HGL+'void main()').replace('diffuseColor.rgb=c;',`if(vH>.5){vec3 wa=abs(vWN);vec2 bq=wa.y>.7?wP.xz:vec2(wa.x>wa.z?wP.z:wP.x,wP.y);float row=floor(bq.y/.085);vec2 bi=vec2(floor(bq.x/.26+.5*mod(row,2.)),row);float jt=hh(bi),nz=texture2D(dT,bq*.21).g,sc=0.,ex=0.;
float kl=0.;for(int j=0;j<6;j++){vec4 A=hf(vH-1.,j*2),B=hf(vH-1.,j*2+1);vec3 e=wP-A.xyz;float d=-dot(e,B.xyz),ap=B.w<.5?1.:0.;if(A.w>0.&&d>mix(-.75,-.6,ap)&&d<mix(.62,1.1,ap)){float rd=length(e+B.xyz*d),rr=A.w*mix(.70+.22*jt+.34*nz,.86+.28*nz,ap)*(d>.12?.88:1.);if(rd<rr)kl=1.;
ex=max(ex,step(rd,A.w*(B.w<.5?1.55:B.w<1.5?1.18:1.22)*(.8+.3*jt+.25*nz)));sc=max(sc,(B.w<.5?.35:B.w<1.5?.85:.6)*(1.-smoothstep(rr,A.w*(B.w<.5?2.2:1.9),rd)));}}
if(kl>.5)discard;
if(ex>.5&&L!=6){if(L==0||L==1||L==8){vec2 bu=bq/1.95;c=texture(wA,vec3(bu.x,-bu.y,1.)).rgb/mean[1]*vec3(.17,.085,.058)*(.75+.5*jt);nh=vec3(.5+(jt-.5)*.5,.5+(nz-.5)*.6,.9);}else c*=.55+.3*jt;bR=.95;bM=0.;}c*=1.-sc*(.65+.35*nz);}
diffuseColor.rgb=c;`)}""")
sub("KGL+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\n'+KMV)}}","KGL+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\n'+KMV);s.uniforms.hT2={value:HTEX};s.fragmentShader=('in vec3 vR;'+HGL+s.fragmentShader).replace('void main() {','void main() {float kl=0.;if(vH>.5)for(int j=0;j<6;j++){vec4 A=hf(vH-1.,j*2),B=hf(vH-1.,j*2+1);vec3 e=vR-A.xyz;float d=-dot(e,B.xyz);if(A.w>0.&&d>-.75&&d<(B.w<.5?1.1:.62)&&length(e+B.xyz*d)<A.w*.84)kl=1.;}if(kl>.5)discard;')}}")
# pociski
sub("const AMMO=[{n:'APFSDS',k:1},{n:'HEAT',k:.94},{n:'HE',k:.55}]","const AMMO=[{n:'APCR',k:1},{n:'HEAT',k:1},{n:'HE',k:.6}]")
sub("q=[[.85,60],[1.35,95],[2.5,130]][am];","q=[[.17,100],[.95,100],[2.3,100]][am];")
sub("r:q[0]*mm,k:q[1]*mm,d:d.toArray()})}","r:q[0]*mm,k:q[1]*mm,d:d.toArray(),a:am})}")
sub("let wl=!b&&h.obj;if(wl&&s.am===0&&(s.pen||0)<2){s.pen=(s.pen||0)+1;let e={...s,p:h.point.clone().addScaledVector(d,.75),v:s.v.clone().multiplyScalar(.86)};shells.push(e)}","let wl=!b&&(h.obj||h.bl);if(wl&&s.am===0&&(s.pen||0)<7){s.pen=(s.pen||0)+1;let e={...s,p:h.point.clone().addScaledVector(d,.5),v:s.v.clone().multiplyScalar(.95),sk:h.bl||s.sk};shells.push(e)}")
sub("let s=shells[i];s.t+=dt;","let s=shells[i];s.t+=dt;geoTrace.sk=s.sk;")
sub("d=s.v.clone().normalize(),h=trace(s.p,d,s.o,L)\n","d=s.v.clone().normalize(),h=trace(s.p,d,s.o,L);geoTrace.sk=null\n")
sub("if(b.y0!==undefined)S.add(b)}geoTrace.b=null","if(b.y0!==undefined&&!(b.b&&b.b===geoTrace.sk))S.add(b)}geoTrace.b=null")
# obrażenia: stałe według kalibru, ±25%
sub("let base=(o.own||pvp?range(.9,1.1)*330:o.boss?240:165)*(fleet[o.type].mm/120)*AMMO[s.am].k*.74**(s.pen||0)","let base=shellDmg(o.type,s.am,s.pen||0)")
sub("dmg=base*[.72,1.15,1.55][q.side],msg='Przebicie'\nif(!b.own&&!pvp)dmg*=.55\n","dmg=base,msg='Przebicie'\n")
sub("else if(s.am===1&&q.side===0&&rand()<.25){dmg*=.35;msg='Słabe przebicie'}","")
sub("o.boss?4.6:range(4.5,6.5)","o.boss?7:range(8,11.5)")
sub("health=own?1000:boss?1200:300","health=boss?3200:hpOf(type)")
# HP według czołgu
sub("p.hp=1000;p.s=[x,z,0,0,0,0]","p.hp=hpOf(p.type);p.s=[x,z,0,0,0,0]")
sub("p.hp=m.hp||1000;p.type=m.type","p.type=m.type;p.hp=m.hp||hpOf(p.type)")
sub("me.max=1000;revive(me);me.hp=1000;","me.max=hpOf(m.type);revive(me);me.hp=p.hp;")
sub("b.max=1000;b.hp=p.hp;","b.max=hpOf(m.type);b.hp=p.hp;")
sub("me.hp=1000;modReset(me);tell(","me.hp=me.max;modReset(me);tell(")
sub("201*me.hp/1000","201*min(1,me.hp/me.max)")
sub("-clamp(+dmg||0,0,900)","-clamp(+dmg||0,0,2400)")
sub("da=clamp(+m.da||0,0,900),db=clamp(+m.db||0,0,900)","da=clamp(+m.da||0,0,2250),db=clamp(+m.db||0,0,2250)")
sub("return Math.round(clamp(E*share*k-a,0,900))}","return Math.round(clamp(E*share*k-a,0,900)*2.5)}")
sub("p.hp>0&&p.hp<700&&","p.hp>0&&p.hp<hpOf(p.type)*.7&&");sub("p.hp=min(700,p.hp+30)","p.hp=min(Math.round(hpOf(p.type)*.7),p.hp+75)")
sub("o.hp<1000||known","o.hp<o.max||known");sub("(1-k.e.hp/1000)","(1-k.e.hp/k.e.max)");sub("(1-e.hp/1000)","(1-e.hp/e.max)");sub("hurt=o.hp<300&&","hurt=o.hp<o.max*.3&&");sub("(o.hp>560||","(o.hp>o.max*.56||")
# garaż i HUD
sub("[['Działo',spec.mm+' mm'],","[['Wytrzymałość',hpOf(i)+' PW'],['Działo',spec.mm+' mm'],['Obrażenia',DMT[spec.mm]+' ±25%'],")
sub("label((i+1)+' '+a.n,X+43,","label((i+1)+' '+amName(me.type,i),X+43,");sub("tell('Ładowanie: '+AMMO[i].n)","tell('Ładowanie: '+amName(me.type,i))")
sub("m.p.every(Number.isFinite)&&m.r<4&&m.k<400","m.p.every(Number.isFinite)&&m.r<4&&m.k<400&&(m.a===undefined||[0,1,2].includes(m.a)&&Array.isArray(m.d)&&m.d.every(Number.isFinite))")
# wolna kamera w miastach nie zatrzymuje się na granicy starych map
sub("DV.pos.x=clamp(DV.pos.x,-260,260);DV.pos.z=clamp(DV.pos.z,-260,260)","{let e=level>4?WS/2:260;DV.pos.x=clamp(DV.pos.x,-e,e);DV.pos.z=clamp(DV.pos.z,-e,e)}")
sub("if(level>4&&!b.done){(b.q||","if(!b.done){(b.q||")
# kolor gruzu ustawiony od razu, żeby shader nie kompilował się przy pierwszym strzale
sub("brkM.count=0;brkM.frustumCulled=false;","brkM.setColorAt(0,new T.Color(1,1,1));brkM.count=0;brkM.frustumCulled=false;")
