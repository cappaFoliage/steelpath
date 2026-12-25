// ===== MENU DEWELOPERSKIE (F4, tylko kampania) =====
const DEV0={god:false,load:false,aps:false,dmg:1,spd:1,freeze:false,hold:false,esp:false,noend:false,time:1,grav:1,cam:false,nohud:false,stat:false},DEV={...DEV0}
const DV={open:false,in:false,tab:0,path:[],i:0,sig:'',pos:null,col:0}
const DCOL=[['Różowy','#ff2d9b'],['Bursztynowy','#d9ae49'],['Zielony','#5fbf6a'],['Niebieski','#4a9bff']]
try{DV.col=clamp(+localStorage.getItem('zs-dev')||0,0,3)}catch{}
function devReset(){Object.assign(DEV,DEV0);DV.open=DV.in=false;DV.path=[];DV.i=0;devDraw()}
function devSpot(x,z,o){ // najbliższe wolne miejsce wokół punktu
let L=LV[level];for(let r=0;r<40;r+=2)for(let n=r?12:1,j=0;j<n;j++){let X=clamp(x+r*sin(j/n*6.283),-L.lx+4,L.lx-4),Z=clamp(z+r*cos(j/n*6.283),-L.lz+4,L.lz-4)
if(solids.some(s=>hitBlock({...s,w:s.w+1.5,d:s.d+1.5},X,Z))||[me,...bots].some(b=>b!==o&&hypot(b.x-X,b.z-Z)<8))continue;return [X,Z]}return null}
function devMove(o,x,z){let s=devSpot(x,z,o);if(!s){tell('Brak wolnego miejsca');return}o.x=o.lastX=s[0];o.z=o.lastZ=s[1];o.tp=null;if(o===me){speed=cruise=0;me.lateral=0;DEV.cam=false}pose(o)}
function devBot(type,x,z,a,hp){let b=tank(x,z,false,false,type);b.a=b.u=b.lastA=a;if(hp)b.hp=min(hp,b.max);bots.push(b);motorAdd(b);pose(b);return b}
function devSpawn(type){let f=dir(yaw),s=devSpot(me.x+f.x*35,me.z+f.z*35);if(!s){tell('Brak wolnego miejsca');return}devBot(type,...s,yaw+PI);tell(RAW+tr('Dodano')+': '+fleet[type].name)}
function devStart(){playing=true;$('menu').style.display='none';clearInput();sound()}
function devPeriod(p){let m={x:me.x,z:me.z,a:me.a,u:me.u,hp:me.hp,ammo:me.ammo},Y=yaw,Q=pitch,l=bots.filter(b=>b.hp>0).map(b=>[b.type,b.x,b.z,b.a,b.hp,b.boss,b.max]);period=p;loadLevel(level);for(let b of [...bots])drop(b)
for(let [t,x,z,a,h,boss,mx] of l){let b=devBot(t,x,z,a);b.boss=boss;b.max=mx;b.hp=h}Object.assign(me,m,{lastX:m.x,lastZ:m.z,lastA:m.a});pose(me);yaw=Y;pitch=Q;Array.from($('time').children).forEach((el,i)=>el.classList.toggle('active',p===i));devStart()}
function devLevel(i){loadLevel(i);devStart()}
const alive=()=>bots.filter(b=>b.hp>0)
const tg=(n,k,h)=>({n,h,get:()=>DEV[k],set:v=>{DEV[k]=v}}),nm=(n,k,min_,max_,st,h)=>({n,h,num:1,get:()=>DEV[k],step:d=>DEV[k]=Math.round(clamp(DEV[k]+d*st,min_,max_)*100)/100})
const go=(n,fn,h)=>({n,fn,h}),sub_=(n,list,h)=>({n,h,list})
const DMENU=[
['Czołg',()=>[tg('Nieśmiertelność','god','Pociski i taranowanie nie odbierają ci punktów.'),tg('Szybkie przeładowanie','load','Działo strzela kilka razy na sekundę.'),tg('APS zawsze gotowy','aps','Działa tylko w M1A2 Abrams.'),
nm('Mnożnik obrażeń','dmg',1,10,1,'Zwiększa obrażenia twoich pocisków.'),nm('Mnożnik prędkości','spd',1,5,.5,'Zwiększa moc, przyczepność i prędkość maksymalną.'),go('Napraw czołg',()=>{me.hp=1000;me.usedSmoke=false;tell('Czołg naprawiony')},'Przywraca pełne punkty wytrzymałości.'),
sub_('Zmień czołg',()=>ROSTER.map(t=>({n:fleet[t].name,raw:1,on:()=>me.type===t,fn:()=>{preview(t);me.cd=0;sound()}})),'Podmienia twój czołg bez restartu misji.'),
sub_('Teleport',()=>[go('Do celownika',()=>devMove(me,aim.point.x,aim.point.z)),go('Do flagi',()=>devMove(me,goal.x,goal.z)),go('Na start misji',()=>devMove(me,...LV[level].spawn))],'Przenosi czołg w najbliższe wolne miejsce.')]],
['Przeciwnicy',()=>[tg('Zatrzymaj','freeze','Przeciwnicy stoją i nie celują.'),tg('Wstrzymaj ogień','hold','Przeciwnicy jeżdżą, ale nie strzelają.'),tg('Pokaż przez ściany','esp','Oznacza wszystkich na ekranie i na mapie.'),
sub_('Dodaj przeciwnika',()=>ROSTER.map(t=>({n:fleet[t].name,raw:1,fn:()=>devSpawn(t)})),'Stawia czołg 35 m przed tobą.'),
sub_('Lista przeciwników',()=>alive().map((b,j)=>({n:j+1+'. '+fleet[b.type].name,raw:1,val:()=>b.hp+'',list:()=>!(b.hp>0)?[]:[go('Teleportuj się do niego',()=>devMove(me,b.x,b.z)),go('Przyciągnij do siebie',()=>{let f=dir(yaw);devMove(b,me.x+f.x*25,me.z+f.z*25)}),go('Napraw',()=>{b.hp=b.max}),go('Zniszcz',()=>kill(b)),go('Usuń',()=>drop(b))]})),'Działania na wybranym czołgu.'),
go('Zniszcz wszystkich',()=>alive().forEach(kill)),go('Usuń wszystkich',()=>[...bots].forEach(drop),'Usuwa też wraki.')]],
['Misja',()=>[tg('Nie kończ misji','noend','Misja trwa mimo zajęcia punktu.'),sub_('Mapa',()=>missions.map(([n],i)=>({n,on:()=>level===i,fn:()=>devLevel(i)})),'Wczytuje mapę i od razu zaczyna misję.'),
sub_('Pora dnia',()=>['Dzień','Wieczór','Noc'].map((n,i)=>({n,on:()=>period===i,fn:()=>devPeriod(i)})),'Zostawia czołgi na miejscach, usuwa wraki.'),go('Zacznij od nowa',()=>devLevel(level)),go('Wygraj misję',()=>pause('win'))]],
['Świat',()=>[nm('Tempo czasu','time',.1,3,.1,'1 to normalna prędkość gry.'),nm('Grawitacja pocisków','grav',0,3,.25,'0 oznacza lot po linii prostej.')]],
['Kamera',()=>[tg('Wolna kamera','cam','WASD: lot, Spacja i C: góra i dół, Shift: szybciej.'),tg('Ukryj interfejs','nohud','Przydatne do zrzutów ekranu.'),tg('Dane techniczne','stat','Pozycja, prędkość i liczba rysowań.')]],
['Menu',()=>[sub_('Kolor',()=>DCOL.map(([n],i)=>({n,on:()=>DV.col===i,fn:()=>{DV.col=i;try{localStorage.setItem('zs-dev',i)}catch{}}}))),go('Wyłącz wszystkie opcje',()=>{Object.assign(DEV,DEV0);tell('Opcje wyłączone')})]]]
function devList(){let l=DMENU[DV.tab][1]();for(let p of DV.path){let e=l[p.i];if(!e?.list||e.n!==p.n){DV.path=[];DV.i=0;return DMENU[DV.tab][1]()}l=e.list()}DV.i=clamp(DV.i,0,max(0,l.length-1));return l}
function devKey(e){
if(e.code==='F4'){e.preventDefault();if(e.repeat)return true;if(pvp){tell('Menu deweloperskie działa tylko w kampanii');return true}DV.open=!DV.open;return true}
if(!DV.open||pvp)return false
let k={ArrowUp:'u',Numpad8:'u',ArrowDown:'d',Numpad2:'d',ArrowLeft:'l',Numpad4:'l',ArrowRight:'r',Numpad6:'r',Enter:'e',Numpad5:'e',NumpadEnter:'e',Backspace:'b',Numpad0:'b',PageUp:'pu',Numpad9:'pu',PageDown:'pd',Numpad3:'pd'}[e.code];if(!k)return false
e.preventDefault();let l=devList(),n=l.length,it=l[DV.i]
let enter=()=>{DV.path.push({i:DV.i,n:it.n});DV.i=0},back=()=>{DV.i=DV.path.pop().i},tab=d=>{DV.tab=(DV.tab+d+DMENU.length)%DMENU.length;DV.path=[];DV.i=0},out=()=>{if(DV.path.length)back();else DV.in=false}
// najpierw wybór kategorii, dopiero Enter wpuszcza do środka
if(!DV.in){if(k==='u'||k==='pu')tab(-1);else if(k==='d'||k==='pd')tab(1);else if(!e.repeat){if(k==='e'){DV.in=true;DV.path=[];DV.i=0}else if(k==='b')DV.open=false}return true}
if(k==='u')DV.i=(DV.i-1+n)%(n||1);else if(k==='d')DV.i=(DV.i+1)%(n||1)
else if(k==='b'){if(!e.repeat)out()}
else if(k==='l'||k==='r'){let d=k==='r'?1:-1;if(it?.num)it.step(d);else if(!e.repeat){if(d<0)out();else if(it?.list)enter()}}
else if(k==='e'&&it&&!e.repeat){if(it.list)enter();else if(it.set)it.set(!it.get());else if(it.fn)it.fn()}
return true}
function devStep(dt){ // dt rzeczywiste, przed drive()
if(DEV.god&&me.hp>0)me.hp=max(me.hp,1);if(DEV.load)me.cd=min(me.cd,.15);if(DEV.aps)aps=0
if(DEV.cam){DV.pos||=camera.position.clone();cruise=0;scope=false;let k=keys,v=(k.ShiftLeft||k.ShiftRight?60:18)*dt,f=dir(yaw,pitch),s=dir(yaw-PI/2);DV.pos.addScaledVector(f,v*((+!!k.KeyW)-(+!!k.KeyS))).addScaledVector(s,v*((+!!k.KeyD)-(+!!k.KeyA)));DV.pos.y+=v*((+!!k.Space)-(+!!k.KeyC))
DV.pos.x=clamp(DV.pos.x,-260,260);DV.pos.z=clamp(DV.pos.z,-260,260);DV.pos.y=clamp(DV.pos.y,height(DV.pos.x,DV.pos.z)+.6,160)}else DV.pos=null}
function devDraw(){
let ri=renderer.info,st=DEV.stat&&!pvp;if(st&&!ri.autoReset)DV.rc=[ri.render.calls,ri.render.triangles];ri.autoReset=!st;if(st)ri.reset()
let el=$('dev'),show=DV.open&&live()&&!pvp;if(el.hidden===show)el.hidden=!show;if(!show){DV.sig='';return}
let l=devList(),rows=11,top=clamp(DV.i-5,0,max(0,l.length-rows)),it=l[DV.i]
let val=e=>e.set?(e.get()?'on':'off'):e.num?'‹ '+e.get()+' ›':e.on?(e.on()?'•':''):e.val?e.val()+'  ›':e.list?'›':''
let sig=[lang,DV.in,DV.tab,DV.i,DV.col,DV.path.map(p=>p.n).join('/'),...l.map(e=>e.n+val(e))].join('|');if(sig===DV.sig)return;DV.sig=sig
let mk=(t,c,x)=>{let d=document.createElement(t);if(c)d.className=c;if(x!==undefined)d.textContent=x;return d}
el.style.setProperty('--dc',DCOL[DV.col][1]);let hd=mk('div','dh'),b=mk('b','',[DMENU[DV.tab][0],...DV.path.map(p=>p.n)].at(-1)),bd=mk('div',DV.in?'db':'db cat'),tb=mk('div','dt'),ls=mk('div','dl')
hd.append(b,mk('span','raw',DV.in?l.length?DV.i+1+'/'+l.length:'':DV.tab+1+'/'+DMENU.length));DMENU.forEach(([n],i)=>tb.append(mk('div',i===DV.tab?'on':'',n)))
l.slice(top,top+rows).forEach((e,j)=>{let r=mk('div',DV.in&&top+j===DV.i?'on':''),v=val(e);r.append(mk('span',e.raw?'raw':'',e.n),e.set?mk('i',v):mk('em','raw',v));ls.append(r)})
if(!l.length)ls.append(mk('div','','Brak przeciwników'))
bd.append(tb,ls);el.replaceChildren(hd,bd,mk('div','df',DV.in?it?.h||'Strzałki: wybór, Enter: użyj, Backspace: wstecz':'Strzałki: kategoria, Enter: wejdź, Backspace: zamknij'))}
