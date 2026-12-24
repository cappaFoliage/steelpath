# ===== RYNEK WEDŁUG NAGRANIA =====
sub("// rodzaj jezdni: za miastem podwójna",rd('tools/square.js')+"// rodzaj jezdni: za miastem podwójna")
sub("return GCACHE[l]=phFix(lmFix(E))","return GCACHE[l]=l===6?sqFix(phFix(lmFix(E))):phFix(lmFix(E))")
# chodniki
sub("w=V_[i][q],e=0;if(w&&","t9=sqW(r,p[i],nx,nz),w=t9?t9[0]:V_[i][q],e=0;if(w&&")
sub("F.push({w:e,o,nx,nz,W})}","F.push({w:e,o,nx,nz,W,t9})}")
sub("if(ok)run.push({i:o(W),o:o(W+f.w),nx,nz,w:f.w});if(!ok||i===N-1){if(run.length>2)GEO.walk.push({q:run,s,r});run=[]}","if(ok)run.push({i:o(W),o:o(W+f.w),nx,nz,w:f.w,t9:f.t9});let br=ok&&i<N-1&&f.t9?.[1]!==F[i+1].t9?.[1];if(!ok||br||i===N-1){if(run.length>(run[0]?.t9?1:2))GEO.walk.push({q:run,s,r,t9:run[0].t9});run=br?[run.at(-1)]:[]}")
sub("for(let w of GEO.walk)for(let i=1;i<w.q.length;i++){let a=w.q[i-1],b=w.q[i],st=set(2)","sqBake(set)\nfor(let w of GEO.walk)for(let i=1;i<w.q.length;i++){let a=w.q[i-1],b=w.q[i],st=set(2)")
sub("e=.16,A=[1,7,99,streetWalk(w,(a.i[0]+b.i[0])/2,a,b)]","e=.16,A=w.ty?[1,w.ty,99,w.vr]:[1,7,99,streetWalk(w,(a.i[0]+b.i[0])/2,a,b)]")
sub("D.wall(a.i,b.i,0,e,-a.nx,-a.nz,[1,14,99,1]);","if(w.dk&&a.w>1.5&&b.w>1.5)D.add([m(a,.34/a.w),m(b,.34/b.w),m(b,1.04/b.w),m(a,1.04/a.w)].map(q=>[...q,q[0],q[1],1,18,99,1]),e+.012);D.wall(a.i,b.i,0,e,-a.nx,-a.nz,[1,14,99,1]);")
sub("for(let n of JN)D.disc(n.x,n.z,n.w*1.03,.064,[n.w,5,0,1])","for(let n of JN)D.disc(n.x,n.z,n.w*1.03,.064,[n.w,GEO.pl&&sqD(n.x,n.z)<2?2.45:5,0,1]);sqGround(D)")
sub("const streetTy=p=>!GEO?.pl?2:","const streetTy=p=>!GEO?.pl?2:sqD(p[0],p[1])<.5?2.45:")
sub("GEO.cross=[];for(let q of GEO.poi)if(q.t.highway==='crossing'){","GEO.cross=[];for(let q of GEO.poi)if(q.t.highway==='crossing'){if(GEO.pl&&q.x<-80&&q.x>-262&&q.z<-165&&q.z>-250)continue;")
# nowe nawierzchnie
sub("else{float cj=min(fract((u.x+u.y)*.71)","""else if(ty>14.5){vec2 q=vec2(u.x*.992-u.y*.13,u.x*.13+u.y*.992);float nr=1.-smoothstep(14.,60.,dc);rRo=.86;
if(ty<15.5){vec2 b=q*vec2(5.2,7.4);b.x+=.5*mod(floor(b.y),2.)+.12*sin(floor(b.y)*3.1);vec2 f=abs(fract(b)-.5);float j=max(smoothstep(.40,.5,f.x),smoothstep(.38,.5,f.y))*nr;c=mix(vec3(.31,.30,.28),vec3(.43,.42,.395),n1*.6+n2*.4)*(.82+.36*h21(floor(b))*nr+.18*(1.-nr));c*=1.-.50*j;vec2 bf=fract(b)-.5;pvN=sign(bf)*vec2(smoothstep(.3,.48,abs(bf.x)),smoothstep(.3,.48,abs(bf.y)))*.4*nr;}
else if(ty<16.5){vec2 g=q/2.05,gi=floor(g),gf=fract(g);float sl=step(.5,fract((gi.x+gi.y)*.5))*step(.14,gf.x)*step(gf.x,.86)*step(.2,gf.y)*step(gf.y,.8);vec2 r=vec2(mod(q.x,2.2)-1.1,mod(q.y,1.15));float ra=length(r+vec2(0.,.55)),an=atan(r.x,r.y+.55);vec2 b=vec2(an*ra*7.6,ra*8.);b.x+=.5*mod(floor(b.y),2.);vec2 f=abs(fract(b)-.5);float j=max(smoothstep(.36,.5,f.x),smoothstep(.36,.5,f.y))*nr;vec3 k=mix(vec3(.27,.265,.25),vec3(.38,.37,.345),n1*.5+n2*.5)*(.78+.44*h21(floor(b))*nr+.22*(1.-nr))*(1.-.5*j);vec3 s=mix(vec3(.40,.395,.37),vec3(.50,.49,.46),n1)*(.92+.16*n2);c=mix(k,s,sl);pvN=(1.-sl)*sign(fract(b)-.5)*vec2(smoothstep(.3,.48,f.x),smoothstep(.3,.48,f.y))*.4*nr;}
else if(ty<17.5){vec2 b=q*4.4,bi=floor(b),bf=fract(b);float m1=9.,m2=9.;vec2 id=bi;for(int i=-1;i<2;i++)for(int k=-1;k<2;k++){vec2 o=vec2(float(i),float(k)),h=vec2(h21(bi+o),h21(bi+o+7.3)),d=(o+.1+.8*h-bf)*vec2(1.,1.2);float e=dot(d,d);if(e<m1){m2=m1;m1=e;id=bi+o;}else if(e<m2)m2=e;}float ed=sqrt(m2)-sqrt(m1),h=h21(id+3.7);vec3 k=h<.45?vec3(.40,.25,.19):h<.72?vec3(.45,.34,.25):h<.9?vec3(.34,.31,.28):vec3(.25,.19,.18);k*=.8+.4*h21(id+1.9);float st=smoothstep(.10,.30,ed)*smoothstep(.62,.40,sqrt(m1));k*=.72+.42*smoothstep(.06,.5,ed);c=mix(vec3(.50,.42,.33),mix(vec3(.46,.38,.30),k,st),nr);c*=.85+.3*n2;pvN=vec2(dFdx(ed),dFdy(ed))*0.;rRo=.82;}
else if(ty<18.5){vec2 b=q*vec2(9.,9.);b.x+=.5*mod(floor(b.y),2.);vec2 f=abs(fract(b)-.5);float j=max(smoothstep(.36,.5,f.x),smoothstep(.36,.5,f.y))*nr;c=mix(vec3(.075,.077,.085),vec3(.125,.125,.13),n2)*(.75+.5*h21(floor(b))*nr+.25*(1.-nr))*(1.-.45*j);}
else if(ty<19.5){vec2 b=q/vec2(1.6,1.6),f=abs(fract(b)-.5);float j=max(smoothstep(.488,.5,f.x),smoothstep(.488,.5,f.y));c=mix(vec3(.42,.41,.385),vec3(.53,.52,.49),n1)*(.9+.12*h21(floor(b))+.12*n2);if(vR.w<1.5){c*=1.-.5*j;vec2 g=abs(fract(q/vec2(12.8,9.6)+.5)-.5)*vec2(12.8,9.6);if(min(g.x,g.y)<.22)c=vec3(.11,.11,.118)*(.8+.4*n2);}}
else{vec2 b=vR.w>1.5?q/.5:q*vec2(4.6,9.2);if(vR.w<1.5)b.x+=.5*mod(floor(b.y),2.);vec2 f=abs(fract(b)-.5);float jw=vR.w>1.5?.47:.42,j=max(smoothstep(jw,.5,f.x),smoothstep(jw,.5,f.y))*nr;c=(vR.w>1.5?mix(vec3(.33,.325,.31),vec3(.42,.41,.39),n1):mix(vec3(.36,.32,.265),vec3(.44,.40,.335),n1))*(.84+.3*h21(floor(b))*nr+.15*(1.-nr))*(1.-.45*j)*(.9+.2*n2);}
c*=1.-.22*smoothstep(.55,.68,texture2D(dT,u*.083+.6).g);c*=.74;c*=1.+(texture2D(dT,u*3.1).a-.5)*.45*nr;}
else{float cj=min(fract((u.x+u.y)*.71)""")
sub("c*=1.-.30*smoothstep(.55,.60,texture2D(dT,u*.052+.4).g);}","c*=1.-.30*smoothstep(.55,.60,texture2D(dT,u*.052+.4).g);if(ty>2.42){mk=0.;c=mix(vec3(.185,.182,.176),vec3(.245,.24,.23),n4*.6+n1*.4)*(.80+.34*n2);c*=1.+(n3-.5)*.5*(1.-smoothstep(12.,60.,dc));c*=1.-.16*smoothstep(.55,.60,texture2D(dT,u*.052+.4).g);c*=1.-.45*cr*smoothstep(.5,.6,n1)*(1.-smoothstep(15.,60.,dc));}}")
# nic losowego przy nagranej trasie
sub("function plant(k,x,z,h,tint){","function plant(k,x,z,h,tint){if(GEO?.pl&&level===6&&sqBan(x,z,h>4?6.5:5))return;")
sub("if(at(xm,zm)&11||at(x0,z0)&9||at(x1,z1)&9||yardIn(xm,zm))continue;","if(at(xm,zm)&11||at(x0,z0)&9||at(x1,z1)&9||yardIn(xm,zm)||sqBan(xm,zm,8))continue;")
sub("if(at(x,z)&9)continue;if(r<.035)npAdd('hyd'","if(at(x,z)&9||sqBan(x,z,9))continue;if(r<.035)npAdd('hyd'")
sub("if(lubl(x,z)||!GEO.nr(x,z))continue;if(free(x,z)&&!PT","if(lubl(x,z)||!GEO.nr(x,z)||sqBan(x,z,9))continue;if(free(x,z)&&!PT")
sub("if(!free(x,z,.3)||SP.some(","if(!free(x,z,.3)||sqBan(x,z,8)||SP.some(")
sub("if(ok){let [a,b,q]=stOff(...ok);P.push","if(ok&&ok[0]>345){let [a,b,q]=stOff(...ok);P.push")
sub("if(at(x,z)&9||inSolid(x,z,.3))continue;let y=post(x,z,2.75)","if(at(x,z)&9||inSolid(x,z,.3)||sqBan(x,z,9))continue;let y=post(x,z,2.75)")
sub("if(at(x,z)&9||inSolid(x,z,.4))continue;sn.set(","if(at(x,z)&9||inSolid(x,z,.4)||sqBan(x,z,6))continue;sn.set(")
sub("lmLamps(G);if(X.fountain)","if(!X.pl)lmLamps(G);if(X.fountain)")
# latarnie w starym stylu
sub("streetLamps(lampPts,at);for(let [x,z,dx,dz] of lampPts){","streetLamps(lampPts,at);sqLamps(lampPts);for(let [x,z,dx,dz,two,fl] of lampPts){if(two!==undefined){let l={x,z,y:geoH(x,z)+.4},e={l,s:null,i:lampH.length,pts:null};lamps.push(l);lampH.push({xt:e});SQ.lm.push([x,z,two,fl,e]);continue}")
sub("townBuild(put,at);lakeBuild(put,at);","townBuild(put,at);sqBuild(put,at);lakeBuild(put,at);")
sub("function segGone(g){if(!g.up)return;g.up=false;sgDel(g.s);let m=g.m||","function segGone(g){if(!g.up)return;g.up=false;sgDel(g.s);sqGone(g);let m=g.m||")
sub("for(let w of X.walk)P([...w.q.map(q=>q.i)","sqCtl(P);for(let w of X.walk)P([...w.q.map(q=>q.i)")
# kościół
sub("lmRoof(G,B,q,i===0);streetBase(G,B,q);","lmRoof(G,B,q,i===0);streetBase(G,B,q);sqChurch(G,B,q,i===0);")
sub("if(B.c===5)gWins(G,o,U,w,.6,e,c,{gap:4.2","if(B.c===5&&B.id===1&&GEO.pl);else if(B.c===5)gWins(G,o,U,w,.6,e,c,{gap:4.2")
sub("1:{c:0xd6d4cd,rc:0xa8553c,pil:0xb9b7b1,e:10.2}","1:{c:0xffffff,rc:0xc04a30,e:10.2}")
sub("w:6.6,h:50,k:'oct',c:0xe2e0d9,tr:0xb4b2ac,cu:0x3b4046}","w:6.6,h:50,k:'oct',c:0xffffff,tr:0xe9e7e1,cu:0x59625f}")
# jaśniejszy asfalt w całym mieście
sub("(p[0],p[1])?2.4:2\n","(p[0],p[1])?2.45:2\n")
sub("E.nodes=netOf(E.rr);E.jn=","if(l===6)sqStreet(E);E.nodes=netOf(E.rr);E.jn=")
# chodnik dochodzi do ściany
sub("while(e<w-.05&&!(at(...o(W+e+.45))&13))e=min(w,e+.4)}","let g9=t9?.12:.45;while(e<w-.05&&!(at(...o(W+e+g9))&13))e=min(w,e+(t9?.2:.4));if(t9&&t9[0]<4)for(let u=.2;u<1.5;u+=.2)if(at(...o(W+e+u))&8){e+=u;break}else if(at(...o(W+e+u))&5)break}")
sub("if(B.c===4){S.l=r()<.5","if(B.id===220&&GEO.pl){S.l=LAY.flat;S.c=col(.80,.80,.78)}\nif(B.c===4){S.l=r()<.5")
sub("D.ribbon(r.p,r.w,r.k===2&&!r.o&&r.w>2.9?","D.ribbon(r.p,r.w,r.k===2&&!r.o&&r.w>=2.9?")
sub("if(w&&!(at(...o(W+1.15))&13)){e=1.2;","let ms=t9?.[4]?12:13;if(w&&(t9?!(at(...o(W+.45))&12)&&!(at(...o(W+1.15))&ms&5):!(at(...o(W+1.15))&13))){e=t9?.8:1.2;")
sub("at(...o(W+e+g9))&13","at(...o(W+e+g9))&(t9&&e<1.1?12:ms)")
sub("if(t9&&t9[0]<4)for(let u=.2;","if(t9&&(at(...o(W+e+.4))&8||at(...o(W+e+.8))&8))e+=.95;else if(t9&&t9[0]<4)for(let u=.2;")
sub("if(at(...o(W+e+u))&5)break}","if(at(...o(W+e+u))&ms)break}")
