// ===== APS: trzy ładunki, przechwycenie w powietrzu =====
const APSR=14,APSN=3;let apsOn=true,apsSync=0;const BUB=[]
const apsHas=o=>o.type===0,apsCnt=o=>o===me?(apsHas(me)&&apsOn?me.apsN??APSN:0):o.apsN||0
let bubGeo=null
// bańka: kula świecąca na krawędzi, rośnie i gaśnie w ułamku sekundy
function bubble(p,r,life=.34){bubGeo||=new T.SphereGeometry(1,32,20);let m=new T.Mesh(bubGeo,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{k:{value:0}},vertexShader:'varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n,v;uniform float k;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float e=pow(f,2.6)+.10;gl_FragColor=vec4(mix(vec3(9.,5.2,2.2),vec3(3.2,1.5,.7),k)*e*pow(1.-k,1.4),1.);}'}));m.position.copy(p);m.scale.setScalar(.2);m.frustumCulled=false;m.userData.own=1;scene.add(m);BUB.push({m,r,t:0,life,sc:scene})}
function bubStep(dt){for(let i=BUB.length-1;i>=0;i--){let b=BUB[i];b.t+=dt;let k=b.t/b.life;if(k>=1||b.sc!==scene){b.m.parent?.remove(b.m);b.m.material.dispose();BUB.splice(i,1);continue}b.m.scale.setScalar(b.r*(1-(1-k)**3));b.m.material.uniforms.k.value=k}}
function apsShow(b,p){let a=b.body.position.clone().add(V(0,b.fit.deck+b.fit.top+.25,0)),d=p.clone().sub(a),L=d.length()||1;d.multiplyScalar(1/L);emit(4,a,V(),{s0:.7,s1:1.1,life:.07,c:0xffd9a0});for(let i=0;i<10;i++)emit(2,a.clone().addScaledVector(d,L*i/10),d.clone().multiplyScalar(5),{s0:.035,l:L/9,life:.10,c:0xffd9a0,r:0});for(let i=0;i<4;i++)emit(0,a,d.clone().multiplyScalar(R(1,4)).add(rv(.6)),{s0:.2,s1:R(.7,1.2),life:R(.6,1.2),c:0xb9b5aa,a:.4,dr:2})
bubble(p,2.3);bubble(p,1.25,.2);emit(4,p,V(),{s0:2.6,s1:4,life:.12,c:0xffb868,a:1.2});for(let i=0;i<8;i++)emit(1,p.clone().add(rv(.2)),rv(5,5),{s0:.3,s1:R(.8,1.5),life:R(.12,.26),dr:5});for(let i=0;i<44;i++)emit(2,p,rv(17,17),{s0:R(.014,.03),l:R(.2,.6),life:R(.15,.5),c:0xffb050,g:9,dr:2});for(let i=0;i<9;i++)emit(0,p.clone().add(rv(.4)),rv(2.6,2.2),{s0:.5,s1:R(1.5,2.6),life:R(1,2.2),c:0x57524b,a:.5,dr:2.2})
flashLamp.position.copy(p);flashLamp.intensity=max(flashLamp.intensity,1500);apsBang(b)}
// zwraca true, gdy pocisk został zestrzelony przed czołgiem b
function apsStop(s,h,d){let b=h.unit,o=s.o;if(!b||!(b.hp>0)||!apsHas(b)||!foe(o,b)||!(apsCnt(b)>0)||s.am===undefined)return false
if(s.remote)return !(o.ai) // widok u innych: pocisk znika, wybuch przyjdzie z sieci
let p=h.point.clone().addScaledVector(d,-min(6.5,max(2.6,h.point.distanceTo(center(o))*.4)))
if(pvp){let m={t:'aps',to:b.id,p:p.toArray().map(r2)};o.ai?NET.hostMsg(m,o.id):NET.send(m);if(b!==me)b.apsN=max(0,(b.apsN||0)-1)}else apsUse(b,p);return true}
function apsUse(b,p){if(b===me){me.apsN=max(0,(me.apsN??APSN)-1);shake=max(shake,.09);tell(RAW+tr('APS zestrzelił pocisk')+' · '+me.apsN+'/'+APSN);apsSync=0}apsShow(b,p)}
function apsStep(dt){bubStep(dt);if(!apsHas(me))return;me.apsN??=APSN;if(DEV.aps&&!pvp){me.apsN=APSN;me.apsT=0}if(me.apsN<APSN&&me.hp>0){me.apsT=(me.apsT||0)+dt;if(me.apsT>=APSR){me.apsT=0;me.apsN++;apsSync=0;blip(1240,.05,.10)}}if(pvp&&(apsSync-=dt)<=0){apsSync=4;NET.send({t:'apsn',n:apsOn?me.apsN:0})}}
function apsKey(){if(!apsHas(me)){tell('Ten czołg nie ma APS');return}apsOn=!apsOn;apsSync=0;tell(apsOn?'APS włączony':'APS wyłączony')}

