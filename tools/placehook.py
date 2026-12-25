# ===== MIEJSCA ZE ZDJĘĆ, CZĘŚĆ DRUGA (2.24.1) =====
sub("function vdInit(E){E.vd=[];",rd('tools/roads10.js')+"function vdInit(E){r10Pre(E);E.vd=[];")
_a=s.index("[2.1,[[472,-1343]");_b=s.index("[1495,-952]]]]",_a)
s=s[:_a]+"[2.1,[[472,-1343],[521,-1317],[552,-1303],[578,-1299],[631,-1300],[641,-1300],[650,-1299],[657,-1296],[669,-1287],[679,-1276],[694,-1262],[719,-1248],[769,-1230],[816,-1214],[971,-1150],[1030,-1127],[1100,-1099],[1197,-1062.5],[1251,-1043],[1295,-1027],[1323,-1018],[1350,-1008],[1377,-998],[1413,-984],[1431,-977],[1449,-972],[1464,-970.6],[1477,-969],[1488,-966],[1495.5,-961.5],[1500.4,-956.1]]],[1.7,[[-84.9,-1257.8],[-19.9,-1262.7],[-9.4,-1262.3],[-2.3,-1259.2],[2.8,-1253.6],[6.7,-1244.8],[7.5,-1237.6],[9.2,-1228.3],[12.4,-1220.3],[16.4,-1215.3],[25.2,-1210.7],[36.5,-1209.8]],1]]"+s[_b+len("[1495,-952]]]]"):]
sub("for(let [w,P] of VDR)","for(let [w,P,xo] of VDR)")
sub("if(/46/.test(r.n)||r.loop)return [r];let bad","if(xo||/46/.test(r.n)||r.loop)return [r];let bad")
sub("dP(X,Z)<(X>1000?14:5)","dP(X,Z)<(X>1000?22:5)")
sub("dP(...p)<(p[0]>940?14:5)","dP(...p)<(p[0]>940?22:5)")
_a=s.index("{c:[1474,-938],sty:2,");_b=s.index("w:3,",_a)
s=s[:_a]+"{c:[1474,-938],nl:1,sty:2,"+s[_a+len("{c:[1474,-938],sty:2,"):_b]+"w:1.5,"+s[_b+4:]
sub("if(r.vd){r.wk=r.p.map(()=>[0,0]);continue}if(!r.n||","if(r.vd||r.nw){r.wk=r.p.map(()=>[0,0]);continue}if(!r.n||")
sub("vdFlat(E,H0);bgPost(E)","vdFlat(E,H0);exFlat(E);bgPost(E)")
sub("tri((q.b[0]+q.b[1])/2,(q.b[2]+q.b[3])/2)))}\nconst r9In9","tri((q.b[0]+q.b[1])/2,(q.b[2]+q.b[3])/2)));r10Parse(E)}\nconst r9In9")
# stara jasna nawierzchnia dróg wzdłuż obwodnicy
sub("r.k===2&&!r.o&&r.w>=2.9&&!r.nl?GEO.pl?streetTy:2:5","/46/.test(r.n||'')&&!r.o&&!r.nl?2:r.loop&&r.w>2||r.nw||r.nl&&r.nt&&r.w!==1.7?2.45:r.k===2&&!r.o&&r.w>=2.9&&!r.nl?GEO.pl?streetTy:2:5")
sub("D.ribbon(pl,w,v.dk?2:5,","D.ribbon(pl,w,v.main||v.sty===2?2.45:v.dk?2:5,")
# łagodne wloty także na wąskich drogach i przy trójkącie
sub("J=NODES.filter(n=>n.j&&n.k===2&&(","J=NODES.filter(n=>n.j&&r10J(n)||n.j&&n.k===2&&(")
sub("if(E.length<3||E.some(e=>e.o||e.k!==2))continue;E.sort","let j10=r10J(n);if(E.length<3||!j10&&E.some(e=>e.o||e.k!==2))continue;E.sort")
sub("let R=min(13,(max","let R=(j10?.[2]||1)*min(13,(max")
sub("Y[k]].map(p=>[p[0],p[1],0,0,...AS]),.056)","Y[k]].map(p=>[p[0],p[1],0,0,...j10&&n.x>500?[1,2.45,99,0]:AS]),.056)")
sub("if(n.x>150&&n.z<-900&&is(n))","if((n.x>150&&n.z<-550||n.x<38&&n.x>-90&&n.z<-1205)&&is(n))")
# trójkąt: linie na Wojska Polskiego, nie na Szemrowickiej
sub("{let A=T(-880.5,-423.5,-.6,-.7,50);if(A){tri(A,5.6,.2,2.6);dbl(A,8,24,0);line(A,26,44,0,.12,2,3)}let B=T(-914.9,-431.5,.4,-.9,20);if(B)tri(B,4.4,.2,2.6)}","{let A=T(-880.5,-423.5,-.97,-.23,30);if(A){tri(A,6.4,.2,2.6);dbl(A,7.6,11,0)}let B=T(-914.9,-431.5,.4,-.9,20);if(B){tri(B,4.4,.2,2.6);dbl(B,5.6,9,0)}r10Road(D,mask)}")
sub("if(ex)for(let d of [t0-32,t0-10])","if(!ex)tri(A,4.8,-3,3);if(ex)for(let d of [t0-32,t0-10])")
sub("if(!b||r9No(x,z)){end()","if(!b||r9No(x,z)||r10No(x,z)){end()")
_a=s.index("for(let [x,z,h] of [[-896,-446,1.3]");_b=s.index("rot:true,cos:1,sin:0})}",s.index("sgAdd({x:-895.4,z:-436.6",_a))
s=s[:_a]+"r10Build()}"+s[_b+len("rot:true,cos:1,sin:0})}"):]
# bariery
sub("y-geoH(x+nx*5.5,z+nz*5.5)>.95","(y-geoH(x+nx*5.5,z+nz*5.5)>.95||r10Rl(x,z,nz))")
# jasne ekrany przy skrzyżowaniu Szemrowickiej z obwodnicą
sub("let k=X.big?BFK[f.k]():","let k=X.big?r10Fk(BFK[f.k](),f):")
sub("const BFK=[","const r10Fk=(k,f)=>{if(k.t===6&&level===9&&hypot(f.p[0][0]-J46[0],f.p[0][1]-J46[1])<420)k.c=col(.56,.65,.60);return k}\nconst BFK=[")
# ===== NIC NIE STOI NA JEZDNI =====
sub("if(at(x,z)&9||sqBan(x,z,9))continue;if(r<.035)npAdd('hyd'","if(at(x,z)&9||sqBan(x,z,9)||onRd(x,z))continue;if(r<.035)npAdd('hyd'")
sub("if(gInside(q.p,x,z)&&!inSolid(x,z,1)){npAdd('bench',x,z,0);if(rand()<.6)npAdd('bin',x+1.6,z,0)}","if(gInside(q.p,x,z)&&!inSolid(x,z,1)){let r=rand();if(!onRd(x,z,1.2)){npAdd('bench',x,z,0);if(r<.6&&!onRd(x+1.6,z))npAdd('bin',x+1.6,z,0)}}")
sub("function bigFence(a,b,k){","const onRd=(x,z,m=.35)=>{let X=GEO,n=(X.tcA||=tcIdx(X))(x,z);return !!n&&n[0]<m||X.ex.some(r=>r.k===3&&abs(r.p[0][0]-x)<900&&abs(r.p[0][1]-z)<900&&r.p.some((p,i)=>i&&onSeg(r.p[i-1],p,x,z)[1]<r.w+m))}\nfunction bigFence(a,b,k){")
sub("if(at(xm,zm)&11||at(x0,z0)&9||at(x1,z1)&9||GEO.pl&&(yardIn","if(at(xm,zm)&11||at(x0,z0)&9||at(x1,z1)&9||(X.tcA||=tcIdx(X))(xm,zm)?.[0]<0||GEO.pl&&(yardIn")

