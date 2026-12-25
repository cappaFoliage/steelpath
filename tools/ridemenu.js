// ===== MOD MENU W JEŹDZIE =====
Object.assign(DEV0,{cgod:false,cnos:false,cpow:1,cgrip:1});Object.assign(DEV,DEV0)
function ridePeriod(p){let k={};for(let q of ['x','z','a','u'])k[q]=RC[q];period=p;if(NR)nfEnd();rideLoad(level);Object.assign(RC,k);RC.y=rideY(RC.x,RC.z);RC.dyn=null;carPose(RC,0);$('ridem').hidden=true;rideGo();yaw=RY.ly=RC.a}
function rideTo(x,z){let i=nearNode(x,z);onNode(RC,i);RC.u=RC.v=RC.w=RC.st=0;RC.wt=0;RC.dyn=null;RC.y=rideY(RC.x,RC.z);RY.a=RC.a;yaw=RY.ly=RC.a;carPose(RC,0)}
const DRIDE=[
['Auto',()=>[tg('Auto bez uszkodzeń','cgod','Karoseria, silnik i opony się nie psują.'),tg('Nitro bez końca','cnos','Zbiornik jest zawsze pełny.'),nm('Mnożnik mocy','cpow',1,5,.5,'Zwiększa moc silnika.'),nm('Mnożnik przyczepności','cgrip',.4,2,.2,'Poniżej 1 auto się ślizga.'),
go('Napraw auto',()=>{nfFix(RC);tell('Auto naprawione');timer=2},'Prostuje blachy i wymienia opony.'),
sub_('Zmień auto',()=>CLIST.map(t=>({n:CARS[t].name,raw:1,on:()=>RT_.type===t,fn:()=>{RT_.type=t;RT_.color=0;saveRide();rideCar();rideUi()}})),'Podmienia auto w miejscu.'),
sub_('Lakier',()=>CARS[RT_.type].colors.map(([n],i)=>({n,on:()=>RT_.color===i,fn:()=>{RT_.color=i;saveRide();rideCar()}}))),
go('Ustaw na drodze',()=>{RC.dyn=null;rideTo(RC.x,RC.z)},'Stawia auto na najbliższej drodze.'),
sub_('Teleport',()=>[...RACES.map((r,i)=>[r.name?tr(r.name):tr('Wyścig')+' '+(i+1),r.P?.[0]||r]),...GARS.map((g,i)=>[tr('Warsztat')+' '+(i+1),g])].filter(q=>q[1]?.x!==undefined).map(([n,p])=>({n,raw:1,fn:()=>rideTo(p.x,p.z)})),'Przenosi auto w wybrane miejsce.')]],
['Policja',()=>[{n:'Policja na mapie',h:'Włącza i wyłącza radiowozy.',get:()=>!!RT_.cops,set:v=>{RT_.cops=v;saveRide();if(!v&&RP.on)chaseOff('')}},go('Zacznij pościg',()=>{RT_.cops=true;chaseOn()}),go('Zgub pościg',()=>{if(RP.on)chaseOff('Policja odpuściła')}),
sub_('Poziom pościgu',()=>[1,2,3,4,5].map(i=>({n:''+i,raw:1,on:()=>RP.on&&Math.ceil(RP.heat)===i,fn:()=>{RT_.cops=true;if(!RP.on)chaseOn();RP.heat=i}})))]],
['Świat',()=>[{n:'Gęstość ruchu',h:'W procentach, 0 wyłącza ruch.',num:1,get:()=>SET.traf,step:d=>{SET.traf=clamp(SET.traf+d*10,0,200);saveSet()}},
sub_('Pogoda',()=>Object.entries(WTHS).map(([k,w])=>({n:w.n,on:()=>WTH===k,fn:()=>wthSet(k)}))),
sub_('Pora dnia',()=>['Dzień','Wieczór','Noc'].map((n,i)=>({n,on:()=>period===i,fn:()=>{HCL.h=null;ridePeriod(i)}})),'Auto zostaje w tym samym miejscu.'),
nm('Tempo czasu','time',.1,2,.1,'1 to normalna prędkość gry.')]],
['Pieniądze',()=>[...[1e3,1e4,1e5].map(n=>({n:'+ '+nfUsd(n),raw:1,fn:()=>nfPay(n)})),go('Wyzeruj konto',()=>nfPay(-NF.cash))]],
['Kamera',()=>[tg('Ukryj interfejs','nohud','Przydatne do zrzutów ekranu.'),tg('Dane techniczne','stat','Pozycja, prędkość i liczba rysowań.')]],
DMENU.at(-1)]
const DM=()=>ride?DRIDE:DMENU
function rideDev(){if(pvp||!RC)return;if(DEV.cgod){RC.dmg=0;RC.pull=0;RC.dead=0;if(RC.flat)RC.flat=[0,0,0,0]}if(DEV.cnos)RC.nos=1}
function devOpen(){if(pvp){tell('Mod menu działa tylko w grze jednoosobowej');timer=2.5;return}DV.open=true;DV.in=false;DV.path=[];DV.tab=DV.tab%DM().length;DV.i=0}
$('sdev').onclick=()=>{let g=!pvp;sysHide();resume();if(g)devOpen()}
