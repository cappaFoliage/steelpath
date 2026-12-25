# ===== FASADY Z NAGRANIA =====
sub("// ---- domy\n",rd('tools/photo.js').replace('/*PHT*/',rd('tools/photo_t.js'))+"// ---- domy\n")
sub("return GCACHE[l]=lmFix(E)","return GCACHE[l]=phFix(lmFix(E))")
sub("B.st=gStyle(B)","B.st=phStyle(B,gStyle(B))")
sub("W.forEach(([o,U,w],i)=>{G.quad(o,U,[0,1,0],w,e-.3,l,c,o[0]*.3+o[2]*.2,0);","W.forEach(([o,U,w],i)=>{if(phWall(G,B,q,i,o,U,w,first))return;G.quad(o,U,[0,1,0],w,e-.3,l,c,o[0]*.3+o[2]*.2,0);")
sub("if(B.c===3){let P=(t,v,d)=>","if(phEdge(G,B,e,i,H));else if(B.c===3){let P=(t,v,d)=>")
sub("await st('Tekstury zabudowy',34);","await st('Tekstury zabudowy',34);await phLoad();")
sub("let A=new Uint8Array(size*size*4*n),","let xt=pre==='w'&&PF?PF.p.length:0,A=new Uint8Array(size*size*4*(n+xt)),")
sub("return [A,N].map((data,i)=>{let s=i?512:size,t=new T.DataArrayTexture(data,s,s,n)","for(let i=0;i<xt;i++)A.set(PF.p[i],(n+i)*size*size*4);if(xt)PF.p=null;return [A,N].map((data,i)=>{let s=i?512:size,t=new T.DataArrayTexture(data,s,s,i?n:n+xt)")
sub("""col:`int L=int(vL+.5);${inst?""","""col:`int L=int(vL+.5);int PL=L;if(L>11)L=8;${inst?""")
sub("diffuseColor.rgb=c;`,rough:'roughnessFactor=bR;'","""${inst?'':`if(PL>11){vec3 p=texture(wA,vec3(vM,float(PL-4))).rgb;float pl=dot(p,vec3(.3,.6,.1)),gm_=smoothstep(.10,.03,pl);c=p*1.02;bR=mix(.92,.3,gm_);bN=vec2(0.);bA=1.;vec3 gn=normalize(vWN),vd=normalize(wP-cameraPosition);if(dot(gn,vd)>0.)gn=-gn;vec3 rr=reflect(vd,gn);lit=min(texture2D(sky,skyUv(vec3(rr.x,max(rr.y,.03),rr.z))).rgb,vec3(4.))*gm_*(.03+.5*pow(1.-clamp(-dot(vd,gn),0.,1.),4.));}`}
diffuseColor.rgb=c;`,rough:'roughnessFactor=bR;'""")
sub("?THK[l]||(b.geo","?(l>11?.34:THK[l])||(b.geo")