// ===== DYMY Z WYRZUTNI NA WIEŻY =====
const SMP={},SMR=30,SMD=15;let smW=[]
function smokeFire(o){let l=SMP[o.type]||{x:1.35,y:.5,z:-.35};for(let i=0;i<8;i++){let s=i%2?1:-1,j=i>>1,an=s*(.13+j*.27),R0=o.fit.l+5.2,a=o.u-an,from=o.tur.localToWorld(V(s*(l.x+.15),l.y+.1+(j%2)*.1,l.z-.1-j*.05)),to=V(o.x-sin(a)*R0,0,o.z-cos(a)*R0),t=.80+j*.045;to.y=max(height(to.x,to.z),o.body.position.y-1)+2.5;let v=to.clone().sub(from).multiplyScalar(1/t);v.y+=4.9*t;smW.push({p:from,v,t:-(j*.05+(s>0?.025:0)),T:t,o});}
smokePop(o)}
function smokeStep(dt){for(let i=smW.length-1;i>=0;i--){let g=smW[i];if(g.t<0){g.t+=dt;if(g.t>=0){emit(4,g.p,V(),{s0:.5,s1:.9,life:.06,c:0xffc070});for(let k=0;k<4;k++)emit(0,g.p,g.v.clone().multiplyScalar(R(.1,.35)).add(rv(.5)),{s0:.15,s1:R(.6,1.1),life:R(.5,1),c:0xc9c6bf,a:.5,dr:2})}continue}
g.t+=dt;g.v.y-=9.8*dt;g.p.addScaledVector(g.v,dt);emit(0,g.p,rv(.25),{s0:.10,s1:.42,life:R(.35,.6),c:0xd6d3cc,a:.45,dr:1});if(g.t>=g.T){smW.splice(i,1);smokeBurst(g.p.clone())}}
for(let q of clouds)if(q.end-age>3.5&&(q.n=(q.n||0)-dt)<0){q.n=.42;let y=height(q.p.x,q.p.z);emit(0,V(q.p.x+R(-1.7,1.7),y+R(.5,2.6),q.p.z+R(-1.7,1.7)),rv(.25,.12),{s0:2.2,s1:R(4,5.4),life:R(4.5,7),c:0xd2d2ce,a:.72,dr:.5,in:.22,up:.02})}}
function smokeBurst(p){emit(4,p,V(),{s0:1.4,s1:2.4,life:.10,c:0xffd9a8});for(let i=0;i<16;i++)emit(2,p,rv(7,4).add(V(0,1,0)),{s0:R(.02,.04),l:.28,life:R(.35,.8),c:0xffe2b8,g:11,dr:1});let y=height(p.x,p.z);for(let i=0;i<13;i++){let a=i*.4833*PI,q=R(.6,3.6);emit(0,p.clone().add(rv(.3)),V(cos(a)*q,R(-2.6,.5),sin(a)*q),{s0:.8,s1:R(4,6),life:R(7,11),c:i%3?0xd8d8d4:0xc4c4bf,a:.82,dr:1.5,in:.06,up:.03})}
clouds.push({p:V(p.x,y+1.3,p.z),end:age+SMD});if(audio)pop(p)}
function smokeKey(){if(!(me.hp>0)||me.wait)return;if((me.smT||0)>age){tell(RAW+tr('Dymy gotowe za')+' '+Math.ceil(me.smT-age)+' s');return}me.smT=age+SMR;if(pvp)NET.send({t:'smk'});else smokeFire(me);if(lock)dropLock()}
// naprawa uszkodzonych modułów
const FXR=60;function fixKey(){if(!(me.hp>0)||me.wait)return;let m=mods(me);if(m.every(v=>v>=100)){tell('Moduły sprawne');return}if((me.fxT||0)>age){tell(RAW+tr('Naprawa gotowa za')+' '+Math.ceil(me.fxT-age)+' s');return}me.fxT=age+FXR;if(pvp)NET.send({t:'fix'});else fixDo(me);tell('Moduły naprawione')}
function fixDo(o){o.m=[100,100,100,100,100,100];o.mt=[0,0,0,0,0,0];if(o===me&&audio)blip(520,.09,.12)}
function skillKey(e){if(e.code==='Digit4')fixKey();else if(e.code==='Digit5')smokeKey();else if(e.code==='Digit6')apsKey();else return false;return true}
// pasek umiejętności nad amunicją
function skillHud(){let y=H-94,d=(i,n,code,wait,max_,off)=>{let X=270+i*92;rect(X,y,86,32,bg);let k=clamp(1-wait/max_,0,1);if(wait>0)rect(X,y+29,86*k,3,gold);else if(!off)rect(X,y+29,86,3,green);label(RAW+keyName(code)+'  '+tr(n),X+43,y+12,12,wait>0||off?dim:white);label(wait>0?RAW+Math.ceil(wait)+' s':off?'Wyłączony':'Gotowy',X+43,y+23,10,wait>0?gold:dim)};d(0,'Naprawa','Digit4',max(0,(me.fxT||0)-age),FXR);d(1,'Dymy','Digit5',max(0,(me.smT||0)-age),SMR);if(apsHas(me))d(2,'APS','Digit6',0,1,!apsOn)}
function apsHud(){let X=22,y=H-145,n=me.apsN??APSN;rect(X,y,233,31,bg);label('APS',X+15,y+20,13,apsOn?white:dim,'left');for(let i=0;i<APSN;i++){let x=X+56+i*36,f=i<n?1:i===n?clamp((me.apsT||0)/APSR,0,1):0;rect(x,y+11,31,10,'#48555b');if(f>0)rect(x,y+11,31*f,10,!apsOn?'#7f8a84':i<n?green:gold)}label(!apsOn?'Wyłączony':n<APSN?RAW+(APSR-(me.apsT||0)).toFixed(1)+' s':'Gotowy',X+221,y+20,12,!apsOn?dim:n<APSN?gold:green,'right')}