sub("function bigPlant(k,x,z,h,t){if(!BS||","function bigPlant(k,x,z,h,t){if(!BS||r10Bare(x,z)||")
# ===== SZTYWNIEJSZE ZAWIESZENIE AUT SPORTOWYCH =====
sub("w=s.id==='w1';return c.dT_?.s===s?c.dT_:c.dT_={s,m,","w=s.id==='w1',S_=w?0:/^(f812|r35)$/.test(s.id)?1:/^(r32|r33|r34|e46|m5e60|g90|f90|cls63|cla45|f36|e60)$/.test(s.id)?2:0;return c.dT_?.s===s?c.dT_:S_?c.dT_={s,m,D0:S_>1?.060:.049,J:S_>1?.072:.064,cc:S_>1?.56:.62,cr:S_>1?1.5:1.55,ky:s.wb**2*.27,kx:.42,hc:S_>1?.42:.38,t:.78}:c.dT_={s,m,")
# ===== MOTOCYKL: przechył rośnie z prędkością, skręt nie wyprzedza przechyłu =====
sub("v<1.5?0:clamp(Math.atan(c.u*(c.w||0)/9.81),-.92,.92)}","v<.8?0:clamp(Math.atan(c.u*(c.w||0)/9.81)*clamp((v-.8)/3.2,0,1),-bkM(v),bkM(v))}\n// największy przechył przy danej prędkości\nconst bkM=v=>min(.88,.05+.078*v)")
sub("bkL(c),k=dt?1-Math.exp(-dt*9):1","bkL(c),k=dt?1-Math.exp(-dt*5.5):1")
sub("mx=min(p.lk,Math.atan(s.wb*p.mu*G9/max(V2*V2,1))+p.sy*(esc?.75:1)),","mx=s.bike?min(p.lk,Math.atan(s.wb*min(p.mu,Math.tan(bkM(V2)))*G9/max(V2*V2,1))+p.sy*.75*clamp((V2-6)/10,0,1)):min(p.lk,Math.atan(s.wb*p.mu*G9/max(V2*V2,1))+p.sy*(esc?.75:1)),")
sub("+df*4.5)/(1+V2*.010);","+df*4.5)/(1+V2*.010)*(s.bike?clamp(.62-V2*.006,.34,.62):1);")

sub("[n.w,GEO.pl&&sqD(n.x,n.z)<2?2.45:5,0,1]","[n.w,r10J(n)&&n.x>500||GEO.pl&&sqD(n.x,n.z)<2?2.45:5,0,1]")
# kierunek wlotu liczony kilka metrów od skrzyżowania, bo droga przy nim skręca
sub("for(let j of [i-1,i+1]){let q=r.p[j];if(!q)continue;let l=hypot(q[0]-n.x,q[1]-n.z);if(l>.6)E.push(","for(let j of [i-1,i+1]){let q=r.p[j];if(!q)continue;if(r10J(n))for(let k=j;r.p[k]&&hypot(q[0]-n.x,q[1]-n.z)<7;k+=j-i)q=r.p[k];let l=hypot(q[0]-n.x,q[1]-n.z);if(l>.6)E.push(")
# tablica miejscowości nie stoi w ekranie akustycznym
sub("for(let [x,z,,tn,cx,cz] of X.signs){let i=nearNode(x,z),n=NODES[i],","for(let [x,z,,tn,cx,cz] of X.signs){let i=nearNode(x,z),n=NODES[i];if(X.vd?.some(v=>v.sty===1&&hypot(v.x-n.x,v.z-n.z)<115))continue;let ")
