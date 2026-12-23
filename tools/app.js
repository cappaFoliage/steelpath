// ===== USTAWIENIA, MENU ESC I MYSZ =====
const deskD=window.desk?.display
let sysAt=0,sysFrom=null,confYes=null,grabT=0,hadLock=false,freeT=0,pull=0,pullT=0
const live=()=>playing&&$('sys').hidden&&$('mp').hidden
const clearInput=()=>{keys={};fire=drag=false}
function dropLock(){lock=null;pull=0}
const freeMouse=()=>{if(document.pointerLockElement)document.exitPointerLock()}
// Przeglądarka może odmówić przejęcia myszy (Alt+Tab, start meczu przez hosta), dlatego pętla gry ponawia próbę.
let escDown=false
function lockMouse(){if(escDown||!live()||document.pointerLockElement||!document.hasFocus())return;grabT=performance.now();try{c.canvas.requestPointerLock()?.catch?.(()=>{})}catch{}}
function mouseStep(now){if(!live()||document.pointerLockElement){freeT=0;return}freeT||=now;if(now-grabT>1200)lockMouse()}
function sysView(v){for(let k of ['main','conf','set'])$('sys'+k).hidden=k!==v;$('sys').hidden=false;sysAt=performance.now();$({main:'sback',conf:'cno',set:'setback'}[v]).focus({preventScroll:true})}
function sysHide(){$('sys').hidden=true;sysFrom=null}
function sysBack(){if($('sysmain').hidden&&sysFrom==='main'){openMain();return}let game=sysFrom==='main'||sysFrom==='mus';sysHide();if(game)resume()}
function openMain(){sysFrom='main';$('systitle').textContent=pvp?'Bitwa trwa':'Pauza';$('srestart').hidden=pvp;$('sleave').textContent=pvp?'Opuść bitwę':'Wróć do menu';$('squit').hidden=!window.desk;sysView('main')}
function resume(){clearInput();if(pvp)lockMouse();else play()}
function openSettings(tab){fillSet();setTab(tab||'gfxp');sysView('set')}
function ask(q,t,yes,fn){$('cq').textContent=q;$('ct').textContent=t;$('ct').hidden=!t;$('cyes').textContent=yes;confYes=fn;sysView('conf')}
const loss=()=>pvp?(NET.host?'Hostujesz ten mecz, więc zakończy się dla wszystkich.':'Możesz wrócić tym samym kodem, dopóki mecz trwa.'):mode==='pause'?'Stracisz postęp w tej misji.':''
const askQuit=()=>ask('Wyjść z gry?',loss(),'Wyjdź z gry',()=>desk.quit())
$('sback').onclick=sysBack;$('sset').onclick=()=>openSettings();$('squit').onclick=askQuit;$('cno').onclick=$('setback').onclick=sysBack
$('cyes').onclick=()=>{let f=confYes;confYes=null;f?.()}
$('srestart').onclick=()=>ask('Zacząć misję od nowa?',loss(),'Zacznij od nowa',()=>{sysHide();loadLevel(level);play()})
$('sleave').onclick=()=>pvp?ask('Opuścić bitwę?',loss(),'Opuść bitwę',()=>{sysHide();NET.leave()}):ask('Wrócić do menu?',loss(),'Wróć do menu',()=>{sysHide();loadLevel(level)})
$('settings').onclick=()=>openSettings();$('controls').onclick=()=>openSettings('keyp')
if(window.desk){$('quit').hidden=false;$('quit').onclick=askQuit}
function setTab(id){for(let b of $('tabs').children){let on=b.dataset.t===id;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);$(b.dataset.t).hidden=!on}if(id==='musp'){muSig='';setTimeout(muUi)}}
$('tabs').onclick=e=>{let t=e.target.dataset.t;if(t)setTab(t)}
if(!deskD)$('disp').querySelector('[value=borderless]').remove()
const NATIVE='Natywna'
function fillSet(){
let r=devicePixelRatio||1,sw=Math.round(screen_.width*r),sh=Math.round(screen_.height*r),s=$('reso'),L=[2160,1440,1080,900,720].filter(h=>h<sh);s.textContent=''
s.add(new Option(NATIVE+' ('+sw+' × '+sh+')',0));for(let h of L)s.add(new Option(Math.round(h*sw/sh/2)*2+' × '+h,h));if(SET.res&&!L.includes(SET.res))SET.res=0
s.value=SET.res;if(!deskD)SET.disp=document.fullscreenElement?'full':'window';$('disp').value=SET.disp;$('gfx').value=tier
$('dynr').checked=!!SET.dyn;$('fpsr').checked=!!SET.fps;$('vol').value=SET.vol;$('sens').value=SET.sens;$('inv').checked=!!SET.inv;setText();$('gpuname').textContent=GPUN}
function setText(){$('volv').textContent=SET.vol+'%';$('sensv').textContent=SET.sens+'%'}
function applyDisplay(){if(deskD)desk.display({mode:SET.disp,res:SET.res});else if(SET.disp==='full')document.documentElement.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen()}
$('disp').onchange=e=>{SET.disp=e.target.value;saveSet();applyDisplay()}
$('reso').onchange=e=>{SET.res=+e.target.value;saveSet();if(deskD&&SET.disp==='window')applyDisplay()}
$('dynr').onchange=e=>{SET.dyn=+e.target.checked;if(!SET.dyn)dyn=1;saveSet()}
$('fpsr').onchange=e=>{SET.fps=+e.target.checked;saveSet()}
$('vol').oninput=e=>{SET.vol=+e.target.value;if(out)out.gain.value=SET.vol/100;setText();saveSet()}
$('sens').oninput=e=>{SET.sens=+e.target.value;setText();saveSet()}
$('inv').onchange=e=>{SET.inv=+e.target.checked;saveSet()}
document.addEventListener('fullscreenchange',()=>{if(!deskD){SET.disp=document.fullscreenElement?'full':'window';$('disp').value=SET.disp}})
if(deskD){desk.onDisplay(m=>{SET.disp=m;saveSet();$('disp').value=m});desk.getDisplay().then(m=>{if(m){SET.disp=m;$('disp').value=m}})}
async function copyText(t,b){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{let a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()}
b.textContent=ok?'Skopiowano':'Nie udało się';clearTimeout(b.t);b.t=setTimeout(()=>b.textContent='Kopiuj',1600)}
$('mpcode').onclick=e=>{let b=e.target.closest('[data-copy]');if(b)copyText(b.dataset.copy,b)}
function pause(type='pause'){if(!playing||!$('sys').hidden)return;clearInput()
if(type==='pause'){if(!pvp){playing=false;mode='pause';hush()}freeMouse();openMain();return}
playing=false;mode=type;hush();freeMouse();panel()}
document.onpointerlockchange=()=>{if(document.pointerLockElement){hadLock=true;if(!live())freeMouse();return}
if(live())setTimeout(()=>{if(live()&&!document.pointerLockElement&&document.hasFocus())pause()},80)}
onblur=()=>{escDown=false;clearInput();if(!pvp)pause()}
onfocus=()=>{clearInput();setTimeout(lockMouse,60)}
onkeydown=e=>{
if(e.code==='Escape'){if(e.repeat)return;escDown=true}
if(!$('sys').hidden){if(e.code==='Escape'&&performance.now()-sysAt>250)sysBack();return}
if(!$('mp').hidden){if(e.code==='Escape')$('mp').hidden=true;return}
if(muKey(e)){e.preventDefault();return}
if(!playing){if(['SELECT','INPUT'].includes(e.target.tagName))return
if(inspection){if(e.code==='Escape')garage(false);return}
if(!$('endbox').hidden)return
if(e.code==='Escape'&&window.desk)askQuit()
if(e.code==='Enter'&&!e.repeat&&e.target.tagName!=='BUTTON')play();return}
if(e.code==='Tab'||e.code==='Space')e.preventDefault()
if(e.altKey||e.metaKey)return
keys[e.code]=true
if(e.repeat)return
switch(e.code){
case 'Escape':pause();break
case 'Digit1':case 'Digit2':case 'Digit3':setAmmo(+e.code[5]-1);break
case 'KeyF':SET.fps=+!SET.fps;saveSet();break
case 'KeyG':setTier((tier+1)%4);break
case 'ShiftLeft':case 'ShiftRight':if(me.hp>0&&!me.wait)scope=!scope;break
case 'KeyW':case 'KeyS':case 'Space':cruise=0;break
case 'KeyR':cruise=min(3,cruise+1);break
case 'KeyC':cruise=max(-1,cruise-1)}}
onkeyup=e=>{keys[e.code]=false;if(e.code==='Escape'){escDown=false;grabT=performance.now()-1000}}
oncontextmenu=e=>e.preventDefault()
onmousedown=e=>{if(!live())return
if(!document.pointerLockElement){lockMouse();if(hadLock)return}
if(e.button==0)fire=true
if(e.button==1)drag=true
if(e.button==2){if(lock){dropLock();tell('Cel puszczony');return}
if(!me.hp||me.wait)return
let o=bots.filter(b=>b.hp&&foe(me,b)&&visible(me,b)&&abs(diff(bearing(me,b)-yaw))<.095).sort((a,b)=>abs(diff(bearing(me,a)-yaw))-abs(diff(bearing(me,b)-yaw)))[0]
if(o){lock=o;pull=0;tell('Cel namierzony')}else tell('Brak celu')}}
onmouseup=e=>{if(!e.button)fire=false;if(e.button==1)drag=false}
onmousemove=e=>{if(!live())return
if(lock){let n=performance.now();if(n-pullT>250)pull=0;pullT=n;pull+=hypot(e.movementX,e.movementY);if(pull<160)return;dropLock();tell('Cel puszczony')}
let sensitivity=(scope?.000039*zoom:.0023)*SET.sens/100
yaw-=e.movementX*sensitivity;pitch=clamp(pitch-e.movementY*sensitivity*(SET.inv?-1:1),-.57,.32)}
onwheel=e=>{if(inspection){rangeCam=clamp(rangeCam+Math.sign(e.deltaY)*.53,4.8,19);return}if(!live())return;zoom=clamp(zoom+Math.sign(e.deltaY)*1.6,6,26)}
