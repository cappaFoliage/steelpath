// Status gry na Discordzie: lokalne gniazdo programu Discord, bez hasła i bez tokenu.
const net=require('net'),ID=/^\d{17,20}$/,cut=s=>typeof s==='string'&&s.trim().length>1?s.trim().slice(0,120):undefined;
module.exports=()=>{
  let sock,ready=false,id='',act=null,sent='',at=0,timer,retry,buf=Buffer.alloc(0),dead=false,n=0;
  const write=(op,o)=>{const d=Buffer.from(JSON.stringify(o)),h=Buffer.alloc(8);h.writeInt32LE(op,0);h.writeInt32LE(d.length,4);sock.write(Buffer.concat([h,d]))};
  const again=()=>{clearTimeout(retry);if(!dead&&id)retry=setTimeout(()=>open(0),20000)};
  const drop=()=>{ready=false;sent='';clearTimeout(timer);timer=null;buf=Buffer.alloc(0);const s=sock;sock=null;s?.destroy()};
  function open(i){if(dead||sock||!id)return;if(i>9){again();return}
    const s=sock=net.connect('\\\\.\\pipe\\discord-ipc-'+i);let ok=false;
    s.on('connect',()=>{ok=true;write(0,{v:1,client_id:id})});s.on('error',()=>{});
    s.on('close',()=>{if(sock!==s)return;drop();if(ok)again();else open(i+1)});
    s.on('data',d=>{if(sock!==s)return;buf=Buffer.concat([buf,d]);while(buf.length>=8){const op=buf.readInt32LE(0),l=buf.readInt32LE(4);if(l<0||l>1048576){s.destroy();return}if(buf.length<8+l)return;
      let m={};try{m=JSON.parse(buf.toString('utf8',8,8+l))}catch{}buf=buf.subarray(8+l);
      if(op===3)write(4,m);else if(op===2){console.warn('discord:',m.message);s.destroy();return}else if(m.evt==='READY'){ready=true;flush()}else if(m.evt==='ERROR')console.warn('discord:',m.data?.message)}})}
  // Discord przyjmuje najwyżej 5 zmian na 20 sekund.
  function flush(){if(!ready||timer)return;const k=JSON.stringify(act);if(k===sent)return;const w=at+4500-Date.now();if(w>0){timer=setTimeout(()=>{timer=null;flush()},w);return}
    sent=k;at=Date.now();write(1,{cmd:'SET_ACTIVITY',args:{pid:process.pid,activity:act},nonce:String(++n)})}
  return {
    set(d){if(!d||typeof d!=='object'||!ID.test(d.id||''))return;const a={details:cut(d.details),state:cut(d.state)};if(Number.isFinite(d.start)&&d.start>0)a.timestamps={start:Math.floor(d.start)};
      if(Number.isInteger(d.size)&&d.size>0&&d.size<=16)a.party={id:'steel-path-'+process.pid,size:[d.size,Math.max(d.size,8)]};
      act=a;if(id!==d.id){id=d.id;if(sock)drop()}if(!sock)open(0);else flush()},
    stop(){dead=true;clearTimeout(retry);drop()}}};
