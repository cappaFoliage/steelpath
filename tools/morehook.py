# ===== KLAWISZE, GODZINA, APS, DYMY, DŹWIĘK, SZYBY, CHODNIKI, TEREN =====
sub("// ===== PANCERZ: grubości płyt",rd('tools/more.js')+rd('tools/keys.js')+rd('tools/hour.js')+rd('tools/terra.js')+"// ===== PANCERZ: grubości płyt")
# dźwięk: stare armaty znikają
_a=s.index("function gunBuffer(id){\nlet mm=fleet");_b=s.index("function readyClick(){",_a);s=s[:_a]+s[_b:]
sub("for(let o of [me,...bots])motor(o)\nmixEngines()}","for(let o of [me,...bots])motor(o)\nmixEngines();gunWarm()}")
sub("function shedTrack(o,i){","function shedTrack(o,i){trackSnap(o);")
sub("flashLamp.position.copy(p).addScaledVector(d,.8);flashLamp.intensity=420}","muzzleFire(o,p,d,big);flashLamp.position.copy(p).addScaledVector(d,1.6);flashLamp.intensity=1500*big}")
# pociski przez ściany
_a=s.index("let wl=!b&&(h.obj||h.bl);if(wl&&s.am===0");_b=s.index("\n",_a);s=s[:_a]+"let wl=!b&&(h.obj||h.bl);if(wl)wallPass(s,h,d,o)"+s[_b:]
sub("range(.75,1.25)*.8**pen","range(.75,1.25)*WPK**pen")
# APS
_a=s.index("if(b===me&&!o.own&&aps<=0&&me.type===0&&me.hp){aps=14;");_b=s.index("\n",_a);s=s[:_a]+"if(apsStop(s,h,d))return"+s[_b:]
sub("aps=max(0,aps-dt);","apsStep(dt);smokeStep(dt);hourStep();")
_a=s.index("rect(22,H-145,233,31,bg);label(me.type===0?(aps?");_b=s.index("rect(22,H-109,233,85,bg)",_a);s=s[:_a]+"if(apsHas(me))apsHud();else{rect(22,H-145,233,31,bg);label('Działo '+fleet[me.type].mm+' mm',37,H-124,14,dim,'left')}skillHud();"+s[_b:]
sub("localLights=[];if(ride)rideClean();","localLights=[];smW=[];apsOn=true;if(ride)rideClean();")
sub("if(DEV.aps)aps=0","")
sub("tell('Czołg naprawiony')","me.fxT=0;tell('Czołg naprawiony')")
sub("tg('APS zawsze gotowy','aps','Działa tylko w M1A2 Abrams.'),","tg('APS zawsze gotowy','aps','Działa tylko w M1A2 Abrams.'),go('Dymy i naprawa bez czekania',()=>{me.smT=me.fxT=0;tell('Gotowe')}),")
sub("modReset(o);pose(o);mount(o,o.type)","modReset(o);o.apsN=apsHas(o)&&o===me?APSN:0;o.apsT=0;o.smT=o.fxT=0;pose(o);mount(o,o.type)")
sub("if(m.t==='era'){let b=this.players.get(m.to);","""if(m.t==='smk'||m.t==='fix'){if(!(p.hp>0)||(p[m.t]||0)>performance.now())return;p[m.t]=performance.now()+(m.t==='smk'?SMR:FXR)*950;let q={t:m.t,id:p.id};this.cast(q);this.apply(q);return}
if(m.t==='apsn'){let q={t:'apsn',id:p.id,n:clamp(m.n|0,0,APSN)};this.cast(q,id);if(p.id!==1)this.apply(q);return}
if(m.t==='aps'){let b=this.players.get(m.to);if(!b||!this.canHit(p,b)||!apsHas({type:b.type})||!Array.isArray(m.p)||m.p.length!==3||!m.p.every(Number.isFinite))return;let q={t:'aps',to:m.to,p:m.p};this.cast(q);this.apply(q);return}
if(m.t==='era'){let b=this.players.get(m.to);""")
sub("if(m.t==='era'){let b=this.unit(m.to);","""if(m.t==='smk'||m.t==='fix'){let b=this.unit(m.id);if(b&&b.hp>0)m.t==='smk'?smokeFire(b):fixDo(b);return}
if(m.t==='apsn'){let b=this.unit(m.id);if(b&&b!==me)b.apsN=m.n;return}
if(m.t==='aps'){let b=this.unit(m.to);if(b)apsUse(b,V(...m.p));return}
if(m.t==='era'){let b=this.unit(m.to);""")
sub("rod(P,[X,y-.03+r*.1,Z]","SMP[type]={x,y,z};rod(P,[X,y-.03+r*.1,Z]")
# klawisze
sub("if(e.repeat)return\nswitch(e.code){","if(e.repeat)return\nif(skillKey(e))return\nswitch(e.code){")
sub("$('controls').onclick=()=>openSettings('keyp')","$('controls').onclick=()=>openSettings('bindp');$('kbreset').onclick=()=>{KB={tank:{},car:{},mus:{},gen:{},dev:{}};kbWait=null;kbSave();kbUi()}")
sub("$(b.dataset.t).hidden=!on}","$(b.dataset.t).hidden=!on}kbWait=null;if(id==='bindp'){kbUi();$('bindp').scrollTop=0}$('bindp').parentElement.classList.toggle('wide',id==='bindp');")
sub('<button data-t="keyp">Sterowanie</button>','<button data-t="keyp">Mysz</button><button data-t="bindp">Klawisze</button>')
_a=s.index('<div class="keys"><div><kbd>W</kbd>');_b=s.index('<div class="row"><button class="pri" id="setback">',_a)
s=s[:_a]+'</div>\n<div class="set" id="bindp" hidden><p class="note">Kliknij klawisz, a potem naciśnij nowy. Esc anuluje.</p><div id="kblist"></div><button id="kbreset">Przywróć domyślne</button><p class="note">Stałe: Esc menu, F11 pełny ekran, rolka zbliżenie. W grze przytrzymaj F1, żeby zobaczyć wszystkie klawisze.</p></div>\n'+s[_b:]
sub('<div id="dev" hidden></div>','<div id="dev" hidden></div>\n<div id="hourd" hidden><canvas></canvas><span></span></div>')
sub("#keyp h4{","#hourd{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:40;text-align:center;pointer-events:none}#hourd[hidden]{display:none}#hourd canvas{position:static;width:300px!important;height:300px!important;max-width:none;display:block;margin:auto;transform:none}#hourd span{display:inline-block;margin-top:8px;padding:6px 12px;background:#0c1012db;color:var(--t2);font-size:15px}#bindp .note{margin:8px 0}.wide{width:min(760px,94vw)!important;max-width:none!important}#bindp h4{margin:16px 0 8px;font:500 16px/1.2 var(--f);color:var(--t2)}.binds{display:grid;grid-template-columns:1fr auto 1fr auto;gap:6px 14px;align-items:center;font-size:15px}.binds span{color:var(--t2)}.binds button{min-width:104px;padding:5px 10px;font-size:14px}.binds .wait{border-color:var(--gold,#d9ae49);color:var(--gold,#d9ae49)}.binds .none{color:#e8705a}#kbreset{margin-top:14px}@media(max-width:760px){.binds{grid-template-columns:1fr auto}}\n#keyp h4{")
# godzina
sub("function devKey(e){\n","function devKey(e){\nif(hourKey(e))return true\n")
sub("onmousemove=e=>{if(!live())return\n","onmousemove=e=>{if(!live())return\nif(HCL.open){hourMouse(e);return}\n")
sub("if(ride)return\nif(e.button==0)fire=true","if(ride)return\nif(HCL.open){hourDone(e.button===0);return}\nif(e.button==0)fire=true")
sub("['Świat',()=>[","['Świat',()=>[{n:'Godzina',h:'Kółko z porą dnia. Przejście między dniem, wieczorem i nocą wczytuje mapę od nowa.',val:()=>hourTxt(HCL.h??[12,19,23][period]),fn:hourOpen},")
sub("fn:()=>devPeriod(i)})","fn:()=>{HCL.h=null;devPeriod(i)}})")
sub("L.fog[2],[1,.6,1][period])}","L.fog[2],[1,.6,1][period]);hourKeep()}")
# teren
sub("if(l===6)lakeCarve(E);","if(l===6)parkCarve(E);roadFlat(E);roadFlat(E);if(l===6)lakeCarve(E);")
# szyby: głębia pokoju, firanki i odbicie nieba
sub("fp:`${G_HK}uniform sampler2DArray wA,wN,gA,gN;uniform sampler2D dT;uniform vec3 mean[12];","fp:`${G_HK}${G_SKYUV}\nuniform sampler2D sky;uniform vec3 sunDir,sunCol;uniform sampler2DArray wA,wN,gA,gN;uniform sampler2D dT;uniform vec3 mean[12];")
sub("mean:{value:mean},nt:U.night},","mean:{value:mean},nt:U.night,sky:U.sky,sunDir:U.sunDir,sunCol:U.sunCol},")
sub("bR=mix(.75,.07,pane);nh=mix(nh,vec3(.5),pane);if(on)lit=vec3(1.,.55,.2)*pane*2.3*(.7+.6*g1);}","""bR=mix(.75,.16,pane);nh=mix(nh,vec3(.5),pane);
vec3 gn=normalize(vWN),vd=normalize(wP-cameraPosition);if(dot(gn,vd)>0.)gn=-gn;vec3 gt=normalize(cross(vec3(0.,1.,0.),gn)+1e-5);vec3 rd=vec3(dot(vd,gt),vd.y,max(-dot(vd,gn),.02));vec2 g0=vec2(fract(bU.x),1.-fract(bU.y));vec2 gi=floor(vec2(dot(wP,gt),wP.y)/1.9);float gh=fract(sin(dot(gi,vec2(12.9898,78.233)))*43758.5453),gk=fract(gh*57.31);
vec3 tt=vec3(abs((rd.x>0.?1.5:-.5)-g0.x)/max(abs(rd.x),1e-3),abs((rd.y>0.?1.35:-.7)-g0.y)/max(abs(rd.y),1e-3),2.3/rd.z);float tm=min(tt.x,min(tt.y,tt.z));vec3 rp=vec3(g0,0.)+rd*tm;
vec3 rw=mix(vec3(.30,.27,.22),vec3(.22,.26,.27),gh)*(.75+.5*gk),rc=tm==tt.y?(rd.y>0.?vec3(.42):vec3(.12,.075,.045)):tm==tt.x?rw*.7:rw;if(tm==tt.z){vec2 fu=abs(rp.xy-vec2(.2+.6*gk,.25+.2*gh))-vec2(.24,.2);if(max(fu.x,fu.y)<0.)rc*=.45;}rc*=exp(-rp.z*.75);
float cw=gh>.72?.52:.10+.22*gk,cx=min(g0.x,1.-g0.x),cf=.72+.28*sin(g0.x*62.+gh*9.);bool cu=cx<cw;if(cu)rc=mix(vec3(.62,.60,.55),vec3(.55,.46,.34),step(.8,gk))*cf*.55;
vec3 day=nt>1.5?vec3(.004,.005,.008):sunCol*.030;c=mix(c,vec3(.012),pane);lit=on?vec3(1.,.52,.19)*(cu?rc*1.5:rc*3.2+.05)*pane*1.9:rc*day*pane;
vec3 gw=gn+(vec3(texture2D(dT,wP.xy*.31+gh).g,texture2D(dT,wP.zy*.27+gk).g,texture2D(dT,wP.xz*.3).g)-.5)*.035;vec3 rr=reflect(vd,normalize(gw));float ff=.10+.80*pow(1.-clamp(-dot(vd,gn),0.,1.),4.);vec3 sk=min(texture2D(sky,skyUv(vec3(rr.x,max(rr.y,.015),rr.z))).rgb,vec3(6.));sk=mix(sk*vec3(.10,.11,.09),sk,smoothstep(-.01,.16,rr.y));lit+=sk*ff*pane+sunCol*pow(max(dot(rr,sunDir),0.),1400.)*3.*pane;}""")
# chodniki: fazowane kostki, piasek i mech w spoinach, zabrudzenia
sub("varying vec3 wP;float rRo;\nfloat sg(","varying vec3 wP;float rRo;vec2 pvN=vec2(0.);\nfloat sg(")
sub("c*=1.-.45*j;if(vR.w>2.5){","c*=1.-.45*j;if(vR.w>1.5&&vR.w<2.5){vec2 bf=fract(b)-.5;pvN=sign(bf)*vec2(smoothstep(.36,.47,abs(bf.x)),smoothstep(.32,.46,abs(bf.y)))*.42*f1;}if(vR.w>2.5){")
sub("c=hc*(.86+.24*h21(floor((hp-hg)*4.+.5))*f1+.16*(n2-.5))*(1.-.55*hj);}","c=hc*(.80+.36*h21(floor((hp-hg)*4.+.5))*f1+.16*(n2-.5))*(1.-.55*hj);j=hj;pvN=normalize(hg+1e-4)*smoothstep(.13,.02,he)*.5*f1;}\nfloat gr=texture2D(dT,u*3.1).a-.5;c*=1.+gr*.55*f1;float so=smoothstep(.50,.66,n4*.55+n2*.5);c=mix(c,vec3(.055,.075,.022)*(.7+.8*n2),j*so*.75);c*=1.-.26*smoothstep(.54,.68,texture2D(dT,u*.083+.6).g);c=mix(c,vec3(.17,.145,.105),.30*smoothstep(.52,.70,n1*.6+n2*.42));")
sub("rough:'roughnessFactor=rRo;',nrm:'{float e=texture2D(dT,wP.xz*1.3).a","rough:'roughnessFactor=rRo;',nrm:'{normal=normalize(normal+(viewMatrix*vec4(pvN.x,0.,pvN.y,0.)).xyz);float e=texture2D(dT,wP.xz*1.3).a")
sub("else c=vec3(.34,.335,.32)*(.75+.5*n2);}","else{float cj=min(fract((u.x+u.y)*.71),fract((u.x-u.y)*.71));c=vec3(.31,.305,.29)*(.66+.42*n2+.30*n4)*(1.+(texture2D(dT,u*2.7).a-.5)*.5);c*=1.-.45*(1.-smoothstep(.0,.03,cj))*(1.-smoothstep(12.,45.,dc));c*=1.-.3*smoothstep(.55,.68,n1);}}")
sub(".some(v=>abs(v-x)<3.2)?4:3:2",".some(v=>abs(v-x)<3.2)?4:3:GEO?.pl?3:2")
# szkło sypie się z rozbitego okna
sub("if(!silent)crumble(V(o.x,o.y,o.z),o)}","if(!silent){crumble(V(o.x,o.y,o.z),o);if(o.win>.15)glassBurst(V(o.x,o.y,o.z),o.win)}}")
sub("// ===== DYMY Z WYRZUTNI NA WIEŻY","let glT=0;function glassBurst(p,a){if(dist(p,me)>150)return;for(let i=0;i<min(26,10+a*8);i++)emit(2,p.clone().add(rv(.7,.7)),rv(4,3).add(V(0,1,0)),{s0:R(.012,.03),l:R(.04,.12),life:R(.5,1.2),c:0x9fb9c0,g:11,dr:.4});if(audio&&performance.now()>glT){glT=performance.now()+140;let C=Array.from({length:22},(_,i)=>[i*.028*(1+Math.random()),2400+Math.random()*5200,.5*Math.exp(-i*.09)]);playAt(buffer('glass',1,t=>{let s=(Math.random()-.5)*Math.exp(-t*45)*.9;for(let [t0,f,a] of C)if(t>t0&&t<t0+.18)s+=sin(2*PI*f*(t-t0))*a*Math.exp(-(t-t0)*34);return s*.5}),p,.5,.12)}}\n// ===== DYMY Z WYRZUTNI NA WIEŻY")
