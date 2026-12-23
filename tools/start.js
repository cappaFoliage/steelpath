// ===== EKRAN STARTOWY: czołgi albo auta =====
const splitOpen=()=>{$('split').hidden=false;document.body.classList.add('choosing')},splitShut=()=>{$('split').hidden=true;document.body.classList.remove('choosing')}
$('stank').onclick=()=>{splitShut();if(ride)loadLevel(0);$('go').focus({preventScroll:true})}
$('scar').onclick=()=>{let b=$('scar');if(b.classList.contains('wait'))return;b.classList.add('wait');setTimeout(()=>{rideOpen();splitShut();b.classList.remove('wait')},60)}
$('swap').onclick=splitOpen;$('rideb').hidden=true
$('rback').onclick=()=>{loadLevel(0);splitOpen()}
$('rmp').onclick=()=>{$('cmode').value='ride';modeUi();loadLevel(0);$('online').onclick()}
if(window.desk){$('squitb').hidden=false;$('squitb').onclick=askQuit}
window.desk?.mod?.('startcar')?.then(b=>{if(b)$('scar').querySelector('i').style.backgroundImage='url('+URL.createObjectURL(new Blob([b],{type:'image/jpeg'}))+')'}).catch(()=>{})
splitOpen()
