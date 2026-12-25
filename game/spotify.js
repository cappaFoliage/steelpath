// Steruje aplikacją Spotify przez okienko multimediów Windows (spotify.ps1). Działa tylko na polecenie gry.
const {spawn}=require('child_process'),path=require('path'),{shell}=require('electron');
module.exports=send=>{let p=null,want=false,fails=0,t0=0;
const start=()=>{if(p||process.platform!=='win32')return;t0=Date.now();
  const q=p=spawn(path.join(process.env.SystemRoot||'C:\\Windows','System32','WindowsPowerShell','v1.0','powershell.exe'),['-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-File',path.join(__dirname,'spotify.ps1')],{windowsHide:true,stdio:['pipe','pipe','ignore']});
  let buf='';q.stdout.setEncoding('utf8');q.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){let l=buf.slice(0,i).trim();buf=buf.slice(i+1);try{send(JSON.parse(l))}catch{}}if(buf.length>1e5)buf=''});q.stdin.on('error',()=>{});
  const end=()=>{if(p!==q)return;p=null;send({on:false});if(Date.now()-t0>60000)fails=0;if(want&&++fails<4)setTimeout(()=>{if(want)start()},2000*fails)};q.on('exit',end);q.on('error',end)};
const stop=()=>{want=false;if(p){let q=p;p=null;try{q.stdin.end()}catch{}setTimeout(()=>{try{q.kill()}catch{}},1500).unref?.()}};
return {stop,cmd(c){if(typeof c!=='string')return;if(c==='on'){want=true;fails=0;start()}else if(c==='off')stop();else if(c==='open')shell.openExternal('spotify:').catch(()=>{});else if(/^(toggle|next|prev|vol (100|\d{1,2}))$/.test(c)&&p)p.stdin.write(c+'\n')}}};
