# ===== DUŻA LISTA: zniszczenia na całej mapie, strzały przez domy, zalew, pancerz =====
sub("// ===== NISZCZENIE: budynek pęka",rd('tools/armor.js')+rd('tools/lake.js')+"// ===== NISZCZENIE: budynek pęka")
# każdy budynek w trybie czołgów, nie tylko w polu bitwy
sub("if(ride_||!inCity(o.x,o.z,40)){fn();return null}","if(ride_){fn();return null}")
sub("if(level>5||level>4&&(ride_||!inCity(x,z,40))||bldDepth)","if(level>5||level>4&&ride_||bldDepth)")
# gruz: kafle zamiast jednej tablicy na pole bitwy
_a=s.index("const rubAt=(x,z)=>{");_b=s.index("const gY=(x,z)=>",_a)
s=s[:_a]+'''let RT_K=null,RT_T=null;const RTM=new Map,rubTile=(i,j,mk)=>{let k=((i>>5)+600)*2048+(j>>5)+600;if(k===RT_K&&(RT_T||!mk))return RT_T;let t=RTM.get(k)||null;if(!t&&mk)RTM.set(k,t=new Float32Array(1024));RT_K=k;return RT_T=t},rubG_=(i,j)=>{let t=rubTile(i,j);return t?t[(j&31)*32+(i&31)]:0}
const rubAt=(x,z)=>{if(!rubOn)return 0;let u=x/RC_-.5,v=z/RC_-.5,i=Math.floor(u),j=Math.floor(v);u-=i;v-=j;if((i&31)<31&&(j&31)<31){let t=rubTile(i,j);if(!t)return 0;let k=(j&31)*32+(i&31);return (t[k]*(1-u)+t[k+1]*u)*(1-v)+(t[k+32]*(1-u)+t[k+33]*u)*v}return (rubG_(i,j)*(1-u)+rubG_(i+1,j)*u)*(1-v)+(rubG_(i,j+1)*(1-u)+rubG_(i+1,j+1)*u)*v}
'''+s[_b:]
_a=s.index("function rubAdd(x,z,r,h){");_b=s.index("\n",_a)
s=s[:_a]+"function rubAdd(x,z,r,h){let a=Math.floor((x-r)/RC_),b=Math.floor((x+r)/RC_),c=Math.floor((z-r)/RC_),d=Math.floor((z+r)/RC_);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){let q=hypot((i+.5)*RC_-x,(j+.5)*RC_-z)/r;if(q>=1)continue;let t=rubTile(i,j,true),k=(j&31)*32+(i&31);t[k]=clamp(t[k]+h*(1-q*q),-.7,3.4)}rubOn=true}"+s[_b:]
_a=s.index("{let q=level>4&&!ride_?CITY[level]:null;RO=");_b=s.index("else rubG.fill(0)",_a)+len("else rubG.fill(0)")
s=s[:_a]+"RTM.clear();RT_K=RT_T=null"+s[_b:]
# pocisk zatrzymuje się na domu; tylko podkalibrowy gracza przechodzi przez jedną ścianę pękniętego domu
sub("let wl=!b&&(h.obj||h.bl);if(wl&&s.am===0&&(s.pen||0)<7){","let wl=!b&&(h.obj||h.bl);if(wl&&s.am===0&&!(s.pen>0)&&!o.ai&&(o.own||pvp)&&!h.bl&&(h.chunk!==undefined||!solids.some(q=>q.t===h.obj&&q.b))){")
sub("sk:h.bl||s.sk};shells.push(e)}","};shells.push(e)}")
sub("h:B.parts?q.e+(q.r-q.e)*.45:B.h+.3","h:B.parts?q.e+(q.r-q.e)*.62:B.h+.3")
sub("AMMO[am].k*range(.75,1.25)*.92**pen","AMMO[am].k*range(.75,1.25)*.8**pen")
sub("for(let g of PROP)if(g.up&&hypot(g.x-x,g.z-z)<r+g.r","segBlast(x,z,m.o?0:max(.35,r*.8));for(let g of PROP)if(g.up&&hypot(g.x-x,g.z-z)<r+g.r")
# obrażenia i wytrzymałość: średnio trzy przebicia
sub("DMT={105:320,120:450,125:480,130:520}","DMT={105:560,120:670,125:690,130:760}")
sub("const hpOf=t=>HPT[t]||2500","const hpOf=t=>Math.round((HPT[t]||2500)*.075)*10")
sub("health=boss?3200:hpOf(type)","health=boss?2600:hpOf(type)")
sub("clamp(E*share*k-a,0,900)*2.5)","clamp(E*share*k-a,0,900)*1.9)")
# przebicie płyty zamiast samej strony
_a=s.index("let q=armorAt(b,d,h.point),dmg=base,msg='Przebicie'");_b=s.index("modShell(o,b,s,h,dmg);hurt(",_a)
s=s[:_a]+"let [dmg,msg,q]=hitTank(o,b,s,h,d,base);\n"+s[_b:]
sub("hurt(b,Math.round(dmg),o,msg+['',', bok',', tył'][q.side])","hurt(b,Math.round(dmg),o,msg)")
sub("tell(dmg?'Trafienie −'+dmg:'Pancerz wytrzymał')","tell(dmg?'Trafienie −'+dmg:/reaktywny/.test(msg)?'Pancerz reaktywny zatrzymał pocisk':'Pancerz wytrzymał')")
sub("electronics(unit,type);return unit}","electronics(unit,type);eraMount(unit,type);return unit}")
sub("electronics(o,o.type);o.tp=null}","electronics(o,o.type);eraMount(o,o.type);o.tp=null;o.drw=0}")
sub("function brick(X,Z,a0,a1,n,rows,y0,h=.2,out=.2){","function brick(X,Z,a0,a1,n,rows,y0,h=.2,out=.2){return;")
# wrogowie celują też w dolną płytę
sub("o.p=atan2(center(me).y-center(o).y-.31,r)","o.p=atan2(center(me).y-center(o).y-(o.wk||.31),r)")
sub("atan2(c.y-m.y-.35,","atan2(c.y-m.y-(o.wk||.35),")
sub("if(o.own)shake=.163+","if(!o.own)o.wk=[.4,1.15,1.35][Math.random()*3|0];if(o.own)shake=.163+")
# sieć
sub("if(m.t==='hit'){let b=this.players.get(m.to);","if(m.t==='era'){let b=this.players.get(m.to);if(!b||!this.canHit(p,b)||!eraOk(m))return;let q={t:'era',to:m.to,l:m.l};this.cast(q);this.apply(q);return}\nif(m.t==='sink'){if(p.hp>0&&GEO&&p.s&&geoWater(p.s[0],p.s[1])){p.hp=0;p.k--;this.down(p,p);this.score()}return}\nif(m.t==='hit'){let b=this.players.get(m.to);")
sub("if(m.t==='dm'){wreckEv(m);return}","if(m.t==='dm'){wreckEv(m);return}\nif(m.t==='era'){let b=this.unit(m.to);if(b&&eraOk(m))for(let [k,i] of m.l)eraPop(b,k,i);return}")
# teren, tama, topienie
sub("return GCACHE[l]=lmFix(E)}","if(l===6)lakeCarve(E);return GCACHE[l]=lmFix(E)}")
sub("streetBuild(put,at);staTrees();","streetBuild(put,at);lakeBuild(put,at);staTrees();")
sub("yardStep();npStep(dt)","yardStep();drownStep(dt);npStep(dt)")
# celownik
sub("circle(p.x,p.y,2.1,color,true)}","circle(p.x,p.y,2.1,color,true);let q=armHint();if(q&&me.hp>0){let k=[green,gold,hot][q.c];circle(p.x,p.y,4.2,k,true);label(q.t,x,y+74,13,k)}}\n{let q=drownIn();if(q!==null){rect(x-150,y-118,300,44,bg);label('Toniesz! Wyjedź z wody: '+q+' s',x,y-90,17,hot)}}")
sub("['Obrażenia',DMT[spec.mm]+' ±25%'],","['Obrażenia',DMT[spec.mm]+' ±25%'],['Przebicie',PENT[spec.mm].join(' / ')+' mm'],['Pancerz kadłuba',[0,2,3].map(k=>armOf(i)[k]).join(' / ')+' mm'],['Pancerz wieży',[4,5,6].map(k=>armOf(i)[k]).join(' / ')+' mm'],['Pancerz reaktywny',ERAT[i]?ERAT[i].n:'brak'],")
# kamera nie schodzi pod wodę; w celowniku pod wodą widać tylko mętną toń
sub("+.6)+shake*(Math.random()-.5)\ncamera.rotation.set(pitch,yaw,0,'YXZ');camera.fov=scope?","+.6)+shake*(Math.random()-.5)\nwaterEye=false;if(GEO){let w=geoWater(camera.position.x,camera.position.z);if(w&&camera.position.y<w.y+.5){if(scope)waterEye=camera.position.y<w.y;else camera.position.y=w.y+.5}}\ncamera.rotation.set(pitch,yaw,0,'YXZ');camera.fov=scope?")
sub("{let q=drownIn();","{if(waterEye)rect(0,0,W,H,'#1d2f2bd8');let q=drownIn();")
# utopiony czołg gaśnie bez wybuchu i bez dymu
sub("function kill(b,f){[...b.lights,...b.eyes].forEach(m=>m.visible=false);b.hp=0;","function kill(b,f){[...b.lights,...b.eyes].forEach(m=>m.visible=false);b.hp=0;if(b.drw>DRT-1.5){b.sunk=true;b.died=age;if(lock===b)lock=null;return}")
sub("o.tp=null;o.drw=0}","o.tp=null;o.drw=0;o.sunk=false}")
sub("let t=age-(o.died||0),k=t<30?1:t<70?.45:.18,p=center(o);","if(o.sunk)return;let t=age-(o.died||0),k=t<30?1:t<70?.45:.18,p=center(o);")
sub("this.say(RAW+(k?.nick||'?')+' '+tr('zniszczył')+' '+(v?.nick||'?'));if(m.by===this.id)","this.say(m.by===m.id?RAW+(v?.nick||'?')+' '+tr('utonął'):RAW+(k?.nick||'?')+' '+tr('zniszczył')+' '+(v?.nick||'?'));if(m.by===this.id&&m.by!==m.id)")
