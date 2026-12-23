import io,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SRC=r"C:\Users\craso\Downloads\Zelazny-Szlak-Windows (2)\Zelazny-Szlak\resources\app"
s=io.open(SRC+r'\main.js',encoding='utf-8',newline='').read()
def sub(a,b):
    global s
    assert s.count(a)==1,a[:80]
    s=s.replace(a,b)
sub("const {app,BrowserWindow,ipcMain,Menu,net}=require('electron'),path=require('path'),os=require('os');","const {app,BrowserWindow,ipcMain,Menu,net,screen}=require('electron'),path=require('path'),os=require('os'),fs=require('fs');\n// Ustawienia z czasów poprzedniej nazwy zostają: gra używa starego folderu, jeśli istnieje.\nif(!app.commandLine.hasSwitch('user-data-dir')){const old=path.join(app.getPath('appData'),'Zelazny Szlak');if(fs.existsSync(old))app.setPath('userData',old)}")
sub("let win,srv,up,bootT;","let win,srv,up,bootT,disp={mode:'window',res:0};")
sub("ipcMain.on('quit',","""// ===== tryb wyświetlania =====
const MODES=['full','borderless','window'],HS=[0,2160,1440,1080,900,720],dispF=()=>path.join(app.getPath('userData'),'display.json');
const clean=d=>({mode:MODES.includes(d?.mode)?d.mode:'window',res:HS.includes(d?.res)?d.res:0});
const onTop=()=>{if(win&&!win.isDestroyed())win.setAlwaysOnTop(disp.mode==='full'&&win.isFocused(),'screen-saver')};
function sizeWindow(){if(!disp.res){win.maximize();return}
  const d=screen.getDisplayMatching(win.getBounds()),a=d.workArea,k=d.scaleFactor,h=disp.res/k,w=h*d.size.width/d.size.height,q=Math.min(1,(a.width-16)/w,(a.height-40)/h);
  fit=()=>{win.setContentSize(Math.round(w*q),Math.round(h*q));win.center()};
  if(win.isMaximized()){win.once('unmaximize',()=>setTimeout(fit,60));win.unmaximize()}else fit()}
function setDisplay(d,tell){disp=clean(d);try{fs.writeFileSync(dispF(),JSON.stringify(disp))}catch{}
  if(disp.mode==='window'){if(win.isFullScreen()){win.once('leave-full-screen',()=>setTimeout(()=>{if(disp.mode==='window')sizeWindow()},200));win.setFullScreen(false)}else sizeWindow()}else win.setFullScreen(true);
  onTop();if(tell)win.webContents.send('display',disp.mode)}
ipcMain.on('display',(e,d)=>{if(local(e))setDisplay(d)});
ipcMain.handle('display-get',e=>local(e)?disp.mode:null);
ipcMain.on('presence',(e,d)=>{if(local(e))dc.set(d)});
ipcMain.on('quit',""")
sub("app.on('before-quit',()=>up&&up.cancel());","app.on('before-quit',()=>{dc.stop();sp.stop();up&&up.cancel()});")
sub("const pkg=require('./package.json');","const pkg=require('./package.json'),dc=require('./discord.js')(),sp=require('./spotify.js')(m=>{if(win&&!win.isDestroyed())win.webContents.send('spotify',m)});")
sub("ipcMain.on('presence',","ipcMain.on('spotify',(e,c)=>{if(local(e))sp.cmd(c)});\nipcMain.on('presence',")
sub("title:'Żelazny Szlak'","title:'Steel Path'")
sub("backgroundColor:'#0b0f10'","backgroundColor:'#121413'")
sub("win.once('ready-to-show',()=>{win.maximize();win.show()});","try{disp=clean(JSON.parse(fs.readFileSync(dispF(),'utf8')))}catch{}\n  win.once('ready-to-show',()=>{sizeWindow();win.show();if(disp.mode!=='window')win.setFullScreen(true);onTop()});win.on('focus',onTop);win.on('blur',onTop);")
sub("win.setFullScreen(!win.isFullScreen());e.preventDefault()","setDisplay({mode:win.isFullScreen()?'window':'full',res:disp.res},true);e.preventDefault()")
sub("ipcMain.on('booted',","ipcMain.handle('mod',(e,n)=>{if(!local(e)||!/^[a-z0-9]{1,20}$/.test(n))return null;try{return fs.readFileSync(path.join(__dirname,'mods',n+'.bin'))}catch{return null}});\nipcMain.on('booted',")
w=lambda p,t:io.open(os.path.join(R,'game',p),'w',encoding='utf-8',newline='').write(t)
w('main.js',s)
p=io.open(SRC+r'\preload.js',encoding='utf-8',newline='').read();a="restart:()=>ipcRenderer.send('restart')";assert p.count(a)==1
b='{contextBridge,ipcRenderer}';assert p.count(b)==1;p=p.replace(b,'{contextBridge,ipcRenderer,webUtils}')
w('preload.js',p.replace(a,a+",mod:n=>ipcRenderer.invoke('mod',n),display:d=>ipcRenderer.send('display',d),getDisplay:()=>ipcRenderer.invoke('display-get'),presence:d=>ipcRenderer.send('presence',d),onDisplay:f=>ipcRenderer.on('display',(e,m)=>f(m)),filePath:f=>webUtils.getPathForFile(f),spotify:{send:c=>ipcRenderer.send('spotify',c),on:f=>ipcRenderer.on('spotify',(e,m)=>f(m))}"))
w('package.json','{"name":"steel-path","productName":"Steel Path","version":"2.10.0","shell":"2.7.0","main":"main.js"}\n')
w('update.json','{"drive":"1rp1pTdAgaliKALoB0rmFMwAaCOGrsENu"}\n')
