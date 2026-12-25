// ===== WALKA CZOŁGÓW: moduły, karabin maszynowy, dopalacz, odrzut, dym z uszkodzeń =====
const MODN=['Lewa gąsienica','Prawa gąsienica','Silnik','Mechanizm wieży','Działo','Optyka'],MODT=[9,9,14,5.5,10,12],MODR=[70,70,55,80,70,80]
const mods=o=>o.m||=[100,100,100,100,100,100],modT=o=>o.mt||=[0,0,0,0,0,0]
let mgOn=false,mgHeat=0,mgHot=false,boostE=1,boosting=false,boostHold=0,mgSnd=0,shed=null,shedI=0
function modReset(o){o.m=[100,100,100,100,100,100];o.mt=[0,0,0,0,0,0];o.kick={p:0,r:0,vp:0,vr:0};o.smk=0;if(o===me){mgHeat=0;mgHot=false;boostE=1;boosting=false}}
const trk=(o,i)=>{let v=mods(o)[i];return v<=0?0:v<55?.72:1}
// skutki uszkodzeń dla jazdy: v prędkość, a przyspieszenie, t skręt, pull ściąganie
function mob(o){let l=trk(o,0),r=trk(o,1),e=mods(o)[2]<=0?.34:mods(o)[2]<55?.75:1;return {v:(l&&r?min(l,r):l||r?.10:0)*(.35+.65*e),a:min(l||.25,r||.25)*e,t:l&&r?min(l,r)*(.6+.4*e):l||r?.42:0,pull:l===r?0:l<r?1:-1,dead:!l&&!r}}
const ringK=o=>mods(o)[3]<=0?0:1,gunK=o=>mods(o)[4]<=0?1:0
function modHit(o,i,d){let m=mods(o),t=modT(o);if(!(o.hp>0)||m[i]<=0)return;m[i]=max(0,m[i]-d);if(m[i]>0){t[i]=max(t[i],age+6);return}
t[i]=age+MODT[i];let p=o.body.position.clone().add(V(0,1,0));if(i<2){let s=i?1:-1;p.add(V(cos(o.a)*s*o.fit.offset,-.4,-sin(o.a)*s*o.fit.offset));shedTrack(o,i)}
if(dist(o,me)<150){for(let k=0;k<26;k++)emit(2,p,rv(6,5).add(V(0,3,0)),{s0:.022,l:.2,life:R(.3,.9),c:0xffa040,g:12});boomAt(p,.2)}o.smk=max(o.smk||0,age+3.5);o.smp=i<2?null:i
if(o===me){tell(tr(MODN[i])+': '+tr(i===3?'wieża zablokowana':i<2?'zerwana':'nie działa'));timer=2.6;shake=max(shake,.3)}else if(o.lastBy===me){tell(RAW+tr('Trafiony moduł')+': '+tr(MODN[i]).toLowerCase())}}
function modStep(o){let m=mods(o),t=modT(o);for(let i=0;i<6;i++)if(m[i]<100&&t[i]&&age>t[i]){let was=m[i]<=0;m[i]=was?MODR[i]:min(100,m[i]+10);t[i]=m[i]<100?age+4:0;if(was&&o===me){tell(RAW+tr(MODN[i])+': '+tr('naprawiono'));readyClick()}}}
function modDeal(by,b,l){l=l.filter(([i,d])=>d>0).map(([i,d])=>[i,Math.round(d*10)/10]);if(!l.length)return;if(!pvp){if(b===me&&DEV.god)return;b.lastBy=by;for(let [i,d] of l)modHit(b,i,d);return}
let q={t:'mod',to:b.id,m:l};!by?b.ai&&NET.host?NET.hostMsg(q,b.id):b===me&&NET.send(q):by.ai?NET.hostMsg(q,by.id):NET.send(q)}
function modAt(b,p){let dx=p.x-b.x,dz=p.z-b.z,x=dx*cos(b.a)-dz*sin(b.a),z=dx*sin(b.a)+dz*cos(b.a),y=p.y-b.body.position.y,d=b.fit,o=[],tx=dx*cos(b.u)-dz*sin(b.u)
if(y<d.deck*.66&&abs(x)>d.offset-.5)o.push(x<0?0:1);if(z>d.l*.42&&y<d.deck+.25)o.push(2);if(abs(y-d.deck)<.34&&abs(z-d.pivot)<1.7)o.push(3);if(y>d.deck+.12&&abs(tx)<.45)o.push(4);if(y>d.deck+.45)o.push(5);return o}
function modShell(o,b,s,h,dmg){let l=modAt(b,h.point),k=fleet[o.type].mm/120*(dmg?1:.45),q=[];for(let i of l){let d=[115,115,62,120,70,75][i]*k*(s.am===2&&i<2?1.25:1)*R(.8,1.15);if(i===4&&Math.random()<.45||i===2&&!dmg)continue;if(!b.own&&!pvp||pvp||b.own)q.push([i,b.own&&!pvp?d*.8:d])}if(q.length)modDeal(o,b,q)}
// ---- zerwana gąsienica zostaje na ziemi
function shedInit(){shed=new T.InstancedMesh(metalLink,trackFinish.m,420);shed.count=0;shed.frustumCulled=false;shed.castShadow=shed.receiveShadow=true;scene.add(shed);shedI=0}
function shedTrack(o,i){if(!shed)return;let s=i?1:-1,f=dir(o.a),n=new T.Object3D,q=o.fit.shoe||.55,st=.17,N=30;n.rotation.order='YXZ';let cv=R(-.03,.03),x=o.x+cos(o.a)*s*o.fit.offset+f.x*o.fit.l*.7,z=o.z-sin(o.a)*s*o.fit.offset+f.z*o.fit.l*.7,a=o.a;let src=new T.Matrix4,sc=V(1,1,1);o.gear[2].getMatrixAt(0,src);sc.setFromMatrixScale(src);if(sc.x<.01)sc.set(1,1,1)
for(let k=0;k<N;k++){x+=sin(a)*st;z+=cos(a)*st;a+=cv+(k>22?.10*s:0);n.position.set(x,gY(x,z)+.05+(k<3?.12:0),z);n.rotation.set(PI/2*0,a,R(-.06,.06));n.scale.copy(sc);n.updateMatrix();shed.setMatrixAt(shedI++%420,n.matrix)}shed.count=min(420,shedI);shed.instanceMatrix.needsUpdate=true}
function trackHide(o){let m=mods(o);if(m[0]>0&&m[1]>0)return;for(let g of [o.gear[2],o.gear[3]]){let a=g.instanceMatrix.array;for(let i=0;i<g.count;i++){let x=a[i*16+12];if(x<0?m[0]<=0:m[1]<=0)for(let k=0;k<12;k++)a[i*16+k]=0}g.instanceMatrix.needsUpdate=true}}
// ---- odrzut: lufa poza obrysem kadłuba przechyla wóz, strzał do przodu tylko lekko cofa
function recoilKick(o,big){let q=o.u-o.a,s=sin(q),cs=cos(q),K=o.kick||={p:0,r:0,vp:0,vr:0},over=clamp((o.fit.reach*abs(s)-(o.fit.w+.15))/1.6,0,1),w=9.5,e=2.718*w
K.vp+=(.010+.007*over)*cs*e*big;K.vr-=(.008+.044*over)*s*e*big
if(o===me){speed-=(.35+.35*over)*cs*big;me.lateral+=(.5+1.5*over)*s*big}else if(o.ai||!o.net)o.sp=(o.sp||0)-.35*cs*big}
function kickStep(o,dt){let K=o.kick;if(!K)return;let w=9.5,n=Math.ceil(dt*120);for(let i=0;i<n;i++){let h=dt/n;K.vp+=(-w*w*K.p-2*w*K.vp)*h;K.p+=K.vp*h;K.vr+=(-w*w*K.r-2*w*K.vr)*h;K.r+=K.vr*h}}
function gunSmoke(o,p,d){let big=fleet[o.type].mm/120,q=o
for(let i=0;i<16;i++)emit(0,p.clone().addScaledVector(d,.3+i*.28),d.clone().multiplyScalar(R(3,20)*(1-i*.03)).add(rv(1.1,.8)),{s0:.35,s1:R(2.2,4.6)*big,life:R(2.2,5),c:0xb4aea4,a:.5,dr:2.5,up:.12,fs:7})
for(let s of [-1,1])for(let i=0;i<5;i++)emit(0,p,V(d.z*s,0,-d.x*s).multiplyScalar(R(4,9)).addScaledVector(d,1),{s0:.3,s1:R(1.4,2.6)*big,life:R(1.2,2.6),c:0xaaa396,a:.42,dr:3})
o.brl=age+2.6}
function barrelSmoke(o,dt){if(!(o.brl>age)||dist(o,me)>120||Math.random()>dt*26*(o.brl-age)/2.6)return;let p=center(o).addScaledVector(dir(o.u,o.p),o.fit.reach-.1-o.recoil);emit(0,p,V(R(-.1,.25),R(.35,.8),R(-.1,.2)),{s0:.07,s1:R(.45,.95),life:R(1.2,2.4),c:0xc2bdb4,a:.34,dr:.6,up:.2})}
// ---- dym z trafień i uszkodzeń
function hitSmoke(b,p,dmg){b.smk=max(b.smk||0,age+(dmg?3.2:1.4));let r=p.clone().sub(b.body.position);b.sml=V(r.x*cos(b.a)-r.z*sin(b.a),r.y,r.x*sin(b.a)+r.z*cos(b.a));let n=dmg?16:6;for(let i=0;i<n;i++)emit(0,p.clone().add(rv(.3)),rv(2.4,1.2).add(V(0,R(.6,2.2),0)),{s0:.4,s1:R(1.8,3.8),life:R(1.8,4.2),c:Math.random()<.5?0x2a2724:0x6d675f,a:.6,dr:1.5,up:.3})}
function dmgSmoke(o,dt){if(!o.hp||o.wait||dist(o,me)>170)return;let h=o.hp/o.max,q=o.body.position,lp=(x,y,z)=>V(q.x+x*cos(o.a)+z*sin(o.a),q.y+y,q.z-x*sin(o.a)+z*cos(o.a)),k=h<.62?(1-h/.62):0
if(mods(o)[2]<=0)k=max(k,.75)
if(k&&Math.random()<dt*(5+17*k))emit(0,lp(R(-.6,.6),o.fit.deck+.1,o.fit.l*.66),V(R(-.2,.5),R(1.1,2.2),R(-.2,.3)),{s0:.3+.3*k,s1:R(1.6,2.8)+2.4*k,life:R(2,4)+2*k,c:k>.55?0x1b1917:0x67625b,a:.26+.46*k,dr:.5,up:.4})
if(k>.72&&Math.random()<dt*15){let s=R(.25,.55);emit(3,lp(R(-.5,.5),o.fit.deck+.05,o.fit.l*.62),V(0,R(.7,1.3),0),{s0:s,s1:s*1.1,life:R(.35,.7),fs:36,in:.15})}
if(o.smk>age&&o.sml&&Math.random()<dt*24)emit(0,lp(o.sml.x,o.sml.y,o.sml.z),V(R(-.4,.6),R(.9,2),R(-.4,.4)),{s0:.3,s1:R(1.4,2.9),life:R(1.4,3),c:0x3a3632,a:.5,dr:.8,up:.3})}
// ---- karabin maszynowy
function mgFire(o,dt,on,aimAt){o.mgT=(o.mgT||0)-dt;if(!on){o.mgA=0;return}let n=0;while(o.mgT<=0&&n<3){o.mgT+=1/12;n++;let c=center(o),rx=V(cos(o.u),0,-sin(o.u)),p=c.clone().addScaledVector(rx,.34).addScaledVector(dir(o.u,o.p),1.5),d=aimAt?aimAt.clone().sub(p).normalize():dir(o.u,o.p),sp=o.own?.0035:.010;d.add(rv(sp)).normalize()
let h=trace(p,d,o,230),v=300,q=o.mgN=(o.mgN||0)+1;if(q%2)emit(2,p.clone().addScaledVector(d,2),d.clone().multiplyScalar(v),{s0:.022,l:2.4,life:max(.02,(h.distance-3)/v),c:TRC[fleet[o.type].country]||0xffb060,in:.001})
emit(4,p,V(),{s0:.28,life:.04,c:0xffc070,a:.8,in:.001});if(q%3===0)emit(0,p,d.clone().multiplyScalar(2),{s0:.06,s1:.5,life:.8,c:0xb9b2a6,a:.2,dr:3})
if(o===me||dist(o,me)<140)mgSound(o)
if(h.unit?.hp!==undefined){for(let i=0;i<4;i++)emit(2,h.point,rv(4,3).add(V(0,1.5,0)),{s0:.014,l:.1,life:R(.12,.35),c:0xffc060,g:9})}else if(h.distance<229){for(let i=0;i<2;i++)emit(0,h.point,V(R(-.5,.5),R(.6,1.8),R(-.5,.5)),{s0:.12,s1:R(.5,1),life:R(.4,.9),c:isSnow()?0xdfe3e8:h.obj?0xa79a88:0x7d6b52,a:.5,dr:2});if(h.obj?.b?.K&&Math.random()<.3)brickBit(h.point,rv(1.5).add(V(0,1,0)),R(.03,.08),new T.Color(.3,.25,.2))}
if(o.net)continue;let b=h.unit;if(b?.hp>0&&foe(o,b)){let l=modAt(b,h.point),A=o.mgq||=new Map,m=A.get(b)||[0,0,0,0,0,0];A.set(b,m);for(let i of l)m[i]+=[3.2,3.2,1,.6,.4,3][i]*(!o.own&&!pvp?.45:1)}
else if(h.obj?.b&&(!pvp||o.own||o.ai)){o.mgw=(o.mgw||0)+1;if(o.mgw>=6){o.mgw=0;sendWreck(o,{p:h.point.toArray(),r:.45,k:13,d:d.toArray()})}}}
if(o.mgq&&age>(o.mgS||0)){o.mgS=age+.3;for(let [b,m] of o.mgq)modDeal(o,b,m.map((d,i)=>[i,d]));o.mgq.clear()}}
function mgSound(o){let p={x:o.x,z:o.z};if(!audio||!playing)return;let d=o===me?0:dist(o,me),s=audio.createBufferSource(),g=audio.createGain(),a=audio.createStereoPanner();let lo=0;s.buffer=buffer('mgun',.26,t=>{let n=Math.random()*2-1;lo=.75*lo+.25*n;return Math.tanh((n*Math.exp(-t*90)*1.1+lo*2*Math.exp(-t*26)+sin(t*2*PI*118)*Math.exp(-t*34)*.8)*1.3)*.8});s.playbackRate.value=R(.95,1.05);g.gain.value=(o===me?.34:.42/(1+(d/35)**1.4));a.pan.value=o===me?.1:sin(yaw-bearing(me,o))*.8;s.connect(g);g.connect(a);a.connect(master);s.start()}
function mgMe(dt){let want=(mgOn||keys.KeyQ)&&me.hp>0&&!me.wait&&!mgHot&&!(DEV.cam&&!pvp);mgHeat=clamp(mgHeat+(want?dt/6.5:-dt/3.2),0,1);if(mgHeat>=1&&!mgHot){mgHot=true;tell('Karabin przegrzany')}if(mgHot&&mgHeat<.35)mgHot=false;me.mgA=want?1:0;mgFire(me,dt,want)}
function mgBot(o,dt){let e=o.ai?(o.ai.t?.hp>0?o.ai.t:null):o.tgt||me,on=false;if(e&&e.hp>0&&!e.wait&&o.cd>.7&&dist(o,e)<85&&abs(diff(bearing(o,e)-o.u))<.09&&sin(age*1.7+(o.id||o.x)*2)>.1&&!(DEV.hold&&!pvp)&&(o.ai?true:seenBot(o)))on=true;o.mgA=on?1:0;let s=(o.id||0)%2?1:-1;mgFire(o,dt,on,on?V(e.x+cos(e.a)*s*e.fit.offset*.95,e.body.position.y+.55,e.z-sin(e.a)*s*e.fit.offset*.95):null)}
const seenBot=o=>{let n=performance.now();if(!(o.sbn>n)){o.sbn=n+260;o.sbv=visible(o,me)}return o.sbv}
// ---- dopalacz
function boostStep(dt,on){let k=on&&boostHold<=0&&boostE>.02&&me.hp>0&&mob(me).v>.3;if(k){boostE=max(0,boostE-dt/4.2);if(boostE<=.02)boostHold=1.6}else{boostHold=max(0,boostHold-dt);if(!boostHold)boostE=min(1,boostE+dt/11)}
if(k&&!boosting)sfx('boost',.7,me,t=>(Math.random()-.5)*min(1,t*9)*Math.exp(-t*4)*.8+sin(t*(300+t*420))*Math.exp(-t*5)*.22,.4);boosting=k;me.bst=(me.bst||0)+((k?1:0)-(me.bst||0))*(1-Math.exp(-dt*(k?5:3)))
if(k&&Math.random()<dt*34){let e=dir(me.a);emit(0,V(me.x,me.body.position.y+me.fit.deck-.15,me.z).addScaledVector(e,-me.fit.l-.15).addScaledVector(dir(me.a-PI/2),R(-.7,.7)),e.multiplyScalar(-3).add(V(0,1.1,0)),{s0:.25,s1:R(1.4,2.6),life:R(.8,1.7),c:0x24211f,a:.5,dr:1.6,up:.5})}}
// ---- pasek stanu
function warHud(){let m=mods(me),t=modT(me),X=22,Y=H-262,w=233,h=110;rect(X,Y,w,h,bg);let cl=v=>v<=0?hot:v<55?'#e8a24a':v<100?gold:'#7f8a84',cx=X+46,cy=Y+56;c.save();c.translate(cx,cy)
rect(-19,-36,8,72,cl(m[0]));rect(11,-36,8,72,cl(m[1]));rect(-9,-32,18,42,'#4a5350');rect(-9,13,18,19,cl(m[2]));c.rotate(-(me.u-me.a));circle(0,-2,9,cl(m[3]),true);rect(-1.8,-42,3.6,34,cl(m[4]));circle(3.5,-4,2,cl(m[5]),true);c.restore()
let bad=[0,1,2,3,4,5].filter(i=>m[i]<=0);if(bad.length)bad.slice(0,3).forEach((i,k)=>{label(MODN[i],X+84,Y+24+k*18,12,hot,'left');label(RAW+max(0,t[i]-age).toFixed(0)+' s',X+w-12,Y+24+k*18,12,hot,'right')});else label(m.some(v=>v<100)?'Moduły uszkodzone':'Moduły sprawne',X+84,Y+24,12,m.some(v=>v<100)?gold:dim,'left')
let bar=(y,n,v,col)=>{label(n,X+84,y+6,11,dim,'left');rect(X+152,y,69,6,'#48555b');rect(X+152,y,69*v,6,col)};bar(Y+76,'Dopalacz',boostE,boosting?white:boostHold?hot:green);bar(Y+93,'Karabin',mgHeat,mgHot?hot:mgHeat>.7?gold:'#9fb0a8')}
