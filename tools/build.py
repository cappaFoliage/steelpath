import re,sys,io,hashlib,json,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V='2.26.1'
rd=lambda p:io.open(os.path.join(R,p),encoding='utf-8',newline='').read()
s=rd('before/index.html')
def sub(a,b,n=1):
    global s
    k=s.count(a)
    if k!=n: sys.exit(f'{k}x (want {n}): {a[:110]}')
    s=s.replace(a,b)
def art(n):
    import base64
    return 'data:image/jpeg;base64,'+base64.b64encode(open(os.path.join(R,'tools/art',n+'.jpg'),'rb').read()).decode()
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i)
    if s.count(a)!=1: sys.exit('cut '+a[:80])
    s=s[:i]+new+s[j:]
sub('<title>Żelazny Szlak • Kampania</title>','<title>Steel Path</title>')
cut('<style>\n','</style>','<style>\n'+rd('tools/style.css').replace('@TANKS@',art('tanks')).replace('@CARS@',art('cars')))
cut('<div id="load"><b>','\n<script>',rd('tools/page.html').rstrip())
sub("const VER='2.1.0'",f"const VER='{V}'")
sub("document.title=tr('Żelazny Szlak • Kampania');",'')
# --- słownik ---
i=s.index('const TXT=`')+len('const TXT=`');j=s.index('`',i);old=s[i:j].split('\n')
new=[l.rstrip('\r') for l in rd('tools/words.txt').split('\n') if l.strip()]
for l in new: assert l.count('|')==2,l
nk={l.split('|')[0] for l in new}
drop={l for l in rd('tools/drop.txt').split('\n') if l}
keep=[l for l in old if l.split('|')[0] not in nk|drop]
s=s[:i]+'\n'.join(keep+new)+s[j:]
# --- renderer i rozdzielczość ---
sub("renderer.setPixelRatio(1)\n","\n"+rd('tools/set.js'))
sub("function resize(){W=innerWidth;H=innerHeight;renderer.setSize(W,H);c.canvas.width=W;c.canvas.height=H;","let DPR=1\nfunction resize(){W=innerWidth;H=innerHeight;DPR=Math.min(devicePixelRatio||1,2);renderer.setPixelRatio(DPR);renderer.setSize(W,H);c.canvas.width=Math.round(W*DPR);c.canvas.height=Math.round(H*DPR);c.setTransform(DPR,0,0,DPR,0,0);")
sub("k=t.res*dyn*min(devicePixelRatio||1,t.res>1?1.5:1)*(t.res>1?1/1.25:1)","k=(SET.res?SET.res/H:t.res*min(devicePixelRatio||1,t.res>1?1.5:1)*(t.res>1?1/1.25:1))*dyn")
sub("RT={W,H,tier,dyn,w,h,","RT={W,H,tier,dyn,res:SET.res,dpr:devicePixelRatio,w,h,")
sub("RT.dyn!==dyn)buildRT()","RT.dyn!==dyn||RT.res!==SET.res||RT.dpr!==devicePixelRatio)buildRT()",2)
sub("ms>22&&dyn>.6","SET.dyn&&ms>22&&dyn>.6")
sub("fps=0,showFps=true,","fps=0,GPUN='',")
sub("if(showFps)label(","if(SET.fps)label(")
for a,b in [("{n:'NISKA'","{n:'Niska'"),("{n:'ŚREDNIA'","{n:'Średnia'"),("{n:'WYSOKA'","{n:'Wysoka'"),("{n:'FILMOWA'","{n:'Ultra'")]: sub(a,b)
sub("tell('GRAFIKA • '+QT().n)","tell('Jakość grafiki: '+QT().n)")
# --- dźwięk ---
sub("let audio,gain,master,","let audio,gain,master,out,")
sub("master.connect(audio.destination)","out=audio.createGain();out.gain.value=SET.vol/100;master.connect(out);out.connect(audio.destination)")
# --- mysz i klawisze ---
sub("function lockMouse(){try{c.canvas.requestPointerLock()?.catch(()=>{})}catch{}}\n","")
sub("try{c.canvas.requestPointerLock()?.catch(()=>tell('Przytrzymaj środkowy przycisk myszy, by celować'))}catch{}\n","clearInput();dropLock();lockMouse()\n")
sub("$('pback').onclick=()=>{$('pvpm').hidden=true;lockMouse()};$('pleave').onclick=()=>NET.leave()\n","")
sub("if(window.desk){$('quit').hidden=false;$('quit').onclick=()=>desk.quit()}\n","")
sub("$('go').onclick=play;$('reset').onclick=()=>{loadLevel(level);play()}","$('go').onclick=play")
cut("function pause(type='pause')","let last=0,show=0,spin=0",rd('tools/app.js')+'\n'+rd('tools/presence.js')+'\n'+rd('tools/dev.js')+'\n'+rd('tools/cars.js')+'\n'+rd('tools/rideworld.js')+'\n'+rd('tools/ride.js')+'\n'+rd('tools/koth.js')+'\n'+rd('tools/mod.js')+'\n'+rd('tools/phys.js')+'\n'+rd('tools/carsnd.js')+'\n'+rd('tools/nfs.js')+'\n'+rd('tools/cockpit.js')+'\n'+rd('tools/music.js')+'\n'+rd('tools/coop.js')+'\n'+'\n'+rd('tools/geomap.js')+'\n'+rd('tools/destr.js')+'\n'+rd('tools/war.js')+'\n'+rd('tools/start.js'))
sub("if(playing){drive(dt);if(playing)hud()\n","mouseStep(now);if(playing){drive(dt);if(playing)hud()\n")
sub("if(lock){\nif(!visible(me,lock)){lock=null;tell('UTRACONO CEL')}","if(lock&&(!(lock.hp>0)||!bots.includes(lock)||!(me.hp>0)||me.wait))dropLock()\nif(lock){\nif(!visible(me,lock)){dropLock();tell('Cel zniknął z widoku')}")
sub("if(b===me){me.back=5;scope=false;speed=0}","if(b===me){me.back=5;scope=false;speed=cruise=0;dropLock()}")
sub("yaw=m.a;pitch=-.05;speed=0;me.wait=false;","yaw=m.a;pitch=-.05;speed=cruise=0;dropLock();scope=false;me.wait=false;")
sub("function drop(b){","function drop(b){if(lock===b)dropLock();")
sub("pvp=false;$('pvpm').hidden=true;if(was){playing=false;hush();document.exitPointerLock?.();","pvp=false;if(was){sysHide();$('endbox').hidden=true;playing=false;hush();freeMouse();")
sub("this.over=true;playing=false;hush();document.exitPointerLock?.();","this.over=true;sysHide();playing=false;hush();freeMouse();")
sub("playing=true;this.feed=[];this.last=0;sound();lockMouse();return}","sysHide();playing=true;this.feed=[];this.last=0;clearInput();sound();lockMouse();return}")
# --- panel menu ---
cut("function panel(){","Array.from($('levels').children)","""function panel(){let intro=mode==='intro';$('enemyChoice').hidden=!intro||level>2;for(let k of ['hangar','cond','acts2','levels'])(k==='acts2'?document.querySelector('.acts2'):$(k)).hidden=!intro
$('menu').style.display='block';$('online').hidden=!intro
$('title').textContent=({lost:'Wóz utracony',win:level==4?'Kampania ukończona':'Sektor zdobyty'})[mode]||'Steel Path'
$('go').textContent=({lost:'Spróbuj ponownie',win:level==4?'Zagraj od początku':'Następna misja'})[mode]||'Rozpocznij'
$('brief').textContent=mode==='win'?'Wszystkie cele zniszczone. Pozostałe punkty wytrzymałości: '+me.hp+'.':missions[level][1]
""")
sub("b.textContent='0'+(i+1)+' '+n;","b.textContent=n;let q=document.createElement('span');q.textContent=missions[i][4].length+' wozów';b.append(q);")
cut("$('nation').textContent=String(","statusSample()\n","$('nation').textContent=spec.country;let P=ph({type:i})\n$('info').innerHTML=[['Działo',spec.mm+' mm'],['Przeładowanie',spec.reload.toFixed(1)+' s'],['Prędkość maks.',P[2]+' km/h'],['Masa',P[0]+' t'],['Moc',P[1]+' KM']].map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join('');")
sub("$('model').hidden=mode!=='intro'\n}","}")
sub("$('model').add(new Option(t.name+' · '+t.mm,t.id))","$('model').add(new Option(t.name,t.id))")
sub("$('rival').add(new Option(t.name+' · '+t.mm,t.id))","$('rival').add(new Option(t.name,t.id))")
sub("active?'JEDEN WÓZ':'PORÓWNAJ WOZY'","active?'Jeden wóz':'Porównaj wozy'")
sub("'Nagranie lokalne • aktywne do zamknięcia gry'","'Własny dźwięk działa do zamknięcia gry'")
i=s.index("$('gpu').textContent=soft?");j=s.index("if(soft)$('gpu').className='warn'",i)
s=s[:i]+"GPUN=GPU.replace(/^ANGLE \\([^,]*, ?/,'').replace(/ ?(Direct3D|\\(0x|OpenGL|vs_).*$/,'');$('gpu').textContent='Brak akceleracji sprzętowej. Gra działa na procesorze i będzie wolna.';$('gpu').hidden=!soft"+s[j+len("if(soft)$('gpu').className='warn'"):]
sub('V(2.94*cos(a),-.46,2.94*sin(a))','V(2.94*cos(a),-.95,2.94*sin(a))')
exec(rd('tools/light.py'))
# --- multiplayer ---
i=s.index("$('mpcode').innerHTML=this.host?");j=s.index("\n",i)
s=s[:i]+"""let row=(l,v,k='')=>`<div class="code"><div><small>${l}</small><b class="raw ${k}">${v}</b></div><button data-copy="${v}">Kopiuj</button></div>`;$('mpcode').innerHTML=this.host?(this.code?row('Kod pokoju',this.code):'')+(this.ips||[]).map(a=>row('Adres w sieci lokalnej',this.esc(a),'ip')).join(''):''"""+s[j:]
sub("pvp?'GRA TRWA':'START'","pvp?'Mecz trwa':'Rozpocznij'")
sub("s[0]===s[1]?'REMIS':(s[0]>s[1]?'WYGRYWAJĄ NIEBIESCY':'WYGRYWAJĄ CZERWONI')","s[0]===s[1]?'Remis':(s[0]>s[1]?'Wygrywają niebiescy':'Wygrywają czerwoni')")
sub("""'WYGRYWA <em class="raw">'+this.esc(r[0]?.nick||'').toUpperCase()+'</em>'""","""'Wygrywa <em class="raw">'+this.esc(r[0]?.nick||'')+'</em>'""")
sub("""innerHTML=`<h3>${w}</h3>${this.table()}<button id="toLobby">DO POKOJU</button>`""","""innerHTML=`<div class="box"><h3>${w}</h3>${this.table()}<button class="pri" id="toLobby">Wróć do pokoju</button></div>`""")
sub("(t?'CZERWONI':'NIEBIESCY')+'   '+","(t?'Czerwoni':'Niebiescy')+': '+")
sub("'  ▸  '+(v?.nick||'?')","' '+tr('zniszczył')+' '+(v?.nick||'?')")
sub("tell(RAW+tr('ZNISZCZONY')+'   •   '+(v?.nick||''))","tell(RAW+tr('Zniszczony')+': '+(v?.nick||''))")
sub("b.textContent='URUCHOM PONOWNIE'","b.textContent='Uruchom ponownie'")
# --- komunikaty ---
for a,b in [("'MERKAVA   /   ZASŁONA DYMNA'","'Zasłona dymna'"),("'TARAN'","'Taran'"),("'APS   /   POCISK ZNISZCZONY'","'APS zestrzelił pocisk'"),("msg='PRZEBICIE'","msg='Przebicie'"),("msg='RYKOSZET'","msg='Rykoszet'"),("msg='SŁABE PRZEBICIE'","msg='Słabe przebicie'"),("'  •  BOK'","', bok'"),("'  •  TYŁ'","', tył'"),("'ODŁAMKI'","'Odłamki'"),("'PANCERZ WYTRZYMAŁ'","'Pancerz wytrzymał'"),("'CEL ZNISZCZONY'","'Cel zniszczony'"),("'ŁADOWANIE   •   '+","'Ładowanie: '+")]: sub(a,b)
sub("'TRAFIENIE   −'","'Trafienie −'",2)
sub("msg+'   −'+dmg","msg+' −'+dmg",2)
# --- HUD ---
sub("const white='#fff9e8',gold='#ffc05e',hot='#ff674e',green='#98eead',bg='#0b1318bc'","const white='#ecebe4',gold='#d9ae49',hot='#e8705a',green='#a9cf9b',dim='#b9bbb2',bg='rgba(18,20,19,.72)',HF=\"Bahnschrift,'DIN Alternate','Roboto Condensed','Arial Narrow',Arial,sans-serif\"")
sub("c.font='bold '+size+'px monospace'","c.font=(size>17?'500 ':'400 ')+(size+1)+'px '+HF")
sub("c.shadowBlur=4;","c.shadowBlur=3;")
sub("label(RAW+(lock===o?'▣ ':'')+(o.nick||fleet[o.type].name).toUpperCase()+'  '+","label(RAW+(o.nick||fleet[o.type].name)+'  '+")
sub("13,white)\nlet hc=","13,lock===o?gold:white)\nlet hc=")
sub("label('0'+(level+1)+'   /   '+missions[level][0].toUpperCase(),x,39,13,gold)","label(missions[level][0],x,39,13,dim)")
sub("'   /   lider '","'   lider '")
sub("'POWRÓT ZA  '+","'Powrót za '+")
sub("['GRACZ','CZOŁG','ZN.','STR.']","['Gracz','Czołg','Zn.','Str.']")
sub("x+[-250,-60,170,225][i],Y+26,12,gold,","x+[-250,-60,170,225][i],Y+26,12,dim,")
sub("'Zniszcz pozostałe czołgi  •  '+count","'Pozostałe czołgi: '+count")
sub("'Przejmowanie  '+","'Przejmowanie '+")
sub(":'GOTÓW',x,y+53",":'Gotów',x,y+53")
sub("me.type===0?(aps?'APS   /   '+aps.toFixed(1)+' s':'APS   /   AKTYWNY'):me.type===1?(me.usedSmoke?'DYM   /   ZUŻYTY':'DYM   /   AUTO'):'ARMATA   /   '+fleet[me.type].mm+' mm'","me.type===0?(aps?'APS ładuje się: '+aps.toFixed(1)+' s':'APS gotowy'):me.type===1?(me.usedSmoke?'Dym zużyty':'Dym włączy się po trafieniu'):'Działo '+fleet[me.type].mm+' mm'")
sub("aps?gold:green,'left');rect(22,H-109","aps?gold:dim,'left');rect(22,H-109")
sub("label(fleet[me.type].name.toUpperCase(),37","label(fleet[me.type].name,37")
sub("cruise?'TEMP '+cruise:fleet[me.type].mm+' mm'","cruise?'Tempomat '+(cruise<0?'wstecz':cruise):''")
sub("on?'#ffb449e0':bg","on?'#ecebe4':bg");sub("on?'#14181a':'#b8bcb4'","on?'#3c403a':dim");sub("H-41,12,on?'#14181a':white","H-41,12,on?'#171917':white")
sub("c.shadowColor='#080a09'","c.shadowColor=/^#(17|3c)/.test(col)?'transparent':'#080a09'")
sub("H-29,9,","H-28,10,")
sub("if(timer>0)label(msg,x,y-83,17,gold)","if(timer>0)label(msg,x,y-83,17,white)\nif(lock)label('Cel namierzony. Porusz myszą albo kliknij prawym, żeby go puścić',x,y+80,13,dim)\nelse if(freeT&&performance.now()-freeT>900)label('Kliknij, żeby przejąć mysz',x,y+80,14,gold)")
exec(rd('tools/ram.py'));exec(rd('tools/devhook.py'));exec(rd('tools/update.py'));exec(rd('tools/ridehook.py'));exec(rd('tools/kothhook.py'));exec(rd('tools/coophook.py'));exec(rd('tools/nfshook.py'));exec(rd('tools/gfx.py'));exec(rd('tools/warhook.py'));exec(rd('tools/geohook.py'));exec(rd('tools/maphook.py'));exec(rd('tools/citydhook.py'));exec(rd('tools/gridhook.py'));exec(rd('tools/yardhook.py'));exec(rd('tools/bighook.py'));exec(rd('tools/morehook.py'));exec(rd('tools/masshook.py'));exec(rd('tools/archook.py'));exec(rd('tools/widehook.py'));exec(rd('tools/townhook.py'));exec(rd('tools/autohook.py'));exec(rd('tools/photohook.py'));exec(rd('tools/squarehook.py'));exec(rd('tools/town2hook.py'));exec(rd('tools/weatherhook.py'));exec(rd('tools/e60hook.py'));exec(rd('tools/lanehook.py'));exec(rd('tools/streamhook.py'));exec(rd('tools/noteshook.py'));exec(rd('tools/bfhook.py'));exec(rd('tools/islehook.py'))
exec(rd('tools/dob3hook.py'));exec(rd('tools/ownhook.py'));exec(rd('tools/carhook.py'));exec(rd('tools/menuhook.py'));exec(rd('tools/roadhook.py'));exec(rd('tools/highhook.py'));exec(rd('tools/placehook.py'));exec(rd('tools/realhook.py'));exec(rd('tools/crashhook.py'));exec(rd('tools/bothook.py'))
io.open(os.path.join(R,'game/index.html'),'w',encoding='utf-8',newline='').write(s)
b=s.encode('utf-8');print(len(b))
os.makedirs(os.path.join(R,'github'),exist_ok=True)
open(os.path.join(R,'github/index.html'),'wb').write(b)
json.dump({'version':V,'sha256':hashlib.sha256(b).hexdigest(),'shell':'2.1.0'},open(os.path.join(R,'github/version.json'),'w'))