// ===== POCISK PRZEZ BUDYNEK =====
// człowiek: podkalibrowy przechodzi do czterech ścian, każda zabiera część przebicia i obrażeń; bot: tylko przez dom już rozbity
const WPK=.72
function wallPass(s,h,d,o){let man=o.own||pvp&&!o.ai,n=s.pen||0;if(s.am!==0||n>=(man?4:1))return;let b=h.obj?.b||h.bl,K=b?.K;if(!man&&!(K&&K.filter(e=>!e.on).length>K.length*.15))return
let e={...s,p:h.point.clone().addScaledVector(d,.5),v:s.v.clone().multiplyScalar(.9),pen:n+1,sk:null};if(h.bl&&!K){e.pen=n+2;e.sk=h.bl;let q=h.point.clone(),c=cos(b.a),f=sin(b.a);for(let i=0;i<60;i++){q.addScaledVector(d,.7);let x=q.x-b.x,z=q.z-b.z;if(abs(x*c+z*f)>b.W/2+.2||abs(-x*f+z*c)>b.D/2+.2)break}if(!s.remote&&q.y>b.y&&q.y<b.y+b.h+3)sendWreck(o,{p:q.clone().addScaledVector(d,-.6).toArray(),r:.17*fleet[o.type].mm/120,k:100,d:d.toArray(),a:0});dirtHit(q,.9)}
shells.push(e)}

