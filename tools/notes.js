// ===== UWAGI GŁOSOWE (F8): głos, miejsce i zdjęcia w jednym folderze na tym komputerze =====
const UW={on:false,busy:false,t:0,say:0,shot:false,n:0,k:0,floor:.004,last:-9,log:-9,lv:0,idx:null,cv:document.createElement('canvas')}
const uwHas=()=>typeof desk!=='undefined'&&!!desk.note,uwSay=(t,cls,ms)=>{let e=$('uw');e.className=cls||'';e.hidden=false;e.querySelector('span').textContent=t;clearTimeout(UW.to);if(ms)UW.to=setTimeout(()=>{if(!UW.on)e.hidden=true},ms)}
const uwKey=()=>codeName(kbOf('gen','F8'))
async function uwStart(){if(UW.busy||UW.on)return;UW.busy=true;let S=null,A=null
try{if(!uwHas()){uwSay('Uwagi głosowe działają dopiero po zainstalowaniu nowej wersji gry.','bad',6e3);return}
uwSay('Włączam mikrofon','')
try{S=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}})}catch(e){uwSay('Nie ma dostępu do mikrofonu. Sprawdź go w ustawieniach prywatności Windows.','bad',8e3);return}
A=new AudioContext({sampleRate:16000});let u=URL.createObjectURL(new Blob(["registerProcessor('uw',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(4096);this.n=0}process(i){let c=i[0][0];if(c)for(let v of c){this.b[this.n++]=v;if(this.n===4096){this.port.postMessage(this.b.slice());this.n=0}}return true}})"],{type:'text/javascript'}))
await A.audioWorklet.addModule(u);URL.revokeObjectURL(u);if(!await desk.note({op:'start'}))throw Error('folder')
Object.assign(UW,{on:true,S,A,t:0,say:0,n:0,k:0,floor:.004,last:-9,log:-9,lv:0,mark:0})
UW.src=A.createMediaStreamSource(S);UW.nd=new AudioWorkletNode(A,'uw',{numberOfOutputs:0});UW.nd.port.onmessage=e=>uwPcm(e.data);UW.src.connect(UW.nd);S.getAudioTracks()[0].onended=()=>uwStop('Mikrofon został odłączony. Nagranie jest zapisane.')
uwSay('','rec')}catch(e){console.warn('uwagi',e);S?.getTracks().forEach(t=>t.stop());A?.close();UW.on=false;uwSay('Nie udało się zacząć nagrywania.','bad',6e3)}finally{UW.busy=false}}
function uwPcm(f){if(!UW.on)return;let o=new Int16Array(f.length),q=0;for(let i=0;i<f.length;i++){let v=clamp(f[i],-1,1);o[i]=v*32767;q+=v*v}q=Math.sqrt(q/f.length);UW.t+=f.length/16000;UW.lv=q;UW.floor+=(min(q,.05)-UW.floor)*(q<UW.floor?.2:.004)
desk.note({op:'wav',d:new Uint8Array(o.buffer)})
if(q>max(.006,UW.floor*2.6)){if(UW.t-UW.say>1.6){UW.n++;UW.shot=true}else if(UW.t-UW.last>5)UW.shot=true;UW.say=UW.t}}
async function uwStop(t){if(!UW.on)return;UW.on=false;UW.S.getTracks().forEach(x=>{x.onended=null;x.stop()});UW.A.close();try{await desk.note({op:'end'})}catch{}uwSay(t||'Nagranie zapisane na tym komputerze. Napisz do Claude: gotowe.','',9e3)}
// na co patrzy kamera: budynek albo punkt na ziemi
function uwAim(){let o=camera.position,d=new T.Vector3;camera.getWorldDirection(d);let L=400,b=null;if(level>=5){L=geoTrace(o,d,400);b=geoTrace.b}for(let t=2;t<L;t+=t<60?1:4)if(o.y+d.y*t<height(o.x+d.x*t,o.z+d.z*t)){L=t;b=null;break}return L>=400?null:{x:+(o.x+d.x*L).toFixed(1),z:+(o.z+d.z*L).toFixed(1),d:Math.round(L),...(b?{b:[+b.x.toFixed(1),+b.z.toFixed(1),+(b.w*2).toFixed(1),+(b.d*2).toFixed(1),b.b?.i??b.b?.id??null]}:{})}}
function uwRow(img){let r={t:+UW.t.toFixed(2)};if(img)r.img=img;if(playing||live()){let p=ride?RC:me;Object.assign(r,{m:level,mapa:missions[level]?.[0],x:+p.x.toFixed(1),z:+p.z.toFixed(1),a:Math.round(p.a*57.3),v:Math.round((ride?hypot(p.vx||p.u||0,p.vz||p.v||0):speed)*3.6),ride:+ride});if(level>5&&GEO?.rr){if(UW.idx?.g!==GEO)UW.idx={g:GEO,f:tcIdx(GEO)};let n=UW.idx.f(p.x,p.z);if(n&&n[0]<25)r.ul=n[3].n||''}try{r.cel=uwAim()}catch{}}desk.note({op:'log',s:JSON.stringify(r)})}
// woła pętla gry zaraz po narysowaniu klatki, więc obraz jest jeszcze w pamięci karty
function uwFrame(){if(!UW.on)return
if(UW.shot){UW.shot=false;UW.last=UW.t;let g=renderer.domElement,v=UW.cv,w=960,h=Math.round(960*g.height/g.width);if(v.width!==w||v.height!==h){v.width=w;v.height=h}let q=v.getContext('2d');q.drawImage(g,0,0,w,h);if(c.canvas.width)q.drawImage(c.canvas,0,0,w,h);let k=++UW.k;uwRow(k);v.toBlob(async b=>{if(b&&UW.on)desk.note({op:'img',k,d:new Uint8Array(await b.arrayBuffer())})},'image/jpeg',.8)}
else if(UW.t-UW.log>.5){UW.log=UW.t;uwRow()}
let s=Math.floor(UW.t);if(s!==UW.sec||lang!==UW.lg){UW.sec=s;UW.lg=lang;uwSay(tr('Nagrywam uwagi')+' '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+'   '+uwKey()+': '+tr('koniec'),'rec')}
$('uw').firstElementChild.style.transform='scale('+(1+min(1.2,UW.lv*14)).toFixed(2)+')'}
window.addEventListener('keydown',e=>{if(e.code!==(live()?'F8':kbOf('gen','F8'))||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName))return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)UW.on?uwStop():uwStart()})
