# ===== BUDYNKI, PRZYCZEPNOŚĆ, TRYB JAZDY, F1 =====
sub("// ===== APS: trzy ładunki",rd('tools/arcade.js').split('// ===== ŚCIĄGAWKA')[0]+"// ===== APS: trzy ładunki")
sub("// ===== GODZINA: kółko",'// ===== ŚCIĄGAWKA'+rd('tools/arcade.js').split('// ===== ŚCIĄGAWKA')[1]+"// ===== GODZINA: kółko")
sub("let m=mtv(T,b);if(!m)continue;if(b.b&&wallRam(o,v,b,m))continue;","let m=mtv(T,b);if(!m||crushIn(o,b,m,hypot(wx,wz)))continue;if(b.b&&wallRam(o,v,b,m))continue;")
sub("if(!any)break}\nx=clamp(x,-L.lx,L.lx)","if(!any)break}\n// wypchnięcie rozłożone w czasie, nigdy skokiem\n{let px=x-o.x-wx,pz=z-o.z-wz,l=hypot(px,pz),mx=hypot(wx,wz)+max(.01,4*dt);if(l>mx){x=o.x+wx+px*mx/l;z=o.z+wz+pz*mx/l}}\nx=clamp(x,-L.lx,L.lx)")
# czołg: mocny hamulec i trzymanie w skręcie
sub("a=-Math.sign(speed)*min(8.4*grip/.74,av/h)","a=-Math.sign(speed)*min(14.5*grip/.74,av/h)")
sub("(speed*me.turnRate*(k.Space?1.6:1)-me.lateral*grip*(k.Space?5:11))","(speed*me.turnRate*(k.Space?1.1:.7)-me.lateral*grip*(k.Space?11:17))")
sub("*max(.42,1.12-abs(speed)*.026)*pt*","*max(.62,1.22-abs(speed)*.022)*pt*")
sub("Math.exp(-h*LD*(turn?5.2*pt+1:8))","Math.exp(-h*LD*(turn?8*pt+1:12))")
# auto
sub("mk=df*.24,","mk=df*.42,")
sub("if(V2<.6&&!gas){let q2=","carGrip(c,k,df,brk,h);if(V2<.6&&!gas){let q2=")
# tryb jazdy
sub("const saveRide=","if(RT_.cpv!==1){RT_.cpv=1;RT_.cops=false}\nconst saveRide=")
sub('<label class="chk"><input type="checkbox" id="rcops"> Policja na drogach</label>','<div class="fld"><span class="lab">Tryb</span><div id="rcops" class="seg"><button value="0">Bez policji</button><button value="1">Z policją</button></div></div>')
sub("$('rcops').checked=RT_.cops;","for(let b of $('rcops').children)b.classList.toggle('active',+b.value===+!!RT_.cops);")
sub("$('rcops').onchange=e=>{RT_.cops=e.target.checked;saveRide()}","$('rcops').onclick=e=>{if(!e.target.matches('button'))return;RT_.cops=e.target.value==='1';saveRide();rideUi()}")
sub('<label class="chk" id="ccopsl"><input type="checkbox" id="ccops" checked>','<label class="chk" id="ccopsl"><input type="checkbox" id="ccops">')
sub("function chaseOn(){if(RP.on||!RT_.cops&&!pvp)return;","function chaseOn(){if(RP.on)return;if(!RT_.cops&&!pvp){rideTell('Jazda bez policji. Tryb zmienisz w menu.');return}")
# podpowiedź na starcie czyta aktualne klawisze
_a=s.index("label('Shift: nitro   Spacja: ręczny");_b=s.index("H: policja   R: na drogę   M: mapa   O: muzyka'",_a)+len("H: policja   R: na drogę   M: mapa   O: muzyka'");s=s[:_a]+"label(RAW+carHint()"+s[_b:]
sub('<div id="hourd" hidden>','<div id="keysh" hidden></div>\n<div id="hourd" hidden>')
sub("#hourd{position:fixed;","#keysh{position:fixed;inset:0;z-index:45;background:rgba(12,14,13,.88);padding:5vh 4vw;columns:4 250px;column-gap:40px;font-size:15px;pointer-events:none}#keysh[hidden]{display:none}#keysh section{margin-bottom:22px}#keysh h4{margin:0 0 8px;font:600 19px/1.2 var(--f);color:var(--t1,#ecebe4);break-after:avoid}#keysh div{display:flex;justify-content:space-between;gap:14px;padding:3px 0;color:var(--t2);break-inside:avoid}#keysh kbd{color:var(--t1,#ecebe4);white-space:nowrap}#keysh .none{color:#e8705a}\n#hourd{position:fixed;")
# cała mapa pod M także w czołgu
sub("m=big?min(W*.84,H*.81):min(246,H*.325)","m=big?min(W*.92,H*.92):min(246,H*.325)")
sub("(level>4?big?760:330:","(level>4?big?RW:330:")
sub("X=big?q.c[0]:me.x,Z=big?q.c[1]:me.z;","X=big?0:me.x,Z=big?0:me.z;")
sub("m=big?min(W*.84,H*.84):216","m=big?min(W*.92,H*.92):216")
