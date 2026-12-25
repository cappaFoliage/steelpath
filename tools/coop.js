// ===== WSPÓLNA KAMPANIA I WYBÓR TRYBU W MENU MULTIPLAYER =====
const co=()=>pvp&&!!K?.co
const MODEL=[['coop','Kampania','Razem przeciwko botom'],['koth','Król wzgórza','Walka drużyn o flagę'],['team','Drużynowy','Niebiescy na czerwonych'],['ffa','Każdy na każdego','Bez drużyn'],['ride','Jazda swobodna','Auta, policja i helikopter']],MNAME=Object.fromEntries(MODEL)
function coopInit(){kothInit();K.co=1;K.o=1;let h=[...NET.players.values()].filter(p=>!p.bot).length;K.e=99;K.l=2*h+1}
function coopTick(dt){let E=bots.filter(b=>b.ai&&b.hp>0&&!b.wait).length;if(age<2)return;K.e=E;let U=[me,...bots.filter(b=>!b.ai)],live=U.filter(o=>o.hp>0&&!o.wait);K.x=0;K.c=0
if(!E&&live.some(inHill)){K.p+=dt*20;if(K.p>=CAPT)NET.finish(0)}else K.p=max(0,K.p-dt*20)
if(!live.length&&K.l<=0&&E&&![...NET.players.values()].some(p=>!p.bot&&p.due))NET.finish(1)}
function coopHud(x){rect(x-190,16,380,58,bg);let t=max(0,NET.left|0);label(missions[level][0],x,36,13,dim);label(K.e?RAW+tr('Pozostałe czołgi')+': '+(K.e>90?'…':K.e):K.p>0?RAW+tr('Przejmowanie')+' '+Math.floor(K.p/CAPT*100)+'%':'Wszystkie czołgi zniszczone. Zajmij flagę',x,59,K.e?16:14,K.e?white:gold)
label(RAW+tr('Życia drużyny')+': '+max(0,K.l),x-196,40,13,K.l>0?white:hot,'right');label((t/60|0)+':'+String(t%60).padStart(2,'0'),x+196,40,13,dim,'left');if(K.p>0)rect(x-190,74,380*K.p/CAPT,4,gold)
let [hx,hz]=hill(),g=screen(V(hx,height(hx,hz)+12,hz));if(g.ok){let gx=clamp(g.x,40,W-40),gy=clamp(g.y,100,H-60);label('⚑',gx,gy,24,K.e?TCOL[1]:gold);label(RAW+Math.round(hypot(me.x-hx,me.z-hz))+' m',gx,gy+18,13,white)}}
const gmode=()=>NET.on&&!NET.host?NET.gm||'coop':$('cmode').value
function modeUi(){let m=gmode(),own=!NET.on||NET.host;for(let e of document.querySelectorAll('#mproom [data-m]'))e.hidden=!e.dataset.m.split(' ').includes(m);for(let b of $('mpmodes').children){b.classList.toggle('active',b.value===m);b.disabled=pvp&&NET.host}
$('mpmodes').hidden=!own;$('mpgm').hidden=own;$('mpgm').textContent=MNAME[m];$('ccopsl').hidden=m!=='ride'||!NET.host;$('mpcar').value=RT_.type;let s=$('mpcol'),C=CARS[RT_.type].colors;s.textContent='';C.forEach(([n],i)=>s.add(new Option(n,i)));s.value=RT_.color<C.length?RT_.color:0}
for(let [k,n,d] of MODEL){let b=document.createElement('button');b.value=k;let e=document.createElement('b'),t=document.createElement('small');e.textContent=n;t.textContent=d;b.append(e,t);b.onclick=()=>{$('cmode').value=k;try{localStorage.setItem('zs-mode',k)}catch{};if(NET.host)NET.cast({t:'mode',m:k});modeUi()};$('mpmodes').append(b)}
$('cmode').onchange=modeUi;$('mpcar').onchange=e=>{RT_.type=+e.target.value;RT_.color=0;saveRide();modeUi()};$('mpcol').onchange=e=>{RT_.color=+e.target.value;saveRide()}
try{let k=localStorage.getItem('zs-mode');$('cmode').value=MNAME[k]?k:'coop'}catch{$('cmode').value='coop'}modeUi()
for(let m of ['e36','w1'])modLoad(m).catch(e=>console.warn('mod:',e.message))
