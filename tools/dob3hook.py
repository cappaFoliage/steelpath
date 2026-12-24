# ===== DOBRODZIEŃ 3: mapa 9, złożona z map 6 i 8 =====
sub("async function boot(){",rd('tools/dob3.js')+"async function boot(){")
# --- mapa 8 w dowolnym położeniu: środek świata z WX, WZ
sub("function bigParse(){let {M,p:D}=BIGD,","function bigParse(l=8){[BOX,BOZ,BOY]=l===9?[-169,-212,-24]:[0,0,0];let {M,p:D}=l===9?d3Src(BIGD):BIGD,")
sub("H[k]=q[k]/50}\nGOX=GOZ=0;let E={l:8,ws:M.ws,wd:M.ws,wx:0,wz:0,","H[k]=q[k]/50+BOY}\nGOX=GOZ=0;let E={l,ws:M.ws,wd:M.ws,wx:BOX,wz:BOZ,")
sub("c:M.ws/(g-1),...GX[8],","c:M.ws/(g-1),...GX[l],")
sub("[p[0],p[1],[0,0],p[3]]:p)","[p[0],p[1],[BOX,BOZ],p[3]]:p)")
sub("p.push([a[i]/10,a[i+1]/10]);o.push(f(H,p))}return o}\nfunction bigParse","p.push([a[i]/10+BOX,a[i+1]/10+BOZ]);o.push(f(H,p))}return o}\nfunction bigParse")
sub("E.wat=bigLines(D.wat,1,(h,p)=>({y:h[0]/100,p","E.wat=bigLines(D.wat,1,(h,p)=>({y:h[0]/100+BOY,p")
i=s.index("function bigParse(");j=s.index("function bigDitch(",i);q=s[i:j]
for a,b in [("({x:q[0]/10,z:q[1]/10,","({x:q[0]/10+BOX,z:q[1]/10+BOZ,"),("B.p=R(n,2).map(q=>[q[0]/10,q[1]/10])","B.p=R(n,2).map(q=>[q[0]/10+BOX,q[1]/10+BOZ])"),("E.tr.push([a[i]/10,a[i+1]/10,","E.tr.push([a[i]/10+BOX,a[i+1]/10+BOZ,"),
 ("bigWalk(E);","if(l===9)M=d3Mix(E,M);bigWalk(E);if(l===9){sqStreet(E);vdInit(E);tcWalk({bld:E.bld,rr:E.rr.filter(r=>/^(Lubliniecka|Plac Wolności|Piastowska)$/.test(r.n))})}"),
 ("for(let [x,z,w,h] of M.towers){x/=10;z/=10;","if(l===9)E.towers=GX[6].towers.filter(t=>E.d3.at(t.x,t.z)).map(t=>({...t}));for(let [x,z,w,h] of M.towers){x/=10;z/=10;if(l===9&&(E.d3.at(x,z)||E.d3.sp.some(q=>hypot(q[0]-x,q[1]-z)<30)))continue;"),
 ("hypot(t.x+169-x,t.z+212-z)<16","hypot(t.x+169+BOX-x,t.z+212+BOZ-z)<16"),
 ("if(window.__dbg)E.Hr=E.H.slice();roadFlat(E);bgPost(E);return E}","if(window.__dbg)E.Hr=E.H.slice();if(l===9){d3Deck(E);vdPre(E);roadFlat(E);roadFlat(E);let H0=E.H.slice();vdPost(E);vdFlat(E,H0);bgPost(E);lakeCarve(E);d3Creek(E);return E}roadFlat(E);bgPost(E);return E}")]:
    n=q.count(a);assert n==(2 if a.startswith('({x:') else 1),(n,a);q=q.replace(a,b)
s=s[:i]+q+s[j:]
sub("GOX=(O.wx||0)+OFS[0];GOZ=(O.wz||0)+OFS[1];","GOX=(O.wx||0)+OFS[0]+BOX;GOZ=(O.wz||0)+OFS[1]+BOZ;")
sub("if(l===8)return GCACHE[l]=bigParse();","if(l>7)return GCACHE[l]=bigParse(l);")
i=s.index("// ===== DUŻA MAPA (8)");j=s.index("async function boot(){",i);q=s[i:j]
def rp(a,b,n=1):
    global q
    assert q.count(a)==n,(q.count(a),a);q=q.replace(a,b)
