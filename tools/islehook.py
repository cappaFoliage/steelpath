# ===== WYSEPKI, SYGNALIZACJA, GĘSTOŚĆ RUCHU (2.21) =====
sub("// ---- sygnalizacja świetlna",rd('tools/isles.js')+"// ---- sygnalizacja świetlna")
sub("bigSigB(G)}","bigSigB(G);bigIsles()}")
_a=s.index("function bigSigB(G){");_b=s.index("// faza: 0 zielone",_a)
s=s[:_a]+r'''function bigSigB(G){let X=GEO;X.sigs=[];let dk=col(.02,.02,.02),ps=col(.2,.21,.21),bd=col(.62,.62,.58),cg=new T.CircleGeometry(.5,20);for(let [x,z] of X.sig||[]){let i=bigNear(x,z),N=NODES[i],t0=null;for(let [j] of N.e){let m=NODES[j],L=hypot(m.x-N.x,m.z-N.z)||1,tx=(N.x-m.x)/L,tz=(N.z-m.z)/L,lw=max(m.w,2.4),bk=max(N.w,3.5)+3,o=lw+.9,E=[[],[],[]],a=atan2(tx,-tz);t0||=[tx,tz]
// głowica: ciemna skrzynka z białą obwódką i trzy soczewki po 30 cm
let head=(px,y,pz)=>{G.at(px,y,pz,a);G.box(0,-.04,-.03,.62,1.34,.03,LAY.flat,bd);G.box(0,0,-.02,.54,1.26,.05,LAY.flat,dk);G.box(0,.06,.09,.38,1.14,.2,LAY.flat,dk);for(let q=0;q<3;q++)G.box(0,1.12-q*.37,.27,.34,.03,.2,LAY.flat,dk);for(let q=0;q<3;q++){let l=new T.Mesh(cg,new T.MeshBasicMaterial({color:0x111111}));l.scale.set(.29,.29,1);l.position.set(px-tx*.2,y+.99-q*.37,pz-tz*.2);l.rotation.y=atan2(-tx,-tz);scene.add(l);E[q].push(l)}}
let bx=N.x-tx*bk,bz=N.z-tz*bk,px=bx-tz*o,pz=bz+tx*o;[px,pz]=sqOut(px,pz);let y=geoH(px,pz),big=m.w>4||N.k===m.k&&m.w>3.4;G.at(px,y,pz,a);G.tube(0,-.4,0,big?.11:.07,big?.09:.07,big?6.6:3.9,LAY.metal,ps,10);head(px-tx*.12,y+2.3,pz-tz*.12);sgAdd({x:px,z:pz,w:.14,d:.14,rot:true,cos:1,sin:0,low:1})
// nad szeroką drogą druga głowica na wysięgniku
if(big){let r=o-lw*.35;G.at(px+tz*r/2,y+5.95,pz-tx*r/2,atan2(-tx,tz));G.box(0,0,0,r,.11,.11,LAY.metal,ps);head(px+tz*r-tx*.12,y+5.35,pz-tz*.12-tx*r)}
// linia zatrzymania na prawym pasie
G.at(0,0,0,0);let q=(u,v)=>{let X_=bx-tx*(1+u)-tz*v,Z=bz-tz*(1+u)+tx*v;return [X_,geoH(X_,Z)+.085,Z]};for(let k=0;k<4;k++){let v0=.2+(lw-.5)*k/4,v1=.2+(lw-.5)*(k+1)/4;G.poly([q(0,v0),q(0,v1),q(.45,v1),q(.45,v0)],[[0,0],[1,0],[1,1],[0,1]],LAY.flat,col(.62,.62,.6))}
X.sigs.push({i,j,ax:abs(tx*t0[0]+tz*t0[1])>.7?0:1,E})}}}
'''+s[_b:]
sub("s.E[i].material.color.setRGB(...([2,1,0][i]===p?q:[.03,.03,.03])))","s.E[i].forEach(l=>l.material.color.setRGB(...([2,1,0][i]===p?q:[.03,.03,.03]))))")
# gęstość ruchu: 0-100 %, domyślnie 35 %
sub("sens:100,inv:0}","sens:100,inv:0,traf:35}")
sub("function trafficStep(){if(racing())return;trafBlock();let P=ridePlayers();if(TRAF.length<(level<5?4:tier?GEO?16:10:6)&&","const trafMax=()=>Math.round((level<5?6:tier?GEO?18:14:8)*SET.traf/100)\nfunction trafficStep(){if(racing())return;trafBlock();let P=ridePlayers();if(TRAF.length>trafMax()){let k=0,m=-1;TRAF.forEach((c,i)=>{let d=min(...P.map(p=>dist(p,c)));if(d>m){m=d;k=i}});if(m>70||!SET.traf)carDrop(TRAF.splice(k,1)[0])}if(TRAF.length<trafMax()&&")
_f='<div class="fld"><label for="%s">Gęstość ruchu <span class="val trafv"></span></label><input type="range" id="%s" class="trafr" min="0" max="100" step="5"></div>'
sub('<div class="fld"><span class="lab">Tryb</span><div id="rcops"',_f%('trafa','trafa')+'<div class="fld"><span class="lab">Tryb</span><div id="rcops"')
sub('<label class="chk"><input type="checkbox" id="dynr">',_f%('trafb','trafb')+'\n<label class="chk"><input type="checkbox" id="dynr">')
sub("$('dynr').onchange=","{let l=[...document.querySelectorAll('.trafr')],f=()=>{for(let e of l)e.value=SET.traf;for(let e of document.querySelectorAll('.trafv'))e.textContent=SET.traf?SET.traf+'%':'0%'};for(let e of l)e.oninput=()=>{SET.traf=+e.value;f();saveSet()};f()}\n$('dynr').onchange=")
sub("rrW:b(RR)})","rrW:b(X.isr?.length?RR.concat(X.isr):RR)})")
# zachodzące na siebie nawierzchnie dostają różne wysokości (3 mm), inaczej migają
sub("function geoRoads(){","""function roadLz(){let C=16,M=new Map,near=[];RR.forEach((r,id)=>{r.lz=0;let S=near[id]=new Set;if(r.vd||GEO.pl&&r.p.some(q=>sqD(...q)<45))return;for(let i=1;i<r.p.length;i++){let [a,b]=r.p[i-1],[c,d]=r.p[i],n=max(1,Math.ceil(hypot(c-a,d-b)/4));for(let k=0;k<=n;k++){let x=a+(c-a)*k/n,z=b+(d-b)*k/n,I=Math.floor(x/C),J=Math.floor(z/C);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(let q of M.get((I+u)*1e5+J+v)||[])if(q[0]!==id&&hypot(q[1]-x,q[2]-z)<q[3]+r.w+1)S.add(q[0]);let key=I*1e5+J,l=M.get(key);l||M.set(key,l=[]);l.push([id,x,z,r.w])}}let u=0;for(let j of S)u|=1<<RR[j].lz;while(u>>r.lz&1&&r.lz<4)r.lz++})}
function geoRoads(){roadLz();""")
sub("r.k===2?.06:.05,jn,laneFl(r))","(r.k===2?.0615:.05)+r.lz*.003,jn,laneFl(r))")
sub("D.disc(n.x,n.z,n.w*1.03,.064,","D.disc(n.x,n.z,n.w*1.03,GEO.pl&&sqD(n.x,n.z)<45?.064:.077+(JN.indexOf(n)%3)*.002,")
sub("t,s,w,9,99,GEO.ch?2:1]),.07)","t,s,w,9,99,GEO.ch?2:1]),GEO.pl&&sqD(x,z)<45?.07:.086)")
sub("r.k===3?.04:r.k===5?.035:.025)","(r.k===3?.042:r.k===5?.036:.030)+(exI=(exI+1)%3)*.002)")
sub("function roadLz(){","let exI=0\nfunction roadLz(){")
sub(":r.k===10?","") if False else None
sub("q.k===10?(GEO.big?.022:.05):.03,[60,k,99,1])","q.k===10?(GEO.big?.022:.05):.022+(exI=(exI+1)%4)*.002,[60,k,99,1])")
# odległe wzgórza były ucinane na granicy zasięgu kamery
sub("new T.PerspectiveCamera(58,1,.18,7000)","new T.PerspectiveCamera(58,1,.18,7800)")
sub("geoH(X_,Z)+.085","geoH(X_,Z)+.095")
sub("let a=w.q[i-1],b=w.q[i],e=.16,A=w.ty","let a=w.q[i-1],b=w.q[i],e=.16+(w.lz??=(exI=(exI+1)%3)*.003),A=w.ty")
# ===== OBWODNICA Z NAGRANIA =====
sub("// ---- sygnalizacja świetlna",rd('tools/bypass.js')+"// ---- sygnalizacja świetlna")
sub("bigSigB(G);bigIsles()}","bigSigB(G);bigIsles();bigBypass()}")
sub("function geoRoads(){roadLz();","function geoRoads(){hwyMark();roadLz();")
sub("function laneFl(r){","function laneFl(r){if(r.hs)return 18;")
sub("let w=min(A.w,B.w);if(e&&(e[3]||e[2]))","if(A.hs&&B.hs)return 1.9;let w=min(A.w,B.w);if(e&&(e[3]||e[2]))")
# podwójna linia, krawędź i zakreskowane pobocze
sub("lm=max(lm,ed*sg(ax-(W>5.4?W-2.:W-.35),.07));","if(vR.w>17.5&&vR.w<19.){float sY=vQ.y+sign(vQ.x)*37.,dbl=step(mod(vQ.y,430.),250.);lm=mix(sg(ax,.065)*ds(vQ.y,9.,3.),sg(ax-.14,.065),dbl);float hz=step(mod(sY,610.),470.);lm=max(lm,sg(ax-3.75,.12));lm=max(lm,hz*step(3.75,ax)*step(ax,W-.35)*ds(vQ.y*sign(vQ.x)+ax*1.7,2.4,.75));lm=max(lm,(1.-hz)*sg(ax-(W-.4),.05)*.8);}else lm=max(lm,ed*sg(ax-(W>5.4?W-2.:W-.35),.07));")
# wysoka, złota trawa na skarpach
sub("for(let r of [...X.rrW||RR,...X.ex])if(r.k!==6){g.strokeStyle='#e00000'","if(GEO.big)for(let r of X.rrW||RR)if(r.hw){g.strokeStyle='#0000a0';g.lineWidth=r.w*2+34;g.lineCap='butt';g.beginPath();r.p.forEach(q=>g.lineTo(...q));g.stroke();g.lineCap='round'}\nfor(let r of [...X.rrW||RR,...X.ex])if(r.k!==6){g.strokeStyle='#e00000'")
# czerwony przejazd rowerowy przy przejściach na obwodnicy
sub("GEO.pl&&sqD(x,z)<45?.07:.086)","GEO.pl&&sqD(x,z)<45?.07:.086);if(GEO.big){let q=RR.find(r=>r.hw&&!r.vd&&r.p.some((p,i)=>i&&onSeg(r.p[i-1],p,x,z)[1]<2.5));if(q){let g=RR.filter(isRing).map(r=>r.p[0]).sort((a,b)=>hypot(a[0]-x,a[1]-z)-hypot(b[0]-x,b[1]-z))[0],s0=g&&(g[0]-x)*tx+(g[1]-z)*tz>0?-1:1;D.add([[s0*1.95,-w],[s0*4.6,-w],[s0*4.6,w],[s0*1.95,w]].map(([s,t])=>[x+tx*s-tz*t,z+tz*s+tx*t,t,s,w,12,99,5]),.084)}}")
sub("c=mix(vec3(.24,.075,.045),vec3(.28,.09,.055),n1)*(.85+.3*n2);rRo=.9;","c=vR.w>4.?mix(vec3(.38,.045,.035),vec3(.44,.06,.045),n1)*(.8+.35*n2):mix(vec3(.24,.075,.045),vec3(.28,.09,.055),n1)*(.85+.3*n2);rRo=.9;")
# rondo na obwodnicy ma dwa pasy, tak jak dojazdy do niego
sub("tl:M.tl[h[6]]||'',bi:h[7],p}));","tl:M.tl[h[6]]||'',bi:h[7],p}));for(let r of E.rr)if(/46/.test(r.n)&&isRing(r)&&r.p.length>8)r.w=max(r.w,3.6);")
sub("r.w<5&&/[a-z]{3}/.test(r.n)","r.w<5&&/[a-z]{3}|46/.test(r.n)")
sub("if(r.hs)return 18;","if(r.hs)return 18;if(GEO.big&&isRing(r)&&r.w>3.5&&/46/.test(r.n))return 22;")
sub("lm*=off*(.62","lm*=max(off,step(21.,vR.w))*(.62")
sub("while(u>>r.lz&1&&r.lz<4)r.lz++})}","while(u>>r.lz&1&&r.lz<4)r.lz++});if(GEO.big){HRN=new Set;for(let r of RR)if(isRing(r)&&r.w>3.5&&/46/.test(r.n)){r.lz=5;for(let p of r.p)HRN.add(Math.round(p[0])+','+Math.round(p[1]))}}else HRN=null}")
sub("let exI=0\n","let exI=0,HRN=null\n")
sub("for(let n of JN)D.disc(n.x,n.z,n.w*1.03,GEO.pl","for(let n of JN)if(!HRN?.has(Math.round(n.x)+','+Math.round(n.z)))D.disc(n.x,n.z,n.w*1.03,GEO.pl")
