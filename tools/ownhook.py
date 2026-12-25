# ===== WŁASNE MODELE AUT =====
sub("async function boot(){",rd('tools/ownw1.js')+"async function boot(){")
sub("function carMake(type,color=0){if(MOD[CARS[type].md||CARS[type].id])","function carMake(type,color=0){if(modOf(CARS[type].md||CARS[type].id))")
sub("let s=CARS[type],D=MOD[s.md||s.id],o=group(scene)","let s=CARS[type],D=modOf(s.md||s.id),o=group(scene)")
sub("function modPaint(m,color,cop){","function modPaint(m,color,cop){if(m.own)return m.own(color);")
sub("else if(D&&id==='w1'){","else if(D&&id==='w1'&&!D.own){")
sub("let s=c.s,k=s.cab,G0=c.g.body,","if(D)CK.ownInt=1;else{let s=c.s,k=s.cab,G0=c.g.body,")
sub("CK.hull.receiveShadow=true}","CK.hull.receiveShadow=true}}")
sub("sens:100,inv:0,traf:35}","sens:100,inv:0,traf:35,own:0}")
sub('<div class="fld"><span class="lab">Tryb</span><div id="rcops"','<label class="chk"><input type="checkbox" id="ownr"><span>Własny model McLarena W1 zamiast modelu z paczki</span></label><div class="fld"><span class="lab">Tryb</span><div id="rcops"')
sub("$('dynr').onchange=","$('ownr').checked=SET.own===1;$('ownr').onchange=e=>{SET.own=e.target.checked?1:0;saveSet();if(RC)rideCar()}\n$('dynr').onchange=")
i=s.index("function ckCabin(");j=s.index("function ckWheel(",i);q=s[i:j]
for c in ("0x55534e","0x8b8983","0x7d7a73","0x9a978f"):
    if c not in q: sys.exit("kabina "+c)
    q=q.replace(c,"(K.dk||"+c+")")
for a,c in (("fl+.4,.62,1.3,.75,.05","fl+.4,K.dk?.52:.62,K.dk?1.0:1.3,K.dk?.62:.75,.05"),("fl+.875,e[2]+.33","fl+(K.dk?.80:.875),e[2]+(K.dk?.30:.33)")):
    if q.count(a)!=1: sys.exit("kabina "+a)
    q=q.replace(a,c)
for a,c in (("(k.z1-.35-zt)","((K.dk?.55:k.z1-.35)-zt)"),("e=k.z1-.5;","e=K.dk?.55:k.z1-.5;"),(".70+.06*(1-i/(N-1)),sd)","(K.dk?.40:.70+.06*(1-i/(N-1))),sd)"),("*i/(N-1),.70,sd)","*i/(N-1),K.dk?.41:.70,sd)"),("abs(j)/m*.70","abs(j)/m*(K.dk?.40:.70)"),("[.70,.8,.9,1].map(","(K.dk?[.41,.6,.8,1]:[.70,.8,.9,1]).map("),("[-.68,-.4,0,.4,.68].map(","(K.dk?[-.40,-.25,0,.25,.40]:[-.68,-.4,0,.4,.68]).map(")):
    if q.count(a)!=1: sys.exit("kabina "+a)
    q=q.replace(a,c)
s=s[:i]+q+s[j:]
# hełm kierowcy W1 wystawał przez dach: tułów i głowa niżej o 7,5 cm, dłonie i nogi zostają
sub("if(!D||!c.mod||!D.H.info[id]||c.drv)return;","if(!D||!c.mod||!D.H.info[id]||c.drv)return;if(!D.low){D.low=1;for(let k in D.G)if(k.startsWith('w1_')&&!k.endsWith('gloves')){let p=D.G[k].attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i),z=p.getZ(i),t=clamp((y-.55)/.33,0,1)*clamp((z+.42)/.14,0,1);p.setY(i,y-.075*t*t*(3-2*t))}p.needsUpdate=true}}")
sub("b.c(0xc9ced2,0,0,.0115,.0135,.003,'z',.2,.8);b.c(0x0a4ea8,0,0,.0125,.0095,.003,'z',.3);","b.c(w1?0x2a2c30:0xc9ced2,0,0,.0115,.0135,.003,'z',.2,.8);b.c(w1?0xd8601a:0x0a4ea8,0,0,.0125,.0095,.003,'z',.3);")
sub("if(c.mod)for(let n of ['int','flat','alc',","if(c.mod?.own)bitM().envMapIntensity=on?3.2:1;if(c.mod)for(let n of ['int','flat','alc',")
sub("function driverAdd(c){let D=MOD.driver,","function driverAdd(c){if(c.mod?.own&&!c.drv&&(!MOD.driver||ownOn()))return owDriver(c);let D=MOD.driver,")
sub("if(e&&(e.ev?e.hood===hood:!SND[c.s.id]))return e;","let ow=owSndOn(c);if(e&&(e.ow?ow:!ow&&(e.ev?e.hood===hood:!SND[c.s.id])))return e;")
sub("RA.eng.delete(c)}if(SND[c.s.id]){e=sndVoice(c,hood)","RA.eng.delete(c)}if(ow){e=owVoice();RA.eng.set(c,e);return e}if(SND[c.s.id]){e=sndVoice(c,hood)")
sub("r=clamp(c.rpm||1500,900,9300);if(e.ev){","r=clamp(c.rpm||1500,900,9300);if(e.ow){owMix(c,e,own,d,g,r);approach(e.p.pan,own?0:pan(c.x,c.z),.05);continue}if(e.ev){")
sub("D=c.dr;if(be>.17","D=c.dr||={p:0,m:1,t:0};if(be>.17")
# drugie F8 tuż po starcie nie kończy nagrania (mikrofon włącza się z opóźnieniem)
sub("Object.assign(UW,{on:true,S,A,t:0,","Object.assign(UW,{on:true,t0:performance.now(),S,A,t:0,")
sub("if(!e.repeat)UW.on?uwStop():uwStart()})","if(!e.repeat)UW.on?performance.now()-UW.t0>1500&&uwStop():uwStart()})")
