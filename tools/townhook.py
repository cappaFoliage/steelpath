# ===== CAŁE MIASTO JAK LUBLINIECKA =====
sub("// rodzaj jezdni: za miastem podwójna",rd('tools/town.js')+"// rodzaj jezdni: za miastem podwójna")
sub("const streetTy=p=>!GEO?.pl?2:p[0]>606&&p[0]<985?2.2:p[0]<=606&&p[0]>215?2.4:2","const streetTy=p=>!GEO?.pl?2:lubl(p[0],p[1])?p[0]>606&&p[0]<985?2.2:p[0]<=606&&p[0]>215?2.4:2:GEO.nr(p[0],p[1])?2.4:2")
sub("r.n==='Lubliniecka'?streetTy:2:5","GEO.pl?streetTy:2:5")
sub("streetWalk(w,(a.i[0]+b.i[0])/2)","streetWalk(w,(a.i[0]+b.i[0])/2,a,b)")
sub("const streetWalk=(w,x)=>GEO?.pl&&","const streetWalk=(w,x,a,b)=>GEO?.pl&&!lubl(a.i[0],a.i[1])?townDrive(w,a,b)?4:3:GEO?.pl&&")
sub("streetBuild(put,at);lakeBuild(put,at);","streetBuild(put,at);townBuild(put,at);lakeBuild(put,at);")
sub("function streetBase(G,B,q){let k=B.lm?.bs;","function streetBase(G,B,q){let k=B.lm?.bs||(GEO?.pl&&B.c===1&&!B.lm&&B.id%5<2?[1,B.id%5?0x6b6862:0x8a4a38,.35+B.id%3*.12]:0);")
sub("let m=g.y?YD.m:YD.m2,x=m.geometry.index;for(let [a,b] of g.rg){","let m=g.m||(g.y?YD.m:YD.m2),x=m.geometry.index;for(let [a,b] of [...g.rg,...(g.also||[]).map(q=>q[1])]){")
sub("if(!o.hp||o.wait||o.x<210||o.x>900||o.z>-240)continue;let T_=null","if(!o.hp||o.wait)continue;let T_=null")
# teren w kawałkach: rysuje się tylko to, co widać
sub("ground.receiveShadow=true;scene.add(ground);farLand()","ground.receiveShadow=true;if(GEO)groundCut(g);scene.add(ground);farLand()")
sub("function staTrees(){","""function groundCut(g){let gn=GEO.gn,gr=GEO.gr||gn,C=84,a=g.attributes,ix=g.index.array,P=a.position;for(let j0=0;j0<gr-1;j0+=C)for(let i0=0;i0<gn-1;i0+=C){let i1=min(gn-1,i0+C),j1=min(gr-1,j0+C),I=new Uint32Array((i1-i0)*(j1-j0)*6),n=0,lo=1e9,hi=-1e9;for(let j=j0;j<j1;j++){let k=(j*(gn-1)+i0)*6,m=(i1-i0)*6;I.set(ix.subarray(k,k+m),n);n+=m;for(let i=i0;i<=i1;i++){let y=P.getY(j*gn+i);lo=min(lo,y);hi=max(hi,y)}}let q=new T.BufferGeometry;for(let k in a)q.setAttribute(k,a[k]);q.setIndex(new T.BufferAttribute(I,1));let k0=j0*gn+i0,k1=j1*gn+i1,c=V((P.getX(k0)+P.getX(k1))/2,(lo+hi)/2,(P.getZ(k0)+P.getZ(k1))/2);q.boundingSphere=new T.Sphere(c,hypot(P.getX(k1)-c.x,(hi-lo)/2+2,P.getZ(k1)-c.z));let o=new T.Mesh(q,ground.material);o.receiveShadow=true;o.userData.own=1;scene.add(o)}
g.setIndex([0,1,gn]);g.boundingSphere=new T.Sphere(V(0,-1e5,0),1)}
function staTrees(){""")
# tablice sąsiednich miejscowości
sub("for(let [x,z] of X.signs){","for(let [x,z,,tn,cx,cz] of X.signs){")
sub("if(tx*-n.x+tz*(X.ch?700-n.z:-200-n.z)<0)","if(tx*((cx??0)-n.x)+tz*((cz??(X.ch?700:-200))-n.z)<0)")
sub("SI.push({t:X.town,x:px","SI.push({t:tn||X.town,x:px")
sub("[-18,860,0]],","[-18,860,0],[-2990,653,0,'Błachów',-2400,460],[-1950,233,0,'Błachów',-2400,460],[-1840,-505,0,'Ligota Dobrodzieńska',-2700,-560],[-3320,-590,0,'Ligota Dobrodzieńska',-2700,-560]],")
# płoty także przy ulicach bez chodnika (wsie)
sub("for(let f of X.fen){let k=f.k===2?","""if(X.pl)for(let r of RR){if(!r.n||/^\\d/.test(r.n)||r.o)continue;for(let sd of [1,-1]){let L=[];for(let i=1;i<r.p.length;i++){let [a,b]=r.p[i-1],[c,d]=r.p[i],l=hypot(c-a,d-b)||1,tx=(c-a)/l,tz=(d-b)/l,o=r.w+2.7;for(let t=0;t<l;t+=2.3)L.push([a+tx*t-tz*sd*o,b+tz*t+tx*sd*o,-tz*sd,tx*sd])}
for(let i=1;i<L.length;i++){let [x,z,nx,nz]=L[i],p=L[i-1];if(lubl(x,z)||hypot(p[0]-x,p[1]-z)>4.5||at(x,z)&11||at(x-nx*1.6,z-nz*1.6)&2)continue;let b=null,m=25;for(let e of rideHouses(x,z)){let D=hypot(e.x-x,e.z-z);if(D<m&&(e.x-x)*nx+(e.z-z)*nz>2){m=D;b=e}}if(!b||b.c>2||b.A>330)continue;let k=fk.get(b);if(!k)fk.set(b,k=FK());if(!k.t)continue;if(abs((x-b.x)*-nz+(z-b.z)*nx-3.5)<2)continue;fenc([p[0],p[1]],[x,z],k)}}}
for(let f of X.fen){let k=f.k===2?""")
sub("if(!ride_&&k.t!==2){if(inCity(xm,zm,60))TF.push([x0,z0,atan2(-uz,ux)]);continue}","let GS=null,gi=0,gc=null;if(!ride_&&k.t!==2){if(inCity(xm,zm,60)){TF.push([x0,z0,atan2(-uz,ux)]);continue}if(!X.pl)continue;gc=townCh(xm,zm);GS=G;G=gc.G;gi=G.I.length}")
sub("if(k.t!==2)sgAdd({x:xm,z:zm,w:l/2,d:.14,rot:true,cos:ux,sin:uz,low:1})}}","if(k.t!==2){let o={x:xm,z:zm,w:l/2,d:.14,rot:true,cos:ux,sin:uz,low:1};sgAdd(o);if(GS){gc.S.push({rg:[[gi,G.I.length]],s:o,up:true,h:1.2});G=GS}}}}")
sub("let TF=[],fenc=","TCH=new Map;let TF=[],fenc=")
sub("function yardStep(){if(!YD.m||!GEO?.pl||level<5||ride_)return;","""// odcinki płotów w siatce co 24 m, żeby nie przeglądać całego miasta w każdej klatce
function segNear(x,z){if(YD.gn!==YD.seg||YD.gc!==YD.seg.length){YD.gn=YD.seg;YD.gc=YD.seg.length;YD.gm=new Map;for(let g of YD.seg){let k=Math.floor(g.s.x/24)*1000+Math.floor(g.s.z/24),l=YD.gm.get(k);l?l.push(g):YD.gm.set(k,[g])}}let o=[],i=Math.floor(x/24),j=Math.floor(z/24);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){let l=YD.gm.get((i+a)*1000+j+b);if(l)o.push(...l)}return o}
function yardStep(){if(!YD.m||!GEO?.pl||level<5||ride_)return;""")
sub("for(let g of YD.seg){if(!g.up||abs(g.s.x-o.x)>9","for(let g of segNear(o.x,o.z)){if(!g.up||abs(g.s.x-o.x)>9")
sub("for(let g of YD.seg)if(g.up&&abs(g.s.x-x)<9","for(let g of segNear(x,z))if(g.up&&abs(g.s.x-x)<9")
sub("traps:[[-160,-960],[-600,-1262]","traps:[[-2617,515],[1887,-787],[-2600,250],[-160,-960],[-600,-1262]")
sub("gar:[[92,682],[-190,-1180],[-760,-55],[187,-300]],","gar:[[92,682],[-190,-1180],[-760,-55],[187,-300],[-2900,608],[1750,-760],[-2721,-656]],")
sub("[199,1221],[476,1188],[730,1141]]}],","[199,1221],[476,1188],[730,1141]]},{id:'d5',name:'Wielka obwodnica',laps:1,win:9000,pts:[[-190,-1230],[-911,-1219],[-1308,-952],[-1950,-40],[-2600,300],[-3250,650],[-2907,608],[-2088,346],[-1300,100],[-661,-104],[-446,-250],[-140,-740]],closed:1}],")
# ===== PŁYNNOŚĆ =====
# dalekie drzewa poza kadrem nie trafiają do karty; wysyłana jest tylko użyta część buforów
sub("let c=TREE[t.k];A.iP.setXYZW(n,","if(d>140&&!all&&dx*fx+dz*fz<d*vc)continue;let c=TREE[t.k];A.iP.setXYZW(n,")
sub("fx/=fl;fz/=fl\nfor(let t of trees){","fx/=fl;fz/=fl;let vc=cos(min(PI,Math.atan(Math.tan(camera.fov*PI/360)*camera.aspect)+.32))\nfor(let t of trees){")
sub("imp.geometry.instanceCount=n;for(let k in A)if(k[0]==='i')A[k].needsUpdate=true\nfor(let k in treeInst)","imp.geometry.instanceCount=n;for(let k in A)if(k[0]==='i'){A[k].clearUpdateRanges();if(n)A[k].addUpdateRange(0,n*A[k].itemSize);A[k].needsUpdate=true}\nfor(let k in treeInst)")
sub("I.b.instanceMatrix.needsUpdate=I.l.instanceMatrix.needsUpdate=true;I.l.instanceColor.needsUpdate=true}","for(let [q,z] of [[I.b.instanceMatrix,16],[I.l.instanceMatrix,16],[I.l.instanceColor,3]]){q.clearUpdateRanges();if(I.n)q.addUpdateRange(0,I.n*z);q.needsUpdate=true}}")

# drzewa blisko idą na początek listy: tylko one rzucają cień; bardzo dalekie co drugie, a na końcu co czwarte
sub("if(d>140&&!all&&dx*fx+dz*fz<d*vc)continue;let c=TREE[t.k];","if(d>140&&!all&&dx*fx+dz*fz<d*vc)continue;if(!all&&d>1400){let q=t.a*997&3;if(q&1||d>2600&&q)continue}if(d>620){LF.push(t);continue}let c=TREE[t.k];")
sub("let vc=cos(min(PI,","let LF=[],vc=cos(min(PI,")
sub("imp.geometry.instanceCount=n;for(","let nn=n;for(let t of LF){let c=TREE[t.k];A.iP.setXYZW(n,t.x,t.y,t.z,t.h);A.iC.setXYZW(n,t.t.r,t.t.g,t.t.b,t.a>3.14?1:0);A.iU.setXYZ(n,c.cell[0],c.cell[1],c.e);n++}\nimp.onBeforeShadow=()=>{imp.geometry.instanceCount=nn};imp.onAfterShadow=()=>{imp.geometry.instanceCount=n};imp.geometry.instanceCount=n;for(")