// ===== DŹWIĘK WALKI: armaty według kalibru, echo, gąsienica =====
let echo=null,echoG=null,echoK=''
function echoInit(){if(!audio)return;let city=level>2,k=city?'c':'f';if(echoK===k&&echo)return;echoK=k;if(!echo){echo=audio.createConvolver();echoG=audio.createGain();echo.connect(echoG);echoG.connect(master)}echoG.gain.value=city?.95:.8
let sr=audio.sampleRate,n=sr*(city?4.6:5.4)|0,B=audio.createBuffer(2,n,sr);for(let c=0;c<2;c++){let a=B.getChannelData(c),l=0,l2=0,E=(city?[.09,.17,.29,.46,.71,1.05,1.6]:[.34,.62,1.02,1.55,2.3]).map((t,i)=>[(t*(1+(c?.045:-.03)*(i%2?1:-1)))*sr|0,(city?.75:.62)*.74**i]);for(let i=0;i<n;i++){let t=i/sr,f=clamp(.42*Math.exp(-t*1.25)+.018,.018,.5);l+=f*((Math.random()*2-1)-l);l2+=f*(l-l2);a[i]=l2*Math.exp(-t*(city?1.15:.95))*min(1,t*18)*.62}
for(let [i0,g] of E){let w=sr*.06|0,q=0;for(let i=0;i<w*4&&i0+i<n;i++){q+=.22*((Math.random()*2-1)-q);a[i0+i]+=q*g*Math.exp(-i/w*1.5)}}}echo.buffer=B}
// 105 mm: ostry, krótki trzask; 120: pełny huk; 125: cięższe uderzenie; 130: najniższy i najdłuższy
const GUNP={105:{f0:150,f1:46,sub:.62,crk:1.15,body:.80,dec:5.4,tail:1.5},120:{f0:128,f1:37,sub:.86,crk:1.0,body:1.0,dec:4.3,tail:1.15},125:{f0:112,f1:32,sub:1.0,crk:.86,body:1.1,dec:3.8,tail:1.0},130:{f0:102,f1:27,sub:1.18,crk:.92,body:1.22,dec:3.2,tail:.84}}
function gunBuffer(id){let mm=fleet[id].mm,P=GUNP[mm]||GUNP[120],hs=HESH.includes(id)&&mm===120,v=1+((id*37)%9-4)*.012,l1=0,l2=0,l3=0,hp=0,ph_=0,sr=audio.sampleRate;return buffer('gun2'+id,3.4,t=>{let n=Math.random()*2-1;l1+=.34*(n-l1);l2+=.075*(n-l2);l3+=.016*(n-l3);hp=n-l1
let f=(P.f1+(P.f0-P.f1)*Math.exp(-t*(hs?17:23)))*v;ph_+=2*PI*f/sr;let on=min(1,t*2600)
let crack=(hp*.95+l1*.9)*Math.exp(-t*(hs?70:88))*P.crk*1.25+hp*.22*Math.exp(-t*17)*P.crk
let blast=l1*1.35*Math.exp(-t*19)*P.body+l2*3.3*Math.exp(-t*P.dec*1.55)*P.body
let sub=(sin(ph_)+.32*sin(ph_*2.02))*Math.exp(-t*P.dec)*P.sub*(hs?1.12:1)
let roll=l3*6.4*Math.exp(-t*P.tail)*(.75+.25*sin(t*9.2+id))*min(1,t*9)
return Math.tanh((crack+blast+sub+roll)*1.55)*on*.95*min(1,(3.4-t)*3)})}
function cannon(o,demo=false){if(!audio)return;echoInit();let own=o.own||demo,d=own?0:dist(o,me),now=audio.currentTime+min(.75,d/343),pan=audio.createStereoPanner(),lp=audio.createBiquadFilter(),s=audio.createBufferSource(),g=audio.createGain(),w=audio.createGain();pan.pan.value=own?0:sin(yaw-bearing(me,o))*.85;lp.type='lowpass';lp.frequency.value=max(420,19000/(1+(d/38)**1.35));s.buffer=gunBuffer(o.type);s.playbackRate.value=R(.975,1.025);let v=demo?.7:own?1.15:1.1/(1+(d/62)**1.15);g.gain.value=v;w.gain.value=(demo?.35:own?.62:.30+.42*min(1,d/90))*max(v,.16);s.connect(lp);lp.connect(g);g.connect(pan);pan.connect(master);if(echo){lp.connect(w);w.connect(echo)}s.start(now)
if(own&&!demo){let c=audio.createBufferSource(),q=audio.createGain();c.buffer=breechBuf();q.gain.value=.20;c.connect(q);q.connect(master);c.start(now+.42)}}
const ring=(t,t0,L,k)=>{if(t<t0)return 0;let u=t-t0,s=0;for(let [f,a,d] of L)s+=sin(2*PI*f*u)*a*Math.exp(-u*d*k);return s}
const breechBuf=()=>buffer('breech',.7,t=>(ring(t,0,[[410,.5,30],[1130,.4,38],[2240,.25,46]],1)+ring(t,.17,[[290,.6,24],[870,.4,32],[1720,.22,40]],1)+(Math.random()-.5)*(Math.exp(-t*60)+(t>.17?Math.exp(-(t-.17)*50):0))*.7)*.6)
// pęknięty sworzeń, potem ogniwa spadają na ziemię i ciągną się za kołami
function snapBuf(){let C=[];for(let i=0;i<26;i++)C.push([.10+1.55*(i/26)**1.35+Math.random()*.045,.95*Math.exp(-i*.075)*(.6+.4*Math.random()),.78+Math.random()*.55]);let l=0;return buffer('snap',2.3,t=>{let n=Math.random()*2-1,s=0;l+=.05*(n-l);s+=n*Math.exp(-t*85)*1.1+ring(t,0,[[238,.85,9],[611,.7,8],[1187,.5,10],[1973,.36,13],[3120,.24,18]],1)+sin(2*PI*(52+40*Math.exp(-t*30))*t)*Math.exp(-t*11)*1.1;for(let [t0,a,f] of C)if(t>=t0&&t<t0+.22){let u=t-t0;s+=a*(ring(u,0,[[455*f,.42,24],[1090*f,.36,28],[2310*f,.24,34]],1)+n*Math.exp(-u*130)*.55)}s+=l*3.2*Math.exp(-abs(t-.75)*2.4)*.5;return Math.tanh(s*.95)*min(1,(2.3-t)*4)})}
function trackSnap(o){if(!audio)return;let d=o===me?0:dist(o,me);if(d>220)return;echoInit();let s=audio.createBufferSource(),g=audio.createGain(),p=audio.createStereoPanner(),w=audio.createGain();s.buffer=snapBuf();s.playbackRate.value=R(.92,1.06);g.gain.value=(o===me?1.25:1.05)/(1+(d/34)**1.3);w.gain.value=g.gain.value*.22;p.pan.value=d?sin(yaw-bearing(me,o))*.8:0;s.connect(g);g.connect(p);p.connect(master);if(echo){s.connect(w);w.connect(echo)}s.start(audio.currentTime+min(.6,d/343))}
function playAt(b,o,v,wet=.3,at=0){if(!audio)return;let d=o===me?0:dist(o,me),s=audio.createBufferSource(),g=audio.createGain(),p=audio.createStereoPanner();s.buffer=b;s.playbackRate.value=R(.95,1.06);g.gain.value=v/(1+d/45);p.pan.value=d>1?sin(yaw-bearing(me,o))*.8:0;s.connect(g);g.connect(p);p.connect(master);if(echo&&wet){let w=audio.createGain();w.gain.value=wet;g.connect(w);w.connect(echo)}s.start(audio.currentTime+at)}
function apsBang(o){if(!audio)return;echoInit();let l=0;playAt(buffer('apsb',.8,t=>{let n=Math.random()*2-1;l+=.2*(n-l);let u=t-.045;return Math.tanh((n-l)*Math.exp(-t*120)*.8+(u>0?(n*Math.exp(-u*70)*1.1+l*2.2*Math.exp(-u*13)+sin(2*PI*(90+170*Math.exp(-u*40))*u)*Math.exp(-u*15)):0)*1.2)}),o,.85,.45)}
function pop(p){let l=0;playAt(buffer('smpop',.5,t=>{let n=Math.random()*2-1;l+=.16*(n-l);return Math.tanh(l*2.4*Math.exp(-t*16)+n*.4*Math.exp(-t*60)+sin(2*PI*120*t)*Math.exp(-t*30)*.5)}),p,.34,.25)}
function smokePop(o){let l=0,b=buffer('smthump',.4,t=>{let n=Math.random()*2-1;l+=.1*(n-l);return Math.tanh(sin(2*PI*(75+110*Math.exp(-t*45))*t)*Math.exp(-t*20)+l*2.6*Math.exp(-t*18)+n*.2*Math.exp(-t*90))});if(audio)for(let i=0;i<4;i++)playAt(b,o,.5,.2,i*.05)}
function blip(f,l,v){if(!audio)return;let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l*2);o.connect(g);g.connect(master);o.start(t);o.stop(t+l*2)}
// bufory liczone po cichu przed pierwszym strzałem, żeby strzał nie przycinał gry
function gunWarm(){if(!audio)return;let L=[...new Set([me,...bots].map(o=>o?.type).filter(t=>t!==undefined))],i=0,f=()=>{if(i===0)echoInit();else if(i===1)snapBuf();else if(L[i-2]!==undefined)gunBuffer(L[i-2]);else return;i++;setTimeout(f,60)};setTimeout(f,120)}
// ---- ogień z lufy: długi jęzor, boczne płomienie z hamulca, iskry
function muzzleFire(o,p,d,big){let b=V(d.z,0,-d.x).normalize();for(let i=0;i<16;i++){let k=i/15;emit(i%3?1:3,p.clone().addScaledVector(d,.25+k*4.6*big).add(rv(.10+.26*k)),d.clone().multiplyScalar(R(5,13)*(1-k*.4)).add(rv(.9)),{s0:(.55+1.0*sin(PI*min(1,k*1.15+.12)))*big,s1:(1.1+1.7*sin(PI*min(1,k+.18)))*big,life:R(.13,.27)+.05*k,dr:5,del:k*.022,in:.02,fs:40})}
for(let s of [-1,1])for(let i=0;i<5;i++)emit(1,p.clone().addScaledVector(b,s*(.2+i*.32)),b.clone().multiplyScalar(s*R(5,12)).addScaledVector(d,R(-1,3)),{s0:.35*big,s1:R(.8,1.35)*big,life:R(.10,.2),dr:6});for(let i=0;i<34;i++)emit(2,p,d.clone().multiplyScalar(R(14,42)).add(rv(6,4)),{s0:R(.014,.03),l:R(.3,.9),life:R(.12,.5),c:0xffa848,g:7,dr:2.2})
emit(4,p.clone().addScaledVector(d,1.8*big),V(),{s0:5.2*big,s1:7.5*big,life:.13,c:0xff9a48,a:1.1})}
