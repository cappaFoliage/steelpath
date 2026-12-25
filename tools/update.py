# wyraźny wynik sprawdzania aktualizacji, ponowna próba po błędzie, częstsze sprawdzanie w menu
i=s.index("async function checkUpdate(quiet){");j=s.index("\nif(window.desk?.ver)desk.ver()",i)
s=s[:i]+"""let updBusy=false
async function checkUpdate(quiet){let t=$('updt'),b=$('updb');if(updBusy||b.className==='go')return;updBusy=true;if(!quiet){t.textContent='Sprawdzam aktualizacje…';b.disabled=true}
let r=null;try{let w=quiet?0:new Promise(k=>setTimeout(k,600));r=await desk.check();if(r?.state==='error'){await new Promise(k=>setTimeout(k,2500));r=await desk.check()}await w}catch(e){console.warn(e)}
updBusy=false;b.disabled=false
if(r?.state==='ready'){t.textContent='Aktualizacja gotowa: '+r.version;b.textContent='Uruchom ponownie';b.className='go';b.onclick=()=>desk.restart()}
else if(r?.state==='full')t.textContent='Ta aktualizacja wymaga pobrania całej gry od nowa.'
else if(!quiet)t.textContent=r?.state==='latest'?'Masz najnowszą wersję. Sprawdzono o '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'}):'Nie udało się sprawdzić aktualizacji.'}"""+s[j:]
sub("checkUpdate(true)},18e5)","checkUpdate(true)},3e5)")