rp("P[k]=a*C-BHW;","P[k]=a*C-BHW+WX;");rp("P[k+2]=b*C-BHW;","P[k+2]=b*C-BHW+WZ;")
rp("V(i0*C-BHW+hs,(lo+hi)/2,j0*C-BHW+hs)","V(i0*C-BHW+WX+hs,(lo+hi)/2,j0*C-BHW+WZ+hs)")
rp("x=i*5-BHW,z=j*5-BHW","x=i*5-BHW+WX,z=j*5-BHW+WZ")
rp("Math.floor((t.x0+BHW)/10),j0=Math.floor((t.z0+BHW)/10)","Math.floor((t.x0+BHW-WX)/10),j0=Math.floor((t.z0+BHW-WZ)/10)")
rp("x=I*10-BHW+rn()*10,z=J*10-BHW+rn()*10;","x=I*10-BHW+WX+rn()*10,z=J*10-BHW+WZ+rn()*10;")
rp("x=i*20-BHW,z=j*20-BHW","x=i*20-BHW+WX,z=j*20-BHW+WZ")
rp("LV[8].spawn","LV[level].spawn",2)
rp("hypot(x,z)>BGR","hypot(x-WX,z-WZ)>BGR",q.count("hypot(x,z)>BGR"))
rp("hypot(...v)>BGR+90","hypot(v[0]-WX,v[1]-WZ)>BGR+90")
rp("hypot(m[0][0],m[0][1])>BGR","hypot(m[0][0]-WX,m[0][1]-WZ)>BGR")
rp("hypot(...r.p[0])>BGR","hypot(r.p[0][0]-WX,r.p[0][1]-WZ)>BGR")
rp("hypot(cx,cz)>BGR","hypot(cx-WX,cz-WZ)>BGR")
rp("r=o?hypot(o.x,o.z):0;if(r>BGR-12){o.x*=(BGR-12)/r;o.z*=(BGR-12)/r;","r=o?hypot(o.x-WX,o.z-WZ):0;if(r>BGR-12){o.x=WX+(o.x-WX)*(BGR-12)/r;o.z=WZ+(o.z-WZ)*(BGR-12)/r;")
rp("if(!(at(x,z)&11))L.push(","if(!(at(x,z)&11)&&!(GEO.pl&&d3Ban(x,z,h>4?6.5:5)))L.push(")
rp("if(!BS)return;{let n=","if(!BS||sqBan(x,z,h>4?6.5:5))return;{let n=")
rp("if(at(xm,zm)&11||at(x0,z0)&9||at(x1,z1)&9)continue;if(k.t===2)","if(at(xm,zm)&11||at(x0,z0)&9||at(x1,z1)&9||GEO.pl&&(yardIn(xm,zm)||sqBan(xm,zm,8)))continue;if(k.t===2)")
s=s[:i]+q+s[j:]
sub("c.arc(-cx*z,-cz*z,BGR*z,0,7)","c.arc((WX-cx)*z,(WZ-cz)*z,BGR*z,0,7)");sub("if(hypot(...p)<BGR)label(","if(hypot(p[0]-WX,p[1]-WZ)<BGR)label(")
sub("hypot(NODES[i].x,NODES[i].z)<260","hypot(NODES[i].x-WX,NODES[i].z-WZ)<260")
# --- oba rodzaje wiaduktów naraz
sub("(GEO.big?bgAt(x,z):GEO.vd?.length?vdAt(x,z):null)??geoH(x,z)","(GEO.big?bgAt(x,z):null)??(GEO.vd?.length?vdAt(x,z):null)??geoH(x,z)")
# --- słupy i ogródki z mapy 6 tylko tam, gdzie nie ma danych z mapy 8; fasady tylko na domach z nagrań
sub("function townBuild(put,at){if(!GEO?.pl)return;","function townBuild(put,at){if(!GEO?.pl||GEO.big)return;")
sub("const fcNear=B=>B.fcn??=!!GEO.pl&&","const fcNear=B=>B.fcn??=!!GEO.pl&&!(GEO.big&&!B.d6)&&")
sub("(E.l===6?70:26)","(E.l===6||E.l===9?70:26)")
# --- rejestracja
sub("for(let l of [6,7,8]){HK[l]=7;","for(let l of [6,7,8,9]){HK[l]=7;")
sub("(level===8?9:level<5?level+3:level-5)*100","(level>7?level+1:level<5?level+3:level-5)*100")
sub("BLD.length>0||level===8&&!ride","BLD.length>0||level>7&&!ride")
sub("[0,1,3,2],[0,1,3,2],[0,1,3,2]][level]","[0,1,3,2],[0,1,3,2],[0,1,3,2],[0,1,3,2]][level]")
sub("[5,6,7,8].forEach((l,i)=>{missions[l][0]=N[i]","[5,6,7,8,9].forEach((l,i)=>{missions[l][0]=N[i]")
sub("GUGiK.'],N=['Miasto i obwodnica','Dobrodzień','Hochdorf','Dobrodzień 2']","GUGiK.','Rynek, Lubliniecka i zalew z nagrań oraz okolica w promieniu 5 km. Rozbij 6 wozów i zajmij rynek. Dane mapy: © OpenStreetMap contributors, GUGiK.'],N=['Miasto i obwodnica','Dobrodzień','Hochdorf','Dobrodzień 2','Dobrodzień 3']")
sub("const RMAPS=[0,1,2,3,4,5,6,7,8]","const RMAPS=[0,1,2,3,4,5,6,7,8,9]")
sub("[10,-119],[-83,48],[-160,-89]]}}","[10,-119],[-83,48],[-160,-89]]},\n9:{c:[-169,-212],h:520,hill:[-88,-200],lv:{spawn:[-13,329],goal:[-88,-200]},foes:[[-25,131],[-214,1],[-84,-21],[-159,-331],[-252,-164],[-329,-301]]}}")
_n=s.count("level==8?");assert _n>=2,_n;s=s.replace("level==8?","level==9?")
_n=s.count("(level+1)%9");assert _n==2,_n;s=s.replace("(level+1)%9","(level+1)%10")
s=s.replace('<option value="8" class="raw">Dobrodzień 2</option>','<option value="8" class="raw">Dobrodzień 2</option><option value="9" class="raw">Dobrodzień 3</option>')
assert s.count('<option value="9" class="raw">')>=4
sub("[-88,-200],[-34,670],[30,0]]","[-88,-200],[-34,670],[30,0],[-88,-200]]")
sub("await bigLoad();","await bigLoad();GEOJ[9]=GEOJ[8];")
# --- wieżyczka na dachu ratusza należy do kafla z budynkiem i spada razem z nim
sub("b=t.up?nearB(t.x,t.z)?.ds?.[0]:null;if(t.up){","b=t.up?nearB(t.x,t.z)?.ds?.[0]:null;if(t.up&&X.big){let q=nearB(t.x,t.z);if(q)q.tw=t;else gTower(G,t)}else if(t.up){")
sub("if(BS.rd){fn();return null}","let tw=()=>{fn();if(B.tw&&o.rs?.[0]===B.rc[0])gTower(G,B.tw)};if(BS.rd){tw();return null}")
sub("b.signs=null;fn();b.rg=","b.signs=null;tw();b.rg=")
# --- mapa 6 potrzebna tu tylko dla budynków, zieleni i dróg: bez liczenia jej terenu
sub("E.pad=[9e4,9e4,9e4,9e4];if(l===6){parkCarve(E);","E.pad=[9e4,9e4,9e4,9e4];if(l===6&&D3L){sqFix(phFix(lmFix(E)));return E}if(l===6){parkCarve(E);")
sub("GCACHE[6]=null;let gx=GOX,gz=GOZ,A=geoParse(6);GCACHE[6]=c6;","GCACHE[6]=null;D3L=1;let gx=GOX,gz=GOZ,A=geoParse(6);D3L=0;GCACHE[6]=c6;")
sub("let BOX=0,BOZ=0,BOY=0","let BOX=0,BOZ=0,BOY=0,D3L=0")
