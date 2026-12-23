// Aktualizacje OTA: pobiera nowy index.html, sprawdza SHA-256 i uruchamia go przy następnym starcie.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const MAX=64*1024*1024,VR=/^\d{1,4}\.\d{1,4}\.\d{1,4}$/,HR=/^[0-9a-f]{64}$/;
const cmp=(a,b)=>{a=a.split('.').map(Number);b=b.split('.').map(Number);for(let i=0;i<3;i++)if(a[i]!==b[i])return a[i]-b[i];return 0};
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
module.exports=({dir,appDir,bundled,shell,fetch})=>{
  const root=path.join(dir,'updates'),stateF=path.join(root,'state.json');
  const read=()=>{try{const s=JSON.parse(fs.readFileSync(stateF,'utf8'));return s&&typeof s==='object'?s:{}}catch{return {}}};
  const save=s=>{fs.mkdirSync(root,{recursive:true});fs.writeFileSync(stateF+'.tmp',JSON.stringify(s));fs.renameSync(stateF+'.tmp',stateF)};
  const base=()=>{let c={};try{c=JSON.parse(fs.readFileSync(path.join(appDir,'update.json'),'utf8'))}catch{}
    if(typeof c.repo==='string'&&/^[\w.-]+\/[\w.-]+$/.test(c.repo))return `https://raw.githubusercontent.com/${c.repo}/${/^[\w.-]+$/.test(c.branch||'')?c.branch:'main'}/`;
    if(typeof c.url==='string'){try{const u=new URL(c.url.endsWith('/')?c.url:c.url+'/');if(u.protocol==='https:'||(u.protocol==='http:'&&u.hostname==='127.0.0.1'))return u.href}catch{}}
    return null};
  // GitHub trzyma starą kopię gałęzi do 5 minut, dlatego pliki pobierane są z adresu najnowszego commita.
  const fresh=async b=>{const m=b.match(/^https:\/\/raw\.githubusercontent\.com\/([\w.-]+\/[\w.-]+)\/([\w.-]+)\/$/);if(!m)return b;
    try{const r=await fetch(`https://api.github.com/repos/${m[1]}/commits/${m[2]}`,{cache:'no-store',headers:{Accept:'application/vnd.github.sha'},signal:AbortSignal.timeout(10000)}),t=r.ok?(await r.text()).trim():'';if(/^[0-9a-f]{40}$/.test(t))return `https://raw.githubusercontent.com/${m[1]}/${t}/`}catch{}
    return b};
  const file=v=>path.join(root,v,'index.html');
  const bad=(s,v)=>{s.bad=[...new Set([...(s.bad||[]),v])].slice(-20);if(s.current===v)delete s.current;delete s.trying;save(s)};
  let running=bundled;
  return {
    configured:()=>!!base(),running:()=>running,
    pick(){ // która wersja startuje; nieudany poprzedni start wycofuje aktualizację
      const s=read();if(s.trying)bad(s,s.trying);
      const v=s.current;if(v&&VR.test(v)&&cmp(v,bundled)>0&&!(s.bad||[]).includes(v)){try{if(sha(fs.readFileSync(file(v)))===s.sha){running=v;if(s.ok!==v){s.trying=v;save(s)}return file(v)}}catch{}bad(s,v)}
      running=bundled;return path.join(appDir,'index.html')},
    booted(){const s=read();if(s.trying===running){delete s.trying;s.ok=running;save(s);for(const d of fs.readdirSync(root))if(VR.test(d)&&d!==running&&d!==s.current)fs.rmSync(path.join(root,d),{recursive:true,force:true})}},
    cancel(){const s=read();if(s.trying===running&&s.trying){delete s.trying;save(s)}},
    failed(){if(running===bundled)return false;bad(read(),running);return true},
    async check(){
      let b=base();if(!b)return {state:'off'};b=await fresh(b);
      const g=async(u,lim)=>{const r=await fetch(u,{cache:'no-store',signal:AbortSignal.timeout(120000)});if(!r.ok)throw new Error('HTTP '+r.status);if(+(r.headers.get('content-length')||0)>lim)throw new Error('size');const d=Buffer.from(await r.arrayBuffer());if(d.length>lim)throw new Error('size');return d};
      const m=JSON.parse((await g(b+'version.json?t='+Date.now(),65536)).toString('utf8')),s=read();
      if(!VR.test(m.version||'')||!HR.test(m.sha256||''))throw new Error('manifest');
      if(m.shell&&VR.test(m.shell)&&cmp(m.shell,shell)>0)return {state:'full',version:m.version};
      if(cmp(m.version,running)<=0)return {state:'latest',version:running};
      if((s.bad||[]).includes(m.version))return {state:'latest',version:running};
      if(!(s.current===m.version&&s.sha===m.sha256&&fs.existsSync(file(m.version)))){
        const d=await g(b+'index.html?v='+m.version,MAX);if(sha(d)!==m.sha256)throw new Error('sha256');
        fs.mkdirSync(path.dirname(file(m.version)),{recursive:true});fs.writeFileSync(file(m.version)+'.tmp',d);fs.renameSync(file(m.version)+'.tmp',file(m.version));s.current=m.version;s.sha=m.sha256;save(s)}
      return {state:'ready',version:m.version}}}};
