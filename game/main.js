const {app,BrowserWindow,ipcMain,Menu,net,screen}=require('electron'),path=require('path'),os=require('os'),fs=require('fs');
// Ustawienia z czasów poprzedniej nazwy zostają: gra używa starego folderu, jeśli istnieje.
if(!app.commandLine.hasSwitch('user-data-dir')){const old=path.join(app.getPath('appData'),'Zelazny Szlak');if(fs.existsSync(old))app.setPath('userData',old)}
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('disable-features','WebRtcHideLocalIpsWithMdns');
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
let win,srv,up,bootT,disp={mode:'window',res:0};const pkg=require('./package.json'),dc=require('./discord.js')(),sp=require('./spotify.js')(m=>{if(win&&!win.isDestroyed())win.webContents.send('spotify',m)});
if(!app.requestSingleInstanceLock()&&!process.argv.includes('--multi'))app.quit();
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
const local=e=>e.senderFrame&&e.senderFrame.url.startsWith('file:');
ipcMain.handle('lan',async e=>{ // serwer pokoju w sieci lokalnej startuje dopiero, gdy gracz zakłada pokój
  if(!local(e))return [];
  if(!srv)srv=await require('./server.js')(9777);
  return Object.values(os.networkInterfaces()).flat().filter(i=>i&&i.family==='IPv4'&&!i.internal&&!i.address.startsWith('169.254')).map(i=>i.address)});
ipcMain.handle('ver',e=>local(e)?{v:up.running(),on:up.configured()}:null);
ipcMain.handle('check',async e=>{if(!local(e))return null;try{return await up.check()}catch(x){console.warn('update:',x.message);return {state:'error'}}});
ipcMain.handle('mod',(e,n)=>{if(!local(e)||!/^[a-z0-9]{1,20}$/.test(n))return null;try{return fs.readFileSync(path.join(__dirname,'mods',n+'.bin'))}catch{return null}});
// ===== uwagi głosowe: dźwięk, dziennik i zdjęcia tylko na tym dysku =====
let nt=null;const ntEnd=()=>{if(!nt)return;try{fs.writeFileSync(path.join(nt,'koniec.txt'),'ok')}catch{}nt=null};
ipcMain.handle('note',(e,o)=>{if(!local(e)||!o)return false;try{
  if(o.op==='start'){ntEnd();const d=new Date(),p=n=>String(n).padStart(2,'0');nt=path.join(app.getPath('userData'),'uwagi',d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'_'+p(d.getHours())+'-'+p(d.getMinutes())+'-'+p(d.getSeconds()));fs.mkdirSync(nt,{recursive:true});return true}
  if(!nt)return false;
  if(o.op==='wav'&&o.d?.length<1e6)fs.appendFileSync(path.join(nt,'glos.pcm'),Buffer.from(o.d));
  else if(o.op==='log'&&typeof o.s==='string'&&o.s.length<4000)fs.appendFileSync(path.join(nt,'trasa.jsonl'),o.s+'\n');
  else if(o.op==='img'&&Number.isInteger(o.k)&&o.d?.length<5e6)fs.writeFileSync(path.join(nt,'z'+o.k+'.jpg'),Buffer.from(o.d));
  else if(o.op==='end')ntEnd();return true}catch(x){console.warn('uwagi:',x.message);return false}});
app.on('before-quit',ntEnd);
ipcMain.on('booted',e=>{if(local(e)){clearTimeout(bootT);up.booted()}});
ipcMain.on('restart',e=>{if(local(e)){app.relaunch();app.exit(0)}});
// ===== tryb wyświetlania =====
const MODES=['full','borderless','window'],HS=[0,2160,1440,1080,900,720],dispF=()=>path.join(app.getPath('userData'),'display.json');
const clean=d=>({mode:MODES.includes(d?.mode)?d.mode:'window',res:HS.includes(d?.res)?d.res:0});
// Pełny ekran bez warstwy nad nakładkami i z obrazem składanym przez system: NVIDIA, Steam i Discord mogą go nagrywać.
const onTop=()=>{if(!win||win.isDestroyed())return;win.setAlwaysOnTop(false);win.setOpacity(disp.mode==='window'?1:.998)};
function sizeWindow(){if(!disp.res){win.maximize();return}
  const d=screen.getDisplayMatching(win.getBounds()),a=d.workArea,k=d.scaleFactor,h=disp.res/k,w=h*d.size.width/d.size.height,q=Math.min(1,(a.width-16)/w,(a.height-40)/h);
  fit=()=>{win.setContentSize(Math.round(w*q),Math.round(h*q));win.center()};
  if(win.isMaximized()){win.once('unmaximize',()=>setTimeout(fit,60));win.unmaximize()}else fit()}
function setDisplay(d,tell){disp=clean(d);try{fs.writeFileSync(dispF(),JSON.stringify(disp))}catch{}
  if(disp.mode==='window'){if(win.isFullScreen()){win.once('leave-full-screen',()=>setTimeout(()=>{if(disp.mode==='window')sizeWindow()},200));win.setFullScreen(false)}else sizeWindow()}else win.setFullScreen(true);
  onTop();if(tell)win.webContents.send('display',disp.mode)}
ipcMain.on('display',(e,d)=>{if(local(e))setDisplay(d)});
ipcMain.handle('display-get',e=>local(e)?disp.mode:null);
ipcMain.on('spotify',(e,c)=>{if(local(e))sp.cmd(c)});
ipcMain.on('presence',(e,d)=>{if(local(e))dc.set(d)});
ipcMain.on('quit',e=>{if(local(e))app.quit()});
app.whenReady().then(()=>{up=require('./updater.js')({dir:app.getPath('userData'),appDir:__dirname,bundled:pkg.version,shell:pkg.shell,fetch:(u,o)=>net.fetch(u,o)});Menu.setApplicationMenu(null);
  win=new BrowserWindow({width:1600,height:900,minWidth:960,minHeight:560,show:false,backgroundColor:'#121413',title:'Steel Path',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true,backgroundThrottling:false}});
  try{disp=clean(JSON.parse(fs.readFileSync(dispF(),'utf8')))}catch{}
  win.once('ready-to-show',()=>{sizeWindow();win.show();if(disp.mode!=='window')win.setFullScreen(true);onTop()});win.on('focus',onTop);win.on('blur',onTop);
  win.webContents.on('before-input-event',(e,i)=>{if(i.type!=='keyDown')return;if(i.key==='F11'){setDisplay({mode:win.isFullScreen()?'window':'full',res:disp.res},true);e.preventDefault()}});
  win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',e=>e.preventDefault());
  const load=()=>{const f=up.pick();if(up.running()!==pkg.version){clearTimeout(bootT);bootT=setTimeout(()=>{if(up.failed())load()},60000)}win.loadFile(f)};
  win.webContents.on('render-process-gone',(e,d)=>{if(bootT&&up.failed())load()});load()});
app.on('before-quit',()=>{dc.stop();sp.stop();up&&up.cancel()});
app.on('window-all-closed',()=>app.quit());
