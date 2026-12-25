// ===== GODZINA: kółko w mod menu, słońce i księżyc chodzą po niebie =====
const HCL={h:null,p:-1,open:false,v:12,x:0,y:-60,was:null,t:0,last:0}
const hourP=h=>{let t=(h-5)/15;if(t<=0||t>=1)return 2;return sin(PI*t)<.3?1:0},hourTxt=h=>{let m=Math.round(h*60)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function hourSun(h){let P=hourP(h),t=P<2?(h-5)/15:((h-20+24)%24)/9,e=sin(PI*t),E=P<2?max(.055,e*.92):.22+.42*e,f=PI*t;return {P,e,d:V(cos(f)*cos(E),sin(E),(P<2?1:.8)*sin(f)*cos(E)+.05).normalize()}}
const mixc=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k)
function hourSky(h,full){let {P,e,d}=hourSun(h),snow=isSnow(),k=clamp((e-.05)/.62,0,1);k=k*k*(3-2*k);sunDir.copy(d);U.sunDir.value.copy(d);let L=LOOK[level]
if(P<2){U.sunCol.value.copy(mixc(0xff8238,snow?0xffecd6:0xffdcae,k)).multiplyScalar(5.6+(snow?2.2:5)*k);expo=1.12+((snow?.60:.92)-1.12)*k}else{U.sunCol.value.set(0x9dbdff).multiplyScalar(.72);expo=3.5}
skyU.tod.value=P;skyU.sd.value=(level*.173+.05+h*.004)%1;let gc=new T.Color(...(snow?[.72,.76,.84]:[.115,.12,.055])).multiplyScalar(P<2?.35+1.2*k:.05);bakeSky(gc);scene.environment=envRT.texture
let f=PP.fog.u.fogP.value;f.set(L.fog[0]*(P<2?1.5-.5*k:1.35),L.fog[1],L.fog[2],P<2?.55+.45*k:1)
if(skyBall)skyBall.material.uniforms.tod.value=P;if(full&&light){light.color.copy(U.sunCol.value);if(farLight)farAim(farLight.target.position.x,farLight.target.position.z)}}
// po wczytaniu mapy ta sama godzina, dopóki pora dnia się zgadza
function hourKeep(){if(HCL.h===null||pvp)return;if(hourP(HCL.h)!==period){HCL.h=null;return}hourSky(HCL.h,false)}
function hourOpen(){HCL.was=HCL.h;HCL.v=HCL.h??[12,19,23][period];HCL.open=true;HCL.x=sin(HCL.v/12*PI)*-70;HCL.y=cos(HCL.v/12*PI)*70;hourDraw()}
function hourSet(v){HCL.v=(Math.round(v*12)/12+24)%24;HCL.dirty=true;hourDraw()}
function hourDone(ok){HCL.open=false;$('hourd').hidden=true;if(!ok){HCL.h=HCL.was;let v=HCL.h??[12,19,23][period];if(hourP(v)===period)hourSky(v,true);return}HCL.h=HCL.v;let P=hourP(HCL.v);if(P!==period)devPeriod(P);else hourSky(HCL.v,true)}
function hourKey(e){if(!HCL.open)return false;let k=e.code;if(k==='ArrowRight'||k==='Numpad6')hourSet(HCL.v+1/6);else if(k==='ArrowLeft'||k==='Numpad4')hourSet(HCL.v-1/6);else if(k==='ArrowUp'||k==='Numpad8')hourSet(HCL.v+1);else if(k==='ArrowDown'||k==='Numpad2')hourSet(HCL.v-1);else if((k==='Enter'||k==='NumpadEnter'||k==='Numpad5')&&!e.repeat)hourDone(true);else if((k==='Backspace'||k==='Numpad0'||k==='F4'||k==='Escape')&&!e.repeat)hourDone(false);else return false;e.preventDefault();return true}
// mysz prowadzi uchwyt po obwodzie; góra to północ dnia (12:00), dół to północ (0:00)
function hourMouse(e){HCL.x+=e.movementX*.55;HCL.y+=e.movementY*.55;let l=hypot(HCL.x,HCL.y);if(l>80){HCL.x*=80/l;HCL.y*=80/l}if(l>14)hourSet(12+atan2(HCL.x,-HCL.y)/PI*12)}
function hourStep(){if(!HCL.open)return;if(pvp||!playing||!$('sys').hidden){HCL.open=false;$('hourd').hidden=true;return}if(HCL.dirty&&performance.now()-HCL.last>110){HCL.dirty=false;HCL.last=performance.now();hourSky(HCL.v,true)}}
function hourDraw(){let el=$('hourd'),cv=el.firstElementChild,g=cv.getContext('2d'),S=300,R0=118,X=S/2,Y=S/2,D=min(2,devicePixelRatio||1);el.hidden=false;if(cv.height!==S*D){cv.width=cv.height=S*D}g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,S,S);let A=h=>(h-12)/12*PI-PI/2,C=DCOL[DV.col][1]
g.fillStyle='rgba(12,16,18,.86)';g.beginPath();g.arc(X,Y,R0+26,0,7);g.fill();g.lineWidth=14;for(let i=0;i<96;i++){let h=i/4,P=hourP(h+.125),e=P<2?sin(PI*(h-5)/15):0;g.strokeStyle=P===2?'#1d2a44':P===1?'#c9713a':`rgb(${120+90*e|0},${150+50*e|0},${175+25*e|0})`;g.beginPath();g.arc(X,Y,R0,A(h)-.004,A(h+.25)+.004);g.stroke()}
g.textAlign='center';g.textBaseline='middle';for(let h=0;h<24;h++){let a=A(h),b=h%6===0,r0=R0-(b?22:15),r1=R0-10;g.strokeStyle=b?'#ecebe4':'#6d777b';g.lineWidth=b?2:1;g.beginPath();g.moveTo(X+cos(a)*r0,Y+sin(a)*r0);g.lineTo(X+cos(a)*r1,Y+sin(a)*r1);g.stroke();if(b){g.fillStyle='#aab2b2';g.font='500 14px Barlow Condensed, sans-serif';g.fillText(h,X+cos(a)*(R0-35),Y+sin(a)*(R0-35))}}
let a=A(HCL.v),P=hourP(HCL.v),x=X+cos(a)*R0,y=Y+sin(a)*R0;g.fillStyle='#0c1012';g.beginPath();g.arc(x,y,15,0,7);g.fill();g.lineWidth=2;g.strokeStyle=C;g.stroke();g.fillStyle=P===2?'#cfdcf5':'#ffd27a';g.beginPath();g.arc(x,y,7,0,7);g.fill();if(P===2){g.fillStyle='#0c1012';g.beginPath();g.arc(x+3.4,y-2,5.6,0,7);g.fill()}else{g.strokeStyle='#ffd27a';g.lineWidth=1.6;for(let i=0;i<8;i++){let q=i*PI/4;g.beginPath();g.moveTo(x+cos(q)*9,y+sin(q)*9);g.lineTo(x+cos(q)*11.6,y+sin(q)*11.6);g.stroke()}}
g.fillStyle='#ecebe4';g.font='600 46px Barlow Condensed, sans-serif';g.fillText(hourTxt(HCL.v),X,Y-4);g.fillStyle='#aab2b2';g.font='500 15px Barlow Condensed, sans-serif';g.fillText(tr(['Dzień','Wieczór','Noc'][P]==='Wieczór'&&HCL.v<12?'Świt':['Dzień','Wieczór','Noc'][P]),X,Y+28)
el.lastElementChild.textContent=tr('Mysz lub strzałki: godzina, Enter: ustaw, Backspace: cofnij')}
