# ===== MOD MENU: także w jeździe, przycisk w menu Escape =====
sub('<button id="sset">Ustawienia</button>','<button id="sset">Ustawienia</button><button id="sdev">Mod menu</button>')
sub("$('squit').hidden=!window.desk;sysView('main')","$('squit').hidden=!window.desk;$('sdev').hidden=pvp||!playing&&!ride&&mode==='intro';sysView('main')")
a=s.index('function devList(){');b_=s.index('// ===== SAMOCHODY: powierzchnie z przekrojów')
s=s[:a]+s[a:b_].replace('DMENU','DM()').replace("DM()[DV.tab]","DM()[DV.tab%DM().length]")+s[b_:]
sub("if(pvp){tell('Menu deweloperskie działa tylko w kampanii');return true}DV.open=!DV.open;return true}","if(DV.open)DV.open=false;else devOpen();return true}")
sub("if(ride){keys[e.code]=true;if(e.repeat||rideKey(e))return}","if(ride){if(devKey(e))return;keys[e.code]=true;if(e.repeat||rideKey(e))return}")
sub("function devPeriod(p){","function devPeriod(p){if(ride){ridePeriod(p);return}")
sub("async function boot(){",rd('tools/ridemenu.js')+"async function boot(){")
sub("if(ride)rideFrame(dt,now);","if(ride){rideFrame(pvp?dt:dt*DEV.time,now);rideDev()}")
sub("Te*=c.pw??1","Te*=(c.pw??1)*(c===RC&&!pvp?DEV.cpow:1)")
sub("{let g=wGrip();if(g<1)for(let i=0;i<4;i++)su[i]*=g}","{let g=wGrip()*(c===RC&&!pvp?DEV.cgrip:1);if(g!==1)for(let i=0;i<4;i++)su[i]*=g}")
sub("c.clearRect(0,0,W,H)\n","c.clearRect(0,0,W,H);if(!pvp){if(DEV.stat){let q=renderer.info,[rc,rt]=DV.rc||[0,0];[`x ${RC.x.toFixed(1)}   z ${RC.z.toFixed(1)}   ${(RC.a*57.3).toFixed(0)}°`,`draw ${rc}   tri ${(rt/1e6).toFixed(2)}M   geo ${q.memory.geometries}`].forEach((t,i)=>label(RAW+t,W-14,60+i*18,12,dim,'right'))}if(DEV.nohud)return}\n",1)
