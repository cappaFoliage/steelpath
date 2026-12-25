# ===== DROGI DOBRODZIENIA 3 WEDŁUG ZDJĘĆ (2.24) =====
sub("// ---- sygnalizacja świetlna",rd('tools/roads9.js')+"// ---- sygnalizacja świetlna")
sub("/^(Lubliniecka|Plac Wolności|Piastowska)$/.test(r.n))})}if(l===9)E.towers","/^(Lubliniecka|Plac Wolności|Piastowska)$/.test(r.n))});r9Parse(E)}if(l===9)E.towers")
sub("function laneFl(r){","function laneFl(r){if(r.nl)return 0;")
sub("sqGround(D)\nfor(let w of GEO.walk)","sqGround(D)\nfor(let w of GEO.walk)") if False else None
sub(",.084)}}}\nD.build(roadMat())",",.084)}}}\nroad9(D);D.build(roadMat())")
sub("else if(ty<19.5){vec2 b=q/vec2(1.6,1.6)","else if(ty>29.5){c=vec3(.60,.60,.56)*(.62+.45*smoothstep(.25,.6,n2+n1*.3));rRo=.6;}\nelse if(ty<19.5){vec2 b=q/vec2(1.6,1.6)")
sub("if(A.k===0&&B.k===0)return 6.7;if(A.hs","if(A.k===0&&B.k===0)return 6.7;if(e&&e[5]!=null&&!e[2])return e[5];if(A.hs")
sub("bigIsles();bigBypass()}","bigIsles();r9Build();bigBypass()}")
sub("\nfor(let [x,z,tx,tz] of s.o){let nx=tz,nz=-tx,b=null","\nisleG=isle;for(let [x,z,tx,tz] of s.o){let nx=tz,nz=-tx,b=null")
sub("if(!b){end();continue}let g=m-w","if(!b||r9No(x,z)){end();continue}let g=m-w")
sub("let x=a+ux*t-uz*o*sd,z=b+uz*t+ux*o*sd,n=tc(x,z)","let o_=o+r9X(a+ux*t,b+uz*t),x=a+ux*t-uz*o_*sd,z=b+uz*t+ux*o_*sd,n=tc(x,z)")
# --- wiadukty: stara droga bez linii, schody leżą na skarpie, jedna bariera zamiast dwóch
sub("w:2.8,g:.045,main:1}","w:2.6,g:.045,main:1,nl:1}")
sub("w:3.4,g:.045},","w:3,g:.045,nl:1},")
sub("null,v.wt||w<2.25?0","null,v.nl||v.wt||w<2.25?0")
_a=s.index("for(let i=0;i<15;i++){let t=i/14,l=w+2.1+t*VCL*1.45;");_b=s.index("\n",_a)
s=s[:_a]+r'''{let sx=max(xs+(xe-xs)*.36,sIn(q,w+2.1)+.6,sIn(q,w+2.1+VCL*1.45)+.6),hw=w+1.35,e=(VCL+3)*1.55;if(v.r)while(e>.4&&sLo(q*sx,hw+e)<1)e-=.25;let k=(VCL+3)/e,yt=v.y-.07,sy=v.sl*q*sx,X_=q*sx,yl=col(.62,.44,.03),pr=null,lo_=hw+13;if(yt-(geoH(v.x+v.ux*X_-v.uz*lo_,v.z+v.uz*X_+v.ux*lo_)-sy)>2.6)for(let i=0;i<48;i++){let l=hw+.45+i*.46,wx=v.x+v.ux*X_-v.uz*l,wz=v.z+v.uz*X_+v.ux*l,g=geoH(wx,wz)-sy,y=max(yt-(l-hw)*k,g);if(l-hw>e+8||v.r&&sLo(X_,l)<1.2||yt-y>2.2&&geoH(wx-v.uz*1.4,wz+v.ux*1.4)-sy>g-.12&&y<=g+.01)break
G.box(X_,y-.32,l,1.1,.4,.48,LAY.concrete,cc);if(i%3===0){G.box(X_+q*.62,y-.1,l,.05,1.05,.05,LAY.flat,yl)}if(pr!==null){let m=(y+pr)/2,d=pr-y,c=Math.sqrt(.46*.46+d*d);for(let h of [.92,.5])G.poly([[X_+q*.62-.03,pr+h,l-.46],[X_+q*.62+.03,pr+h,l-.46],[X_+q*.62+.03,y+h,l],[X_+q*.62-.03,y+h,l]].reverse(),[[0,0],[1,0],[1,1],[0,1]],LAY.flat,yl)}pr=y}}'''+s[_b:]
sub("let p=vdRoad(v,q*s);if(p)P.push([p[0],p[1]])}L.push([P,v.w])}","let p=vdRoad(v,q*s);if(p&&!own(...p))P.push([p[0],p[1]]);else if(P.length){L.push([P,v.w]);P=[]}}if(P.length)L.push([P,v.w])}")
sub("near=(x,z,r)=>X.vd.some(v=>hypot(x-v.x,z-v.z)<r);for(let v of X.vd)for(let q of [-1,1]){let P=[];","near=(x,z,r)=>X.vd.some(v=>hypot(x-v.x,z-v.z)<r),own=(x,z)=>X.rr.some(r=>!r.vd&&!/46/.test(r.n||'')&&r.w<4.5&&r.p.some((p,i)=>i&&onSeg(r.p[i-1],p,x,z)[1]<3));for(let v of X.vd)for(let q of [-1,1]){let P=[];")
sub("r.k===2&&!r.o&&r.w>=2.9?GEO.pl?streetTy:2:5","r.k===2&&!r.o&&r.w>=2.9&&!r.nl?GEO.pl?streetTy:2:5")
# boki nasypu przy przyczółku wchodzą w teren, zamiast wystawać z niego na końcu
sub("[[toe(-1),-(VCL+3)],[-hw,0],[hw,0],[toe(1),-(VCL+3)]]","[[toe(-1),-(VCL+3)-max(0,t-.5)*16],[-hw,0],[hw,0],[toe(1),-(VCL+3)-max(0,t-.5)*16]]")
# drogi bez ruchu (e[6]) omijają tylko auta z ruchu ulicznego
sub("e[0]!==a&&!e[2]&&!e[4]","e[0]!==a&&!e[2]&&!e[4]&&!e[6]")
sub("NODES[i].e.some(e=>!e[2]&&!e[4])","NODES[i].e.some(e=>!e[2]&&!e[4]&&!e[6])")
sub("we=n.e.filter(e=>!e[2]&&!e[4])","we=n.e.filter(e=>!e[2]&&!e[4]&&!e[6])")
# świeżo podmienione auto nie ma jeszcze policzonego poślizgu, a dźwięk już o niego pyta
sub("n.u=c.u;n.i=c.i;n.nos=c.nos;","n.ws=n.slip=n.dv=0;n.rpm=c.rpm||900;n.gas=0;n.u=c.u;n.i=c.i;n.nos=c.nos;")
