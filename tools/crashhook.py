# ===== PŁYNNOŚĆ PRZY ZDERZENIACH =====
_a=s.index("function nfDent(c,lx,lz,d){");_b=s.index("function nfFree(c){",_a);s=s[:_a]+rd('tools/crash.js')+s[_b:]
sub("greenery(now);fxUpload();mirror()","greenery(now);fxUpload();dentRun();mirror()")
# jednakowy kod = jeden wspólny shader, bez kompilowania od nowa dla każdego auta
sub("function patch(m,{u={},vp='',vn='',vb='',vw='',fp='',col='',rough='',nrm='',ao='',emi='',foli=false}){\nlet id='zs'+patchId++;m.onBeforeCompile=s=>{","const PKEY=new Map\nfunction patch(m,{u={},vp='',vn='',vb='',vw='',fp='',col='',rough='',nrm='',ao='',emi='',foli=false}){\nlet id='zs'+patchId++,ck=[vp,vn,vb,vw,fp,col,rough,nrm,ao,emi,+foli].join('\\u0001'),kn=PKEY.get(ck);if(kn===undefined)PKEY.set(ck,kn=PKEY.size);let bc=m.onBeforeCompile=s=>{")
sub("m.customProgramCacheKey=()=>id;return m}","m.customProgramCacheKey=()=>m.onBeforeCompile===bc?'zc'+kn+'|'+(m.userData.sn||0)+'|'+(m.userData.rim??'')+'|'+(m.userData.sss||''):id;return m}")
# shader iskier i dymu powstaje przy pierwszej klatce, a nie przy pierwszym uderzeniu
sub("if(fxMesh.geometry.instanceCount){renderer.setRenderTarget(RT.fog)","if(fxMesh.geometry.instanceCount||!fxMesh.userData.wm){fxMesh.userData.wm=1;renderer.setRenderTarget(RT.fog)")
sub("MOD[id]=D;for(let c of RALL)if(c===RC&&vMod(c.s,c.color)===id)rideCar()}","await modReady(D,id);MOD[id]=D;for(let c of RALL)if(c===RC&&vMod(c.s,c.color)===id)rideCar()}")
sub("renderer.compile(scene,camera);renderer.render(scene,camera);renderer.setRenderTarget(null);for(let p of","renderer.compile(scene,camera);for(let k in MOD)shBuild(modGroup(MOD[k],k));renderer.render(scene,camera);renderer.setRenderTarget(null);for(let p of")
# zgaszony reflektor świeci z mocą zero; usunięcie światła ze sceny kazałoby zbudować wszystkie shadery od nowa
sub("rideSpot.visible=!!nfLight&&!c.noLens","rideSpot.intensity=nfLight&&!c.noLens?(period===2?1150:1300):0")
