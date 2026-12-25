# ===== BOTY JADĄ ULICAMI, GRUZ ZOSTAJE POD MIEJSCEM, Z KTÓREGO SPADŁ (2.25.1) =====
# siatka tras na dużych mapach (520 m od środka) nie mieściła się w tablicach i bot jechał prosto przez domy
sub("const pG=new Float32Array(32400),pF=new Int32Array(32400),pD=new Uint8Array(32400)","const pG=new Float32Array(72900),pF=new Int32Array(72900),pD=new Uint8Array(72900)\n"
"// skrót przez pole tylko wtedy, gdy nie jest droższy od trasy ulicą\n"
"function gCost(ax,az,bx,bz){let L=hypot(bx-ax,bz-az)/NC,n=max(1,Math.ceil(L*2)),c=0;for(let i=1;i<=n;i++)c+=NAV.C[nz_(az+(bz-az)*i/n)*NN+nx_(ax+(bx-ax)*i/n)];return c/n*L}\n"
"const offR=(x,z)=>NAV.R?NAV.R[nz_(z)*NN+nx_(x)]:0")
# koszt pól: jezdnia 1, brzeg i chodnik trochę więcej, trawniki i podwórka dużo
sub("if(q){if(rideSurf(nw(i),nwz(j))!==1)C[k]+=1.1}else if(rdist(nw(i),nwz(j))>1)C[k]+=.35}}",
"let x=nw(i),z=nwz(j);if(q){let s=rideSurf(x,z)&3;if(s===1){let e=0;for(let [a,b] of [[2.2,0],[-2.2,0],[0,2.2],[0,-2.2]])if((rideSurf(x+a,z+b)&3)!==1)e++;C[k]+=e>1?.35:0}else{R_[k]=s===2?.35:1;C[k]+=s===2?1.6:5}}else if(rdist(x,z)>1){R_[k]=.3;C[k]+=.9}if(rubOn&&rubAt(x,z)>1)C[k]+=1.5}}")
sub("S=new Uint8Array(NQ*NQ),L=LV[level],hit=","S=new Uint8Array(NQ*NQ),R_=new Float32Array(NN*NN),L=LV[level],hit=")
sub("NAV={B,C,S}}","NAV={B,C,S,R:R_}}")
sub("let o=[],i=0;while(i<P.length-1){let j=min(P.length-1,i+9);while(j>i+1&&!gFree(...P[i],...P[j]))j--;","let o=[],i=0,K_=[0];for(let k=1;k<P.length;k++)K_[k]=K_[k-1]+gCost(...P[k-1],...P[k]);while(i<P.length-1){let j=min(P.length-1,i+9);while(j>i+1&&(!gFree(...P[i],...P[j])||gCost(...P[i],...P[j])>(K_[j]-K_[i])*1.03+.15))j--;")
# cele i zasłony: raczej na ulicy niż na podwórku
sub("let s=f(x,z);if(s>m){m=s;b=[x,z]}}return b||freeCell(cx,cz)}","let s=f(x,z)-offR(x,z)*2.2;if(s>m){m=s;b=[x,z]}}return b||freeCell(cx,cz)}")
sub("*6+r;if(c<m){m=c;b=[x,z]}}if(b){a.hide=b;","*6+r+offR(x,z)*9;if(c<m){m=c;b=[x,z]}}if(b){a.hide=b;")
# ---- gruz
sub("function bodyStep(B,h){","""// bryła domu nie odjeżdża dalej niż kawałek od miejsca, z którego odpadła
function rubHold(B){let o=B.o;if(!B.b||!o)return;let dx=B.p.x-(o.hx??o.x),dz=B.p.z-(o.hz??o.z),d=hypot(dx,dz),m=1.8+min(1.8,max(0,o.y-B.b.y)*.18);if(d<=m)return;let v=(B.v.x*dx+B.v.z*dz)/d;if(v>0){B.v.x-=v*dx/d;B.v.z-=v*dz/d}}
// czołg wgniata leżące bryły w ziemię, zamiast pchać je przed sobą
function rubPress(B,o,dt){if(B.pr||B.fy!==undefined)return;let dx=B.p.x-o.x,dz=B.p.z-o.z,cs=cos(o.a),sn=sin(o.a);if(abs(dx*cs-dz*sn)>o.fit.w+B.r*.4||abs(dx*sn+dz*cs)>o.fit.l+B.r*.3)return
if(B.tp===undefined){let t=-1e9;for(let c of B.c)t=max(t,_vv.copy(c).applyQuaternion(B.q).y);B.tp=t}let g=gY(B.p.x,B.p.z)+.12-B.tp;if(B.p.y<=g){B.pr=1;return}B.p.y=max(g,B.p.y-dt*2.4);B.set()}
function bodyStep(B,h){rubHold(B);""")
sub("W.multiplyScalar(1-2.2*h);B.v.x*=1-.8*h;B.v.z*=1-.8*h}return hit}","let k=B.b?5:.8;W.multiplyScalar(1-(B.b?4:2.2)*h);B.v.x*=1-k*h;B.v.z*=1-k*h}return hit}")
sub(".add(V(0,m.o!==undefined?.4:1.8,0));chunkFall(",".add(V(0,m.o!==undefined?.4:1.4,0));v.x*=.3;v.z*=.3;chunkFall(")
sub("B.p.x+=R(-1.5,1.5);B.p.z+=R(-1.5,1.5);let n=V(0,1,0)","let j=B.b?.6:1.5;B.p.x+=R(-j,j);B.p.z+=R(-j,j);let n=V(0,1,0)")
sub("B.sl=0;B.age=0;B.t=0;RB.push(B)}","B.sl=0;B.age=0;B.t=0;B.pr=0;B.tp=undefined;RB.push(B)}")
sub(".multiplyScalar(.55).add(rv(min(1.6,.4+hit*.12)));",".multiplyScalar(.55).add(rv(min(1.6,.4+hit*.12)));v.x*=.5;v.z*=.5;")
# ściana z piętra odrywa się wcześniej i spada pod siebie
sub("if(H.up&&H.t>.95){B.hg=null;B.v.addScaledVector(H.n,.8)}return 0}","if(H.up&&H.t>.4){B.hg=null;B.v.x*=.45;B.v.z*=.45;B.w.multiplyScalar(.6)}return 0}")
sub("B.v.y*=-.18;B.v.x+=dx*.9;B.v.z+=dz*.9;","B.v.y*=-.18;let k=B.b?.35:.9;B.v.x+=dx*k;B.v.z+=dz*k;")
sub("else{let s=pu<pw?[Math.sign(u)*pu,0]","else if(!B.b){let s=pu<pw?[Math.sign(u)*pu,0]")
sub("if(l)for(let B of [...l]){let dx=B.p.x-o.x","if(l)for(let B of [...l]){if(B.b){rubPress(B,o,dt);continue}let dx=B.p.x-o.x")
# ---- góry gruzu: stoki łagodne na tyle, żeby czołg po nich wjechał
sub("t[k]=clamp(t[k]+h*(1-q*q),-.7,3.4)}rubOn=true}","""t[k]=clamp(t[k]+h*(1-q*q),-.7,4.6)}rubOn=true;if(h>0)for(let j=c-1;j<=d+1;j++)for(let i=a-1;i<=b+1;i++){let v=rubG_(i,j);if(v<.45)continue;for(let [x,y] of RNB){let e=v-rubG_(i+x,j+y)-.40;if(e<=0)continue;e*=.3;v-=e;rubTile(i+x,j+y,true)[(j+y&31)*32+(i+x&31)]+=e}rubTile(i,j,true)[(j&31)*32+(i&31)]=v}}
const RNB=[[1,0],[-1,0],[0,1],[0,-1]]""")
# ---- przewracanie wysokich budynków
sub("// ===== NISZCZENIE: budynek pęka",rd('tools/topple.js')+"// ===== NISZCZENIE: budynek pęka")
sub("if(!dn.length)dn=gridFall(b)","")
sub("for(let it=0;it<14;it++){let c=costs(b),dn=[];for(let o of K)if(o.on&&c[o.i]>o.lim)dn.push([o,0,0])","for(let it=0;it<14;it++){let c=costs(b),dn=[],t=topple(b);for(let o of K)if(o.on&&c[o.i]>o.lim)dn.push([o,0,0]);if(!t&&!dn.length)dn=gridFall(b);if(!t&&dn.length>20){t=topple(b,.12);if(t&&(!t.rig||dn.length<t.os.length*.5))t=null}if(t){for(let o of t.os){o.on=false;F.push({o,wx:t.nx,wz:t.nz,it,all:!t.rig&&!t.nx&&!t.nz,tl:t.rig?t:null})}continue}")
sub("&&o.y>b.y+1.2&&F.some(f=>hypot(f.o.x-o.x,f.o.z-o.z)<2.2)","&&o.y>b.y+1.2&&F.some(f=>hypot(f.o.x-o.x,f.o.z-o.z)<2.2&&(!f.tl||(o.x-b.x)*f.tl.nx+(o.z-b.z)*f.tl.nz>1))")
sub("if(!F.length)return;let G=new Map,l0=1e9;","for(let t of new Set(F.map(f=>f.tl).filter(Boolean)))toppleGo(b,t,F.filter(f=>f.tl===t).map(f=>f.o),silent);F=F.filter(f=>!f.tl);if(!F.length)return;let G=new Map,l0=1e9;")
sub("function slabStep(B,h){","function slabStep(B,h){if(B.ov)return toppleStep(B,h)?9:0;")
sub("function slabSplit(B,hit){","function slabSplit(B,hit){if(B.ov)return toppleSplit(B);")
sub("let p=V(B.p.x+_vv.x,B.p.y+_vv.y,B.p.z+_vv.z),v=V(","let p=V(B.p.x+_vv.x,B.p.y+_vv.y,B.p.z+_vv.z);if(o.tl){o.hx=p.x;o.hz=p.z}let v=V(")
sub("let j=B.b?.6:1.5;","let j=B.b?.6:1.5,tl=B.o?.tl;if(tl){let e=(B.p.y-tl.y)*.8+1;B.p.x+=tl.nx*e;B.p.z+=tl.nz*e}")
# ---- klawiatura jak kierownica: stuknięcie = mała korekta, przytrzymanie = coraz więcej, puszczenie = samo wraca
# poślizg i jego wspomaganie dostają surowy klawisz jak dotąd (k.st), wygładzany jest tylko obrót kierownicy (k.ks)
sub("function carStep(c,k,dt){let s=c.s,p=c.phx||s.ph;","""function keySteer(c,t,dt){let V=hypot(c.u,c.v),b=V>5&&c.u>.5?abs(atan2(c.v,c.u)):0,D=c.air?0:clamp(max(c.dm||0,(b-.10)/.16),0,1),n=max(1,Math.ceil(dt*480)),h=dt/n,x=c.ks||0,r=c.kr||0,sl=clamp(V/42,0,1)
let up=(5.2-2.5*sl)*(1-D)+13*D,bk=(5.6-1.2*sl)*(1-D)+13*D,ac=(34-14*sl)*(1-D)+260*D
for(let i=0;i<n;i++){let e=t-x,opp=t&&x*t<0,lim=opp?bk*1.25:t?up:bk,w=abs(e)<1e-4?0:Math.sign(e)*min(lim,Math.sqrt(2*ac*abs(e))*.8+.12);r+=clamp(w-r,-ac*h*(opp||!t?1.8:1),ac*h*(opp||!t?1.8:1));let y=x+r*h;if((t-x)*(t-y)<=0&&abs(r)<1.6+D*12){y=t;r=0}x=clamp(y,-1,1)}
c.ks=x;c.kr=r;let q=.30*sl*(1-D);return x*(1-q+q*x*x)}
function carStep(c,k,dt){let s=c.s,p=c.phx||s.ph;""")
sub("want=clamp(k.st*mx+be*","want=clamp((k.ks??k.st)*mx+be*")
sub("want=k.sa!==undefined?clamp(k.sa,-mx,mx):clamp(k.st,-1,1)*mx","want=k.sa!==undefined?clamp(k.sa,-mx,mx):clamp(k.ks??k.st,-1,1)*mx")
sub("RC.u=RC.v=0}nfDrive(RC,mine,h);","RC.u=RC.v=0}mine.ks=keySteer(RC,mine.st,h);nfDrive(RC,mine,h);")
# --- domy na mapie 9 tam, gdzie stoją w świecie Minecraft gracza
sub("function phFix(E){if(E.l!==6)return E;",rd('tools/mc9.js')+"function phFix(E){if(E.l!==6)return E;mcFix(E);")
sub("let [x0,z0,x1,z1,d,e,r,h]=t.f,L=hypot(x1-x0,z1-z0)","let [x0,z0,x1,z1,d,e,r,h]=t.f;if(D3L&&MCF[B.id])[x0,z0,x1,z1,d]=MCF[B.id];let L=hypot(x1-x0,z1-z0)")
sub("E.d3n=[n8,E.bld.length,T_.length];E.bld=[...T_,...E.bld]","E.d3n=[n8,E.bld.length,T_.length];E.bld=[...T_,...E.bld];mcNew(E)")
# --- równe drogi boczne przy obwodnicy
sub("function d3Creek(E){",rd('tools/even.js')+"function d3Creek(E){")
sub("bgPost(E);lakeCarve(E);d3Creek(E);return E}","bgPost(E);roadEven(E);lakeCarve(E);d3Creek(E);return E}")

exec(rd('tools/driftas.py'))
