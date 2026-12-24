# ===== MASA I ZAWIESZENIE =====
_a=s.index("function pose(o){\nlet f=dir(o.a)");_b=s.index("function road(z){",_a);s=s[:_a]+s[_b:]
sub("// ===== APS: trzy ładunki",rd('tools/mass.js')+"// ===== APS: trzy ładunki")
# koła rysowane tam, gdzie naprawdę jest ziemia
sub("let contact=z=>{if(o.flat)return 0;","let contact=(z,i)=>{if(o.flat)return 0;if(dt&&o.dyn)return clamp(o.dyn.raw[side*7+i]-o.body.position.y+z*o.body.rotation.x-s*offset*o.body.rotation.z,-.17,.27)\n")
sub("key=side*7+i,goal=contact(z)","key=side*7+i,goal=contact(z,i)")
# napęd: bez docisku nie ma przyczepności
sub("sl=me.body.rotation.x-(me.kick?.p||0),brake=","sl=me.dyn?Math.atan(me.dyn.gs):0,LD=me.dyn?clamp(me.dyn.ld,0,1):1,brake=")
sub("speed+=a*h;if(!desired&&!brake","a*=LD;speed+=a*h;if(!desired&&!brake")
sub("(rate-me.turnRate)*(1-Math.exp(-h*(turn?5.2*pt+1:8)))","(rate-me.turnRate)*(1-Math.exp(-h*LD*(turn?5.2*pt+1:8)))")
sub("me.lateral+=(speed*me.turnRate*(k.Space?1.6:1)-me.lateral*grip*(k.Space?5:11))*h","me.lateral+=(speed*me.turnRate*(k.Space?1.6:1)-me.lateral*grip*(k.Space?5:11))*h*LD")
sub("if(o.hp)pose(o)\nelse if(!o.wait)wreck(o,dt)","if(o.hp){if(o===me)dynStep(o,dt);pose(o)}\nelse if(!o.wait){wreckFall(o,dt);wreck(o,dt)}")
sub("if(o.hp){modStep(o);suspend(o,dt);","if(o.hp){modStep(o);if(o!==me){dynStep(o,dt);pose(o)}suspend(o,dt);")
sub("if(!o.hp)continue;let q=o.tp??=V(o.x,0,o.z);","if(!o.hp)continue;let q=o.tp??=V(o.x,0,o.z);if(o.dyn?.air>.06){q.set(o.x,0,o.z);continue}")
sub("n.rotation.copy(o.body.rotation);n.scale.set(o.fit.shoe,1,st)","o.dyn?n.rotation.set(Math.atan(o.dyn.gs),o.a,Math.atan(o.dyn.gr)):n.rotation.copy(o.body.rotation);n.scale.set(o.fit.shoe,1,st)")
sub("let p=center(me);if(!scope)p.y+=2.4","let p=center(me);if(me.dyn&&me.hp)p.y+=(me.dyn.cy-me.dyn.y)*(scope?.5:1);if(!scope)p.y+=2.4")
sub("function revive(o){","function revive(o){o.dyn=null;")
# auta
_a=s.index("let f=dir(c.a),r=V(cos(c.a),0,-sin(c.a)),H=(a,b)=>rideY(c.x+f.x*a+r.x*b");_b=s.index("c.spin-=c.u*dt/s.rf;",_a);s=s[:_a]+"carDyn(c,dt)\n"+s[_b:]
sub("off=su.filter(v=>v<(level===2?.45:1)).length","off=c.air?0:su.filter(v=>v<(level===2?.45:1)).length;if(c.gf)for(let i=0;i<4;i++)su[i]*=c.gf[i]")
sub("let slope=(height(c.x+f.x*1.5,c.z+f.z*1.5)-height(c.x-f.x*1.5,c.z-f.z*1.5))/3","let slope=c.air?0:(height(c.x+f.x*1.5,c.z+f.z*1.5)-height(c.x-f.x*1.5,c.z-f.z*1.5))/3")
sub("mu=s.mu*(sf?level===2?.5:1:level===2?.40:.52)","mu=s.mu*(sf?level===2?.5:1:level===2?.40:.52)*(c.gl??1)")
sub("slope=(height(c.x-ty.x*-1.5,c.z-ty.z*-1.5)-height(c.x-ty.x*1.5,c.z-ty.z*1.5))/3","slope=c.air?0:(height(c.x-ty.x*-1.5,c.z-ty.z*-1.5)-height(c.x-ty.x*1.5,c.z-ty.z*1.5))/3")
sub("if(esc&&V2>4){let ref=","if(esc&&V2>4&&!c.air){let ref=")
sub("if(df>.02&&V2>4&&u>0){let b=","if(df>.02&&V2>4&&u>0&&!c.air){let b=")
sub("if(esc&&av>3){let r=clamp(c.u*Math.tan","if(esc&&av>3&&!c.air){let r=clamp(c.u*Math.tan")
sub("if(ff<1){let q=1-Math.exp(-h*22*(1-ff))","if(ff<1&&!c.air){let q=1-Math.exp(-h*22*(1-ff))")
sub("else{let hx=c.x,hy=c.y+1.12,","else{let hx=c.x,hy=(c.cy??c.y)+1.12,")
