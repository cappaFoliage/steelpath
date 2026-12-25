// ===== MUZYKA: pliki z komputera albo aplikacja Spotify =====
const MU=Object.assign({src:'mp3',vol:60,mix:false,i:0,list:[]},(()=>{try{return JSON.parse(localStorage.getItem('zs-music'))||{}}catch{return {}}})()),muA=new Audio,muSp={on:false,run:false,title:'',artist:'',vol:null},muD=window.desk?.spotify
let muUrl='',muWant=false,muHudT=0,muBad=0,muPast=[]
MU.list=Array.isArray(MU.list)?MU.list.filter(q=>q&&typeof q.p==='string'&&q.p):[];MU.vol=clamp(+MU.vol||0,0,100);if(!muD)MU.src='mp3'
function muSave(){try{localStorage.setItem('zs-music',JSON.stringify({src:MU.src,vol:MU.vol,mix:MU.mix,i:MU.i,list:MU.list.filter(q=>q.p).map(({p,t,a})=>({p,t,a}))}))}catch{}}
const muExt=/\.(mp3|m4a|aac|ogg|opus|oga|flac|wav|webm)$/i,muFile=p=>'file:///'+p.replace(/\\/g,'/').replace(/^\/+/,'').split('/').map((s,i)=>i||!/^[a-z]:$/i.test(s)?encodeURIComponent(s):s).join('/')
const muName=q=>q?(q.a?q.a+' - ':'')+q.t:''
const muNow=()=>MU.src==='spotify'?muSp.on&&muSp.title?(muSp.artist?muSp.artist+' - ':'')+muSp.title:'':muWant?muName(MU.list[MU.i]):''
const muPlaying=()=>MU.src==='spotify'?muSp.run:muWant
// nazwa utworu z nagłówka ID3v2
async function muTag(f){try{let h=new Uint8Array(await f.slice(0,10).arrayBuffer());if(h[0]!==73||h[1]!==68||h[2]!==51)return {};let v=h[3],n=(h[6]&127)<<21|(h[7]&127)<<14|(h[8]&127)<<7|h[9]&127,b=new Uint8Array(await f.slice(10,10+min(n,262144)).arrayBuffer()),o=0,R_={}
if(v<3)return {};while(o+10<b.length&&b[o]){let id=String.fromCharCode(...b.slice(o,o+4)),s=v>3?(b[o+4]&127)<<21|(b[o+5]&127)<<14|(b[o+6]&127)<<7|b[o+7]&127:b[o+4]*16777216+(b[o+5]<<16|b[o+6]<<8|b[o+7]);if(s<=0)break
if(id==='TIT2'||id==='TPE1'){let e=b[o+10],d=b.slice(o+11,min(o+10+s,b.length)),t=new TextDecoder(e===1?d[0]===254?'utf-16be':'utf-16le':e===2?'utf-16be':e===3?'utf-8':'windows-1250').decode(d).replace(/\ufeff/g,'').split('\0')[0].trim().slice(0,120);if(t)R_[id==='TIT2'?'t':'a']=t}
if(R_.t&&R_.a)break;o+=10+s}return R_}catch{return {}}}
async function muAdd(files){let L=[...files].filter(f=>muExt.test(f.name)).sort((a,b)=>(a.webkitRelativePath||a.name).localeCompare(b.webkitRelativePath||b.name,undefined,{numeric:true})).slice(0,2000),n0=MU.list.length,have=new Set(MU.list.map(q=>q.p).filter(Boolean))
for(let k=0;k<L.length;k+=24){let part=await Promise.all(L.slice(k,k+24).map(async f=>{let p='';try{p=window.desk?.filePath?.(f)||''}catch{}if(p&&have.has(p))return null;let g=await muTag(f);return {p,f:p?null:f,t:g.t||f.name.replace(/\.[^.]+$/,''),a:g.a||''}}));MU.list.push(...part.filter(Boolean))}
muSave();muUi();if(!muWant&&MU.list.length>n0)muPlay(n0);return MU.list.length-n0}
function muPlay(i){let q=MU.list[i];if(!q){muStop();return}MU.i=i;muWant=true;if(muUrl)URL.revokeObjectURL(muUrl);muUrl='';muA.src=q.f?muUrl=URL.createObjectURL(q.f):muFile(q.p);muA.volume=(MU.vol/100)**1.6;muA.play().catch(()=>{});muSave();muUi();muHud()}
function muStop(){muWant=false;muA.pause();muUi()}
function muStep(d){let n=MU.list.length;if(!n)return;if(d<0&&muA.currentTime>4){muA.currentTime=0;return}if(d<0&&MU.mix&&muPast.length){muPlay(min(muPast.pop(),n-1));return}let i=(MU.i+d+n)%n;if(MU.mix&&n>1){muPast.push(MU.i);if(muPast.length>50)muPast.shift();do i=Math.random()*n|0;while(i===MU.i)}muPlay(i)}
muA.onended=()=>{muBad=0;muStep(1)};muA.onplaying=()=>{muBad=0;let q=MU.list[MU.i];if(q&&q.bad){q.bad=0;muUi()}}
// pliku już nie ma albo format jest nieobsługiwany: następny, ale nie w kółko
muA.onerror=()=>{if(!muWant)return;let q=MU.list[MU.i];if(q)q.bad=1;if(++muBad>=min(MU.list.length,12)){muStop();muBad=0}else muStep(1)}
// jedno sterowanie dla obu źródeł
function muCmd(c){if(MU.src==='spotify'){if(!muD)return;if(!muSp.on&&c==='toggle'){muD.send('open');return}muD.send(c)}
else if(!MU.list.length)musOpen();else if(c==='toggle'){if(muWant)muStop();else if(muA.src&&!muA.error&&!muA.ended){muWant=true;muA.play().catch(()=>{});muUi()}else muPlay(min(MU.i,MU.list.length-1))}else muStep(c==='next'?1:-1);muHud()}
function muVol(v){v=clamp(Math.round(v),0,100);if(MU.src==='spotify'){if(muSp.vol===null||!muD)return;muSp.vol=v;muSp.hold=performance.now()+900;muD.send('vol '+v)}else{MU.vol=v;muA.volume=(v/100)**1.6;muSave()}muUi();muHud()}
const muVolNow=()=>MU.src==='spotify'?muSp.vol??0:MU.vol
function muHud(){let e=$('mush');if(!playing)return;$('mushn').textContent=muNow()||$('mushn').textContent;$('mushn').hidden=!muNow();$('mushv').style.width=muVolNow()+'%';$('mushv').parentNode.hidden=MU.src==='spotify'&&muSp.vol===null;e.classList.add('on');clearTimeout(muHudT);muHudT=setTimeout(()=>e.classList.remove('on'),2200)}
function muSource(s){if(s===MU.src)return;if(s==='spotify')muStop();MU.src=s;if(muD)muD.send(s==='spotify'?'on':'off');muSave();muUi()}
if(muD){muD.on(m=>{let was=muNow();muSp.on=!!m.on;muSp.run=!!m.run;muSp.title=String(m.title||'').slice(0,160);muSp.artist=String(m.artist||'').slice(0,120);if(!(muSp.hold>performance.now()))muSp.vol=typeof m.vol==='number'&&m.vol>=0?m.vol:null;muUi();if(MU.src==='spotify'&&muNow()&&muNow()!==was)muHud()});if(MU.src==='spotify')muD.send('on')}
// panel w ustawieniach
let muSig=''
function muUi(){if($('musp').hidden||$('sys').hidden)return;let sp=MU.src==='spotify';for(let b of $('musrc').children)b.classList.toggle('active',b.value===MU.src);$('mumine').hidden=sp;$('muspot').hidden=!sp;$('munow').textContent=muNow()||'-';$('muplay').classList.toggle('run',muPlaying());$('muplay').setAttribute('aria-label',tr(muPlaying()?'Pauza':'Odtwarzaj'));$('muvol').value=muVolNow();$('muvolv').textContent=sp&&muSp.vol===null?'-':muVolNow()+'%';$('muvol').disabled=sp&&muSp.vol===null;$('mumix').checked=!!MU.mix
if(sp){$('muinfo').textContent=!muD?'Ta wersja programu nie obsługuje Spotify. Pobierz nową wersję gry.':muSp.on?'Gra steruje aplikacją Spotify na tym komputerze.':'Spotify nie jest włączone albo nic w nim nie gra.';$('muopen').hidden=!muD;return}
let g=MU.list.length+':'+MU.i+':'+MU.list.reduce((a,q)=>a+(q.bad?1:0),0)+muWant;if(g===muSig)return;muSig=g;let l=$('mulist');l.textContent='';MU.list.forEach((q,i)=>{let b=document.createElement('button');b.textContent=muName(q);b.dataset.i=i;if(i===MU.i&&muWant){b.className='active';b.setAttribute('aria-current','true')}if(q.bad)b.classList.add('bad');l.append(b)});$('muempty').hidden=!!MU.list.length;$('muclr').hidden=!MU.list.length;l.hidden=!MU.list.length;let a=l.querySelector('.active');if(a)l.scrollTop=max(0,a.offsetTop-l.clientHeight/2)}
function musOpen(){if(playing){clearInput();if(!pvp){playing=false;mode='pause';hush()}freeMouse();sysFrom='mus'}else sysFrom=null;muSig='';openSettings('musp');muUi()}
function muKey(e){if(!playing||e.ctrlKey||e.altKey||e.metaKey)return false;switch(e.code){case 'Minus':case 'NumpadSubtract':muVol(muVolNow()-5);return true;case 'Equal':case 'NumpadAdd':muVol(muVolNow()+5);return true}if(!ride||e.repeat)return false;switch(e.code){case 'KeyO':musOpen();return true;case 'KeyK':muCmd('toggle');return true;case 'KeyN':muCmd('next');return true;case 'KeyJ':muCmd('prev');return true}return false}
$('musrc').onclick=e=>{if(e.target.value)muSource(e.target.value)};$('muplay').onclick=()=>muCmd('toggle');$('muprev').onclick=()=>muCmd('prev');$('munext').onclick=()=>muCmd('next');$('muvol').oninput=e=>muVol(+e.target.value);$('mumix').onchange=e=>{MU.mix=e.target.checked;muPast=[];muSave()}
$('muadd').onclick=()=>$('muf').click();$('mudir').onclick=()=>$('mud').click();for(let k of ['muf','mud'])$(k).onchange=async e=>{let f=[...e.target.files];e.target.value='';$('mumsg').textContent='';let n=await muAdd(f);if(!n&&f.length)$('mumsg').textContent='Nie znaleziono nowych plików z muzyką.'}
$('muclr').onclick=()=>{muStop();muA.removeAttribute('src');MU.list=[];MU.i=0;muPast=[];muSig='';muSave();muUi()};$('mulist').onclick=e=>{let i=e.target.dataset?.i;if(i!==undefined)muPlay(+i)}
$('muopen').onclick=()=>muD?.send('open');$('rmus').onclick=()=>musOpen()
