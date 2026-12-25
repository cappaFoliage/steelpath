# --- niszczenie
sub("hk:U.hk,hr:{value:HR()},wA:U.wA","hk:U.hk,hr:U.hr,wA:U.wA")
sub("hk:{value:1},lev:{value:0}","hk:{value:1},hr:{value:175},lev:{value:0}")
sub("U.hk.value=HK[level];","U.hk.value=HK[level];U.hr.value=HR();")
sub("spinners=[];imp=null;grid=new Map","spinners=[];imp=null;grid=new Map;dsReset()")
sub("if(G.I.length)G.build(worldMat,level===5?130:60)","if(level===5){if(G.I.length)G.build(worldMat,130)}else{bldBuild(G,60);shedInit()}")
sub("o.visible=false;targets.push(o)}","o.visible=false;targets.push(o);solids.at(-1).t=o}",2)
sub("tmp.updateMatrix();batches.get(g).push([tmp.matrix.clone(),new T.Color(col),guess(col)])}","tmp.updateMatrix();batches.get(g).push([tmp.matrix.clone(),new T.Color(col),guess(col),PG])}")
sub("list.forEach(([m,col],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,col)})","list.forEach(([m,col,,pg,wi],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,col);if(pg)(wi?pg.wires||=[]:pg.parts).push({o,i,m})})")
sub("tmp.updateMatrix();batches.get(cyl).push([tmp.matrix.clone(),new T.Color(.02,.02,.02),8])}}}","tmp.updateMatrix();batches.get(cyl).push([tmp.matrix.clone(),new T.Color(.02,.02,.02),8,pgp,1])}}}")
sub("continue;put(cyl,0x4c4034,x,y+3.4,z,.13,9,.13);put(box,0x4c4034,x,y+7.3,z,1.9,.13,.13);put(box,0x4c4034,x,y+6.7,z,1.5,.11,.11)","continue;let pgp=PG=propGroup(x,z,.3,'pole');put(cyl,0x4c4034,x,y+3.4,z,.13,9,.13);put(box,0x4c4034,x,y+7.3,z,1.9,.13,.13);put(box,0x4c4034,x,y+6.7,z,1.5,.11,.11);PG=null")
sub("lamps.push({x,z,y});put(cyl,0x353639","lamps.push({x,z,y});let pl=PG=propGroup(x,z,.35,'lamp');put(cyl,0x353639")
sub("if(period)lamp(scene,x,y+5.05,z,0xffb663,2.4,[.37,.5,.37],box);put(cone,0x2a2927,x,y+5.48,z,.42,.36,.42)}","if(period)pl.lamp=lamp(scene,x,y+5.05,z,0xffb663,2.4,[.37,.5,.37],box);put(cone,0x2a2927,x,y+5.48,z,.42,.36,.42);PG=null}")
sub("let y=height(x,z),n=1+rand()*4|0,a=range(0,6);for(let k=0;k<n;k++)put(box,0x4c4034,x+(k%2)*1.35*cos(a),y+.5+(k>1?1.02:0),z-(k%2)*1.35*sin(a),1.2,1,1.2,0,a+range(-.1,.1))","let y=height(x,z),n=1+rand()*4|0,a=range(0,6);PG=propGroup(x,z,1.3,'bags');for(let k=0;k<n;k++)put(box,0x4c4034,x+(k%2)*1.35*cos(a),y+.5+(k>1?1.02:0),z-(k%2)*1.35*sin(a),1.2,1,1.2,0,a+range(-.1,.1));PG=null")
# teren z gruzem
sub("let h=height(o.x+f.x*i+q.x*j,o.z+f.z*i+q.z*j);y+=h","let h=gY(o.x+f.x*i+q.x*j,o.z+f.z*i+q.z*j);y+=h")
sub("o.body.rotation.set(sl/50.4,o.a,rl/23.52,'YXZ')","o.body.rotation.set(sl/50.4+(o.kick?.p||0),o.a,rl/23.52+(o.kick?.r||0),'YXZ')")
sub("return clamp(height(x,Z)-o.body.position.y","return clamp(gY(x,Z)-o.body.position.y")
sub("if(p.y<height(p.x,p.z))return {point:p,distance:t}}","if(p.y<gY(p.x,p.z))return {point:p,distance:t}}")
sub("return hit?{point:hit.point,distance:l,unit:hit.object.userData.unit}","return hit?{point:hit.point,distance:l,unit:hit.object.userData.unit,obj:hit.object,chunk:hit.chunk,box:1}")
sub("function crater(p,s){if(!craters)return;let y=height(p.x,p.z)","function crater(p,s){if(!craters)return;let y=gY(p.x,p.z)")
sub("let m=mtv(T,b);if(!m)continue;any=true;x+=m.nx*m.p*1.002","let m=mtv(T,b);if(!m)continue;if(b.b&&wallRam(o,v,b,m))continue;any=true;x+=m.nx*m.p*1.002")
# --- strzał: dym, odrzut; pocisk niszczy budynki i przebija ściany
sub("o.recoil=.62;o.dp+=.29*cos(o.u-o.a);o.dr-=.25*sin(o.u-o.a)","o.recoil=.62;recoilKick(o,fleet[o.type].mm/120)")
sub("cannon(o);muzzle(o,m,d)","cannon(o);muzzle(o,m,d);gunSmoke(o,m,d)")
sub("let sp=o.own?.0007+abs(speed)*.0004:","let sp=gunK(o)*.012+(mods(o)[5]<=0?.004:0)+(o.own?.0007+abs(speed)*.0004:")
sub("o.ai?.0012:o.boss?.004:.010,p=center(o)","o.ai?.0012:o.boss?.004:.010),p=center(o)")
sub("boomAt(h.point,he?.5:.22)\nif(s.remote)return","boomAt(h.point,he?.5:.22);if(b&&b.hp!==undefined&&b.body)hitSmoke(b,h.point,b.hp>0)\nlet wl=!b&&h.obj;if(wl&&s.am===0&&(s.pen||0)<2){s.pen=(s.pen||0)+1;let e={...s,p:h.point.clone().addScaledVector(d,.75),v:s.v.clone().multiplyScalar(.86)};shells.push(e)}\nif(s.remote)return\nif(wl||he||!b&&s.am===1)shellWreck(s,h,d)")
sub("let base=(o.own||pvp?range(.9,1.1)*330:o.boss?240:165)*(fleet[o.type].mm/120)*AMMO[s.am].k","let base=(o.own||pvp?range(.9,1.1)*330:o.boss?240:165)*(fleet[o.type].mm/120)*AMMO[s.am].k*.74**(s.pen||0)")
sub("hurt(b,Math.round(dmg),o,msg+['',', bok',', tył'][q.side])}","modShell(o,b,s,h,dmg);hurt(b,Math.round(dmg),o,msg+['',', bok',', tył'][q.side])}")
# --- koniec zasłon dymnych
sub("if(q.own)red=.65;if(q.type===1&&q.hp&&!q.usedSmoke)smokeScreen(q);if(!q.hp)kill(q)","if(q.own)red=.65;q.smk=age+2.5;if(!q.hp)kill(q)")
sub("if(!dmg)return;b.hp=max(0,b.hp-dmg);if(b.type===1&&b.hp&&!b.usedSmoke)smokeScreen(b);","if(!dmg)return;b.hp=max(0,b.hp-dmg);")
i=s.index("function smokeScreen(o){");j=s.index("function obscured(a,b){",i);s=s[:i]+s[j:]
sub("function obscured(a,b){\n","function obscured(a,b){if(!clouds.length)return false\n")
sub("(aps?'APS ładuje się: '+aps.toFixed(1)+' s':'APS gotowy'):me.type===1?(me.usedSmoke?'Dym zużyty':'Dym włączy się po trafieniu'):","(aps?'APS ładuje się: '+aps.toFixed(1)+' s':'APS gotowy'):")
sub("o.usedSmoke=false;pose(o)","modReset(o);pose(o)")
sub("me.hp=1000;me.usedSmoke=false;","me.hp=1000;modReset(me);")
# --- jazda w stylu BF6 + moduły
i=s.index("function drivetrain(k,turn,desired,dt){");j=s.index("// ===== BALISTYKA",i)
s=s[:i]+'''function drivetrain(k,turn,desired,dt){
let [t,hp,vf,vr]=ph(me),ds=pvp?1:DEV.spd,Q=mob(me);boostStep(dt,(k.ShiftLeft||k.ShiftRight)&&desired);let bo=me.bst||0
hp*=ds*ds;vf*=ds*(1+.32*bo);vr*=ds*(1+.2*bo);let m=t*1000,P=hp*735.5*1.5*(1+1.2*bo)*(.3+.7*Q.a),vF=vf/3.6*Q.v,vR=vr/3.6*Q.v,grip=(level===2?.46:.74)*ds,steps=Math.ceil(dt*90),pt=clamp(hp/ds/ds/t/24,.74,1.12)
if(Q.dead){desired=0;turn=0}else if(Q.pull&&Q.v<.2&&(desired||turn)){turn=clamp(turn*.35+Q.pull*(desired<0?-1:1),-1,1)}else if(Q.pull&&abs(speed)>1)turn+=Q.pull*.22
desired=desired>0?min(desired,vF):max(desired,-vR)
for(let j=0;j<steps;j++){let h=dt/steps,av=abs(speed),sl=me.body.rotation.x-(me.kick?.p||0),brake=k.Space||speed*desired<0,a=0
if(brake)a=-Math.sign(speed)*min(8.4*grip/.74,av/h)
else if(desired&&av<abs(desired)-.02){let s=Math.sign(desired);a=s*min(9.81*grip*(.56+.30*bo),P/(m*max(av,1.9)))*(1-.28*abs(turn));a-=s*(.26+.0010*av*av*60/t)}
else if(av>abs(desired))a=-Math.sign(speed)*min(desired?1.5:2.1,av/h)
if(av>.15||(desired&&!brake))a-=9.81*sin(sl)*(brake?.4:.8)
speed+=a*h;if(!desired&&!brake&&abs(speed)<.14)speed=0;speed=clamp(speed,-vr/3.6-1,vf/3.6+2.5)
let rate=turn*(speed<-.25?-1:1)*max(.42,1.12-abs(speed)*.026)*pt*(k.Space?(av>3?1.25:.5):1)*Q.t;me.turnRate+=(rate-me.turnRate)*(1-Math.exp(-h*(turn?5.2*pt+1:8)))
me.a+=h*me.turnRate;me.lateral+=(speed*me.turnRate*(k.Space?1.6:1)-me.lateral*grip*(k.Space?5:11))*h
move(me,speed,h,me.lateral);if(me.block>.02){let v0=abs(speed);speed*=1-min(1,me.block*1.05);if(v0-abs(speed)>3.5){shake=max(shake,.16);boomAt(me.body.position,.16)}me.lateral*=.5;if(me.block>.7)cruise=0}}}
'''+s[j:]
sub("me.u+=clamp(diff(target-me.u),-dt*1.12,dt*1.12);","me.u+=clamp(diff(target-me.u),-dt*1.12*ringK(me),dt*1.12*ringK(me));")
sub("o.u+=clamp(diff(a-o.u),-dt*.66,dt*.66)","o.u+=clamp(diff(a-o.u),-dt*.66*ringK(o),dt*.66*ringK(o))")
sub("min(7,ph(o)[2]/3.6*.4));if(!move","min(7,ph(o)[2]/3.6*.4)*mob(o).v);if(!move")
sub("o.a+=clamp(diff(a+steer-o.a),-dt*.65,dt*.65)","o.a+=clamp(diff(a+steer-o.a),-dt*.65*mob(o).t,dt*.65*mob(o).t)")
sub("-dt*1.12*D.v,dt*1.12*D.v);if(e){let c=center(e)","-dt*1.12*D.v*ringK(o),dt*1.12*D.v*ringK(o));if(e){let c=center(e)")
sub("if(want!==null){let r=max(.35,.86-abs(o.sp||0)*.021)*","{let q=mob(o);v*=q.v;a.mk=q.t}\nif(want!==null){let r=a.mk*max(.35,.86-abs(o.sp||0)*.021)*")
sub("for(let o of [me,...bots])if(o.hp)suspend(o,dt)","for(let o of [me,...bots]){kickStep(o,dt);if(o.hp){modStep(o);suspend(o,dt);trackHide(o);dmgSmoke(o,dt);barrelSmoke(o,dt)}}\nmgMe(dt);for(let o of bots)if(o.hp){if(o.net)mgFire(o,dt,o.mgR>0&&!o.wait);else if(!(DEV.freeze&&!pvp))mgBot(o,dt)}dsStep(dt)")
# --- sieć: moduły, zniszczenia, ogień z karabinu
sub("if(m.t==='ram'){let b=this.players.get(m.to),n=performance.now()","if(m.t==='dm'){if(Array.isArray(m.p)&&m.p.every(Number.isFinite)&&m.r<4&&m.k<400){this.cast(m);this.apply(m)}return}\nif(m.t==='mod'){let b=this.players.get(m.to);if(!b||!(b.hp>0)||b!==p&&!this.canHit(p,b)||!Array.isArray(m.m))return;let q={t:'mod',id:m.to,by:p.id,m:m.m.slice(0,6).map(([i,d])=>[i|0,clamp(+d||0,0,200)]).filter(([i])=>i>=0&&i<6)};this.cast(q);this.apply(q);return}\nif(m.t==='ram'){let b=this.players.get(m.to),n=performance.now()")
sub("if(m.t==='ram'){let a=this.unit(m.a)","if(m.t==='dm'){wreckEv(m);return}\nif(m.t==='dlog'){for(let e of m.l)wreckEv(e,true);dsFlush();farSoon();return}\nif(m.t==='mod'){let b=this.unit(m.id);if(b){b.lastBy=this.unit(m.by);for(let [i,d] of m.m)modHit(b,i,d)}return}\nif(m.t==='ram'){let a=this.unit(m.a)")
sub("if(ride)p.hp=1000;else this.late(p)}return}","if(ride)p.hp=1000;else{for(let i=0;i<DLOG.length;i+=60)this.conns.get(id).send({t:'dlog',l:DLOG.slice(i,i+60)});this.late(p)}}return}")
sub("[me.x,me.z,me.a,me.u,me.p,speed]).map","[me.x,me.z,me.a,me.u,me.p,speed,me.mgA||0]).map")
sub("[b.x,b.z,b.a,b.u,b.p,b.velocity||0].map","[b.x,b.z,b.a,b.u,b.p,b.velocity||0,b.mgA||0].map")
sub("[o.x,o.z,o.a,o.u,o.p]=s;pose(o)}","o.mgR=B.at(-1).s[6]||0;[o.x,o.z,o.a,o.u,o.p]=s;pose(o)}")
# --- sterowanie: Shift dopalacz, prawy przycisk celownik, środkowy lub Q karabin, E namierzanie
sub("case 'ShiftLeft':case 'ShiftRight':if(me.hp>0&&!me.wait)scope=!scope;break","case 'KeyE':lockOn();break")
sub("if(e.button==1)drag=true","if(e.button==1){mgOn=true;e.preventDefault()}")
sub("if(e.button==2){if(lock){dropLock();tell('Cel puszczony');return}\nif(!me.hp||me.wait)return\n","if(e.button==2&&me.hp>0&&!me.wait)scope=!scope}\nfunction lockOn(){if(lock){dropLock();tell('Cel puszczony');return}\nif(!me.hp||me.wait)return\n")
sub("tell('Cel namierzony')}else tell('Brak celu')}}","tell('Cel namierzony')}else tell('Brak celu')}")
sub("if(e.button==1)drag=false}","if(e.button==1)mgOn=false}")
sub("fire=drag=false}","fire=mgOn=false}")
sub("label('Cel namierzony. Porusz myszą albo kliknij prawym","label('Cel namierzony. Porusz myszą albo wciśnij E")
sub("camera.fov=scope?clamp(zoom*.94,6,25):58;","camera.fov=scope?clamp(zoom*.94,6,25):58+7*(me.bst||0);")
sub("rect(22,H-145,233,31,bg);","warHud();rect(22,H-145,233,31,bg);")
